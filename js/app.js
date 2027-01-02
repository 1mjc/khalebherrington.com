/* ==========================================================================
   Khaleb Herrington — portfolio behaviour
   Reads SITE and ITEMS from works.js. No build step, no dependencies.
   ========================================================================== */
(() => {
  'use strict';

  const ITEMS = (SITE.showSamples ? WORKS : WORKS.filter((w) => !w.sample));
  const $ = (s, r = document) => r.querySelector(s);
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

  const KIND = { tattoo: 'Tattoo', art: 'Original artwork' };
  const RING_ICON = '<svg viewBox="0 0 16 16" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1"><circle cx="8" cy="8" r="6.5"/><circle cx="8" cy="8" r="2.2" fill="currentColor"/></svg>';

  /* ------------------------------------------------------------------
     Generated ink plates (placeholders for pieces with no photo yet)
     ------------------------------------------------------------------ */
  function hashStr(s) { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
  function rng(seed) { return () => { seed |= 0; seed = (seed + 0x6D2B79F5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }

  const plateCache = new Map();
  function plate(key, ratio = 1.25, w = 640) {
    const id = key + '@' + ratio;
    if (plateCache.has(id)) return plateCache.get(id);

    const h = Math.round(w * ratio);
    const c = document.createElement('canvas');
    c.width = w; c.height = h;
    const g = c.getContext('2d');
    const r = rng(hashStr(key));
    const variant = Math.floor(r() * 3);
    const cx = w / 2, cy = h * (variant === 1 ? 0.3 : 0.48);
    const gauss = () => (r() + r() + r()) / 3 - 0.5;

    // paper
    g.fillStyle = '#c6c2b6'; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 26; i++) {
      const x = r() * w, y = r() * h, rad = 90 + r() * 220;
      const gr = g.createRadialGradient(x, y, 0, x, y, rad);
      gr.addColorStop(0, `rgba(255,255,255,${0.04 + r() * 0.06})`); gr.addColorStop(1, 'rgba(255,255,255,0)');
      g.fillStyle = gr; g.fillRect(x - rad, y - rad, rad * 2, rad * 2);
    }
    for (let i = 0; i < 2600; i++) { g.fillStyle = `rgba(40,35,30,${r() * 0.1})`; g.fillRect(r() * w, r() * h, 1, 1); }

    const ink = 'rgba(6,6,8,';
    const blot = (x, y, rad, a) => {
      const gr = g.createRadialGradient(x, y, 0, x, y, rad);
      gr.addColorStop(0, ink + a + ')'); gr.addColorStop(0.68, ink + (a * 0.93) + ')'); gr.addColorStop(1, ink + '0)');
      g.fillStyle = gr; g.beginPath(); g.arc(x, y, rad, 0, 6.2832); g.fill();
    };
    const dot = (x, y, s, a) => { g.fillStyle = ink + a + ')'; g.beginPath(); g.arc(x, y, s, 0, 6.2832); g.fill(); };

    const stipple = (n, spreadX, spreadY, ox = cx, oy = cy) => {
      for (let i = 0; i < n; i++) dot(ox + gauss() * spreadX, oy + gauss() * spreadY, 0.5 + r() * 0.8, 0.35 + r() * 0.5);
    };

    const rings = (rad) => {
      g.save(); g.translate(cx, cy); g.strokeStyle = ink + '0.85)'; g.lineWidth = 0.7;
      [rad, rad * 1.1, rad * 1.18].forEach((R, i) => {
        g.setLineDash(i === 1 ? [2, 6] : []); g.beginPath(); g.arc(0, 0, R, 0, 6.2832); g.stroke();
      });
      g.setLineDash([]);
      const R = rad * 1.18;
      for (let i = 0; i < 96; i++) {
        const a = (i / 96) * 6.2832, long = i % 8 === 0, len = long ? 14 : 6;
        g.beginPath(); g.moveTo(Math.cos(a) * R, Math.sin(a) * R); g.lineTo(Math.cos(a) * (R + len), Math.sin(a) * (R + len)); g.stroke();
      }
      // inscribed triangle
      g.beginPath();
      for (let i = 0; i < 3; i++) { const a = -1.5708 + i * 2.0944; const px = Math.cos(a) * rad, py = Math.sin(a) * rad; i ? g.lineTo(px, py) : g.moveTo(px, py); }
      g.closePath(); g.stroke();
      g.restore();
    };

    if (variant === 0) {
      // mirrored bloom, like a folded-paper blot
      for (let i = 0; i < 80; i++) {
        const y = cy + gauss() * h * 0.5, dx = Math.abs(gauss()) * w * 0.36 + 4;
        const rad = 12 + r() * 46 * (1 - Math.abs(y - cy) / h);
        const a = 0.55 + r() * 0.4;
        blot(cx + dx, y, rad, a); blot(cx - dx, y, rad, a);
      }
      blot(cx, cy, 70, 0.95);
      for (let i = 0; i < 110; i++) {
        const ang = r() * 6.2832, d = 70 + r() * w * 0.34, s = 1 + r() * 5;
        blot(cx + Math.cos(ang) * d, cy + Math.sin(ang) * d, s, 0.9);
      }
      stipple(1800, w * 0.55, h * 0.45);
      rings(w * 0.33);
    } else if (variant === 1) {
      // pooled head with long drips and a measuring scale
      for (let i = 0; i < 60; i++) blot(cx + gauss() * w * 0.55, cy + gauss() * h * 0.12, 18 + r() * 40, 0.8);
      const cols = 5 + Math.floor(r() * 4);
      for (let k = 0; k < cols; k++) {
        const x = w * (0.18 + (0.64 * k) / (cols - 1)) + (r() - 0.5) * 12;
        const len = h * (0.22 + r() * 0.5);
        let rad = 6 + r() * 6;
        for (let y = cy; y < cy + len; y += 3) { blot(x + (r() - 0.5) * 1.2, y, rad, 0.9); rad = Math.max(1.4, rad - 0.035); }
        blot(x, cy + len, rad + 3.5, 0.95);
        g.strokeStyle = ink + '0.5)'; g.lineWidth = 0.6; g.beginPath(); g.moveTo(x, cy + len + 12); g.lineTo(x, h - 28); g.stroke();
      }
      g.strokeStyle = ink + '0.85)'; g.lineWidth = 0.7;
      for (let y = 28; y < h - 28; y += 10) { const long = ((y - 28) / 10) % 5 === 0; g.beginPath(); g.moveTo(28, y); g.lineTo(28 + (long ? 16 : 8), y); g.stroke(); }
      stipple(1400, w * 0.7, h * 0.25, cx, cy + h * 0.1);
    } else {
      // black sun with a crescent lifted from it
      const R = w * 0.24;
      for (let i = 0; i < 30; i++) { const a = r() * 6.2832; blot(cx + Math.cos(a) * R * 0.85, cy + Math.sin(a) * R * 0.85, 14 + r() * 22, 0.9); }
      blot(cx, cy, R, 1);
      g.fillStyle = '#c9c5b9'; g.beginPath(); g.arc(cx + R * 0.42, cy - R * 0.1, R * 0.82, 0, 6.2832); g.fill();
      stipple(1900, R * 2.4, R * 2.4);
      for (let i = 0; i < 70; i++) { const a = r() * 6.2832, d = R * (1.1 + r() * 1.4); blot(cx + Math.cos(a) * d, cy + Math.sin(a) * d, 1 + r() * 3, 0.9); }
      rings(w * 0.34);
    }

    // vertical axis hairline and plate border
    g.strokeStyle = ink + '0.4)'; g.lineWidth = 0.6;
    g.beginPath(); g.moveTo(cx, 18); g.lineTo(cx, h - 18); g.stroke();
    g.strokeStyle = ink + '0.55)'; g.strokeRect(14.5, 14.5, w - 29, h - 29);

    // vignette
    const v = g.createRadialGradient(cx, h / 2, Math.min(w, h) * 0.3, cx, h / 2, Math.max(w, h) * 0.8);
    v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, 'rgba(0,0,0,.35)');
    g.fillStyle = v; g.fillRect(0, 0, w, h);

    const url = c.toDataURL('image/jpeg', 0.88);
    plateCache.set(id, url);
    return url;
  }

  const imgFor = (w) => w.image || plate(w.id, w.ratio || 1.25);
  const thumbFor = (w) => w.thumb || imgFor(w);

  /* ------------------------------------------------------------------
     State & helpers
     ------------------------------------------------------------------ */
  const kindYear = (w) => [KIND[w.kind], w.year].filter(Boolean).join(', ');
  const hasSale = (w) => w.mint && w.mint.status === 'available';
  const hasMint = (w) => Boolean(w.mint);
  let visible = ITEMS.slice();

  function badge(w) {
    if (!hasMint(w)) return '';
    const s = w.mint.status;
    const label = s === 'available' ? 'For sale on Manifold' : s === 'soon' ? 'Mint coming' : 'Collected';
    return `<span class="badge" data-status="${esc(s)}">${RING_ICON}${label}</span>`;
  }

  /* ------------------------------------------------------------------
     Grid, with sorting by time, collection or medium
     ------------------------------------------------------------------ */
  const grid = $('#grid'), count = $('#count'), dirBtn = $('#dir');
  let sortBy = 'time', newestFirst = true;

  // ITEMS is kept newest first, undated pieces last, so this is the base order.
  const rank = new Map(ITEMS.map((w, n) => [w.id, n]));
  const yearNum = (w) => (w.year ? parseInt(w.year, 10) : null);

  function card(w) {
    return `
      <article class="card">
        <button type="button" data-id="${esc(w.id)}" aria-label="Open ${esc(w.title)}">
          <span class="thumb" style="aspect-ratio: 1 / ${w.ratio || 1.25}">
            <img src="${thumbFor(w)}" alt="${esc(w.alt || w.title)}" loading="lazy" decoding="async">
            ${badge(w)}
          </span>
          <span class="card-meta">
            <span class="card-title">${esc(w.title)}</span>
            <span class="card-sub">${esc(kindYear(w))}</span>
          </span>
        </button>
      </article>`;
  }

  function buildGroups() {
    if (sortBy === 'time') {
      const dated = ITEMS.filter((w) => yearNum(w) !== null).sort((a, b) => (yearNum(b) - yearNum(a)) || (rank.get(a.id) - rank.get(b.id)));
      const undated = ITEMS.filter((w) => yearNum(w) === null);
      if (!newestFirst) dated.reverse();
      const by = new Map();
      dated.forEach((w) => { if (!by.has(w.year)) by.set(w.year, []); by.get(w.year).push(w); });
      const groups = [...by].map(([name, items]) => ({ name, items }));
      if (undated.length) groups.push({ name: groups.length ? 'Undated' : '', items: undated });
      return groups;
    }
    const key = sortBy === 'collection' ? 'collection' : 'medium';
    const by = new Map();
    ITEMS.forEach((w) => { const k = w[key] || 'Other'; if (!by.has(k)) by.set(k, []); by.get(k).push(w); });
    return [...by].map(([name, items]) => ({ name, items }));
  }

  function renderGrid() {
    if (!ITEMS.length) {
      grid.innerHTML = '';
      visible = [];
      count.textContent = 'New work is being added. The shop is open in the meantime.';
      return;
    }
    dirBtn.hidden = sortBy !== 'time';
    dirBtn.textContent = newestFirst ? 'Newest first' : 'Oldest first';
    const groups = buildGroups();
    visible = groups.flatMap((g) => g.items);
    count.textContent = `${visible.length} ${visible.length === 1 ? 'piece' : 'pieces'}`;
    grid.innerHTML = groups.map((g) => `
      <section class="group">
        ${g.name ? `<h3 class="group-title">${esc(g.name)} <span class="group-n">${g.items.length}</span></h3>` : ''}
        <div class="grid">${g.items.map(card).join('')}</div>
      </section>`).join('');
  }

  document.querySelector('.seg').addEventListener('click', (e) => {
    const b = e.target.closest('button[data-sort]');
    if (!b || b.dataset.sort === sortBy) return;
    sortBy = b.dataset.sort;
    document.querySelectorAll('.seg button').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
    renderGrid();
  });
  dirBtn.addEventListener('click', () => { newestFirst = !newestFirst; renderGrid(); });

  grid.addEventListener('click', (e) => {
    const b = e.target.closest('button[data-id]');
    if (b) openPiece(b.dataset.id);
  });

  /* ------------------------------------------------------------------
     Available-to-collect strip
     ------------------------------------------------------------------ */
  function renderMints() {
    const list = ITEMS.filter((w) => hasMint(w) && w.mint.status !== 'sold');
    const sec = $('#mints');
    sec.hidden = !list.length;
    $('#navMints').hidden = !list.length;
    $('#mintList').innerHTML = list.map((w) => {
      const m = w.mint;
      const cta = m.status === 'available' && m.url
        ? `<a class="btn mint" href="${esc(m.url)}" target="_blank" rel="noopener noreferrer">Collect on Manifold</a>`
        : `<span class="mint-line"><strong>Mint opens ${esc(m.when || 'soon')}</strong></span>`;
      return `
      <article class="mint-item">
        <button type="button" class="thumb" data-id="${esc(w.id)}" aria-label="Open ${esc(w.title)}" style="border:0;padding:0;cursor:pointer">
          <img src="${imgFor(w)}" alt="${esc(w.alt || w.title)}" loading="lazy" decoding="async">
        </button>
        <h3><button type="button" data-id="${esc(w.id)}">${esc(w.title)}</button></h3>
        <p class="mint-line"><span><strong>${esc(m.price)}</strong></span><span>${esc(m.edition)}</span><span>${esc(m.chain)}</span></p>
        ${cta}
      </article>`;
    }).join('');
  }
  $('#mintList').addEventListener('click', (e) => {
    const b = e.target.closest('button[data-id]');
    if (b) openPiece(b.dataset.id);
  });

  /* ------------------------------------------------------------------
     Piece detail
     ------------------------------------------------------------------ */
  const dlg = $('#piece');
  let current = null;
  let opener = null;

  function mintBox(w) {
    if (!w.mint) return '';
    const m = w.mint;
    const rows = `<dl>
        ${m.edition ? `<div><dt>Edition</dt><dd>${esc(m.edition)}</dd></div>` : ''}
        ${m.price ? `<div><dt>Price</dt><dd>${esc(m.price)}</dd></div>` : ''}
        ${m.chain ? `<div><dt>Chain</dt><dd>${esc(m.chain)}</dd></div>` : ''}
      </dl>`;
    if (m.status === 'available') {
      return `<aside class="mintbox" data-status="available">
        <h4>For sale on Manifold</h4>${rows}
        ${m.url ? `<a class="btn mint" href="${esc(m.url)}" target="_blank" rel="noopener noreferrer">Collect on Manifold</a>` : ''}
        <p>You will need a crypto wallet. The sale happens on Manifold, not on this site.</p>
      </aside>`;
    }
    if (m.status === 'soon') {
      return `<aside class="mintbox" data-status="soon">
        <h4>Mint opens ${esc(m.when || 'soon')}</h4>${rows}
        ${m.url ? `<a class="btn mint" href="${esc(m.url)}" target="_blank" rel="noopener noreferrer">View on Manifold</a>` : '<p>The link will appear here when the mint opens.</p>'}
      </aside>`;
    }
    return `<aside class="mintbox" data-status="sold">
      <h4>Collected</h4>${rows}
      <p>This edition has been collected. You can still find it on the secondary market through Manifold.</p>
      ${m.url ? `<a class="textlink" href="${esc(m.url)}" target="_blank" rel="noopener noreferrer">View on Manifold</a>` : ''}
    </aside>`;
  }

  function fillPiece(w) {
    current = w;
    $('#pImg').src = imgFor(w);
    $('#pImg').alt = w.alt || w.title;
    $('#pKind').textContent = kindYear(w);
    $('#pTitle').textContent = w.title;
    $('#pFacts').innerHTML = (w.details || []).map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('');
    $('#pMint').innerHTML = mintBox(w);

    const th = (w.thoughts || []);
    $('#pThoughtsWrap').hidden = !th.length;
    $('#pThoughts').innerHTML = th.map((p) => `<p>${esc(p)}</p>`).join('');

    const pr = (w.process || []);
    $('#pProcessWrap').hidden = !pr.length;
    $('#pProcess').innerHTML = pr.map((s, i) => {
      const src = s.image === 'sample' ? plate(w.id + '-step-' + i, 0.75, 420) : s.image;
      return `<li><h5>${esc(s.title)}</h5><p>${esc(s.text)}</p>${src ? `<img src="${src}" alt="${esc(s.title)}" loading="lazy">` : ''}</li>`;
    }).join('');

    $('#pEnquire').innerHTML = w.kind === 'tattoo'
      ? `<a class="btn" href="mailto:${esc(SITE.email)}?subject=${encodeURIComponent('Tattoo enquiry: something like ' + w.title)}">Enquire about something like this</a>`
      : '';

    $('.text', dlg).scrollTop = 0;
    dlg.scrollTop = 0;
  }

  function openPiece(id, replace) {
    const w = ITEMS.find((x) => x.id === id);
    if (!w) return;
    if (!dlg.open) { opener = document.activeElement; dlg.showModal(); document.documentElement.classList.add('lock'); }
    fillPiece(w);
    const hash = '#' + encodeURIComponent(id);
    if (location.hash !== hash) history[replace ? 'replaceState' : 'pushState'](null, '', hash);
  }

  function step(dir) {
    const list = visible.some((w) => current && w.id === current.id) ? visible : ITEMS;
    const i = list.findIndex((w) => w.id === current.id);
    openPiece(list[(i + dir + list.length) % list.length].id, true);
  }

  dlg.addEventListener('close', () => {
    document.documentElement.classList.remove('lock');
    if (location.hash) history.replaceState(null, '', location.pathname + location.search);
    if (opener && opener.isConnected) opener.focus();
    opener = null;
  });
  dlg.addEventListener('click', (e) => { if (e.target === dlg) dlg.close(); });
  $('#pClose').addEventListener('click', () => dlg.close());
  $('#pPrev').addEventListener('click', () => step(-1));
  $('#pNext').addEventListener('click', () => step(1));
  dlg.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') step(1);
    if (e.key === 'ArrowLeft') step(-1);
  });

  function fromHash() {
    const id = decodeURIComponent(location.hash.slice(1));
    if (id && ITEMS.some((w) => w.id === id)) openPiece(id, true);
    else if (dlg.open) dlg.close();
  }
  window.addEventListener('hashchange', fromHash);

  /* ------------------------------------------------------------------
     Site chrome
     ------------------------------------------------------------------ */
  function setLink(sel, href, text) {
    const el = $(sel); if (!el) return;
    const on = Boolean(href);
    (el.closest('li') || el).hidden = !on;
    if (on) { el.href = href; if (text) el.textContent = text; }
  }

  function fillSite() {
    $('#year').textContent = new Date().getFullYear();
    $('#booking').textContent = SITE.booking || '';
    $('#booking').hidden = !SITE.booking;
    setLink('#email', SITE.email && 'mailto:' + SITE.email, SITE.email);
    setLink('#instagram', SITE.instagram);
    setLink('#manifold2', SITE.manifoldProfile);
    setLink('#manifoldProfile', SITE.manifoldProfile);
    setLink('#shopLink', SITE.shop && SITE.shop.url);
    if (!ITEMS.length) $('.sortbar').hidden = true;
  }

  function renderShop() {
    const shop = SITE.shop; const sec = $('#shop');
    const ok = shop && shop.url;
    sec.hidden = !ok; $('#navShop').hidden = !ok;
    if (!ok) return;
    $('#shopNote').textContent = shop.note || '';
    $('#shopAll').href = shop.url;
    $('#shopList').innerHTML = (shop.products || []).map((p) => `
      <article class="shop-item">
        <a class="shop-art" href="${esc(p.url || shop.url)}" target="_blank" rel="noopener noreferrer" aria-label="${esc(p.title)} on Printify">
          ${p.image ? `<img src="${esc(p.image)}" alt="${esc(p.title)}" loading="lazy">` : '<img class="shop-mark" src="assets/mark-white.svg" alt="">'}
        </a>
        <h3>${esc(p.title)}</h3>
        <p class="mint-line"><span><strong>${esc(p.price || '')}</strong></span></p>
        <a class="btn" href="${esc(p.url || shop.url)}" target="_blank" rel="noopener noreferrer">Buy on Printify</a>
      </article>`).join('');
  }

  const bar = $('#bar');
  const onScroll = () => bar.classList.toggle('solid', scrollY > 40);
  addEventListener('scroll', onScroll, { passive: true }); onScroll();

  /* ------------------------------------------------------------------
     Hero reel: a slow, endless, seamless loop of random works
     ------------------------------------------------------------------ */
  function reel() {
    const track = $('#reelTrack');
    const pool = ITEMS.filter((w) => w.thumb || w.image);
    if (!track || !pool.length) { const r = $('.reel'); if (r) r.hidden = true; return; }
    for (let n = pool.length - 1; n > 0; n--) { const k = Math.floor(Math.random() * (n + 1)); [pool[n], pool[k]] = [pool[k], pool[n]]; }
    const set = pool.map((w) => `<img src="${esc(w.thumb || w.image)}" alt="" style="aspect-ratio: 1 / ${w.ratio || 1.25}" decoding="async">`).join('');
    track.innerHTML = set + set;                       // two identical halves = no visible seam
    track.querySelectorAll('img').forEach((im) => {
      if (im.complete) im.classList.add('in'); else im.addEventListener('load', () => im.classList.add('in'), { once: true });
    });
    if (reduceMotion || !track.animate) return;

    const SPEED = 34;                                  // px per second
    let anim = null, dur = 0;
    function start() {
      const half = track.scrollWidth / 2;
      if (!half) return;
      const next = (half / SPEED) * 1000;
      if (!anim) {
        dur = next;
        anim = track.animate([{ transform: 'translateX(0)' }, { transform: 'translateX(-50%)' }], { duration: dur, iterations: Infinity, easing: 'linear' });
      } else if (Math.abs(next - dur) > 50) {          // resized: keep the same spot in the loop
        const p = (anim.currentTime % dur) / dur;
        dur = next;
        anim.effect.updateTiming({ duration: dur });
        anim.currentTime = p * dur;
      }
    }
    start();
    new ResizeObserver(start).observe(track);
  }

  /* ------------------------------------------------------------------
     Init
     ------------------------------------------------------------------ */
  fillSite();
  renderShop();
  renderGrid();
  renderMints();
  reel();
  fromHash();
})();
