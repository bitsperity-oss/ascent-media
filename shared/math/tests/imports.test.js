import test from "node:test";
import assert from "node:assert/strict";
import { entry,indexImports } from "../../../tools/math/imports.js";
import { dependencies } from "../../../tools/math/dependencies.js";
import { componentSearch } from "../../../tools/math/component-search.js";
import { commonStyle,fontFiles } from "../build.js";

test("the shortest import chain survives cycles, diamonds and several seeds",()=>{
  const works=[{id:"a"},{id:"b"}];
  const files={
    [entry("a")]:{imports:["x","y"]},
    [entry("b")]:{imports:["leaf"]},
    x:{imports:["y","z"]}, y:{imports:["x","leaf"]},
    z:{imports:["leaf"]},leaf:{imports:[]}
  };
  const {trace,parts}=indexImports({works,files});
  assert.deepEqual(trace(["leaf"]).map(m=>m.route),[[entry("a"),"y","leaf"],[entry("b"),"leaf"]]);
  assert.deepEqual(trace(["x","leaf","x"]).map(m=>m.route),[[entry("a"),"x"],[entry("b"),"leaf"]]);
  assert.deepEqual(parts("a"),["x","y","z","leaf"]);
  assert.throws(()=>trace(["nothing"]),/Unbekannte Datei/);
});

test("studio resolves real imports, styles and the build's additional assets",async()=>{
  const graph=await dependencies();
  const {trace,parts}=indexImports(graph);
  for(const path of [commonStyle,...fontFiles])assert.equal(trace([path]).length,graph.works.length,path);
  assert.ok(graph.files["shared/math/core/numbers.js"].exports.includes("Fraction"));
  assert.ok(parts("m07f01").includes("shared/math/stage/tray.css"));
  assert.ok(!parts("m07f01").includes("shared/math/stage/film.css"));
  const crystal="shared/math/material/crystal.js";
  const drop=trace([crystal]).find(r=>r.work.id==="m13l01");
  assert.deepEqual(drop.route,[entry("m13l01"),"shared/math/scenes/roof-journey.js",crystal]);
  assert.ok(graph.modules.includes("shared/math/scenes/tasting.js"));
  assert.ok(!graph.modules.some(p=>p.includes("/tests/")));
  const {find}=componentSearch({...graph,examples:[]});
  const found=find({text:"m13l01 crystal",group:"material"});
  assert.equal(found.length,1);
  assert.deepEqual(found[0].usage.map(u=>u.work.id),["m13l01"]);
  assert.deepEqual(find({text:"m13l01",year:"7"}),[]);
  assert.deepEqual(find({text:"m13l01 crystal",direct:true}),[]);
  assert.ok(find({text:"97I50"}).length>0);
});
