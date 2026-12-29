import {workedTour} from "../../tools/math/worked-tour.js";
import {proceed} from "../../tools/math/worksheet.js";

export default async function(ctx){
  const {frame,assert,snap}=ctx;
  const {panel,result,tiles,answer,see,pick}=workedTour(ctx);
  await answer({base:48},1);
  await answer({base:"8+16+8"});
  await see("ausgang");
  assert.equal(await tiles.count(),5);
  await answer({a:5,b:3},/genau eine/);
  for(const s of ["2","10"]){
    await pick(s);
    await answer({a:2,b:2},/dieselbe Breite/);
  }
  await pick("5");
  await panel.locator('[name$="-a"]').fill("");
  await panel.locator('[name$="-b"]').fill("");
  await tiles.first().scrollIntoViewIfNeeded();
  await snap("nebel");
  await answer({a:3,b:5},2);
  assert.match(await panel.innerText(),/anderen Karte/);
  await answer({a:5,b:3});
  await see("lot5",false,/Meter 5.*5 m.*3 m/);
  for(const [s,a,b] of [["6",6,2],["7",5,3]]){
    await pick(s);
    assert.equal(await result.locator("canvas").count(),0);
    await panel.locator('[type="submit"]').click();
    assert.equal(await panel.locator("[data-check=retry]").count(),2);
    await answer({a,b});
    await see("lot"+s,false,new RegExp("Meter "+s+".*"+a+" m.*"+b+" m"));
  }
  await proceed(frame);
  await answer({added:4,now:36},2);
  await answer({added:2,now:34});
  await see("neuerpunkt");
  await answer({model:34,proof:["certain","bound"]},2);
  await answer({model:36,proof:["open","failed"]});
  await see("fenster");
  await answer({first:4,second:4,piece:0},3);
  await answer({first:6,second:6,piece:0},2);
  await answer({first:5,second:3,piece:3},2);
  await answer({first:5,second:"2,5",piece:0},1);
  assert.match(await panel.innerText(),/hinzugekommene/);
  for(const [p,q,t] of [["5","2,5",3],["6","1",6],["2","7",6],["3","5,5",3]]){
    await panel.locator('[name$="-first"]').fill(p);
    assert.equal(await result.locator("canvas").count(),0);
    await answer({first:p,second:q,piece:t});
    await see("teich"+p,false,new RegExp("Meter 3.*"+p+" m.*Meter 8.*"+q+" m.*je "+t+" Quadratmeter"));
  }
  await frame.getByRole("button",{name:"Zurück",exact:true}).click();
  assert.equal(await panel.locator('[name$="-model"]').inputValue(),"36");
  await result.locator("canvas").scrollIntoViewIfNeeded();
  await see("zurueck");
  assert.equal(await panel.locator('[name$="-second"]').inputValue(),"5,5");
  await result.locator("canvas").scrollIntoViewIfNeeded();
  await see("beleg",false,/3 m.*5,5 m.*3 Quadratmeter/);
}
