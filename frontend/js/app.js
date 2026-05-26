const API_BASE = 'http://localhost:5000/api';

let currentUser = null;
let token = null;
let homeBtn, loginBtn, registerBtn, dashboardBtn, logoutBtn;
let authSection, loginForm, registerForm, productsSection, dashboardSection;
let searchInput, categoryFilter, searchBtn;
let addProductForm, productsList, myProductsList;

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', function() {
  console.log('DOM loaded, initializing app...');
  
  // DOM elements - initialize FIRST
  homeBtn = document.getElementById('home-btn');
  loginBtn = document.getElementById('login-btn');
  registerBtn = document.getElementById('register-btn');
  dashboardBtn = document.getElementById('dashboard-btn');
  logoutBtn = document.getElementById('logout-btn');

  authSection = document.getElementById('auth-section');
  loginForm = document.getElementById('login-form');
  registerForm = document.getElementById('register-form');
  productsSection = document.getElementById('products-section');
  dashboardSection = document.getElementById('dashboard-section');

  searchInput = document.getElementById('search-input');
  categoryFilter = document.getElementById('category-filter');
  searchBtn = document.getElementById('search-btn');

  addProductForm = document.getElementById('add-product-form');
  productsList = document.getElementById('products-list');
  myProductsList = document.getElementById('my-products-list');

  // Check for existing token AFTER DOM elements are initialized
  token = localStorage.getItem('token');
  if (token) {
    currentUser = JSON.parse(localStorage.getItem('user'));
    showLoggedInState();
  }

  // Event listeners
  homeBtn.addEventListener('click', function(e) { e.preventDefault(); showHome(); });
  loginBtn.addEventListener('click', function(e) { e.preventDefault(); showLogin(); });
  registerBtn.addEventListener('click', function(e) { e.preventDefault(); showRegister(); });
  dashboardBtn.addEventListener('click', function(e) { e.preventDefault(); showDashboard(); });
  logoutBtn.addEventListener('click', function(e) { e.preventDefault(); logout(); });

  document.getElementById('login-submit').addEventListener('click', function(e) { e.preventDefault(); login(e); });
  document.getElementById('register-submit').addEventListener('click', function(e) { e.preventDefault(); register(e); });
  searchBtn.addEventListener('click', function(e) { e.preventDefault(); searchProducts(); });
  document.getElementById('add-product-btn').addEventListener('click', function(e) { e.preventDefault(); addProduct(); });

  showHome();
});

// Functions
function showHome() {
  console.log('showHome called');
  hideAllSections();
  productsSection.style.display = 'block';
  loadProducts();
}

function showLogin() {
  console.log('showLogin called');
  hideAllSections();
  authSection.style.display = 'block';
  loginForm.style.display = 'block';
}

function showRegister() {
  console.log('showRegister called');
  hideAllSections();
  authSection.style.display = 'block';
  registerForm.style.display = 'block';
}

function showDashboard() {
  hideAllSections();
  dashboardSection.style.display = 'block';
  loadMyProducts();
}

function logout() {
  localStorage.removeItem('token');
  localStorage.removeItem('user');
  currentUser = null;
  token = null;
  showLoggedOutState();
  showHome();
}

function showLoggedInState() {
  loginBtn.style.display = 'none';
  registerBtn.style.display = 'none';
  dashboardBtn.style.display = 'inline';
  logoutBtn.style.display = 'inline';
  addProductForm.style.display = 'block';
}

function showLoggedOutState() {
  loginBtn.style.display = 'inline';
  registerBtn.style.display = 'inline';
  dashboardBtn.style.display = 'none';
  logoutBtn.style.display = 'none';
  addProductForm.style.display = 'none';
}

function hideAllSections() {
  authSection.style.display = 'none';
  loginForm.style.display = 'none';
  registerForm.style.display = 'none';
  productsSection.style.display = 'none';
  dashboardSection.style.display = 'none';
}

