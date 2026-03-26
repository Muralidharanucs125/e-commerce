function btt(){
        const butt = document.getElementById('butd')
        butt.innerHTML= '♥️';
        }

        function btt1(){
        const butt = document.getElementById('but1')
        butt.innerHTML= '♥️';
        }
         function btt2(){
        const butt = document.getElementById('but2')
        butt.innerHTML= '♥️';
        }
         function btt3(){
        const butt = document.getElementById('but3')
        butt.innerHTML= '♥️';
        }

         function btt4(){
        const butt = document.getElementById('but4')
        butt.innerHTML= '♥️';
        }

         function btt5(){
        const butt = document.getElementById('but5')
        butt.innerHTML= '♥️';
        }
      
         function btt6(){
        const butt = document.getElementById('but6')
        butt.innerHTML= '♥️';
        }

        function btt7(){
        const butt = document.getElementById('but7')
        butt.innerHTML= '♥️';
        }

function getCart() {
  const cartJSON = localStorage.getItem('cart');
  return cartJSON ? JSON.parse(cartJSON) : [];
}

function saveCart(cart) {
  localStorage.setItem('cart', JSON.stringify(cart));
}

function updateCartButton() {
  const cart = getCart();
  const totalQuantity = cart.reduce((sum, item) => sum + item.quantity, 0);
  const btn = document.getElementById('viewCartBtn');
  if (btn) btn.textContent = `Cart (${totalQuantity})`;
}

function renderCart() {
  const cart = getCart();
  const cartDiv = document.getElementById('cartContents');

  if (!cartDiv) return;

  if (cart.length === 0) {
    cartDiv.innerHTML = '<p>Your cart is empty.</p>';
    return;
  }

  let html = '';
  cart.forEach(item => {
    html += `
      <div class="cart-item">
        <div class="cart-item-info">
          <img src="${item.image}" alt="${item.name}" />
          <span>${item.name} - ₹${item.price} x ${item.quantity} </span>
          <div class="controls">
            <button onclick="decrementItem(${item.id})" class='inc'>−</button>
            <span>${item.quantity}</span>
            <button onclick="incrementItem(${item.id})" class='inc'>+</button>
          </div>
          <div> = ₹${(item.price * item.quantity).toFixed(2)}</div>
        </div>
        <button class="remove-btn" onclick="removeFromCart(${item.id})">Remove</button>
      </div>
    `;
  });

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  html += `<div class="saro1"><hr><strong>Total: ₹${total.toFixed(2)}</strong>
  <button class="saro"><a href="buy now.html" class="a">Buy now</a></button></div>`;
  cartDiv.innerHTML = html;
}

function addToCart(product) {
  const cart = getCart();
  const existing = cart.find(item => item.id === product.id);

  if (existing) {
    existing.quantity += 1;
  } else {
    product.quantity = 1;
    cart.push(product);
  }

  saveCart(cart);
  updateCartButton();
  renderCart();
  if (typeof showModal === "function") showModal();
  window.alert('your product has been added to the cart page.')
}

function removeFromCart(productId) {
  let cart = getCart();
  cart = cart.filter(item => item.id !== productId);
  saveCart(cart);
  updateCartButton();
  renderCart();
  if (cart.length === 0 && typeof closeModal === "function") closeModal();
}

function incrementItem(id) {
  const cart = getCart();
  const item = cart.find(product => product.id === id);

  if (item) {
    item.quantity += 1;
    saveCart(cart);
    updateCartButton();
    renderCart();
  }
}

function decrementItem(id) {
  let cart = getCart();
  const item = cart.find(product => product.id === id);

  if (item) {
    if (item.quantity > 1) {
      item.quantity -= 1;
    } else {
      // remove if quantity = 1
      cart = cart.filter(product => product.id !== id);
    }

    saveCart(cart);
    updateCartButton();
    renderCart();

    if (cart.length === 0 && typeof closeModal === "function") closeModal();
  }
}

document.addEventListener('DOMContentLoaded', () => {
  updateCartButton();
  renderCart();
});
