import test from "node:test";
import assert from "node:assert/strict";
import { litreView,litreSlabs } from "../scenes/litre-tiles.js";
import { motion } from "../core/motion.js";

test("Der goldene Quadratdezimeter geht ohne Verschnitt von der linken oberen Ecke auf den Literwürfel",()=>{
  for(const reduced of [true,false]){
    for(const [t,columns,z] of [[0,100,0],[24,10,.9],[54,1,9.9],[64,1,9.9]]){
      const {tiles,c}=litreView(motion(t,reduced)),gold=tiles[99];
      assert.equal(new Set(tiles.map(v=>v.at.slice(0,2).join(","))).size,columns);
      assert.equal(tiles.reduce((v,t)=>v+t.size.reduce((a,b)=>a*b),0),1000);
      assert.ok(Math.abs(gold.at[2]-z)<1e-10);
      if(t===0){
        const [x,y]=c.project(gold.at);
        assert.ok(x<94&&y<81);
      }
    }
  }
});

test("In beiden Bewegungseinstellungen bleibt der ganze Stapel im Bild",()=>{
  for(const reduced of [true,false])for(let i=0;i<=640;i++){
    const t=i/10,{c,tiles}=litreView(motion(t,reduced));
    const slabs=litreSlabs(tiles);
    assert.equal(slabs.reduce((v,t)=>v+t.size.reduce((a,b)=>a*b),0),1000);
    assert.equal(slabs.at(-1),tiles.at(-1));
    for(const {at:[x,y,z]} of tiles){
      if(reduced)assert.ok(Math.abs(z*10-Math.round(z*10))<1e-7);
      for(const u of [x,x+10])for(const v of [y,y+10])for(const w of [z,z+.1]){
        const [a,b]=c.project([u,v,w]);
        if(a<=12||a>=748||b<=12||b>=388)assert.fail(JSON.stringify({t,a,b,reduced}));
      }
    }
  }
});
