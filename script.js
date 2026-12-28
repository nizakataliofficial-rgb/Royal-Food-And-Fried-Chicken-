import { firebaseConfig } from "./firebase-config.js";

const ADMIN_EMAIL = "nizakatali.official@gmail.com";
const DELIVERY_FEE = 150;
// Replace this sample number with the restaurant's WhatsApp number, in country-code format.
const WHATSAPP_NUMBER = "+923283014874";
const STORAGE_KEY = "royalfood:v1";
const ORDER_STEPS = ["Pending", "Preparing", "Out for Delivery", "Delivered"];
const CATEGORIES = ["All", "Fried Chicken", "Zinger & Burgers", "Wraps & Shawarma", "Sides & Fries", "Drinks & Desserts"];

const starterMenu = [
  { id: "crispy-2pc", name: "Crispy Chicken (2 pc)", category: "Fried Chicken", description: "Two golden, hand-breaded pieces with our signature crunch.", price: 520, image: "photo-1626082927389-6cd097cdc6ec" },
  { id: "hot-wings", name: "Firecracker Hot Wings", category: "Fried Chicken", description: "Six juicy wings, tossed in our fiery house glaze.", price: 620, image: "photo-1567620832903-9fc6debc209f" },
  { id: "drumsticks", name: "Royal Drumsticks (3 pc)", category: "Fried Chicken", description: "Crispy, tender drumsticks with a kick of royal spice.", price: 680, image: "photo-1562967914-608f82629710" },
  { id: "family-bucket", name: "Family Bucket (8 pc)", category: "Fried Chicken", description: "Eight crispy favourites. There's plenty to go around.", price: 1890, image: "photo-1626645738196-c2a7c87a8f58" },
  { id: "royal-zinger", name: "The Royal Zinger", category: "Zinger & Burgers", description: "Crunchy chicken, cool slaw and our signature royal sauce.", price: 590, image: "photo-1606755962773-d324e0a13086" },
  { id: "double-crunch", name: "Double Crunch Burger", category: "Zinger & Burgers", description: "Two crispy fillets stacked with cheese and house sauce.", price: 850, image: "photo-1568901346375-23c9450c58cd" },
  { id: "mighty-beef", name: "Mighty Beef Burger", category: "Zinger & Burgers", description: "Flame-grilled beef, melted cheddar, pickles and smoky mayo.", price: 790, image: "photo-1553979459-d2229ba7433a" },
  { id: "grilled-fillet", name: "Grilled Fillet Burger", category: "Zinger & Burgers", description: "Char-grilled chicken fillet with fresh greens and herb mayo.", price: 640, image: "photo-1550547660-d9450f859349" },
  { id: "zinger-twister", name: "Zinger Twister", category: "Wraps & Shawarma", description: "Crispy chicken, crunchy veg and creamy sauce, all wrapped up.", price: 490, image: "photo-1626700051175-6818013e1d4f" },
  { id: "arab-wrap", name: "Royal Arab Wrap", category: "Wraps & Shawarma", description: "Spiced chicken, pickled veggies and tahini in a soft wrap.", price: 520, image: "photo-1633321702518-7feccafb94d5" },
  { id: "cheese-wrap", name: "Loaded Cheese Wrap", category: "Wraps & Shawarma", description: "Hot chicken, molten cheese and a little bit of everything.", price: 550, image: "photo-1626700051175-6818013e1d4f" },
  { id: "loaded-fries", name: "Loaded Cheese Fries", category: "Sides & Fries", description: "Golden fries under a blanket of cheese sauce and spice.", price: 430, image: "photo-1573080496219-bb080dd4f877" },
  { id: "masala-fries", name: "Masala Fries", category: "Sides & Fries", description: "Crispy-cut fries dusted with our chatpata masala.", price: 280, image: "photo-1630384060421-cb20d0e0649d" },
  { id: "garlic-dip", name: "Garlic Mayo Dip", category: "Sides & Fries", description: "Cool, creamy and made for dipping. 2 oz tub.", price: 90, image: "photo-1473093295043-cdd812d0e601" },
  { id: "coleslaw", name: "Creamy Coleslaw", category: "Sides & Fries", description: "Fresh shredded cabbage in our cool, creamy dressing.", price: 160, image: "photo-1512621776951-a57141f2eefd" },
  { id: "nuggets", name: "Chicken Nuggets (6 pc)", category: "Sides & Fries", description: "Six tender bites with a crunchy golden coat.", price: 360, image: "photo-1562967914-608f82629710" },
  { id: "mint-margarita", name: "Mint Margarita", category: "Drinks & Desserts", description: "A zingy, icy lime and mint cooler. 350 ml.", price: 290, image: "photo-1513558161293-cdaf765edfd7" },
  { id: "soft-drink-can", name: "Chilled Soft Drink (Can)", category: "Drinks & Desserts", description: "Your favourite fizzy refreshment, served ice cold.", price: 150, image: "photo-1581636625402-29b2a704ef13" },
  { id: "soft-drink-large", name: "Soft Drink (1.5 L)", category: "Drinks & Desserts", description: "A big bottle for the whole table. Served chilled.", price: 280, image: "photo-1629203851122-3726ecdf080e" },
  { id: "lava-cake", name: "Chocolate Lava Cake", category: "Drinks & Desserts", description: "Warm chocolate cake with a gooey molten centre.", price: 390, image: "photo-1606313564200-e75d5e30476c" }
];

