import json
import random
from datetime import datetime, timedelta

CANONICAL_CATEGORIES = [
    "Dairy & Milk",
    "Bakery",
    "Groceries & Staples",
    "Snacks & Beverages",
    "Personal Care",
    "Health & Pharma",
    "Pet Care",
    "Cleaning & Household",
    "Fruits & Vegetables"
]

CATALOG = {
    "Dairy & Milk": [
        {"name": "Amul Taaza Fresh Toned Milk (Pouch)", "brand": "Amul", "price": 27},
        {"name": "Nandini GoodLife Pure Cow Milk (Tetra)", "brand": "Nandini", "price": 54},
        {"name": "Country Delight Pure Farm Cow Milk", "brand": "Country Delight", "price": 38},
        {"name": "Amul Malai Paneer (200g)", "brand": "Amul", "price": 90},
        {"name": "Mother Dairy Set Curd (400g)", "brand": "Mother Dairy", "price": 45}
    ],
    "Bakery": [
        {"name": "Britannia 100% Whole Wheat Sandwich Bread", "brand": "Britannia", "price": 45},
        {"name": "Modern Soft White Sandwich Bread", "brand": "Modern", "price": 35},
        {"name": "Amul Garlic & Herb Butter Toast", "brand": "Amul", "price": 55},
        {"name": "English Oven Multi-Grain Bread", "brand": "English Oven", "price": 55}
    ],
    "Groceries & Staples": [
        {"name": "Fortune Everyday Special Basmati Rice (1kg)", "brand": "Fortune", "price": 115},
        {"name": "India Gate Sona Masoori Rice (5kg)", "brand": "India Gate", "price": 360},
        {"name": "Aashirvaad Shudh Chakki Atta (5kg)", "brand": "Aashirvaad", "price": 245},
        {"name": "Tata Salt Vacuum Evaporated (1kg)", "brand": "Tata", "price": 28},
        {"name": "Fortune Sunlite Sunflower Oil (1L)", "brand": "Fortune", "price": 145}
    ],
    "Snacks & Beverages": [
        {"name": "Lay's India's Magic Masala Potato Chips", "brand": "Lay's", "price": 20},
        {"name": "Kurkure Masala Munch (90g)", "brand": "Kurkure", "price": 20},
        {"name": "Coca-Cola Soft Drink Original Taste (750ml)", "brand": "Coca-Cola", "price": 45},
        {"name": "Haldiram's Nagpur Bhujia Sev", "brand": "Haldiram's", "price": 55},
        {"name": "Cadbury Dairy Milk Silk Chocolate", "brand": "Cadbury", "price": 80}
    ],
    "Personal Care": [
        {"name": "Dove Intense Repair Shampoo (180ml)", "brand": "Dove", "price": 180},
        {"name": "Dettol Original Bathing Soap Bar", "brand": "Dettol", "price": 42},
        {"name": "Colgate MaxFresh Toothpaste (150g)", "brand": "Colgate", "price": 115},
        {"name": "Nivea Soft Light Moisturiser (100ml)", "brand": "Nivea", "price": 195}
    ],
    "Health & Pharma": [
        {"name": "Himalaya Daily Health Multivitamins (60 Tabs)", "brand": "Himalaya", "price": 299},
        {"name": "Dabur Chyawanprash Awaleha (500g)", "brand": "Dabur", "price": 225},
        {"name": "Revital H Daily Health Supplement", "brand": "Revital", "price": 310},
        {"name": "Vicks Vaporub Balm (50g)", "brand": "Vicks", "price": 145}
    ],
    "Pet Care": [
        {"name": "Pedigree Chicken Dry Dog Food (1kg)", "brand": "Pedigree", "price": 340},
        {"name": "Whiskas Chicken Gourmet Cat Food", "brand": "Whiskas", "price": 280},
        {"name": "Meat Up Milk Biscuits for Dogs", "brand": "Meat Up", "price": 150}
    ],
    "Cleaning & Household": [
        {"name": "Surf Excel Matic Liquid Detergent (1L)", "brand": "Surf Excel", "price": 220},
        {"name": "Vim Dishwash Gel Lemon (500ml)", "brand": "Vim", "price": 105},
        {"name": "Colin Glass & Surface Cleaner Spray", "brand": "Colin", "price": 110},
        {"name": "Harpic Power Plus Toilet Cleaner", "brand": "Harpic", "price": 98}
    ],
    "Fruits & Vegetables": [
        {"name": "Fresh Onion (1kg)", "brand": "Instamart Fresh", "price": 35},
        {"name": "Fresh Potato / Aloo (1kg)", "brand": "Instamart Fresh", "price": 30},
        {"name": "Fresh Hybrid Tomato (500g)", "brand": "Instamart Fresh", "price": 25},
        {"name": "Robusta Banana (Pack of 6)", "brand": "Instamart Fresh", "price": 40},
        {"name": "Fresh Shimla Apple (4 pcs)", "brand": "Instamart Fresh", "price": 140}
    ]
}

