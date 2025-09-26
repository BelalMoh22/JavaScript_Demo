/*
Local Storage : it is a object which store data in key value pair
    Methods :
        1. localStorage.setItem(key, value) : it is used to store data.
        2. localStorage.getItem(key) : it is used to get data.
        3. localStorage.removeItem(key) : it is used to remove data.
        4. localStorage.clear() : it is used to clear all data.
*/
//============================================================================================
// Add products to website
let allProducts = document.getElementById("products");

let products = [
    { 
        id: 1,
        title : "Oppo reno 7",
        color : "Black",
        paragraph : "Lorem ipsum dolor, sit amet consectetur adipisicing elit. Itaque, asperiores.",
        imageUrl : "Images/oppo reno 7.jpg",
    },
    {
        id: 2,
        title : "IPhone 13",
        color : "Red",
        paragraph : "Lorem ipsum, dolor sit amet consectetur adipisicing elit. Dolores, alias!",
        imageUrl : "Images/IPhone-13.jpg",
    },
    {
        id: 3,
        title : "Golden Watch",
        color : "Blue",
        paragraph : "Lorem ipsum dolor sit amet consectetur adipisicing elit. Asperiores, hic?",
        imageUrl : "Images/w32.jpg",
    },
    {
        id: 4,
        title : "BMW",
        color : "White",
        paragraph : "Lorem ipsum dolor, sit amet consectetur adipisicing elit. Itaque, asperiores.",
        imageUrl : "Images/car19.jpg",
    },
]

function drawItems() {
    let y = products.map((item) => {
        return`<div class=" col-lg-4 col-md-6 col-12">
                    <div class="card product-item" style="max-width:300px">
                        <img class="img-fluid m-auto shadow-sm" src="${item.imageUrl}" alt="Card image" style="width:100%; min-height: 300px;">
                        <div class="card-body">
                                <h4 class="card-title">${item.title}</h4>
                                <p class="card-text">${item.paragraph}</p>
                                <span>Color: ${item.color}</span>
                            <div class="mt-3 d-flex">
                                <button class="Add-cart btn btn-primary" onclick="addToCart(${item.id})">Add to Cart</button>
                                <i class="far fa-heart fa-2x favourite"></i>
                            </div>
                        </div>
                    </div>
                </div> `
    })
    allProducts.innerHTML = y.join(""); // here we use join to convert array to string and to avoid commas
}

drawItems();

// Add to cart
let cartProductDiv = document.querySelector(".carts-products div");  
let cartCount = document.getElementById("cart_count");

let addedProducts = localStorage.getItem("ProductsInCart") ? JSON.parse(localStorage.getItem("ProductsInCart")) : [];

if(addedProducts){
    addedProducts.map((item) => {
        cartProductDiv.innerHTML += `<p>${item.title}</p>`;
    })
    cartCount.innerText = cartProductDiv.children.length;
    cartCount.style.display = "block";
}

function addToCart(id) {
    if(localStorage.getItem("username")){
        let chosenItem = products.find((item) => item.id === id);
        cartProductDiv.innerHTML += `<p>${chosenItem.title}</p>`;

        // Add to local storage the items added to cart
        addedProducts= [...addedProducts, chosenItem]; // here we use spread operator to convert array to string and to avoid commas
        localStorage.setItem("ProductsInCart", JSON.stringify(addedProducts));
        if(cartProductDiv.innerHTML != ""){
            cartCount.innerText = cartProductDiv.children.length;
            cartCount.style.display = "block";
        } 
    }else {
        alert("Please login first");
        window.location.href = "login.html";
    }
}

let shopCart = document.querySelector(".shopping-cart");
let cartsProducts = document.querySelector(".carts-products");

shopCart.addEventListener("click", openCart);

function openCart() {
    if(cartProductDiv.innerHTML != ""){
        if(cartsProducts.style.display == "block"){
            cartsProducts.style.display = "none";
        }else {
            cartsProducts.style.display = "block";
        }
    }
}

