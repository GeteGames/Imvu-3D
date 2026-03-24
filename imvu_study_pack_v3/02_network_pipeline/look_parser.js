function parseLook(url) {
  const ids = url.split("/").pop().split(",");
  return ids.map(Number);
}
