// Main Application Functions - DOM manipulation, modals, wishlist, etc.

// Wishlist Management
function getWishlist() {
    const currentUser = getCurrentUser();
    if (!currentUser) return [];
    
    const wishlist = localStorage.getItem(`wishlist_${currentUser.id}`);
    return wishlist ? JSON.parse(wishlist) : [];
}

function addToWishlist(bookId) {
    const currentUser = getCurrentUser();
    if (!currentUser) {
        showNotification('Please login to add books to wishlist', 'error');
        return false;
    }
    
    let wishlist = getWishlist();
    
    if (!wishlist.includes(bookId)) {
        wishlist.push(bookId);
        localStorage.setItem(`wishlist_${currentUser.id}`, JSON.stringify(wishlist));
        showNotification('Book added to wishlist!', 'success');
        
        // Dispatch custom event
        window.dispatchEvent(new Event('wishlistUpdated'));
        return true;
    }
    
    return false;
}

function removeFromWishlist(bookId) {
    const currentUser = getCurrentUser();
    if (!currentUser) return false;
    
    let wishlist = getWishlist();
    const index = wishlist.indexOf(bookId);
    
    if (index > -1) {
        wishlist.splice(index, 1);
        localStorage.setItem(`wishlist_${currentUser.id}`, JSON.stringify(wishlist));
        showNotification('Book removed from wishlist', 'success');
        
        // Dispatch custom event
        window.dispatchEvent(new Event('wishlistUpdated'));
        return true;
    }
    
    return false;
}

function isInWishlist(bookId) {
    const wishlist = getWishlist();
    return wishlist.includes(bookId);
}

// Create Book Card HTML
function createBookCard(book, showExclusiveBadge = false) {
    const inWishlist = isInWishlist(book.id);
    const wishlistClass = inWishlist ? 'active' : '';
    const wishlistText = inWishlist ? '❤️ In Wishlist' : '🤍 Add to Wishlist';

    let badges = '';
    if (getTrendingBooks(5).some(b => b.id === book.id)) {
        badges += '<span class="badge badge-trending">🔥 Trending</span>';
    }

    if (book.exclusive && showExclusiveBadge) {
        badges += '<span class="badge badge-exclusive">⭐ Exclusive</span>';
    }

    return `
        <div class="book-card" data-book-id="${book.id}">
            <img src="${book.image}" alt="${book.title}">
            <div class="book-info">
                <h3 class="book-title">${book.title}</h3>
                <p class="book-author">by ${book.author}</p>
                <span class="book-category">${book.category}</span>
                ${badges ? `<div class="book-badges">${badges}</div>` : ''}

                <div class="book-actions">
                    <button class="btn-wishlist ${wishlistClass}" onclick="toggleWishlist(${book.id})">
                        ${wishlistText}
                    </button>

                    <button class="btn-read" onclick="readBook(${book.id})">
                         📖 Read Online
                    </button>

                    <button class="btn-download" onclick="downloadBook(${book.id})">
                         📥 Download
                    </button>
                </div>
            </div>
        </div>
    `;
}

// Toggle Wishlist
function toggleWishlist(bookId) {
    if (isInWishlist(bookId)) {
        removeFromWishlist(bookId);
    } else {
        addToWishlist(bookId);
    }
    
    // Update the button immediately
    updateWishlistButtons();
}

// Update wishlist buttons on all pages
function updateWishlistButtons() {
    document.querySelectorAll('.btn-wishlist').forEach(button => {
        const card = button.closest('.book-card');
        const bookId = parseInt(card.dataset.bookId);
        
        if (isInWishlist(bookId)) {
            button.classList.add('active');
            button.textContent = '❤️ In Wishlist';
        } else {
            button.classList.remove('active');
            button.textContent = '🤍 Add to Wishlist';
        }
    });
}

// Download Book
function downloadBook(bookId) {
    const book = getBookById(bookId);
    if (!book) return;

    // Increment downloads
    book.downloads = (book.downloads || 0) + 1;

    // Persist to localStorage
    localStorage.setItem('booksData', JSON.stringify(books));

    // Trigger download
    window.open(book.downloadLink, '_blank');

    showNotification(`Downloading "${book.title}"`, 'success');
}


