// script.js
// script.js
document.addEventListener('DOMContentLoaded', () => {
    // Brands Logo Fallback Logic
    const logos = [
      { img: 'logo-vozol',    txt: 'txt-vozol',    urls: ['https://cf.vozol.com/uploads/images/Tq9mD1VzFvDO5fGpyY6ZCwnG3o9df2a6KlyAG7Ht.svg','https://vozol.com/assets/images/home/logo.png'] },
      { img: 'logo-elfbar',   txt: 'txt-elfbar',   urls: ['https://www.elfbar.com/static/images/logo.png','https://dbh4s5ja0maaw.cloudfront.net/home/elfbar-logo.png'] },
      { img: 'logo-lostmary', txt: 'txt-lostmary', urls: ['https://www.lostmary.com/static/images/logo.png','https://www.lostmary.com/images/logo.png'] },
      { img: 'logo-geekbar',  txt: 'txt-geekbar',  urls: ['https://www.geekbar.com/static/images/logo.png','https://oss.geekbar.com/static/images/logo.png'] }
    ];

    logos.forEach(({ img, txt, urls }) => {
      const el = document.getElementById(img);
      const fallback = document.getElementById(txt);
      if (el) {
        let idx = 0;
        function tryNext() {
          if (idx < urls.length) {
            el.src = urls[idx++];
          } else {
            el.style.display = 'none';
            if (fallback) fallback.style.display = 'block';
          }
        }
        el.onerror = tryNext;
        el.onload = () => { el.style.display = 'block'; };
        tryNext();
      }
    });

    const header = document.getElementById('mainHeader');
    const warning = document.getElementById('topWarning');
    const closeWarningBtn = document.getElementById('closeWarningBtn');

    // Scroll header logic
    window.addEventListener('scroll', () => {
        let warningHeight = 0;

        // Check if warning bar is visible
        if (warning && window.getComputedStyle(warning).display !== 'none') {
            warningHeight = warning.offsetHeight;
        }

        if (window.scrollY > warningHeight) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // Close warning logic
    if (closeWarningBtn && warning) {
        closeWarningBtn.addEventListener('click', () => {
            warning.style.display = 'none';
            // Trigger scroll event to adjust header position immediately
            window.dispatchEvent(new Event('scroll'));
        });
    }

    // Tabs functionality
    const tabs = document.querySelectorAll('.tab');
    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            tabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
        });
    });


    // Interactive button hover effects
    const buttons = document.querySelectorAll('.go-btn, .primary-btn, .subscribe-btn');
    buttons.forEach(btn => {
        btn.addEventListener('mousedown', () => {
            btn.style.transform = 'scale(0.95)';
        });
        btn.addEventListener('mouseup', () => {
            btn.style.transform = 'scale(1.05)';
        });
        btn.addEventListener('mouseleave', () => {
            btn.style.transform = '';
        });
    });

    // ----------------------------------------------------
    // SCROLL REVEAL (More Alive Animation)
    // ----------------------------------------------------
    const revealElements = document.querySelectorAll('.scroll-reveal');
    const revealOptions = {
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px"
    };

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, revealOptions);

    revealElements.forEach(el => revealObserver.observe(el));

    // ----------------------------------------------------
    // 3D ALIVE INTERACTIVE NODES (Cards & Auth)
    // ----------------------------------------------------
    const interactiveCards = document.querySelectorAll('.product-card, .auth-card, .b-brand-card');
    
    interactiveCards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            // Mouse position relative to card
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            // Calculate center
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;

            // Tilt amounts (max 15 degrees)
            const rotateX = ((y - centerY) / centerY) * -15; // Invert Y
            const rotateY = ((x - centerX) / centerX) * 15;

            // Set variables dynamically for CSS
            card.style.setProperty('--rotateX', `${rotateX}deg`);
            card.style.setProperty('--rotateY', `${rotateY}deg`);

            // Set mouse position for the glowing orb
            card.style.setProperty('--mouseX', `${(x / rect.width) * 100}%`);
            card.style.setProperty('--mouseY', `${(y / rect.height) * 100}%`);
        });

        card.addEventListener('mouseleave', () => {
            // Reset to flat
            card.style.setProperty('--rotateX', '0deg');
            card.style.setProperty('--rotateY', '0deg');
            // Move glow orb out so it smoothly disappears
            card.style.setProperty('--mouseX', '50%');
            card.style.setProperty('--mouseY', '-100%');
        });

        // Add Bubble Ripple on Click
        card.addEventListener('click', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            const ripple = document.createElement('span');
            ripple.classList.add('bubble-ripple');
            ripple.style.left = `${x}px`;
            ripple.style.top = `${y}px`;
            card.appendChild(ripple);

            // Animate card a bit more on click (bubbly squash)
            card.animate([
                { transform: 'scale(1)' },
                { transform: 'scale(0.95)' },
                { transform: 'scale(1)' }
            ], {
                duration: 300,
                easing: 'cubic-bezier(0.175, 0.885, 0.32, 1.275)'
            });

            setTimeout(() => {
                ripple.remove();
            }, 600);
        });
    });

    // Bubble Ripple effect for primary buttons
    document.querySelectorAll('.primary-btn').forEach(btn => {
        btn.addEventListener('click', function (e) {
            const rect = this.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            const ripple = document.createElement('span');
            ripple.classList.add('bubble-ripple');
            ripple.style.left = `${x}px`;
            ripple.style.top = `${y}px`;
            ripple.style.position = 'absolute';
            ripple.style.backgroundColor = 'rgba(255, 255, 255, 0.4)';
            ripple.style.borderRadius = '50%';
            ripple.style.pointerEvents = 'none';
            ripple.style.width = ripple.style.height = `${Math.max(rect.width, rect.height)}px`;
            ripple.style.transform = 'translate(-50%, -50%) scale(0)';

            this.appendChild(ripple);

            ripple.animate([
                { transform: 'translate(-50%, -50%) scale(0)', opacity: 0.8 },
                { transform: 'translate(-50%, -50%) scale(4)', opacity: 0 }
            ], {
                duration: 600,
                easing: 'ease-out'
            });

            // Squash animation
            this.animate([
                { transform: 'scale(1)' },
                { transform: 'scale(0.92)' },
                { transform: 'scale(1)' }
            ], {
                duration: 300,
                easing: 'cubic-bezier(0.175, 0.885, 0.32, 1.275)'
            });

            setTimeout(() => {
                ripple.remove();
            }, 600);
        });
    });

    // ----------------------------------------------------
    // HERO CAROUSEL LOGIC (INFINITE LOOP)
    // ----------------------------------------------------
    const carouselSection = document.getElementById('heroCarousel');
    const carouselContainer = document.querySelector('.carousel-container');
    const originalSlides = Array.from(document.querySelectorAll('.hero-slide'));
    let slides = originalSlides;
    const dots = document.querySelectorAll('.dot');
    let currentSlide = 0;
    let autoSlideTimeout;
    let isTransitioning = false;

    function initInfiniteCarousel() {
        if (slides.length < 2) return;

        // Clone first and last slides for infinite loop
        const firstClone = slides[0].cloneNode(true);
        const lastClone = slides[slides.length - 1].cloneNode(true);

        // Add to DOM
        carouselContainer.appendChild(firstClone);
        carouselContainer.insertBefore(lastClone, slides[0]);

        // Refresh slides list (now includes clones)
        slides = document.querySelectorAll('.hero-slide');

        // Initial positioning (starting on Slide 1, i.e., index 1)
        currentSlide = 1;
        updateCarouselPosition(false);
    }

    function updateCarouselPosition(transition = true) {
        if (!transition) {
            carouselContainer.style.transition = 'none';
        } else {
            carouselContainer.style.transition = 'transform 0.6s cubic-bezier(0.25, 1, 0.5, 1)';
        }

        carouselContainer.style.transform = `translateX(-${currentSlide * 100}%)`;

        // Handle dots
        let dotIndex = currentSlide - 1;
        if (currentSlide === 0) dotIndex = originalSlides.length - 1;
        if (currentSlide === slides.length - 1) dotIndex = 0;

        dots.forEach((dot, i) => {
            dot.classList.toggle('active', i === dotIndex);
        });
    }

    function showSlide(index) {
        if (isTransitioning) return;
        isTransitioning = true;

        if (autoSlideTimeout) clearTimeout(autoSlideTimeout);

        currentSlide = index;
        updateCarouselPosition(true);

        // Faster jump for snappier experience
        setTimeout(() => {
            handleLoopJump();
            isTransitioning = false;
            startDynamicMedia();
        }, 600);
    }

    function handleLoopJump() {
        if (currentSlide === 0) {
            // Jump to the real last slide
            currentSlide = slides.length - 2;
            updateCarouselPosition(false);
        } else if (currentSlide === slides.length - 1) {
            // Jump to the real first slide
            currentSlide = 1;
            updateCarouselPosition(false);
        }
    }

    function startDynamicMedia() {
        const activeSlide = slides[currentSlide];
        const type = activeSlide.getAttribute('data-type');

        if (type === 'video') {
            const video = activeSlide.querySelector('video');
            if (video) {
                video.currentTime = 0;
                video.play();
                video.onended = () => showSlide(currentSlide + 1);
            }
        } else {
            autoSlideTimeout = setTimeout(() => showSlide(currentSlide + 1), 6000);
        }
    }

    // Global listeners for carousel controls
    window.moveSlide = function (step) {
        showSlide(currentSlide + step);
    }

    window.setSlide = function (index) {
        // Dot clicks go to the real index + 1
        showSlide(index + 1);
    }

    // --- Hero Video Parallax ---
    // background-attachment:fixed equivalent for <video> — passive, no scroll blocking
    const heroVideos = document.querySelectorAll('.hero-video');
    window.addEventListener('scroll', () => {
        const offset = window.scrollY * 0.3; // 30% speed = same depth feel as CSS fixed background
        heroVideos.forEach(v => { v.style.transform = `translateY(${offset}px)`; });
    }, { passive: true });


    if (originalSlides.length > 0) {
        initInfiniteCarousel();
        // Force all videos muted (satisfies autoplay policy) then start
        document.querySelectorAll('.hero-video, .hero-video-wrapper video').forEach(v => {
            v.muted = true;
            v.playsInline = true;
        });
        startDynamicMedia();
    }

});

