// Main Application Controller for Swiggy Instamart AI Search Trust Nudge MVP
import { 
  regularCatalogProducts, 
  categoryChips, 
  filterPills
} from './mockData.js';
import { sessionEngine } from './sessionState.js';
import { fetchNudgeRecommendation } from './groqService.js';
import { userBehaviorProfiles } from './data/userBehaviorProfilesData.js';

const DEFAULT_USER_ID = "USER_001";
let activeNudgeRecommendation = null;
let searchDebounceTimer = null;
let activeCategoryFilter = "all";
let activeFilterPills = new Set();

// DOM Elements
const searchInput = document.getElementById('searchInput');
const clearSearchBtn = document.getElementById('clearSearchBtn');
const backChevron = document.getElementById('backChevron');

const categoryChipRail = document.getElementById('categoryChipRail');
const filterPillsRow = document.getElementById('filterPillsRow');

const nudgeContainer = document.getElementById('nudgeContainer');
const nudgeSkeleton = document.getElementById('nudgeSkeleton');
const nudgeCard = document.getElementById('nudgeCard');
const nudgeCategoryBadge = document.getElementById('nudgeCategoryBadge');
const nudgeItemIcon = document.getElementById('nudgeItemIcon');
const nudgeTrustLine = document.getElementById('nudgeTrustLine');
const nudgeItemName = document.getElementById('nudgeItemName');
const nudgeAddBtn = document.getElementById('nudgeAddBtn');
const nudgeBtnIcon = document.getElementById('nudgeBtnIcon');
const nudgeBtnText = document.getElementById('nudgeBtnText');

const productsGrid = document.getElementById('productsGrid');
const resultsHeading = document.getElementById('resultsHeading');
const resultsCount = document.getElementById('resultsCount');

// Cart Modal Elements
const cartTabBtn = document.getElementById('cartTabBtn');
const cartBadge = document.getElementById('cartBadge');
const cartModal = document.getElementById('cartModal');
const closeCartBtn = document.getElementById('closeCartBtn');
const cartItemsList = document.getElementById('cartItemsList');
const cartTotalPrice = document.getElementById('cartTotalPrice');
const clearCartBtn = document.getElementById('clearCartBtn');
const attrAiCount = document.getElementById('attrAiCount');
const attrSearchCount = document.getElementById('attrSearchCount');

// (API settings modal removed — Groq API key is now server-side only)

// Debug Cockpit Elements
const debugToggleBtn = document.getElementById('debugToggleBtn');
const debugDrawer = document.getElementById('debugDrawer');
const closeDebugBtn = document.getElementById('closeDebugBtn');
const dbgShownCount = document.getElementById('dbgShownCount');
const dbgConvertedCount = document.getElementById('dbgConvertedCount');
const dbgFreqCap = document.getElementById('dbgFreqCap');
const dbgCategoriesList = document.getElementById('dbgCategoriesList');
const dbgConsoleLog = document.getElementById('dbgConsoleLog');

// Application Initialization
document.addEventListener('DOMContentLoaded', () => {
  renderCategoryChips();
  renderFilterPills();
  renderProductsGrid(regularCatalogProducts);
  setupEventListeners();
  sessionEngine.subscribe(renderSessionState);

  sessionEngine.addLog(`[User Active] Default User: ${DEFAULT_USER_ID} (Aarav Sharma)`);
});

