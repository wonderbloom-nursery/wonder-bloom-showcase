// ضع أرقام واتساب الحقيقية بصيغة دولية بدون + أو مسافات.
const WHATSAPP = {
  general: "",   // مثال صيغة فقط: 201xxxxxxxxx
  branch1: "",
  branch2: ""
};

const toast = document.querySelector(".toast");
let toastTimer;
function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 3200);
}

document.querySelectorAll(".whatsapp-link").forEach(link => {
  link.addEventListener("click", event => {
    event.preventDefault();
    const branch = link.dataset.branch;
    const number = branch ? WHATSAPP[branch] : WHATSAPP.general;
    const message = encodeURIComponent(link.dataset.message || "مرحباً، أريد الاستفسار عن Wonder Bloom.");
    if (!number) {
      showToast("أضف رقم واتساب الصحيح في ملف script.js أولاً.");
      return;
    }
    window.open(`https://wa.me/${number}?text=${message}`, "_blank", "noopener,noreferrer");
  });
});

// Reveal on scroll with a graceful fallback.
const revealItems = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -35px 0px" });
  revealItems.forEach(item => observer.observe(item));
} else {
  revealItems.forEach(item => item.classList.add("is-visible"));
}

// Mobile navigation.
const menuToggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".main-nav");
menuToggle.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});
nav.querySelectorAll("a").forEach(anchor => anchor.addEventListener("click", () => {
  nav.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
}));

document.getElementById("year").textContent = new Date().getFullYear();
