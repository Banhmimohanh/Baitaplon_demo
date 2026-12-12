'use strict';
const emailField = (email = '') =>
  field('email', 'Email', email, 'email', 'required autocomplete="email" maxlength="120"');
const newPassword = () =>
  field(
    'password',
    'Mật khẩu thử nghiệm',
    '',
    'password',
    'required minlength="12" maxlength="128" autocomplete="new-password" placeholder="Tối thiểu 12 ký tự"'
  ) +
  field(
    'confirm',
    'Nhập lại mật khẩu',
    '',
    'password',
    'required maxlength="128" autocomplete="new-password"'
  );
const nameField = (name) =>
  field('name', 'Họ và tên', name, 'text', 'required minlength="2" maxlength="60"');
function access(row) {
  if (!row?.active) throw Error('Tài khoản không khả dụng hoặc đã bị vô hiệu hóa.');
  sessionStorage.setItem(SESSION, row.id);
  const next = query.get('next');
  go(catalog[next]?.role === row.role ? next : row.role + '-dashboard');
}
views.login = () => {
  $('#intro').textContent = 'Chọn một vai trò để trải nghiệm hoặc dùng tài khoản đã đăng ký.';
  show(`<section class="demo"><h2>Trải nghiệm nhanh</h2>
    <div class="demo-roles">${['student', 'teacher', 'admin']
      .map((role, i) => {
        const id = 'u' + (i + 1);
        const valid = live('users', id) && find('users', id).role === role;
        return btn('demo', roles[role], id, 'secondary', !valid);
      })
      .join('')}</div></section>
    <form data-form="login">${emailField()}${field('password', 'Mật khẩu', '', 'password', 'required autocomplete="current-password" maxlength="128"')}
    <div class="bar">${submit('Đăng nhập')}<a href="forgot-password.html">Quên mật khẩu?</a></div></form>
    <div class="bar"><a href="register.html">Đăng ký sinh viên →</a></div><p class="hint">Bản học tập cục bộ. Chỉ dùng thông tin giả lập.</p>`);
};
actions.demo = (id) => access(find('users', id));
forms.login = async (d) => {
  const u = db.users.find((x) => x.email === d.email.toLowerCase());
  if (!u || (await credentials(d.password, u.salt)).hash !== u.hash)
    throw Error('Email hoặc mật khẩu chưa đúng.');
  access(u);
};
views.register = () => {
  $('#intro').textContent = 'Dữ liệu chỉ lưu trên trình duyệt này. Hãy dùng email và mật khẩu mẫu.';
  show(
    db.config.registration
      ? `<form data-form="register">${nameField('')}${emailField()}${newPassword()}${submit('Tạo tài khoản')}</form>` +
          link('login', 'Đã có tài khoản')
      : empty('Đăng ký đang tạm đóng.') + link('login', 'Đăng nhập')
  );
};
forms.register = async (d) => {
  checkEmail(d.email);
  if (!db.config.registration || d.password !== d.confirm)
    throw Error('Kiểm tra lại mật khẩu xác nhận.');
  const account = add('users', {
    name: d.name,
    email: d.email.toLowerCase(),
    role: 'student',
    ...(await credentials(d.password)),
  });
  notify(
    account.id,
    'Chào mừng bạn đến với SecureLearn. Bắt đầu từ bài giảng đầu tiên.',
    'student-lessons'
  );
  save();
  access(account);
};
let verification;
views['forgot-password'] = () =>
  show(
    `<form data-form="requestReset">${emailField()}<p class="hint">Hộp thư mô phỏng hiển thị ngay tại đây. Không gửi email thật.</p>${submit('Nhận mã mẫu')}</form>` +
      link('login', 'Đăng nhập')
  );
