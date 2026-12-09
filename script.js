// ==================== VERIFIED LUXURY IMAGE POOLS (28+ UNIQUE HIGH-RES IMAGES) ====================
const IMAGE_POOLS = {
  watches: [
    "https://images.unsplash.com/photo-1523170335258-f5ed11844a49?auto=format&fit=crop&w=700&q=80",
    "https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&w=700&q=80",
    "https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3?auto=format&fit=crop&w=700&q=80",
    "https://images.unsplash.com/photo-1539874754764-5a96559165b0?auto=format&fit=crop&w=700&q=80",
    "https://images.unsplash.com/photo-1547996160-81dfa63595aa?auto=format&fit=crop&w=700&q=80",
    "https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?auto=format&fit=crop&w=700&q=80",
    "https://images.unsplash.com/photo-1542496658-e33a6d0d50f6?auto=format&fit=crop&w=700&q=80",
    "https://images.unsplash.com/photo-1587836374828-4dbafa94cf0e?auto=format&fit=crop&w=700&q=80",
    "https://images.unsplash.com/photo-1614164185128-e4ec99c436d7?auto=format&fit=crop&w=700&q=80",
    "https://images.unsplash.com/photo-1526045431048-f857369baa09?auto=format&fit=crop&w=700&q=80"
  ],
  rings: [
    "https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=700&q=80",
    "https://images.unsplash.com/photo-1603561591411-07134e71a2a9?auto=format&fit=crop&w=700&q=80",
    "https://images.unsplash.com/photo-1598560917505-59a3ad559071?auto=format&fit=crop&w=700&q=80",
    "https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?auto=format&fit=crop&w=700&q=80",
    "https://images.unsplash.com/photo-1589674781759-c21c37956a44?auto=format&fit=crop&w=700&q=80",
    "https://images.unsplash.com/photo-1602751584552-8ba73aad10e1?auto=format&fit=crop&w=700&q=80",
    "data:image/jpeg;base64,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",
    "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=700&q=80",
    "https://images.unsplash.com/photo-1629224316810-9d8805b95e76?auto=format&fit=crop&w=700&q=80"
  ],
  jewelry: [
    "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=700&q=80",
    "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=700&q=80",
    "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=700&q=80",
    "https://images.unsplash.com/photo-1611652022419-a9419f74343d?auto=format&fit=crop&w=700&q=80",
    "https://images.unsplash.com/photo-1573408301185-9146fe634ad0?auto=format&fit=crop&w=700&q=80",
    "https://images.unsplash.com/photo-1602173574767-37ac01994b2a?auto=format&fit=crop&w=700&q=80",
    "https://images.unsplash.com/photo-1630019852942-f89202989a59?auto=format&fit=crop&w=700&q=80",
    "https://images.unsplash.com/photo-1506630448388-4e683c67ddb0?auto=format&fit=crop&w=700&q=80",
    "https://images.unsplash.com/photo-1608042314453-ae338d80c427?auto=format&fit=crop&w=700&q=80"
  ]
};

// SVG Fallback generator if an external image fails to load
function getFallbackSvg(title) {
  const safeText = encodeURIComponent(title.slice(0, 22));
  return `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="600" height="600"><rect width="100%" height="100%" fill="%23F1ECE3"/><rect x="20" y="20" width="560" height="560" fill="none" stroke="%23C5A059" stroke-width="2"/><text x="50%" y="46%" fill="%23C5A059" font-family="serif" font-size="28" text-anchor="middle">◆ LUXORA ◆</text><text x="50%" y="55%" fill="%23121212" font-family="sans-serif" font-size="18" text-anchor="middle">${safeText}</text></svg>`;
}

// ==================== SUBCATEGORIES MAP ====================
const SUBCATEGORIES = {
  Soatlar: [
    "Erkaklar soatlari",
    "Ayollar soatlari",
    "Klassik soatlar",
    "Sport soatlari",
    "Smart soatlar",
    "Oltin va kumush rangli soatlar"
  ],
  Uzuklar: [
    "Oltin uzuklar",
    "Kumush uzuklar",
    "Olmosli uzuklar",
    "Erkaklar uzuklari",
    "Ayollar uzuklari",
    "Nikoh uzuklari"
  ],
  Taqinchoqlar: [
    "Zanjirlar",
    "Bilaguzuklar",
    "Marjonlar",
    "Sirg‘alar",
    "Kulonlar",
    "To‘plam taqinchoqlar"
  ]
};

