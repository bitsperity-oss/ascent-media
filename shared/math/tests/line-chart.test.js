import { lineChart } from "../models/line-chart.js";
import assert from "node:assert/strict";
import test from "node:test";
test("piecewise linear observations, repeated levels and horizontal segments",()=>{
  const gauge=lineChart([[6,4],[8,9],[10,7],[12,2]]);
  assert.deepEqual(gauge.times(9),[[8,8]]);
  assert.deepEqual(gauge.times(7),[[7.2,7.2],[10,10]]);
  assert.equal(gauge.at(7),6.5);
  assert.deepEqual(gauge.until(8),[[6,4],[8,9]]);
  assert.deepEqual(gauge.until(7),[[6,4],[7,6.5]]);
  assert.deepEqual(lineChart([[0,1],[1,2],[2,2],[3,2],[4,0]]).times(2),[[1,3]]);
  assert.throws(()=>lineChart([[2,1],[2,2]]));
});
test("volume stops at zero, even when a formula could continue",()=>{
  const graph=lineChart([[0,18],[6,0]]);
  assert.equal(graph.at(2.5),10.5);
  assert.equal(graph.at(6),0);
  assert.equal(graph.at(6.01),undefined);
  assert.equal(graph.at(-1),undefined);
  assert.deepEqual(graph.until(7),[[0,18],[6,0]]);
  assert.deepEqual(graph.times(0),[[6,6]]);
});
