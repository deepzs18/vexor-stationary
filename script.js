const products = [
  { id: 1, name: "Classic Ball Pens", category: "Writing", price: 40, emoji: "🖊️", color: "#e6eee6", tag: "Bestseller" },
  { id: 2, name: "Soft Cover Notebook", category: "Notebooks", price: 120, emoji: "📓", color: "#f5e6d9", tag: "Popular" },
  { id: 3, name: "Pastel Highlighters", category: "Writing", price: 95, emoji: "🖍️", color: "#f4e8ec", tag: "New" },
  { id: 4, name: "Artist Colour Set", category: "Art", price: 180, emoji: "🎨", color: "#eee9d9", tag: "Creative pick" },
  { id: 5, name: "HB Pencil Pack", category: "Writing", price: 35, emoji: "✏️", color: "#e9e9f2", tag: "Everyday" },
  { id: 6, name: "Sticky Notes Set", category: "Desk", price: 75, emoji: "🗒️", color: "#f6efd5", tag: "Handy" },
  { id: 7, name: "Geometry Box", category: "Desk", price: 150, emoji: "📐", color: "#e3edf1", tag: "Student pick" },
  { id: 8, name: "Sketchbook", category: "Notebooks", price: 160, emoji: "📔", color: "#f0e8df", tag: "Make something" }
];

let selectedCategory = "All";
let cart = JSON.parse(localStorage.getItem("vexorCart") || "[]");

const productGrid = document.getElementById("product-grid");
const searchInput = document.getElementById("search-input");
const cartDrawer = document.getElementById("cart-drawer");
const overlay = document.getElementById("cart-overlay");
const cartItems = document.getElementById("cart-items");
const cartEmpty = document.getElementById("cart-empty");
const cartCount = document.getElementById("cart-count");
const cartSubtotal = document.getElementById("cart-subtotal");
const toast = document.getElementById("toast");

function formatPrice(amount) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency", currency: "INR", maximumFractionDigits: 0
  }).format(amount);
}

function renderProducts() {
  const searchTerm = searchInput.value.trim().toLowerCase();
  const filteredProducts = products.filter(product => {
    const matchesCategory = selectedCategory === "All" || product.category === selectedCategory;
    const matchesSearch = product.name.toLowerCase().includes(searchTerm) ||
      product.category.toLowerCase().includes(searchTerm);
    return matchesCategory && matchesSearch;
  });

  productGrid.innerHTML = filteredProducts.map(product => `
    <article class="product-card">
      <div class="product-visual" style="background:${product.color}">
        <small>${product.tag}</small><span aria-hidden="true">${product.emoji}</span>
      </div>
      <div class="product-info">
        <span class="product-category">${product.category}</span>
        <h3>${product.name}</h3>
        <div class="product-bottom">
          <span class="product-price">${formatPrice(product.price)}</span>
          <button class="add-button" data-add="${product.id}" aria-label="Add ${product.name} to cart">+</button>
        </div>
      </div>
    </article>
  `).join("");

  document.getElementById("empty-state").hidden = filteredProducts.length !== 0;
}

function saveCart() {
  localStorage.setItem("vexorCart", JSON.stringify(cart));
  renderCart();
}

function addToCart(productId) {
  const existingItem = cart.find(item => item.id === productId);
  if (existingItem) existingItem.quantity += 1;
  else cart.push({ id: productId, quantity: 1 });
  saveCart();
  showToast("Added to your cart");
}

function changeQuantity(productId, amount) {
  const item = cart.find(cartItem => cartItem.id === productId);
  if (!item) return;
  item.quantity += amount;
  if (item.quantity <= 0) cart = cart.filter(cartItem => cartItem.id !== productId);
  saveCart();
}

function removeFromCart(productId) {
  cart = cart.filter(item => item.id !== productId);
  saveCart();
}

function renderCart() {
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = cart.reduce((sum, item) => {
    const product = products.find(productItem => productItem.id === item.id);
    return sum + (product ? product.price * item.quantity : 0);
  }, 0);

  cartCount.textContent = totalItems;
  cartSubtotal.textContent = formatPrice(totalPrice);
  cartEmpty.hidden = cart.length !== 0;
  cartItems.innerHTML = cart.map(item => {
    const product = products.find(productItem => productItem.id === item.id);
    if (!product) return "";
    return `
      <div class="cart-row">
        <div class="cart-emoji" style="background:${product.color}">${product.emoji}</div>
        <div>
          <div class="cart-product-name">${product.name}</div>
          <div class="cart-product-price">${formatPrice(product.price)} each</div>
          <div class="quantity-controls">
            <button data-minus="${product.id}" aria-label="Decrease quantity">−</button>
            <span>${item.quantity}</span>
            <button data-plus="${product.id}" aria-label="Increase quantity">+</button>
          </div>
        </div>
        <button class="remove-button" data-remove="${product.id}">Remove</button>
      </div>`;
  }).join("");
}

function openCart() {
  cartDrawer.classList.add("open");
  cartDrawer.setAttribute("aria-hidden", "false");
  overlay.hidden = false;
  document.body.style.overflow = "hidden";
}
function closeCart() {
  cartDrawer.classList.remove("open");
  cartDrawer.setAttribute("aria-hidden", "true");
  overlay.hidden = true;
  document.body.style.overflow = "";
}
function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  window.clearTimeout(showToast.timeout);
  showToast.timeout = window.setTimeout(() => toast.classList.remove("show"), 1800);
}

document.getElementById("category-list").addEventListener("click", event => {
  const button = event.target.closest("[data-category]");
  if (!button) return;
  selectedCategory = button.dataset.category;
  document.querySelectorAll(".category-chip").forEach(chip =>
    chip.classList.toggle("active", chip === button)
  );
  renderProducts();
});
searchInput.addEventListener("input", renderProducts);

productGrid.addEventListener("click", event => {
  const button = event.target.closest("[data-add]");
  if (button) addToCart(Number(button.dataset.add));
});
cartItems.addEventListener("click", event => {
  const minus = event.target.closest("[data-minus]");
  const plus = event.target.closest("[data-plus]");
  const remove = event.target.closest("[data-remove]");
  if (minus) changeQuantity(Number(minus.dataset.minus), -1);
  if (plus) changeQuantity(Number(plus.dataset.plus), 1);
  if (remove) removeFromCart(Number(remove.dataset.remove));
});

document.getElementById("open-cart").addEventListener("click", openCart);
document.getElementById("close-cart").addEventListener("click", closeCart);
overlay.addEventListener("click", closeCart);
document.addEventListener("keydown", event => {
  if (event.key === "Escape") closeCart();
});
document.getElementById("checkout-button").addEventListener("click", () => {
  if (cart.length === 0) {
    showToast("Your cart is empty");
    return;
  }
  alert("Thank you for trying Vexor Stationery! This is a demo checkout. Connect a real order and payment service before accepting customer orders.");
});

document.getElementById("year").textContent = new Date().getFullYear();
renderProducts();
renderCart();
