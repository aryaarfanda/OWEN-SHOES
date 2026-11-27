/**
 * OWEN SHOES — app.js v3
 * Full Logic: Cart, Wishlist, Filters, Modals, Drawers,
 * Hero Switcher, Scroll-Reveal, Counter Animation, Toast
 * Security: textContent only — zero innerHTML on user data
 */

(function () {
  'use strict';

  /* ============================================================
     PRODUCT DATA
  ============================================================ */
  const PRODUCTS = [
    {
      id: 'os-01',
      name: 'Air Velocity Runner Pro',
      category: 'Running Shoes',
      tag: 'Terlaris',
      originalPrice: 1499000,
      discountPrice: 1199000,
      image: 'https://images.unsplash.com/photo-1600185365926-3a2ce3cdb9eb?auto=format&fit=crop&w=900&q=80',
      variants: [
        { color: 'Oranye Solar', swatch: 'swatch-orange', image: 'https://images.unsplash.com/photo-1600185365926-3a2ce3cdb9eb?auto=format&fit=crop&w=900&q=80' },
        { color: 'Abu Putih', swatch: 'swatch-grey', image: 'https://images.unsplash.com/photo-1460353581641-37baddab0fa2?auto=format&fit=crop&w=900&q=80' },
        { color: 'Merah Crimson', swatch: 'swatch-red', image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=80' }
      ],
      sizes: [39, 40, 41, 42, 43, 44],
      stock: 14,
      description: 'Sepatu lari berperforma tinggi dengan bantalan responsif Air Foam dan sirkulasi udara optimal untuk kenyamanan jarak jauh.'
    },
    {
      id: 'os-02',
      name: 'Urban Street Glide V2',
      category: 'Sneakers',
      tag: 'Terbaru',
      originalPrice: 1250000,
      discountPrice: 999000,
      image: 'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&w=900&q=80',
      variants: [
        { color: 'Pastel White', swatch: 'swatch-pink', image: 'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&w=900&q=80' },
        { color: 'Midnight Black', swatch: 'swatch-black', image: 'https://images.unsplash.com/photo-1552346154-21d32810aba3?auto=format&fit=crop&w=900&q=80' },
        { color: 'Royal Blue', swatch: 'swatch-blue', image: 'https://images.unsplash.com/photo-1597843994034-3bf3cc86ed10?auto=format&fit=crop&w=900&q=80' },
        { color: 'Pure White', swatch: 'swatch-white', image: 'https://images.unsplash.com/photo-1608231387042-66d1773070a5?auto=format&fit=crop&w=900&q=80' }
      ],
      sizes: [38, 39, 40, 41, 42],
      stock: 8,
      description: 'Sneakers streetwear modern dengan material kulit sintetis premium dan siluet kontemporer untuk gaya harian trendi.'
    },
    {
      id: 'os-03',
      name: 'Classic Aero Walk',
      category: 'Casual Shoes',
      tag: 'Unggulan',
      originalPrice: 899000,
      discountPrice: 749000,
      image: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=900&q=80',
      variants: [
        { color: 'Camel Tan', swatch: 'swatch-tan', image: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=900&q=80' },
        { color: 'Olive Charcoal', swatch: 'swatch-olive', image: 'https://images.unsplash.com/photo-1539185441755-769473a23570?auto=format&fit=crop&w=900&q=80' },
        { color: 'Navy Mist', swatch: 'swatch-navy', image: 'https://images.unsplash.com/photo-1591311630200-ffa9120a540f?auto=format&fit=crop&w=900&q=80' }
      ],
      sizes: [39, 40, 41, 42, 43],
      stock: 20,
      description: 'Sepatu kasual serbaguna dengan insole memori busa berdensitas ganda untuk mobilitas kerja dan nongkrong santai.'
    },
    {
      id: 'os-04',
      name: 'Apex Sprint Marathon',
      category: 'Running Shoes',
      tag: 'Terlaris',
      originalPrice: 1650000,
      discountPrice: 1349000,
      image: 'https://images.unsplash.com/photo-1460353581641-37baddab0fa2?auto=format&fit=crop&w=900&q=80',
      variants: [
        { color: 'Stealth Grey', swatch: 'swatch-grey', image: 'https://images.unsplash.com/photo-1460353581641-37baddab0fa2?auto=format&fit=crop&w=900&q=80' },
        { color: 'Volt Lime', swatch: 'swatch-lime', image: 'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?auto=format&fit=crop&w=900&q=80' },
        { color: 'Crimson Red', swatch: 'swatch-red', image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=80' }
      ],
      sizes: [40, 41, 42, 43, 44, 45],
      stock: 11,
      description: 'Dirancang untuk latihan intensif dan maraton dengan pelat stabilitas torsional dan grip outsole karet karbon berdaya rekat tinggi.'
    },
    {
      id: 'os-05',
      name: 'Retro Court Low-Top',
      category: 'Sneakers',
      tag: 'Terbaru',
      originalPrice: 1100000,
      discountPrice: 880000,
      image: 'https://images.unsplash.com/photo-1551107696-a4b0c5a0d9a2?auto=format&fit=crop&w=900&q=80',
      variants: [
        { color: 'Rose Grey', swatch: 'swatch-pink', image: 'https://images.unsplash.com/photo-1551107696-a4b0c5a0d9a2?auto=format&fit=crop&w=900&q=80' },
        { color: 'Black Orange', swatch: 'swatch-orange', image: 'https://images.unsplash.com/photo-1556906781-9a412961c28c?auto=format&fit=crop&w=900&q=80' },
        { color: 'Chalk White', swatch: 'swatch-white', image: 'https://images.unsplash.com/photo-1608231387042-66d1773070a5?auto=format&fit=crop&w=900&q=80' }
      ],
      sizes: [38, 39, 40, 41, 42, 43],
      stock: 15,
      description: 'Siluet vintage 90-an dengan sentuhan modern. Aksen jahitan ganda yang tangguh dan sol anti-slip berdaya cengkeram optimal.'
    },
    {
      id: 'os-06',
      name: 'Nomad Knit Slip-On',
      category: 'Slip-On',
      tag: 'Unggulan',
      originalPrice: 799000,
      discountPrice: 649000,
      image: 'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?auto=format&fit=crop&w=900&q=80',
      variants: [
        { color: 'Volt Neon', swatch: 'swatch-lime', image: 'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?auto=format&fit=crop&w=900&q=80' },
        { color: 'Olive Charcoal', swatch: 'swatch-olive', image: 'https://images.unsplash.com/photo-1539185441755-769473a23570?auto=format&fit=crop&w=900&q=80' },
        { color: 'Midnight Navy', swatch: 'swatch-navy', image: 'https://images.unsplash.com/photo-1591311630200-ffa9120a540f?auto=format&fit=crop&w=900&q=80' }
      ],
      sizes: [38, 39, 40, 41, 42, 43],
      stock: 18,
      description: 'Kemudahan pemakaian tanpa tali dengan material rajut elastis bernapas. Ekstra ringan, fleksibel, dan serasa tanpa alas kaki.'
    },
    {
      id: 'os-07',
      name: 'Oxford Royale Genuine Leather',
      category: 'Formal Shoes',
      tag: 'Terlaris',
      originalPrice: 1850000,
      discountPrice: 1499000,
      image: 'https://images.unsplash.com/photo-1614252235316-8c857d38b5f4?auto=format&fit=crop&w=900&q=80',
      variants: [
        { color: 'Burnished Brown', swatch: 'swatch-brown', image: 'https://images.unsplash.com/photo-1614252235316-8c857d38b5f4?auto=format&fit=crop&w=900&q=80' },
        { color: 'Espresso Dark', swatch: 'swatch-espresso', image: 'https://images.unsplash.com/photo-1533867617858-e7b97e060509?auto=format&fit=crop&w=900&q=80' }
      ],
      sizes: [39, 40, 41, 42, 43, 44],
      stock: 9,
      description: 'Sepatu formal pria berbahan kulit asli berkualitas tinggi dengan jahitan welted presisi untuk pertemuan bisnis maupun resepsi.'
    },
    {
      id: 'os-08',
      name: 'Breeze Step Casual Loafer',
      category: 'Slip-On',
      tag: 'Terbaru',
      originalPrice: 950000,
      discountPrice: 799000,
      image: 'https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?auto=format&fit=crop&w=900&q=80',
      variants: [
        { color: 'Maroon Classic', swatch: 'swatch-maroon', image: 'https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?auto=format&fit=crop&w=900&q=80' },
        { color: 'Carbon Black', swatch: 'swatch-black', image: 'https://images.unsplash.com/photo-1585968768456-22b0835adbba?auto=format&fit=crop&w=900&q=80' },
        { color: 'Clean White', swatch: 'swatch-white', image: 'https://images.unsplash.com/photo-1608231387042-66d1773070a5?auto=format&fit=crop&w=900&q=80' }
      ],
      sizes: [39, 40, 41, 42, 43],
      stock: 12,
      description: 'Slip-on loafer elegan semi-formal dengan bantalan arch support empuk, ideal untuk gaya smart casual kantor maupun santai.'
    },
    {
      id: 'os-09',
      name: 'Monaco Derby Executive',
      category: 'Formal Shoes',
      tag: 'Unggulan',
      originalPrice: 1700000,
      discountPrice: 1399000,
      image: 'https://images.unsplash.com/photo-1533867617858-e7b97e060509?auto=format&fit=crop&w=900&q=80',
      variants: [
        { color: 'Espresso Brown', swatch: 'swatch-espresso', image: 'https://images.unsplash.com/photo-1533867617858-e7b97e060509?auto=format&fit=crop&w=900&q=80' },
        { color: 'Cognac Tan', swatch: 'swatch-brown', image: 'https://images.unsplash.com/photo-1614252235316-8c857d38b5f4?auto=format&fit=crop&w=900&q=80' }
      ],
      sizes: [40, 41, 42, 43, 44],
      stock: 7,
      description: 'Sepatu derby klasik dengan pengerjaan tangan presisi. Menggunakan sol komposit tahan aus dan lapisan dalam ekstra lembut.'
    },
    {
      id: 'os-10',
      name: 'Dynamic Flex Lightweight',
      category: 'Casual Shoes',
      tag: 'Terbaru',
      originalPrice: 850000,
      discountPrice: 699000,
      image: 'https://images.unsplash.com/photo-1608231387042-66d1773070a5?auto=format&fit=crop&w=900&q=80',
      variants: [
        { color: 'Pure White', swatch: 'swatch-white', image: 'https://images.unsplash.com/photo-1608231387042-66d1773070a5?auto=format&fit=crop&w=900&q=80' },
        { color: 'Multi Retro', swatch: 'swatch-multi', image: 'https://images.unsplash.com/photo-1560769629-975ec94e6a86?auto=format&fit=crop&w=900&q=80' },
        { color: 'Camel Tan', swatch: 'swatch-tan', image: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=900&q=80' }
      ],
      sizes: [38, 39, 40, 41, 42],
      stock: 16,
      description: 'Sepatu kasual harian berbobot ekstra ringan dengan sol fleksibel berlekuk untuk langkah dinamis tanpa rasa lelah.'
    }
  ];

  /* ============================================================
     CONSTANTS & STATE
  ============================================================ */
  const WHATSAPP_NUMBER  = '6281377178981';
  const CART_KEY         = 'owen_shoes_cart_v3';
  const WISHLIST_KEY     = 'owen_shoes_wishlist_v3';
  const VOUCHERS         = { OWEN10: { type: 'percent', value: 10 }, GRATISONGKIR: { type: 'flat', value: 30000 } };

  let currentCategory  = 'all';
  let currentPriceRange= 'all';
  let currentTag       = 'all';
  let currentSearch    = '';
  let currentSort      = 'default';
  let activeVoucher    = null;
  let modalProductId   = null;
  let modalQty         = 1;
  let selectedSize     = null;
  let selectedColor    = null;
  let heroAutoTimer    = null;

  /* ============================================================
     STORAGE HELPERS
  ============================================================ */
  function loadCart()     { try { return JSON.parse(localStorage.getItem(CART_KEY)) || []; } catch { return []; } }
  function saveCart(c)    { localStorage.setItem(CART_KEY, JSON.stringify(c)); }
  function loadWishlist() { try { return JSON.parse(localStorage.getItem(WISHLIST_KEY)) || []; } catch { return []; } }
  function saveWishlist(w){ localStorage.setItem(WISHLIST_KEY, JSON.stringify(w)); }

  let cart     = loadCart();
  let wishlist = loadWishlist();

  /* ============================================================
     VARIANT IMAGE HELPERS
  ============================================================ */
  function getVariantImage(product, color) {
    if (!product || !product.variants) return product ? product.image : '';
    const v = product.variants.find(item => item.color === color);
    return v ? v.image : product.image;
  }

  function swapImageFade(imgEl, newSrc, newAlt) {
    if (!imgEl || !newSrc) return;
    if (imgEl.src === newSrc) {
      if (newAlt) imgEl.alt = newAlt;
      return;
    }
    imgEl.classList.add('fading');
    const done = () => imgEl.classList.remove('fading');
    imgEl.onload = done;
    imgEl.onerror = done;
    imgEl.src = newSrc;
    if (newAlt) imgEl.alt = newAlt;
    if (imgEl.complete) done();
  }

  /* ============================================================
     FORMAT HELPERS
  ============================================================ */
  function fmtRp(n) {
    return 'Rp ' + Number(n).toLocaleString('id-ID');
  }

  /* ============================================================
     TOAST NOTIFICATIONS
  ============================================================ */
  function showToast(msg, type = 'info', duration = 3200) {
    const container = document.getElementById('toast-container');
    if (!container) return;
    const t = document.createElement('div');
    t.className = 'toast ' + type;

    const icon = document.createElement('span');
    icon.setAttribute('aria-hidden', 'true');
    icon.textContent = type === 'success' ? '✓' : type === 'error' ? '✕' : '⚡';
    icon.className = 'toast-icon';

    const txt = document.createElement('span');
    txt.textContent = msg;

    t.appendChild(icon);
    t.appendChild(txt);
    container.appendChild(t);

    requestAnimationFrame(() => { requestAnimationFrame(() => { t.classList.add('show'); }); });
    setTimeout(() => {
      t.classList.remove('show');
      setTimeout(() => { if (t.parentNode) t.parentNode.removeChild(t); }, 350);
    }, duration);
  }

  /* ============================================================
     BADGE TAG → CSS CLASS
  ============================================================ */
  function getBadgeClass(tag) {
    if (tag === 'Terbaru')  return 'badge badge-new';
    if (tag === 'Terlaris') return 'badge badge-hot';
    if (tag === 'Unggulan') return 'badge badge-top';
    return 'badge badge-sale';
  }
  function getBadgeLabel(tag) {
    if (tag === 'Terbaru')  return '✦ Terbaru';
    if (tag === 'Terlaris') return '🔥 Terlaris';
    if (tag === 'Unggulan') return '⭐ Unggulan';
    return tag;
  }

  /* ============================================================
     FILTER & RENDER PRODUCTS
  ============================================================ */
  function getFiltered() {
    let list = PRODUCTS.slice();
    if (currentCategory !== 'all') list = list.filter(p => p.category === currentCategory);
    if (currentTag !== 'all')      list = list.filter(p => p.tag === currentTag);
    if (currentSearch.trim())      list = list.filter(p => p.name.toLowerCase().includes(currentSearch.trim().toLowerCase()));
    if (currentPriceRange === 'under-800')  list = list.filter(p => p.discountPrice < 800000);
    if (currentPriceRange === '800-1200')   list = list.filter(p => p.discountPrice >= 800000 && p.discountPrice <= 1200000);
    if (currentPriceRange === 'above-1200') list = list.filter(p => p.discountPrice > 1200000);

    if (currentSort === 'price-low')  list.sort((a, b) => a.discountPrice - b.discountPrice);
    if (currentSort === 'price-high') list.sort((a, b) => b.discountPrice - a.discountPrice);
    if (currentSort === 'name-az')    list.sort((a, b) => a.name.localeCompare(b.name));

    return list;
  }

  function renderProducts() {
    const grid     = document.getElementById('product-grid');
    const empty    = document.getElementById('empty-state');
    const countEl  = document.getElementById('product-count');
    if (!grid) return;

    const list = getFiltered();
    if (countEl) countEl.textContent = String(list.length);

    while (grid.firstChild) grid.removeChild(grid.firstChild);

    if (list.length === 0) {
      grid.style.display = 'none';
      if (empty) empty.classList.remove('hidden');
      return;
    }
    grid.style.display = '';
    if (empty) empty.classList.add('hidden');

    list.forEach((p, idx) => {
      const isWished = wishlist.includes(p.id);
      const discount = Math.round((1 - p.discountPrice / p.originalPrice) * 100);

      /* — card — */
      const card = document.createElement('div');
      card.className = 'product-card reveal';
      card.style.transitionDelay = (idx % 4 * 0.07) + 's';
      const defaultVariant = (p.variants && p.variants[0]) ? p.variants[0] : { color: '', swatch: 'swatch-orange', image: p.image };
      card.dataset.activeColor = defaultVariant.color;

      /* — image wrapper — */
      const imgWrap = document.createElement('div');
      imgWrap.className = 'product-img-wrap';

      const img = document.createElement('img');
      img.className = 'product-img hero-img-fade';
      img.src = defaultVariant.image;
      img.alt = p.name + ' - ' + defaultVariant.color;
      img.loading = 'lazy';
      img.decoding = 'async';

      /* discount ribbon */
      const ribbon = document.createElement('div');
      ribbon.className = 'card-discount-ribbon';
      ribbon.textContent = '-' + discount + '%';

      /* hover overlay with quick view */
      const overlay = document.createElement('div');
      overlay.className = 'product-img-overlay';
      const qvBtn = document.createElement('button');
      qvBtn.type = 'button';
      qvBtn.className = 'quick-view-btn';
      qvBtn.textContent = 'Lihat Detail';
      qvBtn.setAttribute('data-id', p.id);
      overlay.appendChild(qvBtn);

      /* wishlist button on card */
      const wBtn = document.createElement('button');
      wBtn.type = 'button';
      wBtn.className = 'card-wishlist-btn' + (isWished ? ' active' : '');
      wBtn.title = isWished ? 'Hapus dari Wishlist' : 'Tambah ke Wishlist';
      wBtn.setAttribute('data-id', p.id);
      const wSvg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      wSvg.setAttribute('viewBox', '0 0 24 24');
      wSvg.setAttribute('fill', 'currentColor');
      wSvg.setAttribute('class', 'card-wishlist-icon');
      const wPath = document.createElementNS('http://www.w3.org/2000/svg', 'path');
      wPath.setAttribute('d', 'M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z');
      wSvg.appendChild(wPath);
      wBtn.appendChild(wSvg);

      imgWrap.appendChild(img);
      imgWrap.appendChild(ribbon);
      imgWrap.appendChild(overlay);
      imgWrap.appendChild(wBtn);

      /* — body — */
      const body = document.createElement('div');
      body.className = 'product-body';

      /* badge + category row */
      const topRow = document.createElement('div');
      topRow.className = 'card-top-row';

      const badge = document.createElement('span');
      badge.className = getBadgeClass(p.tag);
      badge.textContent = getBadgeLabel(p.tag);

      const catLabel = document.createElement('span');
      catLabel.className = 'product-category-label';
      catLabel.textContent = p.category;

      topRow.appendChild(badge);
      topRow.appendChild(catLabel);

      /* name */
      const name = document.createElement('h3');
      name.className = 'product-name';
      name.textContent = p.name;

      /* color swatches row on card */
      const swatchRow = document.createElement('div');
      swatchRow.className = 'card-swatches';
      const swatchLabel = document.createElement('span');
      swatchLabel.className = 'card-swatch-label';
      swatchLabel.textContent = defaultVariant.color;

      (p.variants || []).forEach((v, vIdx) => {
        const dot = document.createElement('button');
        dot.type = 'button';
        dot.className = 'card-swatch-dot ' + v.swatch + (vIdx === 0 ? ' active' : '');
        dot.title = v.color;
        dot.setAttribute('aria-label', 'Pilih warna ' + v.color);
        dot.addEventListener('click', (e) => {
          e.stopPropagation();
          card.dataset.activeColor = v.color;
          swatchRow.querySelectorAll('.card-swatch-dot').forEach(d => d.classList.remove('active'));
          dot.classList.add('active');
          swatchLabel.textContent = v.color;
          swapImageFade(img, v.image, p.name + ' - ' + v.color);
        });
        swatchRow.appendChild(dot);
      });
      swatchRow.appendChild(swatchLabel);

      /* price row */
      const priceRow = document.createElement('div');
      priceRow.className = 'card-price-row';

      const dp = document.createElement('span');
      dp.className = 'price-discount';
      dp.textContent = fmtRp(p.discountPrice);

      const op = document.createElement('span');
      op.className = 'price-original';
      op.textContent = fmtRp(p.originalPrice);

      priceRow.appendChild(dp);
      priceRow.appendChild(op);

      /* add to cart button */
      const addBtn = document.createElement('button');
      addBtn.type = 'button';
      addBtn.className = 'card-add-btn';
      addBtn.setAttribute('data-id', p.id);

      const cartSvg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      cartSvg.setAttribute('viewBox', '0 0 24 24');
      cartSvg.setAttribute('fill', 'none');
      cartSvg.setAttribute('stroke', 'currentColor');
      cartSvg.setAttribute('class', 'card-cart-icon');
      const cp = document.createElementNS('http://www.w3.org/2000/svg', 'path');
      cp.setAttribute('stroke-linecap', 'round');
      cp.setAttribute('stroke-linejoin', 'round');
      cp.setAttribute('stroke-width', '2');
      cp.setAttribute('d', 'M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z');
      cartSvg.appendChild(cp);

      const addTxt = document.createElement('span');
      addTxt.textContent = 'Tambah ke Keranjang';
      addBtn.appendChild(cartSvg);
      addBtn.appendChild(addTxt);

      body.appendChild(topRow);
      body.appendChild(name);
      body.appendChild(swatchRow);
      body.appendChild(priceRow);
      body.appendChild(addBtn);

      card.appendChild(imgWrap);
      card.appendChild(body);
      grid.appendChild(card);

      /* Trigger scroll-reveal for newly created card */
      requestAnimationFrame(() => { observeReveal(card); });
    });

    /* Re-attach events on rendered cards */
    attachCardEvents();
  }

  function attachCardEvents() {
    document.querySelectorAll('.quick-view-btn, .product-name, .product-img').forEach(el => {
      el.addEventListener('click', function (e) {
        const card = e.target.closest('.product-card');
        if (!card) return;
        const btn = card.querySelector('[data-id]');
        if (btn) openProductModal(btn.getAttribute('data-id'), card.dataset.activeColor);
      });
    });
    document.querySelectorAll('.card-wishlist-btn').forEach(btn => {
      btn.addEventListener('click', function (e) {
        e.stopPropagation();
        toggleWishlist(btn.getAttribute('data-id'));
      });
    });
    document.querySelectorAll('.card-add-btn').forEach(btn => {
      btn.addEventListener('click', function (e) {
        e.stopPropagation();
        const card = btn.closest('.product-card');
        const pid = btn.getAttribute('data-id');
        openProductModal(pid, card ? card.dataset.activeColor : null);
      });
    });
  }

  /* ============================================================
     PRODUCT MODAL
  ============================================================ */
  function openProductModal(id, preselectedColor) {
    const p = PRODUCTS.find(x => x.id === id);
    if (!p) return;
    const variants = p.variants || [];
    const initialVariant = (preselectedColor && variants.find(v => v.color === preselectedColor)) || variants[0] || { color: '', swatch: 'swatch-orange', image: p.image };

    modalProductId = id;
    modalQty = 1;
    selectedSize  = null;
    selectedColor = initialVariant.color;

    const modal = document.getElementById('product-modal');
    if (!modal) return;

    const modalImg = document.getElementById('modal-image');
    const colorBadge = document.getElementById('modal-image-color-badge');
    const selectedColorEl = document.getElementById('modal-selected-color');
    modalImg.src = initialVariant.image;
    modalImg.alt = p.name + ' - ' + initialVariant.color;
    if (colorBadge) colorBadge.textContent = initialVariant.color;
    if (selectedColorEl) selectedColorEl.textContent = initialVariant.color;

    const badgeEl = document.getElementById('modal-badge');
    badgeEl.className = getBadgeClass(p.tag);
    badgeEl.textContent = getBadgeLabel(p.tag);

    document.getElementById('modal-category').textContent   = p.category;
    document.getElementById('modal-title').textContent      = p.name;
    document.getElementById('modal-discount-price').textContent = fmtRp(p.discountPrice);
    document.getElementById('modal-original-price').textContent = fmtRp(p.originalPrice);
    document.getElementById('modal-description').textContent = p.description;
    document.getElementById('modal-stock').textContent      = String(p.stock);
    document.getElementById('modal-qty-value').textContent  = '1';

    /* Wishlist icon state */
    const mwBtn = document.getElementById('modal-wishlist-toggle');
    if (mwBtn) mwBtn.classList.toggle('wishlist-active-heart', wishlist.includes(id));

    /* Colors with preview thumbnails */
    const colsCont = document.getElementById('modal-colors-container');
    while (colsCont.firstChild) colsCont.removeChild(colsCont.firstChild);
    variants.forEach(v => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'color-btn' + (v.color === selectedColor ? ' selected' : '');

      const thumb = document.createElement('img');
      thumb.src = v.image;
      thumb.alt = v.color;
      thumb.className = 'color-option-thumb';

      const dot = document.createElement('span');
      dot.className = 'color-option-dot ' + v.swatch;

      const label = document.createElement('span');
      label.textContent = v.color;

      btn.appendChild(thumb);
      btn.appendChild(dot);
      btn.appendChild(label);

      btn.addEventListener('click', function () {
        selectedColor = v.color;
        colsCont.querySelectorAll('.color-btn').forEach(b => b.classList.remove('selected'));
        btn.classList.add('selected');
        swapImageFade(modalImg, v.image, p.name + ' - ' + v.color);
        if (colorBadge) colorBadge.textContent = v.color;
        if (selectedColorEl) selectedColorEl.textContent = v.color;
      });
      colsCont.appendChild(btn);
    });

    /* Sizes */
    const sizesCont = document.getElementById('modal-sizes-container');
    while (sizesCont.firstChild) sizesCont.removeChild(sizesCont.firstChild);
    const allSizes = [38,39,40,41,42,43,44,45];
    allSizes.forEach(s => {
      const btn = document.createElement('button');
      btn.type = 'button';
      const avail = p.sizes.includes(s);
      btn.className = 'size-btn' + (!avail ? ' opacity-30 cursor-not-allowed' : '');
      btn.textContent = String(s);
      btn.disabled = !avail;
      if (avail) {
        btn.addEventListener('click', function () {
          selectedSize = s;
          sizesCont.querySelectorAll('.size-btn').forEach(b => b.classList.remove('selected'));
          btn.classList.add('selected');
        });
      }
      sizesCont.appendChild(btn);
    });

    modal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
  }

  function closeProductModal() {
    const modal = document.getElementById('product-modal');
    if (modal) modal.classList.add('hidden');
    document.body.style.overflow = '';
  }

  /* ============================================================
     CART OPERATIONS
  ============================================================ */
  function addToCart(id, size, color, qty) {
    const p = PRODUCTS.find(x => x.id === id);
    if (!p) return;
    if (!size) { showToast('Pilih ukuran terlebih dahulu', 'error'); return; }
    if (!color) { showToast('Pilih warna terlebih dahulu', 'error'); return; }

    const variantImage = getVariantImage(p, color);
    const key = id + '_' + size + '_' + color;
    const existing = cart.find(i => i.key === key);
    if (existing) {
      existing.qty += qty;
    } else {
      cart.push({ key, id, name: p.name, image: variantImage, price: p.discountPrice, size, color, qty });
    }
    saveCart(cart);
    updateCartBadge();
    showToast(p.name + ' ditambahkan ke keranjang', 'success');
  }

  function removeFromCart(key) {
    cart = cart.filter(i => i.key !== key);
    saveCart(cart);
    updateCartBadge();
    renderCartDrawer();
  }

  function changeCartQty(key, delta) {
    const item = cart.find(i => i.key === key);
    if (!item) return;
    item.qty = Math.max(1, item.qty + delta);
    saveCart(cart);
    renderCartDrawer();
  }

  function clearCart() {
    cart = [];
    saveCart(cart);
    activeVoucher = null;
    updateCartBadge();
    renderCartDrawer();
    showToast('Keranjang dikosongkan', 'info');
  }

  function updateCartBadge() {
    const total = cart.reduce((s, i) => s + i.qty, 0);
    const badge     = document.getElementById('cart-counter-badge');
    const dockBadge = document.getElementById('mobile-dock-badge');
    if (badge)     badge.textContent     = String(total);
    if (dockBadge) dockBadge.textContent = String(total);
  }

  /* ============================================================
     CART DRAWER RENDER
  ============================================================ */
  function renderCartDrawer() {
    const container  = document.getElementById('cart-items-container');
    const emptyView  = document.getElementById('cart-empty-view');
    const footerView = document.getElementById('cart-footer-view');
    const countEl    = document.getElementById('cart-drawer-count');
    if (!container) return;

    while (container.firstChild) container.removeChild(container.firstChild);

    const totalItems = cart.reduce((s, i) => s + i.qty, 0);
    if (countEl) countEl.textContent = totalItems + ' item';

    if (cart.length === 0) {
      container.style.display = 'none';
      if (emptyView)  { emptyView.classList.remove('hidden'); emptyView.style.display = 'flex'; }
      if (footerView) footerView.style.display = 'none';
      return;
    }

    container.style.display = '';
    if (emptyView)  { emptyView.classList.add('hidden'); emptyView.style.display = 'none'; }
    if (footerView) footerView.style.display = '';

    cart.forEach(item => {
      const wrap = document.createElement('div');
      wrap.className = 'cart-item-card';

      const img = document.createElement('img');
      img.src = item.image;
      img.alt = item.name;
      img.className = 'cart-item-img';

      const info = document.createElement('div');
      info.className = 'cart-item-info';

      const nameEl = document.createElement('p');
      nameEl.className = 'cart-item-name';
      nameEl.textContent = item.name;

      const meta = document.createElement('p');
      meta.className = 'cart-item-meta';
      meta.textContent = 'UK ' + item.size + ' • ' + item.color;

      const priceEl = document.createElement('p');
      priceEl.className = 'cart-item-price';
      priceEl.textContent = fmtRp(item.price);

      /* Qty controls */
      const qtyRow = document.createElement('div');
      qtyRow.className = 'cart-qty-row';

      const minus = document.createElement('button');
      minus.type = 'button';
      minus.textContent = '−';
      minus.className = 'cart-qty-btn';
      minus.addEventListener('click', () => changeCartQty(item.key, -1));

      const qtyNum = document.createElement('span');
      qtyNum.textContent = String(item.qty);
      qtyNum.className = 'cart-qty-num';

      const plus = document.createElement('button');
      plus.type = 'button';
      plus.textContent = '+';
      plus.className = 'cart-qty-btn';
      plus.addEventListener('click', () => changeCartQty(item.key, 1));

      const del = document.createElement('button');
      del.type = 'button';
      del.textContent = '✕';
      del.className = 'cart-del-btn';
      del.addEventListener('click', () => removeFromCart(item.key));

      qtyRow.appendChild(minus);
      qtyRow.appendChild(qtyNum);
      qtyRow.appendChild(plus);
      qtyRow.appendChild(del);

      info.appendChild(nameEl);
      info.appendChild(meta);
      info.appendChild(priceEl);
      info.appendChild(qtyRow);

      wrap.appendChild(img);
      wrap.appendChild(info);
      container.appendChild(wrap);
    });

    updateCartSummary();
  }

  function updateCartSummary() {
    const subtotal = cart.reduce((s, i) => s + i.price * i.qty, 0);
    let discount = 0;
    if (activeVoucher) {
      const v = VOUCHERS[activeVoucher];
      discount = v.type === 'percent' ? Math.round(subtotal * v.value / 100) : v.value;
    }
    const total = Math.max(0, subtotal - discount);

    const subEl = document.getElementById('cart-subtotal-price');
    const discRow = document.getElementById('cart-discount-row');
    const discVal = document.getElementById('cart-discount-value');
    const totEl  = document.getElementById('cart-total-price');
    if (subEl) subEl.textContent = fmtRp(subtotal);
    if (discRow) discRow.classList.toggle('hidden', !activeVoucher);
    if (discVal && activeVoucher) discVal.textContent = '- ' + fmtRp(discount);
    if (totEl) totEl.textContent = fmtRp(total);
  }

  /* ============================================================
     WISHLIST
  ============================================================ */
  function toggleWishlist(id) {
    const p = PRODUCTS.find(x => x.id === id);
    if (!p) return;
    if (wishlist.includes(id)) {
      wishlist = wishlist.filter(x => x !== id);
      showToast(p.name + ' dihapus dari wishlist', 'info');
    } else {
      wishlist.push(id);
      showToast(p.name + ' ditambahkan ke wishlist ❤️', 'success');
    }
    saveWishlist(wishlist);
    updateWishlistBadge();
    renderWishlistDrawer();
    document.querySelectorAll('.card-wishlist-btn[data-id="' + id + '"]').forEach(btn => {
      btn.classList.toggle('active', wishlist.includes(id));
    });
  }

  function updateWishlistBadge() {
    const badge = document.getElementById('wishlist-counter-badge');
    if (badge) badge.textContent = String(wishlist.length);
  }

  function renderWishlistDrawer() {
    const container = document.getElementById('wishlist-items-container');
    const emptyView = document.getElementById('wishlist-empty-view');
    const countEl   = document.getElementById('wishlist-drawer-count');
    if (!container) return;

    while (container.firstChild) container.removeChild(container.firstChild);
    if (countEl) countEl.textContent = wishlist.length + ' produk';

    if (wishlist.length === 0) {
      container.style.display = 'none';
      if (emptyView) { emptyView.classList.remove('hidden'); emptyView.style.display = 'flex'; }
      return;
    }
    container.style.display = '';
    if (emptyView) { emptyView.classList.add('hidden'); emptyView.style.display = 'none'; }

    wishlist.forEach(id => {
      const p = PRODUCTS.find(x => x.id === id);
      if (!p) return;

      const wrap = document.createElement('div');
      wrap.className = 'cart-item-card';

      const img = document.createElement('img');
      img.src = p.image; img.alt = p.name;
      img.className = 'cart-item-img clickable';
      img.addEventListener('click', () => { closeWishlistDrawer(); openProductModal(p.id); });

      const info = document.createElement('div');
      info.className = 'cart-item-info';

      const nameEl = document.createElement('p');
      nameEl.className = 'cart-item-name clickable';
      nameEl.textContent = p.name;
      nameEl.addEventListener('click', () => { closeWishlistDrawer(); openProductModal(p.id); });

      const priceEl = document.createElement('p');
      priceEl.className = 'cart-item-price';
      priceEl.textContent = fmtRp(p.discountPrice);

      const removeBtn = document.createElement('button');
      removeBtn.type = 'button';
      removeBtn.className = 'wishlist-remove-btn';
      removeBtn.textContent = '✕ Hapus';
      removeBtn.addEventListener('click', () => toggleWishlist(id));

      info.appendChild(nameEl);
      info.appendChild(priceEl);
      info.appendChild(removeBtn);
      wrap.appendChild(img);
      wrap.appendChild(info);
      container.appendChild(wrap);
    });
  }

  /* ============================================================
     DRAWER OPEN/CLOSE HELPERS
  ============================================================ */
  function openCartDrawer() {
    renderCartDrawer();
    const overlay = document.getElementById('cart-drawer-overlay');
    const drawer  = document.getElementById('cart-drawer');
    if (overlay) overlay.classList.remove('hidden');
    requestAnimationFrame(() => { if (drawer) drawer.classList.add('open'); });
    document.body.style.overflow = 'hidden';
  }
  function closeCartDrawer() {
    const overlay = document.getElementById('cart-drawer-overlay');
    const drawer  = document.getElementById('cart-drawer');
    if (drawer) drawer.classList.remove('open');
    setTimeout(() => { if (overlay) overlay.classList.add('hidden'); }, 300);
    document.body.style.overflow = '';
  }

  function openWishlistDrawer() {
    renderWishlistDrawer();
    const overlay = document.getElementById('wishlist-drawer-overlay');
    const drawer  = document.getElementById('wishlist-drawer');
    if (overlay) overlay.classList.remove('hidden');
    requestAnimationFrame(() => { if (drawer) drawer.classList.add('open'); });
    document.body.style.overflow = 'hidden';
  }
  function closeWishlistDrawer() {
    const overlay = document.getElementById('wishlist-drawer-overlay');
    const drawer  = document.getElementById('wishlist-drawer');
    if (drawer) drawer.classList.remove('open');
    setTimeout(() => { if (overlay) overlay.classList.add('hidden'); }, 300);
    document.body.style.overflow = '';
  }

  /* ============================================================
     SIZE GUIDE MODAL
  ============================================================ */
  function openSizeGuide() {
    const m = document.getElementById('size-guide-modal');
    if (m) { m.classList.remove('hidden'); document.body.style.overflow = 'hidden'; }
  }
  function closeSizeGuide() {
    const m = document.getElementById('size-guide-modal');
    if (m) { m.classList.add('hidden'); document.body.style.overflow = ''; }
  }

  /* ============================================================
     WHATSAPP CHECKOUT
  ============================================================ */
  function buildWhatsAppMsg() {
    const name    = document.getElementById('checkout-name')?.value.trim() || '';
    const phone   = document.getElementById('checkout-phone')?.value.trim() || '';
    const address = document.getElementById('checkout-address')?.value.trim() || '';
    const notes   = document.getElementById('checkout-notes')?.value.trim() || '';

    const subtotal = cart.reduce((s, i) => s + i.price * i.qty, 0);
    let discount = 0;
    if (activeVoucher) {
      const v = VOUCHERS[activeVoucher];
      discount = v.type === 'percent' ? Math.round(subtotal * v.value / 100) : v.value;
    }
    const total = Math.max(0, subtotal - discount);

    let msg = '🛒 *PESANAN OWEN SHOES*\n';
    msg += '━━━━━━━━━━━━━━━━━━━━\n';
    cart.forEach((item, i) => {
      msg += (i + 1) + '. *' + item.name + '*\n';
      msg += '   • Ukuran : ' + item.size + '\n';
      msg += '   • Warna  : ' + item.color + '\n';
      msg += '   • Jumlah : ' + item.qty + ' pasang\n';
      msg += '   • Harga  : ' + fmtRp(item.price * item.qty) + '\n\n';
    });
    msg += '━━━━━━━━━━━━━━━━━━━━\n';
    msg += '💰 Subtotal : ' + fmtRp(subtotal) + '\n';
    if (activeVoucher) msg += '🎁 Diskon (' + activeVoucher + '): -' + fmtRp(discount) + '\n';
    msg += '💳 *TOTAL : ' + fmtRp(total) + '*\n';
    msg += '━━━━━━━━━━━━━━━━━━━━\n';
    if (name)    msg += '👤 Nama    : ' + name + '\n';
    if (phone)   msg += '📱 HP      : ' + phone + '\n';
    if (address) msg += '📍 Alamat  : ' + address + '\n';
    if (notes)   msg += '📝 Catatan : ' + notes + '\n';
    msg += '\nTerima kasih, saya ingin mengkonfirmasi pesanan di atas. 🙏';
    return msg;
  }

  function waCheckout() {
    if (cart.length === 0) { showToast('Keranjang masih kosong', 'error'); return; }
    const msg = buildWhatsAppMsg();
    const url = 'https://wa.me/' + WHATSAPP_NUMBER + '?text=' + encodeURIComponent(msg);
    window.open(url, '_blank', 'noopener,noreferrer');
  }

  /* ============================================================
     HERO SWITCHER
  ============================================================ */
  function switchHero(id) {
    const p = PRODUCTS.find(x => x.id === id);
    if (!p) return;
    const hImg   = document.getElementById('hero-featured-image');
    const hBadge = document.getElementById('hero-badge-tag');
    const hTitle = document.getElementById('hero-shoe-title');
    const hDesc  = document.getElementById('hero-shoe-desc');
    const hOrig  = document.getElementById('hero-original-price');
    const hDisc  = document.getElementById('hero-discount-price');
    if (hImg) {
      hImg.classList.add('fading');
      const revealImg = () => hImg.classList.remove('fading');
      hImg.onload = revealImg;
      hImg.onerror = revealImg;
      hImg.src = p.image;
      hImg.alt = p.name;
      if (hImg.complete) revealImg();
    }
    if (hBadge)  hBadge.textContent = p.category;
    if (hTitle)  hTitle.textContent = p.name;
    if (hDesc)   hDesc.textContent  = p.description.substring(0, 55) + '…';
    if (hOrig)   hOrig.textContent  = fmtRp(p.originalPrice);
    if (hDisc)   hDisc.textContent  = fmtRp(p.discountPrice);

    document.querySelectorAll('.hero-switcher-btn').forEach(b => {
      const active = b.getAttribute('data-id') === id;
      b.classList.toggle('hero-thumb-active', active);
      b.classList.toggle('hero-thumb-inactive', !active);
    });
  }

  function startHeroAutoSwitch() {
    const ids = ['os-01', 'os-02', 'os-07', 'os-06'];
    let idx = 0;
    clearInterval(heroAutoTimer);
    heroAutoTimer = setInterval(() => {
      idx = (idx + 1) % ids.length;
      switchHero(ids[idx]);
    }, 4500);
  }

  /* ============================================================
     SCROLL REVEAL (Intersection Observer)
  ============================================================ */
  function observeReveal(el) {
    if (!el) return;
    if (!window.IntersectionObserver) { el.classList.add('visible'); return; }
    revealObserver.observe(el);
  }

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  function initScrollReveal() {
    document.querySelectorAll('.reveal, .reveal-left, .reveal-scale').forEach(el => observeReveal(el));
  }

  /* ============================================================
     ANIMATED COUNTERS
  ============================================================ */
  function animateCounter(el) {
    const target = parseInt(el.getAttribute('data-target'), 10);
    if (!target) return;
    const duration = 1800;
    const step = 16;
    const steps = duration / step;
    let current = 0;
    const inc = target / steps;
    const timer = setInterval(() => {
      current = Math.min(current + inc, target);
      el.textContent = (target >= 1000)
        ? Math.floor(current).toLocaleString('id-ID') + '+'
        : Math.floor(current) + (target === 100 ? '' : '');
      if (current >= target) clearInterval(timer);
    }, step);
  }

  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        counterObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  function initCounters() {
    document.querySelectorAll('.counter-num').forEach(el => counterObserver.observe(el));
  }

  /* ============================================================
     NAVBAR SCROLL EFFECT
  ============================================================ */
  function initNavScroll() {
    const nav = document.getElementById('main-nav');
    if (!nav) return;
    window.addEventListener('scroll', () => {
      nav.classList.toggle('scrolled', window.scrollY > 60);
    }, { passive: true });
  }

  /* ============================================================
     FILTER RESET HELPER
  ============================================================ */
  function resetAllFilters() {
    currentCategory  = 'all';
    currentPriceRange= 'all';
    currentTag       = 'all';
    currentSearch    = '';
    currentSort      = 'default';
    const si = document.getElementById('search-input');
    const cs = document.getElementById('category-select');
    const ps = document.getElementById('price-range-select');
    const ss = document.getElementById('sort-select');
    if (si) si.value = '';
    if (cs) cs.value = 'all';
    if (ps) ps.value = 'all';
    if (ss) ss.value = 'default';
    document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active-tab'));
    const tabAll = document.getElementById('tab-all');
    if (tabAll) tabAll.classList.add('active-tab');
    document.querySelectorAll('.category-card').forEach(c => c.classList.remove('active-cat'));
    renderProducts();
  }

  /* ============================================================
     EVENT WIRING
  ============================================================ */
  function wireEvents() {
    /* Mobile menu */
    const mMenuBtn = document.getElementById('mobile-menu-btn');
    const mNav     = document.getElementById('mobile-nav');
    if (mMenuBtn && mNav) {
      mMenuBtn.addEventListener('click', () => mNav.classList.toggle('hidden'));
    }
    document.querySelectorAll('.mobile-nav-link').forEach(a => {
      a.addEventListener('click', () => { if (mNav) mNav.classList.add('hidden'); });
    });

    /* Cart drawer */
    document.getElementById('open-cart-btn')?.addEventListener('click', openCartDrawer);
    document.getElementById('mobile-dock-cart-btn')?.addEventListener('click', openCartDrawer);
    document.getElementById('cart-drawer-close')?.addEventListener('click', closeCartDrawer);
    document.getElementById('cart-drawer-overlay')?.addEventListener('click', (e) => {
      if (e.target === e.currentTarget) closeCartDrawer();
    });
    document.getElementById('cart-browse-btn')?.addEventListener('click', () => { closeCartDrawer(); document.getElementById('katalog')?.scrollIntoView({ behavior: 'smooth' }); });
    document.getElementById('clear-cart-btn')?.addEventListener('click', clearCart);
    document.getElementById('whatsapp-checkout-btn')?.addEventListener('click', waCheckout);

    /* Wishlist drawer */
    document.getElementById('open-wishlist-btn')?.addEventListener('click', openWishlistDrawer);
    document.getElementById('mobile-dock-wishlist-btn')?.addEventListener('click', openWishlistDrawer);
    document.getElementById('wishlist-drawer-close')?.addEventListener('click', closeWishlistDrawer);
    document.getElementById('wishlist-drawer-overlay')?.addEventListener('click', (e) => {
      if (e.target === e.currentTarget) closeWishlistDrawer();
    });

    /* Voucher */
    document.getElementById('voucher-apply-btn')?.addEventListener('click', () => {
      const inp = document.getElementById('voucher-input');
      const statusEl = document.getElementById('voucher-status-msg');
      if (!inp || !statusEl) return;
      const code = inp.value.trim().toUpperCase();
      if (VOUCHERS[code]) {
        activeVoucher = code;
        const v = VOUCHERS[code];
        const desc = v.type === 'percent' ? 'Diskon ' + v.value + '% berhasil diterapkan!' : 'Potongan ' + fmtRp(v.value) + ' berhasil diterapkan!';
        statusEl.textContent = '✓ ' + desc;
        statusEl.classList.remove('hidden', 'voucher-msg-err');
        statusEl.classList.add('voucher-msg-ok');
        showToast(desc, 'success');
      } else {
        statusEl.textContent = '✕ Kode voucher tidak valid atau sudah kedaluwarsa.';
        statusEl.classList.remove('hidden', 'voucher-msg-ok');
        statusEl.classList.add('voucher-msg-err');
        activeVoucher = null;
      }
      updateCartSummary();
    });

    /* Modal */
    document.getElementById('modal-close-btn')?.addEventListener('click', closeProductModal);
    document.getElementById('product-modal')?.addEventListener('click', (e) => {
      if (e.target === e.currentTarget) closeProductModal();
    });

    document.getElementById('modal-qty-minus')?.addEventListener('click', () => {
      modalQty = Math.max(1, modalQty - 1);
      const el = document.getElementById('modal-qty-value');
      if (el) el.textContent = String(modalQty);
    });
    document.getElementById('modal-qty-plus')?.addEventListener('click', () => {
      modalQty++;
      const el = document.getElementById('modal-qty-value');
      if (el) el.textContent = String(modalQty);
    });

    document.getElementById('modal-add-cart-btn')?.addEventListener('click', () => {
      addToCart(modalProductId, selectedSize, selectedColor, modalQty);
      closeProductModal();
      openCartDrawer();
    });

    document.getElementById('modal-instant-wa-btn')?.addEventListener('click', () => {
      if (!modalProductId) return;
      if (!selectedSize) { showToast('Pilih ukuran terlebih dahulu', 'error'); return; }
      const p = PRODUCTS.find(x => x.id === modalProductId);
      if (!p) return;
      let msg = '🛒 *PESAN LANGSUNG — OWEN SHOES*\n';
      msg += '━━━━━━━━━━━━━━━━━━━━\n';
      msg += '*' + p.name + '*\n';
      msg += '• Ukuran : ' + selectedSize + '\n';
      const fallbackColor = (p.variants && p.variants[0]) ? p.variants[0].color : '';
      msg += '• Warna  : ' + (selectedColor || fallbackColor) + '\n';
      msg += '• Jumlah : ' + modalQty + ' pasang\n';
      msg += '• Harga  : ' + fmtRp(p.discountPrice * modalQty) + '\n';
      msg += '━━━━━━━━━━━━━━━━━━━━\n';
      msg += 'Mohon konfirmasi ketersediaan stok. Terima kasih 🙏';
      window.open('https://wa.me/' + WHATSAPP_NUMBER + '?text=' + encodeURIComponent(msg), '_blank', 'noopener,noreferrer');
    });

    document.getElementById('modal-wishlist-toggle')?.addEventListener('click', () => {
      if (!modalProductId) return;
      toggleWishlist(modalProductId);
      const btn = document.getElementById('modal-wishlist-toggle');
      if (btn) btn.classList.toggle('wishlist-active-heart', wishlist.includes(modalProductId));
    });

    document.getElementById('modal-size-guide-link')?.addEventListener('click', openSizeGuide);

    /* Size guide */
    ['nav-size-guide-btn','hero-size-guide-btn','mobile-size-guide-btn','footer-size-guide-btn'].forEach(id => {
      document.getElementById(id)?.addEventListener('click', openSizeGuide);
    });
    document.getElementById('size-guide-close-btn')?.addEventListener('click', closeSizeGuide);
    document.getElementById('size-guide-confirm-btn')?.addEventListener('click', closeSizeGuide);
    document.getElementById('size-guide-modal')?.addEventListener('click', (e) => {
      if (e.target === e.currentTarget) closeSizeGuide();
    });

    /* Escape key */
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        closeProductModal();
        closeSizeGuide();
        closeCartDrawer();
        closeWishlistDrawer();
      }
    });

    /* Hero switchers */
    document.querySelectorAll('.hero-switcher-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        clearInterval(heroAutoTimer);
        switchHero(btn.getAttribute('data-id'));
        startHeroAutoSwitch();
      });
    });

    /* Tabs */
    document.querySelectorAll('.tab-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active-tab'));
        btn.classList.add('active-tab');
        currentTag = btn.getAttribute('data-tag');
        renderProducts();
        setTimeout(initScrollReveal, 50);
      });
    });

    /* Category cards */
    document.querySelectorAll('.category-card').forEach(card => {
      card.addEventListener('click', () => {
        const cat = card.getAttribute('data-cat');
        document.querySelectorAll('.category-card').forEach(c => c.classList.remove('active-cat'));
        card.classList.add('active-cat');
        currentCategory = cat;
        const sel = document.getElementById('category-select');
        if (sel) sel.value = cat;
        renderProducts();
        setTimeout(initScrollReveal, 50);
        document.getElementById('katalog')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    });

    /* Search input */
    let searchTimer = null;
    document.getElementById('search-input')?.addEventListener('input', (e) => {
      clearTimeout(searchTimer);
      searchTimer = setTimeout(() => {
        currentSearch = e.target.value;
        renderProducts();
        setTimeout(initScrollReveal, 50);
      }, 280);
    });

    /* Category select */
    document.getElementById('category-select')?.addEventListener('change', (e) => {
      currentCategory = e.target.value;
      document.querySelectorAll('.category-card').forEach(c => {
        c.classList.toggle('active-cat', c.getAttribute('data-cat') === currentCategory);
      });
      renderProducts();
      setTimeout(initScrollReveal, 50);
    });

    /* Price range select */
    document.getElementById('price-range-select')?.addEventListener('change', (e) => {
      currentPriceRange = e.target.value;
      renderProducts();
      setTimeout(initScrollReveal, 50);
    });

    /* Sort select */
    document.getElementById('sort-select')?.addEventListener('change', (e) => {
      currentSort = e.target.value;
      renderProducts();
      setTimeout(initScrollReveal, 50);
    });

    /* Quick chips */
    document.querySelectorAll('.quick-chip').forEach(chip => {
      chip.addEventListener('click', () => {
        const kw = chip.getAttribute('data-keyword');
        const si = document.getElementById('search-input');
        if (si) { si.value = kw; si.dispatchEvent(new Event('input')); }
        document.getElementById('katalog')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    });

    /* Reset filters */
    document.getElementById('reset-filter-btn')?.addEventListener('click', resetAllFilters);
    document.getElementById('empty-reset-btn')?.addEventListener('click', resetAllFilters);

    /* Footer category links */
    document.querySelectorAll('.footer-filter-link').forEach(a => {
      a.addEventListener('click', () => {
        const cat = a.getAttribute('data-cat');
        if (cat) {
          currentCategory = cat;
          const sel = document.getElementById('category-select');
          if (sel) sel.value = cat;
          document.querySelectorAll('.category-card').forEach(c => {
            c.classList.toggle('active-cat', c.getAttribute('data-cat') === cat);
          });
          renderProducts();
          setTimeout(initScrollReveal, 50);
        }
      });
    });
  }

  /* ============================================================
     INIT
  ============================================================ */
  function init() {
    renderProducts();
    updateCartBadge();
    updateWishlistBadge();
    initScrollReveal();
    initCounters();
    initNavScroll();
    startHeroAutoSwitch();
    wireEvents();

    /* Deferred reveal for initial product cards */
    setTimeout(initScrollReveal, 150);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

})();
