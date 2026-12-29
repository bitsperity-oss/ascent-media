import {workedTour} from "../../tools/math/worked-tour.js";
import {proceed} from "../../tools/math/worksheet.js";

export default async function(ctx){
  const {frame,assert,snap}=ctx;
  const {panel,result,tiles,answer,see,pick}=workedTour(ctx);
  assert.equal(await tiles.count(),8);
  await pick("2","7");
  await answer({shade:15},/drei verschiedene/);
  await pick("4","8");
  await answer({shade:15},/drei verschiedene/);
  await pick("8");
  await snap("vorlage");
  await answer({shade:3},1);
  await answer({shade:15});
  await see("druck");
  await answer({increase:50,news:["half","total","points"]},2);
  await answer({increase:25,news:["rate","total","points"]});
  await see("anteil");
  await answer({seats:28,shade:10,why:"equal"},3);
  await answer({seats:40,shade:15,why:"one"},2);
  for(const n of [16,32,24]){
    await panel.locator('[name$="-seats"]').fill(String(n));
    assert.equal(await result.locator("canvas").count(),0);
    await answer({seats:n,shade:n*3/8,why:"one"});
    await see("hof"+n,false,new RegExp(n*3/8+" von "+n+" Plätzen"));
  }
  await proceed(frame);
  await answer({interest:408,end:8},2);
  await answer({interest:8,end:408});
  await see("konto");
  await answer({higher:412,gap:50,part:"money"},3);
  await answer({higher:12,gap:1,part:"interest"});
  await see("zins");
  await answer({money:300,earned:9,balance:309},3);
  await answer({money:125,earned:"3,75",balance:"128,75"},3);
  await answer({money:200,earned:206,balance:6},2);
  assert.match(await panel.innerText(),/nur die Zinsen/);
  for(const n of [100,150,200,250]){
    await panel.locator('[name$="-money"]').fill(String(n));
    assert.equal(await result.locator("canvas").count(),0);
    const x=n*3/100;
    await answer({money:n,earned:String(x).replace(".",","),balance:n+x});
    await see("geld"+n,false,new RegExp(n+" Euro.*"+String(n+x).replace(".",",")));
  }
  await frame.getByRole("button",{name:"Zurück",exact:true}).click();
  assert.equal(await panel.locator('[name$="-higher"]').inputValue(),"12");
  await proceed(frame);
  assert.equal(await panel.locator('[name$="-money"]').inputValue(),"250");
}
