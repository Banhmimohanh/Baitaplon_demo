'use strict';
const units = [
  ['lessons', 'Bài giảng', 'student-lessons', 'lesson'],
  ['attackScenarios', 'Mô phỏng', 'student-attack-sim', 'attack'],
  ['awarenessQuestions', 'Nhận thức bảo mật', 'student-security-awareness', 'quiz'],
  ['cryptoLabs', 'Mã hóa và xác thực', 'student-crypto-auth', 'lab'],
];
views['student-dashboard'] = () => {
  const status = units.map(([key]) => progress(key));
  const total = status.reduce((s, r) => s + r.total, 0),
    count = status.reduce((s, r) => s + r.count, 0);
  const pct = percent(count, total);
  const next = units[status.findIndex((r) => r.count < r.total)]?.[2] || 'student-defense-guide';
  const work = db.submissions.filter((s) => s.userId === user.id);
  $('#intro').textContent =
    'Chào ' + user.name + '. Bạn đã hoàn thành ' + count + ' trong ' + total + ' hoạt động.';
  show(`<section class="banner"><div><span class="eyebrow">TIẾN ĐỘ HỌC PHẦN</span>
    <strong>${pct}%</strong>${meter(pct, 'Tiến độ tổng thể')}${link(next, total && count < total ? 'Tiếp tục học' : 'Ôn tập', 'primary')}</div></section>
    <div class="split">${panel('Hoạt động', units.map(([, title, path, glyph], i) => `<a class="activity" href="${route(path)}">${icon(glyph)}<div><h3>${title}</h3>${meter(status[i].pct, title)}</div><span class="mono">${status[i].count} / ${status[i].total}</span>${icon('arrow')}</a>`).join(''))}
    ${panel(
      'Điểm nhận thức',
      `<div class="big">${avgScore(user.id) ?? '—'} <small>/ 10</small></div>
      <p class="hint">Điểm trung bình các bài mới nhất đã được chấm trong học phần đang mở. Bài chờ chấm được tính vào tiến độ.</p>${link('student-security-awareness', 'Mở bài tập')}`
    )}</div>
    ${panel(
      'Bài nộp và phản hồi',
      work.length
        ? table(
            ['Bài tập', 'Trạng thái', 'Điểm', 'Nhận xét'],
            work.map((s) => [
              `<a href="student-security-awareness.html?id=${s.questionId}">${esc(s.snapshot.title)}</a>`,
              state(s.status),
              s.score ?? '—',
              esc(s.comment || '—'),
            ])
          )
        : empty('Chưa có bài nộp. Làm bài nhận thức để nhận phản hồi.')
    )}`);
};
views['visitor-course'] = () => {
  const chapters = available('chapters');
  const courses = active('courses');
  const id =
    query.get('module') === 'crypto' ? 'ch4' : query.get('module') === 'awareness' ? 'ch1' : '';
  show(`<div class="bar">${link('visitor-attack-preview', 'Xem mô phỏng', 'primary')}${link('visitor-topic-feedback', 'Góp ý chủ đề')}</div>
  ${
    courses.length
      ? courses
          .map((c) =>
            panel(
              c.title,
              '<p>' +
                esc(c.description) +
                '</p>' +
                chapters
                  .filter((ch) => ch.courseId === c.id)
                  .map((ch, i) => {
                    const lessons = available('lessons').filter((l) => l.chapterId === ch.id);
                    return `<details ${id === ch.id || (!id && !i) ? 'open' : ''}><summary>${i + 1}. ${esc(ch.title)}</summary>${lessons.length ? lessons.map((l) => '<p>' + esc(l.title) + '</p>').join('') : empty('Đang cập nhật bài giảng.')}</details>`;
                  })
                  .join('')
            )
          )
          .join('')
      : empty('Chưa có học phần đang mở.')
  }`);
};
views['student-lessons'] = () => {
  const lessons = available('lessons');
  show(
    searchBar(
      'Tìm bài giảng',
      available('chapters').map((ch) => [ch.id, ch.title])
    )
  );
  filterList(
    lessons,
    (l) => l.chapterId,
    (rows) =>
      rows
        .map(
          (
            l,
            i
          ) => `<details class="lesson" ${!i ? 'open' : ''}><summary>${esc(l.title)} ${done(l.id) ? state('Hoàn thành') : ''}</summary>
    <small>${esc(chapterName(l.chapterId))}</small><p>${txt(l.body)}</p>
    <div class="bar">${btn('lesson', done(l.id) ? 'Đánh dấu chưa học' : 'Hoàn thành bài', l.id, done(l.id) ? 'secondary' : 'primary')}${link('student-attack-sim', 'Thực hành')}</div></details>`
        )
        .join(''),
    (l) => l.title + ' ' + l.body + ' ' + chapterName(l.chapterId)
  );
};
actions.lesson = (id, button) => {
  const prior = active('records').find((r) => r.userId === user.id && r.target === id);
  if (prior) update(prior, { active: false });
  else mark(id);
  save();
  const summary = button.closest('details').querySelector('summary');
  summary.innerHTML = esc(find('lessons', id).title) + (prior ? '' : state('Hoàn thành'));
  button.textContent = prior ? 'Hoàn thành bài' : 'Đánh dấu chưa học';
  button.className = 'btn ' + (prior ? 'primary' : 'secondary');
  toast('Đã cập nhật tiến độ.');
};
let labId,
  output = '',
  generation = 0;
