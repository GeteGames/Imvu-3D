const _fetch = window.fetch;
window.fetch = async function(...args){
  console.log("FETCH >", args);
  return _fetch.apply(this, args);
};