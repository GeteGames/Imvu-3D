// Enumerate runtime objects
for (const k in window) {
  try {
    if (window[k] && typeof window[k] === "object") {
      console.log(k, window[k]);
    }
  } catch(e){}
}