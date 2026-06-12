// ============ PARTICLES ============
(function createParticles() {
    const container = document.getElementById('particlesBg');
    const colors = ['#38bdf8', '#818cf8', '#f472b6', '#10b981', '#f59e0b', '#ffffff'];
    for (let i = 0; i < 35; i++) {
        const particle = document.createElement('div');
        particle.classList.add('particle');
        const size = Math.random() * 4 + 2;
        particle.style.width = size + 'px';
        particle.style.height = size + 'px';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.background = colors[Math.floor(Math.random() * colors.length)];
        particle.style.animationDuration = Math.random() * 18 + 10 + 's';
        particle.style.animationDelay = Math.random() * 15 + 's';
        particle.style.opacity = Math.random() * 0.5 + 0.1;
        container.appendChild(particle);
    }
})();

// ============ NAV SCROLL ============
const topnav = document.getElementById('topnav');
const backToTop = document.getElementById('backToTop');
window.addEventListener('scroll', () => {
    const scrolled = window.scrollY > 60;
    topnav.classList.toggle('scrolled', scrolled);
    backToTop.classList.toggle('visible', window.scrollY > 500);
});

// ============ MOBILE NAV ============
const hamburger = document.getElementById('hamburger');
const mobileNav = document.getElementById('mobileNav');

hamburger.addEventListener('click', () => {
    const isOpen = mobileNav.classList.contains('open');
    if (isOpen) {
        closeMobileNav();
    } else {
        mobileNav.classList.add('open');
        hamburger.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
});

function closeMobileNav() {
    mobileNav.classList.remove('open');
    hamburger.classList.remove('active');
    document.body.style.overflow = '';
}

// Close mobile nav on link click (delegated)
mobileNav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', closeMobileNav);
});

// ============ SMOOTH SCROLL ============
function scrollToSection(id) {
    closeMobileNav();
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
}

// ============ PHASE TOGGLE ============
function togglePhase(btn) {
    const card = btn.closest('.phase-card');
    const isOpen = card.classList.contains('open');
    // Close all phases (optional: accordion style, remove this block for multi-open)
    document.querySelectorAll('.phase-card.open').forEach(c => c.classList.remove('open'));
    if (!isOpen) {
        card.classList.add('open');
        btn.setAttribute('aria-expanded', 'true');
    } else {
        btn.setAttribute('aria-expanded', 'false');
    }
}

// ============ MODULE TOGGLE ============
function toggleModule(btn) {
    const module = btn.closest('.module');
    module.classList.toggle('open');
}

// ============ SEARCH FILTER ============
function filterTopics() {
    const query = document.getElementById('searchInput').value.toLowerCase().trim();
    const allPhases = document.querySelectorAll('.phase-card');
    const allModules = document.querySelectorAll('.module');
    const allItems = document.querySelectorAll('.module-content li');

    // Reset all
    allPhases.forEach(p => p.classList.remove('highlight'));
    allModules.forEach(m => m.style.display = '');
    allItems.forEach(item => {
        item.style.display = '';
        item.style.background = '';
        item.style.borderColor = '';
    });

    if (!query) return;

    let anyMatch = false;

    allItems.forEach(item => {
        const text = item.textContent.toLowerCase();
        if (text.includes(query)) {
            item.style.display = '';
            item.style.background = 'rgba(56,189,248,0.08)';
            item.style.borderColor = 'rgba(56,189,248,0.3)';
            anyMatch = true;
            // Open parent module & phase
            const mod = item.closest('.module');
            const phase = item.closest('.phase-card');
            if (mod) mod.classList.add('open');
            if (phase) {
                phase.classList.add('open');
                phase.classList.add('highlight');
            }
        } else {
            item.style.display = 'none';
        }
    });

    // Hide empty modules
    allModules.forEach(mod => {
        const visibleItems = mod.querySelectorAll('.module-content li[style*="display:"]');
        const allHidden = Array.from(mod.querySelectorAll('.module-content li')).every(
            li => li.style.display === 'none'
        );
        if (allHidden && query) {
            mod.style.display = 'none';
        }
    });

    // Scroll to first match
    if (anyMatch) {
        const firstMatch = document.querySelector('.module-content li[style*="rgba(56,189,248,0.08)"]');
        if (firstMatch) {
            setTimeout(() => {
                firstMatch.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }, 300);
        }
    }
}

// ============ KEYBOARD: ENTER ON SEARCH ============
document.getElementById('searchInput').addEventListener('keydown', function (e) {
    if (e.key === 'Enter') filterTopics();
});

// ============ INIT: Open first phase by default ============
document.addEventListener('DOMContentLoaded', () => {
    const firstPhase = document.querySelector('.phase-card');
    if (firstPhase && window.innerWidth > 768) {
        // Optionally open first phase on desktop for immediate content visibility
        // firstPhase.classList.add('open');
    }
});

// ============ CLOSE MOBILE NAV ON OUTSIDE CLICK ============
document.addEventListener('click', (e) => {
    if (mobileNav.classList.contains('open') &&
        !mobileNav.contains(e.target) &&
        !hamburger.contains(e.target)) {
        closeMobileNav();
    }
});

// ============ RESIZE HANDLER ============
window.addEventListener('resize', () => {
    if (window.innerWidth > 768 && mobileNav.classList.contains('open')) {
        closeMobileNav();
    }
});

console.log('%c🚀 Data Science Premium Roadmap Ready %c| %cAll official links active',
    'color:#38bdf8;font-size:16px;font-weight:bold;',
    '',
    'color:#10b981;');
console.log('%c💡 Tip: Use the search bar to quickly find any topic!', 'color:#f59e0b;');