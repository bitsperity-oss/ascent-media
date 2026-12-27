import test from "node:test";
import assert from "node:assert/strict";
import { stackTiles } from "../models/stack.js";
import { motion } from "../core/motion.js";
test("centimetre model of a litre keeps all one hundred slabs in both passes",()=>{
  for(const [t,columns,h] of [[0,100,.1],[18,10,1],[35,1,10]]){
    const tiles=stackTiles(motion(t));
    assert.equal(new Set(tiles.map(v=>v.at.slice(0,2).join(","))).size,columns);
    assert.ok(Math.abs(Math.max(...tiles.map(v=>v.at[2]+v.size[2]))-h)<1e-8);
    assert.equal(tiles.reduce((v,t)=>v+t.size.reduce((a,b)=>a*b),0),1000);
  }
  for(let frame=0;frame<=350;frame++){
    const t=frame/10;
    const tiles=stackTiles(motion(t));
    for(let i=0;i<tiles.length-1;i++)for(let j=i+1;j<tiles.length;j++)
      assert.ok(tiles[i].at.some((v,k)=>Math.abs(v-tiles[j].at[k])>=tiles[i].size[k]-1e-8));
  }
});
