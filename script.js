/* ============================================================
   BREWVERSE CAFE — script.js
   All interactive features, animations, and data
   ============================================================ */

'use strict';

/* ────────────────────────────────────────────────────────────
   MENU DATA (18+ items, 6 categories)
   ─────────────────────────────────────────────────────────── */
const menuData = [
  // HOT COFFEE
  {
    id: 1, name: 'Signature Espresso', category: 'hot-coffee',
    desc: 'A double ristretto pulled from our Ethiopian Yirgacheffe blend. Dense, syrupy, and bracingly bright.',
    price: 4.50, rating: 4.9, reviews: 312,
    img: 'https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?w=500&q=80',
    badge: 'House Blend'
  },
  {
    id: 2, name: 'Rose Latte', category: 'hot-coffee',
    desc: 'Oat milk latte with house-made rose syrup and a dusting of dried petals. Gently floral.',
    price: 7.50, rating: 5.0, reviews: 412,
    img: 'https://images.unsplash.com/photo-1541167760496-1628856ab772?w=500&q=80',
    badge: 'Best Seller'
  },
  {
    id: 3, name: 'Cortado', category: 'hot-coffee',
    desc: 'Equal parts espresso and warm whole milk. The purist\'s balance of bold and smooth.',
    price: 5.00, rating: 4.8, reviews: 198,
    img: 'https://images.unsplash.com/photo-1515694346937-94d85e41e6f0?w=500&q=80',
    badge: null
  },
  {
    id: 4, name: 'Flat White', category: 'hot-coffee',
    desc: 'Ristretto shots topped with velvety microfoam. Less milk, more espresso — for the serious.',
    price: 6.00, rating: 4.7, reviews: 256,
    img: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=500&q=80',
    badge: null
  },

  // COLD COFFEE
  {
    id: 5, name: 'Midnight Cold Brew', category: 'cold-coffee',
    desc: '24-hour slow-steeped Colombian dark roast. Topped with salted caramel cream and cocoa nibs.',
    price: 8.00, rating: 5.0, reviews: 589,
    img: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=500&q=80',
    badge: "Chef's Choice"
  },
  {
    id: 6, name: 'Iced Vanilla Latte', category: 'cold-coffee',
    desc: 'Cold espresso over ice with steamed oat milk and pure Madagascar vanilla extract.',
    price: 6.50, rating: 4.8, reviews: 341,
    img: 'https://images.unsplash.com/photo-1553361371-9b22f78e8b1d?w=500&q=80',
    badge: null
  },
  {
    id: 7, name: 'Mocha Frappe', category: 'cold-coffee',
    desc: 'Blended espresso, Valrhona cocoa, and cold milk. Crowned with whipped cream and chocolate shavings.',
    price: 7.00, rating: 4.7, reviews: 204,
    img: 'https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=500&q=80',
    badge: null
  },
  {
    id: 8, name: 'Nitro Cold Brew', category: 'cold-coffee',
    desc: 'Nitrogen-infused cold brew on tap. Cascading foam, creamy texture — no milk required.',
    price: 8.50, rating: 4.9, reviews: 178,
    img: 'https://images.unsplash.com/photo-1579888944880-d98341245702?w=500&q=80',
    badge: 'On Tap'
  },

  // TEA
  {
    id: 9, name: 'Matcha Ceremony', category: 'tea',
    desc: 'Ceremonial-grade Japanese matcha whisked to a foam, served with warm oat milk and honey.',
    price: 6.50, rating: 4.8, reviews: 267,
    img: 'https://images.unsplash.com/photo-1536256263959-770b48d82b0a?w=500&q=80',
    badge: null
  },
  {
    id: 10, name: 'Masala Chai Latte', category: 'tea',
    desc: 'Whole spice blend of cardamom, cinnamon, and ginger. Steeped in black tea and steamed with whole milk.',
    price: 5.50, rating: 4.9, reviews: 312,
    img: 'https://images.unsplash.com/photo-1571934811356-5cc061b6821f?w=500&q=80',
    badge: 'Seasonal'
  },
  {
    id: 11, name: 'Golden Turmeric Latte', category: 'tea',
    desc: 'Turmeric, ginger, cinnamon, and black pepper in warming oat milk. Caffeine-free and comforting.',
    price: 6.00, rating: 4.6, reviews: 145,
    img: 'https://images.unsplash.com/photo-1610450949065-1f2841536c88?w=500&q=80',
    badge: 'Caffeine Free'
  },

  // MILKSHAKES
  {
    id: 12, name: 'Espresso Thick Shake', category: 'milkshakes',
    desc: 'Double espresso blended with vanilla ice cream and whole milk. The coffee lover\'s dessert.',
    price: 8.50, rating: 4.9, reviews: 189,
    img: 'pexels-rsapmech-11485355.jpg',
    badge: null
  },
  {
    id: 13, name: 'Salted Caramel Shake', category: 'milkshakes',
    desc: 'House-made caramel sauce, sea salt flakes, and premium vanilla ice cream blended to perfection.',
    price: 9.00, rating: 4.8, reviews: 231,
    img: 'https://images.unsplash.com/photo-1541658016709-82535e94bc69?w=500&q=80',
    badge: 'Fan Favourite'
  },

  // DESSERTS
  {
    id: 14, name: 'Velvet Tiramisu', category: 'desserts',
    desc: 'Classic Italian layers of mascarpone cream and espresso-soaked ladyfingers. Dusted with Valrhona cocoa.',
    price: 9.50, rating: 5.0, reviews: 278,
    img: 'https://images.unsplash.com/photo-1551024601-bec78aea704b?w=500&q=80',
    badge: 'Award Winning'
  },
  {
    id: 15, name: 'Burnt Basque Cheesecake', category: 'desserts',
    desc: 'Caramelised exterior, silky molten centre. Served warm with a drizzle of sour cherry compote.',
    price: 8.00, rating: 4.9, reviews: 196,
    img: 'https://images.unsplash.com/photo-1533134242443-d4fd215305ad?w=500&q=80',
    badge: null
  },
  {
    id: 16, name: 'Almond Croissant', category: 'desserts',
    desc: 'Twice-baked butter croissant filled with frangipane cream, topped with toasted flaked almonds.',
    price: 5.50, rating: 4.8, reviews: 302,
    img: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=500&q=80',
    badge: 'Baked Fresh'
  },

  // SNACKS
  {
    id: 17, name: 'Avocado Toast', category: 'snacks',
    desc: 'Sourdough grilled, smashed avocado, soft-poached egg, chilli flakes, and lemon zest.',
    price: 11.00, rating: 4.7, reviews: 178,
    img: 'pexels-nicola-barts-7936736.jpg',
    badge: 'Brunch'
  },
  {
    id: 18, name: 'Smoked Salmon Bagel', category: 'snacks',
    desc: 'Toasted sesame bagel, cream cheese, wild-caught smoked salmon, capers, and dill.',
    price: 13.50, rating: 4.8, reviews: 142,
    img: 'https://images.unsplash.com/photo-1559305616-3f99cd43e353?w=500&q=80',
    badge: null
  },
  {
    id: 19, name: 'Truffle Mushroom Toast', category: 'snacks',
    desc: 'Sautéed wild mushrooms in truffle butter on rustic sourdough, topped with fresh thyme.',
    price: 10.00, rating: 4.9, reviews: 109,
    img: 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=500&q=80',
    badge: 'Vegetarian'
  }
];

