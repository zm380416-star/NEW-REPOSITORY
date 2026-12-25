/* VanaVeda Ayurvedic Hair Oil — Pure Static Storefront (Vanilla ES Module) */

const ADMIN_BOOTSTRAP_EMAIL = 'zm380416@gmail.com';
const LOCAL_SETTINGS_KEY = 'vanaveda_store_settings_v1';
const LOCAL_ORDERS_FULL_KEY = 'vanaveda_orders_full_v1';
const LOCAL_RECENT_KEY = 'vanaveda_recent_orders';

const VALIDATION_RULES = {
  CUSTOMER_NAME_MIN: 2,
  CUSTOMER_NAME_MAX: 100,
  MOBILE_REGEX: /^[6-9][0-9]{9}$/,
  HOUSE_FLAT_MIN: 1,
  HOUSE_FLAT_MAX: 120,
  STREET_AREA_MIN: 2,
  STREET_AREA_MAX: 180,
  CITY_MIN: 2,
  CITY_MAX: 80,
  STATE_MIN: 2,
  STATE_MAX: 80,
  PIN_CODE_REGEX: /^[1-9][0-9]{5}$/,
  LANDMARK_MAX: 160,
  MIN_QUANTITY: 1,
  MAX_QUANTITY: 20,
  UTR_MIN: 6,
  UTR_MAX: 60,
  SCREENSHOT_MAX_CHARS: 360000,
  SETTINGS_IMAGE_MAX_CHARS: 420000,
};

const DEFAULT_PRODUCT_IMAGES = {
  hero: './assets/hero_vanaveda_bottle.jpg',
  closeup: './assets/product_bottle_closeup.jpg',
  ritual: './assets/ayurvedic_ritual_flatlay.jpg',
  about: './assets/about_botanical_craft.jpg',
};

const DEFAULT_STORE_SETTINGS = {
  brandName: 'VanaVeda',
  productName: 'Ayurvedic Hair Oil',
  price: 600,
  currency: 'INR',
  currencySymbol: '₹',
  netQuantity: '[Editable in Admin — e.g., 100 ml]',
  shortTagline: 'Nourish your scalp and care for your hair with VanaVeda Ayurvedic Hair Oil.',
  productDescription:
    'VanaVeda Ayurvedic Hair Oil is thoughtfully crafted for a calm, consistent hair-care routine. Designed to nourish the scalp and condition dry or weak-looking hair, it blends into regular oiling practices with a balanced, pleasant feel.',
  ingredients:
    '[Editable in Admin Dashboard: Enter your verified botanical and carrier oil ingredients here.]',
  usageInstructions:
    'Part your hair gently and apply a measured amount of VanaVeda Ayurvedic Hair Oil onto your scalp. Massage slowly with your fingertips in circular motions, then smooth along the hair lengths. Leave on for 1–2 hours or overnight before washing with a mild cleanser.',
  manufacturerDetails:
    '[Editable in Admin Dashboard: Enter Manufacturer Name, Address, License Number, and Batch Info here.]',
  productImageUrl: DEFAULT_PRODUCT_IMAGES.hero,
  upiId: 'zala.17@superyes',
  upiMerchantName: 'VanaVeda',
  upiQrImageUrl: './assets/upi_qr.png',
  businessAddress: '[Editable in Admin Dashboard: Enter your business address]',
  supportEmail: '[Editable in Admin Dashboard: Enter your support email]',
  supportPhone: '+91 97140 79656',
  whatsappNumber: '919714079656',
  aboutContent:
    'VanaVeda is built around an unhurried, nature-inspired approach to daily hair care. Rather than making exaggerated promises, we focus on clear formulation transparency, simple oiling habits, and dependable customer care.\n\n[Editable in Admin Dashboard: Customize your brand story and sourcing philosophy here.]',
  privacyPolicy:
    '[Editable in Admin Dashboard]\n\nVanaVeda collects only the contact, shipping, and UPI transaction reference details required to verify payment and deliver your order. We do not sell customer data, and we never request UPI PINs, OTPs, or banking passwords.',
  termsConditions:
    '[Editable in Admin Dashboard]\n\nAll orders placed on VanaVeda are listed in INR (₹). Orders enter "Pending Verification" once your UPI reference is submitted and are confirmed after payment verification by our team. For external hair and scalp care use only.',
  shippingPolicy:
    '[Editable in Admin Dashboard]\n\nVerified orders are packed and dispatched within your configured handling window. Please ensure your 10-digit mobile number and 6-digit PIN code are entered accurately during checkout.',
  returnPolicy:
    '[Editable in Admin Dashboard]\n\nIf an item arrives damaged or incorrect, reach out to customer support with your Order ID and package photos. Approved refunds for verified UPI payments are issued back to the original payment method.',
};

const INDIAN_STATES = [
  'Andhra Pradesh',
  'Arunachal Pradesh',
  'Assam',
  'Bihar',
  'Chhattisgarh',
  'Delhi',
  'Goa',
  'Gujarat',
  'Haryana',
  'Himachal Pradesh',
  'Jammu and Kashmir',
  'Jharkhand',
  'Karnataka',
  'Kerala',
  'Ladakh',
  'Madhya Pradesh',
  'Maharashtra',
  'Manipur',
  'Meghalaya',
  'Mizoram',
  'Nagaland',
  'Odisha',
  'Puducherry',
  'Punjab',
  'Rajasthan',
  'Sikkim',
  'Tamil Nadu',
  'Telangana',
  'Tripura',
  'Uttar Pradesh',
  'Uttarakhand',
  'West Bengal',
];

const PAYMENT_STATUS_OPTIONS = ['Unpaid', 'Pending Verification', 'Verified', 'Rejected'];
const ORDER_STATUS_OPTIONS = [
  'New Order',
  'Payment Pending',
  'Payment Verified',
  'Processing',
  'Shipped',
  'Delivered',
  'Cancelled',
];

const ROUTE_TO_HASH = {
  home: '#/',
  product: '#/product',
  checkout: '#/checkout',
  payment: '#/payment',
  confirmation: '#/confirmation',
  about: '#/about',
  contact: '#/contact',
  privacy: '#/privacy-policy',
  terms: '#/terms',
  shipping: '#/shipping-policy',
  returns: '#/return-policy',
  admin: '#/admin',
};

const OperationType = {
  CREATE: 'create',
  UPDATE: 'update',
  DELETE: 'delete',
  LIST: 'list',
  GET: 'get',
  WRITE: 'write',
};

/* ============================================================================
 * Firebase Dynamic Loader (Works in Hostinger static & Vite builds cleanly)
 * ============================================================================ */
const fb = {
  ready: false,
  mode: 'local', // 'firebase' | 'local'
  app: null,
  db: null,
  auth: null,
  googleProvider: null,
  fs: null,
  authMod: null,
};

function handleFirestoreError(error, operationType, path) {
  const user = fb.auth?.currentUser;
  const errInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: user?.uid || null,
      email: user?.email || null,
      emailVerified: user?.emailVerified ?? null,
      isAnonymous: user?.isAnonymous ?? null,
      tenantId: user?.tenantId || null,
      providerInfo:
        user?.providerData?.map((p) => ({ providerId: p.providerId, email: p.email })) || [],
    },
    operationType,
    path,
  };
  console.error('Firestore Error: ', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

async function testConnection() {
  if (!fb.ready || !fb.db || !fb.fs) return;
  try {
    await fb.fs.getDocFromServer(fb.fs.doc(fb.db, 'test', 'connection'));
  } catch (error) {
    if (error instanceof Error && error.message.includes('the client is offline')) {
      console.error('Please check your Firebase configuration.');
    }
  }
}

async function initFirebaseBackend() {
  try {
    const res = await fetch('./firebase-applet-config.json', { cache: 'no-store' });
    if (!res.ok) throw new Error('Firebase config file not found');
    const cfg = await res.json();
    if (!cfg || !cfg.apiKey || !cfg.projectId) {
      throw new Error('Incomplete Firebase config');
    }

    const [appMod, authMod, fsMod] = await Promise.all([
      import(/* @vite-ignore */ 'https://www.gstatic.com/firebasejs/11.4.0/firebase-app.js'),
      import(/* @vite-ignore */ 'https://www.gstatic.com/firebasejs/11.4.0/firebase-auth.js'),
      import(/* @vite-ignore */ 'https://www.gstatic.com/firebasejs/11.4.0/firebase-firestore.js'),
    ]);

    const app = appMod.initializeApp(cfg);
    const db = cfg.firestoreDatabaseId
      ? fsMod.getFirestore(app, cfg.firestoreDatabaseId)
      : fsMod.getFirestore(app);
    const auth = authMod.getAuth(app);
    const googleProvider = new authMod.GoogleAuthProvider();
    googleProvider.setCustomParameters({ prompt: 'select_account' });

    fb.ready = true;
    fb.mode = 'firebase';
    fb.app = app;
    fb.db = db;
    fb.auth = auth;
    fb.googleProvider = googleProvider;
    fb.fs = fsMod;
    fb.authMod = authMod;

    testConnection();

    authMod.onAuthStateChanged(auth, async (firebaseUser) => {
      state.user = firebaseUser;
      state.authReady = true;
      await verifyAdminUser();
      if (state.route === 'admin') {
        render();
      }
    });
  } catch {
    fb.ready = false;
    fb.mode = 'local';
    state.authReady = true;
  }
}

/* ============================================================================
 * App State
 * ============================================================================ */
const state = {
  route: 'home',
  mobileMenuOpen: false,
  settings: { ...DEFAULT_STORE_SETTINGS },
  quantity: 1,
  openFaq: 0,
  productGalleryIndex: 0,
  productDetailTab: 'ingredients',
  heroImgError: false,
  bottleImgError: false,

  checkout: {
    values: {
      customerName: '',
      mobileNumber: '',
      houseFlat: '',
      streetArea: '',
      city: '',
      state: '',
      pinCode: '',
      landmark: '',
    },
    errors: {},
    submitting: false,
    submitError: '',
  },

  activeOrder: null,
  payment: {
    copiedUpi: false,
    copiedWaMsg: false,
    paymentDoneClicked: false,
    utrNumber: '',
    screenshotDataUrl: '',
    screenshotName: '',
    uploadError: '',
    formError: '',
    submitting: false,
    submittedSuccess: false,
  },

  confirmation: {
    activeOrderId: null,
    lookupInput: '',
    receipt: null,
    loading: false,
    notFound: false,
    unsub: null,
  },

  user: null,
  authReady: false,
  admin: {
    isAdminVerified: false,
    checkingRole: false,
    authError: '',
    activeTab: 'orders',
    orders: [],
    ordersLoading: false,
    ordersError: '',
    searchTerm: '',
    statusFilter: 'ALL',
    selectedOrder: null,
    editPaymentStatus: 'Pending Verification',
    editOrderStatus: 'Payment Pending',
    editAdminNotes: '',
    savingOrder: false,
    screenshotModalUrl: null,
    draftSettings: { ...DEFAULT_STORE_SETTINGS },
    savingSettings: false,
    settingsMessage: '',
    settingsError: '',
  },
};

/* ============================================================================
 * Utilities & Escaping
 * ============================================================================ */
function escapeHtml(val) {
  return String(val ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function safeImageSrc(url, fallback) {
  const s = String(url || '').trim();
  if (!s) return fallback || '';
  if (
    s.startsWith('./') ||
    s.startsWith('/') ||
    s.startsWith('https://') ||
    s.startsWith('http://') ||
    s.startsWith('data:image/')
  ) {
    return s;
  }
  return fallback || '';
}

function normalizeLegacySettings(raw) {
  const merged = { ...DEFAULT_STORE_SETTINGS, ...(raw || {}) };
  if (
    !merged.productImageUrl ||
    merged.productImageUrl.includes('/src/assets/images/hero_vanaveda_bottle')
  ) {
    merged.productImageUrl = DEFAULT_STORE_SETTINGS.productImageUrl;
  }
  if (
    !merged.upiQrImageUrl ||
    merged.upiQrImageUrl === '/assets/aistudio/WhatsApp_Image_2026-12-16_at_20.36.51_d982bc60.jpeg' ||
    merged.upiQrImageUrl === '/assets/aistudio/image_eaa9d586.png'
  ) {
    merged.upiQrImageUrl = DEFAULT_STORE_SETTINGS.upiQrImageUrl;
  }
  return merged;
}

function generateOrderId() {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let suffix = '';
  const bytes = new Uint8Array(6);
  crypto.getRandomValues(bytes);
  for (let i = 0; i < bytes.length; i += 1) {
    suffix += chars[bytes[i] % chars.length];
  }
  return `VV-${y}${m}${d}-${suffix}`;
}

function generateOrderSecret() {
  const chars = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
  const bytes = new Uint8Array(24);
  crypto.getRandomValues(bytes);
  let out = '';
  for (let i = 0; i < bytes.length; i += 1) {
    out += chars[bytes[i] % chars.length];
  }
  return out;
}

function normalizeWhatsAppDigits(raw) {
  const digits = String(raw || '919714079656').replace(/\D/g, '');
  if (digits.length === 10) return `91${digits}`;
  return digits || '919714079656';
}

function buildWhatsAppOrderMessage(settings, order, utrNumber) {
  const fullAddress = [
    order.houseFlat,
    order.streetArea,
    order.landmark ? `Near ${order.landmark}` : '',
    order.city,
    order.state,
    `PIN: ${order.pinCode}`,
  ]
    .filter(Boolean)
    .join(', ');

  return [
    `*${settings.brandName} — Order & Payment Verification*`,
    '',
    `*Order ID:* ${order.orderId}`,
    `*Product:* ${order.productName}`,
    `*Quantity:* ${order.quantity} ${order.quantity === 1 ? 'bottle' : 'bottles'}`,
    `*Total Paid:* ${settings.currencySymbol}${order.totalAmount}`,
    `*Paid To UPI ID:* ${settings.upiId || 'zala.17@superyes'}`,
    `*UPI Transaction ID / UTR:* ${String(utrNumber || '').trim()}`,
    `*Payment Status:* Pending Verification`,
    '',
    `*Customer Details:*`,
    `Name: ${order.customerName}`,
    `Mobile: ${order.mobileNumber}`,
    '',
    `*Delivery Address:*`,
    fullAddress,
    '',
    'Please verify my payment and confirm my order.',
  ].join('\n');
}

function buildWhatsAppOrderUrl(settings, order, utrNumber) {
  const targetPhone = normalizeWhatsAppDigits(settings.whatsappNumber);
  const message = buildWhatsAppOrderMessage(settings, order, utrNumber);
  return `https://wa.me/${targetPhone}?text=${encodeURIComponent(message)}`;
}

/* ============================================================================
 * LocalStorage Helpers & Fallback Store
 * ============================================================================ */
function getLocalOrderSessions() {
  try {
    const raw = localStorage.getItem(LOCAL_RECENT_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveLocalOrderSession(session) {
  try {
    const existing = getLocalOrderSessions().filter((o) => o.orderId !== session.orderId);
    const updated = [session, ...existing].slice(0, 15);
    localStorage.setItem(LOCAL_RECENT_KEY, JSON.stringify(updated));
  } catch {
    // Ignore storage quota errors
  }
}

function getLocalOrderById(orderId) {
  return getLocalOrderSessions().find((o) => o.orderId === orderId);
}

function getLocalFullOrdersMap() {
  try {
    const raw = localStorage.getItem(LOCAL_ORDERS_FULL_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

function saveLocalFullOrdersMap(map) {
  try {
    localStorage.setItem(LOCAL_ORDERS_FULL_KEY, JSON.stringify(map));
  } catch {
    // Ignore
  }
}

/* ============================================================================
 * Data Service (Firestore Primary + Graceful LocalStorage Fallback)
 * ============================================================================ */
async function fetchStoreSettings() {
  try {
    const localRaw = localStorage.getItem(LOCAL_SETTINGS_KEY);
    if (!fb.ready) {
      return localRaw ? normalizeLegacySettings(JSON.parse(localRaw)) : { ...DEFAULT_STORE_SETTINGS };
    }
    const snap = await fb.fs.getDoc(fb.fs.doc(fb.db, 'settings', 'store'));
    if (!snap.exists()) {
      return localRaw ? normalizeLegacySettings(JSON.parse(localRaw)) : { ...DEFAULT_STORE_SETTINGS };
    }
    return normalizeLegacySettings(snap.data());
  } catch (error) {
    if (error instanceof Error && error.message.toLowerCase().includes('permission')) {
      handleFirestoreError(error, OperationType.GET, 'settings/store');
    }
    return { ...DEFAULT_STORE_SETTINGS };
  }
}

async function saveStoreSettings(settings) {
  const payload = {
    brandName: settings.brandName.trim().slice(0, 80) || 'VanaVeda',
    productName: settings.productName.trim().slice(0, 120) || 'Ayurvedic Hair Oil',
    price: Math.max(1, Math.min(100000, Math.round(Number(settings.price) || 600))),
    currency: 'INR',
    currencySymbol: '₹',
    netQuantity: settings.netQuantity.trim().slice(0, 60),
    shortTagline: settings.shortTagline.trim().slice(0, 240),
    productDescription: settings.productDescription.trim().slice(0, 2500),
    ingredients: settings.ingredients.trim().slice(0, 2500),
    usageInstructions: settings.usageInstructions.trim().slice(0, 2500),
    manufacturerDetails: settings.manufacturerDetails.trim().slice(0, 1000),
    productImageUrl: settings.productImageUrl.slice(0, 500000),
    upiId: settings.upiId.trim().slice(0, 120),
    upiMerchantName: settings.upiMerchantName.trim().slice(0, 120) || 'VanaVeda',
    upiQrImageUrl: settings.upiQrImageUrl.slice(0, 500000),
    businessAddress: settings.businessAddress.trim().slice(0, 500),
    supportEmail: settings.supportEmail.trim().slice(0, 160),
    supportPhone: settings.supportPhone.trim().slice(0, 40),
    whatsappNumber: settings.whatsappNumber.replace(/\D/g, '').slice(0, 20) || '919714079656',
    aboutContent: settings.aboutContent.trim().slice(0, 5000),
    privacyPolicy: settings.privacyPolicy.trim().slice(0, 8000),
    termsConditions: settings.termsConditions.trim().slice(0, 8000),
    shippingPolicy: settings.shippingPolicy.trim().slice(0, 8000),
    returnPolicy: settings.returnPolicy.trim().slice(0, 8000),
    updatedAt: fb.ready ? fb.fs.serverTimestamp() : new Date().toISOString(),
  };

  try {
    localStorage.setItem(LOCAL_SETTINGS_KEY, JSON.stringify({ ...payload, updatedAt: new Date().toISOString() }));
  } catch {
    // Ignore local storage limits
  }

  if (!fb.ready) return;

  try {
    await fb.fs.setDoc(fb.fs.doc(fb.db, 'settings', 'store'), payload);
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, 'settings/store');
  }
}

async function createCustomerOrder(input) {
  const orderId = generateOrderId();
  const orderSecret = generateOrderSecret();
  const totalAmount = input.unitPrice * input.quantity;
  const nowIso = new Date().toISOString();

  const session = {
    orderId,
    orderSecret,
    customerName: input.customerName.trim(),
    mobileNumber: input.mobileNumber.trim(),
    houseFlat: input.houseFlat.trim(),
    streetArea: input.streetArea.trim(),
    city: input.city.trim(),
    state: input.state.trim(),
    pinCode: input.pinCode.trim(),
    landmark: input.landmark.trim(),
    productName: input.productName.trim(),
    unitPrice: input.unitPrice,
    quantity: input.quantity,
    totalAmount,
  };

  if (fb.ready) {
    const orderDoc = {
      ...session,
      utrNumber: '',
      paymentScreenshot: '',
      paymentStatus: 'Unpaid',
      orderStatus: 'New Order',
      adminNotes: '',
      createdAt: fb.fs.serverTimestamp(),
      updatedAt: fb.fs.serverTimestamp(),
    };
    const receiptDoc = {
      orderId,
      productName: session.productName,
      unitPrice: session.unitPrice,
      quantity: session.quantity,
      totalAmount: session.totalAmount,
      paymentStatus: 'Unpaid',
      orderStatus: 'New Order',
      utrLast4: '',
      createdAt: fb.fs.serverTimestamp(),
      updatedAt: fb.fs.serverTimestamp(),
    };

    const batch = fb.fs.writeBatch(fb.db);
    batch.set(fb.fs.doc(fb.db, 'orders', orderId), orderDoc);
    batch.set(fb.fs.doc(fb.db, 'order_receipts', orderId), receiptDoc);

    try {
      await batch.commit();
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, `orders/${orderId}`);
    }
  } else {
    const map = getLocalFullOrdersMap();
    map[orderId] = {
      ...session,
      utrNumber: '',
      paymentScreenshot: '',
      paymentStatus: 'Unpaid',
      orderStatus: 'New Order',
      adminNotes: '',
      createdAt: nowIso,
      updatedAt: nowIso,
    };
    saveLocalFullOrdersMap(map);
  }

  saveLocalOrderSession(session);
  return session;
}

async function submitOrderPaymentDetails(input) {
  const cleanUtr = input.utrNumber.trim();
  const utrLast4 = cleanUtr.slice(-4);

  if (fb.ready) {
    const batch = fb.fs.writeBatch(fb.db);
    batch.update(fb.fs.doc(fb.db, 'orders', input.orderId), {
      orderSecret: input.orderSecret,
      utrNumber: cleanUtr,
      paymentScreenshot: input.paymentScreenshot,
      paymentStatus: 'Pending Verification',
      orderStatus: 'Payment Pending',
      updatedAt: fb.fs.serverTimestamp(),
    });
    batch.update(fb.fs.doc(fb.db, 'order_receipts', input.orderId), {
      paymentStatus: 'Pending Verification',
      orderStatus: 'Payment Pending',
      utrLast4,
      updatedAt: fb.fs.serverTimestamp(),
    });

    try {
      await batch.commit();
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, `orders/${input.orderId}`);
    }
  } else {
    const map = getLocalFullOrdersMap();
    if (map[input.orderId]) {
      map[input.orderId] = {
        ...map[input.orderId],
        utrNumber: cleanUtr,
        paymentScreenshot: input.paymentScreenshot,
        paymentStatus: 'Pending Verification',
        orderStatus: 'Payment Pending',
        updatedAt: new Date().toISOString(),
      };
      saveLocalFullOrdersMap(map);
    }
  }

  const existing = getLocalOrderById(input.orderId);
  if (existing) {
    saveLocalOrderSession({
      ...existing,
      utrNumber: cleanUtr,
      paymentStatus: 'Pending Verification',
      orderStatus: 'Payment Pending',
    });
  }
}

async function fetchAdminOrders() {
  if (!fb.ready) {
    const map = getLocalFullOrdersMap();
    return Object.values(map).sort((a, b) => String(b.createdAt).localeCompare(String(a.createdAt)));
  }
  try {
    const q = fb.fs.query(
      fb.fs.collection(fb.db, 'orders'),
      fb.fs.orderBy('createdAt', 'desc'),
      fb.fs.limit(200)
    );
    const snap = await fb.fs.getDocs(q);
    return snap.docs.map((d) => d.data());
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, 'orders');
  }
}

async function adminUpdateOrderStatus(input) {
  if (!fb.ready) {
    const map = getLocalFullOrdersMap();
    if (map[input.orderId]) {
      map[input.orderId] = {
        ...map[input.orderId],
        paymentStatus: input.paymentStatus,
        orderStatus: input.orderStatus,
        adminNotes: input.adminNotes.trim().slice(0, 500),
        updatedAt: new Date().toISOString(),
      };
      saveLocalFullOrdersMap(map);
    }
    return;
  }

  const batch = fb.fs.writeBatch(fb.db);
  batch.update(fb.fs.doc(fb.db, 'orders', input.orderId), {
    paymentStatus: input.paymentStatus,
    orderStatus: input.orderStatus,
    adminNotes: input.adminNotes.trim().slice(0, 500),
    updatedAt: fb.fs.serverTimestamp(),
  });
  batch.update(fb.fs.doc(fb.db, 'order_receipts', input.orderId), {
    paymentStatus: input.paymentStatus,
    orderStatus: input.orderStatus,
    updatedAt: fb.fs.serverTimestamp(),
  });

  try {
    await batch.commit();
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, `orders/${input.orderId}`);
  }
}

async function compressImageFile(file, maxDimension = 1000, maxChars = 360000) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Could not read the selected image file.'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error('The selected file is not a valid image.'));
      img.onload = () => {
        const canvas = document.createElement('canvas');
        let { width, height } = img;
        if (width > maxDimension || height > maxDimension) {
          if (width > height) {
            height = Math.round((height * maxDimension) / width);
            width = maxDimension;
          } else {
            width = Math.round((width * maxDimension) / height);
            height = maxDimension;
          }
        }
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          reject(new Error('Canvas context unavailable.'));
          return;
        }
        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(0, 0, width, height);
        ctx.drawImage(img, 0, 0, width, height);

        let quality = 0.85;
        let dataUrl = canvas.toDataURL('image/jpeg', quality);
        while (dataUrl.length > maxChars && quality > 0.35) {
          quality -= 0.1;
          dataUrl = canvas.toDataURL('image/jpeg', quality);
        }
        if (dataUrl.length > maxChars) {
          reject(new Error('Image is too large even after compression. Please choose a smaller file.'));
          return;
        }
        resolve(dataUrl);
      };
      img.src = String(reader.result);
    };
    reader.readAsDataURL(file);
  });
}

