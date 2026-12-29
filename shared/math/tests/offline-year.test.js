import {test} from "node:test";
import {strict as assert} from "node:assert";
import {gunzipSync} from "node:zlib";
import {load} from "../../../vision/mathematik/plan.mjs";
import {archive} from "../../../tools/math/jahr/archive.js";
import {expand,openShelf} from "../../../tools/math/jahr/open.js";
import {forReading,school} from "../../../tools/math/jahr/collect.js";
import {routes} from "../../../tools/math/jahr/route.js";
import {workCode} from "../../../tools/math/work-code.js";
import {exercises} from "../../../tools/math/uebungen/plan.js";
import {further} from "../../../tools/math/uebungen/further.js";

test("The year reader reconstructs binary slices across shifted common runs",async()=>{
  let seed=127;
  const bytes=Buffer.from(Array.from({length:50000},()=>((seed=Math.imul(seed,1664525)+1013904223|0)>>>24)));
  const entries=new Map([["empty",new Uint8Array(0)],["first",bytes],["last",bytes.subarray(327)],
    ["again",Buffer.concat([Buffer.from("Über den See"),bytes,Buffer.from("123")])]]);
  const packed=archive(entries),data=gunzipSync(packed);
  assert.ok(data.length<bytes.length*1.25);
  assert.deepEqual(archive(entries),packed);
  const a=await expand(packed.toString("base64"));
  for(const [id,value] of entries)assert.deepEqual(a.bytes(id),new Uint8Array(value));
  a.bytes("first").fill(0);
  assert.deepEqual(a.bytes("first"),new Uint8Array(bytes));
  assert.throws(()=>openShelf(data.subarray(0,data.length-1)));
  assert.throws(()=>a.bytes("toString"));
});

test("The archive can group similar scripts without merging their identifiers or changing binary files",async()=>{
  const text=name=>Buffer.from(("const "+name+" = zeichne("+name+"Blatt); // Auflösung an der Außenkante\n").repeat(94));
  const binary=Buffer.from(Array.from({length:6150},(_,i)=>(i*31+131)%256));
  const entries=new Map([["a",text("gold")],["b",text("blau")],["c",text("gold")],
    ["bytes",binary],["noNewlines",Buffer.alloc(5001,255)],["one",Buffer.from([128])],["two",Buffer.from([254])]]);
  const packed=archive(entries),copy=await expand(packed.toString("base64"));
  for(const [id,bytes] of entries)assert.deepEqual(Buffer.from(copy.bytes(id)),bytes,id);
  const data=gunzipSync(packed);
  const [sizes,paths]=JSON.parse(data.subarray(4,4+data.readUInt32BE(0)));
  const references=new Map(paths);
  assert.deepEqual(references.get("a"),references.get("c"));
  assert.notDeepEqual(references.get("a"),references.get("b"));
  assert.ok(sizes.every(n=>n>0&&n<=2048));
});

test("Grouped short names and untouched preview blocks share a reversible stream",()=>{
  const marked=Buffer.from("let x = é + y;\x01 i\n".repeat(103));
  const image=Buffer.from(Array.from({length:6000},(_,i)=>i&255));
  for(const group of [id=>id==="lesson",()=>false,()=>true]){
    const files=new Map([["lesson",marked],["tile",image],["again",marked]]);
    const raw=gunzipSync(archive(files,{group}));
    const original=Buffer.from(raw);
    for(let i=0;i<2;i++){
      const store=openShelf(raw);
      for(const [key,value] of files)assert.deepEqual(Buffer.from(store.bytes(key)),value);
    }
    assert.deepEqual(raw,original);
    assert.throws(()=>openShelf(raw.subarray(0,-1)),/unvollständig/);
    assert.throws(()=>openShelf(Buffer.concat([raw,Buffer.from([1])])),/unvollständig/);
  }
});

