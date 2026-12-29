import {clearing} from "./clearing.js";
import {boards} from "./jetty.js";
import {rings} from "./ripple.js";
import {line,polygon,group,box,dot} from "../view/draw.js";
import {gradient,layer,ellipse} from "../view/surface.js";
import {random,mix} from "../core/numbers.js";

// The same bank stays under every map. All the survey points belong to
// this curve, including any not yet shown. The intermediate ripples are
// a drawing, never an input to a student's calculation.
export function reedOutline(pins){
  const edge=[];
  for(let i=1;i<pins.length;i++){
    const [x,y]=pins[i-1],[u,v]=pins[i];
    for(let k=0;k<48;k++){
      const t=k/48,s=Math.sin(Math.PI*t);
      const bend=5*Math.sin(5.3*i+9*t)+3.3*Math.sin(2*i+14*t)+6*Math.cos(4*i);
      edge.push([mix(x,u,t),mix(y,v,t)+s*bend]);
    }
  }
  return [...edge,pins.at(-1)];
}
function reedTuft(ctx,x,y,r){
  group(ctx,{x,y,angle:r()*2.9},()=>{
    for(let k=0;k<16;k++){
      const a=k*2.39,b=6+14*r(),w=1+1.9*r();
      group(ctx,{angle:a},()=>{
        polygon(ctx,[[0,0],[b*.55,-w],[b,2.4],[b*.5,w]],["#67602a","#95a53c","#d9c26a","#bdb541"][k%4]);
        line(ctx,[[1,0],[b*.65,0],[b,2.4]],"#ffefa269",.78);
      });
    }
    for(let i=0;i<3;i++){
      const u=r()*13-4,v=r()*17-9;
      line(ctx,[[0,0],[u,v]],"#534416",1.3);
      line(ctx,[[u*.88,v],[u*1.39,v*1.43]],"#763813",3.1);
    }
  });
}
function shoal(ctx,x,y,s,t){
  for(let i=0;i<8;i++){
    const u=t*.72+i,a=.16*Math.sin(u)+s;
    group(ctx,{x:x+16*Math.sin(i*12.3+t*.53)+8*i,y:y+15*Math.cos(i*1.67+t*.38),angle:a},()=>{
      const v=1.6*Math.sin(t*6+i);
      polygon(ctx,[[-4,0],[-10,v-2.6],[-9,v],[-10,v+2.6]],"#103033bf");
      ellipse(ctx,0,0,6,2.25);ctx.fillStyle="#11322fdf";ctx.fill();
      line(ctx,[[0,-1.5],[3,-1]],"#f4c769ad",1);
    });
  }
}
export function reedBed({pins,bottom,seed=1549}){
  const edge=reedOutline(pins),a=pins[0][0],b=pins.at(-1)[0],r=random(seed);
  const shore=[...edge,[b,bottom],[a,bottom]];
  const forest=clearing(seed),deck=boards(b-a,400-bottom,{planks:2,seed:seed+67});
  const landscape=layer(760,400,g=>{
    group(g,{x:-139,y:-41,sx:1.32,sy:1.16},()=>forest(g));
    polygon(g,shore,"#687642","#473d21",19);
    polygon(g,shore,gradient(g.createLinearGradient(a,0,b,332),
      "#236053","#489481","#317f7c","#174e63","#0e3542","#337566"),"#eac27a",7);
    group(g,{},()=>{
      g.clip();
      for(const [w,c] of [[43,"#fff39224"],[25,"#fff8a931"],[12,"#d8ffc559"]])
        line(g,edge,c,w);
      for(let j=0;j<800;j++){
        const x=760*r(),y=400*r(),s=6+42*r()**2;
        line(g,[[x,y],[x+s*.4,y+.6],[x+s,y+2*r()-1]],j%3?"#fffdde23":"#072c352e",.6+1.3*r());
      }
      for(let j=0;j<24;j++){
        const x=j*45+17*r();
        line(g,[[x,0],[x-212,400]],"#fff2d00e",5+39*r());
      }
    });
    for(let j=0;j<edge.length;j+=2){
      const [x,y]=edge[j];
      if(r()<.34)reedTuft(g,x+r()*11-6,y-12-13*r(),r);
    }
    line(g,edge,"#ffe7a9cf",1.7);
    box(g,a+7,bottom+9,b-a,400-bottom,"#082b25a1",5);
    deck(g,a,bottom);
    line(g,[[a,bottom],[b,bottom]],"#462d19",3.5);
  },2);
  return {edge,draw(ctx,time=0){
    ctx.drawImage(landscape,0,0,760,400);
    group(ctx,{},()=>{
      polygon(ctx,shore);ctx.clip();
      shoal(ctx,330,283,-.41,time);
      shoal(ctx,197,252,2.87,time+3);
      for(const [x,y,d] of [[288,175,2.6],[413,226,.7],[545,257,4.7]])
        rings(ctx,x,y,72,(time+d)%8.2,{aspect:.98,color:"#ffffd884",duration:5.7});
      for(let i=0;i<72;i++){
        const x=i*149%760+4*Math.sin(time+i),y=i*113%400;
        const w=Math.sin(.91*i+1.31*time)**8;
        line(ctx,[[x-6*w,y],[x+6*w,y]],"#fff4bcbb",1.9*w+.04);
      }
    });
  }};
}
