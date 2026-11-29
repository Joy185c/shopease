/* ==========================================================================
   ShopEase — Storefront Application Script (script.js)
   Stack: Vanilla JavaScript (ES6+) + Bootstrap 5 Collapse API
   ========================================================================== */

"use strict";

const STORAGE_KEY = "shopease_store_v1";

/* 24 Distinct Products across 4 Categories */
const PRODUCTS = [
  /* Electronics (6) */
  {
    id: 1,
    name: "Studio ANC Wireless Headphones",
    category: "Electronics",
    price: 189.0,
    originalPrice: 222.0,
    discountPercent: 15,
    rating: 4.9,
    reviewCount: 214,
    status: "In Stock",
    isBestSeller: true,
    isNewArrival: false,
    isFeatured: true,
    image: "assets/images/product-headphones.svg",
    description: "Adaptive noise cancellation, 40-hour wireless playback, and USB-C fast charging."
  },
  {
    id: 2,
    name: "Chrono Minimalist Smartwatch",
    category: "Electronics",
    price: 229.0,
    originalPrice: null,
    discountPercent: 0,
    rating: 4.8,
    reviewCount: 168,
    status: "In Stock",
    isBestSeller: true,
    isNewArrival: false,
    isFeatured: false,
    image: "assets/images/product-smartwatch.svg",
    description: "Anodized aluminum case, AMOLED display, and 7-day battery tracking."
  },
  {
    id: 3,
    name: "Pulse ANC Wireless Earbuds",
    category: "Electronics",
    price: 119.0,
    originalPrice: 140.0,
    discountPercent: 15,
    rating: 4.7,
    reviewCount: 94,
    status: "In Stock",
    isBestSeller: false,
    isNewArrival: true,
    isFeatured: false,
    image: "assets/images/product-earbuds.svg",
    description: "Pocket-sized charging case with active noise isolation and crisp call mics."
  },
  {
    id: 4,
    name: "Tactile Wireless Mechanical Keyboard",
    category: "Electronics",
    price: 145.0,
    originalPrice: null,
    discountPercent: 0,
    rating: 4.9,
    reviewCount: 132,
    status: "Low Stock",
    isBestSeller: false,
    isNewArrival: true,
    isFeatured: false,
    image: "assets/images/product-keyboard.svg",
    description: "75% aluminum mechanical deck with hot-swappable tactile switches and multi-host Bluetooth."
  },
  {
    id: 5,
    name: "Arc 65W GaN Fast Charger",
    category: "Electronics",
    price: 48.0,
    originalPrice: null,
    discountPercent: 0,
    rating: 4.7,
    reviewCount: 89,
    status: "In Stock",
    isBestSeller: false,
    isNewArrival: false,
    isFeatured: false,
    image: "assets/images/product-charger.svg",
    description: "Compact dual USB-C and USB-A GaN power adapter for laptops, tablets, and phones."
  },
  {
    id: 6,
    name: "Mono Portable Bluetooth Speaker",
    category: "Electronics",
    price: 95.0,
    originalPrice: 112.0,
    discountPercent: 15,
    rating: 4.8,
    reviewCount: 176,
    status: "In Stock",
    isBestSeller: true,
    isNewArrival: false,
    isFeatured: false,
    image: "assets/images/product-speaker.svg",
    description: "Water-resistant fabric acoustic grille with balanced bass and 16-hour runtime."
  },

  /* Fashion (6) */
  {
    id: 7,
    name: "Tailored Cotton Overshirt",
    category: "Fashion",
    price: 88.0,
    originalPrice: 98.0,
    discountPercent: 10,
    rating: 4.8,
    reviewCount: 112,
    status: "In Stock",
    isBestSeller: false,
    isNewArrival: false,
    isFeatured: true,
    image: "assets/images/product-jacket.svg",
    description: "Heavyweight brushed organic cotton twill overshirt with twin chest pockets."
  },
  {
    id: 8,
    name: "Court Low Leather Sneakers",
    category: "Fashion",
    price: 134.0,
    originalPrice: null,
    discountPercent: 0,
    rating: 4.9,
    reviewCount: 245,
    status: "In Stock",
    isBestSeller: true,
    isNewArrival: false,
    isFeatured: false,
    image: "assets/images/product-sneakers.svg",
    description: "Full-grain off-white leather uppers paired with stitched natural gum rubber soles."
  },
  {
    id: 9,
    name: "Merino Crewneck Knit Sweater",
    category: "Fashion",
    price: 105.0,
    originalPrice: null,
    discountPercent: 0,
    rating: 4.7,
    reviewCount: 67,
    status: "In Stock",
    isBestSeller: false,
    isNewArrival: true,
    isFeatured: false,
    image: "assets/images/product-sweater.svg",
    description: "Breathable fine-gauge merino wool pullover with ribbed cuffs and collar."
  },
  {
    id: 10,
    name: "Relaxed Tapered Chino Trousers",
    category: "Fashion",
    price: 74.0,
    originalPrice: null,
    discountPercent: 0,
    rating: 4.6,
    reviewCount: 83,
    status: "In Stock",
    isBestSeller: false,
    isNewArrival: false,
    isFeatured: false,
    image: "assets/images/product-chinos.svg",
    description: "Stretch organic cotton twill chinos cut for comfortable all-day movement."
  },
  {
    id: 11,
    name: "Organic Heavyweight Hoodie",
    category: "Fashion",
    price: 79.0,
    originalPrice: 92.0,
    discountPercent: 14,
    rating: 4.8,
    reviewCount: 129,
    status: "Low Stock",
    isBestSeller: false,
    isNewArrival: true,
    isFeatured: false,
    image: "assets/images/product-hoodie.svg",
    description: "460gsm loop-back French terry fleece hoodie in deep forest charcoal."
  },
  {
    id: 12,
    name: "Brushed Twill Field Cap",
    category: "Fashion",
    price: 34.0,
    originalPrice: null,
    discountPercent: 0,
    rating: 4.7,
    reviewCount: 58,
    status: "In Stock",
    isBestSeller: false,
    isNewArrival: false,
    isFeatured: false,
    image: "assets/images/product-cap.svg",
    description: "Six-panel low-profile cotton cap with curved brim and brass strap buckle."
  },

  /* Home & Living (6) */
  {
    id: 13,
    name: "Cordless Opal Table Lamp",
    category: "Home & Living",
    price: 112.0,
    originalPrice: 140.0,
    discountPercent: 20,
    rating: 4.9,
    reviewCount: 193,
    status: "In Stock",
    isBestSeller: true,
    isNewArrival: false,
    isFeatured: true,
    image: "assets/images/product-lamp.svg",
    description: "Brushed brass base and frosted opal diffuser with three-stage touch dimming."
  },
  {
    id: 14,
    name: "Stoneware Pour-Over Carafe",
    category: "Home & Living",
    price: 54.0,
    originalPrice: null,
    discountPercent: 0,
    rating: 4.8,
    reviewCount: 141,
    status: "In Stock",
    isBestSeller: false,
    isNewArrival: false,
    isFeatured: false,
    image: "assets/images/product-carafe.svg",
    description: "Hand-glazed ceramic coffee dripper and server crafted for clean daily brewing."
  },
  {
    id: 15,
    name: "Woven Waffle Linen Throw",
    category: "Home & Living",
    price: 68.0,
    originalPrice: null,
    discountPercent: 0,
    rating: 4.8,
    reviewCount: 76,
    status: "In Stock",
    isBestSeller: false,
    isNewArrival: true,
    isFeatured: false,
    image: "assets/images/product-throw.svg",
    description: "Stone-washed European flax linen throw blanket with soft textured weave."
  },
  {
    id: 16,
    name: "Cedar & Bergamot Soy Candle",
    category: "Home & Living",
    price: 32.0,
    originalPrice: 40.0,
    discountPercent: 20,
    rating: 4.9,
    reviewCount: 184,
    status: "In Stock",
    isBestSeller: true,
    isNewArrival: false,
    isFeatured: false,
    image: "assets/images/product-candle.svg",
    description: "Small-batch natural soy wax candle in apothecary amber glass (50-hour burn)."
  },
  {
    id: 17,
    name: "Walnut Desk Organizer Tray",
    category: "Home & Living",
    price: 58.0,
    originalPrice: null,
    discountPercent: 0,
    rating: 4.7,
    reviewCount: 64,
    status: "Low Stock",
    isBestSeller: false,
    isNewArrival: true,
    isFeatured: false,
    image: "assets/images/product-tray.svg",
    description: "Solid American walnut catchall tray milled with compartments for daily desk tools."
  },
  {
    id: 18,
    name: "Ribbed Matte Ceramic Vase",
    category: "Home & Living",
    price: 46.0,
    originalPrice: null,
    discountPercent: 0,
    rating: 4.6,
    reviewCount: 52,
    status: "In Stock",
    isBestSeller: false,
    isNewArrival: false,
    isFeatured: false,
    image: "assets/images/product-vase.svg",
    description: "Architectural stoneware vessel finished in warm matte bone glaze."
  },

  /* Accessories (6) */
  {
    id: 19,
    name: "Waxed Canvas Commuter Pack",
    category: "Accessories",
    price: 118.0,
    originalPrice: null,
    discountPercent: 0,
    rating: 4.9,
    reviewCount: 206,
    status: "In Stock",
    isBestSeller: true,
    isNewArrival: false,
    isFeatured: false,
    image: "assets/images/product-backpack.svg",
    description: "Water-resistant 16-inch laptop backpack with padded straps and quick-access pockets."
  },
  {
    id: 20,
    name: "Tortoiseshell Polarized Frames",
    category: "Accessories",
    price: 76.0,
    originalPrice: 86.0,
    discountPercent: 12,
    rating: 4.7,
    reviewCount: 119,
    status: "In Stock",
    isBestSeller: false,
    isNewArrival: false,
    isFeatured: false,
    image: "assets/images/product-sunglasses.svg",
    description: "Lightweight plant-acetate sunglasses with UV400 polarized lenses and felt sleeve."
  },
  {
    id: 21,
    name: "Full-Grain Bifold Leather Wallet",
    category: "Accessories",
    price: 62.0,
    originalPrice: null,
    discountPercent: 0,
    rating: 4.8,
    reviewCount: 147,
    status: "In Stock",
    isBestSeller: false,
    isNewArrival: false,
    isFeatured: false,
    image: "assets/images/product-wallet.svg",
    description: "Slim vegetable-tanned saddle leather wallet with 6 card slots and RFID lining."
  },
  {
    id: 22,
    name: "Insulated Matte Steel Bottle",
    category: "Accessories",
    price: 36.0,
    originalPrice: 42.0,
    discountPercent: 14,
    rating: 4.8,
    reviewCount: 163,
    status: "In Stock",
    isBestSeller: false,
    isNewArrival: true,
    isFeatured: false,
    image: "assets/images/product-bottle.svg",
    description: "Double-wall vacuum-insulated 650ml bottle keeping drinks cold for 24 hours."
  },
  {
    id: 23,
    name: "Modular Tech Travel Organizer",
    category: "Accessories",
    price: 44.0,
    originalPrice: null,
    discountPercent: 0,
    rating: 4.7,
    reviewCount: 91,
    status: "In Stock",
    isBestSeller: false,
    isNewArrival: false,
    isFeatured: false,
    image: "assets/images/product-pouch.svg",
    description: "Structured ballistic nylon organizer pouch with elastic cable loops and zip mesh."
  },
  {
    id: 24,
    name: "Minimalist Nylon Weekender Tote",
    category: "Accessories",
    price: 92.0,
    originalPrice: 115.0,
    discountPercent: 20,
    rating: 4.8,
    reviewCount: 88,
    status: "Low Stock",
    isBestSeller: false,
    isNewArrival: true,
    isFeatured: false,
    image: "assets/images/product-tote.svg",
    description: "Spacious cabin-ready tote with reinforced webbing handles and trolley pass-through."
  }
];

