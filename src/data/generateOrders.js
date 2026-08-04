// Script to generate realistic Instamart order history dataset for 20 users over 6 months
import fs from 'fs';
import path from 'path';

const CANONICAL_CATEGORIES = [
  "Dairy & Milk",
  "Bakery",
  "Groceries & Staples",
  "Snacks & Beverages",
  "Personal Care",
  "Health & Pharma",
  "Pet Care",
  "Cleaning & Household",
  "Fruits & Vegetables"
];

const CATALOG = {
  "Dairy & Milk": [
    { name: "Amul Taaza Fresh Toned Milk (Pouch)", brand: "Amul", price: 27 },
    { name: "Nandini GoodLife Pure Cow Milk (Tetra)", brand: "Nandini", price: 54 },
    { name: "Country Delight Pure Farm Cow Milk", brand: "Country Delight", price: 38 },
    { name: "Amul Malai Paneer (200g)", brand: "Amul", price: 90 },
    { name: "Mother Dairy Set Curd (400g)", brand: "Mother Dairy", price: 45 }
  ],
  "Bakery": [
    { name: "Britannia 100% Whole Wheat Sandwich Bread", brand: "Britannia", price: 45 },
    { name: "Modern Soft White Sandwich Bread", brand: "Modern", price: 35 },
    { name: "Amul Garlic & Herb Butter Toast", brand: "Amul", price: 55 },
    { name: "English Oven Multi-Grain Bread", brand: "English Oven", price: 55 }
  ],
  "Groceries & Staples": [
    { name: "Fortune Everyday Special Basmati Rice (1kg)", brand: "Fortune", price: 115 },
    { name: "India Gate Sona Masoori Rice (5kg)", brand: "India Gate", price: 360 },
    { name: "Aashirvaad Shudh Chakki Atta (5kg)", brand: "Aashirvaad", price: 245 },
    { name: "Tata Salt Vacuum Evaporated (1kg)", brand: "Tata", price: 28 },
    { name: "Fortune Sunlite Sunflower Oil (1L)", brand: "Fortune", price: 145 }
  ],
  "Snacks & Beverages": [
    { name: "Lay's India's Magic Masala Potato Chips", brand: "Lay's", price: 20 },
    { name: "Kurkure Masala Munch (90g)", brand: "Kurkure", price: 20 },
    { name: "Coca-Cola Soft Drink Original Taste (750ml)", brand: "Coca-Cola", price: 45 },
    { name: "Haldiram's Nagpur Bhujia Sev", brand: "Haldiram's", price: 55 },
    { name: "Cadbury Dairy Milk Silk Chocolate", brand: "Cadbury", price: 80 }
  ],
  "Personal Care": [
    { name: "Dove Intense Repair Shampoo (180ml)", brand: "Dove", price: 180 },
    { name: "Dettol Original Bathing Soap Bar", brand: "Dettol", price: 42 },
    { name: "Colgate MaxFresh Toothpaste (150g)", brand: "Colgate", price: 115 },
    { name: "Nivea Soft Light Moisturiser (100ml)", brand: "Nivea", price: 195 }
  ],
  "Health & Pharma": [
    { name: "Himalaya Daily Health Multivitamins (60 Tabs)", brand: "Himalaya", price: 299 },
    { name: "Dabur Chyawanprash Awaleha (500g)", brand: "Dabur", price: 225 },
    { name: "Revital H Daily Health Supplement", brand: "Revital", price: 310 },
    { name: "Vicks Vaporub Balm (50g)", brand: "Vicks", price: 145 }
  ],
  "Pet Care": [
    { name: "Pedigree Chicken Dry Dog Food (1kg)", brand: "Pedigree", price: 340 },
    { name: "Whiskas Chicken Gourmet Cat Food", brand: "Whiskas", price: 280 },
    { name: "Meat Up Milk Biscuits for Dogs", brand: "Meat Up", price: 150 }
  ],
  "Cleaning & Household": [
    { name: "Surf Excel Matic Liquid Detergent (1L)", brand: "Surf Excel", price: 220 },
    { name: "Vim Dishwash Gel Lemon (500ml)", brand: "Vim", price: 105 },
    { name: "Colin Glass & Surface Cleaner Spray", brand: "Colin", price: 110 },
    { name: "Harpic Power Plus Toilet Cleaner", brand: "Harpic", price: 98 }
  ],
  "Fruits & Vegetables": [
    { name: "Fresh Onion (1kg)", brand: "Instamart Fresh", price: 35 },
    { name: "Fresh Potato / Aloo (1kg)", brand: "Instamart Fresh", price: 30 },
    { name: "Fresh Hybrid Tomato (500g)", brand: "Instamart Fresh", price: 25 },
    { name: "Robusta Banana (Pack of 6)", brand: "Instamart Fresh", price: 40 },
    { name: "Fresh Shimla Apple (4 pcs)", brand: "Instamart Fresh", price: 140 }
  ]
};

