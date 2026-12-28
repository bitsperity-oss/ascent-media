import test from "node:test";
import assert from "node:assert/strict";
import { stackTiles } from "../models/stack.js";
import { motion } from "../core/motion.js";
import { rainStack } from "../models/rain-stack.js";
test("A quarter square metre of rain spreads out without losing its three litres",()=>{
  for(const z of [1,30])for(let f=0;f<=240;f++){
    const tiles=rainStack(f/240,z);
    assert.equal(tiles.length,4);
    const litres=tiles.reduce((v,{size:[x,y,h]})=>v+x*y*h*1000/z,0);
    assert.ok(Math.abs(litres-3)<1e-10);
    for(const [i,tile] of tiles.entries())for(const other of tiles.slice(i+1))
      assert.ok(tile.at.some((v,k)=>Math.abs(v-other.at[k])>=tile.size[k]-1e-10),z+" · "+f);
    if(f===0||f===240){
      assert.equal(new Set(tiles.map(v=>v.at.slice(0,2).join(","))).size,f===0?1:4);
      const h=Math.max(...tiles.map(v=>v.at[2]+v.size[2]))*1000/z;
      assert.ok(Math.abs(h-(f===0?12:3))<1e-10);
    }
  }
  assert.throws(()=>rainStack(-1));
  assert.throws(()=>rainStack(.5,0));
});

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
