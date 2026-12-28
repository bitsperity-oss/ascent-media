import {test} from "node:test";
import assert from "node:assert/strict";
import {checkAnswer} from "../tasks/answer.js";
import {digit,length,total,design} from "../../../src/m06e15/order.js";

test("An order is valid only for the chosen digit, the full piece and the corresponding amount",()=>{
  for(let n=-2;n<=12;n++){
    const d=String(n),ok=n===3||n===6;
    const valid=(field,text)=>checkAnswer(field,String(text),{d}).state==="ok";
    assert.equal(valid(digit,d),ok);
    for(let i=0;i<20;i++){
      assert.equal(valid(total,i),ok&&i===9+n);
      for(let j=1;j<=12;j++)
        assert.equal(valid(length,i+"/"+j),ok&&j===3&&3*i===9+n);
    }
    const shown=design({values:{d},show:true});
    assert.equal(shown.value.d,3n);
    if(ok)assert.equal(shown.digit,n);
  }
  assert.equal(checkAnswer(length,"5/3",{d:"3+3"}).state,"ok");
  assert.equal(checkAnswer(total,"5/3*9",{d:"6"}).state,"ok");
  assert.equal(design({values:{}}),undefined);
});
