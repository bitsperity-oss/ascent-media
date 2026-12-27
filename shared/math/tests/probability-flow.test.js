import test from "node:test";
import assert from "node:assert/strict";
import { massFlow } from "../models/probability-flow.js";
import { contingency } from "../models/contingency.js";

test("Swapping event order keeps every source and destination interval intact",()=>{
  for(const t of [contingency(24,8,12,6),contingency(1000,100,135,90),contingency(1,0,1,0)]){
    const map=massFlow(t),reverse=massFlow(t.transpose());
    assert.deepEqual(map.source,[t.a,t.total-t.a]);
    assert.deepEqual(map.destination,[t.b,t.total-t.b]);
    for(const {i,j,count,left,right} of map.links){
      assert.deepEqual(reverse.links[2*j+i],{i:j,j:i,count,left:right,right:left});
    }
  }
});
