// =========================================================
// ELUNO - Baby Dresses & Shoes Store
// Central Data & Local Storage Engine
// =========================================================

const CATALOG_VERSION = 'dress-shoes-v1';

// Default Store Configuration
const DEFAULT_SETTINGS = {
  storeName: "Eluno",
  tagline: "Made for Little Moments.",
  storeLogo: "assets/logo.jpg",
  announcement: "Eluno-র প্রিমিয়াম কালেকশনে ১০% ছাড়! কোড: MOMENTS10",
  hotline: "+880 1700-000000",
  whatsapp: "8801700000000",
  email: "support@eluno.com",
  address: "বনানী, ঢাকা - ১২১৩, বাংলাদেশ",
  facebookUrl: "https://facebook.com",
  instagramUrl: "https://instagram.com",
  bkashNumber: "01700-000000 (Personal)",
  nagadNumber: "01800-000000 (Personal)",
  deliveryInside: 60,
  deliveryOutside: 120,
  freeDeliveryThreshold: 2500,
  adminPin: "1234",
  fontFamilyBn: "Hind Siliguri",
  fontFamilyEn: "Quicksand",
  fontSizeScale: "normal",

  // Specific Element Typography Controls (Paired with size)
  headingFont: "Quicksand",
  headingSize: "100%",
  productTitleFont: "Hind Siliguri",
  productTitleSize: "0.875rem",
  priceFont: "Quicksand",
  priceSize: "1.15rem",
  bodyFont: "Hind Siliguri",
  bodySize: "0.85rem",

  // Website Content & Non-Product Images
  heroBadge: "✨ Little Steps, Cute Styles",
  heroTitle: "শিশুর প্রথম হাসি আর প্রতিটি মিষ্টি মুহূর্তের পরম যত্ন।",
  heroSubtitle: "১০০% আরামদায়ক ও ত্বকবান্ধব বেবি ড্রেস, রম্পার, ফ্রক এবং নরম সোলের বেবি জুতা—যা আপনার ছোট্ট সোনামণিকে দেবে অতুলনীয় আরাম ও কিউট লুক।",
  heroImage: "https://images.unsplash.com/photo-1519689680058-324335c77eba?auto=format&fit=crop&w=800&q=80",
  heroBtn1: "ড্রেস ও জুতা দেখুন",
  heroBtn2: "👟 বেবি জুতা কালেকশন",

  promoBannerImage: "https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?auto=format&fit=crop&w=1200&q=80",
  promoBannerBadge: "🔥 এক্সক্লুসিভ ড্রেস ও জুতা অফার",
  promoBannerTitle: "ছোট্ট সোনামণির জন্য আরামদায়ক ড্রেস ও জুতার কম্বো",
  promoBannerSubtitle: "আজই অর্ডার করলে পাচ্ছেন বিশেষ ছাড় ও সারা দেশে দ্রুত ক্যাশ অন ডেলিভারি সুবিধা!",
  promoBannerBtn: "অফারটি লুফে নিন",
  promoBannerLink: "#products-section",

  catalogBadge: "🌸 ড্রেস ও জুতার স্পেশাল কালেকশন",
  catalogTitle: "আপনার সোনামণির জন্য সেরা ড্রেস ও জুতা বেছে নিন",
  catalogSubtitle: "নবজাতক থেকে ৫ বছর বয়সী বাচ্চাদের জন্য আরামদায়ক ড্রেস, রম্পার ও নরম সোল বেবি জুতা",

  footerAbout: "বাবুদের কোমল ত্বকের জন্য আরামদায়ক ড্রেস এবং ছোট্ট পায়ের জন্য নিরাপদ ও নরম জুতার বিশ্বস্ত ঠিকানা।",

  faqs: [
    {
      q: "ডেলিভারি চার্জ কত এবং কতদিনে পাব?",
      a: "ঢাকা সিটির ভেতরে ডেলিভারি চার্জ মাত্র ৬০ টাকা এবং ২৪ থেকে ৪৮ ঘণ্টার মধ্যে ডেলিভারি পাবেন। ঢাকা সিটির বাইরে চার্জ ১২০ টাকা এবং ২ থেকে ৩ কর্মদিবসে পণ্য পৌঁছানো হয়। ৳২,৫০০ বা তার বেশি শপিংয়ে ডেলিভারি সম্পূর্ণ ফ্রি!"
    },
    {
      q: "ক্যাশ অন ডেলিভারি এবং বিকাশ/নগদে পেমেন্ট কীভাবে করব?",
      a: "আমরা ক্যাশ অন ডেলিভারি সাপোর্ট করি—অর্থাৎ পণ্য হাতে পেয়ে চেক করে মূল্য দিতে পারবেন। এছাড়াও চেকআউটে আমাদের দেওয়া বিকাশ ও নগদ নম্বরে টাকা পাঠিয়ে আপনার নম্বর ও ট্রানজেকশন আইডি (TrxID) দিয়ে অর্ডার কনফার্ম করতে পারেন।"
    },
    {
      q: "সাইজ না মিললে কি পরিবর্তন (Exchange) করা যাবে?",
      a: "অবশ্যই! প্রোডাক্ট হাতে পাওয়ার ৭ দিনের মধ্যে আমাদের জানালে সম্পূর্ণ ফ্রেশ কন্ডিশনে থাকা পোশাকের সাইজ এক্সচেঞ্জ করে দেওয়া হয়।"
    }
  ]
};