/* ────────────────────────────────────────────────────────────
   STATE
   ─────────────────────────────────────────────────────────── */
const state = {
  cart: [],          // { id, name, price, img, qty }
  wishlist: new Set(),
  theme: 'dark'
};

/* ────────────────────────────────────────────────────────────
   LOADING SCREEN
   ─────────────────────────────────────────────────────────── */
(function initLoader() {
  const screen = document.getElementById('loadingScreen');
  const progress = document.getElementById('loaderProgress');
  let pct = 0;
  const iv = setInterval(() => {
    pct += Math.random() * 18 + 4;
    if (pct >= 100) { pct = 100; clearInterval(iv); }
    progress.style.width = pct + '%';
    if (pct >= 100) {
      setTimeout(() => {
        screen.classList.add('hidden');
        AOS.init({ duration: 700, easing: 'ease-out-cubic', once: true, offset: 60 });
      }, 300);
    }
  }, 80);
})();

/* ────────────────────────────────────────────────────────────
   CUSTOM CURSOR
   ─────────────────────────────────────────────────────────── */
(function initCursor() {
  const c = document.getElementById('cursor');
  const d = document.getElementById('cursorDot');
  if (!c || !d) return;

  let mx = 0, my = 0, cx = 0, cy = 0;
  document.addEventListener('mousemove', e => { mx = e.clientX; my = e.clientY; });

  function animateCursor() {
    cx += (mx - cx) * 0.15;
    cy += (my - cy) * 0.15;
    c.style.left = cx + 'px';
    c.style.top  = cy + 'px';
    d.style.left = mx + 'px';
    d.style.top  = my + 'px';
    requestAnimationFrame(animateCursor);
  }
  animateCursor();

  document.querySelectorAll('a, button, .menu-card, .gallery-item, .filter-btn, .review-card')
    .forEach(el => {
      el.addEventListener('mouseenter', () => c.classList.add('hovering'));
      el.addEventListener('mouseleave', () => c.classList.remove('hovering'));
    });
})();

