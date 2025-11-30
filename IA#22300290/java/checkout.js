/* Name:Allana Dunkley ID Number:2300290 Individual Assesment #2 */
document.addEventListener("DOMContentLoaded", () => {
    loadCheckout();
    checkoutsummary();
});

/*Load the checkout items from localStorage*/
function loadCheckout() {
    /*Get the cart from the localStorage */
    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    /*the container where checkout item are adn the summary list*/
    const list = document.getElementById("checkoutList");

    /*exit if it doesnot exist */
    if (!list) return;

    /*if statement to display the message cart is empty */
    if (cart.length === 0) {
        list.innerHTML = "<p>Your cart is empty.</p>";
        return;
    }

    /*loop through each item in the cart*/
    cart.forEach(item => {
        let div = document.createElement("div");
        div.classList.add("checkout-item");

        /*the content will show in the checkout.html file 
          the image , price , quantity and total price of item
        */
        div.innerHTML = `
            <h3>${item.name}</h3>
            <img src="${item.image}" width="100">
            <p>Price: $${item.price}</p>
            <p>Quantity: ${item.quantity}</p>
            <p>Item Total: $${(item.price * item.quantity).toFixed(2)}</p>
        `;

        /*append the item to checkout container */
        list.appendChild(div);
    });
}

/*Summary of checkout pricing: subtotal, tax, discount, total*/
function checkoutsummary() {
    /*Get the cart again for summary calculation*/
    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    let subtotal = cart.reduce((itemtotal, item) => itemtotal + item.price * item.quantity, 0);
    const tax = subtotal * 0.15;
    const discount = subtotal * 0.10;
    const total = (subtotal + tax) - discount;

    /*the summary container*/
    let summary = document.querySelector(".summary");

    summary.innerHTML = `
        <p>Subtotal: $${subtotal.toFixed(2)}</p> 
        <p>Tax: $${tax.toFixed(2)}</p>
        <p>Discount: $${discount.toFixed(2)}</p>
        <p>Total: $${total.toFixed(2)}</p>
    `;//.toFixed make the money total to two decimal places//
}
/*Confirm the orders function and send message to user*/
function confirmOrder() {
    alert("Order confirmed!");
   
    const shippingForm = document.getElementById('shippingForm');
    if (shippingForm) {
        shippingForm.classList.remove('hidden'); // remove the hidden class in css to display the form
    }

    localStorage.removeItem("cart");

}

/*cancelled the order function and delete the cart items and send the user to the product page*/ 
function cancelOrder() {
    alert("Order cancelled.");
    localStorage.removeItem("cart");
    window.location.href = "products.html";
}

