import { bridge } from "../../shared/math/tasks/bridge.js";
import { number } from "../../shared/math/tasks/answer.js";
import { label,group,line,box } from "../../shared/math/view/draw.js";
import { blocks } from "../../shared/math/view/layers.js";

function cut(a,b,c,cell){
  return ({ctx,p,m,model})=>{
    const f=m.range(.1,1.08),split=m.range(1,1.9);
    const size=cell*(1-.18*f),space=f*(c===4?.57:.45);
    blocks(ctx,p,{x:117,y:352,cell:size,a,b,c,gap:space,highlight:model.show?1:-1,labels:true});
    const text={size:30,color:p.ink,face:"Fraunces"};
    if(!model.show){
      label(ctx,"Ein Baustein",555,100,text);
      blocks(ctx,p,{x:494,y:254,cell:90,a:1,b:1,c:1});
      label(ctx,"1 × 1 × 1",555,305,{...text,color:p.mark});
    } else {
      group(ctx,{opacity:split},()=>{
        label(ctx,"Von oben",554,48,text);
        const side=58;
        const x=554-a*side/2;
        for(let i=0;i<a;i++) for(let j=0;j<b;j++){
          box(ctx,x+i*side,93+j*side,side,side,p.glow,2,p.ink);
          label(ctx,j*a+i+1,x+(i+.5)*side,93+(j+.5)*side,{color:"#402a19",size:25});
        }
        line(ctx,[[405,301],[705,301]],p.grid,2);
        label(ctx,a*b+" · "+c+" = "+(model.done?a*b*c:"?"),554,345,{...text,size:38,color:p.mark});
      });
    }
  };
}
bridge({decoration:false,lead:"Die Zahlen an den Kanten sagen dir, wie viele Würfel dort nebeneinander liegen.",
  first:{title:"Was steckt hinter der Wand?",question:"Ein voller Quader ist zwei Würfel breit, drei tief und vier hoch. Wie viele kleine Würfel enthält er insgesamt?",
    fields:[number("all","Zahl der Würfel",24,{wrong:"Sieh dir die von oben betrachtete Schicht an. Auch tief im Stapel ist jede Schicht vollständig."})],
    paint:cut(2,3,4,50),paper:"night",
    alt:"Schrägbild eines gefüllten Quaders mit Kanten 2, 3 und 4. Daneben ein einzelner Würfel.",
    explain:"Vier Schichten werden voneinander abgehoben. Die zweite besteht wie alle anderen aus drei Reihen mit je zwei Würfeln.",
    hint:"Zeichne nur den Grundriss. Zwei Plätze nebeneinander und drei hintereinander ergeben wie viele Plätze je Schicht?",
    solution:"2 · 3 = 6 Würfel in jeder Schicht. Vier Schichten mit je sechs ergeben 4 · 6 = 24. Das Zählen sichtbarer Flächen zählt manche Würfel mehrfach und lässt verdeckte Würfel aus."},
  retry:{title:"Der Turm mit Kern",question:"Ein voller Turm hat eine quadratische Grundfläche aus 3 mal 3 Würfeln. Er ist fünf Würfel hoch. Wie viele Würfel sind es insgesamt? Wie viele berühren keine der sechs Außenflächen?",
    fields:[number("count","Alle Würfel",45,{wrong:"Jede Schicht hat drei mal drei Plätze. Sie wiederholt sich fünfmal."}),
      number("core","Vollständig im Inneren",3,{wrong:"Ziehe oben und unten je eine Schicht ab. In jeder verbleibenden Schicht ist nur die Mitte ganz innen."})],
    paint:cut(3,3,5,45),paper:"clay",alt:"Quader mit quadratischer Grundfläche, drei breit, drei tief und fünf hoch.",
    explain:"In jeder der fünf Schichten liegen neun Würfel. Die Mitte hat in drei Schichten auch nach oben und unten Nachbarn.",
    hint:"Ziehe bei jeder Kantenlänge zwei ab, weil du an jedem Ende die äußere Lage entfernst.",
    solution:"3 · 3 · 5 = 45 Würfel. Unter der obersten und über der untersten Lage bleibt innen ein Stab von 1 · 1 · 3 = 3 Würfeln."},
  ending:"Das Volumen zählt alle Bausteine. Die Oberfläche zählt nur die außen liegenden Quadratflächen."});
