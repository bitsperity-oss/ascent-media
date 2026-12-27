import { worksheet,attempt,proceed } from "../../tools/math/worksheet.js";
export default async function(ctx){
  const {frame,assert,snap,bounds}=ctx;
  const inputs=frame.locator(".ledger input");
  for(const cells of [[6,11,6,5],["4","5+8","3","5+9/2"]]){
    for(const [i,value] of cells.entries())await inputs.nth(i).fill(String(value));
    await attempt(frame,{area:cells[0]===6?"all":"triangle"});
    if(cells[0]===6)assert.match(await frame.locator(".ledger-note").innerText(),/Spitzenzeit A/);
  }
  await bounds();await snap("spitzen");await proceed(frame);
  await worksheet(ctx,[
    {mistake:{mean:"11,25",p:0,meanLoss:0,order:"avg"},answer:{mean:"3/10*13+7/10*9,5",p:30,meanLoss:"3/10",order:"event"}},
    {mistake:{p2:45,loss2:1.5,p3:30},answer:{p2:30,loss2:"0,3*1,5",p3:0}}
  ]);
}
