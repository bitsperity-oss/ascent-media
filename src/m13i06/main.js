import { shortTest } from "../../shared/math/tasks/short-test.js";
import { choice } from "../../shared/math/tasks/answer.js";
import { witness,equalPair } from "../../shared/math/tasks/witness.js";
import { point } from "../../shared/math/tasks/coordinates.js";
import { reveal } from "../../shared/math/tasks/reveal.js";
import { planarColumns } from "../../shared/math/models/vector-map.js";
import { fibrePair } from "../../shared/math/view/fibre-pair.js";
import { group } from "../../shared/math/view/draw.js";

const P=planarColumns([1,0],[0,0]),S=planarColumns([1,1],[1,1]);
function example(T,name,goal,caption,alt,explain,paper){
  const pair=fibrePair(T,{name});
  return reveal({paper,alt,explain,paint({ctx,p,m,model}){
    const show=model.show?m.range(0,.71):0;
    pair.draw(ctx,p,{show,goal,t:m.range(.82,2.7),showGoal:false,mark:true,caption,offset:[0,-29]});
    group(ctx,{opacity:1-show},()=>{
      for(const [j,z] of [[1,0],[0,1]].entries()){
        pair.source.vector(ctx,p,z,{ink:j?p.mark:p.other});
        pair.source.mark(ctx,p,z,{name:j?"e₂":"e₁",ink:j?p.mark:p.other,offset:j?[-28,-7]:[10,26]});
      }
    });
  }});
}
shortTest({decoration:false,lead:"P(x, y) = (x, 0) bildet die Ebene auf die x-Achse ab. Kannst du die Eingabe aus ihrem Bild eindeutig zurückgewinnen?",
  steps:[{title:"Zwei Spuren, ein Punkt",question:"Was passiert mit e₂ = (0 | 1)? Wähle dann selbst zwei verschiedene Vektoren u und v mit P(u) = P(v). Gib auch ihr gemeinsames Bild an.",
    widget:example(P,"P",[2,0],"(2 | 0)","Die Eingabeebene zeigt die beiden Einheitsvektoren. Rechts liegt der Zielraum.",
      "Beispiel mit x = 2. Die ganze senkrechte Gerade fällt auf (2 | 0). Das Bild von P ist die waagrechte Achse.","tide"),
    fields:[point("e","P(e₂)",P.apply([0,1]),{wrong:"Die erste Komponente von e₂ ist null. Was schreibt die Regel unabhängig von y an die zweite Stelle?"}),
      witness("u","u"),witness("v","v",(v,read)=>{
        const u=read("u");
        if(equalPair(u,v))return "Ein Vektor in zwei Schreibweisen reicht nicht. Ändere eine Koordinate.";
        return equalPair(P.apply(u),P.apply(v))||"Welche Komponente bleibt in den Bildern sichtbar? Sie muss bei beiden Eingaben übereinstimmen.";
      }),
      witness("image","P(u) = P(v)",(q,read)=>{
        if(!equalPair(q,P.apply(read("u"))))return "Zuerst muss das Bild zu u passen. Behalte dessen erste Komponente.";
        return equalPair(q,P.apply(read("v")))||"Prüfe, ob dein Bild auch zur zweiten Eingabe v passt.";
      }),
      choice("claim","Kern und Rückweg",{zero:"Der Kern besteht nur aus (0 | 0). Die Eingabe ist eindeutig.",
        x:"Der Kern ist die x-Achse. Die x-Werte sind verloren.",y:"Alle (0 | y) bilden den Kern. Es gibt keinen eindeutigen Rückweg."},"y",
        {wrong:"Setze P(x, y) gleich (0 | 0). Welche Größe kannst du frei verändern?"})],
    hint:"Zwei Eingaben dürfen sich um jedes von null verschiedene Vielfache von e₂ unterscheiden.",
    solution:"P(e₂) = (0 | 0). Jeder Vektor (0 | y) verschwindet und nur solche Vektoren verschwinden. Zum Beispiel liefern (2 | −1) und (2 | 3) beide (2 | 0). Selbst auf der Bildachse hat jeder Punkt unendlich viele Urbilder. P ist nicht injektiv und damit nicht umkehrbar."}]},
  {title:"Beide Spalten sind sichtbar",question:"S(x, y) = (x + y, x + y). Beide Basisvektoren haben ein Bild ungleich null. Finde selbst einen Vektor w ≠ 0 im Kern und bestimme alle erreichbaren Punkte.",
    widget:example(S,"S",[1,1],"(1 | 1)","Zwei Basisrichtungen links, die Zielebene rechts.",
      "Die Eingaben mit x + y = 1 treffen (1 | 1). Alle Bildpunkte liegen auf der aufsteigenden Diagonalen.","meadow"),
    fields:[point("both","S(2 | 3)",S.apply([2,3]),{wrong:"Die Summe wird an beide Stellen geschrieben."}),
      witness("w","Dein Kernvektor",v=>{
        if(equalPair(v,[0,0]))return "Der Nullvektor liegt immer im Kern. Gesucht ist ein zweiter Vektor.";
        return equalPair(S.apply(v),[0,0])||"Die beiden Komponenten von w müssen sich gegenseitig aufheben.";
      }),
      choice("range","Bild und Kern von S",{all:"Das Bild ist die gesamte Ebene. Nur 0 liegt im Kern.",
        neg:"Bild und Kern sind beide die Gerade y = −x.",diag:"Bild sind alle (s | s), Kern alle (t | −t)."},"diag",
        {wrong:"Jedes Ergebnis hat gleiche Koordinaten. Prüfe auch, ob jedes Paar mit gleichen Koordinaten vorkommt."})],
    hint:"Vergleiche S(e₁) und S(e₂). Untersuche anschließend die Differenz e₁ − e₂.",
    solution:"S(2 | 3) = (5 | 5). S(w) = 0 gilt genau für w = (t | −t). Jedes Bild hat die Form (s | s) und S(s | 0) liefert es. Gleiche Spalten reichen für den Verlust einer ganzen Richtung aus."});
