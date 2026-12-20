
/* =====================================
   BR COLLECTION - MAIN JAVASCRIPT
===================================== */

// CART DATA
let cart = JSON.parse(localStorage.getItem("brCart")) || [];

// DEMO PRODUCTS
// Firebase connect hone par ye products
// database se load honge.

const products = [
    {
        id: 1,
        name: "Elegant Traditional Suit",
        price: 1499,
        category: "clothes",
        image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=600&q=85"
    },
    {
        id: 2,
        name: "Designer Fashion Dress",
        price: 1899,
        category: "clothes",
        image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=600&q=85"
    },
    {
        id: 3,
        name: "Premium Ethnic Outfit",
        price: 2199,
        category: "clothes",
        image: "https://images.unsplash.com/photo-1583391733956-6c78276477e7?auto=format&fit=crop&w=600&q=85"
    },
    {
        id: 4,
        name: "Classic Women Outfit",
        price: 1299,
        category: "clothes",
        image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=600&q=85"
    },
    {
        id: 5,
        name: "Golden Necklace Set",
        price: 999,
        category: "jewellery",
        image: "https://images.unsplash.com/photo-1611652022419-a9419f74343d?auto=format&fit=crop&w=600&q=85"
    },
    {
        id: 6,
        name: "Elegant Earrings",
        price: 499,
        category: "jewellery",
        image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=600&q=85"
    },
    {
        id: 7,
        name: "Premium Bracelet",
        price: 699,
        category: "jewellery",
        image: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=600&q=85"
    },
    {
        id: 8,
        name: "Designer Jewellery",
        price: 1199,
        category: "jewellery",
        image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=600&q=85"
    }
];


// GET ADMIN PRODUCTS
function getAdminProducts() {

    try {
        return JSON.parse(
            localStorage.getItem("brProducts")
        ) || [];
    } catch (error) {
        console.error("Products loading error:", error);
        return [];
    }
}


// COMBINE DEMO + ADMIN PRODUCTS
function getAllProducts() {

    const adminProducts = getAdminProducts();

    return [
        ...products,
        ...adminProducts
    ];
}


// DISPLAY PRODUCTS
function displayProducts(productArray, containerId) {

    const container = document.getElementById(containerId);

    if (!container) return;

    if (productArray.length === 0) {
        container.innerHTML = "<p>No products available.</p>";
        return;
    }

    container.innerHTML = productArray.map(product => `

        <div class="product-card">

            <img
                src="${escapeHTML(product.image)}"
                alt="${escapeHTML(product.name)}"
                loading="lazy"
            >

            <div class="product-info">

                <h3>${escapeHTML(product.name)}</h3>

                <p>₹${Number(product.price).toLocaleString("en-IN")}</p>

                <button onclick="addToCart('${escapeHTML(String(product.id))}')">
                    ADD TO CART
                </button>

                <button onclick="viewProduct('${escapeHTML(String(product.id))}')">
                    VIEW DETAILS
                </button>

            </div>

        </div>

    `).join("");
}


// HTML SAFE TEXT
function escapeHTML(value) {

    return String(value).replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[char]);

}


// VIEW PRODUCT DETAILS
function viewProduct(productId) {

    window.location.href =
        "product.html?id=" + encodeURIComponent(productId);

}


// LOAD ALL PRODUCTS
function loadProducts() {

    const allProducts = getAllProducts();

    displayProducts(allProducts, "product-list");

    const clothes = allProducts.filter(
        product => product.category === "clothes"
    );

    const jewellery = allProducts.filter(
        product => product.category === "jewellery"
    );

    displayProducts(clothes, "clothes-list");

    displayProducts(jewellery, "jewellery-list");

}


// ADD TO CART
function addToCart(productId) {

    const allProducts = getAllProducts();

    const product = allProducts.find(
        item => String(item.id) === String(productId)
    );

    if (!product) return;

    const existingProduct = cart.find(
        item => String(item.id) === String(productId)
    );

    if (existingProduct) {

        existingProduct.quantity += 1;

    } else {

        cart.push({
            id: product.id,
            name: product.name,
            price: Number(product.price),
            image: product.image,
            quantity: 1
        });

    }

    saveCart();

    alert(product.name + " added to your cart!");

}


// SAVE CART
function saveCart() {

    localStorage.setItem(
        "brCart",
        JSON.stringify(cart)
    );

    updateCartCount();

}


// CART COUNT
function updateCartCount() {

    const totalItems = cart.reduce(
        (total, item) => total + Number(item.quantity || 0),
        0
    );

    const cartLink = document.querySelector(
        '.header-icons a[href="checkout.html"]'
    );

    if (cartLink) {
        cartLink.textContent = `My Cart (${totalItems})`;
    }

}


// INITIALIZE WEBSITE
document.addEventListener("DOMContentLoaded", function() {

    loadProducts();

    updateCartCount();

});
