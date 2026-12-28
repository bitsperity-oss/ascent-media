import {measuringTank} from "../../shared/math/scenes/measuring-tank.js";
import {polished} from "../../shared/math/material/river-stone.js";
import {waterBench} from "../../shared/math/scenes/water-bench.js";
import {group,box,line,dot,label} from "../../shared/math/view/draw.js";
import {gradient} from "../../shared/math/view/surface.js";
import {immersion} from "../../shared/math/models/submerged.js";
import {mix} from "../../shared/math/core/numbers.js";
import {tank,stone,smaller,notch,start,inspect,jar,both,cork as plug} from "./readings.js";

const {stage,word,ink,mint,gold,cream}=waterBench("autumn",823);
const paint=polished(stone),other=polished(smaller,872);
function card(ctx,v,y,{x=533,w=370,size=34,color=cream}={}){
  box(ctx,x-w/2,y-35,w,70,ink,12,gold);
  word(ctx,v,x,y,color,size,w-19);
}
function marker(ctx,q){
  line(ctx,[[q.r,q.surface],[q.r+30,q.surface]],mint,3.8);
  dot(ctx,q.r,q.surface,5,mint);
}
export function depth({ctx,model,m}){
  stage(ctx);
  const show=model.show;
  const j=show?m.t<2?8:m.t<4?9:13:model.positions?.hoist??0;
  const b=show?notch(8)-.5*m.range(1.47,2)-2*m.range(3.35,4):notch(j);
  const q=measuringTank(ctx,tank,180,{solid:stone,bottom:b,paint,guide:true,still:true});
  marker(ctx,q);
  word(ctx,"Stufe "+j,530,61,gold,36);
  const cap=show&&q.covered?"225 ml":q.covered?"Ganz bedeckt":q.displaced>0?"Oben noch trocken":"Über dem Wasser";
  card(ctx,cap,302,{color:mint});
  // Enlarged section at the top. The distance is signed and measured
  // from the same water level as on the main scale.
  const a=stone.section(stone.height).offset;
  const tip=q.y-26*(q.bottom+stone.height);
  const zoom=Math.min(3,45/Math.max(.1,Math.abs(tip-q.surface)));
  const u=(tip-q.surface)*zoom,unit=26*zoom;
  const y=188;
  box(ctx,359,102,342,153,ink,12,gold);
  group(ctx,{},()=>{
    ctx.beginPath();ctx.rect(365,106,330,143);ctx.clip();
    box(ctx,365,y,330,80,"#1d827f");
    const x=532-unit*a;
    paint(ctx,x,y+u+unit*stone.height,unit);
    box(ctx,365,y,330,80,"#86dddc57");
    line(ctx,[[365,y],[695,y]],mint,3.4);
    dot(ctx,532,y+u,6,gold,ink,1.8);
    line(ctx,[[532,y+u],[532,y]],gold,2.4);
  });
  const title=!show||m.t<4?"Steinspitze und Spiegel":"Der Stand bleibt gleich";
  word(ctx,title,533,367,cream,29,395);
}
export function plan({ctx,model,m}){
  stage(ctx);
  const show=model.show;
  const water=show?235:start(model.positions?.water??36);
  const config=show?{solid:stone,bottom:mix(7.98,.6,m.range(.2,3.34)),paint,guide:true}:{};
  const q=measuringTank(ctx,tank,water,{...config,still:true});
  marker(ctx,q);
  word(ctx,"Rand bei 300 ml",533,65,gold,35);
  card(ctx,"Start   "+water+" ml",152);
  if(!show){
    word(ctx,"Stein   45 cm³",533,239,mint,36);
    card(ctx,"20 ml sollen frei bleiben",321,{size:31,w:390});
  }else if(q.covered){
    word(ctx,"Mit Stein   280 ml",533,239,mint,36);
    card(ctx,"300 − 280 = 20 ml",321,{size:34});
    box(ctx,q.l+1,q.top+2,q.r-q.l-2,q.surface-q.top-3,"#ffe48380");
  }
}
function cup(ctx,x,y){
  const w=55;
  box(ctx,x-w,y-112,2*w,117,"#f1fffa21",6,cream);
  box(ctx,x-w+3,y-65,2*w-6,64,gradient(ctx.createLinearGradient(0,y-65,0,y),mint,"#20777c"));
  line(ctx,[[x-w,y-65],[x+w,y-65]],mint,3.7);
  for(let n=0;n<=5;n++)line(ctx,[[x-w,y-21.67*n],[x-w+17,y-21.67*n]],cream,2.5);
}
export function spill({ctx,model,m}){
  stage(ctx);
  const q=measuringTank(ctx,tank,280,{solid:smaller,bottom:.6,paint:other,guide:true,still:true});
  marker(ctx,q);
  word(ctx,"Vorher   280 ml",529,56,gold,36);
  word(ctx,"Jetzt am Rand",529,110,mint,34);
  if(model.show){
    group(ctx,{opacity:m.range(.25,1.43)},()=>card(ctx,"300 − 280 = 20 ml",191));
    group(ctx,{opacity:m.range(1.83,3.12)},()=>word(ctx,"Und "+q.spill+" ml im Becher",527,265,mint,33,381));
    group(ctx,{opacity:m.range(3.06,4.14)},()=>word(ctx,"20 + 15 = 35",530,336,gold,43));
  }else{
    cup(ctx,529,268);
    card(ctx,"15 ml aufgefangen",333);
  }
}
function record(ctx,data,m,reveal=false){
  const max=Math.max(1,...data.filter(Number.isFinite));
  for(let i=0;i<3;i++){
    const x=151+i*229,n=data[i];
    word(ctx,["Vorher","Mit Stein","Danach"][i],x,55,cream,34,205);
    const h=Number.isFinite(n)?116*n/max:0;
    box(ctx,x-67,93,134,124,ink+"ce",5,cream);
    if(h){
      box(ctx,x-63,213-h,126,h,gradient(ctx.createLinearGradient(0,213-h,0,213),mint,"#247b83"));
      line(ctx,[[x-63,213-h],[x+63,213-h]],mint,3.8);
    }else word(ctx,"?",x,152,gold,48);
    card(ctx,h?n+" ml":n===null?"fehlt":"offen",266,{x,w:204,size:34,color:i===1?gold:cream});
    if(reveal&&i===2&&Number.isFinite(n)){
      const y=213-116*data[0]/max;
      line(ctx,[[x-65,y],[x+65,y]],gold,3.7,[5,6]);
    }
  }
  if(reveal&&m.t>=.6)group(ctx,{opacity:m.range(.62,2.1)},()=>{
    word(ctx,data[1]+" − "+data[0]+" = "+(data[1]-data[0])+" ml",380,350,gold,38,675);
  });
}
export function uncertain({ctx,model,m}){
  stage(ctx);
  if(!model.show){
    record(ctx,[180,215,170],m);
    word(ctx,"Wann fehlen die 10 ml?",380,350,gold,37);
    return;
  }
  word(ctx,"Beide Male 215 ml",380,51,cream,36);
  for(const [i,n] of [180,170].entries()){
    const y=152+i*150;
    const a=85,b=675,x=a+(b-a)*n/215;
    const t=m.range(.17+i*2.7,.98+i*2.7);
    group(ctx,{opacity:t},()=>{
      word(ctx,i?"10 ml beim Eintauchen verloren":"10 ml erst beim Herausheben verloren",380,y-53,cream,31,695);
      box(ctx,a,y-22,x-a,75,"#77d7cb",3);
      box(ctx,x,y-22,b-x,75,gold,3);
      const put=(text,u,color,size=33)=>label(ctx,text,u,y+15,{color,size,weight:600});
      put(n+" ml Wasser",(a+x)/2,ink);
      put((215-n)+" ml",(x+b)/2,ink,29);
    });
  }
}
export function logs({ctx,model,m}){
  stage(ctx);
  const {data,error}=inspect(model.values.sheet);
  const show=model.show&&!error;
  record(ctx,data,m,show);
  if(!show)word(ctx,"Messwerte auf der Skala",380,350,mint,34,655);
}

