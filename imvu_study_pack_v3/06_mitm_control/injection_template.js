// Example template for script rewrite injection
(function() {
  console.log("[INJECTION ACTIVE]");
  const originalDefineProperty = Object.defineProperty;
  Object.defineProperty = function(target, prop, descriptor) {
    try {
      if (/avatar|look|asset|render|controller|manager/i.test(String(prop))) {
        console.log("[DEFINE]", prop, descriptor);
      }
    } catch (e) {}
    return originalDefineProperty.apply(this, arguments);
  };
})();
