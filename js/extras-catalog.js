// Studio Convivio: catalogus van losse extra tafelitems. Eén bron voor
// naam/prijs/eenheid/icoon/voorraad, gebruikt door zowel extras.html
// (bladeren en toevoegen) als reserveren.html (offerte-berekening), zodat
// prijzen en voorraad op beide plekken altijd gelijk blijven.
//
// stock: het werkelijke aantal dat Studio Convivio bezit. Een klant kan
// nooit meer kiezen dan dit aantal, en bij stock: 0 is het item niet meer
// aan te vinken ("Uitverkocht"). stock: null betekent geen vast aantal
// (bv. handgemaakte kaarten, op bestelling gemaakt) — daarvoor is `max` de
// bovengrens voor het aantalveld; zonder `max` is er geen bovengrens.
// priceFrom: true toont de prijs als "vanaf" (de minimale prijs telt mee in
// de indicatie). price: null betekent "Prijs volgt" of "in overleg".
// sale: true is een verbruiksartikel dat je koopt in plaats van huurt.
// addon: een optie per stuk die je erbij aanvinkt (bv. een kwastje aan de
// menukaart), met eigen meerprijs per stuk.
// note: korte regel onder de prijs in plaats van de voorraad (bv. "Ontwerp
// in overleg").
// perGuest: true is meestal één per gast; op reserveren.html staat het
// aantal bij het aanvinken dan meteen op het aantal personen.
// tileName: de naam op de fototegel in het reserveringsformulier, met een
// zacht afbreekstreepje (\u00AD) waar een lang woord mag breken.
// Per categorie: category is de kop, note (optioneel) een korte regel eronder.
// photos: de productfoto's (de eerste is de hoofdfoto), voor de fotogalerij
// op extras.html en het vergroten van de miniaturen op reserveren.html.
// caption (optioneel): korte tekst onder de foto in de fotoviewer, bv.
// 'Inspiratie' bij een sfeerfoto met spullen die niet bij het item horen.
window.SC_EXTRAS_CATALOG = [
  {
    category: 'Servies',
    items: [
      { key: 'dinerborden-aardtinten',
        photos: [
          { src: 'images/extra-dinerbord-aardtinten-1.webp', alt: 'Stapel dinerborden in aardtinten, van crème tot donkerbruin, op een kanten tafelkleed' },
          { src: 'images/extra-dinerbord-aardtinten-2.webp', alt: 'Close-up van de gestapelde borden met hun gedraaide glazuur en bruine randjes' },
          { src: 'images/extra-dinerbord-aardtinten-3.webp', alt: 'Beige dinerbord met bruin randje van bovenaf, met een kleiner bord erop' },
          { src: 'images/extra-dinerbord-aardtinten-4.webp', alt: 'Close-up van de rand van het beige dinerbord met gedraaide strepen in het glazuur' }
        ],
        name: 'Dinerbord mix aardtinten (Ø 26,5 cm)', tileName: 'Diner­bord mix aard­tinten Ø 26,5 cm', price: 1.95, unit: 'stuk', stock: 30, perGuest: true,
        icon: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/>' },
      // Zelfde foto's als de dinerborden; hier begint de reeks met foto 3,
      // waarop het kleine bord (Ø 19 cm) op het dinerbord ligt.
      { key: 'ontbijtborden-aardtinten',
        photos: [
          { src: 'images/extra-dinerbord-aardtinten-3.webp', alt: 'Beige ontbijt- of voorgerechtbord met bruin randje, op een groter dinerbord' },
          { src: 'images/extra-dinerbord-aardtinten-4.webp', alt: 'Close-up van het beige voorgerechtbord met gedraaide strepen in het glazuur' },
          { src: 'images/extra-dinerbord-aardtinten-1.webp', alt: 'Stapel borden in aardtinten, van crème tot donkerbruin, op een kanten tafelkleed' },
          { src: 'images/extra-dinerbord-aardtinten-2.webp', alt: 'Close-up van de gestapelde borden met hun gedraaide glazuur en bruine randjes' }
        ],
        name: 'Ontbijt-/voorgerechtbord mix aardtinten (Ø 19 cm)', tileName: 'Ontbijt-/voor­gerecht­bord mix aard­tinten Ø 19 cm', price: 1.50, unit: 'stuk', stock: 30, perGuest: true,
        icon: '<circle cx="12" cy="12" r="7"/><circle cx="12" cy="12" r="3.5"/>' },
      { key: 'dinerborden-groene-rand',
        photos: [
          { src: 'images/extra-dinerbord-groene-rand-groot-1.webp', alt: 'Crèmewit dinerbord met golvende rand en een dunne groene lijn, op een kanten tafelkleed' },
          { src: 'images/extra-dinerbord-groene-rand-2.webp', alt: 'Close-up van de golvende rand met de groene lijn' },
          { src: 'images/extra-dinerbord-groene-rand-3.webp', caption: 'Inspiratie', alt: 'Inspiratie: dinerbord golvend met groene rand, met een grijsgroen bord erop' },
          { src: 'images/extra-dinerbord-groene-rand-4.webp', caption: 'Inspiratie', alt: 'Inspiratie: borden met groene rand gestapeld, met bovenop een bord met groen bloemmotief' }
        ],
        name: 'Dinerbord golvend met groene rand (Ø 27,6 cm)', tileName: 'Diner­bord golvend met groene rand Ø 27,6 cm', price: 2.00, unit: 'stuk', stock: 12, perGuest: true,
        icon: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="6"/>' },
      // Zelfde model als de dinerborden met groene rand, kleiner. Foto 1 is dit
      // bord; foto 2 (close-up van de rand) staat ook bij het dinerbord.
      { key: 'voorgerechtborden-groene-rand',
        photos: [
          { src: 'images/extra-dinerbord-groene-rand-1.webp', alt: 'Crèmewit bord met golvende rand en een dunne groene lijn, op een kanten tafelkleed' },
          { src: 'images/extra-dinerbord-groene-rand-2.webp', alt: 'Close-up van de golvende rand met de groene lijn' },
          { src: 'images/extra-voorgerechtbord-groene-rand-3.webp', caption: 'Inspiratie', alt: 'Inspiratie: golvende borden met groene rand in twee maten, met een dessertbord met groen bloemmotief erop' },
          { src: 'images/extra-voorgerechtbord-groene-rand-4.webp', caption: 'Inspiratie', alt: 'Inspiratie: dessertbord met groen bloemmotief op golvende borden met groene rand' }
        ],
        name: 'Dessert-/voorgerechtbord golvend met groene rand (Ø 21,5 cm)', tileName: 'Dessert-/voor­gerecht­bord golvend met groene rand Ø 21,5 cm', price: 1.50, unit: 'stuk', stock: 12, perGuest: true,
        icon: '<circle cx="12" cy="12" r="7.5"/><circle cx="12" cy="12" r="4.5"/>' },
      // Foto 4 en 5 zijn inspiratiefoto's die ook bij andere borden staan.
      { key: 'dinerborden-ecru',
        photos: [
          { src: 'images/extra-dinerbord-ecru-1.webp', alt: 'Ecru dinerbord met golvende rand, op een kanten tafelkleed' },
          { src: 'images/extra-dinerbord-ecru-2.webp', alt: 'Close-up van de golvende rand van het ecru dinerbord' },
          { src: 'images/extra-dinerbord-ecru-3.webp', caption: 'Inspiratie', alt: 'Inspiratie: ecru dinerbord op een lichtblauwe placemat met ruches, met een grijs bord en een dessertbord met blauw bloemmotief erop' },
          { src: 'images/extra-voorgerechtbord-groene-rand-4.webp', caption: 'Inspiratie', alt: 'Inspiratie: dessertbord met groen bloemmotief op golvende borden met groene rand' },
          { src: 'images/extra-dessertbord-groen-4.webp', caption: 'Inspiratie', alt: 'Inspiratie: dessertbord met blauw bloemmotief op het ecru dinerbord en een lichtblauwe placemat met ruches' }
        ],
        name: 'Dinerbord ecru met golvende rand (Ø 27 cm)', tileName: 'Diner­bord ecru met golvende rand Ø 27 cm', price: 1.95, unit: 'stuk', stock: 12, perGuest: true,
        icon: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="6"/>' },
      { key: 'dinerborden-beige',
        photos: [
          { src: 'images/extra-dinerbord-beige-1.webp', alt: 'Beige dinerbord met een donker randje, op een kanten tafelkleed' },
          { src: 'images/extra-dinerbord-beige-2.webp', alt: 'Close-up van het beige dinerbord met spikkels in het glazuur en een donker randje' },
          { src: 'images/extra-dinerbord-beige-3.webp', caption: 'Inspiratie', alt: 'Inspiratie: beige bord op een ecru dinerbord met golvende rand en een lichtblauwe placemat met ruches' },
          { src: 'images/extra-dinerbord-beige-4.webp', caption: 'Inspiratie', alt: 'Inspiratie: dessertbord met groen bloemmotief op beige borden met een zilverkleurig randje' }
        ],
        name: 'Dinerbord beige (Ø 26 cm)', tileName: 'Diner­bord beige Ø 26 cm', price: 1.95, unit: 'stuk', stock: 30, perGuest: true,
        icon: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="6"/>' },
      // Foto 3 en 4 zijn dezelfde inspiratiefoto's als bij het dinerbord met groene rand en het blauwe dessertbord.
      { key: 'voorgerechtborden-beige',
        photos: [
          { src: 'images/extra-voorgerechtbord-beige-1.webp', alt: 'Beige dessert- en voorgerechtbord met een donker randje, op een kanten tafelkleed' },
          { src: 'images/extra-voorgerechtbord-beige-2.webp', caption: 'Inspiratie', alt: 'Inspiratie: dessertbord met blauw bloemmotief op het beige bord, een ecru dinerbord en een lichtblauwe placemat met ruches' },
          { src: 'images/extra-dinerbord-groene-rand-3.webp', caption: 'Inspiratie', alt: 'Inspiratie: beige bord op een dinerbord met golvende groene rand' },
          { src: 'images/extra-dessertbord-inspiratie-1.webp', caption: 'Inspiratie', alt: 'Inspiratie: dessertbord met groen bloemmotief op beige borden' }
        ],
        name: 'Dessert-/voorgerechtbord beige (Ø 20 cm)', tileName: 'Dessert-/voor­gerecht­bord beige Ø 20 cm', price: 1.50, unit: 'stuk', stock: 30, perGuest: true,
        icon: '<circle cx="12" cy="12" r="7"/><circle cx="12" cy="12" r="4"/>' },
      { key: 'dessertborden-groen',
        photos: [
          { src: 'images/extra-dessertbord-groen-1.webp', alt: 'Wit dessertbord met een groen bloemmotief langs de rand, op een kanten tafelkleed' },
          { src: 'images/extra-dessertbord-groen-2.webp', alt: 'Close-up van het groene bloemmotief en de bewerkte rand van het dessertbord' },
          { src: 'images/extra-dessertbord-groen-3.webp', caption: 'Inspiratie', alt: 'Inspiratie: groen dessertbord op borden met een golvende groene rand' },
          { src: 'images/extra-dessertbord-groen-4.webp', caption: 'Inspiratie', alt: 'Inspiratie: dessertbord met bloemmotief op een golvend dinerbord en een lichtblauwe placemat met ruches' }
        ],
        name: 'Dessertbord groen bloemmotief (Ø 16 cm)', tileName: 'Dessert­bord groen bloem­motief Ø 16 cm', price: 1.50, unit: 'stuk', stock: 12, perGuest: true,
        icon: '<circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="3"/>' },
      // Foto 3 en 4 zijn dezelfde inspiratiefoto's als bij de groene dessertborden.
      { key: 'dessertborden-blauw',
        photos: [
          { src: 'images/extra-dessertbord-blauw-1.webp', alt: 'Wit dessertbord met een blauw bloemmotief langs de rand, op een kanten tafelkleed' },
          { src: 'images/extra-dessertbord-blauw-2.webp', alt: 'Close-up van het blauwe bloemmotief en de bewerkte rand van het dessertbord' },
          { src: 'images/extra-dessertbord-groen-3.webp', caption: 'Inspiratie', alt: 'Inspiratie: dessertbord met groen bloemmotief op borden met een golvende groene rand' },
          { src: 'images/extra-dessertbord-groen-4.webp', caption: 'Inspiratie', alt: 'Inspiratie: blauw dessertbord op een golvend dinerbord en een lichtblauwe placemat met ruches' },
          { src: 'images/extra-dessertbord-inspiratie-1.webp', caption: 'Inspiratie', alt: 'Inspiratie: dessertbord met groen bloemmotief op grijze borden met een zilveren randje' }
        ],
        name: 'Dessertbord blauw bloemmotief (Ø 16 cm)', tileName: 'Dessert­bord blauw bloem­motief Ø 16 cm', price: 1.50, unit: 'stuk', stock: 12, perGuest: true,
        icon: '<circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="3"/>' }
    ]
  },
  {
    category: 'Bestek',
    note: '4-delig: mes, vork, lepel en dessertlepel. 6-delig: ook een voorgerechtmes en voorgerechtvork.',
    items: [
      { key: 'bestekset',
        photos: [
          { src: 'images/extra-bestekset-wit.webp', alt: 'Zesdelige bestekset van glanzend rvs met rechte stelen: lepel, dessertlepel, vork, voorgerechtvork, mes en voorgerechtmes, op een witte achtergrond' }
        ],
        name: 'Bestekset (6-delig)', tileName: 'Bestek­set (6‑delig)', price: 4.95, unit: 'set', stock: 30, perGuest: true,
        icon: '<path d="M7 3v18M4.5 3v5a2.5 2.5 0 005 0V3M16.5 3c-2 2.5-2 7.5 0 9.5V21"/>' },
      { key: 'bestekset-4',
        photos: [
          { src: 'images/extra-bestekset-4-delig-wit.webp', alt: 'Vierdelige bestekset van glanzend rvs met rechte stelen: lepel, dessertlepel, vork en mes, op een witte achtergrond' }
        ],
        name: 'Bestekset (4-delig)', tileName: 'Bestek\u00ADset (4\u2011delig)', price: 3.50, unit: 'set', stock: 30, perGuest: true,
        icon: '<path d="M7 3v18M4.5 3v5a2.5 2.5 0 005 0V3M16.5 3c-2 2.5-2 7.5 0 9.5V21"/>' }
    ]
  },
  {
    category: 'Glaswerk',
    items: [
      { key: 'champagneglazen',
        photos: [
          { src: 'images/extra-champagneglas-wit.webp', alt: 'Champagneglas met een slanke, rechte kelk, op een witte achtergrond' }
        ],
        name: 'Champagneglazen', tileName: 'Champagne\u00ADglazen', price: 0.75, unit: 'stuk', stock: 50, perGuest: true,
        icon: '<path d="M10.5 3h3l-.6 10a1 2.2 0 01-1.8 0L10.5 3zM12 13v6M9 21h6"/>' },
      { key: 'dessertcoupes',
        photos: [
          { src: 'images/extra-dessertcoupe-wit.webp', alt: 'Glazen dessertcoupe met een geweven structuur en een bolle voet, op een witte achtergrond' }
        ],
        name: 'Glazen dessertcoupe', tileName: 'Glazen dessert­coupe', price: 2.50, unit: 'stuk', stock: 30, perGuest: true,
        icon: '<path d="M5 6h14c0 4-3 6-7 6s-7-2-7-6zM12 12v5M8 20h8"/>' },
      { key: 'waterglazen',
        photos: [
          { src: 'images/extra-waterglas-wit.webp', alt: 'Waterglas zonder voet dat naar onderen smaller wordt, op een witte achtergrond' },
          { src: 'images/extra-waterglas-2.webp', caption: 'Inspiratie', alt: 'Inspiratie: tafel met een wit kanten tafelkleed, waterglazen, wijnglazen met strikjes, drijfkaarsen in cilindervazen en discoballen' }
        ],
        name: 'Waterglas', tileName: 'Waterglas', price: 1.25, unit: 'stuk', stock: 30, perGuest: true,
        icon: '<path d="M6 4h12l-1.5 15a2 2 0 01-2 1.8h-5a2 2 0 01-2-1.8L6 4z"/>' },
      { key: 'wittewijnglazen',
        photos: [
          { src: 'images/extra-wittewijnglas-wit.webp', alt: 'Wittewijnglas met een hoge, rechte kelk en een slanke steel, op een witte achtergrond' },
          { src: 'images/extra-wittewijnglas-2.webp', caption: 'Inspiratie', alt: 'Inspiratie: steel van een wijnglas met een ivoorkleurig satijnen strikje, op een wit kanten tafelkleed' }
        ],
        name: 'Wittewijnglas', tileName: 'Witte­wijnglas', price: 1.25, unit: 'stuk', stock: 30, perGuest: true,
        icon: '<path d="M8 3h8l-.5 7a3.5 3.5 0 01-7 0L8 3zM12 13.5V20M9 21h6"/>' },
      { key: 'rodewijnglazen',
        photos: [
          { src: 'images/extra-rodewijnglas-wit.webp', alt: 'Rodewijnglas met een grote, rechte kelk en een slanke steel, op een witte achtergrond' }
        ],
        name: 'Rodewijnglas', tileName: 'Rode­wijnglas', price: 1.25, unit: 'stuk', stock: 50, perGuest: true,
        icon: '<path d="M7.5 3h9l-.6 7.5a3.9 3.9 0 01-7.8 0L7.5 3zM12 14.5V20M9 21h6"/>' }
    ]
  },
  {
    category: 'Tafelkleden en lopers',
    items: [
      { key: 'tafelloper',
        photos: [
          { src: 'images/extra-tafelloper-1.webp', alt: 'Witte tafelloper van luchtige gaasstof over een houten tafel, met theelichtjes in glas' },
          { src: 'images/extra-tafelloper-2.webp', alt: 'Witte tafelloper van gaasstof die tot over de rand van de tafel valt' }
        ],
        name: 'Tafelloper', tileName: 'Tafel­loper', price: 4.95, unit: 'stuk', stock: 4,
        icon: '<path d="M3 8h18M3 16h18"/><path d="M10 4v16M14 4v16"/>' },
      { key: 'kanten-tafelkleed',
        photos: [
          { src: 'images/extra-kanten-tafelkleed-1.webp', alt: 'Gedekte ovale tafel met een wit kanten tafelkleed over een groen tafelkleed, met discoballen en glazen met drijfkaarsen' },
          { src: 'images/extra-kanten-tafelkleed-3.webp', alt: 'Ronde tafel met een wit kanten tafelkleed, discoballen, champagneglazen, een barmenu en een boeket zijdebloemen' },
          { src: 'images/extra-kanten-tafelkleed-2.webp', alt: 'Close-up van het kanten tafelkleed met bloemmotief, dat tot op de grond valt' }
        ],
        name: 'Kanten tafelkleed (150 × 300 cm)', tileName: 'Kanten tafel­kleed', price: 12.95, unit: 'stuk', stock: 2,
        icon: '<rect x="3" y="6" width="18" height="6" rx="1"/><path d="M5 12v7M19 12v7M9 12v5M15 12v5"/>' },
      { key: 'tafelkleed-ruches',
        photos: [
          { src: 'images/extra-tafelkleed-ruches-detail.webp', alt: 'Close-up van de witte ruches in drie lagen langs de rand van het tafelkleed' },
          { src: 'images/extra-tafelkleed-ruches-1.webp', alt: 'Ronde tafel met een wit tafelkleed met ruches tot op de grond, met zilveren schalen, discoballen en een sterrenslinger' }
        ],
        name: 'Tafelkleed met ruches (225 × 225 cm)', tileName: 'Tafelkleed met ruches', price: 24.95, unit: 'stuk', stock: 2,
        icon: '<rect x="3" y="6" width="18" height="6" rx="1"/><path d="M4 12c1.5 2 3 2 4 0s2.5-2 4 0 2.5 2 4 0 2.5-2 4 0M5 16c1.5 2 3 2 4 0s2.5-2 4 0 2.5 2 4 0"/>' },
      // Groen en beige: hetzelfde model met ruches in twee maten, elk een
      // eigen item zodat de voorraad per maat klopt.
      { key: 'tafelkleed-groen-250',
        photos: [
          { src: 'images/extra-tafelkleed-groen-wit-strak.webp', alt: 'Groen tafelkleed met ruches en een bruin biesje, opgevouwen, op een witte achtergrond' }
        ],
        name: 'Groen tafelkleed (250 × 160 cm)', tileName: 'Groen tafel­kleed 250 × 160 cm', price: 24.95, unit: 'stuk', stock: 2,
        icon: '<rect x="3" y="6" width="18" height="6" rx="1"/><path d="M4 12c1.5 2 3 2 4 0s2.5-2 4 0 2.5 2 4 0 2.5-2 4 0"/>' },
      { key: 'tafelkleed-groen-350',
        photos: [
          { src: 'images/extra-tafelkleed-groen-wit-strak.webp', alt: 'Groen tafelkleed met ruches en een bruin biesje, opgevouwen, op een witte achtergrond' }
        ],
        name: 'Groen tafelkleed L (350 × 170 cm)', tileName: 'Groen tafel­kleed L 350 × 170 cm', price: 34.95, unit: 'stuk', stock: 1,
        icon: '<rect x="3" y="6" width="18" height="6" rx="1"/><path d="M4 12c1.5 2 3 2 4 0s2.5-2 4 0 2.5 2 4 0 2.5-2 4 0"/>' },
      { key: 'tafelkleed-beige-250',
        photos: [
          { src: 'images/extra-tafelkleed-beige-wit.webp', alt: 'Beige tafelkleed met ruches en een bruin biesje, opgevouwen, op een witte achtergrond' },
          { src: 'images/extra-tafelkleed-beige-1.webp', alt: 'Lange gedekte tafel met een beige tafelkleed met ruches en een bruin biesje, met lichtblauwe placemats en hoge boeketten' },
          { src: 'images/extra-tafelkleed-beige-2.webp', alt: 'Close-up van de beige ruches met bruin biesje langs de rand van de tafel' }
        ],
        name: 'Beige tafelkleed (250 × 160 cm)', tileName: 'Beige tafel­kleed 250 × 160 cm', price: 24.95, unit: 'stuk', stock: 2,
        icon: '<rect x="3" y="6" width="18" height="6" rx="1"/><path d="M5 12v7M19 12v7"/>' },
      { key: 'tafelkleed-beige-350',
        photos: [
          { src: 'images/extra-tafelkleed-beige-wit.webp', alt: 'Beige tafelkleed met ruches en een bruin biesje, opgevouwen, op een witte achtergrond' },
          { src: 'images/extra-tafelkleed-beige-1.webp', alt: 'Lange gedekte tafel met een beige tafelkleed met ruches en een bruin biesje, met lichtblauwe placemats en hoge boeketten' },
          { src: 'images/extra-tafelkleed-beige-2.webp', alt: 'Close-up van de beige ruches met bruin biesje langs de rand van de tafel' }
        ],
        name: 'Beige tafelkleed L (350 × 170 cm)', tileName: 'Beige tafel­kleed L 350 × 170 cm', price: 34.95, unit: 'stuk', stock: 1,
        icon: '<rect x="3" y="6" width="18" height="6" rx="1"/><path d="M5 12v7M19 12v7"/>' },
      { key: 'tafelkleed-bruin',
        photos: [
          { src: 'images/extra-tafelkleed-bruin-wit.webp', alt: 'Bruin tafelkleed met een lichtblauwe, opengewerkte sierrand, opgevouwen, op een witte achtergrond' }
        ],
        name: 'Bruin tafelkleed (240 × 140 cm)', tileName: 'Bruin tafel­kleed 240 × 140 cm', price: 12.50, unit: 'stuk', stock: 3,
        icon: '<rect x="3" y="6" width="18" height="6" rx="1"/><path d="M5 12v7M19 12v7M3 9h18"/>' }
    ]
  },
  {
    category: 'Servetten',
    items: [
      { key: 'servet-ruches',
        photos: [
          { src: 'images/extra-servet-ruches-wit.webp', alt: 'Twee crèmewitte servetten met bruine ruches en een lichtblauw biesje, opgevouwen, op een witte achtergrond' }
        ],
        name: 'Servet met ruches', tileName: 'Servet met ruches', price: 2.50, unit: 'stuk', stock: 24,
        icon: '<rect x="4" y="4" width="12" height="12"/><path d="M16 4c3 1 3 3 2 5s1 4 0 6-1 4-3 4-3 1-5 0-4 1-6-3"/>' },
      { key: 'servet-champagne',
        photos: [
          { src: 'images/extra-servet-champagne-wit.webp', alt: 'Hoek van een wit servet met opengewerkte rand en een geborduurde champagnefles met knallende kurk' }
        ],
        name: 'Servet met champagnefles', tileName: 'Servet met champagne­fles', price: 2.50, unit: 'stuk', stock: 30,
        icon: '<rect x="4" y="4" width="16" height="16"/><path d="M15 11v2l-1 2v3h3v-3l-1-2v-2z"/>' },
      { key: 'servet-beige',
        photos: [
          { src: 'images/extra-servet-beige-wit.webp', alt: 'Beige servet van effen stof, opgevouwen met een omgeslagen punt, op een witte achtergrond' }
        ],
        name: 'Beige servet', tileName: 'Beige servet', price: 2.50, unit: 'stuk', stock: 23,
        icon: '<path d="M12 4l9 8-9 8-9-8z"/><path d="M12 4l3 9H8"/>' }
    ]
  },
  {
    category: 'Placemats',
    items: [
      { key: 'placemat-ruches',
        photos: [
          { src: 'images/extra-placemat-ruches-wit.webp', alt: 'Twee ronde crèmewitte placemats met lichtblauwe ruches en een bruin biesje, op een witte achtergrond' }
        ],
        name: 'Placemat met ruches', tileName: 'Placemat met ruches', price: 3.50, unit: 'stuk', stock: 25,
        icon: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="6"/>' }
    ]
  },
  {
    category: 'Decoratie',
    items: [
      { key: 'strikjes',
        photos: [
          { src: 'images/extra-strikje-1.webp', alt: 'Ivoorkleurig satijnen strikje om de voet van een glas' },
          { src: 'images/extra-strikje-2.webp', alt: 'Champagneglas met ivoorkleurig strikje' },
          { src: 'images/extra-strikje-3.webp', alt: 'Rood satijnen strikje om de voet van een glas' },
          { src: 'images/extra-strikje-4.webp', alt: 'Champagneglas met rood strikje, met een los strikje ernaast' }
        ],
        name: 'Strikjes (onbedrukt)', price: 0.30, unit: 'stuk', stock: null, perGuest: true,
        icon: '<path d="M12 12L5 8v8zM12 12l7-4v8zM12 12l-2 7M12 12l2 7"/>' },
      { key: 'tafellampen',
        photos: [
          { src: 'images/extra-tafellamp-wit.webp', alt: 'Tafellamp van geborsteld metaal met een ronde kap, op een witte achtergrond' }
        ],
        name: 'Tafellampen', tileName: 'Tafel\u00ADlampen', price: 5.95, unit: 'stuk', stock: 4,
        icon: '<circle cx="12" cy="9" r="6"/><path d="M9 20h6M10 15.5l-1.5 4.5M14 15.5l1.5 4.5"/>' },
      { key: 'zijdebloemen',
        photos: [
          { src: 'images/extra-zijdebloemen-wit.webp', alt: 'Boeket van zijdebloemen in groen, wit en lila in een glazen vaas, op een witte achtergrond' }
        ],
        name: 'Zijdebloemen (boeket)', tileName: 'Zijde\u00ADbloemen (boeket)', price: 12.95, unit: 'bos', stock: 2,
        icon: '<path d="M12 3v10M12 13c-3 0-5 2-5 5M12 13c3 0 5 2 5 5M7 18h10"/>' },
      { key: 'kandelaar',
        photos: [
          { src: 'images/img-c41acedc.webp', alt: 'Twee zilveren kandelaars met gedraaide kaarsen' },
          { src: 'images/img-963e96bb.webp', alt: 'Zilveren kandelaar, close-up' }
        ],
        name: 'Kandelaar', price: 1.95, unit: 'stuk', stock: 4,
        icon: '<path d="M12 2v5M8 8h8l-1.2 3H9.2zM12 11v7M8 21h8"/>' },
      { key: 'kaarsen',
        photos: [
          { src: 'images/extra-kaars-1.webp', alt: 'Brandende drijfkaars in een glazen vaas met water' },
          { src: 'images/extra-cilindervaas-2.webp', alt: 'Gedekte tafel met een rij cilindervazen met drijvende kaarsen' }
        ],
        name: 'Kaarsen (te koop)', price: 0.40, unit: 'stuk', stock: null, sale: true,
        icon: '<path d="M12 3c1.5 2 1.5 3.5 0 5-1.5-1.5-1.5-3 0-5zM9 9h6v12H9z"/>' },
      { key: 'kleine-vaasjes',
        photos: [
          { src: 'images/img-c12e54f6.webp', alt: 'Set kleine glazen vaasjes, leeg' },
          { src: 'images/img-cfa2e677.webp', alt: 'Dezelfde kleine vaasjes met bloemen' }
        ],
        name: 'Kleine vaasjes', price: 6.00, unit: 'set van 3', stock: 3,
        icon: '<rect x="4" y="9" width="4" height="11" rx="1"/><rect x="10" y="6" width="4" height="14" rx="1"/><rect x="16" y="11" width="4" height="9" rx="1"/>' },
      { key: 'cilindervazen',
        photos: [
          { src: 'images/extra-cilindervaas-1.webp', alt: 'Glazen cilindervazen met water en een drijvende kaars' },
          { src: 'images/extra-cilindervaas-2.webp', alt: 'Gedekte tafel met een rij cilindervazen met drijvende kaarsen' }
        ],
        name: 'Cilindervazen', tileName: 'Cilinder\u00ADvazen', price: 9.95, unit: 'set van 4', stock: 4,
        icon: '<rect x="4" y="9" width="4" height="11" rx="1"/><rect x="10" y="6" width="4" height="14" rx="1"/><rect x="16" y="11" width="4" height="9" rx="1"/>' },
      { key: 'broodmandjes',
        photos: [
          { src: 'images/extra-broodmandje-1.webp', alt: 'Metalen broodmandje met rotan hengsel' },
          { src: 'images/extra-broodmandje-2.webp', alt: 'Twee metalen broodmandjes op elkaar gestapeld' }
        ],
        name: 'Broodmandjes', tileName: 'Brood\u00ADmandjes', price: 3.50, unit: 'stuk', stock: 2,
        icon: '<path d="M4 11h16l-2 8H6zM7 11c0-3 2-5 5-5s5 2 5 5"/>' },
      // Toegevoegd 10-12-2026 (Tom): €8, voorraad aangenomen op 1, alleen de ezel.
      { key: 'welkomstbord',
        photos: [
          { src: 'images/extra-welkomstbord-1.webp', alt: 'Gouden standaard (ezel) voor een welkomstbord' }
        ],
        name: 'Standaard voor welkomstbord (goud)', tileName: 'Standaard voor welkomst\u00ADbord (goud)', price: 12.00, unit: 'stuk', stock: 1,
        icon: '<path d="M12 3L6 21M12 3l6 18M12 3v15M7 17h10"/>' },
      // Toegevoegd 11-12-2026 (Tom): set van 11 discoballen, €6 per set, 3 sets.
      { key: 'discoballen',
        photos: [
          { src: 'images/extra-discoballen-wit.webp', alt: 'Discoballen in verschillende formaten, van groot tot heel klein, op een witte achtergrond' },
          { src: 'images/21-diner-discobal-800.webp', alt: 'Discoballen in verschillende formaten op een gedekte tafel' }
        ],
        name: 'Discoballen (set van 11, verschillende formaten)', tileName: 'Disco\u00ADballen (set van 11, verschillende formaten)', price: 8.95, unit: 'set', stock: 3,
        icon: '<circle cx="12" cy="12" r="8"/><path d="M4 12h16M12 4v16M6.5 6.5c3 2 8 2 11 0M6.5 17.5c3-2 8-2 11 0"/>' }
    ]
  },
  {
    category: 'Gepersonaliseerde items',
    items: [
      { key: 'strikjes-bedrukt',
        photos: [
          { src: 'images/extra-strikje-bedrukt-1.webp', alt: 'Ivoorkleurig strikje met een gedrukte naam om de voet van een wijnglas' },
          { src: 'images/extra-strikje-bedrukt-2-wit.webp', alt: 'Vijf ivoorkleurige strikjes, elk bedrukt met een naam, op een witte achtergrond' }
        ],
        name: 'Strikjes (bedrukt)', price: 0.80, unit: 'stuk', stock: null, hasType: true, perGuest: true,
        typePlaceholder: 'Wat moet erop? Bijv. de namen van je gasten (mag ook in de opmerkingen)',
        icon: '<path d="M12 12L5 8v8zM12 12l7-4v8zM12 12l-2 7M12 12l2 7"/>' }
    ]
  },
  {
    category: 'Handgemaakte kaarten',
    // Tijdelijk niet op de site (Tom, 10-12-2026): de vormgeving is nog niet af.
    hidden: true,
    note: 'Met de hand gemaakt, speciaal voor jouw tafel.',
    items: [
      { key: 'naamkaartjes',
        photos: [
          { src: 'images/extra-kaart-2.webp', alt: 'Naamkaartje met blauwe bloemen en groene takjes, op een gedekte tafel' },
          { src: 'images/extra-kaart-3.webp', alt: 'Drie naamkaartjes in de vorm van een dennenboom op een servet' },
          { src: 'images/extra-kaart-4.webp', alt: 'Witte papieren vlinder met een naam op de vleugel, op een bord' },
          { src: 'images/extra-kaart-5.webp', alt: 'Uitgesneden tennisracket van wit papier met een naam op het handvat' }
        ],
        name: 'Naamkaartjes', tileName: 'Naam\u00ADkaartjes', price: 1.25, unit: 'stuk', stock: null, note: 'Ontwerp in overleg', perGuest: true,
        icon: '<rect x="4" y="5" width="16" height="14" rx="1.5"/><path d="M8 10h8M8 14h5"/>' },
      { key: 'menukaarten',
        photos: [
          { src: 'images/extra-kaart-6.webp', alt: 'Menukaart in de vorm van een waaier met lelies en een kwastje' },
          { src: 'images/extra-kaart-7.webp', alt: 'Uitgesneden verjaardagskaart met een kinderfoto met feesthoedje, een cocktailglas, een discobal en de tekst "Wendy’s 26th birthday"' }
        ],
        name: '(Menu)kaarten', tileName: '(Menu)\u00ADkaarten', price: 2.50, unit: 'stuk', stock: null, note: 'Ontwerp in overleg', perGuest: true,
        addon: { label: 'Met kwastje', price: 0.50 },
        icon: '<rect x="4" y="5" width="16" height="14" rx="1.5"/><path d="M8 10h8M8 14h5"/>' },
      { key: 'bedankkaarten',
        photos: [
          { src: 'images/extra-bedankkaart-1.webp', alt: 'Handgemaakte bedankkaart met bloemenrand, bordeauxrode strepen en een rond label met "Bedankt"' },
          { src: 'images/extra-bedankkaart-2.webp', alt: 'Close-up van het ronde label met "Bedankt" op de bedankkaart' }
        ],
        name: 'Bedankkaarten', tileName: 'Bedank\u00ADkaarten', price: 1.25, unit: 'stuk', stock: null, note: 'Ontwerp in overleg', perGuest: true,
        icon: '<rect x="4" y="5" width="16" height="14" rx="1.5"/><path d="M8 10h8M8 14h5"/>' }
    ]
  }
];

// Verborgen groepen (hidden: true) tellen nergens mee: niet op extras.html,
// niet op reserveren.html en niet in het mandje.
window.SC_EXTRAS_CATALOG = window.SC_EXTRAS_CATALOG.filter(function (g) { return !g.hidden; });
