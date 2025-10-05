/**
 * Payment Integration Guide
 * 
 * This file contains examples of how to integrate real payment gateways
 * like Stripe, PayPal, or Square into your bookstore.
 * 
 * NOTE: The current checkout.js uses a simulated payment process.
 * To integrate real payments, follow these steps:
 */

// ============================================================================
// STRIPE INTEGRATION EXAMPLE
// ============================================================================

/**
 * Step 1: Include Stripe.js in your checkout.html
 * Add this before closing </body> tag:
 * <script src="https://js.stripe.com/v3/"></script>
 */

/**
 * Step 2: Initialize Stripe with your publishable key
 */
const stripePublishableKey = 'pk_test_your_key_here'; // Replace with your actual key
let stripe, elements, cardElement;

function initializeStripe() {
    stripe = Stripe(stripePublishableKey);
    elements = stripe.elements();
    
    // Create card element
    cardElement = elements.create('card', {
        style: {
            base: {
                fontSize: '16px',
                color: '#1a1a1a',
                '::placeholder': {
                    color: '#737373'
                }
            }
        }
    });
    
    // Mount card element to your form
    cardElement.mount('#card-element'); // You'll need to add this div to checkout.html
}

/**
 * Step 3: Handle form submission with Stripe
 */
async function handleStripePayment(e) {
    e.preventDefault();
    
    const cart = getCart();
    const total = getCartTotal();
    
    try {
        // Create payment intent on your backend
        const response = await fetch('/api/create-payment-intent', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                amount: Math.round(total * 100), // Stripe uses cents
                items: cart
            })
        });
        
        const { clientSecret } = await response.json();
        
        // Confirm payment with Stripe
        const { error, paymentIntent } = await stripe.confirmCardPayment(clientSecret, {
            payment_method: {
                card: cardElement,
                billing_details: {
                    name: document.getElementById('name').value,
                    email: document.getElementById('email').value
                }
            }
        });
        
        if (error) {
            showNotification('Payment failed: ' + error.message);
        } else if (paymentIntent.status === 'succeeded') {
            clearCart();
            window.location.href = 'success.html';
        }
    } catch (err) {
        showNotification('Error processing payment');
        console.error(err);
    }
}

// ============================================================================
// PAYPAL INTEGRATION EXAMPLE
// ============================================================================

/**
 * Step 1: Include PayPal SDK in checkout.html
 * Add this before closing </body> tag:
 * <script src="https://www.paypal.com/sdk/js?client-id=YOUR_CLIENT_ID&currency=USD"></script>
 */

/**
 * Step 2: Initialize PayPal buttons
 */
function initializePayPal() {
    paypal.Buttons({
        createOrder: function(data, actions) {
            const cart = getCart();
            const total = getCartTotal();
            
            return actions.order.create({
                purchase_units: [{
                    amount: {
                        value: total.toFixed(2),
                        currency_code: 'USD'
                    },
                    description: 'BookVault Order',
                    items: cart.map(book => ({
                        name: book.title,
                        unit_amount: { value: book.price.toFixed(2), currency_code: 'USD' },
                        quantity: '1'
                    }))
                }]
            });
        },
        onApprove: function(data, actions) {
            return actions.order.capture().then(function(details) {
                // Payment successful
                clearCart();
                window.location.href = 'success.html';
            });
        },
        onError: function(err) {
            showNotification('PayPal payment failed');
            console.error(err);
        }
    }).render('#paypal-button-container'); // Add this div to checkout.html
}

// ============================================================================
// SQUARE INTEGRATION EXAMPLE
// ============================================================================

/**
 * Step 1: Include Square SDK in checkout.html
 * <script src="https://sandbox.web.squarecdn.com/v1/square.js"></script>
 */

/**
 * Step 2: Initialize Square payments
 */
async function initializeSquare() {
    const payments = Square.payments('YOUR_APPLICATION_ID', 'YOUR_LOCATION_ID');
    const card = await payments.card();
    await card.attach('#card-container'); // Add this div to checkout.html
    
    return { payments, card };
}

/**
 * Step 3: Process Square payment
 */
async function handleSquarePayment(card, payments) {
    const cart = getCart();
    const total = getCartTotal();
    
    try {
        const result = await card.tokenize();
        
        if (result.status === 'OK') {
            // Send token to your backend
            const response = await fetch('/api/process-square-payment', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    sourceId: result.token,
                    amount: Math.round(total * 100),
                    items: cart
                })
            });
            
            const data = await response.json();
            
            if (data.success) {
                clearCart();
                window.location.href = 'success.html';
            }
        }
    } catch (err) {
        showNotification('Payment failed');
        console.error(err);
    }
}

// ============================================================================
// BACKEND API EXAMPLES (Node.js/Express)
// ============================================================================

/**
 * Example: Stripe Payment Intent API
 * 
 * Create a file: server.js or api/payment.js
 */
const stripeBackendExample = `
const express = require('express');
const stripe = require('stripe')('sk_test_your_secret_key');
const app = express();

app.use(express.json());

app.post('/api/create-payment-intent', async (req, res) => {
    try {
        const { amount, items } = req.body;
        
        const paymentIntent = await stripe.paymentIntents.create({
            amount: amount,
            currency: 'usd',
            metadata: {
                items: JSON.stringify(items)
            }
        });
        
        res.json({ clientSecret: paymentIntent.client_secret });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.listen(3000);
`;

/**
 * Example: PayPal Order Capture API
 */
const paypalBackendExample = `
const express = require('express');
const paypal = require('@paypal/checkout-server-sdk');
const app = express();

// Configure PayPal environment
const clientId = 'YOUR_CLIENT_ID';
const clientSecret = 'YOUR_CLIENT_SECRET';
const environment = new paypal.core.SandboxEnvironment(clientId, clientSecret);
const client = new paypal.core.PayPalHttpClient(environment);

app.post('/api/capture-paypal-order', async (req, res) => {
    try {
        const { orderID } = req.body;
        const request = new paypal.orders.OrdersCaptureRequest(orderID);
        const capture = await client.execute(request);
        
        // Save order to database
        // Send confirmation email
        
        res.json({ success: true, capture });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.listen(3000);
`;

// ============================================================================
// USAGE INSTRUCTIONS
// ============================================================================

/**
 * TO USE THESE INTEGRATIONS:
 * 
 * 1. Choose a payment provider (Stripe, PayPal, or Square)
 * 
 * 2. Sign up for an account and get API keys:
 *    - Stripe: https://dashboard.stripe.com/apikeys
 *    - PayPal: https://developer.paypal.com/dashboard/
 *    - Square: https://developer.squareup.com/apps
 * 
 * 3. Update checkout.html to include the payment provider's SDK
 * 
 * 4. Replace the simulated payment in checkout.js with real integration
 * 
 * 5. Create backend API endpoints to handle payment processing
 * 
 * 6. Test with test/sandbox keys before going live
 * 
 * 7. Implement proper error handling and security measures
 * 
 * 8. Add webhook handlers to receive payment confirmations
 * 
 * 9. Store orders in a database
 * 
 * 10. Send confirmation emails to customers
 */

/**
 * SECURITY BEST PRACTICES:
 * 
 * - NEVER expose secret API keys in frontend code
 * - Always process payments on the backend
 * - Use HTTPS for all payment-related pages
 * - Implement proper input validation
 * - Log all transactions for audit purposes
 * - Handle PCI compliance requirements
 * - Implement fraud detection measures
 * - Set up proper error logging and monitoring
 */

// Export functions if using modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        initializeStripe,
        handleStripePayment,
        initializePayPal,
        initializeSquare,
        handleSquarePayment
    };
}