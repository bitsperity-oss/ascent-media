import { attempt,proceed,worksheet } from "../../tools/math/worksheet.js";
export default async function(ctx){
  const {frame,snap,assert}=ctx;
  const pick=name=>frame.getByRole("button",{name,exact:true}).click();
  for(const a of "FC")await pick("Person "+a);
  await pick("Team übernehmen");assert.equal(await frame.locator(".commit-pane button[aria-pressed]").count(),7);
  await pick("Person A");await pick("Team übernehmen");
  await pick("Fernglas für F");await pick("Fernglas für A");
  await attempt(frame,{roles:6,swap:"new"});assert.match(await frame.locator(".result:visible").innerText(),/genau eine Person/);
  await pick("Team ändern");await pick("Team übernehmen");
  assert.equal(await frame.locator(".spot-map button[aria-pressed=true]").count(),0);
  await pick("Fernglas für C");await attempt(frame,{roles:3,swap:"same"});await snap("rolle");await proceed(frame);
  await worksheet(ctx,[{mistake:{teams:210,ways:630},answer:{teams:35,ways:"35*3"}},
    {mistake:{rest:30,total:210,reason:"seven"},answer:{rest:15,total:"7*15",reason:"same"}},
    {mistake:{newRole:3,all:315},answer:{newRole:2,all:210}}]);
}
