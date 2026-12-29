// Listen to a lesson with the same sound files, levels, pans, decays
// and speech automation as the work. The browser renders at 1× without
// a microphone, sound card, video export or private recording session.
import {spawnSync} from "node:child_process";
import {existsSync,readFileSync as read} from "node:fs";
import {mkdir} from "node:fs/promises";
import {build} from "esbuild";
import {chromium} from "playwright";
import {direction} from "../../../vision/mathematik/einstiege/index.js";
import {load} from "../../../vision/mathematik/plan.mjs";

const dir=".look/math/tonstudio-6/render/";
const grade=load().years.find(y=>y.grade===6).topics.flatMap(t=>t.works);
const wanted=process.argv.slice(2);
const films=wanted.includes("--films"),measure=wanted.includes("--measure");
if(!wanted.length)throw Error("Kurznamen wie a16 d11 l01 l08 oder --films angeben.");
const works=grade.filter(w=>wanted.includes(w.id.slice(3))||films&&["E","F"].includes(w.format));
if(!works.length)throw Error("Kein Werk in Klasse 6 gefunden.");
await mkdir(dir,{recursive:true});
const {outputFiles}=await build({entryPoints:["shared/math/audio/six/mix.js"],bundle:true,format:"iife",
  globalName:"studio",write:false,target:"es2022"});
const browser=await chromium.launch();
const bytes=path=>read(path).toString("base64");
const rate=48000;
// Each offline render allocates several full-length PCM buffers. Retire
// the renderer regularly instead of retaining a whole year in Chromium.
async function printBatch(batch){
  const page=await browser.newPage({offline:true});
  await page.addScriptTag({content:outputFiles[0].text});
  await page.evaluate(async data=>{
    window.decode=(ctx,src)=>ctx.decodeAudioData(Uint8Array.fromBase64(src).buffer);
    window.bank=studio.recordings(()=>Uint8Array.fromBase64(data).buffer);
  },bytes("shared/math/audio/six/tal.ogg"));
  const pcm=[];
  await page.exposeFunction("saveBlock",s=>{pcm.push(Buffer.from(s,"base64"));});
  for(const {id,seconds,format} of batch){
    const base="src/"+id+"/stimme";
    const voice=existsSync(base+".ogg")?bytes(base+".ogg"):null;
    const lines=voice?JSON.parse(read(base+".json")):[];
    const film=["E","F"].includes(format);
    const events=film?JSON.parse(direction(id).effects):[];
    const length=film?seconds:Math.ceil((lines.at(-1)?.[2]??0)+6);
    // Example interactions after the opening question. No time pressure,
    // autoplay, hints or answers in the lesson itself.
    if(id==="m06a01"){
      const t=lines[0][2]+.65;
      events.push([t,"scatter",-.36,.29,.77,1.04],[t+.52,"paper",.22,.22,.43],[t+.76,"tap",.24,.24,.72,1/1.13]);
    }
    if(id==="m06l08")events.push([lines[0][2]+1,"check",0,0,1],[lines[0][2]+3.1,"close",0,0,1]);
    const peak=await page.evaluate(async({rate,length,voice,events,lines,film,measure})=>{
      const ctx=new OfflineAudioContext(2,Math.round(length*rate),rate);
      const bus=studio.mixer(ctx),vary=studio.variations();
      if(voice){
        const source=ctx.createBufferSource();
        source.buffer=await decode(ctx,voice);
        source.connect(ctx.destination);
        source.start();
        for(const [,a,b] of lines){
          bus.duck(true,Math.max(0,a-.13));bus.duck(false,b);
        }
      }
      for(const [time,name,pan=0,to=pan,level=.8,speed=1] of events){
        const event=vary({time,name,pan,to,level,speed,layer:film?"film":"hand"});
        bus.play(await bank.clip(ctx,event.name),event);
      }
      const print=await ctx.startRendering();
      const left=print.getChannelData(0),right=print.getChannelData(1);
      const block=240000;
      let peak=0;
      for(let from=0;from<left.length;from+=block){
        const n=Math.min(block,left.length-from),pcm=measure?null:new Float32Array(2*n);
        for(let i=0;i<n;++i){
          const l=left[i+from],r=right[i+from];
          peak=Math.max(peak,Math.abs(l),Math.abs(r));
          if(pcm){pcm[2*i]=l;pcm[2*i+1]=r;}
        }
        if(pcm)await saveBlock(new Uint8Array(pcm.buffer).toBase64());
      }
      return peak;
    },{rate,length,voice,events,lines,film,measure});
    const wav=dir+id+".wav";
    if(!(peak>0&&peak<1))throw Error(id+" · unzulässiger Spitzenwert "+peak);
    console.log(id,length+" s",lines.length+" Zeilen",events.length+" Geräusche",(20*Math.log10(peak)).toFixed(2)+" dBFS");
    if(measure)continue;
    const result=spawnSync("ffmpeg",["-nostdin","-loglevel","error","-f","f32le","-ar",String(rate),"-ac","2",
      "-i","pipe:0","-c:a","pcm_s24le","-y",wav],{input:Buffer.concat(pcm)});
    if(result.status!==0)throw Error(result.stderr?.toString()||String(result.error));
    pcm.length=0;
  }
  await page.close();
}
try{
  for(let i=0;i<works.length;i+=6)await printBatch(works.slice(i,i+6));
}finally{await browser.close();}
