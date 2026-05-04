
const isMobileViewport = window.matchMedia('(max-width: 767px)').matches;
const isCoarsePointer = window.matchMedia('(hover: none) and (pointer: coarse)').matches;
const supportsFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const canUseRevealObserver = 'IntersectionObserver' in window && !isCoarsePointer;
// Scroll Reveal mejorado con animaciones
const reveals = document.querySelectorAll('.reveal, .animate-on-scroll');
const revealFallbackTargets = document.querySelectorAll(
    '.reveal, .reveal-from-left, .reveal-from-right, .reveal-scale, .project-mockup, .faq-item, .checklist-item, .contact-card, .section-header, .benefit, .benefit-card, .project-panel'
);
const debugScrollStartup = new URLSearchParams(window.location.search).has('debugScroll') || localStorage.getItem('debugScroll') === '1';
const debugStartTs = performance.now();
const enableWaapiReveal = true;
const enableScrollTimelineReveal = true;

if (enableScrollTimelineReveal && !prefersReducedMotion && !isCoarsePointer) {
    document.documentElement.classList.add('anim-scroll-enabled');
} else {
    document.documentElement.classList.remove('anim-scroll-enabled');
}

const debugLog = (...args) => {
    if (!debugScrollStartup) return;
    console.log('[SCROLL-DEBUG]', ...args);
};

const debugSnapshot = (label) => {
    if (!debugScrollStartup) return;
    const htmlStyle = getComputedStyle(document.documentElement);
    const bodyStyle = getComputedStyle(document.body);
    debugLog(label, {
        t: `${Math.round(performance.now() - debugStartTs)}ms`,
        readyState: document.readyState,
        scrollY: window.scrollY,
        innerH: window.innerHeight,
        docScrollH: document.documentElement.scrollHeight,
        bodyScrollH: document.body.scrollHeight,
        htmlOverflow: htmlStyle.overflow,
        htmlOverflowY: htmlStyle.overflowY,
        bodyOverflow: bodyStyle.overflow,
        bodyOverflowY: bodyStyle.overflowY,
        isCoarsePointer,
        menuOpenClass: document.body.classList.contains('menu-open')
    });
};

const observerOptions = {
    threshold: isMobileViewport ? 0.08 : 0.15,
    rootMargin: isMobileViewport ? '0px 0px -10% 0px' : '0px 0px -60px 0px'
};

const sectionCascadeSelector = '.reveal, .reveal-from-left, .reveal-from-right, .reveal-scale, .animate-on-scroll';
const sectionCascadeTargets = new Set();

if (canUseRevealObserver) {
    document.querySelectorAll('section[data-title]').forEach(section => {
        section.querySelectorAll(sectionCascadeSelector).forEach(el => sectionCascadeTargets.add(el));
    });
}

const enableRevealFallback = () => {
    const fallbackTargets = [
        ...revealFallbackTargets,
        ...document.querySelectorAll('.animate-on-scroll')
    ];

    fallbackTargets.forEach(el => el.classList.add('visible'));
};

let observer = null;
let sectionCascadeObserver = null;

if (canUseRevealObserver) {
    observer = new IntersectionObserver(
        entries => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');

                    // Animación de números si es stat-number
                    const statNumbers = entry.target.querySelectorAll('.stat-number');
                    statNumbers.forEach(el => {
                        animateCounter(el);
                    });

                    observer.unobserve(entry.target);
                }
            });
        },
        observerOptions
    );

    sectionCascadeObserver = new IntersectionObserver(
        entries => {
            entries.forEach(entry => {
                if (!entry.isIntersecting) return;

                const items = Array.from(entry.target.querySelectorAll(sectionCascadeSelector));
                items.forEach(item => {
                    item.classList.add('visible');
                });

                sectionCascadeObserver.unobserve(entry.target);
            });
        },
        {
            root: null,
            rootMargin: isMobileViewport ? '0px 0px -12% 0px' : '0px 0px -15% 0px',
            threshold: 0.12
        }
    );
} else {
    enableRevealFallback();
}

if (observer) {
    reveals.forEach(el => {
        if (sectionCascadeTargets.has(el)) return;
        observer.observe(el);
    });
}

if (sectionCascadeObserver) {
    document.querySelectorAll('section[data-title]').forEach(section => {
        sectionCascadeObserver.observe(section);
    });
}

