// YoGolda - Authentication JavaScript

// Authentication Management
function showAuthTab(tabName) {
    // Hide all forms
    document.querySelectorAll('.auth-form').forEach(form => {
        form.classList.remove('active');
    });
    
    // Remove active class from all tabs
    document.querySelectorAll('.auth-tab').forEach(tab => {
        tab.classList.remove('active');
    });
    
    // Show selected form and activate tab
    const targetForm = document.getElementById(`${tabName}-form`);
    const targetTab = document.querySelector(`[onclick="showAuthTab('${tabName}')"]`);
    
    if (targetForm) targetForm.classList.add('active');
    if (targetTab) targetTab.classList.add('active');
}

// Handle Login
function handleLogin(e) {
    e.preventDefault();
    
    const username = document.getElementById('login-username').value;
    const password = document.getElementById('login-password').value;
    
    // Check for admin credentials
    if (username === 'admin650' && password === 'admin1233456#') {
        showAdminDashboard();
        closeModal('login-modal');
        return;
    }
    
    // Check for regular user credentials
    const users = JSON.parse(localStorage.getItem('users')) || [];
    const user = users.find(u => 
        (u.email === username || u.fullName === username) && u.password === password
    );
    
    if (user) {
        currentUser = user;
        saveUserData();
        updateUserInterface();
        closeModal('login-modal');
        showSuccessMessage('Login successful!');
        addNotification('Login', 'Successfully logged in');
    } else {
        showErrorMessage('Invalid username or password');
    }
}

// Handle Signup
function handleSignup(e) {
    e.preventDefault();
    
    const fullName = document.getElementById('signup-fullname').value;
    const country = document.getElementById('signup-country').value;
    const phone = document.getElementById('signup-phone').value;
    const email = document.getElementById('signup-email').value;
    const dob = document.getElementById('signup-dob').value;
    const password = document.getElementById('signup-password').value;
    
    // Validate password strength
    if (!isPasswordStrong(password)) {
        showErrorMessage('Password must be at least 8 characters long and contain uppercase, lowercase, number, and special character');
        return;
    }
    
    // Check if user already exists
    const users = JSON.parse(localStorage.getItem('users')) || [];
    const existingUser = users.find(u => u.email === email);
    
    if (existingUser) {
        showErrorMessage('User with this email already exists');
        return;
    }
    
    // Create new user
    const newUser = {
        id: Date.now().toString(),
        fullName,
        country,
        phone,
        email,
        dateOfBirth: dob,
        password,
        createdAt: new Date().toISOString(),
        profileImage: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=150'
    };
    
    // Save user
    users.push(newUser);
    localStorage.setItem('users', JSON.stringify(users));
    
    // Auto login
    currentUser = newUser;
    saveUserData();
    updateUserInterface();
    
    closeModal('login-modal');
    showSuccessMessage('Account created successfully!');
    addNotification('Signup', 'Account created successfully');
    
    // Reset form
    e.target.reset();
}

// Handle Forgot Password
function handleForgotPassword(e) {
    e.preventDefault();
    
    const email = document.getElementById('forgot-email').value;
    const users = JSON.parse(localStorage.getItem('users')) || [];
    const user = users.find(u => u.email === email);
    
    if (user) {
        // Generate new password
        const newPassword = generateStrongPassword();
        user.password = newPassword;
        
        // Update user in storage
        const userIndex = users.findIndex(u => u.email === email);
        users[userIndex] = user;
        localStorage.setItem('users', JSON.stringify(users));
        
        // Show new password
        document.getElementById('generated-password').innerHTML = `
            <p>Your new password is:</p>
            <strong>${newPassword}</strong>
            <p><small>Please save this password and change it after logging in.</small></p>
        `;
        
        showSuccessMessage('New password generated! Check below.');
        addNotification('Password Reset', 'Password reset successfully');
    } else {
        showErrorMessage('No user found with this email address');
    }
}

