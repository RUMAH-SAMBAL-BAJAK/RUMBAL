/**
 * Code.gs - Backend Rumah Sambal Bajak
 *
 * Fitur utama:
 * - Sinkronisasi status buka/tutup toko, status buka/tutup PO tiap varian, dan foto produk kustom.
 * - Penerimaan & penyimpanan pesanan Pre-Order (PO) lengkap dengan GPS, jarak (km), dan ongkir (Rp 2.000/km).
 * - Manajemen status lunas, penghapusan/reset pesanan, serta pengiriman rekap ke email.
 *
 * Petunjuk deploy:
 * 1. Tempelkan seluruh kode ini ke Code.gs di Google Apps Script.
 * 2. Klik Deploy > New deployment > Web app (atau Manage deployments > Edit > New version).
 * 3. Execute as: Me | Who has access: Anyone.
 * 4. Salin Web App URL dan masukkan ke APPS_SCRIPT_URL pada file HTML.
 */

const BAKUL_PASSWORD = 'Wengga67';
const REKAP_EMAIL_TO = 'uyiksupangat@gmail.com';
const SHIPPING_RATE_PER_KM = 2000;
const TIMEZONE = 'Asia/Makassar';

// Opsional: isi ID Google Sheet jika ingin memakai Spreadsheet tertentu.
// Biarkan kosong ('') agar otomatis membuat/menggunakan Spreadsheet tersimpan.
const FIXED_SPREADSHEET_ID = '';

const MENU_CATALOG = {
  cumi:    { id: 'cumi',    name: 'Sambal Bajak Baby Cumi',    price: 43000 },
  tongkol: { id: 'tongkol', name: 'Sambal Bajak Ikan Tongkol', price: 35000 },
  daging:  { id: 'daging',  name: 'Sambal Bajak Daging Sapi',  price: 51000 },
  ayam:    { id: 'ayam',    name: 'Sambal Bajak Daging Ayam',  price: 35000 }
};

const SHEET_CONFIG_NAME = 'Config';
const SHEET_ORDERS_NAME = 'Orders';

/**
 * Mengembalikan respons JSON terstandar untuk Web App Google Apps Script.
 */
function jsonOut_(obj) {
  return ContentService
    .createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}

/**
 * Mengambil atau membuat Google Spreadsheet penyimpanan data Rumah Sambal Bajak.
 */
function getSpreadsheet_() {
  try {
    if (FIXED_SPREADSHEET_ID && String(FIXED_SPREADSHEET_ID).trim() !== '') {
      return SpreadsheetApp.openById(String(FIXED_SPREADSHEET_ID).trim());
    }
  } catch (e) {
    throw new Error('FIXED_SPREADSHEET_ID tidak valid atau tidak dapat diakses: ' + e.message);
  }

  const props = PropertiesService.getScriptProperties();
  const savedId = props.getProperty('RSB_SPREADSHEET_ID') || props.getProperty('UYIK_SPREADSHEET_ID');

  if (savedId) {
    try {
      const ss = SpreadsheetApp.openById(savedId);
      props.setProperty('RSB_SPREADSHEET_ID', savedId);
      return ss;
    } catch (e) {
      props.deleteProperty('RSB_SPREADSHEET_ID');
      props.deleteProperty('UYIK_SPREADSHEET_ID');
    }
  }

  try {
    const active = SpreadsheetApp.getActiveSpreadsheet();
    if (active) {
      props.setProperty('RSB_SPREADSHEET_ID', active.getId());
      return active;
    }
  } catch (e) {
    // Abaikan jika skrip berjalan secara standalone tanpa spreadsheet aktif
  }

  const created = SpreadsheetApp.create('DB Rumah Sambal Bajak');
  props.setProperty('RSB_SPREADSHEET_ID', created.getId());
  return created;
}

/**
 * Mengambil atau menginisialisasi sheet Config.
 */
function getConfigSheet_() {
  const ss = getSpreadsheet_();
  let sheet = ss.getSheetByName(SHEET_CONFIG_NAME);
  if (!sheet) {
    sheet = ss.insertSheet(SHEET_CONFIG_NAME);
  }

  const defaultConfig = {
    isStoreOpen: true,
    menuStatus: { cumi: true, tongkol: true, daging: true, ayam: true },
    customImages: { cumi: '', tongkol: '', daging: '', ayam: '' },
    updatedAt: Date.now()
  };

  if (sheet.getLastRow() < 2 || !sheet.getRange('B2').getValue()) {
    sheet.getRange('A1:B1').setValues([['key', 'value']]);
    sheet.getRange('A2:B2').setValues([['config_json', JSON.stringify(defaultConfig)]]);
  }

  return sheet;
}

