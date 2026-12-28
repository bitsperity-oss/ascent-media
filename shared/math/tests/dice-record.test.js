import assert from "node:assert/strict";
import test from "node:test";
import { diceRecord } from "../models/dice-record.js";
import { motion } from "../core/motion.js";

test("Sortieren der Aufzeichnung erhält jeden Wurf und die Reihenfolge innerhalb der Teilmengen",()=>{
  for(const columns of [2,3,7,8,10]){
    const rolls=Array.from({length:5*columns},(_,i)=>(i*7+Math.floor(i/4))%6+1);
    const {hits,positions,list,order}=diceRecord(rolls,6,columns);
    assert.deepEqual(order.map(i=>list[i].hit),list.map(v=>v.hit).sort().reverse());
    assert.ok(hits>0&&hits<rolls.length);
    assert.equal(hits,rolls.filter(v=>v===6).length);
    assert.deepEqual(order.slice(0,hits),list.filter(v=>v.hit).map(v=>v.i));
    assert.deepEqual(order.slice(hits),list.filter(v=>!v.hit).map(v=>v.i));
    assert.deepEqual(list.map(r=>r.n),rolls);
    assert.deepEqual(positions(motion(0)),list.map(v=>v.from));
    assert.deepEqual(positions(motion(8)),list.map(v=>v.to));
    for(let i=0;i<=500;i++){
      const rows=positions(motion(i/60));
      for(const [j,[x,y,r]] of rows.entries()){
        assert.ok(x>r*1.17&&x+r*1.17<760&&y>r*1.17&&y+r*1.17<360);
        for(let l=0;l<j;l++){
          const [a,b,s]=rows[l];
          assert.ok(Math.max(Math.abs(x-a),Math.abs(y-b))>1.17*(r+s));
        }
      }
    }
  }
  for(const args of [[[7],6,1],[[1],5,2],[[1,6],0,2],[[1,7],2,2]]){
    assert.throws(()=>diceRecord(...args),RangeError);
  }
});
