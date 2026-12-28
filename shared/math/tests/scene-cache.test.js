import assert from "node:assert/strict";
import test from "node:test";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { pathToFileURL } from "node:url";
import { mkdtemp,readFile,rm,writeFile } from "node:fs/promises";
import { sceneKeys,sceneCache } from "../../../tools/math/scene-cache.js";
import { entry } from "../../../tools/math/imports.js";

const a={id:"m08i01",seconds:13},b={id:"m12f04",seconds:14};
const graph={works:[a,b],files:{
  [entry(a.id)]:{imports:["shared/math/models/urn.js","shared/math/core/numbers.js"]},
  [entry(b.id)]:{imports:["shared/math/core/numbers.js"]},
  "shared/math/models/urn.js":{imports:["shared/math/core/numbers.js"]},
  "shared/math/core/numbers.js":{imports:[]}
}};

test("Scene keys include direct, indirect and tool inputs, without invalidating unrelated scenes",()=>{
  function keys(changed){
    const hits=[];
    const keyOf=sceneKeys(graph,{common:["factory"],read:path=>{hits.push(path);return path===changed?"new":"same";}});
    const pair=[a,b].map(keyOf);
    assert.equal(hits.length,new Set(hits).size);
    assert.notEqual(keyOf({...a,seconds:127}),pair[0]);
    return pair;
  }
  const [u,v]=keys();
  for(const path of ["factory","shared/math/core/numbers.js"]){
    const [x,y]=keys(path);assert.notEqual(x,u);assert.notEqual(y,v);
  }
  for(const path of [entry(a.id),"shared/math/models/urn.js"]){
    const [x,y]=keys(path);assert.notEqual(x,u);assert.equal(y,v);
  }
  assert.deepEqual(keys("untouched"),[u,v]);
});

test("The catalogue can resume from a checkpoint, ignore broken entries and start from scratch",async t=>{
  const dir=await mkdtemp(join(tmpdir(),"ascent-scenes-"));
  t.after(()=>rm(dir,{recursive:true,force:true}));
  const file=pathToFileURL(join(dir,"book.json"));
  const empty={kind:"drawing",entries:[]},clip={kind:"film",entries:[{title:"Drehung",at:0}]};
  const first=await sceneCache(graph,file);
  assert.equal(first.lookup(a),undefined);
  first.save(a,empty);await first.flush();
  const next=await sceneCache(graph,file);
  assert.deepEqual(next.lookup(a),empty);
  assert.equal(next.lookup(b),undefined);
  next.save(b,clip);await next.flush();
  const full=await sceneCache(graph,file);
  assert.deepEqual(full.lookup(a),empty);
  assert.deepEqual(full.lookup(b),clip);
  assert.equal(full.lookup({...b,seconds:90}),undefined);
  assert.equal((await sceneCache(graph,file,{fresh:true})).lookup(a),undefined);
  const old=JSON.parse(await readFile(file,"utf8"));
  old[1].meta.entries[0].title="Veraltet";
  await writeFile(file,JSON.stringify(old));
  const recovered=await sceneCache(graph,file);
  assert.deepEqual(recovered.lookup(a),empty);
  assert.equal(recovered.lookup(b),undefined);
  await writeFile(file,"[{");
  assert.equal((await sceneCache(graph,file)).lookup(b),undefined);
});
