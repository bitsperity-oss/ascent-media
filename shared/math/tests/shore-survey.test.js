import {test} from "node:test";
import assert from "node:assert/strict";
import {Fraction as Q} from "../core/numbers.js";
import {shoreSurvey} from "../models/shore-survey.js";
import {signedArea} from "../models/polygon.js";
import {coarse,inlet,spit,fine} from "../../../src/m06i14/logbook.js";

test("Two changes with opposite signs at the reed bank",()=>{
  assert.deepEqual(coarse.strips.map(s=>s.area.number()),[8,20,20,8]);
  for(const [reading,k,sum] of [[inlet,2,60],[spit,-2,56]]){
    assert.equal(String(reading.predicted),"5");
    assert.equal(String(reading.change),String(k));
    assert.equal(String(reading.left),String(k));
    assert.equal(String(reading.right),String(k));
    assert.equal(String(reading.survey.area),String(sum));
  }
  assert.deepEqual(fine.points.map(p=>p.w.number()),[0,2,4,7,6,3,4,2,0]);
  assert.ok(coarse.area.equals(fine.area));
  assert.ok(!coarse.at(5).equals(fine.at(5)));
  assert.equal(String(fine.at(new Q(5,2))),"5/2");
  assert.equal(String(fine.at(16)),"0");
});

test("Even off-centre stations preserve the polygon area identity",()=>{
  for(let a=0;a<6;a++)for(let b=0;b<6;b++){
    const hull=shoreSurvey([[-1,a],[5,b],[7,2]]);
    for(let i=1;i<12;i++){
      const x=new Q(i-2,2);
      assert.ok(hull.insert(x,hull.at(x)).delta.equals(0));
      for(let j=0;j<=6;j++){
        const w=new Q(j,3);
        const {delta,left,right,survey,change}=hull.insert(x,w);
        assert.ok(hull.area.add(delta).equals(survey.area));
        assert.ok(change.mul(i).div(4).equals(left));
        assert.ok(change.mul(12-i).div(4).equals(right));
        const poly=[[-1,0],...survey.points.map(({x,w})=>[x.number(),w.number()]),[7,0]];
        assert.ok(Math.abs(signedArea(poly)+survey.area.number())<1e-10);
        assert.ok(survey.at(x).equals(w));
      }
    }
  }
});
test("A width must be unique, in range and on the correct side",()=>{
  for(const rows of [[],[[0,0]],[[1,1],[1,2]],[[2,1],[1,0]],[[0,-1],[1,1]]])
    assert.throws(()=>shoreSurvey(rows),RangeError);
  for(const [x,w] of [[0,2],[8,1],[16,0],[5,-1],[-1,1],[17,0]])
    assert.throws(()=>coarse.insert(x,w),RangeError);
  assert.throws(()=>coarse.at(-1),RangeError);
  assert.throws(()=>{coarse.points[0].w=5;},TypeError);
});
