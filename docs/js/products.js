const productsContainer = document.getElementById('products-container');
let allProducts = [];
let currentFilter = 'all';

async function fetchProducts() {
    try {
        const response = await fetch('assets/data.json');
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        const data = await response.json();
        allProducts = data.products;
        displayProducts(allProducts);
    } catch (error) {
        console.error('Lỗi khi tải sản phẩm:', error);
        productsContainer.innerHTML = '<p>Không thể tải sản phẩm. Vui lòng thử lại sau.</p>';
    }
}

function displayProducts(products) {
    productsContainer.innerHTML = '';
    products.forEach(product => {
        const card = createProductCard(product);
        productsContainer.appendChild(card);
    });
}

function createProductCard(product) {
    const card = document.createElement('div');
    card.className = 'product-card';
    
    const imageDiv = document.createElement('div');
    imageDiv.className = 'product-image';
    
    if (product.image) {
        const img = document.createElement('img');
        img.src = product.image;
        img.alt = product.name;
        img.style.width = '100%';
        img.style.height = '100%';
        img.style.objectFit = 'cover';
        imageDiv.appendChild(img);
    }
    
    const infoDiv = document.createElement('div');
    infoDiv.className = 'product-info';
    
    const title = document.createElement('h3');
    title.className = 'product-name';
    title.textContent = product.name;
    
    const description = document.createElement('p');
    description.className = 'product-description';
    description.textContent = product.description;
    
    const price = document.createElement('p');
    price.className = 'product-price';
    price.textContent = `${product.price.toLocaleString('vi-VN')} đ`;
    
    const addButton = document.createElement('button');
    addButton.className = 'add-to-cart-btn';
    addButton.textContent = 'Thêm vào giỏ';
    addButton.onclick = () => addToCart(product);
    
    infoDiv.appendChild(title);
    infoDiv.appendChild(description);
    infoDiv.appendChild(price);
    infoDiv.appendChild(addButton);
    
    card.appendChild(imageDiv);
    card.appendChild(infoDiv);
    
    return card;
}

function filterByCategory(category) {
    currentFilter = category;
    if (category === 'all') {
        displayProducts(allProducts);
    } else {
        const filtered = allProducts.filter(product => product.category === category);
        displayProducts(filtered);
    }
}

function addToCart(product) {
    alert(`Đã thêm "${product.name}" vào giỏ hàng!`);
}

// Khởi động khi trang load
document.addEventListener('DOMContentLoaded', fetchProducts);