const deals = [
  { id: "deal-royal-feast", name: "Royal New Year Feast", description: "4 pc chicken, 2 zingers, large fries & 1.5 L drink.", price: 2490, oldPrice: 3290, tag: "SAVE Rs. 800", image: "photo-1626082927389-6cd097cdc6ec" },
  { id: "deal-midnight-crunch", name: "Midnight Crunch Box", description: "2 zingers, 4 hot wings, loaded fries & 2 chilled cans.", price: 1590, oldPrice: 2190, tag: "MIDNIGHT FAVOURITE", image: "photo-1567620832903-9fc6debc209f" },
  { id: "deal-family-celebration", name: "Family Celebration Bucket", description: "8 pc bucket, 4 sides, 4 dips & a 1.5 L drink.", price: 2990, oldPrice: 3890, tag: "FEEDS THE WHOLE CREW", image: "photo-1626645738196-c2a7c87a8f58" }
];

const riders = ["Ali Khan", "Usman Ahmed", "Bilal Raza"];
let store;
let currentUser = null;
let authMode = "login";
let activeCategory = "All";
let searchTerm = "";
let dashboardTab = "orders";
let firebaseAuth = null;
let firebaseApi = null;
let firestoreDb = null;
let firestoreApi = null;
let authMessage = "Connecting to Firebase...";
let modalBeforeOpen = null;
let afterAuth = null;
let unsubscribeOrders = null;
let unsubscribeComplaints = null;

const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
const money = amount => `Rs. ${Number(amount || 0).toLocaleString("en-PK")}`;
const escapeHTML = value => String(value ?? "").replace(/[&<>"']/g, char => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]);
const imageURL = id => `https://images.unsplash.com/${id.startsWith("photo-") ? id : `photo-${id}`}?auto=format&fit=crop&w=700&q=80`;
const currentEmail = () => currentUser?.email?.toLowerCase() || "";
const isAdmin = () => currentEmail() === ADMIN_EMAIL.toLowerCase();

function toast(message, type = "success") {
  const node = document.createElement("div");
  node.className = `toast ${type}`;
  node.textContent = message;
  $("#toast-region").append(node);
  window.setTimeout(() => node.remove(), 3600);
}

function loadStore() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    const parsed = saved ? JSON.parse(saved) : {};
    return {
      cart: parsed.cart && typeof parsed.cart === "object" ? parsed.cart : {},
      orders: [],
      complaints: [],
      menu: Array.isArray(parsed.menu) ? parsed.menu : starterMenu.map(item => ({ ...item, available: true }))
    };
  } catch (error) {
    console.error("Could not read the saved Royal Food data.", error);
    return { cart: {}, orders: [], complaints: [], menu: starterMenu.map(item => ({ ...item, available: true })) };
  }
}

function saveStore() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ cart: store.cart, menu: store.menu }));
  } catch (error) {
    console.error("Could not save Royal Food data to this browser.", error);
    toast("Your browser couldn't save this change. Check its storage settings.", "error");
  }
}

function openModal(id) {
  closeModal();
  modalBeforeOpen = document.activeElement;
  $("#overlay").classList.add("active");
  const modal = document.getElementById(id);
  modal?.classList.add("open");
  modal?.setAttribute("aria-hidden", "false");
  document.body.classList.add("locked");
  window.setTimeout(() => modal?.querySelector("input, button, textarea, select")?.focus(), 80);
}

function closeModal() {
  $$(".modal.open").forEach(modal => {
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
  });
  if (!$("#cart-drawer").classList.contains("open")) {
    $("#overlay").classList.remove("active");
    document.body.classList.remove("locked");
  }
  if (modalBeforeOpen?.focus) modalBeforeOpen.focus();
}

function finishSignIn() {
  closeModal();
  const continuation = afterAuth;
  afterAuth = null;
  if (continuation) continuation();
}

function toggleCart(open) {
  const drawer = $("#cart-drawer");
  drawer.classList.toggle("open", open);
  drawer.setAttribute("aria-hidden", String(!open));
  $("#overlay").classList.toggle("active", open || $$(".modal.open").length > 0);
  document.body.classList.toggle("locked", open || $$(".modal.open").length > 0);
  if (open) $(".close-cart").focus();
}

function getItem(id) {
  return store.menu.find(item => item.id === id) || deals.find(deal => deal.id === id);
}

function renderDeals() {
  $("#deals-grid").innerHTML = deals.map(deal => `
    <article class="deal-card" style="background-image:url('${imageURL(deal.image)}')">
      <span class="deal-tag">${escapeHTML(deal.tag)}</span>
      <h3>${escapeHTML(deal.name)}</h3><p>${escapeHTML(deal.description)}</p>
      <div class="deal-bottom"><span class="deal-price"><del>${money(deal.oldPrice)}</del><strong>${money(deal.price)}</strong></span>
      <button class="deal-add" data-add="${deal.id}" aria-label="Add ${escapeHTML(deal.name)} to bag">+</button></div>
    </article>`).join("");
}

function renderFilters() {
  $("#category-filters").innerHTML = CATEGORIES.map(category => `
    <button class="filter-chip${activeCategory === category ? " active" : ""}" data-category="${escapeHTML(category)}">${escapeHTML(category)}</button>`).join("");
}

