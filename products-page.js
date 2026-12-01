// =============================================
// DEDONIC GADGETS — PRODUCTS PAGE JS
// =============================================

let currentProducts = [...PRODUCTS];
let currentView = 'grid';

document.addEventListener('DOMContentLoaded', () => {
  checkUrlCategory();
  renderProducts(currentProducts);
  updateCartCount();
});

function checkUrlCategory() {
  const params = new URLSearchParams(window.location.search);
  const cat = params.get('cat');
  if (cat) {
    const checkbox = document.querySelector(`input[value="${cat}"]`);
    if (checkbox) { checkbox.checked = true; applyFilters(); }
  }
}

function renderProducts(list) {
  const grid = document.getElementById('productsGrid');
  const noResults = document.getElementById('noResults');
  const count = document.getElementById('resultsCount');
  if (!grid) return;
  count.textContent = list.length;
  if (list.length === 0) {
    grid.innerHTML = '';
    noResults.style.display = 'flex';
    return;
  }
  noResults.style.display = 'none';
  grid.innerHTML = list.map(buildProductCard).join('');
  grid.className = `products-grid ${currentView === 'list' ? 'list-view' : ''}`;
  // Animate in
  grid.querySelectorAll('.product-card').forEach((card, i) => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(24px)';
    setTimeout(() => {
      card.style.transition = 'opacity 0.35s ease, transform 0.35s ease';
      card.style.opacity = '1';
      card.style.transform = 'translateY(0)';
    }, i * 60);
  });
}

function applyFilters() {
  const categories = [...document.querySelectorAll('.filter-group input[value="phones"], .filter-group input[value="laptops"], .filter-group input[value="audio"], .filter-group input[value="wearables"], .filter-group input[value="tablets"], .filter-group input[value="accessories"]')]
    .filter(cb => cb.checked).map(cb => cb.value);
  const brands = [...document.querySelectorAll('.filter-group input[value="Apple"], .filter-group input[value="Samsung"], .filter-group input[value="Tecno"], .filter-group input[value="Dell"], .filter-group input[value="HP"], .filter-group input[value="Sony"]')]
    .filter(cb => cb.checked).map(cb => cb.value);
  const maxPrice = parseInt(document.getElementById('priceRange')?.value || 10000000);
  const inStock = document.querySelector('input[value="instock"]')?.checked;
  const onSale = document.querySelector('input[value="sale"]')?.checked;

  currentProducts = PRODUCTS.filter(p => {
    if (categories.length && !categories.includes(p.category)) return false;
    if (brands.length && !brands.includes(p.brand)) return false;
    if (p.price > maxPrice) return false;
    if (inStock && !p.inStock) return false;
    if (onSale && !p.oldPrice) return false;
    return true;
  });
  renderProducts(currentProducts);
}

function clearFilters() {
  document.querySelectorAll('.filter-sidebar input[type="checkbox"]').forEach(cb => cb.checked = false);
  document.getElementById('priceRange').value = 10000000;
  updatePriceDisplay(10000000);
  currentProducts = [...PRODUCTS];
  renderProducts(currentProducts);
}

function sortProducts(value) {
  let sorted = [...currentProducts];
  if (value === 'price-asc') sorted.sort((a, b) => a.price - b.price);
  else if (value === 'price-desc') sorted.sort((a, b) => b.price - a.price);
  else if (value === 'name-asc') sorted.sort((a, b) => a.name.localeCompare(b.name));
  else if (value === 'rating') sorted.sort((a, b) => b.rating - a.rating);
  renderProducts(sorted);
}

function filterProductsSearch(query) {
  if (!query.trim()) { renderProducts(PRODUCTS); return; }
  const q = query.toLowerCase();
  renderProducts(PRODUCTS.filter(p =>
    p.name.toLowerCase().includes(q) ||
    p.category.toLowerCase().includes(q) ||
    p.brand.toLowerCase().includes(q) ||
    p.desc.toLowerCase().includes(q)
  ));
}

function updatePriceDisplay(val) {
  const el = document.getElementById('priceDisplay');
  if (el) el.textContent = 'UGX ' + parseInt(val).toLocaleString();
}

function setView(view, btn) {
  currentView = view;
  document.querySelectorAll('.view-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  renderProducts(currentProducts);
}

function toggleSidebar() {
  document.getElementById('filterSidebar')?.classList.toggle('open');
}
