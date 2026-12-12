const { chromium } = require('playwright'),
  fs = require('fs'),
  { pathToFileURL } = require('url'),
  assert = require('assert/strict');
const root =
  process.env.TEST_URL || pathToFileURL(require('node:path').resolve(__dirname, '../..') + '/').href;
(async () => {
  const browser = await chromium.launch({ channel: 'msedge', headless: true });
  const page = await browser.newPage({
    viewport: { width: 1366, height: 768 },
    offline: root.startsWith('file'),
    reducedMotion: 'reduce',
  });
  page.setDefaultTimeout(4000);
  const issues = [];
  page.on('pageerror', (e) => {
    console.error(e);
    issues.push(String(e));
  });
  const body = () => page.locator('body').innerText();
  const goto = async (k) => {
    await page.goto(root + 'html/' + k + '.html');
    await page.waitForSelector('#content[aria-busy="false"]');
  };
  const click = async (s) => page.locator(s).first().click();
  const doAction = (name, id) =>
    click('[data-action="' + name + '"]' + (id !== undefined ? '[data-id="' + id + '"]' : ''));
  const fill = (n, v) =>
    page
      .locator('[name="' + n + '"]')
      .last()
      .fill(v);
  const sel = (n, v) =>
    page
      .locator('[name="' + n + '"]')
      .last()
      .selectOption(v);
  const submit = async () => click('form [type=submit]');
  const get = async (expr) => page.evaluate(expr);
  const demo = async (id, role) => {
    await goto('login');
    await doAction('demo', id);
    await page.waitForURL('**/' + role + '-dashboard.html');
  };
  try {
    await page.goto(root + 'index.html');
    await click('.btn-cta');
    await page.waitForURL('**/visitor-attack-preview.html');
    await doAction('forward');
    await doAction('back');
    await goto('visitor-topic-feedback');
    await fill('title', 'Bảo vệ dữ liệu cá nhân');
    await fill('body', 'Nhận diện ứng dụng yêu cầu quyền quá mức.');
    await submit();
    assert.match(await body(), /Đang chờ/);
    await demo('u3', 'admin');
    await doAction('approve');
    await goto('visitor-topic-feedback');
    assert.match(await body(), /Đã duyệt/);
    console.log('PASS preview, guest sends, admin approves, guest reads');
    await goto('admin-user-management');
    await doAction('edit', '');
    await fill('name', 'Người học mẫu');
    await fill('email', 'tuan@demo.test');
    await fill('password', 'Valid-Demo-Only-26');
    await submit();
    await page.waitForSelector('dialog:not([open])', { state: 'attached' });
    await page.fill('#search', 'nguoi hoc');
    assert.equal(await page.locator('tbody tr').count(), 1);
    const id = await get(() => db.users[0].id);
    await doAction('edit', id);
    await sel('role', 'teacher');
    await submit();
    assert.equal(await get(() => db.users[0].role), 'teacher');
    await doAction('disable', id);
    await doAction('confirmChange', id);
    assert.equal(await get(() => db.users[0].active), false);
    await doAction('disable', id);
    await doAction('confirmChange', id);
    assert.equal(await get(() => db.users[0].active), true);
    await goto('admin-scenario-config');
    await doAction('tab', 'chapters');
    await doAction('edit', '');
    await fill('title', 'Học liệu kiểm tra');
    await submit();
    await doAction('tab', 'rights');
    await click('[name=preview]');
    await submit();
    await goto('visitor-attack-preview');
    assert.match(await body(), /tạm đóng/);
    await goto('admin-scenario-config');
    await doAction('tab', 'rights');
    await click('[name=preview]');
    await submit();
    console.log('PASS user CRUD, diacritic search, permissions and chapter');
    await demo('u2', 'teacher');
    await goto('teacher-lessons');
    await doAction('edit', '');
    await fill('title', 'Bài học kiểm tra');
    await fill('body', 'Nội dung bài giảng dùng trong kiểm thử xuyên vai trò.');
    await submit();
    const lid = await get(() => db.lessons[0].id);
    await doAction('disable', lid);
    await doAction('confirmChange', lid);
    await doAction('disable', lid);
    await doAction('confirmChange', lid);
    await goto('teacher-attack-scenario-build');
    await doAction('edit', '');
    await fill('title', 'Tình huống lớp học');
    await doAction('addStep');
    assert.equal(await page.locator('.step').count(), 3);
    await doAction('deleteStep');
    for (let i = 0; i < 2; i++) {
      await fill('label' + i, 'Mốc ' + i);
      await fill('event' + i, 'Ghi nhận thư lạ ' + i);
      await fill('defense' + i, 'Kiểm tra nguồn ' + i);
    }
    await submit();
    assert.match(await body(), /Tình huống lớp học/);
    await goto('teacher-exercise-build');
    await doAction('edit', '');
    await fill('title', 'Bài nộp E2E');
    await fill('sender', 'Đề mẫu');
    await fill('scenario', 'Thư giả lập từ tài khoản chưa được xác minh.');
    await sel('answer', 'Nghi ngờ');
    await fill('explanation', 'Hãy kiểm tra qua kênh xác minh độc lập.');
    await submit();
    const qid = await get(() => db.awarenessQuestions[0].id);
    console.log('PASS create and restore lessons, build scenario and question', qid);
    await demo('u1', 'student');
    await goto('admin-dashboard');
    await page.waitForURL('**/403.html');
    await goto('student-lessons');
    assert.match(await body(), /Bài học kiểm tra/);
    await doAction('lesson', lid);
    await goto('student-attack-sim');
    await doAction('forward');
    await doAction('complete');
    assert.match(await body(), /Hoàn thành mô phỏng/);
    await click('a[href="student-security-awareness.html"].primary');
    await page.waitForSelector('[name=choice]');
    await submit();
    assert.equal(await page.locator('[name=choice]:invalid').count(), 3);
    await click('[value="Nguy hiểm"]');
    await submit();
    assert.match(await body(), /Hãy xem lại dấu hiệu/);
    await doAction('modify');
    await click('[value="Nghi ngờ"]');
    await fill('reason', 'Cần xác minh qua kênh khác.');
    await submit();
    assert.match(await body(), /Nhận định chính xác/);
    const pid = await get(() => db.submissions[0].id);
    await demo('u2', 'teacher');
    await goto('teacher-exercise-build');
    await doAction('edit', qid);
    await fill('title', 'Tên mới sau khi nộp');
    await submit();
    await goto('teacher-grading');
    await doAction('grade', pid);
    assert.match(await page.locator('dialog').innerText(), /Bài nộp E2E/);
    await fill('score', '13');
    await fill('comment', 'Kiểm tra điểm');
    await submit();
    assert(await page.locator('dialog').isVisible());
    await fill('score', '9.5');
    await fill('comment', 'Nhận xét xuyên vai trò');
    await submit();
    await goto('teacher-class-analysis');
    const download = page.waitForEvent('download');
    await doAction('csv');
    const f = await download;
    assert((await f.suggestedFilename()).endsWith('csv'));
    await demo('u1', 'student');
    assert.match(await body(), /Nhận xét xuyên vai trò/);
    assert.match(await body(), /9.5/);
    await goto('notifications');
    await doAction('readAll');
    assert.equal(await page.locator('.notice b').count(), 0);
    console.log('PASS 403, learn, simulation, validate, submit, edit, grade, score, notify, CSV');
    await goto('student-crypto-auth');
    await fill('sample', 'xyz');
    assert.equal(await page.innerText('#result'), 'abc');
    await submit();
    await sel('lab', 'lab2');
    await fill('sample', 'abc');
    await page.waitForFunction(() => document.querySelector('#result').innerText.startsWith('ba7816'));
    await sel('lab', 'lab3');
    await fill('sample', 'Only-Lab-Sample!');
    await submit();
    assert(!(await get(() => localStorage.getItem(DB_KEY).includes('Only-Lab-Sample!'))));
    await click('[name=factor2]');
    assert.match(await page.innerText('#matrix'), /Chưa đủ/);
    await goto('student-defense-guide');
    await click('[name=check0]');
    await doAction('flip');
    await doAction('quick');
    await doAction('guess', String(await get(() => correctIndex)));
    assert.match(await page.locator('dialog').innerText(), /Chính xác/);
    await page.keyboard.press('Escape');
    await goto('settings');
    await sel('theme', 'light');
    await click('[name=quiet]');
    await submit();
    await goto('profile');
    assert.equal(await page.locator('html').getAttribute('data-theme'), 'light');
    await fill('name', 'Sinh viên mới');
    await submit();
    assert.match(await body(), /Sinh viên mới/);
    await doAction('logout');
    await page.waitForURL('**/index.html');
    console.log('PASS lab, hash, local privacy, matrix, quiz, settings, profile');
    await goto('register');
    await fill('name', 'Tài khoản thử');
    await fill('email', 'new@sl.test');
    await fill('password', 'Mock-Registration-123');
    await fill('confirm', 'Mock-Registration-123');
    await submit();
    await page.waitForURL('**/student-dashboard.html');
    await doAction('logout');
    await page.waitForURL('**/index.html');
    await goto('forgot-password');
    await fill('email', 'new@sl.test');
    await submit();
    await fill('code', await page.innerText('#mock-code'));
    await fill('password', 'Mock-Reset-123');
    await fill('confirm', 'Mock-Reset-123');
    await submit();
    await page.waitForSelector('#content a');
    await goto('login');
    await fill('email', 'new@sl.test');
    await fill('password', 'Mock-Reset-123');
    await submit();
    await page.waitForURL('**/student-dashboard.html');
    await page.setViewportSize({ width: 390, height: 844 });
    await click('#toggle');
    await click('#sidebar [href="student-attack-sim.html"]');
    await page.waitForURL('**/student-attack-sim.html');
    assert.deepEqual(issues, []);
    console.log('PASS registration, reset, login and mobile navigation');
  } catch (e) {
    console.log('FAIL', page.url(), (await body()).slice(-800));
    throw e;
  } finally {
    await browser.close();
  }
})().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});
