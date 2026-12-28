import { installInk } from "./ink.js";
import { contrastMeter } from "./contrast.js";
import { layerProbe } from "./layers.js";
const {target}=contrastMeter();

// Check the subtitle area and the transcript too. A diagram expression
// passed as a plain caption used to be coerced silently to an object tag.
export const invalidFilmText=text=>typeof text!=="string"||
  /\b(?:NaN|Infinity|undefined)\b|\\(?:frac|sqrt)\b|\[object Object\]/.test(text);

// Playwright probe for a built, paused film. Capture the text actually drawn
// on the main canvas. No hooks, metrics or debugging UI ship in a work.
// Each sample is at an absolute time, including in reduced-motion mode.
export async function inspectFilm(frame,{at=[],fractions=[.24,.82],contrast=false,layers=false}={}){
  if(![...at,...fractions].every(Number.isFinite)||at.some(v=>v<0)||
    fractions.some(v=>v<0||v>=1)||!at.length&&!fractions.length)throw Error("Prüfzeit prüfen");
  const mask=layers?await frame.evaluateHandle(layerProbe):null;
  const meter=contrast||layers?await frame.evaluateHandle(contrastMeter,{layers:mask}):null;
  const recorder=await frame.evaluateHandle(installInk,{film:true,meter});
  try{
    return await frame.evaluate(async({at,fractions,recorder,mask})=>{
      const next=()=>new Promise(resolve=>requestAnimationFrame(resolve));
      const get=selector=>document.querySelector(selector);
      get('.film-nav button[aria-label="Pause"]')?.click();
      await document.fonts.ready;
      await next();await next();
      const canvas=get(".film-panel canvas");
      const slider=get(".film-nav input"),duration=Number(slider.max);
      if(at.some(t=>t>=duration))throw Error("Prüfzeit hinter dem Filmende");
      const marks=Array.from(document.querySelectorAll(".script time"),e=>{
        const [m,s]=e.textContent.split(":").map(Number);
        return 60*m+s;
      });
      const rows=[];
      for(const [i,start] of marks.entries()){
        const end=marks[i+1]??duration,len=end-start;
        const times=at.length?at.filter(t=>t>=start&&t<end):fractions.map(f=>start+f*len);
        if(!times.length)continue;
        const samples=[];
        for(const t of times){
          // The player seeks in tenths. Avoid rounding into the next cue.
          slider.value=String(Math.min(end-.1,+t.toFixed(1)));
          recorder.reset(canvas);
          slider.dispatchEvent(new Event("input",{bubbles:true}));
          await next();
          if(Number(get("main").dataset.cue)!==i)throw new Error("Falscher Schnitt bei "+t+" s");
          const shot={t:Number(slider.value),...recorder.sample(canvas)};
          if(mask)await mask.compare(canvas,shot.ink,draw=>recorder.replay(draw,async()=>{
            slider.dispatchEvent(new Event("input",{bubbles:true}));
            await next();
          }));
          samples.push(shot);
        }
        const deck=get(".film-nav").getBoundingClientRect();
        rows.push({at:start,len,i,caption:get(".caption").textContent,math:get(".symbol").textContent,
          alt:canvas.getAttribute("aria-label"),samples,extra:document.documentElement.scrollWidth-innerWidth,
          top:Math.round(canvas.getBoundingClientRect().top),below:Math.round(get(".caption").getBoundingClientRect().bottom),
          bottom:Math.round(deck.bottom),height:document.documentElement.scrollHeight,viewport:innerHeight});
      }
      return rows;
    },{at,fractions,recorder,mask});
  }finally{
    await recorder.evaluate(r=>r.close());
    await recorder.dispose();
    await meter?.dispose();
    await mask?.dispose();
  }
}

// Layout hints are for human review, never a proof of legibility. In
// particular, later paint may cover an earlier layer, a rotated label may
// cross an axis on purpose, and a quiet formula may last several cues.
export function inkHints({ink,w,h,ratio,t}){
  const overlaps=[],clips=[],bugs=[],small=[];
  const area=a=>(a.r-a.l)*(a.b-a.t);
  const items=ink.filter(a=>area(a)>=2&&a.alpha>=.77);
  for(const [i,a] of items.entries()){
    if(invalidFilmText(a.text))bugs.push(a.text);
    const size=a.px*ratio;
    if(size<9)small.push([a.text,+size.toFixed(1)]);
    const crop=Math.max(-a.t,-a.l,a.r-w,a.b-h)*ratio;
    if(crop>1.5)clips.push([a.text,+crop.toFixed(1)]);
    if(a.rotated)continue;
    for(const b of items.slice(i+1)){
      if(b.rotated||a.text===b.text)continue;
      const overlap=Math.max(0,Math.min(a.r,b.r)-Math.max(a.l,b.l))*Math.max(0,Math.min(a.b,b.b)-Math.max(a.t,b.t));
      const q=overlap/Math.min(area(a),area(b));
      if(q>.16)overlaps.push([a.text,b.text,Math.round(q*100)]);
    }
  }
  const checked=items.filter(a=>a.contrast);
  if(!checked.length)return {t,overlaps,clips,bugs,small,labels:items.length};
  // Keep the unrounded lower decile. A single grid line behind a glyph
  // and a whole word lost in a texture call for different remedies.
  const faint=checked.flatMap(({text,px,contrast:c})=>{
    const goal=target(px*ratio,c.bold);
    return c.low<goal?[{text,px:px*ratio,goal,...c}]:[];
  });
  const measured=checked.filter(a=>a.layers);
  const review=measured.length?{traced:measured.length,covered:measured
    .filter(({layers:v})=>v.lost>=2&&v.lost*10>=v.core)
    .map(({text,layers:v})=>({text,...v}))}:{};
  return {t,overlaps,clips,bugs,small,labels:items.length,checked:checked.length,faint,...review};
}
export function cutHints({samples,...row}){
  if([row.caption,row.math,row.alt??""].some(invalidFilmText))throw Error("Unlesbarer Filmtext bei "+row.at+" s");
  const textRate=Array.from(row.caption).length/row.len;
  const fullRate=textRate+Array.from(row.math).length/row.len;
  return {...row,probes:samples.map(inkHints),
    textRate:+textRate.toFixed(2),fullRate:+fullRate.toFixed(2),
    dense:textRate>=18||fullRate>=20};
}

// Preserve each canvas separately. A measuring tool and a result plot can
// occupy the same numerical coordinates on different surfaces.
export function stepHints({canvases,...data}){
  const views=canvases.map(sample=>({label:sample.label,...inkHints(sample)}));
  const bugs=views.flatMap(view=>view.bugs);
  return {...data,views,bugs,review:!!(data.missing.length||data.overflow.length||
    views.some(view=>view.overlaps.length||view.clips.length||view.faint?.length))};
}
