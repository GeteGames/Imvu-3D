const origBuffer = WebGLRenderingContext.prototype.bufferData;
WebGLRenderingContext.prototype.bufferData = function(...args){
  console.log("BUFFER >", args);
  return origBuffer.apply(this, args);
};