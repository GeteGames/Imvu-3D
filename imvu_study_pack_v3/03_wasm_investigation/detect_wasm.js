// Detect WASM-related network resources and instantiation
(() => {
  const originalInstantiate = WebAssembly.instantiate;
  WebAssembly.instantiate = async function(...args) {
    console.log("[WASM instantiate]", args);
    return originalInstantiate.apply(this, args);
  };

  const originalInstantiateStreaming = WebAssembly.instantiateStreaming;
  if (originalInstantiateStreaming) {
    WebAssembly.instantiateStreaming = async function(...args) {
      console.log("[WASM instantiateStreaming]", args);
      return originalInstantiateStreaming.apply(this, args);
    };
  }

  const originalFetch = window.fetch;
  window.fetch = async function(...args) {
    const url = String(args[0] || "");
    if (url.includes(".wasm")) {
      console.log("[WASM FETCH]", url);
    }
    return originalFetch.apply(this, args);
  };
})();
