import { exercise } from "../../shared/math/tasks/exercise.js";
import { number,choice } from "../../shared/math/tasks/answer.js";
import { exponent } from "../../shared/math/models/powers.js";
import { notation,pow,parens,root,frac,tint } from "../../shared/math/view/notation.js";
import { frond } from "../../shared/math/material/botany.js";
import { line,group,dot } from "../../shared/math/view/draw.js";

const nested=exponent(2).raised(exponent(3));
const product=nested.times(exponent(1,2)),ratio=product.over(exponent(3));
const rule=(answer,wrong)=>choice("rule","Was machst du mit den Exponenten?",{plus:"Ich addiere.",minus:"Ich ziehe den zweiten vom ersten ab.",times:"Ich multipliziere."},answer,{wrong});
function branch(step){
  return {paper:"meadow",alt:[
    "Der Zähler ist (a²)³ mal Wurzel aus a, der Nenner ist a³. Im Fokus steht die verschachtelte Potenz.",
    "Im Zähler a hoch sechs mal Wurzel aus a, im Nenner a hoch drei.",
    "Der Quotient aus a hoch dreizehn Halbe und a hoch drei."
  ][step],paint({ctx,p,model}){
    group(ctx,{opacity:.78},()=>{
      frond(ctx,785,52,244,2.96,9);frond(ctx,-18,354,224,-.48,73);
    });
    const nested=pow(parens(pow("a",2)),3);
    const expression=[
      frac([tint(nested,p.mark),"·",root("a")],pow("a",3)),
      frac(tint([pow("a",6),"·",root("a")],p.mark),pow("a",3)),
      frac(pow("a",frac(13,2)),pow("a",tint(3,p.mark)))
    ][step];
    notation(ctx,p,expression,380,145,{size:75,height:210,width:470});
    line(ctx,[[288,258],[472,258]],p.ink,1.8);
    const solution=[pow("a",6),pow("a",frac(13,2)),[pow("a",frac(7,2)),"=",pow("a",3),"·",root("a")]][step];
    notation(ctx,p,model.done?solution:pow("a","?"),380,326,{size:55,height:109,ink:p.other});
    for(let i=0;i<3;i++)dot(ctx,628+i*35,319,8,i<=step?p.mark:p.paper,p.mark,2);
  }};
}

exercise({decoration:false,lead:"Wir arbeiten mit einer positiven Zahl a. Vereinfache den Bruch von innen nach außen. Der farbige Teil gehört zum nächsten Schritt.",
 steps:[
 {tag:"Klammer",title:"Wie oft steckt a in der Klammerpotenz?",question:"Betrachte nur (a²)³. Gib den Exponenten einer einzigen Potenz von a an.",
  ...branch(0),fields:[rule("times","Der äußere Exponent zählt die Gruppen. In jeder Gruppe steckt derselbe innere Exponent."),
    number("n","Exponent von (a²)³",String(nested.value),{wrong:"Schreibe a² dreimal als Faktor. Wie viele a sind das zusammen?"})],
  hint:"(a²)³ ist a² · a² · a².",
  solution:"Die Exponenten werden multipliziert. (a²)³ = a^(2 · 3) = a⁶."},
 {tag:"Produkt",title:"Was trägt die Wurzel bei?",question:"Schreibe √a als Potenz. Fasse dann den vollständigen Zähler a⁶ · √a zu einer einzigen Potenz zusammen.",
  ...branch(1),fields:[number("half","Exponent der Quadratwurzel", "1/2",{wrong:"Beim Quadrieren muss der Exponent wieder eins ergeben."}),
    rule("plus","Gleiche Basen werden miteinander multipliziert. Denke an die verbundenen Faktorenketten."),
    number("sum","Exponent des Zählers",String(product.value),{wrong:"Rechne in Halben. Sechs Ganze sind zwölf Halbe."})],
  hint:"Für a > 0 gilt √a = a^(1/2). Die Basis beider Faktoren ist a.",
  solution:"a⁶ · a^(1/2) = a^(6 + 1/2) = a^(13/2)."},
 {tag:"Bruch",title:"Was bleibt nach dem Kürzen?",question:"Teile durch a³. Finde den Exponenten des Ergebnisses und den ganzen Exponenten k für die Form aᵏ · √a. Prüfe deinen Term mit a = 4.",
  ...branch(2),fields:[rule("minus","Die drei Faktoren a im Nenner wirken wie drei Schritte zurück."),
    number("e","Exponent des gesamten Bruchs",String(ratio.value),{wrong:"Wandle die Drei im Nenner in Halbe um. Wie viel bleibt von dreizehn Halben?"}),
    number("k","k in aᵏ · √a",3,{wrong:"Löse vom Gesamtexponenten ein Halb für die Wurzel ab."}),
    number("value","Wert des Terms bei a = 4",128,{wrong:"Setze 4 für a ein. Die positive Quadratwurzel aus vier ist zwei."})],
  hint:"13/2 − 3 = 13/2 − 6/2. Spalte dann die ganze Zahl vor dem letzten Halb ab.",
  solution:"Die Regel für Quotienten ergibt 13/2 − 3 = 7/2 = 3 + 1/2. Damit ist der Bruch a³ · √a. Für a = 4 sind das 64 · 2 = 128."}],
 ending:"Du kannst schon am Anfang a⁶ durch a³ teilen. Der Wurzelfaktor bleibt dann stehen. Derselbe Term entsteht mit weniger Zwischenschritten."});
