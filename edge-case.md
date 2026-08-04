# Comprehensive Edge Case Handling Specification — Swiggy Instamart AI Search Nudge MVP

## 1. Overview & Failure Philosophy

The core philosophy of the **AI Search Nudge MVP** is **Graceful Degradation and Non-Blocking UX**:
> *“The AI trust nudge is an additive enhancement. If any API, network, parsing, or data anomaly occurs, the search experience must function normally without error popups, crashes, or delayed UI feedback.”*

---

## 2. Category 1: User Input Edge Cases

| Scenario ID | Edge Case Description | Expected System Behavior | Implementation / Mitigation Strategy |
|---|---|---|---|
| **UI-01** | **Empty Search Query / Whitespace** | No API call triggered; clear active chip. | Return early if `searched_term.trim() === ""` before dispatching request. |
| **UI-02** | **Single Character Queries (`"m"`, `"a"`)** | Suppress AI nudge to avoid irrelevant recommendations. | Set minimum query threshold (`searched_term.length >= 2`). |
| **UI-03** | **Unrecognized / Non-Grocery Terms** *(e.g., `"iPhone"`, `"screwdriver"`, `"xyz123"`, emojis)* | Fall back safely to standard demo categories or suppress chip gracefully. | System prompt instructs LLM to pick best-fit candidate from catalog or default fallback mapping (`milk` -> `Bakery`, `rice` -> `Health & Pharma`). |
| **UI-04** | **Rapid Typing / Race Conditions** *(User types `"mil"`, then `"milk"` in 100ms)* | Only the latest query's response should render; cancel/ignore stale requests. | Apply 300ms input debounce and utilize `AbortController` or request ID tokens to discard outdated promises. |
| **UI-05** | **Special Characters & Code Injection** *(e.g., `<script>`, `SELECT *`, `milk' OR '1'='1`)* | Sanitize input before payload construction. | Strip HTML/special characters; pass sanitized string to payload builder. |

---

## 3. Category 2: Groq API & LLM Response Edge Cases

| Scenario ID | Edge Case Description | Expected System Behavior | Implementation / Mitigation Strategy |
|---|---|---|---|
| **API-01** | **Invalid or Malformed JSON Response** | Suppress nudge chip quietly without UI error. | Pass raw response through strict `JSON.parse()` wrapper inside a `try...catch` block. |
| **API-02** | **Schema Validation Failure** *(Missing required keys like `trust_line` or `suggested_category`)* | Suppress nudge chip. | Validate object keys against schema definition: `Boolean(res.suggested_category && res.suggested_item && res.trust_line)`. |
| **API-03** | **Hallucinated Category** *(LLM returns category not present in `untried_categories`)* | Reject recommendation; fallback to catalog default. | Cross-reference `res.suggested_category` against `untried_categories.map(c => c.category)`. Reject if unlisted. |
| **API-04** | **Groq API Timeout / Network Stall (>1.5s)** | Abort LLM call; hide loading shimmer; display core search results. | Enforce 1200ms `AbortSignal` timeout on fetch request. |
| **API-05** | **Rate Limiting (HTTP 429) / Missing API Key** | Silent error log; continue standard search. | Catch HTTP non-200 status codes in serverless API proxy and return `{ error: true, nudge: null }`. |

---

## 4. Category 3: Data State & Business Logic Edge Cases

| Scenario ID | Edge Case Description | Expected System Behavior | Implementation / Mitigation Strategy |
|---|---|---|---|
| **DATA-01**| **Exhausted Untried Categories** *(User has bought from ALL available categories)* | No nudge chip rendered. | If `untried_categories.length === 0`, return early without calling Groq API. |
| **DATA-02**| **Missing Count in `aggregate_stat_pool`** | Use safe default count fallback (e.g. `1,250+`). | Pre-fill missing stat map entries with a plausible fallback integer before prompt assembly. |
| **DATA-03**| **Duplicate Add-to-Cart Taps** *(User repeatedly taps "Add to Cart" on the chip)* | Provide visual checkmark feedback (`"Added ✓"`); prevent duplicate inflation. | Toggle button state to `Added` and disable further clicks for that specific item instance. |
| **DATA-04**| **Item Already in Cart** | Display `"In Cart (1)"` or increment quantity appropriately. | Check active cart state array before rendering chip button label. |

---

## 5. Category 4: UI & Layout Edge Cases

| Scenario ID | Edge Case Description | Expected System Behavior | Implementation / Mitigation Strategy |
|---|---|---|---|
| **LAYOUT-01** | **Text Overflow / Very Long Trust Lines** | Text truncates cleanly with ellipsis (`...`) or wraps gracefully on mobile. | Use CSS flexbox/grid with `text-overflow: ellipsis`, max-width constraints, and responsive font scaling. |
| **LAYOUT-02** | **Mobile Screen Breakpoints (320px width)** | Chip stacks vertically or maintains scrollable container without breaking layout. | Responsive CSS media queries (`@media (max-width: 480px)`). |
| **LAYOUT-03** | **Slow Mobile Network (3G)** | Show subtle skeleton pulse shimmer; replace smoothly when ready. | Render lightweight CSS skeleton loader during pending API state. |

---

## 6. Edge Case Test Matrix & Validation Scripts

```typescript
// Test Suite: Schema Guard Validation Logic
function validateNudgeResponse(rawOutput: any, validCategories: string[]): boolean {
  if (!rawOutput || typeof rawOutput !== 'object') return false;
  
  const { suggested_category, suggested_item, trust_line } = rawOutput;

  // 1. Mandatory Field Check
  if (!suggested_category || !suggested_item || !trust_line) return false;

  // 2. Anti-Hallucination Category Check
  if (!validCategories.includes(suggested_category)) return false;

  // 3. String Type Guard
  if (typeof trust_line !== 'string' || trust_line.length < 5) return false;

  return true;
}
```

---

## 7. Summary Checklist for Implementation Phase
- [x] Input Sanitization & Minimum Length Check (>=2 chars)
- [x] 300ms Search Debounce + AbortController for race conditions
- [x] 1200ms API hard timeout
- [x] Strict JSON parsing & Anti-Hallucination category validator
- [x] Silent error logger (no user alert popups)
- [x] Duplicate click prevention on 1-Tap Add to Cart
- [x] Responsive CSS overflow guards for mobile viewports