// ==================== 64 AUTHENTIC LUXURY PRODUCTS ====================
const RAW_PRODUCTS = [
  // --- SOATLAR (22 ta) ---
  { name: "Geneve Royal Chronograph", cat: "Soatlar", sub: "Erkaklar soatlari", price: 4850000, discount: 15, rating: 4.9, isNew: true, material: "316L zanglamaydigan po‘lat, sapfir oyna" },
  { name: "Montblanc Heritage Executive", cat: "Soatlar", sub: "Erkaklar soatlari", price: 5400000, discount: 0, rating: 4.8, isNew: false, material: "Charm kamar, mexanik avtopodzavod" },
  { name: "Vacheron Noir Edition", cat: "Soatlar", sub: "Erkaklar soatlari", price: 6200000, discount: 20, rating: 5.0, isNew: true, material: "Qora PVD qoplama, suvga chidamli 10ATM" },
  { name: "Aurum Imperial Tourbillon", cat: "Soatlar", sub: "Erkaklar soatlari", price: 7900000, discount: 10, rating: 4.9, isNew: false, material: "18K oltin qoplama, skelet mexanizm" },

  { name: "Cartier Belle Époque Petite", cat: "Soatlar", sub: "Ayollar soatlari", price: 3950000, discount: 12, rating: 4.9, isNew: true, material: "Sadaf siferblat, atirgul oltin rang" },
  { name: "Lumina Pearl Slim Lady", cat: "Soatlar", sub: "Ayollar soatlari", price: 3200000, discount: 0, rating: 4.7, isNew: false, material: "Milanese oltin to‘r kamar, kvarts" },
  { name: "Aurelia Diamond Bezel", cat: "Soatlar", sub: "Ayollar soatlari", price: 5100000, discount: 18, rating: 5.0, isNew: true, material: "32 ta sirkoniy toshli bezak, sapfir" },
  { name: "Seraphina Rose Mesh", cat: "Soatlar", sub: "Ayollar soatlari", price: 2890000, discount: 0, rating: 4.8, isNew: false, material: "Yengil titan-po‘lat qotishma" },

  { name: "Patek Classic Ivory Dial", cat: "Soatlar", sub: "Klassik soatlar", price: 4600000, discount: 0, rating: 4.9, isNew: false, material: "Timsoh terisidan charm kamar, krem siferblat" },
  { name: "Breguet Tradition Minimal", cat: "Soatlar", sub: "Klassik soatlar", price: 3750000, discount: 15, rating: 4.8, isNew: false, material: "Ultra-yupqa korpus 6.5mm, Shveysariya kvarts" },
  { name: "Dresden Roman Numerals", cat: "Soatlar", sub: "Klassik soatlar", price: 3400000, discount: 0, rating: 4.7, isNew: true, material: "Rim raqamli klassik oq siferblat" },

  { name: "Apex Carbon Diver 300M", cat: "Soatlar", sub: "Sport soatlari", price: 4300000, discount: 22, rating: 4.8, isNew: true, material: "Keramik bezel, 300m suv o‘tkazmaslik" },
  { name: "Veloce Tachymeter Pro", cat: "Soatlar", sub: "Sport soatlari", price: 3980000, discount: 10, rating: 4.7, isNew: false, material: "Kauchuk sport kamar, xronograf" },
  { name: "Titan Regatta Yacht Master", cat: "Soatlar", sub: "Sport soatlari", price: 5250000, discount: 0, rating: 4.9, isNew: false, material: "Titan korpus, tungi lyuminestsent strelkalar" },

  { name: "Luxora Horizon AMOLED Ultra", cat: "Soatlar", sub: "Smart soatlar", price: 3650000, discount: 15, rating: 4.9, isNew: true, material: "Sapfir AMOLED ekran, ECG, 14 kun batareya" },
  { name: "Chronos Smart Gold Edition", cat: "Soatlar", sub: "Smart soatlar", price: 4100000, discount: 20, rating: 4.8, isNew: true, material: "Oltin rang po‘lat korpus, NFC va qo‘ng‘iroqlar" },
  { name: "Nova Fit Titanium Smart", cat: "Soatlar", sub: "Smart soatlar", price: 2950000, discount: 0, rating: 4.6, isNew: false, material: "GPS, pulsometr, charm va silikon kamar" },

  { name: "Sovereign Two-Tone Gold & Silver", cat: "Soatlar", sub: "Oltin va kumush rangli soatlar", price: 4950000, discount: 12, rating: 4.9, isNew: false, material: "Oltin va kumush rangli po‘lat bilaguzuk" },
  { name: "Imperial 24K Gold Plated Watch", cat: "Soatlar", sub: "Oltin va kumush rangli soatlar", price: 5800000, discount: 25, rating: 5.0, isNew: true, material: "To‘liq oltin PVD qoplama, sana ko‘rsatkichi" },
  { name: "Argentum Sterling Steel Chrono", cat: "Soatlar", sub: "Oltin va kumush rangli soatlar", price: 3550000, discount: 0, rating: 4.8, isNew: false, material: "Yaltiroq kumush rang 904L po‘lat" },
  { name: "Bicolor Jubilee Datejust", cat: "Soatlar", sub: "Oltin va kumush rangli soatlar", price: 5350000, discount: 14, rating: 4.9, isNew: false, material: "Jubilee zanjirli ikki rangli korpus" },
  { name: "Solaris Champagne Dial", cat: "Soatlar", sub: "Oltin va kumush rangli soatlar", price: 4450000, discount: 0, rating: 4.8, isNew: false, material: "Shampan rangli siferblat, sapfir shisha" },

  // --- UZUKLAR (21 ta) ---
  { name: "585 Proba Klassik Oltin Uzuk", cat: "Uzuklar", sub: "Oltin uzuklar", price: 3850000, discount: 10, rating: 4.9, isNew: true, material: "585 probali sariq oltin, 4.2 gramm" },
  { name: "750 Proba Royal Signet Gold", cat: "Uzuklar", sub: "Oltin uzuklar", price: 6400000, discount: 15, rating: 5.0, isNew: false, material: "750 probali quyma oltin, qo‘l mehnati" },
  { name: "Atirgul Oltin Nafis Uzuk", cat: "Uzuklar", sub: "Oltin uzuklar", price: 3450000, discount: 0, rating: 4.8, isNew: false, material: "585 probali pushti (rose) oltin" },
  { name: "Florentine Naqshli Oltin Uzuk", cat: "Uzuklar", sub: "Oltin uzuklar", price: 4200000, discount: 18, rating: 4.9, isNew: true, material: "Italyan o‘ymakorlik naqshli 585 oltin" },

  { name: "925 Proba Rodiy Kumush Uzuk", cat: "Uzuklar", sub: "Kumush uzuklar", price: 890000, discount: 0, rating: 4.7, isNew: false, material: "925 probali kumush, qoraymaydigan rodiy qoplama" },
  { name: "Sterling Twist Minimal Ring", cat: "Uzuklar", sub: "Kumush uzuklar", price: 760000, discount: 15, rating: 4.8, isNew: true, material: "925 probali kumush, zamonaviy burama dizayn" },
  { name: "Venice Silver & Sapphire", cat: "Uzuklar", sub: "Kumush uzuklar", price: 1250000, discount: 10, rating: 4.9, isNew: false, material: "925 kumush va tabiiy ko‘k sapfir ko‘z" },

  { name: "Solitaire Brilliance 0.5ct", cat: "Uzuklar", sub: "Olmosli uzuklar", price: 11500000, discount: 20, rating: 5.0, isNew: true, material: "750 oq oltin, GIA sertifikatli 0.5 karat olmos" },
  { name: "Eternity Halo Diamond Ring", cat: "Uzuklar", sub: "Olmosli uzuklar", price: 9800000, discount: 15, rating: 5.0, isNew: true, material: "585 oq oltin, 18 ta mayda olmos toshlar" },
  { name: "Princess Cut Royal Diamond", cat: "Uzuklar", sub: "Olmosli uzuklar", price: 13200000, discount: 12, rating: 5.0, isNew: false, material: "Platina 950 va kvadrat kesimli olmos" },
  { name: "Celestial Star Diamond Band", cat: "Uzuklar", sub: "Olmosli uzuklar", price: 7600000, discount: 0, rating: 4.9, isNew: false, material: "585 sariq oltin va olmos yo‘lakchasi" },

  { name: "Ottoman Onyx Erkaklar Uzugi", cat: "Uzuklar", sub: "Erkaklar uzuklari", price: 2950000, discount: 15, rating: 4.9, isNew: true, material: "925 kumush, 585 oltin bezak va qora oniks tosh" },
  { name: "Sultan Muhrdor Erkaklar Uzugi", cat: "Uzuklar", sub: "Erkaklar uzuklari", price: 4700000, discount: 0, rating: 4.8, isNew: false, material: "585 oltin va kumush uyg‘unligi, gravyura" },
  { name: "Black Carbon & Gold Signet", cat: "Uzuklar", sub: "Erkaklar uzuklari", price: 3300000, discount: 10, rating: 4.8, isNew: false, material: "Titan va 18K oltin chiziqli erkaklar uzugi" },

  { name: "Grace Butterfly Ayollar Uzugi", cat: "Uzuklar", sub: "Ayollar uzuklari", price: 2450000, discount: 12, rating: 4.9, isNew: true, material: "585 oltin, yaltiroq fianit toshlar" },
  { name: "Flora Pearl & Gold Ring", cat: "Uzuklar", sub: "Ayollar uzuklari", price: 2780000, discount: 0, rating: 4.8, isNew: false, material: "Tabiiy dengiz marvaridi va 585 oltin" },
  { name: "Camellia Velvet Crown Ring", cat: "Uzuklar", sub: "Ayollar uzuklari", price: 3150000, discount: 20, rating: 4.9, isNew: false, material: "Toj shaklidagi nozik ayollar uzugi" },

  { name: "Klassik Silliq Nikoh Uzugi (Juftlik)", cat: "Uzuklar", sub: "Nikoh uzuklari", price: 5600000, discount: 15, rating: 5.0, isNew: true, material: "585 probali Yevropa standarti juft uzuklar" },
  { name: "Forever Love Oq va Sariq Oltin", cat: "Uzuklar", sub: "Nikoh uzuklari", price: 6900000, discount: 10, rating: 5.0, isNew: false, material: "Ikki rangli 585 oltin, ichki qismida gravyura" },
  { name: "Diamond Harmony Nikoh Uzugi", cat: "Uzuklar", sub: "Nikoh uzuklari", price: 8200000, discount: 18, rating: 5.0, isNew: true, material: "Ayollar uzugida olmos ko‘zli juft nikoh uzugi" },
  { name: "Platinum Comfort Fit Wedding Band", cat: "Uzuklar", sub: "Nikoh uzuklari", price: 7400000, discount: 0, rating: 4.9, isNew: false, material: "950 probali platina, barmoqqa qulay shakl" },

  // --- TAQINCHOQLAR (21 ta) ---
  { name: "Bismark 585 Oltin Zanjir", cat: "Taqinchoqlar", sub: "Zanjirlar", price: 7800000, discount: 12, rating: 5.0, isNew: true, material: "585 probali oltin, 12.5 gramm, mustahkam qulf" },
  { name: "Milano Rope Oltin Zanjir", cat: "Taqinchoqlar", sub: "Zanjirlar", price: 4950000, discount: 0, rating: 4.8, isNew: false, material: "585 probali buralma italyan zanjiri" },
  { name: "925 Kumush Kubik Zanjir", cat: "Taqinchoqlar", sub: "Zanjirlar", price: 1450000, discount: 15, rating: 4.7, isNew: false, material: "925 probali rodiy qoplamali kumush" },
  { name: "Venetian Box Nozik Zanjir", cat: "Taqinchoqlar", sub: "Zanjirlar", price: 2650000, discount: 0, rating: 4.9, isNew: true, material: "585 oltin, 45 sm uzunlik" },

  { name: "Tennis Brilliance Bilaguzuk", cat: "Taqinchoqlar", sub: "Bilaguzuklar", price: 6850000, discount: 20, rating: 5.0, isNew: true, material: "585 oq oltin, bir qator yaltiroq toshlar" },
  { name: "Cartier Style Gold Bangle", cat: "Taqinchoqlar", sub: "Bilaguzuklar", price: 5400000, discount: 14, rating: 4.9, isNew: true, material: "585 sariq oltin, vintli qulflash mexanizmi" },
  { name: "Charm Clover Oltin Bilaguzuk", cat: "Taqinchoqlar", sub: "Bilaguzuklar", price: 3600000, discount: 0, rating: 4.8, isNew: false, material: "Qora sadaf va 585 oltin bezakli" },
  { name: "Royal Leather & Gold Men Bracelet", cat: "Taqinchoqlar", sub: "Bilaguzuklar", price: 2150000, discount: 10, rating: 4.7, isNew: false, material: "Tabiiy charm va 585 oltin qisqich" },

  { name: "Akoya Tabiiy Marvarid Marjon", cat: "Taqinchoqlar", sub: "Marjonlar", price: 4800000, discount: 16, rating: 5.0, isNew: true, material: "Saralangan tabiiy marvaridlar, 585 oltin qulf" },
  { name: "Cleopatra 585 Oltin Marjon", cat: "Taqinchoqlar", sub: "Marjonlar", price: 8900000, discount: 12, rating: 4.9, isNew: false, material: "585 probali quyma oltin, kechki liboslar uchun" },
  { name: "Emerald Drop Kechki Marjon", cat: "Taqinchoqlar", sub: "Marjonlar", price: 6200000, discount: 0, rating: 4.9, isNew: false, material: "Zumrad rangli kristal va 585 oltin" },

  { name: "Diamond Stud Klassik Sirg‘alar", cat: "Taqinchoqlar", sub: "Sirg‘alar", price: 4750000, discount: 15, rating: 5.0, isNew: true, material: "585 oq oltin, 0.30 karat juft olmos" },
  { name: "Royal Chandelier Oltin Sirg‘a", cat: "Taqinchoqlar", sub: "Sirg‘alar", price: 3900000, discount: 0, rating: 4.8, isNew: false, material: "585 sariq oltin, osilma nafis dizayn" },
  { name: "Hoop Gold 585 Halqa Sirg‘alar", cat: "Taqinchoqlar", sub: "Sirg‘alar", price: 2400000, discount: 18, rating: 4.8, isNew: true, material: "Yengil va qulay ingliz qulfli oltin sirg‘a" },
  { name: "Pearl Elegance Kumush Sirg‘a", cat: "Taqinchoqlar", sub: "Sirg‘alar", price: 980000, discount: 0, rating: 4.7, isNew: false, material: "925 kumush va marvarid tomchisi" },

  { name: "Heart of Gold 585 Kulon", cat: "Taqinchoqlar", sub: "Kulonlar", price: 1850000, discount: 10, rating: 4.9, isNew: false, material: "585 oltin yurakcha shaklidagi kulon" },
  { name: "Crescent Moon & Star Kulon", cat: "Taqinchoqlar", sub: "Kulonlar", price: 2100000, discount: 15, rating: 4.9, isNew: true, material: "585 oltin, fianit toshlar bilan bezatilgan" },
  { name: "Sapphire Teardrop Kulon", cat: "Taqinchoqlar", sub: "Kulonlar", price: 3250000, discount: 0, rating: 4.8, isNew: false, material: "Tabiiy ko‘k sapfir va 585 oq oltin" },

  { name: "Versailles Kelinlik To‘plami (4 qismli)", cat: "Taqinchoqlar", sub: "To‘plam taqinchoqlar", price: 14500000, discount: 22, rating: 5.0, isNew: true, material: "Marjon, sirg‘a, bilaguzuk va uzuk (585 oltin)" },
  { name: "Ruby Empress Zargarlik To‘plami", cat: "Taqinchoqlar", sub: "To‘plam taqinchoqlar", price: 9400000, discount: 15, rating: 4.9, isNew: false, material: "Yoqut toshli sirg‘a, uzuk va kulon to‘plami" },
  { name: "Silver & Pearl Klassik To‘plam", cat: "Taqinchoqlar", sub: "To‘plam taqinchoqlar", price: 2350000, discount: 20, rating: 4.8, isNew: true, material: "925 kumush va tabiiy marvaridli 3 qismli to‘plam" }
];

