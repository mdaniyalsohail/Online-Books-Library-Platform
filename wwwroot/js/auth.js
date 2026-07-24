// Authentication System - Handles login, register, logout


// Get current user from localStorage
function getCurrentUser() {
    const user = localStorage.getItem('currentUser');
    return user ? JSON.parse(user) : null;
}

// Login function
async function login(email, password) {
    try {
        const res = await fetch('/Auth/Login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email, password })
        });

        if (res.status === 401) {
            const body = await res.json().catch(() => ({}));
            return { success: false, message: body?.message || 'Invalid credentials' };
        }
        if (!res.ok) {
            return { success: false, message: 'Login failed' };
        }

        const data = await res.json();

        const user = {
            id: data.userid,
            name: data.username,
            email: data.email,
            role: data.role,
            verified: data.isBahriaStudent,
            enrollment: data.enrollment
        };

        localStorage.setItem('currentUser', JSON.stringify(user));
        return { success: true, user };
    } catch (err) {
        return { success: false, message: 'Network error' };
    }
}


// Register function
async function register(name, email, password) {
    try {
        const res = await fetch('/Auth/Register', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ username: name, email: email, password: password })
        });

        const data = await res.json();

        if (!res.ok) {
            return { success: false, message: data?.message || 'Registration failed' };
        }

        // store minimal user info for UI
        const user = {
            id: data.userid,
            name: data.username,
            email: data.email ?? email,
            role: data.role ?? 'User',
            verified: data.isBahriaStudent ?? false,
            enrollment: data.enrollment ?? null
        };
        localStorage.setItem('currentUser', JSON.stringify(user));
        return { success: true, user };
    } catch (err) {
        return { success: false, message: 'Network error' };
    }
}

// Logout function
function logout() {
    localStorage.removeItem('currentUser');
    window.location.reload();
}

// Update UI based on authentication status
function updateAuthUI() {
    const currentUser = getCurrentUser();
    const authLinks = document.querySelectorAll('.auth-links');
    const userInfo = document.querySelectorAll('.user-info');
    const exclusiveLinks = document.querySelectorAll('.exclusive-link');
    
    if (currentUser) {
        // User is logged in
        authLinks.forEach(link => link.style.display = 'none');
        userInfo.forEach(info => {
            info.style.display = 'flex';
            const userName = info.querySelector('#userName');
            if (userName) {
                userName.textContent = `Welcome, ${currentUser.name}`;
            }
        });
        
        // Show exclusive link if user is verified
        if (currentUser.verified) {
            exclusiveLinks.forEach(link => link.style.display = 'block');
        }
        
        // Hide verification banner if verified
        const verificationBanner = document.getElementById('verificationBanner');
        if (verificationBanner && currentUser.verified) {
            verificationBanner.style.display = 'none';
        }
    } else {
        // User is not logged in
        authLinks.forEach(link => link.style.display = 'flex');
        userInfo.forEach(info => info.style.display = 'none');
        exclusiveLinks.forEach(link => link.style.display = 'none');
    }
}

// Check if user is admin
function isAdmin() {
    const currentUser = getCurrentUser();
    return currentUser && currentUser.role === 'admin';
}

// Check if user is verified student
async function verifyStudent(enrollment) {
    try {
        const currentUser = getCurrentUser();
        if (!currentUser) return { success: false, message: 'Not logged in' };

        const res = await fetch('/Auth/VerifyStudent', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ enrollment: enrollment, userId: currentUser.id })
        });

        const data = await res.json();

        if (!res.ok) {
            return { success: false, message: data?.message || 'Verification failed' };
        }

        if (data.valid) {
            // update local copy
            currentUser.verified = true;
            currentUser.enrollment = enrollment;
            localStorage.setItem('currentUser', JSON.stringify(currentUser));
            return { success: true, valid: true };
        } else {
            return { success: true, valid: false };
        }
    } catch (err) {
        return { success: false, message: 'Network error' };
    }
}
// Update authentication UI on page load
document.addEventListener('DOMContentLoaded', function() {
    updateAuthUI();
});