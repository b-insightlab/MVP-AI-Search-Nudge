// Session State Engine for Swiggy Instamart AI Search Nudge MVP
// Handles Recency/Rotation, Session Frequency Cap, and Cart Attribution Tagging

class SessionStateEngine {
  constructor() {
    this.shownCategories = new Set();        // Categories shown in AI nudges this session
    this.convertedCategories = new Set();    // Categories added to cart from AI nudges this session
    this.shownTerms = new Set();             // Unique search terms nudged (Cap: 1 per unique query)
    this.sessionNudgeCount = 0;             // Total nudges shown in session
    this.maxSessionNudgesCap = 5;            // Soft cap per session
    this.cart = [];                         // Cart items with source attribution
    this.logs = [];                         // Debug log feed
  }

  // --- 1. Rotation & Recency Helpers ---
  getExcludedCategories() {
    return Array.from(new Set([...this.shownCategories, ...this.convertedCategories]));
  }

  markCategoryShown(category) {
    if (category) {
      this.shownCategories.add(category);
      this.addLog(`[Rotation Track] Category '${category}' marked as SHOWN.`);
    }
  }

  markCategoryConverted(category) {
    if (category) {
      this.convertedCategories.add(category);
      this.addLog(`[Conversion Track] Category '${category}' CONVERTED to cart.`);
    }
  }

  // --- 2. Frequency Cap Helpers ---
  canNudgeForTerm(term) {
    const normalizedTerm = term.toLowerCase().trim();
    
    // Cap Check A: Term already nudged in this session
    if (this.shownTerms.has(normalizedTerm)) {
      this.addLog(`[Frequency Cap] Term '${normalizedTerm}' already nudged. Suppressing duplicate nudge.`);
      return false;
    }

    // Cap Check B: Session total nudge limit reached
    if (this.sessionNudgeCount >= this.maxSessionNudgesCap) {
      this.addLog(`[Frequency Cap] Session cap of ${this.maxSessionNudgesCap} nudges reached.`);
      return false;
    }

    return true;
  }

  recordNudgeDisplay(term, category) {
    const normalizedTerm = term.toLowerCase().trim();
    this.shownTerms.add(normalizedTerm);
    this.sessionNudgeCount += 1;
    this.markCategoryShown(category);
    this.addLog(`[Frequency Cap] Nudge recorded for '${normalizedTerm}'. Session Count: ${this.sessionNudgeCount}/${this.maxSessionNudgesCap}`);
  }

  // --- 3. Attribution Tagging & Cart State ---
  addToCart(item, source = "search") {
    // Check if item already in cart
    const existingIndex = this.cart.findIndex(i => i.id === item.id || i.name === item.name);
    
    if (existingIndex >= 0) {
      this.cart[existingIndex].quantity += 1;
    } else {
      this.cart.push({
        id: item.id || `item_${Date.now()}`,
        name: item.name || item.suggested_item,
        category: item.category || item.suggested_category,
        price: item.price || 45,
        quantity: 1,
        source: source // "ai_nudge" vs "search"
      });
    }

    if (source === "ai_nudge") {
      this.markCategoryConverted(item.category || item.suggested_category);
    }

    // Console Logging requirement for Attribution
    console.log(`%c[Attribution Log] Cart Item Added | Source: "${source}" | Item: "${item.name || item.suggested_item}" | Category: "${item.category || item.suggested_category}"`, 
      source === "ai_nudge" ? "color: #00B259; font-weight: bold;" : "color: #FC8019; font-weight: bold;");

    this.addLog(`[Attribution] Added to Cart (source: ${source}) -> "${item.name || item.suggested_item}"`);
    this.notifyListeners();
  }

  getCartSummary() {
    const totalItems = this.cart.reduce((sum, item) => sum + item.quantity, 0);
    const totalPrice = this.cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const aiNudgeItemsCount = this.cart.filter(i => i.source === "ai_nudge").reduce((sum, i) => sum + i.quantity, 0);
    const directSearchItemsCount = this.cart.filter(i => i.source === "search").reduce((sum, i) => sum + i.quantity, 0);

    return {
      items: this.cart,
      totalItems,
      totalPrice,
      aiNudgeItemsCount,
      directSearchItemsCount
    };
  }

  clearCart() {
    this.cart = [];
    this.addLog(`[Cart] Cart cleared.`);
    this.notifyListeners();
  }

  resetSession() {
    this.shownCategories.clear();
    this.convertedCategories.clear();
    this.shownTerms.clear();
    this.sessionNudgeCount = 0;
    this.addLog(`[Session Engine] Session state & frequency caps reset.`);
    this.notifyListeners();
  }

  // --- Debug Logger ---
  addLog(msg) {
    const timestamp = new Date().toLocaleTimeString();
    this.logs.unshift(`[${timestamp}] ${msg}`);
    if (this.logs.length > 50) this.logs.pop();
    this.notifyListeners();
  }

  // Listener pattern for UI reactivity
  listeners = [];
  subscribe(callback) {
    this.listeners.push(callback);
  }
  notifyListeners() {
    this.listeners.forEach(cb => cb(this));
  }
}

export const sessionEngine = new SessionStateEngine();
