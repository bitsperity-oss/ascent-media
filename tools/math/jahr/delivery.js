// The file from the local player's download must be interchangeable with
// the command-line edition. play-tour.js covers a cold offline launch.
import {strict as assert} from "node:assert";
import {readFile} from "node:fs/promises";
import {chromium} from "playwright";
import {unzip,decode} from "./open.js";
import {load} from "../../../vision/mathematik/plan.mjs";
import {existsSync} from "node:fs";
import {player} from "../server.js";
import {filename} from "./export.js";

const dir=new URL("../../../.look/math/Klasse6/",import.meta.url);
const expected=await readFile(new URL(filename,dir));
// The same Ogg bytes must reach each work after offline unpacking.
const files=new Map([["tal","shared/math/audio/six/tal.ogg"]]);
for(const {id} of load().years.find(y=>y.grade===6).topics.flatMap(t=>t.works)){
  if(existsSync("src/"+id+"/stimme.ogg"))files.set(id,"src/"+id+"/stimme.ogg");
}
const key=/<script id="audio-([^"]+)" type="application\/octet-stream"( data-gzip)?>([A-Za-z0-9+/=]+)<\/script>/g;
let savings=0;
for(const [,id,gzip,text] of expected.toString("utf8").matchAll(key)){
  assert.ok(files.has(id),id+" · doppelte oder unerwartete Tonspur");
  const source=await readFile(files.get(id));
  assert.ok(source.equals(gzip?await unzip(text):decode(text)),id);
  if(id==="tal")assert.ok(!gzip);
  savings+=source.toString("base64").length-text.length;
  files.delete(id);
}
assert.equal(files.size,0,"Fehlende Aufnahme");
console.log(savings,"Bytes der Audiodaten verlustfrei eingespart");
const browser=await chromium.launch();
const {server,address}=await player();
try{
  const path=address+"heft/6/"+filename;
  const p=await browser.newPage({viewport:{width:390,height:844},acceptDownloads:true});
  const errors=[],visits=[];
  p.on("pageerror",error=>errors.push(error.message));
  p.on("request",r=>{if(r.url()===path)visits.push(r.url());});
  assert.equal((await fetch(path)).status,404);
  await p.goto(address+"#6A");
  const button=p.locator(".take-year button");
  await button.waitFor();
  assert.equal(visits.length,0);
  await button.click();
  const link=p.locator(".take-year a");
  await link.waitFor({timeout:150000});
  await p.evaluate(()=>{location.hash="6B";});
  await p.locator(".take-year").waitFor({state:"detached"});
  await p.evaluate(()=>{location.hash="6A";});
  const [delivery]=await Promise.all([p.waitForEvent("download"),link.click()]);
  assert.equal(delivery.suggestedFilename(),filename);
  const bytes=await readFile(await delivery.path());
  assert.ok(expected.equals(bytes),"Datei und Download weichen voneinander ab. Bitte npm run math:jahr prüfen.");
  assert.equal(visits.length,1);
  assert.deepEqual(errors,[]);
  console.log(filename,bytes.length,"Bytes · Download wie lokale Ausgabe");
}finally{
  await browser.close();
  server.close();
}
