import { formulaBlock } from "./formula-areas.js";
import { label,group,line } from "./draw.js";
import { notation } from "./notation.js";

// No fraction rule between n and k. The curved brackets span both
// arguments. Wide symbols such as n − k reserve additional room.
export function binomial(ctx,p,x,y,n,k,{size=42,ink=p.ink,scale=1}={}){
  const w=Math.max(size*.77,.32*size*Math.max(String(n).length,String(k).length));
  const h=size*1.14;
  const span=w+.4*size;
  group(ctx,{x,y,sx:scale},()=>formulaBlock(ctx,{op:"choose",n,k},-span,-h,2*span,2*h,()=>{
    formulaBlock(ctx,n,-w,-1.02*size,2*w,size);
    formulaBlock(ctx,k,-w,.02*size,2*w,size);
    label(ctx,n,0,-.52*size,{color:ink,face:"Fraunces",size,max:2*w-7});
    label(ctx,k,0,.52*size,{color:ink,face:"Fraunces",size,max:2*w-7});
    for(const dir of [-1,1]){
      const arc=Array.from({length:28},(_,j)=>{
        const t=2*j/27-1;
        return [dir*(w+.38*size*(1-t*t)),t*h];
      });
      line(ctx,arc,ink,size*.071);
    }
  }));
  return 2*span*scale;
}
export function binomialIdentity(ctx,p,x,y,n,k,expr,{size=46,width=656,ink=p.ink}={}){
  formulaBlock(ctx,[{op:"choose",n,k},["=",expr]],x-width/2,y-1.17*size,width,2.34*size,()=>{
    const w=binomial(ctx,p,x-width*.5+size*1.5,y,n,k,{size,ink:p.other});
    notation(ctx,p,["=",expr],x-width/2+w+size*.81,y,{size,ink,align:"left",width:width-w-size*.81,height:2.33*size});
  });
}
