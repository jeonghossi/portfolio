// 화면 그리기. 내용은 projects.js 에서만 바꾸세요.
const $ = (s, el = document) => el.querySelector(s);
const esc = (s = '') => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const list = [...PROJECTS].sort((a, b) => b.date.localeCompare(a.date));
const byId = Object.fromEntries(list.map((p) => [p.id, p]));
const featured = list.find((p) => p.featured);
const short = (p) => p.title.split(' — ')[0];

// ── 머리말 ──
$('#brand').textContent = PROFILE.name;
$('#about').textContent = PROFILE.about;
$('#headline').innerHTML = esc(PROFILE.headline).replace(/\n/g, '<br>');
$('#intro').textContent = PROFILE.intro;
$('#foot-name').textContent = PROFILE.name;
$('#foot-gh').href = $('#nav-gh').href = PROFILE.github;
if (featured) { $('#hero-featured').href = `#${featured.id}`; $('#hero-featured').textContent = `${featured.emoji} 대표작 스토리`; }
else $('#hero-featured').remove();

const demoCount = list.filter((p) => (p.links || []).some((l) => l.kind === 'demo')).length;
const dates = list.map((p) => p.date).sort();
const ym = (d) => d.slice(0, 7).replace('-', '.');
$('#stats').innerHTML = [
  [list.length, '프로젝트'],
  [demoCount, '바로 써 보는 데모'],
  [`${ym(dates[0])}–${ym(dates.at(-1)).slice(5)}`, '한 학기'],
].map(([n, l]) => `<li><strong>${esc(n)}</strong><span>${esc(l)}</span></li>`).join('');

const browser = (src, alt) => `<div class="frame"><div class="bar"><i></i><i></i><i></i></div><img src="${esc(src)}" alt="${esc(alt)}" loading="lazy"></div>`;
const phone = (src, alt) => `<div class="phone"><img src="${esc(src)}" alt="${esc(alt)}" loading="lazy"></div>`;
const isTall = (src) => list.some((p) => p.cover === src && p.coverTall);

$('#hero-shots').innerHTML = (PROFILE.heroShots || []).slice(0, 3)
  .map((src, i) => `<div class="shot s${i}">${isTall(src) ? phone(src, '') : browser(src, '')}</div>`).join('');

// ── 원칙 ──
$('#principles').innerHTML = PRINCIPLES.map((pr, i) => `
  <div class="principle">
    <div class="p-top"><span class="p-num">0${i + 1}</span><span class="p-icon" aria-hidden="true">${pr.icon}</span></div>
    <h3>${esc(pr.title)}</h3>
    <p>${esc(pr.text)}</p>
    <div class="p-from">${pr.from.filter((id) => byId[id]).map((id) => `<a href="#${id}">${byId[id].emoji} ${esc(short(byId[id]))}</a>`).join('')}</div>
  </div>`).join('');

// ── 공통 조각 ──
function cover(p) {
  const cat = p.categories[0];
  if (p.cover) return `<div class="cover c-${cat} ${p.coverTall ? 'is-tall' : ''}">${p.coverTall ? phone(p.cover, p.title + ' 화면') : browser(p.cover, p.title + ' 화면')}</div>`;
  return `<div class="cover c-${cat} is-term"><div class="term"><div class="bar"><i></i><i></i><i></i></div><pre>${esc(p.coverText || p.emoji)}</pre></div></div>`;
}
const tags = (p) => p.categories.map((c) => `<span class="tag t-${c}">${esc(CATEGORIES[c] || c)}</span>`).join('');
function linkBtns(p, cls = '') {
  return (p.links || []).map((l) => `<a class="btn ${l.kind === 'demo' ? 'primary' : ''} ${cls}" href="${esc(l.url)}" target="_blank" rel="noopener">${l.kind === 'demo' ? '▶ ' : ''}${esc(l.label)}</a>`).join('');
}

// ── 대표 프로젝트 ──
if (featured) {
  const p = featured;
  $('#featured').innerHTML = `
    <article class="feat">
      <a href="#${p.id}" class="feat-media" aria-label="${esc(p.title)} 스토리 보기">
        ${browser(p.cover, p.title + ' 화면')}
        ${p.images?.[1] ? `<div class="feat-second">${browser(p.images[1].src, p.images[1].caption)}</div>` : ''}
      </a>
      <div class="feat-body">
        <div class="tags">${tags(p)}</div>
        <h3>${p.emoji} ${esc(p.title)}</h3>
        <p class="feat-line">${esc(p.oneLine)}</p>
        <dl class="feat-story">
          <div><dt>문제</dt><dd>${esc(p.problem.split('. ')[0])}.</dd></div>
          <div><dt>해결</dt><dd>${esc(p.steps?.[0]?.ask || '')}</dd></div>
          <div><dt>결과</dt><dd>${esc(p.results?.[0] || '')}</dd></div>
        </dl>
        <div class="card-actions">
          <a class="btn dark" href="#${p.id}">스토리 전체 보기 →</a>
          ${linkBtns(p)}
        </div>
      </div>
    </article>`;
} else {
  $('#featured').previousElementSibling.remove(); $('#featured').previousElementSibling?.remove();
}

