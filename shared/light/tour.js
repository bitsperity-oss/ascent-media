import assert from "node:assert/strict";

// Walk the actual player inside Ascent's locked frame. An English film
// stays English even when the host happens to use another language.
const details={
  "first-light":[["saturn",.18],["ask",.17],["open",.103]],
  "first-key":[["which",.91],["trust",.71],["close",.861],["check",.886]],
  "first-beacon":[["four",.8],["host",.16],["route",.91],["night",.863],["dawn",.89]],
  "first-wave":[["free",.03],["free",.886],["issue",.91],["words",.816],["seat",.337]],
  "first-horizon":[["gear",.357],["gear",.859],["deal",.844],["give",.32]],
  "first-ascent":[["hold",.463],["learn",.939],["world",.935],["create",.898]],
  "first-roof":[["time",.211],["six",.155],["raise",.112],["raise",.859],["block",.178],["block",.931],["far",.305]],
};

export default async function tour({page,work,size,snap}){
  page.setDefaultTimeout(110000);
  await work.waitForFunction(()=>Boolean(globalThis.film?.score));
  const {name,language,calm,duration,audio,shots}=await work.evaluate(()=>({
    name:film.info.name,language:document.documentElement.lang,
    calm:matchMedia("(prefers-reduced-motion: reduce)").matches,
    duration:film.score.duration,audio:film.audio.duration,shots:film.score.shots,
  }));
  assert.equal(language,"en");
  assert(Math.abs(duration-audio)<.04,name+" has no matching English sound");
  const prefix=language+"-"+(calm?"calm":"motion")+"-";
  const picture=async key=>{
    await page.waitForTimeout(96);
    await snap(prefix+key);
  };
  if(await work.isVisible("#begin"))await work.click("#begin");
  await work.waitForFunction(()=>film.playing&&film.time>0&&film.audio.state==="running");
  await work.evaluate(()=>film.pause());
  assert.equal(await work.textContent("#toggle"),"Play");
  await work.click("#sound");
  assert(await work.evaluate(()=>film.audio.muted));
  await work.click("#sound");
  await work.click("#cc");
  assert.equal(await work.getAttribute("#cc","aria-pressed"),"false");
  await work.click("#cc");
  await work.click("#text");
  assert(await work.isVisible("dialog"));
  const paragraphs=await work.locator("article p").allTextContents();
  assert.equal(paragraphs.length,shots.length+1);
  assert(paragraphs.every(s=>s.trim().length));
  await picture("00-script");
  await work.click("dialog button");

  const frames=[...shots.map(s=>[s.key,.614]),...details[name]];
  const position=([key,part])=>{
    const cut=shots.find(x=>x.key===key);
    return cut.at+(cut.until-cut.at)*part;
  };
  frames.sort((a,b)=>position(a)-position(b));
  frames.push([shots.at(-1).key,.969]);
  for(const [index,entry] of frames.entries()){
    const [key]=entry;
    const result=await work.evaluate(t=>film.still(t),position(entry));
    assert(!result.lost);
    assert.equal(result.key,key);
    assert.equal(result.calm,calm);
    await picture(String(index+1).padStart(2,"0")+"-"+key);
  }
  await work.evaluate(()=>{film.restore();film.jump(film.score.duration-4.9)});
  await picture("90-controls");
  if(name==="first-ascent"){
    await work.click("#try");
    assert(await work.evaluate(()=>film.lab));
    await work.evaluate(()=>{
      const input=document.querySelector("#lab input");
      input.value="100";input.dispatchEvent(new Event("input"));
    });
    await work.click("#lab button:first-of-type");
    await work.waitForFunction(()=>document.querySelector("#lab p").textContent.startsWith("A circle"));
    await picture("91-experiment");
    await work.click("#lab button:last-of-type");
  }else{
    await work.evaluate(()=>{film.jump(film.score.duration-.391);return film.play()});
  }
  await work.waitForFunction(()=>film.done&&!film.playing&&!film.lab);
  assert.equal(await work.textContent("#toggle"),"Replay");
  await work.click("#toggle");
  await work.waitForFunction(()=>film.playing&&film.time>0&&film.time<3);
  await work.evaluate(()=>film.pause());
  console.log(size,prefix+name,duration.toFixed(3),"s");
}
