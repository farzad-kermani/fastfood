// توابع سبد خرید و همگام‌سازی اطلاعات با localStorage
// مدیریت سبد خرید آزمایشی با ذخیره‌سازی در مرورگر
const CART_KEY = "bite-cart";
function readCart() {
  try {
    return JSON.parse(localStorage.getItem(CART_KEY) || "[]");
  } catch {
    return [];
  }
}
function saveCart(cart) {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
  updateCartCount();
}
function updateCartCount() {
  const count = readCart().reduce((sum, item) => sum + item.qty, 0);
  document
    .querySelectorAll(".cart-count")
    .forEach((el) => (el.textContent = count.toLocaleString("fa-IR")));
}
function addToCart(product) {
  const cart = readCart(),
    found = cart.find((item) => item.id === product.id);
  if (found) found.qty++;
  else cart.push({ ...product, qty: 1 });
  saveCart(cart);
  if (typeof showToast === "function") showToast("محصول به سبد خرید اضافه شد.");
}
function changeQty(id, delta) {
  const cart = readCart()
    .map((item) => (item.id === id ? { ...item, qty: item.qty + delta } : item))
    .filter((item) => item.qty > 0);
  saveCart(cart);
  renderCart();
}
function removeItem(id) {
  saveCart(readCart().filter((item) => item.id !== id));
  renderCart();
}
function renderCart() {
  const host = document.querySelector("#cartItems");
  if (!host) return;
  const cart = readCart();
  if (!cart.length) {
    host.innerHTML = '<div class="empty">سبد خرید شما خالی است 🍟</div>';
  } else
    host.innerHTML = cart
      .map(
        (item) => `<div class="cart-row">
    <img src="${item.image}" alt="${item.name}">
    <div><strong>${item.name}</strong><div class="price">${item.price.toLocaleString("fa-IR")} تومان</div></div>
    <div class="qty"><button aria-label="کم کردن" onclick="changeQty('${item.id}',-1)">−</button><b>${item.qty.toLocaleString("fa-IR")}</b><button aria-label="زیاد کردن" onclick="changeQty('${item.id}',1)">+</button><button class="btn btn-small btn-outline" onclick="removeItem('${item.id}')">حذف</button></div>
  </div>`,
      )
      .join("");
  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const totalEl = document.querySelector("#cartTotal");
  if (totalEl) totalEl.textContent = total.toLocaleString("fa-IR") + " تومان";
}
document.addEventListener("DOMContentLoaded", () => {
  updateCartCount();
  renderCart();
});
