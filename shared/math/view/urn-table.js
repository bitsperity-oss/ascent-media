import { group,label,box } from "./draw.js";
import { marble } from "../material/pouch.js";

// Distinguish the physical balls even when the observation is only a colour.
// With no replacement the diagonal is impossible, not a miss.
export function urnTable(ctx,p,balls,{x=104,y=97,step=71,replace=true,
    select=()=>false,show=()=>1,tag=true}={}){
  const n=balls.length;
  const labels=balls.map((key,i)=>key+(balls.filter(v=>v===key).length>1?balls.slice(0,i+1).filter(v=>v===key).length:""));
  for(let i=0;i<n;i++){
    for(const [a,b] of [[i,-1],[-1,i]]){
      const X=x+step*a,Y=y+step*b;
      marble(ctx,X,Y,step*.35,balls[i],{name:""});
      label(ctx,labels[i],X,Y+2,{size:step*.31,color:["D","R"].includes(balls[i])?"#fff4d7":"#17372a",weight:600});
    }
    for(let j=0;j<n;j++){
      const X=x+step*j,Y=y+step*i;
      if(!replace&&i===j){
        label(ctx,"×",X,Y,{size:step*.5,color:p.ink});
        continue;
      }
      const path=balls[i]+balls[j],hit=select(path,i,j);
      group(ctx,{opacity:show(path,i,j)},()=>{
        box(ctx,X-step*.465,Y-step*.465,step*.93,step*.93,hit?p.mark:p.soft,7,p.grid);
        if(tag)label(ctx,path,X,Y+1,{color:hit?p.paper:p.ink,size:step*.34,weight:600});
      });
    }
  }
}
