import { exercise } from "../../shared/math/tasks/exercise.js";
import { number,choice,writing } from "../../shared/math/tasks/answer.js";
import { reveal } from "../../shared/math/tasks/reveal.js";
import { lakeStaves } from "../../shared/math/scenes/lake-staves.js";
import { signed } from "../../shared/math/view/walk.js";
import { label,box,line } from "../../shared/math/view/draw.js";
import { mix } from "../../shared/math/core/numbers.js";

const two=lakeStaves({offset:4}),raised=lakeStaves({offset:2});
const cm=(id,title,answer,wrong)=>number(id,title,answer,{unit:"cm",wrong});
function reading(title,from,to,hidden,alt,explain,endTitle=title,moved=false){
  return reveal({duration:5,requireAnswer:true,alt,explain,
    paint({ctx,m,model}){
      const u=model.show?m.range(.22,2.52):0;
      const change=moved&&u>=.57;
      const scene=change?raised:two;
      const value=mix(from,to,u);
      const left=hidden==="A"&&u<1,right=hidden==="B"&&u<1;
      scene(ctx,value,m.reduced?0:m.t,{left,right});
      const ink="#0e353d",cream="#ffefc2";
      box(ctx,228,23,294,141,ink,13,cream);
      label(ctx,change?"B höher befestigt":u===1?endTitle:title,375,57,{size:31,color:cream,max:264});
      for(let i=0;i<2;i++){
        const reading=i?value+(change?2:4):value;
        const text=(i?right:left)?"?":u>0&&u<1&&from!==to?"…":signed(reading);
        label(ctx,(i?"B    ":"A    ")+text+" cm",375,98+42*i,{size:32,color:i?"#ffc873":"#f4f9ea"});
      }
      if(u===1){
        const y=change?250:298;
        for(const [a,b,v] of [[201,348,202],[401,550,y]])line(ctx,[[a,v],[b,v]],cream,4,[9,8]);
        line(ctx,[[348,202],[375,202],[375,y],[401,y]],ink,5);
        box(ctx,295,312,160,63,ink,8,cream);
        label(ctx,(change?"2":"4")+" cm",375,345,{color:cream,size:35});
      }
    }});
}

