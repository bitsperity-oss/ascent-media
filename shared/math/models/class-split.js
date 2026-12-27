// Refine each bin by splitting it in two. During the transition the
// two new heights start at the old density and move to their observed
// values. Linear interpolation preserves their combined area, even for
// unequal child widths. Intermediate shapes are a visual transition.
export function refine(parent,children,t){
  if(parent.length*2!==children.length||!(t>=0&&t<=1))throw RangeError("Zwei neue Klassen pro Klasse erwartet");
  return parent.flatMap(({a,b,mass,height},i)=>{
    const l=children[2*i],r=children[2*i+1];
    if(l.a!==a||l.b!==r.a||r.b!==b||Math.abs(l.mass+r.mass-mass)>1e-12)
      throw RangeError("Bereich und Masse müssen bei der Teilung erhalten bleiben");
    return [l,r].map(bin=>{
      const h=height*(1-t)+bin.height*t;
      return {...bin,height:h,mass:h*bin.width};
    });
  });
}