// Define 20 User Archetypes with primary categories (regular), secondary categories (occasional), and untouched
const USER_PROFILES = [
  { id: "USER_001", name: "Aarav Sharma (Groceries & Fresh)", primary: ["Dairy & Milk", "Groceries & Staples", "Fruits & Vegetables"], secondary: ["Snacks & Beverages"], cadenceDays: 4 },
  { id: "USER_002", name: "Priya Patel (Dairy & Snacks Loyal)", primary: ["Dairy & Milk", "Snacks & Beverages"], secondary: ["Bakery"], cadenceDays: 3 },
  { id: "USER_003", name: "Rohan Verma (Produce & Health)", primary: ["Fruits & Vegetables", "Health & Pharma"], secondary: ["Dairy & Milk"], cadenceDays: 5 },
  { id: "USER_004", name: "Sneha Reddy (Pet Owner & Staples)", primary: ["Pet Care", "Groceries & Staples", "Dairy & Milk"], secondary: ["Cleaning & Household"], cadenceDays: 6 },
  { id: "USER_005", name: "Vikram Malhotra (Snack & Beverage Heavy)", primary: ["Snacks & Beverages", "Bakery"], secondary: ["Dairy & Milk"], cadenceDays: 3 },
  { id: "USER_006", name: "Ananya Iyer (Organic & Personal Care)", primary: ["Personal Care", "Fruits & Vegetables"], secondary: ["Health & Pharma"], cadenceDays: 7 },
  { id: "USER_007", name: "Kabir Mehta (Household Restocker)", primary: ["Cleaning & Household", "Groceries & Staples"], secondary: ["Dairy & Milk"], cadenceDays: 8 },
  { id: "USER_008", name: "Diya Joshi (Breakfast Habitual)", primary: ["Dairy & Milk", "Bakery"], secondary: ["Snacks & Beverages"], cadenceDays: 3 },
  { id: "USER_009", name: "Arjun Nair (Fitness & Wellness)", primary: ["Health & Pharma", "Dairy & Milk"], secondary: ["Fruits & Vegetables"], cadenceDays: 4 },
  { id: "USER_010", name: "Neha Gupta (Cat Parent & Snacks)", primary: ["Pet Care", "Snacks & Beverages"], secondary: ["Groceries & Staples"], cadenceDays: 5 },
  { id: "USER_011", name: "Siddharth Rao (Staples & Hygiene)", primary: ["Groceries & Staples", "Personal Care"], secondary: ["Cleaning & Household"], cadenceDays: 7 },
  { id: "USER_012", name: "Kavya Singh (Daily Produce & Dairy)", primary: ["Fruits & Vegetables", "Dairy & Milk"], secondary: ["Bakery"], cadenceDays: 3 },
  { id: "USER_013", name: "Aditya Kulkarni (Late Night Snacker)", primary: ["Snacks & Beverages", "Bakery"], secondary: ["Personal Care"], cadenceDays: 4 },
  { id: "USER_014", name: "Meera Deshmukh (Family Restocker)", primary: ["Groceries & Staples", "Fruits & Vegetables", "Dairy & Milk"], secondary: ["Cleaning & Household"], cadenceDays: 4 },
  { id: "USER_015", name: "Varun Bansal (Dog Owner & Fitness)", primary: ["Pet Care", "Health & Pharma"], secondary: ["Dairy & Milk"], cadenceDays: 5 },
  { id: "USER_016", name: "Tanvi Saxena (Beauty & Personal Care)", primary: ["Personal Care", "Snacks & Beverages"], secondary: ["Bakery"], cadenceDays: 6 },
  { id: "USER_017", name: "Ishaan Choudhury (Minimalist Essentials)", primary: ["Dairy & Milk", "Groceries & Staples"], secondary: ["Fruits & Vegetables"], cadenceDays: 5 },
  { id: "USER_018", name: "Riya Sen (Snacks & Pet Supplies)", primary: ["Snacks & Beverages", "Pet Care"], secondary: ["Dairy & Milk"], cadenceDays: 4 },
  { id: "USER_019", name: "Karan Bhatia (Cleaning & Staples)", primary: ["Cleaning & Household", "Groceries & Staples"], secondary: ["Bakery"], cadenceDays: 7 },
  { id: "USER_020", name: "Pooja Trivedi (Fresh Produce & Dairy)", primary: ["Fruits & Vegetables", "Dairy & Milk", "Bakery"], secondary: ["Health & Pharma"], cadenceDays: 4 }
];

