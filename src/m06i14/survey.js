import {coarse,fine} from "./logbook.js";
import {reedBed} from "../../shared/math/material/reed-bed.js";
import {shoreChart,plaque,ink,gold,milk,ice,rose} from "../../shared/math/scenes/shore-chart.js";
import {group,line,polygon,dot,trace} from "../../shared/math/view/draw.js";
import {mix} from "../../shared/math/core/numbers.js";
import {labelFade as show} from "../../shared/math/view/label-fade.js";

const map=shoreChart({length:16});
const {x,y,vertices,axes,stations,stroke,strip,plumb,correction}=map;
const pond=reedBed({pins:vertices(fine),bottom:y(0)});
const survey=[0,4,8,12,16];
const at=(s,plan=coarse)=>plan.at(s).number();
const pondView=(ctx,m,offset=0)=>pond.draw(ctx,m.reduced?0:m.t+offset);
function metre(ctx){plaque(ctx,"m",715,366,{size:29,color:gold,w:38});}
function board(ctx,s,color=milk,w=243){plaque(ctx,s,589,48,{color,w,size:34});}
function scale(ctx,u,v,h,s){
  line(ctx,[[u,h-8],[u,h+8],[u,h],[v,h],[v,h-8],[v,h+8]],ink,8);
  line(ctx,[[u,h-8],[u,h+8],[u,h],[v,h],[v,h-8],[v,h+8]],gold,3.8);
  plaque(ctx,s,(u+v)/2,h,{color:gold,w:98});
}
export function overWater({ctx,m}){
  pondView(ctx,m);
  const a=m.range(7.86,8.52),b=m.range(15.53,16.5);
  show(ctx,1-a,()=>{
    plaque(ctx,"Wie viel Wasserfläche?",524,47,{size:35,w:397});
    show(ctx,m.range(3.47,5.3),()=>plaque(ctx,"? m²",380,249,{w:134,size:43,color:gold}));
  });
  group(ctx,{opacity:a*(1-b)},()=>{
    line(ctx,trace(pond.edge,m.range(8.44,13.42)),milk,4.2);
    line(ctx,[[x(0),y(0)],[x(16*m.range(12.46,15.2)),y(0)]],gold,5.7);
  });
  show(ctx,b,()=>scale(ctx,x(0),x(16),363,"16 m"));
  plumb(ctx,8,6,m.range(17.7,21.5),{sign:false,dash:[7,7]});
}
export function measure({ctx,m}){
  pondView(ctx,m,24);
  const u=m.range(1.37,2.1);
  show(ctx,1-u,()=>scale(ctx,x(0),x(16),363,"16 m"));
  show(ctx,u,()=>metre(ctx));
  for(const [j,s] of survey.entries()){
    show(ctx,m.stagger(j,.77,1.48,.61),()=>stations(ctx,[s]));
  }
  show(ctx,m.range(4.32,5.32)*(1-m.range(8,9)),()=>scale(ctx,x(4),x(8),275,"4 m"));
  for(const [i,s] of [8,4,12].entries()){
    plumb(ctx,s,at(s),m.stagger(i,2.35,8.3,1.99),{color:ice});
  }
  stroke(ctx,coarse,m.range(17.13,21.1));
}
function partition(ctx,m){
  axes(ctx);
  stations(ctx,survey);
  for(const [i,part] of coarse.strips.entries()){
    const end=i===0||i===3;
    strip(ctx,part,end?"#336b6b":"#307b72");
    const start=[1.43,9.64,11.38,4.14][i];
    group(ctx,{opacity:m.range(start,start+1)},()=>{
      strip(ctx,part,end?"#bf802f":"#489f90");
      if(end){
        const s=i===0?0:12;
        line(ctx,[[x(s),y(0)],[x(s),y(4)],[x(s+4),y(4)],[x(s+4),y(0)]],gold,3,[7,7]);
      }
    });
  }
}
export function chart({ctx,m}){
  partition(ctx,m);
  const replaced=m.range(25.43,26.61);
  const entered=m.range(8.2,9.11);
  const mean=m.range(17.8,19.65)*(1-replaced);
  for(const s of [4,8,12]){
    plumb(ctx,s,at(s),1,{color:ice,sign:false});
    plaque(ctx,at(s)+" m",x(s)+(s-8)*9,y(at(s))-35,{color:ice,w:80});
  }
  for(const [i,s] of [2.78,13.22].entries()){
    show(ctx,m.stagger(i,2.56,2,1.42),()=>plaque(ctx,"8",x(s),y(1.02),{w:41,color:gold,size:32,h:39}));
  }
  show(ctx,1-entered,()=>scale(ctx,x(0),x(4),y(6.36),"4 m"));
  show(ctx,entered*(1-replaced),()=>scale(ctx,x(4),x(8),y(.91),"4 m"));
  group(ctx,{opacity:mean},()=>{
    line(ctx,[[x(4),y(5)],[x(12),y(5)]],gold,3.2,[8,7]);
    for(const s of [6,10])plaque(ctx,"5 m",x(s),y(5),{color:gold,w:80});
  });
  for(const [i,s] of [6,10].entries()){
    show(ctx,m.stagger(i,1,20.53,1.25),()=>plaque(ctx,"20",x(s),y(2.61),{w:69,color:ice,size:36}));
  }
  show(ctx,1-replaced,()=>board(ctx,"Flächen in m²",milk,263));
  show(ctx,replaced,()=>board(ctx,"56 m²",gold,188));
}
function firstMap(ctx,m,offset){
  pondView(ctx,m,offset);
  stroke(ctx,coarse,1,{dash:[10,8]});
  stations(ctx,survey);
  metre(ctx);
  for(const s of [4,8,12])plumb(ctx,s,at(s),1,{sign:false,color:milk});
}
function difference(ctx,s,measured,t,color){
  const guess=at(s);
  plumb(ctx,s,guess,1,{sign:false,dash:[6,6]});
  correction(ctx,coarse,s,measured,t,{color});
}
export function middle({ctx,m}){
  firstMap(ctx,m,84);
  const a=m.range(7.49,10.76),b=m.range(16.45,19.37),c=m.range(3.01,3.95);
  for(const s of [4,8])plaque(ctx,at(s)+" m",x(s)+(s===4?-35:37),y(at(s))-35,{w:82});
  show(ctx,c,()=>stations(ctx,[6],{color:ice}));
  show(ctx,c*(1-a),()=>plaque(ctx,"?",x(6),y(2.12),{size:44,w:61,color:ice}));
  plumb(ctx,6,at(6),a,{color:ice,sign:false,dash:[7,7]});
  show(ctx,a,()=>plaque(ctx,"5 m",x(6),y(3.05),{w:82,color:ice}));
  correction(ctx,coarse,6,at(6,fine),b);
  show(ctx,b,()=>plaque(ctx,"7 m",x(6),y(7)-33,{w:85,color:gold}));
  show(ctx,a*(1-b),()=>board(ctx,"Karte",ice,153));
  show(ctx,b,()=>board(ctx,"7 − 5 = 2",gold,202));
}
export function cut({ctx,m}){
  // The missing triangle has a sloping lower edge. Use its vertical
  // seam as a base for both halves. Moving each apex vertically is
  // area preserving. A right-angle mark survives after the move.
  const unit=75,top=[380,55],base=[380,205];
  const a=m.range(7.18,9.23),b=m.range(10.73,12.37),c=m.range(19.65,21.01);
  const shear=m.range(23.37,26.58),d=m.range(28.89,30.23),e=m.range(32.12,33.73);
  const left=[380-2*unit,mix(280,130,shear)],right=[380+2*unit,130];
  for(let j=0;j<=8;j++)line(ctx,[[80+j*unit,25],[80+j*unit,325]],"#a0d4c12e",1);
  for(let j=0;j<=4;j++)line(ctx,[[80,55+j*unit],[680,55+j*unit]],"#a0d4c12e",1);
  polygon(ctx,[left,top,base],gold,milk,3.3);
  polygon(ctx,[right,top,base],"#db8c35",milk,3.3);
  group(ctx,{opacity:1-b},()=>{
    polygon(ctx,[left,top,right],gold,milk,3.3);
    line(ctx,[left,right],ink,3.3,[7,6]);
  });
  group(ctx,{opacity:b},()=>{
    line(ctx,[[380,25],[380,325]],ice,3,[7,7]);
  });
  group(ctx,{opacity:a},()=>{
    line(ctx,[top,base],ink,8);line(ctx,[top,base],ice,4);
    for(const p of [top,base])dot(ctx,...p,5.8,ice,ink,2.3);
  });
  for(const [k,[u,v]] of [left,right].entries()){
    const dir=k===0?-1:1;
    dot(ctx,u,v,6.6,milk,ink,2.4);
    group(ctx,{opacity:c},()=>{
      line(ctx,[[380,v],[u,v]],ink,6.5);
      line(ctx,[[380,v],[u,v]],milk,3.4);
      const dx=380+dir*16;
      line(ctx,[[dx,v],[dx,v-15],[380,v-15]],ink,5.5);
      line(ctx,[[dx,v],[dx,v-15],[380,v-15]],milk,2.3);
    });
    show(ctx,c*(1-d),()=>{
      line(ctx,[[u,v],[u+dir*35,v]],milk,2.8);
      plaque(ctx,"2 m",u+dir*94,v,{size:33,w:111});
    });
    show(ctx,d,()=>{
      const mid=380+dir*48;
      line(ctx,[[mid,160],[mid,259]],milk,3.8);
      dot(ctx,mid,160,6,milk,ink,2.2);
      plaque(ctx,"2 m²",380+dir*73,281,{size:33,w:115,color:gold});
    });
  }
  show(ctx,1-a,()=>plaque(ctx,"Schräg zur alten Linie",380,357,{w:435,size:36,color:gold}));
  show(ctx,a*(1-e),()=>plaque(ctx,"Grundseite   2 m",380,357,{w:344,size:36,color:ice}));
  show(ctx,e,()=>plaque(ctx,"56 m² + 4 m² = 60 m²",380,357,{w:495,size:39,color:gold}));
}
export function mirror({ctx,m}){
  firstMap(ctx,m,146);
  stations(ctx,[6]);
  difference(ctx,6,at(6,fine),1,gold);
  const a=m.range(.1,2.89),b=m.range(3.67,6.13),c=m.range(9.38,11.22),d=m.range(13,14.92);
  plumb(ctx,10,5,a,{sign:false,dash:[7,7]});
  show(ctx,a,()=>stations(ctx,[10]));
  show(ctx,a*(1-b),()=>plaque(ctx,"5 m",x(10),y(5)-34,{w:83}));
  correction(ctx,coarse,10,at(10,fine),b,{color:rose});
  show(ctx,b*(1-c),()=>plaque(ctx,"3 m",x(10),y(2),{w:83,color:rose}));
  show(ctx,c,()=>{
    plaque(ctx,"−4 m²",x(10),y(5)-52,{w:113,color:rose});
    plaque(ctx,"+4 m²",x(6),y(7)-32,{w:113,color:gold});
  });
  show(ctx,1-d,()=>board(ctx,"60 m²",milk,158));
  show(ctx,d,()=>board(ctx,"56 m²",ice,158));
  for(const [i,s] of [2,14].entries()){
    const t=m.stagger(i,2.58,18.05,1.7);
    plumb(ctx,s,at(s),t,{color:ice});
    show(ctx,t,()=>stations(ctx,[s],{color:ice}));
  }
}
export function returnToWater({ctx,m}){
  pondView(ctx,m,173);
  const a=m.range(1.36,3.73),b=m.range(8.7,10.4),c=m.range(11.9,15.33);
  group(ctx,{opacity:1-b},()=>{
    stroke(ctx,coarse,1,{dash:[10,8]});
    correction(ctx,coarse,6,at(6,fine),a);
    correction(ctx,coarse,10,at(10,fine),a,{color:rose});
    show(ctx,1-a,()=>board(ctx,"56 m²",milk,164));
    show(ctx,a,()=>board(ctx,"56 m²",gold,164));
  });
  group(ctx,{opacity:b},()=>{
    stroke(ctx,fine,1,{color:ice});
    show(ctx,1-c,()=>board(ctx,"56 m²",ice,164));
    const u=x(13.25),v=y(2.75);
    // A detail of the very same curve, with the old model still over it.
    group(ctx,{opacity:c},()=>{
      line(ctx,[[u,v],[u+24,v-48]],gold,3);
      dot(ctx,u,v,12,null,gold,3);
      const center=[636,105],r=93;
      group(ctx,{},()=>{
        dot(ctx,...center,r,ink);ctx.clip();
        group(ctx,{x:center[0]-u*3.7,y:center[1]-v*3.7,sx:3.7},()=>{
          pondView(ctx,m,173);
          stroke(ctx,fine,1,{color:ice,size:1.75,pins:false});
        });
      });
      dot(ctx,...center,r,null,gold,5.1);
    });
    show(ctx,c,()=>plaque(ctx,"etwa 56 m²",134,71,{size:34,w:217,color:gold}));
  });
}