function renderMenu() {
  const visible = store.menu.filter(item => {
    const categoryMatch = activeCategory === "All" || item.category === activeCategory;
    const searchMatch = `${item.name} ${item.description} ${item.category}`.toLowerCase().includes(searchTerm);
    return categoryMatch && searchMatch;
  });
  $("#menu-grid").innerHTML = visible.map(item => `
    <article class="food-card">
      <div class="food-image-wrap"><img class="food-image" src="${imageURL(item.image || "")}" alt="${escapeHTML(item.name)}" loading="lazy" data-fallback-name="${escapeHTML(item.name)}">
      <span class="food-category">${escapeHTML(item.category)}</span></div>
      <div class="food-content"><h3>${escapeHTML(item.name)}</h3><p>${escapeHTML(item.description)}</p>
        <div class="food-bottom"><span class="food-price">${money(item.price)}</span>
          <button class="add-button" data-add="${escapeHTML(item.id)}" ${item.available === false ? "disabled" : ""}>${item.available === false ? "Sold out" : "＋ Add"}</button>
        </div></div>
    </article>`).join("");
  $("#menu-empty").classList.toggle("hidden", visible.length > 0);
  $("#menu-grid").classList.toggle("hidden", visible.length === 0);
}

function fallbackImage(name) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="700" height="500" viewBox="0 0 700 500"><defs><linearGradient id="g" x2="1" y2="1"><stop stop-color="#351952"/><stop offset="1" stop-color="#1b0b2e"/></linearGradient></defs><rect width="700" height="500" fill="url(#g)"/><circle cx="350" cy="215" r="95" fill="#d4af37" opacity=".18"/><text x="50%" y="48%" fill="#ffd700" font-family="Georgia,serif" font-size="54" text-anchor="middle">RF</text><text x="50%" y="73%" fill="#f5e6c4" font-family="Arial,sans-serif" font-size="23" text-anchor="middle">${escapeHTML(name).slice(0, 30)}</text></svg>`;
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

function renderCart() {
  const entries = Object.entries(store.cart).filter(([id, quantity]) => quantity > 0 && getItem(id));
  const quantity = entries.reduce((sum, [, count]) => sum + count, 0);
  const subtotal = entries.reduce((sum, [id, count]) => sum + getItem(id).price * count, 0);
  $("#cart-count").textContent = String(quantity);
  $("#drawer-item-count").textContent = `(${quantity})`;
  $("#cart-items").innerHTML = entries.map(([id, count]) => {
    const item = getItem(id);
    return `<article class="cart-row"><img src="${imageURL(item.image || "")}" alt="" data-fallback-name="${escapeHTML(item.name)}">
      <div><h3>${escapeHTML(item.name)}</h3><small>${money(item.price)}</small>
        <div class="quantity-control"><button data-quantity="-1" data-id="${escapeHTML(id)}" aria-label="Remove one ${escapeHTML(item.name)}">−</button><span>${count}</span><button data-quantity="1" data-id="${escapeHTML(id)}" aria-label="Add one ${escapeHTML(item.name)}">+</button></div></div>
      <button class="remove-item" data-remove="${escapeHTML(id)}" aria-label="Remove ${escapeHTML(item.name)}">Remove</button></article>`;
  }).join("");
  $("#cart-empty").classList.toggle("visible", entries.length === 0);
  $("#cart-summary").classList.toggle("hidden", entries.length === 0);
  $("#cart-subtotal").textContent = money(subtotal);
  $("#cart-delivery").textContent = money(entries.length ? DELIVERY_FEE : 0);
  $("#cart-total").textContent = money(subtotal + (entries.length ? DELIVERY_FEE : 0));
  $("#checkout-total").textContent = money(subtotal + DELIVERY_FEE);
}

function addToCart(id) {
  const item = getItem(id);
  if (!item || item.available === false) {
    toast("That item is currently unavailable.", "error");
    return;
  }
  store.cart[id] = (store.cart[id] || 0) + 1;
  saveStore();
  renderCart();
  toast(`${item.name} added to your bag.`);
}

function renderCountdown() {
  const target = new Date("2027-01-01T00:00:00+05:00").getTime();
  const remaining = target - Date.now();
  if (remaining <= 0) {
    $("#countdown").innerHTML = '<span class="count-unit"><strong>Happy</strong><small>New Year!</small></span>';
    return;
  }
  const days = Math.floor(remaining / 86400000);
  const hours = Math.floor(remaining % 86400000 / 3600000);
  const minutes = Math.floor(remaining % 3600000 / 60000);
  const seconds = Math.floor(remaining % 60000 / 1000);
  $("#countdown").innerHTML = [[days, "days"], [hours, "hrs"], [minutes, "min"], [seconds, "sec"]]
    .map(([value, unit]) => `<span class="count-unit"><strong>${String(value).padStart(2, "0")}</strong><small>${unit}</small></span>`).join("");
}

function userOrders() {
  return store.orders.filter(order => order.userId === currentUser?.uid).sort((a, b) => b.createdAt - a.createdAt);
}

function userComplaints() {
  return store.complaints.filter(complaint => complaint.userId === currentUser?.uid).sort((a, b) => b.createdAt - a.createdAt);
}

function getOrder(id) {
  const normalized = id.trim().replace(/^#/, "").toLowerCase();
  return store.orders.find(order => order.id.replace(/^#/, "").toLowerCase() === normalized);
}

function trackingHTML(order) {
  const currentIndex = ORDER_STEPS.indexOf(order.status);
  const items = order.items.map(item => `${item.quantity} × ${escapeHTML(item.name)}`).join(", ");
  const encodedMessage = encodeURIComponent(`Hi Royal Food! I'm checking on order ${order.id}.`);
  const steps = ORDER_STEPS.map((step, index) => {
    const done = index <= currentIndex;
    return `<div class="step${done ? " done" : ""}${index === currentIndex ? " active" : ""}"><span class="step-dot">${done ? "✓" : ""}</span><span class="step-label">${step}</span></div>`;
  }).join("");
  return `<div class="tracking-card"><div class="tracking-order-head"><strong>${escapeHTML(order.id)}</strong><span class="status-pill">${escapeHTML(order.status)}</span></div>
    <p class="tracking-meta">${new Date(order.createdAt).toLocaleString("en-PK")} · ${money(order.total)} · ${escapeHTML(order.payment)}</p>
    <div class="stepper">${steps}</div><p class="tracking-meta">${items}</p>
    <div class="tracking-actions"><a href="https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMessage}" target="_blank" rel="noopener noreferrer">Send order via WhatsApp ↗</a><span class="tracking-help">Need a hand? Call 021-111-ROYAL</span></div></div>`;
}