/**
 * Mengambil atau menginisialisasi sheet Orders dengan header lengkap.
 */
function getOrdersSheet_() {
  const ss = getSpreadsheet_();
  let sheet = ss.getSheetByName(SHEET_ORDERS_NAME);
  const headers = [
    'id',
    'timestamp',
    'createdAtMs',
    'customerName',
    'customerPhone',
    'deliveryMethod',
    'distanceKm',
    'shippingCost',
    'subtotalFood',
    'gpsLat',
    'gpsLng',
    'deliveryAddress',
    'paymentMethod',
    'itemsJson',
    'totalQty',
    'totalPrice',
    'isPaid'
  ];

  if (!sheet) {
    sheet = ss.insertSheet(SHEET_ORDERS_NAME);
  }

  if (sheet.getLastRow() === 0) {
    sheet.getRange(1, 1, 1, headers.length).setValues([headers]);
    sheet.setFrozenRows(1);
  }

  return sheet;
}

/**
 * Membaca customImages dari baris 3-6 agar tidak melebihi batas 50.000 karakter per sel.
 */
function readImagesFromSheet_(sheet) {
  const imgs = { cumi: '', tongkol: '', daging: '', ayam: '' };
  try {
    if (sheet.getLastRow() >= 6) {
      const rows = sheet.getRange('A3:B6').getValues();
      rows.forEach(r => {
        const k = String(r[0] || '');
        if (k.indexOf('img_') === 0) {
          const id = k.replace('img_', '');
          if (imgs[id] !== undefined) {
            imgs[id] = String(r[1] || '');
          }
        }
      });
    }
  } catch (e) {
    // Abaikan jika baris gambar belum tersedia
  }
  return imgs;
}

/**
 * Menulis customImages ke baris 3-6 sheet Config.
 */
function writeImagesToSheet_(sheet, imagesObj) {
  const ids = ['cumi', 'tongkol', 'daging', 'ayam'];
  const rows = ids.map(id => {
    const val = imagesObj && typeof imagesObj[id] === 'string' ? imagesObj[id].trim() : '';
    const isSafeVal = !val || val.length <= 49000;
    return ['img_' + id, isSafeVal ? val : ''];
  });
  sheet.getRange('A3:B6').setValues(rows);
}

function readConfig_() {
  const fallback = {
    isStoreOpen: true,
    menuStatus: { cumi: true, tongkol: true, daging: true, ayam: true },
    customImages: { cumi: '', tongkol: '', daging: '', ayam: '' },
    updatedAt: Date.now()
  };

  try {
    const sheet = getConfigSheet_();
    const raw = sheet.getRange('B2').getValue();
    const parsed = raw ? (typeof raw === 'string' ? JSON.parse(raw) : raw) : {};
    const ms = (parsed && parsed.menuStatus) || {};
    const sheetImgs = readImagesFromSheet_(sheet);
    const parsedImgs = (parsed && parsed.customImages) || {};

    return {
      isStoreOpen: parsed ? parsed.isStoreOpen !== false : true,
      menuStatus: {
        cumi: typeof ms.cumi === 'boolean' ? ms.cumi : true,
        tongkol: typeof ms.tongkol === 'boolean' ? ms.tongkol : true,
        daging: typeof ms.daging === 'boolean' ? ms.daging : true,
        ayam: typeof ms.ayam === 'boolean' ? ms.ayam : true
      },
      customImages: {
        cumi: sheetImgs.cumi || (typeof parsedImgs.cumi === 'string' ? parsedImgs.cumi : ''),
        tongkol: sheetImgs.tongkol || (typeof parsedImgs.tongkol === 'string' ? parsedImgs.tongkol : ''),
        daging: sheetImgs.daging || (typeof parsedImgs.daging === 'string' ? parsedImgs.daging : ''),
        ayam: sheetImgs.ayam || (typeof parsedImgs.ayam === 'string' ? parsedImgs.ayam : '')
      },
      updatedAt: Number(parsed && parsed.updatedAt) || Date.now()
    };
  } catch (e) {
    return fallback;
  }
}

/**
 * Menyimpan perubahan konfigurasi toko, status PO menu, dan foto produk kustom.
 */
