const CART_KEY = "shop_cart";

function getCart(){ return JSON.parse(localStorage.getItem(CART_KEY)) || []; }
function saveCart(c){ localStorage.setItem(CART_KEY, JSON.stringify(c)); }

function renderCart(){
  const wrap = document.getElementById("cartWrap");
  const cart = getCart();
  if(!cart.length){
    wrap.innerHTML = <p>Карзинка бош. <a href="index.html">Дүкөнгө кайтуу</a></p>;
    return;
  }
  let total = 0;
  wrap.innerHTML = cart.map((it,idx)=>{
    total += it.price * it.qty;
    return `
      <div class="item">
        <img src="https://picsum.photos/seed/${it.id}/200/150">
        <div class="item-info">
          <div><b>${it.title}</b> — ${it.price} сом</div>
          <div class="qty">
            <button onclick="decQty(${idx})">-</button>
            ${it.qty}
            <button onclick="incQty(${idx})">+</button>
            <button onclick="removeItem(${idx})">Өчүрүү</button>
          </div>
        </div>
      </div>
    `;
  }).join("") + <div class="total">Жалпы: ${total} сом</div>;
}

function incQty(i){
  const cart = getCart();
  cart[i].qty++;
  saveCart(cart);
  renderCart();
}

function decQty(i){
  const cart = getCart();
  cart[i].qty--;
  if(cart[i].qty<=0) cart.splice(i,1);
  saveCart(cart);
  renderCart();
}

function removeItem(i){
  const cart = getCart();
  cart.splice(i,1);
  saveCart(cart);
  renderCart();
}

document.addEventListener("DOMContentLoaded", renderCart);