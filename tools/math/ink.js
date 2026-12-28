// Playwright installs this function in the test document. Only connected
// canvases take part. Text baked into a texture still needs visual review.
export function installInk({film=false,meter,drawing}={}){
  const canvases=new WeakMap(),main=film?document.querySelector(".film-panel canvas"):drawing;
  if(film&&!main)throw Error("Kein Filmbild gefunden");
  const proto=CanvasRenderingContext2D.prototype;
  const original=proto.fillText,clear=proto.clearRect;
  let override;
  function reset(canvas){canvases.delete(canvas);}
  function watched(canvas){return main?canvas===main:canvas.isConnected;}
  function sample(canvas){
    return {ink:canvases.get(canvas)??[],w:canvas.width,h:canvas.height,
      ratio:canvas.getBoundingClientRect().width/canvas.width};
  }
  proto.clearRect=function(...args){
    if(watched(this.canvas))reset(this.canvas);
    return clear.apply(this,args);
  };
  proto.fillText=function(text,x,y,...limit){
    if(watched(this.canvas)&&this.globalAlpha>.05&&String(text).trim()){
      if(override)return override(this,original,[text,x,y,...limit]);
      if(!canvases.has(this.canvas))canvases.set(this.canvas,[]);
      const matrix=this.getTransform(),metric=this.measureText(text);
      const ratio=metric.width?Math.min(1,(limit[0]??Infinity)/metric.width):1;
      const corners=[x-metric.actualBoundingBoxLeft*ratio,x+metric.actualBoundingBoxRight*ratio]
        .flatMap(a=>[y-metric.actualBoundingBoxAscent,y+metric.actualBoundingBoxDescent].map(b=>
          matrix.transformPoint(new DOMPoint(a,b))));
      const xs=corners.map(v=>v.x),ys=corners.map(v=>v.y);
      const px=Number(this.font.match(/([\d.]+)px/)?.[1]??10)*Math.hypot(matrix.c,matrix.d);
      const label={text:String(text),l:Math.min(...xs),t:Math.min(...ys),r:Math.max(...xs),b:Math.max(...ys),
        px,rotated:Math.abs(matrix.b)+Math.abs(matrix.c)>.04,alpha:this.globalAlpha};
      const active=meter??globalThis[Symbol.for("ascent.look.contrast")];
      if(active)label.contrast=active.read(this,label,[text,x,y,...limit]);
      canvases.get(this.canvas).push(label);
    }
    return original.call(this,text,x,y,...limit);
  };
  // A submission may change the picture before the next named shot.
  // Read only layout, accessibility hints and ink in the test document.
  const queue=[];
  function inspect(){
    const visible=node=>node.getClientRects().length>0;
    const describe=node=>(node.getAttribute("aria-label")??node.title??"")||node.textContent.trim().slice(0,55);
    const elements=selector=>Array.from(document.querySelectorAll(selector)).filter(visible);
    const forms=elements("button,legend,.field-note,.entry,.question,output,h1,h2,.lead,.result,.hint");
    const overflow=forms.filter(e=>e.scrollWidth>e.clientWidth+1&&e.clientWidth>0)
      .map(e=>[e.localName,e.className,describe(e),e.scrollWidth-e.clientWidth]);
    const missing=elements('button,input,textarea,select,canvas').filter(el=>{
      if(el.closest('[aria-hidden=true]')||el.getAttribute("role")==="presentation")return false;
      if(el.getAttribute("aria-label")?.trim()||el.title||el.labels?.length||el.textContent.trim())return false;
      const ids=el.getAttribute("aria-labelledby")?.split(" ")??[];
      return !ids.some(id=>document.getElementById(id)?.textContent.trim());
    }).map(e=>[e.localName,e.className,e.getAttribute("name")??""]);
    const canvases=elements("canvas").filter(e=>e.width&&e.height)
      .map(el=>({...sample(el),label:describe(el)}));
    return {step:document.querySelector("main")?.dataset.step,overflow,missing,canvases};
  }
  function capture(){
    const step=document.querySelector("main")?.dataset.step;
    requestAnimationFrame(()=>{
      if(step===document.querySelector("main")?.dataset.step)queue.push({phase:"submit",...inspect()});
    });
  }
  const name=Symbol.for("ascent.look");
  const recorder={sample,reset,
    async replay(draw,paint){
      if(!main||override)throw Error("Nur ein stehendes Bild kann erneut gezeichnet werden");
      override=draw;
      try{await paint();}finally{override=undefined;}
    },
    collect(phase){
      // The SDK installs the work through document.open(). Attach to the
      // resulting document, after the shell's listeners have been cleared.
      document.addEventListener("submit",capture);
      return [...queue.splice(0),{phase,...inspect()}];
    },
    close(){
      proto.fillText=original;
      proto.clearRect=clear;
      document.removeEventListener("submit",capture);
      if(globalThis[name]===recorder)delete globalThis[name];
    }
  };
  if(!main)globalThis[name]=recorder;
  return recorder;
}

export async function inspectStep(phase){
  await new Promise(resolve=>requestAnimationFrame(resolve));
  return globalThis[Symbol.for("ascent.look")].collect(phase);
}
