import json
from collections import defaultdict
from itertools import combinations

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

def build_co_purchase_matrix(orders_file):
    with open(orders_file, "r", encoding="utf-8") as f:
        orders = json.load(f)

    # 1. Group items by order_id to find unique categories per order
    order_categories = defaultdict(set)
    for item in orders:
        order_categories[item["order_id"]].add(item["category"])

    # 2. Count pairwise category co-occurrences across orders
    co_occurrence_counts = defaultdict(lambda: defaultdict(int))
    total_multi_item_orders = 0

    for order_id, cats in order_categories.items():
        cat_list = list(cats)
        if len(cat_list) > 1:
            total_multi_item_orders += 1
            for cat1, cat2 in combinations(cat_list, 2):
                co_occurrence_counts[cat1][cat2] += 1
                co_occurrence_counts[cat2][cat1] += 1

    # 3. Build full matrix structure + top 3 pairings per category
    matrix_output = {
        "metadata": {
            "total_orders_analyzed": len(order_categories),
            "multi_category_orders": total_multi_item_orders,
            "single_category_orders": len(order_categories) - total_multi_item_orders
        },
        "co_purchase_counts": {},
        "top_3_co_purchases": {}
    }

    for cat in CANONICAL_CATEGORIES:
        counts_for_cat = dict(co_occurrence_counts[cat])
        
        # Ensure all canonical categories exist in the inner dictionary
        for other_cat in CANONICAL_CATEGORIES:
            if other_cat != cat and other_cat not in counts_for_cat:
                counts_for_cat[other_cat] = 0

        # Sort by co-purchase count descending
        sorted_pairings = sorted(
            counts_for_cat.items(),
            key=lambda item: item[1],
            reverse=True
        )

        matrix_output["co_purchase_counts"][cat] = dict(sorted_pairings)
        matrix_output["top_3_co_purchases"][cat] = [
            {"category": item[0], "co_purchase_count": item[1]}
            for item in sorted_pairings[:3]
        ]

    return matrix_output

if __name__ == "__main__":
    orders_path = r"c:\Users\mbbha\OneDrive\Desktop\Case Study\MVP - AI Search Nudge\src\data\orders.json"
    matrix = build_co_purchase_matrix(orders_path)

    out_path = r"c:\Users\mbbha\OneDrive\Desktop\Case Study\MVP - AI Search Nudge\src\data\co_purchase_matrix.json"
    with open(out_path, "w", encoding="utf-8") as f:
        json.dump(matrix, f, indent=2)

    print(f"Co-purchase affinity matrix successfully computed and saved to {out_path}")
