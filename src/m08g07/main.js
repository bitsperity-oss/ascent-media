import { exercise } from "../../shared/math/tasks/exercise.js";
import { number,choice } from "../../shared/math/tasks/answer.js";
import { board } from "../../shared/math/tasks/board.js";
import { inspect } from "../../shared/math/models/inspect.js";
import { contacts } from "../../shared/math/models/thales.js";
import { rightMark } from "../../shared/math/view/angles.js";
import { dot,line,label } from "../../shared/math/view/draw.js";
import { frond } from "../../shared/math/material/botany.js";
import { layer } from "../../shared/math/view/surface.js";
import { straight } from "../../shared/math/view/construction.js";
const first={A:[290,200],B:[380,200]},second={A:[260,200],B:[470,200]};
const border=layer(760,400,ctx=>{
  for(const [x,y,a,l] of [[-25,154,1.21,245],[60,422,-1.69,209],[815,96,2.1,315],[765,245,2,183]])frond(ctx,x,y,l,a,l);
},1.6);
const bank=ctx=>ctx.drawImage(border,0,0,760,400);
const shore=board({base:first,paper:"tide",operations:["line","circle","cross"],
  alt:"Kreis um A. Uferpunkt B liegt 3 cm rechts von A. Zeichne die Tangente durch B.",
  offsets:{A:[-10,-30],B:[26,-25],C:[18,-25],D:[30,0],E:[30,0]},
  underlay({ctx,p,data}){
    bank(ctx);
    dot(ctx,...first.A,90,"#277f8430",p.ink,4);
    if(!data.items.length)label(ctx,"3 cm",333,235,{color:p.ink,size:25});
  },
  overlay({ctx,p,record}){
    if(!record.done)return;
    const {A,B}=first;
    const q=[B[0],B[1]-120];
    straight(ctx,B,q,p.ink,{width:5,dash:[]});
    rightMark(ctx,p,A,B,q,{weight:3});
  }});
const points=contacts(second.A,126,second.B);
const outside=board({base:second,unit:42,radii:[3,2.5,5],paper:"linen",operations:["radius","line","mid","cross","circle","segment"],
  alt:"Der Mittelpunkt A und der Außenpunkt B liegen 5 cm auseinander. Zeichne den Kreis von 3 cm Radius um A und beide Tangenten von B.",
  offsets:{A:[-25,25],B:[28,-20],C:[20,23],D:[-10,-30],E:[-10,30]},
  underlay({ctx,p,data}){
    bank(ctx);
    if(data.items.some(it=>it.op==="radius"&&it.x==="A"&&it.radius===126))dot(ctx,...second.A,126,"#277f8422");
    if(!data.items.length)label(ctx,"5 cm",365,238,{color:p.ink,size:27});
  },
  overlay({ctx,p,record}){
    if(!record.done)return;
    for(const t of points){
      line(ctx,[second.A,t],p.ink,3.8);
      straight(ctx,t,second.B,p.mark,{width:4,dash:[]});
      rightMark(ctx,p,second.A,t,second.B,{weight:3});
    }
  }});
exercise({decoration:false,lead:"Im Plan hat der Teich 3 cm Radius. Jeder gerade Weg soll das Ufer in genau einem Punkt berühren.",
 steps:[{tag:"Am Ufer",title:"Ein Weg durch den Uferpunkt",widget:shore,
    question:"A ist die Mitte. Konstruiere mit Kreisen und Geraden die Tangente in B. Der Teichrand dient hier nur als Hintergrund. Mit „Schneiden“ kannst du deine eigenen Linien schneiden.",
    fields:[number("angle","Winkel des Weges zum Radius AB",90,{unit:"°",wrong:"Wäre B vom Lotfuß verschieden, gäbe es einen zweiten Schnittpunkt."})],
    validate({steps=[]}){
      if(!inspect(first,steps).tangent(first.A,90,first.B))return "Die gesuchte Gerade muss durch B gehen und dort auf AB senkrecht stehen. Verlängere AB um ein gleich langes Stück.";
    },
    hint:"Zeichne die Gerade AB, dann den Kreis um B durch A. Schneide beide. Der neue Punkt sei C. Zeichne Kreise um A durch C und um C durch A. Schneide sie und verbinde ihre beiden Schnittpunkte durch eine Gerade.",
    solution:"Der Kreis um B liefert auf der Geraden einen zweiten Punkt C. B halbiert AC. Die beiden gleich großen Kreise um A und C liefern zwei Punkte der Mittelsenkrechten von AC. Diese verläuft durch B und steht senkrecht auf AB."},
  {tag:"Von außen",title:"Zwei Wege von derselben Stelle",widget:outside,
    question:"Jetzt ist B ein Außenpunkt mit AB = 5 cm. Zeichne um A den Teich mit 3 cm Radius. Konstruiere beide Berührpunkte und die zwei Geraden von B.",
    fields:[
      number("r","Radius des Thaleskreises über AB",2.5,{unit:"cm",wrong:"Hier ist der Durchmesser die ganze Strecke vom Zentrum A zum Außenpunkt B."}),
      choice("test","Für jeden Berührpunkt T muss gelten",{
        inside:"Der Winkel ATB misst 90° und AT = 3 cm.",
        mid:"Der Winkel TAB misst 90° und BT = 3 cm.",
        outside:"Der Winkel ABT misst 90° und AT = 2,5 cm."},"inside",{wrong:"Der rechte Winkel liegt dort, wo der Weg auf den Radius trifft."})],
    validate({steps=[]}){
      const g=inspect(second,steps,42),{A,B}=second;
      if(!g.circle(A,126))return "Lege zuerst den Teich mit 3 cm Radius um A an.";
      if(!points.every(q=>g.point(q)))return "Lege einen Kreis über AB als Durchmesser und schneide ihn mit dem Teichrand. Die Strecke AB zählt beim Schneiden erst als selbst gezeichnete Gerade.";
      const count=points.filter(q=>g.tangent(A,126,q,B)).length;
      if(count!==2)return count?"Eine Tangente stimmt. Ergänze die Gerade von B zum anderen Berührpunkt.":"Lege durch jeden Berührpunkt und B eine Gerade. Eine Strecke allein reicht nicht.";
    },
    hint:"Zeichne die Gerade AB und schneide sie mit der Mittelsenkrechten von AB. Ziehe um diesen Schnittpunkt den Kreis durch A. Schneide beide Kreise und ziehe von B aus die beiden Geraden.",
    solution:"Der Hilfskreis mit Radius 2,5 cm trifft den Teichrand zweimal. An jedem Schnittpunkt steht nach Thales der Radius des Teichs senkrecht auf der Verbindung zu B. Damit sind beide Geraden Tangenten."}],
  ending:"Die Umkehrung schließt weitere Lösungen aus. Jeder Berührpunkt müsste auf beiden Kreisen liegen."});