const PROMO_CODES = {
  SAVE15: 15,
  WELCOME10: 10
};

/* Application State */
const state = {
  cart: [],
  wishlist: [],
  activeCategory: "All",
  collectionFilter: "all",
  searchQuery: "",
  sortOrder: "default",
  promoCode: "",
  promoPercent: 0,
  user: null
};

/* ==========================================================================
   Persistence (localStorage)
   ========================================================================== */

function saveState() {
  try {
    const payload = {
      cart: state.cart,
      wishlist: state.wishlist,
      promoCode: state.promoCode,
      promoPercent: state.promoPercent,
      user: state.user
    };
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
  } catch (_err) {
    /* Storage unavailable (private mode or quota) — ignore gracefully */
  }
}

function loadState() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return;
    const parsed = JSON.parse(raw);

    if (Array.isArray(parsed.cart)) {
      const validCart = [];
      for (let i = 0; i < parsed.cart.length; i += 1) {
        const entry = parsed.cart[i];
        const product = findProductById(entry && entry.id);
        const qty = Number(entry && entry.quantity);
        if (product && qty > 0) {
          validCart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            image: product.image,
            quantity: Math.floor(qty)
          });
        }
      }
      state.cart = validCart;
    }

    if (Array.isArray(parsed.wishlist)) {
      const validWish = [];
      for (let i = 0; i < parsed.wishlist.length; i += 1) {
        const id = Number(parsed.wishlist[i]);
        if (findProductById(id) && validWish.indexOf(id) === -1) {
          validWish.push(id);
        }
      }
      state.wishlist = validWish;
    }

    if (
      typeof parsed.promoCode === "string" &&
      Object.prototype.hasOwnProperty.call(PROMO_CODES, parsed.promoCode)
    ) {
      state.promoCode = parsed.promoCode;
      state.promoPercent = PROMO_CODES[parsed.promoCode];
    }

    if (parsed.user && typeof parsed.user.email === "string" && typeof parsed.user.name === "string") {
      state.user = {
        name: parsed.user.name,
        email: parsed.user.email
      };
    }
  } catch (_err) {
    /* Ignore malformed storage payload */
  }
}

/* ==========================================================================
   Centralized Global Feedback System (Toast, Modal, Confirm, Side Drawers)
   ========================================================================== */

const ShopEaseUI = (function () {
  const recentToasts = new Map();
  let activeDrawerId = null;
  let isModalOpen = false;
  let isConfirmOpen = false;
  let lastTriggerBeforeDrawer = null;
  let lastTriggerBeforeModal = null;
  let lastTriggerBeforeConfirm = null;
  let confirmCallback = null;

  const TOAST_ICONS = {
    success:
      '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>',
    error:
      '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="15" y1="9" x2="9" y2="15"></line><line x1="9" y1="9" x2="15" y2="15"></line></svg>',
    warning:
      '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path><line x1="12" y1="9" x2="12" y2="13"></line><line x1="12" y1="17" x2="12.01" y2="17"></line></svg>',
    info:
      '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="16" x2="12" y2="12"></line><line x1="12" y1="8" x2="12.01" y2="8"></line></svg>'
  };

  function syncScrollLock() {
    const shouldLock = Boolean(activeDrawerId || isModalOpen || isConfirmOpen);
    document.body.classList.toggle("se-scroll-locked", shouldLock);
  }

  function toast(options) {
    const region = document.getElementById("se-toast-region");
    if (!region) return;

    const type = options.type || "info";
    const title = options.title || "Notification";
    const message = options.message || "";
    const duration = typeof options.duration === "number" ? options.duration : 3600;

    const dedupeKey = type + "::" + title + "::" + message;
    const now = Date.now();
    if (recentToasts.has(dedupeKey) && now - recentToasts.get(dedupeKey) < 1100) {
      return;
    }
    recentToasts.set(dedupeKey, now);

    while (region.children.length >= 4) {
      region.removeChild(region.firstElementChild);
    }

    const toastEl = document.createElement("div");
    toastEl.className = "se-toast se-toast--" + type;
    toastEl.setAttribute("role", type === "error" ? "alert" : "status");

    const iconWrap = document.createElement("span");
    iconWrap.className = "se-toast-icon";
    iconWrap.setAttribute("aria-hidden", "true");
    iconWrap.innerHTML = TOAST_ICONS[type] || TOAST_ICONS.info;

    const content = document.createElement("div");
    content.className = "se-toast-content";

    const titleEl = document.createElement("p");
    titleEl.className = "se-toast-title";
    titleEl.textContent = title;
    content.appendChild(titleEl);

    if (message) {
      const msgEl = document.createElement("p");
      msgEl.className = "se-toast-message";
      msgEl.textContent = message;
      content.appendChild(msgEl);
    }

    const closeBtn = document.createElement("button");
    closeBtn.type = "button";
    closeBtn.className = "se-toast-close";
    closeBtn.setAttribute("aria-label", "Dismiss notification");
    closeBtn.innerHTML =
      '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>';

    const progressEl = document.createElement("div");
    progressEl.className = "se-toast-progress";
    progressEl.style.animationDuration = duration + "ms";

    toastEl.appendChild(iconWrap);
    toastEl.appendChild(content);
    toastEl.appendChild(closeBtn);
    toastEl.appendChild(progressEl);

    function dismiss() {
      if (!toastEl.parentElement) return;
      toastEl.classList.remove("is-visible");
      window.setTimeout(function () {
        if (toastEl.parentElement) {
          toastEl.parentElement.removeChild(toastEl);
        }
      }, 200);
    }

    const timerId = window.setTimeout(dismiss, duration);
    closeBtn.addEventListener("click", function () {
      window.clearTimeout(timerId);
      dismiss();
    });

    region.appendChild(toastEl);
    window.requestAnimationFrame(function () {
      toastEl.classList.add("is-visible");
    });
  }

  function openDrawer(drawerId) {
    const backdrop = document.getElementById("se-drawer-backdrop");
    const targetDrawer = document.getElementById(drawerId);
    if (!backdrop || !targetDrawer) return;

    if (activeDrawerId && activeDrawerId !== drawerId) {
      const prevDrawer = document.getElementById(activeDrawerId);
      if (prevDrawer) {
        prevDrawer.classList.remove("is-open");
        prevDrawer.hidden = true;
      }
      const prevTrigger = document.querySelector('[aria-controls="' + activeDrawerId + '"]');
      if (prevTrigger) prevTrigger.setAttribute("aria-expanded", "false");
    }

    lastTriggerBeforeDrawer = document.activeElement;
    activeDrawerId = drawerId;
    backdrop.hidden = false;
    targetDrawer.hidden = false;

    const triggerBtn = document.querySelector('[aria-controls="' + drawerId + '"]');
    if (triggerBtn) triggerBtn.setAttribute("aria-expanded", "true");

    window.requestAnimationFrame(function () {
      backdrop.classList.add("is-open");
      targetDrawer.classList.add("is-open");
      targetDrawer.focus();
    });

    syncScrollLock();
  }

  function closeAllDrawers(restoreFocus) {
    if (!activeDrawerId) return;
    const backdrop = document.getElementById("se-drawer-backdrop");
    const drawer = document.getElementById(activeDrawerId);
    const triggerBtn = document.querySelector('[aria-controls="' + activeDrawerId + '"]');
    if (triggerBtn) triggerBtn.setAttribute("aria-expanded", "false");

    if (drawer) drawer.classList.remove("is-open");
    if (backdrop) backdrop.classList.remove("is-open");

    const closedDrawer = drawer;
    activeDrawerId = null;
    syncScrollLock();

    window.setTimeout(function () {
      if (!activeDrawerId) {
        if (closedDrawer) closedDrawer.hidden = true;
        if (backdrop) backdrop.hidden = true;
      }
    }, 220);

    if (restoreFocus !== false && lastTriggerBeforeDrawer && typeof lastTriggerBeforeDrawer.focus === "function") {
      lastTriggerBeforeDrawer.focus();
    }
    lastTriggerBeforeDrawer = null;
  }

  function openModal(options) {
    const backdrop = document.getElementById("se-modal-backdrop");
    const modal = document.getElementById("se-modal");
    const eyebrowEl = document.getElementById("se-modal-eyebrow");
    const titleEl = document.getElementById("se-modal-title");
    const bodyEl = document.getElementById("se-modal-body");
    const footerEl = document.getElementById("se-modal-footer");
    if (!backdrop || !modal) return;

    if (!isModalOpen) {
      lastTriggerBeforeModal = document.activeElement;
    }
    isModalOpen = true;

    eyebrowEl.textContent = options.eyebrow || "";
    eyebrowEl.classList.toggle("d-none", !options.eyebrow);
    titleEl.textContent = options.title || "";

    bodyEl.textContent = "";
    if (options.bodyNode) {
      bodyEl.appendChild(options.bodyNode);
    }

    footerEl.textContent = "";
    const footerButtons = options.footerButtons || [];
    for (let i = 0; i < footerButtons.length; i += 1) {
      footerEl.appendChild(footerButtons[i]);
    }
    footerEl.classList.toggle("d-none", footerButtons.length === 0);

    backdrop.hidden = false;
    modal.hidden = false;
    window.requestAnimationFrame(function () {
      backdrop.classList.add("is-open");
      modal.classList.add("is-open");
      modal.focus();
    });

    syncScrollLock();
  }

  function closeModal(restoreFocus) {
    if (!isModalOpen) return;
    const backdrop = document.getElementById("se-modal-backdrop");
    const modal = document.getElementById("se-modal");

    modal.classList.remove("is-open");
    backdrop.classList.remove("is-open");
    isModalOpen = false;
    syncScrollLock();

    window.setTimeout(function () {
      if (!isModalOpen) {
        modal.hidden = true;
        backdrop.hidden = true;
      }
    }, 200);

    if (restoreFocus !== false && lastTriggerBeforeModal && typeof lastTriggerBeforeModal.focus === "function") {
      lastTriggerBeforeModal.focus();
    }
    lastTriggerBeforeModal = null;
  }

  function confirm(options) {
    const backdrop = document.getElementById("se-confirm-backdrop");
    const dialog = document.getElementById("se-confirm-dialog");
    const titleEl = document.getElementById("se-confirm-title");
    const msgEl = document.getElementById("se-confirm-message");
    const okBtn = document.getElementById("se-confirm-ok-btn");
    const cancelBtn = document.getElementById("se-confirm-cancel-btn");
    const iconWrap = document.getElementById("se-confirm-icon");
    if (!backdrop || !dialog) return;

    lastTriggerBeforeConfirm = document.activeElement;
    isConfirmOpen = true;
    confirmCallback = typeof options.onConfirm === "function" ? options.onConfirm : null;

    titleEl.textContent = options.title || "Confirm Action";
    msgEl.textContent = options.message || "Are you sure you want to continue?";
    okBtn.textContent = options.confirmText || "Confirm";
    cancelBtn.textContent = options.cancelText || "Cancel";
    okBtn.className = "btn " + (options.confirmBtnClass || "btn-danger");
    iconWrap.innerHTML = TOAST_ICONS.warning;

    backdrop.hidden = false;
    dialog.hidden = false;
    window.requestAnimationFrame(function () {
      backdrop.classList.add("is-open");
      dialog.classList.add("is-open");
      cancelBtn.focus();
    });

    syncScrollLock();
  }

  function closeConfirm(restoreFocus) {
    if (!isConfirmOpen) return;
    const backdrop = document.getElementById("se-confirm-backdrop");
    const dialog = document.getElementById("se-confirm-dialog");

    dialog.classList.remove("is-open");
    backdrop.classList.remove("is-open");
    isConfirmOpen = false;
    confirmCallback = null;
    syncScrollLock();

    window.setTimeout(function () {
      if (!isConfirmOpen) {
        dialog.hidden = true;
        backdrop.hidden = true;
      }
    }, 180);

    if (restoreFocus !== false && lastTriggerBeforeConfirm && typeof lastTriggerBeforeConfirm.focus === "function") {
      lastTriggerBeforeConfirm.focus();
    }
    lastTriggerBeforeConfirm = null;
  }

  function init() {
    const drawerBackdrop = document.getElementById("se-drawer-backdrop");
    if (drawerBackdrop) {
      drawerBackdrop.addEventListener("click", function () {
        closeAllDrawers();
      });
    }

    const closeDrawerBtns = document.querySelectorAll("[data-close-drawer]");
    for (let i = 0; i < closeDrawerBtns.length; i += 1) {
      closeDrawerBtns[i].addEventListener("click", function () {
        closeAllDrawers();
      });
    }

    const modalBackdrop = document.getElementById("se-modal-backdrop");
    const modalCloseBtn = document.getElementById("se-modal-close-btn");
    if (modalBackdrop) {
      modalBackdrop.addEventListener("click", function () {
        closeModal();
      });
    }
    if (modalCloseBtn) {
      modalCloseBtn.addEventListener("click", function () {
        closeModal();
      });
    }

    const confirmBackdrop = document.getElementById("se-confirm-backdrop");
    const confirmCancelBtn = document.getElementById("se-confirm-cancel-btn");
    const confirmOkBtn = document.getElementById("se-confirm-ok-btn");
    if (confirmBackdrop) {
      confirmBackdrop.addEventListener("click", function () {
        closeConfirm();
      });
    }
    if (confirmCancelBtn) {
      confirmCancelBtn.addEventListener("click", function () {
        closeConfirm();
      });
    }
    if (confirmOkBtn) {
      confirmOkBtn.addEventListener("click", function () {
        const cb = confirmCallback;
        closeConfirm(false);
        if (cb) cb();
      });
    }

    document.addEventListener("keydown", function (event) {
      if (event.key !== "Escape") return;
      if (isConfirmOpen) {
        closeConfirm();
      } else if (isModalOpen) {
        closeModal();
      } else if (activeDrawerId) {
        closeAllDrawers();
      }
    });
  }

  return {
    init: init,
    toast: toast,
    openDrawer: openDrawer,
    closeAllDrawers: closeAllDrawers,
    openModal: openModal,
    closeModal: closeModal,
    confirm: confirm,
    closeConfirm: closeConfirm
  };
})();

