/* PhysioMotion 3D: gemeinsame Bedienung aller Vorgänge (Animations-Chat, gepflegt in einer Datei).
   1. Pfeil neben der Auswahl: weiter zur nächsten Situation. Antippen des Namens öffnet wie bisher die Liste.
   2. Nur beim allerersten Vorgang: die Liste der Situationen geht einmal auf, danach ein kurzer Hinweis unter den Reitern oben (localStorage „vgh2“).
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
    + '#vgh{position:fixed;z-index:30;max-width:min(300px,calc(100% - 20px));background:#17393a;border:1px solid var(--accent);border-radius:14px;padding:11px 14px 12px;font-size:14px;line-height:1.4;color:var(--text);box-shadow:0 12px 34px #000a;opacity:0;transform:translateY(-6px);transition:opacity .25s,transform .25s;cursor:pointer}#vgh.an{opacity:1;transform:none}#vgh b{display:block;font-size:15px;margin:0 0 2px}#vgh::after{content:"";position:absolute;left:var(--px,30px);top:-7px;width:12px;height:12px;background:#17393a;border:solid var(--accent);border-width:1px 0 0 1px;transform:rotate(45deg)}'
    + '#pats.erst{border-color:var(--accent);animation:vgl .35s ease-out}#pats.erst::before{content:attr(data-h);grid-column:1/-1;font-weight:600;font-size:15px;color:var(--text);padding:3px 4px 1px}@keyframes vgl{from{opacity:0;transform:translateY(14px)}}#chips .lv.neu{animation:vgh 1.1s ease-in-out 4}@keyframes vgh{50%{border-color:var(--accent);box-shadow:inset 0 0 0 1px var(--accent)}}@media(prefers-reduced-motion:reduce){#pats.erst,#chips .lv.neu{animation:none}#vgh{transition:none}}'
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

  /* 2. Einmaliger Einstieg: erst die Liste unten, dann der Hinweis unter den Reitern oben */
  let H = null, uhr = 0, fertig = false; const ch = $('chips'), reiter = () => [...document.querySelectorAll('#chips .lv')].filter(b => b.offsetParent);
  try { fertig = !!localStorage.getItem('vgh2') || !!window.__vghAus; localStorage.removeItem('vgh'); } catch (e) { fertig = !!window.__vghAus; }
  function weg() { if (!H) return; const h = H; H = null; clearTimeout(uhr); reiter().forEach(b => b.classList.remove('neu')); h.classList.remove('an'); setTimeout(() => h.remove(), 260); }
  const hin = () => { if (!H || !ch) return; const a = reiter()[0]; if (!a) return; const r = a.getBoundingClientRect(), u = Math.max(...reiter().map(b => b.getBoundingClientRect().bottom)); H.style.left = Math.max(10, r.left) + 'px'; H.style.top = u + 12 + 'px'; H.style.setProperty('--px', Math.max(16, Math.min(r.width / 2 - 6, 120)) + 'px'); };
  const frei = () => { const i = $('info'); return !$('load') && !(i && !i.hidden) && !/\bvg[qp]\b/.test(B.className); };
  const oben = () => {
    const k = reiter().length; if (H || k < 2 || !frei()) return; H = document.createElement('div'); H.id = 'vgh'; H.setAttribute('role', 'status'); const b = document.createElement('b');
    b.textContent = en ? 'Switch views up here' : 'Hier oben wechselst du die Ansicht';
    H.append(b, en ? 'Each tab shows a different part and has its own situations.' : 'Jeder Reiter zeigt einen anderen Teil und hat eigene Situationen.');
    H.addEventListener('click', weg); B.appendChild(H); hin(); requestAnimationFrame(() => H && H.classList.add('an')); reiter().forEach(b => b.classList.add('neu')); uhr = setTimeout(weg, 9000);
  };
  const zeig = () => {
    const k = liste().length; if (fertig || w.hidden || k < 2 || !pats.hidden || !frei()) return; fertig = true; try { localStorage.setItem('vgh2', '1'); } catch (e) {}
    pats.dataset.h = en ? k + ' situations to choose from' : k + ' Situationen zur Auswahl'; pats.classList.add('erst'); pat.click(); if (pats.hidden) { pats.classList.remove('erst'); oben(); return; }
    let t = 0, zu = false; const reit = () => { zu = true; }; if (ch) ch.addEventListener('click', reit, { once: true });
    const p = setInterval(() => { t++; if (zu) { clearInterval(p); pats.classList.remove('erst'); return; } if (!pats.hidden && (t < 28 || innerHeight < 520)) return; clearInterval(p); if (pats.hidden) pats.classList.remove('erst'); else { const m = new MutationObserver(() => { if (pats.hidden) { m.disconnect(); pats.classList.remove('erst'); } }); m.observe(pats, { attributes: true, attributeFilter: ['hidden'] }); } setTimeout(oben, 350); }, 250);
  };
  if (ch) ch.addEventListener('click', weg); if (zb) zb.addEventListener('click', weg);
  new MutationObserver(() => { if (/\bvg[qp]\b/.test(B.className)) weg(); }).observe(B, { attributes: true, attributeFilter: ['class'] });

  let an = 0; const neu = () => { if (an) return; an = 1; requestAnimationFrame(() => { an = 0; auswahl(); platz(); hin(); }); };
  const mo = new MutationObserver(neu); mo.observe(pats, { childList: true, subtree: true, attributes: true, attributeFilter: ['aria-pressed'] }); mo.observe(pat, { childList: true, characterData: true, subtree: true, attributes: true, attributeFilter: ['hidden'] });
  if (side) { mo.observe(side, { childList: true, subtree: true, attributes: true, attributeFilter: ['class', 'hidden'] }); if (window.ResizeObserver) { const ro = new ResizeObserver(neu); ro.observe(side); ro.observe(bar); } }
  addEventListener('resize', neu); if (document.fonts && document.fonts.ready) document.fonts.ready.then(neu);
  auswahl(); platz(); let v = 0; const warte = setInterval(() => { zeig(); if (fertig || ++v > 600) clearInterval(warte); }, 700);
})();
