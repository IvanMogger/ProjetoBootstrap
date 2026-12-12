const products = [
    { id: 1, name: "Rocket", price: 5000, rarity: "Comum", category: "Fruta", image: "assets/Rocket_Fruit.webp" },
    { id: 2, name: "Flame", price: 250000, rarity: "Incomum", category: "Fruta", image: "assets/Flame_Fruit.webp" },
    { id: 3, name: "Ice", price: 350000, rarity: "Incomum", category: "Fruta", image: "assets/Ice_Fruit.webp" },
    { id: 4, name: "Light", price: 650000, rarity: "Raro", category: "Fruta", image: "assets/Light_Fruit.webp" },
    { id: 5, name: "Magma", price: 960000, rarity: "Raro", category: "Fruta", image: "assets/Magma_Fruit.webp" },
    { id: 6, name: "Buddha", price: 1200000, rarity: "Lendário", category: "Fruta", image: "assets/Buddha_Fruit.webp" },
    { id: 7, name: "Portal", price: 1900000, rarity: "Lendário", category: "Fruta", image: "assets/Portal_Fruit.webp" },
    { id: 8, name: "Lighting", price: 2100000, rarity: "Lendário", category: "Fruta", image: "assets/Lightning_Fruit.webp" },
    { id: 9, name: "Tiger", price: 5000000, rarity: "Mítico", category: "Fruta", image: "assets/Tiger_Fruit.webp" },
    { id: 10, name: "Kitsune", price: 8000000, rarity: "Mítico", category: "Fruta", image: "assets/Kitsune_Fruit.webp" },
    { id: 11, name: "Dragon", price: 15000000, rarity: "Mítico", category: "Fruta", image: "assets/Dragon_Fruit.webp" },
    { id: 12, name: "Katana", price: 1000, rarity: "Comum", category: "Espada", image: "assets/Katana.webp" },
    { id: 13, name: "Cutlass", price: 1000, rarity: "Comum", category: "Espada", image: "assets/Cutlass.webp" },
    { id: 14, name: "Iron Mace", price: 25000, rarity: "Incomum", category: "Espada", image: "assets/Iron_Mace.webp" },
    { id: 15, name: "Triple Katana", price: 60000, rarity: "Incomum", category: "Espada", image: "assets/Triple_Katana.webp" },
    { id: 16, name: "Soul Cane", price: 750000, rarity: "Raro", category: "Espada", image: "assets/Soul_Cane.webp" },
    { id: 17, name: "Dragonheart", price: 1400000, rarity: "Lendário", category: "Espada", image: "assets/Dragonheart.webp" },
    { id: 18, name: "Fox Lamp", price: 1400000, rarity: "Lendário", category: "Espada", image: "assets/Fox_Lamp.webp" },
    { id: 19, name: "Spikey Trident", price: 1400000, rarity: "Lendário", category: "Espada", image: "assets/Spikey_Trident.webp" },
    { id: 20, name: "Shark Anchor", price: 180000, rarity: "Lendário", category: "Espada", image: "assets/Shark_Anchor.webp" },
    { id: 21, name: "Cursed Dual Katana", price: 5000000, rarity: "Mítico", category: "Espada", image: "assets/Cursed_Dual_Katana.webp" },
    { id: 22, name: "True Triple Katana", price: 6000000, rarity: "Mítico", category: "Espada", image: "assets/True_Triple_Katana.webp" },
    { id: 23, name: "Dark Blade", price: 20000000, rarity: "Mítico", category: "Espada", image: "assets/Dark_Blade.webp" },
    { id: 24, name: "Slingshot", price: 5000, rarity: "Comum", category: "Arma", image: "assets/Slingshot.webp" },
    { id: 25, name: "Musket", price: 8000, rarity: "Incomum", category: "Arma", image: "assets/Musket.webp" },
    { id: 26, name: "Flintlock", price: 10500, rarity: "Incomum", category: "Arma", image: "assets/Flintlock.webp" },
    { id: 27, name: "Acidum Rifle", price: 100000, rarity: "Raro", category: "Arma", image: "assets/Acidum_Rifle.webp" },
    { id: 28, name: "Bazooka", price: 150000, rarity: "Lendário", category: "Arma", image: "assets/Bazooka.webp" },
    { id: 29, name: "Magma Blaster", price: 160000, rarity: "Lendário", category: "Arma", image: "assets/Magma_Blaster.webp" },
    { id: 30, name: "Kabucha", price: 165000, rarity: "Lendário", category: "Arma", image: "assets/Kabucha.webp" },
    { id: 31, name: "Dragonstorm", price: 300000, rarity: "Lendário", category: "Arma", image: "assets/Dragonstorm.webp" },
    { id: 32, name: "Skull Guitar", price: 500000, rarity: "Mítico", category: "Arma", image: "assets/Skull_Guitar.webp" }
];

const categories = ["Espada", "Arma", "Fruta"];
const rarities = ["Comum", "Incomum", "Raro", "Lendário", "Mítico"];

let cart = [];

const grid = document.getElementById('productsGrid');
const emptyMessage = document.getElementById('emptyProducts');
const searchInput = document.getElementById('searchInput');
const raritySelect = document.getElementById('raritySelect');
const categorySelect = document.getElementById('categorySelect');
const minPriceInput = document.getElementById('minPriceInput');
const maxPriceInput = document.getElementById('maxPriceInput');
const clearFiltersBtn = document.getElementById('clearFiltersBtn');

