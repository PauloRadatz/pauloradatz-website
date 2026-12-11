// Design System 3.0 — Poli-USP Edition runtime helpers
// Handles scroll reveals, initial hero text reveal, and flashlight-card pointer glow.
document.addEventListener('DOMContentLoaded', () => {
    // 1. Initial header & hero animations
    setTimeout(() => {
        const header = document.getElementById('main-header');
        if (header) {
            header.classList.remove('bg-[#EEF0F8]');
            header.classList.add('loaded');
        }
    }, 100);

    setTimeout(() => {
        const heroTitle = document.getElementById('hero-title');
        if (heroTitle) heroTitle.classList.add('reveal-active');
    }, 300);

    // 2. Intersection Observer for scroll reveals
    const revealTargets = document.querySelectorAll('.reveal, .text-reveal-wrapper, .flashlight-card');
    if ('IntersectionObserver' in window) {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('active', 'reveal-active');
                    }
                });
            },
            { root: null, rootMargin: '0px', threshold: 0.1 }
        );
        revealTargets.forEach((el) => observer.observe(el));
    } else {
        revealTargets.forEach((el) => el.classList.add('active', 'reveal-active'));
    }

    // 3. Flashlight card radial glow tracking
    document.querySelectorAll('.flashlight-card').forEach((card) => {
        card.addEventListener('mousemove', (event) => {
            const rect = card.getBoundingClientRect();
            card.style.setProperty('--mouse-x', `${event.clientX - rect.left}px`);
            card.style.setProperty('--mouse-y', `${event.clientY - rect.top}px`);
        });
    });
});
