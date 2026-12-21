const foods = [
    {
        id: 1,
        name: "Pizza",
        price: 199,
        image: "https://images.unsplash.com/photo- pizza"
    },
    {
        id: 2,
        name: "Burger",
        price: 99,
        image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500"
    },
    {
        id: 3,
        name: "Biryani",
        price: 180,
        image: "https://images.unsplash.com/photo-1563379091339-03246963d96c?w=500"
    },
    {
        id: 4,
        name: "Pasta",
        price: 150,
        image: "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=500"
    },
    {
        id: 5,
        name: "French Fries",
        price: 80,
        image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=500"
    },
    {
        id: 6,
        name: "Sandwich",
        price: 120,
        image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=500"
    }
];

// Load saved cart
let cart = JSON.parse(localStorage.getItem("cart")) || [];

const foodContainer = document.getElementById("food-container");

function displayFoods(items = foods) {
    foodContainer.innerHTML = "";

    if (items.length === 0) {
        foodContainer.innerHTML = "<p>No food found.</p>";
        return;
    }

    items.forEach(food => {
        foodContainer.innerHTML += `
            <div class="food-card">
                <img src="${food.image}" alt="${food.name}">
                <h3>${food.name}</h3>
                <p>₹${food.price}</p>
                <button onclick="addToCart(${food.id})">
                    Add to Cart
                </button>
            </div>
        `;
    });
}

// Add food to cart
function addToCart(id) {
    const food = foods.find(item => item.id === id);

    const existing = cart.find(item => item.id === id);

    if (existing) {
        existing.quantity++;
    } else {
        cart.push({...food, quantity: 1});
    }

    saveCart();
    alert(food.name + " added to cart!");
}

// Save cart in localStorage
function saveCart() {
    localStorage.setItem("cart", JSON.stringify(cart));
    updateCart();
}

// Display cart
function updateCart() {
    const cartItems = document.getElementById("cart-items");

    cartItems.innerHTML = "";
    let total = 0;
    let count = 0;

    cart.forEach(item => {
        total += item.price * item.quantity;
        count += item.quantity;

        cartItems.innerHTML += `
            <div class="cart-item">
                <span>${item.name} - ₹${item.price}</span>

                <div>
                    <button onclick="changeQuantity(${item.id}, -1)">−</button>
                    ${item.quantity}
                    <button onclick="changeQuantity(${item.id}, 1)">+</button>
                </div>

                <strong>₹${item.price * item.quantity}</strong>
            </div>
        `;
    });

    document.getElementById("total").innerText = total;
    document.getElementById("cart-count").innerText = count;
}

// Change quantity
function changeQuantity(id, change) {
    const item = cart.find(food => food.id === id);

    if (!item) return;

    item.quantity += change;

    if (item.quantity <= 0) {
        cart = cart.filter(food => food.id !== id);
    }

    saveCart();
}

// Show cart
function showCart() {
    document.getElementById("cart-section")
        .scrollIntoView({behavior: "smooth"});
}

// Search food
function searchFood() {
    const value = document.getElementById("search")
        .value.toLowerCase();

    const filtered = foods.filter(food =>
        food.name.toLowerCase().includes(value)
    );

    displayFoods(filtered);
}

// Checkout
function checkout() {
    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    const name = prompt("Enter your name:");
    if (!name || !name.trim()) return;

    const phone = prompt("Enter your phone number:");
    if (!phone || !/^\d{10}$/.test(phone.trim())) {
        alert("Please enter a valid 10-digit phone number.");
        return;
    }

    const address = prompt("Enter your delivery address:");
    if (!address || !address.trim()) return;

    const total = cart.reduce(
        (sum, item) => sum + item.price * item.quantity, 0
    );

    alert(
        "Order Placed Successfully!\n" +
        "Customer: " + name + "\n" +
        "Total Amount: ₹" + total + "\n" +
        "Thank you for ordering!"
    );

    cart = [];
    saveCart();
}

// Initial loading
displayFoods();
updateCart();