function readBook(bookId) {
    const book = getBookById(bookId);
    if (!book || !book.readLink) {
        showNotification('Online reading not available for this book', 'error');
        return;
    }

    // Open in new tab (important for MVC)
    window.open(book.readLink, '_blank');
}

// Show Notification
function showNotification(message, type = 'success') {
    // Remove existing notifications
    const existing = document.querySelector('.notification');
    if (existing) {
        existing.remove();
    }
    
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.textContent = message;
    document.body.appendChild(notification);
    
    // Auto remove after 3 seconds
    setTimeout(() => {
        notification.remove();
    }, 3000);
}

// Modal Management
function setupModals() {
    const loginModal = document.getElementById('loginModal');
    const registerModal = document.getElementById('registerModal');
    const loginBtn = document.getElementById('loginBtn');
    const registerBtn = document.getElementById('registerBtn');
    const logoutBtn = document.getElementById('logoutBtn');
    const closeBtns = document.querySelectorAll('.close');
    
    // Open login modal
    if (loginBtn) {
        loginBtn.addEventListener('click', function(e) {
            e.preventDefault();
            loginModal.style.display = 'block';
        });
    }
    
    // Open register modal
    if (registerBtn) {
        registerBtn.addEventListener('click', function(e) {
            e.preventDefault();
            registerModal.style.display = 'block';
        });
    }
    
    // Logout
    if (logoutBtn) {
        logoutBtn.addEventListener('click', function(e) {
            e.preventDefault();
            logout();
        });
    }
    
    // Close modals
    closeBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            loginModal.style.display = 'none';
            registerModal.style.display = 'none';
        });
    });
    
    // Close modal on outside click
    window.addEventListener('click', function(e) {
        if (e.target === loginModal) {
            loginModal.style.display = 'none';
        }
        if (e.target === registerModal) {
            registerModal.style.display = 'none';
        }
    });
    
    // Switch between login and register
    const switchToRegister = document.getElementById('switchToRegister');
    const switchToLogin = document.getElementById('switchToLogin');
    
    if (switchToRegister) {
        switchToRegister.addEventListener('click', function(e) {
            e.preventDefault();
            loginModal.style.display = 'none';
            registerModal.style.display = 'block';
        });
    }
    
    if (switchToLogin) {
        switchToLogin.addEventListener('click', function(e) {
            e.preventDefault();
            registerModal.style.display = 'none';
            loginModal.style.display = 'block';
        });
    }
}

// Setup Login Form
function setupLoginForm() {
    const loginForm = document.getElementById('loginForm');
    if (!loginForm) return;

    loginForm.addEventListener('submit', async function (e) {
        e.preventDefault();
        const email = document.getElementById('loginEmail').value;
        const password = document.getElementById('loginPassword').value;

        const result = await login(email, password);
        if (result.success) {
            showNotification('Login successful!', 'success');
            document.getElementById('loginModal').style.display = 'none';
            updateAuthUI();
            setTimeout(() => window.location.reload(), 800);
        } else {
            showNotification(result.message || 'Login failed', 'error');
        }
    });
}

// Setup Register Form
function setupRegisterForm() {
    const registerForm = document.getElementById('registerForm');
    if (!registerForm) return;

    registerForm.addEventListener('submit', async function (e) {
        e.preventDefault();
        const name = document.getElementById('registerName').value;
        const email = document.getElementById('registerEmail').value;
        const password = document.getElementById('registerPassword').value;

        const result = await register(name, email, password);
        if (result.success) {
            showNotification('Registration successful!', 'success');
            document.getElementById('registerModal').style.display = 'none';
            updateAuthUI();
            setTimeout(() => window.location.reload(), 800);
        } else {
            showNotification(result.message || 'Registration failed', 'error');
        }
    });
}

// Mobile Menu Toggle
function setupMobileMenu() {
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const navMenu = document.getElementById('navMenu');
    
    if (mobileMenuBtn && navMenu) {
        mobileMenuBtn.addEventListener('click', function() {
            navMenu.classList.toggle('active');
        });
    }
}

// Initialize everything on DOM load
document.addEventListener('DOMContentLoaded', function() {
    setupModals();
    setupLoginForm();
    setupRegisterForm();
    setupMobileMenu();
    updateAuthUI();
});