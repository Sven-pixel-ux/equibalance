// Load navbar and footer from navbar.html into all pages
function loadNavbarAndFooter() {
    fetch('navbar.html')
        .then(response => response.text())
        .then(data => {
            const parser = new DOMParser();
            const doc = parser.parseFromString(data, 'text/html');
            
            // Extract header and place in navbar container
            const header = doc.querySelector('header');
            const navbarContainer = document.getElementById('navbar-container');
            if (navbarContainer && header) {
                navbarContainer.innerHTML = header.outerHTML;
                setActiveNavLink();
            }
            
            // Extract footer and place in footer container
            const footer = doc.querySelector('footer');
            const footerContainer = document.getElementById('footer-container');
            if (footerContainer && footer) {
                footerContainer.innerHTML = footer.outerHTML;
            }
        })
        .catch(error => console.error('Error loading navbar and footer:', error));
}

// Set active navigation link based on current page
function setActiveNavLink() {
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const navLinks = document.querySelectorAll('nav a');
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === currentPage) {
            link.classList.add('active');
        }
    });
}

// Smooth scrolling for navigation links
function setupSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// Handle form submission
function setupFormHandlers() {
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            // Form will submit to FormSubmit.co
            // No need to prevent default - let it submit
        });
    }

    const bookBtns = document.querySelectorAll('.book-btn');
    bookBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            alert('Thank you for your interest! Please call us at (555) 123-4567 to book your lesson.');
        });
    });
}

// Initialize page on load
window.addEventListener('load', () => {
    loadNavbarAndFooter();
    setupSmoothScroll();
    setupFormHandlers();
    console.log('Elite Horse Riding website loaded successfully!');
});
