import { attempt,proceed } from "../../tools/math/worksheet.js";
export default async function({assert,frame,size,snap,bounds}){
  const spot=letter=>frame.getByRole("button",{name:new RegExp("Feld "+letter+" am")});
  await spot("A").click();await spot("C").click();
  await attempt(frame,{edge:17,all:5,cause:"round"});
  assert.match(await frame.locator(".result:visible").innerText(),/Rundgang/);
  await spot("C").click();await spot("B").press("Enter");
  await attempt(frame,{edge:"17/2",all:"20/4",cause:"place"});
  await bounds();await snap("rand");await proceed(frame);
  await spot("C").click();await spot("D").click();
  await attempt(frame,{lo:"4,5",hi:"5,5",plan:"fair"});
  assert.match(await frame.locator(".result:visible").innerText(),/Hang/);
  await spot("D").click();await spot(size==="phone"?"B":"A").click();
  await attempt(frame,{});
  assert.match(await frame.locator(".result:visible").innerText(),/gezeigt/);
  await bounds();await snap("zwei-lose");
}
