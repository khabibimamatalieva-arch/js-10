// // Add to cart animation
// function addToCart(name, e) {
//   const btn = e.currentTarget;
//   const original = btn.innerText;
//   btn.innerText = "Added ✓";
//   btn.disabled = true;
//   btn.style.opacity = 0.8;

//   setTimeout(() => {
//     btn.innerText = original;
//     btn.disabled = false;
//     btn.style.opacity = 1;
//   }, 1200);

//   console.log("Added to cart:", name);
// }

// // Hide "1440 × 888" pill after 3s
// setTimeout(() => {
//   const pill = document.querySelector('#mini-banner .pill');
//   if (pill) pill.style.opacity = "0.3";
// }, 3000);
const PRODUCTS = [
    { id: "p1", title: "Футболка", price: 1200, img: "https://picsum.photos/seed/p1/400/300", desc: "Котон футболка" },
    { id: "p2", title: "Кроссовка", price: 5400, img: "https://picsum.photos/seed/p2/400/300", desc: "Спорт бут кийим" },
    { id: "p3", title: "Рюкзак", price: 3200, img: "https://picsum.photos/seed/p3/400/300", desc: "Жөнөкөй рюкзак" }
];

const CART_KEY = "shop_cart";

function getCart() { return JSON.parse(localStorage.getItem(CART_KEY)) || []; }
function saveCart(c) { localStorage.setItem(CART_KEY, JSON.stringify(c)); }
function cartCount() { return getCart().reduce((s, i) => s + (i.qty || 1), 0); }
function updateBadge() { document.getElementById("cartCount").textContent = cartCount(); }

function renderProducts() {
    const grid = document.getElementById("productsGrid");
    grid.innerHTML = PRODUCTS.map(p => `
    <div class="card">
      <img src="${p.img}" alt="${p.title}">
      <div class="title">${p.title}</div>
      <div class="desc">${p.desc}</div>
      <div class="price">${p.price} сом</div>
      <button class="btn" onclick="addToCart('${p.id}')">Add to cart</button>
    </div>
  `).join("");
}

function addToCart(id) {
    const cart = getCart();
    const item = cart.find(i => i.id === id);
    if (item) { item.qty += 1; } else {
        const p = PRODUCTS.find(x => x.id === id);
        cart.push({ id: p.id, title: p.title, price: p.price, qty: 1 });
    }
    saveCart(cart);
    updateBadge();
    // window.location.href = "cart.html"; // кошкондо дароо карзинка барагына өтөт
}

document.addEventListener("DOMContentLoaded", () => {
    renderProducts();
    updateBadge();
});