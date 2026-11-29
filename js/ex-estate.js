/* Kalda 12 — example site for new homes: data for twelve homes and the behaviour of every page */
(function () {
  var $ = function (s, r) { return (r || document).querySelector(s); }, $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
  var eur = function (n) { return '€' + String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ','); };
  var clamp = function (v) { return Math.min(1, Math.max(0, v)); }, q = new URLSearchParams(location.search), L = 'ABCD';
  var ST = { f: 'Free', r: 'Reserved', s: 'Sold' }, WORD = { 2: 'Two', 3: 'Three', 4: 'Four' };
  var TY = {
    A: { rooms: 3, area: 74.2, w: 11.6, d: 6.4, side: 'west', bal: [8.1, 8.1, 14], lead: 'The corner home towards the sea. The living room and the balcony get the evening sun.',
      plan: [[0, 0, 300, 210, 'Living + kitchen', 31.4], [300, 0, 240, 160, 'Bedroom', 15.8], [300, 160, 240, 160, 'Bedroom', 12.6], [0, 210, 130, 110, 'Bath', 5.2], [130, 210, 170, 110, 'Hall', 9.2]] },
    B: { rooms: 2, area: 52.6, w: 9.4, d: 5.6, side: 'east', bal: [6.4, 6.4, 10.2], lead: 'Morning sun in the bedroom, on the quiet side of the house, towards the pines.',
      plan: [[0, 0, 320, 200, 'Living + kitchen', 26.8], [320, 0, 220, 200, 'Bedroom', 14.2], [0, 200, 150, 120, 'Bath', 4.6], [150, 200, 390, 120, 'Hall', 7]] },
    C: { rooms: 2, area: 49.8, w: 8.9, d: 5.6, side: 'south', bal: [5.2, 5.2, 5.2], lead: 'The compact one. South light all day and nothing wasted on corridors.',
      plan: [[0, 0, 300, 210, 'Living + kitchen', 25.4], [300, 0, 240, 210, 'Bedroom', 13.6], [300, 210, 240, 110, 'Bath', 4.4], [0, 210, 300, 110, 'Hall', 6.4]] },
    D: { rooms: 4, area: 96.4, w: 13.4, d: 7.2, side: 'south-east', bal: [12, 12, 22], lead: 'The largest plan: three bedrooms, a bathroom and a separate WC, and a balcony along the living room.',
      plan: [[0, 0, 260, 200, 'Living + kitchen', 36.2], [260, 0, 150, 200, 'Bedroom', 16.4], [410, 0, 130, 200, 'Bedroom', 12.8], [380, 200, 160, 120, 'Bedroom', 11.6], [0, 200, 120, 120, 'Bath', 6.2], [120, 200, 80, 120, 'WC', 2.4], [200, 200, 180, 120, 'Hall', 10.8]] }
  };
  var PR = [[259000, 194000, 189000, 372000], [265000, 199000, 194000, 381000], [279000, 209000, 203000, 398000]], SS = ['frff', 'sffr', 'ffsf'], H = [];
  PR.forEach(function (row, f) { row.forEach(function (p, i) { var t = TY[L[i]];
    H.push({ id: (f + 2) + L[i], fl: f + 2, t: L[i], rooms: t.rooms, area: t.area, bal: t.bal[f].toFixed(1) + ' m², ' + t.side, price: p, st: SS[f][i] }); }); });
  var byId = function (id) { return H.filter(function (h) { return h.id === id; })[0]; };
  var m2 = function (n) { return n.toFixed(1) + ' m²'; };

  /* the plan of one home type, drawn from its rooms */
  function plan(t, mini) {
    var T = TY[t], W = 540, Hh = Math.round(540 * T.d / T.w), sy = Hh / 320, pad = mini ? 16 : 66, s = '';
    s += '<rect class="ow" width="' + W + '" height="' + Hh + '"/>';
    T.plan.forEach(function (r, i) { var y = r[1] * sy, h = r[3] * sy, cx = r[0] + r[2] / 2, cy = y + h / 2;
      s += '<rect class="rm" pathLength="1" style="--i:' + i + '" x="' + r[0] + '" y="' + y.toFixed(1) + '" width="' + r[2] + '" height="' + h.toFixed(1) + '"/>';
      if (!mini) s += '<text style="--i:' + i + '" x="' + cx + '" y="' + (cy - 3).toFixed(1) + '">' + r[4] + '</text><text class="a" style="--i:' + i + '" x="' + cx + '" y="' + (cy + 16).toFixed(1) + '">' + r[5].toFixed(1) + ' m²</text>'; });
    var b = { west: [-30, Hh * .12, 30, Hh * .46], east: [W, Hh * .12, 30, Hh * .5], south: [W * .08, Hh, W * .4, 30], 'south-east': [W * .04, Hh, W * .4, 30] }[T.side];
    s += '<rect class="bal" x="' + b[0] + '" y="' + b[1].toFixed(1) + '" width="' + b[2] + '" height="' + b[3].toFixed(1) + '"/>';
    if (!mini) s += '<path class="dm" d="M0 -36H' + W + 'M0 -43V-29M' + W + ' -43V-29M' + (W + 40) + ' 0V' + Hh + 'M' + (W + 33) + ' 0H' + (W + 47) + 'M' + (W + 33) + ' ' + Hh + 'H' + (W + 47) + '"/>' +
      '<text class="d" x="' + W / 2 + '" y="-46">' + T.w.toFixed(1) + ' m</text><text class="d" transform="translate(' + (W + 58) + ' ' + Hh / 2 + ') rotate(90)">' + T.d.toFixed(1) + ' m</text>';
    return { box: (-pad) + ' ' + (-pad) + ' ' + (W + pad * 2) + ' ' + (Hh + pad * 2), html: s };
  }

  /* rail: current page, phone menu */
  var rail = $('.k-rail'), file = location.pathname.split('/').pop() || 'demo-estate.html';
  if (file === 'demo-estate-home.html') file = 'demo-estate-homes.html';
  $$('.k-rail nav a').forEach(function (a) { if (a.getAttribute('href') === file) a.setAttribute('aria-current', 'page'); });
  var mb = $('.k-menu');
  if (mb) { var setM = function (on) { rail.classList.toggle('is-open', on); mb.setAttribute('aria-expanded', on); mb.textContent = on ? 'Close' : 'Menu'; document.body.style.overflow = on ? 'hidden' : ''; };
    mb.addEventListener('click', function () { setM(!rail.classList.contains('is-open')); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setM(false); }); }

  /* home page: the elevation is drawn, then built, then lit */
  var stage = $('.k-stage');
  if (stage) {
    var hero = $('.k-hero'), win = '', lit = '', n = 0, t0 = performance.now(), intro = 0, steps = $$('.k-steps li');
    [344, 272, 200].forEach(function (y) { [214, 294, 374, 582, 662, 742].forEach(function (x) { var r = '<rect x="' + x + '" y="' + y + '" width="44" height="38"'; win += r + ' fill="#bcd2e2"/>'; if (n++ % 3 !== 1) lit += r + '/>'; }); });
    win += '<rect x="214" y="128" width="44" height="38" fill="#bcd2e2"/><rect x="742" y="128" width="44" height="38" fill="#bcd2e2"/><rect x="470" y="128" width="60" height="38" fill="#bcd2e2"/>'; lit += '<rect x="470" y="128" width="60" height="38"/>';
    $('#kWin').innerHTML = win; $('#kLit').innerHTML = lit;
    var soft = window.Motion && Motion.soft;
    var paint = function () {
      var r = hero.getBoundingClientRect(), p = clamp(-r.top / Math.max(1, r.height - innerHeight));
      var d = Math.max(soft ? 1 : intro * .6, clamp(p * 2.8)), f = clamp((p - .34) / .3), ni = clamp((p - .72) / .2);
      stage.style.setProperty('--d', d.toFixed(3)); stage.style.setProperty('--f', f.toFixed(3)); stage.style.setProperty('--n', ni.toFixed(3));
      stage.classList.toggle('is-night', ni > .45); var on = ni > .5 ? 2 : f > .5 ? 1 : 0; steps.forEach(function (li, i) { li.classList.toggle('is-on', i === on); });
    };
    var tick = function (now) { intro = clamp((now - t0 - 250) / 2200); intro = 1 - Math.pow(1 - intro, 3); paint(); if (intro < 1) requestAnimationFrame(tick); };
    requestAnimationFrame(tick); addEventListener('scroll', paint, { passive: true }); addEventListener('resize', paint);
    $$('.k-lv li').forEach(function (li) { var g = $$('.k-cutw .lv')[+li.dataset.l], set = function (on) { return function () { g.classList.toggle('is-on', on); }; };
      li.addEventListener('pointerenter', set(true)); li.addEventListener('pointerleave', set(false)); li.addEventListener('focusin', set(true)); li.addEventListener('focusout', set(false)); });
  }

  /* home page: pick a floor, then a home */
  var map = $('#kMap');
  if (map) {
    var fl = 0, un = 0, rects = $$('.un', map), info = $('.k-info');
    var pick = function (i) { un = i; var h = H[fl * 4 + i];
      rects.forEach(function (r, k) { var s = H[fl * 4 + k].st; r.classList.toggle('res', s === 'r'); r.classList.toggle('sold', s === 's'); r.classList.toggle('is-on', k === i); });
      $('#kFl').textContent = 'Floor ' + h.fl + ' · Home ' + h.t; $('#kName').textContent = h.rooms + ' rooms, ' + m2(h.area);
      $('#kArea').textContent = m2(h.area); $('#kBal').textContent = h.bal; $('#kPrice').textContent = eur(h.price); $('#kSt').textContent = ST[h.st];
      $('#kOpen').href = 'demo-estate-home.html?id=' + h.id; info.classList.remove('is-swap'); void info.offsetWidth; info.classList.add('is-swap'); };
    rects.forEach(function (r, i) { r.addEventListener('click', function () { pick(i); }); r.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pick(i); } }); });
    $$('.k-floors button').forEach(function (b) { b.addEventListener('click', function () { $$('.k-floors button').forEach(function (x) { x.setAttribute('aria-selected', x === b); }); fl = +b.dataset.f; pick(un); }); });
    pick(0);
  }

  /* all homes: filters, sorting, the list */
  var list = $('#kList');
  if (list) {
    var S = { rooms: '', floor: /^[234]$/.test(q.get('floor') || '') ? q.get('floor') : '', max: 400, only: false, sort: 'id' };
    $('#kFree').textContent = H.filter(function (h) { return h.st === 'f'; }).length;
    var draw = function () {
      var a = H.filter(function (h) { return (!S.rooms || h.rooms === +S.rooms) && (!S.floor || h.fl === +S.floor) && h.price <= S.max * 1000 && (!S.only || h.st === 'f'); });
      a.sort(function (x, y) { return S.sort === 'up' ? x.price - y.price : S.sort === 'down' ? y.price - x.price : S.sort === 'area' ? y.area - x.area : 0; });
      list.innerHTML = a.map(function (h, i) { var p = plan(h.t, true);
        return '<a class="k-row' + (h.st === 's' ? ' sold' : '') + '" style="animation-delay:' + i * 35 + 'ms" href="demo-estate-home.html?id=' + h.id + '"><svg class="k-plan mini" viewBox="' + p.box + '" aria-hidden="true">' + p.html + '</svg><b>' + h.id + '</b><span>' + h.rooms + ' rooms</span><span><em class="k-mr">' + h.rooms + ' rooms · </em>' + m2(h.area) + '</span><span>' + h.bal + '</span><span class="pr">' + eur(h.price) + '</span><span class="k-stt ' + h.st + '">' + ST[h.st] + '</span><span class="ico-s" aria-hidden="true">→</span></a>'; }).join('');
      $('#kCount').textContent = a.length + (a.length === 1 ? ' home' : ' homes') + ' of 12'; $('#kEmpty').hidden = a.length > 0;
      $('#kMaxO').textContent = S.max >= 400 ? 'any price' : eur(S.max * 1000);
      $$('.k-seg[data-k]').forEach(function (g) { $$('button', g).forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.v === S[g.dataset.k]); }); });
    };
    $$('.k-seg[data-k] button').forEach(function (b) { b.addEventListener('click', function () { S[b.parentNode.dataset.k] = b.dataset.v; draw(); }); });
    $('#kMax').addEventListener('input', function () { S.max = +this.value; draw(); }); $('#kOnly').addEventListener('change', function () { S.only = this.checked; draw(); });
    $('#kSort').addEventListener('change', function () { S.sort = this.value; draw(); });
    $('#kReset').addEventListener('click', function () { S = { rooms: '', floor: '', max: 400, only: false, sort: S.sort }; $('#kMax').value = 400; $('#kOnly').checked = false; draw(); });
    draw();
  }

  /* one home: plan, rooms, price, monthly payment */
  var hp = $('#hPlan');
  if (hp) {
    var h = byId((q.get('id') || '').toUpperCase()) || H[0], T = TY[h.t], p = plan(h.t), ix = H.indexOf(h);
    document.title = 'Home ' + h.id + ' — Kalda 12. Example site by Pilk';
    hp.setAttribute('viewBox', p.box); hp.innerHTML = p.html;
    $('#hK').textContent = 'Floor ' + h.fl + ' · Home ' + h.id; $('#hT').textContent = WORD[h.rooms] + ' rooms, ' + m2(h.area); $('#hLead').textContent = T.lead;
    $('#hRooms').innerHTML = T.plan.map(function (r) { return '<li><span>' + r[4] + '</span><b>' + r[5].toFixed(1) + ' m²</b></li>'; }).join('') + '<li><span>Balcony, not counted in the area</span><b>' + h.bal.split(',')[0] + '</b></li>';
    var st = $('#hSt'); st.textContent = ST[h.st]; st.className = 'k-st ' + h.st;
    $('#hPrice').textContent = eur(h.price); $('#hPer').textContent = eur(h.price / h.area) + ' per m²';
    $('#hArea').textContent = m2(h.area); $('#hRm').textContent = h.rooms; $('#hFl').textContent = h.fl + ' of 5'; $('#hBal').textContent = h.bal;
    $('#hBook').href = 'demo-estate-viewing.html?home=' + h.id; if (h.st === 's') { $('#hBook').hidden = true; $('#hBook').style.display = 'none'; $('#hGone').hidden = false; }
    var pv = H[(ix + 11) % 12], nx = H[(ix + 1) % 12];
    $('#hPrev').href = 'demo-estate-home.html?id=' + pv.id; $('#hPrev span').textContent = 'Home ' + pv.id; $('#hNext').href = 'demo-estate-home.html?id=' + nx.id; $('#hNext span').textContent = 'Home ' + nx.id;
    var calc = function () { var dn = +$('#cDown').value, y = +$('#cYrs').value, rt = +$('#cRate').value, loan = h.price * (1 - dn / 100), r = rt / 1200, k = y * 12, m = loan * r / (1 - Math.pow(1 + r, -k));
      $('#cDownO').textContent = dn + '% · ' + eur(h.price * dn / 100); $('#cYrsO').textContent = y + ' years'; $('#cRateO').textContent = rt.toFixed(1) + '%';
      $('#cMonth').textContent = eur(m); $('#cLoan').textContent = 'Loan ' + eur(loan) + ' · interest over ' + y + ' years ' + eur(m * k - loan); };
    ['#cDown', '#cYrs', '#cRate'].forEach(function (s) { $(s).addEventListener('input', calc); }); calc();
  }

  /* area: minutes by the way you travel, list and map light each other up */
  var poi = $('#kPoi');
  if (poi) {
    var items = $$('li', poi), routes = $$('.k-amap .rt path'), dots = $$('.k-amap .poi g'), mode = 'walk';
    var mins = function (d) { return mode === 'walk' ? Math.ceil(d / 80) : mode === 'bike' ? Math.ceil(d / 250) : Math.max(2, Math.ceil(d / 500)); };
    items.forEach(function (li) { li.appendChild(document.createElement('em')); });
    var fill = function () { items.forEach(function (li) { var d = +li.dataset.d; $('em', li).textContent = (d >= 1000 ? (d / 1000) + ' km' : d + ' m') + ' · ' + mins(d) + ' min'; }); };
    var hi = function (i, on) { items[i].classList.toggle('is-on', on); routes[i].classList.toggle('is-on', on); dots[i].classList.toggle('is-on', on); };
    items.concat(dots).forEach(function (el, k) { var i = k % 8; el.addEventListener('pointerenter', function () { hi(i, true); }); el.addEventListener('pointerleave', function () { hi(i, false); }); });
    $$('.k-mode button').forEach(function (b) { b.addEventListener('click', function () { $$('.k-mode button').forEach(function (x) { x.setAttribute('aria-pressed', x === b); }); mode = b.dataset.m; fill(); }); });
    fill();
  }

  /* viewing: the home you came from is already chosen */
  var vh = $('#vHome');
  if (vh) { vh.innerHTML += H.filter(function (h) { return h.st !== 's'; }).map(function (h) { return '<option value="' + h.id + '">' + h.id + ' · ' + h.rooms + ' rooms, ' + m2(h.area) + ' · ' + eur(h.price) + '</option>'; }).join('');
    var want = (q.get('home') || '').toUpperCase(); if (byId(want)) vh.value = want; }
})();
