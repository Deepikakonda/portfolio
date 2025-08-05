// Mobile menu toggle
document.getElementById('mobileMenuBtn').addEventListener('click', function() {
    const navMenu = document.getElementById('navMenu');
    const icon = this.querySelector('i');
    navMenu.classList.toggle('active');
    icon.classList.toggle('fa-bars');
    icon.classList.toggle('fa-times');
});

// Typing animation
const texts = [
    'Full-Stack Developer',
    'Cloud Migration Specialist',
    'React.js Expert',
    'DevOps Engineer',
    'Problem Solver',
    'AWS Certified'
];

let textIndex = 0;
let charIndex = 0;
let isDeleting = false;
const typingElement = document.getElementById('typingText');

function typeWriter() {
    // Check if the typing element exists before proceeding
    if (!typingElement) return;

    const currentText = texts[textIndex];
    
    if (isDeleting) {
        typingElement.textContent = currentText.substring(0, charIndex - 1);
        charIndex--;
    } else {
        typingElement.textContent = currentText.substring(0, charIndex + 1);
        charIndex++;
    }
    
    let typeSpeed = isDeleting ? 50 : 100;
    
    if (!isDeleting && charIndex === currentText.length) {
        typeSpeed = 2000;
        isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        textIndex = (textIndex + 1) % texts.length;
        typeSpeed = 500;
    }
    
    setTimeout(typeWriter, typeSpeed);
}

// Start the typing animation only when the document is loaded
document.addEventListener('DOMContentLoaded', typeWriter);


// Create particles
function createParticles() {
    const particlesContainer = document.getElementById('particles');
    // Check if the container exists
    if (!particlesContainer) return;
    
    const particleCount = 50;
    
    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.top = Math.random() * 100 + '%';
        particle.style.animationDelay = Math.random() * 6 + 's';
        particle.style.animationDuration = (3 + Math.random() * 4) + 's';
        particlesContainer.appendChild(particle);
    }
}

// Create particles only when the document is loaded
document.addEventListener('DOMContentLoaded', createParticles);


// Smooth scrolling
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
            
            // Close mobile menu if open
            const navMenu = document.getElementById('navMenu');
            const mobileBtn = document.getElementById('mobileMenuBtn');
            if (navMenu.classList.contains('active')) {
                navMenu.classList.remove('active');
                mobileBtn.querySelector('i').classList.add('fa-bars');
                mobileBtn.querySelector('i').classList.remove('fa-times');
            }
        }
    });
});

// Active navigation link on scroll
const navLinks = document.querySelectorAll('.nav-link');
const sections = document.querySelectorAll('section');

function updateActiveLink() {
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        if (window.scrollY >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
}

// Scroll progress and navbar background change
window.addEventListener('scroll', function() {
    const scrollProgress = document.getElementById('scrollProgress');
    if (scrollProgress) {
        const scrolled = (window.scrollY / (document.documentElement.scrollHeight - window.innerHeight)) * 100;
        scrollProgress.style.width = scrolled + '%';
    }
    
    const navbar = document.querySelector('.navbar');
    if (navbar) {
        if (window.scrollY > 50) {
            navbar.style.background = 'rgba(10, 10, 10, 0.98)';
        } else {
            navbar.style.background = 'rgba(10, 10, 10, 0.95)';
        }
    }

    updateActiveLink();
});

// Resume download functionality
function downloadResume() {
    // *** THIS IS THE ONLY LINE THAT WAS CHANGED ***
    // The path now points to your 'assets' folder.
    const pdfUrl = 'assets/DeepikaKonda_Resume.pdf';

    // Create a temporary anchor element
    const link = document.createElement('a');
    link.href = pdfUrl;

    // Set the download attribute to the desired file name
    link.setAttribute('download', 'DeepikaKonda_Resume.pdf');

    // Append the link to the body (required for some browsers)
    document.body.appendChild(link);

    // Programmatically click the link to trigger the download
    link.click();

    // Remove the link from the document
    document.body.removeChild(link);
}

// Attach event listeners to the download buttons
const downloadResumeBtn = document.getElementById('downloadResumeBtn');
const resumeBtn = document.getElementById('resumeBtn');

if (downloadResumeBtn) {
    downloadResumeBtn.addEventListener('click', downloadResume);
}
if (resumeBtn) {
    resumeBtn.addEventListener('click', downloadResume);
}
// --- CONTACT FORM FUNCTIONALITY ---

// Initialize EmailJS with your Public Key
(function() {
    emailjs.init({
      publicKey: "tES0dNxVowbh1M3mn", // Replace with your Public Key
    });
})();

const contactForm = document.getElementById('contactForm');

if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault(); // Prevents the default form submission (page reload)

        const serviceID = 'service_cwtq6it'; // Replace with your Service ID
        const templateID = 'template_5jcxigo'; // Replace with your Template ID

        // Change button text to show sending status
        const submitButton = this.querySelector('button[type="submit"]');
        submitButton.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
        submitButton.disabled = true;

        // Send the form data using EmailJS
        emailjs.sendForm(serviceID, templateID, this)
            .then(() => {
                // On success
                alert('Message sent successfully!');
                submitButton.innerHTML = '<i class="fas fa-paper-plane"></i> Send Message';
                submitButton.disabled = false;
                this.reset(); // Clears the form fields
            }, (err) => {
                // On error
                alert('Failed to send message. Please try again later. Error: ' + JSON.stringify(err));
                submitButton.innerHTML = '<i class="fas fa-paper-plane"></i> Send Message';
                submitButton.disabled = false;
            });
    });
}