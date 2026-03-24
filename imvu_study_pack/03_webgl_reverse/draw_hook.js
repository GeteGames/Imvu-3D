const origDraw = WebGLRenderingContext.prototype.drawElements;
WebGLRenderingContext.prototype.drawElements = function(...args){
  console.log("DRAW >", args);
  return origDraw.apply(this, args);
};