if (observer) {
    // Observador para elementos de proyecto
    const projectMockups = document.querySelectorAll('.project-mockup');
    projectMockups.forEach(el => {
        if (!el.classList.contains('reveal')) {
            observer.observe(el);
        }
    });
}

// Observador para items FAQ
const faqItems = document.querySelectorAll('.faq-item');
if (observer) {
    faqItems.forEach(el => {
        if (!el.classList.contains('reveal')) {
            observer.observe(el);
        }
    });
}

if (observer) {
    // Observador para checklist items
    const checklistItems = document.querySelectorAll('.checklist-item');
    checklistItems.forEach(el => {
        if (!el.classList.contains('reveal')) {
            observer.observe(el);
        }
    });
}

if (observer) {
    // Observador para contact cards
    const contactCards = document.querySelectorAll('.contact-card');
    contactCards.forEach(el => {
        if (!el.classList.contains('reveal')) {
            observer.observe(el);
        }
    });
}

if (observer) {
    // Observador para section headers
    const sectionHeaders = document.querySelectorAll('.section-header');
    sectionHeaders.forEach(el => {
        if (!el.classList.contains('reveal')) {
            observer.observe(el);
        }
    });
}

if (observer) {
    // Observador para containers con animaciones especiales
    const animatedContainers = document.querySelectorAll('.reveal-from-left, .reveal-from-right, .reveal-scale');
    animatedContainers.forEach(el => {
        if (sectionCascadeTargets.has(el)) return;
        observer.observe(el);
    });
}

if (observer) {
    const benefits = document.querySelectorAll('.benefit, .benefit-card, .project-panel');
    benefits.forEach(el => {
        if (!el.classList.contains('reveal')) {
            observer.observe(el);
        }
    });
}

// Función para animar contadores
function animateCounter(element) {
    const target = parseInt(element.dataset.target);
    element.textContent = target;
}

// Declarar elementos del DOM primero
const sections = document.querySelectorAll('section[data-title]');
const indicator = document.getElementById('sectionIndicator');
const indicatorTitle = document.getElementById('sectionTitle');
const siteHeader = document.getElementById('siteHeader');
const menuToggle = document.getElementById('menuToggle');
const mobileNav = document.getElementById('mobileNav');
let lastScrollY = window.scrollY;
let ticking = false;
let lastKnownScrollY = window.scrollY;
let activeSectionTitle = '';
let hasActiveSection = false;

const canUseWaapiReveal = typeof Element !== 'undefined' && typeof Element.prototype.animate === 'function';

const setupWaapiChecklistReveal = () => {
    if (!enableWaapiReveal) return;
    if (!canUseWaapiReveal || prefersReducedMotion || isCoarsePointer) return;
    if (!('IntersectionObserver' in window)) return;

    const serviciosSection = document.getElementById('beneficios');
    if (!serviciosSection) return;

    const checklistItems = Array.from(serviciosSection.querySelectorAll('.checklist-item'));
    if (checklistItems.length === 0) return;

    const waapiObserver = new IntersectionObserver(
        entries => {
            entries.forEach(entry => {
                if (!entry.isIntersecting) return;

                const item = entry.target;
                const index = checklistItems.indexOf(item);
                const animation = item.animate(
                    [
                        { opacity: 0, transform: 'translateY(22px) scale(0.985)' },
                        { opacity: 1, transform: 'translateY(0) scale(1)' }
                    ],
                    {
                        duration: 520,
                        delay: Math.max(0, index) * 70,
                        easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
                        fill: 'both'
                    }
                );

                animation.addEventListener('finish', () => {
                    animation.cancel();
                }, { once: true });

                waapiObserver.unobserve(item);
            });
        },
        {
            root: null,
            rootMargin: isMobileViewport ? '0px 0px -8% 0px' : '0px 0px -12% 0px',
            threshold: 0.14
        }
    );

    checklistItems.forEach(item => waapiObserver.observe(item));
};

const getHeaderOffset = () => {
    if (siteHeader) {
        return siteHeader.offsetHeight + 12;
    }

    const cssHeaderHeight = getComputedStyle(document.documentElement).getPropertyValue('--header-height').trim();
    const parsedHeaderHeight = Number.parseInt(cssHeaderHeight, 10);
    return Number.isFinite(parsedHeaderHeight) ? parsedHeaderHeight + 12 : 96;
};

