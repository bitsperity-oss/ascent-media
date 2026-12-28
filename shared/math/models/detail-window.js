import { clamp } from "../core/numbers.js";

// A reading aid for any rectangular drawing. Zoom never changes a model
// unit. Round only once, to whole CSS pixels, after fitting both axes.
export const detailLevels=[1,1.25,1.5,2,2.5,3,4];
function dimension(value){
  if(!(value>0&&Number.isFinite(value)))throw RangeError("Positive Bildgröße erwartet");
  return value;
}
export function detailFit([w,h],[width,height]){
  const scale=Math.min(dimension(width)/dimension(w),dimension(height)/dimension(h));
  function size(level){
    const factor=scale*dimension(level);
    return [w,h].map(v=>Math.max(1,Math.round(v*factor)));
  }
  // Start close to the native lettering size on a phone. Keep a wide
  // drawing whole if it is already large enough for close reading.
  const start=detailLevels.find(v=>size(v)[0]>=1.1*w)??detailLevels.at(-1);
  function forRegion([,,rw,rh,fontSize]){
    // If a table almost fits, prefer one slightly smaller, complete view.
    // On long formulae keep the lettering legible and show the start.
    if(![rw,rh].every(v=>Number.isFinite(v)&&v>0))throw RangeError("Leerer Lesebereich");
    function fits(level){
      const [a,b]=size(level);
      return (a<=width||a*rw/w+Math.min(width/9,28)<=width)&&(b<=height||b*rh/h+Math.min(height/9,28)<=height);
    }
    if(fontSize!==undefined){
      // For a known label try the largest complete view that still
      // paints its font at 16 CSS pixels or larger. Otherwise keep
      // the opening letters in view at the normal detail scale.
      dimension(fontSize);
      return detailLevels.findLast(level=>level<=start&&fits(level)&&
        Math.min(size(level)[0]/w,size(level)[1]/h)*fontSize>=16)??start;
    }
    const previous=detailLevels[detailLevels.indexOf(start)-1];
    if(previous&&size(previous)[0]>=.9*w&&!fits(start)&&fits(previous))return previous;
    return start;
  }
  return {size,start,forRegion};
}

// Centre a short dimension. Clamp the scrollable dimension at both
// edges. CSS scroll offsets may be fractional or briefly overshoot.
function axis(picture,port,offset){
  dimension(picture);dimension(port);
  const last=Math.max(0,picture-port);
  const span=Math.min(1,port/picture);
  const from=clamp(offset,0,last);
  const pad=Math.max(0,(port-picture)/2);
  return {
    start:from/picture,span,
    at:(px=port/2)=>clamp((px+from-pad)/picture),
    scroll:(value,px=port/2)=>clamp(value*picture-px+pad,0,last)
  };
}
export function detailWindow([w,h],[width,height],[left=0,top=0]=[]){
  if(![left,top].every(Number.isFinite))throw RangeError("Bildausschnitt prüfen");
  const x=axis(w,width,left),y=axis(h,height,top);
  return {
    box:[x.start,y.start,x.span,y.span],
    // Centre a short line. For a line longer than the viewport begin at
    // its upper left, with a little breathing room before the first sign.
    read:([a,b,u,v],[sceneW,sceneH])=>{
      function target(start,length,unit,pixels,span){
        const margin=Math.min(14/pixels,span/18);
        return clamp(start/unit+Math.min(length/(2*unit),span/2-margin),span/2,1-span/2);
      }
      return [target(a,u,sceneW,w,x.span),target(b,v,sceneH,h,y.span)];
    },
    at:([u,v]=[])=>[x.at(u),y.at(v)],
    scroll:([a,b],[u,v]=[])=>[x.scroll(a,u),y.scroll(b,v)]
  };
}
