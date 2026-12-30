function replay(keys, limit, policy) {
  if (!Number.isInteger(limit) || limit < 1) throw new Error("Invalid capacity");
  if (!["FIFO", "LRU"].includes(policy)) throw new Error("Unknown policy");
  const cache = new Set();
  return keys.map(key => {
    const hit = cache.has(key);
    let victim = null;
    if (!hit && cache.size === limit) {
      victim = cache.values().next().value;
      cache.delete(victim);
    }
    if (hit && policy === "LRU") cache.delete(key);
    cache.add(key);
    return {key, hit, victim, order: [...cache]};
  });
}
if (typeof module !== "undefined") module.exports = replay;
