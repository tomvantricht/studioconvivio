// Studio Convivio: gedeeld site-script (mobiel menu, extra's-winkelmandje). Geen dependencies.

// Winkelmandje voor losse extra's, gedeeld tussen extras.html en reserveren.html
// via localStorage zodat een keuze op de ene pagina op de andere terugkomt.
window.ScCart = (function () {
  var KEY = 'sc_extras_cart_v1';
  var DELIVERY_KEY = 'sc_delivery_mode_v1';
  function read() {
    try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; }
  }
  function write(cart) {
    try { localStorage.setItem(KEY, JSON.stringify(cart)); } catch (e) {}
    notify();
  }
  // Het mandje in de header luistert hierop om het aantal bij te werken.
  function notify() {
    try { document.dispatchEvent(new CustomEvent('sc-cart-change')); } catch (e) {}
  }
  function setItem(itemKey, qty, extra) {
    var cart = read();
    // Een gekozen menukaartontwerp (kaart) blijft bewaard als alleen het aantal verandert.
    var keep = cart[itemKey] && cart[itemKey].kaart && !(extra && extra.kaart) ? { kaart: cart[itemKey].kaart } : null;
    if (qty > 0) { cart[itemKey] = Object.assign({ qty: qty }, keep || {}, extra || {}); }
    else { delete cart[itemKey]; }
    write(cart);
    return cart;
  }
  function getItem(itemKey) {
    return read()[itemKey] || null;
  }
  function count() {
    var cart = read(), n = 0;
    for (var k in cart) { if (cart.hasOwnProperty(k)) n += cart[k].qty; }
    return n;
  }
  // Bezorgmodus (geen/bezorgen/styling) staat los van het item-winkelmandje:
  // het is een eenmalige keuze, geen aantal, en de definitieve prijs hangt af
  // van de afstand die alleen op reserveren.html wordt berekend.
  function setDeliveryMode(mode) {
    try {
      if (mode && mode !== 'geen') { localStorage.setItem(DELIVERY_KEY, mode); }
      else { localStorage.removeItem(DELIVERY_KEY); }
    } catch (e) {}
  }
  function getDeliveryMode() {
    try { return localStorage.getItem(DELIVERY_KEY); } catch (e) { return null; }
  }
  // Fotografie door Celeste's Visuals: aantal uur (0 = niet aangevraagd).
  // Telt niet mee in het subtotaal; Celeste rekent zelf af.
  var PHOTO_KEY = 'sc_photo_v1';
  function setPhoto(hours) {
    try {
      if (hours > 0) { localStorage.setItem(PHOTO_KEY, String(hours)); }
      else { localStorage.removeItem(PHOTO_KEY); }
    } catch (e) {}
  }
  function getPhoto() {
    try { return parseInt(localStorage.getItem(PHOTO_KEY), 10) || 0; } catch (e) { return 0; }
  }
  // Na een verstuurde aanvraag: mandje, bezorgkeuze en fotografie leeg, zodat
  // oude keuzes niet ongemerkt in een volgende aanvraag terugkomen.
  function clear() {
    try { localStorage.removeItem(KEY); localStorage.removeItem(DELIVERY_KEY); localStorage.removeItem(PHOTO_KEY); localStorage.removeItem('sc_package_v1'); } catch (e) {}
    notify();
  }
  return { read: read, setItem: setItem, getItem: getItem, count: count, clear: clear, notify: notify, setDeliveryMode: setDeliveryMode, getDeliveryMode: getDeliveryMode, setPhoto: setPhoto, getPhoto: getPhoto };
})();

