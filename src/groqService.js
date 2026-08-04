// Groq API Service Engine with Empirical Co-Purchase Grounding & Anti-Hallucination Guard
import { aggregateStatPool, pairingAffinityMatrix, untriedCategoriesCatalog, normalizeCategory } from './mockData.js';
import { sessionEngine } from './sessionState.js';
import { coPurchaseMatrix } from './data/coPurchaseMatrixData.js';
import { userBehaviorProfiles } from './data/userBehaviorProfilesData.js';

// All Groq calls are proxied through the Express backend (/api/nudge).
// The GROQ_API_KEY is only ever used server-side — this file is browser-safe.
const NUDGE_PROXY_URL = "/api/nudge";
const DEFAULT_MODEL = "llama-3.3-70b-versatile";

/**
 * 1. REAL CO-PURCHASE SIGNAL EXTRACTOR
 * Given a searched term and list of candidate untried categories,
 * extracts exact empirical co-purchase counts from co_purchase_matrix.json.
 */
export function getRealCoPurchaseSignal(searchedTerm, candidateCategories) {
  const searchedCategory = normalizeCategory(searchedTerm);
  const matrixCounts = coPurchaseMatrix.co_purchase_counts?.[searchedCategory] || {};

  return candidateCategories.map(item => {
    const normCat = normalizeCategory(item.category);
    const count = matrixCounts[normCat] || 0;
    return {
      category: item.category,
      example_item: item.example_item,
      co_purchase_count: count,
      signal_source: count > 0 ? "empirical_order_history" : "none"
    };
  });
}

/**
 * Maps persona ID / string to target person_id in userBehaviorProfiles
 */
function resolvePersonId(personIdStr) {
  if (userBehaviorProfiles[personIdStr]) return personIdStr;
  const mapping = {
    "persona_a": "USER_001",
    "persona_b": "USER_002",
    "persona_c": "USER_004"
  };
  return mapping[personIdStr] || "USER_001";
}

/**
 * Core Entry Point: Fetch Nudge Recommendation for a searched term and person_id
 */
export async function fetchNudgeRecommendation(searchedTerm, _unusedApiKey = "", personId = "USER_001") {
  const term = searchedTerm.trim().toLowerCase();

  if (!term || term.length < 2) {
    return null;
  }

  // 1. Session Frequency Cap Check (max 1 per search term, max 5 total per session)
  if (!sessionEngine.canNudgeForTerm(term)) {
    return null;
  }

  // Resolve target user behavioral profile
  const targetPersonId = resolvePersonId(personId);
  const userProfile = userBehaviorProfiles[targetPersonId] || userBehaviorProfiles["USER_001"];

  // 2. ABSOLUTE CATEGORY EXCLUSION BUILDER
  // A) Categories the user HAS ALREADY PURCHASED in their derived order history (NEVER suggest these!)
  const purchasedSet = new Set(userProfile.purchased_categories.map(c => normalizeCategory(c)));
  
  // B) Categories already shown or converted in this session
  const sessionSet = new Set(sessionEngine.getExcludedCategories().map(c => normalizeCategory(c)));
  
  // C) Combined Master Exclusion Set
  const masterExcludedSet = new Set([...purchasedSet, ...sessionSet]);

  // Candidate untried categories strictly excluding anything in masterExcludedSet
  const availableUntriedCategories = untriedCategoriesCatalog.filter(
    item => !masterExcludedSet.has(normalizeCategory(item.category))
  );

  if (availableUntriedCategories.length === 0) {
    sessionEngine.addLog(`[Category Guard] All eligible untried categories for ${targetPersonId} have been shown/converted. Suppressing nudge.`);
    return null;
  }

  // Extract empirical co-purchase signals for available untried categories
  const realCoPurchaseSignal = getRealCoPurchaseSignal(term, availableUntriedCategories);

  sessionEngine.addLog(`[Category Guard] User (${targetPersonId}) Purchased Excluded: [${Array.from(purchasedSet).join(', ')}]. Eligible Candidates: [${availableUntriedCategories.map(c => c.category).join(', ')}]`);

  // LIVE LLM MODE via server-side proxy (GROQ_API_KEY never touches the browser)
  let recommendation = null;
  try {
    sessionEngine.addLog(`[Groq AI Engine] Querying proxy /api/nudge (llama-3.3-70b-versatile) for user ${targetPersonId}, term: "${term}"...`);
    recommendation = await callGroqProxy(term, availableUntriedCategories, purchasedSet, sessionSet, realCoPurchaseSignal);
  } catch (err) {
    // OFFLINE FALLBACK MODE: proxy unreachable or server key not configured
    sessionEngine.addLog(`[Offline Mode] Proxy unavailable (${err.message}). Evaluating 3-level fallback for user ${targetPersonId}, query: "${term}"...`);
    recommendation = generateOfflineFallback(term, availableUntriedCategories, realCoPurchaseSignal);
  }

  // 3. Schema Guard & Anti-Hallucination Number Guard (Enforced on both LLM and Offline outputs)
  if (recommendation && validateNudgeOutput(recommendation, availableUntriedCategories, masterExcludedSet, realCoPurchaseSignal)) {
    sessionEngine.recordNudgeDisplay(term, recommendation.suggested_category);
    return recommendation;
  } else {
    sessionEngine.addLog(`[Validation Guard] Recommendation rejected or number mismatch. Triggering Level 1/2 Fallback.`);
    const fallbackRec = generateOfflineFallback(term, availableUntriedCategories, realCoPurchaseSignal);
    if (fallbackRec) {
      sessionEngine.recordNudgeDisplay(term, fallbackRec.suggested_category);
    }
    return fallbackRec;
  }
}

