import test from "node:test";
import assert from "node:assert/strict";
import { filmClip } from "../models/film-clip.js";

test("the scene preview has the same clock, paper and local time as the player",()=>{
  let calls=0;
  const first=()=>{calls++;},second=()=>{calls++;};
  const cues=[{at:0,say:"Hang"},{at:1.75,say:"Bach",paint:second,paper:"night",width:540,height:390}];
  const {frame}=filmClip({paint:first,cues},8);
  for(const t of [9,1.76,1.75,1.74,0,1.75,-.1]){
    const time=Math.max(0,Math.min(t,8)),i=Number(time>=1.75);
    for(const reduced of [false,true])for(const playing of [true,false]){
      const shot=frame(t,reduced,playing);
      assert.equal(shot.model.index,i);
      assert.equal(shot.model.cue,cues[i]);
      assert.equal(shot.model.age,time-cues[i].at);
      assert.equal(shot.t,time);
      assert.equal(shot.paper,i?"night":"linen");
      assert.equal(shot.paint,i?second:first);
      assert.equal(shot.reduced,reduced);
      assert.equal(shot.playing,playing);
      assert.equal(shot.width,cues[i].width);
      assert.equal(shot.height,cues[i].height);
    }
  }
  assert.equal(calls,0);
});

test("incomplete or empty cuts fail at authoring time",()=>{
  const paint=()=>{};
  for(const cue of [{at:0,say:" "},{at:0,say:"X",paint:"bad"},{at:1,say:"X",paint}]){
    assert.throws(()=>filmClip({paint,cues:[cue]},2));
  }
  assert.throws(()=>filmClip({cues:[{at:0,say:"X"}]},2));
});
