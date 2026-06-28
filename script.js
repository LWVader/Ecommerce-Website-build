 const myProducts = [
            { name: "Secret Guide #1", price: "$5", image: "https://i.postimg.cc/DZx71x80/your-product-here.png", link: "https://buy.stripe.com/abc1" },
            { name: "Secret Guide #2", price: "$10", image: "https://i.postimg.cc/DZx71x80/your-product-here.png", link: "https://buy.stripe.com/abc2" },
            { name: "Secret Guide #3", price: "$5", image: "https://i.postimg.cc/DZx71x80/your-product-here.png", link: "https://buy.stripe.com/abc3" },
            { name: "Secret Guide #4", price: "$15", image: "https://i.postimg.cc/DZx71x80/your-product-here.png", link: "https://buy.stripe.com/abc4" },
            { name: "Secret Guide #5", price: "$20", image: "https://i.postimg.cc/DZx71x80/your-product-here.png", link: "https://buy.stripe.com/abc5" },
            { name: "Secret Guide #6", price: "$25", image: "https://i.postimg.cc/DZx71x80/your-product-here.png", link: "https://buy.stripe.com/abc6" },
            { name: "Secret Guide #7", price: "$30", image: "https://i.postimg.cc/DZx71x80/your-product-here.png", link: "https://buy.stripe.com/abc7" },
            { name: "Secret Guide #8", price: "$35", image: "https://i.postimg.cc/DZx71x80/your-product-here.png", link: "https://buy.stripe.com/abc8" }

        ];

        // --- 2. GENERATOR LOGIC ---
        const grid = document.getElementById('product-grid');

        grid.innerHTML = '';

    function displayProducts(productsToShow) {
    const grid = document.getElementById('product-grid');
    grid.innerHTML = ''; // Clear the grid first

    productsToShow.forEach(product => {
        const card = document.createElement('div');
        card.className = 'card';
        card.innerHTML = `
            <img src="${product.image}" alt="${product.name}" style="width: 100%; height: auto;">
            <h3>${product.name}</h3>
            <p class="price">$${product.price}</p>
            <a href="${product.link}" class="buy-btn">Get Instant Access</a>
        `;
        grid.appendChild(card);
    });
}

function filterProducts() {
    const searchTerm = document.getElementById('searchInput').value.toLowerCase();
    const priceLimit = document.getElementById('priceFilter').value;

    const filtered = myProducts.filter(item => {
        const matchesSearch = item.name.toLowerCase().includes(searchTerm);
        
        // Price Logic
        let matchesPrice = true;
        if (priceLimit === "5") matchesPrice = (item.price === 5);
        if (priceLimit === "10") matchesPrice = (item.price === 10);
        if (priceLimit === "20") matchesPrice = (item.price >= 20);

        return matchesSearch && matchesPrice;
    });

    displayProducts(filtered);
}

// Initial load
document.addEventListener('DOMContentLoaded', () => {
    displayProducts(myProducts);
});