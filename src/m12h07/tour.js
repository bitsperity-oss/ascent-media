import { attempt,proceed,worksheet } from "../../tools/math/worksheet.js";
export default async function(ctx){
  const {frame,size,assert,snap,bounds}=ctx;
  await attempt(frame,{set:"single",why:"count"});
  await attempt(frame,{set:"line",why:"same"});await proceed(frame);
  const add=async(from)=>{
    await frame.getByLabel("Zielzeile",{exact:true}).selectOption("2");
    await frame.getByLabel("Quellzeile",{exact:true}).selectOption(String(from));
    await frame.getByLabel("Faktor",{exact:true}).fill("-1");
    await frame.getByRole("button",{name:"Anwenden"}).click();
  };
  const i=size==="phone"?1:0;
  await add(i);await attempt(frame,{rhs:"0",zero:"b"});
  assert.match(await frame.locator(".result:visible").innerText(),/weiter rechts/);
  await add(1-i);await frame.locator(".row-lab summary").click();
  await attempt(frame,{rhs:"3+4−7",zero:"b"});
  await bounds();await snap("nullzeile");await proceed(frame);
  await worksheet(ctx,[
    {mistake:{all:"3−t|t|4+t",point:"2|−1|3"},answer:{all:"1+t|2−t|2+t",point:"4|−1|5"}},
    {mistake:{last:0,set:"line"},answer:{last:1,set:"empty"}}
  ]);
}
