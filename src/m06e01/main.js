import { bench } from "../../shared/math/stage/bench.js";
import { decimalLens,placeText } from "../../shared/math/models/decimal-lens.js";
import { millimetre } from "../../shared/math/scenes/millimetre.js";
import { clamp } from "../../shared/math/core/numbers.js";

const ruler=millimetre();
const locate=({part,tick})=>decimalLens(part,tick);
bench({aria:"Maßstab der Lupe",width:760,height:400,
  parameters:[
    {id:"part",label:"Abschnitt",min:0,max:9,value:3,format:n=>placeText(n,1)+" bis "+placeText(n+1,1)},
    {id:"tick",label:"Feine Schritte",min:0,max:10,value:6,format:n=>n+" von 10"}],
  views:["Lineal","Aufklappen","Einordnen"],travel:780,
  paint({ctx,m,model}){
    const q=locate(model),open=1-Math.abs(1-m.t);
    const caption=m.t===0?q.a+" cm bis "+q.b+" cm":q.index+"/100 cm = "+q.text+" cm";
    ruler.paint(ctx,q,{open,detail:clamp(m.t),caption,handles:true});
  },
  select({y,set,mode}){
    if(mode===1&&y>195)return u=>set("tick",ruler.step(u));
    if(y<=196)return u=>set("part",ruler.section(u));
  },
  effect(sound,from,to,seconds){
    sound.cue(to===1?"wing":"turn",{level:.59,pan:from===0?-.46:.48,to:to===0?-.5:.44});
    if(seconds>.34)sound.cue(to===1?"glint":"lock",{level:.47,delay:seconds-.23});
  },
  read(model,mode){
    const q=locate(model);
    const span=q.a+" bis "+q.b+" cm",amount=q.text+" cm";
    const title=mode===0?span:mode===1?"Deine Marke · "+amount:amount+" auf dem Lineal";
    const text=mode===0?"Oben siehst du einen Zentimeter. Schiebe die Lupe über die Skala. Klappe ihren Abstand auf.":
      mode===1?"Zieh den roten Punkt unten. Ein feiner Schritt misst 0,01 cm. Wo landet die Marke beim Einordnen?":
      q.index===100?"Zehn Zehntel ergeben einen ganzen Zentimeter. Beide Nullen hinter dem Komma ändern die Länge nicht.":
      q.index===0?"Das ist der Anfang der Skala. Setze die Marke vier feine Schritte weiter. Wo liegt dann 0,4 cm?":
      q.index%10===0?"Eine Grenze gehört zu zwei Ausschnitten. Schaffst du dieselbe Länge vom anderen Abschnitt aus?":
      "Der Abstand vom Nullpunkt beträgt "+q.index+" Hundertstelzentimeter. Verändere nur den Abschnitt. Wie weit springt die Marke?";
    const description="Ein Zentimeter in zehn Abschnitten. Lupe über "+span+". Die rote Marke steht "+q.step+
      (q.step===1?" feinen Schritt":" feine Schritte")+" vom linken Rand entfernt, bei "+amount+".";
    return {title,text,description};
  }
});
