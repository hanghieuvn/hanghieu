let cart = [];

function addToCart(product) {
    const existingItem = cart.find(item => item.id === product.id);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }
    
    updateCartCount();
    showNotification(`${product.name} đã được thêm vào giỏ hàng!`);
    console.log('Giỏ hàng:', cart);
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCartCount();
    displayCartItems();
}

function updateCartCount() {
    const cartCount = cart.reduce((total, item) => total + item.quantity, 0);
    document.getElementById('cart-count').textContent = cartCount;
}

function displayCartItems() {
    const cartItemsDiv = document.getElementById('cart-items');
    
    if (cart.length === 0) {
        cartItemsDiv.innerHTML = '<p style="text-align: center; color: #999;">Giỏ hàng trống</p>';
        document.getElementById('total-price').textContent = '0 đ';
        return;
    }
    
    cartItemsDiv.innerHTML = '';
    let total = 0;
    
    cart.forEach(item => {
        const itemTotal = item.price * item.quantity;
        total += itemTotal;
        
        const itemDiv = document.createElement('div');
        itemDiv.className = 'cart-item';
        
        const infoDiv = document.createElement('div');
        infoDiv.className = 'cart-item-info';
        infoDiv.innerHTML = `
            <div class="cart-item-name">${item.name}</div>
            <div style="font-size: 12px; color: #666;">Số lượng: ${item.quantity}</div>
            <div class="cart-item-price">${itemTotal.toLocaleString('vi-VN')} đ</div>
        `;
        
        const removeBtn = document.createElement('button');
        removeBtn.className = 'cart-item-remove';
        removeBtn.textContent = 'Xóa';
        removeBtn.onclick = () => removeFromCart(item.id);
        
        itemDiv.appendChild(infoDiv);
        itemDiv.appendChild(removeBtn);
        cartItemsDiv.appendChild(itemDiv);
    });
    
    document.getElementById('total-price').textContent = total.toLocaleString('vi-VN') + ' đ';
}

function showNotification(message) {
    alert(message);
}