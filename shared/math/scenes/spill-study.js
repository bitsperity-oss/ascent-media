import {box,dot,group,label,line} from "../view/draw.js";
import {gradient,ellipse} from "../view/surface.js";
import {oakTank,supplyPipe} from "../material/oak-tank.js";
import {rings} from "../material/ripple.js";
import {bench} from "../material/bench.js";
import {observeRain} from "../models/rain-balance.js";
import {gcd} from "../core/numbers.js";

const dark="#112f34",cream="#fff7d9",mint="#a9f6e5",gold="#ffcb64",deep="#0c2531";
const n=x=>String(x).replace(".",",").replace("-","−");
const fmt=q=>n(q.number());
const l=q=>fmt(q)+" l";
const floor=q=>fmt(q)+" m²";
const mm=q=>fmt(q)+" mm";
const word=(g,s,x,y,color=cream,max=260,size=35)=>label(g,s,x,y,{max,size,color,weight:570});
function note(ctx,s,x,y,width=318,color=cream){
  box(ctx,x-width/2,y-26,width,53,deep,13,"#efcc8d");
  word(ctx,s,x,y,color,width-20,36);
}
function ledger(ctx,heading,rows){
  box(ctx,413,20,325,366,"#0a1f2c8a",20);
  box(ctx,406,14,326,364,gradient(ctx.createLinearGradient(380,9,688,395),deep,"#16423f",dark),19,"#e3bf7d");
  word(ctx,heading,569,54,gold,285,37);
  for(const [i,[k,value,accent]] of rows.entries()){
    const y=rows.length===4?124+65*i:130+93*i;
    line(ctx,[[427,y-35],[712,y-35]],"#99c9b576",1.4);
    label(ctx,k,427,y,{color:accent?mint:cream,size:33,weight:540,align:"left",max:149});
    label(ctx,String(value),712,y,{color:accent?mint:cream,size:36,align:"right",max:129,weight:610});
  }
}

