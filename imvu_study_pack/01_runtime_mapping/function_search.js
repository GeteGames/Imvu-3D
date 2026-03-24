// Find relevant functions
for (const k in window) {
  try {
    if (typeof window[k] === "function" && /avatar|look|asset|render|wear/i.test(k)) {
      console.log(k);
    }
  } catch(e){}
}