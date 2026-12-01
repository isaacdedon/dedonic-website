// =============================================
// DEDONIC GADGETS — CART JS
// =============================================

document.addEventListener('DOMContentLoaded', () => {
  renderCart();
  updateCartCount();
});

function renderCart() {
  const cart = getCart();
  const layout = document.getElementById('cartLayout');
  const empty = document.getElementById('emptyCart');
  if (!layout) return;
  if (cart.length === 0) {
    layout.style.display = 'none';
    empty.style.display = 'flex';
    return;
  }
  empty.style.display = 'none';
  layout.style.display = 'grid';

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const delivery = subtotal > 2000000 ? 0 : 15000;
  const total = subtotal + delivery;

  layout.innerHTML = `
    <div class="cart-items">
      <h2 class="cart-title"><i class="fas fa-shopping-cart"></i> Cart (${cart.length} item${cart.length !== 1 ? 's' : ''})</h2>
      ${cart.map(item => `
        <div class="cart-item" id="cart-item-${item.id}">
          <div class="ci-emoji">${item.emoji}</div>
          <div class="ci-info">
            <h3>${item.name}</h3>
            <span class="ci-price">${formatPrice(item.price)}</span>
          </div>
          <div class="ci-qty">
            <button onclick="changeQty(${item.id}, -1)"><i class="fas fa-minus"></i></button>
            <span>${item.qty}</span>
            <button onclick="changeQty(${item.id}, 1)"><i class="fas fa-plus"></i></button>
          </div>
          <div class="ci-subtotal">${formatPrice(item.price * item.qty)}</div>
          <button class="ci-remove" onclick="removeFromCart(${item.id})"><i class="fas fa-trash"></i></button>
        </div>
      `).join('')}
      <div class="cart-actions">
        <a href="products.html" class="btn-ghost"><i class="fas fa-arrow-left"></i> Continue Shopping</a>
        <button class="btn-danger" onclick="clearCart()"><i class="fas fa-trash"></i> Clear Cart</button>
      </div>
    </div>
    <div class="cart-summary">
      <h3>Order Summary</h3>
      <div class="summary-row"><span>Subtotal</span><span>${formatPrice(subtotal)}</span></div>
      <div class="summary-row"><span>Delivery</span><span>${delivery === 0 ? '<span class="free-delivery">FREE</span>' : formatPrice(delivery)}</span></div>
      ${delivery > 0 ? `<div class="summary-note"><i class="fas fa-info-circle"></i> Free delivery on orders above UGX 2,000,000</div>` : ''}
      <div class="summary-row total-row"><span>Total</span><span>${formatPrice(total)}</span></div>
      <div class="summary-payments">
        <span>Pay via:</span>
        <div class="payment-icons">
          <span class="pay-badge mtn">MTN MoMo</span>
          <span class="pay-badge airtel">Airtel Money</span>
          <span class="pay-badge card">VISA/MC</span>
        </div>
      </div>
      <button class="btn-primary full-width" onclick="checkout()">
        <i class="fas fa-lock"></i> Proceed to Checkout
      </button>
      <a href="https://wa.me/256700123456?text=Hi! I'd like to order the following items:%0A${encodeURIComponent(cart.map(i => `- ${i.name} x${i.qty} = ${formatPrice(i.price * i.qty)}`).join('%0A'))}%0A%0ATotal: ${encodeURIComponent(formatPrice(total))}" 
         class="btn-ghost full-width whatsapp-order" target="_blank">
        <i class="fab fa-whatsapp"></i> Order via WhatsApp
      </a>
      <div class="summary-secure"><i class="fas fa-shield-alt"></i> Secure & Encrypted Checkout</div>
    </div>
  `;
}

function changeQty(id, delta) {
  const cart = getCart();
  const item = cart.find(i => i.id === id);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) {
    const idx = cart.indexOf(item);
    cart.splice(idx, 1);
  }
  saveCart(cart);
  renderCart();
}

function removeFromCart(id) {
  const cart = getCart().filter(i => i.id !== id);
  saveCart(cart);
  renderCart();
}

function clearCart() {
  if (confirm('Remove all items from your cart?')) {
    saveCart([]);
    renderCart();
  }
}

function checkout() {
  const cart = getCart();
  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const waUrl = `https://wa.me/256700123456?text=Hi! I'd like to place an order:%0A${encodeURIComponent(cart.map(i => `- ${i.name} x${i.qty} = ${formatPrice(i.price * i.qty)}`).join('%0A'))}%0A%0ATotal: ${encodeURIComponent(formatPrice(total + (total > 2000000 ? 0 : 15000)))}`;
  window.open(waUrl, '_blank');
}
