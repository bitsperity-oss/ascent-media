import test from "node:test";
import assert from "node:assert/strict";
import { piSeries } from "../tasks/pi-family.js";
import { checkAnswer } from "../tasks/answer.js";

test("A trigonometric solution set ignores the starting index and counting direction",()=>{
  const peaks=piSeries("high","","π/4 + kπ");
  for(const q of ["x = (1 + 4k)*pi/4","π*k - 3π/4","(5/4 - k)π","0,25π - kπ"])
    assert.equal(checkAnswer(peaks,q).state,"ok",q);
  for(const q of ["π/4","π/4+2kπ","3π/4+kπ","kπ/4","(k²+1/4)π","kπ+0,785","π/k"])
    assert.notEqual(checkAnswer(peaks,q).state,"ok",q);
  const zeros=piSeries("x","","kπ/2");
  assert.equal(checkAnswer(zeros,"-π(k+9)/2").state,"ok");
  assert.equal(checkAnswer(zeros,"0").state,"retry");
});
