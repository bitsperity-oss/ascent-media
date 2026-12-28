// All geometry in this booklet uses millimetres. Paths and text stay
// sharp on paper, including with background printing switched off.
import { seedBundles,column,row } from "../../../shared/math/models/seed-bundles.js";
import { random } from "../../../shared/math/core/numbers.js";

export const ink="#183d37",leaf="#2a6451",clay="#914422",mist="#b1c6be",glow="#fcf2d4";
export const clean=s=>String(s).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;");
export const many=(n,draw)=>Array.from({length:n},(_,i)=>draw(i)).join("");
export const round=x=>Number(x.toFixed(3));
export function svg(w,h,alt,paths){
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}mm" height="${h}mm" viewBox="0 0 ${w} ${h}" role="img" aria-label="${clean(alt)}" stroke-linecap="round" stroke-linejoin="round" stroke-width=".34" fill="none">${paths}</svg>`;
}
export function group(x,y,shapes,extra=""){
  return `<g transform="translate(${round(x)} ${round(y)}) ${extra}">${shapes}</g>`;
}
export function path(d,c=ink,width=.36,fill="none",dash=""){
  return `<path d="${d}" stroke="${c}" stroke-width="${width}" fill="${fill}"${dash?' stroke-dasharray="'+dash+'"':""}/>`;
}
export function seg(x,y,u,v,...style){
  return path(`M${round(x)} ${round(y)}L${round(u)} ${round(v)}`,...style);
}
export function rect(x,y,w,h,c=ink,width=.3,fill="none",r=0){
  return `<rect x="${round(x)}" y="${round(y)}" width="${round(w)}" height="${round(h)}" rx="${r}" stroke="${c}" stroke-width="${width}" fill="${fill}"/>`;
}
export function dot(x,y,r,c=ink,fill="none",width=.3){
  return `<circle cx="${round(x)}" cy="${round(y)}" r="${round(r)}" fill="${fill}" stroke="${c}" stroke-width="${width}"/>`;
}
export function mark(x,y,s,c=ink,size=4.2,anchor="middle"){
  return `<text x="${round(x)}" y="${round(y)}" fill="${c}" font-size="${size}" text-anchor="${anchor}">${clean(s)}</text>`;
}

