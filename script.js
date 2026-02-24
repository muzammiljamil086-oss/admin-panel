// --- DUMMY DATA ---

// Products Data
const productsData = [
    { id: 'PRD-001', name: 'Wireless Noise-Cancelling Headphones', category: 'Electronics', stock: 45, price: 299.99, status: 'Active' },
    { id: 'PRD-002', name: 'Ergonomic Office Chair', category: 'Home', stock: 12, price: 199.50, status: 'Active' },
    { id: 'PRD-003', name: 'Smart Home Hub', category: 'Electronics', stock: 0, price: 149.00, status: 'Inactive' },
    { id: 'PRD-004', name: 'Mechanical Keyboard', category: 'Electronics', stock: 120, price: 129.99, status: 'Active' },
    { id: 'PRD-005', name: 'Men\'s Cashmere Sweater', category: 'Clothing', stock: 30, price: 85.00, status: 'Active' },
    { id: 'PRD-006', name: 'Ceramic Coffee Mug Set', category: 'Home', stock: 85, price: 24.99, status: 'Active' },
    { id: 'PRD-007', name: '4K Ultra HD Smart TV', category: 'Electronics', stock: 15, price: 799.00, status: 'Active' },
    { id: 'PRD-008', name: 'Women\'s Running Shoes', category: 'Clothing', stock: 60, price: 110.00, status: 'Active' },
    { id: 'PRD-009', name: 'Bluetooth Portable Speaker', category: 'Electronics', stock: 0, price: 59.99, status: 'Inactive' },
    { id: 'PRD-010', name: 'Memory Foam Mattress Topper', category: 'Home', stock: 25, price: 145.00, status: 'Active' }
];