function renderTracking(id) {
  const order = getOrder(id);
  $("#tracking-result").innerHTML = order ? trackingHTML(order) : `<p class="lookup-error">We couldn't find that order. Check the ID and try again.</p>`;
}

function renderDashboard() {
  if (!currentUser) {
    closeDashboard();
    openModal("auth-modal");
    return;
  }
  $("#dashboard").classList.remove("hidden");
  document.body.classList.add("locked");
  $("#dashboard-name").textContent = escapeHTML(currentUser.displayName || currentUser.name || currentUser.email.split("@")[0]);
  $("#admin-tab-button").classList.toggle("hidden", !isAdmin());
  if (!isAdmin() && dashboardTab === "admin") dashboardTab = "orders";
  $$("#dashboard-tabs [data-dashboard-tab]").forEach(button => button.classList.toggle("active", button.dataset.dashboardTab === dashboardTab && !button.classList.contains("hidden")));
  const panel = $("#dashboard-panel");
  if (dashboardTab === "orders") panel.innerHTML = renderUserOrders();
  if (dashboardTab === "complaints") panel.innerHTML = renderUserComplaints();
  if (dashboardTab === "profile") panel.innerHTML = renderProfile();
  if (dashboardTab === "admin" && isAdmin()) panel.innerHTML = renderAdmin();
}

function closeDashboard() {
  $("#dashboard").classList.add("hidden");
  document.body.classList.remove("locked");
}

function renderUserOrders() {
  const orders = userOrders();
  return `<div class="panel-heading"><div><h2>Your orders</h2><p>All the good things you've ordered, in one place.</p></div><button class="button button-outline" data-open-track>Track an order</button></div>
    ${orders.length ? orders.map(order => `<article class="order-card"><div class="order-card-top"><div><h3>${escapeHTML(order.id)}</h3><p>${new Date(order.createdAt).toLocaleString("en-PK")}</p></div><span class="status-pill">${escapeHTML(order.status)}</span></div>
    <div class="order-card-items">${order.items.map(item => `${item.quantity} × ${escapeHTML(item.name)}`).join(" · ")}</div>
    <div class="order-card-bottom"><strong>${money(order.total)} · ${escapeHTML(order.payment)}</strong><button data-track-id="${escapeHTML(order.id)}">Track delivery</button></div></article>`).join("") : `<div class="dashboard-empty">No orders yet. Your next favourite is waiting in the <a href="#menu" class="dashboard-menu-link">menu</a>.</div>`}`;
}

function renderUserComplaints() {
  const complaints = userComplaints();
  return `<div class="panel-heading"><div><h2>Your feedback</h2><p>We read every note and work to make things right.</p></div><button class="button button-gold" data-open-complaint>Share feedback</button></div>
    ${complaints.length ? complaints.map(item => `<article class="order-card"><div class="order-card-top"><div><h3>${escapeHTML(item.category)}${item.orderId ? ` · ${escapeHTML(item.orderId)}` : ""}</h3><p>${new Date(item.createdAt).toLocaleString("en-PK")}</p></div><span class="status-pill">${escapeHTML(item.status)}</span></div><div class="order-card-items">${escapeHTML(item.message)}</div>${item.reply ? `<p class="complaint-reply">Royal Food: ${escapeHTML(item.reply)}</p>` : ""}</article>`).join("") : `<div class="dashboard-empty">No feedback submitted yet. Your voice helps us serve you better.</div>`}`;
}

function renderProfile() {
  return `<div class="panel-heading"><div><h2>Your profile</h2><p>Your account details for a smoother next order.</p></div></div>
    <div class="profile-grid"><div class="profile-stat"><small>NAME</small><strong>${escapeHTML(currentUser.displayName || currentUser.name || "Not provided")}</strong></div><div class="profile-stat"><small>EMAIL</small><strong>${escapeHTML(currentUser.email)}</strong></div>
    <div class="profile-stat"><small>ACCOUNT MODE</small><strong>Firebase account</strong></div><div class="profile-stat"><small>ORDERS PLACED</small><strong>${userOrders().length}</strong></div></div>`;
}