// Foto's groot bekijken (lightbox), één viewer voor de hele site.
// - Links met data-lightbox="<reeks>" om een foto openen die foto; alle links
//   met dezelfde waarde vormen samen de reeks waar je doorheen bladert. Zonder
//   script opent de link gewoon het grote bestand.
// - Extra's en reserveren roepen ScLightbox.open() aan met een fotolijst uit
//   extras-catalog.js.
// De foto wordt pas geladen bij openen, in het formaat dat bij het scherm past.
window.ScLightbox = (function () {
  var box, img, count, closeBtn, prevBtn, nextBtn;
  var photos = [], index = 0, opener = null, touchX = null, touchY = null;

  function build() {
    box = document.createElement('div');
    box.className = 'gallery-lightbox';
    box.setAttribute('role', 'dialog');
    box.setAttribute('aria-modal', 'true');
    box.hidden = true;
    box.innerHTML =
      '<button type="button" class="gallery-close" aria-label="Sluiten">&times;</button>' +
      '<button type="button" class="gallery-nav gallery-nav--prev" aria-label="Vorige foto">&#8249;</button>' +
      '<button type="button" class="gallery-nav gallery-nav--next" aria-label="Volgende foto">&#8250;</button>' +
      '<figure class="gallery-lightbox-media"><figcaption class="gallery-count"></figcaption></figure>';
    document.body.appendChild(box);
    count = box.querySelector('.gallery-count');
    img = document.createElement('img');
    count.parentNode.insertBefore(img, count);
    closeBtn = box.querySelector('.gallery-close');
    prevBtn = box.querySelector('.gallery-nav--prev');
    nextBtn = box.querySelector('.gallery-nav--next');

    closeBtn.addEventListener('click', close);
    prevBtn.addEventListener('click', function () { go(-1); });
    nextBtn.addEventListener('click', function () { go(1); });
    // Klik naast de foto sluit; een klik op de foto zelf niet.
    box.addEventListener('click', function (e) {
      if (e.target === box || e.target.classList.contains('gallery-lightbox-media')) close();
    });
    img.addEventListener('load', function () { fit(); img.classList.remove('is-loading'); });
    // Vegen op telefoon: links/rechts bladert.
    box.addEventListener('touchstart', function (e) {
      touchX = e.touches[0].clientX; touchY = e.touches[0].clientY;
    }, { passive: true });
    box.addEventListener('touchend', function (e) {
      if (touchX === null) return;
      var dx = e.changedTouches[0].clientX - touchX, dy = e.changedTouches[0].clientY - touchY;
      touchX = null;
      if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) go(dx < 0 ? 1 : -1);
    });
    document.addEventListener('keydown', function (e) {
      if (box.hidden) return;
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowRight') go(1);
      if (e.key === 'ArrowLeft') go(-1);
      if (e.key === 'Tab') {
        // Focus binnen de viewer houden.
        var f = [closeBtn, prevBtn, nextBtn].filter(function (b) { return !b.hidden && !b.disabled; });
        var i = f.indexOf(document.activeElement);
        e.preventDefault();
        f[(i + (e.shiftKey ? f.length - 1 : 1)) % f.length].focus();
      }
    });
    window.addEventListener('resize', function () { if (!box.hidden) fit(); });
  }

  // Breedste bestand in de srcset: verder vergroten maakt de foto alleen wazig.
  function widest(srcset) {
    var max = 0;
    (srcset || '').replace(/\s(\d+)w/g, function (_, w) { max = Math.max(max, +w); });
    return max;
  }

  // Afmeting op het scherm: zo groot mogelijk binnen 84% van de hoogte. In de
  // breedte 92% op telefoon; vanaf 700px blijft er links en rechts ruimte
  // voor de pijlen, zodat die niet over de foto vallen (zelfde maat als in site.css).
  function ratioOf(p) {
    return p.ratio || (p === photos[index] && img.naturalWidth ? img.naturalWidth / img.naturalHeight : 1);
  }
  function widthOf(p) {
    var vw = window.innerWidth;
    var maxW = vw >= 700 ? vw - 136 : vw * 0.92;
    var w = Math.min(maxW, window.innerHeight * 0.84 * ratioOf(p));
    var cap = widest(p.srcset);
    return Math.round(cap ? Math.min(w, cap) : w);
  }
  function fit() {
    var p = photos[index], w = widthOf(p);
    img.style.width = w + 'px';
    img.style.height = Math.round(w / ratioOf(p)) + 'px';
  }

  function load(target, p) {
    if (p.srcset) { target.sizes = widthOf(p) + 'px'; target.srcset = p.srcset; }
    else target.removeAttribute('srcset');
    target.src = p.src;
  }

  function render() {
    var p = photos[index];
    img.classList.add('is-loading');
    img.alt = p.alt || '';
    fit();
    load(img, p);
    if (img.complete && img.naturalWidth) img.classList.remove('is-loading');
    var many = photos.length > 1;
    prevBtn.hidden = nextBtn.hidden = !many;
    prevBtn.disabled = index === 0;
    nextBtn.disabled = index === photos.length - 1;
    // Teller, met het bijschrift van de foto erachter als die er een heeft.
    count.textContent = [many ? (index + 1) + ' / ' + photos.length : '', p.caption || ''].filter(Boolean).join(' · ');
    // De buren alvast ophalen, zodat bladeren direct is.
    [index - 1, index + 1].forEach(function (i) {
      if (photos[i]) load(new Image(), photos[i]);
    });
  }

  function go(dir) {
    var i = index + dir;
    if (i < 0 || i >= photos.length) return;
    index = i;
    render();
  }

  // list: [{ src, srcset?, alt, ratio? }]; start: index; from: element dat
  // na sluiten de focus terugkrijgt; label: naam van de viewer voor schermlezers.
  function open(list, start, from, label) {
    if (!list || !list.length) return;
    if (!box) build();
    photos = list;
    index = start || 0;
    opener = from || null;
    box.setAttribute('aria-label', label || 'Foto\'s');
    box.hidden = false;
    document.body.classList.add('gallery-open');
    render();
    closeBtn.focus();
  }

  function close() {
    box.hidden = true;
    document.body.classList.remove('gallery-open');
    img.removeAttribute('srcset');
    img.removeAttribute('src');
    if (opener) opener.focus();
  }

  // Links met data-lightbox: de grote foto staat in href, het formaat en de
  // kleinere versies komen van de <img> in de link.
  function photoFromLink(a) {
    var t = a.querySelector('img');
    var w = +t.getAttribute('width'), h = +t.getAttribute('height');
    return { src: a.getAttribute('href'), srcset: t.getAttribute('srcset'), alt: t.alt, ratio: w && h ? w / h : 0 };
  }
  document.querySelectorAll('a[data-lightbox]').forEach(function (a) {
    var alt = a.querySelector('img').alt;
    a.setAttribute('aria-label', 'Foto vergroten' + (alt ? ': ' + alt : ''));
    a.addEventListener('click', function (e) {
      // Ctrl/Cmd-klik en middelste knop: gewoon in een nieuw tabblad.
      if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      e.preventDefault();
      var group = Array.prototype.slice.call(document.querySelectorAll('a[data-lightbox="' + a.getAttribute('data-lightbox') + '"]'));
      open(group.map(photoFromLink), group.indexOf(a), a);
    });
  });

  return { open: open };
})();

