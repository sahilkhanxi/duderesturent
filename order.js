const WA_NUMBER = "919876543210";

const dishes = [
  { id: 1, name: "Paneer Tikka", cat: "starters", price: 320, type: "veg", spicy: true, chef: true, img: "https://images.unsplash.com/photo-1598515214211-89d3c73ae83b?w=800&q=80" },
  { id: 2, name: "Crispy Corn Pepper", cat: "starters", price: 260, type: "veg", spicy: true, chef: false, img: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=800&q=80" },
  { id: 3, name: "Chicken Malai Tikka", cat: "starters", price: 390, type: "nonveg", spicy: false, chef: true, img: "https://images.unsplash.com/photo-1529563021893-cc83c992d75d?w=800&q=80" },
  { id: 4, name: "Dal Makhani", cat: "mains", price: 310, type: "veg", spicy: false, chef: false, img: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=800&q=80" },
  { id: 5, name: "Paneer Butter Masala", cat: "mains", price: 340, type: "veg", spicy: false, chef: true, img: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=800&q=80" },
  { id: 6, name: "Butter Chicken", cat: "mains", price: 420, type: "nonveg", spicy: true, chef: true, img: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=800&q=80" },
  { id: 7, name: "Mutton Rogan Josh", cat: "mains", price: 490, type: "nonveg", spicy: true, chef: false, img: "https://images.unsplash.com/photo-1534939561126-855b8675edd7?w=800&q=80" },
  { id: 8, name: "Veg Biryani", cat: "biryani", price: 330, type: "veg", spicy: true, chef: false, img: "https://images.unsplash.com/photo-1631515243349-e0cb75fb8d3a?w=800&q=80" },
  { id: 9, name: "Chicken Dum Biryani", cat: "biryani", price: 430, type: "nonveg", spicy: true, chef: true, img: "https://images.unsplash.com/photo-1701579231305-d84d8af9a3fd?w=800&q=80" },
  { id: 10, name: "Mutton Biryani", cat: "biryani", price: 520, type: "nonveg", spicy: true, chef: true, img: "https://images.unsplash.com/photo-1599043513900-ed6fe01d3833?w=800&q=80" },
  { id: 11, name: "Gulab Jamun", cat: "desserts", price: 160, type: "veg", spicy: false, chef: false, img: "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=800&q=80" },
  { id: 12, name: "Chocolate Brownie", cat: "desserts", price: 210, type: "veg", spicy: false, chef: true, img: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=800&q=80" },
  { id: 13, name: "Mojito", cat: "beverages", price: 180, type: "veg", spicy: false, chef: false, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQwwBtFJaHC0hKl5y0uodW6zXvgX3rkgXY1mQ&s" },
  { id: 14, name: "Cold Coffee", cat: "beverages", price: 170, type: "veg", spicy: false, chef: false, img: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=800&q=80" }
];

const cart = new Map();
let activeCategory = "all";

const dishGrid = document.getElementById("dishGrid");
const searchInput = document.getElementById("searchInput");
const cartItems = document.getElementById("cartItems");
const cartCount = document.getElementById("cartCount");
const cartTotal = document.getElementById("cartTotal");
const custName = document.getElementById("custName");
const custPhone = document.getElementById("custPhone");
const custAddress = document.getElementById("custAddress");

function getBadges(d) {
  const badges = [
    `<span class="badge ${d.type === "veg" ? "badge--veg" : "badge--nonveg"}">${d.type === "veg" ? "Veg" : "Non-veg"}</span>`
  ];
  if (d.spicy) badges.push('<span class="badge badge--spicy">Spicy</span>');
  if (d.chef) badges.push('<span class="badge badge--chef">Chef Special</span>');
  return badges.join("");
}

function renderDishes() {
  const q = searchInput.value.trim().toLowerCase();
  const filtered = dishes.filter((d) => {
    const byCat = activeCategory === "all" || d.cat === activeCategory;
    const bySearch = d.name.toLowerCase().includes(q);
    return byCat && bySearch;
  });

  dishGrid.innerHTML = filtered
    .map((d) => {
      const qty = cart.get(d.id) || 0;
      return `
      <article class="dish">
        <img src="${d.img}" alt="${d.name}" loading="lazy">
        <div class="dish-body">
          <h3>${d.name}</h3>
          <p class="meta">${d.cat.toUpperCase()}</p>
          <div class="dish-badges">${getBadges(d)}</div>
          <div class="dish-row">
            <span class="price">Rs ${d.price}</span>
            <div class="qty">
              <button data-act="dec" data-id="${d.id}" aria-label="Decrease ${d.name}">-</button>
              <span>${qty}</span>
              <button data-act="inc" data-id="${d.id}" aria-label="Increase ${d.name}">+</button>
            </div>
          </div>
        </div>
      </article>`;
    })
    .join("");
}

function renderCart() {
  const selected = dishes.filter((d) => cart.get(d.id));
  if (!selected.length) {
    cartItems.innerHTML = "<p class='meta'>No items selected yet.</p>";
    cartCount.textContent = "0 items";
    cartTotal.textContent = "Rs 0";
    return;
  }

  let totalQty = 0;
  let totalAmount = 0;
  cartItems.innerHTML = selected
    .map((d) => {
      const qty = cart.get(d.id);
      const amount = qty * d.price;
      totalQty += qty;
      totalAmount += amount;
      return `<div class="cart-item"><span>${d.name} x ${qty}</span><strong>Rs ${amount}</strong></div>`;
    })
    .join("");

  cartCount.textContent = `${totalQty} item${totalQty > 1 ? "s" : ""}`;
  cartTotal.textContent = `Rs ${totalAmount}`;
}

document.addEventListener("click", (e) => {
  const btn = e.target.closest("button[data-act]");
  if (!btn) return;
  const id = Number(btn.dataset.id);
  const act = btn.dataset.act;
  const current = cart.get(id) || 0;
  if (act === "inc") cart.set(id, current + 1);
  if (act === "dec") {
    if (current <= 1) cart.delete(id);
    else cart.set(id, current - 1);
  }
  renderDishes();
  renderCart();
});

document.querySelectorAll(".filter").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".filter").forEach((b) => b.classList.remove("is-active"));
    btn.classList.add("is-active");
    activeCategory = btn.dataset.cat;
    renderDishes();
  });
});

searchInput.addEventListener("input", renderDishes);

document.getElementById("orderBtn").addEventListener("click", () => {
  const selected = dishes.filter((d) => cart.get(d.id));
  if (!selected.length) {
    alert("Please add at least 1 dish.");
    return;
  }
  if (!custName.value.trim() || !custPhone.value.trim() || !custAddress.value.trim()) {
    alert("Please fill name, phone, and delivery address.");
    return;
  }

  const lines = selected.map((d, i) => `${i + 1}. ${d.name} x ${cart.get(d.id)} - Rs ${d.price * cart.get(d.id)}`);
  const total = selected.reduce((sum, d) => sum + d.price * cart.get(d.id), 0);
  const msg =
    `Hello DUDE RESTURENT, I want to order:\n\n${lines.join("\n")}` +
    `\n\nTotal: Rs ${total}` +
    `\nName: ${custName.value.trim()}` +
    `\nPhone: ${custPhone.value.trim()}` +
    `\nAddress: ${custAddress.value.trim()}` +
    `\nPayment: Cash/Online`;

  window.open(`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(msg)}`, "_blank");
});

renderDishes();
renderCart();