// Collection Slider Logic
let collectionSlideIndex = 0;
window.moveCollectionSlider = function(direction) {
    const slides = document.querySelectorAll('.c-slide');
    if (slides.length === 0) return;
    
    slides[collectionSlideIndex].classList.remove('active');
    collectionSlideIndex += direction;
    
    if (collectionSlideIndex >= slides.length) {
        collectionSlideIndex = 0;
    } else if (collectionSlideIndex < 0) {
        collectionSlideIndex = slides.length - 1;
    }
    
    slides[collectionSlideIndex].classList.add('active');
};

// ----------------------------------------------------
// 3D COVER FLOW VIDEO CAROUSEL
// ----------------------------------------------------
document.addEventListener('DOMContentLoaded', () => {
    const vSlides = document.querySelectorAll('.v-slide');
    if (vSlides.length > 0) {
        const vTitle = document.getElementById('vTitle');
        const vIndicators = document.getElementById('vIndicators');
        let currentVIndex = 2; // Center default for 5 items

        // Fast-seek all videos to their precise 50% median timestamp duration to generate dynamic native thumbnails! 
        const allVideos = document.querySelectorAll('.v-video-bg');
        allVideos.forEach(vid => {
            const setHalfwayFrame = () => {
                if (vid.duration && !isNaN(vid.duration)) {
                    vid.currentTime = vid.duration / 2;
                }
            };
            if (vid.readyState >= 1) { // HAVE_METADATA cached automatically
                setHalfwayFrame();
            } else {
                vid.addEventListener('loadedmetadata', setHalfwayFrame);
            }
        });

        // Generate indicator dots dynamically
        vSlides.forEach((_, i) => {
            const dot = document.createElement('div');
            dot.className = 'v-dot';
            dot.addEventListener('click', () => updateVCarousel(i));
            vIndicators.appendChild(dot);
        });
        const vDots = document.querySelectorAll('.v-dot');

        function updateVCarousel(newIndex) {
            // Handle native infinite wrap mathematically
            if (newIndex < 0) currentVIndex = vSlides.length - 1;
            else if (newIndex >= vSlides.length) currentVIndex = 0;
            else currentVIndex = newIndex;
            
            vSlides.forEach((slide, i) => {
                slide.classList.remove('v-active');
                
                // Infinite loop projection logic
                let offset = i - currentVIndex;
                if (offset > Math.floor(vSlides.length / 2)) offset -= vSlides.length;
                if (offset < -Math.floor(vSlides.length / 2)) offset += vSlides.length;
                
                const absOffset = Math.abs(offset);
                
                // Stack depth
                slide.style.zIndex = 100 - absOffset;
                
                if (offset === 0) {
                    // Center active slide: Huge scale & flat plane
                    slide.style.transform = `translateX(0) translateZ(100px) scale(1) rotateY(0deg)`;
                    slide.classList.add('v-active');
                    vTitle.textContent = slide.getAttribute('data-title');
                } else if (offset < 0) {
                    // Left flank spacing
                    const isMobile = window.innerWidth < 768;
                    const transXBase = isMobile ? 120 : 220; 
                    const transXStep = isMobile ? 80 : 120;
                    const transX = -(transXBase + ((absOffset - 1) * transXStep));
                    const transZ = -absOffset * 80;
                    slide.style.transform = `translateX(${transX}px) translateZ(${transZ}px) scale(${1 - absOffset * 0.1}) rotateY(25deg)`;
                } else {
                    // Right flank spacing
                    const isMobile = window.innerWidth < 768;
                    const transXBase = isMobile ? 120 : 220;
                    const transXStep = isMobile ? 80 : 120;
                    const transX = transXBase + ((absOffset - 1) * transXStep);
                    const transZ = -absOffset * 80;
                    slide.style.transform = `translateX(${transX}px) translateZ(${transZ}px) scale(${1 - absOffset * 0.1}) rotateY(-25deg)`;
                }
                
                // Keep the backing structural element completely opaque to prevent ghosting
                slide.style.opacity = 1;

                // Progressive fading logic for inner video overlays based on depth!
                const bg = slide.querySelector('.v-video-bg');
                if (bg) {
                    bg.style.opacity = offset === 0 ? 1 : Math.max(0, 1 - (absOffset * 0.35));
                }

            });
            
            // Loop array wrapper for dots logic iteration
            vDots.forEach((dot, i) => {
                dot.classList.toggle('active', i === currentVIndex);
            });
        }

        const prevBtn = document.getElementById('vPrev');
        const nextBtn = document.getElementById('vNext');
        
        if (prevBtn) {
            prevBtn.addEventListener('click', () => {
                updateVCarousel(currentVIndex - 1);
            });
        }
        
        if (nextBtn) {
            nextBtn.addEventListener('click', () => {
                updateVCarousel(currentVIndex + 1);
            });

        }
        // Video Modal Logic Integration
        const videoModal = document.getElementById('videoModal');
        const modalVideoPlayer = document.getElementById('modalVideoPlayer');
        const modalVideoTitle = document.getElementById('modalVideoTitle');
        const closeVideoModalBtn = document.getElementById('closeVideoModalBtn');
        const closeVideoModalBg = document.getElementById('closeVideoModalBg');

        if (videoModal) {
            function openVideoModal(videoSrc, title, posterSrc) {
                modalVideoTitle.textContent = title;
                modalVideoPlayer.src = videoSrc;
                if (posterSrc) {
                    modalVideoPlayer.poster = posterSrc;
                } else {
                    modalVideoPlayer.removeAttribute('poster');
                }
                videoModal.classList.add('active');
                document.body.style.overflow = 'hidden'; // Lock site scrolling
                modalVideoPlayer.play().catch(e => console.log('Autoplay prevented:', e));
            }

            function closeVideoModal() {
                videoModal.classList.remove('active');
                document.body.style.overflow = '';
                modalVideoPlayer.pause();
                modalVideoPlayer.src = "";
            }

            closeVideoModalBtn.addEventListener('click', closeVideoModal);
            closeVideoModalBg.addEventListener('click', closeVideoModal);
        }

        // Integrated Click Handler
        vSlides.forEach((slide, i) => {
            slide.addEventListener('click', () => {
                if (currentVIndex !== i) {
                    updateVCarousel(i); // Rotate carousel to focus
                } else if (videoModal) {
                    // Fire Lightbox on active slide
                    const videoSrc = slide.getAttribute('data-video');
                    const title = slide.getAttribute('data-title');
                    
                    let posterSrc = null;
                    const videoEl = slide.querySelector('video.v-video-bg');
                    if (videoEl && videoEl.hasAttribute('poster')) {
                        posterSrc = videoEl.getAttribute('poster');
                    }

                    if (videoSrc) openVideoModal(videoSrc, title, posterSrc);
                }
            });
        });

        // Init Layout 
        setTimeout(() => updateVCarousel(currentVIndex), 100);
    }
});
