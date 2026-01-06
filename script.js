// Login functionality
document.addEventListener('DOMContentLoaded', function() {
    // Check if user is already logged in
    if (localStorage.getItem('isLoggedIn') === 'true') {
        // Only redirect if we're on login page
        if (window.location.pathname.includes('login') || 
            window.location.pathname.includes('index') ||
            window.location.pathname.endsWith('/')) {
            window.location.href = 'home.html';
        }
    }
    
    // Login form submission
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const username = document.getElementById('username').value;
            const password = document.getElementById('password').value;
            
            // Simple authentication (in a real app, this would be server-side)
            if (username === 'demo' && password === 'demo123') {
                localStorage.setItem('isLoggedIn', 'true');
                window.location.href = 'home.html';
            } else {
                alert('Invalid username or password. Use demo/demo123');
            }
        });
    }
    
    // Logout functionality
    const logoutBtn = document.getElementById('logoutBtn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', function(e) {
            e.preventDefault();
            localStorage.removeItem('isLoggedIn');
            window.location.href = 'index.html';
        });
    }
    
    // Check authentication for protected pages
    if (localStorage.getItem('isLoggedIn') !== 'true') {
        // Only redirect if we're NOT on login page
        if (!window.location.pathname.includes('login') && 
            !window.location.pathname.includes('index') &&
            !window.location.pathname.endsWith('/')) {
            window.location.href = 'index.html';
        }
    }
    
    // Mobile menu toggle
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    
    if (hamburger && navMenu) {
        hamburger.addEventListener('click', function() {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
        });
    }
    
    // Carousel functionality
    const carousel = document.querySelector('.carousel');
    if (carousel) {
        let currentSlide = 0;
        const slides = document.querySelectorAll('.carousel-item');
        const indicators = document.querySelectorAll('.indicator');
        const totalSlides = slides.length;
        
        // Next slide
        document.querySelector('.carousel-control.next').addEventListener('click', function() {
            goToSlide(currentSlide + 1);
        });
        
        // Previous slide
        document.querySelector('.carousel-control.prev').addEventListener('click', function() {
            goToSlide(currentSlide - 1);
        });
        
        // Indicator clicks
        indicators.forEach(indicator => {
            indicator.addEventListener('click', function() {
                const slideIndex = parseInt(this.getAttribute('data-slide'));
                goToSlide(slideIndex);
            });
        });
        
        // Auto slide
        setInterval(() => {
            goToSlide(currentSlide + 1);
        }, 5000);
        
        function goToSlide(n) {
            // Remove active class from current slide and indicator
            slides[currentSlide].classList.remove('active');
            indicators[currentSlide].classList.remove('active');
            
            // Calculate new slide index
            currentSlide = (n + totalSlides) % totalSlides;
            
            // Add active class to new slide and indicator
            slides[currentSlide].classList.add('active');
            indicators[currentSlide].classList.add('active');
        }
    }
    
    // History tab functionality
    const tabButtons = document.querySelectorAll('.tab-button');
    const tabPanes = document.querySelectorAll('.tab-pane');
    
    if (tabButtons.length > 0) {
        tabButtons.forEach(button => {
            button.addEventListener('click', function() {
                const tabId = this.getAttribute('data-tab');
                
                // Remove active class from all buttons and panes
                tabButtons.forEach(btn => btn.classList.remove('active'));
                tabPanes.forEach(pane => pane.classList.remove('active'));
                
                // Add active class to current button and pane
                this.classList.add('active');
                document.getElementById(tabId).classList.add('active');
            });
        });
    }
    
    // Budget form functionality
    const budgetForm = document.getElementById('budgetForm');
    if (budgetForm) {
        budgetForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const destination = document.getElementById('destination').value;
            const duration = document.getElementById('tripDuration').value;
            const budget = document.getElementById('totalBudget').value;
            const travelers = document.getElementById('travelers').value;
            
            // Update summary
            document.getElementById('summaryDestination').textContent = 
                document.getElementById('destination').options[document.getElementById('destination').selectedIndex].text;
            document.getElementById('summaryDuration').textContent = `${duration} days`;
            document.getElementById('summaryTravelers').textContent = travelers;
            document.getElementById('summaryTotal').textContent = `$${budget}`;
            
            // Show success message
            alert('Budget calculated successfully! Check the summary section.');
        });
    }
    
    // Contact form functionality
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form values
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const subject = document.getElementById('subject').value;
            const message = document.getElementById('message').value;
            
            // Simple validation
            if (!name || !email || !subject || !message) {
                alert('Please fill in all fields');
                return;
            }
            
            // In a real application, you would send this data to a server
            alert(`Thank you, ${name}! Your message has been sent. We'll get back to you soon.`);
            contactForm.reset();
        });
    }
    
    // Map functionality
    const destinationMinis = document.querySelectorAll('.destination-mini');
    if (destinationMinis.length > 0) {
        destinationMinis.forEach(mini => {
            mini.addEventListener('click', function() {
                const location = this.getAttribute('data-location');
                alert(`You selected ${location}. In a full implementation, this would center the map on ${location}.`);
            });
        });
    }
    
    // Search functionality for map page
    const searchBtn = document.getElementById('searchBtn');
    if (searchBtn) {
        searchBtn.addEventListener('click', function() {
            const searchTerm = document.getElementById('mapSearch').value;
            if (searchTerm) {
                alert(`Searching for: ${searchTerm}. In a full implementation, this would filter destinations on the map.`);
            }
        });
    }
});

