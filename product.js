
/* =====================================
   BR COLLECTION - PRODUCT DETAILS JS
===================================== */


// GET PRODUCT ID FROM URL
const urlParams = new URLSearchParams(window.location.search);

const productId = urlParams.get("id");


// GET DEMO PRODUCTS
const demoProducts = [
    {
        id: 1,
        name: "Elegant Traditional Suit",
        price: 1499,
        category: "clothes",
        image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=600&q=85",
        description: "Beautiful traditional outfit for special occasions.",
        sizes: ["S", "M", "L", "XL"],
        colors: ["Pink", "Red", "Blue"],
        material: "Traditional Fabric",
        fit: "Regular Fit",
        care: "Gentle Wash"
    },
    {
        id: 2,
        name: "Designer Fashion Dress",
        price: 1899,
        category: "clothes",
        image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=600&q=85",
        description: "Elegant designer dress with a stylish look.",
        sizes: ["S", "M", "L", "XL"],
        colors: ["Black", "Pink", "White"],
        material: "Premium Fabric",
        fit: "Regular Fit",
        care: "Hand Wash"
    },
    {
        id: 3,
        name: "Premium Ethnic Outfit",
        price: 2199,
        category: "clothes",
        image: "https://images.unsplash.com/photo-1583391733956-6c78276477e7?auto=format&fit=crop&w=600&q=85",
        description: "Premium ethnic outfit for festive occasions.",
        sizes: ["S", "M", "L", "XL"],
        colors: ["Green", "Maroon", "Pink"],
        material: "Ethnic Fabric",
        fit: "Regular Fit",
        care: "Dry Clean"
    },
    {
        id: 4,
        name: "Classic Women Outfit",
        price: 1299,
        category: "clothes",
        image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=600&q=85",
        description: "Classic and comfortable outfit for everyday style.",
        sizes: ["S", "M", "L", "XL"],
        colors: ["Blue", "Black", "White"],
        material: "Cotton Blend",
        fit: "Comfort Fit",
        care: "Machine Wash"
    },
    {
        id: 5,
        name: "Golden Necklace Set",
        price: 999,
        category: "jewellery",
        image: "https://images.unsplash.com/photo-1611652022419-a9419f74343d?auto=format&fit=crop&w=600&q=85",
        description: "Beautiful golden necklace set for special occasions.",
        sizes: [],
        colors: ["Gold"],
        material: "Fashion Jewellery",
        fit: "Standard",
        care: "Keep Away From Water"
    },
    {
        id: 6,
        name: "Elegant Earrings",
        price: 499,
        category: "jewellery",
        image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=600&q=85",
        description: "Elegant earrings to complete your look.",
        sizes: [],
        colors: ["Gold", "Silver"],
        material: "Fashion Jewellery",
        fit: "Standard",
        care: "Store In A Dry Place"
    },
    {
        id: 7,
        name: "Premium Bracelet",
        price: 699,
        category: "jewellery",
        image: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=600&q=85",
        description: "Stylish bracelet for an elegant appearance.",
        sizes: [],
        colors: ["Gold", "Silver"],
        material: "Fashion Jewellery",
        fit: "Standard",
        care: "Keep Away From Water"
    },
    {
        id: 8,
        name: "Designer Jewellery",
        price: 1199,
        category: "jewellery",
        image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=600&q=85",
        description: "Designer jewellery for festive and special occasions.",
        sizes: [],
        colors: ["Gold", "Rose Gold"],
        material: "Fashion Jewellery",
        fit: "Standard",
        care: "Store In A Dry Place"
    }
];


// GET ADMIN PRODUCTS
function getAdminProducts() {

    try {

        return JSON.parse(
            localStorage.getItem("brProducts")
        ) || [];

    } catch (error) {

        console.error("Admin products loading error:", error);

        return [];

    }

}


// GET ALL PRODUCTS
function getAllProducts() {

    const adminProducts = getAdminProducts();

    return [
        ...demoProducts,
        ...adminProducts
    ];

}


// FIND SELECTED PRODUCT
function getSelectedProduct() {

    const allProducts = getAllProducts();

    return allProducts.find(
        product => String(product.id) === String(productId)
    );

}


// SAFE HTML
function escapeHTML(value) {

    return String(value ?? "").replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[char]);

}