// Default Products Data (Baby Dresses & Shoes Only)
const defaultProductsData = [
  {
    id: 1,
    name: "Eluno Pure Organic Romper Set",
    nameBn: "ইলুনো পিওর অর্গানিক কটন রম্পার সেট (৩ পিস)",
    category: "newborn",
    categoryName: "Newborn Dresses",
    price: 1250,
    originalPrice: 1550,
    discount: "20% OFF",
    rating: 4.9,
    reviewsCount: 38,
    isBestSeller: true,
    isNew: false,
    image: "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=700&q=80",
    images: [
      "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=700&q=80",
      "https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?auto=format&fit=crop&w=700&q=80",
      "https://images.unsplash.com/photo-1519689680058-324335c77eba?auto=format&fit=crop&w=700&q=80"
    ],
    sizes: ["0-3M", "3-6M", "6-12M"],
    colors: ["Pastel Beige", "Soft Blue", "Honey Gold"],
    description: "১০০% সার্টিফাইড অর্গানিক কটন দিয়ে তৈরি, যা আপনার নবজাতক শিশুর অতি সংবেদনশীল ত্বকের জন্য পরম আরামদায়ক ও নিরাপদ। এতে কোনো ক্ষতিকারক কেমিক্যাল বা ডাই ব্যবহার করা হয়নি। স্ন্যাপ বাটন থাকায় ডায়পার পরিবর্তন করা অত্যন্ত সহজ।",
    inStock: true
  },
  {
    id: 2,
    name: "Pastel Cloud Baby Sleeping Suit",
    nameBn: "প্যাস্টেল ক্লাউড বেবি স্লিপিং স্যুট ড্রেস",
    category: "newborn",
    categoryName: "Newborn Dresses",
    price: 980,
    originalPrice: 1250,
    discount: "22% OFF",
    rating: 4.8,
    reviewsCount: 29,
    isBestSeller: false,
    isNew: true,
    image: "https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?auto=format&fit=crop&w=700&q=80",
    images: [
      "https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?auto=format&fit=crop&w=700&q=80",
      "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=700&q=80"
    ],
    sizes: ["0-6M", "6-12M", "1-2Y"],
    colors: ["Cloud White", "Sky Blue", "Blush Pink"],
    description: "রাতে শিশুর শান্তির ঘুমের জন্য সবচেয়ে আরামদায়ক স্লিপিং স্যুট ড্রেস। হালকা ও নিঃশ্বাসযোগ্য কটন ফেব্রিক সব ঋতুতেই বাবুকে স্বস্তি ও আরাম দেবে।",
    inStock: true
  },
  {
    id: 3,
    name: "Cozy Fleece Bear Ear Hooded Romper",
    nameBn: "কিউট বিয়ার ইয়ার ফ্লিস উইন্টার রম্পার",
    category: "newborn",
    categoryName: "Newborn Dresses",
    price: 1390,
    originalPrice: 1750,
    discount: "21% OFF",
    rating: 4.9,
    reviewsCount: 42,
    isBestSeller: true,
    isNew: true,
    image: "https://images.unsplash.com/photo-1544717302-de2939b7ef71?auto=format&fit=crop&w=700&q=80",
    images: [
      "https://images.unsplash.com/photo-1544717302-de2939b7ef71?auto=format&fit=crop&w=700&q=80"
    ],
    sizes: ["0-3M", "3-6M", "6-12M"],
    colors: ["Teddy Brown", "Snow White", "Blush Pink"],
    description: "শীতের হিমেল বাতাসে শিশুকে একদম উষ্ণ ও সুরক্ষিত রাখতে সেরা ফ্লিস রম্পার। হুডিতে রয়েছে মিষ্টি ভাল্লুকের কান যা আপনার সোনামণিকে দেবে অতুলনীয় কিউট লুক।",
    inStock: true
  },
  {
    id: 4,
    name: "Pure Cotton Knit Baby Cardigan",
    nameBn: "হ্যান্ড নিটেড সফট কটন বেবি কার্ডিগান সোয়েটার",
    category: "toddler",
    categoryName: "Toddler & Kids Dresses",
    price: 1150,
    originalPrice: 1450,
    discount: "21% OFF",
    rating: 4.7,
    reviewsCount: 19,
    isBestSeller: false,
    isNew: true,
    image: "https://images.unsplash.com/photo-1578632767115-351597cf2477?auto=format&fit=crop&w=700&q=80",
    images: [
      "https://images.unsplash.com/photo-1578632767115-351597cf2477?auto=format&fit=crop&w=700&q=80"
    ],
    sizes: ["6-12M", "1-2Y", "2-3Y"],
    colors: ["Warm Mustard", "Cream White", "Dusty Sage"],
    description: "হালকা ঠান্ডার দিনে আপনার শিশুকে আরামদায়ক উষ্ণতা দিতে প্রিমিয়াম কটন সুতায় বোনা কার্ডিগান। এতে আছে কাঠের ন্যাচারাল বোতাম যা দেখতে যেমন সুন্দর তেমনি ব্যবহারে সুবিধাজনক।",
    inStock: true
  },
  {
    id: 5,
    name: "Toddler Linen Blend Suspender Pant & Shirt Set",
    nameBn: "টডলার লিনেন সাসপেন্ডার প্যান্ট ও শার্ট সেট",
    category: "toddler",
    categoryName: "Toddler & Kids Dresses",
    price: 1650,
    originalPrice: 1950,
    discount: "15% OFF",
    rating: 4.8,
    reviewsCount: 23,
    isBestSeller: true,
    isNew: true,
    image: "https://images.unsplash.com/photo-1518831959646-742c3a14ebf7?auto=format&fit=crop&w=700&q=80",
    images: [
      "https://images.unsplash.com/photo-1518831959646-742c3a14ebf7?auto=format&fit=crop&w=700&q=80"
    ],
    sizes: ["1-2Y", "2-3Y", "3-4Y"],
    colors: ["Olive Green & Beige", "Classic Navy & White"],
    description: "যেকোনো উৎসব, জন্মদিন বা পারিবারিক অনুষ্ঠানে পরানোর জন্য একদম জেন্টলম্যান লুক দেবে এই সাসপেন্ডার সেট। ব্রিদেবল লিনেন-কটন ব্লেন্ড দীর্ঘ সময় পরিয়ে রাখলেও ঘাম জমবে না।",
    inStock: true
  },
  {
    id: 6,
    name: "Pastel Floral Cotton Baby Frock Dress",
    nameBn: "প্যাস্টেল ফ্লোরাল কটন বেবি ফ্রক ড্রেস",
    category: "toddler",
    categoryName: "Toddler & Kids Dresses",
    price: 1290,
    originalPrice: 1590,
    discount: "19% OFF",
    rating: 4.9,
    reviewsCount: 34,
    isBestSeller: true,
    isNew: true,
    image: "https://images.unsplash.com/photo-1519689680058-324335c77eba?auto=format&fit=crop&w=700&q=80",
    images: [
      "https://images.unsplash.com/photo-1519689680058-324335c77eba?auto=format&fit=crop&w=700&q=80"
    ],
    sizes: ["6-12M", "1-2Y", "2-3Y", "3-4Y"],
    colors: ["Blush Pink", "Lavender Cream", "Soft Peach"],
    description: "নরম ব্রিদেবল সুতি কাপড়ে তৈরি কিউট ফ্লোরাল ফ্রক ড্রেস। প্রতিদিনের ব্যবহার বা ছোট্ট অনুষ্ঠান—সব জায়গাতেই আপনার সোনামণিকে দারুণ মানাবে।",
    inStock: true
  },
  {
    id: 7,
    name: "Soft Sole Genuine Leather First Walkers",
    nameBn: "সফট সোল জেনুইন লেদার বেবি ফার্স্ট ওয়াকার শুজ",
    category: "shoes",
    categoryName: "Baby Shoes",
    price: 1100,
    originalPrice: 1350,
    discount: "19% OFF",
    rating: 4.9,
    reviewsCount: 47,
    isBestSeller: true,
    isNew: false,
    image: "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=700&q=80",
    images: [
      "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=700&q=80"
    ],
    sizes: ["0-6M (11cm)", "6-12M (12cm)", "12-18M (13cm)"],
    colors: ["Caramel Tan", "Snow White", "Rose Blush"],
    description: "শিশু যখন প্রথম পা ফেলতে শেখে, তখন পায়ের স্বাভাবিক হাড় গঠনে সাহায্য করে এই নরম নন-স্লিপ লেদার জুতা। পায়ে সহজে পরানো যায় কিন্তু সহজে খুলে পড়ে না।",
    inStock: true
  },
  {
    id: 8,
    name: "Non-Slip Breathable Cotton Baby Sneakers",
    nameBn: "নন-স্লিপ ব্রিদেবল কটন বেবি স্নিকার্স",
    category: "shoes",
    categoryName: "Baby Shoes",
    price: 890,
    originalPrice: 1150,
    discount: "23% OFF",
    rating: 4.8,
    reviewsCount: 31,
    isBestSeller: true,
    isNew: true,
    image: "https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?auto=format&fit=crop&w=700&q=80",
    images: [
      "https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?auto=format&fit=crop&w=700&q=80"
    ],
    sizes: ["0-6M (11cm)", "6-12M (12cm)", "12-18M (13cm)"],
    colors: ["Sky Blue", "Soft Cream", "Pastel Pink"],
    description: "হালকা ও আরামদায়ক কটন বেবি স্নিকার্স। এর নন-স্লিপ নরম সোল ঘর বা বাইরে চলাফেরায় বাবুর ছোট্ট পা সুরক্ষিত রাখে।",
    inStock: true
  },
  {
    id: 9,
    name: "Cute Velcro Soft Baby Sandals",
    nameBn: "কিউট ভেলক্রো সফট বেবি স্যান্ডেল",
    category: "shoes",
    categoryName: "Baby Shoes",
    price: 750,
    originalPrice: 950,
    discount: "21% OFF",
    rating: 4.8,
    reviewsCount: 25,
    isBestSeller: false,
    isNew: true,
    image: "https://images.unsplash.com/photo-1518831959646-742c3a14ebf7?auto=format&fit=crop&w=700&q=80",
    images: [
      "https://images.unsplash.com/photo-1518831959646-742c3a14ebf7?auto=format&fit=crop&w=700&q=80"
    ],
    sizes: ["6-12M (12cm)", "12-18M (13cm)", "18-24M (14cm)"],
    colors: ["Warm Beige", "Rose Pink", "Classic White"],
    description: "গরমের দিনে বাবুর পায়ে বাতাস চলাচল বজায় রাখতে দারুণ আরামদায়ক ভেলক্রো স্যান্ডেল। সহজে খোলার ও পরানোর সুবিধা রয়েছে।",
    inStock: true
  },
  {
    id: 10,
    name: "Cozy Fur-Lined Baby Winter Booties",
    nameBn: "কোজি ফার-লাইন্ড বেবি উইন্টার বুটিজ",
    category: "shoes",
    categoryName: "Baby Shoes",
    price: 950,
    originalPrice: 1200,
    discount: "21% OFF",
    rating: 4.9,
    reviewsCount: 39,
    isBestSeller: false,
    isNew: true,
    image: "https://images.unsplash.com/photo-1544717302-de2939b7ef71?auto=format&fit=crop&w=700&q=80",
    images: [
      "https://images.unsplash.com/photo-1544717302-de2939b7ef71?auto=format&fit=crop&w=700&q=80"
    ],
    sizes: ["0-6M (11cm)", "6-12M (12cm)", "12-18M (13cm)"],
    colors: ["Teddy Brown", "Snow White", "Soft Grey"],
    description: "শীতকালে বাবুর পা উষ্ণ ও আরামদায়ক রাখতে ভেতরে নরম ফারের লাইনিংযুক্ত উইন্টার বুটিজ। অ্যান্টি-স্লিপ সোলের কারণে হাঁটার সময় পিছলে যাওয়ার ভয় নেই।",
    inStock: true
  }
];

