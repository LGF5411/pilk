/* Example sites: the behaviour each idea needs. Every block runs only on the page that has its elements. */
(function () {
  var $ = function (s) { return document.querySelector(s); }, $$ = function (s) { return [].slice.call(document.querySelectorAll(s)); };
  function eur(n) { return '€' + String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ','); }
  function swap(el) { if (!el) return; el.classList.remove('is-swap'); void el.offsetWidth; el.classList.add('is-swap'); }
  function tabs(btns, attr, on) { btns.forEach(function (b) { b.addEventListener('click', function () { btns.forEach(function (x) { x.setAttribute(attr, x === b); }); on(b); }); }); }

  /* every example form: check what is required, then say plainly that nothing was sent */
  $$('form.df').forEach(function (f) {
    f.addEventListener('submit', function (e) {
      e.preventDefault(); var bad = null;
      [].forEach.call(f.querySelectorAll('[required]'), function (el) { var ok = el.value.trim() !== ''; el.classList.toggle('bad', !ok); if (!ok && !bad) bad = el; });
      if (bad) { bad.focus(); return; }
      var p = document.createElement('p'); p.className = 'df-ok'; p.setAttribute('role', 'status'); p.tabIndex = -1;
      p.textContent = 'Thank you. This is an example site, so nothing was sent — on a real one, this goes straight to the owner’s inbox.';
      f.replaceWith(p); p.focus();
    });
    f.addEventListener('input', function (e) { e.target.classList && e.target.classList.remove('bad'); });
  });

  /* salon: the visit adds itself up, then a time */
  var boxes = $$('.sl-groups input');
  if (boxes.length) {
    var slot = null, upd = function () {
      var p = 0, m = 0, li = '';
      boxes.forEach(function (b) { if (b.checked) { p += +b.dataset.p; m += +b.dataset.m; li += '<li><span>' + b.parentNode.querySelector('b').textContent + '</span><span>' + eur(b.dataset.p) + '</span></li>'; } });
      $('#slList').innerHTML = li; $('#slEmpty').hidden = !!li;
      $('#slTime').textContent = m >= 60 ? Math.floor(m / 60) + ' h' + (m % 60 ? ' ' + m % 60 + ' min' : '') : m + ' min'; $('#slTotal').textContent = eur(p);
      return p;
    };
    boxes.forEach(function (b) { b.addEventListener('change', upd); }); boxes[0].checked = boxes[3].checked = true; upd();
    var sb = $$('#slSlots button'); sb.forEach(function (b) { b.setAttribute('aria-pressed', 'false'); });
    tabs(sb, 'aria-pressed', function (b) { slot = b.textContent; });
    $('#slBook').addEventListener('click', function () {
      var msg = $('#slMsg'), p = upd();
      msg.classList.toggle('is-ok', !!(p && slot));
      msg.textContent = !p ? 'Tick at least one service first.' : !slot ? 'Pick a time above.' : 'Booked for ' + slot + ', ' + $('#slTime').textContent + ', ' + eur(p) + '. On a real site this lands in the salon’s calendar.';
    });
  }

  /* bike workshop: symptom -> fix */
  var FIX = [['Worn or glazed brake pads', 'We clean the rims or discs, replace the pads and set the levers so both brakes bite evenly.', '€18', '30 min', 'pads from €8'],
    ['A stretched cable or a bent hanger', 'We straighten the hanger, set the cable tension and index every gear on the stand.', '€15', '25 min', 'cable €6 if needed'],
    ['Something is still in the tyre', 'We find the thorn or glass, check the rim tape and fit a new tube, not a patch.', '€12', '15 min', 'tube €7'],
    ['A dry or worn chain', 'We measure the wear. A good chain is cleaned and oiled; a stretched one is replaced before it eats the cassette.', '€10', '20 min', 'chain from €16'],
    ['Soft tyres and dry bearings', 'Pressure first: it fixes half of these. Then hubs, bottom bracket and brakes that rub.', '€25', '45 min', 'usually none']];
  var sy = $$('.bk-sym button');
  if (sy.length) tabs(sy, 'aria-selected', function (b) {
    var f = FIX[+b.dataset.s]; $('#bkFix').textContent = f[0]; $('#bkDo').textContent = f[1]; $('#bkP').textContent = f[2]; $('#bkT').textContent = f[3]; $('#bkPa').textContent = f[4]; swap($('.bk-ans'));
  });

  /* concert: countdown, the day's line-up, tickets */
  var cd = $('#cnDays');
  if (cd) {
    var n = new Date(), d = new Date(n.getFullYear(), 5, 12); if (d < n) d.setFullYear(d.getFullYear() + 1);
    var left = Math.ceil((d - n) / 864e5), k = 0, tick = function () { k = Math.min(left, k + Math.ceil(left / 40)); cd.textContent = k; if (k < left) requestAnimationFrame(tick); }; tick();
    var DAYS = [[['17:00', 'Kajakas', 'folk, opening the small stage'], ['19:00', 'Soolane', 'indie pop'], ['21:30', 'Tuulepesa', 'headliner, main stage']],
      [['15:00', 'Laste hommik', 'songs for children'], ['18:00', 'Rand & Co', 'jazz quartet'], ['20:00', 'Meri Kutsub', 'electronic'], ['22:00', 'Põhjatäht', 'headliner, main stage']],
      [['14:00', 'Koorilaul', 'two choirs, one pier'], ['17:00', 'Vaikne Vesi', 'acoustic'], ['19:30', 'Lõpukontsert', 'everyone, together']]];
    var dt = $$('.cn-tabs button'), show = function (i) {
      $('#cnList').innerHTML = DAYS[i].map(function (r, j) { return '<li style="animation-delay:' + j * 70 + 'ms"><time>' + r[0] + '</time><b>' + r[1] + '</b><span>' + r[2] + '</span></li>'; }).join('');
    };
    tabs(dt, 'aria-selected', function (b) { show(+b.dataset.d); }); show(0);
    var rows = $$('#cnTix li'), sum = function () { var s = 0, c = 0; rows.forEach(function (r) { var q = +r.querySelector('output').textContent; s += q * r.dataset.p; c += q; }); $('#cnTot').textContent = eur(s); return c; };
    rows.forEach(function (r) { var o = r.querySelector('output'), bs = r.querySelectorAll('button'); bs[0].addEventListener('click', function () { o.textContent = Math.max(0, +o.textContent - 1); sum(); }); bs[1].addEventListener('click', function () { o.textContent = Math.min(9, +o.textContent + 1); sum(); }); });
    sum(); $('#cnBuy').addEventListener('click', function () { $('#cnMsg').textContent = sum() ? 'On a real site, payment opens here. This one is an example, so nothing is charged.' : 'Add at least one ticket.'; });
  }

  /* spa: menu overlay, nights and extras -> one bill, rooms */
  var sn = $('#spN');
  if (sn) {
    var mb = $('#spMenu'), nav = $('#spNav'), setNav = function (o) { nav.hidden = !o; mb.setAttribute('aria-expanded', o); mb.textContent = o ? 'Close' : 'Menu'; document.body.style.overflow = o ? 'hidden' : ''; if (o) nav.querySelector('a').focus(); };
    mb.addEventListener('click', function () { setNav(nav.hidden); }); nav.addEventListener('click', function (e) { if (e.target.closest('a')) setNav(false); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !nav.hidden) { setNav(false); mb.focus(); } });
    mb.style.position = 'relative'; mb.style.zIndex = 60;
    var nights = 2, bill = function () { $('#spT').textContent = eur(nights * 139 - (nights > 1 ? 29 * (nights - 1) : 0) + ($('#spMas').checked ? 60 : 0) + ($('#spDin').checked ? 48 : 0)); sn.textContent = nights; };
    $('#spMinus').addEventListener('click', function () { nights = Math.max(1, nights - 1); bill(); }); $('#spPlus').addEventListener('click', function () { nights = Math.min(5, nights + 1); bill(); });
    $('#spMas').addEventListener('change', bill); $('#spDin').addEventListener('change', bill); bill();
    var R = [['Pine', 'Forest side, quiet, the smallest and the warmest.', '24 m²', 'Double bed', 'Morning light', 119], ['Dune', 'Sea side, with a balcony where the wind decides what you hear.', '28 m²', 'Double bed', 'Sea and sunset', 139], ['Loft', 'Top floor, a bath by the window, room to do nothing at all.', '40 m²', 'King bed and a sofa', 'Pines and sea', 189]];
    tabs($$('.sp-rtabs button'), 'aria-selected', function (b) { var r = R[+b.dataset.r]; $('#spRn').textContent = r[0]; $('#spRd').textContent = r[1]; $('#spRs').textContent = r[2]; $('#spRb').textContent = r[3]; $('#spRv').textContent = r[4]; $('#spRp').textContent = eur(r[5]); swap($('.sp-rd')); });
  }

  /* course: twelve weeks, one open at a time; is it for you? */
  var wk = $('#crWeeks');
  if (wk) {
    var W = [['What UX is, and is not', 'You take apart three apps you use every day and find where they lose people.', 'Start'], ['Asking people', 'Five interviews with real users. You learn to stay quiet.', 'Research'], ['What you heard', 'Notes become patterns, patterns become one sentence about the problem.', 'Research'],
      ['Flows', 'You draw the shortest way from wanting to done, on paper.', 'Structure'], ['Wireframes', 'Grey boxes, real words. No colour yet, on purpose.', 'Structure'], ['First test', 'Five people try your grey boxes. Three things break.', 'Testing'],
      ['Type and spacing', 'Why one screen feels calm and another shouts.', 'Visual'], ['Colour and states', 'Buttons that look pressable, errors that help.', 'Visual'], ['Prototype', 'It clicks, it scrolls, it almost feels real.', 'Visual'],
      ['Second test', 'The same five tasks. You measure what got better.', 'Testing'], ['The case', 'You write the story: problem, choices, result.', 'Portfolio'], ['Show it', 'Ten minutes in front of people who hire designers.', 'Portfolio']];
    var auto = true, cur = 0, det = $('.cr-detail');
    wk.innerHTML = W.map(function (w, i) { return '<li><button type="button" aria-pressed="' + (i === 0) + '" aria-label="Week ' + (i + 1) + ': ' + w[0] + '">' + (i + 1) + '<small>' + w[2] + '</small></button></li>'; }).join('');
    var bs = $$('#crWeeks button'), open = function (i) { cur = i; bs.forEach(function (b, j) { b.setAttribute('aria-pressed', i === j); }); $('#crNo').textContent = 'Week ' + (i + 1); $('#crT').textContent = W[i][0]; $('#crD').textContent = W[i][1]; swap(det); };
    bs.forEach(function (b, i) { b.addEventListener('click', function () { auto = false; open(i); }); });
    setInterval(function () { if (auto) open((cur + 1) % 12); }, 2600);
    var qs = $$('#crQ button'), res = $('#crRes'), TXT = ['Answer honestly. Nobody is watching.', 'One yes. Maybe read the weeks again first.', 'Two out of three. Come to the open evening and decide there.', 'Three out of three. There is a seat with your name on it.'];
    qs.forEach(function (b) { b.addEventListener('click', function () { b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') !== 'true'); res.textContent = TXT[qs.filter(function (x) { return x.getAttribute('aria-pressed') === 'true'; }).length]; }); });
  }

  /* florist: one flower drawing for the hero, the builder and the ready bunches */
  var MOODS = [['#ffd166', '#ff8a3d', '#fff1b8'], ['#ff8fb1', '#ffc2d4', '#ff4f8b'], ['#ffffff', '#b9a3ff', '#ffd166'], ['#7a1f4a', '#b9a3ff', '#3d2a6b']];
  function bloom(x, y, r, c, k) {
    var s = '', n = 5 + (k % 3);
    for (var i = 0; i < n; i++) s += '<ellipse cx="' + x + '" cy="' + (y - r * .55) + '" rx="' + (r * .42) + '" ry="' + (r * .62) + '" fill="' + c + '" stroke="#1f3d2b" stroke-width="1.6" transform="rotate(' + (i * 360 / n + k * 11) + ' ' + x + ' ' + y + ')"/>';
    return s + '<circle cx="' + x + '" cy="' + y + '" r="' + (r * .3) + '" fill="#1f3d2b"/>';
  }
  function bunch(mood, count) {
    var P = [[180, 120], [120, 150], [240, 150], [150, 95], [212, 92], [90, 200], [270, 200], [180, 175], [130, 60], [235, 55], [180, 40]], c = MOODS[mood], s = '';
    s += '<path d="M120 300 L180 410 L240 300 Z" fill="#d9a36b" stroke="#1f3d2b" stroke-width="2"/>';
    for (var i = 0; i < count; i++) s += '<path d="M180 330 Q ' + ((P[i][0] + 180) / 2) + ' ' + ((P[i][1] + 330) / 2 + 20) + ' ' + P[i][0] + ' ' + P[i][1] + '" fill="none" stroke="#2f7a4a" stroke-width="3"/>';
    s += '<ellipse cx="135" cy="250" rx="34" ry="12" fill="#3f9a5c" stroke="#1f3d2b" stroke-width="1.6" transform="rotate(-35 135 250)"/><ellipse cx="228" cy="246" rx="34" ry="12" fill="#3f9a5c" stroke="#1f3d2b" stroke-width="1.6" transform="rotate(35 228 246)"/>';
    for (var j = count - 1; j >= 0; j--) s += bloom(P[j][0], P[j][1], j % 3 ? 30 : 38, c[j % 3], j);
    return s + '<path d="M128 300 L232 300 L224 318 L136 318 Z" fill="#ff4f8b" stroke="#1f3d2b" stroke-width="2"/>';
  }
  var bq = $('#flBouquet');
  if (bq) {
    $$('.fs').forEach(function (el, i) { var m = +el.dataset.m; el.innerHTML = '<svg viewBox="0 0 100 100">' + bloom(50, 58, 34, MOODS[m][i % 2], i) + '</svg>'; });
    var form = $('.fl-form'), val = function (n) { var x = form.querySelector('input[name=' + n + ']:checked'); return x; };
    var draw = function () { var m = +val('mood').value, sz = val('size'); bq.innerHTML = bunch(m, +sz.value); $('#flTot').textContent = eur(+sz.dataset.p + 7); swap(bq); };
    form.addEventListener('change', function (e) { if (e.target.name === 'mood' || e.target.name === 'size') draw(); });
    $('#flMsg').addEventListener('input', function (e) { $('#flCard').textContent = e.target.value.trim() || 'for you'; });
    draw();
    var READY = [['Morning after', 0, 8, 45, '-3deg', '#fff1b8'], ['First date', 1, 5, 29, '2deg', '#ffd6e2'], ['Field trip', 2, 11, 69, '-2deg', '#e9e2ff'], ['Late night', 3, 8, 45, '3deg', '#f3d3e0']];
    $('#flReady').innerHTML = READY.map(function (r, i) { return '<li style="--r:' + r[4] + ';background:' + r[5] + '"><svg viewBox="0 0 360 420" aria-hidden="true">' + bunch(r[1], r[2]) + '</svg><b>' + r[0] + '</b><span>' + ['Small', 'Medium', 'Large'][[5, 8, 11].indexOf(r[2])] + ' · ' + eur(r[3]) + '</span><button type="button" data-i="' + i + '">Choose</button></li>'; }).join('');
    $('#flReady').addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return; var r = READY[+b.dataset.i];
      form.querySelector('input[name=mood][value="' + r[1] + '"]').checked = true; form.querySelector('input[name=size][value="' + r[2] + '"]').checked = true; draw();
      $('#build').scrollIntoView({ behavior: 'smooth' });
    });
  }
})();