// ── 분류 + 카드 ──
const used = [...new Set(list.flatMap((p) => p.categories))];
let filter = 'all';
function drawFilters() {
  $('#filters').innerHTML = [['all', `전체 ${list.length}`], ...used.map((c) => [c, CATEGORIES[c] || c])]
    .map(([k, l]) => `<button type="button" data-f="${k}" aria-pressed="${filter === k}">${esc(l)}</button>`).join('');
}
$('#filters').addEventListener('click', (e) => {
  const b = e.target.closest('button'); if (!b) return;
  filter = b.dataset.f; drawFilters(); drawGrid();
});
function drawGrid() {
  const shown = list.filter((p) => (filter === 'all' ? p !== featured : p.categories.includes(filter)));
  $('#grid').innerHTML = shown.map((p) => {
    const hasDemo = (p.links || []).some((l) => l.kind === 'demo');
    return `
    <article class="card">
      <a href="#${p.id}" class="card-hit" aria-label="${esc(p.title)} 스토리 보기"></a>
      ${cover(p)}
      <div class="card-body">
        <div class="meta"><span>${esc(p.period)}</span>${hasDemo ? '<span class="live">● 데모</span>' : ''}</div>
        <h3>${p.emoji} ${esc(p.title)}</h3>
        <p>${esc(p.oneLine)}</p>
        <div class="tags">${tags(p)}</div>
        <div class="card-actions">
          <a class="btn dark sm" href="#${p.id}">스토리 보기 →</a>
          ${linkBtns(p, 'sm')}
        </div>
      </div>
    </article>`;
  }).join('');
}

// ── 상세 (주소 #id 로 열림) ──
const dlg = $('#detail');
function openDetail(id) {
  const p = byId[id]; if (!p) return;
  const steps = (p.steps || []).map((s, i) => `
    <li>
      <div class="s-num">${i + 1}</div>
      <div class="s-body">
        <h4>${esc(s.title)}</h4>
        <div class="s-pair">
          <p class="s-ask"><span>🙋 내가 한 요청·판단</span>${esc(s.ask)}</p>
          <p class="s-res"><span>✅ 그래서</span>${esc(s.result)}</p>
        </div>
      </div>
    </li>`).join('');
  const gallery = (p.images || []).map((im) => `<figure class="${p.coverTall ? 'tall' : ''}"><img src="${esc(im.src)}" alt="${esc(im.caption)}" loading="lazy"><figcaption>${esc(im.caption)}</figcaption></figure>`).join('');
  $('#sheet').innerHTML = `
    <button class="close" type="button" aria-label="닫기">✕</button>
    <header class="d-head c-${p.categories[0]}">
      <div class="tags">${tags(p)}</div>
      <h2 id="d-title">${p.emoji} ${esc(p.title)}</h2>
      <p class="lead">${esc(p.oneLine)}</p>
      <p class="d-period">🗓 ${esc(p.period)}${p.team ? ' · ' + esc(p.team) : ''}</p>
      <div class="d-links">${linkBtns(p)}${p.localOnly ? `<span class="local">💻 ${esc(p.localOnly)}</span>` : ''}</div>
    </header>
    <div class="d-main">
      ${gallery ? `<div class="gallery">${gallery}</div>` : ''}
      <div class="story">
        <div class="two">
          <section><h3><b>01</b> 왜 만들었나</h3><p>${esc(p.why)}</p></section>
          <section><h3><b>02</b> 부딪힌 문제</h3><p>${esc(p.problem)}</p></section>
        </div>
        <section><h3><b>03</b> AI와 풀어 간 과정</h3><ol class="steps">${steps}</ol></section>
        <section><h3><b>04</b> 결과</h3><ul class="results">${(p.results || []).map((r) => `<li>${esc(r)}</li>`).join('')}</ul></section>
        <section class="learned"><h3><b>05</b> 배운 점</h3><blockquote>${esc(p.learned)}</blockquote></section>
      </div>
      <div class="tech"><span class="tech-label">사용한 기술</span>${(p.tech || []).map((t) => `<span>${esc(t)}</span>`).join('')}</div>
    </div>`;
  if (!dlg.open) dlg.showModal();
  dlg.scrollTop = 0;
  document.title = `${p.title} · ${PROFILE.name}`;
}
function closeDetail() {
  if (location.hash) history.pushState('', '', location.pathname + location.search);
  if (dlg.open) dlg.close();
  document.title = `${PROFILE.name} · 바이브코딩 포트폴리오`;
}
dlg.addEventListener('click', (e) => { if (e.target === dlg || e.target.closest('.close')) closeDetail(); });
dlg.addEventListener('cancel', (e) => { e.preventDefault(); closeDetail(); });
function route() {
  const id = decodeURIComponent(location.hash.slice(1));
  if (byId[id]) return openDetail(id);
  if (dlg.open) dlg.close();
  if (id) document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
}
window.addEventListener('hashchange', route);

drawFilters(); drawGrid(); route();
