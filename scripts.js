```javascript
let cart = JSON.parse(localStorage.getItem('noirCart')) || [];
let wishlist = JSON.parse(localStorage.getItem('noirWishlist')) || [];

function addToCart(productId) {
    const products = {
        'suit1': { id: 'suit1', name: "Classic Black Suit", price: 250, category: "Men" },
        'suit2': { id: 'suit2', name: "Navy Wool Suit", price: 300, category: "Men" },
        'suit3': { id: 'suit3', name: "Grey Wool Suit", price: 280, category: "Men" },
        'shirt1': { id: 'shirt1', name: "White Dress Shirt", price: 180, category: "Men" },
        'pants1': { id: 'pants1', name: "Black Dress Pants", price: 120, category: "Men" },
        'coat1': { id: 'coat1', name: "Cashmere Overcoat", price: 350, category: "Men" }
    };

    const product = products[productId];
    if (!product) return;

    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }
    
    localStorage.setItem('noirCart', JSON.stringify(cart));
    updateCartCount();
    showToast(`${product.name} added to cart!`);
}

function updateCartCount() {
    const count = cart.reduce((total, item) => total + item.quantity, 0);
    const cartCount = document.getElementById('cart-count');
    if (cartCount) {
        cartCount.textContent = count;
    }
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    localStorage.setItem('noirCart', JSON.stringify(cart));
    updateCartCount();
    showToast('Item removed from cart', 'warning');
}

function addToWishlist(productId) {
    if (!wishlist.includes(productId)) {
        wishlist.push(productId);
        localStorage.setItem('noirWishlist', JSON.stringify(wishlist));
        
        const btn = event.target.closest('.wishlist-btn');
        if (btn) {
            btn.innerHTML = '<i class="fas fa-heart text-danger"></i>';
        }
        
        showToast('Added to wishlist!');
    } else {
        showToast('Already in wishlist', 'info');
    }
}

function showToast(message, type = 'success') {
    const toast = document.createElement('div');
    toast.className = `alert alert-${type === 'success' ? 'success' : type === 'warning' ? 'warning' : 'info'} 
                       alert-dismissible fade show position-fixed bottom-0 end-0 m-3`;
    toast.style.zIndex = '9999';
    toast.style.minWidth = '300px';
    toast.innerHTML = `
        <strong>${message}</strong>
        <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
    `;
    
    document.body.appendChild(toast);
    
    setTimeout(() => {
        if (toast.parentElement) {
            toast.remove();
        }
    }, 3000);
}

function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

function validateForm(formId) {
    const form = document.getElementById(formId);
    if (!form) return true;
    
    const inputs = form.querySelectorAll('[required]');
    let valid = true;
    
    inputs.forEach(input => {
        if (!input.value.trim()) {
            input.classList.add('is-invalid');
            valid = false;
        } else {
            input.classList.remove('is-invalid');
            
            if (input.type === 'email' && !validateEmail(input.value)) {
                input.classList.add('is-invalid');
                valid = false;
            }
        }
    });
    
    return valid;
}

function initThemeToggle() {
    const themeToggle = document.getElementById('themeToggle');
    if (!themeToggle) return;
    
    themeToggle.addEventListener('click', function() {
        document.body.classList.toggle('light-mode');
        
        if (document.body.classList.contains('light-mode')) {
            document.body.style.backgroundColor = '#f8f9fa';
            document.body.style.color = '#212529';
            this.innerHTML = '<i class="fas fa-moon"></i> Dark Mode';
        } else {
            document.body.style.backgroundColor = '#1a1a1a';
            document.body.style.color = '#e0e0e0';
            this.innerHTML = '<i class="fas fa-sun"></i> Light Mode';
        }
    });
}

document.addEventListener('DOMContentLoaded', function() {
    updateCartCount();
    initThemeToggle();
    
    const tooltips = document.querySelectorAll('[data-bs-toggle="tooltip"]');
    tooltips.forEach(tooltip => {
        new bootstrap.Tooltip(tooltip);
    });
});
```