import { bridge } from "../../shared/math/tasks/bridge.js";
import { number,choice } from "../../shared/math/tasks/answer.js";
import { group,line,label,box,brace } from "../../shared/math/view/draw.js";
import { ellipse,gradient } from "../../shared/math/view/surface.js";

function seed(ctx,x,y,b,i) {
  group(ctx,{x,y,angle:Math.cos(73*i)*.4},()=>{
    ellipse(ctx,2,4,8,11);
    ctx.fillStyle="#65391435";ctx.fill();
    ellipse(ctx,0,0,b?8:9,b?13:9);
    ctx.fillStyle=gradient(ctx.createRadialGradient(-4,-5,1,1,3,14),...(b?["#f2e5ad","#c98543","#6e311d"]:["#e2eda1","#7f9a4f","#364823"]));
    ctx.fill();
    if(b)line(ctx,[[0,-9],[-2,0],[0,9]],"#fde1b880",1.5);
  });
}
function rows(a,b){
  return ({ctx,p,m,model})=>{
    const d=b-a, cell=636/b, n=model.done?d:d/2;
    for(const [j,count] of [a,b].entries()){
      const y=122+138*j;
      const move=m.range(.1,1.3);
      for(let i=0;i<count;i++){
        const s=(1-move)*(70+576*(i+.5)/count)+move*(78+cell*(i+.5));
        seed(ctx,s,y+Math.sin(i*42)*25*(1-move),j,i);
      }
      label(ctx,count,39,y,{size:35,color:p.ink});
      for(let i=0;i<count/n;i++) group(ctx,{opacity:m.stagger(i,.11,1.3,.52)},()=>{
        box(ctx,78+i*n*cell+1,y-26,n*cell-2,52,null,10,p.mark);
      });
    }
    group(ctx,{opacity:m.range(1.7,2.4)},()=>{
      const u=78+a*cell;
      line(ctx,[[u,67],[u,287]],p.mark,2,[7,7]);
      brace(ctx,u,714,302,17,p.mark,3);
      label(ctx,b+" − "+a+" = "+d,(u+714)/2,352,{size:27,color:p.ink});
      label(ctx,model.done?"Größte Gruppen":"Je zwei Rahmen verbinden?",274,50,{color:p.ink,face:"Fraunces",size:30});
    });
  };
}
const portion=n=>number("size","Samen je Tütchen",n,{wrong:s=>Number(s)===n/2?
  "Diese Größe passt. Kannst du benachbarte Portionen auf beiden Seiten paarweise zusammenlegen?":
  "Prüfe beide Reihen. Die Größe muss auch den Unterschied der beiden Anzahlen teilen."});

bridge({lead:"Zwei Sorten, nur eine Größe. Jeder Samen soll in ein Tütchen.",
  first:{title:"Erbsen und Bohnen",question:"Du hast 18 Erbsen und 24 Bohnen. Alle Tütchen sollen gleich viele Samen und nur eine Sorte enthalten. Wie viele Samen passen dann höchstens in jedes?",
    fields:[portion(6)],paint:rows(18,24),paper:"linen",alt:"Eine Reihe mit 18 Erbsen, darunter 24 Bohnen.",
    explain:"In Dreiergruppen gehen beide Reihen auf. Fasse immer zwei Gruppen zusammen. Sechs Bohnen ragen über die Erbsenreihe hinaus.",
    hint:"Schreibe alle Teiler von 18 auf und prüfe sie auch an 24. Was passiert mit den Dreierpäckchen, wenn du je zwei vereinst?",
    solution:"18 = 3 · 6 und 24 = 4 · 6. Die gemeinsamen Teiler sind 1, 2, 3 und 6. Der größte gemeinsame Teiler, kurz ggT, ist 6. Größer geht es auch deshalb nicht, weil jede Portionsgröße den Unterschied 24 − 18 teilen muss."},
  retry:{title:"Eine neue Ernte",question:"Jetzt sind es 20 Erbsen und 30 Bohnen. Finde die größte gemeinsame Portionsgröße und sichere die Obergrenze ab.",
    fields:[portion(10),choice("why","Warum geht keine größere Portion?",{same:"Alle Anzahlen sind gerade.",small:"Die kleinste Ernte enthält 20 Samen.",diff:"Auch die 10 Samen Unterschied müssen volle Tütchen ergeben."},"diff",{wrong:"Nimm von beiden Reihen dieselbe Zahl voller Tütchen weg, bis die kürzere aufgebraucht ist."})],
    paint:rows(20,30),paper:"meadow",alt:"20 runde Erbsen, 30 längliche Bohnen.",explain:"Der Überschuss von zehn Bohnen muss noch volle Tütchen ergeben.",
    hint:"Wenn jede Zahl ein Vielfaches deiner Größe ist, gilt das auch für ihre Differenz.",
    solution:"10 passt zweimal in 20 und dreimal in 30. Beim Abziehen bleiben 30 − 20 = 10 Samen in ganzen Portionen. Eine Portion mit mehr als zehn Samen ist damit ausgeschlossen."},
  ending:"Probier als Gegenfall 12 und 20. Der Unterschied 8 ist eine Obergrenze, teilt aber die 12 nicht. Hier ist der ggT nur 4."});