// Top Selling Products Data
const topProductsData = [
    { name: 'Wireless Headphones', category: 'Electronics', revenue: 12500, units: 145, trend: 'positive', img: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=100&q=80' },
    { name: 'Ergonomic Chair', category: 'Home', revenue: 8900, units: 45, trend: 'positive', img: 'https://images.unsplash.com/photo-1505843490538-5133c6c7d0e1?auto=format&fit=crop&w=100&q=80' },
    { name: 'Mechanical Keyboard', category: 'Electronics', revenue: 6500, units: 82, trend: 'negative', img: 'https://images.unsplash.com/photo-1595225476474-87563907a212?auto=format&fit=crop&w=100&q=80' },
    { name: 'Smart TV 4K', category: 'Electronics', revenue: 15980, units: 20, trend: 'positive', img: 'https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?auto=format&fit=crop&w=100&q=80' },
    { name: 'Running Shoes', category: 'Clothing', revenue: 4200, units: 58, trend: 'positive', img: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=100&q=80' }
];

// Orders Data
const ordersData = [
    { id: 'ORD-1045', customerName: 'Emma Watson', productName: 'Wireless Noise-Cancelling Headphones', date: '2023-10-24', quantity: 1, totalPrice: 299.99, status: 'Shipped' },
    { id: 'ORD-1046', customerName: 'Liam Johnson', productName: 'Mechanical Keyboard', date: '2023-10-24', quantity: 2, totalPrice: 259.98, status: 'Pending' },
    { id: 'ORD-1047', customerName: 'Olivia Davis', productName: 'Ceramic Coffee Mug Set', date: '2023-10-23', quantity: 1, totalPrice: 24.99, status: 'Delivered' },
    { id: 'ORD-1048', customerName: 'Noah Smith', productName: '4K Ultra HD Smart TV', date: '2023-10-23', quantity: 1, totalPrice: 799.00, status: 'Pending' },
    { id: 'ORD-1049', customerName: 'Sophia Miller', productName: 'Women\'s Running Shoes', date: '2023-10-22', quantity: 1, totalPrice: 110.00, status: 'Shipped' },
    { id: 'ORD-1050', customerName: 'James Wilson', productName: 'Ergonomic Office Chair', date: '2023-10-21', quantity: 1, totalPrice: 199.50, status: 'Delivered' },
    { id: 'ORD-1051', customerName: 'Isabella Taylor', productName: 'Men\'s Cashmere Sweater', date: '2023-10-21', quantity: 2, totalPrice: 170.00, status: 'Pending' },
    { id: 'ORD-1052', customerName: 'William Anderson', productName: 'Memory Foam Mattress Topper', date: '2023-10-20', quantity: 1, totalPrice: 145.00, status: 'Shipped' },
    { id: 'ORD-1053', customerName: 'Mia Thomas', productName: 'Bluetooth Portable Speaker', date: '2023-10-20', quantity: 1, totalPrice: 59.99, status: 'Delivered' },
    { id: 'ORD-1054', customerName: 'Benjamin Jackson', productName: 'Smart Home Hub', date: '2023-10-19', quantity: 1, totalPrice: 149.00, status: 'Delivered' }
];

// Timeline Data
const timelineData = [
    { title: 'New Order Received', desc: 'Order #ORD-1055 from Sarah Croft', time: '10 mins ago' },
    { title: 'Payment Confirmed', desc: 'Payment of $599 via Stripe', time: '1 hour ago' },
    { title: 'Inventory Alert', desc: 'Smart Home Hub is out of stock', time: '3 hours ago' },
    { title: 'Server Reboot', desc: 'Routine maintenance completed', time: '1 day ago' },
    { title: 'Campaign Launched', desc: 'Holiday Sale email dispatched', time: '2 days ago' }
];

// Notifications Data
const notificationsData = [
    { title: 'New Customer Registered', desc: 'Michael Brown joined.', time: '5m', icon: 'fa-user' },
    { title: 'Order Shipped', desc: 'ORD-1045 has been handed to carrier.', time: '1h', icon: 'fa-truck' },
    { title: 'Low Stock Alert', desc: 'Only 3 items left in Ergonomic Chairs.', time: '2h', icon: 'fa-exclamation-triangle' },
    { title: 'Monthly Report Ready', desc: 'October sales report generated.', time: '1d', icon: 'fa-file-alt' }
];

// Customers Data
const customersData = [
    { id: 'CUS-001', name: 'Emma Watson', email: 'emma.w@example.com', phone: '+1 (555) 123-4567', registeredDate: '2023-01-15', totalOrders: 12 },
    { id: 'CUS-002', name: 'Liam Johnson', email: 'liam.j@example.com', phone: '+1 (555) 234-5678', registeredDate: '2023-03-22', totalOrders: 5 },
    { id: 'CUS-003', name: 'Olivia Davis', email: 'olivia.d@example.com', phone: '+1 (555) 345-6789', registeredDate: '2022-11-05', totalOrders: 28 },
    { id: 'CUS-004', name: 'Noah Smith', email: 'noah.s@example.com', phone: '+1 (555) 456-7890', registeredDate: '2023-06-10', totalOrders: 2 }
];

// Reports Data (Monthly Sales)
const monthlySalesData = {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
    revenue: [15000, 22000, 18500, 31000, 28000, 45000, 42000, 38000, 49000, 35000, 50000, 48000]
};

// KPI Data for Dashboard (6 items)
const kpiData = [
    { title: 'Total Sales', value: 421500, isCurrency: true, trend: 12.5, icon: 'fa-dollar-sign', colorClass: 'primary' },
    { title: 'Total Orders', value: 1452, isCurrency: false, trend: 5.2, icon: 'fa-shopping-cart', colorClass: 'accent' },
    { title: 'Total Customers', value: 984, isCurrency: false, trend: 18.2, icon: 'fa-users', colorClass: 'warning' },
    { title: 'Pending Orders', value: 45, isCurrency: false, trend: -2.4, icon: 'fa-clock', colorClass: 'info' },
    { title: 'Active Products', value: 320, isCurrency: false, trend: 1.1, icon: 'fa-box', colorClass: 'accent' },
    { title: 'Returns', value: 12, isCurrency: false, trend: -4.5, icon: 'fa-undo', colorClass: 'error' }
];

// Settings Data
const settingsData = {
    name: 'Admin User',
    email: 'admin@ecommerce.com',
    role: 'Administrator',
    notifications: true
};


// --- GLOBAL STATE & DOM ELEMENTS ---
let revenueChartInstance = null;
let reportsChartInstance = null;

document.addEventListener('DOMContentLoaded', () => {
    // Basic DOM Elements
    const sidebar = document.getElementById('sidebar');
    const sidebarToggle = document.getElementById('sidebarToggle');
    const themeToggle = document.getElementById('themeToggle');
    const htmlKey = document.documentElement;

    // Notifications Toggle
    const notifToggleBtn = document.getElementById('notifToggleBtn');
    const notificationsPanel = document.getElementById('notificationsPanel');

    // Feature initialization
    initSidebarNavigation();
    initThemeToggle(htmlKey, themeToggle);
    initModal();
    initProductSearch();

    notifToggleBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        notificationsPanel.classList.toggle('active');
    });

    // Close notifications when clicking outside
    document.addEventListener('click', (e) => {
        if (!notificationsPanel.contains(e.target) && e.target !== notifToggleBtn) {
            notificationsPanel.classList.remove('active');
        }
    });

    // Render initial data
    renderKPIs();
    renderProducts();
    renderOrders();
    renderTopProducts();
    renderTimeline();
    renderNotifications();
    renderCustomers();
    populateSettings();

    // Trigger Progress Rings
    setTimeout(() => {
        animateCircularProgress('ordersProgress', 85);
        animateCircularProgress('revenueProgress', 72);
    }, 500);

    // Initialize charts (default view is dashboard)
    initCharts();

    // Event Listeners for simple non-dynamic behaviors
    sidebarToggle.addEventListener('click', () => {
        sidebar.classList.toggle('collapsed');
    });
});