/* ────────────────────────────────────────────────────────────
   SCROLL: progress bar, navbar, scroll-to-top, stats counter
   ─────────────────────────────────────────────────────────── */
window.addEventListener('scroll', () => {
  const scrolled = window.scrollY;
  const maxScroll = document.documentElement.scrollHeight - window.innerHeight;

  // Progress bar
  document.getElementById('scrollProgress').style.width = ((scrolled / maxScroll) * 100) + '%';

  // Navbar
  const nav = document.getElementById('mainNavbar');
  if (scrolled > 60) nav.classList.add('scrolled');
  else nav.classList.remove('scrolled');

  // Scroll-to-top button
  const btn = document.getElementById('scrollTop');
  if (scrolled > 400) btn.classList.add('visible');
  else btn.classList.remove('visible');

  // Counter animation
  animateCounters();
}, { passive: true });

document.getElementById('scrollTop').addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

/* ────────────────────────────────────────────────────────────
   STAT COUNTER ANIMATION
   ─────────────────────────────────────────────────────────── */
let countersAnimated = false;
function animateCounters() {
  if (countersAnimated) return;
  const els = document.querySelectorAll('[data-count]');
  if (!els.length) return;

  const firstEl = els[0];
  const rect = firstEl.getBoundingClientRect();
  if (rect.top > window.innerHeight) return;

  countersAnimated = true;
  els.forEach(el => {
    const target = +el.getAttribute('data-count');
    const duration = 1800;
    const start = performance.now();
    function step(now) {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.round(eased * target).toLocaleString();
      if (progress < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  });
}

/* ────────────────────────────────────────────────────────────
   TYPING ANIMATION (Hero)
   ─────────────────────────────────────────────────────────── */
(function initTyping() {
  const el = document.getElementById('typingText');
  if (!el) return;
  const words = ['passion into every cup.', 'stories into every sip.', 'craft into every roast.', 'warmth into every visit.'];
  let wi = 0, ci = 0, deleting = false;

  function type() {
    const word = words[wi];
    if (deleting) {
      el.textContent = word.substring(0, ci--);
      if (ci < 0) { deleting = false; wi = (wi + 1) % words.length; setTimeout(type, 600); return; }
    } else {
      el.textContent = word.substring(0, ++ci);
      if (ci === word.length) { deleting = true; setTimeout(type, 2000); return; }
    }
    setTimeout(type, deleting ? 50 : 80);
  }
  setTimeout(type, 1200);
})();

/* ────────────────────────────────────────────────────────────
   DARK / LIGHT MODE
   ─────────────────────────────────────────────────────────── */
document.getElementById('themeToggle').addEventListener('click', function () {
  const html = document.documentElement;
  const isDark = html.getAttribute('data-theme') === 'dark';
  html.setAttribute('data-theme', isDark ? 'light' : 'dark');
  this.innerHTML = isDark ? '<i class="fa-solid fa-sun"></i>' : '<i class="fa-solid fa-moon"></i>';
  state.theme = isDark ? 'light' : 'dark';
});

/* ────────────────────────────────────────────────────────────
   RIPPLE EFFECT
   ─────────────────────────────────────────────────────────── */
document.addEventListener('click', function (e) {
  const btn = e.target.closest('.ripple');
  if (!btn) return;
  const rect = btn.getBoundingClientRect();
  const size = Math.max(rect.width, rect.height) * 2;
  const span = document.createElement('span');
  span.className = 'ripple-effect';
  span.style.cssText = `width:${size}px;height:${size}px;left:${e.clientX - rect.left - size/2}px;top:${e.clientY - rect.top - size/2}px`;
  btn.appendChild(span);
  setTimeout(() => span.remove(), 700);
});

/* ────────────────────────────────────────────────────────────
   TOAST NOTIFICATION
   ─────────────────────────────────────────────────────────── */
function showToast(title, message, icon = 'fa-mug-hot') {
  const container = document.getElementById('toastContainer');
  const id = 'toast_' + Date.now();
  const html = `
    <div id="${id}" class="toast brew-toast show" role="alert" aria-live="assertive">
      <div class="toast-header">
        <i class="fa-solid ${icon} me-2"></i>
        <strong class="me-auto">${title}</strong>
        <button type="button" class="btn-close btn-close-white" onclick="document.getElementById('${id}').remove()"></button>
      </div>
      <div class="toast-body">${message}</div>
    </div>`;
  container.insertAdjacentHTML('beforeend', html);
  setTimeout(() => { const el = document.getElementById(id); if (el) el.remove(); }, 4000);
}

/* ────────────────────────────────────────────────────────────
   MENU RENDERING
   ─────────────────────────────────────────────────────────── */
function renderMenuGrid(items) {
  const grid = document.getElementById('menuGrid');
  grid.innerHTML = '';
  items.forEach((item, idx) => {
    const stars = '★'.repeat(Math.floor(item.rating)) + (item.rating % 1 >= 0.5 ? '½' : '');
    const card = document.createElement('div');
    card.className = 'menu-card';
    card.setAttribute('data-category', item.category);
    card.setAttribute('data-id', item.id);
    card.setAttribute('data-aos', 'fade-up');
    card.setAttribute('data-aos-delay', Math.min(idx * 40, 300));
    card.innerHTML = `
      <div class="menu-card-img">
        <img src="${item.img}" alt="${item.name}" loading="lazy" />
        ${item.badge ? `<span class="menu-card-badge">${item.badge}</span>` : ''}
        <button class="wishlist-btn ${state.wishlist.has(item.id) ? 'active' : ''}"
          onclick="toggleWishlist(${item.id})" aria-label="Add to wishlist">
          <i class="fa-${state.wishlist.has(item.id) ? 'solid' : 'regular'} fa-heart"></i>
        </button>
      </div>
      <div class="menu-card-body">
        <h5>${item.name}</h5>
        <p>${item.desc}</p>
        <div class="menu-card-footer">
          <span class="menu-price">$${item.price.toFixed(2)}</span>
          <div class="menu-rating">
            <span style="color:#f5c518">${stars}</span>
            <span>(${item.reviews})</span>
          </div>
        </div>
        <button class="btn-gold ripple add-cart-btn" onclick="addToCart('${item.name}', ${item.price}, '${item.img}', ${item.id})">
          <i class="fa-solid fa-bag-shopping me-2"></i>Add to Cart
        </button>
      </div>`;
    grid.appendChild(card);
  });

  document.getElementById('noResults').classList.toggle('d-none', items.length > 0);
}

renderMenuGrid(menuData);

/* ────────────────────────────────────────────────────────────
   MENU FILTER
   ─────────────────────────────────────────────────────────── */
document.querySelectorAll('.filter-btn').forEach(btn => {
  btn.addEventListener('click', function () {
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    this.classList.add('active');
    filterMenu();
  });
});

function filterMenu() {
  const activeFilter = document.querySelector('.filter-btn.active')?.getAttribute('data-filter') || 'all';
  const searchQ = document.getElementById('menuSearchInput')?.value.toLowerCase() || '';
  const filtered = menuData.filter(item => {
    const catMatch = activeFilter === 'all' || item.category === activeFilter;
    const searchMatch = !searchQ || item.name.toLowerCase().includes(searchQ) || item.desc.toLowerCase().includes(searchQ);
    return catMatch && searchMatch;
  });
  renderMenuGrid(filtered);
}

/* ────────────────────────────────────────────────────────────
   MENU SEARCH (inline in menu section)
   ─────────────────────────────────────────────────────────── */
document.getElementById('menuSearchInput')?.addEventListener('input', filterMenu);

/* ────────────────────────────────────────────────────────────
   SEARCH OVERLAY
   ─────────────────────────────────────────────────────────── */
const searchOverlay = document.getElementById('searchOverlay');
document.getElementById('searchToggle').addEventListener('click', () => { searchOverlay.classList.add('open'); document.getElementById('searchInput').focus(); });
document.getElementById('searchClose').addEventListener('click', () => searchOverlay.classList.remove('open'));
document.addEventListener('keydown', e => { if (e.key === 'Escape') searchOverlay.classList.remove('open'); });

document.getElementById('searchInput').addEventListener('input', function () {
  const q = this.value.toLowerCase().trim();
  const resultsDiv = document.getElementById('searchResults');
  if (!q) { resultsDiv.innerHTML = ''; return; }
  const results = menuData.filter(i => i.name.toLowerCase().includes(q) || i.desc.toLowerCase().includes(q));
  if (!results.length) { resultsDiv.innerHTML = '<p style="color:var(--text-muted);text-align:center;width:100%">No results found.</p>'; return; }
  resultsDiv.innerHTML = results.map(i => `
    <div class="search-result-card" onclick="addToCart('${i.name}',${i.price},'${i.img}',${i.id});searchOverlay.classList.remove('open')">
      <img src="${i.img}" alt="${i.name}" loading="lazy" />
      <h6>${i.name}</h6>
      <span>$${i.price.toFixed(2)}</span>
    </div>`).join('');
});

/* ────────────────────────────────────────────────────────────
   CART
   ─────────────────────────────────────────────────────────── */
const cartSidebar = document.getElementById('cartSidebar');
const cartOverlay = document.getElementById('cartOverlay');

document.getElementById('cartToggle').addEventListener('click', openCart);
document.getElementById('cartClose').addEventListener('click', closeCart);
cartOverlay.addEventListener('click', closeCart);

function openCart() {
  cartSidebar.classList.add('open');
  cartOverlay.classList.add('open');
  renderCart();
}
function closeCart() {
  cartSidebar.classList.remove('open');
  cartOverlay.classList.remove('open');
}

function addToCart(name, price, img = 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=120&q=60', id = 0) {
  const existing = state.cart.find(i => i.id === id || i.name === name);
  if (existing) existing.qty++;
  else state.cart.push({ id, name, price, img, qty: 1 });
  updateCartBadge();
  showToast('Added to Cart', `<strong>${name}</strong> has been added to your order.`, 'fa-bag-shopping');
  renderCart();
}

function removeFromCart(idx) {
  state.cart.splice(idx, 1);
  updateCartBadge();
  renderCart();
}

function changeQty(idx, delta) {
  state.cart[idx].qty += delta;
  if (state.cart[idx].qty <= 0) removeFromCart(idx);
  else { updateCartBadge(); renderCart(); }
}

function updateCartBadge() {
  const total = state.cart.reduce((s, i) => s + i.qty, 0);
  document.getElementById('cartCount').textContent = total;
}

function renderCart() {
  const container = document.getElementById('cartItems');
  if (!state.cart.length) {
    container.innerHTML = '<p style="color:var(--text-muted);text-align:center;padding:24px 0">Your cart is empty.<br/>Explore our menu!</p>';
    document.getElementById('cartTotal').textContent = '$0.00';
    return;
  }
  container.innerHTML = state.cart.map((item, idx) => `
    <div class="cart-item">
      <img src="${item.img}" alt="${item.name}" loading="lazy" />
      <div class="cart-item-info">
        <h6>${item.name}</h6>
        <span>$${item.price.toFixed(2)}</span>
        <div class="cart-item-qty">
          <button class="qty-btn" onclick="changeQty(${idx},-1)">−</button>
          <span style="color:var(--cream);font-size:.85rem">${item.qty}</span>
          <button class="qty-btn" onclick="changeQty(${idx},1)">+</button>
        </div>
      </div>
      <button class="cart-item-remove" onclick="removeFromCart(${idx})" aria-label="Remove item">
        <i class="fa-solid fa-xmark"></i>
      </button>
    </div>`).join('');
  const total = state.cart.reduce((s, i) => s + i.price * i.qty, 0);
  document.getElementById('cartTotal').textContent = '$' + total.toFixed(2);
}

function checkoutCart() {
  if (!state.cart.length) { showToast('Cart Empty', 'Add something delicious first!', 'fa-mug-hot'); return; }
  state.cart = [];
  updateCartBadge();
  renderCart();
  closeCart();
  showToast('Order Placed! 🎉', 'Thank you! Your order is being prepared.', 'fa-circle-check');
}

/* ────────────────────────────────────────────────────────────
   WISHLIST
   ─────────────────────────────────────────────────────────── */
const wishlistSidebar = document.getElementById('wishlistSidebar');
document.getElementById('wishlistToggle').addEventListener('click', () => { wishlistSidebar.classList.add('open'); cartOverlay.classList.add('open'); renderWishlist(); });
document.getElementById('wishlistClose').addEventListener('click', () => { wishlistSidebar.classList.remove('open'); cartOverlay.classList.remove('open'); });

function toggleWishlist(id) {
  const item = menuData.find(i => i.id === id);
  if (!item) return;
  if (state.wishlist.has(id)) {
    state.wishlist.delete(id);
    showToast('Removed', `${item.name} removed from your wishlist.`, 'fa-heart-crack');
  } else {
    state.wishlist.add(id);
    showToast('Wishlist', `${item.name} added to your wishlist!`, 'fa-heart');
  }
  document.getElementById('wishlistCount').textContent = state.wishlist.size;
  // Update button in grid
  const btns = document.querySelectorAll(`[data-id="${id}"] .wishlist-btn`);
  btns.forEach(btn => {
    btn.classList.toggle('active', state.wishlist.has(id));
    btn.querySelector('i').className = state.wishlist.has(id) ? 'fa-solid fa-heart' : 'fa-regular fa-heart';
  });
}

function renderWishlist() {
  const container = document.getElementById('wishlistItems');
  const items = menuData.filter(i => state.wishlist.has(i.id));
  if (!items.length) {
    container.innerHTML = '<p style="color:var(--text-muted);text-align:center;padding:24px 0">Your wishlist is empty.</p>';
    return;
  }
  container.innerHTML = items.map(item => `
    <div class="cart-item">
      <img src="${item.img}" alt="${item.name}" loading="lazy" />
      <div class="cart-item-info">
        <h6>${item.name}</h6>
        <span>$${item.price.toFixed(2)}</span>
      </div>
      <button class="qty-btn" style="margin-left:auto" onclick="addToCart('${item.name}',${item.price},'${item.img}',${item.id})" aria-label="Add to cart">
        <i class="fa-solid fa-bag-shopping"></i>
      </button>
    </div>`).join('');
}

/* ────────────────────────────────────────────────────────────
   RESERVATION FORM
   ─────────────────────────────────────────────────────────── */
// Set min date to today
(function setMinDate() {
  const dateInput = document.getElementById('resDate');
  if (!dateInput) return;
  const today = new Date().toISOString().split('T')[0];
  dateInput.min = today;
})();

function submitReservation() {
  const fields = ['resName', 'resEmail', 'resPhone', 'resGuests', 'resDate', 'resTime'];
  const values = {};
  let valid = true;

  fields.forEach(id => {
    const el = document.getElementById(id);
    if (!el) return;
    el.style.borderColor = '';
    if (!el.value.trim()) {
      el.style.borderColor = '#e74c3c';
      valid = false;
    } else {
      values[id] = el.value.trim();
    }
  });

  if (!valid) { showToast('Incomplete Form', 'Please fill in all required fields.', 'fa-triangle-exclamation'); return; }

  // Email validation
  const emailRx = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRx.test(values.resEmail)) {
    document.getElementById('resEmail').style.borderColor = '#e74c3c';
    showToast('Invalid Email', 'Please enter a valid email address.', 'fa-triangle-exclamation');
    return;
  }

  // Show success message
  const form = document.getElementById('reservationForm');
  form.innerHTML = `
    <div class="text-center py-4">
      <i class="fa-solid fa-circle-check" style="font-size:4rem;color:var(--gold);margin-bottom:20px;display:block"></i>
      <h4 style="color:var(--cream);font-family:'Playfair Display',serif;margin-bottom:12px">Reservation Confirmed!</h4>
      <p style="color:var(--text-muted)">Thank you, <strong style="color:var(--gold)">${values.resName}</strong>! 
      We've reserved your table for <strong style="color:var(--gold)">${values.resGuests}</strong> on 
      <strong style="color:var(--gold)">${values.resDate}</strong> at 
      <strong style="color:var(--gold)">${values.resTime}</strong>.</p>
      <p style="color:var(--text-muted);font-size:.9rem">A confirmation will be sent to ${values.resEmail}.</p>
      <button class="btn-gold ripple mt-3" onclick="resetReservation()">
        <i class="fa-solid fa-rotate-left me-2"></i>Make Another Reservation
      </button>
    </div>`;
  showToast('Reserved! 🎉', `Table confirmed for ${values.resName}. See you soon!`, 'fa-calendar-check');
}

function resetReservation() {
  document.getElementById('reservationForm').innerHTML = `
    <div class="row g-3">
      <div class="col-sm-6">
        <label class="form-label">Full Name *</label>
        <input type="text" class="form-control brew-input" id="resName" placeholder="Jane Smith" required />
      </div>
      <div class="col-sm-6">
        <label class="form-label">Email Address *</label>
        <input type="email" class="form-control brew-input" id="resEmail" placeholder="jane@example.com" required />
      </div>
      <div class="col-sm-6">
        <label class="form-label">Phone Number *</label>
        <input type="tel" class="form-control brew-input" id="resPhone" placeholder="+1 555 000 0000" required />
      </div>
      <div class="col-sm-6">
        <label class="form-label">Number of Guests *</label>
        <select class="form-control brew-input" id="resGuests" required>
          <option value="">Select guests</option>
          <option>1 Guest</option><option>2 Guests</option><option>3 Guests</option>
          <option>4 Guests</option><option>5 Guests</option><option>6+ Guests (call us)</option>
        </select>
      </div>
      <div class="col-sm-6">
        <label class="form-label">Date *</label>
        <input type="date" class="form-control brew-input" id="resDate" required />
      </div>
      <div class="col-sm-6">
        <label class="form-label">Time *</label>
        <select class="form-control brew-input" id="resTime" required>
          <option value="">Select time</option>
          <option>8:00 AM</option><option>9:00 AM</option><option>10:00 AM</option>
          <option>11:00 AM</option><option>12:00 PM</option><option>1:00 PM</option>
          <option>2:00 PM</option><option>3:00 PM</option><option>4:00 PM</option>
          <option>5:00 PM</option><option>6:00 PM</option><option>7:00 PM</option>
          <option>8:00 PM</option>
        </select>
      </div>
      <div class="col-12">
        <label class="form-label">Special Requests</label>
        <textarea class="form-control brew-input" id="resRequest" rows="3" placeholder="Dietary requirements, occasion details, seating preferences..."></textarea>
      </div>
      <div class="col-12 text-center mt-2">
        <button class="btn-gold ripple px-5" onclick="submitReservation()">
          <i class="fa-regular fa-calendar-check me-2"></i>Reserve My Table
        </button>
      </div>
    </div>`;
  const dateInput = document.getElementById('resDate');
  if (dateInput) dateInput.min = new Date().toISOString().split('T')[0];
}

/* ────────────────────────────────────────────────────────────
   NEWSLETTER
   ─────────────────────────────────────────────────────────── */
function subscribeNewsletter() {
  const input = document.getElementById('newsletterEmail');
  if (!input) return;
  const email = input.value.trim();
  const rx = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!email || !rx.test(email)) {
    showToast('Invalid Email', 'Please enter a valid email address.', 'fa-triangle-exclamation');
    return;
  }
  input.value = '';
  showToast('Subscribed! ☕', 'You\'re on the list. Expect something special soon.', 'fa-envelope-open-text');
}

