// Hook XHR because many runtimes still use it
(() => {
  const open = XMLHttpRequest.prototype.open;
  const send = XMLHttpRequest.prototype.send;

  XMLHttpRequest.prototype.open = function(method, url) {
    this.__dbg = { method, url };
    console.log("[XHR OPEN]", method, url);
    return open.apply(this, arguments);
  };

  XMLHttpRequest.prototype.send = function(body) {
    console.log("[XHR SEND]", this.__dbg, body);
    this.addEventListener("load", () => {
      console.log("[XHR LOAD]", this.__dbg, this.status);
    });
    return send.apply(this, arguments);
  };
})();
