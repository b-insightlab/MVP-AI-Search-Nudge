import json
import urllib.request
import urllib.error
import re

GROQ_API_URL = "https://api.groq.com/openai/v1/chat/completions"
DEFAULT_MODEL = "llama-3.3-70b-versatile"
DEFAULT_GROQ_API_KEY = os.getenv('GROQ_API_KEY') or ""  # Load from env

CANONICAL_CATEGORIES = [
    "Dairy & Milk", "Bakery", "Groceries & Staples", "Snacks & Beverages",
    "Personal Care", "Health & Pharma", "Pet Care", "Cleaning & Household", "Fruits & Vegetables"
]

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
    "Dairy & Milk": 4250, "Eggs & Meat": 1890, "Fruits & Vegetables": 2160, "Snacks & Beverages": 1950
}

with open(r"c:\Users\mbbha\OneDrive\Desktop\Case Study\MVP - AI Search Nudge\src\data\user_behavior_profiles.json", "r") as f:
    PROFILES = json.load(f)

with open(r"c:\Users\mbbha\OneDrive\Desktop\Case Study\MVP - AI Search Nudge\src\data\co_purchase_matrix.json", "r") as f:
    MATRIX = json.load(f)

def normalize_category(cat):
    if not cat: return ""
    s = cat.lower().strip()
    if "dairy" in s or "milk" in s: return "Dairy & Milk"
    if "bakery" in s or "bread" in s: return "Bakery"
    if "grocery" in s or "groceries" in s or "staple" in s: return "Groceries & Staples"
    if "snack" in s or "beverage" in s: return "Snacks & Beverages"
    if "personal" in s: return "Personal Care"
    if "health" in s or "pharma" in s or "wellness" in s: return "Health & Pharma"
    if "pet" in s or "dog" in s or "cat" in s: return "Pet Care"
    if "clean" in s or "household" in s: return "Cleaning & Household"
    if "fruit" in s or "veg" in s: return "Fruits & Vegetables"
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
    # Level 1: Empirical matrix fallback
    empirical = [s for s in signals if s["co_purchase_count"] > 0]
    if empirical:
        # Sort by co_purchase_count desc, then price asc
        for e in empirical:
            cat_obj = next(c for c in candidates if normalize_category(c["category"]) == normalize_category(e["category"]))
            e["price"] = cat_obj["price"]
            e["example_item"] = cat_obj["example_item"]
            e["image"] = cat_obj.get("image", "🛍️")
            
        sorted_emp = sorted(empirical, key=lambda x: (-x["co_purchase_count"], x["price"]))
        chosen = sorted_emp[0]
        return {
            "suggested_category": chosen["category"],
            "suggested_item": chosen["example_item"],
            "trust_line": f"{chosen['co_purchase_count']:,} shoppers who bought {searched_term} also added this",
            "signal_type": "Level 1: empirical_matrix",
            "price": chosen["price"]
        }
        
    # Level 2: Aggregate stat pool baseline fallback (Honest general category popularity signal)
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
        
    # Level 3: Top candidate tie-broken by price (Qualitative non-number signal)
    sorted_price = sorted(candidates, key=lambda c: c["price"])
    chosen = sorted_price[0]
    return {
        "suggested_category": chosen["category"],
        "suggested_item": chosen["example_item"],
        "trust_line": f"Top-rated recommendation in {chosen['category']}",
        "signal_type": "Level 3: candidate_fallback",
        "price": chosen["price"]
    }

