import catalog from "./data/products.json" with { type: "json" };

const storeName = document.querySelector("#store-name");
const products = document.querySelector("#products");
const result = document.querySelector("#result");
const loadAgain = document.querySelector("#load-again");

storeName.textContent = catalog.store;

const productCount = catalog.products.length;
result.textContent = `${productCount} products available.`;
result.className = "success";

const some = await Promise.resolve("some value");
document.querySelector("#some-value").textContent = some;

const price = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: catalog.currency,
});

for (const product of catalog.products) {
  const item = document.createElement("li");
  const name = document.createElement("span");
  const details = document.createElement("span");

  name.textContent = product.name;
  details.textContent = `${product.category} · ${price.format(product.price)}`;
  details.className = "product-details";
  item.append(name, details);
  products.append(item);
  console.log(`Product: ${product.name}, Price: ${price.format(product.price)}`);
}

loadAgain.addEventListener("click", async () => {
  loadAgain.disabled = true;
  result.textContent = "Importing…";

  try {
    const module = await import("./data/products.json", {
      with: { type: "json" },
    });
    const sameObject = module.default === catalog;
    result.textContent = `Same object as the static import: ${sameObject}. ${module.default.products.length} products available.`;
    result.className = sameObject ? "success" : "error";
  } catch (error) {
    result.textContent = `Import failed: ${error.message}`;
    result.className = "error";
  } finally {
    loadAgain.disabled = false;
  }
});

// The manual popover stays visible until the user closes it or the timer expires.
const toast = document.querySelector("#demo-toast");
const toastMessage = document.querySelector("#toast-message");
const showToastButton = document.querySelector("#show-toast");
const closeToastButton = document.querySelector("#close-toast");
const supportsPopover = "popover" in HTMLElement.prototype
  && typeof toast.showPopover === "function";
const toastDuration = 5000;
let toastCount = 0;
let remainingTime = toastDuration;
let timerStartedAt = 0;
let timerId;
let announcementFrame;
let pointerOverToast = false;
let restoreFocusOnClose = false;

if (!supportsPopover) toast.classList.add("toast--fallback");

const toastIsOpen = () => supportsPopover
  ? toast.matches(":popover-open")
  : toast.classList.contains("toast--fallback-visible");

const pauseToastTimer = () => {
  if (timerId === undefined) return;
  clearTimeout(timerId);
  timerId = undefined;
  remainingTime = Math.max(0, remainingTime - (performance.now() - timerStartedAt));
};

const hideToast = () => {
  if (!toastIsOpen()) return;
  if (supportsPopover) {
    toast.hidePopover();
  } else {
    restoreFocusOnClose = toast.contains(document.activeElement);
    toast.classList.remove("toast--fallback-visible");
    finishToast();
  }
};

const startToastTimer = () => {
  if (timerId !== undefined || !toastIsOpen() || pointerOverToast || toast.contains(document.activeElement)) return;
  timerStartedAt = performance.now();
  timerId = setTimeout(hideToast, remainingTime);
};

function finishToast() {
  pauseToastTimer();
  cancelAnimationFrame(announcementFrame);
  pointerOverToast = false;
  if (restoreFocusOnClose || toast.contains(document.activeElement)) {
    showToastButton.focus();
  }
  restoreFocusOnClose = false;
}

showToastButton.addEventListener("click", () => {
  pauseToastTimer();
  remainingTime = toastDuration;
  toastCount += 1;
  if (!toastIsOpen()) {
    if (supportsPopover) toast.showPopover();
    else toast.classList.add("toast--fallback-visible");
  }

  // Change the live region for every activation, including repeated clicks.
  cancelAnimationFrame(announcementFrame);
  toastMessage.textContent = "";
  announcementFrame = requestAnimationFrame(() => {
    if (toastIsOpen()) toastMessage.textContent = `Demo notification ${toastCount}.`;
  });
  startToastTimer();
});

if (supportsPopover) {
  toast.addEventListener("beforetoggle", (event) => {
    if (event.newState === "closed") {
      restoreFocusOnClose = toast.contains(document.activeElement);
    }
  });
  toast.addEventListener("toggle", (event) => {
    if (event.newState === "closed") finishToast();
  });
} else {
  closeToastButton.addEventListener("click", hideToast);
}

toast.addEventListener("mouseenter", () => {
  pointerOverToast = true;
  pauseToastTimer();
});
toast.addEventListener("mouseleave", () => {
  pointerOverToast = false;
  startToastTimer();
});
toast.addEventListener("focusin", pauseToastTimer);
toast.addEventListener("focusout", (event) => {
  if (!toast.contains(event.relatedTarget)) queueMicrotask(startToastTimer);
});

// Modal dialog interactions
const modal = document.querySelector("#modal-dialog");
const openModalBtn = document.querySelector("#open-modal");
const closeModalBtn = document.querySelector("#modal-close-btn");
const closeModalIcon = document.querySelector("#modal-close-icon");

if (modal && openModalBtn) {
  openModalBtn.addEventListener("click", () => {
    modal.showModal();
  });

  const closeModal = () => {
    modal.close();
  };

  closeModalBtn?.addEventListener("click", closeModal);
  closeModalIcon?.addEventListener("click", closeModal);

  // Close when clicking directly on the backdrop
  modal.addEventListener("click", (event) => {
    if (event.target === modal) {
      modal.close();
    }
  });

  // Automatically open modal if URL hash is #modal or #dialog
  if (window.location.hash === "#modal" || window.location.hash === "#dialog") {
    modal.showModal();
  }
}

