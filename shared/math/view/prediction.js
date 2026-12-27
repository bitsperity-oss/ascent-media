import { prediction } from "../models/prediction.js";
import { massView } from "./cumulative.js";
import { decimal } from "./plot.js";
import { label,box,line,dot } from "./draw.js";

// A new event enters the band as a whole. Only its halo moves.
// The lower scale measures cumulative probability, not an outcome.
export function predictionView(law,goal,{max=.4,step=.1,dx=1}={}){
  const band=prediction(law,goal);
  const view=massView(law,{max,view:[85,61,622,187]});
  const X=value=>85+value*622;
  const pct=q=>decimal(100*q.number(),2)+" %";
  function paint(ctx,p,state,{pulse=0,active=state.k}={}){
    const {lo,hi,mass}=state;
    const title=lo===hi?"X = "+lo:lo+" ≤ X ≤ "+hi;
    view.paint(ctx,p,{pick:state.inside,title,strip:0,total:false,step,dx,
      active:b=>b.i===active});
    if(active!==undefined&&pulse>0){
      const x=view.grid.x(active),y=view.grid.y(view.bars[active].mass);
      dot(ctx,x,y,10+10*pulse,null,p.mark,2.4);
    }
    const a=band.target.number(),q=mass.number();
    box(ctx,X(0),314,622,29,p.grid,3);
    box(ctx,X(0),314,622*q,29,p.mark,3);
    line(ctx,[[X(a),302],[X(a),353]],p.ink,3.8);
    label(ctx,"Summe ≈ "+pct(mass),85,372,{align:"left",size:26,color:p.mark});
    label(ctx,"Ziel "+pct(band.target),707,372,{align:"right",size:26,color:p.ink});
  }
  return {...band,paint};
}
