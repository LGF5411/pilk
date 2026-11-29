/* Kord — example computer service: the price finder, the searchable price list, the gauge, the upgrade and office sums */
(function () {
  var $ = function (s, r) { return (r || document).querySelector(s); }, $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
  var q = new URLSearchParams(location.search), press = function (btns, b) { btns.forEach(function (x) { x.setAttribute('aria-pressed', x === b); }); };
  var esc = function (s) { return s.replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };

  /* header: current page, phone menu */
  var hd = $('.p-hd'), file = location.pathname.split('/').pop() || 'demo-pc.html', mb = $('.p-menu');
  $$('#pNav a').forEach(function (a) { if (a.getAttribute('href') === file) a.setAttribute('aria-current', 'page'); });
  var setM = function (on) { hd.style.setProperty('--hh', hd.getBoundingClientRect().bottom + 'px'); hd.classList.toggle('is-open', on); mb.setAttribute('aria-expanded', on); mb.textContent = on ? 'Close' : 'Menu'; document.body.style.overflow = on ? 'hidden' : ''; };
  mb.addEventListener('click', function () { setM(!hd.classList.contains('is-open')); }); document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setM(false); });
  var pad = function () { document.body.style.paddingTop = hd.offsetHeight + 'px'; }; pad(); addEventListener('resize', pad); addEventListener('load', pad);
  $$('input[type=date]').forEach(function (d) { d.min = new Date().toISOString().slice(0, 10); });

  /* home: device + symptom = the likely repair, its price and time */
  var ask = $('#pAsk');
  if (ask) {
    var DEV = ['Laptop', 'Desktop', 'Mac'], dv = 0, sy = 0, res = $('#pRes');
    var SY = [['Power circuit or charging port', 'Most often the charger, the port or the power part of the board. We test in that order, cheapest first.', ['€49–149', '€29–99', '€59–179'], '1–5 days'],
      ['A new SSD and a clean system', 'An old hard disk is the usual cause; a full disk or a tired system is the second.', ['€49 + disk', '€49 + disk', '€59 + disk'], '1 day'],
      ['Dust cleaning with new thermal paste', 'The cooler is blocked with dust. Usually 20–30 °C cooler afterwards, and quiet again.', ['€55', '€55', '€65'], 'same day'],
      ['The screen or its cable', 'We plug in another monitor first: if that shows a picture, it is the panel or the cable, not the board.', ['€89–169', '€25–49', '€149–290'], '1–3 days'],
      ['Liquid damage treatment', 'Switch it off now and do not charge it. The sooner it is opened, the more of it survives.', ['€65', '€45', '€79'], '2–4 days'],
      ['Virus removal and a check-up', 'We clean it, update it and set the browser back to normal. Your files stay where they are.', ['€39', '€39', '€45'], 'same day'],
      ['Data recovery', 'If the computer still sees the disk, most files come back. Do not save anything new on it.', ['€59–290', '€59–290', '€59–290'], '1–10 days'],
      ['A new battery', 'After about 500 charges a battery holds two thirds of what it did. We fit a new one with a warranty.', ['€69–99', '', '€99–149'], '1–3 days']];
    var show = function () { var s = SY[sy], fix = s[0], why = s[1], pr = s[2][dv], tm = s[3];
      if (!pr) { fix = 'Not a battery: the power supply'; why = 'A desktop has no battery. If it switches off by itself, the power supply is the first thing we test.'; pr = '€29 + part'; tm = 'same day'; }
      $('#pFix').textContent = fix; $('#pWhy').textContent = why; $('#pPrice').textContent = pr; $('#pTime').textContent = tm;
      $('#pBook').href = 'demo-pc-book.html?dev=' + DEV[dv] + '&fix=' + encodeURIComponent(fix); res.classList.remove('is-swap'); void res.offsetWidth; res.classList.add('is-swap'); };
    var db = $$('.p-seg button', ask), sb = $$('.p-sym button', ask);
    db.forEach(function (b) { b.addEventListener('click', function () { press(db, b); dv = +b.dataset.d; show(); }); }); sb.forEach(function (b) { b.addEventListener('click', function () { press(sb, b); sy = +b.dataset.s; show(); }); });
    show();
  }

  /* the price list: search and categories */
  var rows = $('#pRows');
  if (rows) {
    var P = [['repair', 'Laptop screen replacement, with part', 'new panel fitted, tested for dead pixels', '1–3 days', '€89–169'], ['repair', 'Keyboard replacement, with part', 'laptop keyboard, any layout', '1–3 days', '€59–99'], ['repair', 'Charging port repair', 'port re-soldered or replaced', '1–2 days', '€49'],
      ['repair', 'Power supply replacement', 'desktop; old unit tested first', 'same day', '€29'], ['repair', 'Motherboard repair', 'fault found and soldered under a microscope', '3–7 days', '€79–149'], ['repair', 'Hinge or case repair', 'hinges rebuilt, cracked corners fixed', '2–4 days', '€45–85'],
      ['repair', 'Laptop battery, with part', 'new battery, charge cycle checked', '1–3 days', '€69–99'], ['repair', 'Liquid damage treatment', 'full disassembly, board cleaned and dried', '2–4 days', '€65'],
      ['clean', 'Dust clean', 'fans, vents and filters', '40 minutes', '€35'], ['clean', 'Clean + thermal paste', 'cooler off, new paste on CPU and GPU, load test', 'same day', '€55'], ['clean', 'Deep clean', 'laptop fully apart, keyboard and board cleaned, new pads', '1–2 days', '€75'],
      ['soft', 'Windows reinstall', 'your programs and files kept, drivers and updates', '1 day', '€45'], ['soft', 'macOS reinstall', 'files kept, system updated', '1 day', '€49'], ['soft', 'Virus removal', 'cleaning, browser reset, protection set up', 'same day', '€39'],
      ['soft', 'Slow computer tune-up', 'start-up, disk and updates put in order', 'same day', '€35'], ['soft', 'Printer or Wi-Fi set-up', 'in the workshop or by remote connection', '1 hour', '€25'],
      ['up', 'SSD upgrade', 'disk fitted, Windows, programs and files moved', '1 day', '€49'], ['up', 'Memory upgrade', 'modules matched to your model and tested', '30 minutes', '€15'], ['up', 'Graphics card or cooler fitting', 'fitted, cables tidied, temperatures checked', 'same day', '€25'], ['up', 'New computer built from parts', 'assembly, system installed, 24-hour test', '1–2 days', '€79'],
      ['data', 'Files moved to a new computer', 'documents, photos, mail, browser, programs where possible', '1 day', '€39'], ['data', 'Recovery from a working disk', 'deleted or lost files', '1–2 days', '€59'], ['data', 'Recovery from a dead disk', 'disk opened in a clean box; paid only if files come back', '3–10 days', '€120–290'], ['data', 'Backup set up', 'automatic copies to a disk or a cloud you choose', '1 hour', '€29']];
    var cat = /^(repair|clean|soft|up|data)$/.test(q.get('c') || '') ? q.get('c') : '', cb = $$('#pCats button'), inp = $('#pQ');
    var hl = function (s, w) { s = esc(s); if (!w) return s; var i = s.toLowerCase().indexOf(w); return i < 0 ? s : s.slice(0, i) + '<mark>' + s.slice(i, i + w.length) + '</mark>' + s.slice(i + w.length); };
    var draw = function () { var w = inp.value.trim().toLowerCase();
      var a = P.filter(function (r) { return (!cat || r[0] === cat) && (!w || (r[1] + ' ' + r[2]).toLowerCase().indexOf(w) >= 0); });
      rows.innerHTML = a.map(function (r) { return '<tr><td>' + hl(r[1], w) + '</td><td>' + hl(r[2], w) + '</td><td>' + r[3] + '</td><td>' + r[4] + '</td></tr>'; }).join('');
      $('#pCnt').textContent = a.length + (a.length === 1 ? ' job' : ' jobs') + ' of 24'; $('#pNone').hidden = a.length > 0; $('.p-full').hidden = !a.length;
      cb.forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.c === cat); }); };
    cb.forEach(function (b) { b.addEventListener('click', function () { cat = b.dataset.c; draw(); }); }); inp.addEventListener('input', draw); draw();
  }

  /* cleaning: 94 °C before, 61 °C after */
  var g = $('#pGauge');
  if (g) {
    var deg = $('#pDeg'), cur = 94, raf = 0, bB = $('#pB'), bA = $('#pA');
    var go = function (to) { cancelAnimationFrame(raf); var from = cur, t0 = performance.now(); g.classList.toggle('is-cool', to < 80); bB.classList.toggle('is-on', to >= 80); bA.classList.toggle('is-on', to < 80);
      var step = function (now) { var k = Math.min(1, (now - t0) / 1800); k = 1 - Math.pow(1 - k, 3); cur = from + (to - from) * k; deg.textContent = Math.round(cur); g.style.setProperty('--v', (cur / 100).toFixed(3)); if (k < 1) raf = requestAnimationFrame(step); };
      raf = requestAnimationFrame(step); };
    g.style.setProperty('--v', '.94'); bB.addEventListener('click', function () { go(94); }); bA.addEventListener('click', function () { go(61); }); setTimeout(function () { go(61); }, 1400);
  }

  /* upgrade: parts + work, and what changes */
  var up = $('#pUp');
  if (up) {
    var sum = function () { var s = $('input[name=ssd]:checked', up), r = $('input[name=ram]:checked', up), L = [], tot = 0, add = function (n, p) { L.push('<li><span>' + n + '</span><b>€' + p + '</b></li>'); tot += p; };
      if (+s.value) { add(s.dataset.n, +s.value); add('Fitting' + ($('#uMove').checked ? ' and moving your files' : ''), 49); }
      if (+r.value) { add(r.dataset.n, +r.value); if (!+s.value) add('Fitting and testing', 15); }
      if ($('#uClean').checked) add('Cleaning with new thermal paste', +s.value || +r.value ? 40 : 55); if ($('#uBat').checked) add('New laptop battery', 69);
      $('#uList').innerHTML = L.join('') || '<li><span>Nothing chosen yet</span><b>€0</b></li>'; $('#uSum').textContent = '€' + tot;
      var boot = +s.value ? 14 : 70, ram = +r.value; $('#uBoot').textContent = boot + ' s'; $('#uBootB').style.width = (boot / 70 * 100) + '%'; $('#uBootB').style.background = boot > 30 ? '#e5432d' : '';
      $('#uTabs').textContent = ram >= 85 ? 'easy, with room to spare' : ram ? 'smooth' : 'struggles'; $('#uTabsB').style.width = (ram >= 85 ? 100 : ram ? 78 : 30) + '%'; $('#uTabsB').style.background = ram ? '' : '#e5432d';
      $('#uBook').href = 'demo-pc-book.html?fix=' + encodeURIComponent('Upgrade: ' + ([s.dataset.n, r.dataset.n].filter(Boolean).join(' + ') || 'to be agreed') + ' (€' + tot + ')'); };
    up.addEventListener('input', sum); sum();
  }

  /* offices: the monthly sum */
  var br = $('#bR'); if (br) { var bs = function () { var n = +br.value; $('#bN').textContent = n; $('#bC').textContent = '€' + n * 14; $('#bS').textContent = '€' + n * 24; }; br.addEventListener('input', bs); bs(); }

  /* booking: what you picked is already written in; the courier needs an address */
  var what = $('#kWhat');
  if (what) { if (q.get('fix')) what.value = q.get('fix'); var dev = q.get('dev'), sel = $('select[name=dev]'); if (dev) [].forEach.call(sel.options, function (o) { if (o.text === dev) sel.value = o.value; });
    var addr = $('#kAddr'), tog = function () { var c = $('input[name=how]:checked').value === 'courier'; addr.hidden = !c; $('input', addr).required = c; };
    $$('input[name=how]').forEach(function (r) { r.addEventListener('change', tog); }); tog(); }
})();