exercise({decoration:false,steps:[
  {title:"Eine einzige gemeinsame Zeile",tag:"Nullmarken",
    question:"Die beiden senkrechten Latten messen dasselbe ruhige Wasser in Zentimetern. Beide Zahlenreihen steigen nach oben. Am Morgen stand im Buch A = −2 cm und B = +2 cm. Wie rechnest du A in B um? Welche Nullmarke ist tiefer?",
    widget:reading("Morgen",-2,-2,"B","An der linken Latte A steht das Wasser bei minus zwei Zentimetern. Rechts auf B fehlt die Beschriftung.",
      "Am selben Wasserspiegel liegt die Null von A zwei Zentimeter darüber, die von B zwei Zentimeter darunter."),
    fields:[cm("gap","Zahl, die du zu A addierst, um B zu erhalten",4,"Rechne in der Reihenfolge B minus A. Von −2 bis null und dann von null bis +2."),
      choice("lower","Tiefer gelegene Nullmarke",{a:"A",b:"B",tie:"Beide gleich hoch"},"b",
        {wrong:"Bei +2 steht das Wasser zwei Zentimeter über der Null dieser Latte. Wo liegt dann diese Null?"})],
    hint:"Zeige zuerst, wo die Null von A im Vergleich zum Wasserspiegel liegt. Suche dann die Null, zu der das Wasser zwei Zentimeter höher steht.",
    solution:"B zeigt 2 − (−2) = 4 cm mehr als A. Die Null von B liegt 4 cm tiefer. Je tiefer der Nullpunkt, desto größer die Zahl am selben Wasserspiegel. Solange beide Latten fest bleiben, gilt B = A + 4 cm."},
  {title:"Der Anstieg bis Mittag",tag:"Vorwärts",
    question:"Am Morgen zeigte A −2 cm und B +2 cm. Mittags zeigt A nun +3,5 cm. Welche Zahl müsste zur gleichen Zeit bei B stehen? Wie stark ist das Wasser seit dem Morgen gestiegen?",
    widget:reading("Morgen",-2,3.5,"B","Die Morgenmessung zum Vergleich. Auf A stand das Wasser bei minus zwei Zentimetern.",
      "Die Wasserlinie steigt um fünfeinhalb Zentimeter. Mittags zeigt A plus dreieinhalb und B plus siebeneinhalb Zentimeter.","Mittag"),
    fields:[cm("noon","B am Mittag","7,5","Der Abstand der beiden Nullmarken bleibt vier Zentimeter. B zeigt mehr an als A."),
      cm("rise","Anstieg seit dem Morgen","5,5","Vergleiche zwei Werte derselben Latte. Von −2 bis zur Null sind es schon zwei Zentimeter.")],
    hint:"Zeichne zwei Spalten. Der Sprung von der linken Spalte zur rechten ist etwas anderes als der Sprung von morgens zu mittags.",
    solution:"B zeigt 3,5 + 4 = 7,5 cm. Bei A beträgt der Anstieg 3,5 − (−2) = 5,5 cm. Bei B erhältst du 7,5 − 2 = 5,5 cm. Die gleiche Wasserlinie steigt an beiden Latten gleich weit."},
  {title:"Ein Wert fehlt links",tag:"Rückwärts",
    question:"Mittags standen +3,5 cm bei A und +7,5 cm bei B. Am Abend zeigt B −1 cm. Beide Latten stehen noch fest. Ergänze A und bestimme die Änderung seit Mittag mit Vorzeichen.",
    widget:reading("Mittag",3.5,-5,"A","Die Mittagsmessung auf B liegt bei plus siebeneinhalb Zentimetern. Die Beschriftung auf A ist verdeckt.",
      "Die Wasserlinie sinkt um achteinhalb Zentimeter. A zeigt minus fünf, B minus einen Zentimeter.","Abend"),
    fields:[cm("evening","A am Abend",-5,"Um von B zu A zu gelangen, ziehst du vom B-Wert vier ab."),
      cm("fall","Änderung von Mittag bis Abend","-8,5","Endwert minus Startwert. Ein Sinken hat ein negatives Vorzeichen."),
      choice("same","Warum liefern beide Latten dieselbe Änderung?",{
        positive:"Die beiden Messwerte sind abends negativ.",
        cancel:"Zu beiden Werten von A kommen für B jeweils 4 cm dazu. Beim Abziehen fällt der Zusatz wieder weg.",
        zero:"Beide Latten haben denselben Nullpunkt."},"cancel",{wrong:"Setze bei B an beiden Zeitpunkten die Werte von A plus vier ein."})],
    hint:"Mit B kannst du die Änderung direkt ausrechnen. Mit A kannst du sie unabhängig prüfen.",
    solution:"A zeigt −1 − 4 = −5 cm. Auf B rechnen wir −1 − 7,5 = −8,5 cm, auf A dagegen −5 − 3,5 = −8,5 cm. Beide Werte einer Latte um dieselbe Zahl zu verschieben ändert ihre Differenz nicht."},
  {title:"Ein Nagel weiter oben",tag:"Grenze",
    question:"Nach der Abendmessung wird Latte B genau 2 cm höher befestigt. Das Wasser bewegt sich dabei nicht. Vorher standen A bei −5 cm und B bei −1 cm. Was liest du jetzt bei B? Erkläre, ob man den neuen Wert einfach mit dem von mittags vergleichen darf.",
    widget:reading("Abend",-5,-5,"","Bei ruhigem Wasser zeigt A minus fünf, B minus einen Zentimeter.",
      "Nach dem Versetzen der Skala bleibt die Wasserlinie fest. Die Null von B rückt zwei Zentimeter näher an die Null von A.","Abend",true),
    fields:[cm("lift","B nach dem Umhängen",-3,"Wenn die Null nach oben rückt, liegt das Wasser weiter unter ihr. Die Ablesung wird kleiner."),
      writing("reason","Was würde der Vergleich mit den +7,5 cm vom Mittag vortäuschen? Wie kannst du ihn berichtigen?")],
    hint:"Halte einen Finger an eine Stelle neben einem Lineal. Schiebe das Lineal nach oben. Beobachte die Zahl neben dem Finger. Auf der Latte steigen die Zahlen nach oben.",
    criteria:["Ich habe die unveränderte Wasserlinie und die Verschiebung der Nullmarke unterschieden.",
      "Ich habe die scheinbare Änderung von Mittag bis Abend mit der tatsächlichen verglichen.",
      "Ich habe erklärt, wie ich beide Messungen auf den gleichen Nullpunkt beziehe."],
    solution:"B zeigt jetzt −3 cm. Der direkte Vergleich −3 − 7,5 = −10,5 cm täuscht 2 cm zusätzliches Sinken vor. Zum Umrechnen auf die alte Skala addiere ich beim Abendwert 2 cm. Dann erhalte ich wieder −1 − 7,5 = −8,5 cm. Ebenso kann ich beide Werte auf A beziehen."}
],ending:"Ein Stand braucht eine Bezugsmarke. Eine Änderung ist an verschiedenen Latten gleich, wenn ihre Einheiten und Richtungen übereinstimmen und jede Latte an ihrem Platz bleibt."});
