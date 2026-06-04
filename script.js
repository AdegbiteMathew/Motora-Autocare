/**
 * Motora Auto Care - Interactive Architecture Scripts
 */

document.addEventListener('DOMContentLoaded', () => {
    // Component Handlers Global Init Execution
    initHeroSlider();
    initMobileNavigation();
    initServiceAccordions();
});

/* ==========================================================================
   1. HERO ROTATOR COMPONENTS (Fades and Indicator Micro-interactions)
   ========================================================================== */
function initHeroSlider() {
    const slides = document.querySelectorAll('.slide');
    const prevBtn = document.getElementById('prev-slide');
    const nextBtn = document.getElementById('next-slide');
    const dotsContainer = document.getElementById('slider-dots');
    
    if (!slides.length || !dotsContainer) return;

    let currentIdx = 0;
    const slideDuration = 6000; 
    let systemInterval;

    // Generate dynamic layout indicators matching active design specifications
    slides.forEach((_, index) => {
        const dotButton = document.createElement('button');
        // Match the rounded gray dots style from the screenshot
        dotButton.className = `h-2 rounded-full transition-all duration-300 focus:outline-none ${index === 0 ? 'bg-orange-500 w-6' : 'bg-slate-600 w-2 hover:bg-slate-400'}`;
        dotButton.setAttribute('aria-label', `Go to slide ${index + 1}`);
        dotButton.addEventListener('click', () => targetSpecificFrame(index));
        dotsContainer.appendChild(dotButton);
    });

    const activeIndicators = dotsContainer.querySelectorAll('button');

    function paintUI() {
        slides.forEach((slideElem, index) => {
            if (index === currentIdx) {
                slideElem.classList.add('opacity-100', 'z-10');
                slideElem.classList.remove('opacity-0');
                
                // Active slide dot -> extended orange capsule style
                activeIndicators[index].className = 'h-2 rounded-full transition-all duration-300 focus:outline-none bg-orange-500 w-6';
            } else {
                slideElem.classList.remove('opacity-100', 'z-10');
                slideElem.classList.add('opacity-0');
                
                // Inactive slide dot -> small gray sphere style
                activeIndicators[index].className = 'h-2 rounded-full transition-all duration-300 focus:outline-none bg-slate-600 w-2 hover:bg-slate-400';
            }
        });
    }

    function advanceFrame() {
        currentIdx = (currentIdx + 1) % slides.length;
        paintUI();
    }

    function regressionFrame() {
        currentIdx = (currentIdx - 1 + slides.length) % slides.length;
        paintUI();
    }

    function targetSpecificFrame(selectedIdx) {
        currentIdx = selectedIdx;
        paintUI();
        restartAutoplayEngine();
    }

    if (nextBtn) nextBtn.addEventListener('click', () => { advanceFrame(); restartAutoplayEngine(); });
    if (prevBtn) prevBtn.addEventListener('click', () => { regressionFrame(); restartAutoplayEngine(); });

    function launchAutoplayEngine() {
        systemInterval = setInterval(advanceFrame, slideDuration);
    }

    function restartAutoplayEngine() {
        clearInterval(systemInterval);
        launchAutoplayEngine();
    }

    launchAutoplayEngine();
}

/* ==========================================================================
   2. MOBILE RESPONSIVE DRAWER OVERLAYS
   ========================================================================== */
function initMobileNavigation() {
    const toggleButton = document.getElementById('menu-toggle');
    const mobileMenu = document.getElementById('nav-menu');
    
    if (!toggleButton || !mobileMenu) return;

    toggleButton.addEventListener('click', (event) => {
        event.stopPropagation();
        mobileMenu.classList.toggle('hidden');
        
        // Transform classes into a visible mobile dropdown list
        mobileMenu.classList.toggle('bg-white');
        mobileMenu.classList.toggle('w-full');
        mobileMenu.classList.toggle('z-50');
    });

    // Collapse target drawer if link vectors are triggered
    const navigationLinks = mobileMenu.querySelectorAll('a');
    navigationLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (!mobileMenu.classList.contains('hidden') && window.innerWidth < 768) {
                mobileMenu.classList.add('hidden');
            }
        });
    });

    // Close mobile menu if clicked anywhere outside of it
    document.addEventListener('click', (e) => {
        if (!mobileMenu.contains(e.target) && !toggleButton.contains(e.target)) {
            if (window.innerWidth < 768) {
                mobileMenu.classList.add('hidden');
            }
        }
    });
}

/* ==========================================================================
   3. SERVICE ACCORDIONS (Dynamic Sub-category Dropdowns)
   ========================================================================== */
function initServiceAccordions() {
    // Targetchevron indicators inside your dynamic service elements wrapper
    const structuralServiceCards = document.querySelectorAll('#services .space-y-3 > div');

    structuralServiceCards.forEach(card => {
        const toggleBtn = card.querySelector('button');
        const hiddenTagsWrapper = card.querySelector('.flex-wrap'); // Targets the service tags section
        const primaryTextDescription = card.querySelector('p');

        if (!toggleBtn) return;

        // Initialize state configuration options
        if (hiddenTagsWrapper) hiddenTagsWrapper.classList.add('hidden', 'transition-all', 'duration-300');

        toggleBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            
            const icon = toggleBtn.querySelector('i');
            if (!hiddenTagsWrapper) return;

            const isCollapsed = hiddenTagsWrapper.classList.contains('hidden');
            
            if (isCollapsed) {
                hiddenTagsWrapper.classList.remove('hidden');
                primaryTextDescription.classList.remove('line-clamp-1'); // expand paragraph text fields
                if (icon) icon.className = 'fa-solid fa-chevron-up text-orange-600 transition-transform';
                card.classList.add('border-orange-200', 'ring-1', 'ring-orange-100');
            } else {
                hiddenTagsWrapper.classList.add('hidden');
                if (icon) icon.className = 'fa-solid fa-chevron-down text-slate-400 transition-transform';
                card.classList.remove('border-orange-200', 'ring-1', 'ring-orange-100');
            }
        });
    });
}