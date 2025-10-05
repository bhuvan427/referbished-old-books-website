// Cart Page Logic
function loadCartPage() {
    const cart = getCart();
    const emptyCart = document.getElementById('emptyCart');
    const cartContent = document.getElementById('cartContent');
    
    if (cart.length === 0) {
        emptyCart.style.display = 'block';
        cartContent.style.display = 'none';
    } else {
        emptyCart.style.display = 'none';
        cartContent.style.display = 'grid';
        displayCartItems(cart);
        updateCartSummary(cart);
    }
}

function displayCartItems(cart) {
    const cartItemsContainer = document.getElementById('cartItems');
    cartItemsContainer.innerHTML = '';
    
    cart.forEach((book, index) => {
        const cartItem = document.createElement('div');
        cartItem.className = 'cart-item';
        
        cartItem.innerHTML = `
            <div class="cart-item-image">
                <img src="${book.image}" alt="${book.title}">
            </div>
            <div class="cart-item-details">
                <h3 class="cart-item-title">${book.title}</h3>
                <p class="cart-item-author">${book.author}</p>
                <p class="cart-item-condition">Condition: ${book.condition}</p>
            </div>
            <div class="cart-item-actions">
                <p class="cart-item-price">$${book.price.toFixed(2)}</p>
                <button class="remove-btn" onclick="removeFromCart(${index})">
                    <svg class="remove-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <polyline points="3 6 5 6 21 6"></polyline>
                        <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                        <line x1="10" y1="11" x2="10" y2="17"></line>
                        <line x1="14" y1="11" x2="14" y2="17"></line>
                    </svg>
                </button>
            </div>
        `;
        
        cartItemsContainer.appendChild(cartItem);
    });
}

function updateCartSummary(cart) {
    const total = getCartTotal();
    
    document.getElementById('itemsCount').textContent = cart.length;
    document.getElementById('subtotal').textContent = `$${total.toFixed(2)}`;
    document.getElementById('totalPrice').textContent = `$${total.toFixed(2)}`;
}

// Initialize cart page
document.addEventListener('DOMContentLoaded', function() {
    loadCartPage();
});