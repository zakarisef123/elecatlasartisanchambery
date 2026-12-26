document.addEventListener('DOMContentLoaded', function() {

    // Mobile nav
    const navToggle = document.getElementById('navToggle');
    const navClose = document.getElementById('navClose');
    const mobileNav = document.getElementById('mobileNav');
    const navOverlay = document.getElementById('navOverlay');

    function openNav() {
        mobileNav.classList.add('open');
        navToggle.setAttribute('aria-expanded', 'true');
        navClose.focus();
        navOverlay.classList.add('open');
    }
    function closeNav() {
        mobileNav.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
        navOverlay.classList.remove('open');
    }
    if (navToggle) navToggle.addEventListener('click', openNav);
    if (navClose) navClose.addEventListener('click', closeNav);
    if (navOverlay) navOverlay.addEventListener('click', closeNav);
    document.addEventListener('keydown', e => {
        if (e.key === 'Escape' && mobileNav.classList.contains('open')) { closeNav(); navToggle.focus(); }
    });
    mobileNav.querySelectorAll('a').forEach(a => a.addEventListener('click', closeNav));

    // FAQ accordion
    document.querySelectorAll('.faq-question').forEach(btn => {
        btn.addEventListener('click', () => {
            const item = btn.closest('.faq-item');
            const wasActive = item.classList.contains('active');
            document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('active'));
            if (!wasActive) item.classList.add('active');
            document.querySelectorAll('.faq-question').forEach(q => q.setAttribute('aria-expanded', q.closest('.faq-item').classList.contains('active')));
        });
    });

    // Barre d'appel : cachée tant que le bouton d'accueil est à l'écran
    const callBar = document.querySelector('.mobile-call-bar');
    const heroCall = document.querySelector('.hero .btn-primary');
    if (callBar && heroCall && 'IntersectionObserver' in window) {
        new IntersectionObserver(e => callBar.classList.toggle('en-attente', e[0].isIntersecting)).observe(heroCall);
    }

    // Back to top
    const backToTop = document.getElementById('backToTop');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 500) backToTop.classList.add('visible');
        else backToTop.classList.remove('visible');
    });
    backToTop.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
});
