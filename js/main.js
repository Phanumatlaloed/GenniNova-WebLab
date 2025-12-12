document.addEventListener('DOMContentLoaded', () => {
    // Mobile Menu Toggle
    const mobileBtn = document.querySelector('.mobile-menu-btn');
    const navLinks = document.querySelector('.nav-links');

    if (mobileBtn) {
        mobileBtn.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            // Toggle icon between bars and times
            const icon = mobileBtn.querySelector('i');
            if (navLinks.classList.contains('active')) {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-times');
            } else {
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        });
    }

    // Header Scroll Effect
    const header = document.querySelector('header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.style.background = 'rgba(10, 10, 18, 0.95)';
            header.style.boxShadow = '0 5px 20px rgba(0,0,0,0.5)';
        } else {
            header.style.background = 'rgba(10, 10, 18, 0.8)';
            header.style.boxShadow = 'none';
        }
    });

    // Smooth Scroll for Anchor Links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });

    // Scroll Animation Observer
    const revealElements = document.querySelectorAll('.reveal, .service-card, .project-card, .team-card');

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                // Optional: Stop observing once revealed
                // observer.unobserve(entry.target);
            }
        });
    }, {
        root: null,
        threshold: 0.1, // Trigger when 10% visible
        rootMargin: "0px"
    });

    revealElements.forEach(el => {
        el.classList.add('reveal'); // Ensure class exists
        revealObserver.observe(el);
    });
});

// Quote Form Interactions
document.addEventListener('DOMContentLoaded', () => {
    // Service Selection
    const serviceOptions = document.querySelectorAll('.service-option');
    const serviceInput = document.getElementById('serviceInput');

    if (serviceOptions.length > 0) {
        serviceOptions.forEach(option => {
            option.addEventListener('click', () => {
                serviceOptions.forEach(opt => opt.classList.remove('active'));
                option.classList.add('active');
                if (serviceInput) serviceInput.value = option.getAttribute('data-value');
            });
        });
    }

    // Chip Selection (Budget & Timeline)
    const chipGroups = document.querySelectorAll('.chip-group');
    chipGroups.forEach(group => {
        const chips = group.querySelectorAll('.chip-option');
        // Find input: it is the previous sibling element (input type hidden)
        const input = group.previousElementSibling;

        chips.forEach(chip => {
            chip.addEventListener('click', () => {
                chips.forEach(c => c.classList.remove('active'));
                chip.classList.add('active');
                if (input && input.tagName === 'INPUT') {
                    input.value = chip.getAttribute('data-value');
                }
            });
        });
    });
});
