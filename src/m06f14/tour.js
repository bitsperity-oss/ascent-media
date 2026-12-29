import {workedTour} from "../../tools/math/worked-tour.js";
import {proceed} from "../../tools/math/worksheet.js";

export default async function(ctx){
  const {frame,assert,snap}=ctx;
  const {panel,result,held,answer,see}=workedTour(ctx);
  const slider=frame.getByRole("slider",{name:"Blätter je Stapel"});
  const set=async n=>{
    await slider.evaluate((e,value)=>{
      e.value=value;e.dispatchEvent(new Event("input",{bubbles:true}));
    },n);
    await held();
  };
  await answer({length:"8/1",mm:8000,test:"negative"},3);
  await answer({length:"2/16",mm:"1000/8",test:"raise"});
  await see("achtel");
  await answer({thin:"0,00008",thick:"0,0001"},2);
  assert.match(await panel.innerText(),/tausendmal/);
  await answer({thin:"0.08",thick:"0,10"});
  await see("blatttypen");
  await answer({height:0,left:0,right:0},3);
  await answer({height:"0,8",left:1,right:1});
  await see("zehn");
  const ready={left:2,right:3,previous:"round"};
  await set(2);
  await answer(ready,/dieselbe Anzeige/);
  await slider.press("End");
  await answer(ready,/weniger Papier/);
  await set(3);
  await slider.scrollIntoViewIfNeeded();
  await snap("einstellen");
  await answer({left:"2,4",right:3,previous:"thin"},2);
  await answer(ready);
  await see("dreissig",true,/30 Blättern.*A 2 mm.*B 3 mm/);
  await set(9);
  await answer({thinExact:7.2,thin:7,thick:9},/weiter als/);
  for(const [k,h] of [[4,3.2],[5,4],[7,5.6],[6,4.8]]){
    await set(k);
    assert.equal(await result.locator("canvas").count(),0);
    if(k===6){
      await answer({thinExact:5,thin:"4,8",thick:5},3);
      assert.match(await panel.innerText(),/vor dem Runden/);
    }
    await answer({thinExact:h,thin:k-1,thick:k});
    await see("stapel"+k,false,new RegExp(k+"0 Blättern.*A "+(k-1)+" mm.*B "+k+" mm"));
  }
  await proceed(frame);
  await answer({low:9.5,high:10.5,bounds:"both"},3);
  await answer({low:"0,095",high:"0,105",bounds:"low"});
  await see("rundung",false);
  await frame.getByRole("button",{name:"Zurück",exact:true}).click();
  assert.equal(await slider.inputValue(),"6");
  assert.equal(await panel.locator('[name$="-thinExact"]').inputValue(),"4.8");
  await proceed(frame);
  assert.equal(await panel.locator('[name$="-low"]').inputValue(),"0,095");
}
