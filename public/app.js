/* ==========================================================================
   My Sepuluh Salju — Complete Vanilla JavaScript Conversion Engine
   Zero dependencies · localStorage cart · WhatsApp pre-filled checkout
   ========================================================================== */

(() => {
  'use strict';

  const WHATSAPP_NUMBER = '60173171462';
  const STORAGE_KEY = 'mss_quote_cart_v1';

  /* All 15 Real Uploaded Flyers & Packages */
  const PRODUCTS = [
    {
      id: 'rahmah-a',
      title: 'Pakej Dessert Rahmah A',
      category: 'dessert',
      categoryLabel: 'Dessert Table',
      tag: 'Bajet Mesra',
      image: '/assets/aistudio/IMG-20261222-WA0012_16d829a1.jpg',
      alt: 'Poster Pakej Dessert Rahmah A RM60 dengan meja 4 kaki dan bekas bertingkat',
      description: 'Setup manis dan kemas untuk jamuan rumah, hari jadi atau aqiqah kecil.',
      features: [
        'Meja 4 kaki siap alas putih',
        '3 Bekas Bertingkat + 2 Dulang Terbuka',
        'Rak Pinggan & Bakul Sudu'
      ],
      note: 'Harga tidak termasuk kos pengangkutan.',
      basePrice: 60,
      variants: [{ label: 'Pakej Lengkap Rahmah A', price: 60 }]
    },
    {
      id: 'rahmah-b',
      title: 'Pakej Dessert Rahmah B',
      category: 'dessert',
      categoryLabel: 'Dessert Table',
      tag: 'Paling Jimat',
      image: '/assets/aistudio/IMG-20261222-WA0010_97664456.jpg',
      alt: 'Poster Pakej Dessert Rahmah B RM60 dengan bekas bertutup dan penyepit transparent',
      description: 'Pilihan praktikal lengkap bekas bertutup agar kuih sentiasa bersih & menarik.',
      features: [
        'Meja 4 kaki & 2 Bekas Bertutup (Bertingkat)',
        '2 Bekas Bertingkat & 2 Penyepit Transparent',
        'Rak Pinggan & Bakul Sudu'
      ],
      note: 'Harga tidak termasuk kos pengangkutan.',
      basePrice: 60,
      variants: [{ label: 'Pakej Lengkap Rahmah B', price: 60 }]
    },
    {
      id: 'rahmah-c',
      title: 'Pakej Dessert Rahmah C',
      category: 'dessert',
      categoryLabel: 'Dessert Table',
      tag: 'Pilihan Ramai',
      image: '/assets/aistudio/IMG-20261222-WA0004_5801eef3.jpg',
      alt: 'Poster Pakej Dessert Rahmah C RM60 dengan 3 bekas bertutup dan 3 penyepit',
      description: 'Paling lengkap dalam siri Rahmah dengan kapasiti bekas bertutup & bertingkat.',
      features: [
        'Meja 4 kaki, 3 Bekas Bertingkat & 3 Bekas Bertutup',
        '3 Penyepit Transparent',
        'Rak Pinggan & Bakul Sudu'
      ],
      note: 'Harga tidak termasuk kos pengangkutan.',
      basePrice: 60,
      variants: [{ label: 'Pakej Lengkap Rahmah C', price: 60 }]
    },
    {
      id: 'dessert-pkg-c',
      title: 'Package C — Dessert Table',
      category: 'dessert',
      categoryLabel: 'Dessert Table',
      tag: 'Meja 6 Kaki',
      image: '/assets/aistudio/IMG-20261222-WA0001_272d05e9.jpg',
      alt: 'Poster Package C Dessert Table RM100 lengkap 2 alat penghalau lalat',
      description: 'Sesuai untuk majlis terbuka dengan tambahan 2 alat penghalau lalat automatik.',
      features: [
        'Meja 6 Kaki, 3 Bekas Bertingkat & 5 Dulang Terbuka',
        'Rak Pinggan & Bakul Sudu',
        'Bonus: 2 Alat Penghalau Lalat'
      ],
      note: 'Harga tidak termasuk kos pengangkutan.',
      basePrice: 100,
      variants: [{ label: 'Package C (Meja 6 Kaki)', price: 100 }]
    },
    {
      id: 'dessert-pkg-b',
      title: 'Pakej B — Dessert Table',
      category: 'dessert',
      categoryLabel: 'Dessert Table',
      tag: 'Gaya Klasik',
      image: '/assets/aistudio/IMG-20261222-WA0011_b0bc3f1d.jpg',
      alt: 'Poster Pakej B Dessert Table RM130 dengan 6 bekas bertutup',
      description: 'Susunan eksklusif bertemakan bunga putih dan bekas bertutup lut sinar.',
      features: [
        'Meja 6 Kaki dengan alas putih elegan',
        '6 Bekas Bertutup & 2 Bekas Bertingkat',
        'Rak Pinggan & Bakul Sudu'
      ],
      note: 'Harga tidak termasuk kos pengangkutan.',
      basePrice: 130,
      variants: [{ label: 'Pakej B (Meja 6 Kaki)', price: 130 }]
    },
    {
      id: 'dessert-pkg-a',
      title: 'Package A — Dessert Table',
      category: 'dessert',
      categoryLabel: 'Dessert Table',
      tag: 'Kapasiti Besar',
      image: '/assets/aistudio/IMG-20261222-WA0015_b2a2467e.jpg',
      alt: 'Poster Package A Dessert Table RM150 dengan 7 bekas bertutup',
      description: 'Pakej meja dessert utama paling mewah untuk majlis pertunangan & perkahwinan.',
      features: [
        'Meja 6 kaki siap hiasan bunga & kalendar',
        '7 Bekas Bertutup & 1 Bekas Bertingkat',
        'Rak Pinggan & Bakul Sudu'
      ],
      note: 'Harga tidak termasuk kos pengangkutan.',
      basePrice: 150,
      variants: [{ label: 'Package A (7 Bekas Bertutup)', price: 150 }]
    },
    {
      id: 'candy-wall',
      title: 'Rental Candy Wall',
      category: 'props',
      categoryLabel: 'Candy & Props',
      tag: 'Mini & Jumbo',
      image: '/assets/aistudio/IMG-20261222-WA0003_1c819ad9.jpg',
      alt: 'Poster Rental Candy Wall Mini RM100 dan Jumbo RM150 dengan payung boho',
      description: 'Sweet treats, beautiful moments! Tarikan utama kanak-kanak dan sudut bergambar.',
      features: [
        'Pilihan Mini Candy Wall (RM100) atau Jumbo (RM150)',
        'Lengkap payung berjumbai & hiasan bunga putih',
        'Papan tanda Welcome to Candy Wall'
      ],
      note: 'Harga tidak termasuk isian makanan dan caj pengangkutan.',
      basePrice: 100,
      variants: [
        { label: 'Mini Candy Wall', price: 100 },
        { label: 'Jumbo Candy Wall', price: 150 }
      ]
    },
    {
      id: 'welcome-mirror',
      title: 'Sewaan Props Welcome Mirror',
      category: 'props',
      categoryLabel: 'Candy & Props',
      tag: 'Sticker Custom',
      image: '/assets/aistudio/IMG-20261222-WA0006_2695ab6b.jpg',
      alt: 'Poster Sewaan Props Welcome Mirror RM150 dengan 4 pilihan design sticker',
      description: 'Sentuhan elegan di pintu masuk majlis bersama bunga premium & sticker pilihan.',
      features: [
        'Rekaan bunga premium & cermin berkualiti tinggi',
        'Sticker Custom (4 pilihan rekaan menarik)',
        'Pemasangan kemasan elegan'
      ],
      note: 'Tidak termasuk kos pengangkutan.',
      basePrice: 150,
      variants: [
        { label: 'Design 1 — Simple & Classic', price: 150 },
        { label: 'Design 2 — Floral Theme', price: 150 },
        { label: 'Design 3 — Monogram Style', price: 150 },
        { label: 'Design 4 — Doa & Thanks', price: 150 }
      ]
    },
    {
      id: 'props-goodies',
      title: 'Props Goodies / Farmers Market',
      category: 'props',
      categoryLabel: 'Candy & Props',
      tag: 'Serbaguna',
      image: '/assets/aistudio/IMG-20261222-WA0008_47e958e9.jpg',
      alt: 'Poster Sewaan Props Goodies dan Farmers Market RM150 lengkap payung dan tapak kayu',
      description: 'Sesuai untuk letak goodies, buah-buahan atau sayuran segar dengan gaya estetik.',
      features: [
        'Payung premium & meja bersama tapak kayu',
        'Hiasan bunga (White Theme)',
        'Papan signage design pilihan'
      ],
      note: 'Harga tidak termasuk isian dan caj pengangkutan.',
      basePrice: 150,
      variants: [
        { label: 'Signage: Goodies Station', price: 150 },
        { label: 'Signage: Farmers Market', price: 150 }
      ]
    },
    {
      id: 'farmers-market',
      title: 'Sewaan Farmers Market (Sayuran)',
      category: 'market',
      categoryLabel: 'Farmers Market',
      tag: '100–1000 Pax',
      image: '/assets/aistudio/IMG-20261222-WA0007_28f8df65.jpg',
      alt: 'Poster Sewaan Farmers Market oleh My Sepuluh Salju dengan pakej A hingga D',
      description: 'Konsep buah tangan unik segar dari ladang untuk majlis kahwin & korporat.',
      features: [
        'Tetamu pilih 3 jenis sayur segar',
        'Percuma plastik & bantuan kru bertugas',
        '8 hingga 10 jenis sayuran mengikut pakej'
      ],
      note: 'Harga tidak termasuk kos pengangkutan.',
      basePrice: 650,
      variants: [
        { label: 'Pakej A (100–200 pax · 8 sayur)', price: 650 },
        { label: 'Pakej B (200–300 pax · 8 sayur)', price: 750 },
        { label: 'Pakej C (300–600 pax · 10 sayur)', price: 850 },
        { label: 'Pakej D (700–1000 pax · 10 sayur)', price: 1000 }
      ]
    },
    {
      id: 'meja-kerusi',
      title: 'Sewaan Meja & Kerusi + Combo',
      category: 'meja',
      categoryLabel: 'Meja & Kerusi',
      tag: '7 Tema Warna',
      image: '/assets/aistudio/IMG-20261222-WA0002_ffb7f807.jpg',
      alt: 'Poster Sewaan Meja dan Kerusi dengan harga set combo dan 7 pilihan tema warna',
      description: 'Lengkap dekorasi atas meja & riben kerusi. Set Combo percuma Meja Hidangan 4ft!',
      features: [
        'Termasuk dekorasi atas meja & riben di kerusi',
        '7 Tema: Caramel, Soft Pink, Maroon, Off White, Emerald, Soft Blue, Soft Purple',
        'Set Combo termasuk FREE Meja Hidangan 4ft'
      ],
      note: 'Add-on Meja Hidangan 6ft (RM40), 4ft (RM30), Kotak Tisu (RM5/meja). Tidak termasuk pengangkutan.',
      basePrice: 55,
      variants: [
        { label: 'Meja 6ft + 6 Kerusi', price: 55 },
        { label: 'Meja 6ft + 8 Kerusi', price: 65 },
        { label: 'Combo: 4 Meja 6ft + 24 Kerusi (FREE 4ft)', price: 220 },
        { label: 'Combo: 4 Meja 6ft + 32 Kerusi (FREE 4ft)', price: 260 },
        { label: 'Add-On: Meja Hidangan 6ft + Alas', price: 40 },
        { label: 'Add-On: Meja Hidangan 4ft + Alas', price: 30 }
      ]
    },
    {
      id: 'picnic-yellow',
      title: 'Picnic Deco — Tema Minimalist Kuning',
      category: 'picnic',
      categoryLabel: 'Picnic Deco',
      tag: 'Taiping Lake Garden',
      image: '/assets/aistudio/IMG-20261222-WA0005_858fc804.jpg',
      alt: 'Poster Picnic Deco at Taiping Lake Garden tema kuning bermula RM80',
      description: 'Suasana pagi penuh cahaya bersama khemah mini, kerusi kayu & belon kuning ceria.',
      features: [
        'Lokasi: Taiping Lake Garden',
        'Slot pagi sahaja (Limit masa 2 jam)',
        'Lengkap kerusi lipat, meja kayu & dekorasi belon'
      ],
      note: 'Harga bermula RM80 dan ke atas mengikut bilangan pax & permintaan tambahan.',
      basePrice: 80,
      pricePrefix: 'Dari ',
      variants: [{ label: 'Pakej Asas Slot Pagi (2 Jam)', price: 80 }]
    },
    {
      id: 'picnic-pastel',
      title: 'Picnic Deco — Tema Pastel Pink & Purple',
      category: 'picnic',
      categoryLabel: 'Picnic Deco',
      tag: 'Taiping Lake Garden',
      image: '/assets/aistudio/IMG-20261222-WA0013_efb8527c.jpg',
      alt: 'Poster Picnic Deco at Taiping Lake Garden tema pastel pink dan ungu bermula RM80',
      description: 'Konsep tepi tasik manis dengan teepee rama-rama, payung boho dan kusyen bunga.',
      features: [
        'Lokasi: Taiping Lake Garden',
        'Slot pagi sahaja (Limit masa 2 jam)',
        'Sesuai untuk sambutan hari jadi & kejutan istimewa'
      ],
      note: 'Harga bermula RM80 dan ke atas mengikut bilangan pax & permintaan tambahan.',
      basePrice: 80,
      pricePrefix: 'Dari ',
      variants: [{ label: 'Pakej Asas Slot Pagi (2 Jam)', price: 80 }]
    },
    {
      id: 'soopa-airmyfun',
      title: 'Soopa Doopa — AirMyFun (Kolam Air)',
      category: 'soopa',
      categoryLabel: 'Soopa Doopa',
      tag: '430 × 400 × 225 cm',
      image: '/assets/aistudio/IMG-20261222-WA0014_b471779d.jpg',
      alt: 'Poster Sewaan Soopa Doopa AirMyFun kolam dan gelongsor air RM180 untuk 12 jam',
      description: 'Gelongsor air & meriam air berwarna ceria untuk keceriaan kanak-kanak di rumah.',
      features: [
        'Saiz: 430cm (L) × 400cm (W) × 225cm (H)',
        'Bukan kategori Heavy Duty',
        'Had 4–5 orang kanak-kanak (Max berat 40kg)'
      ],
      note: 'Harga tidak termasuk kos pengangkutan.',
      basePrice: 180,
      variants: [
        { label: 'Sewaan 12 Jam', price: 180 },
        { label: 'Sewaan 24 Jam', price: 230 }
      ]
    },
    {
      id: 'soopa-dolphin',
      title: 'Soopa Doopa — Doctor Dolphin',
      category: 'soopa',
      categoryLabel: 'Soopa Doopa',
      tag: '360 × 340 × 218 cm',
      image: '/assets/aistudio/IMG-20261222-WA0016_c0446a3a.jpg',
      alt: 'Poster Sewaan Soopa Doopa Doctor Dolphin RM150 untuk 12 jam',
      description: 'Kombinasi gelongsor, ruangan lompat berjaring dan papan sasaran bola yang menyeronokkan.',
      features: [
        'Saiz: 360cm (L) × 340cm (W) × 218cm (H)',
        'Bukan kategori Heavy Duty',
        'Had 4–5 orang kanak-kanak (Max berat 40kg)'
      ],
      note: 'Harga tidak termasuk kos pengangkutan.',
      basePrice: 150,
      variants: [
        { label: 'Sewaan 12 Jam', price: 150 },
        { label: 'Sewaan 24 Jam', price: 200 }
      ]
    }
  ];

  /* Hero Featured Spotlight Deck */
  const HERO_DECK_IDS = ['farmers-market', 'soopa-airmyfun', 'picnic-pastel', 'welcome-mirror', 'rahmah-c'];

  /* 7 Real Color Themes from Flyer */
  const THEMES = [
    { name: 'Caramel', hex: '#c89b6e' },
    { name: 'Soft Pink', hex: '#f7b2c4' },
    { name: 'Maroon', hex: '#7f1d2d' },
    { name: 'Off White', hex: '#efeae0' },
    { name: 'Emerald', hex: '#0f766e' },
    { name: 'Soft Blue', hex: '#93c5e6' },
    { name: 'Soft Purple', hex: '#b89ed8' }
  ];

  /* Application State */
  let activeCategory = 'all';
  let searchQuery = '';
  let sortMode = 'featured';
  let deckIndex = 0;
  let deckTimer = null;
  let lightboxIndex = 0;
  let toastTimer = null;
  let cartCloseTimer = null;
  let cart = loadCart();

  /* Builder State */
  let builderEventType = 'birthday';
  let builderGuests = 80;
  let builderTheme = THEMES[4]; // Emerald
  let builderAddons = [];
  let builderSuggestion = { title: '', items: [], total: 0 };

  /* Cached DOM Elements */
  const els = {
    scrollProgressBar: document.getElementById('scrollProgressBar'),
    headerCartCount: document.getElementById('headerCartCount'),
    openCartBtn: document.getElementById('openCartBtn'),
    mobileCartBar: document.getElementById('mobileCartBar'),
    mobileCartCountText: document.getElementById('mobileCartCountText'),
    mobileCartTotalText: document.getElementById('mobileCartTotalText'),
    mobileOpenCartBtn: document.getElementById('mobileOpenCartBtn'),

    heroShowcase: document.getElementById('heroShowcase'),
    heroDeck: document.getElementById('heroDeck'),
    deckActiveCard: document.getElementById('deckActiveCard'),
    deckMainImg: document.getElementById('deckMainImg'),
    deckBackLeftImg: document.getElementById('deckBackLeftImg'),
    deckBackRightImg: document.getElementById('deckBackRightImg'),
    deckKicker: document.getElementById('deckKicker'),
    deckTitle: document.getElementById('deckTitle'),
    deckPrice: document.getElementById('deckPrice'),
    deckInspectBtn: document.getElementById('deckInspectBtn'),
    deckJumpBtn: document.getElementById('deckJumpBtn'),
    deckPrevBtn: document.getElementById('deckPrevBtn'),
    deckNextBtn: document.getElementById('deckNextBtn'),
    deckDots: document.getElementById('deckDots'),

    filterBar: document.getElementById('filterBar'),
    filterIndicator: document.getElementById('filterIndicator'),
    catalogSearch: document.getElementById('catalogSearch'),
    catalogSort: document.getElementById('catalogSort'),
    catalogMeta: document.getElementById('catalogMeta'),
    catalogGrid: document.getElementById('catalogGrid'),
    catalogEmpty: document.getElementById('catalogEmpty'),
    resetFilterBtn: document.getElementById('resetFilterBtn'),

    eventTypeChoices: document.getElementById('eventTypeChoices'),
    guestRange: document.getElementById('guestRange'),
    guestCountOut: document.getElementById('guestCountOut'),
    themeSwatches: document.getElementById('themeSwatches'),
    selectedThemeName: document.getElementById('selectedThemeName'),
    addonList: document.getElementById('addonList'),
    summaryAccentBar: document.getElementById('summaryAccentBar'),
    summaryTitle: document.getElementById('summaryTitle'),
    summaryMeta: document.getElementById('summaryMeta'),
    summaryItems: document.getElementById('summaryItems'),
    summaryTotal: document.getElementById('summaryTotal'),
    addBuilderToCartBtn: document.getElementById('addBuilderToCartBtn'),
    builderWhatsAppLink: document.getElementById('builderWhatsAppLink'),

    bookingForm: document.getElementById('bookingForm'),
    formSuccess: document.getElementById('formSuccess'),
    formWhatsAppHref: document.getElementById('formWhatsAppHref'),
    copyFormMsgBtn: document.getElementById('copyFormMsgBtn'),

    cartBackdrop: document.getElementById('cartBackdrop'),
    cartDrawer: document.getElementById('cartDrawer'),
    closeCartBtn: document.getElementById('closeCartBtn'),
    cartDrawerBody: document.getElementById('cartDrawerBody'),
    cartEventDate: document.getElementById('cartEventDate'),
    cartEventArea: document.getElementById('cartEventArea'),
    cartTotalValue: document.getElementById('cartTotalValue'),
    cartWhatsAppBtn: document.getElementById('cartWhatsAppBtn'),
    copyCartBtn: document.getElementById('copyCartBtn'),
    clearCartBtn: document.getElementById('clearCartBtn'),

    flyerLightbox: document.getElementById('flyerLightbox'),
    lightboxBackdrop: document.getElementById('lightboxBackdrop'),
    closeLightboxBtn: document.getElementById('closeLightboxBtn'),
    lightboxPrevBtn: document.getElementById('lightboxPrevBtn'),
    lightboxNextBtn: document.getElementById('lightboxNextBtn'),
    lightboxImg: document.getElementById('lightboxImg'),
    lightboxKicker: document.getElementById('lightboxKicker'),
    lightboxTitle: document.getElementById('lightboxTitle'),
    lightboxPrice: document.getElementById('lightboxPrice'),
    lightboxFeatures: document.getElementById('lightboxFeatures'),
    lightboxNote: document.getElementById('lightboxNote'),
    lightboxAddBtn: document.getElementById('lightboxAddBtn'),

    toast: document.getElementById('toast'),
    confettiCanvas: document.getElementById('confettiCanvas')
  };

  /* ========================================================================
     Helpers
     ======================================================================== */
  function formatRM(value) {
    return `RM${Number(value).toLocaleString('en-MY')}`;
  }

  function escapeHTML(str) {
    return String(str).replace(/[&<>"']/g, (ch) => {
      const map = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
      return map[ch];
    });
  }

  function buildWhatsAppUrl(message) {
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  }

  function loadCart() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  function saveCart() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // Storage unavailable (private browsing)
    }
  }

  function showToast(message) {
    if (toastTimer) clearTimeout(toastTimer);
    els.toast.textContent = message;
    els.toast.hidden = false;
    requestAnimationFrame(() => {
      els.toast.classList.add('is-visible');
    });
    toastTimer = setTimeout(() => {
      els.toast.classList.remove('is-visible');
      setTimeout(() => {
        els.toast.hidden = true;
      }, 240);
    }, 2400);
  }

  async function copyText(text, successMsg) {
    try {
      await navigator.clipboard.writeText(text);
      showToast(successMsg);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      ta.remove();
      showToast(successMsg);
    }
  }

  /* ========================================================================
     Playful Confetti Burst (Canvas, Respects Reduced Motion)
     ======================================================================== */
  function fireConfetti(originX = window.innerWidth / 2, originY = window.innerHeight / 2) {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const canvas = els.confettiCanvas;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = window.innerWidth * dpr;
    canvas.height = window.innerHeight * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const colors = ['#ff5a5f', '#ffb703', '#129e63', '#2196f3', '#b89ed8'];
    const particles = Array.from({ length: 28 }, (_, i) => {
      const angle = (Math.PI * 2 * i) / 28 + (Math.random() - 0.5) * 0.4;
      const speed = 3.5 + Math.random() * 5.2;
      return {
        x: originX,
        y: originY,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 3.2,
        size: 5 + Math.random() * 5,
        color: colors[i % colors.length],
        rotation: Math.random() * Math.PI,
        vr: (Math.random() - 0.5) * 0.25,
        life: 1
      };
    });

    let frame = 0;
    function tick() {
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      let alive = false;
      particles.forEach((p) => {
        p.life -= 0.022;
        if (p.life <= 0) return;
        alive = true;
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.2;
        p.rotation += p.vr;

        ctx.save();
        ctx.globalAlpha = Math.max(0, p.life);
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotation);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.size / 2, -p.size / 3, p.size, p.size * 0.65);
        ctx.restore();
      });

      frame += 1;
      if (alive && frame < 75) {
        requestAnimationFrame(tick);
      } else {
        ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      }
    }
    requestAnimationFrame(tick);
  }

  /* ========================================================================
     Hero Layered Flyer Spotlight Deck + Gentle 3D Tilt
     ======================================================================== */
  function initHeroDeck() {
    const deckProducts = HERO_DECK_IDS.map((id) => PRODUCTS.find((p) => p.id === id)).filter(Boolean);

    els.deckDots.innerHTML = deckProducts
      .map(
        (prod, idx) =>
          `<button type="button" class="deck-dot ${idx === 0 ? 'is-active' : ''}" data-deck-idx="${idx}" aria-label="Papar ${escapeHTML(prod.title)}"></button>`
      )
      .join('');

    function renderDeck() {
      const active = deckProducts[deckIndex];
      const left = deckProducts[(deckIndex - 1 + deckProducts.length) % deckProducts.length];
      const right = deckProducts[(deckIndex + 1) % deckProducts.length];

      els.deckMainImg.src = active.image;
      els.deckMainImg.alt = active.alt;
      els.deckBackLeftImg.src = left.image;
      els.deckBackRightImg.src = right.image;
      els.deckKicker.textContent = `${active.categoryLabel} · ${active.tag}`;
      els.deckTitle.textContent = active.title;
      els.deckPrice.textContent = `${active.pricePrefix || ''}${formatRM(active.basePrice)}${active.variants.length > 1 ? '+' : ''}`;

      Array.from(els.deckDots.children).forEach((dot, idx) => {
        dot.classList.toggle('is-active', idx === deckIndex);
      });
    }

    function stepDeck(delta) {
      deckIndex = (deckIndex + delta + deckProducts.length) % deckProducts.length;
      renderDeck();
    }

    function startAutoplay() {
      stopAutoplay();
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      deckTimer = setInterval(() => stepDeck(1), 5000);
    }

    function stopAutoplay() {
      if (deckTimer) {
        clearInterval(deckTimer);
        deckTimer = null;
      }
    }

    els.deckPrevBtn.addEventListener('click', () => {
      stepDeck(-1);
      startAutoplay();
    });

    els.deckNextBtn.addEventListener('click', () => {
      stepDeck(1);
      startAutoplay();
    });

    els.deckDots.addEventListener('click', (e) => {
      const btn = e.target.closest('.deck-dot');
      if (!btn) return;
      deckIndex = Number(btn.dataset.deckIdx);
      renderDeck();
      startAutoplay();
    });

    els.deckInspectBtn.addEventListener('click', () => {
      const prod = deckProducts[deckIndex];
      openLightbox(PRODUCTS.findIndex((p) => p.id === prod.id));
    });

    els.deckJumpBtn.addEventListener('click', () => {
      const prod = deckProducts[deckIndex];
      openLightbox(PRODUCTS.findIndex((p) => p.id === prod.id));
    });

    // Subtle 3D tilt parallax on mouse move
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      els.heroShowcase.addEventListener('mouseenter', stopAutoplay);
      els.heroShowcase.addEventListener('mouseleave', () => {
        els.deckActiveCard.style.transform = '';
        startAutoplay();
      });

      els.heroDeck.addEventListener('mousemove', (e) => {
        const rect = els.heroDeck.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        els.deckActiveCard.style.transform = `rotateY(${x * 8}deg) rotateX(${-y * 8}deg)`;
      });
    }

    renderDeck();
    startAutoplay();
  }

  /* ========================================================================
     Filter Indicator Sliding Animation
     ======================================================================== */
  function updateFilterIndicator() {
    const activeTab = els.filterBar.querySelector('.filter-tab.is-active');
    if (!activeTab) return;
    const x = activeTab.offsetLeft - 5;
    els.filterIndicator.style.width = `${activeTab.offsetWidth}px`;
    els.filterIndicator.style.transform = `translate3d(${x}px, 0, 0)`;
  }

  /* ========================================================================
     Catalog Rendering & Filtering
     ======================================================================== */
  /* Featured Bento Layout Configuration (3-col Desktop & 2-col Mobile) */
  const BENTO_FEATURED = {
    'farmers-market': { span: 'wide', tone: 'mint', badge: 'Pilihan Utama Majlis Besar' },
    'meja-kerusi': { span: 'wide', tone: 'peach', badge: 'Set Combo Percuma Meja 4ft' },
    'soopa-airmyfun': { span: 'wide', tone: 'sky', badge: 'Tarikan Kanak-Kanak No.1' }
  };

  /* Balanced 6-row Desktop Bento order (15 items + 3 wide = 18 exact cells) */
  const BENTO_ORDER = [
    'farmers-market', 'rahmah-a',
    'rahmah-b', 'rahmah-c', 'candy-wall',
    'dessert-pkg-a', 'meja-kerusi',
    'dessert-pkg-b', 'dessert-pkg-c', 'welcome-mirror',
    'props-goodies', 'picnic-yellow', 'picnic-pastel',
    'soopa-airmyfun', 'soopa-dolphin'
  ];

  function getFilteredProducts() {
    const q = searchQuery.trim().toLowerCase();
    const list = PRODUCTS.filter((p) => {
      const matchCat = activeCategory === 'all' || p.category === activeCategory;
      const matchSearch =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.categoryLabel.toLowerCase().includes(q) ||
        p.tag.toLowerCase().includes(q);
      return matchCat && matchSearch;
    });

    if (sortMode === 'price-asc') {
      return [...list].sort((a, b) => a.basePrice - b.basePrice);
    }
    if (sortMode === 'price-desc') {
      return [...list].sort((a, b) => b.basePrice - a.basePrice);
    }
    return [...list].sort((a, b) => BENTO_ORDER.indexOf(a.id) - BENTO_ORDER.indexOf(b.id));
  }

  function getProductCartQty(productId) {
    return cart
      .filter((item) => item.key.startsWith(`${productId}::`))
      .reduce((sum, item) => sum + item.qty, 0);
  }

  function syncCardCartBadges() {
    els.catalogGrid.querySelectorAll('[data-add-product]').forEach((btn) => {
      const qty = getProductCartQty(btn.dataset.addProduct);
      btn.classList.toggle('is-added', qty > 0);
      btn.textContent = qty > 0 ? `✓ Troli (${qty})` : '+ Troli';
    });
  }

  function renderCatalog() {
    const filtered = getFilteredProducts();
    const isBentoOverview = activeCategory === 'all' && sortMode === 'featured' && !searchQuery.trim();
    els.catalogGrid.classList.toggle('is-bento-overview', isBentoOverview);
    els.catalogMeta.textContent = `Menunjukkan ${filtered.length} daripada ${PRODUCTS.length} pakej tersedia`;

    if (filtered.length === 0) {
      els.catalogGrid.innerHTML = '';
      els.catalogEmpty.hidden = false;
      return;
    }

    els.catalogEmpty.hidden = true;
    els.catalogGrid.innerHTML = filtered
      .map((product, renderIdx) => {
        const hasMultiple = product.variants.length > 1;
        const firstVariant = product.variants[0];
        const prodIndex = PRODUCTS.findIndex((p) => p.id === product.id);
        const featuredMeta = BENTO_FEATURED[product.id];
        const isWide = Boolean(featuredMeta) && isBentoOverview;
        const toneClass = featuredMeta && isBentoOverview ? ` bento-tone--${featuredMeta.tone}` : '';
        const wideClass = isWide ? ' bento-card--wide' : ' bento-card--standard';
        const qtyInCart = getProductCartQty(product.id);
        const isSingleOrphan = !isBentoOverview && filtered.length % 2 === 1 && renderIdx === filtered.length - 1;
        const orphanClass = isSingleOrphan ? ' bento-card--mobile-full' : '';

        return `
          <article
            class="product-card bento-card${wideClass}${toneClass}${orphanClass}"
            data-product-id="${product.id}"
            style="--stagger:${Math.min(renderIdx, 8)}"
          >
            <button
              type="button"
              class="product-media"
              data-open-lightbox="${prodIndex}"
              aria-label="Zum poster ${escapeHTML(product.title)}"
            >
              <img
                src="${product.image}"
                alt="${escapeHTML(product.alt)}"
                loading="${renderIdx < 4 ? 'eager' : 'lazy'}"
                decoding="async"
                referrerpolicy="no-referrer"
              />
              <span class="media-zoom-hint">Lihat Poster Penuh</span>
            </button>

            <div class="product-body">
              <p class="product-meta">
                ${featuredMeta && isBentoOverview ? `<span class="meta-spotlight">${escapeHTML(featuredMeta.badge)}</span> · ` : ''}${escapeHTML(product.categoryLabel)}${!isWide ? ` · ${escapeHTML(product.tag)}` : ''}
              </p>
              <h3 class="product-title">${escapeHTML(product.title)}</h3>
              <p class="product-desc">${escapeHTML(product.description)}</p>
              <ul class="product-features">
                ${product.features.map((f) => `<li>${escapeHTML(f)}</li>`).join('')}
              </ul>

              ${
                hasMultiple
                  ? `
                    <div class="variant-block">
                      <label class="variant-label" for="var-${product.id}">Pilih Pilihan:</label>
                      <select id="var-${product.id}" class="variant-select" data-variant-for="${product.id}">
                        ${product.variants
                          .map(
                            (v, idx) =>
                              `<option value="${idx}">${escapeHTML(v.label)} — ${formatRM(v.price)}</option>`
                          )
                          .join('')}
                      </select>
                    </div>
                  `
                  : ''
              }

              <div class="product-footer">
                <div class="product-price-wrap">
                  <span class="product-price-label">${product.pricePrefix ? 'Bermula' : 'Kadar Sewaan'}</span>
                  <strong class="product-price tabular" data-price-for="${product.id}">${formatRM(firstVariant.price)}</strong>
                </div>
                <button
                  type="button"
                  class="btn btn-primary card-add-btn${qtyInCart > 0 ? ' is-added' : ''}"
                  data-add-product="${product.id}"
                >
                  ${qtyInCart > 0 ? `✓ Troli (${qtyInCart})` : '+ Troli'}
                </button>
              </div>
            </div>
          </article>
        `;
      })
      .join('');
  }

  function initCatalogEvents() {
    els.filterBar.addEventListener('click', (e) => {
      const tab = e.target.closest('.filter-tab');
      if (!tab) return;
      activeCategory = tab.dataset.filter;

      els.filterBar.querySelectorAll('.filter-tab').forEach((btn) => {
        const isCurrent = btn === tab;
        btn.classList.toggle('is-active', isCurrent);
        btn.setAttribute('aria-selected', String(isCurrent));
      });

      updateFilterIndicator();
      renderCatalog();
    });

    els.catalogSearch.addEventListener('input', (e) => {
      searchQuery = e.target.value;
      renderCatalog();
    });

    els.catalogSort.addEventListener('change', (e) => {
      sortMode = e.target.value;
      renderCatalog();
    });

    els.resetFilterBtn.addEventListener('click', () => {
      activeCategory = 'all';
      searchQuery = '';
      sortMode = 'featured';
      els.catalogSearch.value = '';
      els.catalogSort.value = 'featured';
      els.filterBar.querySelectorAll('.filter-tab').forEach((btn) => {
        const isAll = btn.dataset.filter === 'all';
        btn.classList.toggle('is-active', isAll);
        btn.setAttribute('aria-selected', String(isAll));
      });
      updateFilterIndicator();
      renderCatalog();
    });

    // Delegate variant changes, quick view & add to cart
    els.catalogGrid.addEventListener('change', (e) => {
      const select = e.target.closest('[data-variant-for]');
      if (!select) return;
      const productId = select.dataset.variantFor;
      const product = PRODUCTS.find((p) => p.id === productId);
      const variant = product?.variants[Number(select.value)];
      const priceEl = els.catalogGrid.querySelector(`[data-price-for="${productId}"]`);
      if (variant && priceEl) {
        priceEl.textContent = formatRM(variant.price);
        priceEl.classList.remove('price-pop');
        void priceEl.offsetWidth;
        priceEl.classList.add('price-pop');
      }
    });

    els.catalogGrid.addEventListener('click', (e) => {
      const zoomBtn = e.target.closest('[data-open-lightbox]');
      if (zoomBtn) {
        openLightbox(Number(zoomBtn.dataset.openLightbox));
        return;
      }

      const addBtn = e.target.closest('[data-add-product]');
      if (addBtn) {
        const productId = addBtn.dataset.addProduct;
        const product = PRODUCTS.find((p) => p.id === productId);
        if (!product) return;
        const select = els.catalogGrid.querySelector(`[data-variant-for="${productId}"]`);
        const variantIdx = select ? Number(select.value) : 0;
        const variant = product.variants[variantIdx] || product.variants[0];
        const rect = addBtn.getBoundingClientRect();
        addToCart({
          key: `${product.id}::${variant.label}`,
          title: product.title,
          variantLabel: variant.label,
          price: variant.price,
          image: product.image
        });
        fireConfetti(rect.left + rect.width / 2, rect.top);
      }
    });

    window.addEventListener('resize', updateFilterIndicator);
  }

  /* ========================================================================
     Cart Drawer Management (Persisted in localStorage)
     ======================================================================== */
  function addToCart(item) {
    const existing = cart.find((c) => c.key === item.key);
    if (existing) {
      existing.qty += 1;
    } else {
      cart.push({ ...item, qty: 1 });
    }
    saveCart();
    renderCart();
    els.headerCartCount.classList.remove('is-pop');
    void els.headerCartCount.offsetWidth;
    els.headerCartCount.classList.add('is-pop');
    showToast(`Ditambah: ${item.title}`);
  }

  function getCartTotals() {
    const count = cart.reduce((sum, item) => sum + item.qty, 0);
    const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
    return { count, total };
  }

  function formatCartWhatsAppText() {
    const { total } = getCartTotals();
    const dateVal = els.cartEventDate.value || '(belum dipilih)';
    const areaVal = els.cartEventArea.value.trim() || '(belum dinyatakan)';
    const lines = [
      'Hai My Sepuluh Salju! Saya berminat untuk menempah pakej berikut:',
      ''
    ];
    cart.forEach((item, i) => {
      lines.push(
        `${i + 1}. ${item.title} (${item.variantLabel}) x${item.qty} = ${formatRM(item.price * item.qty)}`
      );
    });
    lines.push('');
    lines.push(`Anggaran Jumlah: ${formatRM(total)} (tidak termasuk caj pengangkutan)`);
    lines.push(`Tarikh Majlis: ${dateVal}`);
    lines.push(`Lokasi: ${areaVal}`);
    lines.push('Mohon semak kekosongan slot. Terima kasih!');
    return lines.join('\n');
  }

  function renderCart() {
    const { count, total } = getCartTotals();
    els.headerCartCount.textContent = String(count);
    els.cartTotalValue.textContent = formatRM(total);

    if (count > 0) {
      els.mobileCartBar.hidden = false;
      document.body.classList.add('has-mobile-cart');
      els.mobileCartCountText.textContent = `${count} item dalam troli`;
      els.mobileCartTotalText.textContent = formatRM(total);
    } else {
      els.mobileCartBar.hidden = true;
      document.body.classList.remove('has-mobile-cart');
    }

    if (cart.length === 0) {
      els.cartDrawerBody.innerHTML = `
        <div class="cart-empty">
          <strong>Troli anda masih kosong</strong>
          <p>Pilih mana-mana pakej daripada katalog atau kalkulator untuk dapatkan sebut harga pantas.</p>
        </div>
      `;
      els.cartWhatsAppBtn.href = buildWhatsAppUrl('Hai My Sepuluh Salju! Saya nak tanya kekosongan pakej majlis.');
      return;
    }

    els.cartDrawerBody.innerHTML = cart
      .map(
        (item, idx) => `
          <div class="cart-item">
            <img src="${item.image}" alt="" class="cart-item__img" referrerpolicy="no-referrer" />
            <div class="cart-item__content">
              <div class="cart-item__title">${escapeHTML(item.title)}</div>
              <div class="cart-item__variant">${escapeHTML(item.variantLabel)}</div>
              <div class="cart-item__controls">
                <div class="qty-control">
                  <button type="button" data-cart-dec="${idx}" aria-label="Kurang kuantiti">−</button>
                  <span>${item.qty}</span>
                  <button type="button" data-cart-inc="${idx}" aria-label="Tambah kuantiti">+</button>
                </div>
                <strong class="cart-item__price tabular">${formatRM(item.price * item.qty)}</strong>
              </div>
              <button type="button" class="cart-remove" data-cart-del="${idx}">Buang</button>
            </div>
          </div>
        `
      )
      .join('');

    els.cartWhatsAppBtn.href = buildWhatsAppUrl(formatCartWhatsAppText());
    syncCardCartBadges();
  }

  function openCart() {
    if (cartCloseTimer) {
      clearTimeout(cartCloseTimer);
      cartCloseTimer = null;
    }
    els.cartBackdrop.hidden = false;
    els.cartDrawer.hidden = false;
    requestAnimationFrame(() => {
      els.cartBackdrop.classList.add('is-open');
      els.cartDrawer.classList.add('is-open');
    });
    document.body.style.overflow = 'hidden';
  }

  function closeCart() {
    if (cartCloseTimer) clearTimeout(cartCloseTimer);
    els.cartBackdrop.classList.remove('is-open');
    els.cartDrawer.classList.remove('is-open');
    cartCloseTimer = setTimeout(() => {
      els.cartBackdrop.hidden = true;
      els.cartDrawer.hidden = true;
      document.body.style.overflow = '';
      cartCloseTimer = null;
    }, 280);
  }

  function initCartEvents() {
    els.openCartBtn.addEventListener('click', openCart);
    els.mobileOpenCartBtn.addEventListener('click', openCart);
    els.closeCartBtn.addEventListener('click', closeCart);
    els.cartBackdrop.addEventListener('click', closeCart);

    els.cartDrawerBody.addEventListener('click', (e) => {
      const inc = e.target.closest('[data-cart-inc]');
      const dec = e.target.closest('[data-cart-dec]');
      const del = e.target.closest('[data-cart-del]');

      if (inc) {
        cart[Number(inc.dataset.cartInc)].qty += 1;
      } else if (dec) {
        const idx = Number(dec.dataset.cartDec);
        cart[idx].qty -= 1;
        if (cart[idx].qty <= 0) cart.splice(idx, 1);
      } else if (del) {
        cart.splice(Number(del.dataset.cartDel), 1);
      } else {
        return;
      }
      saveCart();
      renderCart();
    });

    els.cartEventDate.addEventListener('input', renderCart);
    els.cartEventArea.addEventListener('input', renderCart);

    els.copyCartBtn.addEventListener('click', () => {
      if (cart.length === 0) {
        showToast('Troli masih kosong');
        return;
      }
      copyText(formatCartWhatsAppText(), 'Ringkasan troli berjaya disalin!');
    });

    els.clearCartBtn.addEventListener('click', () => {
      if (cart.length === 0) return;
      cart = [];
      saveCart();
      renderCart();
      showToast('Troli dikosongkan');
    });
  }

  /* ========================================================================
     Interactive Event Package Calculator
     ======================================================================== */
  function computeBuilderSuggestion() {
    let title = 'Set Ceria Hari Jadi';
    const items = [];

    if (builderEventType === 'birthday') {
      title = builderGuests > 120 ? 'Set Parti Ceria Keluarga Besar' : 'Set Ceria Hari Jadi';
      items.push({
        key: 'dessert-pkg-c',
        title: builderGuests > 120 ? 'Package A — Dessert Table' : 'Package C — Dessert Table',
        variantLabel: `Tema ${builderTheme.name}`,
        price: builderGuests > 120 ? 150 : 100,
        image: PRODUCTS.find((p) => p.id === (builderGuests > 120 ? 'dessert-pkg-a' : 'dessert-pkg-c')).image
      });
      items.push({
        key: 'soopa-dolphin',
        title: builderGuests > 100 ? 'Soopa Doopa — AirMyFun (Kolam Air)' : 'Soopa Doopa — Doctor Dolphin',
        variantLabel: 'Sewaan 12 Jam',
        price: builderGuests > 100 ? 180 : 150,
        image: PRODUCTS.find((p) => p.id === (builderGuests > 100 ? 'soopa-airmyfun' : 'soopa-dolphin')).image
      });
      if (builderGuests >= 60) {
        items.push({
          key: 'candy-wall',
          title: 'Rental Candy Wall',
          variantLabel: builderGuests >= 150 ? 'Jumbo Candy Wall' : 'Mini Candy Wall',
          price: builderGuests >= 150 ? 150 : 100,
          image: PRODUCTS.find((p) => p.id === 'candy-wall').image
        });
      }
    } else if (builderEventType === 'wedding') {
      title = builderGuests >= 200 ? 'Set Eksklusif Walimah' : 'Set Manis Pertunangan';
      items.push({
        key: 'welcome-mirror',
        title: 'Sewaan Props Welcome Mirror',
        variantLabel: `Tema ${builderTheme.name}`,
        price: 150,
        image: PRODUCTS.find((p) => p.id === 'welcome-mirror').image
      });
      items.push({
        key: 'dessert-pkg-a',
        title: builderGuests >= 100 ? 'Package A — Dessert Table' : 'Pakej Dessert Rahmah C',
        variantLabel: 'Meja Dessert Utama',
        price: builderGuests >= 100 ? 150 : 60,
        image: PRODUCTS.find((p) => p.id === (builderGuests >= 100 ? 'dessert-pkg-a' : 'rahmah-c')).image
      });
      if (builderGuests >= 120) {
        items.push({
          key: 'farmers-market',
          title: 'Sewaan Farmers Market (Sayuran)',
          variantLabel: builderGuests >= 350 ? 'Pakej C (300–600 pax)' : 'Pakej A (100–200 pax)',
          price: builderGuests >= 350 ? 850 : 650,
          image: PRODUCTS.find((p) => p.id === 'farmers-market').image
        });
      } else {
        items.push({
          key: 'meja-kerusi',
          title: 'Sewaan Meja & Kerusi + Combo',
          variantLabel: `Combo 4 Meja 6ft + 24 Kerusi (${builderTheme.name})`,
          price: 220,
          image: PRODUCTS.find((p) => p.id === 'meja-kerusi').image
        });
      }
    } else if (builderEventType === 'picnic') {
      title = 'Set Picnic Santai Taman Tasik';
      items.push({
        key: 'picnic-pastel',
        title: 'Picnic Deco — Taiping Lake Garden',
        variantLabel: `Slot Pagi 2 Jam · Tema ${builderTheme.name}`,
        price: 80,
        image: PRODUCTS.find((p) => p.id === 'picnic-pastel').image
      });
      if (builderGuests >= 20) {
        items.push({
          key: 'rahmah-a',
          title: 'Pakej Dessert Rahmah A',
          variantLabel: 'Tambahan Meja Kek & Kuih',
          price: 60,
          image: PRODUCTS.find((p) => p.id === 'rahmah-a').image
        });
      }
    } else {
      title = 'Set Rewang & Hari Keluarga';
      const comboPrice = builderGuests >= 200 ? 260 : 220;
      items.push({
        key: 'meja-kerusi',
        title: 'Sewaan Meja & Kerusi + Combo',
        variantLabel: builderGuests >= 200 ? `Combo 4 Meja + 32 Kerusi (${builderTheme.name})` : `Combo 4 Meja + 24 Kerusi (${builderTheme.name})`,
        price: comboPrice,
        image: PRODUCTS.find((p) => p.id === 'meja-kerusi').image
      });
      if (builderGuests >= 150) {
        items.push({
          key: 'farmers-market',
          title: 'Sewaan Farmers Market (Sayuran)',
          variantLabel: builderGuests >= 500 ? 'Pakej D (700–1000 pax)' : 'Pakej B (200–300 pax)',
          price: builderGuests >= 500 ? 1000 : 750,
          image: PRODUCTS.find((p) => p.id === 'farmers-market').image
        });
      } else {
        items.push({
          key: 'props-goodies',
          title: 'Props Goodies / Farmers Market',
          variantLabel: 'Signage: Goodies Station',
          price: 150,
          image: PRODUCTS.find((p) => p.id === 'props-goodies').image
        });
      }
    }

    builderAddons.forEach((addon) => {
      items.push({
        key: addon.id,
        title: addon.name,
        variantLabel: 'Add-On Pilihan',
        price: addon.price,
        image: PRODUCTS.find((p) => p.id === 'meja-kerusi').image
      });
    });

    const total = items.reduce((s, item) => s + item.price, 0);
    builderSuggestion = { title, items, total };

    els.summaryAccentBar.style.backgroundColor = builderTheme.hex;
    els.summaryTitle.textContent = title;
    els.summaryMeta.textContent = `${builderGuests} tetamu · Tema ${builderTheme.name}`;
    els.selectedThemeName.textContent = builderTheme.name;
    els.guestCountOut.textContent = `${builderGuests} tetamu`;

    els.summaryItems.innerHTML = items
      .map(
        (item) => `
          <li>
            <span>${escapeHTML(item.title)}</span>
            <strong>${formatRM(item.price)}</strong>
          </li>
        `
      )
      .join('');

    els.summaryTotal.textContent = formatRM(total);

    const waMsg = [
      `Hai My Sepuluh Salju! Saya guna kalkulator bajet di laman web:`,
      `• Cadangan: ${title}`,
      `• Tetamu: ${builderGuests} pax`,
      `• Tema Warna: ${builderTheme.name}`,
      '',
      ...items.map((it) => `- ${it.title} (${formatRM(it.price)})`),
      '',
      `Anggaran Jumlah: ${formatRM(total)} (belum termasuk caj pengangkutan). Boleh saya semak slot?`
    ].join('\n');
    els.builderWhatsAppLink.href = buildWhatsAppUrl(waMsg);
  }

  function initBuilder() {
    els.themeSwatches.innerHTML = THEMES.map(
      (t) => `
        <button
          type="button"
          class="swatch-btn ${t.name === builderTheme.name ? 'is-selected' : ''}"
          data-theme-name="${t.name}"
          role="radio"
          aria-checked="${t.name === builderTheme.name}"
        >
          <span class="swatch-dot" style="background:${t.hex}"></span>
          <span>${t.name}</span>
        </button>
      `
    ).join('');

    els.eventTypeChoices.addEventListener('click', (e) => {
      const btn = e.target.closest('.choice-card');
      if (!btn) return;
      builderEventType = btn.dataset.event;
      els.eventTypeChoices.querySelectorAll('.choice-card').forEach((card) => {
        card.classList.toggle('is-selected', card === btn);
      });
      computeBuilderSuggestion();
    });

    els.guestRange.addEventListener('input', (e) => {
      builderGuests = Number(e.target.value);
      computeBuilderSuggestion();
    });

    els.themeSwatches.addEventListener('click', (e) => {
      const btn = e.target.closest('.swatch-btn');
      if (!btn) return;
      const found = THEMES.find((t) => t.name === btn.dataset.themeName);
      if (!found) return;
      builderTheme = found;
      els.themeSwatches.querySelectorAll('.swatch-btn').forEach((sw) => {
        const selected = sw === btn;
        sw.classList.toggle('is-selected', selected);
        sw.setAttribute('aria-checked', String(selected));
      });
      computeBuilderSuggestion();
    });

    els.addonList.addEventListener('change', () => {
      builderAddons = Array.from(els.addonList.querySelectorAll('input:checked')).map((input) => ({
        id: input.dataset.addonId,
        name: input.dataset.name,
        price: Number(input.dataset.price)
      }));
      computeBuilderSuggestion();
    });

    els.addBuilderToCartBtn.addEventListener('click', (e) => {
      builderSuggestion.items.forEach((item) => {
        addToCart({
          key: `builder::${item.key}::${item.variantLabel}`,
          title: item.title,
          variantLabel: item.variantLabel,
          price: item.price,
          image: item.image
        });
      });
      const rect = e.currentTarget.getBoundingClientRect();
      fireConfetti(rect.left + rect.width / 2, rect.top);
      openCart();
    });

    computeBuilderSuggestion();
  }

  /* ========================================================================
     Full-Resolution Flyer Lightbox
     ======================================================================== */
  function openLightbox(index) {
    lightboxIndex = (index + PRODUCTS.length) % PRODUCTS.length;
    const prod = PRODUCTS[lightboxIndex];
    els.lightboxImg.src = prod.image;
    els.lightboxImg.alt = prod.alt;
    els.lightboxKicker.textContent = `${prod.categoryLabel} · ${prod.tag}`;
    els.lightboxTitle.textContent = prod.title;
    els.lightboxPrice.textContent = `${prod.pricePrefix || ''}${formatRM(prod.basePrice)}${prod.variants.length > 1 ? '+' : ''}`;
    els.lightboxFeatures.innerHTML = prod.features.map((f) => `<li>${escapeHTML(f)}</li>`).join('');
    els.lightboxNote.textContent = prod.note;
    els.flyerLightbox.hidden = false;
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    els.flyerLightbox.hidden = true;
    document.body.style.overflow = '';
  }

  function initLightboxEvents() {
    els.closeLightboxBtn.addEventListener('click', closeLightbox);
    els.lightboxBackdrop.addEventListener('click', closeLightbox);
    els.lightboxPrevBtn.addEventListener('click', () => openLightbox(lightboxIndex - 1));
    els.lightboxNextBtn.addEventListener('click', () => openLightbox(lightboxIndex + 1));

    els.lightboxAddBtn.addEventListener('click', (e) => {
      const prod = PRODUCTS[lightboxIndex];
      const variant = prod.variants[0];
      addToCart({
        key: `${prod.id}::${variant.label}`,
        title: prod.title,
        variantLabel: variant.label,
        price: variant.price,
        image: prod.image
      });
      const rect = e.currentTarget.getBoundingClientRect();
      fireConfetti(rect.left + rect.width / 2, rect.top);
      closeLightbox();
    });

    document.addEventListener('keydown', (e) => {
      if (!els.flyerLightbox.hidden) {
        if (e.key === 'Escape') closeLightbox();
        if (e.key === 'ArrowLeft') openLightbox(lightboxIndex - 1);
        if (e.key === 'ArrowRight') openLightbox(lightboxIndex + 1);
      } else if (!els.cartDrawer.hidden && e.key === 'Escape') {
        closeCart();
      }
    });
  }

  /* ========================================================================
     Validated Quick Booking Form
     ======================================================================== */
  function initBookingForm() {
    let lastFormattedMsg = '';

    els.bookingForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('custName').value.trim();
      const phone = document.getElementById('custPhone').value.trim();
      const date = document.getElementById('eventDate').value.trim();
      const location = document.getElementById('eventLocation').value.trim();
      const notes = document.getElementById('eventNotes').value.trim();

      const errName = document.getElementById('errName');
      const errPhone = document.getElementById('errPhone');
      const errDate = document.getElementById('errDate');
      const errLocation = document.getElementById('errLocation');

      errName.textContent = '';
      errPhone.textContent = '';
      errDate.textContent = '';
      errLocation.textContent = '';

      let valid = true;
      if (name.length < 2) {
        errName.textContent = 'Sila masukkan nama anda.';
        valid = false;
      }
      const digits = phone.replace(/\D/g, '');
      if (digits.length < 9 || digits.length > 13) {
        errPhone.textContent = 'Masukkan nombor telefon yang sah (cth: 012-3456789).';
        valid = false;
      }
      if (!date) {
        errDate.textContent = 'Sila pilih tarikh majlis.';
        valid = false;
      }
      if (location.length < 2) {
        errLocation.textContent = 'Sila nyatakan lokasi atau kawasan majlis.';
        valid = false;
      }

      if (!valid) {
        showToast('Sila lengkapkan maklumat yang diperlukan');
        return;
      }

      lastFormattedMsg = [
        'Hai My Sepuluh Salju! Saya ingin semak slot & sebut harga:',
        `Nama: ${name}`,
        `No. Telefon: ${phone}`,
        `Tarikh Majlis: ${date}`,
        `Lokasi: ${location}`,
        notes ? `Pakej / Nota: ${notes}` : 'Pakej / Nota: Mohon cadangan pakej sesuai.'
      ].join('\n');

      els.formWhatsAppHref.href = buildWhatsAppUrl(lastFormattedMsg);
      els.formSuccess.hidden = false;
      const rect = els.bookingForm.getBoundingClientRect();
      fireConfetti(rect.left + rect.width / 2, rect.top + 80);
      showToast('Mesej tempahan siap dihantar ke WhatsApp!');
    });

    els.copyFormMsgBtn.addEventListener('click', () => {
      if (lastFormattedMsg) {
        copyText(lastFormattedMsg, 'Mesej tempahan berjaya disalin!');
      }
    });
  }

  /* ========================================================================
     Scroll Progress Hairline, Active Nav, Count-Up & Smart Reveals
     ======================================================================== */
  function initTrustCountUp() {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const items = document.querySelectorAll('.trust-value');
    items.forEach((el) => {
      const text = el.textContent.trim();
      const match = text.match(/^(RM)?(\d+)$/);
      if (!match) return;
      const prefix = match[1] || '';
      const target = Number(match[2]);
      const duration = 850;
      const start = performance.now();

      function step(now) {
        const t = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - t, 3);
        const current = Math.round(target * eased);
        el.textContent = `${prefix}${current}`;
        if (t < 1) {
          requestAnimationFrame(step);
        } else {
          el.textContent = text;
        }
      }
      requestAnimationFrame(step);
    });
  }

  function initScrollEffects() {
    const header = document.getElementById('topHeader');
    let ticking = false;
    function updateProgress() {
      const scrollY = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = docHeight > 0 ? Math.min(1, Math.max(0, scrollY / docHeight)) : 0;
      els.scrollProgressBar.style.transform = `scaleX(${ratio})`;
      if (header) header.classList.toggle('is-scrolled', scrollY > 18);
      ticking = false;
    }

    window.addEventListener(
      'scroll',
      () => {
        if (!ticking) {
          requestAnimationFrame(updateProgress);
          ticking = true;
        }
      },
      { passive: true }
    );
    updateProgress();

    const reveals = document.querySelectorAll('.reveal');
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) {
      reveals.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -32px 0px' }
    );

    reveals.forEach((el) => observer.observe(el));

    // Active nav link tracking on scroll
    const navLinks = Array.from(document.querySelectorAll('.main-nav .nav-link'));
    const sections = navLinks
      .map((link) => document.querySelector(link.getAttribute('href')))
      .filter(Boolean);

    if (sections.length > 0) {
      const navObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const id = `#${entry.target.id}`;
              navLinks.forEach((link) => {
                link.classList.toggle('is-active', link.getAttribute('href') === id);
              });
            }
          });
        },
        { rootMargin: '-38% 0px -52% 0px', threshold: 0 }
      );
      sections.forEach((sec) => navObserver.observe(sec));
    }

    initTrustCountUp();
  }

  /* ========================================================================
     Boot Application
     ======================================================================== */
  function init() {
    initHeroDeck();
    renderCatalog();
    initCatalogEvents();
    requestAnimationFrame(updateFilterIndicator);
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => requestAnimationFrame(updateFilterIndicator));
    }
    initBuilder();
    renderCart();
    initCartEvents();
    initLightboxEvents();
    initBookingForm();
    initScrollEffects();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