/* ────────────────────────────────────────────────────────────
   SMOOTH SCROLL for nav links
   ─────────────────────────────────────────────────────────── */
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', function (e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    const offset = document.getElementById('mainNavbar').offsetHeight;
    window.scrollTo({ top: target.offsetTop - offset, behavior: 'smooth' });
    // Close mobile nav
    const collapse = document.getElementById('navMenu');
    if (collapse.classList.contains('show')) {
      bootstrap.Collapse.getInstance(collapse)?.hide();
    }
  });
});

/* ────────────────────────────────────────────────────────────
   ACTIVE NAV LINK on scroll (IntersectionObserver)
   ─────────────────────────────────────────────────────────── */
(function initActiveNav() {
  const sections = document.querySelectorAll('section[id], footer[id]');
  const navLinks = document.querySelectorAll('.navbar-nav .nav-link');
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navLinks.forEach(l => l.classList.remove('active'));
        const active = document.querySelector(`.navbar-nav a[href="#${entry.target.id}"]`);
        if (active) active.classList.add('active');
      }
    });
  }, { rootMargin: '-40% 0px -55% 0px' });
  sections.forEach(s => observer.observe(s));
})();

/* ────────────────────────────────────────────────────────────
   GALLERY LIGHTBOX (simple)
   ─────────────────────────────────────────────────────────── */
