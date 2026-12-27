import { worksheet,attempt,proceed } from "../../tools/math/worksheet.js";
import { argument } from "../../tools/math/argument.js";
export default async function(ctx){
  const {frame,size,bounds,assert,snap,page}=ctx;
  const canvas=frame.locator(".spot-map canvas");
  await canvas.scrollIntoViewIfNeeded();
  const r=await canvas.boundingBox();
  for(let i=0;i<16;i++){
    const b=await frame.locator(".spot-map button").nth(i).boundingBox();
    assert.ok(Math.abs((b.x+b.width/2-r.x)*760/r.width-(104+184*(i%4)))<1);
    assert.ok(Math.abs((b.y+b.height/2-r.y)*400/r.height-(56+96*Math.floor(i/4)))<1);
  }
  async function pick(bits){
    const elem=frame.getByRole("button",{name:"Muster "+bits.split("").join(" "),exact:true});
    await canvas.scrollIntoViewIfNeeded();
    const bounds=await canvas.boundingBox(),i=parseInt(bits,2);
    const x=bounds.x+(104+184*(i%4))*bounds.width/760;
    const y=bounds.y+(56+96*Math.floor(i/4))*bounds.height/400;
    const before=await elem.getAttribute("aria-pressed");
    if(size==="phone")await page.touchscreen.tap(x,y);else await page.mouse.click(x,y);
    assert.notEqual(await elem.getAttribute("aria-pressed"),before);
  }
  await pick("0111");await attempt(frame,{why:"same"});
  assert.match(await frame.locator(".result:visible").innerText(),/3 Einsen/);
  await pick("0111");
  for(const s of ["1100","1010","1001","0110","0101","0011"])await pick(s);
  await attempt(frame,{why:"same"});await bounds();await snap("auswahl");await proceed(frame);
  await worksheet(ctx,[{mistake:{formula:"6p^2*(1-p)^2",one:"1/16",all:"3/8"},answer:{formula:"p*(1-p)*p*(1-p)",one:"4/81",all:"24/81"}}]);
  await proceed(frame);
  await argument(ctx,{bad:"order",reason:/dasselbe Muster/,order:["places","choose","product","weight","add","result"],
    free:"Bei n unabhängigen Versuchen mit gleicher Chance p bestimmt die k-elementige Menge der Trefferplätze die Folge eindeutig, es gibt C(n,k) Mengen. Jeder Pfad wiegt p^k*(1-p)^(n-k) nach der Produktregel. Sie sind disjunkt und füllen X=k aus, daher ist die Summe C(n,k)*p^k*(1-p)^(n-k)."});
  await proceed(frame);
  await worksheet(ctx,[{mistake:{patterns:0,none:0},answer:{patterns:1,none:"(2/3)^4"}}]);
}