function renderAdmin() {
  const totalRevenue = store.orders.reduce((sum, order) => sum + Number(order.total || 0), 0);
  const activeComplaints = store.complaints.filter(item => item.status !== "Resolved").length;
  const pendingDeliveries = store.orders.filter(order => order.status !== "Delivered").length;
  return `<div class="panel-heading"><div><h2>Kitchen dashboard</h2><p>Manage today's orders, menu availability and guest feedback.</p></div><span class="status-pill">Owner access</span></div>
    <div class="admin-stats"><div class="stat-card"><small>TOTAL ORDERS</small><strong>${store.orders.length}</strong></div><div class="stat-card"><small>TOTAL REVENUE</small><strong>${money(totalRevenue)}</strong></div><div class="stat-card"><small>ACTIVE COMPLAINTS</small><strong>${activeComplaints}</strong></div><div class="stat-card"><small>PENDING DELIVERIES</small><strong>${pendingDeliveries}</strong></div></div>
    <div class="panel-heading"><div><h2>Orders & dispatch</h2><p>Update status and assign a rider to each feast.</p></div></div>
    ${store.orders.length ? [...store.orders].sort((a,b) => b.createdAt - a.createdAt).map(order => `<article class="admin-card admin-order" data-admin-order="${escapeHTML(order.id)}">
      <div><h3>${escapeHTML(order.id)} · ${escapeHTML(order.name)}</h3><p>${escapeHTML(order.phone)}<br>${escapeHTML(order.address)}</p><p>${order.items.map(item => `${item.quantity} × ${escapeHTML(item.name)}`).join(", ")}<br>${money(order.total)} · ${escapeHTML(order.payment)}</p></div>
      <label>Order status<select data-order-status="${escapeHTML(order.id)}">${ORDER_STEPS.map(status => `<option${order.status === status ? " selected" : ""}>${status}</option>`).join("")}</select></label>
      <label>Assign rider<select data-order-rider="${escapeHTML(order.id)}"><option value="">Unassigned</option>${riders.map(rider => `<option${order.rider === rider ? " selected" : ""}>${rider}</option>`).join("")}</select></label>
      <div><a class="admin-whatsapp" href="https://wa.me/${String(order.phone || "").replace(/\D/g, "").replace(/^0/, "92")}?text=${encodeURIComponent(`Hi ${order.name}, your Royal Food order ${order.id} is ${order.status}. Rider: ${order.rider || "being assigned"}.`)}" target="_blank" rel="noopener noreferrer">Notify customer ↗</a>${order.rider ? `<br><a class="admin-whatsapp" href="https://wa.me/?text=${encodeURIComponent(`Hi ${order.rider}, please deliver Royal Food order ${order.id} to ${order.address}. Customer: ${order.phone}.`)}" target="_blank" rel="noopener noreferrer">Notify rider on WhatsApp ↗</a>` : ""}</div>
    </article>`).join("") : `<div class="dashboard-empty">New customer orders will appear here.</div>`}
    <div class="panel-heading"><div><h2>Menu management</h2><p>New items and availability changes are saved in this browser.</p></div></div>
    <form class="menu-add-form" id="menu-add-form"><label>Item name<input name="name" required maxlength="45" placeholder="New menu item"></label><label>Description<input name="description" required maxlength="100" placeholder="A short tasty description"></label><label>Price (Rs.)<input name="price" type="number" min="1" max="100000" required></label><label>Category<select name="category">${CATEGORIES.filter(category => category !== "All").map(category => `<option>${escapeHTML(category)}</option>`).join("")}</select></label><button class="button button-gold">Add item</button></form>
    <div>${store.menu.map(item => `<div class="admin-menu-row"><strong>${escapeHTML(item.name)}</strong><span>${money(item.price)}</span><button class="availability-toggle${item.available === false ? " unavailable" : ""}" data-availability="${escapeHTML(item.id)}">${item.available === false ? "Out of stock" : "In stock"}</button></div>`).join("")}</div>
    <div class="panel-heading"><div><h2>Guest feedback</h2><p>Reply to a guest and mark the issue resolved.</p></div></div>
    ${store.complaints.length ? store.complaints.map(item => `<article class="admin-card"><div class="order-card-top"><div><h3>${escapeHTML(item.category)} · ${escapeHTML(item.name)}${item.orderId ? ` · ${escapeHTML(item.orderId)}` : ""}</h3><p>${escapeHTML(item.email)} · ${new Date(item.createdAt).toLocaleString("en-PK")}</p></div><span class="complaint-status">${escapeHTML(item.status)}</span></div><div class="order-card-items">${escapeHTML(item.message)}</div>${item.reply ? `<p class="complaint-reply">Reply: ${escapeHTML(item.reply)}</p>` : ""}
      <form class="admin-complaint" data-complaint-form="${escapeHTML(item.id)}"><label>Quick reply<textarea name="reply" rows="1" placeholder="Write a helpful reply...">${escapeHTML(item.reply || "")}</textarea></label><span></span><button class="button button-outline" type="submit">${item.status === "Resolved" ? "Save reply" : "Reply & resolve"}</button></form></article>`).join("") : `<div class="dashboard-empty">No guest feedback yet.</div>`}`;
}

function setUser(user) {
  currentUser = user;
  const button = $("#account-button");
  button.textContent = user ? (isAdmin() ? "Admin" : "My account") : "Sign in";
}

function setAuthMode(mode) {
  authMode = mode;
  $$(".auth-tabs button").forEach(button => button.classList.toggle("active", button.dataset.authTab === mode));
  $("#name-field").classList.toggle("hidden", mode !== "signup");
  $("#auth-name").required = mode === "signup";
  $("#auth-password").autocomplete = mode === "signup" ? "new-password" : "current-password";
  $("#auth-submit").textContent = mode === "signup" ? "Create account" : "Sign in";
}

function showAuthNote() {
  $("#auth-note").textContent = authMessage;
}

