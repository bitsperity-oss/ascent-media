import test from "node:test";
import assert from "node:assert/strict";
import { contrastMeter } from "../../../tools/math/contrast.js";
import { inkHints } from "../../../tools/math/film-probe.js";
import { editions } from "../material/editions.js";

const {target,ratio,luminance,sample}=contrastMeter();
const black=[0,0,0,255],white=[255,255,255,255];
const hex=s=>[1,3,5].map(i=>Number.parseInt(s.slice(i,i+2),16));
const light=hexColor=>luminance(...hex(hexColor));

test("relative sRGB luminance and type thresholds use unrounded values",()=>{
  assert.equal(luminance(255,255,255),1);
  assert.equal(luminance(0,0,0),0);
  assert.equal(luminance(255,0,0),.2126);
  assert.equal(ratio(0,1),21);
  assert.equal(ratio(.2,.2),1);
  assert.equal(target(23.999,false),4.5);
  assert.equal(target(24,false),3);
  assert.equal(target(18.5,true),4.5);
  assert.equal(target(19,true),3);
  assert.ok(ratio(light("#777777"),1)<4.5);
  assert.ok(ratio(light("#767676"),1)>4.5);
  const a={text:"a",l:0,t:0,r:8,b:12,px:17,alpha:1,contrast:{low:4.499,bold:false}};
  const result=inkHints({ink:[a],w:40,h:30,ratio:1,t:10});
  assert.equal(result.faint.length,1);
  assert.equal(result.checked,1);
});

test("glyph positions select their own backgrounds, including a translucent foreground",()=>{
  const back=[...black,...white,...white,...black];
  const masks=[...white,0,0,0,32,0,0,0,0,...white];
  const dark=sample(back,masks,white,1);
  assert.deepEqual(dark,{pixels:2,min:21,low:21,median:21});
  assert.equal(sample(back,masks,[255,255,255,128],1).low,ratio(0,light("#808080")));
  assert.equal(sample(white,white,white,1).low,1);
  assert.equal(sample(white,[0,0,0,0],white,1),undefined);
  assert.equal(sample([0,0,0,0],white,white,1),undefined);
  assert.throws(()=>sample(white,[],black,1),RangeError);
});

test("all six editions have readable body, emphasis and secondary ink on their paper",()=>{
  for(const [name,colors] of Object.entries(editions)){
    for(const slot of ["ink","mark","other"]){
      const value=ratio(light(colors[slot]),light(colors.paper));
      assert.ok(value>=4.5,name+" "+slot+" "+value);
    }
  }
});
