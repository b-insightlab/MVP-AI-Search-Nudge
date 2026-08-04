import json
import urllib.request
import urllib.error
import re
from datetime import datetime

GROQ_API_URL = "https://api.groq.com/openai/v1/chat/completions"
DEFAULT_MODEL = "llama-3.3-70b-versatile"
DEFAULT_GROQ_API_KEY = os.getenv('GROQ_API_KEY') or ""  # Load from env

CATALOG = [
    {"category": "Bakery", "example_item": "Fresh Whole Wheat Sandwich Bread (400g)", "price": 45, "image": "🍞"},
    {"category": "Personal Care", "example_item": "Dove Intense Repair Shampoo (180ml)", "price": 180, "image": "🧴"},
    {"category": "Health & Pharma", "example_item": "Himalaya Daily Health Multivitamins (60 Tabs)", "price": 299, "image": "💊"},
    {"category": "Pet Care", "example_item": "Pedigree Chicken Dry Dog Food (1kg)", "price": 340, "image": "🐶"},
    {"category": "Cleaning & Household", "example_item": "Surf Excel Matic Liquid Detergent (1L)", "price": 220, "image": "🧹"},
    {"category": "Groceries & Staples", "example_item": "Fortune Everyday Special Basmati Rice (1kg)", "price": 115, "image": "🍚"},
    {"category": "Dairy & Milk", "example_item": "Country Delight Organic Cow Milk (500ml)", "price": 38, "image": "🥛"},
    {"category": "Fruits & Vegetables", "example_item": "Fresh Onion (1kg)", "price": 35, "image": "🧅"},
    {"category": "Snacks & Beverages", "example_item": "Lay's India's Magic Masala Potato Chips", "price": 20, "image": "🍟"}
]

AGGREGATE_STAT_POOL = {
    "Bakery": 2340, "Personal Care": 1180, "Health & Pharma": 640,
    "Pet Care": 490, "Cleaning & Household": 820, "Groceries & Staples": 3120,
    "Dairy & Milk": 4250, "Fruits & Vegetables": 2160, "Snacks & Beverages": 1950
}

with open(r"c:\Users\mbbha\OneDrive\Desktop\Case Study\MVP - AI Search Nudge\src\data\user_behavior_profiles.json", "r") as f:
    PROFILES = json.load(f)

with open(r"c:\Users\mbbha\OneDrive\Desktop\Case Study\MVP - AI Search Nudge\src\data\co_purchase_matrix.json", "r") as f:
    MATRIX = json.load(f)

def normalize_category(cat):
    if not cat: return ""
    s = cat.lower().strip()
    if "dairy" in s or "milk" in s or "curd" in s or "paneer" in s or "yogurt" in s or "cheese" in s or "butter" in s: return "Dairy & Milk"
    if "bakery" in s or "bread" in s or "toast" in s or "bun" in s or "pav" in s: return "Bakery"
    if "grocery" in s or "groceries" in s or "staple" in s or "atta" in s or "rice" in s or "oil" in s or "dal" in s or "salt" in s or "sugar" in s: return "Groceries & Staples"
    if "snack" in s or "beverage" in s or "chip" in s or "biscuit" in s or "chocolate" in s or "coke" in s or "drink" in s or "tea" in s or "coffee" in s: return "Snacks & Beverages"
    if "personal" in s or "shampoo" in s or "soap" in s or "paste" in s or "lotion" in s: return "Personal Care"
    if "health" in s or "pharma" in s or "wellness" in s or "vitamin" in s or "balm" in s or "medicine" in s: return "Health & Pharma"
    if "pet" in s or "dog" in s or "cat" in s or "whiskas" in s or "pedigree" in s: return "Pet Care"
    if "clean" in s or "household" in s or "detergent" in s or "dishwash" in s or "harpic" in s: return "Cleaning & Household"
    if "fruit" in s or "veg" in s or "onion" in s or "potato" in s or "aloo" in s or "tomato" in s or "banana" in s or "apple" in s: return "Fruits & Vegetables"
    return cat.strip()

def get_real_co_purchase_signal(searched_term, candidates):
    searched_cat = normalize_category(searched_term)
    counts_map = MATRIX["co_purchase_counts"].get(searched_cat, {})
    
    signals = []
    for c in candidates:
        norm_c = normalize_category(c["category"])
        cnt = counts_map.get(norm_c, 0)
        signals.append({
            "category": c["category"],
            "example_item": c["example_item"],
            "co_purchase_count": cnt,
            "signal_source": "empirical_order_history" if cnt > 0 else "none"
        })
    return signals

