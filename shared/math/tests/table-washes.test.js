import test from "node:test";
import assert from "node:assert/strict";
import { editions } from "../material/editions.js";
import { tableWashes } from "../material/table-washes.js";
import { contrastMeter } from "../../../tools/math/contrast.js";

const {luminance,ratio}=contrastMeter();
const channels=c=>c.match(/[\da-f]{2}/gi).map(v=>parseInt(v,16));
function mix(base,layer){
  const rgb=channels(layer),f=rgb[3]/255;
  return base.map((v,i)=>Math.round(v+(rgb[i]-v)*f));
}

test("all three inks survive overlapping row and column washes in every edition",()=>{
  for(const [name,p] of Object.entries(editions)){
    const wash=tableWashes(p),plain=channels(p.paper),ground=mix(plain,wash.ground);
    const colors=[p.mark,p.other];
    const backgrounds=[ground,channels(p.soft)];
    if(!["night","dusk"].includes(name))backgrounds.push(channels(p.glow));
    for(const c of colors){
      backgrounds.push(mix(plain,wash.cell(c,false)),mix(plain,wash.cell(c,true)));
      backgrounds.push(mix(ground,wash.column(c)),mix(ground,wash.row(c)));
      for(const d of colors)backgrounds.push(mix(mix(ground,wash.column(c)),wash.row(d)));
    }
    for(const background of backgrounds)for(const ink of [p.ink,...colors]){
      const value=ratio(luminance(...channels(ink)),luminance(...background));
      assert.ok(value>=4.5,[name,ink,background,value].join(" "));
    }
  }
});
