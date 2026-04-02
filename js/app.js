// ===== LOCATION POPUP =====
(function() {
  var LOC_KEY = 'cacaushow_loc_seen';
  var seen = localStorage.getItem(LOC_KEY);
  if (!seen) {
    setTimeout(function() {
      var overlay = document.getElementById('locOverlay');
      if (overlay) overlay.classList.add('is-open');
    }, 800);
  }
})();

function closeLocationPopup() {
  var overlay = document.getElementById('locOverlay');
  if (overlay) overlay.classList.remove('is-open');
  localStorage.setItem('cacaushow_loc_seen', '1');
}

// ===== TOAST =====
function showToast(msg, type) {
  var toast = document.getElementById('toast');
  var toastMsg = document.getElementById('toastMsg');
  if (!toast || !toastMsg) return;
  toastMsg.textContent = msg;
  toast.className = 'toast ' + (type || 'success');
  toast.classList.add('is-visible');
  setTimeout(function() { toast.classList.remove('is-visible'); }, 2500);
}

// ===== DRAWER =====
function openDrawer() {
  document.getElementById('drawer').classList.add('is-open');
  document.getElementById('drawerOverlay').classList.add('is-open');
  document.getElementById('drawer').setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}

function closeDrawer() {
  document.getElementById('drawer').classList.remove('is-open');
  document.getElementById('drawerOverlay').classList.remove('is-open');
  document.getElementById('drawer').setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}

document.addEventListener('keydown', function(e) {
  if (e.key === 'Escape') {
    closeDrawer();
    closeLocationPopup();
  }
});

var drawerYear = document.getElementById('drawerYear');
if (drawerYear) drawerYear.textContent = new Date().getFullYear();

// ===== TOPBAR SCROLL =====
var topbar = document.getElementById('topbar');
if (topbar) {
  window.addEventListener('scroll', function() {
    if (window.scrollY > 150) topbar.classList.add('is-visible');
    else topbar.classList.remove('is-visible');
  });
}

// ===== RENDER DESTAQUES =====
var destaquesScroll = document.getElementById('destaquesScroll');
if (destaquesScroll) {
  var featured = PRODUCTS.filter(function(p) { return p.featured; });
  var html = '';
  for (var i = 0; i < featured.length; i++) {
    var p = featured[i];
    var disc = getDiscountPercent(p.price, p.oldPrice);
    html += '<div class="hcard" onclick="goToProduct(' + p.id + ')">' +
      '<div class="hinner">' +
        '<div class="hthumb">' +
          '<img src="' + p.img + '" alt="' + p.name + '" loading="lazy">' +
          '<div class="hbadge"><i class="fa-solid fa-fire" style="margin-right:3px;font-size:10px"></i>Mais pedido</div>' +
          (disc > 0 ? '<div class="discount-badge">-' + disc + '%</div>' : '') +
        '</div>' +
        '<div class="hinfo">' +
          '<div class="htitle">' + p.name + '</div>' +
          '<div class="hprice"><span>R$ ' + brl(p.price) + '</span> <s>R$ ' + brl(p.oldPrice) + '</s></div>' +
          '<button class="hadd" type="button" onclick="event.stopPropagation();quickAdd(' + p.id + ')"><i class="fa-solid fa-plus" style="margin-right:4px;font-size:11px"></i>Adicionar</button>' +
        '</div>' +
      '</div>' +
    '</div>';
  }
  destaquesScroll.innerHTML = html;
}

// ===== RENDER KIDS =====
var kidsScroll = document.getElementById('kidsScroll');
if (kidsScroll) {
  var kidsProducts = PRODUCTS.filter(function(p) { return p.category === 'kids'; });
  var khtml = '';
  for (var k = 0; k < kidsProducts.length; k++) {
    var kp = kidsProducts[k];
    var kdisc = getDiscountPercent(kp.price, kp.oldPrice);
    khtml += '<div class="hcard" onclick="goToProduct(' + kp.id + ')">' +
      '<div class="hinner">' +
        '<div class="hthumb kids-thumb">' +
          '<img src="' + kp.img + '" alt="' + kp.name + '" loading="lazy">' +
          '<div class="hbadge" style="background:rgba(236,72,153,.92)"><i class="fa-solid fa-child" style="margin-right:3px;font-size:10px"></i>Kids</div>' +
          (kdisc > 0 ? '<div class="discount-badge">-' + kdisc + '%</div>' : '') +
        '</div>' +
        '<div class="hinfo">' +
          '<div class="htitle">' + kp.name + '</div>' +
          '<div class="hprice"><span>R$ ' + brl(kp.price) + '</span> <s>R$ ' + brl(kp.oldPrice) + '</s></div>' +
          '<button class="hadd" type="button" style="background:#ec4899" onclick="event.stopPropagation();quickAdd(' + kp.id + ')"><i class="fa-solid fa-plus" style="margin-right:4px;font-size:11px"></i>Adicionar</button>' +
        '</div>' +
      '</div>' +
    '</div>';
  }
  kidsScroll.innerHTML = khtml;
}

