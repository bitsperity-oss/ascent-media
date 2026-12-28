// Support radius of an upright rectangle measured along the unit
// normal of a line. No need to rotate a label to avoid a steep line.
// 'clear' includes the desired paper gap and half the stroke width.
export function sideOffset([dx,dy],[width,height],clear=0){
  if(![dx,dy,width,height,clear].every(Number.isFinite)||Math.hypot(dx,dy)===0||
    width<0||height<0||clear<0)throw RangeError("Richtung, Schriftfeld und Abstand prüfen");
  const length=Math.hypot(dx,dy);
  return Math.abs(dx/length)*height/2+Math.abs(dy/length)*width/2+clear;
}
