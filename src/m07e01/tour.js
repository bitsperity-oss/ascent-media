import { pauseAmbient } from "../../tools/math/pause.js";
export default async function({assert,frame,snap,bounds,page}){
  const slider=frame.getByRole("slider",{name:"Anteil links"});
  const text=frame.locator(".remark");
  assert.match(await text.innerText(),/65 % links, 35 % rechts/);
  await frame.getByRole("button",{name:"Rinde anheben"}).click();
  await slider.press("End");
  await slider.press("Home");
  await pauseAmbient(frame);
  assert.match(await text.innerText(),/0 % links, 100 % rechts.*draußen/);
  await snap("leer");
  await page.emulateMedia({reducedMotion:"reduce"});
  await slider.press("End");
  await frame.getByRole("button",{name:"Rinde absenken"}).click();
  assert.match(await text.innerText(),/100 % links, 0 % rechts/);
  await snap("voll");
  await frame.getByRole("button",{name:"Zurücksetzen"}).click();
  assert.equal(await slider.inputValue(),"65");
  await bounds();
}
