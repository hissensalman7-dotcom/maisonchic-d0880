// Product data
const products = [
  {
    id: 1,
    name: "Vase Céramique Coloré",
    price: 45,
    image: "https://images.unsplash.com/photo-1781157080761-1e1ee0a17825?w=600&q=80",
    category: "Vases",
    description: "Magnifique vase en céramique aux couleurs vives pour sublimer votre intérieur. Parfait pour fleurs fraîches ou séchées."
  },
  {
    id: 2,
    name: "Coussin Décoratif Vibrant",
    price: 29,
    image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=600&q=80",
    category: "Textiles",
    description: "Coussin doux aux motifs dynamiques qui apporte énergie et couleur à votre canapé ou lit."
  },
  {
    id: 3,
    name: "Lampe d'Ambiance LED",
    price: 59,
    image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=600&q=80",
    category: "Éclairage",
    description: "Lampe design avec éclairage LED chaleureux pour créer une ambiance cosy et moderne."
  },
  {
    id: 4,
    name: "Tableau Abstrait Moderne",
    price: 79,
    image: "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=600&q=80",
    category: "Art Mural",
    description: "Œuvre d'art abstraite aux couleurs éclatantes pour transformer vos murs en galerie personnelle."
  },
  {
    id: 5,
    name: "Plante Artificielle Premium",
    price: 35,
    image: "https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=600&q=80",
    category: "Plantes",
    description: "Plante artificielle réaliste et sans entretien pour apporter de la vie à n'importe quelle pièce."
  },
  {
    id: 6,
    name: "Tapis Moderne Géométrique",
    price: 89,
    image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=600&q=80",
    category: "Textiles",
    description: "Tapis confortable aux motifs géométriques vifs pour animer votre sol avec style."
  },
  {
    id: 7,
    name: "Miroir Mural Design",
    price: 65,
    image: "https://images.unsplash.com/photo-1618220179428-22790b461013?w=600&q=80",
    category: "Miroirs",
    description: "Miroir élégant au cadre coloré qui agrandit visuellement l'espace et ajoute de la lumière."
  },
  {
    id: 8,
    name: "Set Bougies Parfumées",
    price: 19,
    image: "https://images.unsplash.com/photo-1603006905003-be475563bc59?w=600&q=80",
    category: "Ambiance",
    description: "Ensemble de bougies parfumées aux senteurs florales pour une atmosphère apaisante."
  }
];

// Cart management
let cart = JSON.parse(localStorage.getItem('maisonchic_cart')) || [];

function saveCart() {
  localStorage.setItem('maisonchic_cart', JSON.stringify(cart));
  updateCartCount();
}

function updateCartCount() {
  const count = cart.reduce((sum, item) => sum + item.quantity, 0);
  const badges = document.querySelectorAll('.cart-count');
  badges.forEach(b => b.textContent = count);
}

function addToCart(productId, quantity = 1) {
  const product = products.find(p => p.id === productId);
  if (!product) return;

  const existing = cart.find(item => item.id === productId);
  if (existing) {
    existing.quantity += quantity;
  } else {
    cart.push({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      quantity: quantity
    });
  }
  saveCart();
  showNotification(`${product.name} ajouté au panier !`);
}

function removeFromCart(productId) {
  cart = cart.filter(item => item.id !== productId);
  saveCart();
  renderCart();
}

function updateQuantity(productId, change) {
  const item = cart.find(i => i.id === productId);
  if (item) {
    item.quantity += change;
    if (item.quantity <= 0) {
      removeFromCart(productId);
    } else {
      saveCart();
      renderCart();
    }
  }
}

function getCartTotal() {
  return cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
}

function renderCart() {
  const container = document.getElementById('cart-items');
  const totalEl = document.getElementById('cart-total');
  if (!container) return;

  if (cart.length === 0) {
    container.innerHTML = '<p style="text-align:center; color:#888; padding:40px 0;">Votre panier est vide</p>';
    if (totalEl) totalEl.textContent = '0 €';
    return;
  }

  container.innerHTML = cart.map(item => `
    <div class="cart-item">
      <img src="${item.image}" alt="${item.name}">
      <div class="cart-item-info">
        <h4>${item.name}</h4>
        <p>${item.price} € × ${item.quantity}</p>
        <div style="display:flex; align-items:center; gap:8px; margin-top:5px;">
          <button onclick="updateQuantity(${item.id}, -1)" style="width:25px;height:25px;border:1px solid #ddd;background:#fff;border-radius:4px;cursor:pointer;">-</button>
          <span>${item.quantity}</span>
          <button onclick="updateQuantity(${item.id}, 1)" style="width:25px;height:25px;border:1px solid #ddd;background:#fff;border-radius:4px;cursor:pointer;">+</button>
          <span class="remove-item" onclick="removeFromCart(${item.id})" style="margin-left:auto;">Supprimer</span>
        </div>
      </div>
    </div>
  `).join('');

  if (totalEl) totalEl.textContent = getCartTotal().toFixed(2) + ' €';
}

function toggleCart() {
  const sidebar = document.getElementById('cart-sidebar');
  const overlay = document.getElementById('overlay');
  sidebar.classList.toggle('open');
  overlay.classList.toggle('active');
  if (sidebar.classList.contains('open')) renderCart();
}

function showNotification(message) {
  const notif = document.createElement('div');
  notif.style.cssText = `
    position: fixed; bottom: 20px; left: 50%; transform: translateX(-50%);
    background: var(--success); color: white; padding: 14px 24px;
    border-radius: 8px; z-index: 3000; font-weight: 500;
    box-shadow: 0 4px 15px rgba(0,0,0,0.2);
  `;
  notif.textContent = message;
  document.body.appendChild(notif);
  setTimeout(() => notif.remove(), 2500);
}

// Render products on page
function renderProducts(containerId, filter = null) {
  const container = document.getElementById(containerId);
  if (!container) return;

  let list = products;
  if (filter) {
    list = products.filter(p => p.category === filter);
  }

  container.innerHTML = list.map(p => `
    <div class="product-card">
      <a href="produit.html?id=${p.id}">
        <img src="${p.image}" alt="${p.name}">
      </a>
      <div class="product-info">
        <h3>${p.name}</h3>
        <div class="price">${p.price} €</div>
        <button class="add-to-cart" onclick="addToCart(${p.id})">Ajouter au panier</button>
      </div>
    </div>
  `).join('');
}

// Init
document.addEventListener('DOMContentLoaded', () => {
  updateCartCount();

  // Mobile menu
  const toggle = document.getElementById('menu-toggle');
  const nav = document.querySelector('.nav-links');
  if (toggle) {
    toggle.addEventListener('click', () => nav.classList.toggle('active'));
  }
});

// Make functions global
window.addToCart = addToCart;
window.removeFromCart = removeFromCart;
window.updateQuantity = updateQuantity;
window.toggleCart = toggleCart;
window.renderProducts = renderProducts;
window.products = products;