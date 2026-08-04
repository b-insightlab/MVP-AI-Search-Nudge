import json
from datetime import datetime
from collections import defaultdict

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

ANCHOR_DATE = datetime(2026, 8, 2)

def analyze_user_behavior(orders_file):
    with open(orders_file, "r", encoding="utf-8") as f:
        orders = json.load(f)

    # Group by person_id
    user_orders = defaultdict(list)
    for item in orders:
        user_orders[item["person_id"]].append(item)

    user_profiles = {}

    for person_id, items in user_orders.items():
        # Sort items by date
        items_sorted = sorted(items, key=lambda x: x["order_date"])
        
        # 1. Unique orders list
        unique_order_ids = sorted(list(set(x["order_id"] for x in items_sorted)))
        total_orders_count = len(unique_order_ids)

        # Category group dates
        cat_dates = defaultdict(list)
        for item in items_sorted:
            d = datetime.strptime(item["order_date"], "%Y-%m-%d")
            # Only append unique order dates per category
            if d not in cat_dates[item["category"]]:
                cat_dates[item["category"]].append(d)

        # 2. Reorder frequency & Recency per category
        category_reorder_freq = {}
        category_recency = {}
        purchased_categories = sorted(list(cat_dates.keys()))

        for cat in purchased_categories:
            dates = sorted(cat_dates[cat])
            last_date = dates[-1]
            days_since = (ANCHOR_DATE - last_date).days

            # Calculate avg gap if >= 2 orders
            if len(dates) >= 2:
                gaps = [(dates[i] - dates[i-1]).days for i in range(1, len(dates))]
                avg_gap = round(sum(gaps) / len(gaps), 1)
            else:
                avg_gap = None  # Single purchase

            # Recency classification
            if len(dates) >= 5 and days_since <= 14:
                recency_status = "Regular Reorder"
            elif len(dates) >= 2 and days_since <= 30:
                recency_status = "Occasional Reorder"
            elif days_since > 60:
                recency_status = "Tried Once Long Ago"
            else:
                recency_status = "Recent Purchase"

            category_reorder_freq[cat] = {
                "total_orders": len(dates),
                "avg_days_between_orders": avg_gap
            }
            category_recency[cat] = {
                "last_order_date": last_date.strftime("%Y-%m-%d"),
                "days_since_last_order": days_since,
                "status": recency_status
            }

        # 3. Category coverage
        never_touched_categories = [c for c in CANONICAL_CATEGORIES if c not in purchased_categories]

        user_profiles[person_id] = {
            "person_id": person_id,
            "total_items_purchased": len(items),
            "total_unique_orders": total_orders_count,
            "date_range": f"{items_sorted[0]['order_date']} to {items_sorted[-1]['order_date']}",
            "purchased_categories_count": len(purchased_categories),
            "purchased_categories": purchased_categories,
            "never_touched_categories_count": len(never_touched_categories),
            "never_touched_categories": never_touched_categories,
            "category_reorder_frequency": category_reorder_freq,
            "category_recency": category_recency,
            "full_order_history": items_sorted
        }

    return user_profiles

if __name__ == "__main__":
    orders_path = r"c:\Users\mbbha\OneDrive\Desktop\Case Study\MVP - AI Search Nudge\src\data\orders.json"
    profiles = analyze_user_behavior(orders_path)
    
    out_path = r"c:\Users\mbbha\OneDrive\Desktop\Case Study\MVP - AI Search Nudge\src\data\user_behavior_profiles.json"
    with open(out_path, "w", encoding="utf-8") as f:
        # Save profiles without massive redundant full history in summary view if needed, but let's keep full object
        json.dump(profiles, f, indent=2)

    print(f"Computed behavior profiles for {len(profiles)} persons and saved to {out_path}")
