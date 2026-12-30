import http from 'node:http';

async function readJsonBody(req) {
  let raw = '';
  for await (const chunk of req) raw += chunk;
  return JSON.parse(raw);
}

function isOverlapping(existing, candidate) {
  return (
    existing.status === 'Đã đặt' &&
    existing.room === candidate.room &&
    existing.date === candidate.date &&
    candidate.start < existing.end &&
    existing.start < candidate.end
  );
}

function validateBooking(bookings, candidate, currentTime) {
  if (candidate.end <= candidate.start) {
    return { status: 400, error: 'Giờ kết thúc phải sau giờ bắt đầu' };
  }
  if (`${candidate.date}T${candidate.start}` < currentTime) {
    return { status: 400, error: 'Không thể đặt phòng trong quá khứ' };
  }
  if (bookings.some((b) => isOverlapping(b, candidate))) {
    return { status: 409, error: 'Phòng đã có lịch trong giờ này' };
  }
  return null;
}

// now: hàm trả về thời điểm hiện tại, dạng 'YYYY-MM-DDTHH:MM'
export function createApp({ now }) {
  const bookings = [];

  return http.createServer(async (req, res) => {
    const send = (status, body) => {
      res.writeHead(status, { 'content-type': 'application/json' });
      res.end(JSON.stringify(body));
    };

    if (req.method === 'GET' && req.url === '/bookings') {
      return send(200, bookings);
    }

    if (req.method === 'POST' && req.url === '/bookings') {
      const candidate = await readJsonBody(req);
      const invalid = validateBooking(bookings, candidate, now());
      if (invalid) return send(invalid.status, { error: invalid.error });
      const booking = { id: bookings.length + 1, ...candidate, status: 'Đã đặt' };
      bookings.push(booking);
      return send(201, booking);
    }

    const cancel = req.url.match(/^\/bookings\/(\d+)\/cancel$/);
    if (req.method === 'POST' && cancel) {
      const booking = bookings.find((b) => b.id === Number(cancel[1]));
      if (!booking) return send(404, { error: 'Không tìm thấy lịch' });
      booking.status = 'Đã hủy';
      return send(200, booking);
    }

    send(404, { error: 'Không có đường dẫn này' });
  });
}