function exportOrdersToCsv(orders) {
  const headers = [
    'Order ID',
    'Customer Name',
    'Mobile Number',
    'House/Flat',
    'Street/Area',
    'City',
    'State',
    'PIN Code',
    'Landmark',
    'Product',
    'Unit Price (INR)',
    'Quantity',
    'Total Amount (INR)',
    'UTR Number',
    'Payment Status',
    'Order Status',
    'Admin Notes',
    'Created At',
  ];

  const escapeCsv = (val) => {
    const str = String(val ?? '');
    if (/[",\n\r]/.test(str)) {
      return `"${str.replace(/"/g, '""')}"`;
    }
    return str;
  };

  const formatTimestamp = (ts) => {
    if (!ts) return '';
    if (typeof ts === 'object' && ts !== null && typeof ts.toDate === 'function') {
      return ts.toDate().toISOString();
    }
    return String(ts);
  };

  const rows = orders.map((o) =>
    [
      o.orderId,
      o.customerName,
      o.mobileNumber,
      o.houseFlat,
      o.streetArea,
      o.city,
      o.state,
      o.pinCode,
      o.landmark,
      o.productName,
      o.unitPrice,
      o.quantity,
      o.totalAmount,
      o.utrNumber,
      o.paymentStatus,
      o.orderStatus,
      o.adminNotes,
      formatTimestamp(o.createdAt),
    ]
      .map(escapeCsv)
      .join(',')
  );

  const csvContent = [headers.map(escapeCsv).join(','), ...rows].join('\n');
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.setAttribute('download', `vanaveda-orders-${new Date().toISOString().slice(0, 10)}.csv`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

/* ============================================================================
 * Inline SVG Icons (Zero External Dependencies)
 * ============================================================================ */
function svgIcon(name, size = 18, extraClass = '') {
  const cls = escapeHtml(extraClass);
  const attrs = `width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" class="${cls}"`;
  switch (name) {
    case 'menu':
      return `<svg ${attrs}><line x1="4" y1="6" x2="20" y2="6"/><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="18" x2="20" y2="18"/></svg>`;
    case 'x':
      return `<svg ${attrs}><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>`;
    case 'arrow-left':
      return `<svg ${attrs}><path d="m12 19-7-7 7-7"/><path d="M19 12H5"/></svg>`;
    case 'arrow-right':
      return `<svg ${attrs}><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>`;
    case 'minus':
      return `<svg ${attrs}><path d="M5 12h14"/></svg>`;
    case 'plus':
      return `<svg ${attrs}><path d="M5 12h14"/><path d="M12 5v14"/></svg>`;
    case 'chevron-down':
      return `<svg ${attrs}><path d="m6 9 6 6 6-6"/></svg>`;
    case 'check':
      return `<svg ${attrs}><path d="M20 6 9 17l-5-5"/></svg>`;
    case 'check-circle':
      return `<svg ${attrs}><circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/></svg>`;
    case 'clock':
      return `<svg ${attrs}><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>`;
    case 'x-circle':
      return `<svg ${attrs}><circle cx="12" cy="12" r="10"/><path d="m15 9-6 6"/><path d="m9 9 6 6"/></svg>`;
    case 'alert':
      return `<svg ${attrs}><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>`;
    case 'copy':
      return `<svg ${attrs}><rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg>`;
    case 'external':
      return `<svg ${attrs}><path d="M15 3h6v6"/><path d="M10 14 21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/></svg>`;
    case 'message':
      return `<svg ${attrs}><path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/></svg>`;
    case 'image-plus':
      return `<svg ${attrs}><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h7"/><line x1="16" y1="5" x2="22" y2="5"/><line x1="19" y1="2" x2="19" y2="8"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"/></svg>`;
    case 'qr':
      return `<svg ${attrs}><rect width="5" height="5" x="3" y="3" rx="1"/><rect width="5" height="5" x="16" y="3" rx="1"/><rect width="5" height="5" x="3" y="16" rx="1"/><path d="M21 16h-3a2 2 0 0 0-2 2v3"/><path d="M21 21v.01"/><path d="M12 7v3a2 2 0 0 1-2 2H7"/><path d="M3 12h.01"/><path d="M12 3h.01"/><path d="M12 16v.01"/><path d="M16 12h1"/><path d="M21 12v.01"/><path d="M12 21v-1"/></svg>`;
    case 'lock':
      return `<svg ${attrs}><rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>`;
    case 'shield':
      return `<svg ${attrs}><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/></svg>`;
    case 'shield-alert':
      return `<svg ${attrs}><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="M12 8v4"/><path d="M12 16h.01"/></svg>`;
    case 'leaf':
      return `<svg ${attrs}><path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"/><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/></svg>`;
    case 'droplets':
      return `<svg ${attrs}><path d="M7 16.3c2.2 0 4-1.83 4-4.05 0-1.16-.57-2.26-1.71-3.19S7.29 6.75 7 5.3c-.29 1.45-1.14 2.84-2.29 3.76S3 11.1 3 12.25c0 2.22 1.8 4.05 4 4.05z"/><path d="M12.56 6.6A10.97 10.97 0 0 0 14 3.02c.5 2.5 2 4.9 4 6.5s3 3.5 3 5.5a6.98 6.98 0 0 1-11.91 4.97"/></svg>`;
    case 'sun':
      return `<svg ${attrs}><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>`;
    case 'sparkles':
      return `<svg ${attrs}><path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"/><path d="M20 3v4"/><path d="M22 5h-4"/></svg>`;
    case 'search':
      return `<svg ${attrs}><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>`;
    case 'mail':
      return `<svg ${attrs}><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>`;
    case 'phone':
      return `<svg ${attrs}><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>`;
    case 'map-pin':
      return `<svg ${attrs}><path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"/><circle cx="12" cy="10" r="3"/></svg>`;
    case 'download':
      return `<svg ${attrs}><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>`;
    case 'refresh':
      return `<svg ${attrs}><path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M8 16H3v5"/></svg>`;
    case 'logout':
      return `<svg ${attrs}><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>`;
    default:
      return '';
  }
}

function renderLogo(tone = 'dark') {
  const accentColor = tone === 'light' ? '#D6B76E' : '#B59449';
  const leafColor = tone === 'light' ? '#FAF8F2' : '#1B3B2B';
  return `
    <span class="vv-logo ${tone === 'light' ? 'vv-logo--light' : ''}">
      <svg width="24" height="24" viewBox="0 0 32 32" fill="none" aria-hidden="true">
        <path d="M16 4C16 4 24 8.5 24 16.5C24 22.5 20.4 26.5 16 28C11.6 26.5 8 22.5 8 16.5C8 8.5 16 4 16 4Z" stroke="${accentColor}" stroke-width="1.5"/>
        <path d="M16 7.5V27.5" stroke="${leafColor}" stroke-width="1.4" stroke-linecap="round"/>
        <path d="M16 14C13.8 12.6 12 11.4 10.6 9.8" stroke="${leafColor}" stroke-width="1.2" stroke-linecap="round"/>
        <path d="M16 18.5C18.4 17 20.2 15.6 21.5 13.8" stroke="${leafColor}" stroke-width="1.2" stroke-linecap="round"/>
        <path d="M16 22C13.6 20.6 11.8 19.2 10.4 17.5" stroke="${leafColor}" stroke-width="1.2" stroke-linecap="round"/>
      </svg>
      <span class="vv-logo__text">${escapeHtml(state.settings.brandName || 'VanaVeda')}</span>
    </span>
  `;
}

/* ============================================================================
 * Routing & Navigation
 * ============================================================================ */
function parseRouteFromLocation() {
  const hash = window.location.hash.replace(/^#/, '').split('?')[0];
  const path = hash || window.location.pathname;
  switch (path) {
    case '/product':
      return 'product';
    case '/checkout':
      return 'checkout';
    case '/payment':
      return 'payment';
    case '/confirmation':
      return 'confirmation';
    case '/about':
      return 'about';
    case '/contact':
      return 'contact';
    case '/privacy-policy':
      return 'privacy';
    case '/terms':
      return 'terms';
    case '/shipping-policy':
      return 'shipping';
    case '/return-policy':
      return 'returns';
    case '/admin':
      return 'admin';
    default:
      return 'home';
  }
}

function navigate(nextRoute) {
  state.mobileMenuOpen = false;
  const targetHash = ROUTE_TO_HASH[nextRoute] || '#/';
  if (window.location.hash !== targetHash) {
    window.location.hash = targetHash;
  } else {
    state.route = nextRoute;
    window.scrollTo({ top: 0, behavior: 'auto' });
    render();
  }
}

function startOrderNow(qty) {
  if (typeof qty === 'number') {
    state.quantity = Math.max(
      VALIDATION_RULES.MIN_QUANTITY,
      Math.min(VALIDATION_RULES.MAX_QUANTITY, qty)
    );
  }
  navigate('checkout');
}

/* ============================================================================
 * Header & Footer Rendering
 * ============================================================================ */
const NAV_ITEMS = [
  { route: 'home', label: 'Home' },
  { route: 'product', label: 'Product' },
  { route: 'about', label: 'About' },
  { route: 'contact', label: 'Contact' },
  { route: 'confirmation', label: 'Track Order' },
];

function renderHeader() {
  const el = document.getElementById('site-header');
  if (!el) return;

  if (state.route === 'admin') {
    el.className = 'site-header is-hidden';
    el.innerHTML = '';
    return;
  }

  el.className = 'site-header';
  const navLinks = NAV_ITEMS.map((item) => {
    const active = state.route === item.route ? 'is-active' : '';
    return `<button type="button" data-nav="${item.route}" class="header-nav-link ${active}">${escapeHtml(item.label)}</button>`;
  }).join('');

  const mobileLinks = NAV_ITEMS.map((item) => {
    const active = state.route === item.route ? 'is-active' : '';
    return `<button type="button" data-nav="${item.route}" class="mobile-nav-link ${active}">${escapeHtml(item.label)}</button>`;
  }).join('');

  el.innerHTML = `
    <div class="container header-inner">
      <button type="button" data-nav="home" class="header-brand-btn" aria-label="VanaVeda Home">
        ${renderLogo('dark')}
      </button>

      <nav class="header-nav" aria-label="Main Navigation">
        ${navLinks}
      </nav>

      <div class="header-actions">
        <button type="button" data-action="order-now" class="header-cta">Order Now</button>
        <button
          type="button"
          data-action="toggle-menu"
          class="mobile-menu-btn"
          aria-label="${state.mobileMenuOpen ? 'Close menu' : 'Open menu'}"
          aria-expanded="${state.mobileMenuOpen ? 'true' : 'false'}"
        >
          ${svgIcon(state.mobileMenuOpen ? 'x' : 'menu', 20)}
        </button>
      </div>
    </div>

    <div class="mobile-drawer ${state.mobileMenuOpen ? '' : 'is-hidden'}">
      ${mobileLinks}
      <button type="button" data-action="order-now" class="mobile-drawer-cta">Order Now</button>
    </div>
  `;
}

function renderFooter() {
  const el = document.getElementById('site-footer');
  if (!el) return;

  if (state.route === 'admin') {
    el.className = 'site-footer is-hidden';
    el.innerHTML = '';
    return;
  }

  const s = state.settings;
  el.className = 'site-footer';
  el.innerHTML = `
    <div class="container footer-inner">
      <div class="footer-grid">
        <div class="footer-brand-col stack-sm">
          ${renderLogo('light')}
          <p class="text-sm leading-relaxed" style="color:#d6ddd8;max-width:380px">${escapeHtml(s.shortTagline)}</p>
          <div class="stack-xs text-xs" style="color:#a8b6ae">
            <p>Email: ${escapeHtml(s.supportEmail)}</p>
            <p>Phone: ${escapeHtml(s.supportPhone)}</p>
            <p>${escapeHtml(s.businessAddress)}</p>
          </div>
        </div>

        <div class="footer-explore-col">
          <h3 class="footer-heading">Explore</h3>
          <ul class="footer-links">
            <li><button type="button" data-nav="home" class="footer-link-btn">Home</button></li>
            <li><button type="button" data-nav="product" class="footer-link-btn">Product Details</button></li>
            <li><button type="button" data-nav="about" class="footer-link-btn">About VanaVeda</button></li>
            <li><button type="button" data-nav="contact" class="footer-link-btn">Contact Us</button></li>
            <li><button type="button" data-nav="confirmation" class="footer-link-btn">Track Order</button></li>
          </ul>
        </div>

        <div class="footer-policy-col">
          <h3 class="footer-heading">Policies &amp; Care</h3>
          <ul class="footer-links">
            <li><button type="button" data-nav="privacy" class="footer-link-btn">Privacy Policy</button></li>
            <li><button type="button" data-nav="terms" class="footer-link-btn">Terms and Conditions</button></li>
            <li><button type="button" data-nav="shipping" class="footer-link-btn">Shipping and Delivery Policy</button></li>
            <li><button type="button" data-nav="returns" class="footer-link-btn">Return and Refund Policy</button></li>
            <li class="pt-2">
              <button type="button" data-nav="admin" class="footer-link-btn text-xs" style="color:#a8b6ae">
                Store Owner Admin Portal
              </button>
            </li>
          </ul>
        </div>
      </div>

      <div class="footer-bottom">
        <p>&copy; ${new Date().getFullYear()} ${escapeHtml(s.brandName)}. All rights reserved.</p>
        <p>Accepted Payment: UPI ID &amp; Verified UPI QR Code (INR)</p>
      </div>
    </div>
  `;
}

/* ============================================================================
 * Page Views
 * ============================================================================ */
const BENEFITS = [
  {
    icon: 'leaf',
    title: 'Supports healthy-looking hair',
    description: 'Formulated to help keep strands looking resilient, smooth, and naturally cared for.',
  },
  {
    icon: 'droplets',
    title: 'Helps nourish the scalp',
    description: 'Gentle oil massage supports scalp moisture and comfort during your weekly care routine.',
  },
  {
    icon: 'sun',
    title: 'Helps care for dry and weak-looking hair',
    description: 'Conditions dry lengths and rough ends so hair feels softer and easier to detangle.',
  },
  {
    icon: 'sparkles',
    title: 'Supports a healthy hair-care routine',
    description: 'Encourages unhurried pre-wash oiling habits rooted in traditional Ayurvedic practices.',
  },
  {
    icon: 'shield',
    title: 'Made for regular hair-care use',
    description: 'Crafted for consistent application without harsh claims or complicated multi-step rituals.',
  },
];

const WHY_CHOOSE = [
  {
    num: '01',
    title: 'Nature-Inspired Branding',
    description: 'Rooted in calm botanical craft, warm earth tones, and honest communication with zero exaggerated promises.',
  },
  {
    num: '02',
    title: 'Simple Hair-Care Routine',
    description: 'One dedicated formula designed to fit comfortably into your evening or weekend oiling ritual.',
  },
  {
    num: '03',
    title: 'Premium Product Presentation',
    description: 'Packaged with care to protect the oil from light and deliver a refined experience from unboxing to application.',
  },
  {
    num: '04',
    title: 'Customer-Focused Shopping Experience',
    description: 'Transparent pricing, clear address checkout, direct UPI payment, and attentive verification updates.',
  },
];

function renderHomePage() {
  const s = state.settings;
  const qty = state.quantity;
  const totalAmount = s.price * qty;
  const productImage = safeImageSrc(s.productImageUrl, DEFAULT_PRODUCT_IMAGES.hero);
  const secondaryImage = safeImageSrc(s.productImageUrl, DEFAULT_PRODUCT_IMAGES.closeup);

  const faqs = [
    { question: 'How to use VanaVeda?', answer: s.usageInstructions },
    {
      question: 'How often should I apply it?',
      answer:
        'For regular hair-care maintenance, apply VanaVeda Ayurvedic Hair Oil 2 to 3 times a week before washing your hair, or adjust based on your scalp type and comfort.',
    },
    { question: 'What are the ingredients?', answer: s.ingredients },
    {
      question: 'How can I place an order?',
      answer:
        'Click "ORDER NOW", select your quantity, fill in your complete delivery address and 10-digit mobile number, and proceed to the UPI payment screen.',
    },
    {
      question: 'How does UPI payment work?',
      answer:
        'On the payment page, you can either copy our UPI ID, open your UPI app directly where supported, or scan the uploaded UPI QR code for the exact order amount. After paying, enter your UPI Transaction ID / UTR number to submit your order for payment verification.',
    },
    {
      question: 'How can I contact customer support?',
      answer: `You can reach our customer support team at ${s.supportEmail} or ${s.supportPhone}, or visit the Contact Us page for our business address.`,
    },
  ];

  const heroMedia = !state.heroImgError
    ? `<img src="${escapeHtml(productImage)}" alt="${escapeHtml(s.brandName)} ${escapeHtml(s.productName)}" referrerpolicy="no-referrer" data-img-fallback="hero" />`
    : `<div class="stack-sm text-center" style="padding:40px;align-items:center;justify-content:center;height:100%">
        <span class="text-gold">${svgIcon('leaf', 48)}</span>
        <p class="font-serif-display text-2xl">${escapeHtml(s.brandName)}</p>
        <p class="text-sm" style="color:#c7d3cc">${escapeHtml(s.productName)}</p>
      </div>`;

  const bottleMedia = !state.bottleImgError
    ? `<img src="${escapeHtml(secondaryImage)}" alt="${escapeHtml(s.brandName)} ${escapeHtml(s.productName)} bottle" referrerpolicy="no-referrer" data-img-fallback="bottle" />`
    : `<div class="stack-sm text-center" style="padding:48px;align-items:center;justify-content:center;height:100%;background:var(--vv-cream)">
        <span class="text-forest">${svgIcon('leaf', 48)}</span>
        <p class="font-serif-display text-2xl text-forest">${escapeHtml(s.brandName)}</p>
        <p class="text-sm text-muted">${escapeHtml(s.productName)}</p>
      </div>`;

  return `
    <div class="vv-reveal">
      <!-- Hero Section -->
      <section class="hero-section">
        <div class="container">
          <div class="hero-grid">
            <div class="hero-copy">
              <div class="hero-kicker">
                <span>${escapeHtml(s.brandName)}</span>
                <span aria-hidden="true">&middot;</span>
                <span>${escapeHtml(s.productName)}</span>
              </div>

              <h1 class="hero-title">Bring Back the Beauty of Healthy-Looking Hair.</h1>

              <p class="hero-subtitle">
                Nourish your scalp and care for your hair with ${escapeHtml(s.brandName)} ${escapeHtml(s.productName)}.
              </p>

              <div class="hero-price-row">
                <span class="hero-price font-mono-tabular">${escapeHtml(s.currencySymbol)}${s.price}</span>
                <span class="hero-netqty">per bottle &middot; ${escapeHtml(s.netQuantity)}</span>
              </div>

              <div class="hero-cta-row">
                <button type="button" data-action="order-now" class="btn-gold">ORDER NOW</button>
                <button type="button" data-nav="product" class="btn-outline-light">View Product Details</button>
              </div>
            </div>

            <div class="hero-media">
              <div class="hero-frame">
                ${heroMedia}
                <div class="hero-scrim">
                  <span>Botanical Hair &amp; Scalp Care</span>
                  <span class="font-mono-tabular font-medium">${escapeHtml(s.currencySymbol)}${s.price} INR</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- Benefits Section -->
      <section class="section-cream">
        <div class="container">
          <div class="section-header">
            <p class="eyebrow">Thoughtful Daily Care</p>
            <h2 class="section-title">Gentle nourishment designed for regular hair care</h2>
          </div>

          <div class="benefits-grid">
            ${BENEFITS.map(
              (item) => `
                <article class="benefit-card">
                  <div class="benefit-icon-box">${svgIcon(item.icon, 20)}</div>
                  <h3 class="benefit-title">${escapeHtml(item.title)}</h3>
                  <p class="benefit-desc">${escapeHtml(item.description)}</p>
                </article>
              `
            ).join('')}
          </div>
        </div>
      </section>

      <!-- Product Details Section -->
      <section id="product-showcase" class="section-parchment">
        <div class="container">
          <div class="split-grid">
            <div class="col-6">
              <div class="media-card">${bottleMedia}</div>
            </div>

            <div class="col-6 detail-card">
              <div class="stack-md">
                <div class="meta-line">
                  <span>${escapeHtml(s.brandName)}</span>
                  <span aria-hidden="true">&middot;</span>
                  <span>${escapeHtml(s.netQuantity)}</span>
                </div>

                <h2 class="font-serif-display text-4xl font-semibold text-forest">
                  ${escapeHtml(s.brandName)} ${escapeHtml(s.productName)}
                </h2>

                <div class="row-wrap" style="align-items:baseline">
                  <span class="font-mono-tabular text-3xl font-semibold text-forest">
                    ${escapeHtml(s.currencySymbol)}${s.price}
                  </span>
                  <span class="text-xs text-muted">Inclusive of product packaging &middot; INR</span>
                </div>

                <p class="text-base text-body leading-relaxed">${escapeHtml(s.productDescription)}</p>

                <div class="spec-list">
                  <div>
                    <span class="spec-label">Ingredients</span>
                    <p class="spec-value">${escapeHtml(s.ingredients)}</p>
                  </div>
                  <div>
                    <span class="spec-label">Usage Instructions</span>
                    <p class="spec-value">${escapeHtml(s.usageInstructions)}</p>
                  </div>
                  <div>
                    <span class="spec-label">Manufacturer Details</span>
                    <p class="spec-value">${escapeHtml(s.manufacturerDetails)}</p>
                  </div>
                </div>
              </div>

              <div class="purchase-footer">
                <div class="qty-row">
                  <div>
                    <span class="eyebrow text-muted block" style="color:var(--vv-muted)">Quantity</span>
                    <span class="text-sm font-medium text-forest font-mono-tabular">
                      Subtotal: ${escapeHtml(s.currencySymbol)}${totalAmount}
                    </span>
                  </div>

                  <div class="qty-stepper">
                    <button
                      type="button"
                      data-action="qty-dec"
                      class="qty-btn"
                      aria-label="Decrease quantity"
                      ${qty <= VALIDATION_RULES.MIN_QUANTITY ? 'disabled' : ''}
                    >
                      ${svgIcon('minus', 16)}
                    </button>
                    <span class="qty-value font-mono-tabular">${qty}</span>
                    <button
                      type="button"
                      data-action="qty-inc"
                      class="qty-btn"
                      aria-label="Increase quantity"
                      ${qty >= VALIDATION_RULES.MAX_QUANTITY ? 'disabled' : ''}
                    >
                      ${svgIcon('plus', 16)}
                    </button>
                  </div>
                </div>

                <div class="cta-pair">
                  <button type="button" data-action="order-now" class="btn-primary">
                    ORDER NOW &mdash; ${escapeHtml(s.currencySymbol)}${totalAmount}
                  </button>
                  <button type="button" data-nav="product" class="btn-outline">
                    Full Specifications
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- Why Choose VanaVeda -->
      <section class="section-cream">
        <div class="container">
          <div class="why-grid">
            <div class="col-5 stack-md">
              <p class="eyebrow">Why Choose VanaVeda</p>
              <h2 class="section-title" style="margin-top:0">Calm botanical care built on clarity and trust</h2>
              <p class="text-base text-muted leading-relaxed">
                Every step—from selecting your bottle to verifying your UPI transfer—is designed to feel transparent, refined, and effortless.
              </p>
              <div class="ritual-thumb">
                <img
                  src="${DEFAULT_PRODUCT_IMAGES.ritual}"
                  alt="Traditional Ayurvedic hair oil preparation ritual"
                  referrerpolicy="no-referrer"
                />
              </div>
            </div>

            <div class="col-7 pillars-grid">
              ${WHY_CHOOSE.map(
                (p) => `
                  <article class="pillar-card">
                    <span class="pillar-num font-mono-tabular">${p.num}</span>
                    <h3 class="pillar-title">${escapeHtml(p.title)}</h3>
                    <p class="text-sm text-muted leading-relaxed">${escapeHtml(p.description)}</p>
                  </article>
                `
              ).join('')}
            </div>
          </div>
        </div>
      </section>

      <!-- FAQ Section -->
      <section class="section-white">
        <div class="container container-narrow">
          <div class="text-center stack-xs" style="margin-bottom:40px">
            <p class="eyebrow">Common Questions</p>
            <h2 class="section-title" style="margin-top:0">Frequently Asked Questions</h2>
          </div>

          <div class="faq-list">
            ${faqs
              .map((faq, idx) => {
                const isOpen = state.openFaq === idx;
                return `
                  <div class="faq-item ${isOpen ? 'is-open' : ''}">
                    <button
                      type="button"
                      data-faq="${idx}"
                      aria-expanded="${isOpen ? 'true' : 'false'}"
                      class="faq-trigger"
                    >
                      <span class="faq-question">${escapeHtml(faq.question)}</span>
                      <span class="faq-chevron">${svgIcon('chevron-down', 20)}</span>
                    </button>
                    ${isOpen ? `<p class="faq-answer">${escapeHtml(faq.answer)}</p>` : ''}
                  </div>
                `;
              })
              .join('')}
          </div>
        </div>
      </section>
    </div>
  `;
}

function renderProductPage() {
  const s = state.settings;
  const qty = state.quantity;
  const totalAmount = s.price * qty;

  const gallery = [
    { src: safeImageSrc(s.productImageUrl, DEFAULT_PRODUCT_IMAGES.hero), label: 'Primary Bottle View' },
    { src: DEFAULT_PRODUCT_IMAGES.closeup, label: 'Studio Close-up' },
    { src: DEFAULT_PRODUCT_IMAGES.ritual, label: 'Ayurvedic Ritual' },
  ];
  const activeItem = gallery[state.productGalleryIndex] || gallery[0];

  let tabContent = `<p>${escapeHtml(s.ingredients)}</p>`;
  if (state.productDetailTab === 'usage') {
    tabContent = `<p>${escapeHtml(s.usageInstructions)}</p>`;
  } else if (state.productDetailTab === 'manufacturer') {
    tabContent = `
      <div class="stack-xs">
        <p>${escapeHtml(s.manufacturerDetails)}</p>
        <p class="text-xs text-muted row-inline pt-2">
          <span class="text-forest">${svgIcon('leaf', 14)}</span>
          Net Quantity: ${escapeHtml(s.netQuantity)}
        </p>
      </div>
    `;
  }

  return `
    <div class="vv-reveal page-wrap">
      <div class="container">
        <button type="button" data-nav="home" class="link-back">
          ${svgIcon('arrow-left', 16)}
          Back to Home
        </button>

        <div class="split-grid" style="align-items:start">
          <div class="col-6 gallery-sticky">
            <div class="gallery-main">
              <img
                src="${escapeHtml(activeItem.src)}"
                alt="${escapeHtml(s.brandName)} ${escapeHtml(s.productName)} - ${escapeHtml(activeItem.label)}"
                referrerpolicy="no-referrer"
              />
            </div>

            <div class="gallery-thumbs">
              ${gallery
                .map(
                  (item, idx) => `
                    <button
                      type="button"
                      data-gallery="${idx}"
                      class="thumb-btn ${state.productGalleryIndex === idx ? 'is-active' : ''}"
                    >
                      <img src="${escapeHtml(item.src)}" alt="${escapeHtml(item.label)}" referrerpolicy="no-referrer" />
                    </button>
                  `
                )
                .join('')}
            </div>
          </div>

          <div class="col-6 detail-card">
            <div class="stack-sm">
              <div class="eyebrow row-inline">
                <span>${escapeHtml(s.brandName)}</span>
                <span aria-hidden="true">&middot;</span>
                <span>${escapeHtml(s.netQuantity)}</span>
              </div>

              <h1 class="font-serif-display text-4xl font-semibold text-forest">
                ${escapeHtml(s.brandName)} ${escapeHtml(s.productName)}
              </h1>

              <div class="row-wrap" style="align-items:baseline">
                <span class="font-mono-tabular text-3xl font-semibold text-forest">
                  ${escapeHtml(s.currencySymbol)}${s.price}
                </span>
                <span class="text-xs text-muted">INR &middot; Direct UPI Checkout</span>
              </div>
            </div>

            <p class="text-base text-body leading-relaxed">${escapeHtml(s.productDescription)}</p>

            <ul class="check-list">
              <li><span class="text-forest">${svgIcon('check', 16)}</span><span>Supports healthy-looking hair &amp; scalp nourishment</span></li>
              <li><span class="text-forest">${svgIcon('check', 16)}</span><span>Helps care for dry and weak-looking strands</span></li>
              <li><span class="text-forest">${svgIcon('check', 16)}</span><span>Made for regular hair-care use</span></li>
            </ul>

            <div class="purchase-footer">
              <div class="qty-row">
                <div>
                  <span class="eyebrow block" style="color:var(--vv-muted)">Select Quantity</span>
                  <span class="font-mono-tabular text-sm font-semibold text-forest">
                    Total: ${escapeHtml(s.currencySymbol)}${totalAmount}
                  </span>
                </div>

                <div class="qty-stepper">
                  <button
                    type="button"
                    data-action="qty-dec"
                    class="qty-btn"
                    aria-label="Decrease quantity"
                    ${qty <= VALIDATION_RULES.MIN_QUANTITY ? 'disabled' : ''}
                  >
                    ${svgIcon('minus', 16)}
                  </button>
                  <span class="qty-value font-mono-tabular">${qty}</span>
                  <button
                    type="button"
                    data-action="qty-inc"
                    class="qty-btn"
                    aria-label="Increase quantity"
                    ${qty >= VALIDATION_RULES.MAX_QUANTITY ? 'disabled' : ''}
                  >
                    ${svgIcon('plus', 16)}
                  </button>
                </div>
              </div>

              <button type="button" data-action="order-now" class="btn-primary btn-full">
                ORDER NOW &mdash; ${escapeHtml(s.currencySymbol)}${totalAmount}
              </button>
            </div>

            <div class="pt-4 border-t">
              <div class="tab-bar">
                <button
                  type="button"
                  data-product-tab="ingredients"
                  class="tab-btn ${state.productDetailTab === 'ingredients' ? 'is-active' : ''}"
                >
                  Ingredients
                </button>
                <button
                  type="button"
                  data-product-tab="usage"
                  class="tab-btn ${state.productDetailTab === 'usage' ? 'is-active' : ''}"
                >
                  How to Use
                </button>
                <button
                  type="button"
                  data-product-tab="manufacturer"
                  class="tab-btn ${state.productDetailTab === 'manufacturer' ? 'is-active' : ''}"
                >
                  Manufacturer
                </button>
              </div>

              <div class="text-sm text-muted leading-relaxed" style="min-height:96px">
                ${tabContent}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;
}

function renderCheckoutPage() {
  const s = state.settings;
  const qty = state.quantity;
  const totalAmount = s.price * qty;
  const { values, errors, submitting, submitError } = state.checkout;

  return `
    <div class="vv-reveal page-wrap">
      <div class="container">
        <button type="button" data-nav="product" class="link-back">
          ${svgIcon('arrow-left', 16)}
          Back to Product
        </button>

        <div class="stack-xs mb-6">
          <div class="step-crumbs">
            <span class="is-current">01. Delivery Address</span>
            <span aria-hidden="true">/</span>
            <span>02. UPI Payment</span>
            <span aria-hidden="true">/</span>
            <span>03. Confirmation</span>
          </div>
          <h1 class="font-serif-display text-4xl font-semibold text-forest">
            Delivery Details &amp; Order Summary
          </h1>
        </div>

        <div class="split-grid" style="align-items:start">
          <form id="checkout-form" novalidate class="col-7 surface-card stack-md">
            <h2 class="font-serif-display text-2xl font-semibold text-forest pb-3 border-b">
              Shipping Address
            </h2>

            ${
              submitError
                ? `<div role="alert" class="alert-error">${svgIcon('alert', 16)}<span>${escapeHtml(submitError)}</span></div>`
                : ''
            }

            <div class="form-grid form-grid-2">
              <div class="span-2">
                <label for="customerName" class="field-label">Full Name *</label>
                <input
                  id="customerName"
                  name="customerName"
                  type="text"
                  value="${escapeHtml(values.customerName)}"
                  placeholder="Enter your full name"
                  class="field-input"
                  required
                />
                ${errors.customerName ? `<p class="field-error">${escapeHtml(errors.customerName)}</p>` : ''}
              </div>

              <div class="span-2">
                <label for="mobileNumber" class="field-label">Mobile Number (10 digits) *</label>
                <input
                  id="mobileNumber"
                  name="mobileNumber"
                  type="tel"
                  inputmode="numeric"
                  value="${escapeHtml(values.mobileNumber)}"
                  placeholder="9876543210"
                  class="field-input font-mono-tabular"
                  required
                />
                ${errors.mobileNumber ? `<p class="field-error">${escapeHtml(errors.mobileNumber)}</p>` : ''}
              </div>

              <div>
                <label for="houseFlat" class="field-label">House / Flat Number *</label>
                <input
                  id="houseFlat"
                  name="houseFlat"
                  type="text"
                  value="${escapeHtml(values.houseFlat)}"
                  placeholder="Flat 402, Lotus Residency"
                  class="field-input"
                  required
                />
                ${errors.houseFlat ? `<p class="field-error">${escapeHtml(errors.houseFlat)}</p>` : ''}
              </div>

              <div>
                <label for="pinCode" class="field-label">PIN Code *</label>
                <input
                  id="pinCode"
                  name="pinCode"
                  type="text"
                  inputmode="numeric"
                  value="${escapeHtml(values.pinCode)}"
                  placeholder="400001"
                  class="field-input font-mono-tabular"
                  required
                />
                ${errors.pinCode ? `<p class="field-error">${escapeHtml(errors.pinCode)}</p>` : ''}
              </div>

              <div class="span-2">
                <label for="streetArea" class="field-label">Street / Area / Colony *</label>
                <input
                  id="streetArea"
                  name="streetArea"
                  type="text"
                  value="${escapeHtml(values.streetArea)}"
                  placeholder="MG Road, Sector 14"
                  class="field-input"
                  required
                />
                ${errors.streetArea ? `<p class="field-error">${escapeHtml(errors.streetArea)}</p>` : ''}
              </div>

              <div>
                <label for="city" class="field-label">City *</label>
                <input
                  id="city"
                  name="city"
                  type="text"
                  value="${escapeHtml(values.city)}"
                  placeholder="Pune"
                  class="field-input"
                  required
                />
                ${errors.city ? `<p class="field-error">${escapeHtml(errors.city)}</p>` : ''}
              </div>

              <div>
                <label for="state" class="field-label">State *</label>
                <select id="state" name="state" class="field-select" required>
                  <option value="">Select state</option>
                  ${INDIAN_STATES.map(
                    (st) =>
                      `<option value="${escapeHtml(st)}" ${values.state === st ? 'selected' : ''}>${escapeHtml(st)}</option>`
                  ).join('')}
                </select>
                ${errors.state ? `<p class="field-error">${escapeHtml(errors.state)}</p>` : ''}
              </div>

              <div class="span-2">
                <label for="landmark" class="field-label">Landmark (Optional)</label>
                <input
                  id="landmark"
                  name="landmark"
                  type="text"
                  value="${escapeHtml(values.landmark)}"
                  placeholder="Near City Park or Temple"
                  class="field-input"
                />
                ${errors.landmark ? `<p class="field-error">${escapeHtml(errors.landmark)}</p>` : ''}
              </div>
            </div>

            <div class="stack-sm pt-2">
              <button type="submit" class="btn-primary btn-full" ${submitting ? 'disabled' : ''}>
                ${submitting ? 'SAVING ORDER...' : 'CONTINUE TO PAYMENT'}
              </button>
              <p class="text-xs text-muted row-inline" style="justify-content:center">
                <span class="text-forest">${svgIcon('lock', 14)}</span>
                Your delivery details are saved securely for order fulfillment.
              </p>
            </div>
          </form>

          <aside class="col-5 surface-card summary-sticky">
            <h2 class="font-serif-display text-2xl font-semibold text-forest pb-3 border-b">
              Order Summary
            </h2>

            <div class="summary-product">
              <img
                src="${escapeHtml(safeImageSrc(s.productImageUrl, DEFAULT_PRODUCT_IMAGES.hero))}"
                alt="${escapeHtml(s.productName)}"
                referrerpolicy="no-referrer"
                class="summary-thumb"
              />
              <div class="stack-xs">
                <p class="font-serif-display text-xl font-semibold text-forest">
                  ${escapeHtml(s.brandName)} ${escapeHtml(s.productName)}
                </p>
                <p class="text-xs text-muted">${escapeHtml(s.netQuantity)}</p>
                <p class="font-mono-tabular text-sm font-semibold text-forest mt-1">
                  ${escapeHtml(s.currencySymbol)}${s.price} per bottle
                </p>
              </div>
            </div>

            <div class="qty-row pt-4 pb-4 border-t border-b">
              <span class="text-sm font-medium text-body">Quantity</span>
              <div class="qty-stepper">
                <button
                  type="button"
                  data-action="qty-dec"
                  class="qty-btn"
                  aria-label="Decrease quantity"
                  ${qty <= VALIDATION_RULES.MIN_QUANTITY || submitting ? 'disabled' : ''}
                >
                  ${svgIcon('minus', 16)}
                </button>
                <span class="qty-value font-mono-tabular">${qty}</span>
                <button
                  type="button"
                  data-action="qty-inc"
                  class="qty-btn"
                  aria-label="Increase quantity"
                  ${qty >= VALIDATION_RULES.MAX_QUANTITY || submitting ? 'disabled' : ''}
                >
                  ${svgIcon('plus', 16)}
                </button>
              </div>
            </div>

            <div class="stack-xs">
              <div class="summary-row">
                <span>Item Subtotal (${qty} &times; ${escapeHtml(s.currencySymbol)}${s.price})</span>
                <span class="font-mono-tabular">${escapeHtml(s.currencySymbol)}${totalAmount}</span>
              </div>
              <div class="summary-row">
                <span>Payment Method</span>
                <span>UPI ID / UPI QR Code</span>
              </div>
              <div class="summary-total">
                <span>Total Amount</span>
                <span class="font-mono-tabular text-xl">${escapeHtml(s.currencySymbol)}${totalAmount}</span>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  `;
}

function renderPaymentPage() {
  const s = state.settings;
  const order = state.activeOrder;
  const p = state.payment;

  if (!order) {
    return `
      <div class="vv-reveal page-wrap">
        <div class="container" style="max-width:540px">
          <div class="surface-card text-center stack-md">
            <h1 class="font-serif-display text-3xl font-semibold text-forest">No Active Order Found</h1>
            <p class="text-sm text-muted">
              Please complete your delivery address details before proceeding to UPI payment.
            </p>
            <div>
              <button type="button" data-nav="checkout" class="btn-primary">Go to Order Checkout</button>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  if (p.submittedSuccess) {
    const whatsappMessage = buildWhatsAppOrderMessage(s, order, p.utrNumber);
    const whatsappUrl = buildWhatsAppOrderUrl(s, order, p.utrNumber);
    const displayWhatsApp = normalizeWhatsAppDigits(s.whatsappNumber);

    return `
      <div class="vv-reveal page-wrap">
        <div class="container container-narrow">
          <div class="surface-card stack-lg">
            <div class="text-center stack-sm">
              <div class="badge-icon-round">${svgIcon('check-circle', 32)}</div>
              <p class="eyebrow">Payment Status: Pending Verification</p>
              <h1 class="font-serif-display text-4xl font-semibold text-forest">
                Send Order &amp; Payment Proof on WhatsApp
              </h1>
              <p class="text-sm text-body leading-relaxed">
                Thank you! Your payment details have been saved. Tap the WhatsApp button below to send your verified address and UTR details directly to
                <span class="font-mono-tabular font-semibold text-forest">+${escapeHtml(displayWhatsApp)}</span>
                for quick order confirmation.
              </p>
            </div>

            <div class="verify-steps-grid">
              <div class="verify-step-card">
                <span class="font-mono-tabular font-semibold text-forest block">01. Address Saved</span>
                <span class="text-muted">${escapeHtml(order.customerName)}</span>
              </div>
              <div class="verify-step-card">
                <span class="font-mono-tabular font-semibold text-forest block">02. UTR Submitted</span>
                <span class="font-mono-tabular text-muted">${escapeHtml(p.utrNumber.trim())}</span>
              </div>
              <div class="verify-step-card is-highlight">
                <span class="font-mono-tabular font-semibold text-forest block">03. WhatsApp Verify</span>
                <span class="text-muted">Ready to send</span>
              </div>
            </div>

            <div class="wa-preview-box">
              <div class="row-between">
                <span class="text-xs font-semibold text-muted" style="text-transform:uppercase;letter-spacing:0.06em">
                  Auto-Filled WhatsApp Verification Message
                </span>
                <button type="button" data-action="copy-wa-msg" class="row-inline text-xs font-semibold text-forest" style="cursor:pointer">
                  ${svgIcon(p.copiedWaMsg ? 'check' : 'copy', 14)}
                  <span>${p.copiedWaMsg ? 'Copied' : 'Copy Message'}</span>
                </button>
              </div>
              <pre class="wa-preview-pre">${escapeHtml(whatsappMessage)}</pre>
            </div>

            <div class="stack-sm">
              <a
                href="${escapeHtml(whatsappUrl)}"
                target="_blank"
                rel="noopener noreferrer"
                class="btn-primary btn-full"
              >
                ${svgIcon('message', 18)}
                <span>Open WhatsApp &amp; Send Order Details</span>
                ${svgIcon('external', 16)}
              </a>
              <button type="button" data-action="view-order-status" class="btn-outline btn-full">
                View Live Order Status Page
              </button>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  const hasUpi = s.upiId.trim().length > 0;
  const qrSrc = safeImageSrc(s.upiQrImageUrl, './assets/upi_qr.png');
  const hasQr = Boolean(qrSrc);
  const upiDeepLink = hasUpi
    ? `upi://pay?pa=${encodeURIComponent(s.upiId.trim())}&pn=${encodeURIComponent(
        s.upiMerchantName || s.brandName
      )}&am=${order.totalAmount.toFixed(2)}&cu=INR&tn=${encodeURIComponent(`Order ${order.orderId}`)}`
    : '';

  return `
    <div class="vv-reveal page-wrap">
      <div class="container container-payment stack-lg">
        <div class="stack-xs">
          <div class="step-crumbs">
            <span>01. Delivery Address</span>
            <span aria-hidden="true">/</span>
            <span class="is-current">${p.paymentDoneClicked ? '02. Verify Payment' : '02. UPI Payment'}</span>
            <span aria-hidden="true">/</span>
            <span>03. WhatsApp &amp; Confirmation</span>
          </div>
          <h1 class="font-serif-display text-4xl font-semibold text-forest">
            ${p.paymentDoneClicked ? 'Confirm Your Completed Payment' : 'Complete Your UPI Payment'}
          </h1>
        </div>

        <div class="payment-banner">
          <div class="stack-xs">
            <p class="eyebrow eyebrow--light">Payment Details &middot; Order ${escapeHtml(order.orderId)}</p>
            <h2 class="font-serif-display text-3xl font-semibold">
              ${escapeHtml(s.brandName)} &mdash; ${escapeHtml(s.productName)}
            </h2>
            <p class="text-sm font-mono-tabular" style="color:#d6ddd8">
              ${escapeHtml(s.currencySymbol)}${order.unitPrice} per bottle &times; ${order.quantity}
              ${order.quantity === 1 ? 'bottle' : 'bottles'}
            </p>
          </div>
          <div class="payment-banner-right">
            <span class="text-xs block" style="text-transform:uppercase;letter-spacing:0.08em;color:#d6ddd8">
              Exact Amount to Pay
            </span>
            <span class="font-mono-tabular text-4xl font-bold">
              ${escapeHtml(s.currencySymbol)}${order.totalAmount}
            </span>
          </div>
        </div>

        ${
          !p.paymentDoneClicked
            ? `
          <div class="payment-grid">
            <div class="surface-card stack-md" style="justify-content:space-between">
              <div class="stack-sm">
                <span class="eyebrow">Option A &mdash; Pay Using UPI ID</span>
                <h3 class="font-serif-display text-2xl font-semibold text-forest">Direct UPI Transfer</h3>
                <p class="text-sm text-muted">
                  Copy the UPI ID below and pay the exact amount of
                  <strong class="text-forest font-mono-tabular">${escapeHtml(s.currencySymbol)}${order.totalAmount}</strong>
                  using any supported UPI app.
                </p>
                <div class="upi-box stack-xs">
                  <span class="text-xs text-muted">VanaVeda UPI ID</span>
                  <p class="font-mono-tabular text-base font-semibold text-forest break-all">
                    ${hasUpi ? escapeHtml(s.upiId) : '[YOUR UPI ID WILL BE ADDED HERE]'}
                  </p>
                </div>
              </div>

              <div class="stack-sm">
                <button
                  type="button"
                  data-action="copy-upi"
                  class="btn-outline btn-outline-forest btn-full"
                  ${!hasUpi ? 'disabled' : ''}
                >
                  ${svgIcon(p.copiedUpi ? 'check' : 'copy', 16)}
                  <span>${p.copiedUpi ? 'UPI ID COPIED' : 'COPY UPI ID'}</span>
                </button>

                ${
                  hasUpi
                    ? `<a href="${escapeHtml(upiDeepLink)}" class="btn-primary btn-full">
                        <span>Open UPI App (${escapeHtml(s.currencySymbol)}${order.totalAmount})</span>
                        ${svgIcon('external', 15)}
                      </a>`
                    : ''
                }
              </div>
            </div>

            <div class="surface-card stack-md" style="justify-content:space-between">
              <div class="stack-xs">
                <span class="eyebrow">Option B &mdash; Pay Using QR Code</span>
                <h3 class="font-serif-display text-2xl font-semibold text-forest">Scan Official UPI QR Code</h3>
                <p class="text-sm text-muted">
                  Scan the store owner's verified QR code below and enter
                  <strong class="text-forest font-mono-tabular">${escapeHtml(s.currencySymbol)}${order.totalAmount}</strong>.
                </p>
              </div>

              ${
                hasQr
                  ? `<div class="qr-frame">
                      <img src="${escapeHtml(qrSrc)}" alt="VanaVeda Official UPI Payment QR Code" referrerpolicy="no-referrer" />
                      <p class="text-xs text-muted mt-3 font-mono-tabular">
                        UPI ID: ${escapeHtml(s.upiId)} &middot; Payable: ${escapeHtml(s.currencySymbol)}${order.totalAmount}
                      </p>
                    </div>`
                  : `<div class="qr-placeholder">
                      <span class="text-gold">${svgIcon('qr', 40)}</span>
                      <p class="text-sm font-semibold text-forest">[UPLOAD YOUR OWN UPI QR CODE HERE]</p>
                      <p class="text-xs text-muted">
                        The store owner can upload their real UPI QR code image in the Admin Dashboard under Product &amp; Payment Settings.
                      </p>
                    </div>`
              }
            </div>
          </div>

          <div class="surface-card row-between">
            <div class="stack-xs" style="max-width:600px">
              <h3 class="font-serif-display text-2xl font-semibold text-forest">Done with your UPI payment?</h3>
              <p class="text-sm text-muted">
                Once you have paid
                <span class="font-mono-tabular font-semibold text-forest">${escapeHtml(s.currencySymbol)}${order.totalAmount}</span>
                using the UPI ID or QR code above, click here to enter your UTR / Transaction ID and confirm on WhatsApp.
              </p>
            </div>
            <button type="button" data-action="mark-payment-done" class="btn-primary">
              <span>I Have Completed Payment</span>
              ${svgIcon('arrow-right', 16)}
            </button>
          </div>
        `
            : `
          <form id="payment-confirm-form" class="surface-card stack-md vv-reveal">
            <div class="row-between pb-4 border-b">
              <div class="stack-xs">
                <h2 class="font-serif-display text-3xl font-semibold text-forest">Confirm Your Payment</h2>
                <p class="text-sm text-muted">
                  After completing the UPI transfer of
                  <span class="font-mono-tabular font-semibold text-forest">${escapeHtml(s.currencySymbol)}${order.totalAmount}</span>,
                  submit your UTR / Transaction ID below for verification.
                </p>
              </div>
              <button type="button" data-action="back-to-qr" class="row-inline text-xs font-semibold text-forest" style="cursor:pointer">
                ${svgIcon('arrow-left', 14)}
                <span>Back to UPI ID &amp; QR Code</span>
              </button>
            </div>

            ${
              p.formError
                ? `<div role="alert" class="alert-error">${svgIcon('alert', 16)}<span>${escapeHtml(p.formError)}</span></div>`
                : ''
            }

            <div class="form-grid form-grid-2">
              <div>
                <label for="utrNumber" class="field-label">UPI Transaction ID / UTR Number *</label>
                <input
                  id="utrNumber"
                  name="utrNumber"
                  type="text"
                  value="${escapeHtml(p.utrNumber)}"
                  placeholder="e.g., 435198204112 or T261216..."
                  class="field-input font-mono-tabular"
                  required
                />
                <p class="field-help">
                  Found in your UPI app's transaction receipt (usually 12 digits or alphanumeric ID).
                </p>
              </div>

              <div>
                <label for="paymentScreenshot" class="field-label">Payment Screenshot (Optional)</label>
                <label for="paymentScreenshot" class="file-drop-label">
                  <span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap">
                    ${escapeHtml(p.screenshotName || 'Choose screenshot image (JPG / PNG)')}
                  </span>
                  <span class="text-forest">${svgIcon('image-plus', 16)}</span>
                  <input id="paymentScreenshot" type="file" accept="image/*" class="sr-only" />
                </label>
                ${p.uploadError ? `<p class="field-error">${escapeHtml(p.uploadError)}</p>` : ''}
                ${
                  p.screenshotDataUrl
                    ? `<div class="row-wrap mt-2">
                        <img src="${escapeHtml(p.screenshotDataUrl)}" alt="Uploaded payment screenshot preview" class="preview-thumb-sm" />
                        <button type="button" data-action="remove-screenshot" class="btn-text-danger">
                          Remove screenshot
                        </button>
                      </div>`
                    : ''
                }
              </div>
            </div>

            <div class="row-between pt-2">
              <p class="text-xs text-muted row-inline">
                <span class="text-forest">${svgIcon('shield', 16)}</span>
                We never ask for your UPI PIN, OTP, or banking credentials.
              </p>
              <button type="submit" class="btn-primary" ${p.submitting ? 'disabled' : ''}>
                ${p.submitting ? 'SUBMITTING...' : 'SUBMIT PAYMENT DETAILS'}
              </button>
            </div>
          </form>
        `
        }
      </div>
    </div>
  `;
}

function renderConfirmationPage() {
  const s = state.settings;
  const c = state.confirmation;
  const recentLocalOrders = getLocalOrderSessions();
  const localSession = c.activeOrderId ? getLocalOrderById(c.activeOrderId) : undefined;
  const receipt = c.receipt;

  const isVerified = receipt?.paymentStatus === 'Verified';
  const isRejected = receipt?.paymentStatus === 'Rejected';
  const whatsappUrl =
    localSession && receipt
      ? buildWhatsAppOrderUrl(
          s,
          localSession,
          localSession.utrNumber || receipt.utrLast4 || 'Submitted'
        )
      : '';
  const displayWhatsApp = normalizeWhatsAppDigits(s.whatsappNumber);

  return `
    <div class="vv-reveal page-wrap">
      <div class="container container-narrow stack-lg">
        <div class="surface-card stack-md">
          <div class="stack-xs">
            <h1 class="font-serif-display text-3xl font-semibold text-forest">
              Order Status &amp; Confirmation
            </h1>
            <p class="text-sm text-muted">
              Track your VanaVeda order and live UPI payment verification status.
            </p>
          </div>

          <form id="order-lookup-form" class="row-wrap">
            <input
              id="lookupInput"
              type="text"
              value="${escapeHtml(c.lookupInput)}"
              placeholder="Enter Order ID (e.g. VV-20261216-ABC123)"
              class="field-input font-mono-tabular"
              style="flex:1 1 260px"
            />
            <button type="submit" class="btn-primary">
              ${svgIcon('search', 16)}
              <span>Check Order</span>
            </button>
          </form>

          ${
            recentLocalOrders.length > 0
              ? `<div class="row-wrap text-xs text-muted pt-2">
                  <span>Recent orders on this browser:</span>
                  ${recentLocalOrders
                    .slice(0, 4)
                    .map(
                      (o) =>
                        `<button type="button" data-select-order="${escapeHtml(o.orderId)}" class="font-mono-tabular btn-text-link text-forest">${escapeHtml(o.orderId)}</button>`
                    )
                    .join('')}
                </div>`
              : ''
          }
        </div>

        ${
          c.loading
            ? `<div class="surface-card text-center text-sm text-muted">Loading order details...</div>`
            : c.notFound && c.activeOrderId
            ? `<div class="surface-card text-center stack-xs">
                <p class="font-serif-display text-2xl font-semibold text-forest">Order Not Found</p>
                <p class="text-sm text-muted">
                  No order matching <span class="font-mono-tabular font-semibold">${escapeHtml(c.activeOrderId)}</span> was found. Please check your Order ID and try again.
                </p>
              </div>`
            : receipt
            ? `<div class="surface-card stack-lg">
                <div class="row-between pb-4 border-b">
                  ${renderLogo('dark')}
                  <div>
                    <span class="eyebrow block" style="color:var(--vv-muted)">Order ID</span>
                    <span class="font-mono-tabular text-base font-semibold text-forest">${escapeHtml(receipt.orderId)}</span>
                  </div>
                </div>

                <div class="status-box">
                  <span class="${isVerified ? 'text-forest' : isRejected ? 'text-red' : 'text-gold'}">
                    ${svgIcon(isVerified ? 'check-circle' : isRejected ? 'x-circle' : 'clock', 28)}
                  </span>
                  <div class="stack-xs">
                    <h2 class="font-serif-display text-3xl font-semibold text-forest">
                      ${
                        isVerified
                          ? 'Thank You for Choosing VanaVeda!'
                          : isRejected
                          ? 'Payment Could Not Be Verified'
                          : 'Payment Pending Verification'
                      }
                    </h2>
                    <p class="text-sm text-body leading-relaxed">
                      ${
                        isVerified
                          ? 'Your order has been received. We appreciate your trust in our brand.'
                          : isRejected
                          ? `Please contact customer support at ${escapeHtml(s.supportEmail)} or ${escapeHtml(s.supportPhone)} with your Order ID and UTR reference.`
                          : 'Thank you! Your payment details have been submitted. Your order will be confirmed after payment verification.'
                      }
                    </p>
                  </div>
                </div>

                <div class="form-grid form-grid-2 text-sm">
                  <div class="stack-sm">
                    <div>
                      <span class="eyebrow block" style="color:var(--vv-muted)">Product</span>
                      <span class="font-semibold text-forest">${escapeHtml(receipt.productName)}</span>
                    </div>
                    <div>
                      <span class="eyebrow block" style="color:var(--vv-muted)">Quantity</span>
                      <span class="font-mono-tabular font-semibold text-forest">
                        ${receipt.quantity} ${receipt.quantity === 1 ? 'bottle' : 'bottles'}
                      </span>
                    </div>
                    <div>
                      <span class="eyebrow block" style="color:var(--vv-muted)">Total Amount</span>
                      <span class="font-mono-tabular text-lg font-semibold text-forest">
                        ${escapeHtml(s.currencySymbol)}${receipt.totalAmount}
                      </span>
                    </div>
                  </div>

                  <div class="stack-sm">
                    <div>
                      <span class="eyebrow block" style="color:var(--vv-muted)">Payment Status</span>
                      <span class="font-semibold ${isVerified ? 'text-forest' : isRejected ? 'text-red' : 'text-amber'}">
                        ${escapeHtml(receipt.paymentStatus)}
                      </span>
                    </div>
                    <div>
                      <span class="eyebrow block" style="color:var(--vv-muted)">Order Status</span>
                      <span class="font-semibold text-forest">${escapeHtml(receipt.orderStatus)}</span>
                    </div>
                    ${
                      receipt.utrLast4 || localSession?.utrNumber
                        ? `<div>
                            <span class="eyebrow block" style="color:var(--vv-muted)">UTR Reference</span>
                            <span class="font-mono-tabular text-forest">
                              ${escapeHtml(localSession?.utrNumber || `****${receipt.utrLast4}`)}
                            </span>
                          </div>`
                        : ''
                    }
                  </div>
                </div>

                ${
                  localSession
                    ? `<div class="pt-4 border-t text-sm stack-xs">
                        <span class="eyebrow" style="color:var(--vv-muted)">Customer &amp; Delivery Address</span>
                        <p class="font-semibold text-forest">
                          ${escapeHtml(localSession.customerName)} &middot; ${escapeHtml(localSession.mobileNumber)}
                        </p>
                        <p class="text-body">
                          ${escapeHtml(localSession.houseFlat)}, ${escapeHtml(localSession.streetArea)}${
                        localSession.landmark ? `, ${escapeHtml(localSession.landmark)}` : ''
                      }, ${escapeHtml(localSession.city)}, ${escapeHtml(localSession.state)} &mdash; ${escapeHtml(
                        localSession.pinCode
                      )}
                        </p>
                      </div>`
                    : ''
                }

                ${
                  localSession && !isVerified && !isRejected && whatsappUrl
                    ? `<div class="wa-banner">
                        <div class="stack-xs">
                          <p class="text-sm font-semibold text-forest">
                            Send Payment &amp; Address on WhatsApp (+${escapeHtml(displayWhatsApp)})
                          </p>
                          <p class="text-xs text-muted">
                            Tap to open WhatsApp with your pre-filled Order ID, UTR, and delivery address for faster verification.
                          </p>
                        </div>
                        <a
                          href="${escapeHtml(whatsappUrl)}"
                          target="_blank"
                          rel="noopener noreferrer"
                          class="btn-primary"
                        >
                          ${svgIcon('message', 16)}
                          <span>Send on WhatsApp</span>
                          ${svgIcon('external', 14)}
                        </a>
                      </div>`
                    : ''
                }

                <div class="pt-4 border-t row-between" style="justify-content:flex-end">
                  <button type="button" data-action="continue-shopping" class="btn-primary">
                    CONTINUE SHOPPING
                  </button>
                </div>
              </div>`
            : ''
        }
      </div>
    </div>
  `;
}

function renderInfoPage(route) {
  const s = state.settings;

  if (route === 'about') {
    return `
      <div class="vv-reveal page-wrap">
        <div class="container container-payment stack-lg">
          <button type="button" data-nav="home" class="link-back">
            ${svgIcon('arrow-left', 16)}
            Back to Home
          </button>

          <div class="stack-sm" style="max-width:640px">
            <p class="eyebrow">Our Story</p>
            <h1 class="font-serif-display text-4xl font-semibold text-forest">About ${escapeHtml(s.brandName)}</h1>
          </div>

          <div class="about-hero-media">
            <img src="${DEFAULT_PRODUCT_IMAGES.about}" alt="VanaVeda botanical craft" referrerpolicy="no-referrer" />
          </div>

          <div class="surface-card stack-md">
            <div class="text-base text-body leading-relaxed whitespace-pre-line">${escapeHtml(s.aboutContent)}</div>
            <div class="pt-4 border-t row-between">
              <div>
                <p class="text-sm font-semibold text-forest">${escapeHtml(s.brandName)} ${escapeHtml(s.productName)}</p>
                <p class="text-xs text-muted">${escapeHtml(s.currencySymbol)}${s.price} &middot; ${escapeHtml(s.netQuantity)}</p>
              </div>
              <button type="button" data-action="order-now" class="btn-primary">ORDER NOW</button>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  if (route === 'contact') {
    return `
      <div class="vv-reveal page-wrap">
        <div class="container container-medium stack-lg">
          <button type="button" data-nav="home" class="link-back">
            ${svgIcon('arrow-left', 16)}
            Back to Home
          </button>

          <div class="stack-sm">
            <p class="eyebrow">Customer Care</p>
            <h1 class="font-serif-display text-4xl font-semibold text-forest">Contact ${escapeHtml(s.brandName)}</h1>
            <p class="text-base text-muted" style="max-width:560px">
              Have a question about your order, UPI verification, or delivery details? Reach out using our official support channels below.
            </p>
          </div>

          <div class="contact-grid">
            <div class="surface-card stack-xs">
              <span class="text-forest">${svgIcon('mail', 20)}</span>
              <h2 class="font-serif-display text-xl font-semibold text-forest">Email Support</h2>
              <p class="text-sm text-muted break-words">${escapeHtml(s.supportEmail)}</p>
            </div>
            <div class="surface-card stack-xs">
              <span class="text-forest">${svgIcon('phone', 20)}</span>
              <h2 class="font-serif-display text-xl font-semibold text-forest">Phone Support</h2>
              <p class="text-sm text-muted">${escapeHtml(s.supportPhone)}</p>
            </div>
            <div class="surface-card stack-xs">
              <span class="text-forest">${svgIcon('map-pin', 20)}</span>
              <h2 class="font-serif-display text-xl font-semibold text-forest">Business Address</h2>
              <p class="text-sm text-muted">${escapeHtml(s.businessAddress)}</p>
            </div>
          </div>

          <div class="surface-card row-between">
            <div class="stack-xs">
              <h3 class="font-serif-display text-2xl font-semibold text-forest">Checking on an existing order?</h3>
              <p class="text-sm text-muted">Enter your Order ID on our Order Tracking page for live payment verification status.</p>
            </div>
            <button type="button" data-nav="confirmation" class="btn-primary">Track Order</button>
          </div>
        </div>
      </div>
    `;
  }

  const policyMap = {
    privacy: { title: 'Privacy Policy', body: s.privacyPolicy },
    terms: { title: 'Terms and Conditions', body: s.termsConditions },
    shipping: { title: 'Shipping and Delivery Policy', body: s.shippingPolicy },
    returns: { title: 'Return and Refund Policy', body: s.returnPolicy },
  };
  const docItem = policyMap[route] || policyMap.privacy;

  return `
    <div class="vv-reveal page-wrap">
      <div class="container container-narrow stack-lg">
        <button type="button" data-nav="home" class="link-back">
          ${svgIcon('arrow-left', 16)}
          Back to Home
        </button>

        <div class="stack-xs">
          <p class="eyebrow">${escapeHtml(s.brandName)} Policies</p>
          <h1 class="font-serif-display text-4xl font-semibold text-forest">${escapeHtml(docItem.title)}</h1>
        </div>

        <div class="surface-card text-base text-body leading-relaxed whitespace-pre-line">
          ${escapeHtml(docItem.body)}
        </div>
      </div>
    </div>
  `;
}

function renderAdminPage() {
  const a = state.admin;
  const s = state.settings;
  const d = a.draftSettings;

  if (fb.ready && (!state.authReady || a.checkingRole)) {
    return `
      <div class="min-h-60vh">
        <p class="text-sm text-muted">Verifying administrator session...</p>
      </div>
    `;
  }

  if (fb.ready && !state.user) {
    return `
      <div class="min-h-60vh">
        <div class="surface-card admin-auth-card text-center stack-md">
          <div class="badge-icon-box">${svgIcon('lock', 24)}</div>
          <div class="stack-xs">
            <h1 class="font-serif-display text-3xl font-semibold text-forest">VanaVeda Admin Portal</h1>
            <p class="text-sm text-muted">
              Sign in with your authorized administrator Google account to manage orders, verify UPI payments, and update store details.
            </p>
          </div>
          ${a.authError ? `<div class="alert-error">${escapeHtml(a.authError)}</div>` : ''}
          <button type="button" data-action="admin-signin" class="btn-primary btn-full">
            Sign in with Google
          </button>
          <div>
            <button type="button" data-nav="home" class="btn-text-link">Return to Storefront</button>
          </div>
        </div>
      </div>
    `;
  }

  if (fb.ready && !a.isAdminVerified) {
    return `
      <div class="min-h-60vh">
        <div class="surface-card admin-auth-card text-center stack-md">
          <div class="badge-icon-box badge-icon-box--error">${svgIcon('shield-alert', 24)}</div>
          <div class="stack-xs">
            <h1 class="font-serif-display text-3xl font-semibold text-forest">Access Restricted</h1>
            <p class="text-sm text-muted">
              The account <strong class="text-forest">${escapeHtml(state.user?.email || '')}</strong> is not authorized to access the VanaVeda administrator dashboard.
            </p>
          </div>
          <div class="stack-sm">
            <button type="button" data-action="admin-signout" class="btn-primary btn-full">
              Sign Out &amp; Switch Account
            </button>
            <button type="button" data-nav="home" class="btn-outline btn-full">
              Return to Storefront
            </button>
          </div>
        </div>
      </div>
    `;
  }

  const filteredOrders = a.orders.filter((o) => {
    const matchesFilter =
      a.statusFilter === 'ALL' ||
      o.paymentStatus === a.statusFilter ||
      o.orderStatus === a.statusFilter;
    if (!matchesFilter) return false;
    if (!a.searchTerm.trim()) return true;
    const q = a.searchTerm.toLowerCase();
    return (
      String(o.orderId).toLowerCase().includes(q) ||
      String(o.customerName).toLowerCase().includes(q) ||
      String(o.mobileNumber).includes(q) ||
      String(o.utrNumber).toLowerCase().includes(q) ||
      String(o.city).toLowerCase().includes(q)
    );
  });

  const totalCount = a.orders.length;
  const pendingCount = a.orders.filter((o) => o.paymentStatus === 'Pending Verification').length;
  const verifiedRevenue = a.orders
    .filter((o) => o.paymentStatus === 'Verified')
    .reduce((sum, o) => sum + (Number(o.totalAmount) || 0), 0);
  const fulfilledCount = a.orders.filter(
    (o) => o.orderStatus === 'Shipped' || o.orderStatus === 'Delivered'
  ).length;

  return `
    <div class="vv-reveal admin-wrap">
      <div class="container container-wide stack-lg">
        <div class="admin-header">
          <div>
            <p class="eyebrow">Administrator Workspace</p>
            <h1 class="font-serif-display text-4xl font-semibold text-forest">VanaVeda Store Operations</h1>
            <p class="text-xs text-muted mt-1">
              ${
                fb.ready
                  ? `Signed in as ${escapeHtml(state.user?.email || '')}`
                  : 'Local Browser Mode (Upload firebase-applet-config.json to sync with Firestore)'
              }
            </p>
          </div>

          <div class="row-wrap">
            <button type="button" data-nav="home" class="btn-outline">
              <span>View Storefront</span>
              ${svgIcon('external', 14)}
            </button>
            ${
              fb.ready
                ? `<button type="button" data-action="admin-signout" class="btn-outline">
                    ${svgIcon('logout', 14)}
                    <span>Sign Out</span>
                  </button>`
                : ''
            }
          </div>
        </div>

        <div class="admin-tabs">
          <button type="button" data-admin-tab="orders" class="admin-tab-btn ${a.activeTab === 'orders' ? 'is-active' : ''}">
            Orders &amp; Payments (${a.orders.length})
          </button>
          <button type="button" data-admin-tab="product" class="admin-tab-btn ${a.activeTab === 'product' ? 'is-active' : ''}">
            Product &amp; UPI Settings
          </button>
          <button type="button" data-admin-tab="policies" class="admin-tab-btn ${a.activeTab === 'policies' ? 'is-active' : ''}">
            Business &amp; Legal Pages
          </button>
        </div>

        ${
          a.activeTab === 'orders'
            ? `
          <div class="stack-md">
            <div class="kpi-grid">
              <div class="kpi-card">
                <span class="eyebrow" style="color:var(--vv-muted)">Total Orders</span>
                <span class="kpi-value font-mono-tabular">${totalCount}</span>
              </div>
              <div class="kpi-card">
                <span class="eyebrow" style="color:var(--vv-muted)">Pending Verification</span>
                <span class="kpi-value font-mono-tabular text-gold">${pendingCount}</span>
              </div>
              <div class="kpi-card">
                <span class="eyebrow" style="color:var(--vv-muted)">Verified Revenue</span>
                <span class="kpi-value font-mono-tabular">${escapeHtml(s.currencySymbol)}${verifiedRevenue}</span>
              </div>
              <div class="kpi-card">
                <span class="eyebrow" style="color:var(--vv-muted)">Shipped / Delivered</span>
                <span class="kpi-value font-mono-tabular">${fulfilledCount}</span>
              </div>
            </div>

            <div class="filter-bar">
              <div class="row-wrap" style="flex:1">
                <div class="search-input-wrap">
                  <span class="search-input-icon">${svgIcon('search', 16)}</span>
                  <input
                    id="admin-order-search"
                    type="text"
                    value="${escapeHtml(a.searchTerm)}"
                    placeholder="Search Order ID, name, mobile, UTR..."
                    class="field-input search-input-pad"
                  />
                </div>

                <select id="admin-status-filter" class="field-select" style="width:auto" aria-label="Filter orders by status">
                  <option value="ALL" ${a.statusFilter === 'ALL' ? 'selected' : ''}>All Statuses</option>
                  ${PAYMENT_STATUS_OPTIONS.map(
                    (ps) => `<option value="${ps}" ${a.statusFilter === ps ? 'selected' : ''}>Payment: ${ps}</option>`
                  ).join('')}
                  ${ORDER_STATUS_OPTIONS.map(
                    (os) => `<option value="${os}" ${a.statusFilter === os ? 'selected' : ''}>Order: ${os}</option>`
                  ).join('')}
                </select>
              </div>

              <div class="row-wrap">
                <button type="button" data-action="admin-refresh-orders" class="btn-outline" ${a.ordersLoading ? 'disabled' : ''}>
                  ${svgIcon('refresh', 14, a.ordersLoading ? 'spin' : '')}
                  <span>Refresh</span>
                </button>
                <button type="button" data-action="admin-export-csv" class="btn-primary" ${filteredOrders.length === 0 ? 'disabled' : ''}>
                  ${svgIcon('download', 14)}
                  <span>Export CSV</span>
                </button>
              </div>
            </div>

            ${a.ordersError ? `<div class="alert-error">${escapeHtml(a.ordersError)}</div>` : ''}

            <div class="table-card">
              <div class="table-scroll">
                <table class="orders-table">
                  <thead>
                    <tr>
                      <th>Order ID</th>
                      <th>Customer</th>
                      <th>Qty / Total</th>
                      <th>UTR / Proof</th>
                      <th>Payment</th>
                      <th>Order Status</th>
                      <th class="text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    ${
                      a.ordersLoading
                        ? `<tr><td colspan="7" class="text-center text-muted" style="padding:40px">Loading orders...</td></tr>`
                        : filteredOrders.length === 0
                        ? `<tr><td colspan="7" class="text-center text-muted" style="padding:40px">No orders match the current view.</td></tr>`
                        : filteredOrders
                            .map(
                              (o) => `
                              <tr>
                                <td class="font-mono-tabular text-xs font-semibold text-forest whitespace-nowrap">${escapeHtml(o.orderId)}</td>
                                <td>
                                  <p class="font-medium">${escapeHtml(o.customerName)}</p>
                                  <p class="text-xs font-mono-tabular text-muted">${escapeHtml(o.mobileNumber)} &middot; ${escapeHtml(o.city)}</p>
                                </td>
                                <td class="font-mono-tabular whitespace-nowrap">
                                  <span class="font-semibold text-forest block">${escapeHtml(s.currencySymbol)}${o.totalAmount}</span>
                                  <span class="text-xs text-muted">${o.quantity} &times; ${escapeHtml(s.currencySymbol)}${o.unitPrice}</span>
                                </td>
                                <td>
                                  <span class="font-mono-tabular text-xs block">${escapeHtml(o.utrNumber || 'Not submitted')}</span>
                                  ${
                                    o.paymentScreenshot
                                      ? `<button type="button" data-view-screenshot="${escapeHtml(o.orderId)}" class="btn-text-link text-forest">View screenshot</button>`
                                      : ''
                                  }
                                </td>
                                <td class="text-xs font-semibold whitespace-nowrap ${
                                  o.paymentStatus === 'Verified'
                                    ? 'text-forest'
                                    : o.paymentStatus === 'Rejected'
                                    ? 'text-red'
                                    : 'text-amber'
                                }">
                                  ${escapeHtml(o.paymentStatus)}
                                </td>
                                <td class="text-xs font-medium text-body whitespace-nowrap">${escapeHtml(o.orderStatus)}</td>
                                <td class="text-right whitespace-nowrap">
                                  <button type="button" data-manage-order="${escapeHtml(o.orderId)}" class="btn-sm-manage">Manage</button>
                                </td>
                              </tr>
                            `
                            )
                            .join('')
                    }
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        `
            : a.activeTab === 'product'
            ? `
          <form id="admin-settings-form" class="stack-md">
            ${
              a.settingsMessage
                ? `<div class="alert-success">${svgIcon('check', 16)}<span>${escapeHtml(a.settingsMessage)}</span></div>`
                : ''
            }
            ${a.settingsError ? `<div class="alert-error">${escapeHtml(a.settingsError)}</div>` : ''}

            <div class="payment-grid">
              <div class="surface-card stack-md">
                <h2 class="font-serif-display text-2xl font-semibold text-forest pb-3 border-b">Product Details &amp; Pricing</h2>
                <div class="form-grid form-grid-2">
                  <div>
                    <label for="set-productName" class="field-label">Product Name</label>
                    <input id="set-productName" data-setting="productName" type="text" value="${escapeHtml(d.productName)}" class="field-input" required />
                  </div>
                  <div>
                    <label for="set-price" class="field-label">Price (INR ₹)</label>
                    <input id="set-price" data-setting="price" type="number" min="1" max="100000" value="${d.price}" class="field-input font-mono-tabular" required />
                  </div>
                </div>
                <div>
                  <label for="set-netQuantity" class="field-label">Net Quantity</label>
                  <input id="set-netQuantity" data-setting="netQuantity" type="text" value="${escapeHtml(d.netQuantity)}" class="field-input" />
                </div>
                <div>
                  <label for="set-productDescription" class="field-label">Product Description</label>
                  <textarea id="set-productDescription" data-setting="productDescription" rows="3" class="field-textarea">${escapeHtml(d.productDescription)}</textarea>
                </div>
                <div>
                  <label for="set-ingredients" class="field-label">Ingredients (Editable)</label>
                  <textarea id="set-ingredients" data-setting="ingredients" rows="3" class="field-textarea">${escapeHtml(d.ingredients)}</textarea>
                </div>
                <div>
                  <label for="set-usageInstructions" class="field-label">Usage Instructions</label>
                  <textarea id="set-usageInstructions" data-setting="usageInstructions" rows="3" class="field-textarea">${escapeHtml(d.usageInstructions)}</textarea>
                </div>
                <div>
                  <label for="set-manufacturerDetails" class="field-label">Manufacturer Details</label>
                  <textarea id="set-manufacturerDetails" data-setting="manufacturerDetails" rows="2" class="field-textarea">${escapeHtml(d.manufacturerDetails)}</textarea>
                </div>
              </div>

              <div class="stack-md">
                <div class="surface-card stack-md">
                  <h2 class="font-serif-display text-2xl font-semibold text-forest pb-3 border-b">Product Image</h2>
                  <div class="row-wrap">
                    <img src="${escapeHtml(safeImageSrc(d.productImageUrl, DEFAULT_PRODUCT_IMAGES.hero))}" alt="Current product preview" class="preview-thumb-md" />
                    <div class="stack-xs">
                      <label class="file-upload-pill">
                        ${svgIcon('image-plus', 16)}
                        <span>Upload New Product Image</span>
                        <input id="admin-upload-product" type="file" accept="image/*" class="sr-only" />
                      </label>
                      <p class="text-xs text-muted">Replace with your real bottle photograph (automatically optimized).</p>
                    </div>
                  </div>
                </div>

                <div class="surface-card stack-md">
                  <h2 class="font-serif-display text-2xl font-semibold text-forest pb-3 border-b">UPI ID &amp; Real QR Code</h2>
                  <div>
                    <label for="set-upiId" class="field-label">Merchant UPI ID</label>
                    <input id="set-upiId" data-setting="upiId" type="text" value="${escapeHtml(d.upiId)}" placeholder="yourname@okaxis" class="field-input font-mono-tabular" />
                  </div>
                  <div>
                    <label for="set-upiMerchantName" class="field-label">Payee Display Name</label>
                    <input id="set-upiMerchantName" data-setting="upiMerchantName" type="text" value="${escapeHtml(d.upiMerchantName)}" class="field-input" />
                  </div>
                  <div>
                    <label for="set-whatsappNumber" class="field-label">WhatsApp Verification Number (with Country Code)</label>
                    <input id="set-whatsappNumber" data-setting="whatsappNumber" type="text" value="${escapeHtml(d.whatsappNumber)}" placeholder="919714079656" class="field-input font-mono-tabular" />
                  </div>

                  <div class="stack-sm">
                    <span class="field-label">Uploaded UPI QR Code Image</span>
                    <div class="row-wrap">
                      ${
                        d.upiQrImageUrl
                          ? `<img src="${escapeHtml(safeImageSrc(d.upiQrImageUrl, './assets/upi_qr.png'))}" alt="Uploaded UPI QR preview" class="preview-qr-md" />`
                          : `<div class="preview-qr-empty">No QR uploaded yet</div>`
                      }
                      <div class="stack-xs">
                        <label class="file-upload-pill">
                          ${svgIcon('image-plus', 16)}
                          <span>${d.upiQrImageUrl ? 'Replace UPI QR Code' : 'Upload UPI QR Code'}</span>
                          <input id="admin-upload-qr" type="file" accept="image/*" class="sr-only" />
                        </label>
                        ${
                          d.upiQrImageUrl
                            ? `<button type="button" data-action="admin-remove-qr" class="btn-text-danger" style="text-align:left">Remove QR Code</button>`
                            : ''
                        }
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div class="row-between" style="justify-content:flex-end">
              <button type="submit" class="btn-primary" ${a.savingSettings ? 'disabled' : ''}>
                ${a.savingSettings ? 'Saving Settings...' : 'Save Product & Payment Settings'}
              </button>
            </div>
          </form>
        `
            : `
          <form id="admin-settings-form" class="stack-md">
            ${
              a.settingsMessage
                ? `<div class="alert-success">${svgIcon('check', 16)}<span>${escapeHtml(a.settingsMessage)}</span></div>`
                : ''
            }
            ${a.settingsError ? `<div class="alert-error">${escapeHtml(a.settingsError)}</div>` : ''}

            <div class="surface-card stack-md">
              <h2 class="font-serif-display text-2xl font-semibold text-forest pb-3 border-b">Business Contact Information</h2>
              <div class="form-grid form-grid-2">
                <div>
                  <label for="set-supportEmail" class="field-label">Support Email</label>
                  <input id="set-supportEmail" data-setting="supportEmail" type="text" value="${escapeHtml(d.supportEmail)}" class="field-input" />
                </div>
                <div>
                  <label for="set-supportPhone" class="field-label">Support Phone</label>
                  <input id="set-supportPhone" data-setting="supportPhone" type="text" value="${escapeHtml(d.supportPhone)}" class="field-input" />
                </div>
                <div class="span-2">
                  <label for="set-businessAddress" class="field-label">Business Address</label>
                  <input id="set-businessAddress" data-setting="businessAddress" type="text" value="${escapeHtml(d.businessAddress)}" class="field-input" />
                </div>
              </div>
            </div>

            <div class="surface-card stack-md">
              <h2 class="font-serif-display text-2xl font-semibold text-forest pb-3 border-b">About &amp; Legal Policies</h2>
              <div>
                <label for="set-aboutContent" class="field-label">About VanaVeda</label>
                <textarea id="set-aboutContent" data-setting="aboutContent" rows="4" class="field-textarea">${escapeHtml(d.aboutContent)}</textarea>
              </div>
              <div>
                <label for="set-privacyPolicy" class="field-label">Privacy Policy</label>
                <textarea id="set-privacyPolicy" data-setting="privacyPolicy" rows="4" class="field-textarea">${escapeHtml(d.privacyPolicy)}</textarea>
              </div>
              <div>
                <label for="set-termsConditions" class="field-label">Terms and Conditions</label>
                <textarea id="set-termsConditions" data-setting="termsConditions" rows="4" class="field-textarea">${escapeHtml(d.termsConditions)}</textarea>
              </div>
              <div>
                <label for="set-shippingPolicy" class="field-label">Shipping and Delivery Policy</label>
                <textarea id="set-shippingPolicy" data-setting="shippingPolicy" rows="4" class="field-textarea">${escapeHtml(d.shippingPolicy)}</textarea>
              </div>
              <div>
                <label for="set-returnPolicy" class="field-label">Return and Refund Policy</label>
                <textarea id="set-returnPolicy" data-setting="returnPolicy" rows="4" class="field-textarea">${escapeHtml(d.returnPolicy)}</textarea>
              </div>
            </div>

            <div class="row-between" style="justify-content:flex-end">
              <button type="submit" class="btn-primary" ${a.savingSettings ? 'disabled' : ''}>
                ${a.savingSettings ? 'Saving Pages...' : 'Save Business & Policy Content'}
              </button>
            </div>
          </form>
        `
        }
      </div>
    </div>
  `;
}

function renderModals() {
  const modalRoot = document.getElementById('modal-root');
  if (!modalRoot) return;

  const a = state.admin;
  const s = state.settings;
  let html = '';

  if (a.selectedOrder) {
    const o = a.selectedOrder;
    html += `
      <div class="modal-backdrop" data-modal-backdrop="order">
        <div class="modal-card">
          <div class="row-between pb-4 border-b" style="align-items:flex-start">
            <div>
              <p class="eyebrow">Order Inspection</p>
              <h2 class="font-serif-display text-2xl font-semibold text-forest font-mono-tabular">${escapeHtml(o.orderId)}</h2>
            </div>
            <button type="button" data-action="close-order-modal" class="btn-icon-close" aria-label="Close order modal">
              ${svgIcon('x', 20)}
            </button>
          </div>

          <div class="form-grid form-grid-2 text-sm">
            <div class="stack-xs">
              <span class="eyebrow" style="color:var(--vv-muted)">Customer &amp; Phone</span>
              <p class="font-semibold text-forest">${escapeHtml(o.customerName)}</p>
              <p class="font-mono-tabular text-body">${escapeHtml(o.mobileNumber)}</p>
            </div>
            <div class="stack-xs">
              <span class="eyebrow" style="color:var(--vv-muted)">Order Total</span>
              <p class="font-mono-tabular text-lg font-semibold text-forest">${escapeHtml(s.currencySymbol)}${o.totalAmount}</p>
              <p class="text-xs text-muted">${o.quantity} &times; ${escapeHtml(s.currencySymbol)}${o.unitPrice}</p>
            </div>
            <div class="span-2 stack-xs">
              <span class="eyebrow" style="color:var(--vv-muted)">Complete Delivery Address</span>
              <p class="text-body">
                ${escapeHtml(o.houseFlat)}, ${escapeHtml(o.streetArea)}${
      o.landmark ? `, ${escapeHtml(o.landmark)}` : ''
    }, ${escapeHtml(o.city)}, ${escapeHtml(o.state)} &mdash; ${escapeHtml(o.pinCode)}
              </p>
            </div>
            <div class="span-2 upi-box row-between">
              <div>
                <span class="eyebrow block" style="color:var(--vv-muted)">Submitted UTR / Transaction ID</span>
                <span class="font-mono-tabular font-semibold text-forest">${escapeHtml(o.utrNumber || 'Not yet submitted')}</span>
              </div>
              ${
                o.paymentScreenshot
                  ? `<button type="button" data-open-lightbox="1" class="btn-sm-manage" style="background:var(--vv-white)">Open Payment Screenshot</button>`
                  : ''
              }
            </div>
          </div>

          <div class="row-wrap">
            <button type="button" data-action="quick-verify" class="btn-primary" style="flex:1" ${a.savingOrder ? 'disabled' : ''}>
              Verify Payment
            </button>
            <button type="button" data-action="quick-reject" class="btn-danger-outline" style="flex:1" ${a.savingOrder ? 'disabled' : ''}>
              Reject Payment
            </button>
          </div>

          <div class="pt-4 border-t stack-md">
            <div class="form-grid form-grid-2">
              <div>
                <label for="modal-payment-status" class="field-label">Payment Status</label>
                <select id="modal-payment-status" class="field-select">
                  ${PAYMENT_STATUS_OPTIONS.map(
                    (ps) => `<option value="${ps}" ${a.editPaymentStatus === ps ? 'selected' : ''}>${ps}</option>`
                  ).join('')}
                </select>
              </div>
              <div>
                <label for="modal-order-status" class="field-label">Order Status</label>
                <select id="modal-order-status" class="field-select">
                  ${ORDER_STATUS_OPTIONS.map(
                    (os) => `<option value="${os}" ${a.editOrderStatus === os ? 'selected' : ''}>${os}</option>`
                  ).join('')}
                </select>
              </div>
            </div>

            <div>
              <label for="modal-admin-notes" class="field-label">Admin Notes</label>
              <input
                id="modal-admin-notes"
                type="text"
                value="${escapeHtml(a.editAdminNotes)}"
                placeholder="Internal verification note or courier tracking number"
                class="field-input"
              />
            </div>

            <div class="row-wrap" style="justify-content:flex-end">
              <button type="button" data-action="close-order-modal" class="btn-text-link">Close</button>
              <button type="button" data-action="save-order-modal" class="btn-primary" ${a.savingOrder ? 'disabled' : ''}>
                ${a.savingOrder ? 'Saving...' : 'Save Order Update'}
              </button>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  if (a.screenshotModalUrl) {
    html += `
      <div class="modal-backdrop" data-modal-backdrop="lightbox">
        <div class="modal-card" style="max-width:520px;padding:16px">
          <div class="row-between">
            <span class="text-sm font-semibold text-forest">Customer Payment Screenshot</span>
            <button type="button" data-action="close-lightbox" class="btn-icon-close" aria-label="Close screenshot">
              ${svgIcon('x', 18)}
            </button>
          </div>
          <img src="${escapeHtml(safeImageSrc(a.screenshotModalUrl))}" alt="Customer payment proof" class="lightbox-img" />
        </div>
      </div>
    `;
  }

  modalRoot.innerHTML = html;
}

function render() {
  renderHeader();
  renderFooter();
  const main = document.getElementById('main-content');
  if (main) {
    switch (state.route) {
      case 'product':
        main.innerHTML = renderProductPage();
        break;
      case 'checkout':
        main.innerHTML = renderCheckoutPage();
        break;
      case 'payment':
        main.innerHTML = renderPaymentPage();
        break;
      case 'confirmation':
        main.innerHTML = renderConfirmationPage();
        break;
      case 'about':
      case 'contact':
      case 'privacy':
      case 'terms':
      case 'shipping':
      case 'returns':
        main.innerHTML = renderInfoPage(state.route);
        break;
      case 'admin':
        main.innerHTML = renderAdminPage();
        break;
      default:
        main.innerHTML = renderHomePage();
        break;
    }
  }
  renderModals();
  bindDynamicPageEvents();
}

/* ============================================================================
 * Confirmation Live Listener & Admin Auth Actions
 * ============================================================================ */
function subscribeOrderReceipt(orderId) {
  if (state.confirmation.unsub) {
    state.confirmation.unsub();
    state.confirmation.unsub = null;
  }

  if (!orderId) {
    state.confirmation.receipt = null;
    state.confirmation.notFound = false;
    state.confirmation.loading = false;
    render();
    return;
  }

  const cleanId = orderId.trim().toUpperCase();
  state.confirmation.activeOrderId = cleanId;
  state.confirmation.lookupInput = cleanId;
  state.confirmation.loading = true;
  state.confirmation.notFound = false;
  render();

  if (!fb.ready) {
    const map = getLocalFullOrdersMap();
    const localRec = map[cleanId] || getLocalOrderById(cleanId);
    if (localRec) {
      state.confirmation.receipt = {
        orderId: localRec.orderId,
        productName: localRec.productName,
        unitPrice: localRec.unitPrice,
        quantity: localRec.quantity,
        totalAmount: localRec.totalAmount,
        paymentStatus: localRec.paymentStatus || 'Pending Verification',
        orderStatus: localRec.orderStatus || 'Payment Pending',
        utrLast4: localRec.utrNumber ? localRec.utrNumber.slice(-4) : '',
      };
      state.confirmation.notFound = false;
    } else {
      state.confirmation.receipt = null;
      state.confirmation.notFound = true;
    }
    state.confirmation.loading = false;
    render();
    return;
  }

  const path = `order_receipts/${cleanId}`;
  state.confirmation.unsub = fb.fs.onSnapshot(
    fb.fs.doc(fb.db, 'order_receipts', cleanId),
    (snap) => {
      if (!snap.exists()) {
        state.confirmation.receipt = null;
        state.confirmation.notFound = true;
      } else {
        state.confirmation.receipt = snap.data();
        state.confirmation.notFound = false;
      }
      state.confirmation.loading = false;
      if (state.route === 'confirmation') render();
    },
    (error) => {
      state.confirmation.loading = false;
      if (state.route === 'confirmation') render();
      handleFirestoreError(error, OperationType.GET, path);
    }
  );
}

async function verifyAdminUser() {
  if (!fb.ready) {
    state.admin.isAdminVerified = true;
    state.admin.checkingRole = false;
    await loadAdminOrders();
    return;
  }

  const user = state.user;
  if (!user) {
    state.admin.isAdminVerified = false;
    state.admin.checkingRole = false;
    return;
  }

  state.admin.checkingRole = true;
  if (user.email === ADMIN_BOOTSTRAP_EMAIL && user.emailVerified) {
    state.admin.isAdminVerified = true;
    state.admin.checkingRole = false;
    await loadAdminOrders();
    return;
  }

  try {
    const adminDoc = await fb.fs.getDoc(fb.fs.doc(fb.db, 'admins', user.uid));
    state.admin.isAdminVerified = Boolean(user.emailVerified && adminDoc.exists());
    state.admin.checkingRole = false;
    if (state.admin.isAdminVerified) {
      await loadAdminOrders();
    }
  } catch {
    state.admin.isAdminVerified = false;
    state.admin.checkingRole = false;
  }
}

async function loadAdminOrders() {
  if (!state.admin.isAdminVerified) return;
  state.admin.ordersLoading = true;
  state.admin.ordersError = '';
  if (state.route === 'admin') render();

  try {
    state.admin.orders = await fetchAdminOrders();
  } catch (err) {
    state.admin.ordersError =
      err instanceof Error ? err.message : 'Unable to load customer orders.';
  } finally {
    state.admin.ordersLoading = false;
    if (state.route === 'admin') render();
  }
}

/* ============================================================================
 * Event Delegation & Form Bindings
 * ============================================================================ */
function validateCheckoutValues(v) {
  const next = {};
  const name = v.customerName.trim();
  if (
    name.length < VALIDATION_RULES.CUSTOMER_NAME_MIN ||
    name.length > VALIDATION_RULES.CUSTOMER_NAME_MAX
  ) {
    next.customerName = 'Please enter your full name (2–100 characters).';
  }
  if (!VALIDATION_RULES.MOBILE_REGEX.test(v.mobileNumber.trim())) {
    next.mobileNumber = 'Enter a valid 10-digit Indian mobile number starting with 6–9.';
  }
  const house = v.houseFlat.trim();
  if (
    house.length < VALIDATION_RULES.HOUSE_FLAT_MIN ||
    house.length > VALIDATION_RULES.HOUSE_FLAT_MAX
  ) {
    next.houseFlat = 'Please enter your house, flat, or building number.';
  }
  const street = v.streetArea.trim();
  if (
    street.length < VALIDATION_RULES.STREET_AREA_MIN ||
    street.length > VALIDATION_RULES.STREET_AREA_MAX
  ) {
    next.streetArea = 'Please enter your street, road, or locality.';
  }
  const city = v.city.trim();
  if (city.length < VALIDATION_RULES.CITY_MIN || city.length > VALIDATION_RULES.CITY_MAX) {
    next.city = 'Please enter a valid city or town.';
  }
  const st = v.state.trim();
  if (st.length < VALIDATION_RULES.STATE_MIN || st.length > VALIDATION_RULES.STATE_MAX) {
    next.state = 'Please select your state.';
  }
  if (!VALIDATION_RULES.PIN_CODE_REGEX.test(v.pinCode.trim())) {
    next.pinCode = 'Enter a valid 6-digit Indian PIN code.';
  }
  if (v.landmark.trim().length > VALIDATION_RULES.LANDMARK_MAX) {
    next.landmark = 'Landmark must be 160 characters or fewer.';
  }
  return next;
}

function bindDynamicPageEvents() {
  // Image error fallbacks without inline handlers
  document.querySelectorAll('img[data-img-fallback]').forEach((img) => {
    img.addEventListener('error', () => {
      const target = img.getAttribute('data-img-fallback');
      if (target === 'hero' && !state.heroImgError) {
        state.heroImgError = true;
        render();
      } else if (target === 'bottle' && !state.bottleImgError) {
        state.bottleImgError = true;
        render();
      }
    });
  });

  // Checkout live field binding
  const checkoutForm = document.getElementById('checkout-form');
  if (checkoutForm) {
    checkoutForm.querySelectorAll('input, select').forEach((field) => {
      field.addEventListener('input', (e) => {
        const name = e.target.name;
        if (!name) return;
        let val = e.target.value;
        if (name === 'mobileNumber') {
          val = val.replace(/\D/g, '').slice(0, 10);
          e.target.value = val;
        } else if (name === 'pinCode') {
          val = val.replace(/\D/g, '').slice(0, 6);
          e.target.value = val;
        }
        state.checkout.values[name] = val;
        if (state.checkout.errors[name]) {
          delete state.checkout.errors[name];
          const errEl = e.target.parentElement?.querySelector('.field-error');
          if (errEl) errEl.remove();
        }
      });
    });

    checkoutForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (state.checkout.submitting) return;

      const errs = validateCheckoutValues(state.checkout.values);
      if (Object.keys(errs).length > 0) {
        state.checkout.errors = errs;
        render();
        return;
      }

      state.checkout.submitting = true;
      state.checkout.submitError = '';
      render();

      try {
        const s = state.settings;
        const v = state.checkout.values;
        const session = await createCustomerOrder({
          customerName: v.customerName,
          mobileNumber: v.mobileNumber,
          houseFlat: v.houseFlat,
          streetArea: v.streetArea,
          city: v.city,
          state: v.state,
          pinCode: v.pinCode,
          landmark: v.landmark,
          productName: `${s.brandName} ${s.productName}`,
          unitPrice: s.price,
          quantity: state.quantity,
        });
        state.activeOrder = session;
        state.payment = {
          copiedUpi: false,
          copiedWaMsg: false,
          paymentDoneClicked: false,
          utrNumber: '',
          screenshotDataUrl: '',
          screenshotName: '',
          uploadError: '',
          formError: '',
          submitting: false,
          submittedSuccess: false,
        };
        state.checkout.submitting = false;
        navigate('payment');
      } catch {
        state.checkout.submitError =
          'Could not save your order. Please verify your entries and try again.';
        state.checkout.submitting = false;
        render();
      }
    });
  }

  // Payment Confirmation Form
  const paymentForm = document.getElementById('payment-confirm-form');
  if (paymentForm) {
    const utrInput = document.getElementById('utrNumber');
    if (utrInput) {
      utrInput.addEventListener('input', (e) => {
        state.payment.utrNumber = e.target.value;
        if (state.payment.formError) {
          state.payment.formError = '';
        }
      });
    }

    const screenshotInput = document.getElementById('paymentScreenshot');
    if (screenshotInput) {
      screenshotInput.addEventListener('change', async (e) => {
        const file = e.target.files?.[0];
        if (!file) return;
        state.payment.uploadError = '';
        try {
          const compressed = await compressImageFile(
            file,
            1000,
            VALIDATION_RULES.SCREENSHOT_MAX_CHARS
          );
          state.payment.screenshotDataUrl = compressed;
          state.payment.screenshotName = file.name;
        } catch (err) {
          state.payment.uploadError =
            err instanceof Error ? err.message : 'Unable to attach screenshot.';
        }
        render();
      });
    }

    paymentForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (state.payment.submitting || state.payment.submittedSuccess || !state.activeOrder) return;

      const cleanUtr = state.payment.utrNumber.trim();
      if (
        cleanUtr.length < VALIDATION_RULES.UTR_MIN ||
        cleanUtr.length > VALIDATION_RULES.UTR_MAX
      ) {
        state.payment.formError =
          'Please enter a valid UPI Transaction ID / UTR Number (6 to 60 characters).';
        render();
        return;
      }

      state.payment.submitting = true;
      state.payment.formError = '';
      render();

      try {
        await submitOrderPaymentDetails({
          orderId: state.activeOrder.orderId,
          orderSecret: state.activeOrder.orderSecret,
          utrNumber: cleanUtr,
          paymentScreenshot: state.payment.screenshotDataUrl,
        });
        state.payment.submittedSuccess = true;
      } catch {
        state.payment.formError =
          'Could not save payment details. If you already submitted this order, please check your order status.';
      } finally {
        state.payment.submitting = false;
        render();
      }
    });
  }

  // Order Lookup Form
  const lookupForm = document.getElementById('order-lookup-form');
  if (lookupForm) {
    const lookupInput = document.getElementById('lookupInput');
    if (lookupInput) {
      lookupInput.addEventListener('input', (e) => {
        state.confirmation.lookupInput = e.target.value;
      });
    }
    lookupForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const cleaned = state.confirmation.lookupInput.trim().toUpperCase();
      if (!cleaned) return;
      subscribeOrderReceipt(cleaned);
    });
  }

  // Admin Filters & Uploads
  const adminSearch = document.getElementById('admin-order-search');
  if (adminSearch) {
    adminSearch.addEventListener('input', (e) => {
      const pos = e.target.selectionStart;
      state.admin.searchTerm = e.target.value;
      render();
      const refreshed = document.getElementById('admin-order-search');
      if (refreshed) {
        refreshed.focus();
        if (typeof pos === 'number') refreshed.setSelectionRange(pos, pos);
      }
    });
  }

  const adminStatusFilter = document.getElementById('admin-status-filter');
  if (adminStatusFilter) {
    adminStatusFilter.addEventListener('change', (e) => {
      state.admin.statusFilter = e.target.value;
      render();
    });
  }

  const settingsForm = document.getElementById('admin-settings-form');
  if (settingsForm) {
    settingsForm.querySelectorAll('[data-setting]').forEach((input) => {
      input.addEventListener('input', (e) => {
        const key = e.target.getAttribute('data-setting');
        if (!key) return;
        state.admin.draftSettings[key] =
          key === 'price' ? Number(e.target.value) || 600 : e.target.value;
      });
    });

    settingsForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (state.admin.savingSettings) return;
      state.admin.savingSettings = true;
      state.admin.settingsMessage = '';
      state.admin.settingsError = '';
      render();

      try {
        await saveStoreSettings(state.admin.draftSettings);
        state.settings = { ...state.admin.draftSettings };
        state.admin.settingsMessage = 'Store settings saved.';
        setTimeout(() => {
          state.admin.settingsMessage = '';
          if (state.route === 'admin') render();
        }, 4000);
      } catch (err) {
        state.admin.settingsError =
          err instanceof Error ? err.message : 'Unable to save store settings. Please try again.';
      } finally {
        state.admin.savingSettings = false;
        render();
      }
    });
  }

  const prodUpload = document.getElementById('admin-upload-product');
  if (prodUpload) {
    prodUpload.addEventListener('change', async (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      state.admin.settingsError = '';
      try {
        state.admin.draftSettings.productImageUrl = await compressImageFile(
          file,
          1200,
          VALIDATION_RULES.SETTINGS_IMAGE_MAX_CHARS
        );
      } catch (err) {
        state.admin.settingsError =
          err instanceof Error ? err.message : 'Unable to process uploaded image.';
      }
      render();
    });
  }

  const qrUpload = document.getElementById('admin-upload-qr');
  if (qrUpload) {
    qrUpload.addEventListener('change', async (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      state.admin.settingsError = '';
      try {
        state.admin.draftSettings.upiQrImageUrl = await compressImageFile(
          file,
          900,
          VALIDATION_RULES.SETTINGS_IMAGE_MAX_CHARS
        );
      } catch (err) {
        state.admin.settingsError =
          err instanceof Error ? err.message : 'Unable to process uploaded image.';
      }
      render();
    });
  }

  // Modal fields
  const modalPaySel = document.getElementById('modal-payment-status');
  if (modalPaySel) {
    modalPaySel.addEventListener('change', (e) => {
      state.admin.editPaymentStatus = e.target.value;
    });
  }
  const modalOrderSel = document.getElementById('modal-order-status');
  if (modalOrderSel) {
    modalOrderSel.addEventListener('change', (e) => {
      state.admin.editOrderStatus = e.target.value;
    });
  }
  const modalNotes = document.getElementById('modal-admin-notes');
  if (modalNotes) {
    modalNotes.addEventListener('input', (e) => {
      state.admin.editAdminNotes = e.target.value;
    });
  }
}

document.addEventListener('click', async (e) => {
  const target = e.target instanceof Element ? e.target : null;
  if (!target) return;

  // Backdrop clicks for modals
  if (target.hasAttribute('data-modal-backdrop')) {
    const kind = target.getAttribute('data-modal-backdrop');
    if (kind === 'lightbox') {
      state.admin.screenshotModalUrl = null;
      renderModals();
    }
    return;
  }

  const navBtn = target.closest('[data-nav]');
  if (navBtn) {
    const r = navBtn.getAttribute('data-nav');
    if (r) navigate(r);
    return;
  }

  const faqBtn = target.closest('[data-faq]');
  if (faqBtn) {
    const idx = Number(faqBtn.getAttribute('data-faq'));
    state.openFaq = state.openFaq === idx ? null : idx;
    render();
    return;
  }

  const galBtn = target.closest('[data-gallery]');
  if (galBtn) {
    state.productGalleryIndex = Number(galBtn.getAttribute('data-gallery')) || 0;
    render();
    return;
  }

  const tabBtn = target.closest('[data-product-tab]');
  if (tabBtn) {
    state.productDetailTab = tabBtn.getAttribute('data-product-tab') || 'ingredients';
    render();
    return;
  }

  const selectOrderBtn = target.closest('[data-select-order]');
  if (selectOrderBtn) {
    const id = selectOrderBtn.getAttribute('data-select-order');
    if (id) subscribeOrderReceipt(id);
    return;
  }

  const adminTabBtn = target.closest('[data-admin-tab]');
  if (adminTabBtn) {
    state.admin.activeTab = adminTabBtn.getAttribute('data-admin-tab') || 'orders';
    render();
    return;
  }

  const manageOrderBtn = target.closest('[data-manage-order]');
  if (manageOrderBtn) {
    const id = manageOrderBtn.getAttribute('data-manage-order');
    const found = state.admin.orders.find((o) => o.orderId === id);
    if (found) {
      state.admin.selectedOrder = found;
      state.admin.editPaymentStatus = found.paymentStatus;
      state.admin.editOrderStatus = found.orderStatus;
      state.admin.editAdminNotes = found.adminNotes || '';
      renderModals();
      bindDynamicPageEvents();
    }
    return;
  }

  const viewSsBtn = target.closest('[data-view-screenshot]');
  if (viewSsBtn) {
    const id = viewSsBtn.getAttribute('data-view-screenshot');
    const found = state.admin.orders.find((o) => o.orderId === id);
    if (found && found.paymentScreenshot) {
      state.admin.screenshotModalUrl = found.paymentScreenshot;
      renderModals();
    }
    return;
  }

  if (target.closest('[data-open-lightbox]')) {
    if (state.admin.selectedOrder?.paymentScreenshot) {
      state.admin.screenshotModalUrl = state.admin.selectedOrder.paymentScreenshot;
      renderModals();
    }
    return;
  }

  const actionBtn = target.closest('[data-action]');
  if (!actionBtn) return;
  const action = actionBtn.getAttribute('data-action');

  switch (action) {
    case 'toggle-menu':
      state.mobileMenuOpen = !state.mobileMenuOpen;
      renderHeader();
      break;
    case 'order-now':
      startOrderNow(state.quantity);
      break;
    case 'qty-dec':
      state.quantity = Math.max(VALIDATION_RULES.MIN_QUANTITY, state.quantity - 1);
      render();
      break;
    case 'qty-inc':
      state.quantity = Math.min(VALIDATION_RULES.MAX_QUANTITY, state.quantity + 1);
      render();
      break;
    case 'copy-upi': {
      const upi = state.settings.upiId.trim();
      if (upi) {
        try {
          await navigator.clipboard.writeText(upi);
          state.payment.copiedUpi = true;
          render();
          setTimeout(() => {
            state.payment.copiedUpi = false;
            if (state.route === 'payment') render();
          }, 2500);
        } catch {
          // Ignore clipboard errors
        }
      }
      break;
    }
    case 'copy-wa-msg': {
      if (state.activeOrder) {
        const msg = buildWhatsAppOrderMessage(
          state.settings,
          state.activeOrder,
          state.payment.utrNumber
        );
        try {
          await navigator.clipboard.writeText(msg);
          state.payment.copiedWaMsg = true;
          render();
          setTimeout(() => {
            state.payment.copiedWaMsg = false;
            if (state.route === 'payment') render();
          }, 2500);
        } catch {
          // Ignore clipboard errors
        }
      }
      break;
    }
    case 'mark-payment-done':
      state.payment.paymentDoneClicked = true;
      render();
      break;
    case 'back-to-qr':
      state.payment.paymentDoneClicked = false;
      render();
      break;
    case 'remove-screenshot':
      state.payment.screenshotDataUrl = '';
      state.payment.screenshotName = '';
      render();
      break;
    case 'view-order-status': {
      const oid = state.activeOrder?.orderId || null;
      state.activeOrder = null;
      navigate('confirmation');
      if (oid) subscribeOrderReceipt(oid);
      break;
    }
    case 'continue-shopping':
      state.quantity = 1;
      navigate('home');
      break;
    case 'admin-signin':
      state.admin.authError = '';
      if (fb.ready) {
        try {
          await fb.authMod.signInWithPopup(fb.auth, fb.googleProvider);
        } catch (err) {
          state.admin.authError =
            err instanceof Error ? err.message : 'Sign-in was cancelled or failed.';
          render();
        }
      }
      break;
    case 'admin-signout':
      if (fb.ready) {
        await fb.authMod.signOut(fb.auth);
        state.admin.orders = [];
        state.admin.selectedOrder = null;
        render();
      }
      break;
    case 'admin-refresh-orders':
      await loadAdminOrders();
      break;
    case 'admin-export-csv': {
      const q = state.admin.searchTerm.toLowerCase();
      const filtered = state.admin.orders.filter((o) => {
        const m =
          state.admin.statusFilter === 'ALL' ||
          o.paymentStatus === state.admin.statusFilter ||
          o.orderStatus === state.admin.statusFilter;
        if (!m) return false;
        if (!q.trim()) return true;
        return (
          String(o.orderId).toLowerCase().includes(q) ||
          String(o.customerName).toLowerCase().includes(q) ||
          String(o.mobileNumber).includes(q) ||
          String(o.utrNumber).toLowerCase().includes(q) ||
          String(o.city).toLowerCase().includes(q)
        );
      });
      exportOrdersToCsv(filtered);
      break;
    }
    case 'admin-remove-qr':
      state.admin.draftSettings.upiQrImageUrl = '';
      render();
      break;
    case 'close-order-modal':
      state.admin.selectedOrder = null;
      renderModals();
      break;
    case 'close-lightbox':
      state.admin.screenshotModalUrl = null;
      renderModals();
      break;
    case 'quick-verify':
    case 'quick-reject':
    case 'save-order-modal': {
      const ord = state.admin.selectedOrder;
      if (!ord || state.admin.savingOrder) break;
      const pStatus =
        action === 'quick-verify'
          ? 'Verified'
          : action === 'quick-reject'
          ? 'Rejected'
          : state.admin.editPaymentStatus;
      const oStatus =
        action === 'quick-verify'
          ? 'Payment Verified'
          : action === 'quick-reject'
          ? 'Cancelled'
          : state.admin.editOrderStatus;
      const notes = state.admin.editAdminNotes;

      state.admin.savingOrder = true;
      renderModals();
      try {
        await adminUpdateOrderStatus({
          orderId: ord.orderId,
          paymentStatus: pStatus,
          orderStatus: oStatus,
          adminNotes: notes,
        });
        await loadAdminOrders();
        state.admin.selectedOrder = {
          ...ord,
          paymentStatus: pStatus,
          orderStatus: oStatus,
          adminNotes: notes,
        };
        state.admin.editPaymentStatus = pStatus;
        state.admin.editOrderStatus = oStatus;
      } finally {
        state.admin.savingOrder = false;
        render();
      }
      break;
    }
    default:
      break;
  }
});

/* ============================================================================
 * Bootstrap
 * ============================================================================ */
async function bootstrap() {
  state.route = parseRouteFromLocation();
  window.addEventListener('hashchange', () => {
    state.route = parseRouteFromLocation();
    window.scrollTo({ top: 0, behavior: 'auto' });
    render();
    if (state.route === 'confirmation' && state.confirmation.activeOrderId) {
      subscribeOrderReceipt(state.confirmation.activeOrderId);
    }
  });

  render();
  await initFirebaseBackend();
  const loadedSettings = await fetchStoreSettings();
  state.settings = loadedSettings;
  state.admin.draftSettings = { ...loadedSettings };
  if (state.route === 'admin') {
    await verifyAdminUser();
  }
  render();
}

bootstrap();
