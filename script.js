// Mobile Menu Toggle
const mobileMenuButton = document.getElementById('mobile-menu-button');
const mobileMenu = document.getElementById('mobile-menu');
const navLinks = document.querySelectorAll('.nav-link, .mobile-nav-link');

mobileMenuButton.addEventListener('click', () => {
    mobileMenu.classList.toggle('hidden');
});

// Close mobile menu when clicking a link
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        mobileMenu.classList.add('hidden');
        
        // Update active state
        navLinks.forEach(l => l.classList.remove('active'));
        link.classList.add('active');
    });
});

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 80,
                behavior: 'smooth'
            });
        }
    });
});

// Scroll to section function
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        window.scrollTo({
            top: section.offsetTop - 80,
            behavior: 'smooth'
        });
    }
}

// Form submission
const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form data
        const formData = new FormData(this);
        const name = formData.get('name') || 'Tidak ada nama';
        
        // Show success message (in a real app, this would be an API call)
        alert(`Terima kasih ${name}! Pesan Anda telah berhasil dikirim. Tim kami akan menghubungi Anda dalam 1x24 jam.`);
        
        // Reset form
        this.reset();
    });
}

// Modal functionality
const modal = document.getElementById('checkoutModal');
let currentStep = 1;

function showCheckoutModal() {
    modal.classList.remove('hidden');
    resetCheckoutSteps();
}

function closeModal() {
    modal.classList.add('hidden');
    resetCheckoutSteps();
}

function resetCheckoutSteps() {
    currentStep = 1;
    
    // Hide all steps
    document.querySelectorAll('.checkout-step').forEach(step => {
        step.classList.remove('active');
        step.style.display = 'none';
    });
    
    // Show first step
    const step1 = document.getElementById('step1');
    if (step1) {
        step1.classList.add('active');
        step1.style.display = 'block';
    }
}

function nextStep() {
    // Hide current step
    const currentStepElement = document.getElementById(`step${currentStep}`);
    if (currentStepElement) {
        currentStepElement.classList.remove('active');
        currentStepElement.style.display = 'none';
    }
    
    // Show next step
    currentStep++;
    const nextStepElement = document.getElementById(`step${currentStep}`);
    if (nextStepElement) {
        nextStepElement.classList.add('active');
        nextStepElement.style.display = 'block';
    }
}

function selectPayment(method) {
    // Remove selection from all payment methods
    document.querySelectorAll('.payment-method').forEach(el => {
        el.style.borderColor = '#e5e7eb';
        el.style.backgroundColor = 'white';
    });
    
    // Highlight selected payment method
    const selected = event.currentTarget;
    selected.style.borderColor = '#3b82f6';
    selected.style.backgroundColor = '#eff6ff';
    
    // Store selected payment method
    selectedPaymentMethod = method;
}

function processPayment() {
    // Get selected service
    const selectedService = document.querySelector('input[name="service"]:checked');
    const serviceName = selectedService ? selectedService.nextElementSibling.querySelector('strong').textContent : 'Layanan';
    
    // Simulate payment processing
    setTimeout(() => {
        nextStep(); // Go to success step
        
        // In a real app, you would send data to backend here
        console.log(`Processing payment for: ${serviceName}`);
    }, 500);
}

