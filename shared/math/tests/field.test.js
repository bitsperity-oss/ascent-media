import {readFileSync} from "node:fs";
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
import {boxSources} from "../models/box-sources.js";
import {halfOpenTable} from "../models/half-open-table.js";
import {sharedUnit} from "../models/shared-unit.js";
import {measurements,classes} from "../scenes/herbarium.js";
import {blade,cutRails,rail,place,plans,other,plot,volumes} from "../../../tools/math/heft/trip-art.js";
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

test("The printed pier, ferries and water scales match their answer keys",()=>{
  assert.equal(rail,144);
  assert.equal(cutRails().match(/M0 15L144 15/g).length,3);
  assert.equal(cutRails().match(/cy="6"/g).length,12);
  for(const [input,n,stops,lengths] of [[plans,36,[15,14],[60,56]],[other,24,[15,14],[90,84]]]){
    assert.equal(sharedUnit(input).least,n);
    assert.deepEqual(sharedUnit(input).counts,stops);
    assert.deepEqual(input.map(q=>place(...q)),lengths);
    assert.equal(lengths[0]-lengths[1],place(1,n));
  }
  const water=volumes();
  assert.equal(water.match(/L-6 /g).length,3*41);
  const levels=Array.from(water.matchAll(/M-6 ([0-9.]+)L20 \1"/g),m=>Math.round((48-Number(m[1]))/.24));
  assert.deepEqual(levels,[110,145,110]);
});

test("The eight cutouts match the lesson down to the millimetre, and keep both counterexamples",()=>{
  const sizes=[52,44,60,32,68,46,50,56];
  for(const [i,n] of sizes.entries()){
    const points=Array.from(blade(n,i).matchAll(/cx="(\d+)" cy="0"/g),m=>Number(m[1]));
    assert.deepEqual(points,[0,n]);
  }
  assert.deepEqual(sizes,measurements);
  const table=halfOpenTable(sizes,classes);
  assert.deepEqual(table.counts,[1,2,3,2]);
  assert.deepEqual(table.atLeast(55),{certain:2,possible:5});
  const visible=[32,45,51,58,68];
  assert.deepEqual(boxSources(sizes).summary.marks,visible);
  for(const n of visible)assert.ok(plot(true).includes(">"+n+"</text>"));
  for(const [x,y] of [[57,59],[58,58]]){
    const changed=[32,44,46,50,52,x,y,68];
    assert.deepEqual(boxSources(changed).summary.marks,visible);
    assert.deepEqual(halfOpenTable(changed,classes).counts,[1,2,4,1]);
  }
});

test("The field copies use the same student pages, keep their folios and never include the key",()=>{
  const plan=load(),editions=printCatalogue(plan),get=localSheets(plan);
  const volume=editions.get("Feldheft-6"),key=editions.get("Loesungswege-6");
  assert.equal(volume.pages.length,fieldTrips.length*2);
  assert.equal(new Set(fieldTrips.map(trip=>trip.edition)).size,fieldTrips.length);
  const weeks=timetable(plan),ids=[];
  for(const {start,edition,guide,works,topic} of fieldTrips){
    const part=editions.get(edition);
    assert.equal(part.pages.length,2);
    assert.equal(part.pages[0].id,start);
    assert.ok(part.pages.every(page=>!page.body.includes('class="answer"')));
    for(const work of works)assert.equal(weeks.filter(w=>w.works.includes(work)&&w.topic===topic).length,1);
    assert.ok(works.length>=1);
    assert.equal(works.length,new Set(works).size);
    const printed=get("/heft/6/"+edition)[1];
    assert.match(printed,/Originalgröße/);
    const answer=key.pages.find(p=>p.id===guide);
    assert.ok(answer?.body.includes('class="answer"'));
    const folio=volume.pages.findIndex(p=>p.id===start)+1;
    assert.equal(folio%2,1);
    assert.ok(answer.label.endsWith("Seiten "+folio+" und "+(folio+1)));
    for(const page of part.pages){
      const i=volume.pages.findIndex(p=>p.id===page.id);
      assert.equal(page.body,volume.pages[i].body);
      assert.equal(page.folio,"Feldheft 6 · "+(i+1)+" / "+volume.pages.length);
      ids.push(page.id);
    }
    assert.ok(!documentOf(part).includes(answer.body));
  }
  assert.deepEqual(ids,volume.pages.map(p=>p.id));
});

test("The preparation table agrees with each sheet, its answer page and its weekly hand-off",()=>{
  const plan=load(),editions=printCatalogue(plan),weeks=timetable(plan);
  const learner=editions.get("Feldheft-6"),adult=editions.get("Loesungswege-6");
  const document=readFileSync(new URL("../../../vision/mathematik/Erprobung-6.md",import.meta.url),"utf8");
  const lines=document.split("### Untersuchungen im Feldheft")[1].split("**Für die Redaktion**")[0]
    .split("\n").filter(s=>/^\| \d/.test(s)).map(s=>s.split(" | "));
  assert.equal(lines.length,fieldTrips.length);
  assert.deepEqual([...new Set(fieldTrips.map(x=>x.topic))].sort(),plan.years.find(y=>y.grade===6).topics.map(t=>t.id));
  for(const {start,works,guide} of fieldTrips){
    const hits=weeks.filter(w=>w.works.some(id=>works.includes(id))).map(w=>w.number);
    const a=learner.pages.findIndex(p=>p.id===start)+1;
    const b=adult.pages.findIndex(p=>p.id===guide)+1;
    const source=works[0].slice(2).toUpperCase()+(works.length===1?"":"–"+works.at(-1).slice(-2));
    const row=lines.find(v=>v[1]===source);
    assert.deepEqual(row?.slice(0,4),["| "+hits.join(" und "),source,a+"–"+(a+1),String(b)]);
  }
});
