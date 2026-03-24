// To be used with evaluateOnNewDocument / local override strategy
(() => {
  const originalDefineProperty = Object.defineProperty;

  Object.defineProperty = function(target, prop, descriptor) {
    try {
      if (prop && /avatar|look|asset|render|controller|manager/i.test(String(prop))) {
        console.log("[DEFINE_PROPERTY HIT]", { target, prop, descriptor });
      }
    } catch (e) {}
    return originalDefineProperty.apply(this, arguments);
  };

  const OriginalProxy = Proxy;
  window.Proxy = function(target, handler) {
    try {
      console.log("[PROXY CREATED]", target, handler);
    } catch (e) {}
    return new OriginalProxy(target, handler);
  };
})();
