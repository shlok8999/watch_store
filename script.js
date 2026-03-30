// PRODUCTS DATA
const products = [
{name:"Watch 1", price:1999, img:"images/watch1.jpg.jpeg"},
{name:"Watch 2", price:2499, img:"images/watch2.jpg.jpeg"},
{name:"Watch 3", price:2999, img:"images/watch3.jpg.jpeg"},
{name:"Watch 4", price:3499, img:"images/watch4.jpg.jpeg"},
{name:"Watch 5", price:3999, img:"images/watch5.jpg.jpeg"},
{name:"Watch 6", price:4499, img:"images/watch6.jpg.jpeg"},
{name:"Watch 7", price:4999, img:"images/watch7.jpg.jpeg"},
{name:"Watch 8", price:5499, img:"images/watch8.jpg.jpeg"},
{name:"Watch 9", price:5999, img:"images/watch9.jpg.jpeg"},
{name:"Watch 10", price:6499, img:"images/watch10.jpg.jpeg"},
{name:"Watch 11", price:6999, img:"images/watch11.jpg.jpeg"},
{name:"Watch 12", price:7499, img:"images/watch12.jpg.jpeg"}
];

// LOAD CART
let cart = JSON.parse(localStorage.getItem("cart")) || [];

// UPDATE CART COUNT (with quantity)
const count = document.getElementById("cart-count");
if(count){
    let totalItems = 0;
    cart.forEach(item=>{
        totalItems += item.qty || 1;
    });
    count.innerText = totalItems;
}

// PRODUCT PAGE
const list = document.getElementById("product-list");

if(list){
    products.forEach(p=>{
        const div = document.createElement("div");
        div.classList.add("card");

        div.innerHTML = `
        <img src="${p.img}">
        <h3>${p.name}</h3>
        <p>₹${p.price}</p>
        <button onclick="addToCart('${p.name}',${p.price})">Add to Cart</button>
        `;

        list.appendChild(div);
    });
}

// ADD TO CART (with quantity)
function addToCart(name, price){
    let item = cart.find(i => i.name === name);

    if(item){
        item.qty += 1;
    } else {
        cart.push({name, price, qty:1});
    }

    localStorage.setItem("cart", JSON.stringify(cart));
    alert("Added to cart");
}

// CART PAGE
const cartContainer = document.getElementById("cart-items");
const totalElement = document.getElementById("total");

if(cartContainer){
    cartContainer.innerHTML = "";
    let total = 0;

    cart.forEach((item,index)=>{
        total += item.price * item.qty;

        cartContainer.innerHTML += `
        <div class="card">
            <h3>${item.name}</h3>
            <p>₹${item.price}</p>

            <div>
                <button onclick="decrease(${index})">-</button>
                ${item.qty}
                <button onclick="increase(${index})">+</button>
            </div>

            <button onclick="removeItem(${index})">Remove</button>
        </div>
        `;
    });

    totalElement.innerText = total;
}

// INCREASE QUANTITY
function increase(index){
    cart[index].qty += 1;
    localStorage.setItem("cart", JSON.stringify(cart));
    location.reload();
}

// DECREASE QUANTITY
function decrease(index){
    if(cart[index].qty > 1){
        cart[index].qty -= 1;
    } else {
        cart.splice(index,1);
    }
    localStorage.setItem("cart", JSON.stringify(cart));
    location.reload();
}

// REMOVE ITEM
function removeItem(index){
    cart.splice(index,1);
    localStorage.setItem("cart", JSON.stringify(cart));
    location.reload();
}

// CLEAR CART
function clearCart(){
    localStorage.removeItem("cart");
    location.reload();
}

// SEARCH FUNCTION
const search = document.getElementById("search");

if(search){
    search.addEventListener("keyup", ()=>{
        let value = search.value.toLowerCase();
        let cards = document.querySelectorAll(".card");

        cards.forEach(card=>{
            let text = card.innerText.toLowerCase();

            if(text.includes(value)){
                card.style.display = "block";
            } else {
                card.style.display = "none";
            }
        });
    });
}