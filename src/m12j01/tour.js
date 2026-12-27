import { dial } from "../../tools/math/scale.js";

export default async function({assert,frame,page,snap,bounds}){
  const picture=frame.locator(".illustration canvas"),info=()=>picture.getAttribute("aria-label");
  const button=name=>frame.getByRole("button",{name,exact:true});
  const more=button("Zwölf Schalen"),one=button("Eine Schale");
  assert.match(await info(),/6 von 8.*12 Schalen/);
  await one.click();assert.match(await info(),/13 Schalen/);
  await more.click();await more.click();
  await page.emulateMedia({reducedMotion:"reduce"});
  await picture.scrollIntoViewIfNeeded();await snap("stapel");
  assert.match(await info(),/37 Schalen/);
  await dial(frame,"Samen",12);
  assert.match(await info(),/von 12.*1 Schale/);
  await dial(frame,"Chance",100);await more.click();
  assert.match(await info(),/12 von 12.*12 ergibt 13/);
  await dial(frame,"Chance",0);
  assert.match(await info(),/0 von 12.*0 ergibt 1/);
  for(let i=0;i<4;i++)await more.click();
  assert.match(await info(),/0 ergibt 49/);
  await picture.scrollIntoViewIfNeeded();await snap("keiner");
  await dial(frame,"Chance",42);
  await more.click();await more.click();await more.click();await more.click();
  assert.ok(await more.isDisabled());
  await bounds();await picture.scrollIntoViewIfNeeded();await snap("wild");
  await button("Zurücksetzen").click();
  assert.match(await info(),/6 von 8.*12 Schalen/);
  assert.equal(await picture.count(),1);
}
