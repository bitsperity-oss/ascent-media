import { group,box,label,line } from "../view/draw.js";
import { layer,gradient } from "../view/surface.js";
import { bean } from "../material/bean.js";
import { pocket,boxSlot,filledPacket,sleeve,crate,caseOfSeeds } from "../material/seed-packet.js";
import { forestTable } from "../material/bark.js";
import { ease,mix } from "../core/numbers.js";

const pitch=217;
export const placeX=level=>380+(1-level)*pitch;
const middle=188;
const paper="#fcf1d3",ink="#143e34",rust="#933812";
const packetHeight=180*.341;

export function seedShelf(){
  const background=forestTable();
  const back=layer(760,400,ctx=>{
    background(ctx);
    box(ctx,46,22,671,364,"#4021076b",19);
    box(ctx,43,17,673,364,gradient(ctx.createLinearGradient(36,84,510,400),
      "#fff7da","#edd9b3","#f6e5c4"),17,"#724422");
    for(let i=0;i<3;i++){
      const x=placeX(i);
      box(ctx,x-99,76,198,224,"#e3ce995e",12,"#ae8959");
      box(ctx,x-96,79,192,218,"#fff6db9c",10);
      box(ctx,x-81,311,162,58,"#fffbea",10,"#b19c71");
    }
  },1.65);
  return (ctx,counts,{names=["Einzelne","Tüten","Kartons"],active=[],moving=false,small=false}={})=>{
    ctx.drawImage(back,0,0,760,400);
    for(let i=0;i<3;i++){
      const x=placeX(i),focus=active.includes(i);
      const n=counts[i];
      if(focus){
        box(ctx,x-99,76,198,224,"#ffdd790f",12,rust);
        line(ctx,[[x-52,69],[x+52,69]],rust,3);
      }
      label(ctx,names[i],x,47,{color:focus?rust:ink,size:31,max:199,weight:570});
      if(n!==null&&!(moving&&focus))
        label(ctx,String(n),x,339,{size:small?35:45,color:focus?rust:ink,weight:600});
    }
  };
}

export function looseSpot(i){
  return [placeX(0)+(i%2?40:-40),middle+(Math.floor(i/2)-2)*40];
}
export function packetSpot(i){
  const [u,v]=boxSlot(i);
  return [placeX(1)+u*180,middle+v*180];
}

export function looseSeeds(ctx,n){
  for(let i=0;i<n;i++)bean(ctx,...looseSpot(i),19,{id:i+1});
}
export function packets(ctx,n){
  for(let i=0;i<n;i++)filledPacket(ctx,...packetSpot(i),packetHeight,10,i+5);
}

export function transferTen(ctx,progress,to=9){
  const [a,b]=packetSpot(to);
  const close=ease(progress/.46),carry=ease((progress-.46)/.54);
  const x=mix(placeX(0),a,carry),y=mix(middle,b,ease(carry*1.6))-12*4*carry*(1-carry);
  const h=mix(209,packetHeight,carry);
  group(ctx,{opacity:ease(progress/.34)},()=>sleeve(ctx,x,y,h));
  for(let i=0;i<10;i++){
    const [u,v]=pocket(i),[left,top]=looseSpot(i);
    bean(ctx,mix(left,x+u*h,close),mix(top,y+v*h,close),mix(19,.082*h,close),{id:i+1});
  }
}

export function transferCase(ctx,progress){
  const closed=ease(progress/.26),carry=ease((progress-.26)/.74);
  const x=mix(placeX(1),placeX(2),carry),y=middle-35*4*carry*(1-carry);
  group(ctx,{opacity:closed},()=>crate(ctx,x,y,180));
  for(let i=0;i<10;i++){
    const [u,v]=boxSlot(i);
    filledPacket(ctx,x+180*u,y+180*v,packetHeight,10,i+5);
  }
}

export function stockTiles(ctx,counts,{x=380,y=200,size=1,base=10}={}){
  const [seeds,bags,cases]=counts;
  group(ctx,{x,y,sx:size},()=>{
    const cells=[cases,bags,seeds];
    for(let col=0;col<3;col++){
      const cx=128*(col-1);
      box(ctx,cx-60,-70,120,140,paper,8,ink);
      const n=cells[col];
      if(!n)continue;
      if(col===0&&n===1){caseOfSeeds(ctx,cx,0,100,base);continue;}
      const cols=n>6?4:n>2?3:n;
      const rows=Math.ceil(n/cols),step=103/cols;
      for(let j=0;j<n;j++){
        const point=[cx+(j%cols-(cols-1)/2)*step,(Math.floor(j/cols)-(rows-1)/2)*116/rows];
        if(col===0)caseOfSeeds(ctx,...point,Math.min(step*.8,95/rows),base);
        if(col===1)filledPacket(ctx,...point,Math.min(96/rows,step*1.6),base,j);
        if(col===2)bean(ctx,...point,Math.min(26,step*.48,48/rows),{id:j});
      }
    }
  });
}
