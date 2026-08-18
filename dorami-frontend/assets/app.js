const fallback = [
  ['Crimson Promise', 'Bouquets', 2190, 'category-1.webp'],
  ['Blush Garden', 'Arrangements', 2790, 'category-2.webp'],
  ['Golden Moments Hamper', 'Gift Hampers', 3490, 'category-3.webp'],
  ['Cuddle Bear', 'Soft Toys', 1290, 'category-4.webp'],
  ['Chocolate Reverie', 'Cakes', 1890, 'category-5.webp'],
  ['Peace Lily', 'Plants', 990, 'category-6.webp']
].map((p, i) => ({
  id: i + 1,
  name: p[0],
  category: p[1],
  price: p[2],
  image: 'assets/images/' + p[3],
  description: 'Thoughtfully prepared and beautifully presented.',
  stock: 20
}));

let products = fallback, active = 'all', cart = JSON.parse(localStorage.getItem('dorami-cart') || '{}');
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)], money = n => '৳' + Number(n).toLocaleString('en-BD');

function load() {
  renderProducts();
  renderCart();
}

function renderProducts() {
  let q = $('#search').value.toLowerCase();
  let list = products.filter(p => (active === 'all' || p.category === active) && (p.name + ' ' + p.category).toLowerCase().includes(q));
  $('#products').innerHTML = list.length ? list.map(p => `
    <article class="product">
      <div class="product-img">
        <img src="${p.image}" alt="${p.name}">
        <span>${p.category}</span>
      </div>
      <div class="product-info">
        <h3>${p.name}</h3>
        <p>${p.description || 'Handcrafted with love.'}</p>
        <div>
          <b>${money(p.price)}</b>
          <button onclick="add(${p.id})">Add +</button>
        </div>
      </div>
    </article>
  `).join('') : '<p class="empty">No gifts found. Try another search.</p>';
}

window.add = id => {
  cart[id] = (cart[id] || 0) + 1;
  save();
  openCart();
};

function save() {
  localStorage.setItem('dorami-cart', JSON.stringify(cart));
  renderCart();
}

function renderCart() {
  let entries = Object.entries(cart), total = 0, count = 0;
  $('#cartItems').innerHTML = entries.length ? entries.map(([id, q]) => {
    let p = products.find(x => x.id == id);
    if (!p) return '';
    total += p.price * q;
    count += q;
    return `
      <div class="cart-row">
        <img src="${p.image}">
        <div>
          <b>${p.name}</b>
          <small>${money(p.price)}</small>
          <div class="qty">
            <button onclick="qty(${id},-1)">−</button>
            <span>${q}</span>
            <button onclick="qty(${id},1)">+</button>
          </div>
        </div>
      </div>
    `;
  }).join('') : '<div class="empty">Your cart is waiting for something beautiful.</div>';

  $('#subtotal').textContent = money(total);
  $('#cartCount').textContent = count;
}

window.qty = (id, d) => {
  cart[id] += d;
  if (cart[id] < 1) delete cart[id];
  save();
};

function openCart() {
  $('#cart').classList.add('open');
  $('.backdrop').classList.add('show');
}

function closeCart() {
  $('#cart').classList.remove('open');
  $('.backdrop').classList.remove('show');
}

$$('.cart-open').forEach(x => x.onclick = openCart);
$('.close').onclick = closeCart;
$('.backdrop').onclick = closeCart;
$('#menu').onclick = () => $('#nav').classList.toggle('open');

$$('[data-cat]').forEach(b => b.onclick = () => {
  $$('[data-cat]').forEach(x => x.classList.remove('active'));
  b.classList.add('active');
  active = b.dataset.cat;
  renderProducts();
});

$$('[data-filter]').forEach(a => a.onclick = () => {
  active = a.dataset.filter;
  setTimeout(renderProducts);
});

$('#search').oninput = renderProducts;
$('#searchBtn').onclick = () => {
  $('#shop').scrollIntoView();
  setTimeout(() => $('#search').focus(), 500);
};

$('#checkoutBtn').onclick = () => {
  if (!Object.keys(cart).length) return;
  closeCart();
  const formMsg = $('#checkout .form-msg');
  if (formMsg) formMsg.innerHTML = '';
  const orderForm = $('#orderForm');
  if (orderForm) orderForm.style.display = 'grid';
  $('#checkout').showModal();
};

$('.dialog-close').onclick = () => $('#checkout').close();

$('#orderForm').onsubmit = e => {
  e.preventDefault();
  const form = e.target;
  const msg = form.querySelector('.form-msg');
  const code = 'DOR-' + Math.floor(1000 + Math.random() * 9000);

  // Clear cart
  cart = {};
  save();

  // Hide form fields & show confirmation message
  msg.innerHTML = `
    <div style="background:#f0fdf4; border:1px solid #bbf7d0; color:#166534; padding:22px 18px; border-radius:12px; text-align:center; margin-top:10px; box-shadow:0 4px 15px rgba(22,101,52,0.08);">
      <div style="font-size:42px; margin-bottom:8px;">🎉</div>
      <h3 style="margin:0 0 6px 0; font-family:var(--serif); font-size:24px; color:#15803d;">Order Done!</h3>
      <p style="margin:6px 0 12px 0; font-size:15px; color:#166534; line-height:1.5;">We will send it to you soon.</p>
      <div style="display:inline-block; background:#ffffff; border:1px solid #86efac; padding:6px 16px; border-radius:20px; font-weight:600; font-size:13px; color:#14532d; margin-bottom:12px;">
        Order Code: #${code}
      </div>
      <div style="font-size:13px; color:#374151; border-top:1px dashed #cbd5e1; padding-top:12px; margin-top:8px;">
        💵 Payment Method: <strong>Cash on Delivery (COD)</strong>
      </div>
      <button type="button" onclick="document.querySelector('#checkout').close()" class="btn wide" style="margin-top:18px; background:#166534; border-color:#166534;">Continue Shopping</button>
    </div>
  `;

  form.reset();
  form.style.display = 'none';
};

$('#contactForm').onsubmit = e => {
  e.preventDefault();
  const f = e.target;
  const b = f.querySelector('.form-msg');
  b.innerHTML = `
    <div style="background:#f0fdf4; border:1px solid #bbf7d0; color:#166534; padding:12px 16px; border-radius:8px; margin-top:10px; font-size:14px;">
      ✓ Thank you! Message received. We'll contact you soon.
    </div>
  `;
  f.reset();
};

load();
