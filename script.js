// 1. قائمة الألعاب والأقسام
const gamesList = [
  { key: "all", name: "كل الأقسام", icon: "✦", image: "" },
  { key: "robux", name: "شحن روبوكس", icon: "⚡", image: "images/robox.png" },
  { key: "mm2", name: "MM2", icon: "🗡️", image: "images/mm2.png" },
  { key: "bloxfruits", name: "Blox Fruits", icon: "🍎", image: "images/blox fruits .png" },
  { key: "adoptme", name: "Adopt Me!", icon: "🐾", image: "images/Turtle Pet.png.webp" },
  { key: "other", name: "ألعاب أخرى", icon: "🎮", image: "" }
];

// 2. قائمة المنتجات الكاملة (مع الأوسمة والبكجات)
const products = [
  // ==================== شحن روبوكس ====================
  {
    id: 1,
    name: "شحن 150 روبوكس",
    category: "robux",
    gameLabel: "شحن روبوكس",
    icon: "⚡",
    image: "images/robox.png",
    desc: "باقة شحن خفيفة وسريعة لحسابك.",
    details: "شحن 150 روبوكس لحسابك في روبلوكس بطريقة آمنة ومنظمة بعد تأكيد الطلب.",
    price: 12
  },
  {
    id: 2,
    name: "شحن 300 روبوكس",
    category: "robux",
    gameLabel: "شحن روبوكس",
    icon: "⚡",
    image: "images/robox.png",
    desc: "باقة مناسبة للإضافات داخل الألعاب.",
    details: "شحن 300 روبوكس لحسابك في روبلوكس لشراء الإضافات والملابس داخل المابات.",
    price: 15
  },
  {
    id: 3,
    name: "شحن 500 روبوكس",
    category: "robux",
    gameLabel: "شحن روبوكس",
    icon: "⚡",
    image: "images/robox.png",
    desc: "باقة وسط لتطوير السكن أو شراء قيم باس.",
    details: "شحن 500 روبوكس لحسابك لتطوير شخصيتك أو تفعيل القيم باس في ألعابك المفضلة.",
    price: 20
  },
  {
    id: 4,
    name: "شحن 700 روبوكس",
    category: "robux",
    gameLabel: "شحن روبوكس",
    icon: "⚡",
    image: "images/robox.png",
    desc: "باقة مميزة تفتح لك خيارات أوسع في المابات.",
    details: "شحن 700 روبوكس لحسابك في روبلوكس بتسليم سريع ومنظم بعد تأكيد الإيصال.",
    price: 30
  },
  {
    id: 5,
    name: "شحن 800 روبوكس",
    category: "robux",
    gameLabel: "شحن روبوكس",
    badge: "الأكثر طلباً 🔥",
    icon: "⚡",
    image: "images/robox.png",
    desc: "الباقة الأكثر طلباً لعشاق التخصيص والقيم باس.",
    details: "شحن 800 روبوكس لحسابك لتفعيل الإضافات الدائمة وتطوير مظهرك داخل اللعبة.",
    price: 30
  },
  {
    id: 6,
    name: "شحن 1000 روبوكس",
    category: "robux",
    gameLabel: "شحن روبوكس",
    icon: "💎",
    image: "images/robox.png",
    desc: "باقة الألف روبوكس بسعر أوفر وتنفيذ سريع.",
    details: "شحن 1000 روبوكس لحسابك في روبلوكس مع متابعة مباشرة حتى وصول الرصيد.",
    price: 45
  },
  {
    id: 7,
    name: "شحن 1500 روبوكس",
    category: "robux",
    gameLabel: "شحن روبوكس",
    icon: "💎",
    image: "images/robox.png",
    desc: "باقة كبيرة تناسب الباقات المميزة والملابس النادرة.",
    details: "شحن 1500 روبوكس لحسابك في روبلوكس بطريقة آمنة وموثوقة.",
    price: 60
  },
  {
    id: 8,
    name: "شحن 2000 روبوكس",
    category: "robux",
    gameLabel: "شحن روبوكس",
    badge: "VIP 👑",
    icon: "👑",
    image: "images/robox.png",
    desc: "باقة VIP الضخمة بأفضل قيمة مقابل السعر.",
    details: "شحن 2000 روبوكس لحسابك في روبلوكس مع أولوية في التنفيذ والتأكيد.",
    price: 78
  },
  {
    id: 9,
    name: "شحن Gamepass مخصص",
    category: "robux",
    gameLabel: "شحن روبوكس",
    icon: "🎟️",
    image: "images/robox.png",
    desc: "تفعيل أي قيم باس تبيه في أي ماب في روبلوكس.",
    details: "اختر هذه الباقة واكتب اسم الماب والقيم باس المطلوب في الواتساب عند التأكيد لتفعيله مباشرة.",
    price: 15
  },

  // ==================== MM2 ====================
  {
    id: 58,
    name: "بكج Candy + Sugar",
    category: "mm2",
    gameLabel: "MM2",
    badge: "بكج موفّر 🎁",
    icon: "🎁",
    image: "images/candy.png",
    desc: "طقم Candy + Sugar الكلاسيكي معاً بسعر أوفر.",
    details: "احصل على طقم سكين Candy + مسدس Sugar الشهير في MM2 بسعر مخفض وتسليم فوري.",
    price: 17
  },
  {
    id: 20,
    name: "Corrupt",
    category: "mm2",
    gameLabel: "MM2",
    badge: "نادر ✨",
    icon: "🗡️",
    image: "images/Corrupt.png",
    desc: "سكين Corrupt الكلاسيكي داخل Murder Mystery 2.",
    price: 20
  },
  {
    id: 21,
    name: "Old Glory",
    category: "mm2",
    gameLabel: "MM2",
    icon: "🗡️",
    image: "images/old-glory.png",
    desc: "سكين Old Glory بالنجوم والشريط المميز.",
    price: 8
  },
  {
    id: 22,
    name: "Elderwood Scythe",
    category: "mm2",
    gameLabel: "MM2",
    icon: "🔮",
    image: "images/Elderwood.png",
    desc: "منجل Elderwood Scythe بتفاصيل بنفسجية غامضة.",
    price: 8
  },
  {
    id: 23,
    name: "Icewing",
    category: "mm2",
    gameLabel: "MM2",
    icon: "❄️",
    image: "images/icewing.png",
    desc: "سيف Icewing بألوان ثلجية وبنفسجية.",
    price: 10
  },
  {
    id: 24,
    name: "Chroma Gemstone",
    category: "mm2",
    gameLabel: "MM2",
    icon: "💎",
    image: "images/chroma-gem.png",
    desc: "سيف Chroma Gemstone بألوان متدرجة.",
    price: 20
  },
  {
    id: 25,
    name: "Iceflake",
    category: "mm2",
    gameLabel: "MM2",
    icon: "❄️",
    image: "images/iceflake.png",
    desc: "سلاح Iceflake بتصميم ثلجي أنيق.",
    price: 10
  },
  {
    id: 27,
    name: "Sugar",
    category: "mm2",
    gameLabel: "MM2",
    icon: "🍬",
    image: "images/sugar.png",
    desc: "مسدس Sugar الأحمر بتصميم مميز.",
    price:8
  },
  {
    id: 28,
    name: "Candy",
    category: "mm2",
    gameLabel: "MM2",
    icon: "🍭",
    image: "images/candy.png",
    desc: "سكين Candy الكلاسيكي الشهير.",
    price: 7
  },
  {
    id: 29,
    name: "Hallowgun",
    category: "mm2",
    gameLabel: "MM2",
    icon: "🔫",
    image: "images/hallowgun.png",
    desc: "مسدس Hallowgun بتصميم الهالوين.",
    price: 7
  },
  {
    id: 30,
    name: "Pearl",
    category: "mm2",
    gameLabel: "MM2",
    icon: "🤍",
    image: "images/pearl.png .png",
    desc: "سلاح Pearl بإطلالة لؤلؤية ناعمة.",
    price: 16
  },
  {
    id: 31,
    name: "Plasmabeam",
    category: "mm2",
    gameLabel: "MM2",
    icon: "🔫",
    image: "images/plasmabeam.png",
    desc: "مسدس Plasmabeam بتأثير طاقة واضح.",
    price: 10
  },
  {
    id: 37,
    name: "Xmas",
    category: "mm2",
    gameLabel: "MM2",
    icon: "🎄",
    image: "images/xmax.png",
    desc: "سلاح Xmas المميز بإصدار الأعياد.",
    price: 15
  },
  {
    id: 38,
    name: "Bat",
    category: "mm2",
    gameLabel: "MM2",
    icon: "🏏",
    image: "images/Bat_2022.png.webp",
    desc: "سلاح Bat النادر بتصميم كلاسيكي قوي.",
    price: 25
  },
  {
    id: 39,
    name: "Candleflame",
    category: "mm2",
    gameLabel: "MM2",
    icon: "🕯️",
    image: "images/Candleflame_2021.png.webp",
    desc: "سكين Candleflame بلهب بنفسجي ساطع.",
    price: 20
  },
  {
    id: 40,
    name: "Spectre",
    category: "mm2",
    gameLabel: "MM2",
    icon: "👻",
    image: "images/Spectre_2022.png.webp",
    desc: "مسدس Spectre بتصميم طيفي أنيق.",
    price: 15
  },
  {
    id: 41,
    name: "Lugercane",
    category: "mm2",
    gameLabel: "MM2",
    icon: "🔫",
    image: "images/Lugercane_2019.png.webp",
    desc: "مسدس Lugercane الكلاسيكي النادر.",
    price: 9
  },
  {
    id: 42,
    name: "Icepiercer",
    category: "mm2",
    gameLabel: "MM2",
    badge: "أسطوري ❄️",
    icon: "🏹",
    image: "images/Icepiercer_2022.png.webp",
    desc: "قوس Icepiercer الجليدي الأسطوري.",
    price: 28
  },
  {
    id: 43,
    name: "chroma Lightbringer",
    category: "mm2",
    gameLabel: "MM2",
    icon: "✨",
    image: "images/Lightbringer.png.webp",
    desc: "مسدس Lightbringer المضيء بتفاصيل ذهبية.",
    price: 20
  },
  {
    id: 44,
    name: "Luger",
    category: "mm2",
    gameLabel: "MM2",
    icon: "🔫",
    image: "images/Luger.png.webp",
    desc: "مسدس Luger الذهبي الشهير في MM2.",
    price: 10
  },

  // ==================== Blox Fruits ====================
  {
    id: 59,
    name: "بكج التلفيل (Buddha + Light)",
    category: "bloxfruits",
    gameLabel: "Blox Fruits",
    badge: "بكج موفّر 🎁",
    icon: "⚡",
    image: "images/buddha.png",
    desc: "فاكهة Buddha + فاكهة Light معاً بسعر مخفض.",
    details: "بكج مثالي للتلفيل السريع والتنقل بين الجزر في Blox Fruits بسعر أوفر من شراء كل فاكهة لوحدها.",
    price: 25
  },
  {
    id: 45,
    name: "Kitsune",
    category: "bloxfruits",
    gameLabel: "Blox Fruits",
    badge: "أسطوري 🔥",
    icon: "🦊",
    image: "images/Kitsune.png-2.webp",
    desc: "فاكهة Kitsune الأسطورية بقدرات هجومية وسرعة فائقة.",
    price: 30
  },
  {
    id: 35,
    name: "Buddha",
    category: "bloxfruits",
    gameLabel: "Blox Fruits",
    badge: "الأكثر طلباً 🔥",
    icon: "🟡",
    image: "images/buddha.png",
    desc: "فاكهة Buddha الأكثر طلباً لتسريع التلفيل.",
    price: 15
  },
  {
    id: 32,
    name: "Ice",
    category: "bloxfruits",
    gameLabel: "Blox Fruits",
    icon: "🧊",
    image: "images/ice.png",
    desc: "فاكهة Ice الثلجية المناسبة للتلفيل والتنقل.",
    price: 12
  },
  {
    id: 33,
    name: "Magma",
    category: "bloxfruits",
    gameLabel: "Blox Fruits",
    icon: "🌋",
    image: "images/magma.png",
    desc: "فاكهة Magma البركانية القوية في التلفيل.",
    price: 18
  },
  {
    id: 34,
    name: "Light",
    category: "bloxfruits",
    gameLabel: "Blox Fruits",
    icon: "⭐",
    image: "images/light.png",
    desc: "فاكهة Light السريعة في التنقل والبدايات.",
    price: 15
  },
  {
    id: 36,
    name: "Gas",
    category: "bloxfruits",
    gameLabel: "Blox Fruits",
    icon: "💨",
    image: "images/gas.png",
    desc: "فاكهة Gas بتأثيرات مميزة وحضور قوي.",
    price: 22
  },
  {
    id: 46,
    name: "Hellfire",
    category: "bloxfruits",
    gameLabel: "Blox Fruits",
    icon: "🔥",
    image: "images/hellfire.png.webp",
    desc: "فاكهة نارية بتأثيرات لهب قوية ومميزة.",
    price: 22
  },
  {
    id: 47,
    name: "Magnet",
    category: "bloxfruits",
    gameLabel: "Blox Fruits",
    icon: "🧲",
    image: "images/Magnet.png-2.webp",
    desc: "فاكهة Magnet بقدرات جذب وتحكم عالية.",
    price: 20
  },
  {
    id: 48,
    name: "Venom",
    category: "bloxfruits",
    gameLabel: "Blox Fruits",
    icon: "☠️",
    image: "images/Venom.png-3.webp",
    desc: "فاكهة Venom السامة القوية في القتال والرايد.",
    price: 20
  },

  // ==================== Adopt Me! ====================
  {
    id: 54,
    name: "Turtle",
    category: "adoptme",
    gameLabel: "Adopt Me!",
    badge: "الأكثر طلباً 🔥",
    icon: "🐢",
    image: "images/Turtle Pet.png.webp",
    desc: "سلحفاة Turtle الأسطورية الأكثر طلباً للتبادل.",
    price: 30
  },
  {
    id: 49,
    name: "Strawberry Shortcake Bat Dragon",
    category: "adoptme",
    gameLabel: "Adopt Me!",
    badge: "نادر ✨",
    icon: "🍓",
    image: "images/straw.png.webp",
    desc: "حيوان Strawberry Bat Dragon المميز والمحبوب.",
    price: 25
  },
  {
    id: 50,
    name: "Cow",
    category: "adoptme",
    gameLabel: "Adopt Me!",
    icon: "🐮",
    image: "images/Cow AM.png.webp",
    desc: "حيوان Cow الكلاسيكي النادر في Adopt Me!.",
    price: 30
  },
  {
    id: 51,
    name: "Elephant",
    category: "adoptme",
    gameLabel: "Adopt Me!",
    icon: "🐘",
    image: "images/Elephant.png.webp",
    desc: "حيوان Elephant النادر من بيضة السفاري.",
    price: 22
  },
  {
    id: 52,
    name: "Fallow Deer",
    category: "adoptme",
    gameLabel: "Adopt Me!",
    icon: "🦌",
    image: "images/Fallow Deer.png.webp",
    desc: "غزال Fallow Deer اللطيف بتفاصيل مميزة.",
    price: 15
  },
  {
    id: 53,
    name: "Flash Weasel",
    category: "adoptme",
    gameLabel: "Adopt Me!",
    icon: "⚡",
    image: "images/flash-weasel.png.webp",
    desc: "حيوان Flash Weasel السريع والنشيط.",
    price: 12
  },
  {
    id: 55,
    name: "Haetae",
    category: "adoptme",
    gameLabel: "Adopt Me!",
    icon: "🔮",
    image: "images/haetyphoon.png.webp",
    desc: "حيوان Haetae الأسطوري بتأثيرات زرقاء ساحرة.",
    price: 28
  },
  {
    id: 56,
    name: "Matcha Cat",
    category: "adoptme",
    gameLabel: "Adopt Me!",
    icon: "🍵",
    image: "images/Matcha_Cat.png.webp",
    desc: "قطة Matcha Cat اللطيفة بإطلالة خضراء ناعمة.",
    price: 15
  },

  // ==================== ألعاب أخرى ====================
  {
    id: 57,
    name: "طلب غرض مخصص (أي لعبة)",
    category: "other",
    gameLabel: "طلب خاص",
    badge: "متاح لكل المابات ✨",
    icon: "✨",
    image: "",
    desc: "ما لقيت غرضك؟ اطلبه من أي ماب في روبلوكس ونوفره لك.",
    details: "أضف هذه البطاقة للسلة واكتب اسم الغرض واللعبة في رسالة الواتساب عند التأكيد، وسيتم تحديد السعر وتوفيره لك بأسرع وقت.",
    price: 10
  }
];

