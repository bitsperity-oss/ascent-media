import { balance,weight } from "../view/balance.js";
import { group,label,line } from "../view/draw.js";

// A cover protects the hidden mass. The balance stays level even
// while its inscription changes, because no mass has been moved.
export function missingLoad(a,b,c,{paper="linen"}={}){
  const sum=a+b,last=sum-c;
  if(![a,b,c,last].every(n=>Number.isSafeInteger(n)&&n>=1&&n<100))throw RangeError("Vier positive Gewichte bis 99");
  const first=a+" + "+b,second=c+" + ";
  return {paper,duration:4,height:342,
    alt:"Die Waage steht waagerecht. Links liegen "+a+" und "+b+", rechts "+c+" und ein verdeckter Wert.",
    explain:"Beide Waagschalen tragen "+sum+". Neben "+c+" liegen daher "+last+".",
    paint({ctx,p,m,model}){
      const show=model.show;
      const reveal=show?m.range(1.5,2.2):0;
      const draw=(u,v,right)=>()=>{
        weight(ctx,-39,0,{w:66,h:59,text:u});
        weight(ctx,39,0,{w:66,h:59,text:right?"":v,shade:right?"jade":"gold"});
        if(right){
          group(ctx,{opacity:1-m.range(1.22,1.5)*Number(show)},()=>{
            label(ctx,"?",39,-31,{color:"#fff7dd",size:34,weight:600});
          });
          group(ctx,{opacity:reveal},()=>{
            label(ctx,v,39,-31,{color:"#fff7dd",size:32,weight:600});
          });
        }
      };
      balance(ctx,{y:41,arm:217,radius:111,drop:163,base:244,left:draw(a,b,false),right:draw(c,last,true)});
      const end=show&&m.t>=3.3;
      const lhs=show&&m.t>=.9?String(sum):first;
      const rhs=end?String(sum):second+(reveal===1?last:"?");
      for(const [i,str] of [lhs,"=",rhs].entries()){
        label(ctx,str,163+i*217,293,{color:i===1?p.ink:i?p.mark:p.other,size:37,weight:550,max:196});
      }
      const below=(x,t,ink)=>line(ctx,[[x-78*t,322],[x+78*t,322]],ink,3.8);
      if(show){
        below(163,m.range(.1,.85),p.other);
        below(597,m.range(2.4,3.26),p.mark);
      }
    }};
}