views['student-crypto-auth'] = () => {
  const labs = available('cryptoLabs');
  if (!labs.length) return show(empty('Chưa có bài thực hành đang mở. Hãy liên hệ quản trị viên.'));
  const lab = labs.find((row) => row.id === labId) || labs[0];
  labId = lab.id;
  const strength = lab.mode === 'strength';
  const last = active('records').find((r) => r.target === labId && r.userId === user.id);
  const hints = {
    shift:
      'Chỉ dịch các chữ A–Z và a–z. Thử đổi dấu của độ dịch để giải mã. Đây là mô hình học tập, không dùng để bảo vệ dữ liệu.',
    hash: 'Thử thay đổi một ký tự và so sánh hai dấu băm SHA-256. Phép băm không có thao tác giải mã tương ứng.',
    strength:
      'Chỉ nhập chuỗi giả lập. Thanh đo minh họa tiêu chí của lớp, không dự đoán khả năng bị xâm phạm.',
  };
  show(`<div class="split">${panel(
    'Thực hành',
    `<form data-form="lab">
    ${select(
      'lab',
      'Chọn bài',
      labs.map((l) => [l.id, l.title]),
      labId,
      'data-change="lab"'
    )}<p>${hints[lab.mode]}</p>
    ${field('sample', strength ? 'Chuỗi mật khẩu mẫu' : 'Văn bản mẫu', '', strength ? 'password' : 'text', 'required maxlength="240" autocomplete="off" placeholder="Nhập dữ liệu giả lập"')}
    ${lab.mode === 'shift' ? field('offset', 'Độ dịch', 3, 'number', 'required min="-25" max="25"') : ''}
    <div class="output"><small>KẾT QUẢ</small><output id="result" aria-live="polite">Chờ nhập dữ liệu…</output>${strength ? meter(0, 'Điểm minh họa') : ''}</div>
    <p class="hint">Chỉ lưu tiến độ và loại phép thử. Nội dung nhập không được lưu.</p>
    ${submit('Lưu kết quả')}${last ? '<small>Kết quả đã lưu · ' + esc(last.details) + ' · ' + date(last.updatedAt) + '</small>' : ''}</form>`
  )}
    ${panel(
      'Ma trận xác thực',
      table(
        ['Yếu tố', 'Ví dụ'],
        [
          ['Điều bạn biết', 'Mật khẩu, PIN'],
          ['Thứ bạn có', 'Khóa bảo mật'],
          ['Đặc điểm của bạn', 'Vân tay'],
        ]
      ) +
        `<p>Chọn hai phương thức để so sánh nhóm yếu tố.</p><div class="checks">${['Mật khẩu', 'PIN', 'Khóa bảo mật', 'Vân tay'].map((v, i) => toggle('factor' + i, v, i === 0 || i === 2)).join('')}</div><p id="matrix" aria-live="polite"></p>`
    )}</div>`);
  const form = $('[data-form="lab"]');
  const refresh = async () => {
    const run = ++generation;
    const input = form.elements.sample.value;
    const result = $('#result');
    const saveButton = form.querySelector('[type=submit]');
    output = '';
    saveButton.disabled = true;
    if (!input.trim()) {
      result.textContent = 'Chờ nhập dữ liệu…';
      if (strength) $('progress').value = 0;
      return;
    }
    let value, detail;
    if (lab.mode === 'hash') {
      const data = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(input));
      if (generation !== run) return;
      value = hex(data);
      detail = 'Đã tạo dấu băm SHA-256';
    } else if (strength) {
      const policy = active('passwordPolicies')[0] || { minLength: 15 };
      const special = /[^\p{L}\p{N}\s]/u.test(input);
      const size = Array.from(input).length;
      let points =
        Math.min(80, Math.floor((80 * size) / policy.minLength)) + (new Set(input).size >= 8 ? 20 : 0);
      if (policy.requireSpecial && !special) points = Math.max(0, points - 20);
      if (/^(.)\1+$/.test(input)) points = Math.min(20, points);
      $('progress').value = points;
      detail = points + ' / 100 điểm minh họa';
      value =
        detail +
        ' · ' +
        size +
        '/' +
        policy.minLength +
        ' ký tự theo mốc của lớp.' +
        (policy.requireSpecial && !special ? ' Quy tắc mẫu còn thiếu ký tự đặc biệt.' : '');
    } else {
      const amount = Number(form.elements.offset.value);
      if (!form.elements.offset.value || !Number.isInteger(amount) || Math.abs(amount) > 25) {
        result.textContent = 'Độ dịch từ −25 đến 25.';
        return;
      }
      value = input.replace(/[a-z]/gi, (c) => {
        const start = c >= 'a' ? 97 : 65;
        return String.fromCharCode(start + ((c.charCodeAt(0) - start + 26 + amount) % 26));
      });
      detail = 'Dịch ' + amount + ' vị trí';
    }
    output = detail;
    result.textContent = value;
    saveButton.disabled = false;
  };
  form.oninput = (e) => {
    if (e.target.name !== 'lab')
      refresh().catch(
        () =>
          ($('#result').textContent = 'Cần mở tệp trực tiếp hoặc dùng localhost để chạy Web Crypto.')
      );
  };
  refresh();
  function matrix() {
    const count = new Set(
      all('.checks input:checked').map((el) => ['a', 'a', 'b', 'c'][el.name.at(-1)])
    ).size;
    $('#matrix').textContent =
      count >= 2
        ? 'Đã kết hợp ' + count + ' nhóm yếu tố khác nhau.'
        : 'Chưa đủ hai nhóm. Mật khẩu và PIN đều thuộc nhóm kiến thức.';
  }
  $('.checks').onchange = matrix;
  matrix();
};
changes.lab = (value) => {
  generation++;
  labId = value;
  output = '';
  redraw();
};
forms.lab = () => {
  if (!output) throw Error('Hãy nhập dữ liệu mẫu.');
  mark(labId, output);
  save();
  output = '';
  redraw('Đã lưu tiến độ thực hành.');
};
const cards = [
  ['CIA', 'Bí mật, toàn vẹn và sẵn sàng.'],
  ['Mã hóa đối xứng', 'Hai bên sử dụng chung khóa bí mật.'],
  ['Mã hóa bất đối xứng', 'Sử dụng cặp khóa công khai và khóa riêng.'],
  ['Chữ ký số', 'Xác minh nguồn ký và tính toàn vẹn của dữ liệu.'],
  ['Hàm băm', 'Tạo dấu vân tay độ dài cố định cho dữ liệu.'],
];
let flashIndex = 0,
  flipped = false;