(function () {
  // Vangnet: de homepage draait binnen een paginaskelet waarvan het
  // <html>-element geen lang-attribuut meesturt. Schermlezers kiezen dan de
  // verkeerde uitspraak. Op de losse pagina's staat lang="nl" al in de bron
  // en doet deze regel niets.
  if (!document.documentElement.getAttribute('lang')) {
    document.documentElement.setAttribute('lang', 'nl');
  }

  var header = document.querySelector('.site-header');
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.querySelector('.site-nav');

  // Het mobiele menu begint precies onder de header. We meten de afstand
  // vanaf de viewport-top tot de onderkant van de header (niet alleen de
  // headerhoogte zelf), zodat een meldingsbalk erboven correct meetelt.
  function setHeaderHeight() {
    if (header) document.documentElement.style.setProperty('--header-h', header.getBoundingClientRect().bottom + 'px');
  }
  setHeaderHeight();
  window.addEventListener('resize', setHeaderHeight);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(setHeaderHeight);

  // Tijdelijke acties: elementen met data-until="JJJJ-MM-DD" verdwijnen na
  // het einde van die dag (lokale tijd), zodat een actie niet blijft staan.
  // Was het een actieve melding in de balk, dan wordt de volgende actief.
  var todayISO = (function (d) {
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  })(new Date());
  document.querySelectorAll('[data-until]').forEach(function (el) {
    if (todayISO <= el.getAttribute('data-until')) return;
    var wasActive = el.classList.contains('is-active');
    var next = el.nextElementSibling;
    el.parentNode.removeChild(el);
    if (wasActive && next) next.classList.add('is-active');
  });

  // Meldingsbalk boven de header: één punt tegelijk dat vanzelf
  // doorwisselt; met de pijltjes of door te vegen blader je zelf.
  var announceBar = document.getElementById('announceBar');
  var announceItems = announceBar ? announceBar.querySelectorAll('.announce-bar-list li') : [];
  if (announceItems.length > 1) {
    var AUTO_DELAY = 4500, AFTER_MANUAL_DELAY = 9000;
    var announceIndex = 0, announceTimer = null, announceHover = false;

    // Schuift opzij in de richting van het pijltje: bij "volgende" komt het
    // nieuwe punt van rechts en verdwijnt het oude naar links, en andersom.
    function showAnnounce(i, dir) {
      var leaving = announceItems[announceIndex];
      announceIndex = (i + announceItems.length) % announceItems.length;
      var entering = announceItems[announceIndex];
      entering.style.transition = 'none';
      entering.style.transform = 'translateX(' + (dir * 100) + '%)';
      void entering.offsetWidth; // startpositie vastleggen vóór het schuiven
      entering.style.transition = '';
      entering.style.transform = '';
      leaving.style.transform = 'translateX(' + (-dir * 100) + '%)';
      leaving.classList.remove('is-active');
      entering.classList.add('is-active');
    }
    function scheduleAnnounce(delay) {
      clearTimeout(announceTimer);
      announceTimer = setTimeout(function () {
        // Niet wisselen onder de muis, of als het toetsenbord in de balk staat.
        var keyboardFocus = announceBar.querySelector(':focus-visible');
        if (!announceHover && !keyboardFocus && !document.hidden) showAnnounce(announceIndex + 1, 1);
        scheduleAnnounce(AUTO_DELAY);
      }, delay);
    }
    // Zelf bladeren: daarna even langer wachten voor het weer vanzelf gaat.
    function stepAnnounce(dir) {
      showAnnounce(announceIndex + dir, dir);
      scheduleAnnounce(AFTER_MANUAL_DELAY);
    }

    var prevBtn = announceBar.querySelector('.announce-bar-prev');
    var nextBtn = announceBar.querySelector('.announce-bar-next');
    if (prevBtn) prevBtn.addEventListener('click', function () { stepAnnounce(-1); });
    if (nextBtn) nextBtn.addEventListener('click', function () { stepAnnounce(1); });

    var touchX = null, touchY = null;
    announceBar.addEventListener('touchstart', function (e) {
      touchX = e.touches[0].clientX; touchY = e.touches[0].clientY;
    }, { passive: true });
    announceBar.addEventListener('touchend', function (e) {
      if (touchX === null) return;
      var dx = e.changedTouches[0].clientX - touchX, dy = e.changedTouches[0].clientY - touchY;
      touchX = null;
      if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) stepAnnounce(dx < 0 ? 1 : -1);
    });

    announceBar.addEventListener('mouseenter', function () { announceHover = true; });
    announceBar.addEventListener('mouseleave', function () { announceHover = false; });
    scheduleAnnounce(AUTO_DELAY);
  }

  if (!toggle || !nav) return;

  // Mobiel: header verbergen bij naar beneden scrollen, tonen bij omhoog.
  // Op reserveren blijft hij gewoon bovenaan de pagina staan (--static).
  var mobileQuery = window.matchMedia('(max-width: 860px)');
  if (header && !header.classList.contains('site-header--static')) {
    var lastY = window.scrollY;
    window.addEventListener('scroll', function () {
      var y = window.scrollY, dy = y - lastY;
      if (!mobileQuery.matches || nav.classList.contains('is-open') || y <= header.offsetHeight) {
        header.classList.remove('is-hidden');
      } else if (dy > 6) {
        header.classList.add('is-hidden');
      } else if (dy < -6) {
        header.classList.remove('is-hidden');
      }
      if (Math.abs(dy) > 6) lastY = y;
    }, { passive: true });
    // Met het toetsenbord in de header tabben: dan moet hij zichtbaar zijn.
    header.addEventListener('focusin', function () { header.classList.remove('is-hidden'); });
  }

  function setOpen(isOpen) {
    // De header kan meegescrold zijn; het menu begint direct eronder.
    if (isOpen) { header.classList.remove('is-hidden'); setHeaderHeight(); }
    nav.classList.toggle('is-open', isOpen);
    document.body.classList.toggle('nav-open', isOpen);
    toggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    // Het label moet meebewegen: anders blijft een schermlezer "Menu openen"
    // voorlezen terwijl het menu al openstaat.
    toggle.setAttribute('aria-label', isOpen ? 'Menu sluiten' : 'Menu openen');
  }

  toggle.addEventListener('click', function () {
    setOpen(!nav.classList.contains('is-open'));
  });

  nav.querySelectorAll('a').forEach(function (a) {
    a.addEventListener('click', function () {
      setOpen(false);
    });
  });

  // Groepen (Gelegenheden, Collecties). Desktop: uitklapmenu, er staat er
  // maar één tegelijk open. Mobiel: open- en dichtklappen in de lijst; de
  // groep met de huidige pagina staat daar al open.
  var groups = nav.querySelectorAll('.nav-group');
  function setGroup(group, isOpen) {
    group.classList.toggle('is-open', isOpen);
    group.querySelector('.nav-group-toggle').setAttribute('aria-expanded', isOpen ? 'true' : 'false');
  }
  function closeGroups(except) {
    groups.forEach(function (g) { if (g !== except) setGroup(g, false); });
  }
  groups.forEach(function (group) {
    group.querySelector('.nav-group-toggle').addEventListener('click', function () {
      var open = !group.classList.contains('is-open');
      if (!mobileQuery.matches) closeGroups(group);
      setGroup(group, open);
    });
    if (mobileQuery.matches && group.classList.contains('is-current')) setGroup(group, true);
  });
  // Desktop: klik ergens anders sluit het uitklapmenu.
  document.addEventListener('click', function (e) {
    if (!mobileQuery.matches && !e.target.closest('.nav-group')) closeGroups();
  });
  // Wisselen tussen mobiel en desktop: geen uitklapmenu laten openstaan.
  if (mobileQuery.addEventListener) mobileQuery.addEventListener('change', function () { closeGroups(); });

  // Escape sluit eerst een open uitklapmenu, anders het mobiele menu, en zet
  // de focus terug op de knop, zodat je met toetsenbord niet vast komt te
  // zitten achter het schermvullende overlay.
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    var openGroup = !mobileQuery.matches && nav.querySelector('.nav-group.is-open');
    if (openGroup) {
      setGroup(openGroup, false);
      openGroup.querySelector('.nav-group-toggle').focus();
    } else if (nav.classList.contains('is-open')) {
      setOpen(false);
      toggle.focus();
    }
  });
})();

