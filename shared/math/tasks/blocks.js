import "./blocks.css";
import { el,button } from "../stage/dom.js";
import { picture } from "../view/picture.js";
import { label,polygon } from "../view/draw.js";
import { voxelField } from "../models/voxel.js";
import { orbit,bricks } from "../view/solid.js";

// Edit column heights from above. Every cube is reachable by keyboard,
// including ones that would be hidden in an oblique view.
export function blocks({cols,start,max=3,key="levels",paper="tide",caption}){
  const {rows}=voxelField(cols,start);
  if(cols>5||rows>5||!Number.isInteger(max)||max<1||start.some(x=>x>max))throw RangeError("Bauplatz prüfen");
  const place=(i,h)=>"Feld "+String.fromCharCode(65+Math.floor(i/cols))+(i%cols+1)+", Höhe "+h;
  return ({container,record,update})=>{
    const canvas=el("canvas",{role:"img"});
    const tray=el("div",{class:"blocks-tray",role:"group","aria-label":"Bauplan von oben"});
    tray.style.setProperty("--columns",cols);
    const out=el("p",{class:"blocks-out",role:"status"});
    const values=[...(record.values[key]??start)];
    let current=0,field=voxelField(cols,values);
    const buttons=values.map((_,i)=>{
      const b=button("",()=>set(i,(values[i]+1)%(max+1)));
      b.addEventListener("focus",()=>{current=i;view.request();});
      b.addEventListener("keydown",event=>{
        if(!["ArrowUp","ArrowDown","Home","End"].includes(event.key))return;
        event.preventDefault();
        const n=values[i]+(event.key==="ArrowUp"?1:-1);
        set(i,event.key==="Home"?0:event.key==="End"?max:Math.max(0,Math.min(max,n)));
      });
      tray.append(b);
      return b;
    });
    function set(i,h){
      current=i;values[i]=h;
      field=voxelField(cols,values);
      update(key,values.slice());
      sync();
    }
    function sync(){
      for(const [i,b] of buttons.entries()){
        b.replaceChildren(el("small",{},String.fromCharCode(65+Math.floor(i/cols))+(i%cols+1)),String(values[i]));
        b.setAttribute("aria-label",place(i,values[i]));
        b.dataset.filled=String(values[i]>0);
      }
      out.textContent=caption?caption(field):"Würfel insgesamt · "+field.volume;
      canvas.setAttribute("aria-label","Höhen von hinten nach vorn, zeilenweise. "+values.join(", ")+". "+out.textContent);
      view.request();
    }
    const scale=366/(.53*Math.hypot(cols,rows)+.9*max);
    const c=orbit({yaw:-.49,pitch:.52,target:[cols/2,rows/2,max/2],scale,center:[377,192]});
    function paint({ctx,p}){
      for(let x=0;x<cols;x++)for(let y=0;y<rows;y++){
        const square=[[x,y,0],[x+1,y,0],[x+1,y+1,0],[x,y+1,0]];
        polygon(ctx,square.map(c.project),(x+y)%2?p.soft:p.paper,p.ink,1.8);
      }
      const blocks=field.blocks.map(at=>{
        const [x,y,z]=at;
        const chosen=current===(rows-1-y)*cols+x;
        const colors=chosen?["#aa4e26","#dc9054","#ffda86"]:z%2?
          ["#287478","#5b9c9b","#acd5b4"]:["#396858","#6e9983","#cfe7bc"];
        return {at,colors,size:[1,1,1]};
      });
      bricks(ctx,c,blocks);
      for(let x=0;x<cols;x++){
        const q=c.project([x+.5,0,0]);
        label(ctx,x+1,q[0]-7,q[1]+24,{size:23,color:p.ink});
      }
      for(let i=0;i<rows;i++){
        const q=c.project([0,rows-.5-i,0]);
        label(ctx,String.fromCharCode(65+i),q[0]-23,q[1]+8,{size:23,color:p.ink});
      }
    }
    container.append(canvas,el("div",{class:"blocks-editor"},tray,out));
    const view=picture(canvas,()=>({paint,paper}));
    sync();
    return view;
  };
}
