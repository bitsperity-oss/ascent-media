import assert from "node:assert/strict";
import test from "node:test";
import { schoolPolynomial as poly } from "../models/polynomial.js";
import { signChart,extremes } from "../models/sign-chart.js";
import { Fraction as Q } from "../core/numbers.js";

test("Signs, parity and completeness including a residual quadratic with no real roots",()=>{
  const s=signChart(poly("-x^2*(2x−1)*(1+x²)"),[new Q(1,2),0]);
  assert.deepEqual(s.roots.map(r=>[r.count,r.left,r.right]),[[2,1,1],[1,1,-1]]);
  assert.deepEqual([-1,0,.25,.5,1].map(s.at),[1,0,1,0,-1]);
  assert.throws(()=>signChart(poly("x²-1"),[1]));
  assert.throws(()=>signChart(poly("x²"),[0,0]));
  assert.throws(()=>signChart(poly("x²-1"),[]));
  assert.throws(()=>signChart(poly("0"),[]));
});
test("A horizontal trail is not always a summit. Include boundaries only once and retain tied maxima.",()=>{
  const route=extremes(poly("x³−x^4/4"),[0,3],-1,4);
  assert.deepEqual(route.entries.map(r=>r.type),["boundary","stationary","high","boundary"]);
  const hill=extremes(poly("x³−3x²+5"),[0,2],0,3);
  assert.deepEqual(hill.highest.map(r=>Number(r.x)),[0,3]);
  assert.equal(hill.lowest[0].y.number(),1);
  const cubic=extremes(poly("x³-3x"),[-1,1],-3,3);
  assert.deepEqual(cubic.entries.map(r=>r.y.number()),[-18,2,-2,18]);
});
