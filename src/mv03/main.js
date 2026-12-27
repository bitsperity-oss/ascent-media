import { bridge } from "../../shared/math/tasks/bridge.js";
import { number } from "../../shared/math/tasks/answer.js";
import { pointer } from "../../shared/math/tasks/pointer.js";
import { line,polygon,box,label,brace,dot } from "../../shared/math/view/draw.js";
import { landscape } from "../../shared/math/material/valley.js";

function mark(goal) {
  const sky=landscape();
  return pointer({label:"Fahne auf dem Weg",max:8,start:0,paper:"linen",
    alt:"Die Strecke von null bis zwei hat acht gleiche Abschnitte.",
    describe:i=>i===0?"Start bei null":i===1?"Ein Schritt ab null":i+" Schritte ab null",
    paint({ctx,p,w,model}){
      const {pos,at}=model;
      sky(ctx,w,245,goal===5?"dawn":"night");
      box(ctx,0,234,w,166,p.paper);
      for(let i=0;i<8;i++){
        box(ctx,at(i)+1,227,78,25,i<pos?p.mark:p.soft,3);
        if(model.assisted||model.done)label(ctx,"¼",at(i)+40,277,{color:p.mark,size:30});
      }
      for(let i=0;i<=8;i+=4){
        line(ctx,[[at(i),225],[at(i),281]],p.ink,4);
        label(ctx,i/4,at(i),308,{color:p.ink,size:40,face:"Fraunces"});
      }
      const x=at(pos),side=pos===8?-1:1;
      line(ctx,[[x,112],[x,239]],"#fff2d5",9);
      line(ctx,[[x,112],[x,239]],"#6b391c",4);
      polygon(ctx,[[x,117],[x+side*64,137],[x,160]],"#ae3c1b","#fff2d5",3);
      dot(ctx,x,239,10,p.paper,p.ink,4);
      const left=goal===7&&model.done?7:0,right=goal===7&&model.done?8:4;
      brace(ctx,at(left),at(right),338,15,p.other,3);
      label(ctx,left?"¼":"Eine Einheit",(at(left)+at(right))/2,377,{color:p.other,size:28});
    }});
}
const check=goal=>({position:i})=>i==null?"Setze die Fahne auf die Strecke.":i!==goal?
  "Miss vom Start aus. Vier Abschnitte ergeben eine Einheit. Du hast "+i+" von "+goal+" Viertelschritten markiert.":null;

bridge({lead:"Eine ganze Etappe geht von 0 bis 1. Dahinter geht der Weg weiter.",decoration:false,
  first:{title:"Wo liegt 5/4?",question:"Tippe auf die Strecke oder bewege die Fahne mit den Pfeiltasten. Markiere 5/4 und trage die zugehörige Dezimalzahl ein.",
    widget:mark(5),validate:check(5),
    fields:[number("decimal","Lage als Dezimalzahl",1.25,{check:s=>/^(?:0*1[,.]250*)$/.test(s)||"Schreibe die Lage in Dezimalschreibweise. Ein Viertel entspricht 0,25."})],
    hint:"Der Nenner 4 teilt die Einheit in vier gleiche Teile. Der Zähler 5 zählt fünf solcher Teile.",
    solution:"5/4 = 4/4 + 1/4 = 1 + 0,25 = 1,25. Die ganze Strecke umfasst zwei Einheiten, daher zählst du fünf von acht Abschnitten."},
  retry:{title:"Fast am Ziel",question:"Markiere 7/4. Welcher Abstand bleibt bis zur 2? Gib ihn als Bruch oder Dezimalzahl an.",
    widget:mark(7),validate:check(7),fields:[number("gap","Reststrecke","1/4",{wrong:"Du suchst die Länge zwischen Fahne und Ziel. Schreibe auch die 2 in Vierteln."})],
    hint:"Acht Viertel führen bis zum Ende.",
    solution:"7/4 = 1,75. Die Strecke von dort bis zur 2 ist 8/4 − 7/4 = 1/4 = 0,25 lang."},
  ending:"Dasselbe Viertel kannst du auf eine Größe anwenden. Bei einer Etappe von 12 km fehlen noch 12 km ÷ 4 = 3 km."});
