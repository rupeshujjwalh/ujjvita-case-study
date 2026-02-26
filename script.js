document.addEventListener('DOMContentLoaded', () => {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-center-pill');
    const navLinks = document.querySelectorAll('.nav-links li a');

    hamburger.addEventListener('click', () => {
        // Toggle the hamburger animation
        hamburger.classList.toggle('active');
        
        // Toggle the visibility of the menu
        navMenu.classList.toggle('active');
    });

    // Close menu when a link is clicked
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });
});

// --- PROTOTYPE SIMULATION LOGIC ---

let currentStep = 0;
const totalSteps = 4; // Total number of screens
const screens = document.querySelectorAll('.app-screen');
const dots = document.querySelectorAll('.dot');
const phoneSimulator = document.getElementById('phoneSimulator');

// Function to change screen
function goToScreen(index) {
    // Reset all screens
    screens.forEach(screen => {
        screen.classList.remove('active');
        screen.classList.remove('exit');
    });
    
    // Reset dots
    dots.forEach(dot => dot.classList.remove('active'));

    // Handle "Exit" animation for previous screen (optional polish)
    if (screens[currentStep]) {
        screens[currentStep].classList.add('exit');
    }

    // Set new current step
    currentStep = index;

    // Activate new screen and dot
    screens[currentStep].classList.add('active');
    dots[currentStep].classList.add('active');
}

// Add Click Event to the Phone
if(phoneSimulator) {
    phoneSimulator.addEventListener('click', () => {
        // Calculate next step
        let nextStep = currentStep + 1;
        
        // Loop back to start if at the end
        if (nextStep >= totalSteps) {
            nextStep = 0;
        }
        
        goToScreen(nextStep);
    });
}

/* --- FORM VALIDATION --- */

const form = document.getElementById('contactForm');
const inputs = document.querySelectorAll('.glass-form input, .glass-form textarea');

if(form) {
    form.addEventListener('submit', (e) => {
        e.preventDefault(); // Stop actual submission for demo
        
        let isValid = true;

        // Check validity of each input
        inputs.forEach(input => {
            const group = input.parentElement;
            
            // Simple validation logic
            if(!input.value.trim()) {
                group.classList.add('error');
                input.classList.add('invalid');
                input.classList.remove('valid');
                isValid = false;
            } else {
                // If it's the email field, check regex
                if(input.type === 'email' && !validateEmail(input.value)) {
                    group.classList.add('error');
                    input.classList.add('invalid');
                    isValid = false;
                } else {
                    group.classList.remove('error');
                    input.classList.remove('invalid');
                    input.classList.add('valid');
                }
            }
        });

        const statusMsg = document.getElementById('formStatus');
        
        if(isValid) {
            // Simulate Success
            statusMsg.style.color = '#27c93f';
            statusMsg.textContent = "Message sent successfully! We'll be in touch.";
            
            // Clear form
            form.reset();
            setTimeout(() => {
                inputs.forEach(i => i.classList.remove('valid'));
                statusMsg.textContent = "";
            }, 3000);
        } else {
            statusMsg.style.color = '#ff4d4d';
            statusMsg.textContent = "Please fix the errors above.";
        }
    });

    // Real-time validation removal on typing
    inputs.forEach(input => {
        input.addEventListener('input', () => {
            if(input.value.trim()) {
                input.parentElement.classList.remove('error');
                input.classList.remove('invalid');
            }
        });
    });
}

function validateEmail(email) {
    return String(email)
        .toLowerCase()
        .match(
            /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/
        );
}

// === MODERN INTERSECTION REVEAL ===

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("active");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

document.querySelectorAll(".case-block, .text-center-wrapper, .prototype-container")
  .forEach(el => {
    el.classList.add("reveal");
    observer.observe(el);
  });