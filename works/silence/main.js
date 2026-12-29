await document.querySelector("#together-wait img").decode().catch(() => {}); await new Promise((seen) => setTimeout(seen, 350));
var Ny=Object.defineProperty;var Dy=(i,e)=>{for(var t in e)Ny(i,t,{get:e[t],enumerable:!0})};var Mt=["nib","page","stream"];var _t={de:{question:"Wo kann Ida die zweite Strophe nachlesen?",simple:"Ein Relay ist ein Rechner, der Beitr\xE4ge annimmt und weitergibt. Selbst wenn dort noch eine Kopie liegt, muss deine App wissen, wo sie suchen soll.",detail:"Auf Nostr kannst du zwei Listen in einer Nachricht ver\xF6ffentlichen. Auf deinen Schreibrelays suchen andere nach deinen Beitr\xE4gen. An deine Leserelays schicken sie Beitr\xE4ge, in denen sie dich erw\xE4hnen.",tryIt:"Die S\xE4ngerin zieht ans andere Ende des Tals. Wo m\xFCsste sie ihre neue Adresse hinterlassen, damit ihr Publikum sie findet?"},en:{question:"Where can Ida find the second verse?",simple:"A relay is a computer that accepts posts and passes them on. Even if a copy survives there, your app needs to know where to look.",detail:"On Nostr you can publish two lists in a single message. Other apps look for your posts on your write relays. They send posts that mention you to your read relays.",tryIt:"The singer moves across the valley. Where could she leave her new address so her listeners can find her?"},sources:[["Nostr \xB7 NIP-65","https://github.com/nostr-protocol/nips/blob/master/65.md"],["Nostr \xB7 NIP-01","https://github.com/nostr-protocol/nips/blob/master/01.md"]]};var vt={de:{banned:[0,22,38,54,72,104,240,278,296,331,470,488,506,520,556],why:[0,40,60,76,106,132,154,172,208,324,334,372,392,400],idea:[0,20,48,72,108,124,152,164,188,218,320,342,380,396,434,472,490,604,604],stepOne:[0,38,52,88,144,204,228,248,280,402,416,442,478,496,516,536],stepTwo:[0,26,76,98,118,208,252,288,310,334,380,408],stepThree:[0,44,58,96,106,196,222,238,310,324,346],keep:[0,40,56,72,86,130,148,186,236,292,330,342,366],try:[0,22,52,74,98,132,146,162,176,258,274,292,314,330,352,396,432],one:[0,34,46,146,170,204,226,242,360,392,408,432,468],ridge:[0,30,64,88,104,194,232,252,280,298,312,326,346,364,384,400],list:[0,18,30,42,60,106,192,218,234,256,286,388,400],anybody:[0,34,54,90,98,116,188,200,212,226,338,358,372,396],share:[0,22,50,66,88,114,138],take:[0,18,54,70,84,210,234,254,302],next:[0,16,28,64,122,192,210,240,286,296]},en:{banned:[0,26,38,54,82,114,254,329,338,358,376,460,490,522,546,566],why:[0,80,100,118,158,176,200,220,234,332,342,386,416,432],idea:[0,26,152,192,214,236,252,274,306,332,430,466,508,530,552,572,616,648,688,712,738,766,788,804],stepOne:[0,100,118,156,176,210,258,300,334,368,470,494,524,554,580,600,632],stepTwo:[0,84,144,170,194,268,312,340,378,410,460,494],stepThree:[0,38,68,104,122,148,180,262,294,312,356,370,382,404,424,434],keep:[0,82,124,158,180,218,258,272,400,420,454,482],try:[0,16,28,58,120,140,174,194,220,242,256,356,392,434,474,490,500,528],one:[0,26,122,162,202,222,242,344,358,374,402,422],ridge:[0,48,70,100,120,132,210,222,254,280,310,328,352,368,392,408,418],list:[0,22,48,72,126,202,234,242,270,306,362,372],anybody:[11,54,74,122,194,206,236,268,362,392,408,442],share:[0,34,58,92,114,144,168,192],take:[0,32,74,102,126,242,276,292,314,332],next:[0,32,56,78,124,168,190,224,270,294]}};var By="WKWebView API client did not respond to this postMessage",Ko,zy=0,Jo=new Map;function ky(){let i=new Worker("read-asset.js");return i.onmessage=({data:{id:e,bytes:t,type:n,error:s}})=>{let r=Jo.get(e);r&&(Jo.delete(e),s?r.reject(new Error(s)):r.resolve(new Response(t,{headers:{"Content-Type":n}})))},i.onerror=i.onmessageerror=()=>{if(i===Ko){i.terminate(),Ko=void 0;for(let e of Jo.values())e.reject(new Error("Could not read "+e.file));Jo.clear()}},i}async function lr(i){if(!/^(?:[\w-]+\/)*[\w-]+\.(?:bin|json|mp3)$/.test(i))throw new Error("Expected a file of this film");if(!Ko)try{return await fetch(i)}catch(e){if(!globalThis.ascent||e?.message!==By)throw e;Ko??=ky()}return new Promise((e,t)=>{let n=++zy;Ko.postMessage({id:n,file:i}),Jo.set(n,{file:i,resolve:e,reject:t})})}var pt=matchMedia("(prefers-reduced-motion: reduce)").matches,it=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),Ct=(i,e,t)=>i+(e-i)*t,Zt=i=>(i=it(i))*i*(3-2*i),ti=i=>(i=it(i))*i*i*(i*(i*6-15)+10);var Qo=(i,e=1.5)=>1+(e+1)*(it(i)-1)**3+e*(it(i)-1)**2,Lt=(i,e,t,n)=>i+(e-i)*(1-Math.exp(-t*n)),sp=Number(/^#gently-(\d)$/.exec(location.hash)?.[1]??0);function Vy(){sp>=3||(location.replace(`#gently-${sp+1}`),location.reload())}function K0({step:i=()=>{},draw:e=()=>{},resize:t=()=>{},highest:n=2,lowest:s=.6}){let r=Math.max(s,Math.min(devicePixelRatio||1,n)*.6**sp),a=[],o=!1,l,c,h,u=[],d=0,p,f={time:0,paused:!1,seeking:!1,deferPaint:!1,layers:new Set,idle:0,W:innerWidth,H:innerHeight,isTall:innerWidth<innerHeight*.95,touched(){f.idle=0},followAudio(w){c=w,h=void 0},during(w,v=()=>{}){return new Promise(x=>a.push({t:0,seconds:w,fn:v,done:x}))},wait:w=>f.during(w),until(w,v=1/0){return new Promise(x=>a.push({t:0,seconds:v,test:w,done:x}))},async run(w,v=1/30){f.seeking=!0;try{for(let x=0;x<w;x+=v){y(v);for(let b=0;b<6;b++)await null}g(v)}finally{f.seeking=!1}},sharpen(w=2){o=!0,r=w,_()},async start(w){_(),addEventListener("resize",_),document.addEventListener("visibilitychange",()=>{l=void 0}),addEventListener("webglcontextlost",Vy,{capture:!0});for(let v of["pointerdown","pointermove","keydown","wheel"])addEventListener(v,x=>(v!=="pointermove"||x.buttons||x.pointerType==="mouse")&&f.touched(),{capture:!0,passive:!0});w&&await m(w),requestAnimationFrame(M)}};function _(){f.W=innerWidth,f.H=innerHeight,f.isTall=innerWidth<innerHeight*.95,f.ratio=r,t({W:f.W,H:f.H,ratio:r}),f.paused&&g(0)}function g(w){if(e(w),!f.isBlind)for(let v of f.layers)v(f)}async function m(w){let{render:v,debug:x}=w;x.checkShaderErrors=!1,w.render=(R,E)=>w.compile(R,E);try{e(0)}finally{w.render=v,w.setRenderTarget(null)}let b=performance.now()+6e3;for(;performance.now()<b&&!w.info.programs.every(R=>R.isReady());)await new Promise(R=>setTimeout(R,30))}function y(w){f.time+=w,f.idle+=w;let v=a;a=[];for(let x of v){if(x.t+=w,x.test){let b=!!x.test();b||x.t>=x.seconds?x.done(b):a.push(x);continue}x.fn(x.seconds>0?it(x.t/x.seconds):1,x.t),x.t>=x.seconds?x.done():a.push(x)}i(w,f.time)}function S(w){if(o||w>.4||(d+=w,u.push(w)<30&&(u.length<9||d<.8)))return;let v=u.sort((x,b)=>x-b)[u.length>>1];u=[],d=0,p&&v>p.usual*.9?(p.isAgain||r<=s?(r=p.ratio,o=!0):(p.isAgain=!0,r=Math.max(s,r*.65)),_()):v>.026&&r>s?(p={ratio:r,usual:v},r=Math.max(s,r*it(Math.sqrt(.018/v),.5,.85)),_()):p=void 0}function M(w){if(f.paused||document.hidden){l=void 0,requestAnimationFrame(M);return}let v=l===void 0?0:(w-l)/1e3,x=c?.state==="running"?Math.round(c.currentTime*c.sampleRate):void 0,R=v>0&&x!==void 0&&h!==void 0?Math.max(0,x-h)/c.sampleRate:Math.max(0,v);h=x,l=w,v>0&&S(v);let E=Math.min(2,R),I=Math.ceil(E/.05)||1;for(let N=0;N<I;N++)y(E/I);f.deferPaint||g(Math.min(.05,R)),requestAnimationFrame(M)}return f}function Q0(){try{let i=navigator.audioSession;if(i)return i.type!=="auto"?!1:(i.type="playback",i.type!=="playback")}catch{return!0}return CSS.supports("-webkit-touch-callout","none")}function j0(i,e,t){let n,s,r=!1,a=()=>{},o,l=()=>r||document.hidden,c=()=>n&&!n.paused&&n.readyState<2,h=()=>!l()&&i.state==="running"&&c();function u(){h()?o??=setTimeout(()=>{o=void 0,h()&&d()},1e3):(clearTimeout(o),o=void 0),a()}function d(){if(n&&(n.pause(),n.srcObject&&(n.srcObject=null),n=void 0),s){e.disconnect(s);for(let g of s.stream.getTracks())g.stop();s=void 0}e.connect(i.destination),u()}if(t&&i.createMediaStreamDestination)try{n=new Audio,s=e.connect(i.createMediaStreamDestination()),n.srcObject=s.stream;for(let g of["playing","pause","waiting"])n.addEventListener(g,u);n.addEventListener("error",()=>{n&&d()})}catch{d()}else d();function p(g=!1){l()||i.state==="closed"||((g||i.state!=="running")&&i.resume().catch(()=>u()),n?.paused&&(n.play().catch(m=>{!n||l()||(m.name==="NotAllowedError"||m.name==="AbortError"?u():d())}),u()))}function f(){l()?(n?.pause(),i.state!=="closed"&&i.suspend().catch(()=>u())):p(!0),u()}let _=()=>p();for(let g of["pointerdown","pointerup","touchend","keydown","click"])addEventListener(g,m=>_(m),{capture:!0,passive:!0});return i.addEventListener("statechange",()=>u()),document.addEventListener("visibilitychange",f),addEventListener("pageshow",()=>p()),{wake:p,hold(g){r=g,f()},get waiting(){return!l()&&(i.state!=="running"||n?.paused||!!c())},bindControl(g,m){a=g,_=m}}}function eg(i,e,t){let n=()=>!e.muted&&e.playback.waiting,s=()=>{let o=!e.muted&&!n();i.setAttribute("aria-label",o?t().soundOff:t().soundOn),i.setAttribute("aria-pressed",String(o)),n()?i.dataset.tap=t().tap:delete i.dataset.tap},r=!1;function a(o){let l=o.composedPath().includes(i);(o.type==="pointerdown"||o.type==="keydown")&&(r=!1),!(o.type==="click"&&l)&&n()&&(l&&(r=!0),e.playback.wake())}return i.onclick=()=>{!r&&!n()&&e.toggle(),r=!1,e.muted||e.playback.wake(),s()},e.playback.bindControl(s,a),s}var tg=[62,69,71,66],Hy=[67,69,64,62];var Wy={alone:[38,45],night:[38,45,52,57],open:[38,45,50,57,64],warm:[43,50,54,59,66],tense:[37,45,52,55,64],dark:[35,42,47,50,57],lift:[40,47,55,59,66],hope:[33,45,52,59,61,64],home:[38,45,50,54,57,62,69]},ss=i=>440*2**((i-69)/12),Ie,el,sg,op,lp,tl,nl,hr,cr=!1,yi,jh,rg=Q0(),rp=new Map,ag=[],ni={chord:"alone",loud:0,open:500},ap=new Map,ng,kt=(i,e)=>{let t=new GainNode(Ie,{gain:i});return e&&t.connect(e),t};function og(i){let e=Float32Array.from({length:4097},(r,a)=>{let o=(a/2048-1)*2,l=Math.abs(o);return l<=.596?o:Math.sign(o)*(.596+.081*Math.tanh((l-.596)/.081))}),t=new WaveShaperNode(i,{curve:e,oversample:"2x"}),n=new GainNode(i,{gain:cr?0:1,channelCount:2,channelCountMode:"explicit"}),s=new GainNode(i,{gain:.98});return s.connect(n),n.connect(new GainNode(i,{gain:.5})).connect(t),{master:n,voice:s,output:t}}function Xy(){Ie=new AudioContext({latencyHint:"interactive"}),{master:el,voice:sg,output:op}=og(Ie),jh=j0(Ie,op,rg),lp=kt(.37,el);let i=new DynamicsCompressorNode(Ie,{threshold:-34,knee:20,ratio:3,attack:.02,release:.5});i.connect(lp),tl=kt(1,i);let e=Math.floor(Ie.sampleRate*4.6),t=Ie.createBuffer(2,e,Ie.sampleRate);hr=Ie.createBuffer(1,Ie.sampleRate*3,Ie.sampleRate);let n=hr.getChannelData(0);for(let a=0;a<n.length;a++)n[a]=Math.random()*2-1;for(let a of[0,1]){let o=t.getChannelData(a),l=0;for(let c=0;c<e;c++){let h=c/Ie.sampleRate;h<.018||(l+=(Math.random()*2-1-l)*(.12+.55*Math.exp(-h*1.5)),o[c]=l*Math.exp(-h*1.35)*(1-c/e))}}let s=new ConvolverNode(Ie,{buffer:t});nl=kt(1,s),s.connect(kt(.9,i));for(let a=0;a<7;a++){let o=kt(0,tl);o.connect(kt(.6,nl));let l=new BiquadFilterNode(Ie,{type:"lowpass",frequency:500,Q:.3});l.connect(o);let c=[-6,5].map((h,u)=>{let d=new OscillatorNode(Ie,{type:u?"triangle":"sawtooth",frequency:110,detune:h});return d.connect(kt(u?.9:.42,l)),d.start(),d});ag.push({loud:o,filter:l,tones:c})}let r=new AudioBufferSourceNode(Ie,{buffer:hr,loop:!0});r.connect(new BiquadFilterNode(Ie,{type:"lowpass",frequency:650,Q:.2})).connect(kt(.072,el)),r.start(),Qh(.05)}function Qh(i){if(!Ie)return;let e=Array.isArray(ni.chord)?ni.chord:Wy[ni.chord];ag.forEach((t,n)=>{let s=e[n];if(t.loud.gain.setTargetAtTime(s===void 0?0:ni.loud*.055/(1+n*.28),Ie.currentTime,i),t.filter.frequency.setTargetAtTime(ni.open,Ie.currentTime,i),s!==void 0)for(let r of t.tones)r.frequency.setTargetAtTime(ss(s),Ie.currentTime,.35)})}function qy(i,e){let t=`${i}:${e}`;if(ap.has(t))return ap.get(t);let n=Ie.sampleRate,s=Math.round(n/ss(i)),r=Ie.createBuffer(1,n*3,n),a=r.getChannelData(0),o=0;for(let l=0;l<s;l++)a[l]=o+=(Math.random()*2-1-o)*(1-e);for(let l=s;l<a.length;l++)a[l]=(a[l-s]*.5+a[l-s+1>=0?l-s+1:0]*.5)*.9965;return ap.set(t,r),r}var ig={glass:{partials:[[1,.6,3.6],[2.76,.22,2],[5.4,.1,1.1],[8.9,.04,.6]],attack:.004},bell:{partials:[[.5,.26,5.5],[1,.5,4.4],[1.19,.2,3.2],[1.5,.14,2.4],[2,.26,2.4],[2.74,.1,1.4],[4.07,.06,.7]],attack:.003},bowl:{partials:[[1,.6,7],[1.004,.5,7],[2.71,.24,4.5],[5.15,.09,2.2]],attack:.06},gong:{partials:[[.5,.5,6],[1,.42,5],[1.48,.22,3.6],[2.09,.16,2.8],[2.62,.12,2],[3.4,.07,1.4]],attack:.03},wood:{partials:[[1,.7,.55],[3.93,.24,.14],[9.2,.08,.05]],attack:.002},ice:{partials:[[1,.42,1.5],[2.31,.3,.9],[4.17,.18,.5],[7.03,.12,.3]],attack:.002},grain:{partials:[[1,.5,.32],[2.01,.2,.16],[6.3,.18,.02]],attack:.001},piano:{partials:[[1,.6,3.2],[2.001,.28,2.2],[3.004,.13,1.5],[4.01,.08,1],[5.02,.04,.7]],attack:.004},deep:{partials:[[.25,.7,5],[.5,.6,4],[1,.2,2.6],[1.5,.05,1.4]],attack:.02}},$y={organ:{waves:[["sine",.5,.5],["sine",1,.6],["sine",2,.3],["sine",3,.12],["triangle",4,.05]],cut:2600,attack:.09},string:{waves:[["sawtooth",1,.22],["sawtooth",1.003,.2],["sawtooth",.5,.1]],cut:1700,attack:.16,shake:5.2},whistle:{waves:[["sine",2,.5],["triangle",2,.06]],cut:5e3,attack:.07,shake:5.6,air:.05},horn:{waves:[["sawtooth",.5,.28],["sawtooth",.502,.24],["sine",.25,.3]],cut:620,attack:.12}},Yy={ah:[[760,1,7],[1180,.5,9],[2800,.22,11]],oo:[[340,1,6],[820,.28,9],[2500,.06,11]]};function jo(i,e,t,n){let s=kt(e),r=new StereoPannerNode(Ie,{pan:Math.max(-1,Math.min(1,t))});return s.connect(r),r.connect(tl),r.connect(kt(n,nl)),s}var St={get playback(){return jh},get usePlayer(){return rg},hold(i){jh.hold(i)},async shore(i=!1){let e=Ie.currentTime;ng??=lr("shore.mp3").then(c=>c.arrayBuffer()).then(c=>Ie.decodeAudioData(c)).catch(()=>{});let t=await ng,n=i?8:3.8,s=Ie.currentTime-e;if(!t||s>=n-1||!St.isAwake)return;let r=new AudioBufferSourceNode(Ie,{buffer:t}),a=kt(0,lp);r.connect(a);let o=Ie.currentTime,l=e+n;a.gain.linearRampToValueAtTime(.27,o+.45),a.gain.setTargetAtTime(0,Math.max(o+.45,l-1.5),.28),r.start(o,(i?5:0)+s,l-o)},load(i){return rp.has(i)||rp.set(i,lr("sound/"+i+".mp3").then(e=>{if(!e.ok)throw new Error("Missing cue "+i);return e.arrayBuffer()}).then(e=>Ie.decodeAudioData(e))),rp.get(i)},async cue(i,{level:e=1,late:t=0,offset:n=0,duration:s=1/0,fade:r=.04,pan:a=0}={}){let o=Ie.currentTime+t,l=await St.load(i);if(!St.isAwake)return;let c=Math.max(o,Ie.currentTime),h=Math.min(l.duration-n,s)-(c-o);if(h<=0)return;let u=new AudioBufferSourceNode(Ie,{buffer:l}),d=kt(0,el);a?u.connect(new StereoPannerNode(Ie,{pan:a})).connect(d):u.connect(d);let p=Math.min(h/2,r);d.gain.setValueAtTime(0,c),d.gain.linearRampToValueAtTime(e,c+Math.min(p,.18)),d.gain.setValueAtTime(e,c+h-p),d.gain.linearRampToValueAtTime(0,c+h),u.start(c,n+c-o,h)},get isAwake(){return!!Ie&&Ie.state==="running"},get inside(){return Ie?{audio:Ie,out:sg,mix:op,dry:tl,hall:nl,noise:hr,gain:kt}:void 0},get muted(){return cr},review(){if(!yi){let i=new AudioContext({latencyHint:"interactive"});yi={context:i,...og(i)},yi.output.connect(i.destination)}return{...yi,ready:yi.context.resume()}},finishReview(){yi&&yi.context.close(),yi=void 0},toggle(){return cr=!cr,el?.gain.setTargetAtTime(cr?0:1,Ie.currentTime,.08),yi&&yi.master.gain.setTargetAtTime(cr?0:1,yi.context.currentTime,.02),!cr},mood(i,{loud:e=.5,open:t=700,seconds:n=1.6}={}){ni={chord:i,loud:e,open:t},Qh(n)},hush(i=.25){ni={...ni,open:Math.min(ni.open,440)},Qh(i)},rest(){ni={...ni,open:Math.min(ni.open,510)},Qh(2.5)},note(i,e,{loud:t=.3,pan:n=0,late:s=0,long:r=1.2,wet:a=.5,mouth:o="ah"}={}){if(!Ie||Ie.state!=="running")return;let l=Ie.currentTime+s;if(i in ig){let{partials:c,attack:h}=ig[i],u=jo(l,t,n,a);for(let[d,p,f]of c){let _=ss(e)*d;if(_>15e3)continue;let g=new OscillatorNode(Ie,{frequency:_}),m=kt(0,u),y=f*Math.min(1.4,(440/ss(e))**.35);m.gain.setValueAtTime(0,l),m.gain.linearRampToValueAtTime(p,l+h),m.gain.exponentialRampToValueAtTime(1e-4,l+h+y),g.connect(m),g.start(l),g.stop(l+h+y+.05)}}else if(i==="pluck"||i==="paper"){let c=jo(l,t*1.5,n,a),h=new AudioBufferSourceNode(Ie,{buffer:qy(e,i==="paper"?.82:.45)});h.connect(c),h.start(l)}else{let c=i==="voice",{waves:h,cut:u,attack:d,shake:p,air:f}=c?{waves:[["sawtooth",1,.5],["sawtooth",1.004,.35]],cut:6e3,attack:.14,shake:5}:$y[i],_=jo(l,t*(c?1.4:1),n,a),g=kt(0);g.gain.setValueAtTime(0,l),g.gain.linearRampToValueAtTime(1,l+d),g.gain.setValueAtTime(1,l+Math.max(d,r-.1)),g.gain.setTargetAtTime(0,l+Math.max(d,r-.1),.18);let m=new BiquadFilterNode(Ie,{type:"lowpass",frequency:u,Q:.4});if(c)for(let[S,M,w]of Yy[o])m.connect(new BiquadFilterNode(Ie,{type:"bandpass",frequency:S,Q:w})).connect(kt(M,g));else m.connect(g);g.connect(_);let y=l+r+1.4;for(let[S,M,w]of h){let v=new OscillatorNode(Ie,{type:S,frequency:ss(e)*M});if(v.connect(kt(w,m)),p){let x=new OscillatorNode(Ie,{frequency:p}),b=kt(0,v.detune);b.gain.setValueAtTime(0,l),b.gain.linearRampToValueAtTime(c?22:12,l+Math.min(.7,r)),x.connect(b),x.start(l),x.stop(y)}v.start(l),v.stop(y)}if(f){let S=new AudioBufferSourceNode(Ie,{buffer:hr,loop:!0});S.connect(new BiquadFilterNode(Ie,{type:"bandpass",frequency:ss(e)*2,Q:4})).connect(kt(f,g)),S.start(l),S.stop(y)}}},theme(i,{beat:e=.62,loud:t=.34,answer:n=!0,up:s=0,late:r=0,pan:a=0,wet:o=.7}={}){let l=n?[...tg,...Hy]:tg,c=l.map((h,u)=>u*e+(u>=4?e*.5:0));return l.forEach((h,u)=>St.note(i,h+s,{loud:t,pan:a,wet:o,late:r+c[u],long:u%4===3?e*2.2:e*1.05})),r+c.at(-1)+e*2.5},air({from:i=800,to:e=i,seconds:t=.5,loud:n=.2,pan:s=0,late:r=0,q:a=.8,attack:o=.02,type:l="bandpass",wet:c=.35}={}){if(!Ie||Ie.state!=="running")return;let h=Ie.currentTime+r,u=kt(0,jo(h,1,s,c));u.gain.setValueAtTime(1e-4,h),u.gain.exponentialRampToValueAtTime(n,h+o),u.gain.exponentialRampToValueAtTime(1e-4,h+o+t);let d=new BiquadFilterNode(Ie,{type:l,frequency:i,Q:a});d.frequency.setValueAtTime(i,h),d.frequency.exponentialRampToValueAtTime(e,h+o+t);let p=new AudioBufferSourceNode(Ie,{buffer:hr,loop:!0});p.connect(d).connect(u),p.start(h,Math.random()*2),p.stop(h+o+t+.1)},thump({note:i=38,loud:e=.8,seconds:t=1.4,late:n=0}={}){if(!Ie||Ie.state!=="running")return;let s=Ie.currentTime+n,r=kt(0,jo(s,pt?e*.5:e,0,.3)),a=new OscillatorNode(Ie,{frequency:ss(i)*2.4});a.frequency.setValueAtTime(ss(i)*2.4,s),a.frequency.exponentialRampToValueAtTime(ss(i),s+.09),r.gain.setValueAtTime(1,s),r.gain.exponentialRampToValueAtTime(1e-4,s+t),a.connect(r),a.start(s),a.stop(s+t)},bed({frequency:i=500,loud:e=0,q:t=.5,type:n="lowpass",breath:s=0,wet:r=.15,pan:a=0}={}){let o={frequency:i,loud:e,pan:a},l,c=()=>{if(l||!Ie)return;let h=new StereoPannerNode(Ie,{pan:a});h.connect(tl),h.connect(kt(r,nl));let u=kt(0,h),d=new BiquadFilterNode(Ie,{type:n,frequency:i,Q:t}),p=new AudioBufferSourceNode(Ie,{buffer:hr,loop:!0});if(p.connect(d).connect(u),p.start(0,Math.random()*2),s){let f=new OscillatorNode(Ie,{frequency:s}),_=kt(1,h);u.disconnect(),u.connect(_),f.connect(kt(.45,_.gain)),f.start()}l={level:u,filter:d,side:h}};return{set(h,u=.15){o={...o,...h},c(),l&&(l.level.gain.setTargetAtTime(o.loud,Ie.currentTime,u),l.filter.frequency.setTargetAtTime(o.frequency,Ie.currentTime,u),l.side.pan.setTargetAtTime(o.pan,Ie.currentTime,u))}}}};Xy();jh.wake();var{abs:ea,sin:il,cos:lg,min:kn,max:ur,floor:rs}=Math;function ta(i,e){for(let[t,n]of e)i.addColorStop(t,n);return i}function Zy(i,e,t,n){let s=e/2,r=t*.94,a=kn(e,t);i.fillStyle=ta(i.createLinearGradient(0,0,0,t),[[0,"#030919"],[.34,"#0a2036"],[.62,"#194155"],[.8,"#517078"],[1,"#f5b879"]]),i.fillRect(0,0,e,t),i.fillStyle=ta(i.createRadialGradient(s,r,0,s,r,ur(e*.43,t*.8)),[[0,"#fff3ba"],[.13,"#ffbd70df"],[.32,"#ef88585a"],[.58,"#d28a6122"],[1,"#dc734400"]]),i.fillRect(0,0,e,t);for(let o=0;o<140;o++){let l=n(),c=(.32+l*.44-.09*il(l*3)+(n()-.5)*.11)*e,h=t*(1-l),u=a*(.033+n()*.16);i.fillStyle=ta(i.createRadialGradient(c,h,0,c,h,u),[[0,o%4?"#7eb9fe06":"#c5e0dc0b"],[1,"#7ca6f200"]]),i.fillRect(c-u,h-u,2*u,2*u)}for(let o=0;o<3200;o++){let l=n(),c=o<1900?.32+l*.44-.09*il(l*3)+(n()+n()+n()-1.5)*.14:n(),h=n()**6*(o<1900?1.1:1.68)*a/640+.66,u=c*e,d=t*(1-l);i.globalAlpha=kn(.9,l*n()*(o<1900?.73:1.25)),i.fillStyle=o%4===1?"#ffe8b7":"#c3e3f7",i.fillRect(u,d,h,h),o>1900&&h>1.8&&n()<.3&&(i.globalAlpha*=.52,i.fillRect(u+h*.5,d-h*1.5,.85,h*4),i.fillRect(u-h*1.5,d+h*.5,h*4,.85))}i.globalAlpha=1}function Jy(i,e,t,n){let s=new Float32Array(e+1);function r(o,l,c){if(l-o<2)return;let h=o+l>>1;s[h]=(s[o]+s[l])*.5+(n()-.5)*c,r(o,h,c*.62),r(h,l,c*.62)}let a=0;for(let[o,l]of i){let c=rs(o*e);s[c]=l,r(a,c,t*Math.sqrt((c-a)/e)),a=c}return s}function Ky(i,e,t,n,s){i.beginPath();let r=e+(s()-.5)*n*.074,a=kn(18,3+rs(n/6));for(let o of[-1,1]){i.moveTo(e,t),i.lineTo(r,t-n);for(let l=1;l<=a;l++){let c=l/a,h=t-n*(1-c),u=e+(1-c)*(r-e),d=n*o*Math.sqrt(c)*(.04+s()*.11);i.lineTo(u+d*.55,h-.31*ea(d)),i.lineTo(u+d,h+(s()-.2)*ea(d)*.44),i.lineTo(u+d*.2,h-n*.045)}}i.fill()}function Qy(i,e,t,n){let s=kn(e*.74,t),r=[[[0,.31],[.15,.44],[.27,.21],[.34,.26],[.39,.13],[.54,.076],[.65,.26],[.74,.18],[.83,.39],[1,.44]],[[0,.54],[.085,.62],[.155,.39],[.22,.46],[.32,.206],[.42,.106],[.48,.05],[.65,.13],[.765,.4],[.84,.35],[.94,.58],[1,.51]],[[0,.22],[.17,.325],[.28,.14],[.4,.09],[.57,.025],[.69,.13],[.86,.29],[1,.34]],[[0,.39],[.12,.24],[.31,.06],[.5,.017],[.61,.036],[.75,.14],[.91,.24],[1,.2]],[[0,.23],[.16,.094],[.34,.016],[.55,0],[.67,.013],[.85,.082],[1,.24]],[[0,.13],[.1,.063],[.29,-.02],[.69,-.04],[.94,.09],[1,.09]]],a=["#9b7772","#433e56","#253449","#14293a","#0b1c2b","#06101c"];r.forEach((o,l)=>{let c=Jy(o,e,[.16,.23,.081,.06,.045,.032][l],n);if(l>=4)for(let u=0;u<=e;u++)c[u]*=kn(1,ur(0,(ea(u/e-.5)-.06)*17));i.fillStyle=a[l],i.beginPath(),i.moveTo(0,t);for(let u=0;u<=e;u++)i.lineTo(u,t-c[u]*s);if(i.lineTo(e,t),i.fill(),l<=1)for(let u=1;u<e;u+=2){let d=u<e/2?1:-1,p=c[u]-c[kn(e,ur(0,u+d*rs(.047*s)))];if(c[u]<.22)continue;let f=t-c[u]*s,_=s*(.1+ea(p))*(.19+n()*.82),g=-d*_*(.29+.17*il(u*65/e));i.fillStyle=p>.028?"#ffb67315":"#160c2912",i.beginPath(),i.moveTo(u,f),i.lineTo(u+d*1.8,f+3),i.lineTo(u+g*.47+d*3,f+_*.3),i.lineTo(u+g,f+_),i.lineTo(u+g*.74,f+_*.38),i.fill()}else for(let u=0;u<e;u+=ur(1,rs((.35+n())*s*.0043*(l-1)))){if(c[u]<=.002||ea(u/e-.5)<.062)continue;let d=l===5?.045+.67*(2*ea(u/e-.5))**12:.005*(l-1)**2,p=s*d*(.23+n()**2);Ky(i,u,t-c[u]*s+p*.19,p,n)}if(l>=4)return;i.fillStyle=ta(i.createLinearGradient(0,t-s*.27,0,t),[[0,"#7594a300"],[.68,"#a8c0b825"],[1,"#d9dcc585"]]),i.fillRect(0,t-s*.27,e,s*.27);let h=kn(e*.39,t*.68)*(1-l*.14);i.fillStyle=ta(i.createRadialGradient(e/2,t,0,e/2,t,h),[[0,"#ffd389b3"],[.54,"#ffa75333"],[1,"#ffad5c00"]]),i.fillRect(e/2-h,t-h,2*h,h)})}function jy(i,e,t){i.width=e,i.height=t;let n=i.getContext("2d",{alpha:!1}),s=35634,r=()=>(s=Math.imul(1664525,s)+1013904223>>>0)/4294967296,a=rs(t*.599);Zy(n,e,a,r),Qy(n,e,a,r);let o=document.createElement("canvas"),l=t-a;o.width=e,o.height=l;let c=o.getContext("2d");c.translate(0,l),c.scale(1,-1),c.drawImage(i,0,a-l,e,l,0,0,e,l);let h=ta(n.createLinearGradient(0,a,0,t),[[0,"#0b122633"],[.15,"#06142abc"],[.31,"#040f20e6"],[1,"#010713f3"]]),u=Array.from({length:490},()=>{let d=r()**2,p=r()<.56;return{x:p?e/2+(r()+r()-1)*kn(e,t)*(.045+d*.46):r()*e,v:d,bright:p,phase:r()*6.28,length:kn(e,t)*(.004+d*.11)*r()}});return d=>{let p=kn(e,t);for(let f=0;f<l;){let _=f/l,g=kn(l-f,1+rs(_*p*.015)),m=lg(f*.41+d*1.8)+il(f*1.85-d*1.3),y=m*(1+p*_*.021),S=kn(l-g,ur(0,f+rs(m*(1+_*p*.009)))),M=1+p*_*.043;n.drawImage(o,0,S,e,g,y-M,a+f,e+M*2,g),f+=g}n.fillStyle=h,n.fillRect(0,a,e,l);for(let{x:f,v:_,bright:g,phase:m,length:y}of u){let S=g?.045+.8*(1-_)**14:.115;n.globalAlpha=(.4+.36*lg(d*1.7+m))*S,n.fillStyle=g?"#ffdb87":"#78959f",n.fillRect(f+p*.014*il(d+m),a+l*_,y,1+_*p*.002)}n.globalAlpha=1}}function cg(i){let e=document.createElement("canvas");e.style.cssText="position:absolute;inset:0;width:100%;height:100%;pointer-events:none;",e.setAttribute("aria-hidden","true"),i.append(e);let t=matchMedia("(prefers-reduced-motion: reduce)"),n=0,s=0,r=0,a;function o(u){u-r>=32&&(n+=kn(.05,(u-r)/1e3),r=u,a(n)),s=requestAnimationFrame(o)}function l(){if(!i.isConnected||document.hidden||i.hidden||i.style.opacity==="0")return!1;let u=getComputedStyle(i);return u.opacity!=="0"&&u.display!=="none"&&u.visibility!=="hidden"}function c(){let u=l(),d=document.documentElement.hasAttribute("data-paused");if(u){let p=kn(2,devicePixelRatio,Math.sqrt(18e5/(innerWidth*innerHeight))),f=ur(1,rs(innerWidth*p)),_=ur(4,rs(innerHeight*p));(!a||e.width!==f||e.height!==_)&&(a=jy(e,f,_),a(n))}!u||d||t.matches?(cancelAnimationFrame(s),s=0):s||(r=performance.now(),s=requestAnimationFrame(o))}let h=new MutationObserver(c);h.observe(i,{attributeFilter:["style","class","hidden"]}),h.observe(document.body,{attributeFilter:["class"]}),h.observe(document.documentElement,{attributeFilter:["data-paused"]}),addEventListener("resize",c),document.addEventListener("visibilitychange",c),t.addEventListener("change",c),c()}var na=Object.assign(document.createElement("div"),{id:"together-night"}),eu=Object.assign(document.createElement("img"),{id:"together-star",src:"star.webp",alt:"",draggable:!1});document.body.append(na,eu);cg(na);var Gi=()=>({x:innerWidth/2,y:innerHeight*.42,size:Math.min(innerWidth,innerHeight)*.3}),hp=document.querySelector("#together-wait");function e1(){let i=hp;hp=null,i&&(i.style.opacity=0,setTimeout(()=>i.remove(),500))}var as={...Gi(),light:0,turn:0};function Cs(i){as={...as,...i},eu.style.transform=`translate(${as.x}px, ${as.y}px) rotate(${as.turn}rad) scale(${Math.max(1e-4,as.size/86)})`,eu.style.opacity=as.light,eu.style.visibility=as.light>.003?"visible":"hidden",hp&&as.light>.97&&e1()}Cs({});var hg=(i,e,t,n)=>{let s=Math.sin(t*Math.PI)*n;return{x:Ct(i.x,e.x,t)+s*(e.y-i.y)*.35,y:Ct(i.y,e.y,t)-s*Math.abs(e.x-i.x)*.35,size:i.size*(e.size/i.size)**t}};async function ug(i,{to:e=Gi,hold:t=1,seconds:n=1.7,bend:s=.6,stays:r=!1}={}){St.shore(),performance.now()>3500&&(t*=.3);let a=()=>typeof e=="function"?e():e;await i.during(.5,o=>Cs({...Gi(),light:o,turn:0,size:Gi().size*Ct(.86,1,ti(o))})),await i.during(t,o=>Cs({...Gi(),light:1,size:Gi().size*(1+Math.sin(o*Math.PI)*(pt?0:.05))})),await i.during(pt?.9:n,o=>{let l=ti(o);Cs({...hg(Gi(),a(),pt?o<.5?0:1:l,s),light:pt?Math.abs(o*2-1):1,turn:pt?0:l*Math.PI*.5}),na.style.opacity=1-ti(it((o-.25)/.75))}),na.style.opacity=0,r||await i.during(.5,o=>Cs({...a(),light:1-o}))}async function dg(i,{from:e=Gi,seconds:t=2.2,bend:n=-.5}={}){St.shore(!0);let s=typeof e=="function"?e():e;await i.during(.6,r=>Cs({...s,light:ti(r),turn:0})),await i.during(pt?1:t,r=>{let a=ti(r);Cs({...hg(s,Gi(),pt?r<.5?0:1:a,n),light:pt?Math.abs(r*2-1):1,turn:pt?0:a*Math.PI*.5}),na.style.opacity=ti(it(r/.8))}),Cs({...Gi(),light:1,turn:0}),na.style.opacity=1}var t1=new Map(Object.entries({neunzehnhundertneunundzwanzig:"1929",neunzehnhundertdreiunddrei\u00DFig:"1933",zweitausenddrei:"2003",zweitausendneun:"2009",zweitausenddreizehn:"2013",zweitausendneunzehn:"2019",zweitausendvierundzwanzig:"2024",zweitausendf\u00FCnfundzwanzig:"2025",zweitausendeinhundertvierzig:"2140",f\u00FCnfzehn:"15",sechzehn:"16",achtzehn:"18",neunzehn:"19",zwanzig:"20",einundzwanzig:"21",vierundzwanzig:"24",f\u00FCnfundzwanzig:"25",drei\u00DFig:"30",f\u00FCnfunddrei\u00DFig:"35",sechsunddrei\u00DFig:"36",neununddrei\u00DFig:"39",vierzig:"40",f\u00FCnfundvierzig:"45",f\u00FCnfzig:"50",sechzig:"60",vierundsechzig:"64",f\u00FCnfundsiebzig:"75",achtundsiebzig:"78",f\u00FCnfundneunzig:"95",hundert:"100",hundertzehn:"110",hundertf\u00FCnfundzwanzig:"125",hundertf\u00FCnfzig:"150",zweihundert:"200",tausend:"1.000",dreitausend:"3.000",sechstausendachthundert:"6.800",zehntausend:"10.000",vierundachtzigtausend:"84.000",zweihundertzehntausend:"210.000"})),n1={de:{"m zwei":"M2","f\xFCnfzehn euro zwanzig":"15,20 Euro"},en:{"m two":"M2","fifteen euros twenty":"15.20 euros","the fourth of october":"4 October","nineteen twenty-nine":"1929","nineteen thirty-three":"1933","two thousand and three":"2003","two thousand and nine":"2009","twenty thirteen":"2013","twenty nineteen":"2019","twenty twenty-four":"2024","twenty twenty-five":"2025","twenty-one forty":"2140","a hundred":"100","a hundred and ten":"110","a hundred and twenty-five":"125","a hundred and fifty":"150","two hundred":"200","a thousand":"1,000","three thousand":"3,000","six thousand eight hundred":"6,800","ten thousand":"10,000","eighty-four thousand":"84,000","two hundred and ten thousand":"210,000",fifteen:"15",sixteen:"16",eighteen:"18",nineteen:"19",twenty:"20","twenty-one":"21","twenty-four":"24","twenty-five":"25","thirty-five":"35","thirty-six":"36","thirty-nine":"39",forty:"40","forty-five":"45",fifty:"50",sixty:"60","sixty-four":"64","seventy-five":"75","seventy-eight":"78","ninety-five":"95"}};function up(i,e,t=[]){let n=i.match(/\S+/gu),s=[],r=[],a=n.map(o=>o.toLowerCase().replace(/[^\p{L}-]+$/u,""));for(let o=0;o<n.length;){let l=1,c=n[o];for(let h=Math.min(5,n.length-o);h>0;h--){if(h>1&&n.slice(o,o+h-1).some(g=>/[,.?!]$/.test(g)))continue;let u=a.slice(o,o+h).join(" "),d=n1[e],p=Object.hasOwn(d,u)?d[u]:e==="de"?t1.get(u):null;if(!p)continue;l=h;let f=o+l-1,_=n[f].slice(a[f].length);c=p+(p==="4 October"&&_===","?"":_);break}s.push(c);for(let h=0;h<c.split(" ").length;h++)r.push(t[o+h]);o+=l}return{text:s.join(" "),timing:r}}var fg=(i,e)=>up(i,e).text;var pg=typeof vt>"u"?{}:vt;function mg(i,e,t){return Array.from(i.matchAll(/\S+/gu),(n,s)=>({word:n[0],index:n.index,at:t?.[s]!=null?t[s]/100:e*n.index/i.length}))}function gg(i,e,t,n,s){let r=typeof s=="number"?s:i.indexOf(s);if(!(r>=0))throw new Error("Missing speech cue in "+e+"/"+t+" \xB7 "+s);return r>=i.length?n:mg(i,n,pg[e]?.[t]).findLast(a=>a.index<=r)?.at??0}var i1=/[.!?…][’”»"]?$/u,s1=new Set("alle als am an auch auf aus bei beide beim bis das dass dem den denn der die diese diesem diesen dieser dieses durch ein eine einem einen einer eines f\xFCr ihr ihre ihren ihrem im in jede jedem jeden jeder kein keine keinem keinen mit nach nur ohne seit seine seinen seinem um und unter vom von vor wenn wie wo zu zum zur \xFCber dein deine deinen deinem a about after an and are as at because before between by can could each every for from has her his if into is it\u2019s its must of on one only or our that\u2019s the their these this than to was were what when which who why with without would your".split(" ")),r1=/^(?:euro|euros|cents?|sats?|satoshis?|bitcoin|jahre[n]?|tage[n]?|minuten|monate[n]?|prozent|millionen|münzen|stunden|punkte?|years?|days?|minutes?|hours?|percent|million|coins?|thousand|hundred|blocks?|blöcken?|sekunden|seconds?)[,.?!]?$/iu,a1=/^(?:\d+(?:[.,]\d+)*|one|two|three|four|five|six|seven|eight|nine|ten|half|ein[es]?|zwei|drei|vier|fünf|sechs|sieben|acht|neun|zehn|zwölf)$/iu;function o1(i,e){return s1.has(i.toLowerCase())||a1.test(i)&&r1.test(e)||i==="United"&&e.startsWith("States")||i==="checking"&&e.startsWith("accounts")||i==="eigenen,"&&e==="abgeschirmten"||/^(?:Dezember|December|October|Oktober)$/u.test(i)&&/^\d/.test(e)||i==="more"&&e.startsWith("point")||/^(?:lässt|lassen|ließen|lohnt|kann|hat)$/iu.test(i)&&e==="sich"}var l1=/^(und|and|or|but|aber|denn|als|oder|wo|mit|where|when|that|wenn|weil|bis|dass|ob|wie|how|so|sondern)$/iu;function c1(i,e,t,n=e){let s=mg(i,e,t),r=s.length;if(!r)return[];let a=[];a[r]=[{at:n,score:0}];for(let c=r-1;c>=0;c--){let h=s[c],d=(c?[-.36,-.22,-.08,.04,.16,.28,.4].map(f=>h.at+f):[0]).map(f=>({at:f,score:1/0})),p=0;for(let f=c+1;f<=r;f++){let _=s[f],g=s[f-1].word,m=_?.index??i.length,y=m-h.index-+!!_;if(f>c+1&&y>65)break;let S=!_||i1.test(g),w=(S?0:o1(g,_.word)?24:/[,–—:;]$/u.test(g)||l1.test(_.word)?2:7)+2.4+((y-41)/21)**2+.065*Math.max(0,y-54)**2+p*(S?2:11);S&&p++;for(let v of d)for(let x of a[f]){let b=x.at-v.at;if(b<.3||x.score===1/0)continue;let R=y/b,E=w+x.score+29*Math.max(0,1.65-b)**2+1.9*Math.max(0,b-4.7)**2+1.6*Math.max(0,R-17.4)**2+8*Math.max(0,R-19.5)**2+(c?42*(v.at-h.at+.08)**2:0);E<v.score&&Object.assign(v,{score:E,end:m,j:f,next:x})}}a[c]=d}let o=[],l=a[0][0];for(let c=0;c<r;){if(!l?.next)return[{at:0,text:i}];o.push({at:l.at,text:i.slice(s[c].index,l.end)}),c=l.j,l=l.next}return o}function xg(i,e,t,n,s,r=n){let a=pg[e]?.[t],o=!r||r===n?a:a?.map(c=>c*n/r),l=up(i,e,o);return c1(l.text,n,l.timing,s)}var _g={en:{soundOn:"Turn the sound on",soundOff:"Turn the sound off",tap:"Tap for sound",truth:"What was real",again:"Once more",back:"Close"},de:{soundOn:"Ton anschalten",soundOff:"Ton ausschalten",tap:"Tippen f\xFCr Ton",truth:"Was echt war",again:"Noch einmal",back:"Schlie\xDFen"}},Ps=(i,e,t={})=>Object.assign(document.createElement(i),{id:e,...t});function vg(i,e,t,n=()=>{}){let s=Ps("p","together-line");s.setAttribute("aria-live","polite");let r=Ps("button","together-sound",{type:"button",innerHTML:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.5v5h3.5L12 18V6L7.5 9.5z"/><g class="waves"><path d="M15.2 9.2a4 4 0 0 1 0 5.6"/><path d="M17.8 6.8a7.4 7.4 0 0 1 0 10.4"/></g><path class="off" d="m15.5 9.8 4.4 4.4m0-4.4-4.4 4.4"/></svg>'});document.body.append(s,r);let a="en",o={..._g.en,...t.en},l,c=0,h=0,u=0,d,p=[],f=0,_=[],g=0,m=eg(r,e,()=>o);function y(v){for(u=v;p[f+1]?.at<=v;)s.children[f].hidden=!0,s.children[++f].hidden=!1}function S(v,x){let b=typeof o[v]=="function"?o[v](x):o[v];return s.dataset.key=v,s.toggleAttribute("data-voiced",!!c),p=c?xg(b,a,v,c,h,d?.[a]?.[v]):[],f=0,p.length>1?s.replaceChildren(...p.map((R,E)=>Ps("span","",{textContent:R.text,hidden:E>0}))):s.textContent=p[0]?.text??b,b}function M(v){let x=a,[b]=v.map(R=>R.slice(0,2).toLowerCase()).filter(R=>t[R]);if(a=b??"en",o={..._g[a],...t[a]},document.documentElement.lang=a,document.title=o.title??"",l&&(S(l,w.fill),y(u)),m(),n(a,o),a!==x)for(let R of _)R(a)}let w={onChange:v=>_.push(v),fill:{},get language(){return a},of:v=>o[v],printed:v=>fg(o[v],a),async say(v,{seconds:x,at:b="low",fill:R={},spokenFor:E=0,times:I}={}){let N=++g;if(!E&&s.classList.contains("shown")&&(s.classList.remove("shown"),await i.wait(.7),N!==g))return;if(!(v in o))throw new Error(`No line is called ${v}`);l=v,w.fill=R,c=E,d=I,h=Math.min(E+.75,(x??E)+.34),u=0;let D=S(v,R);s.dataset.at=b,s.classList.add("shown");let B=x??Math.max(3.2,1.6+D.length*.062);B!==1/0&&(await i.during(B,(L,z)=>{N===g&&y(z)}),N===g&&(h<=B?(s.classList.remove("shown"),await i.wait(.6)):await i.during(.6,(L,z)=>{N===g&&(z+B<h?y(z+B):s.classList.remove("shown"))})))},hush(){g++,s.classList.remove("shown")},async end({from:v,again:x=()=>location.reload()}={}){w.hush(),e.rest?.(),await dg(i,{from:v});let b=Ps("div","together-end"),R=Ps("button","together-ask",{type:"button",textContent:o.truth}),E=Ps("button","together-again",{type:"button",textContent:o.again,hidden:!0}),I=Ps("dialog","together-truth"),N=Ps("button","together-back",{type:"button",textContent:o.back}),D=Object.assign(document.createElement("h2"),{textContent:o.truth,tabIndex:-1});function B(){R.textContent=D.textContent=o.truth,E.textContent=o.again,N.textContent=o.back,I.replaceChildren(D,...o.truth_.map(z=>Object.assign(document.createElement("p"),{textContent:z})),N),I.setAttribute("aria-label",o.truth)}B(),w.onChange(B),b.append(R,E),document.body.append(b,I),requestAnimationFrame(()=>b.classList.add("shown"));let L=!0;R.onclick=()=>{L=!1,I.showModal(),D.focus({preventScroll:!0}),I.scrollTop=0},N.onclick=()=>I.close(),I.oncancel=z=>z.stopPropagation(),I.addEventListener("keydown",z=>z.key==="Escape"&&(z.preventDefault(),I.close())),I.onclose=()=>L=!0,E.onclick=x,await i.wait(6.5),await i.until(()=>L),w.isOver=!0,globalThis.ascent?.finished().catch(z=>console.warn(z.message)),E.hidden=!1}};for(let v of Object.values(t))v.truth_??=v.truth,delete v.truth;return globalThis.ascent?ascent.onLanguages(M):M(navigator.languages),w}var h1={de:{read:"Zum Film",pause:"Pausieren",resume:"Weiter",close:"Zur\xFCck zum Film",notes:"Zum Film",transcript:"Wort f\xFCr Wort",listen:"Noch einmal h\xF6ren",stop:"Anhalten",detail:"Genauer betrachtet",tryIt:"Zum Weiterdenken",sources:"Quellen",unavailable:"Der Ton ist gerade nicht verf\xFCgbar.",muted:"Der Film ist stummgeschaltet.",cc:"Untertitel",more:"Hinter den Bildern"},en:{read:"About the film",pause:"Pause",resume:"Resume",close:"Back to the film",notes:"About the film",transcript:"Transcript",listen:"Listen again",stop:"Stop",detail:"A closer look",tryIt:"Something to consider",sources:"Sources",unavailable:"Audio is unavailable right now.",muted:"Sound is turned off.",cc:"Subtitles",more:"Behind the pictures"}},u1={pause:"M9 5v14m6-14v14",play:"M7 4.5 19 12 7 19.5z",read:"M12 7C9 5 5 5 2 5v13c3 0 7 0 10 2 3-2 7-2 10-2V5c-3 0-7 0-10 2v13",back:"M5 5l14 14M5 19 19 5",stop:"M6 6h12v12H6z",cc:"M4 5h16q2 0 2 2v10q0 2-2 2H4q-2 0-2-2V7q0-2 2-2M6 11h3m4 0h5M6 15h6m4 0h2"};function Vt(i,e,t=""){let n=document.createElement(i);return n.className=t,e&&(n.textContent=e),n}function ia(i,e){let t=Vt("button");return t.type="button",t.id="together-"+i,t.onclick=e,t}function dr(i,e,t){i.title=t,i.setAttribute("aria-label",t),i.innerHTML=`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${u1[e]}"/></svg>`}function yg(i,e,t,n,s){let r=typeof _t>"u"?null:_t,a={};if(!r)return a;let o=Vt("div");o.id="together-tools";let l=Vt("dialog");l.id="together-reader";let c=ia("pause",()=>{b=!b,D()}),h=ia("captions",()=>{let V=document.documentElement.toggleAttribute("data-no-captions");h.setAttribute("aria-pressed",String(!V))});h.setAttribute("aria-pressed","true");let u=ia("read",()=>{R="notes",l.showModal(),D(),F(),d.focus({preventScroll:!0})}),d=ia("return",()=>l.close()),p=ia("notes",()=>z("notes")),f=ia("transcript",()=>z("transcript")),_=Vt("div","","reader-tabs"),g=Vt("article"),m=Vt("header"),y=Vt("div","","reader-cover"),S=Vt("h2"),M=Vt("p"),w=Vt("span");w.setAttribute("role","status");let v=new Image;v.alt="",v.loading="lazy",v.src="preview.webp",y.append(v,M,S),_.append(p,f),m.append(_,d);let x=Vt("section");x.append(m,w,g),l.append(y,x),o.append(h,u,c),document.body.append(o,l);let b=!1,R,E,I,N;function D(){N=h1[t.language];let V=b||l.open;i.paused!==V&&(i.paused=V,document.documentElement.toggleAttribute("data-paused",V),e.hold(V)),dr(c,b?"play":"pause",b?N.resume:N.pause),dr(h,"cc",N.cc),dr(u,"read",N.read),dr(d,"back",N.close),l.open&&l.setAttribute("aria-label",t.of("title")),p.textContent=N.notes,f.textContent=N.transcript}function B(){E&&(E.source?.stop(),E.player?.pause(),E=void 0,I.setAttribute("aria-pressed","false"),dr(I.firstElementChild,"play",N.listen))}async function L(V,G){let q=E&&I===V;if(B(),q||(w.textContent=e.muted?N.muted:"",e.muted))return;I=V;let j=E={};V.setAttribute("aria-pressed","true"),dr(V.firstElementChild,"stop",N.stop);try{if(e.usePlayer){let De=j.player=new Audio(`voice/${t.language}/${G}.mp3`);De.volume=.98,De.onended=()=>E===j&&B(),await De.play();return}let{context:he,voice:Le,ready:$}=e.review(),[ce]=await Promise.all([s(t.language,G),$]);if(E!==j)return;if(!ce)throw new Error("Missing speech");let Se=j.source=new AudioBufferSourceNode(he,{buffer:ce});Se.connect(Le),Se.onended=()=>E===j&&B(),Se.start()}catch{if(E!==j)return;B(),w.textContent=N.unavailable}}function z(V){R!==V&&(R=V,F())}function F(){B(),w.textContent="";let{question:V,simple:G,detail:q,tryIt:j}=r[t.language];M.textContent=t.of("title"),S.textContent=V;let he=R==="notes";if(p.setAttribute("aria-pressed",String(he)),f.setAttribute("aria-pressed",String(!he)),g.replaceChildren(),x.scrollTop=l.scrollTop=0,he){g.append(Vt("p",G,"reader-intro")),g.append(Vt("h3",N.detail),Vt("p",q));for(let[$,ce]of r[t.language].evidence??[])g.append(Vt("h3",$),Vt("p",ce));g.append(Vt("h3",N.tryIt),Vt("p",j));let Le=Vt("div","","reader-links");for(let[$,ce]of r.sources){let Se=Vt("a",$+" \u2197");Se.href=ce,Se.rel="noopener noreferrer",Le.append(Se)}g.append(Vt("h3",N.sources),Le);return}for(let Le of Object.keys(n[t.language])){let $=Vt("button");$.type="button",$.dataset.line=Le,Le===a.current&&$.setAttribute("aria-current","true"),$.setAttribute("aria-pressed","false");let ce=Vt("span");dr(ce,"play",N.listen),$.append(ce,Vt("span",t.printed(Le))),$.onclick=()=>L($,Le),g.append($)}g.querySelector("[aria-current]")?.scrollIntoView({block:"center"})}return l.onclose=()=>{B(),e.finishReview(),D()},l.addEventListener("keydown",V=>{V.stopPropagation(),V.key==="Escape"&&(V.preventDefault(),l.close())}),o.addEventListener("keydown",V=>V.stopPropagation()),document.addEventListener("keydown",V=>{V.code!=="Space"||V.repeat||document.querySelector("dialog[open]")||V.target.closest("button, a, input, textarea, [contenteditable]")||(V.preventDefault(),c.click())}),document.addEventListener("visibilitychange",()=>document.hidden&&B()),t.onChange(()=>{D(),l.open&&F()}),D(),a}function Mg(i,e,t,n){let s=new Map,r=e.inside.audio;i.followAudio(r);let a,o,l=()=>a&&!i.seeking&&e.isAwake&&r.currentTime<o,c,h=0,u=(y,S)=>{let M=`voice/${y}/${S}.mp3`;return s.has(M)||s.set(M,(async()=>{let w=await lr(M);if(!w.ok)throw new Error(`${M} is missing`);return e.inside.audio.decodeAudioData(await w.arrayBuffer())})().catch(w=>console.warn(w.message))),s.get(M)},d=yg(i,e,t,n,u),p=y=>{let S=Object.keys(n[t.language]),M=Math.max(0,S.indexOf(y));for(let w of S.slice(M,M+3))u(t.language,w)};p();for(let y of Mt)e.load(y);let f=()=>{a?.stop(),a=void 0};async function _(y){let S=++h;f();let M=i.time,w=await u(t.language,y);if(S!==h||!w||i.seeking)return;let{audio:v,out:x}=e.inside;e.isAwake||await i.until(()=>S!==h||e.isAwake,w.duration);let b=i.time-M;S!==h||b>=w.duration||!e.isAwake||(a=new AudioBufferSourceNode(v,{buffer:w}),a.connect(x),a.start(0,b),o=v.currentTime+w.duration-b)}let g=Object.assign(document.createElement("ol"),{id:"together-steps",hidden:!0});document.body.append(g);function m(y,S){c={keys:y,now:S},g.hidden=!1,g.replaceChildren(...y.map((M,w)=>{let v=Object.assign(document.createElement("li"),{textContent:t.of(M)});return v.dataset.order=String(w+1).padStart(2,"0"),w+1===S?v.setAttribute("aria-current","step"):w+1<S&&(v.className="done"),v})),requestAnimationFrame(()=>g.classList.add("shown"))}return t.onChange(()=>{p(d.current),c&&m(c.keys,c.now)}),document.getElementById("together-line").classList.add("told"),{ready:(...y)=>y.forEach(S=>{u(t.language,S)}),at(y,S){return gg(t.of(y),t.language,y,n[t.language][y],S)},async tell(y,{at:S,rest:M=.25,fill:w,isShown:v=!0}={}){l()&&await i.until(()=>!l());let x=n[t.language]?.[y];if(!x)throw new Error(`Nobody has spoken the line ${y}`);d.current=y,p(y),_(y),await(v?t.say(y,{seconds:x+M,at:S,fill:w,spokenFor:x,times:n}):i.wait(x+M))},steps:m,noSteps(){c=void 0,g.classList.remove("shown")},stop(){h++,f()}}}var Ue={};Dy(Ue,{ACESFilmicToneMapping:()=>df,AddEquation:()=>Qs,AddOperation:()=>Im,AdditiveAnimationBlendMode:()=>bf,AdditiveBlending:()=>Ks,AgXToneMapping:()=>pf,AlphaFormat:()=>Mf,AlwaysCompare:()=>Af,AlwaysDepth:()=>bl,AlwaysStencilFunc:()=>Bm,AmbientLight:()=>Ac,AnimationAction:()=>Fc,AnimationClip:()=>Ys,AnimationLoader:()=>gd,AnimationMixer:()=>Cd,AnimationObjectGroup:()=>Rd,AnimationUtils:()=>md,ArcCurve:()=>ql,ArrayCamera:()=>Lc,ArrowHelper:()=>Kd,AttachedBindMode:()=>Zu,Audio:()=>Dc,AudioAnalyser:()=>Ed,AudioContext:()=>lo,AudioListener:()=>Td,AudioLoader:()=>bd,AxesHelper:()=>Qd,BackSide:()=>Rn,BasicDepthPacking:()=>Fm,BasicShadowMap:()=>Wx,BatchedMesh:()=>Bl,BezierInterpolant:()=>yc,Bone:()=>Oa,BooleanKeyframeTrack:()=>Ji,Box2:()=>Oc,Box3:()=>ln,Box3Helper:()=>Zd,BoxGeometry:()=>Xs,BoxHelper:()=>Yd,BufferAttribute:()=>Nt,BufferGeometry:()=>tt,BufferGeometryLoader:()=>Ic,ByteType:()=>xf,Cache:()=>Ai,Camera:()=>zr,CameraHelper:()=>$d,CanvasTexture:()=>dd,CapsuleGeometry:()=>Gl,CatmullRomCurve3:()=>$l,CineonToneMapping:()=>uf,CircleGeometry:()=>Hl,ClampToEdgeWrapping:()=>Dn,Clock:()=>Ud,Color:()=>xe,ColorKeyframeTrack:()=>io,ColorManagement:()=>ut,Compatibility:()=>I_,CompressedArrayTexture:()=>hd,CompressedCubeTexture:()=>ud,CompressedTexture:()=>Nr,CompressedTextureLoader:()=>xd,ConeGeometry:()=>Ha,ConstantAlphaFactor:()=>Rm,ConstantColorFactor:()=>Am,Controls:()=>ef,CubeCamera:()=>Vr,CubeDepthTexture:()=>ka,CubeReflectionMapping:()=>hi,CubeRefractionMapping:()=>Qi,CubeTexture:()=>Ws,CubeTextureLoader:()=>_d,CubicBezierCurve:()=>Wa,CubicBezierCurve3:()=>Yl,CubicInterpolant:()=>_c,CullFaceBack:()=>sf,CullFaceFront:()=>hm,CullFaceFrontBack:()=>Hx,CullFaceNone:()=>cm,Curve:()=>Wn,CurvePath:()=>Jl,CustomBlending:()=>dm,CustomToneMapping:()=>ff,CylinderGeometry:()=>Ga,Cylindrical:()=>Od,Data3DTexture:()=>Rr,DataArrayTexture:()=>Er,DataTexture:()=>_n,DataTextureLoader:()=>vd,DataUtils:()=>tf,DecrementStencilOp:()=>c_,DecrementWrapStencilOp:()=>u_,DefaultLoadingManager:()=>Jm,DepthFormat:()=>Ei,DepthStencilFormat:()=>Li,DepthTexture:()=>Yi,DetachedBindMode:()=>Lm,DirectionalLight:()=>Tc,DirectionalLightHelper:()=>qd,DiscreteInterpolant:()=>vc,DodecahedronGeometry:()=>Wl,DoubleSide:()=>Kn,DstAlphaFactor:()=>Mm,DstColorFactor:()=>bm,DynamicCopyUsage:()=>T_,DynamicDrawUsage:()=>bh,DynamicReadUsage:()=>S_,EdgesGeometry:()=>Xl,EllipseCurve:()=>Dr,EqualCompare:()=>Vm,EqualDepth:()=>Tl,EqualStencilFunc:()=>m_,EquirectangularReflectionMapping:()=>Wr,EquirectangularRefractionMapping:()=>Xr,Euler:()=>ai,EventDispatcher:()=>Hn,ExternalTexture:()=>Va,ExtrudeGeometry:()=>ec,FileLoader:()=>ci,Float16BufferAttribute:()=>rd,Float32BufferAttribute:()=>Pe,FloatType:()=>vn,Fog:()=>Ll,FogExp2:()=>Il,FramebufferTexture:()=>cd,FrontSide:()=>vs,Frustum:()=>$i,FrustumArray:()=>Ba,GLBufferAttribute:()=>Nd,GLSL1:()=>E_,GLSL3:()=>Ef,GreaterCompare:()=>Gm,GreaterDepth:()=>El,GreaterEqualCompare:()=>Tf,GreaterEqualDepth:()=>Al,GreaterEqualStencilFunc:()=>v_,GreaterStencilFunc:()=>x_,GridHelper:()=>Wd,Group:()=>ps,HTMLTexture:()=>fd,HalfFloatType:()=>cn,HemisphereLight:()=>Sc,HemisphereLightHelper:()=>Hd,IcosahedronGeometry:()=>tc,ImageBitmapLoader:()=>Sd,ImageLoader:()=>Zs,ImageUtils:()=>Pl,IncrementStencilOp:()=>l_,IncrementWrapStencilOp:()=>h_,InstancedBufferAttribute:()=>li,InstancedBufferGeometry:()=>kr,InstancedInterleavedBuffer:()=>Pc,InstancedMesh:()=>Ol,Int16BufferAttribute:()=>id,Int32BufferAttribute:()=>sd,Int8BufferAttribute:()=>ed,IntType:()=>kc,InterleavedBuffer:()=>Lr,InterleavedBufferAttribute:()=>Hs,Interpolant:()=>_s,InterpolateBezier:()=>Ju,InterpolateDiscrete:()=>Ra,InterpolateLinear:()=>Cl,InterpolateSmooth:()=>xl,InterpolationSamplingMode:()=>P_,InterpolationSamplingType:()=>C_,InvertStencilOp:()=>d_,KeepStencilOp:()=>_l,KeyframeTrack:()=>Fn,LOD:()=>Dl,LatheGeometry:()=>nc,Layers:()=>Cr,LessCompare:()=>km,LessDepth:()=>wl,LessEqualCompare:()=>wf,LessEqualDepth:()=>Tr,LessEqualStencilFunc:()=>g_,LessStencilFunc:()=>p_,Light:()=>Ci,LightProbe:()=>Rc,LightShadow:()=>Br,Line:()=>Ri,Line3:()=>zd,LineBasicMaterial:()=>pn,LineCurve:()=>Xa,LineCurve3:()=>Zl,LineDashedMaterial:()=>xc,LineLoop:()=>zl,LineSegments:()=>Jn,LinearFilter:()=>Ot,LinearInterpolant:()=>no,LinearMipMapLinearFilter:()=>Zx,LinearMipMapNearestFilter:()=>Yx,LinearMipmapLinearFilter:()=>ui,LinearMipmapNearestFilter:()=>gf,LinearSRGBColorSpace:()=>zs,LinearToneMapping:()=>cf,LinearTransfer:()=>Pa,Loader:()=>yn,LoaderUtils:()=>oo,LoadingManager:()=>ro,LoopOnce:()=>Nm,LoopPingPong:()=>Um,LoopRepeat:()=>Dm,MOUSE:()=>Vx,Material:()=>an,MaterialBlending:()=>Xx,MaterialLoader:()=>Cc,MathUtils:()=>k_,Matrix2:()=>Bd,Matrix3:()=>et,Matrix4:()=>Ke,MaxEquation:()=>gm,Mesh:()=>Bt,MeshBasicMaterial:()=>oi,MeshDepthMaterial:()=>eo,MeshDistanceMaterial:()=>to,MeshLambertMaterial:()=>mc,MeshMatcapMaterial:()=>gc,MeshNormalMaterial:()=>pc,MeshPhongMaterial:()=>dc,MeshPhysicalMaterial:()=>uc,MeshStandardMaterial:()=>ja,MeshToonMaterial:()=>fc,MinEquation:()=>mm,MirroredRepeatWrapping:()=>Ea,MixOperation:()=>Pm,MultiplyBlending:()=>af,MultiplyOperation:()=>ho,NearestFilter:()=>Et,NearestMipMapLinearFilter:()=>$x,NearestMipMapNearestFilter:()=>qx,NearestMipmapLinearFilter:()=>zc,NearestMipmapNearestFilter:()=>uo,NeutralToneMapping:()=>mf,NeverCompare:()=>zm,NeverDepth:()=>Sl,NeverStencilFunc:()=>f_,NoBlending:()=>Js,NoColorSpace:()=>es,NoNormalPacking:()=>i_,NoToneMapping:()=>Ii,NormalAnimationBlendMode:()=>Mh,NormalBlending:()=>Hr,NormalGAPacking:()=>r_,NormalRGPacking:()=>s_,NotEqualCompare:()=>Hm,NotEqualDepth:()=>Rl,NotEqualStencilFunc:()=>__,NumberKeyframeTrack:()=>Fr,Object3D:()=>Rt,ObjectLoader:()=>Md,ObjectSpaceNormalMap:()=>Om,OctahedronGeometry:()=>Ja,OneFactor:()=>_m,OneMinusConstantAlphaFactor:()=>Cm,OneMinusConstantColorFactor:()=>Em,OneMinusDstAlphaFactor:()=>Sm,OneMinusDstColorFactor:()=>wm,OneMinusSrcAlphaFactor:()=>lf,OneMinusSrcColorFactor:()=>ym,OrthographicCamera:()=>Pi,PCFShadowMap:()=>co,PCFSoftShadowMap:()=>um,PMREMGenerator:()=>Eh,Path:()=>qs,PerspectiveCamera:()=>$t,Plane:()=>si,PlaneGeometry:()=>Zi,PlaneHelper:()=>Jd,PointLight:()=>wc,PointLightHelper:()=>Gd,Points:()=>kl,PointsMaterial:()=>za,PolarGridHelper:()=>Xd,PolyhedronGeometry:()=>xs,PositionalAudio:()=>Ad,PropertyBinding:()=>At,PropertyMixer:()=>Uc,QuadraticBezierCurve:()=>qa,QuadraticBezierCurve3:()=>$a,Quaternion:()=>fn,QuaternionKeyframeTrack:()=>Or,QuaternionLinearInterpolant:()=>Mc,R11_EAC_Format:()=>Qc,RED_GREEN_RGTC2_Format:()=>vo,RED_RGTC1_Format:()=>_h,REVISION:()=>lm,RG11_EAC_Format:()=>_o,RGBADepthPacking:()=>e_,RGBAFormat:()=>Un,RGBAIntegerFormat:()=>Wc,RGBA_ASTC_10x10_Format:()=>dh,RGBA_ASTC_10x5_Format:()=>ch,RGBA_ASTC_10x6_Format:()=>hh,RGBA_ASTC_10x8_Format:()=>uh,RGBA_ASTC_12x10_Format:()=>fh,RGBA_ASTC_12x12_Format:()=>ph,RGBA_ASTC_4x4_Format:()=>th,RGBA_ASTC_5x4_Format:()=>nh,RGBA_ASTC_5x5_Format:()=>ih,RGBA_ASTC_6x5_Format:()=>sh,RGBA_ASTC_6x6_Format:()=>rh,RGBA_ASTC_8x5_Format:()=>ah,RGBA_ASTC_8x6_Format:()=>oh,RGBA_ASTC_8x8_Format:()=>lh,RGBA_BPTC_Format:()=>mh,RGBA_ETC2_EAC_Format:()=>Kc,RGBA_PVRTC_2BPPV1_Format:()=>Yc,RGBA_PVRTC_4BPPV1_Format:()=>$c,RGBA_S3TC_DXT1_Format:()=>mo,RGBA_S3TC_DXT3_Format:()=>go,RGBA_S3TC_DXT5_Format:()=>xo,RGBDepthPacking:()=>t_,RGBFormat:()=>Sf,RGBIntegerFormat:()=>Jx,RGB_BPTC_SIGNED_Format:()=>gh,RGB_BPTC_UNSIGNED_Format:()=>xh,RGB_ETC1_Format:()=>Zc,RGB_ETC2_Format:()=>Jc,RGB_PVRTC_2BPPV1_Format:()=>qc,RGB_PVRTC_4BPPV1_Format:()=>Xc,RGB_S3TC_DXT1_Format:()=>po,RGDepthPacking:()=>n_,RGFormat:()=>ys,RGIntegerFormat:()=>Hc,RawShaderMaterial:()=>Qa,Ray:()=>gs,Raycaster:()=>Dd,RectAreaLight:()=>Ec,RedFormat:()=>$r,RedIntegerFormat:()=>fo,ReinhardToneMapping:()=>hf,RenderObjectRefreshType:()=>L_,RenderTarget:()=>Na,RenderTarget3D:()=>Pd,RepeatWrapping:()=>Bs,ReplaceStencilOp:()=>o_,ReverseSubtractEquation:()=>pm,RingGeometry:()=>ic,SIGNED_R11_EAC_Format:()=>jc,SIGNED_RED_GREEN_RGTC2_Format:()=>yh,SIGNED_RED_RGTC1_Format:()=>vh,SIGNED_RG11_EAC_Format:()=>eh,SRGBColorSpace:()=>Nn,SRGBTransfer:()=>Tt,Scene:()=>Ir,ShaderChunk:()=>rt,ShaderLib:()=>Ni,ShaderMaterial:()=>Kt,ShadowMaterial:()=>hc,Shape:()=>$s,ShapeGeometry:()=>sc,ShapePath:()=>jd,ShapeUtils:()=>ri,ShortType:()=>_f,Skeleton:()=>Fl,SkeletonHelper:()=>Vd,SkinnedMesh:()=>Ul,Source:()=>Ku,Sphere:()=>rn,SphereGeometry:()=>Ka,Spherical:()=>Fd,SphericalHarmonics3:()=>ao,SplineCurve:()=>Ya,SpotLight:()=>bc,SpotLightHelper:()=>kd,Sprite:()=>Nl,SpriteMaterial:()=>Fa,SrcAlphaFactor:()=>of,SrcAlphaSaturateFactor:()=>Tm,SrcColorFactor:()=>vm,StaticCopyUsage:()=>w_,StaticDrawUsage:()=>Sh,StaticReadUsage:()=>M_,StereoCamera:()=>wd,StreamCopyUsage:()=>A_,StreamDrawUsage:()=>y_,StreamReadUsage:()=>b_,StringKeyframeTrack:()=>Ki,SubtractEquation:()=>fm,SubtractiveBlending:()=>rf,TOUCH:()=>Gx,TangentSpaceNormalMap:()=>ji,TetrahedronGeometry:()=>rc,Texture:()=>Yt,TextureLoader:()=>yd,TextureSource:()=>Zn,TextureUtils:()=>nf,Timer:()=>Nc,TimestampQuery:()=>R_,TorusGeometry:()=>ac,TorusKnotGeometry:()=>oc,Triangle:()=>Gs,TriangleFanDrawMode:()=>jx,TriangleStripDrawMode:()=>Qx,TrianglesDrawMode:()=>Kx,TubeGeometry:()=>lc,UVMapping:()=>Bc,Uint16BufferAttribute:()=>Da,Uint32BufferAttribute:()=>Ua,Uint8BufferAttribute:()=>td,Uint8ClampedBufferAttribute:()=>nd,Uniform:()=>Id,UniformsGroup:()=>Ld,UniformsLib:()=>Re,UniformsUtils:()=>yo,UnsignedByteType:()=>On,UnsignedInt101111Type:()=>yf,UnsignedInt248Type:()=>js,UnsignedInt5999Type:()=>vf,UnsignedIntType:()=>Qn,UnsignedShort4444Type:()=>Vc,UnsignedShort5551Type:()=>Gc,UnsignedShortType:()=>qr,VSMShadowMap:()=>Gr,Vector2:()=>Q,Vector3:()=>P,Vector4:()=>mt,VectorKeyframeTrack:()=>so,VideoFrameTexture:()=>ld,VideoTexture:()=>Vl,WebGL3DRenderTarget:()=>ju,WebGLArrayRenderTarget:()=>Qu,WebGLCoordinateSystem:()=>Gn,WebGLCubeRenderTarget:()=>So,WebGLRenderTarget:()=>Ht,WebGLRenderer:()=>Rh,WebGLUtils:()=>Rv,WebGPUCoordinateSystem:()=>ks,WebXRController:()=>Pr,WireframeGeometry:()=>cc,WrapAroundEnding:()=>Ca,ZeroCurvatureEnding:()=>Fs,ZeroFactor:()=>xm,ZeroSlopeEnding:()=>Os,ZeroStencilOp:()=>a_,createCanvasElement:()=>Wm,error:()=>ze,getConsoleFunction:()=>F_,log:()=>La,setConsoleFunction:()=>U_,warn:()=>Te,warnOnce:()=>xn});var lm="188",Vx={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Gx={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},cm=0,sf=1,hm=2,Hx=3,Wx=0,co=1,um=2,Gr=3,vs=0,Rn=1,Kn=2,Js=0,Hr=1,Ks=2,rf=3,af=4,dm=5,Xx=6,Qs=100,fm=101,pm=102,mm=103,gm=104,xm=200,_m=201,vm=202,ym=203,of=204,lf=205,Mm=206,Sm=207,bm=208,wm=209,Tm=210,Am=211,Em=212,Rm=213,Cm=214,Sl=0,bl=1,wl=2,Tr=3,Tl=4,Al=5,El=6,Rl=7,ho=0,Pm=1,Im=2,Ii=0,cf=1,hf=2,uf=3,df=4,ff=5,pf=6,mf=7,Zu="attached",Lm="detached",Bc=300,hi=301,Qi=302,Wr=303,Xr=304,Bs=1e3,Dn=1001,Ea=1002,Et=1003,uo=1004,qx=1004,zc=1005,$x=1005,Ot=1006,gf=1007,Yx=1007,ui=1008,Zx=1008,On=1009,xf=1010,_f=1011,qr=1012,kc=1013,Qn=1014,vn=1015,cn=1016,Vc=1017,Gc=1018,js=1020,vf=35902,yf=35899,Mf=1021,Sf=1022,Un=1023,Ei=1026,Li=1027,$r=1028,fo=1029,ys=1030,Hc=1031,Jx=1032,Wc=1033,po=33776,mo=33777,go=33778,xo=33779,Xc=35840,qc=35841,$c=35842,Yc=35843,Zc=36196,Jc=37492,Kc=37496,Qc=37488,jc=37489,_o=37490,eh=37491,th=37808,nh=37809,ih=37810,sh=37811,rh=37812,ah=37813,oh=37814,lh=37815,ch=37816,hh=37817,uh=37818,dh=37819,fh=37820,ph=37821,mh=36492,gh=36494,xh=36495,_h=36283,vh=36284,vo=36285,yh=36286,Nm=2200,Dm=2201,Um=2202,Ra=2300,Cl=2301,xl=2302,Ju=2303,Fs=2400,Os=2401,Ca=2402,Mh=2500,bf=2501,Kx=0,Qx=1,jx=2,Fm=3200,e_=3201,t_=3202,n_=3203,ji=0,Om=1,es="",Nn="srgb",zs="srgb-linear",Pa="linear",Tt="srgb",i_="",s_="rg",r_="ga",a_=0,_l=7680,o_=7681,l_=7682,c_=7683,h_=34055,u_=34056,d_=5386,f_=512,p_=513,m_=514,g_=515,x_=516,__=517,v_=518,Bm=519,zm=512,km=513,Vm=514,wf=515,Gm=516,Hm=517,Tf=518,Af=519,Sh=35044,bh=35048,y_=35040,M_=35045,S_=35049,b_=35041,w_=35046,T_=35050,A_=35042,E_="100",Ef="300 es",Gn=2e3,ks=2001,R_={COMPUTE:"compute",RENDER:"render"},C_={PERSPECTIVE:"perspective",LINEAR:"linear",FLAT:"flat"},P_={NORMAL:"normal",CENTROID:"centroid",SAMPLE:"sample",FIRST:"first",EITHER:"either"},I_={TEXTURE_COMPARE:"depthTextureCompare"},L_={NONE:0,SHARED:1,FULL:2};function d1(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Sg(i,e){let t=i.length;for(i.push(e);t>0;){let n=t-1>>1;if(i[n]<=e)break;i[t]=i[n],t=n}i[t]=e}function bg(i){let e=i[0],t=i.pop(),n=i.length;if(n===0)return e;let s=0,r;for(;(r=2*s+1)<n&&(r+1<n&&i[r+1]<i[r]&&r++,!(i[r]>=t));)i[s]=i[r],s=r;return i[s]=t,e}var N_={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(N_.Float16Array=Float16Array);function wa(i,e){return new N_[i](e)}function D_(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Ia(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Wm(){let i=Ia("canvas");return i.style.display="block",i}var wg={},Vs=null;function U_(i){Vs=i}function F_(){return Vs}function La(...i){let e="THREE."+i.shift();Vs?Vs("log",e,...i):console.log(e,...i)}function O_(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Te(...i){i=O_(i);let e="THREE."+i.shift();if(Vs)Vs("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function ze(...i){i=O_(i);let e="THREE."+i.shift();if(Vs)Vs("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function xn(...i){let e=i.join(" ");e in wg||(wg[e]=!0,Te(...i))}function B_(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var z_={[Sl]:Sl,[wl]:El,[Tl]:Tl,[Tr]:Al,[bl]:bl,[El]:wl,[Rl]:Rl,[Al]:Tr},Hn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Tn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Tg=1234567,wr=Math.PI/180,Ar=180/Math.PI;function di(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Tn[i&255]+Tn[i>>8&255]+Tn[i>>16&255]+Tn[i>>24&255]+"-"+Tn[e&255]+Tn[e>>8&255]+"-"+Tn[e>>16&15|64]+Tn[e>>24&255]+"-"+Tn[t&63|128]+Tn[t>>8&255]+"-"+Tn[t>>16&255]+Tn[t>>24&255]+Tn[n&255]+Tn[n>>8&255]+Tn[n>>16&255]+Tn[n>>24&255]).toLowerCase()}function Ze(i,e,t){return Math.max(e,Math.min(t,i))}function Xm(i,e){return(i%e+e)%e}function f1(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function p1(i,e,t){return i!==e?(t-i)/(e-i):0}function vl(i,e,t){return(1-t)*i+t*e}function m1(i,e,t,n){return vl(i,e,1-Math.exp(-t*n))}function g1(i,e=1){return e-Math.abs(Xm(i,e*2)-e)}function x1(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function _1(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function v1(i,e){return i+Math.floor(Math.random()*(e-i+1))}function y1(i,e){return i+Math.random()*(e-i)}function M1(i){return i*(.5-Math.random())}function S1(i){i!==void 0&&(Tg=i);let e=Tg+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function b1(i){return i*wr}function w1(i){return i*Ar}function T1(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function A1(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function wh(i){return Math.pow(2,Math.floor(Math.log2(i)))}function E1(i,e,t,n,s){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),h=a((e+n)/2),u=r((e-n)/2),d=a((e-n)/2),p=r((n-e)/2),f=a((n-e)/2);switch(s){case"XYX":i.set(o*h,l*u,l*d,o*c);break;case"YZY":i.set(l*d,o*h,l*u,o*c);break;case"ZXZ":i.set(l*u,l*d,o*h,o*c);break;case"XZX":i.set(o*h,l*f,l*p,o*c);break;case"YXY":i.set(l*p,o*h,l*f,o*c);break;case"ZYZ":i.set(l*f,l*p,o*h,o*c);break;default:Te("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Rf(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function qm(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Rf(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function $m(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Rf(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var k_={DEG2RAD:wr,RAD2DEG:Ar,generateUUID:di,clamp:Ze,euclideanModulo:Xm,mapLinear:f1,inverseLerp:p1,lerp:vl,damp:m1,pingpong:g1,smoothstep:x1,smootherstep:_1,randInt:v1,randFloat:y1,randFloatSpread:M1,seededRandom:S1,degToRad:b1,radToDeg:w1,isPowerOfTwo:T1,ceilPowerOfTwo:A1,floorPowerOfTwo:wh,setQuaternionFromProperEuler:E1,normalize:$m,denormalize:qm},Q=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ze(this.x,e.x,t.x),this.y=Ze(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ze(this.x,e,t),this.y=Ze(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ze(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ze(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},fn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],d=r[a+0],p=r[a+1],f=r[a+2],_=r[a+3];if(u!==_||l!==d||c!==p||h!==f){let g=l*d+c*p+h*f+u*_;g<0&&(d=-d,p=-p,f=-f,_=-_,g=-g);let m=1-o;if(g<.9995){let y=Math.acos(g),S=Math.sin(y);m=Math.sin(m*y)/S,o=Math.sin(o*y)/S,l=l*m+d*o,c=c*m+p*o,h=h*m+f*o,u=u*m+_*o}else{l=l*m+d*o,c=c*m+p*o,h=h*m+f*o,u=u*m+_*o;let y=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=y,c*=y,h*=y,u*=y}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[a],d=r[a+1],p=r[a+2],f=r[a+3];return e[t]=o*f+h*u+l*p-c*d,e[t+1]=l*f+h*d+c*u-o*p,e[t+2]=c*f+h*p+o*d-l*u,e[t+3]=h*f-o*u-l*d-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),u=o(r/2),d=l(n/2),p=l(s/2),f=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*p*f,this._y=c*p*u-d*h*f,this._z=c*h*f+d*p*u,this._w=c*h*u-d*p*f;break;case"YXZ":this._x=d*h*u+c*p*f,this._y=c*p*u-d*h*f,this._z=c*h*f-d*p*u,this._w=c*h*u+d*p*f;break;case"ZXY":this._x=d*h*u-c*p*f,this._y=c*p*u+d*h*f,this._z=c*h*f+d*p*u,this._w=c*h*u-d*p*f;break;case"ZYX":this._x=d*h*u-c*p*f,this._y=c*p*u+d*h*f,this._z=c*h*f-d*p*u,this._w=c*h*u+d*p*f;break;case"YZX":this._x=d*h*u+c*p*f,this._y=c*p*u+d*h*f,this._z=c*h*f-d*p*u,this._w=c*h*u-d*p*f;break;case"XZY":this._x=d*h*u-c*p*f,this._y=c*p*u-d*h*f,this._z=c*h*f+d*p*u,this._w=c*h*u+d*p*f;break;default:Te("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=n+o+u;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(n>o&&n>u){let p=2*Math.sqrt(1+n-o-u);this._w=(h-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(o>u){let p=2*Math.sqrt(1+o-n-u);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+u-n-o);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ze(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},P=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Ag.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Ag.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),h=2*(o*t-r*s),u=2*(r*n-a*t);return this.x=t+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ze(this.x,e.x,t.x),this.y=Ze(this.y,e.y,t.y),this.z=Ze(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ze(this.x,e,t),this.y=Ze(this.y,e,t),this.z=Ze(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ze(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return dp.copy(this).projectOnVector(e),this.sub(dp)}reflect(e){return this.sub(dp.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ze(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},dp=new P,Ag=new fn,et=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],p=n[5],f=n[8],_=s[0],g=s[3],m=s[6],y=s[1],S=s[4],M=s[7],w=s[2],v=s[5],x=s[8];return r[0]=a*_+o*y+l*w,r[3]=a*g+o*S+l*v,r[6]=a*m+o*M+l*x,r[1]=c*_+h*y+u*w,r[4]=c*g+h*S+u*v,r[7]=c*m+h*M+u*x,r[2]=d*_+p*y+f*w,r[5]=d*g+p*S+f*v,r[8]=d*m+p*M+f*x,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*a-o*c,d=o*l-h*r,p=c*r-a*l,f=t*u+n*d+s*p;if(f===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/f;return e[0]=u*_,e[1]=(s*c-h*n)*_,e[2]=(o*n-s*a)*_,e[3]=d*_,e[4]=(h*t-s*l)*_,e[5]=(s*r-o*t)*_,e[6]=p*_,e[7]=(n*l-c*t)*_,e[8]=(a*t-n*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return xn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(fp.makeScale(e,t)),this}rotate(e){return xn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(fp.makeRotation(-e)),this}translate(e,t){return xn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(fp.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},fp=new et,Eg=new et().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Rg=new et().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function R1(){let i={enabled:!0,workingColorSpace:zs,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Tt&&(s.r=ms(s.r),s.g=ms(s.g),s.b=ms(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Tt&&(s.r=Aa(s.r),s.g=Aa(s.g),s.b=Aa(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===es?Pa:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[zs]:{primaries:e,whitePoint:n,transfer:Pa,toXYZ:Eg,fromXYZ:Rg,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Nn},outputColorSpaceConfig:{drawingBufferColorSpace:Nn}},[Nn]:{primaries:e,whitePoint:n,transfer:Tt,toXYZ:Eg,fromXYZ:Rg,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Nn}}}),i}var ut=R1();function ms(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Aa(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var sa,Pl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{sa===void 0&&(sa=Ia("canvas")),sa.width=e.width,sa.height=e.height;let s=sa.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=sa}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ia("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ms(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ms(t[n]/255)*255):t[n]=ms(t[n]);return{data:t,width:e.width,height:e.height}}else return Te("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},C1=0,Zn=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:C1++}),this.uuid=di(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(pp(s[a].image)):r.push(pp(s[a]))}else r=pp(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function pp(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Pl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Te("Texture: Unable to serialize Texture."),{})}var Ku=class extends Zn{constructor(e=null){xn('Source: "Source" has been renamed to "TextureSource". Please update your code to use "THREE.TextureSource" instead.'),super(e),this.isSource=!0}},P1=0,mp=new P,Yt=class i extends Hn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Dn,s=Dn,r=Ot,a=ui,o=Un,l=On,c=i.DEFAULT_ANISOTROPY,h=es){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:P1++}),this.uuid=di(),this.name="",this.source=new Zn(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Q(0,0),this.repeat=new Q(1,1),this.center=new Q(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new et,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(mp).x}get height(){return this.source.getSize(mp).y}get depth(){return this.source.getSize(mp).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Te(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Te(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Bc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Bs:e.x=e.x-Math.floor(e.x);break;case Dn:e.x=e.x<0?0:1;break;case Ea:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Bs:e.y=e.y-Math.floor(e.y);break;case Dn:e.y=e.y<0?0:1;break;case Ea:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Yt.DEFAULT_IMAGE=null;Yt.DEFAULT_MAPPING=Bc;Yt.DEFAULT_ANISOTROPY=1;var mt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=Ze(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],p=l[5],f=l[9],_=l[2],g=l[6],m=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-_)<.01&&Math.abs(f-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+_)<.1&&Math.abs(f+g)<.1&&Math.abs(c+p+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let S=(c+1)/2,M=(p+1)/2,w=(m+1)/2,v=(h+d)/4,x=(u+_)/4,b=(f+g)/4;return S>M&&S>w?S<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(S),s=v/n,r=x/n):M>w?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=v/s,r=b/s):w<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),n=x/r,s=b/r),this.set(n,s,r,t),this}let y=Math.sqrt((g-f)*(g-f)+(u-_)*(u-_)+(d-h)*(d-h));return Math.abs(y)<.001&&(y=1),this.x=(g-f)/y,this.y=(u-_)/y,this.z=(d-h)/y,this.w=Math.acos((c+p+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ze(this.x,e.x,t.x),this.y=Ze(this.y,e.y,t.y),this.z=Ze(this.z,e.z,t.z),this.w=Ze(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ze(this.x,e,t),this.y=Ze(this.y,e,t),this.z=Ze(this.z,e,t),this.w=Ze(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ze(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Na=class extends Hn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ot,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new mt(0,0,e,t),this.scissorTest=!1,this.viewport=new mt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Yt({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Ot,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Zn(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ht=class extends Na{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Er=class extends Yt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Et,this.minFilter=Et,this.wrapR=Dn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Qu=class extends Ht{constructor(e=1,t=1,n=1,s={}){super(e,t,s),this.isWebGLArrayRenderTarget=!0,this.depth=n,this.texture=new Er(null,e,t,n),this._setTextureOptions(s),this.texture.isRenderTargetTexture=!0}},Rr=class extends Yt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Et,this.minFilter=Et,this.wrapR=Dn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},ju=class extends Ht{constructor(e=1,t=1,n=1,s={}){super(e,t,s),this.isWebGL3DRenderTarget=!0,this.depth=n,this.texture=new Rr(null,e,t,n),this._setTextureOptions(s),this.texture.isRenderTargetTexture=!0}},Ke=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,a,o,l,c,h,u,d,p,f,_,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,h,u,d,p,f,_,g)}set(e,t,n,s,r,a,o,l,c,h,u,d,p,f,_,g){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=d,m[3]=p,m[7]=f,m[11]=_,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/ra.setFromMatrixColumn(e,0).length(),r=1/ra.setFromMatrixColumn(e,1).length(),a=1/ra.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=a*h,p=a*u,f=o*h,_=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=p+f*c,t[5]=d-_*c,t[9]=-o*l,t[2]=_-d*c,t[6]=f+p*c,t[10]=a*l}else if(e.order==="YXZ"){let d=l*h,p=l*u,f=c*h,_=c*u;t[0]=d+_*o,t[4]=f*o-p,t[8]=a*c,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=p*o-f,t[6]=_+d*o,t[10]=a*l}else if(e.order==="ZXY"){let d=l*h,p=l*u,f=c*h,_=c*u;t[0]=d-_*o,t[4]=-a*u,t[8]=f+p*o,t[1]=p+f*o,t[5]=a*h,t[9]=_-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let d=a*h,p=a*u,f=o*h,_=o*u;t[0]=l*h,t[4]=f*c-p,t[8]=d*c+_,t[1]=l*u,t[5]=_*c+d,t[9]=p*c-f,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let d=a*l,p=a*c,f=o*l,_=o*c;t[0]=l*h,t[4]=_-d*u,t[8]=f*u+p,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=p*u+f,t[10]=d-_*u}else if(e.order==="XZY"){let d=a*l,p=a*c,f=o*l,_=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+_,t[5]=a*h,t[9]=p*u-f,t[2]=f*u-p,t[6]=o*h,t[10]=_*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(I1,e,L1)}lookAt(e,t,n){let s=this.elements;return $n.subVectors(e,t),$n.lengthSq()===0&&($n.z=1),$n.normalize(),Is.crossVectors(n,$n),Is.lengthSq()===0&&(Math.abs(n.z)===1?$n.x+=1e-4:$n.z+=1e-4,$n.normalize(),Is.crossVectors(n,$n)),Is.normalize(),tu.crossVectors($n,Is),s[0]=Is.x,s[4]=tu.x,s[8]=$n.x,s[1]=Is.y,s[5]=tu.y,s[9]=$n.y,s[2]=Is.z,s[6]=tu.z,s[10]=$n.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],p=n[13],f=n[2],_=n[6],g=n[10],m=n[14],y=n[3],S=n[7],M=n[11],w=n[15],v=s[0],x=s[4],b=s[8],R=s[12],E=s[1],I=s[5],N=s[9],D=s[13],B=s[2],L=s[6],z=s[10],F=s[14],V=s[3],G=s[7],q=s[11],j=s[15];return r[0]=a*v+o*E+l*B+c*V,r[4]=a*x+o*I+l*L+c*G,r[8]=a*b+o*N+l*z+c*q,r[12]=a*R+o*D+l*F+c*j,r[1]=h*v+u*E+d*B+p*V,r[5]=h*x+u*I+d*L+p*G,r[9]=h*b+u*N+d*z+p*q,r[13]=h*R+u*D+d*F+p*j,r[2]=f*v+_*E+g*B+m*V,r[6]=f*x+_*I+g*L+m*G,r[10]=f*b+_*N+g*z+m*q,r[14]=f*R+_*D+g*F+m*j,r[3]=y*v+S*E+M*B+w*V,r[7]=y*x+S*I+M*L+w*G,r[11]=y*b+S*N+M*z+w*q,r[15]=y*R+S*D+M*F+w*j,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],p=e[14],f=e[3],_=e[7],g=e[11],m=e[15],y=l*p-c*d,S=o*p-c*u,M=o*d-l*u,w=a*p-c*h,v=a*d-l*h,x=a*u-o*h;return t*(_*y-g*S+m*M)-n*(f*y-g*w+m*v)+s*(f*S-_*w+m*x)-r*(f*M-_*v+g*x)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],p=e[11],f=e[12],_=e[13],g=e[14],m=e[15],y=t*o-n*a,S=t*l-s*a,M=t*c-r*a,w=n*l-s*o,v=n*c-r*o,x=s*c-r*l,b=h*_-u*f,R=h*g-d*f,E=h*m-p*f,I=u*g-d*_,N=u*m-p*_,D=d*m-p*g,B=y*D-S*N+M*I+w*E-v*R+x*b;if(B===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let L=1/B;return e[0]=(o*D-l*N+c*I)*L,e[1]=(s*N-n*D-r*I)*L,e[2]=(_*x-g*v+m*w)*L,e[3]=(d*v-u*x-p*w)*L,e[4]=(l*E-a*D-c*R)*L,e[5]=(t*D-s*E+r*R)*L,e[6]=(g*M-f*x-m*S)*L,e[7]=(h*x-d*M+p*S)*L,e[8]=(a*N-o*E+c*b)*L,e[9]=(n*E-t*N-r*b)*L,e[10]=(f*v-_*M+m*y)*L,e[11]=(u*M-h*v-p*y)*L,e[12]=(o*R-a*I-l*b)*L,e[13]=(t*I-n*R+s*b)*L,e[14]=(_*S-f*w-g*y)*L,e[15]=(h*w-u*S+d*y)*L,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,u=o+o,d=r*c,p=r*h,f=r*u,_=a*h,g=a*u,m=o*u,y=l*c,S=l*h,M=l*u,w=n.x,v=n.y,x=n.z;return s[0]=(1-(_+m))*w,s[1]=(p+M)*w,s[2]=(f-S)*w,s[3]=0,s[4]=(p-M)*v,s[5]=(1-(d+m))*v,s[6]=(g+y)*v,s[7]=0,s[8]=(f+S)*x,s[9]=(g-y)*x,s[10]=(1-(d+_))*x,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=ra.set(s[0],s[1],s[2]).length(),o=ra.set(s[4],s[5],s[6]).length(),l=ra.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Mi.copy(this);let c=1/a,h=1/o,u=1/l;return Mi.elements[0]*=c,Mi.elements[1]*=c,Mi.elements[2]*=c,Mi.elements[4]*=h,Mi.elements[5]*=h,Mi.elements[6]*=h,Mi.elements[8]*=u,Mi.elements[9]*=u,Mi.elements[10]*=u,t.setFromRotationMatrix(Mi),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,s,r,a,o=Gn,l=!1){let c=this.elements,h=2*r/(t-e),u=2*r/(n-s),d=(t+e)/(t-e),p=(n+s)/(n-s),f,_;if(l)f=r/(a-r),_=a*r/(a-r);else if(o===Gn)f=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===ks)f=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=Gn,l=!1){let c=this.elements,h=2/(t-e),u=2/(n-s),d=-(t+e)/(t-e),p=-(n+s)/(n-s),f,_;if(l)f=1/(a-r),_=a/(a-r);else if(o===Gn)f=-2/(a-r),_=-(a+r)/(a-r);else if(o===ks)f=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=f,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},ra=new P,Mi=new Ke,I1=new P(0,0,0),L1=new P(1,1,1),Is=new P,tu=new P,$n=new P,Cg=new Ke,Pg=new fn,ai=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(Ze(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ze(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ze(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ze(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Ze(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Ze(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:Te("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Cg.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Cg,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Pg.setFromEuler(this),this.setFromQuaternion(Pg,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ai.DEFAULT_ORDER="XYZ";var Cr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},N1=0,Ig=new P,aa=new fn,os=new Ke,nu=new P,sl=new P,D1=new P,U1=new fn,Lg=new P(1,0,0),Ng=new P(0,1,0),Dg=new P(0,0,1),Ug={type:"added"},F1={type:"removed"},oa={type:"childadded",child:null},gp={type:"childremoved",child:null},xp=!0,_p=!0,Rt=class i extends Hn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:N1++}),this.uuid=di(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new P,t=new ai,n=new fn,s=new P(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ke},normalMatrix:{value:new et}}),this.matrix=new Ke,this.matrixWorld=new Ke,this.matrixAutoUpdate=xp,this.matrixWorldAutoUpdate=_p,this.matrixWorldNeedsUpdate=!1,this.layers=new Cr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return aa.setFromAxisAngle(e,t),this.quaternion.multiply(aa),this}rotateOnWorldAxis(e,t){return aa.setFromAxisAngle(e,t),this.quaternion.premultiply(aa),this}rotateX(e){return this.rotateOnAxis(Lg,e)}rotateY(e){return this.rotateOnAxis(Ng,e)}rotateZ(e){return this.rotateOnAxis(Dg,e)}translateOnAxis(e,t){return Ig.copy(e).applyQuaternion(this.quaternion),this.position.add(Ig.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Lg,e)}translateY(e){return this.translateOnAxis(Ng,e)}translateZ(e){return this.translateOnAxis(Dg,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(os.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?nu.copy(e):nu.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),sl.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?os.lookAt(sl,nu,this.up):os.lookAt(nu,sl,this.up),this.quaternion.setFromRotationMatrix(os),s&&(os.extractRotation(s.matrixWorld),aa.setFromRotationMatrix(os),this.quaternion.premultiply(aa.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(ze("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Ug),oa.child=e,this.dispatchEvent(oa),oa.child=null):ze("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(F1),gp.child=e,this.dispatchEvent(gp),gp.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),os.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),os.multiply(e.parent.matrixWorld)),e.applyMatrix4(os),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Ug),oa.child=e,this.dispatchEvent(oa),oa.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(sl,e,D1),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(sl,U1,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),p=a(e.animations),f=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),p.length>0&&(n.animations=p),f.length>0&&(n.nodes=f)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return xn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),xp}static set DEFAULT_MATRIX_AUTO_UPDATE(e){xn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),xp=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return xn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),_p}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){xn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),_p=e}};Rt.DEFAULT_UP=new P(0,1,0);var ps=class extends Rt{constructor(){super(),this.isGroup=!0,this.type="Group"}},O1={type:"move"},Pr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ps,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ps,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ps,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let _ of e.hand.values()){let g=t.getJointPose(_,n),m=this._getHandJoint(c,_);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),p=.02,f=.005;c.inputState.pinching&&d>p+f?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=p-f&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(O1)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new ps;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},V_={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Si={h:0,s:0,l:0},fr={h:0,s:0,l:0};function vp(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var xe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Nn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ut.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=ut.workingColorSpace){return this.r=e,this.g=t,this.b=n,ut.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=ut.workingColorSpace){if(e=Xm(e,1),t=Ze(t,0,1),n=Ze(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=vp(a,r,e+1/3),this.g=vp(a,r,e),this.b=vp(a,r,e-1/3)}return ut.colorSpaceToWorking(this,s),this}setStyle(e,t=Nn){function n(r){r!==void 0&&parseFloat(r)<1&&Te("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Te("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Te("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Nn){let n=V_[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Te("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ms(e.r),this.g=ms(e.g),this.b=ms(e.b),this}copyLinearToSRGB(e){return this.r=Aa(e.r),this.g=Aa(e.g),this.b=Aa(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Nn){return ut.workingToColorSpace(An.copy(this),e),Math.round(Ze(An.r*255,0,255))*65536+Math.round(Ze(An.g*255,0,255))*256+Math.round(Ze(An.b*255,0,255))}getHexString(e=Nn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ut.workingColorSpace){ut.workingToColorSpace(An.copy(this),t);let n=An.r,s=An.g,r=An.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=ut.workingColorSpace){return ut.workingToColorSpace(An.copy(this),t),e.r=An.r,e.g=An.g,e.b=An.b,e}getStyle(e=Nn){ut.workingToColorSpace(An.copy(this),e);let t=An.r,n=An.g,s=An.b;return e!==Nn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Si),this.setHSL(Si.h+e,Si.s+t,Si.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Si),e.getHSL(fr),Si.s===0&&(Si.h=fr.h),fr.s===0&&(fr.h=Si.h);let n=vl(Si.h,fr.h,t),s=vl(Si.s,fr.s,t),r=vl(Si.l,fr.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},An=new xe;xe.NAMES=V_;var Il=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new xe(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}},Ll=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new xe(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Ir=class extends Rt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ai,this.environmentIntensity=1,this.environmentRotation=new ai,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},bi=new P,ls=new P,yp=new P,cs=new P,la=new P,ca=new P,Fg=new P,Mp=new P,Sp=new P,bp=new P,wp=new mt,Tp=new mt,Ap=new mt,Gs=class i{constructor(e=new P,t=new P,n=new P){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),bi.subVectors(e,t),s.cross(bi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){bi.subVectors(s,t),ls.subVectors(n,t),yp.subVectors(e,t);let a=bi.dot(bi),o=bi.dot(ls),l=bi.dot(yp),c=ls.dot(ls),h=ls.dot(yp),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,p=(c*l-o*h)*d,f=(a*h-o*l)*d;return r.set(1-p-f,f,p)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,cs)===null?!1:cs.x>=0&&cs.y>=0&&cs.x+cs.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,cs)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,cs.x),l.addScaledVector(a,cs.y),l.addScaledVector(o,cs.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return wp.setScalar(0),Tp.setScalar(0),Ap.setScalar(0),wp.fromBufferAttribute(e,t),Tp.fromBufferAttribute(e,n),Ap.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(wp,r.x),a.addScaledVector(Tp,r.y),a.addScaledVector(Ap,r.z),a}static isFrontFacing(e,t,n,s){return bi.subVectors(n,t),ls.subVectors(e,t),bi.cross(ls).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return bi.subVectors(this.c,this.b),ls.subVectors(this.a,this.b),bi.cross(ls).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;la.subVectors(s,n),ca.subVectors(r,n),Mp.subVectors(e,n);let l=la.dot(Mp),c=ca.dot(Mp);if(l<=0&&c<=0)return t.copy(n);Sp.subVectors(e,s);let h=la.dot(Sp),u=ca.dot(Sp);if(h>=0&&u<=h)return t.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),t.copy(n).addScaledVector(la,a);bp.subVectors(e,r);let p=la.dot(bp),f=ca.dot(bp);if(f>=0&&p<=f)return t.copy(r);let _=p*c-l*f;if(_<=0&&c>=0&&f<=0)return o=c/(c-f),t.copy(n).addScaledVector(ca,o);let g=h*f-p*u;if(g<=0&&u-h>=0&&p-f>=0)return Fg.subVectors(r,s),o=(u-h)/(u-h+(p-f)),t.copy(s).addScaledVector(Fg,o);let m=1/(g+_+d);return a=_*m,o=d*m,t.copy(n).addScaledVector(la,a).addScaledVector(ca,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ln=class{constructor(e=new P(1/0,1/0,1/0),t=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(wi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(wi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=wi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,wi):wi.fromBufferAttribute(r,a),wi.applyMatrix4(e.matrixWorld),this.expandByPoint(wi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),iu.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),iu.copy(n.boundingBox)),iu.applyMatrix4(e.matrixWorld),this.union(iu)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,wi),wi.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(rl),su.subVectors(this.max,rl),ha.subVectors(e.a,rl),ua.subVectors(e.b,rl),da.subVectors(e.c,rl),!Ep(B1,ha,ua,da,su)))return!1;Ls.subVectors(ua,ha),Ns.subVectors(da,ua),pr.subVectors(ha,da);let t=[0,-Ls.z,Ls.y,0,-Ns.z,Ns.y,0,-pr.z,pr.y,Ls.z,0,-Ls.x,Ns.z,0,-Ns.x,pr.z,0,-pr.x,-Ls.y,Ls.x,0,-Ns.y,Ns.x,0,-pr.y,pr.x,0];return Ep(t,ha,ua,da,su)?(ru.crossVectors(Ls,Ns),t=[ru.x,ru.y,ru.z],Ep(t,ha,ua,da,su)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,wi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(wi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(hs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),hs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),hs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),hs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),hs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),hs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),hs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),hs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(hs),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},hs=[new P,new P,new P,new P,new P,new P,new P,new P],wi=new P,iu=new ln,ha=new P,ua=new P,da=new P,Ls=new P,Ns=new P,pr=new P,rl=new P,su=new P,ru=new P,mr=new P,B1=[1,0,0,0,1,0,0,0,1];function Ep(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){mr.fromArray(i,r);let o=s.x*Math.abs(mr.x)+s.y*Math.abs(mr.y)+s.z*Math.abs(mr.z),l=e.dot(mr),c=t.dot(mr),h=n.dot(mr);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var sn=new P,au=new Q,z1=0,Nt=class extends Hn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:z1++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Sh,this.updateRanges=[],this.gpuType=vn,this.version=0,this._normalizationScale=e!==void 0?Rf(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)au.fromBufferAttribute(this,t),au.applyMatrix3(e),this.setXY(t,au.x,au.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)sn.fromBufferAttribute(this,t),sn.applyMatrix3(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)sn.fromBufferAttribute(this,t),sn.applyMatrix4(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)sn.fromBufferAttribute(this,t),sn.applyNormalMatrix(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)sn.fromBufferAttribute(this,t),sn.transformDirection(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):qm(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):$m(e,this.array)}},ed=class extends Nt{constructor(e,t,n){super(new Int8Array(e),t,n)}},td=class extends Nt{constructor(e,t,n){super(new Uint8Array(e),t,n)}},nd=class extends Nt{constructor(e,t,n){super(new Uint8ClampedArray(e),t,n)}},id=class extends Nt{constructor(e,t,n){super(new Int16Array(e),t,n)}},Da=class extends Nt{constructor(e,t,n){super(new Uint16Array(e),t,n)}},sd=class extends Nt{constructor(e,t,n){super(new Int32Array(e),t,n)}},Ua=class extends Nt{constructor(e,t,n){super(new Uint32Array(e),t,n)}},rd=class extends Nt{constructor(e,t,n){typeof Float16Array<"u"?super(new Float16Array(e),t,n):(xn("Float16BufferAttribute: Float16Array is not supported. Falling back to Float32Array."),super(new Float32Array(e),t,n)),this.isFloat16BufferAttribute=!0}},Pe=class extends Nt{constructor(e,t,n){super(new Float32Array(e),t,n)}},k1=new ln,al=new P,Rp=new P,rn=class{constructor(e=new P,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):k1.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;al.subVectors(e,this.center);let t=al.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(al,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Rp.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(al.copy(e.center).add(Rp)),this.expandByPoint(al.copy(e.center).sub(Rp))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},V1=0,ii=new Ke,Cp=new Rt,fa=new P,Yn=new ln,ol=new ln,Hi=new P,ou=new P,lu=new P,tt=class i extends Hn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:V1++}),this.uuid=di(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(d1(e)?Ua:Da)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new et().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ii.makeRotationFromQuaternion(e),this.applyMatrix4(ii),this}rotateX(e){return ii.makeRotationX(e),this.applyMatrix4(ii),this}rotateY(e){return ii.makeRotationY(e),this.applyMatrix4(ii),this}rotateZ(e){return ii.makeRotationZ(e),this.applyMatrix4(ii),this}translate(e,t,n){return ii.makeTranslation(e,t,n),this.applyMatrix4(ii),this}scale(e,t,n){return ii.makeScale(e,t,n),this.applyMatrix4(ii),this}lookAt(e){return Cp.lookAt(e),Cp.updateMatrix(),this.applyMatrix4(Cp.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(fa).negate(),this.translate(fa.x,fa.y,fa.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Pe(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Te("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ln);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ze("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Yn.setFromBufferAttribute(r),this.morphTargetsRelative?(ou.addVectors(this.boundingBox.min,Yn.min),lu.addVectors(this.boundingBox.max,Yn.max),this.boundingBox.expandByPoint(ou),this.boundingBox.expandByPoint(lu)):(this.boundingBox.expandByPoint(Yn.min),this.boundingBox.expandByPoint(Yn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ze('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new rn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ze("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(e){let n=this.boundingSphere.center;if(Yn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];ol.setFromBufferAttribute(o),this.morphTargetsRelative?(ou.addVectors(Yn.min,ol.min),lu.addVectors(Yn.max,ol.max),Yn.expandByPoint(ou),Yn.expandByPoint(lu)):(Yn.expandByPoint(ol.min),Yn.expandByPoint(ol.max))}Yn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Hi.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Hi));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Hi.fromBufferAttribute(o,c),l&&(fa.fromBufferAttribute(e,c),Hi.add(fa)),s=Math.max(s,n.distanceToSquared(Hi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ze('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){ze("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Nt(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let R=0;R<n.count;R++)o[R]=new P,l[R]=new P;let h=new P,u=new P,d=new P,p=new Q,f=new Q,_=new Q,g=new P,m=new P;function y(R,E,I){c[R]=c[E]=c[I]=1,h.fromBufferAttribute(n,R),u.fromBufferAttribute(n,E),d.fromBufferAttribute(n,I),p.fromBufferAttribute(r,R),f.fromBufferAttribute(r,E),_.fromBufferAttribute(r,I),u.sub(h),d.sub(h),f.sub(p),_.sub(p);let N=1/(f.x*_.y-_.x*f.y);isFinite(N)&&(g.copy(u).multiplyScalar(_.y).addScaledVector(d,-f.y).multiplyScalar(N),m.copy(d).multiplyScalar(f.x).addScaledVector(u,-_.x).multiplyScalar(N),o[R].add(g),o[E].add(g),o[I].add(g),l[R].add(m),l[E].add(m),l[I].add(m))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let R=0,E=S.length;R<E;++R){let I=S[R],N=I.start,D=I.count;for(let B=N,L=Math.min(e.count,N+D);B<L;B+=3)y(e.getX(B+0),e.getX(B+1),e.getX(B+2))}let M=new P,w=new P,v=new P,x=new P;function b(R){v.fromBufferAttribute(s,R),x.copy(v);let E=o[R];M.copy(E),M.sub(v.multiplyScalar(v.dot(E))).normalize(),M.lengthSq()===0&&(Math.abs(x.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(x,M).normalize()),w.crossVectors(x,E);let N=w.dot(l[R])<0?-1:1;a.setXYZW(R,M.x,M.y,M.z,N)}for(let R=0,E=n.count;R<E;++R)c[R]&&b(R);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Nt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,p=n.count;d<p;d++)n.setXYZ(d,0,0,0);let s=new P,r=new P,a=new P,o=new P,l=new P,c=new P,h=new P,u=new P;if(e)for(let d=0,p=e.count;d<p;d+=3){let f=e.getX(d+0),_=e.getX(d+1),g=e.getX(d+2);s.fromBufferAttribute(t,f),r.fromBufferAttribute(t,_),a.fromBufferAttribute(t,g),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,f),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,g),o.add(h),l.add(h),c.add(h),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,p=t.count;d<p;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Hi.fromBufferAttribute(e,t),Hi.normalize(),e.setXYZ(t,Hi.x,Hi.y,Hi.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),p=0,f=0;for(let _=0,g=l.length;_<g;_++){o.isInterleavedBufferAttribute?p=l[_]*o.data.stride+o.offset:p=l[_]*h;for(let m=0;m<h;m++)d[f++]=c[p++]}return new Nt(d,h,u)}if(this.index===null)return Te("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],p=e(d,n);l.push(p)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let p=c[u];h.push(p.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,p=u.length;d<p;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Lr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Sh,this.updateRanges=[],this.version=0,this.uuid=di()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Og(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Og(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Og(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=di()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var Ln=new P,Hs=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?Rf(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Ln.fromBufferAttribute(this,t),Ln.applyMatrix4(e),this.setXYZ(t,Ln.x,Ln.y,Ln.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ln.fromBufferAttribute(this,t),Ln.applyNormalMatrix(e),this.setXYZ(t,Ln.x,Ln.y,Ln.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ln.fromBufferAttribute(this,t),Ln.transformDirection(e),this.setXYZ(t,Ln.x,Ln.y,Ln.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){La("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Nt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){La("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):qm(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):$m(e,this.data.array)}},Pp=new P,G1=new P,H1=new et,si=class{constructor(e=new P(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Pp.subVectors(n,t).cross(G1.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Pp),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||H1.getNormalMatrix(e),s=this.coplanarPoint(Pp).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},W1=0,an=class extends Hn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:W1++}),this.uuid=di(),this.name="",this.type="Material",this.blending=Hr,this.side=vs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=of,this.blendDst=lf,this.blendEquation=Qs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new xe(0,0,0),this.blendAlpha=0,this.depthFunc=Tr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Bm,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=_l,this.stencilZFail=_l,this.stencilZPass=_l,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Te(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Te(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new xe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new si().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Q().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Q().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Fa=class extends an{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new xe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},pa,ll=new P,ma=new P,ga=new P,xa=new Q,cl=new Q,G_=new Ke,cu=new P,hl=new P,hu=new P,Bg=new Q,Ip=new Q,zg=new Q,Nl=class extends Rt{constructor(e=new Fa){if(super(),this.isSprite=!0,this.type="Sprite",pa===void 0){pa=new tt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Lr(t,5);pa.setIndex([0,1,2,0,2,3]),pa.setAttribute("position",new Hs(n,3,0,!1)),pa.setAttribute("uv",new Hs(n,2,3,!1))}this.geometry=pa,this.material=e,this.center=new Q(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&ze('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ma.setFromMatrixScale(this.matrixWorld),G_.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),ga.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ma.multiplyScalar(-ga.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;uu(cu.set(-.5,-.5,0),ga,a,ma,s,r),uu(hl.set(.5,-.5,0),ga,a,ma,s,r),uu(hu.set(.5,.5,0),ga,a,ma,s,r),Bg.set(0,0),Ip.set(1,0),zg.set(1,1);let o=e.ray.intersectTriangle(cu,hl,hu,!1,ll);if(o===null&&(uu(hl.set(-.5,.5,0),ga,a,ma,s,r),Ip.set(0,1),o=e.ray.intersectTriangle(cu,hu,hl,!1,ll),o===null))return;let l=e.ray.origin.distanceTo(ll);l<e.near||l>e.far||t.push({distance:l,point:ll.clone(),uv:Gs.getInterpolation(ll,cu,hl,hu,Bg,Ip,zg,new Q),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};function uu(i,e,t,n,s,r){xa.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(cl.x=r*xa.x-s*xa.y,cl.y=s*xa.x+r*xa.y):cl.copy(xa),i.copy(e),i.x+=cl.x,i.y+=cl.y,i.applyMatrix4(G_)}var du=new P,kg=new P,Dl=class extends Rt{constructor(){super(),this.isLOD=!0,this._currentLevel=0,this._transitionProgress=0,this.type="LOD",Object.defineProperties(this,{levels:{enumerable:!0,value:[]}}),this.autoUpdate=!0,this.transition=!1}copy(e){super.copy(e,!1);let t=e.levels;for(let n=0,s=t.length;n<s;n++){let r=t[n];this.addLevel(r.object.clone(),r.distance,r.hysteresis)}return this.autoUpdate=e.autoUpdate,this.transition=e.transition,this}addLevel(e,t=0,n=0){t=Math.abs(t);let s=this.levels,r;for(r=0;r<s.length&&!(t<s[r].distance);r++);return s.splice(r,0,{distance:t,hysteresis:n,object:e}),this.add(e),this}removeLevel(e){let t=this.levels;for(let n=0;n<t.length;n++)if(t[n].distance===e){let s=t.splice(n,1);return this.remove(s[0].object),!0}return!1}getCurrentLevel(){return this._currentLevel}getTransitionProgress(){return this._transitionProgress}getObjectForDistance(e){let t=this.levels;if(t.length>0){let n,s;for(n=1,s=t.length;n<s;n++){let r=t[n].distance;if(t[n].object.visible&&this.transition===!1&&(r-=r*t[n].hysteresis),e<r)break}return t[n-1].object}return null}raycast(e,t){if(this.levels.length>0){du.setFromMatrixPosition(this.matrixWorld);let s=e.ray.origin.distanceTo(du);this.getObjectForDistance(s).raycast(e,t)}}update(e){let t=this.levels;if(t.length>1){du.setFromMatrixPosition(e.matrixWorld),kg.setFromMatrixPosition(this.matrixWorld);let n=du.distanceTo(kg)/e.zoom;t[0].object.visible=!0;let s,r;for(s=1,r=t.length;s<r;s++){let a=t[s].distance;if(t[s].object.visible&&this.transition===!1&&(a-=a*t[s].hysteresis),n>=a)t[s-1].object.visible=!1,t[s].object.visible=!0;else break}if(this._currentLevel=s-1,this._transitionProgress=0,this.transition===!0&&s<r&&t[s].hysteresis>0){let a=t[s].distance,o=a*(1-Math.min(t[s].hysteresis,1));n>o&&(t[s].object.visible=!0,this._transitionProgress=(n-o)/(a-o),s++)}for(;s<r;s++)t[s].object.visible=!1}}toJSON(e){let t=super.toJSON(e);t.object.autoUpdate=this.autoUpdate,t.object.transition=this.transition,t.object.levels=[];let n=this.levels;for(let s=0,r=n.length;s<r;s++){let a=n[s];t.object.levels.push({object:a.object.uuid,distance:a.distance,hysteresis:a.hysteresis})}return t}},us=new P,Lp=new P,fu=new P,pu=new P,gs=class{constructor(e=new P,t=new P(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,us)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=us.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(us.copy(this.origin).addScaledVector(this.direction,t),us.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Lp.copy(e).add(t).multiplyScalar(.5),fu.copy(t).sub(e).normalize(),pu.copy(this.origin).sub(Lp);let r=e.distanceTo(t)*.5,a=-this.direction.dot(fu),o=pu.dot(this.direction),l=-pu.dot(fu),c=pu.lengthSq(),h=Math.abs(1-a*a),u,d,p,f;if(h>0)if(u=a*l-o,d=a*o-l,f=r*h,u>=0)if(d>=-f)if(d<=f){let _=1/h;u*=_,d*=_,p=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;else d<=-f?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),p=-u*u+d*(d+2*l)+c):d<=f?(u=0,d=Math.min(Math.max(-r,-l),r),p=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),p=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Lp).addScaledVector(fu,d),p}intersectSphere(e,t){if(e.radius<0)return null;us.subVectors(e.center,this.origin);let n=us.dot(this.direction),s=us.dot(us)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,us)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=e.x-a.x,d=e.y-a.y,p=e.z-a.z,f=t.x-a.x,_=t.y-a.y,g=t.z-a.z,m=n.x-a.x,y=n.y-a.y,S=n.z-a.z,M=Math.abs(l),w=Math.abs(c),v=Math.abs(h),x,b,R,E,I,N,D,B,L,z,F,V;if(M>=w&&M>=v?(R=l,N=u,L=f,V=m,l>=0?(x=c,b=h,E=d,I=p,D=_,B=g,z=y,F=S):(x=h,b=c,E=p,I=d,D=g,B=_,z=S,F=y)):w>=v?(R=c,N=d,L=_,V=y,c>=0?(x=h,b=l,E=p,I=u,D=g,B=f,z=S,F=m):(x=l,b=h,E=u,I=p,D=f,B=g,z=m,F=S)):(R=h,N=p,L=g,V=S,h>=0?(x=l,b=c,E=u,I=d,D=f,B=_,z=m,F=y):(x=c,b=l,E=d,I=u,D=_,B=f,z=y,F=m)),R===0)return null;let G=x/R,q=b/R,j=1/R,he=E-G*N,Le=I-q*N,$=D-G*L,ce=B-q*L,Se=z-G*V,De=F-q*V,oe=Se*ce-De*$,Ge=he*De-Le*Se,It=$*Le-ce*he;if(s){if(oe<0||Ge<0||It<0)return null}else if((oe<0||Ge<0||It<0)&&(oe>0||Ge>0||It>0))return null;let $e=oe+Ge+It;if($e===0)return null;let ot=j*(oe*N+Ge*L+It*V);return($e>0?ot<0:ot>0)?null:this.at(ot/$e,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},oi=class extends an{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new xe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ai,this.combine=ho,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Vg=new Ke,gr=new gs,mu=new rn,Gg=new P,gu=new P,xu=new P,_u=new P,Hg=new P,Wg=new P,Xg=new P,vu=new Q,yu=new Q,Mu=new Q,Np=new mt,Su=new mt,qg=new P,bu=new P,Bt=class extends Rt{constructor(e=new tt,t=new oi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],o=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(a&&l){Su.setScalar(0);for(let c=0,h=a.length;c<h;c++){let u=l[c];u!==0&&(Np.fromBufferAttribute(a[c],t),o?Su.addScaledVector(Np,u):Su.addScaledVector(Np.sub(n),u))}n.add(Su)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),mu.copy(n.boundingSphere),mu.applyMatrix4(r),gr.copy(e.ray).recast(e.near),!(mu.containsPoint(gr.origin)===!1&&(gr.intersectSphere(mu,Gg)===null||gr.origin.distanceToSquared(Gg)>(e.far-e.near)**2))&&(Vg.copy(r).invert(),gr.copy(e.ray).applyMatrix4(Vg),!(n.boundingBox!==null&&gr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,gr)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let f=0,_=d.length;f<_;f++){let g=d[f],m=a[g.materialIndex],y=Math.max(g.start,p.start),S=Math.min(o.count,Math.min(g.start+g.count,p.start+p.count));for(let M=y,w=S;M<w;M+=3){let v=o.getX(M),x=o.getX(M+1),b=o.getX(M+2);s=wu(this,m,e,n,c,h,u,v,x,b),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let f=Math.max(0,p.start),_=Math.min(o.count,p.start+p.count);for(let g=f,m=_;g<m;g+=3){let y=o.getX(g),S=o.getX(g+1),M=o.getX(g+2);s=wu(this,a,e,n,c,h,u,y,S,M),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let f=0,_=d.length;f<_;f++){let g=d[f],m=a[g.materialIndex],y=Math.max(g.start,p.start),S=Math.min(l.count,Math.min(g.start+g.count,p.start+p.count));for(let M=y,w=S;M<w;M+=3){let v=M,x=M+1,b=M+2;s=wu(this,m,e,n,c,h,u,v,x,b),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let f=Math.max(0,p.start),_=Math.min(l.count,p.start+p.count);for(let g=f,m=_;g<m;g+=3){let y=g,S=g+1,M=g+2;s=wu(this,a,e,n,c,h,u,y,S,M),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function X1(i,e,t,n,s,r,a,o){let l;if(e.side===Rn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===vs,o),l===null)return null;bu.copy(o),bu.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(bu);return c<t.near||c>t.far?null:{distance:c,point:bu.clone(),object:i}}function wu(i,e,t,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,gu),i.getVertexAttribute("position",l,xu),i.getVertexAttribute("position",c,_u);let h=X1(i,e,t,n,gu,xu,_u,qg);if(h){let u=new P;Gs.getBarycoord(qg,gu,xu,_u,u),s&&(i.getVertexAttribute("uv",o,vu),i.getVertexAttribute("uv",l,yu),i.getVertexAttribute("uv",c,Mu),h.uv=new Q().addScaledVector(vu,u.x).addScaledVector(yu,u.y).addScaledVector(Mu,u.z)),r&&(i.getVertexAttribute("uv1",o,vu),i.getVertexAttribute("uv1",l,yu),i.getVertexAttribute("uv1",c,Mu),h.uv1=new Q().addScaledVector(vu,u.x).addScaledVector(yu,u.y).addScaledVector(Mu,u.z)),a&&(i.getVertexAttribute("normal",o,Hg),i.getVertexAttribute("normal",l,Wg),i.getVertexAttribute("normal",c,Xg),h.normal=new P().addScaledVector(Hg,u.x).addScaledVector(Wg,u.y).addScaledVector(Xg,u.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new P,materialIndex:0};Gs.getNormal(gu,xu,_u,d.normal),h.face=d,h.barycoord=u}return h}var ul=new mt,$g=new mt,Yg=new mt,Zg=new mt,dl=new mt,Tu=new P,Dp=new rn,Jg=new Ke,Up=new gs,Ul=class extends Bt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Zu,this.bindMatrix=new Ke,this.bindMatrixInverse=new Ke,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new ln),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Tu),this.boundingBox.expandByPoint(Tu)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new rn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Tu),this.boundingSphere.expandByPoint(Tu)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Dp.copy(this.boundingSphere),Dp.applyMatrix4(s),e.ray.intersectsSphere(Dp)!==!1&&(Jg.copy(s).invert(),Up.copy(e.ray).applyMatrix4(Jg),!(this.boundingBox!==null&&Up.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Up)))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e==="position"?this.applyBoneTransform(t,n):(e==="normal"||e==="tangent")&&(dl.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,dl),n.x=dl.x,n.y=dl.y,n.z=dl.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new mt,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Zu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Lm?this.bindMatrixInverse.copy(this.bindMatrix).invert():Te("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;$g.fromBufferAttribute(s.attributes.skinIndex,e),Yg.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(ul.copy(t),t.set(0,0,0,0)):(ul.set(t.x,t.y,t.z,1),t.set(0,0,0)),ul.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=Yg.getComponent(r);if(a!==0){let o=$g.getComponent(r);Zg.copy(ul).applyMatrix4(n.boneInverses[o]).applyMatrix4(n.bones[o].matrixWorld),t.addScaledVector(Zg,a)}}return t.isVector4&&(t.w=ul.w),t.applyMatrix4(this.bindMatrixInverse)}},Oa=class extends Rt{constructor(){super(),this.isBone=!0,this.type="Bone"}},_n=class extends Yt{constructor(e=null,t=1,n=1,s,r,a,o,l,c=Et,h=Et,u,d){super(null,a,o,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Kg=new Ke,q1=new Ke,Fl=class i{constructor(e=[],t=[]){this.uuid=di(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Te("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Ke)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Ke;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let o=e[r]?e[r].matrixWorld:q1;Kg.multiplyMatrices(o,t[r]),Kg.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new _n(t,e,e,Un,vn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],a=t[r];a===void 0&&(Te("Skeleton: No bone found with UUID:",r),a=new Oa),this.bones.push(a),this.boneInverses.push(new Ke().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let a=t[s];e.bones.push(a.uuid);let o=n[s];e.boneInverses.push(o.toArray())}return e}},li=class extends Nt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},_a=new Ke,Qg=new Ke,Au=[],jg=new ln,$1=new Ke,fl=new Bt,pl=new rn,Ol=class extends Bt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new li(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,$1)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ln),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,_a),jg.copy(e.boundingBox).applyMatrix4(_a),this.boundingBox.union(jg)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new rn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,_a),pl.copy(e.boundingSphere).applyMatrix4(_a),this.boundingSphere.union(pl)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(fl.geometry=this.geometry,fl.material=this.material,fl.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),pl.copy(this.boundingSphere),pl.applyMatrix4(n),e.ray.intersectsSphere(pl)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,_a),Qg.multiplyMatrices(n,_a),fl.matrixWorld=Qg,fl.raycast(e,Au);for(let a=0,o=Au.length;a<o;a++){let l=Au[a];l.instanceId=r,l.object=this,t.push(l)}Au.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new li(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new _n(new Float32Array(s*this.count),s,this.count,$r,vn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},xr=new rn,Y1=new Q(.5,.5),Eu=new P,$i=class{constructor(e=new si,t=new si,n=new si,s=new si,r=new si,a=new si){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Gn,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],p=r[7],f=r[8],_=r[9],g=r[10],m=r[11],y=r[12],S=r[13],M=r[14],w=r[15];if(s[0].setComponents(c-a,p-h,m-f,w-y).normalize(),s[1].setComponents(c+a,p+h,m+f,w+y).normalize(),s[2].setComponents(c+o,p+u,m+_,w+S).normalize(),s[3].setComponents(c-o,p-u,m-_,w-S).normalize(),n)s[4].setComponents(l,d,g,M).normalize(),s[5].setComponents(c-l,p-d,m-g,w-M).normalize();else if(s[4].setComponents(c-l,p-d,m-g,w-M).normalize(),t===Gn)s[5].setComponents(c+l,p+d,m+g,w+M).normalize();else if(t===ks)s[5].setComponents(l,d,g,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),xr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),xr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(xr)}intersectsSprite(e){xr.center.set(0,0,0);let t=Y1.distanceTo(e.center);return xr.radius=.7071067811865476+t,xr.applyMatrix4(e.matrixWorld),this.intersectsSphere(xr)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Eu.x=s.normal.x>0?e.max.x:e.min.x,Eu.y=s.normal.y>0?e.max.y:e.min.y,Eu.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Eu)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},ex=new Ke,Ba=class i{constructor(){this.coordinateSystem=Gn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];ex.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new $i),n[s].setFromProjectionMatrix(ex,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new $i),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};function Z1(i,e){return i-e}function J1(i,e){return i.z-e.z}function K1(i,e){return e.z-i.z}var Jp=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t,n,s){let r=this.pool,a=this.list;this.index>=r.length&&r.push({start:-1,count:-1,z:-1,index:-1});let o=r[this.index];a.push(o),this.index++,o.start=e,o.count=t,o.z=n,o.index=s}reset(){this.list.length=0,this.index=0}},Vn=new Ke,Q1=new xe(1,1,1),j1=new $i,eM=new Ba,Ru=new ln,Wi=new rn,Fp=new P,tx=new P,nx=new P,tM=new P,Op=new Jp,En=new Bt,Cu=[];function nM(i,e,t=0){let n=e.itemSize;if(i.isInterleavedBufferAttribute||i.array.constructor!==e.array.constructor){let s=i.count;for(let r=0;r<s;r++)for(let a=0;a<n;a++)e.setComponent(r+t,a,i.getComponent(r,a))}else e.array.set(i.array,t*n);e.needsUpdate=!0}function Xi(i,e){if(i.constructor!==e.constructor){let t=Math.min(i.length,e.length);for(let n=0;n<t;n++)e[n]=i[n]}else{let t=Math.min(i.length,e.length);e.set(new i.constructor(i.buffer,0,t))}}var Bl=class extends Bt{constructor(e,t,n=t*2,s){super(new tt,s),this.isBatchedMesh=!0,this.perObjectFrustumCulled=!0,this.sortObjects=!0,this.boundingBox=null,this.boundingSphere=null,this.customSort=null,this._instanceInfo=[],this._geometryInfo=[],this._availableInstanceIds=[],this._availableGeometryIds=[],this._nextIndexStart=0,this._nextVertexStart=0,this._geometryCount=0,this._visibilityChanged=!0,this._geometryInitialized=!1,this._maxInstanceCount=e,this._maxVertexCount=t,this._maxIndexCount=n,this._multiDrawCounts=new Int32Array(e),this._multiDrawStarts=new Int32Array(e),this._multiDrawCount=0,this._multiDrawBytesPerElement=1,this._mergedDrawCounts=new Int32Array(e),this._mergedDrawStarts=new Int32Array(e),this._mergedDrawInstanceCounts=new Int32Array(e),this._mergedDrawCount=0,this._matricesTexture=null,this._colorsTexture=null,this._indirectTexture=this._createIndirectTexture(),this._indirectTextures=[],this._previousMatricesTexture=null,this._initMatricesTexture()}get maxInstanceCount(){return this._maxInstanceCount}get instanceCount(){return this._instanceInfo.length-this._availableInstanceIds.length}get unusedVertexCount(){return this._maxVertexCount-this._nextVertexStart}get unusedIndexCount(){return this._maxIndexCount-this._nextIndexStart}_getIndirectTexture(e){if(e===0)return this._indirectTexture;let t=this._indirectTextures,n=t[e-1];return n===void 0&&(n=this._createIndirectTexture(),t[e-1]=n),n}_createIndirectTexture(){let e=Math.sqrt(this._maxInstanceCount);e=Math.ceil(e);let t=new Uint32Array(e*e);return new _n(t,e,e,fo,Qn)}_initMatricesTexture(){let e=Math.sqrt(this._maxInstanceCount*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4),n=new _n(t,e,e,Un,vn);this._matricesTexture=n}_initColorsTexture(){let e=Math.sqrt(this._maxInstanceCount);e=Math.ceil(e);let t=new Float32Array(e*e*4).fill(1),n=new _n(t,e,e,Un,vn);n.colorSpace=ut.workingColorSpace,this._colorsTexture=n}_initializeGeometry(e){let t=this.geometry,n=this._maxVertexCount,s=this._maxIndexCount;if(this._geometryInitialized===!1){for(let r in e.attributes){let a=e.getAttribute(r),{array:o,itemSize:l,normalized:c}=a,h=new o.constructor(n*l),u=new Nt(h,l,c);t.setAttribute(r,u)}if(e.getIndex()!==null){let r=n>65535?new Uint32Array(s):new Uint16Array(s);t.setIndex(new Nt(r,1))}this._geometryInitialized=!0}}_validateGeometry(e){let t=this.geometry;if(!!e.getIndex()!=!!t.getIndex())throw new Error('THREE.BatchedMesh: All geometries must consistently have "index".');for(let n in t.attributes){if(!e.hasAttribute(n))throw new Error(`THREE.BatchedMesh: Added geometry missing "${n}". All geometries must have consistent attributes.`);let s=e.getAttribute(n),r=t.getAttribute(n);if(s.itemSize!==r.itemSize||s.normalized!==r.normalized)throw new Error(`THREE.BatchedMesh: Added geometry attribute "${n}" has an inconsistent itemSize or normalized value.`)}}validateInstanceId(e){let t=this._instanceInfo;if(e<0||e>=t.length||t[e].active===!1)throw new Error(`THREE.BatchedMesh: Invalid instanceId ${e}. Instance is either out of range or has been deleted.`)}validateGeometryId(e){let t=this._geometryInfo;if(e<0||e>=t.length||t[e].active===!1)throw new Error(`THREE.BatchedMesh: Invalid geometryId ${e}. Geometry is either out of range or has been deleted.`)}setCustomSort(e){return this.customSort=e,this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ln);let e=this.boundingBox,t=this._instanceInfo;e.makeEmpty();for(let n=0,s=t.length;n<s;n++){if(t[n].active===!1)continue;let r=t[n].geometryIndex;this.getMatrixAt(n,Vn),this.getBoundingBoxAt(r,Ru).applyMatrix4(Vn),e.union(Ru)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new rn);let e=this.boundingSphere,t=this._instanceInfo;e.makeEmpty();for(let n=0,s=t.length;n<s;n++){if(t[n].active===!1)continue;let r=t[n].geometryIndex;this.getMatrixAt(n,Vn),this.getBoundingSphereAt(r,Wi).applyMatrix4(Vn),e.union(Wi)}}addInstance(e){if(this._instanceInfo.length>=this.maxInstanceCount&&this._availableInstanceIds.length===0)throw new Error("THREE.BatchedMesh: Maximum item count reached.");let n={visible:!0,active:!0,geometryIndex:e},s=null;this._availableInstanceIds.length>0?(s=bg(this._availableInstanceIds),this._instanceInfo[s]=n):(s=this._instanceInfo.length,this._instanceInfo.push(n));let r=this._matricesTexture;Vn.identity().toArray(r.image.data,s*16),r.needsUpdate=!0;let a=this._colorsTexture;return a&&(Q1.toArray(a.image.data,s*4),a.needsUpdate=!0),this._visibilityChanged=!0,s}addGeometry(e,t=-1,n=-1){this._initializeGeometry(e),this._validateGeometry(e);let s={vertexStart:-1,vertexCount:-1,reservedVertexCount:-1,indexStart:-1,indexCount:-1,reservedIndexCount:-1,start:-1,count:-1,boundingBox:null,boundingSphere:null,active:!0},r=this._geometryInfo;s.vertexStart=this._nextVertexStart,s.reservedVertexCount=t===-1?e.getAttribute("position").count:t;let a=e.getIndex();if(a!==null&&(s.indexStart=this._nextIndexStart,s.reservedIndexCount=n===-1?a.count:n),s.indexStart!==-1&&s.indexStart+s.reservedIndexCount>this._maxIndexCount||s.vertexStart+s.reservedVertexCount>this._maxVertexCount)throw new Error("THREE.BatchedMesh: Reserved space request exceeds the maximum buffer size.");let l;return this._availableGeometryIds.length>0?(l=bg(this._availableGeometryIds),r[l]=s):(l=this._geometryCount,this._geometryCount++,r.push(s)),this.setGeometryAt(l,e),this._nextIndexStart=s.indexStart+s.reservedIndexCount,this._nextVertexStart=s.vertexStart+s.reservedVertexCount,l}setGeometryAt(e,t){if(e>=this._geometryCount)throw new Error("THREE.BatchedMesh: Maximum geometry count reached.");this._validateGeometry(t);let n=this.geometry,s=n.getIndex()!==null,r=n.getIndex(),a=t.getIndex(),o=this._geometryInfo[e];if(s&&a.count>o.reservedIndexCount||t.attributes.position.count>o.reservedVertexCount)throw new Error("THREE.BatchedMesh: Reserved space not large enough for provided geometry.");let l=o.vertexStart,c=o.reservedVertexCount;o.vertexCount=t.getAttribute("position").count;for(let h in n.attributes){let u=t.getAttribute(h),d=n.getAttribute(h);nM(u,d,l);let p=u.itemSize;for(let f=u.count,_=c;f<_;f++){let g=l+f;for(let m=0;m<p;m++)d.setComponent(g,m,0)}d.needsUpdate=!0,d.addUpdateRange(l*p,c*p)}if(s){let h=o.indexStart,u=o.reservedIndexCount;o.indexCount=t.getIndex().count;for(let d=0;d<a.count;d++)r.setX(h+d,l+a.getX(d));for(let d=a.count,p=u;d<p;d++)r.setX(h+d,l);r.needsUpdate=!0,r.addUpdateRange(h,o.reservedIndexCount)}return o.start=s?o.indexStart:o.vertexStart,o.count=s?o.indexCount:o.vertexCount,o.boundingBox=null,t.boundingBox!==null&&(o.boundingBox=t.boundingBox.clone()),o.boundingSphere=null,t.boundingSphere!==null&&(o.boundingSphere=t.boundingSphere.clone()),this._visibilityChanged=!0,e}deleteGeometry(e){let t=this._geometryInfo;if(e>=t.length||t[e].active===!1)return this;let n=this._instanceInfo;for(let s=0,r=n.length;s<r;s++)n[s].active&&n[s].geometryIndex===e&&this.deleteInstance(s);return t[e].active=!1,Sg(this._availableGeometryIds,e),this._visibilityChanged=!0,this}deleteInstance(e){return this.validateInstanceId(e),this._instanceInfo[e].active=!1,Sg(this._availableInstanceIds,e),this._visibilityChanged=!0,this}optimize(){let e=0,t=0,n=this._geometryInfo,s=n.map((a,o)=>o).sort((a,o)=>n[a].vertexStart-n[o].vertexStart),r=this.geometry;for(let a=0,o=n.length;a<o;a++){let l=s[a],c=n[l];if(c.active!==!1){if(r.index!==null){if(c.indexStart!==t){let{indexStart:h,vertexStart:u,reservedIndexCount:d}=c,p=r.index,f=p.array,_=e-u;for(let g=h;g<h+d;g++)f[g]=f[g]+_;p.array.copyWithin(t,h,h+d),p.addUpdateRange(t,d),p.needsUpdate=!0,c.indexStart=t}t+=c.reservedIndexCount}if(c.vertexStart!==e){let{vertexStart:h,reservedVertexCount:u}=c,d=r.attributes;for(let p in d){let f=d[p],{array:_,itemSize:g}=f;_.copyWithin(e*g,h*g,(h+u)*g),f.addUpdateRange(e*g,u*g),f.needsUpdate=!0}c.vertexStart=e}e+=c.reservedVertexCount,c.start=r.index?c.indexStart:c.vertexStart}}return this._nextIndexStart=t,this._nextVertexStart=e,this._visibilityChanged=!0,this}getBoundingBoxAt(e,t){if(e>=this._geometryCount)return null;let n=this.geometry,s=this._geometryInfo[e];if(s.boundingBox===null){let r=new ln,a=n.index,o=n.attributes.position;for(let l=s.start,c=s.start+s.count;l<c;l++){let h=l;a&&(h=a.getX(h)),r.expandByPoint(Fp.fromBufferAttribute(o,h))}s.boundingBox=r}return t.copy(s.boundingBox),t}getBoundingSphereAt(e,t){if(e>=this._geometryCount)return null;let n=this.geometry,s=this._geometryInfo[e];if(s.boundingSphere===null){let r=new rn;this.getBoundingBoxAt(e,Ru),Ru.getCenter(r.center);let a=n.index,o=n.attributes.position,l=0;for(let c=s.start,h=s.start+s.count;c<h;c++){let u=c;a&&(u=a.getX(u)),Fp.fromBufferAttribute(o,u),l=Math.max(l,r.center.distanceToSquared(Fp))}r.radius=Math.sqrt(l),s.boundingSphere=r}return t.copy(s.boundingSphere),t}setMatrixAt(e,t){this.validateInstanceId(e);let n=this._matricesTexture,s=this._matricesTexture.image.data;return t.toArray(s,e*16),n.needsUpdate=!0,this}getMatrixAt(e,t){return this.validateInstanceId(e),t.fromArray(this._matricesTexture.image.data,e*16)}setColorAt(e,t){return this.validateInstanceId(e),this._colorsTexture===null&&this._initColorsTexture(),t.toArray(this._colorsTexture.image.data,e*4),this._colorsTexture.needsUpdate=!0,this}getColorAt(e,t){return this.validateInstanceId(e),this._colorsTexture===null?t.isVector4?t.set(1,1,1,1):t.setRGB(1,1,1):t.fromArray(this._colorsTexture.image.data,e*4)}setVisibleAt(e,t){return this.validateInstanceId(e),this._instanceInfo[e].visible===t?this:(this._instanceInfo[e].visible=t,this._visibilityChanged=!0,this)}getVisibleAt(e){return this.validateInstanceId(e),this._instanceInfo[e].visible}setGeometryIdAt(e,t){return this.validateInstanceId(e),this.validateGeometryId(t),this._instanceInfo[e].geometryIndex=t,this._visibilityChanged=!0,this}getGeometryIdAt(e){return this.validateInstanceId(e),this._instanceInfo[e].geometryIndex}getGeometryRangeAt(e,t={}){this.validateGeometryId(e);let n=this._geometryInfo[e];return t.vertexStart=n.vertexStart,t.vertexCount=n.vertexCount,t.reservedVertexCount=n.reservedVertexCount,t.indexStart=n.indexStart,t.indexCount=n.indexCount,t.reservedIndexCount=n.reservedIndexCount,t.start=n.start,t.count=n.count,t}setInstanceCount(e){let t=this._availableInstanceIds,n=this._instanceInfo;for(t.sort(Z1);t[t.length-1]===n.length-1;)n.pop(),t.pop();if(e<n.length)throw new Error(`THREE.BatchedMesh: Instance ids outside the range ${e} are being used. Cannot shrink instance count.`);let s=new Int32Array(e),r=new Int32Array(e);Xi(this._multiDrawCounts,s),Xi(this._multiDrawStarts,r),this._multiDrawCounts=s,this._multiDrawStarts=r;let a=new Int32Array(e),o=new Int32Array(e),l=new Int32Array(e);Xi(this._mergedDrawCounts,a),Xi(this._mergedDrawStarts,o),Xi(this._mergedDrawInstanceCounts,l),this._mergedDrawCounts=a,this._mergedDrawStarts=o,this._mergedDrawInstanceCounts=l,this._maxInstanceCount=e;let c=this._indirectTexture,h=this._matricesTexture,u=this._colorsTexture;c.dispose(),this._indirectTexture=this._createIndirectTexture(),Xi(c.image.data,this._indirectTexture.image.data),this._disposeIndirectTextures(),h.dispose(),this._initMatricesTexture(),Xi(h.image.data,this._matricesTexture.image.data),u&&(u.dispose(),this._initColorsTexture(),Xi(u.image.data,this._colorsTexture.image.data)),this._previousMatricesTexture!==null&&(this._previousMatricesTexture.dispose(),this._previousMatricesTexture=null)}setGeometrySize(e,t){let n=[...this._geometryInfo].filter(o=>o.active);if(Math.max(...n.map(o=>o.vertexStart+o.reservedVertexCount))>e)throw new Error(`THREE.BatchedMesh: Geometry vertex values are being used outside the range ${e}. Cannot shrink further.`);if(this.geometry.index&&Math.max(...n.map(l=>l.indexStart+l.reservedIndexCount))>t)throw new Error(`THREE.BatchedMesh: Geometry index values are being used outside the range ${t}. Cannot shrink further.`);let r=this.geometry;r.dispose(),this._maxVertexCount=e,this._maxIndexCount=t,this._geometryInitialized&&(this._geometryInitialized=!1,this.geometry=new tt,this._initializeGeometry(r));let a=this.geometry;r.index&&Xi(r.index.array,a.index.array);for(let o in r.attributes)Xi(r.attributes[o].array,a.attributes[o].array);this._visibilityChanged=!0}raycast(e,t){let n=this._instanceInfo,s=this._geometryInfo,r=this.matrixWorld,a=this.geometry;if(this.boundingSphere===null&&this.computeBoundingSphere(),Wi.copy(this.boundingSphere),Wi.applyMatrix4(r),e.ray.intersectsSphere(Wi)!==!1){En.material=this.material,En.geometry.index=a.index,En.geometry.attributes=a.attributes,En.geometry.boundingBox===null&&(En.geometry.boundingBox=new ln),En.geometry.boundingSphere===null&&(En.geometry.boundingSphere=new rn);for(let o=0,l=n.length;o<l;o++){if(!n[o].visible||!n[o].active)continue;let c=n[o].geometryIndex,h=s[c];En.geometry.setDrawRange(h.start,h.count),this.getMatrixAt(o,En.matrixWorld).premultiply(r),this.getBoundingBoxAt(c,En.geometry.boundingBox),this.getBoundingSphereAt(c,En.geometry.boundingSphere),En.raycast(e,Cu);for(let u=0,d=Cu.length;u<d;u++){let p=Cu[u];p.object=this,p.batchId=o,t.push(p)}Cu.length=0}En.material=null,En.geometry.index=null,En.geometry.attributes={},En.geometry.setDrawRange(0,1/0)}}copy(e,t){return super.copy(e,t),this.geometry=e.geometry.clone(),this.perObjectFrustumCulled=e.perObjectFrustumCulled,this.sortObjects=e.sortObjects,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this.customSort=e.customSort,this._geometryInfo=e._geometryInfo.map(n=>({...n,boundingBox:n.boundingBox!==null?n.boundingBox.clone():null,boundingSphere:n.boundingSphere!==null?n.boundingSphere.clone():null})),this._instanceInfo=e._instanceInfo.map(n=>({...n})),this._availableInstanceIds=e._availableInstanceIds.slice(),this._availableGeometryIds=e._availableGeometryIds.slice(),this._nextIndexStart=e._nextIndexStart,this._nextVertexStart=e._nextVertexStart,this._geometryCount=e._geometryCount,this._visibilityChanged=!0,this._maxInstanceCount=e._maxInstanceCount,this._maxVertexCount=e._maxVertexCount,this._maxIndexCount=e._maxIndexCount,this._geometryInitialized=e._geometryInitialized,this._multiDrawCounts=e._multiDrawCounts.slice(),this._multiDrawStarts=e._multiDrawStarts.slice(),this._multiDrawBytesPerElement=e._multiDrawBytesPerElement,this._mergedDrawCounts=e._mergedDrawCounts.slice(),this._mergedDrawStarts=e._mergedDrawStarts.slice(),this._mergedDrawInstanceCounts=e._mergedDrawInstanceCounts.slice(),this._multiDrawCount=e._multiDrawCount,this._mergedDrawCount=e._mergedDrawCount,this._indirectTexture=e._indirectTexture.clone(),this._indirectTexture.image.data=this._indirectTexture.image.data.slice(),this._matricesTexture=e._matricesTexture.clone(),this._matricesTexture.image.data=this._matricesTexture.image.data.slice(),e._colorsTexture!==null?(this._colorsTexture=e._colorsTexture.clone(),this._colorsTexture.image.data=this._colorsTexture.image.data.slice()):this._colorsTexture=null,this}dispose(){super.dispose(),this.geometry.dispose(),this._matricesTexture.dispose(),this._matricesTexture=null,this._indirectTexture.dispose(),this._indirectTexture=null,this._colorsTexture!==null&&(this._colorsTexture.dispose(),this._colorsTexture=null),this._previousMatricesTexture!==null&&(this._previousMatricesTexture.dispose(),this._previousMatricesTexture=null),this._disposeIndirectTextures()}_disposeIndirectTextures(){for(let e of this._indirectTextures)e!==void 0&&e.dispose();this._indirectTextures=[]}_updateDrawParameters(e,t,n,s="multiDraw",r=this._indirectTexture){if(!this._visibilityChanged&&!this.perObjectFrustumCulled&&!this.sortObjects)return;let a=t.getIndex(),o=a===null?1:a.array.BYTES_PER_ELEMENT,l=1;n.wireframe&&(l=2,o=t.attributes.position.count>65535?4:2);let c=this._instanceInfo,h=this._multiDrawStarts,u=this._multiDrawCounts,d=this._mergedDrawStarts,p=this._mergedDrawCounts,f=this._mergedDrawInstanceCounts,_=this._geometryInfo,g=this.perObjectFrustumCulled,m=r.image.data,y=e.isArrayCamera?eM:j1;g&&(e.isArrayCamera?y.setFromArrayCamera(e):(Vn.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse).multiply(this.matrixWorld),y.setFromProjectionMatrix(Vn,e.coordinateSystem,e.reversedDepth)));let S=0,M=0;if(this.sortObjects){Vn.copy(this.matrixWorld).invert(),tx.setFromMatrixPosition(e.matrixWorld).applyMatrix4(Vn),nx.set(0,0,-1).transformDirection(e.matrixWorld).transformDirection(Vn);for(let x=0,b=c.length;x<b;x++)if(c[x].visible&&c[x].active){let R=c[x].geometryIndex;this.getMatrixAt(x,Vn),this.getBoundingSphereAt(R,Wi).applyMatrix4(Vn);let E=!1;if(g&&(E=!y.intersectsSphere(Wi)),!E){let I=_[R],N=tM.subVectors(Wi.center,tx).dot(nx);Op.push(I.start,I.count,N,x)}}let w=Op.list,v=this.customSort;v===null?w.sort(n.transparent?K1:J1):v.call(this,w,e);for(let x=0,b=w.length;x<b;x++){let R=w[x],E=R.start*o*l,I=R.count*l;s==="merged"?M>0&&d[M-1]===E&&p[M-1]===I?f[M-1]++:(d[M]=E,p[M]=I,f[M]=1,M++):(h[S]=E,u[S]=I),m[S]=R.index,S++}Op.reset()}else for(let w=0,v=c.length;w<v;w++)if(c[w].visible&&c[w].active){let x=c[w].geometryIndex,b=!1;if(g&&(this.getMatrixAt(w,Vn),this.getBoundingSphereAt(x,Wi).applyMatrix4(Vn),b=!y.intersectsSphere(Wi)),!b){let R=_[x],E=R.start*o*l,I=R.count*l;s==="merged"?M>0&&d[M-1]===E&&p[M-1]===I?f[M-1]++:(d[M]=E,p[M]=I,f[M]=1,M++):(h[S]=E,u[S]=I),m[S]=w,S++}}r.needsUpdate=!0,this._multiDrawCount=S,this._mergedDrawCount=M,this._multiDrawBytesPerElement=o,this._visibilityChanged=!1}onBeforeRender(e,t,n,s,r){e.isWebGPURenderer===!0?(this._visibilityChanged||this.perObjectFrustumCulled||this.sortObjects)&&(this._indirectTexture.needsUpdate=!0):this._updateDrawParameters(n,s,r)}onBeforeShadow(e,t,n,s,r,a){e.isWebGPURenderer!==!0&&this._updateDrawParameters(s,r,a)}},pn=class extends an{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new xe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},ad=new P,od=new P,ix=new Ke,ml=new gs,Pu=new rn,Bp=new P,sx=new P,Ri=class extends Rt{constructor(e=new tt,t=new pn){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)ad.fromBufferAttribute(t,s-1),od.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=ad.distanceTo(od);e.setAttribute("lineDistance",new Pe(n,1))}else Te("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Pu.copy(n.boundingSphere),Pu.applyMatrix4(s),Pu.radius+=r,e.ray.intersectsSphere(Pu)===!1)return;ix.copy(s).invert(),ml.copy(e.ray).applyMatrix4(ix);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let p=Math.max(0,a.start),f=Math.min(h.count,a.start+a.count);for(let _=p,g=f-1;_<g;_+=c){let m=h.getX(_),y=h.getX(_+1),S=Iu(this,e,ml,l,m,y,_);S&&t.push(S)}if(this.isLineLoop){let _=h.getX(f-1),g=h.getX(p),m=Iu(this,e,ml,l,_,g,f-1);m&&t.push(m)}}else{let p=Math.max(0,a.start),f=Math.min(d.count,a.start+a.count);for(let _=p,g=f-1;_<g;_+=c){let m=Iu(this,e,ml,l,_,_+1,_);m&&t.push(m)}if(this.isLineLoop){let _=Iu(this,e,ml,l,f-1,p,f-1);_&&t.push(_)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Iu(i,e,t,n,s,r,a){let o=i.geometry.attributes.position;if(ad.fromBufferAttribute(o,s),od.fromBufferAttribute(o,r),t.distanceSqToSegment(ad,od,Bp,sx)>n)return;Bp.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Bp);if(!(c<e.near||c>e.far))return{distance:c,point:sx.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var rx=new P,ax=new P,Jn=class extends Ri{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)rx.fromBufferAttribute(t,s),ax.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+rx.distanceTo(ax);e.setAttribute("lineDistance",new Pe(n,1))}else Te("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},zl=class extends Ri{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},za=class extends an{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new xe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ox=new Ke,Kp=new gs,Lu=new rn,Nu=new P,kl=class extends Rt{constructor(e=new tt,t=new za){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Lu.copy(n.boundingSphere),Lu.applyMatrix4(s),Lu.radius+=r,e.ray.intersectsSphere(Lu)===!1)return;ox.copy(s).invert(),Kp.copy(e.ray).applyMatrix4(ox);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){let d=Math.max(0,a.start),p=Math.min(c.count,a.start+a.count);for(let f=d,_=p;f<_;f++){let g=c.getX(f);Nu.fromBufferAttribute(u,g),lx(Nu,g,l,s,e,t,this)}}else{let d=Math.max(0,a.start),p=Math.min(u.count,a.start+a.count);for(let f=d,_=p;f<_;f++)Nu.fromBufferAttribute(u,f),lx(Nu,f,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function lx(i,e,t,n,s,r,a){let o=Kp.distanceSqToPoint(i);if(o<t){let l=new P;Kp.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Vl=class extends Yt{constructor(e,t,n,s,r=Ot,a=Ot,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isVideoTexture=!0,this.generateMipmaps=!1,this._requestVideoFrameCallbackId=0;let h=this;function u(){h.needsUpdate=!0,h._requestVideoFrameCallbackId=e.requestVideoFrameCallback(u)}"requestVideoFrameCallback"in e&&(this._requestVideoFrameCallbackId=e.requestVideoFrameCallback(u))}clone(){return new this.constructor(this.image).copy(this)}update(){let e=this.image;"requestVideoFrameCallback"in e===!1&&e.readyState>=e.HAVE_CURRENT_DATA&&(this.needsUpdate=!0)}dispose(){this._requestVideoFrameCallbackId!==0&&(this.source.data.cancelVideoFrameCallback(this._requestVideoFrameCallbackId),this._requestVideoFrameCallbackId=0),super.dispose()}},ld=class extends Vl{constructor(e,t,n,s,r,a,o,l){super({},e,t,n,s,r,a,o,l),this.isVideoFrameTexture=!0}update(){}clone(){return new this.constructor().copy(this)}setFrame(e){this.image=e,this.needsUpdate=!0}},cd=class extends Yt{constructor(e,t){super({width:e,height:t}),this.isFramebufferTexture=!0,this.magFilter=Et,this.minFilter=Et,this.generateMipmaps=!1,this.needsUpdate=!0}copy(e){return super.copy(e),this.source=new Zn(Object.assign({},e.image)),this}},Nr=class extends Yt{constructor(e=[],t,n,s,r,a,o,l,c,h,u,d){super(null,a,o,l,c,h,s,r,u,d),this.isCompressedTexture=!0,this.image={width:t,height:n},this.mipmaps=e,this.flipY=!1,this.generateMipmaps=!1}},hd=class extends Nr{constructor(e,t,n,s,r,a){super(e,t,n,r,a),this.isCompressedArrayTexture=!0,this.image.depth=s,this.wrapR=Dn,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},ud=class extends Nr{constructor(e,t,n){super(void 0,e[0].width,e[0].height,t,n,hi),this.isCompressedCubeTexture=!0,this.isCubeTexture=!0,this.image=e}},Ws=class extends Yt{constructor(e=[],t=hi,n,s,r,a,o,l,c,h){super(e,t,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},dd=class extends Yt{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},fd=class extends Yt{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isHTMLTexture=!0,this.generateMipmaps=!1,this.needsUpdate=!0;let h=e?e.parentNode:null;h!==null&&"requestPaint"in h&&(h.onpaint=()=>{this.needsUpdate=!0},h.requestPaint())}dispose(){let e=this.image?this.image.parentNode:null;e!==null&&"onpaint"in e&&(e.onpaint=null),super.dispose()}},Yi=class extends Yt{constructor(e,t,n=Qn,s,r,a,o=Et,l=Et,c,h=Ei,u=1){if(h!==Ei&&h!==Li)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Zn(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},ka=class extends Yi{constructor(e,t=Qn,n=hi,s,r,a=Et,o=Et,l,c=Ei){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,n,s,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Va=class extends Yt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Xs=class i extends tt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,p=0;f("z","y","x",-1,-1,n,t,e,a,r,0),f("z","y","x",1,-1,n,t,-e,a,r,1),f("x","z","y",1,1,e,n,t,s,a,2),f("x","z","y",1,-1,e,n,-t,s,a,3),f("x","y","z",1,-1,e,t,n,s,r,4),f("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Pe(c,3)),this.setAttribute("normal",new Pe(h,3)),this.setAttribute("uv",new Pe(u,2));function f(_,g,m,y,S,M,w,v,x,b,R){let E=M/x,I=w/b,N=M/2,D=w/2,B=v/2,L=x+1,z=b+1,F=0,V=0,G=new P;for(let q=0;q<z;q++){let j=q*I-D;for(let he=0;he<L;he++){let Le=he*E-N;G[_]=Le*y,G[g]=j*S,G[m]=B,c.push(G.x,G.y,G.z),G[_]=0,G[g]=0,G[m]=v>0?1:-1,h.push(G.x,G.y,G.z),u.push(he/x),u.push(1-q/b),F+=1}}for(let q=0;q<b;q++)for(let j=0;j<x;j++){let he=d+j+L*q,Le=d+j+L*(q+1),$=d+(j+1)+L*(q+1),ce=d+(j+1)+L*q;l.push(he,Le,ce),l.push(Le,$,ce),V+=6}o.addGroup(p,V,R),p+=V,d+=F}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},Gl=class i extends tt{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],c=[],h=t/2,u=Math.PI/2*e,d=t,p=2*u+d,f=n*2+r,_=s+1,g=new P,m=new P;for(let y=0;y<=f;y++){let S=0,M=0,w=0,v=0;if(y<=n){let R=y/n,E=R*Math.PI/2;M=-h-e*Math.cos(E),w=e*Math.sin(E),v=-e*Math.cos(E),S=R*u}else if(y<=n+r){let R=(y-n)/r;M=-h+R*t,w=e,v=0,S=u+R*d}else{let R=(y-n-r)/n,E=R*Math.PI/2;M=h+e*Math.sin(E),w=e*Math.cos(E),v=e*Math.sin(E),S=u+d+R*u}let x=Math.max(0,Math.min(1,S/p)),b=0;y===0?b=-.5/s:y===f&&(b=.5/s);for(let R=0;R<=s;R++){let E=R/s,I=E*Math.PI*2,N=Math.sin(I),D=Math.cos(I);m.x=-w*D,m.y=M,m.z=w*N,o.push(m.x,m.y,m.z),g.set(-w*D,v,w*N),g.normalize(),l.push(g.x,g.y,g.z),c.push(E+b,x)}if(y>0){let R=(y-1)*_;for(let E=0;E<s;E++){let I=R+E,N=R+E+1,D=y*_+E,B=y*_+E+1;a.push(I,N,D),a.push(N,B,D)}}}this.setIndex(a),this.setAttribute("position",new Pe(o,3)),this.setAttribute("normal",new Pe(l,3)),this.setAttribute("uv",new Pe(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},Hl=class i extends tt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],l=[],c=new P,h=new Q;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let p=n+u/t*s;c.x=e*Math.cos(p),c.y=e*Math.sin(p),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/e+1)/2,h.y=(a[d+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Pe(a,3)),this.setAttribute("normal",new Pe(o,3)),this.setAttribute("uv",new Pe(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Ga=class i extends tt{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],p=[],f=0,_=[],g=n/2,m=0;y(),a===!1&&(e>0&&S(!0),t>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new Pe(u,3)),this.setAttribute("normal",new Pe(d,3)),this.setAttribute("uv",new Pe(p,2));function y(){let M=new P,w=new P,v=0,x=(t-e)/n;for(let b=0;b<=r;b++){let R=[],E=b/r,I=E*(t-e)+e;for(let N=0;N<=s;N++){let D=N/s,B=D*l+o,L=Math.sin(B),z=Math.cos(B);w.x=I*L,w.y=-E*n+g,w.z=I*z,u.push(w.x,w.y,w.z),M.set(L,x,z).normalize(),d.push(M.x,M.y,M.z),p.push(D,1-E),R.push(f++)}_.push(R)}for(let b=0;b<s;b++)for(let R=0;R<r;R++){let E=_[R][b],I=_[R+1][b],N=_[R+1][b+1],D=_[R][b+1];(e>0||R!==0)&&(h.push(E,I,D),v+=3),(t>0||R!==r-1)&&(h.push(I,N,D),v+=3)}c.addGroup(m,v,0),m+=v}function S(M){let w=f,v=new Q,x=new P,b=0,R=M===!0?e:t,E=M===!0?1:-1;for(let N=1;N<=s;N++)u.push(0,g*E,0),d.push(0,E,0),p.push(.5,.5),f++;let I=f;for(let N=0;N<=s;N++){let B=N/s*l+o,L=Math.cos(B),z=Math.sin(B);x.x=R*z,x.y=g*E,x.z=R*L,u.push(x.x,x.y,x.z),d.push(0,E,0),v.x=L*.5+.5,v.y=z*.5*E+.5,p.push(v.x,v.y),f++}for(let N=0;N<s;N++){let D=w+N,B=I+N;M===!0?h.push(B,B+1,D):h.push(B+1,B,D),b+=3}c.addGroup(m,b,M===!0?1:2),m+=b}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ha=class i extends Ga{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},xs=class i extends tt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new Pe(r,3)),this.setAttribute("normal",new Pe(r.slice(),3)),this.setAttribute("uv",new Pe(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(y){let S=new P,M=new P,w=new P;for(let v=0;v<t.length;v+=3)p(t[v+0],S),p(t[v+1],M),p(t[v+2],w),l(S,M,w,y)}function l(y,S,M,w){let v=w+1,x=[];for(let b=0;b<=v;b++){x[b]=[];let R=y.clone().lerp(M,b/v),E=S.clone().lerp(M,b/v),I=v-b;for(let N=0;N<=I;N++)N===0&&b===v?x[b][N]=R:x[b][N]=R.clone().lerp(E,N/I)}for(let b=0;b<v;b++)for(let R=0;R<2*(v-b)-1;R++){let E=Math.floor(R/2);R%2===0?(d(x[b][E+1]),d(x[b+1][E]),d(x[b][E])):(d(x[b][E+1]),d(x[b+1][E+1]),d(x[b+1][E]))}}function c(y){let S=new P;for(let M=0;M<r.length;M+=3)S.x=r[M+0],S.y=r[M+1],S.z=r[M+2],S.normalize().multiplyScalar(y),r[M+0]=S.x,r[M+1]=S.y,r[M+2]=S.z}function h(){let y=new P;for(let S=0;S<r.length;S+=3){y.x=r[S+0],y.y=r[S+1],y.z=r[S+2];let M=g(y)/2/Math.PI+.5,w=m(y)/Math.PI+.5;a.push(M,1-w)}f(),u()}function u(){for(let y=0;y<a.length;y+=6){let S=a[y+0],M=a[y+2],w=a[y+4],v=Math.max(S,M,w),x=Math.min(S,M,w);v>.9&&x<.1&&(S<.2&&(a[y+0]+=1),M<.2&&(a[y+2]+=1),w<.2&&(a[y+4]+=1))}}function d(y){r.push(y.x,y.y,y.z)}function p(y,S){let M=y*3;S.x=e[M+0],S.y=e[M+1],S.z=e[M+2]}function f(){let y=new P,S=new P,M=new P,w=new P,v=new Q,x=new Q,b=new Q;for(let R=0,E=0;R<r.length;R+=9,E+=6){y.set(r[R+0],r[R+1],r[R+2]),S.set(r[R+3],r[R+4],r[R+5]),M.set(r[R+6],r[R+7],r[R+8]),v.set(a[E+0],a[E+1]),x.set(a[E+2],a[E+3]),b.set(a[E+4],a[E+5]),w.copy(y).add(S).add(M).divideScalar(3);let I=g(w);_(v,E+0,y,I),_(x,E+2,S,I),_(b,E+4,M,I)}}function _(y,S,M,w){w<0&&y.x===1&&(a[S]=y.x-1),M.x===0&&M.z===0&&(a[S]=w/2/Math.PI+.5)}function g(y){return Math.atan2(y.z,-y.x)}function m(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}},Wl=class i extends xs{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},Du=new P,Uu=new P,zp=new P,Fu=new Gs,Xl=class extends tt{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let s=Math.pow(10,4),r=Math.cos(wr*t),a=e.getIndex(),o=e.getAttribute("position"),l=a?a.count:o.count,c=[0,0,0],h=["a","b","c"],u=new Array(3),d=new Map,p=[];for(let f=0;f<l;f+=3){a?(c[0]=a.getX(f),c[1]=a.getX(f+1),c[2]=a.getX(f+2)):(c[0]=f,c[1]=f+1,c[2]=f+2);let{a:_,b:g,c:m}=Fu;if(_.fromBufferAttribute(o,c[0]),g.fromBufferAttribute(o,c[1]),m.fromBufferAttribute(o,c[2]),Fu.getNormal(zp),u[0]=`${Math.round(_.x*s)},${Math.round(_.y*s)},${Math.round(_.z*s)}`,u[1]=`${Math.round(g.x*s)},${Math.round(g.y*s)},${Math.round(g.z*s)}`,u[2]=`${Math.round(m.x*s)},${Math.round(m.y*s)},${Math.round(m.z*s)}`,!(u[0]===u[1]||u[1]===u[2]||u[2]===u[0]))for(let y=0;y<3;y++){let S=(y+1)%3,M=u[y],w=u[S],v=Fu[h[y]],x=Fu[h[S]],b=`${M}_${w}`,R=`${w}_${M}`,E=d.get(R);E?(zp.dot(E.normal)<=r&&(p.push(v.x,v.y,v.z),p.push(x.x,x.y,x.z)),d.set(R,null)):d.has(b)||d.set(b,{index0:c[y],index1:c[S],normal:zp.clone()})}}for(let f of d.values())if(f){let{index0:_,index1:g}=f;Du.fromBufferAttribute(o,_),Uu.fromBufferAttribute(o,g),p.push(Du.x,Du.y,Du.z),p.push(Uu.x,Uu.y,Uu.z)}this.setAttribute("position",new Pe(p,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},Wn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Te("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],d=n[s+1]-h,p=(a-h)/d;return(s+p)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new Q:new P);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new P,s=[],r=[],a=[],o=new P,l=new Ke;for(let p=0;p<=e;p++){let f=p/e;s[p]=this.getTangentAt(f,new P)}r[0]=new P,a[0]=new P;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let p=1;p<=e;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(s[p-1],s[p]),o.length()>Number.EPSILON){o.normalize();let f=Math.acos(Ze(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(o,f))}a[p].crossVectors(s[p],r[p])}if(t===!0){let p=Math.acos(Ze(r[0].dot(r[e]),-1,1));p/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(p=-p);for(let f=1;f<=e;f++)r[f].applyMatrix4(l.makeRotationAxis(s[f],p*f)),a[f].crossVectors(s[f],r[f])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Dr=class extends Wn{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new Q){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,p=c-this.aY;l=d*h-p*u+this.aX,c=d*u+p*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},ql=class extends Dr{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Ym(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let d=(a-r)/c-(o-r)/(c+h)+(o-a)/h,p=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,p*=h,s(a,o,d,p)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var cx=new P,hx=new P,kp=new Ym,Vp=new Ym,Gp=new Ym,$l=class extends Wn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new P){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(hx.subVectors(s[0],s[1]).add(s[0]),c=hx);let u=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(cx.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=cx),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,f=Math.pow(c.distanceToSquared(u),p),_=Math.pow(u.distanceToSquared(d),p),g=Math.pow(d.distanceToSquared(h),p);_<1e-4&&(_=1),f<1e-4&&(f=_),g<1e-4&&(g=_),kp.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,f,_,g),Vp.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,f,_,g),Gp.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,f,_,g)}else this.curveType==="catmullrom"&&(kp.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),Vp.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),Gp.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(kp.calc(l),Vp.calc(l),Gp.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new P().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function ux(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,l=i*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*i+t}function iM(i,e){let t=1-i;return t*t*e}function sM(i,e){return 2*(1-i)*i*e}function rM(i,e){return i*i*e}function yl(i,e,t,n){return iM(i,e)+sM(i,t)+rM(i,n)}function aM(i,e){let t=1-i;return t*t*t*e}function oM(i,e){let t=1-i;return 3*t*t*i*e}function lM(i,e){return 3*(1-i)*i*i*e}function cM(i,e){return i*i*i*e}function Ml(i,e,t,n,s){return aM(i,e)+oM(i,t)+lM(i,n)+cM(i,s)}var Wa=class extends Wn{constructor(e=new Q,t=new Q,n=new Q,s=new Q){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Q){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Ml(e,s.x,r.x,a.x,o.x),Ml(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Yl=class extends Wn{constructor(e=new P,t=new P,n=new P,s=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new P){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Ml(e,s.x,r.x,a.x,o.x),Ml(e,s.y,r.y,a.y,o.y),Ml(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Xa=class extends Wn{constructor(e=new Q,t=new Q){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Q){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Q){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Zl=class extends Wn{constructor(e=new P,t=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new P){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new P){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},qa=class extends Wn{constructor(e=new Q,t=new Q,n=new Q){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Q){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(yl(e,s.x,r.x,a.x),yl(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},$a=class extends Wn{constructor(e=new P,t=new P,n=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new P){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(yl(e,s.x,r.x,a.x),yl(e,s.y,r.y,a.y),yl(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ya=class extends Wn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Q){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(ux(o,l.x,c.x,h.x,u.x),ux(o,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new Q().fromArray(s))}return this}},pd=Object.freeze({__proto__:null,ArcCurve:ql,CatmullRomCurve3:$l,CubicBezierCurve:Wa,CubicBezierCurve3:Yl,EllipseCurve:Dr,LineCurve:Xa,LineCurve3:Zl,QuadraticBezierCurve:qa,QuadraticBezierCurve3:$a,SplineCurve:Ya}),Jl=class extends Wn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new pd[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new pd[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},qs=class extends Jl{constructor(e){super(),this.type="Path",this.currentPoint=new Q,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Xa(this.currentPoint.clone(),new Q(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new qa(this.currentPoint.clone(),new Q(e,t),new Q(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let o=new Wa(this.currentPoint.clone(),new Q(e,t),new Q(n,s),new Q(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Ya(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,a,o,l),this}absellipse(e,t,n,s,r,a,o,l){let c=new Dr(e,t,n,s,r,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},$s=class extends qs{constructor(e){super(e),this.uuid=di(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new qs().fromJSON(s))}return this}};function hM(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=H_(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=mM(i,e,r,t)),i.length>80*t){o=i[0],l=i[1];let h=o,u=l;for(let d=t;d<s;d+=t){let p=i[d],f=i[d+1];p<o&&(o=p),f<l&&(l=f),p>h&&(h=p),f>u&&(u=f)}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return Kl(r,a,t,o,l,c,0),a}function H_(i,e,t,n,s){let r;if(s===AM(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=dx(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=dx(a/n|0,i[a],i[a+1],r);return r&&Za(r,r.next)&&(jl(r),r=r.next),r}function Ur(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Za(t,t.next)||Gt(t.prev,t,t.next)===0)){if(jl(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Kl(i,e,t,n,s,r,a){if(!i)return;!a&&r&&yM(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?dM(i,n,s,r):uM(i)){e.push(l.i,i.i,c.i),jl(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=fM(Ur(i),e),Kl(i,e,t,n,s,r,2)):a===2&&pM(i,e,t,n,s,r):Kl(Ur(i),e,t,n,s,r,1);break}}}function uM(i){let e=i.prev,t=i,n=i.next;if(Gt(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,o=e.y,l=t.y,c=n.y,h=Math.min(s,r,a),u=Math.min(o,l,c),d=Math.max(s,r,a),p=Math.max(o,l,c),f=n.next;for(;f!==e;){if(f.x>=h&&f.x<=d&&f.y>=u&&f.y<=p&&gl(s,o,r,l,a,c,f.x,f.y)&&Gt(f.prev,f,f.next)>=0)return!1;f=f.next}return!0}function dM(i,e,t,n){let s=i.prev,r=i,a=i.next;if(Gt(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,u=r.y,d=a.y,p=Math.min(o,l,c),f=Math.min(h,u,d),_=Math.max(o,l,c),g=Math.max(h,u,d),m=Qp(p,f,e,t,n),y=Qp(_,g,e,t,n),S=i.prevZ,M=i.nextZ;for(;S&&S.z>=m&&M&&M.z<=y;){if(S.x>=p&&S.x<=_&&S.y>=f&&S.y<=g&&S!==s&&S!==a&&gl(o,h,l,u,c,d,S.x,S.y)&&Gt(S.prev,S,S.next)>=0||(S=S.prevZ,M.x>=p&&M.x<=_&&M.y>=f&&M.y<=g&&M!==s&&M!==a&&gl(o,h,l,u,c,d,M.x,M.y)&&Gt(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;S&&S.z>=m;){if(S.x>=p&&S.x<=_&&S.y>=f&&S.y<=g&&S!==s&&S!==a&&gl(o,h,l,u,c,d,S.x,S.y)&&Gt(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;M&&M.z<=y;){if(M.x>=p&&M.x<=_&&M.y>=f&&M.y<=g&&M!==s&&M!==a&&gl(o,h,l,u,c,d,M.x,M.y)&&Gt(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function fM(i,e){let t=i;do{let n=t.prev,s=t.next.next;!Za(n,s)&&X_(n,t,t.next,s)&&Ql(n,s)&&Ql(s,n)&&(e.push(n.i,t.i,s.i),jl(t),jl(t.next),t=i=s),t=t.next}while(t!==i);return Ur(t)}function pM(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&bM(a,o)){let l=q_(a,o);a=Ur(a,a.next),l=Ur(l,l.next),Kl(a,e,t,n,s,r,0),Kl(l,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function mM(i,e,t,n){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*n,l=r<a-1?e[r+1]*n:i.length,c=H_(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(SM(c))}s.sort(gM);for(let r=0;r<s.length;r++)t=xM(s[r],t);return t}function gM(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function xM(i,e){let t=_M(i,e);if(!t)return e;let n=q_(t,i);return Ur(n,n.next),Ur(t,t.next)}function _M(i,e){let t=e,n=i.x,s=i.y,r=-1/0,a;if(Za(i,t))return t;do{if(Za(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>r&&(r=u,a=t.x<t.next.x?t:t.next,u===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;t=a;do{if(n>=t.x&&t.x>=l&&n!==t.x&&W_(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let u=Math.abs(s-t.y)/(n-t.x);Ql(t,i)&&(u<h||u===h&&(t.x>a.x||t.x===a.x&&vM(a,t)))&&(a=t,h=u)}t=t.next}while(t!==o);return a}function vM(i,e){return Gt(i.prev,i,e.prev)<0&&Gt(e.next,i,i.next)<0}function yM(i,e,t,n){let s=i;do s.z===0&&(s.z=Qp(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,MM(s)}function MM(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function Qp(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function SM(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function W_(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function gl(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&W_(i,e,t,n,s,r,a,o)}function bM(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!wM(i,e)&&(Ql(i,e)&&Ql(e,i)&&TM(i,e)&&(Gt(i.prev,i,e.prev)||Gt(i,e.prev,e))||Za(i,e)&&Gt(i.prev,i,i.next)>0&&Gt(e.prev,e,e.next)>0)}function Gt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Za(i,e){return i.x===e.x&&i.y===e.y}function X_(i,e,t,n){let s=Bu(Gt(i,e,t)),r=Bu(Gt(i,e,n)),a=Bu(Gt(t,n,i)),o=Bu(Gt(t,n,e));return!!(s!==r&&a!==o||s===0&&Ou(i,t,e)||r===0&&Ou(i,n,e)||a===0&&Ou(t,i,n)||o===0&&Ou(t,e,n))}function Ou(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Bu(i){return i>0?1:i<0?-1:0}function wM(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&X_(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Ql(i,e){return Gt(i.prev,i,i.next)<0?Gt(i,e,i.next)>=0&&Gt(i,i.prev,e)>=0:Gt(i,e,i.prev)<0||Gt(i,i.next,e)<0}function TM(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function q_(i,e){let t=jp(i.i,i.x,i.y),n=jp(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function dx(i,e,t,n){let s=jp(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function jl(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function jp(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function AM(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var em=class{static triangulate(e,t,n=2){return hM(e,t,n)}},ri=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];fx(e),px(n,e);let a=e.length;t.forEach(fx);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,px(n,t[l]);let o=em.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function fx(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function px(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var ec=class i extends tt{constructor(e=new $s([new Q(.5,.5),new Q(-.5,.5),new Q(-.5,-.5),new Q(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new Pe(s,3)),this.setAttribute("uv",new Pe(r,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,p=t.bevelThickness!==void 0?t.bevelThickness:.2,f=t.bevelSize!==void 0?t.bevelSize:p-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,y=t.UVGenerator!==void 0?t.UVGenerator:EM,S,M=!1,w,v,x,b;if(m){S=m.getSpacedPoints(h),M=!0,d=!1;let te=m.isCatmullRomCurve3?m.closed:!1;w=m.computeFrenetFrames(h,te),v=new P,x=new P,b=new P}d||(g=0,p=0,f=0,_=0);let R=o.extractPoints(c),E=R.shape,I=R.holes;!ri.isClockWise(E)&&(E=E.reverse());for(let te=0,me=I.length;te<me;te++){let de=I[te];ri.isClockWise(de)&&(I[te]=de.reverse())}function D(te){let de=10000000000000001e-36,Ne=te[0];for(let be=1;be<=te.length;be++){let nt=be%te.length,He=te[nt],lt=He.x-Ne.x,dt=He.y-Ne.y,bt=lt*lt+dt*dt,k=Math.max(Math.abs(He.x),Math.abs(He.y),Math.abs(Ne.x),Math.abs(Ne.y)),tn=de*k*k;if(bt<=tn){te.splice(nt,1),be--;continue}Ne=He}}D(E),I.forEach(D);let B=I.length,L=E;for(let te=0;te<B;te++){let me=I[te];E=E.concat(me)}function z(te,me,de){return me||ze("ExtrudeGeometry: vec does not exist"),te.clone().addScaledVector(me,de)}let F=E.length;function V(te,me,de){let Ne,be,nt,He=te.x-me.x,lt=te.y-me.y,dt=de.x-te.x,bt=de.y-te.y,k=He*He+lt*lt,tn=He*bt-lt*dt;if(Math.abs(tn)>Number.EPSILON){let ct=Math.sqrt(k),Dt=Math.sqrt(dt*dt+bt*bt),fe=me.x-lt/ct,Wt=me.y+He/ct,Ye=de.x-bt/Dt,je=de.y+dt/Dt,C=((Ye-fe)*bt-(je-Wt)*dt)/(He*bt-lt*dt);Ne=fe+He*C-te.x,be=Wt+lt*C-te.y;let T=Ne*Ne+be*be;if(T<=2)return new Q(Ne,be);nt=Math.sqrt(T/2)}else{let ct=!1;He>Number.EPSILON?dt>Number.EPSILON&&(ct=!0):He<-Number.EPSILON?dt<-Number.EPSILON&&(ct=!0):Math.sign(lt)===Math.sign(bt)&&(ct=!0),ct?(Ne=-lt,be=He,nt=Math.sqrt(k)):(Ne=He,be=lt,nt=Math.sqrt(k/2))}return new Q(Ne/nt,be/nt)}let G=[];for(let te=0,me=L.length,de=me-1,Ne=te+1;te<me;te++,de++,Ne++)de===me&&(de=0),Ne===me&&(Ne=0),G[te]=V(L[te],L[de],L[Ne]);let q=[],j,he=G.concat();for(let te=0,me=B;te<me;te++){let de=I[te];j=[];for(let Ne=0,be=de.length,nt=be-1,He=Ne+1;Ne<be;Ne++,nt++,He++)nt===be&&(nt=0),He===be&&(He=0),j[Ne]=V(de[Ne],de[nt],de[He]);q.push(j),he=he.concat(j)}let Le;if(g===0)Le=ri.triangulateShape(L,I);else{let te=[],me=[];for(let de=0;de<g;de++){let Ne=de/g,be=p*Math.cos(Ne*Math.PI/2),nt=f*Math.sin(Ne*Math.PI/2)+_;for(let He=0,lt=L.length;He<lt;He++){let dt=z(L[He],G[He],nt);Ge(dt.x,dt.y,-be),Ne===0&&te.push(dt)}for(let He=0,lt=B;He<lt;He++){let dt=I[He];j=q[He];let bt=[];for(let k=0,tn=dt.length;k<tn;k++){let ct=z(dt[k],j[k],nt);Ge(ct.x,ct.y,-be),Ne===0&&bt.push(ct)}Ne===0&&me.push(bt)}}Le=ri.triangulateShape(te,me)}let $=Le.length,ce=f+_;for(let te=0;te<F;te++){let me=d?z(E[te],he[te],ce):E[te];M?(x.copy(w.normals[0]).multiplyScalar(me.x),v.copy(w.binormals[0]).multiplyScalar(me.y),b.copy(S[0]).add(x).add(v),Ge(b.x,b.y,b.z)):Ge(me.x,me.y,0)}for(let te=1;te<=h;te++)for(let me=0;me<F;me++){let de=d?z(E[me],he[me],ce):E[me];M?(x.copy(w.normals[te]).multiplyScalar(de.x),v.copy(w.binormals[te]).multiplyScalar(de.y),b.copy(S[te]).add(x).add(v),Ge(b.x,b.y,b.z)):Ge(de.x,de.y,u/h*te)}for(let te=g-1;te>=0;te--){let me=te/g,de=p*Math.cos(me*Math.PI/2),Ne=f*Math.sin(me*Math.PI/2)+_;for(let be=0,nt=L.length;be<nt;be++){let He=z(L[be],G[be],Ne);Ge(He.x,He.y,u+de)}for(let be=0,nt=I.length;be<nt;be++){let He=I[be];j=q[be];for(let lt=0,dt=He.length;lt<dt;lt++){let bt=z(He[lt],j[lt],Ne);M?Ge(bt.x,bt.y+S[h-1].y,S[h-1].x+de):Ge(bt.x,bt.y,u+de)}}}Se(),De();function Se(){let te=s.length/3;if(d){let me=0,de=F*me;for(let Ne=0;Ne<$;Ne++){let be=Le[Ne];It(be[2]+de,be[1]+de,be[0]+de)}me=h+g*2,de=F*me;for(let Ne=0;Ne<$;Ne++){let be=Le[Ne];It(be[0]+de,be[1]+de,be[2]+de)}}else{for(let me=0;me<$;me++){let de=Le[me];It(de[2],de[1],de[0])}for(let me=0;me<$;me++){let de=Le[me];It(de[0]+F*h,de[1]+F*h,de[2]+F*h)}}n.addGroup(te,s.length/3-te,0)}function De(){let te=s.length/3,me=0;oe(L,me),me+=L.length;for(let de=0,Ne=I.length;de<Ne;de++){let be=I[de];oe(be,me),me+=be.length}n.addGroup(te,s.length/3-te,1)}function oe(te,me){let de=te.length;for(;--de>=0;){let Ne=de,be=de-1;be<0&&(be=te.length-1);for(let nt=0,He=h+g*2;nt<He;nt++){let lt=F*nt,dt=F*(nt+1),bt=me+Ne+lt,k=me+be+lt,tn=me+be+dt,ct=me+Ne+dt;$e(bt,k,tn,ct)}}}function Ge(te,me,de){l.push(te),l.push(me),l.push(de)}function It(te,me,de){ot(te),ot(me),ot(de);let Ne=s.length/3,be=y.generateTopUV(n,s,Ne-3,Ne-2,Ne-1);xt(be[0]),xt(be[1]),xt(be[2])}function $e(te,me,de,Ne){ot(te),ot(me),ot(Ne),ot(me),ot(de),ot(Ne);let be=s.length/3,nt=y.generateSideWallUV(n,s,be-6,be-3,be-2,be-1);xt(nt[0]),xt(nt[1]),xt(nt[3]),xt(nt[1]),xt(nt[2]),xt(nt[3])}function ot(te){s.push(l[te*3+0]),s.push(l[te*3+1]),s.push(l[te*3+2])}function xt(te){r.push(te.x),r.push(te.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return RM(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new pd[s.type]().fromJSON(s)),new i(n,e.options)}},EM={generateTopUV:function(i,e,t,n,s){let r=e[t*3],a=e[t*3+1],o=e[n*3],l=e[n*3+1],c=e[s*3],h=e[s*3+1];return[new Q(r,a),new Q(o,l),new Q(c,h)]},generateSideWallUV:function(i,e,t,n,s,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],u=e[n*3+2],d=e[s*3],p=e[s*3+1],f=e[s*3+2],_=e[r*3],g=e[r*3+1],m=e[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new Q(a,1-l),new Q(c,1-u),new Q(d,1-f),new Q(_,1-m)]:[new Q(o,1-l),new Q(h,1-u),new Q(p,1-f),new Q(g,1-m)]}};function RM(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var tc=class i extends xs{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},nc=class i extends tt{constructor(e=[new Q(0,-.5),new Q(.5,0),new Q(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=Ze(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/t,u=new P,d=new Q,p=new P,f=new P,_=new P,g=0,m=0;for(let y=0;y<=e.length-1;y++)switch(y){case 0:g=e[y+1].x-e[y].x,m=e[y+1].y-e[y].y,p.x=m*1,p.y=-g,p.z=m*0,_.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case e.length-1:_.normalize(),l.push(_.x,_.y,_.z);break;default:g=e[y+1].x-e[y].x,m=e[y+1].y-e[y].y,p.x=m*1,p.y=-g,p.z=m*0,f.copy(p),p.x+=_.x,p.y+=_.y,p.z+=_.z,p.normalize(),l.push(p.x,p.y,p.z),_.copy(f)}for(let y=0;y<=t;y++){let S=n+y*h*s,M=Math.sin(S),w=Math.cos(S);for(let v=0;v<=e.length-1;v++){u.x=e[v].x*M,u.y=e[v].y,u.z=e[v].x*w,a.push(u.x,u.y,u.z),d.x=y/t,d.y=v/(e.length-1),o.push(d.x,d.y);let x=l[3*v+0]*M,b=l[3*v+1],R=l[3*v+0]*w;c.push(x,b,R)}}for(let y=0;y<t;y++)for(let S=0;S<e.length-1;S++){let M=S+y*e.length,w=M,v=M+e.length,x=M+e.length+1,b=M+1;r.push(w,v,b),r.push(x,b,v)}this.setIndex(r),this.setAttribute("position",new Pe(a,3)),this.setAttribute("uv",new Pe(o,2)),this.setAttribute("normal",new Pe(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}},Ja=class i extends xs{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},Zi=class i extends tt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,u=e/o,d=t/l,p=[],f=[],_=[],g=[];for(let m=0;m<h;m++){let y=m*d-a;for(let S=0;S<c;S++){let M=S*u-r;f.push(M,-y,0),_.push(0,0,1),g.push(S/o),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let y=0;y<o;y++){let S=y+c*m,M=y+c*(m+1),w=y+1+c*(m+1),v=y+1+c*m;p.push(S,M,v),p.push(M,w,v)}this.setIndex(p),this.setAttribute("position",new Pe(f,3)),this.setAttribute("normal",new Pe(_,3)),this.setAttribute("uv",new Pe(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},ic=class i extends tt{constructor(e=.5,t=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],l=[],c=[],h=[],u=e,d=(t-e)/s,p=new P,f=new Q;for(let _=0;_<=s;_++){for(let g=0;g<=n;g++){let m=r+g/n*a;p.x=u*Math.cos(m),p.y=u*Math.sin(m),l.push(p.x,p.y,p.z),c.push(0,0,1),f.x=(p.x/t+1)/2,f.y=(p.y/t+1)/2,h.push(f.x,f.y)}u+=d}for(let _=0;_<s;_++){let g=_*(n+1);for(let m=0;m<n;m++){let y=m+g,S=y,M=y+n+1,w=y+n+2,v=y+1;o.push(S,M,v),o.push(M,w,v)}}this.setIndex(o),this.setAttribute("position",new Pe(l,3)),this.setAttribute("normal",new Pe(c,3)),this.setAttribute("uv",new Pe(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},sc=class i extends tt{constructor(e=new $s([new Q(0,.5),new Q(-.5,-.5),new Q(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],s=[],r=[],a=[],o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new Pe(s,3)),this.setAttribute("normal",new Pe(r,3)),this.setAttribute("uv",new Pe(a,2));function c(h){let u=s.length/3,d=h.extractPoints(t),p=d.shape,f=d.holes;ri.isClockWise(p)===!1&&(p=p.reverse());for(let g=0,m=f.length;g<m;g++){let y=f[g];ri.isClockWise(y)===!0&&(f[g]=y.reverse())}let _=ri.triangulateShape(p,f);for(let g=0,m=f.length;g<m;g++){let y=f[g];p=p.concat(y)}for(let g=0,m=p.length;g<m;g++){let y=p[g];s.push(y.x,y.y,0),r.push(0,0,1),a.push(y.x,y.y)}for(let g=0,m=_.length;g<m;g++){let y=_[g],S=y[0]+u,M=y[1]+u,w=y[2]+u;n.push(S,M,w),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return CM(t,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let a=t[e.shapes[s]];n.push(a)}return new i(n,e.curveSegments)}};function CM(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}var Ka=class i extends tt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new P,d=new P,p=[],f=[],_=[],g=[];for(let m=0;m<=n;m++){let y=[],S=m/n,M=a+S*o,w=e*Math.cos(M),v=Math.sqrt(e*e-w*w),x=0;m===0&&a===0?x=.5/t:m===n&&l===Math.PI&&(x=-.5/t);for(let b=0;b<=t;b++){let R=b/t,E=s+R*r;u.x=-v*Math.cos(E),u.y=w,u.z=v*Math.sin(E),f.push(u.x,u.y,u.z),d.copy(u).normalize(),_.push(d.x,d.y,d.z),g.push(R+x,1-S),y.push(c++)}h.push(y)}for(let m=0;m<n;m++)for(let y=0;y<t;y++){let S=h[m][y+1],M=h[m][y],w=h[m+1][y],v=h[m+1][y+1];(m!==0||a>0)&&p.push(S,M,v),(m!==n-1||l<Math.PI)&&p.push(M,w,v)}this.setIndex(p),this.setAttribute("position",new Pe(f,3)),this.setAttribute("normal",new Pe(_,3)),this.setAttribute("uv",new Pe(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},rc=class i extends xs{constructor(e=1,t=0){let n=[1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],s=[2,1,0,0,3,2,1,3,0,2,3,1];super(n,s,e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},ac=class i extends tt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],u=[],d=new P,p=new P,f=new P;for(let _=0;_<=n;_++){let g=a+_/n*o;for(let m=0;m<=s;m++){let y=m/s*r;p.x=(e+t*Math.cos(g))*Math.cos(y),p.y=(e+t*Math.cos(g))*Math.sin(y),p.z=t*Math.sin(g),c.push(p.x,p.y,p.z),d.x=e*Math.cos(y),d.y=e*Math.sin(y),f.subVectors(p,d).normalize(),h.push(f.x,f.y,f.z),u.push(m/s),u.push(_/n)}}for(let _=1;_<=n;_++)for(let g=1;g<=s;g++){let m=(s+1)*_+g-1,y=(s+1)*(_-1)+g-1,S=(s+1)*(_-1)+g,M=(s+1)*_+g;l.push(m,y,M),l.push(y,S,M)}this.setIndex(l),this.setAttribute("position",new Pe(c,3)),this.setAttribute("normal",new Pe(h,3)),this.setAttribute("uv",new Pe(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}},oc=class i extends tt{constructor(e=1,t=.4,n=64,s=8,r=2,a=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:t,tubularSegments:n,radialSegments:s,p:r,q:a},n=Math.floor(n),s=Math.floor(s);let o=[],l=[],c=[],h=[],u=new P,d=new P,p=new P,f=new P,_=new P,g=new P,m=new P;for(let S=0;S<=n;++S){let M=S/n*r*Math.PI*2;y(M,r,a,e,p),y(M+.01,r,a,e,f),g.subVectors(f,p),m.addVectors(f,p),_.crossVectors(g,m),m.crossVectors(_,g),_.normalize(),m.normalize();for(let w=0;w<=s;++w){let v=w/s*Math.PI*2,x=-t*Math.cos(v),b=t*Math.sin(v);u.x=p.x+(x*m.x+b*_.x),u.y=p.y+(x*m.y+b*_.y),u.z=p.z+(x*m.z+b*_.z),l.push(u.x,u.y,u.z),d.subVectors(u,p).normalize(),c.push(d.x,d.y,d.z),h.push(S/n),h.push(w/s)}}for(let S=1;S<=n;S++)for(let M=1;M<=s;M++){let w=(s+1)*(S-1)+(M-1),v=(s+1)*S+(M-1),x=(s+1)*S+M,b=(s+1)*(S-1)+M;o.push(w,v,b),o.push(v,x,b)}this.setIndex(o),this.setAttribute("position",new Pe(l,3)),this.setAttribute("normal",new Pe(c,3)),this.setAttribute("uv",new Pe(h,2));function y(S,M,w,v,x){let b=Math.cos(S),R=Math.sin(S),E=w/M*S,I=Math.cos(E);x.x=v*(2+I)*.5*b,x.y=v*(2+I)*R*.5,x.z=v*Math.sin(E)*.5}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}},lc=class i extends tt{constructor(e=new $a(new P(-1,-1,0),new P(-1,1,0),new P(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new P,l=new P,c=new Q,h=new P,u=[],d=[],p=[],f=[];_(),this.setIndex(f),this.setAttribute("position",new Pe(u,3)),this.setAttribute("normal",new Pe(d,3)),this.setAttribute("uv",new Pe(p,2));function _(){for(let S=0;S<t;S++)g(S);g(r===!1?t:0),y(),m()}function g(S){h=e.getPointAt(S/t,h);let M=a.normals[S],w=a.binormals[S];for(let v=0;v<=s;v++){let x=v/s*Math.PI*2,b=Math.sin(x),R=-Math.cos(x);l.x=R*M.x+b*w.x,l.y=R*M.y+b*w.y,l.z=R*M.z+b*w.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,u.push(o.x,o.y,o.z)}}function m(){for(let S=1;S<=t;S++)for(let M=1;M<=s;M++){let w=(s+1)*(S-1)+(M-1),v=(s+1)*S+(M-1),x=(s+1)*S+M,b=(s+1)*(S-1)+M;f.push(w,v,b),f.push(v,x,b)}}function y(){for(let S=0;S<=t;S++)for(let M=0;M<=s;M++)c.x=S/t,c.y=M/s,p.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new pd[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},cc=class extends tt{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],n=new Set,s=new P,r=new P;if(e.index!==null){let a=e.attributes.position,o=e.index,l=e.groups;l.length===0&&(l=[{start:0,count:o.count,materialIndex:0}]);for(let c=0,h=l.length;c<h;++c){let u=l[c],d=u.start,p=u.count;for(let f=d,_=Math.min(o.count,d+p);f<_;f+=3)for(let g=0;g<3;g++){let m=o.getX(f+g),y=o.getX(f+(g+1)%3);s.fromBufferAttribute(a,m),r.fromBufferAttribute(a,y),mx(s,r,n)===!0&&(t.push(s.x,s.y,s.z),t.push(r.x,r.y,r.z))}}}else{let a=e.attributes.position;for(let o=0,l=a.count/3;o<l;o++)for(let c=0;c<3;c++){let h=3*o+c,u=3*o+(c+1)%3;s.fromBufferAttribute(a,h),r.fromBufferAttribute(a,u),mx(s,r,n)===!0&&(t.push(s.x,s.y,s.z),t.push(r.x,r.y,r.z))}}this.setAttribute("position",new Pe(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function mx(i,e,t){let n=`${i.x},${i.y},${i.z}-${e.x},${e.y},${e.z}`,s=`${e.x},${e.y},${e.z}-${i.x},${i.y},${i.z}`;return t.has(n)===!0||t.has(s)===!0?!1:(t.add(n),t.add(s),!0)}var gx=Object.freeze({__proto__:null,BoxGeometry:Xs,CapsuleGeometry:Gl,CircleGeometry:Hl,ConeGeometry:Ha,CylinderGeometry:Ga,DodecahedronGeometry:Wl,EdgesGeometry:Xl,ExtrudeGeometry:ec,IcosahedronGeometry:tc,LatheGeometry:nc,OctahedronGeometry:Ja,PlaneGeometry:Zi,PolyhedronGeometry:xs,RingGeometry:ic,ShapeGeometry:sc,SphereGeometry:Ka,TetrahedronGeometry:rc,TorusGeometry:ac,TorusKnotGeometry:oc,TubeGeometry:lc,WireframeGeometry:cc}),hc=class extends an{constructor(e){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new xe(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}};function Yr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(xx(s))s.isRenderTargetTexture?(Te("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(xx(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Cn(i){let e={};for(let t=0;t<i.length;t++){let n=Yr(i[t]);for(let s in n)e[s]=n[s]}return e}function xx(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function PM(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Zm(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ut.workingColorSpace}var yo={clone:Yr,merge:Cn},IM=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,LM=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Kt=class extends an{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=IM,this.fragmentShader=LM,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Yr(e.uniforms),this.uniformsGroups=PM(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new xe().setHex(s.value);break;case"v2":this.uniforms[n].value=new Q().fromArray(s.value);break;case"v3":this.uniforms[n].value=new P().fromArray(s.value);break;case"v4":this.uniforms[n].value=new mt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new et().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Ke().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Qa=class extends Kt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},ja=class extends an{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new xe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new xe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ji,this.normalScale=new Q(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ai,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},uc=class extends ja{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Q(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new xe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new xe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new xe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return Ze(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return xn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){xn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},dc=class extends an{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new xe(16777215),this.specular=new xe(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new xe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ji,this.normalScale=new Q(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ai,this.combine=ho,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},fc=class extends an{constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new xe(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new xe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ji,this.normalScale=new Q(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},pc=class extends an{constructor(e){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ji,this.normalScale=new Q(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(e)}copy(e){return super.copy(e),this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.flatShading=e.flatShading,this}},mc=class extends an{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new xe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new xe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ji,this.normalScale=new Q(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ai,this.combine=ho,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},eo=class extends an{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Fm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},to=class extends an{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},gc=class extends an{constructor(e){super(),this.isMeshMatcapMaterial=!0,this.defines={MATCAP:""},this.type="MeshMatcapMaterial",this.color=new xe(16777215),this.matcap=null,this.map=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ji,this.normalScale=new Q(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={MATCAP:""},this.color.copy(e.color),this.matcap=e.matcap,this.map=e.map,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.flatShading=e.flatShading,this.fog=e.fog,this}},xc=class extends pn{constructor(e){super(),this.isLineDashedMaterial=!0,this.type="LineDashedMaterial",this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(e)}copy(e){return super.copy(e),this.scale=e.scale,this.dashSize=e.dashSize,this.gapSize=e.gapSize,this}};function Ti(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Ta(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function $_(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function tm(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,a=0;a!==n;++r){let o=t[r]*e;for(let l=0;l!==e;++l)s[a++]=i[o+l]}return s}function Y_(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push(...a)),r=i[s++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=i[s++];while(r!==void 0)}function NM(i,e,t,n,s=30){let r=i.clone();r.name=e;let a=[];for(let l=0;l<r.tracks.length;++l){let c=r.tracks[l],h=c.getValueSize(),u=[],d=[];for(let p=0;p<c.times.length;++p){let f=c.times[p]*s;if(!(f<t||f>=n)){u.push(c.times[p]);for(let _=0;_<h;++_)d.push(c.values[p*h+_])}}u.length!==0&&(c.times=Ti(u,c.times.constructor),c.values=Ti(d,c.values.constructor),a.push(c))}r.tracks=a;let o=1/0;for(let l=0;l<r.tracks.length;++l)o>r.tracks[l].times[0]&&(o=r.tracks[l].times[0]);for(let l=0;l<r.tracks.length;++l)r.tracks[l].shift(-1*o);return r.resetDuration(),r}function DM(i,e=0,t=i,n=30){n<=0&&(n=30);let s=t.tracks.length,r=e/n;for(let a=0;a<s;++a){let o=t.tracks[a],l=o.ValueTypeName;if(l==="bool"||l==="string")continue;let c=i.tracks.find(function(m){return m.name===o.name&&m.ValueTypeName===l});if(c===void 0)continue;let h=0,u=o.getValueSize();o.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline&&(h=u/3);let d=0,p=c.getValueSize();c.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline&&(d=p/3);let f=o.times.length-1,_;if(r<=o.times[0]){let m=h,y=u-h;_=o.values.slice(m,y)}else if(r>=o.times[f]){let m=f*u+h,y=m+u-h;_=o.values.slice(m,y)}else{let m=o.createInterpolant();m.evaluate(r),_=m.resultBuffer.slice()}l==="quaternion"&&new fn().fromArray(_).normalize().conjugate().toArray(_);let g=c.times.length;for(let m=0;m<g;++m)if(l==="quaternion")for(let y=0;y<p;y+=4){let S=m*p+y;fn.multiplyQuaternionsFlat(c.values,S,_,0,c.values,S)}else{let y=m*p+d,S=p-d*2;for(let M=0;M<S;++M)c.values[y+M]-=_[M]}}return i.blendMode=bf,i}var md=class{static convertArray(e,t){return Ti(e,t)}static isTypedArray(e){return D_(e)}static hasTangents(e){return Ta(e)}static getKeyframeOrder(e){return $_(e)}static sortedArray(e,t,n){return tm(e,t,n)}static flattenJSON(e,t,n,s){Y_(e,t,n,s)}static subclip(e,t,n,s,r=30){return NM(e,t,n,s,r)}static makeClipAdditive(e,t=0,n=e,s=30){return DM(e,t,n,s)}},_s=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];e:{t:{let a;n:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break t}a=t.length;break n}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break t}a=n,n=0;break n}break e}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},_c=class extends _s{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Fs,endingEnd:Fs}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Os:r=e,o=2*t-n;break;case Ca:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Os:a=e,l=2*n-t;break;case Ca:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,p=this._weightNext,f=(n-t)/(s-t),_=f*f,g=_*f,m=-d*g+2*d*_-d*f,y=(1+d)*g+(-1.5-2*d)*_+(-.5+d)*f+1,S=(-1-p)*g+(1.5+p)*_+.5*f,M=p*g-p*_;for(let w=0;w!==o;++w)r[w]=m*a[h+w]+y*a[c+w]+S*a[l+w]+M*a[u+w];return r}},no=class extends _s{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(s-t),u=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*u+a[l+d]*h;return r}},vc=class extends _s{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},yc=class extends _s{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let f=(n-t)/(s-t),_=1-f;for(let g=0;g!==o;++g)r[g]=a[c+g]*_+a[l+g]*f;return r}let d=o*2,p=e-1;for(let f=0;f!==o;++f){let _=a[c+f],g=a[l+f],m=p*d+f*2,y=u[m],S=u[m+1],M=e*d+f*2,w=h[M],v=h[M+1],x=FM(n,t,y,w,s);r[f]=Z_(x,_,S,v,g)}return r}};function Z_(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function UM(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function FM(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=Z_(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let l=UM(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Fn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ti(t,this.TimeBufferType),this.values=Ti(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ti(e.times,Array),values:Ti(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Ta(e.settings)&&(n.settings={inTangents:Ti(e.settings.inTangents,Array),outTangents:Ti(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new vc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new no(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new _c(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new yc(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Ra:t=this.InterpolantFactoryMethodDiscrete;break;case Cl:t=this.InterpolantFactoryMethodLinear;break;case xl:t=this.InterpolantFactoryMethodSmooth;break;case Ju:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Te("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ra;case this.InterpolantFactoryMethodLinear:return Cl;case this.InterpolantFactoryMethodSmooth:return xl;case this.InterpolantFactoryMethodBezier:return Ju}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Ta(this.settings)&&(_x(this.settings.inTangents,e),_x(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Ta(this.settings)&&(vx(this.settings.inTangents,e),vx(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(ze("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(ze("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){ze("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){ze("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&D_(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){ze("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===xl,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let u=o*n,d=u-n,p=u+n;for(let f=0;f!==n;++f){let _=t[u+f];if(_!==t[d+f]||_!==t[p+f]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let u=o*n,d=a*n;for(let p=0;p!==n;++p)t[d+p]=t[u+p]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Ta(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function _x(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function vx(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Fn.prototype.ValueTypeName="";Fn.prototype.TimeBufferType=Float32Array;Fn.prototype.ValueBufferType=Float32Array;Fn.prototype.DefaultInterpolation=Cl;var Ji=class extends Fn{constructor(e,t,n){super(e,t,n)}};Ji.prototype.ValueTypeName="bool";Ji.prototype.ValueBufferType=Array;Ji.prototype.DefaultInterpolation=Ra;Ji.prototype.InterpolantFactoryMethodLinear=void 0;Ji.prototype.InterpolantFactoryMethodSmooth=void 0;var io=class extends Fn{constructor(e,t,n,s){super(e,t,n,s)}};io.prototype.ValueTypeName="color";var Fr=class extends Fn{constructor(e,t,n,s){super(e,t,n,s)}};Fr.prototype.ValueTypeName="number";var Mc=class extends _s{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)fn.slerpFlat(r,0,a,c-o,a,c,l);return r}},Or=class extends Fn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Mc(this.times,this.values,this.getValueSize(),e)}};Or.prototype.ValueTypeName="quaternion";Or.prototype.InterpolantFactoryMethodSmooth=void 0;var Ki=class extends Fn{constructor(e,t,n){super(e,t,n)}};Ki.prototype.ValueTypeName="string";Ki.prototype.ValueBufferType=Array;Ki.prototype.DefaultInterpolation=Ra;Ki.prototype.InterpolantFactoryMethodLinear=void 0;Ki.prototype.InterpolantFactoryMethodSmooth=void 0;var so=class extends Fn{constructor(e,t,n,s){super(e,t,n,s)}};so.prototype.ValueTypeName="vector";var Ys=class{constructor(e="",t=-1,n=[],s=Mh){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=di(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(BM(n[a]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,a=n.length;r!==a;++r)t.push(Fn.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,a=[];for(let o=0;o<r;o++){let l=[],c=[];l.push((o+r-1)%r,o,(o+1)%r),c.push(0,1,0);let h=$_(l);l=tm(l,1,h),c=tm(c,1,h),!s&&l[0]===0&&(l.push(r),c.push(c[0])),a.push(new Fr(".morphTargetInfluences["+t[o].name+"]",l,c).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,l=e.length;o<l;o++){let c=e[o],h=c.name.match(r);if(h&&h.length>1){let u=h[1],d=s[u];d||(s[u]=d=[]),d.push(c)}}let a=[];for(let o in s)a.push(this.CreateFromMorphTargetSequence(o,s[o],t,n));return a}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function OM(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Fr;case"vector":case"vector2":case"vector3":case"vector4":return so;case"color":return io;case"quaternion":return Or;case"bool":case"boolean":return Ji;case"string":return Ki}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function BM(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=OM(i.type);if(i.times===void 0){let n=[],s=[];Y_(i.keys,n,s,"value"),i.times=n,i.values=s}let t;return e.parse!==void 0?t=e.parse(i):t=new e(i.name,i.times,i.values,i.interpolation),Ta(i.settings)&&(t.settings={inTangents:Ti(i.settings.inTangents,Float32Array),outTangents:Ti(i.settings.outTangents,Float32Array)}),t}var Ai={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(yx(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!yx(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function yx(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var ro=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let p=c[u],f=c[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return f}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Jm=new ro,yn=class{constructor(e){this.manager=e!==void 0?e:Jm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};yn.DEFAULT_MATERIAL_NAME="__DEFAULT";var ds={},nm=class extends Error{constructor(e,t){super(e),this.response=t}},ci=class extends yn{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Ai.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(ds[e]!==void 0){ds[e].push({onLoad:t,onProgress:n,onError:s});return}ds[e]=[],ds[e].push({onLoad:t,onProgress:n,onError:s});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&Te("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=ds[e],u=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),p=d?parseInt(d):0,f=p!==0,_=0,g=new ReadableStream({start(m){y();function y(){u.read().then(({done:S,value:M})=>{if(S)m.close();else{_+=M.byteLength;let w=new ProgressEvent("progress",{lengthComputable:f,loaded:_,total:p});for(let v=0,x=h.length;v<x;v++){let b=h[v];b.onProgress&&b.onProgress(w)}m.enqueue(M),y()}},S=>{m.error(S)})}}});return new Response(g)}else throw new nm(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return c.json();default:if(o==="")return c.text();{let u=/charset="?([^;"\s]*)"?/i.exec(o),d=u&&u[1]?u[1].toLowerCase():void 0,p=new TextDecoder(d);return c.arrayBuffer().then(f=>p.decode(f))}}}).then(c=>{Ai.add(`file:${e}`,c);let h=ds[e];delete ds[e];for(let u=0,d=h.length;u<d;u++){let p=h[u];p.onLoad&&p.onLoad(c)}}).catch(c=>{let h=ds[e];if(h===void 0)throw this.manager.itemError(e),c;delete ds[e];for(let u=0,d=h.length;u<d;u++){let p=h[u];p.onError&&p.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},gd=class extends yn{constructor(e){super(e)}load(e,t,n,s){let r=this,a=new ci(this.manager);a.setPriority(this.priority),a.setCache(this.cache),a.setPath(this.path),a.setRequestHeader(this.requestHeader),a.setWithCredentials(this.withCredentials),a.load(e,function(o){try{t(r.parse(JSON.parse(o)))}catch(l){s?s(l):ze(l),r.manager.itemError(e)}},n,s)}parse(e){let t=[];for(let n=0;n<e.length;n++){let s=Ys.parse(e[n]);t.push(s)}return t}},xd=class extends yn{constructor(e){super(e)}load(e,t,n,s){let r=this,a=[],o=new Nr,l=new ci(this.manager);l.setPriority(this.priority),l.setCache(this.cache),l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(r.withCredentials);let c=0;function h(u){l.load(e[u],function(d){let p=r.parse(d,!0);a[u]={width:p.width,height:p.height,format:p.format,mipmaps:p.mipmaps},c+=1,c===6&&(p.mipmapCount===1&&(o.minFilter=Ot),o.image=a,o.format=p.format,o.needsUpdate=!0,t&&t(o))},n,s)}if(Array.isArray(e))for(let u=0,d=e.length;u<d;++u)h(u);else l.load(e,function(u){let d=r.parse(u,!0);if(d.isCubemap){let p=d.mipmaps.length/d.mipmapCount;for(let f=0;f<p;f++){a[f]={mipmaps:[]};for(let _=0;_<d.mipmapCount;_++)a[f].mipmaps.push(d.mipmaps[f*d.mipmapCount+_]),a[f].format=d.format,a[f].width=d.width,a[f].height=d.height}o.image=a}else o.image.width=d.width,o.image.height=d.height,o.mipmaps=d.mipmaps;d.mipmapCount===1&&(o.minFilter=Ot),o.format=d.format,o.needsUpdate=!0,t&&t(o)},n,s);return o}},va=new WeakMap,Zs=class extends yn{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Ai.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let u=va.get(a);u===void 0&&(u=[],va.set(a,u)),u.push({onLoad:t,onError:s})}return a}let o=Ia("img");function l(){h(),t&&t(this);let u=va.get(this)||[];for(let d=0;d<u.length;d++){let p=u[d];p.onLoad&&p.onLoad(this)}va.delete(this),r.manager.itemEnd(e)}function c(u){h(),s&&s(u),Ai.remove(`image:${e}`);let d=va.get(this)||[];for(let p=0;p<d.length;p++){let f=d[p];f.onError&&f.onError(u)}va.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Ai.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}},_d=class extends yn{constructor(e){super(e)}load(e,t,n,s){let r=new Ws;r.colorSpace=Nn;let a=new Zs(this.manager);a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path);let o=0;function l(c){a.load(e[c],function(h){r.images[c]=h,o++,o===6&&(r.needsUpdate=!0,t&&t(r))},void 0,s)}for(let c=0;c<e.length;++c)l(c);return r}},vd=class extends yn{constructor(e){super(e)}load(e,t,n,s){let r=this,a=new _n,o=new ci(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setResponseType("arraybuffer"),o.setRequestHeader(this.requestHeader),o.setPath(this.path),o.setWithCredentials(r.withCredentials),o.load(e,function(l){let c;try{c=r.parse(l)}catch(h){s!==void 0?s(h):ze(h);return}r._applyTexData(a,c),t&&t(a,c)},n,s),a}createDataTexture(e){let t=new _n;return this._applyTexData(t,this.parse(e)),t}_applyTexData(e,t){t.image!==void 0?e.image=t.image:t.data!==void 0&&(e.image.width=t.width,e.image.height=t.height,e.image.data=t.data),e.wrapS=t.wrapS!==void 0?t.wrapS:Dn,e.wrapT=t.wrapT!==void 0?t.wrapT:Dn,e.magFilter=t.magFilter!==void 0?t.magFilter:Ot,e.minFilter=t.minFilter!==void 0?t.minFilter:Ot,e.anisotropy=t.anisotropy!==void 0?t.anisotropy:1,t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.mipmaps!==void 0&&(e.mipmaps=t.mipmaps,e.minFilter=ui),t.mipmapCount===1&&(e.minFilter=Ot),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),e.needsUpdate=!0}},yd=class extends yn{constructor(e){super(e)}load(e,t,n,s){let r=new Yt,a=new Zs(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},Ci=class extends Rt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new xe(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Sc=class extends Ci{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Rt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new xe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Hp=new Ke,Mx=new P,Sx=new P,Br=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Q(512,512),this.mapType=On,this.map=null,this.mapPass=null,this.matrix=new Ke,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new $i,this._frameExtents=new Q(1,1),this._viewportCount=1,this._viewports=[new mt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Mx.setFromMatrixPosition(e.matrixWorld),t.position.copy(Mx),Sx.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Sx),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){Hp.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Hp,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===ks||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Hp)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},zu=new P,ku=new fn,qi=new P,zr=class extends Rt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ke,this.projectionMatrix=new Ke,this.projectionMatrixInverse=new Ke,this.coordinateSystem=Gn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(zu,ku,qi),qi.x===1&&qi.y===1&&qi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(zu,ku,qi.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(zu,ku,qi),qi.x===1&&qi.y===1&&qi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(zu,ku,qi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Ds=new P,bx=new Q,wx=new Q,$t=class extends zr{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ar*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(wr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ar*2*Math.atan(Math.tan(wr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ds.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ds.x,Ds.y).multiplyScalar(-e/Ds.z),Ds.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ds.x,Ds.y).multiplyScalar(-e/Ds.z)}getViewSize(e,t){return this.getViewBounds(e,bx,wx),t.subVectors(wx,bx)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(wr*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},im=class extends Br{constructor(){super(new $t(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=Ar*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},bc=class extends Ci{constructor(e,t,n=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Rt.DEFAULT_UP),this.updateMatrix(),this.target=new Rt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new im}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},sm=class extends Br{constructor(){super(new $t(90,1,.5,500)),this.isPointLightShadow=!0}},wc=class extends Ci{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new sm}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Pi=class extends zr{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},rm=class extends Br{constructor(){super(new Pi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Tc=class extends Ci{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Rt.DEFAULT_UP),this.updateMatrix(),this.target=new Rt,this.shadow=new rm}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},Ac=class extends Ci{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}},Ec=class extends Ci{constructor(e,t,n=10,s=10){super(e,t),this.isRectAreaLight=!0,this.type="RectAreaLight",this.width=n,this.height=s}get power(){return this.intensity*this.width*this.height*Math.PI}set power(e){this.intensity=e/(this.width*this.height*Math.PI)}copy(e,t){return super.copy(e,t),this.width=e.width,this.height=e.height,this}toJSON(e){let t=super.toJSON(e);return t.object.width=this.width,t.object.height=this.height,t}},ao=class{constructor(){this.isSphericalHarmonics3=!0,this.coefficients=[];for(let e=0;e<9;e++)this.coefficients.push(new P)}set(e){for(let t=0;t<9;t++)this.coefficients[t].copy(e[t]);return this}zero(){for(let e=0;e<9;e++)this.coefficients[e].set(0,0,0);return this}getAt(e,t){let n=e.x,s=e.y,r=e.z,a=this.coefficients;return t.copy(a[0]).multiplyScalar(.282095),t.addScaledVector(a[1],.488603*s),t.addScaledVector(a[2],.488603*r),t.addScaledVector(a[3],.488603*n),t.addScaledVector(a[4],1.092548*(n*s)),t.addScaledVector(a[5],1.092548*(s*r)),t.addScaledVector(a[6],.315392*(3*r*r-1)),t.addScaledVector(a[7],1.092548*(n*r)),t.addScaledVector(a[8],.546274*(n*n-s*s)),t}getIrradianceAt(e,t){let n=e.x,s=e.y,r=e.z,a=this.coefficients;return t.copy(a[0]).multiplyScalar(.886227),t.addScaledVector(a[1],2*.511664*s),t.addScaledVector(a[2],2*.511664*r),t.addScaledVector(a[3],2*.511664*n),t.addScaledVector(a[4],2*.429043*n*s),t.addScaledVector(a[5],2*.429043*s*r),t.addScaledVector(a[6],.743125*r*r-.247708),t.addScaledVector(a[7],2*.429043*n*r),t.addScaledVector(a[8],.429043*(n*n-s*s)),t}add(e){for(let t=0;t<9;t++)this.coefficients[t].add(e.coefficients[t]);return this}addScaledSH(e,t){for(let n=0;n<9;n++)this.coefficients[n].addScaledVector(e.coefficients[n],t);return this}scale(e){for(let t=0;t<9;t++)this.coefficients[t].multiplyScalar(e);return this}lerp(e,t){for(let n=0;n<9;n++)this.coefficients[n].lerp(e.coefficients[n],t);return this}equals(e){for(let t=0;t<9;t++)if(!this.coefficients[t].equals(e.coefficients[t]))return!1;return!0}copy(e){return this.set(e.coefficients)}clone(){return new this.constructor().copy(this)}fromArray(e,t=0){let n=this.coefficients;for(let s=0;s<9;s++)n[s].fromArray(e,t+s*3);return this}toArray(e=[],t=0){let n=this.coefficients;for(let s=0;s<9;s++)n[s].toArray(e,t+s*3);return e}static getBasisAt(e,t){let n=e.x,s=e.y,r=e.z;t[0]=.282095,t[1]=.488603*s,t[2]=.488603*r,t[3]=.488603*n,t[4]=1.092548*n*s,t[5]=1.092548*s*r,t[6]=.315392*(3*r*r-1),t[7]=1.092548*n*r,t[8]=.546274*(n*n-s*s)}},Rc=class extends Ci{constructor(e=new ao,t=1){super(void 0,t),xn('LightProbe: "LightProbe" has been removed. Use "LightProbeGrid" or "Scene.environment" instead.'),this.isLightProbe=!0,this.type="LightProbe",this.sh=e}copy(e,t){return super.copy(e,t),this.sh.copy(e.sh),this}toJSON(e){let t=super.toJSON(e);return t.object.sh=this.sh.toArray(),t}},Tx={},Cc=class i extends yn{constructor(e){super(e),this.textures={}}load(e,t,n,s){let r=this,a=new ci(r.manager);a.setPriority(r.priority),a.setCache(r.cache),a.setPath(r.path),a.setRequestHeader(r.requestHeader),a.setWithCredentials(r.withCredentials),a.load(e,function(o){try{t(r.parse(JSON.parse(o)))}catch(l){s?s(l):ze(l),r.manager.itemError(e)}},n,s)}parse(e){let t=this.createMaterialFromType(e.type);return t.fromJSON(e,this.textures),t}setTextures(e){return this.textures=e,this}createMaterialFromType(e){return i.createMaterialFromType(e)}static createMaterialFromType(e){let n={ShadowMaterial:hc,SpriteMaterial:Fa,RawShaderMaterial:Qa,ShaderMaterial:Kt,PointsMaterial:za,MeshPhysicalMaterial:uc,MeshStandardMaterial:ja,MeshPhongMaterial:dc,MeshToonMaterial:fc,MeshNormalMaterial:pc,MeshLambertMaterial:mc,MeshDepthMaterial:eo,MeshDistanceMaterial:to,MeshBasicMaterial:oi,MeshMatcapMaterial:gc,LineDashedMaterial:xc,LineBasicMaterial:pn,Material:an,...Tx}[e],s;return n===void 0?(xn(`MaterialLoader: Unknown material type "${e}". Use .registerMaterial() before starting the deserialization process.`),s=new an):s=new n,s}static registerMaterial(e,t){Tx[e]=t}},oo=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},kr=class extends tt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},Pc=class extends Lr{constructor(e,t,n=1){super(e,t),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}clone(e){let t=super.clone(e);return t.meshPerAttribute=this.meshPerAttribute,t}toJSON(e){let t=super.toJSON(e);return t.isInstancedInterleavedBuffer=!0,t.meshPerAttribute=this.meshPerAttribute,t}},Ic=class extends yn{constructor(e){super(e)}load(e,t,n,s){let r=this,a=new ci(r.manager);a.setPriority(r.priority),a.setCache(r.cache),a.setPath(r.path),a.setRequestHeader(r.requestHeader),a.setWithCredentials(r.withCredentials),a.load(e,function(o){try{t(r.parse(JSON.parse(o)))}catch(l){s?s(l):ze(l),r.manager.itemError(e)}},n,s)}parse(e){let t={},n={};function s(p,f){if(t[f]!==void 0)return t[f];let g=p.interleavedBuffers[f],m=r(p,g.buffer),y=wa(g.type,m),S;return g.isInstancedInterleavedBuffer?S=new Pc(y,g.stride,g.meshPerAttribute):S=new Lr(y,g.stride),S.uuid=g.uuid,g.usage!==void 0&&S.setUsage(g.usage),t[f]=S,S}function r(p,f){if(n[f]!==void 0)return n[f];let g=p.arrayBuffers[f],m=new Uint32Array(g).buffer;return n[f]=m,m}let a=e.isInstancedBufferGeometry?new kr:new tt;e.isInstancedBufferGeometry&&typeof e.instanceCount=="number"&&(a.instanceCount=e.instanceCount);let o=e.data.index;if(o!==void 0){let p=wa(o.type,o.array);a.setIndex(new Nt(p,1))}let l=e.data.attributes;for(let p in l){let f=l[p],_;if(f.isInterleavedBufferAttribute){let g=s(e.data,f.data);_=new Hs(g,f.itemSize,f.offset,f.normalized)}else{let g=wa(f.type,f.array);f.isInstancedBufferAttribute?_=new li(g,f.itemSize,f.normalized,f.meshPerAttribute):_=new Nt(g,f.itemSize,f.normalized)}f.name!==void 0&&(_.name=f.name),f.usage!==void 0&&_.setUsage(f.usage),f.gpuType!==void 0&&(_.gpuType=f.gpuType),a.setAttribute(p,_)}let c=e.data.morphAttributes;if(c)for(let p in c){let f=c[p],_=[];for(let g=0,m=f.length;g<m;g++){let y=f[g],S;if(y.isInterleavedBufferAttribute){let M=s(e.data,y.data);S=new Hs(M,y.itemSize,y.offset,y.normalized)}else{let M=wa(y.type,y.array);S=new Nt(M,y.itemSize,y.normalized)}y.name!==void 0&&(S.name=y.name),y.usage!==void 0&&S.setUsage(y.usage),y.gpuType!==void 0&&(S.gpuType=y.gpuType),_.push(S)}a.morphAttributes[p]=_}e.data.morphTargetsRelative&&(a.morphTargetsRelative=!0);let u=e.data.groups||e.data.drawcalls||e.data.offsets;if(u!==void 0)for(let p=0,f=u.length;p!==f;++p){let _=u[p],g=_.count===null?1/0:_.count;a.addGroup(_.start,g,_.materialIndex)}let d=e.data.boundingSphere;return d!==void 0&&(a.boundingSphere=new rn().fromJSON(d)),e.name&&(a.name=e.name),e.userData&&(a.userData=e.userData),a}},Wp={},Md=class extends yn{constructor(e){super(e)}load(e,t,n,s){let r=this,a=this.path===""?oo.extractUrlBase(e):this.path;this.resourcePath=this.resourcePath||a;let o=new ci(this.manager);o.setPriority(this.priority),o.setCache(this.cache),o.setPath(this.path),o.setRequestHeader(this.requestHeader),o.setWithCredentials(this.withCredentials),o.load(e,function(l){let c=null;try{c=JSON.parse(l)}catch(u){s!==void 0&&s(u),ze("ObjectLoader: Can't parse "+e+".",u.message);return}let h=c.metadata;if(h===void 0||h.type===void 0||h.type.toLowerCase()==="geometry"){s!==void 0&&s(new Error("THREE.ObjectLoader: Can't load "+e)),ze("ObjectLoader: Can't load "+e);return}r.parse(c,t)},n,s)}async loadAsync(e,t){let n=this,s=this.path===""?oo.extractUrlBase(e):this.path;this.resourcePath=this.resourcePath||s;let r=new ci(this.manager);r.setPriority(this.priority),r.setCache(this.cache),r.setPath(this.path),r.setRequestHeader(this.requestHeader),r.setWithCredentials(this.withCredentials);let a=await r.loadAsync(e,t),o;try{o=JSON.parse(a)}catch(c){throw new Error("THREE.ObjectLoader: Can't parse "+e+". "+c.message)}let l=o.metadata;if(l===void 0||l.type===void 0||l.type.toLowerCase()==="geometry")throw new Error("THREE.ObjectLoader: Can't load "+e);return await n.parseAsync(o)}parse(e,t){let n=this.parseAnimations(e.animations),s=this.parseShapes(e.shapes),r=this.parseGeometries(e.geometries,s),a=this.parseImages(e.images,function(){t!==void 0&&t(c)}),o=this.parseTextures(e.textures,a),l=this.parseMaterials(e.materials,o),c=this.parseObject(e.object,r,l,o,n),h=this.parseSkeletons(e.skeletons,c);if(this.bindSkeletons(c,h),this.bindLightTargets(c),t!==void 0){let u=!1;for(let d in a)if(a[d].data instanceof HTMLImageElement){u=!0;break}u===!1&&t(c)}return c}async parseAsync(e){let t=this.parseAnimations(e.animations),n=this.parseShapes(e.shapes),s=this.parseGeometries(e.geometries,n),r=await this.parseImagesAsync(e.images),a=this.parseTextures(e.textures,r),o=this.parseMaterials(e.materials,a),l=this.parseObject(e.object,s,o,a,t),c=this.parseSkeletons(e.skeletons,l);return this.bindSkeletons(l,c),this.bindLightTargets(l),l}static registerGeometry(e,t){Wp[e]=t}parseShapes(e){let t={};if(e!==void 0)for(let n=0,s=e.length;n<s;n++){let r=new $s().fromJSON(e[n]);t[r.uuid]=r}return t}parseSkeletons(e,t){let n={},s={};if(t.traverse(function(r){r.isBone&&(s[r.uuid]=r)}),e!==void 0)for(let r=0,a=e.length;r<a;r++){let o=new Fl().fromJSON(e[r],s);n[o.uuid]=o}return n}parseGeometries(e,t){let n={};if(e!==void 0){let s=new Ic;for(let r=0,a=e.length;r<a;r++){let o,l=e[r];switch(l.type){case"BufferGeometry":case"InstancedBufferGeometry":o=s.parse(l);break;default:l.type in gx?o=gx[l.type].fromJSON(l,t):l.type in Wp?o=Wp[l.type].fromJSON(l,t):Te(`ObjectLoader: Unknown geometry type "${l.type}". Use .registerGeometry() before starting the deserialization process.`)}o.uuid=l.uuid,l.name!==void 0&&(o.name=l.name),l.userData!==void 0&&(o.userData=l.userData),n[l.uuid]=o}}return n}parseMaterials(e,t){let n={},s={};if(e!==void 0){let r=new Cc;r.setTextures(t);for(let a=0,o=e.length;a<o;a++){let l=e[a];n[l.uuid]===void 0&&(n[l.uuid]=r.parse(l)),s[l.uuid]=n[l.uuid]}}return s}parseAnimations(e){let t={};if(e!==void 0)for(let n=0;n<e.length;n++){let s=e[n],r=Ys.parse(s);t[r.uuid]=r}return t}parseImages(e,t){let n=this,s={},r;function a(l){return l=n.manager.resolveURL(l),n.manager.itemStart(l),r.load(l,function(){n.manager.itemEnd(l)},void 0,function(){n.manager.itemError(l),n.manager.itemEnd(l)})}function o(l){if(typeof l=="string"){let c=l,h=/^(\/\/)|([a-z]+:(\/\/)?)/i.test(c)?c:n.resourcePath+c;return a(h)}else return l.data?{data:wa(l.type,l.data),width:l.width,height:l.height}:null}if(e!==void 0&&e.length>0){let l=new ro(t);r=new Zs(l),r.setPriority(this.priority),r.setCache(this.cache),r.setCrossOrigin(this.crossOrigin);for(let c=0,h=e.length;c<h;c++){let u=e[c],d=u.url;if(Array.isArray(d)){let p=[];for(let f=0,_=d.length;f<_;f++){let g=d[f],m=o(g);m!==null&&(m instanceof HTMLImageElement?p.push(m):p.push(new _n(m.data,m.width,m.height)))}s[u.uuid]=new Zn(p)}else{let p=o(u.url);s[u.uuid]=new Zn(p)}}}return s}async parseImagesAsync(e){let t=this,n={},s;async function r(a){if(typeof a=="string"){let o=a,l=/^(\/\/)|([a-z]+:(\/\/)?)/i.test(o)?o:t.resourcePath+o;return await s.loadAsync(l)}else return a.data?{data:wa(a.type,a.data),width:a.width,height:a.height}:null}if(e!==void 0&&e.length>0){s=new Zs(this.manager),s.setPriority(this.priority),s.setCache(this.cache),s.setCrossOrigin(this.crossOrigin);for(let a=0,o=e.length;a<o;a++){let l=e[a],c=l.url;if(Array.isArray(c)){let h=[];for(let u=0,d=c.length;u<d;u++){let p=c[u],f=await r(p);f!==null&&(f instanceof HTMLImageElement?h.push(f):h.push(new _n(f.data,f.width,f.height)))}n[l.uuid]=new Zn(h)}else{let h=await r(l.url);n[l.uuid]=new Zn(h)}}}return n}parseTextures(e,t){function n(r,a){return typeof r=="number"?r:(Te("ObjectLoader.parseTexture: Constant should be in numeric form.",r),a[r])}let s={};if(e!==void 0)for(let r=0,a=e.length;r<a;r++){let o=e[r];o.image===void 0&&Te('ObjectLoader: No "image" specified for',o.uuid),t[o.image]===void 0&&Te("ObjectLoader: Undefined image",o.image);let l=t[o.image],c=l.data,h;Array.isArray(c)?(h=new Ws,c.length===6&&(h.needsUpdate=!0)):(c&&c.data?h=new _n:h=new Yt,c&&(h.needsUpdate=!0)),h.source=l,h.uuid=o.uuid,o.name!==void 0&&(h.name=o.name),o.mapping!==void 0&&(h.mapping=n(o.mapping,zM)),o.channel!==void 0&&(h.channel=o.channel),o.offset!==void 0&&h.offset.fromArray(o.offset),o.repeat!==void 0&&h.repeat.fromArray(o.repeat),o.center!==void 0&&h.center.fromArray(o.center),o.rotation!==void 0&&(h.rotation=o.rotation),o.wrap!==void 0&&(h.wrapS=n(o.wrap[0],Ax),h.wrapT=n(o.wrap[1],Ax)),o.format!==void 0&&(h.format=o.format),o.internalFormat!==void 0&&(h.internalFormat=o.internalFormat),o.type!==void 0&&(h.type=o.type),o.colorSpace!==void 0&&(h.colorSpace=o.colorSpace),o.minFilter!==void 0&&(h.minFilter=n(o.minFilter,Ex)),o.magFilter!==void 0&&(h.magFilter=n(o.magFilter,Ex)),o.anisotropy!==void 0&&(h.anisotropy=o.anisotropy),o.flipY!==void 0&&(h.flipY=o.flipY),o.generateMipmaps!==void 0&&(h.generateMipmaps=o.generateMipmaps),o.mipmapsAutoUpdate!==void 0&&(h.mipmapsAutoUpdate=o.mipmapsAutoUpdate),o.premultiplyAlpha!==void 0&&(h.premultiplyAlpha=o.premultiplyAlpha),o.unpackAlignment!==void 0&&(h.unpackAlignment=o.unpackAlignment),o.compareFunction!==void 0&&(h.compareFunction=o.compareFunction),o.normalized!==void 0&&(h.normalized=o.normalized),o.userData!==void 0&&(h.userData=o.userData),s[o.uuid]=h}return s}parseObject(e,t,n,s,r){let a;function o(d){return t[d]===void 0&&Te("ObjectLoader: Undefined geometry",d),t[d]}function l(d){if(d!==void 0){if(Array.isArray(d)){let p=[];for(let f=0,_=d.length;f<_;f++){let g=d[f];n[g]===void 0&&Te("ObjectLoader: Undefined material",g),p.push(n[g])}return p}return n[d]===void 0&&Te("ObjectLoader: Undefined material",d),n[d]}}function c(d){return s[d]===void 0&&Te("ObjectLoader: Undefined texture",d),s[d]}let h,u;switch(e.type){case"Scene":a=new Ir,e.background!==void 0&&(Number.isInteger(e.background)?a.background=new xe(e.background):a.background=c(e.background)),e.environment!==void 0&&(a.environment=c(e.environment)),e.fog!==void 0&&(e.fog.type==="Fog"?a.fog=new Ll(e.fog.color,e.fog.near,e.fog.far):e.fog.type==="FogExp2"&&(a.fog=new Il(e.fog.color,e.fog.density)),e.fog.name!==""&&(a.fog.name=e.fog.name)),e.backgroundBlurriness!==void 0&&(a.backgroundBlurriness=e.backgroundBlurriness),e.backgroundIntensity!==void 0&&(a.backgroundIntensity=e.backgroundIntensity),e.backgroundRotation!==void 0&&a.backgroundRotation.fromArray(e.backgroundRotation),e.environmentIntensity!==void 0&&(a.environmentIntensity=e.environmentIntensity),e.environmentRotation!==void 0&&a.environmentRotation.fromArray(e.environmentRotation);break;case"PerspectiveCamera":a=new $t(e.fov,e.aspect,e.near,e.far),e.focus!==void 0&&(a.focus=e.focus),e.zoom!==void 0&&(a.zoom=e.zoom),e.filmGauge!==void 0&&(a.filmGauge=e.filmGauge),e.filmOffset!==void 0&&(a.filmOffset=e.filmOffset),e.view!==void 0&&(a.view=Object.assign({},e.view)),a.updateProjectionMatrix();break;case"OrthographicCamera":a=new Pi(e.left,e.right,e.top,e.bottom,e.near,e.far),e.zoom!==void 0&&(a.zoom=e.zoom),e.view!==void 0&&(a.view=Object.assign({},e.view)),a.updateProjectionMatrix();break;case"AmbientLight":a=new Ac(e.color,e.intensity);break;case"DirectionalLight":a=new Tc(e.color,e.intensity),a.target=e.target||"";break;case"PointLight":a=new wc(e.color,e.intensity,e.distance,e.decay);break;case"RectAreaLight":a=new Ec(e.color,e.intensity,e.width,e.height);break;case"SpotLight":a=new bc(e.color,e.intensity,e.distance,e.angle,e.penumbra,e.decay),a.target=e.target||"",e.map!==void 0&&(a.map=c(e.map));break;case"HemisphereLight":a=new Sc(e.color,e.groundColor,e.intensity);break;case"LightProbe":let d=new ao().fromArray(e.sh);a=new Rc(d,e.intensity);break;case"SkinnedMesh":h=o(e.geometry),u=l(e.material),a=new Ul(h,u),e.bindMode!==void 0&&(a.bindMode=e.bindMode),e.bindMatrix!==void 0&&a.bindMatrix.fromArray(e.bindMatrix),e.skeleton!==void 0&&(a.skeleton=e.skeleton);break;case"Mesh":h=o(e.geometry),u=l(e.material),a=new Bt(h,u);break;case"InstancedMesh":h=o(e.geometry),u=l(e.material);let p=e.count,f=e.instanceMatrix,_=e.instanceColor;a=new Ol(h,u,p),a.instanceMatrix=new li(new Float32Array(f.array),16),_!==void 0&&(a.instanceColor=new li(new Float32Array(_.array),_.itemSize)),e.morphTexture!==void 0&&(a.morphTexture=c(e.morphTexture.uuid));break;case"BatchedMesh":h=o(e.geometry),u=l(e.material),a=new Bl(e.maxInstanceCount,e.maxVertexCount,e.maxIndexCount,u),a.geometry=h,a.perObjectFrustumCulled=e.perObjectFrustumCulled,a.sortObjects=e.sortObjects,a._drawRanges=e.drawRanges,a._reservedRanges=e.reservedRanges,a._geometryInfo=e.geometryInfo.map(g=>{let m=null,y=null;return g.boundingBox!==void 0&&(m=new ln().fromJSON(g.boundingBox)),g.boundingSphere!==void 0&&(y=new rn().fromJSON(g.boundingSphere)),{...g,boundingBox:m,boundingSphere:y}}),a._instanceInfo=e.instanceInfo,a._availableInstanceIds=e.availableInstanceIds.slice().sort((g,m)=>g-m),a._availableGeometryIds=e.availableGeometryIds.slice().sort((g,m)=>g-m),a._nextIndexStart=e.nextIndexStart,a._nextVertexStart=e.nextVertexStart,a._geometryCount=e.geometryCount,a._maxInstanceCount=e.maxInstanceCount,a._maxVertexCount=e.maxVertexCount,a._maxIndexCount=e.maxIndexCount,a._geometryInitialized=e.geometryInitialized,a._matricesTexture=c(e.matricesTexture.uuid),a._indirectTexture=c(e.indirectTexture.uuid),e.colorsTexture!==void 0&&(a._colorsTexture=c(e.colorsTexture.uuid)),e.boundingSphere!==void 0&&(a.boundingSphere=new rn().fromJSON(e.boundingSphere)),e.boundingBox!==void 0&&(a.boundingBox=new ln().fromJSON(e.boundingBox));break;case"LOD":a=new Dl;break;case"Line":a=new Ri(o(e.geometry),l(e.material));break;case"LineLoop":a=new zl(o(e.geometry),l(e.material));break;case"LineSegments":a=new Jn(o(e.geometry),l(e.material));break;case"PointCloud":case"Points":a=new kl(o(e.geometry),l(e.material));break;case"Sprite":a=new Nl(l(e.material)),e.center!==void 0&&a.center.fromArray(e.center);break;case"Group":a=new ps;break;case"Bone":a=new Oa;break;default:a=new Rt}if(a.uuid=e.uuid,e.name!==void 0&&(a.name=e.name),e.pivot!==void 0&&(a.pivot=new P().fromArray(e.pivot)),e.matrix!==void 0?(a.matrix.fromArray(e.matrix),e.matrixAutoUpdate!==void 0&&(a.matrixAutoUpdate=e.matrixAutoUpdate),a.matrixAutoUpdate&&(a.matrix.decompose(a.position,a.quaternion,a.scale),a.pivot!==null&&a.position.copy(a.pivot).applyMatrix4(a.matrix).sub(a.pivot))):(e.position!==void 0&&a.position.fromArray(e.position),e.rotation!==void 0&&a.rotation.fromArray(e.rotation),e.quaternion!==void 0&&a.quaternion.fromArray(e.quaternion),e.scale!==void 0&&a.scale.fromArray(e.scale)),e.matrixWorldAutoUpdate!==void 0&&(a.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate),e.up!==void 0&&a.up.fromArray(e.up),e.morphTargetDictionary!==void 0&&(a.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),e.morphTargetInfluences!==void 0&&(a.morphTargetInfluences=e.morphTargetInfluences.slice()),e.castShadow!==void 0&&(a.castShadow=e.castShadow),e.receiveShadow!==void 0&&(a.receiveShadow=e.receiveShadow),e.shadow&&(e.shadow.intensity!==void 0&&(a.shadow.intensity=e.shadow.intensity),e.shadow.bias!==void 0&&(a.shadow.bias=e.shadow.bias),e.shadow.normalBias!==void 0&&(a.shadow.normalBias=e.shadow.normalBias),e.shadow.radius!==void 0&&(a.shadow.radius=e.shadow.radius),e.shadow.autoUpdate!==void 0&&(a.shadow.autoUpdate=e.shadow.autoUpdate),e.shadow.blurSamples!==void 0&&(a.shadow.blurSamples=e.shadow.blurSamples),e.shadow.focus!==void 0&&(a.shadow.focus=e.shadow.focus),e.shadow.aspect!==void 0&&(a.shadow.aspect=e.shadow.aspect),e.shadow.mapSize!==void 0&&a.shadow.mapSize.fromArray(e.shadow.mapSize),e.shadow.mapType!==void 0&&(a.shadow.mapType=e.shadow.mapType),e.shadow.camera!==void 0&&(a.shadow.camera=this.parseObject(e.shadow.camera))),e.visible!==void 0&&(a.visible=e.visible),e.frustumCulled!==void 0&&(a.frustumCulled=e.frustumCulled),e.renderOrder!==void 0&&(a.renderOrder=e.renderOrder),e.static!==void 0&&(a.static=e.static),e.count!==void 0&&(a.count=e.count),e.userData!==void 0&&(a.userData=e.userData),e.layers!==void 0&&(a.layers.mask=e.layers),e.children!==void 0){let d=e.children;for(let p=0;p<d.length;p++)a.add(this.parseObject(d[p],t,n,s,r))}if(e.animations!==void 0){let d=e.animations;for(let p=0;p<d.length;p++){let f=d[p];a.animations.push(r[f])}}if(e.type==="LOD"){e.autoUpdate!==void 0&&(a.autoUpdate=e.autoUpdate),e.transition!==void 0&&(a.transition=e.transition);let d=e.levels;for(let p=0;p<d.length;p++){let f=d[p],_=a.getObjectByProperty("uuid",f.object);_!==void 0&&a.addLevel(_,f.distance,f.hysteresis)}}return a}bindSkeletons(e,t){Object.keys(t).length!==0&&e.traverse(function(n){if(n.isSkinnedMesh===!0&&n.skeleton!==void 0){let s=t[n.skeleton];s===void 0?Te("ObjectLoader: No skeleton found with UUID:",n.skeleton):n.bind(s,n.bindMatrix)}})}bindLightTargets(e){e.traverse(function(t){if(t.isDirectionalLight||t.isSpotLight){let n=t.target,s=e.getObjectByProperty("uuid",n);s!==void 0?t.target=s:t.target=new Rt}})}},zM={UVMapping:Bc,CubeReflectionMapping:hi,CubeRefractionMapping:Qi,EquirectangularReflectionMapping:Wr,EquirectangularRefractionMapping:Xr},Ax={RepeatWrapping:Bs,ClampToEdgeWrapping:Dn,MirroredRepeatWrapping:Ea},Ex={NearestFilter:Et,NearestMipmapNearestFilter:uo,NearestMipmapLinearFilter:zc,LinearFilter:Ot,LinearMipmapNearestFilter:gf,LinearMipmapLinearFilter:ui},Xp=new WeakMap,Sd=class extends yn{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Te("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Te("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Ai.get(`image-bitmap:${e}`);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(c=>{Xp.has(a)===!0?(s&&s(Xp.get(a)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(c),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);return}let o={};o.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(c){return Ai.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){s&&s(c),Xp.set(l,c),Ai.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});Ai.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},Vu,lo=class{static getContext(){return Vu===void 0&&(Vu=new(window.AudioContext||window.webkitAudioContext)),Vu}static setContext(e){Vu=e}},bd=class extends yn{constructor(e){super(e)}load(e,t,n,s){let r=this,a=new ci(this.manager);a.setPriority(this.priority),a.setCache(this.cache),a.setResponseType("arraybuffer"),a.setPath(this.path),a.setRequestHeader(this.requestHeader),a.setWithCredentials(this.withCredentials),a.load(e,function(l){try{let c=l.slice(0),h=lo.getContext(),u=e+"#decode";r.manager.itemStart(u),h.decodeAudioData(c,function(d){t(d),r.manager.itemEnd(u)}).catch(function(d){o(d),r.manager.itemEnd(u)})}catch(c){o(c)}},n,s);function o(l){s?s(l):ze(l),r.manager.itemError(e)}}},Rx=new Ke,Cx=new Ke,_r=new Ke,wd=class{constructor(){this.type="StereoCamera",this.aspect=1,this.eyeSep=.064,this.cameraL=new $t,this.cameraL.layers.enable(1),this.cameraL.matrixAutoUpdate=!1,this.cameraR=new $t,this.cameraR.layers.enable(2),this.cameraR.matrixAutoUpdate=!1,this._cache={focus:null,fov:null,aspect:null,near:null,far:null,zoom:null,eyeSep:null}}update(e){let t=this._cache;if(t.focus!==e.focus||t.fov!==e.fov||t.aspect!==e.aspect*this.aspect||t.near!==e.near||t.far!==e.far||t.zoom!==e.zoom||t.eyeSep!==this.eyeSep){t.focus=e.focus,t.fov=e.fov,t.aspect=e.aspect*this.aspect,t.near=e.near,t.far=e.far,t.zoom=e.zoom,t.eyeSep=this.eyeSep,_r.copy(e.projectionMatrix);let s=t.eyeSep/2,r=s*t.near/t.focus,a=t.near*Math.tan(wr*t.fov*.5)/t.zoom,o,l;Cx.elements[12]=-s,Rx.elements[12]=s,o=-a*t.aspect+r,l=a*t.aspect+r,_r.elements[0]=2*t.near/(l-o),_r.elements[8]=(l+o)/(l-o),this.cameraL.projectionMatrix.copy(_r),o=-a*t.aspect-r,l=a*t.aspect-r,_r.elements[0]=2*t.near/(l-o),_r.elements[8]=(l+o)/(l-o),this.cameraR.projectionMatrix.copy(_r)}this.cameraL.matrix.copy(e.matrixWorld).multiply(Cx),this.cameraL.matrixWorldNeedsUpdate=!0,this.cameraR.matrix.copy(e.matrixWorld).multiply(Rx),this.cameraR.matrixWorldNeedsUpdate=!0}},ya=-90,Ma=1,Vr=class extends Rt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new $t(ya,Ma,e,t);s.layers=this.layers,this.add(s);let r=new $t(ya,Ma,e,t);r.layers=this.layers,this.add(r);let a=new $t(ya,Ma,e,t);a.layers=this.layers,this.add(a);let o=new $t(ya,Ma,e,t);o.layers=this.layers,this.add(o);let l=new $t(ya,Ma,e,t);l.layers=this.layers,this.add(l);let c=new $t(ya,Ma,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===Gn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===ks)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),f=e.xr.enabled;e.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=_,e.setRenderTarget(n,5,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,d,p),e.xr.enabled=f,n.texture.needsPMREMUpdate=!0}},Lc=class extends $t{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},Nc=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=kM.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function kM(){this._document.hidden===!1&&this.reset()}var vr=new P,qp=new fn,VM=new P,yr=new P,Mr=new P,Td=class extends Rt{constructor(){super(),this.type="AudioListener",this.context=lo.getContext(),this.gain=this.context.createGain(),this.gain.connect(this.context.destination),this.filter=null,this.timeDelta=0,this._timer=new Nc}getInput(){return this.gain}removeFilter(){return this.filter!==null&&(this.gain.disconnect(this.filter),this.filter.disconnect(this.context.destination),this.gain.connect(this.context.destination),this.filter=null),this}getFilter(){return this.filter}setFilter(e){return this.filter!==null?(this.gain.disconnect(this.filter),this.filter.disconnect(this.context.destination)):this.gain.disconnect(this.context.destination),this.filter=e,this.gain.connect(this.filter),this.filter.connect(this.context.destination),this}getMasterVolume(){return this.gain.gain.value}setMasterVolume(e){return this.gain.gain.setTargetAtTime(e,this.context.currentTime,.01),this}updateMatrixWorld(e){super.updateMatrixWorld(e),this._timer.update();let t=this.context.listener;if(this.timeDelta=this._timer.getDelta(),this.matrixWorld.decompose(vr,qp,VM),yr.set(0,0,-1).applyQuaternion(qp),Mr.set(0,1,0).applyQuaternion(qp),t.positionX){let n=this.context.currentTime+this.timeDelta;t.positionX.linearRampToValueAtTime(vr.x,n),t.positionY.linearRampToValueAtTime(vr.y,n),t.positionZ.linearRampToValueAtTime(vr.z,n),t.forwardX.linearRampToValueAtTime(yr.x,n),t.forwardY.linearRampToValueAtTime(yr.y,n),t.forwardZ.linearRampToValueAtTime(yr.z,n),t.upX.linearRampToValueAtTime(Mr.x,n),t.upY.linearRampToValueAtTime(Mr.y,n),t.upZ.linearRampToValueAtTime(Mr.z,n)}else t.setPosition(vr.x,vr.y,vr.z),t.setOrientation(yr.x,yr.y,yr.z,Mr.x,Mr.y,Mr.z)}},Dc=class extends Rt{constructor(e){super(),this.type="Audio",this.listener=e,this.context=e.context,this.gain=this.context.createGain(),this.gain.connect(e.getInput()),this.autoplay=!1,this.buffer=null,this.detune=0,this.loop=!1,this.loopStart=0,this.loopEnd=0,this.offset=0,this.duration=void 0,this.playbackRate=1,this.isPlaying=!1,this.hasPlaybackControl=!0,this.source=null,this.sourceType="empty",this._startedAt=0,this._progress=0,this._connected=!1,this.filters=[]}getOutput(){return this.gain}setNodeSource(e){return this.hasPlaybackControl=!1,this.sourceType="audioNode",this.source=e,this.connect(),this}setMediaElementSource(e){return this.hasPlaybackControl=!1,this.sourceType="mediaNode",this.source=this.context.createMediaElementSource(e),this.connect(),this}setMediaStreamSource(e){return this.hasPlaybackControl=!1,this.sourceType="mediaStreamNode",this.source=this.context.createMediaStreamSource(e),this.connect(),this}setBuffer(e){return this.buffer=e,this.sourceType="buffer",this.autoplay&&this.play(),this}play(e=0){if(this.isPlaying===!0){Te("Audio: Audio is already playing.");return}if(this.hasPlaybackControl===!1){Te("Audio: this Audio has no playback control.");return}this._startedAt=this.context.currentTime+e;let t=this.context.createBufferSource();return t.buffer=this.buffer,t.loop=this.loop,t.loopStart=this.loopStart,t.loopEnd=this.loopEnd,t.onended=this.onEnded.bind(this),t.start(this._startedAt,this._progress+this.offset,this.duration),this.isPlaying=!0,this.source=t,this.setDetune(this.detune),this.setPlaybackRate(this.playbackRate),this.connect()}pause(){if(this.hasPlaybackControl===!1){Te("Audio: this Audio has no playback control.");return}return this.isPlaying===!0&&(this._progress+=Math.max(this.context.currentTime-this._startedAt,0)*this.playbackRate,this.loop===!0&&(this._progress=this._progress%(this.duration||this.buffer.duration)),this.source.stop(),this.source.onended=null,this.isPlaying=!1),this}stop(e=0){if(this.hasPlaybackControl===!1){Te("Audio: this Audio has no playback control.");return}return this._progress=0,this.source!==null&&(this.source.stop(this.context.currentTime+e),this.source.onended=null),this.isPlaying=!1,this}connect(){if(this.filters.length>0){this.source.connect(this.filters[0]);for(let e=1,t=this.filters.length;e<t;e++)this.filters[e-1].connect(this.filters[e]);this.filters[this.filters.length-1].connect(this.getOutput())}else this.source.connect(this.getOutput());return this._connected=!0,this}disconnect(){if(this._connected!==!1){if(this.filters.length>0){this.source.disconnect(this.filters[0]);for(let e=1,t=this.filters.length;e<t;e++)this.filters[e-1].disconnect(this.filters[e]);this.filters[this.filters.length-1].disconnect(this.getOutput())}else this.source.disconnect(this.getOutput());return this._connected=!1,this}}getFilters(){return this.filters}setFilters(e){return e||(e=[]),this._connected===!0?(this.disconnect(),this.filters=e.slice(),this.connect()):this.filters=e.slice(),this}setDetune(e){return this.detune=e,this.isPlaying===!0&&this.source.detune!==void 0&&this.source.detune.setTargetAtTime(this.detune,this.context.currentTime,.01),this}getDetune(){return this.detune}getFilter(){return this.getFilters()[0]}setFilter(e){return this.setFilters(e?[e]:[])}setPlaybackRate(e){if(this.hasPlaybackControl===!1){Te("Audio: this Audio has no playback control.");return}return this.playbackRate=e,this.isPlaying===!0&&this.source.playbackRate.setTargetAtTime(this.playbackRate,this.context.currentTime,.01),this}getPlaybackRate(){return this.playbackRate}onEnded(){this.isPlaying=!1,this._progress=0}getLoop(){return this.hasPlaybackControl===!1?(Te("Audio: this Audio has no playback control."),!1):this.loop}setLoop(e){if(this.hasPlaybackControl===!1){Te("Audio: this Audio has no playback control.");return}return this.loop=e,this.isPlaying===!0&&(this.source.loop=this.loop),this}setLoopStart(e){return this.loopStart=e,this}setLoopEnd(e){return this.loopEnd=e,this}getVolume(){return this.gain.gain.value}setVolume(e){return this.gain.gain.setTargetAtTime(e,this.context.currentTime,.01),this}copy(e,t){return super.copy(e,t),e.sourceType!=="buffer"?(Te("Audio: Audio source type cannot be copied."),this):(this.autoplay=e.autoplay,this.buffer=e.buffer,this.detune=e.detune,this.loop=e.loop,this.loopStart=e.loopStart,this.loopEnd=e.loopEnd,this.offset=e.offset,this.duration=e.duration,this.playbackRate=e.playbackRate,this.hasPlaybackControl=e.hasPlaybackControl,this.sourceType=e.sourceType,this.filters=e.filters.slice(),this)}clone(e){return new this.constructor(this.listener).copy(this,e)}},Sr=new P,Px=new fn,GM=new P,br=new P,Ad=class extends Dc{constructor(e){super(e),this.panner=this.context.createPanner(),this.panner.panningModel="HRTF",this.panner.connect(this.gain)}connect(){return super.connect(),this.panner.connect(this.gain),this}disconnect(){return super.disconnect(),this.panner.disconnect(this.gain),this}getOutput(){return this.panner}getRefDistance(){return this.panner.refDistance}setRefDistance(e){return this.panner.refDistance=e,this}getRolloffFactor(){return this.panner.rolloffFactor}setRolloffFactor(e){return this.panner.rolloffFactor=e,this}getDistanceModel(){return this.panner.distanceModel}setDistanceModel(e){return this.panner.distanceModel=e,this}getMaxDistance(){return this.panner.maxDistance}setMaxDistance(e){return this.panner.maxDistance=e,this}setDirectionalCone(e,t,n){return this.panner.coneInnerAngle=e,this.panner.coneOuterAngle=t,this.panner.coneOuterGain=n,this}updateMatrixWorld(e){if(super.updateMatrixWorld(e),this.hasPlaybackControl===!0&&this.isPlaying===!1)return;this.matrixWorld.decompose(Sr,Px,GM),br.set(0,0,1).applyQuaternion(Px);let t=this.panner;if(t.positionX){let n=this.context.currentTime+this.listener.timeDelta;t.positionX.linearRampToValueAtTime(Sr.x,n),t.positionY.linearRampToValueAtTime(Sr.y,n),t.positionZ.linearRampToValueAtTime(Sr.z,n),t.orientationX.linearRampToValueAtTime(br.x,n),t.orientationY.linearRampToValueAtTime(br.y,n),t.orientationZ.linearRampToValueAtTime(br.z,n)}else t.setPosition(Sr.x,Sr.y,Sr.z),t.setOrientation(br.x,br.y,br.z)}},Ed=class{constructor(e,t=2048){this.analyser=e.context.createAnalyser(),this.analyser.fftSize=t,this.data=new Uint8Array(this.analyser.frequencyBinCount),e.getOutput().connect(this.analyser)}getFrequencyData(){return this.analyser.getByteFrequencyData(this.data),this.data}getAverageFrequency(){let e=0,t=this.getFrequencyData();for(let n=0;n<t.length;n++)e+=t[n];return e/t.length}},Uc=class{constructor(e,t,n){this.binding=e,this.valueSize=n;let s,r,a;switch(t){case"quaternion":s=this._slerp,r=this._slerpAdditive,a=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":s=this._select,r=this._select,a=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:s=this._lerp,r=this._lerpAdditive,a=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=s,this._mixBufferRegionAdditive=r,this._setIdentity=a,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let n=this.buffer,s=this.valueSize,r=e*s+s,a=this.cumulativeWeight;if(a===0){for(let o=0;o!==s;++o)n[r+o]=n[o];a=t}else{a+=t;let o=t/a;this._mixBufferRegion(n,r,0,o,s)}this.cumulativeWeight=a}accumulateAdditive(e){let t=this.buffer,n=this.valueSize,s=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,s,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,n=this.buffer,s=e*t+t,r=this.cumulativeWeight,a=this.cumulativeWeightAdditive,o=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){let l=t*this._origIndex;this._mixBufferRegion(n,s,l,1-r,t)}a>0&&this._mixBufferRegionAdditive(n,s,this._addIndex*t,1,t);for(let l=t,c=t+t;l!==c;++l)if(n[l]!==n[l+t]){o.setValue(n,s);break}}saveOriginalState(){let e=this.binding,t=this.buffer,n=this.valueSize,s=n*this._origIndex;e.getValue(t,s);for(let r=n,a=s;r!==a;++r)t[r]=t[s+r%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,s,r){if(s>=.5)for(let a=0;a!==r;++a)e[t+a]=e[n+a]}_slerp(e,t,n,s){fn.slerpFlat(e,t,e,t,e,n,s)}_slerpAdditive(e,t,n,s,r){let a=this._workIndex*r;fn.multiplyQuaternionsFlat(e,a,e,t,e,n),fn.slerpFlat(e,t,e,t,e,a,s)}_lerp(e,t,n,s,r){let a=1-s;for(let o=0;o!==r;++o){let l=t+o;e[l]=e[l]*a+e[n+o]*s}}_lerpAdditive(e,t,n,s,r){for(let a=0;a!==r;++a){let o=t+a;e[o]=e[o]+e[n+a]*s}}},Km="\\[\\]\\.:\\/",HM=new RegExp("["+Km+"]","g"),Qm="[^"+Km+"]",WM="[^"+Km.replace("\\.","")+"]",XM=/((?:WC+[\/:])*)/.source.replace("WC",Qm),qM=/(WCOD+)?/.source.replace("WCOD",WM),$M=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Qm),YM=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Qm),ZM=new RegExp("^"+XM+qM+$M+YM+"$"),JM=["material","materials","bones","map"],Gu=["__proto__","constructor","prototype"],am=class{constructor(e,t,n){let s=n||At.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},At=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(HM,"")}static parseTrackName(e){let t=ZM.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);JM.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Te("PropertyBinding: No target node found for track: "+this.path+".");return}if(Gu.includes(n)||Gu.includes(t.objectIndex)||Gu.includes(s)||Gu.includes(r)){ze("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){ze("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){ze("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){ze("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){ze("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){ze("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){ze("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){ze("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;ze("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){ze("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){ze("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){ze("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};At.Composite=am;At.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};At.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};At.prototype.GetterByBindingType=[At.prototype._getValue_direct,At.prototype._getValue_array,At.prototype._getValue_arrayElement,At.prototype._getValue_toArray];At.prototype.SetterByBindingTypeAndVersioning=[[At.prototype._setValue_direct,At.prototype._setValue_direct_setNeedsUpdate,At.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[At.prototype._setValue_array,At.prototype._setValue_array_setNeedsUpdate,At.prototype._setValue_array_setMatrixWorldNeedsUpdate],[At.prototype._setValue_arrayElement,At.prototype._setValue_arrayElement_setNeedsUpdate,At.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[At.prototype._setValue_fromArray,At.prototype._setValue_fromArray_setNeedsUpdate,At.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Rd=class{constructor(){this.isAnimationObjectGroup=!0,this.uuid=di(),this._objects=Array.prototype.slice.call(arguments),this.nCachedObjects_=0;let e={};this._indicesByUUID=e;for(let n=0,s=arguments.length;n!==s;++n)e[arguments[n].uuid]=n;this._paths=[],this._parsedPaths=[],this._bindings=[],this._bindingsIndicesByPath={};let t=this;this.stats={objects:{get total(){return t._objects.length},get inUse(){return this.total-t.nCachedObjects_}},get bindingsPerObject(){return t._bindings.length}}}add(){let e=this._objects,t=this._indicesByUUID,n=this._paths,s=this._parsedPaths,r=this._bindings,a=r.length,o,l=e.length,c=this.nCachedObjects_;for(let h=0,u=arguments.length;h!==u;++h){let d=arguments[h],p=d.uuid,f=t[p];if(f===void 0){f=l++,t[p]=f,e.push(d);for(let _=0,g=a;_!==g;++_)r[_].push(new At(d,n[_],s[_]))}else if(f<c){o=e[f];let _=--c,g=e[_];t[g.uuid]=f,e[f]=g,t[p]=_,e[_]=d;for(let m=0,y=a;m!==y;++m){let S=r[m],M=S[_],w=S[f];S[f]=M,w===void 0&&(w=new At(d,n[m],s[m])),S[_]=w}}else e[f]!==o&&ze("AnimationObjectGroup: Different objects with the same UUID detected. Clean the caches or recreate your infrastructure when reloading scenes.")}this.nCachedObjects_=c}remove(){let e=this._objects,t=this._indicesByUUID,n=this._bindings,s=n.length,r=this.nCachedObjects_;for(let a=0,o=arguments.length;a!==o;++a){let l=arguments[a],c=l.uuid,h=t[c];if(h!==void 0&&h>=r){let u=r++,d=e[u];t[d.uuid]=h,e[h]=d,t[c]=u,e[u]=l;for(let p=0,f=s;p!==f;++p){let _=n[p],g=_[u],m=_[h];_[h]=g,_[u]=m}}}this.nCachedObjects_=r}uncache(){let e=this._objects,t=this._indicesByUUID,n=this._bindings,s=n.length,r=this.nCachedObjects_,a=e.length;for(let o=0,l=arguments.length;o!==l;++o){let c=arguments[o],h=c.uuid,u=t[h];if(u!==void 0)if(delete t[h],u<r){let d=--r,p=e[d],f=--a,_=e[f];u!==d&&(t[p.uuid]=u),e[u]=p,d!==f&&(t[_.uuid]=d),e[d]=_,e.pop();for(let g=0,m=s;g!==m;++g){let y=n[g],S=y[d],M=y[f];y[u]=S,y[d]=M,y.pop()}}else{let d=--a,p=e[d];u!==d&&(t[p.uuid]=u),e[u]=p,e.pop();for(let f=0,_=s;f!==_;++f){let g=n[f];g[u]=g[d],g.pop()}}}this.nCachedObjects_=r}subscribe_(e,t){let n=this._bindingsIndicesByPath,s=n[e],r=this._bindings;if(s!==void 0)return r[s];let a=this._paths,o=this._parsedPaths,l=this._objects,c=l.length,h=this.nCachedObjects_,u=new Array(c);s=r.length,n[e]=s,a.push(e),o.push(t),r.push(u);for(let d=h,p=l.length;d!==p;++d){let f=l[d];u[d]=new At(f,e,t)}return u}unsubscribe_(e){let t=this._bindingsIndicesByPath,n=t[e];if(n!==void 0){let s=this._paths,r=this._parsedPaths,a=this._bindings,o=a.length-1,l=a[o],c=s[o];t[c]=n,a[n]=l,a.pop(),r[n]=r[o],r.pop(),s[n]=s[o],s.pop()}}},Fc=class{constructor(e,t,n=null,s=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=s;let r=t.tracks,a=r.length,o=new Array(a),l={endingStart:Fs,endingEnd:Fs};for(let c=0;c!==a;++c){let h=r[c].createInterpolant(null);o[c]=h,h.settings=l}this._interpolantSettings=l,this._interpolants=o,this._propertyBindings=new Array(a),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._restoreTimeScale=null,this._weightInterpolant=null,this.loop=Dm,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n=!1){if(e.fadeOut(t),this.fadeIn(t),n===!0){let s=this._clip.duration,r=e._clip.duration,a=r/s,o=s/r;e._restoreTimeScale=e.timeScale,this._restoreTimeScale=this.timeScale,e.warp(1,a,t),this.warp(o,1,t)}return this}crossFadeTo(e,t,n=!1){return e.crossFadeFrom(this,t,n)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){let s=this._mixer,r=s.time,a=this.timeScale,o=this._timeScaleInterpolant;o===null&&(o=s._lendControlInterpolant(),this._timeScaleInterpolant=o);let l=o.parameterPositions,c=o.sampleValues;return l[0]=r,l[1]=r+n,c[0]=e/a,c[1]=t/a,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this._restoreTimeScale=null,this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,s){if(!this.enabled){this._updateWeight(e);return}let r=this._startTime;if(r!==null){let l=(e-r)*n;l<0||n===0?t=0:(this._startTime=null,t=n*l)}t*=this._updateTimeScale(e);let a=this._updateTime(t),o=this._updateWeight(e);if(o>0){let l=this._interpolants,c=this._propertyBindings;switch(this.blendMode){case bf:for(let h=0,u=l.length;h!==u;++h)l[h].evaluate(a),c[h].accumulateAdditive(o);break;case Mh:default:for(let h=0,u=l.length;h!==u;++h)l[h].evaluate(a),c[h].accumulate(s,o)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let n=this._weightInterpolant;if(n!==null){let s=n.evaluate(e)[0];t*=s,e>n.parameterPositions[1]&&(this.stopFading(),s===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let s=n.evaluate(e)[0];t*=s,e>n.parameterPositions[1]&&(t===0?this.paused=!0:(this._restoreTimeScale!==null&&(t=this._restoreTimeScale),this.timeScale=t),this.stopWarping())}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,n=this.loop,s=this.time+e,r=this._loopCount,a=n===Um;if(e===0)return r===-1?s:a&&(r&1)===1?t-s:s;if(n===Nm){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(s>=t)s=t;else if(s<0)s=0;else{this.time=s;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(r===-1&&(e>=0?(r=0,this._setEndings(!0,this.repetitions===0,a)):this._setEndings(this.repetitions===0,!0,a)),s>=t||s<0){let o=Math.floor(s/t);s-=t*o,r+=Math.abs(o);let l=this.repetitions-r;if(l<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,s=e>0?t:0,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(l===1){let c=e<0;this._setEndings(c,!c,a)}else this._setEndings(!1,!1,a);this._loopCount=r,this.time=s,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:o})}}else this._loopCount=r,this.time=s;if(a&&(r&1)===1)return t-s}return s}_setEndings(e,t,n){let s=this._interpolantSettings,r=s.endingStart,a=s.endingEnd;if(n?(s.endingStart=Os,s.endingEnd=Os):(e?s.endingStart=this.zeroSlopeAtStart?Os:Fs:s.endingStart=Ca,t?s.endingEnd=this.zeroSlopeAtEnd?Os:Fs:s.endingEnd=Ca),s.endingStart!==r||s.endingEnd!==a){let o=this._interpolants;for(let l=0,c=o.length;l!==c;++l)o[l]._cachedIndex=0}}_scheduleFading(e,t,n){let s=this._mixer,r=s.time,a=this._weightInterpolant;a===null&&(a=s._lendControlInterpolant(),this._weightInterpolant=a);let o=a.parameterPositions,l=a.sampleValues;return o[0]=r,l[0]=t,o[1]=r+e,l[1]=n,this}},KM=new Float32Array(1),Cd=class extends Hn{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}_bindAction(e,t){let n=e._localRoot||this._root,s=e._clip.tracks,r=s.length,a=e._propertyBindings,o=e._interpolants,l=n.uuid,c=this._bindingsByRootAndName,h=c.get(l);h===void 0&&(h=new Map,c.set(l,h));for(let u=0;u!==r;++u){let d=s[u],p=d.name,f=h.get(p);if(f!==void 0)++f.referenceCount,a[u]=f;else{if(f=a[u],f!==void 0){f._cacheIndex===null&&(++f.referenceCount,this._addInactiveBinding(f,l,p));continue}let _=t&&t._propertyBindings[u].binding.parsedPath;f=new Uc(At.create(n,p,_),d.ValueTypeName,d.getValueSize()),++f.referenceCount,this._addInactiveBinding(f,l,p),a[u]=f}o[u].resultBuffer=f.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let n=(e._localRoot||this._root).uuid,s=e._clip.uuid,r=this._actionsByClip.get(s);this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,s,n)}let t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){let r=t[n];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){let r=t[n];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip=new Map,this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName=new Map,this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){let s=this._actions,r=this._actionsByClip,a=r.get(t);if(a===void 0)a={knownActions:[e],actionByRoot:new Map},e._byClipCacheIndex=0,r.set(t,a);else{let o=a.knownActions;e._byClipCacheIndex=o.length,o.push(e)}e._cacheIndex=s.length,s.push(e),a.actionByRoot.set(n,e)}_removeInactiveAction(e){let t=this._actions,n=t[t.length-1],s=e._cacheIndex;n._cacheIndex=s,t[s]=n,t.pop(),e._cacheIndex=null;let r=e._clip.uuid,a=this._actionsByClip,o=a.get(r),l=o.knownActions,c=l[l.length-1],h=e._byClipCacheIndex;c._byClipCacheIndex=h,l[h]=c,l.pop(),e._byClipCacheIndex=null;let u=o.actionByRoot,d=(e._localRoot||this._root).uuid;u.delete(d),l.length===0&&a.delete(r),this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){let r=t[n];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(e){let t=this._actions,n=e._cacheIndex,s=this._nActiveActions++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_takeBackAction(e){let t=this._actions,n=e._cacheIndex,s=--this._nActiveActions,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_addInactiveBinding(e,t,n){let s=this._bindingsByRootAndName,r=this._bindings,a=s.get(t);a===void 0&&(a=new Map,s.set(t,a)),a.set(n,e),e._cacheIndex=r.length,r.push(e)}_removeInactiveBinding(e){let t=this._bindings,n=e.binding,s=n.rootNode.uuid,r=n.path,a=this._bindingsByRootAndName,o=a.get(s),l=t[t.length-1],c=e._cacheIndex;l._cacheIndex=c,t[c]=l,t.pop(),o.delete(r),o.size===0&&a.delete(s)}_lendBinding(e){let t=this._bindings,n=e._cacheIndex,s=this._nActiveBindings++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_takeBackBinding(e){let t=this._bindings,n=e._cacheIndex,s=--this._nActiveBindings,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,n=e[t];return n===void 0&&(n=new no(new Float32Array(2),new Float32Array(2),1,KM),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){let t=this._controlInterpolants,n=e.__cacheIndex,s=--this._nActiveControlInterpolants,r=t[s];e.__cacheIndex=s,t[s]=e,r.__cacheIndex=n,t[n]=r}clipAction(e,t,n){let s=t||this._root,r=s.uuid,a=typeof e=="string"?Ys.findByName(s,e):e,o=a!==null?a.uuid:e,l=this._actionsByClip.get(o),c=null;if(n===void 0&&(a!==null?n=a.blendMode:n=Mh),l!==void 0){let u=l.actionByRoot.get(r);if(u!==void 0&&u.blendMode===n)return u;c=l.knownActions[0],a===null&&(a=c._clip)}if(a===null)return null;let h=new Fc(this,a,t,n);return this._bindAction(h,c),this._addInactiveAction(h,o,r),h}existingAction(e,t){let n=t||this._root,s=n.uuid,r=typeof e=="string"?Ys.findByName(n,e):e,a=r?r.uuid:e,o=this._actionsByClip.get(a);return o!==void 0&&o.actionByRoot.get(s)||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;let t=this._actions,n=this._nActiveActions,s=this.time+=e,r=Math.sign(e),a=this._accuIndex^=1;for(let c=0;c!==n;++c)t[c]._update(s,e,r,a);let o=this._bindings,l=this._nActiveBindings;for(let c=0;c!==l;++c)o[c].apply(a);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0,this._actions[t]._loopCount=-1;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,n=e.uuid,s=this._actionsByClip,r=s.get(n);if(r!==void 0){let a=r.knownActions;for(let o=0,l=a.length;o!==l;++o){let c=a[o];this._deactivateAction(c);let h=c._cacheIndex,u=t[t.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,u._cacheIndex=h,t[h]=u,t.pop(),this._removeInactiveBindingsForAction(c)}s.delete(n)}}uncacheRoot(e){let t=e.uuid,n=this._actionsByClip;for(let a of n.values()){let o=a.actionByRoot.get(t);o!==void 0&&(this._deactivateAction(o),this._removeInactiveAction(o))}let s=this._bindingsByRootAndName,r=s.get(t);if(r!==void 0)for(let a of r.values())a.restoreOriginalState(),this._removeInactiveBinding(a)}uncacheAction(e,t){let n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}},Pd=class extends Na{constructor(e=1,t=1,n=1,s={}){super(e,t,s),this.isRenderTarget3D=!0,this.depth=n;for(let r=0;r<this.textures.length;r++){let a=new Rr(null,e,t,n);a.isRenderTargetTexture=!0,a.renderTarget=this,this.textures[r]=a}this._setTextureOptions(s)}},Id=class i{constructor(e){this.value=e}clone(){return new i(this.value.clone===void 0?this.value:this.value.clone())}},QM=0,Ld=class extends Hn{constructor(){super(),this.isUniformsGroup=!0,Object.defineProperty(this,"id",{value:QM++}),this.name="",this.usage=Sh,this.uniforms=[]}add(e){return this.uniforms.push(e),this}remove(e){let t=this.uniforms.indexOf(e);return t!==-1&&this.uniforms.splice(t,1),this}setName(e){return this.name=e,this}setUsage(e){return this.usage=e,this}dispose(){this.dispatchEvent({type:"dispose"})}copy(e){this.name=e.name,this.usage=e.usage;let t=e.uniforms;this.uniforms.length=0;for(let n=0,s=t.length;n<s;n++){let r=t[n];Array.isArray(r)?this.uniforms.push(r.map(a=>a.clone())):this.uniforms.push(r.clone())}return this}clone(){return new this.constructor().copy(this)}},Nd=class{constructor(e,t,n,s,r,a=!1){this.isGLBufferAttribute=!0,this.name="",this.buffer=e,this.type=t,this.itemSize=n,this.elementSize=s,this.count=r,this.normalized=a,this.version=0}set needsUpdate(e){e===!0&&this.version++}setBuffer(e){return this.buffer=e,this}setType(e,t){return this.type=e,this.elementSize=t,this}setItemSize(e){return this.itemSize=e,this}setCount(e){return this.count=e,this}},Ix=new Ke,Dd=class{constructor(e,t,n=0,s=1/0){this.ray=new gs(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Cr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):ze("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Ix.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Ix),this}intersectObject(e,t=!0,n=[]){return om(e,this,n,t),n.sort(Lx),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)om(e[s],this,n,t);return n.sort(Lx),n}};function Lx(i,e){return i.distance-e.distance}function om(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)om(r[a],e,t,!0)}}var Ud=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,Te("Clock: This module has been deprecated. Please use THREE.Timer instead.")}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}},Fd=class{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Ze(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(Ze(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}},Od=class{constructor(e=1,t=0,n=0){this.radius=e,this.theta=t,this.y=n}set(e,t,n){return this.radius=e,this.theta=t,this.y=n,this}copy(e){return this.radius=e.radius,this.theta=e.theta,this.y=e.y,this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+n*n),this.theta=Math.atan2(e,n),this.y=t,this}clone(){return new this.constructor().copy(this)}},Bd=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}},Nx=new Q,Oc=class{constructor(e=new Q(1/0,1/0),t=new Q(-1/0,-1/0)){this.isBox2=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Nx.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=1/0,this.max.x=this.max.y=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y}getCenter(e){return this.isEmpty()?e.set(0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Nx).distanceTo(e)}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Dx=new P,Hu=new P,Sa=new P,ba=new P,$p=new P,jM=new P,eS=new P,zd=class{constructor(e=new P,t=new P){this.start=e,this.end=t}set(e,t){return this.start.copy(e),this.end.copy(t),this}copy(e){return this.start.copy(e.start),this.end.copy(e.end),this}getCenter(e){return e.addVectors(this.start,this.end).multiplyScalar(.5)}delta(e){return e.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(e,t){return this.delta(t).multiplyScalar(e).add(this.start)}closestPointToPointParameter(e,t){Dx.subVectors(e,this.start),Hu.subVectors(this.end,this.start);let n=Hu.dot(Hu);if(n===0)return 0;let r=Hu.dot(Dx)/n;return t&&(r=Ze(r,0,1)),r}closestPointToPoint(e,t,n){let s=this.closestPointToPointParameter(e,t);return this.delta(n).multiplyScalar(s).add(this.start)}distanceSqToLine3(e,t=jM,n=eS){let s=10000000000000001e-32,r,a,o=this.start,l=e.start,c=this.end,h=e.end;Sa.subVectors(c,o),ba.subVectors(h,l),$p.subVectors(o,l);let u=Sa.dot(Sa),d=ba.dot(ba),p=ba.dot($p);if(u<=s&&d<=s)return t.copy(o),n.copy(l),t.distanceToSquared(n);if(u<=s)r=0,a=p/d,a=Ze(a,0,1);else{let f=Sa.dot($p);if(d<=s)a=0,r=Ze(-f/u,0,1);else{let _=Sa.dot(ba),g=u*d-_*_;g!==0?r=Ze((_*p-f*d)/g,0,1):r=0,a=(_*r+p)/d,a<0?(a=0,r=Ze(-f/u,0,1)):a>1&&(a=1,r=Ze((_-f)/u,0,1))}}return t.copy(o).addScaledVector(Sa,r),n.copy(l).addScaledVector(ba,a),t.distanceToSquared(n)}applyMatrix4(e){return this.start.applyMatrix4(e),this.end.applyMatrix4(e),this}equals(e){return e.start.equals(this.start)&&e.end.equals(this.end)}clone(){return new this.constructor().copy(this)}},Ux=new P,kd=class extends Rt{constructor(e,t){super(),this.light=e,this.matrixAutoUpdate=!1,this.color=t,this.type="SpotLightHelper";let n=new tt,s=[0,0,0,0,0,1,0,0,0,1,0,1,0,0,0,-1,0,1,0,0,0,0,1,1,0,0,0,0,-1,1];for(let a=0,o=1,l=32;a<l;a++,o++){let c=a/l*Math.PI*2,h=o/l*Math.PI*2;s.push(Math.cos(c),Math.sin(c),1,Math.cos(h),Math.sin(h),1)}n.setAttribute("position",new Pe(s,3));let r=new pn({fog:!1,toneMapped:!1});this.cone=new Jn(n,r),this.add(this.cone),this.update()}dispose(){super.dispose(),this.cone.geometry.dispose(),this.cone.material.dispose()}update(){this.light.updateWorldMatrix(!0,!1),this.light.target.updateWorldMatrix(!0,!1),this.parent?(this.parent.updateWorldMatrix(!0),this.matrix.copy(this.parent.matrixWorld).invert().multiply(this.light.matrixWorld)):this.matrix.copy(this.light.matrixWorld),this.matrixWorldNeedsUpdate=!0;let e=this.light.distance?this.light.distance:1e3,t=e*Math.tan(this.light.angle);this.cone.scale.set(t,t,e),Ux.setFromMatrixPosition(this.light.target.matrixWorld),this.cone.lookAt(Ux),this.color!==void 0?this.cone.material.color.set(this.color):this.cone.material.color.copy(this.light.color)}},Us=new P,Wu=new Ke,Yp=new Ke,Vd=class extends Jn{constructor(e){let t=J_(e),n=new tt,s=[],r=[];for(let c=0;c<t.length;c++){let h=t[c];h.parent&&h.parent.isBone&&(s.push(0,0,0),s.push(0,0,0),r.push(0,0,0),r.push(0,0,0))}n.setAttribute("position",new Pe(s,3)),n.setAttribute("color",new Pe(r,3));let a=new pn({vertexColors:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,transparent:!0});super(n,a),this.isSkeletonHelper=!0,this.type="SkeletonHelper",this.root=e,this.bones=t,this.matrix=e.matrixWorld,this.matrixAutoUpdate=!1;let o=new xe(255),l=new xe(65280);this.setColors(o,l)}updateMatrixWorld(e){let t=this.bones,n=this.geometry,s=n.getAttribute("position");Yp.copy(this.root.matrixWorld).invert();for(let r=0,a=0;r<t.length;r++){let o=t[r];o.parent&&o.parent.isBone&&(Wu.multiplyMatrices(Yp,o.matrixWorld),Us.setFromMatrixPosition(Wu),s.setXYZ(a,Us.x,Us.y,Us.z),Wu.multiplyMatrices(Yp,o.parent.matrixWorld),Us.setFromMatrixPosition(Wu),s.setXYZ(a+1,Us.x,Us.y,Us.z),a+=2)}n.getAttribute("position").needsUpdate=!0,super.updateMatrixWorld(e)}setColors(e,t){let s=this.geometry.getAttribute("color");for(let r=0;r<s.count;r+=2)s.setXYZ(r,e.r,e.g,e.b),s.setXYZ(r+1,t.r,t.g,t.b);return s.needsUpdate=!0,this}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}};function J_(i){let e=[];i.isBone===!0&&e.push(i);for(let t=0;t<i.children.length;t++)e.push(...J_(i.children[t]));return e}var Gd=class extends Bt{constructor(e,t,n){let s=new Ka(t,4,2),r=new oi({wireframe:!0,fog:!1,toneMapped:!1});super(s,r),this.light=e,this.color=n,this.type="PointLightHelper",this.matrix=this.light.matrixWorld,this.matrixAutoUpdate=!1,this.update()}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}update(){this.matrixWorldNeedsUpdate=!0,this.light.updateWorldMatrix(!0,!1),this.color!==void 0?this.material.color.set(this.color):this.material.color.copy(this.light.color)}},tS=new P,Fx=new xe,Ox=new xe,Hd=class extends Rt{constructor(e,t,n){super(),this.light=e,this.matrix=e.matrixWorld,this.matrixAutoUpdate=!1,this.color=n,this.type="HemisphereLightHelper";let s=new Ja(t);s.rotateY(Math.PI*.5),this.material=new oi({wireframe:!0,fog:!1,toneMapped:!1}),this.color===void 0&&(this.material.vertexColors=!0);let r=s.getAttribute("position"),a=new Float32Array(r.count*3);s.setAttribute("color",new Nt(a,3)),this.add(new Bt(s,this.material)),this.update()}dispose(){super.dispose(),this.children[0].geometry.dispose(),this.children[0].material.dispose()}update(){let e=this.children[0];if(this.color!==void 0)this.material.color.set(this.color);else{let t=e.geometry.getAttribute("color");Fx.copy(this.light.color),Ox.copy(this.light.groundColor);for(let n=0,s=t.count;n<s;n++){let r=n<s/2?Fx:Ox;t.setXYZ(n,r.r,r.g,r.b)}t.needsUpdate=!0}this.matrixWorldNeedsUpdate=!0,this.light.updateWorldMatrix(!0,!1),e.lookAt(tS.setFromMatrixPosition(this.light.matrixWorld).negate())}},Wd=class extends Jn{constructor(e=10,t=10,n=4473924,s=8947848){n=new xe(n),s=new xe(s);let r=t/2,a=e/t,o=e/2,l=[],c=[];for(let d=0,p=0,f=-o;d<=t;d++,f+=a){l.push(-o,0,f,o,0,f),l.push(f,0,-o,f,0,o);let _=d===r?n:s;_.toArray(c,p),p+=3,_.toArray(c,p),p+=3,_.toArray(c,p),p+=3,_.toArray(c,p),p+=3}let h=new tt;h.setAttribute("position",new Pe(l,3)),h.setAttribute("color",new Pe(c,3));let u=new pn({vertexColors:!0,toneMapped:!1});super(h,u),this.type="GridHelper"}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}},Xd=class extends Jn{constructor(e=10,t=16,n=8,s=64,r=4473924,a=8947848){r=new xe(r),a=new xe(a);let o=[],l=[];if(t>1)for(let u=0;u<t;u++){let d=u/t*(Math.PI*2),p=Math.sin(d)*e,f=Math.cos(d)*e;o.push(0,0,0),o.push(p,0,f);let _=u&1?r:a;l.push(_.r,_.g,_.b),l.push(_.r,_.g,_.b)}for(let u=0;u<n;u++){let d=u&1?r:a,p=e-e/n*u;for(let f=0;f<s;f++){let _=f/s*(Math.PI*2),g=Math.sin(_)*p,m=Math.cos(_)*p;o.push(g,0,m),l.push(d.r,d.g,d.b),_=(f+1)/s*(Math.PI*2),g=Math.sin(_)*p,m=Math.cos(_)*p,o.push(g,0,m),l.push(d.r,d.g,d.b)}}let c=new tt;c.setAttribute("position",new Pe(o,3)),c.setAttribute("color",new Pe(l,3));let h=new pn({vertexColors:!0,toneMapped:!1});super(c,h),this.type="PolarGridHelper"}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}},Bx=new P,Xu=new P,zx=new P,qd=class extends Rt{constructor(e,t,n){super(),this.light=e,this.matrix=e.matrixWorld,this.matrixAutoUpdate=!1,this.color=n,this.type="DirectionalLightHelper",t===void 0&&(t=1);let s=new tt;s.setAttribute("position",new Pe([-t,t,0,t,t,0,t,-t,0,-t,-t,0,-t,t,0],3));let r=new pn({fog:!1,toneMapped:!1});this.lightPlane=new Ri(s,r),this.add(this.lightPlane),s=new tt,s.setAttribute("position",new Pe([0,0,0,0,0,1],3)),this.targetLine=new Ri(s,r),this.add(this.targetLine),this.update()}dispose(){super.dispose(),this.lightPlane.geometry.dispose(),this.lightPlane.material.dispose(),this.targetLine.geometry.dispose(),this.targetLine.material.dispose()}update(){this.matrixWorldNeedsUpdate=!0,this.light.updateWorldMatrix(!0,!1),this.light.target.updateWorldMatrix(!0,!1),Bx.setFromMatrixPosition(this.light.matrixWorld),Xu.setFromMatrixPosition(this.light.target.matrixWorld),zx.subVectors(Xu,Bx),this.lightPlane.lookAt(Xu),this.color!==void 0?(this.lightPlane.material.color.set(this.color),this.targetLine.material.color.set(this.color)):(this.lightPlane.material.color.copy(this.light.color),this.targetLine.material.color.copy(this.light.color)),this.targetLine.lookAt(Xu),this.targetLine.scale.z=zx.length()}},qu=new P,qt=new zr,$d=class extends Jn{constructor(e){let t=new tt,n=new pn({color:16777215,vertexColors:!0,toneMapped:!1}),s=[],r=[],a={};o("n1","n2"),o("n2","n4"),o("n4","n3"),o("n3","n1"),o("f1","f2"),o("f2","f4"),o("f4","f3"),o("f3","f1"),o("n1","f1"),o("n2","f2"),o("n3","f3"),o("n4","f4"),o("p","n1"),o("p","n2"),o("p","n3"),o("p","n4"),o("u1","u2"),o("u2","u3"),o("u3","u1"),o("c","t"),o("p","c"),o("cn1","cn2"),o("cn3","cn4"),o("cf1","cf2"),o("cf3","cf4");function o(f,_){l(f),l(_)}function l(f){s.push(0,0,0),r.push(0,0,0),a[f]===void 0&&(a[f]=[]),a[f].push(s.length/3-1)}t.setAttribute("position",new Pe(s,3)),t.setAttribute("color",new Pe(r,3)),super(t,n),this.type="CameraHelper",this.camera=e,this.camera.updateProjectionMatrix&&this.camera.updateProjectionMatrix(),this.matrix=e.matrixWorld,this.matrixAutoUpdate=!1,this.pointMap=a,this.update();let c=new xe(16755200),h=new xe(16711680),u=new xe(43775),d=new xe(16777215),p=new xe(3355443);this.setColors(c,h,u,d,p)}setColors(e,t,n,s,r){let o=this.geometry.getAttribute("color");return o.setXYZ(0,e.r,e.g,e.b),o.setXYZ(1,e.r,e.g,e.b),o.setXYZ(2,e.r,e.g,e.b),o.setXYZ(3,e.r,e.g,e.b),o.setXYZ(4,e.r,e.g,e.b),o.setXYZ(5,e.r,e.g,e.b),o.setXYZ(6,e.r,e.g,e.b),o.setXYZ(7,e.r,e.g,e.b),o.setXYZ(8,e.r,e.g,e.b),o.setXYZ(9,e.r,e.g,e.b),o.setXYZ(10,e.r,e.g,e.b),o.setXYZ(11,e.r,e.g,e.b),o.setXYZ(12,e.r,e.g,e.b),o.setXYZ(13,e.r,e.g,e.b),o.setXYZ(14,e.r,e.g,e.b),o.setXYZ(15,e.r,e.g,e.b),o.setXYZ(16,e.r,e.g,e.b),o.setXYZ(17,e.r,e.g,e.b),o.setXYZ(18,e.r,e.g,e.b),o.setXYZ(19,e.r,e.g,e.b),o.setXYZ(20,e.r,e.g,e.b),o.setXYZ(21,e.r,e.g,e.b),o.setXYZ(22,e.r,e.g,e.b),o.setXYZ(23,e.r,e.g,e.b),o.setXYZ(24,t.r,t.g,t.b),o.setXYZ(25,t.r,t.g,t.b),o.setXYZ(26,t.r,t.g,t.b),o.setXYZ(27,t.r,t.g,t.b),o.setXYZ(28,t.r,t.g,t.b),o.setXYZ(29,t.r,t.g,t.b),o.setXYZ(30,t.r,t.g,t.b),o.setXYZ(31,t.r,t.g,t.b),o.setXYZ(32,n.r,n.g,n.b),o.setXYZ(33,n.r,n.g,n.b),o.setXYZ(34,n.r,n.g,n.b),o.setXYZ(35,n.r,n.g,n.b),o.setXYZ(36,n.r,n.g,n.b),o.setXYZ(37,n.r,n.g,n.b),o.setXYZ(38,s.r,s.g,s.b),o.setXYZ(39,s.r,s.g,s.b),o.setXYZ(40,r.r,r.g,r.b),o.setXYZ(41,r.r,r.g,r.b),o.setXYZ(42,r.r,r.g,r.b),o.setXYZ(43,r.r,r.g,r.b),o.setXYZ(44,r.r,r.g,r.b),o.setXYZ(45,r.r,r.g,r.b),o.setXYZ(46,r.r,r.g,r.b),o.setXYZ(47,r.r,r.g,r.b),o.setXYZ(48,r.r,r.g,r.b),o.setXYZ(49,r.r,r.g,r.b),o.needsUpdate=!0,this}update(){let e=this.geometry,t=this.pointMap,n=1,s=1,r,a;if(qt.projectionMatrixInverse.copy(this.camera.projectionMatrixInverse),this.camera.reversedDepth===!0)r=1,a=0;else if(this.camera.coordinateSystem===Gn)r=-1,a=1;else if(this.camera.coordinateSystem===ks)r=0,a=1;else throw new Error("THREE.CameraHelper.update(): Invalid coordinate system: "+this.camera.coordinateSystem);Jt("c",t,e,qt,0,0,r),Jt("t",t,e,qt,0,0,a),Jt("n1",t,e,qt,-n,-s,r),Jt("n2",t,e,qt,n,-s,r),Jt("n3",t,e,qt,-n,s,r),Jt("n4",t,e,qt,n,s,r),Jt("f1",t,e,qt,-n,-s,a),Jt("f2",t,e,qt,n,-s,a),Jt("f3",t,e,qt,-n,s,a),Jt("f4",t,e,qt,n,s,a),Jt("u1",t,e,qt,n*.7,s*1.1,r),Jt("u2",t,e,qt,-n*.7,s*1.1,r),Jt("u3",t,e,qt,0,s*2,r),Jt("cf1",t,e,qt,-n,0,a),Jt("cf2",t,e,qt,n,0,a),Jt("cf3",t,e,qt,0,-s,a),Jt("cf4",t,e,qt,0,s,a),Jt("cn1",t,e,qt,-n,0,r),Jt("cn2",t,e,qt,n,0,r),Jt("cn3",t,e,qt,0,-s,r),Jt("cn4",t,e,qt,0,s,r),e.getAttribute("position").needsUpdate=!0}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}};function Jt(i,e,t,n,s,r,a){qu.set(s,r,a).unproject(n);let o=e[i];if(o!==void 0){let l=t.getAttribute("position");for(let c=0,h=o.length;c<h;c++)l.setXYZ(o[c],qu.x,qu.y,qu.z)}}var $u=new ln,Yd=class extends Jn{constructor(e,t=16776960){let n=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),s=new Float32Array(24),r=new tt;r.setIndex(new Nt(n,1)),r.setAttribute("position",new Nt(s,3)),super(r,new pn({color:t,toneMapped:!1})),this.object=e,this.type="BoxHelper",this.matrixAutoUpdate=!1,this.update()}update(){if(this.object!==void 0&&$u.setFromObject(this.object),$u.isEmpty())return;let e=$u.min,t=$u.max,n=this.geometry.attributes.position,s=n.array;s[0]=t.x,s[1]=t.y,s[2]=t.z,s[3]=e.x,s[4]=t.y,s[5]=t.z,s[6]=e.x,s[7]=e.y,s[8]=t.z,s[9]=t.x,s[10]=e.y,s[11]=t.z,s[12]=t.x,s[13]=t.y,s[14]=e.z,s[15]=e.x,s[16]=t.y,s[17]=e.z,s[18]=e.x,s[19]=e.y,s[20]=e.z,s[21]=t.x,s[22]=e.y,s[23]=e.z,n.needsUpdate=!0,this.geometry.computeBoundingSphere()}setFromObject(e){return this.object=e,this.update(),this}copy(e,t){return super.copy(e,t),this.object=e.object,this}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}},Zd=class extends Jn{constructor(e,t=16776960){let n=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),s=[1,1,1,-1,1,1,-1,-1,1,1,-1,1,1,1,-1,-1,1,-1,-1,-1,-1,1,-1,-1],r=new tt;r.setIndex(new Nt(n,1)),r.setAttribute("position",new Pe(s,3)),super(r,new pn({color:t,toneMapped:!1})),this.box=e,this.type="Box3Helper",this.geometry.computeBoundingSphere()}updateMatrixWorld(e){let t=this.box;t.isEmpty()||(t.getCenter(this.position),t.getSize(this.scale),this.scale.multiplyScalar(.5),super.updateMatrixWorld(e))}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}},Jd=class extends Ri{constructor(e,t=1,n=16776960){let s=n,r=[1,-1,0,-1,1,0,-1,-1,0,1,1,0,-1,1,0,-1,-1,0,1,-1,0,1,1,0],a=new tt;a.setAttribute("position",new Pe(r,3)),a.computeBoundingSphere(),super(a,new pn({color:s,toneMapped:!1})),this.type="PlaneHelper",this.plane=e,this.size=t;let o=[1,1,0,-1,1,0,-1,-1,0,1,1,0,-1,-1,0,1,-1,0],l=new tt;l.setAttribute("position",new Pe(o,3)),l.computeBoundingSphere(),this.add(new Bt(l,new oi({color:s,opacity:.2,transparent:!0,depthWrite:!1,toneMapped:!1})))}updateMatrixWorld(e){this.position.set(0,0,0),this.scale.set(.5*this.size,.5*this.size,1),this.lookAt(this.plane.normal),this.translateZ(-this.plane.constant),super.updateMatrixWorld(e)}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose(),this.children[0].geometry.dispose(),this.children[0].material.dispose()}},kx=new P,Yu,Zp,Kd=class extends Rt{constructor(e=new P(0,0,1),t=new P(0,0,0),n=1,s=16776960,r=n*.2,a=r*.2){super(),this.type="ArrowHelper",Yu===void 0&&(Yu=new tt,Yu.setAttribute("position",new Pe([0,0,0,0,1,0],3)),Zp=new Ha(.5,1,5,1),Zp.translate(0,-.5,0)),this.position.copy(t),this.line=new Ri(Yu,new pn({color:s,toneMapped:!1})),this.line.matrixAutoUpdate=!1,this.add(this.line),this.cone=new Bt(Zp,new oi({color:s,toneMapped:!1})),this.cone.matrixAutoUpdate=!1,this.add(this.cone),this.setDirection(e),this.setLength(n,r,a)}setDirection(e){if(e.y>.99999)this.quaternion.set(0,0,0,1);else if(e.y<-.99999)this.quaternion.set(1,0,0,0);else{kx.set(e.z,0,-e.x).normalize();let t=Math.acos(e.y);this.quaternion.setFromAxisAngle(kx,t)}}setLength(e,t=e*.2,n=t*.2){this.line.scale.set(1,Math.max(1e-4,e-t),1),this.line.updateMatrix(),this.cone.scale.set(n,t,n),this.cone.position.y=e,this.cone.updateMatrix()}setColor(e){this.line.material.color.set(e),this.cone.material.color.set(e)}copy(e){return super.copy(e,!1),this.line.copy(e.line),this.cone.copy(e.cone),this}dispose(){super.dispose(),this.line.geometry.dispose(),this.line.material.dispose(),this.cone.geometry.dispose(),this.cone.material.dispose()}},Qd=class extends Jn{constructor(e=1){let t=[0,0,0,e,0,0,0,0,0,0,e,0,0,0,0,0,0,e],n=[1,0,0,1,.6,0,0,1,0,.6,1,0,0,0,1,0,.6,1],s=new tt;s.setAttribute("position",new Pe(t,3)),s.setAttribute("color",new Pe(n,3));let r=new pn({vertexColors:!0,toneMapped:!1});super(s,r),this.type="AxesHelper"}setColors(e,t,n){let s=new xe,r=this.geometry.attributes.color.array;return s.set(e),s.toArray(r,0),s.toArray(r,3),s.set(t),s.toArray(r,6),s.toArray(r,9),s.set(n),s.toArray(r,12),s.toArray(r,15),this.geometry.attributes.color.needsUpdate=!0,this}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}},jd=class{constructor(){this.type="ShapePath",this.color=new xe,this.subPaths=[],this.currentPath=null,this.userData={}}moveTo(e,t){return this.currentPath=new qs,this.subPaths.push(this.currentPath),this.currentPath.moveTo(e,t),this}lineTo(e,t){return this.currentPath.lineTo(e,t),this}quadraticCurveTo(e,t,n,s){return this.currentPath.quadraticCurveTo(e,t,n,s),this}bezierCurveTo(e,t,n,s,r,a){return this.currentPath.bezierCurveTo(e,t,n,s,r,a),this}splineThru(e){return this.currentPath.splineThru(e),this}toShapes(){function e(l,c){let h=!1,u=c.length;for(let d=0,p=u-1;d<u;p=d++){let f=c[d],_=c[p];f.y>l.y!=_.y>l.y&&l.x<(_.x-f.x)*(l.y-f.y)/(_.y-f.y)+f.x&&(h=!h)}return h}function t(l,c){let h=c.getCenter(new Q);if(e(h,l))return h;let u=h.y,d=[],p=l.length;for(let f=0;f<p;f++){let _=l[f],g=l[(f+1)%p];if(_.y>u!=g.y>u){let m=_.x+(u-_.y)*(g.x-_.x)/(g.y-_.y);d.push(m)}}return d.length>1&&(d.sort((f,_)=>f-_),h.x=(d[0]+d[1])/2),h}let n=this.userData.style&&this.userData.style.fillRule||"nonzero";n!=="nonzero"&&n!=="evenodd"&&(Te('Fill-rule "'+n+'" is not supported, falling back to "nonzero".'),n="nonzero");let s=n==="nonzero"?(l=>l!==0):(l=>(l&1)!==0),r=[];for(let l of this.subPaths){let c=l.getPoints();if(c.length<3)continue;let h=ri.area(c);if(h===0)continue;let u=new Oc;for(let d=0;d<c.length;d++)u.expandByPoint(c[d]);r.push({subPath:l,points:c,boundingBox:u,interiorPoint:t(c,u),absArea:Math.abs(h),winding:h<0?-1:1,container:null,exclude:!1,role:null})}r.sort((l,c)=>c.absArea-l.absArea);for(let l=0;l<r.length;l++){let c=r[l],h=0;for(let u=l-1;u>=0;u--){let d=r[u];if(d.boundingBox.containsBox(c.boundingBox)&&e(c.interiorPoint,d.points)){c.container=d.exclude?d.container:d,h=d.winding,c.winding+=h;break}}s(c.winding)===s(h)&&(c.exclude=!0)}for(let l of r)l.exclude||(l.role=l.container===null||l.container.role==="hole"?"outer":"hole");let a=[],o=new Map;for(let l of r){if(l.exclude||l.role!=="outer")continue;let c=new $s;c.curves=l.subPath.curves,a.push(c),o.set(l,c)}for(let l of r){if(l.exclude||l.role!=="hole")continue;let c=o.get(l.container);if(!c)continue;let h=new qs;h.curves=l.subPath.curves,c.holes.push(h)}return a}},ef=class extends Hn{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}},fs=nS();function nS(){let i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[l|256]=32768,s[l]=24,s[l|256]=24):c<-14?(n[l]=1024>>-c-14,n[l|256]=1024>>-c-14|32768,s[l]=-c-1,s[l|256]=-c-1):c<=15?(n[l]=c+15<<10,n[l|256]=c+15<<10|32768,s[l]=13,s[l|256]=13):c<128?(n[l]=31744,n[l|256]=64512,s[l]=24,s[l|256]=24):(n[l]=31744,n[l|256]=64512,s[l]=13,s[l|256]=13)}let r=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,r[l]=c|h}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:s,mantissaTable:r,exponentTable:a,offsetTable:o}}function iS(i){Math.abs(i)>65504&&Te("DataUtils.toHalfFloat(): Value out of range."),i=Ze(i,-65504,65504),fs.floatView[0]=i;let e=fs.uint32View[0],t=e>>23&511;return fs.baseTable[t]+((e&8388607)>>fs.shiftTable[t])}function sS(i){let e=i>>10;return fs.uint32View[0]=fs.mantissaTable[fs.offsetTable[e]+(i&1023)]+fs.exponentTable[e],fs.floatView[0]}var tf=class{static toHalfFloat(e){return iS(e)}static fromHalfFloat(e){return sS(e)}};function rS(i,e){let t=i.image&&i.image.width?i.image.width/i.image.height:1;return t>e?(i.repeat.x=1,i.repeat.y=t/e,i.offset.x=0,i.offset.y=(1-i.repeat.y)/2):(i.repeat.x=e/t,i.repeat.y=1,i.offset.x=(1-i.repeat.x)/2,i.offset.y=0),i}function aS(i,e){let t=i.image&&i.image.width?i.image.width/i.image.height:1;return t>e?(i.repeat.x=e/t,i.repeat.y=1,i.offset.x=(1-i.repeat.x)/2,i.offset.y=0):(i.repeat.x=1,i.repeat.y=t/e,i.offset.x=0,i.offset.y=(1-i.repeat.y)/2),i}function oS(i){return i.repeat.x=1,i.repeat.y=1,i.offset.x=0,i.offset.y=0,i}function Cf(i,e,t,n){let s=lS(n);switch(t){case Mf:return i*e;case $r:return i*e/s.components*s.byteLength;case fo:return i*e/s.components*s.byteLength;case ys:return i*e*2/s.components*s.byteLength;case Hc:return i*e*2/s.components*s.byteLength;case Sf:return i*e*3/s.components*s.byteLength;case Un:return i*e*4/s.components*s.byteLength;case Wc:return i*e*4/s.components*s.byteLength;case po:case mo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case go:case xo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case qc:case Yc:return Math.max(i,16)*Math.max(e,8)/4;case Xc:case $c:return Math.max(i,8)*Math.max(e,8)/2;case Zc:case Jc:case Qc:case jc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Kc:case _o:case eh:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case th:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case nh:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case ih:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case sh:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case rh:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case ah:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case oh:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case lh:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case ch:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case hh:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case uh:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case dh:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case fh:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case ph:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case mh:case gh:case xh:return Math.ceil(i/4)*Math.ceil(e/4)*16;case _h:case vh:return Math.ceil(i/4)*Math.ceil(e/4)*8;case vo:case yh:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function lS(i){switch(i){case On:case xf:return{byteLength:1,components:1};case qr:case _f:case cn:return{byteLength:2,components:1};case Vc:case Gc:return{byteLength:2,components:4};case Qn:case kc:case vn:return{byteLength:4,components:1};case vf:case yf:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}var nf=class{static contain(e,t){return rS(e,t)}static cover(e,t){return aS(e,t)}static fill(e){return oS(e)}static getByteLength(e,t,n,s){return Cf(e,t,n,s)}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Te("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function _v(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function cS(i){let e=new WeakMap;function t(l,c){let h=l.array,u=l.usage,d=h.byteLength,p=i.createBuffer();i.bindBuffer(c,p),i.bufferData(c,h,u),l.onUploadCallback();let f;if(h instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)f=i.HALF_FLOAT;else if(h instanceof Uint16Array)f=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)f=i.SHORT;else if(h instanceof Uint32Array)f=i.UNSIGNED_INT;else if(h instanceof Int32Array)f=i.INT;else if(h instanceof Int8Array)f=i.BYTE;else if(h instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:p,type:f,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:d}}function n(l,c,h){let u=c.array,d=c.updateRanges;if(i.bindBuffer(h,l),d.length===0)i.bufferSubData(h,0,u);else{d.sort(s);let p=0;for(let f=1;f<d.length;f++){let _=d[p],g=d[f];g.start<=_.start+_.count+1?_.count=Math.max(_.count,g.start+g.count-_.start):(++p,d[p]=g)}d.length=p+1;for(let f=0,_=d.length;f<_;f++){let g=d[f];i.bufferSubData(h,g.start*u.BYTES_PER_ELEMENT,u,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(i.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=e.get(l);(!u||u.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=e.get(l);if(h===void 0)e.set(l,t(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var hS=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,uS=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,dS=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,fS=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,pS=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,mS=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,gS=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,xS=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,_S=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,vS=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,yS=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,MS=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,SS=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,bS=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,wS=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,TS=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,AS=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ES=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,RS=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,CS=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,PS=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,IS=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,LS=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,NS=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,DS=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,US=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,FS=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,OS=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,BS=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,zS="gl_FragColor = linearToOutputTexel( gl_FragColor );",kS=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,VS=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,GS=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,HS=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,WS=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,XS=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,qS=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,$S=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,YS=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ZS=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,JS=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,KS=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,QS=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,jS=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,eb=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,tb=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,nb=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ib=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,sb=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,rb=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ab=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,ob=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,lb=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,cb=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,hb=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ub=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,db=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,fb=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,pb=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,mb=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,gb=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,xb=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,_b=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,vb=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,yb=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Mb=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Sb=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,bb=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,wb=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Tb=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Ab=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Eb=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Rb=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Cb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Pb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ib=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Lb=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Nb=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Db=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ub=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Fb=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ob=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Bb=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,zb=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,kb=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Vb=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Gb=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Hb=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Wb=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Xb=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,qb=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,$b=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Yb=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Zb=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Jb=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Kb=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Qb=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,jb=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ew=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tw=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,nw=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,iw=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,sw=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,rw=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,aw=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,ow=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,lw=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,cw=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,hw=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,uw=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,dw=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,fw=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,pw=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,mw=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,gw=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,xw=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,_w=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,vw=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,yw=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Mw=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Sw=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,bw=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,ww=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Tw=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Aw=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Ew=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Rw=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Cw=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Pw=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Iw=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Lw=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Nw=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Dw=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Uw=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Fw=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Ow=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Bw=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,zw=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,kw=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Vw=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Gw=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,rt={alphahash_fragment:hS,alphahash_pars_fragment:uS,alphamap_fragment:dS,alphamap_pars_fragment:fS,alphatest_fragment:pS,alphatest_pars_fragment:mS,aomap_fragment:gS,aomap_pars_fragment:xS,batching_pars_vertex:_S,batching_vertex:vS,begin_vertex:yS,beginnormal_vertex:MS,bsdfs:SS,iridescence_fragment:bS,bumpmap_pars_fragment:wS,clipping_planes_fragment:TS,clipping_planes_pars_fragment:AS,clipping_planes_pars_vertex:ES,clipping_planes_vertex:RS,color_fragment:CS,color_pars_fragment:PS,color_pars_vertex:IS,color_vertex:LS,common:NS,defaultnormal_vertex:DS,displacementmap_pars_vertex:US,displacementmap_vertex:FS,emissivemap_fragment:OS,emissivemap_pars_fragment:BS,colorspace_fragment:zS,colorspace_pars_fragment:kS,envmap_fragment:VS,envmap_common_pars_fragment:GS,envmap_pars_fragment:HS,envmap_pars_vertex:WS,envmap_physical_pars_fragment:tb,envmap_vertex:XS,fog_vertex:qS,fog_pars_vertex:$S,fog_fragment:YS,fog_pars_fragment:ZS,gradientmap_pars_fragment:JS,lightmap_pars_fragment:KS,lights_lambert_fragment:QS,lights_lambert_pars_fragment:jS,lights_pars_begin:eb,lights_toon_fragment:nb,lights_toon_pars_fragment:ib,lights_phong_fragment:sb,lights_phong_pars_fragment:rb,lights_physical_fragment:ab,lights_physical_pars_fragment:ob,lights_fragment_begin:lb,lights_fragment_maps:cb,lights_fragment_end:hb,lightprobes_pars_fragment:ub,logdepthbuf_fragment:db,logdepthbuf_pars_fragment:fb,logdepthbuf_pars_vertex:pb,logdepthbuf_vertex:mb,map_fragment:gb,map_pars_fragment:xb,map_particle_fragment:_b,map_particle_pars_fragment:vb,metalnessmap_fragment:yb,metalnessmap_pars_fragment:Mb,morphinstance_vertex:Sb,morphcolor_vertex:bb,morphnormal_vertex:wb,morphtarget_pars_vertex:Tb,morphtarget_vertex:Ab,normal_fragment_begin:Eb,normal_fragment_maps:Rb,normal_pars_fragment:Cb,normal_pars_vertex:Pb,normal_vertex:Ib,normalmap_pars_fragment:Lb,clearcoat_normal_fragment_begin:Nb,clearcoat_normal_fragment_maps:Db,clearcoat_pars_fragment:Ub,iridescence_pars_fragment:Fb,opaque_fragment:Ob,packing:Bb,premultiplied_alpha_fragment:zb,project_vertex:kb,dithering_fragment:Vb,dithering_pars_fragment:Gb,roughnessmap_fragment:Hb,roughnessmap_pars_fragment:Wb,shadowmap_pars_fragment:Xb,shadowmap_pars_vertex:qb,shadowmap_vertex:$b,shadowmask_pars_fragment:Yb,skinbase_vertex:Zb,skinning_pars_vertex:Jb,skinning_vertex:Kb,skinnormal_vertex:Qb,specularmap_fragment:jb,specularmap_pars_fragment:ew,tonemapping_fragment:tw,tonemapping_pars_fragment:nw,transmission_fragment:iw,transmission_pars_fragment:sw,uv_pars_fragment:rw,uv_pars_vertex:aw,uv_vertex:ow,worldpos_vertex:lw,background_vert:cw,background_frag:hw,backgroundCube_vert:uw,backgroundCube_frag:dw,cube_vert:fw,cube_frag:pw,depth_vert:mw,depth_frag:gw,distance_vert:xw,distance_frag:_w,equirect_vert:vw,equirect_frag:yw,linedashed_vert:Mw,linedashed_frag:Sw,meshbasic_vert:bw,meshbasic_frag:ww,meshlambert_vert:Tw,meshlambert_frag:Aw,meshmatcap_vert:Ew,meshmatcap_frag:Rw,meshnormal_vert:Cw,meshnormal_frag:Pw,meshphong_vert:Iw,meshphong_frag:Lw,meshphysical_vert:Nw,meshphysical_frag:Dw,meshtoon_vert:Uw,meshtoon_frag:Fw,points_vert:Ow,points_frag:Bw,shadow_vert:zw,shadow_frag:kw,sprite_vert:Vw,sprite_frag:Gw},So=class extends Ht{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Ws(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new Xs(5,5,5),r=new Kt({name:"CubemapFromEquirect",uniforms:Yr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Rn,blending:Js});r.uniforms.tEquirect.value=t;let a=new Bt(s,r),o=t.minFilter;return t.minFilter===ui&&(t.minFilter=Ot),new Vr(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},Lf=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Vr(1,10,null),this._boxMesh=new Bt(new Xs(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===hi||e.mapping===Qi?(this._cubemapMaterial===null&&(this._cubemapMaterial=Q_(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=K_(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Q_(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=K_(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Nf(i,e,t){return new So(i,{minFilter:ui,generateMipmaps:e,type:cn,colorSpace:zs,depthBuffer:t})}function bo(i,e,t){return new Kt({name:i,uniforms:e,vertexShader:rt.cube_vert,fragmentShader:t,side:Rn,blending:Js,depthTest:!1,depthWrite:!1})}function K_(i){return bo(i+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Q_(i){return bo(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Hw=256,j_=256,Ww=512,t0=class{constructor(e){this._cubeMapGenerator=new Lf(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(wh(6/r),16),Hw),o=Math.min(2*a,j_),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Nf(a,!1,!1),n.texture.minFilter=Ot);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=Xw());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(h*h),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===hi||e.mapping===Qi?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(wh(s),j_),Ww);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Nf(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function Xw(){return bo("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var Re={common:{diffuse:{value:new xe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new et},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new et}},envmap:{envMap:{value:null},envMapRotation:{value:new et},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new et}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new et}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new et},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new et},normalScale:{value:new Q(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new et},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new et}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new et}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new et}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new xe(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new xe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0},uvTransform:{value:new et}},sprite:{diffuse:{value:new xe(16777215)},opacity:{value:1},center:{value:new Q(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new et},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0}}},Ni={basic:{uniforms:Cn([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.fog]),vertexShader:rt.meshbasic_vert,fragmentShader:rt.meshbasic_frag},lambert:{uniforms:Cn([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,Re.lights,{emissive:{value:new xe(0)},envMapIntensity:{value:1}}]),vertexShader:rt.meshlambert_vert,fragmentShader:rt.meshlambert_frag},phong:{uniforms:Cn([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,Re.lights,{emissive:{value:new xe(0)},specular:{value:new xe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:rt.meshphong_vert,fragmentShader:rt.meshphong_frag},standard:{uniforms:Cn([Re.common,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.roughnessmap,Re.metalnessmap,Re.fog,Re.lights,{emissive:{value:new xe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:rt.meshphysical_vert,fragmentShader:rt.meshphysical_frag},toon:{uniforms:Cn([Re.common,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.gradientmap,Re.fog,Re.lights,{emissive:{value:new xe(0)}}]),vertexShader:rt.meshtoon_vert,fragmentShader:rt.meshtoon_frag},matcap:{uniforms:Cn([Re.common,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,{matcap:{value:null}}]),vertexShader:rt.meshmatcap_vert,fragmentShader:rt.meshmatcap_frag},points:{uniforms:Cn([Re.points,Re.fog]),vertexShader:rt.points_vert,fragmentShader:rt.points_frag},dashed:{uniforms:Cn([Re.common,Re.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:rt.linedashed_vert,fragmentShader:rt.linedashed_frag},depth:{uniforms:Cn([Re.common,Re.displacementmap]),vertexShader:rt.depth_vert,fragmentShader:rt.depth_frag},normal:{uniforms:Cn([Re.common,Re.bumpmap,Re.normalmap,Re.displacementmap,{opacity:{value:1}}]),vertexShader:rt.meshnormal_vert,fragmentShader:rt.meshnormal_frag},sprite:{uniforms:Cn([Re.sprite,Re.fog]),vertexShader:rt.sprite_vert,fragmentShader:rt.sprite_frag},background:{uniforms:{uvTransform:{value:new et},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:rt.background_vert,fragmentShader:rt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new et}},vertexShader:rt.backgroundCube_vert,fragmentShader:rt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:rt.cube_vert,fragmentShader:rt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:rt.equirect_vert,fragmentShader:rt.equirect_frag},distance:{uniforms:Cn([Re.common,Re.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:rt.distance_vert,fragmentShader:rt.distance_frag},shadow:{uniforms:Cn([Re.lights,Re.fog,{color:{value:new xe(0)},opacity:{value:1}}]),vertexShader:rt.shadow_vert,fragmentShader:rt.shadow_frag}};Ni.physical={uniforms:Cn([Ni.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new et},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new et},clearcoatNormalScale:{value:new Q(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new et},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new et},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new et},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new et},sheen:{value:0},sheenColor:{value:new xe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new et},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new et},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new et},transmissionSamplerSize:{value:new Q},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new et},attenuationDistance:{value:0},attenuationColor:{value:new xe(0)},specularColor:{value:new xe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new et},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new et},anisotropyVector:{value:new Q},anisotropyMap:{value:null},anisotropyMapTransform:{value:new et}}]),vertexShader:rt.meshphysical_vert,fragmentShader:rt.meshphysical_frag};var Pf={r:0,b:0,g:0},qw=new Ke,vv=new et;vv.set(-1,0,0,0,1,0,0,0,1);function $w(i,e,t,n,s,r){let a=new xe(0),o=s===!0?0:1,l,c,h=null,u=0,d=null,p=new WeakMap,f=null;function _(w){let v=w.isScene===!0?w.background:null;if(v&&v.isTexture){let x=v.mapping;(x===hi||x===Qi||x===Wr||x===Xr)&&w.backgroundBlurriness>0&&v.isPMREMTexture===!1?v=g(w):v=e.get(v)}return v}function g(w){let v=w.background,x=p.get(w);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},p.set(w,x));let b=w.backgroundBlurriness;if(x.texture!==v||x.version!==v.pmremVersion||x.blurriness!==b){let R=v.image;if(!(R&&(v.isCubeTexture===!0?R.length===6&&R.includes(void 0)===!1:R.height>0)))return null;f===null&&(f=new t0(i)),x.renderTarget=f.fromTexture(v,b,x.renderTarget),x.texture!==v&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),v.addEventListener("dispose",x.onTextureDispose),x.texture=v),x.version=v.pmremVersion,x.blurriness=b}return x.renderTarget.texture}function m(w){let v=!1,x=_(w);x===null?S(a,o):x&&x.isColor&&(S(x,1),v=!0);let b=i.xr.getEnvironmentBlendMode();b==="additive"?t.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||v)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function y(w,v){let x=_(v);x&&x.isCubeTexture?(c===void 0&&(c=new Bt(new Xs(1,1,1),new Kt({name:"BackgroundCubeMaterial",uniforms:Yr(Ni.backgroundCube.uniforms),vertexShader:Ni.backgroundCube.vertexShader,fragmentShader:Ni.backgroundCube.fragmentShader,side:Rn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,R,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(qw.makeRotationFromEuler(v.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(vv),c.material.toneMapped=ut.getTransfer(x.colorSpace)!==Tt,(h!==x||u!==x.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=x,u=x.version,d=i.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new Bt(new Zi(2,2),new Kt({name:"BackgroundMaterial",uniforms:Yr(Ni.background.uniforms),vertexShader:Ni.background.vertexShader,fragmentShader:Ni.background.fragmentShader,side:vs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=ut.getTransfer(x.colorSpace)!==Tt,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||u!==x.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=x,u=x.version,d=i.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function S(w,v){w.getRGB(Pf,Zm(i)),t.buffers.color.setClear(Pf.r,Pf.g,Pf.b,v,r)}function M(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),p=new WeakMap,f!==null&&(f.dispose(),f=null)}return{getClearColor:function(){return a},setClearColor:function(w,v=1){a.set(w),o=v,S(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(w){o=w,S(a,o)},render:m,addToRenderList:y,dispose:M}}function Yw(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(I,N,D,B,L){let z=!1,F=u(I,B,D,N);r!==F&&(r=F,c(r.object)),z=p(I,B,D,L),z&&f(I,B,D,L),L!==null&&e.update(L,i.ELEMENT_ARRAY_BUFFER),(z||a)&&(a=!1,M(I,N,D,B),L!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(L).buffer))}function l(){return i.createVertexArray()}function c(I){return i.bindVertexArray(I)}function h(I){return i.deleteVertexArray(I)}function u(I,N,D,B){let L=B.wireframe===!0,z=n[N.id];z===void 0&&(z={},n[N.id]=z);let F=I.isInstancedMesh===!0?I.id:0,V=z[F];V===void 0&&(V={},z[F]=V);let G=V[D.id];G===void 0&&(G={},V[D.id]=G);let q=G[L];return q===void 0&&(q=d(l()),G[L]=q),q}function d(I){let N=[],D=[],B=[];for(let L=0;L<t;L++)N[L]=0,D[L]=0,B[L]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:D,attributeDivisors:B,object:I,attributes:{},index:null}}function p(I,N,D,B){let L=r.attributes,z=N.attributes,F=0,V=D.getAttributes();for(let G in V)if(V[G].location>=0){let j=L[G],he=z[G];if(he===void 0&&(G==="instanceMatrix"&&I.instanceMatrix&&(he=I.instanceMatrix),G==="instanceColor"&&I.instanceColor&&(he=I.instanceColor)),j===void 0||j.attribute!==he||he&&j.data!==he.data)return!0;F++}return r.attributesNum!==F||r.index!==B}function f(I,N,D,B){let L={},z=N.attributes,F=0,V=D.getAttributes();for(let G in V)if(V[G].location>=0){let j=z[G];j===void 0&&(G==="instanceMatrix"&&I.instanceMatrix&&(j=I.instanceMatrix),G==="instanceColor"&&I.instanceColor&&(j=I.instanceColor));let he={};he.attribute=j,j&&j.data&&(he.data=j.data),L[G]=he,F++}r.attributes=L,r.attributesNum=F,r.index=B}function _(){let I=r.newAttributes;for(let N=0,D=I.length;N<D;N++)I[N]=0}function g(I){m(I,0)}function m(I,N){let D=r.newAttributes,B=r.enabledAttributes,L=r.attributeDivisors;D[I]=1,B[I]===0&&(i.enableVertexAttribArray(I),B[I]=1),L[I]!==N&&(i.vertexAttribDivisor(I,N),L[I]=N)}function y(){let I=r.newAttributes,N=r.enabledAttributes;for(let D=0,B=N.length;D<B;D++)N[D]!==I[D]&&(i.disableVertexAttribArray(D),N[D]=0)}function S(I,N,D,B,L,z,F){F===!0?i.vertexAttribIPointer(I,N,D,L,z):i.vertexAttribPointer(I,N,D,B,L,z)}function M(I,N,D,B){_();let L=B.attributes,z=D.getAttributes(),F=N.defaultAttributeValues;for(let V in z){let G=z[V];if(G.location>=0){let q=L[V];if(q===void 0&&(V==="instanceMatrix"&&I.instanceMatrix&&(q=I.instanceMatrix),V==="instanceColor"&&I.instanceColor&&(q=I.instanceColor)),q!==void 0){let j=q.normalized,he=q.itemSize,Le=e.get(q);if(Le===void 0)continue;let $=Le.buffer,ce=Le.type,Se=Le.bytesPerElement,De=ce===i.INT||ce===i.UNSIGNED_INT||q.gpuType===kc;if(q.isInterleavedBufferAttribute){let oe=q.data,Ge=oe.isInterleavedBuffer===!0?oe.stride:oe.itemSize,It=q.offset;if(oe.isInstancedInterleavedBuffer||oe.isInstancedBufferAttribute){for(let $e=0;$e<G.locationSize;$e++)m(G.location+$e,oe.meshPerAttribute);I.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=oe.meshPerAttribute*oe.count)}else for(let $e=0;$e<G.locationSize;$e++)g(G.location+$e);i.bindBuffer(i.ARRAY_BUFFER,$);for(let $e=0;$e<G.locationSize;$e++)S(G.location+$e,he/G.locationSize,ce,j,Ge*Se,(It+he/G.locationSize*$e)*Se,De)}else{if(q.isInstancedBufferAttribute){for(let oe=0;oe<G.locationSize;oe++)m(G.location+oe,q.meshPerAttribute);I.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let oe=0;oe<G.locationSize;oe++)g(G.location+oe);i.bindBuffer(i.ARRAY_BUFFER,$);for(let oe=0;oe<G.locationSize;oe++)S(G.location+oe,he/G.locationSize,ce,j,he*Se,he/G.locationSize*oe*Se,De)}}else if(F!==void 0){let j=F[V];if(j!==void 0)switch(j.length){case 2:i.vertexAttrib2fv(G.location,j);break;case 3:i.vertexAttrib3fv(G.location,j);break;case 4:i.vertexAttrib4fv(G.location,j);break;default:i.vertexAttrib1fv(G.location,j)}}}}y()}function w(){R();for(let I in n){let N=n[I];for(let D in N){let B=N[D];for(let L in B){let z=B[L];for(let F in z)h(z[F].object),delete z[F];delete B[L]}}delete n[I]}}function v(I){if(n[I.id]===void 0)return;let N=n[I.id];for(let D in N){let B=N[D];for(let L in B){let z=B[L];for(let F in z)h(z[F].object),delete z[F];delete B[L]}}delete n[I.id]}function x(I){for(let N in n){let D=n[N];for(let B in D){let L=D[B];if(L[I.id]===void 0)continue;let z=L[I.id];for(let F in z)h(z[F].object),delete z[F];delete L[I.id]}}}function b(I){for(let N in n){let D=n[N],B=I.isInstancedMesh===!0?I.id:0,L=D[B];if(L!==void 0){for(let z in L){let F=L[z];for(let V in F)h(F[V].object),delete F[V];delete L[z]}delete D[B],Object.keys(D).length===0&&delete n[N]}}}function R(){E(),a=!0,r!==s&&(r=s,c(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:R,resetDefaultState:E,dispose:w,releaseStatesOfGeometry:v,releaseStatesOfObject:b,releaseStatesOfProgram:x,initAttributes:_,enableAttribute:g,disableUnusedAttributes:y}}function Zw(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let d=0;for(let p=0;p<h;p++)d+=c[p];t.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Jw(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let x=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){return!(x!==Un&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let b=x===cn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==On&&x!==vn&&!b&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(Te("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&Te("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&Te("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),f=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=i.getParameter(i.MAX_SAMPLES),v=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:p,maxVertexTextures:f,maxTextureSize:_,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:y,maxVaryings:S,maxFragmentUniforms:M,maxSamples:w,samples:v}}function Kw(i){let e=this,t=null,n=0,s=!1,r=!1,a=new si,o=new et,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let p=u.length!==0||d||n!==0||s;return s=d,n=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,p){let f=u.clippingPlanes,_=u.clipIntersection,g=u.clipShadows,m=i.get(u);if(!s||f===null||f.length===0||r&&!g)r?h(null):c();else{let y=r?0:n,S=y*4,M=m.clippingState||null;l.value=M,M=h(f,d,S,p);for(let w=0;w!==S;++w)M[w]=t[w];m.clippingState=M,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,p,f){let _=u!==null?u.length:0,g=null;if(_!==0){if(g=l.value,f!==!0||g===null){let m=p+_*4,y=d.matrixWorldInverse;o.getNormalMatrix(y),(g===null||g.length<m)&&(g=new Float32Array(m));for(let S=0,M=p;S!==_;++S,M+=4)a.copy(u[S]).applyMatrix4(y,o),a.normal.toArray(g,M),g[M+3]=a.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,g}}var ev=256,Qw=3,jw=20,yv=256,Mv=16,eT=3,tT=new P,nT=new xe,Eh=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Lf(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=tT}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,d=l.autoClearColor,p=l.autoClearDepth,f=l.autoClearStencil,_=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(e.background=l.getClearColor(nT));let g=new Vr(n,s,h);return g.position.copy(o),g.update(l,e),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=p,l.autoClearStencil=f,e.background=_,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(ev,wh(e))}_fromTexture(e,t){e.mapping===hi||e.mapping===Qi?this._setSize(e.image.length===0?ev:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Nf(e,!1,!1),n=Math.log2(e)-Qw;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Nf(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=iT(),this._integrationMaterial=sT());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Mv);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-eT)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(yv*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=rT());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function iT(){return bo("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${yv}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function sT(){return bo("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Mv}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function rT(){return bo("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${jw}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function aT(i){let e=new WeakMap,t=new WeakMap,n=null;function s(d,p=!1){return d==null?null:p?a(d):r(d)}function r(d){if(d&&d.isTexture){let p=d.mapping;if(p===Wr||p===Xr)if(e.has(d)){let f=e.get(d).texture;return o(f,d.mapping)}else{let f=d.image;if(f&&f.height>0){let _=new So(f.height);return _.fromEquirectangularTexture(i,d),e.set(d,_),d.addEventListener("dispose",c),o(_.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let p=d.mapping,f=p===Wr||p===Xr,_=p===hi||p===Qi;if(f||_){let g=t.get(d),m=g!==void 0?g.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==m)return n===null&&(n=new Eh(i)),g=f?n.fromEquirectangular(d,g):n.fromCubemap(d,g),g.texture.pmremVersion=d.pmremVersion,t.set(d,g),g.texture;if(g!==void 0)return g.texture;{let y=d.image;return f&&y&&y.height>0||_&&y&&l(y)?(n===null&&(n=new Eh(i)),g=f?n.fromEquirectangular(d):n.fromCubemap(d),g.texture.pmremVersion=d.pmremVersion,t.set(d,g),d.addEventListener("dispose",h),g.texture):null}}}return d}function o(d,p){return p===Wr?d.mapping=hi:p===Xr&&(d.mapping=Qi),d}function l(d){let p=0,f=6;for(let _=0;_<f;_++)d[_]!==void 0&&p++;return p===f}function c(d){let p=d.target;p.removeEventListener("dispose",c);let f=e.get(p);f!==void 0&&(e.delete(p),f.dispose())}function h(d){let p=d.target;p.removeEventListener("dispose",h);let f=t.get(p);f!==void 0&&(t.delete(p),f.dispose())}function u(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function oT(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&xn("WebGLRenderer: "+n+" extension not supported."),s}}}function lT(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(f=>delete s[f]);function o(f){l(f.target)}function l(f){f.index!==null&&e.remove(f.index);for(let g in f.attributes)e.remove(f.attributes[g]);f.removeEventListener("dispose",o),delete s[f.id],a.unregister(f);let _=r.get(f);_&&(e.remove(_),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function c(f,_){return s[_.id]!==void 0||(_.addEventListener("dispose",o),s[_.id]=new WeakRef(_),a.register(_,_.id,_),t.memory.geometries++),_}function h(f){let _=f.attributes;for(let g in _)e.update(_[g],i.ARRAY_BUFFER)}function u(f){let _=f.index,g=f.attributes.position,m=0;if(g===void 0)return;let y=_!==null?_.count:g.count-1,S=g.count>=65535?Ua:Da,M=new S(Math.ceil(y/3)*6,1),w=M.array;if(_!==null){let x=_.array;m=_.version;for(let b=0,R=0;b<y;b+=3){let E=x[b+0],I=x[b+1],N=x[b+2];w[R++]=E,w[R++]=I,w[R++]=I,w[R++]=N,w[R++]=N,w[R++]=E}}else{m=g.version;for(let x=0,b=0;x<y;x+=3){let R=x+0,E=x+1,I=x+2;w[b++]=R,w[b++]=E,w[b++]=E,w[b++]=I,w[b++]=I,w[b++]=R}}M.version=m;let v=r.get(f);v&&e.remove(v),r.set(f,M)}function d(f){let _=r.get(f);if(_){let g=f.index;g!==null&&_.version<g.version&&u(f)}else u(f);return r.get(f)}function p(){for(let f in s){let _=s[f].deref();_!==void 0&&l(_)}}return{get:c,update:h,getWireframeAttribute:d,dispose:p}}function cT(i,e,t){let n;function s(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,d){i.drawElements(n,d,r,u*a),t.update(d,n,1)}function c(u,d,p){p!==0&&(i.drawElementsInstanced(n,d,r,u*a,p),t.update(d,n,p))}function h(u,d,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,p);let _=0;for(let g=0;g<p;g++)_+=d[g];t.update(_,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function hT(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:ze("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function uT(i,e,t){let n=new WeakMap,s=new mt;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(o);if(d===void 0||d.count!==u){let R=function(){x.dispose(),n.delete(o),o.removeEventListener("dispose",R)};d!==void 0&&d.texture.dispose();let p=o.morphAttributes.position!==void 0,f=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],S=0;p===!0&&(S=1),f===!0&&(S=2),_===!0&&(S=3);let M=o.attributes.position.count*S,w=1;M>e.maxTextureSize&&(w=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);let v=new Float32Array(M*w*4*u),x=new Er(v,M,w,u);x.type=vn,x.needsUpdate=!0;let b=S*4;for(let E=0;E<u;E++){let I=g[E],N=m[E],D=y[E],B=M*w*4*E;for(let L=0;L<I.count;L++){let z=L*b;p===!0&&(s.fromBufferAttribute(I,L),v[B+z+0]=s.x,v[B+z+1]=s.y,v[B+z+2]=s.z,v[B+z+3]=0),f===!0&&(s.fromBufferAttribute(N,L),v[B+z+4]=s.x,v[B+z+5]=s.y,v[B+z+6]=s.z,v[B+z+7]=0),_===!0&&(s.fromBufferAttribute(D,L),v[B+z+8]=s.x,v[B+z+9]=s.y,v[B+z+10]=s.z,v[B+z+11]=D.itemSize===4?s.w:1)}}d={count:u,texture:x,size:new Q(M,w)},n.set(o,d),o.addEventListener("dispose",R)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let p=0;for(let _=0;_<c.length;_++)p+=c[_];let f=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",f),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function dT(i,e,t,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,u=c.geometry,d=e.get(c,u);if(r.get(d)!==h&&(e.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let p=c.skeleton;r.get(p)!==h&&(p.update(),r.set(p,h))}return d}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var fT={[cf]:"LINEAR_TONE_MAPPING",[hf]:"REINHARD_TONE_MAPPING",[uf]:"CINEON_TONE_MAPPING",[df]:"ACES_FILMIC_TONE_MAPPING",[pf]:"AGX_TONE_MAPPING",[mf]:"NEUTRAL_TONE_MAPPING",[ff]:"CUSTOM_TONE_MAPPING"};function pT(i,e,t,n,s,r){let a=new Ht(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new tt;h.setAttribute("position",new Pe([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Pe([0,2,0,0,2,0],2));let u=new Qa({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),d=new Bt(h,u),p=new Pi(-1,1,1,-1,0,1),f=null,_=null,g=!1,m,y=null,S=[],M=!1,w=performance.now();this.setSize=function(v,x){a.setSize(v,x),o!==null&&o.setSize(v,x),l!==null&&l.setSize(v,x);for(let b=0;b<S.length;b++){let R=S[b];R.setSize&&R.setSize(v,x)}},this.setEffects=function(v){S=v,M=S.length>0&&S[0].isRenderPass===!0;let x=a.width,b=a.height;S.length>0&&o===null&&(o=new Ht(x,b,{type:cn,depthBuffer:!1,stencilBuffer:!1}),l=new Ht(x,b,{type:cn,depthBuffer:!1,stencilBuffer:!1}));let R=s===!0&&S.some(E=>E.needsDepthTexture===!0);R!==(a.depthTexture!==null)&&(R===!0&&c===null&&(c=new Yi(x,b),r===!0&&(c.format=Li,c.type=js)),a.dispose(),a.depthTexture=R?c:null,a.resolveDepthBuffer=R,a.storeMultisampledDepthBuffer=R);for(let E=0;E<S.length;E++){let I=S[E];I.setSize&&I.setSize(x,b),R&&I.needsDepthTexture===!0&&I.setDepthTexture&&I.setDepthTexture(c)}},this.begin=function(v,x){if(g||v.toneMapping===Ii&&S.length===0)return!1;if(y=x,x!==null){let b=x.width,R=x.height;(a.width!==b||a.height!==R)&&this.setSize(b,R)}return M===!1&&v.setRenderTarget(a),m=v.toneMapping,v.toneMapping=Ii,!0},this.hasRenderPass=function(){return M},this.end=function(v){v.toneMapping=m,g=!0;let x=performance.now(),b=(x-w)/1e3;w=x;let R=a,E=o;for(let I=0;I<S.length;I++){let N=S[I];N.enabled!==!1&&(N.render(v,E,R,b),N.needsSwap!==!1&&(R=E,E=E===o?l:o))}if(f!==v.outputColorSpace||_!==v.toneMapping){f=v.outputColorSpace,_=v.toneMapping,u.defines={},ut.getTransfer(f)===Tt&&(u.defines.SRGB_TRANSFER="");let I=fT[_];I&&(u.defines[I]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=R.texture,v.setRenderTarget(y),v.render(d,p),y=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var Sv=new Yt,bv=new Yi(1,1),wv=new ka(1),Tv=new Er,Av=new Rr,Ev=new Ws,tv=[],nv=[],iv=new Float32Array(16),sv=new Float32Array(9),rv=new Float32Array(4);function wo(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=tv[s];if(r===void 0&&(r=new Float32Array(s),tv[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function hn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function un(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Df(i,e){let t=nv[e];t===void 0&&(t=new Int32Array(e),nv[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function mT(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function gT(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(hn(t,e))return;i.uniform2fv(this.addr,e),un(t,e)}}function xT(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(hn(t,e))return;i.uniform3fv(this.addr,e),un(t,e)}}function _T(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(hn(t,e))return;i.uniform4fv(this.addr,e),un(t,e)}}function vT(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(hn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),un(t,e)}else{if(hn(t,n))return;rv.set(n),i.uniformMatrix2fv(this.addr,!1,rv),un(t,n)}}function yT(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(hn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),un(t,e)}else{if(hn(t,n))return;sv.set(n),i.uniformMatrix3fv(this.addr,!1,sv),un(t,n)}}function MT(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(hn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),un(t,e)}else{if(hn(t,n))return;iv.set(n),i.uniformMatrix4fv(this.addr,!1,iv),un(t,n)}}function ST(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function bT(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(hn(t,e))return;i.uniform2iv(this.addr,e),un(t,e)}}function wT(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(hn(t,e))return;i.uniform3iv(this.addr,e),un(t,e)}}function TT(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(hn(t,e))return;i.uniform4iv(this.addr,e),un(t,e)}}function AT(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function ET(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(hn(t,e))return;i.uniform2uiv(this.addr,e),un(t,e)}}function RT(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(hn(t,e))return;i.uniform3uiv(this.addr,e),un(t,e)}}function CT(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(hn(t,e))return;i.uniform4uiv(this.addr,e),un(t,e)}}function Uf(i){return i.version===0&&(i.compareFunction=Af,i.needsUpdate=!0),i}function PT(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Uf(bv):r=Sv,t.setTexture2D(e||r,s)}function IT(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Av,s)}function LT(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Uf(wv):r=Ev,t.setTextureCube(e||r,s)}function NT(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Tv,s)}function DT(i){switch(i){case 5126:return mT;case 35664:return gT;case 35665:return xT;case 35666:return _T;case 35674:return vT;case 35675:return yT;case 35676:return MT;case 5124:case 35670:return ST;case 35667:case 35671:return bT;case 35668:case 35672:return wT;case 35669:case 35673:return TT;case 5125:return AT;case 36294:return ET;case 36295:return RT;case 36296:return CT;case 35678:case 36198:case 36298:case 36306:case 35682:return PT;case 35679:case 36299:case 36307:return IT;case 35680:case 36300:case 36308:case 36293:return LT;case 36289:case 36303:case 36311:case 36292:return NT}}function UT(i,e){i.uniform1fv(this.addr,e)}function FT(i,e){let t=wo(e,this.size,2);i.uniform2fv(this.addr,t)}function OT(i,e){let t=wo(e,this.size,3);i.uniform3fv(this.addr,t)}function BT(i,e){let t=wo(e,this.size,4);i.uniform4fv(this.addr,t)}function zT(i,e){let t=wo(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function kT(i,e){let t=wo(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function VT(i,e){let t=wo(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function GT(i,e){i.uniform1iv(this.addr,e)}function HT(i,e){i.uniform2iv(this.addr,e)}function WT(i,e){i.uniform3iv(this.addr,e)}function XT(i,e){i.uniform4iv(this.addr,e)}function qT(i,e){i.uniform1uiv(this.addr,e)}function $T(i,e){i.uniform2uiv(this.addr,e)}function YT(i,e){i.uniform3uiv(this.addr,e)}function ZT(i,e){i.uniform4uiv(this.addr,e)}function JT(i,e,t){let n=this.cache,s=e.length,r=Df(t,s);hn(n,r)||(i.uniform1iv(this.addr,r),un(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Uf(bv):a=Sv;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function KT(i,e,t){let n=this.cache,s=e.length,r=Df(t,s);hn(n,r)||(i.uniform1iv(this.addr,r),un(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Av,r[a])}function QT(i,e,t){let n=this.cache,s=e.length,r=Df(t,s);hn(n,r)||(i.uniform1iv(this.addr,r),un(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Uf(wv):a=Ev;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function jT(i,e,t){let n=this.cache,s=e.length,r=Df(t,s);hn(n,r)||(i.uniform1iv(this.addr,r),un(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Tv,r[a])}function e2(i){switch(i){case 5126:return UT;case 35664:return FT;case 35665:return OT;case 35666:return BT;case 35674:return zT;case 35675:return kT;case 35676:return VT;case 5124:case 35670:return GT;case 35667:case 35671:return HT;case 35668:case 35672:return WT;case 35669:case 35673:return XT;case 5125:return qT;case 36294:return $T;case 36295:return YT;case 36296:return ZT;case 35678:case 36198:case 36298:case 36306:case 35682:return JT;case 35679:case 36299:case 36307:return KT;case 35680:case 36300:case 36308:case 36293:return QT;case 36289:case 36303:case 36311:case 36292:return jT}}var n0=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=DT(t.type)}},i0=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=e2(t.type)}},s0=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},jm=/(\w+)(\])?(\[|\.)?/g;function av(i,e){i.seq.push(e),i.map[e.id]=e}function t2(i,e,t){let n=i.name,s=n.length;for(jm.lastIndex=0;;){let r=jm.exec(n),a=jm.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){av(t,c===void 0?new n0(o,i,e):new i0(o,i,e));break}else{let u=t.map[o];u===void 0&&(u=new s0(o),av(t,u)),t=u}}}var Mo=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);t2(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function ov(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var n2=37297,i2=0;function s2(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var lv=new et;function r2(i){ut._getMatrix(lv,ut.workingColorSpace,i);let e=`mat3( ${lv.elements.map(t=>t.toFixed(4))} )`;switch(ut.getTransfer(i)){case Pa:return[e,"LinearTransferOETF"];case Tt:return[e,"sRGBTransferOETF"];default:return Te("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function cv(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+s2(i.getShaderSource(e),o)}else return r}function a2(i,e){let t=r2(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var o2={[cf]:"Linear",[hf]:"Reinhard",[uf]:"Cineon",[df]:"ACESFilmic",[pf]:"AgX",[mf]:"Neutral",[ff]:"Custom"};function l2(i,e){let t=o2[e];return t===void 0?(Te("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var If=new P;function c2(){ut.getLuminanceCoefficients(If);let i=If.x.toFixed(4),e=If.y.toFixed(4),t=If.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function h2(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ah).join(`
`)}function u2(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function d2(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Ah(i){return i!==""}function hv(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function uv(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var f2=/^[ \t]*#include +<([\w\d./]+)>/gm;function r0(i){return i.replace(f2,p2)}function p2(i,e){let t=rt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return r0(t)}var m2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function dv(i){return i.replace(m2,g2)}function g2(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function fv(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var x2={[co]:"SHADOWMAP_TYPE_PCF",[Gr]:"SHADOWMAP_TYPE_VSM"};function _2(i){return x2[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var v2={[Qi]:"ENVMAP_MODE_REFRACTION"};function y2(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":v2[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var M2={[ho]:"ENVMAP_BLENDING_MULTIPLY",[Pm]:"ENVMAP_BLENDING_MIX",[Im]:"ENVMAP_BLENDING_ADD"};function S2(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":M2[i.combine]||"ENVMAP_BLENDING_NONE"}function b2(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=_2(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=y2(t),u=S2(t),d=h2(t),p=u2(r),f=s.createProgram(),_,g,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Ah).join(`
`),_.length>0&&(_+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Ah).join(`
`),g.length>0&&(g+=`
`)):(_=[fv(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ah).join(`
`),g=[fv(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ii?"#define TONE_MAPPING":"",t.toneMapping!==Ii?rt.tonemapping_pars_fragment:"",t.toneMapping!==Ii?l2("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",rt.colorspace_pars_fragment,a2("linearToOutputTexel",t.outputColorSpace),c2(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ah).join(`
`)),a=r0(a),a=hv(a,t),a=uv(a,t),o=r0(o),o=hv(o,t),o=uv(o,t),a=dv(a),o=dv(o),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,_=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,g=["#define varying in",t.glslVersion===Ef?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Ef?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let y=m+_+a,S=m+g+o,M=ov(s,s.VERTEX_SHADER,y),w=ov(s,s.FRAGMENT_SHADER,S);s.attachShader(f,M),s.attachShader(f,w),t.index0AttributeName!==void 0?s.bindAttribLocation(f,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(f,0,"position"),s.linkProgram(f);function v(E){if(i.debug.checkShaderErrors){let I=s.getProgramInfoLog(f)||"",N=s.getShaderInfoLog(M)||"",D=s.getShaderInfoLog(w)||"",B=I.trim(),L=N.trim(),z=D.trim(),F=!0,V=!0;if(s.getProgramParameter(f,s.LINK_STATUS)===!1)if(F=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,f,M,w);else{let G=cv(s,M,"vertex"),q=cv(s,w,"fragment");ze("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(f,s.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+B+`
`+G+`
`+q)}else B!==""?Te("WebGLProgram: Program Info Log:",B):(L===""||z==="")&&(V=!1);V&&(E.diagnostics={runnable:F,programLog:B,vertexShader:{log:L,prefix:_},fragmentShader:{log:z,prefix:g}})}s.deleteShader(M),s.deleteShader(w),x=new Mo(s,f),b=d2(s,f)}let x;this.getUniforms=function(){return x===void 0&&v(this),x};let b;this.getAttributes=function(){return b===void 0&&v(this),b};let R=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=s.getProgramParameter(f,n2)),R},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(f),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=i2++,this.cacheKey=e,this.usedTimes=1,this.program=f,this.vertexShader=M,this.fragmentShader=w,this}var w2=0,a0=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new o0(e),t.set(e,n)),n}},o0=class{constructor(e){this.id=w2++,this.code=e,this.usedTimes=0}};function T2(i){return i===ys||i===_o||i===vo}function A2(i,e,t,n,s,r){let a=new Cr,o=new a0,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(x){return l.add(x),x===0?"uv":`uv${x}`}function f(x,b,R,E,I,N){let D=E.fog,B=I.geometry,L=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?E.environment:null,z=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,F=e.get(x.envMap||L,z),V=d[x.type],G=n.precision;x.precision!==null&&(G=n.getMaxPrecision(x.precision),G!==x.precision&&Te("WebGLProgram.getParameters:",x.precision,"not supported, using",G,"instead."));let q=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,j=q!==void 0?q.length:0,he=0;B.morphAttributes.position!==void 0&&(he=1),B.morphAttributes.normal!==void 0&&(he=2),B.morphAttributes.color!==void 0&&(he=3);let Le,$,ce,Se;if(V){let Ee=Ni[V];Le=Ee.vertexShader,$=Ee.fragmentShader}else{Le=x.vertexShader,$=x.fragmentShader;let Ee=o.getVertexShaderStage(x),at=o.getFragmentShaderStage(x);o.update(x,Ee,at),ce=Ee.id,Se=at.id}let De=i.getRenderTarget(),oe=i.state.buffers.depth.getReversed(),Ge=I.isInstancedMesh===!0,It=I.isBatchedMesh===!0,$e=!!x.map,ot=!!x.matcap,xt=!!F,te=xt&&F.isPMREMTexture===!0,me=!!x.aoMap,de=!!x.lightMap,Ne=!!x.bumpMap&&x.wireframe===!1,be=!!x.normalMap,nt=!!x.displacementMap,He=!!x.emissiveMap,lt=!!x.metalnessMap,dt=!!x.roughnessMap,bt=x.anisotropy>0,k=x.clearcoat>0,tn=x.diffuseRoughness>0,ct=x.dispersion>0,Dt=x.retroreflectivity>0,fe=x.iridescence>0,Wt=x.sheen>0,Ye=x.transmission>0,je=bt&&!!x.anisotropyMap,C=k&&!!x.clearcoatMap,T=k&&!!x.clearcoatNormalMap,H=k&&!!x.clearcoatRoughnessMap,se=tn&&!!x.diffuseRoughnessMap,ee=fe&&!!x.iridescenceMap,pe=fe&&!!x.iridescenceThicknessMap,ve=Wt&&!!x.sheenColorMap,J=Wt&&!!x.sheenRoughnessMap,K=!!x.specularMap,ge=!!x.specularColorMap,Fe=!!x.specularIntensityMap,U=Ye&&!!x.transmissionMap,Z=Ye&&!!x.thicknessMap,re=!!x.gradientMap,ue=!!x.alphaMap,we=x.alphaTest>0,Ae=!!x.alphaHash,Je=!!x.extensions,ae=Ii;x.toneMapped&&(De===null||De.isXRRenderTarget===!0)&&(ae=i.toneMapping);let st=te?F.isCompressedCubeTexture?F.image[0].mipmaps:F.mipmaps:null,Ve={shaderID:V,shaderType:x.type,shaderName:x.name,vertexShader:Le,fragmentShader:$,defines:x.defines,customVertexShaderID:ce,customFragmentShaderID:Se,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:G,batching:It,batchingColor:It&&I._colorsTexture!==null,instancing:Ge,instancingColor:Ge&&I.instanceColor!==null,instancingMorph:Ge&&I.morphTexture!==null,outputColorSpace:De===null?i.outputColorSpace:De.isXRRenderTarget===!0?De.texture.colorSpace:ut.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:$e,matcap:ot,envMap:xt,envMapMode:xt&&F.mapping,envMapPMREM:te,envMapMaxLod:te?st.length-1:null,envMapSize:te?st[0].width:null,aoMap:me,lightMap:de,bumpMap:Ne,normalMap:be,displacementMap:nt,emissiveMap:He,normalMapObjectSpace:be&&x.normalMapType===Om,normalMapTangentSpace:be&&x.normalMapType===ji,packedNormalMap:be&&x.normalMapType===ji&&T2(x.normalMap.format),metalnessMap:lt,roughnessMap:dt,anisotropy:bt,anisotropyMap:je,clearcoat:k,clearcoatMap:C,clearcoatNormalMap:T,clearcoatRoughnessMap:H,diffuseRoughness:tn,diffuseRoughnessMap:se,dispersion:ct,retroreflection:Dt,iridescence:fe,iridescenceMap:ee,iridescenceThicknessMap:pe,sheen:Wt,sheenColorMap:ve,sheenRoughnessMap:J,specularMap:K,specularColorMap:ge,specularIntensityMap:Fe,transmission:Ye,transmissionMap:U,thicknessMap:Z,gradientMap:re,opaque:x.transparent===!1&&x.blending===Hr&&x.alphaToCoverage===!1,alphaMap:ue,alphaTest:we,alphaHash:Ae,combine:x.combine,mapUv:$e&&p(x.map.channel),aoMapUv:me&&p(x.aoMap.channel),lightMapUv:de&&p(x.lightMap.channel),bumpMapUv:Ne&&p(x.bumpMap.channel),normalMapUv:be&&p(x.normalMap.channel),displacementMapUv:nt&&p(x.displacementMap.channel),emissiveMapUv:He&&p(x.emissiveMap.channel),metalnessMapUv:lt&&p(x.metalnessMap.channel),roughnessMapUv:dt&&p(x.roughnessMap.channel),anisotropyMapUv:je&&p(x.anisotropyMap.channel),clearcoatMapUv:C&&p(x.clearcoatMap.channel),clearcoatNormalMapUv:T&&p(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:H&&p(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:se&&p(x.diffuseRoughnessMap.channel),iridescenceMapUv:ee&&p(x.iridescenceMap.channel),iridescenceThicknessMapUv:pe&&p(x.iridescenceThicknessMap.channel),sheenColorMapUv:ve&&p(x.sheenColorMap.channel),sheenRoughnessMapUv:J&&p(x.sheenRoughnessMap.channel),specularMapUv:K&&p(x.specularMap.channel),specularColorMapUv:ge&&p(x.specularColorMap.channel),specularIntensityMapUv:Fe&&p(x.specularIntensityMap.channel),transmissionMapUv:U&&p(x.transmissionMap.channel),thicknessMapUv:Z&&p(x.thicknessMap.channel),alphaMapUv:ue&&p(x.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(be||bt),vertexNormals:!!B.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!B.attributes.uv&&($e||ue),fog:!!D,useFog:x.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||B.attributes.normal===void 0&&be===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:oe,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:B.attributes.position!==void 0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:j,morphTextureStride:he,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbeGrids:N.filter(Ee=>Ee.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:ae,decodeVideoTexture:$e&&x.map.isVideoTexture===!0&&ut.getTransfer(x.map.colorSpace)===Tt,decodeVideoTextureEmissive:He&&x.emissiveMap.isVideoTexture===!0&&ut.getTransfer(x.emissiveMap.colorSpace)===Tt,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Kn,flipSided:x.side===Rn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Je&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Je&&x.extensions.multiDraw===!0||It)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Ve.vertexUv1s=l.has(1),Ve.vertexUv2s=l.has(2),Ve.vertexUv3s=l.has(3),l.clear(),Ve}function _(x){let b=[];if(x.shaderID?b.push(x.shaderID):(b.push(x.customVertexShaderID),b.push(x.customFragmentShaderID)),x.defines!==void 0)for(let R in x.defines)b.push(R),b.push(x.defines[R]);return x.isRawShaderMaterial===!1&&(g(b,x),m(b,x)),b.push(x.customProgramCacheKey),b.join()}function g(x,b){x.push(b.precision),x.push(b.outputColorSpace),x.push(b.envMapMode),x.push(b.envMapPMREM),x.push(b.envMapMaxLod),x.push(b.envMapSize),x.push(b.mapUv),x.push(b.alphaMapUv),x.push(b.lightMapUv),x.push(b.aoMapUv),x.push(b.bumpMapUv),x.push(b.normalMapUv),x.push(b.displacementMapUv),x.push(b.emissiveMapUv),x.push(b.metalnessMapUv),x.push(b.roughnessMapUv),x.push(b.anisotropyMapUv),x.push(b.clearcoatMapUv),x.push(b.clearcoatNormalMapUv),x.push(b.clearcoatRoughnessMapUv),x.push(b.diffuseRoughnessMapUv),x.push(b.iridescenceMapUv),x.push(b.iridescenceThicknessMapUv),x.push(b.sheenColorMapUv),x.push(b.sheenRoughnessMapUv),x.push(b.specularMapUv),x.push(b.specularColorMapUv),x.push(b.specularIntensityMapUv),x.push(b.transmissionMapUv),x.push(b.thicknessMapUv),x.push(b.combine),x.push(b.fogExp2),x.push(b.sizeAttenuation),x.push(b.morphTargetsCount),x.push(b.numSunLights),x.push(b.numDirLights),x.push(b.numPointLights),x.push(b.numSpotLights),x.push(b.numSpotLightMaps),x.push(b.numHemiLights),x.push(b.numRectAreaLights),x.push(b.numSunLightShadows),x.push(b.numDirLightShadows),x.push(b.numPointLightShadows),x.push(b.numSpotLightShadows),x.push(b.numSpotLightShadowsWithMaps),x.push(b.numLightProbeGrids),x.push(b.shadowMapType),x.push(b.toneMapping),x.push(b.numClippingPlanes),x.push(b.numClipIntersection),x.push(b.depthPacking)}function m(x,b){a.disableAll(),b.instancing&&a.enable(0),b.instancingColor&&a.enable(1),b.instancingMorph&&a.enable(2),b.matcap&&a.enable(3),b.envMap&&a.enable(4),b.normalMapObjectSpace&&a.enable(5),b.normalMapTangentSpace&&a.enable(6),b.clearcoat&&a.enable(7),b.iridescence&&a.enable(8),b.alphaTest&&a.enable(9),b.vertexColors&&a.enable(10),b.vertexAlphas&&a.enable(11),b.vertexUv1s&&a.enable(12),b.vertexUv2s&&a.enable(13),b.vertexUv3s&&a.enable(14),b.vertexTangents&&a.enable(15),b.anisotropy&&a.enable(16),b.alphaHash&&a.enable(17),b.batching&&a.enable(18),b.dispersion&&a.enable(19),b.retroreflection&&a.enable(24),b.diffuseRoughness&&a.enable(25),b.batchingColor&&a.enable(20),b.gradientMap&&a.enable(21),b.packedNormalMap&&a.enable(22),b.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),b.numLightProbeGrids>0&&a.enable(22),b.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function y(x){let b=d[x.type],R;if(b){let E=Ni[b];R=yo.clone(E.uniforms)}else R=x.uniforms;return R}function S(x,b){let R=h.get(b);return R!==void 0?++R.usedTimes:(R=new b2(i,b,x,s),c.push(R),h.set(b,R)),R}function M(x){if(--x.usedTimes===0){let b=c.indexOf(x);c[b]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function w(x){o.remove(x)}function v(){o.dispose()}return{getParameters:f,getProgramCacheKey:_,getUniforms:y,acquireProgram:S,releaseProgram:M,releaseShaderCache:w,programs:c,dispose:v}}function E2(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function R2(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function pv(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function mv(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(d){let p=0;return d.isInstancedMesh&&(p+=2),d.isSkinnedMesh&&(p+=1),p}function o(d,p,f,_,g,m){let y=i[e];return y===void 0?(y={id:d.id,object:d,geometry:p,material:f,materialVariant:a(d),groupOrder:_,renderOrder:d.renderOrder,z:g,group:m},i[e]=y):(y.id=d.id,y.object=d,y.geometry=p,y.material=f,y.materialVariant=a(d),y.groupOrder=_,y.renderOrder=d.renderOrder,y.z=g,y.group=m),e++,y}function l(d,p,f,_,g,m,y){y.reversedDepth===!0&&(g=-g);let S=o(d,p,f,_,g,m);f.transmission>0?n.push(S):f.transparent===!0?s.push(S):t.push(S)}function c(d,p,f,_,g,m){let y=o(d,p,f,_,g,m);f.transmission>0?n.unshift(y):f.transparent===!0?s.unshift(y):t.unshift(y)}function h(d,p){t.length>1&&t.sort(d||R2),n.length>1&&n.sort(p||pv),s.length>1&&s.sort(p||pv)}function u(){for(let d=e,p=i.length;d<p;d++){let f=i[d];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function C2(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new mv,i.set(n,[a])):s>=r.length?(a=new mv,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function P2(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new P,color:new xe};break;case"SpotLight":t={position:new P,direction:new P,color:new xe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new P,color:new xe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new P,skyColor:new xe,groundColor:new xe};break;case"RectAreaLight":t={color:new xe,position:new P,halfWidth:new P,halfHeight:new P};break}return i[e.id]=t,t}}}function I2(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Q};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Q};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Q,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var L2=0;function N2(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function D2(i){let e=new P2,t=I2(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new P,r=new Ke,a=new Ke;function o(c){let h=0,u=0,d=0,p=0,f=0,_=0,g=0,m=0,y=0,S=0,M=0,w=0,v=0,x=0,b=0,R=0;c.sort(N2);for(let I=0,N=c.length;I<N;I++){let D=c[I],B=D.color,L=D.intensity,z=D.distance,F=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===ys?F=D.shadow.map.texture:F=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)h+=B.r*L,u+=B.g*L,d+=B.b*L;else if(D.isSunLight){let V=e.get(D);if(V.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let G=D.shadow,q=t.get(D);q.shadowIntensity=G.intensity,q.shadowBias=G.bias,q.shadowNormalBias=G.normalBias,q.shadowRadius=G.radius,q.shadowMapSize.copy(G.mapSize).multiply(G.getFrameExtents()),n.sunShadow[f]=q,n.sunShadowMap[f]=F;let j=G.getViewportCount();for(let he=0;he<j;he++)n.sunShadowMatrix[_+he]=G.getMatrix(he),n.sunShadowCascade[_+he]=G._cascadeData[he];_+=j,f++}n.sun[p]=V,p++}else if(D.isDirectionalLight){let V=e.get(D);if(V.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let G=D.shadow,q=t.get(D);q.shadowIntensity=G.intensity,q.shadowBias=G.bias,q.shadowNormalBias=G.normalBias,q.shadowRadius=G.radius,q.shadowMapSize=G.mapSize,n.directionalShadow[g]=q,n.directionalShadowMap[g]=F,n.directionalShadowMatrix[g]=D.shadow.matrix,w++}n.directional[g]=V,g++}else if(D.isSpotLight){let V=e.get(D);V.position.setFromMatrixPosition(D.matrixWorld),V.color.copy(B).multiplyScalar(L),V.distance=z,V.coneCos=Math.cos(D.angle),V.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),V.decay=D.decay,n.spot[y]=V;let G=D.shadow;if(D.map&&(n.spotLightMap[b]=D.map,b++,G.updateMatrices(D),D.castShadow&&R++),n.spotLightMatrix[y]=G.matrix,D.castShadow){let q=t.get(D);q.shadowIntensity=G.intensity,q.shadowBias=G.bias,q.shadowNormalBias=G.normalBias,q.shadowRadius=G.radius,q.shadowMapSize=G.mapSize,n.spotShadow[y]=q,n.spotShadowMap[y]=F,x++}y++}else if(D.isRectAreaLight){let V=e.get(D);V.color.copy(B).multiplyScalar(L),V.halfWidth.set(D.width*.5,0,0),V.halfHeight.set(0,D.height*.5,0),n.rectArea[S]=V,S++}else if(D.isPointLight){let V=e.get(D);if(V.color.copy(D.color).multiplyScalar(D.intensity),V.distance=D.distance,V.decay=D.decay,D.castShadow){let G=D.shadow,q=t.get(D);q.shadowIntensity=G.intensity,q.shadowBias=G.bias,q.shadowNormalBias=G.normalBias,q.shadowRadius=G.radius,q.shadowMapSize=G.mapSize,q.shadowCameraNear=G.camera.near,q.shadowCameraFar=G.camera.far,n.pointShadow[m]=q,n.pointShadowMap[m]=F,n.pointShadowMatrix[m]=D.shadow.matrix,v++}n.point[m]=V,m++}else if(D.isHemisphereLight){let V=e.get(D);V.skyColor.copy(D.color).multiplyScalar(L),V.groundColor.copy(D.groundColor).multiplyScalar(L),n.hemi[M]=V,M++}}S>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Re.LTC_FLOAT_1,n.rectAreaLTC2=Re.LTC_FLOAT_2):(n.rectAreaLTC1=Re.LTC_HALF_1,n.rectAreaLTC2=Re.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let E=n.hash;(E.sunLength!==p||E.directionalLength!==g||E.pointLength!==m||E.spotLength!==y||E.rectAreaLength!==S||E.hemiLength!==M||E.numSunShadows!==f||E.numDirectionalShadows!==w||E.numPointShadows!==v||E.numSpotShadows!==x||E.numSpotMaps!==b)&&(n.sun.length=p,n.directional.length=g,n.spot.length=y,n.rectArea.length=S,n.point.length=m,n.hemi.length=M,n.sunShadow.length=f,n.sunShadowMap.length=f,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.directionalShadowMatrix.length=w,n.pointShadow.length=v,n.pointShadowMap.length=v,n.pointShadowMatrix.length=v,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+b-R,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=R,E.sunLength=p,E.directionalLength=g,E.pointLength=m,E.spotLength=y,E.rectAreaLength=S,E.hemiLength=M,E.numSunShadows=f,E.numDirectionalShadows=w,E.numPointShadows=v,E.numSpotShadows=x,E.numSpotMaps=b,n.version=L2++)}function l(c,h){let u=0,d=0,p=0,f=0,_=0,g=0,m=h.matrixWorldInverse;for(let y=0,S=c.length;y<S;y++){let M=c[y];if(M.isSunLight){let w=n.sun[u];w.direction.setFromMatrixPosition(M.matrixWorld),w.direction.transformDirection(m),u++}else if(M.isDirectionalLight){let w=n.directional[d];w.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(m),d++}else if(M.isSpotLight){let w=n.spot[f];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(m),w.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(m),f++}else if(M.isRectAreaLight){let w=n.rectArea[_];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(m),a.identity(),r.copy(M.matrixWorld),r.premultiply(m),a.extractRotation(r),w.halfWidth.set(M.width*.5,0,0),w.halfHeight.set(0,M.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),_++}else if(M.isPointLight){let w=n.point[p];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(m),p++}else if(M.isHemisphereLight){let w=n.hemi[g];w.direction.setFromMatrixPosition(M.matrixWorld),w.direction.transformDirection(m),g++}}}return{setup:o,setupView:l,state:n}}function gv(i){let e=new D2(i),t=[],n=[],s=[];function r(u){h.camera=u,t.length=0,n.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):t.push(u)}function o(u){n.push(u)}function l(){e.setup(t),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){e.setupView(t,u)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function U2(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new gv(i),e.set(s,[o])):r>=a.length?(o=new gv(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var F2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,O2=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,B2=[new P(1,0,0),new P(-1,0,0),new P(0,1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1)],z2=[new P(0,-1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1),new P(0,-1,0),new P(0,-1,0)],xv=new Ke,Th=new P,e0=new P;function k2(i,e,t){let n=new $i,s=new Q,r=new Q,a=new mt,o=new eo,l=new to,c={},h=t.maxTextureSize,u={[vs]:Rn,[Rn]:vs,[Kn]:Kn},d=new Kt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Q},radius:{value:4}},vertexShader:F2,fragmentShader:O2}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let f=new tt;f.setAttribute("position",new Nt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Bt(f,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=co;let m=this.type;this.render=function(v,x,b){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||v.length===0)return;this.type===um&&(Te("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=co);let R=i.getRenderTarget(),E=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),N=i.state;N.setBlending(Js),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let D=m!==this.type;D&&x.traverse(function(B){B.material&&(Array.isArray(B.material)?B.material.forEach(L=>L.needsUpdate=!0):B.material.needsUpdate=!0)});for(let B=0,L=v.length;B<L;B++){let z=v[B],F=z.shadow;if(F===void 0){Te("WebGLShadowMap:",z,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;s.copy(F.mapSize);let V=F.getFrameExtents();s.multiply(V),r.copy(F.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/V.x),s.x=r.x*V.x,F.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/V.y),s.y=r.y*V.y,F.mapSize.y=r.y));let G=i.state.buffers.depth.getReversed();if(F.camera._reversedDepth=G,F.map===null||D===!0){if(F.map!==null&&(F.map.depthTexture!==null&&(F.map.depthTexture.dispose(),F.map.depthTexture=null),F.map.dispose()),this.type===Gr){if(z.isPointLight){Te("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}F.map=new Ht(s.x,s.y,{format:ys,type:cn,minFilter:Ot,magFilter:Ot,generateMipmaps:!1}),F.map.texture.name=z.name+".shadowMap",F.map.depthTexture=new Yi(s.x,s.y,vn),F.map.depthTexture.name=z.name+".shadowMapDepth",F.map.depthTexture.format=Ei,F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=Et,F.map.depthTexture.magFilter=Et}else z.isPointLight?(F.map=new So(s.x),F.map.depthTexture=new ka(s.x,Qn)):(F.map=new Ht(s.x,s.y),F.map.depthTexture=new Yi(s.x,s.y,Qn)),F.map.depthTexture.name=z.name+".shadowMap",F.map.depthTexture.format=Ei,this.type===co?(F.map.depthTexture.compareFunction=G?Tf:wf,F.map.depthTexture.minFilter=Ot,F.map.depthTexture.magFilter=Ot):(F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=Et,F.map.depthTexture.magFilter=Et);F.camera.updateProjectionMatrix()}F.map.isWebGLCubeRenderTarget!==!0&&(F.map.width!==s.x||F.map.height!==s.y)&&F.map.setSize(s.x,s.y);let q=F.map.isWebGLCubeRenderTarget?6:F.getViewportCount();z.isPointLight!==!0&&F.updateMatrices(z,b);let j=(F.camera.layers.mask&4294967294)!==0?F.camera.layers:b.layers;for(let he=0;he<q;he++){let Le=F.getCamera(he);if(z.isPointLight){let $=F.camera,ce=F.matrix,Se=z.distance||$.far;Se!==$.far&&($.far=Se,$.updateProjectionMatrix()),Th.setFromMatrixPosition(z.matrixWorld),$.position.copy(Th),e0.copy($.position),e0.add(B2[he]),$.up.copy(z2[he]),$.lookAt(e0),$.updateMatrixWorld(),ce.makeTranslation(-Th.x,-Th.y,-Th.z),xv.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),F._frustum.setFromProjectionMatrix(xv,$.coordinateSystem,$.reversedDepth)}if(F.map.isWebGLCubeRenderTarget)i.setRenderTarget(F.map,he),i.clear();else{he===0&&(i.setRenderTarget(F.map),i.clear());let $=F.getViewport(he);a.set(r.x*$.x,r.y*$.y,r.x*$.z,r.y*$.w),N.viewport(a)}n=F.getFrustum(he),M(x,b,Le,z,j,this.type)}F.isPointLightShadow!==!0&&this.type===Gr&&y(F,b),F.needsUpdate=!1}m=this.type,g.needsUpdate=!1,i.setRenderTarget(R,E,I)};function y(v,x){let b=e.update(_);d.defines.VSM_SAMPLES!==v.blurSamples&&(d.defines.VSM_SAMPLES=v.blurSamples,p.defines.VSM_SAMPLES=v.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),v.mapPass===null?v.mapPass=new Ht(s.x,s.y,{format:ys,type:cn}):(v.mapPass.width!==v.map.width||v.mapPass.height!==v.map.height)&&v.mapPass.setSize(v.map.width,v.map.height),d.uniforms.shadow_pass.value=v.map.depthTexture,d.uniforms.resolution.value.set(v.map.width,v.map.height),d.uniforms.radius.value=v.radius,i.setRenderTarget(v.mapPass),i.clear(),i.renderBufferDirect(x,null,b,d,_,null),p.uniforms.shadow_pass.value=v.mapPass.texture,p.uniforms.resolution.value.set(v.map.width,v.map.height),p.uniforms.radius.value=v.radius,i.setRenderTarget(v.map),i.clear(),i.renderBufferDirect(x,null,b,p,_,null)}function S(v,x,b,R){let E=null,I=b.isPointLight===!0?v.customDistanceMaterial:v.customDepthMaterial;if(I!==void 0)E=I;else if(E=b.isPointLight===!0?l:o,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let N=E.uuid,D=x.uuid,B=c[N];B===void 0&&(B={},c[N]=B);let L=B[D];L===void 0&&(L=E.clone(),B[D]=L,x.addEventListener("dispose",w)),E=L}if(E.visible=x.visible,E.wireframe=x.wireframe,R===Gr?E.side=x.shadowSide!==null?x.shadowSide:x.side:E.side=x.shadowSide!==null?x.shadowSide:u[x.side],E.alphaMap=x.alphaMap,E.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,E.map=x.map,E.clipShadows=x.clipShadows,E.clippingPlanes=x.clippingPlanes,E.clipIntersection=x.clipIntersection,E.displacementMap=x.displacementMap,E.displacementScale=x.displacementScale,E.displacementBias=x.displacementBias,E.wireframeLinewidth=x.wireframeLinewidth,E.linewidth=x.linewidth,b.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let N=i.properties.get(E);N.light=b}return E}function M(v,x,b,R,E,I){if(v.visible===!1)return;if(v.layers.test(E)&&(v.isMesh||v.isLine||v.isPoints)&&(v.castShadow||v.receiveShadow&&I===Gr)&&(!v.frustumCulled||v.intersectsFrustum(n))){v.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,v.matrixWorld);let B=e.update(v),L=v.material;if(Array.isArray(L)){let z=B.groups;for(let F=0,V=z.length;F<V;F++){let G=z[F],q=L[G.materialIndex];if(q&&q.visible){let j=S(v,q,R,I);v.onBeforeShadow(i,v,x,b,B,j,G),i.renderBufferDirect(b,null,B,j,v,G),v.onAfterShadow(i,v,x,b,B,j,G)}}}else if(L.visible){let z=S(v,L,R,I);v.onBeforeShadow(i,v,x,b,B,z,null),i.renderBufferDirect(b,null,B,z,v,null),v.onAfterShadow(i,v,x,b,B,z,null)}}let D=v.children;for(let B=0,L=D.length;B<L;B++)M(D[B],x,b,R,E,I)}function w(v){v.target.removeEventListener("dispose",w);for(let b in c){let R=c[b],E=v.target.uuid;E in R&&(R[E].dispose(),delete R[E])}}}function V2(i,e){function t(){let U=!1,Z=new mt,re=null,ue=new mt(0,0,0,0);return{setMask:function(we){re!==we&&!U&&(i.colorMask(we,we,we,we),re=we)},setLocked:function(we){U=we},setClear:function(we,Ae,Je,ae,st){st===!0&&(we*=ae,Ae*=ae,Je*=ae),Z.set(we,Ae,Je,ae),ue.equals(Z)===!1&&(i.clearColor(we,Ae,Je,ae),ue.copy(Z))},reset:function(){U=!1,re=null,ue.set(-1,0,0,0)}}}function n(){let U=!1,Z=!1,re=null,ue=null,we=null;return{setReversed:function(Ae){if(Z!==Ae){let Je=e.get("EXT_clip_control");Ae?Je.clipControlEXT(Je.LOWER_LEFT_EXT,Je.ZERO_TO_ONE_EXT):Je.clipControlEXT(Je.LOWER_LEFT_EXT,Je.NEGATIVE_ONE_TO_ONE_EXT),Z=Ae;let ae=we;we=null,this.setClear(ae)}},getReversed:function(){return Z},setTest:function(Ae){Ae?oe(i.DEPTH_TEST):Ge(i.DEPTH_TEST)},setMask:function(Ae){re!==Ae&&!U&&(i.depthMask(Ae),re=Ae)},setFunc:function(Ae){if(Z&&(Ae=z_[Ae]),ue!==Ae){switch(Ae){case Sl:i.depthFunc(i.NEVER);break;case bl:i.depthFunc(i.ALWAYS);break;case wl:i.depthFunc(i.LESS);break;case Tr:i.depthFunc(i.LEQUAL);break;case Tl:i.depthFunc(i.EQUAL);break;case Al:i.depthFunc(i.GEQUAL);break;case El:i.depthFunc(i.GREATER);break;case Rl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ue=Ae}},setLocked:function(Ae){U=Ae},setClear:function(Ae){we!==Ae&&(we=Ae,Z&&(Ae=1-Ae),i.clearDepth(Ae))},reset:function(){U=!1,re=null,ue=null,we=null,Z=!1}}}function s(){let U=!1,Z=null,re=null,ue=null,we=null,Ae=null,Je=null,ae=null,st=null;return{setTest:function(Ve){U||(Ve?oe(i.STENCIL_TEST):Ge(i.STENCIL_TEST))},setMask:function(Ve){Z!==Ve&&!U&&(i.stencilMask(Ve),Z=Ve)},setFunc:function(Ve,Ee,at){(re!==Ve||ue!==Ee||we!==at)&&(i.stencilFunc(Ve,Ee,at),re=Ve,ue=Ee,we=at)},setOp:function(Ve,Ee,at){(Ae!==Ve||Je!==Ee||ae!==at)&&(i.stencilOp(Ve,Ee,at),Ae=Ve,Je=Ee,ae=at)},setLocked:function(Ve){U=Ve},setClear:function(Ve){st!==Ve&&(i.clearStencil(Ve),st=Ve)},reset:function(){U=!1,Z=null,re=null,ue=null,we=null,Ae=null,Je=null,ae=null,st=null}}}let r=new t,a=new n,o=new s,l={},c=new WeakMap,h={},u={},d={},p=new WeakMap,f=[],_=null,g=!1,m=null,y=null,S=null,M=null,w=null,v=null,x=null,b=new xe(0,0,0),R=0,E=!1,I=null,N=null,D=null,B=null,L=null,z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),F=!1,V=0,G=i.getParameter(i.VERSION);G.indexOf("WebGL")!==-1?(V=parseFloat(/^WebGL (\d)/.exec(G)[1]),F=V>=1):G.indexOf("OpenGL ES")!==-1&&(V=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),F=V>=2);let q=null,j={},he=i.getParameter(i.SCISSOR_BOX),Le=i.getParameter(i.VIEWPORT),$=new mt().fromArray(he),ce=new mt().fromArray(Le);function Se(U,Z,re,ue){let we=new Uint8Array(4),Ae=i.createTexture();i.bindTexture(U,Ae),i.texParameteri(U,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(U,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Je=0;Je<re;Je++)U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY?i.texImage3D(Z,0,i.RGBA,1,1,ue,0,i.RGBA,i.UNSIGNED_BYTE,we):i.texImage2D(Z+Je,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,we);return Ae}let De={};De[i.TEXTURE_2D]=Se(i.TEXTURE_2D,i.TEXTURE_2D,1),De[i.TEXTURE_CUBE_MAP]=Se(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),De[i.TEXTURE_2D_ARRAY]=Se(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),De[i.TEXTURE_3D]=Se(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),oe(i.DEPTH_TEST),a.setFunc(Tr),be(!1),nt(sf),oe(i.CULL_FACE),de(Js);function oe(U){h[U]!==!0&&(i.enable(U),h[U]=!0)}function Ge(U){h[U]!==!1&&(i.disable(U),h[U]=!1)}function It(U,Z){return U===i.FRAMEBUFFER?d[i.DRAW_FRAMEBUFFER]===Z&&d[i.READ_FRAMEBUFFER]===Z?!1:(i.bindFramebuffer(i.FRAMEBUFFER,Z),d[i.DRAW_FRAMEBUFFER]=Z,d[i.READ_FRAMEBUFFER]=Z,!0):d[U]===Z?!1:(i.bindFramebuffer(U,Z),d[U]=Z,!0)}function $e(U){return U===i.FRAMEBUFFER&&(U=i.DRAW_FRAMEBUFFER),d[U]||null}function ot(U,Z){let re=f,ue=!1;if(U){re=p.get(Z),re===void 0&&(re=[],p.set(Z,re));let we=U.textures;if(re.length!==we.length||re[0]!==i.COLOR_ATTACHMENT0){for(let Ae=0,Je=we.length;Ae<Je;Ae++)re[Ae]=i.COLOR_ATTACHMENT0+Ae;re.length=we.length,ue=!0}}else re[0]!==i.BACK&&(re[0]=i.BACK,ue=!0);ue&&i.drawBuffers(re)}function xt(U){return _!==U?(i.useProgram(U),_=U,!0):!1}let te={[Qs]:i.FUNC_ADD,[fm]:i.FUNC_SUBTRACT,[pm]:i.FUNC_REVERSE_SUBTRACT};te[mm]=i.MIN,te[gm]=i.MAX;let me={[xm]:i.ZERO,[_m]:i.ONE,[vm]:i.SRC_COLOR,[of]:i.SRC_ALPHA,[Tm]:i.SRC_ALPHA_SATURATE,[bm]:i.DST_COLOR,[Mm]:i.DST_ALPHA,[ym]:i.ONE_MINUS_SRC_COLOR,[lf]:i.ONE_MINUS_SRC_ALPHA,[wm]:i.ONE_MINUS_DST_COLOR,[Sm]:i.ONE_MINUS_DST_ALPHA,[Am]:i.CONSTANT_COLOR,[Em]:i.ONE_MINUS_CONSTANT_COLOR,[Rm]:i.CONSTANT_ALPHA,[Cm]:i.ONE_MINUS_CONSTANT_ALPHA};function de(U,Z,re,ue,we,Ae,Je,ae,st,Ve){if(U===Js){g===!0&&(Ge(i.BLEND),g=!1);return}if(g===!1&&(oe(i.BLEND),g=!0),U!==dm){if(U!==m||Ve!==E){if((y!==Qs||w!==Qs)&&(i.blendEquation(i.FUNC_ADD),y=Qs,w=Qs),Ve)switch(U){case Hr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ks:i.blendFunc(i.ONE,i.ONE);break;case rf:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case af:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ze("WebGLState: Invalid blending: ",U);break}else switch(U){case Hr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ks:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case rf:ze("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case af:ze("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ze("WebGLState: Invalid blending: ",U);break}S=null,M=null,v=null,x=null,b.set(0,0,0),R=0,m=U,E=Ve}return}we=we||Z,Ae=Ae||re,Je=Je||ue,(Z!==y||we!==w)&&(i.blendEquationSeparate(te[Z],te[we]),y=Z,w=we),(re!==S||ue!==M||Ae!==v||Je!==x)&&(i.blendFuncSeparate(me[re],me[ue],me[Ae],me[Je]),S=re,M=ue,v=Ae,x=Je),(ae.equals(b)===!1||st!==R)&&(i.blendColor(ae.r,ae.g,ae.b,st),b.copy(ae),R=st),m=U,E=!1}function Ne(U,Z){U.side===Kn?Ge(i.CULL_FACE):oe(i.CULL_FACE);let re=U.side===Rn;Z&&(re=!re),be(re),U.blending===Hr&&U.transparent===!1?de(Js):de(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),a.setFunc(U.depthFunc),a.setTest(U.depthTest),a.setMask(U.depthWrite),r.setMask(U.colorWrite);let ue=U.stencilWrite;o.setTest(ue),ue&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),lt(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?oe(i.SAMPLE_ALPHA_TO_COVERAGE):Ge(i.SAMPLE_ALPHA_TO_COVERAGE)}function be(U){I!==U&&(U?i.frontFace(i.CW):i.frontFace(i.CCW),I=U)}function nt(U){U!==cm?(oe(i.CULL_FACE),U!==N&&(U===sf?i.cullFace(i.BACK):U===hm?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ge(i.CULL_FACE),N=U}function He(U){U!==D&&(F&&i.lineWidth(U),D=U)}function lt(U,Z,re){U?(oe(i.POLYGON_OFFSET_FILL),(B!==Z||L!==re)&&(B=Z,L=re,a.getReversed()&&(Z=-Z,re=-re),i.polygonOffset(Z,re))):Ge(i.POLYGON_OFFSET_FILL)}function dt(U){U?oe(i.SCISSOR_TEST):Ge(i.SCISSOR_TEST)}function bt(U){U===void 0&&(U=i.TEXTURE0+z-1),q!==U&&(i.activeTexture(U),q=U)}function k(U,Z,re){re===void 0&&(q===null?re=i.TEXTURE0+z-1:re=q);let ue=j[re];ue===void 0&&(ue={type:void 0,texture:void 0},j[re]=ue),(ue.type!==U||ue.texture!==Z)&&(q!==re&&(i.activeTexture(re),q=re),i.bindTexture(U,Z||De[U]),ue.type=U,ue.texture=Z)}function tn(){let U=j[q];U!==void 0&&U.type!==void 0&&(i.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function ct(){try{i.compressedTexImage2D(...arguments)}catch(U){ze("WebGLState:",U)}}function Dt(){try{i.compressedTexImage3D(...arguments)}catch(U){ze("WebGLState:",U)}}function fe(){try{i.texSubImage2D(...arguments)}catch(U){ze("WebGLState:",U)}}function Wt(){try{i.texSubImage3D(...arguments)}catch(U){ze("WebGLState:",U)}}function Ye(){try{i.compressedTexSubImage2D(...arguments)}catch(U){ze("WebGLState:",U)}}function je(){try{i.compressedTexSubImage3D(...arguments)}catch(U){ze("WebGLState:",U)}}function C(){try{i.texStorage2D(...arguments)}catch(U){ze("WebGLState:",U)}}function T(){try{i.texStorage3D(...arguments)}catch(U){ze("WebGLState:",U)}}function H(){try{i.texImage2D(...arguments)}catch(U){ze("WebGLState:",U)}}function se(){try{i.texImage3D(...arguments)}catch(U){ze("WebGLState:",U)}}function ee(U){return u[U]!==void 0?u[U]:i.getParameter(U)}function pe(U,Z){u[U]!==Z&&(i.pixelStorei(U,Z),u[U]=Z)}function ve(U){$.equals(U)===!1&&(i.scissor(U.x,U.y,U.z,U.w),$.copy(U))}function J(U){ce.equals(U)===!1&&(i.viewport(U.x,U.y,U.z,U.w),ce.copy(U))}function K(U,Z){let re=c.get(Z);re===void 0&&(re=new WeakMap,c.set(Z,re));let ue=re.get(U);ue===void 0&&(ue=i.getUniformBlockIndex(Z,U.name),i.uniformBlockBinding(Z,ue,ue),re.set(U,ue))}function ge(U,Z,re){let we=c.get(Z).get(U);l[we]!==re&&(i.bindBufferBase(i.UNIFORM_BUFFER,we,re),l[we]=re)}function Fe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},q=null,j={},d={},l={},p=new WeakMap,f=[],_=null,g=!1,m=null,y=null,S=null,M=null,w=null,v=null,x=null,b=new xe(0,0,0),R=0,E=!1,I=null,N=null,D=null,B=null,L=null,$.set(0,0,i.canvas.width,i.canvas.height),ce.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:oe,disable:Ge,bindFramebuffer:It,getBoundFramebuffer:$e,drawBuffers:ot,useProgram:xt,setBlending:de,setMaterial:Ne,setFlipSided:be,setCullFace:nt,setLineWidth:He,setPolygonOffset:lt,setScissorTest:dt,activeTexture:bt,bindTexture:k,unbindTexture:tn,compressedTexImage2D:ct,compressedTexImage3D:Dt,texImage2D:H,texImage3D:se,pixelStorei:pe,getParameter:ee,updateUBOMapping:K,uniformBlockBinding:ge,texStorage2D:C,texStorage3D:T,texSubImage2D:fe,texSubImage3D:Wt,compressedTexSubImage2D:Ye,compressedTexSubImage3D:je,scissor:ve,viewport:J,reset:Fe}}function G2(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Q,h=new WeakMap,u=new Set,d,p=new WeakMap,f=new Set,_=new FinalizationRegistry(C=>f.delete(C)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(C,T){return g?new OffscreenCanvas(C,T):Ia("canvas")}function y(C,T,H){let se=1,ee=je(C);if((ee.width>H||ee.height>H)&&(se=H/Math.max(ee.width,ee.height)),se<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let pe=Math.floor(se*ee.width),ve=Math.floor(se*ee.height);d===void 0&&(d=m(pe,ve));let J=T?m(pe,ve):d;return J.width=pe,J.height=ve,J.getContext("2d").drawImage(C,0,0,pe,ve),Te("WebGLRenderer: Texture has been resized from ("+ee.width+"x"+ee.height+") to ("+pe+"x"+ve+")."),J}else return"data"in C&&Te("WebGLRenderer: Image in DataTexture is too big ("+ee.width+"x"+ee.height+")."),C;return C}function S(C){return C.type===vn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:C.generateMipmaps}function M(C){i.generateMipmap(C)}function w(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function v(C,T,H,se,ee,pe=!1){if(C!==null){if(i[C]!==void 0)return i[C];Te("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let ve;se&&(ve=e.get("EXT_texture_norm16"),ve||Te("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let J=T;if(T===i.RED&&(H===i.FLOAT&&(J=i.R32F),H===i.HALF_FLOAT&&(J=i.R16F),H===i.UNSIGNED_BYTE&&(J=i.R8),H===i.UNSIGNED_SHORT&&ve&&(J=ve.R16_EXT),H===i.SHORT&&ve&&(J=ve.R16_SNORM_EXT)),T===i.RED_INTEGER&&(H===i.UNSIGNED_BYTE&&(J=i.R8UI),H===i.UNSIGNED_SHORT&&(J=i.R16UI),H===i.UNSIGNED_INT&&(J=i.R32UI),H===i.BYTE&&(J=i.R8I),H===i.SHORT&&(J=i.R16I),H===i.INT&&(J=i.R32I)),T===i.RG&&(H===i.FLOAT&&(J=i.RG32F),H===i.HALF_FLOAT&&(J=i.RG16F),H===i.UNSIGNED_BYTE&&(J=i.RG8),H===i.UNSIGNED_SHORT&&ve&&(J=ve.RG16_EXT),H===i.SHORT&&ve&&(J=ve.RG16_SNORM_EXT)),T===i.RG_INTEGER&&(H===i.UNSIGNED_BYTE&&(J=i.RG8UI),H===i.UNSIGNED_SHORT&&(J=i.RG16UI),H===i.UNSIGNED_INT&&(J=i.RG32UI),H===i.BYTE&&(J=i.RG8I),H===i.SHORT&&(J=i.RG16I),H===i.INT&&(J=i.RG32I)),T===i.RGB_INTEGER&&(H===i.UNSIGNED_BYTE&&(J=i.RGB8UI),H===i.UNSIGNED_SHORT&&(J=i.RGB16UI),H===i.UNSIGNED_INT&&(J=i.RGB32UI),H===i.BYTE&&(J=i.RGB8I),H===i.SHORT&&(J=i.RGB16I),H===i.INT&&(J=i.RGB32I)),T===i.RGBA_INTEGER&&(H===i.UNSIGNED_BYTE&&(J=i.RGBA8UI),H===i.UNSIGNED_SHORT&&(J=i.RGBA16UI),H===i.UNSIGNED_INT&&(J=i.RGBA32UI),H===i.BYTE&&(J=i.RGBA8I),H===i.SHORT&&(J=i.RGBA16I),H===i.INT&&(J=i.RGBA32I)),T===i.RGB&&(H===i.UNSIGNED_SHORT&&ve&&(J=ve.RGB16_EXT),H===i.SHORT&&ve&&(J=ve.RGB16_SNORM_EXT),H===i.UNSIGNED_INT_5_9_9_9_REV&&(J=i.RGB9_E5),H===i.UNSIGNED_INT_10F_11F_11F_REV&&(J=i.R11F_G11F_B10F)),T===i.RGBA){let K=pe?Pa:ut.getTransfer(ee);H===i.FLOAT&&(J=i.RGBA32F),H===i.HALF_FLOAT&&(J=i.RGBA16F),H===i.UNSIGNED_BYTE&&(J=K===Tt?i.SRGB8_ALPHA8:i.RGBA8),H===i.UNSIGNED_SHORT&&ve&&(J=ve.RGBA16_EXT),H===i.SHORT&&ve&&(J=ve.RGBA16_SNORM_EXT),H===i.UNSIGNED_SHORT_4_4_4_4&&(J=i.RGBA4),H===i.UNSIGNED_SHORT_5_5_5_1&&(J=i.RGB5_A1)}return(J===i.R16F||J===i.R32F||J===i.RG16F||J===i.RG32F||J===i.RGBA16F||J===i.RGBA32F)&&e.get("EXT_color_buffer_float"),J}function x(C,T){let H;return C?T===null||T===Qn||T===js?H=i.DEPTH24_STENCIL8:T===vn?H=i.DEPTH32F_STENCIL8:T===qr&&(H=i.DEPTH24_STENCIL8,Te("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Qn||T===js?H=i.DEPTH_COMPONENT24:T===vn?H=i.DEPTH_COMPONENT32F:T===qr&&(H=i.DEPTH_COMPONENT16),H}function b(C,T){return S(C)===!0||C.isFramebufferTexture&&C.minFilter!==Et&&C.minFilter!==Ot?Math.log2(Math.max(T.width,T.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?T.mipmaps.length:1}function R(C){let T=new WeakRef(C);n.get(C).__ref=T,f.add(T),_.register(C,T,T)}function E(C){let T=n.get(C).__ref;T!==void 0&&(f.delete(T),_.unregister(T))}function I(C){D(C.target)}function N(C){B(C.target)}function D(C){C.removeEventListener("dispose",I),E(C),z(C),C.isVideoTexture&&h.delete(C),C.isHTMLTexture&&u.delete(C)}function B(C){C.removeEventListener("dispose",N),E(C),V(C)}function L(){for(let C of f){let T=C.deref();T!==void 0&&(T.isRenderTarget===!0?B(T):D(T))}f.clear(),u.clear()}function z(C){let T=n.get(C);if(T.__webglInit===void 0)return;let H=C.source,se=p.get(H);if(se){let ee=se[T.__cacheKey];ee.usedTimes--,ee.usedTimes===0&&F(C),Object.keys(se).length===0&&p.delete(H)}n.remove(C)}function F(C){let T=n.get(C);i.deleteTexture(T.__webglTexture);let H=C.source,se=p.get(H);delete se[T.__cacheKey],a.memory.textures--}function V(C){let T=n.get(C);T.__depthDisposeCallback&&T.__depthDisposeCallback();let H=C.depthTexture;if(H&&H.renderTarget===C&&D(H),C.isWebGLCubeRenderTarget)for(let ee=0;ee<6;ee++){if(Array.isArray(T.__webglFramebuffer[ee]))for(let pe=0;pe<T.__webglFramebuffer[ee].length;pe++)i.deleteFramebuffer(T.__webglFramebuffer[ee][pe]);else i.deleteFramebuffer(T.__webglFramebuffer[ee]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[ee])}else{if(Array.isArray(T.__webglFramebuffer))for(let ee=0;ee<T.__webglFramebuffer.length;ee++)i.deleteFramebuffer(T.__webglFramebuffer[ee]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let ee=0;ee<T.__webglColorRenderbuffer.length;ee++)T.__webglColorRenderbuffer[ee]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[ee]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let se=C.textures;for(let ee=0,pe=se.length;ee<pe;ee++){let ve=n.get(se[ee]);ve.__webglTexture&&(i.deleteTexture(ve.__webglTexture),a.memory.textures--),n.remove(se[ee])}n.remove(C)}let G=0;function q(){G=0}function j(){return G}function he(C){G=C}function Le(){let C=G;return C>=s.maxTextures&&Te("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+s.maxTextures),G+=1,C}function $(C){let T=[];return T.push(C.wrapS),T.push(C.wrapT),T.push(C.wrapR||0),T.push(C.magFilter),T.push(C.minFilter),T.push(C.anisotropy),T.push(C.internalFormat),T.push(C.format),T.push(C.type),T.push(C.generateMipmaps),T.push(C.mipmapsAutoUpdate),T.push(C.premultiplyAlpha),T.push(C.flipY),T.push(C.unpackAlignment),T.push(C.colorSpace),T.join()}function ce(C,T){let H=n.get(C);if(C.isVideoTexture&&Wt(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&H.__version!==C.version){let se=C.image;if(se===null)Te("WebGLRenderer: Texture marked for update but no image data found.");else if(se.complete===!1)Te("WebGLRenderer: Texture marked for update but image is incomplete");else{de(H,C,T);return}}else C.isExternalTexture&&(H.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,H.__webglTexture,i.TEXTURE0+T)}function Se(C,T){let H=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&H.__version!==C.version){de(H,C,T);return}else C.isExternalTexture&&(H.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,H.__webglTexture,i.TEXTURE0+T)}function De(C,T){let H=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&H.__version!==C.version){de(H,C,T);return}t.bindTexture(i.TEXTURE_3D,H.__webglTexture,i.TEXTURE0+T)}function oe(C,T){let H=n.get(C);if(C.version>0&&H.__version!==C.version){Ne(H,C,T);return}t.bindTexture(i.TEXTURE_CUBE_MAP,H.__webglTexture,i.TEXTURE0+T)}let Ge={[Bs]:i.REPEAT,[Dn]:i.CLAMP_TO_EDGE,[Ea]:i.MIRRORED_REPEAT},It={[Et]:i.NEAREST,[uo]:i.NEAREST_MIPMAP_NEAREST,[zc]:i.NEAREST_MIPMAP_LINEAR,[Ot]:i.LINEAR,[gf]:i.LINEAR_MIPMAP_NEAREST,[ui]:i.LINEAR_MIPMAP_LINEAR},$e={[zm]:i.NEVER,[Af]:i.ALWAYS,[km]:i.LESS,[wf]:i.LEQUAL,[Vm]:i.EQUAL,[Tf]:i.GEQUAL,[Gm]:i.GREATER,[Hm]:i.NOTEQUAL};function ot(C,T){let H=T.magFilter,se=T.minFilter;if(T.type===vn&&T.format!==Ei&&T.format!==Li&&e.has("OES_texture_float_linear")===!1&&((H!==Et||se!==Et&&se!==uo)&&xn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),H=Et,se=se!==Et&&se!==Ot&&T.mipmaps.length>0?uo:Et),i.texParameteri(C,i.TEXTURE_WRAP_S,Ge[T.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,Ge[T.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,Ge[T.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,It[H]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,It[se]),T.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,$e[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Et||T.minFilter!==zc&&T.minFilter!==ui||T.type===vn&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let ee=e.get("EXT_texture_filter_anisotropic");i.texParameterf(C,ee.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function xt(C,T){let H=!1;C.__webglInit===void 0&&(C.__webglInit=!0,T.addEventListener("dispose",I),R(T));let se=T.source,ee=p.get(se);ee===void 0&&(ee={},p.set(se,ee));let pe=$(T);if(pe!==C.__cacheKey){ee[pe]===void 0&&(ee[pe]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,H=!0),ee[pe].usedTimes++;let ve=ee[C.__cacheKey];ve!==void 0&&(ee[C.__cacheKey].usedTimes--,ve.usedTimes===0&&F(T)),C.__cacheKey=pe,C.__webglTexture=ee[pe].texture}return H}function te(C,T,H){return Math.floor(Math.floor(C/H)/T)}function me(C,T,H,se){let pe=C.updateRanges;if(pe.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,T.width,T.height,H,se,T.data);else{pe.sort((Fe,U)=>Fe.start-U.start);let ve=0;for(let Fe=1;Fe<pe.length;Fe++){let U=pe[ve],Z=pe[Fe],re=U.start+U.count,ue=te(Z.start,T.width,4),we=te(U.start,T.width,4);Z.start<=re+1&&ue===we&&te(Z.start+Z.count-1,T.width,4)===ue?U.count=Math.max(U.count,Z.start+Z.count-U.start):(++ve,pe[ve]=Z)}pe.length=ve+1;let J=t.getParameter(i.UNPACK_ROW_LENGTH),K=t.getParameter(i.UNPACK_SKIP_PIXELS),ge=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,T.width);for(let Fe=0,U=pe.length;Fe<U;Fe++){let Z=pe[Fe],re=Math.floor(Z.start/4),ue=Math.ceil(Z.count/4),we=re%T.width,Ae=Math.floor(re/T.width),Je=ue,ae=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,we),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ae),t.texSubImage2D(i.TEXTURE_2D,0,we,Ae,Je,ae,H,se,T.data)}C.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,J),t.pixelStorei(i.UNPACK_SKIP_PIXELS,K),t.pixelStorei(i.UNPACK_SKIP_ROWS,ge)}}function de(C,T,H){let se=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(se=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(se=i.TEXTURE_3D);let ee=xt(C,T),pe=T.source;t.bindTexture(se,C.__webglTexture,i.TEXTURE0+H);let ve=n.get(pe);if(pe.version!==ve.__version||ee===!0){if(t.activeTexture(i.TEXTURE0+H),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let ae=ut.getPrimaries(ut.workingColorSpace),st=T.colorSpace===es?null:ut.getPrimaries(T.colorSpace),Ve=T.colorSpace===es||ae===st?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ve)}t.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment);let K=y(T.image,!1,s.maxTextureSize);K=Ye(T,K);let ge=r.convert(T.format,T.colorSpace),Fe=r.convert(T.type),U=v(T.internalFormat,ge,Fe,T.normalized,T.colorSpace,T.isVideoTexture);ot(se,T);let Z,re=T.mipmaps,ue=T.isVideoTexture!==!0,we=ve.__version===void 0||ee===!0,Ae=pe.dataReady,Je=b(T,K);if(T.isDepthTexture)U=x(T.format===Li,T.type),we&&(ue?t.texStorage2D(i.TEXTURE_2D,1,U,K.width,K.height):t.texImage2D(i.TEXTURE_2D,0,U,K.width,K.height,0,ge,Fe,null));else if(T.isDataTexture)if(re.length>0){ue&&we&&t.texStorage2D(i.TEXTURE_2D,Je,U,re[0].width,re[0].height);for(let ae=0,st=re.length;ae<st;ae++)Z=re[ae],ue?Ae&&t.texSubImage2D(i.TEXTURE_2D,ae,0,0,Z.width,Z.height,ge,Fe,Z.data):t.texImage2D(i.TEXTURE_2D,ae,U,Z.width,Z.height,0,ge,Fe,Z.data);T.generateMipmaps=!1}else ue?(we&&t.texStorage2D(i.TEXTURE_2D,Je,U,K.width,K.height),Ae&&me(T,K,ge,Fe)):t.texImage2D(i.TEXTURE_2D,0,U,K.width,K.height,0,ge,Fe,K.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){ue&&we&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Je,U,re[0].width,re[0].height,K.depth);for(let ae=0,st=re.length;ae<st;ae++)if(Z=re[ae],T.format!==Un)if(ge!==null)if(ue){if(Ae)if(T.layerUpdates.size>0){let Ve=Cf(Z.width,Z.height,T.format,T.type);for(let Ee of T.layerUpdates){let at=Z.data.subarray(Ee*Ve/Z.data.BYTES_PER_ELEMENT,(Ee+1)*Ve/Z.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ae,0,0,Ee,Z.width,Z.height,1,ge,at)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ae,0,0,0,Z.width,Z.height,K.depth,ge,Z.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ae,U,Z.width,Z.height,K.depth,0,Z.data,0,0);else Te("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ue?Ae&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ae,0,0,0,Z.width,Z.height,K.depth,ge,Fe,Z.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ae,U,Z.width,Z.height,K.depth,0,ge,Fe,Z.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{ue&&we&&t.texStorage2D(i.TEXTURE_2D,Je,U,re[0].width,re[0].height);for(let ae=0,st=re.length;ae<st;ae++)Z=re[ae],T.format!==Un?ge!==null?ue?Ae&&t.compressedTexSubImage2D(i.TEXTURE_2D,ae,0,0,Z.width,Z.height,ge,Z.data):t.compressedTexImage2D(i.TEXTURE_2D,ae,U,Z.width,Z.height,0,Z.data):Te("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ue?Ae&&t.texSubImage2D(i.TEXTURE_2D,ae,0,0,Z.width,Z.height,ge,Fe,Z.data):t.texImage2D(i.TEXTURE_2D,ae,U,Z.width,Z.height,0,ge,Fe,Z.data)}else if(T.isDataArrayTexture)if(ue){if(we&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Je,U,K.width,K.height,K.depth),Ae)if(T.layerUpdates.size>0){let ae=Cf(K.width,K.height,T.format,T.type);for(let st of T.layerUpdates){let Ve=K.data.subarray(st*ae/K.data.BYTES_PER_ELEMENT,(st+1)*ae/K.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,st,K.width,K.height,1,ge,Fe,Ve)}T.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,K.width,K.height,K.depth,ge,Fe,K.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,U,K.width,K.height,K.depth,0,ge,Fe,K.data);else if(T.isData3DTexture)ue?(we&&t.texStorage3D(i.TEXTURE_3D,Je,U,K.width,K.height,K.depth),Ae&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,K.width,K.height,K.depth,ge,Fe,K.data)):t.texImage3D(i.TEXTURE_3D,0,U,K.width,K.height,K.depth,0,ge,Fe,K.data);else if(T.isFramebufferTexture){if(we)if(ue)t.texStorage2D(i.TEXTURE_2D,Je,U,K.width,K.height);else{let ae=K.width,st=K.height;for(let Ve=0;Ve<Je;Ve++)t.texImage2D(i.TEXTURE_2D,Ve,U,ae,st,0,ge,Fe,null),ae>>=1,st>>=1}}else if(T.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let ae=i.canvas;if(ae.getAttribute("content")!=="drawable"&&ae.setAttribute("content","drawable"),K.hasAttribute("drawable")||K.setAttribute("drawable",""),K.parentNode!==ae){ae.appendChild(K),u.add(T),ae.onpaint=at=>{let nn=at.changedElements;for(let _i of u)nn.includes(_i.image)&&(_i.needsUpdate=!0)},ae.requestPaint();return}let st;try{st=ae.getElementImageDefaultSize(K)}catch(at){if(at.name!=="InvalidStateError")throw at;ae.requestPaint();return}let Ve=Math.ceil(st.width),Ee=Math.ceil(st.height);if(Ve===0||Ee===0)return;(we||C.__width!==Ve||C.__height!==Ee)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Ve,Ee,0,i.RGBA,i.UNSIGNED_BYTE,null),C.__width=Ve,C.__height=Ee),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,K,{width:Ve,height:Ee}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(re.length>0){if(ue&&we){let ae=je(re[0]);t.texStorage2D(i.TEXTURE_2D,Je,U,ae.width,ae.height)}for(let ae=0,st=re.length;ae<st;ae++)Z=re[ae],ue?Ae&&t.texSubImage2D(i.TEXTURE_2D,ae,0,0,ge,Fe,Z):t.texImage2D(i.TEXTURE_2D,ae,U,ge,Fe,Z);T.generateMipmaps=!1}else if(ue){if(we){let ae=je(K);t.texStorage2D(i.TEXTURE_2D,Je,U,ae.width,ae.height)}Ae&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ge,Fe,K)}else t.texImage2D(i.TEXTURE_2D,0,U,ge,Fe,K);S(T)&&T.mipmapsAutoUpdate===!0&&M(se),ve.__version=pe.version,T.onUpdate&&T.onUpdate(T)}C.__version=T.version}function Ne(C,T,H){if(T.image.length!==6)return;let se=xt(C,T),ee=T.source;t.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+H);let pe=n.get(ee);if(ee.version!==pe.__version||se===!0){t.activeTexture(i.TEXTURE0+H);let ve=ut.getPrimaries(ut.workingColorSpace),J=T.colorSpace===es?null:ut.getPrimaries(T.colorSpace),K=T.colorSpace===es||ve===J?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,K);let ge=T.isCompressedTexture||T.image[0].isCompressedTexture,Fe=T.image[0]&&T.image[0].isDataTexture,U=[];for(let Ee=0;Ee<6;Ee++)!ge&&!Fe?U[Ee]=y(T.image[Ee],!0,s.maxCubemapSize):U[Ee]=Fe?T.image[Ee].image:T.image[Ee],U[Ee]=Ye(T,U[Ee]);let Z=U[0],re=r.convert(T.format,T.colorSpace),ue=r.convert(T.type),we=v(T.internalFormat,re,ue,T.normalized,T.colorSpace),Ae=T.isVideoTexture!==!0,Je=pe.__version===void 0||se===!0,ae=ee.dataReady,st=b(T,Z);ot(i.TEXTURE_CUBE_MAP,T);let Ve;if(T.isDepthTexture){if(we=x(T.format===Li,T.type),Je)if(Ae)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,we,Z.width,Z.height);else for(let Ee=0;Ee<6;Ee++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,we,Z.width,Z.height,0,re,ue,null)}else if(ge){Ae&&Je&&t.texStorage2D(i.TEXTURE_CUBE_MAP,st,we,Z.width,Z.height);for(let Ee=0;Ee<6;Ee++){Ve=U[Ee].mipmaps;for(let at=0;at<Ve.length;at++){let nn=Ve[at];T.format!==Un?re!==null?Ae?ae&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,at,0,0,nn.width,nn.height,re,nn.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,at,we,nn.width,nn.height,0,nn.data):Te("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ae?ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,at,0,0,nn.width,nn.height,re,ue,nn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,at,we,nn.width,nn.height,0,re,ue,nn.data)}}}else{if(Ve=T.mipmaps,Ae&&Je){Ve.length>0&&st++;let Ee=je(U[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,st,we,Ee.width,Ee.height)}for(let Ee=0;Ee<6;Ee++)if(Fe){Ae?ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,0,0,U[Ee].width,U[Ee].height,re,ue,U[Ee].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,we,U[Ee].width,U[Ee].height,0,re,ue,U[Ee].data);for(let at=0;at<Ve.length;at++){let _i=Ve[at].image[Ee].image;Ae?ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,at+1,0,0,_i.width,_i.height,re,ue,_i.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,at+1,we,_i.width,_i.height,0,re,ue,_i.data)}}else{Ae?ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,0,0,re,ue,U[Ee]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,we,re,ue,U[Ee]);for(let at=0;at<Ve.length;at++){let nn=Ve[at];Ae?ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,at+1,0,0,re,ue,nn.image[Ee]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,at+1,we,re,ue,nn.image[Ee])}}}S(T)&&T.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),pe.__version=ee.version,T.onUpdate&&T.onUpdate(T)}C.__version=T.version}function be(C,T,H,se,ee,pe){let ve=r.convert(H.format,H.colorSpace),J=r.convert(H.type),K=v(H.internalFormat,ve,J,H.normalized,H.colorSpace),ge=n.get(T),Fe=n.get(H);if(Fe.__renderTarget=T,!ge.__hasExternalTextures){let U=Math.max(1,T.width>>pe),Z=Math.max(1,T.height>>pe);ee===i.TEXTURE_3D||ee===i.TEXTURE_2D_ARRAY?t.texImage3D(ee,pe,K,U,Z,T.depth,0,ve,J,null):t.texImage2D(ee,pe,K,U,Z,0,ve,J,null)}t.bindFramebuffer(i.FRAMEBUFFER,C),fe(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,se,ee,Fe.__webglTexture,0,Dt(T)):(ee===i.TEXTURE_2D||ee>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ee<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,se,ee,Fe.__webglTexture,pe),t.bindFramebuffer(i.FRAMEBUFFER,null)}function nt(C,T,H){if(i.bindRenderbuffer(i.RENDERBUFFER,C),T.depthBuffer){let se=T.depthTexture,ee=se&&se.isDepthTexture?se.type:null,pe=x(T.stencilBuffer,ee),ve=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;fe(T)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Dt(T),pe,T.width,T.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,Dt(T),pe,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,pe,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ve,i.RENDERBUFFER,C)}else{let se=T.textures;for(let ee=0;ee<se.length;ee++){let pe=se[ee],ve=r.convert(pe.format,pe.colorSpace),J=r.convert(pe.type),K=v(pe.internalFormat,ve,J,pe.normalized,pe.colorSpace);fe(T)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Dt(T),K,T.width,T.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,Dt(T),K,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,K,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function He(C,T,H){let se=T.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,C),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ee=n.get(T.depthTexture);ee.__renderTarget=T;let pe=se?T.depthTexture.image[0]:T.depthTexture.image;(!ee.__webglTexture||pe.width!==T.width||pe.height!==T.height)&&(pe.width=T.width,pe.height=T.height,T.depthTexture.needsUpdate=!0),se?oe(T.depthTexture,0):ce(T.depthTexture,0);let ve=ee.__webglTexture,J=Dt(T),K=se?i.TEXTURE_CUBE_MAP_POSITIVE_X+H:i.TEXTURE_2D,ge=T.depthTexture.format===Li?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(T.depthTexture.format===Ei)fe(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ge,K,ve,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,ge,K,ve,0);else if(T.depthTexture.format===Li)fe(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ge,K,ve,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,ge,K,ve,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function lt(C){let T=n.get(C),H=C.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==C.depthTexture){let se=C.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),se){let ee=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,se.removeEventListener("dispose",ee)};se.addEventListener("dispose",ee),T.__depthDisposeCallback=ee}T.__boundDepthTexture=se}if(C.depthTexture&&!T.__autoAllocateDepthBuffer)if(H)for(let se=0;se<6;se++)He(T.__webglFramebuffer[se],C,se);else C.texture.mipmaps.length>0?He(T.__webglFramebuffer[0],C,0):He(T.__webglFramebuffer,C,0);else if(H){T.__webglDepthbuffer=[];for(let se=0;se<6;se++)if(t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[se]),T.__webglDepthbuffer[se]===void 0)T.__webglDepthbuffer[se]=i.createRenderbuffer(),nt(T.__webglDepthbuffer[se],C,!1);else{let ee=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pe=T.__webglDepthbuffer[se];i.bindRenderbuffer(i.RENDERBUFFER,pe),i.framebufferRenderbuffer(i.FRAMEBUFFER,ee,i.RENDERBUFFER,pe)}}else if(C.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),nt(T.__webglDepthbuffer,C,!1);else{let ee=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pe=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,pe),i.framebufferRenderbuffer(i.FRAMEBUFFER,ee,i.RENDERBUFFER,pe)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function dt(C,T,H){let se=n.get(C);T!==void 0&&be(se.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),H!==void 0&&lt(C)}function bt(C){let T=C.texture,H=n.get(C),se=n.get(T);C.addEventListener("dispose",N),R(C);let ee=C.textures,pe=C.isWebGLCubeRenderTarget===!0,ve=ee.length>1;if(ve||(se.__webglTexture===void 0&&(se.__webglTexture=i.createTexture()),se.__version=T.version,a.memory.textures++),pe){H.__webglFramebuffer=[];for(let J=0;J<6;J++)if(T.mipmaps.length>0){H.__webglFramebuffer[J]=[];for(let K=0;K<T.mipmaps.length;K++)H.__webglFramebuffer[J][K]=i.createFramebuffer()}else H.__webglFramebuffer[J]=i.createFramebuffer()}else{if(T.mipmaps.length>0){H.__webglFramebuffer=[];for(let J=0;J<T.mipmaps.length;J++)H.__webglFramebuffer[J]=i.createFramebuffer()}else H.__webglFramebuffer=i.createFramebuffer();if(ve)for(let J=0,K=ee.length;J<K;J++){let ge=n.get(ee[J]);ge.__webglTexture===void 0&&(ge.__webglTexture=i.createTexture(),a.memory.textures++)}if(C.samples>0&&fe(C)===!1){H.__webglMultisampledFramebuffer=i.createFramebuffer(),H.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let J=0;J<ee.length;J++){let K=ee[J];H.__webglColorRenderbuffer[J]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,H.__webglColorRenderbuffer[J]);let ge=r.convert(K.format,K.colorSpace),Fe=r.convert(K.type),U=v(K.internalFormat,ge,Fe,K.normalized,K.colorSpace,C.isXRRenderTarget===!0),Z=Dt(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,Z,U,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+J,i.RENDERBUFFER,H.__webglColorRenderbuffer[J])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(H.__webglDepthRenderbuffer=i.createRenderbuffer(),nt(H.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(pe){t.bindTexture(i.TEXTURE_CUBE_MAP,se.__webglTexture),ot(i.TEXTURE_CUBE_MAP,T);for(let J=0;J<6;J++)if(T.mipmaps.length>0)for(let K=0;K<T.mipmaps.length;K++)be(H.__webglFramebuffer[J][K],C,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+J,K);else be(H.__webglFramebuffer[J],C,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0);S(T)?M(i.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}else if(ve){for(let J=0,K=ee.length;J<K;J++){let ge=ee[J],Fe=n.get(ge),U=i.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(U=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(U,Fe.__webglTexture),ot(U,ge),be(H.__webglFramebuffer,C,ge,i.COLOR_ATTACHMENT0+J,U,0),S(ge)&&M(U)}t.unbindTexture()}else{let J=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(J=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(J,se.__webglTexture),ot(J,T),T.mipmaps.length>0)for(let K=0;K<T.mipmaps.length;K++)be(H.__webglFramebuffer[K],C,T,i.COLOR_ATTACHMENT0,J,K);else be(H.__webglFramebuffer,C,T,i.COLOR_ATTACHMENT0,J,0);S(T)?M(J):T.mipmaps.length>0&&i.texParameteri(J,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}C.depthBuffer&&lt(C)}function k(C){let T=C.textures;for(let H=0,se=T.length;H<se;H++){let ee=T[H];if(S(ee)&&ee.mipmapsAutoUpdate===!0){let pe=w(C),ve=n.get(ee).__webglTexture;t.bindTexture(pe,ve),M(pe),t.unbindTexture()}}}let tn=[];function ct(C){if(C.samples>0){if(fe(C)===!1){let T=C.textures,H=C.width,se=C.height,ee=i.COLOR_BUFFER_BIT,pe=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ve=n.get(C),J=T.length>1;if(J)for(let ge=0;ge<T.length;ge++)t.bindFramebuffer(i.FRAMEBUFFER,ve.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ge,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ve.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ge,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ve.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ve.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ve.__webglFramebuffer);for(let ge=0;ge<T.length;ge++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(ee|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(ee|=i.STENCIL_BUFFER_BIT)),J){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ve.__webglColorRenderbuffer[ge]);let Fe=n.get(T[ge]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Fe,0)}i.blitFramebuffer(0,0,H,se,0,0,H,se,ee,i.NEAREST),l===!0&&(tn.length=0,tn.push(i.COLOR_ATTACHMENT0+ge),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&tn.push(pe),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,tn))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),J)for(let ge=0;ge<T.length;ge++){t.bindFramebuffer(i.FRAMEBUFFER,ve.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ge,i.RENDERBUFFER,ve.__webglColorRenderbuffer[ge]);let Fe=n.get(T[ge]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ve.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ge,i.TEXTURE_2D,Fe,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ve.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){let T=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function Dt(C){return Math.min(s.maxSamples,C.samples)}function fe(C){let T=n.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Wt(C){let T=a.render.frame;h.get(C)!==T&&(h.set(C,T),C.update())}function Ye(C,T){let H=C.colorSpace,se=C.format,ee=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||H!==zs&&H!==es&&(ut.getTransfer(H)===Tt?(se!==Un||ee!==On)&&Te("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ze("WebGLTextures: Unsupported texture color space:",H)),T}function je(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=Le,this.resetTextureUnits=q,this.getTextureUnits=j,this.setTextureUnits=he,this.setTexture2D=ce,this.setTexture2DArray=Se,this.setTexture3D=De,this.setTextureCube=oe,this.rebindTextures=dt,this.setupRenderTarget=bt,this.updateRenderTargetMipmap=k,this.updateMultisampleRenderTarget=ct,this.setupDepthRenderbuffer=lt,this.setupFrameBufferTexture=be,this.useMultisampledRTT=fe,this.dispose=L}function Rv(i,e){function t(n,s=es){let r,a=ut.getTransfer(s);if(n===On)return i.UNSIGNED_BYTE;if(n===Vc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Gc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===vf)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===yf)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===xf)return i.BYTE;if(n===_f)return i.SHORT;if(n===qr)return i.UNSIGNED_SHORT;if(n===kc)return i.INT;if(n===Qn)return i.UNSIGNED_INT;if(n===vn)return i.FLOAT;if(n===cn)return i.HALF_FLOAT;if(n===Mf)return i.ALPHA;if(n===Sf)return i.RGB;if(n===Un)return i.RGBA;if(n===Ei)return i.DEPTH_COMPONENT;if(n===Li)return i.DEPTH_STENCIL;if(n===$r)return i.RED;if(n===fo)return i.RED_INTEGER;if(n===ys)return i.RG;if(n===Hc)return i.RG_INTEGER;if(n===Wc)return i.RGBA_INTEGER;if(n===po||n===mo||n===go||n===xo)if(a===Tt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===po)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===mo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===go)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===xo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===po)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===mo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===go)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===xo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Xc||n===qc||n===$c||n===Yc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Xc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===qc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===$c)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Yc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Zc||n===Jc||n===Kc||n===Qc||n===jc||n===_o||n===eh)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Zc||n===Jc)return a===Tt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Kc)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Qc)return r.COMPRESSED_R11_EAC;if(n===jc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===_o)return r.COMPRESSED_RG11_EAC;if(n===eh)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===th||n===nh||n===ih||n===sh||n===rh||n===ah||n===oh||n===lh||n===ch||n===hh||n===uh||n===dh||n===fh||n===ph)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===th)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===nh)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ih)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===sh)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===rh)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ah)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===oh)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===lh)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ch)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===hh)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===uh)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===dh)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===fh)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ph)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===mh||n===gh||n===xh)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===mh)return a===Tt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===gh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===xh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===_h||n===vh||n===vo||n===yh)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===_h)return r.COMPRESSED_RED_RGTC1_EXT;if(n===vh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===vo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===yh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===js?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var H2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,W2=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,l0=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Va(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Kt({vertexShader:H2,fragmentShader:W2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Bt(new Zi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},c0=class extends Hn{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,p=null,f=null,_=typeof XRWebGLBinding<"u",g=new l0,m={},y=t.getContextAttributes(),S=null,M=null,w=[],v=[],x=new Q,b=null,R=null,E=new $t;E.viewport=new mt;let I=new $t;I.viewport=new mt;let N=[E,I],D=new Lc,B=null,L=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let ce=w[$];return ce===void 0&&(ce=new Pr,w[$]=ce),ce.getTargetRaySpace()},this.getControllerGrip=function($){let ce=w[$];return ce===void 0&&(ce=new Pr,w[$]=ce),ce.getGripSpace()},this.getHand=function($){let ce=w[$];return ce===void 0&&(ce=new Pr,w[$]=ce),ce.getHandSpace()};function z($){let ce=v.indexOf($.inputSource);if(ce===-1)return;let Se=w[ce];Se!==void 0&&(Se.update($.inputSource,$.frame,c||a),Se.dispatchEvent({type:$.type,data:$.inputSource}))}function F(){s.removeEventListener("select",z),s.removeEventListener("selectstart",z),s.removeEventListener("selectend",z),s.removeEventListener("squeeze",z),s.removeEventListener("squeezestart",z),s.removeEventListener("squeezeend",z),s.removeEventListener("end",F),s.removeEventListener("inputsourceschange",V);for(let $=0;$<w.length;$++){let ce=v[$];ce!==null&&(v[$]=null,w[$].disconnect(ce))}B=null,L=null,g.reset();for(let $ in m)delete m[$];if(e.setRenderTarget(S),p=null,d=null,u=null,s=null,M=null,Le.stop(),n.isPresenting=!1,e.setPixelRatio(b),e.setSize(x.width,x.height,!1),R!==null){let $=R.camera;$.fov=R.fov,$.zoom=R.zoom,$.updateProjectionMatrix(),R=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,n.isPresenting===!0&&Te("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){o=$,n.isPresenting===!0&&Te("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function($){c=$},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return f},this.getSession=function(){return s},this.setSession=async function($){if(s=$,s!==null){if(S=e.getRenderTarget(),s.addEventListener("select",z),s.addEventListener("selectstart",z),s.addEventListener("selectend",z),s.addEventListener("squeeze",z),s.addEventListener("squeezestart",z),s.addEventListener("squeezeend",z),s.addEventListener("end",F),s.addEventListener("inputsourceschange",V),y.xrCompatible!==!0&&await t.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(x),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let Se=null,De=null,oe=null;y.depth&&(oe=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Se=y.stencil?Li:Ei,De=y.stencil?js:Qn);let Ge={colorFormat:t.RGBA8,depthFormat:oe,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(Ge),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),M=new Ht(d.textureWidth,d.textureHeight,{format:Un,type:On,depthTexture:new Yi(d.textureWidth,d.textureHeight,De,void 0,void 0,void 0,void 0,void 0,void 0,Se),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let Se={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,Se),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),M=new Ht(p.framebufferWidth,p.framebufferHeight,{format:Un,type:On,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Le.setContext(s),Le.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function V($){for(let ce=0;ce<$.removed.length;ce++){let Se=$.removed[ce],De=v.indexOf(Se);De>=0&&(v[De]=null,w[De].disconnect(Se))}for(let ce=0;ce<$.added.length;ce++){let Se=$.added[ce],De=v.indexOf(Se);if(De===-1){for(let Ge=0;Ge<w.length;Ge++)if(Ge>=v.length){v.push(Se),De=Ge;break}else if(v[Ge]===null){v[Ge]=Se,De=Ge;break}if(De===-1)break}let oe=w[De];oe&&oe.connect(Se)}}function G($,ce){ce===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(ce.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(s===null)return;let ce=$.near,Se=$.far;g.texture!==null&&(g.depthNear>0&&(ce=g.depthNear),g.depthFar>0&&(Se=g.depthFar)),D.near=I.near=E.near=ce,D.far=I.far=E.far=Se,(B!==D.near||L!==D.far)&&(s.updateRenderState({depthNear:D.near,depthFar:D.far}),B=D.near,L=D.far),D.layers.mask=$.layers.mask|6,E.layers.mask=D.layers.mask&-5,I.layers.mask=D.layers.mask&-3;let De=$.parent,oe=D.cameras;G(D,De);for(let Ge=0;Ge<oe.length;Ge++)G(oe[Ge],De);D.projectionMatrix.copy(E.projectionMatrix),D.projectionMatrixInverse.copy(E.projectionMatrixInverse),R===null&&$.isPerspectiveCamera&&(R={camera:$,fov:$.fov,zoom:$.zoom}),q($,D,De)};function q($,ce,Se){Se===null?$.matrix.copy(ce.matrixWorld):($.matrix.copy(Se.matrixWorld),$.matrix.invert(),$.matrix.multiply(ce.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(ce.projectionMatrix),$.projectionMatrixInverse.copy(ce.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=Ar*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function($){l=$,d!==null&&(d.fixedFoveation=$),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=$)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(D)},this.getCameraTexture=function($){return m[$]};let j=null;function he($,ce){if(h=ce.getViewerPose(c||a),f=ce,h!==null){let Se=h.views;p!==null&&(e.setRenderTargetFramebuffer(M,p.framebuffer),e.setRenderTarget(M));let De=!1;Se.length!==D.cameras.length&&(D.cameras.length=0,De=!0);for(let $e=0;$e<Se.length;$e++){let ot=Se[$e],xt=null;if(p!==null)xt=p.getViewport(ot);else{let me=u.getViewSubImage(d,ot);xt=me.viewport,$e===0&&(e.setRenderTargetTextures(M,me.colorTexture,me.depthStencilTexture),e.setRenderTarget(M))}let te=N[$e];te===void 0&&(te=new $t,te.layers.enable($e),te.viewport=new mt,N[$e]=te),te.matrix.fromArray(ot.transform.matrix),te.matrix.decompose(te.position,te.quaternion,te.scale),te.projectionMatrix.fromArray(ot.projectionMatrix),te.projectionMatrixInverse.copy(te.projectionMatrix).invert(),te.viewport.set(xt.x,xt.y,xt.width,xt.height),$e===0&&(D.matrix.copy(te.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),De===!0&&D.cameras.push(te)}let oe=s.enabledFeatures;if(oe&&oe.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){u=n.getBinding();let $e=u.getDepthInformation(Se[0]);$e&&$e.isValid&&$e.texture&&g.init($e,s.renderState)}if(oe&&oe.includes("camera-access")&&_){e.state.unbindTexture(),u=n.getBinding();for(let $e=0;$e<Se.length;$e++){let ot=Se[$e].camera;if(ot){let xt=m[ot];xt||(xt=new Va,m[ot]=xt);let te=u.getCameraImage(ot);xt.sourceTexture=te}}}}for(let Se=0;Se<w.length;Se++){let De=v[Se],oe=w[Se];De!==null&&oe!==void 0&&oe.update(De,ce,c||a)}j&&j($,ce),ce.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ce}),f=null}let Le=new _v;Le.setAnimationLoop(he),this.setAnimationLoop=function($){j=$},this.dispose=function(){}}},X2=new Ke,Cv=new et;Cv.set(-1,0,0,0,1,0,0,0,1);function q2(i,e){function t(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,Zm(i)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,y,S,M){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(g,m):m.isMeshLambertMaterial?(r(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(g,m),u(g,m)):m.isMeshPhongMaterial?(r(g,m),h(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(g,m),d(g,m),m.isMeshPhysicalMaterial&&p(g,m,M)):m.isMeshMatcapMaterial?(r(g,m),f(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),_(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?l(g,m,y,S):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,t(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===Rn&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,t(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===Rn&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,t(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,t(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let y=e.get(m),S=y.envMap,M=y.envMapRotation;S&&(g.envMap.value=S,g.envMapRotation.value.setFromMatrix4(X2.makeRotationFromEuler(M)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Cv),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,y,S){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*y,g.scale.value=S*.5,m.map&&(g.map.value=m.map,t(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function u(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function d(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function p(g,m,y){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Rn&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=y.texture,g.transmissionSamplerSize.value.set(y.width,y.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,g.specularIntensityMapTransform))}function f(g,m){m.matcap&&(g.matcap.value=m.matcap)}function _(g,m){let y=e.get(m).light;g.referencePosition.value.setFromMatrixPosition(y.matrixWorld),g.nearDistance.value=y.shadow.camera.near,g.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function $2(i,e,t,n){let s={},r={};function a(y,S){let M=S.program;n.uniformBlockBinding(y,M,s[y.id])}function o(y,S){let M=s[y.id];M===void 0&&(f(y),M=l(y),s[y.id]=M,y.addEventListener("dispose",g));let w=S.program;n.updateUBOMapping(y,w);let v=e.render.frame;r[y.id]!==v&&(c(y),r[y.id]=v)}function l(y){let S=i.createBuffer(),M=y.__size,w=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,S),i.bufferData(i.UNIFORM_BUFFER,M,w),i.bindBuffer(i.UNIFORM_BUFFER,null),S}function c(y){let S=s[y.id],M=y.uniforms,w=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let v=0,x=M.length;v<x;v++){let b=M[v];if(Array.isArray(b))for(let R=0,E=b.length;R<E;R++)h(b[R],v,R,w);else h(b,v,0,w)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(y,S,M,w){if(d(y,S,M,w)===!0){let v=y.__offset,x=y.value;if(Array.isArray(x)){let b=0;for(let R=0;R<x.length;R++){let E=x[R],I=_(E,!0);u(E,y.__data,b),b+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else u(x,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,v,y.__data)}}function u(y,S,M){typeof y=="number"||typeof y=="boolean"?S[M]=y:y.isMatrix3?(S[M]=y.elements[0],S[M+1]=y.elements[1],S[M+2]=y.elements[2],S[M+3]=0,S[M+4]=y.elements[3],S[M+5]=y.elements[4],S[M+6]=y.elements[5],S[M+7]=0,S[M+8]=y.elements[6],S[M+9]=y.elements[7],S[M+10]=y.elements[8],S[M+11]=0):ArrayBuffer.isView(y)?S.set(y.subarray(0,S.length-M),M):y.toArray(S,M)}function d(y,S,M,w){let v=y.value,x=S+"_"+M;if(Array.isArray(v)){w[x]===void 0&&(w[x]=[]);let b=w[x],R=!1;for(let E=0;E<v.length;E++)p(v[E],b,E)===!0&&(R=!0);return R}return p(v,w,x)}function p(y,S,M){if(S[M]===void 0)return typeof y=="number"||typeof y=="boolean"?S[M]=y:ArrayBuffer.isView(y)?S[M]=y.slice():S[M]=y.clone(),!0;{let w=S[M];if(typeof y=="number"||typeof y=="boolean"){if(w!==y)return S[M]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(w.equals(y)===!1)return w.copy(y),!0}}return!1}function f(y){let S=y.uniforms,M=0,w=16;for(let x=0,b=S.length;x<b;x++){let R=Array.isArray(S[x])?S[x]:[S[x]];for(let E=0,I=R.length;E<I;E++){let N=R[E],D=Array.isArray(N.value)?N.value:[N.value],B=Array.isArray(S[x])||Array.isArray(N.value),L=M;for(let F=0,V=D.length;F<V;F++){let G=D[F],q=_(G,B),j=M%w,he=j%q.boundary,Le=j+he;M+=he,Le!==0&&w-Le<q.storage&&(M+=w-Le),F===0&&(L=M),M+=q.storage}let z=N.type==="int"?Int32Array:N.type==="uint"?Uint32Array:Float32Array;N.__data=new z((M-L)/Float32Array.BYTES_PER_ELEMENT),N.__offset=L}}let v=M%w;return v>0&&(M+=w-v),y.__size=M,y.__cache={},this}function _(y,S){let M={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(M.boundary=4,M.storage=4):y.isVector2?(M.boundary=8,M.storage=8):y.isVector3||y.isColor?(M.boundary=16,M.storage=12):y.isVector4?(M.boundary=16,M.storage=16):y.isMatrix3?(M.boundary=16,M.storage=48):y.isMatrix4?(M.boundary=16,M.storage=64):y.isTexture?Te("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(M.boundary=16,M.storage=y.byteLength):Te("WebGLRenderer: Unsupported uniform value type.",y),S===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function g(y){let S=y.target;S.removeEventListener("dispose",g),i.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function m(){for(let y in s)i.deleteBuffer(s[y]);s={},r={}}return{bind:a,update:o,dispose:m}}var Y2=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ts=null;function Z2(){return ts===null&&(ts=new _n(Y2,16,16,ys,cn),ts.name="DFG_LUT",ts.minFilter=Ot,ts.magFilter=Ot,ts.wrapS=Dn,ts.wrapT=Dn,ts.generateMipmaps=!1,ts.needsUpdate=!0),ts}var Rh=class{constructor(e={}){let{canvas:t=Wm(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:p=On}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=a;let _=p,g=new Set([Wc,Hc,fo]),m=new Set([On,Qn,qr,js,Vc,Gc]),y=new Uint32Array(4),S=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},w=null,v=null,x=[],b=[],R=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ii,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let E=this,I=!1,N=null,D=null,B=null,L=null;this._outputColorSpace=Nn;let z=0,F=0,V=null,G=-1,q=null,j=new mt,he=new mt,Le=null,$=new xe(0),ce=0,Se=t.width,De=t.height,oe=1,Ge=null,It=null,$e=new mt(0,0,Se,De),ot=new mt(0,0,Se,De),xt=!1,te=new $i,me=new Ba,de=!1,Ne=!1,be=new Ke,nt=new P,He=new mt,lt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},dt=!1;function bt(){return V===null?oe:1}let k=n;function tn(A,O){return t.getContext(A,O)}let ct,Dt,fe,Wt,Ye,je,C,T,H,se,ee,pe,ve,J,K,ge,Fe,U,Z,re,ue,we,Ae;try{let A={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",st,!1),t.addEventListener("webglcontextrestored",Ve,!1),t.addEventListener("webglcontextcreationerror",Ee,!1),k===null){let O="webgl2";if(k=tn(O,A),k===null)throw tn(O)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Je()}catch(A){throw t.removeEventListener("webglcontextlost",st,!1),t.removeEventListener("webglcontextrestored",Ve,!1),t.removeEventListener("webglcontextcreationerror",Ee,!1),ze("WebGLRenderer: "+A.message),A}function Je(){ct=new oT(k),ct.init(),ue=new Rv(k,ct),Dt=new Jw(k,ct,e,ue),fe=new V2(k,ct),Dt.reversedDepthBuffer&&d&&fe.buffers.depth.setReversed(!0),D=k.createFramebuffer(),B=k.createFramebuffer(),L=k.createFramebuffer(),Wt=new hT(k),Ye=new E2,je=new G2(k,ct,fe,Ye,Dt,ue,Wt),C=new aT(E),T=new cS(k),we=new Yw(k,T),H=new lT(k,T,Wt,we),se=new dT(k,H,T,we,Wt),U=new uT(k,Dt,je),K=new Kw(Ye),ee=new A2(E,C,ct,Dt,we,K),pe=new q2(E,Ye),ve=new C2,J=new U2(ct),Fe=new $w(E,C,fe,se,f,l),ge=new k2(E,se,Dt),Ae=new $2(k,Wt,Dt,fe),Z=new Zw(k,ct,Wt),re=new cT(k,ct,Wt),Wt.programs=ee.programs,E.capabilities=Dt,E.extensions=ct,E.properties=Ye,E.renderLists=ve,E.shadowMap=ge,E.state=fe,E.info=Wt}_!==On&&(R=new pT(_,t.width,t.height,o,s,r));let ae=new c0(E,k);this.xr=ae,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){let A=ct.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=ct.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return oe},this.setPixelRatio=function(A){A===void 0||A===oe||(oe=A,this.setSize(Se,De,!1))},this.getSize=function(A){return A.set(Se,De)},this.setSize=function(A,O,Y=!0){if(ae.isPresenting){Te("WebGLRenderer: Can't change size while VR device is presenting.");return}Se=A,De=O,t.width=Math.floor(A*oe),t.height=Math.floor(O*oe),Y===!0&&(t.style.width=A+"px",t.style.height=O+"px"),R!==null&&R.setSize(t.width,t.height),this.setViewport(0,0,A,O)},this.getDrawingBufferSize=function(A){return A.set(Se*oe,De*oe).floor()},this.setDrawingBufferSize=function(A,O,Y){Se=A,De=O,oe=Y,t.width=Math.floor(A*Y),t.height=Math.floor(O*Y),R!==null&&R.setSize(t.width,t.height),this.setViewport(0,0,A,O)},this.setEffects=function(A){if(_===On){ze("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let O=0;O<A.length;O++)if(A[O].isOutputPass===!0){Te("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(j)},this.getViewport=function(A){return A.copy($e)},this.setViewport=function(A,O,Y,W){A.isVector4?$e.set(A.x,A.y,A.z,A.w):$e.set(A,O,Y,W),fe.viewport(j.copy($e).multiplyScalar(bt()).round())},this.getScissor=function(A){return A.copy(ot)},this.setScissor=function(A,O,Y,W){A.isVector4?ot.set(A.x,A.y,A.z,A.w):ot.set(A,O,Y,W),fe.scissor(he.copy(ot).multiplyScalar(bt()).round())},this.getScissorTest=function(){return xt},this.setScissorTest=function(A){fe.setScissorTest(xt=A)},this.setOpaqueSort=function(A){Ge=A},this.setTransparentSort=function(A){It=A},this.getClearColor=function(A){return A.copy(Fe.getClearColor())},this.setClearColor=function(){Fe.setClearColor(...arguments)},this.getClearAlpha=function(){return Fe.getClearAlpha()},this.setClearAlpha=function(){Fe.setClearAlpha(...arguments)},this.clear=function(A=!0,O=!0,Y=!0){let W=0;if(A){let X=!1;if(V!==null){let ye=V.texture.format;X=g.has(ye)}if(X){let ye=V.texture.type,Oe=m.has(ye),Me=Fe.getClearColor(),Ce=Fe.getClearAlpha(),We=Me.r,Qe=Me.g,ft=Me.b;Oe?(y[0]=We,y[1]=Qe,y[2]=ft,y[3]=Ce,k.clearBufferuiv(k.COLOR,0,y)):(S[0]=We,S[1]=Qe,S[2]=ft,S[3]=Ce,k.clearBufferiv(k.COLOR,0,S))}else W|=k.COLOR_BUFFER_BIT}O&&(W|=k.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Y&&(W|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W!==0&&k.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),N=A},this.dispose=function(){t.removeEventListener("webglcontextlost",st,!1),t.removeEventListener("webglcontextrestored",Ve,!1),t.removeEventListener("webglcontextcreationerror",Ee,!1),R!==null&&R.dispose(),Fe.dispose(),ve.dispose(),J.dispose(),je.dispose(),Ye.dispose(),C.dispose(),se.dispose(),H.dispose(),we.dispose(),Ae.dispose(),ee.dispose(),ae.dispose(),ae.removeEventListener("sessionstart",V0),ae.removeEventListener("sessionend",G0),rr.stop()};function st(A){A.preventDefault(),La("WebGLRenderer: Context Lost."),I=!0}function Ve(){La("WebGLRenderer: Context Restored."),I=!1;let A=Wt.autoReset,O=ge.enabled,Y=ge.autoUpdate,W=ge.needsUpdate,X=ge.type;Je(),Wt.autoReset=A,ge.enabled=O,ge.autoUpdate=Y,ge.needsUpdate=W,ge.type=X}function Ee(A){ze("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function at(A){let O=A.target;O.removeEventListener("dispose",at),nn(O)}function nn(A){_i(A),Ye.remove(A)}function _i(A){let O=Ye.get(A).programs;O!==void 0&&(O.forEach(function(Y){ee.releaseProgram(Y)}),(A.isShaderMaterial||A.isNodeMaterial)&&ee.releaseShaderCache(A))}this.renderBufferDirect=function(A,O,Y,W,X,ye){O===null&&(O=lt);let Oe=X.isMesh&&X.matrixWorld.determinantAffine()<0,Me=Py(A,O,Y,W,X);fe.setMaterial(W,Oe);let Ce=Y.index,We=1;if(W.wireframe===!0){if(Ce=H.getWireframeAttribute(Y),Ce===void 0)return;We=2}let Qe=Y.drawRange,ft=Y.attributes.position,ke=Qe.start*We,ht=(Qe.start+Qe.count)*We;ye!==null&&(ke=Math.max(ke,ye.start*We),ht=Math.min(ht,(ye.start+ye.count)*We)),Ce!==null?(ke=Math.max(ke,0),ht=Math.min(ht,Ce.count)):ft!=null&&(ke=Math.max(ke,0),ht=Math.min(ht,ft.count));let Xt=ht-ke;if(Xt<0||Xt===1/0)return;we.setup(X,W,Me,Y,Ce);let Ft,Ut=Z;if(Ce!==null&&(Ft=T.get(Ce),Ut=re,Ut.setIndex(Ft)),X.isMesh)W.wireframe===!0?(fe.setLineWidth(W.wireframeLinewidth*bt()),Ut.setMode(k.LINES)):Ut.setMode(k.TRIANGLES);else if(X.isLine){let bn=W.linewidth;bn===void 0&&(bn=1),fe.setLineWidth(bn*bt()),X.isLineSegments?Ut.setMode(k.LINES):X.isLineLoop?Ut.setMode(k.LINE_LOOP):Ut.setMode(k.LINE_STRIP)}else X.isPoints?Ut.setMode(k.POINTS):X.isSprite&&Ut.setMode(k.TRIANGLES);if(X.isBatchedMesh)if(ct.get("WEBGL_multi_draw"))Ut.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let bn=X._multiDrawStarts,Be=X._multiDrawCounts,In=X._multiDrawCount,wt=Ce?T.get(Ce).bytesPerElement:1,ar=Ye.get(W).currentProgram.getUniforms();for(let wn=0;wn<In;wn++)ar.setValue(k,"_gl_DrawID",wn),Ut.render(bn[wn]/wt,Be[wn])}else if(X.isInstancedMesh)Ut.renderInstances(ke,Xt,X.count);else if(Y.isInstancedBufferGeometry){let bn=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,Be=Math.min(Y.instanceCount,bn);Ut.renderInstances(ke,Xt,Be)}else Ut.render(ke,Xt)};function k0(A,O,Y,W){N!==null&&A.isNodeMaterial&&N.setObject(W,A),de===!0&&K.setState(A,Y,!1),A.transparent===!0&&A.side===Kn&&A.forceSinglePass===!1?(A.side=Rn,A.needsUpdate=!0,Zo(A,O,W),A.side=vs,A.needsUpdate=!0,Zo(A,O,W),A.side=Kn):Zo(A,O,W)}this.compile=function(A,O,Y=null){Y===null&&(Y=A),N!==null&&N.renderStart(A,O,Y),v=J.get(Y),v.init(O),b.push(v),Y.traverseVisible(function(X){X.isLight&&X.layers.test(O.layers)&&(v.pushLight(X),X.castShadow&&v.pushShadow(X))}),A!==Y&&A.traverseVisible(function(X){X.isLight&&X.layers.test(O.layers)&&(v.pushLight(X),X.castShadow&&v.pushShadow(X))}),v.setupLights(),N!==null&&N.updateLights(v.state.lightsArray),Ne=this.localClippingEnabled,de=K.init(this.clippingPlanes,Ne),de===!0&&K.setGlobalState(this.clippingPlanes,O),N!==null&&ge.render(v.state.shadowsArray,Y,O);let W=new Set;return A.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let ye=X.material;if(ye)if(Array.isArray(ye))for(let Oe=0;Oe<ye.length;Oe++){let Me=ye[Oe];k0(Me,Y,O,X),W.add(Me)}else k0(ye,Y,O,X),W.add(ye)}),v=b.pop(),N!==null&&N.renderEnd(),W},this.compileAsync=function(A,O,Y=null){let W=this.compile(A,O,Y);return new Promise(X=>{function ye(){if(W.forEach(function(Oe){let Ce=Ye.get(Oe).currentProgram;(Ce===void 0||Ce.isReady())&&W.delete(Oe)}),W.size===0){X(A);return}setTimeout(ye,10)}ct.get("KHR_parallel_shader_compile")!==null?ye():setTimeout(ye,10)})};let np=null;function Ry(A){np&&np(A)}function V0(){rr.stop()}function G0(){rr.start()}let rr=new _v;rr.setAnimationLoop(Ry),typeof self<"u"&&rr.setContext(self),this.setAnimationLoop=function(A){np=A,ae.setAnimationLoop(A),A===null?rr.stop():rr.start()},ae.addEventListener("sessionstart",V0),ae.addEventListener("sessionend",G0),this.render=function(A,O){if(O!==void 0&&O.isCamera!==!0){ze("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;N!==null&&N.renderStart(A,O);let Y=ae.enabled===!0&&ae.isPresenting===!0,W=R!==null&&(V===null||Y)&&R.begin(E,V);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),ae.enabled===!0&&ae.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(ae.cameraAutoUpdate===!0&&ae.updateCamera(O),O=ae.getCamera()),A.isScene===!0&&A.onBeforeRender(E,A,O,V),v=J.get(A,b.length),v.init(O),v.state.textureUnits=je.getTextureUnits(),b.push(v),be.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),O.isArrayCamera?me.setFromArrayCamera(O):te.setFromProjectionMatrix(be,Gn,O.reversedDepth),Ne=this.localClippingEnabled,de=K.init(this.clippingPlanes,Ne),w=ve.get(A,x.length),w.init(),x.push(w),this.info.render.frame++,ae.enabled===!0&&ae.isPresenting===!0){let Oe=E.xr.getDepthSensingMesh();Oe!==null&&ip(Oe,O,-1/0,E.sortObjects)}ip(A,O,0,E.sortObjects),w.finish(),N!==null&&N.updateLights(v.state.lightsArray),E.sortObjects===!0&&w.sort(Ge,It),dt=ae.enabled===!1||ae.isPresenting===!1||ae.hasDepthSensing()===!1,dt&&Fe.addToRenderList(w,A),this.info.autoReset===!0&&this.info.reset(),de===!0&&K.beginShadows();let X=v.state.shadowsArray;if(ge.render(X,A,O),de===!0&&K.endShadows(),(W&&R.hasRenderPass())===!1){let Oe=w.opaque,Me=w.transmissive;if(v.setupLights(),O.isArrayCamera){let Ce=O.cameras;if(Me.length>0)for(let We=0,Qe=Ce.length;We<Qe;We++){let ft=Ce[We];W0(Oe,Me,A,ft)}dt&&Fe.render(A);for(let We=0,Qe=Ce.length;We<Qe;We++){let ft=Ce[We];H0(w,A,ft,ft.viewport)}}else Me.length>0&&W0(Oe,Me,A,O),dt&&Fe.render(A),H0(w,A,O)}V!==null&&F===0&&(je.updateMultisampleRenderTarget(V),je.updateRenderTargetMipmap(V)),W&&R.end(E),A.isScene===!0&&A.onAfterRender(E,A,O),we.resetDefaultState(),G=-1,q=null,b.pop(),b.length>0?(v=b[b.length-1],je.setTextureUnits(v.state.textureUnits),de===!0&&K.setGlobalState(E.clippingPlanes,v.state.camera)):v=null,x.pop(),x.length>0?w=x[x.length-1]:w=null,N!==null&&N.renderEnd()};function ip(A,O,Y,W){if(A.visible===!1)return;if(A.layers.test(O.layers)){if(A.isGroup)Y=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(O);else if(A.isLight)v.pushLight(A),A.castShadow&&v.pushShadow(A);else if(A.isSprite){let Oe=O.isArrayCamera?me:te;if(!A.frustumCulled||A.intersectsFrustum(Oe)){W&&He.setFromMatrixPosition(A.matrixWorld).applyMatrix4(be);let Me=se.update(A),Ce=A.material;Ce.visible&&w.push(A,Me,Ce,Y,He.z,null,O)}}else if(A.isMesh||A.isLine||A.isPoints){let Oe=O.isArrayCamera?me:te;if(!A.frustumCulled||A.intersectsFrustum(Oe)){let Me=se.update(A),Ce=A.material;if(W&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),He.copy(A.boundingSphere.center)):(Me.boundingSphere===null&&Me.computeBoundingSphere(),He.copy(Me.boundingSphere.center)),He.applyMatrix4(A.matrixWorld).applyMatrix4(be)),Array.isArray(Ce)){let We=Me.groups;for(let Qe=0,ft=We.length;Qe<ft;Qe++){let ke=We[Qe],ht=Ce[ke.materialIndex];ht&&ht.visible&&w.push(A,Me,ht,Y,He.z,ke,O)}}else Ce.visible&&w.push(A,Me,Ce,Y,He.z,null,O)}}}let ye=A.children;for(let Oe=0,Me=ye.length;Oe<Me;Oe++)ip(ye[Oe],O,Y,W)}function H0(A,O,Y,W){let{opaque:X,transmissive:ye,transparent:Oe}=A;v.setupLightsView(Y),de===!0&&K.setGlobalState(E.clippingPlanes,Y),W&&fe.viewport(j.copy(W)),X.length>0&&Jh(X,O,Y),ye.length>0&&Jh(ye,O,Y),Oe.length>0&&Jh(Oe,O,Y),fe.buffers.depth.setTest(!0),fe.buffers.depth.setMask(!0),fe.buffers.color.setMask(!0),fe.setPolygonOffset(!1)}function W0(A,O,Y,W){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;if(v.state.transmissionRenderTarget[W.id]===void 0){let ke=ct.has("EXT_color_buffer_half_float")||ct.has("EXT_color_buffer_float");v.state.transmissionRenderTarget[W.id]=new Ht(1,1,{generateMipmaps:!0,type:ke?cn:On,minFilter:ui,samples:Math.max(4,Dt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ut.workingColorSpace})}let ye=v.state.transmissionRenderTarget[W.id],Oe=W.viewport||j;ye.setSize(Oe.z*E.transmissionResolutionScale,Oe.w*E.transmissionResolutionScale);let Me=E.getRenderTarget(),Ce=E.getActiveCubeFace(),We=E.getActiveMipmapLevel();E.setRenderTarget(ye),E.getClearColor($),ce=E.getClearAlpha(),ce<1&&E.setClearColor(16777215,.5),E.clear(),dt&&Fe.render(Y);let Qe=E.toneMapping;E.toneMapping=Ii;let ft=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),v.setupLightsView(W),de===!0&&K.setGlobalState(E.clippingPlanes,W),Jh(A,Y,W),je.updateMultisampleRenderTarget(ye),je.updateRenderTargetMipmap(ye),ct.has("WEBGL_multisampled_render_to_texture")===!1){let ke=!1;for(let ht=0,Xt=O.length;ht<Xt;ht++){let Ft=O[ht],{object:Ut,geometry:bn,material:Be,group:In}=Ft;if(Be.side===Kn&&Ut.layers.test(W.layers)){let wt=Be.side;Be.side=Rn,Be.needsUpdate=!0,X0(Ut,Y,W,bn,Be,In),Be.side=wt,Be.needsUpdate=!0,ke=!0}}ke===!0&&(je.updateMultisampleRenderTarget(ye),je.updateRenderTargetMipmap(ye))}E.setRenderTarget(Me,Ce,We),E.setClearColor($,ce),ft!==void 0&&(W.viewport=ft),E.toneMapping=Qe}function Jh(A,O,Y){let W=O.isScene===!0?O.overrideMaterial:null;for(let X=0,ye=A.length;X<ye;X++){let Oe=A[X],{object:Me,geometry:Ce,group:We}=Oe,Qe=Oe.material;Qe.allowOverride===!0&&W!==null&&(Qe=W),Me.layers.test(Y.layers)&&X0(Me,O,Y,Ce,Qe,We)}}function X0(A,O,Y,W,X,ye){N!==null&&X.isNodeMaterial&&N.setObject(A,X),A.onBeforeRender(E,O,Y,W,X,ye),A.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),X.onBeforeRender(E,O,Y,W,A,ye),X.transparent===!0&&X.side===Kn&&X.forceSinglePass===!1?(X.side=Rn,X.needsUpdate=!0,E.renderBufferDirect(Y,O,W,X,A,ye),X.side=vs,X.needsUpdate=!0,E.renderBufferDirect(Y,O,W,X,A,ye),X.side=Kn):E.renderBufferDirect(Y,O,W,X,A,ye),A.onAfterRender(E,O,Y,W,X,ye)}function q0(A){let O=0;for(let Y of A)Y.texture!==null&&O++;return O}function Zo(A,O,Y){O.isScene!==!0&&(O=lt);let W=Ye.get(A),X=v.state.lights,ye=v.state.shadowsArray,Oe=X.state.version,Me=ee.getParameters(A,X.state,ye,O,Y,v.state.lightProbeGridArray),Ce=ee.getProgramCacheKey(Me),We=W.programs;W.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?O.environment:null,W.fog=O.fog;let Qe=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;W.envMap=C.get(A.envMap||W.environment,Qe),W.envMapRotation=W.environment!==null&&A.envMap===null?O.environmentRotation:A.envMapRotation,We===void 0&&(A.addEventListener("dispose",at),We=new Map,W.programs=We,W.programVariants=new Map);let ft=We.get(Ce);if(ft!==void 0){if(W.currentProgram===ft&&W.lightsStateVersion===Oe)return Y0(A,Me),ft}else Me.uniforms=ee.getUniforms(A),N!==null&&A.isNodeMaterial&&N.build(A,Y,Me),A.onBeforeCompile(Me,E),ft=ee.acquireProgram(Me,Ce),We.set(Ce,ft),W.uniforms=Me.uniforms;let ke=W.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(ke.clippingPlanes=K.uniform),Y0(A,Me),W.needsLights=Ly(A),W.lightsStateVersion=Oe,W.needsLights&&(ke.ambientLightColor.value=X.state.ambient,ke.sunLights.value=X.state.sun,ke.sunLightShadows.value=X.state.sunShadow,ke.directionalLights.value=X.state.directional,ke.directionalLightShadows.value=X.state.directionalShadow,ke.spotLights.value=X.state.spot,ke.spotLightShadows.value=X.state.spotShadow,ke.rectAreaLights.value=X.state.rectArea,ke.ltc_1.value=X.state.rectAreaLTC1,ke.ltc_2.value=X.state.rectAreaLTC2,ke.pointLights.value=X.state.point,ke.pointLightShadows.value=X.state.pointShadow,ke.hemisphereLights.value=X.state.hemi,ke.sunShadowMatrix.value=X.state.sunShadowMatrix,ke.sunShadowCascade.value=X.state.sunShadowCascade,ke.directionalShadowMatrix.value=X.state.directionalShadowMatrix,ke.spotLightMatrix.value=X.state.spotLightMatrix,ke.spotLightMap.value=X.state.spotLightMap,ke.pointShadowMatrix.value=X.state.pointShadowMatrix),W.numLightProbeGrids=q0(v.state.lightProbeGridArray),W.currentProgram=ft,W.uniformsList=null,ft}function Cy(A,O,Y,W,X){let ye=Ye.get(A),Oe=ye.currentProgram.id+","+W+","+X,Me=ye.programVariants.get(Oe);return Me===void 0?(Me=Zo(A,O,Y),ye.programVariants.set(Oe,Me)):(ye.currentProgram=Me,ye.uniformsList=null,ye.outputColorSpace=W,ye.toneMapping=X),Me}function $0(A){if(A.uniformsList===null){let O=A.currentProgram.getUniforms();A.uniformsList=Mo.seqWithValue(O.seq,A.uniforms)}return A.uniformsList}function Y0(A,O){let Y=Ye.get(A);Y.outputColorSpace=O.outputColorSpace,Y.batching=O.batching,Y.batchingColor=O.batchingColor,Y.instancing=O.instancing,Y.instancingColor=O.instancingColor,Y.instancingMorph=O.instancingMorph,Y.skinning=O.skinning,Y.morphTargets=O.morphTargets,Y.morphNormals=O.morphNormals,Y.morphColors=O.morphColors,Y.morphTargetsCount=O.morphTargetsCount,Y.numClippingPlanes=O.numClippingPlanes,Y.numIntersection=O.numClipIntersection,Y.vertexAlphas=O.vertexAlphas,Y.vertexTangents=O.vertexTangents,Y.toneMapping=O.toneMapping}function Py(A,O,Y,W,X){O.isScene!==!0&&(O=lt),je.resetTextureUnits();let ye=O.fog,Oe=W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial?O.environment:null,Me=V===null?E.outputColorSpace:V.isXRRenderTarget===!0?V.texture.colorSpace:ut.workingColorSpace,Ce=W.isMeshStandardMaterial||W.isMeshLambertMaterial&&!W.envMap||W.isMeshPhongMaterial&&!W.envMap,We=C.get(W.envMap||Oe,Ce),Qe=W.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,ft=!!Y.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),ke=!!Y.morphAttributes.position,ht=!!Y.morphAttributes.normal,Xt=!!Y.morphAttributes.color,Ft=Ii;W.toneMapped&&(V===null||V.isXRRenderTarget===!0)&&(Ft=E.toneMapping);let Ut=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,bn=Ut!==void 0?Ut.length:0,Be=Ye.get(W),In=v.state.lights;if(de===!0&&(Ne===!0||A!==q)){let zt=A===q&&W.id===G;K.setState(W,A,zt)}let wt=!1,ar=!1;W.version===Be.__version?Be.needsLights&&Be.lightsStateVersion!==In.state.version||X.isBatchedMesh&&Be.batching===!1||!X.isBatchedMesh&&Be.batching===!0||X.isBatchedMesh&&Be.batchingColor===!0&&X._colorsTexture===null||X.isBatchedMesh&&Be.batchingColor===!1&&X._colorsTexture!==null||X.isInstancedMesh&&Be.instancing===!1||!X.isInstancedMesh&&Be.instancing===!0||X.isSkinnedMesh&&Be.skinning===!1||!X.isSkinnedMesh&&Be.skinning===!0||X.isInstancedMesh&&Be.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&Be.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&Be.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&Be.instancingMorph===!1&&X.morphTexture!==null||Be.envMap!==We||W.fog===!0&&Be.fog!==ye||Be.numClippingPlanes!==void 0&&(Be.numClippingPlanes!==K.numPlanes||Be.numIntersection!==K.numIntersection)||Be.vertexAlphas!==Qe||Be.vertexTangents!==ft||Be.morphTargets!==ke||Be.morphNormals!==ht||Be.morphColors!==Xt||Be.morphTargetsCount!==bn||Be.numLightProbeGrids!==q0(v.state.lightProbeGridArray)?wt=!0:(Be.outputColorSpace!==Me||Be.toneMapping!==Ft)&&(ar=!0):(wt=!0,Be.__version=W.version);let wn=Be.currentProgram;(wt===!0||ar===!0)&&(wn=ar===!0?Cy(W,O,X,Me,Ft):Zo(W,O,X),N&&W.isNodeMaterial&&N.onUpdateProgram(W,wn,Be));let Kh=!1,Rs=!1,or=!1,yt=wn.getUniforms(),dn=Be.uniforms;if(fe.useProgram(wn.program)&&(Kh=!0,Rs=!0,or=!0),W.id!==G&&(G=W.id,Rs=!0),Kh||q!==A){fe.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),yt.setValue(k,"projectionMatrix",A.projectionMatrix),yt.setValue(k,"viewMatrix",A.matrixWorldInverse);let on=yt.map.cameraPosition;on!==void 0&&on.setValue(k,nt.setFromMatrixPosition(A.matrixWorld)),Dt.logarithmicDepthBuffer&&yt.setValue(k,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&yt.setValue(k,"isOrthographic",A.isOrthographicCamera===!0),q!==A&&(q=A,Rs=!0,or=!0)}if(Be.needsLights&&(In.state.sunShadowMap.length>0&&yt.setValue(k,"sunShadowMap",In.state.sunShadowMap,je),In.state.directionalShadowMap.length>0&&yt.setValue(k,"directionalShadowMap",In.state.directionalShadowMap,je),In.state.spotShadowMap.length>0&&yt.setValue(k,"spotShadowMap",In.state.spotShadowMap,je),In.state.pointShadowMap.length>0&&yt.setValue(k,"pointShadowMap",In.state.pointShadowMap,je)),X.isSkinnedMesh){yt.setOptional(k,X,"bindMatrix"),yt.setOptional(k,X,"bindMatrixInverse");let zt=X.skeleton;zt&&(zt.boneTexture===null&&zt.computeBoneTexture(),yt.setValue(k,"boneTexture",zt.boneTexture,je))}X.isBatchedMesh&&(yt.setOptional(k,X,"batchingTexture"),yt.setValue(k,"batchingTexture",X._matricesTexture,je),yt.setOptional(k,X,"batchingIdTexture"),yt.setValue(k,"batchingIdTexture",X._indirectTexture,je),yt.setOptional(k,X,"batchingColorTexture"),X._colorsTexture!==null&&yt.setValue(k,"batchingColorTexture",X._colorsTexture,je));let vi=Y.morphAttributes;if((vi.position!==void 0||vi.normal!==void 0||vi.color!==void 0)&&U.update(X,Y,wn),(Rs||Be.receiveShadow!==X.receiveShadow)&&(Be.receiveShadow=X.receiveShadow,yt.setValue(k,"receiveShadow",X.receiveShadow)),(W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial)&&W.envMap===null&&O.environment!==null&&(dn.envMapIntensity.value=O.environmentIntensity),dn.dfgLUT!==void 0&&(dn.dfgLUT.value=Z2()),Rs){if(yt.setValue(k,"toneMappingExposure",E.toneMappingExposure),Be.needsLights&&Iy(dn,or),ye&&W.fog===!0&&pe.refreshFogUniforms(dn,ye),pe.refreshMaterialUniforms(dn,W,oe,De,v.state.transmissionRenderTarget[A.id]),Be.needsLights&&Be.numLightProbeGrids>0){let zt=M,on=0;for(let Vi of v.state.lightProbeGridArray)Vi.texture!==null&&(zt.textures[on]=Vi.texture,zt.min[on]=Vi.boundingBox.min,zt.max[on]=Vi.boundingBox.max,zt.resolution[on]=Vi.resolution,zt.intensity[on]=Vi.intensity,on++);for(let Vi in zt)zt[Vi].length=on;dn.probesSH.value=zt.textures,dn.probesMin.value=zt.min,dn.probesMax.value=zt.max,dn.probesResolution.value=zt.resolution,dn.probesIntensity.value=zt.intensity}Mo.upload(k,$0(Be),dn,je)}if(W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(Mo.upload(k,$0(Be),dn,je),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&yt.setValue(k,"center",X.center),yt.setValue(k,"modelViewMatrix",X.modelViewMatrix),yt.setValue(k,"normalMatrix",X.normalMatrix),yt.setValue(k,"modelMatrix",X.matrixWorld),W.uniformsGroups!==void 0){let zt=W.uniformsGroups;for(let on=0,Vi=zt.length;on<Vi;on++){let J0=zt[on];Ae.update(J0,wn),Ae.bind(J0,wn)}}return wn}function Iy(A,O){A.ambientLightColor.needsUpdate=O,A.sunLights.needsUpdate=O,A.sunLightShadows.needsUpdate=O,A.directionalLights.needsUpdate=O,A.directionalLightShadows.needsUpdate=O,A.pointLights.needsUpdate=O,A.pointLightShadows.needsUpdate=O,A.spotLights.needsUpdate=O,A.spotLightShadows.needsUpdate=O,A.rectAreaLights.needsUpdate=O,A.hemisphereLights.needsUpdate=O}function Ly(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return z},this.getActiveMipmapLevel=function(){return F},this.getRenderTarget=function(){return V},this.setRenderTargetTextures=function(A,O,Y){let W=Ye.get(A);W.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),Ye.get(A.texture).__webglTexture=O,Ye.get(A.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:Y,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,O){let Y=Ye.get(A);Y.__webglFramebuffer=O,Y.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(A,O=0,Y=0){V=A,z=O,F=Y;let W=null,X=!1,ye=!1;if(A){let Me=Ye.get(A);if(Me.__useDefaultFramebuffer!==void 0){fe.bindFramebuffer(k.FRAMEBUFFER,Me.__webglFramebuffer),j.copy(A.viewport),he.copy(A.scissor),Le=A.scissorTest,fe.viewport(j),fe.scissor(he),fe.setScissorTest(Le),G=-1;return}else if(Me.__webglFramebuffer===void 0)je.setupRenderTarget(A);else if(Me.__hasExternalTextures)je.rebindTextures(A,Ye.get(A.texture).__webglTexture,Ye.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let Qe=A.depthTexture;if(Me.__boundDepthTexture!==Qe){if(Qe!==null&&Ye.has(Qe)&&(A.width!==Qe.image.width||A.height!==Qe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");je.setupDepthRenderbuffer(A)}}let Ce=A.texture;(Ce.isData3DTexture||Ce.isDataArrayTexture||Ce.isCompressedArrayTexture)&&(ye=!0);let We=Ye.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(We[O])?W=We[O][Y]:W=We[O],X=!0):A.samples>0&&je.useMultisampledRTT(A)===!1?W=Ye.get(A).__webglMultisampledFramebuffer:Array.isArray(We)?W=We[Y]:W=We,j.copy(A.viewport),he.copy(A.scissor),Le=A.scissorTest}else j.copy($e).multiplyScalar(oe).round(),he.copy(ot).multiplyScalar(oe).round(),Le=xt;if(Y!==0&&(W=D),fe.bindFramebuffer(k.FRAMEBUFFER,W)&&fe.drawBuffers(A,W),fe.viewport(j),fe.scissor(he),fe.setScissorTest(Le),X){let Me=Ye.get(A.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+O,Me.__webglTexture,Y)}else if(ye){let Me=O;for(let Ce=0;Ce<A.textures.length;Ce++){let We=Ye.get(A.textures[Ce]);k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+Ce,We.__webglTexture,Y,Me)}}else if(A!==null&&Y!==0){let Me=Ye.get(A.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Me.__webglTexture,Y)}G=-1};function Z0(A){let O=Ye.get(A);return(O.__readFormat!==A.format||O.__readType!==A.type)&&(O.__readFormat=A.format,O.__readType=A.type,O.__formatReadable=Dt.textureFormatReadable(A.format),O.__typeReadable=Dt.textureTypeReadable(A.type)),O}this.readRenderTargetPixels=function(A,O,Y,W,X,ye,Oe,Me=0){if(!(A&&A.isWebGLRenderTarget)){ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ce=Ye.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Oe!==void 0&&(Ce=Ce[Oe]),Array.isArray(Ce)&&(Ce=Ce[0]),Ce){let We=fe.getBoundFramebuffer(k.READ_FRAMEBUFFER);fe.bindFramebuffer(k.READ_FRAMEBUFFER,Ce);try{let Qe=A.textures[Me],ft=Qe.format,ke=Qe.type;A.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+Me);let ht=Z0(Qe);if(ht.__formatReadable===!1){ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ht.__typeReadable===!1){ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=A.width-W&&Y>=0&&Y<=A.height-X&&k.readPixels(O,Y,W,X,ue.convert(ft),ue.convert(ke),ye)}finally{fe.bindFramebuffer(k.READ_FRAMEBUFFER,We)}}},this.readRenderTargetPixelsAsync=async function(A,O,Y,W,X,ye,Oe,Me=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ce=Ye.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Oe!==void 0&&(Ce=Ce[Oe]),Array.isArray(Ce)&&(Ce=Ce[0]),Ce)if(O>=0&&O<=A.width-W&&Y>=0&&Y<=A.height-X){let We=fe.getBoundFramebuffer(k.READ_FRAMEBUFFER);fe.bindFramebuffer(k.READ_FRAMEBUFFER,Ce);let Qe=A.textures[Me],ft=Qe.format,ke=Qe.type;A.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+Me);let ht=Z0(Qe);if(ht.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ht.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Xt=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,Xt),k.bufferData(k.PIXEL_PACK_BUFFER,ye.byteLength,k.STREAM_READ),k.readPixels(O,Y,W,X,ue.convert(ft),ue.convert(ke),0),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),fe.bindFramebuffer(k.READ_FRAMEBUFFER,We);let Ft=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await B_(k,Ft,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,Xt),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,ye),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),k.deleteBuffer(Xt),k.deleteSync(Ft),ye}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,O=null,Y=0){let W=Math.pow(2,-Y),X=Math.floor(A.image.width*W),ye=Math.floor(A.image.height*W),Oe=O!==null?O.x:0,Me=O!==null?O.y:0;je.setTexture2D(A,0),fe.activeTexture(k.TEXTURE0),k.copyTexSubImage2D(k.TEXTURE_2D,Y,0,0,Oe,Me,X,ye),fe.unbindTexture()},this.copyTextureToTexture=function(A,O,Y=null,W=null,X=0,ye=0){let Oe,Me,Ce,We,Qe,ft,ke,ht,Xt,Ft=A.isCompressedTexture?A.mipmaps[ye]:A.image;if(Y!==null)Oe=Y.max.x-Y.min.x,Me=Y.max.y-Y.min.y,Ce=Y.isBox3?Y.max.z-Y.min.z:1,We=Y.min.x,Qe=Y.min.y,ft=Y.isBox3?Y.min.z:0;else{let yt=Math.pow(2,-X);Oe=Math.floor(A.width*yt),Me=Math.floor(A.height*yt),A.isDataArrayTexture?Ce=Ft.depth:A.isData3DTexture?Ce=Math.floor(Ft.depth*yt):Ce=1,We=0,Qe=0,ft=0}W!==null?(ke=W.x,ht=W.y,Xt=W.z):(ke=0,ht=0,Xt=0);let Ut=ue.convert(O.format),bn=ue.convert(O.type),Be;O.isData3DTexture?(je.setTexture3D(O,0),Be=k.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(je.setTexture2DArray(O,0),Be=k.TEXTURE_2D_ARRAY):(je.setTexture2D(O,0),Be=k.TEXTURE_2D),fe.activeTexture(k.TEXTURE0),fe.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,O.flipY),fe.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),fe.pixelStorei(k.UNPACK_ALIGNMENT,O.unpackAlignment);let In=fe.getParameter(k.UNPACK_ROW_LENGTH),wt=fe.getParameter(k.UNPACK_IMAGE_HEIGHT),ar=fe.getParameter(k.UNPACK_SKIP_PIXELS),wn=fe.getParameter(k.UNPACK_SKIP_ROWS),Kh=fe.getParameter(k.UNPACK_SKIP_IMAGES);fe.pixelStorei(k.UNPACK_ROW_LENGTH,Ft.width),fe.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Ft.height),fe.pixelStorei(k.UNPACK_SKIP_PIXELS,We),fe.pixelStorei(k.UNPACK_SKIP_ROWS,Qe),fe.pixelStorei(k.UNPACK_SKIP_IMAGES,ft);let Rs=A.isDataArrayTexture||A.isData3DTexture,or=O.isDataArrayTexture||O.isData3DTexture;if(A.isDepthTexture){let yt=Ye.get(A),dn=Ye.get(O),vi=Ye.get(yt.__renderTarget),zt=Ye.get(dn.__renderTarget);fe.bindFramebuffer(k.READ_FRAMEBUFFER,vi.__webglFramebuffer),fe.bindFramebuffer(k.DRAW_FRAMEBUFFER,zt.__webglFramebuffer);for(let on=0;on<Ce;on++)Rs&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Ye.get(A).__webglTexture,X,ft+on),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Ye.get(O).__webglTexture,ye,Xt+on)),k.blitFramebuffer(We,Qe,We+Oe,Qe+Me,ke,ht,ke+Oe,ht+Me,k.DEPTH_BUFFER_BIT,k.NEAREST);fe.bindFramebuffer(k.READ_FRAMEBUFFER,null),fe.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(X!==0||A.isRenderTargetTexture||Ye.has(A)){let yt=Ye.get(A),dn=Ye.get(O);fe.bindFramebuffer(k.READ_FRAMEBUFFER,B),fe.bindFramebuffer(k.DRAW_FRAMEBUFFER,L);for(let vi=0;vi<Ce;vi++)Rs?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,yt.__webglTexture,X,ft+vi):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,yt.__webglTexture,X),or?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,dn.__webglTexture,ye,Xt+vi):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,dn.__webglTexture,ye),X!==0?k.blitFramebuffer(We,Qe,We+Oe,Qe+Me,ke,ht,ke+Oe,ht+Me,k.COLOR_BUFFER_BIT,k.NEAREST):or?k.copyTexSubImage3D(Be,ye,ke,ht,Xt+vi,We,Qe,Oe,Me):k.copyTexSubImage2D(Be,ye,ke,ht,We,Qe,Oe,Me);fe.bindFramebuffer(k.READ_FRAMEBUFFER,null),fe.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else or?A.isDataTexture||A.isData3DTexture?k.texSubImage3D(Be,ye,ke,ht,Xt,Oe,Me,Ce,Ut,bn,Ft.data):O.isCompressedArrayTexture?k.compressedTexSubImage3D(Be,ye,ke,ht,Xt,Ft.width,Ft.height,Ce,Ut,Ft.data):k.texSubImage3D(Be,ye,ke,ht,Xt,Oe,Me,Ce,Ut,bn,Ft):A.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,ye,ke,ht,Oe,Me,Ut,bn,Ft.data):A.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,ye,ke,ht,Ft.width,Ft.height,Ut,Ft.data):k.texSubImage2D(k.TEXTURE_2D,ye,ke,ht,Oe,Me,Ut,bn,Ft);fe.pixelStorei(k.UNPACK_ROW_LENGTH,In),fe.pixelStorei(k.UNPACK_IMAGE_HEIGHT,wt),fe.pixelStorei(k.UNPACK_SKIP_PIXELS,ar),fe.pixelStorei(k.UNPACK_SKIP_ROWS,wn),fe.pixelStorei(k.UNPACK_SKIP_IMAGES,Kh),ye===0&&O.generateMipmaps===!0&&O.mipmapsAutoUpdate===!0&&k.generateMipmap(Be),fe.unbindTexture()},this.initRenderTarget=function(A){Ye.get(A).__webglFramebuffer===void 0&&je.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?je.setTextureCube(A,0):A.isData3DTexture?je.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?je.setTexture2DArray(A,0):je.setTexture2D(A,0),fe.unbindTexture()},this.resetState=function(){z=0,F=0,V=null,fe.reset(),we.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Gn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ut._getDrawingBufferColorSpace(e),t.unpackColorSpace=ut._getUnpackColorSpace()}};var Ff=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},J2=new Pi(-1,1,1,-1,0,1),h0=class extends tt{constructor(){super(),this.setAttribute("position",new Pe([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Pe([0,2,0,0,2,0],2))}},K2=new h0,Of=class{constructor(e){this._mesh=new Bt(K2,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,J2)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var Bf={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};var Pv={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new xe(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = clamp( texture2D( tDiffuse, vUv ), 0.0, 65504.0 ); // clamp to the half float range to prevent NaN, negative and infinite values from propagating

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};var To=class i extends Ff{constructor(e,t=1,n,s){super(),this.strength=t,this.radius=n,this.threshold=s,this.resolution=e!==void 0?new Q(e.x,e.y):new Q(256,256),this.clearColor=new xe(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new Ht(r,a,{type:cn,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let u=new Ht(r,a,{type:cn,depthBuffer:!1});u.texture.name="UnrealBloomPass.h"+h,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);let d=new Ht(r,a,{type:cn,depthBuffer:!1});d.texture.name="UnrealBloomPass.v"+h,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),r=Math.round(r/2),a=Math.round(a/2)}let o=Pv;this.highPassUniforms=yo.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Kt({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new Q(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new P(1,1,1),new P(1,1,1),new P(1,1,1),new P(1,1,1),new P(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=yo.clone(Bf.uniforms),this.blendMaterial=new Kt({uniforms:this.copyUniforms,vertexShader:Bf.vertexShader,fragmentShader:Bf.fragmentShader,premultipliedAlpha:!0,blending:Ks,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new xe,this._oldClearAlpha=1,this._basic=new oi,this._fsQuad=new Of(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new Q(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(e,t,n,s,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),o=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=a}_getSeparableBlurMaterial(e){let t=[],n=e/3;for(let a=0;a<e;a++)t.push(.39894*Math.exp(-.5*a*a/(n*n))/n);let s=[],r=[];for(let a=1;a<e;a+=2){let o=t[a],l=a+1<e?t[a+1]:0,c=o+l;s.push((a*o+(a+1)*l)/c),r.push(c)}return new Kt({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new Q(.5,.5)},direction:{value:new Q(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(e){return new Kt({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}};To.BlurDirectionX=new Q(1,0);To.BlurDirectionY=new Q(0,1);var Q2=document.querySelector("#paper"),Mn=new Rh({canvas:Q2,powerPreference:"high-performance",antialias:!1});Mn.outputColorSpace=zs;Mn.autoClear=!1;var mn=new Ir,Qt=new $t(22,1,1,400);function j2(i=512){let e=document.createElement("canvas");e.width=e.height=i;let t=e.getContext("2d"),n=5,s=()=>(n=n*16807%2147483647)/2147483647;t.fillStyle="rgb(128,128,0)",t.fillRect(0,0,i,i);let r=l=>{for(let c of[0,-i,i])for(let h of[0,-i,i])t.save(),t.translate(c,h),l(),t.restore()};for(let l=0;l<130;l++){let[c,h,u,d]=[s()*i,s()*i,20+s()*60,s()>.5?255:0];r(()=>{let p=t.createRadialGradient(c,h,0,c,h,u);p.addColorStop(0,`rgba(${d},128,0,.10)`),p.addColorStop(1,`rgba(${d},128,0,0)`),t.fillStyle=p,t.fillRect(c-u,h-u,u*2,u*2)})}t.lineCap="round";for(let l=0;l<2600;l++){let[c,h,u,d,p]=[s()*i,s()*i,s()*6.3,6+s()*26,(s()-.5)*14],f=s()>.45?255:0;t.strokeStyle=`rgba(${f},${f},0,${.05+s()*.13})`,t.lineWidth=.6+s()*1.1;let[_,g]=[Math.cos(u),Math.sin(u)],m=()=>{t.beginPath(),t.moveTo(c,h),t.quadraticCurveTo(c+_*d*.5-g*p,h+g*d*.5+_*p,c+_*d,h+g*d),t.stroke()};c<34||h<34||c>i-34||h>i-34?r(m):m()}let{data:a}=t.getImageData(0,0,i,i);for(let l=0;l<a.length;l+=4){let c=(s()-.5)*34;a[l]+=c*.5,a[l+1]+=c}let o=new _n(new Uint8Array(a.buffer),i,i);return o.wrapS=o.wrapT=Bs,o.magFilter=Ot,o.minFilter=ui,o.generateMipmaps=!0,o.anisotropy=4,o.needsUpdate=!0,o}var d0=new Ht(4,4,{type:cn,format:$r,minFilter:Et,magFilter:Et,generateMipmaps:!1}),Ch=7,Sn={time:{value:0},beat:{value:0},fibre:{value:j2()},shadowMap:{value:d0.texture},shadowAt:{value:new Ke},shadowUnit:{value:new Q(1,1)},lamp:{value:new P(0,0,30)},key:{value:new xe(1,1,1)},fill:{value:new xe(.4,.3,.5)},skyKey:{value:new xe(1,1,1)},rings:{value:Array.from({length:Ch},()=>new mt(0,0,0,0))},ringWide:{value:.13},heart:{value:new mt(0,0,0,1)}},Iv=`
uniform float time, ringWide, beat;
uniform vec4 rings[${Ch}];
uniform vec4 heart;
float ringOf(vec2 p, out vec2 slope){
  float sum = 0.; slope = vec2(0.);
  for (int i = 0; i < ${Ch}; i++) {
    if (rings[i].w < .002) continue;
    vec2 v = p - rings[i].xy; float d = length(v) + 1e-4;
    float w = ringWide * (1. + rings[i].z * .06);
    float x = (d - rings[i].z) / w;
    float e = exp(-x * x) * rings[i].w;
    sum += e; slope += v / d * (-2. * x * e);
  }
  return sum;
}`,eA=`
precision highp float;
uniform sampler2D fibre, shadowMap;
uniform mat4 shadowAt;
uniform vec2 shadowUnit;
uniform vec3 lamp, key, fill, skyKey;
varying vec3 P, N, A;
varying vec4 E; // x: shines by itself, y: number of the sheet, z: how much light falls through, w: free
varying vec2 L; // the place on a small thing
${Iv}
#ifdef DEPTH
void main(){
  #ifdef CUT
  CUT
  #endif
  gl_FragColor = vec4(P.z, 0., 0., 1.);
}
#else
float dither(vec2 p){ return fract(52.9829189 * fract(dot(p, vec2(.06711056, .00583715)))); }
// Looks around a point in a spiral. Each look is turned on by the golden angle: a multiplication and no sine.
const mat2 GOLDEN = mat2(-.737369, .675490, -.675490, -.737369);
float dark(vec2 at){ return texture2D(shadowMap, at).r; }
float litBy(vec3 p){
  vec4 q = shadowAt * vec4(p, 1.);
  vec2 at = q.xy / q.w * .5 + .5;
  vec2 unit = shadowUnit / (lamp.z - p.z);
  float turn = dither(gl_FragCoord.xy) * 6.2832;
  float over = 0., n = 0.;
  vec2 to = vec2(cos(turn), sin(turn));
  for (int i = 0; i < 7; i++) {
    float z = dark(at + to * sqrt((float(i) + .5) / 7.) * unit * .42);
    if (z > p.z + .045) { over += z; n += 1.; }
    to = GOLDEN * to;
  }
  if (n < .5) return 1.;
  float gap = over / n - p.z;
  float wide = clamp(gap * .085, .012, .8);
  // Deep inside a narrow shadow there is nothing left to look for.
  if (n > 6.5 && wide < .3) return 0.;
  float light = 0.;
  to = vec2(cos(turn + 1.), sin(turn + 1.));
  for (int i = 0; i < 10; i++) {
    light += step(dark(at + to * sqrt((float(i) + .5) / 10.) * unit * wide), p.z + .045);
    to = GOLDEN * to;
  }
  return light / 10.;
}
// The table under the stage throws light back from below. A sheet that stands in front keeps it away: that is the soft dark over every ridge.
float openTo(vec3 p){
  float turn = dither(gl_FragCoord.yx + 7.);
  float open = 0.;
  // A straight way stays straight for the lamp: where it begins and where it goes is worked out once.
  vec3 q0 = (shadowAt * vec4(p - vec3(0., .02, 0.), 1.)).xyw, up = (shadowAt * vec4(0., -.30, 1., 0.)).xyw, aside = shadowAt[0].xyw * .7;
  for (int i = 0; i < 7; i++) {
    float k = (float(i) + turn) / 7.;
    float high = .06 + k * k * 4.2;
    float side = fract(float(i) * .618 + turn) - .5;
    vec3 q = q0 + (up + aside * side) * high;
    open += step(dark(q.xy / q.z * .5 + .5), p.z + high + .03);
  }
  return open / 7.;
}
void main(){
  #ifdef CUT
  CUT
  #endif
  // The grain is as fine as the eye is close: two sizes of the same fibres, and the one that fits is shown.
  float zoom = log2(.0125 / max(length(fwidth(P.xy)) * .7, 1e-6));
  float size = .235 * exp2(floor(zoom)), part = smoothstep(.25, .75, fract(zoom));
  vec2 own = vec2(E.y * .377, E.y * .219), up = vec2(-.6, .8) * .0036;
  vec2 at1 = P.xy * size + own, at2 = at1 * 2. + .37;
  vec4 near = mix(texture2D(fibre, at1), texture2D(fibre, at2), part);
  float bump = near.g - mix(texture2D(fibre, at1 + up).g, texture2D(fibre, at2 + up).g, part);
  // No sheet lies quite flat.
  vec2 bow = vec2(sin(P.x * .31 + E.y * 2.1 + P.y * .23), cos(P.y * .37 + E.y * 1.3 - P.x * .17)) * .075;
  vec2 slope; float ring = ringOf(P.xy, slope);
  vec3 n = normalize(normalize(N) + vec3(bow - slope * 1.25, 0.));
  vec3 to = normalize(lamp - P);
  float face = dot(n, to);
  float light = litBy(P);
  float open = openTo(P);
  light *= .45 + .55 * open;
  vec3 paper = A * (1. + (near.r - .5) * .42);
  float warm = clamp(face * 1.12 - .06, 0., 1.4) * (1. + bump * 1.7);
  vec3 c = paper * ((E.z > .6 ? skyKey : key) * light * warm + fill * (.2 + .8 * open) * (.9 - .2 * n.y + bump * .8));
  // The sky behind her shines through the sheets that hang near it.
  float close = heart.z / (heart.z + length(P.xy - heart.xy));
  c += paper * vec3(1., .55, .42) * E.z * close * close * heart.w * (.8 + .5 * (near.r - .5));
  c += (paper * .55 + vec3(.30, .16, .12)) * ring * .62 * (key.r * .7 + .12);
  c = mix(c, A * (1. + (near.r - .5) * .22), E.x);
  #ifdef SHINE
  SHINE
  #endif
  gl_FragColor = vec4(c, 1.);
}
#endif`,tA=`
attribute vec3 tint; attribute vec4 extra;
void main(){
  vec4 at = modelMatrix * vec4(position, 1.);
  P = at.xyz; N = mat3(modelMatrix) * normal; A = tint; E = extra; L = uv;
  gl_Position = projectionMatrix * viewMatrix * at;
}`;function Xn({vertex:i=tA,cut:e,shine:t,uniforms:n={},side:s=Kn}={}){let r=o=>{let l={};return o&&(l.DEPTH=""),new Kt({side:s,uniforms:{...Sn,...n},vertexShader:`varying vec3 P, N, A; varying vec4 E; varying vec2 L;
${Iv}
${i}`,fragmentShader:Object.keys(l).map(h=>`#define ${h}
`).join("")+eA.replace(`#ifdef CUT
  CUT
  #endif`,e??"").replace(`#ifdef CUT
  CUT
  #endif`,e??"").replace(`#ifdef SHINE
  SHINE
  #endif`,t??"")})},a=r(!1);return a.userData.depth=r(!0),a}var Ih=Xn();function Lv(i){let e=new Zi(2,2),t=new kr;t.index=e.index,t.setAttribute("position",e.attributes.position);let n=new li(new Float32Array(i*4),4).setUsage(bh),s=new li(new Float32Array(i*4),4).setUsage(bh);t.setAttribute("at",n),t.setAttribute("is",s),t.instanceCount=i;let r=new Bt(t,new Kt({transparent:!0,blending:Ks,depthWrite:!1,vertexShader:`attribute vec4 at, is; varying vec2 q; varying vec3 c;
void main(){ q = position.xy; c = is.rgb * is.a; vec3 p = at.xyz + vec3(position.xy * at.w, 0.); gl_Position = is.a < .003 ? vec4(2., 2., 2., 1.) : projectionMatrix * viewMatrix * vec4(p, 1.); }`,fragmentShader:"varying vec2 q; varying vec3 c; void main(){ float d = length(q); float g = max(0., 1. - d); g = g * g * (.35 + .65 * g) + .5 * exp(-d * d * 34.); gl_FragColor = vec4(c * g, 1.); }"}));return r.frustumCulled=!1,r.userData.isLight=r.userData.isHigh=!0,mn.add(r),{mesh:r,set(a,o,l,c,h,u,d,p,f){n.array.set([o,l,c,h],a*4),s.array.set([u,d,p,f],a*4),n.needsUpdate=s.needsUpdate=!0}}}var u0=new Bt(new Zi(2,2));u0.frustumCulled=!1;var nA=new Pi(-1,1,1,-1,0,1),Ph=new Ht(4,4,{type:cn,samples:4}),zf=new To(new Q(4,4),.2,.5,1);zf.needsSwap=!1;var f0=new Kt({depthTest:!1,depthWrite:!1,uniforms:{picture:{value:Ph.texture},time:Sn.time,dim:{value:1},wide:{value:1}},vertexShader:"varying vec2 q; void main(){ q = uv; gl_Position = vec4(position.xy, 0., 1.); }",fragmentShader:`varying vec2 q; uniform sampler2D picture; uniform float time, dim, wide;
float hash(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
void main(){
  vec3 c = texture2D(picture, q).rgb * dim;
  vec2 v = (q - .5) * vec2(min(wide, 1.25), min(1. / wide, 1.25));
  c *= 1. - .62 * smoothstep(.28, .95, length(v));
  // Only what is brighter than paper bends towards white.
  float most = max(c.r, max(c.g, c.b));
  if (most > .72) c *= (.72 + .28 * (1. - exp(-(most - .72) / .28 * .7))) / most * mix(1., 1.02, .5);
  c = mix(12.92 * c, 1.055 * pow(max(c, 0.), vec3(1. / 2.4)) - .055, step(.0031308, c));
  c += (hash(gl_FragCoord.xy + fract(time) * 71.) - .5) * .014;
  gl_FragColor = vec4(c, 1.);
}`}),Nv=f0.uniforms.dim,Dv=i=>zf.strength=i,Di=new $t;Di.matrixAutoUpdate=!1;var fi=[];mn.add(Di);function Uv({W:i,H:e,ratio:t}){Mn.setPixelRatio(t),Mn.setSize(i,e,!1);let[n,s]=[Math.round(i*t),Math.round(e*t)];Ph.samples=t>1.4?2:4,Ph.setSize(n,s),zf.setSize(n/3,s/3);let r=Math.min(2048,Math.max(n,s)*1.35);d0.setSize(Math.round(i>e?r:r*i/e),Math.round(i>e?r*e/i:r)),f0.uniforms.wide.value=i/e,Qt.aspect=i/e}function Fv({depth:i=-5,near:e=1,reach:t=90,room:n=100,front:s=0}={}){Qt.updateProjectionMatrix(),Qt.updateMatrixWorld();let r=Qt.position,a=r.z-i,[o,l]=[-.2*a,.27*a];Sn.lamp.value.set(r.x+o,r.y+l,r.z);let c=Math.tan(Qt.fov*Math.PI/360),[h,u]=[c*Qt.aspect*1.22,c*1.22],[d,p]=[-o/a,-l/a],f=Di.projectionMatrix,_=Math.max(e,a-n),g=a+t*.8,m=Math.max(a*.4,r.z-s),y=Math.min(d-h,-h/1.22*1.05-o/g),S=Math.max(p+u,u/1.22*1.05-l/g),M=Math.max(d+h,h/1.22*1.05-o/m),w=Math.min(p-u,-u/1.22*1.05-l/m);f.makePerspective(y*_,M*_,S*_,w*_,_,t+a),Di.projectionMatrixInverse.copy(f).invert(),Di.matrixWorld.makeTranslation(Sn.lamp.value.x,Sn.lamp.value.y,Sn.lamp.value.z),Di.matrixWorldInverse.copy(Di.matrixWorld).invert(),Di.matrix.copy(Di.matrixWorld),Sn.shadowAt.value.multiplyMatrices(f,Di.matrixWorldInverse),Sn.shadowUnit.value.set(1/(M-y),1/(S-w)),fi.length=0,mn.traverseVisible(v=>v.isMesh&&fi.push(v,v.material));for(let v=0;v<fi.length;v+=2)fi[v].userData.isLight||(fi[v].material=fi[v+1].userData.depth),fi[v].visible=!fi[v].userData.isHigh;Mn.setRenderTarget(d0),Mn.setClearColor(new xe(-60,0,0),1),Mn.clear(),Mn.render(mn,Di);for(let v=0;v<fi.length;v+=2)fi[v].material=fi[v+1],fi[v].visible=!0;Mn.setRenderTarget(Ph),Mn.setClearColor(0,1),Mn.clear(),Mn.render(mn,Qt),zf.render(Mn,null,Ph,0,!1),Mn.setRenderTarget(null),u0.material=f0,Mn.render(u0,nA)}var iA=new Ue.Color,Ov={night:"#1d0f28",plum:"#3c1b41",wine:"#5b2450",mauve:"#7c4a80",lilac:"#a57cb8",pale:"#cbacd6",grey:"#cdbfc3",rose:"#e79aa8",coral:"#f4745f",ember:"#d64b46",peach:"#ffb18c",cream:"#fff0d6",gold:"#e3a233",brown:"#6d3b27",dark:"#2a1326",white:"#fff8ee"},pi=i=>iA.set(Ov[i]??i).clone();function p0(i,e,t=[0,0,0,0],n,s=.2){let r=i.attributes.position.count,[a,o]=[new Float32Array(r*3),new Float32Array(r*4)],l=pi(e),{array:c}=i.attributes.position,h=i.attributes.normal?.array;for(let u=0;u<r;u++){let d=n?n(c[u*3],c[u*3+1]):1,p=h&&h[u*3+2]<.95?s:0;a.set([l.r,l.g,l.b].map(f=>f*d*(1-p)+.92*p),u*3),o.set(t,u*4)}return i.setAttribute("tint",new Ue.BufferAttribute(a,3)),i.setAttribute("extra",new Ue.BufferAttribute(o,4)),i.attributes.uv||i.setAttribute("uv",new Ue.BufferAttribute(new Float32Array(r*2),2)),i}function sA(i){let e=new Ue.Shape,t=i.trim().match(/[MLQCZ]|-?[\d.]+/g),n=0,s,r=()=>Number(t[n++]);for(;n<t.length;){if(/[MLQCZ]/.test(t[n])&&(s=t[n++]),s==="Z"){e.closePath();continue}s==="M"?(e.moveTo(r(),r()),s="L"):s==="L"?e.lineTo(r(),r()):s==="Q"?e.quadraticCurveTo(r(),r(),r(),r()):e.bezierCurveTo(r(),r(),r(),r(),r(),r())}return e}var gt=(i,e,t,n=t)=>{let s=new Ue.Shape;return s.absellipse(i,e,t,n,0,Math.PI*2),s};function ne(i,e,{z:t=0,thick:n=.03,edge:s=.01,fine:r=10,sheet:a=0,shines:o=0,through:l=0,free:c=0,shade:h,map:u,white:d}={}){let p=new Ue.ExtrudeGeometry(typeof i=="string"?sA(i):i,{depth:n,bevelEnabled:s>0,bevelSize:s,bevelOffset:-s,bevelThickness:s,bevelSegments:1,curveSegments:r,steps:1});p.translate(0,0,t-n);let[f,_]=[p.attributes.position.array,p.attributes.normal.array],[g,m]=[[],[]];for(let M=0;M<f.length;M+=9)if(!(_[M+2]<-.3))for(let w=M;w<M+9;w++)g.push(f[w]),m.push(_[w]);let y=new Ue.BufferGeometry;y.setAttribute("position",new Ue.BufferAttribute(new Float32Array(g),3)),y.setAttribute("normal",new Ue.BufferAttribute(new Float32Array(m),3));let S=new Float32Array(g.length/3*2);if(u)for(let M=0;M<S.length/2;M++)S.set(u(g[M*3],g[M*3+1]),M*2);return y.setAttribute("uv",new Ue.BufferAttribute(S,2)),p0(y,e,[o,a,l,c],h,d)}function qn(i){let e=new Ue.BufferGeometry;for(let[t,n]of[["position",3],["normal",3],["uv",2],["tint",3],["extra",4]]){let s=i.reduce((o,l)=>o+l.attributes[t].array.length,0),r=new Float32Array(s),a=0;for(let o of i)r.set(o.attributes[t].array,a),a+=o.attributes[t].array.length;e.setAttribute(t,new Ue.BufferAttribute(r,n))}return e}var Ao=i=>()=>{i=i+1831565813|0;let e=Math.imul(i^i>>>15,1|i);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296};var Ro=12,gn=4,rA=[["plum","wine"],["wine","mauve"],["coral","ember"],["lilac","mauve"],["mauve","wine"],["ember","wine"],["wine","plum"],["lilac","mauve"],["coral","ember"],["mauve","wine"],["wine","plum"],["plum","plum"]],jn=i=>i<gn?-3.2*i:4.6*(i-gn+1);function Zr(i,e){let[t,n,s]=[i*2.37+1.1,i*4.11,i*1.73+2];return(.52+i%3*.09)*(Math.sin(e*.36+t)*.62+Math.sin(e*.83+n)*.3+Math.sin(e*1.9+s)*.1)+Math.abs(Math.sin(e*.19+t*1.7))**3*.7*(i<gn?1:.7)}var Lh=(i,e,t=1)=>Zr(i,e)-.5*t-.24*t*Math.sin(e*(.7-.13*t)+i*3.1+t)-.1*Math.sin(e*1.7+i+t*2);function Eo(i,{from:e,to:t,step:n=.14,bottom:s=-26,z:r=0,thick:a=.05,edge:o=.034,ink:l,sheet:c=0,through:h=0,shade:u}){let d=Math.ceil((t-e)/n),[p,f,_]=[[],[],[]];for(let m=0;m<=d;m++){let y=e+(t-e)*m/d,S=i(y),M=(i(y+.03)-i(y-.03))/.06,w=Math.hypot(M,1),[v,x]=[-M/w,1/w];if(p.push(y,S,r-a,y,S,r-o*.7,y,S,r-o*.7,y-v*o,S-x*o,r,y-v*o,S-x*o,r,y,s,r),f.push(v,x,0,v,x,0,v*.75,x*.75,.66,v*.75,x*.75,.66,0,0,1,0,0,1),m<d)for(let b of[0,2,4]){let[R,E]=[m*6+b,(m+1)*6+b];_.push(R,R+1,E,E,R+1,E+1)}}let g=new Ue.BufferGeometry;return g.setAttribute("position",new Ue.BufferAttribute(new Float32Array(p),3)),g.setAttribute("normal",new Ue.BufferAttribute(new Float32Array(f),3)),g.setIndex(_),p0(g.toNonIndexed(),l,[0,c,h,0],u)}function Co(i,e,t,n,s,r,a,o){let l=p=>p.replace(/-?[\d.]+/g,f=>(Number(f)*e).toFixed(4)),c=["M 0 .32 C -.5 .3 -.5 1.02 0 1.12 C .5 1.02 .5 .3 0 .32 Z","M -.34 .2 L 0 1.35 L .34 .2 Z","M 0 .16 C -.26 .3 -.2 1.1 0 1.5 C .2 1.1 .26 .3 0 .16 Z"][i],h=["M 0 .32 C .5 .3 .5 1.02 0 1.12 Z","M 0 .2 L 0 1.35 L .34 .2 Z","M 0 .16 C .26 .3 .2 1.1 0 1.5 Z"][i],u=[ne(l("M -.035 -.3 L -.025 .8 L .025 .8 L .035 -.3 Z"),"dark",{z:.01,edge:0,thick:.02,fine:2}),ne(l(c),t,{z:.05,thick:.03,edge:.012,fine:7,sheet:o}),ne(l(h),n,{z:.085,thick:.02,edge:.008,fine:7,sheet:o})],d=qn(u);return d.rotateZ(o*.05),d.translate(s,r,a),d}function Bv(i=()=>!0){let e=[];for(let n=0;n<Ro;n++){let s=Ao(n*91+5),[r,a]=rA[n],o=n<gn?46:34,l=[],c=n<gn?.11:.16;l.push(Eo(f=>Zr(n,f),{from:-o,to:o,step:c,ink:r,sheet:n*3,shade:(f,_)=>.8+.2*Math.min(1,Math.max(0,(_+2.4)/2.4))}));let h=f=>_=>Lh(n,_,f),u=pi(r).lerp(pi(a),.45);l.push(Eo(h(1),{from:-o,to:o,step:c,z:.42,ink:`#${u.getHexString()}`,sheet:n*3+1,shade:(f,_)=>.8+.2*Math.min(1,Math.max(0,(_+2.8)/2))})),l.push(Eo(h(2.05),{from:-o,to:o,step:c,z:.84,ink:a,sheet:n*3+2,shade:(f,_)=>.72+.28*Math.min(1,Math.max(0,(_+3.2)/2))}));let d=[["rose","coral"],["lilac","mauve"],["grey","pale"],["mauve","wine"],["ember","wine"]].filter(([f])=>f!==r);for(let f=-o+1;f<o-1;f+=1.1+s()*3.4){let _=s()>.6?3:s()>.4?2:1;for(let g=0;g<_;g++){let m=f+g*.34+s()*.1,[y,S]=d[Math.floor(s()*d.length)],M=s()>.55,[w,v,x]=[Math.floor(s()*3),.4+s()**2*.75,(s()-.5)*3];if(!i(n,m,M))continue;let b=M?h(1)(m):Zr(n,m);l.push(Co(w,v,y,S,m,b-.16,M?.2:-.14-.2*(g%2),x))}}let p=new Ue.Mesh(qn(l),Ih);p.frustumCulled=!1,p.position.z=jn(n),p.renderOrder=-jn(n),mn.add(p),e.push({mesh:p,y:0,rise:n<gn?1:0})}let t=[["pale",1.5,.23,-11.4],["grey",1.9,.17,-12.8]].map(([n,s,r,a],o)=>{let l=h=>s*(1-Math.abs(((h*r+o*.37)%1+1)%1*2-1))**1.25*(.7+.3*Math.sin(h*.31+o))*1.6+.12*Math.sin(h*1.3+o),c=new Ue.Mesh(qn([Eo(l,{from:-70,to:70,step:.16,ink:n,sheet:50+o,through:.9}),Eo(h=>l(h)-.5-.35*Math.sin(h*.9+o*2)-.12*Math.sin(h*2.3),{from:-70,to:70,step:.2,z:.4,ink:o?"pale":"lilac",sheet:53+o,through:.5})]),Ih);return c.frustumCulled=!1,c.position.z=a,c.renderOrder=60+o,mn.add(c),c});return{rows:e,peaks:t}}var m0=["plum","wine","mauve","lilac","pale","rose","coral","peach","cream"];function zv(){let i=m0.map((t,n)=>{let r=[0,0,1],[a,o]=[[],[]];for(let p=0;p<=320;p++)for(let f=0;f<4;f++)a.push(p/320*Math.PI*2,f,r[Math.min(2,f)]);for(let p=0;p<320;p++)for(let f=0;f<3;f++){let[_,g]=[p*4+f,(p+1)*4+f];o.push(_,g,_+1,g,g+1,_+1)}let l=new Ue.BufferGeometry;l.setAttribute("position",new Ue.BufferAttribute(new Float32Array(a),3)),l.setIndex(o);let c={hole:{value:3},own:{value:n},tint:{value:pi(t)},wild:{value:1}},h=n===m0.length-1,u=Xn({uniforms:c,vertex:`uniform float hole, own, wild; uniform vec3 tint;
void main(){
  float a = position.x, j = position.y;
  float turn = time * .02 * (mod(own, 2.) * 2. - 1.);
  float wave = sin(a * 3. + own * 1.7 + turn) * .055 + sin(a * 5. - own * 2.3 - turn * 1.4) * .035 + sin(a * 8. + own * 4.1) * .02 + sin(a * 13. + own * 2.9 + turn) * .009;
  float R = hole * (1. + wave * wild);
  vec2 way = vec2(cos(a), sin(a));
  vec2 slope; R += ringOf(heart.xy + way * R, slope) * (.24 + hole * .075);
  float thick = .06, edge = .03;
  if (hole < .03) { R = 0.; edge = 0.; } // shut
  float r = j < .5 ? R : j < 1.5 ? R : j < 2.5 ? R + edge : 260.;
  P = vec3(heart.xy + way * r, ${(-14.2-n*.95).toFixed(2)} + (j < .5 ? -thick : j < 1.5 ? -edge : 0.));
  N = j < 1.5 ? normalize(vec3(-way, .5)) : vec3(0., 0., 1.);
  A = tint; E = vec4(0., 60. + own, ${h?"2.2":"1.15"}, 0.); L = way * r;
  gl_Position = projectionMatrix * viewMatrix * vec4(P, 1.);
}`});u.userData.depth.uniforms=u.uniforms;let d=new Ue.Mesh(l,u);return d.frustumCulled=!1,d.renderOrder=70+n,mn.add(d),{uniforms:c,mesh:d}}),e=new Ue.Mesh(new Ue.PlaneGeometry(600,400),Xn({vertex:"void main(){ P = vec3(position.xy + heart.xy, -24.5); N = vec3(0., 0., 1.); A = vec3(1., .86, .66); E = vec4(1., 70., 0., 0.); L = position.xy; gl_Position = projectionMatrix * viewMatrix * vec4(P, 1.); }",shine:"float d = length(L); c = vec3(1.0, .80, .56) * (.12 + .95 * heart.w) * (.78 + .22 * exp(-d * d * .05)) * (1. + (near.r - .5) * .18);"}));return e.frustumCulled=!1,e.renderOrder=90,mn.add(e),{set(t,n,s,r){Sn.heart.value.set(n,s,1.6+t*3.4,r),i.forEach(({uniforms:a},o)=>{let l=m0.length-1-o;a.hole.value=Math.min(1,t*9)*.12+(.5+l*.2)*Math.min(1,t*2)*.35+t*(.75+l*.78+l*l*.035)})}}}var Vv={value:1},Ms=Xn({uniforms:{seen:Vv},vertex:`attribute vec3 tint; attribute vec4 extra; uniform float seen;
void main(){
  vec4 at = modelMatrix * vec4(position, 1.);
  P = at.xyz; N = mat3(modelMatrix) * normal; A = tint * seen; E = extra; L = uv;
  gl_Position = projectionMatrix * viewMatrix * at;
}`}),jt=(i,e,t=Ih)=>{let n=new Ue.Mesh(qn(i),t);return n.frustumCulled=!1,e?.add(n),n},ns=(i,e,t,n)=>`M ${i} ${e} L ${t} ${e} L ${t} ${n} L ${i} ${n} Z`,Po=(i,e,t,n,s,r)=>{let a=Math.atan2(n-e,t-i),[o,l]=[Math.cos(a+Math.PI/2),Math.sin(a+Math.PI/2)],c=new Ue.Shape;return c.moveTo(i+o*s,e+l*s),c.absarc(i,e,s,a+Math.PI/2,a+Math.PI*1.5,!1),c.lineTo(t-o*r,n-l*r),c.absarc(t,n,r,a-Math.PI/2,a+Math.PI/2,!1),c},g0="#7a4229",kf="#5d2f20",Vf="#9a5a36",x0="#e0a132",kv="#b9761f",Io="#f2c56a",aA="#d8402f";function Gv(){let i=new Ue.Group,e={edge:.035,thick:.1,white:.12},t=new Ue.Group,n=new Ue.Group,s=new Ue.Group,r=(v,x)=>{let b=x?kf:g0,R=[ne(Po(-1.1,.35,-2.55,1.25,.24,.17),b,{z:v+.02,...e})];R.push(ne(Po(-2.5,1.22,-2.95,1.62,.18,.24),b,{z:v+.04,...e}));for(let[I,N,D]of[[-3.62,1.72,.075],[-3.56,1.98,.08],[-3.4,2.2,.08],[-3.14,2.32,.075]])R.push(ne(Po(-2.98,1.66,I,N,.1,D),b,{z:v+.05,edge:.02,thick:.08,fine:5}));R.push(ne(Po(-2.9,1.5,-3.2,1.24,.11,.08),x?b:Vf,{z:v+.1,edge:.02,thick:.06,fine:5}));for(let[I,N]of[[0,Io],[1,"coral"],[2,Io]])R.push(ne(Po(-2.2-I*.12,.72+I*.075,-2.34-I*.12,1.36+I*.05-.02,.055,.055),N,{z:v+.12,edge:.015,thick:.06,fine:4}));return R.push(ne("M .3 .42 C -.5 .62 -1.2 .72 -1.85 1.08 C -2.05 .3 -1.95 -.7 -1.6 -1.55 C -1.2 -1.05 -.5 -.85 .1 -.85 C .85 -.7 .95 .35 .3 .42 Z",x?kv:x0,{z:v+.18,...e})),R.push(ne("M -1.72 1.0 C -1.95 .3 -1.86 -.65 -1.56 -1.36 L -1.38 -1.14 C -1.62 -.5 -1.68 .3 -1.5 .9 Z",x?"wine":"ember",{z:v+.22,edge:.02,thick:.05})),R};jt(r(-.55,!0),t,Ms),t.position.set(.55,6.75,0),i.add(t);let a=[ne("M -.95 7.05 C -1.2 6.2 -.72 5.8 -.85 5.2 C -1.2 3.6 -2.5 1.6 -3.1 -.6 L 4.0 -.6 C 3.0 1.6 1.4 3.6 .95 5.2 C .8 5.9 1.3 6.4 1.15 7.0 Q .1 7.6 -.95 7.05 Z",x0,{z:0,...e}),ne("M .35 5.2 C .9 3.4 1.5 1.6 1.7 -.6 L 4.0 -.6 C 3.0 1.6 1.4 3.6 .95 5.2 Z",kv,{z:.09,...e}),ne("M -.55 5.2 C -.7 3.6 -1.3 1.6 -1.6 -.6 L -.2 -.6 C -.15 1.6 -.2 3.6 -.1 5.2 Z",Io,{z:.07,...e}),ne("M -.93 5.55 Q 0 5.2 .98 5.55 L 1.0 5.05 Q 0 4.7 -.95 5.05 Z","ember",{z:.2,...e}),ne("M .5 5.2 C .95 4.4 .9 3.6 1.25 2.7 L .78 2.85 C .6 3.6 .55 4.4 .28 5.05 Z","coral",{z:.25,...e}),ne("M -1.0 7.02 C -.6 6.35 .7 6.3 1.2 6.98 C .9 7.35 .5 7.45 .1 7.45 C -.3 7.45 -.7 7.35 -1.0 7.02 Z","coral",{z:.12,...e})];for(let v=0;v<15;v++){let x=-2.62+v*.42;a.push(ne(`M ${x} .3 L ${x+.21} .8 L ${x+.42} .3 Z`,v%2?"wine":"ember",{z:.16,edge:.02,thick:.04,fine:2})),v%2&&v<13&&a.push(ne(gt(x+.2,1.25,.1),"cream",{z:.16,edge:.015,thick:.04,fine:6}))}jt(a,i,Ms);let o=[ne("M -.3 6.95 C -.22 7.4 -.3 7.7 -.35 8.1 L .55 8.1 C .5 7.7 .6 7.3 .72 6.95 Q .2 6.55 -.3 6.95 Z",kf,{z:.2,...e})];for(let[v,x,b]of[[7.12,.62,Io],[6.98,.72,"cream"],[6.82,.82,"ember"]])for(let R=0;R<9;R++){let E=Math.PI*(1.12+R/8*.76);o.push(ne(gt(.2+Math.cos(E)*x,v+.42+Math.sin(E)*x*.72,.062),b,{z:.3,edge:.015,thick:.05,fine:5}))}jt(o,i,Ms);let l={edge:.03,thick:.08,white:.05},c=[ne("M .5 9.2 C 1.0 8.9 .95 8.1 .62 7.8 C .3 7.42 -.25 7.22 -.5 7.3 C -.85 7.4 -1.02 7.85 -1.0 8.15 C -1.06 8.3 -1.02 8.42 -.98 8.5 C -1.02 8.9 -.9 9.3 -.5 9.5 C -.1 9.7 .3 9.5 .5 9.2 Z",g0,{z:.42,fine:14,...l}),ne("M .5 9.2 C 1.0 8.9 .95 8.1 .62 7.8 C .42 7.55 .1 7.36 -.18 7.29 C .3 7.75 .42 8.5 .2 9.3 Z",kf,{z:.45,edge:.015,thick:.03,white:0}),ne(gt(.74,8.3,.17,.24),g0,{z:.5,...l}),ne(gt(.76,8.29,.08,.13),kf,{z:.53,edge:.01,thick:.03,white:0}),ne("M -.88 8.52 Q -.74 8.38 -.58 8.5 Q -.74 8.44 -.88 8.52 Z","dark",{z:.5,edge:0,thick:.03,white:0}),ne("M -.34 8.5 Q -.12 8.32 .12 8.48 Q -.1 8.4 -.34 8.5 Z","dark",{z:.5,edge:0,thick:.03,white:0}),ne("M -.36 8.52 Q -.12 8.72 .14 8.5 Q -.1 8.34 -.36 8.52 Z",Vf,{z:.485,edge:.01,thick:.03,white:0}),ne("M -.9 8.54 Q -.74 8.68 -.57 8.52 Q -.74 8.4 -.9 8.54 Z",Vf,{z:.485,edge:.01,thick:.03,white:0}),ne("M -.38 8.8 Q -.1 9.0 .24 8.78 Q -.08 8.9 -.38 8.8 Z","dark",{z:.5,edge:0,thick:.03,white:0}),ne("M -.94 8.84 Q -.76 8.98 -.58 8.84 Q -.76 8.9 -.94 8.84 Z","dark",{z:.5,edge:0,thick:.03,white:0}),ne("M -.56 8.62 C -.62 8.4 -.8 8.24 -.78 8.14 C -.7 8.04 -.5 8.05 -.42 8.13 C -.42 8.3 -.5 8.45 -.48 8.62 Z",Vf,{z:.52,edge:.02,thick:.05,white:0}),ne(gt(-.1,8.12,.2,.14),"#a4523a",{z:.47,edge:.01,thick:.02,white:0})];for(let v of[-.28,-.16,-.02,.09])c.push(ne(Po(v,8.42,v-.03,8.35,.018,.008),"dark",{z:.51,edge:0,thick:.02,fine:2}));let u=[ne(((v,x,b,R,E,I,N=0)=>{let D=(B,L)=>{let z=N+B/E*Math.PI*2;return`${(v+Math.cos(z)*b*L).toFixed(3)} ${(x+Math.sin(z)*R*L).toFixed(3)}`};return`M ${D(0,1)} ${Array.from({length:E},(B,L)=>`Q ${D(L+.5,1+I)} ${D(L+1,1)}`).join(" ")} Z`})(.62,9.35,1.62,1.5,17,.2),"#2b0f26",{z:.12,fine:8,...l}),ne("M -1.08 8.9 C -1.32 9.7 -.8 10.5 .1 10.72 C 1.1 10.95 1.95 10.3 2.0 9.4 C 2.02 8.8 1.7 8.2 1.2 8.0 C .95 8.2 .92 8.5 .84 8.62 C .5 9.1 -.3 9.3 -1.08 8.9 Z","#431a38",{z:.6,fine:14,...l})];for(let[v,x,b,R]of[[-.72,9.5,.3,"#5a2648"],[-.12,9.82,.36,"#5a2648"],[.6,9.72,.34,"#5a2648"],[1.24,9.3,.33,"#5a2648"],[.28,10.3,.27,"#6d3155"],[1.05,10.02,.28,"#6d3155"],[-.5,10.1,.22,"#6d3155"],[1.42,8.72,.25,"#5a2648"]]){let E=gt(v,x,b);E.holes.push(gt(v+b*.12,x-b*.1,b*.62)),u.push(ne(E,R,{z:.68,edge:.02,thick:.05,white:.03,fine:12}))}for(let v=0;v<6;v++){let x=v/6*Math.PI*2+.3;u.push(ne(gt(.98+Math.cos(x)*.25,9.02+Math.sin(x)*.25,.19),v%2?"coral":Io,{z:.76+v%2*.03,edge:.02,thick:.05,fine:8}))}u.push(ne(gt(.98,9.02,.13),x0,{z:.86,edge:.03,thick:.06,fine:10}));let d=gt(.78,7.55,.34);d.holes.push(gt(.78,7.47,.15));let p=[ne(d,Io,{z:.62,edge:.04,thick:.08,fine:14}),ne(gt(.78,7.96,.06),"cream",{z:.6,edge:.02,thick:.05,fine:6})];jt(c,s,Ms),jt(u,s,Ms);let f=jt(p,new Ue.Group,Ms);f.geometry.translate(-.78,-8,0),f.position.set(.78,8,0),s.add(f);let _=new Ue.Group;jt([ne(gt(0,0,.27,.3),aA,{z:0,edge:.04,thick:.05,fine:14}),ne(gt(0,-.01,.18,.21),"#2a0d14",{z:.07,edge:0,thick:.02,fine:14}),ne("M -.13 .13 Q 0 .23 .13 .13 L .12 .08 Q 0 .13 -.12 .08 Z","white",{z:.09,edge:0,thick:.01,fine:6}),ne(gt(0,-.13,.1,.06),"#b33a3a",{z:.09,edge:0,thick:.01,fine:8})],_,Ms),_.position.set(-.55,7.78,.52),s.add(_);let g=[.15,7.6];s.children.forEach(v=>(v.position.x-=g[0],v.position.y-=g[1])),s.position.set(g[0],g[1],0),i.add(s),jt(r(.72,!1),n,Ms);let m=new Ue.Group;jt([ne("M -.36 -.62 L .36 -.62 Q .44 -.62 .44 -.54 L .44 .54 Q .44 .62 .36 .62 L -.36 .62 Q -.44 .62 -.44 .54 L -.44 -.54 Q -.44 -.62 -.36 -.62 Z","night",{z:0,thick:.08,edge:.025,fine:4}),ne(ns(-.35,-.5,.35,.5),"#ffe0a0",{z:.05,thick:.02,edge:0,shines:1,shade:()=>1.3}),ne(gt(-.08,-.17,.12,.09),"ember",{z:.07,thick:.01,edge:0,fine:6,shines:.6}),ne("M -.02 -.16 L -.02 .22 L .2 .13 L .2 .03 L .05 .09 L .05 -.16 Z","ember",{z:.07,thick:.01,edge:0,fine:1,shines:.6})],m,Ms),m.position.set(-3.3,1.98,1),m.rotation.z=.32,n.add(m),n.position.set(-.55,6.7,0),i.add(n),i.traverse(v=>(v.frustumCulled=!1,v.renderOrder=-20)),mn.add(i);let y=new Ue.Group,S=(v,x)=>b=>b<-4.5+v?-30:-.02-x+.05*Math.sin(b*2.1)+(b>1.5?2.3*(1-Math.exp(-((b-1.5)**2)*.05))*Math.exp(-((Math.max(0,b-8)/9)**2))-Math.max(0,b-12)*.5+.14*Math.sin(b*.9)-.12:0)-Math.max(0,-b-2.4+v)**2*.16,M=(v,x,b,R)=>{let E=N=>S(v,v*.5)(N),I=new Ue.Shape;I.moveTo(-3.2+v,E(-3.2+v)-.25);for(let N=-3.1+v;N<40;N+=.12)I.lineTo(N,E(N));return I.lineTo(40,-26),I.lineTo(3.2+v,-26),I.bezierCurveTo(1.6+v,-9,1.9+v,-3.4,-.6+v,-1.9-v*.6),I.bezierCurveTo(-1.8+v,-1.3-v*.4,-2.7+v,-.9-v*.3,-3.2+v,E(-3.2+v)-.25),ne(I,b,{z:x,thick:.06,edge:.034,sheet:R,fine:14,shade:(N,D)=>.72+.28*Math.min(1,Math.max(0,(D+7)/7))})},w=[[3.1,1.5,"coral","ember",1],[3.75,1,"lilac","mauve",0],[5.6,1.7,"pale","lilac",2],[6.3,1.2,"rose","coral",1],[8.4,1.6,"ember","wine",0],[9.2,1.1,"lilac","mauve",2]].map(([v,x,b,R,E],I)=>Co(E,x,b,R,v,S(0,0)(v)-.4,-.16,I%3-1));return jt([...w,M(0,0,"mauve",81),M(.55,.34,"wine",82),M(1.4,.68,"plum",83)],y),y.children[0].renderOrder=8,mn.add(y),{whole:i,rock:y,seen:Vv,phone(v=new Ue.Vector3){return m.getWorldPosition(v)},mouth(v=new Ue.Vector3){return _.getWorldPosition(v)},sing(v,x,b,R){_.scale.set(.62+v*.42-x*.1,.16+v*(.75+x*.55),1),s.rotation.z=-.1*x*v-.03+.035*b,i.rotation.z=.018*b;let E=v*(.25+x*.75);n.rotation.z+=(-.02-E*.62+.05*b-n.rotation.z)*.09,t.rotation.z+=(.34-E*.75-.04*b-t.rotation.z)*.08,f.rotation.z=Math.sin(R*2.6)*.09-b*.12}}}var Lo={y:.98,w:.42,h:.46};function Hv(){let i=new Ue.Group,{y:e,w:t,h:n}=Lo,s=v=>{let x=new Ue.Path;return x.moveTo(-t-v,e-n-v),x.lineTo(-t-v,e+n*.35),x.quadraticCurveTo(-t-v,e+n+v,0,e+n+v),x.quadraticCurveTo(t+v,e+n+v,t+v,e+n*.35),x.lineTo(t+v,e-n-v),x.closePath(),x},r=new Ue.Shape([[-.78,-.9],[.78,-.9],[.78,1.58],[0,2.25],[-.78,1.58]].map(([v,x])=>new Ue.Vector2(v,x)));r.holes.push(s(0));let a=new Ue.Shape(s(.07).getPoints(12));a.holes.push(s(-.005));let o={edge:.012,thick:.05};jt([Co(1,1.98,"mauve","plum",-1.02,-.07,-.5,-.42),Co(1,1.32,"wine","plum",-1.56,-.13,-.34,.88),Co(1,1.64,"mauve","plum",1.15,-.17,-.46,.32),ne(r,"rose",{z:0,...o,fine:12}),ne(a,"white",{z:.05,...o,fine:12}),ne("M 0 2.42 L -.96 1.6 L -.96 1.4 L 0 2.2 Z","wine",{z:.12,...o}),ne("M 0 2.42 L .96 1.6 L .96 1.4 L 0 2.2 Z","wine",{z:.12,...o,shade:()=>.8}),ne(ns(.34,1.7,.56,2.38),"coral",{z:-.05,...o}),ne(ns(-t-.14,e-n-.13,t+.14,e-n-.04),"white",{z:.17,thick:.14,edge:.012}),ne(ns(-.3,1.72,-.18,1.84),"peach",{z:.04,edge:.01,thick:.03,shines:0})],i);let l=.62,c=new Ue.Group,h=.62,u=[ne(ns(-h,e-n-.1,h,e+n+.1),"#f6a45e",{z:-.42,thick:.02,edge:0,shines:l,shade:(v,x)=>.62+.75*Math.exp(-((v-.24)**2+(x-e-.02)**2)*6)})];for(let v=0;v<9;v++)for(let x=0;x<8;x++)u.push(ne(gt(-.56+v*.14+x%2*.07,e-.48+x*.14,.018),"#ffd9a0",{z:-.41,thick:.01,edge:0,fine:3,shines:l}));let d="#8a5236";jt([...u,ne(ns(-.7,e+.24,-.2,e+.27),"wine",{z:-.33,thick:.05,edge:.006,shines:.3}),...[["coral",.1,.05],["lilac",.14,.04],["cream",.12,.035],["ember",.09,.05]].map(([v,x,b],R)=>ne(ns(-.42+R*.055,e+.27,-.42+R*.055+b,e+.27+x),v,{z:-.31,thick:.03,edge:.005,shines:.4})),ne(ns(.255,e-.5,.275,e-.02),"dark",{z:-.34,thick:.02,edge:0,shines:.2}),ne(`M .17 ${e-.04} L .36 ${e-.04} L .32 ${e+.13} L .21 ${e+.13} Z`,"#ffe9b8",{z:-.3,thick:.03,edge:.006,shines:1,shade:()=>1.35})],c),i.add(c);let p=new Ue.Group,f={edge:.009,thick:.03,shines:.32,white:.05};jt([ne("M -.26 -.5 C -.27 -.22 -.17 -.16 -.07 -.13 L .07 -.13 C .17 -.16 .27 -.22 .26 -.5 Z","lilac",{z:-.15,...f}),...[[-.14,-.27],[.1,-.31],[-.02,-.38],[.18,-.4],[-.2,-.42]].map(([v,x])=>ne(`M ${v} ${x+.035} L ${v+.01} ${x+.01} L ${v+.035} ${x} L ${v+.01} ${x-.01} L ${v} ${x-.035} L ${v-.01} ${x-.01} L ${v-.035} ${x} L ${v-.01} ${x+.01} Z`,"cream",{z:-.14,thick:.01,edge:0,shines:.4})),ne("M -.055 -.05 L -.05 -.17 Q 0 -.2 .05 -.17 L .055 -.05 Z","#6f3f29",{z:-.135,...f})],p);let _=new Ue.Group;jt([ne(gt(-.2,.17,.105),"#23111f",{z:-.17,...f}),ne(gt(.2,.17,.105),"#23111f",{z:-.17,...f}),ne(gt(0,.075,.2,.185),"#23111f",{z:-.14,...f}),ne(gt(-.185,0,.035,.045),d,{z:-.13,...f}),ne(gt(.185,0,.035,.045),d,{z:-.13,...f}),ne("M -.175 .03 C -.185 -.1 -.09 -.17 0 -.17 C .09 -.17 .185 -.1 .175 .03 C .16 .14 .08 .13 0 .1 C -.08 .13 -.16 .14 -.175 .03 Z",d,{z:-.105,...f}),ne(gt(-.105,-.065,.034,.024),"#c9664a",{z:-.095,thick:.01,edge:0,shines:.3}),ne(gt(.105,-.065,.034,.024),"#c9664a",{z:-.095,thick:.01,edge:0,shines:.3}),ne("M -.014 -.02 Q 0 -.055 .018 -.045 Q .012 -.02 .008 0 Z","#6f3f29",{z:-.09,thick:.012,edge:0,shines:.3}),ne(gt(-.075,0,.036,.034),"white",{z:-.092,thick:.012,edge:0,shines:.7}),ne(gt(.075,0,.036,.034),"white",{z:-.092,thick:.012,edge:0,shines:.7}),ne("M -.115 .055 Q -.075 .078 -.038 .058 Q -.075 .066 -.115 .055 Z","#23111f",{z:-.09,thick:.01,edge:0}),ne("M .115 .055 Q .075 .078 .038 .058 Q .075 .066 .115 .055 Z","#23111f",{z:-.09,thick:.01,edge:0})],_);let g=jt([-.075,.075].flatMap(v=>[ne(gt(v,0,.0265),"#1b0b16",{z:-.076,thick:.01,edge:0}),ne(gt(v-.009,.01,.0085),"white",{z:-.068,thick:.006,edge:0,shines:1})]),_),m=jt([-.075,.075].map(v=>ne(gt(v,.001,.039,.037),d,{z:-.064,thick:.01,edge:0,shines:.32})),_),y=jt([ne(gt(0,0,.026,.026),"#7c2430",{z:-.085,thick:.01,edge:0,fine:10})],_);y.position.y=-.105,p.position.set(-.06,e-.02,0),_.position.set(0,.06,0),p.add(_),c.add(p),jt([-.15,.17].map(v=>ne(gt(v-.06,e-n-.02,.05,.036),d,{z:.06,thick:.05,edge:.008,shines:.25})),c),jt([-1,1].map(v=>ne(`M ${v*(t+.06)} ${e+n+.05} L ${v*.12} ${e+n+.05} C ${v*.2} ${e+.2} ${v*.34} ${e+.02} ${v*(t-.02)} ${e-.12} L ${v*(t+.06)} ${e-.12} Z`,"coral",{z:-.06,thick:.02,edge:.01,shines:.18,fine:10})),c);let S=new Ue.Group;jt([ne(ns(-.003,.05,.003,.4),"wine",{z:-.05,thick:.004,edge:0}),ne("M 0 .085 Q .012 .012 .075 0 Q .012 -.012 0 -.085 Q -.012 -.012 -.075 0 Q -.012 .012 0 .085 Z","#ffd46a",{z:-.045,thick:.02,edge:.006,shines:.8,shade:()=>1.25})],S),S.position.set(-.24,e+.2,0),c.add(S);let M=[-1,1].map(v=>{let x=new Ue.Group,b=`M 0 ${-n-.03} L 0 ${n*.35} Q 0 ${n+.03} ${-v*t} ${n+.03} L ${-v*t} ${-n-.03} Z`,R=[ne(b,"coral",{z:.02,...o,fine:10})];for(let E=0;E<5;E++){let I=-n+.06+E*.145,[N,D]=v<0?[.06,t-.06]:[-t+.06,-.06];R.push(ne(ns(N,I,D,I+.075),"ember",{z:.045,thick:.02,edge:.01}))}return jt(R,x),x.position.set(v*t,e,.09),i.add(x),{hinge:x,side:v}});i.traverse(v=>(v.frustumCulled=!1,v.renderOrder=-20)),mn.add(i);let w=new Ue.Vector3;return{whole:i,room:c,star:()=>S.getWorldPosition(w),set({open:v=1,sing:x=0,look:b=[0,0],blink:R=0,sway:E=0,time:I=0,near:N=0}){for(let{hinge:D,side:B}of M)D.rotation.y=B*v*2.55*-1*-1;g.position.set(b[0]*.015,b[1]*.013,0),m.visible=R>.5,y.scale.set(.75+x*.5-N*.1,.22+x*1.2,1),_.rotation.z=E*.06-b[0]*.05,_.position.x=b[0]*.012,S.rotation.z=Math.sin(I*1.3)*.12,c.visible=v>.02}}}var Ss=(i,e,t,n)=>`M ${i} ${e} L ${t} ${e} L ${t} ${n} L ${i} ${n} Z`,Wv=1,[No,bs,Do,Nh,Gf]=[1.86,.92,3,3,7];function Xv(){let i={value:1},e=Xn({uniforms:{light:i},vertex:`attribute vec3 tint; attribute vec4 extra; uniform float light;
void main(){
  vec4 at = modelMatrix * vec4(position, 1.);
  float inside = step(.5, extra.w);
  P = at.xyz; N = mat3(modelMatrix) * normal; A = tint * mix(1., mix(.16, 1., light), inside); E = vec4(extra.x * mix(.35, 1., light), extra.yz, 0.); L = uv;
  gl_Position = projectionMatrix * viewMatrix * at;
}`}),t={edge:.02,thick:.08},n=(o,l)=>.55+.65*Math.exp(-(o*o*.35+(l-2.7)**2*.5)),s=[ne(Ss(-2.3,-1.6,2.3,3.55),"#d9bfc4",{z:0,...t}),...[-2.12,2.12].map(o=>ne(Ss(o-.13,-1.6,o+.13,3.5),"cream",{z:.06,...t,thick:.05})),ne("M -2.62 3.4 L -2.15 4.25 L 2.15 4.25 L 2.62 3.4 Z","ember",{z:.2,...t}),ne(Ss(-2.7,3.28,2.7,3.46),"gold",{z:.26,...t}),ne(Ss(1.2,4.1,1.55,4.75),"coral",{z:-.05,...t}),ne(Ss(-No-.13,bs-.13,No+.13,Do+.13),"white",{z:.09,...t}),ne(Ss(-No,bs,No,Do),"#ff9d4a",{z:.11,thick:.01,edge:0,shines:.92,free:Wv,shade:n}),ne(Ss(-2.2,bs-.24,2.2,bs-.1),"white",{z:.24,thick:.16,edge:.02}),ne("M -.38 -1.6 L -.38 .1 Q -.38 .5 0 .5 Q .38 .5 .38 .1 L .38 -1.6 Z","wine",{z:.1,...t})];for(let o=0;o<13;o++)s.push(ne(Ss(-2.42+o*.4-.07,3.08,-2.42+o*.4+.07,3.3),"gold",{z:.14,edge:.01,thick:.05,shade:()=>.85}));for(let o=1;o<Nh;o++)s.push(ne(Ss(-No,bs+o*(Do-bs)/Nh-.04,No,bs+o*(Do-bs)/Nh),"brown",{z:.18,thick:.05,edge:.006,shines:.35,free:Wv}));let r=new Ue.Mesh(qn(s),e);r.frustumCulled=!1,r.renderOrder=-15;let a=new Ue.Group;return a.add(r),mn.add(a),{whole:a,light:i,many:Nh*Gf,top:4.3,shelf(o){let[l,c]=[Math.floor(o/Gf),o%Gf],h=a.scale.x,{x:u,y:d,z:p}=a.position;return{x:u+h*((c-(Gf-1)/2)*.5),y:d+h*(Do-(l+1)*((Do-bs)/Nh)+.31),z:p+h*.2}}}}var _0=1,Hf=2,v0=3,Uh=4,S0=5,Zv=6,y0=7,Jv=8,M0=9,Wf=10,Kv={x:0,y:.56,w:.27,h:.33},qv=(i,e,t)=>`M ${-i} ${t-e} L ${-i} ${t+e*.45} Q ${-i} ${t+e} 0 ${t+e} Q ${i} ${t+e} ${i} ${t+e*.45} L ${i} ${t-e} Z`,Dh=(i,e,t,n)=>`M ${i} ${e} L ${t} ${e} L ${t} ${n} L ${i} ${n} Z`;function oA(i,e){let[t,n,s]=[[.5,.98,1.42],[.41,1.12,1.72],[.56,.98,1.26]][i],{y:r,w:a,h:o}=Kv,l=e?(p,f,_)=>ne(p,f,{..._,edge:0,fine:3}):ne,c=[l(`M ${-t} -.5 L ${-t} ${n} L 0 ${s} L ${t} ${n} L ${t} -.5 Z`,"white",{z:0,thick:.05,edge:.014,free:_0})],h=.1,u=(s-n)/t,d=p=>`M 0 ${s+.11} L ${p*(t+h)} ${n-u*h+.09} L ${p*(t+h)} ${n-u*h-.05} L 0 ${s-.05} Z`;i===2?c.push(l(`M ${-t-.09} ${n-.06} L ${-t*.7} ${s+.12} L ${t*.7} ${s+.12} L ${t+.09} ${n-.06} Z`,"white",{z:.09,edge:.012,free:Hf})):c.push(l(d(-1),"white",{z:.09,edge:.012,free:Hf}),l(d(1),"white",{z:.09,edge:.012,free:Hf,shade:()=>.82})),c.push(l(Dh(t*.42,n,t*.42+.13,s+.12),"white",{z:-.03,edge:.01,free:_0,shade:()=>.8})),c.push(l(qv(a+.045,o+.045,r),"white",{z:.035,thick:.03,edge:.01,fine:6})),c.push(l(qv(a,o,r),"peach",{z:.045,thick:.01,edge:0,fine:6,free:v0,map:(p,f)=>[p/a,(f-r)/o]})),c.push(l(Dh(-.012,r-o,.012,r+o),"white",{z:.066,thick:.015,edge:0}),l(Dh(-a,r+.06,a,r+.084),"white",{z:.066,thick:.015,edge:0})),c.push(l(Dh(-a-.09,r-o-.07,a+.09,r-o-.01),"white",{z:.11,thick:.08,edge:.01}));for(let p of[-1,1]){let f=`M 0 ${r-o} L 0 ${r+o*.45} Q 0 ${r+o*.93} ${-p*a} ${r+o} L ${-p*a} ${r-o} Z`,_=p<0?Uh:S0;c.push(l(f,"white",{z:.02,thick:.03,edge:.01,fine:6,free:_}));for(let g of e?[]:[0,1,2,3]){let m=r-o+.08+g*.125;c.push(l(Dh(...p<0?[.05,m,a-.05,m+.055]:[-a+.05,m,-.05,m+.055]),"white",{z:.036,thick:.012,edge:.008,free:_,shade:()=>.84}))}}return qn(c)}function lA(){let i=ne,e=[],t="M -.045 .3 L -.05 .02 L -.1 .02 L -.1 -.02 L .03 -.02 L .05 .3 Z";return e.push(i(t,"dark",{z:-.05,thick:.03,edge:0,fine:2,free:Jv}),i(t,"dark",{z:0,thick:.03,edge:0,fine:2,free:y0})),e.push(i("M -.1 .72 Q -.16 .45 -.2 .22 Q 0 .16 .2 .22 Q .17 .5 .1 .72 Q 0 .78 -.1 .72 Z","white",{z:.05,thick:.05,edge:.012,fine:4,free:Zv})),e.push(i(gt(-.02,.86,.105),"brown",{z:.07,thick:.04,edge:.01,fine:6})),e.push(i("M -.12 .88 Q -.12 1.0 0 1.0 Q .13 1.0 .12 .8 Q .06 .8 .03 .9 Z","dark",{z:.1,thick:.03,edge:.006,fine:5})),e.push(i("M 0 .66 L -.24 .56 L -.25 .5 L 0 .56 Z","white",{z:.12,thick:.03,edge:.008,fine:2,free:Wf})),e.push(i("M -.36 .42 L -.16 .42 L -.16 .7 L -.36 .7 Z","cream",{z:.16,thick:.02,edge:.01,fine:2,free:M0})),qn(e)}var Fh=`
attribute vec3 tint; attribute vec4 extra;
attribute vec4 place, mood; attribute vec3 one, two;`,cA=`${Fh}
void main(){
  float part = extra.w; vec3 p = position, n = normal; A = tint; E = vec4(extra.xyz, 0.); L = uv;
  if (part == ${_0}.) A = mix(one, vec3(.92), step(normal.z, .95) * .16) * tint;
  if (part == ${Hf}.) A = mix(two, vec3(.92), step(normal.z, .95) * .16) * tint;
  if (part == ${Uh}. || part == ${S0}.) {
    A = mix(two, vec3(.92), step(normal.z, .95) * .16) * tint;
    float side = part == ${Uh}. ? -1. : 1.;
    float turn = mood.x * 2.62, c = cos(turn), s = sin(turn);
    p = vec3(side * ${Kv.w} + p.x * c + side * p.z * s * -1., p.y, .075 + abs(p.x) * s + p.z * abs(c));
    n = vec3(n.x * c - side * n.z * s * .6, n.y, max(.2, n.z * abs(c)));
  }
  if (part == ${v0}.) E = vec4(1., mood.z, mood.y, 9.);
  if (part != ${v0}.) A *= mix(.62, 1.06, clamp(mood.y, 0., 1.));
  float hit = mood.w;
  p.y *= 1. - hit * .13; p.x *= 1. + hit * .09;
  p.x += p.y * sin(hit * 6.) * .05;
  P = place.xyz + p * place.w; N = n; E.y += mood.z * 7.;
  gl_Position = projectionMatrix * viewMatrix * vec4(P, 1.);
}`,hA=`
if (E.w > 8.) {
  float on = E.z, seed = fract(E.y * 13.7);
  vec2 q = L; q.x += (seed - .5) * .5;
  float lampD = length(q - vec2(.55, .35));
  vec3 room = mix(vec3(1.25, .56, .22), vec3(1.6, 1.02, .5), smoothstep(-1., 1.2, q.y)) + vec3(1.2, .8, .4) * exp(-lampD * lampD * 5.);
  float bob = sin(beat * 3.14159 + seed * 1.3) * .05;
  vec2 h = q - vec2(-.15, -.2 + bob);
  float head = length(h * vec2(1., .9)) - .27;
  float hair = length(h - vec2(.05 * (seed - .5), .14)) - .27 - .06 * step(.5, seed);
  float body = max(length((h + vec2(0., .95)) * vec2(.85, 1.)) - .62, -1.);
  float who = min(min(head, hair), body);
  float mouth = length((h - vec2(-.06, -.09)) * vec2(1., .8)) - .055 - .035 * bob * 10.;
  vec3 shade = mix(vec3(.24, .07, .12), vec3(.40, .13, .14), smoothstep(-.4, .1, h.y));
  room = mix(room, mix(shade, vec3(1.3, .7, .35), 1. - smoothstep(0., .03, mouth)), 1. - smoothstep(0., .03, who));
  c = mix(vec3(.05, .025, .07), room, on) * (.94 + .12 * near.r);
}`,uA=`${Fh}
void main(){
  float part = extra.w; vec3 p = position, n = normal; A = tint; E = vec4(extra.xyz, 0.); L = uv;
  float walk = mood.x, phase = mood.y, carries = mood.z;
  if (part == ${Zv}. || part == ${Wf}.) A = one * tint * (part == ${Wf}. ? .85 : 1.);
  if (part == ${y0}. || part == ${Jv}.) {
    float a = sin(phase + (part == ${y0}. ? 0. : 3.14159)) * .62 * walk;
    vec2 v = p.xy - vec2(0., .3); p.xy = vec2(0., .3) + mat2(cos(a), sin(a), -sin(a), cos(a)) * v;
  }
  if (part == ${M0}.) { p.xy = mix(vec2(-.26, .5), p.xy, carries); A = vec3(1.5, 1.05, .55); E.x = 1.; if (carries < .02) p *= 0.; }
  if (part == ${Wf}. && carries < .02) p.xy = vec2(p.x * .3, p.y - abs(p.x) * .9);
  float hop = abs(sin(phase)) * .06 * walk + mood.w * .13;
  p.y += hop; p.xy += vec2(-p.y * .10 * walk, 0.);
  p.x *= two.x; n.x *= two.x;
  if (part != ${M0}.) A *= two.y;
  P = place.xyz + p * vec3(place.w, place.w, 1.); N = n; 
  gl_Position = place.w < .001 ? vec4(2., 2., 2., 1.) : projectionMatrix * viewMatrix * vec4(P, 1.);
}`;function Oh(i,e,t){let n=new Ue.InstancedBufferGeometry;for(let[o,l]of Object.entries(i.attributes))n.setAttribute(o,l);let s=(o,l)=>{let c=new Ue.InstancedBufferAttribute(new Float32Array(e*l),l).setUsage(Ue.DynamicDrawUsage);return n.setAttribute(o,c),c},r={place:s("place",4),mood:s("mood",4),one:s("one",3),two:s("two",3)};n.instanceCount=e;let a=new Ue.Mesh(n,t);return a.frustumCulled=!1,a.renderOrder=-20,mn.add(a),{mesh:a,...r,count:e,used:0}}var dA=["cream","grey","rose","pale","peach","white","lilac"],fA=["rose","lilac","mauve","grey","pale","wine","mauve"],$v=["ember","wine","coral","plum","mauve","gold"];function Qv(i=760){let e=Xn({vertex:cA,shine:hA}),t=[0,1,2,3,4,5].map(r=>Oh(oA(r%3,r>2),r>2?Math.ceil(i/2.4):24,e)),n=Ao(77),s=[];return{houses:s,add({row:r,kind:a=Math.floor(n()*3),size:o=1,...l}){l.isEarly||(a+=3);let c=t[a],h=c.used++,[u,d]=[pi((l.isEarly?dA:fA)[Math.floor(n()*7)]),pi($v[Math.floor(n()*$v.length)])];c.one.array.set([u.r,u.g,u.b],h*3),c.two.array.set([d.r,d.g,d.b],h*3),c.one.needsUpdate=c.two.needsUpdate=!0;let p={row:r,kind:a,i:h,size:o,seed:n(),x:0,y:0,z:0,open:0,light:0,hit:0,grow:1,...l};return s.push(p),p},update(){for(let r of s){let a=t[r.kind];a.place.array.set([r.x,r.y,r.z,r.size*r.grow],r.i*4),a.mood.array.set([r.open,r.light,r.seed,r.hit],r.i*4)}for(let r of t)r.place.needsUpdate=r.mood.needsUpdate=!0,r.mesh.geometry.instanceCount=r.used},set isWide(r){for(let a of t.slice(3))a.mesh.visible=r}}}var Yv=["coral","gold","cream","ember","lilac","peach","mauve","grey"];function jv(i=90){let e=Oh(lA(),i,Xn({vertex:uA})),t=Ao(9),n=Array.from({length:i},(s,r)=>{let a=pi(Yv[Math.floor(t()*Yv.length)]);return e.one.array.set([a.r,a.g,a.b],r*3),{i:r,x:0,y:0,z:0,size:0,walk:0,phase:t()*6,carries:0,hop:0,face:1,is:"away"}});return{people:n,update(){for(let s of n)e.place.array.set([s.x,s.y,s.z,s.size],s.i*4),e.mood.array.set([s.walk,s.phase,s.carries,s.hop],s.i*4),e.two.array.set([s.face,s.tone??1,0],s.i*3);e.place.needsUpdate=e.mood.needsUpdate=e.two.needsUpdate=e.one.needsUpdate=!0}}}function ey(i=64){let e=a=>ne(`M 0 .1 L ${a*.55} .16 L ${a*.98} -.1 L ${a*.4} -.12 L 0 -.12 Z`,"white",{z:0,thick:.02,edge:0,fine:1,free:a<0?Uh:S0}),t=Oh(qn([e(-1),e(1),ne("M 0 .42 L .1 .1 L .07 -.2 L .16 -.46 L 0 -.36 L -.16 -.46 L -.07 -.2 L -.1 .1 Z","white",{z:.05,thick:.03,edge:.008,fine:1})]),i,Xn({vertex:`${Fh}
void main(){
  vec3 p = position; A = one * tint * (extra.w == ${Uh}. ? .84 : 1.); E = vec4(.25, extra.yz, 0.); L = uv;
  float flap = sin(mood.x) * .95 + .2, side = sign(p.x);
  if (extra.w > 0.) { float c = cos(flap), s = sin(flap); p = vec3(p.x * c, p.y, abs(p.x) * s); N = normalize(vec3(-side * s, .1, c)); } else N = normal;
  float a = mood.y, c = cos(a), s = sin(a);
  p.xy = mat2(c, s, -s, c) * p.xy;
  P = place.xyz + p * place.w;
  gl_Position = place.w < .001 ? vec4(2., 2., 2., 1.) : projectionMatrix * viewMatrix * vec4(P, 1.);
}`})),n=Ao(31),s=Array.from({length:i},(a,o)=>{let l=pi(["white","cream","peach","rose","coral","pale"][Math.floor(n()*6)]);return t.one.array.set([l.r,l.g,l.b],o*3),{a:o/i*Math.PI*2+n(),fast:.75+n()*.6,high:n(),size:.42+n()*.4,phase:n()*6,late:n()*1.5}}),r=-1;return t.mesh.visible=!1,t.mesh.userData.isHigh=!0,{fly(a){r=a,t.mesh.visible=!0},update(a,o,l,c,h){if(!t.mesh.visible)return;let u=!1;s.forEach((d,p)=>{let f=a-r-d.late,_=f*d.fast/5.6;if(f<0||_>1)return void t.place.array.set([0,0,0,0],p*4);u=!0;let g=_*(9+h*.34)*(.6+d.high*.7),m=d.a+Math.sin(f*.7+d.phase)*.35,[y,S]=[o+Math.cos(m)*g,l+Math.abs(Math.sin(m))*g*.72+Math.sin(_*3)*1.4+.3];t.place.array.set([y,S,c-.8+_*_*h,d.size*Math.min(1,_*7)*(.8+h*.008)],p*4),t.mood.array.set([d.phase+f*(9+d.high*3),Math.atan2(Math.sin(m)*.6+.35,Math.cos(m))-Math.PI/2,0,0],p*4)}),!u&&a-r>3&&(t.mesh.visible=!1),t.place.needsUpdate=t.mood.needsUpdate=t.one.needsUpdate=!0}}}var pA=`${Fh}
void main(){
  vec3 p = position; float lit = mood.z;
  A = one * tint * mix(.13, 1.32, lit); E = vec4(.9 * lit, extra.yz, 0.); L = uv;
  p.z += sin(p.x * 7. + mood.y) * .04;
  float c = cos(mood.x), s = sin(mood.x);
  p.xy = mat2(c, s, -s, c) * vec2(p.x * mix(1., .72, .5 + .5 * sin(mood.y * .7)), p.y);
  N = normalize(normal + vec3(cos(p.x * 7. + mood.y) * -.25, 0., 0.));
  P = place.xyz + p * place.w;
  gl_Position = place.w < .001 ? vec4(2., 2., 2., 1.) : projectionMatrix * viewMatrix * vec4(P, 1.);
}`,mA=()=>qn([ne("M -.19 -.25 L .19 -.25 L .19 .17 L .11 .25 L -.19 .25 Z","cream",{z:0,thick:.02,edge:.01,fine:2}),...[-.17,.14].map(i=>ne(`M -.13 ${i} L .13 ${i} L .13 ${i+.022} L -.13 ${i+.022} Z`,"rose",{z:.02,thick:.01,edge:0,fine:1})),ne(gt(-.045,-.065,.062,.047),"wine",{z:.03,thick:.01,edge:0,fine:6}),ne("M -.008 -.06 L -.008 .11 L .09 .07 L .09 .03 L .018 .055 L .018 -.06 Z","wine",{z:.03,thick:.01,edge:0,fine:1})]);function ty(i=110){let e=Oh(mA(),i,Xn({vertex:pA})),t=pi("white"),n=Array.from({length:i},(s,r)=>(e.one.array.set([t.r,t.g,t.b],r*3),{i:r,is:"free",x:0,y:0,z:0,size:0,turn:0,wave:r*1.7,light:1}));return e.one.needsUpdate=!0,{sheets:n,fly({from:s,to:r,seconds:a=1.5,size:o=[.3,1],bend:l=.9,late:c=0,light:h=1,stays:u=!1,then:d}){let p=n.find(_=>_.is==="free");if(!p)return;let f=typeof s=="function"?{...s()}:s;return Object.assign(p,{is:"flies",from:f,to:r,k:-c/a,seconds:a,sizes:o,bend:l,light:h,lightTo:h,stays:u,then:d,size:0,lean:(Math.random()-.5)*.7})},drop(s,r=1){Object.assign(s,{is:"falls",t:0,vx:r*1.1,vy:1.5,lightTo:0})},free(s){Object.assign(s,{is:"free",size:0,then:void 0})},step(s){for(let r of n)if(r.is!=="free")if(r.light+=(r.lightTo-r.light)*(1-Math.exp(-s*7)),r.is==="flies"){r.k+=s/r.seconds;let a=Math.min(1,Math.max(0,r.k)),o=a*a*(3-2*a)*.25+a*.75,l=typeof r.to=="function"?r.to():r.to,c=Math.hypot(l.x-r.from.x,l.y-r.from.y);if(r.x=r.from.x+(l.x-r.from.x)*o,r.y=r.from.y+(l.y-r.from.y)*o+Math.sin(o*Math.PI)*r.bend*Math.min(1.6,c*.3),r.z=r.from.z+(l.z-r.from.z)*Math.min(1,o*1.5),r.size=r.k<=0?0:(r.sizes[0]+(r.sizes[1]-r.sizes[0])*Math.min(1,a*3))*(r.stays?1:1-.55*Math.max(0,(a-.8)/.2)),r.turn=r.lean*(1-a)+Math.sin(a*9+r.i)*.16*(1-a),r.wave+=s*7*(1-a*.7),r.k>=1){let{then:h}=r;r.is=r.stays?"rests":"free",r.stays||(r.size=0),h?.(r)}}else r.is==="falls"&&(r.t+=s,r.vy-=s*3.2,r.vy=Math.max(r.vy,-.85),r.x+=(r.vx*Math.exp(-r.t*1.2)+Math.sin(r.t*5)*.35)*s,r.y+=r.vy*s,r.z+=s*.5,r.turn+=s*1.6*Math.cos(r.t*4),r.wave+=s*5,r.size=1.05*Math.min(1,Math.max(0,(2.4-r.t)/.7)),r.t>2.4&&(r.is="free",r.size=0))},update(){for(let s of n)e.place.array.set([s.x,s.y,s.z,s.is==="free"?0:s.size],s.i*4),e.mood.array.set([s.turn,s.wave,s.light,0],s.i*4);e.place.needsUpdate=e.mood.needsUpdate=!0}}}function Bh(i=3711){return()=>{i|=0,i=i+1831565813|0;let e=Math.imul(i^i>>>15,1|i);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}var b0=Math.PI*2;function w0(i,e){for(let[t,n]of e)i.addColorStop(t,n);return i}function is(i,e,t,n=1,s=!1){i.beginPath();for(let r=0;r<e.length;r+=2)r?i.lineTo(e[r],e[r+1]):i.moveTo(e[r],e[r+1]);s?(i.closePath(),i.fillStyle=t,i.fill()):(i.lineWidth=n,i.strokeStyle=t,i.stroke())}var Ui=(i,e,t)=>is(i,e,t,0,!0);function ws(i,e,t,n,s,r,a=0){i.beginPath(),i.ellipse(e,t,n,s,a,0,b0),i.fillStyle=r,i.fill()}function zh(i,e,t,n,s,r="transparent",a=n){i.save(),i.translate(e,t),i.scale(1,a/n),i.fillStyle=w0(i.createRadialGradient(0,0,0,0,0,n),[[0,s],[1,r]]),i.fillRect(-n,-n,2*n,2*n),i.restore()}function Xf(i,e,t,n,s="#ffda88"){i.save(),i.translate(e,t),i.scale(n,n),i.fillStyle=s,i.beginPath(),i.moveTo(0,-1.32);for(let r=0;r<4;r++)i.quadraticCurveTo(.06,-.07,r%2?1.32:1,0),i.rotate(Math.PI/2);i.fill(),i.restore()}function ny(i,e,t,n=.06){let r=document.createElement("canvas");r.width=r.height=173;let a=r.getContext("2d"),o=a.createImageData(173,173),l=Bh(794);for(let c=0;c<o.data.length;c+=4)o.data[c]=o.data[c+1]=o.data[c+2]=l()<.5?255:0,o.data[c+3]=255*l()*n;a.putImageData(o,0,0),i.fillStyle=i.createPattern(r,"repeat"),i.fillRect(0,0,e,t)}function T0(i,e,t,n=0){let s=document.createElement("canvas");s.setAttribute("aria-hidden","true"),s.className="together-print",s.dataset.print=e,s.style.opacity=n;let r=s.getContext("2d"),a=new Map,o=i.time,l,c,h,u,d;function p(){l=Math.min(i.W,i.H)/800,c=i.W/l,h=i.H/l,u=l*Math.min(i.ratio??1,2,Math.sqrt(27e5/(i.W*i.H)));let m=Math.round(c*u),y=Math.round(h*u);(s.width!==m||s.height!==y)&&(s.width=m,s.height=y,a.clear())}function f(m,y,S=0,M=1){let w=Math.min(u*M,Math.sqrt(42e5/(c*h)));if(!a.has(m)){let x=document.createElement("canvas");x.width=Math.ceil((c+2*S)*w),x.height=Math.ceil((h+2*S)*w);let b=x.getContext("2d");b.lineJoin=b.lineCap="round",b.setTransform(w,0,0,w,S*w,S*w),y(b),a.set(m,x)}let v=a.get(m);r.drawImage(v,-S,-S,v.width/w,v.height/w)}function _(){p();let m=i.time-o;d===m&&a.size&&i.paused||(d=m,r.save(),r.setTransform(u,0,0,u,0,0),r.clearRect(0,0,c+1,h+1),r.lineJoin=r.lineCap="round",t({c:r,w:c,h,t:m,cache:f,unit:l,tall:c<.95*h}),r.restore())}p(),document.body.append(s),i.layers.add(_);let g={paint:_,get size(){return{w:c,h,unit:l}},opacity(m){s.style.opacity=it(m)},fade(m,y=.8){let S=Number(s.style.opacity);return i.during(y,M=>g.opacity(Ct(S,m,Zt(M))))},remove(){i.layers.delete(_),s.remove(),s.width=s.height=1,a.clear()}};return g}var{sin:Jr,cos:gA}=Math;function xA(i,e,t){let n=Math.min(1.45,i/1060,e/(t?1335:819)),s=o=>Math.abs(o/i-.636);return{w:i,h:e,scale:n,height:(o,l)=>e*(.418+l*.063)+Math.sin(o/i*(6+l*1.4)+l*3.11)*n*(l<3?77:40)+26*Jr(o/133+l*42)*n+(t?60:0)*n,edge:o=>e*(.735-.47*Math.exp(-9*s(o)**1.35))+10*Jr(o/22),tall:t}}function sy(i,e,t,n,s){i.save(),i.translate(e,t),i.scale(n,n),i.fillStyle=s,i.fillRect(-.7,-22,1.4,25);for(let r=0;r<4;r++){let a=-35+r*6.2,o=5+r*.99;Ui(i,[0,a,o,a+13,1,a+11,-o*1.14,a+14],s)}i.restore()}function qf(i,{w:e,h:t},n,s,r,a){i.save(),i.beginPath(),i.moveTo(-2,t+30);for(let o=-2;o<e+35;o+=9)i.lineTo(o,n(o)+a()*4);i.lineTo(e+12,t+40),i.closePath(),i.shadowColor="#1a0d31b8",i.shadowBlur=17,i.shadowOffsetY=-8,i.shadowOffsetX=0,i.fillStyle=s,i.fill(),i.shadowColor="transparent",i.lineWidth=2.4,i.strokeStyle="#ffccad79",i.stroke();for(let o=0;o<r;o++){let l=a()*e;sy(i,l,n(l)+2,.68+a()**2*1.4,s)}i.restore()}function iy(i,e,t,n,s,r){if(i.save(),i.translate(e,t),i.scale(n,n),i.rotate(-.04),r)for(let[a,o]of[[-43,-92],[-64,-60],[48,-74]])i.fillStyle="#34203e",i.fillRect(a-1.4,-26,2.8,34),Ui(i,[a-19,-9,a,o,a+18,-9],"#51345a"),Ui(i,[a,-9,a,o,a+18,-9],"#331e41"),is(i,[a-19,-9,a,o],"#f2ae8099",1.2);if(i.shadowOffsetX=6,i.shadowColor="#24153784",i.shadowBlur=4,Ui(i,[-31,8,-31,-42,-4,-76,33,-50,29,8],s),i.shadowBlur=0,i.shadowOffsetX=0,Ui(i,[15,-47,15,-79,24,-77,25,-44],"#261d39"),Ui(i,[-44,-33,-7,-86,45,-49,37,-37,-4,-71,-35,-31],"#301d49"),is(i,[-42,-32,-6,-85,43,-49],"#ffca9279",2),r)i.beginPath(),i.moveTo(-17,-16),i.lineTo(-17,-39),i.quadraticCurveTo(-3,-62,12,-39),i.lineTo(12,-16),i.closePath(),i.fillStyle="#ffeebe",i.fill(),i.strokeStyle="#fcb87e",i.lineWidth=2.5,i.stroke(),i.fillRect(-21,-16,37,3.5);else{i.fillStyle="#1d1b3c";for(let a=0;a<4;a++)i.fillRect(a%2?0:-14,a<2?-42:-27,11,12)}i.restore()}function _A(i,e,t){let{w:n,h:s,height:r,scale:a}=e,o=Bh(7465);i.fillStyle=w0(i.createLinearGradient(0,0,0,s*.72),[[0,"#161334"],[.35,"#493668"],[.73,"#b06782"],[1,"#ffc690"]]),i.fillRect(0,0,n,s);let l=n*.18,c=s*(e.tall?.089:.169);zh(i,l,c,a*189,"#ffcb8266"),ws(i,l,c,28*a,28*a,"#ffdc9b"),ws(i,l+11*a,c-9*a,25*a,25*a,"#443360");for(let h=0;h<500;h++){let u=o()*n,d=o()*s*.54;h%21?ws(i,u,d,o()*1.9,1,"#ffdab2ad"):Xf(i,u,d,o()*5+2,"#f5d6b1")}for(let[h,u]of["#b07186","#8d5878","#704769","#56375c","#47294f","#291f3f"].entries()){let d=p=>r(p,h);if(h===4)for(let p=0;p<5;p++){let f=n*(.084+p*.07);iy(i,f,d(f),a*(.74+o()*.38),"#623457",!1)}qf(i,e,d,u,h>0?20+h*8:0,o),h===2&&iy(i,t.x,t.y,a*1.35,"#793c4c",!0)}ny(i,n,s,.135)}function vA(i,e,t,n,s){i.save(),i.translate(e,t),i.scale(n,n);for(let r of[-1,1])is(i,[r*7,-43,r*9,-4,r*9+6,-3],"#100f26",8);ws(i,0,-89,15,17,"#ffab73"),Ui(i,[-13,-80,-8,-95,14,-96,17,-100,8,-109,-12,-108,-21,-98,-19,-82],"#241739"),ws(i,-16,-100,9.5,9.5,"#281933"),ws(i,8,-89,1.6,1.6,"#2c1a34"),Ui(i,[14,-90,19,-85,13,-85],"#ffad72"),Ui(i,[-15,-79,8,-80,23,-29,-27,-32],"#ac3e4c"),is(i,[-15,-75,12,-77],"#ffb65d",9),is(i,[0,-67,15,-51,35,-61],"#df6c55",10),ws(i,36,-61,6,5,"#ffd190"),i.rotate(.026*Jr(s)),Ui(i,[32,-78,40,-81,46,-57,38,-54],"#100d29"),is(i,[34,-76,38,-64],"#ffe5b6",2.5),zh(i,34,-76,44,"#ffd78a74"),i.restore()}function ry(i,e,t,n,s,r,a){if(r===0)return;i.save(),i.translate(e,t+(pt?0:26*(1-Zt(r)))),i.scale(n,n),i.rotate(-.028),i.globalAlpha=Zt(r),i.shadowBlur=23,i.shadowColor="#13062392",i.shadowOffsetY=12,i.fillStyle="#ffe6b4",i.fillRect(-260,-99,520,200),i.shadowColor="transparent",i.fillStyle="#432440",i.textAlign="center",i.font="500 32px Fraunces",i.fillText(s?"Amaras Relays":"Amara\u2019s relays",0,-50),i.font="500 26px Plex Sans",is(i,[-205,-32,205,-32],"#9e504860");let o=s?["tal","wald"]:["dale","woods"];for(let[l,c]of o.entries())i.fillStyle=l?"#341b37":"#88525a",i.fillText("wss://"+c+".example",0,8+l*54);a>0&&(i.lineWidth=2.8,i.strokeStyle="#b1493b",i.beginPath(),i.ellipse(0,54,169,30,-.02,0,b0*Zt(a)),i.stroke()),i.restore()}function ay(i,e){return T0(i,"addresses",({c:t,w:n,h:s,tall:r})=>{ry(t,n*.51,s*(r?.23:.21),Math.min(n*.85/520,r?1.42:1.06),e.language==="de",1,0)})}function oy(i,e){let t={see:0,list:0,mark:0,find:0,receive:0};return{...T0(i,"hillside",({c:s,w:r,h:a,tall:o,cache:l,t:c})=>{let h=xA(r,a,o),{height:u,edge:d,scale:p}=h,{see:f,list:_,mark:g,find:m,receive:y}=t,S={x:r*.717,y:u(r*.717,2)-12*p},M=S.x-3*p,w=S.y-38*p;l("night",N=>_A(N,h,S)),zh(s,M,w,100*p,"#ffad4d9e"),Xf(s,M,w,p*(10+3*Jr(c*3)),"#fff4b6"),s.save(),pt?s.globalAlpha=1-f:s.translate(0,a*.48*Zt(f)),l("ridge",N=>{let D=Bh(8331);qf(N,h,d,"#2f1e47",120,D),qf(N,h,B=>d(B)+97,"#201934",52,D)}),s.restore(),l("front",N=>{let D=Bh(4899);qf(N,h,B=>a*.695-36*Jr(B/r*4),"#17132d",0,D);for(let B=0;B<70;B++){let L=D()*r;L>r*.11&&L<r*.38||sy(N,L,a*.705-36*Jr(L/r*4),(.74+D()**3*2.65)*p,"#16122b")}});let v=r*.216,x=.695*a-36*Jr(v/r*4);vA(s,v,x,1.35*p,pt?0:c*1.4);let b=v+46*p,R=x-94*p,E=e.language==="de";s.textAlign="center",s.font="500 "+p*(o?38:28)+"px Plex Sans",s.fillStyle="#f4ce98",s.fillText("Ida",v,x+44*p),s.globalAlpha=Zt(f),s.fillText(E?"Wald":"Woods",M,S.y+43*p),s.globalAlpha=1;let I=N=>[Ct(b,M,N),Ct(R,w,N)-108*p*Math.sin(N*Math.PI)];for(let N=0;N<40*m;N++){let[D,B]=I(N/40);ws(s,D,B,2.8*p,2.8*p,"#ffe8a5")}if(m>0){let[N,D]=I(y?1-Zt(y):Zt(m));zh(s,N,D,53*p,"#ffa33dcd"),y?(s.save(),s.translate(N,D),s.scale(p,p),s.rotate(pt?0:.17*gA(c*6)),s.fillStyle="#ffecbb",s.fillRect(-22,-15,44,30),is(s,[-21,-13,0,4,21,-13],"#8f5257",2.5),s.restore()):Xf(s,N,D,13*p,"#ffffde")}ry(s,r*.51,a*.19,p*(o?1.42:1),E,_,g)}),state:t,move:(s,r)=>i.during(r,a=>t[s]=a)}}var ly={en:{title:"Silence Her",banned:"How did the second verse go? Yesterday Ida could read along. Today the words are gone.",why:"Amara had put all the words in her post. The platform took it down.",idea:"On Nostr, Amara can send the words to many places. A computer that takes in posts and passes them on is called a relay.",ideaRead:"On Noster, Amara can send the words to many places. A computer that takes in posts and passes them on is called a relay.",stepOne:"Amara\u2019s app sends the same signed text to several relays. A window lights up for every copy.",stepTwo:"Each operator can say no. This club only accepts posts from members.",stepThree:"Ida\u2019s app tries the relay next door. There they are. All the words to the song.",keep:"Amara also shares the addresses of her relays. Ida saves the list.",try:"By the next party all Ida has left is the list. Now every window in the valley closes.",one:"See that? One window is still open. How can Ida find it?",ridge:"Ida\u2019s looking down in the valley. From here she can\u2019t even see the house in the woods.",list:"She still has Amara\u2019s list. There\u2019s a second address. In the woods.",anybody:"Ida\u2019s app asks there. The words come back. Even the second verse.",share:"Now the others can pass the words on.",take:"One window was still open. Ida had to know where.",next:"What if one morning even the last window is shut?",s1:"Send it to several",s2:"Each may refuse",s3:"Look elsewhere",cues:{gone:"gone",relay:"a relay",refuse:"say no",choose:"asks",stays:"One window",all:"last window"},amara:"Amara",company:"one platform",songs:"lyrics removed",followers:"listeners",app:"Amara\u2019s app",song:"her lyrics",club:"a club",firm:"a company",neighbour:"a neighbour",relay:"a relay",follower:"Ida\u2019s app",refuses:"members only",open:"Woods \xB7 still open",fresh:"another copy",truth:["The houses stand for Nostr relays. Different people and organisations can run them. Each one decides what it stores, for whom and for how long. It can require payment or identification. A change to a signed post invalidates that signature.","NIP-65 describes a signed relay list, kind 10002. Amara can name places where she writes and where she reads mentions. A compatible client that already has the list can look in the right place. Ida still needs a way to discover the list itself.","The paper shows two of her addresses as examples. The addresses are invented. The film assumes a reachable relay accepts the query and still has the post. Three addresses run by one operator can have a single point of failure.","Amara wrote all the lyrics in her post. We hear the choir as people find the words again. Had she shared only a link to a recording, they would also need access to the recording. The next film follows a missing file.","We made the choir a voice at a time. The closing shutters set the rhythm that comes back as the valley sings. No message left this device."]},de:{title:"Bring sie zum Schweigen",banned:"Wie ging noch die zweite Strophe? Gestern konnte Ida mitlesen. Heute ist der Liedtext weg.",why:"Amara hatte den ganzen Text in ihren Beitrag geschrieben. Die Plattform hat ihn entfernt.",idea:"Auf Nostr kann Amara den Text an viele Orte schicken. Ein Rechner, der Beitr\xE4ge annimmt und weitergibt, hei\xDFt Relay.",ideaRead:"Auf Noster kann Amara den Text an viele Orte schicken. Ein Rechner, der Beitr\xE4ge annimmt und weitergibt, hei\xDFt Relay.",stepOne:"Amaras App schickt denselben unterschriebenen Text an mehrere Relays. F\xFCr jede Kopie geht ein Licht an.",stepTwo:"Jeder Betreiber kann Nein sagen. Dieser Verein nimmt nur Beitr\xE4ge von Mitgliedern.",stepThree:"Idas App fragt gleich nebenan. Da ist er. Der ganze Liedtext.",keep:"Amara gibt auch die Adressen ihrer Relays weiter. Ida hebt die Liste auf.",try:"Beim n\xE4chsten Fest hat Ida nur noch die Liste. Und jetzt gehen im Tal alle Fenster zu.",one:"Siehst du das? Ein Fenster steht noch offen. Aber wie findet Ida es?",ridge:"Ida sucht unten im Tal. Von hier aus sieht sie das Haus im Wald gar nicht.",list:"Sie hat doch noch Amaras Liste. Da steht eine zweite Adresse. Im Wald.",anybody:"Idas App fragt im Wald nach. Da ist der Text. Auch die zweite Strophe.",share:"Jetzt k\xF6nnen die anderen den Text weitertragen.",take:"Ein Fenster war noch offen. Ida musste wissen, wo.",next:"Und wenn eines Morgens auch das letzte Fenster zu ist?",nextRead:"Und wenn eines Morgens \u2026 auch das letzte Fenster zu ist?",s1:"An mehrere schicken",s2:"Jedes darf ablehnen",s3:"Woanders lesen",cues:{gone:"weg",relay:"hei\xDFt Relay",refuse:"Nein sagen",choose:"fragt",stays:"Ein Fenster",all:"letzte Fenster"},amara:"Amara",company:"eine Plattform",songs:"Liedtext entfernt",followers:"Zuh\xF6rer",app:"Amaras App",song:"ihr Liedtext",club:"ein Verein",firm:"eine Firma",neighbour:"eine Nachbarin",relay:"ein Relay",follower:"Idas App",refuses:"nur Mitglieder",open:"Wald \xB7 noch offen",fresh:"weitere Kopie",truth:["Die H\xE4user stehen f\xFCr Nostr-Relays. Verschiedene Menschen und Organisationen k\xF6nnen sie betreiben. Jeder Betreiber entscheidet, was er wie lange f\xFCr wen aufbewahrt. Er kann auch Geld oder eine Anmeldung verlangen. \xC4ndert jemand den Beitrag, passt die Unterschrift nicht mehr.","NIP-65 beschreibt eine signierte Liste vom Typ 10002. Amara kann darin angeben, wohin sie schreibt und wo sie Erw\xE4hnungen liest. Idas App muss diese Liste verstehen und selbst erst einmal finden. In unserem Beispiel hat sie schon eine Kopie.","Die Liste zeigt zwei ihrer Adressen als Beispiel. Die Adressen sind erfunden. Der letzte Rechner ist erreichbar, beantwortet die Anfrage und hat den Beitrag noch. Drei Adressen beim gleichen Betreiber k\xF6nnten gemeinsam ausfallen.","Amara hat den ganzen Liedtext in den Beitrag geschrieben. Der Chor macht h\xF6rbar, wie die Menschen die Worte wiederfinden. H\xE4tte Amara nur einen Link zu einer Aufnahme geteilt, m\xFCsste auch die Aufnahme noch erreichbar sein. Im n\xE4chsten Film fehlt genau so eine Datei.","Den Chor haben wir Stimme f\xFCr Stimme aufgebaut. Die zufallenden Fensterl\xE4den geben den Takt vor, der sp\xE4ter im ganzen Tal wiederkehrt. Keine Nachricht hat dieses Ger\xE4t verlassen."]}};var $f=Math.PI*2,mi=32e3;function kh({note:i,long:e,drop:t=.12,slap:n=.3,bright:s=1800,body:r=1,seconds:a=e*3.4}){let o=440*2**((i-69)/12),l=new Float32Array(Math.ceil(a*mi));return[[1,1,1],[1.59,.42,.62],[2.14,.26,.42],[2.3,.18,.36],[2.65,.14,.28],[2.92,.1,.24],[3.6,.07,.18]].forEach(([h,u,d],p)=>{let f=0;for(let _=0;_<l.length;_++){let g=_/mi;f+=$f*o*h*(1+t*Math.exp(-g*38))/mi,l[_]+=Math.sin(f+p)*u*(p?1:r)*Math.exp(-g/(e*d))*Math.min(1,g*900)}}),er(l,{loud:n,at:s,wide:.9,long:.012}),Vh(l)}function er(i,{loud:e,at:t,wide:n,long:s,from:r=0,attack:a=6e-4}){let o=$f*t/mi,l=Math.sin(o)*n*.5,[c,h,u]=[l/(1+l),-2*Math.cos(o)/(1+l),(1-l)/(1+l)],[d,p,f,_]=[0,0,0,0];for(let g=Math.floor(r*mi);g<i.length;g++){let m=g/mi-r,y=(Math.random()*2-1)*Math.exp(-m/s)*Math.min(1,m/a),S=c*(y-p)-h*f-u*_;[p,d,_,f]=[d,y,f,S],i[g]+=S*e*4}}function Vh(i){let e=i.reduce((n,s)=>Math.max(n,Math.abs(s)),0),t=i.length;for(let n=0;n<t;n++)i[n]=i[n]/e*Math.min(1,(t-n)/300);return i}var yA=(i,e)=>{let t=new Float32Array(Math.ceil(.22*mi)),n=440*2**((i-69)/12);for(let s=0;s<t.length;s++){let r=s/mi;t[s]=Math.sin($f*n*r)*Math.exp(-r/e)+.4*Math.sin($f*n*2.71*r)*Math.exp(-r/(e*.4)),t[s]*=Math.min(1,r*2500)}return er(t,{loud:.22,at:2600,wide:1.2,long:.004}),Vh(t)},cy=i=>{let e=new Float32Array(Math.ceil(.3*mi));for(let t=0;t<6;t++)er(e,{loud:.5+t*i%3*.2,at:950+(t*7+i*5)%6*210,wide:.9,long:.011+t%3*.004,from:(t*5+i*3)%7*.0032});return er(e,{loud:.12,at:1300,wide:1.4,long:.05,from:.012}),Vh(e)},MA=i=>{let e=new Float32Array(Math.ceil(.16*mi));return er(e,{loud:1,at:7200,wide:.9,long:i,attack:.012}),Vh(e)},SA=()=>{let i=new Float32Array(Math.ceil(.18*mi));return er(i,{loud:.8,at:520,wide:1.6,long:.03,attack:.002}),er(i,{loud:.35,at:2300,wide:1.4,long:.012,from:.002}),er(i,{loud:.2,at:1500,wide:1.4,long:.016,from:.045}),Vh(i)},hy=()=>({rate:mi,deep:kh({note:38,long:.3,drop:.55,slap:.16,bright:700,body:1.5,seconds:.9}),low:kh({note:45,long:.2,drop:.25,slap:.2,bright:900,body:1.2}),mid:kh({note:50,long:.17,slap:.26,bright:1300}),high:kh({note:57,long:.12,slap:.34,bright:1900}),slap:kh({note:62,long:.045,slap:.95,bright:2100,body:.6,seconds:.22}),wood:yA(81,.03),clap:cy(1),clap2:cy(2),seeds:MA(.028),flap:SA()});var Yf=19.200000000000003;function nr(i,e="o"){let t=[],n=0;for(let s of i.replaceAll("|"," ").trim().split(/\s+/)){let[,r,a,o,l]=/^(-|\d+)\.(\d+)([a-zø]*)([',]?)$/.exec(s)??[];if(!r)throw new Error(`Not a note: ${s}`);r!=="-"&&t.push([n,Number(a),Number(r),o||e,l==="'"?1:l===","?.55:.8]),n+=Number(a)}return{notes:t,long:n}}var bA=nr(`
  62.6o  64.2la 66.4a, | 69.7le' 71.1o 69.1a 66.3o, | 71.6la' 69.3le 66.3e, | 66.8o -.4 |
  67.5ye 69.1e 71.3la 67.3a | 69.7lo' 66.2o 62.3la, | 64.6le 67.2e 64.4a | 62.8o -.4 |
  62.2ya 66.1a 69.6o' 66.3la | 69.3le 73.6e' 71.2o 69.1a | 71.2la 74.6o' 71.2lo 69.2o, | 66.8la -.4 |
  67.2ye 71.2e 74.5a' 71.3la | 69.6lo' 66.3o 62.3la, | 64.3le 67.2e 66.1a 64.6o | 62.8lo -.4 `),E0=nr(`
  62.5lu 64.2u 66.5u | 69.8lu 66.4u, | 71.6lu 69.6u | 66.9lu -.3 | 67.6lu 71.5u -.1 | 69.8lu 66.4u, | 64.6lu 67.2u 64.4u | 62.9lu -.3`),wA={...E0,notes:E0.notes.map(([i,e,t,,n])=>[i,e,t-12,e>4?"mu":"m",n])},uy={bass:[50,54,55,47,52,54,45,50],tenor:[57,57,62,62,59,62,62,57],alto:[66,64,66,66,67,69,67,66],soprano:[74,73,71,69,74,74,76,74],descant:[78,76,74,74,79,78,76,78]};var tr=(i,e)=>nr(uy[i].map((t,n)=>i==="tenor"&&n===6?`62.6${e} 61.5${e.at(-1)}`:`${t}.11${e}`).join(" -.1 ")+" -.1"),Oo=(i,e,t)=>nr(uy[i].map((n,s)=>i==="tenor"&&s===6?`62.5${e} -.1 61.5${t}'`:`${n}.5${e} -.1 ${n}.5${t}'`).join(" -.1 ")+" -.1"),TA={tenor:["57.1la 57.1la 61.4le'","62.1la 62.1la 62.4le'","62.1la 62.1la 62.4le'","57.1la 62.1la 62.4lo'"],alto:["64.1la 64.1la 69.4le'","66.1la 66.1la 69.4le'","69.1la 69.1la 69.4le'","66.1la 69.1la 69.4lo'"],soprano:["73.1la 73.1la 76.4le'","69.1la 71.1la 74.4le'","74.1la 74.1la 78.4le'","74.1la 76.1la 78.4lo'"]},A0=i=>nr(TA[i].map(e=>`-.12 -.6 ${e}`).join(" ")),AA=nr(`
  50.4dom' 50.1du, 57.4dom 52.2du, -.1 | 54.4dom' 54.1du, 54.4dom 54.2du, -.1 | 55.4dom' 55.1du, 50.4dom 50.2du, -.1 | 47.4dom' 47.1du, 54.4dom 50.2du, -.1 |
  52.4dom' 52.1du, 47.4dom 52.2du, -.1 | 54.4dom' 54.1du, 57.4dom 52.2du, -.1 | 45.4dom' 45.1du, 52.4dom 49.2du, -.1 | 50.4dom' 50.1du, 57.4dom 57.2du, -.1`),[EA,RA]=[[74,73,74,74,74,74,76,74],[69,69,71,69,71,69,69,69]].map((i,e)=>nr(i.map(t=>e?`-.2 ${t}.1da ${"-.2 "+t+".1da, "}-.2 ${t}.1da' -.2 ${t}.1da,`:`-.1 ${t}.1du' ${"-.2 "+t+".1du, "}-.2 ${t}.1du -.2 ${t}.1du, -.1`).join(" "))),Pn=i=>({size:1.15,soft:.5,shake:5.6,depth:.26,breath:.05,slide:.5,bright:.45,inhale:.35,...i}),Fi=i=>({size:1,soft:.4,shake:5,depth:.22,breath:.035,slide:.45,bright:.45,top:4600,inhale:.35,...i}),Kr=[{name:"tune",of:bA,rate:32e3,kbits:64,loud:1,who:{size:1.14,soft:.32,shake:5.5,depth:.42,breath:.045,slide:1.3,bright:.75,top:8800,seed:3,inhale:1}},{name:"bass walk",of:AA,loud:.95,who:Fi({size:.95,soft:.2,bright:.6,seed:11,depth:.05,attack:.035,release:.09,inhale:0})},{name:"alto oo",of:tr("alto","u"),loud:.55,who:Pn({seed:21,late:.012,off:.03})},{name:"tenor oo",of:tr("tenor","u"),loud:.6,who:Fi({size:1.04,seed:31,off:-.03})},{name:"soprano oo",of:tr("soprano","u"),loud:.42,who:Pn({size:1.2,seed:41,late:.008})},{name:"bass oh",of:tr("bass","o"),loud:.7,who:Fi({size:.92,seed:12,late:.015,off:.02,bright:.7})},{name:"hop",of:RA,loud:.42,who:Pn({size:1.18,seed:52,depth:0,attack:.03,release:.07,slide:.15,bright:.6,inhale:0})},{name:"tenor la",of:Oo("tenor","la","o"),loud:.55,who:Fi({size:1.02,seed:32,bright:.55,late:.01,off:.035})},{name:"alto la",of:Oo("alto","la","e"),loud:.5,who:Pn({size:1.12,seed:22,bright:.5,off:-.03})},{name:"alto answer",of:A0("alto"),loud:.72,who:Pn({size:1.13,seed:23,bright:.75,soft:.3})},{name:"tenor answer",of:A0("tenor"),loud:.7,who:Fi({size:1.03,seed:33,bright:.75,soft:.25})},{name:"soprano answer",of:A0("soprano"),loud:.62,who:Pn({size:1.18,seed:43,bright:.7,soft:.3,late:.006})},{name:"skip",of:EA,loud:.38,who:Pn({size:1.22,seed:51,depth:0,attack:.03,release:.07,slide:.15,bright:.6,inhale:0})},{name:"soprano ah",of:Oo("soprano","la","a"),loud:.4,who:Pn({size:1.16,seed:42,late:.014,off:.04})},{name:"descant",of:tr("descant","a"),loud:.34,who:Pn({size:1.2,seed:61,depth:.34,bright:.5})},{name:"descant two",of:tr("descant","o"),loud:.3,who:Pn({size:1.17,seed:62,depth:.3,off:-.05,late:.02})},{name:"child",of:E0,loud:.62,who:{size:1.34,soft:.75,shake:5.9,depth:.1,breath:.1,slide:.7,bright:.35,top:6200,seed:77,inhale:.8,off:-.04}},{name:"neighbour",of:wA,loud:.8,who:Fi({size:1.05,soft:.55,seed:88,depth:.12,bright:.4,slide:.8,breath:.07,inhale:1})}],[dy,R0,Gh]=[.05,.4,.2],Zf=.8,fy=i=>`${i.replaceAll(" ","-")}.mp3`,Bo=6,C0={soprano:[74,81,83,78,79,81,76,74],alto:[66,74,74,74,74,74,[74,73],69],tenor:[57,62,66,69,67,62,67,66],bass:[50,54,55,59,52,54,57,50],deep:[38,42,43,47,40,42,45,38],amara:[62,69,71,66,67,69,64,62]},zo=(7*Bo+3*Bo)*.2,Uo=(i,e)=>nr(C0[i].map((t,n)=>{let s=n===7?17:n===3?5:6,r=n===7||n===3?" -.1":"";return Array.isArray(t)?`${t[0]}.3${e[n]}' ${t[1]}.3${e[n].at(-1)}'`:`${t}.${s}${e[n]}'${r}`}).join(" ")),Fo=["a","la","la","lo","ya","la","le","la"],Oi=(i,e,t,{loud:n,wide:s=.9,seed:r})=>Array.from({length:e},(a,o)=>({of:i,loud:n,pan:e>1?(o/(e-1)*2-1)*s*(r%2?1:-1):0,who:t({seed:r*31+o*17,late:.006*(o*3%5),off:(o*7%5-2)*.03,soft:.12,depth:.34,breath:.03,release:.4,inhale:5},o)})),eC=[...Oi(Uo("soprano",Fo),6,(i,e)=>({...Pn(i),size:1.14+e*.02,bright:.62,top:7500}),{loud:.52,seed:3}),...Oi(Uo("alto",Fo),5,(i,e)=>({...Pn(i),size:1.09+e*.02,bright:.7,top:7e3}),{loud:.5,seed:4}),...Oi(Uo("tenor",Fo),5,(i,e)=>({...Fi(i),size:1+e*.02,bright:.75,top:6500}),{loud:.52,seed:5}),...Oi(Uo("bass",Fo),5,(i,e)=>({...Fi(i),size:.92+e*.02,bright:.7,top:5600}),{loud:.62,wide:.6,seed:6}),...Oi(Uo("deep",Fo),3,(i,e)=>({...Fi(i),size:.86+e*.02,bright:.6,top:4200}),{loud:.62,wide:.25,seed:7}),...Oi(Uo("amara",Fo),1,i=>({...Pn(i),size:1.14,bright:.85,top:9e3,depth:.42}),{loud:1,seed:8})],tC=[...Oi(Oo("soprano","la","a"),4,(i,e)=>({...Pn(i),size:1.15+e*.02,bright:.55,inhale:0}),{loud:.5,seed:13}),...Oi(Oo("alto","la","a"),4,(i,e)=>({...Pn(i),size:1.09+e*.02,bright:.6,inhale:0}),{loud:.5,seed:14}),...Oi(Oo("tenor","la","o"),4,(i,e)=>({...Fi(i),size:1+e*.02,bright:.65,inhale:0}),{loud:.52,seed:15}),...Oi(tr("bass","o"),3,(i,e)=>({...Fi(i),size:.9+e*.03,bright:.65,inhale:0}),{loud:.66,wide:.5,seed:16}),...Oi(tr("descant","a"),2,(i,e)=>({...Pn(i),size:1.18+e*.03,bright:.5,inhale:0}),{loud:.4,wide:.7,seed:17})];var Jf=24,P0=[1,.42,.62,.85,.42,.66,.95,.42,.62,.85,.46,.72],py=[["low","mid"],["mid","high"],["high","slap"],["slap","wood"]],I0=["tune",...Kr.map(({name:i})=>i).filter(i=>i!=="tune"),"crowd","valley"],my=2;async function CA(i){let e=await lr(`song/${i}`),t=48e3,n=await new OfflineAudioContext(1,1,t).decodeAudioData(await e.arrayBuffer()),s=n.getChannelData(0).subarray(0,Math.round((R0-.05)*t)),r=0;for(let a=1;a<s.length;a++)s[a]>s[r]&&(r=a);return{buffer:n,from:r/t+R0-dy}}function gy(){let i={},e=0,t=Kr.map(L=>({...L,want:0,pan:0,isSet:!1})),n=Array.from({length:Jf},()=>null),s=[],r,a,o,[l,c,h,u]=[0,0,0,0],d=0,p=.34,f=0,_=0,g=0,[m,y,S]=[1,void 0,!1];(async()=>{for(let L of I0){try{i[L]=await CA(fy(L))}catch(z){console.warn(`Without ${L}: ${z.message}`)}e++,r&&v()}})();let M=({rate:L,sides:z})=>{let F=r.createBuffer(z.length,z[0].length,L);return z.forEach((V,G)=>F.copyToChannel(V,G)),F};function w(){let{audio:L,dry:z,hall:F,gain:V}=St.inside;r=L;let G=hy();a=Object.fromEntries(Object.entries(G).filter(([,oe])=>oe.length).map(([oe,Ge])=>[oe,M({rate:G.rate,sides:[Ge]})]));let q=V(1),j=new BiquadFilterNode(r,{type:"peaking",frequency:320,Q:.7,gain:-2.5}),he=new BiquadFilterNode(r,{type:"highshelf",frequency:2300,gain:.5}),Le=V(p),$=V(p),ce=[[Le,z],[$,F]].map(([oe,Ge])=>{let It=new BiquadFilterNode(r,{type:"highpass",frequency:E(f),Q:.5});return oe.connect(It).connect(V(.61,Ge)),It});q.connect(j).connect(he).connect(Le);let Se=V(.34,$);he.connect(Se);let De=V(1,Le);De.connect(V(.13,$)),o={choir:q,beat:De,wet:Se,gain:V,all:Le,allWet:$,floors:ce};for(let oe of t)oe.level=V(0),oe.side=new StereoPannerNode(r,{pan:I(oe)}),oe.name==="tune"?(oe.near=new BiquadFilterNode(r,{type:"lowpass",frequency:9e3,Q:.3}),oe.level.connect(oe.near).connect(oe.side),oe.far=V(0,$),oe.level.connect(new BiquadFilterNode(r,{type:"bandpass",frequency:900,Q:.6})).connect(oe.far)):oe.level.connect(oe.side),oe.side.connect(q);d=r.currentTime-l,v()}function v(){t.forEach(L=>{let z=i[L.name];if(!L.level||L.source||!z)return;let F=L.of.long*.2,V=r.currentTime+.03,G=((V-d-c)%F+F)%F;L.source=new AudioBufferSourceNode(r,{buffer:z.buffer,loop:!0,loopStart:z.from+Gh,loopEnd:z.from+Gh+F}),L.fade=o.gain(0,L.level),L.fade.gain.setValueAtTime(0,V),L.fade.gain.linearRampToValueAtTime(1,V+.05),L.source.connect(L.fade),L.source.start(V,z.from+Gh+G)})}function x(L,z,F,V){let G=i[L];if(!G)return;let q=new AudioBufferSourceNode(r,{buffer:G.buffer}),j=o.gain(V);return q.connect(j),j.connect(o.choir),j.connect(o.gain(.3,o.wet)),q.start(Math.max(r.currentTime,z),G.from+F),j}function b(){for(let L of t){if(!L.source)continue;let{source:z,fade:F}=L;F.gain.cancelScheduledValues(r.currentTime),F.gain.setTargetAtTime(0,r.currentTime,.02),z.stop(r.currentTime+.15),L.source=void 0}v()}function R(L,z,F,V=0){if(!r||r.state!=="running"||F<.01)return;let G=Math.max(r.currentTime,z+d);if(G>r.currentTime+1)return;let q=new AudioBufferSourceNode(r,{buffer:a[L],playbackRate:1+(Math.random()-.5)*.012}),j=new StereoPannerNode(r,{pan:it(V,-.8,.8)});q.connect(o.gain(F,j)),j.connect(o.beat),q.start(G)}let E=L=>170*.1**L,I=L=>it(L.pan*(.5+.7*f),-.9,.9),N=L=>(L%Jf+Jf)%Jf;function D(L){if(m<.01)return;let z=h+L*.2,F=N(L),V=F%12,G=()=>z+(Math.random()-.35)*.008+(V%3===2?.012:0),q=n[F];q&&q.since!==L&&(R(q.name,G(),q.loud*P0[V]*m*.5,q.pan),q.loud*=S?1:n.filter(Boolean).length>13?.68:.86,q.loud<.16&&(n[F]=null));let j=B.heat*m;(V===0||V===6)&&R("deep",G(),.4*j*(V?.8:1)),F===17&&R("deep",G(),.22*j),j>.25&&R("seeds",G(),(V%3===0?.1:V%3===2?.075:.035)*j,.3),j>.5&&V%6===3&&R(F>12?"clap":"clap2",G(),.6*(j-.35),F>12?-.4:.4)}let B={get now(){return l},get eighth(){return(l-h)/.2},heat:0,floor:0,hold(L){if(S=L,!L)return;let z=n.map((F,V)=>({slot:V,much:F?F.loud*P0[V%12]:0})).sort((F,V)=>V.much-F.much);for(let{slot:F}of z.slice(12))n[F]=null;for(let F of n)F&&(F.loud=Math.max(F.loud,.7))},get isPlaying(){return!!r&&r.state==="running"},get ready(){return e===I0.length},get isComplete(){return I0.every(L=>i[L])},get canBegin(){return e>0},get memory(){return n.map(L=>L&&{...L})},voice(L,z,{pan:F,seconds:V=.08}={}){let G=t.find(q=>q.name===L);if(!G)throw new Error(`Nobody is called ${L}`);F!==void 0&&(G.pan=F),!(G.want===z&&G.isSet)&&(G.want=z,G.isSet=!!G.level,G.level&&(G.level.gain.setTargetAtTime(z*G.loud,r.currentTime,V),G.side.pan.setTargetAtTime(I(G),r.currentTime,.2)))},near(L,z=0,F=.5){let V=t[0];V.level&&(V.near.frequency.setTargetAtTime(500*18**it(L),r.currentTime,F),V.far.gain.setTargetAtTime(z,r.currentTime,F))},loud(L,z=1){if(!(Math.abs(L-p)<.004)&&(p=L,o))for(let F of[o.all,o.allWet])F.gain.setTargetAtTime(L,r.currentTime,z)},wide(L,z=1){if(f=L,!!o){for(let F of o.floors)F.frequency.setTargetAtTime(E(L),r.currentTime,z);for(let F of t)F.side.pan.setTargetAtTime(I(F),r.currentTime,z)}},band(L){m=L},tap(L=1,z=0,F=1){let V=(l-h)/.2,G=Math.floor(V),q=(V-G)*.2<.035,j=q?G:G+1,he=q?l:h+j*.2,Le=N(j),$=Le%12,[ce,Se]=py[Math.min(py.length-1,L)],De=$%3===0?ce:Se;return R("flap",l,.16,z),R(De,he,.62*F*(.7+.3*P0[$]),z),$%6===0&&R("deep",he,.32*F),n[Le]={name:De,pan:z,loud:Math.min(1,(n[Le]?.loud??0)*.5+.8),since:j},s.push(l),he},remember(L,z,F=.9,V=0){n[L]??={name:z,loud:F,pan:V,since:-1}},strike:(L,z=.5,F=0,V=0)=>r&&R(L,l+V,z,F),get themeAt(){return y},tutti(){if(y=l+Zf,h=y,u=0,c=y+zo-Yf,r&&(b(),B.isPlaying)){x("crowd",y+d-Zf,0,1.5);let L=y+d+zo,z=x("valley",L,Gh,my*.62);z?.gain.setValueAtTime(my*.62,L+Yf-.3),z?.gain.linearRampToValueAtTime(0,L+Yf)}return y},sings(L,z=l){if(y!==void 0&&z>=y-Zf&&z<y)return;if(y!==void 0&&z>=y&&z<y+zo){let q=Math.min(7,Math.floor((z-y)/.2/Bo)),j=z-y-q*Bo*.2,he=(q===7?17:Bo)*.2-j;return he<0?void 0:{note:C0.amara[q],open:it(j*9)*it(he*6),since:j,id:`t${q}`,isTheme:!0}}let{notes:F,long:V}=Kr.find(q=>q.name===L).of,G=((z-c)/.2%V+V)%V;for(let q=0;q<F.length;q++){let[j,he,Le,,$]=F[q];if(G<j||G>=j+he)continue;let ce=(G-j)*.2,Se=(j+he-G)*.2,De=(F[q+1]?.[0]??V)>j+he;return{note:Le,open:$*it(.35+ce*8)*it((De?0:.45)+Se*7),since:ce,id:q}}},step(L){if(!r&&St.isAwake&&w(),l+=L,B.isPlaying){let V=r.currentTime-d-l,G=(performance.now()-g)/1e3;V>-.12?(l+=V>.05?V:V*Math.min(1,L*8),_=0):G>L*.5&&(_+=L)>.25&&(_=0,d=r.currentTime-l,b());for(let q of t)q.isSet||B.voice(q.name,q.want)}for(g=performance.now();s.length&&s[0]<l-5;)s.shift();let z=Math.max(it(s.length/9),B.floor);B.heat+=(z-B.heat)*(1-Math.exp(-L*(z>B.heat?1.6:.5)));let F=Math.floor((l+.14-h)/.2);for(F-u>4&&(u=F-1);u<=F;)D(u++)}};return B}var xy={en:{banned:6.34,why:4.87,idea:8.74,stepOne:7.3,stepTwo:5.63,stepThree:5.12,keep:5.32,try:6.12,one:4.76,ridge:4.97,list:4.49,anybody:5.13,share:2.75,take:4.06,next:3.58},de:{banned:5.84,why:4.66,idea:6.72,stepOne:5.7,stepTwo:4.66,stepThree:4.23,keep:4.02,try:4.64,one:4.99,ridge:4.51,list:4.37,anybody:4.55,share:2.12,take:3.28,next:3.44}};var xi=26,qh=66,IA=[[0,-.8,"bass walk"],[0,-.14,"bass oh"],[0,.17,"tenor la"],[0,.52,"tenor oo"],[0,.83,"bass oh"],[1,-.9,"tenor answer"],[1,-.66,"alto la"],[1,-.27,"hop"],[1,0,"tenor oo"],[1,.27,"alto oo"],[1,.6,"alto answer"],[1,.87,"tenor la"],[2,-.76,"alto oo"],[2,-.47,"soprano answer"],[2,-.2,"alto answer"],[2,.08,"skip"],[3,-.88,"soprano oo"],[3,-.6,"descant two"],[3,-.34,"soprano ah"],[3,-.08,"descant"]].map(([i,e,t])=>({row:i,at:e,voice:t})),yy=[[0,.12,"bass oh"],[0,.66,"bass walk"],[1,-.76,"tenor la"],[1,-.24,"hop"],[1,.3,"tenor oo"],[1,.8,"tenor answer"],[2,-.68,"alto oo"],[2,-.16,"alto answer"],[2,.36,"alto la"],[2,.84,"skip"],[3,-.85,"soprano oo"],[3,-.5,"soprano answer"],[3,-.17,"descant"]].map(([i,e,t])=>({row:i,at:e,voice:t})),LA={wide:{all:[18,8,9,10],no:8,other:9},tall:{all:[6,3,4,9],no:3,other:4}},ir=Bv((i,e,t)=>i!==Ro-1&&(i!==0||(!t||Math.abs(e)>5)&&Math.abs(e+4.05)>1.5&&Math.abs(e+1.75)>1.25)),NA=zv(),Bi=Gv(),Hh=Hv(),ei=Xv(),Xo=Qv(760),My=jv(96),{people:$o}=My,zi=ty(110),L0=ey(pt?14:64),Qr=Lv(240),qe=gy(),ie={isTall:!1,y:[],half:8,stage:new Ue.Vector3,scale:1,seats:[],company:{x:0,y:0,z:-2.5,size:1}},le={act:"company",song:1,songTo:1,night:0,nightTo:0,sky:1,skyTo:1,her:1,herTo:1,firm:1,firmTo:1,sunk:0,shut:0,childOpen:0,isLed:!1,sends:"",rows:0},en={x:0,y:0,z:xi,focus:-5,room:40},Vo={x:0,y:0},Go={x:0,y:0},Pt=[],Ho=[],Xe={isNear:!0,row:0,x:0,y:0,z:0,size:1,isOpen:!1,light:0,hit:0,show:0,showTo:0},DA=(i,e)=>ie.y[i]+Zr(i,e);function UA(){(ie.isTall?yy:IA).forEach((n,s)=>Pt.push(Xo.add({...n,slot:s,kind:[0,1,2,0,1][(s*7+n.row)%5],isEarly:!0,show:0,showTo:0,size:ie.isTall?1.12:1})));let e=(n=>()=>(n=n*16807%2147483647)/2147483647)(4711),t=Math.tan(Qt.fov*Math.PI/360);for(let n=0;n<Ro-1;n++){let s=jn(n),r=Math.min(31,t*Qt.aspect*(qh-s)*1.12+3),a=n<gn?ie.half*((xi-s)/xi)+1.1:.3*e();for(let o of[!1,!0])for(let l of[-1,1])for(let c=a+(o?.9:0);c<r;c+=(o?2.6:1.25)+e()**2*(o?4:2.6))n===3&&l>0&&c<17||Ho.push(Xo.add({row:n,isLow:o,x:l*c+(n>=gn?.4:0),size:.86+e()*.3,voice:void 0,show:n<gn?0:1,showTo:n<gn?0:1}))}}function _y(){ie.isTall=_e.isTall,Qt.fov=ie.isTall?39:21.8;let i=Math.tan(Qt.fov*Math.PI/360);ie.half=i*xi*Qt.aspect;let e=i*xi,t=ie.isTall?[-.6,-.375,-.175,.02]:[-.74,-.46,-.21,.02];ie.y=t.map(s=>s*e),ie.eyeY=ie.isTall?.4:.1;for(let s=gn;s<Ro;s++){let r=s-gn+1,a=s===Ro-1?ie.isTall?-.52:-.57:ie.isTall?-.24-.05*r:-.3-.05*r;ie.y[s]=ie.eyeY+a*i*(qh-jn(s))}ie.scale=ie.isTall?.215:.225,ie.stage.set(ie.isTall?ie.half*.36:ie.half*.42,ie.isTall?e*.27:e*.2,-7.4),Xe.x=ie.isTall?-ie.half*.52:-4.05,Xe.base=DA(0,Xe.x)-.12;for(let s of Pt)s.z=jn(s.row)-.2,s.x=s.at*ie.half*((xi-s.z)/xi);ie.seats=[];for(let s of[0,1,2])for(let r=0;r<14;r++)for(let a of[1,-1]){let o=Xe.x+a*((s?.28:1.22)+r*.46+s*.12);Math.abs(o)<ie.half*.93&&ie.seats.push({x:o,deep:s,far:Math.abs(o-Xe.x)+s*1.3})}ie.seats.sort((s,r)=>s.far-r.far);let{company:n}=ie;n.size=ie.isTall?.92:.93,n.x=ie.isTall?-ie.half*.3:-ie.half*.33,n.y=ie.y[1]+Lh(1,n.x,2.05)+1.1*n.size,ir.peaks.forEach((s,r)=>s.position.y=e*(ie.isTall?.13:.1)+r*.5)}var Wh=new Ue.Vector3;function jf(i,e,t){Wh.set(i,e,t).project(Qt);let n=_e.H/(2*Math.tan(Qt.fov*Math.PI/360)*Math.max(.1,Qt.position.z-t));return{x:(Wh.x*.5+.5)*_e.W,y:(.5-Wh.y*.5)*_e.H,unit:n}}var $h=i=>i.isNear?{x:i.x,y:i.y+Lo.y*i.size,z:.25}:{x:i.x,y:i.y+.56*i.size,z:i.z+.3},ep=i=>({x:i.x,y:i.y+(i.isNear?2.5:[1.6,1.9,1.45][i.kind%3])*i.size,z:i.z}),Sy=i=>({x:i.x-i.face*.26*i.size,y:i.y+.56*i.size,z:i.z+.25}),F0=()=>{let{x:i,y:e,z:t}=Bi.phone(new Ue.Vector3);return{x:i,y:e,z:t+.2}},qo=[];function Ts(i,e,{kind:t="",lean:n=-1.2,up:s=0,aside:r=0}={}){let a=Object.assign(document.createElement("p"),{className:`tag ${t}`});a.append(document.createElement("span")),a.style.setProperty("--lean",`${n}deg`),document.body.append(a);let o={box:a,put:i,key:e,up:s,aside:r};return qo.push(o),a.firstChild.textContent=ki.of(e),by(),requestAnimationFrame(()=>requestAnimationFrame(()=>a.classList.add("shown"))),o}function N0(i,e,t=""){i.key=e,i.box.className=`tag shown ${t}`,i.box.firstChild.textContent=ki.of(e)}function jr(...i){for(let e of i)!e||e.isGone||(e.isGone=!0,e.box.classList.remove("shown"),_e.wait(.6).then(()=>(e.box.remove(),qo.splice(qo.indexOf(e),1))))}function by(){for(let{box:i,put:e,up:t,aside:n}of qo){let s=e(),r=jf(s.x,s.y,s.z),a=i.offsetWidth/2+10;i.style.transform=`translate(${it(r.x+n,a,Math.max(a,_e.W-a))}px, ${Math.max(i.offsetHeight+6,r.y-t)}px) translate(-50%, -100%)`}}var tp=()=>Pt.filter(i=>i.isOpen);function O0(i){if(le.isLed)return;let e={};for(let t of tp())(e[t.voice]??=[]).push(t);for(let{name:t}of Kr){if(t==="tune"||t==="child")continue;let n=e[t]??[];qe.voice(t,n.length?n.length>1?1.2:1:0,{pan:n.length?n.reduce((s,r)=>s+r.at,0)/n.length:void 0,seconds:i})}qe.voice("tune",.95,{pan:ie.isTall?.12:.22,seconds:.2}),qe.near(1)}function As(i,e=.6){le.isLed=!0;for(let{name:t}of Kr)qe.voice(t,i[t]??i.rest??0,{seconds:e})}var D0=Array.from({length:Ch},()=>({x:0,y:0,r:0,strong:0,speed:7,far:14,age:99}));function B0(i,e,t,{speed:n=7,far:s=15,isHand:r=!1}={}){let o=(r?D0.slice(5):D0.slice(0,5)).reduce((l,c)=>c.age>l.age?c:l);Object.assign(o,{x:i,y:e,r:.05,strong:t,speed:n,far:s,age:0})}function sr(i,{seconds:e=.5,late:t=0,light:n=1}={}){i.lightTo=n,!i.isOpen&&(i.isOpen=!0,i.isMeant=!1,!i.isNear&&(Object.assign(i,{from:i.open,to:1,t:-t,seconds:e}),i.isEarly&&O0(.12)))}function Xh(i,e=.13){i.isOpen&&(i.isOpen=!1,i.lightTo=0,!i.isNear&&(Object.assign(i,{from:i.open,to:0,t:0,seconds:e}),i.isEarly&&O0(.05)))}var vy=i=>{sr(i),i.hit=.6;let e=$h(i);B0(e.x,e.y,.5,{speed:4,far:2.4,isHand:!0})};function Kf(i,{late:e=0,seconds:t=1.5,light:n=1}={}){let s=ie.isTall?1.25:1.05;return zi.fly({from:F0,to:()=>$h(i),late:e,seconds:t,light:n,size:[.35*s,s],then(r){if(!i.isOpen)return void zi.drop(Object.assign(r,{is:"falls"}),i.x>ie.stage.x?1:-1);i.hit=Math.max(i.hit,.22),i.has=!0,i.lightTo=1}})}var z0=()=>$o.find(i=>i.is==="away"),Yo=i=>$o.filter(e=>e.house===i&&(e.is==="listens"||e.is==="walks"));function wy(i,e){let t=new Set(Yo(e).filter(s=>s!==i).map(s=>s.seat)),n=0;for(;t.has(n);)n++;if(i.seat=n,i.house=e,e.isNear){let s=ie.seats[n%ie.seats.length];return{x:s.x,deep:s.deep}}return{x:e.x+(n%2?-1:1)*(.76+(n>>1)*.4)*e.size,deep:0}}function Wo(i,{full:e=(.6+Math.random()*.14)*(ie.isTall?1.15:1.05)}={}){let t=z0();if(!t)return;let{x:n,deep:s}=wy(t,i);return Object.assign(t,{is:"listens",tone:1,row:i.row,x:n,dx:n,deep:s,face:n>i.x?1:-1,walk:0,carries:0,size:0,full:e,has:!1,comes:!1,waits:.3+Math.random()*.5})}function Qf(i,e,{brings:t=!1,then:n}={}){let s={x:i.x,row:i.row,deep:i.deep??0},{x:r,deep:a}=wy(i,e);t?e.isMeant=!0:i.has=!1,Object.assign(i,{is:"walks",from:s,goal:r,deep:a,k:0,brings:t,then:n,comes:!1}),i.lasts=it((Math.abs(r-s.x)+Math.abs(e.row-s.row)*1.6)/4.2,.6,2)}function Ty(i,{isFree:e=!1}={}){let t=[...tp(),...Xe.isOpen?[Xe]:[]].filter(s=>s!==i.house),n=s=>(e?0:Math.abs(s.x-i.x)+Math.abs(s.row-i.row)*1.6)+Yo(s).length*(s.isNear?.5:1.1)+Math.random()*2;return t.map(s=>({house:s,cost:n(s)})).sort((s,r)=>s.cost-r.cost)[0]?.house}function FA(i,e){e.comes=!0,zi.fly({from:$h(i),to:()=>Sy(e),seconds:.75,bend:.5,size:[.4,.62],then(){e.comes=!1,e.house===i&&i.isOpen&&e.is==="listens"&&(e.has=!0)}})}function OA(i,e,t){if(i.is==="away"){i.size=0;return}let n=(r,a,o=0)=>ir.rows[r].y+Zr(r,a)-.06-o*.34,s=!pt&&(i.is==="listens"||i.is==="watches")&&i.has?Math.max(0,Math.sin(t*Math.PI*2+i.i%2*Math.PI))*Math.max(.35,qe.heat)*.8:0;if(i.hop=s,i.is==="watches"){i.size=Lt(i.size,i.full,e,6),i.walk=Lt(i.walk,0,e,8),i.carries=Lt(i.carries,i.has?1:0,e,i.has?8:26),i.y=i.isBack?ir.rows[1].y+Lh(1,i.x,2.05)-.05:n(0,i.x),i.z=i.isBack?-2.2:.1;return}if(i.is==="listens"){if(i.size=Lt(i.size,i.full,e,7),i.walk=Lt(i.walk,0,e,8),i.carries=Lt(i.carries,i.has?1:0,e,i.has?9:18),i.x=Lt(i.x,i.dx,e,3),i.house.isOpen)!i.has&&!i.comes&&i.house.has&&i.size>i.full*.8&&FA(i.house,i);else if(i.has=!1,i.waits-=e,i.waits<0&&le.canWalk){i.waits=.25+Math.random()*.45;let r=Ty(i);r&&Qf(i,r)}}else if(i.is==="leaves"){if(i.has=!1,i.carries=Lt(i.carries,0,e,9),i.walk=Lt(i.walk,1,e,8),i.phase+=e*9,i.x+=-i.face*e*1.2,i.size=Lt(i.size,0,e,1.5),i.size<.03&&(i.is="away"),i.isBack!==void 0)return}else if(i.is==="walks"){i.k+=e/i.lasts,i.size=Lt(i.size,i.full,e,7);let r=it(i.k);i.x=Ct(i.from.x,i.goal,r*.75+Zt(r)*.25),i.face=i.goal>i.from.x?-1:1,i.walk=Lt(i.walk,1,e,10),i.phase+=e*11,i.carries=Lt(i.carries,i.brings?1:0,e,9),i.k>=1&&(Object.assign(i,{is:"listens",row:i.house.row,dx:i.goal,face:i.goal>i.house.x?1:-1,has:i.brings,waits:.25+Math.random()*.4}),i.then?.(),i.then=void 0)}else i.is==="strolls"&&(i.size=i.full,i.walk=1,i.carries=1,i.phase+=e*9,i.x+=-i.face*e*.9,Math.abs(i.x)>16&&(i.face*=-1));if(i.is==="walks"){let r=ti(it((i.k-.3)/.45)),a=i.from.row!==i.house.row;i.y=Ct(n(i.from.row,i.x,i.from.deep),n(i.house.row,i.x,i.deep),r)+(a?Math.sin(r*Math.PI)*.75:0),i.z=Ct(jn(i.from.row)+i.from.deep*.3,jn(i.house.row)+i.deep*.3,r)+.1}else i.y=n(i.row,i.x,i.deep),i.z=jn(i.row)+.1+(i.deep??0)*.3}function BA(i){let e=$h(i),t=i.at*.6;qe.tap(i.row,t,.88),i.hit=1,B0(e.x,e.y,.7,{speed:5,far:3,isHand:!0}),Xh(i),le.shut++}var _e=K0({resize(i){Uv(i),_y(),Pt.length||UA(),_y()},step:U0,draw:()=>_e.isBlind||zA()}),ki=vg(_e,St,ly,()=>queueMicrotask(kA)),gi=Mg(_e,St,ki,xy),{tell:zn}=gi,Yh=(i,e)=>_e.wait(gi.at(i,ki.of("cues")[e]));function U0(i,e){qe.step(i),Sn.time.value=pt?e*.3:e,Sn.beat.value=qe.eighth/3;let t=qe.sings("tune"),n=t?it((t.note-60)/14):0,s=le.isMute?0:1,r=qe.eighth/3%1,a=Math.sin(qe.eighth/6*Math.PI)*(.35+qe.heat*.65)*s;le.her=Lt(le.her,le.herTo,i,le.herTo>le.her?2:7),Bi.seen.value=le.her,Bi.sing((t?.open??0)*s,n,pt?a*.3:a,e);let o=1+.75*Zt((en.z-xi)/(qh-xi));Bi.whole.scale.set(ie.scale*o,ie.scale*o,.6),Bi.whole.position.copy(ie.stage),Bi.rock.scale.set(.6*o,.6*o,1),Bi.rock.position.set(ie.stage.x,ie.stage.y+.03,ie.stage.z-.45),Bi.whole.updateMatrixWorld(!0);let l=Bi.mouth(Wh),[c,h]=[l.x,l.y];if(t&&t.id!==U0.note&&s&&(B0(c,h,(t.isTheme?1.25:.5+t.open*.5)*(.25+.75*it(le.song+.15)),{speed:t.isTheme?13:7.5,far:(t.isTheme?60:17)*(le.night>.7?.14:1)}),le.sends)){let m=[...le.sends==="few"?Ey().all.filter(y=>y.isOpen):tp(),...Xe.isOpen&&le.sends==="all"?[Xe]:[]];for(let y=0;y<Math.min(pt?1:2,m.length);y++)Kf(m.splice(Math.floor(Math.random()*m.length),1)[0],{late:y*.12})}U0.note=t?.id,D0.forEach((m,y)=>{m.age+=i,m.r+=m.speed*i;let S=it(m.r/m.far);Sn.rings.value[y].set(m.x,m.y,m.r,m.strong*(1-S)**1.4*it(m.r*2.2)*(pt?.6:1))}),le.song=Lt(le.song,le.songTo,i,le.songTo>le.song?3:2.2),le.night=Lt(le.night,le.nightTo,i,le.isSudden?6:1.6),le.sky=Lt(le.sky,le.skyTo,i,le.isSudden?5:le.skyTo>le.sky?2.6:1.5);let u=pt?0:(1-Zt(r*2.2))*qe.heat*.035;NA.set(le.sky*(1+u),c,h,it(.03+le.sky*1.02-le.night*.2,.02,1)),ir.rows.forEach((m,y)=>{y>=gn&&(m.rise=Lt(m.rise,y<gn+le.rows&&(le.act!=="leave"||en.z>jn(y)+24)?1:0,i,5.5)),m.mesh.visible=m.rise>.002;let S=y>=gn?Qo(m.rise,1.2):1;m.y=ie.y[y]-(1-S)*9+(pt?0:Math.max(0,Math.sin(r*Math.PI*2+y))*.022*qe.heat),m.mesh.position.y=m.y});for(let m of Xo.houses){if(m.t!==void 0&&m.t<m.seconds){m.t+=i;let M=it(m.t/m.seconds);m.open=m.to?Ct(m.from,1,Qo(M,1.9)):Ct(m.from,0,M*M),m.light=Lt(m.light,M>0?m.lightTo:m.light,i,m.to?9:40)}else m.light=Lt(m.light,m.lightTo??0,i,9);m.hit=Lt(m.hit,0,i,8),m.isEarly||(m.z=jn(m.row)+(m.isLow?.22:-.2));let y=m.isOpen&&!pt?Math.max(0,Math.sin((qe.eighth/3+m.i%2)*Math.PI))**6*.05*qe.heat:0;m.show=it(m.show+(m.showTo?1:-1)*i*2.2);let S=pt?Zt(m.show):Qo(m.show,1.3);m.y=ir.rows[m.row].y+(m.isLow?Lh(m.row,m.x):Zr(m.row,m.x))-.16-(1-S)*.4+y,m.grow=ir.rows[m.row].rise>.01&&m.show>0?Math.max(.01,S):0}for(let m of $o)OA(m,i,r);zi.step(i),L0.update(e,c,h,ie.stage.z,Math.max(18,en.z-6)),le.firm=Lt(le.firm,le.firmTo,i,le.firmTo>le.firm?3:12),ei.light.value=le.firm;let{company:d}=ie;ei.whole.visible=le.sunk<1,ei.whole.scale.set(d.size,d.size,1),ei.whole.position.set(d.x,d.y-ti(le.sunk)*7,d.z-.3*Zt(le.sunk*4)),ei.whole.updateMatrixWorld(!0),Xe.show=it(Xe.show+(Xe.showTo?1:-1)*i*1.8),Xe.light=Lt(Xe.light,Xe.isOpen?1:0,i,9),Xe.hit=Lt(Xe.hit,0,i,8),le.childOpen=Lt(le.childOpen,Xe.isOpen?1:0,i,Xe.isOpen?7:22),Xe.size=ie.isTall?.98:1.02,Xe.y=Xe.base+ir.rows[0].y-ie.y[0];let p=Xe.show>0?pt?Zt(Xe.show):Qo(Xe.show,1.3):0;Hh.whole.visible=Xe.show>0,Hh.whole.position.set(Xe.x,Xe.y-(1-p)*.8,Xe.z),Hh.whole.scale.set(Xe.size*Math.max(.01,p)*(1+Xe.hit*.03),Xe.size*Math.max(.01,p)*(1-Xe.hit*.05),1);let f=qe.sings("child"),_=jf(Xe.x,Xe.y+Lo.y,0);Go.x=_e.W*(.46+(pt?0:.12*Math.sin(e*.52))),Go.y=_e.H*.44,Vo.x=Lt(Vo.x,it((Go.x-_.x)/(_e.W*.3),-1,1),i,6),Vo.y=Lt(Vo.y,it((_.y-Go.y)/(_e.H*.3),-1,1),i,6),Hh.set({open:le.childOpen,sing:(f?.open??0)*.8*(le.act==="leave"?0:1),look:[Vo.x,Vo.y],blink:e%4.1<.13||(e+1.3)%6.7<.12?1:0,sway:a,time:e}),Hh.whole.updateMatrixWorld(!0);let g=pt?0:1;Qt.position.set(en.x+g*(Math.sin(e*.21)*.16+(Go.x/_e.W-.5)*.5*it((en.z-4)/20)),en.y+g*(Math.sin(e*.17+1)*.09-(Go.y/_e.H-.5)*.28*it((en.z-4)/20)),en.z),Qt.updateMatrixWorld(),Qt.updateProjectionMatrix(),by()}function zA(){let[i,e]=[le.night,it(le.song)],t=Zt((en.z-xi-4)/30),n=Ct(.54+.4*e,.15,i);Sn.skyKey.value.setRGB(n,n*.94,n*Ct(.9,1.5,i));let s=Ct(n,n*.52,t);Dv(Ct(Ct(.09,.2,Zt(en.z/20)),.075,t)),Sn.key.value.setRGB(s,s*Ct(.94,.86,i),s*Ct(.88,1.5,i));let r=Ct(Ct(.27+.06*e,.23,t),.13,i);Sn.fill.value.setRGB(r,r*Ct(.77,.7,i),r*Ct(1.2,1.7,i));let a=0,o=.3+i*.55;for(let h of Pt)Qr.set(a++,h.x,h.y+.56*h.size,h.z+.35,1.25*h.size,1,.45,.2,it(h.light,0,1.4)*o*(h.grow>.5?1:0));Qr.set(a++,Xe.x,Xe.y+Lo.y,.5,1.9,1,.5,.2,le.childOpen*o*Xe.show*Ct(.16,.8,Zt((en.z-8)/14))),ei.whole.visible&&Qr.set(a++,ie.company.x,ie.company.y+2*ie.company.size,ie.company.z+.8,3.6,1,.5,.2,le.firm*o*.16);for(let h of $o)h.size>.05&&h.carries>.05&&a<200&&Qr.set(a++,h.x-h.face*.26*h.size,h.y+.56*h.size,h.z+.25,.62,1,.6,.22,h.carries*(h.is==="watches"?.32:h.house?.isNear?.36:.6+i*.3));for(let h of zi.sheets)h.is==="flies"&&h.size>.05&&a<237&&Qr.set(a++,h.x,h.y,h.z+.1,.7*h.size+.15,1,.6,.25,h.light*(.16+i*.22));let l=Bi.mouth(Wh);for(i>.4&&le.her>.5&&Qr.set(a++,l.x,l.y,l.z+.5,1.9,1,.55,.3,(i-.4)*(.22+.36*(qe.sings("tune")?.open??0)));a<240;)Qr.set(a++,0,0,0,0,0,0,0,0);Xo.isWide=le.act==="choir"||le.act==="leave",Xo.update(),My.update(),zi.update();let c=ir.rows.reduce((h,u,d)=>u.mesh.visible&&jn(d)<en.z-3?Math.max(h,jn(d)):h,0);Fv({front:c,depth:en.focus,near:en.z<8?.4:1.2,room:en.room})}function kA(){for(let i of qo)i.box.firstChild.textContent=ki.of(i.key)}function Es(i,e,t=ti){let n={...en};return _e.during(pt?Math.min(e,1.5):e,s=>{let r=t(s);for(let a of Object.keys(i))en[a]=Ct(n[a],i[a],r);pt&&(Nv.value=1-Math.sin(s*Math.PI)*.9)})}var Ay=()=>{let i=Bi.mouth(new Ue.Vector3),e=jf(i.x,i.y,i.z);return{x:e.x,y:e.y,size:e.unit*.22}},Ey=()=>{let{all:i,no:e,other:t}=LA[Pt.length===yy.length?"tall":"wide"];return{all:i.map(n=>Pt[n]),no:Pt[e],other:Pt[t]}},VA=()=>({x:ie.stage.x-(ie.isTall?.24:.1),y:ie.stage.y+ie.scale*(ie.isTall?6.8:6.7),z:ie.stage.z+(ie.isTall?7.5:6.6),focus:-7,room:1.6}),Zh=()=>({x:0,y:ie.isTall?-3.1:-1.3,z:xi,focus:-5,room:40}),GA=()=>ie.isTall?{x:0,y:-2.6,z:25,focus:-4,room:40}:{x:-.1,y:-1,z:21.5,focus:-4,room:40},HA=()=>({x:ie.company.x+(ie.isTall?.15:.5),y:ie.company.y+(ie.isTall?.2:.9),z:ie.isTall?13.5:11.5,focus:-2.5,room:40}),WA=()=>ie.isTall?{...Zh(),y:-2.55}:{x:.3,y:_e.H<500?-.3:-.65,z:_e.H<500?22.5:21,focus:-5,room:40};function XA(){let i=Math.tan(Qt.fov*Math.PI/360),e=i*.9*Qt.aspect,[t,n]=[ie.stage.y+ie.scale*11.4,Xe.base+Lo.y-1.25];for(let s=12;;s+=.25){let r=[ie.stage.x+1.1-e*(s-ie.stage.z),Xe.x-1.4+e*s],a=[t-i*(ie.isTall?.8:.95)*(s-ie.stage.z),n+i*(ie.isTall?.26:.5)*s];if(r[0]<=r[1]&&a[0]<=a[1]||s>xi)return{x:it(0,...r),y:a[0]<=a[1]?(a[0]+a[1])/2:Zh().y,z:s,focus:-3,room:40}}}async function qA(){Object.assign(en,VA()),await _e.until(()=>qe.canBegin,8),gi.ready("banned","why","idea"),As({tune:.8},.05),qe.near(1,0,.05),qe.loud(.5,.05),St.bed({frequency:460,breath:.09,wet:.4}).set({loud:.12},1.5);let e=(ie.isTall?[[-3.5,1],[-2.75,1],[-.35,1],[.55,1],[1.35,1],[-3.1,0],[-1.9,0],[-.7,0],[.5,0],[1.7,0],[2.9,0]]:[[-6.4,1],[-5.7,1],[-4.35,1],[-1.6,1],[-.7,1],[.35,1],[1.2,1],[-5.5,0],[-4.3,0],[-3,0],[-1.7,0],[-.4,0],[.9,0],[2.4,0],[3.8,0]]).map(([c,h],u)=>Object.assign(z0(),{is:"watches",tone:1,x:c+Math.sin(u*7.3)*.16,isBack:!!h,face:c>ie.company.x?1:-1,full:(h?.98:1.02)+Math.sin(u*4.1)*.08,size:.9,has:!1,deep:0})),t=[],n=(c,h)=>t.push(zi.fly({from:F0,to:()=>ei.shelf(c),late:h,seconds:h<0?.01:1.7,bend:1.5,size:[.35,.82*ie.company.size],stays:!0,then:()=>h>=0&&St.note("glass",[74,78,81,86][c%4],{loud:.05,wet:.8,pan:-.3})}));for(let c=0;c<ei.many-9;c++)n(c,-1);await ug(_e,{to:Ay,hold:.7,seconds:1.4});for(let c=ei.many-9;c<ei.many;c++)n(c,.6+(c-ei.many+9)*.42);e.forEach((c,h)=>{_e.wait(1.2+h*5%e.length*.16).then(()=>zi.fly({from:ei.shelf(h%14),to:()=>Sy(c),seconds:1,bend:.7,size:[.4,.8],then:()=>c.has=!0}))});let s=Es(GA(),3.4);await _e.wait(1.4);let r=[Ts(()=>({x:ie.company.x,y:ie.company.y+ei.top*ie.company.size,z:ie.company.z}),"company",{up:4})],a=zn("banned",{rest:.5}),o=Yh("banned","gone");await s,r.push(Ts(()=>({x:ie.isTall?.5:2.4,y:ie.y[0]+(ie.isTall,1.5),z:.1}),"followers",{lean:1.4,up:6})),await o,le.isSudden=!0,St.thump({note:33,loud:.8,seconds:1.6}),St.air({from:900,to:120,seconds:.6,loud:.14}),As({},.03),le.isMute=!0,Object.assign(le,{firmTo:0,herTo:.07,nightTo:.8,skyTo:0,songTo:0});for(let c of zi.sheets)c.is==="rests"?c.lightTo=0:c.is==="flies"&&zi.drop(c);for(let c of e)c.has=!1;jr(r[1]),await _e.wait(1.3),e.forEach((c,h)=>{_e.wait(.5+h*7%11*.28).then(()=>(c.is="leaves",c.face=h%2?1:-1,c.phase=h))}),await a,le.isSudden=!1,Es(HA(),4.4);let l=Ts(()=>({x:ie.company.x,y:ie.company.y+.9*ie.company.size,z:ie.company.z+.3}),"songs",{up:-34,lean:1});await zn("why",{rest:.5}),jr(r[0],l);for(let c of t)c&&_e.during(1.1,h=>c.y-=.001+h*.16).then(()=>zi.free(c))}async function $A(){le.act="many",gi.ready("stepOne","stepTwo","stepThree"),_e.during(1.5,o=>le.sunk=o).then(()=>le.sunk=1),St.air({from:200,to:700,seconds:1.2,loud:.08}),Es(Zh(),3.6),[...Pt].sort((o,l)=>o.x-l.x).forEach((o,l)=>{_e.wait(.5+l*.07).then(()=>(o.showTo=1,St.note("wood",[50,57,62,66][l%4],{loud:.07,pan:o.at*.6})))}),_e.wait(1).then(()=>Xe.showTo=1),await _e.wait(1),Object.assign(le,{herTo:1,songTo:.75,skyTo:.85,nightTo:.12}),le.isMute=!1,le.isLed=!1,qe.loud(.55,.5),O0(.8),[...Pt].sort((o,l)=>Math.hypot(o.x-ie.stage.x,o.y-ie.stage.y)-Math.hypot(l.x-ie.stage.x,l.y-ie.stage.y)).forEach((o,l)=>sr(o,{late:.9+l*.1})),_e.wait(1.8).then(()=>sr(Xe));let e=zn("idea",{rest:.7}),t=Yh("idea","relay"),[n,s]=ie.isTall?[Pt[4],Pt[9]]:[Pt[2],Pt[10]],r=[],a=(o,l,c,h)=>{r.push(Ts(()=>ep(o),l,{up:5,lean:r.length%2?1.2:-1.2,...h})),o.hit=.5,St.note("glass",c,{loud:.12,wet:.8})};await _e.wait(.9),a(n,"club",74),await _e.wait(.55),a(s,"firm",78),await _e.wait(.55),a(Xe,"neighbour",81),await t,r.forEach(o=>N0(o,"relay","good")),[74,78,81].forEach((o,l)=>St.note("glass",o,{loud:.1,late:l*.06,wet:.8})),await e,jr(...r)}async function YA(){le.act="steps";let{all:i,no:e,other:t}=Ey();Es(WA(),2.6);for(let f of[Xe,...Pt])i.includes(f)||(f.isNear?Xh(f):Xh(f,.4));Pt[ie.isTall?0:2].showTo=0;for(let f of i)f.lightTo=.42,f.has=!1;le.nightTo=.42;let n=i.flatMap(f=>ie.isTall?[Wo(f,{full:.86})]:[Wo(f,{full:.86}),Wo(f,{full:.8})]);await _e.wait(.9),gi.steps(["s1","s2","s3"],1);let s=Ts(F0,"app",{up:-14,aside:ie.isTall?-56:-66,lean:1.2}),r=i.map((f,_)=>Ts(()=>ep(f),"relay",{up:4,lean:_%2?1.2:-1.2})),a=zn("stepOne",{rest:.4});await _e.wait(.5);let o=i.filter(f=>f!==e);for(let f=0;f<5;f++)o.forEach((_,g)=>Kf(_,{late:f*.62+g*.05,seconds:1.9}));St.theme("glass",{beat:.31,loud:.05,answer:!1,up:12}),await a,jr(s);let l=n.filter(f=>f.house===e).sort((f,_)=>f.x-_.x)[0],c=Ts(()=>({x:l.x,y:l.y+.02,z:l.z}),"follower",{up:-36,lean:1.3});await _e.until(()=>n.every(f=>f.house===e||f.has),2),await _e.wait(.9),gi.steps(["s1","s2","s3"],2),a=zn("stepTwo",{rest:.5});let h=gi.at("stepTwo",ki.of("cues").refuse);N0(r[i.indexOf(e)],"club");for(let f=0;f<5;f++)i.forEach((_,g)=>Kf(_,{late:Math.max(0,h-1.5)+f*.7+g*.05,seconds:1.8}));await _e.wait(h),Xh(e,.16),e.hit=1,qe.strike("low",.9,0),St.thump({note:40,loud:.45}),N0(r[i.indexOf(e)],"refuses","no"),await a,gi.steps(["s1","s2","s3"],3),a=zn("stepThree",{rest:.7}),await _e.wait(.7);let u=n.filter(f=>f.house===e).sort(f=>f===l?-1:1);u.forEach((f,_)=>{_e.wait(_*.5).then(()=>{Qf(f,t),f.lasts=pt?1.6:2.1})});for(let f=0;f<6;f++)i.forEach((_,g)=>_!==e&&Kf(_,{late:f*.7+g*.05,seconds:1.8}));await _e.until(()=>u.every(f=>f.has),7),St.note("glass",86,{loud:.12,wet:.9}),await a,jr(c,...r),gi.noSteps(),await _e.wait(.45);let d=ay(_e,ki),p=zn("keep",{rest:.6});St.cue("page",{level:.69}),await d.fade(1),le.hasList=!0,await p,await d.fade(0),d.remove()}async function ZA(){le.act="fight",gi.ready("try","one","ridge","list"),Es(Zh(),2.2),le.canWalk=!1,Object.assign(le,{songTo:1,skyTo:1,nightTo:0}),Pt.forEach((s,r)=>{s.has=!0,s.showTo=1,sr(s,{late:.1+r%7*.094})}),Xe.has=!0,sr(Xe),[Xe,...Pt].forEach((s,r)=>{_e.wait(.3+r*.05).then(()=>Yo(s).length<1&&Wo(s))}),_e.wait(1.2).then(()=>Pt.forEach((s,r)=>r%(ie.isTall?3:2)||Wo(s))),le.sends="all",qe.loud(.62,.8),await _e.wait(.9);let i=zn("try",{rest:.3}),e=[...Pt].sort((s,r)=>s.x-r.x),t=[0,2,3,5,6,8,10,11,12,14,15,17],n=Math.ceil(qe.eighth)+2;for(let s=0;s<e.length;s++){await _e.until(()=>qe.eighth>=n+t[Math.floor(s*t.length/e.length)]-.05,.75),BA(e[s]);let r=1-(s+1)/e.length;Object.assign(le,{songTo:.35+r*.65,skyTo:.36+r*.66+qe.heat*.1,nightTo:.72*(1-r)**1.3})}await i}async function JA(){le.act="one",As({tune:1,child:.9,"alto oo":.35},1.2);let i=zn("one",{rest:.9});Es(XA(),5),await Yh("one","stays");let e=Ts(()=>ep(Xe),"open",{kind:"good",up:5});St.note("bowl",62,{loud:.19,wet:.9}),await _e.wait(.68),qe.loud(0,.22),le.isMute=!0,le.sends="",await i,jr(e),await _e.wait(.4)}async function KA(){le.act="search";let i=oy(_e,ki);le.route=i.state,await i.fade(1),St.cue("stream",{level:.57}),await zn("ridge",{rest:.5});let e=zn("list",{rest:.6}),t=gi.at("list",ki.language==="de"?"Liste":"list");await _e.wait(Math.max(0,t-.72)),await i.move("list",.87),await _e.wait(.55),St.cue("nib",{duration:1.3,fade:.23}),await i.move("mark",1.06),St.cue("page",{level:.76}),await i.move("see",1.75),await e;let n=zn("anybody",{rest:.69});await Yh("anybody","choose"),await i.move("find",1.15),St.note("glass",78,{loud:.14,pan:.34}),await i.move("receive",1.06),le.isMute=!1,qe.loud(.47,.24),le.canWalk=!0,As({tune:1,child:.8,"alto oo":.24},.35),await n,await i.fade(0),i.remove()}async function QA(){le.act="new",le.sends="all",gi.ready("share","take","next"),qe.hold(!0),Object.assign(le,{songTo:.6,skyTo:.55,nightTo:.55});for(let s of Pt)s.has=!1;await _e.wait(.86);let i=Promise.all([zn("share",{rest:.5}),_e.wait(5.1)]);Es(Zh(),4.6);let e=ie.isTall?[0,3,1,4,7,8,6,5]:[1,7,2,8,14,9,6,3,13,10],t,n=Yo(Xe);for(let[s,r]of e.slice(0,ie.isTall?4:5).entries())_e.wait(.25+s*.6).then(()=>{let a=Pt[r],o=n.filter(c=>c.is==="listens"&&!c.brings).sort((c,h)=>Math.abs(c.x-a.x)-Math.abs(h.x-a.x))[0],l=()=>{vy(a),a.has=!0,qe.strike("wood",.7,a.at*.5),St.note("glass",[74,78,81,83,86][s%5],{loud:.12,wet:.9,pan:a.at*.5}),t??=Ts(()=>ep(a),"fresh",{kind:"good",up:5})};o?Qf(o,a,{brings:!0,then:l}):l()});await _e.wait(3.2);for(let s of e.slice(ie.isTall?4:5))_e.wait(Math.random()*1.4).then(()=>(vy(Pt[s]),Pt[s].has=!0));n.filter(s=>s.is==="listens"&&s.house===Xe).slice(2).forEach((s,r)=>{_e.wait(.2+r*.17).then(()=>{let a=s.is==="listens"&&Ty(s,{isFree:!0});a&&Qf(s,a)})}),await i,jr(t),await _e.wait(.4)}async function jA(){le.act="still",le.sends="",As({},.12),qe.near(1,0,.1),await _e.wait(.9);for(let[a,o]of[[0,"low"],[3,"mid"],[5,"high"],[6,"low"],[9,"mid"],[11,"slap"],[12,"low"],[14,"high"],[15,"mid"],[18,"low"],[20,"slap"],[21,"mid"],[23,"high"]])qe.remember(a,o,.7,a%2?.3:-.3);qe.band(.75),qe.floor=.5,qe.loud(1,.01),qe.wide(1,.01);let i=qe.tutti();await _e.until(()=>qe.now>=i-.02),le.act="choir",Object.assign(le,{nightTo:0,songTo:1.1,skyTo:1.3}),le.night=Math.min(le.night,.5),St.thump({note:38,loud:.55}),L0.fly(_e.time);for(let a of Pt)a.has=!0,sr(a,{late:.05+Math.hypot(a.x-ie.stage.x,a.y-ie.stage.y)*.05});for(let a of Ho)a.show=a.showTo=1;let e=Ho.filter(({row:a})=>a<gn);for(let a of e)sr(a,{late:Math.abs(a.x)*.09});for(let a of Pt)Yo(a).length||Wo(a);let t={...en},n={x:ie.stage.x*.72,y:ie.eyeY,z:qh,focus:6},s=6*.2,r=_e.during(8.4*s,(a,o)=>{let l=Math.min(8,Math.floor(o/s)),c=it((o-l*s)/1),h=pt?ti(o/(8*s)):it((l+1-(1-c)**3)/8),u=.16*Math.min(1,h*8)+.84*h;for(let d of["x","y","z","focus"])en[d]=Ct(t[d],n[d],d==="z"?u:Zt(h))});for(let a=0;a<8;a++){await _e.until(()=>qe.now>=i+a*s-.02),le.rows=a+1,le.skyTo=1.35+a*.27,a&&St.thump({note:a===7?38:33,loud:.3});let o=gn+a;for(let l of Ho)l.row===o&&sr(l,{late:.22+Math.abs(l.x)*.045+(l.isLow?.12:0),seconds:.45});for(let l=0;l<4;l++){let c=z0();c&&Object.assign(c,{is:"strolls",tone:1,row:o,deep:0,x:(Math.random()-.5)*22,face:Math.random()>.5?1:-1,full:.62})}}await r,await _e.until(()=>qe.now>=i+zo-.7),qe.floor=.95,L0.fly(_e.time),qe.band(1),qe.loud(1,.5),As({rest:1,child:.8,tune:1.15,neighbour:.6},.25),Es({z:qh+4},12,a=>a),await _e.wait(1),await zn("take",{rest:1.8})}async function eE(){qe.floor=0,qe.hold(!1),qe.band(.2),qe.loud(.6,2),qe.wide(.6,2),As({tune:.85,"alto oo":1,"tenor oo":1,"soprano oo":.8,"bass oh":.9,child:.6},1.2),le.act="leave",Object.assign(le,{skyTo:.9,nightTo:.35});let i=zn("next",{rest:.9});Es({x:ie.stage.x*.5,y:ie.isTall?-1.6:.2,z:21,focus:-6},7),await Yh("next","all"),Object.assign(le,{nightTo:.95,skyTo:.06,songTo:0});let e=[...Pt,...Ho,Xe];for(let n of e)_e.wait(Math.random()**.8*2.8).then(()=>Xh(n,.2));for(let n of $o)n.is!=="away"&&(n.is="leaves",n.isBack=void 0);As({tune:.55},1.6),qe.band(0),qe.near(.35,.4,1),await i,await _e.until(()=>!e.some(n=>n.isOpen),4),await _e.wait(.6);let t=_e.time;_e.until(()=>_e.time>t+2.4).then(()=>As({},.8)),await ki.end({from:Ay})}var tE={begin:qA,many:$A,steps:YA,fight:ZA,one:JA,search:KA,anybody:QA,turn:jA,leave:eE};globalThis.film=Object.assign(_e,{words:ki,state:le,music:qe,early:Pt,near:Xe,later:Ho,town:Xo,people:$o,onScreen:jf,pane:$h,lit:tp,eye:en,place:ie,tags:qo,at:Yo,async to(i,e=240){_e.isBlind=!0;let t=!1;for(let n=0;n<e&&!(t=!!i());n+=.05)await _e.run(.05,.05);return _e.isBlind=!1,t}});Object.defineProperty(_e,"line",{get:()=>document.getElementById("together-line").textContent});_e.start(Mn);for(let[i,e]of Object.entries(tE))_e.act=i,await e();_e.act="over";
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