// A twig on the edge of the page, deliberately independent of the task.
// No decorative marks inside a counting or measuring field.
export function twig(seed=7){
  const rand=random(548+seed),flame=seed%3===0;
  let drawing=path("M1 22Q20 21 41 3",leaf,.48);
  for(let i=0;i<6;i++)for(const side of [-1,1]){
    const f=.07+i*.141+(side>0?.05:0);
    const x=1+38*f+2*f*f,y=22-2*f-17*f*f;
    const length=8.8+1.3*rand()-3.2*f;
    const angle=Math.atan2(-2-34*f,38+4*f)*180/Math.PI+side*(42+18*rand());
    const wash=flame&&i>3?"#f4d28c":side>0?"#93b898":"#dce7cf";
    drawing+=group(x,y,
      path("M0 0Q4.1-4.9 10-.4Q5.4 4.2 0 0Z",leaf,.28,wash)+
      path("M0 0Q4.3-.5 9.5-.45M3-.2L4.8-1.6M5.2-.34L6.6.75",leaf,.21),
      `rotate(${round(angle)}) scale(${round(length/10)})`);
  }
  return `<svg class="twig" viewBox="0 0 46 27" aria-hidden="true" fill="none">${drawing}</svg>`;
}
export function seedbed(unit=1){
  if(![1,5,10].includes(unit))throw Error("Einzeln, in Fünfern oder Zehnern bündeln");
  const step=unit===1?0:unit===5?1:2;
  const {path:movement,radius,marked}=seedBundles(37);
  const x0=78,scale=.139;
  const rand=random(842);
  const beans=many(37,i=>{
    const [x,y]=movement.point(i,step);
    const light=i===marked;
    const shell=path("M-3.1-.7C-2.6-2.25-.8-2.65 1.1-2C3.2-1.4 3.9-.04 2.8 1.36Q1.5 2.95-.4 1.4Q-1.2.93-1.94 1.43C-2.96 1.97-3.72.86-3.1-.7Z",
      light?clay:ink,.31,light?glow:i%3===0?"#9b4d2e":"#406e58");
    const scar=path("M-1.79.32Q-.72-.35.75.62",light?clay:"#fff5d5",.39);
    const spots=light?many(6,j=>dot(-2+j*.76,-.8+.41*Math.sin(2.4*j),.18,clay,clay,.14)):"";
    return group(x0+(x-450)*scale,32+(y-250)*scale,shell+scar+spots,`rotate(${round(rand()*132-66)}) scale(${round(scale*radius/3.5)})`);
  });
  // Use the same positions and grouping as the interactive opening scene.
  const packets=step?many(Math.ceil(37/unit),i=>{
    const j=Math.floor(i*unit/10),x=x0+(column(j)-450)*scale;
    const h=(step===1?177:332)*scale;
    const y=32+(step===1?row(i%2,0)-250:0)*scale;
    const full=(i+1)*unit<=37;
    return rect(x-89*scale,y-h/2,178*scale,h,full?leaf:clay,.46,full?"#e1ead7":glow,2);
  }):"";
  const alt=step===0?"Lose Bohnen auf einem Tuch, eine davon hell und gesprenkelt. Zähle und umkreise eigene Gruppen.":
    step===1?"Sieben Fünfer und zwei einzelne Bohnen.":"Drei Zehner und sieben einzelne Bohnen.";
  return svg(156,64,alt,
    rect(2,1,152,62,"#a28964",.24,"#fffcf3",2)+path("M5 4H151V60H5Z","#a28964",.25,"none","1 .95")+packets+beans);
}
export function lattice(cols,rows,step=5){
  const w=cols*step,h=rows*step;
  return many(cols+1,i=>seg(i*step,0,i*step,h,mist,.21))+many(rows+1,i=>seg(0,i*step,w,i*step,mist,.21));
}
export function paperGrid(rows=8,cols=30){
  return svg(cols*5+2,rows*5+2,"Freies Kästchenfeld mit einer Maschenweite von fünf Millimetern.",group(1,1,lattice(cols,rows)));
}
export function scaleBar(){
  return svg(64,12,"Kontrollstrecke von fünf Zentimetern zwischen den äußeren Strichen.",
    seg(7,4.5,57,4.5,leaf,.39)+many(6,i=>seg(7+10*i,2,7+10*i,6.7,leaf,.39))+mark(32,11,"5 cm",ink,3.8));
}
export function lineOne(){
  return svg(155,30,"Von 0 bis 1 und darüber hinaus. Die Strecke von 0 bis 1 ist 84 Millimeter lang.",
    seg(6,19,152,19)+path("M148 17L152 19L148 21")+seg(6,16,6,22)+seg(90,16,90,22)+
    mark(6,28,"0")+mark(90,28,"1"));
}
export function axes(){
  const axis=path("M4 40H96L92 38M96 40L92 42M50 78V2L48 6M50 2L52 6",ink,.37);
  return svg(104,80,"Leeres Koordinatennetz. Kennzeichne den Maßstab an beiden Achsen.",
    group(10,5,lattice(16,14))+axis+mark(100,41,"x")+mark(54,5,"y"));
}
export function routeMap(){
  const trail=path("M18 45V10H101V45ZM101 45L138 8","#94b4a1",3.1);
  const axis=path("M18 45V10H101V45ZM101 45L138 8",ink,.46);
  const names=["A","B","C","D","E"];
  const marks=[[18,45,-5,4],[101,45,5,4],[101,10,5,0],[18,10,-5,0],[138,8,6,1]];
  return svg(154,54,"Im Wegeplan verlaufen die Wege von A zu B zu C zu D und zurück zu A. Von B zweigt außerdem ein Weg nach E ab.",
    trail+axis+marks.map(([x,y,u,v],i)=>dot(x,y,1,ink,"white")+mark(x+u,y+v,names[i])).join(""));
}
export function triangle(){
  return svg(154,62,"Ein stumpfwinkliges Dreieck mit A links, B rechts und C zwischen beiden oberhalb der Grundseite.",
    path("M44 52L110 52L71 23Z",ink,.47)+mark(39,55,"A")+mark(115,55,"B")+mark(64,22.4,"C"));
}
