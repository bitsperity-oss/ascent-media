import {test} from "node:test";
import assert from "node:assert/strict";
import {equalDistance} from "../models/equal-distance.js";
import {corner,deg,reflect,foot} from "../models/geometry.js";
import {distance} from "../models/plane.js";
import {load} from "../../../vision/mathematik/plan.mjs";
import {timetable} from "../../../tools/math/wochen/plan.js";
import {localSheets,printCatalogue} from "../../../tools/math/heft/serve.js";
import {documentOf} from "../../../tools/math/heft/layout.js";
import {fieldTrips} from "../../../tools/math/heft/field.js";
import {trees,seat,origin,ray,clearing,fork,jars,strips} from "../../../tools/math/heft/field-art.js";

const near=(x,y)=>assert.ok(Math.abs(x-y)<1e-8,x+" ≠ "+y);
const coincide=(x,y)=>near(distance(x,y),0);

test("Original-size field sheets reproduce the string and compass constructions in millimetres",()=>{
  const [a,b]=trees;
  near(distance(a,b),80);
  const mid=equalDistance(a,b);
  assert.equal(mid.cuts(40).length,1);
  const [p,q]=mid.cuts(50);
  near(distance(p,q),60);
  assert.ok(mid.matches(p,q));
  const hinge=mid.at(-15);
  near(distance(seat,b),distance(seat,hinge)+distance(hinge,a));
  assert.ok(distance(seat,b)>distance(seat,a));
  const c=ray(0,50),e=ray(1,50);
  const endpoints=equalDistance(c,e).cuts(50).sort((a,b)=>a[0]-b[0]);
  const [s,w]=endpoints;
  coincide(origin,s);
  const flip=reflect(s,w);
  coincide(flip(c),e);
  for(const path of [c,e])near(deg(corner(path,s,w).size),35);
  for(let i=1;i<=80;i++){
    const x=[s[0]+(w[0]-s[0])*i/80,s[1]+(w[1]-s[1])*i/80];
    const left=foot(x,s,c),right=foot(x,s,e);
    coincide(flip(left),right);
    near(distance(x,left),distance(x,right));
  }
  assert.match(clearing(),/width="172mm" height="92mm"/);
  assert.match(fork(),/width="172mm" height="101mm"/);
  assert.equal(jars().match(/M-9 10V62H9V10/g).length,5);
  assert.equal(strips().match(/width="24" height="17"/g).length,14);
});

test("The two field copies use the same student pages, keep their folios and never include the key",()=>{
  const plan=load(),editions=printCatalogue(plan),get=localSheets(plan);
  const volume=editions.get("Feldheft-6"),key=editions.get("Loesungswege-6");
  assert.equal(volume.pages.length,4);
  const weeks=timetable(plan),ids=[];
  for(const {start,edition,guide,work,topic} of fieldTrips){
    const part=editions.get(edition);
    assert.equal(part.pages.length,2);
    assert.equal(part.pages[0].id,start);
    assert.ok(part.pages.every(page=>!page.body.includes('class="answer"')));
    assert.equal(weeks.filter(w=>w.works.includes(work)&&w.topic===topic).length,1);
    const printed=get("/heft/6/"+edition)[1];
    assert.match(printed,/Originalgröße/);
    const answer=key.pages.find(p=>p.id===guide);
    assert.ok(answer?.body.includes('class="answer"'));
    for(const page of part.pages){
      const i=volume.pages.findIndex(p=>p.id===page.id);
      assert.equal(page.body,volume.pages[i].body);
      assert.equal(page.folio,"Feldheft 6 · "+(i+1)+" / 4");
      ids.push(page.id);
    }
    assert.ok(!documentOf(part).includes(answer.body));
  }
  assert.deepEqual(ids,volume.pages.map(p=>p.id));
});
