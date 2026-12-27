import { group,box,line,label,polygon } from "../view/draw.js";
import { layer } from "../view/surface.js";
import { landscape } from "../material/valley.js";
import { bloom } from "../material/flower.js";
import { bee } from "../material/bee.js";
import { sapling,soil } from "../material/sapling.js";
import { shadow } from "../material/bench.js";

export function cages(){
  const sky=landscape(),ground=soil();
  const field=layer(760,400,ctx=>{
    sky(ctx,760,400,"lake",518);
    ground(ctx,318);
    for(const x of [78,423])group(ctx,{x,y:59},()=>{
      shadow(ctx,129,263,173,24);
      const frame="#372a1f";
      polygon(ctx,[[0,35],[35,0],[288,0],[253,35]],"#f9ffd483",frame,4);
      polygon(ctx,[[253,35],[288,0],[288,223],[253,258]],"#46493877",frame,4);
      box(ctx,0,35,253,223,"#6372535c",0,frame);
      for(const [i,h] of [129,166,107].entries()){
        sapling(ctx,51+i*77,246,h,413+26*i);
        bloom(ctx,51+i*77,246-h,33,{n:9,color:"pearl",rotation:1+i});
      }
    });
  },1.8);
  const net=layer(270,241,ctx=>{
    for(let i=0;i<32;i++){
      if(i<28)line(ctx,[[9,9+i*8],[262,9+i*8]],"#f5edbd64",.94);
      line(ctx,[[9+i*8,9],[9+i*8,231]],"#fbf6cd61",1);
    }
    for(const edge of [8,4])line(ctx,[[9,231],[9,9],[262,9],[262,231],[9,231]],edge===4?"#af7344":"#38271e",edge);
    box(ctx,194,44,55,55,"#fff4c443",5,"#5b402c");
    line(ctx,[[198,46],[198,96]],"#dfb971",3);
  },1.8);
  return (ctx,{access=0,labels=["mit Zugang","Kontrolle"]}={})=>{
    ctx.drawImage(field,0,0,760,400);
    for(const [i,x] of [78,423].entries()){
      if(i===access)bee(ctx,x+68,132,27,{angle:2.4,flight:.7});
      ctx.drawImage(net,x-9,85,270,241);
      box(ctx,x,332,253,53,"#163f35",18);
      label(ctx,labels[i],x+126,359,{size:28,color:"#fff5d5",max:228});
    }
  };
}
