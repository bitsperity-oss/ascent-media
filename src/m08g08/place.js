// The point at distance r from a centre. The angle is counted from the right, anticlockwise.
export const polar=([x,y],r,d)=>[x+r*Math.cos(d*Math.PI/180),y-r*Math.sin(d*Math.PI/180)];
