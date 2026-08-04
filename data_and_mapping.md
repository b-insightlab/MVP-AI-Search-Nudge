# Data Models, Canonical Normalization, and AI Generation Architecture — Swiggy Instamart AI Search Nudge MVP

This document details the complete data structures, canonical category normalizers, live AI generation vs pre-curated matrix distinction, and unmapped search term fallback architecture built for the **AI Search Nudge MVP**.

---

## 1. Live LLM Generation vs. Pre-Curated Matrix (Case Study Clarification)

### 🤖 Live API / Groq LLM Mode (Default Active State in MVP)
* **API Endpoint**: Groq Cloud Chat Completions (`https://api.groq.com/openai/v1/chat/completions`)
* **Model**: `llama-3.3-70b-versatile` with JSON Mode (`response_format: { type: "json_object" }`).
* **Execution Trigger**: Triggers a **LIVE API CALL** for **EVERY search query** (both mapped terms like `"milk"`, `"bread"`, `"eggs"`, `"rice"` AND unmapped terms like `"coffee"`, `"yogurt"`, `"chocolate"`).
* **What is Live AI-Generated**:
  1. **`suggested_category`**: Selected dynamically by LLM from `AVAILABLE_ELIGIBLE_UNTRIED_CATEGORIES`.
  2. **`suggested_item`**: Selected/formatted dynamically by LLM.
  3. **`trust_line`**: Generated fresh by LLM in real time (`"<count> people who buy <searched_term> also added this"`).

### ⚙️ Deterministic Offline Fallback Mode (Used ONLY if API key missing or offline)
* **Mapped Terms (`milk`, `bread`, `eggs`, `rice`)**: Looks up `pairingAffinityMatrix` deterministically.
* **Unmapped Terms (`coffee`, `yogurt`, etc.)**: Selects the first available untried category from `candidateCategories`.
* **Trust Line**: Constructed deterministically (`"${count} people who buy ${searchedTerm} also added this"`).

---

## 2. Unmapped Search Term Fallback Architecture

### How Unmapped Terms (`"yogurt"`, `"coffee"`, `"chocolate"`, `"detergent"`) behave:
1. **No Hardcoded Restriction**: The system does NOT restrict LLM calls to pre-curated terms.
2. **Dynamic LLM Reasoning**: The `searched_term` is passed straight into the system prompt payload. The LLM evaluates psychological pairing affinity on the fly for the unmapped term against the candidate list.
3. **Exclusion Guard Enforcement**: Unmapped term recommendations MUST pass `validateNudgeOutput()` before rendering, ensuring categories in the user's purchased history are **100% disqualified**.

### Empirical Verification Results:
* **Query `"coffee"`** (Unmapped):
  * **Selected Untried Category**: `Dairy & Milk` (`Country Delight Organic Cow Milk`).
  * **Generated Trust Line**: *"4,250 people who buy coffee also added this"*.
  * **Exclusion Guard**: Excluded `Groceries & Staples`, `Fruits & Vegetables`, `Snacks & Beverages` (User Persona A history).
  * **Live Log**: `[Groq AI Engine] Querying live LLM (llama-3.3-70b-versatile) for: "coffee"...`

* **Query `"chocolate"`** (Unmapped):
  * **Selected Untried Category**: `Bakery` (`Fresh Whole Wheat Sandwich Bread`).
  * **Generated Trust Line**: *"2,340 people who buy chocolate also added this"*.
  * **Rotation Guard**: Excluded `Dairy & Milk` (shown in previous search).

---

## 3. Canonical Category Normalization Engine

| Raw Input / Query Substring | Canonical Category Key |
|---|---|
| `milk`, `dairy`, `dairy & milk` | **`Dairy & Milk`** |
| `bread`, `bakery`, `bread & bakery` | **`Bakery`** |
| `rice`, `staples`, `groceries & staples` | **`Groceries & Staples`** |
| `chips`, `snacks`, `snacks & beverages` | **`Snacks & Beverages`** |
| `shampoo`, `soap`, `personal care` | **`Personal Care`** |
| `multivitamins`, `pharma`, `wellness` | **`Health & Pharma`** |
| `dog food`, `cat food`, `pet care` | **`Pet Care`** |
| `detergent`, `dishwash`, `cleaning` | **`Cleaning & Household`** |
| `fruits`, `veggies`, `fruits & vegetables` | **`Fruits & Vegetables`** |

---

## 4. User Persona Profiles & Category Exclusion Mapping

### 👤 Persona A: Habitual Grocery Restocker
* **Description**: Orders routine grocery staples reactively.
* **🛑 Already Purchased Categories (STRICTLY EXCLUDED)**: `Groceries & Staples`, `Fruits & Vegetables`, `Snacks & Beverages`
* **🎯 Eligible Untried Categories for Nudge**: `Bakery`, `Personal Care`, `Health & Pharma`, `Pet Care`, `Cleaning & Household`

### 👤 Persona B: Dairy & Snack Loyal Buyer
* **Description**: Orders milk, eggs, and snacks regularly.
* **🛑 Already Purchased Categories (STRICTLY EXCLUDED)**: `Dairy & Milk`, `Snacks & Beverages`, `Eggs & Meat`
* **🎯 Eligible Untried Categories for Nudge**: `Groceries & Staples`, `Bakery`, `Health & Pharma`, `Cleaning & Household`, `Pet Care`

### 👤 Persona C: Fresh Produce & Health Buyer
* **Description**: Orders fresh fruits, vegetables, and pharmacy items.
* **🛑 Already Purchased Categories (STRICTLY EXCLUDED)**: `Fruits & Vegetables`, `Health & Pharma`
* **🎯 Eligible Untried Categories for Nudge**: `Bakery`, `Dairy & Milk`, `Pet Care`, `Cleaning & Household`, `Groceries & Staples`

---

## 5. Strict Category Exclusion Guard Implementation

```typescript
// 1. Build Total Exclusion Set
const purchasedSet = new Set(activePersona.purchasedCategories.map(c => normalizeCategory(c)));
const sessionSet = new Set(sessionEngine.getExcludedCategories().map(c => normalizeCategory(c)));
const masterExcludedSet = new Set([...purchasedSet, ...sessionSet]);

// 2. Filter Candidate Untried Categories
const availableUntriedCategories = untriedCategoriesCatalog.filter(
  item => !masterExcludedSet.has(normalizeCategory(item.category))
);

// 3. Schema & Anti-Hallucination Guard Verification
function validateNudgeOutput(output, validCandidates, masterExcludedSet) {
  const normSuggested = normalizeCategory(output.suggested_category);
  
  // Reject if category is ALREADY PURCHASED or ALREADY SHOWN
  if (masterExcludedSet.has(normSuggested)) return false;
  
  // Verify category belongs to valid eligible untried list
  return validCandidates.map(c => normalizeCategory(c.category)).includes(normSuggested);
}
```
