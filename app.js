// 화면 그리기. 내용은 projects.js 에서만 바꾸세요.
const $ = (s, el = document) => el.querySelector(s);
const esc = (s = '') => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const list = [...PROJECTS].sort((a, b) => b.date.localeCompare(a.date));
const byId = Object.fromEntries(list.map((p) => [p.id, p]));

// 머리말
$('#about').textContent = `${PROFILE.name} · ${PROFILE.about}`;
$('#headline').innerHTML = esc(PROFILE.headline).replace(/\n/g, '<br>');
$('#intro').textContent = PROFILE.intro;
$('#foot-name').textContent = `© ${new Date().getFullYear()} ${PROFILE.name}`;
$('#foot-gh').href = PROFILE.github;

const demoCount = list.filter((p) => (p.links || []).some((l) => l.kind === 'demo')).length;
const dates = list.map((p) => p.date).sort();
const months = (d) => d.slice(0, 7).replace('-', '.');
$('#stats').innerHTML = [
  [list.length, '프로젝트'],
  [demoCount, '바로 써 볼 수 있는 데모'],
  [`${months(dates[0])} – ${months(dates.at(-1))}`, '기간'],
].map(([n, l]) => `<li><strong>${esc(n)}</strong><span>${esc(l)}</span></li>`).join('');

// 원칙
$('#principles').innerHTML = PRINCIPLES.map((pr) => `
  <div class="principle">
    <div class="p-icon" aria-hidden="true">${pr.icon}</div>
    <h3>${esc(pr.title)}</h3>
    <p>${esc(pr.text)}</p>
    <div class="p-from">${pr.from.filter((id) => byId[id]).map((id) => `<a href="#${id}">${byId[id].emoji} ${esc(byId[id].title.split(' — ')[0])}</a>`).join('')}</div>
  </div>`).join('');

// 분류 버튼
const used = [...new Set(list.flatMap((p) => p.categories))];
let filter = 'all';
function drawFilters() {
  $('#filters').innerHTML = [['all', '전체'], ...used.map((c) => [c, CATEGORIES[c] || c])]
    .map(([k, l]) => `<button type="button" data-f="${k}" aria-pressed="${filter === k}">${esc(l)}</button>`).join('');
}
$('#filters').addEventListener('click', (e) => {
  const b = e.target.closest('button'); if (!b) return;
  filter = b.dataset.f; drawFilters(); drawGrid();
});

// 카드
function cover(p, cls = '') {
  if (p.cover) return `<div class="cover ${p.coverTall ? 'tall' : ''} ${cls}"><img src="${esc(p.cover)}" alt="${esc(p.title)} 화면" loading="lazy"></div>`;
  return `<div class="cover text ${cls}"><pre>${esc(p.coverText || p.emoji)}</pre></div>`;
}
function linkBtns(p, small) {
  const ls = (p.links || []).map((l) => `<a class="btn ${l.kind === 'demo' ? 'primary' : ''} ${small ? 'sm' : ''}" href="${esc(l.url)}" target="_blank" rel="noopener">${l.kind === 'demo' ? '▶ ' : ''}${esc(l.label)}</a>`);
  return ls.join('');
}
function drawGrid() {
  const shown = list.filter((p) => filter === 'all' || p.categories.includes(filter));
  $('#grid').innerHTML = shown.map((p) => `
    <article class="card">
      <a href="#${p.id}" class="card-hit" aria-label="${esc(p.title)} 스토리 보기"></a>
      ${cover(p)}
      <div class="card-body">
        <div class="meta"><span>${esc(p.period)}</span></div>
        <h3>${p.emoji} ${esc(p.title)}</h3>
        <p>${esc(p.oneLine)}</p>
        <div class="tags">${p.categories.map((c) => `<span class="tag t-${c}">${esc(CATEGORIES[c] || c)}</span>`).join('')}</div>
        <div class="card-actions">
          <a class="btn ghost sm" href="#${p.id}">스토리 보기 →</a>
          ${linkBtns(p, true)}
        </div>
      </div>
    </article>`).join('');
}

// 상세 (주소 #id 로 열림 → 링크로 공유 가능)
const dlg = $('#detail');
function openDetail(id) {
  const p = byId[id]; if (!p) return;
  const steps = (p.steps || []).map((s, i) => `
    <li>
      <div class="s-num">${i + 1}</div>
      <div class="s-body">
        <h4>${esc(s.title)}</h4>
        <p class="s-ask"><span>🙋 내가 한 요청·판단</span>${esc(s.ask)}</p>
        <p class="s-res"><span>✅ 그래서</span>${esc(s.result)}</p>
      </div>
    </li>`).join('');
  const gallery = (p.images || []).map((im) => `<figure><img src="${esc(im.src)}" alt="${esc(im.caption)}" loading="lazy"><figcaption>${esc(im.caption)}</figcaption></figure>`).join('');
  $('#sheet').innerHTML = `
    <button class="close" type="button" aria-label="닫기">✕</button>
    <p class="eyebrow">${esc(p.period)}${p.team ? ' · ' + esc(p.team) : ''}</p>
    <h2 id="d-title">${p.emoji} ${esc(p.title)}</h2>
    <p class="lead">${esc(p.oneLine)}</p>
    <div class="d-links">${linkBtns(p)}${p.localOnly ? `<span class="local">💻 ${esc(p.localOnly)}</span>` : ''}</div>
    ${gallery ? `<div class="gallery">${gallery}</div>` : ''}
    <div class="story">
      <section><h3><b>01</b> 왜 만들었나</h3><p>${esc(p.why)}</p></section>
      <section><h3><b>02</b> 부딪힌 문제</h3><p>${esc(p.problem)}</p></section>
      <section><h3><b>03</b> AI와 풀어 간 과정</h3><ol class="steps">${steps}</ol></section>
      <section><h3><b>04</b> 결과</h3><ul class="results">${(p.results || []).map((r) => `<li>${esc(r)}</li>`).join('')}</ul></section>
      <section class="learned"><h3><b>05</b> 배운 점</h3><p>${esc(p.learned)}</p></section>
    </div>
    <div class="tech">${(p.tech || []).map((t) => `<span>${esc(t)}</span>`).join('')}</div>`;
  if (!dlg.open) dlg.showModal();
  dlg.scrollTop = 0; $('#sheet').scrollTop = 0;
  document.title = `${p.title} · ${PROFILE.name}`;
}
function closeDetail() {
  if (location.hash) history.pushState('', '', location.pathname + location.search);
  if (dlg.open) dlg.close();
  document.title = `${PROFILE.name} · 바이브코딩 포트폴리오`;
}
dlg.addEventListener('click', (e) => { if (e.target === dlg || e.target.closest('.close')) closeDetail(); });
dlg.addEventListener('cancel', (e) => { e.preventDefault(); closeDetail(); });
function route() { const id = decodeURIComponent(location.hash.slice(1)); if (byId[id]) openDetail(id); else if (dlg.open) dlg.close(); }
window.addEventListener('hashchange', route);

drawFilters(); drawGrid(); route();
