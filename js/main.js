'use strict';
const links = {
  guest: [
    ['index', 'home', 'Trang chủ'],
    ['visitor-course', 'lesson', 'Học phần'],
    ['visitor-attack-preview', 'attack', 'Mô phỏng mẫu'],
    ['visitor-topic-feedback', 'message', 'Góp ý chủ đề'],
  ],
  student: [
    ['student-dashboard', 'grid', 'Tổng quan'],
    ['student-lessons', 'lesson', 'Bài giảng'],
    ['student-attack-sim', 'attack', 'Mô phỏng'],
    ['student-security-awareness', 'quiz', 'Nhận thức bảo mật'],
    ['student-crypto-auth', 'lab', 'Mã hóa & xác thực'],
    ['student-defense-guide', 'shield', 'Cẩm nang'],
  ],
  teacher: [
    ['teacher-dashboard', 'grid', 'Tổng quan'],
    ['teacher-lessons', 'lesson', 'Bài giảng'],
    ['teacher-attack-scenario-build', 'attack', 'Kịch bản'],
    ['teacher-exercise-build', 'quiz', 'Bài tập'],
    ['teacher-grading', 'check', 'Chấm bài'],
    ['teacher-class-analysis', 'chart', 'Phân tích lớp'],
  ],
  admin: [
    ['admin-dashboard', 'grid', 'Tổng quan'],
    ['admin-user-management', 'user', 'Tài khoản'],
    ['admin-scenario-config', 'settings', 'Cấu hình học phần'],
  ],
};
function renderShell() {
  const role = user?.role || 'guest';
  const current = catalog[page].role === 'guest' ? 'guest' : role;
  const unread = db.notifications.filter((n) => n.userId === user?.id && !n.read).length;
  const account = user
    ? `<a class="notice" aria-label="Thông báo, ${unread} chưa đọc" href="notifications.html">${icon('bell')}${unread ? '<b>' + unread + '</b>' : ''}</a><a class="identity" href="profile.html"><span>${esc(user.name)}</span><b>${esc(user.name.split(' ').at(-1).slice(0, 1))}</b></a>`
    : link('login', 'Đăng nhập', 'primary');
  $('#topbar').innerHTML =
    `<button class="plain" id="toggle" data-action="menu" aria-expanded="false" aria-controls="sidebar" aria-label="Mở menu">${icon('menu')}</button>
    <a class="brand" href="../index.html"><img src="../assets/mark.svg" alt="">SecureLearn</a>
    <div class="top-end">${account}</div>`;
  const navLink = ([key, glyph, title]) =>
    `<a href="${route(key)}" ${page === key ? 'aria-current="page"' : ''}>${icon(glyph)}${title}</a>`;
  $('#sidebar').innerHTML = `<p class="eyebrow">${roles[current]}</p>
    ${links[current].map(navLink).join('')}
    ${user && current === 'guest' ? navLink([home(), 'grid', 'Khu học tập']) : ''}
    <div class="nav-end">${user ? `${navLink(['profile', 'user', 'Hồ sơ cá nhân'])}${navLink(['settings', 'settings', 'Cài đặt'])}${navLink(['login', 'grid', 'Đổi tài khoản'])}<button type="button" data-action="logout">${icon('logout')}Đăng xuất</button>` : navLink(['register', 'user', 'Tạo tài khoản'])}</div>`;
  $('#context').textContent = 'AN TOÀN THÔNG TIN   /   ' + roles[current].toUpperCase();
  document.documentElement.dataset.theme = user?.theme || 'dark';
  document.documentElement.classList.toggle('quiet', !!user?.quiet);
}
function toggleMenu(open) {
  document.body.classList.toggle('nav-open', open);
  $('#toggle').setAttribute('aria-expanded', String(open));
  $('#toggle').setAttribute('aria-label', open ? 'Đóng menu' : 'Mở menu');
  $('#toggle').innerHTML = icon(open ? 'close' : 'menu');
  $('#shade').hidden = !open;
  $('#main').inert = open;
  $('.top-end').inert = open;
  if (open) $('#sidebar a')?.focus();
  else $('#toggle').focus();
}
actions.menu = () => toggleMenu(!document.body.classList.contains('nav-open'));
actions.logout = () => {
  sessionStorage.removeItem(SESSION);
  go('index');
};
actions.retry = () => location.reload();
document.addEventListener('click', async (event) => {
  const target = event.target.closest('[data-action]');
  if (!target) return;
  try {
    await actions[target.dataset.action]?.(target.dataset.id, target);
  } catch (error) {
    failure(error);
  }
});
document.addEventListener('change', async (event) => {
  const input = event.target;
  try {
    await changes[input.dataset.change]?.(input.value, input);
  } catch (error) {
    failure(error);
  }
});
document.addEventListener('submit', async (event) => {
  event.preventDefault();
  const form = event.target;
  if (form.dataset.busy) return;
  const submitter = event.submitter;
  try {
    const data = Object.fromEntries(new FormData(form));
    for (const [key, value] of Object.entries(data)) {
      const control = form.elements.namedItem(key);
      if (control?.type !== 'password') data[key] = value.trim();
      if (control?.required && (!data[key] || data[key].length < control.minLength))
        throw Error('Vui lòng nhập đủ nội dung, không chỉ dùng khoảng trắng.');
    }
    form.dataset.busy = '1';
    if (submitter) submitter.disabled = true;
    await forms[form.dataset.form](data, form);
  } catch (error) {
    failure(error, form);
  } finally {
    delete form.dataset.busy;
    if (submitter) submitter.disabled = false;
  }
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && document.body.classList.contains('nav-open')) toggleMenu(false);
});
$('#shade').onclick = () => toggleMenu(false);
matchMedia('(max-width: 920px)').addEventListener('change', () => {
  if (document.body.classList.contains('nav-open')) toggleMenu(false);
});
window.addEventListener('pageshow', (event) => {
  if (event.persisted) location.reload();
});
window.addEventListener('storage', (e) => {
  if (e.key === DB_KEY) location.reload();
});
async function start() {
  try {
    await loadData();
    const required = catalog[page].role;
    const locked = ['settings', 'profile', 'notifications'].includes(page);
    if ((locked || !['guest', 'common'].includes(required)) && !user)
      return location.replace('login.html?next=' + page);
    if (links[required] && required !== 'guest' && user.role !== required)
      return location.replace('403.html');
    renderShell();
    await views[page]();
  } catch (error) {
    console.error(error);
    show(
      empty('Không thể hiển thị trang. ' + error.message) +
        btn('retry', 'Thử lại') +
        ' ' +
        link('index', 'Trang chủ')
    );
  }
}
start();
