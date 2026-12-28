import { plus,times,det } from "../models/geometry.js";
import { arrow,dot } from "../view/draw.js";
import { arrayMath,col,matrix } from "../view/array-math.js";
import { decimal } from "../view/plot.js";
import { plotStudy } from "./read-axes.js";

// Walk a positive integer combination. The first arrow in the
// second direction slides as a whole. It always has the same
// displacement, even between lattice points.
export function arrowRun(u,v,a,b,{paper="linen",alt,explain,columns=false}){
  if(![u,v].every(q=>q.length===2&&Array.from(q).every(Number.isSafeInteger))||
    !det(u,v)||![a,b].every(n=>Number.isSafeInteger(n)&&n>=1&&n<=6))
    throw RangeError("Zwei unabhängige Gitterpfeile und je ein bis sechs Schritte angeben");
  const O=[0,0],bend=times(u,a),end=plus(bend,times(v,b));
  const bounds=i=>{
    const values=[O,u,v,bend,end].map(p=>p[i]);
    return [Math.min(...values)-1,Math.max(...values)+1];
  };
  const x=bounds(0),y=bounds(1);
  if(x[1]-x[0]>18||y[1]-y[0]>10)throw RangeError("Für dieses Gitter den sichtbaren Maßstab anpassen");
  const vector=(q,ink)=>col(q.map(x=>decimal(x)),{ink});
  const question=p=>[a,vector(u,p.other),"+",b,vector(v,p.mark)];
  const product=[matrix(u.map((q,i)=>[decimal(q),decimal(v[i])])),vector([a,b])];
  const move=.61*(a-1)+.35,second=move+1.54,sum=second+.61*(b-1)+.3;
  return plotStudy({paper,alt,explain,x,y,view:[85,57,595,306],square:true,body:430,foot:119,
    formula:arrayMath,start:columns?product:question,finish:p=>[...question(p),"=",vector(end,p.ink)],develop:sum+1.34,
    draw({ctx,p,m,model},g){
      const on=Number(model.show),at=q=>g.point(...q);
      const draw=(q,d,k,ink,t,dash=[])=>{
        const start=plus(q,times(d,k));
        arrow(ctx,at(start),at(plus(start,times(d,t))),ink,5,14,dash);
      };
      for(let i=0;i<a;i++){
        const s=.23+.61*(i-1);
        draw(O,u,i,p.other,i?on*m.range(s,s+.53):1);
      }
      const root=times(bend,on*m.range(move,second-.2));
      for(let i=0;i<b;i++){
        const s=second+.61*(i-1);
        draw(root,v,i,p.mark,i?on*m.range(s,s+.53):1,[12,11]);
      }
      if(on)draw(O,end,0,p.ink,m.range(sum,sum+1.17));
      dot(ctx,...at(O),6,p.ink,p.paper,2);
    }});
}
