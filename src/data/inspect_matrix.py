import json

with open(r"c:\Users\mbbha\OneDrive\Desktop\Case Study\MVP - AI Search Nudge\src\data\co_purchase_matrix.json", "r", encoding="utf-8") as f:
    matrix = json.load(f)

print("=== CO-PURCHASE METADATA SUMMARY ===")
print(json.dumps(matrix["metadata"], indent=2))

print("\n=== TOP 3 CO-PURCHASES FOR DAIRY & MILK ===")
print(json.dumps(matrix["top_3_co_purchases"]["Dairy & Milk"], indent=2))

print("\n=== TOP 3 CO-PURCHASES FOR SNACKS & BEVERAGES ===")
print(json.dumps(matrix["top_3_co_purchases"]["Snacks & Beverages"], indent=2))

print("\n=== FULL PAIRING MATRIX ===")
for cat, counts in matrix["co_purchase_counts"].items():
    top_str = ", ".join([f"{k}: {v}" for k, v in list(counts.items())[:3]])
    print(f"- {cat} -> {top_str}")