// --- CORE FUNCTIONALITY ---

// 1. Navigation Logic
function initSidebarNavigation() {
    const menuItems = document.querySelectorAll('.sidebar-menu li');
    const contentSections = document.querySelectorAll('.content-section');

    menuItems.forEach(item => {
        item.addEventListener('click', (e) => {
            e.preventDefault();

            // Remove active classes
            menuItems.forEach(li => li.classList.remove('active'));
            contentSections.forEach(sec => sec.classList.remove('active'));

            // Add active class to clicked item
            item.classList.add('active');

            // Show corresponding section
            const targetId = item.getAttribute('data-target');
            document.getElementById(targetId).classList.add('active');

            // Re-trigger KPI animations if returning to dashboard
            if (targetId === 'dashboard') {
                document.querySelectorAll('.kpi-value').forEach(el => {
                    const targetVal = parseFloat(el.getAttribute('data-target-val'));
                    const isCurr = el.getAttribute('data-is-currency') === 'true';
                    animateValue(el, 0, targetVal, 1000, isCurr);
                });

                // Re-trigger Progress Rings
                document.querySelectorAll('.circular-progress').forEach(el => {
                    const pct = parseInt(el.getAttribute('data-percentage'), 10);
                    animateCircularProgress(el.id, pct);
                });
            }

            // Re-render chart if navigating to a section with a chart to ensure proper sizing
            if (targetId === 'dashboard' || targetId === 'reports') {
                setTimeout(() => {
                    if (revenueChartInstance) revenueChartInstance.resize();
                    if (reportsChartInstance) reportsChartInstance.resize();
                }, 50);
            }
        });
    });
}

// 2. Theme Toggle (Dark Mode)
function initThemeToggle(htmlKey, themeToggle) {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) {
        htmlKey.setAttribute('data-theme', savedTheme);
        updateThemeIcon(themeToggle, savedTheme);
    } else if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
        htmlKey.setAttribute('data-theme', 'dark');
        updateThemeIcon(themeToggle, 'dark');
    }

    themeToggle.addEventListener('click', () => {
        const currentTheme = htmlKey.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';

        htmlKey.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
        updateThemeIcon(themeToggle, newTheme);

        // Update chart colors
        if (revenueChartInstance) updateChartTheme(revenueChartInstance, newTheme);
        if (reportsChartInstance) updateChartTheme(reportsChartInstance, newTheme);
    });
}

function updateThemeIcon(btn, theme) {
    const icon = btn.querySelector('i');
    if (theme === 'dark') {
        icon.classList.remove('fa-moon');
        icon.classList.add('fa-sun');
    } else {
        icon.classList.remove('fa-sun');
        icon.classList.add('fa-moon');
    }
}