async function login(event) {
  console.log('login function called');
  if (event) event.preventDefault();
  const email = document.getElementById('login-email').value;
  const password = document.getElementById('login-password').value;

  console.log('Login attempt:', email);

  try {
    const response = await fetch(`${API_BASE}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password })
    });

    const data = await response.json();
    console.log('Login response:', data);
    if (response.ok) {
      token = data.token;
      currentUser = data.user;
      localStorage.setItem('token', token);
      localStorage.setItem('user', JSON.stringify(currentUser));
      showLoggedInState();
      showHome();
    } else {
      alert(data.error);
    }
  } catch (error) {
    console.error('Login error:', error);
  }
}

async function register(event) {
  console.log('register function called');
  if (event) event.preventDefault();
  const name = document.getElementById('register-name').value;
  const email = document.getElementById('register-email').value;
  const phone = document.getElementById('register-phone').value;
  const password = document.getElementById('register-password').value;

  console.log('Register attempt:', name, email);

  try {
    const response = await fetch(`${API_BASE}/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, email, phone, password })
    });

    const data = await response.json();
    console.log('Register response:', data);
    if (response.ok) {
      alert('Registration successful! Please login.');
      showLogin();
    } else {
      alert(data.error);
    }
  } catch (error) {
    console.error('Register error:', error);
  }
}

async function loadProducts() {
  try {
    const response = await fetch(`${API_BASE}/products`);
    const products = await response.json();
    displayProducts(products, productsList);
  } catch (error) {
    console.error('Load products error:', error);
  }
}

async function searchProducts() {
  const search = searchInput.value;
  const category = categoryFilter.value;

  try {
    const params = new URLSearchParams();
    if (search) params.append('search', search);
    if (category) params.append('category', category);

    const response = await fetch(`${API_BASE}/products?${params}`);
    const products = await response.json();
    displayProducts(products, productsList);
  } catch (error) {
    console.error('Search products error:', error);
  }
}

async function addProduct() {
  const title = document.getElementById('product-title').value;
  const description = document.getElementById('product-description').value;
  const price = document.getElementById('product-price').value;
  const category = document.getElementById('product-category').value;
  const image = document.getElementById('product-image').files[0];

  const formData = new FormData();
  formData.append('title', title);
  formData.append('description', description);
  formData.append('price', price);
  formData.append('category', category);
  if (image) formData.append('image', image);

  try {
    const response = await fetch(`${API_BASE}/products`, {
      method: 'POST',
      headers: { 'Authorization': `Bearer ${token}` },
      body: formData
    });

    const data = await response.json();
    if (response.ok) {
      alert('Product added successfully!');
      // Clear form
      document.getElementById('product-title').value = '';
      document.getElementById('product-description').value = '';
      document.getElementById('product-price').value = '';
      document.getElementById('product-image').value = '';
      loadProducts();
    } else {
      alert('Error: ' + (data.error || 'Failed to add product'));
    }
  } catch (error) {
    console.error('Add product error:', error);
  }
}

async function loadMyProducts() {
  if (!token) {
    alert('Please login first!');
    showLogin();
    return;
  }

  try {
    const response = await fetch(`${API_BASE}/products/my`, {
      headers: { 'Authorization': `Bearer ${token}` }
    });
    const products = await response.json();
    displayProducts(products, myProductsList);
  } catch (error) {
    console.error('Load my products error:', error);
  }
}

function displayProducts(products, container) {
  container.innerHTML = '';
  
  if (!products || products.length === 0) {
    container.innerHTML = '<p style="text-align:center; color:#666;">No products found</p>';
    return;
  }

  products.forEach(product => {
    const productCard = document.createElement('div');
    productCard.className = 'product-card';
    const sellerPhone = product.seller_phone || '';
    
    productCard.innerHTML = `
      ${product.image ? `<img src="/uploads/${product.image}" alt="${product.title}" style="width:100%; height:200px; object-fit:cover;">` : '<div style="width:100%; height:200px; background:#ddd; display:flex; align-items:center; justify-content:center; color:#999;">No Image</div>'}
      <h3>${product.title}</h3>
      <p>${product.description}</p>
      <p style="font-weight:bold;">Price: Rs ${product.price}</p>
      <p>Category: ${product.category}</p>
      <p>Seller: ${product.seller_name} (${product.seller_email})</p>
      ${sellerPhone ? `<button onclick="contactSeller('${sellerPhone}')" style="background:#25d366; color:white; padding:8px 16px; border:none; border-radius:4px; cursor:pointer; width:100%;">📱 Contact via WhatsApp</button>` : '<button disabled style="opacity:0.5; padding:8px 16px; width:100%;">Phone not available</button>'}
    `;
    container.appendChild(productCard);
  });
}

function contactSeller(phone) {
  if (phone) {
    const message = encodeURIComponent('Hi, I am interested in your product on Student Marketplace.');
    window.open(`https://wa.me/${phone}?text=${message}`, '_blank');
  } else {
    alert('Seller phone number not available');
  }
}
