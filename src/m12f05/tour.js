import { worksheet,proceed } from "../../tools/math/worksheet.js";
export default async function(ctx){
  const {frame,assert}=ctx;
  await worksheet(ctx,[{mistake:{lower:0,upper:1,k:8},answer:{lower:1,upper:5,k:"2/4"}},
    {mistake:{whole:"x³+2sin(4x+1)",wave:"cos(4x+1)/2",rule:"divide"},
      answer:{whole:"C+x^3+0,5sin(1+4x)",wave:"4*cos(4x+1)/2",rule:"times"}}]);
  await proceed(frame);
  const input=frame.getByLabel("Eigene Rechnung");
  await input.fill("1+(sin(5)-sin(1))/2");await input.press("Enter");
  assert.match(await frame.locator(".calc-strip output").innerText(),/0,099802/);
  await worksheet(ctx,[{mistake:{exact:"1+sin(5)/2",near:"1,0349"},
    answer:{exact:"(2+sin(5)-sin(1))/2",near:"0,0998"}}]);
}