// Build full product objects with unique matched images
const PRODUCTS = RAW_PRODUCTS.map((item, idx) => {
  let pool = IMAGE_POOLS.jewelry;
  if (item.cat === "Soatlar") pool = IMAGE_POOLS.watches;
  else if (item.cat === "Uzuklar") pool = IMAGE_POOLS.rings;

  const img = pool[idx % pool.length];
  const finalPrice = item.discount > 0
    ? Math.round((item.price * (100 - item.discount)) / 100 / 1000) * 1000
    : item.price;

  return {
    id: idx + 1,
    name: item.name,
    category: item.cat,
    subcategory: item.sub,
    originalPrice: item.price,
    price: finalPrice,
    discount: item.discount,
    rating: item.rating,
    isNew: item.isNew,
    material: item.material,
    image: img,
    description: `${item.name} — LUXORA eksklyuziv kolleksiyasining yorqin namunasi. ${item.material}. Har bir buyum maxsus baxmal sovg‘a qutisi va rasmiy sifat sertifikati bilan taqdim etiladi.`
  };
});

// ==================== STATE MANAGEMENT (LOCALSTORAGE) ====================
let state = {
  cart: JSON.parse(localStorage.getItem("luxora_cart")) || [],
  wishlist: JSON.parse(localStorage.getItem("luxora_wishlist")) || [],
  users: JSON.parse(localStorage.getItem("luxora_users")) || [],
  currentUser: JSON.parse(localStorage.getItem("luxora_current_user")) || null,
  selectedCategory: "Hammasi",
  selectedSubcategory: "Hammasi",
  searchQuery: "",
  sortBy: "default"
};

