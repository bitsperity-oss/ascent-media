// [centre x, centre y, width, height], all in the same units. The signed
// gap is the larger of the two axial gaps. A positive value separates the
// boxes on at least one axis. Zero allows contact. Negative means overlap.
function validate(boxes){
  if(!Array.isArray(boxes))throw RangeError("Rechteckliste fehlt");
  for(const a of boxes)if(!Array.isArray(a)||a.length!==4||!Array.from(a).every(Number.isFinite)||a[2]<0||a[3]<0)
    throw RangeError("Mitte, Breite und Höhe prüfen");
}

function gaps(list,i,j){
  const [x,y,w,h]=list[i],[u,v,r,s]=list[j];
  const dx=x-u,dy=y-v,hw=(w+r)/2,hh=(h+s)/2;
  return [dx-hw,-dx-hw,dy-hh,-dy-hh];
}

// For an entire transition use two lists in ID order. All centres and
// dimensions must interpolate with the same progress, possibly eased.
// Each pair's gap is the maximum of four affine functions. Its minimum
// occurs at an endpoint or a crossing. No frame-rate-dependent sampling.
// 'at' is the interpolation fraction, not necessarily a clock reading.
export function boxClearance(start,end=start){
  validate(start);
  if(end!==start)validate(end);
  if(start.length!==end.length)throw RangeError("Jedem Stück genau ein Ziel geben");
  let gap=Infinity,pair=null,at=0;
  for(let i=0;i<start.length;i++)for(let j=i+1;j<start.length;j++){
    const a=gaps(start,i,j);
    let g=Math.max(...a),t=0;
    if(end!==start){
      const b=gaps(end,i,j);
      const last=Math.max(...b);
      if(last<g){g=last;t=1;}
      for(let k=0;k<4;k++)for(let l=k+1;l<4;l++){
        const d=a[k]-a[l],e=b[k]-b[l];
        if(!(d<0&&e>0||d>0&&e<0))continue;
        const u=d/(d-e);
        const value=Math.max(...a.map((v,r)=>(1-u)*v+u*b[r]));
        if(value<g){g=value;t=u;}
      }
    }
    if(g<gap){gap=g;pair=[i,j];at=t;}
  }
  return {gap,pair,at};
}

// A hit on a shared edge goes to the last painted object. Empty space is
// not an invitation to select the nearest object on the other side.
export function pickBox(boxes,x,y){
  validate(boxes);
  if(!Number.isFinite(x)||!Number.isFinite(y))throw RangeError("Bildpunkt prüfen");
  return boxes.findLastIndex(([u,v,w,h])=>Math.abs(x-u)<=w/2&&Math.abs(y-v)<=h/2);
}

// The rectangle axes and the segment normal form the three possible
// separating axes. Square padding by half the stroke width is conservative
// for round caps. A zero-length segment works too.
export function meetsLine([x,y,w,h],[a,b],[u,v],width=0){
  const dx=(w+width)/2,dy=(h+width)/2;
  if(Math.max(a,u)<x-dx||Math.min(a,u)>x+dx||Math.max(b,v)<y-dy||Math.min(b,v)>y+dy)return false;
  return Math.abs((x-a)*(v-b)-(y-b)*(u-a))<=dx*Math.abs(v-b)+dy*Math.abs(u-a);
}