async function submitAuth(event) {
  event.preventDefault();
  const email = $("#auth-email").value.trim();
  const password = $("#auth-password").value;
  const name = $("#auth-name").value.trim();
  if (!firebaseAuth || !firebaseApi) {
    toast("Firebase Authentication isn't available. Check the Firebase configuration and reload.", "error");
    return;
  }
  try {
    if (authMode === "signup") {
      const credential = await firebaseApi.createUserWithEmailAndPassword(firebaseAuth, email, password);
      if (name) await firebaseApi.updateProfile(credential.user, { displayName: name });
      setUser({
        uid: credential.user.uid,
        email: credential.user.email,
        displayName: name || credential.user.displayName
      });
      toast("Your account is ready. Welcome to Royal Food!");
    } else {
      const credential = await firebaseApi.signInWithEmailAndPassword(firebaseAuth, email, password);
      setUser(credential.user);
      toast("You're signed in. Your feast awaits.");
    }
    finishSignIn();
  } catch (error) {
    console.error("Firebase email authentication failed.", error);
    const messages = {
      "auth/email-already-in-use": "That email already has an account. Try signing in.",
      "auth/invalid-email": "Enter a valid email address.",
      "auth/weak-password": "Choose a password with at least 6 characters.",
      "auth/invalid-credential": "Email or password doesn't match. Please try again.",
      "auth/user-not-found": "No account found for that email. Create an account first.",
      "auth/wrong-password": "That password doesn't match this account."
    };
    toast(messages[error.code] || `We couldn't sign you in: ${error.message}`, "error");
  }
}

async function signInWithGoogle() {
  if (!firebaseAuth || !firebaseApi) {
    toast("Firebase Authentication isn't available. Check the Firebase configuration and reload.", "error");
    return;
  }
  try {
    const provider = new firebaseApi.GoogleAuthProvider();
    const credential = await firebaseApi.signInWithPopup(firebaseAuth, provider);
    setUser(credential.user);
    finishSignIn();
    toast("You're signed in with Google. Welcome!");
  } catch (error) {
    console.error("Firebase Google sign-in failed.", error);
    toast(`Google sign-in didn't complete: ${error.message}`, "error");
  }
}

async function signOut() {
  if (!firebaseAuth || !firebaseApi) {
    toast("Firebase Authentication isn't available. Check the Firebase configuration and reload.", "error");
    return;
  }
  try {
    await firebaseApi.signOut(firebaseAuth);
    setUser(null);
    closeDashboard();
    toast("You've signed out.");
  } catch (error) {
    console.error("Firebase sign-out failed.", error);
    toast(`We couldn't sign you out: ${error.message}`, "error");
  }
}

function requireUser(action) {
  if (!currentUser) {
    toast("Sign in first to continue.");
    afterAuth = action;
    openModal("auth-modal");
    return false;
  }
  action();
  return true;
}

async function submitOrder(event) {
  event.preventDefault();
  if (!requireUser(() => openModal("checkout-modal"))) return;
  if (!firestoreDb || !firestoreApi) {
    toast("Firestore isn't connected. Check your Firebase setup and try again.", "error");
    return;
  }
  const items = Object.entries(store.cart).filter(([id, quantity]) => quantity > 0 && getItem(id)).map(([id, quantity]) => ({ id, name: getItem(id).name, price: getItem(id).price, quantity }));
  if (!items.length) {
    toast("Your bag is empty. Add a favourite first.", "error");
    closeModal();
    toggleCart(true);
    return;
  }
  const unavailable = items.find(item => store.menu.some(menuItem => menuItem.id === item.id && menuItem.available === false));
  if (unavailable) {
    toast(`${unavailable.name} is now out of stock. Remove it from your bag to continue.`, "error");
    return;
  }
  const address = $("#delivery-address").value.trim();
  const phone = $("#delivery-phone").value.trim();
  const payment = $("#payment-method").value;
  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const orderRef = firestoreApi.doc(firestoreApi.collection(firestoreDb, "orders"));
  const order = {
    id: `#RF-${orderRef.id.slice(0, 8).toUpperCase()}`,
    userId: currentUser.uid,
    email: currentEmail(),
    name: currentUser.displayName || currentUser.name || currentUser.email.split("@")[0],
    phone, address, payment, items, subtotal, delivery: DELIVERY_FEE, total: subtotal + DELIVERY_FEE,
    status: ORDER_STEPS[0], rider: "", createdAt: Date.now()
  };
  try {
    await firestoreApi.setDoc(orderRef, order);
    store.orders = [{ ...order, docId: orderRef.id }, ...store.orders.filter(saved => saved.docId !== orderRef.id)];
    store.cart = {};
    saveStore();
    renderCart();
    $("#checkout-form").reset();
    closeModal();
    toggleCart(false);
    $("#track-order-id").value = order.id;
    renderTracking(order.id);
    openModal("tracking-modal");
    toast(`Order ${order.id} is in. Thanks for choosing Royal Food!`);
  } catch (error) {
    console.error("Could not save order to Firestore.", error);
    toast(`Your order wasn't saved: ${error.message}`, "error");
  }
}

