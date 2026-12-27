import { vertexForm } from "./quadratic.js";

// The inner edge is a vertical graph between equal-height springings.
// Height refers to the opening, not to the deck above it.
export function arch(left,right,height){
  if(![left,right,height].every(Number.isFinite)||right<=left||height<=0)
    throw RangeError("Zwei verschiedene geordnete Uferpunkte und eine positive Höhe angeben");
  const width=right-left,middle=left+width/2;
  const f=vertexForm(-4*height/width**2,middle,height);
  const slope=x=>2*f.a*(x-middle);
  const point=x=>x<left||x>right?null:[x,f.value(x)];
  return {left,right,height,width,middle,f,slope,point};
}

export function throughHeight(left,right,x,y){
  if(!(x>left&&x<right))throw RangeError("Der Messpunkt muss im Inneren der Öffnung liegen");
  const fraction=(x-left)/(right-left);
  return arch(left,right,y/(4*fraction*(1-fraction)));
}
