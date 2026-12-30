import { spawn, execFileSync } from "node:child_process";
import { once } from "node:events";
import { createHash } from "node:crypto";
import { mkdir, readFile, readdir, rename, copyFile, stat, writeFile } from "node:fs/promises";
import { machine, projector } from "./projector.mjs";
import { home, folders, select } from "./programme.mjs";

// A print uses the same scene clock as Ascent. Nothing is screen-recorded,
// so a busy GPU cannot introduce duplicate pictures or change the timing.
const fps=24;
const formats={
  wide:{w:1920,h:1080,cc:false},
  phone:{w:1008,h:1792,cc:true},
};
const input=".look/first/renders";
const requested=select();
const modes=process.env.FORMAT?[process.env.FORMAT]:Object.keys(formats);
for(const mode of modes)if(!formats[mode])throw Error("FORMAT is wide or phone");

async function fingerprint(name,mode){
  const h=createHash("sha256");
  h.update(JSON.stringify(formats[mode]));
  for(const path of ["tools/light/print.mjs","tools/light/projector.mjs",input+"/"+name+".wav"]){
    h.update(await readFile(path));
  }
  const root="works/"+name+"/";
  const files=(await readdir(root,{recursive:true,withFileTypes:true})).filter(f=>f.isFile())
    .map(f=>f.parentPath+"/"+f.name).sort();
  for(const path of files){
    if(/(preview\.webp|work\.json)$/.test(path))continue;
    h.update(path);h.update(await readFile(path));
  }
  return h.digest("hex");
}

export function verify(target,num,w,h){
  const probe=JSON.parse(execFileSync("ffprobe",["-v","error","-show_streams","-show_format","-of","json",target],{encoding:"utf8"}));
  const [v,a]=probe.streams;
  if(v.codec_name!=="h264"||v.pix_fmt!=="yuv420p"||v.width!==w||v.height!==h||v.color_space!=="bt709"||
    v.r_frame_rate!==fps+"/1"||Number(v.nb_frames)!==num||a.codec_name!=="aac"||a.channels!==2||a.sample_rate!=="48000"||
    Math.abs(Number(v.duration)-num/fps)>.001||Math.abs(Number(a.duration)-num/fps)>.028||
    Number(probe.format.bit_rate)>24e6||Number(probe.format.size)>500e6)throw Error("Unexpected print "+target);
  return [v.nb_frames+" frames",Math.round(probe.format.size/1e6)+" MB",Number(v.duration).toFixed(3)+" s"].join(" / ");
}

async function make(browser,film,mode){
  const {name,file,title}=film;
  const {w,h,cc}=formats[mode];
  const base=home+"/"+folders[mode];
  await mkdir(base,{recursive:true});
  const target=base+"/"+file+".mp4",part=base+"/."+file+".part.mp4";
  const stamp=input+"/"+name+"-"+mode+".json";
  const mix=input+"/"+name;
  const score=JSON.parse(await readFile("src/"+name+"/score.json","utf8"));
  const num=Math.round(score.duration*fps);
  const fingerprintBefore=await fingerprint(name,mode);
  if(!cc)await copyFile(mix+".srt",base+"/"+file+".en.srt");
  if(!process.env.REDRAW){
    const memo=await readFile(stamp,"utf8").then(JSON.parse).catch(()=>null);
    if(memo?.fingerprint===fingerprintBefore&&await stat(target).then(s=>s.size===memo.bytes).catch(()=>false)){
      console.log("Kept",target,verify(target,num,w,h));return;
    }
  }
  const {page,check,renderer,duration}=await projector(browser,name,w,h);
  if(Math.abs(score.duration-duration)>.0001)throw Error("Build "+name+" before printing");
  console.log(new Date().toISOString(),mode,name,renderer);
  await page.evaluate(([w,h])=>measure(w,h),[w,h]);
  const filter="scale=iw:ih:in_color_matrix=bt601:out_color_matrix=bt709:in_range=pc:out_range=tv:flags=accurate_rnd+full_chroma_int,format=yuv420p,setsar=1";
  const job=spawn("ffmpeg",[
    "-hide_banner","-loglevel","error","-xerror","-y","-filter_threads","2",
    "-f","image2pipe","-framerate",String(fps),"-c:v","mjpeg","-threads","2","-i","pipe:0","-i",mix+".wav",
    "-map","0:v:0","-map","1:a:0","-map_metadata","-1","-vf",filter,
    "-c:v","libx264","-threads","5","-preset","slow","-g","48","-bf","2","-profile:v","high","-level:v","4.1",
    "-crf","15","-maxrate","19M","-bufsize","16M","-video_track_timescale","24000",
    "-colorspace","bt709","-color_trc","bt709","-color_primaries","bt709","-color_range","tv",
    "-c:a","aac","-b:a","320k","-ar","48000","-ac","2","-movflags","+faststart",
    "-metadata","title="+title,"-metadata","artist=bitsperity","-metadata","album=First Light",
    "-metadata:s:a:0","language=eng",part
  ],{stdio:["pipe","ignore","inherit"]});
  let failed;
  job.stdin.on("error",err=>{failed=err});
  const finished=once(job,"close");
  const t0=Date.now();
  try{
    for(let i=0;i<num;i++){
      const data=await page.evaluate(([t,cc])=>photograph(t,cc,false,"image/jpeg",.974).image,[i/fps,cc]);
      check();
      if(failed)throw failed;
      if(job.exitCode!==null||data.length<10000)throw Error("Missing frame "+i+"/"+num);
      const bytes=Buffer.from(data,"base64");
      if(bytes[0]!==255||bytes[1]!==216||bytes.at(-1)!==217)throw Error("Incomplete frame "+i);
      await new Promise((resolve,reject)=>job.stdin.write(bytes,err=>err?reject(err):resolve()));
      if(i%120===0)console.log(mode,name,i+"/"+num,Math.round((Date.now()-t0)/1000)+"s");
    }
    job.stdin.end();
    if((await finished)[0]!==0)throw Error("Encoding failed for "+target);
    if(await fingerprint(name,mode)!==fingerprintBefore)throw Error("Input changed while printing "+target);
    const metrics=verify(part,num,w,h);
    await rename(part,target);
    const bytes=(await stat(target)).size;
    await writeFile(stamp,JSON.stringify({fingerprint:fingerprintBefore,bytes,metrics}));
    console.log("Ready",target,metrics);
  }finally{
    if(job.exitCode===null)job.kill();
    await page.close();
  }
}

for(const film of requested){
  const browser=await machine();
  try{
    for(const mode of modes)await make(browser,film,mode);
  }finally{await browser.close()}
}
