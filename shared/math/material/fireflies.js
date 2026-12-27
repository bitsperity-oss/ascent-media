import { landscape } from "./valley.js";
import { layer,gradient } from "../view/surface.js";
import { group,dot,line } from "../view/draw.js";
import { random } from "../core/numbers.js";
// A cached atmospheric field behind the counted lights. No incidental
// glow shares the foreground colour of the mathematical pattern.
export function nightGrass(seed=80){
  const sky=landscape(),r=random(seed);
  const air=layer(760,400,ctx=>{
    group(ctx,{y:-79},()=>sky(ctx,760,480,"night",seed));
    const veil=gradient(ctx.createLinearGradient(0,49,0,209),"#10273600","#10273655","#10273600");
    ctx.fillStyle=veil;ctx.fillRect(0,49,760,160);
    const field=gradient(ctx.createLinearGradient(0,255,0,400),"#22443600","#173b38","#102a2a");
    ctx.fillStyle=field;ctx.fillRect(0,255,760,145);
    for(let i=0;i<690;i++){
      const x=r()*760,y=330+r()*114,s=(y-230)*(.09+r()*.32),a=2*r()-1;
      const tip=[x+11*a,y-s];
      const color=y>373?"#071f27":"#224641";
      line(ctx,[[x,y],[x+a*2,y-s*.48],tip],color,1.3+r()*1.1);
      if(r()<.14)line(ctx,[tip,[tip[0]+4*a,tip[1]-s*.26]],y>373?"#36514a":"#406b60",2+r()*2.2);
    }
  },1.8);
  return ctx=>ctx.drawImage(air,0,0,760,400);
}
const halos=new Map();
export function glow(ctx,x,y,r,color="#faff87",a=1){
  if(!halos.has(color)){
    const beam=layer(100,100,g=>{
      const light=g.createRadialGradient(50,50,1,50,50,50);
      for(const [k,s] of [[0,"ff"],[.14,"ef"],[.3,"78"],[.68,"24"],[1,"00"]])light.addColorStop(k,color+s);
      dot(g,50,50,50,light);
      dot(g,50,50,8,"#fffde9");
    });
    if(halos.size>32)halos.delete(halos.keys().next().value);
    halos.set(color,beam);
  }
  group(ctx,{opacity:a},()=>ctx.drawImage(halos.get(color),x-r,y-r,2*r,2*r));
}