// Formulieren versturen via Web3Forms, gedeeld door reserveren.html en
// contact.html. send() slaagt alleen als Web3Forms de inzending aanneemt;
// anders volgt een afwijzing met { reason, status, detail }.
window.ScFormSend = (function () {
  var ENDPOINT = 'https://api.web3forms.com/submit';
  var TIMEOUT_MS = 20000;

  function send(formData) {
    var ctrl = new AbortController();
    var timer = setTimeout(function () { ctrl.abort(); }, TIMEOUT_MS);
    return fetch(ENDPOINT, { method: 'POST', body: formData, signal: ctrl.signal })
      .then(function (res) {
        return res.json().catch(function () { return {}; }).then(function (data) {
          if (data.success) return;
          throw { reason: res.status === 429 ? 'te_veel_verzoeken' : 'geweigerd', status: res.status, detail: data.message || '' };
        });
      }, function (err) {
        throw { reason: err && err.name === 'AbortError' ? 'tijd_verstreken' : 'netwerk', status: 0, detail: '' };
      })
      .finally(function () { clearTimeout(timer); });
  }

  // noun: 'aanvraag' of 'bericht'.
  function message(reason, noun) {
    var viaMail = 'stuur je ' + noun + ' met één klik per mail.';
    if (reason === 'te_veel_verzoeken') return 'Versturen lukt nu even niet door te veel pogingen achter elkaar. Je gegevens staan nog hier. Probeer het over een uur opnieuw, of ' + viaMail;
    if (reason === 'netwerk') return 'Het versturen lukte niet. Je gegevens staan nog hier. Controleer je internetverbinding en probeer het opnieuw, of ' + viaMail;
    if (reason === 'tijd_verstreken') return 'We kregen geen antwoord terug, dus we weten niet of je ' + noun + ' is aangekomen. Je gegevens staan nog hier. Probeer het opnieuw, of ' + viaMail;
    return 'Het versturen lukte niet, dat ligt aan ons. Je gegevens staan nog hier. Probeer het opnieuw, of ' + viaMail;
  }

  // Naar Clarity gaan alleen de soort fout en de statuscode, nooit ingevulde gegevens.
  function report(eventName, err) {
    if (window.console) console.warn('Formulier: ' + eventName, err.reason, err.status, err.detail);
    try {
      if (window.clarity) {
        clarity('set', 'fout_reden', err.reason);
        clarity('set', 'fout_status', String(err.status));
        clarity('event', eventName);
      }
    } catch (e) {}
  }

  return { send: send, message: message, report: report };
})();

