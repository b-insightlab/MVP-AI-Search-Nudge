// User Profiles, Canonical Category Mapping, and Co-Purchase Data Store for Swiggy Instamart AI Search Nudge MVP

// CANONICAL CATEGORY NORMALIZER
export function normalizeCategory(catName) {
  if (!catName) return "";
  const s = catName.toLowerCase().trim();
  if (s.includes("dairy") || s.includes("milk") || s.includes("curd") || s.includes("paneer") || s.includes("yogurt") || s.includes("cheese") || s.includes("butter")) return "Dairy & Milk";
  if (s.includes("bakery") || s.includes("bread") || s.includes("toast") || s.includes("bun") || s.includes("pav")) return "Bakery";
  if (s.includes("grocery") || s.includes("groceries") || s.includes("staple") || s.includes("atta") || s.includes("rice") || s.includes("oil") || s.includes("dal") || s.includes("salt") || s.includes("sugar")) return "Groceries & Staples";
  if (s.includes("snack") || s.includes("beverage") || s.includes("chip") || s.includes("biscuit") || s.includes("chocolate") || s.includes("coke") || s.includes("drink") || s.includes("tea") || s.includes("coffee")) return "Snacks & Beverages";
  if (s.includes("personal") || s.includes("shampoo") || s.includes("soap") || s.includes("paste") || s.includes("lotion")) return "Personal Care";
  if (s.includes("health") || s.includes("pharma") || s.includes("wellness") || s.includes("vitamin") || s.includes("balm") || s.includes("medicine")) return "Health & Pharma";
  if (s.includes("pet") || s.includes("dog") || s.includes("cat") || s.includes("whiskas") || s.includes("pedigree")) return "Pet Care";
  if (s.includes("clean") || s.includes("household") || s.includes("detergent") || s.includes("dishwash") || s.includes("harpic")) return "Cleaning & Household";
  if (s.includes("fruit") || s.includes("veg") || s.includes("onion") || s.includes("potato") || s.includes("aloo") || s.includes("tomato") || s.includes("banana") || s.includes("apple")) return "Fruits & Vegetables";
  return catName.trim();
}

// 1. DYNAMIC USER PERSONAS WITH CANONICAL PURCHASED CATEGORIES
export const userPersonas = [
  {
    id: "persona_a",
    name: "Persona A: Habitual Grocery Restocker",
    age: "24",
    behavior: "Orders staple groceries reactively. Has ALREADY purchased Groceries, Fruits & Veggies, Snacks. CANNOT recommend those!",
    purchasedCategories: ["Groceries & Staples", "Fruits & Vegetables", "Snacks & Beverages"],
    untriedCategories: [
      { category: "Bakery", example_item: "Fresh Whole Wheat Sandwich Bread (400g)", price: 45, image: "🍞" },
      { category: "Personal Care", example_item: "Dove Intense Repair Shampoo (180ml)", price: 180, image: "🧴" },
      { category: "Health & Pharma", example_item: "Himalaya Daily Health Multivitamins (60 Tabs)", price: 299, image: "💊" },
      { category: "Pet Care", example_item: "Pedigree Chicken Dry Dog Food (1kg)", price: 340, image: "🐶" },
      { category: "Cleaning & Household", example_item: "Surf Excel Matic Liquid Detergent (1L)", price: 220, image: "🧹" }
    ]
  },
  {
    id: "persona_b",
    name: "Persona B: Dairy & Snack Loyal Buyer",
    age: "25",
    behavior: "Buys Dairy & Milk, Snacks, and Eggs regularly. Has ALREADY purchased Dairy, Snacks, Eggs. CANNOT recommend those!",
    purchasedCategories: ["Dairy & Milk", "Snacks & Beverages", "Eggs & Meat"],
    untriedCategories: [
      { category: "Groceries & Staples", example_item: "Fortune Everyday Special Basmati Rice (1kg)", price: 115, image: "🍚" },
      { category: "Bakery", example_item: "Amul Garlic & Herb Butter Toast", price: 55, image: "🍞" },
      { category: "Health & Pharma", example_item: "Himalaya Daily Health Multivitamins", price: 299, image: "💊" },
      { category: "Cleaning & Household", example_item: "Vim Dishwash Gel Lemon (500ml)", price: 105, image: "🧹" },
      { category: "Pet Care", example_item: "Pedigree Chicken Dry Dog Food", price: 340, image: "🐶" }
    ]
  },
  {
    id: "persona_c",
    name: "Persona C: Fresh Produce & Health Buyer",
    age: "23",
    behavior: "Buys Fruits, Vegetables, & Health/Pharma. Has ALREADY purchased Fruits & Veggies, Health. CANNOT recommend those!",
    purchasedCategories: ["Fruits & Vegetables", "Health & Pharma"],
    untriedCategories: [
      { category: "Bakery", example_item: "Britannia Multigrain Brown Bread", price: 50, image: "🍞" },
      { category: "Dairy & Milk", example_item: "Country Delight Organic Cow Milk", price: 38, image: "🥛" },
      { category: "Pet Care", example_item: "Whiskas Chicken Gourmet Cat Food", price: 280, image: "🐱" },
      { category: "Cleaning & Household", example_item: "Colin Glass Cleaner Spray", price: 110, image: "🧹" },
      { category: "Groceries & Staples", example_item: "India Gate Sona Masoori Rice (5kg)", price: 360, image: "🍚" }
    ]
  }
];