// Categories configuration (Baby Dresses & Shoes Only)
const categoriesData = [
  { id: "all", name: "সব ড্রেস ও জুতা", nameEn: "All Products", icon: "✨" },
  { id: "newborn", name: "নবজাতক ড্রেস (০-১২ মাস)", nameEn: "Newborn Dresses", icon: "🍼" },
  { id: "toddler", name: "টডলার ও কিডস ড্রেস", nameEn: "Toddler & Kids Dresses", icon: "👗" },
  { id: "shoes", name: "বেবি জুতা ও স্যান্ডেল", nameEn: "Baby Shoes", icon: "👟" }
];

// -------------------------------------------------------------
// Local Storage Helper Functions
// -------------------------------------------------------------

function migrateToDressAndShoesCatalogIfNeeded() {
  try {
    if (localStorage.getItem('eluno_catalog_version') === CATALOG_VERSION) {
      return;
    }

    // Update product catalog once to the baby dresses & shoes selection
    localStorage.setItem('eluno_products', JSON.stringify(defaultProductsData));

    // Refresh old non-dress/shoe storefront copy in cached settings while keeping store contact/PIN/images
    const rawSettings = localStorage.getItem('eluno_settings');
    if (rawSettings) {
      const parsed = JSON.parse(rawSettings);
      const updated = {
        ...parsed,
        heroBadge: DEFAULT_SETTINGS.heroBadge,
        heroSubtitle: DEFAULT_SETTINGS.heroSubtitle,
        heroBtn1: DEFAULT_SETTINGS.heroBtn1,
        heroBtn2: DEFAULT_SETTINGS.heroBtn2,
        promoBannerBadge: DEFAULT_SETTINGS.promoBannerBadge,
        promoBannerTitle: DEFAULT_SETTINGS.promoBannerTitle,
        promoBannerSubtitle: DEFAULT_SETTINGS.promoBannerSubtitle,
        catalogBadge: DEFAULT_SETTINGS.catalogBadge,
        catalogTitle: DEFAULT_SETTINGS.catalogTitle,
        catalogSubtitle: DEFAULT_SETTINGS.catalogSubtitle,
        footerAbout: DEFAULT_SETTINGS.footerAbout
      };
      localStorage.setItem('eluno_settings', JSON.stringify(updated));
    }

    localStorage.setItem('eluno_catalog_version', CATALOG_VERSION);
  } catch (err) {
    console.warn('Catalog migration warning:', err);
  }
}

