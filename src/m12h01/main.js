import { observe } from "../../shared/math/stage/observe.js";
import { handles } from "../../shared/math/tasks/handles.js";
import { tilt } from "../../shared/math/models/tilt.js";
import { slateCube,cube,faceName } from "../../shared/math/scenes/slate-cube.js";

const render=slateCube(),read=({a=5,b=1,c=1})=>tilt(a,b,c);
observe({
  lead:"Zieh A, B oder C senkrecht an der Glaskante. Vom Schiefer siehst du nur den Teil seiner Ebene im Würfel. Links leuchtet der Schnitt mit dem Boden, rechts der mit der Wand durch B.",
  widget:handles({paper:"night",axes:"y",points:v=>read(v).anchors.map((P,i)=>{
    const at=cube.project(P);
    return {at,pick:(_,y)=>({["abc"[i]]:P[2]+(y-at[1])/cube.directions[2][1]})};
  }),controls:[5,1,1].map((start,i)=>({key:"abc"[i],label:"Höhe "+("ABC"[i]),min:0,max:6,start})),
  alt:"Drei Griffe bestimmen die Schieferfläche im Würfel.",
  describe:v=>{
    const w=read(v);
    return "Boden unten bei z = 0, "+faceName[w.floor.kind]+". Wand bei x = 6, "+faceName[w.wall.kind]+". Höhe über der vierten Bodenecke "+w.fourth+".";
  },
  paint({ctx,p,model}){render(ctx,p,read(model.positions));}}),
  comment(v){
    const w=read(v),[a,b,c]=w.anchors.map(q=>q[2]);
    if(w.floor.kind==="face")return "Die Platte liegt flach auf dem Boden. Boden und Schiefer haben hier die gesamte Fläche gemeinsam. Hebe nur A an und beobachte den verbleibenden Schnitt.";
    if(a===b&&b===c)return a===6?"Die Platte liegt an der Decke. Ihr Abstand zum Boden bleibt überall sechs Einheiten.":"Alle drei Höhen stimmen überein. Die Platte schwebt parallel zum Boden. Senke einen einzelnen Griff bis zum Anschlag.";
    if(w.wall.kind==="point")return "Die Wand und die Schieferplatte berühren sich nur in B. Die Schnittgerade der beiden unendlich großen Ebenen verläuft sonst außerhalb der Wand.";
    if(w.floor.kind==="point")return "Ein einziger Bodenpunkt leuchtet. Die Schnittgerade setzt sich außerhalb des Würfels fort. Welche Änderung macht ein Stück von ihr im Würfel sichtbar?";
    if(w.floor.kind==="segment"){
      if(w.fourth>=0)return "Eine ganze Kante liegt auf dem Boden. Die Platte kann um diese Kante kippen. Welchen Griff kannst du bewegen, ohne dass die Kante abhebt?";
      if(c===0)return "Die Strecke läuft durch C. Senke A auf die Höhe von B. Welche Kante liegt jetzt auf dem Boden?";
      return "Am Boden entsteht eine helle Strecke. An der vierten senkrechten Kante läge die Ebene noch "+(-w.fourth)+" unter dem Boden. Senke A langsam, bis nur ein Punkt leuchtet.";
    }
    if(w.fourth>6)return "Die Platte reicht durch die Decke. An der vierten Kante läge die Ebene bei Höhe "+w.fourth+". Senke B oder C, bis die Platte ganz in den Würfel passt.";
    return "Der Boden bleibt frei. Die vierte Höhe ergibt sich aus B + C − A = "+w.fourth+". Was geschieht am Boden, wenn diese Zahl auf null sinkt?";
  }
});
