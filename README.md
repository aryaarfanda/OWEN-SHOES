# OWEN SHOES – Premium Footwear Store

> **"STEP INTO YOUR STYLE"**  
> Website toko online modern dan responsif untuk sepatu premium pria & wanita (Sneakers, Running Shoes, Casual Shoes, Slip-On, dan Formal Shoes) dengan sistem keranjang belanja interaktif dan checkout WhatsApp terintegrasi.

---

## 🚀 Fitur Utama
1. **Hero Showcase**: Slogan interaktif, visual berkualitas tinggi, dan akses instan menuju katalog.
2. **Kategori Lengkap**: Filter instan untuk Sneakers, Running Shoes, Casual Shoes, Slip-On, dan Formal Shoes.
3. **Pencarian & Multi-Filter**: Pencarian nama sepatu real-time, filter rentang harga, dan pengurutan (harga termurah/termahal, alfabet A-Z).
4. **Detail Produk Dinamis**: Pilihan varian warna, ukuran standar EU (38–45), informasi stok real-time, dan pemesanan instan.
5. **Keranjang Belanja (LocalStorage)**: Tambah item, ubah jumlah (+/-), hapus item, dan hitung total pembayaran otomatis tanpa database eksternal.
6. **Checkout WhatsApp Terformat**: Menyusun rincian pesanan (nama produk, ukuran, warna, jumlah, total harga, dan data pengiriman pembeli) otomatis ke WhatsApp resmi toko.
7. **Testimoni & Story Brand**: Bagian ulasan pelanggan terverifikasi dan dedikasi kualitas toko.
8. **Desain Mobile-First**: Layout responsif di semua perangkat (Desktop, Tablet, Smartphone) dengan estetika rasio 60% Hitam (#111111), 30% Putih (#FFFFFF), dan 10% Aksen Oranye (#FF6B00).

---

## 🔒 Standar Keamanan & Konfigurasi
* **Anti-XSS**: Seluruh manipulasi DOM dinamis menggunakan `textContent` untuk mencegah injeksi script berbahaya.
* **In-App Toast**: Menggunakan modal dan notifikasi toast bawaan tanpa memakai `alert()` atau `confirm()` yang memblokir thread.
* **Strict Security Headers (vercel.json)**:
  * `Content-Security-Policy` (Ketat tanpa `'unsafe-eval'` & tanpa wildcard `*`)
  * `X-Frame-Options: DENY`
  * `X-Content-Type-Options: nosniff`
  * `Strict-Transport-Security: max-age=31536000; includeSubDomains; preload`
  * `Referrer-Policy: strict-origin-when-cross-origin`
  * `Permissions-Policy: camera=(), microphone=(), geolocation=(), payment=()`
  * `Cross-Origin-Opener-Policy: same-origin`
  * `Cross-Origin-Resource-Policy: same-origin`
* **Cadangan CSP Meta Tag**: Disediakan dalam `<head>` di `index.html` untuk kompatibilitas hosting statis.

---

## 📁 Struktur Berkas
```text
├── index.html        # Struktur HTML utama & meta security headers
├── style.css         # Styling kustom, palet warna, dan animasi
├── app.js            # Data katalog, filter, keranjang, & format WA checkout
├── vercel.json       # Konfigurasi 6 Security Headers + 2 Cross-Origin Isolation
├── .gitignore        # Mencegah unggah file rahasia & cache sistem
└── README.md         # Dokumentasi proyek
```

---

## 🛠️ Menjalankan Secara Lokal
Cukup buka berkas `index.html` langsung di browser Anda atau gunakan server lokal seperti Live Server (VS Code) maupun XAMPP:
```bash
# Jika menggunakan browser langsung:
Buka file index.html di Google Chrome / browser modern lainnya.

# Jika menggunakan XAMPP:
Akses via http://localhost/tokosepatu/
```

---

## 🌐 Publikasi ke Vercel
1. Login ke [vercel.com](https://vercel.com) menggunakan akun GitHub.
2. Klik **Add New Project** -> **Import** repositori `OWEN-SHOES`.
3. Pada **Framework Preset**, pilih **Other**.
4. Klik **Deploy** hingga domain HTTPS aktif.
