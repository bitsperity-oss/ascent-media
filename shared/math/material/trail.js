import { gradient,layer } from "../view/surface.js";
import { group,dot,line,label,polygon } from "../view/draw.js";
import { random } from "../core/numbers.js";
import { pebble } from "./stone.js";
import { sprout } from "../view/garden.js";
import { grain } from "./fibre.js";
import { frond } from "./botany.js";

export function trail(ctx,points,bed=21){
  line(ctx,points,"#34291799",bed+10);
  line(ctx,points,"#b58855",bed+5);
  line(ctx,points,"#e7c689",bed);
}
export function woodland(paths,{shore=760,seed=530,bed=21}={}){
  const rand=random(seed);
  const texture=layer(760,400,c=>{
    const edge=Array.from({length:85},(_,i)=>[shore+19*Math.sin(i/15)+12*Math.cos(i/6),i*5-8]);
    line(c,edge,"#1b281b66",39);
    line(c,edge,"#c4c475",16);
    polygon(c,[[-25,-8],...edge,[-25,419]],gradient(c.createLinearGradient(0,0,520,382),"#254232","#5a7842","#a4a65d","#658345","#34513d"));
    for(let i=0;i<380;i++)sprout(c,rand()*(shore-20),rand()*400,3+rand()**3*29,seed+i);
    for(const points of paths)trail(c,points,bed);
    for(let i=0;i<280;i++)dot(c,rand()*(shore-20),rand()*400,rand()*2.2,i%3?"#43251b5a":"#fff7b566");
    for(const [x,y,a,l] of [[-25,97,-.45,220],[122,432,3.8,127],[shore-155,417,-.26,144],[shore-3,-7,2.77,154]])frond(c,x,y,l,a,l);
    grain(c,19,seed,2);
  },1.65);
  return ctx=>ctx.drawImage(texture,0,0,760,400);
}
export function token(ctx,x,y,r,i,{selected=false}={}){
  const ink=["#ffba47","#85ffdc","#ff967a"][i];
  if(!ink)throw Error("Farbe prüfen");
  group(ctx,{x,y},()=>{
    if(selected){
      dot(ctx,0,0,r*1.22,"#fff8c4","#224436",3);
      dot(ctx,0,0,r*1.10,"#224533");
    }
    pebble(ctx,[7,0,4][i],0,0,r*1.14);
    dot(ctx,0,0,r*.78,"#10231eaa",ink,3.1);
    label(ctx,["A","B","C"][i],0,0,{size:r*1.07,face:"Fraunces",color:ink,halo:"#10231e",haloWidth:r*.13});
  });
}
