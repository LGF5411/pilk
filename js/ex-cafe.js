/* Mõnus — example café site: open-now status, today's soup, the whole menu with filters, the catering sum */
(function () {
  var $ = function (s, r) { return (r || document).querySelector(s); }, $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
  var LG = document.documentElement.lang || 'en', LC = { en: 'en-GB', ru: 'ru-RU', et: 'et-EE' }[LG] || 'en-GB', DICT = (window.EXT || {})[LG] || {}, tr = function (x, o) { var r = DICT[x] || x; for (var k in o) r = r.replace('{' + k + '}', o[k]); return r; };
  var wkd = function (k) { var d = new Date(2026, 10, 1 + k); return d.toLocaleDateString(LC, { weekday: 'long' }); };
  var now = new Date(), wd = now.getDay(), t = now.getHours() + now.getMinutes() / 60, DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  var HRS = { 1: [8, 17], 2: [8, 17], 3: [8, 17], 4: [8, 17], 5: [8, 17], 6: [10, 16] }, iso = function (d) { return d.toISOString().slice(0, 10); };

  /* the column: current page, phone menu, open or closed right now */
  var side = $('.m-side'), file = location.pathname.split('/').pop() || 'demo-cafe.html', mb = $('.m-menu');
  $$('#mNav a').forEach(function (a) { if (a.getAttribute('href') === file) a.setAttribute('aria-current', 'page'); });
  var setM = function (on) { side.classList.toggle('is-open', on); mb.setAttribute('aria-expanded', on); mb.textContent = on ? tr('Close') : tr('Menu'); document.body.style.overflow = on ? 'hidden' : ''; };
  mb.addEventListener('click', function () { setM(!side.classList.contains('is-open')); }); document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setM(false); });
  var op = $('#mOpen'), h = HRS[wd];
  if (h && t >= h[0] && t < h[1]) { op.classList.add('is-open'); $('span', op).textContent = tr('Open now, until {h}:00', { h: h[1] }); }
  else { var k = wd, n = 0; if (!(h && t < h[0])) do { k = (k + 1) % 7; n++; } while (!HRS[k]);
    $('span', op).textContent = tr('Closed now · opens {d} at {h}:00', { d: n === 0 ? tr('today') : n === 1 ? tr('tomorrow') : wkd(k), h: HRS[k][0] }); }
  mb.textContent = tr('Menu'); document.documentElement.style.setProperty('--today', '" · ' + tr('today') + '"');
  $$('input[type=date]').forEach(function (d) { d.min = iso(now); });

  /* today: the name of the day, the soup of the day, the week */
  var SOUP = [['Beetroot and ginger', 'with sour cream and dill'], ['Pea and mint', 'with crisp rye crumbs'], ['Mushroom and barley', 'forest mushrooms, thyme'], ['Tomato and roast pepper', 'a spoon of basil oil'], ['Pumpkin and sea buckthorn', 'toasted seeds on top']];
  var td = $('#mToday');
  if (td) { td.textContent = now.toLocaleDateString(LC, { weekday: 'long', day: 'numeric', month: 'long' });
    var si = wd >= 1 && wd <= 5 ? wd - 1 : 0; $('#mSoup').textContent = tr(SOUP[si][0]); $('#mSoupD').textContent = tr(SOUP[si][1]);
    if (wd >= 1 && wd <= 5) $$('#mWeek li')[wd - 1].classList.add('is-today'); }
  var hrs = $('#mHours'); if (hrs) { var row = $('[data-d="' + wd + '"]', hrs); if (row) row.classList.add('is-today'); }

  /* the whole menu: [name, what is in it, price, tags, allergens] */
  var box = $('#mMenu');
  if (box) {
    var MENU = [['Breakfast', 'until 11', [['Porridge with butter and jam', 'oats cooked slowly in milk', 4.5, 'v', 'milk, oats'], ['Rye toast with egg and herring', 'our bread, a soft egg, dill', 6.2, 'lf', 'fish, egg, gluten'], ['Cheese sandwich', 'thick slices, farm cheese, pickle', 4.8, 'v', 'milk, gluten'], ['Granola with yoghurt', 'berries from the freezer in winter', 5.2, 'v', 'milk, nuts, oats']]],
      ['Soups', 'from 11', [['Soup of the day', 'ask, or look at the first page', 5.5, 'v gf', 'changes with the soup'], ['Smoked fish chowder', 'potato, leek, a little butter', 6.9, 'gf', 'fish, milk']]],
      ['Mains', 'from 11', [['Barley risotto', 'forest mushrooms, hard cheese', 9.5, 'v', 'milk, gluten'], ['Baked cod', 'new potatoes, green sauce', 11.9, 'gf lf', 'fish'], ['Roast carrot plate', 'hummus, seeds, rye crumbs', 8.9, 'v vg lf', 'sesame, gluten'], ['Meatballs with mash', 'lingonberry, brown sauce', 10.5, '', 'milk, egg, gluten'], ['Buckwheat bowl with egg', 'pickled cucumber, herbs', 8.5, 'v gf lf', 'egg']]],
      ['Sandwiches', 'all day', [['Smoked salmon on rye', 'horseradish, cucumber', 7.2, 'lf', 'fish, gluten'], ['Egg and cress', 'soft butter, black pepper', 5.4, 'v', 'egg, milk, gluten'], ['Roast beet and hummus', 'rocket, toasted seeds', 5.8, 'v vg lf', 'sesame, gluten']]],
      ['Sweet', 'all day', [['Curd cake', 'sea buckthorn jam', 4.2, 'v', 'milk, egg, gluten'], ['Cardamom bun', 'baked at ten', 2.8, 'v', 'milk, egg, gluten'], ['Oat cookie', 'dark chocolate, sea salt', 1.9, 'v vg lf', 'oats'], ['Apple crumble', 'warm, with cold cream', 4.5, 'v', 'milk, gluten']]],
      ['To drink', 'all day', [['Filter coffee', 'free refill until three', 2.5, 'v vg gf lf', 'none'], ['Flat white', 'oat milk costs the same', 3.6, 'v gf', 'milk'], ['A pot of tea', 'black, green or mint from the yard', 3.2, 'v vg gf lf', 'none'], ['Rhubarb lemonade', 'made here, not too sweet', 3.8, 'v vg gf lf', 'none'], ['Kefir', 'a glass, cold', 2.4, 'v gf', 'milk'], ['Apple juice', 'pressed on Saaremaa', 3.4, 'v vg gf lf', 'none']]]];
    var on = {}, ic = function (tg) { return tg.split(' ').filter(Boolean).filter(function (x) { return x !== 'v' || tg.indexOf('vg') < 0; }).map(function (x) { return $('#tg-' + x).innerHTML; }).join(''); };
    var draw = function () {
      var want = Object.keys(on).filter(function (k) { return on[k]; }), total = 0, cats = '';
      box.innerHTML = MENU.map(function (c, ci) {
        var items = c[2].filter(function (d) { var tg = ' ' + d[3] + ' '; return want.every(function (w) { return tg.indexOf(' ' + w + ' ') >= 0; }); }); total += items.length;
        if (!items.length) return '';
        cats += '<a href="#mc' + ci + '">' + tr(c[0]) + '<small>' + items.length + '</small></a>';
        return '<section class="m-cat" id="mc' + ci + '"><h2>' + tr(c[0]) + '<small>' + tr(c[1]) + '</small></h2><ul class="m-list">' + items.map(function (d) {
          return '<li><b>' + tr(d[0]) + ic(d[3]) + '</b><i></i><span>€' + d[2].toFixed(2) + '</span><small>' + tr(d[1]) + ' <em>· ' + tr('allergens') + ': ' + tr(d[4]) + '</em></small></li>'; }).join('') + '</ul></section>'; }).join('');
      $('#mCats').innerHTML = cats; $('#mCats').hidden = !total; $('#mEmpty').hidden = total > 0;
      $('#mCount').textContent = want.length ? tr(total === 1 ? '{n} dish fits out of 24' : '{n} dishes fit out of 24', { n: total }) : tr('All 24 dishes');
    };
    $$('.m-filter button').forEach(function (b) { b.addEventListener('click', function () { on[b.dataset.t] = !on[b.dataset.t]; b.setAttribute('aria-pressed', !!on[b.dataset.t]); draw(); }); });
    $('#mClear').addEventListener('click', function () { on = {}; $$('.m-filter button').forEach(function (b) { b.setAttribute('aria-pressed', 'false'); }); draw(); });
    draw();
  }

  /* catering: people × lunch, extras, one sum that also goes into the order */
  var calc = $('#mCalc');
  if (calc) {
    var sum = function () { var pk = $('input[name=pk]:checked', calc), n = +$('#mPpl').value, dr = $('#mDr').checked, far = $('#mFar').checked, s = n * (+pk.value + (dr ? 2 : 0)) + (far ? 15 : 0);
      var txt = n + ' × ' + tr(pk.dataset.n) + (dr ? ' ' + tr('with drinks') : '');
      $('#mPplO').textContent = n; $('#mSumT').textContent = txt + (far ? ' + ' + tr('delivery') : ''); $('#mSum').textContent = '€' + s;
      $('#mSumN').textContent = tr(far ? 'Delivery anywhere in Tallinn is €15.' : 'Delivery in Kalamaja and the centre is free.') + ' ' + tr('Vegan and gluten-free portions cost the same. That is €{p} a person.', { p: (s / n).toFixed(2) });
      $('#mPick span').textContent = txt + ' · €' + s; };
    calc.addEventListener('input', sum); sum();
  }
})();
