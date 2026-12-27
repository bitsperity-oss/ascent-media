import { observe } from "../../shared/math/stage/observe.js";
import { instrument } from "../../shared/math/tasks/instrument.js";
import { drag } from "../../shared/math/tasks/drag.js";
import { button } from "../../shared/math/stage/dom.js";
import { revolution } from "../../shared/math/models/revolution.js";
import { orbit } from "../../shared/math/view/solid.js";
import { meshLayer } from "../../shared/math/view/mesh-buffer.js";
import { turned } from "../../shared/math/view/turned.js";
import { group,dot,line,label,box } from "../../shared/math/view/draw.js";
import { gradient } from "../../shared/math/view/surface.js";
import { maple,chuck } from "../../shared/math/material/lathe.js";
import { forestTable } from "../../shared/math/material/bark.js";
import { rad } from "../../shared/math/models/geometry.js";
import { decimal } from "../../shared/math/view/plot.js";

const bodies=["cylinder","cone","sphere"].map(k=>revolution(k,1,2));
const names=["Zylinder","Kegel","Kugel"];
const yaw=-.32,pitch=.34,scale=118;
const c=orbit({yaw,pitch,scale,target:[0,0,1],center:[212,190]});
const table=forestTable(),render=meshLayer([60,16,304,352],1.6);
const glow="#fff1a7",cut="#9bfff1";
function pose(turn){
  const i=Math.max(0,Math.ceil(turn/360)-1);
  return {i,body:bodies[i],sweep:rad(turn-i*360)};
}
function note({turn=630,height=50}){
  const {i,body}=pose(turn),radius=body.radius(height/50);
  const title=names[i]+" bei "+height+" % Höhe. ";
  if(radius===0)return title+"Die Schnittscheibe ist zu einem Punkt geschrumpft. Einen Kreis mit positiver Fläche gibt es hier nicht.";
  if(!i)return title+"Schiebe die Schnittlinie von unten nach oben. Ändert sich der Radius der fertigen Scheibe?";
  if(i===1)return title+"Vergleiche den Radius auf halber Höhe mit dem am Boden. Was vermutest du für die Fläche?";
  if(height===50)return title+"Auf halber Höhe ist die Kugelscheibe am größten. Vergleiche als Nächstes 25 % mit 75 %.";
  return title+"Suche eine zweite Höhe mit derselben Schnittscheibe. Wo wird der Schnitt am größten?";
}
function draw({ctx,model}){
  const {turn,height}=model.positions,{i,body,sweep}=pose(turn);
  const z=height/50,rr=body.radius(z);
  table(ctx);
  box(ctx,0,0,760,400,"#12201ecc");
  const base=c.project([0,0,0]);
  chuck(ctx,base[0],base[1]+4,137,Math.sin(pitch));
  const axis=[c.project([0,0,-.2]),c.project([0,0,2.38])];
  line(ctx,axis,glow,2.3,[7,6]);
  render(ctx,c,mesh=>turned(mesh,body,{start:yaw,sweep,material:maple(sweep+yaw),rings:38}));
  const guide=Array.from({length:61},(_,j)=>c.project(body.point(body.level(j/60),yaw)));
  line(ctx,guide,"#ff7c2961",17);line(ctx,guide,"#ffe086a6",8);line(ctx,guide,glow,3.8);
  const ring=Array.from({length:101},(_,j)=>c.project(body.point(z,yaw+Math.PI*j/50)));
  line(ctx,ring.slice(0,51),cut+"cc",2.4,[4,6]);
  line(ctx,ring.slice(50),cut,3.8);
  const u=c.project(body.point(z,yaw));
  dot(ctx,...u,6,cut,"#134848",2);
  line(ctx,[u,[406,u[1]],[474,210]],cut,1.8,[6,6]);
  label(ctx,names[i],577,44,{size:35,color:glow,face:"Fraunces"});
  label(ctx,"Schnitt nach voller Drehung",577,91,{size:23,color:"#fff9df"});
  group(ctx,{x:578,y:206,sy:.58,sx:1},()=>{
    dot(ctx,0,0,126,"#173b32",cut+"78",2.7);
    if(rr>.001){
      const size=rr*118;
      for(let j=12;j>0;j-=2)dot(ctx,0,j,size,"#713617");
      const grain=gradient(ctx.createRadialGradient(-size*.34,0,1,0,0,size),"#bc7437","#ffdb87","#c0652d");
      dot(ctx,0,0,size,grain,cut,3.8);
      for(let j=1;j<=9;j++)dot(ctx,-size*.24*(1-j/9),0,size*j/10,null,"#6e391b81",1.25);
      line(ctx,[[0,0],[size,0]],"#113b30",4.1);
    }
    dot(ctx,0,0,5,cut,"#143937",2);
  });
  label(ctx,"Radius  ≈ "+decimal(100*rr,1)+" %",577,328,{size:28,color:cut});
  label(ctx,"des größten Radius",577,361,{size:22,color:"#fff9df"});
}
const tool=drag(instrument({paper:"night",describe:note,paint:draw,controls:[
  {key:"turn",label:"Drehung",min:0,max:1080,start:630,format:n=>Math.round(n)+"°",duration:.39},
  {key:"height",label:"Schnitthöhe",min:0,max:100,start:50,format:n=>n+" %",duration:.23}
]}),{toValue:x=>(x-30)*1080/700});
function widget(args){
  const view=tool(args);
  const slider=args.container.querySelector("input");
  args.container.querySelector(".instrument-actions").prepend(...names.map((name,i)=>button(name,()=>{
    slider.value=360*(i+1);
    slider.dispatchEvent(new Event("input",{bubbles:true}));
  })));
  return view;
}
observe({lead:"Zieh über die Drehbank. Jede volle Umdrehung schließt ein Werkstück ab. Die nächste beginnt mit einem neuen Profil. Verschiebe die türkise Schnittebene und vergleiche rechts die Scheiben des jeweils fertigen Körpers.",widget,comment:note});
