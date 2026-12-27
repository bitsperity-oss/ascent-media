import { exercise } from "../../shared/math/tasks/exercise.js";
import { number,choice,writing } from "../../shared/math/tasks/answer.js";
import { whole } from "../../shared/math/tasks/natural.js";
import { divisor } from "../../shared/math/models/groups.js";
import { line,label,box } from "../../shared/math/view/draw.js";
import { ruler } from "../../shared/math/view/lengths.js";

function trial({ctx,p,model}){
  const a=whole(model.values.a,2,60),b=whole(model.values.b,2,60);
  const d=whole(model.values.d,1,60)??2;
  const u=578/Math.max(a??6,b??10,6);
  for(const [j,n] of [a??6,b??10].entries()){
    const y=95+112*j;
    ruler(ctx,p,{x:65,y,unit:u,value:n,text:n,h:75,part:d,inside:false,fill:j?p.soft:p.glow});
    if(n%d){
      const x=65+Math.floor(n/d)*d*u;
      line(ctx,[[x,y+42],[65+n*u,y+42]],p.mark,6);
    }
  }
  const msg=!a||!b?"Fülle beide Zahlenfelder":a%d||b%d?"Rest am Rand":"Beide teilbar durch "+d;
  label(ctx,msg,380,327,{size:35,color:p.ink,face:"Fraunces"});
}
function even(key,text){
  return number(key,text,0,{check:s=>{
    const n=whole(s,2,60);
    return n&&n%2===0||"Wähle eine gerade ganze Zahl von 2 bis 60.";}});
}
function claims({ctx,p}){
  for(const [i,t] of ["2 teilt beide Zahlen","2 ist der größte Teiler beider Zahlen"].entries()){
    const y=56+i*171;
    box(ctx,44,y,672,113,i?p.glow:p.soft,22,p.ink);
    label(ctx,t,380,y+57,{face:"Fraunces",size:34,color:p.ink,max:622});
  }
  label(ctx,"?",380,197,{color:p.mark,size:40});
}
exercise({decoration:false,lead:"Behauptung · Zwei gerade Zahlen haben immer den größten gemeinsamen Teiler 2.",
 steps:[
   {tag:"Widerlegen",title:"Finde deinen Gegenfall",question:"Gib zwei gerade Zahlen von 2 bis 60 ein, für die die Behauptung falsch ist. Bestimme ihren tatsächlichen ggT.",
    paint:trial,paper:"meadow",alt:"Zwei Streifen zeigen deine Anzahlen in Abschnitten des gewählten Teilers. Anfangs sieht man 6 und 10.",
    fields:[even("a","Erste Zahl"),even("b","Zweite Zahl"),
      number("d","Größter gemeinsamer Teiler",0,{check:(s,v)=>{
        const a=whole(v.a,2,60),b=whole(v.b,2,60),d=whole(s);
        if(!a||!b||a%2||b%2)return "Prüfe zuerst, ob beide Zahlen den Voraussetzungen genügen.";
        if(!d||a%d||b%d)return "Teile beide Zahlen durch deinen Vorschlag. Bei wenigstens einer bleibt ein Rest oder der Teiler ist nicht zulässig.";
        if(d!==divisor(a,b))return "Ein gemeinsamer Teiler ist gefunden. Suche noch einen größeren.";
        if(d===2)return "Deine Rechnung stimmt. Dieses Paar bestätigt die Behauptung. Suche ein Paar, bei dem eine größere gerade Zahl beide teilt.";
        return true;
      }})],
    hint:"Wähle zwei verschiedene Vielfache von vier. Kann 2 dann noch der größte Teiler sein?",
    solution:"Ein mögliches Paar ist 8 und 12. Beide Zahlen sind gerade und durch 4 teilbar. Ihr Unterschied ist 4, also kann kein größerer gemeinsamer Teiler existieren. Andere passende Paare sind ebenso gültig."},
   {tag:"Begründen",title:"Was genau ist widerlegt?",question:"Prüfe die Wörter „immer“ und „größter“. Erkläre an deinem Paar, weshalb ein einziger Fall genügt.",
    paint:claims,paper:"linen",alt:"Zwei verschiedene Aussagen. Zwei teilt beide Zahlen. Zwei ist ihr größter gemeinsamer Teiler.",
    fields:[choice("true","Welche Aussage bleibt für alle geraden Zahlen richtig?",{
      divides:"Die 2 ist ein gemeinsamer Teiler.",max:"Die 2 ist der größte gemeinsame Teiler.",none:"Die 2 kann kein gemeinsamer Teiler sein."},"divides",
      {wrong:"Gerade heißt durch zwei teilbar. Das Wort „größter“ ist eine zusätzliche Forderung."}),writing("why","Meine Begründung")],
    hint:"„Immer“ schließt dein Paar ein. Was müsste für dein Beispiel gelten, wenn die Behauptung stimmen würde?",
    solution:"Die Behauptung spricht über alle geraden Zahlenpaare, also beispielsweise auch über 8 und 12. Weil schon 4 beide teilt und größer ist als 2, ist sie falsch. Ein einziges zulässiges Gegenbeispiel genügt.",
    criteria:["Ich nenne ein Paar gerader Zahlen und einen gemeinsamen Teiler größer als zwei.","Ich erkläre, weshalb die Behauptung auch für genau dieses Paar gelten müsste."]}],
 ending:"Eine kleine Änderung rettet die Regel. Zwei gerade positive Zahlen haben immer einen gemeinsamen Teiler von mindestens zwei."});
