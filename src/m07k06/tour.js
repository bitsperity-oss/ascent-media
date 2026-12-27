import { nextCase } from "../../tools/math/next-case.js";
import { attempt,proceed } from "../../tools/math/worksheet.js";
const initial=async function({assert,frame,snap,bounds}){
  const pick=(a,b)=>frame.locator('[data-cell="'+a+','+b+'"]').click();
  const result=frame.locator(".result:visible");
  await pick(1,1);await attempt(frame,{chance:"1/11"});
  assert.match(await result.innerText(),/2 Augen/);
  await pick(1,1);await pick(1,6);await pick(2,5);await pick(3,4);
  await attempt(frame,{chance:"3/36"});assert.match(await result.innerText(),/Partner/);
  await pick(4,3);await pick(5,2);await pick(6,1);
  await attempt(frame,{chance:"6/36"});await bounds();await snap("sieben");await proceed(frame);
  await pick(1,1);await attempt(frame,{chance:"1/36"});await proceed(frame);
  await attempt(frame,{factor:1,why:"count"});
  await attempt(frame,{factor:6,why:"pair"});
  assert.match(await result.innerText(),/gezeigt/);await snap("beide");await bounds();
}

export default nextCase(initial,{
  "mistake": {
    "n": 2,
    "four": "1/11",
    "eleven": "1/11"
  },
  "answer": {
    "n": 3,
    "four": "3/36",
    "eleven": "2/36"
  }
});
