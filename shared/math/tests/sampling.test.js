import assert from "node:assert/strict";
import test from "node:test";
import { counts,places,observation,surveys } from "../scenes/sampling.js";
test("One fixed model meadow supplies the census and each sample in the film",()=>{
  assert.equal(observation(counts,places).mean,4);
  assert.equal(observation(counts,places.slice(0,8)).mean,7);
  const a=surveys(3);
  assert.deepEqual(a.map(s=>s.mean),[3.625,4.25,3.125]);
  assert.ok(a.every(s=>new Set(s.sites).size===8));
});