let cart = [];
let currentCategory = "all";
let currentSearchQuery = "";
let activeDiscountRate = 0;
let activePromoCode = "";
let toastTimer = null;

// إظهار إشعار خفيف أنيق
function showToast(text) {
  const toast = document.getElementById("toast-notification");
  if (!toast) return;
  toast.innerText = text;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.classList.remove("show");
  }, 2400);
}

// رسم شبكة الألعاب والقائمة الجانبية
function renderGamesUI() {
  const grid = document.getElementById("games-grid");
  const menuList = document.getElementById("menu-games-list");

  if (grid) {
    grid.innerHTML = gamesList.map(g => {
      const media = g.image
        ? `<img src="${g.image}" alt="${g.name}" />`
        : `<span>${g.icon}</span>`;
      return `
        <button type="button" class="game-tile" onclick="selectGameFromUI('${g.key}')">
          <div class="game-cover">${media}</div>
          <span>${g.name}</span>
        </button>
      `;
    }).join("");
  }

  if (menuList) {
    menuList.innerHTML = gamesList.map(g => {
      const thumb = g.image
        ? `<img src="${g.image}" alt="${g.name}" />`
        : `${g.icon}`;
      return `
        <li>
          <button type="button" class="menu-item-btn" onclick="selectGameFromUI('${g.key}', true)">
            <span class="menu-item-left">
              <span class="menu-thumb">${thumb}</span>
              <span>${g.name}</span>
            </span>
            <span>←</span>
          </button>
        </li>
      `;
    }).join("");
  }
}

