// Hook fetch for request/response inspection
(() => {
  const originalFetch = window.fetch;
  window.fetch = async function(...args) {
    const url = args[0];
    console.log("[FETCH REQUEST]", url, args);
    const res = await originalFetch.apply(this, args);
    try {
      console.log("[FETCH RESPONSE]", url, res.status, res.type);
    } catch (e) {}
    return res;
  };
})();
