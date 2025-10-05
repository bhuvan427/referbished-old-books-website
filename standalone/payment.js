// Payment processing with Stripe

// IMPORTANT: Replace with your actual Stripe Publishable Key
const STRIPE_PUBLISHABLE_KEY = 'pk_test_YOUR_STRIPE_KEY_HERE';

let stripe;
let elements;
let cardElement;

document.addEventListener('DOMContentLoaded', function() {
    initializeStripe();
    loadOrderSummary();
    setupCheckoutForm();
});

// Initialize Stripe
function initializeStripe() {
    if (typeof Stripe === 'undefined') {
        console.error('Stripe.js not loaded');
        return;
    }
    
    // Initialize Stripe with your publishable key
    stripe = Stripe(STRIPE_PUBLISHABLE_KEY);
    elements = stripe.elements();
    
    // Create card element
    cardElement = elements.create('card', {
        style: {
            base: {
                fontSize: '16px',
                color: '#1a1a1a',
                fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
                '::placeholder': {
                    color: '#aab7c4',
                },
            },
            invalid: {
                color: '#dc2626',
            },
        },
    });
    
    // Mount card element
    const cardElementContainer = document.getElementById('card-element');
    if (cardElementContainer) {
        cardElement.mount('#card-element');
    }
    
    // Handle card errors
    cardElement.on('change', function(event) {
        const displayError = document.getElementById('card-errors');
        if (event.error) {
            displayError.textContent = event.error.message;
        } else {
            displayError.textContent = '';
        }
    });
}

// Load order summary
function loadOrderSummary() {
    const cart = getCart();
    const orderItemsContainer = document.getElementById('orderItems');
    
    if (cart.length === 0) {
        window.location.href = 'cart.html';
        return;
    }
    
    // Display order items
    if (orderItemsContainer) {
        orderItemsContainer.innerHTML = cart.map(book => `
            <div class="order-item">
                <span>${book.title}</span>
                <span>$${book.price.toFixed(2)}</span>
            </div>
        `).join('');
    }
    
    // Calculate totals
    const subtotal = cart.reduce((sum, book) => sum + book.price, 0);
    const shipping = 5.00;
    const total = subtotal + shipping;
    
    // Update summary
    document.getElementById('subtotal').textContent = `$${subtotal.toFixed(2)}`;
    document.getElementById('shipping').textContent = `$${shipping.toFixed(2)}`;
    document.getElementById('total').textContent = `$${total.toFixed(2)}`;
}

// Setup checkout form
function setupCheckoutForm() {
    const form = document.getElementById('checkoutForm');
    if (!form) return;
    
    form.addEventListener('submit', async function(e) {
        e.preventDefault();
        
        const submitBtn = document.getElementById('submitBtn');
        submitBtn.disabled = true;
        submitBtn.textContent = 'Processing...';
        
        try {
            // Get form data
            const formData = {
                fullName: document.getElementById('fullName').value,
                email: document.getElementById('email').value,
                address: document.getElementById('address').value,
                city: document.getElementById('city').value,
                zipCode: document.getElementById('zipCode').value,
                country: document.getElementById('country').value,
            };
            
            // Get cart total
            const cart = getCart();
            const subtotal = cart.reduce((sum, book) => sum + book.price, 0);
            const shipping = 5.00;
            const total = subtotal + shipping;
            
            // Create payment intent (you need a server endpoint for this)
            // For demo purposes, we'll simulate a successful payment
            
            // In a real implementation, you would:
            // 1. Call your server to create a PaymentIntent
            // 2. Confirm the payment with Stripe
            // 3. Handle the response
            
            // Simulate payment processing
            await simulatePayment(formData, total);
            
            // Clear cart and redirect to success page
            localStorage.removeItem('cart');
            window.location.href = 'success.html';
            
        } catch (error) {
            console.error('Payment error:', error);
            document.getElementById('card-errors').textContent = 
                'Payment failed. Please try again.';
            submitBtn.disabled = false;
            submitBtn.textContent = 'Complete Purchase';
        }
    });
}

// Simulate payment (for demo purposes)
// In production, replace this with actual Stripe payment processing
async function simulatePayment(formData, amount) {
    return new Promise((resolve) => {
        setTimeout(() => {
            console.log('Processing payment:', {
                customer: formData,
                amount: amount,
                currency: 'usd'
            });
            resolve({ success: true });
        }, 2000);
    });
}

// Real Stripe payment implementation (commented out for reference)
/*
async function processStripePayment(formData, amount) {
    // 1. Create payment intent on your server
    const response = await fetch('/api/create-payment-intent', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({
            amount: Math.round(amount * 100), // Convert to cents
            customer: formData,
        }),
    });
    
    const { clientSecret } = await response.json();
    
    // 2. Confirm payment with Stripe
    const { error, paymentIntent } = await stripe.confirmCardPayment(clientSecret, {
        payment_method: {
            card: cardElement,
            billing_details: {
                name: formData.fullName,
                email: formData.email,
                address: {
                    line1: formData.address,
                    city: formData.city,
                    postal_code: formData.zipCode,
                    country: formData.country,
                },
            },
        },
    });
    
    if (error) {
        throw error;
    }
    
    return paymentIntent;
}
*/