import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { films, series, programme } from "../../shared/light/catalogue.js";
import { launch, sample, planetRadius, moonRadius, speedOfEscape } from "../../shared/light/motion.js";
import { claimed, release, seconds } from "../../shared/light/release.js";
import { names } from "./programme.mjs";

const json=path=>JSON.parse(readFileSync(path,"utf8"));
const match=(a,b,tolerance)=>assert(Math.abs(a-b)<=tolerance,a+" differs from "+b);
test("First Light has one prologue, one story for each application and one ending",()=>{
  assert.equal(films[0].title,series);
  assert.equal(programme.title,series);
  assert.equal(programme.notes.length,films.length);
  assert(programme.notes.every(note=>note.length>0&&note.length<=500));
  assert.deepEqual(films.map(f=>f.app),["bitsperity","Moonstone","Beacon","Wave","Horizon","Ascent","bitsperity"]);
  for(const a of [films.map(f=>f.name),films.map(f=>f.title),names])assert.equal(new Set(a).size,films.length);
  assert.deepEqual(films.slice(3,6).map(f=>f.place),["Society","Economy","Education"]);
  // A stale placeholder from another film would be confusing in the list.
  const images=films.map(f=>readFileSync("works/"+f.name+"/preview.webp"));
  for(const [i,image] of images.entries()){
    assert.equal(image.toString("ascii",8,12),"WEBP");
    assert(!image.equals(readFileSync("shared/together/public/star.webp")));
    assert(images.slice(0,i).every(previous=>!previous.equals(image)));
  }
});

for(const film of films){
  const {name}=film;
  const src="src/"+name+"/",dest="works/"+name+"/";
  const {told,spoken}=await import("../../"+src+"words.js");
  const score=json(src+"score.json");
  const {shots,captions,duration}=score;
  const voice=json(src+"voice.json").en;
  const recordings=json(src+"spoken.json").en;
  const timing=json(src+"timing.json").en;

  test(name+" is an English work with a matching offline master and preview",()=>{
    const work=json(dest+"work.json");
    assert.equal(work.name,name);
    assert.deepEqual(work.languages,["en"]);
    assert.deepEqual(work.devices,["phone","desktop"]);
    assert.deepEqual(work.title,{en:film.title});
    assert.equal(spoken.en.title,film.title);
    assert.equal(work.kind,"film");
    assert.deepEqual(Object.keys(spoken),["en"]);
    match(work.minutes*60,duration,.00031);
    assert(duration>0&&duration<60);
    match(duration*24,Math.round(duration*24),.00002);
    for(const asset of ["mix.mp3",work.preview]){
      assert(readFileSync(src+asset).equals(readFileSync(dest+asset)));
    }
    const files=readdirSync(dest);
    assert(!files.some(s=>/\.(?:mp4|wav|srt)$/.test(s)));
    for(const file of ["OFL-IBM-Plex.txt","OFL-Fraunces.txt"]){
      assert(readFileSync(dest+"fonts/"+file,"utf8").includes("SIL OPEN FONT LICENSE"));
    }
  });

  test(name+" keeps each line, take, word cue and subtitle attached to the right shot",()=>{
    for(const data of [recordings,voice,timing])assert.deepEqual(Object.keys(data),told);
    assert.deepEqual(told,shots.map(s=>s.key));
    assert.deepEqual(readdirSync(src+"public/voice/en").sort(),told.map(k=>k+".mp3").sort());
    let cursor=0;
    for(const shot of shots){
      const {key,at,first,off,until,words}=shot;
      assert.equal(at,cursor);
      assert(at<=first&&first<off&&off<until);
      cursor=until;
      const script=spoken.en[key];
      assert.equal(recordings[key].line,script);
      assert.equal(recordings[key].seconds,voice[key]);
      assert.equal(words.length,script.split(" ").length);
      assert.equal(words.length,timing[key].length);
      assert.equal(words[0],first);
      for(const [i,t] of words.entries()){
        assert(t>=at&&t<=off&&t>=(words[i-1]??at),name+" "+key+" "+t);
        if(i>1)match(t-words[i-1],(timing[key][i]-timing[key][i-1])*.01,.00101);
      }
      const cues=captions.filter(c=>c.start>=at-.001&&c.start<until-.001);
      assert.equal(cues.map(c=>c.text).join(" "),script);
      assert(cues.every(c=>c.end<=until));
    }
    assert(cursor<=duration&&duration-cursor<1/24);
    let last=0;
    for(const cue of captions){
      assert(cue.start>=last&&cue.end<=duration);
      assert(cue.end-cue.start>=.849);
      assert(cue.text.length<=50);
      assert(cue.text.length/(cue.end-cue.start)<21);
      last=cue.end;
    }
  });
}

test("all 100 tickets go in four seconds, on the clock used to animate the stack",()=>{
  assert.equal(seconds,4);
  assert.equal(claimed(0),0);
  assert.equal(claimed(release),0);
  for(let i=1;i<=100;i++){
    const t=release+seconds*i/100;
    assert.equal(claimed(t-.0001),i-1);
    assert.equal(claimed(t),i);
  }
  assert.equal(claimed(86400),100);
});

test("in the experiment the slow launch hits, the fast launch escapes and gravity bends the other two",()=>{
  const circular=launch(1);
  assert.equal(circular.result,"circle");
  for(let i=0;i<60;i++){
    const t=i*Math.PI/30;
    const [x,y]=sample(circular,t);
    match(x,Math.sin(t),.00005);match(y,Math.cos(t),.00005);
  }
  const impact=launch(.51);
  assert.equal(impact.result,"collision");
  match(Math.hypot(...sample(impact,13)),planetRadius+moonRadius,1e-8);
  assert.equal(launch(1.67).result,"escape");
  assert.equal(launch(speedOfEscape).result,"escape");
  assert.equal(launch(1.41).result,"ellipse");
  const v=.824,ellipse=launch(v);
  assert.equal(ellipse.result,"ellipse");
  const semiMajor=1/(2-v*v);
  const halfPeriod=Math.PI*semiMajor**1.5;
  match(Math.hypot(...sample(ellipse,halfPeriod)),2*semiMajor-1,.00004);
  match(sample(ellipse,2*halfPeriod)[1],1,.00001);
});
