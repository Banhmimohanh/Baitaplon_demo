'use strict';
// Hoạt cảnh khái niệm. Không truy cập mạng hoặc chạy dữ liệu do người dùng nhập.
const preview = page === 'visitor-attack-preview';
let scenarioId = query.get('id'),
  stepIndex = 0;
views[page] = () => {
  if (preview && !db.config.preview)
    return show(
      empty('Giảng viên đang tạm đóng phần xem thử.') + link('visitor-course', 'Xem đề cương')
    );
  const choices = available('attackScenarios').filter(
    (s) => !preview || ['Phishing', 'Brute-force'].includes(s.type)
  );
  if (!choices.length)
    return show(empty('Chưa có kịch bản trong các chương đang mở.') + link(home(), 'Quay về'));
  const scenario = choices.find((s) => s.id === scenarioId) || choices[0];
  scenarioId = scenario.id;
  const { steps, type, title } = scenario;
  const step = steps[stepIndex];
  const last = stepIndex === steps.length - 1;
  const count = String(stepIndex + 1).padStart(2, '0');
  show(`<div class="sim-choose">${select(
    'scenario',
    'Tình huống',
    choices.map((c) => [c.id, c.type + ' · ' + c.title]),
    scenarioId,
    'data-change="scenario"'
  )}
    ${!preview && done(scenarioId) ? state('Hoàn thành') : ''}</div>
    <section class="sim">
      <div class="line"><span class="eyebrow">${esc(type)}</span><span class="mono">BƯỚC ${count} / ${String(steps.length).padStart(2, '0')}</span></div>
      <h2>${esc(title)}</h2>
      <ol class="flow">${steps
        .map(
          (
            s,
            i
          ) => `<li class="${i === stepIndex ? 'current' : i < stepIndex ? 'past' : ''}" ${i === stepIndex ? 'aria-current="step"' : ''}>
        <div>${icon(i === 0 ? 'mail' : i === steps.length - 1 ? 'shield' : 'attack')}<span>${esc(s.label)}</span></div>${i < steps.length - 1 ? icon('arrow') : ''}</li>`
        )
        .join('')}</ol>
      <div class="pair" aria-live="polite">
        <article><small>${icon('attack')} Dấu hiệu</small><p>${esc(step.event)}</p></article>
        <article><small>${icon('shield')} Phòng thủ</small><p>${esc(step.defense)}</p></article>
      </div>
      ${meter(percent(stepIndex + 1, steps.length), 'Tiến trình mô phỏng')}
      <div class="line controls">
        ${btn('back', '← Bước trước', '', 'secondary', stepIndex === 0)}
        ${btn('restart', 'Xem lại', '', 'plain')}
        ${!last ? btn('forward', 'Bước tiếp →', '', 'primary') : preview ? link(user ? home() : 'login', user ? 'Vào hệ thống' : 'Vào học', 'primary') : btn('complete', 'Hoàn thành', '', 'primary')}
      </div>
    </section>`);
};
changes.scenario = (id) => {
  scenarioId = id;
  stepIndex = 0;
  redraw();
};
actions.forward = () => {
  stepIndex++;
  redraw();
  $('[data-action="forward"],[data-action="complete"],.controls a')?.focus({ preventScroll: true });
};
actions.back = () => {
  stepIndex--;
  redraw();
  $('[data-action="back"]')?.focus({ preventScroll: true });
};
actions.restart = () => {
  stepIndex = 0;
  redraw();
};
actions.complete = () => {
  if (preview || stepIndex !== find('attackScenarios', scenarioId).steps.length - 1) return;
  mark(scenarioId);
  save();
  show(
    panel(
      'Hoàn thành mô phỏng',
      `<p>Bạn đã theo dõi đầy đủ các bước của tình huống “${esc(find('attackScenarios', scenarioId).title)}”.</p><div class="bar">${btn('restart', 'Mô phỏng tiếp')}${link('student-security-awareness', 'Làm bài nhận thức', 'primary')}</div>`
    )
  );
};
