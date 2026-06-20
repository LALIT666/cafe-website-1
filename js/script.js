// ===== INITIALIZE AOS (Scroll Animations) =====
AOS.init({
  duration: 800,
  easing: "ease-out-cubic",
  once: true,
  offset: 80,
});

// ===== LOADER =====
window.addEventListener("load", () => {
  setTimeout(() => {
    document.getElementById("loader").classList.add("hidden");
  }, 1500);
});

// ===== NAVBAR SCROLL EFFECT =====
const navbar = document.getElementById("navbar");
window.addEventListener("scroll", () => {
  if (window.scrollY > 100) {
    navbar.classList.add("scrolled");
  } else {
    navbar.classList.remove("scrolled");
  }
});

// ===== MOBILE MENU =====
const menuBtn = document.getElementById("menuBtn");
const mobileMenu = document.getElementById("mobileMenu");

if (menuBtn && mobileMenu) {
  menuBtn.addEventListener("click", () => {
    mobileMenu.classList.toggle("hidden");
    const icon = menuBtn.querySelector("i");
    if (mobileMenu.classList.contains("hidden")) {
      icon.className = "fa-solid fa-bars";
    } else {
      icon.className = "fa-solid fa-xmark";
    }
  });
}

// ===== BACK TO TOP =====
const backToTop = document.getElementById("backToTop");
if (backToTop) {
  window.addEventListener("scroll", () => {
    if (window.scrollY > 500) {
      backToTop.classList.remove("hidden");
      backToTop.classList.add("flex");
    } else {
      backToTop.classList.add("hidden");
      backToTop.classList.remove("flex");
    }
  });

  backToTop.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

// ===== HEART BUTTON (Wishlist Toggle) =====
document.querySelectorAll(".heart-btn").forEach((btn) => {
  btn.addEventListener("click", (e) => {
    e.preventDefault();
    btn.classList.toggle("liked");
    const icon = btn.querySelector("i");
    if (btn.classList.contains("liked")) {
      icon.className = "fa-solid fa-heart text-sm";
      // Small bounce animation
      btn.style.transform = "scale(1.3)";
      setTimeout(() => (btn.style.transform = "scale(1)"), 200);
    } else {
      icon.className = "fa-regular fa-heart text-sm";
    }
  });
});

// ===== SMOOTH SCROLL FOR ANCHOR LINKS =====
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  });
});

// ===== NEWSLETTER FORM =====
const newsletterForm = document.querySelector("form");
if (newsletterForm) {
  newsletterForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const email = newsletterForm.querySelector('input[type="email"]').value;
    if (email) {
      alert(
        `🎉 Thank you for subscribing!\nEmail: ${email}\nYou'll get 15% off code shortly.`,
      );
      newsletterForm.reset();
    }
  });
}

// ===== TYPING EFFECT (Optional - for hero text) =====
function typeWriter(element, text, speed = 50) {
  let i = 0;
  element.innerHTML = "";
  function type() {
    if (i < text.length) {
      element.innerHTML += text.charAt(i);
      i++;
      setTimeout(type, speed);
    }
  }
  type();
}

// ===== PARALLAX ON MOUSE MOVE (Subtle) =====
document.addEventListener("mousemove", (e) => {
  const cards = document.querySelectorAll(".product-card");
  const x = e.clientX / window.innerWidth;
  const y = e.clientY / window.innerHeight;

  cards.forEach((card) => {
    const rect = card.getBoundingClientRect();
    const cardCenterX = rect.left + rect.width / 2;
    const cardCenterY = rect.top + rect.height / 2;
    const deltaX = (e.clientX - cardCenterX) / 50;
    const deltaY = (e.clientY - cardCenterY) / 50;

    // Very subtle movement
    if (Math.abs(deltaX) < 5 && Math.abs(deltaY) < 5) {
      card.style.transform = `perspective(1000px) rotateY(${deltaX * 0.2}deg) rotateX(${-deltaY * 0.2}deg)`;
    }
  });
});

// Reset card transform on mouse leave
document.querySelectorAll(".product-card").forEach((card) => {
  card.addEventListener("mouseleave", () => {
    card.style.transform = "";
  });
});

console.log("☕ Earlys Coffee Website Loaded Successfully!");