const shouldUseSmoothScroll = () => {
    if (prefersReducedMotion) return false;
    if (isCoarsePointer) return false;
    return true;
};

setupWaapiChecklistReveal();

const clearScrollLocks = () => {
    document.body.classList.remove('menu-open');
    document.documentElement.classList.remove('menu-open');

    if (isCoarsePointer) {
        document.documentElement.style.overflowY = 'auto';
        document.body.style.overflowY = 'auto';
        document.documentElement.style.touchAction = 'pan-y';
        document.body.style.touchAction = 'pan-y';
    }

    debugSnapshot('clearScrollLocks');
};

const scrollToElementWithOffset = (targetElement) => {
    const targetY = targetElement.getBoundingClientRect().top + window.pageYOffset - getHeaderOffset();
    window.scrollTo({
        top: Math.max(0, targetY),
        behavior: shouldUseSmoothScroll() ? 'smooth' : 'auto'
    });
};

const closeMobileMenu = () => {
    if (!mobileNav || !menuToggle || !siteHeader) return;
    mobileNav.classList.remove('open');
    menuToggle.classList.remove('open');
    siteHeader.classList.remove('menu-open');
    document.body.classList.remove('menu-open');
    menuToggle.setAttribute('aria-expanded', 'false');
    debugSnapshot('closeMobileMenu');
};

const openMobileMenu = () => {
    if (!mobileNav || !menuToggle || !siteHeader) return;
    mobileNav.classList.add('open');
    menuToggle.classList.add('open');
    siteHeader.classList.add('menu-open');
    siteHeader.style.transform = 'translateY(0)';
    menuToggle.setAttribute('aria-expanded', 'true');
    // NO bloqueear el scroll - el body ya tiene overflow-y: scroll !important
    debugSnapshot('openMobileMenu');
};

if ('IntersectionObserver' in window && sections.length > 0) {
    const sectionTitleObserver = new IntersectionObserver(
        entries => {
            const visibleEntries = entries.filter(entry => entry.isIntersecting);

            if (visibleEntries.length === 0) return;

            visibleEntries.sort((a, b) => Math.abs(a.boundingClientRect.top - 120) - Math.abs(b.boundingClientRect.top - 120));
            const closest = visibleEntries[0];

            activeSectionTitle = closest.target.dataset.title || '';
            hasActiveSection = activeSectionTitle.length > 0;
        },
        {
            root: null,
            threshold: 0,
            rootMargin: isMobileViewport ? '-88px 0px -62% 0px' : '-120px 0px -65% 0px'
        }
    );

    sections.forEach(section => sectionTitleObserver.observe(section));
}

// Menú responsive (solo interacción)
if (menuToggle && mobileNav) {
    clearScrollLocks();
    closeMobileMenu();
    menuToggle.setAttribute('aria-expanded', 'false');

    // Abrir/cerrar menú al hacer click en el toggle
    menuToggle.addEventListener('click', (e) => {
        e.stopPropagation();
        const isOpen = mobileNav.classList.contains('open');

        if (isOpen) {
            closeMobileMenu();
        } else {
            openMobileMenu();
        }
    });

    // Cerrar menú al hacer click en un link (mobile)
    mobileNav.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            closeMobileMenu();
        });
    });

    // Cerrar menú al hacer click fuera de él
    document.addEventListener('click', (e) => {
        const isClickInsideMenu = mobileNav.contains(e.target);
        const isClickOnToggle = menuToggle.contains(e.target);

        // Solo cerrar si está abierto y el click fue fuera del menú y del toggle
        if (!isClickInsideMenu && !isClickOnToggle && mobileNav.classList.contains('open')) {
            closeMobileMenu();
        }
    });

    window.addEventListener('resize', () => {
        if (window.innerWidth >= 768) {
            closeMobileMenu();
        }
    });

    window.addEventListener('orientationchange', () => {
        window.requestAnimationFrame(() => {
            window.requestAnimationFrame(() => {
                if (window.innerWidth >= 768) {
                    closeMobileMenu();
                } else if (!mobileNav.classList.contains('open')) {
                    clearScrollLocks();
                }
            });
        });
    });

    document.addEventListener('visibilitychange', () => {
        if (document.visibilityState === 'visible' && !mobileNav.classList.contains('open')) {
            clearScrollLocks();
        }
    });
}

