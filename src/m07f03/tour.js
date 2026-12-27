export default async function({frame,assert,snap}){
  const enter=async(text)=>{
    await frame.locator(".workpad:visible .entry input").fill(text);
    await frame.locator(".workpad:visible [type=submit]").click();
  };
  await enter("20");
  assert.match(await frame.locator(".result:visible").innerText(),/Lücken/);
  const buttons=frame.locator(".sides button");
  for(let i=0;i<4;i++) for(let j=0;j<(i%2===0?8:2);j++) await buttons.nth(i).click();
  await enter("16");
  await enter("20");
  await frame.locator(".result:visible button").last().click();
  await enter("2n");
  await snap("breite");
  await enter("20");
  await enter("n+2+n+2");
  assert.equal(await frame.locator(".path li").last().getAttribute("data-done"),"assisted");
}