// Service modal functions
function showServiceModal(serviceType) {
    let title, description, features, price;
    
    switch(serviceType) {
        case 'website':
            title = 'Website Development';
            description = 'Kami membuat website responsif dan modern dengan teknologi terbaru. Website akan dioptimasi untuk SEO dan performa maksimal.';
            features = [
                'Desain custom sesuai kebutuhan',
                'Responsif di semua device',
                'Optimasi SEO',
                'Integrasi dengan media sosial',
                'Panel admin mudah digunakan'
            ];
            price = 'Mulai dari Rp 5.000.000';
            break;
            
        case 'email':
            title = 'Email Bisnis Profesional';
            description = 'Setup email dengan domain perusahaan Anda menggunakan infrastruktur Google Workspace.';
            features = [
                'Email @perusahaananda.com',
                'Kapasitas 30GB per akun',
                'Integrasi dengan Gmail',
                'Support 24/7',
                'Keamanan enterprise-grade'
            ];
            price = 'Rp 500.000/tahun per akun';
            break;
            
        case 'payment':
            title = 'Sistem Pembayaran';
            description = 'Integrasi payment gateway untuk menerima pembayaran online dengan aman.';
            features = [
                'Multi payment method',
                'Dashboard transaksi real-time',
                'Laporan keuangan otomatis',
                'Keamanan PCI DSS compliant',
                'Support settlement harian'
            ];
            price = 'Setup fee: Rp 2.500.000';
            break;
    }
    
    // Create modal HTML
    const modalHTML = `
        <div class="modal" id="serviceModal">
            <div class="modal-content">
                <div class="modal-header">
                    <h3>${title}</h3>
                    <button onclick="closeServiceModal()" class="modal-close">
                        <i class="fas fa-times"></i>
                    </button>
                </div>
                <div class="modal-body">
                    <div class="service-modal-content">
                        <p><strong>Deskripsi:</strong> ${description}</p>
                        <div class="service-modal-features">
                            <h4>Fitur Utama:</h4>
                            <ul>
                                ${features.map(feature => `<li>${feature}</li>`).join('')}
                            </ul>
                        </div>
                        <div class="service-modal-price">
                            <h4>Investasi:</h4>
                            <p>${price}</p>
                        </div>
                        <button onclick="closeServiceModal(); showCheckoutModal();" class="btn-service-order">
                            Pesan Layanan Ini
                        </button>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    // Add modal to body
    document.body.insertAdjacentHTML('beforeend', modalHTML);
    
    // Add styles for service modal
    const style = document.createElement('style');
    style.textContent = `
        .service-modal-content {
            line-height: 1.8;
        }
        
        .service-modal-content p {
            margin-bottom: 1.5rem;
            color: #4b5563;
        }
        
        .service-modal-features {
            margin: 1.5rem 0;
        }
        
        .service-modal-features h4 {
            font-size: 1.125rem;
            font-weight: 600;
            margin-bottom: 0.75rem;
            color: #1f2937;
        }
        
        .service-modal-features ul {
            list-style: none;
            padding-left: 0;
        }
        
        .service-modal-features li {
            display: flex;
            align-items: center;
            gap: 0.5rem;
            margin-bottom: 0.5rem;
            color: #4b5563;
        }
        
        .service-modal-features li:before {
            content: '✓';
            color: #10b981;
            font-weight: bold;
        }
        
        .service-modal-price {
            margin: 1.5rem 0;
            padding: 1rem;
            background-color: #f8fafc;
            border-radius: 8px;
        }
        
        .service-modal-price h4 {
            font-size: 1.125rem;
            font-weight: 600;
            margin-bottom: 0.5rem;
            color: #1f2937;
        }
        
        .service-modal-price p {
            color: #3b82f6;
            font-size: 1.25rem;
            font-weight: 600;
            margin: 0;
        }
        
        .btn-service-order {
            width: 100%;
            background-color: #3b82f6;
            color: white;
            padding: 1rem;
            border: none;
            border-radius: 8px;
            font-weight: 500;
            font-size: 1rem;
            cursor: pointer;
            transition: background-color 0.3s;
            margin-top: 1rem;
        }
        
        .btn-service-order:hover {
            background-color: #2563eb;
        }
    `;
    document.head.appendChild(style);
}

function closeServiceModal() {
    const serviceModal = document.getElementById('serviceModal');
    if (serviceModal) {
        serviceModal.remove();
    }
}

// Payment simulation functions
function simulatePayment(type) {
    switch(type) {
        case 'gateway':
            // Show payment gateway simulation
            alert('Simulasi Payment Gateway:\nAnda akan diarahkan ke halaman pembayaran Midtrans/Xendit. Untuk demo ini, bayar dengan kartu dummy: 4811 1111 1111 1114, CVV: 123, OTP: 112233');
            break;
            
        case 'whatsapp':
            // Show WhatsApp order simulation
            const message = encodeURIComponent('Halo TechSolusi, saya ingin bertanya tentang layanan Anda.');
            window.open(`https://wa.me/6281234567890?text=${message}`, '_blank');
            break;
            
        case 'bank':
            // Show bank transfer details
            alert('Transfer Bank:\nBank: BCA\nNo. Rekening: 123-456-7890\nAtas Nama: PT TechSolusi Indonesia\nSetelah transfer, konfirmasi ke CS kami dengan bukti transfer.');
            break;
    }
}

// Update active nav link on scroll
window.addEventListener('scroll', () => {
    const sections = document.querySelectorAll('section[id]');
    const scrollPosition = window.scrollY + 100;
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        const sectionId = section.getAttribute('id');
        
        if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
            // Update nav links
            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${sectionId}`) {
                    link.classList.add('active');
                }
            });
        }
    });
});

// Newsletter form submission
const newsletterForm = document.querySelector('.newsletter-form');
if (newsletterForm) {
    newsletterForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const emailInput = this.querySelector('input[type="email"]');
        const email = emailInput.value;
        
        if (email) {
            alert(`Terima kasih! Email ${email} telah berhasil didaftarkan untuk newsletter.`);
            emailInput.value = '';
        }
    });
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    console.log('TechSolusi Demo loaded successfully!');
    
    // Add scroll padding for fixed navbar
    document.documentElement.style.scrollPaddingTop = '80px';
});
