import { wovenScale } from "../view/woven-scale.js";
import { box,line,label,group,dot } from "../view/draw.js";
import { clamp } from "../core/numbers.js";
import { placeText } from "../models/decimal-lens.js";
import { forestTable } from "../material/bark.js";

// Both bands have the same zero and the same centimetre. The cutting
// loss belongs to the order once. Never stretch a short remaining piece
// so it can accommodate a label, point at its two exact ends instead.
export function ribbonOrder(stock,part,count,{loss=0}={}){
  if(![stock,part,count,loss].every(Number.isSafeInteger)||stock<=0||part<=0||count<1||count>10||loss<0)
    throw RangeError("Längen in Zentimetern und Stückzahl prüfen");
  const order=count*part+loss;
  const max=Math.max(stock,order);
  if(!Number.isSafeInteger(max))throw RangeError("Längen prüfen");
  const rest=stock-order;
  const desk=forestTable(),ink="#153932",ivory="#fff5ce";
  const x=70,w=620/max;
  const at=v=>x+w*v;
  const frame=(ctx,{progress=0,metric=false,caption="Wie weit reicht das Band?",showOrder=true}={})=>{
    desk(ctx);
    const say=(u,y,v,prefix="")=>{
      const text=prefix+(metric?v+" cm":placeText(v)+" m");
      box(ctx,u-103,y-23,206,46,ink,8);
      label(ctx,text,u,y,{size:31,max:182,color:ivory});
    };
    say(380,37,stock);
    wovenScale(ctx,{ink},x,72,stock*w,57,{ink:"#27745a"});
    say(380,184,part,"je ");
    for(let i=0;i<count;i++){
      const opacity=showOrder||i===0?1:clamp(count*progress-i);
      group(ctx,{opacity},()=>{
        wovenScale(ctx,{ink},at(i*part),222,part*w,59,{ink:i%2?"#b55d32":"#b14422"});
      });
    }
    if(loss&&progress>0)group(ctx,{opacity:clamp(progress*3)},()=>{
      box(ctx,at(count*part),222,w*loss,59,"#ffd475",1,ink);
      for(let i=0;i<4;i++){
        const u=at(count*part)+(i+.5)*w*loss/4;
        line(ctx,[[u-2,273],[u+2,230]],ink,1.8);
      }
    });
    if(progress===1)for(const [v,y] of [[stock,132],[order,284]]){
      const u=at(v);
      line(ctx,[[u,y],[u,313]],ivory,4);
      line(ctx,[[u,y],[u,313]],ink,1.8,[6,6]);
      dot(ctx,u,313,4,ink,ivory,1.5);
    }
    box(ctx,64,333,632,53,ink,10);
    label(ctx,caption,380,360,{size:32,max:608,weight:570,color:ivory});
  };
  return {order,rest,frame};
}
