// ===== Datos de productos (simulados) =====
const products = [
  {
    id: 1,
    title: "Samsung Galaxy A54 128GB Negro",
    price: 389999,
    category: "tecnologia",
    emoji: "📱",
    rating: 4.7,
    reviews: 2341,
    shipping: true,
    badge: "Más vendido"
  },
  {
    id: 2,
    title: "Auriculares Bluetooth Sony WH-1000XM5",
    price: 299999,
    category: "tecnologia",
    emoji: "🎧",
    rating: 4.9,
    reviews: 1876,
    shipping: true,
    badge: "Oferta"
  },
  {
    id: 3,
    title: "Notebook Lenovo IdeaPad 15.6\" Ryzen 5",
    price: 749999,
    category: "tecnologia",
    emoji: "💻",
    rating: 4.5,
    reviews: 892,
    shipping: true,
    badge: null
  },
  {
    id: 4,
    title: "Smart TV 55\" 4K UHD Samsung",
    price: 599999,
    category: "tecnologia",
    emoji: "📺",
    rating: 4.6,
    reviews: 3201,
    shipping: true,
    badge: "Envío gratis"
  },
  {
    id: 5,
    title: "Sillón Reclinable Cuero Sintético",
    price: 189999,
    category: "hogar",
    emoji: "🛋️",
    rating: 4.3,
    reviews: 567,
    shipping: false,
    badge: null
  },
  {
    id: 6,
    title: "Juego de Sábanas Queen Algodón 200 hilos",
    price: 45999,
    category: "hogar",
    emoji: "🛏️",
    rating: 4.4,
    reviews: 1120,
    shipping: true,
    badge: null
  },
  {
    id: 7,
    title: "Cafetera Express Nespresso Inissia",
    price: 89999,
    category: "hogar",
    emoji: "☕",
    rating: 4.8,
    reviews: 4450,
    shipping: true,
    badge: "Más vendido"
  },
  {
    id: 8,
    title: "Zapatillas Nike Air Max 270",
    price: 159999,
    category: "moda",
    emoji: "👟",
    rating: 4.7,
    reviews: 2890,
    shipping: true,
    badge: "Oferta"
  },
  {
    id: 9,
    title: "Campera de Jean Clasica Unisex",
    price: 67999,
    category: "moda",
    emoji: "🧥",
    rating: 4.2,
    reviews: 734,
    shipping: true,
    badge: null
  },
  {
    id: 10,
    title: "Reloj Smartwatch Amazfit GTS 4",
    price: 119999,
    category: "moda",
    emoji: "⌚",
    rating: 4.6,
    reviews: 1567,
    shipping: true,
    badge: null
  },
  {
    id: 11,
    title: "Bicicleta Mountain Bike Rodado 29",
    price: 349999,
    category: "deportes",
    emoji: "🚴",
    rating: 4.5,
    reviews: 412,
    shipping: false,
    badge: null
  },
  {
    id: 12,
    title: "Pelota de Fútbol Adidas Al Rihla",
    price: 34999,
    category: "deportes",
    emoji: "⚽",
    rating: 4.8,
    reviews: 2103,
    shipping: true,
    badge: "Oferta"
  },
  {
    id: 13,
    title: "Mancuernas Ajustables 20kg par",
    price: 79999,
    category: "deportes",
    emoji: "🏋️",
    rating: 4.4,
    reviews: 890,
    shipping: true,
    badge: null
  },
  {
    id: 14,
    title: "Auto usado Toyota Corolla 2019",
    price: 12500000,
    category: "vehiculos",
    emoji: "🚗",
    rating: 4.9,
    reviews: 45,
    shipping: false,
    badge: "Oportunidad"
  },
  {
    id: 15,
    title: "Moto Honda Wave 110 2023",
    price: 1890000,
    category: "vehiculos",
    emoji: "🏍️",
    rating: 4.7,
    reviews: 128,
    shipping: false,
    badge: null
  },
  {
    id: 16,
    title: "Tablet Samsung Galaxy Tab A9 64GB",
    price: 219999,
    category: "tecnologia",
    emoji: "📲",
    rating: 4.5,
    reviews: 976,
    shipping: true,
    badge: null
  }
];

// ===== Estado =====
let cart = [];
let currentCategory = "all";
let searchQuery = "";

// ===== Elementos del DOM =====
const productsGrid = document.getElementById("productsGrid");
const searchInput = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchBtn");
const cartBtn = document.getElementById("cartBtn");
const cartSidebar = document.getElementById("cartSidebar");
const closeCart = document.getElementById("closeCart");
const overlay = document.getElementById("overlay");
const cartItems = document.getElementById("cartItems");
const cartCount = document.getElementById("cartCount");
const cartTotal = document.getElementById("cartTotal");
const productCount = document.getElementById("productCount");
const sectionTitle = document.getElementById("sectionTitle");
const checkoutBtn = document.getElementById("checkoutBtn");
const categoryLinks = document.querySelectorAll(".nav-list a");

