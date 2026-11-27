/**
 * OWEN SHOES - Premium Footwear Store
 * Script Logika Interaktif & Keamanan Anti-XSS (Modern Edition)
 */

(function () {
  'use strict';

  // --- DATA KATALOG PRODUK REALISTIS ---
  const PRODUCTS = [
    {
      id: 'os-01',
      name: 'Air Velocity Runner Pro',
      category: 'Running Shoes',
      tag: 'Terlaris',
      originalPrice: 1499000,
      discountPrice: 1199000,
      image: 'https://images.unsplash.com/photo-1600185365926-3a2ce3cdb9eb?auto=format&fit=crop&w=900&q=80',
      colors: ['Hitam Neon', 'Abu Putih', 'Oranye Solar'],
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
      colors: ['Pastel White', 'Midnight Black'],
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
      colors: ['Camel Tan', 'Navy Mist', 'Triple Black'],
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
      colors: ['Volt Orange', 'Stealth Grey'],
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
      colors: ['Chalk White', 'Retro Forest'],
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
      colors: ['Onyx Black', 'Heather Grey'],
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
      image: 'https://images.unsplash.com/photo-1539185441755-769473a23570?auto=format&fit=crop&w=900&q=80',
      colors: ['Burnished Brown', 'Deep Black'],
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
      colors: ['Mocha Brown', 'Midnight Blue'],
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
      image: 'https://images.unsplash.com/photo-1560769629-975ec94e6a86?auto=format&fit=crop&w=900&q=80',
      colors: ['Espresso Brown', 'Glossy Black'],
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
      colors: ['Sand Dune', 'Carbon Black'],
      sizes: [38, 39, 40, 41, 42],
      stock: 16,
      description: 'Sepatu kasual harian berbobot ekstra ringan dengan sol fleksibel berlekuk untuk langkah dinamis tanpa rasa lelah.'
    }
  ];

  // --- STATE MANAJEMEN ---
  const WHATSAPP_NUMBER = '6281234567890';
  const CART_STORAGE_KEY = 'owen_shoes_cart_v1';
  const WISHLIST_STORAGE_KEY = 'owen_shoes_wishlist_v1';

  let currentCategory = 'all';
  let currentPriceRange = 'all';
  let currentTag = 'all';
  let currentSearchQuery = '';
  let currentSort = 'default';

  let appliedVoucher = null; // { code: 'OWEN10', type: 'percent', value: 10 } or { code: 'GRATISONGKIR', type: 'nominal', value: 30000 }

  let activeModalProduct = null;
  let modalSelectedColor = '';
  let modalSelectedSize = null;
  let modalSelectedQty = 1;

  // --- FORMATTER RUPIAH ---
  function formatRupiah(number) {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(number);
  }

  // --- TOAST NOTIFICATION (ANTI-ALERT, ANTI-XSS) ---
  function showToast(message, type = 'info') {
    const container = document.getElementById('toast-container');
    if (!container) return;

    const toast = document.createElement('div');
    toast.className = 'toast-item max-w-sm px-4 py-3 rounded-2xl shadow-2xl flex items-center space-x-3 text-xs font-bold text-white border glass-panel';

    if (type === 'success') {
      toast.classList.add('bg-green-600', 'border-green-500');
    } else if (type === 'error') {
      toast.classList.add('bg-red-600', 'border-red-500');
    } else {
      toast.classList.add('bg-brand-orange', 'border-orange-500');
    }

    const textSpan = document.createElement('span');
    textSpan.textContent = message; // Proteksi XSS via textContent
    toast.appendChild(textSpan);

    container.appendChild(toast);

    setTimeout(() => {
      toast.classList.add('hide');
      setTimeout(() => {
        if (toast.parentNode) {
          toast.parentNode.removeChild(toast);
        }
      }, 300);
    }, 2800);
  }

  // --- LOCALSTORAGE WISHLIST (DISUKAI) ---
  function getWishlist() {
    try {
      const data = localStorage.getItem(WISHLIST_STORAGE_KEY);
      return data ? JSON.parse(data) : [];
    } catch (e) {
      return [];
    }
  }

  function saveWishlist(list) {
    try {
      localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(list));
      updateWishlistUI();
    } catch (e) {
      showToast('Gagal menyimpan daftar disukai.', 'error');
    }
  }

  function toggleWishlist(productId) {
    const list = getWishlist();
    const index = list.indexOf(productId);
    const prod = PRODUCTS.find(p => p.id === productId);
    const prodName = prod ? prod.name : 'Produk';

    if (index > -1) {
      list.splice(index, 1);
      saveWishlist(list);
      showToast('"' + prodName + '" dihapus dari Disukai.', 'info');
    } else {
      list.push(productId);
      saveWishlist(list);
      showToast('"' + prodName + '" ditambahkan ke Disukai!', 'success');
    }
    filterProducts(); // update heart icons on catalog
  }

  function updateWishlistUI() {
    const list = getWishlist();
    const countBadge = document.getElementById('wishlist-counter-badge');
    const drawerCount = document.getElementById('wishlist-drawer-count');
    const container = document.getElementById('wishlist-items-container');
    const emptyView = document.getElementById('wishlist-empty-view');

    if (countBadge) countBadge.textContent = String(list.length);
    if (drawerCount) drawerCount.textContent = list.length + ' produk';

    if (!container) return;
    while (container.firstChild) {
      container.removeChild(container.firstChild);
    }

    if (list.length === 0) {
      if (emptyView) emptyView.classList.remove('hidden');
      return;
    }

    if (emptyView) emptyView.classList.add('hidden');

    list.forEach(id => {
      const product = PRODUCTS.find(p => p.id === id);
      if (!product) return;

      const itemEl = document.createElement('div');
      itemEl.className = 'p-3 rounded-2xl bg-gray-900 border border-gray-800 flex items-center space-x-3';

      const img = document.createElement('img');
      img.src = product.image;
      img.alt = product.name;
      img.className = 'w-16 h-16 rounded-xl object-cover flex-shrink-0 cursor-pointer';
      img.addEventListener('click', () => {
        closeWishlistDrawer();
        openProductModal(product);
      });
      itemEl.appendChild(img);

      const infoDiv = document.createElement('div');
      infoDiv.className = 'flex-grow min-w-0';

      const title = document.createElement('h4');
      title.className = 'text-xs font-bold text-white truncate cursor-pointer hover:text-brand-orange';
      title.textContent = product.name;
      title.addEventListener('click', () => {
        closeWishlistDrawer();
        openProductModal(product);
      });
      infoDiv.appendChild(title);

      const price = document.createElement('p');
      price.className = 'text-xs font-black text-brand-orange mt-0.5';
      price.textContent = formatRupiah(product.discountPrice);
      infoDiv.appendChild(price);

      itemEl.appendChild(infoDiv);

      const delBtn = document.createElement('button');
      delBtn.type = 'button';
      delBtn.className = 'text-gray-400 hover:text-red-500 p-2 focus:outline-none';
      delBtn.setAttribute('aria-label', 'Hapus dari Disukai');
      delBtn.innerHTML = '<svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path></svg>';
      delBtn.addEventListener('click', () => toggleWishlist(product.id));
      itemEl.appendChild(delBtn);

      container.appendChild(itemEl);
    });
  }

  // --- LOCALSTORAGE KERANJANG BELANJA ---
  function getCart() {
    try {
      const data = localStorage.getItem(CART_STORAGE_KEY);
      return data ? JSON.parse(data) : [];
    } catch (e) {
      return [];
    }
  }

  function saveCart(cart) {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
      updateCartUI();
    } catch (e) {
      showToast('Gagal menyimpan keranjang belanja.', 'error');
    }
  }

  function addToCart(product, size, color, quantity) {
    if (!size) {
      showToast('Pilih ukuran sepatu terlebih dahulu!', 'error');
      return false;
    }
    if (!color) {
      showToast('Pilih varian warna terlebih dahulu!', 'error');
      return false;
    }

    const cart = getCart();
    const existingIndex = cart.findIndex(
      item => item.id === product.id && item.size === size && item.color === color
    );

    if (existingIndex > -1) {
      const newQty = cart[existingIndex].quantity + quantity;
      if (newQty > product.stock) {
        showToast('Jumlah melebihi stok yang tersedia (' + product.stock + ')', 'error');
        return false;
      }
      cart[existingIndex].quantity = newQty;
    } else {
      cart.push({
        id: product.id,
        name: product.name,
        category: product.category,
        price: product.discountPrice,
        image: product.image,
        color: color,
        size: size,
        quantity: quantity,
        stock: product.stock
      });
    }

    saveCart(cart);
    showToast('"' + product.name + '" berhasil masuk keranjang!', 'success');
    return true;
  }

  function updateCartItemQty(index, change) {
    const cart = getCart();
    if (!cart[index]) return;

    const newQty = cart[index].quantity + change;
    if (newQty <= 0) {
      cart.splice(index, 1);
      showToast('Produk dihapus dari keranjang.', 'info');
    } else if (newQty > cart[index].stock) {
      showToast('Batas stok tercapai (' + cart[index].stock + ' pasang).', 'error');
      return;
    } else {
      cart[index].quantity = newQty;
    }
    saveCart(cart);
  }

  function removeCartItem(index) {
    const cart = getCart();
    if (cart[index]) {
      const removedName = cart[index].name;
      cart.splice(index, 1);
      saveCart(cart);
      showToast('"' + removedName + '" dihapus dari keranjang.', 'info');
    }
  }

  function clearCart() {
    const cart = getCart();
    if (cart.length === 0) {
      showToast('Keranjang sudah dalam keadaan kosong.', 'info');
      return;
    }
    saveCart([]);
    showToast('Keranjang berhasil dikosongkan.', 'info');
  }

  // --- VOUCHER DISKON SISTEM ---
  function applyVoucherCode(code) {
    const trimmed = code.toUpperCase().trim();
    const statusMsg = document.getElementById('voucher-status-msg');

    if (!trimmed) {
      appliedVoucher = null;
      if (statusMsg) statusMsg.classList.add('hidden');
      updateCartUI();
      return;
    }

    if (trimmed === 'OWEN10') {
      appliedVoucher = { code: 'OWEN10', type: 'percent', value: 10 };
      if (statusMsg) {
        statusMsg.textContent = '✓ Voucher OWEN10 aktif: Diskon 10%!';
        statusMsg.classList.remove('hidden');
      }
      showToast('Voucher diskon 10% berhasil digunakan!', 'success');
    } else if (trimmed === 'GRATISONGKIR') {
      appliedVoucher = { code: 'GRATISONGKIR', type: 'nominal', value: 30000 };
      if (statusMsg) {
        statusMsg.textContent = '✓ Voucher GRATISONGKIR aktif: Potongan Rp 30.000!';
        statusMsg.classList.remove('hidden');
      }
      showToast('Voucher subsidi ongkir berhasil digunakan!', 'success');
    } else {
      appliedVoucher = null;
      if (statusMsg) {
        statusMsg.textContent = '✗ Kode voucher tidak valid atau kedaluwarsa.';
        statusMsg.classList.remove('hidden');
        statusMsg.className = 'text-xxs text-red-400 font-semibold';
      }
      showToast('Kode voucher tidak ditemukan.', 'error');
    }
    updateCartUI();
  }

  // --- PEMBARUAN TAMPILAN KERANJANG (CART UI) ---
  function updateCartUI() {
    const cart = getCart();
    const totalCount = cart.reduce((sum, item) => sum + item.quantity, 0);
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

    let discountAmount = 0;
    if (appliedVoucher && subtotal > 0) {
      if (appliedVoucher.type === 'percent') {
        discountAmount = Math.round(subtotal * (appliedVoucher.value / 100));
      } else if (appliedVoucher.type === 'nominal') {
        discountAmount = Math.min(appliedVoucher.value, subtotal);
      }
    }
    const finalTotal = Math.max(0, subtotal - discountAmount);

    // Badges Update
    const badge = document.getElementById('cart-counter-badge');
    if (badge) badge.textContent = String(totalCount);

    const mobileBadge = document.getElementById('mobile-dock-badge');
    if (mobileBadge) mobileBadge.textContent = String(totalCount);

    const drawerCount = document.getElementById('cart-drawer-count');
    if (drawerCount) drawerCount.textContent = totalCount + ' item';

    const subtotalEl = document.getElementById('cart-subtotal-price');
    if (subtotalEl) subtotalEl.textContent = formatRupiah(subtotal);

    const discountRow = document.getElementById('cart-discount-row');
    const discountValEl = document.getElementById('cart-discount-value');
    if (discountRow && discountValEl) {
      if (discountAmount > 0) {
        discountRow.classList.remove('hidden');
        discountValEl.textContent = '- ' + formatRupiah(discountAmount);
      } else {
        discountRow.classList.add('hidden');
      }
    }

    const totalPriceEl = document.getElementById('cart-total-price');
    if (totalPriceEl) totalPriceEl.textContent = formatRupiah(finalTotal);

    const container = document.getElementById('cart-items-container');
    const emptyView = document.getElementById('cart-empty-view');
    const footerView = document.getElementById('cart-footer-view');

    if (!container) return;
    while (container.firstChild) {
      container.removeChild(container.firstChild);
    }

    if (cart.length === 0) {
      if (emptyView) emptyView.classList.remove('hidden');
      if (footerView) footerView.classList.add('hidden');
      return;
    }

    if (emptyView) emptyView.classList.add('hidden');
    if (footerView) footerView.classList.remove('hidden');

    cart.forEach((item, index) => {
      const itemEl = document.createElement('div');
      itemEl.className = 'p-3 rounded-2xl bg-gray-900 border border-gray-800 flex items-center space-x-3';

      const img = document.createElement('img');
      img.src = item.image;
      img.alt = item.name;
      img.className = 'w-16 h-16 rounded-xl object-cover flex-shrink-0';
      itemEl.appendChild(img);

      const infoDiv = document.createElement('div');
      infoDiv.className = 'flex-grow min-w-0';

      const title = document.createElement('h4');
      title.className = 'text-xs font-bold text-white truncate';
      title.textContent = item.name;
      infoDiv.appendChild(title);

      const meta = document.createElement('p');
      meta.className = 'text-xxs text-gray-400 mt-0.5';
      meta.textContent = 'Size: ' + item.size + ' | ' + item.color;
      infoDiv.appendChild(meta);

      const price = document.createElement('p');
      price.className = 'text-xs font-black text-brand-orange mt-1';
      price.textContent = formatRupiah(item.price);
      infoDiv.appendChild(price);

      itemEl.appendChild(infoDiv);

      const controlsDiv = document.createElement('div');
      controlsDiv.className = 'flex flex-col items-end space-y-1';

      const deleteBtn = document.createElement('button');
      deleteBtn.type = 'button';
      deleteBtn.className = 'text-gray-400 hover:text-red-400 p-1 focus:outline-none';
      deleteBtn.setAttribute('aria-label', 'Hapus Produk');
      deleteBtn.innerHTML = '<svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path></svg>';
      deleteBtn.addEventListener('click', () => removeCartItem(index));
      controlsDiv.appendChild(deleteBtn);

      const qtyGroup = document.createElement('div');
      qtyGroup.className = 'inline-flex items-center rounded-xl bg-gray-950 border border-gray-800 text-xs';

      const minusBtn = document.createElement('button');
      minusBtn.type = 'button';
      minusBtn.className = 'w-6 h-6 flex items-center justify-center text-gray-300 hover:text-white font-bold';
      minusBtn.textContent = '-';
      minusBtn.addEventListener('click', () => updateCartItemQty(index, -1));
      qtyGroup.appendChild(minusBtn);

      const qtyVal = document.createElement('span');
      qtyVal.className = 'w-6 text-center font-bold text-white text-xs';
      qtyVal.textContent = String(item.quantity);
      qtyGroup.appendChild(qtyVal);

      const plusBtn = document.createElement('button');
      plusBtn.type = 'button';
      plusBtn.className = 'w-6 h-6 flex items-center justify-center text-gray-300 hover:text-white font-bold';
      plusBtn.textContent = '+';
      plusBtn.addEventListener('click', () => updateCartItemQty(index, 1));
      qtyGroup.appendChild(plusBtn);

      controlsDiv.appendChild(qtyGroup);
      itemEl.appendChild(controlsDiv);

      container.appendChild(itemEl);
    });
  }

  // --- CHECKOUT WHATSAPP OTOMATIS BERSIH & AMAN ---
  function checkoutViaWhatsApp() {
    const cart = getCart();
    if (cart.length === 0) {
      showToast('Keranjang Anda masih kosong!', 'error');
      return;
    }

    const nameInput = document.getElementById('checkout-name');
    const phoneInput = document.getElementById('checkout-phone');
    const addressInput = document.getElementById('checkout-address');
    const notesInput = document.getElementById('checkout-notes');

    const buyerName = nameInput && nameInput.value.trim() ? nameInput.value.trim() : '-';
    const buyerPhone = phoneInput && phoneInput.value.trim() ? phoneInput.value.trim() : '-';
    const buyerAddress = addressInput && addressInput.value.trim() ? addressInput.value.trim() : '-';
    const buyerNotes = notesInput && notesInput.value.trim() ? notesInput.value.trim() : 'Tidak ada catatan khusus';

    let subtotal = 0;
    let daftarItemText = '';

    cart.forEach((item, idx) => {
      const itemSub = item.price * item.quantity;
      subtotal += itemSub;
      daftarItemText += (idx + 1) + '. ' + item.name + ' (Ukuran: ' + item.size + ', Warna: ' + item.color + ') x' + item.quantity + ' = ' + formatRupiah(itemSub) + '\n';
    });

    let discountAmount = 0;
    let voucherText = '';
    if (appliedVoucher) {
      if (appliedVoucher.type === 'percent') {
        discountAmount = Math.round(subtotal * (appliedVoucher.value / 100));
      } else {
        discountAmount = Math.min(appliedVoucher.value, subtotal);
      }
      voucherText = '*Voucher Promo:* ' + appliedVoucher.code + ' (- ' + formatRupiah(discountAmount) + ')\n';
    }

    const finalTotal = Math.max(0, subtotal - discountAmount);

    const pesan =
      'Halo Admin *OWEN SHOES*, saya ingin melakukan pemesanan sepatu:\n\n' +
      '*Rincian Pesanan:*\n' +
      daftarItemText + '\n' +
      '*Subtotal:* ' + formatRupiah(subtotal) + '\n' +
      voucherText +
      '*Total Pembayaran:* ' + formatRupiah(finalTotal) + '\n\n' +
      '*Data Pengiriman Pembeli:*\n' +
      '- Nama Penerima: ' + buyerName + '\n' +
      '- No. WhatsApp: ' + buyerPhone + '\n' +
      '- Alamat Lengkap: ' + buyerAddress + '\n' +
      '- Catatan Tambahan: ' + buyerNotes + '\n\n' +
      'Mohon konfirmasi ketersediaan stok & nomor rekening pembayaran resmi toko. Terima kasih!';

    const encodedPesan = encodeURIComponent(pesan);
    const waUrl = 'https://wa.me/' + WHATSAPP_NUMBER + '?text=' + encodedPesan;

    window.open(waUrl, '_blank', 'noopener,noreferrer');
  }

  // --- FILTER & RENDER PRODUK KATALOG ---
  function filterProducts() {
    const query = currentSearchQuery.toLowerCase().trim();
    const wishlist = getWishlist();

    const filtered = PRODUCTS.filter(product => {
      if (currentCategory !== 'all' && product.category !== currentCategory) {
        return false;
      }
      if (currentTag !== 'all' && product.tag !== currentTag) {
        return false;
      }
      if (currentPriceRange === 'under-800' && product.discountPrice >= 800000) {
        return false;
      }
      if (currentPriceRange === '800-1200' && (product.discountPrice < 800000 || product.discountPrice > 1200000)) {
        return false;
      }
      if (currentPriceRange === 'above-1200' && product.discountPrice <= 1200000) {
        return false;
      }
      if (query && !product.name.toLowerCase().includes(query)) {
        return false;
      }
      return true;
    });

    if (currentSort === 'price-low') {
      filtered.sort((a, b) => a.discountPrice - b.discountPrice);
    } else if (currentSort === 'price-high') {
      filtered.sort((a, b) => b.discountPrice - a.discountPrice);
    } else if (currentSort === 'name-az') {
      filtered.sort((a, b) => a.name.localeCompare(b.name));
    }

    renderProductGrid(filtered, wishlist);
  }

  function renderProductGrid(products, wishlist) {
    const grid = document.getElementById('product-grid');
    const emptyState = document.getElementById('empty-state');
    const countBadge = document.getElementById('product-count');

    if (!grid) return;
    if (countBadge) countBadge.textContent = String(products.length);

    while (grid.firstChild) {
      grid.removeChild(grid.firstChild);
    }

    if (products.length === 0) {
      if (emptyState) emptyState.classList.remove('hidden');
      return;
    }

    if (emptyState) emptyState.classList.add('hidden');

    products.forEach(product => {
      const isWishlisted = wishlist.includes(product.id);

      const card = document.createElement('div');
      card.className = 'product-card rounded-3xl bg-gray-900 border border-gray-800 overflow-hidden flex flex-col justify-between group glass-panel';

      // Wrapper Gambar
      const imageWrapper = document.createElement('div');
      imageWrapper.className = 'relative overflow-hidden aspect-w-4 aspect-h-3 bg-gray-950 cursor-pointer';

      const img = document.createElement('img');
      img.src = product.image;
      img.alt = product.name;
      img.loading = 'lazy';
      img.className = 'w-full h-60 object-cover object-center group-hover:scale-105 transition-transform duration-500';
      img.addEventListener('click', () => openProductModal(product));
      imageWrapper.appendChild(img);

      // Badge Tag (Terbaru, Terlaris, Unggulan)
      const badge = document.createElement('span');
      badge.className = 'absolute top-3 left-3 px-3 py-1 rounded-full text-xxs font-black tracking-wider uppercase bg-brand-orange text-white shadow-lg';
      badge.textContent = product.tag;
      imageWrapper.appendChild(badge);

      // Wishlist Heart Icon Button
      const heartBtn = document.createElement('button');
      heartBtn.type = 'button';
      heartBtn.className = 'wishlist-heart-btn absolute top-3 right-3 p-2 rounded-xl bg-gray-900/80 backdrop-blur shadow transition-transform hover:scale-110 focus:outline-none';
      if (isWishlisted) heartBtn.classList.add('active');
      heartBtn.setAttribute('title', isWishlisted ? 'Hapus dari Disukai' : 'Simpan ke Disukai');
      heartBtn.innerHTML = '<svg class="w-4 h-4 ' + (isWishlisted ? 'text-red-500' : 'text-gray-300') + '" fill="currentColor" viewBox="0 0 24 24"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>';
      heartBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        toggleWishlist(product.id);
      });
      imageWrapper.appendChild(heartBtn);

      card.appendChild(imageWrapper);

      // Body Card
      const body = document.createElement('div');
      body.className = 'p-5 flex-grow flex flex-col justify-between';

      const upper = document.createElement('div');
      const catText = document.createElement('span');
      catText.className = 'text-xxs font-bold text-gray-400 uppercase tracking-widest';
      catText.textContent = product.category;
      upper.appendChild(catText);

      const title = document.createElement('h3');
      title.className = 'text-base font-bold text-white mt-1 group-hover:text-brand-orange transition-colors cursor-pointer';
      title.textContent = product.name;
      title.addEventListener('click', () => openProductModal(product));
      upper.appendChild(title);

      const desc = document.createElement('p');
      desc.className = 'text-xs text-gray-400 mt-1.5 line-clamp-2 leading-relaxed';
      desc.textContent = product.description;
      upper.appendChild(desc);

      body.appendChild(upper);

      // Footer Card (Harga & Tombol)
      const lower = document.createElement('div');
      lower.className = 'pt-4 mt-4 border-t border-gray-800 flex items-center justify-between';

      const priceBox = document.createElement('div');
      const origPrice = document.createElement('span');
      origPrice.className = 'text-xxs text-gray-500 line-through block';
      origPrice.textContent = formatRupiah(product.originalPrice);
      priceBox.appendChild(origPrice);

      const discPrice = document.createElement('span');
      discPrice.className = 'text-base font-black text-brand-orange';
      discPrice.textContent = formatRupiah(product.discountPrice);
      priceBox.appendChild(discPrice);

      lower.appendChild(priceBox);

      const actionBtn = document.createElement('button');
      actionBtn.type = 'button';
      actionBtn.className = 'px-4 py-2 rounded-xl bg-gray-800 hover:bg-brand-orange text-white text-xs font-bold transition-all focus:outline-none flex items-center space-x-1.5 shadow';
      actionBtn.innerHTML = '<svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"></path></svg><span>Detail</span>';
      actionBtn.addEventListener('click', () => openProductModal(product));

      lower.appendChild(actionBtn);
      body.appendChild(lower);

      card.appendChild(body);
      grid.appendChild(card);
    });
  }

  // --- MODAL DETAIL PRODUK ---
  function openProductModal(product) {
    activeModalProduct = product;
    modalSelectedQty = 1;
    modalSelectedColor = product.colors && product.colors.length > 0 ? product.colors[0] : '';
    modalSelectedSize = product.sizes && product.sizes.length > 0 ? product.sizes[0] : null;

    const modal = document.getElementById('product-modal');
    if (!modal) return;

    document.getElementById('modal-image').src = product.image;
    document.getElementById('modal-image').alt = product.name;
    document.getElementById('modal-badge').textContent = product.tag;
    document.getElementById('modal-category').textContent = product.category;
    document.getElementById('modal-title').textContent = product.name;
    document.getElementById('modal-discount-price').textContent = formatRupiah(product.discountPrice);
    document.getElementById('modal-original-price').textContent = formatRupiah(product.originalPrice);
    document.getElementById('modal-description').textContent = product.description;
    document.getElementById('modal-stock').textContent = String(product.stock);
    document.getElementById('modal-qty-value').textContent = '1';

    // Wishlist Button inside modal
    const modalWishlistBtn = document.getElementById('modal-wishlist-toggle');
    if (modalWishlistBtn) {
      const wishlist = getWishlist();
      const isWishlisted = wishlist.includes(product.id);
      modalWishlistBtn.innerHTML = '<svg class="w-5 h-5 ' + (isWishlisted ? 'text-red-500' : 'text-gray-300') + '" fill="currentColor" viewBox="0 0 24 24"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>';
      modalWishlistBtn.onclick = () => {
        toggleWishlist(product.id);
        openProductModal(product); // refresh heart state
      };
    }

    // Render Warna
    const colorsContainer = document.getElementById('modal-colors-container');
    while (colorsContainer.firstChild) {
      colorsContainer.removeChild(colorsContainer.firstChild);
    }
    product.colors.forEach((col, idx) => {
      const colBtn = document.createElement('button');
      colBtn.type = 'button';
      colBtn.className = 'color-option-btn px-3 py-1.5 rounded-xl text-xs font-semibold border border-gray-800 bg-gray-900 text-gray-200 focus:outline-none';
      if (idx === 0) colBtn.classList.add('selected');
      colBtn.textContent = col;
      colBtn.addEventListener('click', () => {
        const allColBtns = colorsContainer.querySelectorAll('.color-option-btn');
        allColBtns.forEach(b => b.classList.remove('selected'));
        colBtn.classList.add('selected');
        modalSelectedColor = col;
      });
      colorsContainer.appendChild(colBtn);
    });

    // Render Ukuran
    const sizesContainer = document.getElementById('modal-sizes-container');
    while (sizesContainer.firstChild) {
      sizesContainer.removeChild(sizesContainer.firstChild);
    }
    product.sizes.forEach((sz, idx) => {
      const szBtn = document.createElement('button');
      szBtn.type = 'button';
      szBtn.className = 'size-option-btn py-2 rounded-xl text-xs font-bold border border-gray-800 bg-gray-900 text-gray-200 focus:outline-none text-center';
      if (idx === 0) szBtn.classList.add('selected');
      szBtn.textContent = String(sz);
      szBtn.addEventListener('click', () => {
        const allSzBtns = sizesContainer.querySelectorAll('.size-option-btn');
        allSzBtns.forEach(b => b.classList.remove('selected'));
        szBtn.classList.add('selected');
        modalSelectedSize = sz;
      });
      sizesContainer.appendChild(szBtn);
    });

    modal.classList.remove('hidden');
    setTimeout(() => {
      modal.classList.add('show', 'opacity-100');
    }, 10);
    document.body.style.overflow = 'hidden';
  }

  function closeProductModal() {
    const modal = document.getElementById('product-modal');
    if (!modal) return;
    modal.classList.remove('opacity-100');
    setTimeout(() => {
      modal.classList.add('hidden');
      modal.classList.remove('show');
      document.body.style.overflow = '';
      activeModalProduct = null;
    }, 200);
  }

  // --- MODAL INSTANT WHATSAPP CHECKOUT ---
  function instantWhatsAppFromModal() {
    if (!activeModalProduct) return;
    if (!modalSelectedSize) {
      showToast('Pilih ukuran sepatu terlebih dahulu!', 'error');
      return;
    }
    if (!modalSelectedColor) {
      showToast('Pilih warna sepatu terlebih dahulu!', 'error');
      return;
    }

    const subtotal = activeModalProduct.discountPrice * modalSelectedQty;
    const pesan =
      'Halo Admin *OWEN SHOES*, saya tertarik memesan langsung produk berikut:\n\n' +
      '*Produk:* ' + activeModalProduct.name + '\n' +
      '*Ukuran:* ' + modalSelectedSize + '\n' +
      '*Warna:* ' + modalSelectedColor + '\n' +
      '*Jumlah:* ' + modalSelectedQty + ' pasang\n' +
      '*Total Harga:* ' + formatRupiah(subtotal) + '\n\n' +
      'Apakah stok nomor ' + modalSelectedSize + ' masih tersedia? Terima kasih!';

    const encodedPesan = encodeURIComponent(pesan);
    const waUrl = 'https://wa.me/' + WHATSAPP_NUMBER + '?text=' + encodedPesan;

    window.open(waUrl, '_blank', 'noopener,noreferrer');
  }

  // --- DRAWERS & MODALS HANDLERS ---
  function openCartDrawer() {
    const overlay = document.getElementById('cart-drawer-overlay');
    const drawer = document.getElementById('cart-drawer');
    if (!overlay || !drawer) return;

    overlay.classList.remove('hidden');
    setTimeout(() => {
      drawer.classList.add('open');
    }, 10);
    document.body.style.overflow = 'hidden';
  }

  function closeCartDrawer() {
    const overlay = document.getElementById('cart-drawer-overlay');
    const drawer = document.getElementById('cart-drawer');
    if (!overlay || !drawer) return;

    drawer.classList.remove('open');
    setTimeout(() => {
      overlay.classList.add('hidden');
      document.body.style.overflow = '';
    }, 300);
  }

  function openWishlistDrawer() {
    const overlay = document.getElementById('wishlist-drawer-overlay');
    const drawer = document.getElementById('wishlist-drawer');
    if (!overlay || !drawer) return;

    updateWishlistUI();
    overlay.classList.remove('hidden');
    setTimeout(() => {
      drawer.classList.add('open');
    }, 10);
    document.body.style.overflow = 'hidden';
  }

  function closeWishlistDrawer() {
    const overlay = document.getElementById('wishlist-drawer-overlay');
    const drawer = document.getElementById('wishlist-drawer');
    if (!overlay || !drawer) return;

    drawer.classList.remove('open');
    setTimeout(() => {
      overlay.classList.add('hidden');
      document.body.style.overflow = '';
    }, 300);
  }

  function openSizeGuideModal() {
    const modal = document.getElementById('size-guide-modal');
    if (!modal) return;
    modal.classList.remove('hidden');
    setTimeout(() => {
      modal.classList.add('show', 'opacity-100');
    }, 10);
    document.body.style.overflow = 'hidden';
  }

  function closeSizeGuideModal() {
    const modal = document.getElementById('size-guide-modal');
    if (!modal) return;
    modal.classList.remove('opacity-100');
    setTimeout(() => {
      modal.classList.add('hidden');
      modal.classList.remove('show');
      document.body.style.overflow = '';
    }, 200);
  }

  // --- HERO INTERACTIVE MODEL SWITCHER ---
  function switchHeroShoe(shoeId) {
    const shoe = PRODUCTS.find(p => p.id === shoeId);
    if (!shoe) return;

    const img = document.getElementById('hero-featured-image');
    const title = document.getElementById('hero-shoe-title');
    const desc = document.getElementById('hero-shoe-desc');
    const origPrice = document.getElementById('hero-original-price');
    const discPrice = document.getElementById('hero-discount-price');
    const badgeTag = document.getElementById('hero-badge-tag');

    if (img) img.src = shoe.image;
    if (title) title.textContent = shoe.name;
    if (desc) desc.textContent = shoe.description;
    if (origPrice) origPrice.textContent = formatRupiah(shoe.originalPrice);
    if (discPrice) discPrice.textContent = formatRupiah(shoe.discountPrice);
    if (badgeTag) badgeTag.textContent = 'Koleksi ' + shoe.category;

    const buttons = document.querySelectorAll('.hero-switcher-btn');
    buttons.forEach(btn => {
      if (btn.getAttribute('data-id') === shoeId) {
        btn.classList.remove('border-transparent', 'opacity-70');
        btn.classList.add('border-brand-orange', 'opacity-100');
      } else {
        btn.classList.add('border-transparent', 'opacity-70');
        btn.classList.remove('border-brand-orange', 'opacity-100');
      }
    });
  }

  // --- INISIALISASI EVENT LISTENERS ---
  function initEvents() {
    // Mobile Nav Toggle
    const mobileBtn = document.getElementById('mobile-menu-btn');
    const mobileNav = document.getElementById('mobile-nav');
    if (mobileBtn && mobileNav) {
      mobileBtn.addEventListener('click', () => {
        mobileNav.classList.toggle('hidden');
      });
      const mobileLinks = mobileNav.querySelectorAll('.mobile-nav-link');
      mobileLinks.forEach(link => {
        link.addEventListener('click', () => mobileNav.classList.add('hidden'));
      });
    }

    // Hero Switcher Buttons
    const heroSwitcherBtns = document.querySelectorAll('.hero-switcher-btn');
    heroSwitcherBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-id');
        if (id) switchHeroShoe(id);
      });
    });

    // Size Guide Modals Triggers
    const sizeGuideBtns = [
      document.getElementById('nav-size-guide-btn'),
      document.getElementById('hero-size-guide-btn'),
      document.getElementById('mobile-size-guide-btn'),
      document.getElementById('modal-size-guide-link'),
      document.getElementById('footer-size-guide-btn')
    ];
    sizeGuideBtns.forEach(btn => {
      if (btn) btn.addEventListener('click', openSizeGuideModal);
    });

    const sizeGuideClose = document.getElementById('size-guide-close-btn');
    const sizeGuideConfirm = document.getElementById('size-guide-confirm-btn');
    const sizeGuideModal = document.getElementById('size-guide-modal');

    if (sizeGuideClose) sizeGuideClose.addEventListener('click', closeSizeGuideModal);
    if (sizeGuideConfirm) sizeGuideConfirm.addEventListener('click', closeSizeGuideModal);
    if (sizeGuideModal) {
      sizeGuideModal.addEventListener('click', (e) => {
        if (e.target === sizeGuideModal) closeSizeGuideModal();
      });
    }

    // Wishlist Drawer Triggers
    const openWishlistBtn = document.getElementById('open-wishlist-btn');
    const closeWishlistBtn = document.getElementById('wishlist-drawer-close');
    const wishlistOverlay = document.getElementById('wishlist-drawer-overlay');
    const mobileDockWishlistBtn = document.getElementById('mobile-dock-wishlist-btn');

    if (openWishlistBtn) openWishlistBtn.addEventListener('click', openWishlistDrawer);
    if (mobileDockWishlistBtn) mobileDockWishlistBtn.addEventListener('click', openWishlistDrawer);
    if (closeWishlistBtn) closeWishlistBtn.addEventListener('click', closeWishlistDrawer);
    if (wishlistOverlay) {
      wishlistOverlay.addEventListener('click', (e) => {
        if (e.target === wishlistOverlay) closeWishlistDrawer();
      });
    }

    // Category Cards Click Handlers
    const categoryCards = document.querySelectorAll('.category-card');
    categoryCards.forEach(card => {
      card.addEventListener('click', () => {
        const cat = card.getAttribute('data-cat');
        if (cat) {
          currentCategory = cat;
          const catSelect = document.getElementById('category-select');
          if (catSelect) catSelect.value = cat;
          filterProducts();
          const target = document.getElementById('katalog');
          if (target) target.scrollIntoView({ behavior: 'smooth' });
        }
      });
    });

    // Quick Search Chips
    const chips = document.querySelectorAll('.quick-chip');
    chips.forEach(chip => {
      chip.addEventListener('click', () => {
        const kw = chip.getAttribute('data-keyword') || '';
        const searchInput = document.getElementById('search-input');
        if (searchInput) {
          searchInput.value = kw;
          currentSearchQuery = kw;
          filterProducts();
        }
      });
    });

    // Footer Filter Links
    const footerLinks = document.querySelectorAll('.footer-filter-link');
    footerLinks.forEach(link => {
      link.addEventListener('click', () => {
        const cat = link.getAttribute('data-cat');
        if (cat) {
          currentCategory = cat;
          const catSelect = document.getElementById('category-select');
          if (catSelect) catSelect.value = cat;
          filterProducts();
        }
      });
    });

    // Tab Filter
    const tabBtns = document.querySelectorAll('.tab-btn');
    tabBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        tabBtns.forEach(b => {
          b.classList.remove('bg-brand-orange', 'text-white', 'shadow');
          b.classList.add('text-gray-300');
        });
        btn.classList.add('bg-brand-orange', 'text-white', 'shadow');
        btn.classList.remove('text-gray-300');

        currentTag = btn.getAttribute('data-tag') || 'all';
        filterProducts();
      });
    });

    // Search Input
    const searchInput = document.getElementById('search-input');
    if (searchInput) {
      searchInput.addEventListener('input', (e) => {
        currentSearchQuery = e.target.value;
        filterProducts();
      });
    }

    // Category Select
    const catSelect = document.getElementById('category-select');
    if (catSelect) {
      catSelect.addEventListener('change', (e) => {
        currentCategory = e.target.value;
        filterProducts();
      });
    }

    // Price Select
    const priceSelect = document.getElementById('price-range-select');
    if (priceSelect) {
      priceSelect.addEventListener('change', (e) => {
        currentPriceRange = e.target.value;
        filterProducts();
      });
    }

    // Sort Select
    const sortSelect = document.getElementById('sort-select');
    if (sortSelect) {
      sortSelect.addEventListener('change', (e) => {
        currentSort = e.target.value;
        filterProducts();
      });
    }

    // Reset Filters
    const resetBtn = document.getElementById('reset-filter-btn');
    const emptyResetBtn = document.getElementById('empty-reset-btn');
    const resetAll = () => {
      currentCategory = 'all';
      currentPriceRange = 'all';
      currentTag = 'all';
      currentSearchQuery = '';
      currentSort = 'default';

      if (searchInput) searchInput.value = '';
      if (catSelect) catSelect.value = 'all';
      if (priceSelect) priceSelect.value = 'all';
      if (sortSelect) sortSelect.value = 'default';

      tabBtns.forEach(b => {
        b.classList.remove('bg-brand-orange', 'text-white', 'shadow');
        b.classList.add('text-gray-300');
      });
      const allTab = document.getElementById('tab-all');
      if (allTab) {
        allTab.classList.add('bg-brand-orange', 'text-white', 'shadow');
        allTab.classList.remove('text-gray-300');
      }

      filterProducts();
    };

    if (resetBtn) resetBtn.addEventListener('click', resetAll);
    if (emptyResetBtn) emptyResetBtn.addEventListener('click', resetAll);

    // Modal Events
    const modalCloseBtn = document.getElementById('modal-close-btn');
    const modal = document.getElementById('product-modal');
    if (modalCloseBtn) modalCloseBtn.addEventListener('click', closeProductModal);
    if (modal) {
      modal.addEventListener('click', (e) => {
        if (e.target === modal) closeProductModal();
      });
    }

    // Modal Qty Buttons
    const qtyMinus = document.getElementById('modal-qty-minus');
    const qtyPlus = document.getElementById('modal-qty-plus');
    const qtyVal = document.getElementById('modal-qty-value');

    if (qtyMinus) {
      qtyMinus.addEventListener('click', () => {
        if (modalSelectedQty > 1) {
          modalSelectedQty -= 1;
          if (qtyVal) qtyVal.textContent = String(modalSelectedQty);
        }
      });
    }

    if (qtyPlus) {
      qtyPlus.addEventListener('click', () => {
        if (activeModalProduct && modalSelectedQty < activeModalProduct.stock) {
          modalSelectedQty += 1;
          if (qtyVal) qtyVal.textContent = String(modalSelectedQty);
        } else if (activeModalProduct) {
          showToast('Maksimal stok tercapai (' + activeModalProduct.stock + ' pasang).', 'error');
        }
      });
    }

    // Modal Add Cart
    const modalAddCartBtn = document.getElementById('modal-add-cart-btn');
    if (modalAddCartBtn) {
      modalAddCartBtn.addEventListener('click', () => {
        if (!activeModalProduct) return;
        const success = addToCart(
          activeModalProduct,
          modalSelectedSize,
          modalSelectedColor,
          modalSelectedQty
        );
        if (success) {
          closeProductModal();
          openCartDrawer();
        }
      });
    }

    // Modal Instant WA
    const modalInstantWABtn = document.getElementById('modal-instant-wa-btn');
    if (modalInstantWABtn) {
      modalInstantWABtn.addEventListener('click', instantWhatsAppFromModal);
    }

    // Voucher Promo Apply Button
    const voucherBtn = document.getElementById('voucher-apply-btn');
    const voucherInput = document.getElementById('voucher-input');
    if (voucherBtn && voucherInput) {
      voucherBtn.addEventListener('click', () => {
        applyVoucherCode(voucherInput.value);
      });
      voucherInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
          e.preventDefault();
          applyVoucherCode(voucherInput.value);
        }
      });
    }

    // Cart Drawer Open/Close
    const openCartBtn = document.getElementById('open-cart-btn');
    const closeCartBtn = document.getElementById('cart-drawer-close');
    const cartOverlay = document.getElementById('cart-drawer-overlay');
    const cartBrowseBtn = document.getElementById('cart-browse-btn');
    const mobileDockCartBtn = document.getElementById('mobile-dock-cart-btn');

    if (openCartBtn) openCartBtn.addEventListener('click', openCartDrawer);
    if (mobileDockCartBtn) mobileDockCartBtn.addEventListener('click', openCartDrawer);
    if (closeCartBtn) closeCartBtn.addEventListener('click', closeCartDrawer);
    if (cartBrowseBtn) {
      cartBrowseBtn.addEventListener('click', () => {
        closeCartDrawer();
        const katalogSec = document.getElementById('katalog');
        if (katalogSec) katalogSec.scrollIntoView({ behavior: 'smooth' });
      });
    }
    if (cartOverlay) {
      cartOverlay.addEventListener('click', (e) => {
        if (e.target === cartOverlay) closeCartDrawer();
      });
    }

    // Clear Cart
    const clearCartBtn = document.getElementById('clear-cart-btn');
    if (clearCartBtn) clearCartBtn.addEventListener('click', clearCart);

    // WhatsApp Checkout Button
    const waCheckoutBtn = document.getElementById('whatsapp-checkout-btn');
    if (waCheckoutBtn) waCheckoutBtn.addEventListener('click', checkoutViaWhatsApp);

    // Escape Key Handler for Accessibility
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        closeProductModal();
        closeCartDrawer();
        closeWishlistDrawer();
        closeSizeGuideModal();
      }
    });
  }

  // --- INITIAL LOAD ---
  document.addEventListener('DOMContentLoaded', () => {
    initEvents();
    filterProducts();
    updateCartUI();
    updateWishlistUI();
  });
})();