function writeConfig_(cfg) {
  const sheet = getConfigSheet_();
  const current = readConfig_();
  const ms = (cfg && cfg.menuStatus && typeof cfg.menuStatus === 'object') ? cfg.menuStatus : {};
  const incomingImgs = (cfg && cfg.customImages && typeof cfg.customImages === 'object') ? cfg.customImages : null;

  const nextImages = {
    cumi: incomingImgs && typeof incomingImgs.cumi === 'string' ? incomingImgs.cumi.trim() : current.customImages.cumi,
    tongkol: incomingImgs && typeof incomingImgs.tongkol === 'string' ? incomingImgs.tongkol.trim() : current.customImages.tongkol,
    daging: incomingImgs && typeof incomingImgs.daging === 'string' ? incomingImgs.daging.trim() : current.customImages.daging,
    ayam: incomingImgs && typeof incomingImgs.ayam === 'string' ? incomingImgs.ayam.trim() : current.customImages.ayam
  };

  const baseConfig = {
    isStoreOpen: cfg && typeof cfg.isStoreOpen === 'boolean' ? cfg.isStoreOpen : current.isStoreOpen,
    menuStatus: {
      cumi: typeof ms.cumi === 'boolean' ? ms.cumi : current.menuStatus.cumi,
      tongkol: typeof ms.tongkol === 'boolean' ? ms.tongkol : current.menuStatus.tongkol,
      daging: typeof ms.daging === 'boolean' ? ms.daging : current.menuStatus.daging,
      ayam: typeof ms.ayam === 'boolean' ? ms.ayam : current.menuStatus.ayam
    },
    updatedAt: Date.now()
  };

  sheet.getRange('A1:B1').setValues([['key', 'value']]);
  sheet.getRange('A2:B2').setValues([['config_json', JSON.stringify(baseConfig)]]);
  writeImagesToSheet_(sheet, nextImages);

  return {
    isStoreOpen: baseConfig.isStoreOpen,
    menuStatus: baseConfig.menuStatus,
    customImages: nextImages,
    updatedAt: baseConfig.updatedAt
  };
}

/**
 * Memformat angka menjadi format Rupiah Indonesia.
 */
function formatRupiah_(num) {
  const n = Number(num) || 0;
  return 'Rp ' + Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
}

/**
 * Membaca seluruh pesanan dari sheet Orders, diurutkan dari yang terbaru.
 */
function readOrders_() {
  const sheet = getOrdersSheet_();
  const lastRow = sheet.getLastRow();
  if (lastRow <= 1) return [];

  const rows = sheet.getRange(2, 1, lastRow - 1, 17).getValues();
  const orders = rows.map(r => {
    let items = [];
    try {
      items = r[13] ? JSON.parse(String(r[13])) : [];
      if (!Array.isArray(items)) items = [];
    } catch (e) {
      items = [];
    }

    const deliveryMethod = r[5] === 'Diantar' ? 'Diantar' : 'Diambil di Tempat';
    const distanceKm = deliveryMethod === 'Diantar' ? Math.max(0, Number(r[6]) || 0) : 0;
    const shippingCost = deliveryMethod === 'Diantar'
      ? (r[7] !== '' && r[7] !== null ? Math.max(0, Number(r[7]) || 0) : Math.ceil(distanceKm) * SHIPPING_RATE_PER_KM)
      : 0;
    const subtotalFood = r[8] !== '' && r[8] !== null
      ? Number(r[8]) || 0
      : items.reduce((sum, it) => sum + (Number(it.subtotal) || 0), 0);
    const totalPrice = r[15] !== '' && r[15] !== null && Number(r[15]) > 0
      ? Number(r[15])
      : subtotalFood + shippingCost;

    const lat = r[9] !== '' && r[9] !== null && !isNaN(Number(r[9])) ? Number(r[9]) : null;
    const lng = r[10] !== '' && r[10] !== null && !isNaN(Number(r[10])) ? Number(r[10]) : null;

    return {
      id: String(r[0] || ''),
      timestamp: String(r[1] || ''),
      createdAtMs: Number(r[2]) || 0,
      customerName: String(r[3] || 'Tanpa Nama'),
      customerPhone: String(r[4] || '-'),
      deliveryMethod,
      distanceKm,
      shippingCost,
      subtotalFood,
      gpsLat: lat,
      gpsLng: lng,
      deliveryAddress: String(r[11] || ''),
      paymentMethod: String(r[12] || 'Transfer BRI'),
      items,
      totalQty: Number(r[14]) || 0,
      totalPrice,
      isPaid: r[16] === true || String(r[16]).toLowerCase() === 'true'
    };
  }).filter(o => o.id);

  orders.sort((a, b) => (b.createdAtMs || 0) - (a.createdAtMs || 0));
  return orders;
}

