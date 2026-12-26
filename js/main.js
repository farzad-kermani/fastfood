// توابع عمومی رابط کاربری و رویدادهای مشترک صفحات
// کدهای عمومی سایت: منوی موبایل، حالت شب، پیام‌ها و ابزارهای کمکی
document.addEventListener("DOMContentLoaded", () => {
  const menuBtn = document.querySelector(".hamburger");
  const nav = document.querySelector(".nav-links");
  if (menuBtn && nav)
    menuBtn.addEventListener("click", () => {
      const opened = nav.classList.toggle("open");
      menuBtn.setAttribute("aria-expanded", String(opened));
    });
  document
    .querySelectorAll(".nav-links a")
    .forEach((a) =>
      a.addEventListener("click", () => nav?.classList.remove("open")),
    );

  const themeBtn = document.querySelector("#themeToggle");
  if (localStorage.getItem("bite-theme") === "dark")
    document.body.classList.add("dark");
  themeBtn?.addEventListener("click", () => {
    document.body.classList.toggle("dark");
    localStorage.setItem(
      "bite-theme",
      document.body.classList.contains("dark") ? "dark" : "light",
    );
  });

  const topBtn = document.querySelector(".back-top");
  window.addEventListener("scroll", () =>
    topBtn?.classList.toggle("show", window.scrollY > 450),
  );
  topBtn?.addEventListener("click", () =>
    window.scrollTo({ top: 0, behavior: "smooth" }),
  );

  // پیش‌نمایش تصاویر گالری با امکان چرخش
  const lightbox = document.querySelector(".lightbox");
  const lightboxImg = lightbox?.querySelector("img");
  let rotation = 0;
  document.querySelectorAll("[data-zoom]").forEach((img) =>
    img.addEventListener("click", () => {
      if (!lightbox || !lightboxImg) return;
      lightboxImg.src = img.src;
      rotation = 0;
      lightboxImg.style.transform = "rotate(0deg)";
      lightbox.classList.add("open");
    }),
  );
  lightbox
    ?.querySelector("button")
    ?.addEventListener("click", () => lightbox.classList.remove("open"));
  lightbox?.addEventListener("click", (e) => {
    if (e.target === lightbox) lightbox.classList.remove("open");
  });
  lightbox?.addEventListener("dblclick", () => {
    rotation = (rotation + 90) % 360;
    lightboxImg.style.transform = `rotate(${rotation}deg)`;
  });

  // شمارش معکوس پیشنهاد ویژه؛ مقدار نمونه برای نمایش فرانت‌اند
  const timer = document.querySelector("#offerTimer");
  if (timer) {
    let seconds = 5 * 60 * 60;
    const tick = () => {
      const h = String(Math.floor(seconds / 3600)).padStart(2, "0");
      const m = String(Math.floor((seconds % 3600) / 60)).padStart(2, "0");
      const s = String(seconds % 60).padStart(2, "0");
      timer.textContent = `${h}:${m}:${s}`;
      if (seconds > 0) seconds--;
    };
    tick();
    setInterval(tick, 1000);
  }
});
function showToast(message) {
  // نمایش پیام کوتاه برای نتیجه عملیات کاربر
  let toast = document.querySelector(".toast");
  if (!toast) {
    toast = document.createElement("div");
    toast.className = "toast";
    document.body.appendChild(toast);
  }
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(window.toastTimeout);
  window.toastTimeout = setTimeout(() => toast.classList.remove("show"), 2600);
}
