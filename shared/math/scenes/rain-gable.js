import { group,line,polygon,dot,box,arrow } from "../view/draw.js";
import { layer,gradient } from "../view/surface.js";
import { landscape } from "../material/valley.js";
import { drop } from "../material/ripple.js";
import { sprout } from "../view/garden.js";
import { random,mix } from "../core/numbers.js";

// Orthographic view along the ridge. Increasing the height of the
// ridge changes the two slopes, but not the horizontal catchment.
export function rainSection(peak){
  if(!(peak>0&&peak<=.66))throw RangeError("Firsthöhe prüfen");
  const eave=214,scale=312;
  const left=380-.75*scale,right=380+.75*scale;
  const hit=x=>x<left||x>right?null:eave-scale*peak*(1-Math.abs(x-380)/(.75*scale));
  return {hit,left,right,eave,scale,peak};
}

export function rainGable(){
  const sky=landscape(),rand=random(58);
  const scene=layer(760,400,ctx=>{
    sky(ctx,760,400,"lake",471);
    box(ctx,0,254,760,146,gradient(ctx.createLinearGradient(0,248,0,390),"#4c764c","#304627","#183721"));
    for(let i=0;i<122;i++)sprout(ctx,760*rand(),264+142*rand(),8+rand()*22,i+21);
    box(ctx,0,0,760,400,"#113e45a8");
    box(ctx,146,214,468,144,"#104341b5",0,"#c1e3be");
    for(let i=0;i<4;i++)line(ctx,[[146+156*i,214],[146+156*i,358]],"#0f302f",8);
  },1.65);
  return (ctx,m)=>{
    ctx.drawImage(scene,0,0,760,400);
    const peak=mix(.18,.391,m.range(6.18,13.13));
    const {hit,left,right,eave}=rainSection(peak);
    const outline=[[left,eave],[380,hit(380)],[right,eave]];
    polygon(ctx,outline,"#50afaba6","#103735",7);
    line(ctx,[[380,eave],[380,hit(380)]],"#1b4537",6);
    line(ctx,outline,"#c6f7e0",4.4);
    for(const x of [left,right]){
      dot(ctx,x,eave,10,"#6b361d","#f0b467",4);
      line(ctx,[[x,eave+15],[x,327]],"#fff2d6",2.5,[6,6]);
    }
    const a=m.range(.1,2.4);
    for(let i=-1;i<=8;i++){
      const x=left+(i+.5)*(right-left)/8;
      const roof=hit(x);
      const stop=roof??283;
      const y=mix(13,stop-15,a*a);
      if(a)arrow(ctx,[x,13],[x,y],roof?"#ffdb75":"#e0efe3",3.7,13);
      if(!m.reduced&&a===1){
        const f=(.61*m.t+i*.33+4)%1;
        drop(ctx,x,9+(stop-20)*f*f,5.3);
      }
    }
    const t=m.range(1.11,4.35);
    group(ctx,{opacity:t},()=>{
      line(ctx,[[left,301],[right,301]],"#fff6dc",7);
      line(ctx,[[left,301],[right,301]],"#ffb844",4);
      for(const x of [left,right])line(ctx,[[x,292],[x,310]],"#ffdb75",5.2);
    });
  };
}
