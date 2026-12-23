// =========================================================
// ELUNO - Admin Panel Controller
// Dashboard, Order Processing, Product & Settings Management
// =========================================================

let adminState = {
  currentTab: 'dashboard',
  orders: [],
  filteredOrders: [],
  orderStatusFilter: 'all',
  orderSearchQuery: '',
  products: [],
  filteredProducts: [],
  productSearchQuery: '',
  settings: {},
  editingProductId: null
};

// -------------------------------------------------------------
// Initialization & Security
// -------------------------------------------------------------
document.addEventListener('DOMContentLoaded', () => {
  checkAuth();
  loadData();
  renderAllViews();
});

function checkAuth() {
  const isLoggedIn = sessionStorage.getItem('eluno_admin_logged') === 'true';
  const modal = document.getElementById('login-modal');
  if (isLoggedIn) {
    if (modal) modal.classList.add('hidden');
  } else {
    if (modal) modal.classList.remove('hidden');
  }
}

function handleAdminLogin(e) {
  e.preventDefault();
  const pinInput = document.getElementById('admin-pin-input');
  const errorEl = document.getElementById('login-error');
  const enteredPin = pinInput?.value.trim();

  const validPin = getStoredAdminPin();

  if (enteredPin === validPin) {
    sessionStorage.setItem('eluno_admin_logged', 'true');
    const modal = document.getElementById('login-modal');
    if (modal) modal.classList.add('hidden');
    if (errorEl) errorEl.classList.add('hidden');
    if (pinInput) {
      pinInput.value = '';
      pinInput.classList.remove('border-rose-500');
    }
    loadData();
    renderAllViews();
    showToast('🔓 স্বাগতম! সফলভাবে এডমিন প্যানেলে লগইন হয়েছে।');
  } else {
    if (errorEl) {
      errorEl.textContent = '⚠️ ভুল পাসওয়ার্ড! সঠিক এডমিন পাসওয়ার্ড দিন।';
      errorEl.classList.remove('hidden');
    }
    if (pinInput) {
      pinInput.classList.add('border-rose-500');
      pinInput.focus();
    }
  }
}

function adminLogout() {
  sessionStorage.removeItem('eluno_admin_logged');
  window.location.reload();
}

function togglePasswordVisibility(inputId, btn) {
  const input = document.getElementById(inputId);
  if (!input) return;
  if (input.type === 'password') {
    input.type = 'text';
    btn.innerHTML = '🙈';
    btn.title = 'পাসওয়ার্ড লুকান';
  } else {
    input.type = 'password';
    btn.innerHTML = '👁️';
    btn.title = 'পাসওয়ার্ড দেখুন';
  }
}

const FONT_SIZE_MAP = {
  'small': '92%',
  'normal': '100%',
  'medium': '108%',
  'large': '116%'
};

function loadData() {
  adminState.products = getStoredProducts();
  adminState.filteredProducts = [...adminState.products];
  adminState.orders = getStoredOrders();
  adminState.filteredOrders = [...adminState.orders];
  adminState.settings = getStoredSettings();

  adminState.faqs = adminState.settings.faqs ? JSON.parse(JSON.stringify(adminState.settings.faqs)) : [
    { q: "ডেলিভারি চার্জ কত এবং কতদিনে পাব?", a: "ঢাকা সিটির ভেতরে ডেলিভারি চার্জ মাত্র ৬০ টাকা এবং ২৪ থেকে ৪৮ ঘণ্টার মধ্যে ডেলিভারি পাবেন। ঢাকা সিটির বাইরে চার্জ ১২০ টাকা এবং ২ থেকে ৩ কর্মদিবসে পণ্য পৌঁছানো হয়। ৳২,৫০০ বা তার বেশি শপিংয়ে ডেলিভারি সম্পূর্ণ ফ্রি!" },
    { q: "ক্যাশ অন ডেলিভারি এবং বিকাশ/নগদে পেমেন্ট কীভাবে করব?", a: "আমরা ক্যাশ অন ডেলিভারি সাপোর্ট করি—অর্থাৎ পণ্য হাতে পেয়ে চেক করে মূল্য দিতে পারবেন। এছাড়াও চেকআউটে আমাদের দেওয়া বিকাশ ও নগদ নম্বরে টাকা পাঠিয়ে আপনার নম্বর ও ট্রানজেকশন আইডি (TrxID) দিয়ে অর্ডার কনফার্ম করতে পারেন।" },
    { q: "সাইজ না মিললে কি পরিবর্তন (Exchange) করা যাবে?", a: "অবশ্যই! প্রোডাক্ট হাতে পাওয়ার ৭ দিনের মধ্যে আমাদের জানালে সম্পূর্ণ ফ্রেশ কন্ডিশনে থাকা পোশাকের সাইজ এক্সচেঞ্জ করে দেওয়া হয়।" }
  ];

  const s = adminState.settings;
  const headingFont = s.headingFont || 'Quicksand';
  const headingSize = s.headingSize || '100%';
  const prodTitleFont = s.productTitleFont || 'Hind Siliguri';
  const prodTitleSize = s.productTitleSize || '0.875rem';
  const priceFont = s.priceFont || 'Quicksand';
  const priceSize = s.priceSize || '1.15rem';
  const bodyFont = s.bodyFont || 'Hind Siliguri';
  const bodySize = s.bodySize || '0.85rem';
  const sizeMap = { 'small': '92%', 'normal': '100%', 'medium': '108%', 'large': '116%' };

  document.documentElement.style.setProperty('--font-heading', `'${headingFont}', sans-serif`);
  document.documentElement.style.setProperty('--size-heading', headingSize);
  document.documentElement.style.setProperty('--font-product-title', `'${prodTitleFont}', sans-serif`);
  document.documentElement.style.setProperty('--size-product-title', prodTitleSize);
  document.documentElement.style.setProperty('--font-price', `'${priceFont}', sans-serif`);
  document.documentElement.style.setProperty('--size-price', priceSize);
  document.documentElement.style.setProperty('--font-body', `'${bodyFont}', sans-serif`);
  document.documentElement.style.setProperty('--size-body', bodySize);
  document.documentElement.style.setProperty('--base-font-size', sizeMap[s.fontSizeScale || 'normal'] || '100%');
}

function renderAllViews() {
  renderDashboard();
  renderOrdersTable();
  renderProductsTable();
  renderReportsView();
  populateSettingsForm();
  populateContentForm();
  renderFaqAdminList();
}

// -------------------------------------------------------------
// Tab Switching
// -------------------------------------------------------------
function switchTab(tabName) {
  adminState.currentTab = tabName;

  // Hide all tab contents
  document.querySelectorAll('.tab-content').forEach(tab => tab.classList.add('hidden'));

  // Show selected tab
  const activeTabEl = document.getElementById(`tab-${tabName}`);
  if (activeTabEl) activeTabEl.classList.remove('hidden');

  // Update desktop tab buttons
  document.querySelectorAll('.nav-tab-btn').forEach(btn => {
    btn.className = 'nav-tab-btn px-3.5 py-2 rounded-xl text-xs font-bold transition-all text-slate-600 hover:bg-slate-100 flex items-center gap-1.5';
  });
  const currentBtn = document.getElementById(`tab-btn-${tabName}`);
  if (currentBtn) {
    currentBtn.className = 'nav-tab-btn active px-3.5 py-2 rounded-xl text-xs font-bold transition-all text-[#FF758C] bg-rose-50 flex items-center gap-1.5';
  }

  // Update mobile tab buttons
  ['dashboard', 'orders', 'products', 'reports', 'content-mgr', 'settings', 'backup'].forEach(t => {
    const mBtn = document.getElementById(`m-tab-btn-${t}`);
    if (mBtn) {
      if (t === tabName) {
        mBtn.className = 'whitespace-nowrap px-3 py-1.5 rounded-lg text-xs font-bold text-[#FF758C] bg-rose-50';
      } else {
        mBtn.className = 'whitespace-nowrap px-3 py-1.5 rounded-lg text-xs font-bold text-slate-600';
      }
    }
  });

  // Re-render specific tab if needed
  if (tabName === 'dashboard') renderDashboard();
  if (tabName === 'orders') renderOrdersTable();
  if (tabName === 'products') renderProductsTable();
  if (tabName === 'reports') renderReportsView();
  if (tabName === 'content-mgr') {
    populateContentForm();
    renderFaqAdminList();
  }
  if (tabName === 'settings') {
    populateSettingsForm();
  }
}

// -------------------------------------------------------------
// TAB 1: Dashboard
// -------------------------------------------------------------
function renderDashboard() {
  const orders = adminState.orders;

  // Calculate Metrics
  const validOrders = orders.filter(o => o.status !== 'Cancelled');
  const totalRevenue = validOrders.reduce((sum, o) => sum + (o.grandTotal || 0), 0);
  const pendingCount = orders.filter(o => o.status === 'Pending').length;

  const revEl = document.getElementById('stat-revenue');
  const ordEl = document.getElementById('stat-orders');
  const penEl = document.getElementById('stat-pending');
  const proEl = document.getElementById('stat-products');
  const badgeEl = document.getElementById('pending-orders-badge');

  if (revEl) revEl.textContent = `৳${totalRevenue.toLocaleString()}`;
  if (ordEl) ordEl.textContent = `${orders.length}টি`;
  if (penEl) penEl.textContent = `${pendingCount}টি`;
  if (proEl) proEl.textContent = `${adminState.products.length}টি`;

  if (badgeEl) {
    if (pendingCount > 0) {
      badgeEl.textContent = pendingCount;
      badgeEl.classList.remove('hidden');
    } else {
      badgeEl.classList.add('hidden');
    }
  }

  // Recent 5 Orders Table
  const tbody = document.getElementById('recent-orders-tbody');
  if (!tbody) return;

  const recent = orders.slice(0, 5);

  if (recent.length === 0) {
    tbody.innerHTML = `
      <tr>
        <td colspan="7" class="p-8 text-center text-slate-400">
          এখনো কোনো অর্ডার আসেনি। ওয়েবসাইটে টেস্ট অর্ডার করে দেখতে পারেন।
        </td>
      </tr>
    `;
    return;
  }

  tbody.innerHTML = recent.map(order => {
    const totalItems = order.items.reduce((s, it) => s + it.quantity, 0);
    return `
      <tr class="hover:bg-slate-50/60 transition-colors">
        <td class="p-3 font-bold text-slate-900">
          #${order.orderId}
          <div class="text-[10px] text-slate-400 font-normal">${order.orderDate}</div>
        </td>
        <td class="p-3">
          <div class="font-bold text-slate-800">${order.customer.name}</div>
          <div class="text-[11px] text-slate-500">${order.customer.phone}</div>
        </td>
        <td class="p-3 font-semibold text-slate-700">${totalItems}টি আইটেম</td>
        <td class="p-3">
          ${renderPaymentBadge(order.payment)}
        </td>
        <td class="p-3 font-bold text-slate-900">৳${order.grandTotal.toLocaleString()}</td>
        <td class="p-3">
          ${renderStatusBadge(order.status)}
        </td>
        <td class="p-3 text-right">
          <button onclick="viewAdminInvoice('${order.orderId}')" class="px-2.5 py-1 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg text-xs font-semibold">
            ইনভয়েস
          </button>
        </td>
      </tr>
    `;
  }).join('');
}

