import { Fraction } from "../core/numbers.js";
import { convert } from "../core/units.js";
import { portionOf } from "./percent.js";

function quantity(value){
  const q=value instanceof Fraction?value:Fraction.decimal(value);
  if(q.n<0n)throw new RangeError("Negative Messgröße");
  return q;
}
// Depth is expressed in mm over the horizontal catchment in m². Loss
// precedes the inlet, overflow comes later and only affects the tank.
export function catchment({area,depth,loss=0,initial=0,capacity=null}){
  const areaM2=quantity(area),height=convert(quantity(depth),"mm","m"),stock=quantity(initial);
  const gross=convert(height.mul(areaM2),"m³","l");
  const rate=quantity(loss);
  if(rate.sub(100).n>0n)throw new RangeError("Verlust größer als 100 %");
  const lost=portionOf(gross,rate);
  const inlet=gross.sub(lost),total=stock.add(inlet);
  let overflow=new Fraction(0);
  if(capacity!=null){
    const limit=quantity(capacity);
    if(stock.sub(limit).n>0n)throw new RangeError("Vorrat über der Kapazität");
    if(total.sub(limit).n>0n)overflow=total.sub(limit);
  }
  return {gross,lost,inlet,overflow,stock,available:total.sub(overflow)};
}
// Straight tank with inside lengths in centimetres and contents in litres.
export function cuboidTank(a,b){
  const base=quantity(a).mul(quantity(b));
  if(!base.n)throw new RangeError("Grundfläche fehlt");
  return {base,level:l=>convert(quantity(l),"l","cm³").div(base),
    volume:h=>convert(base.mul(quantity(h)),"cm³","l")};
}
