// PSYPHERM - Perception Systems for Programmable Hybrid Embedded Robotic Machines
const PSYPHERM_PRODUCTS = [
    {
        id: 'shwasam',
        name: 'Shwasam',
        tagline: 'Intelligent Air Purification System',
        category: 'air-systems',
        categoryLabel: 'Environmental Control',
        status: 'available',
        statusLabel: 'Production Active',
        badge: 'Flagship',
        stars: 4.9,
        reviewsCount: 184,
        image: 'assets/shwasam-main.png',
        desc: 'A programmable, sensor-driven robotic air management platform that ensures optimal air quality through real-time perception and automated filtration adjustment. Shwasam adapts to your environment, reacting instantly to pollutants and maintaining a pristine breathable atmosphere.',
        specs: {
            'Filtration Type': 'HEPA-14 (99.99% microparticle capture)',
            'Coverage Area': 'Up to 1,200 sq. ft. (110 m²)',
            'Compute Core': 'Edge AI ARM Cortex-M7 Platform',
            'Sensor Array': 'PM2.5, PM10, VOCs, CO2, Temperature, Humidity',
            'Hero Accent': 'Triangular stadium-shaped RGB spectrum light',
            'Materials': 'Matte obsidian black body, perforated side mesh',
            'Integration': 'PSYPHERM local OS, web dashboard & API access'
        },
        highlights: [
            'Triangular geometric stability body',
            '360-degree air intake & radial exhaust',
            'Interactive RGB status indicator lights',
            'Local Edge AI processing (zero-cloud privacy)',
            'Custom programmable control interface'
        ],
        reviews: [
            { reviewer: 'Dr. Evelyn Carter', role: 'Biotech Lab Director', rating: 5, text: 'The Shwasam has transformed our research lab air quality. Its automated adjustment reacts instantly to chemical vapor and microparticles.' },
            { reviewer: 'Liam Vance', role: 'Interior Architect', rating: 5, text: 'A gorgeous cyber-minimalist design that blends into modern workspaces. The air feels incredibly crisp, and the silent mode is completely quiet.' }
        ]
    }
];

document.addEventListener('DOMContentLoaded', () => {
    // 1. Navigation Scrolled State
    const nav = document.querySelector('nav');
    if (nav) {
        window.addEventListener('scroll', () => {
            nav.classList.toggle('scrolled', window.scrollY > 50);
        });
    }

    // 2. Active Link Highlighting
    const currentPath = window.location.pathname;
    document.querySelectorAll('.nav-links a').forEach(link => {
        const href = link.getAttribute('href');
        if (currentPath.endsWith(href) || (currentPath.endsWith('/') && href === 'index.html')) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });

    // 3. Mobile Menu Toggle
    const mobileMenuBtn = document.querySelector('.mobile-menu-toggle');
    if (mobileMenuBtn && nav) {
        mobileMenuBtn.addEventListener('click', () => {
            nav.classList.toggle('active');
            const spans = mobileMenuBtn.querySelectorAll('span');
            if (nav.classList.contains('active')) {
                spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
                spans[1].style.opacity = '0';
                spans[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
            } else {
                spans[0].style.transform = 'none';
                spans[1].style.opacity = '1';
                spans[2].style.transform = 'none';
            }
        });
    }

    // 4. Loader Logic
    const loader = document.getElementById('loader');
    if (loader) {
        window.addEventListener('load', () => {
            setTimeout(() => loader.classList.add('hidden'), 800);
        });
        setTimeout(() => {
            if (!loader.classList.contains('hidden')) loader.classList.add('hidden');
        }, 2500);
    }

    // 5. GSAP + Lenis Smooth Scroll Setup
    if (typeof Lenis !== 'undefined' && typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
        const lenis = new Lenis({
            duration: 1.2,
            easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
            direction: 'vertical',
            gestureDirection: 'vertical',
            smooth: true,
        });

        lenis.on('scroll', ScrollTrigger.update);
        gsap.ticker.add((time) => {
            lenis.raf(time * 1000);
        });
    }

    if (typeof gsap !== 'undefined') {
        gsap.ticker.lagSmoothing(0);

        // Awwwards Style Text Reveals (SplitType)
        if (typeof SplitType !== 'undefined') {
            const textRevealElements = document.querySelectorAll('h1:not(.gold-text):not(.silver-text), h2, p:not(.modal-desc, .review-text, .slide-badge, .nav-links a)');
            
            textRevealElements.forEach((el) => {
                if(el.textContent.trim() === '' || el.children.length > 0) return;

                try {
                    const split = new SplitType(el, { types: 'lines, words' });
                    split.lines.forEach(line => line.classList.add('split-text-line'));
                    split.words.forEach(word => word.classList.add('split-text-word'));

                    gsap.fromTo(split.words, 
                        { y: "100%", opacity: 0 },
                        {
                            scrollTrigger: {
                                trigger: el,
                                start: "top 90%",
                                toggleActions: "play none none reverse"
                            },
                            y: "0%",
                            opacity: 1,
                            duration: 0.8,
                            stagger: 0.015,
                            ease: "power3.out"
                        }
                    );
                } catch (e) {
                    console.error("SplitType failed on element:", el, e);
                }
            });
        }

        // General Element Reveals (Cards, Visuals)
        const fadeUpElements = document.querySelectorAll('.card, .tech-card, .split-tech-card, .visual-box, .product-card, .reveal');
        fadeUpElements.forEach(el => {
            if (el.querySelector('.split-text-line')) return;
            
            gsap.fromTo(el, 
                { opacity: 0, y: 50 },
                {
                    scrollTrigger: {
                        trigger: el,
                        start: "top 85%",
                        toggleActions: "play none none reverse"
                    },
                    opacity: 1,
                    y: 0,
                    duration: 1,
                    ease: "power3.out"
                }
            );
        });

        // Parallax Images
        const visuals = document.querySelectorAll('.visual-box img');
        visuals.forEach(img => {
            gsap.fromTo(img, 
                { y: "-10%" },
                {
                    scrollTrigger: {
                        trigger: img.parentElement,
                        start: "top bottom",
                        end: "bottom top",
                        scrub: 1
                    },
                    y: "10%",
                    ease: "none"
                }
            );
        });
    } else {
        // Fallback: If GSAP fails to load (offline or CDN blocked), show all elements immediately
        document.querySelectorAll('.reveal').forEach(el => {
            el.style.opacity = '1';
            el.style.transform = 'none';
        });
        console.warn("GSAP is not defined. Reveal styling fallback applied.");
    }
});

// Footer modal helper fallback - redirect to the flagship product page
window.openProductModal = function(productId) {
    if (productId === 'shwasam') {
        window.location.href = 'products.html';
    } else {
        // Redirection fallback for other system catalog requests
        window.location.href = 'products.html#specifications';
    }
};

