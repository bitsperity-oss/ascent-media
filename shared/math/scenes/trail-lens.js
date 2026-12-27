import { landscape,pine } from "../material/valley.js";
import { pebble } from "../material/stone.js";
import { gradient,layer } from "../view/surface.js";
import { group,box,line,label,polygon,dot } from "../view/draw.js";
import { fieldGlass } from "../view/field-glass.js";
import { closeUp } from "../models/close-up.js";
import { random,clamp } from "../core/numbers.js";
import { decimal } from "../view/plot.js";

const overview=closeUp([50,0],3.38,[-405,20,1200,400]);
const scale=overview.sx;
export const pathX=x=>clamp(overview.model(x,0)[0],0,100);
export const place=(height,x)=>overview.point(x,height(x));

// Stone positions belong to the path, down to grains in its surface.
// Visit only cells that project into the current window. Each finer
// level fades in as it resolves instead of changing its random seed.
function grit(ctx,g,h){
  for(let i=0;i<5;i++){
    const size=2.6/4**i,unit=g.sx*size;
    if(unit<1.6||unit>420)continue;
    const opacity=clamp((unit-1.6)/3.3)*clamp((430-unit)/190);
    const start=Math.floor(g.x0/size)-2,end=Math.ceil(g.x1/size)+2;
    group(ctx,{opacity},()=>{
      for(let j=start;j<=end;j++){
        const rand=random(81313*i+870139*j+1519);
        for(let k=0;k<4;k++){
          const x=(j+rand())*size,r=size*(.1+.34*rand());
          const y=h(x)-r*(2.1+rand()*2.2)-k*k*.55*size;
          const [a,b]=g.point(x,y);
          if(b<g.y(g.y1)-r*g.sy*1.3||b>g.y(g.y0)+r*g.sy*1.3)continue;
          pebble(ctx,Math.floor(12*rand()),a,b,r*g.sy);
        }
      }
    });
  }
}
function earth(ctx,g,h){
  const l=g.x(g.x0),r=g.x(g.x1),bottom=g.y(g.y0);
  const pts=Array.from({length:451},(_,i)=>{
    const x=g.x0+(g.x1-g.x0)*i/450;return g.point(x,h(x));
  });
  group(ctx,{},()=>{
    polygon(ctx,[[l,bottom],...pts,[r,bottom]],gradient(ctx.createLinearGradient(l,g.y(g.y1),l,bottom),
      "#f5c376","#b87742","#522e25"));ctx.clip();
    grit(ctx,g,h);
    line(ctx,pts,"#4f432495",17);
  });
  line(ctx,pts,"#382b1b",8);line(ctx,pts,"#ffdf84",3.9);
}
export function trailLens(h){
  const sky=landscape(),r=random(417);
  const base=layer(760,400,ctx=>{
    sky(ctx,760,392,"autumn",312);
    box(ctx,0,0,760,400,"#162d2e33");
    for(let i=0;i<64;i++){
      const x=r()*123-6;
      pine(ctx,...place(h,x),10+61*r()**2,i%2?"#233e31":"#455230",32+i);
    }
    earth(ctx,overview,h);
    box(ctx,0,0,760,400,gradient(ctx.createLinearGradient(0,0,0,400),
      "#421e0900","#381a0d00","#39201300","#2c1b13bb"));
  },2);
  return (ctx,x,z)=>{
    const at=place(h,x);
    ctx.drawImage(base,0,0,760,400);
    line(ctx,[[at[0],at[1]],[496,130]],"#fff1c8b0",1.7,[5,6]);
    dot(ctx,...at,14,"#152620","#ffe9ba",3.8);
    dot(ctx,...at,5,"#f99e58");
    const focus=[x,h(x)];
    fieldGlass(ctx,focus,scale*z,g=>{
      const haze=gradient(ctx.createLinearGradient(0,0,0,308),"#7eafad","#fcdeb1","#fff3c9");
      box(ctx,390,15,364,379,haze);
      earth(ctx,g,h);
    });
    box(ctx,26,320,333,57,"#22160fdc",14);
    label(ctx,"x = "+decimal(x,1)+" m    ·    "+decimal(z,1)+"×",191,349,
      {color:"#fff3d4",size:28,max:305});
  };
}
