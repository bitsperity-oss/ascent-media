import test from "node:test";
import assert from "node:assert/strict";
import { boxClearance } from "../core/footprints.js";
import { motion } from "../core/motion.js";
import { gridLayout } from "../view/book.js";
import { calendar,dayPosition } from "../scenes/weather.js";
import { weatherTable,sortedDays } from "../scenes/sort-days.js";
import { bedPosition,bedBranch,gatherBeds } from "../scenes/sort-trays.js";
import { trayColumns } from "../scenes/tray-columns.js";

// Nominal footprints include the markings and the bodies, not drop shadows.
function clear(items,dx,dy){
  for(let i=0;i<items.length;i++){
    const [x,y,size]=items[i];
    for(let j=0;j<i;j++){
      const [u,v,w]=items[j],r=(size+w)/2;
      if(!(Math.abs(x-u)>=dx*r-1e-10||Math.abs(y-v)>=dy*r-1e-10))
        assert.fail("Nachbarn überdecken einander "+JSON.stringify([items[i],items[j]]));
    }
  }
}

test("all 24 days reach the correct cell and remain countable while sorting",()=>{
  const {cell}=gridLayout(weatherTable.weights,4,weatherTable);
  const target=(row,col)=>cell(row+1,col+1);
  const start=sortedDays(motion(0),target),end=sortedDays(motion(17),target);
  assert.deepEqual(start,calendar.map(e=>[...dayPosition(e),1]));
  const counts=[[0,0],[0,0]];
  for(const [i,e] of calendar.entries()){
    const row=Number(!e.rain),col=Number(!e.wind),[x,y]=target(row,col);
    const [a,b,size]=end[i];
    assert.ok(Math.abs(a-x)+58*size<112&&Math.abs(b-y)+37*size<43);
    counts[row][col]++;
  }
  assert.deepEqual(counts,[[6,2],[6,10]]);
  for(const calm of [false,true])for(let i=0;i<=1700;i++)
    clear(sortedDays(motion(i/100,calm),target),119,74);
});

const beds=trayColumns(4,{tray:()=>{},y:334,height:270});
test("four binary branches expose one additional place per step without superposed trays",()=>{
  for(const calm of [false,true])for(let index=0;index<4;index++){
    for(let i=0;i<=350;i++){
      const m=motion(7*index+i/50,calm);
      const poses=beds.paths.map(row=>bedBranch(row,index,m)).filter(Boolean);
      const doubled=calm?i>=103:i>85;
      assert.equal(poses.length,2**(index+Number(doubled)));
      clear(poses.map(p=>[p.x,p.y,p.width]),1.04,.358);
      if(i===350){
        assert.ok(poses.every(p=>p.known===index+1));
        assert.equal(new Set(poses.map(p=>p.bits.slice(0,index+1).join(""))).size,poses.length);
      }
    }
  }
});

test("sixteen distinct seed beds retain their order within each germination count",()=>{
  const initial=beds.paths.map(row=>bedPosition(row.bits,4));
  const settled=beds.paths.map(row=>[...beds.slot(row),beds.width]);
  for(const calm of [false,true])for(let i=0;i<=780;i++){
    const pose=gatherBeds(motion(i/100,calm));
    const slots=beds.paths.map((row,j)=>pose(row,settled[j]));
    clear(slots,1.04,.358);
    if(!i)assert.deepEqual(slots,initial);
    if(i===780)assert.deepEqual(slots,settled);
  }
  assert.deepEqual(beds.totals,[1,4,6,4,1]);
});

test("entrance and landing keep their spacing even strictly between rendered frames",()=>{
  const {cell}=gridLayout(weatherTable.weights,4,weatherTable);
  const target=(row,col)=>cell(row+1,col+1);
  const leaves=t=>sortedDays(motion(t),target).map(([x,y,d])=>[x,y,119*d,74*d]);
  const planters=t=>{
    const pose=gatherBeds(motion(t));
    return beds.paths.map(row=>{
      const [x,y,w]=pose(row,[...beds.slot(row),beds.width]);
      return [x,y,w*1.04,w*.358];
    });
  };
  for(const [layout,a,b] of [[leaves,2,5],[leaves,14,17],[planters,0,1],[planters,6.6,7.8]]){
    const {gap}=boxClearance(layout(a),layout(b));
    assert.ok(gap>=.95,"Abstand im Übergang bei "+a+" s beträgt "+gap);
  }
  for(let n=0;n<4;n++){
    const parent=t=>beds.paths.map(row=>bedBranch(row,n,motion(7*n+t)))
      .filter(Boolean).map(({x,y,width:w})=>[x,y,w*1.04,w*.358]);
    assert.ok(boxClearance(parent(0),parent(1.7)).gap>0);
  }
});