function cork(ctx,x,y){
  group(ctx,{x,y},()=>{
    box(ctx,-37,-41,74,82,gradient(ctx.createLinearGradient(-37,0,37,0),"#ab602c","#ffdb83","#c58840"),4,"#60421b");
    for(let i=0;i<26;i++){
      const a=i*41%62-31,b=i*29%72-35;
      line(ctx,[[a,b],[a+i%5,b-1]],i%2?"#79351791":"#6039135a",1.3);
    }
    line(ctx,[[-36,1],[36,1]],"#59351c",3.7);
    line(ctx,[[-36,0],[36,0]],"#fee89c",2.5);
  });
}
// Schematic result cards. The first is a controlled measurement with
// only the stone. The second keeps the same stone and adds the cork.
export function pair({ctx,model,m}){
  stage(ctx);
  const show=model.show;
  const u=show?m.range(.45,2.75):0;
  for(let j=0;j<2;j++){
    const x=193+j*374;
    card(ctx,j?"Stein und Kork":"Nur der Stein",62,{x,w:320});
    const solid=j?both:stone;
    const v=immersion(jar,solid,0,205).reading;
    group(ctx,{opacity:1-u},()=>{
      measuringTank(ctx,jar,205,{solid,bottom:0,x,y:248,unit:16,thread:false,ticks:false,still:true,
        paint(g,u,y,k){
          paint(g,u,y,k);
          if(!j)return;
          const bottom=y-both.start*k;
          const center=bottom-plug.height*k/2;
          const tail=u+k*stone.section(stone.height).offset;
          line(g,[[tail,y-stone.height*k+2],[tail,bottom-1]],gold,2.1);
          group(g,{x:u,y:center,sx:k*plug.width/74,sy:k*plug.height/82},()=>cork(g,0,0));
        }
      });
    });
    if(u>0){
      const w=280;
      const left=x-w/2;
      group(ctx,{opacity:u},()=>{
        box(ctx,left,146,w,85,ink,6,mint);
        box(ctx,left+6,152,230,73,"#278181",3);
        word(ctx,"250 ml",left+122,189,cream,34);
        if(j)box(ctx,left+236,152,230*24/250,73,gold);
        if(j&&u===1){
          line(ctx,[[left+247,188],[left+247,133],[left+221,133]],gold,3.4);
          word(ctx,"24 ml",left+164,125,gold,30);
        }
      });
    }
    word(ctx,v+" ml",x,281,mint,42);
  }
  word(ctx,show?"274 − 250 = 24 ml":"Beide Male ganz unter Wasser",380,357,gold,35,674);
}
