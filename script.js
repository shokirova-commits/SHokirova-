// Navigation toggle for mobile
const navToggle = document.querySelector('.nav-toggle');
const navMenu = document.querySelector('.nav-menu');

navToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    navToggle.classList.toggle('active');
});

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-menu a').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        navToggle.classList.remove('active');
    });
});

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const offsetTop = target.offsetTop - 80;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// Scroll animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

// Add fade-in class to elements
document.addEventListener('DOMContentLoaded', () => {
    const animatedElements = document.querySelectorAll('.dynasty-card, .comparison-item, .decline-card, .summary-card, .analysis-item, .timeline-item');
    
    animatedElements.forEach(el => {
        el.classList.add('fade-in');
        observer.observe(el);
    });
});

// Navbar background on scroll
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 100) {
        navbar.style.background = 'linear-gradient(135deg, rgba(44, 62, 80, 0.95), rgba(52, 152, 219, 0.95))';
        navbar.style.backdropFilter = 'blur(10px)';
    } else {
        navbar.style.background = 'linear-gradient(135deg, #2c3e50, #3498db)';
        navbar.style.backdropFilter = 'none';
    }
});

// Interactive timeline
const timelineItems = document.querySelectorAll('.timeline-item');

timelineItems.forEach((item, index) => {
    item.style.animationDelay = `${index * 0.2}s`;
    item.classList.add('fade-in');
});

// Dynasty card hover effects
const dynastyCards = document.querySelectorAll('.dynasty-card');

dynastyCards.forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-15px) scale(1.02)';
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0) scale(1)';
    });
});

// Comparison table interactions
const tableRows = document.querySelectorAll('.differences-table tbody tr');

tableRows.forEach(row => {
    row.addEventListener('click', function() {
        // Remove highlight from all rows
        tableRows.forEach(r => r.classList.remove('highlighted'));
        // Add highlight to clicked row
        this.classList.add('highlighted');
    });
});

// Add CSS for table highlight
const style = document.createElement('style');
style.textContent = `
    .differences-table tbody tr.highlighted {
        background: linear-gradient(135deg, rgba(52, 152, 219, 0.1), rgba(155, 89, 182, 0.1));
        transform: scale(1.02);
        transition: all 0.3s ease;
    }
`;
document.head.appendChild(style);

// Key points animation
const keyPoints = document.querySelectorAll('.key-point');

keyPoints.forEach((point, index) => {
    point.style.animationDelay = `${index * 0.1}s`;
    point.addEventListener('mouseenter', function() {
        this.style.transform = 'scale(1.1) rotate(5deg)';
    });
    
    point.addEventListener('mouseleave', function() {
        this.style.transform = 'scale(1) rotate(0deg)';
    });
});

// Progress indicator for sections
const sections = document.querySelectorAll('section');
const navLinks = document.querySelectorAll('.nav-menu a');

window.addEventListener('scroll', () => {
    let current = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (scrollY >= (sectionTop - 200)) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').slice(1) === current) {
            link.classList.add('active');
        }
    });
});

// Add active state styling
const activeStyle = document.createElement('style');
activeStyle.textContent = `
    .nav-menu a.active {
        color: #ffd700 !important;
        border-bottom: 2px solid #ffd700;
    }
`;
document.head.appendChild(activeStyle);

// Counter animation for statistics (if any are added later)
function animateCounter(element, target, duration = 2000) {
    let start = 0;
    const increment = target / (duration / 16);
    
    const timer = setInterval(() => {
        start += increment;
        if (start >= target) {
            element.textContent = target;
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(start);
        }
    }, 16);
}

// Parallax effect for hero section
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const hero = document.querySelector('.hero');
    const heroContent = document.querySelector('.hero-content');
    
    if (hero && heroContent) {
        hero.style.transform = `translateY(${scrolled * 0.5}px)`;
        heroContent.style.transform = `translateY(${scrolled * 0.3}px)`;
        heroContent.style.opacity = 1 - scrolled / 600;
    }
});

// Interactive comparison cards
const comparisonCards = document.querySelectorAll('.decline-card, .summary-card');

comparisonCards.forEach(card => {
    card.addEventListener('click', function() {
        // Toggle expanded state
        this.classList.toggle('expanded');
        
        // Add expanded styling if not exists
        if (!document.querySelector('#expanded-style')) {
            const expandedStyle = document.createElement('style');
            expandedStyle.id = 'expanded-style';
            expandedStyle.textContent = `
                .decline-card.expanded, .summary-card.expanded {
                    transform: scale(1.05);
                    box-shadow: 0 15px 30px rgba(0, 0, 0, 0.2);
                    z-index: 10;
                }
            `;
            document.head.appendChild(expandedStyle);
        }
    });
});

// Print functionality
function printContent() {
    window.print();
}

// Add print button (optional)
const printButton = document.createElement('button');
printButton.innerHTML = '<i class="fas fa-print"></i> Chop etish';
printButton.className = 'print-button';
printButton.style.cssText = `
    position: fixed;
    bottom: 20px;
    right: 20px;
    background: linear-gradient(135deg, #2c3e50, #3498db);
    color: white;
    border: none;
    padding: 12px 20px;
    border-radius: 25px;
    cursor: pointer;
    font-weight: 500;
    box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
    transition: all 0.3s ease;
    z-index: 1000;
`;

printButton.addEventListener('click', printContent);
printButton.addEventListener('mouseenter', function() {
    this.style.transform = 'translateY(-3px)';
    this.style.boxShadow = '0 6px 20px rgba(0, 0, 0, 0.3)';
});

printButton.addEventListener('mouseleave', function() {
    this.style.transform = 'translateY(0)';
    this.style.boxShadow = '0 4px 15px rgba(0, 0, 0, 0.2)';
});

