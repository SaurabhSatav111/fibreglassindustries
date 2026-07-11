document.addEventListener('DOMContentLoaded', () => {
    const filterTabs = document.querySelectorAll('.gallery-filter-tab');
    const masonryItems = document.querySelectorAll('.mitem');


    // Sub-filter DOM elements
    const subFilterWrap = document.getElementById('subFilterWrap');
    const subCategoryName = document.getElementById('subCategoryName');
    const subTabs = document.getElementById('subTabs');

    let activeImages = [];
    let currentImgIndex = 0;

    // Taxonomy mappings for display text
    const categoryMap = {
        'playground': 'Playground Equipment',
        'amusement': 'Amusement & Water Play',
        'furniture': 'Furniture',
        'sanitary': 'Sanitary & Utility',
        'fitness': 'Fitness & Outdoor',
        'industrial': 'Industrial & Structural',
        'decor': 'Décor & Display'
    };

    const shortCategoryMap = {
        'playground': 'Playground',
        'amusement': 'Amusement & Water Play',
        'furniture': 'Furniture',
        'sanitary': 'Sanitary & Utility',
        'fitness': 'Fitness & Outdoor',
        'industrial': 'Industrial & Structural',
        'decor': 'Décor & Display'
    };

    const productMap = {
        'slides': 'Slides',
        'multiplay': 'Multiplay Systems',
        'animals': 'Animals',
        'swings': 'Swings',
        'seesaw': 'See-Saw',
        'climber': 'Climber',
        'trampoline': 'Trampoline',
        'spring-duck': 'Spring Duck/Horse',
        'train': 'Train',
        'water-slides': 'Amusement & Water Slides',
        'mgr': 'MGR',
        'school-benches': 'School Benches',
        'chairs': 'Chairs',
        'tables': 'Tables',
        'garden-benches': 'Garden Benches',
        'toilets': 'Toilets/Urinals',
        'dustbins': 'Dustbins',
        'open-gym': 'Open Gym Equipment',
        'industrial': 'Industrial Products',
        'domes': 'Domes',
        'cabins': 'Cabins',
        'decorative': 'Decorative Equipment',
        'planters': 'Planters',
        'mil-exhibits': 'MIL Exhibits',
        'boats': 'Boats'
    };

    // 1. Create and Append Lightbox Elements Dynamically
    const lightbox = document.createElement('div');
    lightbox.id = 'galleryLightbox';
    lightbox.style.cssText = `
        position: fixed;
        inset: 0;
        background: rgba(0, 0, 0, 0.95);
        z-index: 2000;
        display: none;
        align-items: center;
        justify-content: center;
        user-select: none;
    `;

    const closeBtn = document.createElement('button');
    closeBtn.innerHTML = '&times;';
    closeBtn.setAttribute('aria-label', 'Close Lightbox');
    closeBtn.style.cssText = `
        position: absolute;
        top: 20px;
        right: 30px;
        background: transparent;
        border: none;
        color: #fff;
        font-size: 3.5rem;
        cursor: pointer;
        line-height: 1;
        z-index: 2010;
        transition: color 0.2s, transform 0.2s;
    `;

    const prevBtn = document.createElement('button');
    prevBtn.innerHTML = '&#10094;'; // <
    prevBtn.setAttribute('aria-label', 'Previous Image');
    prevBtn.style.cssText = `
        position: absolute;
        left: 20px;
        top: 50%;
        transform: translateY(-50%);
        background: rgba(255, 255, 255, 0.08);
        border: none;
        color: #fff;
        font-size: 2.5rem;
        padding: 12px 18px;
        border-radius: 50%;
        cursor: pointer;
        z-index: 2010;
        transition: background 0.2s, transform 0.2s;
    `;

    const nextBtn = document.createElement('button');
    nextBtn.innerHTML = '&#10095;'; // >
    nextBtn.setAttribute('aria-label', 'Next Image');
    nextBtn.style.cssText = `
        position: absolute;
        right: 20px;
        top: 50%;
        transform: translateY(-50%);
        background: rgba(255, 255, 255, 0.08);
        border: none;
        color: #fff;
        font-size: 2.5rem;
        padding: 12px 18px;
        border-radius: 50%;
        cursor: pointer;
        z-index: 2010;
        transition: background 0.2s, transform 0.2s;
    `;

    const imgContainer = document.createElement('div');
    imgContainer.style.cssText = `
        max-width: 90vw;
        max-height: 90vh;
        display: flex;
        align-items: center;
        justify-content: center;
    `;

    const lightboxImg = document.createElement('img');
    lightboxImg.style.cssText = `
        max-width: 90vw;
        max-height: 90vh;
        object-fit: contain;
        border-radius: 8px;
        box-shadow: 0 10px 40px rgba(0, 0, 0, 0.6);
        pointer-events: auto;
    `;

    // Assemble and append elements
    imgContainer.appendChild(lightboxImg);
    lightbox.appendChild(closeBtn);
    lightbox.appendChild(prevBtn);
    lightbox.appendChild(nextBtn);
    lightbox.appendChild(imgContainer);
    document.body.appendChild(lightbox);

    // Hover transitions for lightbox buttons
    prevBtn.addEventListener('mouseenter', () => prevBtn.style.background = 'rgba(255,255,255,0.2)');
    prevBtn.addEventListener('mouseleave', () => prevBtn.style.background = 'rgba(255,255,255,0.08)');
    nextBtn.addEventListener('mouseenter', () => nextBtn.style.background = 'rgba(255,255,255,0.2)');
    nextBtn.addEventListener('mouseleave', () => nextBtn.style.background = 'rgba(255,255,255,0.08)');
    closeBtn.addEventListener('mouseenter', () => closeBtn.style.color = '#F5A623');
    closeBtn.addEventListener('mouseleave', () => closeBtn.style.color = '#fff');

    // 2. Lightbox Control Functions
    const updateActiveImagesList = () => {
        activeImages = Array.from(masonryItems).filter(item => item.style.display !== 'none');
        // Hide arrows if only one or zero images are active
        if (activeImages.length <= 1) {
            prevBtn.style.display = 'none';
            nextBtn.style.display = 'none';
        } else {
            prevBtn.style.display = 'block';
            nextBtn.style.display = 'block';
        }
    };

    const showImage = (index) => {
        if (index < 0 || index >= activeImages.length) return;
        currentImgIndex = index;
        const targetImg = activeImages[index].querySelector('img');
        if (targetImg) {
            lightboxImg.src = targetImg.src;
            lightboxImg.alt = targetImg.alt;
            lightbox.style.display = 'flex';
        }
    };

    const closeLightbox = () => {
        lightbox.style.display = 'none';
        lightboxImg.src = '';
    };

    // Close on overlay background click
    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox || e.target === imgContainer) {
            closeLightbox();
        }
    });

    closeBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        closeLightbox();
    });

    prevBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        currentImgIndex = (currentImgIndex - 1 + activeImages.length) % activeImages.length;
        showImage(currentImgIndex);
    });

    nextBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        currentImgIndex = (currentImgIndex + 1) % activeImages.length;
        showImage(currentImgIndex);
    });

    // Keyboard support
    document.addEventListener('keydown', (e) => {
        if (lightbox.style.display === 'flex') {
            if (e.key === 'ArrowLeft') {
                prevBtn.click();
            } else if (e.key === 'ArrowRight') {
                nextBtn.click();
            } else if (e.key === 'Escape') {
                closeLightbox();
            }
        }
    });

    // Attach click events to masonry items for opening lightbox
    masonryItems.forEach(item => {
        item.addEventListener('click', () => {
            const index = activeImages.indexOf(item);
            if (index !== -1) {
                showImage(index);
            }
        });
    });

    // 3. Filtering Functions
    const applyFilter = (category, product = null, updateUrl = true) => {
        // Toggle active state on tabs
        filterTabs.forEach(tab => {
            if (tab.getAttribute('data-filter') === category) {
                tab.classList.add('active');
            } else {
                tab.classList.remove('active');
            }
        });

        // Hide/Show items
        masonryItems.forEach(item => {
            const itemCategory = item.getAttribute('data-category');
            const itemProduct = item.getAttribute('data-product');

            if (category === 'all') {
                item.style.display = 'block';
            } else if (product) {
                // Filter by both
                if (itemCategory === category && itemProduct === product) {
                    item.style.display = 'block';
                } else {
                    item.style.display = 'none';
                }
            } else {
                // Filter by category only
                if (itemCategory === category) {
                    item.style.display = 'block';
                } else {
                    item.style.display = 'none';
                }
            }
        });

        // Update active list for lightbox selection
        updateActiveImagesList();

        // Sub-filter UI handling
        if (category === 'all') {
            if (subFilterWrap) subFilterWrap.style.display = 'none';
        } else {
            if (subFilterWrap) {
                subFilterWrap.style.display = 'block';
                if (subCategoryName) {
                    subCategoryName.textContent = shortCategoryMap[category] || category;
                }
                
                // Scan items to count products under active category
                const counts = {};
                let totalCount = 0;
                masonryItems.forEach(item => {
                    if (item.getAttribute('data-category') === category) {
                        totalCount++;
                        const prod = item.getAttribute('data-product');
                        if (prod) {
                            counts[prod] = (counts[prod] || 0) + 1;
                        }
                    }
                });
                
                // Rebuild sub-tabs HTML
                const categoryLabel = shortCategoryMap[category] || category;
                const activeProduct = product || 'all';
                let tabsHtml = `<div class="sub-tab${activeProduct === 'all' ? ' on' : ''}" data-product="all">All ${categoryLabel} <span class="n">${totalCount}</span></div>`;
                
                // Sort products by their key order in productMap
                const sortedProducts = Object.keys(counts).sort((a, b) => {
                    const keys = Object.keys(productMap);
                    return keys.indexOf(a) - keys.indexOf(b);
                });
                
                sortedProducts.forEach(prod => {
                    const prodLabel = productMap[prod] || prod;
                    const isSelected = activeProduct === prod;
                    tabsHtml += `<div class="sub-tab${isSelected ? ' on' : ''}" data-product="${prod}">${prodLabel} <span class="n">${counts[prod]}</span></div>`;
                });
                
                if (subTabs) {
                    subTabs.innerHTML = tabsHtml;
                    
                    // Attach click events
                    subTabs.querySelectorAll('.sub-tab').forEach(tab => {
                        tab.addEventListener('click', () => {
                            const selectedProduct = tab.getAttribute('data-product');
                            applyFilter(category, selectedProduct === 'all' ? null : selectedProduct);
                        });
                    });
                }
            }
        }



        // Update browser URL history
        if (updateUrl) {
            let newUrl = window.location.pathname;
            if (category !== 'all') {
                newUrl += `?category=${category}`;
                if (product) {
                    newUrl += `&product=${product}`;
                }
            }
            history.pushState({ category, product }, '', newUrl);
        }
    };

    // Tab clicks event listeners
    filterTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            const category = tab.getAttribute('data-filter');
            applyFilter(category, null);
        });
    });



    // Check URL parameters on page load
    const checkUrlParams = () => {
        const urlParams = new URLSearchParams(window.location.search);
        const categoryParam = urlParams.get('category');
        const productParam = urlParams.get('product');

        if (categoryParam) {
            const tabExists = Array.from(filterTabs).some(tab => tab.getAttribute('data-filter') === categoryParam);
            if (tabExists) {
                applyFilter(categoryParam, productParam, false);
            } else {
                applyFilter('all', null, false);
            }
        } else {
            applyFilter('all', null, false);
        }
    };

    // Initialize gallery filter state
    checkUrlParams();

    // Support browser back/forward buttons
    window.addEventListener('popstate', (e) => {
        if (e.state) {
            applyFilter(e.state.category || 'all', e.state.product || null, false);
        } else {
            applyFilter('all', null, false);
        }
    });
});