// ---------------------------------------------------------------------------
// Gekozen tafelpakket (één per aanvraag) met het aantal gasten. Staat naast
// het extra's-mandje (ScCart) in localStorage; reserveren.html neemt het
// over. Leeg na een verstuurde aanvraag (ScCart.clear).
// ---------------------------------------------------------------------------
window.ScPkg = (function () {
  var KEY = 'sc_package_v1';
  var PACKAGES = {
    'moss-mist': { name: 'Moss & Mist', price: 16.75, url: 'moss-and-mist.html', photo: 'images/img-4ea5cd48-480.webp' },
    'mocha-sky': { name: 'Mocha Sky', price: 17.75, url: 'mocha-sky.html', photo: 'images/hero-lange-tafel-beige-480.webp' },
    'winter-glow': { name: 'Winter Glow', price: 17.75, url: 'winter-glow.html', photo: 'images/kerst-tafel-480.webp' },
    // max: zoveel borden zijn er van deze collectie.
    'green-garden': { name: 'Green Garden', price: 17.75, url: 'green-garden.html', photo: 'images/green-garden-pakket-poster-480.webp', max: 12 }
  };
  var MIN = 1, MAX = 30, DEF = 8;
  function clamp(n) { n = parseInt(n, 10); if (isNaN(n)) n = DEF; return Math.max(MIN, Math.min(MAX, n)); }
  function maxFor(id) { return (PACKAGES[id] && PACKAGES[id].max) || MAX; }
  function read() {
    try {
      var d = JSON.parse(localStorage.getItem(KEY));
      if (d && PACKAGES[d.id]) return { id: d.id, guests: Math.min(clamp(d.guests), maxFor(d.id)) };
    } catch (e) {}
    return null;
  }
  function set(id, guests) {
    try {
      if (id && PACKAGES[id]) localStorage.setItem(KEY, JSON.stringify({ id: id, guests: Math.min(clamp(guests), maxFor(id)) }));
      else localStorage.removeItem(KEY);
    } catch (e) {}
    if (window.ScCart) ScCart.notify();
  }
  // Het aantal gasten dat de bezoeker het laatst koos, ook zonder pakket.
  var GUEST_KEY = 'sc_guests_v1';
  function guests() {
    var p = read();
    if (p) return p.guests;
    try { return clamp(localStorage.getItem(GUEST_KEY) || DEF); } catch (e) { return DEF; }
  }
  function setGuests(n) {
    n = clamp(n);
    try { localStorage.setItem(GUEST_KEY, String(n)); } catch (e) {}
    var p = read();
    if (p) set(p.id, n); else if (window.ScCart) ScCart.notify();
    return n;
  }
  return { read: read, set: set, guests: guests, setGuests: setGuests, info: function (id) { return PACKAGES[id] || null; }, maxFor: maxFor, MIN: MIN, MAX: MAX };
})();

