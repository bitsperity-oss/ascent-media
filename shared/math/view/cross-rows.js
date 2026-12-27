import { arrayMath } from "./array-math.js";
import { sub } from "./notation.js";
import { group,label,line } from "./draw.js";

const signed=x=>x<0?"(−"+Math.abs(x)+")":String(x);
const letter=(name,i)=>sub(name,i+1);
// Use cyclic indices (y,z), (z,x), (x,y) throughout. The reverse
// diagonal appears with its own minus sign, including negative inputs.
export function crossRows(ctx,p,{u,v,rows=()=>1,x=380,y=173,size=36,width=696,height=263,
  initials=["u","v"],names=["x","y","z"],caption=true}={}){
  const token=(i,j)=>u?(i?signed(v[j]):signed(u[j])):letter(initials[i],j);
  const a=[0,1,2],distance=height/3;
  const inputs=a.map(i=>token(0,i)),outputs=a.map(i=>token(1,i));
  for(const i of a){
    const j=(i+1)%3,k=(i+2)%3;
    const product=(j,k)=>[inputs[j],u?"·":"",outputs[k]];
    const tokens=[...product(j,k),"−",...product(k,j)];
    const ordinate=y+distance*(i-1);
    group(ctx,{opacity:rows(i)},()=>{
      label(ctx,names[i],x-width*.42,ordinate,{color:p.other,size:size*.8,weight:600});
      arrayMath(ctx,p,tokens,x+width*.07,ordinate,{size,width:width*.76,height:distance*.86,ink:p.ink});
    });
    if(i<2)line(ctx,[[x-width/2,ordinate+distance/2],[x+width/2,ordinate+distance/2]],p.grid,1.9);
  }
  if(caption)label(ctx,initials[0]+" × "+initials[1],x,y+height/2+39,{size:size*.85,color:p.mark,weight:600});
}