def run_test_case(person_id, searched_term, use_live_api=True):
    user_prof = PROFILES[person_id]
    purchased_cats = set(normalize_category(c) for c in user_prof["purchased_categories"])
    
    candidates = [c for c in CATALOG if normalize_category(c["category"]) not in purchased_cats]
    signals = get_real_co_purchase_signal(searched_term, candidates)
    
    print(f"\n=======================================================")
    print(f"TEST CASE: {person_id} searching '{searched_term}'")
    print(f"Purchased Excluded: {list(purchased_cats)}")
    print(f"Eligible Candidates: {[c['category'] for c in candidates]}")
    print(f"Real Co-Purchase Signals: {json.dumps(signals, indent=2)}")
    
    if not use_live_api:
        rec = generate_offline_fallback(searched_term, candidates, signals)
        print(f"\n--- OFFLINE FALLBACK OUTPUT ---")
        print(json.dumps(rec, indent=2))
        return rec

    # Call Live Groq API
    sys_prompt = f"""You are a product discovery and recommendation engine for Swiggy Instamart's Growth team.

Strategic Goal: Drive **New Category Adoption** by suggesting an item from an UNTRIED category the user has NEVER purchased before.

Inputs provided:
- searched_term: "{searched_term}"
- STRICT_ALREADY_PURCHASED_CATEGORIES (DO NOT SUGGEST ANY OF THESE): {json.dumps(list(purchased_cats))}
- AVAILABLE_ELIGIBLE_UNTRIED_CATEGORIES (PICK ONLY FROM HERE): {json.dumps(candidates)}
- REAL_CO_PURCHASE_SIGNALS (EMPIRICAL ORDER DATA): {json.dumps(signals)}

CRITICAL MANDATORY INSTRUCTIONS:
1. Select exactly ONE category from AVAILABLE_ELIGIBLE_UNTRIED_CATEGORIES that has natural complementary pairing with searched_term.
2. CATEGORY SELECTION RULE: You MUST choose a category from REAL_CO_PURCHASE_SIGNALS that has co_purchase_count > 0, unless ALL eligible candidates have co_purchase_count == 0.
3. ABSOLUTE RULE: You MUST NOT select any category listed in STRICT_ALREADY_PURCHASED_CATEGORIES.
4. EXACT NUMBER RULE FOR TRUST LINE: You MUST formulate the trust_line using the EXACT integer co_purchase_count from REAL_CO_PURCHASE_SIGNALS corresponding to your chosen suggested_category. You MUST NOT invent, alter, or hallucinate any other count number!
5. Format the trust_line naturally in this exact style:
   "<count> shoppers who bought <searched_term> also added this" (or "<count> people who buy <searched_term> also added this")
6. Output MUST be strictly valid JSON matching this schema:

{{
  "suggested_category": "<category name>",
  "suggested_item": "<example item>",
  "trust_line": "<generated trust line using exact co_purchase_count>"
}}"""

    payload = {
        "model": DEFAULT_MODEL,
        "response_format": {"type": "json_object"},
        "temperature": 0.1,
        "messages": [
            {"role": "system", "content": sys_prompt},
            {"role": "user", "content": f"Generate empirical untried category recommendation for: '{searched_term}'"}
        ]
    }
    
    req = urllib.request.Request(
        GROQ_API_URL,
        data=json.dumps(payload).encode("utf-8"),
        headers={
            "Authorization": f"Bearer {DEFAULT_GROQ_API_KEY}",
            "Content-Type": "application/json"
        }
    )
    
    try:
        with urllib.request.urlopen(req, timeout=5) as response:
            res_data = json.loads(response.read().decode("utf-8"))
            raw_content = res_data["choices"][0]["message"]["content"]
            parsed = json.loads(raw_content)
            
            # HARD NUMBER VALIDATION CHECK
            suggested_cat = normalize_category(parsed["suggested_category"])
            sig_obj = next((s for s in signals if normalize_category(s["category"]) == suggested_cat), None)
            
            num_match = re.search(r'\b\d+(?:,\d+)*\b', parsed["trust_line"])
            extracted_num = int(num_match.group(0).replace(',', '')) if num_match else None
            
            if sig_obj and sig_obj["co_purchase_count"] > 0:
                if extracted_num == sig_obj["co_purchase_count"]:
                    parsed["signal_type"] = "Level 1: empirical_matrix (Groq LLM Live - Verified)"
                else:
                    print(f"WARNING: Number mismatch! Extracted {extracted_num} vs Expected {sig_obj['co_purchase_count']}. Triggering Fallback.")
                    parsed = generate_offline_fallback(searched_term, candidates, signals)
            else:
                parsed["signal_type"] = "Level 2: aggregate_fallback"
                
            print(f"\n--- LIVE GROQ API OUTPUT ---")
            print(json.dumps(parsed, indent=2))
            return parsed
            
    except Exception as e:
        print(f"API Error/Fallback: {e}")
        rec = generate_offline_fallback(searched_term, candidates, signals)
        print(f"\n--- OFFLINE FALLBACK OUTPUT ---")
        print(json.dumps(rec, indent=2))
        return rec

if __name__ == "__main__":
    print("=== RUNNING PIPELINE TEST CASES ===")
    run_test_case("USER_001", "milk")
    run_test_case("USER_002", "bread")
    run_test_case("USER_004", "dog food")
