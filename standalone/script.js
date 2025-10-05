// Cart Management
function getCart() {
    const cart = localStorage.getItem('cart');
    return cart ? JSON.parse(cart) : [];
}

function saveCart(cart) {
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
}

function addToCart(book) {
    const cart = getCart();
    cart.push(book);
    saveCart(cart);
    showNotification(`"${book.title}" has been added to your cart!`);
}

function removeFromCart(index) {
    const cart = getCart();
    const removedBook = cart[index];
    cart.splice(index, 1);
    saveCart(cart);
    showNotification(`"${removedBook.title}" has been removed from your cart.`);
    
    // Reload cart page if we're on it
    if (window.location.pathname.includes('cart.html')) {
        loadCartPage();
    }
}

function clearCart() {
    localStorage.removeItem('cart');
    updateCartCount();
}

function updateCartCount() {
    const cart = getCart();
    const cartCountElement = document.getElementById('cartCount');
    if (cartCountElement) {
        cartCountElement.textContent = cart.length;
        cartCountElement.style.display = cart.length > 0 ? 'flex' : 'none';
    }
}

function getCartTotal() {
    const cart = getCart();
    return cart.reduce((sum, book) => sum + book.price, 0);
}

// Notification System
function showNotification(message) {
    // Create notification element
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: var(--primary);
        color: var(--primary-foreground);
        padding: 1rem 1.5rem;
        border-radius: 0.5rem;
        box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1);
        z-index: 9999;
        animation: slideIn 0.3s ease-out;
        max-width: 300px;
    `;
    notification.textContent = message;
    
    // Add animation
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideIn {
            from { transform: translateX(400px); opacity: 0; }
            to { transform: translateX(0); opacity: 1; }
        }
        @keyframes slideOut {
            from { transform: translateX(0); opacity: 1; }
            to { transform: translateX(400px); opacity: 0; }
        }
    `;
    document.head.appendChild(style);
    
    document.body.appendChild(notification);
    
    // Remove after 3 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease-out';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Book Card Creation
function createBookCard(book) {
    const card = document.createElement('div');
    card.className = 'book-card';
    
    card.innerHTML = `
        <div class="book-image">
            <img src="${book.image}" alt="${book.title}" loading="lazy">
        </div>
        <div class="book-details">
            <h3 class="book-title">${book.title}</h3>
            <p class="book-author">${book.author}</p>
            <div class="book-badges">
                <span class="badge ${book.category === 'old' ? 'badge-old' : 'badge-refurbished'}">
                    ${book.category === 'old' ? 'Old Book' : 'Refurbished'}
                </span>
                <span class="badge badge-outline">${book.condition}</span>
            </div>
            <div class="book-footer">
                <span class="book-price">$${book.price.toFixed(2)}</span>
                <button class="btn btn-primary add-to-cart-btn" onclick='addToCart(${JSON.stringify(book).replace(/'/g, "&#39;")})'>
                    <svg class="btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <circle cx="9" cy="21" r="1"></circle>
                        <circle cx="20" cy="21" r="1"></circle>
                        <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
                    </svg>
                    Add
                </button>
            </div>
        </div>
    `;
    
    return card;
}

// Display books in a grid
function displayBooks(books, containerId) {
    const container = document.getElementById(containerId);
    if (!container) return;
    
    container.innerHTML = '';
    books.forEach(book => {
        container.appendChild(createBookCard(book));
    });
}

// Load featured books on homepage
function loadFeaturedBooks() {
    const featuredBooksContainer = document.getElementById('featuredBooks');
    if (!featuredBooksContainer) return;
    
    const featuredBooks = booksData.slice(0, 4);
    displayBooks(featuredBooks, 'featuredBooks');
}

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    updateCartCount();
    
    // Load featured books if on homepage
    if (document.getElementById('featuredBooks')) {
        loadFeaturedBooks();
    }
});