// Event Listeners Registration
function setupEventListeners() {
  // 1. Search Bar Focus & Input
  searchInput.addEventListener('input', (e) => {
    const val = e.target.value;
    clearSearchBtn.classList.toggle('hidden', val.length === 0);

    clearTimeout(searchDebounceTimer);
    searchDebounceTimer = setTimeout(() => {
      handleSearchExecution(val);
    }, 300);
  });

  clearSearchBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    searchInput.value = '';
    clearSearchBtn.classList.add('hidden');
    hideNudge();
    resultsHeading.textContent = "All Items";
    renderProductsGrid(regularCatalogProducts);
  });

  backChevron.addEventListener('click', () => {
    searchInput.value = '';
    clearSearchBtn.classList.add('hidden');
    hideNudge();
    resultsHeading.textContent = "All Items";
    renderProductsGrid(regularCatalogProducts);
  });

  // Quick Query Chips (milk, bread, eggs, rice)
  document.querySelectorAll('.term-chip').forEach(chip => {
    chip.addEventListener('click', () => {
      const term = chip.getAttribute('data-term');
      searchInput.value = term;
      clearSearchBtn.classList.remove('hidden');
      handleSearchExecution(term);
    });
  });

  // 2. Core AI Trust Nudge Chip Add to Cart (Attribution: "ai_nudge")
  nudgeAddBtn.addEventListener('click', () => {
    if (!activeNudgeRecommendation || nudgeAddBtn.classList.contains('added')) return;

    sessionEngine.addToCart({
      id: `nudge_${Date.now()}`,
      name: activeNudgeRecommendation.suggested_item,
      category: activeNudgeRecommendation.suggested_category,
      price: activeNudgeRecommendation.price || 45
    }, "ai_nudge");

    // Color-Blind Safe Success State
    nudgeAddBtn.classList.add('added');
    nudgeBtnIcon.textContent = '✓';
    nudgeBtnText.textContent = 'Added ✓';
  });

  // 3. Cart Modal & Tabs
  cartTabBtn.addEventListener('click', () => {
    renderCartDrawer();
    cartModal.classList.remove('hidden');
  });

  closeCartBtn.addEventListener('click', () => {
    cartModal.classList.add('hidden');
  });

  clearCartBtn.addEventListener('click', () => {
    sessionEngine.clearCart();
    renderCartDrawer();
  });

  // 4. Debug Cockpit Toggle
  const resetSessionBtn = document.getElementById('resetSessionBtn');
  if (resetSessionBtn) {
    resetSessionBtn.addEventListener('click', () => {
      sessionEngine.resetSession();
      hideNudge();
    });
  }

  debugToggleBtn.addEventListener('click', () => {
    debugDrawer.classList.toggle('hidden');
  });

  closeDebugBtn.addEventListener('click', () => {
    debugDrawer.classList.add('hidden');
  });
}

// Search Execution & Recommendation Trigger
async function handleSearchExecution(query) {
  const trimmed = query.trim().toLowerCase();

  if (!trimmed) {
    hideNudge();
    resultsHeading.textContent = "All Items";
    renderProductsGrid(regularCatalogProducts);
    return;
  }

  // Filter Catalog Products
  let filtered = regularCatalogProducts.filter(p => 
    p.name.toLowerCase().includes(trimmed) || 
    p.category.toLowerCase().includes(trimmed) ||
    p.term.toLowerCase().includes(trimmed)
  );

  const displayProducts = filtered.length > 0 ? filtered : regularCatalogProducts;
  resultsHeading.textContent = `Search Results for "${query}"`;
  renderProductsGrid(displayProducts);

  // Trigger Core AI Search Trust Nudge with Default User (USER_001)
  if (trimmed.length >= 2) {
    showLoadingShimmer();
    const recommendation = await fetchNudgeRecommendation(trimmed, "", DEFAULT_USER_ID);

    if (recommendation) {
      renderNudgeCard(recommendation);
    } else {
      hideNudge();
    }
  } else {
    hideNudge();
  }
}

// Render Category Chip Rail
function renderCategoryChips() {
  categoryChipRail.innerHTML = categoryChips.map(chip => `
    <div class="cat-chip ${chip.id === activeCategoryFilter ? 'active' : ''}" data-id="${chip.id}">
      <div class="cat-chip-box">
        <span>${chip.icon}</span>
        ${chip.badge ? `<span class="switch-badge">${chip.badge}</span>` : ''}
      </div>
      <span class="cat-chip-label">${chip.name}</span>
    </div>
  `).join('');

  categoryChipRail.querySelectorAll('.cat-chip').forEach(chip => {
    chip.addEventListener('click', () => {
      const id = chip.getAttribute('data-id');
      activeCategoryFilter = id;
      renderCategoryChips();
      
      if (id === 'all') {
        resultsHeading.textContent = "All Items";
        renderProductsGrid(regularCatalogProducts);
      } else {
        const catObj = categoryChips.find(c => c.id === id);
        resultsHeading.textContent = `Category: ${catObj.name}`;
        const filtered = regularCatalogProducts.filter(p => p.category.toLowerCase().includes(catObj.name.toLowerCase().split(' ')[0]));
        renderProductsGrid(filtered.length > 0 ? filtered : regularCatalogProducts);
      }
    });
  });
}

