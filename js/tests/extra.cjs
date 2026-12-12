const { chromium } = require('playwright'),
  assert = require('assert/strict'),
  { pathToFileURL } = require('url');
const root = pathToFileURL(require('node:path').resolve(__dirname, '../..') + '/').href;
(async () => {
  const browser = await chromium.launch({ channel: 'msedge' });
  const p = await browser.newPage({
    viewport: { width: 375, height: 780 },
    isMobile: true,
    hasTouch: true,
    offline: true,
  });
  const errors = [];
  p.on('pageerror', (e) => errors.push(String(e)));
  p.setDefaultTimeout(6500);
  const open = async (k) => {
    await p.goto(root + 'html/' + k + '.html');
    await p.waitForSelector('[aria-busy=false]');
  };
  const a = (name, id = '') =>
    p
      .locator('[data-action="' + name + '"]' + (id ? '[data-id="' + id + '"]' : ''))
      .first()
      .click();
  const form = () => p.locator('form [type=submit]').first().click();
  const demo = async (id) => {
    await open('login');
    await a('demo', id);
    await p.waitForURL('**/*dashboard.html');
  };
  try {
    await p.goto(root + 'index.html', { waitUntil: 'domcontentloaded' });
    await p.waitForFunction(
      () =>
        !document.documentElement.classList.contains('intro') &&
        document.querySelector('video').currentTime > 0,
    );
    await p.tap('.burger');
    await p.tap('button.mrow');
    await p.tap('#mobile-course a:first-child');
    await p.waitForURL('**/visitor-course.html');
    console.log('PASS final intro + local video + menu accordion');
    await demo('u1');
    await open('student-security-awareness');
    await p.check('[value="Nguy hiểm"]');
    await form();
    await a('cancelWork');
    assert.equal(await p.evaluate(() => db.submissions[0].status), 'Đã hủy');
    await p.check('[value="An toàn"]');
    await form();
    const id = await p.evaluate(() => db.submissions[0].id);
    await demo('u2');
    await open('teacher-grading');
    await a('grade', id);
    await p.selectOption('[name=decision]', 'reject');
    await p.fill('textarea', 'Vui lòng xác minh lại.');
    await form();
    await demo('u1');
    await open('student-security-awareness');
    await a('question', 'q1');
    await a('modify');
    await p.check('[value="Nguy hiểm"]');
    await form();
    assert.equal(await p.evaluate(() => db.submissions[0].status), 'Đang chờ');
    console.log('PASS cancellation + rejection + resubmission');
    await demo('u3');
    await open('admin-scenario-config');
    await a('tab', 'rights');
    await p.uncheck('[name=teacherPublish]');
    await p.uncheck('[name=studentLab]');
    await form();
    await demo('u2');
    await open('teacher-lessons');
    assert(await p.locator('[data-action=edit]').first().isDisabled());
    await demo('u1');
    await open('student-crypto-auth');
    assert(await p.locator('.empty').count());
    await p.evaluate(() => localStorage.setItem(DB_KEY, '{}'));
    await p.reload();
    assert.match(await p.locator('#content').innerText(), /Thử lại/);
    assert.deepEqual(errors, []);
    console.log('PASS permissions + empty and error states');
  } catch (e) {
    console.log('error', p.url(), (await p.locator('body').innerText()).slice(-500));
    throw e;
  } finally {
    await browser.close();
  }
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
