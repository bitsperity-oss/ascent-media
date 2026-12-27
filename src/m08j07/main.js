import "./plan.css";
import { exercise } from "../../shared/math/tasks/exercise.js";
import { number,choice } from "../../shared/math/tasks/answer.js";
import { commitment } from "../../shared/math/tasks/commitment.js";
import { el } from "../../shared/math/stage/dom.js";
import { picture } from "../../shared/math/view/picture.js";
import { sample,strata } from "../../shared/math/models/sample.js";
import { counts,other,places,observation } from "../../shared/math/scenes/sampling.js";
import { meadow } from "../../shared/math/view/meadow.js";
import { label } from "../../shared/math/view/draw.js";
import { polynomial } from "../../shared/math/core/expression.js";
import { Fraction } from "../../shared/math/core/numbers.js";
const fields=[counts,other].map((xs,i)=>meadow(xs,8,{cell:43,seed:170+i,edge:true}));
const parts={
  area:["Fläche",{"":"Bitte wählen",larger:"A mit 1 m², B mit 2 m²",same:"Beide jeweils mit 1 m²"}],
  count:["Umfang je Wiese",{8:"8 Felder",4:"4 Felder",12:"12 Felder"}],
  site:["Orte",{"":"Bitte wählen",path:"Nur am Weg zählen",all:"Je Wiese aus 32 Feldern losen",rows:"Je Reihe gleich viele auslosen"}],
  rule:["Zählregel",{"":"Bitte wählen",same:"Zeitgleich nur offene Blüten",bud:"In B auch Knospen zählen"}]
};
function show(container,plan){
  const canvas=el("canvas",{role:"img","aria-label":plan?"Die gezählten Blüten pro Feld stehen direkt unter dem Bild.":"Zwei Modellwiesen mit je vier Reihen aus acht gleich großen Feldern. Der Weg liegt oben."});
  container.append(canvas);
  return picture(canvas,()=>({paper:"meadow",paint({ctx,p}){
    for(const [i,field] of fields.entries()){
      const x=22+372*i;
      field.paint(ctx,p,x,101,{selected:plan?.sets[i].sites,numbers:plan?1:0});
      label(ctx,i?"Wiese B":"Wiese A",x+172,59,{size:31,color:p.ink,face:"Fraunces"});
      label(ctx,plan?plan.n+" Felder":"32 Felder",x+172,324,{size:28,color:p.ink});
    }
  }}));
}
const plan=commitment({key:"plan",fix:"Auslosen",change:"Plan ändern",clear:[],
  first:({container,record,update})=>{
    const view=show(container);
    const form=el("div",{class:"survey-plan"});
    for(const [key,[title,options]] of Object.entries(parts)){
      const input=el("select",{"aria-label":title,onchange:()=>update(key,input.value)},
        ...Object.entries(options).map(([v,s])=>el("option",{value:v},s)));
      input.value=record.values[key]??(key==="count"?"8":"");
      form.append(el("label",{},title,input));
    }
    container.append(form);return view;
  },
  accept:v=>{
    if(v.area!=="same")return "Wir vergleichen Blüten je Feld. Sorge für gleich große Zählflächen.";
    if(!["all","rows"].includes(v.site))return "Gib jedem Feld in beiden Wiesen eine Chance. Lose die Orte aus.";
    if(v.rule!=="same")return "Zähle in beiden Wiesen dasselbe zur selben Zeit.";
    const n=Number(v.count??8);
    const sets=[counts,other].map(pop=>{
      const sites=v.site==="all"?sample(places,n,Math.random):strata(places,i=>Math.floor(i/8),[n/4,n/4,n/4,n/4],Math.random);
      return observation(pop,sites);
    });
    return {sets,n,method:v.site};
  },
  second:locked=>({container})=>{
    const view=show(container,locked);
    const panel=el("div",{class:"survey-rows"},el("strong",{},locked.method==="rows"?"Gleich viele Lose je Reihe":"Lose aus der ganzen Wiese"));
    locked.sets.forEach(({values},i)=>panel.append(el("p",{"data-list":i},(i?"B   ":"A   ")+values.join(" · "))));
    container.append(panel);
    return view;
  }});
const mean=(id,i)=>number(id,"Mittelwert auf "+(i?"B":"A"),0,{check:(raw,v)=>{
  if(!v.plan)return "Lose zuerst die Felder aus.";
  return polynomial(raw)[0].equals(new Fraction(v.plan.sets[i].sum,v.plan.n))||"Addiere alle Werte dieser Wiese und teile durch "+v.plan.n+". Du kannst den Bruch eingeben.";
}});
exercise({decoration:false,lead:"Vergleiche die Zahl offener Blüten der Glockenblume pro Quadratmeter auf zwei Modellwiesen. Plane zuerst die Stichprobe und lose dann die Felder aus.",
 steps:[{title:"Welche Stichprobe liegt vorn?",question:"Berechne für beide Stichproben das arithmetische Mittel. Nutze Brüche oder genaue Dezimalzahlen. Ändere die Auswahl nach dem Losen nur, wenn du den Versuch neu beginnen willst.",
   widget:plan,validate:v=>v.plan?null:"Lege zuerst deinen Stichprobenplan fest und lose die Felder aus.",
   fields:[mean("a",0),mean("b",1),choice("winner","Stichprobe mit höherem Mittelwert",{a:"Wiese A",b:"Wiese B",same:"Gleichstand"},"",{
     check:(k,v)=>{
       if(!v.plan)return "Werte zuerst die beiden Stichproben aus.";
       const [a,b]=v.plan.sets;
       return k===(a.sum===b.sum?"same":a.sum>b.sum?"a":"b")||"Vergleiche beide Mittelwerte. Bei gleichem Umfang genügt der Vergleich der Summen.";
     }}),
     choice("limit","Was können wir daraus folgern?",{always:"Die Reihenfolge gilt sicher für beide ganzen Wiesen.",sample:"Die Mittelwerte beschreiben die gezogenen Felder. Für die ganze Wiese bleiben sie Schätzungen."},"sample",
      {wrong:"Die Auswahl ist fair, aber es wurden nicht alle Felder erfasst."})],
   hint:"Gleiche Flächen, zufällige Orte und dieselbe Zählregel machen die Werte vergleichbar. Die Anzahl ist in beiden Stichproben dieselbe.",
   solution:"Jede Zählfläche ist 1 m² groß. Auf beiden Wiesen gelten dieselbe Zeit und Zählregel. Alle Orte hatten bei der Verlosung dieselbe Chance. Deine beiden Summen geteilt durch die jeweilige Zahl der Felder liefern die Stichprobenmittel."}],
 ending:"Eine neue Auslosung kann anders ausfallen. Deshalb gehören Auswahlverfahren und Umfang immer zu deinem Bericht."});
