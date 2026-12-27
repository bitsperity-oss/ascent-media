import test from "node:test";
import assert from "node:assert/strict";
import { contingency,recordsOf } from "../models/contingency.js";
import { Fraction as Q } from "../core/numbers.js";
import { weather } from "../scenes/weather.js";

test("Conditional ratios use different margins, including zero and degenerate events",()=>{
  for(let n=1;n<=12;n++)for(let a=0;a<=n;a++)for(let b=0;b<=n;b++){
    for(let k=Math.max(0,a+b-n);k<=Math.min(a,b);k++){
      const table=contingency(n,a,b,k),rev=table.transpose();
      assert.equal(table.independent,k*n===a*b);
      assert.equal(rev.independent,table.independent);
      for(const i of [0,1])for(const j of [0,1]){
        assert.equal(table.cells[i][j],rev.cells[j][i]);
        const ratio=table.givenRow(i,j);
        if(!table.cells[i][2])assert.equal(ratio,null);
        else{
          assert.ok(ratio.equals(rev.givenColumn(j,i)));
          assert.ok(ratio.mul(table.p(i,2)).equals(table.p(i,j)));
        }
      }
      for(const node of table.tree().nodes){
        if(!node.branches.length)continue;
        assert.ok(node.branches.reduce((a,v)=>a.add(new Q(...v.ratio)),new Q(0)).equals(1));
        for(const child of node.branches)assert.ok(child.mass.equals(node.mass.mul(new Q(...child.ratio))));
      }
    }
  }
  assert.throws(()=>contingency(0,0,0,0));
  assert.throws(()=>contingency(8,7,5,3));
});
test("Rows can be counted directly from marked observations",()=>{
  assert.deepEqual(weather.cells,[[6,2,8],[6,10,16],[12,12,24]]);
  const t=recordsOf(["RW","W","R","R",""],v=>v.includes("R"),v=>v.includes("W"));
  assert.deepEqual(t.cells,[[1,2,3],[1,1,2],[2,3,5]]);
  assert.ok(contingency(1000,100,135,90).givenColumn(0,0).equals(new Q(2,3)));
});
