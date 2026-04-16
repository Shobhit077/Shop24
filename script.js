// CART FUNCTION

let cart = 0;

const cartCount = document.getElementById("cart-count");

const buttons = document.querySelectorAll(".add-cart");

buttons.forEach(button => {

button.addEventListener("click", () => {

cart++;

cartCount.textContent = cart;

alert("Product added to cart!");

});

});


// HERO BUTTON SCROLL

document.getElementById("shop-btn").addEventListener("click", () => {

document.getElementById("products").scrollIntoView({
behavior:"smooth"
});

});