import json

with open(r"c:\Users\mbbha\OneDrive\Desktop\Case Study\MVP - AI Search Nudge\src\data\co_purchase_matrix.json", "r", encoding="utf-8") as f:
    matrix = json.load(f)

with open(r"c:\Users\mbbha\OneDrive\Desktop\Case Study\MVP - AI Search Nudge\src\data\user_behavior_profiles.json", "r", encoding="utf-8") as f:
    profiles = json.load(f)

with open(r"c:\Users\mbbha\OneDrive\Desktop\Case Study\MVP - AI Search Nudge\src\data\coPurchaseMatrixData.js", "w", encoding="utf-8") as f:
    f.write(f"export const coPurchaseMatrix = {json.dumps(matrix, indent=2)};\n")

with open(r"c:\Users\mbbha\OneDrive\Desktop\Case Study\MVP - AI Search Nudge\src\data\userBehaviorProfilesData.js", "w", encoding="utf-8") as f:
    f.write(f"export const userBehaviorProfiles = {json.dumps(profiles, indent=2)};\n")

print("Exported coPurchaseMatrixData.js and userBehaviorProfilesData.js")