USER_PROFILES = [
    {"id": "USER_001", "name": "Aarav Sharma", "primary": ["Dairy & Milk", "Groceries & Staples", "Fruits & Vegetables"], "secondary": ["Snacks & Beverages"], "cadence_days": 4},
    {"id": "USER_002", "name": "Priya Patel", "primary": ["Dairy & Milk", "Snacks & Beverages"], "secondary": ["Bakery"], "cadence_days": 3},
    {"id": "USER_003", "name": "Rohan Verma", "primary": ["Fruits & Vegetables", "Health & Pharma"], "secondary": ["Dairy & Milk"], "cadence_days": 5},
    {"id": "USER_004", "name": "Sneha Reddy", "primary": ["Pet Care", "Groceries & Staples", "Dairy & Milk"], "secondary": ["Cleaning & Household"], "cadence_days": 6},
    {"id": "USER_005", "name": "Vikram Malhotra", "primary": ["Snacks & Beverages", "Bakery"], "secondary": ["Dairy & Milk"], "cadence_days": 3},
    {"id": "USER_006", "name": "Ananya Iyer", "primary": ["Personal Care", "Fruits & Vegetables"], "secondary": ["Health & Pharma"], "cadence_days": 7},
    {"id": "USER_007", "name": "Kabir Mehta", "primary": ["Cleaning & Household", "Groceries & Staples"], "secondary": ["Dairy & Milk"], "cadence_days": 8},
    {"id": "USER_008", "name": "Diya Joshi", "primary": ["Dairy & Milk", "Bakery"], "secondary": ["Snacks & Beverages"], "cadence_days": 3},
    {"id": "USER_009", "name": "Arjun Nair", "primary": ["Health & Pharma", "Dairy & Milk"], "secondary": ["Fruits & Vegetables"], "cadence_days": 4},
    {"id": "USER_010", "name": "Neha Gupta", "primary": ["Pet Care", "Snacks & Beverages"], "secondary": ["Groceries & Staples"], "cadence_days": 5},
    {"id": "USER_011", "name": "Siddharth Rao", "primary": ["Groceries & Staples", "Personal Care"], "secondary": ["Cleaning & Household"], "cadence_days": 7},
    {"id": "USER_012", "name": "Kavya Singh", "primary": ["Fruits & Vegetables", "Dairy & Milk"], "secondary": ["Bakery"], "cadence_days": 3},
    {"id": "USER_013", "name": "Aditya Kulkarni", "primary": ["Snacks & Beverages", "Bakery"], "secondary": ["Personal Care"], "cadence_days": 4},
    {"id": "USER_014", "name": "Meera Deshmukh", "primary": ["Groceries & Staples", "Fruits & Vegetables", "Dairy & Milk"], "secondary": ["Cleaning & Household"], "cadence_days": 4},
    {"id": "USER_015", "name": "Varun Bansal", "primary": ["Pet Care", "Health & Pharma"], "secondary": ["Dairy & Milk"], "cadence_days": 5},
    {"id": "USER_016", "name": "Tanvi Saxena", "primary": ["Personal Care", "Snacks & Beverages"], "secondary": ["Bakery"], "cadence_days": 6},
    {"id": "USER_017", "name": "Ishaan Choudhury", "primary": ["Dairy & Milk", "Groceries & Staples"], "secondary": ["Fruits & Vegetables"], "cadence_days": 5},
    {"id": "USER_018", "name": "Riya Sen", "primary": ["Snacks & Beverages", "Pet Care"], "secondary": ["Dairy & Milk"], "cadence_days": 4},
    {"id": "USER_019", "name": "Karan Bhatia", "primary": ["Cleaning & Household", "Groceries & Staples"], "secondary": ["Bakery"], "cadence_days": 7},
    {"id": "USER_020", "name": "Pooja Trivedi", "primary": ["Fruits & Vegetables", "Dairy & Milk", "Bakery"], "secondary": ["Health & Pharma"], "cadence_days": 4}
]

START_DATE = datetime(2026, 2, 1, 8, 0, 0)
END_DATE = datetime(2026, 8, 1, 20, 0, 0)

random.seed(42) # Reproducible

def generate():
    all_order_items = []
    order_seq = 10001
    
    for user in USER_PROFILES:
        curr_date = START_DATE + timedelta(days=random.randint(0, 3))
        
        while curr_date < END_DATE:
            order_id = f"ORD_{order_seq}"
            order_seq += 1
            
            num_items = random.randint(1, 3)
            for _ in range(num_items):
                r = random.random()
                if r < 0.75:
                    cat = random.choice(user["primary"])
                elif r < 0.95 and user["secondary"]:
                    cat = random.choice(user["secondary"])
                else:
                    cat = random.choice(user["primary"] + user["secondary"])
                
                prod = random.choice(CATALOG[cat])
                qty = random.randint(1, 3) if cat in ["Dairy & Milk", "Fruits & Vegetables"] else random.randint(1, 2)
                
                all_order_items.append({
                    "order_id": order_id,
                    "person_id": user["id"],
                    "order_date": curr_date.strftime("%Y-%m-%d"),
                    "product_name": prod["name"],
                    "category": cat,
                    "quantity": qty,
                    "price": prod["price"],
                    "brand": prod["brand"]
                })
            
            gap = max(2, user["cadence_days"] + random.randint(-1, 2))
            curr_date += timedelta(days=gap)
            
    return all_order_items

data = generate()
out_path = r"c:\Users\mbbha\OneDrive\Desktop\Case Study\MVP - AI Search Nudge\src\data\orders.json"
with open(out_path, "w", encoding="utf-8") as f:
    json.dump(data, f, indent=2)

print(f"Successfully generated {len(data)} order items for {len(USER_PROFILES)} users.")
