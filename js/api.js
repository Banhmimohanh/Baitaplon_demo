'use strict';
// Mock API dùng chung cho tất cả các trang. Mỗi tab có phiên riêng.
const DB_KEY = 'securelearn.cse122.v1';
const SESSION = 'securelearn.session';
let db, user, guestId;
const uid = () => crypto.randomUUID();
const now = () => new Date().toISOString();
const find = (table, id) => db[table].find((row) => row.id === id);
const active = (table) => db[table].filter((row) => row.active);
const live = (table, id) => !!find(table, id)?.active;
function available(table) {
  return active(table).filter((row) => {
    const chapter = row.chapterId && find('chapters', row.chapterId);
    if (row.chapterId && (!chapter?.active || !live('courses', chapter.courseId))) return false;
    if (row.courseId && !live('courses', row.courseId)) return false;
    return table !== 'cryptoLabs' || db.config.studentLab;
  });
}
function refreshUser() {
  user = active('users').find((row) => row.id === sessionStorage.getItem(SESSION));
}
async function loadData() {
  const existing = localStorage.getItem(DB_KEY);
  if (existing) db = JSON.parse(existing);
  else {
    if (location.protocol === 'file:') db = structuredClone(initialData);
    else {
      const response = await fetch(new URL('db.json', new URL(base, location.href)));
      if (!response.ok) throw Error('Không tải được db.json. Kiểm tra vị trí tệp và thử lại.');
      db = await response.json();
    }
  }
  if (
    !db.config ||
    !Object.keys(initialData).every((key) => !Array.isArray(initialData[key]) || Array.isArray(db[key]))
  ) {
    throw Error('Dữ liệu học phần thiếu bảng. Kiểm tra lại db.json.');
  }
  if (!existing) localStorage.setItem(DB_KEY, JSON.stringify(db));
  refreshUser();
  guestId = localStorage.getItem('securelearn.visitor') || uid();
  localStorage.setItem('securelearn.visitor', guestId);
}
function add(table, values) {
  const row = { id: uid(), createdAt: now(), active: true, ...values, updatedAt: now() };
  db[table].unshift(row);
  return row;
}
function update(row, values) {
  if (!row) throw Error('Dữ liệu đã thay đổi. Hãy tải lại trang.');
  return Object.assign(row, values, { updatedAt: now() });
}
function save() {
  try {
    const current = JSON.parse(localStorage.getItem(DB_KEY));
    if ((current?.revision || 0) !== (db.revision || 0)) throw Error('conflict');
    db.revision = (db.revision || 0) + 1;
    localStorage.setItem(DB_KEY, JSON.stringify(db));
    refreshUser();
  } catch (error) {
    const backup = localStorage.getItem(DB_KEY);
    if (backup) {
      db = JSON.parse(backup);
      refreshUser();
    }
    throw Error(
      error.message === 'conflict'
        ? 'Dữ liệu vừa thay đổi ở thẻ khác. Tải lại trang rồi thử lại.'
        : 'Không ghi được dữ liệu. Kiểm tra dung lượng trình duyệt.'
    );
  }
}
function notify(userId, text, page) {
  add('notifications', { userId, text, page, read: false });
}
const done = (target, userId = user?.id) =>
  active('records').some((r) => r.userId === userId && r.target === target);
function mark(target, details = '') {
  const prior = db.records.find((r) => r.userId === user.id && r.target === target);
  if (prior) update(prior, { active: true, details });
  else add('records', { userId: user.id, target, details });
}
function submissions(id) {
  return active('submissions').filter((s) => s.userId === id && s.status !== 'Đã hủy');
}
function resultOf(q, id = user?.id) {
  return submissions(id).find((s) => s.questionId === q);
}
function progress(table, id = user?.id, chapter = '') {
  const entries = available(table).filter((x) => !chapter || x.chapterId === chapter);
  const count = entries.filter((x) =>
    table === 'awarenessQuestions'
      ? ['Đạt', 'Chưa đạt', 'Đang chờ'].includes(resultOf(x.id, id)?.status)
      : done(x.id, id)
  ).length;
  return { count, total: entries.length, pct: percent(count, entries.length) };
}
const percent = (n, total) => (total ? Math.round((n * 100) / total) : 0);
const mean = (list) =>
  list.length ? +(list.reduce((a, b) => a + b, 0) / list.length).toFixed(1) : null;
function avgScore(id) {
  return mean(
    available('awarenessQuestions')
      .map((q) => resultOf(q.id, id)?.score)
      .filter(Number.isFinite)
  );
}
async function credentials(password, salt = uid()) {
  const encoder = new TextEncoder();
  const key = await crypto.subtle.importKey('raw', encoder.encode(password), 'PBKDF2', false, [
    'deriveBits',
  ]);
  const bits = await crypto.subtle.deriveBits(
    { name: 'PBKDF2', hash: 'SHA-256', salt: encoder.encode(salt), iterations: 100000 },
    key,
    256
  );
  return { salt, hash: hex(bits) };
}
const hex = (buffer) =>
  Array.from(new Uint8Array(buffer), (b) => b.toString(16).padStart(2, '0')).join('');
function checkEmail(email, id) {
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) throw Error('Nhập địa chỉ email hợp lệ.');
  if (db.users.some((row) => row.id !== id && row.email.toLowerCase() === email.toLowerCase()))
    throw Error('Email này đã có tài khoản.');
}
