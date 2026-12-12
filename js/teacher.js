'use strict';
const students = () => active('users').filter((u) => u.role === 'student');
function groupProgress(table, chapter) {
  const cohort = students().map((s) => progress(table, s.id, chapter));
  return percent(
    cohort.reduce((a, r) => a + r.count, 0),
    cohort.reduce((a, r) => a + r.total, 0)
  );
}
views['teacher-dashboard'] = () => {
  const pending = active('submissions').filter((s) => s.status === 'Đang chờ');
  const pct = groupProgress('awarenessQuestions');
  show(
    metrics([
      [students().length, 'Sinh viên'],
      [available('chapters').length, 'Chương đang mở'],
      [pct + '%', 'Đã làm bài nhận thức'],
      [pending.length, 'Bài chờ chấm'],
    ]) +
      `<div class="split">${panel(
        'Bài nộp chờ chấm',
        pending.length
          ? pending
              .slice(0, 6)
              .map(
                (s) =>
                  `<a class="item" href="teacher-grading.html?id=${s.id}"><div><small>${esc(shortName(s.userId))} · ${date(s.updatedAt)}</small><h3>${esc(s.snapshot.title)}</h3></div>${icon('arrow')}</a>`
              )
              .join('')
          : empty('Đã xử lý hết bài chờ chấm.'),
        link('teacher-grading', 'Chấm bài', 'primary')
      )}
    ${panel('Học liệu', `<div class="stack">${link('teacher-lessons', 'Quản lý bài giảng')}${link('teacher-attack-scenario-build', 'Soạn kịch bản')}${link('teacher-exercise-build', 'Tạo bài tập')}${link('teacher-class-analysis', 'Phân tích kết quả')}</div>`)}</div>`
  );
};
let deepLink = query.get('id');
views['teacher-grading'] = () => {
  show(searchBar('Tìm bài hoặc sinh viên', statusNames));
  filterList(
    db.submissions,
    (s) => s.status,
    (rows) =>
      table(
        ['Sinh viên', 'Bài nộp', 'Trạng thái', 'Điểm', 'Thao tác'],
        rows.map((s) => [
          esc(shortName(s.userId)),
          esc(s.snapshot.title) + '<small>' + date(s.updatedAt) + '</small>',
          state(s.status),
          s.score ?? '—',
          btn('grade', s.status === 'Đang chờ' ? 'Chấm bài' : 'Xem bài', s.id, 'small-btn'),
        ])
      ),
    (s) => s.snapshot.title + ' ' + shortName(s.userId)
  );
  if (deepLink && find('submissions', deepLink)) actions.grade(deepLink);
  deepLink = '';
};
let gradingId;
actions.grade = (id) => {
  gradingId = id;
  const row = find('submissions', id),
    q = row.snapshot;
  const readonly = row.status === 'Đã hủy';
  const body = `<p class="hint">${esc(shortName(row.userId))} · ${date(row.createdAt)}</p><p>${txt(q.scenario)}</p>
    <p>Lựa chọn · <b>${esc(row.choice)}</b><br>Đáp án · ${esc(q.answer)}</p>
    <p>Giải thích của sinh viên · ${txt(row.reason || 'Không có')}</p>
    <p class="hint">${txt(q.explanation)}</p>`;
  dialog(
    q.title,
    body +
      (readonly
        ? state('Đã hủy')
        : `<form data-form="grade">
    ${select(
      'decision',
      'Xử lý',
      [
        ['grade', 'Chấm điểm'],
        ['reject', 'Từ chối và yêu cầu nộp lại'],
      ],
      row.status === 'Bị từ chối' ? 'reject' : 'grade',
      'data-change="decision"'
    )}
    ${field('score', 'Điểm từ 0 đến 10 · Đạt từ 5', row.score ?? '', 'number', 'min="0" max="10" step="0.5" required')}
    ${area('comment', 'Phản hồi', row.comment, 3, 1200)}${submit('Trả kết quả')}</form>`)
  );
  if (!readonly) changes.decision($('#dialog select').value);
};
changes.decision = (value) => {
  const field = $('[name="score"]');
  field.disabled = value === 'reject';
  field.required = !field.disabled;
};
forms.grade = (d) => {
  const item = find('submissions', gradingId);
  const score = d.decision === 'reject' ? null : Number(d.score);
  if (score !== null && (!Number.isFinite(score) || score < 0 || score > 10))
    throw Error('Điểm không hợp lệ.');
  const status = score === null ? 'Bị từ chối' : score >= 5 ? 'Đạt' : 'Chưa đạt';
  update(item, { status, score, comment: d.comment, gradedBy: user.id });
  notify(
    item.userId,
    '“' +
      item.snapshot.title +
      '” · ' +
      status +
      (score === null ? '' : ' · ' + score + '/10') +
      '. ' +
      d.comment,
    'student-dashboard'
  );
  save();
  redraw('Đã trả kết quả cho sinh viên.');
};
let csvRows = [];
views['teacher-class-analysis'] = () => {
  const names = ['Sinh viên', 'Bài giảng', 'Kịch bản', 'Bài nhận thức', 'Điểm TB'];
  const rows = students().map((s) => [
    s.name,
    ...['lessons', 'attackScenarios', 'awarenessQuestions'].map((t) => progress(t, s.id).pct + '%'),
    avgScore(s.id) ?? '—',
  ]);
  csvRows = [names, ...rows];
  const chart = (list, measure) =>
    list.length
      ? list
          .map((r) => {
            const pct = measure(r);
            return `<div class="chart-row"><div class="line"><span>${esc(r.title)}</span><span class="mono">${pct}%</span></div>${meter(pct, r.title)}</div>`;
          })
          .join('')
      : empty();
  show(`<div class="split">${panel(
    'Bài giảng đã học theo chương',
    chart(available('chapters'), (ch) => groupProgress('lessons', ch.id))
  )}
    ${panel(
      'Sinh viên hoàn thành mô phỏng',
      chart(available('attackScenarios'), (row) =>
        percent(students().filter((u) => done(row.id, u.id)).length, students().length)
      )
    )}</div>
    ${panel(
      'Tiến độ từng sinh viên',
      table(
        names,
        rows.map((row) => row.map(esc))
      ),
      btn('csv', 'Xuất CSV', '', 'secondary', !rows.length)
    )}
    <p class="hint">Tỷ lệ tính trên sinh viên và học liệu đang hoạt động. Điểm lấy từ lượt mới nhất đã có kết quả của từng câu hiện hành.</p>`);
};
actions.csv = () => {
  const quoted = (v) =>
    '"' +
    String(v)
      .replace(/^[=+@-]/, "'$&")
      .replaceAll('"', '""') +
    '"';
  const file = new Blob(['\ufeff' + csvRows.map((row) => row.map(quoted).join(',')).join('\r\n')], {
    type: 'text/csv;charset=utf-8',
  });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(file);
  a.download = 'SecureLearn-tien-do.csv';
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
};
