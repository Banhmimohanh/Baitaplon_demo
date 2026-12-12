'use strict';
// Cùng một trình biên soạn cho giảng viên và quản trị viên.
const types = {
  courses: 'khóa học',
  chapters: 'chương',
  lessons: 'bài giảng',
  attackScenarios: 'kịch bản',
  awarenessQuestions: 'bài tập',
  cryptoLabs: 'bài lab',
  passwordPolicies: 'chính sách',
  users: 'tài khoản',
};
const pageTable = {
  'teacher-lessons': 'lessons',
  'teacher-exercise-build': 'awarenessQuestions',
  'teacher-attack-scenario-build': 'attackScenarios',
  'admin-user-management': 'users',
};
let entity = pageTable[page] || 'courses',
  editingId = '';
const withChapter = ['lessons', 'awarenessQuestions', 'attackScenarios', 'cryptoLabs'];
const teachingAllowed = () => user.role === 'admin' || db.config.teacherPublish;
const modeNames = { shift: 'Dịch chữ cái', hash: 'SHA-256', strength: 'Độ mạnh mật khẩu' };
const roleOptions = Object.entries(roles).filter(([key]) => key !== 'guest');
const archived = () =>
  ['chapters', 'courses', 'lessons', 'cryptoLabs', 'passwordPolicies'].includes(entity);
