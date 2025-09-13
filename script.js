let cart = [];

function addToCart(description, price) {
    let item = cart.find(item => item.description === description);
    if (item) {
        item.quantity += 1;
    } else {
        cart.push({ description: description, price: price, quantity: 1 });
    }
    updateCartDisplay();
}

function updateCartDisplay() {
    const cartTable = document.getElementById('cart-table');
    cartTable.innerHTML = `
        <tr>
            <th>Description</th>
            <th>Price</th>
            <th>Quantity</th>
            <th>Total</th>
            <th>Action</th>
        </tr>
    `;
    let totalAmount = 0;
    cart.forEach(item => {
        const itemTotal = item.price * item.quantity;
        totalAmount += itemTotal;
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${item.description}</td>
            <td>$${item.price.toFixed(2)}</td>
            <td><input type="number" value="${item.quantity}" min="1" onchange="updateQuantity('${item.description}', this.value)"></td>
            <td>$${itemTotal.toFixed(2)}</td>
            <td><button onclick="removeItem('${item.description}')">Remove</button></td>
        `;
        cartTable.appendChild(row);
    });
    document.getElementById('cd-list').style.display = 'none';
    document.getElementById('cart-page').style.display = 'block';
}

function updateQuantity(description, quantity) {
    quantity = parseInt(quantity);
    if (quantity < 1) quantity = 1;
    let item = cart.find(item => item.description === description);
    if (item) {
        item.quantity = quantity;
        updateCartDisplay();
    }
}

function removeItem(description) {
    cart = cart.filter(item => item.description !== description);
    updateCartDisplay();
}

function continueShopping() {
    document.getElementById('cd-list').style.display = 'block';
    document.getElementById('cart-page').style.display = 'none';
}

function checkout() {
    if (cart.length === 0) {
        alert("Your cart is empty!");
    } else {
        let total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        alert(`Checkout successful! Total: $${total.toFixed(2)}\nThank you for your purchase!`);
        cart = [];
        continueShopping();
    }
}