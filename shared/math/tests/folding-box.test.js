import test from "node:test";
import assert from "node:assert/strict";
import { foldingBox,tabEdge,sameEdge } from "../models/folding-box.js";
import { faceArea } from "../models/hinges.js";
import { distance } from "../models/plane.js";

test("Jede der 24 Teilkanten hat genau eine Partnerkante am geschlossenen Quader",()=>{
  for(const dims of [[2,2,2],[4,2,3],[5,4,1]]){
    const net=foldingBox(...dims),full=net.at(1);
    const all=[..."ABCDEF"].flatMap(f=>[..."brtl"].map(e=>f+e));
    for(const code of all){
      const mates=all.filter(other=>other!==code&&sameEdge(tabEdge(full,code),tabEdge(full,other)));
      assert.equal(mates.length,1);
    }
    for(const [a,b] of [["Al","Dr"],["Fl","Dt"],["Ft","Ct"],["Et","Cb"]])
      assert.ok(sameEdge(tabEdge(full,a),tabEdge(full,b)));
    assert.ok(!sameEdge(tabEdge(full,"Fl"),tabEdge(full,"Bt")));
    for(let i=0;i<=36;i++){
      const step=net.at(Math.min(1,i/12),Math.min(1,Math.max(0,i/12-1)),Math.max(0,i/12-2));
      for(const [a,b] of [["Ar","Bl"],["Br","Cl"],["Cr","Dl"],["Ab","Eb"],["At","Fb"]])
        assert.ok(sameEdge(tabEdge(step,a),tabEdge(step,b)));
      const surface=step.panels.reduce((s,p)=>s+faceArea(p.vertices),0);
      assert.ok(Math.abs(surface-full.O)<1e-7);
    }
  }
});
test("Zwei obere Laschen treffen deckungsgleich aufeinander, unten bleibt offen",()=>{
  const net=foldingBox(2,2,2,{overlap:true}),full=net.at(1);
  const [a,b]=full.panels.slice(-2);
  assert.ok(a.vertices.every(p=>b.vertices.some(v=>distance(v,p)<1e-8)));
  assert.ok(a.vertices.every(p=>Math.abs(p[2]-2)<1e-8));
  assert.ok(sameEdge(tabEdge(net.at(.51,.43,.28),"Eb"),tabEdge(net.at(.51,.43,.28),"Ct")));
});
