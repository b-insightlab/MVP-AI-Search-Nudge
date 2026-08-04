import json
from collections import Counter

with open(r"c:\Users\mbbha\OneDrive\Desktop\Case Study\MVP - AI Search Nudge\src\data\orders.json", "r", encoding="utf-8") as f:
    orders = json.load(f)

with open(r"c:\Users\mbbha\OneDrive\Desktop\Case Study\MVP - AI Search Nudge\src\data\user_behavior_profiles.json", "r", encoding="utf-8") as f:
    profiles = json.load(f)

print("=== SUMMARY METRICS ===")
print("Total Order Line Items:", len(orders))
unique_orders = set(o["order_id"] for o in orders)
unique_persons = set(o["person_id"] for o in orders)
print("Total Unique Orders:", len(unique_orders))
print("Total Unique Persons:", len(unique_persons))

cat_counts = Counter(o["category"] for o in orders)
print("\n=== CATEGORY DISTRIBUTION ===")
for cat, count in cat_counts.most_common():
    print(f"- {cat}: {count} items ({round(count/len(orders)*100, 1)}%)")

print("\n=== SAMPLE 12 ROWS ===")
print(json.dumps(orders[:12], indent=2))

print("\n=== SAMPLE FULL ORDER HISTORY (USER_001) ===")
user1_history = [o for o in orders if o["person_id"] == "USER_001"]
print(f"Total line items for USER_001: {len(user1_history)}")
print(json.dumps(user1_history, indent=2))

print("\n=== SAMPLE BEHAVIOR PROFILES (USER_001, USER_002, USER_004) ===")
sample_keys = ["USER_001", "USER_002", "USER_004"]
sample_prof = {k: {prop: v for prop, v in profiles[k].items() if prop != "full_order_history"} for k in sample_keys}
print(json.dumps(sample_prof, indent=2))