// ===== RENDER PRODUCT LIST =====
var productList = document.getElementById('productList');
var currentCategory = 'todos';

if (productList) renderProductList(PRODUCTS);

function renderProductList(products) {
  if (!productList) return;
  if (products.length === 0) {
    productList.innerHTML = '<div style="text-align:center;padding:30px 20px;color:var(--muted)">' +
      '<i class="fa-solid fa-search" style="font-size:32px;opacity:.3;margin-bottom:10px;display:block"></i>' +
      '<p style="font-size:14px;font-weight:600">Nenhum produto encontrado</p>' +
      '<p style="font-size:12.5px">Tente buscar por outro termo.</p>' +
    '</div>';
    return;
  }
  var html = '';
  for (var i = 0; i < products.length; i++) {
    var p = products[i];
    var disc = getDiscountPercent(p.price, p.oldPrice);
    html += '<div class="pitem" onclick="goToProduct(' + p.id + ')">' +
      '<div style="flex:1;min-width:0">' +
        '<p class="ptitle">' + p.name + '</p>' +
        '<p class="pdesc">' + p.desc + '</p>' +
        '<div class="pfrom">A partir de</div>' +
        '<div class="prow">' +
          '<div class="pprice">R$ ' + brl(p.price) + '</div>' +
          '<div class="pold">R$ ' + brl(p.oldPrice) + '</div>' +
          (disc > 0 ? '<span style="background:rgba(22,163,106,.10);color:#16a34a;padding:1px 6px;border-radius:6px;font-size:10.5px;font-weight:700">-' + disc + '%</span>' : '') +
        '</div>' +
        '<span class="brand-tag" style="margin-top:6px">' + p.brand + '</span>' +
      '</div>' +
      '<div class="pimgWrap">' +
        '<img class="pimg" src="' + p.img + '" alt="' + p.name + '" loading="lazy">' +
        (disc > 0 ? '<div class="discount-badge">-' + disc + '%</div>' : '') +
      '</div>' +
      '<button class="plus" type="button" onclick="event.stopPropagation();quickAdd(' + p.id + ')" aria-label="Adicionar ao carrinho"><i class="fa-solid fa-plus"></i></button>' +
    '</div>';
  }
  productList.innerHTML = html;
}

function goToProduct(id) { window.location.href = 'produto.html?id=' + id; }

function quickAdd(id) {
  addToCart(id, 1, '');
  var p = getProductById(id);
  showToast(p ? p.name + ' adicionado!' : 'Adicionado!', 'success');
}

// ===== CATEGORY FILTER =====
function filterByCategory(cat) {
  currentCategory = cat;
  var chips = document.querySelectorAll('.cat-chip');
  for (var i = 0; i < chips.length; i++) {
    chips[i].classList.toggle('active', chips[i].getAttribute('data-cat') === cat);
  }
  var filtered;
  if (cat === 'todos') filtered = PRODUCTS;
  else if (cat === 'featured') filtered = PRODUCTS.filter(function(p) { return p.featured; });
  else filtered = PRODUCTS.filter(function(p) { return p.category === cat; });

  var searchInput = document.getElementById('searchInput');
  if (searchInput && searchInput.value.trim()) {
    var query = searchInput.value.toLowerCase().trim();
    filtered = filtered.filter(function(p) {
      return p.name.toLowerCase().indexOf(query) !== -1 || p.desc.toLowerCase().indexOf(query) !== -1;
    });
  }
  renderProductList(filtered);
}

// ===== SEARCH =====
function filterProducts() {
  var query = document.getElementById('searchInput').value.toLowerCase().trim();
  var filtered;
  if (currentCategory === 'todos') filtered = PRODUCTS;
  else if (currentCategory === 'featured') filtered = PRODUCTS.filter(function(p) { return p.featured; });
  else filtered = PRODUCTS.filter(function(p) { return p.category === currentCategory; });
  if (query) {
    filtered = filtered.filter(function(p) {
      return p.name.toLowerCase().indexOf(query) !== -1 || p.desc.toLowerCase().indexOf(query) !== -1;
    });
  }
  renderProductList(filtered);
}

// ===== REVIEWS TOGGLE =====
var btnMoreReviews = document.getElementById('btnMoreReviews');
if (btnMoreReviews) {
  var reviewExpanded = false;
  btnMoreReviews.addEventListener('click', function() {
    reviewExpanded = !reviewExpanded;
    var reviews = document.querySelectorAll('#reviewsList .review-item');
    for (var i = 0; i < reviews.length; i++) {
      if (reviewExpanded) reviews[i].style.display = 'flex';
      else if (i >= 5) reviews[i].style.display = 'none';
    }
    btnMoreReviews.textContent = reviewExpanded ? 'Ocultar avaliacoes' : 'Ver mais avaliacoes';
  });
}

// ===== INIT CART BADGES =====
document.addEventListener('DOMContentLoaded', function() { updateCartBadges(); });