migrateToDressAndShoesCatalogIfNeeded();

function getStoredProducts() {
  try {
    const raw = localStorage.getItem('eluno_products');
    if (!raw) {
      localStorage.setItem('eluno_products', JSON.stringify(defaultProductsData));
      return defaultProductsData;
    }
    return JSON.parse(raw);
  } catch (err) {
    console.error('Error reading eluno_products:', err);
    return defaultProductsData;
  }
}

function saveStoredProducts(products) {
  try {
    localStorage.setItem('eluno_products', JSON.stringify(products));
  } catch (err) {
    console.error('Error saving eluno_products:', err);
  }
}

const ADMIN_PIN_STORAGE_KEY = 'eluno_admin_pin';

function getStoredAdminPin() {
  try {
    const dedicated = localStorage.getItem(ADMIN_PIN_STORAGE_KEY);
    if (dedicated && String(dedicated).trim()) {
      return String(dedicated).trim();
    }
    const raw = localStorage.getItem('eluno_settings');
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && parsed.adminPin && String(parsed.adminPin).trim()) {
        return String(parsed.adminPin).trim();
      }
    }
  } catch (err) {
    console.error('Error reading admin pin:', err);
  }
  return String(DEFAULT_SETTINGS.adminPin || '1234').trim();
}

