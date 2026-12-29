import {workedTour} from "../../tools/math/worked-tour.js";
import {proceed} from "../../tools/math/worksheet.js";

export default async function(ctx){
  const {frame,size,assert,snap}=ctx;
  const {panel,result,answer,see,held}=workedTour(ctx);
  await answer({a:12,b:12},2);
  assert.match(await panel.innerText(),/alle 24/);
  await answer({a:"18/2",b:3});
  await see("bohnen",true,/dreimal drei/);
  await answer({all:"1,2",west:900,east:300},3);
  assert.match(await panel.innerText(),/In Litern/);
  await answer({all:"1,2*1000",west:"900/2",east:150});
  await see("regen",true,/450 und 150/);
  await answer({plantA:60,plantB:60},2);
  assert.match(await panel.innerText(),/gemeinsamen Vorrat/);
  await answer({plantA:"450/8",plantB:75});
  await see("umzug",true,/56,25 ml und rechts 75 ml/);

  const slider=frame.getByRole("slider",{name:"Breite links",exact:true});
  async function mark(cm){
    await slider.fill(String(cm));
    await held();
    assert.equal(await slider.getAttribute("aria-valuetext"),cm+" cm");
    await frame.getByRole("img",{name:new RegExp(cm+" cm für acht Pflanzen")}).waitFor();
  }
  await answer({dose:60},/alte Stellung/);
  for(const [cm,warning] of [[50,/gleich breite/],[20,/von links/],[1,/Links bekommt/],[99,/Rechts bleibt/]]){
    await mark(cm);
    await answer({dose:60},warning);
  }
  await mark(75);
  const raise=frame.getByRole("button",{name:"Breite links erhöhen",exact:true});
  for(let i=0;i<5;i++){
    if(size==="phone")await raise.tap();
    else await slider.press("ArrowRight");
  }
  assert.equal(await slider.inputValue(),"80");
  await slider.scrollIntoViewIfNeeded();
  await held();
  await snap("wand");
  await answer({dose:120},1);
  await answer({dose:"600/10"});
  await see("teilung",false,/80 cm.*480 ml.*120 ml/);
  await mark(79);
  assert.equal(await result.locator("canvas").count(),0);
  await answer({dose:60},/Links bekommt/);
  await mark(80);
  await answer({dose:60});
  await see("wieder");
  await answer({few:3,many:12},2);
  assert.match(await panel.innerText(),/ganze Pflanzen/);
  await answer({few:5,many:"2*5"});
  await see("gaerten",false,/fünf.*zehn/);
  await frame.getByRole("button",{name:"Zurück",exact:true}).click();
  assert.equal(await slider.inputValue(),"80");
  assert.equal(await panel.locator('[name$="-dose"]').inputValue(),"60");
  await result.locator("canvas").scrollIntoViewIfNeeded();
  await see("zurueck");
  await proceed(frame);
  await answer({plants:5,depth:"0,3",know:"single"},3);
  assert.match(await panel.innerText(),/Vorrat für morgen/);
  await answer({plants:10,depth:"0,6",know:"equal"},1);
  await answer({plants:10,depth:"3/5",know:"unknown"});
  await see("beleg",false,/0,6 mm.*1,2 mm/);
}
