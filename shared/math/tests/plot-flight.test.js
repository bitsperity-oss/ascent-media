import assert from "node:assert/strict";
import test from "node:test";
import { plotFlight } from "../models/plot-flight.js";
import { ticks } from "../models/plane.js";

const near=(x,y)=>assert.ok(Math.abs(x-y)<1e-9,JSON.stringify([x,y]));
test("Ein Ausschnitt vergrößert sich um den festen Anker und bleibt umkehrbar",()=>{
  const from=[[0,12.5],[-2.5,6.5]],to=[[6.5,12.5],[1.36,2.64]];
  const settings={dx:[1],dy:[2,1,.5,.25]};
  const next=plotFlight(from,to,settings),prev=plotFlight(to,from,settings);
  const a=next(0).g,b=next(1).g;
  assert.deepEqual([a.x0,a.x1,a.y0,a.y1],[0,12.5,-2.5,6.5]);
  assert.deepEqual([b.x0,b.x1,b.y0,b.y1],[6.5,12.5,1.36,2.64]);
  for(let i=0;i<=2000;i++){
    const t=i/2000;
    const {g,dx,dy}=next(t),back=prev(1-t);
    near(g.x(12.5),a.x(12.5));near(g.y(2),a.y(2));
    near(g.sx,a.sx*(b.sx/a.sx)**t);near(g.sy,a.sy*(b.sy/a.sy)**t);
    for(const k of ["x0","x1","y0","y1"])near(g[k],back.g[k]);
    assert.ok(g.sx*dx>=41&&g.sy*dy>=28);
    assert.ok(ticks(g.x0,g.x1,dx).every(Number.isInteger));
    for(const p of [[8,1.5],[9,2+4/9],[11,2]]){
      const xy=g.point(...p);
      g.model(...xy).forEach((value,i)=>near(value,p[i]));
    }
  }
  // With the close-up, the first included centre clears the edge
  // by a full marker radius plus the half-width of the boundary stroke.
  assert.ok(b.y(2+4/9)-b.y(2.5)>8);
  assert.throws(()=>next(-1));
  assert.throws(()=>next(Infinity));
});
test("Reine Verschiebung und gleiche Achsenmaßstäbe bleiben erhalten",()=>{
  const view=[65,45,600,300],a=[[1,11],[0,5]],b=[[-3,7],[1,6]];
  const t=plotFlight(a,b,{view,square:true});
  for(let i=0;i<=100;i++){
    const {g}=t(i/100);
    near(g.sx,g.sy);near(g.sx,60);near(g.x0,1-4*i/100);near(g.y0,i/100);
  }
  const r=plotFlight(a,[[4,6],[1,2]],{view,square:true});
  for(let i=0;i<=100;i++){
    const {g}=r(i/100);
    near(g.sx,g.sy);
  }
  assert.throws(()=>plotFlight(a,b,{square:true}));
  for(const options of [{dx:[]},{dy:[1,2]},{dy:[1,1]},{dx:[0]},{gapX:0},{gapY:Infinity},{dx:[.01]},{view:[0,0,0,2]}])
    assert.throws(()=>plotFlight(a,b,options));
  assert.throws(()=>plotFlight([[1,1],[0,1]],b));
});
