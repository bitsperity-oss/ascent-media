import { pair } from "../models/coordinates.js";
import { residual } from "../models/system.js";

// A user supplies any second point, not just the author's chosen one.
// Exact incidence also covers vertical and horizontal lines.
export function onLine(id,label,coeffs,{apart,grid,wrong}={}){
  return {type:"pair",id,label,placeholder:"x | y",check:raw=>{
    const [x,y]=pair(raw);
    if(grid&&(x.number()<grid.x0||x.number()>grid.x1||y.number()<grid.y0||y.number()>grid.y1))
      return "Wähle einen Punkt innerhalb des sichtbaren Ausschnitts.";
    if(apart&&x.equals(apart[0])&&y.equals(apart[1]))return "Wähle einen zweiten, vom vorgegebenen Punkt verschiedenen Punkt.";
    return residual(coeffs,x,y).equals(0)||wrong||"Prüfe beide Koordinaten mit der Geradengleichung.";
  }};
}