// ---------------------------------------------------------------------------
// Mandje in de header en het paneel rechts. Het paneel bouwt zichzelf op;
// de catalogus van de extra's laadt pas als het paneel opengaat (op
// pagina's waar die nog niet geladen is).
// ---------------------------------------------------------------------------
window.ScCartPanel = (function () {
  function fmt(n) { return '€' + n.toFixed(2).replace('.', ','); }
  var panel, backdrop, opener = null;

  function extrasKeys() {
    var c = window.ScCart ? ScCart.read() : {};
    return Object.keys(c).filter(function (k) { return c[k] && c[k].qty > 0; });
  }
  function count() { return (ScPkg.read() ? 1 : 0) + extrasKeys().length; }
  function updateBadges() {
    var n = count();
    document.querySelectorAll('[data-cart-count]').forEach(function (el) { el.textContent = n; });
    document.querySelectorAll('.header-cart').forEach(function (b) {
      b.setAttribute('aria-label', 'Mandje openen, ' + n + (n === 1 ? ' onderdeel' : ' onderdelen'));
    });
  }

  function loadScript(src) {
    return new Promise(function (resolve, reject) {
      var s = document.createElement('script');
      s.src = src; s.onload = resolve; s.onerror = reject;
      document.head.appendChild(s);
    });
  }
  function ensureCatalog() {
    if (window.ScExtrasShop && window.SC_EXTRAS_CATALOG) return Promise.resolve();
    var chain = window.SC_EXTRAS_CATALOG ? Promise.resolve() : loadScript('js/extras-catalog.js?v=52');
    return chain.then(function () { return window.ScExtrasShop ? null : loadScript('js/extras-shop.js?v=13'); });
  }

  // Productkaartjes op extras.html en reserveren.html bijwerken na een
  // wijziging in het mandje, zodat vinkje en aantal op de pagina kloppen.
  function syncTiles() {
    var cart = ScCart.read();
    document.querySelectorAll('.sc-shop-item[data-key]').forEach(function (el) {
      var check = el.querySelector('.sc-shop-check');
      var input = el.querySelector('.sc-shop-qty-input');
      if (!check || !input || check.disabled) return;
      var q = (cart[el.getAttribute('data-key')] || {}).qty || 0;
      if (check.checked === q > 0 && (q === 0 || parseInt(input.value, 10) === q)) return;
      check.checked = q > 0;
      if (q > 0) input.value = q;
      input.dispatchEvent(new Event('input', { bubbles: true }));
    });
  }

  function build() {
    backdrop = document.createElement('div');
    backdrop.className = 'cart-backdrop';
    backdrop.hidden = true;
    panel = document.createElement('aside');
    panel.className = 'cart-panel';
    panel.id = 'mandje';
    panel.hidden = true;
    panel.setAttribute('role', 'dialog');
    panel.setAttribute('aria-modal', 'true');
    panel.setAttribute('aria-labelledby', 'cartTitle');
    document.body.appendChild(backdrop);
    document.body.appendChild(panel);
    backdrop.addEventListener('click', close);
    panel.addEventListener('click', function (e) {
      var t = e.target.closest('button');
      if (!t) return;
      if (t.hasAttribute('data-cart-close')) close();
      if (t.hasAttribute('data-pkg-remove')) { ScPkg.set(null); render(); }
      if (t.hasAttribute('data-x-step') || t.hasAttribute('data-x-remove')) {
        var key = t.getAttribute('data-key');
        var entry = ScCart.getItem(key) || { qty: 0 };
        var item = window.ScExtrasShop ? ScExtrasShop.findItem(key) : null;
        var max = item ? (item.stock != null ? item.stock : item.max) : null;
        var q = t.hasAttribute('data-x-remove') ? 0 : entry.qty + parseInt(t.getAttribute('data-x-step'), 10);
        if (max != null) q = Math.min(q, max);
        var extra = {};
        for (var k in entry) if (entry.hasOwnProperty(k) && k !== 'qty') extra[k] = entry[k];
        ScCart.setItem(key, Math.max(0, q), Object.keys(extra).length ? extra : null);
        syncTiles();
        // Focus terug op dezelfde knop na het opnieuw opbouwen.
        var sel = t.hasAttribute('data-x-step') ? '[data-x-step="' + t.getAttribute('data-x-step') + '"][data-key="' + key + '"]' : '.cart-close';
        var again = panel.querySelector(sel);
        if (again && !again.disabled) again.focus(); else { var c = panel.querySelector('.cart-close'); if (c) c.focus(); }
      }
      if (t.hasAttribute('data-pkg-step')) {
        var p = ScPkg.read();
        if (p) { ScPkg.set(p.id, p.guests + parseInt(t.getAttribute('data-pkg-step'), 10)); render(); }
      }
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && panel && !panel.hidden) close();
    });
  }

  function render() {
    var p = ScPkg.read();
    var html = '<div class="cart-head"><h2 id="cartTitle">Jouw <em>tafel</em></h2>' +
      '<button type="button" class="cart-close" data-cart-close aria-label="Mandje sluiten">&times;</button></div>';
    var total = 0;
    if (p) {
      var info = ScPkg.info(p.id);
      var sum = info.price * p.guests;
      total += sum;
      html += '<div class="cart-pkg"><img src="' + info.photo + '" alt="" width="72" height="72">' +
        '<div><div class="cart-pkg-name"><a href="' + info.url + '" style="text-decoration:none">' + info.name + '</a></div>' +
        '<div class="cart-pkg-meta">Tafelpakket · ' + fmt(info.price) + ' p.p.</div>' +
        '<div class="cart-pkg-row"><span class="cart-mini-guests">' +
          '<button type="button" class="step-btn step-btn--sm" data-pkg-step="-1" aria-label="Eén gast minder"' + (p.guests <= ScPkg.MIN ? ' disabled' : '') + '>−</button>' +
          '<output aria-live="polite">' + p.guests + '</output> gasten' +
          '<button type="button" class="step-btn step-btn--sm" data-pkg-step="1" aria-label="Eén gast meer"' + (p.guests >= ScPkg.maxFor(p.id) ? ' disabled' : '') + '>+</button></span>' +
          '<strong style="font-variant-numeric:tabular-nums">' + fmt(sum) + '</strong></div>' +
        '<button type="button" class="cart-remove" data-pkg-remove>Verwijderen</button></div></div>';
    }
    var keys = extrasKeys();
    if (keys.length && window.ScExtrasShop) {
      var s = ScExtrasShop.summary();
      total += s.subtotal;
      var cart = ScCart.read();
      html += '<div class="cart-sub">Extra\'s</div><div class="cart-lines">' +
        s.lines.map(function (l) {
          var item = ScExtrasShop.findItem(l.key);
          var qty = (cart[l.key] || {}).qty || 0;
          var max = item ? (item.stock != null ? item.stock : item.max) : null;
          var atMax = max != null && qty >= max;
          var name = item ? item.name : l.label;
          return '<div class="cart-xline"><div class="cart-xline-top"><span>' + name + '</span><span>' + l.priceLabel + '</span></div>' +
            '<div class="cart-xline-row"><span class="cart-mini-guests">' +
              '<button type="button" class="step-btn step-btn--sm" data-x-step="-1" data-key="' + l.key + '" aria-label="Eén ' + name.toLowerCase() + ' minder">−</button>' +
              '<output aria-live="polite">' + qty + '</output>' +
              '<button type="button" class="step-btn step-btn--sm" data-x-step="1" data-key="' + l.key + '" aria-label="Eén ' + name.toLowerCase() + ' meer"' + (atMax ? ' disabled' : '') + '>+</button></span>' +
              (max != null ? '<span class="cart-max">' + (atMax ? 'Alle ' + max + ' op voorraad gekozen' : 'max. ' + max + ' op voorraad') + '</span>' : '') +
              '<button type="button" class="cart-remove" data-x-remove data-key="' + l.key + '">Verwijderen</button></div></div>';
        }).join('') +
        '</div><a class="link" href="extras.html" style="align-self:flex-start;font-size:14px">Meer extra\'s bekijken</a>';
    } else if (keys.length) {
      html += '<p class="cart-note">Je extra\'s worden geladen…</p>';
    }
    if (!p && !keys.length) {
      html += '<p class="cart-empty">Je mandje is nog leeg. Kies eerst een tafelpakket en vul aan met extra\'s.</p>' +
        '<div class="cart-actions"><a class="btn" href="index.html#pakketten">Kies je tafelpakket</a></div>';
    } else {
      var params = p ? '?collectie=' + p.id + '&personen=' + p.guests : '';
      html += '<div class="cart-total"><span>Subtotaal</span><span>' + fmt(total) + '</span></div>' +
        '<p class="cart-note">Incl. btw. Bezorgen of tafelstyling op locatie kies je bij het reserveren. Huurperiode 3 dagen, borg €150 apart.</p>' +
        (p ? '' : '<p class="cart-note">Je hebt nog geen tafelpakket gekozen. Alleen losse extra\'s huren kan ook.</p>') +
        '<div class="cart-actions"><a class="btn" href="reserveren.html' + params + '">Reservering aanvragen</a>' +
        (p ? '' : '<a class="link" href="index.html#pakketten">Kies een tafelpakket</a>') + '</div>';
    }
    panel.innerHTML = html;
  }

  function open(from) {
    if (!panel) build();
    opener = from || document.activeElement;
    render();
    panel.hidden = false;
    backdrop.hidden = false;
    document.body.classList.add('cart-open');
    var c = panel.querySelector('.cart-close');
    if (c) c.focus();
    if (extrasKeys().length && !window.ScExtrasShop) ensureCatalog().then(render, function () {});
  }
  function close() {
    if (!panel) return;
    panel.hidden = true;
    backdrop.hidden = true;
    document.body.classList.remove('cart-open');
    if (opener && opener.focus) opener.focus();
  }

  document.addEventListener('sc-cart-change', function () {
    updateBadges();
    if (panel && !panel.hidden) render();
  });
  window.addEventListener('storage', updateBadges);
  document.querySelectorAll('.header-cart').forEach(function (b) {
    b.addEventListener('click', function () { open(b); });
  });
  updateBadges();

  return { open: open, close: close, render: render, fmt: fmt };
})();

