import { crossing,foot } from "./geometry.js";
import { circles,lineCircle,bisector,angleBisector } from "./loci.js";
import { distance } from "./plane.js";

export const samePoint=(a,b)=>a&&b&&distance(a,b)<1e-6;
export const sideNames=base=>{
  const names=Object.keys(base);
  if(names.length===2)return [names.join("")];
  return names.map((k,i)=>k+names[(i+1)%names.length]);
};
export function meet(u,v){
  if(u.radius&&v.radius)return circles(u.a,u.radius,v.a,v.radius).points;
  if(u.radius)return lineCircle(v.a,v.b,u.a,u.radius);
  if(v.radius)return lineCircle(u.a,u.b,v.a,v.radius);
  const x=crossing(u.a,u.b,v.a,v.b);
  return x?[x]:[];
}

// Replay the exact construction, never the clicks or points from a bitmap.
// Operation arguments are keys, so incidence is retained when a base point moves.
export function sketch(base,steps=[],unit=1){
  const vertices=Object.keys(base),points={...base},curves=[],items=[];
  function append(pt){
    const present=Object.keys(points).find(k=>samePoint(points[k],pt));
    if(present)return present;
    const name=String.fromCharCode(65+Object.keys(points).length);
    if(name>"Z")throw new Error("Alle Punktnamen sind belegt. Nimm einen Schritt zurück.");
    points[name]=pt;
    return name;
  }
  for(const [op,x,y] of steps){
    const a=points[x],b=points[y],v=vertices.indexOf(x),n=vertices.length;
    const add=(a,b,text,radius)=> {
      const curve={a,b,radius,op,x,y,text};
      curves.push(curve);
      return curve;
    };
    if(["line","segment","circle"].includes(op)&&x===y)
      throw new Error("Wähle zwei verschiedene Punkte.");
    let item;
    switch(op){
      case "radius":item=add(a,null,"Kreis um "+x+" mit r = "+y+" cm",Number(y)*unit);break;
      case "circle":item=add(a,null,"Kreis um "+x+" durch "+y,distance(a,b));break;
      case "line":item=add(a,b,"Gerade "+x+y);break;
      case "segment":item={op,x,y,a,b,text:"Strecke "+x+y};break;
      case "mid":item=add(...bisector(points[x[0]],points[x[1]]),"Mittelsenkrechte von "+x);break;
      case "angle":item=add(...angleBisector(base[vertices[(v+n-1)%n]],a,base[vertices[(v+1)%n]]),"Winkelhalbierende bei "+x);break;
      case "median":{
        const [u]=bisector(base[vertices[(v+n-1)%n]],base[vertices[(v+1)%n]]);
        item=add(a,u,"Seitenhalbierende von "+x);break;
      }
      case "cross":{
        if(x===y)throw new Error("Wähle zwei verschiedene Linien.");
        const hit=meet(curves[x],curves[y]);
        if(!hit.length)throw new Error("Keine einzelnen Schnittpunkte. Prüfe Lage und Richtung der Linien.");
        const names=hit.map(append);
        item={op,x,y,names,text:"Schnitt von "+(Number(x)+1)+" und "+(Number(y)+1)+" bei "+names.join(", ")};
        break;
      }
      case "foot":{
        const f=foot(a,points[y[0]],points[y[1]]);
        if(samePoint(f,a))throw new Error(x+" liegt schon auf dieser Geraden.");
        const end=append(f);
        item={op,x,y,a,b:f,end,text:"Lot von "+x+" auf "+y+" endet in "+end};
        break;
      }
      default:throw new Error("Unbekanntes Werkzeug.");
    }
    items.push(item);
  }
  return {curves,points,items};
}