document.body.appendChild(printButton);

// Search functionality (for future enhancement)
function addSearchFunctionality() {
    const searchInput = document.createElement('input');
    searchInput.type = 'text';
    searchInput.placeholder = 'Qidiruv...';
    searchInput.className = 'search-input';
    searchInput.style.cssText = `
        position: fixed;
        top: 80px;
        right: 20px;
        padding: 10px 15px;
        border: 2px solid #3498db;
        border-radius: 20px;
        background: white;
        z-index: 999;
        display: none;
    `;
    
    document.body.appendChild(searchInput);
    
    searchInput.addEventListener('input', (e) => {
        const searchTerm = e.target.value.toLowerCase();
        const allText = document.querySelectorAll('p, h1, h2, h3, h4, li');
        
        allText.forEach(element => {
            const text = element.textContent.toLowerCase();
            if (text.includes(searchTerm)) {
                element.style.background = 'yellow';
                element.style.transition = 'background 0.3s ease';
            } else {
                element.style.background = 'transparent';
            }
        });
    });
    
    // Toggle search with Ctrl+F
    document.addEventListener('keydown', (e) => {
        if (e.ctrlKey && e.key === 'f') {
            e.preventDefault();
            searchInput.style.display = searchInput.style.display === 'none' ? 'block' : 'none';
            if (searchInput.style.display === 'block') {
                searchInput.focus();
            }
        }
    });
}

// Initialize search functionality
addSearchFunctionality();

// Theme toggle (dark/light mode)
function addThemeToggle() {
    const themeToggle = document.createElement('button');
    themeToggle.innerHTML = '<i class="fas fa-moon"></i>';
    themeToggle.className = 'theme-toggle';
    themeToggle.style.cssText = `
        position: fixed;
        bottom: 20px;
        left: 20px;
        background: linear-gradient(135deg, #f39c12, #e67e22);
        color: white;
        border: none;
        width: 50px;
        height: 50px;
        border-radius: 50%;
        cursor: pointer;
        font-size: 1.2rem;
        box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
        transition: all 0.3s ease;
        z-index: 1000;
    `;
    
    let isDark = false;
    
    themeToggle.addEventListener('click', () => {
        isDark = !isDark;
        
        if (isDark) {
            document.body.classList.add('dark-theme');
            themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
            themeToggle.style.background = 'linear-gradient(135deg, #2c3e50, #34495e)';
        } else {
            document.body.classList.remove('dark-theme');
            themeToggle.innerHTML = '<i class="fas fa-moon"></i>';
            themeToggle.style.background = 'linear-gradient(135deg, #f39c12, #e67e22)';
        }
    });
    
    themeToggle.addEventListener('mouseenter', function() {
        this.style.transform = 'scale(1.1) rotate(15deg)';
    });
    
    themeToggle.addEventListener('mouseleave', function() {
        this.style.transform = 'scale(1) rotate(0deg)';
    });
    
    document.body.appendChild(themeToggle);
    
    // Add dark theme styles
    const darkThemeStyles = document.createElement('style');
    darkThemeStyles.textContent = `
        body.dark-theme {
            background-color: #1a1a1a;
            color: #e0e0e0;
        }
        
        body.dark-theme .section {
            background-color: #2d2d2d;
        }
        
        body.dark-theme .section.alt-bg {
            background-color: #3d3d3d;
        }
        
        body.dark-theme .dynasty-card,
        body.dark-theme .decline-card,
        body.dark-theme .summary-card,
        body.dark-theme .analysis-item,
        body.dark-theme .timeline-content {
            background-color: #3d3d3d;
            color: #e0e0e0;
        }
        
        body.dark-theme .differences-table table {
            background-color: #3d3d3d;
            color: #e0e0e0;
        }
        
        body.dark-theme .differences-table tr:hover {
            background-color: #4d4d4d;
        }
        
        body.dark-theme .feature-list li {
            background-color: #3d3d3d;
        }
        
        @media print {
            .print-button,
            .theme-toggle,
            .search-input,
            .nav-toggle {
                display: none !important;
            }
        }
    `;
    document.head.appendChild(darkThemeStyles);
}

// Initialize theme toggle
addThemeToggle();

// Loading animation
window.addEventListener('load', () => {
    const loader = document.createElement('div');
    loader.className = 'loader';
    loader.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        display: flex;
        justify-content: center;
        align-items: center;
        z-index: 9999;
        transition: opacity 0.5s ease;
    `;
    
    const loaderContent = document.createElement('div');
    loaderContent.innerHTML = `
        <div style="text-align: center; color: white;">
            <div style="font-size: 3rem; margin-bottom: 1rem;">
                <i class="fas fa-crown fa-spin"></i>
            </div>
            <h2 style="font-size: 2rem; margin-bottom: 0.5rem;">Sulolalar Taqqoslanishi</h2>
            <p>Yuklanmoqda...</p>
        </div>
    `;
    
    loader.appendChild(loaderContent);
    document.body.appendChild(loader);
    
    setTimeout(() => {
        loader.style.opacity = '0';
        setTimeout(() => {
            loader.remove();
        }, 500);
    }, 1500);
});

// Add keyboard navigation
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        // Close any open modals or menus
        navMenu.classList.remove('active');
        navToggle.classList.remove('active');
        
        // Clear search
        const searchInput = document.querySelector('.search-input');
        if (searchInput) {
            searchInput.style.display = 'none';
            searchInput.value = '';
        }
        
        // Remove highlights
        document.querySelectorAll('.highlighted').forEach(el => {
            el.classList.remove('highlighted');
        });
    }
});

console.log('Sulolalar taqqoslanishi veb-sayti muvaffaqiyatli yuklandi!');