/**
 * Memvalidasi dan menyimpan pesanan baru ke sheet Orders.
 */
function createOrder_(rawOrder) {
  const cfg = readConfig_();
  if (!cfg.isStoreOpen) {
    return { ok: false, message: 'Maaf, Rumah Sambal Bajak sedang tutup.' };
  }

  const src = rawOrder || {};
  const customerName = String(src.customerName || '').trim();
  const customerPhone = String(src.customerPhone || '').trim();
  if (!customerName || !customerPhone) {
    return { ok: false, message: 'Nama dan nomor telepon wajib diisi.' };
  }

  const rawItems = Array.isArray(src.items) ? src.items : [];
  const mergedQty = {};
  rawItems.forEach(it => {
    const id = String((it && it.id) || '').trim();
    const qty = parseInt(it && it.qty, 10);
    if (MENU_CATALOG[id] && !isNaN(qty) && qty > 0) {
      mergedQty[id] = Math.min(99, (mergedQty[id] || 0) + qty);
    }
  });

  const items = [];
  let totalQty = 0;
  let subtotalFood = 0;

  Object.keys(mergedQty).forEach(id => {
    const qty = mergedQty[id];
    const cat = MENU_CATALOG[id];
    const open = Boolean(cfg.menuStatus && cfg.menuStatus[id]);

    if (cat && open && qty > 0) {
      const sub = cat.price * qty;
      items.push({
        id: cat.id,
        name: cat.name,
        price: cat.price,
        qty: qty,
        subtotal: sub
      });
      totalQty += qty;
      subtotalFood += sub;
    }
  });

  if (totalQty <= 0 || items.length === 0) {
    return { ok: false, message: 'Pilih minimal 1 botol sambal yang sedang buka PO.' };
  }

  const deliveryMethod = src.deliveryMethod === 'Diantar' ? 'Diantar' : 'Diambil di Tempat';
  const rawDistance = Number(src.distanceKm);
  const distanceKm = deliveryMethod === 'Diantar'
    ? (isNaN(rawDistance) || rawDistance < 0 ? 0 : Math.min(200, rawDistance))
    : 0;
  const shippingCost = deliveryMethod === 'Diantar' ? Math.ceil(distanceKm) * SHIPPING_RATE_PER_KM : 0;

  const hasLat = deliveryMethod === 'Diantar' && src.gpsLat !== null && src.gpsLat !== undefined && src.gpsLat !== '' && !isNaN(Number(src.gpsLat));
  const hasLng = deliveryMethod === 'Diantar' && src.gpsLng !== null && src.gpsLng !== undefined && src.gpsLng !== '' && !isNaN(Number(src.gpsLng));
  const latVal = hasLat ? Number(src.gpsLat) : '';
  const lngVal = hasLng ? Number(src.gpsLng) : '';
  const deliveryAddress = deliveryMethod === 'Diantar' ? String(src.deliveryAddress || '').trim() : '';

  if (deliveryMethod === 'Diantar' && !deliveryAddress && !hasLat) {
    return { ok: false, message: 'Alamat atau titik GPS pengantaran wajib diisi.' };
  }

  const paymentMethod = src.paymentMethod === 'Cash' ? 'Cash' : 'Transfer BRI';
  const totalPrice = subtotalFood + shippingCost;
  const now = new Date();
  const id = 'ORD-' + String(now.getTime()).slice(-5) + '-' + Math.floor(10 + Math.random() * 89);
  const timestamp = Utilities.formatDate(now, TIMEZONE, 'dd/MM/yyyy HH:mm');

  const order = {
    id,
    timestamp,
    createdAtMs: now.getTime(),
    customerName,
    customerPhone,
    deliveryMethod,
    distanceKm,
    shippingCost,
    subtotalFood,
    gpsLat: hasLat ? latVal : null,
    gpsLng: hasLng ? lngVal : null,
    deliveryAddress,
    paymentMethod,
    items,
    totalQty,
    totalPrice,
    isPaid: false
  };

  const sheet = getOrdersSheet_();
  sheet.appendRow([
    order.id,
    order.timestamp,
    order.createdAtMs,
    order.customerName,
    order.customerPhone,
    order.deliveryMethod,
    order.distanceKm,
    order.shippingCost,
    order.subtotalFood,
    latVal,
    lngVal,
    order.deliveryAddress,
    order.paymentMethod,
    JSON.stringify(order.items),
    order.totalQty,
    order.totalPrice,
    false
  ]);

  return { ok: true, order };
}