test("The offline copy retains the original SDK page and font assets",()=>{
  const text='<style>/* entry:style.css */body{color:green}</style><script type="module">// work:main.js\nrun()</script>';
  const parcel={pages:new Map([["index.html",text]]),files:new Map(
    ["fonts/font.woff2","fonts/OFL.txt","main.js","sound.js","style.css","preview.jpg"].map(name=>[name,{}])
  )};
  const copy=forReading(parcel);
  assert.equal(parcel.files.size,6);
  assert.deepEqual([...copy.files.keys()],["fonts/font.woff2","fonts/OFL.txt"]);
  assert.equal(copy.pages.get("index.html"),text);
  for(const variant of [text+'<img src="preview.jpg">',text+'<script src="main.js"></script>',"<h1>Ohne Paket</h1>"])
    assert.throws(()=>forReading({...parcel,pages:new Map([["index.html",variant]])}));
  parcel.pages.set("other.html","extra");
  assert.throws(()=>forReading(parcel));
});

const course=school(load());
const {weeks,topics}=course;
const year=topics.filter(t=>t.year);
const works=year.flatMap(t=>t.works);
const model=exercises();
const route=routes(course,{open(key){
  const item=model.open(key);
  if(item)return {recall:further[item.card.step.idea][0]};
}});
test("Every sixth-grade path returns to the right question, week or proof",()=>{
  assert.equal(year.length,12);
  assert.equal(weeks.length,36);
  assert.deepEqual(topics.filter(t=>!t.year).map(t=>t.id),["V1"]);
  assert.deepEqual(weeks.flatMap(w=>w.works),works.map(w=>w.id));
  for(const [i,w] of works.entries()){
    const single=route(workCode(w.id)),annual=route("jahr/"+w.id);
    assert.equal(single.work,w);
    assert.equal(single.back,single.topic.id);
    assert.equal(single.next,single.back);
    assert.equal(annual.next,i===works.length-1?"beweis/6L":"jahr/"+works[i+1].id);
    assert.equal(annual.position,(i+1)+"/"+works.length);
  }
  for(const t of year){
    assert.match(t.year.question,/\?/);
    for(const {from,work,quiz} of t.prepare)for(const id of [work,quiz].filter(Boolean)){
      const home="vorwissen/"+t.id+"/"+from,step=route(home+"/"+id);
      assert.equal(step.next,home);
      assert.equal(step.back,home);
      assert.equal(step.work.id,id);
      assert.equal(step.skip,t.id);
    }
    const walk="lernprobe/"+t.id;
    for(const [i,id] of t.trial.steps.entries()){
      const step=route(walk+"/"+(i+1)+"/"+id);
      assert.equal(step.back,walk+(i?"/"+(i+1):""));
      assert.equal(step.next,walk+"/"+(i+1===t.trial.steps.length?"pause":i+2));
      assert.equal(step.work.id,id);
    }
  }
  for(const w of weeks){
    const home="wochen/6/"+w.number;
    for(const [i,id] of w.works.entries()){
      const step=route(home+"/"+id);
      assert.equal(step.work.id,id);
      assert.equal(step.next,w.works[i+1]?home+"/"+w.works[i+1]:home);
      assert.equal(step.back,home);
    }
  }
  for(const id of year.at(-1).year.end.paths)assert.equal(route("beweis/6L/"+id).back,"beweis/6L");
});
test("A worksheet can revisit only its assigned example. Unknown paths never launch a work",()=>{
  for(const group of [...model.units,...model.combos]){
    for(const [i,s] of group.sets.entries())for(const [j,c] of s.entries.entries()){
      const raw=model.url(group,i,j);
      const review=route("ansehen/"+raw);
      assert.equal(review.back,raw);
      assert.equal(review.next,raw);
      assert.equal(workCode(review.work.id),further[c.step.idea][0]);
    }
  }
  for(const key of ["jahr/mv01","../6A01","lernprobe/6A/1/m06l01","wochen/6/1/m06l01",
    "vorwissen/6A/V1/m06l01","beweis/6L/m06a01","ansehen/6D12/1/1/m06l01","fund/toString","7F01"])
    assert.equal(route(key).screen,"year",key);
});