/* ==========================================================================
   Currency & Validation Helpers
   ========================================================================== */

function formatCurrency(amount) {
  return "$" + Number(amount).toFixed(2);
}

function findProductById(productId) {
  for (let i = 0; i < PRODUCTS.length; i += 1) {
    if (PRODUCTS[i].id === Number(productId)) {
      return PRODUCTS[i];
    }
  }
  return undefined;
}

function showInlineFeedback(element, message, type) {
  if (!element) return;
  element.className = "alert alert-" + type + " mt-3 mb-0";
  element.textContent = message;
}

function setFieldValidity(field, isValid, customErrorMessage) {
  if (!field) return;
  field.classList.toggle("is-valid", isValid);
  field.classList.toggle("is-invalid", !isValid);

  const feedback = field.parentElement.querySelector(".invalid-feedback");
  if (feedback && customErrorMessage && !isValid) {
    feedback.textContent = customErrorMessage;
  }
}

/* ==========================================================================
   Smooth Scrolling & Navbar Navigation Controller
   ========================================================================== */

function scrollToSection(sectionId) {
  const cleanId = sectionId.replace(/^#/, "");
  const header = document.getElementById("site-header");
  const navCollapseEl = document.getElementById("primaryNav");

  ShopEaseUI.closeConfirm(false);
  ShopEaseUI.closeModal(false);
  ShopEaseUI.closeAllDrawers(false);

  const performScroll = function () {
    if (cleanId === "hero" || cleanId === "") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      updateActiveNavLink("hero");
      return;
    }

    const targetEl = document.getElementById(cleanId);
    if (!targetEl) return;

    const headerHeight = header ? header.getBoundingClientRect().height : 72;
    const targetTop = targetEl.getBoundingClientRect().top + window.scrollY - headerHeight - 12;

    window.scrollTo({
      top: Math.max(0, targetTop),
      behavior: "smooth"
    });
    updateActiveNavLink(cleanId);
  };

  if (navCollapseEl && navCollapseEl.classList.contains("show") && typeof bootstrap !== "undefined") {
    let scrolled = false;
    const runOnce = function () {
      if (scrolled) return;
      scrolled = true;
      performScroll();
    };
    navCollapseEl.addEventListener("hidden.bs.collapse", runOnce, { once: true });
    const bsCollapse = bootstrap.Collapse.getOrCreateInstance(navCollapseEl);
    bsCollapse.hide();
    window.setTimeout(runOnce, 380);
  } else {
    performScroll();
  }
}

function updateActiveNavLink(sectionId) {
  const navLinks = document.querySelectorAll("#primaryNav .nav-link");
  for (let i = 0; i < navLinks.length; i += 1) {
    const hrefId = (navLinks[i].getAttribute("href") || "").replace(/^#/, "");
    const isMatch = hrefId === sectionId;
    navLinks[i].classList.toggle("active", isMatch);
    if (isMatch) {
      navLinks[i].setAttribute("aria-current", "page");
    } else {
      navLinks[i].removeAttribute("aria-current");
    }
  }
}

function setupNavigation() {
  const anchorLinks = document.querySelectorAll('a[href^="#"]');
  for (let i = 0; i < anchorLinks.length; i += 1) {
    anchorLinks[i].addEventListener("click", function (event) {
      const href = this.getAttribute("href");
      if (!href || href === "#" || href === "#main-content") return;

      const targetId = href.slice(1);
      if (document.getElementById(targetId)) {
        event.preventDefault();
        if (this.dataset.footerCategory) {
          setActiveCategory(this.dataset.footerCategory, true);
        }
        scrollToSection(targetId);
      }
    });
  }

  const trackedSections = ["hero", "categories", "new-arrivals", "promotions", "products"];
  let scrollTicking = false;

  function syncActiveNavOnScroll() {
    scrollTicking = false;
    const header = document.getElementById("site-header");
    const offset = (header ? header.getBoundingClientRect().height : 72) + 60;
    const scrollPos = window.scrollY + offset;

    let currentId = "hero";
    for (let i = 0; i < trackedSections.length; i += 1) {
      const sec = document.getElementById(trackedSections[i]);
      if (sec && sec.offsetTop <= scrollPos) {
        currentId = trackedSections[i];
      }
    }

    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40) {
      currentId = "products";
    }

    updateActiveNavLink(currentId);
  }

  window.addEventListener(
    "scroll",
    function () {
      if (!scrollTicking) {
        window.requestAnimationFrame(syncActiveNavOnScroll);
        scrollTicking = true;
      }
    },
    { passive: true }
  );
}

/* ==========================================================================
   Dynamic Product Cards & Storefront Collections
   ========================================================================== */

function createWishlistHeartIcon() {
  return '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg>';
}

function createProductCardCol(product, colClasses) {
  const col = document.createElement("div");
  col.className = colClasses;

  const article = document.createElement("article");
  article.className = "card product-card product-card-compact h-100";

  /* 1. Compact Image Area + Discount Badge (only when discounted) + 2. Wishlist Icon */
  const imgWrap = document.createElement("div");
  imgWrap.className = "product-img-wrap";

  if (product.discountPercent > 0) {
    const offerBadge = document.createElement("span");
    offerBadge.className = "product-badge product-badge-offer";
    offerBadge.textContent = "-" + product.discountPercent + "%";
    imgWrap.appendChild(offerBadge);
  }

  const wishBtn = document.createElement("button");
  wishBtn.type = "button";
  wishBtn.className = "wishlist-toggle-btn" + (isWishlisted(product.id) ? " is-wishlisted" : "");
  wishBtn.dataset.wishlistId = String(product.id);
  wishBtn.setAttribute("aria-pressed", String(isWishlisted(product.id)));
  wishBtn.setAttribute(
    "aria-label",
    (isWishlisted(product.id) ? "Remove " : "Add ") + product.name + " from wishlist"
  );
  wishBtn.innerHTML = createWishlistHeartIcon();
  wishBtn.addEventListener("click", function () {
    toggleWishlist(product.id);
  });
  imgWrap.appendChild(wishBtn);

  const img = document.createElement("img");
  img.src = product.image;
  img.alt = product.name;
  img.loading = "lazy";
  img.className = "product-img";
  imgWrap.appendChild(img);

  /* Card Body (Category, Name max 2 lines, Price/Original + Quick View, Add to Cart + Buy Now) */
  const body = document.createElement("div");
  body.className = "card-body d-flex flex-column";

  /* 3. Product Category */
  const catSpan = document.createElement("span");
  catSpan.className = "product-category";
  catSpan.textContent = product.category;

  /* 4. Product Name (max 2 lines) */
  const titleEl = document.createElement("h3");
  titleEl.className = "product-title card-title";
  titleEl.title = product.name;
  titleEl.textContent = product.name;

  /* Bottom pinned block for consistent row alignment */
  const bottomWrap = document.createElement("div");
  bottomWrap.className = "product-card-bottom mt-auto";

  /* 5. Price & Original Price + 6. Quick View Action */
  const priceRow = document.createElement("div");
  priceRow.className = "product-price-row";

  const priceGroup = document.createElement("div");
  priceGroup.className = "product-price-group";

  const priceEl = document.createElement("span");
  priceEl.className = "product-price";
  priceEl.textContent = formatCurrency(product.price);
  priceGroup.appendChild(priceEl);

  if (product.originalPrice) {
    const oldPriceEl = document.createElement("span");
    oldPriceEl.className = "product-price-old";
    oldPriceEl.textContent = formatCurrency(product.originalPrice);
    priceGroup.appendChild(oldPriceEl);
  }

  const quickBtn = document.createElement("button");
  quickBtn.type = "button";
  quickBtn.className = "btn-quick-link";
  quickBtn.setAttribute("aria-label", "Quick view " + product.name);
  quickBtn.innerHTML =
    '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle></svg><span>Quick View</span>';
  quickBtn.addEventListener("click", function () {
    openQuickView(product.id);
  });

  priceRow.appendChild(priceGroup);
  priceRow.appendChild(quickBtn);

  /* 7. Add to Cart (Primary) & 8. Buy Now (Secondary Outline) */
  const actionsRow = document.createElement("div");
  actionsRow.className = "product-card-actions";

  const addBtn = document.createElement("button");
  addBtn.type = "button";
  addBtn.className = "btn btn-brand btn-sm flex-grow-1";
  addBtn.textContent = "Add to Cart";
  addBtn.addEventListener("click", function () {
    addToCart(product.id, 1);
  });

  const buyBtn = document.createElement("button");
  buyBtn.type = "button";
  buyBtn.className = "btn btn-outline-neutral btn-sm btn-buy-now";
  buyBtn.textContent = "Buy Now";
  buyBtn.addEventListener("click", function () {
    buyNow(product.id);
  });

  actionsRow.appendChild(addBtn);
  actionsRow.appendChild(buyBtn);

  bottomWrap.appendChild(priceRow);
  bottomWrap.appendChild(actionsRow);

  body.appendChild(catSpan);
  body.appendChild(titleEl);
  body.appendChild(bottomWrap);

  article.appendChild(imgWrap);
  article.appendChild(body);
  col.appendChild(article);

  return col;
}

