// Tiện ích riêng cho người soạn dữ liệu. Chạy "node js/sync-data.cjs" tại thư mục gốc.
const fs = require('node:fs');
const path = require('node:path');
const db = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'db.json'), 'utf8'));
const fields = [
  'users',
  'courses',
  'chapters',
  'lessons',
  'attackScenarios',
  'awarenessQuestions',
  'cryptoLabs',
  'submissions',
  'passwordPolicies',
  'records',
  'aiTutorLogs',
  'notifications',
  'feedback',
];
for (const key of fields) {
  if (!Array.isArray(db[key])) throw Error('Thiếu bảng ' + key);
  const ids = new Set(db[key].map((r) => r.id));
  if (ids.has(undefined) || ids.size !== db[key].length)
    throw Error('Kiểm tra mã định danh trong ' + key);
}
if (!db.config) throw Error('Thiếu cấu hình.');
fs.writeFileSync(
  path.join(__dirname, 'data.js'),
  '// Bản sao db.json để mở trực tiếp qua file://.\nconst initialData = ' +
    JSON.stringify(db, null, 2) +
    ';\n'
);
console.log('Đã đồng bộ db.json sang js/data.js.');
