'use strict';
views['admin-dashboard'] = () => {
  const pending = db.feedback.filter((item) => item.status === 'Đang chờ').length;
  show(
    metrics([
      [active('users').length, 'Tài khoản hoạt động'],
      [available('lessons').length, 'Bài giảng'],
      [available('attackScenarios').length, 'Kịch bản'],
      [pending, 'Góp ý chờ duyệt'],
    ]) +
      `<div class="bar">${link('admin-user-management', 'Quản lý tài khoản', 'primary')}${link('admin-scenario-config', 'Cấu hình học phần')}</div>` +
      panel(
        'Góp ý từ khách',
        db.feedback.length
          ? db.feedback
              .map(
                (
                  row
                ) => `<article class="item"><div><small>${date(row.createdAt)}</small><h3>${esc(row.title)}</h3><p>${txt(row.body)}</p>${state(row.status)}</div>
    ${row.status === 'Đang chờ' ? '<div class="bar">' + btn('approve', 'Duyệt', row.id, 'small-btn') + btn('reject', 'Từ chối', row.id, 'plain') + '</div>' : ''}</article>`
              )
              .join('')
          : empty('Chưa nhận được đề xuất nào.')
      ) +
      panel(
        'Phân bố tài khoản',
        roleOptions
          .map(([key, t]) => {
            const n = active('users').filter((u) => u.role === key).length;
            return `<div class="chart-row"><div class="line">${t}<b>${n}</b></div>${meter(percent(n, active('users').length), t)}</div>`;
          })
          .join('')
      )
  );
};
function resolveTopic(id, status) {
  const row = find('feedback', id);
  if (row.status !== 'Đang chờ') return;
  update(row, { status });
  if (status === 'Đã duyệt')
    active('users')
      .filter((u) => u.role === 'teacher')
      .forEach((u) =>
        notify(u.id, 'Chủ đề được đề xuất · ' + row.title + '. ' + row.body, 'teacher-lessons')
      );
  save();
  redraw('Đã xử lý đề xuất.');
}
actions.approve = (id) => resolveTopic(id, 'Đã duyệt');
actions.reject = (id) => resolveTopic(id, 'Bị từ chối');
const tabs = {
  courses: 'Khóa học',
  chapters: 'Chương',
  attackScenarios: 'Kịch bản mẫu',
  cryptoLabs: 'Bài lab',
  passwordPolicies: 'Mật khẩu',
  rights: 'Quyền truy cập',
};
views['admin-scenario-config'] = () => {
  const bar = `<div class="tabs">${Object.entries(tabs)
    .map(([key, t]) => btn('tab', t, key, entity === key ? 'primary' : 'secondary'))
    .join('')}</div>`;
  if (entity !== 'rights') return manage(bar);
  const controls = [
    ['registration', 'Cho phép đăng ký sinh viên'],
    ['preview', 'Cho phép khách xem mô phỏng'],
    ['studentLab', 'Mở phòng thực hành cho sinh viên'],
    ['teacherPublish', 'Cho phép giảng viên biên soạn học liệu'],
  ];
  show(
    bar +
      panel(
        'Quyền truy cập',
        `<form data-form="rights">${controls.map(([key, t]) => toggle(key, t, db.config[key])).join('')}${submit('Lưu cấu hình')}</form>`
      )
  );
};
actions.tab = (key) => {
  entity = key;
  redraw();
};
forms.rights = (d) => {
  Object.keys(db.config).forEach((key) => (db.config[key] = !!d[key]));
  save();
  redraw('Đã cập nhật quyền truy cập.');
};