function saveStoredAdminPin(newPin) {
  const cleanPin = String(newPin || '').trim();
  if (!cleanPin) {
    return { ok: false, error: 'EMPTY_PIN' };
  }
  try {
    localStorage.setItem(ADMIN_PIN_STORAGE_KEY, cleanPin);
    const verified = localStorage.getItem(ADMIN_PIN_STORAGE_KEY);
    if (verified !== cleanPin) {
      return { ok: false, error: 'VERIFY_FAILED' };
    }
  } catch (err) {
    console.error('Error saving eluno_admin_pin:', err);
    return { ok: false, error: err && err.name ? err.name : 'STORAGE_ERROR' };
  }

  // Keep eluno_settings.adminPin in sync when possible (non-blocking if settings is full)
  let settingsSynced = true;
  try {
    const raw = localStorage.getItem('eluno_settings');
    const current = raw ? { ...DEFAULT_SETTINGS, ...JSON.parse(raw) } : { ...DEFAULT_SETTINGS };
    current.adminPin = cleanPin;
    localStorage.setItem('eluno_settings', JSON.stringify(current));
  } catch (err) {
    settingsSynced = false;
    console.warn('Could not sync adminPin inside eluno_settings (dedicated key saved):', err);
  }

  return { ok: true, pin: cleanPin, settingsSynced };
}

