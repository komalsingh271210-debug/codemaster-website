// Mobile menu toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Smooth scrolling
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        }
    });
});

// Contact form alert
const contactForm = document.getElementById('contact-form');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        alert('Thank you for your message! We will get back to you soon.');
        contactForm.reset();
    });
}

// WhatsApp button
function addWhatsAppButton() {
    const phoneNumber = "14155238886"; // Replace with your Twilio sandbox number
    const message = "join wire-price";
    
    const whatsappLink = document.createElement('a');
    whatsappLink.href = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
    whatsappLink.target = "_blank";
    whatsappLink.className = "whatsapp-btn";
    whatsappLink.innerHTML = '<i class="fab fa-whatsapp"></i>';
    whatsappLink.setAttribute('aria-label', 'Chat on WhatsApp');
    
    document.body.appendChild(whatsappLink);
}

window.addEventListener('load', addWhatsAppButton);

// Enroll button simulation
document.querySelectorAll('.enroll-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
        e.preventDefault();
        const course = btn.getAttribute('data-course');
        alert(`You've selected ${course}. Our assistant will help you with enrollment.`);
    });
});