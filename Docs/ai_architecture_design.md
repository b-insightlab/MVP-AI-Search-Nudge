# AI Architecture Specification: Dynamic Behavioral Recommendation & Real Co-Purchase Grounding Pipeline

This document defines the technical architecture for integrating derived person-level order behavior and **empirical co-purchase affinity statistics** into the **Swiggy Instamart AI Search Nudge MVP**.

---

## 1. System Integration: Grounded Co-Purchase Signals

### Previous State (LLM Invented Counts):
Previously, the LLM generated social-proof trust numbers dynamically or relied on ungrounded placeholders.

### Updated State (Empirical Co-Purchase Matrix Grounding):
We process [orders.json](file:///c:/Users/mbbha/OneDrive/Desktop/Case%20Study/MVP%20-%20AI%20Search%20Nudge/src/data/orders.json) across 745 orders to construct [co_purchase_matrix.json](file:///c:/Users/mbbha/OneDrive/Desktop/Case%20Study/MVP%20-%20AI%20Search%20Nudge/src/data/co_purchase_matrix.json). The Context Payload Builder extracts real co-purchase counts for the user's `unexplored_categories_catalog` based on their searched category and passes this as `real_co_purchase_signal`.

```mermaid
graph TD
    A["Raw Order History (orders.json)"] -->|Offline Co-Purchase Mining| B["Co-Purchase Matrix (co_purchase_matrix.json)"]
    A -->|Offline Behavior Derivation| C["User Behavior Store (user_behavior_profiles.json)"]
    
    D["Search Event (person_id + searched_term)"] --> E["Context Builder (groqService.js)"]
    B -->|Scoped Co-Purchase Signal| E
    C -->|Fetch Person Profile| E
    F["Session State Engine"] -->|Session Exclusions| E
    
    E -->|Enriched Grounded Payload| G["Groq Cloud API (llama-3.3-70b-versatile)"]
    G --> H["Exclusion & Schema Guard"]
    H --> I["Trust Nudge Chip UI"]
```

---

## 2. Updated LLM Prompt Payload Structure (`real_co_purchase_signal`)

The LLM receives explicit empirical co-purchase statistics scoped **strictly** to the user's `unexplored_categories_catalog`. The LLM is prohibited from hallucinating co-purchase numbers and must use the exact count provided.

```json
{
  "search_event": {
    "person_id": "USER_001",
    "searched_term": "milk",
    "searched_category": "Dairy & Milk",
    "timestamp": "2026-08-02T16:10:00Z"
  },
  "user_behavioral_profile": {
    "total_unique_orders": 41,
    "purchased_categories": [
      "Dairy & Milk",
      "Fruits & Vegetables",
      "Groceries & Staples",
      "Snacks & Beverages"
    ]
  },
  "unexplored_categories_catalog": [
    { "category": "Bakery", "example_item": "Fresh Whole Wheat Sandwich Bread (400g)", "price": 45 },
    { "category": "Personal Care", "example_item": "Dove Intense Repair Shampoo (180ml)", "price": 180 },
    { "category": "Health & Pharma", "example_item": "Himalaya Daily Health Multivitamins (60 Tabs)", "price": 299 },
    { "category": "Pet Care", "example_item": "Pedigree Chicken Dry Dog Food (1kg)", "price": 340 },
    { "category": "Cleaning & Household", "example_item": "Surf Excel Matic Liquid Detergent (1L)", "price": 220 }
  ],
  "real_co_purchase_signal": [
    { "category": "Bakery", "co_purchase_count": 49, "signal_source": "empirical_order_history" },
    { "category": "Personal Care", "co_purchase_count": 0, "signal_source": "empirical_order_history" },
    { "category": "Health & Pharma", "co_purchase_count": 28, "signal_source": "empirical_order_history" },
    { "category": "Pet Care", "co_purchase_count": 18, "signal_source": "empirical_order_history" },
    { "category": "Cleaning & Household", "co_purchase_count": 12, "signal_source": "empirical_order_history" }
  ],
  "session_disqualifications": [
    "Dairy & Milk"
  ]
}
```

---

## 3. Trust Line Generation Logic & Real-Number Enforcement

1. **Exact Number Rule**: The LLM MUST use the exact `co_purchase_count` from `real_co_purchase_signal` corresponding to its selected `suggested_category`.
2. **Natural Language Wrapping**: The LLM's task is formatting the trust line naturally without altering the count value:
   - *Example Input*: Category = `Bakery`, `co_purchase_count` = `49`
   - *Generated Trust Line*: `"49 shoppers who ordered milk also added Fresh Whole Wheat Sandwich Bread"` or `"49 users bought this alongside milk"`.

---

## 4. Fallback Rule for Zero Co-Purchase Signals

If a user's searched category has **0 co-purchases** across all of their eligible unexplored categories (e.g. searching an unmapped or rare term where all matrix counts = 0):

```mermaid
graph TD
    A["Search Query & Candidates"] --> B{"Any co_purchase_count > 0 in matrix?"}
    B -->|Yes| C["Use Empirical Signal (signal_type: 'empirical_matrix')"]
    B -->|No| D["Fallback: Baseline Aggregate Stat Pool (signal_type: 'aggregate_fallback')"]
    D --> E["Format Trust Line with Category Benchmark Count (e.g. 1,850+)"]
```

1. **Level 1 (Primary Grounded)**: Matrix lookup returns $count > 0$. LLM generates trust line with exact count and `signal_type: "empirical_matrix"` (e.g. `"49 shoppers who bought milk also added this"`).
2. **Level 2 (Aggregate Baseline Fallback)**: If all unexplored category counts $= 0$, fall back to default category benchmark from `aggregateStatPool` with `signal_type: "aggregate_fallback"` using an honest general popularity template (e.g. `"2,340+ orders included Bakery on Instamart recently"` — without falsely attributing the count to the searched term).
3. **Level 3 (Candidate Fallback)**: Qualitative recommendation with `signal_type: "candidate_fallback"` (e.g. `"Top-rated recommendation in Bakery"` — without any fabricated number claim).

---

## 5. Absolute Category Exclusion Guard (Unchanged)

The exclusion guard logic remains strictly enforced:

```typescript
// 1. Build Persona Purchased Set from Derived History
const personaPurchasedSet = new Set(userProfile.purchased_categories.map(normalizeCategory));

// 2. Build Session Excluded Set (Shown + Converted in current session)
const sessionExcludedSet = new Set(sessionEngine.getExcludedCategories().map(normalizeCategory));

// 3. Combined Master Disqualification Set
const masterDisqualifiedSet = new Set([...personaPurchasedSet, ...sessionExcludedSet]);

// 4. Filter Candidate Untried Categories
const eligibleCandidates = masterCatalog.filter(
  item => !masterDisqualifiedSet.has(normalizeCategory(item.category))
);

// 5. Anti-Hallucination & Number Validation Guard
function validateNudgeOutput(output, eligibleCandidates, masterDisqualifiedSet, realSignals) {
  const normCategory = normalizeCategory(output.suggested_category);
  
  // Guard A: Must NOT be in Master Disqualification Set
  if (masterDisqualifiedSet.has(normCategory)) return false;
  
  // Guard B: Must belong to eligible candidates
  if (!eligibleCandidates.some(c => normalizeCategory(c.category) === normCategory)) return false;
  
  return true;
}
```

---

## 6. End-to-End Data Flow Architecture

```mermaid
sequenceDiagram
    autonumber
    participant Orders as orders.json
    participant Matrix as co_purchase_matrix.json
    participant Behavior as user_behavior_profiles.json
    participant UI as Search Interface
    participant Builder as Context Payload Builder
    participant LLM as Groq API (llama-3.3-70b-versatile)
    participant Guard as Exclusion & Number Guard
    participant Nudge as Trust Nudge Component

    Note over Orders,Matrix: Offline Processing Stage 4
    Orders->>Matrix: Compute pairwise co-purchases per order_id
    
    User->>UI: Selects "USER_001" & Searches "milk"
    UI->>Builder: Trigger Search Event ("USER_001", "milk")
    Builder->>Behavior: Fetch Profile for USER_001 (Purchased: 4, Unexplored: 5)
    Builder->>Matrix: Lookup Co-Purchases for "Dairy & Milk" vs Unexplored 5
    Matrix-->>Builder: Return [Bakery: 49, Health: 28, Pet: 18, Cleaning: 12, Personal: 0]
    Builder->>LLM: POST Payload with real_co_purchase_signal
    LLM-->>Guard: Return JSON (Category: Bakery, Trust Line: "49 shoppers who ordered milk also added Bakery: Bread")
    Guard->>Guard: Verify 'Bakery' is unexplored AND count 49 matches matrix
    Guard-->>Nudge: Render Trust Nudge Chip
```