// Render Filter Pills Row
function renderFilterPills() {
  filterPillsRow.innerHTML = filterPills.map(pill => `
    <button class="filter-pill ${activeFilterPills.has(pill.id) ? 'selected' : ''}" data-id="${pill.id}">
      <span>${pill.icon}</span>
      <span>${pill.label}</span>
    </button>
  `).join('');

  filterPillsRow.querySelectorAll('.filter-pill').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-id');
      if (activeFilterPills.has(id)) {
        activeFilterPills.delete(id);
      } else {
        activeFilterPills.add(id);
      }
      renderFilterPills();
    });
  });
}

// Render Core AI Trust Nudge Card
function renderNudgeCard(recommendation) {
  activeNudgeRecommendation = recommendation;

  nudgeCategoryBadge.textContent = recommendation.suggested_category;
  nudgeTrustLine.textContent = recommendation.trust_line;
  nudgeItemName.textContent = recommendation.suggested_item;
  nudgeItemIcon.textContent = recommendation.image || getCategoryEmoji(recommendation.suggested_category);

  nudgeAddBtn.classList.remove('added');
  nudgeBtnIcon.textContent = '➕';
  nudgeBtnText.textContent = 'Add to Cart';

  nudgeSkeleton.classList.add('hidden');
  nudgeCard.classList.remove('hidden');
  nudgeContainer.classList.remove('hidden');
}

function showLoadingShimmer() {
  nudgeContainer.classList.remove('hidden');
  nudgeSkeleton.classList.remove('hidden');
  nudgeCard.classList.add('hidden');
}

function hideNudge() {
  activeNudgeRecommendation = null;
  nudgeContainer.classList.add('hidden');
  nudgeSkeleton.classList.add('hidden');
  nudgeCard.classList.add('hidden');
}

// Render Native Product Grid
function renderProductsGrid(products) {
  resultsCount.textContent = `${products.length} Items`;

  productsGrid.innerHTML = products.map(p => `
    <div class="product-card-native">
      
      <!-- Image Frame & Overlays -->
      <div class="prod-image-frame">
        ${p.badge ? `<span class="top-badge-left">${p.badge}</span>` : ''}
        <div class="bookmark-circle-right" title="Save Item">🔖</div>
        <span>${p.image}</span>
        
        <button class="circular-add-btn" data-id="${p.id}" title="Add to Cart">+</button>
      </div>

      <!-- Delivery ETA Row -->
      <div class="eta-delivery-row">
        <span>⏱️</span>
        <span>${p.eta || '9 MINS'}</span>
      </div>

      <!-- Rating Row -->
      <div class="rating-row">
        <span class="star-glyph">★</span>
        <span class="rating-score">${p.rating || 4.8}</span>
        <span class="review-parens">(${p.countReviews || '12.4k'})</span>
      </div>

      <!-- Name & Attribute Tag -->
      <h4 class="prod-name-clamp">${p.name}</h4>
      ${p.tag ? `<span class="attribute-tag-pill">${p.tag}</span>` : ''}

      <!-- Size / Weight Selector Pills -->
      <div class="weight-selector-row">
        ${(p.sizes || ["400g"]).map((sz, idx) => `
          <button class="size-pill ${idx === 0 ? 'selected' : ''}">${idx === 0 ? '✓ ' : ''}${sz}</button>
        `).join('')}
      </div>

      <!-- Price & Color-Blind Safe Discount Row -->
      <div class="price-discount-row">
        <span class="current-price">₹${p.price}</span>
        ${p.originalPrice ? `<span class="strikethrough-price">₹${p.originalPrice}</span>` : ''}
        ${p.discountText ? `<span class="discount-text-glyph">🏷️ ${p.discountText}</span>` : ''}
      </div>

    </div>
  `).join('');

  // Attach Circular Add Button Click Events (Attribution: "search")
  productsGrid.querySelectorAll('.circular-add-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const prodId = btn.getAttribute('data-id');
      const item = products.find(p => p.id === prodId);
      if (item) {
        sessionEngine.addToCart({
          id: item.id,
          name: item.name,
          category: item.category,
          price: item.price
        }, "search");

        btn.textContent = "✓";
        btn.style.background = "#128807";
        setTimeout(() => { 
          btn.textContent = "+"; 
          btn.style.background = "#1BA0E2";
        }, 1500);
      }
    });
  });
}