// ---------------------------------------------------------------------------
// Pakketkeuze: tellers voor het aantal gasten ([data-guests]) en knoppen
// "In mandje" ([data-pkg-add="mocha-sky"]), op de homepage en de
// collectiepagina's. Bedragen met [data-pkg-total="id"] rekenen mee.
// Snelle extra's: knoppen [data-quick-add="sleutel"] (één per gast als het
// item perGuest is) voegen meteen toe aan het extra's-mandje.
// ---------------------------------------------------------------------------
(function () {
  var fmt = ScCartPanel.fmt;
  // Een collectiepagina met minder borden heeft data-max op de teller.
  var capEl = document.querySelector('[data-guests][data-max]');
  var CAP = capEl ? parseInt(capEl.getAttribute('data-max'), 10) : ScPkg.MAX;
  function pageGuests() { return Math.min(ScPkg.guests(), CAP); }
  function sync() {
    var g = pageGuests(), p = ScPkg.read();
    document.querySelectorAll('[data-guests] output').forEach(function (o) { o.textContent = g; });
    document.querySelectorAll('[data-guests] [data-step="-1"]').forEach(function (b) { b.disabled = g <= ScPkg.MIN; });
    document.querySelectorAll('[data-guests] [data-step="1"]').forEach(function (b) { b.disabled = g >= CAP; });
    document.querySelectorAll('[data-guests-text]').forEach(function (el) { el.textContent = g; });
    document.querySelectorAll('[data-pkg-total]').forEach(function (el) {
      var info = ScPkg.info(el.getAttribute('data-pkg-total'));
      if (info) el.textContent = g > (info.max || ScPkg.MAX) ? '–' : fmt(info.price * g);
    });
    document.querySelectorAll('[data-pkg-add]').forEach(function (b) {
      var id = b.getAttribute('data-pkg-add');
      var picked = p && p.id === id;
      b.classList.toggle('is-picked', !!picked);
      var label = b.querySelector('[data-pkg-label]') || b;
      var info = ScPkg.info(id);
      label.textContent = picked ? 'In je mandje · ' + fmt(info.price * g) : (b.getAttribute('data-label') || 'In mandje') + (b.hasAttribute('data-with-total') ? ' · ' + fmt(info.price * g) : '');
      b.setAttribute('aria-pressed', picked ? 'true' : 'false');
      // Meer gasten dan er borden zijn: dan is dit pakket niet te kiezen.
      var over = !picked && g > (info.max || ScPkg.MAX);
      b.disabled = over;
      if (over) label.textContent = 'Tot ' + info.max + ' gasten';
    });
    if (window.ScCart) {
      var cart = ScCart.read();
      document.querySelectorAll('[data-quick-add]').forEach(function (b) {
        var e = cart[b.getAttribute('data-quick-add')];
        b.classList.toggle('is-added', !!(e && e.qty));
        b.textContent = e && e.qty ? 'In mandje (' + e.qty + ')' : 'Toevoegen';
      });
    }
  }
  document.querySelectorAll('[data-guests] [data-step]').forEach(function (b) {
    b.addEventListener('click', function () {
      ScPkg.setGuests(pageGuests() + parseInt(b.getAttribute('data-step'), 10));
      sync();
    });
  });
  document.querySelectorAll('[data-pkg-add]').forEach(function (b) {
    b.addEventListener('click', function () {
      if (b.disabled) return;
      ScPkg.set(b.getAttribute('data-pkg-add'), pageGuests());
      sync();
      ScCartPanel.open(b);
    });
  });
  document.querySelectorAll('[data-quick-add]').forEach(function (b) {
    b.addEventListener('click', function () {
      var key = b.getAttribute('data-quick-add');
      var max = parseInt(b.getAttribute('data-max'), 10);
      var per = b.hasAttribute('data-per-guest');
      var cur = (ScCart.getItem(key) || {}).qty || 0;
      var add = per ? ScPkg.guests() : 1;
      var q = cur + add;
      if (!isNaN(max)) q = Math.min(q, max);
      ScCart.setItem(key, q);
      sync();
      ScCartPanel.open(b);
    });
  });
  document.addEventListener('sc-cart-change', sync);
  sync();
})();

