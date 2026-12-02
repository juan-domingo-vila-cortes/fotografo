/* Núcleo compartido: navegación, revelado, transiciones, parallax y módulos por página. */
(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const cats = SITE.categories, page = document.body.dataset.page;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const link = id => `categoria.html?c=${id}`;
  const fmtDate = d => { const t = new Date(d + 'T00:00:00Z'); return isNaN(t) ? '' : t.toLocaleDateString('es-CO', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }); };
  const num = n => String(n).padStart(2, '0');
  const img = (p, cls = '', alt = '') => { const v = p.orientation === 'vertical'; return `<img class="${cls}" src="${p.src}" width="${v ? 4000 : 6000}" height="${v ? 6000 : 4000}" alt="${alt}" loading="lazy" decoding="async">`; };
  const catId = new URLSearchParams(location.search).get('c');
  const cat = cats.find(c => c.id === catId);

  /* ---------- Cabecera y pie ---------- */
  if (page === 'category' && cat) document.body.dataset.theme = cat.theme === 'light' ? '' : cat.theme;
  const dark = ['dark', 'navy'].includes(document.body.dataset.theme);
  $('#site-header').innerHTML = `
    <a class="brand" href="index.html" aria-label="Juan Domingo Vilá Cortés — Inicio"><img src="img/logo-negativo.svg" alt="" width="48" height="44"></a>
    <button class="burger" aria-label="Abrir menú" aria-expanded="false" aria-controls="nav"><i></i><i></i></button>
    <nav class="nav" id="nav" aria-label="Principal">
      <a href="index.html" ${page === 'home' ? 'aria-current="page"' : ''}>Inicio</a>
      ${cats.map(c => `<a href="${link(c.id)}" ${cat && cat.id === c.id ? 'aria-current="page"' : ''}>${c.name}</a>`).join('')}
      <a href="sobre.html" ${page === 'about' ? 'aria-current="page"' : ''}>Sobre Juan</a>
    </nav>`;
  $('#site-footer').innerHTML = `<img src="img/${dark ? 'logo-negativo' : 'logo-azul'}.svg" alt="Logotipo de Juan Domingo Vilá Cortés" width="62" height="56">
    <span>© ${new Date().getFullYear()} ${SITE.photographer}. Todas las fotografías reservadas.</span><a href="#top">Volver arriba ↑</a>`;
  const header = $('#site-header'), burger = $('.burger'), nav = $('#nav');
  const setMenu = o => { nav.classList.toggle('open', o); burger.setAttribute('aria-expanded', o); burger.setAttribute('aria-label', o ? 'Cerrar menú' : 'Abrir menú'); document.body.style.overflow = o ? 'hidden' : ''; };
  burger.onclick = () => setMenu(!nav.classList.contains('open'));
  addEventListener('keydown', e => e.key === 'Escape' && nav.classList.contains('open') && setMenu(false));

  /* ---------- Scroll: cabecera + parallax sutil ---------- */
  let lastY = 0, tick = false;
  const pars = () => $$('[data-par]');
  const onScroll = () => {
    const y = scrollY;
    header.classList.toggle('solid', y > 60 || page === 'about');
    header.classList.toggle('hide', y > lastY && y > 500 && !nav.classList.contains('open') && !$('.viewer.open'));
    lastY = y;
    if (!reduce) pars().forEach(el => { const r = el.parentElement.getBoundingClientRect(); if (r.bottom < -100 || r.top > innerHeight + 100) return; el.style.transform = `translate3d(0,${((r.top + r.height / 2 - innerHeight / 2) * -(+el.dataset.par)).toFixed(1)}px,0)`; });
    tick = false;
  };
  addEventListener('scroll', () => { if (!tick) { tick = true; requestAnimationFrame(onScroll); } }, { passive: true });

  /* ---------- Revelado ---------- */
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px', threshold: .05 });
  const watch = () => $$('.reveal:not(.in),.shot:not(.in)').forEach(el => io.observe(el));

  /* ---------- Transición entre páginas ---------- */
  document.addEventListener('click', e => {
    const a = e.target.closest('a[href]');
    if (!a || e.metaKey || e.ctrlKey || e.shiftKey || a.target || a.origin !== location.origin || a.pathname === location.pathname && a.search === location.search) return;
    e.preventDefault(); document.body.classList.add('leaving'); setTimeout(() => location.href = a.href, reduce ? 0 : 380);
  });
  addEventListener('pageshow', e => e.persisted && document.body.classList.remove('leaving'));

  /* ---------- HOME ---------- */
  const layouts = { aves: 'c-a', 'vida-silvestre': 'c-b', paisajes: 'c-e', retratos: 'c-d', macro: 'c-c' };
  const home = () => {
    $('.hero').style.setProperty('--cover', `url("${new URL(cats[0].cover, location.href).href}")`);
    $('#covers').innerHTML = cats.map((c, i) => {
      const cover = c.photos.find(p => p.src === c.cover) || c.photos[0];
      return `<a class="cover ${layouts[c.id]}" href="${link(c.id)}" data-theme="${c.theme}" aria-label="Explorar ${c.name}, ${c.photos.length} fotografías">
        <figure><div class="ph" style="height:100%;overflow:hidden">${img({ ...cover, src: c.cover }, '', '')}</div></figure>
        <div class="meta reveal"><span class="num">${num(i + 1)} / ${num(cats.length)}</span><h2>${c.name}</h2><p>${c.tagline}</p>
        <span class="go">Explorar · ${c.photos.length} fotografías</span></div></a>`;
    }).join('');
    $$('.cover img').forEach(im => { im.dataset.par = '.06'; im.loading = 'lazy'; im.onerror = () => im.remove(); });
  };

  /* ---------- CATEGORÍA ---------- */
  const category = () => {
    if (!cat) return location.replace('index.html');
    document.title = `${cat.name} — ${SITE.photographer}`;
    document.body.dataset.theme = cat.theme === 'light' ? '' : cat.theme;
    const v = cat.photos.filter(p => p.orientation === 'vertical').length;
    $('#cat-hero').style.setProperty('--cover', `url("${new URL(cat.cover, location.href).href}")`);
    $('#cat-hero').innerHTML = `<div class="hero-bg" data-par=".08"></div><div><span class="eyebrow" style="color:#cfd6e3">Portafolio · <b style="color:var(--orange)">${num(cats.indexOf(cat) + 1)}</b></span>
      <h1>${cat.name}</h1><div class="stats"><span>${cat.photos.length} fotografías</span><span>${cat.photos.length - v} horizontales</span><span>${v} verticales</span></div></div>`;
    $('#cat-intro').innerHTML = `<div class="eyebrow reveal">${cat.name}</div><p class="big reveal">${cat.tagline} <span style="color:var(--muted)">${cat.intro}</span></p>`;
    $('#catnav').innerHTML = cats.map(c => `<a href="${link(c.id)}" ${c === cat ? 'aria-current="page"' : ''}>${c.name}<small>${c.photos.length}</small></a>`).join('');
    buildGallery(); watch(); setupViewer();
  };
  const buildGallery = () => {
    const w = innerWidth, per = w < 640 ? 0 : w < 1000 ? 2 : 99, ph = cat.photos, g = $('#gallery');
    const rows = []; let i = 0, r = 0;
    while (i < ph.length) {
      let n = per === 0 ? (ph[i].orientation === 'vertical' && ph[i + 1]?.orientation === 'vertical' ? 2 : 1) : Math.min(cat.rhythm[r++ % cat.rhythm.length], per);
      if (n === 1 && ph[i].orientation === 'vertical' && ph[i + 1]) n = 2;
      rows.push(ph.slice(i, i + n).map((p, k) => [p, i + k])); i += n;
    }
    g.innerHTML = rows.map(row => {
      const solo = row.length === 1, vsolo = solo && row[0][0].orientation === 'vertical';
      return `<div class="row ${vsolo ? 'solo-v' : solo ? 'solo-h' : ''}" style="${solo && !vsolo ? 'justify-content:center' : ''}">` + row.map(([p, k], j) => {
        const a = p.orientation === 'vertical' ? 2 / 3 : 3 / 2, label = p.species || p.subject || p.place || '';
        return `<button class="shot" data-i="${k}" data-file="${p.src}" style="flex:${solo ? '0 1 auto' : a + ' 1 0%'};aspect-ratio:${a};transition-delay:${j * .09}s;${solo && !vsolo ? `width:min(100%,calc(88svh*1.5))` : ''}" aria-label="Ver ${p.title}, fotografía ${k + 1} de ${ph.length}">
          ${img(p, '', `${p.title} — ${cat.name.toLowerCase()}${p.species ? ', ' + p.species : ''}`)}<span class="cap"><span>${p.title}</span><span>${num(k + 1)}</span></span></button>`;
      }).join('') + '</div>';
    }).join('');
    $$('.shot', g).forEach(s => { const im = $('img', s); im.onload = () => s.classList.add('loaded'); im.onerror = () => s.classList.add('err'); if (im.complete && im.naturalWidth) s.classList.add('loaded'); });
  };
  let lastBucket = innerWidth < 640 ? 0 : innerWidth < 1000 ? 1 : 2;
  addEventListener('resize', () => { if (page !== 'category' || !cat) return; const b = innerWidth < 640 ? 0 : innerWidth < 1000 ? 1 : 2; if (b !== lastBucket) { lastBucket = b; buildGallery(); watch(); } });

  /* ---------- Visor ---------- */
  const ico = d => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`;
  function setupViewer() {
    const ph = cat.photos, V = document.createElement('div');
    V.className = 'viewer'; V.setAttribute('role', 'dialog'); V.setAttribute('aria-modal', 'true'); V.setAttribute('aria-label', `Visor de fotografías — ${cat.name}`);
    V.innerHTML = `<div class="stage"><button class="vbtn v-close" aria-label="Cerrar fotografía">${ico('M5 5l14 14M19 5L5 19')}</button>
      <button class="vbtn v-prev" aria-label="Fotografía anterior">${ico('M15 4l-8 8 8 8')}</button><button class="vbtn v-next" aria-label="Fotografía siguiente">${ico('M9 4l8 8-8 8')}</button>
      <img alt=""><span class="err-msg"></span></div>
      <aside class="info" aria-live="polite"><span class="eyebrow"></span><h2></h2><dl></dl><span class="count"></span></aside>`;
    document.body.append(V);
    const st = $('.stage', V), im = $('.stage img', V), prev = $('.v-prev', V), next = $('.v-next', V);
    let cur = 0, opener = null;
    const show = (i, first) => {
      cur = Math.max(0, Math.min(ph.length - 1, i)); const p = ph[cur];
      const apply = () => {
        st.classList.remove('err'); im.alt = `${p.title} — ${cat.name.toLowerCase()}${p.species ? ', ' + p.species : ''}${p.place ? ', ' + p.place : ''}`;
        im.onload = () => im.classList.remove('swap'); im.onerror = () => { st.classList.add('err'); $('.err-msg', V).textContent = p.src; im.classList.remove('swap'); };
        im.width = p.orientation === 'vertical' ? 4000 : 6000; im.height = p.orientation === 'vertical' ? 6000 : 4000; im.src = p.src;
        $('.eyebrow', V).textContent = cat.name; $('h2', V).textContent = p.title;
        const f = [['Especie', p.species], ['Sujeto', p.subject], ['Lugar', p.place], ['Fecha', fmtDate(p.date)], ['Nota', p.note]].filter(x => x[1]);
        $('dl', V).innerHTML = f.map(([k, t]) => `<div><dt>${k}</dt><dd>${t}</dd></div>`).join('');
        $('.count', V).textContent = `${num(cur + 1)} / ${num(ph.length)}`;
        prev.disabled = cur === 0; next.disabled = cur === ph.length - 1;
        history.replaceState(null, '', `#${cur + 1}`);
        [cur - 1, cur + 1].forEach(j => ph[j] && (new Image().src = ph[j].src));
      };
      if (first || reduce) apply(); else { im.classList.add('swap'); setTimeout(apply, 220); }
    };
    const open = (i, from) => { opener = from || opener; show(i, true); V.classList.add('open'); document.body.style.overflow = 'hidden'; $('main').inert = true; header.inert = true; $('.v-close', V).focus(); };
    const close = () => { V.classList.remove('open'); document.body.style.overflow = ''; $('main').inert = false; header.inert = false; history.replaceState(null, '', location.pathname + location.search); (opener || $('.shot')).focus({ preventScroll: false }); };
    $('#gallery').addEventListener('click', e => { const s = e.target.closest('.shot'); if (s) open(+s.dataset.i, s); });
    prev.onclick = () => show(cur - 1); next.onclick = () => show(cur + 1); $('.v-close', V).onclick = close;
    V.addEventListener('click', e => { if (e.target === st) close(); });
    addEventListener('keydown', e => {
      if (!V.classList.contains('open')) return;
      if (e.key === 'Escape') close(); else if (e.key === 'ArrowRight') show(cur + 1); else if (e.key === 'ArrowLeft') show(cur - 1);
      else if (e.key === 'Tab') { const f = $$('button:not([disabled])', V); if (!f.length) return; const a = f[0], z = f[f.length - 1]; if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); } else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); } }
    });
    let x0 = null; st.addEventListener('touchstart', e => x0 = e.touches[0].clientX, { passive: true });
    st.addEventListener('touchend', e => { if (x0 === null) return; const dx = e.changedTouches[0].clientX - x0; if (Math.abs(dx) > 50) show(cur + (dx < 0 ? 1 : -1)); x0 = null; });
    const h = parseInt(location.hash.slice(1)); if (h >= 1 && h <= ph.length) open(h - 1);
  }

  ({ home, category })[page]?.();
  watch(); onScroll();
  requestAnimationFrame(() => document.body.classList.add('ready'));
})();
