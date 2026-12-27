import { exercise } from "../../shared/math/tasks/exercise.js";
import { number } from "../../shared/math/tasks/answer.js";
import { point,coordinates } from "../../shared/math/tasks/coordinates.js";
import { plane } from "../../shared/math/models/plane.js";
import { dilation } from "../../shared/math/models/similarity.js";
import { group,dot,polygon,label,line } from "../../shared/math/view/draw.js";
import { vertex } from "../../shared/math/view/construction.js";

const tri=[[2,0],[0,4],[2,4]];
function task(k){
  const pos=k>0;
  const grid=pos?plane([-3,8],[-1,9],[60,42,640,306],true):plane([-5,5],[-3,5],[60,42,640,306],true);
  const title=pos?"Doppelt so weit":"Hinter dem Ursprung";
  const factor=pos?"2":"−½";
  const targets=["A","B","C"].map((id,i)=>({id,name:id+"′",offset:(pos?[[23,-19],[-21,-8],[27,-5]]:[[-19,-18],[21,0],[-26,0]])[i]}));
  const image=tri.map(dilation([0,0],k));
  const origin=grid.point(0,0);
  return {tag:"k = "+factor,title,
    question:"Strecke A(2 | 0), B(0 | 4), C(2 | 4) vom Ursprung aus mit k = "+factor+". Wähle den Bildpunkt und tippe ins Raster oder gib x | y ein. Bestimme auch die Länge der Seite A′C′.",
    widget:coordinates({grid,targets,connect:"closed",paper:pos?"linen":"tide",
      alt:"Koordinatensystem. A liegt bei 2 und 0, B bei 0 und 4, C bei 2 und 4. Das Streckzentrum ist der Ursprung.",
      underlay({ctx,p,model}){
        const points=tri.map(q=>grid.point(...q));
        if(model.assisted||model.done){
          for(let i=0;i<3;i++){
            const start=pos?origin:points[i];
            line(ctx,[start,grid.point(...image[i])],p.ink,2.4,[7,6]);
          }
        }
        polygon(ctx,points,p.other+"22",p.other,3.8);
        for(const [i,q] of points.entries())vertex(ctx,p,q,"ABC"[i],{ink:p.other,offset:[[16,15],[-19,-11],[21,-16]][i]});
        dot(ctx,...origin,5,p.ink);
        label(ctx,"O",origin[0]-15,origin[1]+16,{size:20,color:p.ink});
        group(ctx,{x:pos?98:103,y:109},()=>{
          label(ctx,"k",0,0,{size:25,color:p.ink});
          label(ctx,factor,0,45,{size:37,color:p.mark,face:"Fraunces"});
        });
      }}),
    fields:[...targets.map(({id,name},i)=>point(id,name,image[i],{wrong:(_,j)=>{
      const x=tri[i][j];
      if(!x)return "Die "+(j?"y":"x")+"-Koordinate ist 0. Auch nach der Multiplikation bleibt sie 0.";
      return "Prüfe "+(j?"y":"x")+" für "+name+". Multipliziere "+x+" mit "+factor+".";
    }})),number("length","Länge A′C′",4*Math.abs(k),{unit:"LE",wrong:"AC ist 4 Einheiten lang. Der Betrag des Streckfaktors bestimmt die neue Länge."})],
    hint:"Vom Ursprung aus multiplizierst du beide Koordinaten einzeln mit k. Ein negatives k kehrt die Richtung zum Bildpunkt um.",
    solution:pos?"A′(4 | 0), B′(0 | 8), C′(4 | 8). Alle Wege vom Zentrum werden doppelt so lang. Aus AC mit 4 LE wird A′C′ mit 8 LE.":"A′(−1 | 0), B′(0 | −2), C′(−1 | −2). Das Minus dreht die Richtung um 180°. Jede Länge wird halbiert. A′C′ misst 2 LE."};
}
exercise({decoration:false,lead:"Eine zentrische Streckung mit Faktor k ≠ 0 vervielfacht den gerichteten Weg vom Zentrum zu jedem Punkt mit k.",
  steps:[task(2),task(-.5)],ending:"Ein negativer Faktor ergibt positive Längen. Das ganze Dreieck wird zusätzlich um eine halbe Drehung versetzt."});
