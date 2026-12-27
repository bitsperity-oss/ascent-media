import { instrument } from "../../shared/math/stage/instrument.js";
import { powerCup,midPower } from "../../shared/math/models/power-cup.js";
import { turningBench } from "../../shared/math/scenes/turning-bench.js";
import { clamp } from "../../shared/math/core/numbers.js";
import { decimal } from "../../shared/math/view/plot.js";

const bench=turningBench(),cup=s=>powerCup(4,s.r/10,s.p/20);
function describe(s){
  const body=cup(s),slice=body.section(s.i/10);
  return "Öffnungsradius "+decimal(body.r)+" cm · Exponent "+decimal(body.p)+" · Schnitt bei "+
    decimal(slice.x)+" cm · Radius ≈ "+decimal(slice.r,3)+" cm · Fläche ≈ "+decimal(slice.area,3)+
    " cm² · Die ganze Schale fasst etwa "+decimal(body.V,2)+" ml.";
}
const step=(s,k)=>s.i=clamp(s.i+k,0,40);
const set=(s,p)=>s.p=clamp(p,5,30);
const rim=(s,r)=>s.r=clamp(r,12,23);
instrument({width:760,height:400,
  lead:"Zieh an den goldenen Punkten, um die Öffnung und die Wölbung zu ändern. Schiebe den türkisen Punkt auf und ab. Rechts siehst du die ganze Lichtscheibe von oben. Was verändert sich stärker, der Radius oder die Fläche?",
  initial:()=>({p:10,r:20,i:25,open:true,turn:0}),
  commands:[
    {label:"Ansicht",value:s=>s.open?"Schnitt":"Ganze Schale",act:s=>s.open=!s.open},
    {label:"Profil",value:s=>s.p===5?"Weit":s.p===10?"Wurzel":s.p===20?"Kegel":"Eigene Wölbung",
      act:s=>{s.p=s.p===5?10:s.p===10?20:5;s.open=true;}},
    {label:"Schnitthöhe",value:s=>decimal(s.i/10)+" cm",act:s=>s.i=s.i===40?0:Math.min(40,s.i+5)},
    {label:"Öffnungsradius",value:s=>decimal(s.r/10)+" cm",act:s=>{s.r=s.r===23?12:s.r+1;s.open=true;}}
  ],
  advance(s,dt){s.turn=(s.turn+dt*1.7)%(2*Math.PI);},
  stepName:"Drehen",step:Math.PI/12/1.7,
  keyHelp:"Im Bild mit ↑ ↓ die Höhe und mit ← → die Wölbung ändern. Mit − und + die Öffnung einstellen. Die innere Höhe läuft auf der x-Achse von 0 bis 4 cm. Bei x = 0 schrumpft die Scheibe zu einem Punkt.",
  keys(s,k){
    if(k==="ArrowUp")step(s,1);
    else if(k==="ArrowDown")step(s,-1);
    else if(k==="Home")s.i=0;
    else if(k==="End")s.i=40;
    else if(["ArrowLeft","ArrowRight"].includes(k)){set(s,s.p+(k==="ArrowLeft"?1:-1));s.open=true;}
    else if(["+","-"].includes(k)){rim(s,s.r+(k==="+"?1:-1));s.open=true;}
    else return false;
    return true;
  },
  touch(s,[x,y],start){
    if(start){
      if(x>420)return false;
      const body=cup(s),markers=[["slice",bench.probe(s.i/10)]];
      if(s.open)markers.push(["rim",bench.edge(body,4)],["mid",bench.edge(body,2)]);
      const d=([,[u,v]])=>Math.hypot(u-x,v-y);
      const nearest=markers.sort((a,b)=>d(a)-d(b))[0];
      if(d(nearest)>54&&x>85)return false;
      s.target=nearest[0];
    }
    if(s.target==="slice")s.i=clamp(Math.round(10*bench.axial(y)),0,40);
    else if(s.target==="rim")rim(s,Math.round(10*bench.radius(x)));
    else{
      const R=s.r/10;
      set(s,Math.round(20*midPower(R,clamp(bench.radius(x),R*.25,R*.94))));
    }
    return true;
  },
  describe,draw({ctx,model:s}){
    bench.draw(ctx,cup(s),{turn:s.turn,z:s.i/10,open:s.open,edit:true});
  }});
