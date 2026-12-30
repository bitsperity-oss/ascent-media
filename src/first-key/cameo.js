import { tau, pi, random } from "../../shared/light/scene.js";
import { gold, ice, blue } from "../../shared/light/ink.js";
import { halo } from "../../shared/light/marks.js";

// One illustration used twice, down to the last star. A profile picture
// has no evidentiary value in the little mystery that opens the film.
function silhouette(){
  const page=document.createElement("canvas");
  page.width=page.height=1024;
  const c=page.getContext("2d"),seed=random(3972);
  c.scale(2,2);
  function paint(d,tone,edge,weight=1){
    const path=new Path2D(d);
    if(tone){c.fillStyle=tone;c.fill(path)}
    if(edge){c.lineWidth=weight;c.strokeStyle=edge;c.stroke(path)}
  }
  function disk(x,y,r,fill){
    c.fillStyle=fill;c.beginPath();c.arc(x,y,r,0,tau);c.fill();
  }
  const sky=c.createLinearGradient(81,2,366,443);
  for(const [a,b] of [[0,"#030e2b"],[.37,"#1d4977"],[.74,"#6b9eb6"],[1,"#eba85d"]])sky.addColorStop(a,b);
  c.fillStyle=sky;c.fillRect(0,0,512,512);
  for(let i=0;i<580;i++)disk(seed()*512,seed()*484,.19+seed()**4*1.72,"#d4e5ffc5");
  const moon=c.createRadialGradient(279,211,44,255,194,163);
  moon.addColorStop(0,"#fbd08b");moon.addColorStop(1,"#ffefcc");
  disk(273,204,153,moon);
  for(let i=0;i<107;i++){
    const a=seed()*tau,r=seed()*146;
    disk(273+Math.cos(a)*r,204+Math.sin(a)*r,1+seed()**2*14,"#d68a2b0f");
  }
  const hair="#10132c",rim="#fbc392",face="#af6548";
  paint("M 128 226 C 83 152 142 108 191 131 C 201 78 316 64 340 142 C 347 168 330 189 319 211 L 297 248 L 160 296 Z",hair,rim,1.3);
  paint("M 231 349 Q 254 310 223 262 Q 180 230 230 173 L 285 133 Q 321 125 336 145 Q 347 153 353 171 L 361 175 L 357 182 Q 359 193 378 204 Q 387 211 376 217 L 365 222 Q 363 227 369 231 Q 374 234 367 239 L 361 241 Q 372 248 364 252 C 352 256 374 280 342 278 Q 317 278 301 276 Q 291 313 325 335 L 298 387 L 198 365 Z",face,rim,3);
  paint("M 262 223 C 299 205 283 143 327 137 Q 280 68 204 165 Q 138 201 190 319 L 249 296 L 261 272 Z",hair);
  paint("M 264 231 C 265 193 253 193 286 138 Q 198 158 187 235 L 145 280 L 248 314 L 281 263 Z",hair);
  paint("M 275 273 L 302 275 Q 285 290 303 322 Q 256 291 275 273", "#854433");
  disk(271,228,15,"#ca805b");
  paint("M 273 232 C 254 232 269 205 279 230",null,"#88452f",3);
  paint("M 303 176 Q 325 158 343 171 Q 322 167 303 180 Z",hair);
  paint("M 317 187 Q 338 193 349 180 Q 341 202 317 187",hair);
  paint("M 341 190 L 355 185",null,"#3a1b22",2.4);
  paint("M 367 232 Q 360 236 347 242 Q 358 247 365 242 L 373 236 Z","#772c33");
  paint("M 349 244 L 365 243",null,"#f7ac87",1.3);
  disk(152,176,68,hair);
  for(let i=0;i<13;i++){
    c.strokeStyle=i%3?"#354364":"#775144";c.lineWidth=1.5;
    c.beginPath();c.arc(152,175,25+i*3.1,-.28+i*.19,2.41+i*.24);c.stroke();
  }
  for(let i=0;i<12;i++){
    const y=71+i*4.85;
    paint("M 330 "+(y+59)+" C 282 "+y+" 181 "+(y+55)+" 149 "+(y+157),null,i%4?"#34405d":"#a4785a",1.25);
  }
  paint("M 161 159 Q 56 283 99 319 Q 125 338 98 363 Q 140 349 116 313 Q 97 282 141 252",hair);
  paint("M 135 163 Q 100 306 46 319",null,"#1b243e",3);
  paint("M 103 262 Q 55 165 118 130",null,"#daa171",2);
  paint("M 42 503 Q 72 355 215 335 Q 265 365 307 319 Q 394 354 456 505 L 464 527 L 37 525","#142241",rim,2);
  paint("M 95 467 Q 161 395 307 325 L 385 396 L 341 502 L 155 533","#1b4563");
  paint("M 203 312 C 238 330 293 315 309 301 L 352 349 C 296 399 183 400 150 371 Z","#cc5e29","#f8b96e",2);
  paint("M 173 340 Q 249 380 336 324 M 170 351 Q 250 392 340 337 M 158 358 Q 251 399 344 345",null,gold,2.3);
  paint("M 153 375 Q 176 378 216 380 Q 188 405 177 493 L 128 492 Z","#c85626","#f1a054",2.1);
  disk(276,242,5.3,gold);
  paint("M 276 246 L 276 268",null,"#ffc778",2.9);
  paint("M 276 259 Q 277 275 292 276 Q 277 278 276 294 Q 274 278 260 276 Q 274 274 276 259",gold);
  for(let i=0;i<97;i++)disk(244+seed()*154,397+seed()*74,.2+seed()**3*1.9,"#facc86c2");
  return page;
}
let plate;
export function cameo(p,x,y,r,t=0,hue=gold){
  plate??=silhouette();
  p.light(x,y,r*1.49,hue,.21);
  p.point(x,y,1,1,0,c=>{
    c.beginPath();c.arc(0,0,r,0,tau);c.clip();c.drawImage(plate,-r,-r,r*2,r*2);
  });
  halo(p,x,y,r,1,hue,{width:r*.019});
  halo(p,x,y,r*1.048,1,hue,{width:r*.0063,alpha:.79});
  const a=-1.24+t*.038;
  p.star(x+r*Math.cos(a)*p.M/p.W,y+r*Math.sin(a)*p.M/p.H,.139*r,hue,.94);
}