/**
 * Mengubah status lunas/belum lunas berdasarkan ID pesanan.
 */
function togglePaidById_(orderId) {
  const sheet = getOrdersSheet_();
  const lastRow = sheet.getLastRow();
  if (lastRow <= 1) return false;

  const ids = sheet.getRange(2, 1, lastRow - 1, 1).getValues();
  for (let i = 0; i < ids.length; i++) {
    if (String(ids[i][0]) === String(orderId)) {
      const cell = sheet.getRange(i + 2, 17);
      const cur = cell.getValue() === true || String(cell.getValue()).toLowerCase() === 'true';
      cell.setValue(!cur);
      return true;
    }
  }
  return false;
}

/**
 * Menghapus satu baris pesanan berdasarkan ID pesanan.
 */
function deleteOrderById_(orderId) {
  const sheet = getOrdersSheet_();
  const lastRow = sheet.getLastRow();
  if (lastRow <= 1) return false;

  const ids = sheet.getRange(2, 1, lastRow - 1, 1).getValues();
  for (let i = 0; i < ids.length; i++) {
    if (String(ids[i][0]) === String(orderId)) {
      sheet.deleteRow(i + 2);
      return true;
    }
  }
  return false;
}

/**
 * Menghapus seluruh data pesanan pada sheet Orders.
 */
function resetOrders_() {
  const sheet = getOrdersSheet_();
  const lastRow = sheet.getLastRow();
  if (lastRow > 1) {
    sheet.deleteRows(2, lastRow - 1);
  }
}

/**
 * Mengirimkan rekap pesanan PO Rumah Sambal Bajak ke email tujuan.
 */
function emailRekap_() {
  const orders = readOrders_();
  const totals = { cumi: 0, tongkol: 0, daging: 0, ayam: 0 };
  let revenue = 0;
  let ongkir = 0;
  let bri = 0;
  let cash = 0;

  const lines = orders.map((o, i) => {
    revenue += o.totalPrice;
    ongkir += o.shippingCost;
    if (o.paymentMethod === 'Cash') cash += o.totalPrice;
    else bri += o.totalPrice;

    o.items.forEach(it => {
      if (totals[it.id] !== undefined) totals[it.id] += Number(it.qty) || 0;
    });

    const itemsStr = o.items.map(it => `${it.name.replace(/^sambal bajak\s+/i, '')} x${it.qty}`).join(', ');
    const shipStr = o.deliveryMethod === 'Diantar'
      ? `Diantar (${o.distanceKm.toFixed(1)} km, Ongkir ${formatRupiah_(o.shippingCost)})`
      : 'Diambil di Tempat';
    const gpsStr = (o.gpsLat !== null && o.gpsLng !== null)
      ? `https://www.google.com/maps?q=${o.gpsLat},${o.gpsLng}`
      : '-';

    return [
      `${i + 1}. [${o.id}] ${o.customerName} (${o.customerPhone}) - ${o.timestamp}`,
      `   Pengiriman : ${shipStr}`,
      o.deliveryAddress ? `   Alamat     : ${o.deliveryAddress}` : null,
      o.deliveryMethod === 'Diantar' ? `   GPS        : ${gpsStr}` : null,
      `   Pesanan    : ${itemsStr} (${o.totalQty} botol)`,
      `   Pembayaran : ${o.paymentMethod} | ${o.isPaid ? 'LUNAS' : 'BELUM LUNAS'} | Total: ${formatRupiah_(o.totalPrice)}`
    ].filter(Boolean).join('\n');
  });

  MailApp.sendEmail({
    to: REKAP_EMAIL_TO,
    subject: `Rekap PO Rumah Sambal Bajak (${orders.length} Pesanan) - ${formatRupiah_(revenue)}`,
    body: [
      'REKAP PESANAN PRE-ORDER - RUMAH SAMBAL BAJAK',
      '============================================================',
      '',
      'RINGKASAN PRODUKSI DAPUR:',
      `- Sambal Bajak Baby Cumi    : ${totals.cumi} botol`,
      `- Sambal Bajak Ikan Tongkol : ${totals.tongkol} botol`,
      `- Sambal Bajak Daging Sapi  : ${totals.daging} botol`,
      `- Sambal Bajak Daging Ayam  : ${totals.ayam} botol`,
      '',
      'RINGKASAN PEMBAYARAN & ONGKIR:',
      `- Total Ongkos Kirim     : ${formatRupiah_(ongkir)}`,
      `- Transfer Bank BRI      : ${formatRupiah_(bri)}`,
      `- Tunai / Cash           : ${formatRupiah_(cash)}`,
      `- TOTAL OMZET PO         : ${formatRupiah_(revenue)}`,
      '',
      '============================================================',
      'DAFTAR PEMESAN MASUK:',
      '',
      lines.length > 0 ? lines.join('\n\n') : 'Belum ada pesanan masuk.'
    ].join('\n')
  });
}

