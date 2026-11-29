/* ==========================================================================
   ShopEase — Application Script (script.js)
   Stack: Vanilla JavaScript (ES6+) + Bootstrap 5 Collapse API
   Includes: Global Feedback System (Toast, Modal, Confirm, Drawers) + Navigation Fix
   ========================================================================== */

"use strict";

/* Product catalog matching the DOM product cards */
const PRODUCTS = [
  {
    id: 1,
    name: "Studio ANC Wireless Headphones",
    category: "Electronics",
    price: 189.0,
    discountPercent: 15,
    image: "assets/images/product-headphones.svg",
    description:
      "Active noise cancellation with 40-hour wireless playback, multi-point Bluetooth, and fast USB-C charging."
  },
  {
    id: 2,
    name: "Chrono Minimalist Smartwatch",
    category: "Electronics",
    price: 229.0,
    discountPercent: 0,
    image: "assets/images/product-smartwatch.svg",
    description:
      "Anodized aluminum case, AMOLED always-on display, water resistance, and 7-day fitness tracking."
  },
  {
    id: 3,
    name: "Tailored Cotton Overshirt",
    category: "Fashion",
    price: 88.0,
    discountPercent: 10,
    image: "assets/images/product-jacket.svg",
    description:
      "Structured heavyweight organic cotton twill overshirt with reinforced corozo nut buttons."
  },
  {
    id: 4,
    name: "Court Low Leather Sneakers",
    category: "Fashion",
    price: 134.0,
    discountPercent: 0,
    image: "assets/images/product-sneakers.svg",
    description:
      "Full-grain off-white leather uppers paired with stitched natural gum rubber soles and cushioned insoles."
  },
  {
    id: 5,
    name: "Cordless Opal Table Lamp",
    category: "Home & Living",
    price: 112.0,
    discountPercent: 20,
    image: "assets/images/product-lamp.svg",
    description:
      "Brushed brass base and frosted opal diffuser with three-stage touch-controlled warm dimming."
  },
  {
    id: 6,
    name: "Stoneware Pour-Over Carafe",
    category: "Home & Living",
    price: 54.0,
    discountPercent: 0,
    image: "assets/images/product-carafe.svg",
    description:
      "Hand-glazed ceramic coffee dripper and server crafted for balanced daily pour-over brewing."
  },
  {
    id: 7,
    name: "Waxed Canvas Commuter Pack",
    category: "Accessories",
    price: 118.0,
    discountPercent: 0,
    image: "assets/images/product-backpack.svg",
    description:
      "Water-resistant 16-inch laptop backpack with padded shoulder straps and organized quick-access pockets."
  },
  {
    id: 8,
    name: "Tortoiseshell Polarized Frames",
    category: "Accessories",
    price: 76.0,
    discountPercent: 12,
    image: "assets/images/product-sunglasses.svg",
    description:
      "Lightweight plant-acetate sunglasses with UV400 polarized lenses and protective felt sleeve."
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
  searchQuery: "",
  sortOrder: "default",
  promoCode: "",
  promoPercent: 0,
  user: null
};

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

  /* ----- Toast Notifications ----- */
  function toast(options) {
    const region = document.getElementById("se-toast-region");
    if (!region) return;

    const type = options.type || "info";
    const title = options.title || "Notification";
    const message = options.message || "";
    const duration = typeof options.duration === "number" ? options.duration : 3800;

    const dedupeKey = type + "::" + title + "::" + message;
    const now = Date.now();
    if (recentToasts.has(dedupeKey) && now - recentToasts.get(dedupeKey) < 1100) {
      return;
    }
    recentToasts.set(dedupeKey, now);

    /* Cap visible toast stack at 4 */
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

  /* ----- Side Drawers ----- */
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

  /* ----- Reusable Global Modal ----- */
  function openModal(options) {
    const backdrop = document.getElementById("se-modal-backdrop");
    const modal = document.getElementById("se-modal");
    const eyebrowEl = document.getElementById("se-modal-eyebrow");
    const titleEl = document.getElementById("se-modal-title");
    const bodyEl = document.getElementById("se-modal-body");
    const footerEl = document.getElementById("se-modal-footer");
    if (!backdrop || !modal) return;

    lastTriggerBeforeModal = document.activeElement;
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

  /* ----- Reusable Confirmation Dialog ----- */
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
   Currency & Helper Functions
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
   Smooth Scrolling & Sticky Navbar Navigation Controller (Bug Fix)
   ========================================================================== */

function scrollToSection(sectionId) {
  const cleanId = sectionId.replace(/^#/, "");
  const header = document.getElementById("site-header");
  const navCollapseEl = document.getElementById("primaryNav");

  /* Release any open modal or drawer so scroll is never blocked */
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

  /* Collapse mobile menu before scrolling so viewport height doesn't shift mid-scroll */
  if (navCollapseEl && navCollapseEl.classList.contains("show") && typeof bootstrap !== "undefined") {
    const bsCollapse = bootstrap.Collapse.getOrCreateInstance(navCollapseEl);
    bsCollapse.hide();
    window.setTimeout(performScroll, 180);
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
      if (!href || href === "#") return;
      if (href === "#main-content") return;

      const targetId = href.slice(1);
      if (document.getElementById(targetId)) {
        event.preventDefault();
        if (this.dataset.footerCategory) {
          setActiveCategory(this.dataset.footerCategory);
        }
        scrollToSection(targetId);
      }
    });
  }

  /* Scroll-spy to update active navbar link as user scrolls down/up */
  const trackedSections = ["hero", "categories", "products", "promotions", "account", "contact"];
  let scrollTicking = false;

  function syncActiveNavOnScroll() {
    scrollTicking = false;
    const header = document.getElementById("site-header");
    const offset = (header ? header.getBoundingClientRect().height : 72) + 48;
    const scrollPos = window.scrollY + offset;

    let currentId = "hero";
    for (let i = 0; i < trackedSections.length; i += 1) {
      const sec = document.getElementById(trackedSections[i]);
      if (sec && sec.offsetTop <= scrollPos) {
        currentId = trackedSections[i];
      }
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
   Shopping Cart Functions (Loop Calculation + Drawers + Toast Feedback)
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

  renderCart();
  ShopEaseUI.toast({
    type: "success",
    title: "Added to Cart",
    message: product.name + " (" + amountToAdd + "x) — " + formatCurrency(product.price)
  });
}

function buyNow(productId) {
  const product = findProductById(productId);
  if (!product) return;

  addToCart(productId, 1);
  scrollToSection("checkout");
  ShopEaseUI.toast({
    type: "info",
    title: "Ready for Checkout",
    message: "Complete your shipping details below to order " + product.name + "."
  });

  window.setTimeout(function () {
    const nameField = document.getElementById("checkout-name");
    if (nameField) nameField.focus({ preventScroll: true });
  }, 450);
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
      renderCart();
      ShopEaseUI.toast({
        type: "warning",
        title: "Item Removed",
        message: removedName + " was removed from your cart."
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
    message: 'Remove "' + label + '" from your shopping cart?',
    confirmText: "Remove Item",
    onConfirm: function () {
      removeFromCart(productId);
    }
  });
}

function clearCart(silent) {
  state.cart = [];
  renderCart();
  if (!silent) {
    ShopEaseUI.toast({
      type: "info",
      title: "Cart Cleared",
      message: "All items have been removed from your shopping cart."
    });
  }
}

function requestClearCart() {
  if (state.cart.length === 0) return;
  ShopEaseUI.confirm({
    title: "Clear Shopping Cart",
    message: "Remove all " + calculateCartTotal().itemCount + " items from your cart?",
    confirmText: "Clear Cart",
    onConfirm: function () {
      clearCart(false);
    }
  });
}

/**
 * Calculates total item count and cart subtotal using a for loop.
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

function renderCartDrawer(totals) {
  const drawerCount = document.getElementById("drawer-cart-count");
  const drawerBody = document.getElementById("drawer-cart-body");
  const drawerTotal = document.getElementById("drawer-cart-total");
  const drawerClearBtn = document.getElementById("drawer-clear-btn");
  const drawerCheckoutBtn = document.getElementById("drawer-checkout-btn");
  if (!drawerBody) return;

  drawerCount.textContent = String(totals.itemCount);
  drawerTotal.textContent = formatCurrency(totals.total);
  drawerBody.textContent = "";

  if (state.cart.length === 0) {
    drawerClearBtn.classList.add("d-none");
    drawerCheckoutBtn.disabled = true;

    const emptyBox = document.createElement("div");
    emptyBox.className = "empty-state";
    const p1 = document.createElement("p");
    p1.className = "fw-semibold mb-1";
    p1.textContent = "Your bag is empty.";
    const p2 = document.createElement("p");
    p2.className = "text-secondary small mb-3";
    p2.textContent = "Browse our catalog to add electronics, fashion, or home essentials.";
    const browseBtn = document.createElement("button");
    browseBtn.type = "button";
    browseBtn.className = "btn btn-brand btn-sm";
    browseBtn.textContent = "Browse Products";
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

function renderCart() {
  const cartNavBadge = document.getElementById("cart-count");
  const cartSummaryCount = document.getElementById("cart-summary-count");
  const checkoutTotalPill = document.getElementById("checkout-total-pill");
  const emptyState = document.getElementById("cart-empty-state");
  const tableWrapper = document.getElementById("cart-table-wrapper");
  const tbody = document.getElementById("cart-items-body");
  const clearBtn = document.getElementById("clear-cart-btn");
  const subtotalEl = document.getElementById("cart-subtotal");
  const discountRow = document.getElementById("cart-discount-row");
  const promoLabelEl = document.getElementById("cart-promo-label");
  const discountAmountEl = document.getElementById("cart-discount-amount");
  const totalEl = document.getElementById("cart-total");

  const totals = calculateCartTotal();

  cartNavBadge.textContent = String(totals.itemCount);
  cartSummaryCount.textContent = String(totals.itemCount);
  subtotalEl.textContent = formatCurrency(totals.subtotal);
  totalEl.textContent = formatCurrency(totals.total);
  if (checkoutTotalPill) {
    checkoutTotalPill.textContent = "Total: " + formatCurrency(totals.total);
  }

  if (totals.discountAmount > 0) {
    discountRow.classList.remove("d-none");
    if (promoLabelEl) promoLabelEl.textContent = state.promoCode + " -" + state.promoPercent + "%";
    discountAmountEl.textContent = "-" + formatCurrency(totals.discountAmount);
  } else {
    discountRow.classList.add("d-none");
  }

  if (state.cart.length === 0) {
    emptyState.classList.remove("d-none");
    tableWrapper.classList.add("d-none");
    clearBtn.classList.add("d-none");
    tbody.textContent = "";
    renderCartDrawer(totals);
    return;
  }

  emptyState.classList.add("d-none");
  tableWrapper.classList.remove("d-none");
  clearBtn.classList.remove("d-none");
  tbody.textContent = "";

  for (let i = 0; i < state.cart.length; i += 1) {
    const item = state.cart[i];
    const rowSubtotal = item.price * item.quantity;

    const tr = document.createElement("tr");

    const nameTd = document.createElement("td");
    nameTd.className = "fw-semibold";
    nameTd.textContent = item.name;
    tr.appendChild(nameTd);

    const priceTd = document.createElement("td");
    priceTd.className = "tabular-nums";
    priceTd.textContent = formatCurrency(item.price);
    tr.appendChild(priceTd);

    const qtyTd = document.createElement("td");
    qtyTd.appendChild(buildQtyControl(item));
    tr.appendChild(qtyTd);

    const subtotalTd = document.createElement("td");
    subtotalTd.className = "text-end tabular-nums fw-semibold";
    subtotalTd.textContent = formatCurrency(rowSubtotal);
    tr.appendChild(subtotalTd);

    const actionTd = document.createElement("td");
    actionTd.className = "text-end";
    const removeBtn = document.createElement("button");
    removeBtn.type = "button";
    removeBtn.className = "btn btn-outline-danger btn-sm";
    removeBtn.textContent = "Remove";
    removeBtn.setAttribute("aria-label", "Remove " + item.name + " from cart");
    removeBtn.addEventListener("click", function () {
      requestRemoveFromCart(item.id);
    });
    actionTd.appendChild(removeBtn);
    tr.appendChild(actionTd);

    tbody.appendChild(tr);
  }

  renderCartDrawer(totals);
}

/* ==========================================================================
   Wishlist System (Toggle + Drawer + Toast Feedback)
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

  /* Sync heart buttons across product cards */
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
    p2.textContent = "Click the heart icon on any product to save it here for later.";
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
   Quick View Modal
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

  if (product.discountPercent > 0) {
    const badge = document.createElement("span");
    badge.className = "product-badge product-badge-offer mb-2";
    badge.textContent = product.discountPercent + "% Seasonal Offer";
    details.appendChild(badge);
  }

  const priceLine = document.createElement("p");
  priceLine.className = "fs-4 fw-bold tabular-nums text-brand mb-2";
  priceLine.textContent = formatCurrency(product.price);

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
    scrollToSection("checkout");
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

/* ==========================================================================
   Discount Calculator Function (With Arguments)
   ========================================================================== */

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
   Catalog Filtering, Search & Sorting
   ========================================================================== */

function updateProductCatalog() {
  const grid = document.getElementById("product-grid");
  const resultCountEl = document.getElementById("product-result-count");
  const emptyStateEl = document.getElementById("no-products-state");
  const cols = Array.from(grid.querySelectorAll(".product-col"));

  const query = state.searchQuery.trim().toLowerCase();

  cols.sort(function (a, b) {
    const priceA = Number(a.dataset.price);
    const priceB = Number(b.dataset.price);
    const nameA = a.dataset.name.toLowerCase();
    const nameB = b.dataset.name.toLowerCase();
    const idA = Number(a.dataset.id);
    const idB = Number(b.dataset.id);

    if (state.sortOrder === "price-asc") return priceA - priceB;
    if (state.sortOrder === "price-desc") return priceB - priceA;
    if (state.sortOrder === "name-asc") return nameA.localeCompare(nameB);
    return idA - idB;
  });

  let visibleCount = 0;

  for (let i = 0; i < cols.length; i += 1) {
    const col = cols[i];
    const matchesCategory =
      state.activeCategory === "All" || col.dataset.category === state.activeCategory;
    const matchesSearch =
      query === "" ||
      col.dataset.name.toLowerCase().includes(query) ||
      col.dataset.category.toLowerCase().includes(query);

    if (matchesCategory && matchesSearch) {
      col.classList.remove("d-none");
      visibleCount += 1;
    } else {
      col.classList.add("d-none");
    }

    grid.appendChild(col);
  }

  resultCountEl.textContent =
    "Showing " + visibleCount + (visibleCount === 1 ? " product" : " products");

  emptyStateEl.classList.toggle("d-none", visibleCount > 0);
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
      message: category === "All" ? "Showing all 8 products." : "Filtered catalog by " + category + "."
    });
  }
}

/* ==========================================================================
   Checkout Validation + Order Confirmation Modal
   ========================================================================== */

function openOrderConfirmationModal(orderDetails) {
  const body = document.createElement("div");

  const lead = document.createElement("p");
  lead.className = "text-secondary small mb-3";
  lead.textContent =
    "Your order request has been validated locally. Review your confirmation details below.";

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

function handleCheckoutSubmit(event) {
  event.preventDefault();

  const nameInput = document.getElementById("checkout-name");
  const emailInput = document.getElementById("checkout-email");
  const phoneInput = document.getElementById("checkout-phone");
  const addressInput = document.getElementById("checkout-address");
  const paymentSelect = document.getElementById("checkout-payment");
  const feedbackEl = document.getElementById("checkout-feedback");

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
    nameVal === ""
      ? "Customer name is required."
      : "Please enter a valid name (at least 2 letters)."
  );
  setFieldValidity(
    emailInput,
    isEmailValid,
    emailVal === "" ? "Email address is required." : "Please enter a valid email address."
  );
  setFieldValidity(
    phoneInput,
    isPhoneValid,
    phoneRaw === ""
      ? "Phone number is required."
      : "Please enter a valid phone number (10 to 15 digits)."
  );
  setFieldValidity(
    addressInput,
    isAddressValid,
    addressVal === "" ? "Shipping address is required." : "Please enter a complete address."
  );
  setFieldValidity(paymentSelect, isPaymentValid, "Please select a payment method.");

  if (!isNameValid || !isEmailValid || !isPhoneValid || !isAddressValid || !isPaymentValid) {
    const errMsg = "Please fix the highlighted required fields before placing your order.";
    showInlineFeedback(feedbackEl, errMsg, "danger");
    ShopEaseUI.toast({
      type: "error",
      title: "Checkout Validation Failed",
      message: errMsg
    });
    return;
  }

  if (state.cart.length === 0) {
    const emptyMsg = "Your cart is empty. Add at least one product before placing an order.";
    showInlineFeedback(feedbackEl, emptyMsg, "warning");
    ShopEaseUI.toast({
      type: "warning",
      title: "Empty Cart",
      message: emptyMsg
    });
    return;
  }

  const totals = calculateCartTotal();
  const orderItemsSnapshot = state.cart.map(function (item) {
    return { name: item.name, price: item.price, quantity: item.quantity };
  });
  const paymentLabel = paymentSelect.options[paymentSelect.selectedIndex].text;
  const orderRef = "SE-" + String(Date.now()).slice(-6);

  showInlineFeedback(
    feedbackEl,
    "Order " + orderRef + " confirmed for " + nameVal + " (" + formatCurrency(totals.total) + ").",
    "success"
  );

  ShopEaseUI.toast({
    type: "success",
    title: "Order Placed",
    message: "Order " + orderRef + " confirmed for " + formatCurrency(totals.total) + "."
  });

  openOrderConfirmationModal({
    orderRef: orderRef,
    name: nameVal,
    email: emailVal,
    address: addressVal,
    paymentLabel: paymentLabel,
    items: orderItemsSnapshot,
    total: totals.total
  });

  clearCart(true);
  event.target.reset();
  const inputs = event.target.querySelectorAll(".form-control, .form-select");
  for (let i = 0; i < inputs.length; i += 1) {
    inputs[i].classList.remove("is-valid", "is-invalid");
  }
}

/* ==========================================================================
   Account Section (Login, Registration, Logout + Toast/Confirm)
   ========================================================================== */

function renderAccountSession() {
  const badge = document.getElementById("account-status-badge");
  const signedInView = document.getElementById("account-signed-in-view");
  const authForms = document.getElementById("account-auth-forms");
  const userNameEl = document.getElementById("account-user-name");
  const userEmailEl = document.getElementById("account-user-email");

  if (state.user) {
    badge.textContent = "Signed In";
    userNameEl.textContent = state.user.name;
    userEmailEl.textContent = state.user.email;
    signedInView.classList.remove("d-none");
    authForms.classList.add("d-none");
  } else {
    badge.textContent = "Guest Session";
    signedInView.classList.add("d-none");
    authForms.classList.remove("d-none");
  }
}

function setupAccountSection() {
  const tabButtons = document.querySelectorAll("[data-account-tab]");
  const loginForm = document.getElementById("login-form");
  const registerForm = document.getElementById("register-form");
  const loginFeedback = document.getElementById("login-feedback");
  const registerFeedback = document.getElementById("register-feedback");
  const logoutBtn = document.getElementById("logout-btn");
  const viewWishlistBtn = document.getElementById("view-wishlist-from-account");

  for (let i = 0; i < tabButtons.length; i += 1) {
    tabButtons[i].addEventListener("click", function () {
      const targetTab = this.dataset.accountTab;

      for (let j = 0; j < tabButtons.length; j += 1) {
        const isCurrent = tabButtons[j].dataset.accountTab === targetTab;
        tabButtons[j].classList.toggle("active", isCurrent);
        tabButtons[j].setAttribute("aria-selected", String(isCurrent));
      }

      loginForm.classList.toggle("d-none", targetTab !== "login");
      registerForm.classList.toggle("d-none", targetTab !== "register");
    });
  }

  loginForm.addEventListener("submit", function (event) {
    event.preventDefault();
    const emailInput = document.getElementById("login-email");
    const passwordInput = document.getElementById("login-password");
    const email = emailInput.value.trim();
    const password = passwordInput.value;

    const isEmailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    const isPasswordValid = password.length >= 6;
    setFieldValidity(emailInput, isEmailValid);
    setFieldValidity(passwordInput, isPasswordValid);

    if (!isEmailValid || !isPasswordValid) {
      const errMsg = !isEmailValid
        ? "Please enter a valid email address."
        : "Password must be at least 6 characters long.";
      showInlineFeedback(loginFeedback, errMsg, "danger");
      ShopEaseUI.toast({ type: "error", title: "Sign In Failed", message: errMsg });
      return;
    }

    const displayName = email.split("@")[0];
    state.user = { name: displayName, email: email };
    showInlineFeedback(loginFeedback, "Signed in locally as " + email + ".", "success");
    ShopEaseUI.toast({
      type: "success",
      title: "Signed In",
      message: "Welcome back, " + displayName + "."
    });
    loginForm.reset();
    emailInput.classList.remove("is-valid", "is-invalid");
    passwordInput.classList.remove("is-valid", "is-invalid");
    renderAccountSession();
  });

  registerForm.addEventListener("submit", function (event) {
    event.preventDefault();
    const nameInput = document.getElementById("register-name");
    const emailInput = document.getElementById("register-email");
    const passwordInput = document.getElementById("register-password");
    const confirmInput = document.getElementById("register-confirm");

    const fullName = nameInput.value.trim();
    const email = emailInput.value.trim();
    const password = passwordInput.value;
    const confirm = confirmInput.value;

    const isNameValid = fullName.length >= 2;
    const isEmailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    const isPassValid = password.length >= 6;
    const isMatch = isPassValid && password === confirm;

    setFieldValidity(nameInput, isNameValid);
    setFieldValidity(emailInput, isEmailValid);
    setFieldValidity(passwordInput, isPassValid);
    setFieldValidity(confirmInput, isMatch);

    if (!isNameValid || !isEmailValid || !isPassValid || !isMatch) {
      const errMsg = !isNameValid
        ? "Please enter your full name."
        : !isEmailValid
          ? "Please enter a valid email address."
          : !isPassValid
            ? "Password must be at least 6 characters."
            : "Passwords do not match.";
      showInlineFeedback(registerFeedback, errMsg, "danger");
      ShopEaseUI.toast({ type: "error", title: "Registration Error", message: errMsg });
      return;
    }

    state.user = { name: fullName, email: email };
    showInlineFeedback(registerFeedback, "Account created locally for " + fullName + ".", "success");
    ShopEaseUI.toast({
      type: "success",
      title: "Account Created",
      message: "Profile active for " + fullName + "."
    });
    registerForm.reset();
    const fields = registerForm.querySelectorAll(".form-control");
    for (let i = 0; i < fields.length; i += 1) {
      fields[i].classList.remove("is-valid", "is-invalid");
    }
    renderAccountSession();
  });

  if (logoutBtn) {
    logoutBtn.addEventListener("click", function () {
      ShopEaseUI.confirm({
        title: "Sign Out",
        message: "Sign out of your active ShopEase session?",
        confirmText: "Sign Out",
        confirmBtnClass: "btn-outline-danger",
        onConfirm: function () {
          state.user = null;
          renderAccountSession();
          ShopEaseUI.toast({
            type: "info",
            title: "Signed Out",
            message: "You have signed out of your local session."
          });
        }
      });
    });
  }

  if (viewWishlistBtn) {
    viewWishlistBtn.addEventListener("click", function () {
      ShopEaseUI.openDrawer("se-wishlist-drawer");
    });
  }
}

/* ==========================================================================
   Contact Us & Newsletter Subscription Forms
   ========================================================================== */

function setupContactForm() {
  const contactForm = document.getElementById("contact-form");
  const contactFeedback = document.getElementById("contact-feedback");

  contactForm.addEventListener("submit", function (event) {
    event.preventDefault();
    const nameInput = document.getElementById("contact-name");
    const emailInput = document.getElementById("contact-email");
    const messageInput = document.getElementById("contact-message");

    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    const message = messageInput.value.trim();

    const isNameValid = name.length >= 2;
    const isEmailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    const isMsgValid = message.length >= 5;

    setFieldValidity(nameInput, isNameValid);
    setFieldValidity(emailInput, isEmailValid);
    setFieldValidity(messageInput, isMsgValid);

    if (!isNameValid || !isEmailValid || !isMsgValid) {
      const errMsg = !isNameValid
        ? "Please enter your name."
        : !isEmailValid
          ? "Please enter a valid email address."
          : "Please enter a message (at least 5 characters).";
      showInlineFeedback(contactFeedback, errMsg, "danger");
      ShopEaseUI.toast({ type: "error", title: "Inquiry Error", message: errMsg });
      return;
    }

    showInlineFeedback(
      contactFeedback,
      "Thank you, " + name + ". Your inquiry has been recorded locally for review.",
      "success"
    );
    ShopEaseUI.toast({
      type: "success",
      title: "Inquiry Sent",
      message: "Thanks, " + name + ". We will reply to " + email + "."
    });
    contactForm.reset();
    nameInput.classList.remove("is-valid", "is-invalid");
    emailInput.classList.remove("is-valid", "is-invalid");
    messageInput.classList.remove("is-valid", "is-invalid");
  });
}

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
      feedbackEl.className = "small text-warning mt-2 mb-0";
      feedbackEl.textContent = "Please enter a valid email address.";
      ShopEaseUI.toast({
        type: "error",
        title: "Newsletter Error",
        message: "Please enter a valid email address to subscribe."
      });
      return;
    }

    feedbackEl.className = "small text-light mt-2 mb-0";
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
  ShopEaseUI.init();
  setupNavigation();

  /* Header & Cart Drawer Triggers */
  document.getElementById("cart-nav-btn").addEventListener("click", function () {
    ShopEaseUI.openDrawer("se-cart-drawer");
  });
  document.getElementById("open-cart-drawer-btn").addEventListener("click", function () {
    ShopEaseUI.openDrawer("se-cart-drawer");
  });
  document.getElementById("wishlist-nav-btn").addEventListener("click", function () {
    ShopEaseUI.openDrawer("se-wishlist-drawer");
  });

  document.getElementById("drawer-checkout-btn").addEventListener("click", function () {
    scrollToSection("checkout");
    ShopEaseUI.toast({
      type: "info",
      title: "Checkout Ready",
      message: "Fill in your shipping and payment details to complete your order."
    });
  });

  document.getElementById("drawer-clear-btn").addEventListener("click", requestClearCart);
  document.getElementById("drawer-clear-wishlist-btn").addEventListener("click", requestClearWishlist);
  document.getElementById("clear-cart-btn").addEventListener("click", requestClearCart);

  /* Category cards & filter pills */
  const categoryButtons = document.querySelectorAll(".category-card, .filter-pill");
  for (let i = 0; i < categoryButtons.length; i += 1) {
    categoryButtons[i].addEventListener("click", function () {
      setActiveCategory(this.dataset.category, true);
    });
  }

  /* Product search & sort */
  const searchInput = document.getElementById("product-search");
  const sortSelect = document.getElementById("product-sort");
  const resetCatalogBtn = document.getElementById("reset-catalog-btn");

  searchInput.addEventListener("input", function () {
    state.searchQuery = this.value;
    updateProductCatalog();
  });

  sortSelect.addEventListener("change", function () {
    state.sortOrder = this.value;
    updateProductCatalog();
    ShopEaseUI.toast({
      type: "info",
      title: "Catalog Sorted",
      message: "Updated product order (" + this.options[this.selectedIndex].text + ")."
    });
  });

  resetCatalogBtn.addEventListener("click", function () {
    state.searchQuery = "";
    state.sortOrder = "default";
    searchInput.value = "";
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

  /* Promo code apply & remove */
  const promoInput = document.getElementById("cart-promo-input");
  const promoFeedback = document.getElementById("promo-feedback");
  const removePromoBtn = document.getElementById("remove-promo-btn");

  document.getElementById("apply-promo-btn").addEventListener("click", function () {
    const code = promoInput.value.trim().toUpperCase();

    if (code === "") {
      promoFeedback.className = "small text-danger mb-3";
      promoFeedback.textContent = "Please enter a promo code (e.g., SAVE15).";
      ShopEaseUI.toast({
        type: "error",
        title: "Missing Coupon Code",
        message: "Enter SAVE15 or WELCOME10 before applying."
      });
      return;
    }

    if (Object.prototype.hasOwnProperty.call(PROMO_CODES, code)) {
      state.promoCode = code;
      state.promoPercent = PROMO_CODES[code];
      promoFeedback.className = "small text-brand fw-medium mb-3";
      promoFeedback.textContent = "Code " + code + " applied (" + state.promoPercent + "% off).";
      removePromoBtn.classList.remove("d-none");
      renderCart();
      ShopEaseUI.toast({
        type: "success",
        title: "Coupon Applied",
        message: code + " applied for " + state.promoPercent + "% off your cart."
      });
    } else {
      promoFeedback.className = "small text-danger mb-3";
      promoFeedback.textContent = "Invalid promo code. Try SAVE15 or WELCOME10.";
      ShopEaseUI.toast({
        type: "error",
        title: "Invalid Coupon",
        message: '"' + code + '" is not a recognized coupon. Try SAVE15 or WELCOME10.'
      });
    }
  });

  removePromoBtn.addEventListener("click", function () {
    if (!state.promoCode) return;
    const oldCode = state.promoCode;
    state.promoCode = "";
    state.promoPercent = 0;
    promoInput.value = "";
    promoFeedback.className = "small text-secondary mb-3";
    promoFeedback.textContent = "Coupon " + oldCode + " removed.";
    removePromoBtn.classList.add("d-none");
    renderCart();
    ShopEaseUI.toast({
      type: "info",
      title: "Coupon Removed",
      message: "Removed promo code " + oldCode + "."
    });
  });

  /* Checkout, Account, Contact & Newsletter */
  document.getElementById("checkout-form").addEventListener("submit", handleCheckoutSubmit);
  setupAccountSection();
  setupContactForm();
  setupNewsletterForm();

  /* Initial render */
  updateProductCatalog();
  updateDiscountCalculatorUI(false);
  renderCart();
  renderWishlist();
  renderAccountSession();
});
