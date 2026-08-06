// =============================================
// MediCare Enterprise
// app.js
// =============================================

document.addEventListener("DOMContentLoaded", () => {
  initNavbar();

  initSmoothScroll();

  initAnimations();

  initCounters();

  initReveal();

  console.log("MediCare Enterprise Loaded");
});

// =============================================
// Sticky Navbar
// =============================================

function initNavbar() {
  const nav = document.querySelector("nav");

  window.addEventListener("scroll", () => {
    if (window.scrollY > 50) {
      nav.classList.add("nav-scrolled");
    } else {
      nav.classList.remove("nav-scrolled");
    }
  });
}

// =============================================
// Smooth Scroll
// =============================================

function initSmoothScroll() {
  document.querySelectorAll("a[href^='#']").forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      e.preventDefault();

      const target = document.querySelector(this.getAttribute("href"));

      if (target) {
        target.scrollIntoView({
          behavior: "smooth",

          block: "start",
        });
      }
    });
  });
}

// =============================================
// Reveal Animation
// =============================================

function initReveal() {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("show");
        }
      });
    },
    {
      threshold: 0.2,
    },
  );

  document.querySelectorAll(".card,.hero-card,.service").forEach((item) => {
    item.classList.add("hidden");

    observer.observe(item);
  });
}

// =============================================
// Counter Animation
// =============================================

function initCounters() {
  const counters = document.querySelectorAll("[data-counter]");

  counters.forEach((counter) => {
    const target = +counter.dataset.counter;

    let value = 0;

    const speed = target / 80;

    const update = () => {
      if (value < target) {
        value += speed;

        counter.innerText = Math.ceil(value);

        requestAnimationFrame(update);
      } else {
        counter.innerText = target;
      }
    };

    update();
  });
}

// =============================================
// Hero Animation
// =============================================

function initAnimations() {
  const cards = document.querySelectorAll(".hero-card");

  cards.forEach((card, index) => {
    card.style.animationDelay = `${index * 0.15}s`;
  });
}

// =============================================
// Loading
// =============================================

window.addEventListener("load", () => {
  document.body.classList.add("loaded");
});

// =============================================
// Toast
// =============================================

function showToast(message, type = "success") {
  let toast = document.createElement("div");

  toast.className = `toast ${type}`;

  toast.innerHTML = message;

  document.body.appendChild(toast);

  setTimeout(() => {
    toast.classList.add("show");
  }, 100);

  setTimeout(() => {
    toast.classList.remove("show");

    setTimeout(() => {
      toast.remove();
    }, 300);
  }, 3000);
}

// =============================================
// Loader
// =============================================

function showLoader() {
  let loader = document.getElementById("loader");

  if (loader) loader.style.display = "flex";
}

function hideLoader() {
  let loader = document.getElementById("loader");

  if (loader) loader.style.display = "none";
}

// =============================================
// Utility
// =============================================

function formatDate(date) {
  return new Date(date).toLocaleDateString();
}

function currency(amount) {
  return "₹" + Number(amount).toLocaleString("en-IN");
}
