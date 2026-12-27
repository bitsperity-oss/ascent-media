import { sketch,samePoint,sideNames } from "./sketch.js";
import { incircle } from "./geometry.js";
import { circumcircle,trianglePosition } from "./loci.js";
import { distance } from "./plane.js";

// The learner may draw extra guides, intersect in either order, use a different
// pair of bisectors or name a foot first. Assess the actual geometric objects.
export function checkCenter(base,steps,{inside=false,lots=false,circle=false}={}){
  const data=sketch(base,steps);
  const corners=Object.values(base);
  const method=inside?"angle":"mid";
  const methodName=inside?"Winkelhalbierende":"Mittelsenkrechte";
  const {center,radius}=inside?incircle(...corners):circumcircle(...corners);
  const measured=sideNames(base);
  const pair=data.items.find(({op,x,y,names})=>{
    if(op!=="cross")return false;
    const c=data.curves;
    return c[x].op===method&&c[y].op===method&&names.some(k=>samePoint(data.points[k],center));
  });
  const result={data,center,radius,where:trianglePosition(center,corners)};
  if(!pair){
    if(data.items.some(x=>x.op==="median"))
      return {...result,issue:"Eine Seitenhalbierende verbindet eine Ecke mit der Mitte der Gegenseite. Welche Abstände verlangt die Aufgabe?"};
    if(new Set(data.curves.filter(c=>c.op===method).map(c=>c.x)).size<2)
      return {...result,issue:inside?"Gesucht sind gleiche Abstände zu den Geraden durch die Seiten. Zeichne zwei innere Winkelhalbierende.":
        "Bei gleichen Entfernungen zu den Ecken hilft die Mittelsenkrechte. Wähle zwei verschiedene Seiten."};
    return {...result,issue:"Schneide zwei "+methodName+" miteinander. Erst der Schnitt legt deinen Mittelpunkt fest."};
  }
  if(lots){
    const missing=measured.filter(s=>!data.items.some(it=>it.op==="foot"&&it.y===s&&samePoint(it.a,center)
      &&Math.abs(distance(it.a,it.b)-radius)<1e-6));
    if(missing.length)return {...result,issue:"Die Mitte stimmt. Fälle von dort noch ein Lot auf "+missing[0]+"."};
  }
  if(circle&&!data.curves.some(it=>it.radius&&samePoint(it.a,center)&&Math.abs(it.radius-radius)<1e-6))
    return {...result,issue:inside?"Der Radius muss vom Mittelpunkt zu einem Lotfuß reichen. Wähle den Kreis durch diesen Fußpunkt.":
      "Zeichne den Kreis um den Schnittpunkt durch eine beliebige Ecke."};
  return result;
}