// Generate Strong Password
function generateStrongPassword() {
    const length = 12;
    const charset = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*";
    let password = "";
    
    // Ensure at least one character from each required set
    password += "ABCDEFGHIJKLMNOPQRSTUVWXYZ"[Math.floor(Math.random() * 26)]; // Uppercase
    password += "abcdefghijklmnopqrstuvwxyz"[Math.floor(Math.random() * 26)]; // Lowercase
    password += "0123456789"[Math.floor(Math.random() * 10)]; // Number
    password += "!@#$%^&*"[Math.floor(Math.random() * 8)]; // Special
    
    // Fill the rest randomly
    for (let i = 4; i < length; i++) {
        password += charset[Math.floor(Math.random() * charset.length)];
    }
    
    // Shuffle the password
    return password.split('').sort(() => Math.random() - 0.5).join('');
}

// Password Strength Validation
function isPasswordStrong(password) {
    const minLength = 8;
    const hasUpperCase = /[A-Z]/.test(password);
    const hasLowerCase = /[a-z]/.test(password);
    const hasNumbers = /\d/.test(password);
    const hasSpecialChar = /[!@#$%^&*(),.?":{}|<>]/.test(password);
    
    return password.length >= minLength && hasUpperCase && hasLowerCase && hasNumbers && hasSpecialChar;
}

// Show Error Message
function showErrorMessage(message) {
    const errorDiv = document.createElement('div');
    errorDiv.className = 'error-message';
    errorDiv.innerHTML = `
        <div class="error-content">
            <i class="fas fa-exclamation-circle"></i>
            <p>${message}</p>
        </div>
    `;
    
    // Add styles
    errorDiv.style.cssText = `
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        background: var(--surface-color);
        padding: 2rem;
        border-radius: 15px;
        box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
        z-index: 5000;
        text-align: center;
        border: 2px solid #e74c3c;
        color: #e74c3c;
    `;
    
    document.body.appendChild(errorDiv);
    
    // Remove after 3 seconds
    setTimeout(() => {
        errorDiv.remove();
    }, 3000);
}

// User Logout
function userLogout() {
    currentUser = null;
    localStorage.removeItem('currentUser');
    
    // Update UI
    const loginBtn = document.querySelector('.login-btn');
    if (loginBtn) {
        loginBtn.textContent = 'Login';
        loginBtn.onclick = showLoginModal;
    }
    
    // Clear profile data
    const profileName = document.getElementById('profile-name');
    const profileEmail = document.getElementById('profile-email');
    const profileCountry = document.getElementById('profile-country');
    
    if (profileName) profileName.textContent = 'Guest User';
    if (profileEmail) profileEmail.textContent = 'Not logged in';
    if (profileCountry) profileCountry.textContent = 'Unknown';
    
    showSuccessMessage('Logged out successfully!');
    addNotification('Logout', 'Successfully logged out');
    
    // Redirect to home
    showSection('home');
}

// Check Authentication Status
function isAuthenticated() {
    return currentUser !== null;
}

// Require Authentication
function requireAuth(callback) {
    if (isAuthenticated()) {
        callback();
    } else {
        showLoginModal();
    }
}

// Initialize Authentication
function initializeAuth() {
    // Check if user is already logged in
    const userData = localStorage.getItem('currentUser');
    if (userData) {
        currentUser = JSON.parse(userData);
        updateUserInterface();
    }
    
    // Add logout functionality to profile section
    const profileSection = document.getElementById('profile');
    if (profileSection && !document.getElementById('logout-btn')) {
        const logoutBtn = document.createElement('button');
        logoutBtn.id = 'logout-btn';
        logoutBtn.className = 'btn btn-secondary';
        logoutBtn.textContent = 'Logout';
        logoutBtn.onclick = userLogout;
        
        const profileDetails = profileSection.querySelector('.profile-details');
        if (profileDetails) {
            profileDetails.appendChild(logoutBtn);
        }
    }
}

// Password Visibility Toggle
function togglePasswordVisibility(inputId) {
    const input = document.getElementById(inputId);
    const type = input.getAttribute('type') === 'password' ? 'text' : 'password';
    input.setAttribute('type', type);
}

// Form Validation
function validateForm(formId) {
    const form = document.getElementById(formId);
    const inputs = form.querySelectorAll('input[required], select[required], textarea[required]');
    let isValid = true;
    
    inputs.forEach(input => {
        if (!input.value.trim()) {
            input.style.borderColor = '#e74c3c';
            isValid = false;
        } else {
            input.style.borderColor = 'var(--border-color)';
        }
        
        // Email validation
        if (input.type === 'email' && input.value) {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(input.value)) {
                input.style.borderColor = '#e74c3c';
                isValid = false;
            }
        }
        
        // Phone validation
        if (input.type === 'tel' && input.value) {
            const phoneRegex = /^[\+]?[1-9][\d]{0,15}$/;
            if (!phoneRegex.test(input.value.replace(/\s/g, ''))) {
                input.style.borderColor = '#e74c3c';
                isValid = false;
            }
        }
    });
    
    return isValid;
}

