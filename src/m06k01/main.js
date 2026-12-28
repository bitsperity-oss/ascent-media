import { bench } from "../../shared/math/stage/bench.js";
import { daisySurvey } from "../../shared/math/scenes/daisy-survey.js";
import { group } from "../../shared/math/view/draw.js";

const {field,fieldView,where}=daisySurvey();
const all=field.count();
const rowName=i=>"ABC"[i-1];
const selectField=({row,col})=>field.plots[(row-1)*6+col-1];
const flowers=n=>n+(n===1?" Blütenkopf":" Blütenköpfe");
const record=s=>s.sample.map((p,i)=>p.name+" mit "+s.values[i]).join(", ")+".";
bench({aria:"Art der Zählung",width:760,height:400,touch:"none",
  views:["Ein Feld","Jedes dritte","Alle Felder"],
  travel:(a,b)=>Math.abs(a-b)>1?0:520,
  parameters:[
    {id:"col",label:"Spalte",min:1,max:6,value:1,views:[0]},
    {id:"row",label:"Reihe",min:1,max:3,value:1,views:[0],format:rowName},
    {id:"start",label:"Startfeld",min:1,max:3,value:1,views:[1],format:n=>"A"+n}
  ],
  paint({ctx,m,model}){
    const mode=Math.round(m.t),v=1-2*Math.abs(m.t-mode);
    const selected=mode===0?[selectField(model)]:mode===1?field.every(3,model.start-1).sample:[];
    if(v<1)fieldView(ctx,{grid:0});
    group(ctx,{opacity:v},()=>fieldView(ctx,{selected,dim:mode===0?.37:.64,
      show:mode===0?[]:mode===1?selected:all.sample}));
  },
  select({x,y,mode,set}){
    if(mode===2||!where(x,y))return;
    return (u,v)=>{
      const plot=where(u,v);
      if(!plot)return;
      if(mode===0){set("col",plot.x+1);set("row",plot.y+1);}
      else set("start",plot.x%3+1);
    };
  },
  effect(sound,from,to,seconds){
    sound.cue(to===2?"compare":"wing",{pan:-.5,to:.3,level:.61});
    if(seconds>.38)sound.cue("stone",{delay:.34,level:.48,pan:.24});
  },
  read(model,mode){
    const spot=selectField(model),n=spot.heads.length;
    const one=spot.name+" · "+flowers(n);
    const sample=field.every(3,model.start-1);
    const description="18 gleich große Felder. Reihen A bis C von oben nach unten, Spalten 1 bis 6 von links nach rechts. ";
    if(mode===0){
      const start="Der Rahmen umfasst 1 m². ";
      let text="Zieh ihn auf eine besonders dichte Stelle. Findest du auch eine ganz leere?";
      if(!n)text="Hier steht kein einziger Blütenkopf. Darfst du daraus schließen, dass die ganze Wiese leer ist?";
      if(n===9)text="Das ist die dichteste Stelle. Was würdest du zu viel versprechen, wenn du überall neun annimmst? Schau bei „Jedes dritte“ nach.";
      if(spot.name==="B3"||spot.name==="B4")text="Die Mitte des Blütenkopfs auf der gemeinsamen Linie zählt nur rechts, also zu B4. Wechsle zwischen B3 und B4.";
      return {title:one,description:description+one+" pro Quadratmeter. "+record(all),text:start+text};
    }
    if(mode===1)return {
      title:sample.total+" auf 6 m² · "+sample.mean+" je m²",
      description:description+"Jedes dritte Feld. "+record(sample),
      text:"Ab A"+model.start+" nehmen wir in jeder Reihe jedes dritte Feld. Verteile die "+sample.total+" Blütenköpfe gleichmäßig auf die sechs Rahmen. Wechsle dann den Start. Was ändert sich?"};
    const diff=n-all.mean;
    return {title:all.total+" auf 18 m² · "+all.mean+" je m²",
      description:description+record(all),
      text:"Gleich verteilt wären es drei Blütenköpfe pro Quadratmeter. Dein Feld "+spot.name+
        (diff?" liegt um "+Math.abs(diff)+(diff>0?" darüber.":" darunter."):" trifft genau diese Zahl.")+
        " Bei Start A"+model.start+" kommst du auf "+sample.mean+" je m². Auch eine feste Regel kann danebenliegen."};
  }
});
