// Studio Convivio: keuzemodule voor de gedrukte menukaarten op extras.html.
// De klant kiest een ontwerp en lettertype, vult titel, gangen en namen in en
// ziet direct een voorbeeld. "In mandje" zet het item 'menukaartset' in het
// gewone extra's-mandje (ScCart), met alle keuzes erbij in `kaart`; zo komen
// ze mee in de reserveringsaanvraag en in de link naar de drukpagina.
(function () {
  var M = window.ScMenukaart, root = document.getElementById('menukaarten');
  if (!M || !root || !window.ScCart) return;
  var KEY = 'menukaartset', PRICE = 3.79, MAXQ = 60;
  var COURSES = [['vg', 'Voorgerecht'], ['tg', 'Tussengerecht'], ['hg', 'Hoofdgerecht'], ['ds', 'Dessert']];
  // Voorbeeld zolang de klant nog niets heeft ingevuld.
  var SAMPLE = { ttl: 'Welkom aan tafel', cs: [
    { l: 'Voorgerecht', n: 'Burrata met geroosterde pompoen', d: 'salie, hazelnoot, citroenolie' },
    { l: 'Hoofdgerecht', n: 'Langzaam gegaarde runderstoof', d: 'aardappelmousseline, gremolata' },
    { l: 'Dessert', n: 'Chocolademousse', d: 'gezouten karamel, crumble' }], names: ['Naam'] };
  var $ = function (id) { return document.getElementById(id); };
  var st = { key: M.ALL[0], font: 'sierlijk', filt: 'alle' };

  function fmt(n) { return '€' + n.toFixed(2).replace('.', ','); }
  function qty() { return Math.max(1, Math.min(MAXQ, parseInt($('mkQty').value, 10) || 1)); }
  function data(forPreview) {
    var cs = COURSES.map(function (c) { return { l: c[1], n: $('mk' + c[0] + 'n').value.trim(), d: $('mk' + c[0] + 'd').value.trim() }; })
      .filter(function (c) { return c.n; });
    var names = $('mkNames').value.split('\n').map(function (s) { return s.trim(); }).filter(Boolean);
    var d = { ttl: $('mkTtl').value.trim(), date: $('mkDate').value.trim(), cs: cs, names: names };
    if (forPreview) {
      if (!d.cs.length) d.cs = SAMPLE.cs;
      if (!d.names.length) d.names = SAMPLE.names;
    }
    return d;
  }
  function setHtml(key, d, small) {
    return '<div class="mk-set' + (small ? ' mk-set--mini' : '') + '" style="' + M.vars() + '">' +
      '<div class="mk-pair">' + M.front(key, d) + M.back(key, d) + '</div>' + M.name(key, d.names[0]) + '</div>';
  }
  function designs() { return M.ALL.filter(function (k) { return st.filt === 'alle' || M.TONE[k] === st.filt; }); }

  function fit() {
    var s = $('mkBig').firstElementChild; if (!s) return;
    var w = $('mkStage').clientWidth - 24, k = Math.min(1, w / 456);
    s.style.transform = k < 1 ? 'scale(' + k + ')' : '';
    $('mkBig').style.height = k < 1 ? Math.ceil(s.offsetHeight * k) + 'px' : '';
  }
  function draw() {
    M.setup({ font: st.font, b: 0 });
    var d = data(true);
    $('mkBig').innerHTML = setHtml(st.key, d);
    M.autofit($('mkBig'));
    root.querySelectorAll('.mk-mini').forEach(function (m) { m.innerHTML = setHtml(m.getAttribute('data-k'), d, true); M.autofit(m); });
    var real = data(false), q = qty(), nn = real.names.length;
    $('mkNameInfo').textContent = nn === 0 ? 'Nog geen namen ingevuld.' : nn === q ? nn + ' namen, gelijk aan het aantal personen.' : nn + ' namen ingevuld, voor ' + q + (q === 1 ? ' persoon' : ' personen') + '.';
    $('mkTotal').textContent = q + ' × ' + fmt(PRICE) + ' = ' + fmt(q * PRICE);
    fit();
    syncStatus();
  }
  function render() {
    var ds = designs(); if (ds.indexOf(st.key) < 0) st.key = ds[0];
    $('mkOpts').innerHTML = ds.map(function (k) {
      return '<button type="button" class="mk-opt" data-k="' + k + '" aria-pressed="' + (k === st.key) + '"><span class="mk-mini" data-k="' + k + '"></span><span class="mk-opt-name">' + M.DES[k].n + '</span></button>';
    }).join('');
    $('mkKleur').innerHTML = M.FILTERS.map(function (f) { return '<button type="button" class="mk-chip" data-c="' + f[0] + '" aria-pressed="' + (f[0] === st.filt) + '">' + f[1] + '</button>'; }).join('');
    $('mkFonts').innerHTML = Object.keys(M.FONTS).map(function (k) {
      var f = M.FONTS[k];
      return '<button type="button" class="mk-chip mk-chip--font" data-f="' + k + '" aria-pressed="' + (k === st.font) + '" style="font-family:' + f.f + ',cursive;font-style:' + f.s + '">' + f.n + '</button>';
    }).join('');
    draw();
  }

  // Wat er nu in het mandje staat.
  function saved() { var e = ScCart.getItem(KEY); return e && e.qty > 0 ? e : null; }
  function current() {
    var d = data(false);
    return { design: st.key, ontwerp: M.DES[st.key].n, font: st.font, lettertype: M.FONTS[st.font].n, ttl: d.ttl, date: d.date, cs: d.cs, names: d.names };
  }
  function syncStatus() {
    var e = saved();
    var same = e && e.kaart && JSON.stringify(e.kaart) === JSON.stringify(current()) && e.qty === qty();
    $('mkAdd').textContent = !e ? 'In mandje' : same ? 'In je mandje' : 'Mandje bijwerken';
    $('mkAdd').disabled = !!same;
    $('mkRemove').hidden = !e;
  }
  function fill(k) {
    if (!k) return;
    if (k.design && M.DES[k.design]) st.key = k.design;
    if (k.font && M.FONTS[k.font]) st.font = k.font;
    $('mkTtl').value = k.ttl || ''; $('mkDate').value = k.date || '';
    COURSES.forEach(function (c) {
      var m = (k.cs || []).filter(function (x) { return x.l === c[1]; })[0];
      $('mk' + c[0] + 'n').value = m ? m.n : ''; $('mk' + c[0] + 'd').value = m ? (m.d || '') : '';
    });
    $('mkNames').value = (k.names || []).join('\n');
  }

  var e0 = saved();
  if (e0) { fill(e0.kaart); $('mkQty').value = e0.qty; }
  else if (window.ScPkg) $('mkQty').value = ScPkg.guests();

  $('mkOpts').addEventListener('click', function (e) { var b = e.target.closest('[data-k]'); if (!b) return; st.key = b.getAttribute('data-k'); render(); root.querySelector('.mk-opt[data-k="' + st.key + '"]').focus(); });
  $('mkKleur').addEventListener('click', function (e) { var b = e.target.closest('[data-c]'); if (!b) return; st.filt = b.getAttribute('data-c'); render(); root.querySelector('[data-c="' + st.filt + '"]').focus(); });
  $('mkFonts').addEventListener('click', function (e) { var b = e.target.closest('[data-f]'); if (!b) return; st.font = b.getAttribute('data-f'); render(); root.querySelector('[data-f="' + st.font + '"]').focus(); });
  $('mkForm').addEventListener('input', draw);
  $('mkForm').addEventListener('submit', function (e) {
    e.preventDefault();
    ScCart.setItem(KEY, qty(), { kaart: current() });
    $('mkMsg').textContent = 'Toegevoegd: ' + qty() + ' × menukaart met naamkaartje (' + M.DES[st.key].n + ', ' + M.FONTS[st.font].n.toLowerCase() + ').';
    syncStatus();
  });
  $('mkRemove').addEventListener('click', function () {
    ScCart.setItem(KEY, 0);
    $('mkMsg').textContent = 'De menukaarten zijn uit je mandje gehaald.';
    syncStatus();
  });
  // Mandje elders gewijzigd (bv. leeggemaakt): knoppen bijwerken.
  document.addEventListener('sc-cart-change', syncStatus);
  if (window.ResizeObserver) new ResizeObserver(fit).observe($('mkStage'));
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(draw);
  render();
})();
