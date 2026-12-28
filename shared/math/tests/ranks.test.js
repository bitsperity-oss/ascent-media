import test from "node:test";
import assert from "node:assert/strict";
import { scaleBars } from "../view/bars.js";
import { ranked,rankTransit } from "../view/ranks.js";
import { statistics } from "../models/chance.js";
test("stable ties and middle pair after reordering",()=>{
  const rank=ranked([4,1,6,2,2]);
  assert.deepEqual(rank.map(a=>a.rank),[3,0,4,1,2]);
  assert.deepEqual(rank.filter(a=>a.middle).map(a=>a.i),[4]);
  const values=[4,31,1,2];
  assert.deepEqual(ranked(values).filter(a=>a.middle).map(a=>a.value),[4,2]);
  assert.equal(statistics(values).median,3);
  assert.equal(statistics([4,1,31,2,2]).mean,8);
});

test("a day and its reading move together and never cross another reading or the time axis",()=>{
  const values=[4,1,6,2,2];
  const s=scaleBars({x:85,y:52,w:590,h:240,count:5,max:7,step:1});
  for(let f=0;f<=1200;f++){
    const {chart,join,badge,items}=rankTransit(values,s,f/1200);
    assert.ok(chart>=0&&chart<=1&&join>=0&&join<=1);
    assert.equal(chart*join,0);
    if(badge>0)assert.equal(join,1);
    for(const [i,t] of items.entries()){
      assert.equal(t.value,values[i]);
      assert.ok(t.number<t.tag-32);
      if(chart>0){
        assert.ok(Number.isInteger(t.slot));
        assert.equal(t.number,s.Y(values[i])-20);
        assert.equal(t.tag,s.baseline+35);
      }
      if(!Number.isInteger(t.slot))assert.equal(join,1);
      assert.ok(t.x-t.r>=s.x&&t.x+t.r<=s.x+s.w);
      assert.ok(t.y-t.r>=s.y&&t.y+t.r<=s.baseline);
      for(const q of items.slice(i+1)){
        assert.ok(Math.hypot(t.x-q.x,t.y-q.y)>2*t.r+7);
      }
    }
    assert.ok(items[3].x<items[4].x);
    if(f===0)assert.deepEqual(items.map(v=>v.slot),[0,1,2,3,4]);
    if(f===1200)assert.deepEqual(items.map(v=>v.slot),[3,0,4,1,2]);
  }
});
