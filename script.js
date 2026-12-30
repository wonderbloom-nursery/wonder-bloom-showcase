// رقم واتساب الحضانة بصيغة دولية بدون + أو مسافات: 01029383852
// كل أزرار واتساب في الموقع بتستخدم رقم الإدارة نفسه.
const WHATSAPP = {
  general: "201029383852",
  branch1: "201029383852",
  branch2: "201029383852"
};

const toast = document.querySelector(".toast");
let toastTimer;
function showToast(message) {
  if (!toast) return;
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

const menuToggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".main-nav");
const menuBackdrop = document.querySelector(".menu-backdrop");
function setMenuOpen(open) {
  if (!menuToggle || !nav) return;
  nav.classList.toggle("open", open);
  menuToggle.setAttribute("aria-expanded", String(open));
  menuToggle.setAttribute("aria-label", open ? "إغلاق القائمة" : "فتح القائمة");
  if (menuBackdrop) menuBackdrop.classList.toggle("open", open);
}
if (menuToggle && nav) {
  menuToggle.addEventListener("click", () => setMenuOpen(menuToggle.getAttribute("aria-expanded") !== "true"));
  menuBackdrop?.addEventListener("click", () => setMenuOpen(false));
  nav.querySelectorAll("a").forEach(anchor => anchor.addEventListener("click", () => setMenuOpen(false)));
  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && menuToggle.getAttribute("aria-expanded") === "true") {
      setMenuOpen(false);
      menuToggle.focus();
    }
  });
  document.addEventListener("click", event => {
    if (menuToggle.getAttribute("aria-expanded") !== "true") return;
    if (!nav.contains(event.target) && !menuToggle.contains(event.target)) setMenuOpen(false);
  });
}
const year = document.getElementById("year");
if (year) year.textContent = new Date().getFullYear();
