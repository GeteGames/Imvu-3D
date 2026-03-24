// Probe nested trees without exploding too much
function walk(obj, path = "root", depth = 0, maxDepth = 3, seen = new WeakSet()) {
  if (!obj || (typeof obj !== "object" && typeof obj !== "function")) return;
  if (seen.has(obj)) return;
  seen.add(obj);
  if (depth > maxDepth) return;

  for (const key of Object.keys(obj)) {
    let value;
    try {
      value = obj[key];
    } catch (e) {
      continue;
    }
    const current = `${path}.${key}`;
    if (/avatar|look|asset|render|wear|dress|mesh|scene|controller|manager/i.test(current)) {
      console.log("[TREE HIT]", current, value);
    }
    if (value && (typeof value === "object" || typeof value === "function")) {
      walk(value, current, depth + 1, maxDepth, seen);
    }
  }
}

// Example:
// walk(window, "window", 0, 2);