function selectGameFromUI(categoryKey, closeDrawer = false) {
  const matchingBtn = Array.from(document.querySelectorAll(".cat-btn"))
    .find(btn => (btn.getAttribute("onclick") || "").includes(`'${categoryKey}'`));

  filterItems(categoryKey, matchingBtn || null);
  if (closeDrawer) toggleMenu();

  const productsSec = document.querySelector(".products-section");
  if (productsSec) {
    productsSec.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

// البحث الفوري
function handleSearch(query) {
  currentSearchQuery = query.trim().toLowerCase();
  const clearBtn = document.getElementById("clear-search-btn");
  if (clearBtn) {
    clearBtn.style.display = currentSearchQuery ? "inline-block" : "none";
  }
  renderProducts(currentCategory);
}

function clearSearch() {
  const searchInput = document.getElementById("product-search");
  if (searchInput) searchInput.value = "";
  handleSearch("");
}

// عرض المنتجات مع الفلترة والبحث والأوسمة
function renderProducts(category = "all") {
  currentCategory = category;
  const container = document.getElementById("products-container");
  if (!container) return;

  let filtered = category === "all"
    ? products
    : products.filter(item => item.category === category);

  if (currentSearchQuery) {
    filtered = filtered.filter(item =>
      item.name.toLowerCase().includes(currentSearchQuery) ||
      item.gameLabel.toLowerCase().includes(currentSearchQuery) ||
      item.desc.toLowerCase().includes(currentSearchQuery)
    );
  }

  if (filtered.length === 0) {
    container.innerHTML = `
      <div style="grid-column: 1 / -1; text-align: center; padding: 36px 16px; color: #cbd5e1;">
        <p style="font-size: 1.05rem; margin-bottom: 10px;">ما لقينا منتج مطابق لبحثك حالياً 🔍</p>
        <p style="font-size: 0.9rem; color: #c084fc;">تقدر تطلب أي غرض مخصص من قسم «ألعاب أخرى» أو تتواصل معنا واتساب!</p>
      </div>
    `;
    return;
  }

  container.innerHTML = filtered.map(item => {
    const media = item.image
      ? `<img src="${item.image}" alt="${item.name}" />`
      : `<span>${item.icon}</span>`;
    const hotBadge = item.badge
      ? `<span class="hot-tag">${item.badge}</span>`
      : "";
    return `
      <article class="product-card" onclick="openProductModal(${item.id})">
        ${hotBadge}
        <span class="game-badge">${item.gameLabel}</span>
        <div class="product-media">${media}</div>
        <h3>${item.name}</h3>
        <p>${item.desc}</p>
        <div class="card-bottom">
          <span class="price">${item.price} ريال</span>
          <button type="button" class="add-btn" onclick="event.stopPropagation(); addToCart(${item.id})">أضف إلى السلة</button>
        </div>
      </article>
    `;
  }).join("");
}

// فتح وإغلاق نافذة تفاصيل الغرض
function openProductModal(productId) {
  const product = products.find(p => p.id === productId);
  if (!product) return;

  const modal = document.getElementById("product-details-modal");
  const badge = document.getElementById("detail-game-badge");
  const media = document.getElementById("detail-media");
  const title = document.getElementById("detail-title");
  const desc = document.getElementById("detail-desc");
  const price = document.getElementById("detail-price");
  const addBtn = document.getElementById("detail-add-btn");

  if (badge) badge.innerText = product.gameLabel;
  if (media) {
    media.innerHTML = product.image
      ? `<img src="${product.image}" alt="${product.name}" />`
      : `<span>${product.icon}</span>`;
  }
  if (title) title.innerText = product.name;
  if (desc) desc.innerText = product.details || product.desc;
  if (price) price.innerText = `${product.price} ريال`;

  if (addBtn) {
    addBtn.onclick = () => {
      addToCart(product.id);
      closeProductModal();
    };
  }

  if (modal) modal.style.display = "flex";
}

function closeProductModal() {
  const modal = document.getElementById("product-details-modal");
  if (modal) modal.style.display = "none";
}

// فلترة الأقسام
function filterItems(category, btnElement) {
  document.querySelectorAll(".cat-btn").forEach(btn => btn.classList.remove("active"));
  if (btnElement) btnElement.classList.add("active");
  renderProducts(category);

  const heading = document.getElementById("products-heading");
  const foundGame = gamesList.find(g => g.key === category);
  if (heading && foundGame) {
    heading.innerText = category === "all" ? "جميع المنتجات" : `منتجات ${foundGame.name}`;
  }
}

// القائمة الجانبية
function toggleMenu() {
  const menu = document.getElementById("side-menu");
  if (menu) menu.classList.toggle("open");
}

// الأسئلة الشائعة
function toggleFaq(btn) {
  const item = btn.closest(".faq-item");
  if (item) item.classList.toggle("open");
}

// سياسة الاسترجاع والاستبدال
function openPolicyModal() {
  const modal = document.getElementById("policy-modal");
  if (modal) modal.style.display = "flex";
}

function closePolicyModal() {
  const modal = document.getElementById("policy-modal");
  if (modal) modal.style.display = "none";
}

// السلة الجانبية (مع تجميع العناصر والكمية)
function toggleCart() {
  const drawer = document.getElementById("cart-drawer");
  if (drawer) drawer.classList.toggle("open");
}

function addToCart(productId) {
  const product = products.find(p => p.id === productId);
  if (!product) return;

  const existing = cart.find(item => item.id === productId);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ ...product, qty: 1 });
  }

  updateCartUI();
  showToast(`✓ تمت إضافة «${product.name}» إلى السلة`);
}