function saveState() {
  localStorage.setItem("luxora_cart", JSON.stringify(state.cart));
  localStorage.setItem("luxora_wishlist", JSON.stringify(state.wishlist));
  localStorage.setItem("luxora_users", JSON.stringify(state.users));
  localStorage.setItem("luxora_current_user", JSON.stringify(state.currentUser));
}

function formatPrice(num) {
  return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ") + " so‘m";
}

function showToast(message) {
  const container = document.getElementById("toastContainer");
  const toast = document.createElement("div");
  toast.className = "toast";
  toast.innerHTML = `<i class="fa-solid fa-gem" style="color:#C5A059;"></i><span>${message}</span>`;
  container.appendChild(toast);
  setTimeout(() => {
    toast.style.opacity = "0";
    toast.style.transform = "translateY(10px)";
    setTimeout(() => toast.remove(), 300);
  }, 3000);
}

// ==================== PRODUCT CARD TEMPLATE ====================
function createProductCardHTML(product) {
  const isWished = state.wishlist.includes(product.id);
  const fallback = getFallbackSvg(product.name).replace(/"/g, "&quot;");

  return `
    <article class="product-card" data-id="${product.id}">
      <div class="product-img-wrap">
        <div class="product-badges">
          ${product.discount > 0 ? `<span class="badge-discount">-${product.discount}%</span>` : ""}
          ${product.isNew ? `<span class="badge-new">YANGI</span>` : ""}
        </div>
        <button class="wishlist-card-btn ${isWished ? "active" : ""}" data-action="toggle-wishlist" data-id="${product.id}" title="Sevimlilarga qo‘shish">
          <i class="${isWished ? "fa-solid" : "fa-regular"} fa-heart"></i>
        </button>
        <img
          src="${product.image}"
          alt="${product.name}"
          loading="lazy"
          data-action="zoom-image"
          data-id="${product.id}"
          onerror="this.onerror=null;this.src='${fallback}';"
        />
      </div>
      <div class="product-info">
        <span class="product-cat-label">${product.category} • ${product.subcategory}</span>
        <h3 class="product-title">${product.name}</h3>
        <div class="product-rating">
          <i class="fa-solid fa-star"></i>
          <strong>${product.rating.toFixed(1)}</strong>
          <span>(Sertifikatlangan)</span>
        </div>
        <div class="product-price-row">
          <span class="price-current">${formatPrice(product.price)}</span>
          ${product.discount > 0 ? `<span class="price-old">${formatPrice(product.originalPrice)}</span>` : ""}
        </div>
        <div class="product-actions">
          <button class="btn-card-detail" data-action="view-detail" data-id="${product.id}">Batafsil</button>
          <button class="btn-card-cart" data-action="add-cart" data-id="${product.id}">
            <i class="fa-solid fa-bag-shopping"></i> Savatchaga
          </button>
        </div>
      </div>
    </article>
  `;
}

// ==================== RENDER SECTIONS ====================
function renderNewArrivals() {
  const track = document.getElementById("newArrivalsTrack");
  const newItems = PRODUCTS.filter((p) => p.isNew).slice(0, 12);
  track.innerHTML = newItems.map(createProductCardHTML).join("");
}

function renderDiscounts() {
  const grid = document.getElementById("discountsGrid");
  const discounted = PRODUCTS.filter((p) => p.discount >= 15).slice(0, 8);
  grid.innerHTML = discounted.map(createProductCardHTML).join("");
}

function renderSubcategoryChips() {
  const container = document.getElementById("subcategoryChips");
  if (state.selectedCategory === "Hammasi") {
    container.innerHTML = "";
    return;
  }
  const subs = SUBCATEGORIES[state.selectedCategory] || [];
  container.innerHTML = `
    <button class="sub-chip ${state.selectedSubcategory === "Hammasi" ? "active" : ""}" data-sub="Hammasi">Barcha ${state.selectedCategory.toLowerCase()}</button>
    ${subs
      .map(
        (sub) =>
          `<button class="sub-chip ${state.selectedSubcategory === sub ? "active" : ""}" data-sub="${sub}">${sub}</button>`
      )
      .join("")}
  `;
}

function renderCatalog() {
  let filtered = [...PRODUCTS];

  if (state.selectedCategory !== "Hammasi") {
    filtered = filtered.filter((p) => p.category === state.selectedCategory);
  }
  if (state.selectedSubcategory !== "Hammasi") {
    filtered = filtered.filter((p) => p.subcategory === state.selectedSubcategory);
  }
  if (state.searchQuery.trim() !== "") {
    const q = state.searchQuery.toLowerCase().trim();
    filtered = filtered.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.subcategory.toLowerCase().includes(q) ||
        p.material.toLowerCase().includes(q)
    );
  }

  // Sorting
  if (state.sortBy === "price-asc") {
    filtered.sort((a, b) => a.price - b.price);
  } else if (state.sortBy === "price-desc") {
    filtered.sort((a, b) => b.price - a.price);
  } else if (state.sortBy === "rating-desc") {
    filtered.sort((a, b) => b.rating - a.rating);
  } else if (state.sortBy === "discount-desc") {
    filtered.sort((a, b) => b.discount - a.discount);
  }

  const grid = document.getElementById("productsGrid");
  const countText = document.getElementById("resultsCountText");
  const resetBtn = document.getElementById("resetFiltersBtn");

  const hasActiveFilter =
    state.selectedCategory !== "Hammasi" ||
    state.selectedSubcategory !== "Hammasi" ||
    state.searchQuery.trim() !== "" ||
    state.sortBy !== "default";

  resetBtn.style.display = hasActiveFilter ? "inline-block" : "none";
  countText.textContent = `${filtered.length} ta mahsulot ko‘rsatilmoqda`;

  if (filtered.length === 0) {
    grid.innerHTML = `
      <div class="empty-state" style="grid-column: 1 / -1;">
        <i class="fa-solid fa-magnifying-glass"></i>
        <h3>Hech qanday mahsulot topilmadi</h3>
        <p>Qidiruv so‘zini o‘zgartiring yoki filtrlarni tozalang.</p>
      </div>
    `;
    return;
  }

  grid.innerHTML = filtered.map(createProductCardHTML).join("");
}

