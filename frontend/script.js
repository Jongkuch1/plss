// School Website JavaScript
const schoolWebsite = {
    // Smooth scrolling
    init() {
        this.setupGalleryFilter();
        this.setupContactForm();
        this.setupSmoothScrolling();
    },

    // Gallery filtering
    setupGalleryFilter() {
        const filterBtns = document.querySelectorAll('.filter-btn');
        const galleryItems = document.querySelectorAll('.gallery-item');

        filterBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                const filter = btn.dataset.filter;
                
                // Update active button
                filterBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                
                // Filter gallery items
                galleryItems.forEach(item => {
                    if (filter === 'all' || item.dataset.category === filter) {
                        item.style.display = 'block';
                    } else {
                        item.style.display = 'none';
                    }
                });
            });
        });
    },

    // Contact form handling
    setupContactForm() {
        const form = document.getElementById('contactForm');
        if (form) {
            form.addEventListener('submit', (e) => {
                e.preventDefault();
                alert('Thank you for your message! We will get back to you soon.');
                form.reset();
            });
        }
    },

    // Smooth scrolling for navigation
    setupSmoothScrolling() {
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
        
        // Mobile menu toggle
        const mobileToggle = document.querySelector('.mobile-menu-toggle');
        const navMenu = document.querySelector('.nav-menu');
        
        if (mobileToggle && navMenu) {
            mobileToggle.addEventListener('click', () => {
                navMenu.classList.toggle('active');
            });
        }
    },

    // Application modal
    showApplicationModal() {
        alert('Application form will be available soon. Please contact us directly for enrollment inquiries.');
    },

    // Payment modal
    showPaymentModal() {
        alert('Online payment system will be available soon. Please visit the school office for fee payments.');
    },

    // Learn More modal
    showLearnMoreModal() {
        document.getElementById('learnMoreModal').style.display = 'block';
    },

    closeLearnMoreModal() {
        document.getElementById('learnMoreModal').style.display = 'none';
    }
};

// Close modal when clicking outside
window.onclick = function(event) {
    const modal = document.getElementById('learnMoreModal');
    if (event.target === modal) {
        schoolWebsite.closeLearnMoreModal();
    }
}

// Toggle founder text
function toggleFounderText() {
    const moreText = document.getElementById('founderMore');
    const btn = document.querySelector('.read-more-btn');
    
    if (moreText.style.display === 'none' || moreText.style.display === '') {
        moreText.style.display = 'block';
        btn.textContent = 'Read Less';
    } else {
        moreText.style.display = 'none';
        btn.textContent = 'Read More';
    }
}

// Function to change hero background image
function changeHeroBackground(imagePath) {
    const heroBackground = document.querySelector('.hero-background');
    if (heroBackground) {
        heroBackground.style.backgroundImage = `url('${imagePath}')`;
    }
}

// Example usage: changeHeroBackground('your-school-image.jpg')

// Show programs section
function showPrograms() {
    const programsSection = document.getElementById('programs');
    programsSection.style.display = 'block';
    programsSection.scrollIntoView({ behavior: 'smooth' });
}

// Scroll to section function
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        section.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    }
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    schoolWebsite.init();
});