async function submitComplaint(event) {
  event.preventDefault();
  if (!currentUser) {
    toast("Sign in to share feedback with our team.");
    afterAuth = () => openModal("complaint-modal");
    openModal("auth-modal");
    return;
  }
  if (!firestoreDb || !firestoreApi) {
    toast("Firestore isn't connected. Check your Firebase setup and try again.", "error");
    return;
  }
  const complaintRef = firestoreApi.doc(firestoreApi.collection(firestoreDb, "complaints"));
  const item = {
    id: complaintRef.id,
    userId: currentUser.uid,
    email: currentEmail(), name: currentUser.displayName || currentUser.name || currentUser.email.split("@")[0],
    orderId: $("#complaint-order").value.trim(), category: $("#complaint-category").value,
    message: $("#complaint-message").value.trim(), status: "Open", reply: "", createdAt: Date.now()
  };
  try {
    await firestoreApi.setDoc(complaintRef, item);
    store.complaints = [{ ...item, docId: complaintRef.id }, ...store.complaints.filter(saved => saved.docId !== complaintRef.id)];
    $("#complaint-form").reset();
    closeModal();
    toast("Thanks for telling us. Our team will take a look.");
    if (!$("#dashboard").classList.contains("hidden")) renderDashboard();
  } catch (error) {
    console.error("Could not save complaint to Firestore.", error);
    toast(`Your feedback wasn't saved: ${error.message}`, "error");
  }
}

async function updateOrder(orderId, field, value) {
  const order = store.orders.find(item => item.id === orderId);
  if (!order || !order.docId || !isAdmin() || !firestoreDb || !firestoreApi) return;
  if (field === "status" && !ORDER_STEPS.includes(value)) return;
  if (field === "rider" && value !== "" && !riders.includes(value)) return;
  try {
    await firestoreApi.updateDoc(firestoreApi.doc(firestoreDb, "orders", order.docId), { [field]: value });
    toast(field === "status" ? `Order ${orderId} is now ${value}.` : `Rider ${value || "unassigned"} for ${orderId}.`);
  } catch (error) {
    console.error(`Could not update ${field} for order ${orderId}.`, error);
    toast(`Order update failed: ${error.message}`, "error");
    renderDashboard();
  }
}

function addMenuItem(event) {
  event.preventDefault();
  const form = event.target;
  const data = new FormData(form);
  const name = String(data.get("name")).trim();
  const id = `custom-${Date.now()}`;
  store.menu.push({
    id, name, description: String(data.get("description")).trim(),
    price: Number(data.get("price")), category: String(data.get("category")),
    image: "photo-1562967914-608f82629710", available: true
  });
  saveStore();
  renderMenu();
  renderDashboard();
  toast(`${name} is now on the menu.`);
}

async function submitAdminReply(event) {
  event.preventDefault();
  const form = event.target;
  const complaint = store.complaints.find(item => item.id === form.dataset.complaintForm);
  if (!complaint || !complaint.docId || !isAdmin() || !firestoreDb || !firestoreApi) return;
  const reply = new FormData(form).get("reply").toString().trim();
  try {
    await firestoreApi.updateDoc(firestoreApi.doc(firestoreDb, "complaints", complaint.docId), {
      reply,
      status: "Resolved"
    });
    toast("Reply saved and feedback marked resolved.");
  } catch (error) {
    console.error(`Could not resolve complaint ${complaint.id}.`, error);
    toast(`Complaint update failed: ${error.message}`, "error");
  }
}

function stopRemoteSubscriptions() {
  if (unsubscribeOrders) unsubscribeOrders();
  if (unsubscribeComplaints) unsubscribeComplaints();
  unsubscribeOrders = null;
  unsubscribeComplaints = null;
}

function renderRemoteUpdates() {
  if (!$("#dashboard").classList.contains("hidden")) renderDashboard();
  if ($("#tracking-modal").classList.contains("open") && $("#track-order-id").value.trim()) {
    renderTracking($("#track-order-id").value);
  }
}

function subscribeToRemoteData(user) {
  stopRemoteSubscriptions();
  store.orders = [];
  store.complaints = [];
  if (!user) return;
  if (!firestoreDb || !firestoreApi) {
    renderRemoteUpdates();
    return;
  }

  const subscribe = (collectionName, onData) => {
    const records = firestoreApi.collection(firestoreDb, collectionName);
    const recordsQuery = isAdmin()
      ? records
      : firestoreApi.query(records, firestoreApi.where("userId", "==", user.uid));
    return firestoreApi.onSnapshot(recordsQuery, snapshot => {
      onData(snapshot.docs
        .map(record => ({ ...record.data(), docId: record.id }))
        .sort((a, b) => Number(b.createdAt || 0) - Number(a.createdAt || 0)));
      renderRemoteUpdates();
    }, error => {
      console.error(`Could not subscribe to Firestore ${collectionName}.`, error);
      toast(`Couldn't load ${collectionName}: ${error.message}`, "error");
    });
  };

  unsubscribeOrders = subscribe("orders", orders => { store.orders = orders; });
  unsubscribeComplaints = subscribe("complaints", complaints => { store.complaints = complaints; });
}

async function initializeFirebase() {
  const isConfigured = firebaseConfig.apiKey !== "YOUR_API_KEY"
    && firebaseConfig.projectId !== "YOUR_PROJECT_ID"
    && firebaseConfig.appId !== "YOUR_APP_ID";
  if (!isConfigured) {
    authMessage = "Firebase isn't configured. Add your project settings to firebase-config.js.";
    showAuthNote();
    return;
  }
  try {
    const appSdk = await import("https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js");
    firebaseApi = await import("https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js");
    firestoreApi = await import("https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js");
    const app = appSdk.initializeApp(firebaseConfig);
    firebaseAuth = firebaseApi.getAuth(app);
    firestoreDb = firestoreApi.getFirestore(app);
    firebaseApi.onAuthStateChanged(firebaseAuth, user => {
      setUser(user);
      subscribeToRemoteData(user);
      if (!$("#dashboard").classList.contains("hidden")) {
        if (user) renderDashboard();
        else closeDashboard();
      }
    });
    authMessage = "Sign in with your Firebase account. Firestore is ready for live order and feedback updates.";
    showAuthNote();
  } catch (error) {
    console.error("Firebase could not be initialized.", error);
    authMessage = "Firebase couldn't connect. Check your project settings and network connection.";
    showAuthNote();
  }
}