// ==================== CART & WISHLIST LOGIC ====================
function updateBadges() {
  const totalCartItems = state.cart.reduce((sum, item) => sum + item.qty, 0);
  document.getElementById("cartCount").textContent = totalCartItems;
  document.getElementById("wishlistCount").textContent = state.wishlist.length;
}

function addToCart(productId, qty = 1) {
  const product = PRODUCTS.find((p) => p.id === productId);
  if (!product) return;

  const existing = state.cart.find((item) => item.id === productId);
  if (existing) {
    existing.qty += qty;
  } else {
    state.cart.push({ id: productId, qty });
  }
  saveState();
  updateBadges();
  renderCartDrawer();
  showToast(`"${product.name}" savatchaga qo‘shildi!`);
}

function updateCartQty(productId, delta) {
  const item = state.cart.find((i) => i.id === productId);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) {
    state.cart = state.cart.filter((i) => i.id !== productId);
  }
  saveState();
  updateBadges();
  renderCartDrawer();
}

function removeFromCart(productId) {
  state.cart = state.cart.filter((i) => i.id !== productId);
  saveState();
  updateBadges();
  renderCartDrawer();
  showToast("Mahsulot savatchadan o‘chirildi");
}

function getCartTotal() {
  return state.cart.reduce((sum, item) => {
    const prod = PRODUCTS.find((p) => p.id === item.id);
    return sum + (prod ? prod.price * item.qty : 0);
  }, 0);
}

