import { formulaBlock } from "./formula-areas.js";
import { group,line } from "./draw.js";
import { typeset,notation } from "./notation.js";

// A large unambiguous sum symbol with its own limit boxes. Both limits
// are expressions, so e.g. n − 1 need not be squeezed into a superscript.
export function sumSign(ctx,p,lo,hi,body,x,y,{width=690,height=170,size=46,ink=p.ink,result}={}){
  const high=typeset(ctx,hi,.57*size,ink),low=typeset(ctx,lo,.57*size,ink),expr=typeset(ctx,body,size,ink);
  // A result belongs to the whole sum. Keep it outside the summand,
  // both in the mathematical tree and on the drawing surface.
  const tail=result===undefined?null:typeset(ctx,["=",result],size,ink);
  const a=Math.max(1.31*size,high.w,low.w),span=a+size*.24+expr.w;
  const w=span+(tail?tail.w+.17*size:0);
  const above=Math.max(.87*size+high.up+high.down,expr.up),below=Math.max(.87*size+low.up+low.down,expr.down);
  const up=Math.max(above,tail?.up??0),down=Math.max(below,tail?.down??0);
  const k=Math.min(1,width/w,height/(up+down)),sum={op:"sum",lo,hi,body};
  function draw(){
    formulaBlock(ctx,sum,0,-above,span,above+below,()=>{
      high.draw((a-high.w)/2,-size*.87-high.down);
      low.draw((a-low.w)/2,size*.87+low.up);
      const l=a/2-size*.53,r=a/2+size*.53,h=.67*size;
      line(ctx,[[r,-.74*h],[r,-h],[l,-h],[a/2+.065*size,0],[l,h],[r,h],[r,.74*h]],ink,.085*size);
      expr.draw(a+.24*size,0);
    });
    tail?.draw(span+.17*size,0);
  }
  group(ctx,{x:x-k*w/2,y:y+(up-down)*k/2,sx:k},()=>{
    if(tail)formulaBlock(ctx,[sum,["=",result]],0,-up,w,up+down,draw);
    else draw();
  });
}

export function pairedRows(ctx,p,values,{left=55,right=705,y=80,offset=93,copy=1,totals=1,highlight=-1,size=32}={}){
  const width=(right-left)/values.length;
  for(const [i,v] of values.entries()){
    const x=left+(i+.5)*width,other=values.at(-i-1);
    const ink=i===highlight?p.mark:p.ink;
    notation(ctx,p,v,x,y,{size,ink,width:.84*width});
    group(ctx,{opacity:copy},()=>{
      notation(ctx,p,other,x,y+offset,{size,ink:p.other,width:.84*width});
      line(ctx,[[x-width*.42,y+1.48*offset],[x+width*.42,y+1.48*offset]],ink,2.1);
    });
    const k=typeof totals==="function"?totals(i):totals;
    group(ctx,{opacity:k},()=>notation(ctx,p,v+other,x,y+2*offset,{size,ink:p.mark,width:.84*width}));
  }
}
