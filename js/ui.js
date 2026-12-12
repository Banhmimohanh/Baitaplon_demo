'use strict';
const base = '../';
const page = document.body.dataset.page;
const views = {},
  actions = {},
  forms = {},
  changes = {};
const $ = (selector) => document.querySelector(selector);
const all = (selector) => Array.from(document.querySelectorAll(selector));
const query = new URLSearchParams(location.search);
const content = $('#content');
const roles = { student: 'Sinh viên', teacher: 'Giảng viên', admin: 'Quản trị viên', guest: 'Khách' };
const labels = ['An toàn', 'Nghi ngờ', 'Nguy hiểm'];
const statusNames = ['Đang chờ', 'Đạt', 'Chưa đạt', 'Bị từ chối', 'Đã hủy'];
const esc = (v) =>
  String(v ?? '').replace(
    /[&<>"']/g,
    (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]
  );
const txt = (string) => esc(string).replaceAll('\n', '<br>');
const date = (iso) =>
  new Date(iso).toLocaleString('vi-VN', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
const icon = (name) =>
  `<svg viewBox="0 0 24 24" class="icon" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path d="${icons[name] || icons.arrow}"/></svg>`;
const route = (key) => (key === 'index' ? '../index.html' : key + '.html');
const go = (key) => location.assign(route(key));
const home = () => (user ? user.role + '-dashboard' : 'index');
const link = (key, t, cl = 'secondary') =>
  `<a class="btn ${cl}" href="${route(key)}">${esc(t)}${icon('arrow')}</a>`;
const btn = (act, t, id = '', cl = 'secondary', disabled = false) =>
  `<button class="btn ${cl}" type="button" data-action="${act}" data-id="${esc(id)}" ${disabled ? 'disabled' : ''}>${esc(t)}</button>`;
const submit = (t = 'Lưu', cl = 'primary') =>
  `<button type="submit" class="btn ${cl}">${esc(t)}${icon('arrow')}</button>`;
const field = (name, label, value = '', type = 'text', attrs = 'required maxlength="120"') =>
  `<label>${label}<input name="${name}" type="${type}" value="${esc(value)}" ${attrs}></label>`;
const area = (name, label, value = '', min = 5, max = 2500) =>
  `<label>${label}<textarea rows="4" name="${name}" maxlength="${max}" ${min ? 'required minlength="' + min + '"' : ''}>${esc(value)}</textarea></label>`;
function options(values, selected) {
  return values
    .map((o) => {
      const [v, t] = Array.isArray(o) ? o : [o, o];
      return `<option value="${esc(v)}" ${String(v) === String(selected) ? 'selected' : ''}>${esc(t)}</option>`;
    })
    .join('');
}
const select = (name, label, values, current = '', attrs = 'required') =>
  `<label>${label}<select name="${name}" ${attrs}>${options(values, current)}</select></label>`;
const toggle = (name, label, on) =>
  `<label class="tick"><input type="checkbox" name="${name}" ${on ? 'checked' : ''}>${esc(label)}</label>`;
const empty = (message = 'Chưa có dữ liệu để hiển thị.') =>
  `<div class="empty">${icon('lesson')}<p>${esc(message)}</p></div>`;
const state = (s) =>
  `<span class="status ${['Đạt', 'Đã duyệt', 'Hoàn thành', 'Đang dùng', 'Đang mở'].includes(s) ? 'ok' : ['Đang chờ', 'Đang học'].includes(s) ? 'wait' : 'off'}">${esc(s)}</span>`;
const panel = (heading, body, extra = '') =>
  `<section class="panel"><div class="line"><h2>${esc(heading)}</h2>${extra}</div>${body}</section>`;
const meter = (value, label) =>
  `<progress aria-label="${esc(label)}" max="100" value="${value}">${value}%</progress>`;
const metrics = (rows) =>
  `<div class="metrics">${rows.map(([n, t]) => `<div><strong>${esc(n)}</strong><span>${esc(t)}</span></div>`).join('')}</div>`;
const shortName = (id) => find('users', id)?.name || 'Tài khoản cũ';
const chapterName = (id) => find('chapters', id)?.title || 'Chưa phân chương';
function table(headers, rows) {
  return rows.length
    ? `<div class="overflow"><table><thead><tr>${headers.map((h) => '<th scope="col">' + esc(h) + '</th>').join('')}</tr></thead><tbody>${rows.map((row) => '<tr>' + row.map((c, i) => '<td data-label="' + esc(headers[i]) + '">' + c + '</td>').join('') + '</tr>').join('')}</tbody></table></div>`
    : empty('Không có kết quả phù hợp.');
}
function show(html) {
  content.innerHTML = html;
  content.setAttribute('aria-busy', 'false');
}
let toastTimer;
function toast(text, error = false) {
  const box = $('#toast');
  clearTimeout(toastTimer);
  box.classList.toggle('error', error);
  box.textContent = text;
  toastTimer = setTimeout(() => (box.textContent = ''), 4000);
}
const closeDialog = () => $('#dialog').close();
function dialog(title, body) {
  const modal = $('#dialog');
  modal.innerHTML = `<div class="line"><h2 id="dialog-title">${esc(title)}</h2><button type="button" class="plain" aria-label="Đóng" data-action="cancel">${icon('close')}</button></div>${body}`;
  if (!modal.open) modal.showModal();
}
actions.cancel = closeDialog;
function failure(error, form) {
  const text = error.message || 'Thao tác không thành công. Vui lòng thử lại.';
  const box = form || ($('#dialog').open ? $('#dialog') : null);
  if (!box) return toast(text, true);
  let note = box.querySelector('.error-text');
  if (!note) {
    note = document.createElement('p');
    note.setAttribute('role', 'alert');
    note.className = 'error-text';
    box.append(note);
  }
  note.textContent = text;
  note.scrollIntoView({ block: 'nearest' });
}
function redraw(message) {
  if ($('#dialog').open) closeDialog();
  views[page]();
  if (message) toast(message);
}
function normalize(s) {
  return String(s)
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replaceAll('đ', 'd');
}
function searchBar(label = 'Tìm kiếm', choices = [], placeholder = 'Nhập từ khóa…') {
  return `<div class="filters"><label>${esc(label)}<input type="search" id="search" placeholder="${esc(placeholder)}"></label>${choices.length ? select('filter', 'Lọc theo', [['', 'Tất cả'], ...choices], '', 'id="filter"') : ''}</div><div id="list"></div>`;
}
function filterList(items, key, display, words = (o) => Object.values(o).join(' ')) {
  const render = () => {
    const term = normalize($('#search').value.trim()),
      value = $('#filter')?.value;
    const rows = items.filter(
      (item) => (!value || key(item) === value) && normalize(words(item)).includes(term)
    );
    $('#list').innerHTML = rows.length
      ? display(rows)
      : empty('Không có kết quả phù hợp. Hãy thử thay đổi bộ lọc.');
  };
  $('#search').oninput = render;
  if ($('#filter')) $('#filter').onchange = render;
  render();
}