function changeQty(productId, delta) {
  const index = cart.findIndex(item => item.id === productId);
  if (index === -1) return;

  cart[index].qty += delta;
  if (cart[index].qty <= 0) {
    cart.splice(index, 1);
  }
  updateCartUI();
}

function removeFromCart(productId) {
  cart = cart.filter(item => item.id !== productId);
  updateCartUI();
}

function getCartSubtotal() {
  return cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
}

function getFinalTotal() {
  const subtotal = getCartSubtotal();
  if (!activeDiscountRate) return subtotal;
  const discount = Math.round(subtotal * activeDiscountRate);
  return Math.max(0, subtotal - discount);
}

function updateCartUI() {
  const countEl = document.getElementById("cart-count");
  const itemsEl = document.getElementById("cart-items");
  const totalEl = document.getElementById("cart-total");

  const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
  if (countEl) countEl.innerText = totalItems;

  const subtotal = getCartSubtotal();
  if (totalEl) totalEl.innerText = `${subtotal} ريال`;

  if (!itemsEl) return;

  if (cart.length === 0) {
    itemsEl.innerHTML = `<p class="empty-cart">السلة فارغة حالياً.. اختر غرضك!</p>`;
    return;
  }

  itemsEl.innerHTML = cart.map(item => `
    <div class="cart-item">
      <div>
        <strong>${item.name}</strong>
        <div style="font-size: 0.85rem; color: #c084fc;">${item.price * item.qty} ريال (${item.price} × ${item.qty})</div>
        <div class="qty-controls">
          <button type="button" class="qty-btn" onclick="changeQty(${item.id}, 1)">+</button>
          <span class="qty-val">${item.qty}</span>
          <button type="button" class="qty-btn" onclick="changeQty(${item.id}, -1)">−</button>
        </div>
      </div>
      <button type="button" class="remove-item" onclick="removeFromCart(${item.id})">حذف</button>
    </div>
  `).join("");
}

