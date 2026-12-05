<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Rumah Sambal Bajak - Pemesanan &amp; Portal Bakul</title>
    <!-- Tailwind CSS -->
    <script src="https://cdn.tailwindcss.com"></script>
    <!-- Google Fonts: Plus Jakarta Sans -->
    <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap" rel="stylesheet">
    <!-- Lucide Icons -->
    <script src="https://unpkg.com/lucide@latest"></script>
    <!-- Leaflet CSS & JS untuk Peta GPS Interaktif -->
    <link rel="stylesheet" href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css" />
    <script src="https://unpkg.com/leaflet@1.9.4/dist/leaflet.js"></script>
    <style>
        body {
            font-family: 'Plus Jakarta Sans', sans-serif;
            background-color: #09090b;
            color: #f4f4f5;
        }
        ::-webkit-scrollbar {
            width: 6px;
            height: 6px;
        }
        ::-webkit-scrollbar-track {
            background: #18181b;
        }
        ::-webkit-scrollbar-thumb {
            background: #b91c1c;
            border-radius: 10px;
        }
        .fade-in {
            animation: fadeIn 0.3s ease-in-out;
        }
        @keyframes fadeIn {
            from { opacity: 0; transform: translateY(10px); }
            to { opacity: 1; transform: translateY(0); }
        }
        /* Menyesuaikan kontainer peta Leaflet agar menyatu dengan tema gelap */
        #gps-map-container {
            height: 220px;
            width: 100%;
            z-index: 1;
        }
        .leaflet-control-attribution {
            font-size: 9px !important;
            background: rgba(9, 9, 11, 0.75) !important;
            color: #a1a1aa !important;
        }
        .leaflet-control-attribution a {
            color: #fbbf24 !important;
        }
    </style>
