import assert from "node:assert/strict";
import {existsSync,readFileSync as read} from "node:fs";
import test from "node:test";
import {contacts} from "../audio/six/desk.js";
import {voiceTimes} from "../audio/six/speech.js";
import {gestures} from "../audio/six/gestures.js";
import {plucks,pitch} from "../../../src/m06d11/notes.js";
import {direction} from "../../../vision/mathematik/einstiege/index.js";
import {load} from "../../../vision/mathematik/plan.mjs";

const root=new URL("../../../",import.meta.url);
const file=path=>new URL(path,root);

// Read Opus granule positions. CI needs neither ffmpeg nor a Sound account.
function duration(bytes,channels){
  assert.equal(bytes.toString("ascii",28,36),"OpusHead");
  assert.equal(bytes[37],channels);
  const skip=bytes.readUInt16LE(38);
  let page=0,final=0;
  while(page<bytes.length){
    assert.equal(bytes.toString("ascii",page,page+4),"OggS");
    final=page;
    const size=bytes[page+26];
    const data=bytes.subarray(page+27,page+27+size);
    page+=27+size+data.reduce((a,b)=>a+b,0);
  }
  assert.equal(page,bytes.length);
  assert.ok(bytes[final+5]&4);
  return (Number(bytes.readBigUInt64LE(final+6))-skip)/48000;
}

test("class six has one portable stereo bank and ordered mono speech on the picture clock",()=>{
  const bank=read(file("shared/math/audio/six/tal.ogg"));
  const seconds=duration(bank,2);
  assert.ok(bank.length<512*1024);
  let end=0;
  for(const [start,length] of Object.values(gestures)){
    assert.ok(start>=end&&length>0&&start+length<=seconds);
    end=start+length;
  }
  const plan=load();
  const withoutVoice=new Set(["m06b05","m06g13","m06k01","m06k03","m06k05"]);
  for(const topic of [...plan.bridges,...plan.years.flatMap(year=>year.topics)]){
    for(const {id,format,seconds} of topic.works){
      const built=path=>file("works/"+id+"/"+path);
      const src=path=>file("src/"+id+"/"+path);
      const film=["E","F"].includes(format);
      const six=id.startsWith("m06"),spoken=existsSync(src("stimme.json"));
      assert.equal(existsSync(built("tal.ogg")),six,id);
      assert.equal(existsSync(src("stimme.ogg")),spoken,id);
      assert.equal(existsSync(built("stimme.ogg")),spoken,id);
      if(!six){assert.equal(spoken,false,id);continue;}
      assert.ok(read(built("tal.ogg")).equals(bank),id);
      if(!spoken){
        assert.ok(withoutVoice.has(id),id+" · Stimme fehlt");
        continue;
      }
      const voice=read(src("stimme.ogg"));
      assert.ok(read(built("stimme.ogg")).equals(voice),id);
      const length=duration(voice,1);
      const lines=JSON.parse(read(src("stimme.json")));
      if(film)assert.equal(length,seconds,id);
      else {
        assert.equal(lines.length,1,id);
        assert.equal(lines[0][0],0,id);
      }
      assert.ok(lines.length>0,id);
      let stop=0;
      for(const [cue,start,end,text] of lines){
        assert.ok(stop<=cue&&cue<=start&&start<end&&end<=length+.001,id+" · "+cue);
        assert.ok(text.trim().length>0,id);
        stop=end;
      }
    }
  }
});

test("opening times distinguish thinking pauses, late narration and spoken passages",()=>{
  const text=(...lines)=>voiceTimes(lines,120);
  assert.equal(text([0,.31,5],[15,15.2,116]),"");
  assert.equal(text([60,60.3,113]),"Erzählung ab 1:00");
  assert.equal(text([0,.3,51.6]),"Erzählung bis 0:52");
  assert.equal(text([41,41.3,91.1]),"Erzählung von 0:41 bis 1:31");
  assert.equal(text([0,.3,43],[93,93.3,114]),"Erzählung bis 0:43 und ab 1:33");
});

test("pluck rates correspond to the visible string lengths, thunder arrives after the counted interval",()=>{
  const events=id=>JSON.parse(direction(id).effects);
  assert.deepEqual(events("m06d11").map(([at,name,,,level,rate])=>[at,name,rate]),
    plucks.flatMap(([at,...lengths])=>lengths.map(length=>[at,"string",pitch(length)])));
  const storm=events("m06g13");
  assert.deepEqual(storm.filter(([,name])=>name==="thunder").map(([at])=>at),[9+9,35+6]);
  assert.ok(storm.every(([at])=>!(at>=9&&at<18||at>=35&&at<41)));
});

function studio(){
  let resolve,count=0;
  const decoded=new Promise(done=>{resolve=done;});
  const starts=[],stops=[];
  const node=()=>({connect(n){return n;},disconnect(){}});
  const context={state:"running",currentTime:0,destination:{},
    decodeAudioData(){count++;return decoded;},
    createDynamicsCompressor(){return {...node(),threshold:{},knee:{},ratio:{},attack:{},release:{}};},
    createGain(){return {...node(),gain:{cancelScheduledValues(){},setTargetAtTime(){}}};},
    createBufferSource(){return {...node(),playbackRate:{},start(...args){starts.push(args);},stop(t){stops.push(t);}};},
    close:async()=>{}};
  const desk=contacts({hidden:()=>false,create:()=>context,load:decoder=>decoder.decodeAudioData(new ArrayBuffer(16))});
  return {desk,starts,stops,async open(){
    context.currentTime=1;
    resolve({});
    await new Promise(done=>setImmediate(done));
    assert.equal(count,1);
  }};
}

test("slow decoding keeps just the latest verdict, cancels scrubs and rotates the reward",async()=>{
  const {desk,starts,stops,open}=studio();
  desk.act("again");
  desk.cue("water",{layer:"film",delay:2});
  desk.stop("film");
  desk.act("check");
  await open();
  assert.deepEqual(starts,[[1,...gestures.check]]);
  desk.act("check");
  desk.act("check");
  assert.deepEqual(starts.slice(1),[[1,...gestures.check2],[1,...gestures.check3]]);
  desk.toggle();desk.act("check");desk.destroy();
  assert.equal(stops.length,3);
  assert.equal(starts.length,3);
});

test("leaving or muting a work while loading discards even delayed audio",async()=>{
  for(const command of ["stop","toggle","destroy"]){
    const {desk,starts,open}=studio();
    desk.act("show",{delay:2});
    desk[command]();
    await open();
    assert.deepEqual(starts,[]);
  }
});
