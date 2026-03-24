// Very early-stage WASM memory probe template
(() => {
  const originalInstantiate = WebAssembly.instantiate;
  WebAssembly.instantiate = async function(bufferSource, importObject) {
    const result = await originalInstantiate.apply(this, arguments);
    try {
      const instance = result.instance || result;
      const exportsObj = instance.exports || {};
      for (const k of Object.keys(exportsObj)) {
        if (exportsObj[k] instanceof WebAssembly.Memory) {
          console.log("[WASM MEMORY FOUND]", k, exportsObj[k]);
          const bytes = new Uint8Array(exportsObj[k].buffer, 0, Math.min(256, exportsObj[k].buffer.byteLength));
          console.log("[WASM MEMORY FIRST BYTES]", Array.from(bytes));
        }
      }
    } catch (e) {
      console.warn("[WASM MEMORY PROBE ERROR]", e);
    }
    return result;
  };
})();