const cartSidebar = document.getElementById('cartSidebar');
const cartOverlay = document.getElementById('cartOverlay');
const cartToggleBtn = document.getElementById('cartToggleBtn');
const closeCartBtn = document.getElementById('closeCartBtn');
const cartItemsList = document.getElementById('cartItemsList');
const cartCount = document.getElementById('cartCount');
const totalVal = document.getElementById('totalVal');
const checkoutBtn = document.getElementById('checkoutBtn');

const trashIcon = `<svg width="16" height="16" viewBox="0 0 24 24" fill="#ef4444"><path d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z"/></svg>`;

function formatPrice(value) {
    return '$ ' + value.toLocaleString('pt-BR', { maximumFractionDigits: 0 });
}

function imageTag(item) {
    return `<img src="${item.image}" alt="${item.name}" loading="lazy" onerror="this.style.visibility='hidden'">`;
}

function fillSelect(select, values) {
    values.forEach(v => select.innerHTML += `<option value="${v}">${v}</option>`);
}

function showProducts(list) {
    grid.innerHTML = '';

    if (list.length === 0) {
        grid.style.display = 'none';
        emptyMessage.style.display = 'block';
        return;
    }

    grid.style.display = 'flex';
    emptyMessage.style.display = 'none';

    list.forEach(p => {
        const col = document.createElement('div');
        col.className = 'col-12 product-col';
        col.innerHTML = `
            <article class="card product-card h-100">
                <div class="product-img bg-${p.rarity}">${imageTag(p)}</div>
                <div class="card-body p-0">
                    <h3 class="card-title product-title">${p.name}</h3>
                    <div class="product-info-tags">
                        <span class="tag r-${p.rarity}">${p.rarity}</span>
                        <span class="tag">${p.category}</span>
                    </div>
                    <div class="product-price">${formatPrice(p.price)}</div>
                </div>
                <button class="btn btn-primary btn-add-cart" onclick="addToCart(${p.id}, this)">Adicionar ao Carrinho</button>
            </article>
        `;
        grid.appendChild(col);
    });
}

function filterProducts() {
    const name = searchInput.value.toLowerCase().trim();
    const rarity = raritySelect.value;
    const category = categorySelect.value;
    const minPrice = parseFloat(minPriceInput.value) || 0;
    const maxPrice = parseFloat(maxPriceInput.value) || Infinity;

    showProducts(products.filter(p =>
        p.name.toLowerCase().includes(name) &&
        (rarity === 'all' || p.rarity === rarity) &&
        (category === 'all' || p.category === category) &&
        p.price >= minPrice && p.price <= maxPrice
    ));
}

function toggleCart() {
    cartSidebar.classList.toggle('open');
    cartOverlay.classList.toggle('open');
    document.body.classList.toggle('cart-open', cartSidebar.classList.contains('open'));
}

function playEffect(element, className) {
    element.classList.remove(className);
    void element.offsetWidth;
    element.classList.add(className);
}

function addToCart(id, button) {
    const item = cart.find(i => i.id === id);

    if (item) {
        item.quantity++;
    } else {
        cart.push({ ...products.find(p => p.id === id), quantity: 1 });
    }
    renderCart();

    playEffect(cartCount, 'bump');
    if (button) playEffect(button, 'added');
}

function updateQuantity(id, amount) {
    const item = cart.find(i => i.id === id);
    item.quantity += amount;

    if (item.quantity <= 0) {
        cart = cart.filter(i => i.id !== id);
    }
    renderCart();
}

function removeFromCart(id) {
    cart = cart.filter(i => i.id !== id);
    renderCart();
}

function renderCart() {
    cartItemsList.innerHTML = '';
    let totalItems = 0;
    let totalPrice = 0;

    cart.forEach(item => {
        totalItems += item.quantity;
        totalPrice += item.price * item.quantity;

        const row = document.createElement('div');
        row.className = 'cart-item';
        row.innerHTML = `
            <div class="product-img cart-item-thumb bg-${item.rarity}">${imageTag(item)}</div>
            <div class="cart-item-details">
                <div class="cart-item-title">${item.name}</div>
                <div class="cart-item-price">${formatPrice(item.price)}</div>
                <div class="cart-item-qty">
                    <button onclick="updateQuantity(${item.id}, -1)">-</button>
                    <span>${item.quantity}</span>
                    <button onclick="updateQuantity(${item.id}, 1)">+</button>
                </div>
            </div>
            <button class="btn-remove-item" onclick="removeFromCart(${item.id})" aria-label="Remover item">${trashIcon}</button>
        `;
        cartItemsList.appendChild(row);
    });

    cartCount.textContent = totalItems;
    totalVal.textContent = formatPrice(totalPrice);
    checkoutBtn.disabled = cart.length === 0;
}

fillSelect(raritySelect, rarities.filter(r => products.some(p => p.rarity === r)));
fillSelect(categorySelect, categories);

searchInput.addEventListener('input', filterProducts);
minPriceInput.addEventListener('input', filterProducts);
maxPriceInput.addEventListener('input', filterProducts);
raritySelect.addEventListener('change', filterProducts);
categorySelect.addEventListener('change', filterProducts);

clearFiltersBtn.addEventListener('click', () => {
    searchInput.value = '';
    minPriceInput.value = '';
    maxPriceInput.value = '';
    raritySelect.value = 'all';
    categorySelect.value = 'all';
    filterProducts();
});

cartToggleBtn.addEventListener('click', toggleCart);
closeCartBtn.addEventListener('click', toggleCart);
cartOverlay.addEventListener('click', toggleCart);

checkoutBtn.addEventListener('click', () => {
    alert('Compra finalizada com sucesso!');
    cart = [];
    renderCart();
    toggleCart();
});

showProducts(products);
