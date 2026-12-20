
/* ==========================================
   BR COLLECTION - COMPLETE ADMIN JAVASCRIPT
   Cream + Brown + Golden Boutique
========================================== */


/* ==========================================
   1. STORAGE KEYS
========================================== */

const PRODUCT_KEY = "brProducts";
const QR_KEY = "brUpiQrUrl";
const UPI_KEY = "brUpiId";


/* ==========================================
   2. HTML ELEMENTS
========================================== */

const productForm = document.getElementById("productForm");
const paymentForm = document.getElementById("paymentForm");

const productList = document.getElementById("adminProductList");

const totalProducts = document.getElementById("totalProducts");
const totalOrders = document.getElementById("totalOrders");
const pendingOrders = document.getElementById("pendingOrders");

const productName = document.getElementById("productName");
const productPrice = document.getElementById("productPrice");
const productCategory = document.getElementById("productCategory");
const productStock = document.getElementById("productStock");
const productImage = document.getElementById("productImage");

const productSizes = document.getElementById("productSizes");
const productColors = document.getElementById("productColors");
const productMaterial = document.getElementById("productMaterial");
const productFit = document.getElementById("productFit");
const productCare = document.getElementById("productCare");
const productDescription = document.getElementById("productDescription");

const imagePreview = document.getElementById("imagePreview");

const upiId = document.getElementById("upiId");
const qrImageUrl = document.getElementById("qrImageUrl");
const qrPreview = document.getElementById("qrPreview");

const productMessage = document.getElementById("productMessage");
const paymentMessage = document.getElementById("paymentMessage");


/* ==========================================
   3. STORAGE FUNCTIONS
========================================== */

function getSavedProducts() {
    try {
        const data = JSON.parse(
            localStorage.getItem(PRODUCT_KEY) || "[]"
        );

        return Array.isArray(data) ? data : [];

    } catch (error) {
        console.error("Product loading error:", error);
        return [];
    }
}


function saveProducts(products) {
    try {
        localStorage.setItem(
            PRODUCT_KEY,
            JSON.stringify(products)
        );

        return true;

    } catch (error) {
        console.error("Product saving error:", error);
        return false;
    }
}


function isValidImageUrl(value) {
    try {
        const url = new URL(value);

        return (
            url.protocol === "https:" ||
            url.protocol === "http:"
        );

    } catch (error) {
        return false;
    }
}


function getCommaValues(value) {
    return value
        .split(",")
        .map(item => item.trim())
        .filter(item => item.length > 0);
}


/* ==========================================
   4. PRODUCT IMAGE PREVIEW
========================================== */

productImage.addEventListener("input", function () {

    const url = productImage.value.trim();

    if (isValidImageUrl(url)) {

        imagePreview.src = url;
        imagePreview.hidden = false;

    } else {

        imagePreview.hidden = true;
        imagePreview.removeAttribute("src");

    }

});


imagePreview.addEventListener("error", function () {

    imagePreview.hidden = true;

});


/* ==========================================
   5. ADD NEW PRODUCT
========================================== */

productForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const name = productName.value.trim();

    const price = Number(productPrice.value);

    const category = productCategory.value;

    const stock = Number(productStock.value);

    const image = productImage.value.trim();

    const sizes = getCommaValues(productSizes.value);

    const colors = getCommaValues(productColors.value);

    const material = productMaterial.value.trim();

    const fit = productFit.value.trim();

    const care = productCare.value.trim();

    const description = productDescription.value.trim();


    // Basic validation

    if (!name || !category || !description) {

        productMessage.textContent =
            "Please fill all required details.";

        return;
    }


    if (!Number.isFinite(price) || price < 0) {

        productMessage.textContent =
            "Please enter a valid product price.";

        return;
    }


    if (!Number.isInteger(stock) || stock < 0) {

        productMessage.textContent =
            "Please enter a valid stock quantity.";

        return;
    }


    if (!isValidImageUrl(image)) {

        productMessage.textContent =
            "Please enter a valid product image URL.";

        return;
    }


    // Product object

    const newProduct = {

        id: "product-" + Date.now(),

        name: name,

        price: price,

        category: category,

        stock: stock,

        image: image,

        sizes: sizes,

        colors: colors,

        material: material,

        fit: fit,

        care: care,

        description: description,

        createdAt: new Date().toISOString()

    };


    // Save product

    const products = getSavedProducts();

    products.push(newProduct);


    if (!saveProducts(products)) {

        productMessage.textContent =
            "Product could not be saved. Browser storage may be full.";

        return;
    }


    productMessage.textContent =
        "Product added successfully!";


    productForm.reset();

    imagePreview.hidden = true;

    renderProducts();

    updateDashboard();

});


/* ==========================================
   6. SAFE TABLE CELL CREATION
========================================== */