def generate_offline_fallback(searched_term, candidates, signals):
    if not candidates:
        return None

    # Level 1: Empirical matrix fallback
    empirical = [s for s in signals if s["co_purchase_count"] > 0]
    if empirical:
        for e in empirical:
            cat_obj = next(c for c in candidates if normalize_category(c["category"]) == normalize_category(e["category"]))
            e["price"] = cat_obj["price"]
            e["example_item"] = cat_obj["example_item"]
            
        sorted_emp = sorted(empirical, key=lambda x: (-x["co_purchase_count"], x["price"]))
        chosen = sorted_emp[0]
        return {
            "suggested_category": chosen["category"],
            "suggested_item": chosen["example_item"],
            "trust_line": f"{chosen['co_purchase_count']:,} shoppers who bought {searched_term} also added this",
            "signal_type": "Level 1: empirical_matrix",
            "price": chosen["price"]
        }
        
    # Level 2: Aggregate stat pool baseline fallback
    sorted_agg = sorted(candidates, key=lambda c: (-AGGREGATE_STAT_POOL.get(c["category"], 0), c["price"]))
    if sorted_agg:
        chosen = sorted_agg[0]
        cnt = AGGREGATE_STAT_POOL.get(chosen["category"], 1850)
        return {
            "suggested_category": chosen["category"],
            "suggested_item": chosen["example_item"],
            "trust_line": f"{cnt:,}+ orders included {chosen['category']} on Instamart recently",
            "signal_type": "Level 2: aggregate_fallback",
            "price": chosen["price"]
        }
        
    # Level 3: Top candidate tie-broken by price
    sorted_price = sorted(candidates, key=lambda c: c["price"])
    chosen = sorted_price[0]
    return {
        "suggested_category": chosen["category"],
        "suggested_item": chosen["example_item"],
        "trust_line": f"Top-rated recommendation in {chosen['category']}",
        "signal_type": "Level 3: candidate_fallback",
        "price": chosen["price"]
    }

def run_user_test(person_id, test_query):
    user_prof = PROFILES[person_id]
    purchased_cats = set(normalize_category(c) for c in user_prof["purchased_categories"])
    
    candidates = [c for c in CATALOG if normalize_category(c["category"]) not in purchased_cats]
    signals = get_real_co_purchase_signal(test_query, candidates)
    
    rec = generate_offline_fallback(test_query, candidates, signals)
    
    return {
        "person_id": person_id,
        "query": test_query,
        "purchased_count": len(purchased_cats),
        "untried_count": len(candidates),
        "purchased_categories": sorted(list(purchased_cats)),
        "recommendation": rec
    }

if __name__ == "__main__":
    test_queries = {
        "USER_001": "milk",
        "USER_002": "bread",
        "USER_003": "apples",
        "USER_004": "dog food",
        "USER_005": "chips",
        "USER_006": "shampoo",
        "USER_007": "detergent",
        "USER_008": "milk",
        "USER_009": "multivitamins",
        "USER_010": "cat food",
        "USER_011": "rice",
        "USER_012": "tomatoes",
        "USER_013": "chocolate",
        "USER_014": "atta",
        "USER_015": "dog food",
        "USER_016": "soap",
        "USER_017": "milk",
        "USER_018": "chips",
        "USER_019": "dishwash",
        "USER_020": "banana"
    }

    results = []
    print("=== FULL REGRESSION TEST RESULTS FOR ALL 20 USERS ===")
    for pid in sorted(PROFILES.keys()):
        query = test_queries.get(pid, "milk")
        res = run_user_test(pid, query)
        results.append(res)
        
        rec = res["recommendation"]
        print(f"\nUser {pid} | Search: '{query}'")
        print(f"  Purchased Excluded ({res['purchased_count']}): {res['purchased_categories']}")
        print(f"  Untried Candidates ({res['untried_count']})")
        if rec:
            print(f"  Rendered -> Category: '{rec['suggested_category']}', Item: '{rec['suggested_item']}', Trust Line: '{rec['trust_line']}' ({rec['signal_type']})")
        else:
            print(f"  NO ELIGIBLE CANDIDATES (All categories purchased!)")
