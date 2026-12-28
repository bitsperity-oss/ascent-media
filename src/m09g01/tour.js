import { dial } from "../../tools/math/scale.js";
import { pauseAmbient } from "../../tools/math/pause.js";
export default async function({assert,frame,snap,bounds}){
  const note=frame.locator(".remark");
  const pick=name=>frame.getByRole("button",{name,exact:true}).click();
  await pauseAmbient(frame);
  await pick("Zylinder");await dial(frame,"Schnitthöhe",100);
  assert.match(await note.innerText(),/Zylinder bei 100/);await snap("zylinder");
  await pick("Kegel");assert.match(await note.innerText(),/Punkt/);
  await dial(frame,"Schnitthöhe",50);await snap("kegel");
  await pick("Kugel");assert.match(await note.innerText(),/Kugel bei 50/);
  await snap("kugel");
  await dial(frame,"Schnitthöhe",25);await snap("viertel");
  await dial(frame,"Schnitthöhe",75);await snap("dreiviertel");await dial(frame,"Schnitthöhe",0);assert.match(await note.innerText(),/Punkt/);
  await pick("Zurücksetzen");assert.match(await note.innerText(),/Kegel bei 50/);await bounds();
}