// تطبيق كود الخصم
function applyPromoCode() {
  const input = document.getElementById("promo-input");
  const feedback = document.getElementById("promo-feedback");
  const modalTotal = document.getElementById("modal-total");
  if (!input || !feedback) return;

  const code = input.value.trim().toUpperCase();
  if (code === "HLM10") {
    activeDiscountRate = 0.10;
    activePromoCode = "HLM10";
    feedback.style.color = "#4ade80";
    feedback.innerText = "✓ تم تفعيل خصم 10% بنجاح!";
    showToast("🎉 تم تطبيق كود الخصم HLM10");
  } else {
    activeDiscountRate = 0;
    activePromoCode = "";
    feedback.style.color = "#f87171";
    feedback.innerText = "كود الخصم غير صحيح.";
  }

  if (modalTotal) {
    const subtotal = getCartSubtotal();
    const finalTotal = getFinalTotal();
    modalTotal.innerHTML = activeDiscountRate
      ? `<span style="text-decoration:line-through; color:#94a3b8; font-size:0.9rem; margin-left:6px;">${subtotal} ريال</span> ${finalTotal} ريال`
      : `${subtotal} ريال`;
  }
}

// نافذة الدفع وإرسال الطلب
function openModal() {
  if (cart.length === 0) {
    alert("السلة فارغة! أضيفي منتجاً أولاً.");
    return;
  }
  const subtotal = getCartSubtotal();
  const finalTotal = getFinalTotal();
  const modalTotal = document.getElementById("modal-total");
  const modal = document.getElementById("checkout-modal");

  if (modalTotal) {
    modalTotal.innerHTML = activeDiscountRate
      ? `<span style="text-decoration:line-through; color:#94a3b8; font-size:0.9rem; margin-left:6px;">${subtotal} ريال</span> ${finalTotal} ريال`
      : `${subtotal} ريال`;
  }
  if (modal) modal.style.display = "flex";
}

