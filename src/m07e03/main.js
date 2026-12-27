import { exercise } from "../../shared/math/tasks/exercise.js";
import { handles } from "../../shared/math/tasks/handles.js";
import { afterAnswer } from "../../shared/math/tasks/after-answer.js";
import { choice } from "../../shared/math/tasks/answer.js";
import { beaker } from "../../shared/math/view/amount.js";
import { label,dot,line } from "../../shared/math/view/draw.js";
import { mix } from "../../shared/math/core/numbers.js";
import { changed,portionOf } from "../../shared/math/models/percent.js";

const target=[portionOf(50,80).number(),changed(50,-80).number()];
const y=v=>348-v*5.2;
const control=(key,label)=>({key,label,min:0,max:50,start:25,format:n=>n+" l"});
const chart=afterAnswer(handles,{paper:"tide",axes:"y",duration:3.3,
  controls:[control("to","Auf 80 %"),control("by","Um 80 %")],
  alt:"Zwei volle Tanks zu je 50 l. Markiere den verbleibenden Inhalt.",
  describe:({to,by})=>"Auf 80 Prozent markiert bei "+to+" l. Um 80 Prozent markiert bei "+by+" l.",
  points:()=>[{at:[241,209],pick:(x,v)=>({to:(348-v)/5.2})},{at:[612,209],pick:(x,v)=>({by:(348-v)/5.2})}],
  paint({ctx,p,m,model}){
    for(const [i,x] of [211,582].entries()){
      const n=i?model.positions.by:model.positions.to,c=i?p.other:p.mark;
      const t=m.range(.25,3.2);
      label(ctx,i?"um 80 %":"auf 80 %",x,41,{size:35,color:c,face:"Fraunces"});
      beaker(ctx,p,{x,y:348,w:194,unit:5.2,capacity:50,volume:mix(50,target[i],t),
        markers:[0,10,20,30,40,50],parts:.2,size:27});
      line(ctx,[[x-92,y(n)],[x+127,y(n)]],"#fffdde",8);
      line(ctx,[[x-92,y(n)],[x+127,y(n)]],c,4,i?[8,4]:[]);
      dot(ctx,x+125,y(n),22,c,"#fffde8",3);
      label(ctx,n,x+125,y(n),{size:24,color:"#fffde8"});
      if(t===1)label(ctx,n+" l bleiben",x,380,{size:26,color:c});
    }
  }});
exercise({decoration:false,lead:"Zwei volle Tanks mit je 50 Litern. Setze die Marken für den Rest und ordne die beiden Sätze zu.",
 steps:[{title:"Zwei Wörter, zwei Wasserstände",widget:chart,
  question:"Links sinkt der Inhalt auf 80 %. Rechts sinkt er um 80 %. Ziehe die Marke in jedem Tank oder nutze die Regler. Was bedeuten die Angaben?",
  fields:[
    choice("left","Links, auf 80 %",{rest:"80 von 100 Teilen bleiben im Tank.",loss:"80 von 100 Teilen fließen ab."},"rest",
      {wrong:"„Auf“ gibt den Stand an, den der Inhalt am Ende erreicht."}),
    choice("right","Rechts, um 80 %",{loss:"80 von 100 Teilen fließen ab.",rest:"80 von 100 Teilen bleiben im Tank."},"loss",
      {wrong:"„Um“ sagt hier, wie viel vom ursprünglichen Inhalt verloren geht."})],
  validate:({to=25,by=25},record)=>{
    if(record.last.pending!==-1)return;
    if(to===10&&by===40)return "Deine Sätze passen. Die Pegel sind vertauscht. Markiere jeweils den Rest.";
    if(to!==target[0])return "Links bleiben vier Fünftel der 50 Liter. Wie viel ist ein Fünftel?";
    if(by!==target[1])return "Rechts fließen vier Fünftel ab. Von fünf gleichen Portionen bleibt eine.";
  },
  hint:"Schreibe 80 % als 4/5. Markiere links diesen Anteil, rechts den Anteil, der zu einem Ganzen fehlt.",
  solution:"Auf 80 % heißt 0,8 · 50 l = 40 l Rest. Um 80 % heißt 50 l − 0,8 · 50 l = 10 l Rest."}],
 ending:"Eine Senkung auf 80 % ist eine Senkung um 20 %. Dasselbe Wortpaar funktioniert auch beim Wachsen. Auf 120 % bedeutet um 20 % mehr."});
