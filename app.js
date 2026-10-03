const products = [
  { id: 1, name: "Wireless Headphones", price: 129 },
  { id: 2, name: "Smart Watch", price: 199 },
  { id: 3, name: "Portable Speaker", price: 89 },
  { id: 4, name: "Gaming Mouse", price: 59 },
];

const cart = [];

const productsContainer = document.getElementById("products");
const cartItems = document.getElementById("cartItems");
const cartTotal = document.getElementById("cartTotal");

function renderProducts() {
  productsContainer.innerHTML = "";

  products.forEach((product) => {
    const card = document.createElement("article");
    card.className = "product-card";

    card.innerHTML = `
      <h3>${product.name}</h3>
      <p>$${product.price}</p>
      <button data-id="${product.id}">Add to Cart</button>
    `;

    card.querySelector("button").addEventListener("click", () => addToCart(product.id));
    productsContainer.appendChild(card);
  });
}

function addToCart(productId) {
  const product = products.find((item) => item.id === productId);
  if (!product) {
    return;
  }

  cart.push(product);
  renderCart();
}

function renderCart() {
  cartItems.innerHTML = "";

  cart.forEach((item, index) => {
    const row = document.createElement("li");
    row.innerHTML = `<span>${item.name}</span><span>$${item.price}</span>`;
    row.title = `Item ${index + 1}`;
    cartItems.appendChild(row);
  });

  const total = cart.reduce((sum, item) => sum + item.price, 0);
  cartTotal.textContent = String(total);
}

document.getElementById("shopNowBtn").addEventListener("click", () => {
  document.getElementById("products").scrollIntoView({ behavior: "smooth" });
});

document.getElementById("checkoutBtn").addEventListener("click", () => {
  if (cart.length === 0) {
    alert("Your cart is empty.");
    return;
  }

  alert(`Checkout ready for ${cart.length} item(s), total $${cartTotal.textContent}.`);
});

renderProducts();
