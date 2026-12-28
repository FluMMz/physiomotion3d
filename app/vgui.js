/* PhysioMotion 3D: gemeinsame Bedienung aller Vorgänge (Animations-Chat, gepflegt in einer Datei).
   1. Pfeil neben der Auswahl: weiter zur nächsten Situation. Antippen des Namens öffnet wie bisher die Liste.
   2. Beim ersten Öffnen jeder Animation ein kurzer Hinweis auf die Auswahl (merkt sich die Seite in localStorage „vgh“).
   3. Platz: Boxen rechts enden immer über der Abspielleiste, „− zurück / + weiter“ liegt nie unter den Knöpfen.
   Wird von vorgaenge.js auf den Animationsseiten geladen und braucht sonst nichts. */
(() => {
  'use strict';
  const $ = (i) => document.getElementById(i), pat = $('pat'), pats = $('pats'), bar = $('bar');
  if (window.__vgui || !pat || !pats || !bar) return;
  window.__vgui = 1;
  const en = document.documentElement.lang === 'en', B = document.body, side = $('side'), zb = $('zoomb'), card = $('card'), cap = $('cap');
  const css = document.createElement('style');
  css.textContent = '#patw{flex:0 0 auto;display:flex;min-width:0;border-radius:21px}#patw[hidden]{display:none}#patw #pat{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}#patw.zwei #pat{border-radius:21px 0 0 21px;border-right-width:1px;padding-right:12px}'
    + '#patn{flex:0 0 44px;height:42px;padding:0;border:2px solid var(--accent);border-left-width:0;border-radius:0 21px 21px 0;background:var(--raise);color:var(--accent);display:grid;place-items:center;cursor:pointer}#patn:hover{background:#17393a}#patn svg{width:16px;height:16px;display:block}'
    + '#vgh{position:fixed;z-index:30;max-width:min(300px,calc(100% - 20px));background:#17393a;border:1px solid var(--accent);border-radius:14px;padding:11px 14px 12px;font-size:14px;line-height:1.4;color:var(--text);box-shadow:0 12px 34px #000a;opacity:0;transform:translateY(6px);transition:opacity .25s,transform .25s;cursor:pointer}#vgh.an{opacity:1;transform:none}#vgh b{display:block;font-size:15px;margin:0 0 2px}#vgh::after{content:"";position:absolute;right:var(--px,60px);bottom:-7px;width:12px;height:12px;background:#17393a;border:solid var(--accent);border-width:0 1px 1px 0;transform:rotate(45deg)}'
    + '#patw.neu{animation:vgh 1.1s ease-in-out 5}@keyframes vgh{50%{box-shadow:0 0 0 6px #3fd6c155}}@media(prefers-reduced-motion:reduce){#patw.neu{animation:none;box-shadow:0 0 0 4px #3fd6c155}#vgh{transition:none}}'
    + '@media(min-width:641px){#side{overflow:hidden!important}#side .box{flex:0 1 auto!important;min-height:38px}#side .box:has(canvas){flex-shrink:.2!important}#side #bQ,#side #bZ:not(.open){flex:none!important}}'
    + '@media(max-height:520px) and (min-width:641px){#side{gap:4px!important}#side .box{min-height:32px}#side .box>button{flex-basis:32px}#side #bQ,#side #bZ:not(.open){min-height:32px;height:32px}}'
    + '@media(max-width:640px){#patw{flex:1 1 0}#patw #pat{flex:1 1 0;min-width:0;padding:0 10px}}';
  document.head.appendChild(css);

  /* 1. Pfeil */
  const w = document.createElement('div'), n = document.createElement('button');
  w.id = 'patw'; n.id = 'patn'; n.type = 'button';
  n.innerHTML = '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 3l5 5-5 5"/></svg>';
  pat.before(w); w.append(pat, n);
  const liste = () => [...pats.querySelectorAll('button')], naechste = () => { const a = liste(); return a[(a.findIndex(b => b.getAttribute('aria-pressed') === 'true') + 1) % a.length]; };
  n.addEventListener('click', () => { const b = naechste(); weg(); if (b) b.click(); });
  const auswahl = () => {
    const k = liste().length, z = !pat.hidden && k > 1; w.hidden = pat.hidden; n.hidden = !z; w.classList.toggle('zwei', z);
    if (z) { const b = naechste(), t = b && b.firstChild ? b.firstChild.textContent : '', s = (en ? 'Next: ' : 'Weiter: ') + t; if (n.title !== s) { n.title = s; n.setAttribute('aria-label', s); } }
    /* lange Namen auf dem Handy etwas kleiner statt abgeschnitten */
    pat.style.fontSize = pat.style.whiteSpace = pat.style.lineHeight = ''; for (let f = 13.5; f >= 12 && pat.scrollWidth > pat.clientWidth; f -= .5) pat.style.fontSize = f + 'px';
    if (pat.scrollWidth > pat.clientWidth) { pat.style.whiteSpace = 'normal'; pat.style.lineHeight = '1.15'; }
  };

  /* 3. Platz */
  const setz = (e, k, v) => { if (e && e.style[k] !== v) e.style[k] = v; };
  const platz = () => {
    const W = innerWidth, r = bar.getBoundingClientRect(); if (!side || !r.width) return;
    if (W > 640) {
      setz(zb, 'top', ''); setz(zb, 'left', ''); setz(zb, 'visibility', ''); setz(card, 'top', '');
      const s = side.getBoundingClientRect(), m = W / 2, c = getComputedStyle(cap).display === 'none' && !cap.hidden ? 0 : 1;
      const unten = c && s.left < m + 328 ? r.top - 74 : s.left < r.right + 8 ? r.top - 8 : innerHeight - 14;
      setz(side, 'maxHeight', Math.max(110, Math.round(unten - s.top)) + 'px'); return;
    }
    setz(side, 'maxHeight', ''); if (!zb) return;
    const a = [...side.querySelectorAll('.box')].filter(b => b.offsetParent); if (a.some(b => b.classList.contains('open'))) { setz(zb, 'visibility', 'hidden'); return; }
    setz(zb, 'visibility', ''); const q = a.map(b => b.getBoundingClientRect()), t0 = side.getBoundingClientRect().top, o = q.length ? Math.max(...q.map(x => x.top)) : t0, z = q.filter(x => x.top > o - 4), re = z.length ? Math.max(...z.map(x => x.right)) : 0, un = q.length ? Math.max(...q.map(x => x.bottom)) : t0 - 6, p = zb.offsetWidth;
    const neben = q.length && o > t0 + 8 && re + 6 + p <= W - 8, top = neben ? Math.round(o) : Math.round(un + 7);
    setz(zb, 'top', top + 'px'); setz(zb, 'left', (neben ? Math.round(re + 6) : 10) + 'px'); setz(card, 'top', top + 46 + 'px');
  };

  /* 2. Hinweis beim ersten Öffnen */
  const id = location.pathname.split('/').pop().replace(/(\.en)?\.html$/, '') || 'index'; let H = null, uhr = 0, fertig = false;
  const lies = () => { try { return JSON.parse(localStorage.getItem('vgh') || '[]'); } catch (e) { return []; } }, merk = () => { try { localStorage.setItem('vgh', JSON.stringify([...new Set([...lies(), id])])); } catch (e) {} };
  if (lies().includes(id) || window.__vghAus) fertig = true;
  function weg() { if (!H) return; const h = H; H = null; clearTimeout(uhr); w.classList.remove('neu'); h.classList.remove('an'); setTimeout(() => h.remove(), 260); }
  const hin = () => { if (!H) return; const r = w.getBoundingClientRect(), b = H.offsetWidth, x = Math.max(10, Math.min(innerWidth - 10 - b, r.right - b)); H.style.left = x + 'px'; H.style.top = Math.max(8, r.top - H.offsetHeight - 12) + 'px'; H.style.setProperty('--px', Math.max(16, x + b - (r.left + r.right) / 2 - 6) + 'px'); };
  const zeig = () => {
    const k = liste().length, i = $('info'); if (fertig || H || w.hidden || k < 2 || $('load') || !pats.hidden || (i && !i.hidden) || /\bvg[qp]\b/.test(B.className)) return;
    fertig = true; merk(); H = document.createElement('div'); H.id = 'vgh'; H.setAttribute('role', 'status'); const L = document.querySelectorAll('#chips .lv').length > 1, b = document.createElement('b');
    b.textContent = en ? k + ' situations to choose from' : k + ' Situationen zur Auswahl';
    H.append(b, (en ? 'Tap the name for the list or\u00a0› for the next one.' : 'Tippe auf den Namen für die Liste oder auf\u00a0› für die nächste.') + (L ? (en ? ' Each tab at the top has its own.' : ' Jeder Reiter oben hat eigene.') : ''));
    H.addEventListener('click', weg); B.appendChild(H); hin(); requestAnimationFrame(() => H && H.classList.add('an')); w.classList.add('neu'); uhr = setTimeout(weg, 8000);
  };
  pat.addEventListener('click', weg); const ch = $('chips'); if (ch) ch.addEventListener('click', weg); if (zb) zb.addEventListener('click', weg);
  new MutationObserver(() => { if (/\bvg[qp]\b/.test(B.className)) weg(); }).observe(B, { attributes: true, attributeFilter: ['class'] });

  let an = 0; const neu = () => { if (an) return; an = 1; requestAnimationFrame(() => { an = 0; auswahl(); platz(); hin(); }); };
  const mo = new MutationObserver(neu); mo.observe(pats, { childList: true, subtree: true, attributes: true, attributeFilter: ['aria-pressed'] }); mo.observe(pat, { childList: true, characterData: true, subtree: true, attributes: true, attributeFilter: ['hidden'] });
  if (side) { mo.observe(side, { childList: true, subtree: true, attributes: true, attributeFilter: ['class', 'hidden'] }); if (window.ResizeObserver) { const ro = new ResizeObserver(neu); ro.observe(side); ro.observe(bar); } }
  addEventListener('resize', neu); if (document.fonts && document.fonts.ready) document.fonts.ready.then(neu);
  auswahl(); platz(); let v = 0; const warte = setInterval(() => { zeig(); if (fertig || ++v > 600) clearInterval(warte); }, 700);
})();
