let cart = [];


const productCards = document.querySelectorAll('.card');   
const cartEl = document.getElementById('cart');            
const cartTotalEl = document.getElementById('cart-total'); 


function getProductFromCard(card, id) {
  const name = card.querySelector('h3').textContent.trim();
  const priceText = card.querySelector('p').textContent.trim();

  
  const numericPrice = Number(priceText.replace(/[^0-9.]/g, ''));

  return {
    id,
    name,
    price: numericPrice
  };
}


productCards.forEach((card, index) => {
  const addBtn = card.querySelector('button');

  
  const product = getProductFromCard(card, index + 1);

  addBtn.addEventListener('click', () => {
    const existingItem = cart.find(item => item.id === product.id);

    if (existingItem) {
      existingItem.qty += 1;
    } else {
      cart.push({ ...product, qty: 1 });
    }

    renderCart();
  });
});

function renderCart() {
  cartEl.innerHTML = '';

  cart.forEach(item => {
    const itemDiv = document.createElement('div');
    itemDiv.className = 'cart-item';
    itemDiv.innerHTML = `
      <span>${item.name}</span>
      <span>₹${item.price}</span>
      <button class="decrease">−</button>
      <span class="qty">${item.qty}</span>
      <button class="increase">+</button>
      <span>₹${item.price * item.qty}</span>
    `;

    const incBtn = itemDiv.querySelector('.increase');
    const decBtn = itemDiv.querySelector('.decrease');

    incBtn.addEventListener('click', () => {
      item.qty += 1;
      renderCart();
    });

    decBtn.addEventListener('click', () => {
      if (item.qty > 1) {
        item.qty -= 1;
      } else {
        cart = cart.filter(cartItem => cartItem.id !== item.id);
      }
      renderCart();
    });

    cartEl.appendChild(itemDiv);
  });

  updateTotal();
}

function updateTotal() {
  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  cartTotalEl.textContent = total;
}