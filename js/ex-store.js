/* KÕIK — example shop with a large catalogue: twelve drawn products, search, carousel, countdown, filters, product, cart, a made-up account */
(function () {
  var $ = function (s, r) { return (r || document).querySelector(s); }, $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
  var q = new URLSearchParams(location.search), eur = function (n) { return '€' + n.toFixed(2); }, D = '#2b2f36', L = '#c9ced6';
  var DEP = { kitchen: 'Kitchen', home: 'Home', tech: 'Electronics', sport: 'Sport and travel' };
  /* id: [name, brand, department, price, old price, accent, in stock today, drawing, points, specs] */
  var P = {
    kettle: ['Electric kettle 1.7 l, steel', 'Norra', 'kitchen', 39.99, 54.99, '#e2572b', 1, '<path d="M38 40h44l8 54H30z" fill="' + L + '"/><rect x="44" y="32" width="32" height="8" rx="3" fill="' + D + '"/><circle cx="60" cy="29" r="4" fill="A"/><path d="M82 48c18 0 18 30 4 34" stroke="' + D + '" stroke-width="6" fill="none"/><path d="M38 46l-12 8 12 4z" fill="' + L + '"/><rect x="28" y="94" width="64" height="6" rx="3" fill="' + D + '"/><rect x="50" y="62" width="6" height="22" rx="3" fill="A"/>', ['Boils a litre in two and a half minutes', 'Switches off by itself, also when empty', 'Lid opens with one hand'], [['Volume', '1.7 l'], ['Power', '2200 W'], ['Material', 'Brushed steel, BPA-free lid'], ['Cord', '0.75 m, stored in the base'], ['Warranty', '2 years']]],
    coffee: ['Espresso machine with milk frother', 'Norra', 'kitchen', 189, 0, '#b5651d', 1, '<rect x="30" y="24" width="60" height="74" rx="6" fill="' + D + '"/><rect x="30" y="24" width="60" height="16" rx="6" fill="' + L + '"/><rect x="52" y="48" width="16" height="10" fill="' + L + '"/><path d="M48 72h24v12a8 8 0 0 1-8 8h-8a8 8 0 0 1-8-8z" fill="#fff"/><circle cx="40" cy="32" r="3" fill="A"/><rect x="24" y="98" width="72" height="6" rx="3" fill="' + L + '"/>', ['15 bar pump, ready in 40 seconds', 'Steam wand for milk foam', 'Removable 1.2 l water tank'], [['Pressure', '15 bar'], ['Water tank', '1.2 l'], ['Power', '1350 W'], ['Size', '24 × 30 × 31 cm'], ['Warranty', '2 years']]],
    pan: ['Frying pan 28 cm, non-stick', 'Pesa', 'kitchen', 24.9, 0, '#d41f26', 1, '<circle cx="52" cy="62" r="30" fill="' + D + '"/><circle cx="52" cy="62" r="23" fill="#474c55"/><rect x="80" y="58" width="34" height="8" rx="4" fill="A"/>', ['Works on every hob, also induction', 'Oven-safe to 180 °C', 'Dishwasher-safe'], [['Diameter', '28 cm'], ['Coating', 'Three-layer non-stick, PFOA-free'], ['Hobs', 'Gas, electric, ceramic, induction'], ['Weight', '0.9 kg'], ['Warranty', '2 years']]],
    vacuum: ['Cordless stick vacuum, 45 min', 'Volt', 'home', 149, 199, '#1f6fd4', 1, '<path d="M72 14L50 88" stroke="' + D + '" stroke-width="5" stroke-linecap="round"/><ellipse cx="72" cy="28" rx="10" ry="16" fill="A" transform="rotate(16 72 28)"/><rect x="26" y="88" width="46" height="10" rx="4" fill="' + D + '"/><circle cx="70" cy="20" r="3" fill="#fff"/>', ['45 minutes on one charge', 'Turns into a hand vacuum for the car', 'Washable filter, wall holder included'], [['Battery life', 'up to 45 min'], ['Charging', '4 h'], ['Dust container', '0.6 l'], ['Weight', '2.4 kg'], ['Noise', '72 dB'], ['Warranty', '2 years']]],
    lamp: ['Desk lamp, dimmable LED', 'Pesa', 'home', 34.9, 0, '#f2b705', 1, '<ellipse cx="60" cy="98" rx="22" ry="5" fill="' + D + '"/><path d="M60 98V54L82 34" stroke="' + D + '" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M70 26l26 14-10 14-24-12z" fill="A"/><circle cx="60" cy="54" r="4" fill="' + L + '"/>', ['Five brightness steps, warm to cold light', 'USB port in the base charges a phone', 'Arm turns and folds flat'], [['Light', 'LED, 2700–5000 K'], ['Brightness', '5 steps, up to 600 lm'], ['Power', '8 W'], ['Height', 'up to 42 cm'], ['Warranty', '2 years']]],
    towels: ['Bath towel set, 4 pieces, cotton', 'Pesa', 'home', 19.9, 27.9, '#3aa58a', 1, '<rect x="28" y="70" width="64" height="18" rx="6" fill="A"/><rect x="28" y="50" width="64" height="18" rx="6" fill="' + L + '"/><rect x="28" y="30" width="64" height="18" rx="6" fill="A" opacity=".65"/><path d="M36 39h20M36 79h20" stroke="#fff" stroke-width="2" stroke-linecap="round"/>', ['Two bath and two hand towels', '100% cotton, 500 g/m²', 'Keep their colour at 60 °C'], [['In the set', '2 × 70 × 140 cm, 2 × 50 × 90 cm'], ['Material', '100% cotton'], ['Weight', '500 g/m²'], ['Washing', 'up to 60 °C'], ['Certificate', 'OEKO-TEX Standard 100']]],
    chair: ['Office chair with lumbar support', 'Rada', 'home', 119, 0, '#5b5fd6', 0, '<rect x="40" y="22" width="40" height="36" rx="9" fill="A"/><rect x="36" y="62" width="48" height="10" rx="4" fill="' + D + '"/><rect x="58" y="72" width="4" height="16" fill="' + D + '"/><path d="M36 96l24-8 24 8M60 88v10" stroke="' + D + '" stroke-width="4" stroke-linecap="round" fill="none"/><circle cx="36" cy="99" r="3.5" fill="' + L + '"/><circle cx="84" cy="99" r="3.5" fill="' + L + '"/><circle cx="60" cy="101" r="3.5" fill="' + L + '"/>', ['Adjustable height, armrests and back tilt', 'Mesh back, stays cool', 'Holds up to 120 kg'], [['Seat height', '44–54 cm'], ['Back', 'Breathable mesh, lumbar support'], ['Load', 'up to 120 kg'], ['Assembly', '15 minutes, tools included'], ['Warranty', '2 years']]],
    phones: ['Wireless headphones, noise cancelling', 'Volt', 'tech', 79.9, 99.9, '#111418', 1, '<path d="M30 66V56a30 30 0 0 1 60 0v10" stroke="' + D + '" stroke-width="6" fill="none" stroke-linecap="round"/><rect x="22" y="62" width="17" height="32" rx="8" fill="A"/><rect x="81" y="62" width="17" height="32" rx="8" fill="A"/><rect x="26" y="70" width="4" height="16" rx="2" fill="#ffd60a"/><rect x="90" y="70" width="4" height="16" rx="2" fill="#ffd60a"/>', ['30 hours with noise cancelling on', 'Two devices at once: phone and laptop', 'Folds into the case in the box'], [['Battery life', '30 h (40 h without noise cancelling)'], ['Charging', 'USB-C, 10 min gives 4 h'], ['Bluetooth', '5.3, two devices'], ['Weight', '248 g'], ['Warranty', '2 years']]],
    watch: ['Sport watch with GPS', 'Volt', 'tech', 129, 0, '#e2572b', 1, '<rect x="46" y="12" width="28" height="96" rx="9" fill="' + D + '"/><rect x="38" y="38" width="44" height="46" rx="13" fill="A"/><rect x="44" y="44" width="32" height="34" rx="8" fill="#111418"/><path d="M50 66l6-8 5 6 4-10 5 12" stroke="#ffd60a" stroke-width="2.4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>', ['GPS, pulse and sleep tracking', 'Up to 10 days between charges', 'Swim-proof to 50 m'], [['Screen', '1.3″ AMOLED'], ['Battery life', 'up to 10 days, 20 h with GPS'], ['Water', '5 ATM'], ['Works with', 'iOS and Android'], ['Warranty', '2 years']]],
    speaker: ['Bluetooth speaker, waterproof', 'Volt', 'tech', 49.9, 0, '#12833d', 1, '<rect x="34" y="20" width="52" height="82" rx="13" fill="' + D + '"/><circle cx="60" cy="44" r="10" fill="' + L + '"/><circle cx="60" cy="76" r="17" fill="A"/><circle cx="60" cy="76" r="7" fill="' + D + '"/>', ['12 hours of music on one charge', 'Survives rain and a drop in the lake', 'Two of them pair into stereo'], [['Battery life', '12 h'], ['Power', '20 W'], ['Water', 'IP67: dust-tight, 30 min under 1 m of water'], ['Weight', '540 g'], ['Warranty', '2 years']]],
    pack: ['City backpack 22 l, laptop sleeve', 'Rada', 'sport', 44.9, 0, '#d4a800', 1, '<path d="M48 34v-6a12 12 0 0 1 24 0v6" stroke="' + D + '" stroke-width="5" fill="none"/><rect x="32" y="32" width="56" height="68" rx="16" fill="A"/><rect x="42" y="62" width="36" height="28" rx="7" fill="' + D + '" opacity=".85"/><path d="M42 48h36" stroke="' + D + '" stroke-width="3" stroke-linecap="round"/>', ['Padded sleeve for a 15.6″ laptop', 'Water-repellent fabric, hidden back pocket', 'Fits under a plane seat'], [['Volume', '22 l'], ['Laptop', 'up to 15.6″'], ['Size', '45 × 30 × 16 cm'], ['Weight', '0.7 kg'], ['Warranty', '2 years']]],
    shoes: ['Running shoes, road', 'Rada', 'sport', 69.9, 89.9, '#1f9bd4', 0, '<path d="M18 84h86v5a5 5 0 0 1-5 5H23a5 5 0 0 1-5-5z" fill="' + D + '"/><path d="M22 84V60l18-4 18 16 30 6c9 2 13 4 14 6z" fill="A"/><path d="M46 62l8 8M54 60l8 8" stroke="#fff" stroke-width="3" stroke-linecap="round"/><path d="M22 76h20" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".7"/>', ['Soft foam sole for daily kilometres', 'Breathable knit upper', 'Sizes 36–47, half sizes too'], [['Use', 'Road running, daily training'], ['Drop', '8 mm'], ['Weight', '255 g (size 42)'], ['Upper', 'Engineered knit'], ['Warranty', '2 years']]]
  }, IDS = Object.keys(P);
  var pic = function (id) { return '<svg viewBox="0 0 120 120" role="img" aria-label="' + P[id][0] + '">' + P[id][7].replace(/"A"/g, '"' + P[id][5] + '"') + '</svg>'; };
  var off = function (p) { return p[4] ? Math.round((1 - p[3] / p[4]) * 100) : 0; }, link = function (id) { return 'demo-store-product.html?id=' + id; };

  /* cart and saved products: kept in this browser */
  var mem = {}, get = function (k) { try { return JSON.parse(localStorage.getItem(k)) || {}; } catch (e) { return mem[k] || {}; } }, put = function (k, v) { mem[k] = v; try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} badges(k); };
  var badges = function (pop) { var c = get('koik-cart'), n = 0; Object.keys(c).forEach(function (k) { n += c[k]; }); var cc = $('#gCount'), fc = $('#gFav'); cc.textContent = n; fc.textContent = Object.keys(get('koik-fav')).length;
    var el = pop === 'koik-cart' ? cc : pop === 'koik-fav' ? fc : null; if (el) { el.classList.remove('is-pop'); void el.offsetWidth; el.classList.add('is-pop'); } };
  var tt, toast = function (t) { var el = $('#gToast'); el.textContent = t; el.classList.add('is-on'); clearTimeout(tt); tt = setTimeout(function () { el.classList.remove('is-on'); }, 2200); };
  var add = function (id, n) { var c = get('koik-cart'); c[id] = Math.min(9, (c[id] || 0) + (n || 1)); put('koik-cart', c); toast('Added to cart: ' + P[id][0]); };
  var fav = function (id) { var f = get('koik-fav'); if (f[id]) delete f[id]; else f[id] = 1; put('koik-fav', f); return !!f[id]; };
  badges();
  var HEART = '<svg class="ico-s" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.500 2-1.5-1.5-2.74-2-4.500-2A5.5 5.500 0 0 0 2 8.500c0 2.300 1.500 4.050 3 5.500l7 7Z"/></svg>';
  var card = function (id, i) { var p = P[id], o = off(p), f = get('koik-fav')[id];
    return '<article class="g-card" style="animation-delay:' + (i || 0) * 35 + 'ms">' + (o ? '<span class="g-tag">−' + o + '%</span>' : '') + '<button class="g-fav" type="button" data-fav="' + id + '" aria-pressed="' + !!f + '" aria-label="Save ' + p[0] + '">' + HEART + '</button><div class="g-pic">' + pic(id) + '</div><small>' + p[1] + '</small><h3><a href="' + link(id) + '">' + p[0] + '</a></h3><p class="g-pr"><b' + (o ? ' class="sale"' : '') + '>' + eur(p[3]) + '</b>' + (o ? '<s>' + eur(p[4]) + '</s>' : '') + '</p><p class="g-st' + (p[6] ? '' : ' late') + '">' + (p[6] ? 'In stock, pick up today' : 'Arrives in 3–5 days') + '</p><button class="g-add" type="button" data-add="' + id + '">Add to cart</button></article>'; };
  document.addEventListener('click', function (e) { var a = e.target.closest('[data-add]'), f = e.target.closest('[data-fav]'); if (a) add(a.dataset.add); if (f) { var on = fav(f.dataset.fav); f.setAttribute('aria-pressed', on); toast(on ? 'Saved for later' : 'Removed from saved'); } });

  /* header: departments panel, search suggestions */
  var all = $('.g-all'), mega = $('#gMega'), setMega = function (on) { mega.hidden = !on; all.setAttribute('aria-expanded', on); };
  all.addEventListener('click', function (e) { e.stopPropagation(); setMega(mega.hidden); }); document.addEventListener('click', function (e) { if (!e.target.closest('#gMega')) setMega(false); if (!e.target.closest('.g-srch')) sug.hidden = true; });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') { setMega(false); sug.hidden = true; } });
  var inp = $('#gQ'), sug = $('#gSug'); if (q.get('q')) inp.value = q.get('q');
  inp.addEventListener('input', function () { var w = inp.value.trim().toLowerCase(); if (w.length < 2) { sug.hidden = true; return; }
    var a = IDS.filter(function (id) { return (P[id][0] + ' ' + P[id][1] + ' ' + DEP[P[id][2]]).toLowerCase().indexOf(w) > -1; }).slice(0, 5);
    sug.innerHTML = a.length ? a.map(function (id) { return '<a href="' + link(id) + '"><span>' + P[id][0] + '</span><b>' + eur(P[id][3]) + '</b></a>'; }).join('') : '<p>Nothing by that name in this example. Try “kettle” or “lamp”.</p>'; sug.hidden = false; });
  var pad = function () { document.body.style.paddingTop = ($('.g-hd').offsetHeight - (mega.hidden ? 0 : mega.offsetHeight)) + 'px'; }; pad(); addEventListener('resize', pad); addEventListener('load', pad);

  /* home: campaigns, countdown, shelves */
  var sl = $('#gSl');
  if (sl) {
    var S = $$('.g-slide', sl), dots = $$('#gDots button'), cur = 0, hold = false, go = function (i) { cur = (i + S.length) % S.length; S.forEach(function (s, k) { s.classList.toggle('is-on', k === cur); }); dots.forEach(function (d, k) { d.classList.toggle('is-on', k === cur); }); };
    dots.forEach(function (d, i) { d.addEventListener('click', function () { go(i); }); }); sl.addEventListener('pointerenter', function () { hold = true; }); sl.addEventListener('pointerleave', function () { hold = false; });
    setInterval(function () { if (!hold && !document.hidden) go(cur + 1); }, 5200);
    var cd = $('#gCd'), two = function (n) { return (n < 10 ? '0' : '') + n; }, tick = function () { var now = new Date(), end = new Date(now); end.setHours(24, 0, 0, 0); var s = Math.floor((end - now) / 1000); cd.textContent = two(Math.floor(s / 3600)) + ':' + two(Math.floor(s % 3600 / 60)) + ':' + two(s % 60); };
    tick(); setInterval(tick, 1000);
    $('#gDeals').innerHTML = ['vacuum', 'kettle', 'phones', 'shoes'].map(card).join(''); $('#gTop').innerHTML = ['coffee', 'lamp', 'pack', 'speaker', 'watch', 'towels', 'pan', 'chair'].map(card).join('');
  }

  /* category */
  var list = $('#gList');
  if (list) {
    var F = { c: DEP[q.get('c')] ? q.get('c') : '', max: 200, brand: {}, sale: q.get('sale') === '1', stock: false, fav: q.get('fav') === '1', w: (q.get('q') || '').trim().toLowerCase() }, sort = '';
    var brands = IDS.map(function (id) { return P[id][1]; }).filter(function (b, i, a) { return a.indexOf(b) === i; }).sort();
    $('#fDep').innerHTML = '<label><input type="radio" name="dep" value=""> All</label>' + Object.keys(DEP).map(function (k) { return '<label><input type="radio" name="dep" value="' + k + '"> ' + DEP[k] + '<small>' + IDS.filter(function (id) { return P[id][2] === k; }).length + '</small></label>'; }).join('');
    $('#fBrand').innerHTML = brands.map(function (b) { return '<label><input type="checkbox" value="' + b + '"> ' + b + '</label>'; }).join('');
    var draw = function () { var favs = get('koik-fav'), bs = Object.keys(F.brand).filter(function (b) { return F.brand[b]; });
      var a = IDS.filter(function (id) { var p = P[id]; return (!F.c || p[2] === F.c) && p[3] <= F.max && (!bs.length || bs.indexOf(p[1]) > -1) && (!F.sale || p[4]) && (!F.stock || p[6]) && (!F.fav || favs[id]) && (!F.w || (p[0] + ' ' + p[1]).toLowerCase().indexOf(F.w) > -1); });
      if (sort) a.sort(function (x, y) { return sort === 'up' ? P[x][3] - P[y][3] : sort === 'down' ? P[y][3] - P[x][3] : off(P[y]) - off(P[x]); });
      list.innerHTML = a.map(card).join(''); $('#gNone').hidden = a.length > 0; $('#gCnt').textContent = a.length + (a.length === 1 ? ' product' : ' products') + (F.w ? ' for “' + F.w + '”' : '');
      var t = F.fav ? 'Saved products' : F.sale ? 'Black Week offers' : F.c ? DEP[F.c] : 'All products'; $('#gTitle').textContent = t; $('#gCrumb').textContent = t; document.title = t + ' — KÕIK. Example shop by Pilk';
      $$('#fDep input').forEach(function (r) { r.checked = r.value === F.c; }); $('#fSale').checked = F.sale; $('#fStock').checked = F.stock; $('#fFav').checked = F.fav; $('#fMaxO').textContent = '€' + F.max; };
    $('#gFilt').addEventListener('input', function (e) { var t = e.target; if (t.name === 'dep') F.c = t.value; else if (t.id === 'fMax') F.max = +t.value; else if (t.id === 'fSale') F.sale = t.checked; else if (t.id === 'fStock') F.stock = t.checked; else if (t.id === 'fFav') F.fav = t.checked; else F.brand[t.value] = t.checked; draw(); });
    var reset = function () { F = { c: '', max: 200, brand: {}, sale: false, stock: false, fav: false, w: '' }; $('#fMax').value = 200; $$('#fBrand input').forEach(function (i) { i.checked = false; }); inp.value = ''; draw(); };
    $('#fReset').addEventListener('click', reset); $('#gNoneR').addEventListener('click', reset); $('#gSort').addEventListener('change', function () { sort = this.value; draw(); });
    $$('.g-view button').forEach(function (b) { b.addEventListener('click', function () { $$('.g-view button').forEach(function (x) { x.setAttribute('aria-pressed', x === b); }); list.classList.toggle('is-list', b.dataset.v === 'list'); }); });
    draw();
  }

  /* product */
  var img = $('#pImg');
  if (img) {
    var id = P[q.get('id')] ? q.get('id') : 'kettle', p = P[id], o = off(p), n = 1, d = function (plus) { var t = new Date(); t.setDate(t.getDate() + plus); if (t.getDay() === 0) t.setDate(t.getDate() + 1); return t.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' }); };
    document.title = p[0] + ' — KÕIK. Example shop by Pilk'; img.innerHTML = pic(id); $('#pBrand').textContent = p[1]; $('#pName').textContent = p[0]; $('#pCr').textContent = p[0]; $('#pCode').textContent = 'Product code ' + (100000 + IDS.indexOf(id) * 7919);
    $('#pCatL').textContent = DEP[p[2]]; $('#pCatL').href = 'demo-store-cat.html?c=' + p[2]; $('#pPts').innerHTML = p[8].map(function (t) { return '<li>' + t + '</li>'; }).join('');
    $('#pPrice').textContent = eur(p[3]); if (o) { $('#pPrice').className = 'sale'; $('#pOld').textContent = eur(p[4]); $('#pOff').textContent = '−' + o + '%'; } else $('#pOff').hidden = true;
    $('#pInst').textContent = p[3] >= 100 ? 'or 3 × ' + eur(p[3] / 3) + ' with no interest' : 'Price includes VAT';
    $('#pPick').textContent = p[6] ? 'Tallinn Ülemiste and Tartu Lõunakeskus, ready in 2 hours' : 'Not in stores now; arrives ' + d(4); $('#pPm').textContent = 'Arrives ' + d(p[6] ? 2 : 5); $('#pCo').textContent = 'Arrives ' + d(p[6] ? 2 : 5) + ', you pick the evening';
    $('#pPmP').textContent = p[3] >= 49 ? 'free' : '€2.99'; $('#pCoP').textContent = p[3] >= 99 ? 'free' : '€5.99';
    $('#pMinus').addEventListener('click', function () { n = Math.max(1, n - 1); $('#pQty').textContent = n; }); $('#pPlus').addEventListener('click', function () { n = Math.min(9, n + 1); $('#pQty').textContent = n; });
    $('#pAdd').addEventListener('click', function () { add(id, n); }); var fb = $('#pFav'), setF = function (on) { fb.setAttribute('aria-pressed', on); $('span', fb).textContent = on ? 'Saved' : 'Save for later'; }; setF(!!get('koik-fav')[id]); fb.addEventListener('click', function () { setF(fav(id)); });
    $('#pSpec').innerHTML = '<tbody>' + p[9].map(function (r) { return '<tr><th>' + r[0] + '</th><td>' + r[1] + '</td></tr>'; }).join('') + '</tbody>';
    $('#pMore').innerHTML = IDS.filter(function (x) { return x !== id && P[x][2] === p[2]; }).concat(IDS.filter(function (x) { return P[x][2] !== p[2]; })).slice(0, 4).map(card).join('');
  }

  /* cart */
  var lines = $('#cLines');
  if (lines) {
    var promo = 0, cart = function () { var c = get('koik-cart'), ids = Object.keys(c).filter(function (k) { return P[k] && c[k] > 0; }), sub = 0;
      lines.innerHTML = ids.map(function (id) { var p = P[id]; sub += p[3] * c[id]; return '<li><div class="g-pic">' + pic(id) + '</div><div><a href="' + link(id) + '">' + p[0] + '</a><small>' + p[1] + ' · ' + eur(p[3]) + '</small><button class="g-rm" type="button" data-rm="' + id + '">Remove</button></div><div class="g-qty"><button type="button" data-q="-1" data-id="' + id + '" aria-label="One less">−</button><output>' + c[id] + '</output><button type="button" data-q="1" data-id="' + id + '" aria-label="One more">+</button></div><em>' + eur(p[3] * c[id]) + '</em></li>'; }).join('');
      $('#cEmpty').hidden = ids.length > 0; $('#cTot').hidden = !ids.length; var cut = sub * promo, base = +$('input[name=del]:checked').value, del = (base === 2.99 && sub >= 49) || (base === 5.99 && sub >= 99) ? 0 : base;
      $('#cPm').textContent = sub >= 49 ? 'free' : '€2.99'; $('#cCo').textContent = sub >= 99 ? 'free' : '€5.99';
      $('#cSub').textContent = eur(sub); $('#cOffR').hidden = !promo; $('#cOff').textContent = '−' + eur(cut); $('#cDel').textContent = del ? eur(del) : 'free'; $('#cSum').textContent = eur(sub - cut + del); };
    lines.addEventListener('click', function (e) { var t = e.target, c = get('koik-cart'); if (t.dataset.rm) { delete c[t.dataset.rm]; put('koik-cart', c); cart(); } else if (t.dataset.q) { c[t.dataset.id] = Math.max(1, Math.min(9, c[t.dataset.id] + +t.dataset.q)); put('koik-cart', c); cart(); } });
    $$('input[name=del]').forEach(function (r) { r.addEventListener('change', cart); });
    $('#cPromo').addEventListener('submit', function (e) { e.preventDefault(); var ok = this.code.value.trim().toUpperCase() === 'TERE10', m = $('#cPromoM'); promo = ok ? .1 : 0; m.textContent = ok ? 'TERE10 applied: −10% on products.' : 'That code is not valid. The example one is TERE10.'; m.className = ok ? 'ok' : 'no'; cart(); });
    $('#cGo').addEventListener('click', function () { $('#cMsg').hidden = false; }); cart();
  }

  /* account: a made-up one */
  var af = $('#aForm');
  if (af) {
    var into = function (mail) { $('#aOut').hidden = true; $('#aIn').hidden = false; $('#aName').textContent = mail.split('@')[0].replace(/[._-].*/, ''); $('#aFav').textContent = Object.keys(get('koik-fav')).length; };
    var who = null; try { who = sessionStorage.getItem('koik-who'); } catch (e) {} if (who) into(who);
    af.addEventListener('submit', function (e) { e.preventDefault(); var bad = null; $$('input', af).forEach(function (i) { var ok = i.value.trim() !== '' && (i.type !== 'email' || /.+@.+\..+/.test(i.value)); i.classList.toggle('bad', !ok); if (!ok && !bad) bad = i; }); if (bad) { bad.focus(); return; }
      var m = af.email.value.trim(); try { sessionStorage.setItem('koik-who', m); } catch (e2) {} into(m); });
    $('#aBye').addEventListener('click', function () { try { sessionStorage.removeItem('koik-who'); } catch (e) {} $('#aIn').hidden = true; $('#aOut').hidden = false; });
  }
})();
