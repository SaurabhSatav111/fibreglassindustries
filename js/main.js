document.addEventListener('DOMContentLoaded', () => {
    const header = document.querySelector('.main-header');
    const menuToggle = document.getElementById('menuToggle');
    const navMenu = document.getElementById('navMenu');
    const menuIcon = document.getElementById('menuIcon');
    const dropdownToggle = document.getElementById('productsDropdownBtn');
    const dropdownItem = dropdownToggle ? dropdownToggle.closest('.dropdown') : null;

    // Sticky Scroll Shadow & Floating Socials Visibility
    const handleScroll = () => {
        // Toggle Sticky Header Shadow
        if (window.scrollY > 10) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }

        // Toggle Floating Socials Visibility (hide on hero section)
        const floatingSocials = document.querySelector('.floating-socials');
        if (floatingSocials) {
            if (window.scrollY > 200) {
                floatingSocials.classList.add('visible');
            } else {
                floatingSocials.classList.remove('visible');
            }
        }

        // Toggle Floating Call Button Visibility
        const floatingCall = document.querySelector('.floating-call');
        if (floatingCall) {
            if (window.scrollY > 200) {
                floatingCall.classList.add('visible');
            } else {
                floatingCall.classList.remove('visible');
            }
        }
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Initialize on load

    // Mobile Hamburger Menu Toggle
    if (menuToggle && navMenu) {
        menuToggle.addEventListener('click', (e) => {
            e.stopPropagation();
            const isOpen = navMenu.classList.toggle('open');
            
            // Toggle hamburger icon between menu and X
            if (isOpen) {
                menuIcon.className = 'ti ti-x';
                document.body.style.overflow = 'hidden'; // Lock background scroll
            } else {
                menuIcon.className = 'ti ti-menu-2';
                document.body.style.overflow = ''; // Unlock background scroll
            }
        });
    }

    // Toggle Dropdown on Mobile Click
    if (dropdownToggle && dropdownItem) {
        dropdownToggle.addEventListener('click', (e) => {
            if (window.innerWidth <= 768) {
                e.preventDefault();
                e.stopPropagation();
                const isOpen = dropdownItem.classList.toggle('open');
                
                // Animate chevron rotation
                const chevron = dropdownToggle.querySelector('.dropdown-icon');
                if (chevron) {
                    chevron.style.transform = isOpen ? 'rotate(180deg)' : '';
                }
            }
        });
    }

    // Responsive cleanup on window resize
    window.addEventListener('resize', () => {
        if (window.innerWidth > 768) {
            if (navMenu && navMenu.classList.contains('open')) {
                navMenu.classList.remove('open');
                if (menuIcon) menuIcon.className = 'ti ti-menu-2';
                document.body.style.overflow = '';
            }
            if (dropdownItem) {
                dropdownItem.classList.remove('open');
                const chevron = dropdownToggle?.querySelector('.dropdown-icon');
                if (chevron) chevron.style.transform = '';
            }
        }
    });

    // Close menu when clicking outside of it
    document.addEventListener('click', (e) => {
        if (navMenu && navMenu.classList.contains('open') && 
            !navMenu.contains(e.target) && 
            !menuToggle.contains(e.target)) {
            navMenu.classList.remove('open');
            if (menuIcon) menuIcon.className = 'ti ti-menu-2';
            document.body.style.overflow = '';
        }
    });

    // Testimonials Carousel / Slider
    const track = document.getElementById('testimonialTrack');
    const prevBtn = document.getElementById('prevReviewBtn');
    const nextBtn = document.getElementById('nextReviewBtn');
    const dotsContainer = document.querySelector('.slider-dots');
    
    if (track && prevBtn && nextBtn) {
        let currentIndex = 0;
        const totalCards = track.children.length;
        let autoPlayInterval;
        const autoPlayDelay = 5000; // auto-scroll every 5 seconds
        
        const getVisibleCardsCount = () => {
            if (window.innerWidth <= 480) return 1;
            if (window.innerWidth <= 768) return 2;
            return 3;
        };

        const startAutoPlay = () => {
            stopAutoPlay();
            autoPlayInterval = setInterval(() => {
                const visible = getVisibleCardsCount();
                const max = totalCards - visible;
                if (currentIndex >= max) {
                    currentIndex = 0; // Loop back to the start
                } else {
                    currentIndex += 1; // Slide one card at a time
                }
                updateSlider();
            }, autoPlayDelay);
        };

        const stopAutoPlay = () => {
            if (autoPlayInterval) {
                clearInterval(autoPlayInterval);
            }
        };

        const generateDots = () => {
            if (!dotsContainer) return;
            dotsContainer.innerHTML = '';
            const visible = getVisibleCardsCount();
            const max = totalCards - visible;
            const totalDots = max + 1; // A dot for each card start position
            
            for (let i = 0; i < totalDots; i++) {
                const dot = document.createElement('span');
                dot.className = `slider-dot${i === currentIndex ? ' active' : ''}`;
                dot.setAttribute('data-index', i);
                dot.addEventListener('click', () => {
                    currentIndex = i;
                    updateSlider();
                    startAutoPlay(); // Restart timer on click
                });
                dotsContainer.appendChild(dot);
            }
        };
        
        const updateSlider = () => {
            const visible = getVisibleCardsCount();
            const maxIndex = totalCards - visible;
            
            if (currentIndex > maxIndex) {
                currentIndex = maxIndex;
            }
            if (currentIndex < 0) {
                currentIndex = 0;
            }
            
            if (track.children.length > 0) {
                const cardWidth = track.children[0].getBoundingClientRect().width;
                const style = window.getComputedStyle(track);
                const gap = parseFloat(style.columnGap || style.gap || 0);
                
                const amountToMove = (cardWidth + gap) * currentIndex;
                track.style.transform = `translateX(-${amountToMove}px)`;
            }
            
            prevBtn.disabled = currentIndex === 0;
            nextBtn.disabled = currentIndex >= maxIndex;
            
            if (dotsContainer) {
                Array.from(dotsContainer.children).forEach((dot, idx) => {
                    dot.classList.toggle('active', idx === currentIndex);
                });
            }
        };
        
        prevBtn.addEventListener('click', () => {
            currentIndex -= 1; // Scroll one card back
            if (currentIndex < 0) currentIndex = 0;
            updateSlider();
            startAutoPlay(); // Restart timer on click
        });
        
        nextBtn.addEventListener('click', () => {
            const visible = getVisibleCardsCount();
            const max = totalCards - visible;
            currentIndex += 1; // Scroll one card forward
            if (currentIndex > max) currentIndex = max;
            updateSlider();
            startAutoPlay(); // Restart timer on click
        });
        
        // Pause auto-scroll on hover for readability
        const sliderContainer = document.querySelector('.testimonials-slider-container');
        if (sliderContainer) {
            sliderContainer.addEventListener('mouseenter', stopAutoPlay);
            sliderContainer.addEventListener('mouseleave', startAutoPlay);
        }

        let resizeTimer;
        window.addEventListener('resize', () => {
            clearTimeout(resizeTimer);
            resizeTimer = setTimeout(() => {
                generateDots();
                updateSlider();
                startAutoPlay();
            }, 100);
        });
        
        generateDots();
        updateSlider();
        startAutoPlay();
    }

    // Stats Count Up Animation
    const statsNumbers = document.querySelectorAll('.stat-number[data-target]');
    
    const countUp = (element) => {
        const target = parseInt(element.getAttribute('data-target'), 10);
        const suffix = element.querySelector('.suffix')?.outerHTML || '';
        const duration = 2000; // Animation duration in ms
        const startTime = performance.now();
        
        const animate = (currentTime) => {
            const elapsedTime = currentTime - startTime;
            const progress = Math.min(elapsedTime / duration, 1);
            
            // Easing function (easeOutQuad)
            const easeProgress = progress * (2 - progress);
            const currentValue = Math.floor(easeProgress * target);
            
            element.innerHTML = `${currentValue}${suffix}`;
            
            if (progress < 1) {
                requestAnimationFrame(animate);
            } else {
                element.innerHTML = `${target}${suffix}`;
            }
        };
        
        requestAnimationFrame(animate);
    };
    
    const statsObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                countUp(entry.target);
                observer.unobserve(entry.target); // Animate only once
            }
        });
    }, { threshold: 0.25 });
    
    statsNumbers.forEach(stat => statsObserver.observe(stat));

    // Dynamic Floating Widgets (Social Media & Call Button)
    const createFloatingWidgets = () => {
        // Create Socials
        if (!document.querySelector('.floating-socials')) {
            const socialsContainer = document.createElement('div');
            socialsContainer.className = 'floating-socials';
            socialsContainer.innerHTML = `
                <a href="https://wa.me/919552502791" target="_blank" rel="noopener noreferrer" class="social-btn whatsapp" aria-label="WhatsApp">
                    <span class="social-icon"><i class="ti ti-brand-whatsapp"></i></span>
                    <span class="social-label whatsapp-text">WhatsApp</span>
                </a>
                <a href="https://www.instagram.com/fibreglassindustries/" target="_blank" rel="noopener noreferrer" class="social-btn instagram" aria-label="Instagram">
                    <span class="social-icon"><i class="ti ti-brand-instagram"></i></span>
                    <span class="social-label instagram-text">Instagram</span>
                </a>
                <a href="https://www.facebook.com/fibreglassindustries" target="_blank" rel="noopener noreferrer" class="social-btn facebook" aria-label="Facebook">
                    <span class="social-icon"><i class="ti ti-brand-facebook"></i></span>
                    <span class="social-label facebook-text">facebook</span>
                </a>
            `;
            document.body.appendChild(socialsContainer);
        }

        // Create Call Button
        if (!document.querySelector('.floating-call')) {
            const callBtn = document.createElement('a');
            callBtn.className = 'floating-call';
            callBtn.href = 'tel:+919552502791';
            callBtn.setAttribute('aria-label', 'Call Us');
            callBtn.innerHTML = '<i class="ti ti-phone"></i>';
            document.body.appendChild(callBtn);
        }

        // Sync scroll state immediately
        handleScroll();
    };
    createFloatingWidgets();
});