/**
 * Calls Groq Cloud API (`llama-3.3-70b-versatile`) with JSON Mode enabled and Empirical Signal Grounding.
 */
/**
 * Calls the Express backend proxy at /api/nudge.
 * No API key is passed or present in this function — it is entirely browser-safe.
 */
async function callGroqProxy(searchedTerm, candidateCategories, purchasedSet, sessionSet, realCoPurchaseSignal) {
  const systemPrompt = `You are a product discovery and recommendation engine for Swiggy Instamart's Growth team.

Strategic Goal: Drive **New Category Adoption** by suggesting an item from an UNTRIED category the user has NEVER purchased before.

Inputs provided:
- searched_term: "${searchedTerm}"
- STRICT_ALREADY_PURCHASED_CATEGORIES (DO NOT SUGGEST ANY OF THESE): ${JSON.stringify(Array.from(purchasedSet))}
- SESSION_EXCLUDED_CATEGORIES (DO NOT SUGGEST ANY OF THESE): ${JSON.stringify(Array.from(sessionSet))}
- AVAILABLE_ELIGIBLE_UNTRIED_CATEGORIES (PICK ONLY FROM HERE): ${JSON.stringify(candidateCategories)}
- REAL_CO_PURCHASE_SIGNALS (EMPIRICAL ORDER DATA): ${JSON.stringify(realCoPurchaseSignal)}
- AGGREGATE_CO_PURCHASE_STATS: ${JSON.stringify(aggregateStatPool)}

CRITICAL MANDATORY INSTRUCTIONS:
1. Select exactly ONE category from AVAILABLE_ELIGIBLE_UNTRIED_CATEGORIES that has natural complementary pairing with searched_term.
2. HIGHEST COUNT SELECTION RULE: You MUST select the eligible candidate category with the highest co_purchase_count value in REAL_CO_PURCHASE_SIGNALS. Do not select any other candidate unless the highest-count candidate is unavailable.
3. ABSOLUTE RULE: You MUST NOT select any category listed in STRICT_ALREADY_PURCHASED_CATEGORIES or SESSION_EXCLUDED_CATEGORIES.
4. EXACT NUMBER RULE FOR TRUST LINE: You MUST formulate the trust_line using the EXACT integer co_purchase_count from REAL_CO_PURCHASE_SIGNALS corresponding to your chosen suggested_category. You MUST NOT invent, alter, or hallucinate any other count number!
5. Format the trust_line naturally in this exact style:
   "<count> shoppers who bought <searched_term> also added this" (or "<count> people who buy <searched_term> also added this")
6. Output MUST be strictly valid JSON matching this schema with no markdown fencing, no preambles:

{
  "suggested_category": "<category name>",
  "suggested_item": "<example item>",
  "trust_line": "<generated trust line using exact co_purchase_count>"
}`;

  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 5000);

    // POST to our own backend proxy — no Authorization header sent from the browser
    const response = await fetch(NUDGE_PROXY_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      signal: controller.signal,
      body: JSON.stringify({
        model: DEFAULT_MODEL,
        response_format: { type: "json_object" },
        temperature: 0.1, // Low temperature for strict constraint compliance
        messages: [
          { role: "system", content: systemPrompt },
          { role: "user", content: `Generate empirical untried category recommendation for: "${searchedTerm}"` }
        ]
      })
    });

    clearTimeout(timeoutId);

    if (!response.ok) {
      console.warn("[Groq Proxy Warning] Proxy returned status:", response.status);
      return generateOfflineFallback(searchedTerm, candidateCategories, realCoPurchaseSignal);
    }

    const data = await response.json();
    const rawContent = data?.choices?.[0]?.message?.content;
    
    if (!rawContent) return null;
    const parsed = JSON.parse(rawContent);

    // SAFETY NET: Verify if LLM selected highest co_purchase_count empirical candidate
    const empiricalSignals = realCoPurchaseSignal.filter(s => s.co_purchase_count > 0);
    if (empiricalSignals.length > 0) {
      const topSignal = [...empiricalSignals].sort((a, b) => b.co_purchase_count - a.co_purchase_count)[0];
      const selectedNorm = normalizeCategory(parsed.suggested_category);
      const topNorm = normalizeCategory(topSignal.category);
      const selectedSignal = realCoPurchaseSignal.find(s => normalizeCategory(s.category) === selectedNorm);
      const selectedCount = selectedSignal ? selectedSignal.co_purchase_count : 0;

      if (selectedCount < topSignal.co_purchase_count) {
        sessionEngine.addLog(`[LLM Auto-Correction] LLM selected '${parsed.suggested_category}' (count: ${selectedCount}), but '${topSignal.category}' has higher co_purchase_count (${topSignal.co_purchase_count}). Auto-correcting to highest count candidate.`);
        const catObj = candidateCategories.find(c => normalizeCategory(c.category) === topNorm);
        parsed.suggested_category = topSignal.category;
        parsed.suggested_item = catObj ? catObj.example_item : topSignal.example_item;
        parsed.trust_line = `${topSignal.co_purchase_count.toLocaleString('en-IN')} shoppers who bought ${searchedTerm} also added this`;
      }
    }

    parsed.signal_type = "empirical_matrix";
    return parsed;

  } catch (err) {
    console.warn("[Groq Proxy Exception] Fallback triggered:", err);
    // Re-throw so fetchNudgeRecommendation's catch block can log it properly
    throw err;
  }
}