// -------------------------------------------------------------
// TAB 2: Orders Management
// -------------------------------------------------------------
function filterOrdersByStatus(status) {
  adminState.orderStatusFilter = status;

  document.querySelectorAll('.order-filter-btn').forEach(btn => {
    btn.className = 'order-filter-btn px-3.5 py-1.5 rounded-xl text-xs font-bold bg-slate-100 text-slate-600 hover:bg-slate-200';
  });
  event.target.className = 'order-filter-btn active px-3.5 py-1.5 rounded-xl text-xs font-bold bg-[#FF758C] text-white';

  applyOrderFilters();
}

function handleOrderSearch(query) {
  adminState.orderSearchQuery = query.toLowerCase().trim();
  applyOrderFilters();
}

function applyOrderFilters() {
  let list = [...adminState.orders];

  if (adminState.orderStatusFilter !== 'all') {
    list = list.filter(o => o.status === adminState.orderStatusFilter);
  }

  if (adminState.orderSearchQuery) {
    const q = adminState.orderSearchQuery;
    list = list.filter(o => 
      o.orderId.toLowerCase().includes(q) ||
      o.customer.name.toLowerCase().includes(q) ||
      o.customer.phone.toLowerCase().includes(q) ||
      (o.payment && o.payment.trxId && o.payment.trxId.toLowerCase().includes(q))
    );
  }

  adminState.filteredOrders = list;
  renderOrdersTable();
}

function renderOrdersTable() {
  const tbody = document.getElementById('orders-full-tbody');
  const emptyState = document.getElementById('orders-empty-state');
  if (!tbody) return;

  const orders = adminState.filteredOrders;

  if (orders.length === 0) {
    tbody.innerHTML = '';
    if (emptyState) emptyState.classList.remove('hidden');
    return;
  }

  if (emptyState) emptyState.classList.add('hidden');

  tbody.innerHTML = orders.map(order => {
    return `
      <tr class="hover:bg-slate-50/70 transition-colors">
        
        <!-- Order info -->
        <td class="p-3.5 align-top">
          <div class="font-black text-slate-900 text-xs">#${order.orderId}</div>
          <div class="text-[10px] text-slate-400 mt-0.5">${order.orderDate}</div>
          <div class="text-[10px] text-slate-400">${order.orderTime || ''}</div>
          <div class="mt-1">
            <span class="px-2 py-0.5 rounded text-[9px] font-bold ${order.customer.deliveryZone === 'inside' ? 'bg-blue-50 text-blue-700' : 'bg-purple-50 text-purple-700'}">
              ${order.customer.deliveryZone === 'inside' ? 'ঢাকার ভেতরে' : 'ঢাকার বাইরে'}
            </span>
          </div>
        </td>

        <!-- Customer info -->
        <td class="p-3.5 align-top">
          <div class="font-bold text-slate-800 text-xs">${order.customer.name}</div>
          <div class="text-[11px] text-[#FF758C] font-semibold mt-0.5">📞 ${order.customer.phone}</div>
          <div class="text-[11px] text-slate-500 mt-1 max-w-xs leading-relaxed">${order.customer.address}</div>
          ${order.customer.notes ? `<div class="text-[10px] text-amber-700 bg-amber-50 p-1 rounded mt-1">নোট: ${order.customer.notes}</div>` : ''}
        </td>

        <!-- Items list -->
        <td class="p-3.5 align-top">
          <div class="space-y-1.5 max-w-xs">
            ${order.items.map(item => `
              <div class="flex items-center gap-2 text-[11px] text-slate-700">
                <img src="${item.image}" class="w-7 h-7 rounded-md object-cover border" />
                <div class="truncate">
                  <span class="font-semibold">${item.nameBn}</span>
                  <span class="text-slate-400 text-[10px]">(${item.size}) × ${item.quantity}</span>
                </div>
              </div>
            `).join('')}
          </div>
        </td>

        <!-- Payment Info & TrxID -->
        <td class="p-3.5 align-top">
          ${renderPaymentDetails(order.payment)}
        </td>

        <!-- Total Amount -->
        <td class="p-3.5 align-top">
          <div class="text-sm font-black text-slate-900">৳${order.grandTotal.toLocaleString()}</div>
          <div class="text-[10px] text-slate-400">ডেলিভারি: ${order.delivery === 0 ? 'ফ্রি' : `৳${order.delivery}`}</div>
        </td>

        <!-- Status Change Dropdown -->
        <td class="p-3.5 align-top">
          <select 
            onchange="updateOrderStatus('${order.orderId}', this.value)"
            class="px-2.5 py-1.5 rounded-xl text-xs font-bold border focus:outline-none focus:ring-2 focus:ring-[#FF758C] ${getStatusSelectClass(order.status)}">
            <option value="Pending" ${order.status === 'Pending' ? 'selected' : ''}>⏳ Pending</option>
            <option value="Processing" ${order.status === 'Processing' ? 'selected' : ''}>⚙️ Processing</option>
            <option value="Shipped" ${order.status === 'Shipped' ? 'selected' : ''}>🚚 Shipped</option>
            <option value="Delivered" ${order.status === 'Delivered' ? 'selected' : ''}>✅ Delivered</option>
            <option value="Cancelled" ${order.status === 'Cancelled' ? 'selected' : ''}>❌ Cancelled</option>
          </select>
        </td>

        <!-- Actions -->
        <td class="p-3.5 align-top text-right space-y-1">
          <button 
            onclick="viewAdminInvoice('${order.orderId}')" 
            title="ইনভয়েস দেখুন ও প্রিন্ট করুন"
            class="px-2.5 py-1 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg text-xs font-semibold inline-block">
            🧾 রসিদ
          </button>
          <br>
          <button 
            onclick="chatCustomerWhatsApp('${order.orderId}')" 
            title="কাস্টমারকে সরাসরি হোয়াটসঅ্যাপ করুন"
            class="px-2.5 py-1 bg-emerald-50 hover:bg-emerald-100 text-emerald-700 rounded-lg text-xs font-semibold inline-flex items-center gap-1">
            <span>💬 WhatsApp</span>
          </button>
          <br>
          <button 
            onclick="deleteOrder('${order.orderId}')" 
            title="অর্ডার ডিলিট করুন"
            class="text-[10px] text-rose-500 hover:text-rose-700 hover:underline">
            ডিলিট
          </button>
        </td>

      </tr>
    `;
  }).join('');
}

function renderPaymentBadge(payment) {
  if (!payment || payment.method === 'Cash on Delivery') {
    return `<span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-800">💵 COD</span>`;
  }
  if (payment.method === 'bKash') {
    return `<span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-pink-100 text-[#E2136E]">📱 bKash</span>`;
  }
  if (payment.method === 'Nagad') {
    return `<span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-orange-100 text-[#F7941D]">🟠 Nagad</span>`;
  }
  return `<span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-slate-100 text-slate-800">${payment.method}</span>`;
}

function renderPaymentDetails(payment) {
  if (!payment || payment.method === 'Cash on Delivery') {
    return `
      <div>
        <span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-800">💵 ক্যাশ অন ডেলিভারি</span>
        <div class="text-[10px] text-slate-400 mt-1">পণ্য পেয়ে মূল্য পরিশোধ করবে</div>
      </div>
    `;
  }

  const isBkash = payment.method === 'bKash';
  const colorClass = isBkash ? 'border-pink-200 bg-pink-50/60 text-pink-900' : 'border-orange-200 bg-orange-50/60 text-orange-900';

  return `
    <div class="p-2 rounded-xl border ${colorClass} text-xs space-y-1">
      <div class="font-bold flex items-center justify-between">
        <span>${isBkash ? '📱 bKash' : '🟠 Nagad'}</span>
        <span class="text-[9px] bg-white px-1.5 py-0.5 rounded border">ভেরিফাই করুন</span>
      </div>
      <div><strong>নম্বর:</strong> ${payment.senderNumber || 'দেওয়া হয়নি'}</div>
      <div class="font-mono text-[11px] bg-white p-1 rounded border">
        <strong>TrxID:</strong> <span class="font-black text-slate-900">${payment.trxId || 'N/A'}</span>
      </div>
    </div>
  `;
}

function renderStatusBadge(status) {
  const map = {
    'Pending': 'bg-amber-100 text-amber-800',
    'Processing': 'bg-blue-100 text-blue-800',
    'Shipped': 'bg-purple-100 text-purple-800',
    'Delivered': 'bg-emerald-100 text-emerald-800',
    'Cancelled': 'bg-rose-100 text-rose-800'
  };
  return `<span class="px-2.5 py-1 rounded-full text-[10px] font-bold ${map[status] || 'bg-slate-100 text-slate-700'}">${status}</span>`;
}

function getStatusSelectClass(status) {
  const map = {
    'Pending': 'bg-amber-50 text-amber-800 border-amber-200',
    'Processing': 'bg-blue-50 text-blue-800 border-blue-200',
    'Shipped': 'bg-purple-50 text-purple-800 border-purple-200',
    'Delivered': 'bg-emerald-50 text-emerald-800 border-emerald-200',
    'Cancelled': 'bg-rose-50 text-rose-800 border-rose-200'
  };
  return map[status] || 'bg-slate-50 text-slate-800 border-slate-200';
}

function updateOrderStatus(orderId, newStatus) {
  const order = adminState.orders.find(o => o.orderId === orderId);
  if (!order) return;

  order.status = newStatus;
  saveStoredOrders(adminState.orders);
  renderDashboard();
  renderOrdersTable();
  showToast(`✅ #${orderId} অর্ডারের স্ট্যাটাস "${newStatus}" করা হয়েছে`);
}

function deleteOrder(orderId) {
  if (!confirm(`আপনি কি নিশ্চিত যে #${orderId} অর্ডারটি মুছে ফেলতে চান?`)) return;

  adminState.orders = adminState.orders.filter(o => o.orderId !== orderId);
  adminState.filteredOrders = adminState.filteredOrders.filter(o => o.orderId !== orderId);
  saveStoredOrders(adminState.orders);
  renderDashboard();
  renderOrdersTable();
  showToast(`🗑️ #${orderId} অর্ডারটি সফলভাবে ডিলিট করা হয়েছে`);
}

