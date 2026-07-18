// 1. Products Ka Data Array (Yahan aap aur bhi products add kar sakte hain)
const productsData = [
    { id: 1, name: "iPhone 15 Pro Max", category: "phone", price: "₹1,39,900", img: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500" },
    { id: 2, name: "Samsung Galaxy S24 Ultra", category: "phone", price: "₹1,24,999", img: "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=500" },
    { id: 3, name: "OnePlus 12R 5G", category: "phone", price: "₹39,999", img: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=500" },
    { id: 4, name: "Sony WH-1000XM5 Headphones", category: "headphones watch", price: "₹29,999", img: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500" },
    { id: 5, name: "boAt Rockerz 450", category: "headphones", price: "₹1,499", img: "https://images.unsplash.com/photo-1618384887929-16ec33fab9ef?w=500" },
    { id: 6, name: "Apple Watch Series 9", category: "watch", price: "₹41,900", img: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500" },
    { id: 7, name: "ASUS ROG Strix Gaming Laptop", category: "laptop", price: "₹84,990", img: "https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=500" },
    { id: 8, name: "MacBook Air M3", category: "laptop", price: "₹1,14,900", img: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=500" },
    { id: 9, name: "Nike Air Max Sports Shoes", category: "shoes", price: "₹7,995", img: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500" }
];

// Elements Selection
const productContainer = document.getElementById('product-container');
const searchInput = document.getElementById('search-input');
const cartCountElement = document.getElementById('cart-count');
const logoBtn = document.getElementById('logo-btn');

let cartCount = 0;

// 2. Products ko Screen par Render karne ka Function
function displayProducts(products) {
    productContainer.innerHTML = ""; // Pehle se jo hai use saaf karo

    if (products.length === 0) {
        productContainer.innerHTML = `<p class="no-products">❌ No products found matching your search.</p>`;
        return;
    }

    products.forEach(product => {
        const productCard = document.createElement('div');
        productCard.classList.add('box');
        
        productCard.innerHTML = `
            <div class="box-content">
                <h3>${product.name}</h3>
                <div class="box-img" style="background-image: url('${product.img}');"></div>
                <p class="price">${product.price}</p>
                <button class="add-to-cart-btn" onclick="addToCart(this)">Add to Cart</button>
            </div>
        `;
        productContainer.appendChild(productCard);
    });
}

// 3. Real-Time Search Functionality
searchInput.addEventListener('input', (e) => {
    const searchTerm = e.target.value.toLowerCase().trim();
    
    // Name ya Category dono me se jo bhi match kare use filter karo
    const filteredProducts = productsData.filter(product => {
        return product.name.toLowerCase().includes(searchTerm) || 
               product.category.toLowerCase().includes(searchTerm);
    });
    
    displayProducts(filteredProducts);
});

// 4. Add to Cart Function
function addToCart(button) {
    cartCount++;
    cartCountElement.innerText = cartCount;
    
    button.innerText = "Added ✓";
    button.style.backgroundColor = "#73c2fb";
    
    setTimeout(() => {
        button.innerText = "Add to Cart";
        button.style.backgroundColor = "#ffd814";
    }, 1000);
}

// Logo par click karne par wapas saare products aa jayein aur search clear ho jaye
logoBtn.addEventListener('click', () => {
    searchInput.value = "";
    displayProducts(productsData);
});

// Back to top scroll
document.querySelector('.foot-panel').addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

// Page load hote hi saare products dikhao
displayProducts(productsData);