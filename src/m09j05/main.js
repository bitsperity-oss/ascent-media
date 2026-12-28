import { exercise } from "../../shared/math/tasks/exercise.js";
import { number,choice } from "../../shared/math/tasks/answer.js";
import { collection } from "../../shared/math/tasks/collection.js";
import { specimen } from "../../shared/math/material/specimen.js";
import { label,box,dot } from "../../shared/math/view/draw.js";
import { regions } from "../../shared/math/models/overlap.js";
import { overlap } from "../../shared/math/view/overlap.js";

const items=Array.from({length:20},(_,i)=>i+1);
const red=i=>[1,3,5,7,9,10,14,16,19].includes(i),teeth=i=>[1,4,5,8,11,14,18,20].includes(i);
const both=i=>red(i)&&teeth(i),any=i=>red(i)||teeth(i);
const data=regions(20,items.filter(red).length,items.filter(teeth).length,items.filter(both).length);
const name=i=>"Blatt "+i+" · "+(red(i)?"rot":"grün")+", "+(teeth(i)?"gezackt":"glatt");
const position=i=>({x:84+(i-1)%5*148,y:70+Math.floor((i-1)/5)*127,w:143,h:123});
const choose=label=>collection({items,label,name,position,height:521,paper:"linen",
  paint({ctx,p,model}){
    for(const i of items){
      const {x,y}=position(i),on=model.selected.includes(i);
      box(ctx,x-69,y-59,138,118,on?"#dceade":"#fffaf1",13,on?p.ink:p.grid);
      specimen(ctx,x+9,y-9,50,{red:red(i),teeth:teeth(i),angle:-.55+.10*Math.sin(i*81)});
      labelNumber(ctx,p,i,x,y);
      if(on){
        dot(ctx,x+45,y+36,17,p.ink);
        tick(ctx,x+45,y+36);
      }
    }
  }});
const tick=(ctx,x,y)=>label(ctx,"✓",x,y,{size:23,color:"#fffbea"});
function labelNumber(ctx,p,i,x,y){
  label(ctx,i,x-48,y-37,{size:22,color:p.ink});
  label(ctx,red(i)?"R":"G",x-51,y+42,{size:22,weight:600,color:red(i)?"#96351c":"#245940"});
}
function validate(match){
  return ({picked=[]})=>{
    if(!picked.length)return "Tippe die passenden Blätter an.";
    const wrong=picked.find(i=>!match(i));
    if(wrong)return name(wrong)+". Prüfe, ob dieses Blatt die Bedingung erfüllt.";
    if(items.some(i=>match(i)&&!picked.includes(i)))return "Ein passendes Blatt fehlt noch. Prüfe jede Zeile und achte darauf, ob auch ein einzelnes Merkmal genügt.";
  };
}
exercise({decoration:false,lead:"Von 20 Blättern sind 9 rot (R), die übrigen grün (G). 8 haben einen gezackten Rand (Z). Du kannst jedes Blatt einzeln markieren und wieder abwählen.",
 steps:[{tag:"Schnitt",title:"Rot und gezackt",question:"Markiere genau die Blätter, auf die beides zutrifft. Das ist die Schnittmenge R ∩ Z. Wie viele rote Blätter sind danach noch unmarkiert?",
   widget:choose("Schnittmenge"),validate:validate(both),
   fields:[number("overlap","Beide Merkmale",data.both,{wrong:"Für den Schnitt muss das Blatt zugleich rot und gezackt sein."}),
    number("only","Nur rot",data.left,{wrong:"Ziehe den Schnitt von allen roten Blättern ab."})],
   hint:"Prüfe zuerst die Farbe. Betrachte dann den Rand jedes roten Blatts einzeln.",
   solution:"Die Blätter 1, 5 und 14 sind rot und gezackt. Genau 9 − 3 = 6 rote Blätter sind glatt."},
 {tag:"Vereinigung",title:"Rot oder gezackt oder beides",question:"Beginne mit einer leeren Auswahl. Markiere jedes Blatt, das mindestens ein Merkmal trägt. Warum wäre 9 + 8 als Anzahl zu groß?",
   widget:choose("Vereinigung"),validate:validate(any),
   fields:[number("union","Anzahl in R ∪ Z",data.union,{wrong:"Die drei Blätter im Schnitt sind in 9 und in 8 enthalten."}),
    choice("why","Beim Addieren zählt man …",{green:"alle grünen glatten Blätter zusätzlich.",twice:"jedes rot gezackte Blatt zweimal.",zero:"die Schnittmenge kein einziges Mal."},"twice",{wrong:"Verfolge Blatt 1 in der roten Liste und dann in der gezackten Liste."})],
   hint:"Auch das Blatt mit beiden Merkmalen gehört zur Vereinigung, aber nur einmal.",
   solution:"Die beiden Listen enthalten zusammen 17 Einträge. Drei kommen doppelt vor. Daher gehören 9 + 8 − 3 = 14 verschiedene Blätter zur Vereinigung."},
 {tag:"Gegenereignis",title:"Was fehlt im Bild?",question:"Die Kreise bilden die Anzahlen maßstäblich ab. Welche Blätter liegen außerhalb beider Kreise? Bestimme bei gleich wahrscheinlicher Auswahl den Anteil mit genau einem Merkmal.",
   paper:"meadow",alt:"Im Kreis R liegen 6 nur rote und 3 rot gezackte Blätter. Im Kreis Z liegen 3 rot gezackte und 5 nur gezackte Blätter. Insgesamt sind es 20.",
   paint({ctx,p,model}){
     overlap(ctx,p,data,{A:"rot",B:"gezackt",center:[380,192],h:244,mark:"both"});
     label(ctx,model.done?"außerhalb beider Kreise   6":"außerhalb beider Kreise   ?",380,361,{color:p.ink,size:27});
   },
   fields:[choice("out","Kein Merkmal",{both:"rot und gezackt",green:"grün und glatt",only:"grün und gezackt"},"green",{wrong:"Weder rot noch gezackt muss beides ausschließen."}),
     number("none","Anzahl ohne die beiden Merkmale",data.neither,{wrong:"Wie viele fehlen von der Vereinigung bis 20?"}),
     number("one","Wahrscheinlichkeit für genau eines als Bruch","11/20",{wrong:"Addiere beide äußeren Teile der Kreise ohne den Schnitt. Teile durch alle 20 Blätter."})],
   hint:"Genau ein Merkmal haben die nur roten und die nur gezackten Blätter. Das Gegenereignis zu mindestens einem ist kein einziges.",
   solution:"Sechs Blätter sind grün und glatt. Weitere sechs sind nur rot, fünf nur gezackt. Die Chance für genau ein Merkmal ist 11/20 = 55 %. Zur Kontrolle ergeben 6 + 3 + 5 + 6 zusammen 20."}]});