function chatCustomerWhatsApp(orderId) {
  const order = adminState.orders.find(o => o.orderId === orderId);
  if (!order) return;

  let phone = order.customer.phone.replace(/[^0-9]/g, '');
  if (phone.startsWith('0')) {
    phone = '88' + phone;
  }

  const msg = `হ্যালো ${order.customer.name}! Eluno থেকে যোগাযোগ করা হচ্ছে আপনার অর্ডার #${order.orderId} সম্পর্কে।`;
  window.open(`https://wa.me/${phone}?text=${encodeURIComponent(msg)}`, '_blank');
}

// -------------------------------------------------------------
// TAB 3: Products Management
// -------------------------------------------------------------
function handleAdminProductSearch(query) {
  adminState.productSearchQuery = query.toLowerCase().trim();
  let list = [...adminState.products];

  if (adminState.productSearchQuery) {
    const q = adminState.productSearchQuery;
    list = list.filter(p => 
      p.name.toLowerCase().includes(q) ||
      (p.nameBn && p.nameBn.toLowerCase().includes(q)) ||
      (p.category && p.category.toLowerCase().includes(q))
    );
  }

  adminState.filteredProducts = list;
  renderProductsTable();
}

function renderProductsTable() {
  const tbody = document.getElementById('admin-products-tbody');
  if (!tbody) return;

  tbody.innerHTML = adminState.filteredProducts.map(p => {
    return `
      <tr class="hover:bg-slate-50/70 transition-colors">
        <td class="p-3.5">
          <img src="${p.image}" class="w-12 h-12 rounded-xl object-cover border border-slate-200" />
        </td>
        <td class="p-3.5">
          <div class="font-bold text-slate-800 text-xs">${p.nameBn || p.name}</div>
          <div class="text-[10px] text-slate-400">${p.name}</div>
          <div class="flex gap-1 mt-1">
            ${p.isBestSeller ? '<span class="px-1.5 py-0.2 bg-amber-100 text-amber-800 text-[9px] rounded font-bold">Best Seller</span>' : ''}
            ${p.isNew ? '<span class="px-1.5 py-0.2 bg-blue-100 text-blue-800 text-[9px] rounded font-bold">New</span>' : ''}
          </div>
        </td>
        <td class="p-3.5">
          <span class="px-2 py-0.5 rounded-md text-[10px] font-semibold bg-rose-50 text-[#FF758C] border border-rose-100">
            ${p.categoryName || p.category}
          </span>
        </td>
        <td class="p-3.5">
          <div class="font-black text-slate-900 text-xs">৳${p.price.toLocaleString()}</div>
          ${p.originalPrice ? `<div class="text-[10px] text-slate-400 line-through">৳${p.originalPrice.toLocaleString()}</div>` : ''}
        </td>
        <td class="p-3.5">
          <div class="text-[11px] text-slate-600 max-w-xs">
            ${p.sizes ? p.sizes.join(', ') : 'Standard'}
          </div>
        </td>
        <td class="p-3.5">
          <button 
            onclick="toggleProductStock(${p.id})"
            class="px-2.5 py-1 rounded-full text-[10px] font-bold ${p.inStock ? 'bg-emerald-100 text-emerald-800 hover:bg-emerald-200' : 'bg-rose-100 text-rose-800 hover:bg-rose-200'}">
            ${p.inStock ? '✓ In Stock' : '✕ Out of Stock'}
          </button>
        </td>
        <td class="p-3.5 text-right space-x-1">
          <button 
            onclick="openProductModal(${p.id})" 
            class="px-2.5 py-1 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg text-xs font-semibold">
            ✏️ এডিট
          </button>
          <button 
            onclick="deleteProduct(${p.id})" 
            class="px-2.5 py-1 bg-rose-50 hover:bg-rose-100 text-rose-600 rounded-lg text-xs font-semibold">
            🗑️ মুছুন
          </button>
        </td>
      </tr>
    `;
  }).join('');
}

function toggleProductStock(productId) {
  const product = adminState.products.find(p => p.id === productId);
  if (!product) return;

  product.inStock = !product.inStock;
  saveStoredProducts(adminState.products);
  renderProductsTable();
  showToast(`পণ্যটির স্টক স্ট্যাটাস পরিবর্তন করা হয়েছে`);
}

function deleteProduct(productId) {
  const product = adminState.products.find(p => p.id === productId);
  if (!confirm(`আপনি কি "${product.nameBn || product.name}" পণ্যটি মুছে ফেলতে চান?`)) return;

  adminState.products = adminState.products.filter(p => p.id !== productId);
  adminState.filteredProducts = adminState.filteredProducts.filter(p => p.id !== productId);
  saveStoredProducts(adminState.products);
  renderProductsTable();
  renderDashboard();
  showToast('🗑️ পণ্যটি সফলভাবে মুছে ফেলা হয়েছে');
}

// Product Add / Edit Modal
function openProductModal(productId = null) {
  adminState.editingProductId = productId;
  const modal = document.getElementById('product-modal');
  const title = document.getElementById('product-modal-title');
  const form = document.getElementById('product-form');

  form.reset();
  const prevBox = document.getElementById('image-preview-box');
  if (prevBox) prevBox.classList.add('hidden');

  if (productId) {
    title.textContent = 'পণ্যের তথ্য এডিট করুন';
    const product = adminState.products.find(p => p.id === productId);
    if (product) {
      document.getElementById('prod_id').value = product.id;
      document.getElementById('prod_nameBn').value = product.nameBn || '';
      document.getElementById('prod_name').value = product.name || '';
      document.getElementById('prod_category').value = product.category || 'newborn';
      document.getElementById('prod_price').value = product.price || '';
      document.getElementById('prod_originalPrice').value = product.originalPrice || '';
      document.getElementById('prod_sizes').value = product.sizes ? product.sizes.join(', ') : '';
      document.getElementById('prod_colors').value = product.colors ? product.colors.join(', ') : '';
      document.getElementById('prod_image').value = product.image || '';
      document.getElementById('prod_description').value = product.description || '';
      document.getElementById('prod_inStock').checked = product.inStock !== false;
      document.getElementById('prod_isBestSeller').checked = !!product.isBestSeller;
      document.getElementById('prod_isNew').checked = !!product.isNew;
      previewProductImage(product.image);
    }
  } else {
    title.textContent = 'নতুন প্রোডাক্ট যুক্ত করুন';
    document.getElementById('prod_id').value = '';
    document.getElementById('prod_inStock').checked = true;
  }

  if (modal) modal.classList.add('active');
}

function closeProductModal() {
  const modal = document.getElementById('product-modal');
  if (modal) modal.classList.remove('active');
}

function previewProductImage(url) {
  const box = document.getElementById('image-preview-box');
  const img = document.getElementById('image-preview-img');
  if (url && url.startsWith('http') && box && img) {
    img.src = url;
    box.classList.remove('hidden');
  } else if (box) {
    box.classList.add('hidden');
  }
}

function handleSaveProduct(e) {
  e.preventDefault();

  const id = document.getElementById('prod_id').value;
  const nameBn = document.getElementById('prod_nameBn').value.trim();
  const name = document.getElementById('prod_name').value.trim() || nameBn;
  const category = document.getElementById('prod_category').value;
  const price = parseInt(document.getElementById('prod_price').value, 10);
  const originalPrice = parseInt(document.getElementById('prod_originalPrice').value, 10) || null;
  const sizesRaw = document.getElementById('prod_sizes').value.trim();
  const colorsRaw = document.getElementById('prod_colors').value.trim();
  const image = document.getElementById('prod_image').value.trim();
  const description = document.getElementById('prod_description').value.trim();
  const inStock = document.getElementById('prod_inStock').checked;
  const isBestSeller = document.getElementById('prod_isBestSeller').checked;
  const isNew = document.getElementById('prod_isNew').checked;

  const sizes = sizesRaw ? sizesRaw.split(',').map(s => s.trim()).filter(Boolean) : ['Standard'];
  const colors = colorsRaw ? colorsRaw.split(',').map(c => c.trim()).filter(Boolean) : [];

  const catMap = {
    'newborn': 'Newborn Essentials',
    'toddler': 'Toddler & Kids',
    'toys': 'Toys & Keepsakes',
    'nursery': 'Nursery & Bedding',
    'giftbox': 'Gift Sets'
  };

  let discount = '';
  if (originalPrice && originalPrice > price) {
    const pct = Math.round(((originalPrice - price) / originalPrice) * 100);
    discount = `${pct}% OFF`;
  }

  if (id) {
    // Edit existing product
    const idx = adminState.products.findIndex(p => p.id === parseInt(id, 10));
    if (idx > -1) {
      adminState.products[idx] = {
        ...adminState.products[idx],
        name,
        nameBn,
        category,
        categoryName: catMap[category] || category,
        price,
        originalPrice,
        discount,
        sizes,
        colors,
        image,
        description,
        inStock,
        isBestSeller,
        isNew
      };
      showToast('✅ প্রোডাক্ট সফলভাবে আপডেট করা হয়েছে');
    }
  } else {
    // Create new product
    const newId = Date.now();
    const newProduct = {
      id: newId,
      name,
      nameBn,
      category,
      categoryName: catMap[category] || category,
      price,
      originalPrice,
      discount,
      rating: 5.0,
      reviewsCount: 1,
      isBestSeller,
      isNew,
      image,
      images: [image],
      sizes,
      colors,
      description,
      inStock
    };
    adminState.products.unshift(newProduct);
    showToast('🎉 নতুন প্রোডাক্ট সফলভাবে যুক্ত হয়েছে!');
  }

  saveStoredProducts(adminState.products);
  adminState.filteredProducts = [...adminState.products];
  renderProductsTable();
  renderDashboard();
  closeProductModal();
}

// -------------------------------------------------------------
// TAB: Store Settings
// -------------------------------------------------------------
function populateSettingsForm() {
  adminState.settings = getStoredSettings();
  const s = adminState.settings;
  const setEl = (id, val) => {
    const el = document.getElementById(id);
    if (el && val !== undefined) el.value = val;
  };

  setEl('set_store_name', s.storeName || 'Eluno');
  setEl('set_store_tagline', s.tagline || 'Made for Little Moments.');
  setEl('set_announcement', s.announcement || '');
  setEl('set_bkash', s.bkashNumber || '');
  setEl('set_nagad', s.nagadNumber || '');
  setEl('set_delivery_inside', s.deliveryInside !== undefined ? s.deliveryInside : 60);
  setEl('set_delivery_outside', s.deliveryOutside !== undefined ? s.deliveryOutside : 120);
  setEl('set_free_threshold', s.freeDeliveryThreshold !== undefined ? s.freeDeliveryThreshold : 2500);
  setEl('set_hotline', s.hotline || '');
  setEl('set_whatsapp', s.whatsapp || '');
  setEl('set_facebook', s.facebookUrl || '');
  setEl('set_instagram', s.instagramUrl || '');
  setEl('set_email', s.email || '');
  setEl('set_address', s.address || '');

  // Update current password status display
  const currentPinDisplay = document.getElementById('current-pin-display');
  if (currentPinDisplay) {
    const activePin = getStoredAdminPin();
    const isDefault = activePin === String(DEFAULT_SETTINGS.adminPin || '1234').trim();
    currentPinDisplay.textContent = isDefault ? '1234 (ডিফল্ট)' : '•••••••• (কাস্টম সংরক্ষিত)';
  }
}