// ===== Funciones =====
function formatPrice(price) {
  return "$" + price.toLocaleString("es-AR");
}

function getFilteredProducts() {
  return products.filter((p) => {
    const matchCategory = currentCategory === "all" || p.category === currentCategory;
    const matchSearch =
      searchQuery === "" ||
      p.title.toLowerCase().includes(searchQuery.toLowerCase());
    return matchCategory && matchSearch;
  });
}

function renderProducts() {
  const filtered = getFilteredProducts();
  productCount.textContent = `${filtered.length} resultado${filtered.length !== 1 ? "s" : ""}`;

  if (filtered.length === 0) {
    productsGrid.innerHTML = `
      <div style="grid-column: 1 / -1; text-align: center; padding: 60px 20px; color: #666;">
        <p style="font-size: 1.2rem; margin-bottom: 8px;">No se encontraron productos</p>
        <p>Probá con otra búsqueda o categoría</p>
      </div>
    `;
    return;
  }

  productsGrid.innerHTML = filtered
    .map(
      (p) => `
    <article class="product-card" data-id="${p.id}">
      <div class="product-image">
        ${p.emoji}
        ${p.badge ? `<span class="product-badge">${p.badge}</span>` : ""}
      </div>
      <div class="product-info">
        <h3 class="product-title">${p.title}</h3>
        <div class="product-price">${formatPrice(p.price)}</div>
        ${p.shipping ? `<div class="product-shipping">Envío gratis</div>` : `<div class="product-shipping" style="color:#666">Envío a coordinar</div>`}
        <div class="product-rating">
          <i class="fas fa-star"></i>
          <span>${p.rating}</span>
          <span>(${p.reviews.toLocaleString("es-AR")})</span>
        </div>
        <button class="btn-add" onclick="addToCart(${p.id})">Agregar al carrito</button>
      </div>
    </article>
  `
    )
    .join("");
}

function addToCart(id) {
  const product = products.find((p) => p.id === id);
  if (!product) return;

  const existing = cart.find((item) => item.id === id);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ ...product, qty: 1 });
  }

  updateCartUI();
  // Pequeña animación de feedback
  cartBtn.style.transform = "scale(1.2)";
  setTimeout(() => (cartBtn.style.transform = "scale(1)"), 200);
}

function removeFromCart(id) {
  cart = cart.filter((item) => item.id !== id);
  updateCartUI();
}

function updateCartUI() {
  const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
  cartCount.textContent = totalItems;

  if (cart.length === 0) {
    cartItems.innerHTML = `<p class="empty-cart">Tu carrito está vacío</p>`;
    cartTotal.textContent = "$0";
    return;
  }

  cartItems.innerHTML = cart
    .map(
      (item) => `
    <div class="cart-item">
      <div class="cart-item-emoji">${item.emoji}</div>
      <div class="cart-item-info">
        <div class="cart-item-title">${item.title}</div>
        <div class="cart-item-price">${formatPrice(item.price)} × ${item.qty}</div>
      </div>
      <button class="cart-item-remove" onclick="removeFromCart(${item.id})" title="Eliminar">
        <i class="fas fa-trash"></i>
      </button>
    </div>
  `
    )
    .join("");

  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  cartTotal.textContent = formatPrice(total);
}

function openCart() {
  cartSidebar.classList.add("open");
  overlay.classList.add("show");
}

function closeCartSidebar() {
  cartSidebar.classList.remove("open");
  overlay.classList.remove("show");
}

// ===== Event Listeners =====
searchBtn.addEventListener("click", () => {
  searchQuery = searchInput.value.trim();
  renderProducts();
});

searchInput.addEventListener("keyup", (e) => {
  if (e.key === "Enter") {
    searchQuery = searchInput.value.trim();
    renderProducts();
  }
});

// Búsqueda en tiempo real (opcional)
searchInput.addEventListener("input", () => {
  searchQuery = searchInput.value.trim();
  renderProducts();
});

cartBtn.addEventListener("click", (e) => {
  e.preventDefault();
  openCart();
});

closeCart.addEventListener("click", closeCartSidebar);
overlay.addEventListener("click", closeCartSidebar);

categoryLinks.forEach((link) => {
  link.addEventListener("click", (e) => {
    e.preventDefault();
    categoryLinks.forEach((l) => l.classList.remove("active"));
    link.classList.add("active");
    currentCategory = link.dataset.category;
    sectionTitle.textContent =
      currentCategory === "all"
        ? "Productos destacados"
        : link.textContent;
    renderProducts();
  });
});

checkoutBtn.addEventListener("click", () => {
  if (cart.length === 0) {
    alert("Tu carrito está vacío");
    return;
  }
  alert("¡Gracias por tu compra! (Esto es solo una demo para practicar Git 😊)");
  cart = [];
  updateCartUI();
  closeCartSidebar();
});

// ===== Inicialización =====
renderProducts();
updateCartUI();