function renderCollections() {
  const bestGrid = document.getElementById("best-sellers-grid");
  const newGrid = document.getElementById("new-arrivals-grid");
  const featuredGrid = document.getElementById("featured-grid");

  if (bestGrid) {
    bestGrid.textContent = "";
    const bestItems = PRODUCTS.filter(function (p) {
      return p.isBestSeller;
    }).slice(0, 4);
    for (let i = 0; i < bestItems.length; i += 1) {
      bestGrid.appendChild(createProductCardCol(bestItems[i], "col-6 col-md-4 col-lg-3 product-col"));
    }
  }

  if (newGrid) {
    newGrid.textContent = "";
    const newItems = PRODUCTS.filter(function (p) {
      return p.isNewArrival;
    }).slice(0, 4);
    for (let i = 0; i < newItems.length; i += 1) {
      newGrid.appendChild(createProductCardCol(newItems[i], "col-6 col-md-4 col-lg-3 product-col"));
    }
  }

  if (featuredGrid) {
    featuredGrid.textContent = "";
    const featuredItems = PRODUCTS.filter(function (p) {
      return p.isFeatured;
    }).slice(0, 3);

    for (let i = 0; i < featuredItems.length; i += 1) {
      const product = featuredItems[i];
      const card = document.createElement("article");
      card.className = "featured-card" + (i === 0 ? " featured-card-primary" : "");

      const media = document.createElement("div");
      media.className = "featured-media";
      const img = document.createElement("img");
      img.src = product.image;
      img.alt = product.name;
      img.loading = "lazy";
      media.appendChild(img);

      const body = document.createElement("div");
      body.className = "featured-body";

      const badge = document.createElement("span");
      badge.className = "product-badge" + (product.discountPercent > 0 ? " product-badge-offer" : "");
      badge.textContent = product.discountPercent > 0 ? product.discountPercent + "% Off" : "Editor's Pick";

      const title = document.createElement("h3");
      title.className = "featured-title";
      title.textContent = product.name;

      const desc = document.createElement("p");
      desc.className = "featured-desc";
      desc.textContent = product.description;

      const footer = document.createElement("div");
      footer.className = "featured-footer";

      const price = document.createElement("span");
      price.className = "product-price";
      price.textContent = formatCurrency(product.price);

      const btnWrap = document.createElement("div");
      btnWrap.className = "d-flex flex-wrap gap-2";

      const quickBtn = document.createElement("button");
      quickBtn.type = "button";
      quickBtn.className = "btn btn-outline-neutral btn-sm";
      quickBtn.textContent = "Quick View";
      quickBtn.addEventListener("click", function () {
        openQuickView(product.id);
      });

      const addBtn = document.createElement("button");
      addBtn.type = "button";
      addBtn.className = "btn btn-brand btn-sm";
      addBtn.textContent = "Add to Cart";
      addBtn.addEventListener("click", function () {
        addToCart(product.id, 1);
      });

      btnWrap.appendChild(quickBtn);
      btnWrap.appendChild(addBtn);
      footer.appendChild(price);
      footer.appendChild(btnWrap);

      body.appendChild(badge);
      body.appendChild(title);
      body.appendChild(desc);
      body.appendChild(footer);

      card.appendChild(media);
      card.appendChild(body);
      featuredGrid.appendChild(card);
    }
  }
}

function updateProductCatalog() {
  const grid = document.getElementById("product-grid");
  const resultCountEl = document.getElementById("product-result-count");
  const emptyStateEl = document.getElementById("no-products-state");
  if (!grid) return;

  const query = state.searchQuery.trim().toLowerCase();

  const filtered = PRODUCTS.filter(function (product) {
    const matchesCategory =
      state.activeCategory === "All" || product.category === state.activeCategory;

    let matchesCollection = true;
    if (state.collectionFilter === "offers") {
      matchesCollection = product.discountPercent > 0;
    } else if (state.collectionFilter === "best-sellers") {
      matchesCollection = product.isBestSeller;
    } else if (state.collectionFilter === "new-arrivals") {
      matchesCollection = product.isNewArrival;
    }

    const matchesSearch =
      query === "" ||
      product.name.toLowerCase().includes(query) ||
      product.category.toLowerCase().includes(query) ||
      product.description.toLowerCase().includes(query);

    return matchesCategory && matchesCollection && matchesSearch;
  });

  filtered.sort(function (a, b) {
    if (state.sortOrder === "price-asc") return a.price - b.price;
    if (state.sortOrder === "price-desc") return b.price - a.price;
    if (state.sortOrder === "rating-desc") return b.rating - a.rating || b.reviewCount - a.reviewCount;
    if (state.sortOrder === "name-asc") return a.name.localeCompare(b.name);
    return a.id - b.id;
  });

  grid.textContent = "";
  for (let i = 0; i < filtered.length; i += 1) {
    grid.appendChild(createProductCardCol(filtered[i], "col-6 col-md-4 col-lg-3 product-col"));
  }

  resultCountEl.textContent =
    "Showing " + filtered.length + (filtered.length === 1 ? " product" : " products");

  emptyStateEl.classList.toggle("d-none", filtered.length > 0);
}

function setActiveCategory(category, notifyUser) {
  state.activeCategory = category;

  const categoryCards = document.querySelectorAll(".category-card");
  for (let i = 0; i < categoryCards.length; i += 1) {
    const card = categoryCards[i];
    const isMatch = card.dataset.category === category;
    card.classList.toggle("active", isMatch);
    card.setAttribute("aria-pressed", String(isMatch));
  }

  const filterPills = document.querySelectorAll(".filter-pill");
  for (let i = 0; i < filterPills.length; i += 1) {
    const pill = filterPills[i];
    pill.classList.toggle("active", pill.dataset.category === category);
  }

  updateProductCatalog();

  if (notifyUser) {
    ShopEaseUI.toast({
      type: "info",
      title: "Category Filter",
      message: category === "All" ? "Showing all 24 products." : "Filtered catalog by " + category + "."
    });
  }
}

/* ==========================================================================
   Shopping Cart, Floating Button, Promo & Checkout Modal Flow
   ========================================================================== */

function addToCart(productId, qty) {
  const product = findProductById(productId);
  if (!product) return;

  const amountToAdd = typeof qty === "number" && qty > 0 ? qty : 1;
  let existingItem = null;

  for (let i = 0; i < state.cart.length; i += 1) {
    if (state.cart[i].id === product.id) {
      existingItem = state.cart[i];
      break;
    }
  }

  if (existingItem) {
    existingItem.quantity += amountToAdd;
  } else {
    state.cart.push({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      quantity: amountToAdd
    });
  }

  saveState();
  renderCart();
  ShopEaseUI.toast({
    type: "success",
    title: "Added to Bag",
    message: product.name + " (" + amountToAdd + "x) — " + formatCurrency(product.price)
  });
}

function buyNow(productId) {
  const product = findProductById(productId);
  if (!product) return;

  addToCart(productId, 1);
  openCheckoutModal();
}

function updateCartQuantity(productId, delta) {
  for (let i = 0; i < state.cart.length; i += 1) {
    if (state.cart[i].id === productId) {
      const nextQty = state.cart[i].quantity + delta;
      if (nextQty <= 0) {
        requestRemoveFromCart(productId);
        return;
      }
      state.cart[i].quantity = nextQty;
      const updatedName = state.cart[i].name;
      saveState();
      renderCart();
      ShopEaseUI.toast({
        type: "info",
        title: "Quantity Updated",
        message: updatedName + " quantity set to " + nextQty + "."
      });
      return;
    }
  }
}

function removeFromCart(productId) {
  for (let i = 0; i < state.cart.length; i += 1) {
    if (state.cart[i].id === productId) {
      const removedName = state.cart[i].name;
      state.cart.splice(i, 1);
      saveState();
      renderCart();
      ShopEaseUI.toast({
        type: "warning",
        title: "Item Removed",
        message: removedName + " was removed from your bag."
      });
      return;
    }
  }
}

function requestRemoveFromCart(productId) {
  const product = findProductById(productId);
  const label = product ? product.name : "this item";
  ShopEaseUI.confirm({
    title: "Remove Cart Item",
    message: 'Remove "' + label + '" from your shopping bag?',
    confirmText: "Remove Item",
    onConfirm: function () {
      removeFromCart(productId);
    }
  });
}

function clearCart(silent) {
  state.cart = [];
  saveState();
  renderCart();
  if (!silent) {
    ShopEaseUI.toast({
      type: "info",
      title: "Cart Cleared",
      message: "All items were removed from your shopping bag."
    });
  }
}

function requestClearCart() {
  if (state.cart.length === 0) return;
  ShopEaseUI.confirm({
    title: "Clear Shopping Cart",
    message: "Remove all " + calculateCartTotal().itemCount + " items from your shopping bag?",
    confirmText: "Clear Cart",
    onConfirm: function () {
      clearCart(false);
    }
  });
}

/**
 * Calculates cart item count, subtotal, discount, and final total using a for loop.
 * @returns {{ itemCount: number, subtotal: number, discountAmount: number, total: number }}
 */
function calculateCartTotal() {
  let itemCount = 0;
  let subtotal = 0;

  for (let i = 0; i < state.cart.length; i += 1) {
    const item = state.cart[i];
    itemCount += item.quantity;
    subtotal += item.price * item.quantity;
  }

  let total = subtotal;
  let discountAmount = 0;

  if (state.promoPercent > 0 && subtotal > 0) {
    total = getDiscountedPrice(subtotal, state.promoPercent);
    discountAmount = Number((subtotal - total).toFixed(2));
  }

  return {
    itemCount: itemCount,
    subtotal: Number(subtotal.toFixed(2)),
    discountAmount: discountAmount,
    total: Number(total.toFixed(2))
  };
}

function buildQtyControl(item) {
  const qtyControl = document.createElement("div");
  qtyControl.className = "cart-qty-control";

  const decBtn = document.createElement("button");
  decBtn.type = "button";
  decBtn.className = "cart-qty-btn";
  decBtn.setAttribute("aria-label", "Decrease quantity for " + item.name);
  decBtn.textContent = "-";
  decBtn.addEventListener("click", function () {
    updateCartQuantity(item.id, -1);
  });

  const qtyValue = document.createElement("span");
  qtyValue.className = "cart-qty-value";
  qtyValue.textContent = String(item.quantity);

  const incBtn = document.createElement("button");
  incBtn.type = "button";
  incBtn.className = "cart-qty-btn";
  incBtn.setAttribute("aria-label", "Increase quantity for " + item.name);
  incBtn.textContent = "+";
  incBtn.addEventListener("click", function () {
    updateCartQuantity(item.id, 1);
  });

  qtyControl.appendChild(decBtn);
  qtyControl.appendChild(qtyValue);
  qtyControl.appendChild(incBtn);
  return qtyControl;
}