// LOAD PRODUCT DETAILS
function loadProductDetails() {

    const product = getSelectedProduct();

    if (!product) {

        document.querySelector(".product-details").innerHTML = `
            <div class="product-not-found">
                <h2>Product Not Found!</h2>
                <p>This product is not available.</p>
                <a href="index.html">Back to Home</a>
            </div>
        `;

        return;

    }


    // PRODUCT IMAGE
    document.getElementById("detailImage").src = product.image;

    document.getElementById("detailImage").alt = product.name;


    // PRODUCT NAME
    document.getElementById("detailName").textContent = product.name;


    // PRODUCT PRICE
    document.getElementById("detailPrice").textContent =
        "₹" + Number(product.price).toLocaleString("en-IN");


    // DESCRIPTION
    document.getElementById("detailDescription").textContent =
        product.description || "No description available.";


    // MATERIAL
    document.getElementById("detailMaterial").textContent =
        product.material || "Not specified";


    // FIT
    document.getElementById("detailFit").textContent =
        product.fit || "Not specified";


    // CARE
    document.getElementById("detailCare").textContent =
        product.care || "Not specified";


    // SIZE OPTIONS
    const sizeSelect = document.getElementById("detailSize");

    const sizeSection = document.getElementById("sizeSection");

    const sizes = Array.isArray(product.sizes)
        ? product.sizes
        : [];

    if (sizes.length > 0) {

        sizeSection.style.display = "block";

        sizeSelect.innerHTML =
            '<option value="">Choose Size</option>' +
            sizes.map(size =>
                `<option value="${escapeHTML(size)}">${escapeHTML(size)}</option>`
            ).join("");

    } else {

        sizeSection.style.display = "none";

    }


    // COLOUR OPTIONS
    const colorSelect = document.getElementById("detailColor");

    const colorSection = document.getElementById("colorSection");

    const colors = Array.isArray(product.colors)
        ? product.colors
        : [];

    if (colors.length > 0) {

        colorSection.style.display = "block";

        colorSelect.innerHTML =
            '<option value="">Choose Colour</option>' +
            colors.map(color =>
                `<option value="${escapeHTML(color)}">${escapeHTML(color)}</option>`
            ).join("");

    } else {

        colorSection.style.display = "none";

    }


    // STOCK INFORMATION
    const stockMessage = document.getElementById("stockMessage");

    const addButton = document.getElementById("detailAddToCart");

    if (product.stock !== undefined && Number(product.stock) <= 0) {

        stockMessage.textContent = "Currently Out of Stock";

        addButton.disabled = true;

    } else {

        stockMessage.textContent =
            product.stock !== undefined
                ? Number(product.stock) + " items available"
                : "Available";

        addButton.disabled = false;

    }

}


// ADD SELECTED PRODUCT TO CART
function addProductToCart() {

    const product = getSelectedProduct();

    const message = document.getElementById("detailMessage");

    if (!product) return;


    // CHECK SIZE
    const sizeSelect = document.getElementById("detailSize");

    const selectedSize = sizeSelect.value;

    if (Array.isArray(product.sizes) &&
        product.sizes.length > 0 &&
        !selectedSize) {

        message.textContent = "Please select a size.";

        return;

    }


    // CHECK COLOUR
    const colorSelect = document.getElementById("detailColor");

    const selectedColor = colorSelect.value;

    if (Array.isArray(product.colors) &&
        product.colors.length > 0 &&
        !selectedColor) {

        message.textContent = "Please select a colour.";

        return;

    }


    // CHECK QUANTITY
    const quantityInput = document.getElementById("detailQuantity");

    const quantity = Number(quantityInput.value);

    if (!Number.isInteger(quantity) || quantity < 1 || quantity > 10) {

        message.textContent = "Please enter a quantity between 1 and 10.";

        return;

    }


    // CHECK STOCK
    if (product.stock !== undefined &&
        quantity > Number(product.stock)) {

        message.textContent = "Requested quantity is not available.";

        return;

    }


    // GET CART
    let cart = [];

    try {

        cart = JSON.parse(
            localStorage.getItem("brCart")
        ) || [];

    } catch (error) {

        cart = [];

    }


    // CREATE CART ITEM
    const cartItem = {
        id: product.id,
        name: product.name,
        price: Number(product.price),
        image: product.image,
        quantity: quantity,
        size: selectedSize || "",
        color: selectedColor || ""
    };


    // FIND SAME PRODUCT WITH SAME OPTIONS
    const existingProduct = cart.find(item =>
        String(item.id) === String(product.id) &&
        String(item.size || "") === String(cartItem.size) &&
        String(item.color || "") === String(cartItem.color)
    );


    // UPDATE OR ADD
    if (existingProduct) {

        existingProduct.quantity =
            Number(existingProduct.quantity) + quantity;

    } else {

        cart.push(cartItem);

    }


    // SAVE CART
    localStorage.setItem(
        "brCart",
        JSON.stringify(cart)
    );


    // SUCCESS MESSAGE
    message.textContent = "Product successfully added to your cart!";

    alert(product.name + " added to your cart!");

}


// INITIALIZE PRODUCT PAGE
document.addEventListener("DOMContentLoaded", function() {

    loadProductDetails();

    const addButton = document.getElementById("detailAddToCart");

    if (addButton) {

        addButton.addEventListener("click", addProductToCart);

    }

});


