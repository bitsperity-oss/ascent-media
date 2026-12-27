import { worksheet,attempt,proceed } from "../../tools/math/worksheet.js";

export default async function(ctx){
  const {frame,assert,snap,bounds}=ctx;
  await worksheet(ctx,[
    {mistake:{a:-1,b:1,bound:"right"},answer:{a:"-1/2",b:"0,5",bound:"left"}},
    {mistake:{lo:"-1/2",hi:"1/2",factor:"1/2"},answer:{lo:"−1/4",hi:"1/4",factor:2}}
  ]);
  await proceed(frame);
  const a=frame.getByRole("textbox",{name:"Untere z-Grenze"}),b=frame.getByRole("textbox",{name:"Obere z-Grenze"});
  const out=frame.locator(".calc-strip output");
  await a.fill("-0,25");await b.fill("0,25");await b.press("Enter");
  assert.match(await out.innerText(),/0,19741265/);
  await bounds();await snap("anzahl");
  await attempt(frame,{pct:"19,74",total:197,meaning:"inside"});
  await proceed(frame);
  assert.equal(await a.inputValue(),"");
  await a.fill("-1/40");await b.fill("1/40");await b.press("Enter");
  assert.match(await out.innerText(),/0,019945/);
  await attempt(frame,{half:"0,05",z:"0,025",new:"1,974",density:"fixed"});
  assert.ok(await frame.locator(".workpad:visible [data-check=retry]").count()>=2);
  await attempt(frame,{new:"1,995",density:"higher"});
  assert.match(await frame.locator(".result:visible").innerText(),/gezeigt/);
  await bounds();await snap("beleg");
}
