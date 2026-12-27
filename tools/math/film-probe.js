// Playwright probe for a built, paused film. Capture the text actually drawn
// on the main canvas. No hooks, metrics or debugging UI ship in a work.
// Each sample is at an absolute time, including in reduced-motion mode.
export async function inspectFilm(frame,{at=[],fractions=[.24,.82]}={}){
  if(![...at,...fractions].every(Number.isFinite)||at.some(v=>v<0)||
    fractions.some(v=>v<0||v>=1)||!at.length&&!fractions.length)throw Error("Prüfzeit prüfen");
  return frame.evaluate(async({at,fractions})=>{
    const next=()=>new Promise(resolve=>requestAnimationFrame(resolve));
    const get=selector=>document.querySelector(selector);
    get('.film-nav button[aria-label="Pause"]')?.click();
    await document.fonts.ready;
    await next();await next();
    const canvas=get(".film-panel canvas"),ctx=canvas.getContext("2d");
    const slider=get(".film-nav input"),duration=Number(slider.max);
    if(at.some(t=>t>=duration))throw Error("Prüfzeit hinter dem Filmende");
    const marks=Array.from(document.querySelectorAll(".script time"),e=>{
      const [m,s]=e.textContent.split(":").map(Number);
      return 60*m+s;
    });
    let labels=[];
    const original=ctx.fillText;
    const descriptor=Object.getOwnPropertyDescriptor(ctx,"fillText");
    ctx.fillText=function(text,x,y,...limit){
      if(this.globalAlpha>.05&&String(text).trim()){
        const matrix=this.getTransform(),metric=this.measureText(text);
        const ratio=metric.width?Math.min(1,(limit[0]??Infinity)/metric.width):1;
        const corners=[x-metric.actualBoundingBoxLeft*ratio,x+metric.actualBoundingBoxRight*ratio]
          .flatMap(a=>[y-metric.actualBoundingBoxAscent,y+metric.actualBoundingBoxDescent].map(b=>
            matrix.transformPoint(new DOMPoint(a,b))));
        const xs=corners.map(v=>v.x),ys=corners.map(v=>v.y);
        const px=Number(this.font.match(/([\d.]+)px/)?.[1]??10)*Math.hypot(matrix.c,matrix.d);
        labels.push({text:String(text),l:Math.min(...xs),t:Math.min(...ys),r:Math.max(...xs),b:Math.max(...ys),
          px,rotated:Math.abs(matrix.b)+Math.abs(matrix.c)>.04,alpha:this.globalAlpha});
      }
      return original.call(this,text,x,y,...limit);
    };
    const rows=[];
    try{
      for(const [i,start] of marks.entries()){
        const end=marks[i+1]??duration,len=end-start;
        const times=at.length?at.filter(t=>t>=start&&t<end):fractions.map(f=>start+f*len);
        if(!times.length)continue;
        const samples=[];
        for(const t of times){
          // The player seeks in tenths. Avoid rounding into the next cue.
          slider.value=String(Math.min(end-.1,+t.toFixed(1)));
          labels=[];
          slider.dispatchEvent(new Event("input",{bubbles:true}));
          await next();
          if(Number(get("main").dataset.cue)!==i)throw new Error("Falscher Schnitt bei "+t+" s");
          samples.push({t:Number(slider.value),ink:labels,w:canvas.width,h:canvas.height,
            ratio:canvas.getBoundingClientRect().width/canvas.width});
        }
        const deck=get(".film-nav").getBoundingClientRect();
        rows.push({at:start,len,i,caption:get(".caption").textContent,math:get(".symbol").textContent,
          alt:canvas.getAttribute("aria-label"),samples,extra:document.documentElement.scrollWidth-innerWidth,
          top:Math.round(canvas.getBoundingClientRect().top),below:Math.round(get(".caption").getBoundingClientRect().bottom),
          bottom:Math.round(deck.bottom),height:document.documentElement.scrollHeight,viewport:innerHeight});
      }
    }finally{
      if(descriptor)Object.defineProperty(ctx,"fillText",descriptor);
      else delete ctx.fillText;
    }
    return rows;
  },{at,fractions});
}

// Layout hints are for human review, never a proof of legibility. In
// particular, later paint may cover an earlier layer, a rotated label may
// cross an axis on purpose, and a quiet formula may last several cues.
export function inkHints({ink,w,h,ratio,t}){
  const overlaps=[],clips=[],bugs=[],small=[];
  const area=a=>(a.r-a.l)*(a.b-a.t);
  const items=ink.filter(a=>area(a)>=2&&a.alpha>=.77);
  for(const [i,a] of items.entries()){
    if(/\b(?:NaN|Infinity|undefined)\b|\\(?:frac|sqrt)\b/.test(a.text))bugs.push(a.text);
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
  return {t,overlaps,clips,bugs,small,labels:items.length};
}
export function cutHints({samples,...row}){
  const textRate=Array.from(row.caption).length/row.len;
  const fullRate=textRate+Array.from(row.math).length/row.len;
  return {...row,probes:samples.map(inkHints),
    textRate:+textRate.toFixed(2),fullRate:+fullRate.toFixed(2),
    dense:textRate>=18||fullRate>=20};
}
