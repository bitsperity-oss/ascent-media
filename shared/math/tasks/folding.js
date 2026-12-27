import { wire } from "./wire.js";
import { seam,pairKeys } from "./seams.js";
import { fit,paintPanels } from "../view/panels.js";
import { line,dot } from "../view/draw.js";

// Draw the learner's own valid edge selections, even if they differ
// from the examples in the explanation. Keep them visible through paper.
export function foldedDrawing(net,{flatPitch,fixed,alt,paper}){
  function marks(values,p){
    const pairs=[];
    for(const [i,key] of ["first","second"].entries()){
      if(!values[key])continue;
      try{
        for(const e of pairKeys(values[key]))if(net.all.includes(e))
          pairs.push([e,i?p.other:p.mark]);
      }catch(err){if(!(err instanceof SyntaxError))throw err;}
    }
    return pairs;
  }
  return {...wire({points:net.map,all:net.all,fixed,alt,paper,marks,
    preview(ctx,p,m,record){
      const t=m.range(.1,3.8);
      const {panels,points}=net.at(t);
      const c=fit(panels,{yaw:-.49*t,pitch:flatPitch*(1-t)+.58*t,x:42,y:40,w:676,h:315});
      paintPanels(ctx,c,panels,()=>({fill:p.soft,glaze:p.glow+"32",stroke:p.ink,width:2}));
      for(const [edge,ink] of marks(record.values,p)){
        const pair=[...edge].map(k=>c.project(points[k]));
        line(ctx,pair,ink,7);
        for(const pt of pair)dot(ctx,...pt,6,ink,p.paper,1.9);
      }
    }}),fields:[seam("first","Erstes Paar",net),seam("second","Zweites Paar",net,{other:"first"})]};
}