// Auto-save form data
function autoSaveForm(formId) {
    const form = document.getElementById(formId);
    if (!form) return;
    
    const inputs = form.querySelectorAll('input, select, textarea');
    
    inputs.forEach(input => {
        input.addEventListener('input', function() {
            const formData = new FormData(form);
            const data = Object.fromEntries(formData);
            localStorage.setItem(`autosave_${formId}`, JSON.stringify(data));
        });
    });
    
    // Load saved data
    const savedData = localStorage.getItem(`autosave_${formId}`);
    if (savedData) {
        const data = JSON.parse(savedData);
        Object.keys(data).forEach(key => {
            const input = form.querySelector(`[name="${key}"]`);
            if (input) {
                input.value = data[key];
            }
        });
    }
}

// Clear auto-saved data
function clearAutoSave(formId) {
    localStorage.removeItem(`autosave_${formId}`);
}

// Session Management
function startSession() {
    if (currentUser) {
        const sessionData = {
            userId: currentUser.id,
            loginTime: new Date().toISOString(),
            lastActivity: new Date().toISOString()
        };
        
        localStorage.setItem('session', JSON.stringify(sessionData));
        
        // Update last activity every minute
        setInterval(updateLastActivity, 60000);
    }
}

function updateLastActivity() {
    const session = JSON.parse(localStorage.getItem('session'));
    if (session) {
        session.lastActivity = new Date().toISOString();
        localStorage.setItem('session', JSON.stringify(session));
    }
}

function endSession() {
    localStorage.removeItem('session');
}

// Check session validity (24 hours)
function isSessionValid() {
    const session = JSON.parse(localStorage.getItem('session'));
    if (!session) return false;
    
    const lastActivity = new Date(session.lastActivity);
    const now = new Date();
    const hoursDiff = (now - lastActivity) / (1000 * 60 * 60);
    
    return hoursDiff < 24;
}

// Auto-logout after inactivity
function setupAutoLogout() {
    let inactivityTimer;
    const inactivityTime = 30 * 60 * 1000; // 30 minutes
    
    function resetTimer() {
        clearTimeout(inactivityTimer);
        inactivityTimer = setTimeout(() => {
            if (currentUser) {
                userLogout();
                showErrorMessage('You have been logged out due to inactivity');
            }
        }, inactivityTime);
    }
    
    // Reset timer on user activity
    document.addEventListener('mousedown', resetTimer);
    document.addEventListener('mousemove', resetTimer);
    document.addEventListener('keypress', resetTimer);
    document.addEventListener('scroll', resetTimer);
    document.addEventListener('touchstart', resetTimer);
    
    // Start timer
    resetTimer();
}

// Initialize authentication when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    initializeAuth();
    
    if (currentUser) {
        startSession();
        setupAutoLogout();
    }
    
    // Check session validity on page load
    if (!isSessionValid() && currentUser) {
        userLogout();
        showErrorMessage('Your session has expired. Please log in again.');
    }
});

// Export functions for use in other files
window.authFunctions = {
    handleLogin,
    handleSignup,
    handleForgotPassword,
    generateStrongPassword,
    isPasswordStrong,
    userLogout,
    isAuthenticated,
    requireAuth,
    validateForm,
    autoSaveForm,
    clearAutoSave
};