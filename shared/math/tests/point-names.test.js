import test from "node:test";
import assert from "node:assert/strict";
import { graphNames,pointNames,coordinateNames } from "../models/point-names.js";
import { boxClearance,meetsLine } from "../core/footprints.js";
import { plane } from "../models/plane.js";
import { random } from "../core/numbers.js";

test("the three separating axes agree with the continuous box test for a moving square",()=>{
  const rand=random(730);
  const point=()=>[rand()*120,rand()*85];
  for(let i=0;i<1000;i++){
    const box=[...point(),rand()*40,rand()*30],a=point(),b=i%10?a:point(),size=rand()*6;
    const square=p=>[...p,size,size];
    const {gap}=boxClearance([box,square(a)],[box,square(b)]);
    assert.equal(meetsLine(box,a,b,size),gap<=0);
  }
  assert.equal(meetsLine([7,3,6,6],[1,6],[12,6]),true);
  assert.equal(meetsLine([7,3,6,6],[1,8],[12,8],3),false);
  assert.equal(meetsLine([7,3,6,6],[1,8],[12,8],4),true);
});

test("use the preferred side only when it leaves existing writing and a clear point alone",()=>{
  const bounds=[0,0,500,500],start=[80,80];
  const [a,b]=pointNames([start,[350,350]],{bounds,avoid:[[106,56,40,25]],visible:i=>!i});
  assert.equal(b,null);
  assert.ok(a.clear&&a.box[0]<start[0]);
  const [tight]=pointNames([start],{bounds:[60,60,100,100]});
  assert.equal(tight.clear,false);
});

test("all 18,058 slider settings keep short names apart from graph segments, points and references",()=>{
  let count=0;
  function check(grid,paths,options={}){
    for(const path of paths){
      count++;
      const points=path.map(p=>grid.point(...p));
      const names=graphNames(grid,points,{names:"ABCD",...options});
      for(const entry of names)if(entry&&!entry.clear)assert.fail("Beschriftung versperrt bei "+JSON.stringify(path));
      const labels=names.filter(Boolean).map(tag=>tag.box);
      if(boxClearance(labels).gap<0)assert.fail("Buchstaben überlagern sich");
    }
  }
  const range=(n,start=0)=>Array.from({length:n},(_,i)=>i+start);
  const cross=(...a)=>a.reduce((p,b)=>p.flatMap(v=>b.map(x=>v.concat(x))),[[]]);
  const hours=range(9);
  check(plane([0,8],[0,8],[76,54,595,262]),cross(hours,hours,hours,hours).map(q=>q.map((v,i)=>[[0,3,5,8][i],v])));
  const tank=plane([0,10],[0,30],[73,87,623,243]),litres=range(31),time=range(9,1);
  check(tank,cross(time,litres,litres).map(([t,q,s])=>[[0,5],[t,q],[10,s]]),{headroom:44,references:[[[0,26],[10,26]]]});
  check(tank,cross(time,litres).map(([t,q])=>[[0,0],[t,0],[10,q]]),{headroom:44,names:["","D","E"],references:[[[0,5],[7,26],[10,26]]]});
  check(plane([0,8],[0,21],[70,55,630,273]),cross(range(21,1),range(8,1)).map(([h,t])=>[[0,h],[t,0]]));
  const rain=range(7);
  check(plane([0,5],[0,6],[82,61,594,254]),cross(rain,rain,rain,rain).map(q=>q.map((v,i)=>[i+1,v])),{connect:false,references:[[[0,0],[5,5]]]});
  assert.equal(count,18058);
});

test("given and entered names remain distinct even at an untransformed vertex or the origin",()=>{
  const rand=random(33),tri=[[2,0],[0,4],[2,4]];
  const fixed=[...tri,[0,0]].map((at,i)=>({at,offset:[[23,20],[-23,-18],[21,-16],[-21,16]][i]}));
  let count=0;
  for(const positive of [true,false]){
    const g=positive?plane([-3,8],[-1,9],[60,42,640,306],true):plane([-5,5],[-3,5],[60,42,640,306],true);
    const offsets=positive?[[23,-19],[-21,-8],[27,-5]]:[[-19,-18],[21,0],[-26,0]];
    const correct=tri.map(q=>q.map(v=>v*(positive?2:-.5)));
    const wrong=positive?[[4,0],[0,4],[2,8]]:[[1,0],[0,2],[1,2]];
    const points=[];
    function check(targets){
      const pins=fixed.concat(targets.map((at,i)=>({at,offset:offsets[i]})));
      const edges=[tri,targets].flatMap(path=>path.map((pt,i)=>[g.point(...pt),g.point(...path[(i+1)%3])]));
      const labels=coordinateNames(g,pins,{edges});
      if(labels.some(tag=>!tag.clear))assert.fail("Beschriftung versperrt bei "+JSON.stringify(targets));
      if(boxClearance(labels.map(q=>q.box)).gap<2-1e-8)assert.fail("Buchstaben überlagern sich");
      count++;
    }
    for(let i=g.x0;i<=g.x1;i++)for(let j=g.y0;j<=g.y1;j++){
      const a=[i,j];
      points.push(a);
      check([a,a,a]);
      check([a,[i,g.y0],[g.x0,j]]);
      for(let k=0;k<3;k++)for(const p of [correct,wrong,tri])check(p.with(k,a));
    }
    for(let i=0;i<10000;i++)check(Array.from({length:3},()=>points[Math.floor(rand()*points.length)]));
  }
  assert.equal(count,22541);
});

test("even five points piled at a corner get separate names and leave the scale clear",()=>{
  const g=plane([-1,13],[-1,7],[49,39,660,321],true);
  for(let i=g.x0;i<=g.x1;i++)for(let j=g.y0;j<=g.y1;j++){
    const labels=coordinateNames(g,Array.from({length:5},()=>({at:[i,j]})));
    assert.ok(labels.every(q=>q.clear));
    assert.ok(boxClearance(labels.map(q=>q.box)).gap>=2-1e-8);
  }
  const [a]=coordinateNames(g,[{at:[5,4],offset:[-27,19]}]);
  assert.deepEqual(a.box.slice(0,2),[g.x(5)-27,g.y(4)+19]);
  const [b]=coordinateNames(g,[{at:[5,4],offset:[-27,19]}],{avoid:[a.box]});
  assert.ok(b.clear&&boxClearance([a.box,b.box]).gap>=2-1e-8);
});
