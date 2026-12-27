import { observe } from "../../shared/math/stage/observe.js";
import { batches } from "../../shared/math/tasks/batches.js";
import { sampleShares } from "../../shared/math/models/sample-shares.js";
import { greenIslands } from "../../shared/math/scenes/green-islands.js";

const garden=greenIslands();
const draw=({n=8,p=60},count=12)=>sampleShares(n,p/100,count,{keep:true});
function report({rows,n,bins,count}){
  const k=rows.at(-1).k;
  return "Letzte Schale mit "+k+" von "+n+" Keimlingen. "+count+(count===1?" Schale insgesamt. ":" Schalen insgesamt. ")+
    "Schalen nach Keimzahl. "+bins.map((v,i)=>i+" ergibt "+v).join(". ")+".";
}
observe({lead:"Jeder Samen keimt unabhängig mit derselben Chance. Ein Zeichen pro Schale, das jüngste in Gold. Neue Bedingungen starten eine neue Reihe.",
  widget:batches({controls:[
    {key:"n",label:"Samen",min:4,max:12,start:8},
    {key:"p",label:"Chance",min:0,max:100,start:60,format:x=>x+" %"}],
    initial:12,restart:1,limit:60,duration:1.75,generate:draw,describe:report,
    actions:[{label:"Eine Schale",amount:1},{label:"Zwölf Schalen",amount:12}],
    alt:"Die letzte Schale und Stapel von links nach rechts.",paper:"dusk",paint:garden}),
  comment(v){
    const sample=draw(v,v.count),{p,n,rows,bins,count}=sample;
    const k=rows.at(-1).k;
    if(count===60)return "Alle 60 Schalen sind verteilt. Welche Keimzahl führt? Verändere die Chance und beobachte, wohin sich die Stapel verschieben.";
    if(p===0||p===1)return "Im Grenzfall landen alle Schalen bei "+k+" Keimlingen. Was muss sich ändern, damit die Schalen unterschiedlich ausfallen können?";
    if(count===1)return "Die erste Schale hat "+k+" Keimlinge. Wird die nächste genauso aussehen? Sammle mehr Schalen, ohne die Bedingungen zu ändern.";
    if(bins[k]===1)return "Die jüngste Schale steht ganz allein bei "+k+" Keimlingen. Was passiert mit ihrem Stapel, wenn du zwölf weitere Schalen aussäst?";
    return bins[k]+" Schalen mit je "+k+" Keimlingen. Kannst du vorhersagen, wie die Stapel bei anderer Samenzahl aussehen?";
  }});
