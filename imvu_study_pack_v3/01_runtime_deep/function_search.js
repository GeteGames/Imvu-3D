// Search globally exposed candidate functions
for (const k in window) {
  try {
    if (typeof window[k] === "function" && /avatar|look|asset|render|wear|dress|mesh|scene/i.test(k)) {
      console.log("[CANDIDATE FUNCTION]", k, window[k]);
    }
  } catch (e) {}
}
