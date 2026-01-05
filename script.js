/* ============================================
   LOAN WEBSITE JAVASCRIPT
   CA Sunil Patel & Associates
   Complete Form to WhatsApp Integration
   ============================================ */

// ============================================
// MOBILE MENU TOGGLE
// ============================================
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

if (hamburger) {
    hamburger.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        hamburger.classList.toggle('active');
    });

    // Close menu when clicking on links
    document.querySelectorAll('.nav-menu a').forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            hamburger.classList.remove('active');
        });
    });

    // Close menu when clicking outside
    document.addEventListener('click', (e) => {
        if (!hamburger.contains(e.target) && !navMenu.contains(e.target)) {
            navMenu.classList.remove('active');
            hamburger.classList.remove('active');
        }
    });
}

// ============================================
// SMOOTH SCROLL FOR NAVIGATION
// ============================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        
        if (target) {
            const headerOffset = 80;
            const elementPosition = target.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// ============================================
// EMI CALCULATOR
// ============================================
const loanAmountInput = document.getElementById('loanAmount');
const interestRateInput = document.getElementById('interestRate');
const loanTenureInput = document.getElementById('loanTenure');

const loanAmountValue = document.getElementById('loanAmountValue');
const interestRateValue = document.getElementById('interestRateValue');
const loanTenureValue = document.getElementById('loanTenureValue');

const emiResult = document.getElementById('emiResult');
const principalAmount = document.getElementById('principalAmount');
const totalInterest = document.getElementById('totalInterest');
const totalAmount = document.getElementById('totalAmount');

// Format number with Indian comma system
function formatIndianNumber(num) {
    const n = num.toString();
    const lastThree = n.substring(n.length - 3);
    const otherNumbers = n.substring(0, n.length - 3);
    if (otherNumbers !== '') {
        return otherNumbers.replace(/\B(?=(\d{2})+(?!\d))/g, ",") + "," + lastThree;
    }
    return lastThree;
}

// Calculate EMI Function
function calculateEMI() {
    const principal = parseFloat(loanAmountInput.value);
    const rate = parseFloat(interestRateInput.value) / 12 / 100; // Monthly interest rate
    const tenure = parseFloat(loanTenureInput.value) * 12; // Convert years to months

    // EMI Formula: P × r × (1 + r)^n / ((1 + r)^n - 1)
    const emi = (principal * rate * Math.pow(1 + rate, tenure)) / (Math.pow(1 + rate, tenure) - 1);
    const totalPayment = emi * tenure;
    const totalInterestPayable = totalPayment - principal;

    // Update display values
    loanAmountValue.textContent = formatIndianNumber(principal);
    interestRateValue.textContent = interestRateInput.value;
    loanTenureValue.textContent = loanTenureInput.value;

    // Update results
    emiResult.textContent = formatIndianNumber(Math.round(emi));
    principalAmount.textContent = formatIndianNumber(Math.round(principal));
    totalInterest.textContent = formatIndianNumber(Math.round(totalInterestPayable));
    totalAmount.textContent = formatIndianNumber(Math.round(totalPayment));
}

// Add event listeners to calculator inputs
if (loanAmountInput && interestRateInput && loanTenureInput) {
    loanAmountInput.addEventListener('input', calculateEMI);
    interestRateInput.addEventListener('input', calculateEMI);
    loanTenureInput.addEventListener('input', calculateEMI);

    // Initial calculation on page load
    calculateEMI();
}

// ============================================
// LOAN APPLICATION FORM - WHATSAPP INTEGRATION
// ============================================
const loanForm = document.getElementById('loanForm');

if (loanForm) {
    loanForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get all form values
        const fullName = loanForm.querySelector('input[type="text"]').value.trim();
        const phone = loanForm.querySelector('input[type="tel"]').value.trim();
        const email = loanForm.querySelector('input[type="email"]').value.trim();
        const loanType = loanForm.querySelector('select').value;
        const loanAmount = loanForm.querySelectorAll('input[type="text"]')[1].value.trim();
        const employment = loanForm.querySelectorAll('select')[1].value;
        const message = loanForm.querySelector('textarea').value.trim();
        
        // Validate required fields
        if (!fullName || !phone || !email || !loanType || !loanAmount || !employment) {
            alert('⚠️ Please fill all required fields!');
            return;
        }
        
        // Email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            alert('⚠️ Please enter a valid email address!');
            return;
        }
        
        // Phone validation (at least 10 digits)
        const phoneDigits = phone.replace(/\D/g, '');
        if (phoneDigits.length < 10) {
            alert('⚠️ Please enter a valid phone number!');
            return;
        }
        
        // Format loan type names
        const loanTypeText = {
            'personal': 'Personal Loan',
            'business': 'Business Loan',
            'home': 'Home Loan',
            'education': 'Education Loan',
            'vehicle': 'Vehicle Loan',
            'gold': 'Gold Loan'
        };
        
        // Format employment type names
        const employmentText = {
            'salaried': 'Salaried',
            'self-employed': 'Self-Employed',
            'business': 'Business Owner'
        };
        
        // Create professional WhatsApp message
        let whatsappMessage = `*🏦 NEW LOAN APPLICATION*\n\n`;
        whatsappMessage += `*📋 Application Details:*\n`;
        whatsappMessage += `━━━━━━━━━━━━━━━━\n\n`;
        whatsappMessage += `*👤 Name:* ${fullName}\n`;
        whatsappMessage += `*📱 Phone:* ${phone}\n`;
        whatsappMessage += `*📧 Email:* ${email}\n\n`;
        whatsappMessage += `*💰 Loan Type:* ${loanTypeText[loanType] || loanType}\n`;
        whatsappMessage += `*💵 Loan Amount:* ₹${loanAmount}\n`;
        whatsappMessage += `*💼 Employment:* ${employmentText[employment] || employment}\n\n`;
        
        // Add additional message if provided
        if (message) {
            whatsappMessage += `*📝 Additional Information:*\n${message}\n\n`;
        }
        
        whatsappMessage += `━━━━━━━━━━━━━━━━\n`;
        whatsappMessage += `_⏰ Please contact this customer within 2 hours._\n`;
        whatsappMessage += `_📅 Applied on: ${new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })}_`;
        
        // Encode message for URL
        const encodedMessage = encodeURIComponent(whatsappMessage);
        
        // WhatsApp number - Shubham Patel
        const whatsappNumber = '919893330505';
        
        // Create WhatsApp URL
        const whatsappURL = `https://wa.me/${whatsappNumber}?text=${encodedMessage}`;
        
        // Show success message
        alert('✅ Thank you for your application!\n\nRedirecting to WhatsApp to complete your submission...');
        
        // Open WhatsApp in new tab
        window.open(whatsappURL, '_blank');
        
        // Reset form after short delay
        setTimeout(() => {
            loanForm.reset();
        }, 1000);
    });
}

