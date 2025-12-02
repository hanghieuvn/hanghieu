// This file initializes the application, sets up event listeners, and manages the overall functionality of the website.

document.addEventListener('DOMContentLoaded', () => {
    console.log('Website HÀNG HIỆU VN sẵn sàng!');

    // Initialize application components
    initializeApp();
});

function initializeApp() {
    // Set up event listeners and other initialization logic here
    setupEventListeners();
    setupFilterButtons();
    setupCartModal();
}

function setupEventListeners() {
    // Example: Add event listeners for navigation, cart actions, etc.
    const cartButton = document.getElementById('cart-button');
    if (cartButton) {
        cartButton.addEventListener('click', () => {
            // Handle cart button click
            openCart();
        });
    }
}

function setupFilterButtons() {
    const filterBtns = document.querySelectorAll('.filter-btn');
    filterBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            filterBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            
            const filter = this.dataset.filter;
            filterProducts(filter);
        });
    });
}

function filterProducts(category) {
    if (category === 'all') {
        displayProducts(allProducts);
    } else {
        const filtered = allProducts.filter(p => p.category === category);
        displayProducts(filtered);
    }
}

function setupCartModal() {
    const modal = document.getElementById('cart-modal');
    const closeBtn = document.querySelector('.close');
    const checkoutBtn = document.querySelector('.checkout-btn');
    
    if (closeBtn) {
        closeBtn.addEventListener('click', () => {
            modal.style.display = 'none';
        });
    }
    
    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', () => {
            if (cart.length === 0) {
                alert('Giỏ hàng trống!');
                return;
            }
            alert('Cảm ơn bạn! Đơn hàng sẽ được xử lý sớm.');
            cart = [];
            updateCartCount();
            modal.style.display = 'none';
        });
    }
    
    window.addEventListener('click', (event) => {
        if (event.target === modal) {
            modal.style.display = 'none';
        }
    });
}

function openCart() {
    const modal = document.getElementById('cart-modal');
    displayCartItems();
    modal.style.display = 'block';
}