// Active Persona (Default: Persona A)
export let activePersona = userPersonas[0];

export function setActivePersonaById(id) {
  const found = userPersonas.find(p => p.id === id);
  if (found) {
    activePersona = found;
    return found;
  }
  return activePersona;
}

// Full Master Untried Catalog for fallback evaluation
export const untriedCategoriesCatalog = [
  { category: "Bakery", example_item: "Fresh Whole Wheat Sandwich Bread (400g)", price: 45, image: "🍞" },
  { category: "Personal Care", example_item: "Dove Intense Repair Shampoo (180ml)", price: 180, image: "🧴" },
  { category: "Health & Pharma", example_item: "Himalaya Daily Health Multivitamins (60 Tabs)", price: 299, image: "💊" },
  { category: "Pet Care", example_item: "Pedigree Chicken Dry Dog Food (1kg)", price: 340, image: "🐶" },
  { category: "Cleaning & Household", example_item: "Surf Excel Matic Liquid Detergent (1L)", price: 220, image: "🧹" },
  { category: "Groceries & Staples", example_item: "Fortune Everyday Special Basmati Rice (1kg)", price: 115, image: "🍚" },
  { category: "Dairy & Milk", example_item: "Country Delight Organic Cow Milk (500ml)", price: 38, image: "🥛" }
];

// 2. PSYCHOLOGICAL CO-PURCHASE AGGREGATE STAT POOL
export const aggregateStatPool = {
  "Bakery": 2340,
  "Personal Care": 1180,
  "Health & Pharma": 640,
  "Pet Care": 490,
  "Cleaning & Household": 820,
  "Groceries & Staples": 3120,
  "Dairy & Milk": 4250,
  "Eggs & Meat": 1890
};

// 3. PSYCHOLOGICAL PAIRING MATRIX
export const pairingAffinityMatrix = {
  "milk": [
    { targetCategory: "Bakery", item: "Fresh Whole Wheat Sandwich Bread (400g)", defaultCount: 2340 },
    { targetCategory: "Health & Pharma", item: "Himalaya Daily Health Multivitamins", defaultCount: 640 },
    { targetCategory: "Personal Care", item: "Dove Intense Repair Shampoo", defaultCount: 1180 },
    { targetCategory: "Cleaning & Household", item: "Surf Excel Matic Liquid Detergent", defaultCount: 820 }
  ],
  "bread": [
    { targetCategory: "Cleaning & Household", item: "Surf Excel Matic Liquid Detergent (1L)", defaultCount: 820 },
    { targetCategory: "Personal Care", item: "Dove Intense Repair Shampoo (180ml)", defaultCount: 1180 },
    { targetCategory: "Health & Pharma", item: "Himalaya Daily Health Multivitamins", defaultCount: 640 },
    { targetCategory: "Pet Care", item: "Pedigree Chicken Dry Dog Food", defaultCount: 490 }
  ],
  "eggs": [
    { targetCategory: "Health & Pharma", item: "Himalaya Daily Health Multivitamins", defaultCount: 890 },
    { targetCategory: "Bakery", item: "Fresh Whole Wheat Sandwich Bread", defaultCount: 3120 },
    { targetCategory: "Cleaning & Household", item: "Vim Dishwash Gel Lemon", defaultCount: 950 },
    { targetCategory: "Personal Care", item: "Dove Intense Repair Shampoo", defaultCount: 1180 }
  ],
  "rice": [
    { targetCategory: "Pet Care", item: "Pedigree Chicken Dry Dog Food (1kg)", defaultCount: 490 },
    { targetCategory: "Health & Pharma", item: "Himalaya Daily Health Multivitamins", defaultCount: 780 },
    { targetCategory: "Cleaning & Household", item: "Surf Excel Matic Liquid Detergent", defaultCount: 1450 },
    { targetCategory: "Personal Care", item: "Dove Intense Repair Shampoo", defaultCount: 1180 }
  ]
};