// 3. Modal Functionality
function initModal() {
    const productModal = document.getElementById('productModal');
    const addProductBtn = document.getElementById('addProductBtn'); // Note: we have two now, need querySelectorAll
    const addBtns = document.querySelectorAll('#addProductBtn');
    const closeModalBtn = document.getElementById('closeModalBtn');
    const cancelModalBtn = document.getElementById('cancelModalBtn');
    const addProductForm = document.getElementById('addProductForm');

    function openModal() {
        productModal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    function closeModal() {
        productModal.classList.remove('active');
        document.body.style.overflow = '';
        addProductForm.reset();
    }

    addBtns.forEach(btn => btn.addEventListener('click', openModal));
    closeModalBtn.addEventListener('click', closeModal);
    cancelModalBtn.addEventListener('click', closeModal);

    productModal.addEventListener('click', (e) => {
        if (e.target === productModal) closeModal();
    });

    addProductForm.addEventListener('submit', (e) => {
        e.preventDefault();
        alert('Action complete: In a real app, this would add a product to the array and re-render the table.');
        closeModal();
    });
}

// 4. Table Search Filter
function initProductSearch() {
    const productSearch = document.getElementById('productSearch');

    productSearch.addEventListener('input', (e) => {
        const searchTerm = e.target.value.toLowerCase();
        const rows = document.querySelectorAll('#products-table-body tr');

        rows.forEach(row => {
            const productName = row.querySelector('td:first-child').textContent.toLowerCase();
            const category = row.querySelector('td:nth-child(2)').textContent.toLowerCase();

            if (productName.includes(searchTerm) || category.includes(searchTerm)) {
                row.style.display = '';
            } else {
                row.style.display = 'none';
            }
        });
    });
}

// --- ANIMATION HELPERS ---

// Count Up Animation for numbers
function animateValue(obj, start, end, duration, formatAsCurrency) {
    let startTimestamp = null;
    const step = (timestamp) => {
        if (!startTimestamp) startTimestamp = timestamp;
        const progress = Math.min((timestamp - startTimestamp) / duration, 1);

        // easing Out Quad
        const easeOut = progress * (2 - progress);
        const currentVal = Math.floor(easeOut * (end - start) + start);

        if (formatAsCurrency) {
            obj.innerHTML = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(currentVal);
        } else {
            obj.innerHTML = new Intl.NumberFormat('en-US').format(currentVal);
        }

        if (progress < 1) {
            window.requestAnimationFrame(step);
        } else {
            // Final exact value
            if (formatAsCurrency) {
                obj.innerHTML = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(end);
            } else {
                obj.innerHTML = new Intl.NumberFormat('en-US').format(end);
            }
        }
    };
    window.requestAnimationFrame(step);
}

// Circular Progress Animation
function animateCircularProgress(elementId, targetPercentage) {
    const el = document.getElementById(elementId);
    if (!el) return;

    const textEl = el.querySelector('.progress-value');
    let start = 0;
    const duration = 1200;
    let startTimestamp = null;

    // Get primary color from CSS root
    const rootStyles = getComputedStyle(document.documentElement);
    let primaryColor = rootStyles.getPropertyValue('--primary').trim();
    if (!primaryColor) primaryColor = '#4F46E5'; // fallback

    const step = (timestamp) => {
        if (!startTimestamp) startTimestamp = timestamp;
        const progress = Math.min((timestamp - startTimestamp) / duration, 1);

        // Easing function
        const easeOut = 1 - Math.pow(1 - progress, 3);
        const currentPct = Math.floor(easeOut * targetPercentage);

        textEl.textContent = `${currentPct}%`;

        // Fallback transparent to hide logic 
        let backColor = 'var(--border-color)';
        el.style.background = `conic-gradient(${primaryColor} ${currentPct * 3.6}deg, ${backColor} 0deg)`;

        if (progress < 1) {
            window.requestAnimationFrame(step);
        }
    };
    window.requestAnimationFrame(step);
}


// --- RENDER FUNCTIONS ---

function renderKPIs() {
    const kpiContainer = document.getElementById('dashboard-kpis');
    let html = '';

    kpiData.forEach((kpi, index) => {
        const trendIcon = kpi.trend > 0 ? 'fa-arrow-up' : 'fa-arrow-down';
        const trendClass = kpi.trend > 0 ? 'positive' : 'negative';

        // We set 0 as content initially, and use data-attrs for JS animation to read
        html += `
            <div class="kpi-card" style="animation: fadeInSection 0.4s ease ${index * 0.1}s forwards; opacity: 0;">
                <div class="kpi-icon bg-${kpi.colorClass}-light text-${kpi.colorClass}"><i class="fas ${kpi.icon}"></i></div>
                <div class="kpi-details">
                    <h3>${kpi.title}</h3>
                    <p class="kpi-value" id="kpi-val-${index}" data-target-val="${kpi.value}" data-is-currency="${kpi.isCurrency}">0</p>
                    <span class="trend ${trendClass}"><i class="fas ${trendIcon}"></i> ${Math.abs(kpi.trend)}%</span>
                </div>
            </div>
        `;
    });

    kpiContainer.innerHTML = html;

    // Trigger count up animations
    kpiData.forEach((kpi, index) => {
        const el = document.getElementById(`kpi-val-${index}`);
        animateValue(el, 0, kpi.value, 1500, kpi.isCurrency);
    });
}

function renderTimeline() {
    const container = document.getElementById('activityTimeline');
    let html = '';
    timelineData.forEach(item => {
        html += `
            <div class="timeline-item">
                <div class="timeline-dot"></div>
                <div class="timeline-content">
                    <h4>${item.title}</h4>
                    <p>${item.desc}</p>
                    <span class="time">${item.time}</span>
                </div>
            </div>
        `;
    });
    container.innerHTML = html;
}

function renderNotifications() {
    const container = document.getElementById('notificationsList');
    let html = '';
    notificationsData.forEach(item => {
        // Just alternating colors for variety
        const iconColor = item.icon.includes('truck') ? 'info' : item.icon.includes('triangle') ? 'warning' : 'primary';

        html += `
            <div class="notification-item">
                <div class="notif-icon bg-${iconColor}-light text-${iconColor}">
                    <i class="fas ${item.icon}"></i>
                </div>
                <div class="notif-content">
                    <h4>${item.title}</h4>
                    <p>${item.desc}</p>
                    <span class="notif-time">${item.time}</span>
                </div>
            </div>
        `;
    });
    container.innerHTML = html;
}

function renderTopProducts() {
    const tbody = document.getElementById('top-selling-table-body');
    let html = '';

    topProductsData.forEach(prod => {
        const trendIcon = prod.trend === 'positive' ? '<i class="fas fa-arrow-up text-accent"></i>' : '<i class="fas fa-arrow-down text-error"></i>';
        const formattedRev = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(prod.revenue);

        html += `
            <tr>
                <td>
                    <div class="product-cell">
                        <img src="${prod.img}" alt="${prod.name}" class="product-img">
                        <strong>${prod.name}</strong>
                    </div>
                </td>
                <td>${prod.category}</td>
                <td>${formattedRev}</td>
                <td>${prod.units}</td>
                <td>${trendIcon}</td>
            </tr>
        `;
    });
    tbody.innerHTML = html;
}

function renderProducts() {
    const tbody = document.getElementById('products-table-body');
    let html = '';

    productsData.forEach(prod => {
        const statusClass = prod.stock > 0 ? 'success' : 'error';
        const statusText = prod.stock > 0 ? 'In Stock' : 'Out of Stock';
        const badgeClass = prod.status === 'Inactive' ? 'warning' : statusClass;
        const badgeText = prod.status === 'Inactive' ? 'Inactive' : statusText;

        const formattedPrice = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(prod.price);

        html += `
            <tr>
                <td>
                    <div><strong>${prod.name}</strong></div>
                    <div style="font-size: 0.8rem; color: var(--text-light);">${prod.id}</div>
                </td>
                <td>${prod.category}</td>
                <td>${prod.stock}</td>
                <td>${formattedPrice}</td>
                <td><span class="status-badge ${badgeClass}">${badgeText}</span></td>
                <td>
                    <button class="action-btn edit" title="Edit"><i class="fas fa-pen"></i></button>
                    <button class="action-btn delete" title="Delete"><i class="fas fa-trash"></i></button>
                </td>
            </tr>
        `;
    });
    tbody.innerHTML = html;
}

function renderOrders() {
    const tbody = document.getElementById('orders-table-body');
    let html = '';

    ordersData.forEach(order => {
        let statusClass = 'warning';
        if (order.status === 'Shipped') statusClass = 'primary';
        if (order.status === 'Delivered') statusClass = 'success';

        const formattedPrice = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(order.totalPrice);

        html += `
            <tr>
                <td><strong>${order.id}</strong></td>
                <td>${order.customerName}</td>
                <td>${order.productName}</td>
                <td>${order.date}</td>
                <td>${order.quantity}</td>
                <td>${formattedPrice}</td>
                <td><span class="status-badge ${statusClass}">${order.status}</span></td>
            </tr>
        `;
    });
    tbody.innerHTML = html;
}

function renderCustomers() {
    const tbody = document.getElementById('customers-table-body');
    let html = '';

    customersData.forEach(cus => {
        html += `
            <tr>
                <td>${cus.id}</td>
                <td><strong>${cus.name}</strong></td>
                <td>${cus.email}</td>
                <td>${cus.phone}</td>
                <td>${cus.registeredDate}</td>
                <td>${cus.totalOrders}</td>
            </tr>
        `;
    });
    tbody.innerHTML = html;
}

function populateSettings() {
    document.getElementById('settingName').value = settingsData.name;
    document.getElementById('settingEmail').value = settingsData.email;
    document.getElementById('settingRole').value = settingsData.role;
    document.getElementById('settingNotif').checked = settingsData.notifications;

    const avatarUrl = `https://ui-avatars.com/api/?name=${encodeURIComponent(settingsData.name)}&background=4F46E5&color=fff`;
    document.getElementById('navbar-avatar').src = avatarUrl;
}

// --- CHART.JS CONFIGURATION ---

function initCharts() {
    const theme = document.documentElement.getAttribute('data-theme');

    const revCtx = document.getElementById('revenueChart');
    if (revCtx) {
        revenueChartInstance = createLineChart(revCtx, 'Revenue ($)', monthlySalesData.labels, monthlySalesData.revenue, theme);
    }

    const reportCtx = document.getElementById('reportsChart');
    if (reportCtx) {
        reportsChartInstance = createLineChart(reportCtx, 'Total Sales By Month ($)', monthlySalesData.labels, monthlySalesData.revenue, theme);
    }
}

function createLineChart(ctx, label, labelsArray, dataArray, theme) {
    const isDark = theme === 'dark';
    const textColor = isDark ? '#9CA3AF' : '#6B7280';
    const gridColor = isDark ? '#374151' : '#E5E7EB';

    // Add easing animation for initial load
    Chart.defaults.animation.easing = 'easeOutQuart';
    Chart.defaults.animation.duration = 1500;

    const config = {
        type: 'line',
        data: {
            labels: labelsArray,
            datasets: [{
                label: label,
                data: dataArray,
                fill: true,
                backgroundColor: 'rgba(79, 70, 229, 0.1)',
                borderColor: '#4F46E5',
                borderWidth: 2,
                pointBackgroundColor: '#FFFFFF',
                pointBorderColor: '#4F46E5',
                pointBorderWidth: 2,
                pointRadius: 4,
                pointHoverRadius: 6,
                tension: 0.4
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: { display: false },
                tooltip: {
                    backgroundColor: isDark ? '#1F2937' : '#FFFFFF',
                    titleColor: isDark ? '#F9FAFB' : '#111827',
                    bodyColor: isDark ? '#D1D5DB' : '#6B7280',
                    borderColor: isDark ? '#374151' : '#E5E7EB',
                    borderWidth: 1,
                    padding: 12,
                    displayColors: false,
                    callbacks: {
                        label: function (context) {
                            let label = context.dataset.label || '';
                            if (label) label += ': ';
                            if (context.parsed.y !== null) {
                                label += new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(context.parsed.y);
                            }
                            return label;
                        }
                    }
                }
            },
            scales: {
                x: {
                    grid: { display: false, drawBorder: false },
                    ticks: { color: textColor }
                },
                y: {
                    grid: { color: gridColor, drawBorder: false, borderDash: [5, 5] },
                    ticks: {
                        color: textColor,
                        padding: 10,
                        callback: function (value) { return '$' + (value / 1000) + 'k'; }
                    }
                }
            },
            interaction: { intersect: false, mode: 'index' }
        }
    };

    return new Chart(ctx, config);
}

function updateChartTheme(chartInstance, theme) {
    if (!chartInstance) return;

    const isDark = theme === 'dark';
    const textColor = isDark ? '#9CA3AF' : '#6B7280';
    const gridColor = isDark ? '#374151' : '#E5E7EB';

    chartInstance.options.plugins.tooltip.backgroundColor = isDark ? '#1F2937' : '#FFFFFF';
    chartInstance.options.plugins.tooltip.titleColor = isDark ? '#F9FAFB' : '#111827';
    chartInstance.options.plugins.tooltip.bodyColor = isDark ? '#D1D5DB' : '#6B7280';
    chartInstance.options.plugins.tooltip.borderColor = isDark ? '#374151' : '#E5E7EB';

    chartInstance.options.scales.x.ticks.color = textColor;
    chartInstance.options.scales.y.ticks.color = textColor;
    chartInstance.options.scales.y.grid.color = gridColor;

    chartInstance.update();
}