const START_DATE = new Date("2026-02-01T08:00:00Z");
const END_DATE = new Date("2026-08-01T20:00:00Z");

function getRandomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function getRandomElement(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

function generateDataset() {
  const allOrderItems = [];
  let globalOrderSeq = 10001;

  for (const user of USER_PROFILES) {
    let currDate = new Date(START_DATE.getTime() + getRandomInt(0, 3) * 86400000);

    while (currDate < END_DATE) {
      const orderId = `ORD_${globalOrderSeq++}`;
      
      // Determine how many line items in this order (1 to 3 items)
      const numItems = getRandomInt(1, 3);
      
      for (let i = 0; i < numItems; i++) {
        // Pick category based on user preference profile
        const randVal = Math.random();
        let cat;
        if (randVal < 0.75) {
          cat = getRandomElement(user.primary);
        } else if (randVal < 0.95 && user.secondary.length > 0) {
          cat = getRandomElement(user.secondary);
        } else {
          // rare random purchase among primary/secondary
          cat = getRandomElement([...user.primary, ...user.secondary]);
        }

        const prodObj = getRandomElement(CATALOG[cat]);
        const quantity = (cat === "Dairy & Milk" || cat === "Fruits & Vegetables") ? getRandomInt(1, 3) : getRandomInt(1, 2);

        allOrderItems.push({
          order_id: orderId,
          person_id: user.id,
          order_date: currDate.toISOString().split('T')[0],
          product_name: prodObj.name,
          category: cat,
          quantity: quantity,
          price: prodObj.price,
          brand: prodObj.brand
        });
      }

      // Increment date by user's cadence + small random variation (-1 to +2 days)
      const gap = Math.max(2, user.cadenceDays + getRandomInt(-1, 2));
      currDate = new Date(currDate.getTime() + gap * 86400000);
    }
  }

  return allOrderItems;
}

const dataset = generateDataset();
const outputPath = path.join(process.cwd(), 'src', 'data', 'orders.json');

// Ensure directory exists
fs.mkdirSync(path.dirname(outputPath), { recursive: true });
fs.writeFileSync(outputPath, JSON.stringify(dataset, null, 2), 'utf-8');

console.log(`Generated ${dataset.length} order items across 20 users to ${outputPath}`);
