// Runtime enumeration: surface exposed objects
for (const k in window) {
  try {
    const v = window[k];
    if (v && (typeof v === "object" || typeof v === "function")) {
      console.log("[RUNTIME]", k, v);
    }
  } catch (e) {}
}
