import test from "node:test";
import assert from "node:assert/strict";
import { detailLevels,detailFit,detailWindow } from "../models/detail-window.js";

test("the full artwork fits, every zoom is isotropic and a phone starts enlarged",()=>{
  for(const [w,h] of [[760,400],[520,630],[601,601]]){
    for(const viewport of [[294,522],[360,604],[1190,600],[670,228],[480,480]]){
      const fit=detailFit([w,h],viewport);
      const full=fit.size(1);
      assert.ok(full.every((v,i)=>v<=viewport[i]));
      assert.ok(full.some((v,i)=>v===viewport[i]));
      assert.ok(detailLevels.includes(fit.start));
      for(const level of detailLevels){
        const [a,b]=fit.size(level);
        assert.ok(Math.abs(a/w-b/h)<.5/w+.5/h+1e-12);
      }
    }
  }
  assert.equal(detailFit([760,400],[360,604]).start,2.5);
  const handset=detailFit([760,400],[370,580]);
  assert.equal(handset.forRegion([18,24,325,320]),2);
  assert.equal(handset.forRegion([36,32,590,96]),2.5);
  assert.equal(handset.forRegion([62,114,200,76]),2.5);
  assert.equal(handset.forRegion([169,180,422,56,29]),1.5);
  assert.equal(handset.forRegion([169,180,422,56,19]),2.5);
  assert.equal(handset.forRegion([169,180,260,56,32]),2.5);
  assert.throws(()=>handset.forRegion([5,4,50,31,NaN]),RangeError);
  assert.throws(()=>handset.forRegion([0,0,15,0]),RangeError);
  assert.equal(detailFit([760,400],[1190,600]).start,1);
  assert.throws(()=>detailFit([0,5],[11,1]),RangeError);
  assert.throws(()=>detailWindow([1,0],[11,1]),RangeError);
  assert.throws(()=>detailWindow([1,1],[11,1],[NaN,0]),RangeError);
});

test("letterboxing, touch overscroll and limits refer to the same corners",()=>{
  const edge=detailWindow([800,400],[364,510],[996,-90]);
  assert.deepEqual(edge.box,[436/800,0,364/800,1]);
  assert.deepEqual(edge.at([364,0]),[1,0]);
  assert.deepEqual(edge.at([0,510]),[436/800,1]);
  assert.deepEqual(edge.at(),[618/800,.5]);
  assert.deepEqual(edge.scroll([.5,.9]),[218,0]);
  const fit=detailWindow([400,700],[850,350],[-10,35]);
  assert.deepEqual(fit.at([225,0]),[0,.05]);
  assert.deepEqual(fit.at([625,350]),[1,.55]);
  assert.deepEqual(fit.scroll([.7,1]),[0,350]);
});

test("a chosen point stays under the pointer when zooming in and back",()=>{
  for(const view of [[320,495],[808,267],[1380,720]]){
    const fit=detailFit([760,400],view);
    for(const level of detailLevels.slice(0,-1)){
      const small=fit.size(level),large=fit.size(4);
      const origin=detailWindow(small,view).scroll([.5,.5]);
      const first=detailWindow(small,view,origin);
      const next=detailWindow(large,view);
      for(let i=0;i<35;i++)for(let j=0;j<21;j++){
        const point=[view[0]*(.1+.8*i/34),view[1]*(.1+.8*j/20)];
        const target=first.at(point);
        const offset=next.scroll(target,point);
        const final=detailWindow(large,view,offset);
        const actual=final.at(point);
        for(let k=0;k<2;k++){
          if(offset[k]===0||offset[k]===Math.max(0,large[k]-view[k]))continue;
          assert.ok(Math.abs(actual[k]-target[k])<1e-12);
          assert.ok(Math.abs(first.scroll(actual,point)[k]-origin[k])<1e-10);
        }
      }
    }
  }
});
