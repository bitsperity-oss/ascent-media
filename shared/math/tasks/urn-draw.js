import "./urn-draw.css";
import { el,button } from "../stage/dom.js";
import { picture } from "../view/picture.js";
import { toss } from "../core/motion.js";
import { marble,pouch,inventory } from "../material/pouch.js";
import { label,dot,line } from "../view/draw.js";

// A single complete experiment before the learner reconstructs the
// sample space. Keep the two draws across revisits and answer changes.
export function urnDraw(tree,{names,alt,key="path",paper="meadow"}){
  if(tree.draws!==2)throw new RangeError("Das Protokoll hat zwei Plätze");
  return ({container,record,update,ui})=>{
    const canvas=el("canvas",{role:"img","aria-label":alt});
    const note=el("p",{role:"status",class:"draw-note"});
    const draw=button("Erste Kugel ziehen",next,"next","primary");
    const tray=el("div",{class:"urn-draw"},note,draw);
    container.append(canvas,tray);
    const path=[...(record.values[key]??[])];
    let node=tree.root;
    for(const k of path)node=node.branches.find(n=>n.path.at(-1)===k);
    let at=-Infinity;
    function next(){
      if(path.length>=tree.draws)return;
      const balls=inventory(node.bag);
      const colour=balls[Math.floor(Math.random()*balls.length)];
      node=node.branches.find(n=>n.path.at(-1)===colour);
      path.push(colour);
      at=performance.now();
      update(key,[...path]);
      sync();
    }
    function sync(){
      const over=path.length===tree.draws;
      draw.hidden=over;
      draw.textContent=path.length?"Zweite Kugel ziehen":"Erste Kugel ziehen";
      const namesOf=xs=>xs.map(k=>names[k]).join(", ");
      const sample=path.length?"Gezogen wurde "+namesOf(path)+". ":"";
      const remaining=over?"":(path.length&&tree.replace?"Zurückgelegt. ":"")+"Im Beutel liegen "+namesOf(inventory(node.bag))+".";
      note.textContent=sample+remaining;
      canvas.setAttribute("aria-label",alt+" "+note.textContent);
      view.request();
    }
    function paint({ctx,p,m}){
      const bag=inventory(node.bag);
      // The final draw is recorded on the right, with no further replacement.
      const returning=path.length===1&&tree.replace;
      if(tree.replace&&(path.length===2||returning&&m.t<1.6))bag.splice(bag.indexOf(path.at(-1)),1);
      pouch(ctx,193,215,290,bag);
      const progress=m.range(0,.84);
      for(let i=0;i<2;i++){
        const point=[467+i*161,196];
        dot(ctx,...point,66,p.paper,p.grid,3);
        label(ctx,(i+1)+". Zug",point[0],299,{size:31,color:p.ink});
        if(path[i]){
          const u=i===path.length-1?progress:1;
          const q=toss([195,113],point,76,u);
          marble(ctx,...q,44,path[i],{lift:Math.sin(u*Math.PI)});
        }
      }
      if(returning&&m.t>.84&&m.t<1.6){
        const u=m.range(.84,1.6);
        const q=toss([467,196],[195,113],76,u);
        marble(ctx,...q,44,path[0],{lift:Math.sin(u*Math.PI)});
      }
      line(ctx,[[398,84],[692,84]],p.grid,2);
      label(ctx,tree.replace?"mit Zurücklegen":"ohne Zurücklegen",547,53,{color:p.mark,size:29});
    }
    const view=picture(canvas,time=>{
      const duration=path.length===1&&tree.replace?1.6:.84;
      const t=ui.calm.matches?duration:Math.min(duration,(time-at)/1000);
      draw.disabled=t<duration;
      return {t,paint,paper,playing:t<duration};
    });
    sync();
    return view;
  };
}
