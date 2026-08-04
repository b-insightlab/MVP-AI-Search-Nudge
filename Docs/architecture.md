# Technical Architecture Specification — Swiggy Instamart AI Search Nudge MVP

## 1. Executive Summary & Architecture Goals
This document defines the end-to-end technical architecture for the **AI Search Nudge MVP** built for Swiggy Instamart's Growth team. 

The primary architectural goal is to deliver an ultra-low latency, resilient, search-integrated social-proof nudge powered by **Groq Cloud API**. The system intercepts user search events, dynamically selects an untried category, queries the LLM with structured mock context, and renders a 1-tap actionable trust nudge chip without degrading search UX.

---

## 2. High-Level System Architecture

```mermaid
graph TB
    subgraph Client ["Client / Frontend Layer (Browser)"]
        UI["Search Interface & Results UI"]
        Chip["Trust Nudge Chip Component"]
        CartState["In-Memory Cart State"]
        SearchHandler["Search Event Listener & Debounce"]
    end

    subgraph Service ["Application Core / Recommendation Engine"]
        ContextBuilder["Payload Context Builder"]
        LLMClient["Groq API Client Adapter"]
        Validator["JSON Parser & Schema Guard"]
        Fallback["Graceful Fallback Module"]
    end

    subgraph MockData ["Mock Data Layer"]
        UserHistory["User Order History Store"]
        Catalog["Untried Categories Catalog"]
        StatPool["Co-Purchase Aggregate Stat Pool"]
    end

    subgraph External ["External AI Infrastructure"]
        GroqAPI["Groq Cloud API (Llama 3 / Mixtral)"]
    end

    %% Flow connections
    UI -->|User Types Search Query| SearchHandler
    SearchHandler --> ContextBuilder
    UserHistory --> ContextBuilder
    Catalog --> ContextBuilder
    StatPool --> ContextBuilder
    
    ContextBuilder -->|Constructed JSON Payload| LLMClient
    LLMClient -->|HTTPS POST /v1/chat/completions| GroqAPI
    GroqAPI -->|Raw LLM Response| Validator
    
    Validator -->|Valid JSON| Chip
    Validator -->|Invalid JSON / Timeout| Fallback
    Fallback -->|Suppress Nudge| UI
    
    Chip -->|1-Tap Add to Cart| CartState
    CartState -->|Re-render Badge Count| UI
```

---

## 3. Detailed Component Decomposition

### 3.1 Frontend & UI Layer
* **Search Input Listener**: Intercepts input changes with a ~300ms debounce to prevent unnecessary API spam during rapid typing.
* **Suggestion Chip Component**:
  * Displays the AI-generated trust line (`"<count> people who buy <searched_term> also added this"`).
  * Includes category badge tag and sample item name.
  * Contains a prominent **"1-Tap Add to Cart"** button.
* **Cart State Manager**: Lightweight react/JS state module managing item counts and in-memory cart items.

### 3.2 Recommendation Engine & Context Builder
* **Context Assembly**: Reads mock user history and catalog to identify candidate untried categories.
* **Payload Generator**: Binds `searched_term`, `user_order_history`, `untried_categories`, and `aggregate_stat_pool` into a single prompt package.
* **Groq Client Adapter**: Sends JSON payload via HTTP POST to `https://api.groq.com/openai/v1/chat/completions` using the `llama3-8b-8192` or `llama-3.3-70b-versatile` model with `response_format: { type: "json_object" }`.

### 3.3 Robustness & Failure Guard (Validator Module)
* Evaluates Groq LLM output against the target schema `{ suggested_category, suggested_item, trust_line }`.
* If parsing fails or output is malformed:
  * Log error silently.
  * Suppress nudge chip gracefully (search experience continues normally without disruption).

---

## 4. End-to-End Execution Sequence