</head>
<body class="bg-zinc-950 text-zinc-100 min-h-screen flex flex-col selection:bg-red-700 selection:text-amber-300 overflow-x-hidden">

    <!-- Notifikasi Toast -->
    <div id="toast-container" class="fixed top-4 right-4 left-4 sm:left-auto z-50 flex flex-col gap-2 max-w-sm sm:w-full pointer-events-none"></div>

    <!-- Header & Navigasi -->
    <header class="bg-gradient-to-r from-zinc-950 via-red-950 to-zinc-950 text-white shadow-xl border-b border-amber-500/30 sticky top-0 z-40">
        <div class="max-w-5xl mx-auto px-3.5 sm:px-4 py-3.5 sm:py-4 flex flex-col sm:flex-row items-center justify-between gap-3 sm:gap-4">
            <div class="flex items-center gap-2.5 sm:gap-3 w-full sm:w-auto justify-between sm:justify-start">
                <div class="flex items-center gap-2.5 sm:gap-3 min-w-0">
                    <div class="bg-gradient-to-br from-amber-500/20 to-red-600/20 p-2 sm:p-2.5 rounded-2xl backdrop-blur-sm border border-amber-400/40 shadow-inner shrink-0">
                        <i data-lucide="flame" class="w-6 h-6 sm:w-7 sm:h-7 text-amber-400 fill-amber-400"></i>
                    </div>
                    <div class="min-w-0">
                        <div class="flex items-center gap-2 min-w-0">
                            <span id="header-brand-logo" class="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-[#f7f4e8] border border-amber-400/60 shadow-md flex items-center justify-center shrink-0 overflow-hidden" aria-hidden="true"></span>
                            <h1 class="text-lg sm:text-2xl font-extrabold tracking-tight leading-tight text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-amber-400 to-amber-200 truncate">Rumah Sambal Bajak</h1>
                        </div>
                        <p class="text-[11px] sm:text-xs text-zinc-300 mt-0.5 font-medium truncate">Pedasnya Bikin Nagih, Resep Warisan Keluarga</p>
                    </div>
                </div>
                <div id="store-status-badge-mobile" class="sm:hidden shrink-0"></div>
            </div>

            <div class="flex items-center gap-3 w-full sm:w-auto justify-between sm:justify-end">
                <div id="store-status-badge-desktop" class="hidden sm:block"></div>

                <nav class="bg-zinc-900/90 p-1 rounded-xl flex items-center w-full sm:w-auto border border-amber-500/30 shadow-inner">
                    <button onclick="switchTab('order')" id="tab-order" class="flex-1 sm:flex-none px-3.5 sm:px-4 py-2.5 sm:py-2 rounded-lg text-xs sm:text-sm font-extrabold transition-all flex items-center justify-center gap-1.5 sm:gap-2 bg-gradient-to-r from-red-700 to-red-600 text-amber-300 border border-amber-400/40 shadow-md cursor-pointer">
                        <i data-lucide="shopping-bag" class="w-4 h-4"></i>
                        <span>Pesan Sambal</span>
                    </button>
                    <button onclick="switchTab('bakul')" id="tab-bakul" class="flex-1 sm:flex-none px-3.5 sm:px-4 py-2.5 sm:py-2 rounded-lg text-xs sm:text-sm font-bold transition-all flex items-center justify-center gap-1.5 sm:gap-2 text-zinc-300 hover:text-amber-300 relative cursor-pointer">
                        <i data-lucide="lock" id="bakul-tab-icon" class="w-4 h-4"></i>
                        <span>Portal Bakul</span>
                        <span id="order-count-badge" class="bg-amber-400 text-zinc-950 text-[10px] font-extrabold px-1.5 py-0.5 rounded-full ml-0.5 hidden">0</span>
                    </button>
                </nav>
            </div>
        </div>
    </header>

    <!-- Konten Utama -->
    <main class="flex-grow max-w-5xl w-full mx-auto px-3.5 sm:px-4 py-5 sm:py-8">

        <!-- ========================================== -->
        <!-- HALAMAN 1: FORM PEMESANAN PELANGGAN        -->
        <!-- ========================================== -->
        <section id="view-order" class="fade-in space-y-5 sm:space-y-6">
            
            <!-- Banner Toko Tutup -->
            <div id="closed-store-banner" class="hidden bg-zinc-900 text-zinc-100 rounded-2xl p-6 border-2 border-red-800/70 shadow-2xl text-center space-y-3">
                <div class="w-16 h-16 bg-red-950 text-red-400 border border-red-700/50 rounded-full flex items-center justify-center mx-auto">
                    <i data-lucide="store" class="w-8 h-8"></i>
                </div>
                <h2 class="text-xl sm:text-2xl font-extrabold text-amber-400">Maaf, Toko Sedang Tutup / PO Penuh</h2>
                <p class="text-zinc-300 max-w-md mx-auto text-xs sm:text-sm leading-relaxed">
                    Saat ini Rumah Sambal Bajak sedang tidak menerima pesanan baru. Silakan cek kembali nanti saat sesi Pre-Order (PO) berikutnya dibuka!
                </p>
            </div>

            <!-- Kontainer Utama Form Pemesanan -->
            <div id="order-content-wrapper" class="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 items-start">
                
                <!-- Kolom Kiri: Cerita Asal Usul & Pilihan Menu Sambal (7 Kolom) -->
                <div class="lg:col-span-7 space-y-4">
                    <!-- Kartu Cerita Asal Usul Sambal Bajak -->
                    <div class="bg-gradient-to-br from-zinc-900 via-zinc-900 to-red-950/40 p-4 sm:p-5 rounded-2xl shadow-lg border border-amber-500/25 space-y-3.5">
                        <div class="flex items-center justify-between border-b border-zinc-800 pb-2.5">
                            <div class="flex items-center gap-2">
                                <div class="w-8 h-8 rounded-lg bg-amber-500/15 border border-amber-400/30 flex items-center justify-center text-amber-400 shrink-0">
                                    <i data-lucide="book-open" class="w-4 h-4"></i>
                                </div>
                                <div>
                                    <h3 class="text-sm sm:text-base font-extrabold text-amber-400">Cerita &amp; Asal Usul Sambal Bajak</h3>
                                    <p class="text-[11px] text-zinc-400">Kearifan Kuliner Khas Jawa Tengah &amp; Jawa Timur</p>
                                </div>
                            </div>
                            <span class="text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-1 rounded-full bg-red-950 text-amber-300 border border-amber-500/30 shrink-0">Warisan Nusantara</span>
                        </div>

                        <p class="text-xs text-zinc-300 leading-relaxed">
                            Tahukah Anda? <strong class="text-amber-300">Sambal Bajak</strong> berasal dari tradisi kuliner masyarakat di daerah <strong class="text-zinc-100">Jawa Tengah dan Jawa Timur</strong> yang kaya akan cita rasa gurih, manis, dan pedas yang pas di lidah.
                        </p>

                        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                            <div class="bg-zinc-950/80 border border-zinc-800/90 p-3 rounded-xl space-y-1">
                                <div class="flex items-center gap-1.5 text-xs font-extrabold text-amber-300">
                                    <span>🌾</span>
                                    <span>Kebiasaan Petani Sawah</span>
                                </div>
                                <p class="text-[11px] text-zinc-400 leading-relaxed">
                                    Nama <em>&quot;bajak&quot;</em> merujuk pada aktivitas membajak sawah. Sambal ini berawal dari kebiasaan para istri petani menyiapkan bekal makanan yang praktis, sedap, dan tidak terlalu menyengat untuk suami yang bekerja di sawah.
                                </p>
                            </div>

                            <div class="bg-zinc-950/80 border border-zinc-800/90 p-3 rounded-xl space-y-1">
                                <div class="flex items-center gap-1.5 text-xs font-extrabold text-amber-300">
                                    <span>🔥</span>
                                    <span>Dimasak Hingga Matang (Tanak)</span>
                                </div>
                                <p class="text-[11px] text-zinc-400 leading-relaxed">
                                    Proses menumis bumbu dan cabai pilihan hingga benar-benar tanak membuat cita rasanya lebih meresap, harum, serta lebih awet disimpan sebagai stok lauk praktis sehari-hari.
                                </p>
                            </div>
                        </div>
                    </div>

                    <div class="bg-zinc-900 p-4 sm:p-5 rounded-2xl shadow-lg border border-amber-500/20">
                        <!-- Banner Katalog Asli 4 Varian Rasa Sambal Bajak -->
                        <div class="relative rounded-xl overflow-hidden mb-5 border-2 border-amber-500/50 bg-gradient-to-b from-red-800 via-red-950 to-zinc-950 p-4 sm:p-5 shadow-2xl">
                            <div class="text-center space-y-1 mb-4">
                                <div class="inline-flex items-center justify-center gap-1.5 bg-[#f7f4e8] text-[#4b0907] px-3 py-1 rounded-full border border-amber-400/70 shadow-md">
                                    <span id="banner-brand-logo" class="w-5 h-5 flex items-center justify-center shrink-0" aria-hidden="true"></span>
                                    <p class="text-[10px] sm:text-xs font-black tracking-widest uppercase">RUMAH SAMBAL BAJAK</p>
                                </div>
                                <h3 class="text-2xl sm:text-3xl font-black text-white tracking-tight drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)] pt-0.5">SAMBAL BAJAK</h3>
                                <p class="text-xs sm:text-sm font-bold text-amber-200">Dibuat dari Cabe Pilihan yang Segar</p>
                                <div class="pt-1">
                                    <span class="inline-block bg-amber-400 text-zinc-950 text-[11px] sm:text-xs font-black px-3 py-1 rounded-full shadow-md">
                                        Pedasnya Bikin Nagih, Resep Warisan Keluarga
                                    </span>
                                </div>
                            </div>

                            <!-- Grid 4 Toples Varian Rasa -->
                            <div class="grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-3 my-3">
                                <div class="bg-black/35 border border-amber-500/30 rounded-xl p-2 flex flex-col items-center text-center shadow-lg">
                                    <div class="w-20 h-24 sm:w-24 sm:h-28 flex items-center justify-center relative">
                                        <span class="absolute -left-1 bottom-1 text-lg drop-shadow z-10">🦑</span>
                                        <div id="banner-jar-cumi" class="w-full h-full flex items-center justify-center overflow-hidden rounded-lg"></div>
                                    </div>
                                    <div class="mt-1.5 w-full bg-white text-zinc-950 rounded-lg py-1 px-1.5 shadow">
                                        <div class="text-[11px] font-black leading-tight">Baby Cumi</div>
                                        <div class="text-[10px] font-bold text-red-700">Rp 43.000</div>
                                    </div>
                                </div>

                                <div class="bg-black/35 border border-amber-500/30 rounded-xl p-2 flex flex-col items-center text-center shadow-lg">
                                    <div class="w-20 h-24 sm:w-24 sm:h-28 flex items-center justify-center relative">
                                        <span class="absolute -right-1 bottom-1 text-lg drop-shadow z-10">🐟</span>
                                        <div id="banner-jar-tongkol" class="w-full h-full flex items-center justify-center overflow-hidden rounded-lg"></div>
                                    </div>
                                    <div class="mt-1.5 w-full bg-white text-zinc-950 rounded-lg py-1 px-1.5 shadow">
                                        <div class="text-[11px] font-black leading-tight">Tongkol</div>
                                        <div class="text-[10px] font-bold text-red-700">Rp 35.000</div>
                                    </div>
                                </div>

                                <div class="bg-black/35 border border-amber-500/30 rounded-xl p-2 flex flex-col items-center text-center shadow-lg">
                                    <div class="w-20 h-24 sm:w-24 sm:h-28 flex items-center justify-center relative">
                                        <span class="absolute -left-1 bottom-1 text-lg drop-shadow z-10">🐄</span>
                                        <div id="banner-jar-daging" class="w-full h-full flex items-center justify-center overflow-hidden rounded-lg"></div>
                                    </div>
                                    <div class="mt-1.5 w-full bg-white text-zinc-950 rounded-lg py-1 px-1.5 shadow">
                                        <div class="text-[11px] font-black leading-tight">Daging</div>
                                        <div class="text-[10px] font-bold text-red-700">Rp 51.000</div>
                                    </div>
                                </div>

                                <div class="bg-black/35 border border-amber-500/30 rounded-xl p-2 flex flex-col items-center text-center shadow-lg">
                                    <div class="w-20 h-24 sm:w-24 sm:h-28 flex items-center justify-center relative">
                                        <span class="absolute -right-1 bottom-1 text-lg drop-shadow z-10">🐓</span>
                                        <div id="banner-jar-ayam" class="w-full h-full flex items-center justify-center overflow-hidden rounded-lg"></div>
                                    </div>
                                    <div class="mt-1.5 w-full bg-white text-zinc-950 rounded-lg py-1 px-1.5 shadow">
                                        <div class="text-[11px] font-black leading-tight">Ayam</div>
                                        <div class="text-[10px] font-bold text-red-700">Rp 35.000</div>
                                    </div>
                                </div>
                            </div>

                            <div class="mt-3 pt-2.5 border-t border-amber-500/30 flex flex-col items-center gap-2 text-[11px] text-amber-200 font-bold text-center">
                                <p class="bg-black/40 px-3.5 py-1.5 rounded-xl border border-amber-500/30 leading-relaxed text-amber-100">
                                    Produk UMKM dengan perpaduan rasa pedas, manis, dan gurih yang harmonis, dengan sensasi pedas sedang yang nikmat di setiap suapan.
                                </p>
                                <span class="flex items-center gap-1 bg-black/40 px-2.5 py-1 rounded-full border border-amber-500/30">📞 No WA 081250077740</span>
                            </div>
                        </div>
                    </div>

                    <!-- Kartu Daftar Pilihan Menu Sambal PO -->
                    <div class="bg-zinc-900 p-4 sm:p-5 rounded-2xl shadow-lg border border-amber-500/20">
                        <div class="flex items-center justify-between mb-4 pb-3 border-b border-zinc-800 gap-2">
                            <div>
                                <h2 class="text-base sm:text-lg font-extrabold text-amber-400 flex items-center gap-2">
                                    <i data-lucide="utensils" class="w-5 h-5 text-red-500"></i>
                                    Pilih Menu Sambal PO
                                </h2>
                                <p class="text-xs text-zinc-400 mt-0.5 flex items-center gap-1.5">
                                    <span id="live-sync-dot" class="w-2 h-2 rounded-full bg-amber-400 animate-pulse inline-block"></span>
                                    <span id="live-sync-text">Menghubungkan sinkronisasi otomatis...</span>
                                </p>
                            </div>
                            <span class="text-[11px] sm:text-xs font-bold bg-amber-500/15 text-amber-300 border border-amber-500/30 px-2.5 py-1 rounded-lg shrink-0">Kemasan Botol</span>
                        </div>

                        <!-- Daftar Menu Dinamis (Di-render via JS berdasarkan pengaturan PO) -->
                        <div id="customer-menu-list" class="space-y-3.5">
                            <!-- Menu items injected here -->
                        </div>
                    </div>
                </div>

                <!-- Kolom Kanan: Data Pemesan, Pengambilan/GPS & Pembayaran (5 Kolom) -->
                <div class="lg:col-span-5 space-y-4 lg:sticky lg:top-24">
                    <form id="order-form" onsubmit="submitOrder(event)" class="bg-zinc-900 p-4 sm:p-5 rounded-2xl shadow-lg border border-amber-500/20 space-y-4 sm:space-y-5">
                        
                        <div class="border-b border-zinc-800 pb-3">
                            <h2 class="text-base sm:text-lg font-extrabold text-amber-400 flex items-center gap-2">
                                <i data-lucide="clipboard-list" class="w-5 h-5 text-red-500"></i>
                                Data Pemesan &amp; Pengiriman
                            </h2>
                        </div>

                        <!-- Input Nama & No Telp -->
                        <div class="space-y-3.5">
                            <div>
                                <label for="cust-name" class="block text-xs font-bold text-amber-300/90 uppercase tracking-wider mb-1.5">Nama Lengkap Pemesan <span class="text-red-500">*</span></label>
                                <div class="relative">
                                    <div class="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-zinc-400">
                                        <i data-lucide="user" class="w-4 h-4"></i>
                                    </div>
                                    <input type="text" id="cust-name" required placeholder="Contoh: Ibu Siti Aminah"
                                        class="w-full pl-10 pr-4 py-3 sm:py-2.5 bg-zinc-950 border border-zinc-700 text-zinc-100 placeholder-zinc-500 rounded-xl text-sm focus:ring-2 focus:ring-amber-400 focus:border-amber-400 outline-none transition">
                                </div>
                            </div>

                            <div>
                                <label for="cust-phone" class="block text-xs font-bold text-amber-300/90 uppercase tracking-wider mb-1.5">Nomor WhatsApp / Telepon <span class="text-red-500">*</span></label>
                                <div class="relative">
                                    <div class="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-zinc-400">
                                        <i data-lucide="phone" class="w-4 h-4"></i>
                                    </div>
                                    <input type="tel" id="cust-phone" required placeholder="Contoh: 081234567890"
                                        class="w-full pl-10 pr-4 py-3 sm:py-2.5 bg-zinc-950 border border-zinc-700 text-zinc-100 placeholder-zinc-500 rounded-xl text-sm focus:ring-2 focus:ring-amber-400 focus:border-amber-400 outline-none transition">
                                </div>
                            </div>
                        </div>

                        <!-- Pilihan Diambil di Tempat atau Diantar (Ongkir Rp 2.000 / km + GPS) -->
                        <div>
                            <label class="block text-xs font-bold text-amber-300/90 uppercase tracking-wider mb-2">Metode Pengambilan / Pengiriman <span class="text-red-500">*</span></label>
                            <div class="grid grid-cols-2 gap-3">
                                <label class="cursor-pointer">
                                    <input type="radio" name="delivery_method" value="Diambil di Tempat" class="peer sr-only" checked onchange="toggleDeliveryMethod()">
                                    <div class="p-3 rounded-xl border-2 border-zinc-800 bg-zinc-950/60 peer-checked:border-amber-400 peer-checked:bg-red-950/40 transition flex flex-col items-center justify-center text-center gap-1">
                                        <i data-lucide="store" class="w-5 h-5 text-emerald-400"></i>
                                        <span class="text-xs font-extrabold text-zinc-100">Diambil di Tempat</span>
                                        <span class="text-[10px] font-bold text-emerald-400">Ongkir Rp 0</span>
                                    </div>
                                </label>
                                <label class="cursor-pointer">
                                    <input type="radio" name="delivery_method" value="Diantar" class="peer sr-only" onchange="toggleDeliveryMethod()">
                                    <div class="p-3 rounded-xl border-2 border-zinc-800 bg-zinc-950/60 peer-checked:border-amber-400 peer-checked:bg-red-950/40 transition flex flex-col items-center justify-center text-center gap-1">
                                        <i data-lucide="bike" class="w-5 h-5 text-amber-400"></i>
                                        <span class="text-xs font-extrabold text-zinc-100">Diantar (GPS)</span>
                                        <span class="text-[10px] font-bold text-amber-300">Rp 2.000 / km</span>
                                    </div>
                                </label>
                            </div>

                            <!-- Panel GPS & Alamat Pengantaran -->
                            <div id="delivery-gps-panel" class="hidden mt-3 p-3.5 bg-zinc-950 border border-amber-500/40 rounded-xl space-y-3 fade-in">
                                <div class="flex items-center justify-between gap-2">
                                    <div class="flex items-center gap-1.5 text-xs font-extrabold text-amber-300">
                                        <i data-lucide="map-pin" class="w-4 h-4 text-red-400 shrink-0"></i>
                                        <span>Lokasi GPS Pengantaran</span>
                                    </div>
                                    <button type="button" id="btn-detect-gps" onclick="detectCustomerGPS()" class="px-2.5 py-1.5 bg-gradient-to-r from-amber-400 to-amber-300 hover:from-amber-300 hover:to-amber-200 text-zinc-950 rounded-lg text-[11px] font-extrabold flex items-center gap-1 transition cursor-pointer shadow-sm shrink-0">
                                        <i data-lucide="locate-fixed" class="w-3.5 h-3.5"></i>
                                        <span>Ambil GPS Saya</span>
                                    </button>
                                </div>

                                <p id="gps-status-text" class="text-[11px] text-zinc-400 leading-relaxed">
                                    Klik <strong class="text-amber-300">Ambil GPS Saya</strong> atau geser/klik pin merah di peta untuk menentukan titik antar otomatis.
                                </p>

                                <!-- Peta Interaktif GPS -->
                                <div class="rounded-xl overflow-hidden border border-zinc-800 relative">
                                    <div id="gps-map-container"></div>
                                </div>

                                <!-- Koordinat & Jarak Terhitung -->
                                <div class="grid grid-cols-2 gap-2.5 bg-zinc-900/90 border border-zinc-800 rounded-xl p-2.5">
                                    <div>
                                        <span class="block text-[10px] uppercase tracking-wider text-zinc-400 font-bold">Koordinat GPS</span>
                                        <span id="gps-coords-display" class="text-xs font-mono font-bold text-zinc-200 mt-0.5 block">Belum dipilih</span>
                                    </div>
                                    <div class="text-right">
                                        <span class="block text-[10px] uppercase tracking-wider text-zinc-400 font-bold">Jarak &amp; Ongkir</span>
                                        <span id="gps-distance-shipping-display" class="text-xs font-extrabold text-amber-400 mt-0.5 block">0 km • Rp 0</span>
                                    </div>
                                </div>

                                <!-- Input Jarak Manual / Koreksi km -->
                                <div>
                                    <div class="flex items-center justify-between mb-1">
                                        <label for="delivery-distance-km" class="text-[11px] font-bold text-zinc-300">Jarak Tempuh (km) — Rp 2.000 / km</label>
                                        <span id="shipping-calculation-hint" class="text-[10px] text-amber-300/90 font-semibold">Dibulatkan ke atas per km</span>
                                    </div>
                                    <input type="number" id="delivery-distance-km" min="0" max="200" step="0.1" value="0" oninput="handleManualDistanceInput(this.value)"
                                        class="w-full px-3 py-2 bg-zinc-900 border border-zinc-700 text-zinc-100 rounded-xl text-xs font-bold focus:ring-2 focus:ring-amber-400 focus:border-amber-400 outline-none transition">
                                </div>

                                <!-- Alamat Lengkap Pengantaran -->
                                <div>
                                    <label for="cust-address" class="block text-[11px] font-bold text-amber-300/90 uppercase tracking-wider mb-1">Alamat Lengkap &amp; Patokan Rumah <span class="text-red-500">*</span></label>
                                    <textarea id="cust-address" rows="2" placeholder="Contoh: Jl. Ahmad Yani KM 5, gang melati no. 12, pagar hitam..."
                                        class="w-full px-3 py-2 bg-zinc-900 border border-zinc-700 text-zinc-100 placeholder-zinc-500 rounded-xl text-xs focus:ring-2 focus:ring-amber-400 focus:border-amber-400 outline-none transition"></textarea>
                                </div>
                            </div>
                        </div>

                        <!-- Pilihan Metode Pembayaran -->
                        <div>
                            <label class="block text-xs font-bold text-amber-300/90 uppercase tracking-wider mb-2">Metode Pembayaran <span class="text-red-500">*</span></label>
                            <div class="grid grid-cols-2 gap-3">
                                <label class="cursor-pointer">
                                    <input type="radio" name="payment_method" value="Transfer BRI" class="peer sr-only" checked onchange="toggleTransferPreview()">
                                    <div class="p-3 rounded-xl border-2 border-zinc-800 bg-zinc-950/60 peer-checked:border-amber-400 peer-checked:bg-red-950/40 transition flex flex-col items-center justify-center text-center gap-1.5">
                                        <i data-lucide="landmark" class="w-6 h-6 text-amber-400"></i>
                                        <span class="text-xs font-bold text-zinc-100">Transfer Bank BRI</span>
                                    </div>
                                </label>
                                <label class="cursor-pointer">
                                    <input type="radio" name="payment_method" value="Cash" class="peer sr-only" onchange="toggleTransferPreview()">
                                    <div class="p-3 rounded-xl border-2 border-zinc-800 bg-zinc-950/60 peer-checked:border-amber-400 peer-checked:bg-red-950/40 transition flex flex-col items-center justify-center text-center gap-1.5">
                                        <i data-lucide="banknote" class="w-6 h-6 text-emerald-400"></i>
                                        <span class="text-xs font-bold text-zinc-100">Tunai / Cash</span>
                                    </div>
                                </label>
                            </div>

                            <!-- Kotak Info Transfer BRI -->
                            <div id="transfer-info-box" class="mt-3 p-3.5 bg-zinc-950 border border-amber-500/40 rounded-xl text-center space-y-2">
                                <div class="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md bg-gradient-to-r from-red-700 to-red-600 text-amber-300 border border-amber-400/30 text-[10px] font-extrabold tracking-wider uppercase">
                                    BANK BRI
                                </div>
                                <p class="text-xs font-medium text-zinc-400">Silakan transfer ke nomor rekening berikut:</p>
                                <div class="bg-zinc-900 p-2.5 rounded-xl border border-zinc-800 shadow-inner flex items-center justify-between gap-2">
                                    <span id="bri-account-number" class="font-mono text-sm sm:text-base font-extrabold text-amber-400 tracking-wide pl-1 select-all">024201135198500</span>
                                    <button type="button" onclick="copyAccountNumber()" class="px-3 py-2 bg-amber-400 hover:bg-amber-300 text-zinc-950 rounded-lg text-xs font-extrabold flex items-center gap-1 transition cursor-pointer shrink-0">
                                        <i data-lucide="copy" class="w-3.5 h-3.5"></i>
                                        <span>Salin</span>
                                    </button>
                                </div>
                                <p class="text-[11px] font-semibold text-zinc-300">a.n. Rumah Sambal Bajak</p>
                            </div>
                        </div>

                        <!-- Ringkasan Pesanan -->
                        <div class="bg-gradient-to-br from-red-950/60 to-zinc-950 border border-red-800/50 rounded-xl p-4 space-y-2.5">
                            <div class="flex justify-between text-xs font-medium text-zinc-400">
                                <span>Total Jumlah Botol:</span>
                                <span id="summary-total-qty" class="font-bold text-zinc-100">0 Botol</span>
                            </div>
                            <div id="summary-items-breakdown" class="text-xs text-zinc-400 space-y-1 border-t border-zinc-800 pt-2 hidden">
                                <!-- Rincian item terpilih -->
                            </div>
                            <div class="flex justify-between text-xs font-medium text-zinc-400 border-t border-zinc-800 pt-2">
                                <span>Subtotal Sambal:</span>
                                <span id="summary-subtotal-food" class="font-bold text-zinc-200">Rp 0</span>
                            </div>
                            <div class="flex justify-between text-xs font-medium text-zinc-400">
                                <span id="summary-shipping-label">Ongkos Kirim (Diambil di Tempat):</span>
                                <span id="summary-shipping-cost" class="font-bold text-emerald-400">Rp 0</span>
                            </div>
                            <div class="flex justify-between items-center border-t border-red-800/40 pt-2.5">
                                <span class="text-sm font-extrabold text-zinc-200">Total Bayar:</span>
                                <span id="summary-total-price" class="text-xl font-extrabold text-amber-400">Rp 0</span>
                            </div>
                        </div>

                        <!-- Tombol Kirim Pesanan -->
                        <button type="submit" id="btn-submit-order" class="w-full py-3.5 px-4 bg-gradient-to-r from-red-700 via-red-600 to-red-700 hover:from-red-600 hover:to-red-500 text-amber-300 border border-amber-400/50 font-extrabold rounded-xl shadow-lg shadow-red-950/60 transition-all flex items-center justify-center gap-2 text-sm cursor-pointer active:scale-[0.99]">
                            <i data-lucide="send" class="w-4 h-4"></i>
                            <span>Kirim Pesanan Sekarang</span>
                        </button>
                    </form>
                </div>
            </div>
        </section>

        <!-- ========================================== -->
        <!-- HALAMAN 2: PORTAL BAKUL (ADMIN / PENJUAL)  -->
        <!-- ========================================== -->
        <section id="view-bakul" class="hidden fade-in space-y-5 sm:space-y-6">
            
            <!-- Baris Atas: Kontrol Status Toko & Bagikan Link -->
            <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 bg-zinc-900/80 border border-amber-500/20 px-4 py-3 rounded-xl">
                <div class="flex items-center gap-2 text-xs text-emerald-400 font-bold">
                    <i data-lucide="shield-check" class="w-4 h-4 shrink-0"></i>
                    <span>Sesi Portal Bakul Aktif • Sinkronisasi Otomatis Lintas Perangkat</span>
                </div>
                <div class="flex items-center gap-2 self-end sm:self-auto">
                    <button type="button" onclick="copyShareableOrderLink()" class="text-xs font-extrabold text-zinc-950 bg-amber-400 hover:bg-amber-300 flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition cursor-pointer shadow-xs">
                        <i data-lucide="link" class="w-3.5 h-3.5"></i>
                        <span>Salin Link Pesan</span>
                    </button>
                    <button type="button" onclick="forceSyncPortal()" class="text-xs font-bold text-emerald-300 hover:text-white flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-emerald-950/70 border border-emerald-700/50 transition cursor-pointer" title="Segarkan data pesanan &amp; pengaturan">
                        <i data-lucide="refresh-cw" class="w-3.5 h-3.5"></i>
                        <span>Segarkan</span>
                    </button>
                    <button type="button" onclick="openHtmlPreviewModal()" class="text-xs font-extrabold text-amber-300 hover:text-white flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-zinc-800 hover:bg-zinc-700 border border-amber-500/30 transition cursor-pointer" title="Lihat &amp; salin kode HTML halaman">
                        <i data-lucide="code-2" class="w-3.5 h-3.5"></i>
                        <span>HTML</span>
                    </button>
                    <button type="button" onclick="logoutBakul()" class="text-xs font-bold text-red-400 hover:text-amber-300 flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-red-950/50 border border-red-800/50 transition cursor-pointer">
                        <i data-lucide="log-out" class="w-3.5 h-3.5"></i>
                        <span>Kunci Portal</span>
                    </button>
                </div>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-12 gap-5 sm:gap-6">
                
                <!-- Kartu 1: Saklar Buka/Tutup Toko (5 Kolom) -->
                <div class="md:col-span-5 bg-zinc-900 p-4 sm:p-5 rounded-2xl shadow-lg border border-amber-500/20 flex flex-col justify-between space-y-4">
                    <div>
                        <div class="flex items-center justify-between">
                            <span class="text-xs font-bold uppercase tracking-wider text-zinc-400">Status Operasional</span>
                            <span class="bg-amber-500/15 text-amber-300 border border-amber-500/30 text-[11px] font-bold px-2 py-0.5 rounded-md">Mode Bakul</span>
                        </div>
                        <h3 class="text-base sm:text-lg font-extrabold text-amber-400 mt-1">Status Toko Saat Ini</h3>
                        <p class="text-xs text-zinc-400 mt-1 leading-relaxed">
                            Atur apakah pelanggan dapat melakukan pemesanan saat ini. Jika ditutup, form pemesanan akan otomatis terkunci.
                        </p>
                    </div>

                    <div class="p-3.5 sm:p-4 rounded-xl bg-zinc-950 border border-zinc-800 flex items-center justify-between">
                        <div class="flex items-center gap-3">
                            <div id="bakul-status-icon" class="w-10 h-10 rounded-full flex items-center justify-center bg-emerald-950 text-emerald-400 border border-emerald-700/50">
                                <i data-lucide="store" class="w-5 h-5"></i>
                            </div>
                            <div>
                                <div id="bakul-status-text" class="font-extrabold text-sm text-emerald-400">TOKO BUKA</div>
                                <div id="bakul-status-sub" class="text-[11px] text-zinc-400">Menerima pesanan PO</div>
                            </div>
                        </div>

                        <!-- Toggle Switch -->
                        <label class="relative inline-flex items-center cursor-pointer">
                            <input type="checkbox" id="toggle-store-status" class="sr-only peer" checked onchange="toggleStoreStatus(this.checked)">
                            <div class="w-14 h-7 bg-zinc-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-zinc-300 after:border after:rounded-full after:h-6 after:w-6 after:transition-all peer-checked:bg-emerald-600"></div>
                        </label>
                    </div>
                </div>

                <!-- Kartu 2: Pengaturan Menu PO yang Dibuka (7 Kolom) -->
                <div class="md:col-span-7 bg-zinc-900 p-4 sm:p-5 rounded-2xl shadow-lg border border-amber-500/20 space-y-4">
                    <div class="flex items-center justify-between border-b border-zinc-800 pb-3">
                        <div>
                            <h3 class="text-base sm:text-lg font-extrabold text-amber-400 flex items-center gap-2">
                                <i data-lucide="sliders" class="w-5 h-5 text-red-500"></i>
                                Pengaturan Menu PO Otomatis
                            </h3>
                            <p class="text-xs text-zinc-400 mt-0.5">Aktifkan varian sambal bajak yang dibuka untuk PO kali ini</p>
                        </div>
                    </div>

                    <div id="bakul-menu-settings" class="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <!-- Pengaturan toggle per menu di-render via JS -->
                    </div>
                </div>
            </div>

            <!-- Kartu Pengaturan Gambar Sambal Bajak (Otomatis Sinkron ke Pemesan) -->
            <div class="bg-zinc-900 p-4 sm:p-5 rounded-2xl shadow-lg border border-amber-500/20 space-y-4">
                <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 border-b border-zinc-800 pb-3">
                    <div>
                        <h3 class="text-base sm:text-lg font-extrabold text-amber-400 flex items-center gap-2">
                            <i data-lucide="image-plus" class="w-5 h-5 text-red-500"></i>
                            Pengaturan Foto Produk (Otomatis Tampil di Pemesan)
                        </h3>
                        <p class="text-xs text-zinc-400 mt-0.5">Unggah foto dari galeri/kamera atau tempel link URL gambar. Perubahan otomatis tersimpan &amp; langsung berubah di halaman pemesan.</p>
                    </div>
                    <button type="button" onclick="resetAllCustomImages()" class="px-3 py-1.5 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-zinc-200 border border-zinc-700 text-xs font-bold flex items-center gap-1.5 transition cursor-pointer self-start sm:self-auto shrink-0">
                        <i data-lucide="rotate-ccw" class="w-3.5 h-3.5 text-amber-400"></i>
                        <span>Reset Semua Foto</span>
                    </button>
                </div>

                <div id="bakul-image-manager" class="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <!-- Kartu pengaturan gambar manual per varian di-render via JS -->
                </div>
            </div>

            <!-- Baris Tengah: Ringkasan Statistik Rekap Produksi -->
            <div class="bg-zinc-900 p-4 sm:p-5 rounded-2xl shadow-lg border border-amber-500/20 space-y-4">
                <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 border-b border-zinc-800 pb-3">
                    <div>
                        <h3 class="text-base sm:text-lg font-extrabold text-amber-400 flex items-center gap-2">
                            <i data-lucide="bar-chart-3" class="w-5 h-5 text-red-500"></i>
                            Rekap Total Pesanan (Produksi Dapur)
                        </h3>
                        <p class="text-xs text-zinc-400">Total akumulasi botol &amp; ongkir berdasarkan pesanan masuk</p>
                    </div>
                    <div class="bg-red-950/60 border border-red-700/50 px-3.5 py-2 rounded-xl flex items-center justify-between sm:justify-start gap-3">
                        <span class="text-xs font-bold text-zinc-300">Total Omzet PO:</span>
                        <span id="bakul-total-revenue" class="text-base font-extrabold text-amber-400">Rp 0</span>
                    </div>
                </div>

                <!-- Grid Rekap Per Varian -->
                <div id="bakul-production-summary" class="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    <!-- Kartu rekap per varian di-render via JS -->
                </div>

                <!-- Laporan Metode Pembayaran & Pengiriman Masuk -->
                <div class="pt-3 border-t border-zinc-800 space-y-2.5">
                    <div class="flex flex-wrap items-center justify-between gap-2">
                        <h4 class="text-xs sm:text-sm font-extrabold text-amber-300 flex items-center gap-1.5">
                            <i data-lucide="wallet" class="w-4 h-4 text-emerald-400"></i>
                            Laporan Pembayaran &amp; Pengiriman
                        </h4>
                        <div class="flex items-center gap-3 text-[11px] font-bold text-zinc-400">
                            <span id="bakul-delivery-ratio">0 Ambil • 0 Antar (Ongkir Rp 0)</span>
                            <span>•</span>
                            <span id="bakul-paid-ratio">0 Lunas • 0 Belum Lunas</span>
                        </div>
                    </div>
                    <div id="bakul-payment-summary" class="grid grid-cols-1 sm:grid-cols-3 gap-3">
                        <!-- Kartu laporan Transfer BRI, Cash, & Status Lunas di-render via JS -->
                    </div>
                </div>
            </div>

            <!-- Baris Bawah: Daftar Nama Pemesan Masuk Otomatis -->
            <div class="bg-zinc-900 rounded-2xl shadow-lg border border-amber-500/20 overflow-hidden">
                <div class="p-4 sm:p-5 border-b border-zinc-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div>
                        <h3 class="text-base sm:text-lg font-extrabold text-amber-400 flex items-center gap-2">
                            <i data-lucide="users" class="w-5 h-5 text-red-500"></i>
                            Daftar Nama Pemesan Masuk
                        </h3>
                        <p class="text-xs text-zinc-400 mt-0.5">Data pelanggan beserta metode ambil/antar, GPS, dan ongkir otomatis masuk ke tabel ini</p>
                    </div>
                    <div class="flex items-center gap-2 w-full sm:w-auto">
                        <button onclick="sendRekapToEmail()" class="flex-1 sm:flex-none justify-center px-3.5 py-2.5 sm:py-2 bg-amber-600 hover:bg-amber-500 text-white text-xs font-extrabold rounded-xl transition flex items-center gap-1.5 cursor-pointer">
                            <i data-lucide="mail" class="w-3.5 h-3.5"></i>
                            <span>Kirim Rekap ke Email</span>
                        </button>
                        <button onclick="exportOrdersToWhatsApp()" class="flex-1 sm:flex-none justify-center px-3.5 py-2.5 sm:py-2 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-extrabold rounded-xl transition flex items-center gap-1.5 cursor-pointer">
                            <i data-lucide="share-2" class="w-3.5 h-3.5"></i>
                            <span>Salin Rekap WA</span>
                        </button>
                        <button onclick="openResetModal()" class="flex-1 sm:flex-none justify-center px-3.5 py-2.5 sm:py-2 bg-zinc-800 hover:bg-red-900/70 text-zinc-300 hover:text-amber-300 border border-zinc-700 text-xs font-bold rounded-xl transition flex items-center gap-1.5 cursor-pointer">
                            <i data-lucide="trash-2" class="w-3.5 h-3.5"></i>
                            <span>Reset Data</span>
                        </button>
                    </div>
                </div>

                <!-- Tabel Daftar Pemesan -->
                <div class="overflow-x-auto">
                    <table class="w-full text-left border-collapse min-w-[780px]">
                        <thead>
                            <tr class="bg-zinc-950 border-b border-zinc-800 text-[11px] font-extrabold text-amber-400/90 uppercase tracking-wider">
                                <th class="py-3.5 px-4">No</th>
                                <th class="py-3.5 px-4">Nama Pemesan &amp; No. Telp</th>
                                <th class="py-3.5 px-4">Pengiriman &amp; GPS</th>
                                <th class="py-3.5 px-4">Rincian Pesanan</th>
                                <th class="py-3.5 px-4 text-center">Total Botol</th>
                                <th class="py-3.5 px-4">Pembayaran</th>
                                <th class="py-3.5 px-4 text-right">Total Bayar</th>
                                <th class="py-3.5 px-4 text-center">Aksi</th>
                            </tr>
                        </thead>
                        <tbody id="bakul-orders-table-body" class="divide-y divide-zinc-800 text-sm">
                            <!-- Baris pesanan di-render via JS -->
                        </tbody>
                    </table>
                </div>

                <!-- Empty State jika belum ada pesanan -->
                <div id="bakul-empty-orders" class="p-10 text-center space-y-2 hidden">
                    <div class="w-12 h-12 bg-zinc-800 text-zinc-500 rounded-full flex items-center justify-center mx-auto">
                        <i data-lucide="inbox" class="w-6 h-6"></i>
                    </div>
                    <p class="text-sm font-bold text-zinc-300">Belum ada pesanan masuk</p>
                    <p class="text-xs text-zinc-500">Pesanan baru dari pelanggan akan muncul otomatis di sini.</p>
                </div>
            </div>
        </section>

    </main>

    <!-- ========================================== -->
    <!-- MODAL LOGIN PORTAL BAKUL                   -->
    <!-- ========================================== -->
    <div id="bakul-login-modal" class="fixed inset-0 bg-black/85 backdrop-blur-xs z-50 hidden flex items-center justify-center p-4">
        <form onsubmit="verifyBakulPassword(event)" class="bg-zinc-900 border-2 border-amber-500/40 rounded-2xl max-w-sm w-full p-5 sm:p-6 shadow-2xl space-y-4 fade-in">
            <div class="text-center space-y-2">
                <div class="w-12 h-12 bg-red-950 text-amber-400 border border-amber-500/40 rounded-full flex items-center justify-center mx-auto">
                    <i data-lucide="lock" class="w-6 h-6"></i>
                </div>
                <h3 class="text-lg font-extrabold text-amber-400">Akses Portal Bakul</h3>
                <p class="text-xs text-zinc-400">Masukkan password Bakul untuk mengelola toko &amp; melihat daftar pemesan.</p>
            </div>

            <div>
                <label for="bakul-password-input" class="block text-xs font-bold text-amber-300/90 uppercase tracking-wider mb-1.5">Password Portal</label>
                <div class="relative">
                    <input type="password" id="bakul-password-input" required autocomplete="current-password" placeholder="Masukkan password..."
                        class="w-full px-3.5 py-2.5 bg-zinc-950 border border-zinc-700 text-zinc-100 placeholder-zinc-500 rounded-xl text-sm focus:ring-2 focus:ring-amber-400 focus:border-amber-400 outline-none transition pr-10">
                    <button type="button" onclick="togglePasswordVisibility()" class="absolute inset-y-0 right-0 pr-3 flex items-center text-zinc-400 hover:text-amber-300 cursor-pointer">
                        <i data-lucide="eye" id="eye-icon" class="w-4 h-4"></i>
                    </button>
                </div>
                <p id="bakul-login-error" class="text-xs text-red-400 font-bold mt-1.5 hidden">Password salah! Silakan coba lagi.</p>
            </div>

            <div class="flex items-center gap-2.5 pt-1">
                <button type="button" onclick="closeBakulLoginModal()" class="flex-1 py-2.5 bg-zinc-800 hover:bg-zinc-700 text-zinc-200 font-bold rounded-xl text-xs transition cursor-pointer">
                    Batal
                </button>
                <button type="submit" class="flex-1 py-2.5 bg-gradient-to-r from-red-700 to-red-600 hover:from-red-600 hover:to-red-500 text-amber-300 border border-amber-400/40 font-extrabold rounded-xl text-xs transition cursor-pointer">
                    Masuk Portal
                </button>
            </div>
        </form>
    </div>

    <!-- ========================================== -->
    <!-- MODAL STRUK PESANAN SUKSES                 -->
    <!-- ========================================== -->
    <div id="success-modal" class="fixed inset-0 bg-black/80 backdrop-blur-xs z-50 hidden flex items-center justify-center p-4">
        <div class="bg-zinc-900 border-2 border-amber-500/40 rounded-2xl max-w-md w-full p-5 sm:p-6 shadow-2xl space-y-4 fade-in">
            <div class="text-center space-y-2">
                <div class="w-14 h-14 bg-emerald-950 text-emerald-400 border border-emerald-500/40 rounded-full flex items-center justify-center mx-auto">
                    <i data-lucide="check-circle-2" class="w-8 h-8"></i>
                </div>
                <h3 class="text-lg sm:text-xl font-extrabold text-amber-400">Pesanan Berhasil Dikirim!</h3>
                <p class="text-xs text-zinc-300">Data pesanan Anda otomatis masuk ke sistem Rumah Sambal Bajak. <strong class="text-amber-300">Pedasnya Bikin Nagih, Resep Warisan Keluarga</strong></p>
            </div>

            <div id="receipt-details" class="bg-zinc-950 border border-zinc-800 rounded-xl p-3.5 text-xs space-y-2">
                <!-- Detail struk di-render via JS -->
            </div>

            <div class="space-y-2.5 pt-1">
                <a id="btn-send-wa-receipt" href="#" target="_blank" rel="noopener noreferrer" class="w-full py-3 px-4 bg-emerald-600 hover:bg-emerald-500 text-white border border-emerald-400/40 font-extrabold rounded-xl text-sm transition flex items-center justify-center gap-2 shadow-lg shadow-emerald-950/50">
                    <i data-lucide="message-circle" class="w-4 h-4"></i>
                    <span>Kirim Laporan ke WA Rumah Sambal Bajak</span>
                </a>
                <button type="button" onclick="closeSuccessModal()" class="w-full py-2.5 bg-zinc-800 hover:bg-zinc-700 text-zinc-200 border border-zinc-700 font-bold rounded-xl text-xs transition cursor-pointer">
                    Tutup &amp; Kembali
                </button>
            </div>
        </div>
    </div>

    <!-- ========================================== -->
    <!-- MODAL KONFIRMASI RESET DATA                -->
    <!-- ========================================== -->
    <div id="reset-modal" class="fixed inset-0 bg-black/80 backdrop-blur-xs z-50 hidden flex items-center justify-center p-4">
        <div class="bg-zinc-900 border border-red-700/60 rounded-2xl max-w-sm w-full p-5 shadow-2xl space-y-4 fade-in text-center">
            <div class="w-12 h-12 bg-red-950 text-red-400 border border-red-700/50 rounded-full flex items-center justify-center mx-auto">
                <i data-lucide="alert-triangle" class="w-6 h-6"></i>
            </div>
            <div>
                <h3 class="text-base font-extrabold text-zinc-100">Reset Semua Data Pesanan?</h3>
                <p class="text-xs text-zinc-400 mt-1">Seluruh daftar nama pemesan dan rekap PO saat ini akan dihapus permanen.</p>
            </div>
            <div class="flex items-center gap-2.5 pt-1">
                <button type="button" onclick="closeResetModal()" class="flex-1 py-2.5 bg-zinc-800 hover:bg-zinc-700 text-zinc-200 font-bold rounded-xl text-xs transition cursor-pointer">
                    Batal
                </button>
                <button type="button" onclick="confirmResetOrders()" class="flex-1 py-2.5 bg-red-700 hover:bg-red-600 text-amber-300 font-extrabold rounded-xl text-xs transition cursor-pointer">
                    Ya, Hapus Semua
                </button>
            </div>
        </div>
    </div>

    <!-- ========================================== -->
    <!-- MODAL KODE & PREVIEW HTML                  -->
    <!-- ========================================== -->
    <div id="html-source-modal" class="fixed inset-0 bg-black/85 backdrop-blur-xs z-50 hidden flex items-center justify-center p-4">
        <div class="bg-zinc-900 border-2 border-amber-500/40 rounded-2xl max-w-2xl w-full p-5 sm:p-6 shadow-2xl space-y-4 fade-in">
            <div class="flex items-center justify-between border-b border-zinc-800 pb-3">
                <div class="flex items-center gap-2">
                    <i data-lucide="code-2" class="w-5 h-5 text-amber-400"></i>
                    <h3 class="text-base sm:text-lg font-extrabold text-amber-400">Sumber Kode HTML Halaman</h3>
                </div>
                <button type="button" onclick="closeHtmlPreviewModal()" class="p-1.5 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-zinc-300 cursor-pointer">
                    <i data-lucide="x" class="w-4 h-4"></i>
                </button>
            </div>
            <p class="text-xs text-zinc-400">Salin kode HTML lengkap di bawah ini untuk diunggah atau diedit di editor HTML.</p>
            <textarea id="html-source-textarea" readonly rows="12" class="w-full p-3 bg-zinc-950 border border-zinc-800 rounded-xl text-[11px] font-mono text-emerald-300 focus:outline-none"></textarea>
            <div class="flex items-center justify-end gap-2.5">
                <button type="button" onclick="copyHtmlSourceCode()" class="px-4 py-2.5 bg-amber-400 hover:bg-amber-300 text-zinc-950 font-extrabold rounded-xl text-xs flex items-center gap-1.5 transition cursor-pointer">
                    <i data-lucide="copy" class="w-3.5 h-3.5"></i>
                    <span>Salin Kode HTML</span>
                </button>
                <button type="button" onclick="closeHtmlPreviewModal()" class="px-4 py-2.5 bg-zinc-800 hover:bg-zinc-700 text-zinc-200 font-bold rounded-xl text-xs transition cursor-pointer">
                    Tutup
                </button>
            </div>
        </div>
    </div>

    <!-- Footer -->
    <footer class="bg-zinc-950 border-t border-zinc-900 py-4 text-center text-xs text-zinc-500">
        <p>© 2026 <span class="text-amber-400/80 font-bold">Rumah Sambal Bajak</span> • No WA: 081250077740</p>
    </footer>

    <script type="module">
        // =========================================================================
        // 1. KONFIGURASI ONGKIR GPS & DATA STATE
        // =========================================================================
        const APPS_SCRIPT_URL = 'ISI_URL_WEB_APP_APPS_SCRIPT_ANDA_DI_SINI'; // contoh: https://script.google.com/macros/s/AKfycb.../exec

        // Tarif ongkos kirim: Rp 2.000 per kilometer (dibulatkan ke atas per km)
        const SHIPPING_RATE_PER_KM = 2000;

        // Titik awal / outlet Rumah Sambal Bajak
        const STORE_ORIGIN = {
            lat: -3.319437,
            lng: 114.590805,
            label: 'Rumah Sambal Bajak'
        };

        let gpsState = {
            method: 'Diambil di Tempat', // 'Diambil di Tempat' | 'Diantar'
            lat: null,
            lng: null,
            distanceKm: 0,
            shippingCost: 0,
            address: ''
        };

        let leafletMap = null;
        let customerMarker = null;
        let routeLine = null;

        let activeTab = 'order';
        let bakulPassword = '';
        let pollTimer = null;
        let pendingWrites = 0;
        let lastConfigJson = '';
        let lastOrdersJson = '';
        const uyikChannel = typeof BroadcastChannel !== 'undefined' ? new BroadcastChannel('uyik_po_live_sync') : null;

        // Penyimpanan gambar kustom per varian sambal bajak (tersinkronisasi ke server & seluruh pemesan)
        let customImages = {
            cumi: '',
            tongkol: '',
            daging: '',
            ayam: ''
        };

        function createBrandEmblemSvg() {
            return `<svg viewBox="0 0 80 64" class="w-full h-full" xmlns="http://www.w3.org/2000/svg">
                <g fill="#5b0a08">
                    <!-- Atap Joglo & Ukiran Puncak -->
                    <path d="M40 5 L42 9 Q45 8 44 11 Q42 12 40 10.5 Q38 12 36 11 Q35 8 38 9 Z"/>
                    <path d="M31 12 L49 12 L55 28 L25 28 Z"/>
                    <path d="M24 27 L56 27 L71 39 L63 39 L53 31 L27 31 L17 39 L9 39 Z"/>
                    <!-- Ujung Atap Melengkung -->
                    <path d="M9 39 Q4 38 6 34 Q8 36 11 37 Z"/>
                    <path d="M71 39 Q76 38 74 34 Q72 36 69 37 Z"/>
                    <!-- Tiang Penyangga -->
                    <rect x="20" y="33" width="3" height="19" rx="1"/>
                    <rect x="57" y="33" width="3" height="19" rx="1"/>
                    <!-- Garis Tanah -->
                    <path d="M4 53 Q40 51.5 76 53 L76 54.5 Q40 53 4 54.5 Z"/>
                </g>
                <!-- Nyala Api di Bawah Atap Joglo -->
                <path d="M40 14.5 Q44.5 19.5 43.5 24.5 Q45.5 23 45.8 25.5 Q46.2 29.5 40 31.5 Q33.8 29.5 34.2 25.5 Q34.5 23 36.5 24.5 Q35.5 19.5 40 14.5 Z" fill="#5b0a08"/>
                <path d="M40 20.5 Q42.2 23.5 41.6 26.5 Q40 28.5 38.4 26.5 Q37.8 23.5 40 20.5 Z" fill="#f7f4e8"/>
                <!-- Cobek & Ulekan -->
                <path d="M32 41 C32 51, 48 51, 48 41 Z" fill="#5b0a08"/>
                <ellipse cx="40" cy="41" rx="8.5" ry="2.2" fill="#5b0a08"/>
                <path d="M41 42 L51.5 33.5 C52.6 32.6 54.1 34.2 53 35.2 L42.5 43.5 Z" fill="#5b0a08"/>
            </svg>`;
        }

        function renderBrandLogos() {
            const emblem = createBrandEmblemSvg();
            const headerLogo = document.getElementById('header-brand-logo');
            const bannerLogo = document.getElementById('banner-brand-logo');
            if (headerLogo) headerLogo.innerHTML = emblem;
            if (bannerLogo) bannerLogo.innerHTML = emblem;
        }

        function createJarSvg(variantTitle, badgeText, accentColor, showBestSeller = true, transparentBg = false) {
            const uid = variantTitle.replace(/\s+/g, '') + (transparentBg ? '_tr' : '_bg');
            return `<svg viewBox="0 0 110 125" class="w-full h-full" xmlns="http://www.w3.org/2000/svg">
                <defs>
                    <linearGradient id="cap_${uid}" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stop-color="#92400e"/>
                        <stop offset="28%" stop-color="#fde047"/>
                        <stop offset="55%" stop-color="#d97706"/>
                        <stop offset="85%" stop-color="#fef08a"/>
                        <stop offset="100%" stop-color="#78350f"/>
                    </linearGradient>
                    <radialGradient id="jar_${uid}" cx="50%" cy="45%" r="55%">
                        <stop offset="0%" stop-color="#dc2626"/>
                        <stop offset="70%" stop-color="#991b1b"/>
                        <stop offset="100%" stop-color="#450a0a"/>
                    </radialGradient>
                </defs>
                ${transparentBg ? '' : `<rect width="110" height="125" rx="12" fill="#7f1d1d"/><rect width="110" height="125" rx="12" fill="url(#jar_${uid})" opacity="0.5"/>`}
                <ellipse cx="55" cy="116" rx="34" ry="5" fill="#000000" opacity="0.65"/>
                <rect x="20" y="28" width="70" height="85" rx="12" fill="url(#jar_${uid})" stroke="#fca5a5" stroke-opacity="0.45" stroke-width="1.2"/>
                <circle cx="32" cy="37" r="3.5" fill="#ef4444"/><circle cx="44" cy="35" r="3" fill="#fbbf24"/>
                <circle cx="64" cy="36" r="4" fill="#b91c1c"/><circle cx="78" cy="38" r="3" fill="#fde047"/>
                <circle cx="30" cy="102" r="4" fill="#dc2626"/><circle cx="45" cy="105" r="3.5" fill="#f59e0b"/>
                <circle cx="62" cy="103" r="4" fill="#ef4444"/><circle cx="77" cy="104" r="3" fill="#fef08a"/>
                <rect x="24" y="32" width="6" height="76" rx="3" fill="#ffffff" opacity="0.25"/>
                <rect x="22" y="10" width="66" height="19" rx="4" fill="url(#cap_${uid})" stroke="#78350f" stroke-width="1"/>
                <line x1="23" y1="15" x2="87" y2="15" stroke="#78350f" stroke-width="0.8" opacity="0.55"/>
                <line x1="23" y1="20" x2="87" y2="20" stroke="#78350f" stroke-width="0.8" opacity="0.55"/>
                <line x1="23" y1="24" x2="87" y2="24" stroke="#78350f" stroke-width="0.8" opacity="0.55"/>
                <rect x="21" y="48" width="68" height="42" fill="#09090b" opacity="0.94"/>
                <circle cx="55" cy="69" r="24" fill="#09090b" stroke="#fbbf24" stroke-width="1.8"/>
                <circle cx="55" cy="69" r="21" fill="none" stroke="#f59e0b" stroke-width="0.6"/>
                <text x="55" y="57" font-size="5" font-weight="bold" fill="#fde047" text-anchor="middle" font-family="sans-serif">SAMBAL BAJAK</text>
                <text x="55" y="71" font-size="${variantTitle.length > 7 ? '7.5' : '9.5'}" font-weight="900" fill="${accentColor}" text-anchor="middle" font-family="sans-serif">${variantTitle}</text>
                <path d="M44 78 Q55 82, 66 78 Q55 85, 44 78 Z" fill="#ef4444"/>
                ${showBestSeller ? `
                <circle cx="88" cy="28" r="14" fill="#b91c1c" stroke="#fde047" stroke-width="1.5"/>
                <text x="88" y="26" font-size="5.2" font-weight="900" fill="#fef08a" text-anchor="middle" font-family="sans-serif">BEST</text>
                <text x="88" y="33" font-size="4.8" font-weight="900" fill="#ffffff" text-anchor="middle" font-family="sans-serif">SELLER</text>
                ` : ''}
            </svg>`;
        }

        function escapeAttr(str) {
            return String(str || '')
                .replace(/&/g, '&amp;')
                .replace(/"/g, '&quot;')
                .replace(/'/g, '&#39;')
                .replace(/</g, '&lt;')
                .replace(/>/g, '&gt;');
        }

        function getVariantArtworkHtml(menuId, fallbackSvg) {
            const imgSrc = (customImages[menuId] || '').trim();
            if (imgSrc) {
                return `<img src="${escapeAttr(imgSrc)}" alt="Gambar Sambal Bajak ${escapeAttr(menuId)}" class="w-full h-full object-cover rounded-lg" onerror="this.style.display='none'; if(this.nextElementSibling) this.nextElementSibling.classList.remove('hidden');" /><div class="hidden w-full h-full flex items-center justify-center">${fallbackSvg}</div>`;
            }
            return fallbackSvg;
        }

        function renderBannerJars() {
            const bCumi = document.getElementById('banner-jar-cumi');
            const bTongkol = document.getElementById('banner-jar-tongkol');
            const bDaging = document.getElementById('banner-jar-daging');
            const bAyam = document.getElementById('banner-jar-ayam');

            if (bCumi) bCumi.innerHTML = getVariantArtworkHtml('cumi', createJarSvg('BABY CUMI', 'BEST SELLER', '#ffffff', true, true));
            if (bTongkol) bTongkol.innerHTML = getVariantArtworkHtml('tongkol', createJarSvg('TONGKOL', '', '#fde047', false, true));
            if (bDaging) bDaging.innerHTML = getVariantArtworkHtml('daging', createJarSvg('DAGING', 'BEST SELLER', '#ffffff', true, true));
            if (bAyam) bAyam.innerHTML = getVariantArtworkHtml('ayam', createJarSvg('AYAM', 'BEST SELLER', '#fde047', true, true));
        }

        function loadCustomImages() {
            try {
                const raw = JSON.parse(localStorage.getItem('uyik_custom_sambal_images') || '{}');
                if (raw && typeof raw === 'object') {
                    ['cumi', 'tongkol', 'daging', 'ayam'].forEach(id => {
                        if (typeof raw[id] === 'string') {
                            customImages[id] = raw[id];
                        }
                    });
                }
            } catch (_) {}
        }

        function saveCustomImagesLocal() {
            try {
                localStorage.setItem('uyik_custom_sambal_images', JSON.stringify(customImages));
                if (uyikChannel) {
                    uyikChannel.postMessage({ type: 'IMAGES_UPDATED', images: customImages });
                }
            } catch (e) {
                showToast('Ukuran gambar terlalu besar untuk penyimpanan lokal browser.', 'error');
            }
        }

        /**
         * Mengompresi foto agar ringan saat dikirim ke Google Apps Script (< 45 KB per foto)
         * sehingga seluruh pemesan otomatis menerima perubahan foto dengan cepat.
         */
        function compressImageFileToDataUrl(file, maxSize = 360, quality = 0.72) {
            return new Promise((resolve, reject) => {
                const reader = new FileReader();
                reader.onload = () => {
                    const img = new Image();
                    img.onload = () => {
                        let width = img.width;
                        let height = img.height;
                        if (width > height && width > maxSize) {
                            height = Math.round((height * maxSize) / width);
                            width = maxSize;
                        } else if (height >= width && height > maxSize) {
                            width = Math.round((width * maxSize) / height);
                            height = maxSize;
                        }
                        const canvas = document.createElement('canvas');
                        canvas.width = width;
                        canvas.height = height;
                        const ctx = canvas.getContext('2d');
                        ctx.drawImage(img, 0, 0, width, height);

                        let dataUrl = canvas.toDataURL('image/jpeg', quality);
                        // Pastikan panjang string aman di bawah batas 48.000 karakter sel Google Sheets
                        if (dataUrl.length > 46000) {
                            dataUrl = canvas.toDataURL('image/jpeg', 0.5);
                        }
                        resolve(dataUrl);
                    };
                    img.onerror = () => reject(new Error('Gagal memuat gambar'));
                    img.src = reader.result;
                };
                reader.onerror = () => reject(new Error('Gagal membaca file'));
                reader.readAsDataURL(file);
            });
        }

        async function handleManualImageUpload(menuId, event) {
            const file = event && event.target && event.target.files && event.target.files[0];
            if (!file) return;
            try {
                const compressedUrl = await compressImageFileToDataUrl(file);
                customImages[menuId] = compressedUrl;
                saveCustomImagesLocal();
                renderBannerJars();
                renderActiveView();
                const synced = await saveStoreSettingsToCloud();
                if (synced) {
                    showToast('Foto produk berhasil diubah & otomatis tampil di halaman pemesan!', 'success');
                }
            } catch (err) {
                console.error(err);
                showToast('Gagal memproses file gambar. Coba pilih file foto lain.', 'error');
            } finally {
                event.target.value = '';
            }
        }

        async function applyManualImageUrl(menuId) {
            const input = document.getElementById(`manual-img-url-${menuId}`);
            if (!input) return;
            const url = input.value.trim();
            if (!url) {
                showToast('Masukkan URL gambar terlebih dahulu atau unggah file foto.', 'error');
                return;
            }
            const isValidUrl = url.startsWith('https://') || url.startsWith('http://') || url.startsWith('data:image/');
            if (!isValidUrl) {
                showToast('URL gambar harus diawali dengan https:// atau http://', 'error');
                return;
            }
            customImages[menuId] = url;
            saveCustomImagesLocal();
            renderBannerJars();
            renderActiveView();
            const synced = await saveStoreSettingsToCloud();
            if (synced) {
                showToast('URL foto produk berhasil disimpan & otomatis tampil di pemesan!', 'success');
            }
        }

        async function resetSingleCustomImage(menuId) {
            customImages[menuId] = '';
            saveCustomImagesLocal();
            renderBannerJars();
            renderActiveView();
            const synced = await saveStoreSettingsToCloud();
            if (synced) {
                showToast('Foto dikembalikan ke ilustrasi bawaan di semua perangkat.', 'info');
            }
        }

        async function resetAllCustomImages() {
            customImages = { cumi: '', tongkol: '', daging: '', ayam: '' };
            saveCustomImagesLocal();
            renderBannerJars();
            renderActiveView();
            const synced = await saveStoreSettingsToCloud();
            if (synced) {
                showToast('Semua foto produk dikembalikan ke ilustrasi bawaan.', 'info');
            }
        }

        const DEFAULT_MENUS = [
            {
                id: 'cumi',
                name: 'Sambal Bajak Baby Cumi',
                price: 43000,
                desc: 'Potongan baby cumi gurih pedas nagih, homemade tanpa pengawet.',
                isOpenPO: true,
                badge: 'Best Seller',
                icon: '🦑',
                imageSvg: createJarSvg('CUMI', 'BEST SELLER', '#ffffff')
            },
            {
                id: 'tongkol',
                name: 'Sambal Bajak Tongkol',
                price: 35000,
                desc: 'Suwiran ikan tongkol pilihan dengan cabe segar & rempah meresap.',
                isOpenPO: true,
                badge: 'Favorit',
                icon: '🐟',
                imageSvg: createJarSvg('TONGKOL', 'FAVORIT', '#fde047')
            },
            {
                id: 'daging',
                name: 'Sambal Bajak Daging',
                price: 51000,
                desc: 'Daging sapi empuk pilihan dimasak tanak dengan sambal bajak pedas.',
                isOpenPO: true,
                badge: 'Best Seller',
                icon: '🥩',
                imageSvg: createJarSvg('DAGING', 'BEST SELLER', '#ffffff')
            },
            {
                id: 'ayam',
                name: 'Sambal Bajak Ayam',
                price: 35000,
                desc: 'Suwiran daging ayam gurih pedas nikmat, praktis siap santap.',
                isOpenPO: true,
                badge: 'Best Seller',
                icon: '🍗',
                imageSvg: createJarSvg('AYAM', 'BEST SELLER', '#fde047')
            }
        ];

        let appState = {
            isStoreOpen: true,
            menus: JSON.parse(JSON.stringify(DEFAULT_MENUS)),
            orders: []
        };

        let isBakulAuthenticated = false;

        let currentCart = {
            cumi: 0,
            tongkol: 0,
            daging: 0,
            ayam: 0
        };

        // =========================================================================
        // 2. LOGIKA GPS, JARAK (HAVERSINE) & ONGKIR RP 2.000 / KM
        // =========================================================================
        function calculateHaversineKm(lat1, lon1, lat2, lon2) {
            const toRad = deg => (deg * Math.PI) / 180;
            const R = 6371; // Radius bumi dalam km
            const dLat = toRad(lat2 - lat1);
            const dLon = toRad(lon2 - lon1);
            const a =
                Math.sin(dLat / 2) * Math.sin(dLat / 2) +
                Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) *
                Math.sin(dLon / 2) * Math.sin(dLon / 2);
            const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
            return R * c;
        }

        function computeShippingFromKm(km) {
            const cleanKm = Math.max(0, Number(km) || 0);
            if (cleanKm <= 0) return 0;
            const billedKm = Math.ceil(cleanKm);
            return billedKm * SHIPPING_RATE_PER_KM;
        }

        function updateGpsDisplays() {
            const coordsEl = document.getElementById('gps-coords-display');
            const distShipEl = document.getElementById('gps-distance-shipping-display');
            const kmInput = document.getElementById('delivery-distance-km');
            const hintEl = document.getElementById('shipping-calculation-hint');

            if (coordsEl) {
                if (gpsState.lat !== null && gpsState.lng !== null) {
                    coordsEl.textContent = `${gpsState.lat.toFixed(5)}, ${gpsState.lng.toFixed(5)}`;
                } else {
                    coordsEl.textContent = 'Belum dipilih';
                }
            }

            const billedKm = gpsState.distanceKm > 0 ? Math.ceil(gpsState.distanceKm) : 0;
            if (distShipEl) {
                distShipEl.textContent = `${gpsState.distanceKm.toFixed(1)} km • ${formatRupiah(gpsState.shippingCost)}`;
            }
            if (kmInput && document.activeElement !== kmInput) {
                kmInput.value = gpsState.distanceKm > 0 ? String(Number(gpsState.distanceKm.toFixed(1))) : '0';
            }
            if (hintEl) {
                hintEl.textContent = billedKm > 0
                    ? `Tagihan ${billedKm} km × Rp 2.000 = ${formatRupiah(gpsState.shippingCost)}`
                    : 'Dibulatkan ke atas per km';
            }

            updateOrderSummary();
        }

        function initOrUpdateMap(lat, lng) {
            const mapEl = document.getElementById('gps-map-container');
            if (!mapEl || !window.L) return;

            const targetLat = typeof lat === 'number' ? lat : STORE_ORIGIN.lat;
            const targetLng = typeof lng === 'number' ? lng : STORE_ORIGIN.lng;

            if (!leafletMap) {
                leafletMap = L.map('gps-map-container').setView([targetLat, targetLng], 14);
                L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
                    maxZoom: 19,
                    attribution: '&copy; OpenStreetMap'
                }).addTo(leafletMap);

                L.circleMarker([STORE_ORIGIN.lat, STORE_ORIGIN.lng], {
                    radius: 7,
                    fillColor: '#fbbf24',
                    color: '#7f1d1d',
                    weight: 2,
                    opacity: 1,
                    fillOpacity: 0.95
                }).addTo(leafletMap).bindPopup('<b>Rumah Sambal Bajak</b>');

                leafletMap.on('click', (e) => {
                    setCustomerGpsPoint(e.latlng.lat, e.latlng.lng, 'Titik lokasi dipilih manual pada peta.');
                });
            } else {
                leafletMap.invalidateSize();
                leafletMap.setView([targetLat, targetLng], 15);
            }

            if (typeof lat === 'number' && typeof lng === 'number') {
                if (!customerMarker) {
                    customerMarker = L.marker([lat, lng], { draggable: true }).addTo(leafletMap);
                    customerMarker.on('dragend', () => {
                        const pos = customerMarker.getLatLng();
                        setCustomerGpsPoint(pos.lat, pos.lng, 'Pin GPS digeser ke lokasi baru.');
                    });
                } else {
                    customerMarker.setLatLng([lat, lng]);
                }

                const lineCoords = [[STORE_ORIGIN.lat, STORE_ORIGIN.lng], [lat, lng]];
                if (!routeLine) {
                    routeLine = L.polyline(lineCoords, { color: '#fbbf24', weight: 3, dashArray: '6, 6' }).addTo(leafletMap);
                } else {
                    routeLine.setLatLngs(lineCoords);
                }
            }
        }

        async function reverseGeocodeAddress(lat, lng) {
            const addrInput = document.getElementById('cust-address');
            if (!addrInput || addrInput.value.trim().length > 0) return;
            try {
                const res = await fetch(`https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${encodeURIComponent(lat)}&lon=${encodeURIComponent(lng)}`);
                if (!res.ok) return;
                const data = await res.json();
                if (data && data.display_name && addrInput.value.trim().length === 0) {
                    addrInput.value = data.display_name;
                    gpsState.address = data.display_name;
                }
            } catch (_) {}
        }

        function setCustomerGpsPoint(lat, lng, statusMessage) {
            gpsState.lat = Number(lat);
            gpsState.lng = Number(lng);
            const straightKm = calculateHaversineKm(STORE_ORIGIN.lat, STORE_ORIGIN.lng, gpsState.lat, gpsState.lng);
            const roadEstimateKm = Math.max(0.1, Number((straightKm * 1.25).toFixed(1)));
            gpsState.distanceKm = roadEstimateKm;
            gpsState.shippingCost = computeShippingFromKm(roadEstimateKm);

            const statusEl = document.getElementById('gps-status-text');
            if (statusEl) {
                statusEl.innerHTML = `<span class="text-emerald-400 font-bold">✓ ${statusMessage}</span>`;
            }

            initOrUpdateMap(gpsState.lat, gpsState.lng);
            updateGpsDisplays();
            reverseGeocodeAddress(gpsState.lat, gpsState.lng);
        }

        function detectCustomerGPS() {
            const statusEl = document.getElementById('gps-status-text');
            const btn = document.getElementById('btn-detect-gps');

            if (!navigator.geolocation) {
                if (statusEl) {
                    statusEl.innerHTML = `<span class="text-red-400 font-bold">Browser tidak mendukung GPS. Silakan isi jarak (km) &amp; alamat secara manual.</span>`;
                }
                showToast('GPS tidak didukung perangkat ini. Isi jarak & alamat manual.', 'error');
                return;
            }

            if (btn) {
                btn.disabled = true;
                btn.innerHTML = `<span>Mencari GPS...</span>`;
            }
            if (statusEl) {
                statusEl.textContent = 'Sedang mengambil koordinat GPS Anda... Pastikan izin lokasi aktif.';
            }

            navigator.geolocation.getCurrentPosition(
                (position) => {
                    if (btn) {
                        btn.disabled = false;
                        btn.innerHTML = `<i data-lucide="locate-fixed" class="w-3.5 h-3.5"></i><span>Ambil GPS Saya</span>`;
                        if (window.lucide) lucide.createIcons();
                    }
                    setCustomerGpsPoint(
                        position.coords.latitude,
                        position.coords.longitude,
                        'Lokasi GPS berhasil didapatkan!'
                    );
                    showToast('Titik GPS berhasil diambil & ongkir dihitung otomatis!', 'success');
                },
                (err) => {
                    if (btn) {
                        btn.disabled = false;
                        btn.innerHTML = `<i data-lucide="locate-fixed" class="w-3.5 h-3.5"></i><span>Ambil GPS Saya</span>`;
                        if (window.lucide) lucide.createIcons();
                    }
                    const msg = err && err.code === 1
                        ? 'Izin akses GPS ditolak. Aktifkan izin lokasi atau isi jarak (km) & alamat manual.'
                        : 'Gagal membaca sinyal GPS. Anda bisa klik peta atau isi jarak (km) manual.';
                    if (statusEl) {
                        statusEl.innerHTML = `<span class="text-amber-300 font-bold">${msg}</span>`;
                    }
                    initOrUpdateMap(STORE_ORIGIN.lat, STORE_ORIGIN.lng);
                    showToast(msg, 'info');
                },
                { enableHighAccuracy: true, timeout: 12000, maximumAge: 0 }
            );
        }

        function handleManualDistanceInput(val) {
            const km = Math.max(0, parseFloat(val) || 0);
            gpsState.distanceKm = km;
            gpsState.shippingCost = computeShippingFromKm(km);
            updateGpsDisplays();
        }

        function toggleDeliveryMethod() {
            const selected = document.querySelector('input[name="delivery_method"]:checked');
            const method = selected ? selected.value : 'Diambil di Tempat';
            gpsState.method = method;

            const panel = document.getElementById('delivery-gps-panel');
            if (method === 'Diantar') {
                if (panel) panel.classList.remove('hidden');
                setTimeout(() => {
                    initOrUpdateMap(gpsState.lat, gpsState.lng);
                    if (gpsState.lat === null && gpsState.lng === null) {
                        detectCustomerGPS();
                    }
                }, 80);
            } else {
                if (panel) panel.classList.add('hidden');
            }

            if (window.lucide) lucide.createIcons();
            updateOrderSummary();
        }

        function getActiveShippingCost() {
            if (gpsState.method !== 'Diantar') return 0;
            return computeShippingFromKm(gpsState.distanceKm);
        }

        // =========================================================================
        // 3. SINKRONISASI CLOUD & STATE MANAGEMENT (TERMASUK FOTO PRODUK)
        // =========================================================================
        function updateSyncStatusIndicator(status, customMessage = '') {
            const dot = document.getElementById('live-sync-dot');
            const text = document.getElementById('live-sync-text');
            if (!dot || !text) return;

            if (status === 'connected') {
                dot.className = 'w-2 h-2 rounded-full bg-emerald-400 animate-pulse inline-block shrink-0';
                text.className = 'text-emerald-400 font-semibold';
                text.textContent = customMessage || 'Terhubung Live • Menu & foto otomatis mengikuti Portal Bakul';
            } else if (status === 'error') {
                dot.className = 'w-2 h-2 rounded-full bg-red-500 inline-block shrink-0';
                text.className = 'text-red-400 font-semibold';
                text.textContent = customMessage || 'Koneksi server terganggu, mencoba menghubungkan ulang...';
            } else {
                dot.className = 'w-2 h-2 rounded-full bg-amber-400 animate-pulse inline-block shrink-0';
                text.className = 'text-zinc-400';
                text.textContent = customMessage || 'Menghubungkan sinkronisasi otomatis...';
            }
        }

        function renderActiveView() {
            renderStoreStatusBadges();
            renderBannerJars();
            renderCustomerView();
            if (activeTab === 'bakul' && isBakulAuthenticated) {
                renderBakulPortal();
            }
        }

        function hasConfiguredServer() {
            return Boolean(APPS_SCRIPT_URL && !APPS_SCRIPT_URL.startsWith('ISI_URL_WEB_APP_APPS_SCRIPT_ANDA_DI_SINI'));
        }

        async function gasGet(params) {
            const url = APPS_SCRIPT_URL + '?' + new URLSearchParams({ ...params, t: Date.now() }).toString();
            const res = await fetch(url, { method: 'GET', cache: 'no-store', redirect: 'follow' });
            return res.json();
        }

        async function gasPost(body) {
            const res = await fetch(APPS_SCRIPT_URL, {
                method: 'POST',
                cache: 'no-store',
                headers: { 'Content-Type': 'text/plain;charset=utf-8' },
                body: JSON.stringify(body),
                redirect: 'follow'
            });
            return res.json();
        }

        function saveLocalConfig() {
            try {
                const menuStatus = {};
                appState.menus.forEach(m => { menuStatus[m.id] = Boolean(m.isOpenPO); });
                const payload = {
                    isStoreOpen: Boolean(appState.isStoreOpen),
                    menuStatus,
                    customImages: { ...customImages },
                    updatedAt: Date.now()
                };
                localStorage.setItem('uyik_local_config', JSON.stringify(payload));
                localStorage.setItem('uyik_custom_sambal_images', JSON.stringify(customImages));
                if (uyikChannel) {
                    uyikChannel.postMessage({ type: 'CONFIG_UPDATED', config: payload });
                }
            } catch (_) {}
        }

        function loadLocalConfig() {
            try {
                const raw = JSON.parse(localStorage.getItem('uyik_local_config') || 'null');
                if (!raw) return;
                appState.isStoreOpen = raw.isStoreOpen !== false;
                appState.menus.forEach(menu => {
                    if (raw.menuStatus && typeof raw.menuStatus[menu.id] === 'boolean') {
                        menu.isOpenPO = raw.menuStatus[menu.id];
                    }
                });
                if (raw.customImages && typeof raw.customImages === 'object') {
                    ['cumi', 'tongkol', 'daging', 'ayam'].forEach(id => {
                        if (typeof raw.customImages[id] === 'string') {
                            customImages[id] = raw.customImages[id];
                        }
                    });
                }
            } catch (_) {}
        }

        function applyRemoteConfig(cfg) {
            if (!cfg || typeof cfg !== 'object') return;
            appState.isStoreOpen = cfg.isStoreOpen !== false;
            appState.menus.forEach(menu => {
                if (cfg.menuStatus && typeof cfg.menuStatus[menu.id] === 'boolean') {
                    menu.isOpenPO = cfg.menuStatus[menu.id];
                }
            });
            if (cfg.customImages && typeof cfg.customImages === 'object') {
                ['cumi', 'tongkol', 'daging', 'ayam'].forEach(id => {
                    if (typeof cfg.customImages[id] === 'string') {
                        customImages[id] = cfg.customImages[id];
                    }
                });
            }
        }

        async function syncAllNow(force = false) {
            if (force) {
                lastConfigJson = '';
                lastOrdersJson = '';
            }
            if (hasConfiguredServer()) {
                await refreshConfig();
            } else {
                loadCustomImages();
                loadLocalConfig();
                renderActiveView();
            }
            if (isBakulAuthenticated) {
                await refreshOrders();
            }
        }

        async function initCloudSync() {
            loadCustomImages();
            loadLocalConfig();
            renderActiveView();

            if (!hasConfiguredServer()) {
                updateSyncStatusIndicator('connected', 'Sinkronisasi Lokal Aktif • Isi APPS_SCRIPT_URL agar foto & PO sinkron ke semua HP pemesan');
            } else {
                await refreshConfig();
            }

            if (pollTimer) clearInterval(pollTimer);
            pollTimer = setInterval(() => {
                syncAllNow(false);
            }, 3000);

            if (uyikChannel) {
                uyikChannel.onmessage = (event) => {
                    if (!event || !event.data) return;
                    if (event.data.type === 'CONFIG_UPDATED' && event.data.config) {
                        applyRemoteConfig(event.data.config);
                        renderActiveView();
                    } else if (event.data.type === 'IMAGES_UPDATED' && event.data.images) {
                        customImages = { ...customImages, ...event.data.images };
                        renderActiveView();
                    } else if (event.data.type === 'ORDERS_UPDATED') {
                        syncAllNow(true);
                    }
                };
            }

            window.addEventListener('storage', (e) => {
                if (e.key === 'uyik_local_orders' || e.key === 'uyik_local_config' || e.key === 'uyik_custom_sambal_images') {
                    loadCustomImages();
                    loadLocalConfig();
                    renderActiveView();
                    syncAllNow(true);
                }
            });

            document.addEventListener('visibilitychange', () => {
                if (!document.hidden) syncAllNow(true);
            });

            window.addEventListener('focus', () => {
                syncAllNow(true);
            });
        }

        async function refreshConfig() {
            if (pendingWrites > 0) return;
            if (!hasConfiguredServer()) {
                loadCustomImages();
                loadLocalConfig();
                renderActiveView();
                return;
            }
            try {
                const r = await gasGet({ action: 'config' });
                if (!r.ok) throw new Error('config');
                updateSyncStatusIndicator('connected');
                const json = JSON.stringify(r.config);
                if (json === lastConfigJson) return;
                lastConfigJson = json;
                applyRemoteConfig(r.config);
                saveLocalConfig();
                renderActiveView();
            } catch (e) {
                loadCustomImages();
                loadLocalConfig();
                renderActiveView();
                updateSyncStatusIndicator('error', 'Koneksi server terganggu, mencoba menghubungkan ulang...');
            }
        }

        let knownOrderIds = new Set();
        let hasLoadedOrdersOnce = false;

        function playNewOrderChime() {
            try {
                const AudioCtx = window.AudioContext || window.webkitAudioContext;
                if (!AudioCtx) return;
                const ctx = new AudioCtx();
                const now = ctx.currentTime;
                [587.33, 880].forEach((freq, idx) => {
                    const osc = ctx.createOscillator();
                    const gain = ctx.createGain();
                    osc.type = 'sine';
                    osc.frequency.setValueAtTime(freq, now + idx * 0.14);
                    gain.gain.setValueAtTime(0.001, now + idx * 0.14);
                    gain.gain.exponentialRampToValueAtTime(0.09, now + idx * 0.14 + 0.03);
                    gain.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.14 + 0.28);
                    osc.connect(gain);
                    gain.connect(ctx.destination);
                    osc.start(now + idx * 0.14);
                    osc.stop(now + idx * 0.14 + 0.3);
                });
            } catch (_) {}
        }

        function getLocalOrders() {
            try {
                const raw = JSON.parse(localStorage.getItem('uyik_local_orders') || '[]');
                return Array.isArray(raw) ? raw : [];
            } catch (_) {
                return [];
            }
        }

        function pruneSyncedLocalOrders(serverOrders) {
            try {
                const serverIds = new Set((serverOrders || []).map(o => String(o.id)));
                const remaining = getLocalOrders().filter(o => !serverIds.has(String(o.id)));
                localStorage.setItem('uyik_local_orders', JSON.stringify(remaining));
            } catch (_) {}
        }

        function normalizeOrderRecord(o) {
            const subtotalFood = typeof o.subtotalFood === 'number'
                ? o.subtotalFood
                : (o.items || []).reduce((sum, it) => sum + (Number(it.subtotal) || 0), 0);
            const deliveryMethod = o.deliveryMethod === 'Diantar' ? 'Diantar' : 'Diambil di Tempat';
            const distanceKm = deliveryMethod === 'Diantar' ? Math.max(0, Number(o.distanceKm) || 0) : 0;
            const shippingCost = deliveryMethod === 'Diantar'
                ? (typeof o.shippingCost === 'number' ? Number(o.shippingCost) : computeShippingFromKm(distanceKm))
                : 0;
            const totalPrice = typeof o.totalPrice === 'number' && Number(o.totalPrice) > 0
                ? Number(o.totalPrice)
                : subtotalFood + shippingCost;

            return {
                docId: String(o.id || ''),
                id: String(o.id || ''),
                timestamp: o.timestamp || '',
                createdAtMs: Number(o.createdAtMs) || 0,
                customerName: o.customerName || 'Tanpa Nama',
                customerPhone: o.customerPhone || '-',
                deliveryMethod,
                distanceKm,
                shippingCost,
                subtotalFood,
                gpsLat: o.gpsLat !== undefined && o.gpsLat !== null ? Number(o.gpsLat) : null,
                gpsLng: o.gpsLng !== undefined && o.gpsLng !== null ? Number(o.gpsLng) : null,
                deliveryAddress: o.deliveryAddress || '',
                paymentMethod: o.paymentMethod || 'Transfer BRI',
                items: Array.isArray(o.items) ? o.items : [],
                totalQty: Number(o.totalQty) || 0,
                totalPrice,
                isPaid: Boolean(o.isPaid)
            };
        }

        function mergeOrdersWithLocal(serverList) {
            pruneSyncedLocalOrders(serverList);
            const merged = [];
            const seen = new Set();

            (serverList || []).forEach(o => {
                const norm = normalizeOrderRecord(o);
                if (!norm.id || seen.has(norm.id)) return;
                seen.add(norm.id);
                merged.push(norm);
            });

            getLocalOrders().forEach(o => {
                const norm = normalizeOrderRecord(o);
                if (!norm.id || seen.has(norm.id)) return;
                seen.add(norm.id);
                merged.push({ ...norm, isLocalPending: true });
            });

            return merged;
        }

        function applyOrders(list) {
            const merged = mergeOrdersWithLocal(list);
            const json = JSON.stringify(merged);
            if (json === lastOrdersJson) return;
            lastOrdersJson = json;

            const newlyArrived = [];
            if (hasLoadedOrdersOnce) {
                merged.forEach(o => {
                    if (!knownOrderIds.has(o.id)) {
                        newlyArrived.push(o);
                    }
                });
            }

            knownOrderIds = new Set(merged.map(o => o.id));
            hasLoadedOrdersOnce = true;
            appState.orders = merged;
            renderActiveView();

            if (newlyArrived.length > 0 && isBakulAuthenticated) {
                playNewOrderChime();
                if (newlyArrived.length === 1) {
                    const n = newlyArrived[0];
                    showToast(`Pesanan baru masuk: ${n.customerName} (${n.totalQty} botol)`, 'success');
                } else {
                    showToast(`${newlyArrived.length} pesanan baru masuk ke Portal Bakul!`, 'success');
                }
            }
        }

        async function refreshOrders() {
            if (!isBakulAuthenticated || !bakulPassword || pendingWrites > 0) return false;
            if (!hasConfiguredServer()) {
                applyOrders(appState.orders || []);
                return true;
            }
            try {
                const r = await gasPost({ action: 'orders', password: bakulPassword });
                if (!r.ok) {
                    if (r.error === 'auth' || r.error === 'locked') lockPortalLocally();
                    return false;
                }
                applyOrders(r.orders || []);
                return true;
            } catch (e) {
                applyOrders(appState.orders || []);
                updateSyncStatusIndicator('error', 'Menyambungkan ulang daftar pesanan...');
                return false;
            }
        }

        async function saveStoreSettingsToCloud() {
            if (!isBakulAuthenticated) return false;
            saveLocalConfig();
            if (!hasConfiguredServer()) return true;
            const menuStatus = {};
            appState.menus.forEach(m => { menuStatus[m.id] = Boolean(m.isOpenPO); });
            pendingWrites++;
            try {
                const r = await gasPost({
                    action: 'setConfig',
                    password: bakulPassword,
                    isStoreOpen: Boolean(appState.isStoreOpen),
                    menuStatus: menuStatus,
                    customImages: { ...customImages }
                });
                if (!r.ok) throw new Error(r.error || 'gagal');
                if (r.config) {
                    applyRemoteConfig(r.config);
                    lastConfigJson = JSON.stringify(r.config);
                    saveLocalConfig();
                }
                updateSyncStatusIndicator('connected');
                return true;
            } catch (e) {
                console.error('Gagal menyimpan pengaturan & foto produk:', e);
                showToast('Tersimpan lokal, gagal menyinkronkan ke server. Pastikan Code.gs sudah diperbarui.', 'error');
                return false;
            } finally {
                pendingWrites--;
            }
        }

        function formatRupiah(number) {
            return new Intl.NumberFormat('id-ID', {
                style: 'currency',
                currency: 'IDR',
                minimumFractionDigits: 0
            }).format(number);
        }

        // =========================================================================
        // 4. UI RENDERING & NAVIGATION
        // =========================================================================
        function switchTab(tabName) {
            const viewOrder = document.getElementById('view-order');
            const viewBakul = document.getElementById('view-bakul');
            const tabOrderBtn = document.getElementById('tab-order');
            const tabBakulBtn = document.getElementById('tab-bakul');

            if (tabName === 'order') {
                activeTab = 'order';
                viewOrder.classList.remove('hidden');
                viewBakul.classList.add('hidden');
                
                tabOrderBtn.className = "flex-1 sm:flex-none px-3.5 sm:px-4 py-2.5 sm:py-2 rounded-lg text-xs sm:text-sm font-extrabold transition-all flex items-center justify-center gap-1.5 sm:gap-2 bg-gradient-to-r from-red-700 to-red-600 text-amber-300 border border-amber-400/40 shadow-md cursor-pointer";
                tabBakulBtn.className = "flex-1 sm:flex-none px-3.5 sm:px-4 py-2.5 sm:py-2 rounded-lg text-xs sm:text-sm font-bold transition-all flex items-center justify-center gap-1.5 sm:gap-2 text-zinc-300 hover:text-amber-300 relative cursor-pointer";
                
                if (gpsState.method === 'Diantar' && leafletMap) {
                    setTimeout(() => leafletMap.invalidateSize(), 120);
                }
                syncAllNow(true);
            } else {
                if (!isBakulAuthenticated) {
                    openBakulLoginModal();
                    return;
                }

                activeTab = 'bakul';
                viewOrder.classList.add('hidden');
                viewBakul.classList.remove('hidden');
                
                tabBakulBtn.className = "flex-1 sm:flex-none px-3.5 sm:px-4 py-2.5 sm:py-2 rounded-lg text-xs sm:text-sm font-extrabold transition-all flex items-center justify-center gap-1.5 sm:gap-2 bg-gradient-to-r from-red-700 to-red-600 text-amber-300 border border-amber-400/40 shadow-md relative cursor-pointer";
                tabOrderBtn.className = "flex-1 sm:flex-none px-3.5 sm:px-4 py-2.5 sm:py-2 rounded-lg text-xs sm:text-sm font-bold transition-all flex items-center justify-center gap-1.5 sm:gap-2 text-zinc-300 hover:text-amber-300 cursor-pointer";
                
                renderBakulPortal();
                syncAllNow(true);
            }
            if (window.lucide) lucide.createIcons();
        }

        function openBakulLoginModal() {
            const modal = document.getElementById('bakul-login-modal');
            const input = document.getElementById('bakul-password-input');
            const errorMsg = document.getElementById('bakul-login-error');
            input.value = '';
            input.type = 'password';
            const eyeIcon = document.getElementById('eye-icon');
            if (eyeIcon) eyeIcon.setAttribute('data-lucide', 'eye');
            errorMsg.classList.add('hidden');
            modal.classList.remove('hidden');
            if (window.lucide) lucide.createIcons();
            setTimeout(() => input.focus(), 100);
        }

        function closeBakulLoginModal() {
            document.getElementById('bakul-login-modal').classList.add('hidden');
        }

        function togglePasswordVisibility() {
            const input = document.getElementById('bakul-password-input');
            const eyeIcon = document.getElementById('eye-icon');
            const isPassword = input.type === 'password';
            input.type = isPassword ? 'text' : 'password';
            if (eyeIcon) {
                eyeIcon.setAttribute('data-lucide', isPassword ? 'eye-off' : 'eye');
                if (window.lucide) lucide.createIcons();
            }
        }

        function setBakulAuthUI(isOn) {
            const tabIcon = document.getElementById('bakul-tab-icon');
            if (tabIcon) tabIcon.setAttribute('data-lucide', isOn ? 'store' : 'lock');
            if (window.lucide) lucide.createIcons();
        }

        const BAKUL_ACCESS_KEY = 'Wengga67';

        async function verifyBakulPassword(event) {
            event.preventDefault();
            const pwd = document.getElementById('bakul-password-input').value;
            const errorMsg = document.getElementById('bakul-login-error');
            errorMsg.classList.add('hidden');

            if (pwd !== BAKUL_ACCESS_KEY) {
                errorMsg.textContent = 'Password salah! Silakan coba lagi.';
                errorMsg.classList.remove('hidden');
                document.getElementById('bakul-password-input').focus();
                return;
            }

            bakulPassword = pwd;
            isBakulAuthenticated = true;
            setBakulAuthUI(true);
            closeBakulLoginModal();
            showToast('Selamat datang di Portal Bakul!', 'success');
            switchTab('bakul');

            lastOrdersJson = '';
            hasLoadedOrdersOnce = false;
            await refreshOrders();
        }

        async function forceSyncPortal() {
            if (!isBakulAuthenticated) return;
            lastConfigJson = '';
            lastOrdersJson = '';
            await refreshConfig();
            const ok = await refreshOrders();
            if (ok) showToast('Data Portal Bakul, foto produk & pengaturan PO telah disegarkan.', 'success');
        }

        function lockPortalLocally() {
            isBakulAuthenticated = false;
            bakulPassword = '';
            appState.orders = [];
            lastOrdersJson = '';
            setBakulAuthUI(false);
        }

        function logoutBakul() {
            lockPortalLocally();
            showToast('Portal Bakul dikunci kembali.', 'info');
            switchTab('order');
        }

        function renderStoreStatusBadges() {
            const mobileContainer = document.getElementById('store-status-badge-mobile');
            const desktopContainer = document.getElementById('store-status-badge-desktop');

            const badgeHTML = appState.isStoreOpen
                ? `<span class="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1 rounded-full text-[11px] sm:text-xs font-extrabold bg-emerald-950/90 text-emerald-300 shadow-xs border border-emerald-500/50">
                    <span class="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                    TOKO BUKA
                   </span>`
                : `<span class="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1 rounded-full text-[11px] sm:text-xs font-extrabold bg-red-950 text-red-300 shadow-xs border border-red-600/50">
                    <span class="w-2 h-2 rounded-full bg-red-500"></span>
                    TOKO TUTUP
                   </span>`;

            if (mobileContainer) mobileContainer.innerHTML = badgeHTML;
            if (desktopContainer) desktopContainer.innerHTML = badgeHTML;

            const orderBadge = document.getElementById('order-count-badge');
            if (orderBadge) {
                if (isBakulAuthenticated && appState.orders.length > 0) {
                    orderBadge.textContent = appState.orders.length;
                    orderBadge.classList.remove('hidden');
                } else {
                    orderBadge.classList.add('hidden');
                }
            }
        }

        // =========================================================================
        // 5. HALAMAN PEMESANAN PELANGGAN
        // =========================================================================
        function renderCustomerView() {
            renderStoreStatusBadges();
            renderBannerJars();

            const closedBanner = document.getElementById('closed-store-banner');
            const orderWrapper = document.getElementById('order-content-wrapper');

            if (!appState.isStoreOpen) {
                closedBanner.classList.remove('hidden');
                orderWrapper.classList.add('hidden');
                if (window.lucide) lucide.createIcons();
                return;
            } else {
                closedBanner.classList.add('hidden');
                orderWrapper.classList.remove('hidden');
            }

            const menuListContainer = document.getElementById('customer-menu-list');
            menuListContainer.innerHTML = '';

            const anyMenuOpen = appState.menus.some(m => m.isOpenPO);

            if (!anyMenuOpen) {
                menuListContainer.innerHTML = `
                    <div class="p-6 text-center bg-zinc-950 rounded-xl border border-zinc-800">
                        <p class="text-sm font-bold text-zinc-300">Belum ada varian sambal yang dibuka untuk PO saat ini.</p>
                        <p class="text-xs text-zinc-500 mt-1">Silakan cek kembali nanti saat sesi Pre-Order dibuka oleh Bakul.</p>
                    </div>
                `;
                updateOrderSummary();
                return;
            }

            appState.menus.forEach(menu => {
                if (!menu.isOpenPO) {
                    currentCart[menu.id] = 0;
                }

                const qty = currentCart[menu.id] || 0;
                const isAvailable = menu.isOpenPO;
                const artworkHtml = getVariantArtworkHtml(menu.id, menu.imageSvg);

                const cardHTML = `
                    <div class="p-3.5 sm:p-4 rounded-2xl border transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-3.5 sm:gap-4 ${isAvailable ? (qty > 0 ? 'border-amber-400 bg-gradient-to-r from-red-950/40 to-zinc-950 shadow-md' : 'border-zinc-800 bg-zinc-950/70 hover:border-amber-500/40') : 'border-zinc-800/70 bg-zinc-950/40 opacity-55'}">
                        <div class="flex items-start gap-3 sm:gap-3.5">
                            <div class="w-16 h-16 sm:w-20 sm:h-20 rounded-xl overflow-hidden shrink-0 border border-amber-500/40 shadow-md bg-zinc-900 flex items-center justify-center">
                                ${artworkHtml}
                            </div>
                            <div class="min-w-0">
                                <div class="flex items-center gap-2 flex-wrap">
                                    <h3 class="font-extrabold text-zinc-100 text-sm sm:text-base">${menu.name}</h3>
                                    ${isAvailable 
                                        ? `<span class="text-[10px] font-extrabold px-2 py-0.5 rounded-md bg-red-900/70 text-amber-300 border border-amber-500/30">${menu.badge}</span>`
                                        : `<span class="text-[10px] font-bold px-2 py-0.5 rounded-md bg-zinc-800 text-zinc-400">PO Tutup / Habis</span>`
                                    }
                                </div>
                                <p class="text-xs text-zinc-400 mt-0.5 line-clamp-2">${menu.desc}</p>
                                <p class="text-sm font-extrabold text-amber-400 mt-1.5">${formatRupiah(menu.price)}</p>
                            </div>
                        </div>

                        <div class="flex items-center justify-end sm:justify-center shrink-0 pt-2 sm:pt-0 border-t sm:border-t-0 border-zinc-800/80">
                            ${isAvailable ? `
                                <div class="flex items-center bg-zinc-900 rounded-xl p-1 border border-zinc-700">
                                    <button type="button" onclick="updateCartQty('${menu.id}', -1)" class="w-9 h-9 sm:w-8 sm:h-8 rounded-lg bg-zinc-800 text-zinc-200 hover:bg-red-900 hover:text-amber-300 font-extrabold flex items-center justify-center transition cursor-pointer ${qty === 0 ? 'opacity-40 cursor-not-allowed' : ''}">
                                        -
                                    </button>
                                    <span class="w-10 text-center font-extrabold text-sm text-amber-300">${qty}</span>
                                    <button type="button" onclick="updateCartQty('${menu.id}', 1)" class="w-9 h-9 sm:w-8 sm:h-8 rounded-lg bg-gradient-to-r from-red-700 to-red-600 text-amber-300 hover:from-red-600 hover:to-red-500 border border-amber-400/40 font-extrabold flex items-center justify-center transition cursor-pointer">
                                        +
                                    </button>
                                </div>
                            ` : `
                                <span class="text-xs font-bold text-zinc-500 italic px-3 py-1.5 bg-zinc-900 rounded-lg border border-zinc-800">Tidak Tersedia</span>
                            `}
                        </div>
                    </div>
                `;
                menuListContainer.insertAdjacentHTML('beforeend', cardHTML);
            });

            updateOrderSummary();
            if (window.lucide) lucide.createIcons();
        }

        function updateCartQty(menuId, delta) {
            const menu = appState.menus.find(m => m.id === menuId);
            if (!menu || !menu.isOpenPO) return;

            const newQty = (currentCart[menuId] || 0) + delta;
            if (newQty >= 0 && newQty <= 99) {
                currentCart[menuId] = newQty;
                renderCustomerView();
            }
        }

        function updateOrderSummary() {
            let totalQty = 0;
            let subtotalFood = 0;
            const breakdownEl = document.getElementById('summary-items-breakdown');
            breakdownEl.innerHTML = '';

            appState.menus.forEach(menu => {
                const qty = currentCart[menu.id] || 0;
                if (qty > 0 && menu.isOpenPO) {
                    const sub = qty * menu.price;
                    totalQty += qty;
                    subtotalFood += sub;

                    breakdownEl.insertAdjacentHTML('beforeend', `
                        <div class="flex justify-between items-center">
                            <span>${menu.name} <strong class="text-amber-300">x${qty}</strong></span>
                            <span class="font-semibold text-zinc-200">${formatRupiah(sub)}</span>
                        </div>
                    `);
                }
            });

            if (totalQty > 0) {
                breakdownEl.classList.remove('hidden');
            } else {
                breakdownEl.classList.add('hidden');
            }

            const shippingCost = getActiveShippingCost();
            const grandTotal = subtotalFood + shippingCost;

            const shipLabelEl = document.getElementById('summary-shipping-label');
            const shipCostEl = document.getElementById('summary-shipping-cost');
            const subFoodEl = document.getElementById('summary-subtotal-food');

            if (subFoodEl) subFoodEl.textContent = formatRupiah(subtotalFood);
            if (shipLabelEl) {
                shipLabelEl.textContent = gpsState.method === 'Diantar'
                    ? `Ongkir Diantar (${gpsState.distanceKm.toFixed(1)} km @ Rp 2rb):`
                    : 'Ongkir (Diambil di Tempat):';
            }
            if (shipCostEl) {
                shipCostEl.textContent = formatRupiah(shippingCost);
                shipCostEl.className = shippingCost > 0 ? 'font-bold text-amber-300' : 'font-bold text-emerald-400';
            }

            document.getElementById('summary-total-qty').textContent = `${totalQty} Botol`;
            document.getElementById('summary-total-price').textContent = formatRupiah(grandTotal);
        }

        function toggleTransferPreview() {
            const selectedPayment = document.querySelector('input[name="payment_method"]:checked').value;
            const transferBox = document.getElementById('transfer-info-box');
            if (selectedPayment === 'Transfer BRI') {
                transferBox.classList.remove('hidden');
            } else {
                transferBox.classList.add('hidden');
            }
        }

        async function copyTextToClipboard(text, successMsg, errorMsg) {
            try {
                if (navigator.clipboard && window.isSecureContext) {
                    await navigator.clipboard.writeText(text);
                    showToast(successMsg, 'success');
                    return;
                }
            } catch (_) {}

            const textArea = document.createElement("textarea");
            textArea.value = text;
            textArea.style.position = "fixed";
            textArea.style.opacity = "0";
            document.body.appendChild(textArea);
            textArea.focus();
            textArea.select();
            try {
                const ok = document.execCommand('copy');
                if (ok) {
                    showToast(successMsg, 'success');
                } else {
                    showToast(errorMsg, 'error');
                }
            } catch (err) {
                showToast(errorMsg, 'error');
            } finally {
                document.body.removeChild(textArea);
            }
        }

        function copyAccountNumber() {
            copyTextToClipboard(
                "024201135198500",
                'No. Rekening BRI 024201135198500 berhasil disalin!',
                'Gagal menyalin nomor rekening.'
            );
        }

        function copyShareableOrderLink() {
            copyTextToClipboard(
                window.location.href,
                'Link pemesanan berhasil disalin! Bagikan ke pelanggan di seluruh Indonesia.',
                'Gagal menyalin link.'
            );
        }

        function resetDeliveryFormState() {
            gpsState = {
                method: 'Diambil di Tempat',
                lat: null,
                lng: null,
                distanceKm: 0,
                shippingCost: 0,
                address: ''
            };
            const pickupRadio = document.querySelector('input[name="delivery_method"][value="Diambil di Tempat"]');
            if (pickupRadio) pickupRadio.checked = true;
            const panel = document.getElementById('delivery-gps-panel');
            if (panel) panel.classList.add('hidden');
            const addrInput = document.getElementById('cust-address');
            if (addrInput) addrInput.value = '';
            updateGpsDisplays();
        }

        async function submitOrder(event) {
            event.preventDefault();

            if (!appState.isStoreOpen) {
                showToast('Maaf, toko sedang tutup!', 'error');
                return;
            }

            const nameInput = document.getElementById('cust-name').value.trim();
            const phoneInput = document.getElementById('cust-phone').value.trim();
            const paymentMethod = document.querySelector('input[name="payment_method"]:checked').value;
            const deliveryMethod = document.querySelector('input[name="delivery_method"]:checked').value;
            const addressInput = document.getElementById('cust-address') ? document.getElementById('cust-address').value.trim() : '';

            const orderedItems = [];
            let totalQty = 0;
            let subtotalFood = 0;

            appState.menus.forEach(menu => {
                const qty = currentCart[menu.id] || 0;
                if (qty > 0 && menu.isOpenPO) {
                    orderedItems.push({
                        id: menu.id,
                        name: menu.name,
                        price: menu.price,
                        qty: qty,
                        subtotal: qty * menu.price
                    });
                    totalQty += qty;
                    subtotalFood += qty * menu.price;
                }
            });

            if (totalQty === 0) {
                showToast('Silakan pilih minimal 1 botol sambal terlebih dahulu!', 'error');
                return;
            }

            if (!nameInput || !phoneInput) {
                showToast('Nama dan Nomor Telepon wajib diisi!', 'error');
                return;
            }

            let distanceKm = 0;
            let shippingCost = 0;
            if (deliveryMethod === 'Diantar') {
                distanceKm = Math.max(0, parseFloat(document.getElementById('delivery-distance-km').value) || gpsState.distanceKm || 0);
                shippingCost = computeShippingFromKm(distanceKm);
                if (!addressInput && gpsState.lat === null) {
                    showToast('Aktifkan GPS atau isi alamat pengantaran terlebih dahulu!', 'error');
                    return;
                }
                if (!addressInput) {
                    showToast('Alamat lengkap pengantaran wajib diisi untuk metode Diantar!', 'error');
                    return;
                }
            }

            const totalPrice = subtotalFood + shippingCost;
            const submitBtn = document.getElementById('btn-submit-order');
            submitBtn.disabled = true;
            submitBtn.innerHTML = `<span>Mengirim Pesanan...</span>`;

            const newOrder = normalizeOrderRecord({
                id: 'ORD-' + Date.now().toString().slice(-5),
                timestamp: new Date().toLocaleString('id-ID', { dateStyle: 'short', timeStyle: 'short' }),
                createdAtMs: Date.now(),
                customerName: nameInput,
                customerPhone: phoneInput,
                deliveryMethod,
                distanceKm,
                shippingCost,
                subtotalFood,
                gpsLat: deliveryMethod === 'Diantar' ? gpsState.lat : null,
                gpsLng: deliveryMethod === 'Diantar' ? gpsState.lng : null,
                deliveryAddress: deliveryMethod === 'Diantar' ? addressInput : '',
                paymentMethod: paymentMethod,
                items: orderedItems,
                totalQty: totalQty,
                totalPrice: totalPrice,
                isPaid: false
            });

            const hasValidServer = hasConfiguredServer();

            function saveLocalOrderFallback(orderObj) {
                try {
                    const existing = JSON.parse(localStorage.getItem('uyik_local_orders') || '[]');
                    existing.unshift(orderObj);
                    localStorage.setItem('uyik_local_orders', JSON.stringify(existing));
                    if (uyikChannel) uyikChannel.postMessage({ type: 'ORDERS_UPDATED' });
                } catch (_) {}
                if (!appState.orders.some(o => o.id === orderObj.id)) {
                    appState.orders.unshift({ ...orderObj, docId: orderObj.id });
                }
            }

            try {
                let finalOrder = newOrder;
                if (hasValidServer) {
                    const r = await gasPost({
                        action: 'order',
                        order: {
                            customerName: nameInput,
                            customerPhone: phoneInput,
                            deliveryMethod,
                            distanceKm,
                            shippingCost,
                            subtotalFood,
                            gpsLat: newOrder.gpsLat,
                            gpsLng: newOrder.gpsLng,
                            deliveryAddress: newOrder.deliveryAddress,
                            paymentMethod: paymentMethod,
                            items: orderedItems.map(i => ({ id: i.id, qty: i.qty }))
                        }
                    });
                    if (!r || !r.ok) {
                        throw new Error((r && r.message) || 'Server menolak pesanan.');
                    }
                    if (r.order) finalOrder = normalizeOrderRecord(r.order);
                    pruneSyncedLocalOrders([finalOrder]);
                    if (!appState.orders.some(o => o.id === finalOrder.id)) {
                        appState.orders.unshift({ ...finalOrder, docId: finalOrder.id });
                    }
                    lastOrdersJson = '';
                    applyOrders(appState.orders);
                    showToast('Pesanan berhasil dikirim & masuk ke laporan Portal Bakul!', 'success');
                } else {
                    saveLocalOrderFallback(newOrder);
                    showToast('Pesanan dicatat! (Mode lokal — isi APPS_SCRIPT_URL untuk sinkronisasi cloud)', 'info');
                }

                showSuccessReceipt(finalOrder);

                document.getElementById('order-form').reset();
                currentCart = { cumi: 0, tongkol: 0, daging: 0, ayam: 0 };
                resetDeliveryFormState();
                toggleTransferPreview();
                renderCustomerView();
            } catch (error) {
                console.error("Gagal mengirim pesanan ke server, menyimpan cadangan lokal:", error);
                saveLocalOrderFallback(newOrder);
                showToast('Server sedang tidak terjangkau — struk tetap dibuat & pesanan disimpan sementara.', 'info');
                showSuccessReceipt(newOrder);
                document.getElementById('order-form').reset();
                currentCart = { cumi: 0, tongkol: 0, daging: 0, ayam: 0 };
                resetDeliveryFormState();
                toggleTransferPreview();
                renderCustomerView();
            } finally {
                submitBtn.disabled = false;
                submitBtn.innerHTML = `<i data-lucide="send" class="w-4 h-4"></i><span>Kirim Pesanan Sekarang</span>`;
                if (window.lucide) lucide.createIcons();
            }
        }

        function showSuccessReceipt(order) {
            const detailsEl = document.getElementById('receipt-details');
            const itemsList = order.items.map(i => `<div class="flex justify-between"><span>• ${i.name} (x${i.qty})</span><span class="font-bold">${formatRupiah(i.subtotal)}</span></div>`).join('');
            const isDelivery = order.deliveryMethod === 'Diantar';
            const gpsCoordText = (order.gpsLat !== null && order.gpsLng !== null)
                ? `${Number(order.gpsLat).toFixed(5)}, ${Number(order.gpsLng).toFixed(5)}`
                : '-';
            const mapsUrl = (order.gpsLat !== null && order.gpsLng !== null)
                ? `https://www.google.com/maps?q=${order.gpsLat},${order.gpsLng}`
                : '';

            detailsEl.innerHTML = `
                <div class="flex justify-between border-b border-zinc-800 pb-1.5">
                    <span class="text-zinc-400">ID Pesanan:</span>
                    <span class="font-extrabold text-amber-400">${order.id}</span>
                </div>
                <div class="flex justify-between">
                    <span class="text-zinc-400">Nama Pemesan:</span>
                    <span class="font-bold text-zinc-100">${order.customerName}</span>
                </div>
                <div class="flex justify-between">
                    <span class="text-zinc-400">No. WhatsApp:</span>
                    <span class="font-bold text-zinc-100">${order.customerPhone}</span>
                </div>
                <div class="flex justify-between">
                    <span class="text-zinc-400">Pengambilan:</span>
                    <span class="font-extrabold ${isDelivery ? 'text-amber-300' : 'text-emerald-400'}">${order.deliveryMethod}</span>
                </div>
                ${isDelivery ? `
                <div class="bg-zinc-900/90 border border-zinc-800 rounded-lg p-2 space-y-1 text-[11px]">
                    <div class="flex justify-between">
                        <span class="text-zinc-400">Jarak &amp; Ongkir:</span>
                        <span class="font-bold text-amber-300">${Number(order.distanceKm).toFixed(1)} km • ${formatRupiah(order.shippingCost)}</span>
                    </div>
                    <div class="flex justify-between items-center">
                        <span class="text-zinc-400">GPS:</span>
                        ${mapsUrl
                            ? `<a href="${mapsUrl}" target="_blank" rel="noopener noreferrer" class="font-mono text-emerald-400 underline">${gpsCoordText}</a>`
                            : `<span class="font-mono text-zinc-300">${gpsCoordText}</span>`}
                    </div>
                    ${order.deliveryAddress ? `<div class="text-zinc-300 pt-0.5 border-t border-zinc-800/80">📍 ${order.deliveryAddress}</div>` : ''}
                </div>` : ''}
                <div class="flex justify-between border-b border-zinc-800 pb-1.5">
                    <span class="text-zinc-400">Metode Bayar:</span>
                    <span class="font-extrabold text-amber-300">${order.paymentMethod}</span>
                </div>
                <div class="space-y-1 pt-1 text-zinc-200">
                    ${itemsList}
                </div>
                <div class="flex justify-between text-zinc-300 pt-1">
                    <span>Subtotal Sambal (${order.totalQty} Botol):</span>
                    <span class="font-bold">${formatRupiah(order.subtotalFood)}</span>
                </div>
                <div class="flex justify-between text-zinc-300">
                    <span>Ongkos Kirim:</span>
                    <span class="font-bold text-amber-300">${formatRupiah(order.shippingCost)}</span>
                </div>
                <div class="flex justify-between border-t border-zinc-800 pt-2 text-sm font-extrabold text-amber-400">
                    <span>Total Tagihan:</span>
                    <span>${formatRupiah(order.totalPrice)}</span>
                </div>
            `;

            const waItemsText = order.items.map(i => `• ${i.name} x${i.qty} = ${formatRupiah(i.subtotal)}`).join('\n');
            let waMessage = `Halo *Rumah Sambal Bajak*, saya ingin konfirmasi pesanan PO:\n\n`;
            waMessage += `*ID Pesanan:* ${order.id}\n`;
            waMessage += `*Nama Pemesan:* ${order.customerName}\n`;
            waMessage += `*No. HP/WA:* ${order.customerPhone}\n`;
            waMessage += `*Pengambilan:* ${order.deliveryMethod}\n`;
            if (isDelivery) {
                waMessage += `*Jarak Antar:* ${Number(order.distanceKm).toFixed(1)} km (Ongkir: ${formatRupiah(order.shippingCost)})\n`;
                if (order.deliveryAddress) waMessage += `*Alamat:* ${order.deliveryAddress}\n`;
                if (mapsUrl) waMessage += `*Link GPS:* ${mapsUrl}\n`;
            }
            waMessage += `*Metode Bayar:* ${order.paymentMethod}\n\n`;
            waMessage += `*Rincian Pesanan:*\n${waItemsText}\n`;
            waMessage += `• Ongkos Kirim: ${formatRupiah(order.shippingCost)}\n\n`;
            waMessage += `*Total Tagihan: ${formatRupiah(order.totalPrice)}*\n`;
            if (order.paymentMethod === 'Transfer BRI') {
                waMessage += `_Saya akan segera mengirimkan bukti transfer ke rekening BRI 024201135198500._`;
            }

            const waBtn = document.getElementById('btn-send-wa-receipt');
            if (waBtn) {
                waBtn.href = `https://wa.me/6281250077740?text=${encodeURIComponent(waMessage)}`;
            }

            document.getElementById('success-modal').classList.remove('hidden');
            if (window.lucide) lucide.createIcons();
        }

        function closeSuccessModal() {
            const modal = document.getElementById('success-modal');
            if (modal) modal.classList.add('hidden');
        }

        // =========================================================================
        // 6. PORTAL BAKUL (PENGATURAN PO, GAMBAR PRODUK, STATUS TOKO & REKAP)
        // =========================================================================
        function renderBakulPortal() {
            renderStoreStatusBadges();

            const toggleCheckbox = document.getElementById('toggle-store-status');
            const statusIcon = document.getElementById('bakul-status-icon');
            const statusText = document.getElementById('bakul-status-text');
            const statusSub = document.getElementById('bakul-status-sub');

            if (toggleCheckbox) toggleCheckbox.checked = appState.isStoreOpen;

            if (appState.isStoreOpen) {
                if (statusIcon) statusIcon.className = "w-10 h-10 rounded-full flex items-center justify-center bg-emerald-950 text-emerald-400 border border-emerald-700/50";
                if (statusText) {
                    statusText.className = "font-extrabold text-sm text-emerald-400";
                    statusText.textContent = "TOKO BUKA";
                }
                if (statusSub) statusSub.textContent = "Menerima pesanan PO";
            } else {
                if (statusIcon) statusIcon.className = "w-10 h-10 rounded-full flex items-center justify-center bg-red-950 text-red-400 border border-red-700/50";
                if (statusText) {
                    statusText.className = "font-extrabold text-sm text-red-400";
                    statusText.textContent = "TOKO TUTUP";
                }
                if (statusSub) statusSub.textContent = "Pemesanan dikunci sementara";
            }

            const menuSettingsContainer = document.getElementById('bakul-menu-settings');
            if (menuSettingsContainer) {
                menuSettingsContainer.innerHTML = '';
                appState.menus.forEach(menu => {
                    const settingCard = `
                        <div class="p-3 rounded-xl border ${menu.isOpenPO ? 'border-amber-500/40 bg-red-950/25' : 'border-zinc-800 bg-zinc-950'} flex items-center justify-between gap-2 transition">
                            <div class="flex items-center gap-2.5 min-w-0">
                                <span class="text-xl shrink-0">${menu.icon}</span>
                                <div class="truncate">
                                    <p class="text-xs font-extrabold text-zinc-100 truncate">${menu.name}</p>
                                    <p class="text-[11px] font-semibold text-amber-400">${formatRupiah(menu.price)}</p>
                                </div>
                            </div>
                            <label class="relative inline-flex items-center cursor-pointer shrink-0">
                                <input type="checkbox" class="sr-only peer" ${menu.isOpenPO ? 'checked' : ''} onchange="toggleMenuPO('${menu.id}', this.checked)">
                                <div class="w-11 h-6 bg-zinc-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-zinc-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-red-600"></div>
                            </label>
                        </div>
                    `;
                    menuSettingsContainer.insertAdjacentHTML('beforeend', settingCard);
                });
            }

            const imageManagerContainer = document.getElementById('bakul-image-manager');
            if (imageManagerContainer) {
                imageManagerContainer.innerHTML = '';
                appState.menus.forEach(menu => {
                    const currentImg = (customImages[menu.id] || '').trim();
                    const isDataUrl = currentImg.startsWith('data:image/');
                    const urlValue = isDataUrl ? '' : currentImg;
                    const previewHtml = getVariantArtworkHtml(menu.id, menu.imageSvg);

                    const imgCard = `
                        <div class="p-3.5 rounded-xl border border-zinc-800 bg-zinc-950 space-y-3">
                            <div class="flex items-center justify-between gap-3">
                                <div class="flex items-center gap-3 min-w-0">
                                    <div class="w-14 h-14 rounded-xl overflow-hidden border border-amber-500/40 bg-zinc-900 shrink-0 flex items-center justify-center">
                                        ${previewHtml}
                                    </div>
                                    <div class="min-w-0">
                                        <p class="text-xs font-extrabold text-zinc-100 truncate">${menu.icon} ${menu.name}</p>
                                        <p class="text-[10px] font-semibold mt-0.5 ${currentImg ? 'text-emerald-400' : 'text-zinc-400'}">
                                            ${currentImg ? (isDataUrl ? '✓ Foto terunggah & aktif di pemesan' : '✓ URL foto aktif di pemesan') : 'Ilustrasi toples bawaan'}
                                        </p>
                                    </div>
                                </div>
                                ${currentImg ? `
                                    <button type="button" onclick="resetSingleCustomImage('${menu.id}')" class="px-2.5 py-1 rounded-lg bg-zinc-800 hover:bg-red-950 text-zinc-300 hover:text-red-300 border border-zinc-700 text-[10px] font-bold transition cursor-pointer shrink-0">
                                        Bawaan
                                    </button>
                                ` : ''}
                            </div>

                            <div class="flex items-center gap-2">
                                <label class="flex-1 py-2 px-3 rounded-lg bg-amber-400 hover:bg-amber-300 text-zinc-950 text-[11px] font-extrabold flex items-center justify-center gap-1.5 cursor-pointer transition">
                                    <i data-lucide="upload" class="w-3.5 h-3.5"></i>
                                    <span>Unggah Foto Produk</span>
                                    <input type="file" accept="image/*" class="sr-only" onchange="handleManualImageUpload('${menu.id}', event)">
                                </label>
                            </div>

                            <div class="flex items-center gap-1.5">
                                <input type="url" id="manual-img-url-${menu.id}" value="${escapeAttr(urlValue)}" placeholder="Tempel URL gambar (https://...)"
                                    class="flex-1 px-2.5 py-1.5 bg-zinc-900 border border-zinc-700 text-zinc-100 placeholder-zinc-500 rounded-lg text-[11px] focus:ring-2 focus:ring-amber-400 focus:border-amber-400 outline-none transition">
                                <button type="button" onclick="applyManualImageUrl('${menu.id}')" class="px-2.5 py-1.5 bg-red-700 hover:bg-red-600 text-amber-300 border border-amber-400/40 rounded-lg text-[11px] font-extrabold transition cursor-pointer shrink-0">
                                    Simpan URL
                                </button>
                            </div>
                        </div>
                    `;
                    imageManagerContainer.insertAdjacentHTML('beforeend', imgCard);
                });
            }

            const prodSummaryContainer = document.getElementById('bakul-production-summary');
            const totalsByMenu = { cumi: 0, tongkol: 0, daging: 0, ayam: 0 };
            let grandTotalRevenue = 0;
            let grandShippingTotal = 0;
            let pickupCount = 0;
            let deliveryCount = 0;

            let briCount = 0;
            let briTotal = 0;
            let cashCount = 0;
            let cashTotal = 0;
            let paidTotal = 0;
            let unpaidTotal = 0;
            let paidCount = 0;
            let unpaidCount = 0;

            appState.orders.forEach(order => {
                grandTotalRevenue += order.totalPrice;
                grandShippingTotal += Number(order.shippingCost) || 0;
                if (order.deliveryMethod === 'Diantar') {
                    deliveryCount += 1;
                } else {
                    pickupCount += 1;
                }
                if (order.paymentMethod === 'Cash') {
                    cashCount += 1;
                    cashTotal += order.totalPrice;
                } else {
                    briCount += 1;
                    briTotal += order.totalPrice;
                }
                if (order.isPaid) {
                    paidCount += 1;
                    paidTotal += order.totalPrice;
                } else {
                    unpaidCount += 1;
                    unpaidTotal += order.totalPrice;
                }
                order.items.forEach(item => {
                    if (totalsByMenu[item.id] !== undefined) {
                        totalsByMenu[item.id] += item.qty;
                    }
                });
            });

            const revEl = document.getElementById('bakul-total-revenue');
            if (revEl) revEl.textContent = formatRupiah(grandTotalRevenue);

            const delRatioEl = document.getElementById('bakul-delivery-ratio');
            if (delRatioEl) {
                delRatioEl.textContent = `${pickupCount} Ambil • ${deliveryCount} Antar (Ongkir ${formatRupiah(grandShippingTotal)})`;
            }

            const paidRatioEl = document.getElementById('bakul-paid-ratio');
            if (paidRatioEl) paidRatioEl.textContent = `${paidCount} Lunas • ${unpaidCount} Belum Lunas`;

            const paymentSummaryContainer = document.getElementById('bakul-payment-summary');
            if (paymentSummaryContainer) {
                paymentSummaryContainer.innerHTML = `
                    <div class="p-3.5 rounded-xl border border-amber-500/30 bg-gradient-to-br from-red-950/35 to-zinc-950 flex flex-col justify-between gap-1.5">
                        <div class="flex items-center justify-between">
                            <span class="text-xs font-extrabold text-amber-300 flex items-center gap-1.5">
                                <i data-lucide="landmark" class="w-4 h-4 text-amber-400"></i>
                                Transfer Bank BRI
                            </span>
                            <span class="text-[11px] font-bold px-2 py-0.5 rounded-md bg-red-950 text-amber-300 border border-amber-500/30">${briCount} Pemesan</span>
                        </div>
                        <div class="text-lg font-extrabold text-zinc-100 mt-1">${formatRupiah(briTotal)}</div>
                        <div class="text-[11px] text-zinc-400">Rek. 024201135198500</div>
                    </div>

                    <div class="p-3.5 rounded-xl border border-emerald-500/30 bg-gradient-to-br from-emerald-950/30 to-zinc-950 flex flex-col justify-between gap-1.5">
                        <div class="flex items-center justify-between">
                            <span class="text-xs font-extrabold text-emerald-300 flex items-center gap-1.5">
                                <i data-lucide="banknote" class="w-4 h-4 text-emerald-400"></i>
                                Tunai / Cash
                            </span>
                            <span class="text-[11px] font-bold px-2 py-0.5 rounded-md bg-emerald-950 text-emerald-300 border border-emerald-600/40">${cashCount} Pemesan</span>
                        </div>
                        <div class="text-lg font-extrabold text-zinc-100 mt-1">${formatRupiah(cashTotal)}</div>
                        <div class="text-[11px] text-zinc-400">Pembayaran langsung / saat antar</div>
                    </div>

                    <div class="p-3.5 rounded-xl border border-zinc-800 bg-zinc-950 flex flex-col justify-between gap-1.5">
                        <div class="flex items-center justify-between">
                            <span class="text-xs font-extrabold text-zinc-200 flex items-center gap-1.5">
                                <i data-lucide="check-circle-2" class="w-4 h-4 text-emerald-400"></i>
                                Status Pelunasan
                            </span>
                            <span class="text-[11px] font-bold text-emerald-400">${paidCount}/${appState.orders.length} Lunas</span>
                        </div>
                        <div class="flex items-baseline justify-between text-xs mt-1">
                            <span class="text-emerald-400 font-bold">Sudah Lunas:</span>
                            <span class="font-extrabold text-emerald-300">${formatRupiah(paidTotal)}</span>
                        </div>
                        <div class="flex items-baseline justify-between text-xs">
                            <span class="text-amber-400 font-bold">Belum Lunas:</span>
                            <span class="font-extrabold text-amber-300">${formatRupiah(unpaidTotal)}</span>
                        </div>
                    </div>
                `;
            }

            if (prodSummaryContainer) {
                prodSummaryContainer.innerHTML = '';
                appState.menus.forEach(menu => {
                    const count = totalsByMenu[menu.id] || 0;
                    const summaryCard = `
                        <div class="p-3.5 rounded-xl border border-zinc-800 bg-zinc-950 flex flex-col justify-between">
                            <div class="flex items-center justify-between">
                                <span class="text-lg">${menu.icon}</span>
                                <span class="text-[10px] font-bold px-2 py-0.5 rounded-md ${menu.isOpenPO ? 'bg-emerald-950 text-emerald-400 border border-emerald-700/40' : 'bg-zinc-800 text-zinc-400'}">
                                    ${menu.isOpenPO ? 'PO Buka' : 'PO Tutup'}
                                </span>
                            </div>
                            <div class="mt-2">
                                <p class="text-xs font-bold text-zinc-300 line-clamp-1">${menu.name.replace('Sambal Bajak ', '')}</p>
                                <div class="flex items-baseline gap-1 mt-0.5">
                                    <span class="text-2xl font-extrabold text-amber-400">${count}</span>
                                    <span class="text-xs font-semibold text-zinc-400">Botol</span>
                                </div>
                            </div>
                        </div>
                    `;
                    prodSummaryContainer.insertAdjacentHTML('beforeend', summaryCard);
                });
            }

            const tbody = document.getElementById('bakul-orders-table-body');
            const emptyState = document.getElementById('bakul-empty-orders');
            if (tbody) {
                tbody.innerHTML = '';
                if (appState.orders.length === 0) {
                    if (emptyState) emptyState.classList.remove('hidden');
                } else {
                    if (emptyState) emptyState.classList.add('hidden');
                    appState.orders.forEach((order, index) => {
                        const itemsBadges = order.items.map(i =>
                            `<span class="inline-block bg-zinc-950 border border-amber-500/30 text-zinc-200 text-xs font-semibold px-2 py-0.5 rounded-md mr-1 mb-1">
                                ${i.name.replace('Sambal Bajak ', '')}: <strong class="text-amber-400">${i.qty}</strong>
                            </span>`
                        ).join('');

                        const isDelivery = order.deliveryMethod === 'Diantar';
                        const mapsLink = (order.gpsLat !== null && order.gpsLng !== null)
                            ? `https://www.google.com/maps?q=${order.gpsLat},${order.gpsLng}`
                            : '';

                        const deliveryHTML = isDelivery
                            ? `<div class="space-y-1">
                                <span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[11px] font-extrabold bg-amber-500/15 text-amber-300 border border-amber-500/30">
                                    <i data-lucide="bike" class="w-3 h-3"></i> Diantar (${Number(order.distanceKm).toFixed(1)} km)
                                </span>
                                <div class="text-[11px] font-bold text-zinc-200">Ongkir: ${formatRupiah(order.shippingCost)}</div>
                                ${order.deliveryAddress ? `<div class="text-[11px] text-zinc-400 line-clamp-2 max-w-[200px]">📍 ${order.deliveryAddress}</div>` : ''}
                                ${mapsLink ? `<a href="${mapsLink}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-1 text-[10px] font-bold text-emerald-400 hover:underline"><i data-lucide="map-pin" class="w-3 h-3"></i> Buka Peta GPS</a>` : ''}
                               </div>`
                            : `<span class="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-bold bg-emerald-950/80 text-emerald-300 border border-emerald-700/40">
                                <i data-lucide="store" class="w-3 h-3"></i> Diambil di Tempat
                               </div>`;

                        const paymentBadge = order.paymentMethod !== 'Cash'
                            ? `<span class="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-bold bg-red-950 text-amber-300 border border-amber-500/30"><i data-lucide="landmark" class="w-3 h-3"></i> ${order.paymentMethod}</span>`
                            : `<span class="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-bold bg-emerald-950 text-emerald-300 border border-emerald-700/40"><i data-lucide="banknote" class="w-3 h-3"></i> Cash</span>`;

                        const rowHTML = `
                            <tr class="hover:bg-zinc-800/50 transition ${order.isPaid ? 'bg-emerald-950/15' : ''}">
                                <td class="py-3.5 px-4 font-bold text-zinc-400 text-xs">${index + 1}</td>
                                <td class="py-3.5 px-4">
                                    <div class="font-extrabold text-zinc-100">${order.customerName}</div>
                                    <div class="text-xs text-zinc-400 flex items-center gap-1 mt-0.5">
                                        <i data-lucide="phone" class="w-3 h-3 text-emerald-400"></i>
                                        <a href="https://wa.me/${formatWaNumber(order.customerPhone)}" target="_blank" class="hover:underline text-emerald-400 font-medium">${order.customerPhone}</a>
                                    </div>
                                    <div class="text-[10px] text-zinc-500 mt-0.5">${order.timestamp}</div>
                                </td>
                                <td class="py-3.5 px-4">${deliveryHTML}</td>
                                <td class="py-3.5 px-4 max-w-xs">${itemsBadges}</td>
                                <td class="py-3.5 px-4 text-center">
                                    <span class="inline-flex items-center justify-center w-7 h-7 rounded-full bg-red-950 text-amber-300 border border-amber-500/30 font-extrabold text-xs">
                                        ${order.totalQty}
                                    </span>
                                </td>
                                <td class="py-3.5 px-4">
                                    <div class="flex flex-col items-start gap-1">
                                        ${paymentBadge}
                                        <button onclick="toggleOrderPaid('${order.docId}')" class="text-[10px] font-bold px-2 py-0.5 rounded border cursor-pointer transition ${order.isPaid ? 'bg-emerald-600 text-white border-emerald-500' : 'bg-zinc-950 text-zinc-400 border-zinc-700 hover:border-emerald-500'}">
                                            ${order.isPaid ? '✓ Lunas' : 'Tandai Lunas'}
                                        </button>
                                    </div>
                                </td>
                                <td class="py-3.5 px-4 text-right font-extrabold text-amber-400">
                                    ${formatRupiah(order.totalPrice)}
                                </td>
                                <td class="py-3.5 px-4 text-center">
                                    <button onclick="deleteSingleOrder('${order.docId}')" title="Hapus Pesanan" class="p-2 text-zinc-500 hover:text-red-400 hover:bg-red-950/60 rounded-lg transition cursor-pointer">
                                        <i data-lucide="trash-2" class="w-4 h-4"></i>
                                    </button>
                                </td>
                            </tr>
                        `;
                        tbody.insertAdjacentHTML('beforeend', rowHTML);
                    });
                }
            }

            if (window.lucide) lucide.createIcons();
        }

        async function toggleStoreStatus(checkedValue) {
            const checkbox = document.getElementById('toggle-store-status');
            appState.isStoreOpen = typeof checkedValue === 'boolean' ? checkedValue : checkbox.checked;
            renderActiveView();
            const synced = await saveStoreSettingsToCloud();
            if (synced) {
                showToast(
                    appState.isStoreOpen
                        ? 'Toko DIBUKA! Halaman Pesan Sambal otomatis terbuka di semua HP.'
                        : 'Toko DITUTUP! Halaman Pesan Sambal otomatis terkunci di semua HP.',
                    appState.isStoreOpen ? 'success' : 'info'
                );
            }
        }

        async function toggleMenuPO(menuId, checkedValue) {
            const menu = appState.menus.find(m => m.id === menuId);
            if (menu) {
                menu.isOpenPO = typeof checkedValue === 'boolean' ? checkedValue : !menu.isOpenPO;
                renderActiveView();
                const synced = await saveStoreSettingsToCloud();
                if (synced) {
                    showToast(
                        `${menu.name} otomatis ${menu.isOpenPO ? 'DIBUKA' : 'DITUTUP'} di halaman Pesan Sambal.`,
                        'info'
                    );
                }
            }
        }

        async function toggleOrderPaid(docId) {
            if (!isBakulAuthenticated) return;
            const order = appState.orders.find(o => o.docId === docId);
            if (order) {
                order.isPaid = !order.isPaid;
                try {
                    const local = getLocalOrders().map(o => String(o.id) === String(docId) ? { ...o, isPaid: order.isPaid } : o);
                    localStorage.setItem('uyik_local_orders', JSON.stringify(local));
                } catch (_) {}
                lastOrdersJson = '';
                renderActiveView();
            }
            if (!hasConfiguredServer()) return;
            pendingWrites++;
            try {
                const r = await gasPost({ action: 'togglePaid', password: bakulPassword, id: docId });
                if (!r.ok) throw new Error(r.error || 'gagal');
            } catch (e) {
                console.error("Gagal update status lunas:", e);
                showToast('Gagal mengubah status pembayaran di server.', 'error');
            } finally {
                pendingWrites--;
                lastOrdersJson = '';
                refreshOrders();
            }
        }

        async function deleteSingleOrder(docId) {
            if (!isBakulAuthenticated) return;
            try {
                const local = getLocalOrders().filter(o => String(o.id) !== String(docId));
                localStorage.setItem('uyik_local_orders', JSON.stringify(local));
            } catch (_) {}
            appState.orders = appState.orders.filter(o => String(o.docId) !== String(docId));
            lastOrdersJson = '';
            renderActiveView();

            if (!hasConfiguredServer()) {
                showToast('Pesanan berhasil dihapus.', 'info');
                return;
            }
            pendingWrites++;
            try {
                const r = await gasPost({ action: 'delete', password: bakulPassword, id: docId });
                if (!r.ok) throw new Error(r.error || 'gagal');
                showToast('Pesanan berhasil dihapus.', 'info');
            } catch (e) {
                console.error("Gagal menghapus pesanan:", e);
                showToast('Gagal menghapus pesanan di server.', 'error');
            } finally {
                pendingWrites--;
                lastOrdersJson = '';
                refreshOrders();
            }
        }

        function openResetModal() {
            if (appState.orders.length === 0) {
                showToast('Tidak ada data pesanan untuk dihapus.', 'info');
                return;
            }
            document.getElementById('reset-modal').classList.remove('hidden');
        }

        function closeResetModal() {
            document.getElementById('reset-modal').classList.add('hidden');
        }

        async function confirmResetOrders() {
            if (!isBakulAuthenticated) return;
            pendingWrites++;
            try {
                localStorage.removeItem('uyik_local_orders');
                knownOrderIds = new Set();
                if (hasConfiguredServer()) {
                    const r = await gasPost({ action: 'reset', password: bakulPassword });
                    if (!r.ok) throw new Error(r.error || 'gagal');
                }
                closeResetModal();
                showToast('Semua daftar pemesan telah dibersihkan.', 'success');
            } catch (e) {
                console.error("Gagal mereset data:", e);
                showToast('Gagal menghapus semua data.', 'error');
            } finally {
                pendingWrites--;
                lastOrdersJson = '';
                refreshOrders();
            }
        }

        function formatWaNumber(phone) {
            let cleaned = phone.replace(/\D/g, '');
            if (cleaned.startsWith('0')) {
                cleaned = '62' + cleaned.substring(1);
            }
            return cleaned;
        }

        function exportOrdersToWhatsApp() {
            if (appState.orders.length === 0) {
                showToast('Belum ada pesanan untuk disalin.', 'error');
                return;
            }

            let text = `*REKAP PO RUMAH SAMBAL BAJAK*\n`;
            text += `================================\n\n`;

            appState.orders.forEach((o, idx) => {
                const itemsStr = o.items.map(i => `${i.name.replace('Sambal Bajak ', '')} (${i.qty})`).join(', ');
                const shipInfo = o.deliveryMethod === 'Diantar'
                    ? `Diantar ${Number(o.distanceKm).toFixed(1)} km (Ongkir ${formatRupiah(o.shippingCost)})`
                    : 'Diambil di Tempat';
                text += `${idx + 1}. *${o.customerName}* (${o.customerPhone})\n`;
                text += `   Pengiriman: ${shipInfo}\n`;
                if (o.deliveryMethod === 'Diantar' && o.deliveryAddress) {
                    text += `   Alamat: ${o.deliveryAddress}\n`;
                }
                if (o.deliveryMethod === 'Diantar' && o.gpsLat !== null && o.gpsLng !== null) {
                    text += `   GPS: https://www.google.com/maps?q=${o.gpsLat},${o.gpsLng}\n`;
                }
                text += `   Pesanan: ${itemsStr}\n`;
                text += `   Total: ${o.totalQty} Botol - ${formatRupiah(o.totalPrice)} [${o.paymentMethod}${o.isPaid ? ' - LUNAS' : ''}]\n\n`;
            });

            const totals = { cumi: 0, tongkol: 0, daging: 0, ayam: 0 };
            let grandTotal = 0;
            let grandOngkir = 0;
            let briTotal = 0;
            let cashTotal = 0;
            appState.orders.forEach(o => {
                grandTotal += o.totalPrice;
                grandOngkir += Number(o.shippingCost) || 0;
                if (o.paymentMethod === 'Cash') {
                    cashTotal += o.totalPrice;
                } else {
                    briTotal += o.totalPrice;
                }
                o.items.forEach(i => {
                    if (totals[i.id] !== undefined) totals[i.id] += i.qty;
                });
            });

            text += `================================\n`;
            text += `*TOTAL PRODUKSI DAPUR:*\n`;
            text += `• Sambal Cumi: ${totals.cumi} botol\n`;
            text += `• Sambal Tongkol: ${totals.tongkol} botol\n`;
            text += `• Sambal Daging: ${totals.daging} botol\n`;
            text += `• Sambal Ayam: ${totals.ayam} botol\n\n`;
            text += `*LAPORAN PEMBAYARAN & ONGKIR:*\n`;
            text += `• Total Ongkos Kirim: ${formatRupiah(grandOngkir)}\n`;
            text += `• Transfer Bank BRI: ${formatRupiah(briTotal)}\n`;
            text += `• Tunai / Cash: ${formatRupiah(cashTotal)}\n`;
            text += `*Total Omzet: ${formatRupiah(grandTotal)}*`;

            copyTextToClipboard(
                text,
                'Rekap pesanan berhasil disalin! Siap ditempel ke WhatsApp.',
                'Gagal menyalin teks.'
            );
        }

        async function sendRekapToEmail() {
            if (!isBakulAuthenticated) return;
            if (appState.orders.length === 0) {
                showToast('Belum ada pesanan untuk dikirim.', 'error');
                return;
            }
            showToast('Mengirim rekap ke email...', 'info');
            try {
                const r = await gasPost({ action: 'rekap', password: bakulPassword });
                if (!r.ok) throw new Error(r.error || 'gagal');
                showToast('Rekap terkirim ke email uyiksupangat@gmail.com', 'success');
            } catch (e) {
                console.error('Kirim rekap gagal:', e);
                showToast('Gagal kirim rekap ke email.', 'error');
            }
        }

        function openHtmlPreviewModal() {
            const modal = document.getElementById('html-source-modal');
            const textarea = document.getElementById('html-source-textarea');
            if (textarea) {
                textarea.value = '<!DOCTYPE html>\n' + document.documentElement.outerHTML;
            }
            if (modal) {
                modal.classList.remove('hidden');
                if (window.lucide) lucide.createIcons();
            }
        }

        function closeHtmlPreviewModal() {
            const modal = document.getElementById('html-source-modal');
            if (modal) modal.classList.add('hidden');
        }

        function copyHtmlSourceCode() {
            const textarea = document.getElementById('html-source-textarea');
            const code = textarea ? textarea.value : ('<!DOCTYPE html>\n' + document.documentElement.outerHTML);
            copyTextToClipboard(
                code,
                'Kode HTML lengkap berhasil disalin ke clipboard!',
                'Gagal menyalin kode HTML.'
            );
        }

        function showToast(message, type = 'info') {
            const container = document.getElementById('toast-container');
            const toast = document.createElement('div');
            
            let bgClass = 'bg-stone-800 text-white border-stone-700';
            let iconName = 'info';

            if (type === 'success') {
                bgClass = 'bg-emerald-600 text-white border-emerald-500';
                iconName = 'check-circle';
            } else if (type === 'error') {
                bgClass = 'bg-red-600 text-white border-red-500';
                iconName = 'alert-circle';
            }

            toast.className = `${bgClass} border px-4 py-3 rounded-xl shadow-lg flex items-center gap-2.5 text-xs font-bold fade-in pointer-events-auto`;
            toast.innerHTML = `
                <i data-lucide="${iconName}" class="w-4 h-4 shrink-0"></i>
                <span>${message}</span>
            `;

            container.appendChild(toast);
            if (window.lucide) lucide.createIcons();

            setTimeout(() => {
                toast.style.opacity = '0';
                toast.style.transform = 'translateY(-10px)';
                toast.style.transition = 'all 0.3s ease';
                setTimeout(() => toast.remove(), 300);
            }, 3000);
        }

        window.switchTab = switchTab;
        window.openBakulLoginModal = openBakulLoginModal;
        window.closeBakulLoginModal = closeBakulLoginModal;
        window.togglePasswordVisibility = togglePasswordVisibility;
        window.verifyBakulPassword = verifyBakulPassword;
        window.forceSyncPortal = forceSyncPortal;
        window.logoutBakul = logoutBakul;
        window.updateCartQty = updateCartQty;
        window.toggleDeliveryMethod = toggleDeliveryMethod;
        window.detectCustomerGPS = detectCustomerGPS;
        window.handleManualDistanceInput = handleManualDistanceInput;
        window.toggleTransferPreview = toggleTransferPreview;
        window.copyAccountNumber = copyAccountNumber;
        window.copyShareableOrderLink = copyShareableOrderLink;
        window.submitOrder = submitOrder;
        window.closeSuccessModal = closeSuccessModal;
        window.toggleStoreStatus = toggleStoreStatus;
        window.toggleMenuPO = toggleMenuPO;
        window.handleManualImageUpload = handleManualImageUpload;
        window.applyManualImageUrl = applyManualImageUrl;
        window.resetSingleCustomImage = resetSingleCustomImage;
        window.resetAllCustomImages = resetAllCustomImages;
        window.toggleOrderPaid = toggleOrderPaid;
        window.deleteSingleOrder = deleteSingleOrder;
        window.openResetModal = openResetModal;
        window.closeResetModal = closeResetModal;
        window.confirmResetOrders = confirmResetOrders;
        window.exportOrdersToWhatsApp = exportOrdersToWhatsApp;
        window.sendRekapToEmail = sendRekapToEmail;
        window.openHtmlPreviewModal = openHtmlPreviewModal;
        window.closeHtmlPreviewModal = closeHtmlPreviewModal;
        window.copyHtmlSourceCode = copyHtmlSourceCode;

        window.addEventListener('DOMContentLoaded', () => {
            renderBrandLogos();
            renderBannerJars();
            renderCustomerView();
            if (window.lucide) lucide.createIcons();
            initCloudSync();
        });
    </script>
</body>
</html>
