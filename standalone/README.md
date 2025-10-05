# BookVault - Standalone Bookstore Website

A complete, standalone HTML/CSS/JavaScript bookstore website for selling old and refurbished books with payment integration.

## 📁 Files Overview

### HTML Files
- **index.html** - Homepage with hero section, featured books, and categories
- **catalog.html** - Complete book catalog with search and filter functionality
- **old-books.html** - Dedicated page for old books collection
- **refurbished.html** - Dedicated page for refurbished books
- **cart.html** - Shopping cart with item management
- **checkout.html** - Checkout form with payment processing
- **success.html** - Order confirmation page

### CSS Files
- **styles.css** - Complete styling for all pages with responsive design

### JavaScript Files
- **books-data.js** - Book inventory database
- **script.js** - Core functionality (cart management, book display)
- **catalog.js** - Catalog page filtering and search
- **cart.js** - Shopping cart page logic
- **checkout.js** - Checkout form handling and payment simulation
- **payment-integration.js** - Payment gateway integration guide (Stripe, PayPal, Square)

## 🚀 Getting Started

### Option 1: Open Directly in Browser
1. Extract all files to a folder
2. Open `index.html` in your web browser
3. Navigate through the site using the menu

### Option 2: Using VS Code with Live Server
1. Open the folder in VS Code
2. Install "Live Server" extension
3. Right-click on `index.html`
4. Select "Open with Live Server"

### Option 3: Using Python HTTP Server
```bash
# Navigate to the folder
cd path/to/bookstore

# Python 3
python -m http.server 8000

# Visit http://localhost:8000
```

## 🎨 Features

### ✅ Complete E-commerce Functionality
- Product catalog with search and filters
- Shopping cart with localStorage persistence
- Checkout form with validation
- Responsive design for mobile, tablet, and desktop
- Category-based browsing (Old Books, Refurbished)

### ✅ Current Payment System
- Simulated payment processing (for demonstration)
- Form validation for all fields
- Secure payment UI with card input formatting
- Order success confirmation

### 💳 Real Payment Integration (Optional)

The `payment-integration.js` file contains complete examples for:
- **Stripe** - Credit card processing
- **PayPal** - PayPal button integration  
- **Square** - Square payment processing

#### To Integrate Real Payments:

1. **Choose a Payment Provider**
   - Sign up for Stripe, PayPal, or Square
   - Get your API keys (use test/sandbox keys first)

2. **Update HTML**
   - Add payment provider SDK script tag to `checkout.html`
   - Add required container divs for payment elements

3. **Replace Simulated Payment**
   - Use code examples from `payment-integration.js`
   - Replace the setTimeout() simulation in `checkout.js`

4. **Create Backend API**
   - Set up a server (Node.js, PHP, Python, etc.)
   - Create endpoints to process payments securely
   - Never expose secret API keys in frontend code

5. **Test Thoroughly**
   - Test with sandbox/test credentials
   - Verify all error scenarios
   - Check order confirmation flow

## 📝 Customization

### Adding Books
Edit `books-data.js` and add new book objects:

```javascript
{
    id: "9",
    title: "Your Book Title",
    author: "Author Name",
    price: 19.99,
    category: "old", // or "refurbished"
    image: "image-url.jpg",
    condition: "Good",
    description: "Book description",
    isbn: "978-XXXXXXXXXX",
    publisher: "Publisher Name",
    year: 2020
}
```

### Changing Colors/Styles
Edit `styles.css` CSS variables in the `:root` section:

```css
:root {
    --primary: #1a1a1a;
    --primary-foreground: #ffffff;
    --secondary: #f5f5f5;
    /* ... more variables */
}
```

### Modifying Layout
- All responsive breakpoints are in `styles.css`
- Grid layouts use CSS Grid
- Mobile-first responsive design approach

## 🛡️ Security Notes

### Current Implementation
- ⚠️ **Demo Mode**: Current payment is simulated for demonstration
- ✅ Cart data stored in browser localStorage
- ✅ Client-side form validation
- ✅ No sensitive data stored

### For Production Use
- 🔒 Use HTTPS for all pages
- 🔒 Implement server-side validation
- 🔒 Process payments on backend only
- 🔒 Never expose secret API keys in frontend
- 🔒 Implement proper error logging
- 🔒 Add CSRF protection
- 🔒 Follow PCI compliance requirements
- 🔒 Set up webhook handlers for payment confirmations

## 📱 Browser Compatibility

- ✅ Chrome/Edge (latest)
- ✅ Firefox (latest)
- ✅ Safari (latest)
- ✅ Mobile browsers (iOS Safari, Chrome Mobile)

## 🎯 Features Checklist

- [x] Homepage with hero and featured books
- [x] Complete catalog with search/filter
- [x] Shopping cart functionality
- [x] Checkout form with validation
- [x] Order success page
- [x] Responsive mobile design
- [x] Category pages (Old Books, Refurbished)
- [x] LocalStorage cart persistence
- [x] Card number formatting
- [x] Payment simulation
- [ ] Real payment integration (see payment-integration.js)
- [ ] Backend order processing
- [ ] Email confirmations
- [ ] Order history
- [ ] User accounts

## 📚 Next Steps

1. **Test the Site**: Browse all pages and test cart functionality
2. **Customize Books**: Add your actual inventory to `books-data.js`
3. **Update Styling**: Modify colors and layout in `styles.css`
4. **Add Payment Gateway**: Follow guide in `payment-integration.js`
5. **Deploy**: Host on any web server (GitHub Pages, Netlify, Vercel, etc.)

## 🤝 Support

For payment integration help:
- **Stripe Documentation**: https://stripe.com/docs
- **PayPal Developer**: https://developer.paypal.com
- **Square Developer**: https://developer.squareup.com

## 📄 License

Free to use for personal and commercial projects.

---

**Ready to Deploy!** All files are standalone and can be hosted on any web server. No build process or dependencies required.