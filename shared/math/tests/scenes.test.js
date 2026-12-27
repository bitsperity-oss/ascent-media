import test from "node:test";
import assert from "node:assert/strict";
import { vessel, reservoir } from "../models/water.js";
import { density, binomial, statistics } from "../models/chance.js";
import { camera, distance, dotProduct, plane, pieces, ticks } from "../models/plane.js";
import { motion, track, toss } from "../core/motion.js";
import { trace } from "../view/draw.js";
import { palette } from "../material/editions.js";
const near=(x,y)=>assert.ok(Math.abs(x-y)<1e-10,String(x)+" ≠ "+String(y));

test("same notch, different volume. The inverse works all the way to the tip",()=>{
  for(const [kind,f] of [["cylinder",0.5],["cone",0.125]]){
    const cup=vessel(kind,3,6);
    near(cup.volume(3)/cup.capacity,f);
    for(let i=0;i<101;i++) near(cup.level(cup.volume(0.06*i)),0.06*i);
  }
  assert.equal(vessel("cone",3,6).section(0),0);
});
test("water that spills at the maximum cannot be used later",()=>{
  const free=reservoir(6,5,4);
  assert.equal(free.volume,11);
  const tank=reservoir(6,5,4,12);
  assert.deepEqual(tank,{volume:10,added:8,lost:1,removed:2,missing:0});
  assert.equal(reservoir(4-Math.SQRT2,5,4,12).volume,12);
  assert.equal(reservoir(20,5,4,12).volume,0);
});
test("probabilities and sample data",()=>{
  for(const [n,p] of [[4,0],[4,1],[10,0.8],[5,0.5],[900,0.02],[0,0],[1000,0.97]]) {
    const mass=binomial(n,p);
    near(mass.reduce((a,b)=>a+b),1);
    near(mass.reduce((s,x,i)=>s+x*i,0),n*p);
  }
  near(binomial(4,0.5)[2],6/16);
  near(density(0),1/Math.sqrt(2*Math.PI));
  assert.deepEqual(statistics([8,2,2]),{mean:4,median:2,range:6,sorted:[2,2,8],variance:8});
});
test("a gap remains visible through rescaling",()=>{
  const g=plane([-2,3],[-1,4],[12,45,637,214],true);
  near(g.sx,g.sy);
  const [x,y]=g.model(...g.point(2.4,-0.5));
  near(x,2.4);near(y,-0.5);
  const [left,right]=pieces(g,x=>x+1,{exclude:[1]});
  assert.ok(left.at(-1)[0]<g.x(1)&&right[0][0]>g.x(1));
  assert.equal(pieces(g,x=>1/x,{start:-2,end:2,steps:10}).length,2);
  assert.deepEqual(ticks(-0.2,0.2,0.1),[-0.2,-0.1,0,0.1,0.2]);
});
test("orthographic projection preserves distances with depth restored",()=>{
  const cameraAngles=camera({center:[200,150],scale:20});
  const a=[3,4,5],b=[1,1,1];
  near(dotProduct(cameraAngles.normal,cameraAngles.normal),1);
  near(distance(a,b),Math.hypot(distance(cameraAngles.project(a),cameraAngles.project(b))/20,cameraAngles.depth(a)-cameraAngles.depth(b)));
});
test("a shot can be played backwards and sampled without motion",()=>{
  const path=track([0,[0,3]],[1,[5,6]],[3,[0,0],"cut"]);
  assert.deepEqual(path(3),[0,0]);
  assert.deepEqual(path(0.5),[2.5,4.5]);
  assert.deepEqual(motion(0.6,true).at(path),[5,6]);
  assert.deepEqual(toss([3,5],[5,5],4,0.5),[4,1]);
  assert.deepEqual(trace([[0,0],[4,0],[4,8]],0.5),[[0,0],[4,0],[4,2]]);
  assert.throws(()=>palette("unknown"));
});
