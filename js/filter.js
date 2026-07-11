document.addEventListener('DOMContentLoaded', () => {
    const filterTabs = document.querySelectorAll('.filter-tab');
    const productCards = document.querySelectorAll('.pcard');

    // Function to apply filtering
    const applyFilter = (category, updateUrl = true) => {
        // Toggle tab active class
        filterTabs.forEach(tab => {
            if (tab.getAttribute('data-filter') === category) {
                tab.classList.add('active');
            } else {
                tab.classList.remove('active');
            }
        });

        // Filter product cards
        productCards.forEach(card => {
            const cardCategory = card.getAttribute('data-category');
            if (category === 'all' || cardCategory === category) {
                card.classList.remove('hidden');
            } else {
                card.classList.add('hidden');
            }
        });

        // Update browser URL query parameter
        if (updateUrl) {
            const newUrl = category === 'all' 
                ? window.location.pathname 
                : `${window.location.pathname}?category=${category}`;
            
            history.pushState({ category }, '', newUrl);
        }
    };

    // Add click listeners to tabs
    filterTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            const category = tab.getAttribute('data-filter');
            applyFilter(category);
        });
    });

    // Check URL parameters on page load
    const checkUrlParam = () => {
        const urlParams = new URLSearchParams(window.location.search);
        const categoryParam = urlParams.get('category');
        
        if (categoryParam) {
            // Check if such tab exists
            const tabExists = Array.from(filterTabs).some(tab => tab.getAttribute('data-filter') === categoryParam);
            if (tabExists) {
                applyFilter(categoryParam, false);
            } else {
                applyFilter('all', false);
            }
        } else {
            applyFilter('all', false);
        }
    };

    // Initialize filter state
    checkUrlParam();

    // Support browser back/forward buttons
    window.addEventListener('popstate', (e) => {
        if (e.state && e.state.category) {
            applyFilter(e.state.category, false);
        } else {
            applyFilter('all', false);
        }
    });
});