function handleSaveSettings(e) {
  e.preventDefault();

  const getVal = id => document.getElementById(id)?.value.trim();

  // Check if user also provided an admin password in the store settings form
  const optionalPin = getVal('set_store_admin_pin');
  let pinUpdated = false;
  let newPinValue = '';

  if (optionalPin) {
    if (optionalPin.length < 3) {
      alert('⚠️ এডমিন পাসওয়ার্ড কমপক্ষে ৩ অক্ষরের হতে হবে!');
      return;
    }
    const pinSaveResult = saveStoredAdminPin(optionalPin);
    if (!pinSaveResult.ok) {
      alert('⚠️ ব্রাউজার স্টোরেজে পাসওয়ার্ড সংরক্ষণ করা যায়নি! অনুগ্রহ করে ব্রাউজারের প্রাইভেট/ইনকগনিটো মোড বন্ধ করে আবার চেষ্টা করুন।');
      return;
    }
    pinUpdated = true;
    newPinValue = pinSaveResult.pin;
  }

  const latestSettings = getStoredSettings();
  const updated = {
    ...latestSettings,
    storeName: getVal('set_store_name') || 'Eluno',
    tagline: getVal('set_store_tagline') || 'Made for Little Moments.',
    announcement: getVal('set_announcement'),
    bkashNumber: getVal('set_bkash'),
    nagadNumber: getVal('set_nagad'),
    deliveryInside: parseInt(getVal('set_delivery_inside'), 10) || 60,
    deliveryOutside: parseInt(getVal('set_delivery_outside'), 10) || 120,
    freeDeliveryThreshold: parseInt(getVal('set_free_threshold'), 10) || 2500,
    hotline: getVal('set_hotline'),
    whatsapp: getVal('set_whatsapp'),
    facebookUrl: getVal('set_facebook'),
    instagramUrl: getVal('set_instagram'),
    email: getVal('set_email'),
    address: getVal('set_address'),
    adminPin: pinUpdated ? newPinValue : getStoredAdminPin()
  };

  if (pinUpdated) {
    const pinInput = document.getElementById('set_store_admin_pin');
    if (pinInput) pinInput.value = '';
    const currentPinDisplay = document.getElementById('current-pin-display');
    if (currentPinDisplay) {
      const isDefault = newPinValue === String(DEFAULT_SETTINGS.adminPin || '1234').trim();
      currentPinDisplay.textContent = isDefault ? '1234 (ডিফল্ট)' : '•••••••• (কাস্টম সংরক্ষিত)';
    }
  }

  adminState.settings = updated;
  const saveResult = saveStoredSettings(updated);
  if (!saveResult.ok) {
    const extraMsg = saveResult.isQuotaError
      ? 'ব্রাউজারের স্টোরেজ পূর্ণ হয়ে গেছে (সম্ভবত বড় ছবি আপলোড করার কারণে)। অনুগ্রহ করে ছবির URL ব্যবহার করুন।'
      : 'দোকান সেটিংস ব্রাউজারে সেভ করা যায়নি।';
    alert(`⚠️ ${extraMsg}${pinUpdated ? ' তবে নতুন এডমিন পাসওয়ার্ডটি আলাদাভাবে সফলভাবে সেভ হয়েছে!' : ''}`);
    return;
  }

  // Build details list for the popup
  const details = [
    `<div><strong>দোকানের নাম:</strong> ${escapeHtml(updated.storeName)}</div>`,
    `<div><strong>ট্যাগলাইন:</strong> ${escapeHtml(updated.tagline)}</div>`,
    updated.bkashNumber ? `<div><strong>বিকাশ নম্বর:</strong> ${escapeHtml(updated.bkashNumber)}</div>` : '',
    updated.nagadNumber ? `<div><strong>নগদ নম্বর:</strong> ${escapeHtml(updated.nagadNumber)}</div>` : '',
    `<div><strong>ডেলিভারি চার্জ:</strong> ঢাকার ভেতরে ৳${updated.deliveryInside}, ঢাকার বাইরে ৳${updated.deliveryOutside}</div>`,
    updated.freeDeliveryThreshold ? `<div><strong>ফ্রি ডেলিভারি:</strong> ৳${updated.freeDeliveryThreshold} এর বেশি শপিংয়ে</div>` : '',
    updated.hotline ? `<div><strong>হটলাইন:</strong> ${escapeHtml(updated.hotline)}</div>` : '',
    updated.email ? `<div><strong>ইমেইল:</strong> ${escapeHtml(updated.email)}</div>` : '',
    pinUpdated ? `<div class="text-emerald-700 font-bold bg-emerald-50 p-2 rounded-xl mt-2 border border-emerald-200">🔐 নতুন পাসওয়ার্ড: ${escapeHtml(newPinValue)} (সফলভাবে আপডেট হয়েছে)</div>` : ''
  ].filter(Boolean).join('');

  showSaveSuccessModal(
    'দোকান ও পেমেন্ট সেটিংস সফলভাবে সংরক্ষিত হয়েছে!',
    'আপনার দেওয়া সমস্ত তথ্য সফলভাবে লোকাল মেমোরিতে সেভ হয়েছে এবং মূল ওয়েবসাইটে লাইভ আপডেট হয়েছে।',
    details
  );

  showToast('💾 দোকান ও পেমেন্ট সেটিংস সফলভাবে সেভ করা হয়েছে!');
}

function handleChangeAdminPassword(e) {
  e.preventDefault();
  const newPass = document.getElementById('new_admin_password')?.value.trim();
  const confirmPass = document.getElementById('confirm_admin_password')?.value.trim();
  const errEl = document.getElementById('pwd_change_error');
  const okEl = document.getElementById('pwd_change_success');

  if (errEl) errEl.classList.add('hidden');
  if (okEl) okEl.classList.add('hidden');

  if (!newPass) {
    if (errEl) {
      errEl.textContent = '⚠️ অনুগ্রহ করে একটি নতুন পাসওয়ার্ড লিখুন!';
      errEl.classList.remove('hidden');
    }
    return;
  }

  if (newPass.length < 3) {
    if (errEl) {
      errEl.textContent = '⚠️ পাসওয়ার্ড কমপক্ষে ৩ অক্ষরের হতে হবে!';
      errEl.classList.remove('hidden');
    }
    return;
  }

  if (newPass !== confirmPass) {
    if (errEl) {
      errEl.textContent = '⚠️ দুই পাসওয়ার্ড মেলেনি! অনুগ্রহ করে নিশ্চিতকরণ ঘরে হুবহু একই পাসওয়ার্ড দিন।';
      errEl.classList.remove('hidden');
    }
    return;
  }

  // Save in dedicated key and verify immediately by reading back from localStorage
  const pinResult = saveStoredAdminPin(newPass);
  if (!pinResult.ok) {
    if (errEl) {
      errEl.textContent = '⚠️ ব্রাউজার স্টোরেজে নতুন পাসওয়ার্ড সংরক্ষণ করা যায়নি! অনুগ্রহ করে সাইটের স্টোরেজ/কুকি অনুমতি চালু করুন অথবা অন্য ব্রাউজারে চেষ্টা করুন।';
      errEl.classList.remove('hidden');
    }
    return;
  }

  adminState.settings = {
    ...adminState.settings,
    adminPin: pinResult.pin
  };

  // Clear inputs
  const input1 = document.getElementById('new_admin_password');
  const input2 = document.getElementById('confirm_admin_password');
  if (input1) input1.value = '';
  if (input2) input2.value = '';

  const currentPinDisplay = document.getElementById('current-pin-display');
  if (currentPinDisplay) {
    const isDefault = pinResult.pin === String(DEFAULT_SETTINGS.adminPin || '1234').trim();
    currentPinDisplay.textContent = isDefault ? '1234 (ডিফল্ট)' : '•••••••• (কাস্টম সংরক্ষিত)';
  }

  if (okEl) {
    okEl.innerHTML = `✅ নতুন পাসওয়ার্ড এই ব্রাউজারে সফলভাবে সেভ ও যাচাই করা হয়েছে!${!pinResult.settingsSynced ? ' (নোট: ব্রাউজারে বড় ছবির কারণে অন্যান্য সেটিংসের সাথে সিঙ্ক হয়নি, তবে পাসওয়ার্ড আলাদাভাবে নিরাপদে সংরক্ষিত হয়েছে।)' : ''}`;
    okEl.classList.remove('hidden');
  }

  // Show the password success popup modal!
  const pwdDisplay = document.getElementById('new-password-display');
  if (pwdDisplay) pwdDisplay.textContent = pinResult.pin;

  const modal = document.getElementById('password-success-modal');
  if (modal) modal.classList.remove('hidden');

  showToast('🔐 নতুন এডমিন পাসওয়ার্ড সফলভাবে সংরক্ষিত হয়েছে!');
}

// -------------------------------------------------------------
// Toast & Modal Notification System
// -------------------------------------------------------------
function showToast(message) {
  let container = document.getElementById('toast-container');
  if (!container) {
    container = document.createElement('div');
    container.id = 'toast-container';
    document.body.appendChild(container);
  }

  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.innerHTML = `
    <span class="text-sm">🌸</span>
    <span class="flex-1 text-xs font-semibold">${message}</span>
  `;

  container.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateY(15px)';
    setTimeout(() => toast.remove(), 300);
  }, 3200);
}

function showSaveSuccessModal(title, desc, detailsHtml) {
  const modal = document.getElementById('save-success-modal');
  const titleEl = document.getElementById('save-modal-title');
  const descEl = document.getElementById('save-modal-desc');
  const detailsEl = document.getElementById('save-modal-details');

  if (titleEl && title) titleEl.textContent = title;
  if (descEl && desc) descEl.textContent = desc;
  if (detailsEl) {
    if (detailsHtml) {
      detailsEl.innerHTML = detailsHtml;
      detailsEl.classList.remove('hidden');
    } else {
      detailsEl.classList.add('hidden');
    }
  }

  if (modal) modal.classList.remove('hidden');
}

function closeSaveSuccessModal() {
  const modal = document.getElementById('save-success-modal');
  if (modal) modal.classList.add('hidden');
}

function closePasswordSuccessModal() {
  const modal = document.getElementById('password-success-modal');
  if (modal) modal.classList.add('hidden');
}

