import json
import urllib.request

with open("src/data/user_behavior_profiles.json") as f:
    profiles = json.load(f)

with open("src/data/co_purchase_matrix.json") as f:
    matrix = json.load(f)

print("Profiles count:", len(profiles))
print("Matrix categories count:", len(matrix["co_purchase_counts"]))
