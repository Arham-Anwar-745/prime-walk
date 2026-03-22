const revealItems = document.querySelectorAll(".reveal, .stagger-item");
const statNumbers = document.querySelectorAll(".stat-number");
const menuToggle = document.querySelector(".menu-toggle");
const mainNav = document.querySelector(".main-nav");
const navLinks = document.querySelectorAll(".main-nav a");
const cartCount = document.querySelector(".cart-count");
const cartSummaryCount = document.querySelector(".cart-summary-count");
const cartSummaryTotal = document.querySelector(".cart-summary-total");
const addToCartButtons = document.querySelectorAll(".add-to-cart");
const contactForm = document.querySelector("#contact-form");
const formMessage = document.querySelector(".form-message");

let cartItems = 0;
let cartTotal = 0;

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        if (entry.target.classList.contains("stat-number")) {
          animateCounter(entry.target);
        }
      } else {
        entry.target.classList.remove("is-visible");
        if (entry.target.classList.contains("stat-number")) {
          resetCounter(entry.target);
        }
      }
    });
  },
  {
    threshold: 0.16,
    rootMargin: "0px 0px -40px 0px",
  }
);

revealItems.forEach((item) => revealObserver.observe(item));
statNumbers.forEach((item) => revealObserver.observe(item));

function animateCounter(element) {
  if (element.dataset.animating === "true") {
    return;
  }

  const target = Number(element.dataset.target || 0);
  const suffix = element.dataset.suffix || "";
  const decimals = Number.isInteger(target) ? 0 : 1;
  const duration = 1400;
  const startTime = performance.now();

  element.dataset.animating = "true";

  function updateCounter(currentTime) {
    const elapsed = currentTime - startTime;
    const progress = Math.min(elapsed / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    const currentValue = target * eased;
    const formattedValue = decimals
      ? currentValue.toFixed(decimals)
      : Math.round(currentValue).toString();

    element.textContent = `${formattedValue}${suffix}`;

    if (progress < 1) {
      requestAnimationFrame(updateCounter);
    } else {
      element.textContent = `${target}${suffix}`;
      element.dataset.animating = "false";
    }
  }

  requestAnimationFrame(updateCounter);
}

function resetCounter(element) {
  const suffix = element.dataset.suffix || "";
  element.dataset.animating = "false";
  element.textContent = `0${suffix}`;
}

function updateCartUI() {
  if (cartCount) {
    cartCount.textContent = cartItems;
  }

  if (cartSummaryCount) {
    cartSummaryCount.textContent = cartItems;
  }

  if (cartSummaryTotal) {
    cartSummaryTotal.textContent = `$${cartTotal}`;
  }
}

function flashCartBadge() {
  const cartBadge = document.querySelector(".cart-badge");
  if (!cartBadge) {
    return;
  }

  cartBadge.classList.remove("bump");
  void cartBadge.offsetWidth;
  cartBadge.classList.add("bump");
}

addToCartButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const price = Number(button.dataset.price || 0);
    const productName = button.dataset.product || "Item";

    cartItems += 1;
    cartTotal += price;
    updateCartUI();
    flashCartBadge();

    button.classList.remove("is-added");
    void button.offsetWidth;
    button.classList.add("is-added");
    button.textContent = "Added";

    window.setTimeout(() => {
      button.textContent = `Add ${productName}`;
    }, 1200);

    window.setTimeout(() => {
      button.textContent = "Add to Cart";
      button.classList.remove("is-added");
    }, 2200);
  });
});

if (menuToggle && mainNav) {
  menuToggle.addEventListener("click", () => {
    const isOpen = menuToggle.classList.toggle("is-open");
    mainNav.classList.toggle("is-open", isOpen);
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      menuToggle.classList.remove("is-open");
      mainNav.classList.remove("is-open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });
}

if (contactForm && formMessage) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    formMessage.textContent = "Thanks. Your enquiry has been prepared successfully.";
    contactForm.reset();
  });
}

updateCartUI();