function escapeHtml(str) {
  if (!str) return '';
  return String(str).replace(/[&<>"']/g, c => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  }[c]));
}

// -------------------------------------------------------------
// Image Upload & Media Management Engine
// -------------------------------------------------------------
function handleImageFileUpload(e, inputId, previewId) {
  const file = e.target.files && e.target.files[0];
  if (!file) return;
  if (!file.type.startsWith('image/')) {
    showToast('⚠️ অনুগ্রহ করে একটি সঠিক ছবি (JPG, PNG, WebP) নির্বাচন করুন');
    return;
  }
  const reader = new FileReader();
  reader.onload = function(evt) {
    const base64Data = evt.target.result;
    const inputEl = document.getElementById(inputId);
    const prevEl = document.getElementById(previewId);
    if (inputEl) inputEl.value = base64Data;
    if (prevEl) prevEl.src = base64Data;
    showToast('✅ ছবিটি সফলভাবে যুক্ত হয়েছে! স্থায়ী করতে নিচে "সেভ করুন" চাপুন।');
  };
  reader.readAsDataURL(file);
}

function updateLiveImagePreview(inputId, previewId) {
  const val = document.getElementById(inputId)?.value.trim();
  const prevEl = document.getElementById(previewId);
  if (prevEl && val) {
    prevEl.src = val;
  }
}

// -------------------------------------------------------------
// TAB: Website Content, Typography & Texts Manager
// -------------------------------------------------------------
function updateSpecificTypographyPreview() {
  const getVal = id => document.getElementById(id)?.value;

  const headingFont = getVal('cnt_heading_font') || 'Quicksand';
  const headingSize = getVal('cnt_heading_size') || '100%';
  const prodTitleFont = getVal('cnt_prod_title_font') || 'Hind Siliguri';
  const prodTitleSize = getVal('cnt_prod_title_size') || '0.875rem';
  const priceFont = getVal('cnt_price_font') || 'Quicksand';
  const priceSize = getVal('cnt_price_size') || '1.15rem';
  const bodyFont = getVal('cnt_body_font') || 'Hind Siliguri';
  const bodySize = getVal('cnt_body_size') || '0.85rem';
  const baseScale = getVal('cnt_base_font_scale') || 'normal';

  // Preview elements inside admin simulation card
  const prevHeading = document.getElementById('prev-heading-el');
  const prevProdTitle = document.getElementById('prev-prod-title-el');
  const prevPrice = document.getElementById('prev-price-el');
  const prevBody = document.getElementById('prev-body-el');

  if (prevHeading) {
    prevHeading.style.fontFamily = `'${headingFont}', sans-serif`;
    prevHeading.style.fontSize = `calc(1.125rem * (${headingSize} / 100))`;
  }
  if (prevProdTitle) {
    prevProdTitle.style.fontFamily = `'${prodTitleFont}', sans-serif`;
    prevProdTitle.style.fontSize = prodTitleSize;
  }
  if (prevPrice) {
    prevPrice.style.fontFamily = `'${priceFont}', sans-serif`;
    prevPrice.style.fontSize = priceSize;
  }
  if (prevBody) {
    prevBody.style.fontFamily = `'${bodyFont}', sans-serif`;
    prevBody.style.fontSize = bodySize;
  }

  // Dynamically update document variables
  document.documentElement.style.setProperty('--font-heading', `'${headingFont}', sans-serif`);
  document.documentElement.style.setProperty('--size-heading', headingSize);
  document.documentElement.style.setProperty('--font-product-title', `'${prodTitleFont}', sans-serif`);
  document.documentElement.style.setProperty('--size-product-title', prodTitleSize);
  document.documentElement.style.setProperty('--font-price', `'${priceFont}', sans-serif`);
  document.documentElement.style.setProperty('--size-price', priceSize);
  document.documentElement.style.setProperty('--font-body', `'${bodyFont}', sans-serif`);
  document.documentElement.style.setProperty('--size-body', bodySize);

  const sizeMap = { 'small': '92%', 'normal': '100%', 'medium': '108%', 'large': '116%' };
  document.documentElement.style.setProperty('--base-font-size', sizeMap[baseScale] || '100%');
}

function populateContentForm() {
  const s = adminState.settings;
  const setEl = (id, val) => {
    const el = document.getElementById(id);
    if (el && val !== undefined) el.value = val;
  };

  // Typography controls
  setEl('cnt_heading_font', s.headingFont || 'Quicksand');
  setEl('cnt_heading_size', s.headingSize || '100%');
  setEl('cnt_prod_title_font', s.productTitleFont || 'Hind Siliguri');
  setEl('cnt_prod_title_size', s.productTitleSize || '0.875rem');
  setEl('cnt_price_font', s.priceFont || 'Quicksand');
  setEl('cnt_price_size', s.priceSize || '1.15rem');
  setEl('cnt_body_font', s.bodyFont || 'Hind Siliguri');
  setEl('cnt_body_size', s.bodySize || '0.85rem');
  setEl('cnt_base_font_scale', s.fontSizeScale || 'normal');

  // Images & Previews
  setEl('cnt_store_logo', s.storeLogo || 'assets/logo.jpg');
  const prevLogo = document.getElementById('prev_store_logo');
  if (prevLogo) prevLogo.src = s.storeLogo || 'assets/logo.jpg';

  setEl('cnt_hero_image', s.heroImage || 'https://images.unsplash.com/photo-1519689680058-324335c77eba?auto=format&fit=crop&w=800&q=80');
  const prevHero = document.getElementById('prev_hero_image');
  if (prevHero) prevHero.src = s.heroImage || 'https://images.unsplash.com/photo-1519689680058-324335c77eba?auto=format&fit=crop&w=800&q=80';

  setEl('cnt_promo_banner_img', s.promoBannerImage || 'https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?auto=format&fit=crop&w=1200&q=80');
  const prevPromo = document.getElementById('prev_promo_banner_img');
  if (prevPromo) prevPromo.src = s.promoBannerImage || 'https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?auto=format&fit=crop&w=1200&q=80';

  // Hero Texts
  setEl('cnt_hero_badge', s.heroBadge || '✨ Little Moments, Big Love');
  setEl('cnt_hero_title', s.heroTitle || 'শিশুর প্রথম হাসি আর প্রতিটি মিষ্টি মুহূর্তের পরম যত্ন।');
  setEl('cnt_hero_subtitle', s.heroSubtitle || '১০০% সার্টিফাইড অর্গানিক কটন বেবি পোশাক, প্রাকৃতিক কাঠের মন্টেসরি খেলনা ও প্রিমিয়াম গিফট হ্যাম্পার—যা আপনার ছোট্ট সোনামণিকে দেবে অতুলনীয় আরাম ও নিরাপদ ভালোবাসা।');
  setEl('cnt_hero_btn1', s.heroBtn1 || 'কালেকশন দেখুন');
  setEl('cnt_hero_btn2', s.heroBtn2 || '🎁 বেবি গিফট বক্স');

  // Promo Banner Texts
  setEl('cnt_promo_badge', s.promoBannerBadge || '🔥 এক্সক্লুসিভ বেবি অফার');
  setEl('cnt_promo_title', s.promoBannerTitle || 'নবজাতকের জন্য আরামদায়ক অর্গানিক গিফট কম্বো');
  setEl('cnt_promo_sub', s.promoBannerSubtitle || 'আজই অর্ডার করলে পাচ্ছেন বিশেষ ছাড় ও ফ্রি গিফট বক্স প্যাকেজিং সুবিধা!');
  setEl('cnt_promo_btn', s.promoBannerBtn || 'অফারটি লুফে নিন');

  // Catalog Headings
  setEl('cnt_catalog_badge', s.catalogBadge || '🌸 আমাদের স্পেশাল কালেকশন');
  setEl('cnt_catalog_title', s.catalogTitle || 'আপনার সোনামণির জন্য সেরা পণ্যটি বেছে নিন');
  setEl('cnt_catalog_subtitle', s.catalogSubtitle || 'নবজাতক থেকে ৫ বছর বয়সী বাচ্চাদের জন্য প্রিমিয়াম ড্রেস, মন্টেসরি খেলনা ও উপহার সামগ্রী');

  // Footer About
  setEl('cnt_footer_about', s.footerAbout || 'শিশুর সংবেদনশীল ত্বকের জন্য পরম যত্ন ও প্রিমিয়াম ভালোবাসার স্পর্শ। প্রতিটি মিষ্টি মুহূর্ত আনন্দময় হোক।');

  updateSpecificTypographyPreview();
}

function renderFaqAdminList() {
  const container = document.getElementById('faq-admin-list');
  if (!container) return;

  if (!adminState.faqs || adminState.faqs.length === 0) {
    container.innerHTML = `
      <div class="p-4 bg-white rounded-xl text-center text-slate-400 text-xs">
        কোনো প্রশ্ন-উত্তর নেই। নতুন প্রশ্ন যুক্ত করতে উপরের বাটনে ক্লিক করুন।
      </div>
    `;
    return;
  }

  container.innerHTML = adminState.faqs.map((faq, index) => `
    <div class="p-3.5 rounded-xl bg-white border border-slate-200/80 space-y-2 relative group shadow-2xs">
      <div class="flex items-center justify-between">
        <span class="text-[11px] font-bold text-slate-700">প্রশ্ন #${index + 1}</span>
        <button type="button" onclick="deleteFaqRow(${index})" class="text-rose-500 hover:text-rose-700 text-xs font-bold p-1">
          মুছুন ✕
        </button>
      </div>
      <div>
        <input 
          type="text" 
          value="${(faq.q || '').replace(/"/g, '&quot;')}" 
          oninput="adminState.faqs[${index}].q = this.value"
          placeholder="প্রশ্ন লিখুন..." 
          class="w-full px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-lg text-xs font-bold focus:ring-1 focus:ring-[#FF758C] focus:bg-white"
        />
      </div>
      <div>
        <textarea 
          rows="2" 
          oninput="adminState.faqs[${index}].a = this.value"
          placeholder="উত্তর লিখুন..." 
          class="w-full px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-lg text-xs focus:ring-1 focus:ring-[#FF758C] focus:bg-white"
        >${faq.a || ''}</textarea>
      </div>
    </div>
  `).join('');
}

function addNewFaqRow() {
  if (!adminState.faqs) adminState.faqs = [];
  adminState.faqs.push({ q: 'নতুন প্রশ্ন এখানে লিখুন', a: 'এই প্রশ্নের বিস্তারিত উত্তর এখানে লিখুন...' });
  renderFaqAdminList();
}

function deleteFaqRow(index) {
  if (confirm('আপনি কি এই FAQ প্রশ্নটি মুছে ফেলতে চান?')) {
    adminState.faqs.splice(index, 1);
    renderFaqAdminList();
  }
}

function handleSaveContent(e) {
  e.preventDefault();

  const getVal = id => document.getElementById(id)?.value.trim();

  const latestSettings = getStoredSettings();
  const updated = {
    ...latestSettings,
    adminPin: getStoredAdminPin(),
    // Specific Element Typography
    headingFont: getVal('cnt_heading_font') || 'Quicksand',
    headingSize: getVal('cnt_heading_size') || '100%',
    productTitleFont: getVal('cnt_prod_title_font') || 'Hind Siliguri',
    productTitleSize: getVal('cnt_prod_title_size') || '0.875rem',
    priceFont: getVal('cnt_price_font') || 'Quicksand',
    priceSize: getVal('cnt_price_size') || '1.15rem',
    bodyFont: getVal('cnt_body_font') || 'Hind Siliguri',
    bodySize: getVal('cnt_body_size') || '0.85rem',
    fontSizeScale: getVal('cnt_base_font_scale') || 'normal',

    // Non-Product Images
    storeLogo: getVal('cnt_store_logo') || 'assets/logo.jpg',
    heroImage: getVal('cnt_hero_image') || 'https://images.unsplash.com/photo-1519689680058-324335c77eba?auto=format&fit=crop&w=800&q=80',
    promoBannerImage: getVal('cnt_promo_banner_img') || 'https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?auto=format&fit=crop&w=1200&q=80',

    // Hero Texts
    heroBadge: getVal('cnt_hero_badge'),
    heroTitle: getVal('cnt_hero_title'),
    heroSubtitle: getVal('cnt_hero_subtitle'),
    heroBtn1: getVal('cnt_hero_btn1'),
    heroBtn2: getVal('cnt_hero_btn2'),

    // Promo Banner Texts
    promoBannerBadge: getVal('cnt_promo_badge'),
    promoBannerTitle: getVal('cnt_promo_title'),
    promoBannerSubtitle: getVal('cnt_promo_sub'),
    promoBannerBtn: getVal('cnt_promo_btn'),

    // Catalog & Footer
    catalogBadge: getVal('cnt_catalog_badge'),
    catalogTitle: getVal('cnt_catalog_title'),
    catalogSubtitle: getVal('cnt_catalog_subtitle'),
    footerAbout: getVal('cnt_footer_about'),

    faqs: adminState.faqs || []
  };

  adminState.settings = updated;
  const saveResult = saveStoredSettings(updated);
  if (!saveResult.ok) {
    const msg = saveResult.isQuotaError
      ? '⚠️ ব্রাউজার স্টোরেজ পূর্ণ হয়ে গেছে (আপলোড করা ছবি খুব বড় হতে পারে)। অনুগ্রহ করে ছবির URL দিন অথবা ছোট ছবি আপলোড করুন।'
      : '⚠️ লেখা, ছবি ও ফন্ট সেটিংস সেভ করা যায়নি।';
    alert(msg);
    return;
  }
  updateSpecificTypographyPreview();

  showSaveSuccessModal(
    'লেখা, ছবি ও ফন্ট সেটিংস সফলভাবে সংরক্ষিত হয়েছে!',
    'আপনার ওয়েবসাইটের নির্বাচিত ফন্ট, ফন্ট সাইজ, লোগো, ব্যানার ও লেখার পরিবর্তনগুলো সফলভাবে ব্রাউজারে সেভ করা হয়েছে এবং ওয়েবসাইটে লাইভ আপডেট কার্যকর হয়েছে।',
    `<div><strong>হেডিং ফন্ট:</strong> ${escapeHtml(updated.headingFont)} (সাইজ: ${escapeHtml(updated.headingSize)})</div>
     <div><strong>প্রোডাক্ট নাম ফন্ট:</strong> ${escapeHtml(updated.productTitleFont)} (সাইজ: ${escapeHtml(updated.productTitleSize)})</div>
     <div><strong>মূল্য/প্রাইস ফন্ট:</strong> ${escapeHtml(updated.priceFont)} (সাইজ: ${escapeHtml(updated.priceSize)})</div>
     <div><strong>বডি টেক্সট ফন্ট:</strong> ${escapeHtml(updated.bodyFont)} (সাইজ: ${escapeHtml(updated.bodySize)})</div>`
  );

  showToast('💾 সমস্ত লেখা, ছবি ও ফন্ট সেটিংস সফলভাবে সেভ করা হয়েছে!');
}

// =============================================================
// TAB: Reports & Analytics Feature Engine
// =============================================================
let reportFilterState = {
  dateShortcut: 'all',
  fromDate: '',
  toDate: '',
  status: 'all',
  payment: 'all'
};

function setReportDateFilter(shortcut) {
  reportFilterState.dateShortcut = shortcut;
  document.querySelectorAll('.rep-date-pill').forEach(p => {
    p.className = 'rep-date-pill px-2.5 py-1 text-[11px] font-bold rounded-lg border border-slate-200 hover:border-[#FF758C] hover:text-[#FF758C] transition-colors';
  });
  const activePill = document.getElementById(`rep-pill-${shortcut}`);
  if (activePill) {
    activePill.className = 'rep-date-pill active px-2.5 py-1 text-[11px] font-bold rounded-lg bg-rose-50 text-[#FF758C] border border-rose-200';
  }

  const fromInput = document.getElementById('rep-date-from');
  const toInput = document.getElementById('rep-date-to');
  const today = new Date();
  const formatYMD = d => {
    const year = d.getFullYear();
    const month = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  };

  if (shortcut === 'today') {
    const ymd = formatYMD(today);
    if (fromInput) fromInput.value = ymd;
    if (toInput) toInput.value = ymd;
    reportFilterState.fromDate = ymd;
    reportFilterState.toDate = ymd;
  } else if (shortcut === '7days') {
    const d7 = new Date(today.getTime() - 7 * 86400000);
    const fromStr = formatYMD(d7);
    const toStr = formatYMD(today);
    if (fromInput) fromInput.value = fromStr;
    if (toInput) toInput.value = toStr;
    reportFilterState.fromDate = fromStr;
    reportFilterState.toDate = toStr;
  } else if (shortcut === 'month') {
    const firstDay = new Date(today.getFullYear(), today.getMonth(), 1);
    const fromStr = formatYMD(firstDay);
    const toStr = formatYMD(today);
    if (fromInput) fromInput.value = fromStr;
    if (toInput) toInput.value = toStr;
    reportFilterState.fromDate = fromStr;
    reportFilterState.toDate = toStr;
  } else if (shortcut === 'all') {
    if (fromInput) fromInput.value = '';
    if (toInput) toInput.value = '';
    reportFilterState.fromDate = '';
    reportFilterState.toDate = '';
  }

  renderReportsView();
}

function applyReportFilters() {
  const fromVal = document.getElementById('rep-date-from')?.value;
  const toVal = document.getElementById('rep-date-to')?.value;
  const statusVal = document.getElementById('rep-status-filter')?.value || 'all';
  const paymentVal = document.getElementById('rep-payment-filter')?.value || 'all';

  reportFilterState.fromDate = fromVal || '';
  reportFilterState.toDate = toVal || '';
  reportFilterState.status = statusVal;
  reportFilterState.payment = paymentVal;

  renderReportsView();
}

function getFilteredReportOrders() {
  const allOrders = adminState.orders || [];
  return allOrders.filter(order => {
    // 1. Status Filter
    if (reportFilterState.status !== 'all' && order.status !== reportFilterState.status) {
      return false;
    }

    // 2. Payment Filter
    if (reportFilterState.payment !== 'all') {
      const pMethod = order.payment && (order.payment.method || '').toLowerCase();
      if (pMethod !== reportFilterState.payment.toLowerCase()) {
        return false;
      }
    }

    // 3. Date Range Filter
    if (reportFilterState.fromDate || reportFilterState.toDate) {
      const orderTs = order.timestamp || Date.now();
      const orderDateObj = new Date(orderTs);
      orderDateObj.setHours(0, 0, 0, 0);

      if (reportFilterState.fromDate) {
        const fromDateObj = new Date(reportFilterState.fromDate);
        fromDateObj.setHours(0, 0, 0, 0);
        if (orderDateObj < fromDateObj) return false;
      }

      if (reportFilterState.toDate) {
        const toDateObj = new Date(reportFilterState.toDate);
        toDateObj.setHours(23, 59, 59, 999);
        if (orderDateObj > toDateObj) return false;
      }
    }

    return true;
  });
}

function renderReportsView() {
  const orders = getFilteredReportOrders();

  // 1. Aggregate KPI Metrics
  const totalOrders = orders.length;
  const validOrders = orders.filter(o => o.status !== 'Cancelled');
  const deliveredOrders = orders.filter(o => o.status === 'Delivered');
  const processingOrders = orders.filter(o => o.status === 'Processing');
  const pendingOrders = orders.filter(o => o.status === 'Pending');
  const cancelledOrders = orders.filter(o => o.status === 'Cancelled');

  const totalRevenue = validOrders.reduce((sum, o) => sum + (o.grandTotal || 0), 0);
  const totalDeliveryFees = validOrders.reduce((sum, o) => sum + (o.delivery || 0), 0);
  const averageOrderValue = validOrders.length > 0 ? Math.round(totalRevenue / validOrders.length) : 0;
  
  let totalItemsSold = 0;
  validOrders.forEach(o => {
    (o.items || []).forEach(it => {
      totalItemsSold += (it.quantity || 1);
    });
  });

  const deliveredRate = totalOrders > 0 ? Math.round((deliveredOrders.length / totalOrders) * 100) : 0;

  // Set KPI Cards
  const revEl = document.getElementById('rep-stat-revenue');
  const ordEl = document.getElementById('rep-stat-orders');
  const delivEl = document.getElementById('rep-stat-delivery');
  const aovEl = document.getElementById('rep-stat-aov');
  const rateEl = document.getElementById('rep-stat-delivered-rate');
  const itemsSoldEl = document.getElementById('rep-stat-items-sold');
  const badgeEl = document.getElementById('rep-orders-count-badge');

  if (revEl) revEl.textContent = `৳${totalRevenue.toLocaleString()}`;
  if (ordEl) ordEl.textContent = `${totalOrders}টি`;
  if (delivEl) delivEl.textContent = `৳${totalDeliveryFees.toLocaleString()}`;
  if (aovEl) aovEl.textContent = `৳${averageOrderValue.toLocaleString()}`;
  if (rateEl) rateEl.textContent = `${deliveredRate}% ডেলিভার্ড রেট (${deliveredOrders.length}টি সফল)`;
  if (itemsSoldEl) itemsSoldEl.textContent = `মোট ${totalItemsSold}টি পণ্য বিক্রিত`;
  if (badgeEl) badgeEl.textContent = `${totalOrders}টি অর্ডার ফিল্টার্ড`;

  // 2. Status Breakdown
  const stDel = document.getElementById('rep-status-delivered');
  const stProc = document.getElementById('rep-status-processing');
  const stPend = document.getElementById('rep-status-pending');
  const stCanc = document.getElementById('rep-status-cancelled');
  if (stDel) stDel.textContent = `${deliveredOrders.length}টি`;
  if (stProc) stProc.textContent = `${processingOrders.length}টি`;
  if (stPend) stPend.textContent = `${pendingOrders.length}টি`;
  if (stCanc) stCanc.textContent = `${cancelledOrders.length}টি`;

  // 3. Payment Method Distribution
  const codOrders = validOrders.filter(o => (o.payment?.method || '').toLowerCase() === 'cod');
  const bkashOrders = validOrders.filter(o => (o.payment?.method || '').toLowerCase() === 'bkash');
  const nagadOrders = validOrders.filter(o => (o.payment?.method || '').toLowerCase() === 'nagad');

  const codTotal = codOrders.reduce((s, o) => s + (o.grandTotal || 0), 0);
  const bkashTotal = bkashOrders.reduce((s, o) => s + (o.grandTotal || 0), 0);
  const nagadTotal = nagadOrders.reduce((s, o) => s + (o.grandTotal || 0), 0);

  const codPercent = totalRevenue > 0 ? Math.round((codTotal / totalRevenue) * 100) : 0;
  const bkashPercent = totalRevenue > 0 ? Math.round((bkashTotal / totalRevenue) * 100) : 0;
  const nagadPercent = totalRevenue > 0 ? Math.round((nagadTotal / totalRevenue) * 100) : 0;

  const codAmountEl = document.getElementById('rep-cod-amount');
  const codBarEl = document.getElementById('rep-cod-bar');
  if (codAmountEl) codAmountEl.textContent = `৳${codTotal.toLocaleString()} (${codPercent}%) - ${codOrders.length}টি`;
  if (codBarEl) codBarEl.style.width = `${codPercent}%`;

  const bkashAmountEl = document.getElementById('rep-bkash-amount');
  const bkashBarEl = document.getElementById('rep-bkash-bar');
  if (bkashAmountEl) bkashAmountEl.textContent = `৳${bkashTotal.toLocaleString()} (${bkashPercent}%) - ${bkashOrders.length}টি`;
  if (bkashBarEl) bkashBarEl.style.width = `${bkashPercent}%`;

  const nagadAmountEl = document.getElementById('rep-nagad-amount');
  const nagadBarEl = document.getElementById('rep-nagad-bar');
  if (nagadAmountEl) nagadAmountEl.textContent = `৳${nagadTotal.toLocaleString()} (${nagadPercent}%) - ${nagadOrders.length}টি`;
  if (nagadBarEl) nagadBarEl.style.width = `${nagadPercent}%`;

  // 4. Top Selling Products Aggregation
  const productSalesMap = {};
  validOrders.forEach(o => {
    (o.items || []).forEach(it => {
      const pid = it.id || it.name;
      if (!productSalesMap[pid]) {
        productSalesMap[pid] = {
          name: it.nameBn || it.name,
          category: it.categoryName || 'বেবি কালেকশন',
          image: it.image || 'assets/logo.jpg',
          unitsSold: 0,
          revenue: 0
        };
      }
      productSalesMap[pid].unitsSold += (it.quantity || 1);
      productSalesMap[pid].revenue += ((it.price || 0) * (it.quantity || 1));
    });
  });

  const topProducts = Object.values(productSalesMap).sort((a, b) => b.unitsSold - a.unitsSold);
  const topProdTbody = document.getElementById('rep-top-products-tbody');
  if (topProdTbody) {
    if (topProducts.length === 0) {
      topProdTbody.innerHTML = `
        <tr><td colspan="4" class="p-6 text-center text-slate-400">এই ফিল্টারে কোনো বিক্রিত পণ্য পাওয়া যায়নি।</td></tr>
      `;
    } else {
      topProdTbody.innerHTML = topProducts.map((p, idx) => `
        <tr class="hover:bg-slate-50 transition-colors">
          <td class="p-2.5 flex items-center gap-2.5">
            <span class="w-5 text-center font-bold text-slate-400 text-[10px]">#${idx + 1}</span>
            <img src="${p.image}" class="w-8 h-8 rounded-lg object-cover border border-slate-200" onerror="this.src='assets/logo.jpg'" />
            <span class="font-bold text-slate-800">${p.name}</span>
          </td>
          <td class="p-2.5 text-slate-500">${p.category}</td>
          <td class="p-2.5 text-center font-extrabold text-slate-800">${p.unitsSold} পিস</td>
          <td class="p-2.5 text-right font-black text-[#FF758C]">৳${p.revenue.toLocaleString()}</td>
        </tr>
      `).join('');
    }
  }

  // 5. Detailed Orders Breakdown Table
  const ordersTbody = document.getElementById('rep-orders-tbody');
  if (ordersTbody) {
    if (orders.length === 0) {
      ordersTbody.innerHTML = `
        <tr><td colspan="6" class="p-8 text-center text-slate-400">নির্দিষ্ট ফিল্টারের মধ্যে কোনো অর্ডার পাওয়া যায়নি।</td></tr>
      `;
    } else {
      ordersTbody.innerHTML = orders.map(order => {
        const totalQty = (order.items || []).reduce((s, it) => s + (it.quantity || 1), 0);
        return `
          <tr class="hover:bg-slate-50/70 transition-colors">
            <td class="p-3">
              <div class="font-black text-slate-900">#${order.orderId}</div>
              <div class="text-[10px] text-slate-400 mt-0.5">${order.orderDate} ${order.orderTime || ''}</div>
            </td>
            <td class="p-3">
              <div class="font-bold text-slate-800">${order.customer?.name || 'গ্রাহক'}</div>
              <div class="text-[11px] text-[#FF758C] font-semibold">${order.customer?.phone || ''}</div>
            </td>
            <td class="p-3">
              <div class="font-semibold text-slate-700">${totalQty}টি পণ্য</div>
              <div class="text-[10px] text-slate-400 truncate max-w-[140px]">${(order.items || []).map(it => it.nameBn || it.name).join(', ')}</div>
            </td>
            <td class="p-3">
              ${renderPaymentBadge(order.payment)}
              ${order.payment?.trxId ? `<div class="text-[9px] font-mono text-slate-400 mt-0.5">Trx: ${order.payment.trxId}</div>` : ''}
            </td>
            <td class="p-3">
              ${renderStatusBadge(order.status)}
            </td>
            <td class="p-3 text-right font-black text-slate-900">
              ৳${(order.grandTotal || 0).toLocaleString()}
            </td>
          </tr>
        `;
      }).join('');
    }
  }
}

// -------------------------------------------------------------
// CSV / Excel Export Engine
// -------------------------------------------------------------
function exportReportCSV() {
  const orders = getFilteredReportOrders();
  if (orders.length === 0) {
    showToast('⚠️ এক্সপোর্ট করার মতো কোনো অর্ডার পাওয়া যায়নি!');
    return;
  }

  // UTF-8 BOM so Excel opens Bengali characters properly!
  let csvContent = '\uFEFF';
  csvContent += "অর্ডার আইডি,তারিখ,সময়,গ্রাহকের নাম,মোবাইল নম্বর,ডেলিভারি ঠিকানা,ডেলিভারি জোন,পণ্যসমূহ,পেমেন্ট মাধ্যম,TrxID,সাবটোটাল,ছাড়,ডেলিভারি চার্জ,সর্বমোট (৳),স্ট্যাটাস\n";

  orders.forEach(o => {
    const itemsSummary = (o.items || []).map(it => `${it.nameBn || it.name} (${it.size || ''} x ${it.quantity || 1})`).join('; ');
    const row = [
      `"${o.orderId || ''}"`,
      `"${o.orderDate || ''}"`,
      `"${o.orderTime || ''}"`,
      `"${(o.customer?.name || '').replace(/"/g, '""')}"`,
      `"${o.customer?.phone || ''}"`,
      `"${(o.customer?.address || '').replace(/"/g, '""')}"`,
      `"${o.customer?.deliveryZone === 'inside' ? 'ঢাকা' : 'ঢাকার বাইরে'}"`,
      `"${itemsSummary.replace(/"/g, '""')}"`,
      `"${(o.payment?.method || '').toUpperCase()}"`,
      `"${o.payment?.trxId || ''}"`,
      o.subtotal || 0,
      o.discount || 0,
      o.delivery || 0,
      o.grandTotal || 0,
      `"${o.status || ''}"`
    ];
    csvContent += row.join(',') + '\n';
  });

  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  const dateStr = new Date().toISOString().split('T')[0];
  a.download = `Eluno_Sales_Report_${dateStr}.csv`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
  showToast('📥 সেলস রিপোর্ট সফলভাবে CSV ফাইলে ডাউনলোড হয়েছে!');
}

// -------------------------------------------------------------
// Professional Print / PDF Report Engine
// -------------------------------------------------------------
function printReport() {
  const orders = getFilteredReportOrders();
  const s = adminState.settings;
  const printDiv = document.getElementById('printable-report');
  if (!printDiv) return;

  const validOrders = orders.filter(o => o.status !== 'Cancelled');
  const totalRev = validOrders.reduce((sum, o) => sum + (o.grandTotal || 0), 0);
  const totalDel = validOrders.reduce((sum, o) => sum + (o.delivery || 0), 0);

  const now = new Date();
  const printDate = now.toLocaleDateString('bn-BD', { day: 'numeric', month: 'long', year: 'numeric' });
  const printTime = now.toLocaleTimeString('bn-BD', { hour: '2-digit', minute: '2-digit' });

  printDiv.innerHTML = `
    <div style="font-family: 'Hind Siliguri', sans-serif; color: #1e293b; padding: 24px; max-width: 900px; margin: 0 auto;">
      
      <!-- Report Header -->
      <div style="display: flex; justify-content: space-between; align-items: flex-start; border-bottom: 2px solid #FF758C; padding-bottom: 16px; margin-bottom: 20px;">
        <div>
          <h1 style="font-size: 26px; font-weight: 900; color: #0f172a; margin: 0;">${s.storeName || 'Eluno'}</h1>
          <p style="font-size: 12px; color: #FF758C; font-weight: bold; margin: 2px 0 0;">${s.tagline || 'Made for Little Moments.'}</p>
          <p style="font-size: 11px; color: #64748b; margin: 4px 0 0;">হটলাইন: ${s.hotline || ''} | ইমেইল: ${s.email || ''}</p>
          <p style="font-size: 11px; color: #64748b; margin: 2px 0 0;">ঠিকানা: ${s.address || ''}</p>
        </div>
        <div style="text-align: right;">
          <h2 style="font-size: 18px; font-weight: bold; color: #0f172a; margin: 0;">অফিসিয়াল বিক্রয় রিপোর্ট</h2>
          <p style="font-size: 11px; color: #64748b; margin: 4px 0 0;">তারিখ: ${printDate}, ${printTime}</p>
          <p style="font-size: 11px; color: #64748b; margin: 2px 0 0;">ফিল্টার: ${reportFilterState.status !== 'all' ? reportFilterState.status : 'সকল অর্ডার'} (${reportFilterState.payment !== 'all' ? reportFilterState.payment : 'সকল পেমেন্ট'})</p>
        </div>
      </div>

      <!-- KPI Summary Row -->
      <div style="display: grid; grid-template-columns: repeat(4, 1fr); gap: 12px; margin-bottom: 24px;">
        <div style="border: 1px solid #e2e8f0; border-radius: 12px; padding: 12px; text-align: center; background: #fff5f7;">
          <div style="font-size: 11px; color: #64748b; font-weight: bold;">মোট বিক্রয় আয়</div>
          <div style="font-size: 18px; font-weight: 900; color: #FF758C; margin-top: 4px;">৳${totalRev.toLocaleString()}</div>
        </div>
        <div style="border: 1px solid #e2e8f0; border-radius: 12px; padding: 12px; text-align: center; background: #f8fafc;">
          <div style="font-size: 11px; color: #64748b; font-weight: bold;">মোট অর্ডার</div>
          <div style="font-size: 18px; font-weight: 900; color: #0f172a; margin-top: 4px;">${orders.length}টি</div>
        </div>
        <div style="border: 1px solid #e2e8f0; border-radius: 12px; padding: 12px; text-align: center; background: #f8fafc;">
          <div style="font-size: 11px; color: #64748b; font-weight: bold;">ডেলিভারি চার্জ আয়</div>
          <div style="font-size: 18px; font-weight: 900; color: #0f172a; margin-top: 4px;">৳${totalDel.toLocaleString()}</div>
        </div>
        <div style="border: 1px solid #e2e8f0; border-radius: 12px; padding: 12px; text-align: center; background: #f8fafc;">
          <div style="font-size: 11px; color: #64748b; font-weight: bold;">ডেলিভার্ড সফল</div>
          <div style="font-size: 18px; font-weight: 900; color: #10b981; margin-top: 4px;">${orders.filter(o => o.status === 'Delivered').length}টি</div>
        </div>
      </div>

      <!-- Order List Table -->
      <h3 style="font-size: 14px; font-weight: bold; margin-bottom: 8px; color: #0f172a;">অর্ডারের বিস্তারিত তালিকা:</h3>
      <table style="width: 100%; border-collapse: collapse; font-size: 11px; margin-bottom: 30px;">
        <thead>
          <tr style="background: #f1f5f9; border-bottom: 2px solid #cbd5e1; text-align: left;">
            <th style="padding: 8px;">আইডি</th>
            <th style="padding: 8px;">তারিখ</th>
            <th style="padding: 8px;">গ্রাহক ও মোবাইল</th>
            <th style="padding: 8px;">পণ্য বিবরণী</th>
            <th style="padding: 8px;">পেমেন্ট</th>
            <th style="padding: 8px;">স্ট্যাটাস</th>
            <th style="padding: 8px; text-align: right;">সর্বমোট (৳)</th>
          </tr>
        </thead>
        <tbody>
          ${orders.map(o => `
            <tr style="border-bottom: 1px solid #e2e8f0;">
              <td style="padding: 8px; font-weight: bold;">#${o.orderId}</td>
              <td style="padding: 8px;">${o.orderDate}</td>
              <td style="padding: 8px;">${o.customer?.name || ''}<br><span style="color:#64748b;">${o.customer?.phone || ''}</span></td>
              <td style="padding: 8px;">${(o.items || []).map(it => `${it.nameBn || it.name} (${it.quantity})`).join(', ')}</td>
              <td style="padding: 8px;">${(o.payment?.method || '').toUpperCase()}${o.payment?.trxId ? ` (${o.payment.trxId})` : ''}</td>
              <td style="padding: 8px;">${o.status}</td>
              <td style="padding: 8px; text-align: right; font-weight: bold;">৳${(o.grandTotal || 0).toLocaleString()}</td>
            </tr>
          `).join('')}
        </tbody>
      </table>

      <!-- Signatures Footer -->
      <div style="display: flex; justify-content: space-between; margin-top: 50px; padding-top: 16px; border-top: 1px dashed #cbd5e1;">
        <div style="text-align: center; width: 180px;">
          <div style="border-top: 1px solid #64748b; padding-top: 6px; font-size: 11px; font-weight: bold;">প্রস্তুতকারক</div>
        </div>
        <div style="text-align: center; width: 180px;">
          <div style="border-top: 1px solid #64748b; padding-top: 6px; font-size: 11px; font-weight: bold;">অনুমোদনকারী স্বাক্ষর</div>
        </div>
      </div>

    </div>
  `;

  window.print();
}

// -------------------------------------------------------------
// TAB 5: Backup & Sync
// -------------------------------------------------------------
function exportAllData() {
  const payload = {
    storeName: 'Eluno',
    exportDate: new Date().toISOString(),
    products: adminState.products,
    orders: adminState.orders,
    settings: adminState.settings
  };

  const dataStr = 'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(payload, null, 2));
  const dlAnchorElem = document.createElement('a');
  dlAnchorElem.setAttribute('href', dataStr);
  dlAnchorElem.setAttribute('download', `eluno_backup_${new Date().toISOString().slice(0, 10)}.json`);
  dlAnchorElem.click();
  showToast('📥 ব্যাকআপ ফাইল ডাউনলোড সম্পন্ন হয়েছে');
}

function importData(event) {
  const file = event.target.files[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = function(e) {
    try {
      const data = JSON.parse(e.target.result);
      if (data.products && Array.isArray(data.products)) {
        saveStoredProducts(data.products);
        adminState.products = data.products;
      }
      if (data.orders && Array.isArray(data.orders)) {
        saveStoredOrders(data.orders);
        adminState.orders = data.orders;
      }
      if (data.settings && typeof data.settings === 'object') {
        if (data.settings.adminPin) {
          saveStoredAdminPin(data.settings.adminPin);
        }
        saveStoredSettings(data.settings);
        adminState.settings = getStoredSettings();
      }
      renderAllViews();
      showToast('✅ ব্যাকআপ থেকে ডাটা সফলভাবে রিস্টোর হয়েছে!');
    } catch (err) {
      alert('ভুল ফরম্যাট! সঠিক JSON ফাইল আপলোড করুন।');
    }
  };
  reader.readAsText(file);
}

function resetToDefaultData() {
  if (!confirm('আপনি কি সত্যিই সমস্ত ডাটা রিসেট করে ডিফল্ট ডেমো প্রোডাক্ট ও সেটিংস ফিরিয়ে আনতে চান? (পাসওয়ার্ড আবার ডিফল্ট 1234 হয়ে যাবে)')) return;

  localStorage.removeItem('eluno_products');
  localStorage.removeItem('eluno_settings');
  clearStoredAdminPin();
  loadData();
  renderAllViews();
  showToast('🔄 সফলভাবে ডিফল্ট সেটিংসে রিসেট করা হয়েছে');
}

// -------------------------------------------------------------
// Invoice Modal (Admin View)
// -------------------------------------------------------------
function viewAdminInvoice(orderId) {
  const order = adminState.orders.find(o => o.orderId === orderId);
  if (!order) return;

  const modal = document.getElementById('admin-invoice-modal');
  const container = document.getElementById('admin-invoice-container');
  if (!modal || !container) return;

  container.innerHTML = `
    <div id="printable-receipt" class="bg-white p-2">
      <div class="text-center pb-4 border-b border-dashed border-slate-200">
        <h3 class="text-2xl font-black text-slate-800">El<span class="text-[#FF758C]">uno</span></h3>
        <p class="text-xs text-rose-500 italic">Made for Little Moments.</p>
        <p class="text-xs text-slate-600 mt-2">অর্ডার চালান নং: <strong class="text-slate-900">#${order.orderId}</strong></p>
        <p class="text-[11px] text-slate-400">তারিখ: ${order.orderDate}, ${order.orderTime || ''}</p>
      </div>

      <div class="py-3 border-b border-slate-100 text-xs space-y-1">
        <div><strong>গ্রাহকের নাম:</strong> ${order.customer.name}</div>
        <div><strong>মোবাইল:</strong> ${order.customer.phone}</div>
        <div><strong>ঠিকানা:</strong> ${order.customer.address} (${order.customer.deliveryZone === 'inside' ? 'ঢাকার ভেতরে' : 'ঢাকার বাইরে'})</div>
        <div><strong>পেমেন্ট পদ্ধতি:</strong> ${order.payment.method}</div>
        ${order.payment.senderNumber ? `<div><strong>প্রেরকের নম্বর:</strong> ${order.payment.senderNumber}</div>` : ''}
        ${order.payment.trxId ? `<div><strong>TrxID:</strong> <span class="font-mono font-bold">${order.payment.trxId}</span></div>` : ''}
        ${order.customer.notes ? `<div><strong>বিশেষ নির্দেশ:</strong> ${order.customer.notes}</div>` : ''}
      </div>

      <div class="py-3 border-b border-dashed border-slate-200 text-xs">
        <div class="font-bold text-slate-800 mb-2">আইটেম বিবরণ:</div>
        <div class="space-y-1.5">
          ${order.items.map(it => `
            <div class="flex justify-between items-center text-slate-700">
              <span>${it.nameBn} (${it.size}) × ${it.quantity}</span>
              <span class="font-bold">৳${(it.price * it.quantity).toLocaleString()}</span>
            </div>
          `).join('')}
        </div>
      </div>

      <div class="py-3 text-xs space-y-1">
        <div class="flex justify-between text-slate-500">
          <span>সাব-টোটাল:</span>
          <span>৳${order.subtotal.toLocaleString()}</span>
        </div>
        ${order.discount > 0 ? `
          <div class="flex justify-between text-rose-600 font-bold">
            <span>ছাড়:</span>
            <span>-৳${order.discount.toLocaleString()}</span>
          </div>
        ` : ''}
        <div class="flex justify-between text-slate-500">
          <span>ডেলিভারি চার্জ:</span>
          <span>${order.delivery === 0 ? 'ফ্রি' : `৳${order.delivery}`}</span>
        </div>
        <div class="flex justify-between text-base font-black text-slate-900 pt-2 border-t border-slate-200">
          <span>সর্বমোট প্রদেয়:</span>
          <span class="text-[#FF758C]">৳${order.grandTotal.toLocaleString()}</span>
        </div>
      </div>
    </div>
  `;

  modal.classList.add('active');
}

function closeAdminInvoice() {
  const modal = document.getElementById('admin-invoice-modal');
  if (modal) modal.classList.remove('active');
}
