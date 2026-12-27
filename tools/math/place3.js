import { dial } from "./scale.js";

// Project the test point with the scene camera, then hit the physical
// canvas. Do not write to the coordinate field through the DOM.
export async function place3({page,frame,size,assert},c,q,{axis=2,fixed=false,step=1,key}={}){
  if(key)await frame.getByRole("button",{name:key,exact:true}).click();
  if(!fixed)await dial(frame,"Zeichenhöhe",Math.round(q[axis]/step));
  const canvas=frame.locator(".coord-plane");
  await canvas.scrollIntoViewIfNeeded();
  const r=await canvas.boundingBox(),s=Math.min(r.width/760,r.height/400);
  const [x,y]=c.project(q);
  const a=r.width/2+(x-380)*s,b=r.height/2+(y-200)*s;
  assert.ok(a>=0&&a<r.width&&b>=0&&b<r.height);
  if(size==="phone")await page.touchscreen.tap(r.x+a,r.y+b);
  else await canvas.click({position:{x:a,y:b}});
}
