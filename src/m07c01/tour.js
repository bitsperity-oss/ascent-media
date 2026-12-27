export default async function({assert,frame,snap,bounds}){
  const scale=frame.getByRole("slider"),caption=frame.locator(".remark");
  assert.match(await caption.innerText(),/−3 m/);
  const a=frame.locator("canvas"),box=await a.boundingBox();
  await a.click({position:{x:box.width*.44,y:box.height*248/400}});
  assert.equal(await scale.inputValue(),"3");
  assert.match(await caption.innerText(),/genau/);
  await snap("ursprung");
  await scale.press("End");
  assert.match(await caption.innerText(),/\+2 m/);
  await snap("grund");
  await frame.getByRole("button",{name:"Zurücksetzen"}).click();
  assert.equal(await scale.inputValue(),"0");
  assert.equal(await frame.locator("canvas").count(),1);
  await bounds();
}