function renderCartDrawer() {
  const container = document.getElementById("cartItemsContainer");
  const footer = document.getElementById("cartFooter");

  if (state.cart.length === 0) {
    container.innerHTML = `
      <div class="empty-state">
        <i class="fa-solid fa-bag-shopping"></i>
        <h4>Savatchangiz hozircha bo‘sh</h4>
        <p>Katalogdan o‘zingizga yoqqan hashamatli aksessuarlarni tanlang.</p>
      </div>
    `;
    footer.style.display = "none";
    return;
  }

  footer.style.display = "block";
  container.innerHTML = state.cart
    .map((item) => {
      const p = PRODUCTS.find((prod) => prod.id === item.id);
      if (!p) return "";
      const fallback = getFallbackSvg(p.name).replace(/"/g, "&quot;");
      return `
        <div class="drawer-item">
          <img src="${p.image}" alt="${p.name}" onerror="this.onerror=null;this.src='${fallback}';" />
          <div class="drawer-item-info">
            <h4>${p.name}</h4>
            <div class="drawer-item-price">${formatPrice(p.price * item.qty)}</div>
            <div class="qty-controls">
              <button class="qty-btn" data-cart-qty="${p.id}" data-delta="-1">−</button>
              <span>${item.qty}</span>
              <button class="qty-btn" data-cart-qty="${p.id}" data-delta="1">+</button>
            </div>
          </div>
          <button class="remove-item-btn" data-cart-remove="${p.id}" title="O‘chirish">
            <i class="fa-solid fa-trash-can"></i>
          </button>
        </div>
      `;
    })
    .join("");

  document.getElementById("cartTotalPrice").textContent = formatPrice(getCartTotal());
}

function toggleWishlist(productId) {
  const product = PRODUCTS.find((p) => p.id === productId);
  if (!product) return;

  if (state.wishlist.includes(productId)) {
    state.wishlist = state.wishlist.filter((id) => id !== productId);
    showToast(`"${product.name}" sevimlilardan olib tashlandi`);
  } else {
    state.wishlist.push(productId);
    showToast(`"${product.name}" sevimlilarga qo‘shildi ❤️`);
  }

  saveState();
  updateBadges();
  renderCatalog();
  renderNewArrivals();
  renderDiscounts();
  renderWishlistDrawer();
}

function renderWishlistDrawer() {
  const container = document.getElementById("wishlistItemsContainer");
  if (state.wishlist.length === 0) {
    container.innerHTML = `
      <div class="empty-state">
        <i class="fa-regular fa-heart"></i>
        <h4>Sevimlilar ro‘yxati bo‘sh</h4>
        <p>Yoqtirgan mahsulotlaringizdagi yurakcha belgisini bosing.</p>
      </div>
    `;
    return;
  }

  container.innerHTML = state.wishlist
    .map((id) => {
      const p = PRODUCTS.find((prod) => prod.id === id);
      if (!p) return "";
      const fallback = getFallbackSvg(p.name).replace(/"/g, "&quot;");
      return `
        <div class="drawer-item">
          <img src="${p.image}" alt="${p.name}" onerror="this.onerror=null;this.src='${fallback}';" />
          <div class="drawer-item-info">
            <h4>${p.name}</h4>
            <div class="drawer-item-price">${formatPrice(p.price)}</div>
            <button class="btn-card-cart" style="margin-top:8px;" data-action="add-cart" data-id="${p.id}">
              <i class="fa-solid fa-bag-shopping"></i> Savatchaga qo‘shish
            </button>
          </div>
          <button class="remove-item-btn" data-action="toggle-wishlist" data-id="${p.id}" title="O‘chirish">
            <i class="fa-solid fa-xmark"></i>
          </button>
        </div>
      `;
    })
    .join("");
}

// ==================== PRODUCT DETAIL & IMAGE ZOOM ====================
function openProductDetail(productId) {
  const p = PRODUCTS.find((item) => item.id === productId);
  if (!p) return;
  const fallback = getFallbackSvg(p.name).replace(/"/g, "&quot;");
  const isWished = state.wishlist.includes(p.id);

  document.getElementById("productDetailContent").innerHTML = `
    <div class="detail-img-box">
      <img
        src="${p.image}"
        alt="${p.name}"
        data-action="zoom-image"
        data-id="${p.id}"
        onerror="this.onerror=null;this.src='${fallback}';"
      />
      <span class="zoom-hint"><i class="fa-solid fa-magnifying-glass-plus"></i> Kattalashtirish uchun bosing</span>
    </div>
    <div>
      <span class="section-tag">${p.category} • ${p.subcategory}</span>
      <h2 style="font-size:2rem; margin:6px 0 10px;">${p.name}</h2>
      <div class="product-rating">
        <i class="fa-solid fa-star"></i>
        <strong>${p.rating.toFixed(1)} / 5.0</strong>
        <span>• Rasmiy kafolatli mahsulot</span>
      </div>
      <div class="product-price-row" style="margin:14px 0;">
        <span class="price-current" style="font-size:1.45rem;">${formatPrice(p.price)}</span>
        ${p.discount > 0 ? `<span class="price-old">${formatPrice(p.originalPrice)}</span>` : ""}
      </div>
      <p style="color:#68635B; font-size:0.95rem;">${p.description}</p>
      <ul class="detail-specs">
        <li><strong>Material:</strong> ${p.material}</li>
        <li><strong>Holati:</strong> Sotuvda mavjud (Baxmal sovg‘a qutisida)</li>
        <li><strong>Yetkazib berish:</strong> O‘zbekiston bo‘ylab tezkor kuryer</li>
      </ul>
      <div style="display:flex; gap:12px; flex-wrap:wrap;">
        <button class="btn btn-gold" data-action="add-cart" data-id="${p.id}">
          <i class="fa-solid fa-bag-shopping"></i> Savatchaga qo‘shish
        </button>
        <button class="btn btn-dark" data-action="toggle-wishlist" data-id="${p.id}">
          <i class="${isWished ? "fa-solid" : "fa-regular"} fa-heart"></i> ${isWished ? "Sevimlilarda" : "Sevimlilarga"}
        </button>
      </div>
    </div>
  `;

  openModal("productModal");
}

function openImageZoom(productId) {
  const p = PRODUCTS.find((item) => item.id === productId);
  if (!p) return;
  const imgEl = document.getElementById("zoomedImage");
  imgEl.src = p.image;
  imgEl.onerror = function () {
    this.onerror = null;
    this.src = getFallbackSvg(p.name);
  };
  document.getElementById("zoomedCaption").textContent = `${p.name} — ${formatPrice(p.price)}`;
  openModal("imageZoomModal");
}

// ==================== AUTHENTICATION (LOCALSTORAGE DEMO) ====================
function updateAuthUI() {
  const btnText = document.getElementById("authBtnText");
  const profileView = document.getElementById("userProfileView");
  const formsWrapper = document.getElementById("authFormsWrapper");

  if (state.currentUser) {
    btnText.textContent = state.currentUser.firstName;
    profileView.style.display = "block";
    formsWrapper.style.display = "none";
    document.getElementById("profileAvatar").textContent = state.currentUser.firstName.charAt(0).toUpperCase();
    document.getElementById("profileFullName").textContent = `${state.currentUser.firstName} ${state.currentUser.lastName}`;
    document.getElementById("profileEmail").textContent = state.currentUser.email;
    document.getElementById("profilePhone").textContent = state.currentUser.phone;
  } else {
    btnText.textContent = "Kirish / Ro‘yxatdan o‘tish";
    profileView.style.display = "none";
    formsWrapper.style.display = "block";
  }
}

function showAuthAlert(msg, type = "error") {
  const alertEl = document.getElementById("authAlert");
  alertEl.textContent = msg;
  alertEl.className = `auth-alert ${type}`;
  alertEl.style.display = "block";
}

// ==================== MODAL HELPERS ====================
function openModal(id) {
  const el = document.getElementById(id);
  if (el) el.classList.add("open");
}

function closeModal(id) {
  const el = document.getElementById(id);
  if (el) el.classList.remove("open");
}

// ==================== EVENT LISTENERS ====================
document.addEventListener("DOMContentLoaded", () => {
  renderNewArrivals();
  renderSubcategoryChips();
  renderCatalog();
  renderDiscounts();
  updateBadges();
  renderCartDrawer();
  renderWishlistDrawer();
  updateAuthUI();

  // Sticky navbar shadow on scroll
  window.addEventListener("scroll", () => {
    const navbar = document.getElementById("navbar");
    if (window.scrollY > 20) navbar.classList.add("scrolled");
    else navbar.classList.remove("scrolled");
  });

  // Mobile Hamburger Menu
  const hamburgerBtn = document.getElementById("hamburgerBtn");
  const navLinks = document.getElementById("navLinks");
  hamburgerBtn.addEventListener("click", () => {
    navLinks.classList.toggle("mobile-open");
  });

  // Navbar Links & Category Navigation
  document.querySelectorAll(".nav-link").forEach((link) => {
    link.addEventListener("click", () => {
      document.querySelectorAll(".nav-link").forEach((l) => l.classList.remove("active"));
      link.classList.add("active");
      navLinks.classList.remove("mobile-open");

      const cat = link.getAttribute("data-category");
      if (cat) {
        state.selectedCategory = cat;
        state.selectedSubcategory = "Hammasi";
        document.querySelectorAll(".cat-tab").forEach((t) => {
          t.classList.toggle("active", t.getAttribute("data-cat") === cat);
        });
        renderSubcategoryChips();
        renderCatalog();
      }
    });
  });

  // Footer category shortcuts
  document.querySelectorAll("[data-footer-cat]").forEach((el) => {
    el.addEventListener("click", () => {
      const cat = el.getAttribute("data-footer-cat");
      state.selectedCategory = cat;
      state.selectedSubcategory = "Hammasi";
      document.querySelectorAll(".cat-tab").forEach((t) => {
        t.classList.toggle("active", t.getAttribute("data-cat") === cat);
      });
      renderSubcategoryChips();
      renderCatalog();
    });
  });

  // Main Category Tabs
  document.getElementById("mainCategoryTabs").addEventListener("click", (e) => {
    const btn = e.target.closest(".cat-tab");
    if (!btn) return;
    document.querySelectorAll(".cat-tab").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    state.selectedCategory = btn.getAttribute("data-cat");
    state.selectedSubcategory = "Hammasi";
    renderSubcategoryChips();
    renderCatalog();
  });

  // Subcategory Chips
  document.getElementById("subcategoryChips").addEventListener("click", (e) => {
    const chip = e.target.closest(".sub-chip");
    if (!chip) return;
    state.selectedSubcategory = chip.getAttribute("data-sub");
    renderSubcategoryChips();
    renderCatalog();
  });

  // Search Input
  const searchInput = document.getElementById("searchInput");
  const clearSearchBtn = document.getElementById("clearSearchBtn");
  searchInput.addEventListener("input", (e) => {
    state.searchQuery = e.target.value;
    clearSearchBtn.style.display = state.searchQuery ? "inline-block" : "none";
    renderCatalog();
  });

  clearSearchBtn.addEventListener("click", () => {
    searchInput.value = "";
    state.searchQuery = "";
    clearSearchBtn.style.display = "none";
    renderCatalog();
  });

  // Sort Select
  document.getElementById("sortSelect").addEventListener("change", (e) => {
    state.sortBy = e.target.value;
    renderCatalog();
  });

  // Reset Filters
  document.getElementById("resetFiltersBtn").addEventListener("click", () => {
    state.selectedCategory = "Hammasi";
    state.selectedSubcategory = "Hammasi";
    state.searchQuery = "";
    state.sortBy = "default";
    searchInput.value = "";
    clearSearchBtn.style.display = "none";
    document.getElementById("sortSelect").value = "default";
    document.querySelectorAll(".cat-tab").forEach((t) => {
      t.classList.toggle("active", t.getAttribute("data-cat") === "Hammasi");
    });
    renderSubcategoryChips();
    renderCatalog();
  });

  // New Arrivals Carousel Buttons
  const carouselWrapper = document.querySelector(".carousel-wrapper");
  document.getElementById("carouselNext").addEventListener("click", () => {
    carouselWrapper.scrollBy({ left: 320, behavior: "smooth" });
  });
  document.getElementById("carouselPrev").addEventListener("click", () => {
    carouselWrapper.scrollBy({ left: -320, behavior: "smooth" });
  });

  // Global Delegated Actions for Cards & Drawers
  document.body.addEventListener("click", (e) => {
    const actionEl = e.target.closest("[data-action]");
    if (actionEl) {
      const action = actionEl.getAttribute("data-action");
      const id = Number(actionEl.getAttribute("data-id"));
      if (action === "add-cart") addToCart(id, 1);
      else if (action === "toggle-wishlist") toggleWishlist(id);
      else if (action === "view-detail") openProductDetail(id);
      else if (action === "zoom-image") openImageZoom(id);
    }

    const qtyBtn = e.target.closest("[data-cart-qty]");
    if (qtyBtn) {
      const id = Number(qtyBtn.getAttribute("data-cart-qty"));
      const delta = Number(qtyBtn.getAttribute("data-delta"));
      updateCartQty(id, delta);
    }

    const removeBtn = e.target.closest("[data-cart-remove]");
    if (removeBtn) {
      const id = Number(removeBtn.getAttribute("data-cart-remove"));
      removeFromCart(id);
    }

    const closeTarget = e.target.closest("[data-close]");
    if (closeTarget) {
      closeModal(closeTarget.getAttribute("data-close"));
    }

    if (e.target.classList.contains("modal-backdrop") || e.target.classList.contains("drawer-backdrop")) {
      e.target.classList.remove("open");
    }
  });

  // Header Action Buttons
  document.getElementById("openCartBtn").addEventListener("click", () => openModal("cartDrawer"));
  document.getElementById("openWishlistBtn").addEventListener("click", () => openModal("wishlistDrawer"));
  document.getElementById("openAuthBtn").addEventListener("click", () => {
    document.getElementById("authAlert").style.display = "none";
    openModal("authModal");
  });

  // Auth Tabs Switch
  document.querySelectorAll(".auth-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      document.querySelectorAll(".auth-tab").forEach((t) => t.classList.remove("active"));
      tab.classList.add("active");
      document.getElementById("authAlert").style.display = "none";
      const target = tab.getAttribute("data-auth-tab");
      document.getElementById("loginForm").style.display = target === "login" ? "block" : "none";
      document.getElementById("registerForm").style.display = target === "register" ? "block" : "none";
    });
  });

  // Toggle Password Visibility
  document.querySelectorAll(".toggle-password").forEach((btn) => {
    btn.addEventListener("click", () => {
      const input = document.getElementById(btn.getAttribute("data-target"));
      const icon = btn.querySelector("i");
      if (input.type === "password") {
        input.type = "text";
        icon.classList.replace("fa-eye", "fa-eye-slash");
      } else {
        input.type = "password";
        icon.classList.replace("fa-eye-slash", "fa-eye");
      }
    });
  });

  // Register Form Submit
  document.getElementById("registerForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const firstName = document.getElementById("regFirstName").value.trim();
    const lastName = document.getElementById("regLastName").value.trim();
    const phone = document.getElementById("regPhone").value.trim();
    const email = document.getElementById("regEmail").value.trim().toLowerCase();
    const password = document.getElementById("regPassword").value;
    const confirmPassword = document.getElementById("regConfirmPassword").value;

    if (firstName.length < 2 || lastName.length < 2) {
      return showAuthAlert("Ism va familiya kamida 2 ta harfdan iborat bo‘lishi kerak.");
    }
    if (phone.length < 9) {
      return showAuthAlert("Iltimos, to‘g‘ri telefon raqamini kiriting.");
    }
    if (!email.includes("@")) {
      return showAuthAlert("Email manzil noto‘g‘ri kiritildi.");
    }
    if (password.length < 6) {
      return showAuthAlert("Parol kamida 6 ta belgidan iborat bo‘lishi kerak.");
    }
    if (password !== confirmPassword) {
      return showAuthAlert("Parollar bir-biriga mos kelmadi!");
    }
    if (state.users.some((u) => u.email === email)) {
      return showAuthAlert("Ushbu email bilan avval ro‘yxatdan o‘tilgan.");
    }

    const newUser = { firstName, lastName, phone, email, password };
    state.users.push(newUser);
    state.currentUser = newUser;
    saveState();
    updateAuthUI();
    showAuthAlert("Tabriklaymiz! Siz muvaffaqiyatli ro‘yxatdan o‘tdingiz.", "success");
    showToast(`Xush kelibsiz, ${firstName}!`);
    setTimeout(() => closeModal("authModal"), 1200);
  });

  // Login Form Submit
  document.getElementById("loginForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const email = document.getElementById("loginEmail").value.trim().toLowerCase();
    const password = document.getElementById("loginPassword").value;

    const foundUser = state.users.find((u) => u.email === email && u.password === password);
    if (!foundUser) {
      return showAuthAlert("Email yoki parol noto‘g‘ri! Agar akkauntingiz bo‘lmasa, ro‘yxatdan o‘ting.");
    }

    state.currentUser = foundUser;
    saveState();
    updateAuthUI();
    showAuthAlert("Tizimga muvaffaqiyatli kirdingiz!", "success");
    showToast(`Xush kelibsiz, ${foundUser.firstName}!`);
    setTimeout(() => closeModal("authModal"), 1000);
  });

  // Logout
  document.getElementById("logoutBtn").addEventListener("click", () => {
    state.currentUser = null;
    saveState();
    updateAuthUI();
    showToast("Tizimdan chiqdingiz.");
    closeModal("authModal");
  });

  // Proceed to Checkout
  document.getElementById("proceedCheckoutBtn").addEventListener("click", () => {
    if (state.cart.length === 0) return;
    closeModal("cartDrawer");

    if (state.currentUser) {
      document.getElementById("orderFirstName").value = state.currentUser.firstName;
      document.getElementById("orderLastName").value = state.currentUser.lastName;
      document.getElementById("orderPhone").value = state.currentUser.phone;
    }

    const totalItems = state.cart.reduce((sum, i) => sum + i.qty, 0);
    document.getElementById("checkoutItemsCount").textContent = `${totalItems} ta`;
    document.getElementById("checkoutFinalTotal").textContent = formatPrice(getCartTotal());
    openModal("checkoutModal");
  });

  // Checkout Form Submit
  document.getElementById("checkoutForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const firstName = document.getElementById("orderFirstName").value.trim();
    const city = document.getElementById("orderCity").value;
    const total = formatPrice(getCartTotal());

    state.cart = [];
    saveState();
    updateBadges();
    renderCartDrawer();
    closeModal("checkoutModal");

    document.getElementById("infoModalContent").innerHTML = `
      <div style="text-align:center; padding:16px 0;">
        <i class="fa-solid fa-circle-check" style="font-size:3.5rem; color:#1E7E53; margin-bottom:14px;"></i>
        <h3 style="font-size:2rem; margin-bottom:10px;">Buyurtmangiz qabul qilindi!</h3>
        <p style="color:#68635B; margin-bottom:16px;">Hurmatli <strong>${firstName}</strong>, <strong>${total}</strong> qiymatidagi buyurtmangiz muvaffaqiyatli rasmiylashtirildi.</p>
        <p style="background:#F1ECE3; padding:12px; border-radius:8px; font-size:0.9rem;">
          Yetkazib berish hududi: <strong>${city}</strong>.<br/>
          Operatorimiz 15 daqiqa ichida siz bilan bog‘lanadi.
        </p>
      </div>
    `;
    openModal("infoModal");
  });

  // Contact Form Submit
  document.getElementById("contactForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("contactName").value.trim();
    e.target.reset();
    showToast(`Rahmat, ${name}! Xabaringiz yuborildi.`);
  });

  // Footer Info Modals (Delivery & Privacy Policy)
  document.getElementById("openDeliveryInfoBtn").addEventListener("click", () => {
    document.getElementById("infoModalContent").innerHTML = `
      <h3 style="font-size:1.8rem; margin-bottom:12px;">Yetkazib Berish Haqida Ma’lumot</h3>
      <p style="margin-bottom:10px;">• <strong>Toshkent shahri bo‘ylab:</strong> Buyurtma tasdiqlangandan so‘ng 2–4 soat ichida kuryer orqali yetkaziladi.</p>
      <p style="margin-bottom:10px;">• <strong>O‘zbekiston viloyatlariga:</strong> BTS / Fargo ekspress pochtasi orqali 24–48 soat ichida yetkazib beriladi.</p>
      <p>• <strong>Bepul yetkazib berish:</strong> 1 000 000 so‘mdan yuqori barcha xaridlar uchun mutlaqo bepul!</p>
    `;
    openModal("infoModal");
  });

  document.getElementById("openPrivacyPolicyBtn").addEventListener("click", () => {
    document.getElementById("infoModalContent").innerHTML = `
      <h3 style="font-size:1.8rem; margin-bottom:12px;">Maxfiylik Siyosati</h3>
      <p style="margin-bottom:10px;">LUXORA internet-do‘koni mijozlarning shaxsiy ma’lumotlari (ism, telefon raqami, yetkazib berish manzili) maxfiyligini qat’iy himoya qiladi.</p>
      <p>Taqdim etilgan ma’lumotlar faqat buyurtmalarni yetkazib berish va mijozlarga xizmat ko‘rsatish sifatini oshirish maqsadida ishlatiladi hamda uchinchi shaxslarga berilmaydi.</p>
    `;
    openModal("infoModal");
  });
});
