const test = require("node:test");
const assert = require("node:assert/strict");
const replay = require("./cache");

test("an extra FIFO slot can increase misses", () => {
  const trace = "123412512345".split("");
  const misses = size => replay(trace,size,"FIFO").filter(s => !s.hit).length;
  assert.deepEqual([misses(3),misses(4)], [9,10]);
});

test("hits change only LRU priority", () => {
  const keys = [..."ABCAD"];
  assert.equal(replay(keys,3,"FIFO").at(-1).victim,"A");
  const steps = replay(keys,3,"LRU");
  assert.equal(steps.at(-1).victim,"B");
  assert.deepEqual(steps[2].order, ["A","B","C"]);
});

test("reject zero capacity and unknown policies", () => {
  assert.throws(() => replay([],0,"FIFO"));
  assert.throws(() => replay([],2,"LFU"));
});
