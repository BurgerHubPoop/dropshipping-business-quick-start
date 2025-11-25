// ============================================================================
// SWIFTDROP HUB - MAIN APPLICATION
// ============================================================================

const SwiftDropApp = {
    // Configuration
    config: {
        themeStorageKey: 'swiftdrop-theme',
        prefersDarkScheme: window.matchMedia('(prefers-color-scheme: dark)'),
    },

    // Initialize the application
    init() {
        this.setupTheme();
        this.setupMobileMenu();
        this.setupSmoothScroll();
        this.setupAccessibility();
    },

    // ========================================================================
    // THEME MANAGEMENT
    // ========================================================================

    setupTheme() {
        const themeToggle = document.getElementById('theme-toggle');
        if (!themeToggle) return;

        // Get saved theme or use system preference
        const savedTheme = localStorage.getItem(this.config.themeStorageKey);
        const prefersDark = this.config.prefersDarkScheme.matches;
        const initialTheme = savedTheme || (prefersDark ? 'dark' : 'light');

        // Set initial theme
        this.setTheme(initialTheme);

        // Theme toggle click handler
        themeToggle.addEventListener('click', () => {
            const currentTheme = document.documentElement.getAttribute('data-theme') || 'light';
            const newTheme = currentTheme === 'light' ? 'dark' : 'light';
            this.setTheme(newTheme);
        });

        // Listen for system theme changes
        this.config.prefersDarkScheme.addEventListener('change', (e) => {
            if (!localStorage.getItem(this.config.themeStorageKey)) {
                this.setTheme(e.matches ? 'dark' : 'light');
            }
        });
    },

    setTheme(theme) {
        const html = document.documentElement;
        const themeToggle = document.getElementById('theme-toggle');

        if (theme === 'dark') {
            html.setAttribute('data-theme', 'dark');
            if (themeToggle) themeToggle.setAttribute('aria-pressed', 'true');
        } else {
            html.removeAttribute('data-theme');
            if (themeToggle) themeToggle.setAttribute('aria-pressed', 'false');
        }

        localStorage.setItem(this.config.themeStorageKey, theme);
    },

    // ========================================================================
    // MOBILE MENU MANAGEMENT
    // ========================================================================

    setupMobileMenu() {
        const menuToggle = document.getElementById('mobile-menu-toggle');
        const mobileNav = document.getElementById('mobile-nav');
        const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');

        if (!menuToggle || !mobileNav) return;

        // Toggle menu on button click
        menuToggle.addEventListener('click', () => {
            const isExpanded = menuToggle.getAttribute('aria-expanded') === 'true';
            this.toggleMobileMenu(!isExpanded);
        });

        // Close menu when a link is clicked
        mobileNavLinks.forEach(link => {
            link.addEventListener('click', () => {
                this.toggleMobileMenu(false);
            });
        });

        // Close menu when clicking outside
        document.addEventListener('click', (e) => {
            const isMenuOpen = menuToggle.getAttribute('aria-expanded') === 'true';
            if (isMenuOpen && !e.target.closest('.header')) {
                this.toggleMobileMenu(false);
            }
        });

        // Close menu on Escape key
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                this.toggleMobileMenu(false);
            }
        });
    },

    toggleMobileMenu(isOpen) {
        const menuToggle = document.getElementById('mobile-menu-toggle');
        const mobileNav = document.getElementById('mobile-nav');

        if (!menuToggle || !mobileNav) return;

        menuToggle.setAttribute('aria-expanded', isOpen);

        if (isOpen) {
            mobileNav.classList.add('active');
            mobileNav.removeAttribute('hidden');
            document.body.style.overflow = 'hidden';
        } else {
            mobileNav.classList.remove('active');
            mobileNav.setAttribute('hidden', '');
            document.body.style.overflow = '';
        }
    },

    // ========================================================================
    // SMOOTH SCROLL
    // ========================================================================

    setupSmoothScroll() {
        document.addEventListener('click', (e) => {
            const link = e.target.closest('a[href^="#"]');
            if (!link) return;

            const href = link.getAttribute('href');
            if (href === '#') return;

            const target = document.querySelector(href);
            if (!target) return;

            e.preventDefault();

            // Close mobile menu if open
            const menuToggle = document.getElementById('mobile-menu-toggle');
            if (menuToggle && menuToggle.getAttribute('aria-expanded') === 'true') {
                this.toggleMobileMenu(false);
            }

            // Scroll to target with offset for sticky header
            const headerHeight = document.querySelector('.header')?.offsetHeight || 70;
            const targetPosition = target.offsetTop - headerHeight;

            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth',
            });
        });
    },

    // ========================================================================
    // ACCESSIBILITY
    // ========================================================================

    setupAccessibility() {
        // Add focus visible styles for keyboard navigation
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Tab') {
                document.body.classList.add('keyboard-nav');
            }
        });

        document.addEventListener('mousedown', () => {
            document.body.classList.remove('keyboard-nav');
        });
    },

    // ========================================================================
    // HERO SECTION
    // ========================================================================

    setupHeroAnimations() {
        const heroImage = document.querySelector('.hero-image');
        if (!heroImage) return;

        // Fade in hero image on scroll
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }
            });
        }, { threshold: 0.1 });

        observer.observe(heroImage);
    },

    // ========================================================================
    // HOW IT WORKS SECTION
    // ========================================================================

    setupHowItWorksAnimations() {
        const stepCards = document.querySelectorAll('.step-card');
        if (stepCards.length === 0) return;

        // Animate step cards on scroll
        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry, index) => {
                if (entry.isIntersecting) {
                    setTimeout(() => {
                        entry.target.style.opacity = '1';
                        entry.target.style.transform = 'translateY(0)';
                    }, index * 100);
                }
            });
        }, { threshold: 0.1 });

        stepCards.forEach(card => {
            card.style.opacity = '0';
            card.style.transform = 'translateY(20px)';
            card.style.transition = `opacity var(--transition-base), transform var(--transition-base)`;
            observer.observe(card);
        });
    },

    // ========================================================================
    // BENEFITS SECTION
    // ========================================================================

    setupBenefitsAnimations() {
        const benefitCards = document.querySelectorAll('.benefit-card');
        if (benefitCards.length === 0) return;

        // Animate benefit cards on scroll
        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry, index) => {
                if (entry.isIntersecting) {
                    setTimeout(() => {
                        entry.target.style.opacity = '1';
                        entry.target.style.transform = 'translateY(0)';
                    }, index * 80);
                }
            });
        }, { threshold: 0.1 });

        benefitCards.forEach(card => {
            card.style.opacity = '0';
            card.style.transform = 'translateY(20px)';
            card.style.transition = `opacity var(--transition-base), transform var(--transition-base)`;
            observer.observe(card);
        });
    },

    // ========================================================================
    // TIPS & TRICKS SECTION
    // ========================================================================

    setupTipsAndTricks() {
        const copyButtons = document.querySelectorAll('.tip-copy-btn');
        if (copyButtons.length === 0) return;

        copyButtons.forEach(button => {
            button.addEventListener('click', () => {
                const tipText = button.getAttribute('data-tip');
                
                // Copy to clipboard
                navigator.clipboard.writeText(tipText).then(() => {
                    // Show feedback
                    const originalText = button.textContent;
                    button.classList.add('copied');
                    button.textContent = '✓ Copied!';

                    // Reset after 2 seconds
                    setTimeout(() => {
                        button.classList.remove('copied');
                        button.innerHTML = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                            <path d="M16 1H4C2.9 1 2 1.9 2 3V17H4V3H16V1ZM19 5H8C6.9 5 6 5.9 6 7V21C6 22.1 6.9 23 8 23H19C20.1 23 21 22.1 21 21V7C21 5.9 20.1 5 19 5ZM19 21H8V7H19V21Z" fill="currentColor"/>
                        </svg>
                        Copy Tip`;
                    }, 2000);
                }).catch(err => {
                    console.error('Failed to copy:', err);
                });
            });
        });
    },

    // ========================================================================
    // SOCIAL PROOF SECTION
    // ========================================================================

    setupSocialProof() {
        this.setupStatCounters();
        this.setupStoryAnimations();
    },

    setupStatCounters() {
        const statNumbers = document.querySelectorAll('.stat-number');
        if (statNumbers.length === 0) return;

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting && !entry.target.classList.contains('counted')) {
                    entry.target.classList.add('counted');
                    this.animateCounter(entry.target);
                }
            });
        }, { threshold: 0.5 });

        statNumbers.forEach(stat => observer.observe(stat));
    },

    animateCounter(element) {
        const target = parseInt(element.getAttribute('data-target'));
        const prefix = element.getAttribute('data-prefix') || '';
        const duration = 2000; // 2 seconds
        const start = Date.now();

        const animate = () => {
            const elapsed = Date.now() - start;
            const progress = Math.min(elapsed / duration, 1);
            const current = Math.floor(target * progress);

            if (element.querySelector('.stat-suffix')) {
                element.innerHTML = `${current}<span class="stat-suffix">%</span>`;
            } else {
                element.textContent = prefix + current.toLocaleString();
            }

            if (progress < 1) {
                requestAnimationFrame(animate);
            }
        };

        animate();
    },

    setupStoryAnimations() {
        const storyCards = document.querySelectorAll('.story-card');
        if (storyCards.length === 0) return;

        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry, index) => {
                if (entry.isIntersecting) {
                    setTimeout(() => {
                        entry.target.style.opacity = '1';
                        entry.target.style.transform = 'translateY(0)';
                    }, index * 100);
                }
            });
        }, { threshold: 0.1 });

        storyCards.forEach(card => {
            card.style.opacity = '0';
            card.style.transform = 'translateY(20px)';
            card.style.transition = `opacity var(--transition-base), transform var(--transition-base)`;
            observer.observe(card);
        });
    },

    // ========================================================================
    // CTA SECTION
    // ========================================================================

    setupCTASection() {
        const faqToggles = document.querySelectorAll('.faq-toggle');
        if (faqToggles.length === 0) return;

        faqToggles.forEach(toggle => {
            toggle.addEventListener('click', () => {
                const isExpanded = toggle.getAttribute('aria-expanded') === 'true';
                const answerId = toggle.getAttribute('aria-controls');
                const answer = document.getElementById(answerId);

                if (!answer) return;

                // Close other open FAQs
                faqToggles.forEach(otherToggle => {
                    if (otherToggle !== toggle) {
                        const otherAnswerId = otherToggle.getAttribute('aria-controls');
                        const otherAnswer = document.getElementById(otherAnswerId);
                        if (otherAnswer) {
                            otherToggle.setAttribute('aria-expanded', 'false');
                            otherAnswer.setAttribute('hidden', '');
                        }
                    }
                });

                // Toggle current FAQ
                toggle.setAttribute('aria-expanded', !isExpanded);
                if (isExpanded) {
                    answer.setAttribute('hidden', '');
                } else {
                    answer.removeAttribute('hidden');
                }
            });
        });
    },
};

// Initialize app when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        SwiftDropApp.init();
        SwiftDropApp.setupHeroAnimations();
        SwiftDropApp.setupHowItWorksAnimations();
        SwiftDropApp.setupBenefitsAnimations();
        SwiftDropApp.setupTipsAndTricks();
        SwiftDropApp.setupSocialProof();
        SwiftDropApp.setupCTASection();
    });
} else {
    SwiftDropApp.init();
    SwiftDropApp.setupHeroAnimations();
    SwiftDropApp.setupHowItWorksAnimations();
    SwiftDropApp.setupBenefitsAnimations();
    SwiftDropApp.setupTipsAndTricks();
    SwiftDropApp.setupSocialProof();
    SwiftDropApp.setupCTASection();
}