// ============================================
// HEADER SCROLL EFFECT
// ============================================
const header = document.getElementById('header');

window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        header.style.boxShadow = '0 4px 20px rgba(0, 82, 255, 0.15)';
    } else {
        header.style.boxShadow = '0 4px 20px rgba(0, 82, 255, 0.1)';
    }
});

// ============================================
// PHONE NUMBER AUTO-FORMAT
// ============================================
const phoneInput = loanForm?.querySelector('input[type="tel"]');

if (phoneInput) {
    phoneInput.addEventListener('input', function(e) {
        // Remove all non-numeric characters
        let value = e.target.value.replace(/\D/g, '');
        
        // Limit to 10 digits
        if (value.length > 10) {
            value = value.substring(0, 10);
        }
        
        e.target.value = value;
    });
}

// ============================================
// LOAN AMOUNT AUTO-FORMAT (INDIAN NUMBER SYSTEM)
// ============================================
const loanAmountFormInput = loanForm?.querySelectorAll('input[type="text"]')[1];

if (loanAmountFormInput) {
    loanAmountFormInput.addEventListener('blur', function(e) {
        let value = e.target.value.replace(/,/g, '');
        
        // Check if it's a valid number
        if (!isNaN(value) && value !== '') {
            e.target.value = formatIndianNumber(value);
        }
    });
    
    loanAmountFormInput.addEventListener('focus', function(e) {
        // Remove commas when focused for easier editing
        e.target.value = e.target.value.replace(/,/g, '');
    });
}