views['student-defense-guide'] = () => {
  const list = [
    'Dừng tương tác với nội dung đáng ngờ',
    'Ghi lại thời điểm và kênh tiếp nhận',
    'Xác minh qua kênh độc lập',
    'Báo bộ phận phụ trách an toàn thông tin',
    'Rà soát phiên và đổi mật khẩu nếu đã lộ',
    'Theo dõi phản hồi và cập nhật sự việc',
  ];
  const count = list.filter((_, i) => done('check' + i)).length;
  show(`<div class="split">${panel('Ứng phó với thư đáng ngờ', meter(percent(count, list.length), 'Tiến độ kiểm tra') + list.map((label, i) => toggle('check' + i, label, done('check' + i)).replace('type="checkbox"', 'type="checkbox" data-change="check"')).join('') + '<small>' + count + ' / ' + list.length + ' mục đã kiểm tra</small>')}
    ${panel(
      'Thẻ ghi nhớ',
      `<button class="flash" type="button" data-action="flip"><small>${flashIndex + 1} / ${cards.length} · Lật thẻ ↻</small><strong>${cards[flashIndex][flipped ? 1 : 0]}</strong></button>
    <div class="bar">${btn('nextCard', 'Thẻ tiếp →')}${btn('quick', 'Đố nhanh', '', 'primary')}</div>`
    )}</div>`);
};
changes.check = (_, el) => {
  const key = el.name;
  if (el.checked) mark(key);
  else
    update(
      active('records').find((r) => r.target === key && r.userId === user.id),
      { active: false }
    );
  save();
  redraw();
  $('[name="' + key + '"]').focus({ preventScroll: true });
};
actions.flip = () => {
  flipped = !flipped;
  redraw();
  $('.flash').focus({ preventScroll: true });
};
actions.nextCard = () => {
  flashIndex = (flashIndex + 1) % cards.length;
  flipped = false;
  redraw();
};
let correctIndex = 0;
actions.quick = () => {
  correctIndex = Math.floor(Math.random() * cards.length);
  dialog(
    'Đố nhanh',
    `<p>${cards[correctIndex][1]}</p><div class="stack">${cards.map(([label], i) => btn('guess', label, i)).join('')}</div><p id="guess" role="status"></p>`
  );
};
actions.guess = (i) => {
  $('#dialog [data-action="quick"]')?.remove();
  $('#guess').textContent =
    Number(i) === correctIndex
      ? 'Chính xác! ' + cards[correctIndex][0] + ' là đáp án đúng.'
      : 'Chưa đúng. Thử một khái niệm khác.';
  if (Number(i) === correctIndex)
    $('#guess').insertAdjacentHTML('afterend', btn('quick', 'Câu khác', '', 'primary'));
};
