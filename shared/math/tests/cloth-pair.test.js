import {test} from "node:test";
import assert from "node:assert/strict";
import {rightPanel,triangularTiling} from "../models/cloth-pair.js";
import {det,minus,foot} from "../models/geometry.js";
import {distance} from "../models/plane.js";
import {practiceBook} from "../models/practice-book.js";
import {awningSheets} from "../../../src/m06i13/cuts.js";
import {checkAnswer,evaluate} from "../tasks/answer.js";

const near=(x,y)=>assert.ok(Math.abs(x-y)<1e-8,x+" ≠ "+y);
const length=path=>path.slice(1).reduce((s,p,i)=>s+distance(path[i],p),0);
const contents=path=>path.slice(1).reduce((s,p,i)=>s+det(path[i],p),0)/2;
const closed=p=>[...p,p[0]];

test("Two measurements of the same cloth, every join, same area even when the exposed edges change",()=>{
  for(let u=2;u<=16;u++)for(let v=1;v<u;v++)for(const scale of [1,2,7]){
    const a=scale*(u*u-v*v),b=scale*2*u*v,c=scale*(u*u+v*v);
    for(const [w,h] of [[a,b],[b,a]]){
      const q=rightPanel(w,h,c);
      near(q.area.number(),w*h/2);
      assert.equal(q.shortest,2*(w+h));
      for(const layout of q.layouts){
        const {seam,join,outside,taped,boundary,area,edge}=layout;
        near(length(boundary),outside);
        near(Math.abs(contents(boundary)),area.number());
        near(length(join),seam);
        near(taped,length(boundary)+length(join));
        near(2*q.rim-outside,2*seam);
        for(const gap of [0,.5,12]){
          const [one,two]=layout.spread(gap);
          for(const panel of [one,two]){
            near(length(closed(panel)),w+h+c);
            near(contents(closed(panel)),q.area.number());
          }
          near(distance(one[edge],two[(edge+1)%3]),gap);
          near(distance(two[edge],one[(edge+1)%3]),gap);
        }
      }
    }
  }
  for(const edges of [[3,4,6],[1,1,1],[0,2,2],[3,4,-5],[1.5,2,2.5]])assert.throws(()=>rightPanel(...edges));
  assert.throws(()=>rightPanel(3,4,5).joined(4));
  assert.throws(()=>rightPanel(3,4,5).joined(0).spread(-1));
});

test("The triangular rows cover the sheet exactly. Every inner segment has two neighbours, every boundary segment one",()=>{
  for(const [w,h] of [[3,4],[12,5],[15,8]])for(let n=1;n<=20;n++){
    const {tiles,outline}=triangularTiling(w,h,n);
    assert.equal(tiles.length,n*n);
    const edges=new Map();
    for(const points of tiles){
      const loop=closed(points);
      assert.equal(contents(loop),w*h/2);
      for(const [x,y] of points)assert.ok(x>=0&&y>=0&&x*h+y*w<=w*h*n);
      for(let i=0;i<3;i++){
        const key=[loop[i].join(),loop[i+1].join()].sort().join("/");
        edges.set(key,(edges.get(key)??0)+1);
      }
    }
    const count=[...edges.values()];
    assert.ok(count.every(k=>k===1||k===2));
    assert.equal(count.filter(k=>k===1).length,3*n);
    near(contents(closed(outline)),tiles.length*w*h/2);
    near(length(closed(outline)),n*length(closed(tiles[0])));
  }
  for(const bad of [0,2.5,41,NaN])assert.throws(()=>triangularTiling(4,3,bad));
});

test("All fifteen cuts join the specified edges, place the perpendicular and distinguish no saving from no answer",()=>{
  const {pages,similar}=practiceBook(awningSheets());
  assert.equal(pages.length,15);
  for(const {step,index} of pages){
    const {panel:q,fields,idea}=step;
    const values=Object.fromEntries(fields.map(f=>[f.id,f.answer]));
    assert.ok(evaluate(fields,values).accepted);
    assert.equal(pages[similar(index)].step.idea,idea);
    for(const f of fields){
      for(const item of ["","0/0","15m","3*4","-1/2"])assert.notEqual(checkAnswer(f,item).state,"ok");
    }
    if(idea==="drop"){
      const proj=foot([step.tip,q.h],[0,0],[q.w,0]);
      near(distance(proj,[step.tip,q.h]),q.h);
      assert.equal(values.extra,proj[0]<0?"left":proj[0]>q.w?"right":"in");
    }
    if(idea==="reverse"){
      const seams=q.layouts.filter(l=>l.outside===step.layout.outside);
      assert.equal(seams.length,1);
      assert.equal(seams[0].seam,step.layout.seam);
      assert.equal(checkAnswer(fields[1],"0").state,step.layout.edge===1?"ok":"retry");
    }
  }
  const f=i=>pages[i].step.fields;
  assert.match(checkAnswer(f(0)[0],12).message,/ganze Rechteck/);
  assert.match(checkAnswer(f(1)[0],"19").message,/einmal/);
  assert.match(checkAnswer(f(4)[0],"6").message,/aufeinanderliegen/);
  assert.equal(checkAnswer(f(8)[1],"").state,"empty");
  assert.equal(checkAnswer(f(14)[1],"4/5").state,"ok");
});
