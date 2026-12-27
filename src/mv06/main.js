import { bridge } from "../../shared/math/tasks/bridge.js";
import { number,choice } from "../../shared/math/tasks/answer.js";
import { pointer } from "../../shared/math/tasks/pointer.js";
import { polynomial } from "../../shared/math/core/expression.js";
import { box,line,label,dot } from "../../shared/math/view/draw.js";

function bend(sum,base){
  return pointer({min:1,max:sum-1,start:base,label:"Breite rechts in Zentimetern",pick:false,
    describe:w=>"Rechts "+w+" cm breit und "+(sum-w)+" cm hoch",paper:"dusk",
    alt:"Zwei geschlossene Drähte zu je "+(sum*2)+" cm. Links "+base+" mal "+(sum-base)+" cm.",
    paint({ctx,p,model}){
      const size=230/(sum-1);
      for(const [j,w] of [base,model.pos].entries()){
        const h=sum-w,x=191+378*j-size*w/2,y=195-size*h/2;
        for(let i=0;i<w;i++) for(let k=0;k<h;k++){
          box(ctx,x+size*i+1,y+size*k+1,size-2,size-2,(i+k)%2?p.soft:"#416861",3);
          if(model.assisted||model.done) dot(ctx,x+size*(i+.5),y+size*(k+.5),4,p.other);
        }
        const path=[[x,y],[x+w*size,y],[x+w*size,y+h*size],[x,y+h*size],[x,y]];
        line(ctx,path,"#8d4829",9);
        line(ctx,path,p.mark,5);
        for(const [a,b] of path.slice(1))dot(ctx,a,b,6,p.ink,p.mark,2);
        label(ctx,w+" cm",x+w*size/2,y-26,{color:p.ink,size:28});
        label(ctx,h+" cm",x+w*size+10,y+h*size/2,{align:"left",color:p.ink,size:25});
        label(ctx,model.done?w*h+" cm²":"U = "+sum*2+" cm",191+378*j,375,{color:p.other,size:30});
      }
      line(ctx,[[380,38],[380,364]],p.grid,2);
    }});
}
const different=(sum,base)=>v=>v.position===undefined||v.position===base||v.position===sum-base?
  "Eine Drehung ändert die Fläche nicht. Stelle rechts eine andere Seitenlänge ein, die links noch nicht vorkommt.":null;
const area=sum=>number("area","Flächeninhalt rechts",0,{unit:"cm²",check:(s,v)=>
  v.position!==undefined&&polynomial(s)[0].equals(v.position*(sum-v.position))||"Zähle die Kästchen im Inneren. Jede Reihe enthält so viele wie die Breite in Zentimetern."});

bridge({lead:"Verändere rechts die Breite mit dem Regler. Der Draht bleibt gleich lang.",decoration:false,
  first:{title:"Zwölf Zentimeter",question:"Links schließt der Draht 5 cm² ein. Biege rechts ein anderes Rechteck. Miss die Fläche und entscheide, ob sie allein durch die Drahtlänge festgelegt ist.",
    widget:bend(6,5),validate:different(6,5),
    fields:[area(6),choice("same","Bedeutet gleicher Umfang immer gleiche Fläche?",{yes:"Ja, die Drahtlänge bleibt gleich.",no:"Nein, mein Rechteck ist ein Gegenbeispiel."},"no",{wrong:"Prüfe, ob die Anzahl der Kästchen mit der linken Fläche übereinstimmt."})],
    hint:"Zwei benachbarte Seiten ergeben zusammen 6 cm. Probiere 4 cm und 2 cm und zähle die Reihen.",
    solution:"Ein Rechteck von 1 cm mal 5 cm enthält fünf Kästchen. Bei 2 cm mal 4 cm sind es acht, beim Quadrat neun. Alle drei Umfänge betragen 12 cm. Bereits ein Paar mit verschiedenen Flächen widerlegt die Behauptung."},
  retry:{title:"Sechzehn Zentimeter",question:"Baue zum linken Rechteck von 7 cm mal 1 cm einen neuen Gegenfall. Gib die rechts eingeschlossene Fläche an und prüfe den Umfang.",
    widget:bend(8,7),validate:different(8,7),
    fields:[area(8),number("sum","Summe aus Breite und Höhe rechts",8,{unit:"cm",wrong:"Der Draht läuft zweimal entlang der Breite und zweimal entlang der Höhe."})],
    hint:"Ein Rechteck mit 16 cm Umfang braucht Seiten mit der Summe 8 cm. Suche ein anderes Paar als 1 und 7.",
    solution:"8 cm für Breite und Höhe zusammen ergeben 16 cm am ganzen Rand. 1 · 7 = 7. Daneben passen die Flächen 2 · 6 = 12, 3 · 5 = 15 oder 4 · 4 = 16 in Quadratzentimetern."},
  ending:"Die Summe der Seiten bleibt fest. Ihr Produkt hängt davon ab, wie der Draht aufgeteilt ist."});
