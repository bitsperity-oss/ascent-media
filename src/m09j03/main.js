import { exercise } from "../../shared/math/tasks/exercise.js";
import { number,choice } from "../../shared/math/tasks/answer.js";
import { arrange } from "../../shared/math/tasks/arrange.js";
import { reveal } from "../../shared/math/tasks/reveal.js";
import { selections,factorial } from "../../shared/math/models/counting.js";
import { choices,choiceTree } from "../../shared/math/view/choices.js";
import { bird,perch } from "../../shared/math/material/carved-bird.js";
import { landscape } from "../../shared/math/material/valley.js";
import { label,dot,box } from "../../shared/math/view/draw.js";

const birds=[..."ABCD"],base=perch(),sky=landscape();
const complete=selections(birds,4,{order:true});
const tree=choices(complete);
const rest=choices(complete.filter(row=>row[0]==="B").map(row=>row.slice(1)));
const spots=birds.map((v,i)=>({x:108+i*182,y:205,w:165,h:183}));
const move=arrange({items:birds,positions:spots,name:c=>"Vogel "+c,label:"Plätze auf dem Ast",
  alt:order=>"Von links nach rechts "+order.join(" – "),paint({ctx,model}){
    sky(ctx,760,400,"autumn",134);
    base(ctx,270);
    for(const [i,[x,y]] of model.positions.entries()){
      if(i===model.selected)dot(ctx,spots[i].x,211,83,"#fff8c159","#fded9e",4);
      bird(ctx,x,y+65,77,birds.indexOf(model.order[i]),{lift:i===model.selected?22:0});
      const a=spots[i].x;
      box(ctx,a-25,326,50,45,"#12372c",10);
      label(ctx,i+1,a,349,{color:"#fffad5",size:27});
    }
  }});
exercise({decoration:false,lead:"Die vier Holzvögel A, B, C und D sind unterscheidbar. Jeder besetzt genau einen Platz. Wir lesen von links nach rechts.",
 steps:[{tag:"Anordnen",title:"B ganz links, D direkt vor A",question:"Tippe zwei Vögel an, um ihre Plätze zu tauschen. Stelle B auf Platz 1 und D unmittelbar links von A. Wie viele verschiedene Anordnungen erfüllen beide Bedingungen?",
   widget:move,validate:({order})=>{
     if(order?.[0]!=="B")return "Setze zuerst B ganz nach links. Tippe auf B und dann auf Platz 1.";
     if(order.indexOf("A")!==order.indexOf("D")+1)return "D und A müssen in dieser Reihenfolge unmittelbar nebeneinandersitzen.";
   },
   fields:[number("ways","Passende Reihenfolgen",2,{wrong:"Hinter B bleibt Platz für C und für den festen Block DA. Tausche die beiden."})],
   hint:"Behandle DA als ein einziges Stück. Wo kann C relativ dazu sitzen?",
   solution:"B C D A und B D A C sind genau die beiden möglichen Anordnungen. In beiden steht D direkt vor A."},
 {tag:"Ein Ast",title:"B bleibt vorn, sonst ist alles frei",question:"Jetzt endet die Nachbarschaftsregel. Im Baum ist B schon gesetzt. Wie viele Möglichkeiten hast du für Platz 2, wie viele danach für Platz 3 und schließlich für Platz 4? Wie viele Reihen beginnen mit B?",
   paper:"meadow",alt:"Mit B am Anfang verzweigt der Baum zu A, C oder D. Jedes dieser drei Teilstücke hat zwei Fortsetzungen und jede davon genau einen Schluss.",
   paint({ctx,p}){
     choiceTree(ctx,p,rest,{steps:3,x:54,w:472,y:30,h:342,labelDepth:2,radius:20,r:6,
       leaf:(node,[a,b])=>label(ctx,"B"+node.path.join(""),a+94,b,{color:p.ink,size:26})});
     label(ctx,"B",54,201,{color:p.ink,size:25});
   },
   fields:[number("second","Platz 2",3,{wrong:"B ist schon vergeben."}),number("third","Platz 3",2,{wrong:"Zwei Vögel sitzen schon."}),
    number("fourth","Platz 4",1,{wrong:"Der letzte freie Platz bekommt den letzten Vogel."}),
    number("total","Reihen mit B vorn",6,{wrong:"Jede Wahl für Platz 2 hat zwei Fortsetzungen."})],
   hint:"Lies von der Wurzel nach rechts. Kein Buchstabe darf auf demselben Weg zweimal vorkommen.",
   solution:"Für Platz 2 bleiben drei Vögel, danach zwei und schließlich einer. 3 · 2 · 1 = 6 Anordnungen beginnen mit B."},
 {tag:"Fakultät",title:"Wie groß ist der ganze Baum?",question:"Auch der erste Platz wird frei. Bestimme das Ergebnis mit der Produktregel. Die Schreibweise 4! heißt „vier Fakultät“.",
   widget:reveal({paper:"tide",duration:4.7,alt:"Für A, B, C und D als erste Wahl gibt es gleich viele Fortsetzungen.",
    explain:"Jeder der vier ersten Äste hat sechs Enden. Ein vollständiger Weg steht für eine Reihenfolge.",
    paint({ctx,p,model,m}){
      choiceTree(ctx,p,tree,{steps:4,x:49,w:586,y:15,h:368,radius:23,r:4.3,
        selected:model.show?["B","D","A","C"]:["B"],reveal:d=>d<=1?1:model.show?m.stagger(d-2,1.1,0,1.4):0});
      for(let i=0;i<4;i++)label(ctx,model.show?"6":"?",700,61+i*92,{size:31,color:p.mark});
    }}),
   fields:[number("all","4! =",String(factorial(4)),{wrong:"Alle vier Möglichkeiten für den ersten Platz führen zu je sechs Reihen."}),
     choice("proof","Warum darfst du multiplizieren?",{sum:"Es sind vier Vögel und vier Plätze, also 4 + 4.",power:"Jeder Platz kann unabhängig mit jedem Vogel besetzt werden.",product:"Für jede erste Wahl bleiben 3 · 2 · 1 vollständige Fortsetzungen. Kein Weg kommt doppelt vor."},"product",{wrong:"Jeder Holzvogel ist nur einmal da. Zähle für jede erste Wahl die vollständigen Wege."}),
     number("block","D direkt vor A, B wieder frei",6,{wrong:"Behandle DA erneut als einen Block. Jetzt ordnest du drei verschiedene Objekte an."})],
   hint:"4! kürzt 4 · 3 · 2 · 1 ab. Für die letzte Frage sind die Objekte DA, B und C.",
   solution:"4! = 4 · 3 · 2 · 1 = 24. Jede Reihenfolge hat genau einen ersten Vogel und genau einen Weg. Mit festem Block DA bleiben 3! = 6 Reihen. AD wäre ein anderer Block."}]});