(function initGalleryLightbox() {
  const items = document.querySelectorAll('.gallery-item');
  items.forEach(item => {
    item.addEventListener('click', function () {
      const img = this.querySelector('img');
      const caption = this.querySelector('.gallery-caption')?.textContent || '';
      const overlay = document.createElement('div');
      overlay.style.cssText = `
        position:fixed;inset:0;background:rgba(0,0,0,.95);
        z-index:9999;display:flex;flex-direction:column;
        align-items:center;justify-content:center;padding:24px;cursor:zoom-out`;
      const fullImg = document.createElement('img');
      fullImg.src = img.src.replace(/w=\d+/, 'w=1200');
      fullImg.alt = img.alt;
      fullImg.style.cssText = 'max-width:90%;max-height:80vh;border-radius:12px;object-fit:contain;box-shadow:0 20px 80px rgba(0,0,0,.8)';
      const cap = document.createElement('p');
      cap.textContent = caption;
      cap.style.cssText = 'color:rgba(245,237,215,.7);margin-top:16px;font-size:1rem;letter-spacing:.06em';
      const closeBtn = document.createElement('button');
      closeBtn.innerHTML = '&times;';
      closeBtn.style.cssText = 'position:absolute;top:20px;right:28px;background:none;border:none;color:#fff;font-size:3rem;cursor:pointer;line-height:1;opacity:.6';
      closeBtn.addEventListener('click', () => overlay.remove());
      overlay.appendChild(closeBtn);
      overlay.appendChild(fullImg);
      overlay.appendChild(cap);
      overlay.addEventListener('click', e => { if (e.target === overlay) overlay.remove(); });
      document.body.appendChild(overlay);
      document.addEventListener('keydown', function esc(ev) { if (ev.key === 'Escape') { overlay.remove(); document.removeEventListener('keydown', esc); } });
    });
  });
})();

/* ────────────────────────────────────────────────────────────
   AOS (initialised after loader completes above)
   ─────────────────────────────────────────────────────────── */
// Note: AOS.init() is called inside the loading screen callback above.
// If the page loads very fast (dev server), fall back:
window.addEventListener('load', () => {
  if (typeof AOS !== 'undefined' && !document.querySelector('[data-aos-id]')) {
    AOS.init({ duration: 700, easing: 'ease-out-cubic', once: true, offset: 60 });
  }
});

/* ────────────────────────────────────────────────────────────
   EXPOSE GLOBALS needed by inline onclick attributes
   ─────────────────────────────────────────────────────────── */
window.addToCart = addToCart;
window.removeFromCart = removeFromCart;
window.changeQty = changeQty;
window.checkoutCart = checkoutCart;
window.toggleWishlist = toggleWishlist;
window.submitReservation = submitReservation;
window.resetReservation = resetReservation;
window.subscribeNewsletter = subscribeNewsletter;