function renderCart() {
  const totals = calculateCartTotal();

  const floatingCount = document.getElementById("floating-cart-count");
  const drawerCount = document.getElementById("drawer-cart-count");
  const drawerBody = document.getElementById("drawer-cart-body");
  const drawerSubtotal = document.getElementById("drawer-cart-subtotal");
  const drawerDiscountRow = document.getElementById("drawer-discount-row");
  const drawerPromoLabel = document.getElementById("drawer-promo-label");
  const drawerDiscountAmt = document.getElementById("drawer-cart-discount");
  const drawerTotal = document.getElementById("drawer-cart-total");
  const drawerClearBtn = document.getElementById("drawer-clear-btn");
  const drawerCheckoutBtn = document.getElementById("drawer-checkout-btn");
  const drawerPromoInput = document.getElementById("drawer-promo-input");
  const drawerRemovePromoBtn = document.getElementById("drawer-remove-promo-btn");

  if (floatingCount) floatingCount.textContent = String(totals.itemCount);
  if (drawerCount) drawerCount.textContent = String(totals.itemCount);
  if (drawerSubtotal) drawerSubtotal.textContent = formatCurrency(totals.subtotal);
  if (drawerTotal) drawerTotal.textContent = formatCurrency(totals.total);

  if (drawerPromoInput && state.promoCode) {
    drawerPromoInput.value = state.promoCode;
  }
  if (drawerRemovePromoBtn) {
    drawerRemovePromoBtn.classList.toggle("d-none", !state.promoCode);
  }

  if (drawerDiscountRow) {
    if (totals.discountAmount > 0) {
      drawerDiscountRow.classList.remove("d-none");
      if (drawerPromoLabel) drawerPromoLabel.textContent = state.promoCode + " -" + state.promoPercent + "%";
      if (drawerDiscountAmt) drawerDiscountAmt.textContent = "-" + formatCurrency(totals.discountAmount);
    } else {
      drawerDiscountRow.classList.add("d-none");
    }
  }

  if (!drawerBody) return;
  drawerBody.textContent = "";

  if (state.cart.length === 0) {
    drawerClearBtn.classList.add("d-none");
    drawerCheckoutBtn.disabled = true;

    const emptyBox = document.createElement("div");
    emptyBox.className = "empty-state";
    const p1 = document.createElement("p");
    p1.className = "fw-semibold mb-1";
    p1.textContent = "Your bag is currently empty.";
    const p2 = document.createElement("p");
    p2.className = "text-secondary small mb-3";
    p2.textContent = "Explore our 24 curated essentials and add items to begin checkout.";
    const browseBtn = document.createElement("button");
    browseBtn.type = "button";
    browseBtn.className = "btn btn-brand btn-sm";
    browseBtn.textContent = "Browse Catalog";
    browseBtn.addEventListener("click", function () {
      scrollToSection("products");
    });

    emptyBox.appendChild(p1);
    emptyBox.appendChild(p2);
    emptyBox.appendChild(browseBtn);
    drawerBody.appendChild(emptyBox);
    return;
  }

  drawerClearBtn.classList.remove("d-none");
  drawerCheckoutBtn.disabled = false;

  for (let i = 0; i < state.cart.length; i += 1) {
    const item = state.cart[i];
    const row = document.createElement("div");
    row.className = "se-drawer-item";

    const img = document.createElement("img");
    img.src = item.image;
    img.alt = item.name;
    img.className = "se-drawer-thumb";

    const info = document.createElement("div");
    info.className = "flex-grow-1 min-w-0";

    const title = document.createElement("p");
    title.className = "fw-semibold small mb-1";
    title.textContent = item.name;

    const price = document.createElement("p");
    price.className = "text-secondary small tabular-nums mb-2";
    price.textContent = formatCurrency(item.price) + " each · Subtotal " + formatCurrency(item.price * item.quantity);

    const actionsRow = document.createElement("div");
    actionsRow.className = "d-flex align-items-center justify-content-between gap-2";
    actionsRow.appendChild(buildQtyControl(item));

    const removeBtn = document.createElement("button");
    removeBtn.type = "button";
    removeBtn.className = "btn btn-link btn-sm text-danger p-0 text-decoration-none";
    removeBtn.textContent = "Remove";
    removeBtn.addEventListener("click", function () {
      requestRemoveFromCart(item.id);
    });
    actionsRow.appendChild(removeBtn);

    info.appendChild(title);
    info.appendChild(price);
    info.appendChild(actionsRow);

    row.appendChild(img);
    row.appendChild(info);
    drawerBody.appendChild(row);
  }
}

function applyPromoCode(rawCode, silentToast) {
  const code = (rawCode || "").trim().toUpperCase();
  const feedbackEl = document.getElementById("drawer-promo-feedback");

  if (code === "") {
    if (feedbackEl) {
      feedbackEl.className = "small text-danger mt-1 mb-0";
      feedbackEl.textContent = "Enter a promo code (e.g., SAVE15).";
    }
    if (!silentToast) {
      ShopEaseUI.toast({
        type: "error",
        title: "Missing Coupon Code",
        message: "Enter SAVE15 or WELCOME10 before applying."
      });
    }
    return false;
  }

  if (Object.prototype.hasOwnProperty.call(PROMO_CODES, code)) {
    state.promoCode = code;
    state.promoPercent = PROMO_CODES[code];
    saveState();
    renderCart();
    if (feedbackEl) {
      feedbackEl.className = "small text-brand fw-medium mt-1 mb-0";
      feedbackEl.textContent = "Code " + code + " active (" + state.promoPercent + "% off).";
    }
    if (!silentToast) {
      ShopEaseUI.toast({
        type: "success",
        title: "Coupon Applied",
        message: code + " applied for " + state.promoPercent + "% off your bag."
      });
    }
    return true;
  }

  if (feedbackEl) {
    feedbackEl.className = "small text-danger mt-1 mb-0";
    feedbackEl.textContent = "Invalid code. Try SAVE15 or WELCOME10.";
  }
  if (!silentToast) {
    ShopEaseUI.toast({
      type: "error",
      title: "Invalid Coupon",
      message: '"' + code + '" is not valid. Try SAVE15 or WELCOME10.'
    });
  }
  return false;
}

function removePromoCode() {
  if (!state.promoCode) return;
  const oldCode = state.promoCode;
  state.promoCode = "";
  state.promoPercent = 0;
  saveState();
  const input = document.getElementById("drawer-promo-input");
  const feedbackEl = document.getElementById("drawer-promo-feedback");
  if (input) input.value = "";
  if (feedbackEl) {
    feedbackEl.className = "small text-secondary mt-1 mb-0";
    feedbackEl.textContent = "Coupon " + oldCode + " removed.";
  }
  renderCart();
  ShopEaseUI.toast({
    type: "info",
    title: "Coupon Removed",
    message: "Removed promo code " + oldCode + "."
  });
}

/* ==========================================================================
   Checkout Modal & Order Confirmation Modal (Accessible via Cart Flow)
   ========================================================================== */

function openCheckoutModal() {
  if (state.cart.length === 0) {
    ShopEaseUI.toast({
      type: "warning",
      title: "Empty Bag",
      message: "Add at least one product before starting checkout."
    });
    return;
  }

  ShopEaseUI.closeAllDrawers(false);

  const totals = calculateCartTotal();
  const container = document.createElement("div");

  /* Order summary bar */
  const summaryBar = document.createElement("div");
  summaryBar.className = "contact-meta-grid mb-3";

  const itemsCell = document.createElement("div");
  itemsCell.innerHTML =
    '<span class="contact-meta-label">Items in Bag</span><span class="contact-meta-value">' +
    totals.itemCount +
    (totals.itemCount === 1 ? " item" : " items") +
    "</span>";

  const totalCell = document.createElement("div");
  totalCell.innerHTML =
    '<span class="contact-meta-label">Order Total</span><span class="contact-meta-value text-brand tabular-nums">' +
    formatCurrency(totals.total) +
    (totals.discountAmount > 0 ? " (Saved " + formatCurrency(totals.discountAmount) + ")" : "") +
    "</span>";

  summaryBar.appendChild(itemsCell);
  summaryBar.appendChild(totalCell);
  container.appendChild(summaryBar);

  /* Checkout Form inside Modal */
  const form = document.createElement("form");
  form.id = "modal-checkout-form";
  form.noValidate = true;

  const defaultName = state.user ? state.user.name : "";
  const defaultEmail = state.user ? state.user.email : "";

  form.innerHTML =
    '<div class="mb-3">' +
    '<label for="modal-checkout-name" class="form-label">Customer Name <span class="text-danger">*</span></label>' +
    '<input type="text" id="modal-checkout-name" class="form-control" placeholder="e.g., Nadia Rahman" required>' +
    '<div class="invalid-feedback">Please enter your full name (at least 2 letters).</div>' +
    "</div>" +
    '<div class="row g-3 mb-3">' +
    '<div class="col-12 col-sm-6">' +
    '<label for="modal-checkout-email" class="form-label">Email <span class="text-danger">*</span></label>' +
    '<input type="email" id="modal-checkout-email" class="form-control" placeholder="you@example.com" required>' +
    '<div class="invalid-feedback">Please enter a valid email address.</div>' +
    "</div>" +
    '<div class="col-12 col-sm-6">' +
    '<label for="modal-checkout-phone" class="form-label">Phone Number <span class="text-danger">*</span></label>' +
    '<input type="tel" id="modal-checkout-phone" class="form-control" placeholder="e.g., 01712345678" required>' +
    '<div class="invalid-feedback">Please enter a valid phone number (10–15 digits).</div>' +
    "</div>" +
    "</div>" +
    '<div class="mb-3">' +
    '<label for="modal-checkout-address" class="form-label">Shipping Address <span class="text-danger">*</span></label>' +
    '<textarea id="modal-checkout-address" class="form-control" rows="2" placeholder="House, street, area, and city" required></textarea>' +
    '<div class="invalid-feedback">Please enter your complete shipping address.</div>' +
    "</div>" +
    '<div class="row g-3">' +
    '<div class="col-12 col-sm-6">' +
    '<label for="modal-checkout-payment" class="form-label">Payment Method <span class="text-danger">*</span></label>' +
    '<select id="modal-checkout-payment" class="form-select" required>' +
    '<option value="">Select payment method</option>' +
    '<option value="card">Credit / Debit Card</option>' +
    '<option value="cod">Cash on Delivery</option>' +
    '<option value="mobile">Mobile Wallet</option>' +
    "</select>" +
    '<div class="invalid-feedback">Please select a payment method.</div>' +
    "</div>" +
    '<div class="col-12 col-sm-6">' +
    '<label for="modal-checkout-notes" class="form-label">Delivery Note (Optional)</label>' +
    '<input type="text" id="modal-checkout-notes" class="form-control" placeholder="Drop-off or gate note">' +
    "</div>" +
    "</div>" +
    '<div id="modal-checkout-feedback" class="alert mt-3 mb-0 d-none" role="alert" aria-live="polite"></div>';

  container.appendChild(form);

  const nameInput = form.querySelector("#modal-checkout-name");
  const emailInput = form.querySelector("#modal-checkout-email");
  nameInput.value = defaultName;
  emailInput.value = defaultEmail;

  const backBtn = document.createElement("button");
  backBtn.type = "button";
  backBtn.className = "btn btn-outline-neutral";
  backBtn.textContent = "Back to Cart";
  backBtn.addEventListener("click", function () {
    ShopEaseUI.closeModal(false);
    ShopEaseUI.openDrawer("se-cart-drawer");
  });

  const submitBtn = document.createElement("button");
  submitBtn.type = "submit";
  submitBtn.className = "btn btn-brand";
  submitBtn.textContent = "Place Order (" + formatCurrency(totals.total) + ")";
  submitBtn.addEventListener("click", function () {
    form.requestSubmit();
  });

  form.addEventListener("submit", function (event) {
    event.preventDefault();

    const phoneInput = form.querySelector("#modal-checkout-phone");
    const addressInput = form.querySelector("#modal-checkout-address");
    const paymentSelect = form.querySelector("#modal-checkout-payment");
    const feedbackEl = form.querySelector("#modal-checkout-feedback");

    const nameVal = nameInput.value.trim();
    const emailVal = emailInput.value.trim();
    const phoneRaw = phoneInput.value.trim();
    const phoneDigits = phoneRaw.replace(/[\s\-()+]/g, "");
    const addressVal = addressInput.value.trim();
    const paymentVal = paymentSelect.value;

    const isNameValid = nameVal.length >= 2 && /^[A-Za-z\s.'-]+$/.test(nameVal);
    const isEmailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailVal);
    const isPhoneValid = /^\d{10,15}$/.test(phoneDigits);
    const isAddressValid = addressVal.length >= 5;
    const isPaymentValid = paymentVal !== "";

    setFieldValidity(
      nameInput,
      isNameValid,
      nameVal === "" ? "Customer name is required." : "Please enter a valid name (at least 2 letters)."
    );
    setFieldValidity(
      emailInput,
      isEmailValid,
      emailVal === "" ? "Email address is required." : "Please enter a valid email address."
    );
    setFieldValidity(
      phoneInput,
      isPhoneValid,
      phoneRaw === "" ? "Phone number is required." : "Enter a valid phone number (10 to 15 digits)."
    );
    setFieldValidity(
      addressInput,
      isAddressValid,
      addressVal === "" ? "Shipping address is required." : "Please enter your full address."
    );
    setFieldValidity(paymentSelect, isPaymentValid, "Please select a payment method.");

    if (!isNameValid || !isEmailValid || !isPhoneValid || !isAddressValid || !isPaymentValid) {
      const errMsg = "Please complete all highlighted required fields before placing your order.";
      showInlineFeedback(feedbackEl, errMsg, "danger");
      ShopEaseUI.toast({
        type: "error",
        title: "Checkout Validation Error",
        message: errMsg
      });
      return;
    }

    const snapshotItems = state.cart.map(function (item) {
      return { name: item.name, price: item.price, quantity: item.quantity };
    });
    const latestTotals = calculateCartTotal();
    const paymentLabel = paymentSelect.options[paymentSelect.selectedIndex].text;
    const orderRef = "SE-" + String(Date.now()).slice(-6);

    state.promoCode = "";
    state.promoPercent = 0;
    clearCart(true);

    ShopEaseUI.toast({
      type: "success",
      title: "Order Confirmed",
      message: "Order " + orderRef + " placed for " + formatCurrency(latestTotals.total) + "."
    });

    openOrderConfirmationModal({
      orderRef: orderRef,
      name: nameVal,
      email: emailVal,
      address: addressVal,
      paymentLabel: paymentLabel,
      items: snapshotItems,
      total: latestTotals.total
    });
  });

  ShopEaseUI.openModal({
    eyebrow: "Checkout",
    title: "Order & Shipping Details",
    bodyNode: container,
    footerButtons: [backBtn, submitBtn]
  });
}

