import { exercise } from "../../shared/math/tasks/exercise.js";
import { tripleField } from "../../shared/math/tasks/triple.js";
import { choice,number } from "../../shared/math/tasks/answer.js";
import { spacePoints } from "../../shared/math/tasks/space-points.js";
import { pathInterval } from "../../shared/math/tasks/path-interval.js";
import { spaceLine } from "../../shared/math/models/space-line.js";
import { spaceFrame } from "../../shared/math/models/space-frame.js";
import { float3 } from "../../shared/math/models/triple.js";
import { lineWindow } from "../../shared/math/models/line-window.js";
import { path3 } from "../../shared/math/view/line-window.js";
import { axes3,planeGrid,spot3 } from "../../shared/math/view/space.js";
import { label,line } from "../../shared/math/view/draw.js";

const g=spaceLine([1,2,3],[1,1,1]);
const box=[[-3,2],[-2,3],[-1,4]];
const c=spaceFrame({box,pitch:.6,yaw:3.72,view:[40,45,680,316]});
const section=spaceFrame({box,pitch:.31,yaw:.75,view:[100,19,545,242]});
const names=["X","Y","Z"],walls=["yz","xz","xy"],cuts=names.map((_,i)=>g.trace(i));
const path=lineWindow(g,box),points=cuts.map(v=>float3(v.point));
const targets=names.map((name,i)=>({name,id:"q"+i,axis:i,fixed:0,offset:[12,-26]}));
function parallel({ctx,p}){
  for(const [i,x] of [203,560].entries()){
    const c=spaceFrame({view:[x-165,32,330,271],pitch:.55,yaw:2.4,box:[[0,4],[0,4],[0,4]]});
    planeGrid(ctx,p,c,2,{edge:p.other});
    axes3(ctx,p,c,{originName:"",size:21,ends:20});
    const h=spaceLine([0,1,i?0:2],[1,0,0]),w=lineWindow(h,c.box);
    if(!i)for(const t of [0,4])line(ctx,[c.project(w.at(t)),c.project([t,1,0])],p.ink,1.9,[5,6]);
    path3(ctx,c,w,p.mark,{width:6});
    label(ctx,i?"k(s) = (s | 1 | 0)":"h(s) = (s | 1 | 2)",x,357,{size:29,color:p.ink});
  }
}
exercise({decoration:false,
  lead:"g(t) = (1 | 2 | 3) + t·(1 | 1 | 1). Eine Koordinatenebene hat genau eine festgelegte Koordinate. Wo die Gerade eine solche Ebene in genau einem Punkt trifft, nennen wir diesen ihren Spurpunkt.",
  steps:[{tag:"Parameter",title:"Welche Koordinate verschwindet?",question:"Bestimme für jede Wand den Parameter des Durchstoßes. Der Buchstabe X, Y oder Z benennt die Koordinate, die an dieser Wand null sein muss.",
    paper:"meadow",alt:"Drei Ebenen. Die yz-Ebene hat x gleich null, die xz-Ebene hat y gleich null und die xy-Ebene hat z gleich null.",
    paint({ctx,p,model}){
      for(const i of [1,2,0])planeGrid(ctx,p,c,i,{fill:[p.mark,p.other,p.ink][i]+"19",edge:[p.mark,p.other,p.ink][i]});
      axes3(ctx,p,c,{originName:""});
      for(const [i,t] of ["1 + t","2 + t","3 + t"].entries()){
        label(ctx,walls[i],98,75+i*110,{size:31,color:p.ink,face:"Fraunces"});
        label(ctx,t+" = 0",98,114+i*110,{size:27,color:p.ink});
        if(model.done)spot3(ctx,p,c,points[i],{name:names[i],offset:[12,-26]});
      }
      if(model.done)path3(ctx,c,path,p.mark,{width:2.6});
    },
    fields:cuts.map(({t},i)=>number("t"+i,names[i]+" · t an der "+walls[i]+"-Ebene",String(t),{wrong:"Setze "+("xyz"[i])+" = "+(i+1)+" + t gleich null und löse nach t auf."})),
    hint:"Die Ebenennamen enthalten die beiden freien Koordinaten. Auf der yz-Ebene gilt also 1 + t = 0.",
    solution:"Für X ergibt sich t = −1, für Y t = −2, für Z t = −3. Setze nun jeden dieser Werte jeweils in alle drei Komponenten ein."},
    {tag:"Spuren",title:"Zeichne die Gerade über ihre Spuren",question:"Wechsle unten zwischen X, Y und Z. Tippe auf die passende Gitterstelle der gewählten Wand oder schreibe die Koordinaten direkt. Nutze der Reihe nach t = −1, −2 und −3. Zwei Punkte legen die Gerade fest. Der dritte prüft sie.",
      widget:spacePoints({frame:c,targets,axes:{originName:"",labels:false},
        alt:"Wechselnde Zeichenfläche für X bei x = 0, Y bei y = 0 oder Z bei z = 0. Die drei Eingaben zeichnen die Spurpunkte.",
        before({ctx,p,model},marks,active){
          label(ctx,walls[active]+"-Ebene",123,48,{color:p.ink,size:30});
          label(ctx,"xyz"[active]+" = 0",123,89,{color:p.mark,size:26});
          const valid=marks.filter(Boolean);
          if(model.done)path3(ctx,c,path,p.mark,{width:3.8});
          else if(valid.length>=2)line(ctx,valid.map(c.project),p.ink,2.4,[4,5]);
        }}),
      fields:cuts.map(({point},i)=>tripleField("q"+i,names[i]+" in der "+walls[i]+"-Ebene",point,{wrong:(q,j)=>i===j?"Auf dieser Wand muss genau dieser Eintrag null sein.":"Berechne "+("xyz"[j])+" = "+(j+1)+" + ("+String(cuts[i].t).replace("-","−")+")."})),
      hint:"Die drei Koordinaten sind 1 + t, 2 + t und 3 + t. Ein Schritt zurück vermindert jede Koordinate um eins.",
      solution:"X(0 | 1 | 2), Y(−1 | 0 | 1), Z(−2 | −1 | 0). Von Z nach Y und von Y nach X gehen wir um (1 | 1 | 1) weiter. Y ist also die Mitte von Z und X."},
    {tag:"Strecke",title:"Greife ein Stück heraus",question:"Markiere auf der gedrehten Geraden die Strecke zu −2 ≤ t ≤ 0. Verschiebe die beiden farbigen Punkte oder nutze die Regler. Gib auch den Endpunkt zum größeren Parameter an.",
      widget:pathInterval({frame:section,g,min:-4,max:1,initial:[-4,1],alt:"Parameterachse von minus vier bis eins unter einer gedrehten Ansicht. Die beiden Marken begrenzen die Strecke.",
        before({ctx,p}){
          planeGrid(ctx,p,section,2);
          axes3(ctx,p,section,{originName:"",ends:20,heads:7,size:20});
          for(const [i,q] of points.entries())spot3(ctx,p,section,q,{name:names[i],ink:p.ink,offset:i===0?[12,-22]:[-16,-24],r:6});
        }}),
      validate:({start=-4,stop=1})=>{
        if(start!==-2)return "Der kleinere Parameter gehört zum Durchstoß der xz-Ebene.";
        if(stop!==0)return "Die Strecke endet beim Stützpunkt, den du für t = 0 erreichst.";
      },
      fields:[tripleField("end","Endpunkt bei t = 0",g.A,{wrong:"Bei t = 0 fällt der Richtungsanteil weg."})],
      hint:"Verschiebe den Anfang auf Y. Der größere Parameter ist null. Beide Enden gehören dazu.",
      solution:"Die Strecke führt von Y(−1 | 0 | 1) über X(0 | 1 | 2) zum Stützpunkt (1 | 2 | 3). Z gehört zur Geraden, liegt aber außerhalb dieses Abschnitts."},
    {tag:"Grenzfall",title:"Kein einzelner Durchstich",question:"Haben h(s) = (s | 1 | 2) und k(s) = (s | 1 | 0) jeweils einen einzelnen Spurpunkt auf der xy-Ebene?",
      paper:"linen",paint:parallel,alt:"Die erste Gerade verläuft zwei Einheiten über der xy-Ebene. Bei der zweiten ist die Höhe für jeden Parameter null.",
      fields:[choice("case","Schnittmengen mit z = 0",{one:"Je ein Punkt bei s = 0.",none:"Beide haben keine gemeinsamen Punkte mit der Ebene.",all:"Bei h ist der Schnitt leer. Bei k ist es die ganze Gerade."},"all",{wrong:"Setze die Höhe jeder Geraden gleich null. Steckt s überhaupt in dieser Gleichung?"})],
      hint:"Die Gleichung 2 = 0 ist unmöglich. Für welche s gilt 0 = 0?",
      solution:"Bei h bleibt die Höhe zwei, bei k bleibt sie null. Die Gerade h verfehlt die Ebene, k liegt ganz darin. Ein einzelner Spurpunkt entsteht genau dann, wenn die betreffende Richtungskomponente ungleich null ist."}
  ]});