function clearStoredAdminPin() {
  try {
    localStorage.removeItem(ADMIN_PIN_STORAGE_KEY);
  } catch (err) {
    console.error('Error removing eluno_admin_pin:', err);
  }
}

function getStoredSettings() {
  const activePin = getStoredAdminPin();
  try {
    const raw = localStorage.getItem('eluno_settings');
    if (!raw) {
      const initial = { ...DEFAULT_SETTINGS, adminPin: activePin };
      try {
        localStorage.setItem('eluno_settings', JSON.stringify(initial));
      } catch (writeErr) {
        console.warn('Error initializing eluno_settings:', writeErr);
      }
      return initial;
    }
    return { ...DEFAULT_SETTINGS, ...JSON.parse(raw), adminPin: activePin };
  } catch (err) {
    console.error('Error reading eluno_settings:', err);
    return { ...DEFAULT_SETTINGS, adminPin: activePin };
  }
}

function saveStoredSettings(settings) {
  try {
    const safeSettings = {
      ...settings,
      adminPin: (settings && settings.adminPin && String(settings.adminPin).trim())
        ? String(settings.adminPin).trim()
        : getStoredAdminPin()
    };
    localStorage.setItem('eluno_settings', JSON.stringify(safeSettings));
    return { ok: true };
  } catch (err) {
    console.error('Error saving eluno_settings:', err);
    return {
      ok: false,
      error: err && err.name ? err.name : 'STORAGE_ERROR',
      isQuotaError: err && (err.name === 'QuotaExceededError' || err.code === 22 || err.code === 1014)
    };
  }
}