// A covered measuring pail, calibrated to 5 litres. Water enters
// through the pipe at the tank rim. Its surface follows the sight glass.
function glass(ctx,x,y,value,t,stream=false,mark=null){
  const half=44,h=109,depth=value*h/5;
  group(ctx,{x,y},()=>{
    ellipse(ctx,0,2,half+8,11);ctx.fillStyle="#14241e6b";ctx.fill();
    box(ctx,-half-3,-h-3,2*half+6,h+7,gradient(ctx.createLinearGradient(-half,0,half,0),
      "#569c9e","#bbd6afa3","#6ab0b9a3","#346d7b"),8,"#fff4d9");
    if(depth>0){
      box(ctx,-half,-depth,2*half,depth,gradient(ctx.createLinearGradient(0,-depth,0,1),"#91f6dd","#157f9d","#164776"),2);
      line(ctx,[[-half,-depth],[half,-depth]],"#fbffe3",3.3);
    }
    for(let i=1;i<=5;i++)line(ctx,[[half-21,-i*h/5],[half-2,-i*h/5]],deep,2.4);
    line(ctx,[[-half+9,-h+5],[-half+9,-9]],"#eafff182",5);
    if(mark!==null){
      const inGlass=-h*mark/5;
      line(ctx,[[-half,inGlass],[half,inGlass]],dark,5.6);
      line(ctx,[[-half,inGlass],[half,inGlass]],gold,3.8,[7,6]);
    }
    if(stream){
      line(ctx,[[0,-h],[0,-depth]],"#77e7ea",9);
      line(ctx,[[-2,-h],[-2,-depth]],cream,2.8);
      rings(ctx,0,-depth,29,t%2.1,{duration:1.04});
    }
    box(ctx,-half-7,-h-8,2*half+14,11,"#163d3a",4,"#ffe9b0");
  });
}
function column(ctx,barrel,r,x,inlet,part,t,{pail=true,mark=null,still=false}={}){
  const y=299,w=74,h=163;
  const {level,runoff}=observeRain(r,inlet,part);
  const wet=part>0&&part<1&&!still;
  const flowing=wet&&runoff>1e-8;
  const pipeX=x-w*.23;
  supplyPipe(ctx,[[x-88,y-h-57],[pipeX,y-h-57],[pipeX,y-h-42]]);
  if(pail){
    supplyPipe(ctx,[[x+w-7,y-h],[x+156,y-h],[x+156,y-116]]);
    if(flowing)line(ctx,[[x+w-7,y-h],[x+156,y-h],[x+156,y-116]],"#96edea",5);
    glass(ctx,x+156,y,runoff,t,flowing,mark);
  }
  barrel(ctx,{x,y,time:t,stream:wet?1:0,band:1,fill:level/r.limit.number()});
  const old=y-r.before.div(r.limit).number()*h;
  line(ctx,[[x-w+5,old],[x+7,old]],dark,6);
  line(ctx,[[x-w+5,old],[x+7,old]],gold,3.7,[7,5]);
  dot(ctx,x-w+5,old,5.1,gold,dark,2);
}
function compare(ctx,barrel,r,m,show){
  const {rise,limit,gross,rest}=r;
  if(!show){
    column(ctx,barrel,r,191,rise,1,0,{pail:false});
    note(ctx,"Nur ein Foto",191,44,297);
    note(ctx,"Überlauf unbekannt",191,352,350,gold);
    ledger(ctx,"Die volle Tonne",[
      ["Regen",mm(r.depth)],["Fläche",floor(r.area)],["Vorher",l(r.before)],["Jetzt",l(limit)]
    ]);
    return;
  }
  const part=m.range(.45,6.14);
  for(const [i,inlet] of [rise,gross].entries()){
    const x=i?502:126;
    const time=Math.min(1,part*gross.div(inlet).number());
    const full=time===1;
    const out=full?l(i?rest:rest.mul(0)):"…";
    column(ctx,barrel,r,x,inlet,time,m.t);
    note(ctx,(i?"B":"A")+" · Zulauf "+l(inlet),x+65,43,331,i?gold:cream);
    note(ctx,full?l(limit):"…",x,349,151,full?mint:cream);
    note(ctx,out,x+156,349,135,full?gold:cream);
  }
}
function oneTank(ctx,barrel,step,m,show){
  const {idea,record:r,earlier}=step;
  const {gross,seen,measured,rest,before,after,rise}=r;
  const later=idea==="later",trial=idea==="stock";
  const x=trial?194:119;
  const first=later?rise.add(earlier).div(seen).number():1;
  const point=show?m.range(.42,4.31)*first+(1-first)*m.range(5.31,7.56):1;
  const atFirst=later&&m.t>=4.31&&m.t<=5.31;
  const mark=later&&((show&&m.t>4.31)||!show)?earlier.number():null;
  column(ctx,barrel,r,x,seen,point,m.t,{pail:!trial,mark,still:atFirst});
  const done=show&&m.t>=(later?7.56:4.31);
  const heading=later?(atFirst?"Erstes Foto":done||!show?"Eine Stunde später":"Beim Füllen"):trial?"Größere Tonne":"Mit Überlauf";
  note(ctx,heading,196,43,347);
  if(trial)note(ctx,show&&!done?"Beim Füllen":"Inhalt "+l(after),x,348,282);
  else{
    note(ctx,show&&m.t<4.31?"…":l(after),x,348,148);
    note(ctx,atFirst?l(earlier):done||!show?l(measured):"…",x+156,348,143,gold);
  }
  if(show&&m.t>=2){
    ledger(ctx,later?"Regen − Zulauf":"Nach dem Regen",[
      ["Regen",l(gross)],["Anstieg",m.t>4.26?l(rise):"…"],
      ["Zulauf",done?l(seen):"…",true],
      [later?"Differenz":trial?"Anteil":"Fehlt",done?(trial?String(rest.div(gross)):l(rest)):"?",true]
    ]);
  }else{
    ledger(ctx,"Messwerte",[
      ["Vorrat",l(before)],["Fassgröße",l(r.limit)],
      ["Regen",mm(r.depth)],["Fläche",floor(r.area)]
    ]);
  }
}

