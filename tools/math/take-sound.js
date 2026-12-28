// Optional authoring step. Only the four short dry sounds go in the
// repository. The master and the private continuation file stay outside.
import { execFileSync } from "node:child_process";
import { writeFile } from "node:fs/promises";
import { predictor,unpack } from "../../shared/math/audio/sample.js";

const rate=18000;
const takes={drop:[.051,.275],click:[3.212,3.292],grit:[3.495,3.685],splash:[9.208,9.808]};
const file=process.argv[2];
if(!file)throw Error("Pfad zur Tonaufnahme fehlt");
const data=execFileSync("ffmpeg",["-nostdin","-loglevel","error","-i",file,"-af","highpass=f=70,highpass=f=70",
  "-ac","1","-ar",String(rate),"-f","f32le","pipe:1"],{maxBuffer:4000000});
const samples=new Float32Array(data.buffer,data.byteOffset,data.byteLength/4);

function pack(frame){
  const p=predictor(),out=Buffer.alloc(frame.length/2);
  for(let i=0;i<frame.length;i++){
    const d=Math.round(frame[i]*32768)-p.value;
    const c=(d<0?8:0)+Math.min(7,Math.floor(Math.abs(d)*4/p.scale));
    p.read(c);
    out[i>>1]|=c<<(i%2*4);
  }
  return out.toString("base64");
}

const bank={};
for(const [name,[a,b]] of Object.entries(takes)){
  const frame=samples.slice(Math.round(a*rate),Math.round(b*rate));
  if(!frame.length||frame.length%2)throw Error("Zeitgrenzen prüfen");
  const peak=Math.max(...frame.map(Math.abs));
  if(!(peak>1e-5))throw Error("Leere Aufnahme");
  const raw=frame.map((v,i)=>.84*v/peak*Math.min(1,i/115,(frame.length-1-i)/358));
  bank[name]=pack(raw);
  const actual=unpack(bank[name]);
  const power=x=>x.reduce((sum,v)=>sum+v*v,0);
  const dB=(u,v)=>10*Math.log10(u/v);
  console.log(name,actual.length,"Samples",dB(power(actual),actual.length).toFixed(1),"dBFS RMS",
    dB(power(raw),power(actual.map((v,i)=>v-raw[i]))).toFixed(1),"dB SNR");
}
await writeFile(new URL("../../shared/math/audio/takes.js",import.meta.url),
  "// Local sound effects · see tools/math/take-sound.js\nexport const sampleRate="+rate+";\nexport const takes="+JSON.stringify(bank,null,2)+";\n");
