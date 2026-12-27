import { exercise } from "../../shared/math/tasks/exercise.js";
import { choice } from "../../shared/math/tasks/answer.js";
import { handles } from "../../shared/math/tasks/handles.js";
import { afterAnswer } from "../../shared/math/tasks/after-answer.js";
import { reciprocal } from "../../shared/math/models/reciprocal.js";
import { plane } from "../../shared/math/models/plane.js";
import { guides,hyperbola } from "../../shared/math/view/reciprocal.js";
import { coordinateWindow } from "../../shared/math/view/system.js";
import { dot,line,label } from "../../shared/math/view/draw.js";

const g=plane([-4,8],[-6,8],[66,42,610,324]),f=reciprocal(6,2,1);
const control=(key,label,min,max,start)=>({key,label,min,max,start});
function knob(ctx,p,loc,name){
  dot(ctx,...loc,19,p.other+"28");
  dot(ctx,...loc,10,p.glow,p.ink,3);
  label(ctx,name,loc[0]+22,loc[1]+(loc[1]<77?25:-19),{color:p.ink,size:22});
}
const find=handles({paper:"linen",
  controls:[control("h","Senkrechte x =",-4,8,-2),control("v","Waagerechte y =",-6,8,4)],
  alt:"Verschiebe die beiden Hilfslinien im Koordinatensystem. X und Y sind ihre Griffe.",
  describe:({h,v})=>"Senkrecht bei x gleich "+h+", waagerecht bei y gleich "+v+".",
  points:({h,v})=>[
    {at:g.point(h,6),pick:x=>({h:g.model(x,0)[0]})},
    {at:g.point(6,v),pick:(x,y)=>({v:g.model(0,y)[1]})}],
  paint({ctx,p,model}){
    const {h,v}=model.positions;
    coordinateWindow(ctx,p,g,{dy:2});
    guides(ctx,p,g,h,v);
    knob(ctx,p,g.point(h,6),"X");knob(ctx,p,g.point(6,v),"Y");
  }});
const inputs=[control("ax","A · x",-4,1,-1),control("ay","A · y",-6,8,-3),
  control("bx","B · x",3,8,6),control("by","B · y",-6,8,2)];
const read=v=>inputs.map(c=>v[c.key]??c.start);
function coords(v){
  const [a,b,c,d]=read(v);
  return [[a,b],[c,d]];
}
const build=afterAnswer(handles,{paper:"tide",duration:2.9,controls:inputs,
  alt:"Setze einen Punkt links und einen rechts von x gleich 2. Die gestrichelten Geraden liegen bei x gleich 2 und y gleich 1.",
  describe:v=>coords(v).map(([x,y],i)=>(i?"B":"A")+" bei "+x+" und "+y).join(". "),
  points:v=>coords(v).map(([x,y],i)=>({at:g.point(x,y),pick:(u,w)=>{
    const [a,b]=g.model(u,w);
    return i?{bx:a,by:b}:{ax:a,ay:b};
  }})),
  paint({ctx,p,m,model}){
    coordinateWindow(ctx,p,g,{dy:2});
    guides(ctx,p,g,f.h,f.v);
    const t=m.range(0,2.4);
    if(t)hyperbola(ctx,p,g,f,{left:t,right:t});
    for(const [i,[x,y]] of coords(model.positions).entries()){
      const P=g.point(x,y);
      line(ctx,[g.point(x,f.v),P,g.point(f.h,y)],p.other,1.8,[5,6]);
      knob(ctx,p,P,i?"B":"A");
    }
  }});
exercise({decoration:false,lead:"Wir zeichnen y = 6/(x − 2) + 1. Die Klammer steht ganz im Nenner. Die letzte Eins kommt erst nach der Division hinzu.",
  steps:[
    {tag:"Hilfslinien",title:"Wohin wandern die Asymptoten?",
      question:"Verschiebe X und Y an die Stellen, denen sich die Äste annähern. Du kannst beide Linien auch mit den Reglern einstellen. Begründe die senkrechte Grenze.",
      widget:find,validate:({h=-2,v=4})=>{
        if(h!==f.h)return "Die senkrechte Gerade gehört dorthin, wo der Nenner zu null wird.";
        if(v!==f.v)return "Für sehr große x wird der Bruch sehr klein. Welcher Summand bleibt fast allein übrig?";
      },
      fields:[choice("why","Warum fehlt eine Eingabe?",{zero:"Der Zähler wird dort null.",den:"Der Nenner wird dort null.",neg:"Negative Ergebnisse sind verboten."},"den",{wrong:"Der Zähler bleibt 6. Welche Rechenoperation ist für einen Wert von x unmöglich?"})],
      hint:"Die Grundform y = 6/x hat die beiden Achsen als Asymptoten. Das Minus im Nenner verschiebt die Kurve nach rechts. Das Plus außerhalb hebt sie an.",
      solution:"Bei x = 2 ist der Nenner null. Die senkrechte Asymptote ist x = 2. Für betragsmäßig große x nähert sich 6/(x − 2) der Zahl null. Die waagerechte Asymptote ist y = 1."},
    {tag:"Äste",title:"Baue die Kurve aus zwei Punkten",
      question:"Setze einen Punkt A links und einen Punkt B rechts von x = 2. Wähle ganzzahlige Koordinaten. Die gestrichelten Linien und die vorgegebene Funktionsform helfen beim Zeichnen.",
      widget:build,validate:values=>{
        for(const [i,[x,y]] of coords(values).entries()){
          if((x-2)*(y-1)!==6)return "Prüfe Punkt "+(i?"B":"A")+". Bei x = "+x+" ist der Nenner "+(x-2)+". Teile 6 durch diesen Wert und addiere dann 1.";
        }
      },
      fields:[choice("height","Können wir genau y = 1 erreichen?",{yes:"Ja, bei x = 2.",never:"Nein, 6 geteilt durch eine zulässige Zahl ergibt nie null.",start:"Ja, bei x = 0."},"never",{wrong:"Für den Wert 1 müsste der Bruch allein null ergeben. Kann das bei Zähler 6 geschehen?"})],
      hint:"Probiere als Nenner −1 und +1 oder −2 und +2. Jedes richtige Paar erfüllt (x − 2) · (y − 1) = 6.",
      solution:"Zum Beispiel ergibt x = 1 den Wert −6 + 1 = −5 und x = 3 den Wert 6 + 1 = 7. Auch (0 | −2) und (5 | 3) passen. Kein Punkt hat die Höhe 1."}],
  ending:"Das Zentrum der Hyperbel liegt bei (2 | 1). Die Hilfslinien kreuzen sich dort. Der Punkt selbst gehört zu keinem der beiden Äste."});
