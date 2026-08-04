# Implementation Plan — Swiggy Instamart AI Search Nudge MVP

Phase-wise execution roadmap for building and deploying the **AI Search Nudge MVP** based on [context.md](file:///c:/Users/mbbha/OneDrive/Desktop/Case%20Study/MVP%20-%20AI%20Search%20Nudge/context.md) and [architecture.md](file:///c:/Users/mbbha/OneDrive/Desktop/Case%20Study/MVP%20-%20AI%20Search%20Nudge/architecture.md).

---

## Executive Summary
This implementation plan breaks down the build into **5 sequential phases**, moving from project setup and state engine configuration to Groq API integration, UI component crafting, edge case handling, and public deployment.

---

## User Review Required

> [!IMPORTANT]
> **Groq API Key**: To test live LLM nudge generation, enter your `GROQ_API_KEY` in the UI configuration modal or `.env` file. The app includes a realistic offline fallback mode for instant demonstration without an API key.
>
> **Scope Confirmation**: Login, authentication, real checkout payment gateways, discount engines, and homepage redesigns remain explicitly out of scope.

---

## Proposed Phase-Wise Implementation Roadmap

### Phase 1: Environment Setup & Advanced Session State Architecture
Establish the modern web application structure, styling tokens, and mock data/session state foundation.

- **Tasks**:
  - Initialize clean project structure (`index.html`, `src/style.css`, `src/app.js`, `src/mockData.js`).
  - Configure Swiggy Instamart design tokens (brand orange `#FC8019`, accessible contrast ratios, typography, micro-animations).
  - Define Mock Data Store (`mockData.js`): `user_order_history`, `untried_categories`, `aggregate_stat_pool`, and sample search catalog items.
  - **[NEW] Session State Store Setup (`sessionState.js`)**:
    - **Rotation / Recency Tracker**: Maintain `shownCategoriesInSession` (array of category names rendered during session) and `convertedCategoriesInSession` (array of categories added to cart).
    - **Session Frequency Cap Tracker**: Maintain `shownTermsSet` (set of search terms already nudged) and `sessionNudgeCount` (integer capped at e.g., max 5 nudges per session).
    - **Attribution State Store**: Maintain cart state with source tagging (`source: "ai_nudge"` vs `source: "search"`).
- **Deliverable**: Functional workspace with design tokens, mock datasets, and complete session state tracking models ready.

---

### Phase 2: Groq API Integration & Payload Context Builder
Build the LLM recommendation client, payload builder with rotation filtering, and schema guard.

- **Tasks**:
  - Implement **Payload Context Builder**:
    - Filter `untried_categories` by excluding categories present in `shownCategoriesInSession` or `convertedCategoriesInSession`.
    - Pass `already_shown_categories` array in prompt payload context.
  - Configure **Groq LLM Client**: call Groq API (`llama-3.3-70b-versatile` or `llama3-8b-8192`) with JSON response mode (`response_format: { type: "json_object" }`).
  - Implement **Schema Guard & Anti-Hallucination Guard**: parse raw output against `{ suggested_category, suggested_item, trust_line }` and verify `suggested_category` belongs to unshown `untried_categories`.
  - Implement **Demo Offline Fallback**: deterministic fallback generator when API key is unconfigured or request fails.
- **Deliverable**: Robust AI service module that respects category recency and returns valid trust nudge objects.

---

### Phase 3: UI Component Architecture & Accessibility Integration
Build the mobile-first Swiggy Instamart search experience, Trust Nudge Chip, and Cart Drawer.

- **Tasks**:
  - **Search Input Component**:
    - 300ms input debounce.
    - **[NEW] Frequency Cap Check**: evaluate if search term was already nudged in session or if total session cap (5 nudges) is reached before firing API call.
  - **[NEW] Accessible Trust Nudge Chip Component**:
    - AI trust line (`"<count> people who buy <searched_term> also added this"`).
    - Category badge tag & sample item.
    - **[NEW] Accessibility & Color-Blind Safe States**:
      - High-contrast text labels & focus rings.
      - **"Add + "** -> **"Added ✓"** success state utilizing checkmark SVG icons + explicit text + distinct border shapes (never relying on color change alone).
  - **[NEW] Attribution-Aware Cart State & Drawer Component**:
    - Cart items tagged with `source: "ai_nudge"` vs `source: "search"`.
    - Console logger outputting `[Attribution Log] Cart Item Added | Source: ai_nudge | Item: Bread`.
    - Cart view modal displaying visual source attribution tags (e.g. `🤖 AI Nudge` badge vs `🔍 Search`).
- **Deliverable**: Fully interactive frontend with accessible chip components and cart attribution visualization.

---

### Phase 4: Integration, Polish & Micro-Animations
Wire AI backend to UI components and polish micro-interactions.

- **Tasks**:
  - Connect Search Listener -> Session State Check -> Groq API -> Nudge Chip rendering.
  - Add loading skeleton shimmer during API calls (<400ms).
  - Polish animations: chip slide-in, button press scale feedback, cart badge bounce.
  - Test silent error suppression and rotation logic across consecutive searches.
- **Deliverable**: Seamless end-to-end interactive prototype.

---

### Phase 5: Verification, Build & Public Deployment
Validate complete flow and publish live prototype.

- **Tasks**:
  - Test rotation logic: query `"milk"` -> receive Bakery nudge (`Bread`) -> add to cart -> query `"eggs"` -> verify Bakery is excluded and Personal Care/Health nudge appears.
  - Test frequency cap: repeat search for `"milk"` -> verify nudge is capped and not duplicated.
  - Test attribution tagging: view cart modal & browser console logs for `source: "ai_nudge"`.
  - Test accessibility: verify high-contrast text and checkmark icons on chip button.
- **Deliverable**: Fully functional live prototype.

---

## Verification Plan

### Functionality & Accessibility Checks
- **Rotation Test**: Verify `already_shown_categories` payload excludes previously rendered categories.
- **Frequency Cap Test**: Confirm max 1 nudge per unique query term per session.
- **Attribution Test**: Check console logs & cart modal tags for `source: "ai_nudge"`.
- **Accessibility Test**: Ensure button success state contains explicit icon (`✓`) + text label (`"Added ✓"`).

### Manual Verification Flow
1. Open prototype in browser.
2. Search `"milk"` -> observe AI Nudge Chip (`Bakery: Bread`).
3. Click **"Add to Cart"** -> button turns to **"Added ✓"** (with checkmark icon).
4. Open Cart Drawer -> verify item displays **"🤖 AI Nudge"** attribution tag.
5. Search `"milk"` again -> verify frequency cap suppresses duplicate nudge.
6. Search `"eggs"` -> verify rotation logic selects an untried, unshown category (e.g. `Health & Pharma: Multivitamins`).
