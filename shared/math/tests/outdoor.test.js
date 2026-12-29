import {levels,receivers} from "../../../tools/math/heft/catchment.js";
import {apple,berry,portions,measures} from "../../../tools/math/heft/cups.js";
import {faces,glowCards} from "../../../tools/math/heft/lanterns.js";
import {bank} from "../../../tools/math/heft/inlet.js";
import {fine} from "../../../src/m06i14/logbook.js";
import {benches,festival} from "../../../tools/math/heft/news.js";
import {pileRail,stripLength,lineOfTape} from "../../../tools/math/heft/bindery.js";
import {runs} from "../../../src/m06f14/order.js";
import {position,gauges} from "../../../tools/math/heft/gauge.js";
import {decimalStaff} from "../models/decimal-staff.js";
import {test} from "node:test";
import assert from "node:assert/strict";
import {mosaic,tiles,basins} from "../../../tools/math/heft/mosaic.js";
import {board,plan,trial,old,letters,checkNew,checkRepair,initial}
  from "../../../src/m06b12/tiles.js";

test("Tiles are physically interchangeable with each basin and match the repair task",()=>{
  const units=svg=>svg.match(/width="18" height="18"/g).length;
  assert.equal(units(tiles()),24);
  assert.ok(tiles().includes(initial));
  assert.equal(units(basins()),12+16);
  assert.ok(basins().includes('width="36" height="36"'));
  assert.deepEqual(letters.map(k=>[...plan].filter(l=>l===k).length),[6,7,7,4]);
  const perimeter=ids=>board.points(ids).reduce((total,a)=>total+4-
    board.points(ids).filter(b=>Math.abs(a.x-b.x)+Math.abs(a.y-b.y)===1).length,0);
  assert.deepEqual([perimeter(old),perimeter(trial)],[10,14]);
  assert.ok(!checkNew({pins:trial}));
  assert.ok(!checkRepair({pins:["D3","F3"]}));
  let count=0;
  for(const a of board.cells)for(const b of board.cells){
    if(a.i<b.i&&!checkRepair({pins:[a.id,b.id]}))count++;
  }
  assert.equal(count,49);
  assert.equal(mosaic.first.id,"brunnen");
});

test("Only the expected inner ticks coincide on the equal-length paper scales",()=>{
  assert.equal(position(12,5)-position(12,0),70);
  assert.equal(position(100,25),position(12,3));
  assert.ok(position(100,41)<position(12,5)&&position(12,5)<position(100,42));
  assert.equal(gauges([12,28,30,18]).match(/<circle /g),null);
  const ticks=n=>Array.from({length:n-1},(_,i)=>position(n,i+1));
  assert.deepEqual(ticks(12).filter(n=>ticks(28).includes(n)),[44,86,128]);
  for(const [n,k] of [[12,3],[28,3],[30,9],[18,1],[36,3],[44,3]]){
    assert.equal(decimalStaff(n).count,k);
    assert.equal(gauges([n],true).match(/<circle /g).length,k);
  }
});

test("The full-size tape and three paper stacks have the measured lengths in the book",()=>{
  assert.ok(lineOfTape().includes('width="125" height="13"'));
  const two=runs[2];
  const a=stripLength(two.left),b=stripLength(two.right);
  assert.equal(a+a,stripLength(runs[5].left));
  assert.deepEqual([a,b],[48,60]);
  assert.deepEqual([...pileRail().matchAll(/width="(\d+)" height="13"/g)].map(m=>Number(m[1])),[48,48,60]);
  assert.ok(!two.left.shown.mul(2).equals(runs[5].left.shown));
});

test("Six movable rows and a second real count distinguish relative and absolute changes",()=>{
  assert.equal(benches().match(/<circle /g).length,48);
  assert.equal(benches().match(/width="170" height="15"/g).length,6);
  assert.equal(String(festival.change),"-25");
  assert.equal(String(festival.points),"5");
  assert.equal(String(festival.relative),"20");
});

test("The print has the bank from the film with the same scale along both axes",()=>{
  for(const p of fine.points){
    const x=6+10*p.x.number(),y=78-10*p.w.number();
    assert.deepEqual(bank.find(v=>v[0]===x),[x,y]);
  }
  assert.ok(bank.every(([x,y],i)=>x>=6&&x<=166&&y>=1&&y<=78&&(!i||x>bank[i-1][0])));
});

test("Every number from zero to 31 corresponds to exactly one selection of cards",()=>{
  const keys=new Set();
  for(let n=0;n<32;n++){
    const cards=[0,1,2,3,4].filter(i=>faces(i).includes(n));
    const key=cards.join(",");
    assert.ok(!keys.has(key));keys.add(key);
    assert.equal(cards.reduce((v,i)=>v+faces(i)[0],0),n);
  }
  for(let i=0;i<5;i++)assert.equal(faces(i).length,16);
  assert.equal(glowCards().match(/<rect /g).length,6);
  assert.deepEqual(faces(3),[8,9,10,11,12,13,14,15,24,25,26,27,28,29,30,31]);
});

test("Every movable drop exactly fits a printed cell and survives the unit change",()=>{
  for(const [q,qty,slots,mm,rest] of [[apple,15,16,14,"7/8"],[berry,10,12,13,"1/3"]]){
    const count=html=>html.split('width="'+mm+'" height="15"').length-1;
    assert.equal(count(portions(q)),qty);
    assert.equal(count(measures(q)),slots);
    assert.equal(measures(q,true).match(/M0 -4C/g).length,qty);
    assert.equal(String(q.fraction),rest);
  }
});

test("The inner depth and the rainfall agree only at the reference opening",()=>{
  assert.ok(levels().includes("M28 2V49H128V2"));
  const [a,b,c]=receivers;
  assert.ok(a.height(150).equals(15));
  for(const rain of [1,5,8,12]){
    assert.ok(a.height(a.amount(rain)).equals(rain));
    assert.ok(b.height(b.amount(rain)).equals(2*rain));
  }
  assert.ok(c.height(c.amount(8)).equals(12));
});
