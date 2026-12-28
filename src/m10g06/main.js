import { shortTest } from "../../shared/math/tasks/short-test.js";
import { number } from "../../shared/math/tasks/answer.js";
import { maskCells } from "../../shared/math/tasks/condition.js";
import { contingency } from "../../shared/math/models/contingency.js";
import { fourFields } from "../../shared/math/view/contingency.js";

const days=contingency(100,20,25,15);
const walkers=contingency(80,40,30,24);
const percent=(id,name,n,wrong)=>number(id,name,n,{unit:"%",wrong});
shortTest({decoration:false,
 lead:"Von hundert Tagen sind zwanzig nass. An fünfzehn nassen und zehn trockenen Tagen ist es windig.",
 steps:[{title:"Welche Tage gehören in den Nenner?",question:"Decke mit einem Tipp auf die inneren Felder alle windstillen Tage ab. Erneutes Tippen deckt ein Feld wieder auf. Gib dann alle drei Anteile in Prozent an.",
  widget:maskCells({table:days,rows:["nass","trocken"],columns:["Wind","windstill"],unit:"Tage",paper:"tide",
    label:"Tippe auf die Felder, die du ausschließen willst. Die Auswahl ist umkehrbar."}),
  validate:({hidden=[]})=>{
    if(hidden.includes(0)||hidden.includes(2))return "Einige Windtage sind verdeckt. Für die Bedingung Wind müssen alle Windtage sichtbar bleiben.";
    if(hidden.length!==2)return "Decke beide Felder mit windstillen Tagen ab, die nassen und die trockenen.";
  },
  fields:[
    percent("wet","Nass unter den Windtagen",60,"Fünfzehn der sichtbaren Tage sind nass. Beziehe sie auf alle sichtbaren Tage."),
    percent("wind","Wind unter allen nassen Tagen",75,"Wechsle die Bezugsgruppe. Nutze die ursprüngliche Summe der nassen Zeile."),
    percent("overall","Nass unter allen Tagen",20,"Hier gibt es keine Bedingung. Nimm das ganze Wetterbuch als Grundlage.")],
  hint:"Bei „nass unter den Windtagen“ gilt Wind als bekannt. Die ersten beiden Brüche verwenden dieselben fünfzehn Tage, aber unterschiedliche Nenner.",
  solution:"Unter 15 + 10 = 25 Windtagen gibt es 15 nasse. Das sind 60 %. Unter 20 nassen Tagen gibt es 15 mit Wind, also 75 %. Insgesamt waren 20 von 100 Tagen nass, also 20 %."}]},
 {title:"Zwei Wege zum Gipfel",question:"Von 80 Wandernden kommen 40 über den Grat und die übrigen durchs Tal. Insgesamt tragen 30 eine rote Jacke, davon 24 auf dem Gratweg. Bestimme beide bedingten Anteile und den Gesamtanteil roter Jacken in Prozent.",
  paper:"linen",alt:"Vierzig auf dem Grat, vierzig im Tal. Von dreißig roten Jacken sind 24 auf dem Grat und sechs im Tal.",
  paint({ctx,p,model}){
    fourFields(ctx,p,walkers,{rows:["Grat","Tal"],columns:["rot","andere"],unit:"Personen",
      reveal:(i,j)=>model.done||i===0&&j!==1||i===2&&j!==1?1:0});
  },
  fields:[
    percent("ridge","Gratweg unter den roten Jacken",80,"Die dreißig Personen mit roter Jacke bilden die Bezugsgruppe."),
    percent("red","Rote Jacke unter den Leuten vom Gratweg",60,"Hier gehören vierzig Personen zur Gruppe."),
    percent("all","Rote Jacke unter allen",37.5,"Betrachte alle achtzig Personen und den Anteil der dreißig roten Jacken.")],
  hint:"Schreibe zuerst drei Brüche mit den Nennern 30, 40 und 80. Multipliziere jeden Bruch mit 100, um die Prozentzahl zu erhalten.",
  solution:"Über den Grat gingen 24/30 = 80 % der Personen mit roter Jacke. Unter den Leuten vom Gratweg trugen 24/40 = 60 % eine rote Jacke. Insgesamt waren es 30/80 = 37,5 %."});
