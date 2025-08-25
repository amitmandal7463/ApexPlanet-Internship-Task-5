// script.js — complete site logic (products, rendering, filters, cart, modals)
document.addEventListener('DOMContentLoaded', () => {
  // --- Product data (images from Unsplash/Pexels) ---
  const products = [
    {id:1, name:"Smart Watch", category:"electronics", price:999, rating:4.2, image:"Image/Smart Watch.webp"},
    {id:2, name:"Bluetooth Speaker", category:"electronics", price:1499, rating:4.7, image:"Image/Bluetooth Speaker.webp"},
    {id:3, name:"Wireless Earbuds", category:"electronics", price:1299, rating:4.5, image:"Image/Earbuds.webp"},
    {id:4, name:"Noise Cancelling Headphones", category:"electronics", price:3499, rating:4.8, image:"https://images.pexels.com/photos/3394666/pexels-photo-3394666.jpeg?auto=compress&w=800&q=80"},
    {id:5, name:"Gaming Mouse", category:"electronics", price:999, rating:4.4, image:"Image/Gaming Mouse.webp"},
    {id:6, name:"Tablet with Stylus", category:"electronics", price:12999, rating:4.6, image:"Image/Tablet with Stylus.jpeg"},
    {id:7, name:"Men's Casual T-Shirt", category:"fashion", price:499, rating:4.0, image:"Image/T-Shirt.webp"},
    {id:8, name:"Women's Kurti", category:"fashion", price:699, rating:4.1, image:"Image/Woman Kurti.jpeg"},
    {id:9, name:"Men's Running Shoes", category:"fashion", price:1599, rating:4.6, image:"Image/Mens Running Shoes.jpeg"},
    {id:10, name:"Women's Heels", category:"fashion", price:799, rating:4.1, image:"Image/Women's Heels.webp"},
    {id:11, name:"Denim Jacket", category:"fashion", price:1499, rating:4.5, image:"Image/Denim Jacket.jpeg"},
    {id:12, name:"Sofa Cover Set", category:"home", price:799, rating:4.0, image:"https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&w=800&q=80"},
    {id:13, name:"LED Night Lamp", category:"home", price:299, rating:3.9, image:"Image/LED night lamp.webp"},
    {id:14, name:"Ceramic Vase", category:"home", price:349, rating:3.7, image:"Image/Ceramic Vase.webp"},
    {id:15, name:"Decorative Wall Clock", category:"home", price:599, rating:4.0, image:"https://images.pexels.com/photos/707676/pexels-photo-707676.jpeg?auto=compress&w=800&q=80"},
    {id:16, name:"LED Strip Lights", category:"home", price:499, rating:4.4, image:"Image/LED Strip Lights.webp"},
    {id:17, name:"Football", category:"sports", price:899, rating:4.3, image:"https://assets.self-instruct.com/article/difference-between-soccer-and-football.png"},
    {id:18, name:"Cricket Bat", category:"sports", price:1599, rating:4.6, image:"https://tse3.mm.bing.net/th/id/OIP.OXhGnp63ObxAm5O6q7Ku8AHaFj?rs=1&pid=ImgDetMain&o=7&rm=3"},
    {id:19, name:"Badminton Racket Set", category:"sports", price:799, rating:4.2, image:"https://i5.walmartimages.com/asr/4ed8b649-5b2e-444d-a91a-487f026920f4.02c451fd5978745f5fbd385825d4253b.jpeg?odnWidth=1000&odnHeight=1000&odnBg=ffffff"},
    {id:20, name:"Yoga Mat", category:"sports", price:499, rating:4.4, image:"https://5.imimg.com/data5/SELLER/Default/2023/10/351405836/NO/JF/YQ/39785535/rubber-yoga-mat-1000x1000.jpg"},
    {id:21, name:"Tennis Ball Pack", category:"sports", price:299, rating:4.1, image:"https://nwscdn.com/media/wysiwyg/Tennis/Bucket_Of_Tennis_Balls_For_Tennis_Coaches.jpg"},
    {id:22, name:"Ladies Handbag", category:"fashion", price:1199, rating:4.2, image:"Image/Ladies Handbag.webp"},
    {id:23, name:"Men's Wallet", category:"fashion", price:499, rating:4.3, image:"Image/Mens Wallet.webp"},
    {id:24, name:"Leather Wallet", category:"fashion", price:799, rating:4.0, image:"https://th.bing.com/th/id/OIP.XYjwCi0UnTF9shcnXkDx6AHaEJ?w=291&h=180&c=7&r=0&o=5&dpr=1.3&pid=1.7"},
    {id:25, name:"Power Bank 10000mAh", category:"electronics", price:899, rating:4.3, image:"Image/Power Bank 10000mAh.webp"},
    {id:26, name:"Smartphone Stand", category:"electronics", price:299, rating:4.2, image:"Image/Smartphone Stand.webp"},
    {id:27, name:"Smartphone", category:"electronics", price:19999, rating:4.2, image:"Image/SmartPhone.jpeg"},
    {id:28, name:"Action Camera", category:"electronics", price:8099, rating:4.2, image:"Image/Action Camera.webp"},
    {id:29, name:"Sport T-shirt", category:"sports", price:299, rating:4.0, image:"Image/Sports T-Shirt.webp"},
    {id:30, name:"Curtains", category:"home", price:499, rating:4.1, image:"Image/Curtains (Set of 2).webp"},
    {id:31, name:"Casual Shirt", category:"fashion", price:399, rating:3.9, image:"Image/Casual Shirt.jpeg"},
    {id:32, name:"Floor or Door Mat", category:"home", price:199, rating:4.2, image:"Image/Floor Mat.jpg"},
    {id:33, name:"Laptop", category:"electronics", price:59999, rating:4.9, image:"Image/Lenovo Laptop.jpeg"},
    {id:34, name:"Wireless Keyboard & Mouse", category:"electronics", price:999, rating:4.8, image:"Image/Wireless Keyboard & Mouse Combo.webp"}

  ];

  // --- Select options data ---
  const CATEGORIES = [
    {key:"all",label:"All Categories"},
    {key:"electronics",label:"Electronics"},
    {key:"fashion",label:"Fashion"},
    {key:"home",label:"Home"},
    {key:"sports",label:"Sports"}
  ];
  const PRICES = [
    {key:"all",label:"All Prices"},
    {key:"low",label:"Below ₹500"},
    {key:"medium",label:"₹500 - ₹1000"},
    {key:"high",label:"Above ₹1000"}
  ];
  const RATINGS = [
    {key:"",label:"Sort by Rating"},
    {key:"high",label:"High to Low"},
    {key:"low",label:"Low to High"}
  ];

  // --- DOM refs ---
  const productList = document.getElementById("productList");
  const categoryFilter = document.getElementById("categoryFilter");
  const priceFilter = document.getElementById("priceFilter");
  const ratingSort = document.getElementById("ratingSort");
  const priceSort = document.getElementById("priceSort");
  const searchInput = document.getElementById("searchInput");
  const cartSidebar = document.getElementById("cartSidebar");
  const cartOverlay = document.getElementById("cartOverlay");
  const cartNavBtn = document.getElementById("cartNavBtn");
  const closeCartBtn = document.getElementById("closeCart");
  const cartCount = document.getElementById("cart-count");
  const cartItems = document.getElementById("cartItems");
  const cartTotal = document.getElementById("cartTotal");
  const checkoutBtn = document.getElementById("checkoutBtn");

  // modals & UI
  const quickViewModal = new bootstrap.Modal(document.getElementById('quickViewModal'));
  const modalTitle = document.getElementById("modalTitle");
  const modalImage = document.getElementById("modalImage");
  const modalDesc = document.getElementById("modalDesc");
  const modalPrice = document.getElementById("modalPrice");
  const modalRating = document.getElementById("modalRating");
  const modalAddCartBtn = document.getElementById("modalAddCartBtn");

  const paymentModal = new bootstrap.Modal(document.getElementById('paymentModal'));
  const paymentForm = document.getElementById('paymentForm');
  const paymentFields = document.getElementById('paymentFields');
  const paymentStatus = document.getElementById('paymentStatus');

  const authModal = new bootstrap.Modal(document.getElementById('authModal'));
  const loginForm = document.getElementById('loginForm');
  const registerForm = document.getElementById('registerForm');

  // state
  let cart = JSON.parse(localStorage.getItem("cart_v1")) || [];
  let currentModalProductId = null;
  let selectedPaymentMethod = "card";

  // fill select helpers
  function fillSelect(id, arr){
    const sel = document.getElementById(id);
    if(!sel) return;
    sel.innerHTML = arr.map(o=>`<option value="${o.key}">${o.label}</option>`).join("");
  }
  fillSelect('categoryFilter', CATEGORIES);
  fillSelect('priceFilter', PRICES);
  fillSelect('ratingSort', RATINGS);
  // add price sort select
  const ps = document.getElementById('priceSort');
  if(ps){
    ps.innerHTML = `<option value="">Sort by Price</option><option value="low">Low → High</option><option value="high">High → Low</option>`;
  }

  // --- Render products ---
  function renderProductsGrid(data){
    productList.innerHTML = "";
    if(!data || data.length===0){
      productList.innerHTML = `<div class="col-12 text-center"><p class="text-muted">No products found.</p></div>`;
      return;
    }
    data.forEach(product => {
      const col = document.createElement('div');
      col.className = "col-12 col-sm-6 col-md-4 col-lg-3";
      col.innerHTML = `
        <div class="card h-100">
          <img src="${product.image}" class="card-img-top product-img" alt="${product.name}" loading="lazy">
          <div class="card-body d-flex flex-column">
            <h6 class="card-title">${product.name}</h6>
            <div class="mb-2 text-warning">⭐ ${product.rating}</div>
            <div class="fw-bold text-primary mb-3">₹${product.price}</div>
            <div class="mt-auto d-grid gap-2">
              <button class="btn btn-outline-primary btn-sm" data-id="${product.id}" data-action="view">Quick View</button>
              <button class="btn btn-success btn-sm" data-id="${product.id}" data-action="add">Add to Cart</button>
            </div>
          </div>
        </div>
      `;
      productList.appendChild(col);
    });
  }

  // --- Filtering & Search (live) ---
  function filterProducts(){
    let data = [...products];
    const c = categoryFilter?.value;
    const p = priceFilter?.value;
    const r = ratingSort?.value;
    const psVal = priceSort?.value;
    const term = searchInput?.value.trim().toLowerCase();

    if(c && c!=='all') data = data.filter(x => x.category === c);
    if(p && p!=='all') {
      data = data.filter(x => {
        if(p==='low') return x.price < 500;
        if(p==='medium') return x.price >= 500 && x.price <= 1000;
        if(p==='high') return x.price > 1000;
        return true;
      });
    }
    if(r==='high') data.sort((a,b)=> (b.rating||0)-(a.rating||0));
    if(r==='low') data.sort((a,b)=> (a.rating||0)-(b.rating||0));
    if(psVal==='low') data.sort((a,b)=>a.price-b.price);
    if(psVal==='high') data.sort((a,b)=>b.price-a.price);
    if(term){
      data = data.filter(x => (x.name||"").toLowerCase().includes(term) || (x.category||"").toLowerCase().includes(term));
    }
    renderProductsGrid(data);
  }

  // --- Modal logic (exposed via delegation) ---
  function openModal(id){
    const p = products.find(x=>x.id===id);
    if(!p) return;
    currentModalProductId = id;
    modalTitle.textContent = p.name;
    modalImage.src = p.image;
    modalDesc.textContent = `Category: ${p.category}`;
    modalPrice.textContent = `Price: ₹${p.price}`;
    modalRating.textContent = `Rating: ⭐ ${p.rating}`;
    quickViewModal.show();
  }
  modalAddCartBtn?.addEventListener('click', () => {
    if(currentModalProductId) addToCart(currentModalProductId);
    quickViewModal.hide();
  });

  // --- Cart logic ---
  function saveCart(){ localStorage.setItem("cart_v1", JSON.stringify(cart)); renderCart(); }
  function addToCart(id){
    const p = products.find(x=>x.id===id);
    if(!p) return;
    const it = cart.find(x=>x.id===id);
    if(it) it.qty++;
    else cart.push({...p, qty:1});
    saveCart();
    showCart();
  }
  function removeFromCart(id){
    cart = cart.filter(x=>x.id!==id);
    saveCart();
  }
  function renderCart(){
    cartCount.textContent = cart.reduce((a,b)=>a+b.qty,0);
    cartTotal.textContent = cart.reduce((a,b)=>a+b.qty*b.price,0);
    if(!cart || cart.length===0){
      cartItems.innerHTML = `<div class="text-muted">Your cart is empty.</div>`;
      return;
    }
    cartItems.innerHTML = cart.map(item => `
      <div class="d-flex justify-content-between align-items-center mb-2">
        <div>
          <strong>${item.name}</strong>
          <div class="small text-muted">₹${item.price} × ${item.qty}</div>
        </div>
        <div class="btn-group">
          <button class="btn btn-sm btn-outline-secondary" data-action="inc" data-id="${item.id}">+</button>
          <button class="btn btn-sm btn-outline-secondary" data-action="dec" data-id="${item.id}">−</button>
          <button class="btn btn-sm btn-danger" data-action="rem" data-id="${item.id}">×</button>
        </div>
      </div>
    `).join("");
  }

  function showCart(){
    cartSidebar.classList.add('visible');
    cartOverlay.classList.add('visible');
    cartSidebar.setAttribute('aria-hidden','false');
  }
  function hideCart(){
    cartSidebar.classList.remove('visible');
    cartOverlay.classList.remove('visible');
    cartSidebar.setAttribute('aria-hidden','true');
  }

  // --- Payment fields update ---
  function updatePaymentFields(){
    if(!paymentFields) return;
    let html = "";
    switch(selectedPaymentMethod){
      case "card":
        html = `<input name="cardNumber" class="form-control mb-2" placeholder="Card Number" required>
                <input name="expiry" class="form-control mb-2" placeholder="Expiry MM/YY" required>
                <input name="cvv" class="form-control mb-2" placeholder="CVV" required>`;
        break;
      case "upi":
        html = `<input name="upi" class="form-control mb-2" placeholder="UPI ID" required>`;
        break;
      case "wallet":
        html = `<input name="wallet" class="form-control mb-2" placeholder="Wallet Phone" required>`;
        break;
      default:
        html = "";
    }
    paymentFields.innerHTML = html;
  }
  paymentForm?.addEventListener('change', e => {
    if(e.target && e.target.name === 'paymethod'){ selectedPaymentMethod = e.target.value || 'card'; updatePaymentFields(); }
  });
  paymentForm?.addEventListener('submit', e => {
    e.preventDefault();
    paymentStatus.textContent = "Payment Success! (Simulated)";
    setTimeout(()=>{ paymentStatus.textContent=""; paymentModal.hide(); cart = []; saveCart(); }, 1000);
  });

  // --- Auth forms (simulated) ---
  loginForm?.addEventListener('submit', e => {
    e.preventDefault();
    alert("Logged in! (Simulated)");
    authModal.hide();
  });
  registerForm?.addEventListener('submit', e => {
    e.preventDefault();
    const pwd = document.getElementById('registerPassword').value;
    const conf = document.getElementById('registerConfirm').value;
    if(pwd !== conf){ alert("Passwords do not match"); return; }
    alert("Registered! (Simulated)");
    authModal.hide();
  });

  // --- Event listeners (delegation) ---
  // product quick view / add buttons
  productList.addEventListener('click', e => {
    const btn = e.target.closest('button');
    if(!btn) return;
    const id = Number(btn.dataset.id);
    const action = btn.dataset.action;
    if(action === 'view') openModal(id);
    if(action === 'add') addToCart(id);
  });

  // cart open/close
  cartNavBtn?.addEventListener('click', showCart);
  closeCartBtn?.addEventListener('click', hideCart);
  cartOverlay?.addEventListener('click', hideCart);

  // cart item controls
  cartItems.addEventListener('click', e => {
    const btn = e.target.closest('button');
    if(!btn) return;
    const id = Number(btn.dataset.id);
    const action = btn.dataset.action;
    const it = cart.find(x=>x.id===id);
    if(!it) return;
    if(action === 'inc'){ it.qty++; saveCart(); }
    if(action === 'dec'){ it.qty = Math.max(1, it.qty-1); saveCart(); }
    if(action === 'rem'){ removeFromCart(id); }
  });

  // filters + search
  [categoryFilter, priceFilter, ratingSort, priceSort].forEach(el => el?.addEventListener('change', filterProducts));
  searchInput?.addEventListener('input', filterProducts);

  // checkout opens payment modal
  checkoutBtn?.addEventListener('click', () => {
    hideCart();
    paymentModal.show();
  });

  // keyboard: Esc closes cart if open
  document.addEventListener('keydown', e => { if(e.key === 'Escape') hideCart(); });

  // initial render
  renderProductsGrid(products);
  renderCart();
  updatePaymentFields();
});