function itemActions(row) {
  const locked = !teachingAllowed() || (entity === 'users' && row.id === user.id);
  const action = row.active ? (archived() ? 'Lưu trữ' : 'Vô hiệu hóa') : 'Khôi phục';
  return `<div class="bar">${btn('edit', 'Sửa', row.id, 'small-btn', locked)}${btn('disable', action, row.id, 'plain', locked)}</div>`;
}
function manage(prefix = '') {
  const accounts = entity === 'users';
  const states = [
    ['on', 'Đang dùng'],
    ['off', archived() ? 'Đã lưu trữ' : 'Vô hiệu hóa'],
  ];
  const filters = accounts
    ? roleOptions
    : withChapter.includes(entity)
      ? db.chapters.map((r) => [r.id, r.title])
      : [];
  show(
    prefix +
      `<div class="line section-title"><h2>Danh sách ${types[entity]}</h2>${btn('edit', '+ Thêm ' + types[entity], '', 'primary', !teachingAllowed())}</div>
    ${teachingAllowed() ? '' : empty('Quản trị viên đã tạm khóa quyền biên soạn.')}
    ${searchBar('Tìm ' + types[entity], states.concat(filters))}`
  );
  function info(r) {
    if (accounts) return roles[r.role];
    if (r.chapterId) return chapterName(r.chapterId) + (r.type ? ' · ' + r.type : '');
    if (r.courseId) return find('courses', r.courseId)?.title;
    if (entity === 'passwordPolicies') return r.minLength + ' ký tự';
    return r.description;
  }
  const refresh = () => {
    const term = normalize($('#search').value.trim()),
      f = $('#filter').value;
    const rows = db[entity].filter(
      (r) =>
        (!f || f === (r.active ? 'on' : 'off') || r.role === f || r.chapterId === f) &&
        normalize([r.name, r.email, r.title, r.body, r.scenario, info(r)].join(' ')).includes(term)
    );
    $('#list').innerHTML = table(
      [accounts ? 'Họ tên' : 'Tên', accounts ? 'Vai trò' : 'Phân loại', 'Trạng thái', 'Thao tác'],
      rows.map((r) => [
        '<strong>' +
          esc(r.name || r.title) +
          '</strong>' +
          (accounts ? '<small>' + esc(r.email) + '</small>' : ''),
        esc(info(r)),
        state(r.active ? 'Đang dùng' : archived() ? 'Đã lưu trữ' : 'Vô hiệu hóa'),
        itemActions(r),
      ])
    );
  };
  $('#search').oninput = refresh;
  $('#filter').onchange = refresh;
  refresh();
}
if (pageTable[page]) views[page] = () => manage();
function stepInputs(step = {}, i = 0) {
  return `<fieldset class="step"><legend>Bước ${i + 1}</legend>
    ${field('label' + i, 'Tên bước', step.label, 'text', 'required maxlength="32"')}
    ${area('event' + i, 'Dấu hiệu quan sát', step.event, 5, 450)}
    ${area('defense' + i, 'Hành động phòng thủ', step.defense, 5, 450)}</fieldset>`;
}
actions.addStep = () => {
  const i = all('.step').length;
  if (i >= 6) throw Error('Tối đa 6 bước để giữ mô phỏng dễ đọc.');
  $('#steps').insertAdjacentHTML('beforeend', stepInputs({}, i));
  $('.step:last-child input').focus();
};
actions.deleteStep = () => {
  if (all('.step').length <= 2) throw Error('Giữ lại tối thiểu hai bước.');
  $('.step:last-child').remove();
};
actions.edit = (id) => {
  if (!teachingAllowed()) return;
  editingId = id;
  const row = find(entity, id) || {};
  const title = (id ? 'Sửa ' : 'Thêm ') + types[entity];
  const refs = (table, ref) =>
    db[table].filter((item) => item.active || item.id === ref).map((item) => [item.id, item.title]);
  let body = '';
  if (entity === 'users') {
    body =
      field('name', 'Họ và tên', row.name, 'text', 'required minlength="2" maxlength="60"') +
      field('email', 'Email', row.email, 'email', 'required maxlength="120"') +
      select('role', 'Vai trò', roleOptions, row.role) +
      field(
        'password',
        id ? 'Mật khẩu mới (để trống nếu giữ nguyên)' : 'Mật khẩu thử nghiệm',
        '',
        'password',
        (id ? '' : 'required ') + 'autocomplete="new-password" minlength="12" maxlength="128"'
      );
  } else {
    body = field(
      'title',
      'Tên ' + types[entity],
      row.title,
      'text',
      'required minlength="3" maxlength="100"'
    );
    if (withChapter.includes(entity)) {
      const choices = refs('chapters', row.chapterId).map(([key, label]) => [
        key,
        find('courses', find('chapters', key).courseId).title + ' · ' + label,
      ]);
      if (!choices.length) throw Error('Cần tạo hoặc mở lại một chương trước.');
      body += select('chapterId', 'Chương', choices, row.chapterId);
    }
    switch (entity) {
      case 'courses':
        body += area('description', 'Mô tả', row.description);
        break;
      case 'chapters':
        if (!refs('courses', row.courseId).length) throw Error('Cần mở một khóa học trước.');
        body += select('courseId', 'Khóa học', refs('courses', row.courseId), row.courseId);
        break;
      case 'lessons':
        body += area('body', 'Nội dung bài giảng', row.body, 15, 10000);
        break;
      case 'awarenessQuestions':
        body +=
          field('sender', 'Nguồn thông báo mẫu', row.sender) +
          area('scenario', 'Tình huống giả lập', row.scenario, 10) +
          select('answer', 'Nhận định đúng', labels, row.answer) +
          area('explanation', 'Giải thích đáp án', row.explanation, 10);
        break;
      case 'attackScenarios':
        body +=
          select(
            'type',
            'Loại tình huống',
            ['Phishing', 'Brute-force', 'SQL injection', 'XSS'],
            row.type
          ) +
          '<div id="steps">' +
          (row.steps || [{}, {}]).map(stepInputs).join('') +
          '</div><div class="bar">' +
          btn('addStep', '+ Thêm bước') +
          btn('deleteStep', 'Bỏ bước cuối', '', 'plain') +
          '</div>';
        break;
      case 'cryptoLabs':
        body += select('mode', 'Dạng thực hành', Object.entries(modeNames), row.mode);
        break;
      case 'passwordPolicies':
        body +=
          field('minLength', 'Mốc độ dài', row.minLength || 15, 'number', 'required min="8" max="64"') +
          toggle('requireSpecial', 'Thêm tiêu chí ký tự đặc biệt trong ví dụ', row.requireSpecial) +
          '<p class="hint">Chỉ áp dụng một chính sách minh họa. Khi kích hoạt chính sách mới, bản cũ được lưu trữ.</p>';
        break;
    }
  }
  dialog(
    title,
    `<form data-form="editor">${body}<div class="bar">${submit('Lưu ' + types[entity])}${btn('cancel', 'Hủy')}</div></form>`
  );
};
forms.editor = async (d) => {
  if (!teachingAllowed()) throw Error('Quyền biên soạn đã tạm khóa.');
  const prior = find(entity, editingId);
  if (entity === 'users') {
    if (editingId === user.id) throw Error('Hãy sửa tài khoản đang dùng trong Hồ sơ.');
    d.email = d.email.toLowerCase();
    checkEmail(d.email, editingId);
    if (d.password) Object.assign(d, await credentials(d.password));
    delete d.password;
  } else if (entity === 'attackScenarios') {
    d.steps = all('.step').map((_, i) => {
      const step = {};
      for (const name of ['label', 'event', 'defense']) {
        step[name] = d[name + i];
        delete d[name + i];
      }
      return step;
    });
  } else if (entity === 'passwordPolicies') {
    d.minLength = Number(d.minLength);
    d.requireSpecial = !!d.requireSpecial;
    if (!prior || prior.active)
      active(entity)
        .filter((r) => r !== prior)
        .forEach((r) => update(r, { active: false }));
  }
  if (prior) update(prior, d);
  else add(entity, d);
  save();
  redraw('Đã lưu ' + types[entity] + '.');
};
actions.disable = (id) => {
  if (!teachingAllowed() || (entity === 'users' && id === user.id)) return;
  const item = find(entity, id);
  const action = item.active ? (archived() ? 'Lưu trữ' : 'Vô hiệu hóa') : 'Khôi phục';
  dialog(
    action + ' ' + types[entity],
    `<p>${esc(item.name || item.title)}</p><p>Thao tác này giữ nguyên lịch sử. ${['courses', 'chapters'].includes(entity) ? 'Học liệu liên quan sẽ thay đổi trạng thái hiển thị theo chương và khóa học.' : ''}</p><div class="bar">${btn('confirmChange', action, id, 'primary')}${btn('cancel', 'Hủy')}</div>`
  );
};
actions.confirmChange = (id) => {
  const row = find(entity, id);
  if (!teachingAllowed() || (entity === 'users' && id === user.id)) return;
  if (entity === 'passwordPolicies' && !row.active)
    active(entity).forEach((item) => update(item, { active: false }));
  update(row, { active: !row.active });
  save();
  redraw('Đã cập nhật trạng thái.');
};
