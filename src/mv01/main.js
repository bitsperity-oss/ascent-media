import { bridge } from "../../shared/math/tasks/bridge.js";
import { number } from "../../shared/math/tasks/answer.js";
import { box,label,group,brace } from "../../shared/math/view/draw.js";
import { seedBox,hazelnut } from "../../shared/math/material/nut.js";

function harvest(pieces) {
  return ({ctx,p,m,model})=>{
    const v=m.range(0,1.15), t=m.range(1.35,2.1);
    group(ctx,{x:185-150*v,y:55+65*v,sx:1-.51*v},()=>{
      seedBox(ctx,0,0,390,264);
      for(let i=0;i<24;i++) hazelnut(ctx,48+59*(i%6),46+57*Math.floor(i/6),32,i);
      label(ctx,"6 · 4 = 24",195,307,{face:"Fraunces",color:p.ink,size:40});
    });
    for(let i=0;i<4;i++){
      group(ctx,{opacity:m.stagger(i,.18,.51,.5)},()=>{
        for(let j=0;j<10;j++) seedBox(ctx,285+41*j,68+i*44,37,35);
      });
    }
    group(ctx,{opacity:t},()=>{
      brace(ctx,286,688,260,17,p.mark,3);
      label(ctx,"40 · 24 = 960",487,311,{color:p.ink,size:34,face:"Fraunces"});
      label(ctx,model.done?"Rest "+(pieces-960)+" = "+(pieces/24-40)+" · 24":pieces+" − 960 = ?",487,359,{color:p.mark,size:32});
    });
  };
}
function crates(id,answer) {
  return number(id,"Zahl der vollen Kisten",answer,{unit:"Kisten",
    wrong:id==="total"?"Denk an die ersten 40 Kisten. Addiere die Kisten für den Rest dazu.":
      "Vier Kisten fassen erst 96 Nüsse. Wie viel passt in die zehnfache Anzahl? Ziehe das von der Ernte ab."});
}

bridge({decoration:false,lead:"Schätze zuerst. Rechne danach auf dem Papier oder im Kopf.",
  first:{title:"Die Haselnussernte",question:"1 008 Nüsse kommen in Kisten zu je 24 Stück. Wie viele Kisten brauchst du, wenn keine Nuss übrig bleibt?",
    fields:[crates("count",42)],paint:harvest(1008),paper:"meadow",alt:"Eine Kiste mit vier Reihen zu je sechs Nüssen.",
    explain:"Vier Zehnerreihen von Kisten fassen 960 Nüsse. Was bleibt übrig?",
    hint:"24 ist fast 25. Schon 40 Kisten fassen daher fast tausend Nüsse.",
    solution:"40 · 24 = 960. Die fehlenden 48 ergeben zwei weitere Kisten. Zum Prüfen verteilst du die 24 auf beide Teile von 42. Es gilt (40 + 2) · 24 = 960 + 48 = 1 008."},
  retry:{title:"Die zweite Lieferung",question:"Heute sind es 1 104 Nüsse. Wieder passen genau 24 in jede Kiste. Prüfe den Rest nach den ersten 40 Kisten und bestimme die Gesamtzahl.",
    fields:[number("rest","Rest nach 40 Kisten",144,{unit:"Nüsse",wrong:"Ziehe die bereits verpackten Nüsse von 1 104 ab."}),crates("total",46)],
    paint:harvest(1104),paper:"linen",alt:"Wieder passen 24 Nüsse in jede Kiste.",explain:"Vierzig Kisten sind gefüllt. Verteile den Rest ebenfalls in 24er-Gruppen.",
    hint:"Berechne 1 104 − 960. Wie oft passt 24 in diesen Rest?",
    solution:"1 104 − 960 = 144. Das sind sechs weitere Kisten. Die Probe 46 · 24 = 1 104 bestätigt die Division."},
  ending:"Das funktioniert auch schriftlich. Bei 1 104 ÷ 24 steht die erste 4 für vier Zehner. Nach dem Abziehen von 96 Zehnern bleiben 14 Zehner und 4 Einer."});