// ============================================
// PREVENT FORM RESUBMISSION ON PAGE RELOAD
// ============================================
if (window.history.replaceState) {
    window.history.replaceState(null, null, window.location.href);
}

// ============================================
// SCROLL TO TOP FUNCTIONALITY
// ============================================
let scrollTopBtn = document.createElement('button');
scrollTopBtn.innerHTML = '<i class="fas fa-arrow-up"></i>';
scrollTopBtn.className = 'scroll-to-top';
scrollTopBtn.setAttribute('aria-label', 'Scroll to top');
document.body.appendChild(scrollTopBtn);

// Add styles for scroll to top button
const scrollTopStyles = document.createElement('style');
scrollTopStyles.textContent = `
    .scroll-to-top {
        position: fixed;
        bottom: 100px;
        right: 30px;
        width: 50px;
        height: 50px;
        background: linear-gradient(135deg, #0052FF, #00A3FF);
        border: none;
        border-radius: 50%;
        color: white;
        font-size: 1.2rem;
        cursor: pointer;
        opacity: 0;
        visibility: hidden;
        transition: all 0.3s;
        box-shadow: 0 4px 15px rgba(0, 82, 255, 0.3);
        z-index: 998;
    }
    
    .scroll-to-top.show {
        opacity: 1;
        visibility: visible;
    }
    
    .scroll-to-top:hover {
        transform: translateY(-5px);
        box-shadow: 0 6px 20px rgba(0, 82, 255, 0.4);
    }
    
    @media (max-width: 768px) {
        .scroll-to-top {
            bottom: 100px;
            right: 20px;
            width: 45px;
            height: 45px;
        }
    }
`;
document.head.appendChild(scrollTopStyles);

// Show/hide scroll to top button
window.addEventListener('scroll', () => {
    if (window.pageYOffset > 300) {
        scrollTopBtn.classList.add('show');
    } else {
        scrollTopBtn.classList.remove('show');
    }
});

// Scroll to top on click
scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// ============================================
// CONSOLE MESSAGES
// ============================================
console.log('%c🏦 CA Sunil Patel & Associates', 'color: #0052FF; font-size: 20px; font-weight: bold;');
console.log('%c💰 Loan Services Website', 'color: #00A3FF; font-size: 16px; font-weight: bold;');
console.log('%c━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━', 'color: #6B7280;');
console.log('%c✅ Website loaded successfully!', 'color: #10B981; font-size: 14px;');
console.log('%c📱 WhatsApp Integration: Active (+91 98933 30505)', 'color: #25D366; font-size: 14px;');
console.log('%c🎨 Designed & Developed by The Unlock Sales', 'color: #0052FF; font-size: 12px;');
console.log('%c🌐 https://theunlocksales.github.io/theunlocksales/', 'color: #00A3FF; font-size: 12px;');
console.log('%c━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━', 'color: #6B7280;');

// ============================================
// PAGE LOAD COMPLETE
// ============================================
window.addEventListener('load', () => {
    console.log('✅ All resources loaded successfully!');
    document.body.classList.add('loaded');
});

// ============================================
// ERROR HANDLING
// ============================================
window.addEventListener('error', (e) => {
    console.error('❌ Error occurred:', e.message);
});

// ============================================
// END OF SCRIPT
// ============================================
