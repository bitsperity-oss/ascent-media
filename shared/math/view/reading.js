// Optional reading area of a single paint. Never retained on an author’s
// canvas. Ordinary frames need no transform measurements or pixel scans.
const readers=new WeakMap();

export function readingFor(ctx,paint){
  const outer=readers.get(ctx);
  const state={inverse:ctx.getTransform().inverse()};
  readers.set(ctx,state);
  try{
    paint();
    return state.area;
  }finally{
    if(outer)readers.set(ctx,outer);
    else readers.delete(ctx);
  }
}

function record(state,area){
  const first=state.area;
  if(!state.merge||!first){state.area=area;return;}
  const [a,b,u,v,q]=first,[x,y,w,h,size]=area;
  const left=Math.min(x,a),top=Math.min(y,b);
  state.area=[left,top,Math.max(a+u,x+w)-left,Math.max(b+v,y+h)-top];
  if(q&&size)state.area.push(Math.min(q,size));
}

// Several markings can express one idea. Collect their actual extents
// across transformations, retaining the smallest of their font sizes.
export function readTogether(ctx,paint){
  const state=readers.get(ctx);
  if(!state)return paint();
  const group={inverse:state.inverse,merge:true};
  readers.set(ctx,group);
  try{
    const result=paint();
    if(group.area)record(state,group.area);
    return result;
  }finally{readers.set(ctx,state);}
}

// The last clearly visible line wins. Convert a locally specified box to
// figure units, including nested groups, reflections and rotations.
export function readRegion(ctx,x,y,width,height,fontSize){
  const state=readers.get(ctx);
  if(!state||ctx.globalAlpha<.5)return;
  if(![x,y,width,height].every(Number.isFinite)||width<=0||height<=0)
    throw RangeError("Ungültiger Lesebereich");
  const m=state.inverse.multiply(ctx.getTransform());
  const a=m.a*x+m.c*y+m.e,b=m.b*x+m.d*y+m.f;
  const u=m.a*width,v=m.c*height,s=m.b*width,t=m.d*height;
  const w=Math.abs(u)+Math.abs(v),h=Math.abs(s)+Math.abs(t);
  if(!(w>0&&h>0))return;
  const area=[a+Math.min(0,u)+Math.min(0,v),b+Math.min(0,s)+Math.min(0,t),w,h];
  if(fontSize!==undefined){
    const value=fontSize*Math.hypot(m.c,m.d);
    if(!(Number.isFinite(value)&&value>0))throw RangeError("Schriftgröße prüfen");
    area.push(value);
  }
  record(state,area);
}
