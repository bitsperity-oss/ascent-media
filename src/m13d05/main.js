import { exercise } from "../../shared/math/tasks/exercise.js";
import { number,choice } from "../../shared/math/tasks/answer.js";
import { rowLab } from "../../shared/math/tasks/row-lab.js";
import { matrixTable } from "../../shared/math/tasks/matrix-table.js";
import { exchange } from "../../shared/math/models/exchange.js";
import { identity,inversion,multiplication,imageOf } from "../../shared/math/models/rational-matrix.js";
import { matrix,col,arrayMath } from "../../shared/math/view/array-math.js";
import { entry,arrayOf } from "../../shared/math/view/matrix-product.js";
import { label } from "../../shared/math/view/draw.js";

const M=exchange(.2,.1).M,I=identity(2),N=inversion(M).inverse;
const product=multiplication(M,N),observed=[198,102],past=imageOf(N,observed);
const lab=rowLab(M.map((row,i)=>[...row,...I[i]]),{paper:"meadow",names:["A","B"],right:["A₁","B₁"],
  test:rows=>{
    if(rows[1][0].n)return "Unten links steht noch ein Anteil von A. Bringe ihn durch Addition eines Zeilenvielfachen auf null.";
    if(rows[0][1].n)return "Oben rechts im linken Block steht noch ein Anteil von B. Benutze die zweite Zeile, um ihn zu entfernen.";
    if(!rows[0][0].equals(1)||!rows[1][1].equals(1))return "Beide Nullen stimmen. Teile jede Zeile durch ihren eigenen Diagonaleintrag.";
    return null;
  }});
const display=q=>q==null?"?":String(q).length>14?"…":entry(q);
const grid=matrixTable({caption:"Produkt M · N",corner:"Zeile",rows:["1","2"],columns:["Spalte 1","Spalte 2"],
  expected:product.result,wrong:(i,j)=>"Rechne mit Zeile "+(i+1)+" von M und Spalte "+(j+1)+" von N. Achte auf das Minuszeichen.",
  visual:{paper:"linen",height:235,alt:"M mit den Zeilen 0,8 und 0,1 sowie 0,2 und 0,9 mal N mit den Zeilen 9/7 und −1/7 sowie −2/7 und 8/7. Rechts steht dein Produkt.",
    paint({ctx,p},X){
      arrayMath(ctx,p,[arrayOf(M),"·",arrayOf(N,{ink:p.other}),"=",matrix(X.map(row=>row.map(display)),{ink:p.mark})],380,114,{size:41,width:703,height:195});
    }}});
exercise({decoration:false,lead:"Gestern A und B, heute A₁ und B₁. Die beiden Gleichungen lauten 0,8A + 0,1B = A₁ und 0,2A + 0,9B = B₁.",
  steps:[{tag:"Gauß-Jordan",title:"Zwei rechte Seiten auf einmal",
    question:"Links steht M. Rechts stehen die Faktoren von A₁ und B₁. Erzeuge links die Einheitsmatrix mit Einsen auf der Diagonalen und Nullen daneben. Jede Umformung wirkt auf die ganze Zeile. Gib Faktoren mit ihrem Vorzeichen ein.",
    widget:lab.widget,validate:lab.validate,fields:[],
    hint:"Subtrahiere von II ein Viertel von I. Teile die neue Zeile II durch ihren zweiten Eintrag. Benutze sie dann, um B aus I zu entfernen.",
    solution:"Ein Weg ist II ← II − I/4, dann II ← 8/7 · II. Jetzt gilt B = (−2A₁ + 8B₁)/7. Mit I ← I − II/10 und I ← 5/4 · I folgt A = (9A₁ − B₁)/7. Rechts stehen die Zeilen der Rückrechnung N. Dieselben Schritte haben aus M links I gemacht, also ist N · M = I."},
  {tag:"Gegenprobe",title:"Heben sich die Wege auf?",
    question:"Prüfe auch M · N in der anderen Reihenfolge. Trage alle vier Einträge ein. Zerlege zusätzlich den Eintrag oben rechts in seine beiden vorzeichenbehafteten Summanden.",
    widget:grid.widget,validate:grid.validate,fields:[
      number("first","Oben rechts · erster Summand",String(product.parts[0][1][0]),{wrong:"Nimm 0,8 mal den oberen Eintrag der zweiten Spalte von N."}),
      number("second","Oben rechts · zweiter Summand",String(product.parts[0][1][1]),{wrong:"Multipliziere 0,1 mit dem unteren Eintrag dieser Spalte."})],
    hint:"Die zweite Spalte von N ist (−1/7 | 8/7). Achte auf das Minus im ersten Produkt. Schreibe 0,8 als 4/5.",
    solution:"Oben stehen 36/35 − 1/35 = 1 und −4/35 + 4/35 = 0. Unten stehen 9/35 − 9/35 = 0 und −1/35 + 36/35 = 1. Beide Produkte ergeben die Einheitsmatrix."},
  {tag:"Rückblick",title:"Was kann gestern gewesen sein?",
    question:"Heute liegen 198 Einheiten in A und 102 in B. Rekonstruiere die Verteilung gestern. Prüfe außerdem die Behauptung, heute könnten alle 300 in B liegen. Betrachte exakte Anteile.",
    paper:"tide",alt:"Die Rückrechnung mit N wirkt auf den Vektor mit den Einträgen 198 und 102. Zum Vergleich stehen 0 und 300 darunter.",
    paint({ctx,p}){
      for(const [i,v] of [observed,[0,300]].entries()){
        arrayMath(ctx,p,[arrayOf(N),"·",col(v,{ink:i?p.mark:p.other}),"=",col(["?","?"])],458,101+i*195,{size:44,width:521,height:160});
        label(ctx,i?"Behauptung":"Heute",112,101+i*195,{color:i?p.mark:p.other,size:26,max:165});
      }
    },
    fields:[number("a","Gestern in A",String(past[0]),{wrong:"Berechne (9 · 198 − 102)/7."}),
      number("b","Gestern in B",String(past[1]),{wrong:"Verwende die zweite Zeile der Rückrechnung. Die Summe muss 300 ergeben."}),
      choice("claim","Können heute alle in B sein?",{
        yes:"Ja. Jede Verteilung mit Summe 300 ist erreichbar, weil M invertierbar ist.",
        frozen:"Nein. Eine Rückrechnung mit einem negativen Matrixeintrag ist immer unzulässig.",
        negative:"Nein. Für den Vektor (0 | 300) würde die Rückrechnung in A gestern −300/7 verlangen."},"negative",
        {wrong:"Setze 0 und 300 in die erste Zeile der Rückrechnung ein. Kann ein Bestand dieses Vorzeichen haben?"})],
    hint:"Rechne mit N auf der linken Seite. Ein negativer Faktor kann einen Zugang korrigieren. Ein negativer Bestand hat in diesem Modell keine Bedeutung.",
    solution:"(9 · 198 − 102)/7 = 240 und (−2 · 198 + 8 · 102)/7 = 60. Die Vorwärtsrechnung bestätigt (198 | 102). Aus (0 | 300) käme dagegen ein negativer Bestand in A. Die Inverse existiert auf dem ganzen Zahlenraum ℝ², doch nur ein Teil der Ergebnisse passt zu zwei Wiesen."}
  ]});
