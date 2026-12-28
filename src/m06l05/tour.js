import { worksheet,proceed,attempt,selfCheck } from "../../tools/math/worksheet.js";

export default async function(ctx){
  const {frame,size,assert,snap,bounds}=ctx;
  await worksheet(ctx,[
    {mistake:{tiles:10,height:1},answer:{tiles:100,height:10}},
    {mistake:{floor:100,h:1,volume:10000},answer:{floor:10000,h:"0,1",volume:1000}},
    {mistake:{same:["floor","height"],patch:"none"},answer:{same:["tiles","sum"],patch:"hole"}}
  ]);
  await proceed(frame);
  if(size==="phone"){
    await frame.getByText("Eigenen Beweis schreiben").click();
    await frame.locator(".proof textarea").fill("10 mal 10 Felder tragen 100 Plättchen. Jedes ist 1 dm lang und breit und 1 mm hoch. Gestapelt sind sie 100 mm, also 1 dm hoch. Der gefüllte Würfel hat 1 dm³. Wir legen alle Stücke ohne Lücken oder Überschneidungen um. Auch 100 cm mal 100 cm mal 0,1 cm gibt 1000 cm³. Beides ist 1 Liter.");
    await attempt(frame,{});await selfCheck(frame);
    assert.equal(await frame.locator(".path li").last().getAttribute("data-done"),"self");
  }else{
    const pick=id=>frame.locator('[data-card="'+id+'"]').click();
    await pick("trap");await attempt(frame,{});
    assert.match(await frame.locator(".result:visible").innerText(),/Grundfläche/);
    await pick("trap");
    for(const id of ["units","first","pile","sum","same","end"])await pick(id);
    await attempt(frame,{});
    assert.equal(await frame.locator(".path li").last().getAttribute("data-done"),"assisted");
  }
  await bounds();await snap("beweis");
}