function init() {
  store = loadStore();
  saveStore();
  renderDeals();
  renderFilters();
  renderMenu();
  renderCart();
  renderCountdown();
  window.setInterval(renderCountdown, 1000);
  $("#current-year").textContent = String(new Date().getFullYear());

  document.addEventListener("click", event => {
    const target = event.target.closest("button, a");
    if (!target) return;
    if (target.dataset.add) addToCart(target.dataset.add);
    if (target.dataset.category) {
      activeCategory = target.dataset.category;
      renderFilters();
      renderMenu();
    }
    if (target.dataset.authTab) setAuthMode(target.dataset.authTab);
    if (target.hasAttribute("data-close-modal")) closeModal();
    if (target.hasAttribute("data-open-track")) {
      $("#tracking-result").innerHTML = "";
      $("#track-order-id").value = "";
      closeDashboard();
      if (!currentUser) {
        afterAuth = () => openModal("tracking-modal");
        showAuthNote();
        openModal("auth-modal");
        return;
      }
      openModal("tracking-modal");
    }
    if (target.hasAttribute("data-open-complaint")) openModal("complaint-modal");
    if (target.hasAttribute("data-quantity")) {
      const id = target.dataset.id;
      store.cart[id] = Math.max(0, (store.cart[id] || 0) + Number(target.dataset.quantity));
      if (!store.cart[id]) delete store.cart[id];
      saveStore();
      renderCart();
    }
    if (target.dataset.remove) {
      delete store.cart[target.dataset.remove];
      saveStore();
      renderCart();
      toast("Item removed from your bag.");
    }
    if (target.dataset.dashboardTab) {
      dashboardTab = target.dataset.dashboardTab;
      renderDashboard();
    }
    if (target.dataset.trackId) {
      closeDashboard();
      $("#track-order-id").value = target.dataset.trackId;
      renderTracking(target.dataset.trackId);
      openModal("tracking-modal");
    }
    if (target.dataset.availability) {
      const item = store.menu.find(menuItem => menuItem.id === target.dataset.availability);
      if (item) item.available = item.available === false;
      saveStore();
      renderMenu();
      renderDashboard();
      toast(`${item.name}: ${item.available ? "in stock" : "out of stock"}.`);
    }
    if (target.id === "open-cart") toggleCart(true);
    if (target.classList.contains("close-cart")) toggleCart(false);
    if (target.id === "browse-menu") {
      toggleCart(false);
      location.hash = "#menu";
    }
    if (target.id === "checkout-button") {
      if (!Object.keys(store.cart).length) return;
      toggleCart(false);
      if (!currentUser) {
        afterAuth = () => openModal("checkout-modal");
        openModal("auth-modal");
        toast("Sign in to continue to checkout.");
      } else {
        $("#checkout-total").textContent = $("#cart-total").textContent;
        openModal("checkout-modal");
      }
    }
    if (target.id === "account-button" || target.id === "promo-signin") {
      if (currentUser) {
        dashboardTab = isAdmin() ? "admin" : "orders";
        renderDashboard();
      } else {
        afterAuth = null;
        showAuthNote();
        openModal("auth-modal");
      }
    }
    if (target.id === "signout-button") signOut();
    if (target.id === "close-dashboard") closeDashboard();
    if (target.id === "mobile-menu-toggle") {
      const nav = $("#nav-links");
      nav.classList.toggle("open");
      target.setAttribute("aria-expanded", String(nav.classList.contains("open")));
    }
    if (target.closest("#nav-links") && target.matches("a")) {
      $("#nav-links").classList.remove("open");
      $("#mobile-menu-toggle").setAttribute("aria-expanded", "false");
    }
    if (target.matches(".dashboard-menu-link")) closeDashboard();
  });

  document.addEventListener("change", event => {
    const target = event.target;
    if (target.matches("[data-order-status]")) updateOrder(target.dataset.orderStatus, "status", target.value);
    if (target.matches("[data-order-rider]")) updateOrder(target.dataset.orderRider, "rider", target.value);
  });

  document.addEventListener("error", event => {
    const image = event.target;
    if (image instanceof HTMLImageElement && image.dataset.fallbackName) {
      image.src = fallbackImage(image.dataset.fallbackName);
      delete image.dataset.fallbackName;
    }
  }, true);

  $("#menu-search").addEventListener("input", event => {
    searchTerm = event.target.value.trim().toLowerCase();
    renderMenu();
  });
  $("#auth-form").addEventListener("submit", submitAuth);
  $("#google-signin").addEventListener("click", signInWithGoogle);
  $("#checkout-form").addEventListener("submit", submitOrder);
  $("#complaint-form").addEventListener("submit", submitComplaint);
  $("#track-form").addEventListener("submit", event => {
    event.preventDefault();
    renderTracking($("#track-order-id").value);
  });
  $("#dashboard-panel").addEventListener("submit", event => {
    if (event.target.id === "menu-add-form") addMenuItem(event);
    if (event.target.matches("[data-complaint-form]")) submitAdminReply(event);
  });
  $("#overlay").addEventListener("click", () => {
    closeModal();
    toggleCart(false);
  });
  document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
      closeModal();
      toggleCart(false);
      closeDashboard();
    }
  });
  initializeFirebase();
  showAuthNote();
}

init();
