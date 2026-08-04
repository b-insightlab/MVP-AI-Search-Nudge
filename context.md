# Project Context & Knowledge Base — Swiggy Instamart AI Search Nudge

## Executive Overview
This document consolidates the complete context, user insights, root causes, AI architecture, and functional specifications for building the **AI Search Nudge MVP** for Swiggy Instamart's Growth team.

---

## 1. Project Background & Goal
* **Company & Team**: Swiggy Instamart (Growth Team)
* **Strategic Business Goal**: Increase the percentage of Monthly Active Customers (MAC) who purchase from at least one **new category** every month (e.g., converting grocery-only buyers into pet care or personal care buyers).
* **Research Conducted**:
  * AI-powered review-analysis discovery engine across Google Play Store, Apple App Store, Reddit, and online forums.
  * 5–6 qualitative user interviews validating user friction and buying patterns.

---

## 2. Target User Profile
* **User Archetype**: *"Habitual Restocker"*
* **Demographics**: 23–25 years old, busy working professional in Tier-1 / Tier-2 Indian cities.
* **Shopping Behavior**:
  * Orders essentials reactively when items run out (not on a scheduled weekly plan).
  * Navigation is almost entirely search-driven (types directly in search bar; ignores homepage banners, category carousels, and in-app list features).
  * High frequency & loyalty (orders weekly to daily), but purchases are confined to a narrow, repeat set of core categories (groceries, staples, snacks).

---

## 3. Root Cause Analysis
Research proved that failure to try new categories is **NOT caused by a lack of awareness** (users know Instamart sells non-grocery items).

The validated root causes are:
1. **Trust & Quality Uncertainty**: Unsure of item quality/freshness for unfamiliar categories (top reason across reviews & interviews).
2. **Perceived Competitor Edge**: Assumption that competitor platforms (Blinkit, Zepto, Amazon) offer better selection or pricing for non-grocery items.
3. **Absence of Real-Time Decision Signals**: No in-app social proof or trust signal exists at the exact moment of decision.
4. **Observed Behavior**: Users frequently add an unfamiliar-category item to cart but abandon it prior to checkout due to lingering quality hesitation. Users currently default to buying non-grocery items elsewhere or asking peers for validation.

---

## 4. Job to Be Done (JTBD) & Core Framing
* **JTBD**: *"Help me get my routine shopping done fast, without having to think about it or double-check anything."*
* **Pain**: Inability to verify non-grocery product quality without exiting the app or consulting external sources.
* **Gain**: Instant confidence to add a new category item to cart without research, guided by a context-aware trust signal.
* **How Might We (HMW)**: 
  > *"How might we help habitual restockers trust an unfamiliar category enough to try it, at the exact moment they're already ordering?"*

---

## 5. MVP Product Definition
* **Core Solution**: An **AI-generated trust nudge** integrated into the search bar experience.
* **User Flow**:
  1. User searches for a routine grocery term (e.g., `"milk"`).
  2. System identifies an untried category for that user (e.g., `Bakery`).
  3. System calls an LLM (**Groq API**) to generate a contextual social proof trust line.
  4. Interface displays a single suggestion chip near search results.
  5. User can add the suggested item to their cart with a single tap.
* **Hypothesis Under Test**: A zero-cost social-proof trust signal delivered at the moment of search increases user willingness to try a new category.

---

## 6. Functional & AI Technical Specifications

### Architecture & LLM Provider
* **Provider**: Groq API
* **Execution**: Triggered on search event

### AI System Inputs (JSON Data Model)
| Input Parameter | Description | Example Value |
|---|---|---|
| `searched_term` | Term entered by user | `"milk"` |
| `user_order_history` | Previously purchased categories | `["Fruits & Vegetables", "Groceries & Staples", "Snacks & Beverages"]` |
| `untried_categories` | Unpurchased categories with sample item | `[{"category": "Bakery", "example_item": "Bread"}, {"category": "Personal Care", "example_item": "Shampoo"}, {"category": "Health & Pharma", "example_item": "Multivitamins"}]` |
| `aggregate_stat_pool` | Co-purchase statistics per category | `{"Bakery": 2340, "Personal Care": 1180, "Health & Pharma": 640}` |

### AI System Output Schema (Strict JSON)
```json
{
  "suggested_category": "Bakery",
  "suggested_item": "Bread",
  "trust_line": "2,340 people who buy milk also added this"
}
```

### System Prompt
```text
You are a product recommendation engine for a grocery delivery app.

You will be given:
- searched_term: the item the user just searched for
- user_order_history: categories this user has purchased before
- untried_categories: categories this user has NOT purchased from, each with an example item
- aggregate_stat_pool: a count per untried category representing how many similar users added that category alongside the searched term

Your task:
1. Pick exactly ONE category from untried_categories that is most plausibly relevant/complementary to the searched_term.
2. Use the matching count from aggregate_stat_pool to write a short, natural-language trust line in this exact style: "<count> people who buy <searched_term> also added this"
3. Return ONLY valid JSON in this exact shape, nothing else — no preamble, no markdown formatting, no explanation:

{
  "suggested_category": "<category name>",
  "suggested_item": "<example item>",
  "trust_line": "<generated trust line>"
}
```

---

## 7. Edge Case Handling
* **Invalid JSON Output**: Graceful fallback; suppress chip rendering to avoid UI breakdown.
* **Unrecognized Search Terms**: Fall back to standard demo keywords (`milk`, `bread`, `eggs`, `rice`) or select closest category.

---

## 8. Success Criteria & Scope Boundaries

### Prototype Success Criteria
* Live end-to-end user interaction: Typing a search query generates a live (non-hardcoded) Groq LLM trust nudge chip with a functional 1-tap "Add to Cart" button.
* Publicly accessible via deployment link (Vercel / Netlify).

### Explicit Out of Scope (Non-Goals)
* ❌ Discounts, pricing promos, or coupon logic
* ❌ Gamification, badges, or points systems
* ❌ User authentication, sign-in, or real user accounts
* ❌ Real payment gateways or checkout execution
* ❌ Live backend catalog database / inventory APIs (mock data is expected)
* ❌ Homepage, navigation bar, or category browser redesigns
