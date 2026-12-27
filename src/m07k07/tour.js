import { attempt } from "../../tools/math/worksheet.js";
export default async function({assert,frame,size,snap,bounds}){
  const assign=(s,k)=>frame.locator('[data-slot="'+k+'"][data-value="'+s+'"]').click();
  const values={pairs:"18",p:"18/36",proof:"weight"};
  const result=frame.locator(".result");
  await assign(2,"A");await attempt(frame,values);
  assert.match(await result.innerText(),/Zuordnung/);
  for(let i=3;i<=12;i++)await assign(i,i<=7?"A":"B");
  await attempt(frame,values);
  assert.match(await result.innerText(),/21 Gewinnpaare/);
  const a=size==="phone"?[2,3,4,7,10,11,12]:[2,4,6,8,10,12];
  for(let i=2;i<=12;i++)if(a.includes(i)!==(i<=7))await assign(i,a.includes(i)?"A":"B");
  await attempt(frame,{...values,proof:"same"});
  assert.equal(await frame.locator("[data-check=retry]").count(),1);
  await attempt(frame,values);
  assert.match(await result.innerText(),/gezeigt/);
  await frame.locator(".illustration").scrollIntoViewIfNeeded();
  await snap("fair");await bounds();
}
