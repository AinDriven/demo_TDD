import test from 'node:test';
import assert from 'node:assert/strict';
import { startApp } from './helper.js';

test('đặt chồng giờ cùng phòng bị từ chối, lịch cũ còn nguyên', async (t) => {
  const app = await startApp(t);
  assert.equal((await app.book('2030-01-16', '09:00', '10:00')).status, 201);
  assert.equal((await app.book('2030-01-16', '09:30', '10:30')).status, 409);
  assert.equal((await app.list()).length, 1);
});

test('hai lịch liền kề được nhận', async (t) => {
  const app = await startApp(t);
  assert.equal((await app.book('2030-01-16', '09:00', '10:00')).status, 201);
  assert.equal((await app.book('2030-01-16', '10:00', '11:00')).status, 201);
});

test('không cho đặt phòng trong quá khứ', async (t) => {
  const app = await startApp(t, '2030-01-15T10:00');
  const res = await app.book('2030-01-15', '09:00', '10:00');
  assert.equal(res.status, 400);
  assert.match(res.body.error, /quá khứ/i);
  assert.equal((await app.list()).length, 0);
});

test('không cho đặt khi giờ kết thúc không sau giờ bắt đầu', async (t) => {
  const app = await startApp(t, '2030-01-15T10:00');
  assert.equal((await app.book('2030-01-16', '10:00', '09:00')).status, 400);
  assert.equal((await app.book('2030-01-16', '10:00', '10:00')).status, 400);
  assert.equal((await app.list()).length, 0);
});

test('cho phép đặt phòng từ đúng thời điểm hiện tại trở đi', async (t) => {
  const app = await startApp(t, '2030-01-15T10:00');
  assert.equal((await app.book('2030-01-15', '10:00', '11:00')).status, 201);
});
