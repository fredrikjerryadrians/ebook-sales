// Toggle FAQ
function toggleFaq(element) {
    const question = element;
    const answer = question.nextElementSibling;
    
    // Close other FAQs
    document.querySelectorAll('.faq-question').forEach(q => {
        if (q !== question) {
            q.classList.remove('active');
            q.nextElementSibling.classList.remove('show');
        }
    });
    
    // Toggle current FAQ
    question.classList.toggle('active');
    answer.classList.toggle('show');
}

// Process Payment
function processPayment() {
    // Simulated payment process
    alert('Terima kasih! Berikut data pembayaran Anda:\n\nJumlah: Rp 1,00\nMetode: QRIS\n\nSilakan scan QRIS code yang akan ditampilkan selanjutnya.');
    
    // Simulate QRIS modal
    showQRISModal();
}

function showQRISModal() {
    // Create modal
    const modal = document.createElement('div');
    modal.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0,0,0,0.7);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 1000;
    `;
    
    const content = document.createElement('div');
    content.style.cssText = `
        background: white;
        padding: 2rem;
        border-radius: 10px;
        text-align: center;
        max-width: 400px;
        box-shadow: 0 20px 60px rgba(0,0,0,0.3);
    `;
    
    content.innerHTML = `
        <h2 style="color: #6366f1; margin-bottom: 1rem;">Scan QRIS untuk Membayar</h2>
        <div style="background: #f8fafc; padding: 2rem; border-radius: 10px; margin-bottom: 1rem;">
            <div style="font-size: 3rem;">📱</div>
            <p style="color: #64748b; margin-top: 1rem;">Placeholder QRIS Code</p>
            <p style="color: #64748b; font-size: 0.9rem;">Dalam produksi, QRIS code akan ditampilkan di sini</p>
        </div>
        <p style="color: #1e293b; margin-bottom: 1.5rem;"><strong>Total Pembayaran: Rp 1,00</strong></p>
        <button onclick="completePayment()" style="
            background: linear-gradient(135deg, #6366f1 0%, #ec4899 100%);
            color: white;
            border: none;
            padding: 0.8rem 2rem;
            border-radius: 50px;
            cursor: pointer;
            font-weight: bold;
            font-size: 1rem;
            margin-right: 0.5rem;
        ">Pembayaran Berhasil</button>
        <button onclick="closeModal(this.closest('div').parentElement)" style="
            background: #e2e8f0;
            color: #1e293b;
            border: none;
            padding: 0.8rem 2rem;
            border-radius: 50px;
            cursor: pointer;
            font-weight: bold;
            font-size: 1rem;
        ">Tutup</button>
    `;
    
    modal.appendChild(content);
    document.body.appendChild(modal);
}

function closeModal(modal) {
    if (modal && modal.parentElement) {
        modal.parentElement.removeChild(modal);
    }
}

function completePayment() {
    alert('🎉 Pembayaran Berhasil!\n\nTerima kasih telah membeli semua ebook kami. Link download sudah dikirim ke email Anda.\n\nHubungi customer service kami jika ada pertanyaan.');
    
    // Close modal
    const modal = document.querySelector('div[style*="position: fixed"]');
    if (modal) {
        modal.parentElement.removeChild(modal);
    }
}

// Smooth scroll untuk navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href !== '#checkout') {
            e.preventDefault();
            const element = document.querySelector(href);
            if (element) {
                element.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        }
    });
});

// Animation on scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

document.querySelectorAll('.produk-card, .keunggulan-item, .testimoni-card, .tim-card').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    observer.observe(el);
});