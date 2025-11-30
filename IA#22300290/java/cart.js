/*
    Student:Allana Dunkley
    ID:2300290
    Individual Assignment #2 
*/
document.addEventListener('DOMContentLoaded', (event) => {
    displayCart();
});

/* Function to display items in the cart */
function displayCart() {
    const cartContainer = document.getElementById('cart-container');
    const emptyMessage = document.getElementById('empty-cart-message');

    /* Clear previous cart content */
    cartContainer.innerHTML = '';
    emptyMessage.style.display = 'none';

    /* Read cart from localStorage */
    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    /* If cart is empty, show message and exit */
    if (cart.length === 0) {
        emptyMessage.style.display = 'block';
        return;
    }

    /* Loop through each item in the cart */
    cart.forEach(item => {
        const itemDiv = document.createElement('div');
        itemDiv.classList.add('cart-item');

        /* HTML structure for each cart item */
        itemDiv.innerHTML = `
            <img src="${item.image}" alt="${item.name}" class="cart-img">
            <h3>${item.name}</h3>
            <p>Price: $${item.price.toFixed(2)}</p>
            <div class="cart-quantity">
                <button class="decrement">-</button>
                <span class="quantity">${item.quantity}</span>
                <button class="increment">+</button>
            </div>
            <button class="deleteBtn">Remove</button>
        `;

        /* Append item to cart container */
        cartContainer.appendChild(itemDiv);

        /* Increment quantity */
        itemDiv.querySelector('.increment').addEventListener('click', () => {
            item.quantity += 1;
            itemDiv.querySelector('.quantity').textContent = item.quantity;
            localStorage.setItem("cart", JSON.stringify(cart));
        });

        /* Decrement quantity */
        itemDiv.querySelector('.decrement').addEventListener('click', () => {
            if (item.quantity > 1) {
                item.quantity -= 1;
                itemDiv.querySelector('.quantity').textContent = item.quantity;
                localStorage.setItem("cart", JSON.stringify(cart));
            } else {
                removeCartItem(item.name); /* Remove item if quantity reaches 0 */
            }
        });

        /* Delete button */
        itemDiv.querySelector('.deleteBtn').addEventListener('click', () => {
            removeCartItem(item.name);
        });
    });
}