function createCell(value) {

    const cell = document.createElement("td");

    cell.textContent = String(value ?? "-");

    return cell;

}


/* ==========================================
   7. DISPLAY ALL PRODUCTS
========================================== */

function renderProducts() {

    const products = getSavedProducts();

    productList.replaceChildren();


    if (products.length === 0) {

        const row = document.createElement("tr");

        const cell = document.createElement("td");

        cell.colSpan = 6;

        cell.textContent = "No products added yet.";

        row.appendChild(cell);

        productList.appendChild(row);

        return;
    }


    products.forEach(function (product) {

        const row = document.createElement("tr");


        // Image

        const imageCell = document.createElement("td");

        const img = document.createElement("img");

        img.src = product.image;

        img.alt = product.name;

        img.loading = "lazy";

        img.onerror = function () {

            img.alt = "Image unavailable";

            img.removeAttribute("src");

        };

        imageCell.appendChild(img);


        // Basic details

        row.appendChild(imageCell);

        row.appendChild(createCell(product.name));

        row.appendChild(createCell("₹" + product.price));

        row.appendChild(createCell(product.category));

        row.appendChild(createCell(product.stock));


        // Delete button

        const actionCell = document.createElement("td");

        const deleteButton = document.createElement("button");

        deleteButton.type = "button";

        deleteButton.textContent = "Delete";

        deleteButton.style.background = "#8b3d32";

        deleteButton.style.color = "white";

        deleteButton.style.border = "none";

        deleteButton.style.padding = "8px 12px";

        deleteButton.style.borderRadius = "5px";

        deleteButton.style.cursor = "pointer";


        deleteButton.addEventListener("click", function () {

            deleteProduct(product.id);

        });


        actionCell.appendChild(deleteButton);

        row.appendChild(actionCell);

        productList.appendChild(row);

    });

}


/* ==========================================
   8. DELETE PRODUCT
========================================== */

function deleteProduct(id) {

    const confirmed = confirm(
        "Are you sure you want to delete this product?"
    );

    if (!confirmed) return;


    const products = getSavedProducts();

    const updatedProducts = products.filter(function (product) {

        return product.id !== id;

    });


    if (!saveProducts(updatedProducts)) {

        alert("Product could not be deleted.");

        return;
    }


    renderProducts();

    updateDashboard();

}


/* ==========================================
   9. DASHBOARD COUNTS
========================================== */

function updateDashboard() {

    const products = getSavedProducts();

    totalProducts.textContent = products.length;


    // Orders will be connected to Firebase later.

    totalOrders.textContent = "0";

    pendingOrders.textContent = "0";

}


/* ==========================================
   10. QR CODE IMAGE PREVIEW
========================================== */

qrImageUrl.addEventListener("input", function () {

    const url = qrImageUrl.value.trim();

    if (isValidImageUrl(url)) {

        qrPreview.src = url;

        qrPreview.hidden = false;

    } else {

        qrPreview.hidden = true;

        qrPreview.removeAttribute("src");

    }

});


qrPreview.addEventListener("error", function () {

    qrPreview.hidden = true;

});


/* ==========================================
   11. LOAD PAYMENT SETTINGS
========================================== */

function loadPaymentSettings() {

    const savedQr =
        localStorage.getItem(QR_KEY) || "";

    const savedUpi =
        localStorage.getItem(UPI_KEY) || "";


    qrImageUrl.value = savedQr;

    upiId.value = savedUpi;


    if (isValidImageUrl(savedQr)) {

        qrPreview.src = savedQr;

        qrPreview.hidden = false;

    }

}


/* ==========================================
   12. SAVE PAYMENT SETTINGS
========================================== */

paymentForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const upiValue = upiId.value.trim();

    const qrValue = qrImageUrl.value.trim();


    if (qrValue && !isValidImageUrl(qrValue)) {

        paymentMessage.textContent =
            "Please enter a valid QR image URL.";

        return;
    }


    try {

        localStorage.setItem(UPI_KEY, upiValue);

        localStorage.setItem(QR_KEY, qrValue);


        paymentMessage.textContent =
            "Payment settings saved on this browser!";

    } catch (error) {

        console.error(error);

        paymentMessage.textContent =
            "Unable to save payment settings.";

    }

});


/* ==========================================
   13. LOGOUT BUTTON
========================================== */

document.getElementById("logoutBtn").addEventListener(
    "click",
    function () {

        alert(
            "Firebase admin authentication and logout will be connected later."
        );

    }
);


/* ==========================================
   14. INITIALIZE ADMIN PANEL
========================================== */

function initializeAdminPanel() {

    renderProducts();

    updateDashboard();

    loadPaymentSettings();

}


// Run admin panel

initializeAdminPanel();