function openOrderConfirmationModal(orderDetails) {
  const body = document.createElement("div");

  const lead = document.createElement("p");
  lead.className = "text-secondary small mb-3";
  lead.textContent =
    "Your order details have been validated locally for this storefront demo. Summary below:";

  const metaBox = document.createElement("div");
  metaBox.className = "contact-meta-grid mb-3";

  const fields = [
    ["Order Reference", orderDetails.orderRef],
    ["Customer", orderDetails.name],
    ["Payment", orderDetails.paymentLabel],
    ["Shipping To", orderDetails.address]
  ];
  for (let i = 0; i < fields.length; i += 1) {
    const item = document.createElement("div");
    const lbl = document.createElement("span");
    lbl.className = "contact-meta-label";
    lbl.textContent = fields[i][0];
    const val = document.createElement("span");
    val.className = "contact-meta-value";
    val.textContent = fields[i][1];
    item.appendChild(lbl);
    item.appendChild(val);
    metaBox.appendChild(item);
  }

  const list = document.createElement("ul");
  list.className = "se-order-summary-list mb-3";
  for (let i = 0; i < orderDetails.items.length; i += 1) {
    const item = orderDetails.items[i];
    const li = document.createElement("li");
    const left = document.createElement("span");
    left.textContent = item.name + " × " + item.quantity;
    const right = document.createElement("strong");
    right.className = "tabular-nums";
    right.textContent = formatCurrency(item.price * item.quantity);
    li.appendChild(left);
    li.appendChild(right);
    list.appendChild(li);
  }

  const totalBar = document.createElement("div");
  totalBar.className = "d-flex justify-content-between align-items-center pt-2 border-top";
  const totalLbl = document.createElement("span");
  totalLbl.className = "fw-bold";
  totalLbl.textContent = "Total Confirmed";
  const totalAmt = document.createElement("strong");
  totalAmt.className = "fs-5 text-brand tabular-nums";
  totalAmt.textContent = formatCurrency(orderDetails.total);
  totalBar.appendChild(totalLbl);
  totalBar.appendChild(totalAmt);

  body.appendChild(lead);
  body.appendChild(metaBox);
  body.appendChild(list);
  body.appendChild(totalBar);

  const continueBtn = document.createElement("button");
  continueBtn.type = "button";
  continueBtn.className = "btn btn-brand";
  continueBtn.textContent = "Continue Shopping";
  continueBtn.addEventListener("click", function () {
    ShopEaseUI.closeModal(false);
    scrollToSection("products");
  });

  ShopEaseUI.openModal({
    eyebrow: "Order Confirmed",
    title: "Thank you, " + orderDetails.name,
    bodyNode: body,
    footerButtons: [continueBtn]
  });
}

/* ==========================================================================
   Navbar Profile Icon: Authentication Modal & Profile Dashboard Modal
   ========================================================================== */

function syncProfileIconState() {
  const profileBtn = document.getElementById("profile-nav-btn");
  const statusDot = document.getElementById("profile-status-dot");
  if (!profileBtn || !statusDot) return;

  const isSignedIn = Boolean(state.user);
  profileBtn.classList.toggle("is-signed-in", isSignedIn);
  statusDot.classList.toggle("d-none", !isSignedIn);
  profileBtn.setAttribute(
    "aria-label",
    isSignedIn
      ? "Open customer profile for " + state.user.name
      : "Sign in or create customer account"
  );
}

function handleProfileIconClick() {
  if (state.user) {
    openProfileDashboardModal();
  } else {
    openAuthModal();
  }
}

function openAuthModal() {
  const wrapper = document.createElement("div");

  const notice = document.createElement("p");
  notice.className = "small text-secondary mb-3";
  notice.textContent =
    "Frontend demonstration mode: profiles are stored locally in your browser without a remote server.";

  const tabNav = document.createElement("ul");
  tabNav.className = "nav nav-pills account-tabs mb-3";
  tabNav.setAttribute("role", "tablist");
  tabNav.innerHTML =
    '<li class="nav-item" role="presentation"><button class="nav-link active" type="button" data-auth-tab="login">Sign In</button></li>' +
    '<li class="nav-item" role="presentation"><button class="nav-link" type="button" data-auth-tab="register">Create Account</button></li>';

  const loginForm = document.createElement("form");
  loginForm.noValidate = true;
  loginForm.innerHTML =
    '<div class="mb-3">' +
    '<label for="auth-login-email" class="form-label">Email Address</label>' +
    '<input type="email" id="auth-login-email" class="form-control" placeholder="member@example.com" required>' +
    '<div class="invalid-feedback">Please enter a valid email address.</div>' +
    "</div>" +
    '<div class="mb-3">' +
    '<label for="auth-login-password" class="form-label">Password</label>' +
    '<input type="password" id="auth-login-password" class="form-control" placeholder="Minimum 6 characters" minlength="6" required>' +
    '<div class="invalid-feedback">Password must be at least 6 characters.</div>' +
    "</div>" +
    '<button type="submit" class="btn btn-brand w-100">Sign In</button>' +
    '<div id="auth-login-feedback" class="alert mt-3 mb-0 d-none" role="alert"></div>';

  const registerForm = document.createElement("form");
  registerForm.className = "d-none";
  registerForm.noValidate = true;
  registerForm.innerHTML =
    '<div class="mb-3">' +
    '<label for="auth-reg-name" class="form-label">Full Name</label>' +
    '<input type="text" id="auth-reg-name" class="form-control" placeholder="Your full name" required>' +
    '<div class="invalid-feedback">Please enter your full name (at least 2 characters).</div>' +
    "</div>" +
    '<div class="mb-3">' +
    '<label for="auth-reg-email" class="form-label">Email Address</label>' +
    '<input type="email" id="auth-reg-email" class="form-control" placeholder="you@example.com" required>' +
    '<div class="invalid-feedback">Please enter a valid email address.</div>' +
    "</div>" +
    '<div class="row g-3 mb-3">' +
    '<div class="col-12 col-sm-6">' +
    '<label for="auth-reg-pass" class="form-label">Password</label>' +
    '<input type="password" id="auth-reg-pass" class="form-control" placeholder="Min. 6 characters" minlength="6" required>' +
    '<div class="invalid-feedback">Minimum 6 characters required.</div>' +
    "</div>" +
    '<div class="col-12 col-sm-6">' +
    '<label for="auth-reg-confirm" class="form-label">Confirm Password</label>' +
    '<input type="password" id="auth-reg-confirm" class="form-control" placeholder="Repeat password" minlength="6" required>' +
    '<div class="invalid-feedback">Passwords must match.</div>' +
    "</div>" +
    "</div>" +
    '<button type="submit" class="btn btn-brand w-100">Create Account</button>' +
    '<div id="auth-reg-feedback" class="alert mt-3 mb-0 d-none" role="alert"></div>';

  wrapper.appendChild(notice);
  wrapper.appendChild(tabNav);
  wrapper.appendChild(loginForm);
  wrapper.appendChild(registerForm);

  const tabBtns = tabNav.querySelectorAll("[data-auth-tab]");
  for (let i = 0; i < tabBtns.length; i += 1) {
    tabBtns[i].addEventListener("click", function () {
      const target = this.dataset.authTab;
      for (let j = 0; j < tabBtns.length; j += 1) {
        tabBtns[j].classList.toggle("active", tabBtns[j].dataset.authTab === target);
      }
      loginForm.classList.toggle("d-none", target !== "login");
      registerForm.classList.toggle("d-none", target !== "register");
    });
  }

  loginForm.addEventListener("submit", function (event) {
    event.preventDefault();
    const emailInput = loginForm.querySelector("#auth-login-email");
    const passInput = loginForm.querySelector("#auth-login-password");
    const feedback = loginForm.querySelector("#auth-login-feedback");

    const email = emailInput.value.trim();
    const pass = passInput.value;
    const isEmailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    const isPassValid = pass.length >= 6;

    setFieldValidity(emailInput, isEmailValid);
    setFieldValidity(passInput, isPassValid);

    if (!isEmailValid || !isPassValid) {
      const errMsg = !isEmailValid ? "Please enter a valid email address." : "Password must be at least 6 characters.";
      showInlineFeedback(feedback, errMsg, "danger");
      ShopEaseUI.toast({ type: "error", title: "Sign In Error", message: errMsg });
      return;
    }

    const displayName = email.split("@")[0];
    state.user = { name: displayName, email: email };
    saveState();
    syncProfileIconState();

    ShopEaseUI.toast({
      type: "success",
      title: "Signed In",
      message: "Signed in locally as " + displayName + "."
    });
    openProfileDashboardModal();
  });

  registerForm.addEventListener("submit", function (event) {
    event.preventDefault();
    const nameInput = registerForm.querySelector("#auth-reg-name");
    const emailInput = registerForm.querySelector("#auth-reg-email");
    const passInput = registerForm.querySelector("#auth-reg-pass");
    const confirmInput = registerForm.querySelector("#auth-reg-confirm");
    const feedback = registerForm.querySelector("#auth-reg-feedback");

    const fullName = nameInput.value.trim();
    const email = emailInput.value.trim();
    const pass = passInput.value;
    const confirm = confirmInput.value;

    const isNameValid = fullName.length >= 2;
    const isEmailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    const isPassValid = pass.length >= 6;
    const isMatch = isPassValid && pass === confirm;

    setFieldValidity(nameInput, isNameValid);
    setFieldValidity(emailInput, isEmailValid);
    setFieldValidity(passInput, isPassValid);
    setFieldValidity(confirmInput, isMatch);

    if (!isNameValid || !isEmailValid || !isPassValid || !isMatch) {
      const errMsg = !isNameValid
        ? "Please enter your full name."
        : !isEmailValid
          ? "Please enter a valid email address."
          : !isPassValid
            ? "Password must be at least 6 characters."
            : "Passwords do not match.";
      showInlineFeedback(feedback, errMsg, "danger");
      ShopEaseUI.toast({ type: "error", title: "Registration Error", message: errMsg });
      return;
    }

    state.user = { name: fullName, email: email };
    saveState();
    syncProfileIconState();

    ShopEaseUI.toast({
      type: "success",
      title: "Account Created",
      message: "Welcome, " + fullName + ". Your local profile is active."
    });
    openProfileDashboardModal();
  });

  ShopEaseUI.openModal({
    eyebrow: "Member Access",
    title: "Sign In or Create Account",
    bodyNode: wrapper,
    footerButtons: []
  });
}

