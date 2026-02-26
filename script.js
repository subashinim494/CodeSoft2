// ===== Mobile Menu Toggle =====
const showMenu = (toggleId, navId) => {
    const toggle = document.getElementById(toggleId);
    const nav = document.getElementById(navId);

    if (toggle && nav) {
        toggle.addEventListener('click', () => {
            nav.classList.toggle('show');
        });
    }
};

showMenu('nav_toggle', 'nav_menu');

// ===== Active & Remove Active Menu on Click =====
const navLink = document.querySelectorAll('.nav_link');

function linkAction() {
    // Remove active class from all links
    navLink.forEach(n => n.classList.remove('active'));
    
    // Add active class to current link
    this.classList.add('active');
    
    // Close mobile menu after clicking
    const navMenu = document.getElementById('nav_menu');
    navMenu.classList.remove('show');
}

navLink.forEach(n => n.addEventListener('click', linkAction));

// ===== Dark/Light Theme Toggle =====
const themeToggle = document.getElementById('theme_toggle');
const body = document.body;
const themeIcon = themeToggle.querySelector('i');

// Load saved theme from localStorage
if (localStorage.getItem('theme') === 'dark') {
    body.classList.add('dark-theme');
    themeIcon.classList.replace('bx-moon', 'bx-sun');
}

// Toggle theme on click
themeToggle.addEventListener('click', () => {
    body.classList.toggle('dark-theme');

    if (body.classList.contains('dark-theme')) {
        themeIcon.classList.replace('bx-moon', 'bx-sun');
        localStorage.setItem('theme', 'dark');
    } else {
        themeIcon.classList.replace('bx-sun', 'bx-moon');
        localStorage.setItem('theme', 'light');
    }
});

// ===== Smooth Scroll for Anchor Links (Optional enhancement) =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            targetElement.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ===== Active Menu on Scroll (Highlight current section) =====
window.addEventListener('scroll', () => {
    const sections = document.querySelectorAll('section[id]');
    const scrollY = window.pageYOffset;

    sections.forEach(section => {
        const sectionHeight = section.offsetHeight;
        const sectionTop = section.offsetTop - 100;
        const sectionId = section.getAttribute('id');
        const navLink = document.querySelector(`.nav_link[href="#${sectionId}"]`);

        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
            if (navLink) {
                document.querySelectorAll('.nav_link').forEach(link => link.classList.remove('active'));
                navLink.classList.add('active');
            }
        }
    });
});

// ===== Form Submission Handling (Prevent default for demo) =====
const contactForm = document.querySelector('.contact_form');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        alert('Thank you for your message! (Demo form - no actual submission)');
        contactForm.reset();
    });
}

// ===== Certificate Download Tracking (Optional) =====
const downloadBtns = document.querySelectorAll('.certificate_download');
downloadBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        console.log('Certificate download initiated:', btn.href);
        // You can add analytics tracking here if needed
    });
});

// ===== Resume Download Tracking =====
const resumeBtn = document.querySelector('.resume_btn');
if (resumeBtn) {
    resumeBtn.addEventListener('click', () => {
        console.log('Resume download initiated');
    });
}

// ===== Initialize AOS with custom settings =====
// Note: AOS is initialized in HTML with script tag, but we can override here if needed
document.addEventListener('DOMContentLoaded', () => {
    if (typeof AOS !== 'undefined') {
        AOS.init({
            duration: 1000,
            easing: 'ease',
            once: false,
            offset: 120
        });
    }
});