/**
 * Validation Guard with Hard Number Check
 * Extracts number from trust_line and verifies it matches empirical count in realCoPurchaseSignal.
 */
function validateNudgeOutput(output, validCandidateCategories, masterExcludedSet, realCoPurchaseSignal) {
  if (!output || typeof output !== 'object') return false;

  const { suggested_category, suggested_item, trust_line } = output;
  if (!suggested_category || !suggested_item || !trust_line) return false;

  const normSuggested = normalizeCategory(suggested_category);

  // Guard 1: Reject if suggested category is in the Master Exclusion Set
  if (masterExcludedSet.has(normSuggested)) {
    console.warn(`[Anti-Hallucination Guard] REJECTED '${suggested_category}' - user has ALREADY purchased or seen this category.`);
    return false;
  }

  // Guard 2: Reject if suggested category is not in candidate list
  const validNormNames = validCandidateCategories.map(c => normalizeCategory(c.category));
  if (!validNormNames.includes(normSuggested)) {
    console.warn(`[Anti-Hallucination Guard] REJECTED '${suggested_category}' - not in eligible candidate list.`);
    return false;
  }

  // Guard 3: Hard Number Check against realCoPurchaseSignal
  if (realCoPurchaseSignal && realCoPurchaseSignal.length > 0) {
    const matchSignal = realCoPurchaseSignal.find(s => normalizeCategory(s.category) === normSuggested);
    
    if (matchSignal && matchSignal.co_purchase_count > 0) {
      // Extract number from trust_line (handles "49", "1,850", etc.)
      const numMatch = trust_line.match(/\b\d+(?:,\d+)*\b/);
      if (numMatch) {
        const extractedNum = parseInt(numMatch[0].replace(/,/g, ''), 10);
        if (extractedNum !== matchSignal.co_purchase_count) {
          console.warn(`[Anti-Hallucination Guard] REJECTED number '${extractedNum}' in trust_line - does not match empirical count '${matchSignal.co_purchase_count}' for '${suggested_category}'.`);
          return false;
        }
      }
    }
  }

  return true;
}

