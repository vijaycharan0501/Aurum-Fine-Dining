/**
 * AURUM FINE DINING - Dynamic Category-Based Menu System
 * 
 * Features:
 * - Dynamic category generation from centralized restaurant data
 * - Horizontal luxury navigation with smooth gold underline expansion
 * - Smooth fade-out / staggered fade-in animations on category change
 * - Search across dish names, descriptions, and categories
 * - Combined dietary filtering (Vegetarian, Non-Vegetarian, Chef Specials)
 * - URL state synchronization (?category=biryani) with deep linking support
 * - Mobile horizontal auto-scrolling
 * - Interactive empty state with "VIEW ALL MENU" reset
 */
import { restaurantConfig } from '../config.js';

export function initMenu() {
  const categoriesContainer = document.getElementById('menu-categories');
  const itemsContainer = document.getElementById('menu-items-grid');
  const searchInput = document.getElementById('menu-search');
  const dietFilterChips = document.querySelectorAll('.diet-filter-chip');
  const headingDisplay = document.getElementById('menu-category-title');
  const itemsCountElement = document.getElementById('menu-items-count');

  if (!itemsContainer) return;

  const { menuCategories, menuItems, brand } = restaurantConfig;

  let activeCategory = 'all';
  let activeDietFilter = 'all'; // 'all', 'veg', 'non-veg', 'chef-special'
  let searchQuery = '';
  let isAnimating = false;

  // 1. Check URL parameters for pre-selected category
  function getCategoryFromUrl() {
    const urlParams = new URLSearchParams(window.location.search);
    const cat = urlParams.get('category');
    if (cat) {
      const match = menuCategories.find(c => c.id.toLowerCase() === cat.toLowerCase() || c.name.toLowerCase() === cat.toLowerCase());
      if (match) return match.id;
    }
    return 'all';
  }

  activeCategory = getCategoryFromUrl();

  // 2. Synchronize URL query parameter without page reload
  function updateUrlCategory(catId) {
    const url = new URL(window.location);
    if (catId === 'all') {
      url.searchParams.delete('category');
    } else {
      url.searchParams.set('category', catId);
    }
    window.history.replaceState({}, '', url);
  }

  // 3. Render Dynamic Category Navigation Tabs
  if (categoriesContainer) {
    categoriesContainer.innerHTML = menuCategories.map(cat => `
      <button 
        type="button"
        class="menu-category-btn ${cat.id === activeCategory ? 'active' : ''}" 
        data-category="${cat.id}"
        aria-label="Filter menu by ${cat.name}"
      >
        ${cat.name}
      </button>
    `).join('');

    // Attach Click Handlers
    categoriesContainer.querySelectorAll('.menu-category-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        const selectedCat = btn.dataset.category;
        if (selectedCat === activeCategory && !searchQuery) return;

        setCategory(selectedCat);
      });
    });
  }

  // 4. Select Category Method
  function setCategory(catId, shouldScrollNav = true) {
    activeCategory = catId;
    updateUrlCategory(catId);

    // Update Category Button States
    if (categoriesContainer) {
      const buttons = categoriesContainer.querySelectorAll('.menu-category-btn');
      buttons.forEach(b => {
        const isCurrent = b.dataset.category === activeCategory;
        b.classList.toggle('active', isCurrent);
        if (isCurrent && shouldScrollNav && window.innerWidth <= 900) {
          b.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
        }
      });
    }

    renderItemsWithAnimation();
  }

  // 5. Attach Dietary Filter Handlers
  dietFilterChips.forEach(chip => {
    chip.addEventListener('click', () => {
      dietFilterChips.forEach(c => c.classList.remove('active'));
      chip.classList.add('active');
      activeDietFilter = chip.dataset.diet;
      renderItemsWithAnimation();
    });
  });

  // 6. Attach Search Handler
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      searchQuery = e.target.value.toLowerCase().trim();
      renderItemsWithAnimation();
    });
  }

  // 7. Get Filtered Items Array
  function getFilteredItems() {
    return menuItems.filter(item => {
      // Category Match
      const matchesCategory = activeCategory === 'all' || item.category === activeCategory;

      // Dietary Match
      let matchesDiet = true;
      if (activeDietFilter === 'veg') {
        matchesDiet = item.isVeg === true;
      } else if (activeDietFilter === 'non-veg') {
        matchesDiet = item.isVeg === false;
      } else if (activeDietFilter === 'chef-special') {
        matchesDiet = item.tags.some(t => 
          t.toLowerCase().includes('chef') || 
          t.toLowerCase().includes('special') || 
          t.toLowerCase().includes('signature')
        );
      }

      // Search Match
      let matchesSearch = true;
      if (searchQuery) {
        matchesSearch = item.name.toLowerCase().includes(searchQuery) ||
                        item.description.toLowerCase().includes(searchQuery) ||
                        item.categoryName.toLowerCase().includes(searchQuery);
      }

      return matchesCategory && matchesDiet && matchesSearch;
    });
  }

  // 8. Update Category Heading
  function updateHeading(itemsCount) {
    const currentCatObj = menuCategories.find(c => c.id === activeCategory);
    const categoryName = currentCatObj ? currentCatObj.name : 'MENU';

    if (headingDisplay) {
      if (searchQuery) {
        headingDisplay.textContent = `SEARCH RESULTS FOR "${searchQuery.toUpperCase()}"`;
      } else {
        headingDisplay.textContent = categoryName;
      }
    }

    if (itemsCountElement) {
      itemsCountElement.textContent = `${itemsCount} creation${itemsCount === 1 ? '' : 's'}`;
    }
  }

  // 9. Animate Out -> Filter -> Animate In
  function renderItemsWithAnimation() {
    if (isAnimating) return;
    isAnimating = true;

    // Trigger Fade Out
    itemsContainer.classList.remove('fade-in');
    itemsContainer.classList.add('fade-out');

    setTimeout(() => {
      const filtered = getFilteredItems();
      updateHeading(filtered.length);

      if (filtered.length === 0) {
        itemsContainer.innerHTML = `
          <div class="menu-empty-state">
            <h3 class="menu-empty-title">No dishes available in this category.</h3>
            <p class="menu-empty-desc">Try clearing your dietary filters or searching for another creation.</p>
            <button type="button" class="btn btn-gold-outline btn-sm" id="empty-state-reset-btn">
              <span>VIEW ALL MENU</span>
            </button>
          </div>
        `;

        const resetBtn = document.getElementById('empty-state-reset-btn');
        if (resetBtn) {
          resetBtn.addEventListener('click', () => {
            if (searchInput) searchInput.value = '';
            searchQuery = '';
            activeDietFilter = 'all';
            dietFilterChips.forEach(c => c.classList.toggle('active', c.dataset.diet === 'all'));
            setCategory('all');
          });
        }
      } else {
        itemsContainer.innerHTML = filtered.map((item, index) => {
          const numFormatted = String(index + 1).padStart(2, '0');
          return `
            <article class="signature-card" data-category="${item.category}">
              <div class="signature-card-media">
                <span class="signature-card-num">${numFormatted}</span>
                <img 
                  src="${item.image}" 
                  alt="${item.name} - ${item.description}" 
                  loading="lazy"
                  onerror="this.onerror=null; this.src='https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=80';"
                />
              </div>
              <h3 class="signature-card-name">${item.name}</h3>
              <p class="signature-card-desc">${item.description}</p>
              <div class="signature-card-footer">
                <span class="signature-card-price">${brand.currency} ${item.price}</span>
                <span class="diet-dot ${item.isVeg ? 'veg' : 'non-veg'}"></span>
              </div>
            </article>
          `;
        }).join('');
      }

      // Trigger Fade In
      itemsContainer.classList.remove('fade-out');
      itemsContainer.classList.add('fade-in');
      isAnimating = false;
    }, 140);
  }

  // Handle Browser Back/Forward navigation for ?category=
  window.addEventListener('popstate', () => {
    const cat = getCategoryFromUrl();
    if (cat !== activeCategory) {
      setCategory(cat, true);
    }
  });

  // Initial Render
  const initialItems = getFilteredItems();
  updateHeading(initialItems.length);
  renderItemsWithAnimation();
}
