await document.querySelector("#together-wait img").decode().catch(() => {}); await new Promise((seen) => setTimeout(seen, 350));
var ex=Object.defineProperty;var tx=(i,e)=>{for(var t in e)ex(i,t,{get:e[t],enumerable:!0})};var Ve=["crystal","page"];var ze={de:{question:"Welcher Schl\xFCssel geh\xF6rt auf die Visitenkarte?",simple:"An deinem \xF6ffentlichen Schl\xFCssel erkennen dich andere auf Nostr. Mit dem geheimen Schl\xFCssel kann jemand in deinem Namen unterschreiben.",detail:"Die ersten Buchstaben geben dir einen Hinweis. Ein npub ist \xF6ffentlich, ein nsec bleibt geheim. Ein nprofile kann zum \xF6ffentlichen Schl\xFCssel noch Adressen mitliefern, unter denen eine App dein Profil suchen kann.",tryIt:"Zwei Profile tragen denselben Namen und dasselbe Foto. Was w\xFCrdest du mit deiner Freundin pers\xF6nlich abgleichen?"},en:{question:"Which key goes on your calling card?",simple:"People on Nostr recognise you by your public key. Anyone with your secret key can sign in your name.",detail:"Look at the first few letters. An npub is public, an nsec is secret. An nprofile can carry your public key along with hints about where an app can find your profile.",tryIt:"Two profiles have the same name and photo. What would you compare with your friend in person?"},sources:[["Nostr \xB7 NIP-19","https://github.com/nostr-protocol/nips/blob/master/19.md"]]};var ke={de:{account:[0,42,60,88,132,240,264,284,306,362,398,410,424,438,456,474,488],locked:[0,16,40,56,68,180,190,254,272,366,374,450,476,496,530,550,582,602,654],idea:[0,44,62,72,96,194,226,244,270,288,306,412,432,446,476,520,532,554,570,610,628],stepOne:[0,34,76,104,124,158,258,296,422,442,456,492,500,514,544,572],stepTwo:[0,16,42,162,218,238,266,374,430,448,464,482,493,542,592],far:[0,18,32,50,162,180,208,232,326,348,382,405,420,506,530,554,604,632,656],stepThree:[0,18,38,84,120,168,194,214,250,338,376,400,422,530,542,586,614,650],name:[0,16,48,70,96,150,178,204,306,344,362,386,432,458,502,528,638,664,680,692,704,728,744],honest:[0,18,32,74,110,134,152,172,288,312,322,354,382,406,438,504,516,530,550,574],twins:[0,16,30,44,70,186,290,338,434,470,482,508,540,552,584,600],compare:[0,18,66,80,114,160,210,240,262,286,400,412,440,456,478,506,536,602,614,628],take:[0,18,46,62,90,194,226,244,300],next:[0,20,42,70,94,142,150,172,214,244,264,276]},en:{account:[0,44,70,120,214,250,264,294,334,354,388,436,474,484,506,538,558],locked:[0,18,50,88,108,178,192,276,288,390,400,498,538,568,594,624,668,710,732,758],idea:[0,42,74,100,116,206,242,264,318,364,402,416,438,470,502,528,540,578,618],stepOne:[0,54,86,122,142,176,212,236,338,396,428,450,484,510,532],stepTwo:[0,28,68,92,112,132,176,306,334,350,366,380,410,448,464,476,500,516,580],far:[0,24,50,70,162,196,212,238,350,374,386,414,436,484,510,556,598,624],stepThree:[0,20,54,104,124,160,180,196,212,244,364,394,410,432,450,470,486,610,628,666,704,736],name:[0,20,110,124,160,192,214,228,364,402,440,462,482,498,532,610,630,646,664,696,712,740],honest:[0,32,58,76,114,134,150,182,312,352,374,404,430,474,498,512,538,566,584,620,634,646],twins:[0,30,116,132,236,262,390,414,430,468,504,522,532,562,586,596],compare:[0,68,182,220,262,286,316,350,376,422,508,542,572,582,604,624,656,682,708,726,740],take:[0,92,118,154,174,262,292,314,350,364,394,424],next:[0,24,48,68,92,122,140,160,192,218,248]}};var rx="WKWebView API client did not respond to this postMessage",Eo,ox=0,wo=new Map;function ax(){let i=new Worker("read-asset.js");return i.onmessage=({data:{id:e,bytes:t,type:n,error:s}})=>{let r=wo.get(e);r&&(wo.delete(e),s?r.reject(new Error(s)):r.resolve(new Response(t,{headers:{"Content-Type":n}})))},i.onerror=i.onmessageerror=()=>{if(i===Eo){i.terminate(),Eo=void 0;for(let e of wo.values())e.reject(new Error("Could not read "+e.file));wo.clear()}},i}async function vi(i){if(!/^(?:[\w-]+\/)*[\w-]+\.(?:bin|json|mp3)$/.test(i))throw new Error("Expected a file of this film");if(!Eo)try{return await fetch(i)}catch(e){if(!globalThis.ascent||e?.message!==rx)throw e;Eo??=ax()}return new Promise((e,t)=>{let n=++ox;Eo.postMessage({id:n,file:i}),wo.set(n,{file:i,resolve:e,reject:t})})}var xp=0,ph=1,vp=2;var Xo=1,_p=2,Vr=3,ps=0,_n=1,Ci=2,Xi=0,Gr=1,Yo=2,mh=3,gh=4,Wr=5;var Ws=100,yp=101,bp=102,Mp=103,Sp=104,wp=200,qs=201,Ep=202,Tp=203,xh=204,Zo=205,Ap=206,Rp=207,Cp=208,Ip=209,Pp=210,Lp=211,Dp=212,Np=213,Up=214,bl=0,Ml=1,Sl=2,Ir=3,wl=4,El=5,Tl=6,Al=7,vh=0,Fp=1,Op=2,Ii=0,_h=1,yh=2,bh=3,Mh=4,Sh=5,wh=6,Eh=7;var Th=300,Yi=301,ms=302,$o=303,Ko=304,qi=1e3,bi=1001,Rl=1002,gt=1003,Jl=1004;var Ah=1005;var Nt=1006,Bp=1007;var ii=1008;var Ln=1009,Rh=1010,Ch=1011,qr=1012,jl=1013,Dn=1014,rn=1015,$t=1016,Ql=1017,ec=1018,Xs=1020,Ih=35902,Ph=35899,Lh=1021,Dh=1022,si=1023,Si=1026,Pi=1027,Ys=1028,tc=1029,Li=1030,nc=1031;var ic=1033,Jo=33776,jo=33777,Qo=33778,ea=33779,sc=35840,rc=35841,oc=35842,ac=35843,lc=36196,cc=37492,uc=37496,hc=37488,dc=37489,ta=37490,fc=37491,pc=37808,mc=37809,gc=37810,xc=37811,vc=37812,_c=37813,yc=37814,bc=37815,Mc=37816,Sc=37817,wc=37818,Ec=37819,Tc=37820,Ac=37821,Rc=36492,Cc=36494,Ic=36495,Pc=36283,Lc=36284,na=36285,Dc=36286;var Io=2300,Cl=2301,vl=2302,oh=2303,ah=2400,lh=2401,ch=2402;var zp=3200;var Nh=0,kp=1,Nn="",In="srgb",Fs="srgb-linear",Po="linear",mt="srgb";var _l=7680;var Hp=519,Vp=512,Gp=513,Wp=514,Uh=515,qp=516,Xp=517,Fh=518,Oh=519,Bh=35044;var zh=35040;var kh="300 es",kn=2e3,Lo=2001;function lx(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var cx={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(cx.Float16Array=Float16Array);function ux(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Pr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Yp(){let i=Pr("canvas");return i.style.display="block",i}var Hf={},Lr=null;function Do(...i){let e="THREE."+i.shift();Lr?Lr("log",e,...i):console.log(e,...i)}function Zp(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ge(...i){i=Zp(i);let e="THREE."+i.shift();if(Lr)Lr("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Ue(...i){i=Zp(i);let e="THREE."+i.shift();if(Lr)Lr("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Mi(...i){let e=i.join(" ");e in Hf||(Hf[e]=!0,Ge(...i))}function $p(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Kp={[bl]:bl,[Sl]:Tl,[wl]:wl,[Ir]:El,[Ml]:Ml,[Tl]:Sl,[Al]:Al,[El]:Ir},wi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},cn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Ou=Math.PI/180,Il=180/Math.PI;function Zs(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(cn[i&255]+cn[i>>8&255]+cn[i>>16&255]+cn[i>>24&255]+"-"+cn[e&255]+cn[e>>8&255]+"-"+cn[e>>16&15|64]+cn[e>>24&255]+"-"+cn[t&63|128]+cn[t>>8&255]+"-"+cn[t>>16&255]+cn[t>>24&255]+cn[n&255]+cn[n>>8&255]+cn[n>>16&255]+cn[n>>24&255]).toLowerCase()}function st(i,e,t){return Math.max(e,Math.min(t,i))}function hx(i,e){return(i%e+e)%e}function Bu(i,e,t){return(1-t)*i+t*e}function Nc(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Uc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Jp(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Uc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function jp(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Uc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var De=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(st(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(st(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},vn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],u=n[s+2],h=n[s+3],d=r[o+0],p=r[o+1],x=r[o+2],y=r[o+3];if(h!==y||l!==d||c!==p||u!==x){let m=l*d+c*p+u*x+h*y;m<0&&(d=-d,p=-p,x=-x,y=-y,m=-m);let g=1-a;if(m<.9995){let b=Math.acos(m),T=Math.sin(b);g=Math.sin(g*b)/T,a=Math.sin(a*b)/T,l=l*g+d*a,c=c*g+p*a,u=u*g+x*a,h=h*g+y*a}else{l=l*g+d*a,c=c*g+p*a,u=u*g+x*a,h=h*g+y*a;let b=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=b,c*=b,u*=b,h*=b}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],u=n[s+3],h=r[o],d=r[o+1],p=r[o+2],x=r[o+3];return e[t]=a*x+u*h+l*p-c*d,e[t+1]=l*x+u*d+c*h-a*p,e[t+2]=c*x+u*p+a*d-l*h,e[t+3]=u*x-a*h-l*d-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(s/2),h=a(r/2),d=l(n/2),p=l(s/2),x=l(r/2);switch(o){case"XYZ":this._x=d*u*h+c*p*x,this._y=c*p*h-d*u*x,this._z=c*u*x+d*p*h,this._w=c*u*h-d*p*x;break;case"YXZ":this._x=d*u*h+c*p*x,this._y=c*p*h-d*u*x,this._z=c*u*x-d*p*h,this._w=c*u*h+d*p*x;break;case"ZXY":this._x=d*u*h-c*p*x,this._y=c*p*h+d*u*x,this._z=c*u*x+d*p*h,this._w=c*u*h-d*p*x;break;case"ZYX":this._x=d*u*h-c*p*x,this._y=c*p*h+d*u*x,this._z=c*u*x-d*p*h,this._w=c*u*h+d*p*x;break;case"YZX":this._x=d*u*h+c*p*x,this._y=c*p*h+d*u*x,this._z=c*u*x-d*p*h,this._w=c*u*h-d*p*x;break;case"XZY":this._x=d*u*h-c*p*x,this._y=c*p*h-d*u*x,this._z=c*u*x+d*p*h,this._w=c*u*h+d*p*x;break;default:Ge("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],h=t[10],d=n+a+h;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(u-l)*p,this._y=(r-c)*p,this._z=(o-s)*p}else if(n>a&&n>h){let p=2*Math.sqrt(1+n-a-h);this._w=(u-l)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+c)/p}else if(a>h){let p=2*Math.sqrt(1+a-n-h);this._w=(r-c)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(l+u)/p}else{let p=2*Math.sqrt(1+h-n-a);this._w=(o-s)/p,this._x=(r+c)/p,this._y=(l+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(st(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+o*a+s*c-r*l,this._y=s*u+o*l+r*a-n*c,this._z=r*u+o*c+n*l-s*a,this._w=o*u-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},F=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Vf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Vf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),u=2*(a*t-r*s),h=2*(r*n-o*t);return this.x=t+l*c+o*h-a*u,this.y=n+l*u+a*c-r*h,this.z=s+l*h+r*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this.z=st(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this.z=st(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(st(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return zu.copy(this).projectOnVector(e),this.sub(zu)}reflect(e){return this.sub(zu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(st(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},zu=new F,Vf=new vn,Fe=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=r,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],h=n[7],d=n[2],p=n[5],x=n[8],y=s[0],m=s[3],g=s[6],b=s[1],T=s[4],M=s[7],S=s[2],v=s[5],f=s[8];return r[0]=o*y+a*b+l*S,r[3]=o*m+a*T+l*v,r[6]=o*g+a*M+l*f,r[1]=c*y+u*b+h*S,r[4]=c*m+u*T+h*v,r[7]=c*g+u*M+h*f,r[2]=d*y+p*b+x*S,r[5]=d*m+p*T+x*v,r[8]=d*g+p*M+x*f,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-n*r*u+n*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=u*o-a*c,d=a*l-u*r,p=c*r-o*l,x=t*h+n*d+s*p;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/x;return e[0]=h*y,e[1]=(s*c-u*n)*y,e[2]=(a*n-s*o)*y,e[3]=d*y,e[4]=(u*t-s*l)*y,e[5]=(s*r-a*t)*y,e[6]=p*y,e[7]=(n*l-c*t)*y,e[8]=(o*t-n*r)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return Mi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(ku.makeScale(e,t)),this}rotate(e){return Mi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(ku.makeRotation(-e)),this}translate(e,t){return Mi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(ku.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},ku=new Fe,Gf=new Fe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Wf=new Fe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function dx(){let i={enabled:!0,workingColorSpace:Fs,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===mt&&(s.r=Wi(s.r),s.g=Wi(s.g),s.b=Wi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===mt&&(s.r=Cr(s.r),s.g=Cr(s.g),s.b=Cr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Nn?Po:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Fs]:{primaries:e,whitePoint:n,transfer:Po,toXYZ:Gf,fromXYZ:Wf,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:In},outputColorSpaceConfig:{drawingBufferColorSpace:In}},[In]:{primaries:e,whitePoint:n,transfer:mt,toXYZ:Gf,fromXYZ:Wf,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:In}}}),i}var it=dx();function Wi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Cr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var mr,Pl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{mr===void 0&&(mr=Pr("canvas")),mr.width=e.width,mr.height=e.height;let s=mr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=mr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Pr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Wi(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Wi(t[n]/255)*255):t[n]=Wi(t[n]);return{data:t,width:e.width,height:e.height}}else return Ge("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},fx=0,Dr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:fx++}),this.uuid=Zs(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Hu(s[o].image)):r.push(Hu(s[o]))}else r=Hu(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Hu(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Pl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ge("Texture: Unable to serialize Texture."),{})}var px=0,Vu=new F,hn=class i extends wi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=bi,s=bi,r=Nt,o=ii,a=si,l=Ln,c=i.DEFAULT_ANISOTROPY,u=Nn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:px++}),this.uuid=Zs(),this.name="",this.source=new Dr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new De(0,0),this.repeat=new De(1,1),this.center=new De(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Fe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Vu).x}get height(){return this.source.getSize(Vu).y}get depth(){return this.source.getSize(Vu).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Ge(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ge(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Th)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case qi:e.x=e.x-Math.floor(e.x);break;case bi:e.x=e.x<0?0:1;break;case Rl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case qi:e.y=e.y-Math.floor(e.y);break;case bi:e.y=e.y<0?0:1;break;case Rl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};hn.DEFAULT_IMAGE=null;hn.DEFAULT_MAPPING=Th;hn.DEFAULT_ANISOTROPY=1;var ut=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=st(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],u=l[4],h=l[8],d=l[1],p=l[5],x=l[9],y=l[2],m=l[6],g=l[10];if(Math.abs(u-d)<.01&&Math.abs(h-y)<.01&&Math.abs(x-m)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+y)<.1&&Math.abs(x+m)<.1&&Math.abs(c+p+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let T=(c+1)/2,M=(p+1)/2,S=(g+1)/2,v=(u+d)/4,f=(h+y)/4,_=(x+m)/4;return T>M&&T>S?T<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(T),s=v/n,r=f/n):M>S?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=v/s,r=_/s):S<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(S),n=f/r,s=_/r),this.set(n,s,r,t),this}let b=Math.sqrt((m-x)*(m-x)+(h-y)*(h-y)+(d-u)*(d-u));return Math.abs(b)<.001&&(b=1),this.x=(m-x)/b,this.y=(h-y)/b,this.z=(d-u)/b,this.w=Math.acos((c+p+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this.z=st(this.z,e.z,t.z),this.w=st(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this.z=st(this.z,e,t),this.w=st(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(st(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ll=class extends wi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Nt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new ut(0,0,e,t),this.scissorTest=!1,this.viewport=new ut(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new hn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Nt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=e,l.height=t,l.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Dr(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},It=class extends Ll{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},No=class extends hn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=gt,this.minFilter=gt,this.wrapR=bi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Dl=class extends hn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=gt,this.minFilter=gt,this.wrapR=bi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var ct=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,o,a,l,c,u,h,d,p,x,y,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,u,h,d,p,x,y,m)}set(e,t,n,s,r,o,a,l,c,u,h,d,p,x,y,m){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=s,g[1]=r,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=u,g[10]=h,g[14]=d,g[3]=p,g[7]=x,g[11]=y,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/gr.setFromMatrixColumn(e,0).length(),r=1/gr.setFromMatrixColumn(e,1).length(),o=1/gr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let d=o*u,p=o*h,x=a*u,y=a*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=p+x*c,t[5]=d-y*c,t[9]=-a*l,t[2]=y-d*c,t[6]=x+p*c,t[10]=o*l}else if(e.order==="YXZ"){let d=l*u,p=l*h,x=c*u,y=c*h;t[0]=d+y*a,t[4]=x*a-p,t[8]=o*c,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=p*a-x,t[6]=y+d*a,t[10]=o*l}else if(e.order==="ZXY"){let d=l*u,p=l*h,x=c*u,y=c*h;t[0]=d-y*a,t[4]=-o*h,t[8]=x+p*a,t[1]=p+x*a,t[5]=o*u,t[9]=y-d*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let d=o*u,p=o*h,x=a*u,y=a*h;t[0]=l*u,t[4]=x*c-p,t[8]=d*c+y,t[1]=l*h,t[5]=y*c+d,t[9]=p*c-x,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let d=o*l,p=o*c,x=a*l,y=a*c;t[0]=l*u,t[4]=y-d*h,t[8]=x*h+p,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=p*h+x,t[10]=d-y*h}else if(e.order==="XZY"){let d=o*l,p=o*c,x=a*l,y=a*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=d*h+y,t[5]=o*u,t[9]=p*h-x,t[2]=x*h-p,t[6]=a*u,t[10]=y*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(mx,e,gx)}lookAt(e,t,n){let s=this.elements;return Rn.subVectors(e,t),Rn.lengthSq()===0&&(Rn.z=1),Rn.normalize(),ss.crossVectors(n,Rn),ss.lengthSq()===0&&(Math.abs(n.z)===1?Rn.x+=1e-4:Rn.z+=1e-4,Rn.normalize(),ss.crossVectors(n,Rn)),ss.normalize(),qa.crossVectors(Rn,ss),s[0]=ss.x,s[4]=qa.x,s[8]=Rn.x,s[1]=ss.y,s[5]=qa.y,s[9]=Rn.y,s[2]=ss.z,s[6]=qa.z,s[10]=Rn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],h=n[5],d=n[9],p=n[13],x=n[2],y=n[6],m=n[10],g=n[14],b=n[3],T=n[7],M=n[11],S=n[15],v=s[0],f=s[4],_=s[8],R=s[12],A=s[1],L=s[5],D=s[9],C=s[13],P=s[2],U=s[6],O=s[10],V=s[14],z=s[3],k=s[7],H=s[11],$=s[15];return r[0]=o*v+a*A+l*P+c*z,r[4]=o*f+a*L+l*U+c*k,r[8]=o*_+a*D+l*O+c*H,r[12]=o*R+a*C+l*V+c*$,r[1]=u*v+h*A+d*P+p*z,r[5]=u*f+h*L+d*U+p*k,r[9]=u*_+h*D+d*O+p*H,r[13]=u*R+h*C+d*V+p*$,r[2]=x*v+y*A+m*P+g*z,r[6]=x*f+y*L+m*U+g*k,r[10]=x*_+y*D+m*O+g*H,r[14]=x*R+y*C+m*V+g*$,r[3]=b*v+T*A+M*P+S*z,r[7]=b*f+T*L+M*U+S*k,r[11]=b*_+T*D+M*O+S*H,r[15]=b*R+T*C+M*V+S*$,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],h=e[6],d=e[10],p=e[14],x=e[3],y=e[7],m=e[11],g=e[15],b=l*p-c*d,T=a*p-c*h,M=a*d-l*h,S=o*p-c*u,v=o*d-l*u,f=o*h-a*u;return t*(y*b-m*T+g*M)-n*(x*b-m*S+g*v)+s*(x*T-y*S+g*f)-r*(x*M-y*v+m*f)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],o=e[5],a=e[9],l=e[2],c=e[6],u=e[10];return t*(o*u-a*c)-n*(r*u-a*l)+s*(r*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=e[9],d=e[10],p=e[11],x=e[12],y=e[13],m=e[14],g=e[15],b=t*a-n*o,T=t*l-s*o,M=t*c-r*o,S=n*l-s*a,v=n*c-r*a,f=s*c-r*l,_=u*y-h*x,R=u*m-d*x,A=u*g-p*x,L=h*m-d*y,D=h*g-p*y,C=d*g-p*m,P=b*C-T*D+M*L+S*A-v*R+f*_;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let U=1/P;return e[0]=(a*C-l*D+c*L)*U,e[1]=(s*D-n*C-r*L)*U,e[2]=(y*f-m*v+g*S)*U,e[3]=(d*v-h*f-p*S)*U,e[4]=(l*A-o*C-c*R)*U,e[5]=(t*C-s*A+r*R)*U,e[6]=(m*M-x*f-g*T)*U,e[7]=(u*f-d*M+p*T)*U,e[8]=(o*D-a*A+c*_)*U,e[9]=(n*A-t*D-r*_)*U,e[10]=(x*v-y*M+g*b)*U,e[11]=(h*M-u*v-p*b)*U,e[12]=(a*R-o*L-l*_)*U,e[13]=(t*L-n*R+s*_)*U,e[14]=(y*T-x*S-m*b)*U,e[15]=(u*S-h*T+d*b)*U,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,u=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,u*a+n,u*l-s*o,0,c*l-s*a,u*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,u=o+o,h=a+a,d=r*c,p=r*u,x=r*h,y=o*u,m=o*h,g=a*h,b=l*c,T=l*u,M=l*h,S=n.x,v=n.y,f=n.z;return s[0]=(1-(y+g))*S,s[1]=(p+M)*S,s[2]=(x-T)*S,s[3]=0,s[4]=(p-M)*v,s[5]=(1-(d+g))*v,s[6]=(m+b)*v,s[7]=0,s[8]=(x+T)*f,s[9]=(m-b)*f,s[10]=(1-(d+y))*f,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=gr.set(s[0],s[1],s[2]).length(),a=gr.set(s[4],s[5],s[6]).length(),l=gr.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Zn.copy(this);let c=1/o,u=1/a,h=1/l;return Zn.elements[0]*=c,Zn.elements[1]*=c,Zn.elements[2]*=c,Zn.elements[4]*=u,Zn.elements[5]*=u,Zn.elements[6]*=u,Zn.elements[8]*=h,Zn.elements[9]*=h,Zn.elements[10]*=h,t.setFromRotationMatrix(Zn),n.x=o,n.y=a,n.z=l,this}makePerspective(e,t,n,s,r,o,a=kn,l=!1){let c=this.elements,u=2*r/(t-e),h=2*r/(n-s),d=(t+e)/(t-e),p=(n+s)/(n-s),x,y;if(l)x=r/(o-r),y=o*r/(o-r);else if(a===kn)x=-(o+r)/(o-r),y=-2*o*r/(o-r);else if(a===Lo)x=-o/(o-r),y=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=h,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=x,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=kn,l=!1){let c=this.elements,u=2/(t-e),h=2/(n-s),d=-(t+e)/(t-e),p=-(n+s)/(n-s),x,y;if(l)x=1/(o-r),y=o/(o-r);else if(a===kn)x=-2/(o-r),y=-(o+r)/(o-r);else if(a===Lo)x=-1/(o-r),y=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=h,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=x,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},gr=new F,Zn=new ct,mx=new F(0,0,0),gx=new F(1,1,1),ss=new F,qa=new F,Rn=new F,qf=new ct,Xf=new vn,Ei=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],u=s[9],h=s[2],d=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(st(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-st(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(st(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-st(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(st(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-st(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,p),this._y=0);break;default:Ge("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return qf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(qf,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Xf.setFromEuler(this),this.setFromQuaternion(Xf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ei.DEFAULT_ORDER="XYZ";var Nr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},xx=0,Yf=new F,xr=new vn,zi=new ct,Xa=new F,To=new F,vx=new F,_x=new vn,Zf=new F(1,0,0),$f=new F(0,1,0),Kf=new F(0,0,1),Jf={type:"added"},yx={type:"removed"},vr={type:"childadded",child:null},Gu={type:"childremoved",child:null},Wu=!0,qu=!0,ei=class i extends wi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:xx++}),this.uuid=Zs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new F,t=new Ei,n=new vn,s=new F(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ct},normalMatrix:{value:new Fe}}),this.matrix=new ct,this.matrixWorld=new ct,this.matrixAutoUpdate=Wu,this.matrixWorldAutoUpdate=qu,this.matrixWorldNeedsUpdate=!1,this.layers=new Nr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return xr.setFromAxisAngle(e,t),this.quaternion.multiply(xr),this}rotateOnWorldAxis(e,t){return xr.setFromAxisAngle(e,t),this.quaternion.premultiply(xr),this}rotateX(e){return this.rotateOnAxis(Zf,e)}rotateY(e){return this.rotateOnAxis($f,e)}rotateZ(e){return this.rotateOnAxis(Kf,e)}translateOnAxis(e,t){return Yf.copy(e).applyQuaternion(this.quaternion),this.position.add(Yf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Zf,e)}translateY(e){return this.translateOnAxis($f,e)}translateZ(e){return this.translateOnAxis(Kf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(zi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Xa.copy(e):Xa.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),To.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?zi.lookAt(To,Xa,this.up):zi.lookAt(Xa,To,this.up),this.quaternion.setFromRotationMatrix(zi),s&&(zi.extractRotation(s.matrixWorld),xr.setFromRotationMatrix(zi),this.quaternion.premultiply(xr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ue("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Jf),vr.child=e,this.dispatchEvent(vr),vr.child=null):Ue("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(yx),Gu.child=e,this.dispatchEvent(Gu),Gu.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),zi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),zi.multiply(e.parent.matrixWorld)),e.applyMatrix4(zi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Jf),vr.child=e,this.dispatchEvent(vr),vr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(To,e,vx),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(To,_x,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];r(e.shapes,h)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),h=o(e.shapes),d=o(e.skeletons),p=o(e.animations),x=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),p.length>0&&(n.animations=p),x.length>0&&(n.nodes=x)}return n.object=s,n;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Mi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Wu}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Mi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Wu=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Mi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),qu}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Mi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),qu=e}};ei.DEFAULT_UP=new F(0,1,0);var Qn=class extends ei{constructor(){super(),this.isGroup=!0,this.type="Group"}},bx={type:"move"},Ur=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Qn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Qn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Qn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let y of e.hand.values()){let m=t.getJointPose(y,n),g=this._getHandJoint(c,y);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],d=u.position.distanceTo(h.position),p=.02,x=.005;c.inputState.pinching&&d>p+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=p-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(bx)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Qn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Qp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},$n={h:0,s:0,l:0},Ps={h:0,s:0,l:0};function Xu(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Je=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=In){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,it.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=it.workingColorSpace){return this.r=e,this.g=t,this.b=n,it.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=it.workingColorSpace){if(e=hx(e,1),t=st(t,0,1),n=st(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Xu(o,r,e+1/3),this.g=Xu(o,r,e),this.b=Xu(o,r,e-1/3)}return it.colorSpaceToWorking(this,s),this}setStyle(e,t=In){function n(r){r!==void 0&&parseFloat(r)<1&&Ge("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ge("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);Ge("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=In){let n=Qp[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ge("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Wi(e.r),this.g=Wi(e.g),this.b=Wi(e.b),this}copyLinearToSRGB(e){return this.r=Cr(e.r),this.g=Cr(e.g),this.b=Cr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=In){return it.workingToColorSpace(un.copy(this),e),Math.round(st(un.r*255,0,255))*65536+Math.round(st(un.g*255,0,255))*256+Math.round(st(un.b*255,0,255))}getHexString(e=In){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=it.workingColorSpace){it.workingToColorSpace(un.copy(this),t);let n=un.r,s=un.g,r=un.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let h=o-a;switch(c=u<=.5?h/(o+a):h/(2-o-a),o){case n:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-n)/h+2;break;case r:l=(n-s)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=it.workingColorSpace){return it.workingToColorSpace(un.copy(this),t),e.r=un.r,e.g=un.g,e.b=un.b,e}getStyle(e=In){it.workingToColorSpace(un.copy(this),e);let t=un.r,n=un.g,s=un.b;return e!==In?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL($n),this.setHSL($n.h+e,$n.s+t,$n.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL($n),e.getHSL(Ps),$n.s===0&&($n.h=Ps.h),Ps.s===0&&(Ps.h=$n.h);let n=Bu($n.h,Ps.h,t),s=Bu($n.s,Ps.s,t),r=Bu($n.l,Ps.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},un=new Je;Je.NAMES=Qp;var dn=class extends ei{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ei,this.environmentIntensity=1,this.environmentRotation=new Ei,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Kn=new F,ki=new F,Yu=new F,Hi=new F,_r=new F,yr=new F,jf=new F,Zu=new F,$u=new F,Ku=new F,Ju=new ut,ju=new ut,Qu=new ut,Uo=class i{constructor(e=new F,t=new F,n=new F){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Kn.subVectors(e,t),s.cross(Kn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Kn.subVectors(s,t),ki.subVectors(n,t),Yu.subVectors(e,t);let o=Kn.dot(Kn),a=Kn.dot(ki),l=Kn.dot(Yu),c=ki.dot(ki),u=ki.dot(Yu),h=o*c-a*a;if(h===0)return r.set(0,0,0),null;let d=1/h,p=(c*l-a*u)*d,x=(o*u-a*l)*d;return r.set(1-p-x,x,p)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Hi)===null?!1:Hi.x>=0&&Hi.y>=0&&Hi.x+Hi.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,Hi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Hi.x),l.addScaledVector(o,Hi.y),l.addScaledVector(a,Hi.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return Ju.setScalar(0),ju.setScalar(0),Qu.setScalar(0),Ju.fromBufferAttribute(e,t),ju.fromBufferAttribute(e,n),Qu.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Ju,r.x),o.addScaledVector(ju,r.y),o.addScaledVector(Qu,r.z),o}static isFrontFacing(e,t,n,s){return Kn.subVectors(n,t),ki.subVectors(e,t),Kn.cross(ki).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Kn.subVectors(this.c,this.b),ki.subVectors(this.a,this.b),Kn.cross(ki).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;_r.subVectors(s,n),yr.subVectors(r,n),Zu.subVectors(e,n);let l=_r.dot(Zu),c=yr.dot(Zu);if(l<=0&&c<=0)return t.copy(n);$u.subVectors(e,s);let u=_r.dot($u),h=yr.dot($u);if(u>=0&&h<=u)return t.copy(s);let d=l*h-u*c;if(d<=0&&l>=0&&u<=0&&l-u>0)return o=l/(l-u),t.copy(n).addScaledVector(_r,o);Ku.subVectors(e,r);let p=_r.dot(Ku),x=yr.dot(Ku);if(x>=0&&p<=x)return t.copy(r);let y=p*c-l*x;if(y<=0&&c>=0&&x<=0)return a=c/(c-x),t.copy(n).addScaledVector(yr,a);let m=u*x-p*h;if(m<=0&&h-u>=0&&p-x>=0)return jf.subVectors(r,s),a=(h-u)/(h-u+(p-x)),t.copy(s).addScaledVector(jf,a);let g=1/(m+y+d);return o=y*g,a=d*g,t.copy(n).addScaledVector(_r,o).addScaledVector(yr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ls=class{constructor(e=new F(1/0,1/0,1/0),t=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Jn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Jn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Jn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Jn):Jn.fromBufferAttribute(r,o),Jn.applyMatrix4(e.matrixWorld),this.expandByPoint(Jn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ya.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ya.copy(n.boundingBox)),Ya.applyMatrix4(e.matrixWorld),this.union(Ya)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Jn),Jn.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Ao),Za.subVectors(this.max,Ao),br.subVectors(e.a,Ao),Mr.subVectors(e.b,Ao),Sr.subVectors(e.c,Ao),!eh(Mx,br,Mr,Sr,Za)))return!1;rs.subVectors(Mr,br),os.subVectors(Sr,Mr),Ls.subVectors(br,Sr);let t=[0,-rs.z,rs.y,0,-os.z,os.y,0,-Ls.z,Ls.y,rs.z,0,-rs.x,os.z,0,-os.x,Ls.z,0,-Ls.x,-rs.y,rs.x,0,-os.y,os.x,0,-Ls.y,Ls.x,0];return eh(t,br,Mr,Sr,Za)?($a.crossVectors(rs,os),t=[$a.x,$a.y,$a.z],eh(t,br,Mr,Sr,Za)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Jn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Jn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Vi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Vi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Vi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Vi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Vi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Vi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Vi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Vi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Vi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Vi=[new F,new F,new F,new F,new F,new F,new F,new F],Jn=new F,Ya=new ls,br=new F,Mr=new F,Sr=new F,rs=new F,os=new F,Ls=new F,Ao=new F,Za=new F,$a=new F,Ds=new F,Mx=[1,0,0,0,1,0,0,0,1];function eh(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Ds.fromArray(i,r);let a=s.x*Math.abs(Ds.x)+s.y*Math.abs(Ds.y)+s.z*Math.abs(Ds.z),l=e.dot(Ds),c=t.dot(Ds),u=n.dot(Ds);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var Vt=new F,Ka=new De,Sx=0,Dt=class extends wi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Sx++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Bh,this.updateRanges=[],this.gpuType=rn,this.version=0,this._normalizationScale=e!==void 0?Uc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ka.fromBufferAttribute(this,t),Ka.applyMatrix3(e),this.setXY(t,Ka.x,Ka.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Vt.fromBufferAttribute(this,t),Vt.applyMatrix3(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Vt.fromBufferAttribute(this,t),Vt.applyMatrix4(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Vt.fromBufferAttribute(this,t),Vt.applyNormalMatrix(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Vt.fromBufferAttribute(this,t),Vt.transformDirection(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Jp(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):jp(e,this.array)}};var Os=class extends Dt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Bs=class extends Dt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Bt=class extends Dt{constructor(e,t,n){super(new Float32Array(e),t,n)}},wx=new ls,Ro=new F,th=new F,zs=class{constructor(e=new F,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):wx.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ro.subVectors(e,this.center);let t=Ro.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Ro,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(th.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ro.copy(e.center).add(th)),this.expandByPoint(Ro.copy(e.center).sub(th))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Ex=0,zn=new ct,nh=new ei,wr=new F,Cn=new ls,Co=new ls,_i=new F,Ja=new F,ja=new F,Zt=class i extends wi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ex++}),this.uuid=Zs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(lx(e)?Bs:Os)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Fe().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return zn.makeRotationFromQuaternion(e),this.applyMatrix4(zn),this}rotateX(e){return zn.makeRotationX(e),this.applyMatrix4(zn),this}rotateY(e){return zn.makeRotationY(e),this.applyMatrix4(zn),this}rotateZ(e){return zn.makeRotationZ(e),this.applyMatrix4(zn),this}translate(e,t,n){return zn.makeTranslation(e,t,n),this.applyMatrix4(zn),this}scale(e,t,n){return zn.makeScale(e,t,n),this.applyMatrix4(zn),this}lookAt(e){return nh.lookAt(e),nh.updateMatrix(),this.applyMatrix4(nh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(wr).negate(),this.translate(wr.x,wr.y,wr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Bt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ge("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ls);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ue("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Cn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ja.addVectors(this.boundingBox.min,Cn.min),ja.addVectors(this.boundingBox.max,Cn.max),this.boundingBox.expandByPoint(Ja),this.boundingBox.expandByPoint(ja)):(this.boundingBox.expandByPoint(Cn.min),this.boundingBox.expandByPoint(Cn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ue('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new zs);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ue("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(e){let n=this.boundingSphere.center;if(Cn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Co.setFromBufferAttribute(a),this.morphTargetsRelative?(Ja.addVectors(Cn.min,Co.min),ja.addVectors(Cn.max,Co.max),Cn.expandByPoint(Ja),Cn.expandByPoint(ja)):(Cn.expandByPoint(Co.min),Cn.expandByPoint(Co.max))}Cn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)_i.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(_i));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)_i.fromBufferAttribute(a,c),l&&(wr.fromBufferAttribute(e,c),_i.add(wr)),s=Math.max(s,n.distanceToSquared(_i))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ue('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ue("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Dt(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let R=0;R<n.count;R++)a[R]=new F,l[R]=new F;let u=new F,h=new F,d=new F,p=new De,x=new De,y=new De,m=new F,g=new F;function b(R,A,L){c[R]=c[A]=c[L]=1,u.fromBufferAttribute(n,R),h.fromBufferAttribute(n,A),d.fromBufferAttribute(n,L),p.fromBufferAttribute(r,R),x.fromBufferAttribute(r,A),y.fromBufferAttribute(r,L),h.sub(u),d.sub(u),x.sub(p),y.sub(p);let D=1/(x.x*y.y-y.x*x.y);isFinite(D)&&(m.copy(h).multiplyScalar(y.y).addScaledVector(d,-x.y).multiplyScalar(D),g.copy(d).multiplyScalar(x.x).addScaledVector(h,-y.x).multiplyScalar(D),a[R].add(m),a[A].add(m),a[L].add(m),l[R].add(g),l[A].add(g),l[L].add(g))}let T=this.groups;T.length===0&&(T=[{start:0,count:e.count}]);for(let R=0,A=T.length;R<A;++R){let L=T[R],D=L.start,C=L.count;for(let P=D,U=Math.min(e.count,D+C);P<U;P+=3)b(e.getX(P+0),e.getX(P+1),e.getX(P+2))}let M=new F,S=new F,v=new F,f=new F;function _(R){v.fromBufferAttribute(s,R),f.copy(v);let A=a[R];M.copy(A),M.sub(v.multiplyScalar(v.dot(A))).normalize(),M.lengthSq()===0&&(Math.abs(f.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(f,M).normalize()),S.crossVectors(f,A);let D=S.dot(l[R])<0?-1:1;o.setXYZW(R,M.x,M.y,M.z,D)}for(let R=0,A=n.count;R<A;++R)c[R]&&_(R);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Dt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,p=n.count;d<p;d++)n.setXYZ(d,0,0,0);let s=new F,r=new F,o=new F,a=new F,l=new F,c=new F,u=new F,h=new F;if(e)for(let d=0,p=e.count;d<p;d+=3){let x=e.getX(d+0),y=e.getX(d+1),m=e.getX(d+2);s.fromBufferAttribute(t,x),r.fromBufferAttribute(t,y),o.fromBufferAttribute(t,m),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),a.fromBufferAttribute(n,x),l.fromBufferAttribute(n,y),c.fromBufferAttribute(n,m),a.add(u),l.add(u),c.add(u),n.setXYZ(x,a.x,a.y,a.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,p=t.count;d<p;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)_i.fromBufferAttribute(e,t),_i.normalize(),e.setXYZ(t,_i.x,_i.y,_i.z)}toNonIndexed(){function e(a,l){let c=a.array,u=a.itemSize,h=a.normalized,d=new c.constructor(l.length*u),p=0,x=0;for(let y=0,m=l.length;y<m;y++){a.isInterleavedBufferAttribute?p=l[y]*a.data.stride+a.offset:p=l[y]*u;for(let g=0;g<u;g++)d[x++]=c[p++]}return new Dt(d,u,h)}if(this.index===null)return Ge("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let u=0,h=c.length;u<h;u++){let d=c[u],p=e(d,n);l.push(p)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,d=c.length;h<d;h++){let p=c[h];u.push(p.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],h=r[c];for(let d=0,p=h.length;d<p;d++)u.push(h[d].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,u=o.length;c<u;c++){let h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},ks=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Bh,this.updateRanges=[],this.version=0,this.uuid=Zs()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Qf(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Qf(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Qf(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Zs()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var xn=new F,Fr=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?Uc(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)xn.fromBufferAttribute(this,t),xn.applyMatrix4(e),this.setXYZ(t,xn.x,xn.y,xn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)xn.fromBufferAttribute(this,t),xn.applyNormalMatrix(e),this.setXYZ(t,xn.x,xn.y,xn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)xn.fromBufferAttribute(this,t),xn.transformDirection(e),this.setXYZ(t,xn.x,xn.y,xn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Do("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Dt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Do("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Jp(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):jp(e,this.data.array)}},ih=new F,Tx=new F,Ax=new Fe,jn=class{constructor(e=new F(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=ih.subVectors(n,t).cross(Tx.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(ih),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Ax.getNormalMatrix(e),s=this.coplanarPoint(ih).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Rx=0,cs=class extends wi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Rx++}),this.uuid=Zs(),this.name="",this.type="Material",this.blending=Gr,this.side=ps,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=xh,this.blendDst=Zo,this.blendEquation=Ws,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Je(0,0,0),this.blendAlpha=0,this.depthFunc=Ir,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Hp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=_l,this.stencilZFail=_l,this.stencilZPass=_l,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Ge(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ge(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Je().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new jn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new De().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new De().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Gi=new F,sh=new F,Qa=new F,el=new F,Or=class{constructor(e=new F,t=new F(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Gi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Gi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Gi.copy(this.origin).addScaledVector(this.direction,t),Gi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){sh.copy(e).add(t).multiplyScalar(.5),Qa.copy(t).sub(e).normalize(),el.copy(this.origin).sub(sh);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Qa),a=el.dot(this.direction),l=-el.dot(Qa),c=el.lengthSq(),u=Math.abs(1-o*o),h,d,p,x;if(u>0)if(h=o*l-a,d=o*a-l,x=r*u,h>=0)if(d>=-x)if(d<=x){let y=1/u;h*=y,d*=y,p=h*(h+o*d+2*a)+d*(o*h+d+2*l)+c}else d=r,h=Math.max(0,-(o*d+a)),p=-h*h+d*(d+2*l)+c;else d=-r,h=Math.max(0,-(o*d+a)),p=-h*h+d*(d+2*l)+c;else d<=-x?(h=Math.max(0,-(-o*r+a)),d=h>0?-r:Math.min(Math.max(-r,-l),r),p=-h*h+d*(d+2*l)+c):d<=x?(h=0,d=Math.min(Math.max(-r,-l),r),p=d*(d+2*l)+c):(h=Math.max(0,-(o*r+a)),d=h>0?r:Math.min(Math.max(-r,-l),r),p=-h*h+d*(d+2*l)+c);else d=o>0?-r:r,h=Math.max(0,-(o*d+a)),p=-h*h+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(sh).addScaledVector(Qa,d),p}intersectSphere(e,t){if(e.radius<0)return null;Gi.subVectors(e.center,this.origin);let n=Gi.dot(this.direction),s=Gi.dot(Gi)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),u>=0?(r=(e.min.y-d.y)*u,o=(e.max.y-d.y)*u):(r=(e.max.y-d.y)*u,o=(e.min.y-d.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(e.min.z-d.z)*h,l=(e.max.z-d.z)*h):(a=(e.max.z-d.z)*h,l=(e.min.z-d.z)*h),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Gi)!==null}intersectTriangle(e,t,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,u=a.z,h=e.x-o.x,d=e.y-o.y,p=e.z-o.z,x=t.x-o.x,y=t.y-o.y,m=t.z-o.z,g=n.x-o.x,b=n.y-o.y,T=n.z-o.z,M=Math.abs(l),S=Math.abs(c),v=Math.abs(u),f,_,R,A,L,D,C,P,U,O,V,z;if(M>=S&&M>=v?(R=l,D=h,U=x,z=g,l>=0?(f=c,_=u,A=d,L=p,C=y,P=m,O=b,V=T):(f=u,_=c,A=p,L=d,C=m,P=y,O=T,V=b)):S>=v?(R=c,D=d,U=y,z=b,c>=0?(f=u,_=l,A=p,L=h,C=m,P=x,O=T,V=g):(f=l,_=u,A=h,L=p,C=x,P=m,O=g,V=T)):(R=u,D=p,U=m,z=T,u>=0?(f=l,_=c,A=h,L=d,C=x,P=y,O=g,V=b):(f=c,_=l,A=d,L=h,C=y,P=x,O=b,V=g)),R===0)return null;let k=f/R,H=_/R,$=1/R,ee=A-k*D,de=L-H*D,W=C-k*U,Q=P-H*U,oe=O-k*z,xe=V-H*z,ae=oe*Q-xe*W,Se=ee*xe-de*oe,tt=W*de-Q*ee;if(s){if(ae<0||Se<0||tt<0)return null}else if((ae<0||Se<0||tt<0)&&(ae>0||Se>0||tt>0))return null;let Le=ae+Se+tt;if(Le===0)return null;let et=$*(ae*D+Se*U+tt*z);return(Le>0?et<0:et>0)?null:this.at(et/Le,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Br=class extends cs{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Je(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ei,this.combine=vh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},ep=new ct,Ns=new Or,tl=new zs,tp=new F,nl=new F,il=new F,sl=new F,np=new F,ip=new F,sp=new F,rl=new De,ol=new De,al=new De,rh=new ut,ll=new ut,rp=new F,cl=new F,St=class extends ei{constructor(e=new Zt,t=new Br){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],o=s.morphAttributes[e],a=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(o&&l){ll.setScalar(0);for(let c=0,u=o.length;c<u;c++){let h=l[c];h!==0&&(rh.fromBufferAttribute(o[c],t),a?ll.addScaledVector(rh,h):ll.addScaledVector(rh.sub(n),h))}n.add(ll)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),tl.copy(n.boundingSphere),tl.applyMatrix4(r),Ns.copy(e.ray).recast(e.near),!(tl.containsPoint(Ns.origin)===!1&&(Ns.intersectSphere(tl,tp)===null||Ns.origin.distanceToSquared(tp)>(e.far-e.near)**2))&&(ep.copy(r).invert(),Ns.copy(e.ray).applyMatrix4(ep),!(n.boundingBox!==null&&Ns.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ns)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,d=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let x=0,y=d.length;x<y;x++){let m=d[x],g=o[m.materialIndex],b=Math.max(m.start,p.start),T=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let M=b,S=T;M<S;M+=3){let v=a.getX(M),f=a.getX(M+1),_=a.getX(M+2);s=ul(this,g,e,n,c,u,h,v,f,_),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let x=Math.max(0,p.start),y=Math.min(a.count,p.start+p.count);for(let m=x,g=y;m<g;m+=3){let b=a.getX(m),T=a.getX(m+1),M=a.getX(m+2);s=ul(this,o,e,n,c,u,h,b,T,M),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let x=0,y=d.length;x<y;x++){let m=d[x],g=o[m.materialIndex],b=Math.max(m.start,p.start),T=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let M=b,S=T;M<S;M+=3){let v=M,f=M+1,_=M+2;s=ul(this,g,e,n,c,u,h,v,f,_),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let x=Math.max(0,p.start),y=Math.min(l.count,p.start+p.count);for(let m=x,g=y;m<g;m+=3){let b=m,T=m+1,M=m+2;s=ul(this,o,e,n,c,u,h,b,T,M),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function Cx(i,e,t,n,s,r,o,a){let l;if(e.side===_n?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===ps,a),l===null)return null;cl.copy(a),cl.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(cl);return c<t.near||c>t.far?null:{distance:c,point:cl.clone(),object:i}}function ul(i,e,t,n,s,r,o,a,l,c){i.getVertexAttribute("position",a,nl),i.getVertexAttribute("position",l,il),i.getVertexAttribute("position",c,sl);let u=Cx(i,e,t,n,nl,il,sl,rp);if(u){let h=new F;Uo.getBarycoord(rp,nl,il,sl,h),s&&(i.getVertexAttribute("uv",a,rl),i.getVertexAttribute("uv",l,ol),i.getVertexAttribute("uv",c,al),u.uv=new De().addScaledVector(rl,h.x).addScaledVector(ol,h.y).addScaledVector(al,h.z)),r&&(i.getVertexAttribute("uv1",a,rl),i.getVertexAttribute("uv1",l,ol),i.getVertexAttribute("uv1",c,al),u.uv1=new De().addScaledVector(rl,h.x).addScaledVector(ol,h.y).addScaledVector(al,h.z)),o&&(i.getVertexAttribute("normal",a,np),i.getVertexAttribute("normal",l,ip),i.getVertexAttribute("normal",c,sp),u.normal=new F().addScaledVector(np,h.x).addScaledVector(ip,h.y).addScaledVector(sp,h.z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new F,materialIndex:0};Uo.getNormal(nl,il,sl,d.normal),u.face=d,u.barycoord=h}return u}var Ti=class extends hn{constructor(e=null,t=1,n=1,s,r,o,a,l,c=gt,u=gt,h,d){super(null,o,a,l,c,u,s,r,h,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ai=class extends Dt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}};var Us=new zs,Ix=new De(.5,.5),hl=new F,Hs=class{constructor(e=new jn,t=new jn,n=new jn,s=new jn,r=new jn,o=new jn){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=kn,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],u=r[4],h=r[5],d=r[6],p=r[7],x=r[8],y=r[9],m=r[10],g=r[11],b=r[12],T=r[13],M=r[14],S=r[15];if(s[0].setComponents(c-o,p-u,g-x,S-b).normalize(),s[1].setComponents(c+o,p+u,g+x,S+b).normalize(),s[2].setComponents(c+a,p+h,g+y,S+T).normalize(),s[3].setComponents(c-a,p-h,g-y,S-T).normalize(),n)s[4].setComponents(l,d,m,M).normalize(),s[5].setComponents(c-l,p-d,g-m,S-M).normalize();else if(s[4].setComponents(c-l,p-d,g-m,S-M).normalize(),t===kn)s[5].setComponents(c+l,p+d,g+m,S+M).normalize();else if(t===Lo)s[5].setComponents(l,d,m,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Us.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Us.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Us)}intersectsSprite(e){Us.center.set(0,0,0);let t=Ix.distanceTo(e.center);return Us.radius=.7071067811865476+t,Us.applyMatrix4(e.matrixWorld),this.intersectsSphere(Us)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(hl.x=s.normal.x>0?e.max.x:e.min.x,hl.y=s.normal.y>0?e.max.y:e.min.y,hl.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(hl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},op=new ct,Nl=class i{constructor(){this.coordinateSystem=kn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];op.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Hs),n[s].setFromProjectionMatrix(op,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Hs),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Ul=class extends cs{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Je(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ap=new ct,uh=new Or,dl=new zs,fl=new F,Fo=class extends ei{constructor(e=new Zt,t=new Ul){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),dl.copy(n.boundingSphere),dl.applyMatrix4(s),dl.radius+=r,e.ray.intersectsSphere(dl)===!1)return;ap.copy(s).invert(),uh.copy(e.ray).applyMatrix4(ap);let a=r/s.getMaxScaleOnAxis(),l=a*a,c=n.index,h=n.attributes.position;if(c!==null){let d=Math.max(0,o.start),p=Math.min(c.count,o.start+o.count);for(let x=d,y=p;x<y;x++){let m=c.getX(x);fl.fromBufferAttribute(h,m),lp(fl,m,l,s,e,t,this)}}else{let d=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let x=d,y=p;x<y;x++)fl.fromBufferAttribute(h,x),lp(fl,x,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function lp(i,e,t,n,s,r,o){let a=uh.distanceSqToPoint(i);if(a<t){let l=new F;uh.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Oo=class extends hn{constructor(e=[],t=Yi,n,s,r,o,a,l,c,u){super(e,t,n,s,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Vs=class extends hn{constructor(e,t,n,s,r,o,a,l,c){super(e,t,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ti=class extends hn{constructor(e,t,n=Dn,s,r,o,a=gt,l=gt,c,u=Si,h=1){if(u!==Si&&u!==Pi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:h};super(d,s,r,o,a,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Dr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Bo=class extends ti{constructor(e,t=Dn,n=Yi,s,r,o=gt,a=gt,l,c=Si){let u={width:e,height:e,depth:1},h=[u,u,u,u,u,u];super(e,e,t,n,s,r,o,a,l,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},zo=class extends hn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},zr=class i extends Zt{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],u=[],h=[],d=0,p=0;x("z","y","x",-1,-1,n,t,e,o,r,0),x("z","y","x",1,-1,n,t,-e,o,r,1),x("x","z","y",1,1,e,n,t,s,o,2),x("x","z","y",1,-1,e,n,-t,s,o,3),x("x","y","z",1,-1,e,t,n,s,r,4),x("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Bt(c,3)),this.setAttribute("normal",new Bt(u,3)),this.setAttribute("uv",new Bt(h,2));function x(y,m,g,b,T,M,S,v,f,_,R){let A=M/f,L=S/_,D=M/2,C=S/2,P=v/2,U=f+1,O=_+1,V=0,z=0,k=new F;for(let H=0;H<O;H++){let $=H*L-C;for(let ee=0;ee<U;ee++){let de=ee*A-D;k[y]=de*b,k[m]=$*T,k[g]=P,c.push(k.x,k.y,k.z),k[y]=0,k[m]=0,k[g]=v>0?1:-1,u.push(k.x,k.y,k.z),h.push(ee/f),h.push(1-H/_),V+=1}}for(let H=0;H<_;H++)for(let $=0;$<f;$++){let ee=d+$+U*H,de=d+$+U*(H+1),W=d+($+1)+U*(H+1),Q=d+($+1)+U*H;l.push(ee,de,Q),l.push(de,W,Q),z+=6}a.addGroup(p,z,R),p+=z,d+=V}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Fl=class i extends Zt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];a(s),c(n),u(),this.setAttribute("position",new Bt(r,3)),this.setAttribute("normal",new Bt(r.slice(),3)),this.setAttribute("uv",new Bt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(b){let T=new F,M=new F,S=new F;for(let v=0;v<t.length;v+=3)p(t[v+0],T),p(t[v+1],M),p(t[v+2],S),l(T,M,S,b)}function l(b,T,M,S){let v=S+1,f=[];for(let _=0;_<=v;_++){f[_]=[];let R=b.clone().lerp(M,_/v),A=T.clone().lerp(M,_/v),L=v-_;for(let D=0;D<=L;D++)D===0&&_===v?f[_][D]=R:f[_][D]=R.clone().lerp(A,D/L)}for(let _=0;_<v;_++)for(let R=0;R<2*(v-_)-1;R++){let A=Math.floor(R/2);R%2===0?(d(f[_][A+1]),d(f[_+1][A]),d(f[_][A])):(d(f[_][A+1]),d(f[_+1][A+1]),d(f[_+1][A]))}}function c(b){let T=new F;for(let M=0;M<r.length;M+=3)T.x=r[M+0],T.y=r[M+1],T.z=r[M+2],T.normalize().multiplyScalar(b),r[M+0]=T.x,r[M+1]=T.y,r[M+2]=T.z}function u(){let b=new F;for(let T=0;T<r.length;T+=3){b.x=r[T+0],b.y=r[T+1],b.z=r[T+2];let M=m(b)/2/Math.PI+.5,S=g(b)/Math.PI+.5;o.push(M,1-S)}x(),h()}function h(){for(let b=0;b<o.length;b+=6){let T=o[b+0],M=o[b+2],S=o[b+4],v=Math.max(T,M,S),f=Math.min(T,M,S);v>.9&&f<.1&&(T<.2&&(o[b+0]+=1),M<.2&&(o[b+2]+=1),S<.2&&(o[b+4]+=1))}}function d(b){r.push(b.x,b.y,b.z)}function p(b,T){let M=b*3;T.x=e[M+0],T.y=e[M+1],T.z=e[M+2]}function x(){let b=new F,T=new F,M=new F,S=new F,v=new De,f=new De,_=new De;for(let R=0,A=0;R<r.length;R+=9,A+=6){b.set(r[R+0],r[R+1],r[R+2]),T.set(r[R+3],r[R+4],r[R+5]),M.set(r[R+6],r[R+7],r[R+8]),v.set(o[A+0],o[A+1]),f.set(o[A+2],o[A+3]),_.set(o[A+4],o[A+5]),S.copy(b).add(T).add(M).divideScalar(3);let L=m(S);y(v,A+0,b,L),y(f,A+2,T,L),y(_,A+4,M,L)}}function y(b,T,M,S){S<0&&b.x===1&&(o[T]=b.x-1),M.x===0&&M.z===0&&(o[T]=S/2/Math.PI+.5)}function m(b){return Math.atan2(b.z,-b.x)}function g(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}};var ko=class i extends Fl{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var ni=class i extends Zt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,u=l+1,h=e/a,d=t/l,p=[],x=[],y=[],m=[];for(let g=0;g<u;g++){let b=g*d-o;for(let T=0;T<c;T++){let M=T*h-r;x.push(M,-b,0),y.push(0,0,1),m.push(T/a),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let b=0;b<a;b++){let T=b+c*g,M=b+c*(g+1),S=b+1+c*(g+1),v=b+1+c*g;p.push(T,M,v),p.push(M,S,v)}this.setIndex(p),this.setAttribute("position",new Bt(x,3)),this.setAttribute("normal",new Bt(y,3)),this.setAttribute("uv",new Bt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Ho=class i extends Zt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,u=[],h=new F,d=new F,p=[],x=[],y=[],m=[];for(let g=0;g<=n;g++){let b=[],T=g/n,M=o+T*a,S=e*Math.cos(M),v=Math.sqrt(e*e-S*S),f=0;g===0&&o===0?f=.5/t:g===n&&l===Math.PI&&(f=-.5/t);for(let _=0;_<=t;_++){let R=_/t,A=s+R*r;h.x=-v*Math.cos(A),h.y=S,h.z=v*Math.sin(A),x.push(h.x,h.y,h.z),d.copy(h).normalize(),y.push(d.x,d.y,d.z),m.push(R+f,1-T),b.push(c++)}u.push(b)}for(let g=0;g<n;g++)for(let b=0;b<t;b++){let T=u[g][b+1],M=u[g][b],S=u[g+1][b],v=u[g+1][b+1];(g!==0||o>0)&&p.push(T,M,v),(g!==n-1||l<Math.PI)&&p.push(M,S,v)}this.setIndex(p),this.setAttribute("position",new Bt(x,3)),this.setAttribute("normal",new Bt(y,3)),this.setAttribute("uv",new Bt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};function $s(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(cp(s))s.isRenderTargetTexture?(Ge("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(cp(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function fn(i){let e={};for(let t=0;t<i.length;t++){let n=$s(i[t]);for(let s in n)e[s]=n[s]}return e}function cp(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Px(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Hh(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:it.workingColorSpace}var ia={clone:$s,merge:fn},Lx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Dx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,rt=class extends cs{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Lx,this.fragmentShader=Dx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=$s(e.uniforms),this.uniformsGroups=Px(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Je().setHex(s.value);break;case"v2":this.uniforms[n].value=new De().fromArray(s.value);break;case"v3":this.uniforms[n].value=new F().fromArray(s.value);break;case"v4":this.uniforms[n].value=new ut().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Fe().fromArray(s.value);break;case"m4":this.uniforms[n].value=new ct().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Ol=class extends rt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Bl=class extends cs{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=zp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},zl=class extends cs{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Er(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function pl(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var us=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},kl=class extends us{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ah,endingEnd:ah}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case lh:r=e,a=2*t-n;break;case ch:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case lh:o=e,l=2*n-t;break;case ch:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,p=this._weightNext,x=(n-t)/(s-t),y=x*x,m=y*x,g=-d*m+2*d*y-d*x,b=(1+d)*m+(-1.5-2*d)*y+(-.5+d)*x+1,T=(-1-p)*m+(1.5+p)*y+.5*x,M=p*m-p*y;for(let S=0;S!==a;++S)r[S]=g*o[u+S]+b*o[c+S]+T*o[l+S]+M*o[h+S];return r}},Hl=class extends us{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=(n-t)/(s-t),h=1-u;for(let d=0;d!==a;++d)r[d]=o[c+d]*h+o[l+d]*u;return r}},Vl=class extends us{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Gl=class extends us{interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this.inTangents,h=this.outTangents;if(!u||!h){let x=(n-t)/(s-t),y=1-x;for(let m=0;m!==a;++m)r[m]=o[c+m]*y+o[l+m]*x;return r}let d=a*2,p=e-1;for(let x=0;x!==a;++x){let y=o[c+x],m=o[l+x],g=p*d+x*2,b=h[g],T=h[g+1],M=e*d+x*2,S=u[M],v=u[M+1],f=Ux(n,t,b,S,s);r[x]=em(f,y,T,v,m)}return r}};function em(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function Nx(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function Ux(i,e,t,n,s){let r=(i-e)/(s-e);for(let o=0;o<8;o++){let a=em(r,e,t,n,s)-i;if(Math.abs(a)<1e-10)break;let l=Nx(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var Pn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Er(t,this.TimeBufferType),this.values=Er(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Er(e.times,Array),values:Er(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),pl(e.settings)&&(n.settings={inTangents:Er(e.settings.inTangents,Array),outTangents:Er(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Vl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Hl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new kl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Gl(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Io:t=this.InterpolantFactoryMethodDiscrete;break;case Cl:t=this.InterpolantFactoryMethodLinear;break;case vl:t=this.InterpolantFactoryMethodSmooth;break;case oh:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ge("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Io;case this.InterpolantFactoryMethodLinear:return Cl;case this.InterpolantFactoryMethodSmooth:return vl;case this.InterpolantFactoryMethodBezier:return oh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;pl(this.settings)&&(up(this.settings.inTangents,e),up(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;pl(this.settings)&&(hp(this.settings.inTangents,e),hp(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ue("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Ue("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){Ue("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){Ue("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&ux(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){Ue("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===vl,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],u=e[a+1];if(c!==u&&(a!==1||c!==e[0]))if(s)l=!0;else{let h=a*n,d=h-n,p=h+n;for(let x=0;x!==n;++x){let y=t[h+x];if(y!==t[d+x]||y!==t[p+x]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let h=a*n,d=o*n;for(let p=0;p!==n;++p)t[d+p]=t[h+p]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,pl(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function up(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function hp(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Pn.prototype.ValueTypeName="";Pn.prototype.TimeBufferType=Float32Array;Pn.prototype.ValueBufferType=Float32Array;Pn.prototype.DefaultInterpolation=Cl;var hs=class extends Pn{constructor(e,t,n){super(e,t,n)}};hs.prototype.ValueTypeName="bool";hs.prototype.ValueBufferType=Array;hs.prototype.DefaultInterpolation=Io;hs.prototype.InterpolantFactoryMethodLinear=void 0;hs.prototype.InterpolantFactoryMethodSmooth=void 0;var Wl=class extends Pn{constructor(e,t,n,s){super(e,t,n,s)}};Wl.prototype.ValueTypeName="color";var ql=class extends Pn{constructor(e,t,n,s){super(e,t,n,s)}};ql.prototype.ValueTypeName="number";var Xl=class extends us{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),c=e*a;for(let u=c+a;c!==u;c+=4)vn.slerpFlat(r,0,o,c-a,o,c,l);return r}},Vo=class extends Pn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Xl(this.times,this.values,this.getValueSize(),e)}};Vo.prototype.ValueTypeName="quaternion";Vo.prototype.InterpolantFactoryMethodSmooth=void 0;var ds=class extends Pn{constructor(e,t,n){super(e,t,n)}};ds.prototype.ValueTypeName="string";ds.prototype.ValueBufferType=Array;ds.prototype.DefaultInterpolation=Io;ds.prototype.InterpolantFactoryMethodLinear=void 0;ds.prototype.InterpolantFactoryMethodSmooth=void 0;var Yl=class extends Pn{constructor(e,t,n,s){super(e,t,n,s)}};Yl.prototype.ValueTypeName="vector";var yl={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(dp(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!dp(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function dp(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var Zl=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=c.length;h<d;h+=2){let p=c[h],x=c[h+1];if(p.global&&(p.lastIndex=0),p.test(u))return x}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},tm=new Zl,kr=class{constructor(e){this.manager=e!==void 0?e:tm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};kr.DEFAULT_MATERIAL_NAME="__DEFAULT";var Tr=new WeakMap,$l=class extends kr{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=yl.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let h=Tr.get(o);h===void 0&&(h=[],Tr.set(o,h)),h.push({onLoad:t,onError:s})}return o}let a=Pr("img");function l(){u(),t&&t(this);let h=Tr.get(this)||[];for(let d=0;d<h.length;d++){let p=h[d];p.onLoad&&p.onLoad(this)}Tr.delete(this),r.manager.itemEnd(e)}function c(h){u(),s&&s(h),yl.remove(`image:${e}`);let d=Tr.get(this)||[];for(let p=0;p<d.length;p++){let x=d[p];x.onError&&x.onError(h)}Tr.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),yl.add(`image:${e}`,a),r.manager.itemStart(e),a.fetchPriority=this.priority,a.src=e,a}};var Gs=class extends kr{constructor(e){super(e)}load(e,t,n,s){let r=new hn,o=new $l(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}};var ml=new F,gl=new vn,yi=new F,Go=class extends ei{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ct,this.projectionMatrix=new ct,this.projectionMatrixInverse=new ct,this.coordinateSystem=kn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ml,gl,yi),yi.x===1&&yi.y===1&&yi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ml,gl,yi.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(ml,gl,yi),yi.x===1&&yi.y===1&&yi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ml,gl,yi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},as=new F,fp=new De,pp=new De,sn=class extends Go{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Il*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ou*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Il*2*Math.atan(Math.tan(Ou*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){as.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(as.x,as.y).multiplyScalar(-e/as.z),as.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(as.x,as.y).multiplyScalar(-e/as.z)}getViewSize(e,t){return this.getViewBounds(e,fp,pp),t.subVectors(pp,fp)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ou*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Ri=class extends Go{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var fs=class extends Zt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},Wo=class extends ks{constructor(e,t,n=1){super(e,t),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}clone(e){let t=super.clone(e);return t.meshPerAttribute=this.meshPerAttribute,t}toJSON(e){let t=super.toJSON(e);return t.isInstancedInterleavedBuffer=!0,t.meshPerAttribute=this.meshPerAttribute,t}};var Ar=-90,Rr=1,Hr=class extends ei{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new sn(Ar,Rr,e,t);s.layers=this.layers,this.add(s);let r=new sn(Ar,Rr,e,t);r.layers=this.layers,this.add(r);let o=new sn(Ar,Rr,e,t);o.layers=this.layers,this.add(o);let a=new sn(Ar,Rr,e,t);a.layers=this.layers,this.add(a);let l=new sn(Ar,Rr,e,t);l.layers=this.layers,this.add(l);let c=new sn(Ar,Rr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===kn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Lo)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,u]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;let y=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=y,e.setRenderTarget(n,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(h,d,p),e.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},Kl=class extends sn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Vh="\\[\\]\\.:\\/",Fx=new RegExp("["+Vh+"]","g"),Gh="[^"+Vh+"]",Ox="[^"+Vh.replace("\\.","")+"]",Bx=/((?:WC+[\/:])*)/.source.replace("WC",Gh),zx=/(WCOD+)?/.source.replace("WCOD",Ox),kx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Gh),Hx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Gh),Vx=new RegExp("^"+Bx+zx+kx+Hx+"$"),Gx=["material","materials","bones","map"],xl=["__proto__","constructor","prototype"],hh=class{constructor(e,t,n){let s=n||Mt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Mt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Fx,"")}static parseTrackName(e){let t=Vx.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Gx.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ge("PropertyBinding: No target node found for track: "+this.path+".");return}if(xl.includes(n)||xl.includes(t.objectIndex)||xl.includes(s)||xl.includes(r)){Ue("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){Ue("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ue("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ue("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ue("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ue("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Ue("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){Ue("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;Ue("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Ue("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ue("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(o[r]===void 0){Ue("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Mt.Composite=hh;Mt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Mt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Mt.prototype.GetterByBindingType=[Mt.prototype._getValue_direct,Mt.prototype._getValue_array,Mt.prototype._getValue_arrayElement,Mt.prototype._getValue_toArray];Mt.prototype.SetterByBindingTypeAndVersioning=[[Mt.prototype._setValue_direct,Mt.prototype._setValue_direct_setNeedsUpdate,Mt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Mt.prototype._setValue_array,Mt.prototype._setValue_array_setNeedsUpdate,Mt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Mt.prototype._setValue_arrayElement,Mt.prototype._setValue_arrayElement_setNeedsUpdate,Mt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Mt.prototype._setValue_fromArray,Mt.prototype._setValue_fromArray_setNeedsUpdate,Mt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var HS=new Float32Array(1);var mp=new ct,qo=class{constructor(e,t,n=0,s=1/0){this.ray=new Or(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Nr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Ue("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return mp.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(mp),this}intersectObject(e,t=!0,n=[]){return dh(e,this,n,t),n.sort(gp),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)dh(e[s],this,n,t);return n.sort(gp),n}};function gp(i,e){return i.distance-e.distance}function dh(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)dh(r[o],e,t,!0)}}var fh=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};function Wh(i,e,t,n){let s=Wx(n);switch(t){case Lh:return i*e;case Ys:return i*e/s.components*s.byteLength;case tc:return i*e/s.components*s.byteLength;case Li:return i*e*2/s.components*s.byteLength;case nc:return i*e*2/s.components*s.byteLength;case Dh:return i*e*3/s.components*s.byteLength;case si:return i*e*4/s.components*s.byteLength;case ic:return i*e*4/s.components*s.byteLength;case Jo:case jo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Qo:case ea:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case rc:case ac:return Math.max(i,16)*Math.max(e,8)/4;case sc:case oc:return Math.max(i,8)*Math.max(e,8)/2;case lc:case cc:case hc:case dc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case uc:case ta:case fc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case pc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case mc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case gc:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case xc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case vc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case _c:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case yc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case bc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Mc:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Sc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case wc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Ec:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Tc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Ac:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Rc:case Cc:case Ic:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Pc:case Lc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case na:case Dc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Wx(i){switch(i){case Ln:case Rh:return{byteLength:1,components:1};case qr:case Ch:case $t:return{byteLength:2,components:1};case Ql:case ec:return{byteLength:2,components:4};case Dn:case jl:case rn:return{byteLength:4,components:1};case Ih:case Ph:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Ge("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Sm(){let i=null,e=!1,t=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Kx(i){let e=new WeakMap;function t(l,c){let u=l.array,h=l.usage,d=u.byteLength,p=i.createBuffer();i.bindBuffer(c,p),i.bufferData(c,u,h),l.onUploadCallback();let x;if(u instanceof Float32Array)x=i.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)x=i.HALF_FLOAT;else if(u instanceof Uint16Array)x=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)x=i.SHORT;else if(u instanceof Uint32Array)x=i.UNSIGNED_INT;else if(u instanceof Int32Array)x=i.INT;else if(u instanceof Int8Array)x=i.BYTE;else if(u instanceof Uint8Array)x=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)x=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:p,type:x,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:d}}function n(l,c,u){let h=c.array,d=c.updateRanges;if(i.bindBuffer(u,l),d.length===0)i.bufferSubData(u,0,h);else{d.sort(s);let p=0;for(let x=1;x<d.length;x++){let y=d[p],m=d[x];m.start<=y.start+y.count+1?y.count=Math.max(y.count,m.start+m.count-y.start):(++p,d[p]=m)}d.length=p+1;for(let x=0,y=d.length;x<y;x++){let m=d[x];i.bufferSubData(u,m.start*h.BYTES_PER_ELEMENT,h,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(i.deleteBuffer(c.buffer),e.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let h=e.get(l);(!h||h.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let u=e.get(l);if(u===void 0)e.set(l,t(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,l,c),u.version=l.version}}return{get:r,remove:o,update:a}}var Jx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,jx=`#ifdef USE_ALPHAHASH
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
#endif`,Qx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ev=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,tv=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,nv=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,iv=`#ifdef USE_AOMAP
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
#endif`,sv=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,rv=`#ifdef USE_BATCHING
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
#endif`,ov=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,av=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,lv=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,cv=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,uv=`#ifdef USE_IRIDESCENCE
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
#endif`,hv=`#ifdef USE_BUMPMAP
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
#endif`,dv=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,fv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,pv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,mv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,gv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,xv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,vv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,_v=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,yv=`#define PI 3.141592653589793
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
} // validated`,bv=`vec3 transformedNormal = objectNormal;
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
#endif`,Mv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Sv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,wv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ev=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Tv="gl_FragColor = linearToOutputTexel( gl_FragColor );",Av=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Rv=`#ifdef USE_ENVMAP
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
#endif`,Cv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Iv=`#ifdef USE_ENVMAP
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
#endif`,Pv=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Lv=`#ifdef USE_ENVMAP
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
#endif`,Dv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Nv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Uv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Fv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ov=`#ifdef USE_GRADIENTMAP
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
}`,Bv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,zv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,kv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Hv=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Vv=`#ifdef USE_ANISOTROPY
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
#endif`,Gv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Wv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,qv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Xv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Yv=`PhysicalMaterial material;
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
#endif`,Zv=`uniform sampler2D dfgLUT;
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
}`,$v=`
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
#endif`,Kv=`#if defined( RE_IndirectDiffuse )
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
#endif`,Jv=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,jv=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Qv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,e_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,t_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,n_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,i_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,s_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,r_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,o_=`#if defined( USE_POINTS_UV )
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
#endif`,a_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,l_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,c_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,u_=`#if defined( USE_MORPHCOLORS )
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
#endif`,h_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,d_=`#ifdef USE_MORPHTARGETS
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
#endif`,f_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,p_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,m_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,g_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,x_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,v_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,__=`#ifdef USE_NORMALMAP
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
#endif`,y_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,b_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,M_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,S_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,w_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,E_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,T_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,A_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,R_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,C_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,I_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,P_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,L_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,D_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,N_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,U_=`float getShadowMask() {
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
}`,F_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,O_=`#ifdef USE_SKINNING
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
#endif`,B_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,z_=`#ifdef USE_SKINNING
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
#endif`,k_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,H_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,V_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,G_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,W_=`#ifdef USE_TRANSMISSION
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
#endif`,q_=`#ifdef USE_TRANSMISSION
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
#endif`,X_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Y_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Z_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,K_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,J_=`uniform sampler2D t2D;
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
}`,j_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Q_=`uniform float backgroundBlurriness;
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
}`,ey=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ty=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ny=`#include <common>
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
}`,iy=`#if DEPTH_PACKING == 3200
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
}`,sy=`#define DISTANCE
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
}`,ry=`#define DISTANCE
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
}`,oy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ay=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ly=`uniform float scale;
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
}`,cy=`uniform vec3 diffuse;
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
}`,uy=`#include <common>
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
}`,hy=`uniform vec3 diffuse;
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
}`,dy=`#define LAMBERT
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
}`,fy=`#define LAMBERT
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
}`,py=`#define MATCAP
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
}`,my=`#define MATCAP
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
}`,gy=`#define NORMAL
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
}`,xy=`#define NORMAL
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
}`,vy=`#define PHONG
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
}`,_y=`#define PHONG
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
}`,yy=`#define STANDARD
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
}`,by=`#define STANDARD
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
}`,My=`#define TOON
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
}`,Sy=`#define TOON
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
}`,wy=`uniform float size;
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
}`,Ey=`uniform vec3 diffuse;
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
}`,Ty=`#include <common>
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
}`,Ay=`uniform vec3 color;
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
}`,Ry=`uniform float rotation;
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
}`,Cy=`uniform vec3 diffuse;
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
}`,$e={alphahash_fragment:Jx,alphahash_pars_fragment:jx,alphamap_fragment:Qx,alphamap_pars_fragment:ev,alphatest_fragment:tv,alphatest_pars_fragment:nv,aomap_fragment:iv,aomap_pars_fragment:sv,batching_pars_vertex:rv,batching_vertex:ov,begin_vertex:av,beginnormal_vertex:lv,bsdfs:cv,iridescence_fragment:uv,bumpmap_pars_fragment:hv,clipping_planes_fragment:dv,clipping_planes_pars_fragment:fv,clipping_planes_pars_vertex:pv,clipping_planes_vertex:mv,color_fragment:gv,color_pars_fragment:xv,color_pars_vertex:vv,color_vertex:_v,common:yv,defaultnormal_vertex:bv,displacementmap_pars_vertex:Mv,displacementmap_vertex:Sv,emissivemap_fragment:wv,emissivemap_pars_fragment:Ev,colorspace_fragment:Tv,colorspace_pars_fragment:Av,envmap_fragment:Rv,envmap_common_pars_fragment:Cv,envmap_pars_fragment:Iv,envmap_pars_vertex:Pv,envmap_physical_pars_fragment:Vv,envmap_vertex:Lv,fog_vertex:Dv,fog_pars_vertex:Nv,fog_fragment:Uv,fog_pars_fragment:Fv,gradientmap_pars_fragment:Ov,lightmap_pars_fragment:Bv,lights_lambert_fragment:zv,lights_lambert_pars_fragment:kv,lights_pars_begin:Hv,lights_toon_fragment:Gv,lights_toon_pars_fragment:Wv,lights_phong_fragment:qv,lights_phong_pars_fragment:Xv,lights_physical_fragment:Yv,lights_physical_pars_fragment:Zv,lights_fragment_begin:$v,lights_fragment_maps:Kv,lights_fragment_end:Jv,lightprobes_pars_fragment:jv,logdepthbuf_fragment:Qv,logdepthbuf_pars_fragment:e_,logdepthbuf_pars_vertex:t_,logdepthbuf_vertex:n_,map_fragment:i_,map_pars_fragment:s_,map_particle_fragment:r_,map_particle_pars_fragment:o_,metalnessmap_fragment:a_,metalnessmap_pars_fragment:l_,morphinstance_vertex:c_,morphcolor_vertex:u_,morphnormal_vertex:h_,morphtarget_pars_vertex:d_,morphtarget_vertex:f_,normal_fragment_begin:p_,normal_fragment_maps:m_,normal_pars_fragment:g_,normal_pars_vertex:x_,normal_vertex:v_,normalmap_pars_fragment:__,clearcoat_normal_fragment_begin:y_,clearcoat_normal_fragment_maps:b_,clearcoat_pars_fragment:M_,iridescence_pars_fragment:S_,opaque_fragment:w_,packing:E_,premultiplied_alpha_fragment:T_,project_vertex:A_,dithering_fragment:R_,dithering_pars_fragment:C_,roughnessmap_fragment:I_,roughnessmap_pars_fragment:P_,shadowmap_pars_fragment:L_,shadowmap_pars_vertex:D_,shadowmap_vertex:N_,shadowmask_pars_fragment:U_,skinbase_vertex:F_,skinning_pars_vertex:O_,skinning_vertex:B_,skinnormal_vertex:z_,specularmap_fragment:k_,specularmap_pars_fragment:H_,tonemapping_fragment:V_,tonemapping_pars_fragment:G_,transmission_fragment:W_,transmission_pars_fragment:q_,uv_pars_fragment:X_,uv_pars_vertex:Y_,uv_vertex:Z_,worldpos_vertex:$_,background_vert:K_,background_frag:J_,backgroundCube_vert:j_,backgroundCube_frag:Q_,cube_vert:ey,cube_frag:ty,depth_vert:ny,depth_frag:iy,distance_vert:sy,distance_frag:ry,equirect_vert:oy,equirect_frag:ay,linedashed_vert:ly,linedashed_frag:cy,meshbasic_vert:uy,meshbasic_frag:hy,meshlambert_vert:dy,meshlambert_frag:fy,meshmatcap_vert:py,meshmatcap_frag:my,meshnormal_vert:gy,meshnormal_frag:xy,meshphong_vert:vy,meshphong_frag:_y,meshphysical_vert:yy,meshphysical_frag:by,meshtoon_vert:My,meshtoon_frag:Sy,points_vert:wy,points_frag:Ey,shadow_vert:Ty,shadow_frag:Ay,sprite_vert:Ry,sprite_frag:Cy},oa=class extends It{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Oo(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new zr(5,5,5),r=new rt({name:"CubemapFromEquirect",uniforms:$s(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:_n,blending:Xi});r.uniforms.tEquirect.value=t;let o=new St(s,r),a=t.minFilter;return t.minFilter===ii&&(t.minFilter=Nt),new Hr(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},Bc=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Hr(1,10,null),this._boxMesh=new St(new zr(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===Yi||e.mapping===ms?(this._cubemapMaterial===null&&(this._cubemapMaterial=im(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=nm(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=im(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=nm(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function zc(i,e,t){return new oa(i,{minFilter:ii,generateMipmaps:e,type:$t,colorSpace:Fs,depthBuffer:t})}function Yr(i,e,t){return new rt({name:i,uniforms:e,vertexShader:$e.cube_vert,fragmentShader:t,side:_n,blending:Xi,depthTest:!1,depthWrite:!1})}function nm(i){return Yr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function im(i){return Yr(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Iy=256,sm=256,Py=512,Yh=class{constructor(e){this._cubeMapGenerator=new Bc(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(Nc(6/r),16),Iy),a=Math.min(2*o,sm),l=2/a,c=2/o,u=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=zc(o,!1,!1),n.texture.minFilter=Nt);let h=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=Ly());let d=this._blurMaterial.uniforms;return d.envMap.value=h.texture,d.falloff.value=-.5/(u*u),d.level.value=Math.log2(h.width/a),d.sourceSize.value=a,d.radius.value=o>16?Math.ceil(4*u/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===Yi||e.mapping===ms?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Nc(s),sm),Py);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=zc(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function Ly(){return Yr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var be={common:{diffuse:{value:new Je(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Fe},alphaMap:{value:null},alphaMapTransform:{value:new Fe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Fe}},envmap:{envMap:{value:null},envMapRotation:{value:new Fe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Fe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Fe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Fe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Fe},normalScale:{value:new De(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Fe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Fe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Fe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Fe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Je(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Je(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Fe},alphaTest:{value:0},uvTransform:{value:new Fe}},sprite:{diffuse:{value:new Je(16777215)},opacity:{value:1},center:{value:new De(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Fe},alphaMap:{value:null},alphaMapTransform:{value:new Fe},alphaTest:{value:0}}},Ni={basic:{uniforms:fn([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.fog]),vertexShader:$e.meshbasic_vert,fragmentShader:$e.meshbasic_frag},lambert:{uniforms:fn([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.fog,be.lights,{emissive:{value:new Je(0)},envMapIntensity:{value:1}}]),vertexShader:$e.meshlambert_vert,fragmentShader:$e.meshlambert_frag},phong:{uniforms:fn([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.fog,be.lights,{emissive:{value:new Je(0)},specular:{value:new Je(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:$e.meshphong_vert,fragmentShader:$e.meshphong_frag},standard:{uniforms:fn([be.common,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.roughnessmap,be.metalnessmap,be.fog,be.lights,{emissive:{value:new Je(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:$e.meshphysical_vert,fragmentShader:$e.meshphysical_frag},toon:{uniforms:fn([be.common,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.gradientmap,be.fog,be.lights,{emissive:{value:new Je(0)}}]),vertexShader:$e.meshtoon_vert,fragmentShader:$e.meshtoon_frag},matcap:{uniforms:fn([be.common,be.bumpmap,be.normalmap,be.displacementmap,be.fog,{matcap:{value:null}}]),vertexShader:$e.meshmatcap_vert,fragmentShader:$e.meshmatcap_frag},points:{uniforms:fn([be.points,be.fog]),vertexShader:$e.points_vert,fragmentShader:$e.points_frag},dashed:{uniforms:fn([be.common,be.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:$e.linedashed_vert,fragmentShader:$e.linedashed_frag},depth:{uniforms:fn([be.common,be.displacementmap]),vertexShader:$e.depth_vert,fragmentShader:$e.depth_frag},normal:{uniforms:fn([be.common,be.bumpmap,be.normalmap,be.displacementmap,{opacity:{value:1}}]),vertexShader:$e.meshnormal_vert,fragmentShader:$e.meshnormal_frag},sprite:{uniforms:fn([be.sprite,be.fog]),vertexShader:$e.sprite_vert,fragmentShader:$e.sprite_frag},background:{uniforms:{uvTransform:{value:new Fe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:$e.background_vert,fragmentShader:$e.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Fe}},vertexShader:$e.backgroundCube_vert,fragmentShader:$e.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:$e.cube_vert,fragmentShader:$e.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:$e.equirect_vert,fragmentShader:$e.equirect_frag},distance:{uniforms:fn([be.common,be.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:$e.distance_vert,fragmentShader:$e.distance_frag},shadow:{uniforms:fn([be.lights,be.fog,{color:{value:new Je(0)},opacity:{value:1}}]),vertexShader:$e.shadow_vert,fragmentShader:$e.shadow_frag}};Ni.physical={uniforms:fn([Ni.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Fe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Fe},clearcoatNormalScale:{value:new De(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Fe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Fe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Fe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Fe},sheen:{value:0},sheenColor:{value:new Je(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Fe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Fe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Fe},transmissionSamplerSize:{value:new De},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Fe},attenuationDistance:{value:0},attenuationColor:{value:new Je(0)},specularColor:{value:new Je(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Fe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Fe},anisotropyVector:{value:new De},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Fe}}]),vertexShader:$e.meshphysical_vert,fragmentShader:$e.meshphysical_frag};var Fc={r:0,b:0,g:0},Dy=new ct,wm=new Fe;wm.set(-1,0,0,0,1,0,0,0,1);function Ny(i,e,t,n,s,r){let o=new Je(0),a=s===!0?0:1,l,c,u=null,h=0,d=null,p=new WeakMap,x=null;function y(S){let v=S.isScene===!0?S.background:null;if(v&&v.isTexture){let f=v.mapping;(f===Yi||f===ms||f===$o||f===Ko)&&S.backgroundBlurriness>0&&v.isPMREMTexture===!1?v=m(S):v=e.get(v)}return v}function m(S){let v=S.background,f=p.get(S);f===void 0&&(f={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){f.texture.removeEventListener("dispose",f.onTextureDispose),f.texture=null,f.renderTarget.dispose(),f.renderTarget=null}},p.set(S,f));let _=S.backgroundBlurriness;if(f.texture!==v||f.version!==v.pmremVersion||f.blurriness!==_){let R=v.image;if(!(R&&(v.isCubeTexture===!0?R.length===6&&R.includes(void 0)===!1:R.height>0)))return null;x===null&&(x=new Yh(i)),f.renderTarget=x.fromTexture(v,_,f.renderTarget),f.texture!==v&&(f.texture!==null&&f.texture.removeEventListener("dispose",f.onTextureDispose),v.addEventListener("dispose",f.onTextureDispose),f.texture=v),f.version=v.pmremVersion,f.blurriness=_}return f.renderTarget.texture}function g(S){let v=!1,f=y(S);f===null?T(o,a):f&&f.isColor&&(T(f,1),v=!0);let _=i.xr.getEnvironmentBlendMode();_==="additive"?t.buffers.color.setClear(0,0,0,1,r):_==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||v)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function b(S,v){let f=y(v);f&&f.isCubeTexture?(c===void 0&&(c=new St(new zr(1,1,1),new rt({name:"BackgroundCubeMaterial",uniforms:$s(Ni.backgroundCube.uniforms),vertexShader:Ni.backgroundCube.vertexShader,fragmentShader:Ni.backgroundCube.fragmentShader,side:_n,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(_,R,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=f,c.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Dy.makeRotationFromEuler(v.backgroundRotation)).transpose(),f.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(wm),c.material.toneMapped=it.getTransfer(f.colorSpace)!==mt,(u!==f||h!==f.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,u=f,h=f.version,d=i.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null)):f&&f.isTexture&&(l===void 0&&(l=new St(new ni(2,2),new rt({name:"BackgroundMaterial",uniforms:$s(Ni.background.uniforms),vertexShader:Ni.background.vertexShader,fragmentShader:Ni.background.fragmentShader,side:ps,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=f,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=it.getTransfer(f.colorSpace)!==mt,f.matrixAutoUpdate===!0&&f.updateMatrix(),l.material.uniforms.uvTransform.value.copy(f.matrix),(u!==f||h!==f.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,u=f,h=f.version,d=i.toneMapping),l.layers.enableAll(),S.unshift(l,l.geometry,l.material,0,0,null))}function T(S,v){S.getRGB(Fc,Hh(i)),t.buffers.color.setClear(Fc.r,Fc.g,Fc.b,v,r)}function M(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),p=new WeakMap,x!==null&&(x.dispose(),x=null)}return{getClearColor:function(){return o},setClearColor:function(S,v=1){o.set(S),a=v,T(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(S){a=S,T(o,a)},render:g,addToRenderList:b,dispose:M}}function Uy(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(L,D,C,P,U){let O=!1,V=h(L,P,C,D);r!==V&&(r=V,c(r.object)),O=p(L,P,C,U),O&&x(L,P,C,U),U!==null&&e.update(U,i.ELEMENT_ARRAY_BUFFER),(O||o)&&(o=!1,M(L,D,C,P),U!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(U).buffer))}function l(){return i.createVertexArray()}function c(L){return i.bindVertexArray(L)}function u(L){return i.deleteVertexArray(L)}function h(L,D,C,P){let U=P.wireframe===!0,O=n[D.id];O===void 0&&(O={},n[D.id]=O);let V=L.isInstancedMesh===!0?L.id:0,z=O[V];z===void 0&&(z={},O[V]=z);let k=z[C.id];k===void 0&&(k={},z[C.id]=k);let H=k[U];return H===void 0&&(H=d(l()),k[U]=H),H}function d(L){let D=[],C=[],P=[];for(let U=0;U<t;U++)D[U]=0,C[U]=0,P[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:C,attributeDivisors:P,object:L,attributes:{},index:null}}function p(L,D,C,P){let U=r.attributes,O=D.attributes,V=0,z=C.getAttributes();for(let k in z)if(z[k].location>=0){let $=U[k],ee=O[k];if(ee===void 0&&(k==="instanceMatrix"&&L.instanceMatrix&&(ee=L.instanceMatrix),k==="instanceColor"&&L.instanceColor&&(ee=L.instanceColor)),$===void 0||$.attribute!==ee||ee&&$.data!==ee.data)return!0;V++}return r.attributesNum!==V||r.index!==P}function x(L,D,C,P){let U={},O=D.attributes,V=0,z=C.getAttributes();for(let k in z)if(z[k].location>=0){let $=O[k];$===void 0&&(k==="instanceMatrix"&&L.instanceMatrix&&($=L.instanceMatrix),k==="instanceColor"&&L.instanceColor&&($=L.instanceColor));let ee={};ee.attribute=$,$&&$.data&&(ee.data=$.data),U[k]=ee,V++}r.attributes=U,r.attributesNum=V,r.index=P}function y(){let L=r.newAttributes;for(let D=0,C=L.length;D<C;D++)L[D]=0}function m(L){g(L,0)}function g(L,D){let C=r.newAttributes,P=r.enabledAttributes,U=r.attributeDivisors;C[L]=1,P[L]===0&&(i.enableVertexAttribArray(L),P[L]=1),U[L]!==D&&(i.vertexAttribDivisor(L,D),U[L]=D)}function b(){let L=r.newAttributes,D=r.enabledAttributes;for(let C=0,P=D.length;C<P;C++)D[C]!==L[C]&&(i.disableVertexAttribArray(C),D[C]=0)}function T(L,D,C,P,U,O,V){V===!0?i.vertexAttribIPointer(L,D,C,U,O):i.vertexAttribPointer(L,D,C,P,U,O)}function M(L,D,C,P){y();let U=P.attributes,O=C.getAttributes(),V=D.defaultAttributeValues;for(let z in O){let k=O[z];if(k.location>=0){let H=U[z];if(H===void 0&&(z==="instanceMatrix"&&L.instanceMatrix&&(H=L.instanceMatrix),z==="instanceColor"&&L.instanceColor&&(H=L.instanceColor)),H!==void 0){let $=H.normalized,ee=H.itemSize,de=e.get(H);if(de===void 0)continue;let W=de.buffer,Q=de.type,oe=de.bytesPerElement,xe=Q===i.INT||Q===i.UNSIGNED_INT||H.gpuType===jl;if(H.isInterleavedBufferAttribute){let ae=H.data,Se=ae.isInterleavedBuffer===!0?ae.stride:ae.itemSize,tt=H.offset;if(ae.isInstancedInterleavedBuffer||ae.isInstancedBufferAttribute){for(let Le=0;Le<k.locationSize;Le++)g(k.location+Le,ae.meshPerAttribute);L.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=ae.meshPerAttribute*ae.count)}else for(let Le=0;Le<k.locationSize;Le++)m(k.location+Le);i.bindBuffer(i.ARRAY_BUFFER,W);for(let Le=0;Le<k.locationSize;Le++)T(k.location+Le,ee/k.locationSize,Q,$,Se*oe,(tt+ee/k.locationSize*Le)*oe,xe)}else{if(H.isInstancedBufferAttribute){for(let ae=0;ae<k.locationSize;ae++)g(k.location+ae,H.meshPerAttribute);L.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=H.meshPerAttribute*H.count)}else for(let ae=0;ae<k.locationSize;ae++)m(k.location+ae);i.bindBuffer(i.ARRAY_BUFFER,W);for(let ae=0;ae<k.locationSize;ae++)T(k.location+ae,ee/k.locationSize,Q,$,ee*oe,ee/k.locationSize*ae*oe,xe)}}else if(V!==void 0){let $=V[z];if($!==void 0)switch($.length){case 2:i.vertexAttrib2fv(k.location,$);break;case 3:i.vertexAttrib3fv(k.location,$);break;case 4:i.vertexAttrib4fv(k.location,$);break;default:i.vertexAttrib1fv(k.location,$)}}}}b()}function S(){R();for(let L in n){let D=n[L];for(let C in D){let P=D[C];for(let U in P){let O=P[U];for(let V in O)u(O[V].object),delete O[V];delete P[U]}}delete n[L]}}function v(L){if(n[L.id]===void 0)return;let D=n[L.id];for(let C in D){let P=D[C];for(let U in P){let O=P[U];for(let V in O)u(O[V].object),delete O[V];delete P[U]}}delete n[L.id]}function f(L){for(let D in n){let C=n[D];for(let P in C){let U=C[P];if(U[L.id]===void 0)continue;let O=U[L.id];for(let V in O)u(O[V].object),delete O[V];delete U[L.id]}}}function _(L){for(let D in n){let C=n[D],P=L.isInstancedMesh===!0?L.id:0,U=C[P];if(U!==void 0){for(let O in U){let V=U[O];for(let z in V)u(V[z].object),delete V[z];delete U[O]}delete C[P],Object.keys(C).length===0&&delete n[D]}}}function R(){A(),o=!0,r!==s&&(r=s,c(r.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:R,resetDefaultState:A,dispose:S,releaseStatesOfGeometry:v,releaseStatesOfObject:_,releaseStatesOfProgram:f,initAttributes:y,enableAttribute:m,disableUnusedAttributes:b}}function Fy(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function o(l,c,u){u!==0&&(i.drawArraysInstanced(n,l,c,u),t.update(c,n,u))}function a(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let d=0;for(let p=0;p<u;p++)d+=c[p];t.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function Oy(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let f=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(f.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(f){return!(f!==si&&n.convert(f)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(f){let _=f===$t&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(f!==Ln&&f!==rn&&!_&&n.convert(f)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(f){if(f==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";f="mediump"}return f==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(Ge("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&h===!1;t.reversedDepthBuffer===!0&&h===!1&&Ge("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&h===!0&&Ge("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),T=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),S=i.getParameter(i.MAX_SAMPLES),v=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:h,maxTextures:p,maxVertexTextures:x,maxTextureSize:y,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:b,maxVaryings:T,maxFragmentUniforms:M,maxSamples:S,samples:v}}function By(i){let e=this,t=null,n=0,s=!1,r=!1,o=new jn,a=new Fe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let p=h.length!==0||d||n!==0||s;return s=d,n=h.length,p},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){t=u(h,d,0)},this.setState=function(h,d,p){let x=h.clippingPlanes,y=h.clipIntersection,m=h.clipShadows,g=i.get(h);if(!s||x===null||x.length===0||r&&!m)r?u(null):c();else{let b=r?0:n,T=b*4,M=g.clippingState||null;l.value=M,M=u(x,d,T,p);for(let S=0;S!==T;++S)M[S]=t[S];g.clippingState=M,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,d,p,x){let y=h!==null?h.length:0,m=null;if(y!==0){if(m=l.value,x!==!0||m===null){let g=p+y*4,b=d.matrixWorldInverse;a.getNormalMatrix(b),(m===null||m.length<g)&&(m=new Float32Array(g));for(let T=0,M=p;T!==y;++T,M+=4)o.copy(h[T]).applyMatrix4(b,a),o.normal.toArray(m,M),m[M+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,m}}var rm=256,zy=3,ky=20,Em=256,Tm=16,Hy=3,Vy=new F,Gy=new Je,kc=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Bc(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=Vy}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let h=l.autoClear,d=l.autoClearColor,p=l.autoClearDepth,x=l.autoClearStencil,y=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(e.background=l.getClearColor(Gy));let m=new Hr(n,s,u);return m.position.copy(a),m.update(l,e),l.autoClear=h,l.autoClearColor=d,l.autoClearDepth=p,l.autoClearStencil=x,e.background=y,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(rm,Nc(e))}_fromTexture(e,t){e.mapping===Yi||e.mapping===ms?this._setSize(e.image.length===0?rm:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=zc(e,!1,!1),n=Math.log2(e)-zy;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=zc(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Wy(),this._integrationMaterial=qy());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Tm);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-Hy)r.roughness.value=a,this._cubeMapGenerator.render(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(Em*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Xy());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function Wy(){return Yr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Em}u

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
	`)}function qy(){return Yr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Tm}},`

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
	`)}function Xy(){return Yr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${ky}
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
	`)}function Yy(i){let e=new WeakMap,t=new WeakMap,n=null;function s(d,p=!1){return d==null?null:p?o(d):r(d)}function r(d){if(d&&d.isTexture){let p=d.mapping;if(p===$o||p===Ko)if(e.has(d)){let x=e.get(d).texture;return a(x,d.mapping)}else{let x=d.image;if(x&&x.height>0){let y=new oa(x.height);return y.fromEquirectangularTexture(i,d),e.set(d,y),d.addEventListener("dispose",c),a(y.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let p=d.mapping,x=p===$o||p===Ko,y=p===Yi||p===ms;if(x||y){let m=t.get(d),g=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==g)return n===null&&(n=new kc(i)),m=x?n.fromEquirectangular(d,m):n.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),m.texture;if(m!==void 0)return m.texture;{let b=d.image;return x&&b&&b.height>0||y&&b&&l(b)?(n===null&&(n=new kc(i)),m=x?n.fromEquirectangular(d):n.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),d.addEventListener("dispose",u),m.texture):null}}}return d}function a(d,p){return p===$o?d.mapping=Yi:p===Ko&&(d.mapping=ms),d}function l(d){let p=0,x=6;for(let y=0;y<x;y++)d[y]!==void 0&&p++;return p===x}function c(d){let p=d.target;p.removeEventListener("dispose",c);let x=e.get(p);x!==void 0&&(e.delete(p),x.dispose())}function u(d){let p=d.target;p.removeEventListener("dispose",u);let x=t.get(p);x!==void 0&&(t.delete(p),x.dispose())}function h(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:h}}function Zy(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Mi("WebGLRenderer: "+n+" extension not supported."),s}}}function $y(i,e,t,n){let s={},r=new WeakMap,o=new FinalizationRegistry(x=>delete s[x]);function a(x){l(x.target)}function l(x){x.index!==null&&e.remove(x.index);for(let m in x.attributes)e.remove(x.attributes[m]);x.removeEventListener("dispose",a),delete s[x.id],o.unregister(x);let y=r.get(x);y&&(e.remove(y),r.delete(x)),n.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,t.memory.geometries--}function c(x,y){return s[y.id]!==void 0||(y.addEventListener("dispose",a),s[y.id]=new WeakRef(y),o.register(y,y.id,y),t.memory.geometries++),y}function u(x){let y=x.attributes;for(let m in y)e.update(y[m],i.ARRAY_BUFFER)}function h(x){let y=x.index,m=x.attributes.position,g=0;if(m===void 0)return;let b=y!==null?y.count:m.count-1,T=m.count>=65535?Bs:Os,M=new T(Math.ceil(b/3)*6,1),S=M.array;if(y!==null){let f=y.array;g=y.version;for(let _=0,R=0;_<b;_+=3){let A=f[_+0],L=f[_+1],D=f[_+2];S[R++]=A,S[R++]=L,S[R++]=L,S[R++]=D,S[R++]=D,S[R++]=A}}else{g=m.version;for(let f=0,_=0;f<b;f+=3){let R=f+0,A=f+1,L=f+2;S[_++]=R,S[_++]=A,S[_++]=A,S[_++]=L,S[_++]=L,S[_++]=R}}M.version=g;let v=r.get(x);v&&e.remove(v),r.set(x,M)}function d(x){let y=r.get(x);if(y){let m=x.index;m!==null&&y.version<m.version&&h(x)}else h(x);return r.get(x)}function p(){for(let x in s){let y=s[x].deref();y!==void 0&&l(y)}}return{get:c,update:u,getWireframeAttribute:d,dispose:p}}function Ky(i,e,t){let n;function s(h){n=h}let r,o;function a(h){r=h.type,o=h.bytesPerElement}function l(h,d){i.drawElements(n,d,r,h*o),t.update(d,n,1)}function c(h,d,p){p!==0&&(i.drawElementsInstanced(n,d,r,h*o,p),t.update(d,n,p))}function u(h,d,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,h,0,p);let y=0;for(let m=0;m<p;m++)y+=d[m];t.update(y,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function Jy(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:Ue("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function jy(i,e,t){let n=new WeakMap,s=new ut;function r(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,d=n.get(a);if(d===void 0||d.count!==h){let R=function(){f.dispose(),n.delete(a),a.removeEventListener("dispose",R)};d!==void 0&&d.texture.dispose();let p=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,y=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],b=a.morphAttributes.color||[],T=0;p===!0&&(T=1),x===!0&&(T=2),y===!0&&(T=3);let M=a.attributes.position.count*T,S=1;M>e.maxTextureSize&&(S=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);let v=new Float32Array(M*S*4*h),f=new No(v,M,S,h);f.type=rn,f.needsUpdate=!0;let _=T*4;for(let A=0;A<h;A++){let L=m[A],D=g[A],C=b[A],P=M*S*4*A;for(let U=0;U<L.count;U++){let O=U*_;p===!0&&(s.fromBufferAttribute(L,U),v[P+O+0]=s.x,v[P+O+1]=s.y,v[P+O+2]=s.z,v[P+O+3]=0),x===!0&&(s.fromBufferAttribute(D,U),v[P+O+4]=s.x,v[P+O+5]=s.y,v[P+O+6]=s.z,v[P+O+7]=0),y===!0&&(s.fromBufferAttribute(C,U),v[P+O+8]=s.x,v[P+O+9]=s.y,v[P+O+10]=s.z,v[P+O+11]=C.itemSize===4?s.w:1)}}d={count:h,texture:f,size:new De(M,S)},n.set(a,d),a.addEventListener("dispose",R)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let p=0;for(let y=0;y<c.length;y++)p+=c[y];let x=a.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",x),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function Qy(i,e,t,n,s){let r=new WeakMap;function o(c){let u=s.render.frame,h=c.geometry,d=e.get(c,h);if(r.get(d)!==u&&(e.update(d),r.set(d,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let p=c.skeleton;r.get(p)!==u&&(p.update(),r.set(p,u))}return d}function a(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:o,dispose:a}}var e1={[_h]:"LINEAR_TONE_MAPPING",[yh]:"REINHARD_TONE_MAPPING",[bh]:"CINEON_TONE_MAPPING",[Mh]:"ACES_FILMIC_TONE_MAPPING",[wh]:"AGX_TONE_MAPPING",[Eh]:"NEUTRAL_TONE_MAPPING",[Sh]:"CUSTOM_TONE_MAPPING"};function t1(i,e,t,n,s,r){let o=new It(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,u=new Zt;u.setAttribute("position",new Bt([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Bt([0,2,0,0,2,0],2));let h=new Ol({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new St(u,h),p=new Ri(-1,1,1,-1,0,1),x=null,y=null,m=!1,g,b=null,T=[],M=!1,S=performance.now();this.setSize=function(v,f){o.setSize(v,f),a!==null&&a.setSize(v,f),l!==null&&l.setSize(v,f);for(let _=0;_<T.length;_++){let R=T[_];R.setSize&&R.setSize(v,f)}},this.setEffects=function(v){T=v,M=T.length>0&&T[0].isRenderPass===!0;let f=o.width,_=o.height;T.length>0&&a===null&&(a=new It(f,_,{type:$t,depthBuffer:!1,stencilBuffer:!1}),l=new It(f,_,{type:$t,depthBuffer:!1,stencilBuffer:!1}));let R=s===!0&&T.some(A=>A.needsDepthTexture===!0);R!==(o.depthTexture!==null)&&(R===!0&&c===null&&(c=new ti(f,_),r===!0&&(c.format=Pi,c.type=Xs)),o.dispose(),o.depthTexture=R?c:null,o.resolveDepthBuffer=R,o.storeMultisampledDepthBuffer=R);for(let A=0;A<T.length;A++){let L=T[A];L.setSize&&L.setSize(f,_),R&&L.needsDepthTexture===!0&&L.setDepthTexture&&L.setDepthTexture(c)}},this.begin=function(v,f){if(m||v.toneMapping===Ii&&T.length===0)return!1;if(b=f,f!==null){let _=f.width,R=f.height;(o.width!==_||o.height!==R)&&this.setSize(_,R)}return M===!1&&v.setRenderTarget(o),g=v.toneMapping,v.toneMapping=Ii,!0},this.hasRenderPass=function(){return M},this.end=function(v){v.toneMapping=g,m=!0;let f=performance.now(),_=(f-S)/1e3;S=f;let R=o,A=a;for(let L=0;L<T.length;L++){let D=T[L];D.enabled!==!1&&(D.render(v,A,R,_),D.needsSwap!==!1&&(R=A,A=A===a?l:a))}if(x!==v.outputColorSpace||y!==v.toneMapping){x=v.outputColorSpace,y=v.toneMapping,h.defines={},it.getTransfer(x)===mt&&(h.defines.SRGB_TRANSFER="");let L=e1[y];L&&(h.defines[L]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=R.texture,v.setRenderTarget(b),v.render(d,p),b=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u.dispose(),h.dispose()}}var Am=new hn,Rm=new ti(1,1),Cm=new Bo(1),Im=new No,Pm=new Dl,Lm=new Oo,om=[],am=[],lm=new Float32Array(16),cm=new Float32Array(9),um=new Float32Array(4);function Zr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=om[s];if(r===void 0&&(r=new Float32Array(s),om[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function Kt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Jt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Vc(i,e){let t=am[e];t===void 0&&(t=new Int32Array(e),am[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function n1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function i1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Kt(t,e))return;i.uniform2fv(this.addr,e),Jt(t,e)}}function s1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Kt(t,e))return;i.uniform3fv(this.addr,e),Jt(t,e)}}function r1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Kt(t,e))return;i.uniform4fv(this.addr,e),Jt(t,e)}}function o1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Kt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Jt(t,e)}else{if(Kt(t,n))return;um.set(n),i.uniformMatrix2fv(this.addr,!1,um),Jt(t,n)}}function a1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Kt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Jt(t,e)}else{if(Kt(t,n))return;cm.set(n),i.uniformMatrix3fv(this.addr,!1,cm),Jt(t,n)}}function l1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Kt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Jt(t,e)}else{if(Kt(t,n))return;lm.set(n),i.uniformMatrix4fv(this.addr,!1,lm),Jt(t,n)}}function c1(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function u1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Kt(t,e))return;i.uniform2iv(this.addr,e),Jt(t,e)}}function h1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Kt(t,e))return;i.uniform3iv(this.addr,e),Jt(t,e)}}function d1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Kt(t,e))return;i.uniform4iv(this.addr,e),Jt(t,e)}}function f1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function p1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Kt(t,e))return;i.uniform2uiv(this.addr,e),Jt(t,e)}}function m1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Kt(t,e))return;i.uniform3uiv(this.addr,e),Jt(t,e)}}function g1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Kt(t,e))return;i.uniform4uiv(this.addr,e),Jt(t,e)}}function Gc(i){return i.version===0&&(i.compareFunction=Oh,i.needsUpdate=!0),i}function x1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Gc(Rm):r=Am,t.setTexture2D(e||r,s)}function v1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Pm,s)}function _1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Gc(Cm):r=Lm,t.setTextureCube(e||r,s)}function y1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Im,s)}function b1(i){switch(i){case 5126:return n1;case 35664:return i1;case 35665:return s1;case 35666:return r1;case 35674:return o1;case 35675:return a1;case 35676:return l1;case 5124:case 35670:return c1;case 35667:case 35671:return u1;case 35668:case 35672:return h1;case 35669:case 35673:return d1;case 5125:return f1;case 36294:return p1;case 36295:return m1;case 36296:return g1;case 35678:case 36198:case 36298:case 36306:case 35682:return x1;case 35679:case 36299:case 36307:return v1;case 35680:case 36300:case 36308:case 36293:return _1;case 36289:case 36303:case 36311:case 36292:return y1}}function M1(i,e){i.uniform1fv(this.addr,e)}function S1(i,e){let t=Zr(e,this.size,2);i.uniform2fv(this.addr,t)}function w1(i,e){let t=Zr(e,this.size,3);i.uniform3fv(this.addr,t)}function E1(i,e){let t=Zr(e,this.size,4);i.uniform4fv(this.addr,t)}function T1(i,e){let t=Zr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function A1(i,e){let t=Zr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function R1(i,e){let t=Zr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function C1(i,e){i.uniform1iv(this.addr,e)}function I1(i,e){i.uniform2iv(this.addr,e)}function P1(i,e){i.uniform3iv(this.addr,e)}function L1(i,e){i.uniform4iv(this.addr,e)}function D1(i,e){i.uniform1uiv(this.addr,e)}function N1(i,e){i.uniform2uiv(this.addr,e)}function U1(i,e){i.uniform3uiv(this.addr,e)}function F1(i,e){i.uniform4uiv(this.addr,e)}function O1(i,e,t){let n=this.cache,s=e.length,r=Vc(t,s);Kt(n,r)||(i.uniform1iv(this.addr,r),Jt(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=Gc(Rm):o=Am;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function B1(i,e,t){let n=this.cache,s=e.length,r=Vc(t,s);Kt(n,r)||(i.uniform1iv(this.addr,r),Jt(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Pm,r[o])}function z1(i,e,t){let n=this.cache,s=e.length,r=Vc(t,s);Kt(n,r)||(i.uniform1iv(this.addr,r),Jt(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Gc(Cm):o=Lm;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function k1(i,e,t){let n=this.cache,s=e.length,r=Vc(t,s);Kt(n,r)||(i.uniform1iv(this.addr,r),Jt(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Im,r[o])}function H1(i){switch(i){case 5126:return M1;case 35664:return S1;case 35665:return w1;case 35666:return E1;case 35674:return T1;case 35675:return A1;case 35676:return R1;case 5124:case 35670:return C1;case 35667:case 35671:return I1;case 35668:case 35672:return P1;case 35669:case 35673:return L1;case 5125:return D1;case 36294:return N1;case 36295:return U1;case 36296:return F1;case 35678:case 36198:case 36298:case 36306:case 35682:return O1;case 35679:case 36299:case 36307:return B1;case 35680:case 36300:case 36308:case 36293:return z1;case 36289:case 36303:case 36311:case 36292:return k1}}var Zh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=b1(t.type)}},$h=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=H1(t.type)}},Kh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},qh=/(\w+)(\])?(\[|\.)?/g;function hm(i,e){i.seq.push(e),i.map[e.id]=e}function V1(i,e,t){let n=i.name,s=n.length;for(qh.lastIndex=0;;){let r=qh.exec(n),o=qh.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){hm(t,c===void 0?new Zh(a,i,e):new $h(a,i,e));break}else{let h=t.map[a];h===void 0&&(h=new Kh(a),hm(t,h)),t=h}}}var Xr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);V1(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function dm(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var G1=37297,W1=0;function q1(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var fm=new Fe;function X1(i){it._getMatrix(fm,it.workingColorSpace,i);let e=`mat3( ${fm.elements.map(t=>t.toFixed(4))} )`;switch(it.getTransfer(i)){case Po:return[e,"LinearTransferOETF"];case mt:return[e,"sRGBTransferOETF"];default:return Ge("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function pm(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+q1(i.getShaderSource(e),a)}else return r}function Y1(i,e){let t=X1(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Z1={[_h]:"Linear",[yh]:"Reinhard",[bh]:"Cineon",[Mh]:"ACESFilmic",[wh]:"AgX",[Eh]:"Neutral",[Sh]:"Custom"};function $1(i,e){let t=Z1[e];return t===void 0?(Ge("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Oc=new F;function K1(){it.getLuminanceCoefficients(Oc);let i=Oc.x.toFixed(4),e=Oc.y.toFixed(4),t=Oc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function J1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ra).join(`
`)}function j1(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Q1(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function ra(i){return i!==""}function mm(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function gm(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var eb=/^[ \t]*#include +<([\w\d./]+)>/gm;function Jh(i){return i.replace(eb,tb)}function tb(i,e){let t=$e[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Jh(t)}var nb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function xm(i){return i.replace(nb,ib)}function ib(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function vm(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var sb={[Xo]:"SHADOWMAP_TYPE_PCF",[Vr]:"SHADOWMAP_TYPE_VSM"};function rb(i){return sb[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var ob={[ms]:"ENVMAP_MODE_REFRACTION"};function ab(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":ob[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var lb={[vh]:"ENVMAP_BLENDING_MULTIPLY",[Fp]:"ENVMAP_BLENDING_MIX",[Op]:"ENVMAP_BLENDING_ADD"};function cb(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":lb[i.combine]||"ENVMAP_BLENDING_NONE"}function ub(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=rb(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=ab(t),h=cb(t),d=J1(t),p=j1(r),x=s.createProgram(),y,m,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(ra).join(`
`),y.length>0&&(y+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(ra).join(`
`),m.length>0&&(m+=`
`)):(y=[vm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ra).join(`
`),m=[vm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ii?"#define TONE_MAPPING":"",t.toneMapping!==Ii?$e.tonemapping_pars_fragment:"",t.toneMapping!==Ii?$1("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",$e.colorspace_pars_fragment,Y1("linearToOutputTexel",t.outputColorSpace),K1(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ra).join(`
`)),o=Jh(o),o=mm(o,t),o=gm(o,t),a=Jh(a),a=mm(a,t),a=gm(a,t),o=xm(o),a=xm(a),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,y=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,m=["#define varying in",t.glslVersion===kh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===kh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let b=g+y+o,T=g+m+a,M=dm(s,s.VERTEX_SHADER,b),S=dm(s,s.FRAGMENT_SHADER,T);s.attachShader(x,M),s.attachShader(x,S),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function v(A){if(i.debug.checkShaderErrors){let L=s.getProgramInfoLog(x)||"",D=s.getShaderInfoLog(M)||"",C=s.getShaderInfoLog(S)||"",P=L.trim(),U=D.trim(),O=C.trim(),V=!0,z=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(V=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,M,S);else{let k=pm(s,M,"vertex"),H=pm(s,S,"fragment");Ue("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+P+`
`+k+`
`+H)}else P!==""?Ge("WebGLProgram: Program Info Log:",P):(U===""||O==="")&&(z=!1);z&&(A.diagnostics={runnable:V,programLog:P,vertexShader:{log:U,prefix:y},fragmentShader:{log:O,prefix:m}})}s.deleteShader(M),s.deleteShader(S),f=new Xr(s,x),_=Q1(s,x)}let f;this.getUniforms=function(){return f===void 0&&v(this),f};let _;this.getAttributes=function(){return _===void 0&&v(this),_};let R=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=s.getProgramParameter(x,G1)),R},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=W1++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=M,this.fragmentShader=S,this}var hb=0,jh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Qh(e),t.set(e,n)),n}},Qh=class{constructor(e){this.id=hb++,this.code=e,this.usedTimes=0}};function db(i){return i===Li||i===ta||i===na}function fb(i,e,t,n,s,r){let o=new Nr,a=new jh,l=new Set,c=[],u=new Map,h=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(f){return l.add(f),f===0?"uv":`uv${f}`}function x(f,_,R,A,L,D){let C=A.fog,P=L.geometry,U=f.isMeshStandardMaterial||f.isMeshLambertMaterial||f.isMeshPhongMaterial?A.environment:null,O=f.isMeshStandardMaterial||f.isMeshLambertMaterial&&!f.envMap||f.isMeshPhongMaterial&&!f.envMap,V=e.get(f.envMap||U,O),z=d[f.type],k=n.precision;f.precision!==null&&(k=n.getMaxPrecision(f.precision),k!==f.precision&&Ge("WebGLProgram.getParameters:",f.precision,"not supported, using",k,"instead."));let H=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,$=H!==void 0?H.length:0,ee=0;P.morphAttributes.position!==void 0&&(ee=1),P.morphAttributes.normal!==void 0&&(ee=2),P.morphAttributes.color!==void 0&&(ee=3);let de,W,Q,oe;if(z){let ye=Ni[z];de=ye.vertexShader,W=ye.fragmentShader}else{de=f.vertexShader,W=f.fragmentShader;let ye=a.getVertexShaderStage(f),Ze=a.getFragmentShaderStage(f);a.update(f,ye,Ze),Q=ye.id,oe=Ze.id}let xe=i.getRenderTarget(),ae=i.state.buffers.depth.getReversed(),Se=L.isInstancedMesh===!0,tt=L.isBatchedMesh===!0,Le=!!f.map,et=!!f.matcap,ft=!!V,Xe=ft&&V.isPMREMTexture===!0,kt=!!f.aoMap,yt=!!f.lightMap,qt=!!f.bumpMap&&f.wireframe===!1,At=!!f.normalMap,qn=!!f.displacementMap,nn=!!f.emissiveMap,An=!!f.metalnessMap,Fn=!!f.roughnessMap,On=f.anisotropy>0,G=f.clearcoat>0,Bn=f.diffuseRoughness>0,Rt=f.dispersion>0,Ct=f.retroreflectivity>0,fe=f.iridescence>0,Xt=f.sheen>0,Oe=f.transmission>0,qe=On&&!!f.anisotropyMap,I=G&&!!f.clearcoatMap,w=G&&!!f.clearcoatNormalMap,q=G&&!!f.clearcoatRoughnessMap,ie=Bn&&!!f.diffuseRoughnessMap,te=fe&&!!f.iridescenceMap,ue=fe&&!!f.iridescenceThicknessMap,pe=Xt&&!!f.sheenColorMap,J=Xt&&!!f.sheenRoughnessMap,j=!!f.specularMap,he=!!f.specularColorMap,Ee=!!f.specularIntensityMap,N=Oe&&!!f.transmissionMap,K=Oe&&!!f.thicknessMap,se=!!f.gradientMap,le=!!f.alphaMap,ve=f.alphaTest>0,_e=!!f.alphaHash,Be=!!f.extensions,re=Ii;f.toneMapped&&(xe===null||xe.isXRRenderTarget===!0)&&(re=i.toneMapping);let Ye=Xe?V.isCompressedCubeTexture?V.image[0].mipmaps:V.mipmaps:null,Ie={shaderID:z,shaderType:f.type,shaderName:f.name,vertexShader:de,fragmentShader:W,defines:f.defines,customVertexShaderID:Q,customFragmentShaderID:oe,isRawShaderMaterial:f.isRawShaderMaterial===!0,glslVersion:f.glslVersion,precision:k,batching:tt,batchingColor:tt&&L._colorsTexture!==null,instancing:Se,instancingColor:Se&&L.instanceColor!==null,instancingMorph:Se&&L.morphTexture!==null,outputColorSpace:xe===null?i.outputColorSpace:xe.isXRRenderTarget===!0?xe.texture.colorSpace:it.workingColorSpace,alphaToCoverage:!!f.alphaToCoverage,map:Le,matcap:et,envMap:ft,envMapMode:ft&&V.mapping,envMapPMREM:Xe,envMapMaxLod:Xe?Ye.length-1:null,envMapSize:Xe?Ye[0].width:null,aoMap:kt,lightMap:yt,bumpMap:qt,normalMap:At,displacementMap:qn,emissiveMap:nn,normalMapObjectSpace:At&&f.normalMapType===kp,normalMapTangentSpace:At&&f.normalMapType===Nh,packedNormalMap:At&&f.normalMapType===Nh&&db(f.normalMap.format),metalnessMap:An,roughnessMap:Fn,anisotropy:On,anisotropyMap:qe,clearcoat:G,clearcoatMap:I,clearcoatNormalMap:w,clearcoatRoughnessMap:q,diffuseRoughness:Bn,diffuseRoughnessMap:ie,dispersion:Rt,retroreflection:Ct,iridescence:fe,iridescenceMap:te,iridescenceThicknessMap:ue,sheen:Xt,sheenColorMap:pe,sheenRoughnessMap:J,specularMap:j,specularColorMap:he,specularIntensityMap:Ee,transmission:Oe,transmissionMap:N,thicknessMap:K,gradientMap:se,opaque:f.transparent===!1&&f.blending===Gr&&f.alphaToCoverage===!1,alphaMap:le,alphaTest:ve,alphaHash:_e,combine:f.combine,mapUv:Le&&p(f.map.channel),aoMapUv:kt&&p(f.aoMap.channel),lightMapUv:yt&&p(f.lightMap.channel),bumpMapUv:qt&&p(f.bumpMap.channel),normalMapUv:At&&p(f.normalMap.channel),displacementMapUv:qn&&p(f.displacementMap.channel),emissiveMapUv:nn&&p(f.emissiveMap.channel),metalnessMapUv:An&&p(f.metalnessMap.channel),roughnessMapUv:Fn&&p(f.roughnessMap.channel),anisotropyMapUv:qe&&p(f.anisotropyMap.channel),clearcoatMapUv:I&&p(f.clearcoatMap.channel),clearcoatNormalMapUv:w&&p(f.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:q&&p(f.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ie&&p(f.diffuseRoughnessMap.channel),iridescenceMapUv:te&&p(f.iridescenceMap.channel),iridescenceThicknessMapUv:ue&&p(f.iridescenceThicknessMap.channel),sheenColorMapUv:pe&&p(f.sheenColorMap.channel),sheenRoughnessMapUv:J&&p(f.sheenRoughnessMap.channel),specularMapUv:j&&p(f.specularMap.channel),specularColorMapUv:he&&p(f.specularColorMap.channel),specularIntensityMapUv:Ee&&p(f.specularIntensityMap.channel),transmissionMapUv:N&&p(f.transmissionMap.channel),thicknessMapUv:K&&p(f.thicknessMap.channel),alphaMapUv:le&&p(f.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(At||On),vertexNormals:!!P.attributes.normal,vertexColors:f.vertexColors,vertexAlphas:f.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!P.attributes.uv&&(Le||le),fog:!!C,useFog:f.fog===!0,fogExp2:!!C&&C.isFogExp2,flatShading:f.wireframe===!1&&(f.flatShading===!0||P.attributes.normal===void 0&&At===!1&&(f.isMeshLambertMaterial||f.isMeshPhongMaterial||f.isMeshStandardMaterial||f.isMeshPhysicalMaterial)),sizeAttenuation:f.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:ae,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:P.attributes.position!==void 0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:$,morphTextureStride:ee,numSunLights:_.sun.length,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numSunLightShadows:_.sunShadowMap.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbeGrids:D.filter(ye=>ye.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:f.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:re,decodeVideoTexture:Le&&f.map.isVideoTexture===!0&&it.getTransfer(f.map.colorSpace)===mt,decodeVideoTextureEmissive:nn&&f.emissiveMap.isVideoTexture===!0&&it.getTransfer(f.emissiveMap.colorSpace)===mt,premultipliedAlpha:f.premultipliedAlpha,doubleSided:f.side===Ci,flipSided:f.side===_n,useDepthPacking:f.depthPacking>=0,depthPacking:f.depthPacking||0,index0AttributeName:f.index0AttributeName,extensionClipCullDistance:Be&&f.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Be&&f.extensions.multiDraw===!0||tt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:f.customProgramCacheKey()};return Ie.vertexUv1s=l.has(1),Ie.vertexUv2s=l.has(2),Ie.vertexUv3s=l.has(3),l.clear(),Ie}function y(f){let _=[];if(f.shaderID?_.push(f.shaderID):(_.push(f.customVertexShaderID),_.push(f.customFragmentShaderID)),f.defines!==void 0)for(let R in f.defines)_.push(R),_.push(f.defines[R]);return f.isRawShaderMaterial===!1&&(m(_,f),g(_,f)),_.push(f.customProgramCacheKey),_.join()}function m(f,_){f.push(_.precision),f.push(_.outputColorSpace),f.push(_.envMapMode),f.push(_.envMapPMREM),f.push(_.envMapMaxLod),f.push(_.envMapSize),f.push(_.mapUv),f.push(_.alphaMapUv),f.push(_.lightMapUv),f.push(_.aoMapUv),f.push(_.bumpMapUv),f.push(_.normalMapUv),f.push(_.displacementMapUv),f.push(_.emissiveMapUv),f.push(_.metalnessMapUv),f.push(_.roughnessMapUv),f.push(_.anisotropyMapUv),f.push(_.clearcoatMapUv),f.push(_.clearcoatNormalMapUv),f.push(_.clearcoatRoughnessMapUv),f.push(_.diffuseRoughnessMapUv),f.push(_.iridescenceMapUv),f.push(_.iridescenceThicknessMapUv),f.push(_.sheenColorMapUv),f.push(_.sheenRoughnessMapUv),f.push(_.specularMapUv),f.push(_.specularColorMapUv),f.push(_.specularIntensityMapUv),f.push(_.transmissionMapUv),f.push(_.thicknessMapUv),f.push(_.combine),f.push(_.fogExp2),f.push(_.sizeAttenuation),f.push(_.morphTargetsCount),f.push(_.numSunLights),f.push(_.numDirLights),f.push(_.numPointLights),f.push(_.numSpotLights),f.push(_.numSpotLightMaps),f.push(_.numHemiLights),f.push(_.numRectAreaLights),f.push(_.numSunLightShadows),f.push(_.numDirLightShadows),f.push(_.numPointLightShadows),f.push(_.numSpotLightShadows),f.push(_.numSpotLightShadowsWithMaps),f.push(_.numLightProbeGrids),f.push(_.shadowMapType),f.push(_.toneMapping),f.push(_.numClippingPlanes),f.push(_.numClipIntersection),f.push(_.depthPacking)}function g(f,_){o.disableAll(),_.instancing&&o.enable(0),_.instancingColor&&o.enable(1),_.instancingMorph&&o.enable(2),_.matcap&&o.enable(3),_.envMap&&o.enable(4),_.normalMapObjectSpace&&o.enable(5),_.normalMapTangentSpace&&o.enable(6),_.clearcoat&&o.enable(7),_.iridescence&&o.enable(8),_.alphaTest&&o.enable(9),_.vertexColors&&o.enable(10),_.vertexAlphas&&o.enable(11),_.vertexUv1s&&o.enable(12),_.vertexUv2s&&o.enable(13),_.vertexUv3s&&o.enable(14),_.vertexTangents&&o.enable(15),_.anisotropy&&o.enable(16),_.alphaHash&&o.enable(17),_.batching&&o.enable(18),_.dispersion&&o.enable(19),_.retroreflection&&o.enable(24),_.diffuseRoughness&&o.enable(25),_.batchingColor&&o.enable(20),_.gradientMap&&o.enable(21),_.packedNormalMap&&o.enable(22),_.vertexNormals&&o.enable(23),f.push(o.mask),o.disableAll(),_.fog&&o.enable(0),_.useFog&&o.enable(1),_.flatShading&&o.enable(2),_.logarithmicDepthBuffer&&o.enable(3),_.reversedDepthBuffer&&o.enable(4),_.skinning&&o.enable(5),_.morphTargets&&o.enable(6),_.morphNormals&&o.enable(7),_.morphColors&&o.enable(8),_.premultipliedAlpha&&o.enable(9),_.shadowMapEnabled&&o.enable(10),_.doubleSided&&o.enable(11),_.flipSided&&o.enable(12),_.useDepthPacking&&o.enable(13),_.dithering&&o.enable(14),_.transmission&&o.enable(15),_.sheen&&o.enable(16),_.opaque&&o.enable(17),_.pointsUvs&&o.enable(18),_.decodeVideoTexture&&o.enable(19),_.decodeVideoTextureEmissive&&o.enable(20),_.alphaToCoverage&&o.enable(21),_.numLightProbeGrids>0&&o.enable(22),_.hasPositionAttribute&&o.enable(23),f.push(o.mask)}function b(f){let _=d[f.type],R;if(_){let A=Ni[_];R=ia.clone(A.uniforms)}else R=f.uniforms;return R}function T(f,_){let R=u.get(_);return R!==void 0?++R.usedTimes:(R=new ub(i,_,f,s),c.push(R),u.set(_,R)),R}function M(f){if(--f.usedTimes===0){let _=c.indexOf(f);c[_]=c[c.length-1],c.pop(),u.delete(f.cacheKey),f.destroy()}}function S(f){a.remove(f)}function v(){a.dispose()}return{getParameters:x,getProgramCacheKey:y,getUniforms:b,acquireProgram:T,releaseProgram:M,releaseShaderCache:S,programs:c,dispose:v}}function pb(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function mb(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function _m(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function ym(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(d){let p=0;return d.isInstancedMesh&&(p+=2),d.isSkinnedMesh&&(p+=1),p}function a(d,p,x,y,m,g){let b=i[e];return b===void 0?(b={id:d.id,object:d,geometry:p,material:x,materialVariant:o(d),groupOrder:y,renderOrder:d.renderOrder,z:m,group:g},i[e]=b):(b.id=d.id,b.object=d,b.geometry=p,b.material=x,b.materialVariant=o(d),b.groupOrder=y,b.renderOrder=d.renderOrder,b.z=m,b.group=g),e++,b}function l(d,p,x,y,m,g,b){b.reversedDepth===!0&&(m=-m);let T=a(d,p,x,y,m,g);x.transmission>0?n.push(T):x.transparent===!0?s.push(T):t.push(T)}function c(d,p,x,y,m,g){let b=a(d,p,x,y,m,g);x.transmission>0?n.unshift(b):x.transparent===!0?s.unshift(b):t.unshift(b)}function u(d,p){t.length>1&&t.sort(d||mb),n.length>1&&n.sort(p||_m),s.length>1&&s.sort(p||_m)}function h(){for(let d=e,p=i.length;d<p;d++){let x=i[d];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:h,sort:u}}function gb(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new ym,i.set(n,[o])):s>=r.length?(o=new ym,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function xb(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new F,color:new Je};break;case"SpotLight":t={position:new F,direction:new F,color:new Je,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new F,color:new Je,distance:0,decay:0};break;case"HemisphereLight":t={direction:new F,skyColor:new Je,groundColor:new Je};break;case"RectAreaLight":t={color:new Je,position:new F,halfWidth:new F,halfHeight:new F};break}return i[e.id]=t,t}}}function vb(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new De};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new De};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new De,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var _b=0;function yb(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function bb(i){let e=new xb,t=vb(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new F,r=new ct,o=new ct;function a(c){let u=0,h=0,d=0,p=0,x=0,y=0,m=0,g=0,b=0,T=0,M=0,S=0,v=0,f=0,_=0,R=0;c.sort(yb);for(let L=0,D=c.length;L<D;L++){let C=c[L],P=C.color,U=C.intensity,O=C.distance,V=null;if(C.shadow&&C.shadow.map&&(C.shadow.map.texture.format===Li?V=C.shadow.map.texture:V=C.shadow.map.depthTexture||C.shadow.map.texture),C.isAmbientLight)u+=P.r*U,h+=P.g*U,d+=P.b*U;else if(C.isSunLight){let z=e.get(C);if(z.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let k=C.shadow,H=t.get(C);H.shadowIntensity=k.intensity,H.shadowBias=k.bias,H.shadowNormalBias=k.normalBias,H.shadowRadius=k.radius,H.shadowMapSize.copy(k.mapSize).multiply(k.getFrameExtents()),n.sunShadow[x]=H,n.sunShadowMap[x]=V;let $=k.getViewportCount();for(let ee=0;ee<$;ee++)n.sunShadowMatrix[y+ee]=k.getMatrix(ee),n.sunShadowCascade[y+ee]=k._cascadeData[ee];y+=$,x++}n.sun[p]=z,p++}else if(C.isDirectionalLight){let z=e.get(C);if(z.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let k=C.shadow,H=t.get(C);H.shadowIntensity=k.intensity,H.shadowBias=k.bias,H.shadowNormalBias=k.normalBias,H.shadowRadius=k.radius,H.shadowMapSize=k.mapSize,n.directionalShadow[m]=H,n.directionalShadowMap[m]=V,n.directionalShadowMatrix[m]=C.shadow.matrix,S++}n.directional[m]=z,m++}else if(C.isSpotLight){let z=e.get(C);z.position.setFromMatrixPosition(C.matrixWorld),z.color.copy(P).multiplyScalar(U),z.distance=O,z.coneCos=Math.cos(C.angle),z.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),z.decay=C.decay,n.spot[b]=z;let k=C.shadow;if(C.map&&(n.spotLightMap[_]=C.map,_++,k.updateMatrices(C),C.castShadow&&R++),n.spotLightMatrix[b]=k.matrix,C.castShadow){let H=t.get(C);H.shadowIntensity=k.intensity,H.shadowBias=k.bias,H.shadowNormalBias=k.normalBias,H.shadowRadius=k.radius,H.shadowMapSize=k.mapSize,n.spotShadow[b]=H,n.spotShadowMap[b]=V,f++}b++}else if(C.isRectAreaLight){let z=e.get(C);z.color.copy(P).multiplyScalar(U),z.halfWidth.set(C.width*.5,0,0),z.halfHeight.set(0,C.height*.5,0),n.rectArea[T]=z,T++}else if(C.isPointLight){let z=e.get(C);if(z.color.copy(C.color).multiplyScalar(C.intensity),z.distance=C.distance,z.decay=C.decay,C.castShadow){let k=C.shadow,H=t.get(C);H.shadowIntensity=k.intensity,H.shadowBias=k.bias,H.shadowNormalBias=k.normalBias,H.shadowRadius=k.radius,H.shadowMapSize=k.mapSize,H.shadowCameraNear=k.camera.near,H.shadowCameraFar=k.camera.far,n.pointShadow[g]=H,n.pointShadowMap[g]=V,n.pointShadowMatrix[g]=C.shadow.matrix,v++}n.point[g]=z,g++}else if(C.isHemisphereLight){let z=e.get(C);z.skyColor.copy(C.color).multiplyScalar(U),z.groundColor.copy(C.groundColor).multiplyScalar(U),n.hemi[M]=z,M++}}T>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=be.LTC_FLOAT_1,n.rectAreaLTC2=be.LTC_FLOAT_2):(n.rectAreaLTC1=be.LTC_HALF_1,n.rectAreaLTC2=be.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=d;let A=n.hash;(A.sunLength!==p||A.directionalLength!==m||A.pointLength!==g||A.spotLength!==b||A.rectAreaLength!==T||A.hemiLength!==M||A.numSunShadows!==x||A.numDirectionalShadows!==S||A.numPointShadows!==v||A.numSpotShadows!==f||A.numSpotMaps!==_)&&(n.sun.length=p,n.directional.length=m,n.spot.length=b,n.rectArea.length=T,n.point.length=g,n.hemi.length=M,n.sunShadow.length=x,n.sunShadowMap.length=x,n.sunShadowMatrix.length=y,n.sunShadowCascade.length=y,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.directionalShadowMatrix.length=S,n.pointShadow.length=v,n.pointShadowMap.length=v,n.pointShadowMatrix.length=v,n.spotShadow.length=f,n.spotShadowMap.length=f,n.spotLightMatrix.length=f+_-R,n.spotLightMap.length=_,n.numSpotLightShadowsWithMaps=R,A.sunLength=p,A.directionalLength=m,A.pointLength=g,A.spotLength=b,A.rectAreaLength=T,A.hemiLength=M,A.numSunShadows=x,A.numDirectionalShadows=S,A.numPointShadows=v,A.numSpotShadows=f,A.numSpotMaps=_,n.version=_b++)}function l(c,u){let h=0,d=0,p=0,x=0,y=0,m=0,g=u.matrixWorldInverse;for(let b=0,T=c.length;b<T;b++){let M=c[b];if(M.isSunLight){let S=n.sun[h];S.direction.setFromMatrixPosition(M.matrixWorld),S.direction.transformDirection(g),h++}else if(M.isDirectionalLight){let S=n.directional[d];S.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(g),d++}else if(M.isSpotLight){let S=n.spot[x];S.position.setFromMatrixPosition(M.matrixWorld),S.position.applyMatrix4(g),S.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(g),x++}else if(M.isRectAreaLight){let S=n.rectArea[y];S.position.setFromMatrixPosition(M.matrixWorld),S.position.applyMatrix4(g),o.identity(),r.copy(M.matrixWorld),r.premultiply(g),o.extractRotation(r),S.halfWidth.set(M.width*.5,0,0),S.halfHeight.set(0,M.height*.5,0),S.halfWidth.applyMatrix4(o),S.halfHeight.applyMatrix4(o),y++}else if(M.isPointLight){let S=n.point[p];S.position.setFromMatrixPosition(M.matrixWorld),S.position.applyMatrix4(g),p++}else if(M.isHemisphereLight){let S=n.hemi[m];S.direction.setFromMatrixPosition(M.matrixWorld),S.direction.transformDirection(g),m++}}}return{setup:a,setupView:l,state:n}}function bm(i){let e=new bb(i),t=[],n=[],s=[];function r(h){u.camera=h,t.length=0,n.length=0,s.length=0}function o(h){h.isLightProbeGrid?s.push(h):t.push(h)}function a(h){n.push(h)}function l(){e.setup(t),s.sort((h,d)=>h.priority-d.priority||h.id-d.id)}function c(h){e.setupView(t,h)}let u={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function Mb(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new bm(i),e.set(s,[a])):r>=o.length?(a=new bm(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var Sb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,wb=`uniform sampler2D shadow_pass;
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
}`,Eb=[new F(1,0,0),new F(-1,0,0),new F(0,1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1)],Tb=[new F(0,-1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1),new F(0,-1,0),new F(0,-1,0)],Mm=new ct,sa=new F,Xh=new F;function Ab(i,e,t){let n=new Hs,s=new De,r=new De,o=new ut,a=new Bl,l=new zl,c={},u=t.maxTextureSize,h={[ps]:_n,[_n]:ps,[Ci]:Ci},d=new rt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new De},radius:{value:4}},vertexShader:Sb,fragmentShader:wb}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let x=new Zt;x.setAttribute("position",new Dt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new St(x,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Xo;let g=this.type;this.render=function(v,f,_){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||v.length===0)return;this.type===_p&&(Ge("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Xo);let R=i.getRenderTarget(),A=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),D=i.state;D.setBlending(Xi),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let C=g!==this.type;C&&f.traverse(function(P){P.material&&(Array.isArray(P.material)?P.material.forEach(U=>U.needsUpdate=!0):P.material.needsUpdate=!0)});for(let P=0,U=v.length;P<U;P++){let O=v[P],V=O.shadow;if(V===void 0){Ge("WebGLShadowMap:",O,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);let z=V.getFrameExtents();s.multiply(z),r.copy(V.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/z.x),s.x=r.x*z.x,V.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/z.y),s.y=r.y*z.y,V.mapSize.y=r.y));let k=i.state.buffers.depth.getReversed();if(V.camera._reversedDepth=k,V.map===null||C===!0){if(V.map!==null&&(V.map.depthTexture!==null&&(V.map.depthTexture.dispose(),V.map.depthTexture=null),V.map.dispose()),this.type===Vr){if(O.isPointLight){Ge("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}V.map=new It(s.x,s.y,{format:Li,type:$t,minFilter:Nt,magFilter:Nt,generateMipmaps:!1}),V.map.texture.name=O.name+".shadowMap",V.map.depthTexture=new ti(s.x,s.y,rn),V.map.depthTexture.name=O.name+".shadowMapDepth",V.map.depthTexture.format=Si,V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=gt,V.map.depthTexture.magFilter=gt}else O.isPointLight?(V.map=new oa(s.x),V.map.depthTexture=new Bo(s.x,Dn)):(V.map=new It(s.x,s.y),V.map.depthTexture=new ti(s.x,s.y,Dn)),V.map.depthTexture.name=O.name+".shadowMap",V.map.depthTexture.format=Si,this.type===Xo?(V.map.depthTexture.compareFunction=k?Fh:Uh,V.map.depthTexture.minFilter=Nt,V.map.depthTexture.magFilter=Nt):(V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=gt,V.map.depthTexture.magFilter=gt);V.camera.updateProjectionMatrix()}V.map.isWebGLCubeRenderTarget!==!0&&(V.map.width!==s.x||V.map.height!==s.y)&&V.map.setSize(s.x,s.y);let H=V.map.isWebGLCubeRenderTarget?6:V.getViewportCount();O.isPointLight!==!0&&V.updateMatrices(O,_);let $=(V.camera.layers.mask&4294967294)!==0?V.camera.layers:_.layers;for(let ee=0;ee<H;ee++){let de=V.getCamera(ee);if(O.isPointLight){let W=V.camera,Q=V.matrix,oe=O.distance||W.far;oe!==W.far&&(W.far=oe,W.updateProjectionMatrix()),sa.setFromMatrixPosition(O.matrixWorld),W.position.copy(sa),Xh.copy(W.position),Xh.add(Eb[ee]),W.up.copy(Tb[ee]),W.lookAt(Xh),W.updateMatrixWorld(),Q.makeTranslation(-sa.x,-sa.y,-sa.z),Mm.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),V._frustum.setFromProjectionMatrix(Mm,W.coordinateSystem,W.reversedDepth)}if(V.map.isWebGLCubeRenderTarget)i.setRenderTarget(V.map,ee),i.clear();else{ee===0&&(i.setRenderTarget(V.map),i.clear());let W=V.getViewport(ee);o.set(r.x*W.x,r.y*W.y,r.x*W.z,r.y*W.w),D.viewport(o)}n=V.getFrustum(ee),M(f,_,de,O,$,this.type)}V.isPointLightShadow!==!0&&this.type===Vr&&b(V,_),V.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(R,A,L)};function b(v,f){let _=e.update(y);d.defines.VSM_SAMPLES!==v.blurSamples&&(d.defines.VSM_SAMPLES=v.blurSamples,p.defines.VSM_SAMPLES=v.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),v.mapPass===null?v.mapPass=new It(s.x,s.y,{format:Li,type:$t}):(v.mapPass.width!==v.map.width||v.mapPass.height!==v.map.height)&&v.mapPass.setSize(v.map.width,v.map.height),d.uniforms.shadow_pass.value=v.map.depthTexture,d.uniforms.resolution.value.set(v.map.width,v.map.height),d.uniforms.radius.value=v.radius,i.setRenderTarget(v.mapPass),i.clear(),i.renderBufferDirect(f,null,_,d,y,null),p.uniforms.shadow_pass.value=v.mapPass.texture,p.uniforms.resolution.value.set(v.map.width,v.map.height),p.uniforms.radius.value=v.radius,i.setRenderTarget(v.map),i.clear(),i.renderBufferDirect(f,null,_,p,y,null)}function T(v,f,_,R){let A=null,L=_.isPointLight===!0?v.customDistanceMaterial:v.customDepthMaterial;if(L!==void 0)A=L;else if(A=_.isPointLight===!0?l:a,i.localClippingEnabled&&f.clipShadows===!0&&Array.isArray(f.clippingPlanes)&&f.clippingPlanes.length!==0||f.displacementMap&&f.displacementScale!==0||f.alphaMap&&f.alphaTest>0||f.map&&f.alphaTest>0||f.alphaToCoverage===!0){let D=A.uuid,C=f.uuid,P=c[D];P===void 0&&(P={},c[D]=P);let U=P[C];U===void 0&&(U=A.clone(),P[C]=U,f.addEventListener("dispose",S)),A=U}if(A.visible=f.visible,A.wireframe=f.wireframe,R===Vr?A.side=f.shadowSide!==null?f.shadowSide:f.side:A.side=f.shadowSide!==null?f.shadowSide:h[f.side],A.alphaMap=f.alphaMap,A.alphaTest=f.alphaToCoverage===!0?.5:f.alphaTest,A.map=f.map,A.clipShadows=f.clipShadows,A.clippingPlanes=f.clippingPlanes,A.clipIntersection=f.clipIntersection,A.displacementMap=f.displacementMap,A.displacementScale=f.displacementScale,A.displacementBias=f.displacementBias,A.wireframeLinewidth=f.wireframeLinewidth,A.linewidth=f.linewidth,_.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let D=i.properties.get(A);D.light=_}return A}function M(v,f,_,R,A,L){if(v.visible===!1)return;if(v.layers.test(A)&&(v.isMesh||v.isLine||v.isPoints)&&(v.castShadow||v.receiveShadow&&L===Vr)&&(!v.frustumCulled||v.intersectsFrustum(n))){v.modelViewMatrix.multiplyMatrices(_.matrixWorldInverse,v.matrixWorld);let P=e.update(v),U=v.material;if(Array.isArray(U)){let O=P.groups;for(let V=0,z=O.length;V<z;V++){let k=O[V],H=U[k.materialIndex];if(H&&H.visible){let $=T(v,H,R,L);v.onBeforeShadow(i,v,f,_,P,$,k),i.renderBufferDirect(_,null,P,$,v,k),v.onAfterShadow(i,v,f,_,P,$,k)}}}else if(U.visible){let O=T(v,U,R,L);v.onBeforeShadow(i,v,f,_,P,O,null),i.renderBufferDirect(_,null,P,O,v,null),v.onAfterShadow(i,v,f,_,P,O,null)}}let C=v.children;for(let P=0,U=C.length;P<U;P++)M(C[P],f,_,R,A,L)}function S(v){v.target.removeEventListener("dispose",S);for(let _ in c){let R=c[_],A=v.target.uuid;A in R&&(R[A].dispose(),delete R[A])}}}function Rb(i,e){function t(){let N=!1,K=new ut,se=null,le=new ut(0,0,0,0);return{setMask:function(ve){se!==ve&&!N&&(i.colorMask(ve,ve,ve,ve),se=ve)},setLocked:function(ve){N=ve},setClear:function(ve,_e,Be,re,Ye){Ye===!0&&(ve*=re,_e*=re,Be*=re),K.set(ve,_e,Be,re),le.equals(K)===!1&&(i.clearColor(ve,_e,Be,re),le.copy(K))},reset:function(){N=!1,se=null,le.set(-1,0,0,0)}}}function n(){let N=!1,K=!1,se=null,le=null,ve=null;return{setReversed:function(_e){if(K!==_e){let Be=e.get("EXT_clip_control");_e?Be.clipControlEXT(Be.LOWER_LEFT_EXT,Be.ZERO_TO_ONE_EXT):Be.clipControlEXT(Be.LOWER_LEFT_EXT,Be.NEGATIVE_ONE_TO_ONE_EXT),K=_e;let re=ve;ve=null,this.setClear(re)}},getReversed:function(){return K},setTest:function(_e){_e?ae(i.DEPTH_TEST):Se(i.DEPTH_TEST)},setMask:function(_e){se!==_e&&!N&&(i.depthMask(_e),se=_e)},setFunc:function(_e){if(K&&(_e=Kp[_e]),le!==_e){switch(_e){case bl:i.depthFunc(i.NEVER);break;case Ml:i.depthFunc(i.ALWAYS);break;case Sl:i.depthFunc(i.LESS);break;case Ir:i.depthFunc(i.LEQUAL);break;case wl:i.depthFunc(i.EQUAL);break;case El:i.depthFunc(i.GEQUAL);break;case Tl:i.depthFunc(i.GREATER);break;case Al:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}le=_e}},setLocked:function(_e){N=_e},setClear:function(_e){ve!==_e&&(ve=_e,K&&(_e=1-_e),i.clearDepth(_e))},reset:function(){N=!1,se=null,le=null,ve=null,K=!1}}}function s(){let N=!1,K=null,se=null,le=null,ve=null,_e=null,Be=null,re=null,Ye=null;return{setTest:function(Ie){N||(Ie?ae(i.STENCIL_TEST):Se(i.STENCIL_TEST))},setMask:function(Ie){K!==Ie&&!N&&(i.stencilMask(Ie),K=Ie)},setFunc:function(Ie,ye,Ze){(se!==Ie||le!==ye||ve!==Ze)&&(i.stencilFunc(Ie,ye,Ze),se=Ie,le=ye,ve=Ze)},setOp:function(Ie,ye,Ze){(_e!==Ie||Be!==ye||re!==Ze)&&(i.stencilOp(Ie,ye,Ze),_e=Ie,Be=ye,re=Ze)},setLocked:function(Ie){N=Ie},setClear:function(Ie){Ye!==Ie&&(i.clearStencil(Ie),Ye=Ie)},reset:function(){N=!1,K=null,se=null,le=null,ve=null,_e=null,Be=null,re=null,Ye=null}}}let r=new t,o=new n,a=new s,l={},c=new WeakMap,u={},h={},d={},p=new WeakMap,x=[],y=null,m=!1,g=null,b=null,T=null,M=null,S=null,v=null,f=null,_=new Je(0,0,0),R=0,A=!1,L=null,D=null,C=null,P=null,U=null,O=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,z=0,k=i.getParameter(i.VERSION);k.indexOf("WebGL")!==-1?(z=parseFloat(/^WebGL (\d)/.exec(k)[1]),V=z>=1):k.indexOf("OpenGL ES")!==-1&&(z=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),V=z>=2);let H=null,$={},ee=i.getParameter(i.SCISSOR_BOX),de=i.getParameter(i.VIEWPORT),W=new ut().fromArray(ee),Q=new ut().fromArray(de);function oe(N,K,se,le){let ve=new Uint8Array(4),_e=i.createTexture();i.bindTexture(N,_e),i.texParameteri(N,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(N,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Be=0;Be<se;Be++)N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY?i.texImage3D(K,0,i.RGBA,1,1,le,0,i.RGBA,i.UNSIGNED_BYTE,ve):i.texImage2D(K+Be,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ve);return _e}let xe={};xe[i.TEXTURE_2D]=oe(i.TEXTURE_2D,i.TEXTURE_2D,1),xe[i.TEXTURE_CUBE_MAP]=oe(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),xe[i.TEXTURE_2D_ARRAY]=oe(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),xe[i.TEXTURE_3D]=oe(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ae(i.DEPTH_TEST),o.setFunc(Ir),At(!1),qn(ph),ae(i.CULL_FACE),yt(Xi);function ae(N){u[N]!==!0&&(i.enable(N),u[N]=!0)}function Se(N){u[N]!==!1&&(i.disable(N),u[N]=!1)}function tt(N,K){return N===i.FRAMEBUFFER?d[i.DRAW_FRAMEBUFFER]===K&&d[i.READ_FRAMEBUFFER]===K?!1:(i.bindFramebuffer(i.FRAMEBUFFER,K),d[i.DRAW_FRAMEBUFFER]=K,d[i.READ_FRAMEBUFFER]=K,!0):d[N]===K?!1:(i.bindFramebuffer(N,K),d[N]=K,!0)}function Le(N){return N===i.FRAMEBUFFER&&(N=i.DRAW_FRAMEBUFFER),d[N]||null}function et(N,K){let se=x,le=!1;if(N){se=p.get(K),se===void 0&&(se=[],p.set(K,se));let ve=N.textures;if(se.length!==ve.length||se[0]!==i.COLOR_ATTACHMENT0){for(let _e=0,Be=ve.length;_e<Be;_e++)se[_e]=i.COLOR_ATTACHMENT0+_e;se.length=ve.length,le=!0}}else se[0]!==i.BACK&&(se[0]=i.BACK,le=!0);le&&i.drawBuffers(se)}function ft(N){return y!==N?(i.useProgram(N),y=N,!0):!1}let Xe={[Ws]:i.FUNC_ADD,[yp]:i.FUNC_SUBTRACT,[bp]:i.FUNC_REVERSE_SUBTRACT};Xe[Mp]=i.MIN,Xe[Sp]=i.MAX;let kt={[wp]:i.ZERO,[qs]:i.ONE,[Ep]:i.SRC_COLOR,[xh]:i.SRC_ALPHA,[Pp]:i.SRC_ALPHA_SATURATE,[Cp]:i.DST_COLOR,[Ap]:i.DST_ALPHA,[Tp]:i.ONE_MINUS_SRC_COLOR,[Zo]:i.ONE_MINUS_SRC_ALPHA,[Ip]:i.ONE_MINUS_DST_COLOR,[Rp]:i.ONE_MINUS_DST_ALPHA,[Lp]:i.CONSTANT_COLOR,[Dp]:i.ONE_MINUS_CONSTANT_COLOR,[Np]:i.CONSTANT_ALPHA,[Up]:i.ONE_MINUS_CONSTANT_ALPHA};function yt(N,K,se,le,ve,_e,Be,re,Ye,Ie){if(N===Xi){m===!0&&(Se(i.BLEND),m=!1);return}if(m===!1&&(ae(i.BLEND),m=!0),N!==Wr){if(N!==g||Ie!==A){if((b!==Ws||S!==Ws)&&(i.blendEquation(i.FUNC_ADD),b=Ws,S=Ws),Ie)switch(N){case Gr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Yo:i.blendFunc(i.ONE,i.ONE);break;case mh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case gh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ue("WebGLState: Invalid blending: ",N);break}else switch(N){case Gr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Yo:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case mh:Ue("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case gh:Ue("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ue("WebGLState: Invalid blending: ",N);break}T=null,M=null,v=null,f=null,_.set(0,0,0),R=0,g=N,A=Ie}return}ve=ve||K,_e=_e||se,Be=Be||le,(K!==b||ve!==S)&&(i.blendEquationSeparate(Xe[K],Xe[ve]),b=K,S=ve),(se!==T||le!==M||_e!==v||Be!==f)&&(i.blendFuncSeparate(kt[se],kt[le],kt[_e],kt[Be]),T=se,M=le,v=_e,f=Be),(re.equals(_)===!1||Ye!==R)&&(i.blendColor(re.r,re.g,re.b,Ye),_.copy(re),R=Ye),g=N,A=!1}function qt(N,K){N.side===Ci?Se(i.CULL_FACE):ae(i.CULL_FACE);let se=N.side===_n;K&&(se=!se),At(se),N.blending===Gr&&N.transparent===!1?yt(Xi):yt(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),o.setFunc(N.depthFunc),o.setTest(N.depthTest),o.setMask(N.depthWrite),r.setMask(N.colorWrite);let le=N.stencilWrite;a.setTest(le),le&&(a.setMask(N.stencilWriteMask),a.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),a.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),An(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?ae(i.SAMPLE_ALPHA_TO_COVERAGE):Se(i.SAMPLE_ALPHA_TO_COVERAGE)}function At(N){L!==N&&(N?i.frontFace(i.CW):i.frontFace(i.CCW),L=N)}function qn(N){N!==xp?(ae(i.CULL_FACE),N!==D&&(N===ph?i.cullFace(i.BACK):N===vp?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Se(i.CULL_FACE),D=N}function nn(N){N!==C&&(V&&i.lineWidth(N),C=N)}function An(N,K,se){N?(ae(i.POLYGON_OFFSET_FILL),(P!==K||U!==se)&&(P=K,U=se,o.getReversed()&&(K=-K,se=-se),i.polygonOffset(K,se))):Se(i.POLYGON_OFFSET_FILL)}function Fn(N){N?ae(i.SCISSOR_TEST):Se(i.SCISSOR_TEST)}function On(N){N===void 0&&(N=i.TEXTURE0+O-1),H!==N&&(i.activeTexture(N),H=N)}function G(N,K,se){se===void 0&&(H===null?se=i.TEXTURE0+O-1:se=H);let le=$[se];le===void 0&&(le={type:void 0,texture:void 0},$[se]=le),(le.type!==N||le.texture!==K)&&(H!==se&&(i.activeTexture(se),H=se),i.bindTexture(N,K||xe[N]),le.type=N,le.texture=K)}function Bn(){let N=$[H];N!==void 0&&N.type!==void 0&&(i.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function Rt(){try{i.compressedTexImage2D(...arguments)}catch(N){Ue("WebGLState:",N)}}function Ct(){try{i.compressedTexImage3D(...arguments)}catch(N){Ue("WebGLState:",N)}}function fe(){try{i.texSubImage2D(...arguments)}catch(N){Ue("WebGLState:",N)}}function Xt(){try{i.texSubImage3D(...arguments)}catch(N){Ue("WebGLState:",N)}}function Oe(){try{i.compressedTexSubImage2D(...arguments)}catch(N){Ue("WebGLState:",N)}}function qe(){try{i.compressedTexSubImage3D(...arguments)}catch(N){Ue("WebGLState:",N)}}function I(){try{i.texStorage2D(...arguments)}catch(N){Ue("WebGLState:",N)}}function w(){try{i.texStorage3D(...arguments)}catch(N){Ue("WebGLState:",N)}}function q(){try{i.texImage2D(...arguments)}catch(N){Ue("WebGLState:",N)}}function ie(){try{i.texImage3D(...arguments)}catch(N){Ue("WebGLState:",N)}}function te(N){return h[N]!==void 0?h[N]:i.getParameter(N)}function ue(N,K){h[N]!==K&&(i.pixelStorei(N,K),h[N]=K)}function pe(N){W.equals(N)===!1&&(i.scissor(N.x,N.y,N.z,N.w),W.copy(N))}function J(N){Q.equals(N)===!1&&(i.viewport(N.x,N.y,N.z,N.w),Q.copy(N))}function j(N,K){let se=c.get(K);se===void 0&&(se=new WeakMap,c.set(K,se));let le=se.get(N);le===void 0&&(le=i.getUniformBlockIndex(K,N.name),i.uniformBlockBinding(K,le,le),se.set(N,le))}function he(N,K,se){let ve=c.get(K).get(N);l[ve]!==se&&(i.bindBufferBase(i.UNIFORM_BUFFER,ve,se),l[ve]=se)}function Ee(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},h={},H=null,$={},d={},l={},p=new WeakMap,x=[],y=null,m=!1,g=null,b=null,T=null,M=null,S=null,v=null,f=null,_=new Je(0,0,0),R=0,A=!1,L=null,D=null,C=null,P=null,U=null,W.set(0,0,i.canvas.width,i.canvas.height),Q.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ae,disable:Se,bindFramebuffer:tt,getBoundFramebuffer:Le,drawBuffers:et,useProgram:ft,setBlending:yt,setMaterial:qt,setFlipSided:At,setCullFace:qn,setLineWidth:nn,setPolygonOffset:An,setScissorTest:Fn,activeTexture:On,bindTexture:G,unbindTexture:Bn,compressedTexImage2D:Rt,compressedTexImage3D:Ct,texImage2D:q,texImage3D:ie,pixelStorei:ue,getParameter:te,updateUBOMapping:j,uniformBlockBinding:he,texStorage2D:I,texStorage3D:w,texSubImage2D:fe,texSubImage3D:Xt,compressedTexSubImage2D:Oe,compressedTexSubImage3D:qe,scissor:pe,viewport:J,reset:Ee}}function Cb(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new De,u=new WeakMap,h=new Set,d,p=new WeakMap,x=new Set,y=new FinalizationRegistry(I=>x.delete(I)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(I,w){return m?new OffscreenCanvas(I,w):Pr("canvas")}function b(I,w,q){let ie=1,te=qe(I);if((te.width>q||te.height>q)&&(ie=q/Math.max(te.width,te.height)),ie<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let ue=Math.floor(ie*te.width),pe=Math.floor(ie*te.height);d===void 0&&(d=g(ue,pe));let J=w?g(ue,pe):d;return J.width=ue,J.height=pe,J.getContext("2d").drawImage(I,0,0,ue,pe),Ge("WebGLRenderer: Texture has been resized from ("+te.width+"x"+te.height+") to ("+ue+"x"+pe+")."),J}else return"data"in I&&Ge("WebGLRenderer: Image in DataTexture is too big ("+te.width+"x"+te.height+")."),I;return I}function T(I){return I.type===rn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:I.generateMipmaps}function M(I){i.generateMipmap(I)}function S(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function v(I,w,q,ie,te,ue=!1){if(I!==null){if(i[I]!==void 0)return i[I];Ge("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let pe;ie&&(pe=e.get("EXT_texture_norm16"),pe||Ge("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let J=w;if(w===i.RED&&(q===i.FLOAT&&(J=i.R32F),q===i.HALF_FLOAT&&(J=i.R16F),q===i.UNSIGNED_BYTE&&(J=i.R8),q===i.UNSIGNED_SHORT&&pe&&(J=pe.R16_EXT),q===i.SHORT&&pe&&(J=pe.R16_SNORM_EXT)),w===i.RED_INTEGER&&(q===i.UNSIGNED_BYTE&&(J=i.R8UI),q===i.UNSIGNED_SHORT&&(J=i.R16UI),q===i.UNSIGNED_INT&&(J=i.R32UI),q===i.BYTE&&(J=i.R8I),q===i.SHORT&&(J=i.R16I),q===i.INT&&(J=i.R32I)),w===i.RG&&(q===i.FLOAT&&(J=i.RG32F),q===i.HALF_FLOAT&&(J=i.RG16F),q===i.UNSIGNED_BYTE&&(J=i.RG8),q===i.UNSIGNED_SHORT&&pe&&(J=pe.RG16_EXT),q===i.SHORT&&pe&&(J=pe.RG16_SNORM_EXT)),w===i.RG_INTEGER&&(q===i.UNSIGNED_BYTE&&(J=i.RG8UI),q===i.UNSIGNED_SHORT&&(J=i.RG16UI),q===i.UNSIGNED_INT&&(J=i.RG32UI),q===i.BYTE&&(J=i.RG8I),q===i.SHORT&&(J=i.RG16I),q===i.INT&&(J=i.RG32I)),w===i.RGB_INTEGER&&(q===i.UNSIGNED_BYTE&&(J=i.RGB8UI),q===i.UNSIGNED_SHORT&&(J=i.RGB16UI),q===i.UNSIGNED_INT&&(J=i.RGB32UI),q===i.BYTE&&(J=i.RGB8I),q===i.SHORT&&(J=i.RGB16I),q===i.INT&&(J=i.RGB32I)),w===i.RGBA_INTEGER&&(q===i.UNSIGNED_BYTE&&(J=i.RGBA8UI),q===i.UNSIGNED_SHORT&&(J=i.RGBA16UI),q===i.UNSIGNED_INT&&(J=i.RGBA32UI),q===i.BYTE&&(J=i.RGBA8I),q===i.SHORT&&(J=i.RGBA16I),q===i.INT&&(J=i.RGBA32I)),w===i.RGB&&(q===i.UNSIGNED_SHORT&&pe&&(J=pe.RGB16_EXT),q===i.SHORT&&pe&&(J=pe.RGB16_SNORM_EXT),q===i.UNSIGNED_INT_5_9_9_9_REV&&(J=i.RGB9_E5),q===i.UNSIGNED_INT_10F_11F_11F_REV&&(J=i.R11F_G11F_B10F)),w===i.RGBA){let j=ue?Po:it.getTransfer(te);q===i.FLOAT&&(J=i.RGBA32F),q===i.HALF_FLOAT&&(J=i.RGBA16F),q===i.UNSIGNED_BYTE&&(J=j===mt?i.SRGB8_ALPHA8:i.RGBA8),q===i.UNSIGNED_SHORT&&pe&&(J=pe.RGBA16_EXT),q===i.SHORT&&pe&&(J=pe.RGBA16_SNORM_EXT),q===i.UNSIGNED_SHORT_4_4_4_4&&(J=i.RGBA4),q===i.UNSIGNED_SHORT_5_5_5_1&&(J=i.RGB5_A1)}return(J===i.R16F||J===i.R32F||J===i.RG16F||J===i.RG32F||J===i.RGBA16F||J===i.RGBA32F)&&e.get("EXT_color_buffer_float"),J}function f(I,w){let q;return I?w===null||w===Dn||w===Xs?q=i.DEPTH24_STENCIL8:w===rn?q=i.DEPTH32F_STENCIL8:w===qr&&(q=i.DEPTH24_STENCIL8,Ge("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Dn||w===Xs?q=i.DEPTH_COMPONENT24:w===rn?q=i.DEPTH_COMPONENT32F:w===qr&&(q=i.DEPTH_COMPONENT16),q}function _(I,w){return T(I)===!0||I.isFramebufferTexture&&I.minFilter!==gt&&I.minFilter!==Nt?Math.log2(Math.max(w.width,w.height))+1:I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?w.mipmaps.length:1}function R(I){let w=new WeakRef(I);n.get(I).__ref=w,x.add(w),y.register(I,w,w)}function A(I){let w=n.get(I).__ref;w!==void 0&&(x.delete(w),y.unregister(w))}function L(I){C(I.target)}function D(I){P(I.target)}function C(I){I.removeEventListener("dispose",L),A(I),O(I),I.isVideoTexture&&u.delete(I),I.isHTMLTexture&&h.delete(I)}function P(I){I.removeEventListener("dispose",D),A(I),z(I)}function U(){for(let I of x){let w=I.deref();w!==void 0&&(w.isRenderTarget===!0?P(w):C(w))}x.clear(),h.clear()}function O(I){let w=n.get(I);if(w.__webglInit===void 0)return;let q=I.source,ie=p.get(q);if(ie){let te=ie[w.__cacheKey];te.usedTimes--,te.usedTimes===0&&V(I),Object.keys(ie).length===0&&p.delete(q)}n.remove(I)}function V(I){let w=n.get(I);i.deleteTexture(w.__webglTexture);let q=I.source,ie=p.get(q);delete ie[w.__cacheKey],o.memory.textures--}function z(I){let w=n.get(I);w.__depthDisposeCallback&&w.__depthDisposeCallback();let q=I.depthTexture;if(q&&q.renderTarget===I&&C(q),I.isWebGLCubeRenderTarget)for(let te=0;te<6;te++){if(Array.isArray(w.__webglFramebuffer[te]))for(let ue=0;ue<w.__webglFramebuffer[te].length;ue++)i.deleteFramebuffer(w.__webglFramebuffer[te][ue]);else i.deleteFramebuffer(w.__webglFramebuffer[te]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[te])}else{if(Array.isArray(w.__webglFramebuffer))for(let te=0;te<w.__webglFramebuffer.length;te++)i.deleteFramebuffer(w.__webglFramebuffer[te]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let te=0;te<w.__webglColorRenderbuffer.length;te++)w.__webglColorRenderbuffer[te]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[te]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let ie=I.textures;for(let te=0,ue=ie.length;te<ue;te++){let pe=n.get(ie[te]);pe.__webglTexture&&(i.deleteTexture(pe.__webglTexture),o.memory.textures--),n.remove(ie[te])}n.remove(I)}let k=0;function H(){k=0}function $(){return k}function ee(I){k=I}function de(){let I=k;return I>=s.maxTextures&&Ge("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+s.maxTextures),k+=1,I}function W(I){let w=[];return w.push(I.wrapS),w.push(I.wrapT),w.push(I.wrapR||0),w.push(I.magFilter),w.push(I.minFilter),w.push(I.anisotropy),w.push(I.internalFormat),w.push(I.format),w.push(I.type),w.push(I.generateMipmaps),w.push(I.mipmapsAutoUpdate),w.push(I.premultiplyAlpha),w.push(I.flipY),w.push(I.unpackAlignment),w.push(I.colorSpace),w.join()}function Q(I,w){let q=n.get(I);if(I.isVideoTexture&&Xt(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&q.__version!==I.version){let ie=I.image;if(ie===null)Ge("WebGLRenderer: Texture marked for update but no image data found.");else if(ie.complete===!1)Ge("WebGLRenderer: Texture marked for update but image is incomplete");else{yt(q,I,w);return}}else I.isExternalTexture&&(q.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,q.__webglTexture,i.TEXTURE0+w)}function oe(I,w){let q=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&q.__version!==I.version){yt(q,I,w);return}else I.isExternalTexture&&(q.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,q.__webglTexture,i.TEXTURE0+w)}function xe(I,w){let q=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&q.__version!==I.version){yt(q,I,w);return}t.bindTexture(i.TEXTURE_3D,q.__webglTexture,i.TEXTURE0+w)}function ae(I,w){let q=n.get(I);if(I.version>0&&q.__version!==I.version){qt(q,I,w);return}t.bindTexture(i.TEXTURE_CUBE_MAP,q.__webglTexture,i.TEXTURE0+w)}let Se={[qi]:i.REPEAT,[bi]:i.CLAMP_TO_EDGE,[Rl]:i.MIRRORED_REPEAT},tt={[gt]:i.NEAREST,[Jl]:i.NEAREST_MIPMAP_NEAREST,[Ah]:i.NEAREST_MIPMAP_LINEAR,[Nt]:i.LINEAR,[Bp]:i.LINEAR_MIPMAP_NEAREST,[ii]:i.LINEAR_MIPMAP_LINEAR},Le={[Vp]:i.NEVER,[Oh]:i.ALWAYS,[Gp]:i.LESS,[Uh]:i.LEQUAL,[Wp]:i.EQUAL,[Fh]:i.GEQUAL,[qp]:i.GREATER,[Xp]:i.NOTEQUAL};function et(I,w){let q=w.magFilter,ie=w.minFilter;if(w.type===rn&&w.format!==Si&&w.format!==Pi&&e.has("OES_texture_float_linear")===!1&&((q!==gt||ie!==gt&&ie!==Jl)&&Mi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),q=gt,ie=ie!==gt&&ie!==Nt&&w.mipmaps.length>0?Jl:gt),i.texParameteri(I,i.TEXTURE_WRAP_S,Se[w.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,Se[w.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,Se[w.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,tt[q]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,tt[ie]),w.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,Le[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===gt||w.minFilter!==Ah&&w.minFilter!==ii||w.type===rn&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let te=e.get("EXT_texture_filter_anisotropic");i.texParameterf(I,te.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function ft(I,w){let q=!1;I.__webglInit===void 0&&(I.__webglInit=!0,w.addEventListener("dispose",L),R(w));let ie=w.source,te=p.get(ie);te===void 0&&(te={},p.set(ie,te));let ue=W(w);if(ue!==I.__cacheKey){te[ue]===void 0&&(te[ue]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,q=!0),te[ue].usedTimes++;let pe=te[I.__cacheKey];pe!==void 0&&(te[I.__cacheKey].usedTimes--,pe.usedTimes===0&&V(w)),I.__cacheKey=ue,I.__webglTexture=te[ue].texture}return q}function Xe(I,w,q){return Math.floor(Math.floor(I/q)/w)}function kt(I,w,q,ie){let ue=I.updateRanges;if(ue.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,w.width,w.height,q,ie,w.data);else{ue.sort((Ee,N)=>Ee.start-N.start);let pe=0;for(let Ee=1;Ee<ue.length;Ee++){let N=ue[pe],K=ue[Ee],se=N.start+N.count,le=Xe(K.start,w.width,4),ve=Xe(N.start,w.width,4);K.start<=se+1&&le===ve&&Xe(K.start+K.count-1,w.width,4)===le?N.count=Math.max(N.count,K.start+K.count-N.start):(++pe,ue[pe]=K)}ue.length=pe+1;let J=t.getParameter(i.UNPACK_ROW_LENGTH),j=t.getParameter(i.UNPACK_SKIP_PIXELS),he=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,w.width);for(let Ee=0,N=ue.length;Ee<N;Ee++){let K=ue[Ee],se=Math.floor(K.start/4),le=Math.ceil(K.count/4),ve=se%w.width,_e=Math.floor(se/w.width),Be=le,re=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,ve),t.pixelStorei(i.UNPACK_SKIP_ROWS,_e),t.texSubImage2D(i.TEXTURE_2D,0,ve,_e,Be,re,q,ie,w.data)}I.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,J),t.pixelStorei(i.UNPACK_SKIP_PIXELS,j),t.pixelStorei(i.UNPACK_SKIP_ROWS,he)}}function yt(I,w,q){let ie=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(ie=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(ie=i.TEXTURE_3D);let te=ft(I,w),ue=w.source;t.bindTexture(ie,I.__webglTexture,i.TEXTURE0+q);let pe=n.get(ue);if(ue.version!==pe.__version||te===!0){if(t.activeTexture(i.TEXTURE0+q),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){let re=it.getPrimaries(it.workingColorSpace),Ye=w.colorSpace===Nn?null:it.getPrimaries(w.colorSpace),Ie=w.colorSpace===Nn||re===Ye?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ie)}t.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment);let j=b(w.image,!1,s.maxTextureSize);j=Oe(w,j);let he=r.convert(w.format,w.colorSpace),Ee=r.convert(w.type),N=v(w.internalFormat,he,Ee,w.normalized,w.colorSpace,w.isVideoTexture);et(ie,w);let K,se=w.mipmaps,le=w.isVideoTexture!==!0,ve=pe.__version===void 0||te===!0,_e=ue.dataReady,Be=_(w,j);if(w.isDepthTexture)N=f(w.format===Pi,w.type),ve&&(le?t.texStorage2D(i.TEXTURE_2D,1,N,j.width,j.height):t.texImage2D(i.TEXTURE_2D,0,N,j.width,j.height,0,he,Ee,null));else if(w.isDataTexture)if(se.length>0){le&&ve&&t.texStorage2D(i.TEXTURE_2D,Be,N,se[0].width,se[0].height);for(let re=0,Ye=se.length;re<Ye;re++)K=se[re],le?_e&&t.texSubImage2D(i.TEXTURE_2D,re,0,0,K.width,K.height,he,Ee,K.data):t.texImage2D(i.TEXTURE_2D,re,N,K.width,K.height,0,he,Ee,K.data);w.generateMipmaps=!1}else le?(ve&&t.texStorage2D(i.TEXTURE_2D,Be,N,j.width,j.height),_e&&kt(w,j,he,Ee)):t.texImage2D(i.TEXTURE_2D,0,N,j.width,j.height,0,he,Ee,j.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){le&&ve&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Be,N,se[0].width,se[0].height,j.depth);for(let re=0,Ye=se.length;re<Ye;re++)if(K=se[re],w.format!==si)if(he!==null)if(le){if(_e)if(w.layerUpdates.size>0){let Ie=Wh(K.width,K.height,w.format,w.type);for(let ye of w.layerUpdates){let Ze=K.data.subarray(ye*Ie/K.data.BYTES_PER_ELEMENT,(ye+1)*Ie/K.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,re,0,0,ye,K.width,K.height,1,he,Ze)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,re,0,0,0,K.width,K.height,j.depth,he,K.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,re,N,K.width,K.height,j.depth,0,K.data,0,0);else Ge("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else le?_e&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,re,0,0,0,K.width,K.height,j.depth,he,Ee,K.data):t.texImage3D(i.TEXTURE_2D_ARRAY,re,N,K.width,K.height,j.depth,0,he,Ee,K.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{le&&ve&&t.texStorage2D(i.TEXTURE_2D,Be,N,se[0].width,se[0].height);for(let re=0,Ye=se.length;re<Ye;re++)K=se[re],w.format!==si?he!==null?le?_e&&t.compressedTexSubImage2D(i.TEXTURE_2D,re,0,0,K.width,K.height,he,K.data):t.compressedTexImage2D(i.TEXTURE_2D,re,N,K.width,K.height,0,K.data):Ge("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):le?_e&&t.texSubImage2D(i.TEXTURE_2D,re,0,0,K.width,K.height,he,Ee,K.data):t.texImage2D(i.TEXTURE_2D,re,N,K.width,K.height,0,he,Ee,K.data)}else if(w.isDataArrayTexture)if(le){if(ve&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Be,N,j.width,j.height,j.depth),_e)if(w.layerUpdates.size>0){let re=Wh(j.width,j.height,w.format,w.type);for(let Ye of w.layerUpdates){let Ie=j.data.subarray(Ye*re/j.data.BYTES_PER_ELEMENT,(Ye+1)*re/j.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ye,j.width,j.height,1,he,Ee,Ie)}w.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,j.width,j.height,j.depth,he,Ee,j.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,N,j.width,j.height,j.depth,0,he,Ee,j.data);else if(w.isData3DTexture)le?(ve&&t.texStorage3D(i.TEXTURE_3D,Be,N,j.width,j.height,j.depth),_e&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,j.width,j.height,j.depth,he,Ee,j.data)):t.texImage3D(i.TEXTURE_3D,0,N,j.width,j.height,j.depth,0,he,Ee,j.data);else if(w.isFramebufferTexture){if(ve)if(le)t.texStorage2D(i.TEXTURE_2D,Be,N,j.width,j.height);else{let re=j.width,Ye=j.height;for(let Ie=0;Ie<Be;Ie++)t.texImage2D(i.TEXTURE_2D,Ie,N,re,Ye,0,he,Ee,null),re>>=1,Ye>>=1}}else if(w.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let re=i.canvas;if(re.getAttribute("content")!=="drawable"&&re.setAttribute("content","drawable"),j.hasAttribute("drawable")||j.setAttribute("drawable",""),j.parentNode!==re){re.appendChild(j),h.add(w),re.onpaint=Ze=>{let Ht=Ze.changedElements;for(let Xn of h)Ht.includes(Xn.image)&&(Xn.needsUpdate=!0)},re.requestPaint();return}let Ye;try{Ye=re.getElementImageDefaultSize(j)}catch(Ze){if(Ze.name!=="InvalidStateError")throw Ze;re.requestPaint();return}let Ie=Math.ceil(Ye.width),ye=Math.ceil(Ye.height);if(Ie===0||ye===0)return;(ve||I.__width!==Ie||I.__height!==ye)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Ie,ye,0,i.RGBA,i.UNSIGNED_BYTE,null),I.__width=Ie,I.__height=ye),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,j,{width:Ie,height:ye}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(se.length>0){if(le&&ve){let re=qe(se[0]);t.texStorage2D(i.TEXTURE_2D,Be,N,re.width,re.height)}for(let re=0,Ye=se.length;re<Ye;re++)K=se[re],le?_e&&t.texSubImage2D(i.TEXTURE_2D,re,0,0,he,Ee,K):t.texImage2D(i.TEXTURE_2D,re,N,he,Ee,K);w.generateMipmaps=!1}else if(le){if(ve){let re=qe(j);t.texStorage2D(i.TEXTURE_2D,Be,N,re.width,re.height)}_e&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,he,Ee,j)}else t.texImage2D(i.TEXTURE_2D,0,N,he,Ee,j);T(w)&&w.mipmapsAutoUpdate===!0&&M(ie),pe.__version=ue.version,w.onUpdate&&w.onUpdate(w)}I.__version=w.version}function qt(I,w,q){if(w.image.length!==6)return;let ie=ft(I,w),te=w.source;t.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+q);let ue=n.get(te);if(te.version!==ue.__version||ie===!0){t.activeTexture(i.TEXTURE0+q);let pe=it.getPrimaries(it.workingColorSpace),J=w.colorSpace===Nn?null:it.getPrimaries(w.colorSpace),j=w.colorSpace===Nn||pe===J?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,j);let he=w.isCompressedTexture||w.image[0].isCompressedTexture,Ee=w.image[0]&&w.image[0].isDataTexture,N=[];for(let ye=0;ye<6;ye++)!he&&!Ee?N[ye]=b(w.image[ye],!0,s.maxCubemapSize):N[ye]=Ee?w.image[ye].image:w.image[ye],N[ye]=Oe(w,N[ye]);let K=N[0],se=r.convert(w.format,w.colorSpace),le=r.convert(w.type),ve=v(w.internalFormat,se,le,w.normalized,w.colorSpace),_e=w.isVideoTexture!==!0,Be=ue.__version===void 0||ie===!0,re=te.dataReady,Ye=_(w,K);et(i.TEXTURE_CUBE_MAP,w);let Ie;if(w.isDepthTexture){if(ve=f(w.format===Pi,w.type),Be)if(_e)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,ve,K.width,K.height);else for(let ye=0;ye<6;ye++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,ve,K.width,K.height,0,se,le,null)}else if(he){_e&&Be&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ye,ve,K.width,K.height);for(let ye=0;ye<6;ye++){Ie=N[ye].mipmaps;for(let Ze=0;Ze<Ie.length;Ze++){let Ht=Ie[Ze];w.format!==si?se!==null?_e?re&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Ze,0,0,Ht.width,Ht.height,se,Ht.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Ze,ve,Ht.width,Ht.height,0,Ht.data):Ge("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):_e?re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Ze,0,0,Ht.width,Ht.height,se,le,Ht.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Ze,ve,Ht.width,Ht.height,0,se,le,Ht.data)}}}else{if(Ie=w.mipmaps,_e&&Be){Ie.length>0&&Ye++;let ye=qe(N[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ye,ve,ye.width,ye.height)}for(let ye=0;ye<6;ye++)if(Ee){_e?re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,0,0,N[ye].width,N[ye].height,se,le,N[ye].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,ve,N[ye].width,N[ye].height,0,se,le,N[ye].data);for(let Ze=0;Ze<Ie.length;Ze++){let Xn=Ie[Ze].image[ye].image;_e?re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Ze+1,0,0,Xn.width,Xn.height,se,le,Xn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Ze+1,ve,Xn.width,Xn.height,0,se,le,Xn.data)}}else{_e?re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,0,0,se,le,N[ye]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,ve,se,le,N[ye]);for(let Ze=0;Ze<Ie.length;Ze++){let Ht=Ie[Ze];_e?re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Ze+1,0,0,se,le,Ht.image[ye]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Ze+1,ve,se,le,Ht.image[ye])}}}T(w)&&w.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),ue.__version=te.version,w.onUpdate&&w.onUpdate(w)}I.__version=w.version}function At(I,w,q,ie,te,ue){let pe=r.convert(q.format,q.colorSpace),J=r.convert(q.type),j=v(q.internalFormat,pe,J,q.normalized,q.colorSpace),he=n.get(w),Ee=n.get(q);if(Ee.__renderTarget=w,!he.__hasExternalTextures){let N=Math.max(1,w.width>>ue),K=Math.max(1,w.height>>ue);te===i.TEXTURE_3D||te===i.TEXTURE_2D_ARRAY?t.texImage3D(te,ue,j,N,K,w.depth,0,pe,J,null):t.texImage2D(te,ue,j,N,K,0,pe,J,null)}t.bindFramebuffer(i.FRAMEBUFFER,I),fe(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ie,te,Ee.__webglTexture,0,Ct(w)):(te===i.TEXTURE_2D||te>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&te<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ie,te,Ee.__webglTexture,ue),t.bindFramebuffer(i.FRAMEBUFFER,null)}function qn(I,w,q){if(i.bindRenderbuffer(i.RENDERBUFFER,I),w.depthBuffer){let ie=w.depthTexture,te=ie&&ie.isDepthTexture?ie.type:null,ue=f(w.stencilBuffer,te),pe=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;fe(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ct(w),ue,w.width,w.height):q?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ct(w),ue,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,ue,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,pe,i.RENDERBUFFER,I)}else{let ie=w.textures;for(let te=0;te<ie.length;te++){let ue=ie[te],pe=r.convert(ue.format,ue.colorSpace),J=r.convert(ue.type),j=v(ue.internalFormat,pe,J,ue.normalized,ue.colorSpace);fe(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ct(w),j,w.width,w.height):q?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ct(w),j,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,j,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function nn(I,w,q){let ie=w.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,I),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let te=n.get(w.depthTexture);te.__renderTarget=w;let ue=ie?w.depthTexture.image[0]:w.depthTexture.image;(!te.__webglTexture||ue.width!==w.width||ue.height!==w.height)&&(ue.width=w.width,ue.height=w.height,w.depthTexture.needsUpdate=!0),ie?ae(w.depthTexture,0):Q(w.depthTexture,0);let pe=te.__webglTexture,J=Ct(w),j=ie?i.TEXTURE_CUBE_MAP_POSITIVE_X+q:i.TEXTURE_2D,he=w.depthTexture.format===Pi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(w.depthTexture.format===Si)fe(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,he,j,pe,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,he,j,pe,0);else if(w.depthTexture.format===Pi)fe(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,he,j,pe,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,he,j,pe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function An(I){let w=n.get(I),q=I.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==I.depthTexture){let ie=I.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),ie){let te=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,ie.removeEventListener("dispose",te)};ie.addEventListener("dispose",te),w.__depthDisposeCallback=te}w.__boundDepthTexture=ie}if(I.depthTexture&&!w.__autoAllocateDepthBuffer)if(q)for(let ie=0;ie<6;ie++)nn(w.__webglFramebuffer[ie],I,ie);else I.texture.mipmaps.length>0?nn(w.__webglFramebuffer[0],I,0):nn(w.__webglFramebuffer,I,0);else if(q){w.__webglDepthbuffer=[];for(let ie=0;ie<6;ie++)if(t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[ie]),w.__webglDepthbuffer[ie]===void 0)w.__webglDepthbuffer[ie]=i.createRenderbuffer(),qn(w.__webglDepthbuffer[ie],I,!1);else{let te=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ue=w.__webglDepthbuffer[ie];i.bindRenderbuffer(i.RENDERBUFFER,ue),i.framebufferRenderbuffer(i.FRAMEBUFFER,te,i.RENDERBUFFER,ue)}}else if(I.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),qn(w.__webglDepthbuffer,I,!1);else{let te=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ue=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ue),i.framebufferRenderbuffer(i.FRAMEBUFFER,te,i.RENDERBUFFER,ue)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Fn(I,w,q){let ie=n.get(I);w!==void 0&&At(ie.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),q!==void 0&&An(I)}function On(I){let w=I.texture,q=n.get(I),ie=n.get(w);I.addEventListener("dispose",D),R(I);let te=I.textures,ue=I.isWebGLCubeRenderTarget===!0,pe=te.length>1;if(pe||(ie.__webglTexture===void 0&&(ie.__webglTexture=i.createTexture()),ie.__version=w.version,o.memory.textures++),ue){q.__webglFramebuffer=[];for(let J=0;J<6;J++)if(w.mipmaps.length>0){q.__webglFramebuffer[J]=[];for(let j=0;j<w.mipmaps.length;j++)q.__webglFramebuffer[J][j]=i.createFramebuffer()}else q.__webglFramebuffer[J]=i.createFramebuffer()}else{if(w.mipmaps.length>0){q.__webglFramebuffer=[];for(let J=0;J<w.mipmaps.length;J++)q.__webglFramebuffer[J]=i.createFramebuffer()}else q.__webglFramebuffer=i.createFramebuffer();if(pe)for(let J=0,j=te.length;J<j;J++){let he=n.get(te[J]);he.__webglTexture===void 0&&(he.__webglTexture=i.createTexture(),o.memory.textures++)}if(I.samples>0&&fe(I)===!1){q.__webglMultisampledFramebuffer=i.createFramebuffer(),q.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let J=0;J<te.length;J++){let j=te[J];q.__webglColorRenderbuffer[J]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,q.__webglColorRenderbuffer[J]);let he=r.convert(j.format,j.colorSpace),Ee=r.convert(j.type),N=v(j.internalFormat,he,Ee,j.normalized,j.colorSpace,I.isXRRenderTarget===!0),K=Ct(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,K,N,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+J,i.RENDERBUFFER,q.__webglColorRenderbuffer[J])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(q.__webglDepthRenderbuffer=i.createRenderbuffer(),qn(q.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ue){t.bindTexture(i.TEXTURE_CUBE_MAP,ie.__webglTexture),et(i.TEXTURE_CUBE_MAP,w);for(let J=0;J<6;J++)if(w.mipmaps.length>0)for(let j=0;j<w.mipmaps.length;j++)At(q.__webglFramebuffer[J][j],I,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+J,j);else At(q.__webglFramebuffer[J],I,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0);T(w)?M(i.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}else if(pe){for(let J=0,j=te.length;J<j;J++){let he=te[J],Ee=n.get(he),N=i.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(N=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(N,Ee.__webglTexture),et(N,he),At(q.__webglFramebuffer,I,he,i.COLOR_ATTACHMENT0+J,N,0),T(he)&&M(N)}t.unbindTexture()}else{let J=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(J=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(J,ie.__webglTexture),et(J,w),w.mipmaps.length>0)for(let j=0;j<w.mipmaps.length;j++)At(q.__webglFramebuffer[j],I,w,i.COLOR_ATTACHMENT0,J,j);else At(q.__webglFramebuffer,I,w,i.COLOR_ATTACHMENT0,J,0);T(w)?M(J):w.mipmaps.length>0&&i.texParameteri(J,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}I.depthBuffer&&An(I)}function G(I){let w=I.textures;for(let q=0,ie=w.length;q<ie;q++){let te=w[q];if(T(te)&&te.mipmapsAutoUpdate===!0){let ue=S(I),pe=n.get(te).__webglTexture;t.bindTexture(ue,pe),M(ue),t.unbindTexture()}}}let Bn=[];function Rt(I){if(I.samples>0){if(fe(I)===!1){let w=I.textures,q=I.width,ie=I.height,te=i.COLOR_BUFFER_BIT,ue=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pe=n.get(I),J=w.length>1;if(J)for(let he=0;he<w.length;he++)t.bindFramebuffer(i.FRAMEBUFFER,pe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+he,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,pe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+he,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,pe.__webglMultisampledFramebuffer),I.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,pe.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,pe.__webglFramebuffer);for(let he=0;he<w.length;he++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(te|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(te|=i.STENCIL_BUFFER_BIT)),J){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,pe.__webglColorRenderbuffer[he]);let Ee=n.get(w[he]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ee,0)}i.blitFramebuffer(0,0,q,ie,0,0,q,ie,te,i.NEAREST),l===!0&&(Bn.length=0,Bn.push(i.COLOR_ATTACHMENT0+he),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&Bn.push(ue),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Bn))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),J)for(let he=0;he<w.length;he++){t.bindFramebuffer(i.FRAMEBUFFER,pe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+he,i.RENDERBUFFER,pe.__webglColorRenderbuffer[he]);let Ee=n.get(w[he]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,pe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+he,i.TEXTURE_2D,Ee,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,pe.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&l){let w=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function Ct(I){return Math.min(s.maxSamples,I.samples)}function fe(I){let w=n.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Xt(I){let w=o.render.frame;u.get(I)!==w&&(u.set(I,w),I.update())}function Oe(I,w){let q=I.colorSpace,ie=I.format,te=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||q!==Fs&&q!==Nn&&(it.getTransfer(q)===mt?(ie!==si||te!==Ln)&&Ge("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ue("WebGLTextures: Unsupported texture color space:",q)),w}function qe(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=de,this.resetTextureUnits=H,this.getTextureUnits=$,this.setTextureUnits=ee,this.setTexture2D=Q,this.setTexture2DArray=oe,this.setTexture3D=xe,this.setTextureCube=ae,this.rebindTextures=Fn,this.setupRenderTarget=On,this.updateRenderTargetMipmap=G,this.updateMultisampleRenderTarget=Rt,this.setupDepthRenderbuffer=An,this.setupFrameBufferTexture=At,this.useMultisampledRTT=fe,this.dispose=U}function Ib(i,e){function t(n,s=Nn){let r,o=it.getTransfer(s);if(n===Ln)return i.UNSIGNED_BYTE;if(n===Ql)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ec)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Ih)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Ph)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Rh)return i.BYTE;if(n===Ch)return i.SHORT;if(n===qr)return i.UNSIGNED_SHORT;if(n===jl)return i.INT;if(n===Dn)return i.UNSIGNED_INT;if(n===rn)return i.FLOAT;if(n===$t)return i.HALF_FLOAT;if(n===Lh)return i.ALPHA;if(n===Dh)return i.RGB;if(n===si)return i.RGBA;if(n===Si)return i.DEPTH_COMPONENT;if(n===Pi)return i.DEPTH_STENCIL;if(n===Ys)return i.RED;if(n===tc)return i.RED_INTEGER;if(n===Li)return i.RG;if(n===nc)return i.RG_INTEGER;if(n===ic)return i.RGBA_INTEGER;if(n===Jo||n===jo||n===Qo||n===ea)if(o===mt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Jo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===jo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Qo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ea)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Jo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===jo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Qo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ea)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===sc||n===rc||n===oc||n===ac)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===sc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===rc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===oc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ac)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===lc||n===cc||n===uc||n===hc||n===dc||n===ta||n===fc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===lc||n===cc)return o===mt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===uc)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===hc)return r.COMPRESSED_R11_EAC;if(n===dc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===ta)return r.COMPRESSED_RG11_EAC;if(n===fc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===pc||n===mc||n===gc||n===xc||n===vc||n===_c||n===yc||n===bc||n===Mc||n===Sc||n===wc||n===Ec||n===Tc||n===Ac)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===pc)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===mc)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===gc)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===xc)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===vc)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===_c)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===yc)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===bc)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Mc)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Sc)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===wc)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ec)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Tc)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ac)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Rc||n===Cc||n===Ic)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Rc)return o===mt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Cc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ic)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Pc||n===Lc||n===na||n===Dc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Pc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Lc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===na)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Dc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Xs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Pb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Lb=`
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

}`,ed=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new zo(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new rt({vertexShader:Pb,fragmentShader:Lb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new St(new ni(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},td=class extends wi{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,h=null,d=null,p=null,x=null,y=typeof XRWebGLBinding<"u",m=new ed,g={},b=t.getContextAttributes(),T=null,M=null,S=[],v=[],f=new De,_=null,R=null,A=new sn;A.viewport=new ut;let L=new sn;L.viewport=new ut;let D=[A,L],C=new Kl,P=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let Q=S[W];return Q===void 0&&(Q=new Ur,S[W]=Q),Q.getTargetRaySpace()},this.getControllerGrip=function(W){let Q=S[W];return Q===void 0&&(Q=new Ur,S[W]=Q),Q.getGripSpace()},this.getHand=function(W){let Q=S[W];return Q===void 0&&(Q=new Ur,S[W]=Q),Q.getHandSpace()};function O(W){let Q=v.indexOf(W.inputSource);if(Q===-1)return;let oe=S[Q];oe!==void 0&&(oe.update(W.inputSource,W.frame,c||o),oe.dispatchEvent({type:W.type,data:W.inputSource}))}function V(){s.removeEventListener("select",O),s.removeEventListener("selectstart",O),s.removeEventListener("selectend",O),s.removeEventListener("squeeze",O),s.removeEventListener("squeezestart",O),s.removeEventListener("squeezeend",O),s.removeEventListener("end",V),s.removeEventListener("inputsourceschange",z);for(let W=0;W<S.length;W++){let Q=v[W];Q!==null&&(v[W]=null,S[W].disconnect(Q))}P=null,U=null,m.reset();for(let W in g)delete g[W];if(e.setRenderTarget(T),p=null,d=null,h=null,s=null,M=null,de.stop(),n.isPresenting=!1,e.setPixelRatio(_),e.setSize(f.width,f.height,!1),R!==null){let W=R.camera;W.fov=R.fov,W.zoom=R.zoom,W.updateProjectionMatrix(),R=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){r=W,n.isPresenting===!0&&Ge("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){a=W,n.isPresenting===!0&&Ge("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(W){c=W},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return h===null&&y&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(W){if(s=W,s!==null){if(T=e.getRenderTarget(),s.addEventListener("select",O),s.addEventListener("selectstart",O),s.addEventListener("selectend",O),s.addEventListener("squeeze",O),s.addEventListener("squeezestart",O),s.addEventListener("squeezeend",O),s.addEventListener("end",V),s.addEventListener("inputsourceschange",z),b.xrCompatible!==!0&&await t.makeXRCompatible(),_=e.getPixelRatio(),e.getSize(f),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let oe=null,xe=null,ae=null;b.depth&&(ae=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,oe=b.stencil?Pi:Si,xe=b.stencil?Xs:Dn);let Se={colorFormat:t.RGBA8,depthFormat:ae,scaleFactor:r};h=this.getBinding(),d=h.createProjectionLayer(Se),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),M=new It(d.textureWidth,d.textureHeight,{format:si,type:Ln,depthTexture:new ti(d.textureWidth,d.textureHeight,xe,void 0,void 0,void 0,void 0,void 0,void 0,oe),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let oe={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,oe),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),M=new It(p.framebufferWidth,p.framebufferHeight,{format:si,type:Ln,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),de.setContext(s),de.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function z(W){for(let Q=0;Q<W.removed.length;Q++){let oe=W.removed[Q],xe=v.indexOf(oe);xe>=0&&(v[xe]=null,S[xe].disconnect(oe))}for(let Q=0;Q<W.added.length;Q++){let oe=W.added[Q],xe=v.indexOf(oe);if(xe===-1){for(let Se=0;Se<S.length;Se++)if(Se>=v.length){v.push(oe),xe=Se;break}else if(v[Se]===null){v[Se]=oe,xe=Se;break}if(xe===-1)break}let ae=S[xe];ae&&ae.connect(oe)}}function k(W,Q){Q===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices(Q.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(s===null)return;let Q=W.near,oe=W.far;m.texture!==null&&(m.depthNear>0&&(Q=m.depthNear),m.depthFar>0&&(oe=m.depthFar)),C.near=L.near=A.near=Q,C.far=L.far=A.far=oe,(P!==C.near||U!==C.far)&&(s.updateRenderState({depthNear:C.near,depthFar:C.far}),P=C.near,U=C.far),C.layers.mask=W.layers.mask|6,A.layers.mask=C.layers.mask&-5,L.layers.mask=C.layers.mask&-3;let xe=W.parent,ae=C.cameras;k(C,xe);for(let Se=0;Se<ae.length;Se++)k(ae[Se],xe);C.projectionMatrix.copy(A.projectionMatrix),C.projectionMatrixInverse.copy(A.projectionMatrixInverse),R===null&&W.isPerspectiveCamera&&(R={camera:W,fov:W.fov,zoom:W.zoom}),H(W,C,xe)};function H(W,Q,oe){oe===null?W.matrix.copy(Q.matrixWorld):(W.matrix.copy(oe.matrixWorld),W.matrix.invert(),W.matrix.multiply(Q.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy(Q.projectionMatrix),W.projectionMatrixInverse.copy(Q.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=Il*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return C},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function(W){l=W,d!==null&&(d.fixedFoveation=W),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=W)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(C)},this.getCameraTexture=function(W){return g[W]};let $=null;function ee(W,Q){if(u=Q.getViewerPose(c||o),x=Q,u!==null){let oe=u.views;p!==null&&(e.setRenderTargetFramebuffer(M,p.framebuffer),e.setRenderTarget(M));let xe=!1;oe.length!==C.cameras.length&&(C.cameras.length=0,xe=!0);for(let Le=0;Le<oe.length;Le++){let et=oe[Le],ft=null;if(p!==null)ft=p.getViewport(et);else{let kt=h.getViewSubImage(d,et);ft=kt.viewport,Le===0&&(e.setRenderTargetTextures(M,kt.colorTexture,kt.depthStencilTexture),e.setRenderTarget(M))}let Xe=D[Le];Xe===void 0&&(Xe=new sn,Xe.layers.enable(Le),Xe.viewport=new ut,D[Le]=Xe),Xe.matrix.fromArray(et.transform.matrix),Xe.matrix.decompose(Xe.position,Xe.quaternion,Xe.scale),Xe.projectionMatrix.fromArray(et.projectionMatrix),Xe.projectionMatrixInverse.copy(Xe.projectionMatrix).invert(),Xe.viewport.set(ft.x,ft.y,ft.width,ft.height),Le===0&&(C.matrix.copy(Xe.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale)),xe===!0&&C.cameras.push(Xe)}let ae=s.enabledFeatures;if(ae&&ae.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){h=n.getBinding();let Le=h.getDepthInformation(oe[0]);Le&&Le.isValid&&Le.texture&&m.init(Le,s.renderState)}if(ae&&ae.includes("camera-access")&&y){e.state.unbindTexture(),h=n.getBinding();for(let Le=0;Le<oe.length;Le++){let et=oe[Le].camera;if(et){let ft=g[et];ft||(ft=new zo,g[et]=ft);let Xe=h.getCameraImage(et);ft.sourceTexture=Xe}}}}for(let oe=0;oe<S.length;oe++){let xe=v[oe],ae=S[oe];xe!==null&&ae!==void 0&&ae.update(xe,Q,c||o)}$&&$(W,Q),Q.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Q}),x=null}let de=new Sm;de.setAnimationLoop(ee),this.setAnimationLoop=function(W){$=W},this.dispose=function(){}}},Db=new ct,Dm=new Fe;Dm.set(-1,0,0,0,1,0,0,0,1);function Nb(i,e){function t(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,Hh(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,b,T,M){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),h(m,g)):g.isMeshPhongMaterial?(r(m,g),u(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),d(m,g),g.isMeshPhysicalMaterial&&p(m,g,M)):g.isMeshMatcapMaterial?(r(m,g),x(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),y(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(o(m,g),g.isLineDashedMaterial&&a(m,g)):g.isPointsMaterial?l(m,g,b,T):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,t(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===_n&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,t(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===_n&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,t(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,t(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let b=e.get(g),T=b.envMap,M=b.envMapRotation;T&&(m.envMap.value=T,m.envMapRotation.value.setFromMatrix4(Db.makeRotationFromEuler(M)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Dm),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,m.aoMapTransform))}function o(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform))}function a(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,b,T){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*b,m.scale.value=T*.5,g.map&&(m.map.value=g.map,t(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function u(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function h(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function d(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function p(m,g,b){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===_n&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=b.texture,m.transmissionSamplerSize.value.set(b.width,b.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,m.specularIntensityMapTransform))}function x(m,g){g.matcap&&(m.matcap.value=g.matcap)}function y(m,g){let b=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(b.matrixWorld),m.nearDistance.value=b.shadow.camera.near,m.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Ub(i,e,t,n){let s={},r={};function o(b,T){let M=T.program;n.uniformBlockBinding(b,M,s[b.id])}function a(b,T){let M=s[b.id];M===void 0&&(x(b),M=l(b),s[b.id]=M,b.addEventListener("dispose",m));let S=T.program;n.updateUBOMapping(b,S);let v=e.render.frame;r[b.id]!==v&&(c(b),r[b.id]=v)}function l(b){let T=i.createBuffer(),M=b.__size,S=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,T),i.bufferData(i.UNIFORM_BUFFER,M,S),i.bindBuffer(i.UNIFORM_BUFFER,null),T}function c(b){let T=s[b.id],M=b.uniforms,S=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,T);for(let v=0,f=M.length;v<f;v++){let _=M[v];if(Array.isArray(_))for(let R=0,A=_.length;R<A;R++)u(_[R],v,R,S);else u(_,v,0,S)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(b,T,M,S){if(d(b,T,M,S)===!0){let v=b.__offset,f=b.value;if(Array.isArray(f)){let _=0;for(let R=0;R<f.length;R++){let A=f[R],L=y(A,!0);h(A,b.__data,_),_+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else h(f,b.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,v,b.__data)}}function h(b,T,M){typeof b=="number"||typeof b=="boolean"?T[M]=b:b.isMatrix3?(T[M]=b.elements[0],T[M+1]=b.elements[1],T[M+2]=b.elements[2],T[M+3]=0,T[M+4]=b.elements[3],T[M+5]=b.elements[4],T[M+6]=b.elements[5],T[M+7]=0,T[M+8]=b.elements[6],T[M+9]=b.elements[7],T[M+10]=b.elements[8],T[M+11]=0):ArrayBuffer.isView(b)?T.set(b.subarray(0,T.length-M),M):b.toArray(T,M)}function d(b,T,M,S){let v=b.value,f=T+"_"+M;if(Array.isArray(v)){S[f]===void 0&&(S[f]=[]);let _=S[f],R=!1;for(let A=0;A<v.length;A++)p(v[A],_,A)===!0&&(R=!0);return R}return p(v,S,f)}function p(b,T,M){if(T[M]===void 0)return typeof b=="number"||typeof b=="boolean"?T[M]=b:ArrayBuffer.isView(b)?T[M]=b.slice():T[M]=b.clone(),!0;{let S=T[M];if(typeof b=="number"||typeof b=="boolean"){if(S!==b)return T[M]=b,!0}else{if(ArrayBuffer.isView(b))return!0;if(S.equals(b)===!1)return S.copy(b),!0}}return!1}function x(b){let T=b.uniforms,M=0,S=16;for(let f=0,_=T.length;f<_;f++){let R=Array.isArray(T[f])?T[f]:[T[f]];for(let A=0,L=R.length;A<L;A++){let D=R[A],C=Array.isArray(D.value)?D.value:[D.value],P=Array.isArray(T[f])||Array.isArray(D.value),U=M;for(let V=0,z=C.length;V<z;V++){let k=C[V],H=y(k,P),$=M%S,ee=$%H.boundary,de=$+ee;M+=ee,de!==0&&S-de<H.storage&&(M+=S-de),V===0&&(U=M),M+=H.storage}let O=D.type==="int"?Int32Array:D.type==="uint"?Uint32Array:Float32Array;D.__data=new O((M-U)/Float32Array.BYTES_PER_ELEMENT),D.__offset=U}}let v=M%S;return v>0&&(M+=S-v),b.__size=M,b.__cache={},this}function y(b,T){let M={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(M.boundary=4,M.storage=4):b.isVector2?(M.boundary=8,M.storage=8):b.isVector3||b.isColor?(M.boundary=16,M.storage=12):b.isVector4?(M.boundary=16,M.storage=16):b.isMatrix3?(M.boundary=16,M.storage=48):b.isMatrix4?(M.boundary=16,M.storage=64):b.isTexture?Ge("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(b)?(M.boundary=16,M.storage=b.byteLength):Ge("WebGLRenderer: Unsupported uniform value type.",b),T===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function m(b){let T=b.target;T.removeEventListener("dispose",m),i.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function g(){for(let b in s)i.deleteBuffer(s[b]);s={},r={}}return{bind:o,update:a,dispose:g}}var Fb=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Di=null;function Ob(){return Di===null&&(Di=new Ti(Fb,16,16,Li,$t),Di.name="DFG_LUT",Di.minFilter=Nt,Di.magFilter=Nt,Di.wrapS=bi,Di.wrapT=bi,Di.generateMipmaps=!1,Di.needsUpdate=!0),Di}var Hc=class{constructor(e={}){let{canvas:t=Yp(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1,outputBufferType:p=Ln}=e;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=n.getContextAttributes().alpha}else x=o;let y=p,m=new Set([ic,nc,tc]),g=new Set([Ln,Dn,qr,Xs,Ql,ec]),b=new Uint32Array(4),T=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},S=null,v=null,f=[],_=[],R=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ii,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,L=!1,D=null,C=null,P=null,U=null;this._outputColorSpace=In;let O=0,V=0,z=null,k=-1,H=null,$=new ut,ee=new ut,de=null,W=new Je(0),Q=0,oe=t.width,xe=t.height,ae=1,Se=null,tt=null,Le=new ut(0,0,oe,xe),et=new ut(0,0,oe,xe),ft=!1,Xe=new Hs,kt=new Nl,yt=!1,qt=!1,At=new ct,qn=new F,nn=new ut,An={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Fn=!1;function On(){return z===null?ae:1}let G=n;function Bn(E,B){return t.getContext(E,B)}let Rt,Ct,fe,Xt,Oe,qe,I,w,q,ie,te,ue,pe,J,j,he,Ee,N,K,se,le,ve,_e;try{let E={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",Ye,!1),t.addEventListener("webglcontextrestored",Ie,!1),t.addEventListener("webglcontextcreationerror",ye,!1),G===null){let B="webgl2";if(G=Bn(B,E),G===null)throw Bn(B)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Be()}catch(E){throw t.removeEventListener("webglcontextlost",Ye,!1),t.removeEventListener("webglcontextrestored",Ie,!1),t.removeEventListener("webglcontextcreationerror",ye,!1),Ue("WebGLRenderer: "+E.message),E}function Be(){Rt=new Zy(G),Rt.init(),le=new Ib(G,Rt),Ct=new Oy(G,Rt,e,le),fe=new Rb(G,Rt),Ct.reversedDepthBuffer&&d&&fe.buffers.depth.setReversed(!0),C=G.createFramebuffer(),P=G.createFramebuffer(),U=G.createFramebuffer(),Xt=new Jy(G),Oe=new pb,qe=new Cb(G,Rt,fe,Oe,Ct,le,Xt),I=new Yy(A),w=new Kx(G),ve=new Uy(G,w),q=new $y(G,w,Xt,ve),ie=new Qy(G,q,w,ve,Xt),N=new jy(G,Ct,qe),j=new By(Oe),te=new fb(A,I,Rt,Ct,ve,j),ue=new Nb(A,Oe),pe=new gb,J=new Mb(Rt),Ee=new Ny(A,I,fe,ie,x,l),he=new Ab(A,ie,Ct),_e=new Ub(G,Xt,Ct,fe),K=new Fy(G,Rt,Xt),se=new Ky(G,Rt,Xt),Xt.programs=te.programs,A.capabilities=Ct,A.extensions=Rt,A.properties=Oe,A.renderLists=pe,A.shadowMap=he,A.state=fe,A.info=Xt}y!==Ln&&(R=new t1(y,t.width,t.height,a,s,r));let re=new td(A,G);this.xr=re,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){let E=Rt.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=Rt.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return ae},this.setPixelRatio=function(E){E===void 0||E===ae||(ae=E,this.setSize(oe,xe,!1))},this.getSize=function(E){return E.set(oe,xe)},this.setSize=function(E,B,Z=!0){if(re.isPresenting){Ge("WebGLRenderer: Can't change size while VR device is presenting.");return}oe=E,xe=B,t.width=Math.floor(E*ae),t.height=Math.floor(B*ae),Z===!0&&(t.style.width=E+"px",t.style.height=B+"px"),R!==null&&R.setSize(t.width,t.height),this.setViewport(0,0,E,B)},this.getDrawingBufferSize=function(E){return E.set(oe*ae,xe*ae).floor()},this.setDrawingBufferSize=function(E,B,Z){oe=E,xe=B,ae=Z,t.width=Math.floor(E*Z),t.height=Math.floor(B*Z),R!==null&&R.setSize(t.width,t.height),this.setViewport(0,0,E,B)},this.setEffects=function(E){if(y===Ln){Ue("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let B=0;B<E.length;B++)if(E[B].isOutputPass===!0){Ge("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy($)},this.getViewport=function(E){return E.copy(Le)},this.setViewport=function(E,B,Z,X){E.isVector4?Le.set(E.x,E.y,E.z,E.w):Le.set(E,B,Z,X),fe.viewport($.copy(Le).multiplyScalar(On()).round())},this.getScissor=function(E){return E.copy(et)},this.setScissor=function(E,B,Z,X){E.isVector4?et.set(E.x,E.y,E.z,E.w):et.set(E,B,Z,X),fe.scissor(ee.copy(et).multiplyScalar(On()).round())},this.getScissorTest=function(){return ft},this.setScissorTest=function(E){fe.setScissorTest(ft=E)},this.setOpaqueSort=function(E){Se=E},this.setTransparentSort=function(E){tt=E},this.getClearColor=function(E){return E.copy(Ee.getClearColor())},this.setClearColor=function(){Ee.setClearColor(...arguments)},this.getClearAlpha=function(){return Ee.getClearAlpha()},this.setClearAlpha=function(){Ee.setClearAlpha(...arguments)},this.clear=function(E=!0,B=!0,Z=!0){let X=0;if(E){let Y=!1;if(z!==null){let me=z.texture.format;Y=m.has(me)}if(Y){let me=z.texture.type,Ae=g.has(me),ge=Ee.getClearColor(),Me=Ee.getClearAlpha(),Pe=ge.r,He=ge.g,nt=ge.b;Ae?(b[0]=Pe,b[1]=He,b[2]=nt,b[3]=Me,G.clearBufferuiv(G.COLOR,0,b)):(T[0]=Pe,T[1]=He,T[2]=nt,T[3]=Me,G.clearBufferiv(G.COLOR,0,T))}else X|=G.COLOR_BUFFER_BIT}B&&(X|=G.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Z&&(X|=G.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),X!==0&&G.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),D=E},this.dispose=function(){t.removeEventListener("webglcontextlost",Ye,!1),t.removeEventListener("webglcontextrestored",Ie,!1),t.removeEventListener("webglcontextcreationerror",ye,!1),R!==null&&R.dispose(),Ee.dispose(),pe.dispose(),J.dispose(),qe.dispose(),Oe.dispose(),I.dispose(),ie.dispose(),q.dispose(),ve.dispose(),_e.dispose(),te.dispose(),re.dispose(),re.removeEventListener("sessionstart",Pf),re.removeEventListener("sessionend",Lf),Rs.stop()};function Ye(E){E.preventDefault(),Do("WebGLRenderer: Context Lost."),L=!0}function Ie(){Do("WebGLRenderer: Context Restored."),L=!1;let E=Xt.autoReset,B=he.enabled,Z=he.autoUpdate,X=he.needsUpdate,Y=he.type;Be(),Xt.autoReset=E,he.enabled=B,he.autoUpdate=Z,he.needsUpdate=X,he.type=Y}function ye(E){Ue("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Ze(E){let B=E.target;B.removeEventListener("dispose",Ze),Ht(B)}function Ht(E){Xn(E),Oe.remove(E)}function Xn(E){let B=Oe.get(E).programs;B!==void 0&&(B.forEach(function(Z){te.releaseProgram(Z)}),(E.isShaderMaterial||E.isNodeMaterial)&&te.releaseShaderCache(E))}this.renderBufferDirect=function(E,B,Z,X,Y,me){B===null&&(B=An);let Ae=Y.isMesh&&Y.matrixWorld.determinantAffine()<0,ge=Jg(E,B,Z,X,Y);fe.setMaterial(X,Ae);let Me=Z.index,Pe=1;if(X.wireframe===!0){if(Me=q.getWireframeAttribute(Z),Me===void 0)return;Pe=2}let He=Z.drawRange,nt=Z.attributes.position,Ce=He.start*Pe,je=(He.start+He.count)*Pe;me!==null&&(Ce=Math.max(Ce,me.start*Pe),je=Math.min(je,(me.start+me.count)*Pe)),Me!==null?(Ce=Math.max(Ce,0),je=Math.min(je,Me.count)):nt!=null&&(Ce=Math.max(Ce,0),je=Math.min(je,nt.count));let Ot=je-Ce;if(Ot<0||Ot===1/0)return;ve.setup(Y,X,ge,Z,Me);let vt,xt=K;if(Me!==null&&(vt=w.get(Me),xt=se,xt.setIndex(vt)),Y.isMesh)X.wireframe===!0?(fe.setLineWidth(X.wireframeLinewidth*On()),xt.setMode(G.LINES)):xt.setMode(G.TRIANGLES);else if(Y.isLine){let an=X.linewidth;an===void 0&&(an=1),fe.setLineWidth(an*On()),Y.isLineSegments?xt.setMode(G.LINES):Y.isLineLoop?xt.setMode(G.LINE_LOOP):xt.setMode(G.LINE_STRIP)}else Y.isPoints?xt.setMode(G.POINTS):Y.isSprite&&xt.setMode(G.TRIANGLES);if(Y.isBatchedMesh)if(Rt.get("WEBGL_multi_draw"))xt.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{let an=Y._multiDrawStarts,Re=Y._multiDrawCounts,gn=Y._multiDrawCount,pt=Me?w.get(Me).bytesPerElement:1,Cs=Oe.get(X).currentProgram.getUniforms();for(let ln=0;ln<gn;ln++)Cs.setValue(G,"_gl_DrawID",ln),xt.render(an[ln]/pt,Re[ln])}else if(Y.isInstancedMesh)xt.renderInstances(Ce,Ot,Y.count);else if(Z.isInstancedBufferGeometry){let an=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,Re=Math.min(Z.instanceCount,an);xt.renderInstances(Ce,Ot,Re)}else xt.render(Ce,Ot)};function If(E,B,Z,X){D!==null&&E.isNodeMaterial&&D.setObject(X,E),yt===!0&&j.setState(E,Z,!1),E.transparent===!0&&E.side===Ci&&E.forceSinglePass===!1?(E.side=_n,E.needsUpdate=!0,So(E,B,X),E.side=ps,E.needsUpdate=!0,So(E,B,X),E.side=Ci):So(E,B,X)}this.compile=function(E,B,Z=null){Z===null&&(Z=E),D!==null&&D.renderStart(E,B,Z),v=J.get(Z),v.init(B),_.push(v),Z.traverseVisible(function(Y){Y.isLight&&Y.layers.test(B.layers)&&(v.pushLight(Y),Y.castShadow&&v.pushShadow(Y))}),E!==Z&&E.traverseVisible(function(Y){Y.isLight&&Y.layers.test(B.layers)&&(v.pushLight(Y),Y.castShadow&&v.pushShadow(Y))}),v.setupLights(),D!==null&&D.updateLights(v.state.lightsArray),qt=this.localClippingEnabled,yt=j.init(this.clippingPlanes,qt),yt===!0&&j.setGlobalState(this.clippingPlanes,B),D!==null&&he.render(v.state.shadowsArray,Z,B);let X=new Set;return E.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;let me=Y.material;if(me)if(Array.isArray(me))for(let Ae=0;Ae<me.length;Ae++){let ge=me[Ae];If(ge,Z,B,Y),X.add(ge)}else If(me,Z,B,Y),X.add(me)}),v=_.pop(),D!==null&&D.renderEnd(),X},this.compileAsync=function(E,B,Z=null){let X=this.compile(E,B,Z);return new Promise(Y=>{function me(){if(X.forEach(function(Ae){let Me=Oe.get(Ae).currentProgram;(Me===void 0||Me.isReady())&&X.delete(Ae)}),X.size===0){Y(E);return}setTimeout(me,10)}Rt.get("KHR_parallel_shader_compile")!==null?me():setTimeout(me,10)})};let Uu=null;function $g(E){Uu&&Uu(E)}function Pf(){Rs.stop()}function Lf(){Rs.start()}let Rs=new Sm;Rs.setAnimationLoop($g),typeof self<"u"&&Rs.setContext(self),this.setAnimationLoop=function(E){Uu=E,re.setAnimationLoop(E),E===null?Rs.stop():Rs.start()},re.addEventListener("sessionstart",Pf),re.addEventListener("sessionend",Lf),this.render=function(E,B){if(B!==void 0&&B.isCamera!==!0){Ue("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;D!==null&&D.renderStart(E,B);let Z=re.enabled===!0&&re.isPresenting===!0,X=R!==null&&(z===null||Z)&&R.begin(A,z);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),re.enabled===!0&&re.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(re.cameraAutoUpdate===!0&&re.updateCamera(B),B=re.getCamera()),E.isScene===!0&&E.onBeforeRender(A,E,B,z),v=J.get(E,_.length),v.init(B),v.state.textureUnits=qe.getTextureUnits(),_.push(v),At.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),B.isArrayCamera?kt.setFromArrayCamera(B):Xe.setFromProjectionMatrix(At,kn,B.reversedDepth),qt=this.localClippingEnabled,yt=j.init(this.clippingPlanes,qt),S=pe.get(E,f.length),S.init(),f.push(S),this.info.render.frame++,re.enabled===!0&&re.isPresenting===!0){let Ae=A.xr.getDepthSensingMesh();Ae!==null&&Fu(Ae,B,-1/0,A.sortObjects)}Fu(E,B,0,A.sortObjects),S.finish(),D!==null&&D.updateLights(v.state.lightsArray),A.sortObjects===!0&&S.sort(Se,tt),Fn=re.enabled===!1||re.isPresenting===!1||re.hasDepthSensing()===!1,Fn&&Ee.addToRenderList(S,E),this.info.autoReset===!0&&this.info.reset(),yt===!0&&j.beginShadows();let Y=v.state.shadowsArray;if(he.render(Y,E,B),yt===!0&&j.endShadows(),(X&&R.hasRenderPass())===!1){let Ae=S.opaque,ge=S.transmissive;if(v.setupLights(),B.isArrayCamera){let Me=B.cameras;if(ge.length>0)for(let Pe=0,He=Me.length;Pe<He;Pe++){let nt=Me[Pe];Nf(Ae,ge,E,nt)}Fn&&Ee.render(E);for(let Pe=0,He=Me.length;Pe<He;Pe++){let nt=Me[Pe];Df(S,E,nt,nt.viewport)}}else ge.length>0&&Nf(Ae,ge,E,B),Fn&&Ee.render(E),Df(S,E,B)}z!==null&&V===0&&(qe.updateMultisampleRenderTarget(z),qe.updateRenderTargetMipmap(z)),X&&R.end(A),E.isScene===!0&&E.onAfterRender(A,E,B),ve.resetDefaultState(),k=-1,H=null,_.pop(),_.length>0?(v=_[_.length-1],qe.setTextureUnits(v.state.textureUnits),yt===!0&&j.setGlobalState(A.clippingPlanes,v.state.camera)):v=null,f.pop(),f.length>0?S=f[f.length-1]:S=null,D!==null&&D.renderEnd()};function Fu(E,B,Z,X){if(E.visible===!1)return;if(E.layers.test(B.layers)){if(E.isGroup)Z=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(B);else if(E.isLight)v.pushLight(E),E.castShadow&&v.pushShadow(E);else if(E.isSprite){let Ae=B.isArrayCamera?kt:Xe;if(!E.frustumCulled||E.intersectsFrustum(Ae)){X&&nn.setFromMatrixPosition(E.matrixWorld).applyMatrix4(At);let ge=ie.update(E),Me=E.material;Me.visible&&S.push(E,ge,Me,Z,nn.z,null,B)}}else if(E.isMesh||E.isLine||E.isPoints){let Ae=B.isArrayCamera?kt:Xe;if(!E.frustumCulled||E.intersectsFrustum(Ae)){let ge=ie.update(E),Me=E.material;if(X&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),nn.copy(E.boundingSphere.center)):(ge.boundingSphere===null&&ge.computeBoundingSphere(),nn.copy(ge.boundingSphere.center)),nn.applyMatrix4(E.matrixWorld).applyMatrix4(At)),Array.isArray(Me)){let Pe=ge.groups;for(let He=0,nt=Pe.length;He<nt;He++){let Ce=Pe[He],je=Me[Ce.materialIndex];je&&je.visible&&S.push(E,ge,je,Z,nn.z,Ce,B)}}else Me.visible&&S.push(E,ge,Me,Z,nn.z,null,B)}}}let me=E.children;for(let Ae=0,ge=me.length;Ae<ge;Ae++)Fu(me[Ae],B,Z,X)}function Df(E,B,Z,X){let{opaque:Y,transmissive:me,transparent:Ae}=E;v.setupLightsView(Z),yt===!0&&j.setGlobalState(A.clippingPlanes,Z),X&&fe.viewport($.copy(X)),Y.length>0&&Ga(Y,B,Z),me.length>0&&Ga(me,B,Z),Ae.length>0&&Ga(Ae,B,Z),fe.buffers.depth.setTest(!0),fe.buffers.depth.setMask(!0),fe.buffers.color.setMask(!0),fe.setPolygonOffset(!1)}function Nf(E,B,Z,X){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;if(v.state.transmissionRenderTarget[X.id]===void 0){let Ce=Rt.has("EXT_color_buffer_half_float")||Rt.has("EXT_color_buffer_float");v.state.transmissionRenderTarget[X.id]=new It(1,1,{generateMipmaps:!0,type:Ce?$t:Ln,minFilter:ii,samples:Math.max(4,Ct.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:it.workingColorSpace})}let me=v.state.transmissionRenderTarget[X.id],Ae=X.viewport||$;me.setSize(Ae.z*A.transmissionResolutionScale,Ae.w*A.transmissionResolutionScale);let ge=A.getRenderTarget(),Me=A.getActiveCubeFace(),Pe=A.getActiveMipmapLevel();A.setRenderTarget(me),A.getClearColor(W),Q=A.getClearAlpha(),Q<1&&A.setClearColor(16777215,.5),A.clear(),Fn&&Ee.render(Z);let He=A.toneMapping;A.toneMapping=Ii;let nt=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),v.setupLightsView(X),yt===!0&&j.setGlobalState(A.clippingPlanes,X),Ga(E,Z,X),qe.updateMultisampleRenderTarget(me),qe.updateRenderTargetMipmap(me),Rt.has("WEBGL_multisampled_render_to_texture")===!1){let Ce=!1;for(let je=0,Ot=B.length;je<Ot;je++){let vt=B[je],{object:xt,geometry:an,material:Re,group:gn}=vt;if(Re.side===Ci&&xt.layers.test(X.layers)){let pt=Re.side;Re.side=_n,Re.needsUpdate=!0,Uf(xt,Z,X,an,Re,gn),Re.side=pt,Re.needsUpdate=!0,Ce=!0}}Ce===!0&&(qe.updateMultisampleRenderTarget(me),qe.updateRenderTargetMipmap(me))}A.setRenderTarget(ge,Me,Pe),A.setClearColor(W,Q),nt!==void 0&&(X.viewport=nt),A.toneMapping=He}function Ga(E,B,Z){let X=B.isScene===!0?B.overrideMaterial:null;for(let Y=0,me=E.length;Y<me;Y++){let Ae=E[Y],{object:ge,geometry:Me,group:Pe}=Ae,He=Ae.material;He.allowOverride===!0&&X!==null&&(He=X),ge.layers.test(Z.layers)&&Uf(ge,B,Z,Me,He,Pe)}}function Uf(E,B,Z,X,Y,me){D!==null&&Y.isNodeMaterial&&D.setObject(E,Y),E.onBeforeRender(A,B,Z,X,Y,me),E.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),Y.onBeforeRender(A,B,Z,X,E,me),Y.transparent===!0&&Y.side===Ci&&Y.forceSinglePass===!1?(Y.side=_n,Y.needsUpdate=!0,A.renderBufferDirect(Z,B,X,Y,E,me),Y.side=ps,Y.needsUpdate=!0,A.renderBufferDirect(Z,B,X,Y,E,me),Y.side=Ci):A.renderBufferDirect(Z,B,X,Y,E,me),E.onAfterRender(A,B,Z,X,Y,me)}function Ff(E){let B=0;for(let Z of E)Z.texture!==null&&B++;return B}function So(E,B,Z){B.isScene!==!0&&(B=An);let X=Oe.get(E),Y=v.state.lights,me=v.state.shadowsArray,Ae=Y.state.version,ge=te.getParameters(E,Y.state,me,B,Z,v.state.lightProbeGridArray),Me=te.getProgramCacheKey(ge),Pe=X.programs;X.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?B.environment:null,X.fog=B.fog;let He=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;X.envMap=I.get(E.envMap||X.environment,He),X.envMapRotation=X.environment!==null&&E.envMap===null?B.environmentRotation:E.envMapRotation,Pe===void 0&&(E.addEventListener("dispose",Ze),Pe=new Map,X.programs=Pe,X.programVariants=new Map);let nt=Pe.get(Me);if(nt!==void 0){if(X.currentProgram===nt&&X.lightsStateVersion===Ae)return Bf(E,ge),nt}else ge.uniforms=te.getUniforms(E),D!==null&&E.isNodeMaterial&&D.build(E,Z,ge),E.onBeforeCompile(ge,A),nt=te.acquireProgram(ge,Me),Pe.set(Me,nt),X.uniforms=ge.uniforms;let Ce=X.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Ce.clippingPlanes=j.uniform),Bf(E,ge),X.needsLights=Qg(E),X.lightsStateVersion=Ae,X.needsLights&&(Ce.ambientLightColor.value=Y.state.ambient,Ce.sunLights.value=Y.state.sun,Ce.sunLightShadows.value=Y.state.sunShadow,Ce.directionalLights.value=Y.state.directional,Ce.directionalLightShadows.value=Y.state.directionalShadow,Ce.spotLights.value=Y.state.spot,Ce.spotLightShadows.value=Y.state.spotShadow,Ce.rectAreaLights.value=Y.state.rectArea,Ce.ltc_1.value=Y.state.rectAreaLTC1,Ce.ltc_2.value=Y.state.rectAreaLTC2,Ce.pointLights.value=Y.state.point,Ce.pointLightShadows.value=Y.state.pointShadow,Ce.hemisphereLights.value=Y.state.hemi,Ce.sunShadowMatrix.value=Y.state.sunShadowMatrix,Ce.sunShadowCascade.value=Y.state.sunShadowCascade,Ce.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,Ce.spotLightMatrix.value=Y.state.spotLightMatrix,Ce.spotLightMap.value=Y.state.spotLightMap,Ce.pointShadowMatrix.value=Y.state.pointShadowMatrix),X.numLightProbeGrids=Ff(v.state.lightProbeGridArray),X.currentProgram=nt,X.uniformsList=null,nt}function Kg(E,B,Z,X,Y){let me=Oe.get(E),Ae=me.currentProgram.id+","+X+","+Y,ge=me.programVariants.get(Ae);return ge===void 0?(ge=So(E,B,Z),me.programVariants.set(Ae,ge)):(me.currentProgram=ge,me.uniformsList=null,me.outputColorSpace=X,me.toneMapping=Y),ge}function Of(E){if(E.uniformsList===null){let B=E.currentProgram.getUniforms();E.uniformsList=Xr.seqWithValue(B.seq,E.uniforms)}return E.uniformsList}function Bf(E,B){let Z=Oe.get(E);Z.outputColorSpace=B.outputColorSpace,Z.batching=B.batching,Z.batchingColor=B.batchingColor,Z.instancing=B.instancing,Z.instancingColor=B.instancingColor,Z.instancingMorph=B.instancingMorph,Z.skinning=B.skinning,Z.morphTargets=B.morphTargets,Z.morphNormals=B.morphNormals,Z.morphColors=B.morphColors,Z.morphTargetsCount=B.morphTargetsCount,Z.numClippingPlanes=B.numClippingPlanes,Z.numIntersection=B.numClipIntersection,Z.vertexAlphas=B.vertexAlphas,Z.vertexTangents=B.vertexTangents,Z.toneMapping=B.toneMapping}function Jg(E,B,Z,X,Y){B.isScene!==!0&&(B=An),qe.resetTextureUnits();let me=B.fog,Ae=X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial?B.environment:null,ge=z===null?A.outputColorSpace:z.isXRRenderTarget===!0?z.texture.colorSpace:it.workingColorSpace,Me=X.isMeshStandardMaterial||X.isMeshLambertMaterial&&!X.envMap||X.isMeshPhongMaterial&&!X.envMap,Pe=I.get(X.envMap||Ae,Me),He=X.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,nt=!!Z.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Ce=!!Z.morphAttributes.position,je=!!Z.morphAttributes.normal,Ot=!!Z.morphAttributes.color,vt=Ii;X.toneMapped&&(z===null||z.isXRRenderTarget===!0)&&(vt=A.toneMapping);let xt=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,an=xt!==void 0?xt.length:0,Re=Oe.get(X),gn=v.state.lights;if(yt===!0&&(qt===!0||E!==H)){let bt=E===H&&X.id===k;j.setState(X,E,bt)}let pt=!1,Cs=!1;X.version===Re.__version?Re.needsLights&&Re.lightsStateVersion!==gn.state.version||Y.isBatchedMesh&&Re.batching===!1||!Y.isBatchedMesh&&Re.batching===!0||Y.isBatchedMesh&&Re.batchingColor===!0&&Y._colorsTexture===null||Y.isBatchedMesh&&Re.batchingColor===!1&&Y._colorsTexture!==null||Y.isInstancedMesh&&Re.instancing===!1||!Y.isInstancedMesh&&Re.instancing===!0||Y.isSkinnedMesh&&Re.skinning===!1||!Y.isSkinnedMesh&&Re.skinning===!0||Y.isInstancedMesh&&Re.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&Re.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&Re.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&Re.instancingMorph===!1&&Y.morphTexture!==null||Re.envMap!==Pe||X.fog===!0&&Re.fog!==me||Re.numClippingPlanes!==void 0&&(Re.numClippingPlanes!==j.numPlanes||Re.numIntersection!==j.numIntersection)||Re.vertexAlphas!==He||Re.vertexTangents!==nt||Re.morphTargets!==Ce||Re.morphNormals!==je||Re.morphColors!==Ot||Re.morphTargetsCount!==an||Re.numLightProbeGrids!==Ff(v.state.lightProbeGridArray)?pt=!0:(Re.outputColorSpace!==ge||Re.toneMapping!==vt)&&(Cs=!0):(pt=!0,Re.__version=X.version);let ln=Re.currentProgram;(pt===!0||Cs===!0)&&(ln=Cs===!0?Kg(X,B,Y,ge,vt):So(X,B,Y),D&&X.isNodeMaterial&&D.onUpdateProgram(X,ln,Re));let Wa=!1,is=!1,Is=!1,lt=ln.getUniforms(),en=Re.uniforms;if(fe.useProgram(ln.program)&&(Wa=!0,is=!0,Is=!0),X.id!==k&&(k=X.id,is=!0),Wa||H!==E){fe.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),lt.setValue(G,"projectionMatrix",E.projectionMatrix),lt.setValue(G,"viewMatrix",E.matrixWorldInverse);let Yt=lt.map.cameraPosition;Yt!==void 0&&Yt.setValue(G,qn.setFromMatrixPosition(E.matrixWorld)),Ct.logarithmicDepthBuffer&&lt.setValue(G,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&lt.setValue(G,"isOrthographic",E.isOrthographicCamera===!0),H!==E&&(H=E,is=!0,Is=!0)}if(Re.needsLights&&(gn.state.sunShadowMap.length>0&&lt.setValue(G,"sunShadowMap",gn.state.sunShadowMap,qe),gn.state.directionalShadowMap.length>0&&lt.setValue(G,"directionalShadowMap",gn.state.directionalShadowMap,qe),gn.state.spotShadowMap.length>0&&lt.setValue(G,"spotShadowMap",gn.state.spotShadowMap,qe),gn.state.pointShadowMap.length>0&&lt.setValue(G,"pointShadowMap",gn.state.pointShadowMap,qe)),Y.isSkinnedMesh){lt.setOptional(G,Y,"bindMatrix"),lt.setOptional(G,Y,"bindMatrixInverse");let bt=Y.skeleton;bt&&(bt.boneTexture===null&&bt.computeBoneTexture(),lt.setValue(G,"boneTexture",bt.boneTexture,qe))}Y.isBatchedMesh&&(lt.setOptional(G,Y,"batchingTexture"),lt.setValue(G,"batchingTexture",Y._matricesTexture,qe),lt.setOptional(G,Y,"batchingIdTexture"),lt.setValue(G,"batchingIdTexture",Y._indirectTexture,qe),lt.setOptional(G,Y,"batchingColorTexture"),Y._colorsTexture!==null&&lt.setValue(G,"batchingColorTexture",Y._colorsTexture,qe));let Yn=Z.morphAttributes;if((Yn.position!==void 0||Yn.normal!==void 0||Yn.color!==void 0)&&N.update(Y,Z,ln),(is||Re.receiveShadow!==Y.receiveShadow)&&(Re.receiveShadow=Y.receiveShadow,lt.setValue(G,"receiveShadow",Y.receiveShadow)),(X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial)&&X.envMap===null&&B.environment!==null&&(en.envMapIntensity.value=B.environmentIntensity),en.dfgLUT!==void 0&&(en.dfgLUT.value=Ob()),is){if(lt.setValue(G,"toneMappingExposure",A.toneMappingExposure),Re.needsLights&&jg(en,Is),me&&X.fog===!0&&ue.refreshFogUniforms(en,me),ue.refreshMaterialUniforms(en,X,ae,xe,v.state.transmissionRenderTarget[E.id]),Re.needsLights&&Re.numLightProbeGrids>0){let bt=M,Yt=0;for(let xi of v.state.lightProbeGridArray)xi.texture!==null&&(bt.textures[Yt]=xi.texture,bt.min[Yt]=xi.boundingBox.min,bt.max[Yt]=xi.boundingBox.max,bt.resolution[Yt]=xi.resolution,bt.intensity[Yt]=xi.intensity,Yt++);for(let xi in bt)bt[xi].length=Yt;en.probesSH.value=bt.textures,en.probesMin.value=bt.min,en.probesMax.value=bt.max,en.probesResolution.value=bt.resolution,en.probesIntensity.value=bt.intensity}Xr.upload(G,Of(Re),en,qe)}if(X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(Xr.upload(G,Of(Re),en,qe),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&lt.setValue(G,"center",Y.center),lt.setValue(G,"modelViewMatrix",Y.modelViewMatrix),lt.setValue(G,"normalMatrix",Y.normalMatrix),lt.setValue(G,"modelMatrix",Y.matrixWorld),X.uniformsGroups!==void 0){let bt=X.uniformsGroups;for(let Yt=0,xi=bt.length;Yt<xi;Yt++){let kf=bt[Yt];_e.update(kf,ln),_e.bind(kf,ln)}}return ln}function jg(E,B){E.ambientLightColor.needsUpdate=B,E.sunLights.needsUpdate=B,E.sunLightShadows.needsUpdate=B,E.directionalLights.needsUpdate=B,E.directionalLightShadows.needsUpdate=B,E.pointLights.needsUpdate=B,E.pointLightShadows.needsUpdate=B,E.spotLights.needsUpdate=B,E.spotLightShadows.needsUpdate=B,E.rectAreaLights.needsUpdate=B,E.hemisphereLights.needsUpdate=B}function Qg(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return O},this.getActiveMipmapLevel=function(){return V},this.getRenderTarget=function(){return z},this.setRenderTargetTextures=function(E,B,Z){let X=Oe.get(E);X.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1&&(X.__useRenderToTexture=!1),Oe.get(E.texture).__webglTexture=B,Oe.get(E.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:Z,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,B){let Z=Oe.get(E);Z.__webglFramebuffer=B,Z.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(E,B=0,Z=0){z=E,O=B,V=Z;let X=null,Y=!1,me=!1;if(E){let ge=Oe.get(E);if(ge.__useDefaultFramebuffer!==void 0){fe.bindFramebuffer(G.FRAMEBUFFER,ge.__webglFramebuffer),$.copy(E.viewport),ee.copy(E.scissor),de=E.scissorTest,fe.viewport($),fe.scissor(ee),fe.setScissorTest(de),k=-1;return}else if(ge.__webglFramebuffer===void 0)qe.setupRenderTarget(E);else if(ge.__hasExternalTextures)qe.rebindTextures(E,Oe.get(E.texture).__webglTexture,Oe.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let He=E.depthTexture;if(ge.__boundDepthTexture!==He){if(He!==null&&Oe.has(He)&&(E.width!==He.image.width||E.height!==He.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");qe.setupDepthRenderbuffer(E)}}let Me=E.texture;(Me.isData3DTexture||Me.isDataArrayTexture||Me.isCompressedArrayTexture)&&(me=!0);let Pe=Oe.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Pe[B])?X=Pe[B][Z]:X=Pe[B],Y=!0):E.samples>0&&qe.useMultisampledRTT(E)===!1?X=Oe.get(E).__webglMultisampledFramebuffer:Array.isArray(Pe)?X=Pe[Z]:X=Pe,$.copy(E.viewport),ee.copy(E.scissor),de=E.scissorTest}else $.copy(Le).multiplyScalar(ae).round(),ee.copy(et).multiplyScalar(ae).round(),de=ft;if(Z!==0&&(X=C),fe.bindFramebuffer(G.FRAMEBUFFER,X)&&fe.drawBuffers(E,X),fe.viewport($),fe.scissor(ee),fe.setScissorTest(de),Y){let ge=Oe.get(E.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_CUBE_MAP_POSITIVE_X+B,ge.__webglTexture,Z)}else if(me){let ge=B;for(let Me=0;Me<E.textures.length;Me++){let Pe=Oe.get(E.textures[Me]);G.framebufferTextureLayer(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0+Me,Pe.__webglTexture,Z,ge)}}else if(E!==null&&Z!==0){let ge=Oe.get(E.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,ge.__webglTexture,Z)}k=-1};function zf(E){let B=Oe.get(E);return(B.__readFormat!==E.format||B.__readType!==E.type)&&(B.__readFormat=E.format,B.__readType=E.type,B.__formatReadable=Ct.textureFormatReadable(E.format),B.__typeReadable=Ct.textureTypeReadable(E.type)),B}this.readRenderTargetPixels=function(E,B,Z,X,Y,me,Ae,ge=0){if(!(E&&E.isWebGLRenderTarget)){Ue("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Me=Oe.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Ae!==void 0&&(Me=Me[Ae]),Array.isArray(Me)&&(Me=Me[0]),Me){let Pe=fe.getBoundFramebuffer(G.READ_FRAMEBUFFER);fe.bindFramebuffer(G.READ_FRAMEBUFFER,Me);try{let He=E.textures[ge],nt=He.format,Ce=He.type;E.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+ge);let je=zf(He);if(je.__formatReadable===!1){Ue("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(je.__typeReadable===!1){Ue("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=E.width-X&&Z>=0&&Z<=E.height-Y&&G.readPixels(B,Z,X,Y,le.convert(nt),le.convert(Ce),me)}finally{fe.bindFramebuffer(G.READ_FRAMEBUFFER,Pe)}}},this.readRenderTargetPixelsAsync=async function(E,B,Z,X,Y,me,Ae,ge=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Me=Oe.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Ae!==void 0&&(Me=Me[Ae]),Array.isArray(Me)&&(Me=Me[0]),Me)if(B>=0&&B<=E.width-X&&Z>=0&&Z<=E.height-Y){let Pe=fe.getBoundFramebuffer(G.READ_FRAMEBUFFER);fe.bindFramebuffer(G.READ_FRAMEBUFFER,Me);let He=E.textures[ge],nt=He.format,Ce=He.type;E.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+ge);let je=zf(He);if(je.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(je.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ot=G.createBuffer();G.bindBuffer(G.PIXEL_PACK_BUFFER,Ot),G.bufferData(G.PIXEL_PACK_BUFFER,me.byteLength,G.STREAM_READ),G.readPixels(B,Z,X,Y,le.convert(nt),le.convert(Ce),0),G.bindBuffer(G.PIXEL_PACK_BUFFER,null),fe.bindFramebuffer(G.READ_FRAMEBUFFER,Pe);let vt=G.fenceSync(G.SYNC_GPU_COMMANDS_COMPLETE,0);return G.flush(),await $p(G,vt,4),G.bindBuffer(G.PIXEL_PACK_BUFFER,Ot),G.getBufferSubData(G.PIXEL_PACK_BUFFER,0,me),G.bindBuffer(G.PIXEL_PACK_BUFFER,null),G.deleteBuffer(Ot),G.deleteSync(vt),me}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,B=null,Z=0){let X=Math.pow(2,-Z),Y=Math.floor(E.image.width*X),me=Math.floor(E.image.height*X),Ae=B!==null?B.x:0,ge=B!==null?B.y:0;qe.setTexture2D(E,0),fe.activeTexture(G.TEXTURE0),G.copyTexSubImage2D(G.TEXTURE_2D,Z,0,0,Ae,ge,Y,me),fe.unbindTexture()},this.copyTextureToTexture=function(E,B,Z=null,X=null,Y=0,me=0){let Ae,ge,Me,Pe,He,nt,Ce,je,Ot,vt=E.isCompressedTexture?E.mipmaps[me]:E.image;if(Z!==null)Ae=Z.max.x-Z.min.x,ge=Z.max.y-Z.min.y,Me=Z.isBox3?Z.max.z-Z.min.z:1,Pe=Z.min.x,He=Z.min.y,nt=Z.isBox3?Z.min.z:0;else{let lt=Math.pow(2,-Y);Ae=Math.floor(E.width*lt),ge=Math.floor(E.height*lt),E.isDataArrayTexture?Me=vt.depth:E.isData3DTexture?Me=Math.floor(vt.depth*lt):Me=1,Pe=0,He=0,nt=0}X!==null?(Ce=X.x,je=X.y,Ot=X.z):(Ce=0,je=0,Ot=0);let xt=le.convert(B.format),an=le.convert(B.type),Re;B.isData3DTexture?(qe.setTexture3D(B,0),Re=G.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(qe.setTexture2DArray(B,0),Re=G.TEXTURE_2D_ARRAY):(qe.setTexture2D(B,0),Re=G.TEXTURE_2D),fe.activeTexture(G.TEXTURE0),fe.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,B.flipY),fe.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),fe.pixelStorei(G.UNPACK_ALIGNMENT,B.unpackAlignment);let gn=fe.getParameter(G.UNPACK_ROW_LENGTH),pt=fe.getParameter(G.UNPACK_IMAGE_HEIGHT),Cs=fe.getParameter(G.UNPACK_SKIP_PIXELS),ln=fe.getParameter(G.UNPACK_SKIP_ROWS),Wa=fe.getParameter(G.UNPACK_SKIP_IMAGES);fe.pixelStorei(G.UNPACK_ROW_LENGTH,vt.width),fe.pixelStorei(G.UNPACK_IMAGE_HEIGHT,vt.height),fe.pixelStorei(G.UNPACK_SKIP_PIXELS,Pe),fe.pixelStorei(G.UNPACK_SKIP_ROWS,He),fe.pixelStorei(G.UNPACK_SKIP_IMAGES,nt);let is=E.isDataArrayTexture||E.isData3DTexture,Is=B.isDataArrayTexture||B.isData3DTexture;if(E.isDepthTexture){let lt=Oe.get(E),en=Oe.get(B),Yn=Oe.get(lt.__renderTarget),bt=Oe.get(en.__renderTarget);fe.bindFramebuffer(G.READ_FRAMEBUFFER,Yn.__webglFramebuffer),fe.bindFramebuffer(G.DRAW_FRAMEBUFFER,bt.__webglFramebuffer);for(let Yt=0;Yt<Me;Yt++)is&&(G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Oe.get(E).__webglTexture,Y,nt+Yt),G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Oe.get(B).__webglTexture,me,Ot+Yt)),G.blitFramebuffer(Pe,He,Pe+Ae,He+ge,Ce,je,Ce+Ae,je+ge,G.DEPTH_BUFFER_BIT,G.NEAREST);fe.bindFramebuffer(G.READ_FRAMEBUFFER,null),fe.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else if(Y!==0||E.isRenderTargetTexture||Oe.has(E)){let lt=Oe.get(E),en=Oe.get(B);fe.bindFramebuffer(G.READ_FRAMEBUFFER,P),fe.bindFramebuffer(G.DRAW_FRAMEBUFFER,U);for(let Yn=0;Yn<Me;Yn++)is?G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,lt.__webglTexture,Y,nt+Yn):G.framebufferTexture2D(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,lt.__webglTexture,Y),Is?G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,en.__webglTexture,me,Ot+Yn):G.framebufferTexture2D(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,en.__webglTexture,me),Y!==0?G.blitFramebuffer(Pe,He,Pe+Ae,He+ge,Ce,je,Ce+Ae,je+ge,G.COLOR_BUFFER_BIT,G.NEAREST):Is?G.copyTexSubImage3D(Re,me,Ce,je,Ot+Yn,Pe,He,Ae,ge):G.copyTexSubImage2D(Re,me,Ce,je,Pe,He,Ae,ge);fe.bindFramebuffer(G.READ_FRAMEBUFFER,null),fe.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else Is?E.isDataTexture||E.isData3DTexture?G.texSubImage3D(Re,me,Ce,je,Ot,Ae,ge,Me,xt,an,vt.data):B.isCompressedArrayTexture?G.compressedTexSubImage3D(Re,me,Ce,je,Ot,vt.width,vt.height,Me,xt,vt.data):G.texSubImage3D(Re,me,Ce,je,Ot,Ae,ge,Me,xt,an,vt):E.isDataTexture?G.texSubImage2D(G.TEXTURE_2D,me,Ce,je,Ae,ge,xt,an,vt.data):E.isCompressedTexture?G.compressedTexSubImage2D(G.TEXTURE_2D,me,Ce,je,vt.width,vt.height,xt,vt.data):G.texSubImage2D(G.TEXTURE_2D,me,Ce,je,Ae,ge,xt,an,vt);fe.pixelStorei(G.UNPACK_ROW_LENGTH,gn),fe.pixelStorei(G.UNPACK_IMAGE_HEIGHT,pt),fe.pixelStorei(G.UNPACK_SKIP_PIXELS,Cs),fe.pixelStorei(G.UNPACK_SKIP_ROWS,ln),fe.pixelStorei(G.UNPACK_SKIP_IMAGES,Wa),me===0&&B.generateMipmaps===!0&&B.mipmapsAutoUpdate===!0&&G.generateMipmap(Re),fe.unbindTexture()},this.initRenderTarget=function(E){Oe.get(E).__webglFramebuffer===void 0&&qe.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?qe.setTextureCube(E,0):E.isData3DTexture?qe.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?qe.setTexture2DArray(E,0):qe.setTexture2D(E,0),fe.unbindTexture()},this.resetState=function(){O=0,V=0,z=null,fe.reset(),ve.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return kn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=it._getDrawingBufferColorSpace(e),t.unpackColorSpace=it._getUnpackColorSpace()}};var ot=matchMedia("(prefers-reduced-motion: reduce)").matches,_t=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),Ke=(i,e,t)=>i+(e-i)*t,Ne=i=>(i=_t(i))*i*(3-2*i),jt=i=>(i=_t(i))*i*i*(i*(i*6-15)+10),Wc=i=>1-(1-_t(i))**3,Nm=(i,e=1.5)=>1+(e+1)*(_t(i)-1)**3+e*(_t(i)-1)**2,aa=(i,e,t,n)=>i+(e-i)*(1-Math.exp(-t*n)),nd=Number(/^#gently-(\d)$/.exec(location.hash)?.[1]??0);function Bb(){nd>=3||(location.replace(`#gently-${nd+1}`),location.reload())}function Um({step:i=()=>{},draw:e=()=>{},resize:t=()=>{},highest:n=2,lowest:s=.6}){let r=Math.max(s,Math.min(devicePixelRatio||1,n)*.6**nd),o=[],a=!1,l,c,u,h=[],d=0,p,x={time:0,paused:!1,seeking:!1,deferPaint:!1,layers:new Set,idle:0,W:innerWidth,H:innerHeight,isTall:innerWidth<innerHeight*.95,touched(){x.idle=0},followAudio(S){c=S,u=void 0},during(S,v=()=>{}){return new Promise(f=>o.push({t:0,seconds:S,fn:v,done:f}))},wait:S=>x.during(S),until(S,v=1/0){return new Promise(f=>o.push({t:0,seconds:v,test:S,done:f}))},async run(S,v=1/30){x.seeking=!0;try{for(let f=0;f<S;f+=v){b(v);for(let _=0;_<6;_++)await null}m(v)}finally{x.seeking=!1}},sharpen(S=2){a=!0,r=S,y()},async start(S){y(),addEventListener("resize",y),document.addEventListener("visibilitychange",()=>{l=void 0}),addEventListener("webglcontextlost",Bb,{capture:!0});for(let v of["pointerdown","pointermove","keydown","wheel"])addEventListener(v,f=>(v!=="pointermove"||f.buttons||f.pointerType==="mouse")&&x.touched(),{capture:!0,passive:!0});S&&await g(S),requestAnimationFrame(M)}};function y(){x.W=innerWidth,x.H=innerHeight,x.isTall=innerWidth<innerHeight*.95,x.ratio=r,t({W:x.W,H:x.H,ratio:r}),x.paused&&m(0)}function m(S){if(e(S),!x.isBlind)for(let v of x.layers)v(x)}async function g(S){let{render:v,debug:f}=S;f.checkShaderErrors=!1,S.render=(R,A)=>S.compile(R,A);try{e(0)}finally{S.render=v,S.setRenderTarget(null)}let _=performance.now()+6e3;for(;performance.now()<_&&!S.info.programs.every(R=>R.isReady());)await new Promise(R=>setTimeout(R,30))}function b(S){x.time+=S,x.idle+=S;let v=o;o=[];for(let f of v){if(f.t+=S,f.test){let _=!!f.test();_||f.t>=f.seconds?f.done(_):o.push(f);continue}f.fn(f.seconds>0?_t(f.t/f.seconds):1,f.t),f.t>=f.seconds?f.done():o.push(f)}i(S,x.time)}function T(S){if(a||S>.4||(d+=S,h.push(S)<30&&(h.length<9||d<.8)))return;let v=h.sort((f,_)=>f-_)[h.length>>1];h=[],d=0,p&&v>p.usual*.9?(p.isAgain||r<=s?(r=p.ratio,a=!0):(p.isAgain=!0,r=Math.max(s,r*.65)),y()):v>.026&&r>s?(p={ratio:r,usual:v},r=Math.max(s,r*_t(Math.sqrt(.018/v),.5,.85)),y()):p=void 0}function M(S){if(x.paused||document.hidden){l=void 0,requestAnimationFrame(M);return}let v=l===void 0?0:(S-l)/1e3,f=c?.state==="running"?Math.round(c.currentTime*c.sampleRate):void 0,R=v>0&&f!==void 0&&u!==void 0?Math.max(0,f-u)/c.sampleRate:Math.max(0,v);u=f,l=S,v>0&&T(v);let A=Math.min(2,R),L=Math.ceil(A/.05)||1;for(let D=0;D<L;D++)b(A/L);x.deferPaint||m(Math.min(.05,R)),requestAnimationFrame(M)}return x}var{abs:$r,sin:la,cos:Fm,min:Sn,max:Ks,floor:Zi}=Math;function Kr(i,e){for(let[t,n]of e)i.addColorStop(t,n);return i}function zb(i,e,t,n){let s=e/2,r=t*.94,o=Sn(e,t);i.fillStyle=Kr(i.createLinearGradient(0,0,0,t),[[0,"#030919"],[.34,"#0a2036"],[.62,"#194155"],[.8,"#517078"],[1,"#f5b879"]]),i.fillRect(0,0,e,t),i.fillStyle=Kr(i.createRadialGradient(s,r,0,s,r,Ks(e*.43,t*.8)),[[0,"#fff3ba"],[.13,"#ffbd70df"],[.32,"#ef88585a"],[.58,"#d28a6122"],[1,"#dc734400"]]),i.fillRect(0,0,e,t);for(let a=0;a<140;a++){let l=n(),c=(.32+l*.44-.09*la(l*3)+(n()-.5)*.11)*e,u=t*(1-l),h=o*(.033+n()*.16);i.fillStyle=Kr(i.createRadialGradient(c,u,0,c,u,h),[[0,a%4?"#7eb9fe06":"#c5e0dc0b"],[1,"#7ca6f200"]]),i.fillRect(c-h,u-h,2*h,2*h)}for(let a=0;a<3200;a++){let l=n(),c=a<1900?.32+l*.44-.09*la(l*3)+(n()+n()+n()-1.5)*.14:n(),u=n()**6*(a<1900?1.1:1.68)*o/640+.66,h=c*e,d=t*(1-l);i.globalAlpha=Sn(.9,l*n()*(a<1900?.73:1.25)),i.fillStyle=a%4===1?"#ffe8b7":"#c3e3f7",i.fillRect(h,d,u,u),a>1900&&u>1.8&&n()<.3&&(i.globalAlpha*=.52,i.fillRect(h+u*.5,d-u*1.5,.85,u*4),i.fillRect(h-u*1.5,d+u*.5,u*4,.85))}i.globalAlpha=1}function kb(i,e,t,n){let s=new Float32Array(e+1);function r(a,l,c){if(l-a<2)return;let u=a+l>>1;s[u]=(s[a]+s[l])*.5+(n()-.5)*c,r(a,u,c*.62),r(u,l,c*.62)}let o=0;for(let[a,l]of i){let c=Zi(a*e);s[c]=l,r(o,c,t*Math.sqrt((c-o)/e)),o=c}return s}function Hb(i,e,t,n,s){i.beginPath();let r=e+(s()-.5)*n*.074,o=Sn(18,3+Zi(n/6));for(let a of[-1,1]){i.moveTo(e,t),i.lineTo(r,t-n);for(let l=1;l<=o;l++){let c=l/o,u=t-n*(1-c),h=e+(1-c)*(r-e),d=n*a*Math.sqrt(c)*(.04+s()*.11);i.lineTo(h+d*.55,u-.31*$r(d)),i.lineTo(h+d,u+(s()-.2)*$r(d)*.44),i.lineTo(h+d*.2,u-n*.045)}}i.fill()}function Vb(i,e,t,n){let s=Sn(e*.74,t),r=[[[0,.31],[.15,.44],[.27,.21],[.34,.26],[.39,.13],[.54,.076],[.65,.26],[.74,.18],[.83,.39],[1,.44]],[[0,.54],[.085,.62],[.155,.39],[.22,.46],[.32,.206],[.42,.106],[.48,.05],[.65,.13],[.765,.4],[.84,.35],[.94,.58],[1,.51]],[[0,.22],[.17,.325],[.28,.14],[.4,.09],[.57,.025],[.69,.13],[.86,.29],[1,.34]],[[0,.39],[.12,.24],[.31,.06],[.5,.017],[.61,.036],[.75,.14],[.91,.24],[1,.2]],[[0,.23],[.16,.094],[.34,.016],[.55,0],[.67,.013],[.85,.082],[1,.24]],[[0,.13],[.1,.063],[.29,-.02],[.69,-.04],[.94,.09],[1,.09]]],o=["#9b7772","#433e56","#253449","#14293a","#0b1c2b","#06101c"];r.forEach((a,l)=>{let c=kb(a,e,[.16,.23,.081,.06,.045,.032][l],n);if(l>=4)for(let h=0;h<=e;h++)c[h]*=Sn(1,Ks(0,($r(h/e-.5)-.06)*17));i.fillStyle=o[l],i.beginPath(),i.moveTo(0,t);for(let h=0;h<=e;h++)i.lineTo(h,t-c[h]*s);if(i.lineTo(e,t),i.fill(),l<=1)for(let h=1;h<e;h+=2){let d=h<e/2?1:-1,p=c[h]-c[Sn(e,Ks(0,h+d*Zi(.047*s)))];if(c[h]<.22)continue;let x=t-c[h]*s,y=s*(.1+$r(p))*(.19+n()*.82),m=-d*y*(.29+.17*la(h*65/e));i.fillStyle=p>.028?"#ffb67315":"#160c2912",i.beginPath(),i.moveTo(h,x),i.lineTo(h+d*1.8,x+3),i.lineTo(h+m*.47+d*3,x+y*.3),i.lineTo(h+m,x+y),i.lineTo(h+m*.74,x+y*.38),i.fill()}else for(let h=0;h<e;h+=Ks(1,Zi((.35+n())*s*.0043*(l-1)))){if(c[h]<=.002||$r(h/e-.5)<.062)continue;let d=l===5?.045+.67*(2*$r(h/e-.5))**12:.005*(l-1)**2,p=s*d*(.23+n()**2);Hb(i,h,t-c[h]*s+p*.19,p,n)}if(l>=4)return;i.fillStyle=Kr(i.createLinearGradient(0,t-s*.27,0,t),[[0,"#7594a300"],[.68,"#a8c0b825"],[1,"#d9dcc585"]]),i.fillRect(0,t-s*.27,e,s*.27);let u=Sn(e*.39,t*.68)*(1-l*.14);i.fillStyle=Kr(i.createRadialGradient(e/2,t,0,e/2,t,u),[[0,"#ffd389b3"],[.54,"#ffa75333"],[1,"#ffad5c00"]]),i.fillRect(e/2-u,t-u,2*u,u)})}function Gb(i,e,t){i.width=e,i.height=t;let n=i.getContext("2d",{alpha:!1}),s=35634,r=()=>(s=Math.imul(1664525,s)+1013904223>>>0)/4294967296,o=Zi(t*.599);zb(n,e,o,r),Vb(n,e,o,r);let a=document.createElement("canvas"),l=t-o;a.width=e,a.height=l;let c=a.getContext("2d");c.translate(0,l),c.scale(1,-1),c.drawImage(i,0,o-l,e,l,0,0,e,l);let u=Kr(n.createLinearGradient(0,o,0,t),[[0,"#0b122633"],[.15,"#06142abc"],[.31,"#040f20e6"],[1,"#010713f3"]]),h=Array.from({length:490},()=>{let d=r()**2,p=r()<.56;return{x:p?e/2+(r()+r()-1)*Sn(e,t)*(.045+d*.46):r()*e,v:d,bright:p,phase:r()*6.28,length:Sn(e,t)*(.004+d*.11)*r()}});return d=>{let p=Sn(e,t);for(let x=0;x<l;){let y=x/l,m=Sn(l-x,1+Zi(y*p*.015)),g=Fm(x*.41+d*1.8)+la(x*1.85-d*1.3),b=g*(1+p*y*.021),T=Sn(l-m,Ks(0,x+Zi(g*(1+y*p*.009)))),M=1+p*y*.043;n.drawImage(a,0,T,e,m,b-M,o+x,e+M*2,m),x+=m}n.fillStyle=u,n.fillRect(0,o,e,l);for(let{x,v:y,bright:m,phase:g,length:b}of h){let T=m?.045+.8*(1-y)**14:.115;n.globalAlpha=(.4+.36*Fm(d*1.7+g))*T,n.fillStyle=m?"#ffdb87":"#78959f",n.fillRect(x+p*.014*la(d+g),o+l*y,b,1+y*p*.002)}n.globalAlpha=1}}function Om(i){let e=document.createElement("canvas");e.style.cssText="position:absolute;inset:0;width:100%;height:100%;pointer-events:none;",e.setAttribute("aria-hidden","true"),i.append(e);let t=matchMedia("(prefers-reduced-motion: reduce)"),n=0,s=0,r=0,o;function a(h){h-r>=32&&(n+=Sn(.05,(h-r)/1e3),r=h,o(n)),s=requestAnimationFrame(a)}function l(){if(!i.isConnected||document.hidden||i.hidden||i.style.opacity==="0")return!1;let h=getComputedStyle(i);return h.opacity!=="0"&&h.display!=="none"&&h.visibility!=="hidden"}function c(){let h=l(),d=document.documentElement.hasAttribute("data-paused");if(h){let p=Sn(2,devicePixelRatio,Math.sqrt(18e5/(innerWidth*innerHeight))),x=Ks(1,Zi(innerWidth*p)),y=Ks(4,Zi(innerHeight*p));(!o||e.width!==x||e.height!==y)&&(o=Gb(e,x,y),o(n))}!h||d||t.matches?(cancelAnimationFrame(s),s=0):s||(r=performance.now(),s=requestAnimationFrame(a))}let u=new MutationObserver(c);u.observe(i,{attributeFilter:["style","class","hidden"]}),u.observe(document.body,{attributeFilter:["class"]}),u.observe(document.documentElement,{attributeFilter:["data-paused"]}),addEventListener("resize",c),document.addEventListener("visibilitychange",c),t.addEventListener("change",c),c()}function Bm(){try{let i=navigator.audioSession;if(i)return i.type!=="auto"?!1:(i.type="playback",i.type!=="playback")}catch{return!0}return CSS.supports("-webkit-touch-callout","none")}function zm(i,e,t){let n,s,r=!1,o=()=>{},a,l=()=>r||document.hidden,c=()=>n&&!n.paused&&n.readyState<2,u=()=>!l()&&i.state==="running"&&c();function h(){u()?a??=setTimeout(()=>{a=void 0,u()&&d()},1e3):(clearTimeout(a),a=void 0),o()}function d(){if(n&&(n.pause(),n.srcObject&&(n.srcObject=null),n=void 0),s){e.disconnect(s);for(let m of s.stream.getTracks())m.stop();s=void 0}e.connect(i.destination),h()}if(t&&i.createMediaStreamDestination)try{n=new Audio,s=e.connect(i.createMediaStreamDestination()),n.srcObject=s.stream;for(let m of["playing","pause","waiting"])n.addEventListener(m,h);n.addEventListener("error",()=>{n&&d()})}catch{d()}else d();function p(m=!1){l()||i.state==="closed"||((m||i.state!=="running")&&i.resume().catch(()=>h()),n?.paused&&(n.play().catch(g=>{!n||l()||(g.name==="NotAllowedError"||g.name==="AbortError"?h():d())}),h()))}function x(){l()?(n?.pause(),i.state!=="closed"&&i.suspend().catch(()=>h())):p(!0),h()}let y=()=>p();for(let m of["pointerdown","pointerup","touchend","keydown","click"])addEventListener(m,g=>y(g),{capture:!0,passive:!0});return i.addEventListener("statechange",()=>h()),document.addEventListener("visibilitychange",x),addEventListener("pageshow",()=>p()),{wake:p,hold(m){r=m,x()},get waiting(){return!l()&&(i.state!=="running"||n?.paused||!!c())},bindControl(m,g){o=m,y=g}}}function km(i,e,t){let n=()=>!e.muted&&e.playback.waiting,s=()=>{let a=!e.muted&&!n();i.setAttribute("aria-label",a?t().soundOff:t().soundOn),i.setAttribute("aria-pressed",String(a)),n()?i.dataset.tap=t().tap:delete i.dataset.tap},r=!1;function o(a){let l=a.composedPath().includes(i);(a.type==="pointerdown"||a.type==="keydown")&&(r=!1),!(a.type==="click"&&l)&&n()&&(l&&(r=!0),e.playback.wake())}return i.onclick=()=>{!r&&!n()&&e.toggle(),r=!1,e.muted||e.playback.wake(),s()},e.playback.bindControl(s,o),s}var Xc=[62,69,71,66],ld=[67,69,64,62],fa=[38,45,50,52,54,57,59,62,64,66,69,71,74,76,78,81,83,86,88,90,93],qb={alone:[38,45],night:[38,45,52,57],open:[38,45,50,57,64],warm:[43,50,54,59,66],tense:[37,45,52,55,64],dark:[35,42,47,50,57],lift:[40,47,55,59,66],hope:[33,45,52,59,61,64],home:[38,45,50,54,57,62,69]},$i=i=>440*2**((i-69)/12),we,ua,Gm,rd,od,ha,da,js,Js=!1,oi,Yc,Wm=Bm(),id=new Map,qm=[],Hn={chord:"alone",loud:0,open:500},sd=new Map,Hm,wt=(i,e)=>{let t=new GainNode(we,{gain:i});return e&&t.connect(e),t};function Xm(i){let e=Float32Array.from({length:4097},(r,o)=>{let a=(o/2048-1)*2,l=Math.abs(a);return l<=.596?a:Math.sign(a)*(.596+.081*Math.tanh((l-.596)/.081))}),t=new WaveShaperNode(i,{curve:e,oversample:"2x"}),n=new GainNode(i,{gain:Js?0:1,channelCount:2,channelCountMode:"explicit"}),s=new GainNode(i,{gain:.98});return s.connect(n),n.connect(new GainNode(i,{gain:.5})).connect(t),{master:n,voice:s,output:t}}function Xb(){we=new AudioContext({latencyHint:"interactive"}),{master:ua,voice:Gm,output:rd}=Xm(we),Yc=zm(we,rd,Wm),od=wt(.37,ua);let i=new DynamicsCompressorNode(we,{threshold:-34,knee:20,ratio:3,attack:.02,release:.5});i.connect(od),ha=wt(1,i);let e=Math.floor(we.sampleRate*4.6),t=we.createBuffer(2,e,we.sampleRate);js=we.createBuffer(1,we.sampleRate*3,we.sampleRate);let n=js.getChannelData(0);for(let o=0;o<n.length;o++)n[o]=Math.random()*2-1;for(let o of[0,1]){let a=t.getChannelData(o),l=0;for(let c=0;c<e;c++){let u=c/we.sampleRate;u<.018||(l+=(Math.random()*2-1-l)*(.12+.55*Math.exp(-u*1.5)),a[c]=l*Math.exp(-u*1.35)*(1-c/e))}}let s=new ConvolverNode(we,{buffer:t});da=wt(1,s),s.connect(wt(.9,i));for(let o=0;o<7;o++){let a=wt(0,ha);a.connect(wt(.6,da));let l=new BiquadFilterNode(we,{type:"lowpass",frequency:500,Q:.3});l.connect(a);let c=[-6,5].map((u,h)=>{let d=new OscillatorNode(we,{type:h?"triangle":"sawtooth",frequency:110,detune:u});return d.connect(wt(h?.9:.42,l)),d.start(),d});qm.push({loud:a,filter:l,tones:c})}let r=new AudioBufferSourceNode(we,{buffer:js,loop:!0});r.connect(new BiquadFilterNode(we,{type:"lowpass",frequency:650,Q:.2})).connect(wt(.072,ua)),r.start(),qc(.05)}function qc(i){if(!we)return;let e=Array.isArray(Hn.chord)?Hn.chord:qb[Hn.chord];qm.forEach((t,n)=>{let s=e[n];if(t.loud.gain.setTargetAtTime(s===void 0?0:Hn.loud*.055/(1+n*.28),we.currentTime,i),t.filter.frequency.setTargetAtTime(Hn.open,we.currentTime,i),s!==void 0)for(let r of t.tones)r.frequency.setTargetAtTime($i(s),we.currentTime,.35)})}function Yb(i,e){let t=`${i}:${e}`;if(sd.has(t))return sd.get(t);let n=we.sampleRate,s=Math.round(n/$i(i)),r=we.createBuffer(1,n*3,n),o=r.getChannelData(0),a=0;for(let l=0;l<s;l++)o[l]=a+=(Math.random()*2-1-a)*(1-e);for(let l=s;l<o.length;l++)o[l]=(o[l-s]*.5+o[l-s+1>=0?l-s+1:0]*.5)*.9965;return sd.set(t,r),r}var Vm={glass:{partials:[[1,.6,3.6],[2.76,.22,2],[5.4,.1,1.1],[8.9,.04,.6]],attack:.004},bell:{partials:[[.5,.26,5.5],[1,.5,4.4],[1.19,.2,3.2],[1.5,.14,2.4],[2,.26,2.4],[2.74,.1,1.4],[4.07,.06,.7]],attack:.003},bowl:{partials:[[1,.6,7],[1.004,.5,7],[2.71,.24,4.5],[5.15,.09,2.2]],attack:.06},gong:{partials:[[.5,.5,6],[1,.42,5],[1.48,.22,3.6],[2.09,.16,2.8],[2.62,.12,2],[3.4,.07,1.4]],attack:.03},wood:{partials:[[1,.7,.55],[3.93,.24,.14],[9.2,.08,.05]],attack:.002},ice:{partials:[[1,.42,1.5],[2.31,.3,.9],[4.17,.18,.5],[7.03,.12,.3]],attack:.002},grain:{partials:[[1,.5,.32],[2.01,.2,.16],[6.3,.18,.02]],attack:.001},piano:{partials:[[1,.6,3.2],[2.001,.28,2.2],[3.004,.13,1.5],[4.01,.08,1],[5.02,.04,.7]],attack:.004},deep:{partials:[[.25,.7,5],[.5,.6,4],[1,.2,2.6],[1.5,.05,1.4]],attack:.02}},Zb={organ:{waves:[["sine",.5,.5],["sine",1,.6],["sine",2,.3],["sine",3,.12],["triangle",4,.05]],cut:2600,attack:.09},string:{waves:[["sawtooth",1,.22],["sawtooth",1.003,.2],["sawtooth",.5,.1]],cut:1700,attack:.16,shake:5.2},whistle:{waves:[["sine",2,.5],["triangle",2,.06]],cut:5e3,attack:.07,shake:5.6,air:.05},horn:{waves:[["sawtooth",.5,.28],["sawtooth",.502,.24],["sine",.25,.3]],cut:620,attack:.12}},$b={ah:[[760,1,7],[1180,.5,9],[2800,.22,11]],oo:[[340,1,6],[820,.28,9],[2500,.06,11]]};function ca(i,e,t,n){let s=wt(e),r=new StereoPannerNode(we,{pan:Math.max(-1,Math.min(1,t))});return s.connect(r),r.connect(ha),r.connect(wt(n,da)),s}var Te={get playback(){return Yc},get usePlayer(){return Wm},hold(i){Yc.hold(i)},async shore(i=!1){let e=we.currentTime;Hm??=vi("shore.mp3").then(c=>c.arrayBuffer()).then(c=>we.decodeAudioData(c)).catch(()=>{});let t=await Hm,n=i?8:3.8,s=we.currentTime-e;if(!t||s>=n-1||!Te.isAwake)return;let r=new AudioBufferSourceNode(we,{buffer:t}),o=wt(0,od);r.connect(o);let a=we.currentTime,l=e+n;o.gain.linearRampToValueAtTime(.27,a+.45),o.gain.setTargetAtTime(0,Math.max(a+.45,l-1.5),.28),r.start(a,(i?5:0)+s,l-a)},load(i){return id.has(i)||id.set(i,vi("sound/"+i+".mp3").then(e=>{if(!e.ok)throw new Error("Missing cue "+i);return e.arrayBuffer()}).then(e=>we.decodeAudioData(e))),id.get(i)},async cue(i,{level:e=1,late:t=0,offset:n=0,duration:s=1/0,fade:r=.04,pan:o=0}={}){let a=we.currentTime+t,l=await Te.load(i);if(!Te.isAwake)return;let c=Math.max(a,we.currentTime),u=Math.min(l.duration-n,s)-(c-a);if(u<=0)return;let h=new AudioBufferSourceNode(we,{buffer:l}),d=wt(0,ua);o?h.connect(new StereoPannerNode(we,{pan:o})).connect(d):h.connect(d);let p=Math.min(u/2,r);d.gain.setValueAtTime(0,c),d.gain.linearRampToValueAtTime(e,c+Math.min(p,.18)),d.gain.setValueAtTime(e,c+u-p),d.gain.linearRampToValueAtTime(0,c+u),h.start(c,n+c-a,u)},get isAwake(){return!!we&&we.state==="running"},get inside(){return we?{audio:we,out:Gm,mix:rd,dry:ha,hall:da,noise:js,gain:wt}:void 0},get muted(){return Js},review(){if(!oi){let i=new AudioContext({latencyHint:"interactive"});oi={context:i,...Xm(i)},oi.output.connect(i.destination)}return{...oi,ready:oi.context.resume()}},finishReview(){oi&&oi.context.close(),oi=void 0},toggle(){return Js=!Js,ua?.gain.setTargetAtTime(Js?0:1,we.currentTime,.08),oi&&oi.master.gain.setTargetAtTime(Js?0:1,oi.context.currentTime,.02),!Js},mood(i,{loud:e=.5,open:t=700,seconds:n=1.6}={}){Hn={chord:i,loud:e,open:t},qc(n)},hush(i=.25){Hn={...Hn,open:Math.min(Hn.open,440)},qc(i)},rest(){Hn={...Hn,open:Math.min(Hn.open,510)},qc(2.5)},note(i,e,{loud:t=.3,pan:n=0,late:s=0,long:r=1.2,wet:o=.5,mouth:a="ah"}={}){if(!we||we.state!=="running")return;let l=we.currentTime+s;if(i in Vm){let{partials:c,attack:u}=Vm[i],h=ca(l,t,n,o);for(let[d,p,x]of c){let y=$i(e)*d;if(y>15e3)continue;let m=new OscillatorNode(we,{frequency:y}),g=wt(0,h),b=x*Math.min(1.4,(440/$i(e))**.35);g.gain.setValueAtTime(0,l),g.gain.linearRampToValueAtTime(p,l+u),g.gain.exponentialRampToValueAtTime(1e-4,l+u+b),m.connect(g),m.start(l),m.stop(l+u+b+.05)}}else if(i==="pluck"||i==="paper"){let c=ca(l,t*1.5,n,o),u=new AudioBufferSourceNode(we,{buffer:Yb(e,i==="paper"?.82:.45)});u.connect(c),u.start(l)}else{let c=i==="voice",{waves:u,cut:h,attack:d,shake:p,air:x}=c?{waves:[["sawtooth",1,.5],["sawtooth",1.004,.35]],cut:6e3,attack:.14,shake:5}:Zb[i],y=ca(l,t*(c?1.4:1),n,o),m=wt(0);m.gain.setValueAtTime(0,l),m.gain.linearRampToValueAtTime(1,l+d),m.gain.setValueAtTime(1,l+Math.max(d,r-.1)),m.gain.setTargetAtTime(0,l+Math.max(d,r-.1),.18);let g=new BiquadFilterNode(we,{type:"lowpass",frequency:h,Q:.4});if(c)for(let[T,M,S]of $b[a])g.connect(new BiquadFilterNode(we,{type:"bandpass",frequency:T,Q:S})).connect(wt(M,m));else g.connect(m);m.connect(y);let b=l+r+1.4;for(let[T,M,S]of u){let v=new OscillatorNode(we,{type:T,frequency:$i(e)*M});if(v.connect(wt(S,g)),p){let f=new OscillatorNode(we,{frequency:p}),_=wt(0,v.detune);_.gain.setValueAtTime(0,l),_.gain.linearRampToValueAtTime(c?22:12,l+Math.min(.7,r)),f.connect(_),f.start(l),f.stop(b)}v.start(l),v.stop(b)}if(x){let T=new AudioBufferSourceNode(we,{buffer:js,loop:!0});T.connect(new BiquadFilterNode(we,{type:"bandpass",frequency:$i(e)*2,Q:4})).connect(wt(x,m)),T.start(l),T.stop(b)}}},theme(i,{beat:e=.62,loud:t=.34,answer:n=!0,up:s=0,late:r=0,pan:o=0,wet:a=.7}={}){let l=n?[...Xc,...ld]:Xc,c=l.map((u,h)=>h*e+(h>=4?e*.5:0));return l.forEach((u,h)=>Te.note(i,u+s,{loud:t,pan:o,wet:a,late:r+c[h],long:h%4===3?e*2.2:e*1.05})),r+c.at(-1)+e*2.5},air({from:i=800,to:e=i,seconds:t=.5,loud:n=.2,pan:s=0,late:r=0,q:o=.8,attack:a=.02,type:l="bandpass",wet:c=.35}={}){if(!we||we.state!=="running")return;let u=we.currentTime+r,h=wt(0,ca(u,1,s,c));h.gain.setValueAtTime(1e-4,u),h.gain.exponentialRampToValueAtTime(n,u+a),h.gain.exponentialRampToValueAtTime(1e-4,u+a+t);let d=new BiquadFilterNode(we,{type:l,frequency:i,Q:o});d.frequency.setValueAtTime(i,u),d.frequency.exponentialRampToValueAtTime(e,u+a+t);let p=new AudioBufferSourceNode(we,{buffer:js,loop:!0});p.connect(d).connect(h),p.start(u,Math.random()*2),p.stop(u+a+t+.1)},thump({note:i=38,loud:e=.8,seconds:t=1.4,late:n=0}={}){if(!we||we.state!=="running")return;let s=we.currentTime+n,r=wt(0,ca(s,ot?e*.5:e,0,.3)),o=new OscillatorNode(we,{frequency:$i(i)*2.4});o.frequency.setValueAtTime($i(i)*2.4,s),o.frequency.exponentialRampToValueAtTime($i(i),s+.09),r.gain.setValueAtTime(1,s),r.gain.exponentialRampToValueAtTime(1e-4,s+t),o.connect(r),o.start(s),o.stop(s+t)},bed({frequency:i=500,loud:e=0,q:t=.5,type:n="lowpass",breath:s=0,wet:r=.15,pan:o=0}={}){let a={frequency:i,loud:e,pan:o},l,c=()=>{if(l||!we)return;let u=new StereoPannerNode(we,{pan:o});u.connect(ha),u.connect(wt(r,da));let h=wt(0,u),d=new BiquadFilterNode(we,{type:n,frequency:i,Q:t}),p=new AudioBufferSourceNode(we,{buffer:js,loop:!0});if(p.connect(d).connect(h),p.start(0,Math.random()*2),s){let x=new OscillatorNode(we,{frequency:s}),y=wt(1,u);h.disconnect(),h.connect(y),x.connect(wt(.45,y.gain)),x.start()}l={level:h,filter:d,side:u}};return{set(u,h=.15){a={...a,...u},c(),l&&(l.level.gain.setTargetAtTime(a.loud,we.currentTime,h),l.filter.frequency.setTargetAtTime(a.frequency,we.currentTime,h),l.side.pan.setTargetAtTime(a.pan,we.currentTime,h))}}}};Xb();Yc.wake();var Qs=Object.assign(document.createElement("div"),{id:"together-night"}),Zc=Object.assign(document.createElement("img"),{id:"together-star",src:"star.webp",alt:"",draggable:!1});document.body.append(Qs,Zc);Om(Qs);var Ui=()=>({x:innerWidth/2,y:innerHeight*.42,size:Math.min(innerWidth,innerHeight)*.3}),cd=document.querySelector("#together-wait");function Ym(){let i=cd;cd=null,i&&(i.style.opacity=0,setTimeout(()=>i.remove(),500))}var Ki={...Ui(),light:0,turn:0};function Ji(i){Ki={...Ki,...i},Zc.style.transform=`translate(${Ki.x}px, ${Ki.y}px) rotate(${Ki.turn}rad) scale(${Math.max(1e-4,Ki.size/86)})`,Zc.style.opacity=Ki.light,Zc.style.visibility=Ki.light>.003?"visible":"hidden",cd&&Ki.light>.97&&Ym()}Ji({});var Zm=(i,e,t,n)=>{let s=Math.sin(t*Math.PI)*n;return{x:Ke(i.x,e.x,t)+s*(e.y-i.y)*.35,y:Ke(i.y,e.y,t)-s*Math.abs(e.x-i.x)*.35,size:i.size*(e.size/i.size)**t}};async function $m(i,{to:e=Ui,hold:t=1,seconds:n=1.7,bend:s=.6,stays:r=!1}={}){Te.shore(),performance.now()>3500&&(t*=.3);let o=()=>typeof e=="function"?e():e;await i.during(.5,a=>Ji({...Ui(),light:a,turn:0,size:Ui().size*Ke(.86,1,jt(a))})),await i.during(t,a=>Ji({...Ui(),light:1,size:Ui().size*(1+Math.sin(a*Math.PI)*(ot?0:.05))})),await i.during(ot?.9:n,a=>{let l=jt(a);Ji({...Zm(Ui(),o(),ot?a<.5?0:1:l,s),light:ot?Math.abs(a*2-1):1,turn:ot?0:l*Math.PI*.5}),Qs.style.opacity=1-jt(_t((a-.25)/.75))}),Qs.style.opacity=0,r||await i.during(.5,a=>Ji({...o(),light:1-a}))}async function Km(i,{from:e=Ui,seconds:t=2.2,bend:n=-.5}={}){Te.shore(!0);let s=typeof e=="function"?e():e;await i.during(.6,r=>Ji({...s,light:jt(r),turn:0})),await i.during(ot?1:t,r=>{let o=jt(r);Ji({...Zm(s,Ui(),ot?r<.5?0:1:o,n),light:ot?Math.abs(r*2-1):1,turn:ot?0:o*Math.PI*.5}),Qs.style.opacity=jt(_t(r/.8))}),Ji({...Ui(),light:1,turn:0}),Qs.style.opacity=1}function Jm(){Ym(),Qs.style.opacity=0,Ji({light:0})}var Kb={de:{read:"Zum Film",pause:"Pausieren",resume:"Weiter",close:"Zur\xFCck zum Film",notes:"Zum Film",transcript:"Wort f\xFCr Wort",listen:"Noch einmal h\xF6ren",stop:"Anhalten",detail:"Genauer betrachtet",tryIt:"Zum Weiterdenken",sources:"Quellen",unavailable:"Der Ton ist gerade nicht verf\xFCgbar.",muted:"Der Film ist stummgeschaltet.",cc:"Untertitel",more:"Hinter den Bildern"},en:{read:"About the film",pause:"Pause",resume:"Resume",close:"Back to the film",notes:"About the film",transcript:"Transcript",listen:"Listen again",stop:"Stop",detail:"A closer look",tryIt:"Something to consider",sources:"Sources",unavailable:"Audio is unavailable right now.",muted:"Sound is turned off.",cc:"Subtitles",more:"Behind the pictures"}},Jb={pause:"M9 5v14m6-14v14",play:"M7 4.5 19 12 7 19.5z",read:"M12 7C9 5 5 5 2 5v13c3 0 7 0 10 2 3-2 7-2 10-2V5c-3 0-7 0-10 2v13",back:"M5 5l14 14M5 19 19 5",stop:"M6 6h12v12H6z",cc:"M4 5h16q2 0 2 2v10q0 2-2 2H4q-2 0-2-2V7q0-2 2-2M6 11h3m4 0h5M6 15h6m4 0h2"};function Pt(i,e,t=""){let n=document.createElement(i);return n.className=t,e&&(n.textContent=e),n}function Jr(i,e){let t=Pt("button");return t.type="button",t.id="together-"+i,t.onclick=e,t}function er(i,e,t){i.title=t,i.setAttribute("aria-label",t),i.innerHTML=`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${Jb[e]}"/></svg>`}function jm(i,e,t,n,s){let r=typeof ze>"u"?null:ze,o={};if(!r)return o;let a=Pt("div");a.id="together-tools";let l=Pt("dialog");l.id="together-reader";let c=Jr("pause",()=>{_=!_,C()}),u=Jr("captions",()=>{let z=document.documentElement.toggleAttribute("data-no-captions");u.setAttribute("aria-pressed",String(!z))});u.setAttribute("aria-pressed","true");let h=Jr("read",()=>{R="notes",l.showModal(),C(),V(),d.focus({preventScroll:!0})}),d=Jr("return",()=>l.close()),p=Jr("notes",()=>O("notes")),x=Jr("transcript",()=>O("transcript")),y=Pt("div","","reader-tabs"),m=Pt("article"),g=Pt("header"),b=Pt("div","","reader-cover"),T=Pt("h2"),M=Pt("p"),S=Pt("span");S.setAttribute("role","status");let v=new Image;v.alt="",v.loading="lazy",v.src="preview.webp",b.append(v,M,T),y.append(p,x),g.append(y,d);let f=Pt("section");f.append(g,S,m),l.append(b,f),a.append(u,h,c),document.body.append(a,l);let _=!1,R,A,L,D;function C(){D=Kb[t.language];let z=_||l.open;i.paused!==z&&(i.paused=z,document.documentElement.toggleAttribute("data-paused",z),e.hold(z)),er(c,_?"play":"pause",_?D.resume:D.pause),er(u,"cc",D.cc),er(h,"read",D.read),er(d,"back",D.close),l.open&&l.setAttribute("aria-label",t.of("title")),p.textContent=D.notes,x.textContent=D.transcript}function P(){A&&(A.source?.stop(),A.player?.pause(),A=void 0,L.setAttribute("aria-pressed","false"),er(L.firstElementChild,"play",D.listen))}async function U(z,k){let H=A&&L===z;if(P(),H||(S.textContent=e.muted?D.muted:"",e.muted))return;L=z;let $=A={};z.setAttribute("aria-pressed","true"),er(z.firstElementChild,"stop",D.stop);try{if(e.usePlayer){let xe=$.player=new Audio(`voice/${t.language}/${k}.mp3`);xe.volume=.98,xe.onended=()=>A===$&&P(),await xe.play();return}let{context:ee,voice:de,ready:W}=e.review(),[Q]=await Promise.all([s(t.language,k),W]);if(A!==$)return;if(!Q)throw new Error("Missing speech");let oe=$.source=new AudioBufferSourceNode(ee,{buffer:Q});oe.connect(de),oe.onended=()=>A===$&&P(),oe.start()}catch{if(A!==$)return;P(),S.textContent=D.unavailable}}function O(z){R!==z&&(R=z,V())}function V(){P(),S.textContent="";let{question:z,simple:k,detail:H,tryIt:$}=r[t.language];M.textContent=t.of("title"),T.textContent=z;let ee=R==="notes";if(p.setAttribute("aria-pressed",String(ee)),x.setAttribute("aria-pressed",String(!ee)),m.replaceChildren(),f.scrollTop=l.scrollTop=0,ee){m.append(Pt("p",k,"reader-intro")),m.append(Pt("h3",D.detail),Pt("p",H));for(let[W,Q]of r[t.language].evidence??[])m.append(Pt("h3",W),Pt("p",Q));m.append(Pt("h3",D.tryIt),Pt("p",$));let de=Pt("div","","reader-links");for(let[W,Q]of r.sources){let oe=Pt("a",W+" \u2197");oe.href=Q,oe.rel="noopener noreferrer",de.append(oe)}m.append(Pt("h3",D.sources),de);return}for(let de of Object.keys(n[t.language])){let W=Pt("button");W.type="button",W.dataset.line=de,de===o.current&&W.setAttribute("aria-current","true"),W.setAttribute("aria-pressed","false");let Q=Pt("span");er(Q,"play",D.listen),W.append(Q,Pt("span",t.printed(de))),W.onclick=()=>U(W,de),m.append(W)}m.querySelector("[aria-current]")?.scrollIntoView({block:"center"})}return l.onclose=()=>{P(),e.finishReview(),C()},l.addEventListener("keydown",z=>{z.stopPropagation(),z.key==="Escape"&&(z.preventDefault(),l.close())}),a.addEventListener("keydown",z=>z.stopPropagation()),document.addEventListener("keydown",z=>{z.code!=="Space"||z.repeat||document.querySelector("dialog[open]")||z.target.closest("button, a, input, textarea, [contenteditable]")||(z.preventDefault(),c.click())}),document.addEventListener("visibilitychange",()=>document.hidden&&P()),t.onChange(()=>{C(),l.open&&V()}),C(),o}var jb=new Map(Object.entries({neunzehnhundertneunundzwanzig:"1929",neunzehnhundertdreiunddrei\u00DFig:"1933",zweitausenddrei:"2003",zweitausendneun:"2009",zweitausenddreizehn:"2013",zweitausendneunzehn:"2019",zweitausendvierundzwanzig:"2024",zweitausendf\u00FCnfundzwanzig:"2025",zweitausendeinhundertvierzig:"2140",f\u00FCnfzehn:"15",sechzehn:"16",achtzehn:"18",neunzehn:"19",zwanzig:"20",einundzwanzig:"21",vierundzwanzig:"24",f\u00FCnfundzwanzig:"25",drei\u00DFig:"30",f\u00FCnfunddrei\u00DFig:"35",sechsunddrei\u00DFig:"36",neununddrei\u00DFig:"39",vierzig:"40",f\u00FCnfundvierzig:"45",f\u00FCnfzig:"50",sechzig:"60",vierundsechzig:"64",f\u00FCnfundsiebzig:"75",achtundsiebzig:"78",f\u00FCnfundneunzig:"95",hundert:"100",hundertzehn:"110",hundertf\u00FCnfundzwanzig:"125",hundertf\u00FCnfzig:"150",zweihundert:"200",tausend:"1.000",dreitausend:"3.000",sechstausendachthundert:"6.800",zehntausend:"10.000",vierundachtzigtausend:"84.000",zweihundertzehntausend:"210.000"})),Qb={de:{"m zwei":"M2","f\xFCnfzehn euro zwanzig":"15,20 Euro"},en:{"m two":"M2","fifteen euros twenty":"15.20 euros","the fourth of october":"4 October","nineteen twenty-nine":"1929","nineteen thirty-three":"1933","two thousand and three":"2003","two thousand and nine":"2009","twenty thirteen":"2013","twenty nineteen":"2019","twenty twenty-four":"2024","twenty twenty-five":"2025","twenty-one forty":"2140","a hundred":"100","a hundred and ten":"110","a hundred and twenty-five":"125","a hundred and fifty":"150","two hundred":"200","a thousand":"1,000","three thousand":"3,000","six thousand eight hundred":"6,800","ten thousand":"10,000","eighty-four thousand":"84,000","two hundred and ten thousand":"210,000",fifteen:"15",sixteen:"16",eighteen:"18",nineteen:"19",twenty:"20","twenty-one":"21","twenty-four":"24","twenty-five":"25","thirty-five":"35","thirty-six":"36","thirty-nine":"39",forty:"40","forty-five":"45",fifty:"50",sixty:"60","sixty-four":"64","seventy-five":"75","seventy-eight":"78","ninety-five":"95"}};function ud(i,e,t=[]){let n=i.match(/\S+/gu),s=[],r=[],o=n.map(a=>a.toLowerCase().replace(/[^\p{L}-]+$/u,""));for(let a=0;a<n.length;){let l=1,c=n[a];for(let u=Math.min(5,n.length-a);u>0;u--){if(u>1&&n.slice(a,a+u-1).some(m=>/[,.?!]$/.test(m)))continue;let h=o.slice(a,a+u).join(" "),d=Qb[e],p=Object.hasOwn(d,h)?d[h]:e==="de"?jb.get(h):null;if(!p)continue;l=u;let x=a+l-1,y=n[x].slice(o[x].length);c=p+(p==="4 October"&&y===","?"":y);break}s.push(c);for(let u=0;u<c.split(" ").length;u++)r.push(t[a+u]);a+=l}return{text:s.join(" "),timing:r}}var Qm=(i,e)=>ud(i,e).text;var e0=typeof ke>"u"?{}:ke;function t0(i,e,t){return Array.from(i.matchAll(/\S+/gu),(n,s)=>({word:n[0],index:n.index,at:t?.[s]!=null?t[s]/100:e*n.index/i.length}))}function n0(i,e,t,n,s){let r=typeof s=="number"?s:i.indexOf(s);if(!(r>=0))throw new Error("Missing speech cue in "+e+"/"+t+" \xB7 "+s);return r>=i.length?n:t0(i,n,e0[e]?.[t]).findLast(o=>o.index<=r)?.at??0}var eM=/[.!?…][’”»"]?$/u,tM=new Set("alle als am an auch auf aus bei beide beim bis das dass dem den denn der die diese diesem diesen dieser dieses durch ein eine einem einen einer eines f\xFCr ihr ihre ihren ihrem im in jede jedem jeden jeder kein keine keinem keinen mit nach nur ohne seit seine seinen seinem um und unter vom von vor wenn wie wo zu zum zur \xFCber dein deine deinen deinem a about after an and are as at because before between by can could each every for from has her his if into is it\u2019s its must of on one only or our that\u2019s the their these this than to was were what when which who why with without would your".split(" ")),nM=/^(?:euro|euros|cents?|sats?|satoshis?|bitcoin|jahre[n]?|tage[n]?|minuten|monate[n]?|prozent|millionen|münzen|stunden|punkte?|years?|days?|minutes?|hours?|percent|million|coins?|thousand|hundred|blocks?|blöcken?|sekunden|seconds?)[,.?!]?$/iu,iM=/^(?:\d+(?:[.,]\d+)*|one|two|three|four|five|six|seven|eight|nine|ten|half|ein[es]?|zwei|drei|vier|fünf|sechs|sieben|acht|neun|zehn|zwölf)$/iu;function sM(i,e){return tM.has(i.toLowerCase())||iM.test(i)&&nM.test(e)||i==="United"&&e.startsWith("States")||i==="checking"&&e.startsWith("accounts")||i==="eigenen,"&&e==="abgeschirmten"||/^(?:Dezember|December|October|Oktober)$/u.test(i)&&/^\d/.test(e)||i==="more"&&e.startsWith("point")||/^(?:lässt|lassen|ließen|lohnt|kann|hat)$/iu.test(i)&&e==="sich"}var rM=/^(und|and|or|but|aber|denn|als|oder|wo|mit|where|when|that|wenn|weil|bis|dass|ob|wie|how|so|sondern)$/iu;function oM(i,e,t,n=e){let s=t0(i,e,t),r=s.length;if(!r)return[];let o=[];o[r]=[{at:n,score:0}];for(let c=r-1;c>=0;c--){let u=s[c],d=(c?[-.36,-.22,-.08,.04,.16,.28,.4].map(x=>u.at+x):[0]).map(x=>({at:x,score:1/0})),p=0;for(let x=c+1;x<=r;x++){let y=s[x],m=s[x-1].word,g=y?.index??i.length,b=g-u.index-+!!y;if(x>c+1&&b>65)break;let T=!y||eM.test(m),S=(T?0:sM(m,y.word)?24:/[,–—:;]$/u.test(m)||rM.test(y.word)?2:7)+2.4+((b-41)/21)**2+.065*Math.max(0,b-54)**2+p*(T?2:11);T&&p++;for(let v of d)for(let f of o[x]){let _=f.at-v.at;if(_<.3||f.score===1/0)continue;let R=b/_,A=S+f.score+29*Math.max(0,1.65-_)**2+1.9*Math.max(0,_-4.7)**2+1.6*Math.max(0,R-17.4)**2+8*Math.max(0,R-19.5)**2+(c?42*(v.at-u.at+.08)**2:0);A<v.score&&Object.assign(v,{score:A,end:g,j:x,next:f})}}o[c]=d}let a=[],l=o[0][0];for(let c=0;c<r;){if(!l?.next)return[{at:0,text:i}];a.push({at:l.at,text:i.slice(s[c].index,l.end)}),c=l.j,l=l.next}return a}function i0(i,e,t,n,s,r=n){let o=e0[e]?.[t],a=!r||r===n?o:o?.map(c=>c*n/r),l=ud(i,e,a);return oM(l.text,n,l.timing,s)}function s0(i,e,t,n){let s=new Map,r=e.inside.audio;i.followAudio(r);let o,a,l=()=>o&&!i.seeking&&e.isAwake&&r.currentTime<a,c,u=0,h=(b,T)=>{let M=`voice/${b}/${T}.mp3`;return s.has(M)||s.set(M,(async()=>{let S=await vi(M);if(!S.ok)throw new Error(`${M} is missing`);return e.inside.audio.decodeAudioData(await S.arrayBuffer())})().catch(S=>console.warn(S.message))),s.get(M)},d=jm(i,e,t,n,h),p=b=>{let T=Object.keys(n[t.language]),M=Math.max(0,T.indexOf(b));for(let S of T.slice(M,M+3))h(t.language,S)};p();for(let b of Ve)e.load(b);let x=()=>{o?.stop(),o=void 0};async function y(b){let T=++u;x();let M=i.time,S=await h(t.language,b);if(T!==u||!S||i.seeking)return;let{audio:v,out:f}=e.inside;e.isAwake||await i.until(()=>T!==u||e.isAwake,S.duration);let _=i.time-M;T!==u||_>=S.duration||!e.isAwake||(o=new AudioBufferSourceNode(v,{buffer:S}),o.connect(f),o.start(0,_),a=v.currentTime+S.duration-_)}let m=Object.assign(document.createElement("ol"),{id:"together-steps",hidden:!0});document.body.append(m);function g(b,T){c={keys:b,now:T},m.hidden=!1,m.replaceChildren(...b.map((M,S)=>{let v=Object.assign(document.createElement("li"),{textContent:t.of(M)});return v.dataset.order=String(S+1).padStart(2,"0"),S+1===T?v.setAttribute("aria-current","step"):S+1<T&&(v.className="done"),v})),requestAnimationFrame(()=>m.classList.add("shown"))}return t.onChange(()=>{p(d.current),c&&g(c.keys,c.now)}),document.getElementById("together-line").classList.add("told"),{ready:(...b)=>b.forEach(T=>{h(t.language,T)}),at(b,T){return n0(t.of(b),t.language,b,n[t.language][b],T)},async tell(b,{at:T,rest:M=.25,fill:S,isShown:v=!0}={}){l()&&await i.until(()=>!l());let f=n[t.language]?.[b];if(!f)throw new Error(`Nobody has spoken the line ${b}`);d.current=b,p(b),y(b),await(v?t.say(b,{seconds:f+M,at:T,fill:S,spokenFor:f,times:n}):i.wait(f+M))},steps:g,noSteps(){c=void 0,m.classList.remove("shown")},stop(){u++,x()}}}var r0={en:{soundOn:"Turn the sound on",soundOff:"Turn the sound off",tap:"Tap for sound",truth:"What was real",again:"Once more",back:"Close"},de:{soundOn:"Ton anschalten",soundOff:"Ton ausschalten",tap:"Tippen f\xFCr Ton",truth:"Was echt war",again:"Noch einmal",back:"Schlie\xDFen"}},gs=(i,e,t={})=>Object.assign(document.createElement(i),{id:e,...t});function o0(i,e,t,n=()=>{}){let s=gs("p","together-line");s.setAttribute("aria-live","polite");let r=gs("button","together-sound",{type:"button",innerHTML:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.5v5h3.5L12 18V6L7.5 9.5z"/><g class="waves"><path d="M15.2 9.2a4 4 0 0 1 0 5.6"/><path d="M17.8 6.8a7.4 7.4 0 0 1 0 10.4"/></g><path class="off" d="m15.5 9.8 4.4 4.4m0-4.4-4.4 4.4"/></svg>'});document.body.append(s,r);let o="en",a={...r0.en,...t.en},l,c=0,u=0,h=0,d,p=[],x=0,y=[],m=0,g=km(r,e,()=>a);function b(v){for(h=v;p[x+1]?.at<=v;)s.children[x].hidden=!0,s.children[++x].hidden=!1}function T(v,f){let _=typeof a[v]=="function"?a[v](f):a[v];return s.dataset.key=v,s.toggleAttribute("data-voiced",!!c),p=c?i0(_,o,v,c,u,d?.[o]?.[v]):[],x=0,p.length>1?s.replaceChildren(...p.map((R,A)=>gs("span","",{textContent:R.text,hidden:A>0}))):s.textContent=p[0]?.text??_,_}function M(v){let f=o,[_]=v.map(R=>R.slice(0,2).toLowerCase()).filter(R=>t[R]);if(o=_??"en",a={...r0[o],...t[o]},document.documentElement.lang=o,document.title=a.title??"",l&&(T(l,S.fill),b(h)),g(),n(o,a),o!==f)for(let R of y)R(o)}let S={onChange:v=>y.push(v),fill:{},get language(){return o},of:v=>a[v],printed:v=>Qm(a[v],o),async say(v,{seconds:f,at:_="low",fill:R={},spokenFor:A=0,times:L}={}){let D=++m;if(!A&&s.classList.contains("shown")&&(s.classList.remove("shown"),await i.wait(.7),D!==m))return;if(!(v in a))throw new Error(`No line is called ${v}`);l=v,S.fill=R,c=A,d=L,u=Math.min(A+.75,(f??A)+.34),h=0;let C=T(v,R);s.dataset.at=_,s.classList.add("shown");let P=f??Math.max(3.2,1.6+C.length*.062);P!==1/0&&(await i.during(P,(U,O)=>{D===m&&b(O)}),D===m&&(u<=P?(s.classList.remove("shown"),await i.wait(.6)):await i.during(.6,(U,O)=>{D===m&&(O+P<u?b(O+P):s.classList.remove("shown"))})))},hush(){m++,s.classList.remove("shown")},async end({from:v,again:f=()=>location.reload()}={}){S.hush(),e.rest?.(),await Km(i,{from:v});let _=gs("div","together-end"),R=gs("button","together-ask",{type:"button",textContent:a.truth}),A=gs("button","together-again",{type:"button",textContent:a.again,hidden:!0}),L=gs("dialog","together-truth"),D=gs("button","together-back",{type:"button",textContent:a.back}),C=Object.assign(document.createElement("h2"),{textContent:a.truth,tabIndex:-1});function P(){R.textContent=C.textContent=a.truth,A.textContent=a.again,D.textContent=a.back,L.replaceChildren(C,...a.truth_.map(O=>Object.assign(document.createElement("p"),{textContent:O})),D),L.setAttribute("aria-label",a.truth)}P(),S.onChange(P),_.append(R,A),document.body.append(_,L),requestAnimationFrame(()=>_.classList.add("shown"));let U=!0;R.onclick=()=>{U=!1,L.showModal(),C.focus({preventScroll:!0}),L.scrollTop=0},D.onclick=()=>L.close(),L.oncancel=O=>O.stopPropagation(),L.addEventListener("keydown",O=>O.key==="Escape"&&(O.preventDefault(),L.close())),L.onclose=()=>U=!0,A.onclick=f,await i.wait(6.5),await i.until(()=>U),S.isOver=!0,globalThis.ascent?.finished().catch(O=>console.warn(O.message)),A.hidden=!1}};for(let v of Object.values(t))v.truth_??=v.truth,delete v.truth;return globalThis.ascent?ascent.onLanguages(M):M(navigator.languages),S}var c0=new Float64Array(1),a0=new Int32Array(c0.buffer);function u0(i,e=1e-4){e=Math.max(e,Number.EPSILON);let t=i.getIndex(),n=Object.values(i.attributes),s=0;for(let v of n)s+=v.itemSize;let r=n.length>0?n[0].count:0,o=t?t.count:r,a=e*.5,l=Math.pow(10,Math.log10(1/e)),c=a*l,u=new Float64Array(r*s),h=0;for(let v of n){let f=v.itemSize;for(let _=0;_<r;_++)for(let R=0;R<f;R++){let A=Math.trunc(v.getComponent(_,R)*l+c)+0;u[_*s+h+R]=A===A?A:.5}h+=f}let d=1;for(;d<r*2;)d<<=1;let p=d-1,x=new Uint32Array(d).fill(4294967295),y=new Uint32Array(r).fill(4294967295),m=new Uint32Array(r),g=new Uint32Array(o),b=0;for(let v=0;v<o;v++){let f=t?t.getX(v):v,_=y[f];if(_===4294967295){let R=f*s,A=-2128831035;for(let D=0;D<s;D++)c0[0]=u[R+D],A^=a0[0]^a0[1],A=Math.imul(A,2654435761),A^=A>>>16;A=Math.imul(A,2246822507),A^=A>>>13,A=Math.imul(A,3266489909),A^=A>>>16;let L=A&p;for(;;){let D=x[L];if(D===4294967295){m[b]=f,_=b++,x[L]=f;break}let C=D*s,P=!0;for(let U=0;U<s;U++)if(u[C+U]!==u[R+U]){P=!1;break}if(P){_=y[D];break}L=L+1&p}y[f]=_}g[v]=_}let T=m.subarray(0,b),M=new Map,S=i.clone();for(let v in i.attributes)S.setAttribute(v,l0(i.attributes[v],T,M));for(let v in i.morphAttributes)S.morphAttributes[v]=i.morphAttributes[v].map(f=>l0(f,T,M));return S.setIndex(b>65535?new Bs(g.buffer,1):new Os(g,1)),S}function l0(i,e,t=new Map){let n=i.isInterleavedBufferAttribute,s=n?i.data:i,r=n?s.stride:i.itemSize,o=n?t.get(s):void 0;if(o===void 0){let l=new s.array.constructor(e.length*r);for(let c=0;c<e.length;c++)for(let u=0;u<r;u++)l[c*r+u]=s.array[e[c]*r+u];o=n?new s.constructor(l,r,s.meshPerAttribute):new i.constructor(l,i.itemSize,i.normalized,i.meshPerAttribute),o.setUsage(s.usage),n&&t.set(s,o)}let a=n?new i.constructor(o,i.itemSize,i.offset,i.normalized):o;return a.name=i.name,n||(a.gpuType=i.gpuType),a}function yn(i){return()=>{i=i+1831565813|0;let e=Math.imul(i^i>>>15,1|i);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function h0(i){let e=new Float32Array(i*3),t=new Float32Array(i*3),n=new Float32Array(i*3),s=new Float32Array(i*4),r=new Float32Array(i),o=new Float32Array(i).fill(1),a=new Uint8Array(i).fill(99),l=new Uint8Array(i),c=new Uint8Array(i),u=new Int32Array(4096*40),h=new Int32Array(i),d=yn(5);for(let M=0;M<i;M++){r[M]=.4+.16*d();let S=[0,1,2,3].map(()=>d()-.5),v=Math.hypot(...S)||1;S.forEach((f,_)=>s[M*4+_]=f/v)}let p=[],x=new Int32Array(65536),y=(M,S,v)=>{let f=Math.min(63,Math.max(0,Math.floor(M/1.16+32))),_=Math.min(39,Math.max(0,Math.floor((S- -2)/1.16))),R=Math.min(63,Math.max(0,Math.floor(v/1.16+64/2)));return f+64*(_+40*R)};function m(){u.fill(-1);for(let M=0;M<i;M++){if(!l[M])continue;let S=y(e[M*3],e[M*3+1],e[M*3+2]);h[M]=u[S],u[S]=M}}let g=new Int32Array(i);function b(){let M=0;for(let S=0;S<p.length;S++){let v=p[S],f=v*3,_=e[f],R=e[f+1],A=e[f+2],L=r[v]+.3,D=Math.floor(_/1.16+64/2),C=Math.floor((R- -2)/1.16),P=Math.floor(A/1.16+64/2),[U,O,V,z,k,H]=[Math.max(0,D-1),Math.min(63,D+1),Math.max(0,C-1),Math.min(39,C+1),Math.max(0,P-1),Math.min(63,P+1)];for(let $=k;$<=H;$++)for(let ee=V;ee<=z;ee++)for(let de=U;de<=O;de++)for(let W=u[de+64*(ee+40*$)];W>=0;W=h[W]){if(W===v||c[W]||W<v&&a[W]<14)continue;let Q=_-e[W*3],oe=R-e[W*3+1],xe=A-e[W*3+2],ae=L+r[W];if(!(Q*Q+oe*oe+xe*xe>=ae*ae)){if(M===x.length){let Se=new Int32Array(M*2);Se.set(x),x=Se}x[M++]=W}}g[S]=M}}let T={at:e,turn:s,size:r,open:o,still:a,isIn:l,isHeld:c,count:i,hand:{x:0,y:0,z:0,r:0},knocks:0,energy:0,changed:[],get moving(){return p.length},put(M,S,v,f,_=0,R=0,A=0){l[M]=1,e[M*3]=S,e[M*3+1]=v,e[M*3+2]=f,n[M*3]=_,n[M*3+1]=R,n[M*3+2]=A,a[M]=0},lay(M,S,v,f){T.put(M,S,v,f),a[M]=99},wake(M){l[M]&&!c[M]&&(a[M]=Math.min(a[M],4))},top(M,S,v=.9){let f=-1,_=(M*M+S*S)/(2*56.25);for(let R=0;R<i;R++){if(!l[R]||c[R])continue;Math.hypot(e[R*3]-M,e[R*3+2]-S)<v&&e[R*3+1]+r[R]>_&&(_=e[R*3+1]+r[R],f=R)}return{grain:f,y:_}},openUp(M){for(let S of M){let[v,f,_]=[e[S*3],e[S*3+1],e[S*3+2]],R=0,[A,L,D]=[Math.floor(v/1.16+64/2),Math.floor((f- -2)/1.16),Math.floor(_/1.16+64/2)];for(let C=D-1;C<=D+1;C++)for(let P=L;P<=L+1;P++)for(let U=A-1;U<=A+1;U++)if(!(U<0||P<0||C<0||U>=64||P>=40||C>=64))for(let O=u[U+64*(P+40*C)];O>=0;O=h[O]){if(O===S)continue;let V=e[O*3]-v,z=e[O*3+1]-f,k=e[O*3+2]-_,H=V*V+z*z+k*k;if(z<=0||H>=2.89)continue;let $=Math.sqrt(H);R+=z/$*(1.7-$)}o[S]=1/(1+R*.85)}},step(M){let S=T.hand;if(T.knocks=T.energy=0,m(),S.r>0)for(let _=0;_<i;_++)l[_]&&a[_]>4&&Math.hypot(e[_*3]-S.x,e[_*3+1]-S.y,e[_*3+2]-S.z)<S.r+.6&&T.wake(_);p=[];for(let _=0;_<i;_++)l[_]&&!c[_]&&a[_]<14&&p.push(_);if(T.changed=p,!p.length)return;let v=2,f=M/v;for(let _=0;_<v;_++){_&&m();for(let R of p){let A=R*3;n[A+1]-=150*f;for(let L=0;L<3;L++)t[A+L]=e[A+L],e[A+L]+=n[A+L]*f}b();for(let R=0;R<3;R++)for(let A=0,L=0;A<p.length;A++){let D=p[A],C=D*3,P=r[D];for(;L<g[A];L++){let z=x[L],k=a[z]<14,H=z*3,$=e[C]-e[H],ee=e[C+1]-e[H+1],de=e[C+2]-e[H+2],W=$*$+ee*ee+de*de,Q=P+r[z];if(W>=Q*Q||W<1e-9)continue;let oe=Math.sqrt(W),xe=Q-oe,ae=$/oe,Se=ee/oe,tt=de/oe,Le=k?.5:1,et=e[C]-t[C],ft=e[C+1]-t[C+1],Xe=e[C+2]-t[C+2];k&&(et-=e[H]-t[H],ft-=e[H+1]-t[H+1],Xe-=e[H+2]-t[H+2]);let kt=et*ae+ft*Se+Xe*tt;et-=kt*ae,ft-=kt*Se,Xe-=kt*tt;let yt=Math.sqrt(et*et+ft*ft+Xe*Xe),qt=yt>1e-6?Math.min(1,.16*xe/yt):0;e[C]+=(ae*xe-et*qt)*Le,e[C+1]+=(Se*xe-ft*qt)*Le,e[C+2]+=(tt*xe-Xe*qt)*Le,k?(e[H]-=(ae*xe-et*qt)*.5,e[H+1]-=(Se*xe-ft*qt)*.5,e[H+2]-=(tt*xe-Xe*qt)*.5):xe>.09&&(a[z]=6),R===0&&xe>.05&&T.knocks++}let U=e[C],O=e[C+2],V=(U*U+O*O)/(2*56.25)+P*.93;if(e[C+1]<V){let z=V-e[C+1],k=Math.hypot(U/56.25,1,O/56.25),H=e[C]-t[C],$=e[C+2]-t[C+2],ee=Math.hypot(H,$),de=ee>1e-6?Math.min(1,.75*z/ee):0;e[C]+=-U/56.25/k*z-H*de,e[C+1]+=z,e[C+2]+=-O/56.25/k*z-$*de}if(S.r>0){let z=e[C]-S.x,k=e[C+1]-S.y,H=e[C+2]-S.z,$=Math.hypot(z,k,H),ee=S.r+P;if($<ee&&$>1e-4){let de=Math.min(.5,ee-$)/$;e[C]+=z*de,e[C+1]+=Math.abs(k)*de*.8,e[C+2]+=H*de}}}for(let R of p){let A=R*3,L=r[R],D=0;for(let O=0;O<3;O++){let V=(e[A+O]-t[A+O])/f*.992;n[A+O]=Math.max(-60,Math.min(60,V)),D+=n[A+O]**2}D=Math.sqrt(D),T.energy+=Math.min(20,D),D<1?(_&&a[R]++,n[A]*=.8,n[A+2]*=.8):a[R]=0;let[C,P]=[n[A],n[A+2]],U=Math.hypot(C,P);if(U>.6){let O=Math.min(.5,U*f*.55/L)/2,V=Math.sin(O),z=Math.cos(O),[k,H]=[P/U*V,-C/U*V],$=R*4,[ee,de,W,Q]=[s[$],s[$+1],s[$+2],s[$+3]];s[$]=z*ee+k*Q-H*de,s[$+1]=z*de+H*ee-k*W,s[$+2]=z*W+H*Q+k*de,s[$+3]=z*Q-k*ee-H*W}}}T.openUp(p)}};return T}var $c=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},aM=new Ri(-1,1,1,-1,0,1),hd=class extends Zt{constructor(){super(),this.setAttribute("position",new Bt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Bt([0,2,0,0,2,0],2))}},lM=new hd,Kc=class{constructor(e){this._mesh=new St(lM,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,aM)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var Jc={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var d0={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Je(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var jr=class i extends $c{constructor(e,t=1,n,s){super(),this.strength=t,this.radius=n,this.threshold=s,this.resolution=e!==void 0?new De(e.x,e.y):new De(256,256),this.clearColor=new Je(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new It(r,o,{type:$t,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){let h=new It(r,o,{type:$t,depthBuffer:!1});h.texture.name="UnrealBloomPass.h"+u,h.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(h);let d=new It(r,o,{type:$t,depthBuffer:!1});d.texture.name="UnrealBloomPass.v"+u,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),r=Math.round(r/2),o=Math.round(o/2)}let a=d0;this.highPassUniforms=ia.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new rt({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new De(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new F(1,1,1),new F(1,1,1),new F(1,1,1),new F(1,1,1),new F(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=ia.clone(Jc.uniforms),this.blendMaterial=new rt({uniforms:this.copyUniforms,vertexShader:Jc.vertexShader,fragmentShader:Jc.fragmentShader,premultipliedAlpha:!0,blending:Yo,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Je,this._oldClearAlpha=1,this._basic=new Br,this._fsQuad=new Kc(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new De(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(e,t,n,s,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=o}_getSeparableBlurMaterial(e){let t=[],n=e/3;for(let o=0;o<e;o++)t.push(.39894*Math.exp(-.5*o*o/(n*n))/n);let s=[],r=[];for(let o=1;o<e;o+=2){let a=t[o],l=o+1<e?t[o+1]:0,c=a+l;s.push((o*a+(o+1)*l)/c),r.push(c)}return new rt({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new De(.5,.5)},direction:{value:new De(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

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

				}`})}_getCompositeMaterial(e){return new rt({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};jr.BlurDirectionX=new De(1,0);jr.BlurDirectionY=new De(0,1);var cM=document.querySelector("#picture"),Et=new Hc({canvas:cM,powerPreference:"high-performance",antialias:!1});Et.outputColorSpace=Fs;Et.setClearColor(0,1);Et.autoClear=!1;var zt=Math.min(innerWidth,innerHeight)<600,ht=new sn(34,1,.01,100),dd=new F(-.8,.36,-.48).normalize(),uM=(()=>{let e=yn(12),t=new Uint8Array(256*256*4);for(let s=0;s<4;s++){let r=new Float32Array(65536);for(let l=8,c=1;l<=128;l*=2,c*=.52){let u=Float32Array.from({length:l*l},e);for(let h=0;h<256;h++)for(let d=0;d<256;d++){let[p,x]=[d/256*l,h/256*l],[y,m]=[Math.floor(p),Math.floor(x)],[g,b]=[p-y,x-m].map(M=>M*M*(3-2*M)),T=(M,S)=>u[S%l*l+M%l];r[h*256+d]+=c*((T(y,m)*(1-g)+T(y+1,m)*g)*(1-b)+(T(y,m+1)*(1-g)+T(y+1,m+1)*g)*b)}}let[o,a]=[9,-9];for(let l of r)o=Math.min(o,l),a=Math.max(a,l);r.forEach((l,c)=>t[c*4+s]=255*(l-o)/(a-o))}let n=new Ti(t,256,256);return n.wrapS=n.wrapT=qi,n.magFilter=Nt,n.minFilter=ii,n.generateMipmaps=!0,n.needsUpdate=!0,n})(),hM=new Gs,pa=i=>{let e=hM.load(i);return e.wrapS=e.wrapT=qi,e.colorSpace=Nn,e.anisotropy=8,{value:e}},bn={time:{value:0},noise:{value:uM},dunes:pa("dunes.webp"),ripples:pa("ripples.webp"),grains:pa("grains.webp"),sun:{value:dd},high:{value:800}},ai=`
uniform float time, high;
uniform sampler2D noise, dunes, ripples, grains;
uniform vec3 sun;
float n2(vec2 p){ return texture(noise, p).r; }
float hash(vec2 p){ vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
float hash(float p){ p = fract(p * .1031); p *= p + 33.33; p *= p + p; return fract(p); }
const vec3 LIGHT = vec3(1., .885, .70);
`,ga=new St(new ni(2,2));ga.frustumCulled=!1;var f0=new Ri(-1,1,1,-1,0,1),xs="varying vec2 uv_; void main(){ uv_ = uv; gl_Position = vec4(position.xy, 0., 1.); }",va=i=>new It(4,4,{type:$t,...i}),jc=va({samples:zt?2:4,depthTexture:new ti(4,4,Dn)}),p0=va(),Qr=va({depthBuffer:!1}),Qc=va({depthBuffer:!1}),xa=[0,1].map(()=>va({depthBuffer:!1,minFilter:gt,magFilter:gt}));function Fi(i,e,t=!0){ga.material=i,Et.setRenderTarget(e),t&&Et.clear(),Et.render(ga,f0)}function fd(i){ga.material=i,Et.render(ga,f0)}var tn={picture:{value:jc.texture},depth:{value:jc.depthTexture},time:bn.time,near:{value:.1},far:{value:100},sharp:{value:1},open:{value:0},rush:{value:0},middle:{value:new De(.5,.58)},shape:{value:1}},eo=(i,e,t={})=>new rt({depthTest:!1,depthWrite:!1,blending:Xi,uniforms:i,defines:t,vertexShader:xs,fragmentShader:e}),pd=.034,ma={value:16},dM=eo(tn,`varying vec2 uv_;
uniform sampler2D picture; uniform float rush, time; uniform vec2 middle;
float ign(vec2 p){ return fract(52.9829189 * fract(dot(p, vec2(.06711056, .00583715)))); }
void main(){
  float j = ign(gl_FragCoord.xy + fract(time * 3.7) * 64.);
  vec3 sum = vec3(0.); float all = 0.;
  vec2 v = uv_ - middle;
  for (int i = 0; i < 18; i++) {
    float t = (float(i) + j) / 18.;
    float w = 1. - t * .75;
    vec3 c = texture2D(picture, middle + v * (1. - rush * t)).rgb;
    sum += min(c, vec3(6.)) * w; all += w;
  }
  gl_FragColor = vec4(sum / all, 1.);
}`),fM=eo(tn,`varying vec2 uv_;
uniform sampler2D picture, depth; uniform float near, far, sharp, open;
void main(){
  float z = texture2D(depth, uv_).r * 2. - 1.;
  float d = 2. * near * far / (far + near - z * (far - near));
  gl_FragColor = vec4(min(texture2D(picture, uv_).rgb, vec3(9.)), clamp(abs(1. - sharp / d) * open, 0., ${pd}));
}`),pM=eo(tn,`varying vec2 uv_; uniform sampler2D picture;
void main(){
  vec3 c = texture2D(picture, uv_).rgb;
  if (any(isinf(c)) || any(isnan(c))) c = vec3(0.);
  gl_FragColor = vec4(clamp(c, 0., 9.), 1.);
}`),mM=eo({from:{value:Qc.texture},block:ma},`uniform sampler2D from; uniform int block;
void main(){
  ivec2 at = ivec2(gl_FragCoord.xy) * block, end = min(at + block, textureSize(from, 0));
  float m = 0.;
  for (int y = at.y; y < end.y; y++) for (int x = at.x; x < end.x; x++) m = max(m, texelFetch(from, ivec2(x, y), 0).a);
  gl_FragColor = vec4(m);
}`),gM=eo({from:{value:xa[0].texture}},`uniform sampler2D from;
void main(){
  ivec2 at = ivec2(gl_FragCoord.xy), end = textureSize(from, 0) - 1;
  float m = 0.;
  for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) m = max(m, texelFetch(from, clamp(at + ivec2(x, y), ivec2(0), end), 0).r);
  gl_FragColor = vec4(m);
}`),xM=eo({from:{value:Qc.texture},most:{value:xa[1].texture},block:ma,shape:tn.shape,time:bn.time},`varying vec2 uv_;
uniform sampler2D from, most; uniform int block; uniform float shape, time;
float ign(vec2 p){ return fract(52.9829189 * fract(dot(p, vec2(.06711056, .00583715)))); }
void main(){
  vec4 c = texture2D(from, uv_);
  float reach = texelFetch(most, ivec2(gl_FragCoord.xy) / block, 0).r + .0022;
  float j = ign(gl_FragCoord.xy + fract(time * 3.7) * 64.) * 6.283;
  vec3 sum = c.rgb; float all = 1.;
  vec2 way = vec2(cos(j), sin(j));
  const mat2 on = mat2(-.737369, .675490, -.675490, -.737369); // a golden angle further
  for (int i = 0; i < TAPS; i++) {
    float r = sqrt((float(i) + .5) / float(TAPS)) * ${pd};
    if (r > reach) break;
    vec4 s = texture2D(from, uv_ + way * vec2(r / shape, r));
    // What lies in front spills over, what lies behind does not.
    float w = smoothstep(r - .0022, r + .0022, max(s.a, min(c.a, s.a + .004)));
    sum += s.rgb * w; all += w;
    way = on * way;
  }
  gl_FragColor = vec4(sum / all, 1.);
}`,{TAPS:zt?32:64}),m0=new jr(new De(256,256),.4,.62,.85),tr={picture:{value:Qr.texture},time:bn.time,light:{value:1},shape:tn.shape},vM=new rt({depthTest:!1,depthWrite:!1,uniforms:tr,vertexShader:xs,fragmentShader:`varying vec2 uv_; uniform sampler2D picture; uniform float time, light, shape;
vec3 film(vec3 x){ return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14), 0., 1.); }
void main(){
  vec2 d = uv_ - .5; float r = dot(d * vec2(min(shape, 1.), 1.), d * vec2(min(shape, 1.), 1.));
  vec3 c = vec3(texture2D(picture, uv_ - d * r * .0026).r, texture2D(picture, uv_).g, texture2D(picture, uv_ + d * r * .0026).b);
  c *= 1. - smoothstep(.12, .8, r) * .6;
  c = film(c * light * 1.1);
  c = pow(c, vec3(1. / 2.2));
  c = mix(c, c * c * (3. - 2. * c), .25);
  float g = fract(sin(dot(gl_FragCoord.xy + fract(time * 7.) * 91., vec2(12.9898, 78.233))) * 43758.5453) - .5;
  gl_FragColor = vec4(c + g * .02 * (1. - c.g * .6), 1.);
}`});function md({W:i,H:e,ratio:t}){Et.setPixelRatio(t),Et.setSize(i,e,!1);let[n,s]=[Math.round(i*t),Math.round(e*t)];jc.setSize(n,s),p0.setSize(n,s),Qr.setSize(n,s),Qc.setSize(n,s),ma.value=Math.ceil(pd*s)+1;for(let o of xa)o.setSize(Math.ceil(n/ma.value),Math.ceil(s/ma.value));m0.setSize(n,s),bn.high.value=s,tn.shape.value=i/e,ht.aspect=i/e;let r=Math.tan(34*Math.PI/360);ht.fov=Math.atan(i<e?r/Math.max(.62,i/e):r)*360/Math.PI,ht.setViewOffset(i,e,0,e*.08,i,e),tn.middle.value.set(.5,.58)}var _M=new F(.156,.515,-.843);function nr(i,e,t,n=0,s=0){ht.up.set(Math.sin(n),Math.cos(n),0).lerp(_M,s),ht.near=t*.02,ht.far=t*400,ht.position.copy(e).addScaledVector(i,t),ht.lookAt(e),ht.updateProjectionMatrix(),ht.updateMatrixWorld()}function g0(i=!0){let e=i?jc:p0;tn.picture.value=e.texture,Et.setRenderTarget(e),Et.clear()}function to(i,e=!0){e&&Et.clearDepth(),Et.render(i,ht)}function x0(i){tn.rush.value>.004?Fi(dM,Qr):tn.open.value>5e-4?(Fi(fM,Qc),Fi(mM,xa[0]),Fi(gM,xa[1]),Fi(xM,Qr)):Fi(pM,Qr),m0.render(Et,null,Qr,i,!1),Fi(vM,null)}var _0=16,y0=[3,8,21].map(i=>{let e=yn(i),t=Array.from({length:_0},()=>new ut(...new F(e()-.5,e()-.5,e()-.5).normalize().toArray(),.62+e()*.25)),n=new Map;return{cuts:t,shape:r=>{if(n.has(r))return n.get(r);let o=new ko(1,r);o.deleteAttribute("normal"),o.deleteAttribute("uv");let{index:a,attributes:{position:l}}=u0(o,1e-5),c=new F;for(let u=0;u<l.count;u++){c.fromBufferAttribute(l,u);let h=1;for(let d of t){let p=c.x*d.x+c.y*d.y+c.z*d.z;p>0&&(h=Math.min(h,d.w/p))}c.multiplyScalar(h*1.12),l.setXYZ(u,c.x,c.y,c.z)}return n.set(r,{index:a,places:l}),n.get(r)}}}),b0="vec3 spin(vec4 q, vec3 v){ return v + 2. * cross(q.xyz, cross(q.xyz, v) + q.w * v); }",M0=`
attribute vec3 at; attribute vec4 turn; attribute vec4 about; attribute float glow, dye;
varying vec3 place, stone, eyed; varying vec4 mine, turned, dyed; varying float lit;
${b0}
void main(){
  // about: size, seed, how open to the sky, how flat
  vec3 form = vec3(1., mix(1., .72, about.w), mix(1.12, .92, about.w));
  vec3 own = position * form * about.x;
  vec3 p = at + spin(turn, own);
  place = p; stone = position; mine = about; lit = glow; turned = turn;
  dyed = mod(floor(dye / vec4(1., 16., 256., 4096.)), 16.) / 15.;
  vec4 v = modelViewMatrix * vec4(p, 1.);
  eyed = v.xyz;
  gl_Position = projectionMatrix * v;
}`,Vn={...bn,shadow:{value:null},shadowFrom:{value:new ct},hasShadow:{value:0},key:{value:1},fill_:{value:1},flame:{value:new ut(0,0,0,0)},eye:{value:new F}},xd=`
uniform sampler2D shadow; uniform mat4 shadowFrom; uniform float hasShadow;
float shaded(vec3 p, float soft){
  if (hasShadow < .5) return 1.;
  vec4 s = shadowFrom * vec4(p, 1.); vec3 q = s.xyz * .5 + .5;
  if (q.z > 1. || q.x < 0. || q.y < 0. || q.x > 1. || q.y > 1.) return 1.;
  float a = hash(gl_FragCoord.xy) * 6.283, sum = 0.;
  for (int i = 0; i < 6; i++) {
    float r = sqrt((float(i) + .5) / 6.) * soft; float t = a + float(i) * 2.4;
    float d = texture(shadow, q.xy + vec2(cos(t), sin(t)) * r).r;
    sum += smoothstep(.0, .008, q.z - d - .003);
  }
  return 1. - sum / 6.;
}`,yM=`
${ai}
${xd}
uniform float key, fill_; uniform vec4 flame; uniform vec3 eye;
varying vec3 place, stone, eyed; varying vec4 mine, turned, dyed; varying float lit;
${b0}
uniform vec4 cuts[CUTS];
// A dark room with one low, hard lamp and a long, dim window behind.
vec3 room(vec3 d){
  float a = clamp(dot(d, sun), 0., 1.);
  vec3 c = LIGHT * (pow(a, 90.) * 16. + pow(a, 9.) * 1.1);
  c += vec3(.42, .55, .85) * smoothstep(.55, .95, d.x) * .10;
  c += vec3(.10, .11, .14) * (.3 + .7 * max(d.y, 0.)) * .5;
  return c;
}
void main(){
  vec3 v = normalize(eye - place);
  // On which of its planes is this place? Asked for every pixel, so the edges are sharp however close one comes.
  vec3 round_ = normalize(stone); float most = 0., second = 0.; vec3 flat_ = round_, other = round_;
  for (int i = 0; i < CUTS; i++) { float k = dot(round_, cuts[i].xyz) / cuts[i].w; if (k > most) { second = most; other = flat_; most = k; flat_ = cuts[i].xyz; } else if (k > second) { second = k; other = cuts[i].xyz; } }
  if (most < 1.) { second = most; other = flat_; most = 1.; flat_ = round_; }
  flat_ = normalize(mix(flat_, flat_ + other, .5 * smoothstep(.035, 0., most - second)));
  vec3 face = spin(turned, flat_);
  if (dot(face, v) < 0.) face = normalize(face - 1.05 * v * dot(face, v));
  float seed = mine.y;
  // Worn a little: not every place on a plane looks the same way.
  vec2 rub = vec2(n2(stone.xy * .31 + seed * 7.), n2(stone.yz * .33 + seed * 3.)) - .5;
  vec3 n = normalize(face + (vec3(rub, rub.x - rub.y)) * .34);
  float facing = clamp(dot(n, v), 0., 1.);
  float fresnel = .045 + .955 * pow(1. - facing, 5.);
  float s = shaded(place + face * .12, .006) ;
  float open = mine.z;
  // Clear, honey, amber, milk and a few dark ones.
  vec3 tint = vec3(1., .93, .80); float milk = .16;
  if (seed > .46) { tint = vec3(1., .80, .50); milk = .22; }
  if (seed > .70) { tint = vec3(.98, .62, .28); milk = .2; }
  if (seed > .82) { tint = vec3(1., .96, .90); milk = .7; }
  if (seed > .95) { tint = vec3(.42, .20, .15); milk = .25; }
  tint = mix(tint, dyed.rgb * 1.5, dyed.a); milk = mix(milk, .9, dyed.a);
  float direct = max(dot(n, sun), 0.) * s;
  float through = pow(max(dot(-v, sun) * .5 + .5, 0.), 3.) * (.25 + .75 * s);
  vec3 c = tint * LIGHT * key * (direct * (.22 + milk * 1.2) + through * .42 * open);
  c += tint * vec3(.10, .115, .15) * fill_ * .22 * open * (.5 + .5 * n.y);
  // In, bent, against the back of the stone, out again.
  vec3 in_ = refract(-v, n, .66);
  vec3 back = normalize(-stone + (vec3(hash(seed * 91.), hash(seed * 47.), hash(seed * 13.)) - .5) * 1.3);
  vec3 out_ = refract(in_, back, 1.5);
  if (dot(out_, out_) < .01) out_ = reflect(in_, back);
  float sees = .25 + .75 * s;
  c += room(out_) * tint * tint * key * sees * (1. - fresnel) * (1. - milk) * (.35 + .65 * open);
  c += room(reflect(-v, n)) * fresnel * key * sees * (.3 + .7 * open);
  // Another grain that shines, close by.
  if (flame.w > .001) {
    vec3 to = flame.xyz - place; float d = dot(to, to);
    vec3 l = to / sqrt(d + .01);
    c += vec3(1., .54, .22) * flame.w * (max(dot(n, l), 0.) * .9 + .22 + pow(max(dot(-v, l) * .5 + .5, 0.), 4.) * .6) * tint / (1.0 + d * .55) * (.4 + .6 * open);
  }
  // A dyed grain keeps its colour in the shade too, so that a picture made of them can be read.
  c = mix(c, dyed.rgb * (.30 + .55 * facing) * key + c * .35, dyed.a * .8);
  if (lit > .001) {
    float core = pow(facing, 1.6);
    vec3 inner = vec3(1., .50, .15) * (.55 + 1.3 * core) + vec3(1., .78, .46) * pow(max(dot(normalize(in_), normalize(-stone)), 0.), 7.) * 4.2 + room(out_) * vec3(.9, .5, .2) * .5;
    c = c * (1. - lit * .5) + inner * lit * max(key, .85) * 1.25 * (.9 + .1 * sin(time * 2.1 + seed * 9.));
  }
  gl_FragColor = vec4(c, 1.);
}`,bM={CUTS:_0},MM=y0.map(({cuts:i})=>new rt({defines:bM,uniforms:{...Vn,cuts:{value:i}},vertexShader:M0,fragmentShader:yM})),eu=13,tu=64,nu=i=>Math.round(Math.min(1,Math.max(0,i))*15),su=(i,e,t,n)=>nu(i)+nu(e)*16+nu(t)*256+nu(n)*4096,SM=[3.5,14,45,1/0];function io(i,{finest:e=zt?2:3,isShading:t=!1}={}){let n=new Float32Array(i*3),s=new Float32Array(i*4),r=new Float32Array(i*4),o=new Float32Array(i),a=new Float32Array(i),l=yn(i);for(let v=0;v<i;v++)r.set([.5,l(),1,l()],v*4),s[v*4+3]=1;let c=Array.from({length:e+1},(v,f)=>f),u=v=>{let f=new Qn,_=v.map(R=>y0.map(({shape:A},L)=>{let{index:D,places:C}=A(R),P=new fs;P.setIndex(D),P.setAttribute("position",C);let U=new Wo(new Float32Array((Math.floor(i*(L+1)/3)-Math.floor(i*L/3))*eu),eu);U.setUsage(zh);for(let[V,z,k]of[["at",3,0],["turn",4,3],["about",4,7],["glow",1,11],["dye",1,12]])P.setAttribute(V,new Fr(U,z,k));P.instanceCount=0;let O=new St(P,MM[L]);return O.frustumCulled=!1,f.add(O),{geometry:P,data:U,count:0}}));return{group:f,parts:_}},h=u(c),[d,p]=[Math.floor(i/3),Math.floor(i*2/3)],x=(v,f)=>{let _=v.count++*eu,R=v.data.array;R[_]=n[f*3],R[_+1]=n[f*3+1],R[_+2]=n[f*3+2];let A=f*4;R[_+3]=s[A],R[_+4]=s[A+1],R[_+5]=s[A+2],R[_+6]=s[A+3],R[_+7]=r[A],R[_+8]=r[A+1],R[_+9]=r[A+2],R[_+10]=r[A+3],R[_+11]=o[f],R[_+12]=a[f]},y=v=>{for(let f of v.flat())f.geometry.instanceCount=f.count,f.count&&(f.data.clearUpdateRanges(),f.data.addUpdateRange(0,f.count*eu),f.data.needsUpdate=!0)},m=v=>{for(let f of v.flat())f.count=0},g=new Int32Array(i),b=new Uint8Array(i),T=new Float32Array(i),M=new Int32Array(tu),S=t?u([1]):void 0;return{group:h.group,at:n,turn:s,about:r,glow:o,dye:a,count:i,sort(v,f){let _=v.matrixWorldInverse.elements,R=v.projectionMatrix.elements,[A,L]=[Math.hypot(R[0],1),Math.hypot(R[5],1)],[D,C]=[1/0,0];for(let U=0;U<i;U++){let O=n[U*3],V=n[U*3+1],z=n[U*3+2],k=r[U*4]*1.3;if(T[U]=-1,V<-900||k<=0)continue;let H=-(_[2]*O+_[6]*V+_[10]*z+_[14]);if(H<v.near-k)continue;let $=R[0]*(_[0]*O+_[4]*V+_[8]*z+_[12])-R[8]*H,ee=R[5]*(_[1]*O+_[5]*V+_[9]*z+_[13])-R[9]*H;if(Math.abs($)>H+k*A||Math.abs(ee)>H+k*L)continue;T[U]=Math.max(0,H),H<D&&(D=H),H>C&&(C=H);let de=k*R[5]*f*.5/Math.max(H,.001),W=0;for(;W<c.length-1&&de>SM[W];)W++;b[U]=W}M.fill(-1);let P=(tu-.01)/Math.max(1e-6,C-D);for(let U=i-1;U>=0;U--){if(T[U]<0)continue;let O=Math.max(0,Math.min(tu-1,Math.floor((T[U]-D)*P)));g[U]=M[O],M[O]=U}m(h.parts);for(let U=0;U<tu;U++)for(let O=M[U];O>=0;O=g[O])x(h.parts[b[O]][O<d?0:O<p?1:2],O);y(h.parts)},shade(){m(S.parts);for(let v=0;v<i;v++)n[v*3+1]>-900&&x(S.parts[0][v<d?0:v<p?1:2],v);return y(S.parts),S.group}}}var iu=27,no=new Ri(-iu,iu,iu,-iu,1,101);no.position.copy(dd).multiplyScalar(50);no.lookAt(0,2,0);var v0=new It(zt?1024:2048,zt?1024:2048,{type:rn,format:Ys,minFilter:gt,magFilter:gt}),wM=new rt({vertexShader:M0,fragmentShader:"void main(){ gl_FragColor = vec4(gl_FragCoord.z, 0., 0., 1.); }"}),gd=new dn;gd.overrideMaterial=wM;function S0(i){let e=i.shade();e.parent||gd.add(e),no.updateMatrixWorld(),Vn.shadowFrom.value.multiplyMatrices(no.projectionMatrix,no.matrixWorldInverse),Vn.shadow.value=null,Et.setRenderTarget(v0),Et.setClearColor(16777215,1),Et.clear(),Et.render(gd,no),Et.setClearColor(0,1),Vn.shadow.value=v0.texture,Vn.hasShadow.value=1}var so=1024,EM=i=>(i+.7)/1.6*so,TM=i=>(1-(i+.3)/2.5)*so;function w0(){let i=Object.assign(document.createElement("canvas"),{width:so,height:so}),e=i.getContext("2d");e.fillStyle="#000",e.fillRect(0,0,so,so),e.fillStyle="#fff",e.globalCompositeOperation="lighter";let t=([a,l,c,u],h,d)=>{for(let[x,y]of[[h*2.6,.022],[h*1.3,.05],[h*.6,.1]])for(let m=0;m<=160;m++){let g=m/160,b=1-g,[T,M]=[0,1].map(v=>a[v]*b**3+3*l[v]*b*b*g+3*c[v]*b*g*g+u[v]*g**3),S=Math.sin(Math.PI*g)**.6;e.globalAlpha=Math.min(1,d*y*S),e.beginPath(),e.ellipse(EM(T),TM(M),x*(.45+.55*S),x*.64*(.45+.55*S),0,0,7),e.fill()}};t([[.31,.72],[.04,.71],[-.07,.38],[.06,.08]],6,1),t([[.3,.7],[.12,.64],[-.1,.61],[-.31,.38]],5,.85),t([[-.46,.6],[-.22,.56],[-.02,.66],[.06,.81]],5,.9),t([[-.03,.16],[-.07,.3],[-.03,.5],[-.05,.7]],4,.3),t([[-.24,0],[-.1,-.045],[.08,-.045],[.24,.02]],5,.7),t([[-.2,-.05],[-.07,-.09],[.08,-.09],[.2,-.045]],4,.4),t([[.34,.68],[.37,.61],[.42,.56],[.49,.53]],4,.5),t([[.52,.91],[.56,.86],[.61,.82],[.67,.8]],4,.6);let n=[[[.21,.98,.1],[.19,1.33,.085],[.17,1.575,.075]],[[0,1,.1],[-.06,1.38,.088],[-.09,1.64,.078]],[[-.21,.93,.095],[-.3,1.26,.082],[-.37,1.51,.072]],[[-.41,.82,.085],[-.47,1.07,.07],[-.53,1.26,.062]]],s=[[.21,.89],[0,.92],[-.19,.84],[-.38,.74]],r=[.06,.02,-.12,-.2];n.forEach((a,l)=>a.forEach(([c,u,h],d)=>{let[p,x,y]=[s[l][0]+(c-s[l][0])*1.17,s[l][1]+(u-s[l][1])*1.17,h*.86];for(let[m,g]of d===1?[[.012,.55],[-.016,.32]]:[[0,.5]]){let b=r[l]*y;t([[p-y,x+m-b],[p-y*.4,x+m-.016],[p+y*.4,x+m-.016],[p+y,x+m+b]],4,g)}}));let o=new Vs(i);return o.anisotropy=8,o}async function E0(i,e,t=12){let n=await(await vi(i)).arrayBuffer(),[s,r]=new Uint32Array(n,0,2),o=new ks(new Uint8Array(n,8,s*t),t),[a,l]=[new Int16Array(n,8,s*t/2),new Int8Array(n,8,s*t)],[c,u]=[new Float32Array(s*3),new Float32Array(s*3)];for(let p=0;p<s;p++)for(let x=0;x<3;x++)c[p*3+x]=a[p*t/2+x]/e,u[p*3+x]=l[p*t+6+x]/127;let h=new Zt;h.setAttribute("position",new Dt(c,3)),h.setAttribute("normal",new Dt(u,3));let d=new Uint8Array(s*4);for(let p=0;p<s;p++)for(let x=0;x<3;x++)d[p*4+x]=o.array[p*t+9+x];if(h.setAttribute("light",new Dt(d,4,!0)),t>12){let p=new Float32Array(s*2);for(let x=0;x<s;x++)for(let y=0;y<2;y++)p[x*2+y]=a[x*t/2+6+y]/1e4;h.setAttribute("lie",new Dt(p,2)),h.setAttribute("arm",new Dt(Float32Array.from({length:s},(x,y)=>c[y*3+2]),1))}return h.setIndex(new Dt(new Uint16Array(n.slice(8+s*t,8+s*t+r*2)),1)),h}var vd=[-41.5,-12.6,10];function AM(i){let e=i.clone(),{position:t,normal:n,lie:s,arm:r}=e.attributes;for(let a=0;a<t.count;a++)t.setXYZ(a,vd[0]+t.getX(a),vd[1]-t.getY(a),vd[2]+t.getZ(a)),n.setY(a,-n.getY(a)),r.setX(a,r.getX(a)+9),s.setXY(a,5,-3);let o=e.index.array;for(let a=0;a<o.length;a+=3)[o[a],o[a+1]]=[o[a+1],o[a]];return e}var ro={...Vn,there:{value:0},warm:{value:new ut(0,.4,0,0)},isPerson:{value:0},palm:{value:null}},T0=i=>new rt({uniforms:Object.assign({...ro},{isPerson:{value:i}}),vertexShader:`attribute vec4 light; attribute vec2 lie; attribute float arm; varying vec2 lies; varying float along; varying vec3 place, n_; varying vec4 baked;
void main(){ place = position; n_ = normal; baked = light; along = arm; lies = vec2((lie.x + .7) / 1.6, (lie.y + .3) / 2.5); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }`,fragmentShader:`${ai}
${xd}
uniform float key, fill_, there, isPerson; uniform vec4 warm; uniform vec3 eye; uniform sampler2D palm;
varying vec2 lies; varying float along; varying vec3 place, n_; varying vec4 baked;
void main(){
  if (isPerson < .5 && along > 18.) discard; // the rest of the arm is in the sleeve
  vec3 v = normalize(eye * .08 - place);
  vec3 n = normalize(n_);
  vec3 base; float rough = 1., soft = 0.;
  if (isPerson < .5) {
    // Skin: an even, warm colour, folds that are only a little deeper in it, and pores that one feels more than sees.
    vec2 p = place.xz, e = vec2(1.6 / 1024., 2.5 / 1024.) * 1.5 / vec2(1.6, 2.5);
    float inner = smoothstep(-.05, .45, n.y) * smoothstep(-.32, -.12, lies.y * 2.5 - .3);
    float fold = texture(palm, lies).r * inner;
    vec2 g = vec2(texture(palm, lies + vec2(e.x, 0.)).r - texture(palm, lies - vec2(e.x, 0.)).r, texture(palm, lies - vec2(0., e.y)).r - texture(palm, lies + vec2(0., e.y)).r) * inner * .55;
    g += vec2(n2(p * .8) - n2(p * .8 + vec2(.006, 0.)), n2(p * .8) - n2(p * .8 + vec2(0., .006))) * .35;
    n = normalize(n + vec3(g.x, 0., g.y));
    float blush = n2(p * .025 + .2);
    base = mix(vec3(.68, .44, .30), vec3(.76, .51, .36), blush);
    base = mix(base, vec3(.78, .44, .34), .45 * smoothstep(1.55, 1.95, lies.y * 2.5 - .3)); // the tips are a little redder
    base *= mix(vec3(1.), vec3(.90, .79, .73), fold);
    soft = 1.;
  } else {
    float kind = baked.z * 255. / 40.;
    base = kind < .5 ? vec3(.062, .070, .092) : kind < 1.5 ? vec3(.36, .27, .17) : kind < 2.5 ? vec3(.36, .14, .075) : kind < 3.5 ? vec3(.62, .37, .26) : vec3(.10, .07, .05);
    float weave = n2(place.xy * .9) * .5 + n2(place.zy * 1.1) * .5;
    base *= .62 + .76 * weave;
  }
  float sunny = baked.x * (isPerson < .5 ? mix(shaded(place / .08, .01), 1., step(.001, warm.w)) : 1.);
  float open = baked.y * baked.y * .85 + .15 * baked.y;
  float facing = dot(n, sun);
  float wrap = soft * .22;
  float direct = max((facing + wrap) / (1. + wrap), 0.);
  vec3 red = mix(vec3(1.), vec3(1.25, .80, .62), soft * smoothstep(.45, .0, facing));
  vec3 c = base * LIGHT * red * direct * sunny * key * .86;
  c += base * mix(vec3(.10, .115, .155), vec3(.155, .118, .108), soft) * fill_ * open * (.5 + .5 * n.y) * 1.5;
  c += base * vec3(.42, .27, .15) * open * max(-n.y * .6 + .25, 0.) * .5 * key * step(.5, isPerson); // the sand gives light back
  vec3 h = normalize(sun + v);
  float edge = pow(1. - max(dot(n, v), 0.), 4.);
  c += LIGHT * pow(max(dot(n, h), 0.), 26.) * sunny * .22 * key * soft;
  c += LIGHT * edge * smoothstep(-.2, .8, facing) * baked.x * .55 * key;
  if (warm.w > .001) {
    vec3 to = warm.xyz - place; float d = dot(to, to); vec3 l = to / sqrt(d);
    float w = max((dot(n, l) + .35) / 1.35, 0.);
    c += base * vec3(1., .56, .24) * warm.w * w / (.30 + d * .62) * (.35 + .65 * open) * 1.05;
    c += vec3(1., .20, .05) * warm.w * soft * .10 / (.6 + d * .4) * (1. - w * .6);
  }
  gl_FragColor = vec4(c * there, 1.);
}`}),_d=new dn,vs=new Qn,A0=Promise.all([E0("hand.bin",1e3,16),E0("person.bin",300),vi("shadow.bin").then(i=>i.arrayBuffer())]).then(([i,e,t])=>{let n=T0(0);vs.add(new St(i,n),new St(AM(i),n));let s=new St(e,T0(1));vs.add(s),vs.one=s,_d.add(vs),ro.palm.value=w0();let r=new Ti(new Uint8Array(t),256,256,Li);return r.minFilter=r.magFilter=Nt,r.needsUpdate=!0,r});var Vd={};tx(Vd,{card:()=>hi,crumble:()=>kd,fall:()=>Hd,paint:()=>Ra,pictures:()=>Ms,put:()=>zd});var li={scene:new dn,things:[],add(i){return li.things.push(i),li.scene.add(i.grains.group),i}};var yd=6371e3,CM=.3,oo=new Gs().load("earth.webp");oo.wrapS=qi;oo.generateMipmaps=!1;oo.minFilter=Nt;var bd=`
uniform sampler2D earth;
vec4 land(vec3 e){ return textureLod(earth, vec2(atan(e.y, e.x) / 6.2831853 + .5, .5 + asin(clamp(e.z, -1., 1.)) / 3.14159265), 0.); }
/** Metres to the coast, inland is positive. */
float coastal(float red){ float k = red * 2. - 1.; return sign(k) * k * k * 1.2e6; }`;var wn={...bn,eye:{value:new F},back:{value:new ct},turned:{value:new Fe},there:{value:1},key:{value:1},dry:{value:0},person:{value:null},alone:{value:1},lamps:{value:1},valleys:pa("valleys.webp"),earth:{value:oo},small:{value:.001}},R0=new rt({depthTest:!1,depthWrite:!1,transparent:!0,premultipliedAlpha:!0,blending:Wr,blendSrc:qs,blendDst:Zo,uniforms:wn,vertexShader:xs,fragmentShader:`precision highp float;
varying vec2 uv_;
${ai}
uniform vec3 eye; uniform mat4 back; uniform mat3 turned;
uniform float there, key, dry, alone, small, lamps; uniform sampler2D person, valleys;
${bd}
const float R = ${yd.toExponential()};
const mat3 HOME_ = mat3(vec3(-0.56614, 0.80943, 0.15593), vec3(0.74596, 0.42258, 0.51476), vec3(0.35077, 0.40774, -0.84304));
mat2 rot(float a){ float c = cos(a), s = sin(a); return mat2(c, s, -s, c); }

/** Slope and light of one kind of sand. wide: how many metres one picture covers. */
void add(sampler2D kind, vec2 p, float wide, float turn, vec2 off, float steep, float weight, inout vec2 slope, inout float light){
  if (weight < .004) return;
  mat2 m = rot(turn);
  vec2 q = m * p / wide + off;
  // Two pieces of the same picture take turns, so that the eye finds no repetition.
  vec2 far = q * .37 + .21;
  float k = smoothstep(.40, .60, n2(q * .23 + off));
  vec3 a = texture(kind, q).rgb, b = texture(kind, q * .83 + .47).rgb;
  vec3 c = mix(a, b, k);
  slope += (c.rg * 2. - 1.) * steep * weight * m;
  light *= mix(1., c.b, weight);
}
/** Long dunes: the same sand, drawn out by a wind that does not turn. */
void draw_(sampler2D kind, vec2 p, float wide, float turn, float long_, vec2 off, float steep, float weight, inout vec2 slope, inout float light){
  if (weight < .004) return;
  mat2 m = rot(turn);
  vec2 q = m * p / wide; q.y /= long_;
  vec3 a = texture(kind, q + off).rgb, b = texture(kind, q * .71 + off.yx).rgb;
  vec3 c = mix(a, b, smoothstep(.40, .60, n2(q * .31 + off)));
  slope += ((c.rg * 2. - 1.) * vec2(1., 1. / long_)) * steep * weight * m;
  light *= mix(1., c.b, weight);
}
/** Noise that stays smooth however close one looks. */
float soft(vec2 p){
  vec2 i = floor(p), f = p - i; f = f * f * f * (f * (f * 6. - 15.) + 10.);
  return mix(mix(hash(i), hash(i + vec2(1., 0.)), f.x), mix(hash(i + vec2(0., 1.)), hash(i + 1.), f.x), f.y);
}
/** Noise that has the same strength at every size: rows of it, only as fine as the pixel allows. */
float fractal(vec2 p, float from, float to, float pixel){
  float sum = 0., all = 0., wide = to;
  for (int i = 0; i < 11; i++) {
    if (wide < from) break;
    float w = smoothstep(pixel * 1.5, pixel * 8., wide);
    if (w <= 0.) break;
    vec2 q = p / wide;
    sum += (soft(q * 3. + float(i) * 7.317) - soft(vec2(float(i) * 7.317))) * w * wide; // nothing at the place where the hand is
    wide *= .37;
  }
  return sum;
}
void main(){
  vec4 to = back * vec4(uv_ * 2. - 1., 1., 1.);
  vec3 d = normalize(turned * (to.xyz / to.w));
  // The ball, cut so that nothing is lost although it is a billion times as large as what we see of it.
  float b = dot(d, eye) + d.y * R;
  float c0 = dot(eye.xz, eye.xz) + eye.y * eye.y + 2. * eye.y * R;
  float cut = b * b - c0;
  float height = c0 / (R + sqrt(R * R + c0));
  if (b > 0. || cut < 0.) {
    // Past the edge: only a breath of air, lit from the side.
    float miss = b > 0. ? 1e9 : sqrt(max(dot(eye, eye) + 2. * eye.y * R + R * R - b * b, 0.)) - R;
    vec3 edge = normalize(eye + vec3(0., R, 0.) - d * b);
    float glow = b > 0. ? 0. : exp(-max(miss, 0.) / (R * .012)) * smoothstep(-.25, .6, dot(edge, sun));
    glow *= smoothstep(2e4, 3e6, height);
    // From down here the far sky keeps a trace of light where the sun is.
    float low = exp(-max(d.y, 0.) * 9.) * pow(max(dot(normalize(vec3(d.x, 0., d.z)), normalize(vec3(sun.x, 0., sun.z))), 0.), 3.) * (1. - smoothstep(1e3, 2e5, height));
    gl_FragColor = vec4(((mix(vec3(1., .80, .52) * .42, vec3(.22, .50, 1.3) * 1.15, 1. - dry)) * glow + vec3(1., .70, .40) * low * .30) * key, 0.) * there;
    return;
  }
  float far = c0 / (-b + sqrt(cut));
  vec3 p = eye + d * far;
  vec3 n = normalize(vec3(p.x, p.y + R, p.z));
  float across = length(p.xz);
  vec2 arc = across > 1e3 ? p.xz * (R * atan(across, R + p.y) / across) : p.xz;
  float graze = max(dot(n, -d), .0);
  float pixel = far * small / max(graze, .06);

  // ---- the shape of the sand, from the grain to seas of dunes
  vec2 slope = vec2(0.); float light = 1.;
  float calm = 1. - .75 * smoothstep(9., 0., abs(arc.y + 19. - arc.x * .06)) * step(arc.y, 0.); // the wet edge is smooth
    float away = length(arc);
  #define GONE(from, to) (1. - smoothstep(from, to, pixel))
  float patch_ = smoothstep(.25, .7, soft(arc * .4 + .3));
  float flat_ = smoothstep(5., 60., length(arc - vec2(1., 3.))); // it is flat where somebody sits
  add(grains, arc, .052, 0., vec2(.13, .71), 1.1, GONE(.00025, .0011) * .9, slope, light);
  add(ripples, arc + vec2(.3, 0.) * n2(arc * .07), 2.6, -.12, vec2(.4, .1), .60, GONE(.007, .055) * (.35 + .5 * patch_) * calm, slope, light);
  add(dunes, arc, 15., .34, vec2(.91, .23), .34, GONE(.05, .30) * smoothstep(3., 13., away) * .75 * calm, slope, light);
  add(dunes, arc, 62., -.10, vec2(.11, .52), .40, GONE(.12, .9) * flat_ * .8 * calm, slope, light);
  add(dunes, arc, 330., -.42, vec2(.31, .18), .70, GONE(1.1, 6.) * flat_ * (.3 + .7 * smoothstep(-34., 60., arc.y)), slope, light);
  draw_(dunes, arc, 3100., .62, 4.5, vec2(.71, .28), .85, GONE(7., 45.) * smoothstep(150., 1200., away) * .8, slope, light);
  add(valleys, arc, 34000., .9, vec2(.62, .37), .85, GONE(40., 260.) * smoothstep(1500., 12000., away) * .9, slope, light);
  add(valleys, arc, 2.7e5, 2.3, vec2(.17, .83), .70, GONE(340., 2400.) * smoothstep(2e4, 1.1e5, away) * .8, slope, light);
  add(valleys, arc, 2.2e6, .4, vec2(.83, .55), .42, GONE(4000., 26000.) * .45 * smoothstep(1e5, 6e5, away), slope, light);
  // The steps of the one who came here.
  if (pixel < .05) {
    vec2 q = arc - vec2(-.17, .55);
    float way = q.y; // from behind, out of the dunes
    float line = q.x - .9 * sin(way * .21) - .012 * way * way * .3;
    float step_ = .66, id = floor(way / step_);
    float side = mod(id, 2.) * 2. - 1.;
    vec2 f = vec2(line - side * .10, (fract(way / step_) - .5) * step_);
    f = rot(-side * .16) * f;
    float shoe = length(f * vec2(1. / .055, 1. / .14)) ;
    float on = smoothstep(.55, .9, way) * smoothstep(60., 40., way) * alone * (1. - smoothstep(.012, .05, pixel));
    float dip = smoothstep(1.35, .75, shoe) * on;
    vec2 push = normalize(f * vec2(330., 51.) + 1e-4) * smoothstep(.45, .95, shoe) * smoothstep(1.5, 1.05, shoe) * on;
    slope += push * .75;
    light *= 1. - .62 * smoothstep(1.15, .7, length((f - vec2(-.018, -.012)) * vec2(1. / .055, 1. / .14))) * on;
    slope *= 1. - .4 * dip;
  }
  // ---- the sea
  float shore = arc.y + 19. - arc.x * .06; // below nothing is water
  float bay = fractal(arc, 3., 2.6e5, pixel);
  vec3 e_ = HOME_ * n;
  vec4 map = land(e_);
  float inland = mix(shore + bay * .42, coastal(map.r) + bay * .16, smoothstep(2e4, 1.6e5, away));
  float edge = max(pixel * 1.2, .35);
  float swash = sin(time * .55 + arc.x * .021) * 1.1 + n2(arc * .04 + time * .01) * 2.4;
  float sea = smoothstep(edge, -edge, inland + swash * (1. - smoothstep(4., 60., pixel)));
  // The seas dry out from the dark side on.
  float front = n2(arc * 1.6e-7 + .13) * .8 + n2(arc * 6.1e-7) * .2;
  float isDry = smoothstep(front - .16, front + .16, dry * 1.4 - .2);
  sea *= 1. - isDry;
  float swell = 0.;
  if (sea > .001) {
    // Waves are laid on like dunes, of three sizes that follow the eye.
    vec2 e = vec2(0.); float k = 1.;
    add(ripples, arc + vec2(time * .7, time * .25), 46., .5, vec2(.2), .5, GONE(.12, .9), e, k);
    add(ripples, arc + vec2(time * 1.6, 0.), 520., .15, vec2(.5), .5, GONE(1.4, 9.), e, k);
    add(ripples, arc, 7000., .65, vec2(.8), .42, GONE(18., 130.), e, k);
    add(ripples, arc, 1.1e5, .3, vec2(.1), .34, GONE(300., 2000.), e, k);
    add(ripples, arc, 1.9e6, .5, vec2(.6), .26, GONE(5e3, 4e4), e, k);
    vec3 m = normalize(n - normalize(vec3(n.y, -n.x, 0.)) * e.x - vec3(0., 0., 1.) * e.y);
    swell = pow(max(dot(m, sun), 0.), 2.2) * k;
  }

  vec3 up = n;
  vec3 east = normalize(vec3(n.y, -n.x, 0.)), south = cross(east, n);
  vec3 s = normalize(up - east * slope.x - south * slope.y);
  float day = smoothstep(-.02, .30, dot(n, sun));
  float direct = max(dot(s, sun), 0.) * light * smoothstep(-.06, .12, dot(n, sun));
  // Dark minerals and pale ones lie in bands.
  float bands = fractal(arc + 31., 2., 6e6, pixel) / max(pixel * 600., 1.);
  float tone = clamp(.5 + bands * 1.4, 0., 1.);
  vec3 sand = mix(vec3(.60, .47, .33), vec3(1., .90, .74), .35 + .65 * tone);
  // From far away the planet has dark and pale countries, and long veils of dust.
  float land_ = smoothstep(6e4, 2e6, height);
  float blue = 1. - dry; // the air and the clouds go with the sea
  if (land_ > 0.) {
    float country = soft(arc / 2.3e6 + 3.3) * .5 + soft(arc / 8.1e5 + 1.7) * .3 + soft(arc / 2.4e5) * .2;
    vec3 desert = mix(vec3(.62, .43, .25), vec3(1., .80, .54), smoothstep(.25, .75, country));
    vec3 wood = mix(vec3(.055, .105, .035), vec3(.20, .23, .085), smoothstep(.3, .7, country));
    float grows = smoothstep(.18, .62, map.g + (country - .5) * .34);
    vec3 alive_ = mix(mix(desert, wood, grows), vec3(1.05, 1.08, 1.12), smoothstep(.35, .6, map.b + (country - .5) * .3));
    // When all of it is sand, one still sees where the seas have been.
    vec3 bare = mix(vec3(1., .80, .53), vec3(1., .92, .74), country) * mix(.42, 1., smoothstep(-2.2e5, 2e4, coastal(map.r))) * (.72 + .5 * country);
    sand = mix(sand, mix(bare, alive_, 1. - isDry), land_);
  }
  float grit = 1.;
  if (pixel < .004) grit = mix(1., .72 + .56 * hash(floor(arc / .0009)), GONE(.00025, .0011) * .5);
  float wet = smoothstep(7., 0., inland + swash) * (1. - smoothstep(2., 30., pixel)) * (1. - isDry);
  sand *= 1. - .55 * wet;
  vec3 c = sand * grit * (LIGHT * direct * mix(direct, 1., .45) * mix(3.9, 2.3, land_) + vec3(.075, .088, .125) * (.35 + .65 * s.y) * (.25 + .75 * light) * (.05 + .8 * day));
  // The unlit face of a dune picks up light from its sunlit neighbour.
  // Leave the wet edge, continental relief and the night side alone.
  float lee = (1. - smoothstep(.02, .38, direct)) * (1. - wet) * day;
  c += vec3(.14, .094, .061) * sand * lee * flat_ * (1. - land_) * (.48 + .52 * light);
  // Single grains flash.
  float flash = 0.;
  if (pixel < .02) { vec2 cell = floor(arc / max(pixel * 1.6, .0011)); flash = step(.9985, hash(cell + floor(dot(d, vec3(7., 3., 5.)) * 9.))) * light * (1. - smoothstep(.006, .02, pixel)); }
  c += LIGHT * flash * 1.7;
  vec3 h = normalize(sun - d);
  c += LIGHT * wet * pow(max(dot(normalize(up + vec3(slope.x, 0., slope.y) * .02), h), 0.), 90.) * 1.6;
  if (alone > .5 && pixel < .2) {
    vec2 q = (arc + 1.5) / 5.;
    if (q.x > 0. && q.y > 0. && q.x < 1. && q.y < 1.) {
      vec2 his = texture(person, q).rg;
      c *= mix(1., his.r, .93) * mix(.35, 1., his.g);
    }
  }
  if (sea > .001) {
    float t = time * .5;
    vec2 w = (vec2(n2(arc * .021 + t * .011), n2(arc * .023 - t * .013 + .4)) - .5) * .16 * (1. - smoothstep(6., 60., pixel));
    w += (vec2(n2(arc * .16 + t * .05), n2(arc * .17 - t * .06 + .7)) - .5) * .22 * (1. - smoothstep(.4, 3., pixel));
    w += (vec2(n2(arc * .0011 + t * .0007), n2(arc * .0013 + .2)) - .5) * .10 * (1. - smoothstep(200., 1500., pixel));
    vec3 m = normalize(n + east * w.x + south * w.y);
    float glitter = pow(max(dot(m, h), 0.), mix(420., 60., smoothstep(.5, 400., pixel)));
    float mirror = .02 + .98 * pow(1. - max(dot(m, -d), 0.), 5.);
    float shelf = smoothstep(-60. - pixel * 14., 0., inland);
    vec3 water = mix(vec3(.003, .018, .044), vec3(.024, .085, .095), shelf * .7) * (.3 + .7 * day);
    water += (LIGHT * .15 * swell + vec3(.03, .10, .17) * swell) * day * (.35 + .9 * soft(arc / max(pixel * 170., 60.)));
    water += LIGHT * glitter * 2.4 * day + vec3(.10, .085, .07) * mirror * day;
    // The surf: a few lines that come in one behind the other.
    float roll = 0.;
    float q = -inland - swash;
    for (int i = 0; i < 4; i++) {
      float line = float(i) * 9. + 2.5 - fract(t * .16) * 9.;
      if (line < 0.) line = 0.;
      float ragged = (n2(vec2(arc.x * .045, float(i) * .3 + t * .012)) - .5) * 7.;
      roll += smoothstep(1.7, .0, abs(q - line - ragged)) * exp(-line * .045) * (.35 + .9 * n2(arc * .31 + float(i)));
    }
    float lace = smoothstep(.45, .75, n2(arc * .12 + t * .01)) * smoothstep(14., 0., q) * .5;
    float white = clamp(roll + lace, 0., 1.) * (1. - smoothstep(2., 26., pixel));
    white += smoothstep(-pixel * 2.2, 0., inland) * smoothstep(1.5, 26., pixel) * .55 * (1. - smoothstep(900., 6000., pixel));
    water = mix(water, vec3(.92, .88, .80) * (.10 + 1.1 * max(dot(n, sun), 0.) * day), clamp(white, 0., .9));
    if (land_ > 0.) {
      vec3 open_ = mix(vec3(.005, .026, .080), vec3(.012, .095, .160), smoothstep(-1.3e5, 0., coastal(map.r)));
      open_ = open_ * (LIGHT * .35 + .65) * day * (2.0 + .9 * swell) + LIGHT * glitter * .3 * day;
      open_ = mix(open_, vec3(1.9, 2., 2.15) * max(dot(n, sun), 0.), smoothstep(.45, .7, map.b));
      water = mix(water, open_, land_);
    }
    c = mix(c, water, sea);
  }
  if (lamps > .001 && pixel > .5 && pixel < 400.) {
    // Two villages with a dark gorge between them.
    for (int i = 0; i < 2; i++) {
      vec2 mid = i == 0 ? vec2(-420., 640.) : vec2(-1010., 1010.);
      vec2 q = (arc - mid) / 210.;
      float in_ = exp(-dot(q, q) * 2.);
      if (in_ < .02) continue;
      float cell = max(26., pixel * 2.);
      vec2 id = floor(arc / cell); vec2 f = fract(arc / cell) - .5 - (vec2(hash(id), hash(id + 7.)) - .5) * .5;
      float lampLit = step(1. - in_ * .75, hash(id + 3.));
      c += vec3(1., .55, .18) * lampLit * exp(-dot(f, f) * 26. * min(1., cell / 26.)) * 5. * lamps * (1. - smoothstep(60., 400., pixel));
      c += vec3(1., .5, .16) * in_ * .16 * lamps;
    }
  }
  c = c * key * mix(.40, .30, smoothstep(1e6, 1e7, height));
  // Clouds in long bands, turned by the ball under them.
  float over = smoothstep(4e5, 3.5e6, height) * smoothstep(.02, .5, blue);
  if (over > 0.) {
    vec3 w = pow(abs(e_), vec3(4.)); w /= w.x + w.y + w.z;
    vec2 a = e_.yz * vec2(1., 1.5), b_ = e_.xz * vec2(1., 1.5), g = e_.xy;
    #define THREE_(k, o) (n2(a * k + o) * w.x + n2(b_ * k + o) * w.y + n2(g * k + o) * w.z)
    float bend = THREE_(.22, .3), twist = THREE_(.41, .8);
    a += vec2(bend, twist) * .5 - .4; b_ += vec2(bend, twist) * .5 - .4; g += vec2(bend, twist) * .5 - .4;
    float cloud = THREE_(.37, .1 + time * .0006) * .50 + THREE_(.93, .5) * .27 + THREE_(2.3, .2) * .15 + THREE_(5.9, .7) * .08;
    cloud += .10 * exp(-pow(e_.z / .10, 2.)) + .09 * smoothstep(.55, .8, abs(e_.z)) - .11 * exp(-pow((abs(e_.z) - .40) / .13, 2.));
    float white_ = smoothstep(.495, .68, cloud) * over;
    vec3 lit_ = LIGHT * vec3(.92, 1., 1.12) * day * (.35 + .65 * max(dot(n, sun), 0.)) * (.75 + .5 * smoothstep(.55, .8, cloud));
    c = mix(c, lit_ * .62 * key, white_ * .93);
  }
  // The rim of the ball: long light and air, blue as long as there is water.
  float air = pow(1. - graze, 3.) * smoothstep(2e4, 3e6, height);
  float lit = smoothstep(-.25, .45, dot(n, sun));
  c += mix(vec3(1., .78, .50) * .10, vec3(.24, .52, 1.25) * .62, blue) * air * lit * key;
  c += vec3(.03, .075, .19) * .30 * blue * smoothstep(2e5, 4e6, height) * lit * key;
  // From down here the far beach goes into haze.
  float haze = (1. - exp(-far / mix(2600., 60000., smoothstep(10., 3000., height)))) * (1. - smoothstep(6e3, 9e4, height));
  c = mix(c, vec3(.12, .115, .115) * key * (.35 + .9 * pow(max(dot(normalize(vec3(d.x, 0., d.z)), normalize(vec3(sun.x, 0., sun.z))), 0.), 2.)), haze * .8);
  gl_FragColor = vec4(c, 1.) * there;
}`});function C0(i){wn.eye.value.copy(ht.position),wn.eye.value.y+=CM,wn.back.value.copy(ht.projectionMatrixInverse),wn.turned.value.setFromMatrix4(ht.matrixWorld),wn.small.value=2*Math.tan(ht.fov*Math.PI/360)/i}var Sd={transparent:!0,depthTest:!1,depthWrite:!1,blending:Wr,blendSrc:qs,blendDst:qs},Md=new It(zt?1024:2048,zt?1024:2048,{type:$t,depthBuffer:!1,generateMipmaps:!0,minFilter:ii}),IM=new rt({depthTest:!1,depthWrite:!1,uniforms:bn,vertexShader:xs,fragmentShader:`varying vec2 uv_;
${ai}
float cloud(vec2 p){ return n2(p) * .5 + n2(p * 2.13 + .3) * .27 + n2(p * 4.7 + .7) * .15 + n2(p * 9.7 + .1) * .08; }
void main(){
  vec2 cell = floor(uv_ * 2.); float kind = cell.x + cell.y * 2.;
  vec2 p = (fract(uv_ * 2.) * 2. - 1.) * 1.02;
  float r = length(p), a = atan(p.y, p.x);
  vec2 q = p + kind * 3.7;
  vec2 bend = (vec2(cloud(q * .35), cloud(q * .35 + 5.)) - .5) * .30;
  p += bend * smoothstep(.1, .8, r) * .55; float R = length(p); a = atan(p.y, p.x);
  float arms = kind < .5 ? 2. : kind < 1.5 ? 4. : kind < 2.5 ? 2. : 3.;
  float wind = kind < .5 ? 5.2 : kind < 1.5 ? 6.6 : kind < 2.5 ? 4.0 : 8.5;
  float phase = arms * a - wind * log(R + .035);
  if (kind > 1.5 && kind < 2.5) phase = mix(arms * a, phase, smoothstep(.20, .34, R));
  float fine = cloud(q * .8), rough = n2(q * 1.9 + .2) * .55 + n2(q * 4.3) * .45;
  float wave = .5 + .5 * cos(phase + (fine - .5) * 2.6);
  float arm = pow(wave, 2.4), inner = smoothstep(.05, .20, R), rim = smoothstep(1., .52, r);
  float disc = exp(-R * 3.7);
  // Between two arms there are bridges and feathers.
  float feather = pow(.5 + .5 * cos(phase * 2.5 + R * 40. + rough * 9.), 3.) * .35;
  float gas = arm * (.35 + 1.5 * pow(rough, 2.)) + feather * .3 * wave;
  vec3 c = vec3(1., .72, .42) * (exp(-R * 7.5) * 1.5 + disc * .42 * (.6 + .5 * fine));
  if (kind > 1.5 && kind < 2.5) { float bar = exp(-pow(abs(p.y * cos(.9) - p.x * sin(.9)) * 13., 1.5)) * exp(-pow(abs(p.x * cos(.9) + p.y * sin(.9)) * 3.6, 4.)); c += vec3(1., .74, .45) * bar * .9; }
  c += vec3(.40, .62, 1.10) * gas * inner * disc * 2.6;
  c += vec3(.62, .78, 1.15) * gas * gas * inner * exp(-R * 2.2) * .8;
  // Clouds in which stars are born glow pink, young clusters are blue points.
  float knots = smoothstep(.70, .92, n2(q * 5.1 + .33)) * smoothstep(.3, .75, arm);
  c += vec3(1.25, .30, .46) * knots * inner * exp(-R * 1.7) * 1.5;
  float dots = pow(n2(q * 11. + .6), 9.) * arm; c += vec3(.75, .9, 1.4) * dots * inner * 5. * exp(-R * 1.2);
  float lane = pow(.5 + .5 * cos(phase + 1.15 + (fine - .5) * 3.4), 5.) * (.25 + 1.3 * pow(cloud(q * 1.7 + 2.), 1.5));
  float veins = pow(1. - abs(n2(q * 2.7 + bend) * 2. - 1.), 6.) * .45 * wave;
  float dust = (lane * 1.9 + veins) * smoothstep(.04, .16, R) * exp(-R * 1.5) * 1.6;
  gl_FragColor = vec4(c * rim * rim, dust * rim);
}`}),D0=`
uniform sampler2D maps;
vec4 above(vec2 p, float kind, float blur){
  vec2 cell = vec2(mod(kind, 2.), floor(kind / 2.));
  vec2 q = clamp(p / 1.02 * .5 + .5, .004, .996);
  return length(p) > 1. ? vec4(0.) : textureLod(maps, (q + cell) * .5, blur);
}
vec3 through(vec3 o, vec3 d, float kind, float blur, int layers, float j, float old){
  vec3 c = vec3(0.); float clear = 1.;
  float dy = abs(d.y) < .03 ? (d.y < 0. ? -.03 : .03) : d.y;
  float side = dy < 0. ? 1. : -1.;
  float steep = min(1. / abs(dy), 7.) * smoothstep(.0, .09, abs(d.y));
  // The old stars around the middle: a ball of light, half of it behind the dust.
  float t0 = -dot(o, d); vec3 mid = o + d * max(t0, 0.); mid.y *= 1.5;
  float ball = length(mid);
  vec3 bulge = vec3(1., .74, .45) * (exp(-ball * 17.) * 1.9 + exp(-ball * 6.) * .13) * (t0 > 0. ? 1. : exp(t0 * 6.));
  if (old > .5) return vec3(1., .75, .48) * (exp(-ball * 9.) * 1.4 + exp(-ball * 3.3) * .16) * smoothstep(1., .5, length(mid));
  for (int i = 0; i < layers; i++) {
    float h = 1. - 2. * (float(i) + j) / float(layers);
    float level = side * h * abs(h) * .040;
    float t = (level - o.y) / dy;
    if (t < 0.) continue;
    vec3 p = o + d * t;
    vec4 m = above(p.xz, kind, blur + abs(h) * 3.);
    float r = length(p.xz);
    float part = (abs(h) + .06) * 2. / float(layers);
    float thin = exp(-abs(level) / .009), thick = exp(-abs(level) / .024);
    c += clear * m.rgb * (thin * .75 + thick * .45) * part * steep * .85;
    clear *= exp(-m.a * exp(-abs(level) / .006) * part * steep * 1.7);
    if (i == layers / 2) c += clear * bulge * .55;
  }
  return c + bulge * .45 * clear;
}`,N0={...bn,maps:{value:Md.texture}};var wd=new vn().setFromEuler(new Ei(.36,.5,-.3)),Ed=new F(.23,.001,.12).applyQuaternion(wd),ir={...N0,eye:{value:new F},back:{value:new ct},turned:{value:new Fe},there:{value:1}},U0=new rt({...Sd,uniforms:ir,vertexShader:xs,fragmentShader:`varying vec2 uv_;
${ai}${D0}
uniform vec3 eye; uniform mat4 back; uniform mat3 turned; uniform float there;
void main(){
  vec4 to = back * vec4(uv_ * 2. - 1., 1., 1.);
  vec3 d = normalize(turned * (to.xyz / to.w));
  float b = dot(eye, d); if (dot(eye, eye) - b * b > 1.05 || (b > 0. && dot(eye, eye) > 1.05)) discard;
  float j = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(.06711056, .00583715))));
  gl_FragColor = vec4(through(eye, d, 0., 0., ${zt?10:18}, j, 0.) * there * .62, 0.);
}`}),[I0,PM]=[wd.clone().invert(),new F];function F0(){ir.eye.value.copy(PM.copy(ht.position).applyQuaternion(I0).multiplyScalar(2)),ir.back.value.copy(ht.projectionMatrixInverse),ir.turned.value.setFromMatrix4(new ct().makeRotationFromQuaternion(I0).multiply(ht.matrixWorld))}var LM=`
attribute vec4 tone; varying vec4 tone_; varying float big;
uniform float high, shine, grow, gain;
void main(){
  vec4 v = modelViewMatrix * vec4(position, 1.);
  gl_Position = projectionMatrix * v;
  float far = length(v.xyz);
  float px = tone.a * grow * high / far;
  big = clamp(px, 1.35, 6.);
  gl_PointSize = big * 2.;
  tone_ = vec4(tone.rgb * min(1., px * px / 1.8) * min(1., 10. / px) * shine * gain, 1.);
}`,DM=`varying vec4 tone_; varying float big;
void main(){ vec2 p = gl_PointCoord * 2. - 1.; float r = dot(p, p); if (r > 1.) discard;
  float a = exp(-r * 3.4) * (1. - r); gl_FragColor = vec4(tone_.rgb * a, 0.); }`,_a=8;function O0(i,e,{shine:t=1,grow:n=1,isBehind:s=!1}={}){let[r,o]=[new Float32Array(i*3),new Float32Array(i*4)];{let[u,h]=[new Float32Array(i*3),new Float32Array(i*4)];for(let y=0;y<i;y++)e(y,u,h);let d=0;for(let y of u)d=Math.max(d,Math.abs(y));let p=y=>Math.min(511,Math.floor(y/d*256+256));Float64Array.from({length:i},(y,m)=>{let[g,b,T]=[p(u[m*3]),p(u[m*3+1]),p(u[m*3+2])],M=m%_a;for(let S=8;S>=0;S--)M=M*8+(g>>S&1)*4+(b>>S&1)*2+(T>>S&1);return M*2**18+m}).sort().forEach((y,m)=>{let g=y%262144;r.set(u.subarray(g*3,g*3+3),m*3),o.set(h.subarray(g*4,g*4+4),m*4)})}let a=new Zt;a.setAttribute("position",new Dt(r,3)),a.setAttribute("tone",new Dt(o,4));let l={...bn,shine:{value:t},grow:{value:n},gain:{value:1}},c=new Fo(a,new rt({...Sd,depthTest:s,uniforms:l,vertexShader:LM,fragmentShader:DM}));return c.frustumCulled=!1,{points:c,uniforms:l,spread(u){let h=Math.max(1,Math.min(_a,Math.ceil(_a*u*7/i)));a.setDrawRange(0,Math.ceil(i*h/_a)),l.gain.value=_a/h}}}var Tt=yn(77),ci=()=>Math.sqrt(-2*Math.log(1-Tt()))*Math.cos(6.28318*Tt()),ru=(i=new F)=>i.set(ci(),ci(),ci()).normalize(),En=new F,Td=O0(zt?5e3:9e3,(i,e,t)=>{let n=10**(8.6+5.4*Tt());ru(En).multiplyScalar(n).toArray(e,i*3);let s=Tt();t.set([1,.93-s*.28,.84-s*.5,n*.0016*(.5+2.2*Tt()**6)],i*4)},{isBehind:!0}),ou=new dn;ou.add(Td.points);var P0=Math.PI/180,L0=[[8.42,26,-60,1.75,-.55,.42],[9.45,18,-59,1.6,.8,.36],[10.25,17,-63,.7,-1.7,.34]].map(([i,e,t,n,s,r])=>{let o=10**i,[a,l]=[e*P0,t*P0],c=new F(Math.sin(l)*Math.cos(a),Math.sin(a),Math.cos(l)*Math.cos(a)),u=new F(Math.cos(l),0,-Math.sin(l)),h=new F().crossVectors(c,u),d=c.multiplyScalar(o).addScaledVector(u,n*o*r).addScaledVector(h,s*o*r);return new ut(d.x,d.y,d.z,o*r)}),ya=zt?110:170,ba,Ad={...bn,key:{value:1},earth:{value:oo}};{let i=new fs().copy(new Ho(1,64,44)),[e,t]=[new Float32Array(ya*4),new Float32Array(ya*4)],n=new F(-.9,.315,.34).normalize(),s=Math.cos(.48);for(let r=0;r<ya;r++){let o=10**(8.05+4.2*(r+Tt())/ya);ru(En),En.y*=.7,En.normalize();let a=En.dot(n);if(a>s){let l=.48+.21*(a-s)/(1-s);En.addScaledVector(n,-a).normalize().multiplyScalar(Math.sin(l)).addScaledVector(n,Math.cos(l))}En.multiplyScalar(o).toArray(e,r*4),e[r*4+3]=o*(.022+.13*Tt()**3.2),t.set([Tt(),Tt(),Tt(),Tt()],r*4),r<L0.length&&L0[r].toArray(e,r*4)}i.setAttribute("at",new Ai(e,4)),i.setAttribute("about",new Ai(t,4)),i.instanceCount=ya,ba=new St(i,new rt({uniforms:Ad,transparent:!0,vertexShader:`attribute vec4 at, about; varying vec3 n_, way; varying vec4 mine;
void main(){ n_ = position; mine = about; vec3 p = at.xyz + position * at.w; way = p - cameraPosition; gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.); }`,fragmentShader:`varying vec3 n_, way; varying vec4 mine;
${ai}
uniform float key;
${bd}
void main(){
  vec3 n = normalize(n_), d = normalize(way);
  float t = mine.x * 6.28; mat2 m = mat2(cos(t), sin(t), -sin(t), cos(t));
  vec3 q = n; q.yz = m * q.yz;
  // The pictures are laid on from three sides, so that no pole shows.
  vec3 w = pow(abs(q), vec3(5.)); w /= w.x + w.y + w.z;
  float wide = .55 + mine.y * .9; vec2 off = mine.zw * 3.;
  vec3 east = normalize(vec3(n.y + .001, -n.x, 0.)), south = cross(east, n);
  vec2 slope = vec2(0.); float dark = 0.;
  #define LAY(at_, k) { vec3 a = texture(dunes, (at_) * wide + off).rgb, b = texture(dunes, (at_) * wide * 3.3 + off + .3).rgb, e = texture(ripples, (at_) * wide * 5. + off).rgb;     slope += k * ((a.rg * 2. - 1.) * .24 + (b.rg * 2. - 1.) * .34 + (e.rg * 2. - 1.) * .22); dark += k * a.b * b.b; }
  LAY(q.zy, w.x) LAY(q.xz, w.y) LAY(q.xy, w.z)
  // What comes by close has small dunes too, and single grains that flash.
  float near_ = smoothstep(3., .6, length(way) / length(cameraPosition));
  if (near_ > .01) {
    vec2 at_ = w.x > .5 ? q.zy : w.y > .5 ? q.xz : q.xy;
    vec3 g = texture(ripples, at_ * wide * 17. + off).rgb, h = texture(dunes, at_ * wide * 11. + off).rgb, j = texture(grains, at_ * wide * 60.).rgb;
    slope += near_ * ((g.rg * 2. - 1.) * .5 + (h.rg * 2. - 1.) * .5 + (j.rg * 2. - 1.) * .55); dark = mix(dark, dark * h.b, near_ * .7);
  }
  vec3 s = normalize(n - east * slope.x - south * slope.y);
  float facing = dot(n, sun);
  float light = max(dot(s, sun), 0.) * smoothstep(-.05, .15, facing) * mix(1., dark, .5);
  vec3 sand = mix(mix(vec3(1., .84, .60), vec3(1., .70, .40), mine.z), vec3(1., .93, .84), step(.72, mine.w));
  sand *= .62 + .7 * n2(q.xz * .4 + q.y * .3 + off);
  // Each is an Earth full of sand: one still sees where its seas have been.
  float sea = coastal(land(q).r) + (n2(q.xy * 1.7 + q.z) - .5) * 1.8e5;
  sand *= mix(.30, 1.05, smoothstep(-2.0e5, 3e4, sea));
  vec3 c = sand * LIGHT * light * 1.05 + vec3(.0015, .002, .0035);
  c += vec3(1., .78, .5) * pow(1. - max(dot(n, -d), 0.), 4.) * smoothstep(-.2, .5, facing) * .5;
  gl_FragColor = vec4(c, key);
}`})),ba.frustumCulled=!1,ou.add(ba)}var NM=zt?45e3:13e4,Ma,Rd=new dn;function B0(){Fi(IM,Md);let i=256,e=new It(i,i,{type:rn,depthBuffer:!1});Fi(new rt({uniforms:{maps:{value:Md.texture}},vertexShader:xs,fragmentShader:"varying vec2 uv_; uniform sampler2D maps; void main(){ gl_FragColor = texture2D(maps, uv_ * .5); }"}),e);let t=new Float32Array(i*i*4);Et.readRenderTargetPixels(e,0,0,i,i,t),e.dispose();let n=new Float32Array(i*i),s=0;for(let r=0;r<n.length;r++)n[r]=s+=(t[r*4+2]*1.1+t[r*4]*.5)*Math.max(.15,1-t[r*4+3]*.6);Ma=O0(NM,(r,o,a)=>{let l=Tt()*s,[c,u]=[0,n.length-1];for(;c<u;){let b=c+u>>1;n[b]<l?c=b+1:u=b}let[h,d]=[(c%i+Tt())/i,(Math.floor(c/i)+Tt())/i],[p,x,y]=[t[c*4],t[c*4+1],t[c*4+2]],m=Math.max(p,x,y,.001);En.set((h*2-1)*.51,ci()*.0065,(d*2-1)*.51),En.applyQuaternion(wd).toArray(o,r*3);let g=.35+.65*Tt();a.set([g*(.55+.5*p/m),g*(.5+.45*x/m),g*(.36+.65*y/m),9e-4*(.5+1.6*Tt()**8)],r*4)}),Rd.add(Ma.points)}var ao=zt?2200:4200,Cd={...N0,shine:{value:1},eyeAt:{value:new F}},Id=new dn;{let i=new fs().copy(new ni(2,2)),[e,t,n]=[new Float32Array(ao*4),new Float32Array(ao*4),new Float32Array(ao*4)],s=new vn,r=Array.from({length:260},(a,l)=>{let c=10**(.55+2.75*(l+Tt())/260);return{mid:ru().multiplyScalar(c),far:c}});for(let a=0;a<ao;a++){let l=r[Math.floor(a/ao*r.length)];Tt()<.34?ru(En).multiplyScalar(l.far*(.7+.8*Tt())):En.set(ci(),ci(),ci()).multiplyScalar(l.far*.13).add(l.mid);let u=En.length();u<4.6&&En.multiplyScalar((4.6+Tt())/u),En.toArray(e,a*4);let h=(.32+.75*Tt()**1.7)*Math.max(1,u/9)**.62;e[a*4+3]=h,s.set(ci(),ci(),ci(),ci()).normalize().toArray(t,a*4);let d=Tt()<.2?1:0;n.set([Math.floor(Tt()*4),d,Tt(),.55+.75*Tt()**2],a*4)}i.setAttribute("at",new Ai(e,4)),i.setAttribute("turn",new Ai(t,4)),i.setAttribute("about",new Ai(n,4)),i.instanceCount=ao;let o=new St(i,new rt({...Sd,uniforms:Cd,vertexShader:`attribute vec4 at, turn, about; varying vec3 from, to; varying vec4 mine; varying float px;
uniform float high;
vec3 unspin(vec4 q, vec3 v){ q.xyz = -q.xyz; return v + 2. * cross(q.xyz, cross(q.xyz, v) + q.w * v); }
void main(){
  float r = at.w * .5;
  vec3 z = normalize(cameraPosition - at.xyz), x = normalize(cross(vec3(.03, 1., .02), z)), y = cross(z, x);
  float far = length(cameraPosition - at.xyz);
  px = r * high * 1.6 / far;
  float grow = max(1., 1.6 / px); // never smaller than a point
  vec3 p = at.xyz + (x * position.x + y * position.y) * r * 1.04 * grow;
  from = unspin(turn, (cameraPosition - at.xyz) / r); to = unspin(turn, (p - at.xyz) / r);
  mine = vec4(about.xyz, about.w / (grow * grow));
  gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.);
  if (far < r * 1.3) gl_Position = vec4(2., 2., 2., 1.);
}`,fragmentShader:`varying vec3 from, to; varying vec4 mine; varying float px;
${ai}${D0}
uniform float shine;
void main(){
  vec3 d = normalize(to - from);
  float blur = clamp(log2(${zt?"512.":"1024."} / max(px * 2., 1.)), 0., 7.);
  vec3 c = through(from + d * max(dot(-from, d) - 1.2, 0.), d, mine.x, blur, px > 60. ? 9 : px > 14. ? 5 : 3, .5, mine.y);
  float grey = dot(c, vec3(.4, .4, .2));
  c = mix(vec3(grey), c, 1.35);
  c *= mix(vec3(1.), mix(vec3(1.25, .74, .46), vec3(.72, .92, 1.35), step(.5, mine.z)), .42);
  gl_FragColor = vec4(max(c, 0.) * mine.w * shine * .95, 0.);
}`}));o.frustumCulled=!1,Id.add(o)}var lo=8e-4,on=zt?3e3:4600,dt=h0(on),Qe=io(on,{isShading:!0}),z0=new dn;z0.add(Qe.group);var ce={q:-1.35,speed:0,turn:0,tip:0,key:1,palm:0,open:.02,day:1,dry:0,lamp:0,sharp:0,aim:new F(0,3,0)},sr=[[-2.7,34,14,0],[-1.35,27,14,0],[-.45,56,6,0],[.45,58,-10,2],[1.15,38,-22,0],[2.3,30,-30,0],[3.4,38,-36,0],[4.7,50,-40,-3],[6.2,58,-54,-4],[7.3,57,-66,0],[8,34,-62,0],[9,18,-58,-8],[11,16,-66,-6],[12.2,20,-76,0],[13.25,46,-88,6],[14.6,26,-100,8]];function UM(i){let e=1;for(;e<sr.length-1&&sr[e][0]<i;)e++;let[t,n]=[sr[e-1],sr[e]],s=sr[Math.max(0,e-2)],r=sr[Math.min(sr.length-1,e+1)],o=n[0]-t[0],a=_t((i-t[0])/o);return[1,2,3].map(l=>{let c=(n[l]-t[l])/o,u=s===t?c:(n[l]-s[l])/(n[0]-s[0]),h=r===n?c:(r[l]-t[l])/(r[0]-t[0]);return(2*a**3-3*a*a+1)*t[l]+(a**3-2*a*a+a)*o*u+(3*a*a-2*a**3)*n[l]+(a**3-a*a)*o*h})}var rr=new F,au=Math.PI/180;function k0(i){let[e,t,n]=UM(i),[s,r]=[(e+ce.tip)*au,(t+ce.turn)*au];return rr.set(Math.sin(r)*Math.cos(s),Math.sin(s),Math.cos(r)*Math.cos(s)),n*au}var Dd=!1,or=()=>Dd=!1,ys=new sn,lu=new qo,ui=new F,_s={right:new F,up:new F,back:new F,turn:ys.quaternion,unit:1,high:1},FM=new F;function Sa(){let i=k0(ce.q);nr(rr,FM.copy(ce.aim).multiplyScalar(1-Ne((ce.q+1.2)/1.2)),10**ce.q/lo,i),ys.copy(ht,!1),ys.matrixWorldInverse.copy(ht.matrixWorldInverse),ys.matrixWorld.extractBasis(_s.right,_s.up,_s.back),_s.high=10**ce.q/lo*Math.tan(ys.fov*au/2)*2,_s.unit=_s.high/innerHeight}var Oi=()=>_s;function ar(i,e,t=new F,n=1){lu.setFromCamera(ui.set(i/innerWidth*2-1,1-e/innerHeight*2,0),ys);let{origin:s,direction:r}=lu.ray;return t.copy(s).addScaledVector(r,n*10**ce.q/lo/-r.dot(_s.back))}function H0(i,e){lu.setFromCamera(new De(i/innerWidth*2-1,1-e/innerHeight*2),ys);let{origin:t,direction:n}=lu.ray,s;for(let r=11;r>=0;r-=.5){let o=(r-t.y)/n.y;if(o<0)return;if(ui.copy(n).multiplyScalar(o).add(t),s={x:ui.x,z:ui.z},Math.hypot(ui.x,ui.z)<26&&dt.top(ui.x,ui.z,.8).y>=r)return s}return s}function wa(i){return ui.copy(i).project(ys),{x:(ui.x+1)*.5*innerWidth,y:(1-ui.y)*.5*innerHeight}}var OM=(i,e,t)=>i/e*ht.projectionMatrix.elements[5]*.5*t,Z3=new F,Pd=new F,Ld=new F;function Nd(i,{W:e,H:t,ratio:n}){let{q:s}=ce,r=t*n,o=10**s,a=k0(s);s<1.6&&!Dd&&(S0(Qe),Dd=!0),Pd.set(0,-yd*Ne((s-6.7)/.6),0);let l=Ne((s-5.4)/1.5)*(1-Ne((s-7.7)/1.1))*.92;g0(s<3.4||s>5.4&&s<12.5),tn.open.value=0;let c=10**(s-13.1);if(s>12.2&&(nr(rr,Ld.copy(Ed).multiplyScalar(1-jt((s-11.9)/1.3)),c,a),Cd.shine.value=Ne((s-12.3)/.9)*Ke(1,.62,Ne((s-13.3)/.8)),to(Id)),s>10.6&&(nr(rr,Ld.copy(Ed).multiplyScalar(1-jt((s-11.9)/1.3)),c,a),ir.there.value=.12*Ne((s-10.9)/1.1)+.88*Ne((s-11.9)/1.2),F0(),fd(U0),Ma.uniforms.shine.value=ir.there.value*1.1,Ma.spread(Math.PI*.5*OM(.51,c,r)**2),to(Rd)),s>5.4&&s<13.3){nr(rr,Pd,o,a,l);let u=1-Ne((s-11.8)/1.3);Td.uniforms.shine.value=u*Ne((s-5.6)/1.6)*.95,Ad.key.value=(1-Ne((s-11.5)/1))*Ne((s-7.6)/.6),ba.visible=s<12.5,to(ou)}if(s>-1.2&&s<9.8&&(nr(rr,Pd,o,a,l),C0(r),wn.key.value=ce.day,wn.there.value=Ne((s+1.15)/.75),wn.dry.value=ce.dry,wn.alone.value=1,wn.lamps.value=1,fd(R0)),s<3.4){vs.scale.setScalar(.01/lo),nr(rr,Ld.copy(ce.aim).multiplyScalar(1-Ne((s+1.2)/1.2)),o/lo,a),ht.near=Math.min(ht.near,3),ht.updateProjectionMatrix(),ro.there.value=ce.palm,ro.eye.value.copy(ht.position),ro.warm.value.set(.024,.55,.016,ce.lamp),Vn.eye.value.copy(ht.position),Vn.key.value=ce.key,vs.one&&(vs.one.visible=s>-1),Qe.group.visible=V0.visible=s<1.25,s<1.25&&Qe.sort(ht,r);let u=!0;if(s<0){for(let{grains:h,isShown:d}of li.things)h.group.visible=d,d&&h.sort(ht,r);to(li.scene),u=!1}to(ce.palm>.001?Ud:z0,u),tn.open.value=ce.open*(1-Ne((s+.9)/.9)),tn.sharp.value=o/lo,tn.open.value*=ce.sharp?.7:ce.lamp?.45:1,tn.near.value=ht.near,tn.far.value=ht.far}tn.rush.value=_t(1-10**(-Math.abs(ce.speed)/55),0,.5),tr.shape.value=e/t,x0(i)}var Ud=new dn;Ud.add(_d);var V0=Qe.group.clone(!0);Ud.add(V0);var[Bi,ji]=[1e3,1120],G0=Object.assign(document.createElement("canvas"),{width:Bi,height:ji}),We=G0.getContext("2d",{willReadFrequently:!0}),du=new Vs(G0);du.colorSpace=Nn;du.anisotropy=8;var Ms=new Image;Ms.crossOrigin="anonymous";Ms.src="profile.webp";await Promise.all([Ms.decode(),document.fonts.load("600 40px Fraunces"),document.fonts.load("400 40px Fraunces")]);var BM=i=>i<100?4:i<285?2:i<540?0:i<672?1:i<912?2:3;function zM(i,e,t,n,s){We.beginPath(),We.roundRect(i,e,t,n,s)}function Fd(i,e,t,n,s,r){We.save(),zM(i,e,t,n,r),We.clip(),We.drawImage(Ms,...s,i,e,t,n),We.restore()}function Ra(i,e=hi.state){hi.state=e,We.textAlign="left",We.textBaseline="alphabetic";let t=We.createLinearGradient(0,0,Bi*.3,ji);t.addColorStop(0,"#fbf7ee"),t.addColorStop(1,"#e6e1d8"),We.fillStyle=t,We.fillRect(0,0,Bi,ji),We.drawImage(Ms,0,0,1e3,274,0,96,1e3,274),We.fillStyle=e==="locked"?"#a32b1c":e==="owned"?"#e6b45a":"#2a3350",We.fillRect(0,0,Bi,100),We.fillStyle=We.strokeStyle=e==="owned"?"#231a08":"#f4efe4",We.lineWidth=7;for(let[n,s]of[58,84].entries())We.beginPath(),We.arc(s,50,19,0,7),n?We.stroke():We.fill();We.font="600 44px Fraunces",We.fillText(i[e==="locked"?"barLocked":e==="owned"?"barOwned":"bar"],130,65),We.fillStyle="#f6f1e7",We.beginPath(),We.arc(165,400,128,0,7),We.fill(),Fd(50,285,230,230,[0,280,240,240],115),We.fillStyle="#1b2233",We.font="600 80px Fraunces",We.fillText("Nora Lind",318,460),We.font="400 40px Fraunces",We.fillStyle="#5b6478",We.fillText(i.trade,320,516);for(let n=6;n>=0;n--)We.fillStyle="#f6f1e7",We.beginPath(),We.arc(100+n*74,606,53,0,7),We.fill(),Fd(53+n*74,559,94,94,[250+n*100,290,96,96],47);We.fillStyle="#1b2233",We.font="600 42px Fraunces",We.fillText(i.contacts,632,620);for(let n=0;n<3;n++)Fd(45+n*306,688,298,212,[n*300,530,290,210],14);We.font="400 43px Fraunces",i.post.forEach((n,s)=>We.fillText(n,48,974+s*56)),We.fillStyle="#8a8f9c",We.font="400 34px Fraunces",We.fillText(i.ago,48,1088),du.needsUpdate=!0}var[lr,Ea,Od]=[50,56,12],Bd=new Uint8Array(lr*Ea).fill(255),uo=new Ti(Bd,lr,Ea,Ys);uo.minFilter=uo.magFilter=Nt;uo.unpackAlignment=1;uo.needsUpdate=!0;var hu=new rt({uniforms:{face:{value:du},when:{value:uo},now:{value:-1},grey:{value:0},light:{value:0}},vertexShader:"varying vec2 uv_; void main(){ uv_ = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:`varying vec2 uv_; uniform sampler2D face, when; uniform float now, grey, light;
float hash(vec2 p){ vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
void main(){
  // Corners like a card.
  vec2 p = abs(uv_ - .5) * vec2(${Bi}., ${ji}.) - vec2(${Bi/2-34}., ${ji/2-34}.);
  if (length(max(p, 0.)) > 34.) discard;
  vec2 cell = floor(uv_ * vec2(240., 269.));
  float left_ = texture(when, vec2(uv_.x, 1. - uv_.y)).r * ${Od}. + (hash(cell) - .5) * .34 - now;
  if (left_ < 0.) discard;
  vec3 c = pow(texture(face, uv_).rgb, vec3(2.2)) * .68;
  // The light comes from the left, as it does on the sand.
  c *= 1.08 - .30 * uv_.x - .14 * (1. - uv_.y);
  c = mix(c, vec3(dot(c, vec3(.3, .55, .15))) * vec3(.80, .84, .95), grey * (1. - smoothstep(.90, .912, uv_.y)) * .8);
  c += vec3(1., .55, .2) * smoothstep(.22, 0., left_) * .8;
  gl_FragColor = vec4(c * light, 1.);
}`}),bs=new St(new ni(1,1),hu);bs.visible=!1;bs.frustumCulled=!1;li.scene.add(bs);var hi={state:"",plane:bs,light:hu.uniforms.light,grey:hu.uniforms.grey,time:-1,landed:0,isFalling:!1},cr={w:1,h:1},[cu,Ta,uu,Aa]=[0,0,0,0].map(()=>new F);function zd(i,e,t){cr.h=t,cr.w=t*Bi/ji,Aa.copy(i),bs.position.copy(i),bs.quaternion.copy(e),bs.scale.set(cr.w,cr.h,1),new ct().makeRotationFromQuaternion(e).extractBasis(cu,Ta,uu)}var kM=46,pn=new Float32Array(on*9),co=new Float32Array(on*3);function kd(i){let e=yn(17);for(let o=0;o<Ea;o++)for(let a=0;a<lr;a++){let l=BM((o+.5)/Ea*ji),c=.5+.5*Math.sin(a*.5+o*.9)*Math.cos(o*.6-a*.23);Bd[o*lr+a]=Math.round(255*(i[l]+.85*(a/lr)+.4*c)/Od)}uo.needsUpdate=!0;let{data:t}=We.getImageData(0,0,Bi,ji),n=[];for(let o=0;o<on;o++){let[a,l]=[(.5+o*.7548777)%1,(.5+o*.5698403)%1],c=Bd[Math.floor(l*Ea)*lr+Math.floor(a*lr)]/255*Od;pn.set([a,l,c,c+.28+.5*e()**2,0,e()*1.6,e()-.5,e()-.5,e()-.5],o*9);let u=(Math.floor(l*ji)*Bi+Math.floor(a*Bi))*4,h=(t[u]*.3+t[u+1]*.55+t[u+2]*.15)/255,d=[0,1,2].map(p=>Ke(t[u+p]/255,h,l<.09?0:.35)**2.2);Qe.dye[o]=su(...d.map(p=>p**(1/1.4)),1),n.push(o)}n.sort((o,a)=>pn[o*9+3]-pn[a*9+3]);let s=[...n.keys()].sort((o,a)=>dt.at[o*3+1]-dt.at[a*3+1]+(dt.open[o]-dt.open[a])*.01),r=0;return n.forEach((o,a)=>{let l=s[a];for(let u=0;u<3;u++)co[o*3+u]=dt.at[l*3+u];Qe.about[o*4]=0,Qe.about[o*4+2]=dt.open[l];let c=Aa.y+Ta.y*(.5-pn[o*9+1])*cr.h;pn[o*9+4]=Math.sqrt(2*Math.max(1,c-co[o*3+1])/kM),r=Math.max(r,pn[o*9+3]+pn[o*9+4])}),W0=Float32Array.from(Qe.dye),hi.isFalling=!0,r}var W0;function HM(){for(let i=0;i<on;i++)dt.lay(i,...co.subarray(i*3,i*3+3)),dt.open[i]=Qe.about[i*4+2]}function Hd(i){hi.time+=i,hu.uniforms.now.value=hi.time;let e=hi.time;hi.landed=0;let t=0;for(let n=0;n<on;n++){let s=n*9,r=pn[s],o=pn[s+1],a=pn[s+2],l=pn[s+3],c=pn[s+4],u=pn[s+6],h=pn[s+7],d=pn[s+8],p=_t((e-a)*7),x=_t((e-l)/c);x<1?t++:x===1&&e-i<l+c&&hi.landed++;let y=(r-.5)*cr.w,m=(.5-o)*cr.h,g=.5+pn[s+5]+Math.sin(x*Math.PI)*5*(h+.7),b=Ne(x);Qe.at[n*3]=Ke(Aa.x+cu.x*y+Ta.x*m+uu.x*g,co[n*3],b),Qe.at[n*3+1]=Ke(Aa.y+cu.y*y+Ta.y*m+uu.y*g,co[n*3+1],x*x),Qe.at[n*3+2]=Ke(Aa.z+cu.z*y+Ta.z*m+uu.z*g,co[n*3+2],b),Qe.about[n*4]=dt.size[n]*p;let T=Math.round(15*(1-Ne((e-l)/(c*1.15))));Qe.dye[n]=W0[n]%4096+T*4096;let M=n*4,S=(1-x)*5,v=u*S,f=h*S,_=d*S,R=Math.hypot(dt.turn[M]+v,dt.turn[M+1]+f,dt.turn[M+2]+_,dt.turn[M+3])||1;Qe.turn[M]=(dt.turn[M]+v)/R,Qe.turn[M+1]=(dt.turn[M+1]+f)/R,Qe.turn[M+2]=(dt.turn[M+2]+_)/R,Qe.turn[M+3]=dt.turn[M+3]/R}or(),hi.flying=t,!(t||e<1)&&(hi.isFalling=!1,bs.visible=!1,HM())}function Gd(i=3711){return()=>{i|=0,i=i+1831565813|0;let e=Math.imul(i^i>>>15,1|i);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}var VM=Math.PI*2;function Ca(i,e){for(let[t,n]of e)i.addColorStop(t,n);return i}function Ss(i,e,t,n=1,s=!1){i.beginPath();for(let r=0;r<e.length;r+=2)r?i.lineTo(e[r],e[r+1]):i.moveTo(e[r],e[r+1]);s?(i.closePath(),i.fillStyle=t,i.fill()):(i.lineWidth=n,i.strokeStyle=t,i.stroke())}var Wd=(i,e,t)=>Ss(i,e,t,0,!0);function qd(i,e,t,n,s,r,o=0){i.beginPath(),i.ellipse(e,t,n,s,o,0,VM),i.fillStyle=r,i.fill()}function Ia(i,e,t,n,s,r="transparent",o=n){i.save(),i.translate(e,t),i.scale(1,o/n),i.fillStyle=Ca(i.createRadialGradient(0,0,0,0,0,n),[[0,s],[1,r]]),i.fillRect(-n,-n,2*n,2*n),i.restore()}function q0(i,e,t,n,s="#ffda88"){i.save(),i.translate(e,t),i.scale(n,n),i.fillStyle=s,i.beginPath(),i.moveTo(0,-1.32);for(let r=0;r<4;r++)i.quadraticCurveTo(.06,-.07,r%2?1.32:1,0),i.rotate(Math.PI/2);i.fill(),i.restore()}function Xd(i,e,t,n=.06){let r=document.createElement("canvas");r.width=r.height=173;let o=r.getContext("2d"),a=o.createImageData(173,173),l=Gd(794);for(let c=0;c<a.data.length;c+=4)a.data[c]=a.data[c+1]=a.data[c+2]=l()<.5?255:0,a.data[c+3]=255*l()*n;o.putImageData(a,0,0),i.fillStyle=i.createPattern(r,"repeat"),i.fillRect(0,0,e,t)}function fu(i,e,t,n=0){let s=document.createElement("canvas");s.setAttribute("aria-hidden","true"),s.className="together-print",s.dataset.print=e,s.style.opacity=n;let r=s.getContext("2d"),o=new Map,a=i.time,l,c,u,h,d;function p(){l=Math.min(i.W,i.H)/800,c=i.W/l,u=i.H/l,h=l*Math.min(i.ratio??1,2,Math.sqrt(27e5/(i.W*i.H)));let g=Math.round(c*h),b=Math.round(u*h);(s.width!==g||s.height!==b)&&(s.width=g,s.height=b,o.clear())}function x(g,b,T=0,M=1){let S=Math.min(h*M,Math.sqrt(42e5/(c*u)));if(!o.has(g)){let f=document.createElement("canvas");f.width=Math.ceil((c+2*T)*S),f.height=Math.ceil((u+2*T)*S);let _=f.getContext("2d");_.lineJoin=_.lineCap="round",_.setTransform(S,0,0,S,T*S,T*S),b(_),o.set(g,f)}let v=o.get(g);r.drawImage(v,-T,-T,v.width/S,v.height/S)}function y(){p();let g=i.time-a;d===g&&o.size&&i.paused||(d=g,r.save(),r.setTransform(h,0,0,h,0,0),r.clearRect(0,0,c+1,u+1),r.lineJoin=r.lineCap="round",t({c:r,w:c,h:u,t:g,cache:x,unit:l,tall:c<.95*u}),r.restore())}p(),document.body.append(s),i.layers.add(y);let m={paint:y,get size(){return{w:c,h:u,unit:l}},opacity(g){s.style.opacity=_t(g)},fade(g,b=.8){let T=Number(s.style.opacity);return i.during(b,M=>m.opacity(Ke(T,g,Ne(M))))},remove(){i.layers.delete(y),s.remove(),s.width=s.height=1,o.clear()}};return m}var GM="Fraunces";function Yd(i,e,t,n,s,r,o=800,a=GM,l="center",c=510){i.fillStyle=r,i.textAlign=l,i.textBaseline="middle",i.font=c+" "+s+'px "'+a+'", sans-serif',i.fillText(e,t,n,o)}var WM=17,X0=25,Pa=zt?330:470,ho=78;async function Zd(i,e,t=4){await document.fonts.load("600 200px 'Plex Mono'",i);let s=Object.assign(document.createElement("canvas"),{width:200,height:300}).getContext("2d",{willReadFrequently:!0}),r=yn(t);return new Map([...new Set(i)].map(o=>{if(s.fillStyle="#000",s.fillRect(0,0,200,300),s.fillStyle=s.strokeStyle="#fff",s.font="600 262px 'Plex Mono'",s.textAlign="center",s.lineWidth=7,o==="\u2026")for(let u of[36,100,164])s.beginPath(),s.arc(u,200,17,0,7),s.fill();else s.fillText(o,100,223),s.strokeText(o,100,223);let{data:a}=s.getImageData(0,0,200,300),l=(u,h)=>a[(Math.floor(h)*200+Math.floor(u))*4]>128,c=[];for(let u=8.6;c.length<e&&u>3;u*=.94)for(let h=0;h<9e3&&c.length<e;h++){let[d,p]=[r()*199,r()*299];l(d,p)&&c.every(([x,y])=>(x-d)**2+(y-p)**2>u*u)&&c.push([d,p])}for(;c.length<e;)c.push(c[Math.floor(r()*c.length)]);return[o,new Float32Array(c.flatMap(([u,h])=>[(u-100)/260*1.1,(130-h)/260*1.1,r()-.5]))]}))}var pu=io(Pa*2+ho),ur=yn(8),Y0=Array.from({length:pu.count},(i,e)=>(new vn(ur()-.5,ur()-.5,ur()-.5,ur()-.5).normalize().toArray(pu.turn,e*4),[ur(),ur(),ur()])),Z0,Ut=li.add({grains:pu,figures:String(ho),lift:0,light:0,fallen:0,isShown:!1,async prepare(){Z0=await Zd(Ut.figures,Pa)}});function $0({right:i,up:e,back:t,high:n},s,r,o){let{at:a,glow:l,about:c}=pu,u=Math.min(r*.83,n*.335),h=Math.min(u*.78,n*.203),d=Math.min(u/23.8,h/16),p=ot?0:o,x=(y,m,g,b,T,M,S)=>{let[v,f,_]=Y0[y],R=jt((Ut.lift-S)/.58),A=Math.max(0,Ut.fallen-.44*v),L=(f-.5)*2,D=(1-R)*(_<.5?1:-1);ot||(m=Ke(13*L,m,R)+13*D*Math.sin(R*3.14)*v+(f-.5)*12*A,g=Ke(-26-5*_,g,R)+4*Math.sin(R*3.14)*_-53*A**2,b+=D*10*f+(_-.5)*12*A);let C=Ne(R*3)*(ot?1-Ne(Ut.fallen*2):1),P=y*3;a[P]=s.x+d*(i.x*m+e.x*g+t.x*b),a[P+1]=s.y+d*(i.y*m+e.y*g+t.y*b),a[P+2]=s.z+d*(i.z*m+e.z*g+t.z*b),c[y*4]=Math.max(.001,T*d*C),l[y]=M*C*(1-Ne(Ut.fallen*2))};for(let y=0;y<2;y++){let m=Z0.get(Ut.figures[y]);for(let g=0;g<Pa;g++){let b=y*Pa+g,[T,M,S]=Y0[b],v=(y-.5)*WM+m[g*3]*X0,f=m[g*3+1]*X0+Math.sin(p*.8+T*16)*.1,_=m[g*3+2]*2.4,R=ot?0:.13*Math.exp(-((p%6-3-v*.094)**2)*2.4);x(b,v,f,_,.55+.18*M,.16+R+.12*S,y*.11+T*.24)}}for(let y=0;y<ho;y++){let m=(y+Math.floor(y/13)*.75)/(ho+4.5),g=Math.PI*2*m,b=Math.exp(-(((Ut.light*ho-y)/3.1)**2)),T=Ne((Ut.light*ho-y)/3),M=y%13?.44:.62;x(Pa*2+y,u*Math.sin(g)/d,h*Math.cos(g)/d,Math.sin(g*2+p*.74)*1.05,M,.05+T*.38+b*.62,.21+m*.2)}}function $d(i){return i instanceof Uint8Array||ArrayBuffer.isView(i)&&i.constructor.name==="Uint8Array"}function fo(i,e=""){if(!Number.isSafeInteger(i)||i<0){let t=e&&`"${e}" `;throw new Error(`${t}expected integer >= 0, got ${i}`)}}function Gt(i,e,t=""){let n=$d(i),s=i?.length,r=e!==void 0;if(!n||r&&s!==e){let o=t&&`"${t}" `,a=r?` of length ${e}`:"",l=n?`length=${s}`:`type=${typeof i}`;throw new Error(o+"expected Uint8Array"+a+", got "+l)}return i}function Kd(i,e=!0){if(i.destroyed)throw new Error("Hash instance has been destroyed");if(e&&i.finished)throw new Error("Hash#digest() has already been called")}function J0(i,e){Gt(i,void 0,"digestInto() output");let t=e.outputLen;if(i.length<t)throw new Error('"digestInto() output" expected to be of length >='+t)}function La(...i){for(let e=0;e<i.length;e++)i[e].fill(0)}function mu(i){return new DataView(i.buffer,i.byteOffset,i.byteLength)}function di(i,e){return i<<32-e|i>>>e}var j0=typeof Uint8Array.from([]).toHex=="function"&&typeof Uint8Array.fromHex=="function",qM=Array.from({length:256},(i,e)=>e.toString(16).padStart(2,"0"));function ws(i){if(Gt(i),j0)return i.toHex();let e="";for(let t=0;t<i.length;t++)e+=qM[i[t]];return e}var Qi={_0:48,_9:57,A:65,F:70,a:97,f:102};function K0(i){if(i>=Qi._0&&i<=Qi._9)return i-Qi._0;if(i>=Qi.A&&i<=Qi.F)return i-(Qi.A-10);if(i>=Qi.a&&i<=Qi.f)return i-(Qi.a-10)}function Da(i){if(typeof i!="string")throw new Error("hex string expected, got "+typeof i);if(j0)return Uint8Array.fromHex(i);let e=i.length,t=e/2;if(e%2)throw new Error("hex string expected, got unpadded hex of length "+e);let n=new Uint8Array(t);for(let s=0,r=0;s<t;s++,r+=2){let o=K0(i.charCodeAt(r)),a=K0(i.charCodeAt(r+1));if(o===void 0||a===void 0){let l=i[r]+i[r+1];throw new Error('hex string expected, got non-hex character "'+l+'" at index '+r)}n[s]=o*16+a}return n}function Es(...i){let e=0;for(let n=0;n<i.length;n++){let s=i[n];Gt(s),e+=s.length}let t=new Uint8Array(e);for(let n=0,s=0;n<i.length;n++){let r=i[n];t.set(r,s),s+=r.length}return t}function Q0(i,e={}){let t=(s,r)=>i(r).update(s).digest(),n=i(void 0);return t.outputLen=n.outputLen,t.blockLen=n.blockLen,t.create=s=>i(s),Object.assign(t,e),Object.freeze(t)}function Na(i=32){let e=typeof globalThis=="object"?globalThis.crypto:null;if(typeof e?.getRandomValues!="function")throw new Error("crypto.getRandomValues must be defined");return e.getRandomValues(new Uint8Array(i))}var eg=i=>({oid:Uint8Array.from([6,9,96,134,72,1,101,3,4,2,i])});function tg(i,e,t){return i&e^~i&t}function ng(i,e,t){return i&e^i&t^e&t}var gu=class{blockLen;outputLen;padOffset;isLE;buffer;view;finished=!1;length=0;pos=0;destroyed=!1;constructor(e,t,n,s){this.blockLen=e,this.outputLen=t,this.padOffset=n,this.isLE=s,this.buffer=new Uint8Array(e),this.view=mu(this.buffer)}update(e){Kd(this),Gt(e);let{view:t,buffer:n,blockLen:s}=this,r=e.length;for(let o=0;o<r;){let a=Math.min(s-this.pos,r-o);if(a===s){let l=mu(e);for(;s<=r-o;o+=s)this.process(l,o);continue}n.set(e.subarray(o,o+a),this.pos),this.pos+=a,o+=a,this.pos===s&&(this.process(t,0),this.pos=0)}return this.length+=e.length,this.roundClean(),this}digestInto(e){Kd(this),J0(e,this),this.finished=!0;let{buffer:t,view:n,blockLen:s,isLE:r}=this,{pos:o}=this;t[o++]=128,La(this.buffer.subarray(o)),this.padOffset>s-o&&(this.process(n,0),o=0);for(let h=o;h<s;h++)t[h]=0;n.setBigUint64(s-8,BigInt(this.length*8),r),this.process(n,0);let a=mu(e),l=this.outputLen;if(l%4)throw new Error("_sha2: outputLen must be aligned to 32bit");let c=l/4,u=this.get();if(c>u.length)throw new Error("_sha2: outputLen bigger than state");for(let h=0;h<c;h++)a.setUint32(4*h,u[h],r)}digest(){let{buffer:e,outputLen:t}=this;this.digestInto(e);let n=e.slice(0,t);return this.destroy(),n}_cloneInto(e){e||=new this.constructor,e.set(...this.get());let{blockLen:t,buffer:n,length:s,finished:r,destroyed:o,pos:a}=this;return e.destroyed=o,e.finished=r,e.length=s,e.pos=a,s%t&&e.buffer.set(n),e}clone(){return this._cloneInto()}},es=Uint32Array.from([1779033703,3144134277,1013904242,2773480762,1359893119,2600822924,528734635,1541459225]);var XM=Uint32Array.from([1116352408,1899447441,3049323471,3921009573,961987163,1508970993,2453635748,2870763221,3624381080,310598401,607225278,1426881987,1925078388,2162078206,2614888103,3248222580,3835390401,4022224774,264347078,604807628,770255983,1249150122,1555081692,1996064986,2554220882,2821834349,2952996808,3210313671,3336571891,3584528711,113926993,338241895,666307205,773529912,1294757372,1396182291,1695183700,1986661051,2177026350,2456956037,2730485921,2820302411,3259730800,3345764771,3516065817,3600352804,4094571909,275423344,430227734,506948616,659060556,883997877,958139571,1322822218,1537002063,1747873779,1955562222,2024104815,2227730452,2361852424,2428436474,2756734187,3204031479,3329325298]),Ts=new Uint32Array(64),Jd=class extends gu{constructor(e){super(64,e,8,!1)}get(){let{A:e,B:t,C:n,D:s,E:r,F:o,G:a,H:l}=this;return[e,t,n,s,r,o,a,l]}set(e,t,n,s,r,o,a,l){this.A=e|0,this.B=t|0,this.C=n|0,this.D=s|0,this.E=r|0,this.F=o|0,this.G=a|0,this.H=l|0}process(e,t){for(let h=0;h<16;h++,t+=4)Ts[h]=e.getUint32(t,!1);for(let h=16;h<64;h++){let d=Ts[h-15],p=Ts[h-2],x=di(d,7)^di(d,18)^d>>>3,y=di(p,17)^di(p,19)^p>>>10;Ts[h]=y+Ts[h-7]+x+Ts[h-16]|0}let{A:n,B:s,C:r,D:o,E:a,F:l,G:c,H:u}=this;for(let h=0;h<64;h++){let d=di(a,6)^di(a,11)^di(a,25),p=u+d+tg(a,l,c)+XM[h]+Ts[h]|0,y=(di(n,2)^di(n,13)^di(n,22))+ng(n,s,r)|0;u=c,c=l,l=a,a=o+p|0,o=r,r=s,s=n,n=p+y|0}n=n+this.A|0,s=s+this.B|0,r=r+this.C|0,o=o+this.D|0,a=a+this.E|0,l=l+this.F|0,c=c+this.G|0,u=u+this.H|0,this.set(n,s,r,o,a,l,c,u)}roundClean(){La(Ts)}destroy(){this.set(0,0,0,0,0,0,0,0),La(this.buffer)}},jd=class extends Jd{A=es[0]|0;B=es[1]|0;C=es[2]|0;D=es[3]|0;E=es[4]|0;F=es[5]|0;G=es[6]|0;H=es[7]|0;constructor(){super(32)}};var Qd=Q0(()=>new jd,eg(1));var tf=BigInt(0),ef=BigInt(1);function nf(i,e=""){if(typeof i!="boolean"){let t=e&&`"${e}" `;throw new Error(t+"expected boolean, got type="+typeof i)}return i}function YM(i){if(typeof i=="bigint"){if(!$M(i))throw new Error("positive bigint expected, got "+i)}else fo(i);return i}function ig(i){if(typeof i!="string")throw new Error("hex string expected, got "+typeof i);return i===""?tf:BigInt("0x"+i)}function po(i){return ig(ws(i))}function sf(i){return ig(ws(ZM(Gt(i)).reverse()))}function xu(i,e){fo(e),i=YM(i);let t=Da(i.toString(16).padStart(e*2,"0"));if(t.length!==e)throw new Error("number too large");return t}function rf(i,e){return xu(i,e).reverse()}function ZM(i){return Uint8Array.from(i)}function sg(i){return Uint8Array.from(i,(e,t)=>{let n=e.charCodeAt(0);if(e.length!==1||n>127)throw new Error(`string contains non-ASCII character "${i[t]}" with code ${n} at position ${t}`);return n})}var $M=i=>typeof i=="bigint"&&tf<=i;function of(i){let e;for(e=0;i>tf;i>>=ef,e+=1);return e}var vu=i=>(ef<<BigInt(i))-ef;function _u(i,e={},t={}){if(!i||typeof i!="object")throw new Error("expected valid options object");function n(r,o,a){let l=i[r];if(a&&l===void 0)return;let c=typeof l;if(c!==o||l===null)throw new Error(`param "${r}" is invalid: expected ${o}, got ${c}`)}let s=(r,o)=>Object.entries(r).forEach(([a,l])=>n(a,l,o));s(e,!1),s(t,!0)}function af(i){let e=new WeakMap;return(t,...n)=>{let s=e.get(t);if(s!==void 0)return s;let r=i(t,...n);return e.set(t,r),r}}var Mn=BigInt(0),mn=BigInt(1),hr=BigInt(2),ag=BigInt(3),lg=BigInt(4),cg=BigInt(5),KM=BigInt(7),ug=BigInt(8),JM=BigInt(9),hg=BigInt(16);function fi(i,e){let t=i%e;return t>=Mn?t:e+t}function Un(i,e,t){let n=i;for(;e-- >Mn;)n*=n,n%=t;return n}function rg(i,e){if(i===Mn)throw new Error("invert: expected non-zero number");if(e<=Mn)throw new Error("invert: expected positive modulus, got "+e);let t=fi(i,e),n=e,s=Mn,r=mn,o=mn,a=Mn;for(;t!==Mn;){let c=n/t,u=n%t,h=s-o*c,d=r-a*c;n=t,t=u,s=o,r=a,o=h,a=d}if(n!==mn)throw new Error("invert: does not exist");return fi(s,e)}function cf(i,e,t){if(!i.eql(i.sqr(e),t))throw new Error("Cannot find square root")}function dg(i,e){let t=(i.ORDER+mn)/lg,n=i.pow(e,t);return cf(i,n,e),n}function jM(i,e){let t=(i.ORDER-cg)/ug,n=i.mul(e,hr),s=i.pow(n,t),r=i.mul(e,s),o=i.mul(i.mul(r,hr),s),a=i.mul(r,i.sub(o,i.ONE));return cf(i,a,e),a}function QM(i){let e=mo(i),t=fg(i),n=t(e,e.neg(e.ONE)),s=t(e,n),r=t(e,e.neg(n)),o=(i+KM)/hg;return(a,l)=>{let c=a.pow(l,o),u=a.mul(c,n),h=a.mul(c,s),d=a.mul(c,r),p=a.eql(a.sqr(u),l),x=a.eql(a.sqr(h),l);c=a.cmov(c,u,p),u=a.cmov(d,h,x);let y=a.eql(a.sqr(u),l),m=a.cmov(c,u,y);return cf(a,m,l),m}}function fg(i){if(i<ag)throw new Error("sqrt is not defined for small field");let e=i-mn,t=0;for(;e%hr===Mn;)e/=hr,t++;let n=hr,s=mo(i);for(;og(s,n)===1;)if(n++>1e3)throw new Error("Cannot find square root: probably non-prime P");if(t===1)return dg;let r=s.pow(n,e),o=(e+mn)/hr;return function(l,c){if(l.is0(c))return c;if(og(l,c)!==1)throw new Error("Cannot find square root");let u=t,h=l.mul(l.ONE,r),d=l.pow(c,e),p=l.pow(c,o);for(;!l.eql(d,l.ONE);){if(l.is0(d))return l.ZERO;let x=1,y=l.sqr(d);for(;!l.eql(y,l.ONE);)if(x++,y=l.sqr(y),x===u)throw new Error("Cannot find square root");let m=mn<<BigInt(u-x-1),g=l.pow(h,m);u=x,h=l.sqr(g),d=l.mul(d,h),p=l.mul(p,g)}return p}}function eS(i){return i%lg===ag?dg:i%ug===cg?jM:i%hg===JM?QM(i):fg(i)}var tS=["create","isValid","is0","neg","inv","sqrt","sqr","eql","add","sub","mul","pow","div","addN","subN","mulN","sqrN"];function pg(i){let e={ORDER:"bigint",BYTES:"number",BITS:"number"},t=tS.reduce((n,s)=>(n[s]="function",n),e);return _u(i,t),i}function nS(i,e,t){if(t<Mn)throw new Error("invalid exponent, negatives unsupported");if(t===Mn)return i.ONE;if(t===mn)return e;let n=i.ONE,s=e;for(;t>Mn;)t&mn&&(n=i.mul(n,s)),s=i.sqr(s),t>>=mn;return n}function uf(i,e,t=!1){let n=new Array(e.length).fill(t?i.ZERO:void 0),s=e.reduce((o,a,l)=>i.is0(a)?o:(n[l]=o,i.mul(o,a)),i.ONE),r=i.inv(s);return e.reduceRight((o,a,l)=>i.is0(a)?o:(n[l]=i.mul(o,n[l]),i.mul(o,a)),r),n}function og(i,e){let t=(i.ORDER-mn)/hr,n=i.pow(e,t),s=i.eql(n,i.ONE),r=i.eql(n,i.ZERO),o=i.eql(n,i.neg(i.ONE));if(!s&&!r&&!o)throw new Error("invalid Legendre symbol result");return s?1:r?0:-1}function iS(i,e){e!==void 0&&fo(e);let t=e!==void 0?e:i.toString(2).length,n=Math.ceil(t/8);return{nBitLength:t,nByteLength:n}}var lf=class{ORDER;BITS;BYTES;isLE;ZERO=Mn;ONE=mn;_lengths;_sqrt;_mod;constructor(e,t={}){if(e<=Mn)throw new Error("invalid field: expected ORDER > 0, got "+e);let n;this.isLE=!1,t!=null&&typeof t=="object"&&(typeof t.BITS=="number"&&(n=t.BITS),typeof t.sqrt=="function"&&(this.sqrt=t.sqrt),typeof t.isLE=="boolean"&&(this.isLE=t.isLE),t.allowedLengths&&(this._lengths=t.allowedLengths?.slice()),typeof t.modFromBytes=="boolean"&&(this._mod=t.modFromBytes));let{nBitLength:s,nByteLength:r}=iS(e,n);if(r>2048)throw new Error("invalid field: expected ORDER of <= 2048 bytes");this.ORDER=e,this.BITS=s,this.BYTES=r,this._sqrt=void 0,Object.preventExtensions(this)}create(e){return fi(e,this.ORDER)}isValid(e){if(typeof e!="bigint")throw new Error("invalid field element: expected bigint, got "+typeof e);return Mn<=e&&e<this.ORDER}is0(e){return e===Mn}isValidNot0(e){return!this.is0(e)&&this.isValid(e)}isOdd(e){return(e&mn)===mn}neg(e){return fi(-e,this.ORDER)}eql(e,t){return e===t}sqr(e){return fi(e*e,this.ORDER)}add(e,t){return fi(e+t,this.ORDER)}sub(e,t){return fi(e-t,this.ORDER)}mul(e,t){return fi(e*t,this.ORDER)}pow(e,t){return nS(this,e,t)}div(e,t){return fi(e*rg(t,this.ORDER),this.ORDER)}sqrN(e){return e*e}addN(e,t){return e+t}subN(e,t){return e-t}mulN(e,t){return e*t}inv(e){return rg(e,this.ORDER)}sqrt(e){return this._sqrt||(this._sqrt=eS(this.ORDER)),this._sqrt(this,e)}toBytes(e){return this.isLE?rf(e,this.BYTES):xu(e,this.BYTES)}fromBytes(e,t=!1){Gt(e);let{_lengths:n,BYTES:s,isLE:r,ORDER:o,_mod:a}=this;if(n){if(!n.includes(e.length)||e.length>s)throw new Error("Field.fromBytes: expected "+n+" bytes, got "+e.length);let c=new Uint8Array(s);c.set(e,r?0:c.length-e.length),e=c}if(e.length!==s)throw new Error("Field.fromBytes: expected "+s+" bytes, got "+e.length);let l=r?sf(e):po(e);if(a&&(l=fi(l,o)),!t&&!this.isValid(l))throw new Error("invalid field element: outside of range 0..ORDER");return l}invertBatch(e){return uf(this,e)}cmov(e,t,n){return n?t:e}};function mo(i,e={}){return new lf(i,e)}function mg(i){if(typeof i!="bigint")throw new Error("field order must be bigint");let e=i.toString(2).length;return Math.ceil(e/8)}function sS(i){let e=mg(i);return e+Math.ceil(e/2)}function gg(i,e,t=!1){Gt(i);let n=i.length,s=mg(e),r=sS(e);if(n<16||n<r||n>1024)throw new Error("expected "+r+"-1024 bytes of input, got "+n);let o=t?sf(i):po(i),a=fi(o,e-mn)+mn;return t?rf(a,s):xu(a,s)}var go=BigInt(0),dr=BigInt(1);function Ua(i,e){let t=e.negate();return i?t:e}function pf(i,e){let t=uf(i.Fp,e.map(n=>n.Z));return e.map((n,s)=>i.fromAffine(n.toAffine(t[s])))}function yg(i,e){if(!Number.isSafeInteger(i)||i<=0||i>e)throw new Error("invalid window size, expected [1.."+e+"], got W="+i)}function hf(i,e){yg(i,e);let t=Math.ceil(e/i)+1,n=2**(i-1),s=2**i,r=vu(i),o=BigInt(i);return{windows:t,windowSize:n,mask:r,maxNumber:s,shiftBy:o}}function xg(i,e,t){let{windowSize:n,mask:s,maxNumber:r,shiftBy:o}=t,a=Number(i&s),l=i>>o;a>n&&(a-=r,l+=dr);let c=e*n,u=c+Math.abs(a)-1,h=a===0,d=a<0,p=e%2!==0;return{nextN:l,offset:u,isZero:h,isNeg:d,isNegF:p,offsetF:c}}var df=new WeakMap,bg=new WeakMap;function ff(i){return bg.get(i)||1}function vg(i){if(i!==go)throw new Error("invalid wNAF")}var yu=class{BASE;ZERO;Fn;bits;constructor(e,t){this.BASE=e.BASE,this.ZERO=e.ZERO,this.Fn=e.Fn,this.bits=t}_unsafeLadder(e,t,n=this.ZERO){let s=e;for(;t>go;)t&dr&&(n=n.add(s)),s=s.double(),t>>=dr;return n}precomputeWindow(e,t){let{windows:n,windowSize:s}=hf(t,this.bits),r=[],o=e,a=o;for(let l=0;l<n;l++){a=o,r.push(a);for(let c=1;c<s;c++)a=a.add(o),r.push(a);o=a.double()}return r}wNAF(e,t,n){if(!this.Fn.isValid(n))throw new Error("invalid scalar");let s=this.ZERO,r=this.BASE,o=hf(e,this.bits);for(let a=0;a<o.windows;a++){let{nextN:l,offset:c,isZero:u,isNeg:h,isNegF:d,offsetF:p}=xg(n,a,o);n=l,u?r=r.add(Ua(d,t[p])):s=s.add(Ua(h,t[c]))}return vg(n),{p:s,f:r}}wNAFUnsafe(e,t,n,s=this.ZERO){let r=hf(e,this.bits);for(let o=0;o<r.windows&&n!==go;o++){let{nextN:a,offset:l,isZero:c,isNeg:u}=xg(n,o,r);if(n=a,!c){let h=t[l];s=s.add(u?h.negate():h)}}return vg(n),s}getPrecomputes(e,t,n){let s=df.get(t);return s||(s=this.precomputeWindow(t,e),e!==1&&(typeof n=="function"&&(s=n(s)),df.set(t,s))),s}cached(e,t,n){let s=ff(e);return this.wNAF(s,this.getPrecomputes(s,e,n),t)}unsafe(e,t,n,s){let r=ff(e);return r===1?this._unsafeLadder(e,t,s):this.wNAFUnsafe(r,this.getPrecomputes(r,e,n),t,s)}createCache(e,t){yg(t,this.bits),bg.set(e,t),df.delete(e)}hasCache(e){return ff(e)!==1}};function Mg(i,e,t,n){let s=e,r=i.ZERO,o=i.ZERO;for(;t>go||n>go;)t&dr&&(r=r.add(s)),n&dr&&(o=o.add(s)),s=s.double(),t>>=dr,n>>=dr;return{p1:r,p2:o}}function _g(i,e,t){if(e){if(e.ORDER!==i)throw new Error("Field.ORDER must match order: Fp == p, Fn == n");return pg(e),e}else return mo(i,{isLE:t})}function Sg(i,e,t={},n){if(n===void 0&&(n=i==="edwards"),!e||typeof e!="object")throw new Error(`expected valid ${i} CURVE object`);for(let l of["p","n","h"]){let c=e[l];if(!(typeof c=="bigint"&&c>go))throw new Error(`CURVE.${l} must be positive bigint`)}let s=_g(e.p,t.Fp,n),r=_g(e.n,t.Fn,n),a=["Gx","Gy","a",i==="weierstrass"?"b":"d"];for(let l of a)if(!s.isValid(e[l]))throw new Error(`CURVE.${l} must be valid field element of CURVE.Fp`);return e=Object.freeze(Object.assign({},e)),{CURVE:e,Fp:s,Fn:r}}function mf(i,e){return function(n){let s=i(n);return{secretKey:s,publicKey:e(s)}}}var wg=(i,e)=>(i+(i>=0?e:-e)/oS)/e;function rS(i,e,t){let[[n,s],[r,o]]=e,a=wg(o*i,t),l=wg(-s*i,t),c=i-a*n-l*r,u=-a*s-l*o,h=c<Fa,d=u<Fa;h&&(c=-c),d&&(u=-u);let p=vu(Math.ceil(of(t)/2))+Mu;if(c<Fa||c>=p||u<Fa||u>=p)throw new Error("splitScalar (endomorphism): failed, k="+i);return{k1neg:h,k1:c,k2neg:d,k2:u}}var Fa=BigInt(0),Mu=BigInt(1),oS=BigInt(2),bu=BigInt(3),aS=BigInt(4);function Eg(i,e={}){let t=Sg("weierstrass",i,e),{Fp:n,Fn:s}=t,r=t.CURVE,{h:o,n:a}=r;_u(e,{},{allowInfinityPoint:"boolean",clearCofactor:"function",isTorsionFree:"function",fromBytes:"function",toBytes:"function",endo:"object"});let{endo:l}=e;if(l&&(!n.is0(r.a)||typeof l.beta!="bigint"||!Array.isArray(l.basises)))throw new Error('invalid endo: expected "beta": bigint and "basises": array');let c=cS(n,s);function u(){if(!n.isOdd)throw new Error("compression is not supported: Field does not have .isOdd()")}function h(D,C,P){let{x:U,y:O}=C.toAffine(),V=n.toBytes(U);if(nf(P,"isCompressed"),P){u();let z=!n.isOdd(O);return Es(lS(z),V)}else return Es(Uint8Array.of(4),V,n.toBytes(O))}function d(D){Gt(D,void 0,"Point");let{publicKey:C,publicKeyUncompressed:P}=c,U=D.length,O=D[0],V=D.subarray(1);if(U===C&&(O===2||O===3)){let z=n.fromBytes(V);if(!n.isValid(z))throw new Error("bad point: is not on curve, wrong x");let k=y(z),H;try{H=n.sqrt(k)}catch(de){let W=de instanceof Error?": "+de.message:"";throw new Error("bad point: is not on curve, sqrt error"+W)}u();let $=n.isOdd(H);return(O&1)===1!==$&&(H=n.neg(H)),{x:z,y:H}}else if(U===P&&O===4){let z=n.BYTES,k=n.fromBytes(V.subarray(0,z)),H=n.fromBytes(V.subarray(z,z*2));if(!m(k,H))throw new Error("bad point: is not on curve");return{x:k,y:H}}else throw new Error(`bad point: got length ${U}, expected compressed=${C} or uncompressed=${P}`)}let p=e.toBytes||h,x=e.fromBytes||d;function y(D){let C=n.sqr(D),P=n.mul(C,D);return n.add(n.add(P,n.mul(D,r.a)),r.b)}function m(D,C){let P=n.sqr(C),U=y(D);return n.eql(P,U)}if(!m(r.Gx,r.Gy))throw new Error("bad curve params: generator point");let g=n.mul(n.pow(r.a,bu),aS),b=n.mul(n.sqr(r.b),BigInt(27));if(n.is0(n.add(g,b)))throw new Error("bad curve params: a or b");function T(D,C,P=!1){if(!n.isValid(C)||P&&n.is0(C))throw new Error(`bad point coordinate ${D}`);return C}function M(D){if(!(D instanceof R))throw new Error("Weierstrass Point expected")}function S(D){if(!l||!l.basises)throw new Error("no endo");return rS(D,l.basises,s.ORDER)}let v=af((D,C)=>{let{X:P,Y:U,Z:O}=D;if(n.eql(O,n.ONE))return{x:P,y:U};let V=D.is0();C==null&&(C=V?n.ONE:n.inv(O));let z=n.mul(P,C),k=n.mul(U,C),H=n.mul(O,C);if(V)return{x:n.ZERO,y:n.ZERO};if(!n.eql(H,n.ONE))throw new Error("invZ was invalid");return{x:z,y:k}}),f=af(D=>{if(D.is0()){if(e.allowInfinityPoint&&!n.is0(D.Y))return;throw new Error("bad point: ZERO")}let{x:C,y:P}=D.toAffine();if(!n.isValid(C)||!n.isValid(P))throw new Error("bad point: x or y not field elements");if(!m(C,P))throw new Error("bad point: equation left != right");if(!D.isTorsionFree())throw new Error("bad point: not in prime-order subgroup");return!0});function _(D,C,P,U,O){return P=new R(n.mul(P.X,D),P.Y,P.Z),C=Ua(U,C),P=Ua(O,P),C.add(P)}class R{static BASE=new R(r.Gx,r.Gy,n.ONE);static ZERO=new R(n.ZERO,n.ONE,n.ZERO);static Fp=n;static Fn=s;X;Y;Z;constructor(C,P,U){this.X=T("x",C),this.Y=T("y",P,!0),this.Z=T("z",U),Object.freeze(this)}static CURVE(){return r}static fromAffine(C){let{x:P,y:U}=C||{};if(!C||!n.isValid(P)||!n.isValid(U))throw new Error("invalid affine point");if(C instanceof R)throw new Error("projective point not allowed");return n.is0(P)&&n.is0(U)?R.ZERO:new R(P,U,n.ONE)}static fromBytes(C){let P=R.fromAffine(x(Gt(C,void 0,"point")));return P.assertValidity(),P}static fromHex(C){return R.fromBytes(Da(C))}get x(){return this.toAffine().x}get y(){return this.toAffine().y}precompute(C=8,P=!0){return L.createCache(this,C),P||this.multiply(bu),this}assertValidity(){f(this)}hasEvenY(){let{y:C}=this.toAffine();if(!n.isOdd)throw new Error("Field doesn't support isOdd");return!n.isOdd(C)}equals(C){M(C);let{X:P,Y:U,Z:O}=this,{X:V,Y:z,Z:k}=C,H=n.eql(n.mul(P,k),n.mul(V,O)),$=n.eql(n.mul(U,k),n.mul(z,O));return H&&$}negate(){return new R(this.X,n.neg(this.Y),this.Z)}double(){let{a:C,b:P}=r,U=n.mul(P,bu),{X:O,Y:V,Z:z}=this,k=n.ZERO,H=n.ZERO,$=n.ZERO,ee=n.mul(O,O),de=n.mul(V,V),W=n.mul(z,z),Q=n.mul(O,V);return Q=n.add(Q,Q),$=n.mul(O,z),$=n.add($,$),k=n.mul(C,$),H=n.mul(U,W),H=n.add(k,H),k=n.sub(de,H),H=n.add(de,H),H=n.mul(k,H),k=n.mul(Q,k),$=n.mul(U,$),W=n.mul(C,W),Q=n.sub(ee,W),Q=n.mul(C,Q),Q=n.add(Q,$),$=n.add(ee,ee),ee=n.add($,ee),ee=n.add(ee,W),ee=n.mul(ee,Q),H=n.add(H,ee),W=n.mul(V,z),W=n.add(W,W),ee=n.mul(W,Q),k=n.sub(k,ee),$=n.mul(W,de),$=n.add($,$),$=n.add($,$),new R(k,H,$)}add(C){M(C);let{X:P,Y:U,Z:O}=this,{X:V,Y:z,Z:k}=C,H=n.ZERO,$=n.ZERO,ee=n.ZERO,de=r.a,W=n.mul(r.b,bu),Q=n.mul(P,V),oe=n.mul(U,z),xe=n.mul(O,k),ae=n.add(P,U),Se=n.add(V,z);ae=n.mul(ae,Se),Se=n.add(Q,oe),ae=n.sub(ae,Se),Se=n.add(P,O);let tt=n.add(V,k);return Se=n.mul(Se,tt),tt=n.add(Q,xe),Se=n.sub(Se,tt),tt=n.add(U,O),H=n.add(z,k),tt=n.mul(tt,H),H=n.add(oe,xe),tt=n.sub(tt,H),ee=n.mul(de,Se),H=n.mul(W,xe),ee=n.add(H,ee),H=n.sub(oe,ee),ee=n.add(oe,ee),$=n.mul(H,ee),oe=n.add(Q,Q),oe=n.add(oe,Q),xe=n.mul(de,xe),Se=n.mul(W,Se),oe=n.add(oe,xe),xe=n.sub(Q,xe),xe=n.mul(de,xe),Se=n.add(Se,xe),Q=n.mul(oe,Se),$=n.add($,Q),Q=n.mul(tt,Se),H=n.mul(ae,H),H=n.sub(H,Q),Q=n.mul(ae,oe),ee=n.mul(tt,ee),ee=n.add(ee,Q),new R(H,$,ee)}subtract(C){return this.add(C.negate())}is0(){return this.equals(R.ZERO)}multiply(C){let{endo:P}=e;if(!s.isValidNot0(C))throw new Error("invalid scalar: out of range");let U,O,V=z=>L.cached(this,z,k=>pf(R,k));if(P){let{k1neg:z,k1:k,k2neg:H,k2:$}=S(C),{p:ee,f:de}=V(k),{p:W,f:Q}=V($);O=de.add(Q),U=_(P.beta,ee,W,z,H)}else{let{p:z,f:k}=V(C);U=z,O=k}return pf(R,[U,O])[0]}multiplyUnsafe(C){let{endo:P}=e,U=this;if(!s.isValid(C))throw new Error("invalid scalar: out of range");if(C===Fa||U.is0())return R.ZERO;if(C===Mu)return U;if(L.hasCache(this))return this.multiply(C);if(P){let{k1neg:O,k1:V,k2neg:z,k2:k}=S(C),{p1:H,p2:$}=Mg(R,U,V,k);return _(P.beta,H,$,O,z)}else return L.unsafe(U,C)}toAffine(C){return v(this,C)}isTorsionFree(){let{isTorsionFree:C}=e;return o===Mu?!0:C?C(R,this):L.unsafe(this,a).is0()}clearCofactor(){let{clearCofactor:C}=e;return o===Mu?this:C?C(R,this):this.multiplyUnsafe(o)}isSmallOrder(){return this.multiplyUnsafe(o).is0()}toBytes(C=!0){return nf(C,"isCompressed"),this.assertValidity(),p(R,this,C)}toHex(C=!0){return ws(this.toBytes(C))}toString(){return`<Point ${this.is0()?"ZERO":this.toHex()}>`}}let A=s.BITS,L=new yu(R,e.endo?Math.ceil(A/2):A);return R.BASE.precompute(8),R}function lS(i){return Uint8Array.of(i?2:3)}function cS(i,e){return{secretKey:e.BYTES,publicKey:1+i.BYTES,publicKeyUncompressed:1+2*i.BYTES,publicKeyHasPrefix:!0,signature:2*e.BYTES}}var Eu={p:BigInt("0xfffffffffffffffffffffffffffffffffffffffffffffffffffffffefffffc2f"),n:BigInt("0xfffffffffffffffffffffffffffffffebaaedce6af48a03bbfd25e8cd0364141"),h:BigInt(1),a:BigInt(0),b:BigInt(7),Gx:BigInt("0x79be667ef9dcbbac55a06295ce870b07029bfcdb2dce28d959f2815b16f81798"),Gy:BigInt("0x483ada7726a3c4655da4fbfc0e1108a8fd17b448a68554199c47d08ffb10d4b8")},uS={beta:BigInt("0x7ae96a2b657c07106e64479eac3434e99cf0497512f58995c1396c28719501ee"),basises:[[BigInt("0x3086d221a7d46bcde86c90e49284eb15"),-BigInt("0xe4437ed6010e88286f547fa90abfe4c3")],[BigInt("0x114ca50f7a8e2f3f657c1108d9d44cfd8"),BigInt("0x3086d221a7d46bcde86c90e49284eb15")]]},hS=BigInt(0),gf=BigInt(2);function dS(i){let e=Eu.p,t=BigInt(3),n=BigInt(6),s=BigInt(11),r=BigInt(22),o=BigInt(23),a=BigInt(44),l=BigInt(88),c=i*i*i%e,u=c*c*i%e,h=Un(u,t,e)*u%e,d=Un(h,t,e)*u%e,p=Un(d,gf,e)*c%e,x=Un(p,s,e)*p%e,y=Un(x,r,e)*x%e,m=Un(y,a,e)*y%e,g=Un(m,l,e)*m%e,b=Un(g,a,e)*y%e,T=Un(b,t,e)*u%e,M=Un(T,o,e)*x%e,S=Un(M,n,e)*c%e,v=Un(S,gf,e);if(!Su.eql(Su.sqr(v),i))throw new Error("Cannot find square root");return v}var Su=mo(Eu.p,{sqrt:dS}),xo=Eg(Eu,{Fp:Su,endo:uS});var Tg={};function wu(i,...e){let t=Tg[i];if(t===void 0){let n=Qd(sg(i));t=Es(n,n),Tg[i]=t}return Qd(Es(t,...e))}var vf=i=>i.toBytes(!0).slice(1),_f=i=>i%gf===hS;function xf(i){let{Fn:e,BASE:t}=xo,n=e.fromBytes(i),s=t.multiply(n);return{scalar:_f(s.y)?n:e.neg(n),bytes:vf(s)}}function Rg(i){let e=Su;if(!e.isValidNot0(i))throw new Error("invalid x: Fail if x \u2265 p");let t=e.create(i*i),n=e.create(t*i+BigInt(7)),s=e.sqrt(n);_f(s)||(s=e.neg(s));let r=xo.fromAffine({x:i,y:s});return r.assertValidity(),r}var Oa=po;function Cg(...i){return xo.Fn.create(Oa(wu("BIP0340/challenge",...i)))}function Ag(i){return xf(i).bytes}function fS(i,e,t=Na(32)){let{Fn:n}=xo,s=Gt(i,void 0,"message"),{bytes:r,scalar:o}=xf(e),a=Gt(t,32,"auxRand"),l=n.toBytes(o^Oa(wu("BIP0340/aux",a))),c=wu("BIP0340/nonce",l,r,s),{bytes:u,scalar:h}=xf(c),d=Cg(u,r,s),p=new Uint8Array(64);if(p.set(u,0),p.set(n.toBytes(n.create(h+d*o)),32),!Ig(p,s,r))throw new Error("sign: Invalid signature produced");return p}function Ig(i,e,t){let{Fp:n,Fn:s,BASE:r}=xo,o=Gt(i,64,"signature"),a=Gt(e,void 0,"message"),l=Gt(t,32,"publicKey");try{let c=Rg(Oa(l)),u=Oa(o.subarray(0,32));if(!n.isValidNot0(u))return!1;let h=Oa(o.subarray(32,64));if(!s.isValidNot0(h))return!1;let d=Cg(s.toBytes(u),vf(c),a),p=r.multiplyUnsafe(h).add(c.multiplyUnsafe(s.neg(d))),{x,y}=p.toAffine();return!(p.is0()||!_f(y)||x!==u)}catch{return!1}}var Pg=(()=>{let t=(n=Na(48))=>gg(n,Eu.n);return{keygen:mf(t,Ag),getPublicKey:Ag,sign:fS,verify:Ig,Point:xo,utils:{randomSecretKey:t,taggedHash:wu,lift_x:Rg,pointToBytes:vf},lengths:{secretKey:32,publicKey:32,publicKeyHasPrefix:!1,signature:64,seed:48}}})();function Tu(){let{secretKey:i,publicKey:e}=Pg.keygen(),t=BigInt("0x"+ws(i)).toString().length;return i.fill(0),{length:t,name:gS(e)}}var pS="qpzry9x8gf2tvdw0s3jn54khce6mua7l";function mS(i){let e=1;for(let t of i){let n=e>>>25;e=(e&33554431)<<5^t,[996825010,642813549,513874426,1027748829,705979059].forEach((s,r)=>n>>r&1&&(e^=s))}return e}function gS(i){let e=[],[t,n]=[0,0];for(let o of i)for(t=t<<8|o,n+=8;n>=5;t&=(1<<n)-1)e.push(t>>(n-=5)&31);n&&e.push(t<<5-n&31);let s=[..."npub"].map(o=>o.charCodeAt(0)),r=mS([...s.map(o=>o>>5),0,...s.map(o=>o&31),...e,0,0,0,0,0,0])^1;return`npub1${[...e,...[25,20,15,10,5,0].map(o=>r>>o&31)].map(o=>pS[o]).join("")}`}function xS(i,e,t){let n=Gd(71);i.fillStyle=Ca(i.createLinearGradient(0,0,e*.64,t),[[0,"#35494a"],[.61,"#10262f"],[1,"#071522"]]),i.fillRect(0,0,e,t);for(let s=0;s<17;s++){let r=n()*e,o=Ca(i.createLinearGradient(r,0,r+250,t),[[0,"#ffecbc12"],[1,"#ffde8e00"]]);Wd(i,[r,0,r+n()*65,0,r+470,t,r+390,t],o)}for(let s=0;s<1800;s++){let r=n()*e,o=n()*t;qd(i,r,o,.3+n()*1.8,.4+n()*1.4,n()>.5?"#f5c28252":"#fffcdb35")}Xd(i,e,t,.09)}function vS(i,e,t,n,s,r,o){i.fillStyle="#ece1cb",i.shadowBlur=33,i.shadowOffsetY=16,i.shadowColor="#01121c94",i.beginPath(),i.roundRect(-428/2,-448/2,428,448,7),i.fill(),i.shadowBlur=i.shadowOffsetY=0,i.save(),i.beginPath(),i.rect(-428/2,-448/2,428,448),i.clip(),i.fillStyle=Ca(i.createLinearGradient(-160,-295,148,50),[[0,"#fffbe9"],[.65,"#f5eedb"],[1,"#ebdbc1"]]),i.fillRect(-428/2,-448/2,428,448),i.translate(-428/2,-448/2),Xd(i,428,448,.063),i.restore(),i.save(),i.beginPath(),i.rect(-83,-195,166,166),i.clip(),i.drawImage(Ms,0,280,240,240,-83,-195,166,166),Wd(i,[84,-92,63,-87,67,-84,42,-80,71,-82,68,-85,84,-86],"#fbf6e5"),i.restore(),i.fillStyle="#1e3437",i.textAlign="center",i.font="480 36px Fraunces",i.fillText("Nora Lind",0,16),Ss(i,[-182,38,182,38],"#90765b75",1.3),i.font='23px "Plex Mono"';let c=t.match(/.{1,21}/g);for(let u=0;u<c.length;u++){let h=78+u*31,d=Ne((s*3-u)*1.4);if(i.fillStyle="#23444a",i.fillText(c[u],0,h),d){i.save(),i.globalAlpha*=d;let p=c[u]===e.slice(u*21,u*21+21);Ss(i,[-151,h+6,151,h+6],p?"#32766c":"#aa5941",1.65),i.restore()}}if(s>0&&s<1&&!ot){let u=44+106*s;Ia(i,0,u,200,"#fba22aae","#ffcb6700",22),Ss(i,[-177,u,177,u],"#fff8d5",2)}if(o){i.save(),i.globalAlpha*=o;let u=r?"#18645a":"#913e2c";i.fillStyle=u,i.font='610 24px "Plex Sans"';let h=n==="de",d=r?h?"Stimmt \xFCberein":"Exact match":h?"Andere Kennung":"Different key",p=-i.measureText(d).width/2-15;r?Ss(i,[p-3,186,p+4,193,p+17,176],u,3.8):(Ss(i,[p,178,p+14,192],u,3.3),Ss(i,[p+14,178,p,192],u,3.3)),i.fillText(d,15,194),i.restore()}}async function Lg(i,e,t,n){let s=[Tu().name,n],r=0,o=0,a=0,l=fu(i,"twins",({c:h,w:d,h:p,t:x,tall:y,cache:m})=>{m("satin",f=>xS(f,d,p));let g=y?Math.min(p*.66/942,d/472):Math.min(d/1045,p*.59/448),b=p*.448,T=245*g,M=ot?0:(1-o)*.047,S=t.language==="de";h.save(),h.globalAlpha=Ne(o*4);let v=b-(y?480:242)*g;h.textAlign="center",h.fillStyle="#ffe6b4",h.font="500 "+Math.min(Math.max(22,g*25),41)+'px "Plex Sans"',h.fillText(S?"Vergleich mit Amaras Kontakt":"Checking Amara\u2019s saved contact",d*.5,v-26),h.restore();for(let f=0;f<2;f++){let _=f?r:1;if(!_)continue;let R=f?1:-1,A=ot?1:r,L=d/2+(y?0:R*T*A),D=b+(y?T*R*A:0);h.save(),h.translate(L,D),h.rotate(M*R*(f?1.5:1)),h.scale(g,g),h.globalAlpha=_,s[f]===n&&Ia(h,0,0,398,"rgba(255,215,112,"+a*.78+")","#ffbe4400"),vS(h,n,s[f],t.language,o,s[f]===n,a),s[f]===n&&a&&q0(h,186,-170,15*a,"#bf7722"),h.restore()}if(!ot)for(let f=0;f<52;f++){let _=f*2.71,R=(d*.5+d*Math.cos(_)+1.1*d+x*5)%d,A=p*((Math.sin(_*1.6)+1+x*.018)%1),L=1.1+Math.cos(_*1.83+x);qd(h,R,A,L,L,"#ffdf973f")}});e.ready("twins","compare","take"),Te.cue("page"),await l.fade(1,.67);let c=e.tell("twins",{rest:.5});await i.wait(e.at("twins",t.language==="de"?"Zweimal":"Two")),Te.cue("page",{pan:.3}),await i.during(1.34,h=>r=Ne(h)),await c;let u=e.tell("compare",{rest:.85});i.comparison=s.map(h=>h===n),await i.wait(e.at("compare",t.language==="de"?"\xF6ffentlichen":"public")),await i.during(2.4,h=>o=Ne(h)),Te.note("glass",78,{loud:.16,wet:.7}),await i.during(.45,h=>a=Ne(h)),await u,await l.fade(0),l.remove()}var Ba=[];function Au({box:i,lines:e}){i.replaceChildren(...e().map((t,n)=>Object.assign(document.createElement(n?"small":"b"),{textContent:t})))}function As(i,e,t=""){let n=Object.assign(document.createElement("p"),{className:`tag ${t}`});document.body.append(n);let s={box:n,put:i,lines:e};return Ba.push(s),Au(s),yf(),requestAnimationFrame(()=>requestAnimationFrame(()=>s.isGone||n.classList.add("shown"))),s}function vo(i){!i||i.isGone||(i.isGone=!0,i.box.classList.remove("shown"),setTimeout(()=>(i.box.remove(),Ba.splice(Ba.indexOf(i),1)),700))}function yf(){for(let{box:i,put:e}of Ba){let{x:t,y:n}=e(),s=i.offsetWidth/2+12;i.style.transform=`translate(${_t(t,s,Math.max(s,innerWidth-s))}px, ${n}px) translate(-50%, -50%)`}}var Dg=()=>Ba.forEach(Au);var Ng=Te.bed({frequency:5200,q:.7,type:"bandpass",wet:.1}),Ug=Te.bed({frequency:300,q:.6,wet:.5}),Fg=Te.bed({frequency:90,q:.9,wet:.2}),_S=Te.bed({frequency:620,q:.4,breath:.11,wet:.4}),Ru=0,pi={sand(i,e,t,n=0){for(Ng.set({loud:Math.min(.1,e*5e-5),frequency:3800+Math.min(3200,e),pan:n},.06),Ru=Math.min(3,Ru+Math.min(26,i*.35)*t);Ru>1;){Ru--;let s=fa[11+Math.floor(Math.random()*10)]+12;Te.note("grain",s,{loud:.025+Math.random()*.055,pan:n+(Math.random()-.5)*.7,wet:.35,late:Math.random()*.05})}},spark(i,e=.12,t=0){Te.note("grain",fa[Math.min(fa.length-1,8+Math.round(i*12))],{loud:e,pan:t,wet:.8})},fall(i,e){let t=Math.abs(i);Ug.set({loud:Math.min(.3,t*.035),frequency:180+Math.min(4200,t*420)},.12),Fg.set({loud:Math.min(.4,t*.05),frequency:60+Math.min(120,t*14)},.2),_S.set({loud:.09*Math.max(0,1-Math.abs(e-1.6)/1.5)},.4)},step(i,e){let n=fa[5+[0,2,4,7,5,4,8,6][(i%8+8)%8]+Math.floor(i/8)%2*3],s=Math.min(.15,.05+Math.abs(e)*.02);Te.note("grain",n,{loud:s,pan:Math.sin(i*1.7)*.6,wet:1}),i%4===0&&Te.note("deep",n-12,{loud:s*.9,wet:.5})},theme(i=.78){[...Xc,...ld].forEach((e,t)=>{let n=t*i+(t>3?i*.6:0),s=t%4===3?26:15;for(let r=0;r<s;r++){let o=r/s;Te.note("grain",e+12,{late:n+i*(t%4===3?1.7:.92)*(1-(1-o)**1.7)*.9,loud:.15*Math.sin(Math.PI*Math.min(1,.15+o))**.8,pan:(r%2?1:-1)*.35*(1-o),wet:1})}Te.note("grain",e,{late:n,loud:.26,wet:.9}),Te.note("glass",e,{late:n,loud:.05,wet:1})})},quiet(){for(let i of[Ng,Ug,Fg])i.set({loud:0},.08)}};var Iu=zt?170:300,_o=14,Pu=Iu*_o,Lt=li.add({grains:io(Pu,{finest:1}),isShown:!1,time:0,back:-1,gone:0,landed:0}),{at:Cu,turn:yS,about:Og,glow:bS,dye:MS}=Lt.grains,Bg=yn(23),bf=Float32Array.from({length:Pu*4},Bg);for(let i=0;i<Pu;i++){let e=[0,1,2,3].map(()=>Bg()-.5),t=Math.hypot(...e);yS.set(e.map(n=>n/t),i*4),Og[i*4+2]=1}var zg,Mf,Lu=4.6;async function kg(i){Mf=`${i.slice(0,9)}\u2026${i.slice(-4)}`,zg=await Zd(Mf,Iu,6),Object.assign(Lt,{time:0,back:-1,gone:0,isShown:!0})}function Hg({right:i,up:e,back:t},n,s,r,o){let a=r/_o,l=a/.62;Lt.landed=0,Lt.time+=o,Lt.back>=0&&(Lt.back+=o);let c=(s.y-n.y)/e.y;for(let u=0;u<Pu;u++){let h=Math.floor(u/Iu),d=u%Iu*3,p=zg.get(Mf[h]),x=bf[u*4],y=bf[u*4+1],m=bf[u*4+2],g=(h-(_o-1)/2)*a+p[d]*l,b=p[d+1]*l,T=p[d+2]*.8,M=h/_o*(Lu-1.6)+(.5+p[d+1])*.7+x*.35,S=_t((Lt.time-M)/.95);if(S<=0){Cu[u*3+1]=-9999;continue}S>=1&&Lt.time-o<M+.95&&Lt.landed++;let v=Ke((y-.5)*.7,g,S**2.4),f=Ke(-c,b,S*S*.75+S*.25),_=Ke(1,T,S),R=_t((Lt.back-h/_o*.5-m*.45)/1.5);if(R>0&&R<1){let L=4*R*(1-R)*(.25+.75*x);f=Ke(f,-c,L*.5),v=Ke(v,0,L*.3),_+=L*3*(y-.5)}if(Lt.gone>0){let L=Math.max(0,Lt.gone*1.6-x*.4-h/_o*.3);f-=L*L*60,v+=(y-.5)*9*L}Cu[u*3]=s.x+i.x*v+e.x*f+t.x*_,Cu[u*3+1]=s.y+i.y*v+e.y*f+t.y*_,Cu[u*3+2]=s.z+i.z*v+e.z*f+t.z*_,Og[u*4]=a*(zt?.056:.044)*(.8+.5*y)*Wc(S*5);let A=Ne((S-.35)/.5);MS[u]=su(Ke(1,.22,A),Ke(.62,.5,A),Ke(.2,1,A),1),bS[u]=.75*(1-A)}}var za={en:{account:6.16,locked:8.7,idea:7.13,stepOne:6.28,stepTwo:6.36,far:7.03,stepThree:7.96,name:7.89,honest:7.11,twins:6.59,compare:8.19,take:4.97,next:3.25},de:{account:5.3,locked:6.98,idea:6.74,stepOne:6.39,stepTwo:6.42,far:6.97,stepThree:7.01,name:8.04,honest:6.67,twins:6.52,compare:6.79,take:3.53,next:3.12}};var Sf={en:{title:"Take a Number",account:"Amara got Nora\u2019s drawing. But when Nora tries to reply, she can\u2019t get back into her account.",locked:"The service locked her out. Her name, her contacts, her photos, every letter she wrote, all behind a locked door.",idea:"Amara still has her copy. Would she recognise Nora if the next drawing came from a completely different app?",stepOne:"Nora\u2019s device picks a secret number at random. Imagine it\u2019s this one grain of sand.",stepTwo:"That number is called a private key. Write it out in full and it can run to seventy-eight digits.",far:"Take the whole Earth. Turn it into sand. There would still be vastly more possible keys than grains.",stepThree:"Her device uses the secret to make a second key. She can show that one to anyone. The secret stays with Nora.",name:"On Nostr, this public key is her identifier. Different apps can show the same Nora. Even if she deletes the first app.",honest:"She makes a backup of her private key. Anyone who finds that copy and can read it can sign in her name.",twins:"Hang on. Two Noras? Same photograph. Even the tiny tear in the paper is the same.",compare:"Over breakfast, Amara scanned the public key on Nora\u2019s phone. Only one of these two matches it all the way through.",take:"Anyone can copy that photo. Anyone can copy a public key, too.",next:"So how can Nora show that she really sent this message?",ownedAt:"But when",partsAt:["Her name","her contacts","her photos","every letter"],backAt:"The secret stays",appsAt:"Different apps",gaveAt:"Even if",copyAt:"a backup",whoAt:"Anyone who",s1:"The draw",s2:"The scale",s3:"The public key",yours:"Nora\u2019s account",card:{bar:"Home",barOwned:"Access managed by the service",barLocked:"This account is locked",trade:"Carpenter, by the harbour",contacts:"312 contacts",post:["Eleven years of drawing this bridge.","Who knows the river?"],ago:"2 hours ago"},secretNumber:"Private key \xB7 masked",upTo:"Up to",digits:"digits",secret:"Private",public:"Public key",oneWay:"A one-way derivation",yourKey:"Nora\u2019s key",apps:["a chat app","a photo app","a music app","a news app"],copy:"a copy",safe:"in a safe place",truth:["","Two identical photographs can sit next to entirely different public keys. Matching the entire key to a trusted copy is step one. The next film shows how to verify the post itself.","Our Earth-sized heap is a comparison. With half-millimetre grains and 64 percent of the space filled, the grain count has about 32 digits. The number of possible private keys has 78.","An app can close its doors. A key doesn\u2019t make a backup of posts or contacts. A second app still needs access to a saved copy of that information."],drawn:({length:i,name:e})=>"This device generated a temporary Nostr key pair. The private key had "+i+" decimal digits. The 78 beads show the maximum length. The private key stays hidden. Its public partner was "+e+". This is a demonstration. Nothing was published."},de:{title:"Zieh eine Nummer",account:"Amara hat Noras Skizze bekommen. Aber als Nora antworten will, kommt sie nicht mehr in ihr Konto.",locked:"Der Dienst hat sie gesperrt. Ihr Name, die Kontakte, die Bilder, all ihre Briefe liegen hinter einer verschlossenen T\xFCr.",idea:"Amara hat noch ihre Kopie. Ob sie Nora auch dann wiedererkennt, wenn die n\xE4chste Skizze aus einer ganz anderen App kommt?",stepOne:"Noras Ger\xE4t zieht eine geheime Zahl. Ganz zuf\xE4llig. Stell dir vor, sie w\xE4re dieses eine Sandkorn.",stepTwo:"Der private Schl\xFCssel. So hei\xDFt diese Zahl. Ausgeschrieben kann sie bis zu achtundsiebzig Stellen haben.",far:"Nimm die ganze Erde. Mach Sand aus ihr. Selbst dann g\xE4be es unvorstellbar viel mehr m\xF6gliche Schl\xFCssel als K\xF6rner.",stepThree:"Aus ihrem Geheimnis berechnet Noras Ger\xE4t einen zweiten Schl\xFCssel. Den darf jeder kennen. Das Geheimnis selbst beh\xE4lt Nora.",name:"Bei Nostr ist dieser \xF6ffentliche Schl\xFCssel ihre Kennung. Mit ihm k\xF6nnen verschiedene Apps dieselbe Nora anzeigen. Auch wenn sie die erste App l\xF6scht.",nameRead:"Bei Noster ist dieser \xF6ffentliche Schl\xFCssel ihre Kennung. Mit ihm k\xF6nnen verschiedene Apps dieselbe Nora anzeigen. Auch wenn sie die erste App l\xF6scht.",honest:"F\xFCr den privaten Schl\xFCssel macht sie eine Sicherung. Wer die Kopie findet und lesen kann, kann in ihrem Namen unterschreiben.",twins:"Und wer ist das? Zweimal Nora. Gleiches Foto. Sogar der kleine Riss im Papier ist derselbe.",compare:"Beim Fr\xFChst\xFCck hat Amara Noras \xF6ffentlichen Schl\xFCssel vom Handy gescannt. Nur einer von diesen beiden stimmt vollst\xE4ndig mit ihm \xFCberein.",take:"Das Foto kann jeder kopieren. Auch den \xF6ffentlichen Schl\xFCssel.",next:"Wie kann Nora also zeigen, dass diese Nachricht wirklich von ihr kommt?",ownedAt:"Aber als",partsAt:["Ihr Name","die Kontakte","die Bilder","all ihre"],backAt:"Das Geheimnis selbst",appsAt:"verschiedene Apps",gaveAt:"Auch wenn",copyAt:"eine Sicherung",whoAt:"Wer die Kopie",s1:"Der Zufall",s2:"Die Gr\xF6\xDFenordnung",s3:"Der \xF6ffentliche Schl\xFCssel",yours:"Noras Konto",card:{bar:"Start",barOwned:"Zugang \xFCber den Anbieter",barLocked:"Dieses Konto ist gesperrt",trade:"Zimmerin, unten am Hafen",contacts:"312 Kontakte",post:["Elf Jahre zeichne ich an dieser Br\xFCcke.","Wer kennt den Fluss?"],ago:"vor 2 Stunden"},secretNumber:"Privater Schl\xFCssel \xB7 verdeckt",upTo:"Bis zu",digits:"Stellen",secret:"Geheim",public:"\xD6ffentlicher Schl\xFCssel",oneWay:"Ableitung in eine Richtung",yourKey:"Noras Schl\xFCssel",apps:["eine Chat-App","eine Foto-App","eine Musik-App","eine Nachrichten-App"],copy:"eine Kopie",safe:"an einem sicheren Ort",truth:["","Zwei identische Fotos k\xF6nnen neben ganz verschiedenen \xF6ffentlichen Schl\xFCsseln stehen. Amara vergleicht die vollst\xE4ndige Kennung mit ihrer vertrauten Kopie. Wie sie danach den Beitrag selbst pr\xFCft, zeigt der n\xE4chste Film.","Die Erde aus Sand ist ein Gr\xF6\xDFenvergleich. Bei einem halben Millimeter Korndurchmesser und 64 Prozent F\xFCllgrad hat die Anzahl der K\xF6rner etwa 32 Stellen. Die Anzahl der m\xF6glichen privaten Schl\xFCssel hat 78.","Eine App kann den Zugang sperren. Ein Schl\xFCssel sichert weder Beitr\xE4ge noch Kontakte. Damit eine zweite App sie findet, muss irgendwo noch eine erreichbare Kopie liegen."],drawn:({length:i,name:e})=>"Dieses Ger\xE4t hat ein vor\xFCbergehendes Nostr-Schl\xFCsselpaar erzeugt. Der private Schl\xFCssel hatte "+i+" Dezimalstellen. Die 78 Perlen zeigen die h\xF6chstm\xF6gliche Stellenzahl. Der Schl\xFCssel selbst bleibt verborgen. Der \xF6ffentliche Teil hie\xDF "+e+". Es wurde nichts ver\xF6ffentlicht."}};var{card:Tn}=Vd,ne=Um({step:AS,draw:i=>Nu&&!ne.isBlind&&Nd(i,ne),resize:i=>(md(i),Nu&&Sa(),Tn.plane.visible&&!Tn.isFalling&&Xg())}),Nu=!1,Du=ce.open,mi="account",Ft=o0(ne,Te,Sf,(i,e)=>{Tn.isFalling||Ra(e.card),queueMicrotask(Dg)}),Wn=s0(ne,Te,Ft,za),{tell:Gn}=Wn,wf=["s1","s2","s3"],pr=()=>ne.H<500&&!ne.isTall,Ef=new Int16Array(await(await vi("heap.bin")).arrayBuffer());for(let i=0;i<on;i++)dt.lay(i,Ef[i*3]/512,Ef[i*3+1]/512,Ef[i*3+2]/512);dt.step(1/60);dt.openUp([...Array(on).keys()]);function wS(){for(let i=0;i<on;i++){for(let e=0;e<3;e++)Qe.at[i*3+e]=dt.at[i*3+e];for(let e=0;e<4;e++)Qe.turn[i*4+e]=dt.turn[i*4+e];Qe.about[i*4]=dt.size[i],Qe.about[i*4+2]=dt.open[i],Qe.dye[i]=0}or()}function Wg(){for(let i=0;i<on;i++)i!==Wt.grain&&(Qe.at[i*3+1]=-9999);Qe.glow.fill(0),gi.fill(0),or()}var Wt={grain:0,figures:"",name:""},at={at:new F,size:.5,light:0,isFree:!1},gi=new Float32Array(on),Qt={value:0,wanted:0},Mo=0,Tf=0,ES=i=>i[Math.floor(Math.random()*i.length)],Cf=[],qg=()=>Cf=[...dt.open.keys()].filter(i=>dt.open[i]>.6),yo=()=>({wide:ne.isTall?ne.W*.93:Math.min(ne.W*.72,ne.H*(pr()?1.32:1.5)),secret:{x:ne.W/2,y:ne.H*(ne.isTall?.265:pr()?.215:.2)},name:{x:ne.W/2,y:ne.H*(ne.isTall?.48:pr()?.455:.51)}}),TS=new F,Ha=0;function AS(i,e){if(bn.time.value=e,!Nu)return;Ha=i,Qt.value=aa(Qt.value,Qt.wanted,i,1.6),ce.key=Qt.value;let t=ot||mi==="account";for(ce.turn=aa(ce.turn,t?0:Math.sin(e*.13)*1.6,i,1.2),ce.tip=aa(ce.tip,t?0:Math.sin(e*.17+1)*.7,i,1.2),ce.q<3.4&&Sa(),Tn.isFalling?(Hd(i),pi.sand(Tn.landed/5,Tn.flying*1.6,i)):Lt.isShown?pi.sand(Lt.landed/3,Lt.landed*90,i):pi.sand(0,0,i),Tf+=Mo*i;Tf>1;Tf--)gi[ES(Cf)]=1,Math.random()<.3&&pi.spark(Math.random(),.05,Math.random()-.5);if(ce.q<.5)for(let n=0;n<on;n++){let s=Qe.glow[n],r=gi[n];Math.abs(s-r)>.002&&(Qe.glow[n]=aa(s,r,i,r>s?14:5)),Mo&&r>0&&(gi[n]=Math.max(0,r-i*1.4))}if(at.isFree&&(at.at.toArray(Qe.at,Wt.grain*3),Qe.about[Wt.grain*4]=at.size,Qe.about[Wt.grain*4+2]=1,gi[Wt.grain]=1),Vn.flame.value.set(at.at.x,at.at.y+.3,at.at.z,at.light),Ut.isShown&&(Ut.fallen>0&&(Ut.fallen+=i),Ut.fallen>2.6?Ut.isShown=!1:$0(Oi(),ar(ne.W*.5,ne.H*.408,RS),ne.W/2*Oi().unit,e)),Lt.isShown){let{wide:n,name:s}=yo();Hg(Oi(),at.at,ar(s.x,s.y,TS),n*Oi().unit,i)}pi.fall(ot?0:ce.speed,ce.q),ne.still&&Object.assign(ce,ne.still),yf()}var RS=new F(0,25.5,0);async function bo(i,e,t=jt){let n=ce.q;await ne.during(e,s=>ce.q=Ke(n,i,t(s)))}async function Va(i,e,t,n){let s=ce.aim.clone(),r=new F(i,e,t);await ne.during(n,o=>ce.aim.lerpVectors(s,r,jt(o)))}async function ka(i){await ne.during(.4,e=>tr.light.value=1-Ne(e)),i(),await ne.during(.6,e=>tr.light.value=Ne(e))}function CS(i,e){let t=1;for(;t<i.length-1&&i[t][0]<e;)t++;let[n,s]=[i[t-1],i[t]],r=s[0]-n[0],o=_t((e-n[0])/r),a=l=>l<=0||l>=i.length-1?0:(i[l+1][1]-i[l-1][1])/(i[l+1][0]-i[l-1][0]);return(2*o**3-3*o*o+1)*n[1]+(o**3-2*o*o+o)*r*a(t-1)+(3*o*o-2*o**3)*s[1]+(o**3-o*o)*r*a(t)}var Af=()=>{let i=Math.min(ne.H*(ne.isTall?.5:pr()?.55:.6),ne.W*.88*1120/1e3);return{x:ne.W/2,y:ne.H*(ne.isTall?.38:pr()?.385:.405),high:i}};function Xg(){let{x:i,y:e,high:t}=Af();zd(ar(i,e),Oi().turn,t*Oi().unit)}var Yg={async account(){for(let o=0;o<on;o++)Qe.at[o*3+1]=-9999;or(),Object.assign(ce,{q:-1.15,palm:0,turn:0,tip:0,open:0}),ce.aim.set(0,28,0),Qt.value=Qt.wanted=.75,Sa(),Xg(),Tn.plane.visible=!0,Wn.ready("account","locked","idea"),Te.mood("open",{loud:.4,open:700}),ne.during(4,o=>Tn.light.value=Ne((o-.42)/.35)),await $m(ne,{to:()=>{let{x:o,y:a,high:l}=Af();return{x:o-l*.3,y:a-l*.14,size:40}},hold:.7,seconds:1.3});let i=As(()=>{let{x:o,y:a,high:l}=Af();return{x:o,y:a-l/2-(ne.H<500?14:26)}},()=>[Ft.of("yours")]),e=Gn("account",{rest:.6});await ne.wait(ts("account","ownedAt")),Ra(Ft.of("card"),"owned"),Te.note("wood",50,{loud:.3}),Te.note("bowl",45,{loud:.12}),Te.mood("tense",{loud:.4,open:520,seconds:1}),await e;let t=Gn("locked",{rest:.4});await ne.wait(.45),vo(i),Ra(Ft.of("card"),"locked"),Te.thump({note:33,loud:.7,seconds:1.4}),Te.mood("dark",{loud:.5,open:420,seconds:.5}),ne.during(.35,o=>Tn.grey.value=o);let n=za[Ft.language].locked,s=Ft.of("partsAt").map(o=>ts("locked",o)-.45);s.push(n-.3),Tn.time=0;let r=kd(s);ne.during(n+1,o=>Qt.wanted=Ke(.75,1,Ne(o))),ne.wait(s[1]).then(()=>Va(0,3.4,0,r-s[1]+.6)),ne.wait(s[1]).then(()=>bo(-1.27,r-s[1])),ne.wait(s[3]).then(()=>ne.during(2,o=>ce.open=Du*Ne(o))),await t,await ne.until(()=>!Tn.isFalling,6)},async idea(){Wn.ready("stepOne","stepTwo"),Te.mood("night",{loud:.45,open:700,seconds:2}),qg(),Mo=9,await Promise.all([Gn("idea",{rest:.4}),ot?void 0:bo(-1.42,6.5)])},async pick(){Wn.steps(wf,1),Te.mood("open",{loud:.45,open:900,seconds:2}),Mo=34,Va(0,3.4,0,2),bo(-1.33,3);let i=Gn("stepOne",{rest:.3});await ne.wait(za[Ft.language].stepOne*.55),Te.cue("crystal"),Zg(wa(new F(1.5,7,3))),await Promise.all([i,PS()])},async number(){Wn.steps(wf,2),Wn.ready("far","stepThree"),ce.sharp=1,Qt.wanted=1,Object.assign(Ut,{lift:0,light:0,fallen:0,isShown:!0}),Te.mood("night",{loud:.5,open:900,seconds:2}),Te.air({from:900,to:6e3,seconds:1.6,loud:.1}),ne.during(1.2,n=>at.light=2.6*(1-n)),Va(0,ne.isTall?54:44,0,1.85),bo(-1.12,1.1);let i=fu(ne,"places",({c:n,w:s,h:r,tall:o})=>{let a=Math.min(s*.324,r*.203),l=r*.408;Ia(n,s/2,l+a+r*.071,s*(o?.29:.15),"#10080597"),n.shadowColor="#1a0e00",n.shadowBlur=12,Yd(n,Ft.of("upTo"),s/2,l-a-r*.057,o?50:34,"#fff0cb"),Yd(n,Ft.of("digits"),s/2,l+a+r*.071,o?65:48,"#ffda8b")}),e=-1,t=()=>ne.during(za[Ft.language].stepTwo+.8,n=>{Ut.lift=_t(n*2.71),Ut.light=Ne((n-.35)/.55),i.opacity(Ne((n-.185)/.15)*(1-Ne((n-.95)/.05)));let s=Math.floor(Ut.light*6);s===e||Ut.light===0||(e=s,Te.note("grain",[62,69,74,76,78,81,86][s],{loud:.105,wet:.8,pan:.24*Math.sin(s*Math.PI/3)}))});await Promise.all([Gn("stepTwo",{rest:1}),t()]),Ut.fallen=.001,i.remove()},async fall(){ce.sharp=0,gi.fill(0),Mo=0,Va(0,3,0,2),ne.wait(.7).then(()=>ne.during(1.2,u=>ce.palm=Ne(u)));let i=0,e=()=>ce.dry=Math.max(i,Ne((ce.q-7.45)/.4)),t=()=>ne.during(2.6,u=>(i=Ne(u),e()));if(ce.day=1,ot){await ka(()=>ce.q=.6),await ne.wait(1.2),await ka(()=>ce.q=7.24);let u=Gn("far",{rest:1});await t(),await ne.wait(2),await ka(()=>ce.q=14),await u;return}let n=5.4,s=[[0,ce.q],[1.6,-1.05],[3,.35],[4.7,1.8],[7,6.8],[7.9,7.2],[9.8,7.28],[10.5,7.42],[13,11.1],[15.4,13.8],[17.4,14.12]],r=ce.q,o=0,a=[[1.4,"open",900],[7,"warm",1200],[12,"lift",1600],[13.6,"hope",2300]],l=ne.during(17.4,(u,h)=>{let d=CS(s,h);for(ce.speed=Ha>0?(d-r)/Ha:0,Math.floor(d*3)!==Math.floor(r*3)&&pi.step(o++,ce.speed);a.length&&d>a[0][0];){let[,p,x]=a.shift();Te.mood(p,{loud:.62,open:x,seconds:1.4}),Te.thump({note:40-a.length*2,loud:.5,seconds:2.2})}r=ce.q=d,e()});ne.wait(7.6).then(t),await ne.wait(n);let c=Gn("far",{rest:.4});await l,await c},async back(){Wn.ready("stepThree","name"),Wg(),Object.assign(at,{size:.72,isFree:!0,light:0}),at.at.set(.3,.6,.2),ce.palm=1,ce.lamp=1,ce.aim.copy(at.at);let i=-.62;if(ot)await ka(()=>(Object.assign(ce,{day:.16,q:i}),Qt.value=Qt.wanted=.13));else{let e=ce.q;Te.air({from:120,to:5200,seconds:2.8,loud:.34,attack:1,q:.5,wet:.8}),Te.thump({note:26,loud:.9,seconds:2.4});let t=e;await ne.during(6.6,n=>{let s=Ke(e,i,IS(n));ce.speed=Ha>0?(s-t)/Ha:0,Math.floor(t*2)!==Math.floor(s*2)&&Te.note("grain",100-Math.round((e-s)/(e-i)*50),{loud:.09+.08*Math.sin(n*3.1),pan:Math.sin(s*4.2)*.7,wet:1});let r=Ne((n-.42)/.4);ce.day=Ke(1,.16,r),Qt.value=Qt.wanted=Ke(.62,.13,r),t=ce.q=s}),ce.speed=0}ce.dry=0,pi.quiet(),Te.note("grain",74,{loud:.4,wet:1})},async name(){mi="name",Wn.steps(wf,3),Te.mood("warm",{loud:.45,open:800,seconds:2}),await kg(Wt.name);let i=at.at.clone(),e=new F,t=new F(0,9,0),n=ce.aim.clone();Lt.time=-1e9;let s=Gn("stepThree",{rest:.8}),r=ce.q;ne.during(1.6,c=>{let u=jt(c);ce.palm=1-Ne(c*1.3),ce.q=Ke(r,-1.27,u),ce.aim.lerpVectors(n,t,u),ce.lamp=1-u,ce.open=Du*(1-u),Sa();let{secret:h}=yo();at.at.lerpVectors(i,ar(h.x,h.y,e),u),at.size=Ke(.72,Oi().high*(ne.isTall?.026:.034),u),at.light=3*u,Qt.value=Qt.wanted=Ke(.13,1,u),ce.day=.16*(1-u)}).then(()=>ne.until(()=>{let{secret:c}=yo();return mi==="name"&&ar(c.x,c.y,at.at),mi!=="name"})),await ne.wait(1);let a=[As(((c,u)=>()=>{let{secret:h}=yo();return{x:h.x+c(),y:h.y+u}})(()=>ne.isTall?0:Math.min(ne.W*.13,170),ne.isTall?-62:0),()=>[Ft.of("secret"),"\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022"],"key")];await ne.wait(.9),Lt.time=0,Te.mood("open",{loud:.5,open:1100,seconds:1.5}),[62,66,69,71,74,78].forEach((c,u)=>Te.note("grain",c,{late:u*.6,loud:.16,wet:1})),await ne.wait(1.1);let l=()=>{let{secret:c,name:u}=yo();return{x:c.x+(ne.isTall?74:110),y:Ke(c.y,u.y,.5)}};await ne.wait(Lu*.45),a.push(As(()=>{let{name:c,wide:u}=yo();return{x:c.x,y:c.y+u/14*1.1+(pr()?22:34)}},()=>[Ft.of("public"),Wt.name],"open")),Te.note("glass",74,{loud:.14,wet:.9}),await ne.wait(Math.max(0,ts("stepThree","backAt")-(1+.9+1.1+Lu*.45))),Lt.back=0,Te.mood("tense",{loud:.5,open:700,seconds:.5}),Te.air({from:500,to:2600,seconds:.9,loud:.12}),await ne.wait(1.1),a.push(As(l,()=>[Ft.of("oneWay")],"way")),await ne.wait(.4),Te.thump({note:38,loud:.45,seconds:1.4}),Te.mood("warm",{loud:.5,open:900,seconds:1}),await s,a.forEach(vo),Wn.noSteps(),ne.during(1.4,c=>Lt.gone=c).then(()=>Lt.isShown=!1)},async key(){mi="key",Wn.ready("honest","take","next");let i=at.at.clone(),e=ce.aim.clone(),t=new F(.3,.6,.2),[n,s]=[ce.q,at.size];Te.mood("home",{loud:.45,open:900,seconds:2});let r=Gn("name",{rest:.7});await ne.during(ot?1:1.9,u=>{let h=jt(u);ce.palm=Ne(u*1.4-.2),ce.q=Ke(n,-.58,h),ce.aim.lerpVectors(e,t,h),ce.lamp=h,ce.open=Du*h,ce.day=.16*h,at.at.lerpVectors(i,t,h),at.size=Ke(s,.8,h),at.light=3*(1-h),Qt.value=Qt.wanted=Ke(1,.13,h)}),Te.note("bowl",50,{loud:.25,wet:1});let a=As((u=>()=>{let{x:h,y:d}=wa(at.at);return{x:h,y:d+u*ne.H}})(pr()?.13:.1),()=>[Ft.of("yourKey")],"key");await ne.wait(Math.max(0,ts("name","appsAt")-1.9));let c=(ne.isTall?[[.24,.17],[.76,.17],[.2,.31],[.8,.31]]:[[.16,.17],[.86,.15],[.12,.45],[.9,.45]]).map((u,h)=>Vg(h,u));await ne.wait(Math.max(2.5,ts("name","gaveAt")-ts("name","appsAt"))),c.forEach((u,h)=>{ne.wait(h*.18).then(u.leave)}),ne.during(2.4,u=>ce.lamp=1+.9*Math.sin(Math.PI*u)),Te.note("bowl",62,{loud:.2,wet:1}),await r,Wt.label=a},async honest(){mi="honest",Te.mood("alone",{loud:.45,open:600,seconds:2});let i=Gn("honest",{rest:.8});await ne.wait(ts("honest","copyAt"));let e=Vg(4,ne.isTall?[.24,.24]:[.16,.4],"copy");await ne.wait(Math.max(.5,ts("honest","whoAt")-ts("honest","copyAt"))),Te.mood("tense",{loud:.45,open:480,seconds:.8}),ne.during(3.2,t=>ce.lamp=1-.72*Math.sin(Math.PI*t)**2+(ot?0:.05*Math.sin(t*50))),await i,ce.lamp=1,vo(Wt.label),e.leave()},async twins(){await Lg(ne,Wn,Ft,Wt.name)},async home(){mi="home",Te.mood("home",{loud:.6,open:1e3,seconds:2}),ot?ka(()=>ce.q=.3):bo(.36,9,i=>jt(i*.98)),pi.theme(),await ne.wait(.5),await Gn("take",{rest:2.4}),Te.mood("open",{loud:.4,open:800,seconds:2}),await Gn("next",{rest:.6}),pi.quiet(),await Ft.end({from:()=>({...wa(at.at),size:20})}),mi="over"}};function ts(i,e){let t=Ft.of(i),n=Ft.of(e)??e;if(t.indexOf(n)<0)throw new Error(`The line ${i} does not say "${n}"`);return Wn.at(i,n)}function Vg(i,[e,t],n){let s=(Wt.grain+1+i)%on,r=new F,o=new F,a=at.at.clone(),[l,c]=[0,0];Qe.about[s*4+2]=1,gi[s]=1,Te.note("glass",[69,74,78,81,66][i],{loud:.09,late:i%4*.25,wet:1,pan:e*2-1}),ne.until(()=>{ar(e*ne.W,t*ne.H,o,.7);let h=jt(l);return r.lerpVectors(a,o,h).addScaledVector(Oi().up,Math.sin(h*Math.PI)*14),r.toArray(Qe.at,s*3),Qe.about[s*4]=Ke(.7,Oi().high*.0105,h)*(1-c),c<1?!1:(Qe.at[s*3+1]=-9999,!0)});let u;return ne.wait(n?0:i*.25).then(()=>ne.during(ot?.6:1.1,h=>l=h)).then(()=>{c||(u=As(()=>({x:e*ne.W,y:t*ne.H+38}),()=>n?[Ft.of(n),Ft.of("safe")]:[Ft.of("apps")[i]]))}),{leave(){vo(u),ne.during(.9,h=>c=h)}}}function IS(i){let t=1.2658227848101264;return i<.21?t*i**2/(2*.21):i>1-.21?1-t*(1-i)**2/(2*.21):t*(i-.21/2)}function Zg({x:i,y:e}){let t=H0(i,e)??{x:0,z:0},n=Math.hypot(t.x,t.z);n>11&&(t={x:t.x*11/n,z:t.z*11/n}),Object.assign(Wt,{grain:Math.max(0,dt.top(t.x,t.z,1.5).grain)},Tu());for(let s of Object.values(Sf))s.truth_[0]=s.drawn(Wt)}async function PS(){Mo=0,Qt.wanted=.25,Te.mood("tense",{loud:.4,open:800,seconds:.6});let i=Cf.filter(()=>Math.random()<.4);gi.fill(0);for(let a of i)gi[a]=1;for(let a=0;i.length>1;a++)await ne.wait(.16),i=i.filter(l=>Math.random()<.5||(gi[l]=0,!1)),pi.spark(a/8,.2,(a%2?1:-1)*.3);gi.fill(0);let[e,t,n]=dt.at.subarray(Wt.grain*3,Wt.grain*3+3);at.at.set(e,t,n),Object.assign(at,{size:dt.size[Wt.grain],isFree:!0}),ne.during(1.5,a=>{at.at.y=t+1.9*Nm(a,ot?0:1),at.size=Ke(dt.size[Wt.grain],.8,Ne(a)),at.light=3*Ne(a),or()}),Te.mood("warm",{loud:.55,open:1100,seconds:1.6}),Te.note("bowl",50,{loud:.22,wet:1}),Va(e,t+1,n,2.2),bo(-1.84,2.4),await ne.wait(1.1);let s=0,r=()=>"\u2022".repeat(s)+"\xB7".repeat(Wt.length-s),o=As(()=>{let a=wa(at.at);return{x:ne.W/2,y:a.y+ne.H*(ne.isTall?.14:.2)}},()=>[Ft.of("secretNumber"),r()],"key long");await ne.during(1.6,a=>{let l=s;s=Math.ceil(Wc(a)*Wt.length),s>l&&s%3===0&&Te.note("grain",74+s%5*2,{loud:.08,wet:.6}),Au(o)}),await ne.wait(2.2),vo(o)}B0();wn.person.value=await A0;await Ut.prepare();Nu=!0;md({W:ne.W,H:ne.H,ratio:.2});ce.palm=1;for(let i of[-1.3,1,7.4,12,13.6])ce.q=i,Nd(.01,{W:64,H:64,ratio:1});ce.palm=0;var fr=Object.keys(Yg),Rf={pick:"pick",number:"number",fall:"fall",public:"back",key:"key"},ns;function Gg(i){Jm(),wS(),qg(),Tn.plane.visible=Tn.isFalling=Ut.isShown=Lt.isShown=!1,Zg({x:ne.W/2,y:ne.H*.4});let e=fr.indexOf(i)>=fr.indexOf("back");Object.assign(ce,{q:i==="back"?14:-1.27,palm:0,lamp:0,day:1,dry:0,sharp:0,speed:0,open:Du}),ce.aim.set(0,e?9:3.4,0),Object.assign(at,{light:0,isFree:e,size:1}),at.at.set(0,14,0),e&&Wg(),Qt.wanted=Qt.value=1,tr.light.value=1}async function LS(){let i=0;ns&&(i=fr.indexOf(ns),Gg(ns),ns=void 0);for(let e=i;e<fr.length;e++){let[t]=Object.entries(Rf).find(([,n])=>n===fr[e])??[];t&&e>i&&globalThis.ascent?.bookmark(t).catch(console.warn),mi=fr[e],await Yg[mi](),ns&&(e=fr.indexOf(ns)-1,Gg(ns),ns=void 0)}}globalThis.ascent?.onSpot?.(i=>Object.hasOwn(Rf,i)&&(ns=Rf[i]));globalThis.film=Object.assign(ne,{now:ce,mine:Wt,secret:at,card:Tn,words:Ft,number:Ut,publicName:Lt,renderer:Et,async to(i,e=240){ne.isBlind=!0;let t=!1;for(let n=0;n<e&&!(t=!!i());n+=.05)await ne.run(.05,.05);return ne.isBlind=!1,t}});Object.defineProperties(ne,{act:{get:()=>mi},line:{get:()=>document.getElementById("together-line").textContent}});ne.start(Et);LS();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)

@noble/hashes/utils.js:
  (*! noble-hashes - MIT License (c) 2022 Paul Miller (paulmillr.com) *)

@noble/curves/utils.js:
@noble/curves/abstract/modular.js:
@noble/curves/abstract/curve.js:
@noble/curves/abstract/weierstrass.js:
@noble/curves/secp256k1.js:
  (*! noble-curves - MIT License (c) 2022 Paul Miller (paulmillr.com) *)
*/
