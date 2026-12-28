import {test} from "node:test";
import assert from "node:assert/strict";
import {illustrated} from "../models/practice-book.js";
import {sceneDefinition} from "../../../tools/math/scene-definition.js";
import {sceneIndex} from "../../../tools/math/scene-index.js";
import {books} from "../../../tools/math/uebungen/plan.js";

test("Sheet numbers, questions, captions and the help boundary survive an offline scene bookmark",()=>{
  for(const [code,make] of Object.entries(books)){
    const sheets=make().map(({name,steps})=>({name,steps:steps.map(s=>
      illustrated({...s,scene:{alt:name,explain:s.solution,paint(){},duration:3.26}}))}));
    const {entries,view,kind}=sceneDefinition({sheets});
    assert.equal(kind,"drawing");
    const id="m0"+code.toLowerCase(),work={id,kind,entries,topic:code.slice(0,2),
      field:{msc:"97F40",path:["Arithmetic"]},title:code,modules:[]};
    const {parse,search}=sceneIndex([work]);
    assert.equal(entries.length,15);
    for(const [i,e] of entries.entries()){
      const {name,steps}=sheets[Math.floor(i/5)],s=steps[i%5];
      assert.equal(e.step,i+1);
      assert.equal(e.title,name+" · "+s.title);
      assert.equal(e.question,s.question);
      assert.ok(search({query:name})[0].entries.includes(e));
      assert.equal(e.hintOpens,false);
      for(const phase of ["start","hilfe","erfolg"]){
        const [position]=parse(id+"/"+e.step+"/"+phase+"/1.26");
        const done=phase==="erfolg";
        assert.equal(position.t,done?1.26:0);
        const {shot,entry,caption}=view(position);
        assert.equal(entry,e);
        assert.equal(shot.model.show,done);
        assert.equal(caption,done?s.solution:name);
      }
    }
  }
});