function closeModal() {
  const modal = document.getElementById("checkout-modal");
  if (modal) modal.style.display = "none";
}

function copyIban() {
  const ibanEl = document.getElementById("iban-code");
  const feedback = document.getElementById("copy-feedback");
  if (!ibanEl) return;

  navigator.clipboard.writeText(ibanEl.innerText.trim()).then(() => {
    if (feedback) {
      feedback.innerText = "✓ تم نسخ الآيبان";
      setTimeout(() => { feedback.innerText = ""; }, 2500);
    }
    showToast("✓ تم نسخ رقم الآيبان");
  });
}

function submitOrder() {
  const usernameInput = document.getElementById("roblox-username");
  const username = usernameInput ? usernameInput.value.trim() : "";

  if (!username) {
    alert("اكتبي اسم حسابك في روبلوكس أولاً!");
    return;
  }

  const subtotal = getCartSubtotal();
  const finalTotal = getFinalTotal();
  const listText = cart.map(item => `- ${item.name} (الكمية: ${item.qty}) = ${item.price * item.qty} ريال`).join("\n");
  const discountLine = activeDiscountRate
    ? `\nكود الخصم المستخدم: ${activePromoCode} (خصم 10% — قبل الخصم: ${subtotal} ريال)`
    : "";

  const message = `مرحباً متجر حلم | HLM، أرغب بتأكيد طلبي:\n` +
                  `حساب روبلوكس: ${username}\n` +
                  `الطلبات:\n${listText}${discountLine}\n` +
                  `الإجمالي النهائي: ${finalTotal} ريال\n` +
                  `سأرفق صورة الإيصال الآن.`;

  const whatsappNumber = "966504419136";
  window.open(`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`, "_blank");
}

renderGamesUI();
renderProducts("all");
updateCartUI();
