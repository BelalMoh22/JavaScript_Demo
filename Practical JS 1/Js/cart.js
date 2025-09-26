// Add Elements To Cart WebPage
let viewProducts = document.getElementById("view-all");
let productsInCart= localStorage.getItem("ProductsInCart");
let productsInCartDiv = document.getElementById("productsInCart");

function addItems(products){
        let y = products.map((item) => {
            return `<div class=" col-lg-4 col-md-6 col-12">
                        <div class="card product-item" style="max-width:300px">
                            <img class="img-fluid m-auto shadow-sm" src=" ${item.imageUrl}" alt="Card image" style="width:100%; min-height: 300px;">
                            <div class="card-body">
                                    <h4 class="card-title">${item.title}</h4>
                                    <p class="card-text">${ item.paragraph}</p>
                                    <span>Color: ${item.color} </span>
                                <div class="mt-3 d-flex">
                                    <button class="Add-cart btn btn-primary" onclick="removeCart(${item.id})">Remove From Cart</button>
                                </div>
                            </div>
                        </div>
                    </div> `
        })
        productsInCartDiv.innerHTML = y.join("");
    }

if(productsInCart){
    let item = JSON.parse(productsInCart)
    addItems(item);
}

//remove from cart
function removeCart(id) {
    let item = JSON.parse(productsInCart)
    let index = item.findIndex((item) => item.id === id);
    if (index !== -1) {
        item.splice(index, 1);
    }
    localStorage.setItem("ProductsInCart", JSON.stringify(item));
    addItems(item);

    location.reload();
}
