import test from "node:test";
import assert from "node:assert/strict";
import { spacePlane } from "../models/space-plane.js";
import { checkAnswer } from "../tasks/answer.js";
import { planeEquation,normalField,readPlane } from "../tasks/plane-equation.js";

const E=spacePlane([3,2,1,6]),eq=planeEquation("eq","E",E);
test("The equation of a plane accepts moved terms and arbitrary exact nonzero scaling",()=>{
  for(const s of ["3x+2y+z=6","−6x−4y−2z=−12","6 − z = 2y + 3x",
    "x/2 + y/3 + z/6 = 1","3(x−2)+2y+z=0","3x+2y+z+xy=6+yx","0.3x+0,2y+0,1z=0.6"])
    assert.equal(checkAnswer(eq,s).state,"ok");
  for(const s of ["x+y+z=6","3x+2y+z=0","3x+2y+z=6+1/1000000000000000",
    "6=6","2=3","=0","3x+2y+z","3(x+2y+z=6)","z=x=y","(3x+2y+z−6)²=0","x/x+3x+2y+z=7"])
    assert.notEqual(checkAnswer(eq,s).state,"ok");
  assert.match(checkAnswer(eq,"(3x+2y+z)/2=6").message,/parallel/);
  assert.deepEqual(readPlane("y=2x").row.map(String),["-2","1","0","0"]);
  assert.equal(checkAnswer(planeEquation("q","F",spacePlane([0,2,0,0])),"0=3y").state,"ok");
});
test("A normal is nonzero and is not required to be primitive or to point to a particular side",()=>{
  const field=normalField("n","n",E);
  for(const s of ["3|2|1","−6|−4|−2","1|2/3|1/3"])assert.equal(checkAnswer(field,s).state,"ok");
  for(const s of ["0|0|0","3|2|0","3|−2|1"])assert.equal(checkAnswer(field,s).state,"retry");
});
