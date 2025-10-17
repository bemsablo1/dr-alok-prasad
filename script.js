// Set current year in footer
document.getElementById('year').textContent = new Date().getFullYear();

// Contact Form Email
function sendMessage() {
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const phone = document.getElementById('phone').value;
    const message = document.getElementById('message').value;

    const subject = encodeURIComponent(`Appointment Request from ${name}`);
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\nPhone: ${phone}\nMessage: ${message}`);

    window.location.href = `mailto:yourclinic@example.com?subject=${subject}&body=${body}`;

    alert('Your message has been opened in your email client. Please send to complete the booking.');
}

// Hamburger Menu Toggle
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('nav-links');

hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    hamburger.classList.toggle('open');
});
