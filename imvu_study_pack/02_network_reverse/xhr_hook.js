const open = XMLHttpRequest.prototype.open;
XMLHttpRequest.prototype.open = function(method, url){
  console.log("XHR >", method, url);
  return open.apply(this, arguments);
};