// Equal-width strips in plan view. Repartition all three into cells of
// the same area, using a common denominator of the two measurements.
function compareAreas(ctx,{reference,ml,record:r},m,show){
  const count=Number(reference.d*r.area.d/gcd(reference.d,r.area.d));
  const unit=Math.min(265,300/r.area.number());
  const marks=show?m.range(.75,2.38):0;
  const paint=(y,A,v)=>{
    const x=61,w=unit*A,h=61;
    box(ctx,x-4,y-4,w+8,h+8,"#3d231c86",5);
    box(ctx,x,y,w,h,gradient(ctx.createLinearGradient(x,y,x+w,y+h),"#84e5cd","#288b9f","#165677"),2,"#f1deb2");
    group(ctx,{},()=>{
      ctx.beginPath();ctx.rect(x,y,w,h);ctx.clip();
      for(let j=0;j<A*count;j++){
        const d=unit/count,c=x+d*j;
        if(j>0&&marks)line(ctx,[[c,y],[c,y+marks*h]],cream,2.2);
        if(show&&m.t>.8)rings(ctx,c+d*.5,y+h/2,Math.min(25,d*.66),(m.t+.3*j)%2.3,{duration:1.04,aspect:.95});
      }
    });
    for(const a of [x-7,x+w+7]){
      line(ctx,[[a,y+2],[a,y+h-2]],cream,3.8);
      dot(ctx,a,y+2,3.8,gold,deep,1.8);
      dot(ctx,a,y+h-2,3.8,gold,deep,1.8);
    }
    word(ctx,v,205,y+88,cream,315,33);
  };
  box(ctx,24,17,362,363,"#092934e8",17,"#d4b989");
  paint(32,reference.number(),floor(reference)+" · "+fmt(ml)+" ml");
  if(show&&m.t>2.42)paint(147,1,"1 m² · "+(m.t>=3.67?l(r.depth):"?"));
  else word(ctx,"Gleiche Breite",205,195,mint,320,34);
  paint(260,r.area.number(),floor(r.area)+" · "+(show&&m.t>=5.78?l(r.gross):"?"));
  ledger(ctx,"Von oben",[
    ["Kasten",floor(reference)],["Regen",show&&m.t>3.64?mm(r.depth):"?",true],
    ["Fläche",floor(r.area)],["Menge",show&&m.t>5.78?l(r.gross):"?",true]
  ]);
}
export function spillStudy(i){
  const stage=bench(["lake","autumn","night"][i],447+49*i,{foreground:false});
  const barrel=oakTank(74,163,364+i);
  return step=>{
    const {idea,record:r}=step;
    const desc={
      full:"Auf dem Foto sieht man nur die volle Tonne. Der Überlauf ist nicht erfasst.",
      sample:"Zwei waagerechte, gleich breite Rechtecke von oben. Ihre Längen stehen im Verhältnis ihrer Flächen.",
      later:"Der Strich am Eimer zeigt den früheren Stand. Beide Fotos betreffen denselben Regenschauer.",
      stock:"Der helle Strich am Schauglas markiert den Anfang. Die Tonne ist am Ende noch nicht voll.",
      pail:"Unter dem seitlichen Überlauf steht ein Eimer. Sein Wasser ist bereits durch die Rinne geflossen."
    };
    return {duration:idea==="later"?9.12:idea==="full"?8.5:7.45,
      alt:desc[idea],explain:step.solution+" "+step.bridge,
      paint({ctx,m,model:{show}}){
        stage(ctx,()=>{
          box(ctx,0,0,760,400,"#09253057");
          if(idea==="sample")return compareAreas(ctx,step,m,show);
          if(idea==="full")return compare(ctx,barrel,r,m,show);
          oneTank(ctx,barrel,step,m,show);
        });
      }};
  };
}
