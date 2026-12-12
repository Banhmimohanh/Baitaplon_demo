'use strict';
let questionId = query.get('id'),
  editing = false;
views[page] = () => {
  const questions = available('awarenessQuestions');
  if (!questions.length) return show(empty('Chưa có bài tập đang mở.'));
  const q =
    questions.find((row) => row.id === questionId) ||
    questions.find((row) => !resultOf(row.id)) ||
    questions[0];
  questionId = q.id;
  const prior = resultOf(q.id),
    pending = prior?.status === 'Đang chờ';
  const response = prior && !editing;
  const view = response ? prior.snapshot : q;
  const next = questions[(questions.indexOf(q) + 1) % questions.length];
  const correct = prior?.choice === view.answer;
  const result =
    () => `<section class="explain"><div class="line">${state(prior.status)}<span class="mono">${prior.score == null ? 'Chưa có điểm' : prior.score + ' / 10'}</span></div>
    <h3>${correct ? 'Nhận định chính xác' : 'Hãy xem lại dấu hiệu'}</h3>
    <p>Bạn chọn <b>${esc(prior.choice)}</b>. Đáp án là <b>${esc(view.answer)}</b>.</p>
    <p>${esc(view.explanation)}</p>
    ${prior.reason ? '<p>Lý do của bạn · ' + esc(prior.reason) + '</p>' : ''}
    ${prior.comment ? '<p><b>Giảng viên</b> · ' + esc(prior.comment) + '</p>' : ''}
    <div class="bar">${btn('modify', pending ? 'Sửa bài' : 'Làm lại') + (pending ? btn('cancelWork', 'Hủy bài nộp', '', 'plain') : '')}
    ${questions.length > 1 ? btn('question', 'Bài tiếp →', next.id, 'primary') : link('student-dashboard', 'Xem tiến độ')}</div></section>`;
  show(`<div class="split assessment"><section class="panel">
    <div class="line"><small>${esc(chapterName(q.chapterId))}</small><span class="mono">${questions.indexOf(q) + 1} / ${questions.length}</span></div>
    <article class="mail"><span class="eyebrow">${icon('mail')} TÌNH HUỐNG MẪU</span>
    <h2>${esc(view.title)}</h2><small>${esc(view.sender)}</small><p>${txt(view.scenario)}</p></article>
    ${
      response
        ? result()
        : `<form data-form="answer">
      <fieldset><legend>Bạn đánh giá thế nào?</legend><div class="answers">
      ${labels.map((label) => `<label><input type="radio" required name="choice" value="${label}" ${pending && prior.choice === label ? 'checked' : ''}>${label}</label>`).join('')}</div></fieldset>
      ${area('reason', 'Giải thích lựa chọn (tùy chọn)', pending ? prior.reason : '', 0, 600)}
      <div class="bar">${submit(pending ? 'Lưu bài nộp' : 'Nộp bài')}${editing ? btn('question', 'Quay lại', q.id) : ''}</div>
    </form>`
    }</section>
    ${panel('Danh sách bài', questions.map((item, i) => `<button type="button" data-action="question" data-id="${item.id}" class="question ${q.id === item.id ? 'selected' : ''}"><span>${i + 1}. ${esc(item.title)}</span>${state(resultOf(item.id)?.status || 'Chưa làm')}</button>`).join(''))}</div>`);
};
actions.question = (id) => {
  questionId = id;
  editing = false;
  redraw();
  $('#main').focus();
};
actions.modify = () => {
  editing = true;
  redraw();
};
actions.cancelWork = () => {
  const prior = resultOf(questionId);
  if (prior?.status === 'Đang chờ') update(prior, { status: 'Đã hủy' });
  save();
  editing = false;
  redraw('Đã hủy bài nộp.');
};
forms.answer = (values) => {
  const q = find('awarenessQuestions', questionId);
  if (!labels.includes(values.choice)) throw Error('Hãy chọn một nhận định.');
  const prior = resultOf(q.id);
  const record = {
    ...values,
    questionId: q.id,
    snapshot: structuredClone(q),
    userId: user.id,
    status: 'Đang chờ',
    score: null,
    comment: '',
  };
  if (prior?.status === 'Đang chờ') update(prior, record);
  else add('submissions', record);
  active('users')
    .filter((u) => u.role === 'teacher')
    .forEach((u) => notify(u.id, user.name + ' vừa nộp bài “' + q.title + '”.', 'teacher-grading'));
  save();
  editing = false;
  redraw('Đã gửi bài. Giảng viên sẽ chấm điểm.');
  $('.explain').scrollIntoView({ block: 'nearest' });
};
