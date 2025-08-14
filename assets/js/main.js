// YoGolda - Main JavaScript File

// Global Variables
let currentUser = null;
let currentTheme = localStorage.getItem('theme') || 'light';
let currentLanguage = localStorage.getItem('language') || 'en';
let notifications = JSON.parse(localStorage.getItem('notifications')) || [];

// Initialize Application
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

// Initialize Application
function initializeApp() {
    // Set initial theme
    setTheme(currentTheme);
    
    // Set initial language
    setLanguage(currentLanguage);
    
    // Load user data
    loadUserData();
    
    // Setup event listeners
    setupEventListeners();
    
    // Load minerals data
    loadMinerals();
    
    // Load countries
    loadCountries();
    
    // Load notifications
    loadNotifications();
    
    // Show home section by default
    showSection('home');
    
    // Hide loading spinner
    hideLoading();
}

// Setup Event Listeners
function setupEventListeners() {
    // Navigation
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('nav-menu');
    
    if (hamburger && navMenu) {
        hamburger.addEventListener('click', function() {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
        });
    }
    
    // Close mobile menu when clicking on links
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', function() {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });
    
    // Theme toggle
    const themeToggle = document.getElementById('theme-toggle');
    if (themeToggle) {
        themeToggle.addEventListener('click', toggleTheme);
    }
    
    // Language selector
    const languageSelector = document.getElementById('language-selector');
    if (languageSelector) {
        languageSelector.addEventListener('change', function() {
            setLanguage(this.value);
        });
        languageSelector.value = currentLanguage;
    }
    
    // Navigation links
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const sectionId = this.getAttribute('href').substring(1);
            showSection(sectionId);
        });
    });
    
    // Form submissions
    setupFormListeners();
    
    // Search and filter
    setupSearchAndFilter();
    
    // File upload preview
    setupFileUpload();
    
    // Close modals when clicking outside
    window.addEventListener('click', function(e) {
        if (e.target.classList.contains('modal')) {
            e.target.style.display = 'none';
        }
    });
}

// Theme Management
function setTheme(theme) {
    currentTheme = theme;
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
    
    const themeToggle = document.getElementById('theme-toggle');
    const adminThemeToggle = document.getElementById('admin-theme-toggle');
    
    if (themeToggle) {
        themeToggle.innerHTML = theme === 'dark' ? '<i class="fas fa-sun"></i>' : '<i class="fas fa-moon"></i>';
    }
    
    if (adminThemeToggle) {
        adminThemeToggle.innerHTML = theme === 'dark' ? '<i class="fas fa-sun"></i>' : '<i class="fas fa-moon"></i>';
    }
}

function toggleTheme() {
    const newTheme = currentTheme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
}

// Language Management
function setLanguage(language) {
    currentLanguage = language;
    localStorage.setItem('language', language);
    
    // Update language selector
    const languageSelector = document.getElementById('language-selector');
    if (languageSelector) {
        languageSelector.value = language;
    }
    
    // Translate all elements
    translatePage();
}

function translatePage() {
    const elements = document.querySelectorAll('[data-translate]');
    elements.forEach(element => {
        const key = element.getAttribute('data-translate');
        const translation = getTranslation(key);
        
        if (element.tagName === 'INPUT' && element.type !== 'submit') {
            element.placeholder = translation;
        } else {
            element.textContent = translation;
        }
    });
}

function getTranslation(key) {
    const keys = key.split('.');
    let translation = translations[currentLanguage];
    
    for (const k of keys) {
        if (translation && translation[k]) {
            translation = translation[k];
        } else {
            return translations.en[key] || key; // Fallback to English or key
        }
    }
    
    return translation || key;
}

