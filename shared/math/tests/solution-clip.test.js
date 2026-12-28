import test from "node:test";
import assert from "node:assert/strict";
import { solutionClip,stillDrawing,withAccessory } from "../models/solution-clip.js";

const render=()=>{};
const spec={paint:render,alt:"Zeichnung",explain:"Erklärung",width:440,height:360,paper:"night"};

test("no time or viewport can reveal an unearned explanation",()=>{
  const locked=Object.freeze({done:false,assisted:false,values:{x:"?"}});
  const clip=solutionClip(spec);
  for(const quiet of [false,true])for(const t of [-1,0,1.5,3.2,100]){
    const shot=clip.frame(locked,t,quiet);
    assert.deepEqual(shot,{paint:render,alt:spec.alt,width:440,height:360,paper:"night",t:0,reduced:quiet,
      model:{...locked,show:false}});
  }
});

test("help, correction and an independent answer stay distinct on seeking",()=>{
  const clip=solutionClip({...spec,duration:4.7});
  for(const [assisted,done] of [[true,false],[true,true],[false,true]]){
    const record=Object.freeze({assisted,done,self:false,attempts:1});
    for(const t of [4,2,3.8,0]){
      const shot=clip.frame(record,t);
      assert.equal(shot.alt,spec.explain);
      assert.equal(shot.t,t);
      assert.deepEqual(shot.model,{...record,show:true});
    }
    assert.equal(clip.frame(record,1,true).t,4.7);
    assert.equal(clip.frame(record,6).t,4.7);
    assert.equal(clip.frame(record,-1).t,0);
  }
  assert.throws(()=>solutionClip({...spec,duration:0}),RangeError);
});

test("a static diagram retains the original model and its own alternative text",()=>{
  const record=Object.freeze({done:true});
  const clip=stillDrawing(spec);
  assert.equal(clip.duration,0);
  assert.equal(clip.frame(record).model,record);
  assert.equal(clip.frame(record).alt,spec.alt);
  assert.equal(stillDrawing({title:"Schritt",paint:render}).frame(record).alt,"Schritt");
});

test("a hint cannot disclose a result reserved for an accepted answer",()=>{
  const locked={done:false,assisted:true,values:{x:-4}};
  const clip=solutionClip({...spec,requireAnswer:true,
    alt:r=>"Start "+r.values.x,explain:r=>"Summe "+(4*r.values.x+6)});
  assert.equal(clip.aspect,440/360);
  assert.equal(clip.visible(locked),false);
  for(const quiet of [false,true]){
    const shot=clip.frame(locked,9,quiet);
    assert.equal(shot.alt,"Start -4");
    assert.equal(shot.t,0);
    assert.equal(shot.model.show,false);
    assert.equal(clip.frame({...locked,done:true},9,quiet).alt,"Summe -10");
  }
  const short=stillDrawing({height:208,alt:r=>String(r.values.x)});
  assert.equal(short.aspect,760/208);
  assert.equal(short.frame(locked).alt,"-4");
});

test("nested scratch tools keep the same clip and mount no DOM during scene lookup",()=>{
  const calls=[],view={destroy(){}},record={done:false,assisted:false};
  const source=Object.assign(args=>{calls.push(args.record);return view;},{clip:solutionClip(spec)});
  const accessory=(args,mount)=>{calls.push("tool");return mount();};
  const widget=withAccessory(withAccessory(source,accessory),accessory);
  assert.equal(widget.clip,source.clip);
  assert.equal(widget.clip.frame(record,100).model.show,false);
  assert.deepEqual(calls,[]);
  assert.equal(widget({record}),view);
  assert.deepEqual(calls,["tool","tool",record]);
  const empty=withAccessory(null,accessory);
  assert.equal(empty.clip,undefined);
  assert.deepEqual(empty({record}),{});
});