forms.requestReset = (d) => {
  const row = active('users').find((x) => x.email === d.email.toLowerCase());
  if (!row) throw Error('Chưa có tài khoản đang hoạt động với email này.');
  verification = {
    id: row.id,
    code: String(100000 + (crypto.getRandomValues(new Uint32Array(1))[0] % 900000)),
    until: Date.now() + 300000,
  };
  show(
    `<form data-form="reset"><p>Hộp thư mẫu · Mã xác nhận trong 5 phút <strong id="mock-code">${verification.code}</strong></p>
    ${field('code', 'Mã xác nhận', '', 'text', 'required pattern="[0-9]{6}" maxlength="6" inputmode="numeric"')}${newPassword()}${submit('Đổi mật khẩu')}</form>` +
      btn('retry', 'Xin mã mới')
  );
};
forms.reset = async (d) => {
  if (d.code !== verification.code || Date.now() > verification.until)
    throw Error('Mã chưa đúng hoặc đã hết hạn.');
  if (d.password !== d.confirm) throw Error('Mật khẩu nhập lại chưa khớp.');
  update(find('users', verification.id), await credentials(d.password));
  save();
  verification = null;
  show('<p>Đã đổi mật khẩu.</p>' + link('login', 'Đăng nhập', 'primary'));
};
views.profile = () =>
  show(
    panel(
      roles[user.role],
      `<form data-form="profile">${nameField(user.name)}${emailField(user.email)}${submit('Lưu hồ sơ')}</form>`
    )
  );
forms.profile = (d) => {
  checkEmail(d.email, user.id);
  update(user, { name: d.name, email: d.email.toLowerCase() });
  save();
  renderShell();
  redraw('Đã cập nhật hồ sơ.');
};
views.settings = () =>
  show(
    panel(
      'Hiển thị',
      `<form data-form="settings">
  ${select(
    'theme',
    'Giao diện trang học',
    [
      ['dark', 'Tối'],
      ['light', 'Sáng'],
    ],
    user.theme
  )}
  ${toggle('quiet', 'Giảm chuyển động trên các trang học', user.quiet)}${submit('Lưu cài đặt')}</form>`
    )
  );
forms.settings = (d) => {
  update(user, { theme: d.theme, quiet: !!d.quiet });
  save();
  renderShell();
  redraw('Đã lưu lựa chọn.');
};
views.notifications = () => {
  const notes = db.notifications.filter((n) => n.userId === user.id);
  show(
    panel(
      'Hộp thư',
      notes.length
        ? notes
            .map(
              (n) =>
                `<article class="item"><div><small>${date(n.createdAt)} · ${n.read ? 'Đã đọc' : 'Chưa đọc'}</small><p>${esc(n.text)}</p></div>${btn('openNotice', 'Xem', n.id)}</article>`
            )
            .join('')
        : empty('Bạn chưa có thông báo.'),
      btn('readAll', 'Đánh dấu đã đọc', '', 'secondary', !notes.some((n) => !n.read))
    )
  );
};
actions.readAll = () => {
  db.notifications.filter((n) => n.userId === user.id).forEach((n) => update(n, { read: true }));
  save();
  renderShell();
  redraw('Đã đọc tất cả.');
};
actions.openNotice = (id) => {
  const n = find('notifications', id);
  update(n, { read: true });
  save();
  go(n.page);
};
views['visitor-topic-feedback'] = () => {
  const list = db.feedback.filter((r) => r.visitorId === guestId);
  show(`<div class="split">${panel('Đề xuất học liệu', `<form data-form="feedback">${field('title', 'Chủ đề', '', 'text', 'required minlength="3" maxlength="90"')}${area('body', 'Bạn muốn học điều gì?', '', 10, 1200)}${submit('Gửi góp ý')}</form>`)}
    ${panel('Góp ý từ trình duyệt này', list.length ? list.map((item) => `<article class="entry">${state(item.status)}<h3>${esc(item.title)}</h3><p>${txt(item.body)}</p><small>${date(item.createdAt)}</small>${item.status === 'Đang chờ' ? btn('withdraw', 'Hủy góp ý', item.id, 'plain') : ''}</article>`).join('') : empty('Chưa có góp ý. Nội dung gửi đi sẽ xuất hiện ở đây.'))}</div>`);
};
forms.feedback = (d) => {
  add('feedback', { ...d, visitorId: guestId, status: 'Đang chờ' });
  active('users')
    .filter((u) => u.role === 'admin')
    .forEach((u) => notify(u.id, 'Có đề xuất mới về ' + d.title, 'admin-dashboard'));
  save();
  redraw('Đã gửi góp ý cho quản trị viên.');
};
actions.withdraw = (id) => {
  update(find('feedback', id), { status: 'Đã hủy' });
  save();
  redraw('Đã hủy góp ý.');
};
for (const code of ['403', '404'])
  views[code] = () =>
    show(
      `<div class="error-code">${code}</div><div class="bar">${link(home(), user ? 'Về bảng điều khiển' : 'Về trang chủ', 'primary')}${link('login', 'Đổi tài khoản')}</div>`
    );