// Section Management
function showSection(sectionId) {
    // Hide all sections
    document.querySelectorAll('.section').forEach(section => {
        section.style.display = 'none';
    });
    
    // Hide hero if not home
    const hero = document.getElementById('home');
    if (sectionId === 'home') {
        hero.style.display = 'flex';
        document.getElementById('user-dashboard').style.display = 'block';
    } else {
        hero.style.display = 'none';
        
        // Show requested section
        const targetSection = document.getElementById(sectionId);
        if (targetSection) {
            targetSection.style.display = 'block';
            targetSection.classList.add('fade-in');
        }
    }
    
    // Update active nav link
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${sectionId}`) {
            link.classList.add('active');
        }
    });
    
    // Special handling for specific sections
    if (sectionId === 'profile') {
        loadUserProfile();
    } else if (sectionId === 'notifications') {
        loadNotifications();
    }
}

// User Data Management
function loadUserData() {
    const userData = localStorage.getItem('currentUser');
    if (userData) {
        currentUser = JSON.parse(userData);
        updateUserInterface();
    }
}

function saveUserData() {
    if (currentUser) {
        localStorage.setItem('currentUser', JSON.stringify(currentUser));
    }
}

function updateUserInterface() {
    if (currentUser) {
        // Update profile information
        const profileName = document.getElementById('profile-name');
        const profileEmail = document.getElementById('profile-email');
        const profileCountry = document.getElementById('profile-country');
        
        if (profileName) profileName.textContent = currentUser.fullName;
        if (profileEmail) profileEmail.textContent = currentUser.email;
        if (profileCountry) profileCountry.textContent = currentUser.country;
        
        // Update login button
        const loginBtn = document.querySelector('.login-btn');
        if (loginBtn) {
            loginBtn.textContent = currentUser.fullName;
            loginBtn.onclick = () => showSection('profile');
        }
    }
}

// Minerals Management
function loadMinerals() {
    const featuredGrid = document.getElementById('featured-minerals-grid');
    const mineralsGrid = document.getElementById('minerals-grid');
    
    if (featuredGrid) {
        // Load featured minerals (first 6)
        const featuredMinerals = mineralsData.slice(0, 6);
        featuredGrid.innerHTML = featuredMinerals.map(mineral => createMineralCard(mineral)).join('');
    }
    
    if (mineralsGrid) {
        // Load all minerals
        mineralsGrid.innerHTML = mineralsData.map(mineral => createMineralCard(mineral)).join('');
    }
}

function createMineralCard(mineral) {
    return `
        <div class="mineral-card" data-category="${mineral.category}">
            <img src="${mineral.image}" alt="${mineral.name}" class="mineral-image">
            <div class="mineral-info">
                <h3 class="mineral-title">${mineral.name}</h3>
                <p class="mineral-description">${mineral.description}</p>
                <div class="mineral-rating">
                    <div class="stars">
                        ${'★'.repeat(mineral.rating)}${'☆'.repeat(5 - mineral.rating)}
                    </div>
                    <span>(${mineral.rating}/5)</span>
                </div>
                <div class="mineral-actions">
                    <div class="action-buttons">
                        <button class="action-btn like-btn" onclick="toggleLike('${mineral.id}')">
                            <i class="fas fa-thumbs-up"></i>
                        </button>
                        <button class="action-btn love-btn" onclick="toggleLove('${mineral.id}')">
                            <i class="fas fa-heart"></i>
                        </button>
                        <button class="action-btn comment-btn" onclick="showComments('${mineral.id}')">
                            <i class="fas fa-comment"></i>
                        </button>
                    </div>
                    <span class="mineral-price">$${mineral.price}/kg</span>
                </div>
            </div>
        </div>
    `;
}

// Mineral Actions
function toggleLike(mineralId) {
    const mineral = mineralsData.find(m => m.id === mineralId);
    if (mineral) {
        mineral.liked = !mineral.liked;
        if (mineral.liked) {
            mineral.likes = (mineral.likes || 0) + 1;
            addNotification('Like', `You liked ${mineral.name}`);
        } else {
            mineral.likes = Math.max(0, (mineral.likes || 0) - 1);
        }
        loadMinerals(); // Refresh display
    }
}

function toggleLove(mineralId) {
    const mineral = mineralsData.find(m => m.id === mineralId);
    if (mineral) {
        mineral.loved = !mineral.loved;
        if (mineral.loved) {
            mineral.loves = (mineral.loves || 0) + 1;
            addNotification('Love', `You loved ${mineral.name}`);
        } else {
            mineral.loves = Math.max(0, (mineral.loves || 0) - 1);
        }
        loadMinerals(); // Refresh display
    }
}

function showComments(mineralId) {
    const mineral = mineralsData.find(m => m.id === mineralId);
    if (mineral) {
        // Create and show comment modal
        const modal = createCommentModal(mineral);
        document.body.appendChild(modal);
        modal.style.display = 'block';
    }
}

function createCommentModal(mineral) {
    const modal = document.createElement('div');
    modal.className = 'modal';
    modal.innerHTML = `
        <div class="modal-content">
            <span class="close" onclick="this.closest('.modal').remove()">&times;</span>
            <div class="comment-container">
                <h3>Comments for ${mineral.name}</h3>
                <div class="comments-list" id="comments-${mineral.id}">
                    ${(mineral.comments || []).map(comment => `
                        <div class="comment">
                            <strong>${comment.user}</strong>
                            <p>${comment.text}</p>
                            <small>${comment.date}</small>
                        </div>
                    `).join('')}
                </div>
                <div class="comment-form">
                    <textarea placeholder="Add a comment..." id="comment-text-${mineral.id}"></textarea>
                    <button class="btn btn-primary" onclick="addComment('${mineral.id}')">Post Comment</button>
                </div>
            </div>
        </div>
    `;
    return modal;
}

function addComment(mineralId) {
    const textarea = document.getElementById(`comment-text-${mineralId}`);
    const commentText = textarea.value.trim();
    
    if (commentText && currentUser) {
        const mineral = mineralsData.find(m => m.id === mineralId);
        if (mineral) {
            if (!mineral.comments) mineral.comments = [];
            
            const comment = {
                user: currentUser.fullName,
                text: commentText,
                date: new Date().toLocaleDateString()
            };
            
            mineral.comments.push(comment);
            textarea.value = '';
            
            // Refresh comments display
            const commentsList = document.getElementById(`comments-${mineralId}`);
            if (commentsList) {
                commentsList.innerHTML += `
                    <div class="comment">
                        <strong>${comment.user}</strong>
                        <p>${comment.text}</p>
                        <small>${comment.date}</small>
                    </div>
                `;
            }
            
            addNotification('Comment', `You commented on ${mineral.name}`);
        }
    }
}

// Search and Filter
function setupSearchAndFilter() {
    const searchInput = document.getElementById('search-minerals');
    const filterSelect = document.getElementById('filter-minerals');
    
    if (searchInput) {
        searchInput.addEventListener('input', filterMinerals);
    }
    
    if (filterSelect) {
        filterSelect.addEventListener('change', filterMinerals);
    }
}

function filterMinerals() {
    const searchTerm = document.getElementById('search-minerals')?.value.toLowerCase() || '';
    const filterCategory = document.getElementById('filter-minerals')?.value || 'all';
    
    const mineralCards = document.querySelectorAll('.mineral-card');
    
    mineralCards.forEach(card => {
        const title = card.querySelector('.mineral-title').textContent.toLowerCase();
        const description = card.querySelector('.mineral-description').textContent.toLowerCase();
        const category = card.getAttribute('data-category');
        
        const matchesSearch = title.includes(searchTerm) || description.includes(searchTerm);
        const matchesFilter = filterCategory === 'all' || category === filterCategory;
        
        if (matchesSearch && matchesFilter) {
            card.style.display = 'block';
            card.classList.add('slide-in-up');
        } else {
            card.style.display = 'none';
        }
    });
}

// Countries Management
function loadCountries() {
    const countrySelects = document.querySelectorAll('select[id*="country"]');
    
    countrySelects.forEach(select => {
        select.innerHTML = '<option value="">Select Country</option>';
        countries.forEach(country => {
            const option = document.createElement('option');
            option.value = country.code;
            option.textContent = country.name;
            select.appendChild(option);
        });
    });
}

// Form Management
function setupFormListeners() {
    // Buy form
    const buyForm = document.getElementById('buy-form');
    if (buyForm) {
        buyForm.addEventListener('submit', handleBuySubmission);
    }
    
    // Sell form
    const sellForm = document.getElementById('sell-form');
    if (sellForm) {
        sellForm.addEventListener('submit', handleSellSubmission);
    }
    
    // Auth forms
    const loginForm = document.getElementById('login-form');
    const signupForm = document.getElementById('signup-form');
    const forgotForm = document.getElementById('forgot-form');
    
    if (loginForm) loginForm.addEventListener('submit', handleLogin);
    if (signupForm) signupForm.addEventListener('submit', handleSignup);
    if (forgotForm) forgotForm.addEventListener('submit', handleForgotPassword);
}

function handleBuySubmission(e) {
    e.preventDefault();
    
    const formData = {
        name: document.getElementById('buy-name').value,
        email: document.getElementById('buy-email').value,
        country: document.getElementById('buy-country').value,
        mineral: document.getElementById('buy-mineral').value,
        quantity: document.getElementById('buy-quantity').value,
        payment: document.getElementById('buy-payment').value,
        message: document.getElementById('buy-message').value,
        type: 'buy',
        date: new Date().toISOString()
    };
    
    // Save to localStorage (simulate sending to admin)
    const purchases = JSON.parse(localStorage.getItem('purchases')) || [];
    purchases.push(formData);
    localStorage.setItem('purchases', JSON.stringify(purchases));
    
    // Send email (simulate)
    sendEmailToAdmin(formData);
    
    // Show success message
    showSuccessMessage('Purchase request submitted successfully!');
    
    // Reset form
    e.target.reset();
    
    // Add notification
    addNotification('Purchase', `Purchase request for ${formData.mineral} submitted`);
}

function handleSellSubmission(e) {
    e.preventDefault();
    
    const formData = {
        name: document.getElementById('sell-name').value,
        email: document.getElementById('sell-email').value,
        country: document.getElementById('sell-country').value,
        mineral: document.getElementById('sell-mineral').value,
        quantity: document.getElementById('sell-quantity').value,
        payment: document.getElementById('sell-payment').value,
        message: document.getElementById('sell-message').value,
        images: [], // Will be populated by file upload
        type: 'sell',
        date: new Date().toISOString()
    };
    
    // Get uploaded images
    const imageFiles = document.getElementById('sell-images').files;
    for (let i = 0; i < imageFiles.length; i++) {
        const reader = new FileReader();
        reader.onload = function(e) {
            formData.images.push(e.target.result);
        };
        reader.readAsDataURL(imageFiles[i]);
    }
    
    // Save to localStorage (simulate sending to admin)
    const sales = JSON.parse(localStorage.getItem('sales')) || [];
    sales.push(formData);
    localStorage.setItem('sales', JSON.stringify(sales));
    
    // Send email (simulate)
    sendEmailToAdmin(formData);
    
    // Show success message
    showSuccessMessage('Sell request submitted successfully!');
    
    // Reset form
    e.target.reset();
    document.getElementById('image-preview').innerHTML = '';
    
    // Add notification
    addNotification('Sale', `Sale request for ${formData.mineral} submitted`);
}

// File Upload Management
function setupFileUpload() {
    const fileInput = document.getElementById('sell-images');
    if (fileInput) {
        fileInput.addEventListener('change', handleFileUpload);
    }
}

function handleFileUpload(e) {
    const files = e.target.files;
    const preview = document.getElementById('image-preview');
    
    preview.innerHTML = '';
    
    for (let i = 0; i < files.length; i++) {
        const file = files[i];
        const reader = new FileReader();
        
        reader.onload = function(e) {
            const img = document.createElement('img');
            img.src = e.target.result;
            img.className = 'preview-image';
            preview.appendChild(img);
        };
        
        reader.readAsDataURL(file);
    }
}

// Email Simulation
function sendEmailToAdmin(data) {
    // Simulate sending email to shiminyiblaise650@mail.com
    console.log('Email sent to admin:', data);
    
    // In a real application, this would make an API call to send the email
    // For now, we'll just log it and show a success message
}

// Success Message
function showSuccessMessage(message) {
    const successDiv = document.createElement('div');
    successDiv.className = 'success-message';
    successDiv.innerHTML = `
        <div class="success-content">
            <i class="fas fa-check-circle"></i>
            <p>${message}</p>
        </div>
    `;
    
    // Add styles
    successDiv.style.cssText = `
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
        border: 2px solid var(--primary-color);
    `;
    
    document.body.appendChild(successDiv);
    
    // Remove after 3 seconds
    setTimeout(() => {
        successDiv.remove();
    }, 3000);
}

// Notifications Management
function addNotification(type, message) {
    const notification = {
        id: Date.now(),
        type: type,
        message: message,
        date: new Date().toISOString(),
        read: false
    };
    
    notifications.unshift(notification);
    localStorage.setItem('notifications', JSON.stringify(notifications));
    
    // Update notification badge (if exists)
    updateNotificationBadge();
}

function loadNotifications() {
    const container = document.getElementById('notifications-container');
    if (!container) return;
    
    if (notifications.length === 0) {
        container.innerHTML = `
            <div class="no-notifications">
                <i class="fas fa-bell-slash"></i>
                <h3>No notifications yet</h3>
                <p>You'll see your activity notifications here</p>
            </div>
        `;
        return;
    }
    
    container.innerHTML = notifications.map(notification => `
        <div class="notification-item ${notification.read ? 'read' : 'unread'}">
            <div class="notification-header">
                <span class="notification-title">${notification.type}</span>
                <span class="notification-time">${formatDate(notification.date)}</span>
            </div>
            <div class="notification-message">${notification.message}</div>
        </div>
    `).join('');
    
    // Mark all as read when viewing
    notifications.forEach(n => n.read = true);
    localStorage.setItem('notifications', JSON.stringify(notifications));
    updateNotificationBadge();
}

function updateNotificationBadge() {
    const unreadCount = notifications.filter(n => !n.read).length;
    const badge = document.querySelector('.notification-badge');
    
    if (badge) {
        if (unreadCount > 0) {
            badge.textContent = unreadCount;
            badge.style.display = 'block';
        } else {
            badge.style.display = 'none';
        }
    }
}

// Utility Functions
function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString() + ' ' + date.toLocaleTimeString();
}

function showLoading() {
    document.getElementById('loading').style.display = 'flex';
}

function hideLoading() {
    document.getElementById('loading').style.display = 'none';
}

// Modal Management
function showModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.style.display = 'block';
        document.body.style.overflow = 'hidden';
    }
}

function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }
}

function showLoginModal() {
    showModal('login-modal');
}

// Contact and Job Forms
function showContactForm() {
    const modal = createContactModal();
    document.body.appendChild(modal);
    modal.style.display = 'block';
}

function showJobForm() {
    const modal = createJobModal();
    document.body.appendChild(modal);
    modal.style.display = 'block';
}

function createContactModal() {
    const modal = document.createElement('div');
    modal.className = 'modal';
    modal.innerHTML = `
        <div class="modal-content">
            <span class="close" onclick="this.closest('.modal').remove()">&times;</span>
            <div class="contact-form-container">
                <h3>Contact Admin</h3>
                <form id="contact-admin-form">
                    <div class="form-group">
                        <label>Your Name</label>
                        <input type="text" id="contact-name" required>
                    </div>
                    <div class="form-group">
                        <label>Email</label>
                        <input type="email" id="contact-email" required>
                    </div>
                    <div class="form-group">
                        <label>Subject</label>
                        <input type="text" id="contact-subject" required>
                    </div>
                    <div class="form-group">
                        <label>Message</label>
                        <textarea id="contact-message" rows="5" required></textarea>
                    </div>
                    <button type="submit" class="btn btn-primary">Send Message</button>
                </form>
            </div>
        </div>
    `;
    
    // Add form listener
    const form = modal.querySelector('#contact-admin-form');
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const contactData = {
            name: document.getElementById('contact-name').value,
            email: document.getElementById('contact-email').value,
            subject: document.getElementById('contact-subject').value,
            message: document.getElementById('contact-message').value,
            date: new Date().toISOString()
        };
        
        // Save message
        const messages = JSON.parse(localStorage.getItem('admin-messages')) || [];
        messages.push(contactData);
        localStorage.setItem('admin-messages', JSON.stringify(messages));
        
        // Send email (simulate)
        sendEmailToAdmin(contactData);
        
        showSuccessMessage('Message sent successfully!');
        modal.remove();
        
        addNotification('Message', 'Message sent to admin');
    });
    
    return modal;
}

function createJobModal() {
    const modal = document.createElement('div');
    modal.className = 'modal';
    modal.innerHTML = `
        <div class="modal-content">
            <span class="close" onclick="this.closest('.modal').remove()">&times;</span>
            <div class="job-form-container">
                <h3>Job Application</h3>
                <form id="job-application-form">
                    <div class="form-group">
                        <label>Full Name</label>
                        <input type="text" id="job-name" required>
                    </div>
                    <div class="form-group">
                        <label>Email</label>
                        <input type="email" id="job-email" required>
                    </div>
                    <div class="form-group">
                        <label>Phone Number</label>
                        <input type="tel" id="job-phone" required>
                    </div>
                    <div class="form-group">
                        <label>Position Applied For</label>
                        <select id="job-position" required>
                            <option value="">Select Position</option>
                            <option value="trader">Mineral Trader</option>
                            <option value="analyst">Market Analyst</option>
                            <option value="coordinator">Operations Coordinator</option>
                            <option value="manager">Account Manager</option>
                        </select>
                    </div>
                    <div class="form-group">
                        <label>Upload CV</label>
                        <input type="file" id="job-cv" accept=".pdf,.doc,.docx" required>
                    </div>
                    <div class="form-group">
                        <label>Cover Letter</label>
                        <textarea id="job-cover-letter" rows="5" required></textarea>
                    </div>
                    <button type="submit" class="btn btn-primary">Submit Application</button>
                </form>
            </div>
        </div>
    `;
    
    // Add form listener
    const form = modal.querySelector('#job-application-form');
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const jobData = {
            name: document.getElementById('job-name').value,
            email: document.getElementById('job-email').value,
            phone: document.getElementById('job-phone').value,
            position: document.getElementById('job-position').value,
            coverLetter: document.getElementById('job-cover-letter').value,
            date: new Date().toISOString()
        };
        
        // Save application
        const applications = JSON.parse(localStorage.getItem('job-applications')) || [];
        applications.push(jobData);
        localStorage.setItem('job-applications', JSON.stringify(applications));
        
        // Send email (simulate)
        sendEmailToAdmin(jobData);
        
        showSuccessMessage('Job application submitted successfully!');
        modal.remove();
        
        addNotification('Job Application', `Applied for ${jobData.position} position`);
    });
    
    return modal;
}

// Join Forms
function showJoinForm(type) {
    const modal = createJoinModal(type);
    document.body.appendChild(modal);
    modal.style.display = 'block';
}

function createJoinModal(type) {
    const modal = document.createElement('div');
    modal.className = 'modal';
    
    let formFields = '';
    let title = '';
    
    switch(type) {
        case 'investor':
            title = 'Become an Investor';
            formFields = `
                <div class="form-group">
                    <label>Full Name</label>
                    <input type="text" id="join-name" required>
                </div>
                <div class="form-group">
                    <label>Country</label>
                    <select id="join-country" required></select>
                </div>
                <div class="form-group">
                    <label>ID Card Number</label>
                    <input type="text" id="join-id" required>
                </div>
                <div class="form-group">
                    <label>Profession/Occupation</label>
                    <input type="text" id="join-profession" required>
                </div>
                <div class="form-group">
                    <label>Phone Number</label>
                    <input type="tel" id="join-phone" required>
                </div>
                <div class="form-group">
                    <label>Investment Message</label>
                    <textarea id="join-message" rows="4" placeholder="Why, how, and when do you wish to invest?" required></textarea>
                </div>
            `;
            break;
        case 'partner':
            title = 'Become a Partner';
            formFields = `
                <div class="form-group">
                    <label>Full Name</label>
                    <input type="text" id="join-name" required>
                </div>
                <div class="form-group">
                    <label>Company Name</label>
                    <input type="text" id="join-company" required>
                </div>
                <div class="form-group">
                    <label>Country</label>
                    <select id="join-country" required></select>
                </div>
                <div class="form-group">
                    <label>Business Type</label>
                    <input type="text" id="join-business" required>
                </div>
                <div class="form-group">
                    <label>Phone Number</label>
                    <input type="tel" id="join-phone" required>
                </div>
                <div class="form-group">
                    <label>Partnership Proposal</label>
                    <textarea id="join-message" rows="4" placeholder="Describe your partnership proposal" required></textarea>
                </div>
            `;
            break;
        case 'sponsor':
            title = 'Become a Sponsor';
            formFields = `
                <div class="form-group">
                    <label>Name</label>
                    <input type="text" id="join-name" required>
                </div>
                <div class="form-group">
                    <label>Email</label>
                    <input type="email" id="join-email" required>
                </div>
                <div class="form-group">
                    <label>Occupation</label>
                    <input type="text" id="join-occupation" required>
                </div>
                <div class="form-group">
                    <label>Country</label>
                    <select id="join-country" required></select>
                </div>
                <div class="form-group">
                    <label>Sponsorship Message</label>
                    <textarea id="join-message" rows="4" placeholder="Tell us about your sponsorship intentions" required></textarea>
                </div>
                <div class="form-group">
                    <label>Preferred Payment Method</label>
                    <select id="join-payment" required>
                        <option value="">Select Payment Method</option>
                        <option value="bank-transfer">Bank Transfer</option>
                        <option value="paypal">PayPal</option>
                        <option value="crypto">Cryptocurrency</option>
                        <option value="mobile-money">Mobile Money</option>
                    </select>
                </div>
            `;
            break;
    }
    
    modal.innerHTML = `
        <div class="modal-content">
            <span class="close" onclick="this.closest('.modal').remove()">&times;</span>
            <div class="join-form-container">
                <h3>${title}</h3>
                <form id="join-form">
                    ${formFields}
                    <button type="submit" class="btn btn-primary">Submit Request</button>
                </form>
            </div>
        </div>
    `;
    
    // Load countries in the select
    const countrySelect = modal.querySelector('#join-country');
    if (countrySelect) {
        countrySelect.innerHTML = '<option value="">Select Country</option>';
        countries.forEach(country => {
            const option = document.createElement('option');
            option.value = country.code;
            option.textContent = country.name;
            countrySelect.appendChild(option);
        });
    }
    
    // Add form listener
    const form = modal.querySelector('#join-form');
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const joinData = {
            type: type,
            name: document.getElementById('join-name').value,
            country: document.getElementById('join-country').value,
            message: document.getElementById('join-message').value,
            date: new Date().toISOString()
        };
        
        // Add type-specific fields
        if (type === 'investor') {
            joinData.id = document.getElementById('join-id').value;
            joinData.profession = document.getElementById('join-profession').value;
            joinData.phone = document.getElementById('join-phone').value;
        } else if (type === 'partner') {
            joinData.company = document.getElementById('join-company').value;
            joinData.business = document.getElementById('join-business').value;
            joinData.phone = document.getElementById('join-phone').value;
        } else if (type === 'sponsor') {
            joinData.email = document.getElementById('join-email').value;
            joinData.occupation = document.getElementById('join-occupation').value;
            joinData.payment = document.getElementById('join-payment').value;
        }
        
        // Save request
        const requests = JSON.parse(localStorage.getItem('join-requests')) || [];
        requests.push(joinData);
        localStorage.setItem('join-requests', JSON.stringify(requests));
        
        // Send email (simulate)
        sendEmailToAdmin(joinData);
        
        showSuccessMessage(`${title} request submitted successfully!`);
        modal.remove();
        
        addNotification('Join Request', `${title} request submitted`);
    });
    
    return modal;
}

// Profile Management
function loadUserProfile() {
    if (currentUser) {
        updateUserInterface();
    } else {
        // Show login prompt
        showLoginModal();
    }
}

function editProfile() {
    const modal = createEditProfileModal();
    document.body.appendChild(modal);
    modal.style.display = 'block';
}

function createEditProfileModal() {
    const modal = document.createElement('div');
    modal.className = 'modal';
    modal.innerHTML = `
        <div class="modal-content">
            <span class="close" onclick="this.closest('.modal').remove()">&times;</span>
            <div class="edit-profile-container">
                <h3>Edit Profile</h3>
                <form id="edit-profile-form">
                    <div class="form-group">
                        <label>Full Name</label>
                        <input type="text" id="edit-name" value="${currentUser?.fullName || ''}" required>
                    </div>
                    <div class="form-group">
                        <label>Email</label>
                        <input type="email" id="edit-email" value="${currentUser?.email || ''}" required>
                    </div>
                    <div class="form-group">
                        <label>Country</label>
                        <select id="edit-country" required></select>
                    </div>
                    <div class="form-group">
                        <label>Phone Number</label>
                        <input type="tel" id="edit-phone" value="${currentUser?.phone || ''}" required>
                    </div>
                    <button type="submit" class="btn btn-primary">Update Profile</button>
                </form>
            </div>
        </div>
    `;
    
    // Load countries
    const countrySelect = modal.querySelector('#edit-country');
    countrySelect.innerHTML = '<option value="">Select Country</option>';
    countries.forEach(country => {
        const option = document.createElement('option');
        option.value = country.code;
        option.textContent = country.name;
        if (currentUser && currentUser.country === country.code) {
            option.selected = true;
        }
        countrySelect.appendChild(option);
    });
    
    // Add form listener
    const form = modal.querySelector('#edit-profile-form');
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        if (currentUser) {
            currentUser.fullName = document.getElementById('edit-name').value;
            currentUser.email = document.getElementById('edit-email').value;
            currentUser.country = document.getElementById('edit-country').value;
            currentUser.phone = document.getElementById('edit-phone').value;
            
            saveUserData();
            updateUserInterface();
            
            showSuccessMessage('Profile updated successfully!');
            modal.remove();
            
            addNotification('Profile', 'Profile updated successfully');
        }
    });
    
    return modal;
}

function changeProfileImage() {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = 'image/*';
    
    input.onchange = function(e) {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = function(e) {
                const profileImage = document.getElementById('profile-image');
                if (profileImage) {
                    profileImage.src = e.target.result;
                }
                
                // Save to user data
                if (currentUser) {
                    currentUser.profileImage = e.target.result;
                    saveUserData();
                }
                
                addNotification('Profile', 'Profile image updated');
            };
            reader.readAsDataURL(file);
        }
    };
    
    input.click();
}

// Initialize on page load
window.addEventListener('load', function() {
    // Additional initialization if needed
    console.log('YoGolda application loaded successfully');
});