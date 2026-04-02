var CART_KEY = 'cacaushow_cart';

function normalizeCartItem(item) {
  if (!item || typeof item !== 'object') return null;

  var productId = item.productId != null ? item.productId : item.id;
  var product = typeof getProductById === 'function' ? getProductById(productId) : null;
  var qty = Math.max(1, parseInt(item.qty || item.quantity || 1, 10) || 1);

  return {
    productId: productId,
    qty: qty,
    obs: item.obs || '',
    nome: item.nome || item.name || (product ? product.name : 'Produto'),
    preco: Number(item.preco || item.price || (product ? product.price : 0))
  };
}

function getCart() {
  try {
    var data = localStorage.getItem(CART_KEY);
    var parsed = data ? JSON.parse(data) : [];
    if (!Array.isArray(parsed)) return [];

    var normalized = parsed.map(normalizeCartItem).filter(Boolean);
    if (JSON.stringify(parsed) !== JSON.stringify(normalized)) {
      localStorage.setItem(CART_KEY, JSON.stringify(normalized));
    }
    return normalized;
  } catch(e) {
    return [];
  }
}

function saveCart(cart) {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
  updateCartBadges();
}

function addToCart(productId, qty, obs) {
  var cart = getCart();
  var product = getProductById(productId);
  if (!product) return;
  var existing = null;
  for (var i = 0; i < cart.length; i++) {
    if (cart[i].productId === productId) {
      existing = cart[i];
      break;
    }
  }
  if (existing) {
    existing.qty += qty;
    existing.nome = product.name;
    existing.preco = product.price;
    if (obs) existing.obs = obs;
  } else {
    cart.push({ productId: productId, qty: qty, obs: obs || '', nome: product.name, preco: product.price });
  }
  saveCart(cart);
}

function removeFromCart(productId) {
  var cart = getCart();
  cart = cart.filter(function(item) { return item.productId !== productId; });
  saveCart(cart);
}

function updateCartItemQty(productId, newQty) {
  var cart = getCart();
  for (var i = 0; i < cart.length; i++) {
    if (cart[i].productId === productId) {
      if (newQty <= 0) { cart.splice(i, 1); }
      else { cart[i].qty = newQty; }
      break;
    }
  }
  saveCart(cart);
}

function getCartTotal() {
  var cart = getCart();
  var total = 0;
  for (var i = 0; i < cart.length; i++) {
    var product = getProductById(cart[i].productId);
    if (product) total += product.price * cart[i].qty;
  }
  return total;
}

function getCartCount() {
  var cart = getCart();
  var count = 0;
  for (var i = 0; i < cart.length; i++) count += cart[i].qty;
  return count;
}

function clearCart() {
  localStorage.removeItem(CART_KEY);
  updateCartBadges();
}

function updateCartBadges() {
  var count = getCartCount();
  var badges = document.querySelectorAll('.cart-badge, #cartBadge');
  for (var i = 0; i < badges.length; i++) {
    badges[i].textContent = count;
    badges[i].style.display = count > 0 ? 'grid' : 'none';
  }
}
