import { nextCase } from "../../tools/math/next-case.js";
import { attempt,proceed } from "../../tools/math/worksheet.js";
import { draw,viewDrawing } from "../../tools/math/board.js";
import { argument } from "../../tools/math/argument.js";
const initial=async function(ctx){
  const {frame,size,assert}=ctx;
  await draw(frame,["angle","C"],["angle","B"],["cross",0,1]);
  await attempt(frame,{model:"detour"});
  assert.match(await frame.locator(".result").innerText(),/Mittelsenkrechte/);
  for(let i=0;i<3;i++)await frame.getByRole("button",{name:"Schritt zurück",exact:true}).click();
  await draw(frame,["mid","AB"],["mid",size==="phone"?"CA":"BC"],["cross",0,1]);
  await attempt(frame,{model:"detour"});
  await viewDrawing(ctx,"brunnen");await proceed(frame);
  await argument(ctx,{order:["start","bc","ab","trans","unique"],bad:"mix",reason:/Seiten/,
    free:"Weil AB und BC nicht parallel sind, haben ihre Mittelsenkrechten genau einen Schnitt P. Dort gilt PA = PB = PC. Weil PA = PC, gehört P auch zur dritten Mittelsenkrechten. Jeder mögliche Ort müsste auf beiden ersten Geraden liegen."});
}

export default nextCase(initial,{
  "mistake": {
    "place": "many",
    "reason": "split"
  },
  "answer": {
    "place": "none",
    "reason": "parallel"
  }
});
