/**
 * KOLD ATELIER — Winter '26 Interactive Storefront & Visual Animation Engine
 * Handles: Preloader, Frost Particle Canvas, Custom Magnetic Cursor,
 * 3D Kinetic Hoodie Stage, Filterable Catalog, Cart & Wishlist Drawers,
 * Quick View Modal, Search Overlay, Currency Conversion, and Checkout.
 */

(() => {
  'use strict';

  /* ========================================================================
     1. PRODUCT DATA & TRENDING HOODIES CONFIG
     ======================================================================== */
  const PRODUCTS = [
    {
      id: 1,
      name: 'Acid-Wash Sage Boxy Hoodie',
      category: 'hoodies',
      priceINR: 5890,
      compareINR: 7200,
      gsm: 520,
      tempRating: 'Down to -8°C',
      fit: 'Oversized Boxy',
      badge: 'TRENDING #01',
      badgeDark: true,
      image: 'assets/images/hoodie-sage.jpg',
      imgFilter: 'none',
      glow: 'rgba(111, 124, 110, 0.36)',
      colors: ['#6f7c6e', '#232629', '#eae6df'],
      description:
        'Cut from custom-milled 520 GSM French terry with an enzyme acid-wash sage patina, zero-drawstring structured double hood, and raw distressed rib hem.',
      hotspots: [
        { title: 'Double-Lined Hood', desc: '1040 GSM combined crown • Zero drawstrings' },
        { title: 'Acid-Washed Terry', desc: 'Mineral enzyme tumbled for vintage depth' },
        { title: 'Raw Distressed Hem', desc: 'Heavy 2x2 rib knit with boxy cropped drape' }
      ],
      inStage: true
    },
    {
      id: 2,
      name: 'Oat-Milk Sherpa Half-Zip Hoodie',
      category: 'hoodies',
      priceINR: 6490,
      compareINR: 7800,
      gsm: 560,
      tempRating: 'Down to -12°C',
      fit: 'Relaxed Funnel',
      badge: 'VIRAL DROP',
      badgeDark: true,
      image: 'assets/images/hoodie-cream.jpg',
      imgFilter: 'none',
      glow: 'rgba(218, 205, 184, 0.45)',
      colors: ['#e8e1d5', '#4a372d', '#1c1e22'],
      description:
        'Ultra-plush 560 GSM sherpa-fleece half-zip crafted in warm oat-milk cream with a high wind-blocking funnel neck and brushed silver zipper pull.',
      hotspots: [
        { title: 'Sculpted Funnel Neck', desc: 'High storm collar locks in body warmth' },
        { title: 'Brushed Silver Zip', desc: 'Custom engraved YKK Excella hardware' },
        { title: 'High-Pile Sherpa Loft', desc: '560 GSM double-sided thermal fleece' }
      ],
      inStage: true
    },
    {
      id: 3,
      name: 'Glacier Ice Two-Way Zip Hoodie',
      category: 'hoodies',
      priceINR: 6190,
      compareINR: 7490,
      gsm: 540,
      tempRating: 'Down to -10°C',
      fit: 'Boxy Full-Zip',
      badge: 'NEW SEASON',
      badgeDark: false,
      image: 'assets/images/hoodie-glacier.jpg',
      imgFilter: 'none',
      glow: 'rgba(138, 166, 190, 0.42)',
      colors: ['#9fb8cc', '#20242a', '#cfd8df'],
      description:
        'Engineered in frosty glacier blue with a custom two-way brushed steel zipper for layered street styling and reinforced triple-stitched drop shoulders.',
      hotspots: [
        { title: 'Two-Way Steel Zip', desc: 'Dual slider allows bottom-up flare styling' },
        { title: 'Drop-Shoulder Cut', desc: 'Architectural sleeve volume for layering' },
        { title: '540 GSM Fleece Core', desc: 'Wind-resistant tight exterior cotton knit' }
      ],
      inStage: true
    },
    {
      id: 4,
      name: 'Onyx Mineral Charcoal Hoodie',
      category: 'hoodies',
      priceINR: 5790,
      compareINR: 6990,
      gsm: 520,
      tempRating: 'Down to -8°C',
      fit: 'Oversized Boxy',
      badge: 'ESSENTIAL',
      badgeDark: true,
      image: 'assets/images/hoodie-sage.jpg',
      imgFilter: 'grayscale(1) contrast(1.16) brightness(0.84)',
      glow: 'rgba(65, 70, 78, 0.36)',
      colors: ['#242629', '#4a4e54', '#111214'],
      description:
        'Sun-faded charcoal onyx wash on 520 GSM heavyweight loopback cotton. Minimalist tonal flatlock seams and an unshakeable boxy silhouette.',
      hotspots: [
        { title: 'Zero-Sag Hood Crown', desc: 'Holds sculptural shape over coats' },
        { title: 'Mineral Charcoal Dye', desc: 'Garment-dyed for subtle seam highs/lows' },
        { title: 'Heavy Ribbed Cuffs', desc: 'Zero-stretch recovery retention' }
      ],
      inStage: true
    },
    {
      id: 5,
      name: 'Obsidian Down Puffer & Layer',
      category: 'outerwear',
      priceINR: 12990,
      compareINR: 15500,
      gsm: 700,
      tempRating: 'Down to -18°C',
      fit: 'Cropped Architectural',
      badge: '-18°C RATED',
      badgeDark: true,
      image: 'assets/images/lookbook-courtyard.jpg',
      imgFilter: 'none',
      glow: 'rgba(30, 34, 42, 0.35)',
      colors: ['#15171c', '#5b616b'],
      description:
        '700-fill RDS-certified down baffles wrapped in matte windproof ripstop nylon, styled to layer effortlessly over 520 GSM hoodies.',
      inStage: false
    },
    {
      id: 6,
      name: 'Heather Alpaca Sweater & Beanie',
      category: 'knitwear',
      priceINR: 7490,
      compareINR: 8900,
      gsm: 480,
      tempRating: 'Down to -10°C',
      fit: 'Cozy Relaxed',
      badge: '2-PIECE SET',
      badgeDark: false,
      image: 'assets/images/knit-oatmeal.jpg',
      imgFilter: 'none',
      glow: 'rgba(198, 184, 162, 0.4)',
      colors: ['#d6cab8', '#8c7e6d'],
      description:
        'Brushed Peruvian alpaca and extra-fine merino wool chunky knit sweater bundled with a matching heavyweight ribbed fisherman beanie.',
      inStage: false
    },
    {
      id: 7,
      name: 'Espresso Mocha Fleece Hoodie',
      category: 'hoodies',
      priceINR: 5990,
      compareINR: 7190,
      gsm: 530,
      tempRating: 'Down to -9°C',
      fit: 'Boxy Drop',
      badge: 'LIMITED',
      badgeDark: true,
      image: 'assets/images/hoodie-cream.jpg',
      imgFilter: 'sepia(0.52) hue-rotate(-14deg) saturate(1.1) brightness(0.72) contrast(1.12)',
      glow: 'rgba(92, 66, 52, 0.38)',
      colors: ['#4a372d', '#735748', '#d9cfc5'],
      description:
        'Deep roasted espresso finish over plush heavyweight fleece. Pairs effortlessly with bone cargos or charcoal wool trousers.',
      hotspots: [
        { title: 'Mock-Neck Overlap', desc: 'Extra wind seal under the chin' },
        { title: 'Espresso Enzyme Wash', desc: 'Rich earthy matte tone' },
        { title: '530 GSM Plush Interior', desc: 'Soft brushed thermal lining' }
      ],
      inStage: true
    },
    {
      id: 8,
      name: 'Nordic Trench & Hoodie Capsule',
      category: 'outerwear',
      priceINR: 14490,
      compareINR: 17200,
      gsm: 640,
      tempRating: 'Down to -15°C',
      fit: 'Tailored Oversized',
      badge: 'RUNWAY PICK',
      badgeDark: true,
      image: 'assets/images/hero-winter.jpg',
      imgFilter: 'none',
      glow: 'rgba(110, 122, 136, 0.35)',
      colors: ['#2b2d31', '#6d737c'],
      description:
        'Double-faced Italian brushed wool overcoat engineered with generous armholes to drape cleanly over heavyweight hoodies.',
      inStage: false
    },
    {
      id: 9,
      name: 'Frost Slate Thermal Zip Hoodie',
      category: 'hoodies',
      priceINR: 6290,
      compareINR: 7490,
      gsm: 540,
      tempRating: 'Down to -10°C',
      fit: 'Boxy Full-Zip',
      badge: 'BACK IN STOCK',
      badgeDark: false,
      image: 'assets/images/hoodie-glacier.jpg',
      imgFilter: 'grayscale(0.7) contrast(1.1) brightness(0.88)',
      glow: 'rgba(130, 140, 152, 0.35)',
      colors: ['#7a828c', '#1c1e22'],
      description:
        'Cool slate-grey iteration of our bestselling two-way zip hoodie with storm-sealed rib cuffs and deep kangaroo pockets.',
      inStage: false
    },
    {
      id: 10,
      name: 'Charcoal Ribbed Merino Knit Set',
      category: 'knitwear',
      priceINR: 7890,
      compareINR: 9200,
      gsm: 500,
      tempRating: 'Down to -12°C',
      fit: 'Relaxed Knit',
      badge: 'ARCHIVE',
      badgeDark: true,
      image: 'assets/images/knit-oatmeal.jpg',
      imgFilter: 'grayscale(1) contrast(1.22) brightness(0.78)',
      glow: 'rgba(60, 62, 68, 0.35)',
      colors: ['#2a2c30', '#5a5e66'],
      description:
        'Monochrome charcoal ribbed merino pullover & beanie set with zero-itch brushed finish for crisp city mornings.',
      inStage: false
    },
    {
      id: 11,
      name: 'Glacier Storm Shell Anorak',
      category: 'outerwear',
      priceINR: 10990,
      compareINR: 13200,
      gsm: 580,
      tempRating: 'Down to -14°C',
      fit: 'Technical Boxy',
      badge: 'WATERPROOF',
      badgeDark: false,
      image: 'assets/images/hoodie-glacier.jpg',
      imgFilter: 'saturate(0.65) contrast(1.14) brightness(0.92)',
      glow: 'rgba(138, 166, 190, 0.35)',
      colors: ['#95a8b8', '#1f2328'],
      description:
        'Seam-taped windproof winter shell with fleece-lined collar and articulated sleeves built for sleet and snow.',
      inStage: false
    },
    {
      id: 12,
      name: 'Alpine Bouclé Heavy Pullover',
      category: 'knitwear',
      priceINR: 6890,
      compareINR: 8100,
      gsm: 490,
      tempRating: 'Down to -9°C',
      fit: 'Cloud Oversized',
      badge: 'COZY PICK',
      badgeDark: false,
      image: 'assets/images/hoodie-cream.jpg',
      imgFilter: 'saturate(0.7) brightness(1.02) contrast(1.04)',
      glow: 'rgba(224, 214, 198, 0.42)',
      colors: ['#efeae1', '#b7aa99'],
      description:
        'Lofty bouclé winter fleece sweater blending merino wool softness with a clean minimalist silhouette.',
      inStage: false
    }
  ];

  /* ========================================================================
     2. STATE & STORAGE
     ======================================================================== */
  function safeGetStorage(key, fallback) {
    try {
      return JSON.parse(localStorage.getItem(key) || fallback);
    } catch {
      return JSON.parse(fallback);
    }
  }

  const state = {
    currency: 'INR', // 'INR' | 'USD'
    fxRateUSD: 0.012, // ~1 INR = 0.012 USD
    activeCategory: 'all',
    searchQuery: '',
    sortBy: 'featured',
    stageIndex: 0,
    stageSize: 'M',
    isLevitating: true,
    isZoomed: false,
    promoApplied: false,
    cart: safeGetStorage('kold_cart_v1', '[]'),
    wishlist: safeGetStorage('kold_wish_v1', '[]')
  };

  const stageHoodies = PRODUCTS.filter((p) => p.inStage);

  /* ========================================================================
     3. DOM REFERENCES
     ======================================================================== */
  const el = {
    preloader: document.getElementById('preloader'),
    preloaderFill: document.getElementById('preloaderFill'),
    preloaderCount: document.getElementById('preloaderCount'),
    header: document.getElementById('siteHeader'),
    heroBgImg: document.getElementById('heroBgImg'),
    frostCanvas: document.getElementById('frost-canvas'),
    cursorDot: document.getElementById('cursorDot'),
    cursorRing: document.getElementById('cursorRing'),
    cursorLabel: document.getElementById('cursorLabel'),
    currencyToggle: document.getElementById('currencyToggle'),
    currencyCode: document.getElementById('currencyCode'),

    // Stage
    kineticStage: document.getElementById('kineticStage'),
    stageAura: document.getElementById('stageAura'),
    stageHoodieWrap: document.getElementById('stageHoodieWrap'),
    stageHoodieFloat: document.getElementById('stageHoodieFloat'),
    stageHoodieImg: document.getElementById('stageHoodieImg'),
    stageHoodieTabs: document.getElementById('stageHoodieTabs'),
    stageEditionTag: document.getElementById('stageEditionTag'),
    stageTitle: document.getElementById('stageTitle'),
    stagePrice: document.getElementById('stagePrice'),
    stageDescription: document.getElementById('stageDescription'),
    stageWeightBadge: document.getElementById('stageWeightBadge'),
    stageGsmVal: document.getElementById('stageGsmVal'),
    stageTempVal: document.getElementById('stageTempVal'),
    stageFitVal: document.getElementById('stageFitVal'),
    stageSizePills: document.getElementById('stageSizePills'),
    stageAddToBagBtn: document.getElementById('stageAddToBagBtn'),
    stageWishlistBtn: document.getElementById('stageWishlistBtn'),
    toggleLevitateBtn: document.getElementById('toggleLevitateBtn'),
    levitateLabel: document.getElementById('levitateLabel'),
    zoomStageBtn: document.getElementById('zoomStageBtn'),

    // Catalog
    categoryFilters: document.getElementById('categoryFilters'),
    catalogSearchInput: document.getElementById('catalogSearchInput'),
    sortSelect: document.getElementById('sortSelect'),
    productGrid: document.getElementById('productGrid'),

    // Drawers & Modals
    drawerBackdrop: document.getElementById('drawerBackdrop'),
    cartDrawer: document.getElementById('cartDrawer'),
    wishlistDrawer: document.getElementById('wishlistDrawer'),
    openCartBtn: document.getElementById('openCartBtn'),
    closeCartBtn: document.getElementById('closeCartBtn'),
    openWishlistBtn: document.getElementById('openWishlistBtn'),
    closeWishlistBtn: document.getElementById('closeWishlistBtn'),
    cartBadge: document.getElementById('cartBadge'),
    wishlistBadge: document.getElementById('wishlistBadge'),
    drawerCartCount: document.getElementById('drawerCartCount'),
    cartItemsContainer: document.getElementById('cartItemsContainer'),
    wishlistContainer: document.getElementById('wishlistContainer'),
    shippingProgressText: document.getElementById('shippingProgressText'),
    shippingBarFill: document.getElementById('shippingBarFill'),
    promoInput: document.getElementById('promoInput'),
    applyPromoBtn: document.getElementById('applyPromoBtn'),
    cartSubtotal: document.getElementById('cartSubtotal'),
    discountRow: document.getElementById('discountRow'),
    cartDiscount: document.getElementById('cartDiscount'),
    cartTotal: document.getElementById('cartTotal'),
    checkoutBtn: document.getElementById('checkoutBtn'),

    // Modals & Overlays
    quickViewModal: document.getElementById('quickViewModal'),
    quickViewContent: document.getElementById('quickViewContent'),
    closeQuickViewBtn: document.getElementById('closeQuickViewBtn'),
    checkoutModal: document.getElementById('checkoutModal'),
    closeCheckoutBtn: document.getElementById('closeCheckoutBtn'),
    finishCheckoutBtn: document.getElementById('finishCheckoutBtn'),
    checkoutSummaryMsg: document.getElementById('checkoutSummaryMsg'),
    searchOverlay: document.getElementById('searchOverlay'),
    openSearchBtn: document.getElementById('openSearchBtn'),
    closeSearchBtn: document.getElementById('closeSearchBtn'),
    overlaySearchInput: document.getElementById('overlaySearchInput'),
    overlaySearchResults: document.getElementById('overlaySearchResults'),

    // Misc
    heroQuickViewBtn: document.getElementById('heroQuickViewBtn'),
    shopLookBtn: document.getElementById('shopLookBtn'),
    newsletterForm: document.getElementById('newsletterForm'),
    backToTopBtn: document.getElementById('backToTopBtn'),
    toastContainer: document.getElementById('toastContainer')
  };

  /* ========================================================================
     4. UTILITIES (Currency, Storage, Toasts)
     ======================================================================== */
  function formatPrice(inrAmount) {
    if (state.currency === 'USD') {
      const usd = Math.round(inrAmount * state.fxRateUSD);
      return `$${usd.toLocaleString('en-US')}`;
    }
    return `₹${Math.round(inrAmount).toLocaleString('en-IN')}`;
  }

  function saveState() {
    try {
      localStorage.setItem('kold_cart_v1', JSON.stringify(state.cart));
      localStorage.setItem('kold_wish_v1', JSON.stringify(state.wishlist));
    } catch {
      // Ignore storage restrictions on strict file:// origins
    }
  }

  function showToast(message, icon = '✦') {
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerHTML = `<span style="color: var(--accent-ice);">${icon}</span><span>${message}</span>`;
    el.toastContainer.appendChild(toast);
    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateY(10px)';
      toast.style.transition = 'all 0.3s ease';
      setTimeout(() => toast.remove(), 320);
    }, 2600);
  }

  /* ========================================================================
     5. PRELOADER CURTAIN
     ======================================================================== */
  function runPreloader() {
    let progress = 0;
    const interval = setInterval(() => {
      progress += Math.floor(Math.random() * 18) + 12;
      if (progress >= 100) {
        progress = 100;
        clearInterval(interval);
        el.preloaderFill.style.width = '100%';
        el.preloaderCount.textContent = "LOADING WINTER DROP '26 — 100%";
        setTimeout(() => {
          el.preloader.classList.add('is-done');
          document.body.classList.add('is-ready');
        }, 260);
      } else {
        el.preloaderFill.style.width = `${progress}%`;
        el.preloaderCount.textContent = `LOADING WINTER DROP '26 — ${progress}%`;
      }
    }, 75);
  }

  /* ========================================================================
     6. ATMOSPHERIC FROST PARTICLE CANVAS (Hero Snow & Drifting Motes)
     ======================================================================== */
  function initFrostCanvas() {
    const canvas = el.frostCanvas;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let width = (canvas.width = canvas.offsetWidth);
    let height = (canvas.height = canvas.offsetHeight);
    let mouseX = 0;
    let mouseY = 0;

    const particles = Array.from({ length: 68 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: Math.random() * 2.2 + 0.6,
      vx: (Math.random() - 0.5) * 0.45,
      vy: Math.random() * 0.7 + 0.25,
      alpha: Math.random() * 0.55 + 0.18
    }));

    window.addEventListener('resize', () => {
      width = canvas.width = canvas.offsetWidth;
      height = canvas.height = canvas.offsetHeight;
    });

    canvas.parentElement.addEventListener('mousemove', (e) => {
      const rect = canvas.getBoundingClientRect();
      mouseX = ((e.clientX - rect.left) / width - 0.5) * 0.8;
      mouseY = ((e.clientY - rect.top) / height - 0.5) * 0.4;
    });

    function animate() {
      ctx.clearRect(0, 0, width, height);
      for (const p of particles) {
        p.x += p.vx + mouseX * 0.45;
        p.y += p.vy + mouseY * 0.25;

        if (p.y > height + 10) {
          p.y = -10;
          p.x = Math.random() * width;
        }
        if (p.x > width + 10) p.x = -10;
        if (p.x < -10) p.x = width + 10;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(244, 248, 255, ${p.alpha})`;
        ctx.fill();
      }
      requestAnimationFrame(animate);
    }
    animate();
  }

  /* ========================================================================
     7. CUSTOM MAGNETIC CURSOR
     ======================================================================== */
  function initCursor() {
    if (window.matchMedia('(hover: none), (pointer: coarse)').matches) return;
    let cx = 0;
    let cy = 0;
    let rx = 0;
    let ry = 0;

    document.addEventListener('mousemove', (e) => {
      cx = e.clientX;
      cy = e.clientY;
      el.cursorDot.style.opacity = '1';
      el.cursorRing.style.opacity = '1';
      el.cursorDot.style.transform = `translate(${cx}px, ${cy}px) translate(-50%, -50%)`;
    });

    function loop() {
      rx += (cx - rx) * 0.16;
      ry += (cy - ry) * 0.16;
      el.cursorRing.style.transform = `translate(${rx}px, ${ry}px) translate(-50%, -50%)`;
      requestAnimationFrame(loop);
    }
    loop();

    document.addEventListener('mouseover', (e) => {
      const target = e.target.closest('[data-cursor]');
      if (target) {
        el.cursorRing.classList.add('is-hovering');
        el.cursorLabel.textContent = target.dataset.cursor;
      } else {
        el.cursorRing.classList.remove('is-hovering');
        el.cursorLabel.textContent = '';
      }
    });
  }

  /* ========================================================================
     8. TRENDING HOODIES 3D KINETIC STAGE
     ======================================================================== */
  function renderStageTabs() {
    el.stageHoodieTabs.innerHTML = stageHoodies
      .map(
        (h, i) => `
      <button class="hoodie-thumb-btn ${i === state.stageIndex ? 'is-active' : ''}" data-stage-idx="${i}">
        <span class="hoodie-thumb-swatch">
          <img src="${h.image}" alt="${h.name}" style="filter: ${h.imgFilter};" />
        </span>
        <span class="hoodie-thumb-label">${h.name.split(' ').slice(0, 2).join(' ')}</span>
      </button>`
      )
      .join('');

    el.stageHoodieTabs.querySelectorAll('.hoodie-thumb-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.stageIdx);
        if (idx !== state.stageIndex) {
          state.stageIndex = idx;
          updateStageProduct(true);
        }
      });
    });
  }

  function updateStageProduct(animateSwitch = false) {
    const product = stageHoodies[state.stageIndex];
    if (!product) return;

    if (animateSwitch) {
      el.stageHoodieImg.classList.add('is-switching');
      setTimeout(() => {
        el.stageHoodieImg.src = product.image;
        el.stageHoodieImg.style.filter =
          `${product.imgFilter === 'none' ? '' : product.imgFilter} drop-shadow(0 30px 40px rgba(17, 18, 20, 0.22))`.trim();
        el.stageHoodieImg.classList.remove('is-switching');
      }, 220);
    } else {
      el.stageHoodieImg.src = product.image;
      el.stageHoodieImg.style.filter =
        `${product.imgFilter === 'none' ? '' : product.imgFilter} drop-shadow(0 30px 40px rgba(17, 18, 20, 0.22))`.trim();
    }

    el.stageAura.style.setProperty('--stage-glow', product.glow);
    el.stageEditionTag.textContent = `TRENDING DROP #0${state.stageIndex + 1}`;
    el.stageTitle.textContent = product.name;
    el.stagePrice.textContent = formatPrice(product.priceINR);
    el.stageDescription.textContent = product.description;
    el.stageWeightBadge.textContent = `${product.gsm} GSM • ${product.fit.toUpperCase()}`;
    el.stageGsmVal.textContent = `${product.gsm} GSM`;
    el.stageTempVal.textContent = product.tempRating;
    el.stageFitVal.textContent = product.fit;

    if (product.hotspots) {
      product.hotspots.forEach((hs, idx) => {
        const t = document.getElementById(`hsTitle${idx}`);
        const d = document.getElementById(`hsDesc${idx}`);
        if (t) t.textContent = hs.title;
        if (d) d.textContent = hs.desc;
      });
    }

    // Sync active tab
    el.stageHoodieTabs.querySelectorAll('.hoodie-thumb-btn').forEach((btn, idx) => {
      btn.classList.toggle('is-active', idx === state.stageIndex);
    });

    // Sync wishlist icon fill
    const isSaved = state.wishlist.includes(product.id);
    el.stageWishlistBtn.innerHTML = isSaved
      ? `<svg width="18" height="18" viewBox="0 0 24 24" fill="#c94a4a" stroke="#c94a4a" stroke-width="1.9"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg>`
      : `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg>`;
  }

  function initKineticStageInteractions() {
    // 3D Perspective mouse tracking
    el.kineticStage.addEventListener('mousemove', (e) => {
      const rect = el.kineticStage.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      const rotateY = x * 18;
      const rotateX = -y * 16;
      const scale = state.isZoomed ? 1.18 : 1;
      el.stageHoodieWrap.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(${scale})`;
    });

    el.kineticStage.addEventListener('mouseleave', () => {
      const scale = state.isZoomed ? 1.18 : 1;
      el.stageHoodieWrap.style.transform = `rotateX(0deg) rotateY(0deg) scale(${scale})`;
    });

    // Hotspots click toggle
    el.kineticStage.querySelectorAll('.hotspot').forEach((hs) => {
      hs.addEventListener('click', (e) => {
        e.stopPropagation();
        el.kineticStage.querySelectorAll('.hotspot').forEach((other) => {
          if (other !== hs) other.classList.remove('is-active');
        });
        hs.classList.toggle('is-active');
      });
    });

    // Pause / Resume floating levitation
    el.toggleLevitateBtn.addEventListener('click', () => {
      state.isLevitating = !state.isLevitating;
      el.stageHoodieFloat.style.animationPlayState = state.isLevitating ? 'running' : 'paused';
      el.levitateLabel.textContent = state.isLevitating ? 'Pause Float' : 'Resume Float';
    });

    // Zoom inspect fabric
    el.zoomStageBtn.addEventListener('click', () => {
      state.isZoomed = !state.isZoomed;
      el.stageHoodieWrap.style.transform = `scale(${state.isZoomed ? 1.18 : 1})`;
      el.zoomStageBtn.querySelector('span').textContent = state.isZoomed ? 'Reset Zoom' : 'Inspect Fabric';
    });

    // Size selection
    el.stageSizePills.querySelectorAll('.size-pill').forEach((pill) => {
      pill.addEventListener('click', () => {
        state.stageSize = pill.dataset.size;
        el.stageSizePills.querySelectorAll('.size-pill').forEach((p) => p.classList.remove('is-active'));
        pill.classList.add('is-active');
      });
    });

    // Add stage hoodie to bag
    el.stageAddToBagBtn.addEventListener('click', () => {
      const product = stageHoodies[state.stageIndex];
      addToCart(product.id, state.stageSize);
    });

    // Stage wishlist
    el.stageWishlistBtn.addEventListener('click', () => {
      const product = stageHoodies[state.stageIndex];
      toggleWishlist(product.id);
      updateStageProduct(false);
    });
  }

  /* ========================================================================
     9. PRODUCT CATALOG GRID (Filtering, Sorting, 3D Hover Tilt, Quick Add)
     ======================================================================== */
  function getFilteredProducts() {
    let list = [...PRODUCTS];
    if (state.activeCategory !== 'all') {
      list = list.filter((p) => p.category === state.activeCategory);
    }
    if (state.searchQuery.trim()) {
      const q = state.searchQuery.toLowerCase();
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          String(p.gsm).includes(q) ||
          p.description.toLowerCase().includes(q)
      );
    }
    if (state.sortBy === 'price-asc') list.sort((a, b) => a.priceINR - b.priceINR);
    if (state.sortBy === 'price-desc') list.sort((a, b) => b.priceINR - a.priceINR);
    if (state.sortBy === 'gsm-desc') list.sort((a, b) => b.gsm - a.gsm);
    return list;
  }

  function renderCatalog() {
    const list = getFilteredProducts();
    if (!list.length) {
      el.productGrid.innerHTML = `
        <div style="grid-column: 1 / -1; text-align: center; padding: 64px 20px; background: var(--bg-secondary); border-radius: var(--radius-md);">
          <p style="font-family: var(--font-display); font-size: 1.8rem; margin-bottom: 8px;">No matching winter pieces</p>
          <p style="color: var(--ink-secondary); margin-bottom: 18px;">Try clearing your filter or searching for "Hoodie", "Sherpa", or "520".</p>
          <button class="btn btn-dark" id="resetFiltersBtn">Reset Filters</button>
        </div>
      `;
      document.getElementById('resetFiltersBtn')?.addEventListener('click', () => {
        state.activeCategory = 'all';
        state.searchQuery = '';
        el.catalogSearchInput.value = '';
        el.categoryFilters.querySelectorAll('.filter-pill').forEach((b) => b.classList.toggle('is-active', b.dataset.category === 'all'));
        renderCatalog();
      });
      return;
    }

    el.productGrid.innerHTML = list
      .map((p) => {
        const liked = state.wishlist.includes(p.id);
        return `
        <article class="product-card" data-id="${p.id}">
          <div class="product-media" data-quickview="${p.id}" data-cursor="VIEW">
            <img src="${p.image}" alt="${p.name}" loading="lazy" style="filter: ${p.imgFilter};" />
            <div class="product-badges">
              <span class="p-badge ${p.badgeDark ? 'is-dark' : ''}">${p.badge}</span>
              <span class="p-badge">${p.gsm} GSM</span>
            </div>
            <button class="wishlist-btn ${liked ? 'is-liked' : ''}" data-wish="${p.id}" aria-label="Save ${p.name}">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg>
            </button>
            <div class="quick-add-bar" onclick="event.stopPropagation()">
              <span class="quick-add-label">QUICK ADD</span>
              <div class="quick-size-btns">
                ${['S', 'M', 'L', 'XL']
                  .map((s) => `<button class="quick-size-btn" data-quick-add="${p.id}" data-size="${s}">${s}</button>`)
                  .join('')}
              </div>
            </div>
          </div>
          <div class="product-body">
            <div class="product-meta-top">
              <span>${p.category.toUpperCase()}</span>
              <span>${p.tempRating}</span>
            </div>
            <h3 class="product-title" data-quickview="${p.id}">${p.name}</h3>
            <div class="product-bottom">
              <div class="product-price-wrap">
                <span class="product-price">${formatPrice(p.priceINR)}</span>
                <span class="product-compare">${formatPrice(p.compareINR)}</span>
              </div>
              <div class="color-dots">
                ${p.colors.map((c) => `<span class="color-dot" style="background: ${c};"></span>`).join('')}
              </div>
            </div>
          </div>
        </article>`;
      })
      .join('');

    // Attach subtle 3D card tilt + event listeners
    el.productGrid.querySelectorAll('.product-card').forEach((card) => {
      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        card.style.transform = `translateY(-8px) perspective(900px) rotateX(${-y * 5}deg) rotateY(${x * 5}deg)`;
      });
      card.addEventListener('mouseleave', () => {
        card.style.transform = '';
      });
    });

    el.productGrid.querySelectorAll('[data-wish]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        toggleWishlist(Number(btn.dataset.wish));
      });
    });

    el.productGrid.querySelectorAll('[data-quick-add]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        addToCart(Number(btn.dataset.quickAdd), btn.dataset.size);
      });
    });

    el.productGrid.querySelectorAll('[data-quickview]').forEach((node) => {
      node.addEventListener('click', () => {
        openQuickView(Number(node.dataset.quickview));
      });
    });
  }

  /* ========================================================================
     10. CART & WISHLIST LOGIC + DRAWERS
     ======================================================================== */
  function addToCart(productId, size = 'M', openDrawer = true) {
    const product = PRODUCTS.find((p) => p.id === productId);
    if (!product) return;

    const existing = state.cart.find((item) => item.id === productId && item.size === size);
    if (existing) {
      existing.qty += 1;
    } else {
      state.cart.push({ id: productId, size, qty: 1 });
    }

    saveState();
    renderCart();
    bumpBadge(el.cartBadge);
    showToast(`Added <strong>${product.name}</strong> (${size}) to Bag`, '🛍️');
    if (openDrawer) openDrawerPanel('cart');
  }

  function updateCartQty(productId, size, delta) {
    const idx = state.cart.findIndex((i) => i.id === productId && i.size === size);
    if (idx === -1) return;
    state.cart[idx].qty += delta;
    if (state.cart[idx].qty <= 0) {
      state.cart.splice(idx, 1);
    }
    saveState();
    renderCart();
  }

  function toggleWishlist(productId) {
    const idx = state.wishlist.indexOf(productId);
    const product = PRODUCTS.find((p) => p.id === productId);
    if (idx === -1) {
      state.wishlist.push(productId);
      showToast(`Saved <strong>${product?.name}</strong> to Wishlist`, '♥');
    } else {
      state.wishlist.splice(idx, 1);
      showToast(`Removed from Wishlist`, '✕');
    }
    saveState();
    renderWishlist();
    renderCatalog();
    bumpBadge(el.wishlistBadge);
  }

  function bumpBadge(badgeEl) {
    badgeEl.classList.add('is-bump');
    setTimeout(() => badgeEl.classList.remove('is-bump'), 350);
  }

  function renderCart() {
    const totalCount = state.cart.reduce((sum, i) => sum + i.qty, 0);
    el.cartBadge.textContent = totalCount;
    el.cartBadge.classList.toggle('is-empty', totalCount === 0);
    el.drawerCartCount.textContent = totalCount;

    if (!state.cart.length) {
      el.cartItemsContainer.innerHTML = `
        <div style="text-align: center; padding: 60px 16px; color: var(--ink-muted);">
          <p style="font-family: var(--font-display); font-size: 1.6rem; color: var(--ink-primary); margin-bottom: 8px;">Your bag is empty</p>
          <p style="font-size: 0.88rem; margin-bottom: 20px;">Explore our 520 GSM heavyweight hoodies and winter drops.</p>
          <button class="btn btn-dark" onclick="document.getElementById('closeCartBtn').click()">Browse Collection</button>
        </div>
      `;
    } else {
      el.cartItemsContainer.innerHTML = state.cart
        .map((item) => {
          const p = PRODUCTS.find((prod) => prod.id === item.id);
          if (!p) return '';
          return `
          <div class="cart-item">
            <div class="cart-item-img">
              <img src="${p.image}" alt="${p.name}" style="filter: ${p.imgFilter};" />
            </div>
            <div class="cart-item-info">
              <div>
                <div class="cart-item-top">
                  <span class="cart-item-name">${p.name}</span>
                  <button class="cart-remove" data-remove-id="${p.id}" data-remove-size="${item.size}">Remove</button>
                </div>
                <span class="cart-item-meta">SIZE ${item.size} • ${p.gsm} GSM</span>
              </div>
              <div class="cart-item-bottom">
                <div class="qty-control">
                  <button data-qty-id="${p.id}" data-qty-size="${item.size}" data-delta="-1">−</button>
                  <span>${item.qty}</span>
                  <button data-qty-id="${p.id}" data-qty-size="${item.size}" data-delta="1">+</button>
                </div>
                <span class="mono" style="font-size: 0.88rem; font-weight: 600;">${formatPrice(p.priceINR * item.qty)}</span>
              </div>
            </div>
          </div>`;
        })
        .join('');

      el.cartItemsContainer.querySelectorAll('[data-qty-id]').forEach((btn) => {
        btn.addEventListener('click', () =>
          updateCartQty(Number(btn.dataset.qtyId), btn.dataset.qtySize, Number(btn.dataset.delta))
        );
      });
      el.cartItemsContainer.querySelectorAll('[data-remove-id]').forEach((btn) => {
        btn.addEventListener('click', () =>
          updateCartQty(Number(btn.dataset.removeId), btn.dataset.removeSize, -999)
        );
      });
    }

    // Totals & Free Shipping Bar
    const subtotalINR = state.cart.reduce((sum, item) => {
      const p = PRODUCTS.find((prod) => prod.id === item.id);
      return sum + (p ? p.priceINR * item.qty : 0);
    }, 0);

    const freeThreshold = 4999;
    const pct = Math.min(100, Math.round((subtotalINR / freeThreshold) * 100));
    el.shippingBarFill.style.width = `${pct}%`;
    if (subtotalINR >= freeThreshold) {
      el.shippingProgressText.innerHTML = '✦ Unlocked: <strong>Complimentary Express Air Shipping</strong>';
    } else {
      el.shippingProgressText.innerHTML = `Add <strong>${formatPrice(freeThreshold - subtotalINR)}</strong> more for free express shipping.`;
    }

    const discountINR = state.promoApplied ? Math.round(subtotalINR * 0.2) : 0;
    const finalINR = Math.max(0, subtotalINR - discountINR);

    el.cartSubtotal.textContent = formatPrice(subtotalINR);
    el.discountRow.style.display = state.promoApplied && subtotalINR > 0 ? 'flex' : 'none';
    el.cartDiscount.textContent = `-${formatPrice(discountINR)}`;
    el.cartTotal.textContent = formatPrice(finalINR);
  }

  function renderWishlist() {
    el.wishlistBadge.textContent = state.wishlist.length;
    el.wishlistBadge.classList.toggle('is-empty', state.wishlist.length === 0);

    if (!state.wishlist.length) {
      el.wishlistContainer.innerHTML = `
        <div style="text-align: center; padding: 60px 16px; color: var(--ink-muted);">
          <p style="font-family: var(--font-display); font-size: 1.6rem; color: var(--ink-primary); margin-bottom: 8px;">No saved pieces yet</p>
          <p style="font-size: 0.88rem;">Tap the heart icon on any hoodie or coat to curate your winter wardrobe.</p>
        </div>
      `;
      return;
    }

    el.wishlistContainer.innerHTML = state.wishlist
      .map((id) => {
        const p = PRODUCTS.find((prod) => prod.id === id);
        if (!p) return '';
        return `
        <div class="cart-item">
          <div class="cart-item-img">
            <img src="${p.image}" alt="${p.name}" style="filter: ${p.imgFilter};" />
          </div>
          <div class="cart-item-info">
            <div>
              <div class="cart-item-top">
                <span class="cart-item-name">${p.name}</span>
                <button class="cart-remove" data-unwish="${p.id}">Remove</button>
              </div>
              <span class="cart-item-meta">${p.gsm} GSM • ${p.tempRating}</span>
            </div>
            <div class="cart-item-bottom">
              <span class="mono" style="font-weight: 600;">${formatPrice(p.priceINR)}</span>
              <button class="btn btn-dark" style="padding: 7px 14px; font-size: 0.74rem;" data-move-cart="${p.id}">Move to Bag</button>
            </div>
          </div>
        </div>`;
      })
      .join('');

    el.wishlistContainer.querySelectorAll('[data-unwish]').forEach((btn) => {
      btn.addEventListener('click', () => toggleWishlist(Number(btn.dataset.unwish)));
    });
    el.wishlistContainer.querySelectorAll('[data-move-cart]').forEach((btn) => {
      btn.addEventListener('click', () => addToCart(Number(btn.dataset.moveCart), 'M', true));
    });
  }

  /* ========================================================================
     11. DRAWERS, MODALS & SEARCH OVERLAY
     ======================================================================== */
  function openDrawerPanel(type) {
    closeAllOverlays();
    el.drawerBackdrop.classList.add('is-open');
    document.body.classList.add('no-scroll');
    if (type === 'cart') el.cartDrawer.classList.add('is-open');
    if (type === 'wishlist') el.wishlistDrawer.classList.add('is-open');
  }

  function closeAllOverlays() {
    el.drawerBackdrop.classList.remove('is-open');
    el.cartDrawer.classList.remove('is-open');
    el.wishlistDrawer.classList.remove('is-open');
    el.quickViewModal.classList.remove('is-open');
    el.checkoutModal.classList.remove('is-open');
    el.searchOverlay.classList.remove('is-open');
    document.body.classList.remove('no-scroll');
  }

  function openQuickView(productId) {
    const p = PRODUCTS.find((prod) => prod.id === productId);
    if (!p) return;
    let selectedSize = 'M';

    el.quickViewContent.innerHTML = `
      <div class="quickview-media">
        <img src="${p.image}" alt="${p.name}" style="filter: ${p.imgFilter};" />
      </div>
      <div class="quickview-info">
        <span class="mono" style="font-size: 0.7rem; color: var(--ink-muted);">${p.badge} • ${p.gsm} GSM</span>
        <h3 style="font-family: var(--font-display); font-size: 2.2rem; line-height: 1.08;">${p.name}</h3>
        <div style="display: flex; align-items: baseline; gap: 12px;">
          <span class="mono" style="font-size: 1.3rem; font-weight: 600;">${formatPrice(p.priceINR)}</span>
          <span class="mono" style="font-size: 0.9rem; color: var(--ink-muted); text-decoration: line-through;">${formatPrice(p.compareINR)}</span>
        </div>
        <p style="color: var(--ink-secondary); font-size: 0.94rem;">${p.description}</p>
        <div class="stage-specs-grid">
          <div class="spec-box"><span class="spec-box-label">WEIGHT</span><span class="spec-box-val">${p.gsm} GSM</span></div>
          <div class="spec-box"><span class="spec-box-label">THERMAL</span><span class="spec-box-val">${p.tempRating}</span></div>
          <div class="spec-box"><span class="spec-box-label">FIT</span><span class="spec-box-val">${p.fit}</span></div>
        </div>
        <div>
          <span class="spec-box-label" style="margin-bottom: 8px;">SIZE</span>
          <div class="size-pills" id="qvSizePills">
            <button class="size-pill" data-size="S">S</button>
            <button class="size-pill is-active" data-size="M">M</button>
            <button class="size-pill" data-size="L">L</button>
            <button class="size-pill" data-size="XL">XL</button>
          </div>
        </div>
        <button class="btn btn-dark" id="qvAddBtn" style="margin-top: 8px;">Add to Bag — ${formatPrice(p.priceINR)}</button>
      </div>
    `;

    el.quickViewContent.querySelectorAll('#qvSizePills .size-pill').forEach((pill) => {
      pill.addEventListener('click', () => {
        selectedSize = pill.dataset.size;
        el.quickViewContent.querySelectorAll('#qvSizePills .size-pill').forEach((x) => x.classList.remove('is-active'));
        pill.classList.add('is-active');
      });
    });

    document.getElementById('qvAddBtn').addEventListener('click', () => {
      addToCart(p.id, selectedSize, true);
    });

    closeAllOverlays();
    el.drawerBackdrop.classList.add('is-open');
    el.quickViewModal.classList.add('is-open');
    document.body.classList.add('no-scroll');
  }

  function renderOverlaySearch(query = '') {
    const q = query.trim().toLowerCase();
    const matches = q
      ? PRODUCTS.filter((p) => p.name.toLowerCase().includes(q) || p.category.toLowerCase().includes(q))
      : PRODUCTS.slice(0, 6);

    el.overlaySearchResults.innerHTML = matches
      .map(
        (p) => `
      <button class="search-result-item" data-search-pick="${p.id}">
        <img src="${p.image}" alt="${p.name}" style="filter: ${p.imgFilter};" />
        <div>
          <div style="font-weight: 600; font-size: 0.92rem; color: #fff;">${p.name}</div>
          <div class="mono" style="font-size: 0.72rem; color: var(--accent-ice);">${formatPrice(p.priceINR)} • ${p.gsm} GSM</div>
        </div>
      </button>`
      )
      .join('');

    el.overlaySearchResults.querySelectorAll('[data-search-pick]').forEach((btn) => {
      btn.addEventListener('click', () => openQuickView(Number(btn.dataset.searchPick)));
    });
  }

  /* ========================================================================
     12. SCROLL EFFECTS (Reveal Observer, Counter Animation, Header & Parallax)
     ======================================================================== */
  function initScrollChoreography() {
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    document.querySelectorAll('.reveal-up').forEach((node) => revealObserver.observe(node));

    // Animated Counters
    const statsObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.querySelectorAll('.counter').forEach((counter) => {
            const target = Number(counter.dataset.target);
            let current = 0;
            const step = Math.max(1, Math.ceil(target / 40));
            const timer = setInterval(() => {
              current += step;
              if (current >= target) {
                counter.textContent = target;
                clearInterval(timer);
              } else {
                counter.textContent = current;
              }
            }, 24);
          });
          statsObserver.unobserve(entry.target);
        });
      },
      { threshold: 0.3 }
    );

    const statsEl = document.getElementById('statsContainer');
    if (statsEl) statsObserver.observe(statsEl);

    // Sticky header state & Hero subtle parallax
    window.addEventListener(
      'scroll',
      () => {
        const y = window.scrollY;
        el.header.classList.toggle('is-scrolled', y > 24);
        if (el.heroBgImg && y < window.innerHeight * 1.2) {
          el.heroBgImg.style.transform = `scale(1.06) translateY(${y * 0.14}px)`;
        }
      },
      { passive: true }
    );
  }

  /* ========================================================================
     13. EVENT WIRING & BOOTSTRAP
     ======================================================================== */
  function bindEvents() {
    // Currency switcher
    el.currencyToggle.addEventListener('click', () => {
      state.currency = state.currency === 'INR' ? 'USD' : 'INR';
      el.currencyCode.textContent = state.currency === 'INR' ? 'INR ₹' : 'USD $';
      document.querySelectorAll('[data-price-inr]').forEach((node) => {
        node.textContent = formatPrice(Number(node.dataset.priceInr));
      });
      updateStageProduct(false);
      renderCatalog();
      renderCart();
      renderWishlist();
      showToast(`Switched currency to <strong>${state.currency}</strong>`);
    });

    // Category filter pills
    el.categoryFilters.querySelectorAll('.filter-pill').forEach((pill) => {
      pill.addEventListener('click', () => {
        state.activeCategory = pill.dataset.category;
        el.categoryFilters.querySelectorAll('.filter-pill').forEach((p) => p.classList.remove('is-active'));
        pill.classList.add('is-active');
        renderCatalog();
      });
    });

    // Inline search & sort
    el.catalogSearchInput.addEventListener('input', (e) => {
      state.searchQuery = e.target.value;
      renderCatalog();
    });
    el.sortSelect.addEventListener('change', (e) => {
      state.sortBy = e.target.value;
      renderCatalog();
    });

    // Drawers & Modals
    el.openCartBtn.addEventListener('click', () => openDrawerPanel('cart'));
    el.closeCartBtn.addEventListener('click', closeAllOverlays);
    el.openWishlistBtn.addEventListener('click', () => openDrawerPanel('wishlist'));
    el.closeWishlistBtn.addEventListener('click', closeAllOverlays);
    el.drawerBackdrop.addEventListener('click', closeAllOverlays);
    el.closeQuickViewBtn.addEventListener('click', closeAllOverlays);
    el.closeCheckoutBtn.addEventListener('click', closeAllOverlays);
    el.finishCheckoutBtn.addEventListener('click', closeAllOverlays);

    // Search overlay
    el.openSearchBtn.addEventListener('click', () => {
      closeAllOverlays();
      el.searchOverlay.classList.add('is-open');
      document.body.classList.add('no-scroll');
      renderOverlaySearch('');
      setTimeout(() => el.overlaySearchInput.focus(), 120);
    });
    el.closeSearchBtn.addEventListener('click', closeAllOverlays);
    el.overlaySearchInput.addEventListener('input', (e) => renderOverlaySearch(e.target.value));

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeAllOverlays();
    });

    // Promo code
    el.applyPromoBtn.addEventListener('click', () => {
      const code = el.promoInput.value.trim().toUpperCase();
      if (code === 'WINTER20') {
        state.promoApplied = true;
        renderCart();
        showToast('Promo <strong>WINTER20</strong> applied (20% Off)!', '✓');
      } else {
        showToast('Try code <strong>WINTER20</strong> for 20% off!', 'ℹ');
      }
    });

    // Checkout simulation
    el.checkoutBtn.addEventListener('click', () => {
      if (!state.cart.length) {
        showToast('Add at least one garment to checkout.', '🛍️');
        return;
      }
      const totalItems = state.cart.reduce((s, i) => s + i.qty, 0);
      el.checkoutSummaryMsg.textContent = `Your ${totalItems} Winter '26 piece(s) are confirmed for priority 24-hour dispatch. Order total: ${el.cartTotal.textContent}.`;
      state.cart = [];
      state.promoApplied = false;
      saveState();
      renderCart();
      closeAllOverlays();
      el.drawerBackdrop.classList.add('is-open');
      el.checkoutModal.classList.add('is-open');
    });

    // Hero spotlight & Lookbook buttons
    el.heroQuickViewBtn.addEventListener('click', () => openQuickView(2));
    el.shopLookBtn.addEventListener('click', () => {
      addToCart(2, 'M', false);
      addToCart(5, 'M', true);
    });
    document.querySelectorAll('[data-quickview]').forEach((btn) => {
      btn.addEventListener('click', () => openQuickView(Number(btn.dataset.quickview)));
    });

    // Newsletter form
    el.newsletterForm.addEventListener('submit', (e) => {
      e.preventDefault();
      el.newsletterForm.reset();
      showToast('Welcome to KOLD Archive! Use code <strong>WINTER20</strong>.', '✦');
    });

    // Back to top
    el.backToTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  function init() {
    runPreloader();
    initFrostCanvas();
    initCursor();
    renderStageTabs();
    updateStageProduct(false);
    initKineticStageInteractions();
    renderCatalog();
    renderCart();
    renderWishlist();
    initScrollChoreography();
    bindEvents();
  }

  document.addEventListener('DOMContentLoaded', init);
})();
