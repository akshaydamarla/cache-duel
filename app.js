const byId = id => document.getElementById(id);
const trace = byId("trace"), slots = byId("slots"), results = byId("results");

function add(parent, tag, text, cls = "") {
  const node = document.createElement(tag);
  node.textContent = text;
  node.className = cls;
  parent.append(node);
  return node;
}

function render() {
  const keys = trace.value.trim().split(/\s+/);
  results.replaceChildren();
  if (!keys[0] || keys.length > 60 || keys.some(k => k.length > 8)) {
    byId("message").textContent = "Use 1–60 space-separated keys, up to 8 characters each.";
    return;
  }
  const capacity = Number(slots.value);
  const counts = [];
  for (const policy of ["FIFO", "LRU"]) {
    const steps = replay(keys, capacity, policy);
    const misses = steps.filter(s => !s.hit).length;
    counts.push(misses);
    const panel = add(results, "article", "");
    add(panel, "h2", policy + " · " + misses + (misses === 1 ? " miss" : " misses"));
    const table = add(panel, "table", "");
    const header = table.createTHead().insertRow();
    for (const title of ["Key", "Result", "Cache", "Out"]) add(header, "th", title);
    const body = table.createTBody();
    for (const step of steps) {
      const row = body.insertRow();
      add(row, "td", step.key);
      add(row, "td", step.hit ? "Hit" : "Miss", step.hit ? "hit" : "miss");
      add(row, "td", step.order.join("  "));
      add(row, "td", step.victim ?? "—");
    }
  }
  const extra = replay(keys, capacity + 1, "FIFO").filter(s => !s.hit).length;
  byId("message").textContent = "FIFO with one extra slot: " + counts[0] + " → " + extra +
    " misses." + (extra > counts[0] ? " More space caused more misses." : "");
}

document.querySelector("form").onsubmit = event => { event.preventDefault(); render(); };
byId("anomaly").onclick = () => { trace.value = "1 2 3 4 1 2 5 1 2 3 4 5"; slots.value = 3; render(); };
byId("reset").onclick = () => { document.querySelector("form").reset(); render(); };
render();