function openProfileDashboardModal() {
  if (!state.user) {
    openAuthModal();
    return;
  }

  const totals = calculateCartTotal();
  const wrapper = document.createElement("div");

  const profileCard = document.createElement("div");
  profileCard.className = "account-profile-box mb-3";

  const roleNote = document.createElement("span");
  roleNote.className = "demo-tag mb-2 d-inline-block";
  roleNote.textContent = "Local Frontend Profile";

  const nameHeading = document.createElement("h3");
  nameHeading.className = "h5 fw-bold mb-1";
  nameHeading.textContent = state.user.name;

  const emailLine = document.createElement("p");
  emailLine.className = "text-secondary small mb-0";
  emailLine.textContent = state.user.email;

  profileCard.appendChild(roleNote);
  profileCard.appendChild(nameHeading);
  profileCard.appendChild(emailLine);

  const statsGrid = document.createElement("div");
  statsGrid.className = "contact-meta-grid mb-3";
  statsGrid.innerHTML =
    '<div><span class="contact-meta-label">Saved Wishlist</span><span class="contact-meta-value">' +
    state.wishlist.length +
    (state.wishlist.length === 1 ? " item" : " items") +
    "</span></div>" +
    '<div><span class="contact-meta-label">Shopping Bag</span><span class="contact-meta-value">' +
    totals.itemCount +
    " items (" +
    formatCurrency(totals.total) +
    ")</span></div>";

  const quickActions = document.createElement("div");
  quickActions.className = "d-flex flex-wrap gap-2";

  const wishBtn = document.createElement("button");
  wishBtn.type = "button";
  wishBtn.className = "btn btn-outline-brand btn-sm";
  wishBtn.textContent = "Open Wishlist";
  wishBtn.addEventListener("click", function () {
    ShopEaseUI.closeModal(false);
    ShopEaseUI.openDrawer("se-wishlist-drawer");
  });

  const bagBtn = document.createElement("button");
  bagBtn.type = "button";
  bagBtn.className = "btn btn-outline-neutral btn-sm";
  bagBtn.textContent = "Open Shopping Bag";
  bagBtn.addEventListener("click", function () {
    ShopEaseUI.closeModal(false);
    ShopEaseUI.openDrawer("se-cart-drawer");
  });

  quickActions.appendChild(wishBtn);
  quickActions.appendChild(bagBtn);

  wrapper.appendChild(profileCard);
  wrapper.appendChild(statsGrid);
  wrapper.appendChild(quickActions);

  const closeBtn = document.createElement("button");
  closeBtn.type = "button";
  closeBtn.className = "btn btn-outline-neutral";
  closeBtn.textContent = "Close";
  closeBtn.addEventListener("click", function () {
    ShopEaseUI.closeModal();
  });

  const logoutBtn = document.createElement("button");
  logoutBtn.type = "button";
  logoutBtn.className = "btn btn-outline-danger";
  logoutBtn.textContent = "Sign Out";
  logoutBtn.addEventListener("click", function () {
    ShopEaseUI.confirm({
      title: "Sign Out",
      message: "Sign out of your active ShopEase profile?",
      confirmText: "Sign Out",
      confirmBtnClass: "btn-danger",
      onConfirm: function () {
        state.user = null;
        saveState();
        syncProfileIconState();
        ShopEaseUI.closeModal();
        ShopEaseUI.toast({
          type: "info",
          title: "Signed Out",
          message: "You have signed out of your local profile."
        });
      }
    });
  });

  ShopEaseUI.openModal({
    eyebrow: "Customer Profile",
    title: "Account Overview",
    bodyNode: wrapper,
    footerButtons: [closeBtn, logoutBtn]
  });
}

/* ==========================================================================
   Wishlist System
   ========================================================================== */

function isWishlisted(productId) {
  return state.wishlist.indexOf(Number(productId)) !== -1;
}

function toggleWishlist(productId) {
  const product = findProductById(productId);
  if (!product) return;

  const idx = state.wishlist.indexOf(product.id);
  if (idx === -1) {
    state.wishlist.push(product.id);
    ShopEaseUI.toast({
      type: "success",
      title: "Saved to Wishlist",
      message: product.name + " added to your saved items."
    });
  } else {
    state.wishlist.splice(idx, 1);
    ShopEaseUI.toast({
      type: "info",
      title: "Removed from Wishlist",
      message: product.name + " removed from your saved items."
    });
  }

  saveState();
  renderWishlist();
}

function requestClearWishlist() {
  if (state.wishlist.length === 0) return;
  ShopEaseUI.confirm({
    title: "Clear Wishlist",
    message: "Remove all saved items from your wishlist?",
    confirmText: "Clear Wishlist",
    onConfirm: function () {
      state.wishlist = [];
      saveState();
      renderWishlist();
      ShopEaseUI.toast({
        type: "info",
        title: "Wishlist Cleared",
        message: "All saved items were removed from your wishlist."
      });
    }
  });
}

function renderWishlist() {
  const countBadge = document.getElementById("wishlist-count");
  const drawerCount = document.getElementById("drawer-wishlist-count");
  const drawerBody = document.getElementById("drawer-wishlist-body");
  const clearBtn = document.getElementById("drawer-clear-wishlist-btn");

  if (countBadge) countBadge.textContent = String(state.wishlist.length);
  if (drawerCount) drawerCount.textContent = String(state.wishlist.length);

  const toggleBtns = document.querySelectorAll("[data-wishlist-id]");
  for (let i = 0; i < toggleBtns.length; i += 1) {
    const id = Number(toggleBtns[i].dataset.wishlistId);
    const active = isWishlisted(id);
    const product = findProductById(id);
    toggleBtns[i].classList.toggle("is-wishlisted", active);
    toggleBtns[i].setAttribute("aria-pressed", String(active));
    if (product) {
      toggleBtns[i].setAttribute(
        "aria-label",
        (active ? "Remove " : "Add ") + product.name + (active ? " from wishlist" : " to wishlist")
      );
    }
  }

  if (!drawerBody) return;
  drawerBody.textContent = "";

  if (state.wishlist.length === 0) {
    clearBtn.classList.add("d-none");
    const emptyBox = document.createElement("div");
    emptyBox.className = "empty-state";
    const p1 = document.createElement("p");
    p1.className = "fw-semibold mb-1";
    p1.textContent = "Your wishlist is empty.";
    const p2 = document.createElement("p");
    p2.className = "text-secondary small mb-3";
    p2.textContent = "Tap the heart icon on any product card to save favorites for later.";
    const browseBtn = document.createElement("button");
    browseBtn.type = "button";
    browseBtn.className = "btn btn-brand btn-sm";
    browseBtn.textContent = "Explore Products";
    browseBtn.addEventListener("click", function () {
      scrollToSection("products");
    });

    emptyBox.appendChild(p1);
    emptyBox.appendChild(p2);
    emptyBox.appendChild(browseBtn);
    drawerBody.appendChild(emptyBox);
    return;
  }

  clearBtn.classList.remove("d-none");

  for (let i = 0; i < state.wishlist.length; i += 1) {
    const product = findProductById(state.wishlist[i]);
    if (!product) continue;

    const row = document.createElement("div");
    row.className = "se-drawer-item";

    const img = document.createElement("img");
    img.src = product.image;
    img.alt = product.name;
    img.className = "se-drawer-thumb";

    const info = document.createElement("div");
    info.className = "flex-grow-1 min-w-0";

    const title = document.createElement("p");
    title.className = "fw-semibold small mb-1";
    title.textContent = product.name;

    const meta = document.createElement("p");
    meta.className = "text-secondary small tabular-nums mb-2";
    meta.textContent = product.category + " · " + formatCurrency(product.price);

    const actions = document.createElement("div");
    actions.className = "d-flex flex-wrap gap-2";

    const moveBtn = document.createElement("button");
    moveBtn.type = "button";
    moveBtn.className = "btn btn-brand btn-sm";
    moveBtn.textContent = "Move to Cart";
    moveBtn.addEventListener("click", function () {
      addToCart(product.id, 1);
      const pos = state.wishlist.indexOf(product.id);
      if (pos !== -1) state.wishlist.splice(pos, 1);
      saveState();
      renderWishlist();
    });

    const removeBtn = document.createElement("button");
    removeBtn.type = "button";
    removeBtn.className = "btn btn-outline-neutral btn-sm";
    removeBtn.textContent = "Remove";
    removeBtn.addEventListener("click", function () {
      toggleWishlist(product.id);
    });

    actions.appendChild(moveBtn);
    actions.appendChild(removeBtn);

    info.appendChild(title);
    info.appendChild(meta);
    info.appendChild(actions);

    row.appendChild(img);
    row.appendChild(info);
    drawerBody.appendChild(row);
  }
}

/* ==========================================================================
   Quick View Modal & Discount Calculator
   ========================================================================== */