// Slideshow in de hoofdfoto ([data-slides] met links naar de grote foto's):
// pijltjes en bolletjes, net als de productfoto's op de extra's-pagina.
// Klik op de foto zelf opent hem groot (ScLightbox, via data-lightbox).
(function () {
  var ICON = { prev: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>', next: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg>' };
  document.querySelectorAll('[data-slides]').forEach(function (box) {
    var slides = box.querySelectorAll(':scope > a');
    if (slides.length < 2) return;
    var i = 0;
    var dots = document.createElement('span');
    dots.className = 'slide-dots';
    dots.setAttribute('aria-hidden', 'true');
    dots.innerHTML = Array.prototype.map.call(slides, function () { return '<i></i>'; }).join('');
    box.appendChild(dots);
    function btn(dir) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'slide-nav slide-nav--' + dir;
      b.setAttribute('aria-label', dir === 'prev' ? 'Vorige foto' : 'Volgende foto');
      b.innerHTML = ICON[dir];
      b.addEventListener('click', function () { show(i + (dir === 'prev' ? -1 : 1)); });
      box.appendChild(b);
      return b;
    }
    var prev = btn('prev'), next = btn('next');
    function show(n) {
      i = Math.max(0, Math.min(slides.length - 1, n));
      slides.forEach(function (a, k) {
        a.classList.toggle('is-on', k === i);
        if (k === i) { var im = a.querySelector('img'); if (im) im.loading = 'eager'; }
      });
      prev.disabled = i === 0;
      next.disabled = i === slides.length - 1;
      dots.querySelectorAll('i').forEach(function (d, k) { d.classList.toggle('is-on', k === i); });
    }
    var tx = null;
    box.addEventListener('touchstart', function (e) { tx = e.touches[0].clientX; }, { passive: true });
    box.addEventListener('touchend', function (e) {
      if (tx === null) return;
      var dx = e.changedTouches[0].clientX - tx; tx = null;
      if (Math.abs(dx) > 40) show(i + (dx < 0 ? 1 : -1));
    });
    show(0);
  });
})();

// Recente Instagram-posts in de vier fotolijstjes op de homepage.
// Werkt alleen als data-ig-feed een Behold-JSON-feed bevat; lukt het
// ophalen niet, dan blijven de vaste foto's gewoon staan.
(function () {
  var box = document.querySelector('[data-ig-feed]');
  var url = box && box.getAttribute('data-ig-feed');
  if (!url || !window.fetch) return;
  fetch(url).then(function (r) { return r.ok ? r.json() : null; }).then(function (feed) {
    var posts = feed && feed.posts ? feed.posts.slice(0, 4) : [];
    if (posts.length < 4) return;
    var imgs = box.querySelectorAll('img');
    posts.forEach(function (p, k) {
      var size = p.sizes && (p.sizes.medium || p.sizes.small);
      var src = (size && size.mediaUrl) || p.thumbnailUrl || p.mediaUrl;
      var img = imgs[k];
      if (!src || !img || !p.permalink) return;
      var a = document.createElement('a');
      a.href = p.permalink;
      a.rel = 'noopener';
      a.setAttribute('aria-label', 'Bekijk dit bericht op Instagram');
      var n = img.cloneNode();
      n.src = src;
      n.removeAttribute('srcset');
      n.alt = p.altText || p.prunedCaption || '';
      a.appendChild(n);
      var old = img.closest('a') || img;
      old.parentNode.replaceChild(a, old);
    });
    box.removeAttribute('aria-hidden');
  }).catch(function () {});
})();