const DEFAULT_DEMO_ORDERS = [
  {
    orderId: "ELN-829104",
    orderDate: "২ নভেম্বর, ২০২৬",
    orderTime: "১০:৩০ AM",
    timestamp: Date.now() - 2 * 86400000,
    status: "Delivered",
    customer: {
      name: "ফারহানা সুলতানা",
      phone: "01711-223344",
      address: "বাড়ি ১২, রোড ৫, ধানমন্ডি, ঢাকা",
      deliveryZone: "inside",
      notes: "কলিং বেল না বাজিয়ে ফোন করবেন।"
    },
    payment: {
      method: "bkash",
      senderNumber: "01711223344",
      trxId: "9K4J7H290L",
      isConfirmed: true
    },
    items: [
      {
        id: 1,
        name: "Eluno Pure Organic Romper Set",
        nameBn: "ইলুনো পিওর অর্গানিক কটন রম্পার সেট (৩ পিস)",
        price: 1250,
        quantity: 2,
        size: "3-6M",
        color: "Soft Blue",
        image: "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=700&q=80"
      }
    ],
    subtotal: 2500,
    discount: 0,
    delivery: 0,
    grandTotal: 2500
  },
  {
    orderId: "ELN-619283",
    orderDate: "৩ নভেম্বর, ২০২৬",
    orderTime: "০২:১৫ PM",
    timestamp: Date.now() - 1 * 86400000,
    status: "Processing",
    customer: {
      name: "তানভীর হাসান",
      phone: "01822-334455",
      address: "ফ্ল্যাট ৪বি, ও আর নিজাম রোড, চট্টগ্রাম",
      deliveryZone: "outside",
      notes: ""
    },
    payment: {
      method: "cod",
      senderNumber: "",
      trxId: "",
      isConfirmed: false
    },
    items: [
      {
        id: 7,
        name: "Soft Sole Genuine Leather First Walkers",
        nameBn: "সফট সোল জেনুইন লেদার বেবি ফার্স্ট ওয়াকার শুজ",
        price: 1100,
        quantity: 1,
        size: "6-12M (12cm)",
        color: "Caramel Tan",
        image: "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=700&q=80"
      },
      {
        id: 2,
        name: "Pastel Cloud Baby Sleeping Suit",
        nameBn: "প্যাস্টেল ক্লাউড বেবি স্লিপিং স্যুট ড্রেস",
        price: 980,
        quantity: 1,
        size: "6-12M",
        color: "Cloud White",
        image: "https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?auto=format&fit=crop&w=700&q=80"
      }
    ],
    subtotal: 2080,
    discount: 0,
    delivery: 120,
    grandTotal: 2200
  },
  {
    orderId: "ELN-904128",
    orderDate: "৪ নভেম্বর, ২০২৬",
    orderTime: "০৯:০০ AM",
    timestamp: Date.now() - 3600000 * 3,
    status: "Pending",
    customer: {
      name: "নুসরাত জাহান",
      phone: "01933-445566",
      address: "সেক্টর ৭, উত্তরা, ঢাকা",
      deliveryZone: "inside",
      notes: "আজকেই ডেলিভারি পেলে ভালো হয়।"
    },
    payment: {
      method: "nagad",
      senderNumber: "01933445566",
      trxId: "NG72B4019M",
      isConfirmed: false
    },
    items: [
      {
        id: 6,
        name: "Pastel Floral Cotton Baby Frock Dress",
        nameBn: "প্যাস্টেল ফ্লোরাল কটন বেবি ফ্রক ড্রেস",
        price: 1290,
        quantity: 1,
        size: "1-2Y",
        color: "Blush Pink",
        image: "https://images.unsplash.com/photo-1519689680058-324335c77eba?auto=format&fit=crop&w=700&q=80"
      },
      {
        id: 8,
        name: "Non-Slip Breathable Cotton Baby Sneakers",
        nameBn: "নন-স্লিপ ব্রিদেবল কটন বেবি স্নিকার্স",
        price: 890,
        quantity: 1,
        size: "12-18M (13cm)",
        color: "Pastel Pink",
        image: "https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?auto=format&fit=crop&w=700&q=80"
      }
    ],
    subtotal: 2180,
    discount: 0,
    delivery: 60,
    grandTotal: 2240
  }
];

function getStoredOrders() {
  try {
    const raw = localStorage.getItem('eluno_orders');
    if (!raw) {
      localStorage.setItem('eluno_orders', JSON.stringify(DEFAULT_DEMO_ORDERS));
      return DEFAULT_DEMO_ORDERS;
    }
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : DEFAULT_DEMO_ORDERS;
  } catch (err) {
    console.error('Error reading eluno_orders:', err);
    return DEFAULT_DEMO_ORDERS;
  }
}

function saveStoredOrders(orders) {
  try {
    localStorage.setItem('eluno_orders', JSON.stringify(orders));
  } catch (err) {
    console.error('Error saving eluno_orders:', err);
  }
}

// Global reference for backward compatibility
const productsData = getStoredProducts();
