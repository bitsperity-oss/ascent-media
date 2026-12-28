import test from "node:test";
import assert from "node:assert/strict";
import { gridRoute } from "../core/grid-route.js";
import { random } from "../core/numbers.js";

const cells=(w,h)=>Array.from({length:w*h},(_,i)=>[i%w,Math.floor(i/w)]);
function check(from,to,samples=12){
  const route=gridRoute(from,to),last=route.rounds*samples||1;
  for(let i=0;i<from.length;i++){
    assert.deepEqual(route.at(i,0),from[i]);
    assert.deepEqual(route.at(i,1),to[i]);
  }
  const frame=[];
  for(let k=last;k>=0;k--){
    for(let i=0;i<from.length;i++){
      const point=route.at(i,k/last);
      const [x,y]=point;
      for(let j=0;j<i;j++){
        const [u,v]=frame[j];
        if(!(Math.abs(x-u)>=.5-1e-12||Math.abs(y-v)>=.5-1e-12))
          assert.fail("Kollision "+JSON.stringify({from,to,k,i,j,point,other:frame[j]}));
      }
      frame[i]=point;
    }
  }
}

test("all 720 ways to reorder six pieces in a 3 × 2 grid",()=>{
  const from=cells(3,2);
  function visit(to,left){
    if(!left.length)check(from,to);
    for(const next of left)visit([...to,next],left.filter(item=>item!==next));
  }
  visit([],from);
});

test("uneven groups, holes and transpositions keep all identities on every pass",()=>{
  const rand=random(14921);
  const pick=(places,n)=>Array.from({length:n},()=>places.splice(Math.floor(rand()*places.length),1)[0]);
  for(let k=0;k<60;k++){
    const n=1+Math.floor(rand()*24);
    check(pick(cells(6,4),n),pick(cells(4,10),n),23);
  }
  const line=cells(12,1);
  check(line,line.toReversed());
  check(line,cells(1,12));
  assert.equal(gridRoute(line,line).rounds,0);
});

test("reject ambiguous slots and keep the original route across edits or seeks",()=>{
  const a=[[0,0],[1,1]],b=[[2,1],[0,2]];
  const path=gridRoute(a,b),mid=path.at(1,.4);
  a[1][0]=42;b[0][1]=19;
  assert.deepEqual(path.at(1,-100),[1,1]);
  assert.deepEqual(path.at(0,100),[2,1]);
  assert.deepEqual(path.at(1,.4),mid);
  assert.throws(()=>path.at(2,0),RangeError);
  assert.throws(()=>path.at(0,NaN),RangeError);
  for(const invalid of [[],[[0,0]],[[1,1],[1,1]],[[2,1],[0,-1]],[[0,.5],[1,1]]]){
    assert.throws(()=>gridRoute(invalid,a),RangeError);
    assert.throws(()=>gridRoute(a,invalid),RangeError);
  }
});
