import json

with open("src/data/user_behavior_profiles.json") as f:
    profiles = json.load(f)

with open("src/data/co_purchase_matrix.json") as f:
    matrix = json.load(f)

user1 = profiles["USER_001"]
print("USER_001 Purchased Categories:", user1["purchased_categories"])
print("USER_001 Never Touched Categories:", user1["never_touched_categories"])
