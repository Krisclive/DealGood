document.addEventListener('DOMContentLoaded', () => {
    // Fade-in animation using Intersection Observer
    const fadeElements = document.querySelectorAll('.fade-in');
    
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                // Add a small delay for staggered appearance
                setTimeout(() => {
                    entry.target.classList.add('visible');
                }, index * 100);
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    fadeElements.forEach(el => observer.observe(el));

    // Add interactive click effects to cards
    const cards = document.querySelectorAll('.card');
    cards.forEach(card => {
        card.addEventListener('click', () => {
            const title = card.querySelector('h3').textContent;
            console.log(`Navigating to ${title}...`);
            
            // Simple click effect
            card.style.transform = 'scale(0.98)';
            setTimeout(() => {
                card.style.transform = '';
            }, 100);
        });
    });

    // Subtle parallax effect on mouse move
    document.addEventListener('mousemove', (e) => {
        const x = e.clientX / window.innerWidth;
        const y = e.clientY / window.innerHeight;
        
        const moveX = (x - 0.5) * 20;
        const moveY = (y - 0.5) * 20;

        // Apply very subtle shift to background elements if needed
        // For now, let's keep it simple to maintain the clean white aesthetic
    });

    // Dynamic Contact Info Modal
    const showContactInfo = async () => {
        if (!window.DataStore) return;
        
        const config = await DataStore.getConfig();
        
        // Create modal if it doesn't exist
        let modal = document.getElementById('contact-modal');
        if (!modal) {
            modal = document.createElement('div');
            modal.id = 'contact-modal';
            modal.className = 'contact-modal-overlay';
            document.body.appendChild(modal);
        }
        
        modal.innerHTML = `
            <div class="contact-modal-card">
                <h2>Contact Details</h2>
                <div class="contact-info-group">
                    <div class="contact-info-label">Name</div>
                    <div class="contact-info-value">${config.name || 'Not set'}</div>
                </div>
                <div class="contact-info-group">
                    <div class="contact-info-label">Mail ID</div>
                    <div class="contact-info-value">${config.email || 'Not set'}</div>
                </div>
                ${config.phone ? `
                <div class="contact-info-group">
                    <div class="contact-info-label">Phone Number</div>
                    <div class="contact-info-value">${config.phone}</div>
                </div>
                ` : ''}
                ${config.whatsapp ? `
                <div class="contact-info-group">
                    <div class="contact-info-label">WhatsApp</div>
                    <div class="contact-info-value">${config.whatsapp}</div>
                </div>
                ` : ''}
                <button class="btn-close-modal" id="close-contact-modal">Close</button>
            </div>
        `;
        
        // Show modal
        setTimeout(() => modal.classList.add('active'), 10);
        
        // Close logic
        const closeModal = () => modal.classList.remove('active');
        document.getElementById('close-contact-modal').onclick = closeModal;
        modal.onclick = (e) => { if (e.target === modal) closeModal(); };
    };

    const contactBtn = document.getElementById('contact-btn');
    if (contactBtn) {
        contactBtn.addEventListener('click', (e) => {
            e.preventDefault();
            showContactInfo();
        });
    }
});
