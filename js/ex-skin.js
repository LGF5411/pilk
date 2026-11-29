/* udu — example skincare shop: eight products drawn in code, the routine finder, catalogue filters, product page, bag, a made-up account */
(function () {
  var $ = function (s, r) { return (r || document).querySelector(s); }, $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
  var q = new URLSearchParams(location.search), eur = function (n) { return '€' + (Math.round(n * 100) / 100).toFixed(2).replace(/\.00$/, ''); };
  var LG = document.documentElement.lang || 'en', DICT = (window.EXT || {})[LG] || {}, t = function (x, o) { var r = DICT[x] || x; for (var k in o) r = r.replace('{' + k + '}', o[k]); return r; };
  var STEP = ['cleanse', 'treat', 'moisturise', 'protect'];
  /* id: [name, step, shape, colour 1, colour 2, price, ml, skin types, goals, one line, ingredients [name, %, job], how] */
  var P = {
    wash: ['Soft Wash', 0, 'tube', '#c9f0dd', '#9fdcc4', 16, 150, 'dry oily combo sensitive', 'redness breakouts', 'A gel that cleans without the squeak.', [['Oat extract', '2%', 'calms skin that is easily red'], ['Glycerin', '5%', 'holds water in while you wash'], ['Coco-glucoside', '', 'a mild cleanser made from coconut and sugar']], ['Wet your face with lukewarm water.', 'Massage a hazelnut of gel for thirty seconds.', 'Rinse and pat dry, do not rub.']],
    balm: ['Melt Balm', 0, 'jar', '#fff0b3', '#ffd98f', 22, 90, 'dry sensitive combo', 'dry', 'Melts sunscreen and make-up, rinses clean.', [['Sunflower oil', '', 'dissolves what water cannot'], ['Shea butter', '8%', 'leaves skin soft, not tight'], ['Vitamin E', '0.5%', 'keeps the oils fresh']], ['Take a fingertip of balm on dry hands.', 'Massage over a dry face for a minute.', 'Add water, it turns to milk. Rinse.']],
    glow: ['C Glow 10', 1, 'drop', '#ffd9c2', '#ffb48f', 29, 30, 'dry oily combo', 'dull lines', 'Vitamin C for skin that looks tired.', [['Vitamin C', '10%', 'evens the tone and brightens'], ['Ferulic acid', '0.5%', 'keeps the vitamin C working longer'], ['Hyaluronic acid', '1%', 'pulls water into the skin']], ['Three drops on clean, slightly damp skin.', 'Press in with your palms.', 'Wait a minute before the cream.']],
    calm: ['Calm B5', 1, 'drop', '#e3d8ff', '#c6b4f6', 24, 30, 'dry combo sensitive', 'redness dry', 'For skin that reacts to everything.', [['Panthenol', '5%', 'soothes and helps skin repair'], ['Centella extract', '2%', 'takes the redness down'], ['Hyaluronic acid', '1%', 'pulls water into the skin']], ['Three drops on clean, slightly damp skin.', 'Press in, do not rub.', 'Use morning and evening.']],
    clear: ['Clear 2', 1, 'drop', '#cfe6ff', '#a5ccf7', 24, 30, 'oily combo', 'breakouts', 'Unblocks pores without drying the rest.', [['Salicylic acid', '2%', 'clears the inside of a pore'], ['Niacinamide', '4%', 'calms and balances oil'], ['Zinc PCA', '1%', 'keeps shine down through the day']], ['Evening only, on clean dry skin.', 'Three drops where you break out.', 'Follow with Water Gel. Use SPF the next morning.']],
    cloud: ['Cloud Cream', 2, 'jar', '#f9d3e9', '#e9b4d6', 27, 50, 'dry combo sensitive', 'dry lines', 'A rich cream that sinks in within a minute.', [['Ceramides', '2%', 'rebuild the skin’s own barrier'], ['Squalane', '5%', 'softens without feeling oily'], ['Shea butter', '3%', 'seals the water in']], ['A pea-sized amount on your fingertips.', 'Press onto cheeks, forehead and chin.', 'Smooth outwards. A little more in the evening.']],
    gel: ['Water Gel', 2, 'jar', '#cfeaf5', '#a9d6ea', 25, 50, 'oily combo', 'breakouts dull', 'Moisture with no weight and no shine.', [['Hyaluronic acid', '2%', 'pulls water into the skin'], ['Niacinamide', '3%', 'calms and balances oil'], ['Aloe juice', '', 'cools on contact']], ['A pea-sized amount on your fingertips.', 'Spread thinly over the whole face.', 'It is dry to the touch in thirty seconds.']],
    veil: ['Day Veil SPF 50', 3, 'tube', '#fff2bd', '#ffe08a', 23, 50, 'dry oily combo sensitive', 'lines dull redness', 'Mineral sunscreen with no white cast.', [['Zinc oxide', '18%', 'reflects UVA and UVB light'], ['Squalane', '4%', 'makes it spread like a cream'], ['Vitamin E', '0.5%', 'mops up what the sun still does']], ['The last step, every morning.', 'Two fingers’ length for face and neck.', 'Again after swimming or two hours in the sun.']]
  }, IDS = Object.keys(P), uid = 0;

  /* a product, drawn */
  function art(id) { var p = P[id], g = 'ug' + (++uid), s = '<defs><linearGradient id="' + g + '" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="' + p[3] + '"/><stop offset="1" stop-color="' + p[4] + '"/></linearGradient></defs>', f = 'url(#' + g + ')', lab = function (y) { return '<text x="100" y="' + y + '" text-anchor="middle" font-size="20" font-weight="300" font-stretch="122%" fill="#3b2a3a" style="letter-spacing:-.02em">udu</text><text x="100" y="' + (y + 15) + '" text-anchor="middle" font-size="7.5" font-weight="600" fill="#3b2a3a" opacity=".7" style="letter-spacing:.08em">' + p[0].toUpperCase() + '</text>'; };
    if (p[2] === 'tube') s += '<path d="M58 34H142L152 204H48Z" fill="' + f + '"/><path d="M58 34H142" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".7"/><path d="M68 46L62 196" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".45"/><rect x="62" y="204" width="76" height="34" rx="7" fill="#3b2a3a"/>' + lab(124);
    else if (p[2] === 'drop') s += '<ellipse cx="100" cy="46" rx="15" ry="24" fill="#3b2a3a"/><rect x="84" y="66" width="32" height="22" rx="4" fill="#3b2a3a"/><rect x="90" y="88" width="20" height="14" fill="#fff" opacity=".8"/><rect x="58" y="100" width="84" height="138" rx="18" fill="' + f + '"/><rect x="58" y="100" width="84" height="138" rx="18" fill="#fff" opacity=".18"/><path d="M70 116V222" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".5"/>' + lab(170);
    else s += '<rect x="34" y="104" width="132" height="36" rx="11" fill="#3b2a3a"/><rect x="40" y="136" width="120" height="100" rx="20" fill="' + f + '"/><path d="M54 154V220" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".5"/>' + lab(188);
    return '<svg viewBox="0 0 200 250" role="img" aria-label="' + p[0] + '">' + s + '</svg>'; }
  var link = function (id) { return 'demo-skin-product.html?id=' + id; };

  /* bag: kept in this browser */
  var mem = {}, load = function () { try { return JSON.parse(localStorage.getItem('udu-bag')) || {}; } catch (e) { return mem; } }, save = function (b) { mem = b; try { localStorage.setItem('udu-bag', JSON.stringify(b)); } catch (e) {} count(true); };
  var count = function (pop) { var b = load(), n = 0, c = $('#uCount'); Object.keys(b).forEach(function (k) { n += b[k]; }); c.textContent = n; if (pop === true) { c.classList.remove('is-pop'); void c.offsetWidth; c.classList.add('is-pop'); } };
  var tt, toast = function (t) { var el = $('#uToast'); el.textContent = t; el.classList.add('is-on'); clearTimeout(tt); tt = setTimeout(function () { el.classList.remove('is-on'); }, 2200); };
  var add = function (ids, n) { var b = load(); ids.forEach(function (id) { b[id] = (b[id] || 0) + (n || 1); }); save(b); toast(ids.length > 1 ? t('The routine is in your bag') : t('{n} is in your bag', { n: P[ids[0].split('_')[0]][0] })); };
  count();
  var card = function (id, i) { var p = P[id]; return '<article class="u-card" style="--g1:' + p[3] + '66;--g2:' + p[4] + '99;animation-delay:' + (i || 0) * 50 + 'ms"><div class="u-art">' + art(id) + '</div><small>' + (p[1] + 1) + ' · ' + t(STEP[p[1]]) + '</small><b><a href="' + link(id) + '">' + p[0] + '</a></b><p>' + t(p[9]) + '</p><div><em>' + eur(p[5]) + ' · ' + p[6] + ' ml</em><button class="u-add" type="button" data-add="' + id + '">+ ' + t('Add') + '</button></div></article>'; };
  document.addEventListener('click', function (e) { var b = e.target.closest('[data-add]'); if (b) add([b.dataset.add]); });

  /* header, living background */
  var hd = $('.u-hd'), file = location.pathname.split('/').pop() || 'demo-skin.html', mb = $('.u-menu');
  $$('.u-nav a').forEach(function (a) { if (a.getAttribute('href') === file) a.setAttribute('aria-current', 'page'); });
  var setM = function (on) { hd.classList.toggle('is-open', on); mb.setAttribute('aria-expanded', on); mb.textContent = on ? t('Close') : t('Menu'); document.body.style.overflow = on ? 'hidden' : ''; };
  mb.addEventListener('click', function () { setM(!hd.classList.contains('is-open')); }); document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setM(false); });
  $$('.u-nav a').forEach(function (a) { a.addEventListener('click', function () { setM(false); }); });
  if (window.matchMedia && matchMedia('(hover: hover) and (pointer: fine)').matches) addEventListener('pointermove', function (e) { var r = document.documentElement.style; r.setProperty('--mx', (e.clientX / innerWidth - .5).toFixed(3)); r.setProperty('--my', (e.clientY / innerHeight - .5).toFixed(3)); }, { passive: true });
  var press = function (g, b) { $$('button', g).forEach(function (x) { x.setAttribute('aria-pressed', x === b); }); };

  /* home */
  var fl = $('#uFloat');
  if (fl) {
    fl.innerHTML = art('glow') + art('cloud') + art('veil') + art('wash'); $('#uBest').innerHTML = ['glow', 'cloud', 'veil', 'wash'].map(card).join('');
    var A = { skin: 'dry', goal: 'dry' }, set = [];
    var pick = function () { var s = A.skin, g = A.goal;
      set = [s === 'dry' || s === 'sensitive' ? 'balm' : 'wash', g === 'breakouts' && s !== 'sensitive' && s !== 'dry' ? 'clear' : (g === 'dull' || g === 'lines') && s !== 'sensitive' ? 'glow' : 'calm', s === 'oily' || (s === 'combo' && g === 'breakouts') ? 'gel' : 'cloud', 'veil'];
      var sum = 0; $('#uSet').innerHTML = set.map(function (id, i) { var p = P[id]; sum += p[5]; return '<li style="animation-delay:' + i * 70 + 'ms">' + art(id) + '<small>' + (i + 1) + ' · ' + t(STEP[i]) + '</small><a href="' + link(id) + '">' + p[0] + '</a><em>' + eur(p[5]) + '</em></li>'; }).join('');
      $('#uSetSum').textContent = eur(sum * .9); };
    $$('.u-ch[data-q]').forEach(function (g) { $$('button', g).forEach(function (b) { b.addEventListener('click', function () { press(g, b); A[g.dataset.q] = b.dataset.v; pick(); }); }); });
    $('#uSetAdd').addEventListener('click', function () { add(set); }); pick();
    var steps = $('#uSteps'), day = function (tm) { $$('span', steps).forEach(function (sp) { sp.textContent = t(sp.dataset[tm]); }); steps.classList.remove('is-sw'); void steps.offsetWidth; steps.classList.add('is-sw'); };
    $$('.u-sw button').forEach(function (b) { b.addEventListener('click', function () { press(b.parentNode, b); day(b.dataset.t); }); }); day('am');
  }

  /* catalogue */
  var all = $('#uAll');
  if (all) {
    var F = { step: STEP.indexOf(q.get('step')) > -1 ? q.get('step') : '', skin: '' }, sort = '';
    var draw = function () { var a = IDS.filter(function (id) { var p = P[id]; return (!F.step || STEP[p[1]] === F.step) && (!F.skin || (' ' + p[7] + ' ').indexOf(' ' + F.skin + ' ') > -1); });
      if (sort) a.sort(function (x, y) { return sort === 'up' ? P[x][5] - P[y][5] : P[y][5] - P[x][5]; });
      all.innerHTML = a.map(card).join(''); $('#uCnt').textContent = t(a.length === 1 ? '{n} product of 8' : '{n} products of 8', { n: a.length }); $('#uNone').hidden = a.length > 0;
      $$('.u-ch[data-f]').forEach(function (g) { $$('button', g).forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.v === F[g.dataset.f]); }); }); };
    $$('.u-ch[data-f] button').forEach(function (b) { b.addEventListener('click', function () { F[b.parentNode.dataset.f] = b.dataset.v; draw(); }); });
    $('#uSort').addEventListener('change', function () { sort = this.value; draw(); }); $('#uClear').addEventListener('click', function () { F = { step: '', skin: '' }; draw(); }); draw();
  }

  /* product */
  var pd = $('#uPd');
  if (pd) {
    var id = P[q.get('id')] ? q.get('id') : 'glow', p = P[id], n = 1, big = false, price = function () { return (big ? p[5] * 1.7 : p[5]) * n; };
    document.title = p[0] + ' — udu. Example shop by Pilk'; pd.style.setProperty('--g1', p[3] + '88'); pd.style.setProperty('--g2', p[4] + 'bb');
    $('#pArt').innerHTML = art(id); $('#pStep').textContent = t('Step') + ' ' + (p[1] + 1) + ' · ' + t(STEP[p[1]]); $('#pName').textContent = p[0]; $('#pBlurb').textContent = t(p[9]);
    $('#pFor').innerHTML = p[7].split(' ').map(function (s) { return '<li>' + t((s === 'combo' ? 'combination' : s) + ' skin') + '</li>'; }).join('');
    $('#pSize').innerHTML = '<button type="button" aria-pressed="true" data-b="0">' + p[6] + ' ml<small>' + eur(p[5]) + '</small></button><button type="button" aria-pressed="false" data-b="1">' + p[6] * 2 + ' ml<small>' + eur(p[5] * 1.7) + '</small></button>';
    var show = function () { $('#pQty').textContent = n; $('#pPrice').textContent = eur(price()); };
    $$('#pSize button').forEach(function (b) { b.addEventListener('click', function () { press(b.parentNode, b); big = b.dataset.b === '1'; show(); }); });
    $('#pMinus').addEventListener('click', function () { n = Math.max(1, n - 1); show(); }); $('#pPlus').addEventListener('click', function () { n = Math.min(9, n + 1); show(); });
    $('#pAdd').addEventListener('click', function () { add([id + (big ? '_x2' : '')], n); }); show();
    $('#pIng').innerHTML = p[10].map(function (g) { return '<li><b>' + t(g[0]) + '</b><em>' + (g[1] || '·') + '</em><span>' + t(g[2]) + '</span></li>'; }).join('');
    $('#pFull').textContent = t('Full list: water, {l}, and a preservative approved for sensitive skin. No perfume, no colourants.', { l: p[10].map(function (g) { return t(g[0]).toLowerCase(); }).join(', ') });
    $('#pHow').innerHTML = p[11].map(function (tx, i) { return '<li><i>' + (i + 1) + '</i><span>' + t(tx) + '</span></li>'; }).join('');
    $('#pWith').innerHTML = IDS.filter(function (x) { return P[x][1] !== p[1]; }).slice(0, 4).map(card).join('');
  }

  /* bag */
  var lines = $('#cLines');
  if (lines) {
    var cart = function () { var b = load(), ids = Object.keys(b).filter(function (k) { return P[k.split('_')[0]] && b[k] > 0; }), sub = 0;
      lines.innerHTML = ids.map(function (key) { var id = key.split('_')[0], big = key !== id, p = P[id], pr = p[5] * (big ? 1.7 : 1); sub += pr * b[key]; return '<li>' + art(id) + '<div><a href="' + link(id) + '">' + p[0] + '</a><small>' + p[6] * (big ? 2 : 1) + ' ml · ' + eur(pr) + '</small><button class="u-rm" type="button" data-rm="' + key + '">' + t('Remove') + '</button></div><div class="u-qty"><button type="button" data-q="-1" data-id="' + key + '" aria-label="One less">−</button><output>' + b[key] + '</output><button type="button" data-q="1" data-id="' + key + '" aria-label="One more">+</button></div><em>' + eur(pr * b[key]) + '</em></li>'; }).join('');
      var del = !ids.length || sub >= 39 ? 0 : 2.9; $('#cEmpty').hidden = ids.length > 0; $('#cTot').hidden = !ids.length;
      $('#cSub').textContent = eur(sub); $('#cDel').textContent = del ? eur(del) : t('free'); $('#cSum').textContent = eur(sub + del);
      $('#cFree').textContent = sub >= 39 ? t('Delivery is free.') : t('{x} more and delivery is free.', { x: eur(39 - sub) }); $('#cFreeB').style.width = Math.min(100, sub / 39 * 100) + '%'; };
    lines.addEventListener('click', function (e) { var t = e.target, b = load(); if (t.dataset.rm) { delete b[t.dataset.rm]; save(b); cart(); } else if (t.dataset.q) { b[t.dataset.id] = Math.max(1, Math.min(9, b[t.dataset.id] + +t.dataset.q)); save(b); cart(); } });
    $('#cGo').addEventListener('click', function () { $('#cMsg').hidden = false; }); cart();
  }

  /* account: a made-up one */
  var af = $('#aForm');
  if (af) {
    var into = function (mail) { $('#aOut').hidden = true; $('#aIn').hidden = false; $('#aMail').textContent = mail; $('#aName').textContent = mail.split('@')[0].replace(/[._-].*/, '');
      $('#aSet').innerHTML = ['balm', 'calm', 'cloud', 'veil'].map(function (id, i) { return '<li>' + art(id) + '<small>' + (i + 1) + ' · ' + t(STEP[i]) + '</small><a href="' + link(id) + '">' + P[id][0] + '</a><em>' + eur(P[id][5]) + '</em></li>'; }).join(''); };
    var who = null; try { who = sessionStorage.getItem('udu-who'); } catch (e) {} if (who) into(who);
    af.addEventListener('submit', function (e) { e.preventDefault(); var bad = null; $$('input', af).forEach(function (i) { var ok = i.value.trim() !== '' && (i.type !== 'email' || /.+@.+\..+/.test(i.value)); i.classList.toggle('bad', !ok); if (!ok && !bad) bad = i; }); if (bad) { bad.focus(); return; }
      var m = af.email.value.trim(); try { sessionStorage.setItem('udu-who', m); } catch (e2) {} into(m); });
    $('#aRe').addEventListener('click', function () { add(['balm', 'calm', 'cloud', 'veil']); });
    $('#aBye').addEventListener('click', function () { try { sessionStorage.removeItem('udu-who'); } catch (e) {} $('#aIn').hidden = true; $('#aOut').hidden = false; });
  }
})();