// 4. REGULAR CATALOG PRODUCTS (Search results grid items)
export const regularCatalogProducts = [
  {
    id: "p1",
    name: "Amul Taaza Fresh Toned Milk (Pouch)",
    category: "Dairy & Milk",
    price: 27,
    originalPrice: 28,
    discountText: "-3% OFF",
    rating: 4.8,
    countReviews: "12.4k",
    eta: "9 MINS",
    image: "🥛",
    term: "milk",
    badge: "BUY AGAIN",
    tag: "Pasteurised",
    sizes: ["500 ml", "1 L"]
  },
  {
    id: "p2",
    name: "Nandini GoodLife Pure Cow Milk (Tetra)",
    category: "Dairy & Milk",
    price: 54,
    originalPrice: 58,
    discountText: "-7% OFF",
    rating: 4.7,
    countReviews: "8.9k",
    eta: "10 MINS",
    image: "🥛",
    term: "milk",
    badge: "BESTSELLER",
    tag: "Zero Preservatives",
    sizes: ["500 ml", "1 L"]
  },
  {
    id: "p3",
    name: "Country Delight Pure Farm Cow Milk",
    category: "Dairy & Milk",
    price: 38,
    originalPrice: 42,
    discountText: "-10% OFF",
    rating: 4.9,
    countReviews: "4.5k",
    eta: "8 MINS",
    image: "🥛",
    term: "milk",
    badge: "TOP RATED",
    tag: "Direct Farm",
    sizes: ["500 ml"]
  },
  {
    id: "p4",
    name: "Britannia 100% Whole Wheat Sandwich Bread",
    category: "Bakery",
    price: 45,
    originalPrice: 52,
    discountText: "-13% OFF",
    rating: 4.6,
    countReviews: "9.2k",
    eta: "9 MINS",
    image: "🍞",
    term: "bread",
    badge: "BUY AGAIN",
    tag: "No Maida",
    sizes: ["400g"]
  },
  {
    id: "p5",
    name: "Modern Soft White Sandwich Bread",
    category: "Bakery",
    price: 35,
    originalPrice: 40,
    discountText: "-12% OFF",
    rating: 4.4,
    countReviews: "3.1k",
    eta: "11 MINS",
    image: "🍞",
    term: "bread",
    badge: "VALUE PACK",
    tag: "Soft & Fresh",
    sizes: ["400g"]
  },
  {
    id: "p6",
    name: "Farm Fresh Table Eggs (Pack of 6)",
    category: "Eggs & Meat",
    price: 48,
    originalPrice: 55,
    discountText: "-12% OFF",
    rating: 4.8,
    countReviews: "15.4k",
    eta: "9 MINS",
    image: "🥚",
    term: "eggs",
    badge: "BESTSELLER",
    tag: "High Protein",
    sizes: ["6 Pack", "12 Pack"]
  },
  {
    id: "p7",
    name: "EGGOZ Organic Brown Protein Eggs",
    category: "Eggs & Meat",
    price: 75,
    originalPrice: 85,
    discountText: "-11% OFF",
    rating: 4.9,
    countReviews: "6.2k",
    eta: "10 MINS",
    image: "🥚",
    term: "eggs",
    badge: "ORGANIC",
    tag: "UV Sanitized",
    sizes: ["6 Pack"]
  },
  {
    id: "p8",
    name: "India Gate Sona Masoori Premium Rice",
    category: "Groceries & Staples",
    price: 360,
    originalPrice: 420,
    discountText: "-14% OFF",
    rating: 4.7,
    countReviews: "8.1k",
    eta: "12 MINS",
    image: "🍚",
    term: "rice",
    badge: "FAMILY PACK",
    tag: "Aged 1 Year",
    sizes: ["1 kg", "5 kg"]
  },
  {
    id: "p9",
    name: "Fortune Everyday Special Basmati Rice",
    category: "Groceries & Staples",
    price: 115,
    originalPrice: 135,
    discountText: "-15% OFF",
    rating: 4.6,
    countReviews: "4.3k",
    eta: "10 MINS",
    image: "🍚",
    term: "rice",
    badge: "POPULAR",
    tag: "Long Grain",
    sizes: ["1 kg"]
  }
];

export const categoryChips = [
  { id: "all", name: "All Items", icon: "🛍️", active: true },
  { id: "dairy", name: "Dairy & Milk", icon: "🥛", badge: "FRESH" },
  { id: "bakery", name: "Bakery", icon: "🍞", badge: "SWITCH" },
  { id: "eggs", name: "Eggs & Meat", icon: "🥚" },
  { id: "personal", name: "Personal Care", icon: "🧴" },
  { id: "pharma", name: "Health & Pharma", icon: "💊", badge: "SWITCH" },
  { id: "pet", name: "Pet Care", icon: "🐶" }
];

export const filterPills = [
  { id: "sort", label: "Sort By ⌄", icon: "⚙️" },
  { id: "fresh", label: "Fresh Daily", icon: "🌱" },
  { id: "price_drop", label: "Price Drop", icon: "🏷️" },
  { id: "rated", label: "4.0+ Rating", icon: "⭐" },
  { id: "fast", label: "Under 10 Mins", icon: "⚡" }
];