```mermaid
sequenceDiagram
    autonumber
    actor User
    participant UI as Search Bar / UI
    participant Handler as Search Listener
    participant Builder as Context Builder
    participant Store as Mock Data Store
    participant Engine as Groq Client Adapter
    participant Groq as Groq Cloud API
    participant Guard as Schema Guard
    participant Cart as Cart State

    User->>UI: Types "milk"
    UI->>Handler: OnInput Event ("milk")
    Handler->>Builder: Trigger Nudge Generation ("milk")
    Builder->>Store: Query (UserHistory, UntriedCategories, StatPool)
    Store-->>Builder: Return Mock Datasets
    Builder->>Engine: Formatted Prompt & Context Payload
    Engine->>Groq: POST /v1/chat/completions (System Prompt + User Context)
    Groq-->>Engine: LLM JSON Response
    Engine->>Guard: Validate JSON Structure
    alt JSON Valid
        Guard-->>UI: Render Trust Nudge Chip ("2,340 people who buy milk also added Bakery: Bread")
        User->>UI: Tap "Add to Cart" on Chip
        UI->>Cart: Add Item to Cart State
        Cart-->>UI: Update Cart Badge Counter
    else JSON Invalid / Timeout / Error
        Guard-->>UI: Suppress Chip Gracefully (No Error Popup)
    end
```

---

## 5. Data Contracts & Schemas

### 5.1 Input Context Data Contract (TypeScript Interfaces)
```typescript
interface UntriedCategoryItem {
  category: string;
  example_item: string;
}

interface AggregateStatPool {
  [categoryName: string]: number; // Co-purchase count
}

interface RecommendationPayload {
  searched_term: string;
  user_order_history: string[];
  untried_categories: UntriedCategoryItem[];
  aggregate_stat_pool: AggregateStatPool;
}
```

### 5.2 Groq API Output Schema
```json
{
  "$schema": "http://json-schema.org/draft-07/schema#",
  "title": "NudgeRecommendationResponse",
  "type": "object",
  "properties": {
    "suggested_category": {
      "type": "string",
      "description": "Category name chosen from untried_categories"
    },
    "suggested_item": {
      "type": "string",
      "description": "Sample item name associated with the category"
    },
    "trust_line": {
      "type": "string",
      "description": "Formatted social-proof string: '<count> people who buy <searched_term> also added this'"
    }
  },
  "required": ["suggested_category", "suggested_item", "trust_line"],
  "additionalProperties": false
}
```

---

## 6. Prompt Engineering Architecture

### System Prompt Configuration
```text
System Role: You are a real-time product recommendation engine for Swiggy Instamart.

Inputs Provided:
1. searched_term: Term queried by user
2. user_order_history: Array of categories previously bought
3. untried_categories: Array of objects [{ category, example_item }]
4. aggregate_stat_pool: Key-value map { category: count }

Instructions:
1. Select exactly ONE category from untried_categories that is complementary to searched_term.
2. Formulate the trust_line using the count from aggregate_stat_pool in this exact format:
   "<count> people who buy <searched_term> also added this"
3. Output MUST be strictly valid JSON matching this schema:
   {
     "suggested_category": "string",
     "suggested_item": "string",
     "trust_line": "string"
   }
4. Do NOT output markdown fencing (e.g. ```json), no preambles, no postscript.
```

---

## 7. Deployment & Security Architecture

### Deployment Setup
* **Platform**: Vercel / Netlify static hosting with Serverless API route (`/api/nudge`).
* **Environment Variable**: `GROQ_API_KEY` stored securely in platform secret manager.
* **Client-Side Proxy**: Browser sends requests to `/api/nudge` serverless endpoint to prevent exposing the Groq API Key to client browsers.

```mermaid
graph LR
    Browser["Client Browser"] -->|POST /api/nudge| Serverless["Vercel/Netlify Serverless Function"]
    Serverless -->|Reads GROQ_API_KEY| Groq["Groq Cloud API"]
```

---

## 8. Non-Functional Requirements & Performance SLAs
* **Latency Target**: Groq API response < 400ms end-to-end.
* **Failure Guarantee**: Zero-crash policy. Search result rendering is never blocked by LLM processing.
* **Accessibility & Responsiveness**: Mobile-first responsive UI adhering to Swiggy Instamart brand colors and micro-animations.
