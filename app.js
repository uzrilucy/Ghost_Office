(() => {
  const R = window.RANKS, OFFICE = window.OFFICE, ANOM = window.ANOMALIES;
  const IMG = 'assets/img/chars/';
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const $ = (s, el = document) => el.querySelector(s);

  /* ── 사원증 카드 ── */
  $('#officeGrid').innerHTML = OFFICE.map(p => `
    <button class="idcard" data-kind="office" data-id="${p.id}" aria-label="${esc(p.name)} 인사기록 열람">
      <span class="id-slot" aria-hidden="true"></span>
      <span class="id-top"><span>괴이현상해결사무소</span><span class="mono">No.${p.no}</span></span>
      <span class="id-photo"><img src="${IMG}${p.img}_portrait.webp" alt="" loading="lazy" decoding="async"></span>
      <span class="id-info">
        <span class="id-role">${esc(p.role)} <i class="mono">${p.en}</i></span>
        <span class="id-name">${esc(p.name)}<small>${esc(p.hanja)}</small></span>
        <span class="id-lost"><em>결손</em>${esc(p.lost)}</span>
      </span>
      <span class="id-bar" aria-hidden="true"></span>
    </button>`).join('');

  /* ── 관측 기록 카드 ── */
  $('#anomalyGrid').innerHTML = ANOM.map(a => {
    const r = R[a.rank], t = R[a.turn];
    return `
    <button class="obs" data-kind="anomaly" data-id="${a.id}" style="--c:${r.c};--c2:${t.c}" aria-label="${esc(a.name)} 관측기록 열람">
      <span class="obs-img"><img src="${IMG}${a.img}_portrait.webp" alt="" loading="lazy" decoding="async"></span>
      <span class="obs-info">
        <span class="obs-no mono">관측 No.${a.no}</span>
        <span class="obs-rank"><span class="pill">${r.ko}</span><span class="arr" aria-label="노선 변경 시">⟶</span><span class="pill turn">${t.ko}</span></span>
        <span class="obs-name">${esc(a.name)}<small class="mono">${a.en}</small></span>
        <span class="obs-goedam">${esc(a.goedam)}</span>
      </span>
    </button>`;
  }).join('');

  /* ── 열람 창 ── */
  const dz = $('#dossier'), dzImg = $('#dzImg'), dzBody = $('#dzBody');
  let current = null, view = 'portrait';

  const sec = (label, en, html) => `<section class="dz-sec"><h4><span>${label}</span><i class="mono">${en}</i></h4>${html}</section>`;
  const list = arr => `<ul class="dz-list">${arr.map(x => `<li>${esc(x)}</li>`).join('')}</ul>`;
  const quotes = arr => `<div class="dz-quotes">${arr.map(q => `<blockquote>${esc(q)}</blockquote>`).join('')}</div><p class="dz-hint">말투 참고용 예시입니다.</p>`;
  const curtain = (arr, label) => `
    <div class="curtain" role="button" tabindex="0" aria-expanded="false">
      <div class="curtain-veil"><span class="cv-bars" aria-hidden="true"></span><span class="cv-label">${label}<small>눌러서 열람</small></span></div>
      <div class="curtain-body">${list(arr)}</div>
    </div>`;
  const tags = t => `
    <div class="tagbox"><code>${esc(t)}</code><button class="copy" data-copy="${esc(t)}">복사</button></div>`;

  function officeBody(p) {
    const floor = p.floor == null
      ? `<span class="muted">측정 불가</span>`
      : `<span class="fgauge"><i style="width:${p.floor}%"></i></span><span class="mono">${p.floor}</span>`;
    const routes = ['신입', '조난자', '마스터키'];
    return `
      <header class="dz-head">
        <p class="dz-kicker mono">인사기록 No.${p.no} · ${p.en}</p>
        <h2 id="dzName">${esc(p.name)}<small>${esc(p.hanja)}</small></h2>
        <p class="dz-role">${esc(p.role)}</p>
        <p class="dz-summary">${esc(p.summary)}</p>
      </header>
      <dl class="dz-facts">
        <div><dt>나이</dt><dd>${esc(p.age)}</dd></div>
        <div><dt>키</dt><dd>${esc(p.height)}</dd></div>
        <div><dt>경력</dt><dd>${esc(p.career)}</dd></div>
        <div><dt>결손</dt><dd class="red">${esc(p.lost)}</dd></div>
        <div class="wide"><dt>잠식도 바닥값</dt><dd class="floor">${floor}</dd></div>
      </dl>
      ${sec('외형', 'APPEARANCE', `<p>${esc(p.look)}</p><p class="dz-sig">${esc(p.sig)}</p>`)}
      ${sec('빼앗긴 것과 능력', 'LOST & ABILITY', `
        <dl class="dz-ab">
          <div><dt>빼앗긴 것</dt><dd><b>${esc(p.lost)}</b> — ${esc(p.lostText)}</dd></div>
          <div><dt>능력</dt><dd>${esc(p.ability)}</dd></div>
          ${p.limit && p.limit !== '—' ? `<div><dt>한계</dt><dd>${esc(p.limit)}</dd></div>` : ''}
        </dl>`)}
      ${sec('성격과 말투', 'PERSONALITY', `<p>${esc(p.personality)}</p><p class="muted">${esc(p.speech)}</p>`)}
      ${sec('대사', 'LINES', quotes(p.quotes))}
      ${sec('루트별 관계', 'ROUTES', `<dl class="dz-routes">${p.routes.map((r, i) => `<div><dt>${routes[i]}</dt><dd>${esc(r)}</dd></div>`).join('')}</dl>`)}
      ${sec('숨은 사정', 'CLASSIFIED', curtain(p.secrets, '기밀 · 스포일러'))}
      ${sec('NAI 외형 태그', 'APPEARANCE TAGS', tags(p.tags))}`;
  }

  function anomalyBody(a) {
    const r = R[a.rank], t = R[a.turn];
    return `
      <header class="dz-head" style="--c:${r.c};--c2:${t.c}">
        <p class="dz-kicker mono">관측기록 No.${a.no} · ${a.en}</p>
        <h2 id="dzName">${esc(a.name)}</h2>
        <p class="dz-ranks"><span class="pill">${r.ko}<i>${r.en}</i></span><span class="arr">⟶</span><span class="pill turn">${t.ko}<i>${t.en}</i></span></p>
        <p class="dz-summary">${esc(a.summary)}</p>
      </header>
      ${sec('현실 괴담', 'RUMOR', `<p class="dz-rumor">${esc(a.goedam)}</p>`)}
      ${sec('외형', 'APPEARANCE', `<p>${esc(a.look)}</p>`)}
      ${sec('성격과 말투', 'MANNER', `<p>${esc(a.personality)}</p>`)}
      ${sec('규칙', 'RULES', list(a.rules))}
      ${sec('괴기 포인트', 'UNCANNY', list(a.horror))}
      ${sec('돌변', 'LINE CHANGE', `
        <p class="dz-cond"><b>조건</b>${esc(a.turnCond)}</p>
        <ol class="dz-omens">${a.omens.map((o, i) => `<li><span class="lamp l${i + 1}"></span><b>전조 ${i + 1}</b><span>${esc(o)}</span></li>`).join('')}</ol>
        <div class="dz-change" style="--c2:${t.c}"><b>노선 변경 · ${t.ko}</b><p>${esc(a.change)}</p></div>`)}
      ${sec('대사', 'LINES', quotes(a.quotes))}
      ${sec('마스터키 앞에서', 'TO THE MASTER KEY', `<p>${esc(a.master)}</p>`)}
      ${sec('정체와 연결', 'CLASSIFIED', curtain(a.secrets, '기밀 · 스포일러'))}
      ${sec('NAI 외형 태그', 'APPEARANCE TAGS', tags(a.tags))}`;
  }

  function setView(v) {
    view = v;
    dzImg.src = `${IMG}${current.img}_${v}.webp`;
    dz.querySelector('.dz-media').dataset.view = v;
    dz.querySelectorAll('.dz-switch button').forEach(b => b.classList.toggle('on', b.dataset.view === v));
  }

  function open(kind, id, push = true) {
    const data = (kind === 'office' ? OFFICE : ANOM).find(x => x.id === id);
    if (!data) return;
    current = data;
    dz.dataset.kind = kind;
    dzImg.alt = data.name;
    dzBody.innerHTML = kind === 'office' ? officeBody(data) : anomalyBody(data);
    setView('portrait');
    dz.hidden = false;
    document.documentElement.classList.add('lock');
    requestAnimationFrame(() => dz.classList.add('show'));
    dz.querySelector('.dz').scrollTop = 0; dzBody.scrollTop = 0;
    dz.querySelector('.dz-close').focus({ preventScroll: true });
    if (push) history.pushState({ dz: id, kind }, '', `#${kind === 'office' ? 'p' : 'a'}-${id}`);
  }

  function close(fromPop = false) {
    if (dz.hidden) return;
    dz.classList.remove('show');
    document.documentElement.classList.remove('lock');
    setTimeout(() => { dz.hidden = true; }, 260);
    if (!fromPop && history.state && history.state.dz) history.back();
  }

  document.addEventListener('click', e => {
    const card = e.target.closest('[data-kind][data-id]');
    if (card) return open(card.dataset.kind, card.dataset.id);
    if (e.target.closest('[data-close]')) return close();
    const sw = e.target.closest('.dz-switch button');
    if (sw) return setView(sw.dataset.view);
    const cur = e.target.closest('.curtain');
    if (cur && !cur.classList.contains('open')) { cur.classList.add('open'); cur.setAttribute('aria-expanded', 'true'); return; }
    const cp = e.target.closest('.copy');
    if (cp) {
      const txt = cp.dataset.copy;
      const done = () => { cp.textContent = '복사됨'; cp.classList.add('ok'); setTimeout(() => { cp.textContent = '복사'; cp.classList.remove('ok'); }, 1400); };
      if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(txt).then(done, () => fallback(txt, done));
      else fallback(txt, done);
    }
  });
  function fallback(txt, done) {
    const ta = document.createElement('textarea'); ta.value = txt; ta.style.position = 'fixed'; ta.style.opacity = '0';
    document.body.appendChild(ta); ta.select(); try { document.execCommand('copy'); } catch (_) {} ta.remove(); done();
  }
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') close();
    if ((e.key === 'Enter' || e.key === ' ') && e.target.classList && e.target.classList.contains('curtain')) { e.preventDefault(); e.target.click(); }
  });
  window.addEventListener('popstate', e => {
    if (e.state && e.state.dz) open(e.state.kind, e.state.dz, false); else close(true);
  });
  // 직접 링크(#p-jinwon / #a-keeper)로 들어온 경우
  const m = location.hash.match(/^#([pa])-(\w+)$/);
  if (m) { history.replaceState(null, '', location.pathname); open(m[1] === 'p' ? 'office' : 'anomaly', m[2]); }

  /* ── 상단 노선 표시줄 ── */
  const links = [...document.querySelectorAll('.rail-line a')];
  const rail = $('#rail');
  const io = new IntersectionObserver(ents => {
    ents.forEach(en => {
      if (!en.isIntersecting) return;
      const id = en.target.id;
      let passed = true;
      links.forEach(a => {
        const on = a.getAttribute('href') === '#' + id;
        a.classList.toggle('on', on);
        a.classList.toggle('passed', passed && !on);
        if (on) { passed = false; const ln = a.parentElement; ln.scrollTo({ left: a.offsetLeft - ln.clientWidth / 2 + a.offsetWidth / 2, behavior: 'smooth' }); }
      });
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  document.querySelectorAll('main > section[id]').forEach(s => io.observe(s));
  const onScroll = () => rail.classList.toggle('solid', scrollY > innerHeight * 0.6);
  addEventListener('scroll', onScroll, { passive: true }); onScroll();
})();