clearScrollLocks();
debugSnapshot('startup');

if (debugScrollStartup) {
    debugLog('Debug mode activo. Tip: localStorage.setItem("debugScroll","1")');

    const startupBaseTs = performance.now();
    let firstInputCaptured = false;
    const markFirstInput = (type) => {
        if (firstInputCaptured) return;
        firstInputCaptured = true;
        debugLog(`first-input:${type}`, {
            t: `${Math.round(performance.now() - startupBaseTs)}ms`,
            readyState: document.readyState,
            scrollY: window.scrollY
        });
    };

    window.addEventListener('touchstart', () => markFirstInput('touchstart'), { once: true, passive: true });
    window.addEventListener('wheel', () => markFirstInput('wheel'), { once: true, passive: true });

    if ('PerformanceObserver' in window && PerformanceObserver.supportedEntryTypes?.includes('longtask')) {
        const longTaskObserver = new PerformanceObserver((list) => {
            list.getEntries().forEach((entry) => {
                debugLog('longtask', {
                    start: `${Math.round(entry.startTime)}ms`,
                    duration: `${Math.round(entry.duration)}ms`
                });
            });
        });

        longTaskObserver.observe({ type: 'longtask', buffered: true });
    }

    document.addEventListener('DOMContentLoaded', () => {
        debugSnapshot('DOMContentLoaded');
    }, { once: true });

    window.addEventListener('pageshow', () => {
        debugSnapshot('pageshow');
    });

    window.addEventListener('load', () => {
        debugSnapshot('window.load');
    }, { once: true });

    window.addEventListener('resize', () => {
        debugSnapshot('resize');
    });

    document.addEventListener('visibilitychange', () => {
        debugSnapshot(`visibility:${document.visibilityState}`);
    });

    window.addEventListener('wheel', () => {
        debugSnapshot('first wheel');
    }, { once: true, passive: true });

    window.addEventListener('touchstart', () => {
        debugSnapshot('first touchstart');
    }, { once: true, passive: true });

    window.addEventListener('touchmove', () => {
        debugSnapshot('first touchmove');
    }, { once: true, passive: true });

}

window.addEventListener('pageshow', () => {
    clearScrollLocks();
    debugSnapshot('pageshow unlock');
});

window.addEventListener('load', () => {
    clearScrollLocks();
    handleScroll(window.scrollY);
    debugSnapshot('load unlock');
}, { once: true });

function handleScroll(scrollY) {
    const hasHeaderUI = siteHeader && indicator && indicatorTitle;
    const scrollingDown = scrollY > lastScrollY;
    // Ocultar casi de inmediato al comenzar a hacer scroll
    const scrollThreshold = 8;
    const pastThreshold = scrollY > scrollThreshold;
    const isMobileHeaderMode = window.innerWidth <= 767;

    if (!hasHeaderUI) {
        lastScrollY = scrollY;
        return;
    }

    // En la parte superior (menos de 150px) → header siempre visible
    if (!pastThreshold) {
        siteHeader.style.transform = 'translateY(0)';
        indicator.classList.remove('visible');
        siteHeader.classList.remove('section-title-only');
        siteHeader.classList.remove('hamburger-only');
        lastScrollY = scrollY;
        return;
    }

    const isMenuOpen = mobileNav && mobileNav.classList.contains('open');

    if (isMobileHeaderMode) {
        if (scrollingDown && isMenuOpen) {
            closeMobileMenu();
        }

        if (scrollingDown) {
            siteHeader.style.transform = 'translateY(-100%)';
            siteHeader.classList.remove('hamburger-only');

            if (hasActiveSection) {
                indicatorTitle.textContent = activeSectionTitle;
                indicator.classList.add('visible');
            } else {
                indicator.classList.remove('visible');
            }
        } else {
            siteHeader.style.transform = 'translateY(0)';
            siteHeader.classList.add('hamburger-only');
            indicator.classList.remove('visible');
        }

        siteHeader.classList.remove('section-title-only');
        lastScrollY = scrollY;
        return;
    }

    // Pasado el threshold → comportamiento de ocultar/mostrar
    // No ocultar el header si el menú está abierto
    if (!isMenuOpen) {
        // Hide on down, show on up
        siteHeader.style.transform = scrollingDown ? 'translateY(-100%)' : 'translateY(0)';
    }

    // Cerrar menú desplegable al hacer scroll hacia abajo
    if (scrollingDown && isMenuOpen) {
        mobileNav.classList.remove('open');
        if (menuToggle) menuToggle.classList.remove('open');
        siteHeader.classList.remove('menu-open');
        document.body.classList.remove('menu-open');
    }

    if (hasActiveSection) {
        indicatorTitle.textContent = activeSectionTitle;
        indicator.classList.add('visible');
    } else {
        indicator.classList.remove('visible');
    }

    // El título de sección se muestra en su propia barra, no dentro del header.
    siteHeader.classList.remove('section-title-only');

    siteHeader.classList.remove('hamburger-only');

    lastScrollY = scrollY;
}

