import {test} from "node:test";
import {strict as assert} from "node:assert";
import {Fraction as Q} from "../core/numbers.js";
import {rainDivider,plantUnit} from "../models/rain-divider.js";
import {before,after,early,late,changed,checkWall,one,two,water} from "../../../src/m06l12/garden.js";

test("Vier Schalen, zwei Hälften, dasselbe Wasser für unterschiedlich viele Pflanzen",()=>{
  assert.deepEqual(before,{left:9,right:3});
  assert.deepEqual(after,{left:8,right:2});
  assert.deepEqual([early.rain,early.a.rain,early.b.rain,early.a.pour,early.b.pour,early.each].map(String),
    ["1200","900","300","450","150","50"]);
  assert(early.equal);
  assert(!late.equal);
  assert(late.a.each.equals(new Q(225,4)));
  assert(late.b.each.equals(75));
  assert(changed.equal);
  assert.deepEqual([late.required,changed.a.pour,changed.b.pour,changed.each].map(String),
    ["80","480","120","60"]);
  assert(checkWall({}));
  for(let divider=1;divider<100;divider++)assert.equal(!checkWall({divider}),divider===80);
  for(const divider of [-1,0,100,101,"80",undefined,NaN,null,80.25])assert(checkWall({divider}));
});

test("Für positiven Regen ist die Breite durch den Anteil der Pflanzen bestimmt",()=>{
  let cases=0;
  for(let total=2;total<=12;total++)for(let left=1;left<total;left++){
    const right=total-left;
    for(const depth of ["0.25","1.2",3]){
      for(let at=0;at<=100;at++){
        const d=water({left,right},at,depth);
        assert.equal(d.equal,at*total===100*left);
        assert(d.rain.equals(Q.decimal(depth).mul(1000)));
        assert(d.a.pour.add(d.b.pour).add(d.a.reserve).add(d.b.reserve).equals(d.rain));
        assert(d.a.each.mul(left).add(d.b.each.mul(right)).equals(d.pour));
        assert(d.required.equals(new Q(100*left,total)));
        cases++;
      }
      const at=new Q(left*100,total);
      assert(water({left,right},at,depth).equal);
    }
  }
  assert.equal(cases,19998);
});

test("Eine Wand lässt die Anzahl offen, Zusatzmessung und trockener Tag",()=>{
  const answers=[];
  for(let a=1;a<12;a++)for(let b=1;a+b<=12;b++){
    const d=water({left:a,right:b},60);
    if(d.equal)answers.push([a,b,d.each.number()]);
  }
  assert.deepEqual(answers,[[3,2,120],[6,4,60]]);
  assert(one.a.pour.equals(two.a.pour));
  assert(one.b.pour.equals(two.b.pour));
  assert(one.each.equals(two.each.mul(2)));
  assert(water({left:3,right:2},60,"0.6").each.equals(two.each));
  assert.deepEqual(plantUnit(60),{left:3n,right:2n,total:5n});
  for(let at=1;at<100;at++){
    const {left,right,total}=plantUnit(at);
    assert.equal(left+right,total);
    assert.equal(100n*left,BigInt(at)*total);
    assert(water({left:Number(left),right:Number(right)},at).equal);
    const dry=water(after,at,0);
    assert(dry.equal&&dry.required===null);
  }
  const humid={width:90,length:200,left:3,right:1,depth:2,at:new Q(135,2)};
  const full=rainDivider({...humid,use:1});
  assert(full.equal&&full.rain.equals(3600)&&full.a.each.equals(900));
  assert.equal(rainDivider({...humid,use:0}).required,null);
  for(const change of [{left:0},{right:1.5},{length:-5},{at:91},{at:-1},{width:0},{depth:-1},{use:"1.01"},{use:-1}])
    assert.throws(()=>rainDivider({...humid,...change}),RangeError);
  for(const x of [0,-5,100,101])assert.throws(()=>plantUnit(x),RangeError);
});
