// observa mudanças no DOM + canvas
const observer = new MutationObserver((mutations) => {
  console.log("DOM mudou", mutations);
});

observer.observe(document.body, {
  childList: true,
  subtree: true,
});