/**
 * Memeriksa kredensial password Portal Bakul.
 */
function checkAuth_(pwd) {
  if (typeof pwd !== 'string' || !pwd) return false;
  return pwd === BAKUL_PASSWORD;
}

function dispatch_(action, body) {
  const data = body || {};

  if (action === 'config') {
    return { ok: true, config: readConfig_() };
  }

  if (action === 'order') {
    let orderObj = data.order || data;
    if (typeof orderObj === 'string') {
      try {
        orderObj = JSON.parse(orderObj);
      } catch (e) {
        orderObj = {};
      }
    }
    return createOrder_(orderObj);
  }

  const protectedActions = ['orders', 'setConfig', 'togglePaid', 'delete', 'reset', 'rekap'];
  if (protectedActions.indexOf(action) !== -1 && !checkAuth_(data.password)) {
    return { ok: false, error: 'auth', message: 'Password Portal Bakul salah.' };
  }

  if (action === 'orders') {
    return { ok: true, orders: readOrders_() };
  }
  if (action === 'setConfig') {
    let menuStatus = data.menuStatus;
    if (typeof menuStatus === 'string') {
      try {
        menuStatus = JSON.parse(menuStatus);
      } catch (e) {
        menuStatus = {};
      }
    }
    let customImages = data.customImages;
    if (typeof customImages === 'string') {
      try {
        customImages = JSON.parse(customImages);
      } catch (e) {
        customImages = null;
      }
    }
    const isStoreOpen = typeof data.isStoreOpen === 'boolean'
      ? data.isStoreOpen
      : (data.isStoreOpen !== undefined ? String(data.isStoreOpen).toLowerCase() === 'true' : undefined);
    return { ok: true, config: writeConfig_({ isStoreOpen, menuStatus, customImages }) };
  }
  if (action === 'togglePaid') {
    const ok = togglePaidById_(data.id);
    return { ok, message: ok ? 'Status pembayaran diperbarui.' : 'Pesanan tidak ditemukan.' };
  }
  if (action === 'delete') {
    const ok = deleteOrderById_(data.id);
    return { ok, message: ok ? 'Pesanan dihapus.' : 'Pesanan tidak ditemukan.' };
  }
  if (action === 'reset') {
    resetOrders_();
    return { ok: true, message: 'Semua pesanan dihapus.' };
  }
  if (action === 'rekap') {
    emailRekap_();
    return { ok: true, message: 'Rekap terkirim ke ' + REKAP_EMAIL_TO };
  }

  return { ok: false, error: 'unknown_action', message: 'Aksi tidak dikenal: ' + action };
}

/**
 * Handler HTTP GET Web App.
 */
function doGet(e) {
  try {
    const params = (e && e.parameter) || {};
    const action = String(params.action || 'config');
    return jsonOut_(dispatch_(action, params));
  } catch (err) {
    return jsonOut_({
      ok: false,
      error: 'server_error',
      message: err && err.message ? err.message : String(err)
    });
  }
}

/**
 * Handler HTTP POST Web App dengan ScriptLock agar penulisan data aman dari bentrok.
 */
function doPost(e) {
  const lock = LockService.getScriptLock();
  const locked = lock.tryLock(10000);
  try {
    let data = {};
    if (e && e.postData && typeof e.postData.contents === 'string' && e.postData.contents.trim() !== '') {
      data = JSON.parse(e.postData.contents.trim());
    } else if (e && e.parameter) {
      data = e.parameter;
    }
    const action = String(data.action || '');
    return jsonOut_(dispatch_(action, data));
  } catch (err) {
    return jsonOut_({
      ok: false,
      error: 'server_error',
      message: err && err.message ? err.message : String(err)
    });
  } finally {
    if (locked) lock.releaseLock();
  }
}
