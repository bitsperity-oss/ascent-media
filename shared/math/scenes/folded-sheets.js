import { forestTable } from "../material/bark.js";
import { paperFold } from "../view/fold.js";
import { group,label,line,dot,polygon,box } from "../view/draw.js";
import { wedge } from "../view/angles.js";
import { segmentMarks } from "../view/geometry.js";
import { corner,deg,rotate,reflect } from "../models/geometry.js";
import { distance,interpolate } from "../models/plane.js";

const ink="#133b34",gold="#ffcb64",cream="#fff6d8",red="#a63218",blue="#135858";
function point(ctx,a,i,color=ink){
  const [x,y]=a;
  dot(ctx,x,y,8,gold,ink,3);
  label(ctx,"ABCD"[i],x+(x<380?-29:29),y,{size:31,color,halo:cream});
}
export function foldedSheets(){
  const table=forestTable();
  function pad(ctx){
    table(ctx);
    box(ctx,19,14,722,371,cream,12,ink);
  }
  function diagonal(square){
    const u=square?127:148,v=square?127:81;
    const A=[380-u,200+v],B=[380+u,200+v],C=[380+u,200-v],D=[380-u,200-v];
    const hit=distance(reflect(A,C)(B),D)<1e-6;
    return {duration:5.7,
      alt:(square?"Quadrat":"Breites Rechteck")+". A unten links, B unten rechts, C oben rechts, D oben links. Zwei Mittellinien und beide Diagonalen sind eingezeichnet.",
      explain:hit?"Beim Falten an AC trifft B genau D.":"Beim Falten an AC verfehlt B die Ecke D.",
      paint({ctx,m,model}){
        pad(ctx);
        const t=model.show?m.range(.75,3.8):0;
        polygon(ctx,[A,B,C,D],"#b5d5ba",ink,3.7);
        group(ctx,{opacity:1-t},()=>{
          for(const [a,b] of [[[380,41],[380,359]],[[138,200],[621,200]],[B,D]])line(ctx,[a,b],blue,3.6,[9,8]);
        });
        if(model.show){
          paperFold(ctx,A,C,t,()=>{
            polygon(ctx,[A,B,C],"#f2b94bbe",red,3);
            dot(ctx,...B,11,red,ink,2.4);
          },{lift:[.08,-.075]});
        }
        line(ctx,[A,C],red,4,[9,8]);
        for(const [i,p] of [A,B,C,D].entries())point(ctx,p,i);
        if(t===1){
          const q=reflect(A,C)(B);
          dot(ctx,...q,15,null,red,4.4);
          if(!hit)label(ctx,"B′",q[0]+37,q[1],{size:29,color:red});
          label(ctx,hit?"trifft":"verfehlt",631,74,{color:red,size:32});
          label(ctx,"D",631,117,{color:red,size:33});
        }
      }};
  }
  const pts=[[220,260],[460,260],[540,140],[300,140]];
  const [A,B,C,D]=pts,Z=interpolate(A,C,.5);
  const tilt=Math.round(deg(corner(C,Z,B).size));
  const stone={duration:5.4,
    alt:"Die Diagonalen des schiefen Parallelogramms sind unterschiedlich lang. Sie schneiden sich unter rund "+tilt+" Grad und halbieren einander in Z.",
    explain:"Nach einer halben Drehung um Z trifft jede Ecke genau die gegenüberliegende.",
    paint({ctx,p,m,model}){
      pad(ctx);
      const k=model.show?m.range(.5,3.5):0;
      polygon(ctx,pts,"#b5d5ba",ink,4);
      line(ctx,[A,C],blue,4.5);line(ctx,[B,D],red,4.5);
      for(const [i,v] of pts.entries()){
        segmentMarks(ctx,Z,v,i%2?red:blue,1+i%2,10);
      }
      wedge(ctx,p,C,Z,B,{r:39,ink,weight:3.4});
      group(ctx,{opacity:1-m.range(0,.5)*Number(model.show)},()=>{
        label(ctx,"AC ≈ 8,5 cm",194,72,{color:blue,size:30});
        label(ctx,"BD = 5 cm",557,72,{color:red,size:30});
        label(ctx,"Kleiner Winkel bei Z ≈ "+tilt+"°",380,337,{color:ink,size:30,max:630});
      });
      if(model.show){
        const transform=rotate(Z,k*Math.PI);
        polygon(ctx,pts.map(transform),"#ecaa427f",red,3.4);
        dot(ctx,...transform(A),12,gold,red,4);
        if(k===1)label(ctx,"A auf C    ·    B auf D",380,337,{color:ink,size:32});
      }
      // Keep the fixed diagram legible while the translucent copy passes.
      for(const [i,v] of pts.entries())point(ctx,v,i);
      if(k===1)dot(ctx,...C,13,null,red,4);
      label(ctx,"Z",380,249,{size:30,color:ink,halo:cream});
      dot(ctx,...Z,8,gold,ink,3.2);
    }};
  return {diagonal,stone};
}
