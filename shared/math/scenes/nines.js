import { group,box,dot,line,label } from "../view/draw.js";
import { digitGroups } from "../models/digit-groups.js";
import { mix } from "../core/numbers.js";

// The tenth column of each hundred crosses the ten horizontal rows.
// Its first nine entries make an eleventh complete packet. One unit
// per place marker moves out, along with all the original units.
export function nines(ctx,p,n,{openTens=0,openPlates=0,out=0,collect=0,ends=false}={}){
  const {digits:d,sum}=digitGroups(n);
  const ones=d[0],tens=d[1]??0,hundreds=d[2]??0;
  if(n>239||tens>4)throw RangeError("Zwei Platten und vier Stäbe sichtbar");
  const unit=19.4,ink="#1b5b4b",gold="#922f14";
  const x=i=>36+i*unit,y=j=>86+j*unit;
  let a=0;
  const loose=(u,v,f)=>{
    const i=a++;
    const t=out;
    const dest=380+(i-(sum-1)/2)*Math.min(50,650/sum);
    const color=f>.45?gold:ink;
    dot(ctx,mix(u,dest,t),mix(v,346,t),mix(6.7,13,t),color);
  };
  const cell=(u,v)=>dot(ctx,u,v,6.65,ink);
  for(let k=0;k<hundreds;k++){
    const u=x(11*k);
    if(!out||out===1)label(ctx,out===1?"99":openPlates===1?"99 + 1":"100",u+4.5*unit,40,{color:p.ink,size:32});
    box(ctx,u-12,y(0)-12,9*unit+24,9*unit+24,"#e4d7b6",6,p.ink);
    group(ctx,{opacity:openPlates},()=>{
      for(let j=0;j<10;j++)box(ctx,u-9,y(j)-9,8*unit+18,18,"#fcf9de",6,"#8e7754");
      box(ctx,u+9*unit-9,y(0)-9,18,8*unit+18,"#fcf9de",6,"#8e7754");
    });
    for(let i=0;i<99;i++)cell(u+i%10*unit,y(Math.floor(i/10)));
    loose(u+9*unit,y(9),openPlates);
  }
  if(tens&&(!out||out===1))label(ctx,out===1?"je 9":openTens===1?"je 9 + 1":tens+" · 10",537,40,{color:p.ink,size:31,max:146});
  for(let j=0;j<tens;j++){
    const u=474+(4-tens)*20+j*41;
    box(ctx,u-14,y(0)-12,28,9*unit+24,"#e4d7b6",6,p.ink);
    group(ctx,{opacity:openTens},()=>box(ctx,u-10,y(0)-9,20,8*unit+18,"#fcf9de",6,"#8e7754"));
    for(let i=0;i<9;i++)cell(u,y(i));
    loose(u,y(9),openTens);
  }
  const v=697;
  if(!out||out===1)label(ctx,out===1?0:ones,v,40,{color:p.ink,size:32});
  box(ctx,v-19,y(0)-12,38,9*unit+24,ends?p.glow:p.paper,8,p.ink);
  for(let k=0;k<ones;k++)loose(v,y(9-k),1);
  if(collect>0){
    const spacing=Math.min(50,650/sum);
    group(ctx,{opacity:collect},()=>{
      for(let i=0;i<Math.floor(sum/9);i++){
        const a=380+(i*9-(sum-1)/2)*spacing;
        box(ctx,a-21,323,8*spacing+42,46,null,11,p.ink);
        line(ctx,[[a-4,379],[a+8*spacing+4,379]],p.mark,3);
      }
    });
  }
}
