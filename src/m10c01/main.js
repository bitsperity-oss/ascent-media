import { instrument } from "../../shared/math/stage/instrument.js";
import { drum,tau,polar,rotate } from "../../shared/math/models/rotation.js";
import { mill,center,radius } from "../../shared/math/scenes/mill.js";
import { clamp } from "../../shared/math/core/numbers.js";

const render=mill();
const periods=[5,3,2,8];
function speed(s){
  s.roll.drive(s.sign*tau/periods[s.tempo]);
}
function place(s,u,v){
  const k=Math.max(1,Math.hypot(u,v));
  s.roll.place(s.index,[u/k,v/k]);
}
instrument({
 lead:"Tippe ins Mühlrad oder ziehe einen Zapfen. Die Höhe jedes Zapfens schreibt eine Welle. Links an der Rolle ist jetzt, rechts liegen acht Sekunden Vergangenheit.",
 initial:()=>({roll:drum([polar(.86,.64),polar(.55,-1.34)],{speed:tau/5}),sign:1,tempo:0,index:0,paper:0}),
 advance:(s,dt)=>s.roll.advance(dt),
 draw:({ctx,model:s})=>render(ctx,s.roll,s),
 commands:[
   {label:"Zapfen",act:s=>s.index=1-s.index,value:s=>s.index?"gestrichelt":"durchgezogen"},
   {label:"Drehsinn",act:s=>{s.sign*=-1;speed(s);},value:s=>s.sign>0?"gegen die Uhr":"mit der Uhr"},
   {label:"Eine Runde",act:s=>{s.tempo=(s.tempo+1)%periods.length;speed(s);},value:s=>periods[s.tempo]+" Sekunden"},
   {label:"Papier",act:s=>s.paper=(s.paper+1)%3,value:s=>["Honig","Mitternacht","Aprikose"][s.paper]}
 ],
 touch(s,[x,y],start){
   const u=(x-center[0])/radius,v=(center[1]-y)/radius;
   if(start&&Math.hypot(u,v)>1.16)return false;
   if(start){
     const d=s.roll.read().points.map(([a,b])=>Math.hypot(a-u,b-v));
     if(Math.min(...d)<.2)s.index=d.indexOf(Math.min(...d));
   }
   place(s,u,v);return true;
 },
 keys(s,key){
   const v=s.roll.read().points[s.index];
   if(key==="ArrowRight"||key==="ArrowLeft")s.roll.place(s.index,rotate(v,(key==="ArrowRight"?-1:1)*tau/24));
   else if(key==="ArrowUp"||key==="ArrowDown")s.roll.place(s.index,polar(clamp(Math.hypot(...v)+(key==="ArrowUp"?.1:-.1)),Math.atan2(v[1],v[0])));
   else if(key==="Home")s.roll.place(s.index,[0,0]);
   else return false;
   return true;
 },
 describe(s){
   const [a,b]=s.roll.read().points.map(point=>Math.round(Math.hypot(...point)*100));
   return "Abstand zur Achse in Prozent des Radius · Durchgezogen "+a+" % · Gestrichelt "+b+" %. "+
     (a===0||b===0?"Ein Zapfen sitzt auf der Achse. Beobachte seine Spur.":a===b?"Gleicher Abstand. Wann laufen die Spuren zusammen?":"Wie verändert sich die Spur, wenn der Zapfen weiter außen sitzt?");
 },
 keyHelp:"Mit der Tastatur im Bild · Links und rechts drehen den gewählten Zapfen, auf und ab ändern den Abstand. Pos1 setzt ihn auf die Achse. Ein Schritt entspricht einer Viertelsekunde."
});
