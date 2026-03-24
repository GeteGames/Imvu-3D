// Collect asset-related URLs into an array for export
(() => {
  window.__assetUrls = [];

  const pushUrl = (url) => {
    try {
      if (typeof url === "string" && /asset|look|avatar|mesh|texture|wasm/i.test(url)) {
        window.__assetUrls.push(url);
        console.log("[URL CAPTURED]", url);
      }
    } catch (e) {}
  };

  const originalFetch = window.fetch;
  window.fetch = async function(...args) {
    pushUrl(args[0]);
    return originalFetch.apply(this, args);
  };

  const open = XMLHttpRequest.prototype.open;
  XMLHttpRequest.prototype.open = function(method, url) {
    pushUrl(url);
    return open.apply(this, arguments);
  };
})();
