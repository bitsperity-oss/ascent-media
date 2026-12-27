import { exercise } from "../../shared/math/tasks/exercise.js";
import { choice,writing,number } from "../../shared/math/tasks/answer.js";
import { label,box,line,dot } from "../../shared/math/view/draw.js";
import { numberLine } from "../../shared/math/view/plot.js";

function board({ctx,w,p,model}){
  label(ctx,"100",w/2,104,{size:96,face:"Fraunces",color:p.ink});
  for(let i=0;i<3;i++){
    const x=184+196*i;
    box(ctx,x-74,210,148,104,p.soft,12);
    line(ctx,[[x-74,314],[x+74,314]],p.mark,3);
    if(i>0) label(ctx,"+",x-98,263,{color:p.ink,size:33});
    if(model.done) label(ctx,["n − 1","n","n + 1"][i],x,262,{size:39,face:"Fraunces",color:p.ink});
  }
  if(model.done) label(ctx,"100 = 3 · 33 + 1",380,363,{size:28,color:p.mark});
}
function below({ctx,p,model}){
  const pos=numberLine(ctx,-35,-29,75,215,610,p,{size:24});
  if(model.done) for(const n of [-33,-32,-31]) dot(ctx,pos(n),215,12,n===-32?p.mark:p.other);
  label(ctx,model.done?"−33 + (−32) + (−31) = −96":"−96   oder   −97 ?",380,102,{size:44,color:p.ink,face:"Fraunces"});
}
exercise({decoration:false,
  steps:[
    {tag:"Urteil", title:"Geht das genau auf?",question:"Kann die Summe dreier aufeinanderfolgender ganzer Zahlen 100 sein?",
      paint:board,paper:"dusk",alt:"Hundert Steine sollen auf drei noch leere Plätze verteilt werden.",
      fields:[choice("verdict","Deine Entscheidung",{yes:"Ja",no:"Nein"},"no",{wrong:"Prüfe deine drei Zahlen. Sind es wirklich direkte Nachbarn und stimmt die Summe?"}),
        writing("why","Warum gilt dein Urteil?",{placeholder:"Auch für alle noch nicht geprüften Fälle …"})],
      hint:"Nenne die mittlere Zahl n. Was hebt sich auf?",
      solution:"Nein. (n−1)+n+(n+1)=3n. Aber 100=3·33+1. Auch ein zweiter Weg gilt. Die benachbarten Summen 99 und 102 entstehen bei den Mitten 33 und 34. Mit jedem Schritt wächst jede der drei Zahlen um eins. Die Summe springt deshalb um drei.",
      criteria:["Ich habe erklärt, warum alle möglichen Summen Vielfache von drei sind oder in Dreierschritten wachsen.","Mein Argument schließt 100 aus. Ich habe mich nicht nur auf einzelne Beispiele gestützt."]},
    {tag:"Neuer Fall",title:"Unterhalb von null",question:"Sind −96 und −97 jeweils als Summe dreier Nachbarzahlen möglich? Finde für den möglichen Fall die Mitte und begründe den anderen.",
      paint:below,paper:"tide",alt:"Zahlengerade von minus 35 bis minus 29.",
      fields:[choice("sum","Welche Summe ist möglich?",{a:"−96",b:"−97"},"a",{wrong:"Teile beide Kandidaten durch drei. Bei welchem bleibt die Mitte ganz?"}),
       number("middle","Mitte des passenden Tripels", -32,{wrong:"Multipliziere deine Mitte mit drei. Erhältst du die gewählte Summe?"}),
       choice("reason","Was schließt die andere Summe aus?",{
         negative:"Negative Mittelpunkte sind unzulässig.",
         odd:"Eine ungerade Summe ist unmöglich.",
         multiple:"Das Dreifache einer ganzen Zahl ist immer durch drei teilbar. Die andere Summe lässt einen Rest."
       },"multiple",{wrong:"Prüfe −2, −1, 0. Ihre Summe ist negativ und ungerade. Welche Eigenschaft bleibt?"})],
      hint:"Die Mitte ist ein Drittel der gesuchten Summe.",
      solution:"Mit −33, −32 und −31 erhältst du −96. Dagegen ist −97 = 3 · (−33) + 2. Es gibt keine ganze Mitte."}
  ]});
