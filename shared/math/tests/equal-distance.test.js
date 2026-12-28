import assert from "node:assert/strict";
import {test} from "node:test";
import {distance} from "../models/plane.js";
import {fold,foot,reflect,rotate,rad,plus,deg,corner} from "../models/geometry.js";
import {equalDistance} from "../models/equal-distance.js";
import {A,B,bisector,marks,seats,trees,arms,S,paths,unit,checkCrease,checkFork,
  checkRadius,checkSeats} from "../../../src/m06h13/geometry.js";

const near=(x,y)=>assert.ok(Math.abs(x-y)<1e-8,x+" ≠ "+y);
const at=(x,y)=>near(distance(x,y),0);
const names=Object.keys;
function pairs(points){
  return names(points).flatMap(a=>names(points).filter(b=>b!==a).map(b=>[a,b]));
}

test("Two equal-radius circles have zero, one or two points on a perpendicular bisector",()=>{
  assert.throws(()=>equalDistance(A,A),RangeError);
  assert.throws(()=>bisector.cuts(-1),RangeError);
  assert.throws(()=>bisector.cuts(Infinity),RangeError);
  for(let turn=0;turn<360;turn+=3){
    const R=rotate([0,0],rad(turn)),a=plus([6,-3],R([-4,0])),b=plus([6,-3],R([4,0]));
    const axis=equalDistance(a,b);
    near(axis.half,4);
    at(axis.middle,[6,-3]);
    assert.deepEqual(axis.cuts(axis.half),[axis.middle]);
    for(const radius of [1,3.999,4.001,4.5,5,14]){
      const cuts=axis.cuts(radius);
      assert.equal(cuts.length,radius<4?0:2);
      for(const pt of cuts){
        near(distance(a,pt),radius);
        near(distance(b,pt),radius);
      }
      if(cuts.length){
        assert.ok(axis.matches(...cuts));
        at(foot(a,...cuts),axis.middle);
        at(reflect(...cuts)(b),a);
      }
    }
  }
});

test("6H13 accepts only the three seats on the shared line and the smallest whole opening",()=>{
  const keys=names(seats);
  for(let mask=0;mask<2**keys.length;mask++){
    const pins=keys.filter((k,i)=>mask&(1<<i));
    const ok=pins.sort().join("")==="MUV";
    assert.equal(!checkSeats({pins}),ok);
    assert.equal(!checkSeats({pins:pins.reverse()}),ok);
  }
  for(const [id,p] of Object.entries(seats)){
    const [a,b]=trees.map(c=>distance(c,p)/38);
    if(id==="M"){near(a,4);near(b,4);}
    else if(["U","V"].includes(id)){near(a,5);near(b,5);}
    else assert.ok(Math.abs(a-b)>5);
  }
  for(let position=2;position<=6;position++){
    assert.equal(!checkRadius({position}),position===5);
    assert.equal(bisector.cuts(position*unit).length,position<4?0:position===4?1:2);
  }
  for(const check of [checkSeats,checkCrease,checkFork,checkRadius])assert.ok(check({}));
});

test("6H13 all ordered pairs of pins, both valid arcs, and every frame of the crease",()=>{
  for(const pins of pairs(marks))assert.equal(!checkCrease({pins}),pins.toSorted().join("")==="PQ");
  const {P,Q}=marks;
  for(let i=0;i<=180;i++){
    const swing=fold(P,Q,rad(i));
    for(const end of [P,Q]){
      at(swing(end),[...end,0]);
      near(distance(swing(A),[...end,0]),5*unit);
    }
    near(distance(swing(A),[...bisector.middle,0]),4*unit);
  }
  at(fold(P,Q)(A),[...B,0]);
  for(const pins of pairs(arms)){
    const ok=["CE","DF"].includes(pins.toSorted().join(""));
    assert.equal(!checkFork({pins}),ok);
    if(!ok)continue;
    const [u,v]=pins.map(k=>arms[k]);
    const [other,vertex]=equalDistance(u,v).cuts(distance(u,S)).sort((a,b)=>b[0]-a[0]);
    at(vertex,S);
    near(deg(corner(paths[0],S,paths[1]).size),70);
    for(const ray of paths)near(deg(corner(ray,S,other).size),35);
    at(reflect(S,other)(u),v);
    at(reflect(S,other)(paths[1]),paths[0]);
  }
});

test("6H13 a folded string is a detour from every off-axis seat, also on the line AB",()=>{
  const [a,b]=trees;
  for(const id of ["X","Y"]){
    const x=seats[id],other=id==="X"?b:a,nearer=id==="X"?a:b;
    const z=x.map((v,i)=>(v+other[i])/2);
    near(distance(a,z),distance(b,z));
    near(distance(x,other),distance(x,z)+distance(z,nearer));
    assert.ok(distance(x,nearer)<distance(x,other));
  }
  for(let x=-8;x<=8;x++)for(let y=-6;y<=6;y++){
    if(x===0)continue;
    const place=[x,y],left=[-4,0],right=[4,0];
    const z=[0,y*4/(4+Math.abs(x))],nearer=x<0?left:right,other=x<0?right:left;
    near(distance(place,other),distance(place,z)+distance(z,nearer));
    assert.ok(distance(place,nearer)<distance(place,other));
  }
});

test("6H13 equal distances to two roads do not imply equal distances to their signs",()=>{
  const fork=[0,0],meet=[2,2],a=[4,0],b=[0,6];
  for(const sign of [a,b])near(distance(meet,foot(meet,fork,sign)),2);
  const turned=reflect(fork,meet)(a);
  at(turned,[0,4]);
  near(distance(turned,b),2);
  assert.ok(distance(a,meet)<distance(b,meet));
});
