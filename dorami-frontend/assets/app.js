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
  bindEvents();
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

function bindEvents() {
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
    resetCheckoutDialog();
    $('#checkout').showModal();
  };

  $('.dialog-close').onclick = () => $('#checkout').close();

  bindOrderForm();

  if ($('#contactForm')) {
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
  }
}

function bindOrderForm() {
  const orderForm = $('#orderForm');
  if (!orderForm) return;

  orderForm.onsubmit = e => {
    e.preventDefault();
    const code = 'DOR-' + Math.floor(1000 + Math.random() * 9000);

    // Clear cart
    cart = {};
    save();

    // Transform modal content into confirmation screen
    const dialog = $('#checkout');
    dialog.innerHTML = `
      <button class="dialog-close" aria-label="Close" onclick="resetCheckoutDialog(); document.querySelector('#checkout').close()">×</button>
      <div style="background:#f0fdf4; border:1px solid #bbf7d0; color:#166534; padding:28px 20px; border-radius:12px; text-align:center; box-shadow:0 4px 15px rgba(22,101,52,0.08);">
        <div style="font-size:48px; margin-bottom:12px;">🎉</div>
        <h3 style="margin:0 0 8px 0; font-family:var(--serif); font-size:26px; color:#15803d;">Order Done!</h3>
        <p style="margin:8px 0 16px 0; font-size:16px; color:#166534; line-height:1.5;">We will send it to you soon.</p>
        <div style="display:inline-block; background:#ffffff; border:1px solid #86efac; padding:8px 18px; border-radius:20px; font-weight:600; font-size:14px; color:#14532d; margin-bottom:14px;">
          Order Code: #${code}
        </div>
        <div style="font-size:13px; color:#374151; border-top:1px dashed #cbd5e1; padding-top:14px; margin-top:8px;">
          💵 Payment Method: <strong>Cash on Delivery (COD)</strong>
        </div>
        <button type="button" onclick="resetCheckoutDialog(); document.querySelector('#checkout').close()" class="btn wide" style="margin-top:20px; background:#166534; border-color:#166534;">Continue Shopping</button>
      </div>
    `;
  };
}

window.resetCheckoutDialog = function() {
  const dialog = $('#checkout');
  if (!dialog) return;
  dialog.innerHTML = `
    <button class="dialog-close" aria-label="Close" onclick="document.querySelector('#checkout').close()">×</button>
    <div class="payment-badge">
      <i>💵</i> Cash on Delivery (COD) Only
    </div>
    <form id="orderForm">
      <h2>Delivery details</h2>
      <p>৳120 delivery charge in Dhaka (Free delivery on orders above ৳3,000).</p>
      <input name="name" placeholder="Full name" required>
      <input name="phone" placeholder="Phone number" required>
      <input name="email" type="email" placeholder="Email (optional)">
      <textarea name="address" placeholder="Full delivery address in Dhaka" required></textarea>
      <textarea name="note" placeholder="Gift note / special delivery instructions (optional)"></textarea>
      <button class="btn wide">Place Order (Cash on Delivery)</button>
    </form>
    <div class="form-msg"></div>
  `;
  bindOrderForm();
};

load();
