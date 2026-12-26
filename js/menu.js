// منطق نمایش، جست‌وجو، فیلتر و مرتب‌سازی منوی غذاها
// داده‌های نمونه منو؛ قیمت‌ها صرفاً نمایشی و قابل ویرایش هستند
const products = [
  {
    id: "b1",
    name: "برگر کلاسیک",
    category: "برگر",
    desc: "گوشت گریل‌شده، پنیر چدار و سس مخصوص",
    price: 185000,
    image: "images/products/burger.svg",
  },
  {
    id: "p1",
    name: "پیتزا پپرونی",
    category: "پیتزا",
    desc: "پپرونی، پنیر موزارلا و سس گوجه",
    price: 295000,
    image: "images/products/pizza.svg",
  },
  {
    id: "s1",
    name: "ساندویچ ویژه",
    category: "ساندویچ",
    desc: "ترکیب سبزیجات تازه و سس دست‌ساز",
    price: 165000,
    image: "images/products/sandwich.svg",
  },
  {
    id: "c1",
    name: "مرغ سوخاری",
    category: "مرغ سوخاری",
    desc: "مرغ ترد با ادویه اختصاصی",
    price: 245000,
    image: "images/products/chicken.svg",
  },
  {
    id: "f1",
    name: "سیب‌زمینی سرخ‌کرده",
    category: "سیب‌زمینی",
    desc: "سیب‌زمینی طلایی با دیپ پنیر",
    price: 95000,
    image: "images/products/fries.svg",
  },
  {
    id: "d1",
    name: "نوشیدنی خنک",
    category: "نوشیدنی",
    desc: "نوشیدنی خنک و گوارا",
    price: 55000,
    image: "images/products/drink.svg",
  },
  {
    id: "ds1",
    name: "دسر شکلاتی",
    category: "دسر",
    desc: "دسر شکلاتی با بافت لطیف",
    price: 115000,
    image: "images/products/dessert.svg",
  },
  {
    id: "b2",
    name: "برگر دوبل",
    category: "برگر",
    desc: "دو لایه گوشت و پنیر چدار",
    price: 265000,
    image: "images/products/burger.svg",
  },
];
function renderProducts(list) {
  const grid = document.querySelector("#menuGrid");
  if (!grid) return;
  grid.innerHTML = list.length
    ? list
        .map(
          (p) => `<article class="food-card">
 <img src="${p.image}" alt="${p.name}"><div class="food-content"><h3>${p.name}</h3><p>${p.desc}</p>
 <div class="food-bottom"><span class="price">${p.price.toLocaleString("fa-IR")} تومان</span>
 <button class="btn btn-primary btn-small" onclick="addToCart(${JSON.stringify(p).replace(/"/g, "&quot;")})">افزودن</button></div></div></article>`,
        )
        .join("")
    : "<p>محصولی با این مشخصات پیدا نشد.</p>";
}
function filterMenu() {
  const q = (document.querySelector("#menuSearch")?.value || "").trim();
  const category =
    document.querySelector(".category-btn.active")?.dataset.category || "همه";
  const sort = document.querySelector("#priceSort")?.value || "default";
  let list = products.filter(
    (p) =>
      (category === "همه" || p.category === category) &&
      (p.name + p.desc).includes(q),
  );
  if (sort === "low") list.sort((a, b) => a.price - b.price);
  if (sort === "high") list.sort((a, b) => b.price - a.price);
  renderProducts(list);
}
document.addEventListener("DOMContentLoaded", () => {
  if (!document.querySelector("#menuGrid")) return;
  renderProducts(products);
  document.querySelector("#menuSearch")?.addEventListener("input", filterMenu);
  document.querySelector("#priceSort")?.addEventListener("change", filterMenu);
  document.querySelectorAll(".category-btn").forEach((btn) =>
    btn.addEventListener("click", () => {
      document
        .querySelectorAll(".category-btn")
        .forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      filterMenu();
    }),
  );
});