// Render Cart Drawer
function renderCartDrawer() {
  const summary = sessionEngine.getCartSummary();

  cartBadge.textContent = summary.totalItems;
  cartTotalPrice.textContent = `₹${summary.totalPrice}`;
  attrAiCount.textContent = `AI Nudge Adds: ${summary.aiNudgeItemsCount}`;
  attrSearchCount.textContent = `Direct Search Adds: ${summary.directSearchItemsCount}`;

  if (summary.items.length === 0) {
    cartItemsList.innerHTML = `<p class="empty-msg" style="text-align:center; color:#6B7280; padding:30px 0;">Your shopping cart is empty.</p>`;
    return;
  }

  cartItemsList.innerHTML = summary.items.map(item => `
    <div class="cart-item-row">
      <div class="cart-item-info">
        <strong style="font-size:13px;">${item.name}</strong>
        <span class="attr-tag ${item.source}" style="margin-top:2px; font-size:10px;">
          ${item.source === 'ai_nudge' ? '🤖 AI Nudge Recommendation' : '🔍 Direct Search Result'}
        </span>
      </div>
      <div>
        <strong>${item.quantity}x ₹${item.price}</strong>
      </div>
    </div>
  `).join('');
}

// Render Debug Cockpit
function renderSessionState(engine) {
  dbgShownCount.textContent = engine.shownCategories.size;
  dbgConvertedCount.textContent = engine.convertedCategories.size;
  dbgFreqCap.textContent = `${engine.sessionNudgeCount}/${engine.maxSessionNudgesCap}`;

  const shownList = Array.from(engine.shownCategories).join(', ');
  const convertedList = Array.from(engine.convertedCategories).join(', ');
  
  const userProfile = userBehaviorProfiles[DEFAULT_USER_ID] || userBehaviorProfiles["USER_001"];
  const realPurchasedList = userProfile ? userProfile.purchased_categories.join(', ') : 'None';

  dbgCategoriesList.innerHTML = `
    <div><strong>Active User:</strong> ${DEFAULT_USER_ID} (Aarav Sharma — Habitual Restocker)</div>
    <div style="margin-top:2px;"><strong>Purchased History:</strong> ${realPurchasedList}</div>
    <div style="margin-top:2px;"><strong>Shown:</strong> ${shownList || 'None'}</div>
    <div style="margin-top:2px;"><strong>Converted:</strong> ${convertedList || 'None'}</div>
  `;

  dbgConsoleLog.innerHTML = engine.logs.map(log => `<div>${escapeHtml(log)}</div>`).join('');
  
  const summary = engine.getCartSummary();
  cartBadge.textContent = summary.totalItems;
}


function getCategoryEmoji(cat) {
  const emojis = {
    "Bakery": "🍞",
    "Personal Care": "🧴",
    "Health & Pharma": "💊",
    "Pet Care": "🐶",
    "Cleaning & Household": "🧹",
    "Groceries & Staples": "🍚",
    "Dairy & Milk": "🥛"
  };
  return emojis[cat] || "🛍️";
}

function escapeHtml(str) {
  return str.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}
