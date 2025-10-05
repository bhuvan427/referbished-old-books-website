// Checkout Page Logic
function loadCheckoutPage() {
    const cart = getCart();
    
    // Redirect to cart if empty
    if (cart.length === 0) {
        window.location.href = 'cart.html';
        return;
    }
    
    displayOrderSummary(cart);
    updatePaymentAmount();
}

function displayOrderSummary(cart) {
    const orderItemsContainer = document.getElementById('orderItems');
    orderItemsContainer.innerHTML = '';
    
    cart.forEach(book => {
        const orderItem = document.createElement('div');
        orderItem.className = 'order-item';
        
        orderItem.innerHTML = `
            <span class="order-item-title">${book.title}</span>
            <span>$${book.price.toFixed(2)}</span>
        `;
        
        orderItemsContainer.appendChild(orderItem);
    });
    
    const total = getCartTotal();
    document.getElementById('summarySubtotal').textContent = `$${total.toFixed(2)}`;
    document.getElementById('summaryTotal').textContent = `$${total.toFixed(2)}`;
}

function updatePaymentAmount() {
    const total = getCartTotal();
    document.getElementById('payAmount').textContent = `$${total.toFixed(2)}`;
}

// Format card number with spaces
document.getElementById('cardNumber')?.addEventListener('input', function(e) {
    let value = e.target.value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
    let formattedValue = value.match(/.{1,4}/g)?.join(' ') || value;
    e.target.value = formattedValue;
});

// Format expiry date
document.getElementById('cardExpiry')?.addEventListener('input', function(e) {
    let value = e.target.value.replace(/\D/g, '');
    if (value.length >= 2) {
        value = value.slice(0, 2) + '/' + value.slice(2, 4);
    }
    e.target.value = value;
});

// Handle form submission
document.getElementById('checkoutForm')?.addEventListener('submit', function(e) {
    e.preventDefault();
    
    const submitBtn = document.getElementById('submitBtn');
    submitBtn.disabled = true;
    submitBtn.textContent = 'Processing...';
    
    // Simulate payment processing
    // In production, this would call your payment gateway API
    setTimeout(() => {
        // Clear cart
        clearCart();
        
        // Redirect to success page
        window.location.href = 'success.html';
    }, 2000);
});

// Initialize checkout page
document.addEventListener('DOMContentLoaded', function() {
    loadCheckoutPage();
});