function openQuickView(productId) {
  const product = findProductById(productId);
  if (!product) return;

  let selectedQty = 1;

  const wrapper = document.createElement("div");
  wrapper.className = "se-quickview-grid";

  const img = document.createElement("img");
  img.src = product.image;
  img.alt = product.name;
  img.className = "se-quickview-img";

  const details = document.createElement("div");

  const metaLine = document.createElement("div");
  metaLine.className = "d-flex flex-wrap align-items-center gap-2 mb-2";

  if (product.discountPercent > 0) {
    const badge = document.createElement("span");
    badge.className = "product-badge product-badge-offer";
    badge.textContent = product.discountPercent + "% Off";
    metaLine.appendChild(badge);
  }

  const statusPill = document.createElement("span");
  statusPill.className = "demo-tag";
  statusPill.textContent = product.status + " · ★ " + product.rating.toFixed(1) + " (" + product.reviewCount + ")";
  metaLine.appendChild(statusPill);

  const priceLine = document.createElement("div");
  priceLine.className = "product-price-group mb-2";
  const currentPrice = document.createElement("span");
  currentPrice.className = "fs-4 fw-bold tabular-nums text-brand";
  currentPrice.textContent = formatCurrency(product.price);
  priceLine.appendChild(currentPrice);
  if (product.originalPrice) {
    const oldPrice = document.createElement("span");
    oldPrice.className = "product-price-old";
    oldPrice.textContent = formatCurrency(product.originalPrice);
    priceLine.appendChild(oldPrice);
  }

  const desc = document.createElement("p");
  desc.className = "text-secondary small mb-3";
  desc.textContent = product.description;

  const qtyWrap = document.createElement("div");
  qtyWrap.className = "d-flex align-items-center gap-3 mb-3";

  const qtyLabel = document.createElement("span");
  qtyLabel.className = "small fw-semibold";
  qtyLabel.textContent = "Quantity:";

  const qtyControl = document.createElement("div");
  qtyControl.className = "cart-qty-control";

  const decBtn = document.createElement("button");
  decBtn.type = "button";
  decBtn.className = "cart-qty-btn";
  decBtn.setAttribute("aria-label", "Decrease quantity");
  decBtn.textContent = "-";

  const qtyDisplay = document.createElement("span");
  qtyDisplay.className = "cart-qty-value";
  qtyDisplay.textContent = "1";

  const incBtn = document.createElement("button");
  incBtn.type = "button";
  incBtn.className = "cart-qty-btn";
  incBtn.setAttribute("aria-label", "Increase quantity");
  incBtn.textContent = "+";

  decBtn.addEventListener("click", function () {
    if (selectedQty > 1) {
      selectedQty -= 1;
      qtyDisplay.textContent = String(selectedQty);
    }
  });
  incBtn.addEventListener("click", function () {
    selectedQty += 1;
    qtyDisplay.textContent = String(selectedQty);
  });

  qtyControl.appendChild(decBtn);
  qtyControl.appendChild(qtyDisplay);
  qtyControl.appendChild(incBtn);
  qtyWrap.appendChild(qtyLabel);
  qtyWrap.appendChild(qtyControl);

  const wishlistBtn = document.createElement("button");
  wishlistBtn.type = "button";
  wishlistBtn.className = "btn btn-outline-neutral btn-sm";
  wishlistBtn.textContent = isWishlisted(product.id) ? "Saved in Wishlist" : "Save to Wishlist";
  wishlistBtn.addEventListener("click", function () {
    toggleWishlist(product.id);
    wishlistBtn.textContent = isWishlisted(product.id) ? "Saved in Wishlist" : "Save to Wishlist";
  });

  details.appendChild(metaLine);
  details.appendChild(priceLine);
  details.appendChild(desc);
  details.appendChild(qtyWrap);
  details.appendChild(wishlistBtn);

  wrapper.appendChild(img);
  wrapper.appendChild(details);

  const buyBtn = document.createElement("button");
  buyBtn.type = "button";
  buyBtn.className = "btn btn-outline-brand";
  buyBtn.textContent = "Buy Now";
  buyBtn.addEventListener("click", function () {
    ShopEaseUI.closeModal(false);
    addToCart(product.id, selectedQty);
    openCheckoutModal();
  });

  const addBtn = document.createElement("button");
  addBtn.type = "button";
  addBtn.className = "btn btn-brand";
  addBtn.textContent = "Add to Cart";
  addBtn.addEventListener("click", function () {
    addToCart(product.id, selectedQty);
    ShopEaseUI.closeModal();
  });

  ShopEaseUI.openModal({
    eyebrow: product.category,
    title: product.name,
    bodyNode: wrapper,
    footerButtons: [buyBtn, addBtn]
  });
}

function getDiscountedPrice(price, percent) {
  const numericPrice = Number(price);
  const numericPercent = Number(percent);

  if (Number.isNaN(numericPrice) || numericPrice <= 0) {
    return 0;
  }
  if (Number.isNaN(numericPercent) || numericPercent < 0 || numericPercent > 100) {
    return Number(numericPrice.toFixed(2));
  }

  const discountAmount = (numericPrice * numericPercent) / 100;
  const finalPrice = numericPrice - discountAmount;
  return Number(finalPrice.toFixed(2));
}

function updateDiscountCalculatorUI(showToastFeedback) {
  const priceInput = document.getElementById("discount-price-input");
  const percentInput = document.getElementById("discount-percent-input");
  const finalValueEl = document.getElementById("discount-final-value");
  const savingsTextEl = document.getElementById("discount-savings-text");

  const price = parseFloat(priceInput.value);
  const percent = parseFloat(percentInput.value);

  const isPriceValid = !Number.isNaN(price) && price > 0;
  const isPercentValid = !Number.isNaN(percent) && percent >= 0 && percent <= 100;

  setFieldValidity(priceInput, isPriceValid);
  setFieldValidity(percentInput, isPercentValid);

  if (!isPriceValid || !isPercentValid) {
    finalValueEl.textContent = "--";
    savingsTextEl.textContent = !isPriceValid
      ? "Please enter an original price greater than $0."
      : "Discount percentage must be between 0% and 100%.";
    if (showToastFeedback) {
      ShopEaseUI.toast({
        type: "error",
        title: "Invalid Discount Input",
        message: savingsTextEl.textContent
      });
    }
    return;
  }

  const discountedPrice = getDiscountedPrice(price, percent);
  const savedAmount = Number((price - discountedPrice).toFixed(2));

  finalValueEl.textContent = formatCurrency(discountedPrice);
  savingsTextEl.textContent =
    "You save " +
    formatCurrency(savedAmount) +
    " (" +
    percent +
    "% off " +
    formatCurrency(price) +
    ").";

  if (showToastFeedback) {
    ShopEaseUI.toast({
      type: "success",
      title: "Discount Calculated",
      message: "Final price is " + formatCurrency(discountedPrice) + " (saved " + formatCurrency(savedAmount) + ")."
    });
  }
}

/* ==========================================================================
   Newsletter Subscription
   ========================================================================== */

function setupNewsletterForm() {
  const form = document.getElementById("newsletter-form");
  const emailInput = document.getElementById("newsletter-email");
  const feedbackEl = document.getElementById("newsletter-feedback");
  if (!form) return;

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    const email = emailInput.value.trim();
    const isValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

    if (!isValid) {
      emailInput.classList.add("is-invalid");
      feedbackEl.className = "small text-danger mt-2 mb-0";
      feedbackEl.textContent = "Please enter a valid email address.";
      ShopEaseUI.toast({
        type: "error",
        title: "Newsletter Error",
        message: "Please enter a valid email address to subscribe."
      });
      return;
    }

    emailInput.classList.remove("is-invalid");
    feedbackEl.className = "small text-brand fw-medium mt-2 mb-0";
    feedbackEl.textContent = "Subscribed " + email + " to ShopEase updates.";
    ShopEaseUI.toast({
      type: "success",
      title: "Subscribed",
      message: email + " added to the ShopEase newsletter."
    });
    form.reset();
  });
}

/* ==========================================================================
   Initialization
   ========================================================================== */

document.addEventListener("DOMContentLoaded", function () {
  loadState();
  ShopEaseUI.init();
  setupNavigation();

  /* Global Floating Cart, Wishlist & Profile Icon Triggers */
  document.getElementById("floating-cart-btn").addEventListener("click", function () {
    ShopEaseUI.openDrawer("se-cart-drawer");
  });

  document.getElementById("wishlist-nav-btn").addEventListener("click", function () {
    ShopEaseUI.openDrawer("se-wishlist-drawer");
  });

  document.getElementById("profile-nav-btn").addEventListener("click", handleProfileIconClick);

  document.getElementById("announcement-apply-code").addEventListener("click", function () {
    applyPromoCode("SAVE15", false);
    ShopEaseUI.openDrawer("se-cart-drawer");
  });

  /* Cart Drawer Actions */
  document.getElementById("drawer-checkout-btn").addEventListener("click", openCheckoutModal);
  document.getElementById("drawer-clear-btn").addEventListener("click", requestClearCart);
  document.getElementById("drawer-clear-wishlist-btn").addEventListener("click", requestClearWishlist);

  document.getElementById("drawer-apply-promo-btn").addEventListener("click", function () {
    const input = document.getElementById("drawer-promo-input");
    applyPromoCode(input.value, false);
  });

  document.getElementById("drawer-remove-promo-btn").addEventListener("click", removePromoCode);

  /* Category cards & filter pills */
  const categoryButtons = document.querySelectorAll(".category-card, .filter-pill");
  for (let i = 0; i < categoryButtons.length; i += 1) {
    categoryButtons[i].addEventListener("click", function () {
      setActiveCategory(this.dataset.category, true);
      if (this.classList.contains("category-card")) {
        scrollToSection("products");
      }
    });
  }

  /* Collection quick-jump buttons (Best Sellers / New Arrivals / Offers) */
  const collectionFilterSelect = document.getElementById("collection-filter");
  const jumpButtons = document.querySelectorAll("[data-collection-jump]");
  for (let i = 0; i < jumpButtons.length; i += 1) {
    jumpButtons[i].addEventListener("click", function () {
      const targetCollection = this.dataset.collectionJump;
      state.collectionFilter = targetCollection;
      if (collectionFilterSelect) collectionFilterSelect.value = targetCollection;
      setActiveCategory("All", false);
      scrollToSection("products");
      ShopEaseUI.toast({
        type: "info",
        title: "Collection Filter",
        message: "Showing " + targetCollection.replace("-", " ") + " in catalog."
      });
    });
  }

  /* Catalog Search, Collection Filter, Sort & Reset */
  const searchInput = document.getElementById("product-search");
  const sortSelect = document.getElementById("product-sort");
  const resetCatalogBtn = document.getElementById("reset-catalog-btn");

  searchInput.addEventListener("input", function () {
    state.searchQuery = this.value;
    updateProductCatalog();
  });

  collectionFilterSelect.addEventListener("change", function () {
    state.collectionFilter = this.value;
    updateProductCatalog();
  });

  sortSelect.addEventListener("change", function () {
    state.sortOrder = this.value;
    updateProductCatalog();
    ShopEaseUI.toast({
      type: "info",
      title: "Catalog Sorted",
      message: "Sorted by " + this.options[this.selectedIndex].text + "."
    });
  });

  resetCatalogBtn.addEventListener("click", function () {
    state.searchQuery = "";
    state.collectionFilter = "all";
    state.sortOrder = "default";
    searchInput.value = "";
    collectionFilterSelect.value = "all";
    sortSelect.value = "default";
    setActiveCategory("All", true);
  });

  /* Discount calculator form & presets */
  document.getElementById("discount-form").addEventListener("submit", function (event) {
    event.preventDefault();
    updateDiscountCalculatorUI(true);
  });

  const presetBtns = document.querySelectorAll(".promo-preset-btn");
  for (let i = 0; i < presetBtns.length; i += 1) {
    presetBtns[i].addEventListener("click", function () {
      document.getElementById("discount-price-input").value = this.dataset.price;
      document.getElementById("discount-percent-input").value = this.dataset.percent;
      updateDiscountCalculatorUI(true);
    });
  }

  /* Newsletter */
  setupNewsletterForm();

  /* Initial Render */
  renderCollections();
  updateProductCatalog();
  updateDiscountCalculatorUI(false);
  renderCart();
  renderWishlist();
  syncProfileIconState();
});