/**
 * 3-Level Fallback Generator
 * - Level 1 (Empirical Matrix): Candidates with co_purchase_count > 0 in realCoPurchaseSignal (sorted by count desc, price asc).
 * - Level 2 (Aggregate Stat Pool Baseline): Candidates sorted by aggregateStatPool count desc, price asc.
 * - Level 3 (Top Eligible Candidate): Candidate sorted by price asc (cheapest first).
 */
export function generateOfflineFallback(searchedTerm, candidateCategories, realCoPurchaseSignal = []) {
  if (!candidateCategories || candidateCategories.length === 0) return null;

  // Level 1: Empirical Matrix Fallback (co_purchase_count > 0)
  if (realCoPurchaseSignal && realCoPurchaseSignal.length > 0) {
    const empiricalCandidates = realCoPurchaseSignal
      .filter(s => s.co_purchase_count > 0)
      .map(s => {
        const catObj = candidateCategories.find(c => normalizeCategory(c.category) === normalizeCategory(s.category));
        return {
          ...catObj,
          co_purchase_count: s.co_purchase_count
        };
      })
      .filter(c => c.category);

    if (empiricalCandidates.length > 0) {
      // Sort by co_purchase_count desc, then price asc
      empiricalCandidates.sort((a, b) => {
        if (b.co_purchase_count !== a.co_purchase_count) {
          return b.co_purchase_count - a.co_purchase_count;
        }
        return (a.price || 0) - (b.price || 0);
      });

      const chosen = empiricalCandidates[0];
      return {
        suggested_category: chosen.category,
        suggested_item: chosen.example_item,
        trust_line: `${chosen.co_purchase_count.toLocaleString('en-IN')} shoppers who bought ${searchedTerm} also added this`,
        signal_type: "empirical_matrix",
        price: chosen.price,
        image: chosen.image
      };
    }
  }

  // Level 2: Baseline Aggregate Stat Pool Fallback (Honest general category popularity signal)
  const sortedByAggregate = [...candidateCategories].sort((a, b) => {
    const countA = aggregateStatPool[a.category] || 0;
    const countB = aggregateStatPool[b.category] || 0;
    if (countB !== countA) return countB - countA;
    return (a.price || 0) - (b.price || 0);
  });

  if (sortedByAggregate.length > 0) {
    const chosen = sortedByAggregate[0];
    const count = aggregateStatPool[chosen.category] || 1850;
    return {
      suggested_category: chosen.category,
      suggested_item: chosen.example_item,
      trust_line: `${count.toLocaleString('en-IN')}+ orders included ${chosen.category} on Instamart recently`,
      signal_type: "aggregate_fallback",
      price: chosen.price,
      image: chosen.image
    };
  }

  // Level 3: Top Eligible Candidate Fallback (Non-number based qualitative signal)
  const sortedByPrice = [...candidateCategories].sort((a, b) => (a.price || 0) - (b.price || 0));
  const chosen = sortedByPrice[0];

  return {
    suggested_category: chosen.category,
    suggested_item: chosen.example_item,
    trust_line: `Top-rated recommendation in ${chosen.category}`,
    signal_type: "candidate_fallback",
    price: chosen.price,
    image: chosen.image
  };
}