const scrollIndicatorElement = document.querySelector('.scroll-indicator');

window.addEventListener('scroll', () => {
    lastKnownScrollY = window.scrollY;

    if (scrollIndicatorElement) {
        scrollIndicatorElement.style.opacity = window.pageYOffset > 100 ? '0' : '1';
    }

    if (isCoarsePointer) {
        handleScroll(lastKnownScrollY);
        return;
    }

    if (!ticking) {
        window.requestAnimationFrame(() => {
            handleScroll(lastKnownScrollY);
            ticking = false;
        });
        ticking = true;
    }
}, { passive: true });

handleScroll(window.scrollY);

document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', (event) => {
        const targetId = link.getAttribute('href');

        if (!targetId || targetId.length <= 1) return;

        const targetElement = document.querySelector(targetId);
        if (!targetElement) return;

        event.preventDefault();
        scrollToElementWithOffset(targetElement);
    });
});

if (scrollIndicatorElement) {
    const goToNextSection = () => {
        const target = document.querySelector('#beneficios');
        if (target) {
            scrollToElementWithOffset(target);
        }
    };

    scrollIndicatorElement.addEventListener('click', goToNextSection);
    scrollIndicatorElement.addEventListener('keydown', (event) => {
        if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault();
            goToNextSection();
        }
    });
}

if (prefersReducedMotion) {
    revealFallbackTargets.forEach(el => el.classList.add('visible'));
    document.querySelectorAll('.animate-on-scroll').forEach(el => el.classList.add('visible'));
}

// FAQ Acordeón
faqItems.forEach(item => {
    const question = item.querySelector('.faq-question');

    question.addEventListener('click', () => {
        // Cerrar otros items
        faqItems.forEach(otherItem => {
            if (otherItem !== item && otherItem.classList.contains('active')) {
                otherItem.classList.remove('active');
            }
        });

        // Toggle current item
        item.classList.toggle('active');
    });
});

// ===== EFECTO 3D GRID CON ILUMINACIÓN DINÁMICA =====
// Elementos que tendrán efecto de seguimiento del mouse
const cardsWithLighting = document.querySelectorAll(
    '.benefit, .project-mockup, .checklist-item, .faq-item'
);

if (supportsFinePointer && window.innerWidth >= 1024) {
    cardsWithLighting.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            // Calcular porcentaje de posición (0-100%)
            const xPercent = (x / rect.width) * 100;
            const yPercent = (y / rect.height) * 100;

            // Actualizar variables CSS para efecto de iluminación
            card.style.setProperty('--mouse-x', `${xPercent}%`);
            card.style.setProperty('--mouse-y', `${yPercent}%`);

            // Efecto 3D rotacional sutil
            const rotateX = ((y / rect.height) - 0.5) * 5;
            const rotateY = ((x / rect.width) - 0.5) * 5;

            // No aplicar rotación al checklist-item en el movimiento (ya tiene su propia rotación en hover)
            if (!card.classList.contains('checklist-item') && !card.classList.contains('faq-item')) {
                card.style.transform = `perspective(1200px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.01)`;
            }
        });

        card.addEventListener('mouseleave', () => {
            card.style.setProperty('--mouse-x', '50%');
            card.style.setProperty('--mouse-y', '50%');
            card.style.transform = '';
        });
    });
}
