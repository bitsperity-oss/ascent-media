await document.querySelector("#together-wait img").decode().catch(() => {}); await new Promise((seen) => setTimeout(seen, 350));
var Dt=["branches","wood","page"];var It={de:{question:"Kann das Buch zwei letzte Seiten haben?",simple:"Manchmal finden zwei Miner fast gleichzeitig einen g\xFCltigen Block. Dann lesen zwei Rechner f\xFCr kurze Zeit verschiedene letzte Seiten.",detail:"Jeder Rechner folgt der g\xFCltigen Kette mit der meisten angesammelten Arbeit. Im Film kommt die Zahlung auf der gemeinsamen Seite erneut ins Buch. Jeder weitere Block macht es aufwendiger, diese Seite zu ersetzen. Der Anruf \xE4ndert daran nichts.",tryIt:"Wie kann die Zahlung f\xFCrs Auto auf einmal eine Best\xE4tigung weniger haben, obwohl alle ehrlich waren?"},en:{question:"Can the book have two last pages?",simple:"Sometimes two miners find valid blocks almost simultaneously. For a little while, two computers can be reading different last pages.",detail:"Each computer follows the valid chain with the most accumulated work. In the film the payment is included again on a page they agree on. Each new block adds to the work needed to replace that page. A phone call makes no difference.",tryIt:"How could the car payment lose a confirmation even if everyone played fair?"},sources:[["Bitcoin \xB7 Block chain","https://developer.bitcoin.org/devguide/block_chain.html"],["Bitcoin \xB7 Payment processing","https://developer.bitcoin.org/devguide/payment_processing.html"]]};var Pt={de:{paid:[0,14,54,66,178,192,224,256,276,404,426,442,474,510,516,532,648,664,704,722],call:[0,24,58,74,160,188,216],book:[0,24,38,66,80,106,120,136,168,270,290,308,334,364,490,508,532,572,592,626,638,714,734,756],stepOne:[0,22,53,80,124,154,178,204,230,252,348,376,398,426,452,478,514],stepTwo:[0,26,54,88,100,158,206,236,329,398,414,438,536,550,566,596,614,642,664,686,788,806,846,862],stepThree:[0,20,48,82,126,140,260,272,312,352,380,464,476,486,508,554,620,736,760,796,824,846,874],pace:[0,30,54,92,110,128,250,284,340,370,396,448,522,536,560,580,592,612,632,652,666,692],race:[0,24,72,90,110,222,256,276,312,356,388,414,430,446,490,598,640,650,676,710],fork:[0,32,44,66,80,194,214,244,270,300,366,396,424,468,568,592,608,630,656,672,708,720,734],choice:[0,20,56,72,92,119,142,256,278,318,328,348,460,486,512,534,550,582,678,712,728,740,752],work:[0,36,58,78,94,194,228,242,284,318,340,354,368,380,412,476,572,610,642,678,766,778,830,854],again:[0,16,54,66,104,208,224,242,254,284,306,322,344,432,454,470,492,504,528],deeper:[0,24,72,102,128,228,240,264,284,308,350,372,448,474,500,516,544],honest:[0,20,42,72,84,126,144,154,168,194,212,226,252,350,360,372,398,414,428],take:[0,18,56,74,90,130,148,162,190,208,294,322,342,352,364,376,392,468,474,486,508,532,630,642,668,686,706],next:[0,20,30,56,82,124,158,180,210,230,244,260,282,306]},en:{paid:[0,22,48,72,142,156,188,220,238,340,354,372,432,440,466,550,584,638,654],call:[0,28,48,62,90,184,202,214,244],book:[0,48,84,124,160,196,244,290,342,360,388,434,446,484,544,632,658,706,734,754,778],stepOne:[0,24,58,92,124,132,176,224,352,376,440,444,474,492,516,546,572,588],stepTwo:[0,32,66,120,142,178,240,272,282,322,414,454,494,530,566,578,614,638,648,678,716,748,780,880,902,932],stepThree:[0,14,46,82,102,122,152,178,204,308,324,358,398,432,470,494,514,528,556,582,600,674,690,720,744,764,784],pace:[0,20,32,64,114,146,158,180,198,304,318,372,432,552,564,598,618,640,668,705,736,760,784],race:[0,28,72,114,138,198,214,250,288,324,348,362,378,398,416,430,452,468,562,576,614,636,660],fork:[0,22,48,60,82,98,110,250,264,300,340,376,422,476,646,682,710,746,772,800,824,838],choice:[0,26,80,112,134,158,184,198,222,332,342,380,414,444,582,608,634,662,686,710,732,746,768,876,918,948,974],work:[0,38,86,128,154,168,192,272,290,324,364,398,418,436,450,476,536,576,686,706,768,806,892,904,956,1e3],again:[0,16,46,72,104,192,220,234,260,294,310,338,426,462,472,508,558],deeper:[0,36,62,92,124,144,240,294,310,332,356,366,398,500,526,546,608],honest:[0,30,66,82,98,122,156,190,222,240,264,292,390,422,442,458,490,514,526],take:[0,16,30,62,84,122,148,170,266,272,308,332,362,416,534,574,594,606,628,648,662,680,728,752,756,772,890,910,950,972,996,1010,1018],next:[0,38,64,92,128,172,182,220,262,282,312,332,342,368,390]}};var sp=0,Iu=1,rp=2;var To=1,ap=2,Jr=3,_s=0,Nn=1,ni=2,Ys=0,Kr=1,Zs=2,Pu=3,Lu=4,op=5;var $s=100,cp=101,lp=102,hp=103,up=104,dp=200,fp=201,pp=202,mp=203,Du=204,Nu=205,gp=206,xp=207,_p=208,vp=209,yp=210,Mp=211,bp=212,Sp=213,wp=214,Hc=0,Vc=1,Gc=2,Nr=3,Wc=4,Xc=5,qc=6,Yc=7,Uu=0,Ep=1,Tp=2,Di=0,Fu=1,Ou=2,Bu=3,ku=4,zu=5,Hu=6,Vu=7,xu="attached",Ap="detached",Gu=300,$i=301,vs=302,Ao=303,Ro=304,Hs=1e3,Ei=1001,Zc=1002,Wt=1003,xl=1004;var Wu=1005;var un=1006,Rp=1007;var Js=1008;var An=1009,Xu=1010,qu=1011,jr=1012,_l=1013,_i=1014,Un=1015,ii=1016,vl=1017,yl=1018,Ks=1020,Yu=35902,Zu=35899,$u=1021,Ju=1022,$n=1023,Ai=1026,Ni=1027,Qr=1028,Ml=1029,ys=1030,bl=1031;var Sl=1033,Co=33776,Io=33777,Po=33778,Lo=33779,wl=35840,El=35841,Tl=35842,Al=35843,Rl=36196,Cl=37492,Il=37496,Pl=37488,Ll=37489,Do=37490,Dl=37491,Nl=37808,Ul=37809,Fl=37810,Ol=37811,Bl=37812,kl=37813,zl=37814,Hl=37815,Vl=37816,Gl=37817,Wl=37818,Xl=37819,ql=37820,Yl=37821,Zl=36492,$l=36494,Jl=36495,Kl=36283,jl=36284,No=36285,Ql=36286;var Fa=2300,$c=2301,kc=2302,_u=2303,vu=2400,yu=2401,Mu=2402;var Cp=3200;var eh=0,Ip=1,vi="",_n="srgb",Oa="srgb-linear",Ba="linear",Nt="srgb";var zc=7680;var Pp=519,Lp=512,Dp=513,Np=514,Ku=515,Up=516,Fp=517,ju=518,Qu=519,ed=35044,ea=35048;var td="300 es",Qn=2e3,Ur=2001;function sg(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}var rg={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(rg.Float16Array=Float16Array);function ag(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function ka(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Op(){let n=ka("canvas");return n.style.display="block",n}var pf={},Fr=null;function za(...n){let e="THREE."+n.shift();Fr?Fr("log",e,...n):console.log(e,...n)}function Bp(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Ke(...n){n=Bp(n);let e="THREE."+n.shift();if(Fr)Fr("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function je(...n){n=Bp(n);let e="THREE."+n.shift();if(Fr)Fr("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function Ti(...n){let e=n.join(" ");e in pf||(pf[e]=!0,Ke(...n))}function kp(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var zp={[Hc]:Hc,[Gc]:qc,[Wc]:Wc,[Nr]:Xc,[Vc]:Vc,[qc]:Gc,[Yc]:Yc,[Xc]:Nr},Ri=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Sn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Hh=Math.PI/180,Jc=180/Math.PI;function Ji(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Sn[n&255]+Sn[n>>8&255]+Sn[n>>16&255]+Sn[n>>24&255]+"-"+Sn[e&255]+Sn[e>>8&255]+"-"+Sn[e>>16&15|64]+Sn[e>>24&255]+"-"+Sn[t&63|128]+Sn[t>>8&255]+"-"+Sn[t>>16&255]+Sn[t>>24&255]+Sn[i&255]+Sn[i>>8&255]+Sn[i>>16&255]+Sn[i>>24&255]).toLowerCase()}function ut(n,e,t){return Math.max(e,Math.min(t,n))}function og(n,e){return(n%e+e)%e}function Vh(n,e,t){return(1-t)*n+t*e}function th(n){return Math.pow(2,Math.floor(Math.log2(n)))}function nh(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Hp(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=nh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function Vp(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=nh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var Se=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ut(this.x,e.x,t.x),this.y=ut(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ut(this.x,e,t),this.y=ut(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ut(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(ut(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},tn=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let c=i[s+0],l=i[s+1],h=i[s+2],u=i[s+3],d=r[a+0],f=r[a+1],m=r[a+2],v=r[a+3];if(u!==v||c!==d||l!==f||h!==m){let p=c*d+l*f+h*m+u*v;p<0&&(d=-d,f=-f,m=-m,v=-v,p=-p);let g=1-o;if(p<.9995){let y=Math.acos(p),w=Math.sin(y);g=Math.sin(g*y)/w,o=Math.sin(o*y)/w,c=c*g+d*o,l=l*g+f*o,h=h*g+m*o,u=u*g+v*o}else{c=c*g+d*o,l=l*g+f*o,h=h*g+m*o,u=u*g+v*o;let y=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=y,l*=y,h*=y,u*=y}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,s,r,a){let o=i[s],c=i[s+1],l=i[s+2],h=i[s+3],u=r[a],d=r[a+1],f=r[a+2],m=r[a+3];return e[t]=o*m+h*u+c*f-l*d,e[t+1]=c*m+h*d+l*u-o*f,e[t+2]=l*m+h*f+o*d-c*u,e[t+3]=h*m-o*u-c*d-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(i/2),h=o(s/2),u=o(r/2),d=c(i/2),f=c(s/2),m=c(r/2);switch(a){case"XYZ":this._x=d*h*u+l*f*m,this._y=l*f*u-d*h*m,this._z=l*h*m+d*f*u,this._w=l*h*u-d*f*m;break;case"YXZ":this._x=d*h*u+l*f*m,this._y=l*f*u-d*h*m,this._z=l*h*m-d*f*u,this._w=l*h*u+d*f*m;break;case"ZXY":this._x=d*h*u-l*f*m,this._y=l*f*u+d*h*m,this._z=l*h*m+d*f*u,this._w=l*h*u-d*f*m;break;case"ZYX":this._x=d*h*u-l*f*m,this._y=l*f*u+d*h*m,this._z=l*h*m-d*f*u,this._w=l*h*u+d*f*m;break;case"YZX":this._x=d*h*u+l*f*m,this._y=l*f*u+d*h*m,this._z=l*h*m-d*f*u,this._w=l*h*u-d*f*m;break;case"XZY":this._x=d*h*u-l*f*m,this._y=l*f*u-d*h*m,this._z=l*h*m+d*f*u,this._w=l*h*u+d*f*m;break;default:Ke("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],h=t[6],u=t[10],d=i+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(a-s)*f}else if(i>o&&i>u){let f=2*Math.sqrt(1+i-o-u);this._w=(h-c)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+l)/f}else if(o>u){let f=2*Math.sqrt(1+o-i-u);this._w=(r-l)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(c+h)/f}else{let f=2*Math.sqrt(1+u-i-o);this._w=(a-s)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ut(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,h=t._w;return this._x=i*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-i*l,this._z=r*h+a*l+i*c-s*o,this._w=a*h-i*o-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let c=1-t;if(o<.9995){let l=Math.acos(o),h=Math.sin(l);c=Math.sin(c*l)/h,t=Math.sin(t*l)/h,this._x=this._x*c+i*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this._onChangeCallback()}else this._x=this._x*c+i*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},B=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(mf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(mf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*s-o*i),h=2*(o*t-r*s),u=2*(r*i-a*t);return this.x=t+c*l+a*u-o*h,this.y=i+c*h+o*l-r*u,this.z=s+c*u+r*h-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ut(this.x,e.x,t.x),this.y=ut(this.y,e.y,t.y),this.z=ut(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ut(this.x,e,t),this.y=ut(this.y,e,t),this.z=ut(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ut(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=s*c-r*o,this.y=r*a-i*c,this.z=i*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Gh.copy(this).projectOnVector(e),this.sub(Gh)}reflect(e){return this.sub(Gh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(ut(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Gh=new B,mf=new tn,st=class{static{this.prototype.isMatrix3=!0}constructor(e,t,i,s,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,c,l)}set(e,t,i,s,r,a,o,c,l){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=c,h[6]=i,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],c=i[6],l=i[1],h=i[4],u=i[7],d=i[2],f=i[5],m=i[8],v=s[0],p=s[3],g=s[6],y=s[1],w=s[4],b=s[7],E=s[2],S=s[5],x=s[8];return r[0]=a*v+o*y+c*E,r[3]=a*p+o*w+c*S,r[6]=a*g+o*b+c*x,r[1]=l*v+h*y+u*E,r[4]=l*p+h*w+u*S,r[7]=l*g+h*b+u*x,r[2]=d*v+f*y+m*E,r[5]=d*p+f*w+m*S,r[8]=d*g+f*b+m*x,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8];return t*a*h-t*o*l-i*r*h+i*o*c+s*r*l-s*a*c}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=h*a-o*l,d=o*c-h*r,f=l*r-a*c,m=t*u+i*d+s*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/m;return e[0]=u*v,e[1]=(s*l-h*i)*v,e[2]=(o*i-s*a)*v,e[3]=d*v,e[4]=(h*t-s*c)*v,e[5]=(s*r-o*t)*v,e[6]=f*v,e[7]=(i*c-l*t)*v,e[8]=(a*t-i*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*a+l*o)+a+e,-s*l,s*c,-s*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return Ti("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Wh.makeScale(e,t)),this}rotate(e){return Ti("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Wh.makeRotation(-e)),this}translate(e,t){return Ti("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Wh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Wh=new st,gf=new st().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),xf=new st().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function cg(){let n={enabled:!0,workingColorSpace:Oa,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Nt&&(s.r=Yi(s.r),s.g=Yi(s.g),s.b=Yi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Nt&&(s.r=Dr(s.r),s.g=Dr(s.g),s.b=Dr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===vi?Ba:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Oa]:{primaries:e,whitePoint:i,transfer:Ba,toXYZ:gf,fromXYZ:xf,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:_n},outputColorSpaceConfig:{drawingBufferColorSpace:_n}},[_n]:{primaries:e,whitePoint:i,transfer:Nt,toXYZ:gf,fromXYZ:xf,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:_n}}}),n}var xt=cg();function Yi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Dr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var mr,Kc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{mr===void 0&&(mr=ka("canvas")),mr.width=e.width,mr.height=e.height;let s=mr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=mr}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ka("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Yi(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Yi(t[i]/255)*255):t[i]=Yi(t[i]);return{data:t,width:e.width,height:e.height}}else return Ke("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},lg=0,Vs=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:lg++}),this.uuid=Ji(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Xh(s[a].image)):r.push(Xh(s[a]))}else r=Xh(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function Xh(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Kc.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Ke("Texture: Unable to serialize Texture."),{})}var hg=0,qh=new B,Tn=class n extends Ri{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Ei,s=Ei,r=un,a=Js,o=$n,c=An,l=n.DEFAULT_ANISOTROPY,h=vi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:hg++}),this.uuid=Ji(),this.name="",this.source=new Vs(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Se(0,0),this.repeat=new Se(1,1),this.center=new Se(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new st,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(qh).x}get height(){return this.source.getSize(qh).y}get depth(){return this.source.getSize(qh).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){Ke(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ke(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Gu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Hs:e.x=e.x-Math.floor(e.x);break;case Ei:e.x=e.x<0?0:1;break;case Zc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Hs:e.y=e.y-Math.floor(e.y);break;case Ei:e.y=e.y<0?0:1;break;case Zc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Tn.DEFAULT_IMAGE=null;Tn.DEFAULT_MAPPING=Gu;Tn.DEFAULT_ANISOTROPY=1;var yt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=ut(e.w,-1,1);this.w=2*Math.acos(t);let i=Math.sqrt(1-t*t);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,c=e.elements,l=c[0],h=c[4],u=c[8],d=c[1],f=c[5],m=c[9],v=c[2],p=c[6],g=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-v)<.01&&Math.abs(m-p)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+v)<.1&&Math.abs(m+p)<.1&&Math.abs(l+f+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let w=(l+1)/2,b=(f+1)/2,E=(g+1)/2,S=(h+d)/4,x=(u+v)/4,T=(m+p)/4;return w>b&&w>E?w<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(w),s=S/i,r=x/i):b>E?b<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),i=S/s,r=T/s):E<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),i=x/r,s=T/r),this.set(i,s,r,t),this}let y=Math.sqrt((p-m)*(p-m)+(u-v)*(u-v)+(d-h)*(d-h));return Math.abs(y)<.001&&(y=1),this.x=(p-m)/y,this.y=(u-v)/y,this.z=(d-h)/y,this.w=Math.acos((l+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ut(this.x,e.x,t.x),this.y=ut(this.y,e.y,t.y),this.z=ut(this.z,e.z,t.z),this.w=ut(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ut(this.x,e,t),this.y=ut(this.y,e,t),this.z=ut(this.z,e,t),this.w=ut(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ut(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},jc=class extends Ri{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:un,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new yt(0,0,e,t),this.scissorTest=!1,this.viewport=new yt(0,0,e,t),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new Tn({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:un,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],c=o.images?o.images[0]:o.image;c.width=e,c.height=t,c.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=c.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=i),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Vs(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},qn=class extends jc{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Ha=class extends Tn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Wt,this.minFilter=Wt,this.wrapR=Ei,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Va=class extends Tn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Wt,this.minFilter=Wt,this.wrapR=Ei,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Qe=class n{static{this.prototype.isMatrix4=!0}constructor(e,t,i,s,r,a,o,c,l,h,u,d,f,m,v,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,c,l,h,u,d,f,m,v,p)}set(e,t,i,s,r,a,o,c,l,h,u,d,f,m,v,p){let g=this.elements;return g[0]=e,g[4]=t,g[8]=i,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=c,g[2]=l,g[6]=h,g[10]=u,g[14]=d,g[3]=f,g[7]=m,g[11]=v,g[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/gr.setFromMatrixColumn(e,0).length(),r=1/gr.setFromMatrixColumn(e,1).length(),a=1/gr.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=a*h,f=a*u,m=o*h,v=o*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=f+m*l,t[5]=d-v*l,t[9]=-o*c,t[2]=v-d*l,t[6]=m+f*l,t[10]=a*c}else if(e.order==="YXZ"){let d=c*h,f=c*u,m=l*h,v=l*u;t[0]=d+v*o,t[4]=m*o-f,t[8]=a*l,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=f*o-m,t[6]=v+d*o,t[10]=a*c}else if(e.order==="ZXY"){let d=c*h,f=c*u,m=l*h,v=l*u;t[0]=d-v*o,t[4]=-a*u,t[8]=m+f*o,t[1]=f+m*o,t[5]=a*h,t[9]=v-d*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let d=a*h,f=a*u,m=o*h,v=o*u;t[0]=c*h,t[4]=m*l-f,t[8]=d*l+v,t[1]=c*u,t[5]=v*l+d,t[9]=f*l-m,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let d=a*c,f=a*l,m=o*c,v=o*l;t[0]=c*h,t[4]=v-d*u,t[8]=m*u+f,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-l*h,t[6]=f*u+m,t[10]=d-v*u}else if(e.order==="XZY"){let d=a*c,f=a*l,m=o*c,v=o*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=d*u+v,t[5]=a*h,t[9]=f*u-m,t[2]=m*u-f,t[6]=o*h,t[10]=v*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(ug,e,dg)}lookAt(e,t,i){let s=this.elements;return Wn.subVectors(e,t),Wn.lengthSq()===0&&(Wn.z=1),Wn.normalize(),os.crossVectors(i,Wn),os.lengthSq()===0&&(Math.abs(i.z)===1?Wn.x+=1e-4:Wn.z+=1e-4,Wn.normalize(),os.crossVectors(i,Wn)),os.normalize(),rc.crossVectors(Wn,os),s[0]=os.x,s[4]=rc.x,s[8]=Wn.x,s[1]=os.y,s[5]=rc.y,s[9]=Wn.y,s[2]=os.z,s[6]=rc.z,s[10]=Wn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],c=i[8],l=i[12],h=i[1],u=i[5],d=i[9],f=i[13],m=i[2],v=i[6],p=i[10],g=i[14],y=i[3],w=i[7],b=i[11],E=i[15],S=s[0],x=s[4],T=s[8],I=s[12],C=s[1],L=s[5],V=s[9],U=s[13],N=s[2],k=s[6],Y=s[10],W=s[14],O=s[3],q=s[7],j=s[11],ue=s[15];return r[0]=a*S+o*C+c*N+l*O,r[4]=a*x+o*L+c*k+l*q,r[8]=a*T+o*V+c*Y+l*j,r[12]=a*I+o*U+c*W+l*ue,r[1]=h*S+u*C+d*N+f*O,r[5]=h*x+u*L+d*k+f*q,r[9]=h*T+u*V+d*Y+f*j,r[13]=h*I+u*U+d*W+f*ue,r[2]=m*S+v*C+p*N+g*O,r[6]=m*x+v*L+p*k+g*q,r[10]=m*T+v*V+p*Y+g*j,r[14]=m*I+v*U+p*W+g*ue,r[3]=y*S+w*C+b*N+E*O,r[7]=y*x+w*L+b*k+E*q,r[11]=y*T+w*V+b*Y+E*j,r[15]=y*I+w*U+b*W+E*ue,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],h=e[2],u=e[6],d=e[10],f=e[14],m=e[3],v=e[7],p=e[11],g=e[15],y=c*f-l*d,w=o*f-l*u,b=o*d-c*u,E=a*f-l*h,S=a*d-c*h,x=a*u-o*h;return t*(v*y-p*w+g*b)-i*(m*y-p*E+g*S)+s*(m*w-v*E+g*x)-r*(m*b-v*S+p*x)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],a=e[5],o=e[9],c=e[2],l=e[6],h=e[10];return t*(a*h-o*l)-i*(r*h-o*c)+s*(r*l-a*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=e[9],d=e[10],f=e[11],m=e[12],v=e[13],p=e[14],g=e[15],y=t*o-i*a,w=t*c-s*a,b=t*l-r*a,E=i*c-s*o,S=i*l-r*o,x=s*l-r*c,T=h*v-u*m,I=h*p-d*m,C=h*g-f*m,L=u*p-d*v,V=u*g-f*v,U=d*g-f*p,N=y*U-w*V+b*L+E*C-S*I+x*T;if(N===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/N;return e[0]=(o*U-c*V+l*L)*k,e[1]=(s*V-i*U-r*L)*k,e[2]=(v*x-p*S+g*E)*k,e[3]=(d*S-u*x-f*E)*k,e[4]=(c*C-a*U-l*I)*k,e[5]=(t*U-s*C+r*I)*k,e[6]=(p*b-m*x-g*w)*k,e[7]=(h*x-d*b+f*w)*k,e[8]=(a*V-o*C+l*T)*k,e[9]=(i*C-t*V-r*T)*k,e[10]=(m*S-v*b+g*y)*k,e[11]=(u*b-h*S-f*y)*k,e[12]=(o*I-a*L-c*T)*k,e[13]=(t*L-i*I+s*T)*k,e[14]=(v*w-m*E-p*y)*k,e[15]=(h*E-u*w+d*y)*k,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,c=e.z,l=r*a,h=r*o;return this.set(l*a+i,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+i,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,h=a+a,u=o+o,d=r*l,f=r*h,m=r*u,v=a*h,p=a*u,g=o*u,y=c*l,w=c*h,b=c*u,E=i.x,S=i.y,x=i.z;return s[0]=(1-(v+g))*E,s[1]=(f+b)*E,s[2]=(m-w)*E,s[3]=0,s[4]=(f-b)*S,s[5]=(1-(d+g))*S,s[6]=(p+y)*S,s[7]=0,s[8]=(m+w)*x,s[9]=(p-y)*x,s[10]=(1-(d+v))*x,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let a=gr.set(s[0],s[1],s[2]).length(),o=gr.set(s[4],s[5],s[6]).length(),c=gr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),ui.copy(this);let l=1/a,h=1/o,u=1/c;return ui.elements[0]*=l,ui.elements[1]*=l,ui.elements[2]*=l,ui.elements[4]*=h,ui.elements[5]*=h,ui.elements[6]*=h,ui.elements[8]*=u,ui.elements[9]*=u,ui.elements[10]*=u,t.setFromRotationMatrix(ui),i.x=a,i.y=o,i.z=c,this}makePerspective(e,t,i,s,r,a,o=Qn,c=!1){let l=this.elements,h=2*r/(t-e),u=2*r/(i-s),d=(t+e)/(t-e),f=(i+s)/(i-s),m,v;if(c)m=r/(a-r),v=a*r/(a-r);else if(o===Qn)m=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===Ur)m=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=Qn,c=!1){let l=this.elements,h=2/(t-e),u=2/(i-s),d=-(t+e)/(t-e),f=-(i+s)/(i-s),m,v;if(c)m=1/(a-r),v=a/(a-r);else if(o===Qn)m=-2/(a-r),v=-(a+r)/(a-r);else if(o===Ur)m=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=u,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=m,l[14]=v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},gr=new B,ui=new Qe,ug=new B(0,0,0),dg=new B(1,1,1),os=new B,rc=new B,Wn=new B,_f=new Qe,vf=new tn,zn=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(ut(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ut(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ut(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-ut(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(ut(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-ut(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Ke("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return _f.makeRotationFromQuaternion(e),this.setFromRotationMatrix(_f,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return vf.setFromEuler(this),this.setFromQuaternion(vf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};zn.DEFAULT_ORDER="XYZ";var Ga=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},fg=0,yf=new B,xr=new tn,Vi=new Qe,ac=new B,ba=new B,pg=new B,mg=new tn,Mf=new B(1,0,0),bf=new B(0,1,0),Sf=new B(0,0,1),wf={type:"added"},gg={type:"removed"},_r={type:"childadded",child:null},Yh={type:"childremoved",child:null},Zh=!0,$h=!0,vn=class n extends Ri{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:fg++}),this.uuid=Ji(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new B,t=new zn,i=new tn,s=new B(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Qe},normalMatrix:{value:new st}}),this.matrix=new Qe,this.matrixWorld=new Qe,this.matrixAutoUpdate=Zh,this.matrixWorldAutoUpdate=$h,this.matrixWorldNeedsUpdate=!1,this.layers=new Ga,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return xr.setFromAxisAngle(e,t),this.quaternion.multiply(xr),this}rotateOnWorldAxis(e,t){return xr.setFromAxisAngle(e,t),this.quaternion.premultiply(xr),this}rotateX(e){return this.rotateOnAxis(Mf,e)}rotateY(e){return this.rotateOnAxis(bf,e)}rotateZ(e){return this.rotateOnAxis(Sf,e)}translateOnAxis(e,t){return yf.copy(e).applyQuaternion(this.quaternion),this.position.add(yf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Mf,e)}translateY(e){return this.translateOnAxis(bf,e)}translateZ(e){return this.translateOnAxis(Sf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Vi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?ac.copy(e):ac.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),ba.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Vi.lookAt(ba,ac,this.up):Vi.lookAt(ac,ba,this.up),this.quaternion.setFromRotationMatrix(Vi),s&&(Vi.extractRotation(s.matrixWorld),xr.setFromRotationMatrix(Vi),this.quaternion.premultiply(xr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(je("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(wf),_r.child=e,this.dispatchEvent(_r),_r.child=null):je("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(gg),Yh.child=e,this.dispatchEvent(Yh),Yh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Vi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Vi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Vi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(wf),_r.child=e,this.dispatchEvent(_r),_r.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ba,e,pg),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ba,mg,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),f=a(e.animations),m=a(e.nodes);o.length>0&&(i.geometries=o),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),m.length>0&&(i.nodes=m)}return i.object=s,i;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Ti('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Zh}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Ti('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Zh=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Ti('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),$h}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Ti('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),$h=e}};vn.DEFAULT_UP=new B(0,1,0);var Yt=class extends vn{constructor(){super(),this.isGroup=!0,this.type="Group"}},xg={type:"move"},Or=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Yt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Yt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Yt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let v of e.hand.values()){let p=t.getJointPose(v,i),g=this._getHandJoint(l,v);p!==null&&(g.matrix.fromArray(p.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=p.radius),g.visible=p!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,m=.005;l.inputState.pinching&&d>f+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=f-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(xg)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Yt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Gp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},di={h:0,s:0,l:0},Us={h:0,s:0,l:0};function Jh(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var et=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=_n){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,xt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=xt.workingColorSpace){return this.r=e,this.g=t,this.b=i,xt.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=xt.workingColorSpace){if(e=og(e,1),t=ut(t,0,1),i=ut(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=Jh(a,r,e+1/3),this.g=Jh(a,r,e),this.b=Jh(a,r,e-1/3)}return xt.colorSpaceToWorking(this,s),this}setStyle(e,t=_n){function i(r){r!==void 0&&parseFloat(r)<1&&Ke("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ke("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Ke("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=_n){let i=Gp[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Ke("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Yi(e.r),this.g=Yi(e.g),this.b=Yi(e.b),this}copyLinearToSRGB(e){return this.r=Dr(e.r),this.g=Dr(e.g),this.b=Dr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=_n){return xt.workingToColorSpace(wn.copy(this),e),Math.round(ut(wn.r*255,0,255))*65536+Math.round(ut(wn.g*255,0,255))*256+Math.round(ut(wn.b*255,0,255))}getHexString(e=_n){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=xt.workingColorSpace){xt.workingToColorSpace(wn.copy(this),t);let i=wn.r,s=wn.g,r=wn.b,a=Math.max(i,s,r),o=Math.min(i,s,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let u=a-o;switch(l=h<=.5?u/(a+o):u/(2-a-o),a){case i:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-i)/u+2;break;case r:c=(i-s)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=xt.workingColorSpace){return xt.workingToColorSpace(wn.copy(this),t),e.r=wn.r,e.g=wn.g,e.b=wn.b,e}getStyle(e=_n){xt.workingToColorSpace(wn.copy(this),e);let t=wn.r,i=wn.g,s=wn.b;return e!==_n?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(di),this.setHSL(di.h+e,di.s+t,di.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(di),e.getHSL(Us),di.s===0&&(di.h=Us.h),Us.s===0&&(Us.h=di.h);let i=Vh(di.h,Us.h,t),s=Vh(di.s,Us.s,t),r=Vh(di.l,Us.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},wn=new et;et.NAMES=Gp;var Wa=class n{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new et(e),this.near=t,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Xa=class extends vn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new zn,this.environmentIntensity=1,this.environmentRotation=new zn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},fi=new B,Gi=new B,Kh=new B,Wi=new B,vr=new B,yr=new B,Ef=new B,jh=new B,Qh=new B,eu=new B,tu=new yt,nu=new yt,iu=new yt,Br=class n{constructor(e=new B,t=new B,i=new B){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),fi.subVectors(e,t),s.cross(fi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){fi.subVectors(s,t),Gi.subVectors(i,t),Kh.subVectors(e,t);let a=fi.dot(fi),o=fi.dot(Gi),c=fi.dot(Kh),l=Gi.dot(Gi),h=Gi.dot(Kh),u=a*l-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(l*c-o*h)*d,m=(a*h-o*c)*d;return r.set(1-f-m,m,f)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Wi)===null?!1:Wi.x>=0&&Wi.y>=0&&Wi.x+Wi.y<=1}static getInterpolation(e,t,i,s,r,a,o,c){return this.getBarycoord(e,t,i,s,Wi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Wi.x),c.addScaledVector(a,Wi.y),c.addScaledVector(o,Wi.z),c)}static getInterpolatedAttribute(e,t,i,s,r,a){return tu.setScalar(0),nu.setScalar(0),iu.setScalar(0),tu.fromBufferAttribute(e,t),nu.fromBufferAttribute(e,i),iu.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(tu,r.x),a.addScaledVector(nu,r.y),a.addScaledVector(iu,r.z),a}static isFrontFacing(e,t,i,s){return fi.subVectors(i,t),Gi.subVectors(e,t),fi.cross(Gi).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return fi.subVectors(this.c,this.b),Gi.subVectors(this.a,this.b),fi.cross(Gi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,a,o;vr.subVectors(s,i),yr.subVectors(r,i),jh.subVectors(e,i);let c=vr.dot(jh),l=yr.dot(jh);if(c<=0&&l<=0)return t.copy(i);Qh.subVectors(e,s);let h=vr.dot(Qh),u=yr.dot(Qh);if(h>=0&&u<=h)return t.copy(s);let d=c*u-h*l;if(d<=0&&c>=0&&h<=0&&c-h>0)return a=c/(c-h),t.copy(i).addScaledVector(vr,a);eu.subVectors(e,r);let f=vr.dot(eu),m=yr.dot(eu);if(m>=0&&f<=m)return t.copy(r);let v=f*l-c*m;if(v<=0&&l>=0&&m<=0)return o=l/(l-m),t.copy(i).addScaledVector(yr,o);let p=h*m-f*u;if(p<=0&&u-h>=0&&f-m>=0)return Ef.subVectors(r,s),o=(u-h)/(u-h+(f-m)),t.copy(s).addScaledVector(Ef,o);let g=1/(p+v+d);return a=v*g,o=d*g,t.copy(i).addScaledVector(vr,a).addScaledVector(yr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},gi=class{constructor(e=new B(1/0,1/0,1/0),t=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(pi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(pi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=pi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,pi):pi.fromBufferAttribute(r,a),pi.applyMatrix4(e.matrixWorld),this.expandByPoint(pi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),oc.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),oc.copy(i.boundingBox)),oc.applyMatrix4(e.matrixWorld),this.union(oc)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,pi),pi.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Sa),cc.subVectors(this.max,Sa),Mr.subVectors(e.a,Sa),br.subVectors(e.b,Sa),Sr.subVectors(e.c,Sa),!su(_g,Mr,br,Sr,cc)))return!1;cs.subVectors(br,Mr),ls.subVectors(Sr,br),Fs.subVectors(Mr,Sr);let t=[0,-cs.z,cs.y,0,-ls.z,ls.y,0,-Fs.z,Fs.y,cs.z,0,-cs.x,ls.z,0,-ls.x,Fs.z,0,-Fs.x,-cs.y,cs.x,0,-ls.y,ls.x,0,-Fs.y,Fs.x,0];return su(t,Mr,br,Sr,cc)?(lc.crossVectors(cs,ls),t=[lc.x,lc.y,lc.z],su(t,Mr,br,Sr,cc)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,pi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(pi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Xi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Xi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Xi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Xi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Xi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Xi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Xi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Xi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Xi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Xi=[new B,new B,new B,new B,new B,new B,new B,new B],pi=new B,oc=new gi,Mr=new B,br=new B,Sr=new B,cs=new B,ls=new B,Fs=new B,Sa=new B,cc=new B,lc=new B,Os=new B,_g=[1,0,0,0,1,0,0,0,1];function su(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Os.fromArray(n,r);let o=s.x*Math.abs(Os.x)+s.y*Math.abs(Os.y)+s.z*Math.abs(Os.z),c=e.dot(Os),l=t.dot(Os),h=i.dot(Os);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var on=new B,hc=new Se,vg=0,hn=class extends Ri{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:vg++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=ed,this.updateRanges=[],this.gpuType=Un,this.version=0,this._normalizationScale=e!==void 0?nh(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)hc.fromBufferAttribute(this,t),hc.applyMatrix3(e),this.setXY(t,hc.x,hc.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)on.fromBufferAttribute(this,t),on.applyMatrix3(e),this.setXYZ(t,on.x,on.y,on.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)on.fromBufferAttribute(this,t),on.applyMatrix4(e),this.setXYZ(t,on.x,on.y,on.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)on.fromBufferAttribute(this,t),on.applyNormalMatrix(e),this.setXYZ(t,on.x,on.y,on.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)on.fromBufferAttribute(this,t),on.transformDirection(e),this.setXYZ(t,on.x,on.y,on.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Hp(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Vp(e,this.array)}};var qa=class extends hn{constructor(e,t,i){super(new Uint8Array(e),t,i)}};var Ya=class extends hn{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Za=class extends hn{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var vt=class extends hn{constructor(e,t,i){super(new Float32Array(e),t,i)}},yg=new gi,wa=new B,ru=new B,xi=class{constructor(e=new B,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):yg.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;wa.subVectors(e,this.center);let t=wa.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(wa,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ru.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(wa.copy(e.center).add(ru)),this.expandByPoint(wa.copy(e.center).sub(ru))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Mg=0,jn=new Qe,au=new vn,wr=new B,Xn=new gi,Ea=new gi,Si=new B,uc=new B,dc=new B,nn=class n extends Ri{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Mg++}),this.uuid=Ji(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(sg(e)?Za:Ya)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new st().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return jn.makeRotationFromQuaternion(e),this.applyMatrix4(jn),this}rotateX(e){return jn.makeRotationX(e),this.applyMatrix4(jn),this}rotateY(e){return jn.makeRotationY(e),this.applyMatrix4(jn),this}rotateZ(e){return jn.makeRotationZ(e),this.applyMatrix4(jn),this}translate(e,t,i){return jn.makeTranslation(e,t,i),this.applyMatrix4(jn),this}scale(e,t,i){return jn.makeScale(e,t,i),this.applyMatrix4(jn),this}lookAt(e){return au.lookAt(e),au.updateMatrix(),this.applyMatrix4(au.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(wr).negate(),this.translate(wr.x,wr.y,wr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new vt(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ke("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new gi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){je("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];Xn.setFromBufferAttribute(r),this.morphTargetsRelative?(uc.addVectors(this.boundingBox.min,Xn.min),dc.addVectors(this.boundingBox.max,Xn.max),this.boundingBox.expandByPoint(uc),this.boundingBox.expandByPoint(dc)):(this.boundingBox.expandByPoint(Xn.min),this.boundingBox.expandByPoint(Xn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&je('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new xi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){je("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(e){let i=this.boundingSphere.center;if(Xn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Ea.setFromBufferAttribute(o),this.morphTargetsRelative?(uc.addVectors(Xn.min,Ea.min),dc.addVectors(Xn.max,Ea.max),Xn.expandByPoint(uc),Xn.expandByPoint(dc)):(Xn.expandByPoint(Ea.min),Xn.expandByPoint(Ea.max))}Xn.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)Si.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Si));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)Si.fromBufferAttribute(o,l),c&&(wr.fromBufferAttribute(e,l),Si.add(wr)),s=Math.max(s,i.distanceToSquared(Si))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&je('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){je("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new hn(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],c=[],l=new Uint8Array(i.count);for(let I=0;I<i.count;I++)o[I]=new B,c[I]=new B;let h=new B,u=new B,d=new B,f=new Se,m=new Se,v=new Se,p=new B,g=new B;function y(I,C,L){l[I]=l[C]=l[L]=1,h.fromBufferAttribute(i,I),u.fromBufferAttribute(i,C),d.fromBufferAttribute(i,L),f.fromBufferAttribute(r,I),m.fromBufferAttribute(r,C),v.fromBufferAttribute(r,L),u.sub(h),d.sub(h),m.sub(f),v.sub(f);let V=1/(m.x*v.y-v.x*m.y);isFinite(V)&&(p.copy(u).multiplyScalar(v.y).addScaledVector(d,-m.y).multiplyScalar(V),g.copy(d).multiplyScalar(m.x).addScaledVector(u,-v.x).multiplyScalar(V),o[I].add(p),o[C].add(p),o[L].add(p),c[I].add(g),c[C].add(g),c[L].add(g))}let w=this.groups;w.length===0&&(w=[{start:0,count:e.count}]);for(let I=0,C=w.length;I<C;++I){let L=w[I],V=L.start,U=L.count;for(let N=V,k=Math.min(e.count,V+U);N<k;N+=3)y(e.getX(N+0),e.getX(N+1),e.getX(N+2))}let b=new B,E=new B,S=new B,x=new B;function T(I){S.fromBufferAttribute(s,I),x.copy(S);let C=o[I];b.copy(C),b.sub(S.multiplyScalar(S.dot(C))).normalize(),b.lengthSq()===0&&(Math.abs(x.x)<.9?b.set(1,0,0):b.set(0,1,0),b.crossVectors(x,b).normalize()),E.crossVectors(x,C);let V=E.dot(c[I])<0?-1:1;a.setXYZW(I,b.x,b.y,b.z,V)}for(let I=0,C=i.count;I<C;++I)l[I]&&T(I);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new hn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);let s=new B,r=new B,a=new B,o=new B,c=new B,l=new B,h=new B,u=new B;if(e)for(let d=0,f=e.count;d<f;d+=3){let m=e.getX(d+0),v=e.getX(d+1),p=e.getX(d+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,v),a.fromBufferAttribute(t,p),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(i,m),c.fromBufferAttribute(i,v),l.fromBufferAttribute(i,p),o.add(h),c.add(h),l.add(h),i.setXYZ(m,o.x,o.y,o.z),i.setXYZ(v,c.x,c.y,c.z),i.setXYZ(p,l.x,l.y,l.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Si.fromBufferAttribute(e,t),Si.normalize(),e.setXYZ(t,Si.x,Si.y,Si.z)}toNonIndexed(){function e(o,c){let l=o.array,h=o.itemSize,u=o.normalized,d=new l.constructor(c.length*h),f=0,m=0;for(let v=0,p=c.length;v<p;v++){o.isInterleavedBufferAttribute?f=c[v]*o.data.stride+o.offset:f=c[v]*h;for(let g=0;g<h;g++)d[m++]=l[f++]}return new hn(d,h,u)}if(this.index===null)return Ke("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=e(c,i);t.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,u=l.length;h<u;h++){let d=l[h],f=e(d,i);c.push(f)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let c in i){let l=i[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){let f=l[u];h.push(f.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],u=r[l];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,h=a.length;l<h;l++){let u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Qc=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=ed,this.updateRanges=[],this.version=0,this.uuid=Ji()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Tf(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let i=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Tf(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function Tf(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=Ji()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}var Dn=new B,$a=class n{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s,this._normalizationScale=e!==void 0?nh(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)Dn.fromBufferAttribute(this,t),Dn.applyMatrix4(e),this.setXYZ(t,Dn.x,Dn.y,Dn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Dn.fromBufferAttribute(this,t),Dn.applyNormalMatrix(e),this.setXYZ(t,Dn.x,Dn.y,Dn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Dn.fromBufferAttribute(this,t),Dn.transformDirection(e),this.setXYZ(t,Dn.x,Dn.y,Dn.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){za("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new hn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){za("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Hp(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Vp(e,this.data.array)}},ou=new B,bg=new B,Sg=new st,mi=class{constructor(e=new B(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=ou.subVectors(i,t).cross(bg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let s=e.delta(ou),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Sg.getNormalMatrix(e),s=this.coplanarPoint(ou).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},wg=0,Ci=class extends Ri{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:wg++}),this.uuid=Ji(),this.name="",this.type="Material",this.blending=Kr,this.side=_s,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Du,this.blendDst=Nu,this.blendEquation=$s,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new et(0,0,0),this.blendAlpha=0,this.depthFunc=Nr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Pp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=zc,this.stencilZFail=zc,this.stencilZPass=zc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){Ke(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ke(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new et().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new mi().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Se().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Se().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Gs=class extends Ci{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new et(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Er,Ta=new B,Tr=new B,Ar=new B,Rr=new Se,Aa=new Se,Wp=new Qe,fc=new B,Ra=new B,pc=new B,Af=new Se,cu=new Se,Rf=new Se,kr=class extends vn{constructor(e=new Gs){if(super(),this.isSprite=!0,this.type="Sprite",Er===void 0){Er=new nn;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Qc(t,5);Er.setIndex([0,1,2,0,2,3]),Er.setAttribute("position",new $a(i,3,0,!1)),Er.setAttribute("uv",new $a(i,2,3,!1))}this.geometry=Er,this.material=e,this.center=new Se(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&je('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Tr.setFromMatrixScale(this.matrixWorld),Wp.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Ar.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Tr.multiplyScalar(-Ar.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let a=this.center;mc(fc.set(-.5,-.5,0),Ar,a,Tr,s,r),mc(Ra.set(.5,-.5,0),Ar,a,Tr,s,r),mc(pc.set(.5,.5,0),Ar,a,Tr,s,r),Af.set(0,0),cu.set(1,0),Rf.set(1,1);let o=e.ray.intersectTriangle(fc,Ra,pc,!1,Ta);if(o===null&&(mc(Ra.set(-.5,.5,0),Ar,a,Tr,s,r),cu.set(0,1),o=e.ray.intersectTriangle(fc,pc,Ra,!1,Ta),o===null))return;let c=e.ray.origin.distanceTo(Ta);c<e.near||c>e.far||t.push({distance:c,point:Ta.clone(),uv:Br.getInterpolation(Ta,fc,Ra,pc,Af,cu,Rf,new Se),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};function mc(n,e,t,i,s,r){Rr.subVectors(n,t).addScalar(.5).multiply(i),s!==void 0?(Aa.x=r*Rr.x-s*Rr.y,Aa.y=s*Rr.x+r*Rr.y):Aa.copy(Rr),n.copy(e),n.x+=Aa.x,n.y+=Aa.y,n.applyMatrix4(Wp)}var qi=new B,lu=new B,gc=new B,xc=new B,zr=class{constructor(e=new B,t=new B(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,qi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=qi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(qi.copy(this.origin).addScaledVector(this.direction,t),qi.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){lu.copy(e).add(t).multiplyScalar(.5),gc.copy(t).sub(e).normalize(),xc.copy(this.origin).sub(lu);let r=e.distanceTo(t)*.5,a=-this.direction.dot(gc),o=xc.dot(this.direction),c=-xc.dot(gc),l=xc.lengthSq(),h=Math.abs(1-a*a),u,d,f,m;if(h>0)if(u=a*c-o,d=a*o-c,m=r*h,u>=0)if(d>=-m)if(d<=m){let v=1/h;u*=v,d*=v,f=u*(u+a*d+2*o)+d*(a*u+d+2*c)+l}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;else d<=-m?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l):d<=m?(u=0,d=Math.min(Math.max(-r,-c),r),f=d*(d+2*c)+l):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(lu).addScaledVector(gc,d),f}intersectSphere(e,t){if(e.radius<0)return null;qi.subVectors(e.center,this.origin);let i=qi.dot(this.direction),s=qi.dot(qi)-i*i,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,c=i+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(i=(e.min.x-d.x)*l,s=(e.max.x-d.x)*l):(i=(e.max.x-d.x)*l,s=(e.min.x-d.x)*l),h>=0?(r=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-d.z)*u,c=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,c=(e.min.z-d.z)*u),i>c||o>s)||((o>i||i!==i)&&(i=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,qi)!==null}intersectTriangle(e,t,i,s,r){let a=this.origin,o=this.direction,c=o.x,l=o.y,h=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,m=t.x-a.x,v=t.y-a.y,p=t.z-a.z,g=i.x-a.x,y=i.y-a.y,w=i.z-a.z,b=Math.abs(c),E=Math.abs(l),S=Math.abs(h),x,T,I,C,L,V,U,N,k,Y,W,O;if(b>=E&&b>=S?(I=c,V=u,k=m,O=g,c>=0?(x=l,T=h,C=d,L=f,U=v,N=p,Y=y,W=w):(x=h,T=l,C=f,L=d,U=p,N=v,Y=w,W=y)):E>=S?(I=l,V=d,k=v,O=y,l>=0?(x=h,T=c,C=f,L=u,U=p,N=m,Y=w,W=g):(x=c,T=h,C=u,L=f,U=m,N=p,Y=g,W=w)):(I=h,V=f,k=p,O=w,h>=0?(x=c,T=l,C=u,L=d,U=m,N=v,Y=g,W=y):(x=l,T=c,C=d,L=u,U=v,N=m,Y=y,W=g)),I===0)return null;let q=x/I,j=T/I,ue=1/I,Me=C-q*V,Fe=L-j*V,K=U-q*k,ce=N-j*k,me=Y-q*O,Ue=W-j*O,we=me*ce-Ue*K,He=Me*Ue-Fe*me,St=K*Fe-ce*Me;if(s){if(we<0||He<0||St<0)return null}else if((we<0||He<0||St<0)&&(we>0||He>0||St>0))return null;let ze=we+He+St;if(ze===0)return null;let qe=ue*(we*V+He*k+St*O);return(ze>0?qe<0:qe>0)?null:this.at(qe/ze,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},us=class extends Ci{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new et(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new zn,this.combine=Uu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Cf=new Qe,Bs=new zr,_c=new xi,If=new B,vc=new B,yc=new B,Mc=new B,Pf=new B,Lf=new B,Df=new B,bc=new Se,Sc=new Se,wc=new Se,hu=new yt,Ec=new yt,Nf=new B,Tc=new B,at=class extends vn{constructor(e=new nn,t=new us){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,i){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],o=s.morphTargetsRelative;i.fromBufferAttribute(r,t);let c=this.morphTargetInfluences;if(a&&c){Ec.setScalar(0);for(let l=0,h=a.length;l<h;l++){let u=c[l];u!==0&&(hu.fromBufferAttribute(a[l],t),o?Ec.addScaledVector(hu,u):Ec.addScaledVector(hu.sub(i),u))}i.add(Ec)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),_c.copy(i.boundingSphere),_c.applyMatrix4(r),Bs.copy(e.ray).recast(e.near),!(_c.containsPoint(Bs.origin)===!1&&(Bs.intersectSphere(_c,If)===null||Bs.origin.distanceToSquared(If)>(e.far-e.near)**2))&&(Cf.copy(r).invert(),Bs.copy(e.ray).applyMatrix4(Cf),!(i.boundingBox!==null&&Bs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Bs)))}_computeIntersections(e,t,i){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,v=d.length;m<v;m++){let p=d[m],g=a[p.materialIndex],y=Math.max(p.start,f.start),w=Math.min(o.count,Math.min(p.start+p.count,f.start+f.count));for(let b=y,E=w;b<E;b+=3){let S=o.getX(b),x=o.getX(b+1),T=o.getX(b+2);s=Ac(this,g,e,i,l,h,u,S,x,T),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let m=Math.max(0,f.start),v=Math.min(o.count,f.start+f.count);for(let p=m,g=v;p<g;p+=3){let y=o.getX(p),w=o.getX(p+1),b=o.getX(p+2);s=Ac(this,a,e,i,l,h,u,y,w,b),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let m=0,v=d.length;m<v;m++){let p=d[m],g=a[p.materialIndex],y=Math.max(p.start,f.start),w=Math.min(c.count,Math.min(p.start+p.count,f.start+f.count));for(let b=y,E=w;b<E;b+=3){let S=b,x=b+1,T=b+2;s=Ac(this,g,e,i,l,h,u,S,x,T),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let m=Math.max(0,f.start),v=Math.min(c.count,f.start+f.count);for(let p=m,g=v;p<g;p+=3){let y=p,w=p+1,b=p+2;s=Ac(this,a,e,i,l,h,u,y,w,b),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}};function Eg(n,e,t,i,s,r,a,o){let c;if(e.side===Nn?c=i.intersectTriangle(a,r,s,!0,o):c=i.intersectTriangle(s,r,a,e.side===_s,o),c===null)return null;Tc.copy(o),Tc.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(Tc);return l<t.near||l>t.far?null:{distance:l,point:Tc.clone(),object:n}}function Ac(n,e,t,i,s,r,a,o,c,l){n.getVertexAttribute("position",o,vc),n.getVertexAttribute("position",c,yc),n.getVertexAttribute("position",l,Mc);let h=Eg(n,e,t,i,vc,yc,Mc,Nf);if(h){let u=new B;Br.getBarycoord(Nf,vc,yc,Mc,u),s&&(n.getVertexAttribute("uv",o,bc),n.getVertexAttribute("uv",c,Sc),n.getVertexAttribute("uv",l,wc),h.uv=new Se().addScaledVector(bc,u.x).addScaledVector(Sc,u.y).addScaledVector(wc,u.z)),r&&(n.getVertexAttribute("uv1",o,bc),n.getVertexAttribute("uv1",c,Sc),n.getVertexAttribute("uv1",l,wc),h.uv1=new Se().addScaledVector(bc,u.x).addScaledVector(Sc,u.y).addScaledVector(wc,u.z)),a&&(n.getVertexAttribute("normal",o,Pf),n.getVertexAttribute("normal",c,Lf),n.getVertexAttribute("normal",l,Df),h.normal=new B().addScaledVector(Pf,u.x).addScaledVector(Lf,u.y).addScaledVector(Df,u.z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:c,c:l,normal:new B,materialIndex:0};Br.getNormal(vc,yc,Mc,d.normal),h.face=d,h.barycoord=u}return h}var Ca=new yt,Uf=new yt,Ff=new yt,Of=new yt,Ia=new yt,Rc=new B,uu=new xi,Bf=new Qe,du=new zr,Ja=class extends at{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=xu,this.bindMatrix=new Qe,this.bindMatrixInverse=new Qe,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new gi),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,Rc),this.boundingBox.expandByPoint(Rc)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new xi),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,Rc),this.boundingSphere.expandByPoint(Rc)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let i=this.material,s=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),uu.copy(this.boundingSphere),uu.applyMatrix4(s),e.ray.intersectsSphere(uu)!==!1&&(Bf.copy(s).invert(),du.copy(e.ray).applyMatrix4(Bf),!(this.boundingBox!==null&&du.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,du)))}getVertexAttribute(e,t,i){return super.getVertexAttribute(e,t,i),e==="position"?this.applyBoneTransform(t,i):(e==="normal"||e==="tangent")&&(Ia.set(i.x,i.y,i.z,0),this.applyBoneTransform(t,Ia),i.x=Ia.x,i.y=Ia.y,i.z=Ia.z),i}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new yt,t=this.geometry.attributes.skinWeight;for(let i=0,s=t.count;i<s;i++){e.fromBufferAttribute(t,i);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(i,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===xu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Ap?this.bindMatrixInverse.copy(this.bindMatrix).invert():Ke("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let i=this.skeleton,s=this.geometry;Uf.fromBufferAttribute(s.attributes.skinIndex,e),Ff.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(Ca.copy(t),t.set(0,0,0,0)):(Ca.set(t.x,t.y,t.z,1),t.set(0,0,0)),Ca.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=Ff.getComponent(r);if(a!==0){let o=Uf.getComponent(r);Of.copy(Ca).applyMatrix4(i.boneInverses[o]).applyMatrix4(i.bones[o].matrixWorld),t.addScaledVector(Of,a)}}return t.isVector4&&(t.w=Ca.w),t.applyMatrix4(this.bindMatrixInverse)}},Hr=class extends vn{constructor(){super(),this.isBone=!0,this.type="Bone"}},Ii=class extends Tn{constructor(e=null,t=1,i=1,s,r,a,o,c,l=Wt,h=Wt,u,d){super(null,a,o,c,l,h,s,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},kf=new Qe,Tg=new Qe,Ka=class n{constructor(e=[],t=[]){this.uuid=Ji(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Ke("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,s=this.bones.length;i<s;i++)this.boneInverses.push(new Qe)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let i=new Qe;this.bones[e]&&i.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&i.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let e=this.bones,t=this.boneInverses,i=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let o=e[r]?e[r].matrixWorld:Tg;kf.multiplyMatrices(o,t[r]),kf.toArray(i,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new n(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let i=new Ii(t,e,e,$n,Un);return i.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=i,this}getBoneByName(e){for(let t=0,i=this.bones.length;t<i;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let i=0,s=e.bones.length;i<s;i++){let r=e.bones[i],a=t[r];a===void 0&&(Ke("Skeleton: No bone found with UUID:",r),a=new Hr),this.bones.push(a),this.boneInverses.push(new Qe().fromArray(e.boneInverses[i]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,i=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let a=t[s];e.bones.push(a.uuid);let o=i[s];e.boneInverses.push(o.toArray())}return e}},ds=class extends hn{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Cr=new Qe,zf=new Qe,Cc=[],Hf=new gi,Ag=new Qe,Pa=new at,La=new xi,ja=class extends at{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ds(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Ag)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new gi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Cr),Hf.copy(e.boundingBox).applyMatrix4(Cr),this.boundingBox.union(Hf)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new xi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Cr),La.copy(e.boundingSphere).applyMatrix4(Cr),this.boundingSphere.union(La)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=e*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(Pa.geometry=this.geometry,Pa.material=this.material,Pa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),La.copy(this.boundingSphere),La.applyMatrix4(i),e.ray.intersectsSphere(La)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Cr),zf.multiplyMatrices(i,Cr),Pa.matrixWorld=zf,Pa.raycast(e,Cc);for(let a=0,o=Cc.length;a<o;a++){let c=Cc[a];c.instanceId=r,c.object=this,t.push(c)}Cc.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new ds(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Ii(new Float32Array(s*this.count),s,this.count,Qr,Un));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<i.length;l++)a+=i[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=s*e;return r[c]=o,r.set(i,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},ks=new xi,Rg=new Se(.5,.5),Ic=new B,fs=class{constructor(e=new mi,t=new mi,i=new mi,s=new mi,r=new mi,a=new mi){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Qn,i=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],c=r[2],l=r[3],h=r[4],u=r[5],d=r[6],f=r[7],m=r[8],v=r[9],p=r[10],g=r[11],y=r[12],w=r[13],b=r[14],E=r[15];if(s[0].setComponents(l-a,f-h,g-m,E-y).normalize(),s[1].setComponents(l+a,f+h,g+m,E+y).normalize(),s[2].setComponents(l+o,f+u,g+v,E+w).normalize(),s[3].setComponents(l-o,f-u,g-v,E-w).normalize(),i)s[4].setComponents(c,d,p,b).normalize(),s[5].setComponents(l-c,f-d,g-p,E-b).normalize();else if(s[4].setComponents(l-c,f-d,g-p,E-b).normalize(),t===Qn)s[5].setComponents(l+c,f+d,g+p,E+b).normalize();else if(t===Ur)s[5].setComponents(c,d,p,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ks.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ks.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ks)}intersectsSprite(e){ks.center.set(0,0,0);let t=Rg.distanceTo(e.center);return ks.radius=.7071067811865476+t,ks.applyMatrix4(e.matrixWorld),this.intersectsSphere(ks)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(Ic.x=s.normal.x>0?e.max.x:e.min.x,Ic.y=s.normal.y>0?e.max.y:e.min.y,Ic.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Ic)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Vf=new Qe,el=class n{constructor(){this.coordinateSystem=Qn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Vf.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new fs),i[s].setFromProjectionMatrix(Vf,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new fs),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new n().copy(this)}};var tl=class extends Ci{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new et(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Gf=new Qe,bu=new zr,Pc=new xi,Lc=new B,Qa=class extends vn{constructor(e=new nn,t=new tl){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Pc.copy(i.boundingSphere),Pc.applyMatrix4(s),Pc.radius+=r,e.ray.intersectsSphere(Pc)===!1)return;Gf.copy(s).invert(),bu.copy(e.ray).applyMatrix4(Gf);let o=r/s.getMaxScaleOnAxis(),c=o*o,l=i.index,u=i.attributes.position;if(l!==null){let d=Math.max(0,a.start),f=Math.min(l.count,a.start+a.count);for(let m=d,v=f;m<v;m++){let p=l.getX(m);Lc.fromBufferAttribute(u,p),Wf(Lc,p,c,s,e,t,this)}}else{let d=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let m=d,v=f;m<v;m++)Lc.fromBufferAttribute(u,m),Wf(Lc,m,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Wf(n,e,t,i,s,r,a){let o=bu.distanceSqToPoint(n);if(o<t){let c=new B;bu.closestPointToPoint(n,c),c.applyMatrix4(i);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var eo=class extends Tn{constructor(e,t){super({width:e,height:t}),this.isFramebufferTexture=!0,this.magFilter=Wt,this.minFilter=Wt,this.generateMipmaps=!1,this.needsUpdate=!0}copy(e){return super.copy(e),this.source=new Vs(Object.assign({},e.image)),this}};var to=class extends Tn{constructor(e=[],t=$i,i,s,r,a,o,c,l,h){super(e,t,i,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Pi=class extends Tn{constructor(e,t,i,s,r,a,o,c,l){super(e,t,i,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Zi=class extends Tn{constructor(e,t,i=_i,s,r,a,o=Wt,c=Wt,l,h=Ai,u=1){if(h!==Ai&&h!==Ni)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,s,r,a,o,c,h,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Vs(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},no=class extends Zi{constructor(e,t=_i,i=$i,s,r,a=Wt,o=Wt,c,l=Ai){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,i,s,r,a,o,c,l),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},io=class extends Tn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},ei=class n extends nn{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],u=[],d=0,f=0;m("z","y","x",-1,-1,i,t,e,a,r,0),m("z","y","x",1,-1,i,t,-e,a,r,1),m("x","z","y",1,1,e,i,t,s,a,2),m("x","z","y",1,-1,e,i,-t,s,a,3),m("x","y","z",1,-1,e,t,i,s,r,4),m("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new vt(l,3)),this.setAttribute("normal",new vt(h,3)),this.setAttribute("uv",new vt(u,2));function m(v,p,g,y,w,b,E,S,x,T,I){let C=b/x,L=E/T,V=b/2,U=E/2,N=S/2,k=x+1,Y=T+1,W=0,O=0,q=new B;for(let j=0;j<Y;j++){let ue=j*L-U;for(let Me=0;Me<k;Me++){let Fe=Me*C-V;q[v]=Fe*y,q[p]=ue*w,q[g]=N,l.push(q.x,q.y,q.z),q[v]=0,q[p]=0,q[g]=S>0?1:-1,h.push(q.x,q.y,q.z),u.push(Me/x),u.push(1-j/T),W+=1}}for(let j=0;j<T;j++)for(let ue=0;ue<x;ue++){let Me=d+ue+k*j,Fe=d+ue+k*(j+1),K=d+(ue+1)+k*(j+1),ce=d+(ue+1)+k*j;c.push(Me,Fe,ce),c.push(Fe,K,ce),O+=6}o.addGroup(f,O,I),f+=O,d+=W}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Li=class n extends nn{constructor(e=1,t=1,i=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],m=0,v=[],p=i/2,g=0;y(),a===!1&&(e>0&&w(!0),t>0&&w(!1)),this.setIndex(h),this.setAttribute("position",new vt(u,3)),this.setAttribute("normal",new vt(d,3)),this.setAttribute("uv",new vt(f,2));function y(){let b=new B,E=new B,S=0,x=(t-e)/i;for(let T=0;T<=r;T++){let I=[],C=T/r,L=C*(t-e)+e;for(let V=0;V<=s;V++){let U=V/s,N=U*c+o,k=Math.sin(N),Y=Math.cos(N);E.x=L*k,E.y=-C*i+p,E.z=L*Y,u.push(E.x,E.y,E.z),b.set(k,x,Y).normalize(),d.push(b.x,b.y,b.z),f.push(U,1-C),I.push(m++)}v.push(I)}for(let T=0;T<s;T++)for(let I=0;I<r;I++){let C=v[I][T],L=v[I+1][T],V=v[I+1][T+1],U=v[I][T+1];(e>0||I!==0)&&(h.push(C,L,U),S+=3),(t>0||I!==r-1)&&(h.push(L,V,U),S+=3)}l.addGroup(g,S,0),g+=S}function w(b){let E=m,S=new Se,x=new B,T=0,I=b===!0?e:t,C=b===!0?1:-1;for(let V=1;V<=s;V++)u.push(0,p*C,0),d.push(0,C,0),f.push(.5,.5),m++;let L=m;for(let V=0;V<=s;V++){let N=V/s*c+o,k=Math.cos(N),Y=Math.sin(N);x.x=I*Y,x.y=p*C,x.z=I*k,u.push(x.x,x.y,x.z),d.push(0,C,0),S.x=k*.5+.5,S.y=Y*.5*C+.5,f.push(S.x,S.y),m++}for(let V=0;V<s;V++){let U=E+V,N=L+V;b===!0?h.push(N,N+1,U):h.push(N+1,N,U),T+=3}l.addGroup(g,T,b===!0?1:2),g+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Yn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ke("Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),s=0,r=i.length,a;t?a=t:a=e*i[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=i[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,i[s]===a)return s/(r-1);let h=i[s],d=i[s+1]-h,f=(a-h)/d;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),c=t||(a.isVector2?new Se:new B);return c.copy(o).sub(a).normalize(),c}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new B,s=[],r=[],a=[],o=new B,c=new Qe;for(let f=0;f<=e;f++){let m=f/e;s[f]=this.getTangentAt(m,new B)}r[0]=new B,a[0]=new B;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=l&&(l=h,i.set(1,0,0)),u<=l&&(l=u,i.set(0,1,0)),d<=l&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(ut(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(o,m))}a[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(ut(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(f=-f);for(let m=1;m<=e;m++)r[m].applyMatrix4(c.makeRotationAxis(s[m],f*m)),a[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Vr=class extends Yn{constructor(e=0,t=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(e,t=new Se){let i=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=c-this.aX,f=l-this.aY;c=d*h-f*u+this.aX,l=d*u+f*h+this.aY}return i.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},nl=class extends Vr{constructor(e,t,i,s,r,a){super(e,t,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function nd(){let n=0,e=0,t=0,i=0;function s(r,a,o,c){n=r,e=o,t=-3*r+3*a-2*o-c,i=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,h,u){let d=(a-r)/l-(o-r)/(l+h)+(o-a)/h,f=(o-a)/h-(c-a)/(h+u)+(c-o)/u;d*=h,f*=h,s(a,o,d,f)},calc:function(r){let a=r*r,o=a*r;return n+e*r+t*a+i*o}}}var Xf=new B,qf=new B,fu=new nd,pu=new nd,mu=new nd,il=class extends Yn{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new B){let i=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,h;this.closed||o>0?l=s[(o-1)%r]:(qf.subVectors(s[0],s[1]).add(s[0]),l=qf);let u=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Xf.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Xf),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,m=Math.pow(l.distanceToSquared(u),f),v=Math.pow(u.distanceToSquared(d),f),p=Math.pow(d.distanceToSquared(h),f);v<1e-4&&(v=1),m<1e-4&&(m=v),p<1e-4&&(p=v),fu.initNonuniformCatmullRom(l.x,u.x,d.x,h.x,m,v,p),pu.initNonuniformCatmullRom(l.y,u.y,d.y,h.y,m,v,p),mu.initNonuniformCatmullRom(l.z,u.z,d.z,h.z,m,v,p)}else this.curveType==="catmullrom"&&(fu.initCatmullRom(l.x,u.x,d.x,h.x,this.tension),pu.initCatmullRom(l.y,u.y,d.y,h.y,this.tension),mu.initCatmullRom(l.z,u.z,d.z,h.z,this.tension));return i.set(fu.calc(c),pu.calc(c),mu.calc(c)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new B().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Yf(n,e,t,i,s){let r=(i-e)*.5,a=(s-t)*.5,o=n*n,c=n*o;return(2*t-2*i+r+a)*c+(-3*t+3*i-2*r-a)*o+r*n+t}function Cg(n,e){let t=1-n;return t*t*e}function Ig(n,e){return 2*(1-n)*n*e}function Pg(n,e){return n*n*e}function Na(n,e,t,i){return Cg(n,e)+Ig(n,t)+Pg(n,i)}function Lg(n,e){let t=1-n;return t*t*t*e}function Dg(n,e){let t=1-n;return 3*t*t*n*e}function Ng(n,e){return 3*(1-n)*n*n*e}function Ug(n,e){return n*n*n*e}function Ua(n,e,t,i,s){return Lg(n,e)+Dg(n,t)+Ng(n,i)+Ug(n,s)}var so=class extends Yn{constructor(e=new Se,t=new Se,i=new Se,s=new Se){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new Se){let i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Ua(e,s.x,r.x,a.x,o.x),Ua(e,s.y,r.y,a.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Gr=class extends Yn{constructor(e=new B,t=new B,i=new B,s=new B){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new B){let i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Ua(e,s.x,r.x,a.x,o.x),Ua(e,s.y,r.y,a.y,o.y),Ua(e,s.z,r.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ro=class extends Yn{constructor(e=new Se,t=new Se){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Se){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Se){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ws=class extends Yn{constructor(e=new B,t=new B){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new B){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new B){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ao=class extends Yn{constructor(e=new Se,t=new Se,i=new Se){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new Se){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(Na(e,s.x,r.x,a.x),Na(e,s.y,r.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},oo=class extends Yn{constructor(e=new B,t=new B,i=new B){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new B){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(Na(e,s.x,r.x,a.x),Na(e,s.y,r.y,a.y),Na(e,s.z,r.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},co=class extends Yn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Se){let i=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],l=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return i.set(Yf(o,c.x,l.x,h.x,u.x),Yf(o,c.y,l.y,h.y,u.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new Se().fromArray(s))}return this}},sl=Object.freeze({__proto__:null,ArcCurve:nl,CatmullRomCurve3:il,CubicBezierCurve:so,CubicBezierCurve3:Gr,EllipseCurve:Vr,LineCurve:ro,LineCurve3:Ws,QuadraticBezierCurve:ao,QuadraticBezierCurve3:oo,SplineCurve:co}),Wr=class extends Yn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new sl[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let a=s[r]-i,o=this.curves[r],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,c=a.getPoints(o);for(let l=0;l<c.length;l++){let h=c[l];i&&i.equals(h)||(t.push(h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(new sl[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},lo=class extends Wr{constructor(e){super(),this.type="Path",this.currentPoint=new Se,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new ro(this.currentPoint.clone(),new Se(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){let r=new ao(this.currentPoint.clone(),new Se(e,t),new Se(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,a){let o=new so(this.currentPoint.clone(),new Se(e,t),new Se(i,s),new Se(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new co(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,a){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+o,t+c,i,s,r,a),this}absarc(e,t,i,s,r,a){return this.absellipse(e,t,i,i,s,r,a),this}ellipse(e,t,i,s,r,a,o,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,i,s,r,a,o,c),this}absellipse(e,t,i,s,r,a,o,c){let l=new Vr(e,t,i,s,r,a,o,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Xr=class extends lo{constructor(e){super(e),this.uuid=Ji(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(new lo().fromJSON(s))}return this}};function Fg(n,e,t=2){let i=e&&e.length,s=i?e[0]*t:n.length,r=Xp(n,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,c,l;if(i&&(r=Hg(n,e,r,t)),n.length>80*t){o=n[0],c=n[1];let h=o,u=c;for(let d=t;d<s;d+=t){let f=n[d],m=n[d+1];f<o&&(o=f),m<c&&(c=m),f>h&&(h=f),m>u&&(u=m)}l=Math.max(h-o,u-c),l=l!==0?32767/l:0}return ho(r,a,t,o,c,l,0),a}function Xp(n,e,t,i,s){let r;if(s===jg(n,e,t,i)>0)for(let a=e;a<t;a+=i)r=Zf(a/i|0,n[a],n[a+1],r);else for(let a=t-i;a>=e;a-=i)r=Zf(a/i|0,n[a],n[a+1],r);return r&&qr(r,r.next)&&(fo(r),r=r.next),r}function Xs(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(qr(t,t.next)||$t(t.prev,t,t.next)===0)){if(fo(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function ho(n,e,t,i,s,r,a){if(!n)return;!a&&r&&qg(n,i,s,r);let o=n;for(;n.prev!==n.next;){let c=n.prev,l=n.next;if(r?Bg(n,i,s,r):Og(n)){e.push(c.i,n.i,l.i),fo(n),n=l.next,o=l.next;continue}if(n=l,n===o){a?a===1?(n=kg(Xs(n),e),ho(n,e,t,i,s,r,2)):a===2&&zg(n,e,t,i,s,r):ho(Xs(n),e,t,i,s,r,1);break}}}function Og(n){let e=n.prev,t=n,i=n.next;if($t(e,t,i)>=0)return!1;let s=e.x,r=t.x,a=i.x,o=e.y,c=t.y,l=i.y,h=Math.min(s,r,a),u=Math.min(o,c,l),d=Math.max(s,r,a),f=Math.max(o,c,l),m=i.next;for(;m!==e;){if(m.x>=h&&m.x<=d&&m.y>=u&&m.y<=f&&Da(s,o,r,c,a,l,m.x,m.y)&&$t(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Bg(n,e,t,i){let s=n.prev,r=n,a=n.next;if($t(s,r,a)>=0)return!1;let o=s.x,c=r.x,l=a.x,h=s.y,u=r.y,d=a.y,f=Math.min(o,c,l),m=Math.min(h,u,d),v=Math.max(o,c,l),p=Math.max(h,u,d),g=Su(f,m,e,t,i),y=Su(v,p,e,t,i),w=n.prevZ,b=n.nextZ;for(;w&&w.z>=g&&b&&b.z<=y;){if(w.x>=f&&w.x<=v&&w.y>=m&&w.y<=p&&w!==s&&w!==a&&Da(o,h,c,u,l,d,w.x,w.y)&&$t(w.prev,w,w.next)>=0||(w=w.prevZ,b.x>=f&&b.x<=v&&b.y>=m&&b.y<=p&&b!==s&&b!==a&&Da(o,h,c,u,l,d,b.x,b.y)&&$t(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;w&&w.z>=g;){if(w.x>=f&&w.x<=v&&w.y>=m&&w.y<=p&&w!==s&&w!==a&&Da(o,h,c,u,l,d,w.x,w.y)&&$t(w.prev,w,w.next)>=0)return!1;w=w.prevZ}for(;b&&b.z<=y;){if(b.x>=f&&b.x<=v&&b.y>=m&&b.y<=p&&b!==s&&b!==a&&Da(o,h,c,u,l,d,b.x,b.y)&&$t(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function kg(n,e){let t=n;do{let i=t.prev,s=t.next.next;!qr(i,s)&&Yp(i,t,t.next,s)&&uo(i,s)&&uo(s,i)&&(e.push(i.i,t.i,s.i),fo(t),fo(t.next),t=n=s),t=t.next}while(t!==n);return Xs(t)}function zg(n,e,t,i,s,r){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&$g(a,o)){let c=Zp(a,o);a=Xs(a,a.next),c=Xs(c,c.next),ho(a,e,t,i,s,r,0),ho(c,e,t,i,s,r,0);return}o=o.next}a=a.next}while(a!==n)}function Hg(n,e,t,i){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*i,c=r<a-1?e[r+1]*i:n.length,l=Xp(n,o,c,i,!1);l===l.next&&(l.steiner=!0),s.push(Zg(l))}s.sort(Vg);for(let r=0;r<s.length;r++)t=Gg(s[r],t);return t}function Vg(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=i-s}return t}function Gg(n,e){let t=Wg(n,e);if(!t)return e;let i=Zp(t,n);return Xs(i,i.next),Xs(t,t.next)}function Wg(n,e){let t=e,i=n.x,s=n.y,r=-1/0,a;if(qr(n,t))return t;do{if(qr(n,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=i&&u>r&&(r=u,a=t.x<t.next.x?t:t.next,u===i))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,c=a.x,l=a.y,h=1/0;t=a;do{if(i>=t.x&&t.x>=c&&i!==t.x&&qp(s<l?i:r,s,c,l,s<l?r:i,s,t.x,t.y)){let u=Math.abs(s-t.y)/(i-t.x);uo(t,n)&&(u<h||u===h&&(t.x>a.x||t.x===a.x&&Xg(a,t)))&&(a=t,h=u)}t=t.next}while(t!==o);return a}function Xg(n,e){return $t(n.prev,n,e.prev)<0&&$t(e.next,n,n.next)<0}function qg(n,e,t,i){let s=n;do s.z===0&&(s.z=Su(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,Yg(s)}function Yg(n){let e,t=1;do{let i=n,s;n=null;let r=null;for(e=0;i;){e++;let a=i,o=0;for(let l=0;l<t&&(o++,a=a.nextZ,!!a);l++);let c=t;for(;o>0||c>0&&a;)o!==0&&(c===0||!a||i.z<=a.z)?(s=i,i=i.nextZ,o--):(s=a,a=a.nextZ,c--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=a}r.nextZ=null,t*=2}while(e>1);return n}function Su(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function Zg(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function qp(n,e,t,i,s,r,a,o){return(s-a)*(e-o)>=(n-a)*(r-o)&&(n-a)*(i-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(i-o)}function Da(n,e,t,i,s,r,a,o){return!(n===a&&e===o)&&qp(n,e,t,i,s,r,a,o)}function $g(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!Jg(n,e)&&(uo(n,e)&&uo(e,n)&&Kg(n,e)&&($t(n.prev,n,e.prev)||$t(n,e.prev,e))||qr(n,e)&&$t(n.prev,n,n.next)>0&&$t(e.prev,e,e.next)>0)}function $t(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function qr(n,e){return n.x===e.x&&n.y===e.y}function Yp(n,e,t,i){let s=Nc($t(n,e,t)),r=Nc($t(n,e,i)),a=Nc($t(t,i,n)),o=Nc($t(t,i,e));return!!(s!==r&&a!==o||s===0&&Dc(n,t,e)||r===0&&Dc(n,i,e)||a===0&&Dc(t,n,i)||o===0&&Dc(t,e,i))}function Dc(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function Nc(n){return n>0?1:n<0?-1:0}function Jg(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&Yp(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function uo(n,e){return $t(n.prev,n,n.next)<0?$t(n,e,n.next)>=0&&$t(n,n.prev,e)>=0:$t(n,e,n.prev)<0||$t(n,n.next,e)<0}function Kg(n,e){let t=n,i=!1,s=(n.x+e.x)/2,r=(n.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function Zp(n,e){let t=wu(n.i,n.x,n.y),i=wu(e.i,e.x,e.y),s=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function Zf(n,e,t,i){let s=wu(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function fo(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function wu(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function jg(n,e,t,i){let s=0;for(let r=e,a=t-i;r<t;r+=i)s+=(n[a]-n[r])*(n[r+1]+n[a+1]),a=r;return s}var Eu=class{static triangulate(e,t,i=2){return Fg(e,t,i)}},zs=class n{static area(e){let t=e.length,i=0;for(let s=t-1,r=0;r<t;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],s=[],r=[];$f(e),Jf(i,e);let a=e.length;t.forEach($f);for(let c=0;c<t.length;c++)s.push(a),a+=t[c].length,Jf(i,t[c]);let o=Eu.triangulate(i,s);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}};function $f(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function Jf(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var po=class n extends nn{constructor(e=new Xr([new Se(.5,.5),new Se(-.5,.5),new Se(-.5,-.5),new Se(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,s=[],r=[];for(let o=0,c=e.length;o<c;o++){let l=e[o];a(l)}this.setAttribute("position",new vt(s,3)),this.setAttribute("uv",new vt(r,2)),this.computeVertexNormals();function a(o){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:f-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,p=t.bevelSegments!==void 0?t.bevelSegments:3,g=t.extrudePath,y=t.UVGenerator!==void 0?t.UVGenerator:Qg,w,b=!1,E,S,x,T;if(g){w=g.getSpacedPoints(h),b=!0,d=!1;let he=g.isCatmullRomCurve3?g.closed:!1;E=g.computeFrenetFrames(h,he),S=new B,x=new B,T=new B}d||(p=0,f=0,m=0,v=0);let I=o.extractPoints(l),C=I.shape,L=I.holes;!zs.isClockWise(C)&&(C=C.reverse());for(let he=0,be=L.length;he<be;he++){let ge=L[he];zs.isClockWise(ge)&&(L[he]=ge.reverse())}function U(he){let ge=10000000000000001e-36,_e=he[0];for(let Ee=1;Ee<=he.length;Ee++){let Je=Ee%he.length,Pe=he[Je],ot=Pe.x-_e.x,it=Pe.y-_e.y,_t=ot*ot+it*it,G=Math.max(Math.abs(Pe.x),Math.abs(Pe.y),Math.abs(_e.x),Math.abs(_e.y)),zt=ge*G*G;if(_t<=zt){he.splice(Je,1),Ee--;continue}_e=Pe}}U(C),L.forEach(U);let N=L.length,k=C;for(let he=0;he<N;he++){let be=L[he];C=C.concat(be)}function Y(he,be,ge){return be||je("ExtrudeGeometry: vec does not exist"),he.clone().addScaledVector(be,ge)}let W=C.length;function O(he,be,ge){let _e,Ee,Je,Pe=he.x-be.x,ot=he.y-be.y,it=ge.x-he.x,_t=ge.y-he.y,G=Pe*Pe+ot*ot,zt=Pe*_t-ot*it;if(Math.abs(zt)>Number.EPSILON){let ct=Math.sqrt(G),Lt=Math.sqrt(it*it+_t*_t),Te=be.x-ot/ct,Rt=be.y+Pe/ct,D=ge.x-_t/Lt,F=ge.y+it/Lt,M=((D-Te)*_t-(F-Rt)*it)/(Pe*_t-ot*it);_e=Te+Pe*M-he.x,Ee=Rt+ot*M-he.y;let _=_e*_e+Ee*Ee;if(_<=2)return new Se(_e,Ee);Je=Math.sqrt(_/2)}else{let ct=!1;Pe>Number.EPSILON?it>Number.EPSILON&&(ct=!0):Pe<-Number.EPSILON?it<-Number.EPSILON&&(ct=!0):Math.sign(ot)===Math.sign(_t)&&(ct=!0),ct?(_e=-ot,Ee=Pe,Je=Math.sqrt(G)):(_e=Pe,Ee=ot,Je=Math.sqrt(G/2))}return new Se(_e/Je,Ee/Je)}let q=[];for(let he=0,be=k.length,ge=be-1,_e=he+1;he<be;he++,ge++,_e++)ge===be&&(ge=0),_e===be&&(_e=0),q[he]=O(k[he],k[ge],k[_e]);let j=[],ue,Me=q.concat();for(let he=0,be=N;he<be;he++){let ge=L[he];ue=[];for(let _e=0,Ee=ge.length,Je=Ee-1,Pe=_e+1;_e<Ee;_e++,Je++,Pe++)Je===Ee&&(Je=0),Pe===Ee&&(Pe=0),ue[_e]=O(ge[_e],ge[Je],ge[Pe]);j.push(ue),Me=Me.concat(ue)}let Fe;if(p===0)Fe=zs.triangulateShape(k,L);else{let he=[],be=[];for(let ge=0;ge<p;ge++){let _e=ge/p,Ee=f*Math.cos(_e*Math.PI/2),Je=m*Math.sin(_e*Math.PI/2)+v;for(let Pe=0,ot=k.length;Pe<ot;Pe++){let it=Y(k[Pe],q[Pe],Je);He(it.x,it.y,-Ee),_e===0&&he.push(it)}for(let Pe=0,ot=N;Pe<ot;Pe++){let it=L[Pe];ue=j[Pe];let _t=[];for(let G=0,zt=it.length;G<zt;G++){let ct=Y(it[G],ue[G],Je);He(ct.x,ct.y,-Ee),_e===0&&_t.push(ct)}_e===0&&be.push(_t)}}Fe=zs.triangulateShape(he,be)}let K=Fe.length,ce=m+v;for(let he=0;he<W;he++){let be=d?Y(C[he],Me[he],ce):C[he];b?(x.copy(E.normals[0]).multiplyScalar(be.x),S.copy(E.binormals[0]).multiplyScalar(be.y),T.copy(w[0]).add(x).add(S),He(T.x,T.y,T.z)):He(be.x,be.y,0)}for(let he=1;he<=h;he++)for(let be=0;be<W;be++){let ge=d?Y(C[be],Me[be],ce):C[be];b?(x.copy(E.normals[he]).multiplyScalar(ge.x),S.copy(E.binormals[he]).multiplyScalar(ge.y),T.copy(w[he]).add(x).add(S),He(T.x,T.y,T.z)):He(ge.x,ge.y,u/h*he)}for(let he=p-1;he>=0;he--){let be=he/p,ge=f*Math.cos(be*Math.PI/2),_e=m*Math.sin(be*Math.PI/2)+v;for(let Ee=0,Je=k.length;Ee<Je;Ee++){let Pe=Y(k[Ee],q[Ee],_e);He(Pe.x,Pe.y,u+ge)}for(let Ee=0,Je=L.length;Ee<Je;Ee++){let Pe=L[Ee];ue=j[Ee];for(let ot=0,it=Pe.length;ot<it;ot++){let _t=Y(Pe[ot],ue[ot],_e);b?He(_t.x,_t.y+w[h-1].y,w[h-1].x+ge):He(_t.x,_t.y,u+ge)}}}me(),Ue();function me(){let he=s.length/3;if(d){let be=0,ge=W*be;for(let _e=0;_e<K;_e++){let Ee=Fe[_e];St(Ee[2]+ge,Ee[1]+ge,Ee[0]+ge)}be=h+p*2,ge=W*be;for(let _e=0;_e<K;_e++){let Ee=Fe[_e];St(Ee[0]+ge,Ee[1]+ge,Ee[2]+ge)}}else{for(let be=0;be<K;be++){let ge=Fe[be];St(ge[2],ge[1],ge[0])}for(let be=0;be<K;be++){let ge=Fe[be];St(ge[0]+W*h,ge[1]+W*h,ge[2]+W*h)}}i.addGroup(he,s.length/3-he,0)}function Ue(){let he=s.length/3,be=0;we(k,be),be+=k.length;for(let ge=0,_e=L.length;ge<_e;ge++){let Ee=L[ge];we(Ee,be),be+=Ee.length}i.addGroup(he,s.length/3-he,1)}function we(he,be){let ge=he.length;for(;--ge>=0;){let _e=ge,Ee=ge-1;Ee<0&&(Ee=he.length-1);for(let Je=0,Pe=h+p*2;Je<Pe;Je++){let ot=W*Je,it=W*(Je+1),_t=be+_e+ot,G=be+Ee+ot,zt=be+Ee+it,ct=be+_e+it;ze(_t,G,zt,ct)}}}function He(he,be,ge){c.push(he),c.push(be),c.push(ge)}function St(he,be,ge){qe(he),qe(be),qe(ge);let _e=s.length/3,Ee=y.generateTopUV(i,s,_e-3,_e-2,_e-1);nt(Ee[0]),nt(Ee[1]),nt(Ee[2])}function ze(he,be,ge,_e){qe(he),qe(be),qe(_e),qe(be),qe(ge),qe(_e);let Ee=s.length/3,Je=y.generateSideWallUV(i,s,Ee-6,Ee-3,Ee-2,Ee-1);nt(Je[0]),nt(Je[1]),nt(Je[3]),nt(Je[1]),nt(Je[2]),nt(Je[3])}function qe(he){s.push(c[he*3+0]),s.push(c[he*3+1]),s.push(c[he*3+2])}function nt(he){r.push(he.x),r.push(he.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return ex(t,i,e)}static fromJSON(e,t){let i=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];i.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new sl[s.type]().fromJSON(s)),new n(i,e.options)}},Qg={generateTopUV:function(n,e,t,i,s){let r=e[t*3],a=e[t*3+1],o=e[i*3],c=e[i*3+1],l=e[s*3],h=e[s*3+1];return[new Se(r,a),new Se(o,c),new Se(l,h)]},generateSideWallUV:function(n,e,t,i,s,r){let a=e[t*3],o=e[t*3+1],c=e[t*3+2],l=e[i*3],h=e[i*3+1],u=e[i*3+2],d=e[s*3],f=e[s*3+1],m=e[s*3+2],v=e[r*3],p=e[r*3+1],g=e[r*3+2];return Math.abs(o-h)<Math.abs(a-l)?[new Se(a,1-c),new Se(l,1-u),new Se(d,1-m),new Se(v,1-g)]:[new Se(o,1-c),new Se(h,1-u),new Se(f,1-m),new Se(p,1-g)]}};function ex(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];t.shapes.push(r.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var mo=class n extends nn{constructor(e=[new Se(0,-.5),new Se(.5,0),new Se(0,.5)],t=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:s},t=Math.floor(t),s=ut(s,0,Math.PI*2);let r=[],a=[],o=[],c=[],l=[],h=1/t,u=new B,d=new Se,f=new B,m=new B,v=new B,p=0,g=0;for(let y=0;y<=e.length-1;y++)switch(y){case 0:p=e[y+1].x-e[y].x,g=e[y+1].y-e[y].y,f.x=g*1,f.y=-p,f.z=g*0,v.copy(f),f.normalize(),c.push(f.x,f.y,f.z);break;case e.length-1:v.normalize(),c.push(v.x,v.y,v.z);break;default:p=e[y+1].x-e[y].x,g=e[y+1].y-e[y].y,f.x=g*1,f.y=-p,f.z=g*0,m.copy(f),f.x+=v.x,f.y+=v.y,f.z+=v.z,f.normalize(),c.push(f.x,f.y,f.z),v.copy(m)}for(let y=0;y<=t;y++){let w=i+y*h*s,b=Math.sin(w),E=Math.cos(w);for(let S=0;S<=e.length-1;S++){u.x=e[S].x*b,u.y=e[S].y,u.z=e[S].x*E,a.push(u.x,u.y,u.z),d.x=y/t,d.y=S/(e.length-1),o.push(d.x,d.y);let x=c[3*S+0]*b,T=c[3*S+1],I=c[3*S+0]*E;l.push(x,T,I)}}for(let y=0;y<t;y++)for(let w=0;w<e.length-1;w++){let b=w+y*e.length,E=b,S=b+e.length,x=b+e.length+1,T=b+1;r.push(E,S,T),r.push(x,T,S)}this.setIndex(r),this.setAttribute("position",new vt(a,3)),this.setAttribute("uv",new vt(o,2)),this.setAttribute("normal",new vt(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}};var ti=class n extends nn{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(i),c=Math.floor(s),l=o+1,h=c+1,u=e/o,d=t/c,f=[],m=[],v=[],p=[];for(let g=0;g<h;g++){let y=g*d-a;for(let w=0;w<l;w++){let b=w*u-r;m.push(b,-y,0),v.push(0,0,1),p.push(w/o),p.push(1-g/c)}}for(let g=0;g<c;g++)for(let y=0;y<o;y++){let w=y+l*g,b=y+l*(g+1),E=y+1+l*(g+1),S=y+1+l*g;f.push(w,b,S),f.push(b,E,S)}this.setIndex(f),this.setAttribute("position",new vt(m,3)),this.setAttribute("normal",new vt(v,3)),this.setAttribute("uv",new vt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var go=class n extends nn{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let c=Math.min(a+o,Math.PI),l=0,h=[],u=new B,d=new B,f=[],m=[],v=[],p=[];for(let g=0;g<=i;g++){let y=[],w=g/i,b=a+w*o,E=e*Math.cos(b),S=Math.sqrt(e*e-E*E),x=0;g===0&&a===0?x=.5/t:g===i&&c===Math.PI&&(x=-.5/t);for(let T=0;T<=t;T++){let I=T/t,C=s+I*r;u.x=-S*Math.cos(C),u.y=E,u.z=S*Math.sin(C),m.push(u.x,u.y,u.z),d.copy(u).normalize(),v.push(d.x,d.y,d.z),p.push(I+x,1-w),y.push(l++)}h.push(y)}for(let g=0;g<i;g++)for(let y=0;y<t;y++){let w=h[g][y+1],b=h[g][y],E=h[g+1][y],S=h[g+1][y+1];(g!==0||a>0)&&f.push(w,b,S),(g!==i-1||c<Math.PI)&&f.push(b,E,S)}this.setIndex(f),this.setAttribute("position",new vt(m,3)),this.setAttribute("normal",new vt(v,3)),this.setAttribute("uv",new vt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var qs=class n extends nn{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},i=Math.floor(i),s=Math.floor(s);let c=[],l=[],h=[],u=[],d=new B,f=new B,m=new B;for(let v=0;v<=i;v++){let p=a+v/i*o;for(let g=0;g<=s;g++){let y=g/s*r;f.x=(e+t*Math.cos(p))*Math.cos(y),f.y=(e+t*Math.cos(p))*Math.sin(y),f.z=t*Math.sin(p),l.push(f.x,f.y,f.z),d.x=e*Math.cos(y),d.y=e*Math.sin(y),m.subVectors(f,d).normalize(),h.push(m.x,m.y,m.z),u.push(g/s),u.push(v/i)}}for(let v=1;v<=i;v++)for(let p=1;p<=s;p++){let g=(s+1)*v+p-1,y=(s+1)*(v-1)+p-1,w=(s+1)*(v-1)+p,b=(s+1)*v+p;c.push(g,y,b),c.push(y,w,b)}this.setIndex(c),this.setAttribute("position",new vt(l,3)),this.setAttribute("normal",new vt(h,3)),this.setAttribute("uv",new vt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var xo=class n extends nn{constructor(e=new oo(new B(-1,-1,0),new B(-1,1,0),new B(1,1,0)),t=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new B,c=new B,l=new Se,h=new B,u=[],d=[],f=[],m=[];v(),this.setIndex(m),this.setAttribute("position",new vt(u,3)),this.setAttribute("normal",new vt(d,3)),this.setAttribute("uv",new vt(f,2));function v(){for(let w=0;w<t;w++)p(w);p(r===!1?t:0),y(),g()}function p(w){h=e.getPointAt(w/t,h);let b=a.normals[w],E=a.binormals[w];for(let S=0;S<=s;S++){let x=S/s*Math.PI*2,T=Math.sin(x),I=-Math.cos(x);c.x=I*b.x+T*E.x,c.y=I*b.y+T*E.y,c.z=I*b.z+T*E.z,c.normalize(),d.push(c.x,c.y,c.z),o.x=h.x+i*c.x,o.y=h.y+i*c.y,o.z=h.z+i*c.z,u.push(o.x,o.y,o.z)}}function g(){for(let w=1;w<=t;w++)for(let b=1;b<=s;b++){let E=(s+1)*(w-1)+(b-1),S=(s+1)*w+(b-1),x=(s+1)*w+b,T=(s+1)*(w-1)+b;m.push(E,S,T),m.push(S,x,T)}}function y(){for(let w=0;w<=t;w++)for(let b=0;b<=s;b++)l.x=w/t,l.y=b/s,f.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new sl[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function js(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];if(Kf(s))s.isRenderTargetTexture?(Ke("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(Kf(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function Rn(n){let e={};for(let t=0;t<n.length;t++){let i=js(n[t]);for(let s in i)e[s]=i[s]}return e}function Kf(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function tx(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function id(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:xt.workingColorSpace}var $p={clone:js,merge:Rn},nx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ix=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,dn=class extends Ci{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=nx,this.fragmentShader=ix,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=js(e.uniforms),this.uniformsGroups=tx(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new et().setHex(s.value);break;case"v2":this.uniforms[i].value=new Se().fromArray(s.value);break;case"v3":this.uniforms[i].value=new B().fromArray(s.value);break;case"v4":this.uniforms[i].value=new yt().fromArray(s.value);break;case"m3":this.uniforms[i].value=new st().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Qe().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},rl=class extends dn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},fn=class extends Ci{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new et(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new et(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=eh,this.normalScale=new Se(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new zn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var _o=class extends Ci{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Cp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},vo=class extends Ci{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ir(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Uc(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var ps=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=t[++i],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(i=2,r=o);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=t[--i-1],e>=r)break e}a=i,i=0;break t}break n}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},al=class extends ps{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:vu,endingEnd:vu}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case yu:r=e,o=2*t-i;break;case Mu:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=i}if(c===void 0)switch(this.getSettings_().endingEnd){case yu:a=e,c=2*i-t;break;case Mu:a=1,c=i+s[1]-s[0];break;default:a=e-1,c=t}let l=(i-t)*.5,h=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,m=(i-t)/(s-t),v=m*m,p=v*m,g=-d*p+2*d*v-d*m,y=(1+d)*p+(-1.5-2*d)*v+(-.5+d)*m+1,w=(-1-f)*p+(1.5+f)*v+.5*m,b=f*p-f*v;for(let E=0;E!==o;++E)r[E]=g*a[h+E]+y*a[l+E]+w*a[c+E]+b*a[u+E];return r}},ol=class extends ps{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=(i-t)/(s-t),u=1-h;for(let d=0;d!==o;++d)r[d]=a[l+d]*u+a[c+d]*h;return r}},cl=class extends ps{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},ll=class extends ps{interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let m=(i-t)/(s-t),v=1-m;for(let p=0;p!==o;++p)r[p]=a[l+p]*v+a[c+p]*m;return r}let d=o*2,f=e-1;for(let m=0;m!==o;++m){let v=a[l+m],p=a[c+m],g=f*d+m*2,y=u[g],w=u[g+1],b=e*d+m*2,E=h[b],S=h[b+1],x=rx(i,t,y,E,s);r[m]=Jp(x,v,w,S,p)}return r}};function Jp(n,e,t,i,s){let r=1-n;return r*r*r*e+3*r*r*n*t+3*r*n*n*i+n*n*n*s}function sx(n,e,t,i,s){let r=1-n;return 3*r*r*(t-e)+6*r*n*(i-t)+3*n*n*(s-i)}function rx(n,e,t,i,s){let r=(n-e)/(s-e);for(let a=0;a<8;a++){let o=Jp(r,e,t,i,s)-n;if(Math.abs(o)<1e-10)break;let c=sx(r,e,t,i,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}var Zn=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ir(t,this.TimeBufferType),this.values=Ir(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Ir(e.times,Array),values:Ir(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),Uc(e.settings)&&(i.settings={inTangents:Ir(e.settings.inTangents,Array),outTangents:Ir(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new cl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ol(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new al(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new ll(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Fa:t=this.InterpolantFactoryMethodDiscrete;break;case $c:t=this.InterpolantFactoryMethodLinear;break;case kc:t=this.InterpolantFactoryMethodSmooth;break;case _u:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Ke("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Fa;case this.InterpolantFactoryMethodLinear:return $c;case this.InterpolantFactoryMethodSmooth:return kc;case this.InterpolantFactoryMethodBezier:return _u}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e;Uc(this.settings)&&(jf(this.settings.inTangents,e),jf(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;Uc(this.settings)&&(Qf(this.settings.inTangents,e),Qf(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(je("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(je("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let c=i[o];if(typeof c=="number"&&isNaN(c)){je("KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){je("KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(s!==void 0&&ag(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){je("KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===kc,r=e.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=e[o],h=e[o+1];if(l!==h&&(o!==1||l!==e[0]))if(s)c=!0;else{let u=o*i,d=u-i,f=u+i;for(let m=0;m!==i;++m){let v=t[u+m];if(v!==t[d+m]||v!==t[f+m]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let u=o*i,d=a*i;for(let f=0;f!==i;++f)t[d+f]=t[u+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,c=a*i,l=0;l!==i;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,Uc(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function jf(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function Qf(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}Zn.prototype.ValueTypeName="";Zn.prototype.TimeBufferType=Float32Array;Zn.prototype.ValueBufferType=Float32Array;Zn.prototype.DefaultInterpolation=$c;var ms=class extends Zn{constructor(e,t,i){super(e,t,i)}};ms.prototype.ValueTypeName="bool";ms.prototype.ValueBufferType=Array;ms.prototype.DefaultInterpolation=Fa;ms.prototype.InterpolantFactoryMethodLinear=void 0;ms.prototype.InterpolantFactoryMethodSmooth=void 0;var hl=class extends Zn{constructor(e,t,i,s){super(e,t,i,s)}};hl.prototype.ValueTypeName="color";var ul=class extends Zn{constructor(e,t,i,s){super(e,t,i,s)}};ul.prototype.ValueTypeName="number";var dl=class extends ps{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(i-t)/(s-t),l=e*o;for(let h=l+o;l!==h;l+=4)tn.slerpFlat(r,0,a,l-o,a,l,c);return r}},yo=class extends Zn{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new dl(this.times,this.values,this.getValueSize(),e)}};yo.prototype.ValueTypeName="quaternion";yo.prototype.InterpolantFactoryMethodSmooth=void 0;var gs=class extends Zn{constructor(e,t,i){super(e,t,i)}};gs.prototype.ValueTypeName="string";gs.prototype.ValueBufferType=Array;gs.prototype.DefaultInterpolation=Fa;gs.prototype.InterpolantFactoryMethodLinear=void 0;gs.prototype.InterpolantFactoryMethodSmooth=void 0;var fl=class extends Zn{constructor(e,t,i,s){super(e,t,i,s)}};fl.prototype.ValueTypeName="vector";var pl=class{constructor(e,t,i){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){let f=l[u],m=l[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Kp=new pl,ml=class{constructor(e){this.manager=e!==void 0?e:Kp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};ml.DEFAULT_MATERIAL_NAME="__DEFAULT";var Yr=class extends vn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new et(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Mo=class extends Yr{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(vn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new et(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},gu=new Qe,ep=new B,tp=new B,bo=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Se(512,512),this.mapType=An,this.map=null,this.mapPass=null,this.matrix=new Qe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new fs,this._frameExtents=new Se(1,1),this._viewportCount=1,this._viewports=[new yt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;ep.setFromMatrixPosition(e.matrixWorld),t.position.copy(ep),tp.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(tp),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){gu.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(gu,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;e.coordinateSystem===Ur||e.reversedDepth?t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),t.multiply(gu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Fc=new B,Oc=new tn,wi=new B,So=class extends vn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Qe,this.projectionMatrix=new Qe,this.projectionMatrixInverse=new Qe,this.coordinateSystem=Qn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Fc,Oc,wi),wi.x===1&&wi.y===1&&wi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Fc,Oc,wi.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){let s=super.updateWorldMatrix(e,t,i);return this.matrixWorld.decompose(Fc,Oc,wi),wi.x===1&&wi.y===1&&wi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Fc,Oc,wi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},hs=new B,np=new Se,ip=new Se,En=class extends So{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Jc*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Hh*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Jc*2*Math.atan(Math.tan(Hh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){hs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(hs.x,hs.y).multiplyScalar(-e/hs.z),hs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(hs.x,hs.y).multiplyScalar(-e/hs.z)}getViewSize(e,t){return this.getViewBounds(e,np,ip),t.subVectors(ip,np)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Hh*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*i/l,s*=a.width/c,i*=a.height/l}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Tu=class extends bo{constructor(){super(new En(90,1,.5,500)),this.isPointLightShadow=!0}},xs=class extends Yr{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Tu}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},wo=class extends So{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,a=i+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Au=class extends bo{constructor(){super(new wo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Eo=class extends Yr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(vn.DEFAULT_UP),this.updateMatrix(),this.target=new vn,this.shadow=new Au}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Zr=class extends nn{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var Pr=-90,Lr=1,$r=class extends vn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new En(Pr,Lr,e,t);s.layers=this.layers,this.add(s);let r=new En(Pr,Lr,e,t);r.layers=this.layers,this.add(r);let a=new En(Pr,Lr,e,t);a.layers=this.layers,this.add(a);let o=new En(Pr,Lr,e,t);o.layers=this.layers,this.add(o);let c=new En(Pr,Lr,e,t);c.layers=this.layers,this.add(c);let l=new En(Pr,Lr,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,c]=t;for(let l of t)this.remove(l);if(e===Qn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Ur)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let v=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(i,4,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),i.texture.mipmapsAutoUpdate=v,e.setRenderTarget(i,5,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},gl=class extends En{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var sd="\\[\\]\\.:\\/",ax=new RegExp("["+sd+"]","g"),rd="[^"+sd+"]",ox="[^"+sd.replace("\\.","")+"]",cx=/((?:WC+[\/:])*)/.source.replace("WC",rd),lx=/(WCOD+)?/.source.replace("WCOD",ox),hx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",rd),ux=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",rd),dx=new RegExp("^"+cx+lx+hx+ux+"$"),fx=["material","materials","bones","map"],Bc=["__proto__","constructor","prototype"],Ru=class{constructor(e,t,i){let s=i||Gt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Gt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(ax,"")}static parseTrackName(e){let t=dx.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);fx.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let c=i(o.children);if(c)return c}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ke("PropertyBinding: No target node found for track: "+this.path+".");return}if(Bc.includes(i)||Bc.includes(t.objectIndex)||Bc.includes(s)||Bc.includes(r)){je("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let l=t.objectIndex;switch(i){case"materials":if(!e.material){je("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){je("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){je("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){je("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){je("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){je("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(l!==void 0){if(e[l]===void 0){je("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[s];if(a===void 0){let l=t.nodeName;je("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){je("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){je("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){je("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Gt.Composite=Ru;Gt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Gt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Gt.prototype.GetterByBindingType=[Gt.prototype._getValue_direct,Gt.prototype._getValue_array,Gt.prototype._getValue_arrayElement,Gt.prototype._getValue_toArray];Gt.prototype.SetterByBindingTypeAndVersioning=[[Gt.prototype._setValue_direct,Gt.prototype._setValue_direct_setNeedsUpdate,Gt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Gt.prototype._setValue_array,Gt.prototype._setValue_array_setNeedsUpdate,Gt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Gt.prototype._setValue_arrayElement,Gt.prototype._setValue_arrayElement_setNeedsUpdate,Gt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Gt.prototype._setValue_fromArray,Gt.prototype._setValue_fromArray_setNeedsUpdate,Gt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Xb=new Float32Array(1);var Cu=class{static{this.prototype.isMatrix2=!0}constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=s,this}};function ad(n,e,t,i){let s=px(i);switch(t){case $u:return n*e;case Qr:return n*e/s.components*s.byteLength;case Ml:return n*e/s.components*s.byteLength;case ys:return n*e*2/s.components*s.byteLength;case bl:return n*e*2/s.components*s.byteLength;case Ju:return n*e*3/s.components*s.byteLength;case $n:return n*e*4/s.components*s.byteLength;case Sl:return n*e*4/s.components*s.byteLength;case Co:case Io:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Po:case Lo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case El:case Al:return Math.max(n,16)*Math.max(e,8)/4;case wl:case Tl:return Math.max(n,8)*Math.max(e,8)/2;case Rl:case Cl:case Pl:case Ll:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Il:case Do:case Dl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Nl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Ul:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Fl:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Ol:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Bl:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case kl:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case zl:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Hl:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Vl:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Gl:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Wl:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Xl:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case ql:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Yl:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Zl:case $l:case Jl:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Kl:case jl:return Math.ceil(n/4)*Math.ceil(e/4)*8;case No:case Ql:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function px(n){switch(n){case An:case Xu:return{byteLength:1,components:1};case jr:case qu:case ii:return{byteLength:2,components:1};case vl:case yl:return{byteLength:2,components:4};case _i:case _l:case Un:return{byteLength:4,components:1};case Yu:case Zu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Ke("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function v0(){let n=null,e=!1,t=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function _x(n){let e=new WeakMap;function t(c,l){let h=c.array,u=c.usage,d=h.byteLength,f=n.createBuffer();n.bindBuffer(l,f),n.bufferData(l,h,u),c.onUploadCallback();let m;if(h instanceof Float32Array)m=n.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)m=n.HALF_FLOAT;else if(h instanceof Uint16Array)m=n.UNSIGNED_SHORT;else if(h instanceof Int16Array)m=n.SHORT;else if(h instanceof Uint32Array)m=n.UNSIGNED_INT;else if(h instanceof Int32Array)m=n.INT;else if(h instanceof Int8Array)m=n.BYTE;else if(h instanceof Uint8Array)m=n.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)m=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:m,bytesPerElement:h.BYTES_PER_ELEMENT,version:c.version,size:d}}function i(c,l,h){let u=l.array,d=l.updateRanges;if(n.bindBuffer(h,c),d.length===0)n.bufferSubData(h,0,u);else{d.sort(s);let f=0;for(let m=1;m<d.length;m++){let v=d[f],p=d[m];p.start<=v.start+v.count+1?v.count=Math.max(v.count,p.start+p.count-v.start):(++f,d[f]=p)}d.length=f+1;for(let m=0,v=d.length;m<v;m++){let p=d[m];n.bufferSubData(h,p.start*u.BYTES_PER_ELEMENT,u,p.start,p.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(c,l){return c.start-l.start}function r(c){return c.isInterleavedBufferAttribute&&(c=c.data),e.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);let l=e.get(c);l&&(n.deleteBuffer(l.buffer),e.delete(c))}function o(c,l){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let u=e.get(c);(!u||u.version<c.version)&&e.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let h=e.get(c);if(h===void 0)e.set(c,t(c,l));else if(h.version<c.version){if(h.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,c,l),h.version=c.version}}return{get:r,remove:a,update:o}}var vx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,yx=`#ifdef USE_ALPHAHASH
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
#endif`,Mx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,bx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Sx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,wx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ex=`#ifdef USE_AOMAP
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
#endif`,Tx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ax=`#ifdef USE_BATCHING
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
#endif`,Rx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Cx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ix=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Px=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Lx=`#ifdef USE_IRIDESCENCE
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
#endif`,Dx=`#ifdef USE_BUMPMAP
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
#endif`,Nx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Ux=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Fx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ox=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Bx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,kx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,zx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Hx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Vx=`#define PI 3.141592653589793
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
} // validated`,Gx=`vec3 transformedNormal = objectNormal;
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
#endif`,Wx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Xx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,qx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Yx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Zx="gl_FragColor = linearToOutputTexel( gl_FragColor );",$x=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Jx=`#ifdef USE_ENVMAP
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
#endif`,Kx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,jx=`#ifdef USE_ENVMAP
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
#endif`,Qx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,e_=`#ifdef USE_ENVMAP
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
#endif`,t_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,n_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,i_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,s_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,r_=`#ifdef USE_GRADIENTMAP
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
}`,a_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,o_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,c_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,l_=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,h_=`#ifdef USE_ANISOTROPY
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
#endif`,u_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,d_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,f_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,p_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,m_=`PhysicalMaterial material;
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
#endif`,g_=`uniform sampler2D dfgLUT;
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
}`,x_=`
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
#endif`,__=`#if defined( RE_IndirectDiffuse )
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
#endif`,v_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,y_=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,M_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,b_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,S_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,w_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,E_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,T_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,A_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,R_=`#if defined( USE_POINTS_UV )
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
#endif`,C_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,I_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,P_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,L_=`#if defined( USE_MORPHCOLORS )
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
#endif`,D_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,N_=`#ifdef USE_MORPHTARGETS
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
#endif`,U_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,F_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,O_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,B_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,k_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,z_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,H_=`#ifdef USE_NORMALMAP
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
#endif`,V_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,G_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,W_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,X_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,q_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Y_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Z_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,$_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,J_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,K_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,j_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Q_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ev=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,tv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,nv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,iv=`float getShadowMask() {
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
}`,sv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,rv=`#ifdef USE_SKINNING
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
#endif`,av=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ov=`#ifdef USE_SKINNING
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
#endif`,cv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,lv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,hv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,uv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,dv=`#ifdef USE_TRANSMISSION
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
#endif`,fv=`#ifdef USE_TRANSMISSION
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
#endif`,pv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,mv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,gv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,xv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,_v=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,vv=`uniform sampler2D t2D;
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
}`,yv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Mv=`uniform float backgroundBlurriness;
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
}`,bv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Sv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,wv=`#include <common>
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
}`,Ev=`#if DEPTH_PACKING == 3200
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
}`,Tv=`#define DISTANCE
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
}`,Av=`#define DISTANCE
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
}`,Rv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Cv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Iv=`uniform float scale;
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
}`,Pv=`uniform vec3 diffuse;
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
}`,Lv=`#include <common>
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
}`,Dv=`uniform vec3 diffuse;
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
}`,Nv=`#define LAMBERT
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
}`,Uv=`#define LAMBERT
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
}`,Fv=`#define MATCAP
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
}`,Ov=`#define MATCAP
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
}`,Bv=`#define NORMAL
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
}`,kv=`#define NORMAL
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
}`,zv=`#define PHONG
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
}`,Hv=`#define PHONG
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
}`,Vv=`#define STANDARD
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
}`,Gv=`#define STANDARD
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
}`,Wv=`#define TOON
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
}`,Xv=`#define TOON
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
}`,qv=`uniform float size;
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
}`,Yv=`uniform vec3 diffuse;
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
}`,Zv=`#include <common>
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
}`,$v=`uniform vec3 color;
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
}`,Jv=`uniform float rotation;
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
}`,Kv=`uniform vec3 diffuse;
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
}`,rt={alphahash_fragment:vx,alphahash_pars_fragment:yx,alphamap_fragment:Mx,alphamap_pars_fragment:bx,alphatest_fragment:Sx,alphatest_pars_fragment:wx,aomap_fragment:Ex,aomap_pars_fragment:Tx,batching_pars_vertex:Ax,batching_vertex:Rx,begin_vertex:Cx,beginnormal_vertex:Ix,bsdfs:Px,iridescence_fragment:Lx,bumpmap_pars_fragment:Dx,clipping_planes_fragment:Nx,clipping_planes_pars_fragment:Ux,clipping_planes_pars_vertex:Fx,clipping_planes_vertex:Ox,color_fragment:Bx,color_pars_fragment:kx,color_pars_vertex:zx,color_vertex:Hx,common:Vx,defaultnormal_vertex:Gx,displacementmap_pars_vertex:Wx,displacementmap_vertex:Xx,emissivemap_fragment:qx,emissivemap_pars_fragment:Yx,colorspace_fragment:Zx,colorspace_pars_fragment:$x,envmap_fragment:Jx,envmap_common_pars_fragment:Kx,envmap_pars_fragment:jx,envmap_pars_vertex:Qx,envmap_physical_pars_fragment:h_,envmap_vertex:e_,fog_vertex:t_,fog_pars_vertex:n_,fog_fragment:i_,fog_pars_fragment:s_,gradientmap_pars_fragment:r_,lightmap_pars_fragment:a_,lights_lambert_fragment:o_,lights_lambert_pars_fragment:c_,lights_pars_begin:l_,lights_toon_fragment:u_,lights_toon_pars_fragment:d_,lights_phong_fragment:f_,lights_phong_pars_fragment:p_,lights_physical_fragment:m_,lights_physical_pars_fragment:g_,lights_fragment_begin:x_,lights_fragment_maps:__,lights_fragment_end:v_,lightprobes_pars_fragment:y_,logdepthbuf_fragment:M_,logdepthbuf_pars_fragment:b_,logdepthbuf_pars_vertex:S_,logdepthbuf_vertex:w_,map_fragment:E_,map_pars_fragment:T_,map_particle_fragment:A_,map_particle_pars_fragment:R_,metalnessmap_fragment:C_,metalnessmap_pars_fragment:I_,morphinstance_vertex:P_,morphcolor_vertex:L_,morphnormal_vertex:D_,morphtarget_pars_vertex:N_,morphtarget_vertex:U_,normal_fragment_begin:F_,normal_fragment_maps:O_,normal_pars_fragment:B_,normal_pars_vertex:k_,normal_vertex:z_,normalmap_pars_fragment:H_,clearcoat_normal_fragment_begin:V_,clearcoat_normal_fragment_maps:G_,clearcoat_pars_fragment:W_,iridescence_pars_fragment:X_,opaque_fragment:q_,packing:Y_,premultiplied_alpha_fragment:Z_,project_vertex:$_,dithering_fragment:J_,dithering_pars_fragment:K_,roughnessmap_fragment:j_,roughnessmap_pars_fragment:Q_,shadowmap_pars_fragment:ev,shadowmap_pars_vertex:tv,shadowmap_vertex:nv,shadowmask_pars_fragment:iv,skinbase_vertex:sv,skinning_pars_vertex:rv,skinning_vertex:av,skinnormal_vertex:ov,specularmap_fragment:cv,specularmap_pars_fragment:lv,tonemapping_fragment:hv,tonemapping_pars_fragment:uv,transmission_fragment:dv,transmission_pars_fragment:fv,uv_pars_fragment:pv,uv_pars_vertex:mv,uv_vertex:gv,worldpos_vertex:xv,background_vert:_v,background_frag:vv,backgroundCube_vert:yv,backgroundCube_frag:Mv,cube_vert:bv,cube_frag:Sv,depth_vert:wv,depth_frag:Ev,distance_vert:Tv,distance_frag:Av,equirect_vert:Rv,equirect_frag:Cv,linedashed_vert:Iv,linedashed_frag:Pv,meshbasic_vert:Lv,meshbasic_frag:Dv,meshlambert_vert:Nv,meshlambert_frag:Uv,meshmatcap_vert:Fv,meshmatcap_frag:Ov,meshnormal_vert:Bv,meshnormal_frag:kv,meshphong_vert:zv,meshphong_frag:Hv,meshphysical_vert:Vv,meshphysical_frag:Gv,meshtoon_vert:Wv,meshtoon_frag:Xv,points_vert:qv,points_frag:Yv,shadow_vert:Zv,shadow_frag:$v,sprite_vert:Jv,sprite_frag:Kv},Oo=class extends qn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new to(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ei(5,5,5),r=new dn({name:"CubemapFromEquirect",uniforms:js(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Nn,blending:Ys});r.uniforms.tEquirect.value=t;let a=new at(s,r),o=t.minFilter;return t.minFilter===Js&&(t.minFilter=un),new $r(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}},rh=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new $r(1,10,null),this._boxMesh=new at(new ei(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let i;return e.mapping===$i||e.mapping===vs?(this._cubemapMaterial===null&&(this._cubemapMaterial=Qp(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=jp(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=e,this.render(t,0,i),t}render(e,t,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Qp(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=jp(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function ah(n,e,t){return new Oo(n,{minFilter:Js,generateMipmaps:e,type:ii,colorSpace:Oa,depthBuffer:t})}function na(n,e,t){return new dn({name:n,uniforms:e,vertexShader:rt.cube_vert,fragmentShader:t,side:Nn,blending:Ys,depthTest:!1,depthWrite:!1})}function jp(n){return na(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Qp(n){return na(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var jv=256,e0=256,Qv=512,ld=class{constructor(e){this._cubeMapGenerator=new rh(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,i=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(th(6/r),16),jv),o=Math.min(2*a,e0),c=2/o,l=2/a,h=Math.max(Math.sqrt(Math.max(r*r-l*l/3-c*c/6,0)),.25*l);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=ah(a,!1,!1),i.texture.minFilter=un);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=e1());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(h*h),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*h/c):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===$i||e.mapping===vs?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(th(s),e0),Qv);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=ah(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function e1(){return na("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var De={common:{diffuse:{value:new et(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new st},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new st}},envmap:{envMap:{value:null},envMapRotation:{value:new st},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new st}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new st}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new st},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new st},normalScale:{value:new Se(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new st},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new st}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new st}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new st}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new et(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new et(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0},uvTransform:{value:new st}},sprite:{diffuse:{value:new et(16777215)},opacity:{value:1},center:{value:new Se(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new st},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0}}},Fi={basic:{uniforms:Rn([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.fog]),vertexShader:rt.meshbasic_vert,fragmentShader:rt.meshbasic_frag},lambert:{uniforms:Rn([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.fog,De.lights,{emissive:{value:new et(0)},envMapIntensity:{value:1}}]),vertexShader:rt.meshlambert_vert,fragmentShader:rt.meshlambert_frag},phong:{uniforms:Rn([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.fog,De.lights,{emissive:{value:new et(0)},specular:{value:new et(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:rt.meshphong_vert,fragmentShader:rt.meshphong_frag},standard:{uniforms:Rn([De.common,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.roughnessmap,De.metalnessmap,De.fog,De.lights,{emissive:{value:new et(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:rt.meshphysical_vert,fragmentShader:rt.meshphysical_frag},toon:{uniforms:Rn([De.common,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.gradientmap,De.fog,De.lights,{emissive:{value:new et(0)}}]),vertexShader:rt.meshtoon_vert,fragmentShader:rt.meshtoon_frag},matcap:{uniforms:Rn([De.common,De.bumpmap,De.normalmap,De.displacementmap,De.fog,{matcap:{value:null}}]),vertexShader:rt.meshmatcap_vert,fragmentShader:rt.meshmatcap_frag},points:{uniforms:Rn([De.points,De.fog]),vertexShader:rt.points_vert,fragmentShader:rt.points_frag},dashed:{uniforms:Rn([De.common,De.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:rt.linedashed_vert,fragmentShader:rt.linedashed_frag},depth:{uniforms:Rn([De.common,De.displacementmap]),vertexShader:rt.depth_vert,fragmentShader:rt.depth_frag},normal:{uniforms:Rn([De.common,De.bumpmap,De.normalmap,De.displacementmap,{opacity:{value:1}}]),vertexShader:rt.meshnormal_vert,fragmentShader:rt.meshnormal_frag},sprite:{uniforms:Rn([De.sprite,De.fog]),vertexShader:rt.sprite_vert,fragmentShader:rt.sprite_frag},background:{uniforms:{uvTransform:{value:new st},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:rt.background_vert,fragmentShader:rt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new st}},vertexShader:rt.backgroundCube_vert,fragmentShader:rt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:rt.cube_vert,fragmentShader:rt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:rt.equirect_vert,fragmentShader:rt.equirect_frag},distance:{uniforms:Rn([De.common,De.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:rt.distance_vert,fragmentShader:rt.distance_frag},shadow:{uniforms:Rn([De.lights,De.fog,{color:{value:new et(0)},opacity:{value:1}}]),vertexShader:rt.shadow_vert,fragmentShader:rt.shadow_frag}};Fi.physical={uniforms:Rn([Fi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new st},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new st},clearcoatNormalScale:{value:new Se(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new st},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new st},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new st},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new st},sheen:{value:0},sheenColor:{value:new et(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new st},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new st},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new st},transmissionSamplerSize:{value:new Se},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new st},attenuationDistance:{value:0},attenuationColor:{value:new et(0)},specularColor:{value:new et(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new st},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new st},anisotropyVector:{value:new Se},anisotropyMap:{value:null},anisotropyMapTransform:{value:new st}}]),vertexShader:rt.meshphysical_vert,fragmentShader:rt.meshphysical_frag};var ih={r:0,b:0,g:0},t1=new Qe,y0=new st;y0.set(-1,0,0,0,1,0,0,0,1);function n1(n,e,t,i,s,r){let a=new et(0),o=s===!0?0:1,c,l,h=null,u=0,d=null,f=new WeakMap,m=null;function v(E){let S=E.isScene===!0?E.background:null;if(S&&S.isTexture){let x=S.mapping;(x===$i||x===vs||x===Ao||x===Ro)&&E.backgroundBlurriness>0&&S.isPMREMTexture===!1?S=p(E):S=e.get(S)}return S}function p(E){let S=E.background,x=f.get(E);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},f.set(E,x));let T=E.backgroundBlurriness;if(x.texture!==S||x.version!==S.pmremVersion||x.blurriness!==T){let I=S.image;if(!(I&&(S.isCubeTexture===!0?I.length===6&&I.includes(void 0)===!1:I.height>0)))return null;m===null&&(m=new ld(n)),x.renderTarget=m.fromTexture(S,T,x.renderTarget),x.texture!==S&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),S.addEventListener("dispose",x.onTextureDispose),x.texture=S),x.version=S.pmremVersion,x.blurriness=T}return x.renderTarget.texture}function g(E){let S=!1,x=v(E);x===null?w(a,o):x&&x.isColor&&(w(x,1),S=!0);let T=n.xr.getEnvironmentBlendMode();T==="additive"?t.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||S)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function y(E,S){let x=v(S);x&&x.isCubeTexture?(l===void 0&&(l=new at(new ei(1,1,1),new dn({name:"BackgroundCubeMaterial",uniforms:js(Fi.backgroundCube.uniforms),vertexShader:Fi.backgroundCube.vertexShader,fragmentShader:Fi.backgroundCube.fragmentShader,side:Nn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(T,I,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(l)),l.material.uniforms.envMap.value=x,l.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(t1.makeRotationFromEuler(S.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(y0),l.material.toneMapped=xt.getTransfer(x.colorSpace)!==Nt,(h!==x||u!==x.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,h=x,u=x.version,d=n.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null)):x&&x.isTexture&&(c===void 0&&(c=new at(new ti(2,2),new dn({name:"BackgroundMaterial",uniforms:js(Fi.background.uniforms),vertexShader:Fi.background.vertexShader,fragmentShader:Fi.background.fragmentShader,side:_s,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=x,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.toneMapped=xt.getTransfer(x.colorSpace)!==Nt,x.matrixAutoUpdate===!0&&x.updateMatrix(),c.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||u!==x.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,h=x,u=x.version,d=n.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null))}function w(E,S){E.getRGB(ih,id(n)),t.buffers.color.setClear(ih.r,ih.g,ih.b,S,r)}function b(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),f=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return a},setClearColor:function(E,S=1){a.set(E),o=S,w(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(E){o=E,w(a,o)},render:g,addToRenderList:y,dispose:b}}function i1(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,a=!1;function o(L,V,U,N,k){let Y=!1,W=u(L,N,U,V);r!==W&&(r=W,l(r.object)),Y=f(L,N,U,k),Y&&m(L,N,U,k),k!==null&&e.update(k,n.ELEMENT_ARRAY_BUFFER),(Y||a)&&(a=!1,b(L,V,U,N),k!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(k).buffer))}function c(){return n.createVertexArray()}function l(L){return n.bindVertexArray(L)}function h(L){return n.deleteVertexArray(L)}function u(L,V,U,N){let k=N.wireframe===!0,Y=i[V.id];Y===void 0&&(Y={},i[V.id]=Y);let W=L.isInstancedMesh===!0?L.id:0,O=Y[W];O===void 0&&(O={},Y[W]=O);let q=O[U.id];q===void 0&&(q={},O[U.id]=q);let j=q[k];return j===void 0&&(j=d(c()),q[k]=j),j}function d(L){let V=[],U=[],N=[];for(let k=0;k<t;k++)V[k]=0,U[k]=0,N[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:V,enabledAttributes:U,attributeDivisors:N,object:L,attributes:{},index:null}}function f(L,V,U,N){let k=r.attributes,Y=V.attributes,W=0,O=U.getAttributes();for(let q in O)if(O[q].location>=0){let ue=k[q],Me=Y[q];if(Me===void 0&&(q==="instanceMatrix"&&L.instanceMatrix&&(Me=L.instanceMatrix),q==="instanceColor"&&L.instanceColor&&(Me=L.instanceColor)),ue===void 0||ue.attribute!==Me||Me&&ue.data!==Me.data)return!0;W++}return r.attributesNum!==W||r.index!==N}function m(L,V,U,N){let k={},Y=V.attributes,W=0,O=U.getAttributes();for(let q in O)if(O[q].location>=0){let ue=Y[q];ue===void 0&&(q==="instanceMatrix"&&L.instanceMatrix&&(ue=L.instanceMatrix),q==="instanceColor"&&L.instanceColor&&(ue=L.instanceColor));let Me={};Me.attribute=ue,ue&&ue.data&&(Me.data=ue.data),k[q]=Me,W++}r.attributes=k,r.attributesNum=W,r.index=N}function v(){let L=r.newAttributes;for(let V=0,U=L.length;V<U;V++)L[V]=0}function p(L){g(L,0)}function g(L,V){let U=r.newAttributes,N=r.enabledAttributes,k=r.attributeDivisors;U[L]=1,N[L]===0&&(n.enableVertexAttribArray(L),N[L]=1),k[L]!==V&&(n.vertexAttribDivisor(L,V),k[L]=V)}function y(){let L=r.newAttributes,V=r.enabledAttributes;for(let U=0,N=V.length;U<N;U++)V[U]!==L[U]&&(n.disableVertexAttribArray(U),V[U]=0)}function w(L,V,U,N,k,Y,W){W===!0?n.vertexAttribIPointer(L,V,U,k,Y):n.vertexAttribPointer(L,V,U,N,k,Y)}function b(L,V,U,N){v();let k=N.attributes,Y=U.getAttributes(),W=V.defaultAttributeValues;for(let O in Y){let q=Y[O];if(q.location>=0){let j=k[O];if(j===void 0&&(O==="instanceMatrix"&&L.instanceMatrix&&(j=L.instanceMatrix),O==="instanceColor"&&L.instanceColor&&(j=L.instanceColor)),j!==void 0){let ue=j.normalized,Me=j.itemSize,Fe=e.get(j);if(Fe===void 0)continue;let K=Fe.buffer,ce=Fe.type,me=Fe.bytesPerElement,Ue=ce===n.INT||ce===n.UNSIGNED_INT||j.gpuType===_l;if(j.isInterleavedBufferAttribute){let we=j.data,He=we.isInterleavedBuffer===!0?we.stride:we.itemSize,St=j.offset;if(we.isInstancedInterleavedBuffer||we.isInstancedBufferAttribute){for(let ze=0;ze<q.locationSize;ze++)g(q.location+ze,we.meshPerAttribute);L.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=we.meshPerAttribute*we.count)}else for(let ze=0;ze<q.locationSize;ze++)p(q.location+ze);n.bindBuffer(n.ARRAY_BUFFER,K);for(let ze=0;ze<q.locationSize;ze++)w(q.location+ze,Me/q.locationSize,ce,ue,He*me,(St+Me/q.locationSize*ze)*me,Ue)}else{if(j.isInstancedBufferAttribute){for(let we=0;we<q.locationSize;we++)g(q.location+we,j.meshPerAttribute);L.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let we=0;we<q.locationSize;we++)p(q.location+we);n.bindBuffer(n.ARRAY_BUFFER,K);for(let we=0;we<q.locationSize;we++)w(q.location+we,Me/q.locationSize,ce,ue,Me*me,Me/q.locationSize*we*me,Ue)}}else if(W!==void 0){let ue=W[O];if(ue!==void 0)switch(ue.length){case 2:n.vertexAttrib2fv(q.location,ue);break;case 3:n.vertexAttrib3fv(q.location,ue);break;case 4:n.vertexAttrib4fv(q.location,ue);break;default:n.vertexAttrib1fv(q.location,ue)}}}}y()}function E(){I();for(let L in i){let V=i[L];for(let U in V){let N=V[U];for(let k in N){let Y=N[k];for(let W in Y)h(Y[W].object),delete Y[W];delete N[k]}}delete i[L]}}function S(L){if(i[L.id]===void 0)return;let V=i[L.id];for(let U in V){let N=V[U];for(let k in N){let Y=N[k];for(let W in Y)h(Y[W].object),delete Y[W];delete N[k]}}delete i[L.id]}function x(L){for(let V in i){let U=i[V];for(let N in U){let k=U[N];if(k[L.id]===void 0)continue;let Y=k[L.id];for(let W in Y)h(Y[W].object),delete Y[W];delete k[L.id]}}}function T(L){for(let V in i){let U=i[V],N=L.isInstancedMesh===!0?L.id:0,k=U[N];if(k!==void 0){for(let Y in k){let W=k[Y];for(let O in W)h(W[O].object),delete W[O];delete k[Y]}delete U[N],Object.keys(U).length===0&&delete i[V]}}}function I(){C(),a=!0,r!==s&&(r=s,l(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:I,resetDefaultState:C,dispose:E,releaseStatesOfGeometry:S,releaseStatesOfObject:T,releaseStatesOfProgram:x,initAttributes:v,enableAttribute:p,disableUnusedAttributes:y}}function s1(n,e,t){let i;function s(c){i=c}function r(c,l){n.drawArrays(i,c,l),t.update(l,i,1)}function a(c,l,h){h!==0&&(n.drawArraysInstanced(i,c,l,h),t.update(l,i,h))}function o(c,l,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,l,0,h);let d=0;for(let f=0;f<h;f++)d+=l[f];t.update(d,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function r1(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let x=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){return!(x!==$n&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let T=x===ii&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==An&&x!==Un&&!T&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function c(x){if(x==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(Ke("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&Ke("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&Ke("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),g=n.getParameter(n.MAX_VERTEX_ATTRIBS),y=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),w=n.getParameter(n.MAX_VARYING_VECTORS),b=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),E=n.getParameter(n.MAX_SAMPLES),S=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:m,maxTextureSize:v,maxCubemapSize:p,maxAttributes:g,maxVertexUniforms:y,maxVaryings:w,maxFragmentUniforms:b,maxSamples:E,samples:S}}function a1(n){let e=this,t=null,i=0,s=!1,r=!1,a=new mi,o=new st,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||i!==0||s;return s=d,i=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let m=u.clippingPlanes,v=u.clipIntersection,p=u.clipShadows,g=n.get(u);if(!s||m===null||m.length===0||r&&!p)r?h(null):l();else{let y=r?0:i,w=y*4,b=g.clippingState||null;c.value=b,b=h(m,d,w,f);for(let E=0;E!==w;++E)b[E]=t[E];g.clippingState=b,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(u,d,f,m){let v=u!==null?u.length:0,p=null;if(v!==0){if(p=c.value,m!==!0||p===null){let g=f+v*4,y=d.matrixWorldInverse;o.getNormalMatrix(y),(p===null||p.length<g)&&(p=new Float32Array(g));for(let w=0,b=f;w!==v;++w,b+=4)a.copy(u[w]).applyMatrix4(y,o),a.normal.toArray(p,b),p[b+3]=a.constant}c.value=p,c.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,p}}var t0=256,o1=3,c1=20,M0=256,b0=16,l1=3,h1=new B,u1=new et,oh=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new rh(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){let{size:a=256,position:o=h1}=r,c=this._renderer;this._setSize(a);let l=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let u=c.autoClear,d=c.autoClearColor,f=c.autoClearDepth,m=c.autoClearStencil,v=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,v===null&&(e.background=c.getClearColor(u1));let p=new $r(i,s,h);return p.position.copy(o),p.update(c,e),c.autoClear=u,c.autoClearColor=d,c.autoClearDepth=f,c.autoClearStencil=m,e.background=v,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(t0,th(e))}_fromTexture(e,t){e.mapping===$i||e.mapping===vs?this._setSize(e.image.length===0?t0:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=ah(e,!1,!1),i=Math.log2(e)-o1;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=ah(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=d1(),this._integrationMaterial=f1());let t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/b0);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-l1)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let c=o>0?Math.log2(t)+.5*Math.log2(6/(M0*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=c,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=p1());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,i),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,i)}};function d1(){return na("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${M0}u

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
	`)}function f1(){return na("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:b0}},`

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
	`)}function p1(){return na("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${c1}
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
	`)}function m1(n){let e=new WeakMap,t=new WeakMap,i=null;function s(d,f=!1){return d==null?null:f?a(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===Ao||f===Ro)if(e.has(d)){let m=e.get(d).texture;return o(m,d.mapping)}else{let m=d.image;if(m&&m.height>0){let v=new Oo(m.height);return v.fromEquirectangularTexture(n,d),e.set(d,v),d.addEventListener("dispose",l),o(v.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,m=f===Ao||f===Ro,v=f===$i||f===vs;if(m||v){let p=t.get(d),g=p!==void 0?p.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==g)return i===null&&(i=new oh(n)),p=m?i.fromEquirectangular(d,p):i.fromCubemap(d,p),p.texture.pmremVersion=d.pmremVersion,t.set(d,p),p.texture;if(p!==void 0)return p.texture;{let y=d.image;return m&&y&&y.height>0||v&&y&&c(y)?(i===null&&(i=new oh(n)),p=m?i.fromEquirectangular(d):i.fromCubemap(d),p.texture.pmremVersion=d.pmremVersion,t.set(d,p),d.addEventListener("dispose",h),p.texture):null}}}return d}function o(d,f){return f===Ao?d.mapping=$i:f===Ro&&(d.mapping=vs),d}function c(d){let f=0,m=6;for(let v=0;v<m;v++)d[v]!==void 0&&f++;return f===m}function l(d){let f=d.target;f.removeEventListener("dispose",l);let m=e.get(f);m!==void 0&&(e.delete(f),m.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let m=t.get(f);m!==void 0&&(t.delete(f),m.dispose())}function u(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:u}}function g1(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&Ti("WebGLRenderer: "+i+" extension not supported."),s}}}function x1(n,e,t,i){let s={},r=new WeakMap,a=new FinalizationRegistry(m=>delete s[m]);function o(m){c(m.target)}function c(m){m.index!==null&&e.remove(m.index);for(let p in m.attributes)e.remove(m.attributes[p]);m.removeEventListener("dispose",o),delete s[m.id],a.unregister(m);let v=r.get(m);v&&(e.remove(v),r.delete(m)),i.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function l(m,v){return s[v.id]!==void 0||(v.addEventListener("dispose",o),s[v.id]=new WeakRef(v),a.register(v,v.id,v),t.memory.geometries++),v}function h(m){let v=m.attributes;for(let p in v)e.update(v[p],n.ARRAY_BUFFER)}function u(m){let v=m.index,p=m.attributes.position,g=0;if(p===void 0)return;let y=v!==null?v.count:p.count-1,w=p.count>=65535?Za:Ya,b=new w(Math.ceil(y/3)*6,1),E=b.array;if(v!==null){let x=v.array;g=v.version;for(let T=0,I=0;T<y;T+=3){let C=x[T+0],L=x[T+1],V=x[T+2];E[I++]=C,E[I++]=L,E[I++]=L,E[I++]=V,E[I++]=V,E[I++]=C}}else{g=p.version;for(let x=0,T=0;x<y;x+=3){let I=x+0,C=x+1,L=x+2;E[T++]=I,E[T++]=C,E[T++]=C,E[T++]=L,E[T++]=L,E[T++]=I}}b.version=g;let S=r.get(m);S&&e.remove(S),r.set(m,b)}function d(m){let v=r.get(m);if(v){let p=m.index;p!==null&&v.version<p.version&&u(m)}else u(m);return r.get(m)}function f(){for(let m in s){let v=s[m].deref();v!==void 0&&c(v)}}return{get:l,update:h,getWireframeAttribute:d,dispose:f}}function _1(n,e,t){let i;function s(u){i=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function c(u,d){n.drawElements(i,d,r,u*a),t.update(d,i,1)}function l(u,d,f){f!==0&&(n.drawElementsInstanced(i,d,r,u*a,f),t.update(d,i,f))}function h(u,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,u,0,f);let v=0;for(let p=0;p<f;p++)v+=d[p];t.update(v,i,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function v1(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:je("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function y1(n,e,t){let i=new WeakMap,s=new yt;function r(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=i.get(o);if(d===void 0||d.count!==u){let I=function(){x.dispose(),i.delete(o),o.removeEventListener("dispose",I)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],w=0;f===!0&&(w=1),m===!0&&(w=2),v===!0&&(w=3);let b=o.attributes.position.count*w,E=1;b>e.maxTextureSize&&(E=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);let S=new Float32Array(b*E*4*u),x=new Ha(S,b,E,u);x.type=Un,x.needsUpdate=!0;let T=w*4;for(let C=0;C<u;C++){let L=p[C],V=g[C],U=y[C],N=b*E*4*C;for(let k=0;k<L.count;k++){let Y=k*T;f===!0&&(s.fromBufferAttribute(L,k),S[N+Y+0]=s.x,S[N+Y+1]=s.y,S[N+Y+2]=s.z,S[N+Y+3]=0),m===!0&&(s.fromBufferAttribute(V,k),S[N+Y+4]=s.x,S[N+Y+5]=s.y,S[N+Y+6]=s.z,S[N+Y+7]=0),v===!0&&(s.fromBufferAttribute(U,k),S[N+Y+8]=s.x,S[N+Y+9]=s.y,S[N+Y+10]=s.z,S[N+Y+11]=U.itemSize===4?s.w:1)}}d={count:u,texture:x,size:new Se(b,E)},i.set(o,d),o.addEventListener("dispose",I)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let f=0;for(let v=0;v<l.length;v++)f+=l[v];let m=o.morphTargetsRelative?1:1-f;c.getUniforms().setValue(n,"morphTargetBaseInfluence",m),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function M1(n,e,t,i,s){let r=new WeakMap;function a(l){let h=s.render.frame,u=l.geometry,d=e.get(l,u);if(r.get(d)!==h&&(e.update(d),r.set(d,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){let f=l.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function o(){r=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),i.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var b1={[Fu]:"LINEAR_TONE_MAPPING",[Ou]:"REINHARD_TONE_MAPPING",[Bu]:"CINEON_TONE_MAPPING",[ku]:"ACES_FILMIC_TONE_MAPPING",[Hu]:"AGX_TONE_MAPPING",[Vu]:"NEUTRAL_TONE_MAPPING",[zu]:"CUSTOM_TONE_MAPPING"};function S1(n,e,t,i,s,r){let a=new qn(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,l=null,h=new nn;h.setAttribute("position",new vt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new vt([0,2,0,0,2,0],2));let u=new rl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new at(h,u),f=new wo(-1,1,1,-1,0,1),m=null,v=null,p=!1,g,y=null,w=[],b=!1,E=performance.now();this.setSize=function(S,x){a.setSize(S,x),o!==null&&o.setSize(S,x),c!==null&&c.setSize(S,x);for(let T=0;T<w.length;T++){let I=w[T];I.setSize&&I.setSize(S,x)}},this.setEffects=function(S){w=S,b=w.length>0&&w[0].isRenderPass===!0;let x=a.width,T=a.height;w.length>0&&o===null&&(o=new qn(x,T,{type:ii,depthBuffer:!1,stencilBuffer:!1}),c=new qn(x,T,{type:ii,depthBuffer:!1,stencilBuffer:!1}));let I=s===!0&&w.some(C=>C.needsDepthTexture===!0);I!==(a.depthTexture!==null)&&(I===!0&&l===null&&(l=new Zi(x,T),r===!0&&(l.format=Ni,l.type=Ks)),a.dispose(),a.depthTexture=I?l:null,a.resolveDepthBuffer=I,a.storeMultisampledDepthBuffer=I);for(let C=0;C<w.length;C++){let L=w[C];L.setSize&&L.setSize(x,T),I&&L.needsDepthTexture===!0&&L.setDepthTexture&&L.setDepthTexture(l)}},this.begin=function(S,x){if(p||S.toneMapping===Di&&w.length===0)return!1;if(y=x,x!==null){let T=x.width,I=x.height;(a.width!==T||a.height!==I)&&this.setSize(T,I)}return b===!1&&S.setRenderTarget(a),g=S.toneMapping,S.toneMapping=Di,!0},this.hasRenderPass=function(){return b},this.end=function(S){S.toneMapping=g,p=!0;let x=performance.now(),T=(x-E)/1e3;E=x;let I=a,C=o;for(let L=0;L<w.length;L++){let V=w[L];V.enabled!==!1&&(V.render(S,C,I,T),V.needsSwap!==!1&&(I=C,C=C===o?c:o))}if(m!==S.outputColorSpace||v!==S.toneMapping){m=S.outputColorSpace,v=S.toneMapping,u.defines={},xt.getTransfer(m)===Nt&&(u.defines.SRGB_TRANSFER="");let L=b1[v];L&&(u.defines[L]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=I.texture,S.setRenderTarget(y),S.render(d,f),y=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}var S0=new Tn,w0=new Zi(1,1),E0=new no(1),T0=new Ha,A0=new Va,R0=new to,n0=[],i0=[],s0=new Float32Array(16),r0=new Float32Array(9),a0=new Float32Array(4);function ia(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=n0[s];if(r===void 0&&(r=new Float32Array(s),n0[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function pn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function mn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function lh(n,e){let t=i0[e];t===void 0&&(t=new Int32Array(e),i0[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function w1(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function E1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(pn(t,e))return;n.uniform2fv(this.addr,e),mn(t,e)}}function T1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(pn(t,e))return;n.uniform3fv(this.addr,e),mn(t,e)}}function A1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(pn(t,e))return;n.uniform4fv(this.addr,e),mn(t,e)}}function R1(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(pn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),mn(t,e)}else{if(pn(t,i))return;a0.set(i),n.uniformMatrix2fv(this.addr,!1,a0),mn(t,i)}}function C1(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(pn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),mn(t,e)}else{if(pn(t,i))return;r0.set(i),n.uniformMatrix3fv(this.addr,!1,r0),mn(t,i)}}function I1(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(pn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),mn(t,e)}else{if(pn(t,i))return;s0.set(i),n.uniformMatrix4fv(this.addr,!1,s0),mn(t,i)}}function P1(n,e){let t=this.cache;e=Number(e),t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function L1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(pn(t,e))return;n.uniform2iv(this.addr,e),mn(t,e)}}function D1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(pn(t,e))return;n.uniform3iv(this.addr,e),mn(t,e)}}function N1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(pn(t,e))return;n.uniform4iv(this.addr,e),mn(t,e)}}function U1(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function F1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(pn(t,e))return;n.uniform2uiv(this.addr,e),mn(t,e)}}function O1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(pn(t,e))return;n.uniform3uiv(this.addr,e),mn(t,e)}}function B1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(pn(t,e))return;n.uniform4uiv(this.addr,e),mn(t,e)}}function hh(n){return n.version===0&&(n.compareFunction=Qu,n.needsUpdate=!0),n}function k1(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=hh(w0):r=S0,t.setTexture2D(e||r,s)}function z1(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||A0,s)}function H1(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=hh(E0):r=R0,t.setTextureCube(e||r,s)}function V1(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||T0,s)}function G1(n){switch(n){case 5126:return w1;case 35664:return E1;case 35665:return T1;case 35666:return A1;case 35674:return R1;case 35675:return C1;case 35676:return I1;case 5124:case 35670:return P1;case 35667:case 35671:return L1;case 35668:case 35672:return D1;case 35669:case 35673:return N1;case 5125:return U1;case 36294:return F1;case 36295:return O1;case 36296:return B1;case 35678:case 36198:case 36298:case 36306:case 35682:return k1;case 35679:case 36299:case 36307:return z1;case 35680:case 36300:case 36308:case 36293:return H1;case 36289:case 36303:case 36311:case 36292:return V1}}function W1(n,e){n.uniform1fv(this.addr,e)}function X1(n,e){let t=ia(e,this.size,2);n.uniform2fv(this.addr,t)}function q1(n,e){let t=ia(e,this.size,3);n.uniform3fv(this.addr,t)}function Y1(n,e){let t=ia(e,this.size,4);n.uniform4fv(this.addr,t)}function Z1(n,e){let t=ia(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function $1(n,e){let t=ia(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function J1(n,e){let t=ia(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function K1(n,e){n.uniform1iv(this.addr,e)}function j1(n,e){n.uniform2iv(this.addr,e)}function Q1(n,e){n.uniform3iv(this.addr,e)}function ey(n,e){n.uniform4iv(this.addr,e)}function ty(n,e){n.uniform1uiv(this.addr,e)}function ny(n,e){n.uniform2uiv(this.addr,e)}function iy(n,e){n.uniform3uiv(this.addr,e)}function sy(n,e){n.uniform4uiv(this.addr,e)}function ry(n,e,t){let i=this.cache,s=e.length,r=lh(t,s);pn(i,r)||(n.uniform1iv(this.addr,r),mn(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=hh(w0):a=S0;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function ay(n,e,t){let i=this.cache,s=e.length,r=lh(t,s);pn(i,r)||(n.uniform1iv(this.addr,r),mn(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||A0,r[a])}function oy(n,e,t){let i=this.cache,s=e.length,r=lh(t,s);pn(i,r)||(n.uniform1iv(this.addr,r),mn(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=hh(E0):a=R0;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function cy(n,e,t){let i=this.cache,s=e.length,r=lh(t,s);pn(i,r)||(n.uniform1iv(this.addr,r),mn(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||T0,r[a])}function ly(n){switch(n){case 5126:return W1;case 35664:return X1;case 35665:return q1;case 35666:return Y1;case 35674:return Z1;case 35675:return $1;case 35676:return J1;case 5124:case 35670:return K1;case 35667:case 35671:return j1;case 35668:case 35672:return Q1;case 35669:case 35673:return ey;case 5125:return ty;case 36294:return ny;case 36295:return iy;case 36296:return sy;case 35678:case 36198:case 36298:case 36306:case 35682:return ry;case 35679:case 36299:case 36307:return ay;case 35680:case 36300:case 36308:case 36293:return oy;case 36289:case 36303:case 36311:case 36292:return cy}}var hd=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=G1(t.type)}},ud=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=ly(t.type)}},dd=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],i)}}},od=/(\w+)(\])?(\[|\.)?/g;function o0(n,e){n.seq.push(e),n.map[e.id]=e}function hy(n,e,t){let i=n.name,s=i.length;for(od.lastIndex=0;;){let r=od.exec(i),a=od.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){o0(t,l===void 0?new hd(o,n,e):new ud(o,n,e));break}else{let u=t.map[o];u===void 0&&(u=new dd(o),o0(t,u)),t=u}}}var ta=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=e.getActiveUniform(t,a),c=e.getUniformLocation(t,o.name);hy(o,c,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],c=i[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&i.push(a)}return i}};function c0(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var uy=37297,dy=0;function fy(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}var l0=new st;function py(n){xt._getMatrix(l0,xt.workingColorSpace,n);let e=`mat3( ${l0.elements.map(t=>t.toFixed(4))} )`;switch(xt.getTransfer(n)){case Ba:return[e,"LinearTransferOETF"];case Nt:return[e,"sRGBTransferOETF"];default:return Ke("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function h0(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+fy(n.getShaderSource(e),o)}else return r}function my(n,e){let t=py(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var gy={[Fu]:"Linear",[Ou]:"Reinhard",[Bu]:"Cineon",[ku]:"ACESFilmic",[Hu]:"AgX",[Vu]:"Neutral",[zu]:"Custom"};function xy(n,e){let t=gy[e];return t===void 0?(Ke("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var sh=new B;function _y(){xt.getLuminanceCoefficients(sh);let n=sh.x.toFixed(4),e=sh.y.toFixed(4),t=sh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function vy(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Fo).join(`
`)}function yy(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function My(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function Fo(n){return n!==""}function u0(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function d0(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var by=/^[ \t]*#include +<([\w\d./]+)>/gm;function fd(n){return n.replace(by,Sy)}function Sy(n,e){let t=rt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return fd(t)}var wy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function f0(n){return n.replace(wy,Ey)}function Ey(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function p0(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var Ty={[To]:"SHADOWMAP_TYPE_PCF",[Jr]:"SHADOWMAP_TYPE_VSM"};function Ay(n){return Ty[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Ry={[vs]:"ENVMAP_MODE_REFRACTION"};function Cy(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":Ry[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Iy={[Uu]:"ENVMAP_BLENDING_MULTIPLY",[Ep]:"ENVMAP_BLENDING_MIX",[Tp]:"ENVMAP_BLENDING_ADD"};function Py(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":Iy[n.combine]||"ENVMAP_BLENDING_NONE"}function Ly(n,e,t,i){let s=n.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,c=Ay(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Cy(t),u=Py(t),d=vy(t),f=yy(r),m=s.createProgram(),v,p,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Fo).join(`
`),v.length>0&&(v+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Fo).join(`
`),p.length>0&&(p+=`
`)):(v=[p0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Fo).join(`
`),p=[p0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Di?"#define TONE_MAPPING":"",t.toneMapping!==Di?rt.tonemapping_pars_fragment:"",t.toneMapping!==Di?xy("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",rt.colorspace_pars_fragment,my("linearToOutputTexel",t.outputColorSpace),_y(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Fo).join(`
`)),a=fd(a),a=u0(a,t),a=d0(a,t),o=fd(o),o=u0(o,t),o=d0(o,t),a=f0(a),o=f0(o),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,v=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,p=["#define varying in",t.glslVersion===td?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===td?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let y=g+v+a,w=g+p+o,b=c0(s,s.VERTEX_SHADER,y),E=c0(s,s.FRAGMENT_SHADER,w);s.attachShader(m,b),s.attachShader(m,E),t.index0AttributeName!==void 0?s.bindAttribLocation(m,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function S(C){if(n.debug.checkShaderErrors){let L=s.getProgramInfoLog(m)||"",V=s.getShaderInfoLog(b)||"",U=s.getShaderInfoLog(E)||"",N=L.trim(),k=V.trim(),Y=U.trim(),W=!0,O=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(W=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,m,b,E);else{let q=h0(s,b,"vertex"),j=h0(s,E,"fragment");je("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+N+`
`+q+`
`+j)}else N!==""?Ke("WebGLProgram: Program Info Log:",N):(k===""||Y==="")&&(O=!1);O&&(C.diagnostics={runnable:W,programLog:N,vertexShader:{log:k,prefix:v},fragmentShader:{log:Y,prefix:p}})}s.deleteShader(b),s.deleteShader(E),x=new ta(s,m),T=My(s,m)}let x;this.getUniforms=function(){return x===void 0&&S(this),x};let T;this.getAttributes=function(){return T===void 0&&S(this),T};let I=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=s.getProgramParameter(m,uy)),I},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=dy++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=E,this}var Dy=0,pd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new md(e),t.set(e,i)),i}},md=class{constructor(e){this.id=Dy++,this.code=e,this.usedTimes=0}};function Ny(n){return n===ys||n===Do||n===No}function Uy(n,e,t,i,s,r){let a=new Ga,o=new pd,c=new Set,l=[],h=new Map,u=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(x){return c.add(x),x===0?"uv":`uv${x}`}function m(x,T,I,C,L,V){let U=C.fog,N=L.geometry,k=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?C.environment:null,Y=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,W=e.get(x.envMap||k,Y),O=d[x.type],q=i.precision;x.precision!==null&&(q=i.getMaxPrecision(x.precision),q!==x.precision&&Ke("WebGLProgram.getParameters:",x.precision,"not supported, using",q,"instead."));let j=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,ue=j!==void 0?j.length:0,Me=0;N.morphAttributes.position!==void 0&&(Me=1),N.morphAttributes.normal!==void 0&&(Me=2),N.morphAttributes.color!==void 0&&(Me=3);let Fe,K,ce,me;if(O){let Le=Fi[O];Fe=Le.vertexShader,K=Le.fragmentShader}else{Fe=x.vertexShader,K=x.fragmentShader;let Le=o.getVertexShaderStage(x),ht=o.getFragmentShaderStage(x);o.update(x,Le,ht),ce=Le.id,me=ht.id}let Ue=n.getRenderTarget(),we=n.state.buffers.depth.getReversed(),He=L.isInstancedMesh===!0,St=L.isBatchedMesh===!0,ze=!!x.map,qe=!!x.matcap,nt=!!W,he=nt&&W.isPMREMTexture===!0,be=!!x.aoMap,ge=!!x.lightMap,_e=!!x.bumpMap&&x.wireframe===!1,Ee=!!x.normalMap,Je=!!x.displacementMap,Pe=!!x.emissiveMap,ot=!!x.metalnessMap,it=!!x.roughnessMap,_t=x.anisotropy>0,G=x.clearcoat>0,zt=x.diffuseRoughness>0,ct=x.dispersion>0,Lt=x.retroreflectivity>0,Te=x.iridescence>0,Rt=x.sheen>0,D=x.transmission>0,F=_t&&!!x.anisotropyMap,M=G&&!!x.clearcoatMap,_=G&&!!x.clearcoatNormalMap,R=G&&!!x.clearcoatRoughnessMap,H=zt&&!!x.diffuseRoughnessMap,z=Te&&!!x.iridescenceMap,Q=Te&&!!x.iridescenceThicknessMap,ne=Rt&&!!x.sheenColorMap,Z=Rt&&!!x.sheenRoughnessMap,$=!!x.specularMap,re=!!x.specularColorMap,ae=!!x.specularIntensityMap,P=D&&!!x.transmissionMap,ie=D&&!!x.thicknessMap,de=!!x.gradientMap,fe=!!x.alphaMap,ye=x.alphaTest>0,Re=!!x.alphaHash,Ze=!!x.extensions,pe=Di;x.toneMapped&&(Ue===null||Ue.isXRRenderTarget===!0)&&(pe=n.toneMapping);let lt=he?W.isCompressedCubeTexture?W.image[0].mipmaps:W.mipmaps:null,Xe={shaderID:O,shaderType:x.type,shaderName:x.name,vertexShader:Fe,fragmentShader:K,defines:x.defines,customVertexShaderID:ce,customFragmentShaderID:me,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:q,batching:St,batchingColor:St&&L._colorsTexture!==null,instancing:He,instancingColor:He&&L.instanceColor!==null,instancingMorph:He&&L.morphTexture!==null,outputColorSpace:Ue===null?n.outputColorSpace:Ue.isXRRenderTarget===!0?Ue.texture.colorSpace:xt.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:ze,matcap:qe,envMap:nt,envMapMode:nt&&W.mapping,envMapPMREM:he,envMapMaxLod:he?lt.length-1:null,envMapSize:he?lt[0].width:null,aoMap:be,lightMap:ge,bumpMap:_e,normalMap:Ee,displacementMap:Je,emissiveMap:Pe,normalMapObjectSpace:Ee&&x.normalMapType===Ip,normalMapTangentSpace:Ee&&x.normalMapType===eh,packedNormalMap:Ee&&x.normalMapType===eh&&Ny(x.normalMap.format),metalnessMap:ot,roughnessMap:it,anisotropy:_t,anisotropyMap:F,clearcoat:G,clearcoatMap:M,clearcoatNormalMap:_,clearcoatRoughnessMap:R,diffuseRoughness:zt,diffuseRoughnessMap:H,dispersion:ct,retroreflection:Lt,iridescence:Te,iridescenceMap:z,iridescenceThicknessMap:Q,sheen:Rt,sheenColorMap:ne,sheenRoughnessMap:Z,specularMap:$,specularColorMap:re,specularIntensityMap:ae,transmission:D,transmissionMap:P,thicknessMap:ie,gradientMap:de,opaque:x.transparent===!1&&x.blending===Kr&&x.alphaToCoverage===!1,alphaMap:fe,alphaTest:ye,alphaHash:Re,combine:x.combine,mapUv:ze&&f(x.map.channel),aoMapUv:be&&f(x.aoMap.channel),lightMapUv:ge&&f(x.lightMap.channel),bumpMapUv:_e&&f(x.bumpMap.channel),normalMapUv:Ee&&f(x.normalMap.channel),displacementMapUv:Je&&f(x.displacementMap.channel),emissiveMapUv:Pe&&f(x.emissiveMap.channel),metalnessMapUv:ot&&f(x.metalnessMap.channel),roughnessMapUv:it&&f(x.roughnessMap.channel),anisotropyMapUv:F&&f(x.anisotropyMap.channel),clearcoatMapUv:M&&f(x.clearcoatMap.channel),clearcoatNormalMapUv:_&&f(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:R&&f(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:H&&f(x.diffuseRoughnessMap.channel),iridescenceMapUv:z&&f(x.iridescenceMap.channel),iridescenceThicknessMapUv:Q&&f(x.iridescenceThicknessMap.channel),sheenColorMapUv:ne&&f(x.sheenColorMap.channel),sheenRoughnessMapUv:Z&&f(x.sheenRoughnessMap.channel),specularMapUv:$&&f(x.specularMap.channel),specularColorMapUv:re&&f(x.specularColorMap.channel),specularIntensityMapUv:ae&&f(x.specularIntensityMap.channel),transmissionMapUv:P&&f(x.transmissionMap.channel),thicknessMapUv:ie&&f(x.thicknessMap.channel),alphaMapUv:fe&&f(x.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(Ee||_t),vertexNormals:!!N.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!N.attributes.uv&&(ze||fe),fog:!!U,useFog:x.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||N.attributes.normal===void 0&&Ee===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:we,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:N.attributes.position!==void 0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:ue,morphTextureStride:Me,numSunLights:T.sun.length,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numSunLightShadows:T.sunShadowMap.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbeGrids:V.filter(Le=>Le.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:n.shadowMap.enabled&&I.length>0,shadowMapType:n.shadowMap.type,toneMapping:pe,decodeVideoTexture:ze&&x.map.isVideoTexture===!0&&xt.getTransfer(x.map.colorSpace)===Nt,decodeVideoTextureEmissive:Pe&&x.emissiveMap.isVideoTexture===!0&&xt.getTransfer(x.emissiveMap.colorSpace)===Nt,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===ni,flipSided:x.side===Nn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Ze&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ze&&x.extensions.multiDraw===!0||St)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Xe.vertexUv1s=c.has(1),Xe.vertexUv2s=c.has(2),Xe.vertexUv3s=c.has(3),c.clear(),Xe}function v(x){let T=[];if(x.shaderID?T.push(x.shaderID):(T.push(x.customVertexShaderID),T.push(x.customFragmentShaderID)),x.defines!==void 0)for(let I in x.defines)T.push(I),T.push(x.defines[I]);return x.isRawShaderMaterial===!1&&(p(T,x),g(T,x)),T.push(x.customProgramCacheKey),T.join()}function p(x,T){x.push(T.precision),x.push(T.outputColorSpace),x.push(T.envMapMode),x.push(T.envMapPMREM),x.push(T.envMapMaxLod),x.push(T.envMapSize),x.push(T.mapUv),x.push(T.alphaMapUv),x.push(T.lightMapUv),x.push(T.aoMapUv),x.push(T.bumpMapUv),x.push(T.normalMapUv),x.push(T.displacementMapUv),x.push(T.emissiveMapUv),x.push(T.metalnessMapUv),x.push(T.roughnessMapUv),x.push(T.anisotropyMapUv),x.push(T.clearcoatMapUv),x.push(T.clearcoatNormalMapUv),x.push(T.clearcoatRoughnessMapUv),x.push(T.diffuseRoughnessMapUv),x.push(T.iridescenceMapUv),x.push(T.iridescenceThicknessMapUv),x.push(T.sheenColorMapUv),x.push(T.sheenRoughnessMapUv),x.push(T.specularMapUv),x.push(T.specularColorMapUv),x.push(T.specularIntensityMapUv),x.push(T.transmissionMapUv),x.push(T.thicknessMapUv),x.push(T.combine),x.push(T.fogExp2),x.push(T.sizeAttenuation),x.push(T.morphTargetsCount),x.push(T.numSunLights),x.push(T.numDirLights),x.push(T.numPointLights),x.push(T.numSpotLights),x.push(T.numSpotLightMaps),x.push(T.numHemiLights),x.push(T.numRectAreaLights),x.push(T.numSunLightShadows),x.push(T.numDirLightShadows),x.push(T.numPointLightShadows),x.push(T.numSpotLightShadows),x.push(T.numSpotLightShadowsWithMaps),x.push(T.numLightProbeGrids),x.push(T.shadowMapType),x.push(T.toneMapping),x.push(T.numClippingPlanes),x.push(T.numClipIntersection),x.push(T.depthPacking)}function g(x,T){a.disableAll(),T.instancing&&a.enable(0),T.instancingColor&&a.enable(1),T.instancingMorph&&a.enable(2),T.matcap&&a.enable(3),T.envMap&&a.enable(4),T.normalMapObjectSpace&&a.enable(5),T.normalMapTangentSpace&&a.enable(6),T.clearcoat&&a.enable(7),T.iridescence&&a.enable(8),T.alphaTest&&a.enable(9),T.vertexColors&&a.enable(10),T.vertexAlphas&&a.enable(11),T.vertexUv1s&&a.enable(12),T.vertexUv2s&&a.enable(13),T.vertexUv3s&&a.enable(14),T.vertexTangents&&a.enable(15),T.anisotropy&&a.enable(16),T.alphaHash&&a.enable(17),T.batching&&a.enable(18),T.dispersion&&a.enable(19),T.retroreflection&&a.enable(24),T.diffuseRoughness&&a.enable(25),T.batchingColor&&a.enable(20),T.gradientMap&&a.enable(21),T.packedNormalMap&&a.enable(22),T.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),T.fog&&a.enable(0),T.useFog&&a.enable(1),T.flatShading&&a.enable(2),T.logarithmicDepthBuffer&&a.enable(3),T.reversedDepthBuffer&&a.enable(4),T.skinning&&a.enable(5),T.morphTargets&&a.enable(6),T.morphNormals&&a.enable(7),T.morphColors&&a.enable(8),T.premultipliedAlpha&&a.enable(9),T.shadowMapEnabled&&a.enable(10),T.doubleSided&&a.enable(11),T.flipSided&&a.enable(12),T.useDepthPacking&&a.enable(13),T.dithering&&a.enable(14),T.transmission&&a.enable(15),T.sheen&&a.enable(16),T.opaque&&a.enable(17),T.pointsUvs&&a.enable(18),T.decodeVideoTexture&&a.enable(19),T.decodeVideoTextureEmissive&&a.enable(20),T.alphaToCoverage&&a.enable(21),T.numLightProbeGrids>0&&a.enable(22),T.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function y(x){let T=d[x.type],I;if(T){let C=Fi[T];I=$p.clone(C.uniforms)}else I=x.uniforms;return I}function w(x,T){let I=h.get(T);return I!==void 0?++I.usedTimes:(I=new Ly(n,T,x,s),l.push(I),h.set(T,I)),I}function b(x){if(--x.usedTimes===0){let T=l.indexOf(x);l[T]=l[l.length-1],l.pop(),h.delete(x.cacheKey),x.destroy()}}function E(x){o.remove(x)}function S(){o.dispose()}return{getParameters:m,getProgramCacheKey:v,getUniforms:y,acquireProgram:w,releaseProgram:b,releaseShaderCache:E,programs:l,dispose:S}}function Fy(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,c){n.get(a)[o]=c}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function Oy(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function m0(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function g0(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,m,v,p,g){let y=n[e];return y===void 0?(y={id:d.id,object:d,geometry:f,material:m,materialVariant:a(d),groupOrder:v,renderOrder:d.renderOrder,z:p,group:g},n[e]=y):(y.id=d.id,y.object=d,y.geometry=f,y.material=m,y.materialVariant=a(d),y.groupOrder=v,y.renderOrder=d.renderOrder,y.z=p,y.group=g),e++,y}function c(d,f,m,v,p,g,y){y.reversedDepth===!0&&(p=-p);let w=o(d,f,m,v,p,g);m.transmission>0?i.push(w):m.transparent===!0?s.push(w):t.push(w)}function l(d,f,m,v,p,g){let y=o(d,f,m,v,p,g);m.transmission>0?i.unshift(y):m.transparent===!0?s.unshift(y):t.unshift(y)}function h(d,f){t.length>1&&t.sort(d||Oy),i.length>1&&i.sort(f||m0),s.length>1&&s.sort(f||m0)}function u(){for(let d=e,f=n.length;d<f;d++){let m=n[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:c,unshift:l,finish:u,sort:h}}function By(){let n=new WeakMap;function e(i,s){let r=n.get(i),a;return r===void 0?(a=new g0,n.set(i,[a])):s>=r.length?(a=new g0,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function ky(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new B,color:new et};break;case"SpotLight":t={position:new B,direction:new B,color:new et,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new B,color:new et,distance:0,decay:0};break;case"HemisphereLight":t={direction:new B,skyColor:new et,groundColor:new et};break;case"RectAreaLight":t={color:new et,position:new B,halfWidth:new B,halfHeight:new B};break}return n[e.id]=t,t}}}function zy(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Se};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Se};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Se,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var Hy=0;function Vy(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Gy(n){let e=new ky,t=zy(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new B,r=new Qe,a=new Qe;function o(l){let h=0,u=0,d=0,f=0,m=0,v=0,p=0,g=0,y=0,w=0,b=0,E=0,S=0,x=0,T=0,I=0;l.sort(Vy);for(let L=0,V=l.length;L<V;L++){let U=l[L],N=U.color,k=U.intensity,Y=U.distance,W=null;if(U.shadow&&U.shadow.map&&(U.shadow.map.texture.format===ys?W=U.shadow.map.texture:W=U.shadow.map.depthTexture||U.shadow.map.texture),U.isAmbientLight)h+=N.r*k,u+=N.g*k,d+=N.b*k;else if(U.isSunLight){let O=e.get(U);if(O.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let q=U.shadow,j=t.get(U);j.shadowIntensity=q.intensity,j.shadowBias=q.bias,j.shadowNormalBias=q.normalBias,j.shadowRadius=q.radius,j.shadowMapSize.copy(q.mapSize).multiply(q.getFrameExtents()),i.sunShadow[m]=j,i.sunShadowMap[m]=W;let ue=q.getViewportCount();for(let Me=0;Me<ue;Me++)i.sunShadowMatrix[v+Me]=q.getMatrix(Me),i.sunShadowCascade[v+Me]=q._cascadeData[Me];v+=ue,m++}i.sun[f]=O,f++}else if(U.isDirectionalLight){let O=e.get(U);if(O.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let q=U.shadow,j=t.get(U);j.shadowIntensity=q.intensity,j.shadowBias=q.bias,j.shadowNormalBias=q.normalBias,j.shadowRadius=q.radius,j.shadowMapSize=q.mapSize,i.directionalShadow[p]=j,i.directionalShadowMap[p]=W,i.directionalShadowMatrix[p]=U.shadow.matrix,E++}i.directional[p]=O,p++}else if(U.isSpotLight){let O=e.get(U);O.position.setFromMatrixPosition(U.matrixWorld),O.color.copy(N).multiplyScalar(k),O.distance=Y,O.coneCos=Math.cos(U.angle),O.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),O.decay=U.decay,i.spot[y]=O;let q=U.shadow;if(U.map&&(i.spotLightMap[T]=U.map,T++,q.updateMatrices(U),U.castShadow&&I++),i.spotLightMatrix[y]=q.matrix,U.castShadow){let j=t.get(U);j.shadowIntensity=q.intensity,j.shadowBias=q.bias,j.shadowNormalBias=q.normalBias,j.shadowRadius=q.radius,j.shadowMapSize=q.mapSize,i.spotShadow[y]=j,i.spotShadowMap[y]=W,x++}y++}else if(U.isRectAreaLight){let O=e.get(U);O.color.copy(N).multiplyScalar(k),O.halfWidth.set(U.width*.5,0,0),O.halfHeight.set(0,U.height*.5,0),i.rectArea[w]=O,w++}else if(U.isPointLight){let O=e.get(U);if(O.color.copy(U.color).multiplyScalar(U.intensity),O.distance=U.distance,O.decay=U.decay,U.castShadow){let q=U.shadow,j=t.get(U);j.shadowIntensity=q.intensity,j.shadowBias=q.bias,j.shadowNormalBias=q.normalBias,j.shadowRadius=q.radius,j.shadowMapSize=q.mapSize,j.shadowCameraNear=q.camera.near,j.shadowCameraFar=q.camera.far,i.pointShadow[g]=j,i.pointShadowMap[g]=W,i.pointShadowMatrix[g]=U.shadow.matrix,S++}i.point[g]=O,g++}else if(U.isHemisphereLight){let O=e.get(U);O.skyColor.copy(U.color).multiplyScalar(k),O.groundColor.copy(U.groundColor).multiplyScalar(k),i.hemi[b]=O,b++}}w>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=De.LTC_FLOAT_1,i.rectAreaLTC2=De.LTC_FLOAT_2):(i.rectAreaLTC1=De.LTC_HALF_1,i.rectAreaLTC2=De.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;let C=i.hash;(C.sunLength!==f||C.directionalLength!==p||C.pointLength!==g||C.spotLength!==y||C.rectAreaLength!==w||C.hemiLength!==b||C.numSunShadows!==m||C.numDirectionalShadows!==E||C.numPointShadows!==S||C.numSpotShadows!==x||C.numSpotMaps!==T)&&(i.sun.length=f,i.directional.length=p,i.spot.length=y,i.rectArea.length=w,i.point.length=g,i.hemi.length=b,i.sunShadow.length=m,i.sunShadowMap.length=m,i.sunShadowMatrix.length=v,i.sunShadowCascade.length=v,i.directionalShadow.length=E,i.directionalShadowMap.length=E,i.directionalShadowMatrix.length=E,i.pointShadow.length=S,i.pointShadowMap.length=S,i.pointShadowMatrix.length=S,i.spotShadow.length=x,i.spotShadowMap.length=x,i.spotLightMatrix.length=x+T-I,i.spotLightMap.length=T,i.numSpotLightShadowsWithMaps=I,C.sunLength=f,C.directionalLength=p,C.pointLength=g,C.spotLength=y,C.rectAreaLength=w,C.hemiLength=b,C.numSunShadows=m,C.numDirectionalShadows=E,C.numPointShadows=S,C.numSpotShadows=x,C.numSpotMaps=T,i.version=Hy++)}function c(l,h){let u=0,d=0,f=0,m=0,v=0,p=0,g=h.matrixWorldInverse;for(let y=0,w=l.length;y<w;y++){let b=l[y];if(b.isSunLight){let E=i.sun[u];E.direction.setFromMatrixPosition(b.matrixWorld),E.direction.transformDirection(g),u++}else if(b.isDirectionalLight){let E=i.directional[d];E.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(g),d++}else if(b.isSpotLight){let E=i.spot[m];E.position.setFromMatrixPosition(b.matrixWorld),E.position.applyMatrix4(g),E.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(g),m++}else if(b.isRectAreaLight){let E=i.rectArea[v];E.position.setFromMatrixPosition(b.matrixWorld),E.position.applyMatrix4(g),a.identity(),r.copy(b.matrixWorld),r.premultiply(g),a.extractRotation(r),E.halfWidth.set(b.width*.5,0,0),E.halfHeight.set(0,b.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),v++}else if(b.isPointLight){let E=i.point[f];E.position.setFromMatrixPosition(b.matrixWorld),E.position.applyMatrix4(g),f++}else if(b.isHemisphereLight){let E=i.hemi[p];E.direction.setFromMatrixPosition(b.matrixWorld),E.direction.transformDirection(g),p++}}}return{setup:o,setupView:c,state:i}}function x0(n){let e=new Gy(n),t=[],i=[],s=[];function r(u){h.camera=u,t.length=0,i.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):t.push(u)}function o(u){i.push(u)}function c(){e.setup(t),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function l(u){e.setupView(t,u)}let h={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function Wy(n){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new x0(n),e.set(s,[o])):r>=a.length?(o=new x0(n),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var Xy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,qy=`uniform sampler2D shadow_pass;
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
}`,Yy=[new B(1,0,0),new B(-1,0,0),new B(0,1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1)],Zy=[new B(0,-1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1),new B(0,-1,0),new B(0,-1,0)],_0=new Qe,Uo=new B,cd=new B;function $y(n,e,t){let i=new fs,s=new Se,r=new Se,a=new yt,o=new _o,c=new vo,l={},h=t.maxTextureSize,u={[_s]:Nn,[Nn]:_s,[ni]:ni},d=new dn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Se},radius:{value:4}},vertexShader:Xy,fragmentShader:qy}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let m=new nn;m.setAttribute("position",new hn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new at(m,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=To;let g=this.type;this.render=function(S,x,T){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||S.length===0)return;this.type===ap&&(Ke("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=To);let I=n.getRenderTarget(),C=n.getActiveCubeFace(),L=n.getActiveMipmapLevel(),V=n.state;V.setBlending(Ys),V.buffers.depth.getReversed()===!0?V.buffers.color.setClear(0,0,0,0):V.buffers.color.setClear(1,1,1,1),V.buffers.depth.setTest(!0),V.setScissorTest(!1);let U=g!==this.type;U&&x.traverse(function(N){N.material&&(Array.isArray(N.material)?N.material.forEach(k=>k.needsUpdate=!0):N.material.needsUpdate=!0)});for(let N=0,k=S.length;N<k;N++){let Y=S[N],W=Y.shadow;if(W===void 0){Ke("WebGLShadowMap:",Y,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;s.copy(W.mapSize);let O=W.getFrameExtents();s.multiply(O),r.copy(W.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/O.x),s.x=r.x*O.x,W.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/O.y),s.y=r.y*O.y,W.mapSize.y=r.y));let q=n.state.buffers.depth.getReversed();if(W.camera._reversedDepth=q,W.map===null||U===!0){if(W.map!==null&&(W.map.depthTexture!==null&&(W.map.depthTexture.dispose(),W.map.depthTexture=null),W.map.dispose()),this.type===Jr){if(Y.isPointLight){Ke("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}W.map=new qn(s.x,s.y,{format:ys,type:ii,minFilter:un,magFilter:un,generateMipmaps:!1}),W.map.texture.name=Y.name+".shadowMap",W.map.depthTexture=new Zi(s.x,s.y,Un),W.map.depthTexture.name=Y.name+".shadowMapDepth",W.map.depthTexture.format=Ai,W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=Wt,W.map.depthTexture.magFilter=Wt}else Y.isPointLight?(W.map=new Oo(s.x),W.map.depthTexture=new no(s.x,_i)):(W.map=new qn(s.x,s.y),W.map.depthTexture=new Zi(s.x,s.y,_i)),W.map.depthTexture.name=Y.name+".shadowMap",W.map.depthTexture.format=Ai,this.type===To?(W.map.depthTexture.compareFunction=q?ju:Ku,W.map.depthTexture.minFilter=un,W.map.depthTexture.magFilter=un):(W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=Wt,W.map.depthTexture.magFilter=Wt);W.camera.updateProjectionMatrix()}W.map.isWebGLCubeRenderTarget!==!0&&(W.map.width!==s.x||W.map.height!==s.y)&&W.map.setSize(s.x,s.y);let j=W.map.isWebGLCubeRenderTarget?6:W.getViewportCount();Y.isPointLight!==!0&&W.updateMatrices(Y,T);let ue=(W.camera.layers.mask&4294967294)!==0?W.camera.layers:T.layers;for(let Me=0;Me<j;Me++){let Fe=W.getCamera(Me);if(Y.isPointLight){let K=W.camera,ce=W.matrix,me=Y.distance||K.far;me!==K.far&&(K.far=me,K.updateProjectionMatrix()),Uo.setFromMatrixPosition(Y.matrixWorld),K.position.copy(Uo),cd.copy(K.position),cd.add(Yy[Me]),K.up.copy(Zy[Me]),K.lookAt(cd),K.updateMatrixWorld(),ce.makeTranslation(-Uo.x,-Uo.y,-Uo.z),_0.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),W._frustum.setFromProjectionMatrix(_0,K.coordinateSystem,K.reversedDepth)}if(W.map.isWebGLCubeRenderTarget)n.setRenderTarget(W.map,Me),n.clear();else{Me===0&&(n.setRenderTarget(W.map),n.clear());let K=W.getViewport(Me);a.set(r.x*K.x,r.y*K.y,r.x*K.z,r.y*K.w),V.viewport(a)}i=W.getFrustum(Me),b(x,T,Fe,Y,ue,this.type)}W.isPointLightShadow!==!0&&this.type===Jr&&y(W,T),W.needsUpdate=!1}g=this.type,p.needsUpdate=!1,n.setRenderTarget(I,C,L)};function y(S,x){let T=e.update(v);d.defines.VSM_SAMPLES!==S.blurSamples&&(d.defines.VSM_SAMPLES=S.blurSamples,f.defines.VSM_SAMPLES=S.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),S.mapPass===null?S.mapPass=new qn(s.x,s.y,{format:ys,type:ii}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),d.uniforms.shadow_pass.value=S.map.depthTexture,d.uniforms.resolution.value.set(S.map.width,S.map.height),d.uniforms.radius.value=S.radius,n.setRenderTarget(S.mapPass),n.clear(),n.renderBufferDirect(x,null,T,d,v,null),f.uniforms.shadow_pass.value=S.mapPass.texture,f.uniforms.resolution.value.set(S.map.width,S.map.height),f.uniforms.radius.value=S.radius,n.setRenderTarget(S.map),n.clear(),n.renderBufferDirect(x,null,T,f,v,null)}function w(S,x,T,I){let C=null,L=T.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(L!==void 0)C=L;else if(C=T.isPointLight===!0?c:o,n.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let V=C.uuid,U=x.uuid,N=l[V];N===void 0&&(N={},l[V]=N);let k=N[U];k===void 0&&(k=C.clone(),N[U]=k,x.addEventListener("dispose",E)),C=k}if(C.visible=x.visible,C.wireframe=x.wireframe,I===Jr?C.side=x.shadowSide!==null?x.shadowSide:x.side:C.side=x.shadowSide!==null?x.shadowSide:u[x.side],C.alphaMap=x.alphaMap,C.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,C.map=x.map,C.clipShadows=x.clipShadows,C.clippingPlanes=x.clippingPlanes,C.clipIntersection=x.clipIntersection,C.displacementMap=x.displacementMap,C.displacementScale=x.displacementScale,C.displacementBias=x.displacementBias,C.wireframeLinewidth=x.wireframeLinewidth,C.linewidth=x.linewidth,T.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let V=n.properties.get(C);V.light=T}return C}function b(S,x,T,I,C,L){if(S.visible===!1)return;if(S.layers.test(C)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&L===Jr)&&(!S.frustumCulled||S.intersectsFrustum(i))){S.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,S.matrixWorld);let N=e.update(S),k=S.material;if(Array.isArray(k)){let Y=N.groups;for(let W=0,O=Y.length;W<O;W++){let q=Y[W],j=k[q.materialIndex];if(j&&j.visible){let ue=w(S,j,I,L);S.onBeforeShadow(n,S,x,T,N,ue,q),n.renderBufferDirect(T,null,N,ue,S,q),S.onAfterShadow(n,S,x,T,N,ue,q)}}}else if(k.visible){let Y=w(S,k,I,L);S.onBeforeShadow(n,S,x,T,N,Y,null),n.renderBufferDirect(T,null,N,Y,S,null),S.onAfterShadow(n,S,x,T,N,Y,null)}}let U=S.children;for(let N=0,k=U.length;N<k;N++)b(U[N],x,T,I,C,L)}function E(S){S.target.removeEventListener("dispose",E);for(let T in l){let I=l[T],C=S.target.uuid;C in I&&(I[C].dispose(),delete I[C])}}}function Jy(n,e){function t(){let P=!1,ie=new yt,de=null,fe=new yt(0,0,0,0);return{setMask:function(ye){de!==ye&&!P&&(n.colorMask(ye,ye,ye,ye),de=ye)},setLocked:function(ye){P=ye},setClear:function(ye,Re,Ze,pe,lt){lt===!0&&(ye*=pe,Re*=pe,Ze*=pe),ie.set(ye,Re,Ze,pe),fe.equals(ie)===!1&&(n.clearColor(ye,Re,Ze,pe),fe.copy(ie))},reset:function(){P=!1,de=null,fe.set(-1,0,0,0)}}}function i(){let P=!1,ie=!1,de=null,fe=null,ye=null;return{setReversed:function(Re){if(ie!==Re){let Ze=e.get("EXT_clip_control");Re?Ze.clipControlEXT(Ze.LOWER_LEFT_EXT,Ze.ZERO_TO_ONE_EXT):Ze.clipControlEXT(Ze.LOWER_LEFT_EXT,Ze.NEGATIVE_ONE_TO_ONE_EXT),ie=Re;let pe=ye;ye=null,this.setClear(pe)}},getReversed:function(){return ie},setTest:function(Re){Re?we(n.DEPTH_TEST):He(n.DEPTH_TEST)},setMask:function(Re){de!==Re&&!P&&(n.depthMask(Re),de=Re)},setFunc:function(Re){if(ie&&(Re=zp[Re]),fe!==Re){switch(Re){case Hc:n.depthFunc(n.NEVER);break;case Vc:n.depthFunc(n.ALWAYS);break;case Gc:n.depthFunc(n.LESS);break;case Nr:n.depthFunc(n.LEQUAL);break;case Wc:n.depthFunc(n.EQUAL);break;case Xc:n.depthFunc(n.GEQUAL);break;case qc:n.depthFunc(n.GREATER);break;case Yc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}fe=Re}},setLocked:function(Re){P=Re},setClear:function(Re){ye!==Re&&(ye=Re,ie&&(Re=1-Re),n.clearDepth(Re))},reset:function(){P=!1,de=null,fe=null,ye=null,ie=!1}}}function s(){let P=!1,ie=null,de=null,fe=null,ye=null,Re=null,Ze=null,pe=null,lt=null;return{setTest:function(Xe){P||(Xe?we(n.STENCIL_TEST):He(n.STENCIL_TEST))},setMask:function(Xe){ie!==Xe&&!P&&(n.stencilMask(Xe),ie=Xe)},setFunc:function(Xe,Le,ht){(de!==Xe||fe!==Le||ye!==ht)&&(n.stencilFunc(Xe,Le,ht),de=Xe,fe=Le,ye=ht)},setOp:function(Xe,Le,ht){(Re!==Xe||Ze!==Le||pe!==ht)&&(n.stencilOp(Xe,Le,ht),Re=Xe,Ze=Le,pe=ht)},setLocked:function(Xe){P=Xe},setClear:function(Xe){lt!==Xe&&(n.clearStencil(Xe),lt=Xe)},reset:function(){P=!1,ie=null,de=null,fe=null,ye=null,Re=null,Ze=null,pe=null,lt=null}}}let r=new t,a=new i,o=new s,c={},l=new WeakMap,h={},u={},d={},f=new WeakMap,m=[],v=null,p=!1,g=null,y=null,w=null,b=null,E=null,S=null,x=null,T=new et(0,0,0),I=0,C=!1,L=null,V=null,U=null,N=null,k=null,Y=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),W=!1,O=0,q=n.getParameter(n.VERSION);q.indexOf("WebGL")!==-1?(O=parseFloat(/^WebGL (\d)/.exec(q)[1]),W=O>=1):q.indexOf("OpenGL ES")!==-1&&(O=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),W=O>=2);let j=null,ue={},Me=n.getParameter(n.SCISSOR_BOX),Fe=n.getParameter(n.VIEWPORT),K=new yt().fromArray(Me),ce=new yt().fromArray(Fe);function me(P,ie,de,fe){let ye=new Uint8Array(4),Re=n.createTexture();n.bindTexture(P,Re),n.texParameteri(P,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(P,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ze=0;Ze<de;Ze++)P===n.TEXTURE_3D||P===n.TEXTURE_2D_ARRAY?n.texImage3D(ie,0,n.RGBA,1,1,fe,0,n.RGBA,n.UNSIGNED_BYTE,ye):n.texImage2D(ie+Ze,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ye);return Re}let Ue={};Ue[n.TEXTURE_2D]=me(n.TEXTURE_2D,n.TEXTURE_2D,1),Ue[n.TEXTURE_CUBE_MAP]=me(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ue[n.TEXTURE_2D_ARRAY]=me(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Ue[n.TEXTURE_3D]=me(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),we(n.DEPTH_TEST),a.setFunc(Nr),Ee(!1),Je(Iu),we(n.CULL_FACE),ge(Ys);function we(P){h[P]!==!0&&(n.enable(P),h[P]=!0)}function He(P){h[P]!==!1&&(n.disable(P),h[P]=!1)}function St(P,ie){return P===n.FRAMEBUFFER?d[n.DRAW_FRAMEBUFFER]===ie&&d[n.READ_FRAMEBUFFER]===ie?!1:(n.bindFramebuffer(n.FRAMEBUFFER,ie),d[n.DRAW_FRAMEBUFFER]=ie,d[n.READ_FRAMEBUFFER]=ie,!0):d[P]===ie?!1:(n.bindFramebuffer(P,ie),d[P]=ie,!0)}function ze(P){return P===n.FRAMEBUFFER&&(P=n.DRAW_FRAMEBUFFER),d[P]||null}function qe(P,ie){let de=m,fe=!1;if(P){de=f.get(ie),de===void 0&&(de=[],f.set(ie,de));let ye=P.textures;if(de.length!==ye.length||de[0]!==n.COLOR_ATTACHMENT0){for(let Re=0,Ze=ye.length;Re<Ze;Re++)de[Re]=n.COLOR_ATTACHMENT0+Re;de.length=ye.length,fe=!0}}else de[0]!==n.BACK&&(de[0]=n.BACK,fe=!0);fe&&n.drawBuffers(de)}function nt(P){return v!==P?(n.useProgram(P),v=P,!0):!1}let he={[$s]:n.FUNC_ADD,[cp]:n.FUNC_SUBTRACT,[lp]:n.FUNC_REVERSE_SUBTRACT};he[hp]=n.MIN,he[up]=n.MAX;let be={[dp]:n.ZERO,[fp]:n.ONE,[pp]:n.SRC_COLOR,[Du]:n.SRC_ALPHA,[yp]:n.SRC_ALPHA_SATURATE,[_p]:n.DST_COLOR,[gp]:n.DST_ALPHA,[mp]:n.ONE_MINUS_SRC_COLOR,[Nu]:n.ONE_MINUS_SRC_ALPHA,[vp]:n.ONE_MINUS_DST_COLOR,[xp]:n.ONE_MINUS_DST_ALPHA,[Mp]:n.CONSTANT_COLOR,[bp]:n.ONE_MINUS_CONSTANT_COLOR,[Sp]:n.CONSTANT_ALPHA,[wp]:n.ONE_MINUS_CONSTANT_ALPHA};function ge(P,ie,de,fe,ye,Re,Ze,pe,lt,Xe){if(P===Ys){p===!0&&(He(n.BLEND),p=!1);return}if(p===!1&&(we(n.BLEND),p=!0),P!==op){if(P!==g||Xe!==C){if((y!==$s||E!==$s)&&(n.blendEquation(n.FUNC_ADD),y=$s,E=$s),Xe)switch(P){case Kr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Zs:n.blendFunc(n.ONE,n.ONE);break;case Pu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Lu:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:je("WebGLState: Invalid blending: ",P);break}else switch(P){case Kr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Zs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Pu:je("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Lu:je("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:je("WebGLState: Invalid blending: ",P);break}w=null,b=null,S=null,x=null,T.set(0,0,0),I=0,g=P,C=Xe}return}ye=ye||ie,Re=Re||de,Ze=Ze||fe,(ie!==y||ye!==E)&&(n.blendEquationSeparate(he[ie],he[ye]),y=ie,E=ye),(de!==w||fe!==b||Re!==S||Ze!==x)&&(n.blendFuncSeparate(be[de],be[fe],be[Re],be[Ze]),w=de,b=fe,S=Re,x=Ze),(pe.equals(T)===!1||lt!==I)&&(n.blendColor(pe.r,pe.g,pe.b,lt),T.copy(pe),I=lt),g=P,C=!1}function _e(P,ie){P.side===ni?He(n.CULL_FACE):we(n.CULL_FACE);let de=P.side===Nn;ie&&(de=!de),Ee(de),P.blending===Kr&&P.transparent===!1?ge(Ys):ge(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),a.setFunc(P.depthFunc),a.setTest(P.depthTest),a.setMask(P.depthWrite),r.setMask(P.colorWrite);let fe=P.stencilWrite;o.setTest(fe),fe&&(o.setMask(P.stencilWriteMask),o.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),o.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),ot(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?we(n.SAMPLE_ALPHA_TO_COVERAGE):He(n.SAMPLE_ALPHA_TO_COVERAGE)}function Ee(P){L!==P&&(P?n.frontFace(n.CW):n.frontFace(n.CCW),L=P)}function Je(P){P!==sp?(we(n.CULL_FACE),P!==V&&(P===Iu?n.cullFace(n.BACK):P===rp?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):He(n.CULL_FACE),V=P}function Pe(P){P!==U&&(W&&n.lineWidth(P),U=P)}function ot(P,ie,de){P?(we(n.POLYGON_OFFSET_FILL),(N!==ie||k!==de)&&(N=ie,k=de,a.getReversed()&&(ie=-ie,de=-de),n.polygonOffset(ie,de))):He(n.POLYGON_OFFSET_FILL)}function it(P){P?we(n.SCISSOR_TEST):He(n.SCISSOR_TEST)}function _t(P){P===void 0&&(P=n.TEXTURE0+Y-1),j!==P&&(n.activeTexture(P),j=P)}function G(P,ie,de){de===void 0&&(j===null?de=n.TEXTURE0+Y-1:de=j);let fe=ue[de];fe===void 0&&(fe={type:void 0,texture:void 0},ue[de]=fe),(fe.type!==P||fe.texture!==ie)&&(j!==de&&(n.activeTexture(de),j=de),n.bindTexture(P,ie||Ue[P]),fe.type=P,fe.texture=ie)}function zt(){let P=ue[j];P!==void 0&&P.type!==void 0&&(n.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function ct(){try{n.compressedTexImage2D(...arguments)}catch(P){je("WebGLState:",P)}}function Lt(){try{n.compressedTexImage3D(...arguments)}catch(P){je("WebGLState:",P)}}function Te(){try{n.texSubImage2D(...arguments)}catch(P){je("WebGLState:",P)}}function Rt(){try{n.texSubImage3D(...arguments)}catch(P){je("WebGLState:",P)}}function D(){try{n.compressedTexSubImage2D(...arguments)}catch(P){je("WebGLState:",P)}}function F(){try{n.compressedTexSubImage3D(...arguments)}catch(P){je("WebGLState:",P)}}function M(){try{n.texStorage2D(...arguments)}catch(P){je("WebGLState:",P)}}function _(){try{n.texStorage3D(...arguments)}catch(P){je("WebGLState:",P)}}function R(){try{n.texImage2D(...arguments)}catch(P){je("WebGLState:",P)}}function H(){try{n.texImage3D(...arguments)}catch(P){je("WebGLState:",P)}}function z(P){return u[P]!==void 0?u[P]:n.getParameter(P)}function Q(P,ie){u[P]!==ie&&(n.pixelStorei(P,ie),u[P]=ie)}function ne(P){K.equals(P)===!1&&(n.scissor(P.x,P.y,P.z,P.w),K.copy(P))}function Z(P){ce.equals(P)===!1&&(n.viewport(P.x,P.y,P.z,P.w),ce.copy(P))}function $(P,ie){let de=l.get(ie);de===void 0&&(de=new WeakMap,l.set(ie,de));let fe=de.get(P);fe===void 0&&(fe=n.getUniformBlockIndex(ie,P.name),n.uniformBlockBinding(ie,fe,fe),de.set(P,fe))}function re(P,ie,de){let ye=l.get(ie).get(P);c[ye]!==de&&(n.bindBufferBase(n.UNIFORM_BUFFER,ye,de),c[ye]=de)}function ae(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},u={},j=null,ue={},d={},c={},f=new WeakMap,m=[],v=null,p=!1,g=null,y=null,w=null,b=null,E=null,S=null,x=null,T=new et(0,0,0),I=0,C=!1,L=null,V=null,U=null,N=null,k=null,K.set(0,0,n.canvas.width,n.canvas.height),ce.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:we,disable:He,bindFramebuffer:St,getBoundFramebuffer:ze,drawBuffers:qe,useProgram:nt,setBlending:ge,setMaterial:_e,setFlipSided:Ee,setCullFace:Je,setLineWidth:Pe,setPolygonOffset:ot,setScissorTest:it,activeTexture:_t,bindTexture:G,unbindTexture:zt,compressedTexImage2D:ct,compressedTexImage3D:Lt,texImage2D:R,texImage3D:H,pixelStorei:Q,getParameter:z,updateUBOMapping:$,uniformBlockBinding:re,texStorage2D:M,texStorage3D:_,texSubImage2D:Te,texSubImage3D:Rt,compressedTexSubImage2D:D,compressedTexSubImage3D:F,scissor:ne,viewport:Z,reset:ae}}function Ky(n,e,t,i,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Se,h=new WeakMap,u=new Set,d,f=new WeakMap,m=new Set,v=new FinalizationRegistry(M=>m.delete(M)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(M,_){return p?new OffscreenCanvas(M,_):ka("canvas")}function y(M,_,R){let H=1,z=F(M);if((z.width>R||z.height>R)&&(H=R/Math.max(z.width,z.height)),H<1)if(typeof HTMLImageElement<"u"&&M instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&M instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&M instanceof ImageBitmap||typeof VideoFrame<"u"&&M instanceof VideoFrame){let Q=Math.floor(H*z.width),ne=Math.floor(H*z.height);d===void 0&&(d=g(Q,ne));let Z=_?g(Q,ne):d;return Z.width=Q,Z.height=ne,Z.getContext("2d").drawImage(M,0,0,Q,ne),Ke("WebGLRenderer: Texture has been resized from ("+z.width+"x"+z.height+") to ("+Q+"x"+ne+")."),Z}else return"data"in M&&Ke("WebGLRenderer: Image in DataTexture is too big ("+z.width+"x"+z.height+")."),M;return M}function w(M){return M.type===Un&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:M.generateMipmaps}function b(M){n.generateMipmap(M)}function E(M){return M.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:M.isWebGL3DRenderTarget?n.TEXTURE_3D:M.isWebGLArrayRenderTarget||M.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function S(M,_,R,H,z,Q=!1){if(M!==null){if(n[M]!==void 0)return n[M];Ke("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+M+"'")}let ne;H&&(ne=e.get("EXT_texture_norm16"),ne||Ke("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Z=_;if(_===n.RED&&(R===n.FLOAT&&(Z=n.R32F),R===n.HALF_FLOAT&&(Z=n.R16F),R===n.UNSIGNED_BYTE&&(Z=n.R8),R===n.UNSIGNED_SHORT&&ne&&(Z=ne.R16_EXT),R===n.SHORT&&ne&&(Z=ne.R16_SNORM_EXT)),_===n.RED_INTEGER&&(R===n.UNSIGNED_BYTE&&(Z=n.R8UI),R===n.UNSIGNED_SHORT&&(Z=n.R16UI),R===n.UNSIGNED_INT&&(Z=n.R32UI),R===n.BYTE&&(Z=n.R8I),R===n.SHORT&&(Z=n.R16I),R===n.INT&&(Z=n.R32I)),_===n.RG&&(R===n.FLOAT&&(Z=n.RG32F),R===n.HALF_FLOAT&&(Z=n.RG16F),R===n.UNSIGNED_BYTE&&(Z=n.RG8),R===n.UNSIGNED_SHORT&&ne&&(Z=ne.RG16_EXT),R===n.SHORT&&ne&&(Z=ne.RG16_SNORM_EXT)),_===n.RG_INTEGER&&(R===n.UNSIGNED_BYTE&&(Z=n.RG8UI),R===n.UNSIGNED_SHORT&&(Z=n.RG16UI),R===n.UNSIGNED_INT&&(Z=n.RG32UI),R===n.BYTE&&(Z=n.RG8I),R===n.SHORT&&(Z=n.RG16I),R===n.INT&&(Z=n.RG32I)),_===n.RGB_INTEGER&&(R===n.UNSIGNED_BYTE&&(Z=n.RGB8UI),R===n.UNSIGNED_SHORT&&(Z=n.RGB16UI),R===n.UNSIGNED_INT&&(Z=n.RGB32UI),R===n.BYTE&&(Z=n.RGB8I),R===n.SHORT&&(Z=n.RGB16I),R===n.INT&&(Z=n.RGB32I)),_===n.RGBA_INTEGER&&(R===n.UNSIGNED_BYTE&&(Z=n.RGBA8UI),R===n.UNSIGNED_SHORT&&(Z=n.RGBA16UI),R===n.UNSIGNED_INT&&(Z=n.RGBA32UI),R===n.BYTE&&(Z=n.RGBA8I),R===n.SHORT&&(Z=n.RGBA16I),R===n.INT&&(Z=n.RGBA32I)),_===n.RGB&&(R===n.UNSIGNED_SHORT&&ne&&(Z=ne.RGB16_EXT),R===n.SHORT&&ne&&(Z=ne.RGB16_SNORM_EXT),R===n.UNSIGNED_INT_5_9_9_9_REV&&(Z=n.RGB9_E5),R===n.UNSIGNED_INT_10F_11F_11F_REV&&(Z=n.R11F_G11F_B10F)),_===n.RGBA){let $=Q?Ba:xt.getTransfer(z);R===n.FLOAT&&(Z=n.RGBA32F),R===n.HALF_FLOAT&&(Z=n.RGBA16F),R===n.UNSIGNED_BYTE&&(Z=$===Nt?n.SRGB8_ALPHA8:n.RGBA8),R===n.UNSIGNED_SHORT&&ne&&(Z=ne.RGBA16_EXT),R===n.SHORT&&ne&&(Z=ne.RGBA16_SNORM_EXT),R===n.UNSIGNED_SHORT_4_4_4_4&&(Z=n.RGBA4),R===n.UNSIGNED_SHORT_5_5_5_1&&(Z=n.RGB5_A1)}return(Z===n.R16F||Z===n.R32F||Z===n.RG16F||Z===n.RG32F||Z===n.RGBA16F||Z===n.RGBA32F)&&e.get("EXT_color_buffer_float"),Z}function x(M,_){let R;return M?_===null||_===_i||_===Ks?R=n.DEPTH24_STENCIL8:_===Un?R=n.DEPTH32F_STENCIL8:_===jr&&(R=n.DEPTH24_STENCIL8,Ke("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===_i||_===Ks?R=n.DEPTH_COMPONENT24:_===Un?R=n.DEPTH_COMPONENT32F:_===jr&&(R=n.DEPTH_COMPONENT16),R}function T(M,_){return w(M)===!0||M.isFramebufferTexture&&M.minFilter!==Wt&&M.minFilter!==un?Math.log2(Math.max(_.width,_.height))+1:M.mipmaps.length>0?M.mipmaps.length:M.isCompressedTexture&&Array.isArray(M.image)?_.mipmaps.length:1}function I(M){let _=new WeakRef(M);i.get(M).__ref=_,m.add(_),v.register(M,_,_)}function C(M){let _=i.get(M).__ref;_!==void 0&&(m.delete(_),v.unregister(_))}function L(M){U(M.target)}function V(M){N(M.target)}function U(M){M.removeEventListener("dispose",L),C(M),Y(M),M.isVideoTexture&&h.delete(M),M.isHTMLTexture&&u.delete(M)}function N(M){M.removeEventListener("dispose",V),C(M),O(M)}function k(){for(let M of m){let _=M.deref();_!==void 0&&(_.isRenderTarget===!0?N(_):U(_))}m.clear(),u.clear()}function Y(M){let _=i.get(M);if(_.__webglInit===void 0)return;let R=M.source,H=f.get(R);if(H){let z=H[_.__cacheKey];z.usedTimes--,z.usedTimes===0&&W(M),Object.keys(H).length===0&&f.delete(R)}i.remove(M)}function W(M){let _=i.get(M);n.deleteTexture(_.__webglTexture);let R=M.source,H=f.get(R);delete H[_.__cacheKey],a.memory.textures--}function O(M){let _=i.get(M);_.__depthDisposeCallback&&_.__depthDisposeCallback();let R=M.depthTexture;if(R&&R.renderTarget===M&&U(R),M.isWebGLCubeRenderTarget)for(let z=0;z<6;z++){if(Array.isArray(_.__webglFramebuffer[z]))for(let Q=0;Q<_.__webglFramebuffer[z].length;Q++)n.deleteFramebuffer(_.__webglFramebuffer[z][Q]);else n.deleteFramebuffer(_.__webglFramebuffer[z]);_.__webglDepthbuffer&&n.deleteRenderbuffer(_.__webglDepthbuffer[z])}else{if(Array.isArray(_.__webglFramebuffer))for(let z=0;z<_.__webglFramebuffer.length;z++)n.deleteFramebuffer(_.__webglFramebuffer[z]);else n.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&n.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&n.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let z=0;z<_.__webglColorRenderbuffer.length;z++)_.__webglColorRenderbuffer[z]&&n.deleteRenderbuffer(_.__webglColorRenderbuffer[z]);_.__webglDepthRenderbuffer&&n.deleteRenderbuffer(_.__webglDepthRenderbuffer)}let H=M.textures;for(let z=0,Q=H.length;z<Q;z++){let ne=i.get(H[z]);ne.__webglTexture&&(n.deleteTexture(ne.__webglTexture),a.memory.textures--),i.remove(H[z])}i.remove(M)}let q=0;function j(){q=0}function ue(){return q}function Me(M){q=M}function Fe(){let M=q;return M>=s.maxTextures&&Ke("WebGLTextures: Trying to use "+(M+1)+" texture units while this GPU supports only "+s.maxTextures),q+=1,M}function K(M){let _=[];return _.push(M.wrapS),_.push(M.wrapT),_.push(M.wrapR||0),_.push(M.magFilter),_.push(M.minFilter),_.push(M.anisotropy),_.push(M.internalFormat),_.push(M.format),_.push(M.type),_.push(M.generateMipmaps),_.push(M.mipmapsAutoUpdate),_.push(M.premultiplyAlpha),_.push(M.flipY),_.push(M.unpackAlignment),_.push(M.colorSpace),_.join()}function ce(M,_){let R=i.get(M);if(M.isVideoTexture&&Rt(M),M.isRenderTargetTexture===!1&&M.isExternalTexture!==!0&&M.version>0&&R.__version!==M.version){let H=M.image;if(H===null)Ke("WebGLRenderer: Texture marked for update but no image data found.");else if(H.complete===!1)Ke("WebGLRenderer: Texture marked for update but image is incomplete");else{ge(R,M,_);return}}else M.isExternalTexture&&(R.__webglTexture=M.sourceTexture?M.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,R.__webglTexture,n.TEXTURE0+_)}function me(M,_){let R=i.get(M);if(M.isRenderTargetTexture===!1&&M.version>0&&R.__version!==M.version){ge(R,M,_);return}else M.isExternalTexture&&(R.__webglTexture=M.sourceTexture?M.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,R.__webglTexture,n.TEXTURE0+_)}function Ue(M,_){let R=i.get(M);if(M.isRenderTargetTexture===!1&&M.version>0&&R.__version!==M.version){ge(R,M,_);return}t.bindTexture(n.TEXTURE_3D,R.__webglTexture,n.TEXTURE0+_)}function we(M,_){let R=i.get(M);if(M.version>0&&R.__version!==M.version){_e(R,M,_);return}t.bindTexture(n.TEXTURE_CUBE_MAP,R.__webglTexture,n.TEXTURE0+_)}let He={[Hs]:n.REPEAT,[Ei]:n.CLAMP_TO_EDGE,[Zc]:n.MIRRORED_REPEAT},St={[Wt]:n.NEAREST,[xl]:n.NEAREST_MIPMAP_NEAREST,[Wu]:n.NEAREST_MIPMAP_LINEAR,[un]:n.LINEAR,[Rp]:n.LINEAR_MIPMAP_NEAREST,[Js]:n.LINEAR_MIPMAP_LINEAR},ze={[Lp]:n.NEVER,[Qu]:n.ALWAYS,[Dp]:n.LESS,[Ku]:n.LEQUAL,[Np]:n.EQUAL,[ju]:n.GEQUAL,[Up]:n.GREATER,[Fp]:n.NOTEQUAL};function qe(M,_){let R=_.magFilter,H=_.minFilter;if(_.type===Un&&_.format!==Ai&&_.format!==Ni&&e.has("OES_texture_float_linear")===!1&&((R!==Wt||H!==Wt&&H!==xl)&&Ti("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),R=Wt,H=H!==Wt&&H!==un&&_.mipmaps.length>0?xl:Wt),n.texParameteri(M,n.TEXTURE_WRAP_S,He[_.wrapS]),n.texParameteri(M,n.TEXTURE_WRAP_T,He[_.wrapT]),(M===n.TEXTURE_3D||M===n.TEXTURE_2D_ARRAY)&&n.texParameteri(M,n.TEXTURE_WRAP_R,He[_.wrapR]),n.texParameteri(M,n.TEXTURE_MAG_FILTER,St[R]),n.texParameteri(M,n.TEXTURE_MIN_FILTER,St[H]),_.compareFunction&&(n.texParameteri(M,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(M,n.TEXTURE_COMPARE_FUNC,ze[_.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===Wt||_.minFilter!==Wu&&_.minFilter!==Js||_.type===Un&&e.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||i.get(_).__currentAnisotropy){let z=e.get("EXT_texture_filter_anisotropic");n.texParameterf(M,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,s.getMaxAnisotropy())),i.get(_).__currentAnisotropy=_.anisotropy}}}function nt(M,_){let R=!1;M.__webglInit===void 0&&(M.__webglInit=!0,_.addEventListener("dispose",L),I(_));let H=_.source,z=f.get(H);z===void 0&&(z={},f.set(H,z));let Q=K(_);if(Q!==M.__cacheKey){z[Q]===void 0&&(z[Q]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,R=!0),z[Q].usedTimes++;let ne=z[M.__cacheKey];ne!==void 0&&(z[M.__cacheKey].usedTimes--,ne.usedTimes===0&&W(_)),M.__cacheKey=Q,M.__webglTexture=z[Q].texture}return R}function he(M,_,R){return Math.floor(Math.floor(M/R)/_)}function be(M,_,R,H){let Q=M.updateRanges;if(Q.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,_.width,_.height,R,H,_.data);else{Q.sort((ae,P)=>ae.start-P.start);let ne=0;for(let ae=1;ae<Q.length;ae++){let P=Q[ne],ie=Q[ae],de=P.start+P.count,fe=he(ie.start,_.width,4),ye=he(P.start,_.width,4);ie.start<=de+1&&fe===ye&&he(ie.start+ie.count-1,_.width,4)===fe?P.count=Math.max(P.count,ie.start+ie.count-P.start):(++ne,Q[ne]=ie)}Q.length=ne+1;let Z=t.getParameter(n.UNPACK_ROW_LENGTH),$=t.getParameter(n.UNPACK_SKIP_PIXELS),re=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,_.width);for(let ae=0,P=Q.length;ae<P;ae++){let ie=Q[ae],de=Math.floor(ie.start/4),fe=Math.ceil(ie.count/4),ye=de%_.width,Re=Math.floor(de/_.width),Ze=fe,pe=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,ye),t.pixelStorei(n.UNPACK_SKIP_ROWS,Re),t.texSubImage2D(n.TEXTURE_2D,0,ye,Re,Ze,pe,R,H,_.data)}M.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,Z),t.pixelStorei(n.UNPACK_SKIP_PIXELS,$),t.pixelStorei(n.UNPACK_SKIP_ROWS,re)}}function ge(M,_,R){let H=n.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(H=n.TEXTURE_2D_ARRAY),_.isData3DTexture&&(H=n.TEXTURE_3D);let z=nt(M,_),Q=_.source;t.bindTexture(H,M.__webglTexture,n.TEXTURE0+R);let ne=i.get(Q);if(Q.version!==ne.__version||z===!0){if(t.activeTexture(n.TEXTURE0+R),(typeof ImageBitmap<"u"&&_.image instanceof ImageBitmap)===!1){let pe=xt.getPrimaries(xt.workingColorSpace),lt=_.colorSpace===vi?null:xt.getPrimaries(_.colorSpace),Xe=_.colorSpace===vi||pe===lt?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,_.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Xe)}t.pixelStorei(n.UNPACK_ALIGNMENT,_.unpackAlignment);let $=y(_.image,!1,s.maxTextureSize);$=D(_,$);let re=r.convert(_.format,_.colorSpace),ae=r.convert(_.type),P=S(_.internalFormat,re,ae,_.normalized,_.colorSpace,_.isVideoTexture);qe(H,_);let ie,de=_.mipmaps,fe=_.isVideoTexture!==!0,ye=ne.__version===void 0||z===!0,Re=Q.dataReady,Ze=T(_,$);if(_.isDepthTexture)P=x(_.format===Ni,_.type),ye&&(fe?t.texStorage2D(n.TEXTURE_2D,1,P,$.width,$.height):t.texImage2D(n.TEXTURE_2D,0,P,$.width,$.height,0,re,ae,null));else if(_.isDataTexture)if(de.length>0){fe&&ye&&t.texStorage2D(n.TEXTURE_2D,Ze,P,de[0].width,de[0].height);for(let pe=0,lt=de.length;pe<lt;pe++)ie=de[pe],fe?Re&&t.texSubImage2D(n.TEXTURE_2D,pe,0,0,ie.width,ie.height,re,ae,ie.data):t.texImage2D(n.TEXTURE_2D,pe,P,ie.width,ie.height,0,re,ae,ie.data);_.generateMipmaps=!1}else fe?(ye&&t.texStorage2D(n.TEXTURE_2D,Ze,P,$.width,$.height),Re&&be(_,$,re,ae)):t.texImage2D(n.TEXTURE_2D,0,P,$.width,$.height,0,re,ae,$.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){fe&&ye&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ze,P,de[0].width,de[0].height,$.depth);for(let pe=0,lt=de.length;pe<lt;pe++)if(ie=de[pe],_.format!==$n)if(re!==null)if(fe){if(Re)if(_.layerUpdates.size>0){let Xe=ad(ie.width,ie.height,_.format,_.type);for(let Le of _.layerUpdates){let ht=ie.data.subarray(Le*Xe/ie.data.BYTES_PER_ELEMENT,(Le+1)*Xe/ie.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,pe,0,0,Le,ie.width,ie.height,1,re,ht)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,pe,0,0,0,ie.width,ie.height,$.depth,re,ie.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,pe,P,ie.width,ie.height,$.depth,0,ie.data,0,0);else Ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else fe?Re&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,pe,0,0,0,ie.width,ie.height,$.depth,re,ae,ie.data):t.texImage3D(n.TEXTURE_2D_ARRAY,pe,P,ie.width,ie.height,$.depth,0,re,ae,ie.data);_.layerUpdates.size>0&&_.clearLayerUpdates()}else{fe&&ye&&t.texStorage2D(n.TEXTURE_2D,Ze,P,de[0].width,de[0].height);for(let pe=0,lt=de.length;pe<lt;pe++)ie=de[pe],_.format!==$n?re!==null?fe?Re&&t.compressedTexSubImage2D(n.TEXTURE_2D,pe,0,0,ie.width,ie.height,re,ie.data):t.compressedTexImage2D(n.TEXTURE_2D,pe,P,ie.width,ie.height,0,ie.data):Ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):fe?Re&&t.texSubImage2D(n.TEXTURE_2D,pe,0,0,ie.width,ie.height,re,ae,ie.data):t.texImage2D(n.TEXTURE_2D,pe,P,ie.width,ie.height,0,re,ae,ie.data)}else if(_.isDataArrayTexture)if(fe){if(ye&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ze,P,$.width,$.height,$.depth),Re)if(_.layerUpdates.size>0){let pe=ad($.width,$.height,_.format,_.type);for(let lt of _.layerUpdates){let Xe=$.data.subarray(lt*pe/$.data.BYTES_PER_ELEMENT,(lt+1)*pe/$.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,lt,$.width,$.height,1,re,ae,Xe)}_.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,$.width,$.height,$.depth,re,ae,$.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,P,$.width,$.height,$.depth,0,re,ae,$.data);else if(_.isData3DTexture)fe?(ye&&t.texStorage3D(n.TEXTURE_3D,Ze,P,$.width,$.height,$.depth),Re&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,$.width,$.height,$.depth,re,ae,$.data)):t.texImage3D(n.TEXTURE_3D,0,P,$.width,$.height,$.depth,0,re,ae,$.data);else if(_.isFramebufferTexture){if(ye)if(fe)t.texStorage2D(n.TEXTURE_2D,Ze,P,$.width,$.height);else{let pe=$.width,lt=$.height;for(let Xe=0;Xe<Ze;Xe++)t.texImage2D(n.TEXTURE_2D,Xe,P,pe,lt,0,re,ae,null),pe>>=1,lt>>=1}}else if(_.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let pe=n.canvas;if(pe.getAttribute("content")!=="drawable"&&pe.setAttribute("content","drawable"),$.hasAttribute("drawable")||$.setAttribute("drawable",""),$.parentNode!==pe){pe.appendChild($),u.add(_),pe.onpaint=ht=>{let an=ht.changedElements;for(let li of u)an.includes(li.image)&&(li.needsUpdate=!0)},pe.requestPaint();return}let lt;try{lt=pe.getElementImageDefaultSize($)}catch(ht){if(ht.name!=="InvalidStateError")throw ht;pe.requestPaint();return}let Xe=Math.ceil(lt.width),Le=Math.ceil(lt.height);if(Xe===0||Le===0)return;(ye||M.__width!==Xe||M.__height!==Le)&&(t.texImage2D(n.TEXTURE_2D,0,n.RGBA8,Xe,Le,0,n.RGBA,n.UNSIGNED_BYTE,null),M.__width=Xe,M.__height=Le),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,$,{width:Xe,height:Le}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(de.length>0){if(fe&&ye){let pe=F(de[0]);t.texStorage2D(n.TEXTURE_2D,Ze,P,pe.width,pe.height)}for(let pe=0,lt=de.length;pe<lt;pe++)ie=de[pe],fe?Re&&t.texSubImage2D(n.TEXTURE_2D,pe,0,0,re,ae,ie):t.texImage2D(n.TEXTURE_2D,pe,P,re,ae,ie);_.generateMipmaps=!1}else if(fe){if(ye){let pe=F($);t.texStorage2D(n.TEXTURE_2D,Ze,P,pe.width,pe.height)}Re&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,re,ae,$)}else t.texImage2D(n.TEXTURE_2D,0,P,re,ae,$);w(_)&&_.mipmapsAutoUpdate===!0&&b(H),ne.__version=Q.version,_.onUpdate&&_.onUpdate(_)}M.__version=_.version}function _e(M,_,R){if(_.image.length!==6)return;let H=nt(M,_),z=_.source;t.bindTexture(n.TEXTURE_CUBE_MAP,M.__webglTexture,n.TEXTURE0+R);let Q=i.get(z);if(z.version!==Q.__version||H===!0){t.activeTexture(n.TEXTURE0+R);let ne=xt.getPrimaries(xt.workingColorSpace),Z=_.colorSpace===vi?null:xt.getPrimaries(_.colorSpace),$=_.colorSpace===vi||ne===Z?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,_.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,_.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,$);let re=_.isCompressedTexture||_.image[0].isCompressedTexture,ae=_.image[0]&&_.image[0].isDataTexture,P=[];for(let Le=0;Le<6;Le++)!re&&!ae?P[Le]=y(_.image[Le],!0,s.maxCubemapSize):P[Le]=ae?_.image[Le].image:_.image[Le],P[Le]=D(_,P[Le]);let ie=P[0],de=r.convert(_.format,_.colorSpace),fe=r.convert(_.type),ye=S(_.internalFormat,de,fe,_.normalized,_.colorSpace),Re=_.isVideoTexture!==!0,Ze=Q.__version===void 0||H===!0,pe=z.dataReady,lt=T(_,ie);qe(n.TEXTURE_CUBE_MAP,_);let Xe;if(_.isDepthTexture){if(ye=x(_.format===Ni,_.type),Ze)if(Re)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,ye,ie.width,ie.height);else for(let Le=0;Le<6;Le++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Le,0,ye,ie.width,ie.height,0,de,fe,null)}else if(re){Re&&Ze&&t.texStorage2D(n.TEXTURE_CUBE_MAP,lt,ye,ie.width,ie.height);for(let Le=0;Le<6;Le++){Xe=P[Le].mipmaps;for(let ht=0;ht<Xe.length;ht++){let an=Xe[ht];_.format!==$n?de!==null?Re?pe&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Le,ht,0,0,an.width,an.height,de,an.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Le,ht,ye,an.width,an.height,0,an.data):Ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Re?pe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Le,ht,0,0,an.width,an.height,de,fe,an.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Le,ht,ye,an.width,an.height,0,de,fe,an.data)}}}else{if(Xe=_.mipmaps,Re&&Ze){Xe.length>0&&lt++;let Le=F(P[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,lt,ye,Le.width,Le.height)}for(let Le=0;Le<6;Le++)if(ae){Re?pe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Le,0,0,0,P[Le].width,P[Le].height,de,fe,P[Le].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Le,0,ye,P[Le].width,P[Le].height,0,de,fe,P[Le].data);for(let ht=0;ht<Xe.length;ht++){let li=Xe[ht].image[Le].image;Re?pe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Le,ht+1,0,0,li.width,li.height,de,fe,li.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Le,ht+1,ye,li.width,li.height,0,de,fe,li.data)}}else{Re?pe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Le,0,0,0,de,fe,P[Le]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Le,0,ye,de,fe,P[Le]);for(let ht=0;ht<Xe.length;ht++){let an=Xe[ht];Re?pe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Le,ht+1,0,0,de,fe,an.image[Le]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Le,ht+1,ye,de,fe,an.image[Le])}}}w(_)&&_.mipmapsAutoUpdate===!0&&b(n.TEXTURE_CUBE_MAP),Q.__version=z.version,_.onUpdate&&_.onUpdate(_)}M.__version=_.version}function Ee(M,_,R,H,z,Q){let ne=r.convert(R.format,R.colorSpace),Z=r.convert(R.type),$=S(R.internalFormat,ne,Z,R.normalized,R.colorSpace),re=i.get(_),ae=i.get(R);if(ae.__renderTarget=_,!re.__hasExternalTextures){let P=Math.max(1,_.width>>Q),ie=Math.max(1,_.height>>Q);z===n.TEXTURE_3D||z===n.TEXTURE_2D_ARRAY?t.texImage3D(z,Q,$,P,ie,_.depth,0,ne,Z,null):t.texImage2D(z,Q,$,P,ie,0,ne,Z,null)}t.bindFramebuffer(n.FRAMEBUFFER,M),Te(_)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,H,z,ae.__webglTexture,0,Lt(_)):(z===n.TEXTURE_2D||z>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&z<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,H,z,ae.__webglTexture,Q),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Je(M,_,R){if(n.bindRenderbuffer(n.RENDERBUFFER,M),_.depthBuffer){let H=_.depthTexture,z=H&&H.isDepthTexture?H.type:null,Q=x(_.stencilBuffer,z),ne=_.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;Te(_)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Lt(_),Q,_.width,_.height):R?n.renderbufferStorageMultisample(n.RENDERBUFFER,Lt(_),Q,_.width,_.height):n.renderbufferStorage(n.RENDERBUFFER,Q,_.width,_.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,ne,n.RENDERBUFFER,M)}else{let H=_.textures;for(let z=0;z<H.length;z++){let Q=H[z],ne=r.convert(Q.format,Q.colorSpace),Z=r.convert(Q.type),$=S(Q.internalFormat,ne,Z,Q.normalized,Q.colorSpace);Te(_)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Lt(_),$,_.width,_.height):R?n.renderbufferStorageMultisample(n.RENDERBUFFER,Lt(_),$,_.width,_.height):n.renderbufferStorage(n.RENDERBUFFER,$,_.width,_.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Pe(M,_,R){let H=_.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,M),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let z=i.get(_.depthTexture);z.__renderTarget=_;let Q=H?_.depthTexture.image[0]:_.depthTexture.image;(!z.__webglTexture||Q.width!==_.width||Q.height!==_.height)&&(Q.width=_.width,Q.height=_.height,_.depthTexture.needsUpdate=!0),H?we(_.depthTexture,0):ce(_.depthTexture,0);let ne=z.__webglTexture,Z=Lt(_),$=H?n.TEXTURE_CUBE_MAP_POSITIVE_X+R:n.TEXTURE_2D,re=_.depthTexture.format===Ni?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(_.depthTexture.format===Ai)Te(_)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,re,$,ne,0,Z):n.framebufferTexture2D(n.FRAMEBUFFER,re,$,ne,0);else if(_.depthTexture.format===Ni)Te(_)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,re,$,ne,0,Z):n.framebufferTexture2D(n.FRAMEBUFFER,re,$,ne,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ot(M){let _=i.get(M),R=M.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==M.depthTexture){let H=M.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),H){let z=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,H.removeEventListener("dispose",z)};H.addEventListener("dispose",z),_.__depthDisposeCallback=z}_.__boundDepthTexture=H}if(M.depthTexture&&!_.__autoAllocateDepthBuffer)if(R)for(let H=0;H<6;H++)Pe(_.__webglFramebuffer[H],M,H);else M.texture.mipmaps.length>0?Pe(_.__webglFramebuffer[0],M,0):Pe(_.__webglFramebuffer,M,0);else if(R){_.__webglDepthbuffer=[];for(let H=0;H<6;H++)if(t.bindFramebuffer(n.FRAMEBUFFER,_.__webglFramebuffer[H]),_.__webglDepthbuffer[H]===void 0)_.__webglDepthbuffer[H]=n.createRenderbuffer(),Je(_.__webglDepthbuffer[H],M,!1);else{let z=M.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Q=_.__webglDepthbuffer[H];n.bindRenderbuffer(n.RENDERBUFFER,Q),n.framebufferRenderbuffer(n.FRAMEBUFFER,z,n.RENDERBUFFER,Q)}}else if(M.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,_.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=n.createRenderbuffer(),Je(_.__webglDepthbuffer,M,!1);else{let z=M.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Q=_.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Q),n.framebufferRenderbuffer(n.FRAMEBUFFER,z,n.RENDERBUFFER,Q)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function it(M,_,R){let H=i.get(M);_!==void 0&&Ee(H.__webglFramebuffer,M,M.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),R!==void 0&&ot(M)}function _t(M){let _=M.texture,R=i.get(M),H=i.get(_);M.addEventListener("dispose",V),I(M);let z=M.textures,Q=M.isWebGLCubeRenderTarget===!0,ne=z.length>1;if(ne||(H.__webglTexture===void 0&&(H.__webglTexture=n.createTexture()),H.__version=_.version,a.memory.textures++),Q){R.__webglFramebuffer=[];for(let Z=0;Z<6;Z++)if(_.mipmaps.length>0){R.__webglFramebuffer[Z]=[];for(let $=0;$<_.mipmaps.length;$++)R.__webglFramebuffer[Z][$]=n.createFramebuffer()}else R.__webglFramebuffer[Z]=n.createFramebuffer()}else{if(_.mipmaps.length>0){R.__webglFramebuffer=[];for(let Z=0;Z<_.mipmaps.length;Z++)R.__webglFramebuffer[Z]=n.createFramebuffer()}else R.__webglFramebuffer=n.createFramebuffer();if(ne)for(let Z=0,$=z.length;Z<$;Z++){let re=i.get(z[Z]);re.__webglTexture===void 0&&(re.__webglTexture=n.createTexture(),a.memory.textures++)}if(M.samples>0&&Te(M)===!1){R.__webglMultisampledFramebuffer=n.createFramebuffer(),R.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,R.__webglMultisampledFramebuffer);for(let Z=0;Z<z.length;Z++){let $=z[Z];R.__webglColorRenderbuffer[Z]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,R.__webglColorRenderbuffer[Z]);let re=r.convert($.format,$.colorSpace),ae=r.convert($.type),P=S($.internalFormat,re,ae,$.normalized,$.colorSpace,M.isXRRenderTarget===!0),ie=Lt(M);n.renderbufferStorageMultisample(n.RENDERBUFFER,ie,P,M.width,M.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Z,n.RENDERBUFFER,R.__webglColorRenderbuffer[Z])}n.bindRenderbuffer(n.RENDERBUFFER,null),M.depthBuffer&&(R.__webglDepthRenderbuffer=n.createRenderbuffer(),Je(R.__webglDepthRenderbuffer,M,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Q){t.bindTexture(n.TEXTURE_CUBE_MAP,H.__webglTexture),qe(n.TEXTURE_CUBE_MAP,_);for(let Z=0;Z<6;Z++)if(_.mipmaps.length>0)for(let $=0;$<_.mipmaps.length;$++)Ee(R.__webglFramebuffer[Z][$],M,_,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,$);else Ee(R.__webglFramebuffer[Z],M,_,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0);w(_)?b(n.TEXTURE_CUBE_MAP):_.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,_.mipmaps.length-1),t.unbindTexture()}else if(ne){for(let Z=0,$=z.length;Z<$;Z++){let re=z[Z],ae=i.get(re),P=n.TEXTURE_2D;(M.isWebGL3DRenderTarget||M.isWebGLArrayRenderTarget)&&(P=M.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(P,ae.__webglTexture),qe(P,re),Ee(R.__webglFramebuffer,M,re,n.COLOR_ATTACHMENT0+Z,P,0),w(re)&&b(P)}t.unbindTexture()}else{let Z=n.TEXTURE_2D;if((M.isWebGL3DRenderTarget||M.isWebGLArrayRenderTarget)&&(Z=M.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Z,H.__webglTexture),qe(Z,_),_.mipmaps.length>0)for(let $=0;$<_.mipmaps.length;$++)Ee(R.__webglFramebuffer[$],M,_,n.COLOR_ATTACHMENT0,Z,$);else Ee(R.__webglFramebuffer,M,_,n.COLOR_ATTACHMENT0,Z,0);w(_)?b(Z):_.mipmaps.length>0&&n.texParameteri(Z,n.TEXTURE_MAX_LEVEL,_.mipmaps.length-1),t.unbindTexture()}M.depthBuffer&&ot(M)}function G(M){let _=M.textures;for(let R=0,H=_.length;R<H;R++){let z=_[R];if(w(z)&&z.mipmapsAutoUpdate===!0){let Q=E(M),ne=i.get(z).__webglTexture;t.bindTexture(Q,ne),b(Q),t.unbindTexture()}}}let zt=[];function ct(M){if(M.samples>0){if(Te(M)===!1){let _=M.textures,R=M.width,H=M.height,z=n.COLOR_BUFFER_BIT,Q=M.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ne=i.get(M),Z=_.length>1;if(Z)for(let re=0;re<_.length;re++)t.bindFramebuffer(n.FRAMEBUFFER,ne.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+re,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,ne.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+re,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,ne.__webglMultisampledFramebuffer),M.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ne.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ne.__webglFramebuffer);for(let re=0;re<_.length;re++){if(M.resolveDepthBuffer&&(M.depthBuffer&&(z|=n.DEPTH_BUFFER_BIT),M.stencilBuffer&&M.resolveStencilBuffer&&(z|=n.STENCIL_BUFFER_BIT)),Z){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,ne.__webglColorRenderbuffer[re]);let ae=i.get(_[re]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ae,0)}n.blitFramebuffer(0,0,R,H,0,0,R,H,z,n.NEAREST),c===!0&&(zt.length=0,zt.push(n.COLOR_ATTACHMENT0+re),M.depthBuffer&&M.storeMultisampledDepthBuffer===!1&&zt.push(Q),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,zt))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Z)for(let re=0;re<_.length;re++){t.bindFramebuffer(n.FRAMEBUFFER,ne.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+re,n.RENDERBUFFER,ne.__webglColorRenderbuffer[re]);let ae=i.get(_[re]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,ne.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+re,n.TEXTURE_2D,ae,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ne.__webglMultisampledFramebuffer)}else if(M.depthBuffer&&M.storeMultisampledDepthBuffer===!1&&c){let _=M.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[_])}}}function Lt(M){return Math.min(s.maxSamples,M.samples)}function Te(M){let _=i.get(M);return M.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function Rt(M){let _=a.render.frame;h.get(M)!==_&&(h.set(M,_),M.update())}function D(M,_){let R=M.colorSpace,H=M.format,z=M.type;return M.isCompressedTexture===!0||M.isVideoTexture===!0||R!==Oa&&R!==vi&&(xt.getTransfer(R)===Nt?(H!==$n||z!==An)&&Ke("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):je("WebGLTextures: Unsupported texture color space:",R)),_}function F(M){return typeof HTMLImageElement<"u"&&M instanceof HTMLImageElement?(l.width=M.naturalWidth||M.width,l.height=M.naturalHeight||M.height):typeof VideoFrame<"u"&&M instanceof VideoFrame?(l.width=M.displayWidth,l.height=M.displayHeight):(l.width=M.width,l.height=M.height),l}this.allocateTextureUnit=Fe,this.resetTextureUnits=j,this.getTextureUnits=ue,this.setTextureUnits=Me,this.setTexture2D=ce,this.setTexture2DArray=me,this.setTexture3D=Ue,this.setTextureCube=we,this.rebindTextures=it,this.setupRenderTarget=_t,this.updateRenderTargetMipmap=G,this.updateMultisampleRenderTarget=ct,this.setupDepthRenderbuffer=ot,this.setupFrameBufferTexture=Ee,this.useMultisampledRTT=Te,this.dispose=k}function jy(n,e){function t(i,s=vi){let r,a=xt.getTransfer(s);if(i===An)return n.UNSIGNED_BYTE;if(i===vl)return n.UNSIGNED_SHORT_4_4_4_4;if(i===yl)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Yu)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Zu)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Xu)return n.BYTE;if(i===qu)return n.SHORT;if(i===jr)return n.UNSIGNED_SHORT;if(i===_l)return n.INT;if(i===_i)return n.UNSIGNED_INT;if(i===Un)return n.FLOAT;if(i===ii)return n.HALF_FLOAT;if(i===$u)return n.ALPHA;if(i===Ju)return n.RGB;if(i===$n)return n.RGBA;if(i===Ai)return n.DEPTH_COMPONENT;if(i===Ni)return n.DEPTH_STENCIL;if(i===Qr)return n.RED;if(i===Ml)return n.RED_INTEGER;if(i===ys)return n.RG;if(i===bl)return n.RG_INTEGER;if(i===Sl)return n.RGBA_INTEGER;if(i===Co||i===Io||i===Po||i===Lo)if(a===Nt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Co)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Io)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Po)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Lo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Co)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Io)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Po)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Lo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===wl||i===El||i===Tl||i===Al)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===wl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===El)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Tl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Al)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Rl||i===Cl||i===Il||i===Pl||i===Ll||i===Do||i===Dl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Rl||i===Cl)return a===Nt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Il)return a===Nt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Pl)return r.COMPRESSED_R11_EAC;if(i===Ll)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Do)return r.COMPRESSED_RG11_EAC;if(i===Dl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Nl||i===Ul||i===Fl||i===Ol||i===Bl||i===kl||i===zl||i===Hl||i===Vl||i===Gl||i===Wl||i===Xl||i===ql||i===Yl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Nl)return a===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Ul)return a===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Fl)return a===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Ol)return a===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Bl)return a===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===kl)return a===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===zl)return a===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Hl)return a===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Vl)return a===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Gl)return a===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Wl)return a===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Xl)return a===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===ql)return a===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Yl)return a===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Zl||i===$l||i===Jl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Zl)return a===Nt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===$l)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Jl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Kl||i===jl||i===No||i===Ql)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Kl)return r.COMPRESSED_RED_RGTC1_EXT;if(i===jl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===No)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Ql)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ks?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var Qy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,eM=`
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

}`,gd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new io(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new dn({vertexShader:Qy,fragmentShader:eM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new at(new ti(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},xd=class extends Ri{constructor(e,t){super();let i=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,u=null,d=null,f=null,m=null,v=typeof XRWebGLBinding<"u",p=new gd,g={},y=t.getContextAttributes(),w=null,b=null,E=[],S=[],x=new Se,T=null,I=null,C=new En;C.viewport=new yt;let L=new En;L.viewport=new yt;let V=[C,L],U=new gl,N=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let ce=E[K];return ce===void 0&&(ce=new Or,E[K]=ce),ce.getTargetRaySpace()},this.getControllerGrip=function(K){let ce=E[K];return ce===void 0&&(ce=new Or,E[K]=ce),ce.getGripSpace()},this.getHand=function(K){let ce=E[K];return ce===void 0&&(ce=new Or,E[K]=ce),ce.getHandSpace()};function Y(K){let ce=S.indexOf(K.inputSource);if(ce===-1)return;let me=E[ce];me!==void 0&&(me.update(K.inputSource,K.frame,l||a),me.dispatchEvent({type:K.type,data:K.inputSource}))}function W(){s.removeEventListener("select",Y),s.removeEventListener("selectstart",Y),s.removeEventListener("selectend",Y),s.removeEventListener("squeeze",Y),s.removeEventListener("squeezestart",Y),s.removeEventListener("squeezeend",Y),s.removeEventListener("end",W),s.removeEventListener("inputsourceschange",O);for(let K=0;K<E.length;K++){let ce=S[K];ce!==null&&(S[K]=null,E[K].disconnect(ce))}N=null,k=null,p.reset();for(let K in g)delete g[K];if(e.setRenderTarget(w),f=null,d=null,u=null,s=null,b=null,Fe.stop(),i.isPresenting=!1,e.setPixelRatio(T),e.setSize(x.width,x.height,!1),I!==null){let K=I.camera;K.fov=I.fov,K.zoom=I.zoom,K.updateProjectionMatrix(),I=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,i.isPresenting===!0&&Ke("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){o=K,i.isPresenting===!0&&Ke("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(K){l=K},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(K){if(s=K,s!==null){if(w=e.getRenderTarget(),s.addEventListener("select",Y),s.addEventListener("selectstart",Y),s.addEventListener("selectend",Y),s.addEventListener("squeeze",Y),s.addEventListener("squeezestart",Y),s.addEventListener("squeezeend",Y),s.addEventListener("end",W),s.addEventListener("inputsourceschange",O),y.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(x),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let me=null,Ue=null,we=null;y.depth&&(we=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,me=y.stencil?Ni:Ai,Ue=y.stencil?Ks:_i);let He={colorFormat:t.RGBA8,depthFormat:we,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(He),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),b=new qn(d.textureWidth,d.textureHeight,{format:$n,type:An,depthTexture:new Zi(d.textureWidth,d.textureHeight,Ue,void 0,void 0,void 0,void 0,void 0,void 0,me),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let me={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,me),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),b=new qn(f.framebufferWidth,f.framebufferHeight,{format:$n,type:An,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),Fe.setContext(s),Fe.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function O(K){for(let ce=0;ce<K.removed.length;ce++){let me=K.removed[ce],Ue=S.indexOf(me);Ue>=0&&(S[Ue]=null,E[Ue].disconnect(me))}for(let ce=0;ce<K.added.length;ce++){let me=K.added[ce],Ue=S.indexOf(me);if(Ue===-1){for(let He=0;He<E.length;He++)if(He>=S.length){S.push(me),Ue=He;break}else if(S[He]===null){S[He]=me,Ue=He;break}if(Ue===-1)break}let we=E[Ue];we&&we.connect(me)}}function q(K,ce){ce===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(ce.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(s===null)return;let ce=K.near,me=K.far;p.texture!==null&&(p.depthNear>0&&(ce=p.depthNear),p.depthFar>0&&(me=p.depthFar)),U.near=L.near=C.near=ce,U.far=L.far=C.far=me,(N!==U.near||k!==U.far)&&(s.updateRenderState({depthNear:U.near,depthFar:U.far}),N=U.near,k=U.far),U.layers.mask=K.layers.mask|6,C.layers.mask=U.layers.mask&-5,L.layers.mask=U.layers.mask&-3;let Ue=K.parent,we=U.cameras;q(U,Ue);for(let He=0;He<we.length;He++)q(we[He],Ue);U.projectionMatrix.copy(C.projectionMatrix),U.projectionMatrixInverse.copy(C.projectionMatrixInverse),I===null&&K.isPerspectiveCamera&&(I={camera:K,fov:K.fov,zoom:K.zoom}),j(K,U,Ue)};function j(K,ce,me){me===null?K.matrix.copy(ce.matrixWorld):(K.matrix.copy(me.matrixWorld),K.matrix.invert(),K.matrix.multiply(ce.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(ce.projectionMatrix),K.projectionMatrixInverse.copy(ce.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=Jc*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(K){c=K,d!==null&&(d.fixedFoveation=K),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=K)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(U)},this.getCameraTexture=function(K){return g[K]};let ue=null;function Me(K,ce){if(h=ce.getViewerPose(l||a),m=ce,h!==null){let me=h.views;f!==null&&(e.setRenderTargetFramebuffer(b,f.framebuffer),e.setRenderTarget(b));let Ue=!1;me.length!==U.cameras.length&&(U.cameras.length=0,Ue=!0);for(let ze=0;ze<me.length;ze++){let qe=me[ze],nt=null;if(f!==null)nt=f.getViewport(qe);else{let be=u.getViewSubImage(d,qe);nt=be.viewport,ze===0&&(e.setRenderTargetTextures(b,be.colorTexture,be.depthStencilTexture),e.setRenderTarget(b))}let he=V[ze];he===void 0&&(he=new En,he.layers.enable(ze),he.viewport=new yt,V[ze]=he),he.matrix.fromArray(qe.transform.matrix),he.matrix.decompose(he.position,he.quaternion,he.scale),he.projectionMatrix.fromArray(qe.projectionMatrix),he.projectionMatrixInverse.copy(he.projectionMatrix).invert(),he.viewport.set(nt.x,nt.y,nt.width,nt.height),ze===0&&(U.matrix.copy(he.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),Ue===!0&&U.cameras.push(he)}let we=s.enabledFeatures;if(we&&we.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){u=i.getBinding();let ze=u.getDepthInformation(me[0]);ze&&ze.isValid&&ze.texture&&p.init(ze,s.renderState)}if(we&&we.includes("camera-access")&&v){e.state.unbindTexture(),u=i.getBinding();for(let ze=0;ze<me.length;ze++){let qe=me[ze].camera;if(qe){let nt=g[qe];nt||(nt=new io,g[qe]=nt);let he=u.getCameraImage(qe);nt.sourceTexture=he}}}}for(let me=0;me<E.length;me++){let Ue=S[me],we=E[me];Ue!==null&&we!==void 0&&we.update(Ue,ce,l||a)}ue&&ue(K,ce),ce.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ce}),m=null}let Fe=new v0;Fe.setAnimationLoop(Me),this.setAnimationLoop=function(K){ue=K},this.dispose=function(){}}},tM=new Qe,C0=new st;C0.set(-1,0,0,0,1,0,0,0,1);function nM(n,e){function t(p,g){p.matrixAutoUpdate===!0&&p.updateMatrix(),g.value.copy(p.matrix)}function i(p,g){g.color.getRGB(p.fogColor.value,id(n)),g.isFog?(p.fogNear.value=g.near,p.fogFar.value=g.far):g.isFogExp2&&(p.fogDensity.value=g.density)}function s(p,g,y,w,b){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(p,g):g.isMeshLambertMaterial?(r(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(p,g),u(p,g)):g.isMeshPhongMaterial?(r(p,g),h(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(p,g),d(p,g),g.isMeshPhysicalMaterial&&f(p,g,b)):g.isMeshMatcapMaterial?(r(p,g),m(p,g)):g.isMeshDepthMaterial?r(p,g):g.isMeshDistanceMaterial?(r(p,g),v(p,g)):g.isMeshNormalMaterial?r(p,g):g.isLineBasicMaterial?(a(p,g),g.isLineDashedMaterial&&o(p,g)):g.isPointsMaterial?c(p,g,y,w):g.isSpriteMaterial?l(p,g):g.isShadowMaterial?(p.color.value.copy(g.color),p.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(p,g){p.opacity.value=g.opacity,g.color&&p.diffuse.value.copy(g.color),g.emissive&&p.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(p.map.value=g.map,t(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.bumpMap&&(p.bumpMap.value=g.bumpMap,t(g.bumpMap,p.bumpMapTransform),p.bumpScale.value=g.bumpScale,g.side===Nn&&(p.bumpScale.value*=-1)),g.normalMap&&(p.normalMap.value=g.normalMap,t(g.normalMap,p.normalMapTransform),p.normalScale.value.copy(g.normalScale),g.side===Nn&&p.normalScale.value.negate()),g.displacementMap&&(p.displacementMap.value=g.displacementMap,t(g.displacementMap,p.displacementMapTransform),p.displacementScale.value=g.displacementScale,p.displacementBias.value=g.displacementBias),g.emissiveMap&&(p.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,p.emissiveMapTransform)),g.specularMap&&(p.specularMap.value=g.specularMap,t(g.specularMap,p.specularMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest);let y=e.get(g),w=y.envMap,b=y.envMapRotation;w&&(p.envMap.value=w,p.envMapRotation.value.setFromMatrix4(tM.makeRotationFromEuler(b)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(C0),p.reflectivity.value=g.reflectivity,p.ior.value=g.ior,p.refractionRatio.value=g.refractionRatio),g.lightMap&&(p.lightMap.value=g.lightMap,p.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,p.lightMapTransform)),g.aoMap&&(p.aoMap.value=g.aoMap,p.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,p.aoMapTransform))}function a(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,g.map&&(p.map.value=g.map,t(g.map,p.mapTransform))}function o(p,g){p.dashSize.value=g.dashSize,p.totalSize.value=g.dashSize+g.gapSize,p.scale.value=g.scale}function c(p,g,y,w){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.size.value=g.size*y,p.scale.value=w*.5,g.map&&(p.map.value=g.map,t(g.map,p.uvTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function l(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.rotation.value=g.rotation,g.map&&(p.map.value=g.map,t(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function h(p,g){p.specular.value.copy(g.specular),p.shininess.value=Math.max(g.shininess,1e-4)}function u(p,g){g.gradientMap&&(p.gradientMap.value=g.gradientMap)}function d(p,g){p.metalness.value=g.metalness,g.metalnessMap&&(p.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,p.metalnessMapTransform)),p.roughness.value=g.roughness,g.roughnessMap&&(p.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,p.roughnessMapTransform)),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)}function f(p,g,y){p.ior.value=g.ior,g.diffuseRoughness>0&&(p.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),g.sheen>0&&(p.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),p.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(p.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,p.sheenColorMapTransform)),g.sheenRoughnessMap&&(p.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,p.sheenRoughnessMapTransform))),g.clearcoat>0&&(p.clearcoat.value=g.clearcoat,p.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(p.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,p.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(p.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Nn&&p.clearcoatNormalScale.value.negate())),g.dispersion>0&&(p.dispersion.value=g.dispersion),g.retroreflectivity>0&&(p.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(p.iridescence.value=g.iridescence,p.iridescenceIOR.value=g.iridescenceIOR,p.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(p.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,p.iridescenceMapTransform)),g.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),g.transmission>0&&(p.transmission.value=g.transmission,p.transmissionSamplerMap.value=y.texture,p.transmissionSamplerSize.value.set(y.width,y.height),g.transmissionMap&&(p.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,p.transmissionMapTransform)),p.thickness.value=g.thickness,g.thicknessMap&&(p.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=g.attenuationDistance,p.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(p.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(p.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=g.specularIntensity,p.specularColor.value.copy(g.specularColor),g.specularColorMap&&(p.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,p.specularColorMapTransform)),g.specularIntensityMap&&(p.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,p.specularIntensityMapTransform))}function m(p,g){g.matcap&&(p.matcap.value=g.matcap)}function v(p,g){let y=e.get(g).light;p.referencePosition.value.setFromMatrixPosition(y.matrixWorld),p.nearDistance.value=y.shadow.camera.near,p.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function iM(n,e,t,i){let s={},r={};function a(y,w){let b=w.program;i.uniformBlockBinding(y,b,s[y.id])}function o(y,w){let b=s[y.id];b===void 0&&(m(y),b=c(y),s[y.id]=b,y.addEventListener("dispose",p));let E=w.program;i.updateUBOMapping(y,E);let S=e.render.frame;r[y.id]!==S&&(l(y),r[y.id]=S)}function c(y){let w=n.createBuffer(),b=y.__size,E=y.usage;return n.bindBuffer(n.UNIFORM_BUFFER,w),n.bufferData(n.UNIFORM_BUFFER,b,E),n.bindBuffer(n.UNIFORM_BUFFER,null),w}function l(y){let w=s[y.id],b=y.uniforms,E=y.__cache;n.bindBuffer(n.UNIFORM_BUFFER,w);for(let S=0,x=b.length;S<x;S++){let T=b[S];if(Array.isArray(T))for(let I=0,C=T.length;I<C;I++)h(T[I],S,I,E);else h(T,S,0,E)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(y,w,b,E){if(d(y,w,b,E)===!0){let S=y.__offset,x=y.value;if(Array.isArray(x)){let T=0;for(let I=0;I<x.length;I++){let C=x[I],L=v(C,!0);u(C,y.__data,T),T+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else u(x,y.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,S,y.__data)}}function u(y,w,b){typeof y=="number"||typeof y=="boolean"?w[b]=y:y.isMatrix3?(w[b]=y.elements[0],w[b+1]=y.elements[1],w[b+2]=y.elements[2],w[b+3]=0,w[b+4]=y.elements[3],w[b+5]=y.elements[4],w[b+6]=y.elements[5],w[b+7]=0,w[b+8]=y.elements[6],w[b+9]=y.elements[7],w[b+10]=y.elements[8],w[b+11]=0):ArrayBuffer.isView(y)?w.set(y.subarray(0,w.length-b),b):y.toArray(w,b)}function d(y,w,b,E){let S=y.value,x=w+"_"+b;if(Array.isArray(S)){E[x]===void 0&&(E[x]=[]);let T=E[x],I=!1;for(let C=0;C<S.length;C++)f(S[C],T,C)===!0&&(I=!0);return I}return f(S,E,x)}function f(y,w,b){if(w[b]===void 0)return typeof y=="number"||typeof y=="boolean"?w[b]=y:ArrayBuffer.isView(y)?w[b]=y.slice():w[b]=y.clone(),!0;{let E=w[b];if(typeof y=="number"||typeof y=="boolean"){if(E!==y)return w[b]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(E.equals(y)===!1)return E.copy(y),!0}}return!1}function m(y){let w=y.uniforms,b=0,E=16;for(let x=0,T=w.length;x<T;x++){let I=Array.isArray(w[x])?w[x]:[w[x]];for(let C=0,L=I.length;C<L;C++){let V=I[C],U=Array.isArray(V.value)?V.value:[V.value],N=Array.isArray(w[x])||Array.isArray(V.value),k=b;for(let W=0,O=U.length;W<O;W++){let q=U[W],j=v(q,N),ue=b%E,Me=ue%j.boundary,Fe=ue+Me;b+=Me,Fe!==0&&E-Fe<j.storage&&(b+=E-Fe),W===0&&(k=b),b+=j.storage}let Y=V.type==="int"?Int32Array:V.type==="uint"?Uint32Array:Float32Array;V.__data=new Y((b-k)/Float32Array.BYTES_PER_ELEMENT),V.__offset=k}}let S=b%E;return S>0&&(b+=E-S),y.__size=b,y.__cache={},this}function v(y,w){let b={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(b.boundary=4,b.storage=4):y.isVector2?(b.boundary=8,b.storage=8):y.isVector3||y.isColor?(b.boundary=16,b.storage=12):y.isVector4?(b.boundary=16,b.storage=16):y.isMatrix3?(b.boundary=16,b.storage=48):y.isMatrix4?(b.boundary=16,b.storage=64):y.isTexture?Ke("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(b.boundary=16,b.storage=y.byteLength):Ke("WebGLRenderer: Unsupported uniform value type.",y),w===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function p(y){let w=y.target;w.removeEventListener("dispose",p),n.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function g(){for(let y in s)n.deleteBuffer(s[y]);s={},r={}}return{bind:a,update:o,dispose:g}}var sM=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ui=null;function rM(){return Ui===null&&(Ui=new Ii(sM,16,16,ys,ii),Ui.name="DFG_LUT",Ui.minFilter=un,Ui.magFilter=un,Ui.wrapS=Ei,Ui.wrapT=Ei,Ui.generateMipmaps=!1,Ui.needsUpdate=!0),Ui}var ch=class{constructor(e={}){let{canvas:t=Op(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=An}=e;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=a;let v=f,p=new Set([Sl,bl,Ml]),g=new Set([An,_i,jr,Ks,vl,yl]),y=new Uint32Array(4),w=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[],intensity:[]},E=null,S=null,x=[],T=[],I=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Di,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,L=!1,V=null,U=null,N=null,k=null;this._outputColorSpace=_n;let Y=0,W=0,O=null,q=-1,j=null,ue=new yt,Me=new yt,Fe=null,K=new et(0),ce=0,me=t.width,Ue=t.height,we=1,He=null,St=null,ze=new yt(0,0,me,Ue),qe=new yt(0,0,me,Ue),nt=!1,he=new fs,be=new el,ge=!1,_e=!1,Ee=new Qe,Je=new B,Pe=new yt,ot={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},it=!1;function _t(){return O===null?we:1}let G=i;function zt(A,X){return t.getContext(A,X)}let ct,Lt,Te,Rt,D,F,M,_,R,H,z,Q,ne,Z,$,re,ae,P,ie,de,fe,ye,Re;try{let A={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",lt,!1),t.addEventListener("webglcontextrestored",Xe,!1),t.addEventListener("webglcontextcreationerror",Le,!1),G===null){let X="webgl2";if(G=zt(X,A),G===null)throw zt(X)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ze()}catch(A){throw t.removeEventListener("webglcontextlost",lt,!1),t.removeEventListener("webglcontextrestored",Xe,!1),t.removeEventListener("webglcontextcreationerror",Le,!1),je("WebGLRenderer: "+A.message),A}function Ze(){ct=new g1(G),ct.init(),fe=new jy(G,ct),Lt=new r1(G,ct,e,fe),Te=new Jy(G,ct),Lt.reversedDepthBuffer&&d&&Te.buffers.depth.setReversed(!0),U=G.createFramebuffer(),N=G.createFramebuffer(),k=G.createFramebuffer(),Rt=new v1(G),D=new Fy,F=new Ky(G,ct,Te,D,Lt,fe,Rt),M=new m1(C),_=new _x(G),ye=new i1(G,_),R=new x1(G,_,Rt,ye),H=new M1(G,R,_,ye,Rt),P=new y1(G,Lt,F),$=new a1(D),z=new Uy(C,M,ct,Lt,ye,$),Q=new nM(C,D),ne=new By,Z=new Wy(ct),ae=new n1(C,M,Te,H,m,c),re=new $y(C,H,Lt),Re=new iM(G,Rt,Lt,Te),ie=new s1(G,ct,Rt),de=new _1(G,ct,Rt),Rt.programs=z.programs,C.capabilities=Lt,C.extensions=ct,C.properties=D,C.renderLists=ne,C.shadowMap=re,C.state=Te,C.info=Rt}v!==An&&(I=new S1(v,t.width,t.height,o,s,r));let pe=new xd(C,G);this.xr=pe,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){let A=ct.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=ct.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return we},this.setPixelRatio=function(A){A===void 0||A===we||(we=A,this.setSize(me,Ue,!1))},this.getSize=function(A){return A.set(me,Ue)},this.setSize=function(A,X,se=!0){if(pe.isPresenting){Ke("WebGLRenderer: Can't change size while VR device is presenting.");return}me=A,Ue=X,t.width=Math.floor(A*we),t.height=Math.floor(X*we),se===!0&&(t.style.width=A+"px",t.style.height=X+"px"),I!==null&&I.setSize(t.width,t.height),this.setViewport(0,0,A,X)},this.getDrawingBufferSize=function(A){return A.set(me*we,Ue*we).floor()},this.setDrawingBufferSize=function(A,X,se){me=A,Ue=X,we=se,t.width=Math.floor(A*se),t.height=Math.floor(X*se),I!==null&&I.setSize(t.width,t.height),this.setViewport(0,0,A,X)},this.setEffects=function(A){if(v===An){je("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let X=0;X<A.length;X++)if(A[X].isOutputPass===!0){Ke("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(ue)},this.getViewport=function(A){return A.copy(ze)},this.setViewport=function(A,X,se,ee){A.isVector4?ze.set(A.x,A.y,A.z,A.w):ze.set(A,X,se,ee),Te.viewport(ue.copy(ze).multiplyScalar(_t()).round())},this.getScissor=function(A){return A.copy(qe)},this.setScissor=function(A,X,se,ee){A.isVector4?qe.set(A.x,A.y,A.z,A.w):qe.set(A,X,se,ee),Te.scissor(Me.copy(qe).multiplyScalar(_t()).round())},this.getScissorTest=function(){return nt},this.setScissorTest=function(A){Te.setScissorTest(nt=A)},this.setOpaqueSort=function(A){He=A},this.setTransparentSort=function(A){St=A},this.getClearColor=function(A){return A.copy(ae.getClearColor())},this.setClearColor=function(){ae.setClearColor(...arguments)},this.getClearAlpha=function(){return ae.getClearAlpha()},this.setClearAlpha=function(){ae.setClearAlpha(...arguments)},this.clear=function(A=!0,X=!0,se=!0){let ee=0;if(A){let te=!1;if(O!==null){let Ce=O.texture.format;te=p.has(Ce)}if(te){let Ce=O.texture.type,Ve=g.has(Ce),Ie=ae.getClearColor(),Ne=ae.getClearAlpha(),$e=Ie.r,tt=Ie.g,gt=Ie.b;Ve?(y[0]=$e,y[1]=tt,y[2]=gt,y[3]=Ne,G.clearBufferuiv(G.COLOR,0,y)):(w[0]=$e,w[1]=tt,w[2]=gt,w[3]=Ne,G.clearBufferiv(G.COLOR,0,w))}else ee|=G.COLOR_BUFFER_BIT}X&&(ee|=G.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),se&&(ee|=G.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ee!==0&&G.clear(ee)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),V=A},this.dispose=function(){t.removeEventListener("webglcontextlost",lt,!1),t.removeEventListener("webglcontextrestored",Xe,!1),t.removeEventListener("webglcontextcreationerror",Le,!1),I!==null&&I.dispose(),ae.dispose(),ne.dispose(),Z.dispose(),F.dispose(),D.dispose(),M.dispose(),H.dispose(),R.dispose(),ye.dispose(),Re.dispose(),z.dispose(),pe.dispose(),pe.removeEventListener("sessionstart",sf),pe.removeEventListener("sessionend",rf),Ls.stop()};function lt(A){A.preventDefault(),za("WebGLRenderer: Context Lost."),L=!0}function Xe(){za("WebGLRenderer: Context Restored."),L=!1;let A=Rt.autoReset,X=re.enabled,se=re.autoUpdate,ee=re.needsUpdate,te=re.type;Ze(),Rt.autoReset=A,re.enabled=X,re.autoUpdate=se,re.needsUpdate=ee,re.type=te}function Le(A){je("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function ht(A){let X=A.target;X.removeEventListener("dispose",ht),an(X)}function an(A){li(A),D.remove(A)}function li(A){let X=D.get(A).programs;X!==void 0&&(X.forEach(function(se){z.releaseProgram(se)}),(A.isShaderMaterial||A.isNodeMaterial)&&z.releaseShaderCache(A))}this.renderBufferDirect=function(A,X,se,ee,te,Ce){X===null&&(X=ot);let Ve=te.isMesh&&te.matrixWorld.determinantAffine()<0,Ie=jm(A,X,se,ee,te);Te.setMaterial(ee,Ve);let Ne=se.index,$e=1;if(ee.wireframe===!0){if(Ne=R.getWireframeAttribute(se),Ne===void 0)return;$e=2}let tt=se.drawRange,gt=se.attributes.position,We=tt.start*$e,ft=(tt.start+tt.count)*$e;Ce!==null&&(We=Math.max(We,Ce.start*$e),ft=Math.min(ft,(Ce.start+Ce.count)*$e)),Ne!==null?(We=Math.max(We,0),ft=Math.min(ft,Ne.count)):gt!=null&&(We=Math.max(We,0),ft=Math.min(ft,gt.count));let jt=ft-We;if(jt<0||jt===1/0)return;ye.setup(te,ee,Ie,se,Ne);let Ht,Ot=ie;if(Ne!==null&&(Ht=_.get(Ne),Ot=de,Ot.setIndex(Ht)),te.isMesh)ee.wireframe===!0?(Te.setLineWidth(ee.wireframeLinewidth*_t()),Ot.setMode(G.LINES)):Ot.setMode(G.TRIANGLES);else if(te.isLine){let Mn=ee.linewidth;Mn===void 0&&(Mn=1),Te.setLineWidth(Mn*_t()),te.isLineSegments?Ot.setMode(G.LINES):te.isLineLoop?Ot.setMode(G.LINE_LOOP):Ot.setMode(G.LINE_STRIP)}else te.isPoints?Ot.setMode(G.POINTS):te.isSprite&&Ot.setMode(G.TRIANGLES);if(te.isBatchedMesh)if(ct.get("WEBGL_multi_draw"))Ot.renderMultiDraw(te._multiDrawStarts,te._multiDrawCounts,te._multiDrawCount);else{let Mn=te._multiDrawStarts,Ge=te._multiDrawCounts,Ln=te._multiDrawCount,Ct=Ne?_.get(Ne).bytesPerElement:1,Ds=D.get(ee).currentProgram.getUniforms();for(let bn=0;bn<Ln;bn++)Ds.setValue(G,"_gl_DrawID",bn),Ot.render(Mn[bn]/Ct,Ge[bn])}else if(te.isInstancedMesh)Ot.renderInstances(We,jt,te.count);else if(se.isInstancedBufferGeometry){let Mn=se._maxInstanceCount!==void 0?se._maxInstanceCount:1/0,Ge=Math.min(se.instanceCount,Mn);Ot.renderInstances(We,jt,Ge)}else Ot.render(We,jt)};function nf(A,X,se,ee){V!==null&&A.isNodeMaterial&&V.setObject(ee,A),ge===!0&&$.setState(A,se,!1),A.transparent===!0&&A.side===ni&&A.forceSinglePass===!1?(A.side=Nn,A.needsUpdate=!0,Ma(A,X,ee),A.side=_s,A.needsUpdate=!0,Ma(A,X,ee),A.side=ni):Ma(A,X,ee)}this.compile=function(A,X,se=null){se===null&&(se=A),V!==null&&V.renderStart(A,X,se),S=Z.get(se),S.init(X),T.push(S),se.traverseVisible(function(te){te.isLight&&te.layers.test(X.layers)&&(S.pushLight(te),te.castShadow&&S.pushShadow(te))}),A!==se&&A.traverseVisible(function(te){te.isLight&&te.layers.test(X.layers)&&(S.pushLight(te),te.castShadow&&S.pushShadow(te))}),S.setupLights(),V!==null&&V.updateLights(S.state.lightsArray),_e=this.localClippingEnabled,ge=$.init(this.clippingPlanes,_e),ge===!0&&$.setGlobalState(this.clippingPlanes,X),V!==null&&re.render(S.state.shadowsArray,se,X);let ee=new Set;return A.traverse(function(te){if(!(te.isMesh||te.isPoints||te.isLine||te.isSprite))return;let Ce=te.material;if(Ce)if(Array.isArray(Ce))for(let Ve=0;Ve<Ce.length;Ve++){let Ie=Ce[Ve];nf(Ie,se,X,te),ee.add(Ie)}else nf(Ce,se,X,te),ee.add(Ce)}),S=T.pop(),V!==null&&V.renderEnd(),ee},this.compileAsync=function(A,X,se=null){let ee=this.compile(A,X,se);return new Promise(te=>{function Ce(){if(ee.forEach(function(Ve){let Ne=D.get(Ve).currentProgram;(Ne===void 0||Ne.isReady())&&ee.delete(Ve)}),ee.size===0){te(A);return}setTimeout(Ce,10)}ct.get("KHR_parallel_shader_compile")!==null?Ce():setTimeout(Ce,10)})};let kh=null;function Jm(A){kh&&kh(A)}function sf(){Ls.stop()}function rf(){Ls.start()}let Ls=new v0;Ls.setAnimationLoop(Jm),typeof self<"u"&&Ls.setContext(self),this.setAnimationLoop=function(A){kh=A,pe.setAnimationLoop(A),A===null?Ls.stop():Ls.start()},pe.addEventListener("sessionstart",sf),pe.addEventListener("sessionend",rf),this.render=function(A,X){if(X!==void 0&&X.isCamera!==!0){je("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;V!==null&&V.renderStart(A,X);let se=pe.enabled===!0&&pe.isPresenting===!0,ee=I!==null&&(O===null||se)&&I.begin(C,O);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),X.parent===null&&X.matrixWorldAutoUpdate===!0&&X.updateMatrixWorld(),pe.enabled===!0&&pe.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(pe.cameraAutoUpdate===!0&&pe.updateCamera(X),X=pe.getCamera()),A.isScene===!0&&A.onBeforeRender(C,A,X,O),S=Z.get(A,T.length),S.init(X),S.state.textureUnits=F.getTextureUnits(),T.push(S),Ee.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),X.isArrayCamera?be.setFromArrayCamera(X):he.setFromProjectionMatrix(Ee,Qn,X.reversedDepth),_e=this.localClippingEnabled,ge=$.init(this.clippingPlanes,_e),E=ne.get(A,x.length),E.init(),x.push(E),this.info.render.frame++,pe.enabled===!0&&pe.isPresenting===!0){let Ve=C.xr.getDepthSensingMesh();Ve!==null&&zh(Ve,X,-1/0,C.sortObjects)}zh(A,X,0,C.sortObjects),E.finish(),V!==null&&V.updateLights(S.state.lightsArray),C.sortObjects===!0&&E.sort(He,St),it=pe.enabled===!1||pe.isPresenting===!1||pe.hasDepthSensing()===!1,it&&ae.addToRenderList(E,A),this.info.autoReset===!0&&this.info.reset(),ge===!0&&$.beginShadows();let te=S.state.shadowsArray;if(re.render(te,A,X),ge===!0&&$.endShadows(),(ee&&I.hasRenderPass())===!1){let Ve=E.opaque,Ie=E.transmissive;if(S.setupLights(),X.isArrayCamera){let Ne=X.cameras;if(Ie.length>0)for(let $e=0,tt=Ne.length;$e<tt;$e++){let gt=Ne[$e];of(Ve,Ie,A,gt)}it&&ae.render(A);for(let $e=0,tt=Ne.length;$e<tt;$e++){let gt=Ne[$e];af(E,A,gt,gt.viewport)}}else Ie.length>0&&of(Ve,Ie,A,X),it&&ae.render(A),af(E,A,X)}O!==null&&W===0&&(F.updateMultisampleRenderTarget(O),F.updateRenderTargetMipmap(O)),ee&&I.end(C),A.isScene===!0&&A.onAfterRender(C,A,X),ye.resetDefaultState(),q=-1,j=null,T.pop(),T.length>0?(S=T[T.length-1],F.setTextureUnits(S.state.textureUnits),ge===!0&&$.setGlobalState(C.clippingPlanes,S.state.camera)):S=null,x.pop(),x.length>0?E=x[x.length-1]:E=null,V!==null&&V.renderEnd()};function zh(A,X,se,ee){if(A.visible===!1)return;if(A.layers.test(X.layers)){if(A.isGroup)se=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(X);else if(A.isLight)S.pushLight(A),A.castShadow&&S.pushShadow(A);else if(A.isSprite){let Ve=X.isArrayCamera?be:he;if(!A.frustumCulled||A.intersectsFrustum(Ve)){ee&&Pe.setFromMatrixPosition(A.matrixWorld).applyMatrix4(Ee);let Ie=H.update(A),Ne=A.material;Ne.visible&&E.push(A,Ie,Ne,se,Pe.z,null,X)}}else if(A.isMesh||A.isLine||A.isPoints){let Ve=X.isArrayCamera?be:he;if(!A.frustumCulled||A.intersectsFrustum(Ve)){let Ie=H.update(A),Ne=A.material;if(ee&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Pe.copy(A.boundingSphere.center)):(Ie.boundingSphere===null&&Ie.computeBoundingSphere(),Pe.copy(Ie.boundingSphere.center)),Pe.applyMatrix4(A.matrixWorld).applyMatrix4(Ee)),Array.isArray(Ne)){let $e=Ie.groups;for(let tt=0,gt=$e.length;tt<gt;tt++){let We=$e[tt],ft=Ne[We.materialIndex];ft&&ft.visible&&E.push(A,Ie,ft,se,Pe.z,We,X)}}else Ne.visible&&E.push(A,Ie,Ne,se,Pe.z,null,X)}}}let Ce=A.children;for(let Ve=0,Ie=Ce.length;Ve<Ie;Ve++)zh(Ce[Ve],X,se,ee)}function af(A,X,se,ee){let{opaque:te,transmissive:Ce,transparent:Ve}=A;S.setupLightsView(se),ge===!0&&$.setGlobalState(C.clippingPlanes,se),ee&&Te.viewport(ue.copy(ee)),te.length>0&&ic(te,X,se),Ce.length>0&&ic(Ce,X,se),Ve.length>0&&ic(Ve,X,se),Te.buffers.depth.setTest(!0),Te.buffers.depth.setMask(!0),Te.buffers.color.setMask(!0),Te.setPolygonOffset(!1)}function of(A,X,se,ee){if((se.isScene===!0?se.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[ee.id]===void 0){let We=ct.has("EXT_color_buffer_half_float")||ct.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[ee.id]=new qn(1,1,{generateMipmaps:!0,type:We?ii:An,minFilter:Js,samples:Math.max(4,Lt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:xt.workingColorSpace})}let Ce=S.state.transmissionRenderTarget[ee.id],Ve=ee.viewport||ue;Ce.setSize(Ve.z*C.transmissionResolutionScale,Ve.w*C.transmissionResolutionScale);let Ie=C.getRenderTarget(),Ne=C.getActiveCubeFace(),$e=C.getActiveMipmapLevel();C.setRenderTarget(Ce),C.getClearColor(K),ce=C.getClearAlpha(),ce<1&&C.setClearColor(16777215,.5),C.clear(),it&&ae.render(se);let tt=C.toneMapping;C.toneMapping=Di;let gt=ee.viewport;if(ee.viewport!==void 0&&(ee.viewport=void 0),S.setupLightsView(ee),ge===!0&&$.setGlobalState(C.clippingPlanes,ee),ic(A,se,ee),F.updateMultisampleRenderTarget(Ce),F.updateRenderTargetMipmap(Ce),ct.has("WEBGL_multisampled_render_to_texture")===!1){let We=!1;for(let ft=0,jt=X.length;ft<jt;ft++){let Ht=X[ft],{object:Ot,geometry:Mn,material:Ge,group:Ln}=Ht;if(Ge.side===ni&&Ot.layers.test(ee.layers)){let Ct=Ge.side;Ge.side=Nn,Ge.needsUpdate=!0,cf(Ot,se,ee,Mn,Ge,Ln),Ge.side=Ct,Ge.needsUpdate=!0,We=!0}}We===!0&&(F.updateMultisampleRenderTarget(Ce),F.updateRenderTargetMipmap(Ce))}C.setRenderTarget(Ie,Ne,$e),C.setClearColor(K,ce),gt!==void 0&&(ee.viewport=gt),C.toneMapping=tt}function ic(A,X,se){let ee=X.isScene===!0?X.overrideMaterial:null;for(let te=0,Ce=A.length;te<Ce;te++){let Ve=A[te],{object:Ie,geometry:Ne,group:$e}=Ve,tt=Ve.material;tt.allowOverride===!0&&ee!==null&&(tt=ee),Ie.layers.test(se.layers)&&cf(Ie,X,se,Ne,tt,$e)}}function cf(A,X,se,ee,te,Ce){V!==null&&te.isNodeMaterial&&V.setObject(A,te),A.onBeforeRender(C,X,se,ee,te,Ce),A.modelViewMatrix.multiplyMatrices(se.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),te.onBeforeRender(C,X,se,ee,A,Ce),te.transparent===!0&&te.side===ni&&te.forceSinglePass===!1?(te.side=Nn,te.needsUpdate=!0,C.renderBufferDirect(se,X,ee,te,A,Ce),te.side=_s,te.needsUpdate=!0,C.renderBufferDirect(se,X,ee,te,A,Ce),te.side=ni):C.renderBufferDirect(se,X,ee,te,A,Ce),A.onAfterRender(C,X,se,ee,te,Ce)}function lf(A){let X=0;for(let se of A)se.texture!==null&&X++;return X}function Ma(A,X,se){X.isScene!==!0&&(X=ot);let ee=D.get(A),te=S.state.lights,Ce=S.state.shadowsArray,Ve=te.state.version,Ie=z.getParameters(A,te.state,Ce,X,se,S.state.lightProbeGridArray),Ne=z.getProgramCacheKey(Ie),$e=ee.programs;ee.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?X.environment:null,ee.fog=X.fog;let tt=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;ee.envMap=M.get(A.envMap||ee.environment,tt),ee.envMapRotation=ee.environment!==null&&A.envMap===null?X.environmentRotation:A.envMapRotation,$e===void 0&&(A.addEventListener("dispose",ht),$e=new Map,ee.programs=$e,ee.programVariants=new Map);let gt=$e.get(Ne);if(gt!==void 0){if(ee.currentProgram===gt&&ee.lightsStateVersion===Ve)return uf(A,Ie),gt}else Ie.uniforms=z.getUniforms(A),V!==null&&A.isNodeMaterial&&V.build(A,se,Ie),A.onBeforeCompile(Ie,C),gt=z.acquireProgram(Ie,Ne),$e.set(Ne,gt),ee.uniforms=Ie.uniforms;let We=ee.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(We.clippingPlanes=$.uniform),uf(A,Ie),ee.needsLights=eg(A),ee.lightsStateVersion=Ve,ee.needsLights&&(We.ambientLightColor.value=te.state.ambient,We.sunLights.value=te.state.sun,We.sunLightShadows.value=te.state.sunShadow,We.directionalLights.value=te.state.directional,We.directionalLightShadows.value=te.state.directionalShadow,We.spotLights.value=te.state.spot,We.spotLightShadows.value=te.state.spotShadow,We.rectAreaLights.value=te.state.rectArea,We.ltc_1.value=te.state.rectAreaLTC1,We.ltc_2.value=te.state.rectAreaLTC2,We.pointLights.value=te.state.point,We.pointLightShadows.value=te.state.pointShadow,We.hemisphereLights.value=te.state.hemi,We.sunShadowMatrix.value=te.state.sunShadowMatrix,We.sunShadowCascade.value=te.state.sunShadowCascade,We.directionalShadowMatrix.value=te.state.directionalShadowMatrix,We.spotLightMatrix.value=te.state.spotLightMatrix,We.spotLightMap.value=te.state.spotLightMap,We.pointShadowMatrix.value=te.state.pointShadowMatrix),ee.numLightProbeGrids=lf(S.state.lightProbeGridArray),ee.currentProgram=gt,ee.uniformsList=null,gt}function Km(A,X,se,ee,te){let Ce=D.get(A),Ve=Ce.currentProgram.id+","+ee+","+te,Ie=Ce.programVariants.get(Ve);return Ie===void 0?(Ie=Ma(A,X,se),Ce.programVariants.set(Ve,Ie)):(Ce.currentProgram=Ie,Ce.uniformsList=null,Ce.outputColorSpace=ee,Ce.toneMapping=te),Ie}function hf(A){if(A.uniformsList===null){let X=A.currentProgram.getUniforms();A.uniformsList=ta.seqWithValue(X.seq,A.uniforms)}return A.uniformsList}function uf(A,X){let se=D.get(A);se.outputColorSpace=X.outputColorSpace,se.batching=X.batching,se.batchingColor=X.batchingColor,se.instancing=X.instancing,se.instancingColor=X.instancingColor,se.instancingMorph=X.instancingMorph,se.skinning=X.skinning,se.morphTargets=X.morphTargets,se.morphNormals=X.morphNormals,se.morphColors=X.morphColors,se.morphTargetsCount=X.morphTargetsCount,se.numClippingPlanes=X.numClippingPlanes,se.numIntersection=X.numClipIntersection,se.vertexAlphas=X.vertexAlphas,se.vertexTangents=X.vertexTangents,se.toneMapping=X.toneMapping}function jm(A,X,se,ee,te){X.isScene!==!0&&(X=ot),F.resetTextureUnits();let Ce=X.fog,Ve=ee.isMeshStandardMaterial||ee.isMeshLambertMaterial||ee.isMeshPhongMaterial?X.environment:null,Ie=O===null?C.outputColorSpace:O.isXRRenderTarget===!0?O.texture.colorSpace:xt.workingColorSpace,Ne=ee.isMeshStandardMaterial||ee.isMeshLambertMaterial&&!ee.envMap||ee.isMeshPhongMaterial&&!ee.envMap,$e=M.get(ee.envMap||Ve,Ne),tt=ee.vertexColors===!0&&!!se.attributes.color&&se.attributes.color.itemSize===4,gt=!!se.attributes.tangent&&(!!ee.normalMap||ee.anisotropy>0),We=!!se.morphAttributes.position,ft=!!se.morphAttributes.normal,jt=!!se.morphAttributes.color,Ht=Di;ee.toneMapped&&(O===null||O.isXRRenderTarget===!0)&&(Ht=C.toneMapping);let Ot=se.morphAttributes.position||se.morphAttributes.normal||se.morphAttributes.color,Mn=Ot!==void 0?Ot.length:0,Ge=D.get(ee),Ln=S.state.lights;if(ge===!0&&(_e===!0||A!==j)){let Vt=A===j&&ee.id===q;$.setState(ee,A,Vt)}let Ct=!1,Ds=!1;ee.version===Ge.__version?Ge.needsLights&&Ge.lightsStateVersion!==Ln.state.version||te.isBatchedMesh&&Ge.batching===!1||!te.isBatchedMesh&&Ge.batching===!0||te.isBatchedMesh&&Ge.batchingColor===!0&&te._colorsTexture===null||te.isBatchedMesh&&Ge.batchingColor===!1&&te._colorsTexture!==null||te.isInstancedMesh&&Ge.instancing===!1||!te.isInstancedMesh&&Ge.instancing===!0||te.isSkinnedMesh&&Ge.skinning===!1||!te.isSkinnedMesh&&Ge.skinning===!0||te.isInstancedMesh&&Ge.instancingColor===!0&&te.instanceColor===null||te.isInstancedMesh&&Ge.instancingColor===!1&&te.instanceColor!==null||te.isInstancedMesh&&Ge.instancingMorph===!0&&te.morphTexture===null||te.isInstancedMesh&&Ge.instancingMorph===!1&&te.morphTexture!==null||Ge.envMap!==$e||ee.fog===!0&&Ge.fog!==Ce||Ge.numClippingPlanes!==void 0&&(Ge.numClippingPlanes!==$.numPlanes||Ge.numIntersection!==$.numIntersection)||Ge.vertexAlphas!==tt||Ge.vertexTangents!==gt||Ge.morphTargets!==We||Ge.morphNormals!==ft||Ge.morphColors!==jt||Ge.morphTargetsCount!==Mn||Ge.numLightProbeGrids!==lf(S.state.lightProbeGridArray)?Ct=!0:(Ge.outputColorSpace!==Ie||Ge.toneMapping!==Ht)&&(Ds=!0):(Ct=!0,Ge.__version=ee.version);let bn=Ge.currentProgram;(Ct===!0||Ds===!0)&&(bn=Ds===!0?Km(ee,X,te,Ie,Ht):Ma(ee,X,te),V&&ee.isNodeMaterial&&V.onUpdateProgram(ee,bn,Ge));let sc=!1,as=!1,Ns=!1,wt=bn.getUniforms(),xn=Ge.uniforms;if(Te.useProgram(bn.program)&&(sc=!0,as=!0,Ns=!0),ee.id!==q&&(q=ee.id,as=!0),sc||j!==A){Te.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),wt.setValue(G,"projectionMatrix",A.projectionMatrix),wt.setValue(G,"viewMatrix",A.matrixWorldInverse);let ln=wt.map.cameraPosition;ln!==void 0&&ln.setValue(G,Je.setFromMatrixPosition(A.matrixWorld)),Lt.logarithmicDepthBuffer&&wt.setValue(G,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(ee.isMeshPhongMaterial||ee.isMeshToonMaterial||ee.isMeshLambertMaterial||ee.isMeshBasicMaterial||ee.isMeshStandardMaterial||ee.isShaderMaterial)&&wt.setValue(G,"isOrthographic",A.isOrthographicCamera===!0),j!==A&&(j=A,as=!0,Ns=!0)}if(Ge.needsLights&&(Ln.state.sunShadowMap.length>0&&wt.setValue(G,"sunShadowMap",Ln.state.sunShadowMap,F),Ln.state.directionalShadowMap.length>0&&wt.setValue(G,"directionalShadowMap",Ln.state.directionalShadowMap,F),Ln.state.spotShadowMap.length>0&&wt.setValue(G,"spotShadowMap",Ln.state.spotShadowMap,F),Ln.state.pointShadowMap.length>0&&wt.setValue(G,"pointShadowMap",Ln.state.pointShadowMap,F)),te.isSkinnedMesh){wt.setOptional(G,te,"bindMatrix"),wt.setOptional(G,te,"bindMatrixInverse");let Vt=te.skeleton;Vt&&(Vt.boneTexture===null&&Vt.computeBoneTexture(),wt.setValue(G,"boneTexture",Vt.boneTexture,F))}te.isBatchedMesh&&(wt.setOptional(G,te,"batchingTexture"),wt.setValue(G,"batchingTexture",te._matricesTexture,F),wt.setOptional(G,te,"batchingIdTexture"),wt.setValue(G,"batchingIdTexture",te._indirectTexture,F),wt.setOptional(G,te,"batchingColorTexture"),te._colorsTexture!==null&&wt.setValue(G,"batchingColorTexture",te._colorsTexture,F));let hi=se.morphAttributes;if((hi.position!==void 0||hi.normal!==void 0||hi.color!==void 0)&&P.update(te,se,bn),(as||Ge.receiveShadow!==te.receiveShadow)&&(Ge.receiveShadow=te.receiveShadow,wt.setValue(G,"receiveShadow",te.receiveShadow)),(ee.isMeshStandardMaterial||ee.isMeshLambertMaterial||ee.isMeshPhongMaterial)&&ee.envMap===null&&X.environment!==null&&(xn.envMapIntensity.value=X.environmentIntensity),xn.dfgLUT!==void 0&&(xn.dfgLUT.value=rM()),as){if(wt.setValue(G,"toneMappingExposure",C.toneMappingExposure),Ge.needsLights&&Qm(xn,Ns),Ce&&ee.fog===!0&&Q.refreshFogUniforms(xn,Ce),Q.refreshMaterialUniforms(xn,ee,we,Ue,S.state.transmissionRenderTarget[A.id]),Ge.needsLights&&Ge.numLightProbeGrids>0){let Vt=b,ln=0;for(let bi of S.state.lightProbeGridArray)bi.texture!==null&&(Vt.textures[ln]=bi.texture,Vt.min[ln]=bi.boundingBox.min,Vt.max[ln]=bi.boundingBox.max,Vt.resolution[ln]=bi.resolution,Vt.intensity[ln]=bi.intensity,ln++);for(let bi in Vt)Vt[bi].length=ln;xn.probesSH.value=Vt.textures,xn.probesMin.value=Vt.min,xn.probesMax.value=Vt.max,xn.probesResolution.value=Vt.resolution,xn.probesIntensity.value=Vt.intensity}ta.upload(G,hf(Ge),xn,F)}if(ee.isShaderMaterial&&ee.uniformsNeedUpdate===!0&&(ta.upload(G,hf(Ge),xn,F),ee.uniformsNeedUpdate=!1),ee.isSpriteMaterial&&wt.setValue(G,"center",te.center),wt.setValue(G,"modelViewMatrix",te.modelViewMatrix),wt.setValue(G,"normalMatrix",te.normalMatrix),wt.setValue(G,"modelMatrix",te.matrixWorld),ee.uniformsGroups!==void 0){let Vt=ee.uniformsGroups;for(let ln=0,bi=Vt.length;ln<bi;ln++){let ff=Vt[ln];Re.update(ff,bn),Re.bind(ff,bn)}}return bn}function Qm(A,X){A.ambientLightColor.needsUpdate=X,A.sunLights.needsUpdate=X,A.sunLightShadows.needsUpdate=X,A.directionalLights.needsUpdate=X,A.directionalLightShadows.needsUpdate=X,A.pointLights.needsUpdate=X,A.pointLightShadows.needsUpdate=X,A.spotLights.needsUpdate=X,A.spotLightShadows.needsUpdate=X,A.rectAreaLights.needsUpdate=X,A.hemisphereLights.needsUpdate=X}function eg(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return Y},this.getActiveMipmapLevel=function(){return W},this.getRenderTarget=function(){return O},this.setRenderTargetTextures=function(A,X,se){let ee=D.get(A);ee.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,ee.__autoAllocateDepthBuffer===!1&&(ee.__useRenderToTexture=!1),D.get(A.texture).__webglTexture=X,D.get(A.depthTexture).__webglTexture=ee.__autoAllocateDepthBuffer?void 0:se,ee.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,X){let se=D.get(A);se.__webglFramebuffer=X,se.__useDefaultFramebuffer=X===void 0},this.setRenderTarget=function(A,X=0,se=0){O=A,Y=X,W=se;let ee=null,te=!1,Ce=!1;if(A){let Ie=D.get(A);if(Ie.__useDefaultFramebuffer!==void 0){Te.bindFramebuffer(G.FRAMEBUFFER,Ie.__webglFramebuffer),ue.copy(A.viewport),Me.copy(A.scissor),Fe=A.scissorTest,Te.viewport(ue),Te.scissor(Me),Te.setScissorTest(Fe),q=-1;return}else if(Ie.__webglFramebuffer===void 0)F.setupRenderTarget(A);else if(Ie.__hasExternalTextures)F.rebindTextures(A,D.get(A.texture).__webglTexture,D.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let tt=A.depthTexture;if(Ie.__boundDepthTexture!==tt){if(tt!==null&&D.has(tt)&&(A.width!==tt.image.width||A.height!==tt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");F.setupDepthRenderbuffer(A)}}let Ne=A.texture;(Ne.isData3DTexture||Ne.isDataArrayTexture||Ne.isCompressedArrayTexture)&&(Ce=!0);let $e=D.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray($e[X])?ee=$e[X][se]:ee=$e[X],te=!0):A.samples>0&&F.useMultisampledRTT(A)===!1?ee=D.get(A).__webglMultisampledFramebuffer:Array.isArray($e)?ee=$e[se]:ee=$e,ue.copy(A.viewport),Me.copy(A.scissor),Fe=A.scissorTest}else ue.copy(ze).multiplyScalar(we).round(),Me.copy(qe).multiplyScalar(we).round(),Fe=nt;if(se!==0&&(ee=U),Te.bindFramebuffer(G.FRAMEBUFFER,ee)&&Te.drawBuffers(A,ee),Te.viewport(ue),Te.scissor(Me),Te.setScissorTest(Fe),te){let Ie=D.get(A.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_CUBE_MAP_POSITIVE_X+X,Ie.__webglTexture,se)}else if(Ce){let Ie=X;for(let Ne=0;Ne<A.textures.length;Ne++){let $e=D.get(A.textures[Ne]);G.framebufferTextureLayer(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0+Ne,$e.__webglTexture,se,Ie)}}else if(A!==null&&se!==0){let Ie=D.get(A.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,Ie.__webglTexture,se)}q=-1};function df(A){let X=D.get(A);return(X.__readFormat!==A.format||X.__readType!==A.type)&&(X.__readFormat=A.format,X.__readType=A.type,X.__formatReadable=Lt.textureFormatReadable(A.format),X.__typeReadable=Lt.textureTypeReadable(A.type)),X}this.readRenderTargetPixels=function(A,X,se,ee,te,Ce,Ve,Ie=0){if(!(A&&A.isWebGLRenderTarget)){je("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ne=D.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ve!==void 0&&(Ne=Ne[Ve]),Array.isArray(Ne)&&(Ne=Ne[0]),Ne){let $e=Te.getBoundFramebuffer(G.READ_FRAMEBUFFER);Te.bindFramebuffer(G.READ_FRAMEBUFFER,Ne);try{let tt=A.textures[Ie],gt=tt.format,We=tt.type;A.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+Ie);let ft=df(tt);if(ft.__formatReadable===!1){je("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ft.__typeReadable===!1){je("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}X>=0&&X<=A.width-ee&&se>=0&&se<=A.height-te&&G.readPixels(X,se,ee,te,fe.convert(gt),fe.convert(We),Ce)}finally{Te.bindFramebuffer(G.READ_FRAMEBUFFER,$e)}}},this.readRenderTargetPixelsAsync=async function(A,X,se,ee,te,Ce,Ve,Ie=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ne=D.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ve!==void 0&&(Ne=Ne[Ve]),Array.isArray(Ne)&&(Ne=Ne[0]),Ne)if(X>=0&&X<=A.width-ee&&se>=0&&se<=A.height-te){let $e=Te.getBoundFramebuffer(G.READ_FRAMEBUFFER);Te.bindFramebuffer(G.READ_FRAMEBUFFER,Ne);let tt=A.textures[Ie],gt=tt.format,We=tt.type;A.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+Ie);let ft=df(tt);if(ft.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ft.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let jt=G.createBuffer();G.bindBuffer(G.PIXEL_PACK_BUFFER,jt),G.bufferData(G.PIXEL_PACK_BUFFER,Ce.byteLength,G.STREAM_READ),G.readPixels(X,se,ee,te,fe.convert(gt),fe.convert(We),0),G.bindBuffer(G.PIXEL_PACK_BUFFER,null),Te.bindFramebuffer(G.READ_FRAMEBUFFER,$e);let Ht=G.fenceSync(G.SYNC_GPU_COMMANDS_COMPLETE,0);return G.flush(),await kp(G,Ht,4),G.bindBuffer(G.PIXEL_PACK_BUFFER,jt),G.getBufferSubData(G.PIXEL_PACK_BUFFER,0,Ce),G.bindBuffer(G.PIXEL_PACK_BUFFER,null),G.deleteBuffer(jt),G.deleteSync(Ht),Ce}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,X=null,se=0){let ee=Math.pow(2,-se),te=Math.floor(A.image.width*ee),Ce=Math.floor(A.image.height*ee),Ve=X!==null?X.x:0,Ie=X!==null?X.y:0;F.setTexture2D(A,0),Te.activeTexture(G.TEXTURE0),G.copyTexSubImage2D(G.TEXTURE_2D,se,0,0,Ve,Ie,te,Ce),Te.unbindTexture()},this.copyTextureToTexture=function(A,X,se=null,ee=null,te=0,Ce=0){let Ve,Ie,Ne,$e,tt,gt,We,ft,jt,Ht=A.isCompressedTexture?A.mipmaps[Ce]:A.image;if(se!==null)Ve=se.max.x-se.min.x,Ie=se.max.y-se.min.y,Ne=se.isBox3?se.max.z-se.min.z:1,$e=se.min.x,tt=se.min.y,gt=se.isBox3?se.min.z:0;else{let wt=Math.pow(2,-te);Ve=Math.floor(A.width*wt),Ie=Math.floor(A.height*wt),A.isDataArrayTexture?Ne=Ht.depth:A.isData3DTexture?Ne=Math.floor(Ht.depth*wt):Ne=1,$e=0,tt=0,gt=0}ee!==null?(We=ee.x,ft=ee.y,jt=ee.z):(We=0,ft=0,jt=0);let Ot=fe.convert(X.format),Mn=fe.convert(X.type),Ge;X.isData3DTexture?(F.setTexture3D(X,0),Ge=G.TEXTURE_3D):X.isDataArrayTexture||X.isCompressedArrayTexture?(F.setTexture2DArray(X,0),Ge=G.TEXTURE_2D_ARRAY):(F.setTexture2D(X,0),Ge=G.TEXTURE_2D),Te.activeTexture(G.TEXTURE0),Te.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,X.flipY),Te.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),Te.pixelStorei(G.UNPACK_ALIGNMENT,X.unpackAlignment);let Ln=Te.getParameter(G.UNPACK_ROW_LENGTH),Ct=Te.getParameter(G.UNPACK_IMAGE_HEIGHT),Ds=Te.getParameter(G.UNPACK_SKIP_PIXELS),bn=Te.getParameter(G.UNPACK_SKIP_ROWS),sc=Te.getParameter(G.UNPACK_SKIP_IMAGES);Te.pixelStorei(G.UNPACK_ROW_LENGTH,Ht.width),Te.pixelStorei(G.UNPACK_IMAGE_HEIGHT,Ht.height),Te.pixelStorei(G.UNPACK_SKIP_PIXELS,$e),Te.pixelStorei(G.UNPACK_SKIP_ROWS,tt),Te.pixelStorei(G.UNPACK_SKIP_IMAGES,gt);let as=A.isDataArrayTexture||A.isData3DTexture,Ns=X.isDataArrayTexture||X.isData3DTexture;if(A.isDepthTexture){let wt=D.get(A),xn=D.get(X),hi=D.get(wt.__renderTarget),Vt=D.get(xn.__renderTarget);Te.bindFramebuffer(G.READ_FRAMEBUFFER,hi.__webglFramebuffer),Te.bindFramebuffer(G.DRAW_FRAMEBUFFER,Vt.__webglFramebuffer);for(let ln=0;ln<Ne;ln++)as&&(G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,D.get(A).__webglTexture,te,gt+ln),G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,D.get(X).__webglTexture,Ce,jt+ln)),G.blitFramebuffer($e,tt,$e+Ve,tt+Ie,We,ft,We+Ve,ft+Ie,G.DEPTH_BUFFER_BIT,G.NEAREST);Te.bindFramebuffer(G.READ_FRAMEBUFFER,null),Te.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else if(te!==0||A.isRenderTargetTexture||D.has(A)){let wt=D.get(A),xn=D.get(X);Te.bindFramebuffer(G.READ_FRAMEBUFFER,N),Te.bindFramebuffer(G.DRAW_FRAMEBUFFER,k);for(let hi=0;hi<Ne;hi++)as?G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,wt.__webglTexture,te,gt+hi):G.framebufferTexture2D(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,wt.__webglTexture,te),Ns?G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,xn.__webglTexture,Ce,jt+hi):G.framebufferTexture2D(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,xn.__webglTexture,Ce),te!==0?G.blitFramebuffer($e,tt,$e+Ve,tt+Ie,We,ft,We+Ve,ft+Ie,G.COLOR_BUFFER_BIT,G.NEAREST):Ns?G.copyTexSubImage3D(Ge,Ce,We,ft,jt+hi,$e,tt,Ve,Ie):G.copyTexSubImage2D(Ge,Ce,We,ft,$e,tt,Ve,Ie);Te.bindFramebuffer(G.READ_FRAMEBUFFER,null),Te.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else Ns?A.isDataTexture||A.isData3DTexture?G.texSubImage3D(Ge,Ce,We,ft,jt,Ve,Ie,Ne,Ot,Mn,Ht.data):X.isCompressedArrayTexture?G.compressedTexSubImage3D(Ge,Ce,We,ft,jt,Ht.width,Ht.height,Ne,Ot,Ht.data):G.texSubImage3D(Ge,Ce,We,ft,jt,Ve,Ie,Ne,Ot,Mn,Ht):A.isDataTexture?G.texSubImage2D(G.TEXTURE_2D,Ce,We,ft,Ve,Ie,Ot,Mn,Ht.data):A.isCompressedTexture?G.compressedTexSubImage2D(G.TEXTURE_2D,Ce,We,ft,Ht.width,Ht.height,Ot,Ht.data):G.texSubImage2D(G.TEXTURE_2D,Ce,We,ft,Ve,Ie,Ot,Mn,Ht);Te.pixelStorei(G.UNPACK_ROW_LENGTH,Ln),Te.pixelStorei(G.UNPACK_IMAGE_HEIGHT,Ct),Te.pixelStorei(G.UNPACK_SKIP_PIXELS,Ds),Te.pixelStorei(G.UNPACK_SKIP_ROWS,bn),Te.pixelStorei(G.UNPACK_SKIP_IMAGES,sc),Ce===0&&X.generateMipmaps===!0&&X.mipmapsAutoUpdate===!0&&G.generateMipmap(Ge),Te.unbindTexture()},this.initRenderTarget=function(A){D.get(A).__webglFramebuffer===void 0&&F.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?F.setTextureCube(A,0):A.isData3DTexture?F.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?F.setTexture2DArray(A,0):F.setTexture2D(A,0),Te.unbindTexture()},this.resetState=function(){Y=0,W=0,O=null,Te.reset(),ye.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Qn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=xt._getDrawingBufferColorSpace(e),t.unpackColorSpace=xt._getUnpackColorSpace()}};var pt=matchMedia("(prefers-reduced-motion: reduce)").matches,sn=(n,e=0,t=1)=>Math.min(t,Math.max(e,n)),Ft=(n,e,t)=>n+(e-n)*t,Jt=n=>(n=sn(n))*n*(3-2*n),yn=n=>(n=sn(n))*n*n*(n*(n*6-15)+10),I0=n=>1-(1-sn(n))**3,vd=(n,e=1.5)=>1+(e+1)*(sn(n)-1)**3+e*(sn(n)-1)**2,P0=(n,e,t,i)=>n+(e-n)*(1-Math.exp(-t*i)),_d=Number(/^#gently-(\d)$/.exec(location.hash)?.[1]??0);function aM(){_d>=3||(location.replace(`#gently-${_d+1}`),location.reload())}function L0({step:n=()=>{},draw:e=()=>{},resize:t=()=>{},highest:i=2,lowest:s=.6}){let r=Math.max(s,Math.min(devicePixelRatio||1,i)*.6**_d),a=[],o=!1,c,l,h,u=[],d=0,f,m={time:0,paused:!1,seeking:!1,deferPaint:!1,layers:new Set,idle:0,W:innerWidth,H:innerHeight,isTall:innerWidth<innerHeight*.95,touched(){m.idle=0},followAudio(E){l=E,h=void 0},during(E,S=()=>{}){return new Promise(x=>a.push({t:0,seconds:E,fn:S,done:x}))},wait:E=>m.during(E),until(E,S=1/0){return new Promise(x=>a.push({t:0,seconds:S,test:E,done:x}))},async run(E,S=1/30){m.seeking=!0;try{for(let x=0;x<E;x+=S){y(S);for(let T=0;T<6;T++)await null}p(S)}finally{m.seeking=!1}},sharpen(E=2){o=!0,r=E,v()},async start(E){v(),addEventListener("resize",v),document.addEventListener("visibilitychange",()=>{c=void 0}),addEventListener("webglcontextlost",aM,{capture:!0});for(let S of["pointerdown","pointermove","keydown","wheel"])addEventListener(S,x=>(S!=="pointermove"||x.buttons||x.pointerType==="mouse")&&m.touched(),{capture:!0,passive:!0});E&&await g(E),requestAnimationFrame(b)}};function v(){m.W=innerWidth,m.H=innerHeight,m.isTall=innerWidth<innerHeight*.95,m.ratio=r,t({W:m.W,H:m.H,ratio:r}),m.paused&&p(0)}function p(E){if(e(E),!m.isBlind)for(let S of m.layers)S(m)}async function g(E){let{render:S,debug:x}=E;x.checkShaderErrors=!1,E.render=(I,C)=>E.compile(I,C);try{e(0)}finally{E.render=S,E.setRenderTarget(null)}let T=performance.now()+6e3;for(;performance.now()<T&&!E.info.programs.every(I=>I.isReady());)await new Promise(I=>setTimeout(I,30))}function y(E){m.time+=E,m.idle+=E;let S=a;a=[];for(let x of S){if(x.t+=E,x.test){let T=!!x.test();T||x.t>=x.seconds?x.done(T):a.push(x);continue}x.fn(x.seconds>0?sn(x.t/x.seconds):1,x.t),x.t>=x.seconds?x.done():a.push(x)}n(E,m.time)}function w(E){if(o||E>.4||(d+=E,u.push(E)<30&&(u.length<9||d<.8)))return;let S=u.sort((x,T)=>x-T)[u.length>>1];u=[],d=0,f&&S>f.usual*.9?(f.isAgain||r<=s?(r=f.ratio,o=!0):(f.isAgain=!0,r=Math.max(s,r*.65)),v()):S>.026&&r>s?(f={ratio:r,usual:S},r=Math.max(s,r*sn(Math.sqrt(.018/S),.5,.85)),v()):f=void 0}function b(E){if(m.paused||document.hidden){c=void 0,requestAnimationFrame(b);return}let S=c===void 0?0:(E-c)/1e3,x=l?.state==="running"?Math.round(l.currentTime*l.sampleRate):void 0,I=S>0&&x!==void 0&&h!==void 0?Math.max(0,x-h)/l.sampleRate:Math.max(0,S);h=x,c=E,S>0&&w(S);let C=Math.min(2,I),L=Math.ceil(C/.05)||1;for(let V=0;V<L;V++)y(C/L);m.deferPaint||p(Math.min(.05,I)),requestAnimationFrame(b)}return m}var oM="WKWebView API client did not respond to this postMessage",ko,cM=0,Bo=new Map;function lM(){let n=new Worker("read-asset.js");return n.onmessage=({data:{id:e,bytes:t,type:i,error:s}})=>{let r=Bo.get(e);r&&(Bo.delete(e),s?r.reject(new Error(s)):r.resolve(new Response(t,{headers:{"Content-Type":i}})))},n.onerror=n.onmessageerror=()=>{if(n===ko){n.terminate(),ko=void 0;for(let e of Bo.values())e.reject(new Error("Could not read "+e.file));Bo.clear()}},n}async function Ms(n){if(!/^(?:[\w-]+\/)*[\w-]+\.(?:bin|json|mp3)$/.test(n))throw new Error("Expected a file of this film");if(!ko)try{return await fetch(n)}catch(e){if(!globalThis.ascent||e?.message!==oM)throw e;ko??=lM()}return new Promise((e,t)=>{let i=++cM;ko.postMessage({id:i,file:n}),Bo.set(i,{file:n,resolve:e,reject:t})})}function D0(){try{let n=navigator.audioSession;if(n)return n.type!=="auto"?!1:(n.type="playback",n.type!=="playback")}catch{return!0}return CSS.supports("-webkit-touch-callout","none")}function N0(n,e,t){let i,s,r=!1,a=()=>{},o,c=()=>r||document.hidden,l=()=>i&&!i.paused&&i.readyState<2,h=()=>!c()&&n.state==="running"&&l();function u(){h()?o??=setTimeout(()=>{o=void 0,h()&&d()},1e3):(clearTimeout(o),o=void 0),a()}function d(){if(i&&(i.pause(),i.srcObject&&(i.srcObject=null),i=void 0),s){e.disconnect(s);for(let p of s.stream.getTracks())p.stop();s=void 0}e.connect(n.destination),u()}if(t&&n.createMediaStreamDestination)try{i=new Audio,s=e.connect(n.createMediaStreamDestination()),i.srcObject=s.stream;for(let p of["playing","pause","waiting"])i.addEventListener(p,u);i.addEventListener("error",()=>{i&&d()})}catch{d()}else d();function f(p=!1){c()||n.state==="closed"||((p||n.state!=="running")&&n.resume().catch(()=>u()),i?.paused&&(i.play().catch(g=>{!i||c()||(g.name==="NotAllowedError"||g.name==="AbortError"?u():d())}),u()))}function m(){c()?(i?.pause(),n.state!=="closed"&&n.suspend().catch(()=>u())):f(!0),u()}let v=()=>f();for(let p of["pointerdown","pointerup","touchend","keydown","click"])addEventListener(p,g=>v(g),{capture:!0,passive:!0});return n.addEventListener("statechange",()=>u()),document.addEventListener("visibilitychange",m),addEventListener("pageshow",()=>f()),{wake:f,hold(p){r=p,m()},get waiting(){return!c()&&(n.state!=="running"||i?.paused||!!l())},bindControl(p,g){a=p,v=g}}}function U0(n,e,t){let i=()=>!e.muted&&e.playback.waiting,s=()=>{let o=!e.muted&&!i();n.setAttribute("aria-label",o?t().soundOff:t().soundOn),n.setAttribute("aria-pressed",String(o)),i()?n.dataset.tap=t().tap:delete n.dataset.tap},r=!1;function a(o){let c=o.composedPath().includes(n);(o.type==="pointerdown"||o.type==="keydown")&&(r=!1),!(o.type==="click"&&c)&&i()&&(c&&(r=!0),e.playback.wake())}return n.onclick=()=>{!r&&!i()&&e.toggle(),r=!1,e.muted||e.playback.wake(),s()},e.playback.bindControl(s,a),s}var dh=[62,69,71,66],Ed=[67,69,64,62];var uM={alone:[38,45],night:[38,45,52,57],open:[38,45,50,57,64],warm:[43,50,54,59,66],tense:[37,45,52,55,64],dark:[35,42,47,50,57],lift:[40,47,55,59,66],hope:[33,45,52,59,61,64],home:[38,45,50,54,57,62,69]},Ki=n=>440*2**((n-69)/12),ke,Ho,B0,bd,Sd,Vo,Go,er,Qs=!1,yi,fh,k0=D0(),yd=new Map,z0=[],si={chord:"alone",loud:0,open:500},Md=new Map,F0,Xt=(n,e)=>{let t=new GainNode(ke,{gain:n});return e&&t.connect(e),t};function H0(n){let e=Float32Array.from({length:4097},(r,a)=>{let o=(a/2048-1)*2,c=Math.abs(o);return c<=.596?o:Math.sign(o)*(.596+.081*Math.tanh((c-.596)/.081))}),t=new WaveShaperNode(n,{curve:e,oversample:"2x"}),i=new GainNode(n,{gain:Qs?0:1,channelCount:2,channelCountMode:"explicit"}),s=new GainNode(n,{gain:.98});return s.connect(i),i.connect(new GainNode(n,{gain:.5})).connect(t),{master:i,voice:s,output:t}}function dM(){ke=new AudioContext({latencyHint:"interactive"}),{master:Ho,voice:B0,output:bd}=H0(ke),fh=N0(ke,bd,k0),Sd=Xt(.37,Ho);let n=new DynamicsCompressorNode(ke,{threshold:-34,knee:20,ratio:3,attack:.02,release:.5});n.connect(Sd),Vo=Xt(1,n);let e=Math.floor(ke.sampleRate*4.6),t=ke.createBuffer(2,e,ke.sampleRate);er=ke.createBuffer(1,ke.sampleRate*3,ke.sampleRate);let i=er.getChannelData(0);for(let a=0;a<i.length;a++)i[a]=Math.random()*2-1;for(let a of[0,1]){let o=t.getChannelData(a),c=0;for(let l=0;l<e;l++){let h=l/ke.sampleRate;h<.018||(c+=(Math.random()*2-1-c)*(.12+.55*Math.exp(-h*1.5)),o[l]=c*Math.exp(-h*1.35)*(1-l/e))}}let s=new ConvolverNode(ke,{buffer:t});Go=Xt(1,s),s.connect(Xt(.9,n));for(let a=0;a<7;a++){let o=Xt(0,Vo);o.connect(Xt(.6,Go));let c=new BiquadFilterNode(ke,{type:"lowpass",frequency:500,Q:.3});c.connect(o);let l=[-6,5].map((h,u)=>{let d=new OscillatorNode(ke,{type:u?"triangle":"sawtooth",frequency:110,detune:h});return d.connect(Xt(u?.9:.42,c)),d.start(),d});z0.push({loud:o,filter:c,tones:l})}let r=new AudioBufferSourceNode(ke,{buffer:er,loop:!0});r.connect(new BiquadFilterNode(ke,{type:"lowpass",frequency:650,Q:.2})).connect(Xt(.072,Ho)),r.start(),uh(.05)}function uh(n){if(!ke)return;let e=Array.isArray(si.chord)?si.chord:uM[si.chord];z0.forEach((t,i)=>{let s=e[i];if(t.loud.gain.setTargetAtTime(s===void 0?0:si.loud*.055/(1+i*.28),ke.currentTime,n),t.filter.frequency.setTargetAtTime(si.open,ke.currentTime,n),s!==void 0)for(let r of t.tones)r.frequency.setTargetAtTime(Ki(s),ke.currentTime,.35)})}function fM(n,e){let t=`${n}:${e}`;if(Md.has(t))return Md.get(t);let i=ke.sampleRate,s=Math.round(i/Ki(n)),r=ke.createBuffer(1,i*3,i),a=r.getChannelData(0),o=0;for(let c=0;c<s;c++)a[c]=o+=(Math.random()*2-1-o)*(1-e);for(let c=s;c<a.length;c++)a[c]=(a[c-s]*.5+a[c-s+1>=0?c-s+1:0]*.5)*.9965;return Md.set(t,r),r}var O0={glass:{partials:[[1,.6,3.6],[2.76,.22,2],[5.4,.1,1.1],[8.9,.04,.6]],attack:.004},bell:{partials:[[.5,.26,5.5],[1,.5,4.4],[1.19,.2,3.2],[1.5,.14,2.4],[2,.26,2.4],[2.74,.1,1.4],[4.07,.06,.7]],attack:.003},bowl:{partials:[[1,.6,7],[1.004,.5,7],[2.71,.24,4.5],[5.15,.09,2.2]],attack:.06},gong:{partials:[[.5,.5,6],[1,.42,5],[1.48,.22,3.6],[2.09,.16,2.8],[2.62,.12,2],[3.4,.07,1.4]],attack:.03},wood:{partials:[[1,.7,.55],[3.93,.24,.14],[9.2,.08,.05]],attack:.002},ice:{partials:[[1,.42,1.5],[2.31,.3,.9],[4.17,.18,.5],[7.03,.12,.3]],attack:.002},grain:{partials:[[1,.5,.32],[2.01,.2,.16],[6.3,.18,.02]],attack:.001},piano:{partials:[[1,.6,3.2],[2.001,.28,2.2],[3.004,.13,1.5],[4.01,.08,1],[5.02,.04,.7]],attack:.004},deep:{partials:[[.25,.7,5],[.5,.6,4],[1,.2,2.6],[1.5,.05,1.4]],attack:.02}},pM={organ:{waves:[["sine",.5,.5],["sine",1,.6],["sine",2,.3],["sine",3,.12],["triangle",4,.05]],cut:2600,attack:.09},string:{waves:[["sawtooth",1,.22],["sawtooth",1.003,.2],["sawtooth",.5,.1]],cut:1700,attack:.16,shake:5.2},whistle:{waves:[["sine",2,.5],["triangle",2,.06]],cut:5e3,attack:.07,shake:5.6,air:.05},horn:{waves:[["sawtooth",.5,.28],["sawtooth",.502,.24],["sine",.25,.3]],cut:620,attack:.12}},mM={ah:[[760,1,7],[1180,.5,9],[2800,.22,11]],oo:[[340,1,6],[820,.28,9],[2500,.06,11]]};function zo(n,e,t,i){let s=Xt(e),r=new StereoPannerNode(ke,{pan:Math.max(-1,Math.min(1,t))});return s.connect(r),r.connect(Vo),r.connect(Xt(i,Go)),s}var Ye={get playback(){return fh},get usePlayer(){return k0},hold(n){fh.hold(n)},async shore(n=!1){let e=ke.currentTime;F0??=Ms("shore.mp3").then(l=>l.arrayBuffer()).then(l=>ke.decodeAudioData(l)).catch(()=>{});let t=await F0,i=n?8:3.8,s=ke.currentTime-e;if(!t||s>=i-1||!Ye.isAwake)return;let r=new AudioBufferSourceNode(ke,{buffer:t}),a=Xt(0,Sd);r.connect(a);let o=ke.currentTime,c=e+i;a.gain.linearRampToValueAtTime(.27,o+.45),a.gain.setTargetAtTime(0,Math.max(o+.45,c-1.5),.28),r.start(o,(n?5:0)+s,c-o)},load(n){return yd.has(n)||yd.set(n,Ms("sound/"+n+".mp3").then(e=>{if(!e.ok)throw new Error("Missing cue "+n);return e.arrayBuffer()}).then(e=>ke.decodeAudioData(e))),yd.get(n)},async cue(n,{level:e=1,late:t=0,offset:i=0,duration:s=1/0,fade:r=.04,pan:a=0}={}){let o=ke.currentTime+t,c=await Ye.load(n);if(!Ye.isAwake)return;let l=Math.max(o,ke.currentTime),h=Math.min(c.duration-i,s)-(l-o);if(h<=0)return;let u=new AudioBufferSourceNode(ke,{buffer:c}),d=Xt(0,Ho);a?u.connect(new StereoPannerNode(ke,{pan:a})).connect(d):u.connect(d);let f=Math.min(h/2,r);d.gain.setValueAtTime(0,l),d.gain.linearRampToValueAtTime(e,l+Math.min(f,.18)),d.gain.setValueAtTime(e,l+h-f),d.gain.linearRampToValueAtTime(0,l+h),u.start(l,i+l-o,h)},get isAwake(){return!!ke&&ke.state==="running"},get inside(){return ke?{audio:ke,out:B0,mix:bd,dry:Vo,hall:Go,noise:er,gain:Xt}:void 0},get muted(){return Qs},review(){if(!yi){let n=new AudioContext({latencyHint:"interactive"});yi={context:n,...H0(n)},yi.output.connect(n.destination)}return{...yi,ready:yi.context.resume()}},finishReview(){yi&&yi.context.close(),yi=void 0},toggle(){return Qs=!Qs,Ho?.gain.setTargetAtTime(Qs?0:1,ke.currentTime,.08),yi&&yi.master.gain.setTargetAtTime(Qs?0:1,yi.context.currentTime,.02),!Qs},mood(n,{loud:e=.5,open:t=700,seconds:i=1.6}={}){si={chord:n,loud:e,open:t},uh(i)},hush(n=.25){si={...si,open:Math.min(si.open,440)},uh(n)},rest(){si={...si,open:Math.min(si.open,510)},uh(2.5)},note(n,e,{loud:t=.3,pan:i=0,late:s=0,long:r=1.2,wet:a=.5,mouth:o="ah"}={}){if(!ke||ke.state!=="running")return;let c=ke.currentTime+s;if(n in O0){let{partials:l,attack:h}=O0[n],u=zo(c,t,i,a);for(let[d,f,m]of l){let v=Ki(e)*d;if(v>15e3)continue;let p=new OscillatorNode(ke,{frequency:v}),g=Xt(0,u),y=m*Math.min(1.4,(440/Ki(e))**.35);g.gain.setValueAtTime(0,c),g.gain.linearRampToValueAtTime(f,c+h),g.gain.exponentialRampToValueAtTime(1e-4,c+h+y),p.connect(g),p.start(c),p.stop(c+h+y+.05)}}else if(n==="pluck"||n==="paper"){let l=zo(c,t*1.5,i,a),h=new AudioBufferSourceNode(ke,{buffer:fM(e,n==="paper"?.82:.45)});h.connect(l),h.start(c)}else{let l=n==="voice",{waves:h,cut:u,attack:d,shake:f,air:m}=l?{waves:[["sawtooth",1,.5],["sawtooth",1.004,.35]],cut:6e3,attack:.14,shake:5}:pM[n],v=zo(c,t*(l?1.4:1),i,a),p=Xt(0);p.gain.setValueAtTime(0,c),p.gain.linearRampToValueAtTime(1,c+d),p.gain.setValueAtTime(1,c+Math.max(d,r-.1)),p.gain.setTargetAtTime(0,c+Math.max(d,r-.1),.18);let g=new BiquadFilterNode(ke,{type:"lowpass",frequency:u,Q:.4});if(l)for(let[w,b,E]of mM[o])g.connect(new BiquadFilterNode(ke,{type:"bandpass",frequency:w,Q:E})).connect(Xt(b,p));else g.connect(p);p.connect(v);let y=c+r+1.4;for(let[w,b,E]of h){let S=new OscillatorNode(ke,{type:w,frequency:Ki(e)*b});if(S.connect(Xt(E,g)),f){let x=new OscillatorNode(ke,{frequency:f}),T=Xt(0,S.detune);T.gain.setValueAtTime(0,c),T.gain.linearRampToValueAtTime(l?22:12,c+Math.min(.7,r)),x.connect(T),x.start(c),x.stop(y)}S.start(c),S.stop(y)}if(m){let w=new AudioBufferSourceNode(ke,{buffer:er,loop:!0});w.connect(new BiquadFilterNode(ke,{type:"bandpass",frequency:Ki(e)*2,Q:4})).connect(Xt(m,p)),w.start(c),w.stop(y)}}},theme(n,{beat:e=.62,loud:t=.34,answer:i=!0,up:s=0,late:r=0,pan:a=0,wet:o=.7}={}){let c=i?[...dh,...Ed]:dh,l=c.map((h,u)=>u*e+(u>=4?e*.5:0));return c.forEach((h,u)=>Ye.note(n,h+s,{loud:t,pan:a,wet:o,late:r+l[u],long:u%4===3?e*2.2:e*1.05})),r+l.at(-1)+e*2.5},air({from:n=800,to:e=n,seconds:t=.5,loud:i=.2,pan:s=0,late:r=0,q:a=.8,attack:o=.02,type:c="bandpass",wet:l=.35}={}){if(!ke||ke.state!=="running")return;let h=ke.currentTime+r,u=Xt(0,zo(h,1,s,l));u.gain.setValueAtTime(1e-4,h),u.gain.exponentialRampToValueAtTime(i,h+o),u.gain.exponentialRampToValueAtTime(1e-4,h+o+t);let d=new BiquadFilterNode(ke,{type:c,frequency:n,Q:a});d.frequency.setValueAtTime(n,h),d.frequency.exponentialRampToValueAtTime(e,h+o+t);let f=new AudioBufferSourceNode(ke,{buffer:er,loop:!0});f.connect(d).connect(u),f.start(h,Math.random()*2),f.stop(h+o+t+.1)},thump({note:n=38,loud:e=.8,seconds:t=1.4,late:i=0}={}){if(!ke||ke.state!=="running")return;let s=ke.currentTime+i,r=Xt(0,zo(s,pt?e*.5:e,0,.3)),a=new OscillatorNode(ke,{frequency:Ki(n)*2.4});a.frequency.setValueAtTime(Ki(n)*2.4,s),a.frequency.exponentialRampToValueAtTime(Ki(n),s+.09),r.gain.setValueAtTime(1,s),r.gain.exponentialRampToValueAtTime(1e-4,s+t),a.connect(r),a.start(s),a.stop(s+t)},bed({frequency:n=500,loud:e=0,q:t=.5,type:i="lowpass",breath:s=0,wet:r=.15,pan:a=0}={}){let o={frequency:n,loud:e,pan:a},c,l=()=>{if(c||!ke)return;let h=new StereoPannerNode(ke,{pan:a});h.connect(Vo),h.connect(Xt(r,Go));let u=Xt(0,h),d=new BiquadFilterNode(ke,{type:i,frequency:n,Q:t}),f=new AudioBufferSourceNode(ke,{buffer:er,loop:!0});if(f.connect(d).connect(u),f.start(0,Math.random()*2),s){let m=new OscillatorNode(ke,{frequency:s}),v=Xt(1,h);u.disconnect(),u.connect(v),m.connect(Xt(.45,v.gain)),m.start()}c={level:u,filter:d,side:h}};return{set(h,u=.15){o={...o,...h},l(),c&&(c.level.gain.setTargetAtTime(o.loud,ke.currentTime,u),c.filter.frequency.setTargetAtTime(o.frequency,ke.currentTime,u),c.side.pan.setTargetAtTime(o.pan,ke.currentTime,u))}}}};dM();fh.wake();var{abs:ra,sin:Wo,cos:V0,min:Hn,max:tr,floor:ji}=Math;function aa(n,e){for(let[t,i]of e)n.addColorStop(t,i);return n}function gM(n,e,t,i){let s=e/2,r=t*.94,a=Hn(e,t);n.fillStyle=aa(n.createLinearGradient(0,0,0,t),[[0,"#030919"],[.34,"#0a2036"],[.62,"#194155"],[.8,"#517078"],[1,"#f5b879"]]),n.fillRect(0,0,e,t),n.fillStyle=aa(n.createRadialGradient(s,r,0,s,r,tr(e*.43,t*.8)),[[0,"#fff3ba"],[.13,"#ffbd70df"],[.32,"#ef88585a"],[.58,"#d28a6122"],[1,"#dc734400"]]),n.fillRect(0,0,e,t);for(let o=0;o<140;o++){let c=i(),l=(.32+c*.44-.09*Wo(c*3)+(i()-.5)*.11)*e,h=t*(1-c),u=a*(.033+i()*.16);n.fillStyle=aa(n.createRadialGradient(l,h,0,l,h,u),[[0,o%4?"#7eb9fe06":"#c5e0dc0b"],[1,"#7ca6f200"]]),n.fillRect(l-u,h-u,2*u,2*u)}for(let o=0;o<3200;o++){let c=i(),l=o<1900?.32+c*.44-.09*Wo(c*3)+(i()+i()+i()-1.5)*.14:i(),h=i()**6*(o<1900?1.1:1.68)*a/640+.66,u=l*e,d=t*(1-c);n.globalAlpha=Hn(.9,c*i()*(o<1900?.73:1.25)),n.fillStyle=o%4===1?"#ffe8b7":"#c3e3f7",n.fillRect(u,d,h,h),o>1900&&h>1.8&&i()<.3&&(n.globalAlpha*=.52,n.fillRect(u+h*.5,d-h*1.5,.85,h*4),n.fillRect(u-h*1.5,d+h*.5,h*4,.85))}n.globalAlpha=1}function xM(n,e,t,i){let s=new Float32Array(e+1);function r(o,c,l){if(c-o<2)return;let h=o+c>>1;s[h]=(s[o]+s[c])*.5+(i()-.5)*l,r(o,h,l*.62),r(h,c,l*.62)}let a=0;for(let[o,c]of n){let l=ji(o*e);s[l]=c,r(a,l,t*Math.sqrt((l-a)/e)),a=l}return s}function _M(n,e,t,i,s){n.beginPath();let r=e+(s()-.5)*i*.074,a=Hn(18,3+ji(i/6));for(let o of[-1,1]){n.moveTo(e,t),n.lineTo(r,t-i);for(let c=1;c<=a;c++){let l=c/a,h=t-i*(1-l),u=e+(1-l)*(r-e),d=i*o*Math.sqrt(l)*(.04+s()*.11);n.lineTo(u+d*.55,h-.31*ra(d)),n.lineTo(u+d,h+(s()-.2)*ra(d)*.44),n.lineTo(u+d*.2,h-i*.045)}}n.fill()}function vM(n,e,t,i){let s=Hn(e*.74,t),r=[[[0,.31],[.15,.44],[.27,.21],[.34,.26],[.39,.13],[.54,.076],[.65,.26],[.74,.18],[.83,.39],[1,.44]],[[0,.54],[.085,.62],[.155,.39],[.22,.46],[.32,.206],[.42,.106],[.48,.05],[.65,.13],[.765,.4],[.84,.35],[.94,.58],[1,.51]],[[0,.22],[.17,.325],[.28,.14],[.4,.09],[.57,.025],[.69,.13],[.86,.29],[1,.34]],[[0,.39],[.12,.24],[.31,.06],[.5,.017],[.61,.036],[.75,.14],[.91,.24],[1,.2]],[[0,.23],[.16,.094],[.34,.016],[.55,0],[.67,.013],[.85,.082],[1,.24]],[[0,.13],[.1,.063],[.29,-.02],[.69,-.04],[.94,.09],[1,.09]]],a=["#9b7772","#433e56","#253449","#14293a","#0b1c2b","#06101c"];r.forEach((o,c)=>{let l=xM(o,e,[.16,.23,.081,.06,.045,.032][c],i);if(c>=4)for(let u=0;u<=e;u++)l[u]*=Hn(1,tr(0,(ra(u/e-.5)-.06)*17));n.fillStyle=a[c],n.beginPath(),n.moveTo(0,t);for(let u=0;u<=e;u++)n.lineTo(u,t-l[u]*s);if(n.lineTo(e,t),n.fill(),c<=1)for(let u=1;u<e;u+=2){let d=u<e/2?1:-1,f=l[u]-l[Hn(e,tr(0,u+d*ji(.047*s)))];if(l[u]<.22)continue;let m=t-l[u]*s,v=s*(.1+ra(f))*(.19+i()*.82),p=-d*v*(.29+.17*Wo(u*65/e));n.fillStyle=f>.028?"#ffb67315":"#160c2912",n.beginPath(),n.moveTo(u,m),n.lineTo(u+d*1.8,m+3),n.lineTo(u+p*.47+d*3,m+v*.3),n.lineTo(u+p,m+v),n.lineTo(u+p*.74,m+v*.38),n.fill()}else for(let u=0;u<e;u+=tr(1,ji((.35+i())*s*.0043*(c-1)))){if(l[u]<=.002||ra(u/e-.5)<.062)continue;let d=c===5?.045+.67*(2*ra(u/e-.5))**12:.005*(c-1)**2,f=s*d*(.23+i()**2);_M(n,u,t-l[u]*s+f*.19,f,i)}if(c>=4)return;n.fillStyle=aa(n.createLinearGradient(0,t-s*.27,0,t),[[0,"#7594a300"],[.68,"#a8c0b825"],[1,"#d9dcc585"]]),n.fillRect(0,t-s*.27,e,s*.27);let h=Hn(e*.39,t*.68)*(1-c*.14);n.fillStyle=aa(n.createRadialGradient(e/2,t,0,e/2,t,h),[[0,"#ffd389b3"],[.54,"#ffa75333"],[1,"#ffad5c00"]]),n.fillRect(e/2-h,t-h,2*h,h)})}function yM(n,e,t){n.width=e,n.height=t;let i=n.getContext("2d",{alpha:!1}),s=35634,r=()=>(s=Math.imul(1664525,s)+1013904223>>>0)/4294967296,a=ji(t*.599);gM(i,e,a,r),vM(i,e,a,r);let o=document.createElement("canvas"),c=t-a;o.width=e,o.height=c;let l=o.getContext("2d");l.translate(0,c),l.scale(1,-1),l.drawImage(n,0,a-c,e,c,0,0,e,c);let h=aa(i.createLinearGradient(0,a,0,t),[[0,"#0b122633"],[.15,"#06142abc"],[.31,"#040f20e6"],[1,"#010713f3"]]),u=Array.from({length:490},()=>{let d=r()**2,f=r()<.56;return{x:f?e/2+(r()+r()-1)*Hn(e,t)*(.045+d*.46):r()*e,v:d,bright:f,phase:r()*6.28,length:Hn(e,t)*(.004+d*.11)*r()}});return d=>{let f=Hn(e,t);for(let m=0;m<c;){let v=m/c,p=Hn(c-m,1+ji(v*f*.015)),g=V0(m*.41+d*1.8)+Wo(m*1.85-d*1.3),y=g*(1+f*v*.021),w=Hn(c-p,tr(0,m+ji(g*(1+v*f*.009)))),b=1+f*v*.043;i.drawImage(o,0,w,e,p,y-b,a+m,e+b*2,p),m+=p}i.fillStyle=h,i.fillRect(0,a,e,c);for(let{x:m,v,bright:p,phase:g,length:y}of u){let w=p?.045+.8*(1-v)**14:.115;i.globalAlpha=(.4+.36*V0(d*1.7+g))*w,i.fillStyle=p?"#ffdb87":"#78959f",i.fillRect(m+f*.014*Wo(d+g),a+c*v,y,1+v*f*.002)}i.globalAlpha=1}}function G0(n){let e=document.createElement("canvas");e.style.cssText="position:absolute;inset:0;width:100%;height:100%;pointer-events:none;",e.setAttribute("aria-hidden","true"),n.append(e);let t=matchMedia("(prefers-reduced-motion: reduce)"),i=0,s=0,r=0,a;function o(u){u-r>=32&&(i+=Hn(.05,(u-r)/1e3),r=u,a(i)),s=requestAnimationFrame(o)}function c(){if(!n.isConnected||document.hidden||n.hidden||n.style.opacity==="0")return!1;let u=getComputedStyle(n);return u.opacity!=="0"&&u.display!=="none"&&u.visibility!=="hidden"}function l(){let u=c(),d=document.documentElement.hasAttribute("data-paused");if(u){let f=Hn(2,devicePixelRatio,Math.sqrt(18e5/(innerWidth*innerHeight))),m=tr(1,ji(innerWidth*f)),v=tr(4,ji(innerHeight*f));(!a||e.width!==m||e.height!==v)&&(a=yM(e,m,v),a(i))}!u||d||t.matches?(cancelAnimationFrame(s),s=0):s||(r=performance.now(),s=requestAnimationFrame(o))}let h=new MutationObserver(l);h.observe(n,{attributeFilter:["style","class","hidden"]}),h.observe(document.body,{attributeFilter:["class"]}),h.observe(document.documentElement,{attributeFilter:["data-paused"]}),addEventListener("resize",l),document.addEventListener("visibilitychange",l),t.addEventListener("change",l),l()}var oa=Object.assign(document.createElement("div"),{id:"together-night"}),ph=Object.assign(document.createElement("img"),{id:"together-star",src:"star.webp",alt:"",draggable:!1});document.body.append(oa,ph);G0(oa);var Oi=()=>({x:innerWidth/2,y:innerHeight*.42,size:Math.min(innerWidth,innerHeight)*.3}),Td=document.querySelector("#together-wait");function MM(){let n=Td;Td=null,n&&(n.style.opacity=0,setTimeout(()=>n.remove(),500))}var Qi={...Oi(),light:0,turn:0};function bs(n){Qi={...Qi,...n},ph.style.transform=`translate(${Qi.x}px, ${Qi.y}px) rotate(${Qi.turn}rad) scale(${Math.max(1e-4,Qi.size/86)})`,ph.style.opacity=Qi.light,ph.style.visibility=Qi.light>.003?"visible":"hidden",Td&&Qi.light>.97&&MM()}bs({});var W0=(n,e,t,i)=>{let s=Math.sin(t*Math.PI)*i;return{x:Ft(n.x,e.x,t)+s*(e.y-n.y)*.35,y:Ft(n.y,e.y,t)-s*Math.abs(e.x-n.x)*.35,size:n.size*(e.size/n.size)**t}};async function X0(n,{to:e=Oi,hold:t=1,seconds:i=1.7,bend:s=.6,stays:r=!1}={}){Ye.shore(),performance.now()>3500&&(t*=.3);let a=()=>typeof e=="function"?e():e;await n.during(.5,o=>bs({...Oi(),light:o,turn:0,size:Oi().size*Ft(.86,1,yn(o))})),await n.during(t,o=>bs({...Oi(),light:1,size:Oi().size*(1+Math.sin(o*Math.PI)*(pt?0:.05))})),await n.during(pt?.9:i,o=>{let c=yn(o);bs({...W0(Oi(),a(),pt?o<.5?0:1:c,s),light:pt?Math.abs(o*2-1):1,turn:pt?0:c*Math.PI*.5}),oa.style.opacity=1-yn(sn((o-.25)/.75))}),oa.style.opacity=0,r||await n.during(.5,o=>bs({...a(),light:1-o}))}async function q0(n,{from:e=Oi,seconds:t=2.2,bend:i=-.5}={}){Ye.shore(!0);let s=typeof e=="function"?e():e;await n.during(.6,r=>bs({...s,light:yn(r),turn:0})),await n.during(pt?1:t,r=>{let a=yn(r);bs({...W0(s,Oi(),pt?r<.5?0:1:a,i),light:pt?Math.abs(r*2-1):1,turn:pt?0:a*Math.PI*.5}),oa.style.opacity=yn(sn(r/.8))}),bs({...Oi(),light:1,turn:0}),oa.style.opacity=1}var bM={de:{read:"Zum Film",pause:"Pausieren",resume:"Weiter",close:"Zur\xFCck zum Film",notes:"Zum Film",transcript:"Wort f\xFCr Wort",listen:"Noch einmal h\xF6ren",stop:"Anhalten",detail:"Genauer betrachtet",tryIt:"Zum Weiterdenken",sources:"Quellen",unavailable:"Der Ton ist gerade nicht verf\xFCgbar.",muted:"Der Film ist stummgeschaltet.",cc:"Untertitel",more:"Hinter den Bildern"},en:{read:"About the film",pause:"Pause",resume:"Resume",close:"Back to the film",notes:"About the film",transcript:"Transcript",listen:"Listen again",stop:"Stop",detail:"A closer look",tryIt:"Something to consider",sources:"Sources",unavailable:"Audio is unavailable right now.",muted:"Sound is turned off.",cc:"Subtitles",more:"Behind the pictures"}},SM={pause:"M9 5v14m6-14v14",play:"M7 4.5 19 12 7 19.5z",read:"M12 7C9 5 5 5 2 5v13c3 0 7 0 10 2 3-2 7-2 10-2V5c-3 0-7 0-10 2v13",back:"M5 5l14 14M5 19 19 5",stop:"M6 6h12v12H6z",cc:"M4 5h16q2 0 2 2v10q0 2-2 2H4q-2 0-2-2V7q0-2 2-2M6 11h3m4 0h5M6 15h6m4 0h2"};function Zt(n,e,t=""){let i=document.createElement(n);return i.className=t,e&&(i.textContent=e),i}function ca(n,e){let t=Zt("button");return t.type="button",t.id="together-"+n,t.onclick=e,t}function nr(n,e,t){n.title=t,n.setAttribute("aria-label",t),n.innerHTML=`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${SM[e]}"/></svg>`}function Y0(n,e,t,i,s){let r=typeof It>"u"?null:It,a={};if(!r)return a;let o=Zt("div");o.id="together-tools";let c=Zt("dialog");c.id="together-reader";let l=ca("pause",()=>{T=!T,U()}),h=ca("captions",()=>{let O=document.documentElement.toggleAttribute("data-no-captions");h.setAttribute("aria-pressed",String(!O))});h.setAttribute("aria-pressed","true");let u=ca("read",()=>{I="notes",c.showModal(),U(),W(),d.focus({preventScroll:!0})}),d=ca("return",()=>c.close()),f=ca("notes",()=>Y("notes")),m=ca("transcript",()=>Y("transcript")),v=Zt("div","","reader-tabs"),p=Zt("article"),g=Zt("header"),y=Zt("div","","reader-cover"),w=Zt("h2"),b=Zt("p"),E=Zt("span");E.setAttribute("role","status");let S=new Image;S.alt="",S.loading="lazy",S.src="preview.webp",y.append(S,b,w),v.append(f,m),g.append(v,d);let x=Zt("section");x.append(g,E,p),c.append(y,x),o.append(h,u,l),document.body.append(o,c);let T=!1,I,C,L,V;function U(){V=bM[t.language];let O=T||c.open;n.paused!==O&&(n.paused=O,document.documentElement.toggleAttribute("data-paused",O),e.hold(O)),nr(l,T?"play":"pause",T?V.resume:V.pause),nr(h,"cc",V.cc),nr(u,"read",V.read),nr(d,"back",V.close),c.open&&c.setAttribute("aria-label",t.of("title")),f.textContent=V.notes,m.textContent=V.transcript}function N(){C&&(C.source?.stop(),C.player?.pause(),C=void 0,L.setAttribute("aria-pressed","false"),nr(L.firstElementChild,"play",V.listen))}async function k(O,q){let j=C&&L===O;if(N(),j||(E.textContent=e.muted?V.muted:"",e.muted))return;L=O;let ue=C={};O.setAttribute("aria-pressed","true"),nr(O.firstElementChild,"stop",V.stop);try{if(e.usePlayer){let Ue=ue.player=new Audio(`voice/${t.language}/${q}.mp3`);Ue.volume=.98,Ue.onended=()=>C===ue&&N(),await Ue.play();return}let{context:Me,voice:Fe,ready:K}=e.review(),[ce]=await Promise.all([s(t.language,q),K]);if(C!==ue)return;if(!ce)throw new Error("Missing speech");let me=ue.source=new AudioBufferSourceNode(Me,{buffer:ce});me.connect(Fe),me.onended=()=>C===ue&&N(),me.start()}catch{if(C!==ue)return;N(),E.textContent=V.unavailable}}function Y(O){I!==O&&(I=O,W())}function W(){N(),E.textContent="";let{question:O,simple:q,detail:j,tryIt:ue}=r[t.language];b.textContent=t.of("title"),w.textContent=O;let Me=I==="notes";if(f.setAttribute("aria-pressed",String(Me)),m.setAttribute("aria-pressed",String(!Me)),p.replaceChildren(),x.scrollTop=c.scrollTop=0,Me){p.append(Zt("p",q,"reader-intro")),p.append(Zt("h3",V.detail),Zt("p",j));for(let[K,ce]of r[t.language].evidence??[])p.append(Zt("h3",K),Zt("p",ce));p.append(Zt("h3",V.tryIt),Zt("p",ue));let Fe=Zt("div","","reader-links");for(let[K,ce]of r.sources){let me=Zt("a",K+" \u2197");me.href=ce,me.rel="noopener noreferrer",Fe.append(me)}p.append(Zt("h3",V.sources),Fe);return}for(let Fe of Object.keys(i[t.language])){let K=Zt("button");K.type="button",K.dataset.line=Fe,Fe===a.current&&K.setAttribute("aria-current","true"),K.setAttribute("aria-pressed","false");let ce=Zt("span");nr(ce,"play",V.listen),K.append(ce,Zt("span",t.printed(Fe))),K.onclick=()=>k(K,Fe),p.append(K)}p.querySelector("[aria-current]")?.scrollIntoView({block:"center"})}return c.onclose=()=>{N(),e.finishReview(),U()},c.addEventListener("keydown",O=>{O.stopPropagation(),O.key==="Escape"&&(O.preventDefault(),c.close())}),o.addEventListener("keydown",O=>O.stopPropagation()),document.addEventListener("keydown",O=>{O.code!=="Space"||O.repeat||document.querySelector("dialog[open]")||O.target.closest("button, a, input, textarea, [contenteditable]")||(O.preventDefault(),l.click())}),document.addEventListener("visibilitychange",()=>document.hidden&&N()),t.onChange(()=>{U(),c.open&&W()}),U(),a}var wM=new Map(Object.entries({neunzehnhundertneunundzwanzig:"1929",neunzehnhundertdreiunddrei\u00DFig:"1933",zweitausenddrei:"2003",zweitausendneun:"2009",zweitausenddreizehn:"2013",zweitausendneunzehn:"2019",zweitausendvierundzwanzig:"2024",zweitausendf\u00FCnfundzwanzig:"2025",zweitausendeinhundertvierzig:"2140",f\u00FCnfzehn:"15",sechzehn:"16",achtzehn:"18",neunzehn:"19",zwanzig:"20",einundzwanzig:"21",vierundzwanzig:"24",f\u00FCnfundzwanzig:"25",drei\u00DFig:"30",f\u00FCnfunddrei\u00DFig:"35",sechsunddrei\u00DFig:"36",neununddrei\u00DFig:"39",vierzig:"40",f\u00FCnfundvierzig:"45",f\u00FCnfzig:"50",sechzig:"60",vierundsechzig:"64",f\u00FCnfundsiebzig:"75",achtundsiebzig:"78",f\u00FCnfundneunzig:"95",hundert:"100",hundertzehn:"110",hundertf\u00FCnfundzwanzig:"125",hundertf\u00FCnfzig:"150",zweihundert:"200",tausend:"1.000",dreitausend:"3.000",sechstausendachthundert:"6.800",zehntausend:"10.000",vierundachtzigtausend:"84.000",zweihundertzehntausend:"210.000"})),EM={de:{"m zwei":"M2","f\xFCnfzehn euro zwanzig":"15,20 Euro"},en:{"m two":"M2","fifteen euros twenty":"15.20 euros","the fourth of october":"4 October","nineteen twenty-nine":"1929","nineteen thirty-three":"1933","two thousand and three":"2003","two thousand and nine":"2009","twenty thirteen":"2013","twenty nineteen":"2019","twenty twenty-four":"2024","twenty twenty-five":"2025","twenty-one forty":"2140","a hundred":"100","a hundred and ten":"110","a hundred and twenty-five":"125","a hundred and fifty":"150","two hundred":"200","a thousand":"1,000","three thousand":"3,000","six thousand eight hundred":"6,800","ten thousand":"10,000","eighty-four thousand":"84,000","two hundred and ten thousand":"210,000",fifteen:"15",sixteen:"16",eighteen:"18",nineteen:"19",twenty:"20","twenty-one":"21","twenty-four":"24","twenty-five":"25","thirty-five":"35","thirty-six":"36","thirty-nine":"39",forty:"40","forty-five":"45",fifty:"50",sixty:"60","sixty-four":"64","seventy-five":"75","seventy-eight":"78","ninety-five":"95"}};function Ad(n,e,t=[]){let i=n.match(/\S+/gu),s=[],r=[],a=i.map(o=>o.toLowerCase().replace(/[^\p{L}-]+$/u,""));for(let o=0;o<i.length;){let c=1,l=i[o];for(let h=Math.min(5,i.length-o);h>0;h--){if(h>1&&i.slice(o,o+h-1).some(p=>/[,.?!]$/.test(p)))continue;let u=a.slice(o,o+h).join(" "),d=EM[e],f=Object.hasOwn(d,u)?d[u]:e==="de"?wM.get(u):null;if(!f)continue;c=h;let m=o+c-1,v=i[m].slice(a[m].length);l=f+(f==="4 October"&&v===","?"":v);break}s.push(l);for(let h=0;h<l.split(" ").length;h++)r.push(t[o+h]);o+=c}return{text:s.join(" "),timing:r}}var Z0=(n,e)=>Ad(n,e).text;var $0=typeof Pt>"u"?{}:Pt;function J0(n,e,t){return Array.from(n.matchAll(/\S+/gu),(i,s)=>({word:i[0],index:i.index,at:t?.[s]!=null?t[s]/100:e*i.index/n.length}))}function K0(n,e,t,i,s){let r=typeof s=="number"?s:n.indexOf(s);if(!(r>=0))throw new Error("Missing speech cue in "+e+"/"+t+" \xB7 "+s);return r>=n.length?i:J0(n,i,$0[e]?.[t]).findLast(a=>a.index<=r)?.at??0}var TM=/[.!?…][’”»"]?$/u,AM=new Set("alle als am an auch auf aus bei beide beim bis das dass dem den denn der die diese diesem diesen dieser dieses durch ein eine einem einen einer eines f\xFCr ihr ihre ihren ihrem im in jede jedem jeden jeder kein keine keinem keinen mit nach nur ohne seit seine seinen seinem um und unter vom von vor wenn wie wo zu zum zur \xFCber dein deine deinen deinem a about after an and are as at because before between by can could each every for from has her his if into is it\u2019s its must of on one only or our that\u2019s the their these this than to was were what when which who why with without would your".split(" ")),RM=/^(?:euro|euros|cents?|sats?|satoshis?|bitcoin|jahre[n]?|tage[n]?|minuten|monate[n]?|prozent|millionen|münzen|stunden|punkte?|years?|days?|minutes?|hours?|percent|million|coins?|thousand|hundred|blocks?|blöcken?|sekunden|seconds?)[,.?!]?$/iu,CM=/^(?:\d+(?:[.,]\d+)*|one|two|three|four|five|six|seven|eight|nine|ten|half|ein[es]?|zwei|drei|vier|fünf|sechs|sieben|acht|neun|zehn|zwölf)$/iu;function IM(n,e){return AM.has(n.toLowerCase())||CM.test(n)&&RM.test(e)||n==="United"&&e.startsWith("States")||n==="checking"&&e.startsWith("accounts")||n==="eigenen,"&&e==="abgeschirmten"||/^(?:Dezember|December|October|Oktober)$/u.test(n)&&/^\d/.test(e)||n==="more"&&e.startsWith("point")||/^(?:lässt|lassen|ließen|lohnt|kann|hat)$/iu.test(n)&&e==="sich"}var PM=/^(und|and|or|but|aber|denn|als|oder|wo|mit|where|when|that|wenn|weil|bis|dass|ob|wie|how|so|sondern)$/iu;function LM(n,e,t,i=e){let s=J0(n,e,t),r=s.length;if(!r)return[];let a=[];a[r]=[{at:i,score:0}];for(let l=r-1;l>=0;l--){let h=s[l],d=(l?[-.36,-.22,-.08,.04,.16,.28,.4].map(m=>h.at+m):[0]).map(m=>({at:m,score:1/0})),f=0;for(let m=l+1;m<=r;m++){let v=s[m],p=s[m-1].word,g=v?.index??n.length,y=g-h.index-+!!v;if(m>l+1&&y>65)break;let w=!v||TM.test(p),E=(w?0:IM(p,v.word)?24:/[,–—:;]$/u.test(p)||PM.test(v.word)?2:7)+2.4+((y-41)/21)**2+.065*Math.max(0,y-54)**2+f*(w?2:11);w&&f++;for(let S of d)for(let x of a[m]){let T=x.at-S.at;if(T<.3||x.score===1/0)continue;let I=y/T,C=E+x.score+29*Math.max(0,1.65-T)**2+1.9*Math.max(0,T-4.7)**2+1.6*Math.max(0,I-17.4)**2+8*Math.max(0,I-19.5)**2+(l?42*(S.at-h.at+.08)**2:0);C<S.score&&Object.assign(S,{score:C,end:g,j:m,next:x})}}a[l]=d}let o=[],c=a[0][0];for(let l=0;l<r;){if(!c?.next)return[{at:0,text:n}];o.push({at:c.at,text:n.slice(s[l].index,c.end)}),l=c.j,c=c.next}return o}function j0(n,e,t,i,s,r=i){let a=$0[e]?.[t],o=!r||r===i?a:a?.map(l=>l*i/r),c=Ad(n,e,o);return LM(c.text,i,c.timing,s)}function Q0(n,e,t,i){let s=new Map,r=e.inside.audio;n.followAudio(r);let a,o,c=()=>a&&!n.seeking&&e.isAwake&&r.currentTime<o,l,h=0,u=(y,w)=>{let b=`voice/${y}/${w}.mp3`;return s.has(b)||s.set(b,(async()=>{let E=await Ms(b);if(!E.ok)throw new Error(`${b} is missing`);return e.inside.audio.decodeAudioData(await E.arrayBuffer())})().catch(E=>console.warn(E.message))),s.get(b)},d=Y0(n,e,t,i,u),f=y=>{let w=Object.keys(i[t.language]),b=Math.max(0,w.indexOf(y));for(let E of w.slice(b,b+3))u(t.language,E)};f();for(let y of Dt)e.load(y);let m=()=>{a?.stop(),a=void 0};async function v(y){let w=++h;m();let b=n.time,E=await u(t.language,y);if(w!==h||!E||n.seeking)return;let{audio:S,out:x}=e.inside;e.isAwake||await n.until(()=>w!==h||e.isAwake,E.duration);let T=n.time-b;w!==h||T>=E.duration||!e.isAwake||(a=new AudioBufferSourceNode(S,{buffer:E}),a.connect(x),a.start(0,T),o=S.currentTime+E.duration-T)}let p=Object.assign(document.createElement("ol"),{id:"together-steps",hidden:!0});document.body.append(p);function g(y,w){l={keys:y,now:w},p.hidden=!1,p.replaceChildren(...y.map((b,E)=>{let S=Object.assign(document.createElement("li"),{textContent:t.of(b)});return S.dataset.order=String(E+1).padStart(2,"0"),E+1===w?S.setAttribute("aria-current","step"):E+1<w&&(S.className="done"),S})),requestAnimationFrame(()=>p.classList.add("shown"))}return t.onChange(()=>{f(d.current),l&&g(l.keys,l.now)}),document.getElementById("together-line").classList.add("told"),{ready:(...y)=>y.forEach(w=>{u(t.language,w)}),at(y,w){return K0(t.of(y),t.language,y,i[t.language][y],w)},async tell(y,{at:w,rest:b=.25,fill:E,isShown:S=!0}={}){c()&&await n.until(()=>!c());let x=i[t.language]?.[y];if(!x)throw new Error(`Nobody has spoken the line ${y}`);d.current=y,f(y),v(y),await(S?t.say(y,{seconds:x+b,at:w,fill:E,spokenFor:x,times:i}):n.wait(x+b))},steps:g,noSteps(){l=void 0,p.classList.remove("shown")},stop(){h++,m()}}}var em={en:{soundOn:"Turn the sound on",soundOff:"Turn the sound off",tap:"Tap for sound",truth:"What was real",again:"Once more",back:"Close"},de:{soundOn:"Ton anschalten",soundOff:"Ton ausschalten",tap:"Tippen f\xFCr Ton",truth:"Was echt war",again:"Noch einmal",back:"Schlie\xDFen"}},Ss=(n,e,t={})=>Object.assign(document.createElement(n),{id:e,...t});function tm(n,e,t,i=()=>{}){let s=Ss("p","together-line");s.setAttribute("aria-live","polite");let r=Ss("button","together-sound",{type:"button",innerHTML:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.5v5h3.5L12 18V6L7.5 9.5z"/><g class="waves"><path d="M15.2 9.2a4 4 0 0 1 0 5.6"/><path d="M17.8 6.8a7.4 7.4 0 0 1 0 10.4"/></g><path class="off" d="m15.5 9.8 4.4 4.4m0-4.4-4.4 4.4"/></svg>'});document.body.append(s,r);let a="en",o={...em.en,...t.en},c,l=0,h=0,u=0,d,f=[],m=0,v=[],p=0,g=U0(r,e,()=>o);function y(S){for(u=S;f[m+1]?.at<=S;)s.children[m].hidden=!0,s.children[++m].hidden=!1}function w(S,x){let T=typeof o[S]=="function"?o[S](x):o[S];return s.dataset.key=S,s.toggleAttribute("data-voiced",!!l),f=l?j0(T,a,S,l,h,d?.[a]?.[S]):[],m=0,f.length>1?s.replaceChildren(...f.map((I,C)=>Ss("span","",{textContent:I.text,hidden:C>0}))):s.textContent=f[0]?.text??T,T}function b(S){let x=a,[T]=S.map(I=>I.slice(0,2).toLowerCase()).filter(I=>t[I]);if(a=T??"en",o={...em[a],...t[a]},document.documentElement.lang=a,document.title=o.title??"",c&&(w(c,E.fill),y(u)),g(),i(a,o),a!==x)for(let I of v)I(a)}let E={onChange:S=>v.push(S),fill:{},get language(){return a},of:S=>o[S],printed:S=>Z0(o[S],a),async say(S,{seconds:x,at:T="low",fill:I={},spokenFor:C=0,times:L}={}){let V=++p;if(!C&&s.classList.contains("shown")&&(s.classList.remove("shown"),await n.wait(.7),V!==p))return;if(!(S in o))throw new Error(`No line is called ${S}`);c=S,E.fill=I,l=C,d=L,h=Math.min(C+.75,(x??C)+.34),u=0;let U=w(S,I);s.dataset.at=T,s.classList.add("shown");let N=x??Math.max(3.2,1.6+U.length*.062);N!==1/0&&(await n.during(N,(k,Y)=>{V===p&&y(Y)}),V===p&&(h<=N?(s.classList.remove("shown"),await n.wait(.6)):await n.during(.6,(k,Y)=>{V===p&&(Y+N<h?y(Y+N):s.classList.remove("shown"))})))},hush(){p++,s.classList.remove("shown")},async end({from:S,again:x=()=>location.reload()}={}){E.hush(),e.rest?.(),await q0(n,{from:S});let T=Ss("div","together-end"),I=Ss("button","together-ask",{type:"button",textContent:o.truth}),C=Ss("button","together-again",{type:"button",textContent:o.again,hidden:!0}),L=Ss("dialog","together-truth"),V=Ss("button","together-back",{type:"button",textContent:o.back}),U=Object.assign(document.createElement("h2"),{textContent:o.truth,tabIndex:-1});function N(){I.textContent=U.textContent=o.truth,C.textContent=o.again,V.textContent=o.back,L.replaceChildren(U,...o.truth_.map(Y=>Object.assign(document.createElement("p"),{textContent:Y})),V),L.setAttribute("aria-label",o.truth)}N(),E.onChange(N),T.append(I,C),document.body.append(T,L),requestAnimationFrame(()=>T.classList.add("shown"));let k=!0;I.onclick=()=>{k=!1,L.showModal(),U.focus({preventScroll:!0}),L.scrollTop=0},V.onclick=()=>L.close(),L.oncancel=Y=>Y.stopPropagation(),L.addEventListener("keydown",Y=>Y.key==="Escape"&&(Y.preventDefault(),L.close())),L.onclose=()=>k=!0,C.onclick=x,await n.wait(6.5),await n.until(()=>k),E.isOver=!0,globalThis.ascent?.finished().catch(Y=>console.warn(Y.message)),C.hidden=!1}};for(let S of Object.values(t))S.truth_??=S.truth,delete S.truth;return globalThis.ascent?ascent.onLanguages(b):b(navigator.languages),E}var DM="Fraunces",ir="Plex Sans";function ri(n,e,t,i,s,r,a=800,o=DM,c="center",l=510){n.fillStyle=r,n.textAlign=c,n.textBaseline="middle",n.font=l+" "+s+'px "'+o+'", sans-serif',n.fillText(e,t,i,a)}function sr(n,e,t,i,s,r,a,o=!1){n.beginPath(),n.roundRect(e,t,i,s,r),o?(n.strokeStyle=a,n.lineWidth=o,n.stroke()):(n.fillStyle=a,n.fill())}function la(n,e,t,i,s,r,a,o,c=2){n.strokeStyle=o,n.lineWidth=c,n.beginPath(),n.moveTo(e,t),n.quadraticCurveTo(i,s,r,a),n.stroke()}function nm(n,e,t){return(i,s=[],r=.8)=>{let a=t.language==="de",o=s.map(([h,u])=>e.at(i,a?h:u)),c=n.time;return{done:e.tell(i,{rest:r}),times:o,until(h,u=0){return n.wait(Math.max(0,c+o[h]-u-n.time))}}}}function Xo(n=3711){return()=>{n|=0,n=n+1831565813|0;let e=Math.imul(n^n>>>15,1|n);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}var ws=Math.PI*2;function es(n,e){for(let[t,i]of e)n.addColorStop(t,i);return n}function Es(n,e,t,i=1,s=!1){n.beginPath();for(let r=0;r<e.length;r+=2)r?n.lineTo(e[r],e[r+1]):n.moveTo(e[r],e[r+1]);s?(n.closePath(),n.fillStyle=t,n.fill()):(n.lineWidth=i,n.strokeStyle=t,n.stroke())}var qo=(n,e,t)=>Es(n,e,t,0,!0);function Ut(n,e,t,i,s,r,a=0){n.beginPath(),n.ellipse(e,t,i,s,a,0,ws),n.fillStyle=r,n.fill()}function Jn(n,e,t,i,s,r="transparent",a=i){n.save(),n.translate(e,t),n.scale(1,a/i),n.fillStyle=es(n.createRadialGradient(0,0,0,0,0,i),[[0,s],[1,r]]),n.fillRect(-i,-i,2*i,2*i),n.restore()}function Rd(n,e,t,i,s="#ffda88"){n.save(),n.translate(e,t),n.scale(i,i),n.fillStyle=s,n.beginPath(),n.moveTo(0,-1.32);for(let r=0;r<4;r++)n.quadraticCurveTo(.06,-.07,r%2?1.32:1,0),n.rotate(Math.PI/2);n.fill(),n.restore()}function Cd(n,e,t,i=.06){let r=document.createElement("canvas");r.width=r.height=173;let a=r.getContext("2d"),o=a.createImageData(173,173),c=Xo(794);for(let l=0;l<o.data.length;l+=4)o.data[l]=o.data[l+1]=o.data[l+2]=c()<.5?255:0,o.data[l+3]=255*c()*i;a.putImageData(o,0,0),n.fillStyle=n.createPattern(r,"repeat"),n.fillRect(0,0,e,t)}function mh(n,e,t,i=0){let s=document.createElement("canvas");s.setAttribute("aria-hidden","true"),s.className="together-print",s.dataset.print=e,s.style.opacity=i;let r=s.getContext("2d"),a=new Map,o=n.time,c,l,h,u,d;function f(){c=Math.min(n.W,n.H)/800,l=n.W/c,h=n.H/c,u=c*Math.min(n.ratio??1,2,Math.sqrt(27e5/(n.W*n.H)));let g=Math.round(l*u),y=Math.round(h*u);(s.width!==g||s.height!==y)&&(s.width=g,s.height=y,a.clear())}function m(g,y,w=0,b=1){let E=Math.min(u*b,Math.sqrt(42e5/(l*h)));if(!a.has(g)){let x=document.createElement("canvas");x.width=Math.ceil((l+2*w)*E),x.height=Math.ceil((h+2*w)*E);let T=x.getContext("2d");T.lineJoin=T.lineCap="round",T.setTransform(E,0,0,E,w*E,w*E),y(T),a.set(g,x)}let S=a.get(g);r.drawImage(S,-w,-w,S.width/E,S.height/E)}function v(){f();let g=n.time-o;d===g&&a.size&&n.paused||(d=g,r.save(),r.setTransform(u,0,0,u,0,0),r.clearRect(0,0,l+1,h+1),r.lineJoin=r.lineCap="round",t({c:r,w:l,h,t:g,cache:m,unit:c,tall:l<.95*h}),r.restore())}f(),document.body.append(s),n.layers.add(v);let p={paint:v,get size(){return{w:l,h,unit:c}},opacity(g){s.style.opacity=sn(g)},fade(g,y=.8){let w=Number(s.style.opacity);return n.during(y,b=>p.opacity(Ft(w,g,Jt(b))))},remove(){n.layers.delete(v),s.remove(),s.width=s.height=1,a.clear()}};return p}var{sin:rr,cos:Id}=Math;function NM(n,e){let t=Xo(7401+e*17),i=.96+t()*.06,s=new Path2D;for(let r=0;r<=138;r++){let a=r/138*ws,o=.99+rr(a*3)*.025+Id(a*8)*.011+t()*.009;s.lineTo(204*o*Id(a),135*o*rr(a)*i)}s.closePath(),n.save(),n.shadowBlur=20,n.shadowColor="#1a0909bf",n.shadowOffsetY=16,n.fillStyle="#512015",n.fill(s),n.restore(),n.save(),n.clip(s),n.fillStyle=es(n.createRadialGradient(-52,-64,18,5,0,164),[[0,"#ffe1a0"],[.31,"#eeb467"],[.56,"#d6893d"],[.81,"#b35926"],[1,"#632a1b"]]),n.fillRect(-220,-145,440,290);for(let r=0;r<570;r++){let a=t()*413-206,o=t()*280-140,c=2.2+t()**2*18;Ut(n,a,o,c,c*.69,t()<.5?"#74341711":"#ffeab413",t()-.5)}for(let r=0;r<9800;r++){let a=t()*411-206,o=t()*280-140,c=.21+t()**3*1.65,l=t()+.22*rr(a*.06+o*.033)-.12*o/140;Ut(n,a,o,c,c*.84,l>.68?"#fff0c27d":l>.33?"#ffcd8654":"#5c251431")}for(let[r,a]of[-98,0,99].entries()){n.save(),n.translate(a,r===1?-5:-1),n.rotate(.45+e*.013+.092*r),n.scale(1,r===1?1:.79);let o=new Path2D;o.moveTo(6,-105),o.bezierCurveTo(-40,-57,-38,63,10,102);for(let c=0;c<45;c++){let l=c/44;o.lineTo(7+7*rr(l*Math.PI)+2.6*(t()-.5),102-l*207)}o.closePath(),n.lineWidth=6,n.strokeStyle="#f4bb72",n.stroke(o),n.fillStyle=es(n.createLinearGradient(-34,0,19,0),[[0,"#9d481c"],[.07,"#40170b"],[.33,"#a44d21"],[.67,"#cb7429"],[.89,"#efae58"],[1,"#a9532e"]]),n.fill(o),n.clip(o);for(let c=0;c<221;c++){let l=t()*50-33,h=t()*192-96,u=.6+t()**2*4;Ut(n,l,h,u,u*.73,"#ffdfa464",-.5),Ut(n,l-1,h-1.7,u,u*.78,"#56220c82",-.5)}n.restore()}for(let r=0;r<76;r++){let a=t()*ws,o=t()*3.2,c=(160+t()*46)*Id(a),l=(101+t()*38)*rr(a),h=3+t()*5;Ut(n,c,l+1.9,h,2.8,"#52250c86",o),Ut(n,c-1,l,h,2.3,"#e5ba79",o),Ut(n,c-1,l-.4,h*.87,.8,"#f7e0b0",o)}n.fillStyle=es(n.createLinearGradient(0,-135,0,130),[[0,"#ffe0a247"],[.64,"#94361900"],[1,"#480e04a6"]]),n.fillRect(-220,-160,440,320),n.restore()}var Pd=new Map;function im(n,e,t,i,s=0,r=0){let a=r%4;if(!Pd.has(a)){let o=document.createElement("canvas");o.width=784,o.height=584;let c=o.getContext("2d");c.translate(392,292),c.scale(1.6,1.6),NM(c,a),Pd.set(a,o)}n.save(),n.translate(e,t),n.rotate(s),n.scale(i/406,i/406),n.drawImage(Pd.get(a),-245,-182.5,490,365),n.restore()}function sm(n,e,t,i,s){n.save();for(let r=0;r<5;r++){let a=(r*3.75+s*.28)%1,o=i*(.03+a*.13);n.globalAlpha=.16*rr(a*Math.PI);let c=e+rr(r*5+a*4)*i*.25;Jn(n,c,t-i*.45*a,o,"#fffad7","transparent",o*2.82)}n.restore()}var{sin:Zo,cos:or,min:Bi,floor:rm,PI:UM}=Math,Ts="#ffd582",ha="#fbecd1",ar="#8ae1ca",am="#322423";function Ld(n,e,t){let i=Xo(2550);n.fillStyle=es(n.createLinearGradient(e,0,0,t),[[0,"#1c3440"],[.42,"#1f2c37"],[.95,"#302324"]]),n.fillRect(0,0,e,t),Jn(n,e*.05,t*.95,e*.72,"#ec783a57"),Jn(n,e*.94,0,e*.59,"#a9e3cb48");for(let s=0;s<288;s++){let r=e*i(),a=t*i(),o=2+i()**3*38;Math.abs(r/e-.5)<=.34||i()<.42||Ut(n,r,a,o,o,i()<.6?"#ffb14f0d":"#b8efd80d")}for(let[s,r,a]of[[-60,t*.91,1],[e+60,t*.02,-1]]){let o=function(c,l,h,u,d){let f=c+Zo(h)*u,m=l-or(h)*u,v=["#bb82587a","#d18c4f66","#b792644f","#67775e80"][rm(i()*4)];if(la(n,c,l,c+Zo(h+.16)*u*.57,l-or(h)*u*.42,f,m,d>2?"#201a1cd9":"#a572456d",.9+d*d*.43),d<=1){let p=f+Zo(h)*12,g=m-or(h)*12;Ut(n,p,g,7+4*i(),16+7*i(),v,h),Es(n,[f,m,p*1.48-f*.48,g*1.48-m*.48],"#f2cd866a",1.1);return}for(let p=0;p<(d===2?4:2);p++)o(f,m,h*.84+(p%2?1:-1)*(i()*.86+.33),u*(.53+.35*i()),d-1)};n.save(),n.translate(s,r),n.scale(a,a),o(0,0,.47,Bi(e*.13,t*.175),7),n.restore()}Cd(n,e,t,.066)}function Dd(n,e,t,i){let s=pt?.3:i;for(let r=0;r<85;r++){let a=(r*.768*e+9*s)%e,o=(r*.6187*t+18*Zo(r*53.1+s*.26))%t;if(a>.14*e&&a<.86*e&&o>.12*t&&o<.77*t)continue;let c=or(r+s*.9)*.5+.5;Jn(n,a,o,17,"#ffcb7136"),Ut(n,a,o,c*3,1.4,"#ffe9a4c4",r)}}function om(n,e,t,i,s=Ts){n.save(),n.translate(e,t),n.scale(i/50,i/50),n.rotate(.43),n.fillStyle=s,n.fill(new Path2D("M0 50Q-7 12 -52 -10Q-42 -46 -4 -52L0 -37L7 -52Q39 -50 52 -15Q11 12 0 50"));for(let r=-4;r<=4;r++){let a=r/4;la(n,0,43,a*9,3,a*48,a===0?-31:-47+a*a*23,"#82532f9c",1.08)}la(n,0,38,0,50,2,60,s,3),n.restore()}function FM(n,e,t,i){n.save(),n.translate(e,t),n.scale(i/166,i/166);let s=es(n.createLinearGradient(-121,-146,133,129),[[0,"#8d4521"],[.12,"#ffd586"],[.24,"#a87435"],[.56,"#df9a43"],[.75,"#ffecab"],[1,"#874429"]]);Jn(n,3,16,258,"#160611cd"),Ut(n,0,8,166,166,"#834522"),Ut(n,0,0,166,166,s),Ut(n,0,0,155,155,am),Ut(n,0,0,147,147,s),Ut(n,0,0,144,144,"#203636"),Ut(n,0,0,101,101,"#956234"),Ut(n,0,0,97,97,"#172929"),Jn(n,-39,-82,171,"#b8dbce3a");for(let r=0;r<60;r++)n.rotate(ws/60),Es(n,[0,-138,0,r%5===0?-116:-129],r%5===0?"#ffe8a6":"#ac9064",r%5===0?3.2:1.3);for(let r=0;r<5;r++){let a=r*ws/5;Ut(n,or(a)*83,Zo(a)*83,4,4,s)}n.restore()}function cm(n,e){let t={blocks:0,mean:0},i=[2,17,6,13,12],s=i.reduce((a,o)=>a+o)/i.length;return{...mh(n,"intervals",({c:a,w:o,h:c,cache:l,t:h})=>{let{blocks:u,mean:d}=t,f=o<c*1.2,m=Bi(o*.85,c*1.55),v=Bi(m*(f?.069:.043),c*.053),p=o/2-(f?0:m*.265),g=c*(f?.317:.442),y=Bi(m*(f?.31:.2),c*(f?.154:.265)),w=o/2+(f?0:m*.21),b=c*(f?.609:.442),E=e.language==="de";l("gears",L=>{Ld(L,o,c),FM(L,p,g,y)}),Dd(a,o,c,h);let S=i.reduce((L,V,U)=>L+V*Jt(u-U),0),x=ws*(pt?i.slice(0,rm(u)).reduce((L,V)=>L+V,0):S)/60-UM/2;a.save(),a.translate(p,g),a.rotate(x);let T=y*.042;qo(a,[-.25*y,0,0,-T,.85*y,0,0,T],Ts),Ut(a,0,0,y*.076,y*.076,"#b67434"),Ut(a,0,0,y*.046,y*.046,"#ffde8e"),u>0&&Rd(a,y*.85,0,y*.062,ha),a.restore();let I=v*(f?1.58:2.45);ri(a,E?"F\xFCnf Wartezeiten":"Five waiting times",w,b-I,v*1.1,ha),ri(a,E?"Beispiel in Minuten":"Example in minutes",w,b-I+v*.93,v*.56,ar,m,ir);let C=Bi(m*(f?.177:.102),v*2.85);for(let[L,V]of i.entries()){let U=w+(L-2)*C,N=Jt(u-L),k=b+(f?.47:0)*v;N>0&&(a.save(),a.globalAlpha=N,ri(a,V,U,k,v*1.24,Ts),a.restore()),Es(a,[U-C*.34,k+v*.83,U+C*.34,k+v*.83],"#d3b86e75",1.5)}d&&(a.save(),a.globalAlpha=d,ri(a,(E?"Mittelwert":"Mean")+"   "+s+" min",w,b+v*2.55,v*.91,ar,m,ir),a.restore())}),state:t,minutes:i}}function lm(n,e,t,i,s){n.save(),n.translate(e,t),n.scale(i/286,i/286),Ut(n,0,63,135,9,"#120f1880"),n.fillStyle=s,n.fill(new Path2D("M-126 43 Q-136 43 -141 29L-137 5 Q-132 -4 -103 -7 L-71 -55 Q-65 -65 -21 -65 L31 -65 Q48 -65 56 -55L90 -11L126 -4Q142 0 142 22Q146 42 129 42Z")),qo(n,[-99,-10,-70,-53,-15,-54,-15,-11],"#203536"),qo(n,[-6,-55,42,-55,78,-10,-6,-10],"#203536"),qo(n,[7,-53,26,-53,58,-13,40,-13],"#8cd7ba65"),Es(n,[-131,7,106,7,135,10],"#ecc673",3),sr(n,7,-3,17,4,2,"#5d4137");for(let r of[-89,92])Ut(n,r,38,32,32,"#152225"),Ut(n,r,38,22,22,"#956b48"),Ut(n,r,38,17,17,"#ffe8b4"),Ut(n,r,38,9.5,9.5,"#4c4542");Ut(n,132,13,8,12,"#fffad1"),Jn(n,142,11,42,"#ffe8ab94"),n.restore()}function hm(n,e){let t={car:0};return{...mh(n,"stakes",({c:s,w:r,h:a,t:o,cache:c})=>{let l=r>a*.92,h=Bi(r*(l?.315:.48),a*.54),u=r/2,d=a*.442,f=l?h*.69:0,m=l?0:Bi(h*.515,a*.165);if(c("bough",v=>Ld(v,r,a)),Dd(s,r,a,o),Jn(s,u-f,d-m,h*.73,"#ffa44739"),im(s,u-f,d-m,h*.94,-.07),sm(s,u-f,d-m-h*.21,h,pt?.6:o),t.car){s.save(),s.globalAlpha=t.car;let v=u+f+(pt?0:83*(1-t.car));Jn(s,v,d+m,h*.7,"#7be0bc3f"),lm(s,v,d+m,h,"#67bea2"),s.restore()}}),state:t}}function OM(n){function e(t){let i=[{valid:!0,work:1,payment:!0}],s=[{valid:!0,work:1,payment:!1}];n.select>=.6&&s.push({valid:!0,work:1,payment:!1}),n.again>=.66&&s.push({valid:!0,work:1,payment:!0});let r=c=>c.every(l=>l.valid)?c.reduce((l,h)=>l+h.work,0):-1,a=r(i)===r(s)?t?i:s:r(i)>r(s)?i:s,o=a.findIndex(c=>c.payment);return o===-1?0:a.length-o}return{get left(){return e(!0)},get right(){return e(!1)}}}function Yo(n,e,t,i,s,r,a){n.save(),n.translate(e,t),n.rotate(s);let o=i*1.49,c=i*.79;n.scale(o/210,c/120),sr(n,-106,-43,214,118,11,"#130e18b3");for(let l=3;l>=1;l--)sr(n,-104,-61+5*l,208,122,7,l%2?"#946240":"#dfb47d");sr(n,-106,-61,212,122,7,es(n.createLinearGradient(-110,-60,110,75),[[0,"#fff3cc"],[1,a]])),sr(n,-99,-55,198,108,4,"#9663396b",1.7);for(let l=0;l<6;l++)Es(n,[-82,-34+l*13,61+or(l*19)*21,-34+l*13],"#713d2e67",2);r>0?(n.globalAlpha*=r,sr(n,-87,-39,172,81,5,"#303132"),lm(n,0,-1,142,"#75cfad")):om(n,0,3,35,"#96633691"),n.restore()}function um(n,e){let t={fork:0,seal:0,a:0,b:0,more:0,valid:0,select:0,again:0},i=OM(t);return{...mh(n,"branches",({c:r,w:a,h:o,cache:c,t:l})=>{let{fork:h,seal:u,a:d,b:f,more:m,valid:v,select:p,again:g}=t,y=e.language==="de",w=(ce,me)=>y?ce:me,b=Bi(a*.92,o*1.55),E=Bi(.055*b,o*.047),S=b*.26,x=a/2,T=o*(.716-(pt?0:(1-m)*(o>a?.126:.073))),I=o*.151,C=Bi(b*.218,I*1.005),L="#d1b480",V=pt?0:l;c("branches",ce=>Ld(ce,a,o)),Dd(r,a,o,l);let U=o*.11,N=g>.55?w("Wieder eine Best\xE4tigung","One confirmation again"):p>.6?w("Beide folgen Zweig B","Both follow branch B"):v>0?w("Mehr Arbeit in B","More work in B"):d>.25?w("Best\xE4tigungen","Confirmations"):h<.45?w("Am Tag des Verkaufs","On the day of the sale"):w("Zwei g\xFCltige Bl\xF6cke","Two valid blocks");ri(r,N,x,U,E*1.17,ha,b),u&&!d&&(r.save(),r.globalAlpha=u,ri(r,w("Das Auto markiert die Zahlung","The car marks the payment"),x,U+E*1.21,E*.7,Ts,b,ir),r.restore());function k(ce,me){ce<=.001||(r.save(),r.globalAlpha*=ce,me(),r.restore())}function Y(ce,me,Ue,we,He,St,ze){let qe=Ft(ce,Ue,He),nt=Ft(me,we,He),he=.38*(nt-me);la(r,ce,me,ce+(qe-ce)*.19,me+he,qe,nt,"#925337",7),la(r,ce,me,ce+(qe-ce)*.19,me+he,qe,nt,St,3),He<1&&Rd(r,qe,nt,E*.32,ha);for(let be=0;be<3;be++){let ge=.25+.17*be,_e=Ft(ce,qe,ge*ge+.38*ge*(1-ge)),Ee=Ft(me,nt,ge*ge+.76*ge*(1-ge));r.save(),r.translate(_e,Ee),r.rotate((be%2?-1:1)*(1.07+.06*or(V+ze+be))+ze),om(r,0,-C*.094,C*.094,St),r.restore()}}let W=T,O=x+S,q=x-S,j=W-I,ue=W-2*I,Me=W-3*I,Fe=1-.72*p;k(h,()=>{k(Fe,()=>Y(x,W,q,j,h,Ts,-.5)),Y(x,W,O,j,h,ar,.42)}),k(m,()=>Y(O,j,O,ue,m,ar,.13)),k(g,()=>Y(O,ue,O,Me,g,ar,.27)),Yo(r,x,W,C*.85,.014,0,L);let K=pt?0:(1-h)*.16;if(k(h,()=>{k(Fe,()=>{Jn(r,q,j,C*1.11,"#fcab422d"),Yo(r,q,j,C,-.048-K,u,"#e5aa5d")}),Yo(r,O,j,C,.038+K,0,"#8ccdaa");for(let[ce,me,Ue]of[[q,"A",!0],[O,"B",!1]]){let we=ce+(Ue?-1:1)*C*.704;Ut(r,we,j-C*.35,E*.506,E*.506,Ue?Ts:ar),ri(r,me,we,j-C*.35,E*.62,am,180,ir,"center",630)}}),m){let ce=pt?ue:Ft(j,ue,m);k(m,()=>Yo(r,O,ce,C,-.049,0,"#8ccdaa"))}k(g,()=>{let ce=pt?Me:Ft(ue,Me,g);Jn(r,O,ce,C*1.54,"#ffb05255"),Yo(r,O,ce,C,.031,Jt(g*1.77-.62),"#89debe")}),v&&k(v,()=>{let ce=ue;ri(r,w("Zweig A endet hier","Branch A ends here"),q,ce-.62*E,E*.85,Ts,b*.432),ri(r,w("Gleiche Schwierigkeit","Equal difficulty"),q,ce+.44*E,E*.67,ha,b*.43,ir)});for(let[ce,me,Ue,we,He]of[[d,"A",q,i.left,Ts],[f,"B",O,i.right,ar]]){let St=W+I*.09;k(h,()=>{let ze=w("Rechner ","Node ")+(me==="A"?"1":"2");ri(r,ze,Ue,St-E*.82,E*.71,ha,b*.29,ir)}),k(ce,()=>{let ze=me==="A"&&p>=.6&&!g,qe=ze?"1 \u2192 0":String(we);ri(r,qe,Ue,St+E*.39,E*1.31,ze?"#ffaf8a":He,b*.28)})}}),state:t,branch:i}}var dm=new Int32Array(64),xh=new Int32Array(8);{let n=t=>(t-Math.floor(t))*4294967296|0,e=0;for(let t=2;e<64;t++){let i=!0;for(let s=2;s*s<=t;s++)t%s===0&&(i=!1);i&&(e<8&&(xh[e]=n(Math.sqrt(t))),dm[e++]=n(Math.cbrt(t)))}}var cr=new Int32Array(64);function _h(n,e,t){for(let u=0;u<16;u++)cr[u]=e[t+u];for(let u=16;u<64;u++){let d=cr[u-15],f=cr[u-2];cr[u]=cr[u-16]+((d>>>7|d<<25)^(d>>>18|d<<14)^d>>>3)+cr[u-7]+((f>>>17|f<<15)^(f>>>19|f<<13)^f>>>10)|0}let i=n[0],s=n[1],r=n[2],a=n[3],o=n[4],c=n[5],l=n[6],h=n[7];for(let u=0;u<64;u++){let d=h+((o>>>6|o<<26)^(o>>>11|o<<21)^(o>>>25|o<<7))+(o&c^~o&l)+dm[u]+cr[u]|0,f=((i>>>2|i<<30)^(i>>>13|i<<19)^(i>>>22|i<<10))+(i&s^i&r^s&r)|0;h=l,l=c,c=o,o=a+d|0,a=r,r=s,s=i,i=d+f|0}n[0]+=i,n[1]+=s,n[2]+=r,n[3]+=a,n[4]+=o,n[5]+=c,n[6]+=l,n[7]+=h}function BM(n){let e=new Uint8Array((Math.floor((n.length+8)/64)+1)*64);e.set(n),e[n.length]=128;let t=new DataView(e.buffer);return t.setUint32(e.length-4,n.length*8),Int32Array.from({length:e.length/4},(i,s)=>t.getInt32(s*4))}var kM=n=>{let e=new Uint8Array(32),t=new DataView(e.buffer);return n.forEach((i,s)=>t.setInt32(s*4,i)),e};function gh(n){let e=BM(n),t=xh.slice();for(let i=0;i<e.length;i+=16)_h(t,e,i);return kM(t)}var $o=n=>gh(gh(n)),vh=n=>[...n].reverse().map(e=>e.toString(16).padStart(2,"0")).join(""),Nd=n=>Uint8Array.from(n.match(/../g),e=>parseInt(e,16));function fm(n,e){let t=BigInt(e&16777215)<<BigInt(8*((e>>>24)-3));return BigInt(`0x${n}`)<=t}var[Vn,Ud]=await Promise.all([Ms("chain.json").then(n=>n.json()),Ms("pizza.bin").then(async n=>new Uint8Array(await n.arrayBuffer()))]),ai=57043;var Jo=Nd(Vn.headers),pm=Jo.length/80,Mh=(n,e=Jo)=>e.slice(n*80,n*80+80),As=new Map;for(let n=0;n<pm;n++)As.set(Vn.first+n,vh($o(Mh(n))));Vn.last.forEach((n,e)=>As.set(Vn.tip-Vn.last.length+1+e,n));var Od=Vn.tip,zM=new DataView(Ud.buffer),Fd=Math.floor(Vn.valueAt/64),mm=xh.slice(),yh=new Int32Array(16);for(let n=0;n<Fd;n++){for(let e=0;e<16;e++)yh[e]=zM.getInt32(n*64+e*4);_h(mm,yh,0)}function HM(n){let e=Ud.slice(Fd*64);new DataView(e.buffer).setBigInt64(Vn.valueAt-Fd*64,BigInt(Math.round(n*1e8)),!0);let t=new Uint8Array(e.length>55?128:64);t.set(e),t[e.length]=128;let i=new DataView(t.buffer);i.setUint32(t.length-4,Ud.length*8);let s=mm.slice();for(let o=0;o<t.length;o+=64){for(let c=0;c<16;c++)yh[c]=i.getInt32(o+c*4);_h(s,yh,0)}let r=new Uint8Array(32),a=new DataView(r.buffer);return s.forEach((o,c)=>a.setInt32(c*4,o)),r}var VM=(n,e)=>{let t=new Uint8Array(64);return t.set(n),t.set(e,32),t},GM=Nd(Vn.coinbase);function gm(n){let e=(n-Vn.first)*80+76;if(!(e<0||e>=Jo.length))return new DataView(Jo.buffer,Jo.byteOffset).getUint32(e,!0)}function xm(n){let e=Mh(ai-Vn.first);return e.set($o(VM(GM,gh(HM(n)))),36),e}function bh(n){let e=new Map,t=xm(n);for(let i=ai;i<Vn.first+pm;i++){let s=$o(t);e.set(i,vh(s));let r=Mh(i+1-Vn.first);if(r.length<80)break;r.set(s,4),t=r}return e}var Sh=n=>vh($o(xm(n))),WM=new DataView(Mh(ai-Vn.first).buffer).getUint32(72,!0),wh=n=>fm(n,WM);var Ko=new B;function oi(n,e,t,i,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),c=Math.PI/4;Ko.copy(e),Ko[i]=0,Ko.normalize();let l=.5*a/(a+o),h=1-Ko.angleTo(n)/c;return Math.sign(Ko[t])===1?h*l:o/(a+o)+l+l*(1-h)}var Cn=class n extends ei{constructor(e=1,t=1,i=1,s=2,r=.1){let a=s*2+1;if(r=Math.min(e/2,t/2,i/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:i,segments:s,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let c=new B,l=new B,h=new B(e,t,i).divideScalar(2).subScalar(r),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,m=u.length/6,v=new B,p=.5/a;for(let g=0,y=0;g<u.length;g+=3,y+=2)switch(c.fromArray(u,g),l.copy(c),l.x-=Math.sign(l.x)*p,l.y-=Math.sign(l.y)*p,l.z-=Math.sign(l.z)*p,l.normalize(),u[g+0]=h.x*Math.sign(c.x)+l.x*r,u[g+1]=h.y*Math.sign(c.y)+l.y*r,u[g+2]=h.z*Math.sign(c.z)+l.z*r,d[g+0]=l.x,d[g+1]=l.y,d[g+2]=l.z,Math.floor(g/m)){case 0:v.set(1,0,0),f[y+0]=oi(v,l,"z","y",r,i),f[y+1]=1-oi(v,l,"y","z",r,t);break;case 1:v.set(-1,0,0),f[y+0]=1-oi(v,l,"z","y",r,i),f[y+1]=1-oi(v,l,"y","z",r,t);break;case 2:v.set(0,1,0),f[y+0]=1-oi(v,l,"x","z",r,e),f[y+1]=oi(v,l,"z","x",r,i);break;case 3:v.set(0,-1,0),f[y+0]=1-oi(v,l,"x","z",r,e),f[y+1]=1-oi(v,l,"z","x",r,i);break;case 4:v.set(0,0,1),f[y+0]=1-oi(v,l,"x","y",r,e),f[y+1]=1-oi(v,l,"y","x",r,t);break;case 5:v.set(0,0,-1),f[y+0]=oi(v,l,"x","y",r,e),f[y+1]=1-oi(v,l,"y","x",r,t);break}}static fromJSON(e){return new n(e.width,e.height,e.depth,e.segments,e.radius)}};var Tt=(n,e=0,t=1)=>Math.min(t,Math.max(e,n)),Ae=(n,e,t)=>n+(e-n)*t,Cs=n=>(n=Tt(n))*n*(3-2*n),Oe=(n,e,t)=>Cs((t-n)/(e-n)),mt=(n,e,t)=>Math.exp(-(((n-e)/t)**2)),rn=Math.PI*2;function ec(n){let e=(Math.floor(n*7919)^2654435769)>>>0;return()=>{e=e+1831565813>>>0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}var J=Object.fromEntries("pelvis spine chest neck head armL foreL handL armR foreR handR legL shinL footL legR shinR footR skirtF skirtF2 skirtB skirtB2 skirtL skirtR tail tail2 lamp tool".split(" ").map((n,e)=>[n,e])),kT=Object.keys(J).length,Sm=["skin","coat","legs","accent","hair","shoe","apron","wood","glass","paper","lining","trim","metal"],ve=Object.fromEntries(Sm.map((n,e)=>[n,e])),XM={height:1.68,wide:1,belly:0,hunch:0,garment:"coat",hem:.36,flare:.06,head:"none",hair:"short",beard:0,moustache:!1,scarf:!1,shawl:!1,apron:!1,satchel:!1,roll:!1,cup:!1,stick:!1,glasses:!1,belt:!1,sleeves:"long",lampHand:1,gait:{},colors:{}},qM={skin:"#dca27f",coat:"#8a5a3c",legs:"#33364a",accent:"#c8553d",hair:"#3a2419",shoe:"#3b2a22",apron:"#eadfc6",wood:"#8f5f35",glass:"#c9c2a8",paper:"#efe4c9",lining:"#2a2230",trim:"#d9a441",metal:"#6b4a2a"},YM={nora:{height:1.72,garment:"jacket",hem:.8,flare:.035,hair:"bun",roll:!0,collar:!0,pockets:!0,cuffs:!0,gait:{step:1.08,quick:1.05,swing:1.1},colors:{skin:"#e3a585",coat:"#d08a22",legs:"#26395c",hair:"#c8934a",shoe:"#4d2f20",trim:"#8f5512",accent:"#e9d9b4"}},mira:{height:1.68,garment:"coat",hem:.3,flare:.075,hair:"long",satchel:!0,belt:!0,collar:!0,gait:{step:1,sway:.8,swing:.8},colors:{skin:"#d79a74",coat:"#17605a",legs:"#26283a",accent:"#e08a72",hair:"#4b2a18",shoe:"#40251f",wood:"#a9612a",trim:"#0f4643"}},tomas:{height:1.7,wide:1.14,belly:1,garment:"shirt",hem:.86,flare:0,head:"toque",hair:"short",moustache:!0,apron:!0,sleeves:"rolled",gait:{step:.9,sway:1.9,bounce:.8,lean:-.05},colors:{skin:"#cf8d66",coat:"#b23f2a",legs:"#4a4754",accent:"#f4ead4",apron:"#f1e5cb",hair:"#2c1a14",shoe:"#3a2a24"}},amara:{height:1.84,wide:.95,garment:"dress",hem:.05,flare:.13,hair:"curls",belt:!0,earrings:!0,sleeves:"wide",bands:!0,gait:{step:.95,sway:1.5,bounce:.6,lean:-.03,swing:.8},colors:{skin:"#7a452c",coat:"#c4304a",legs:"#6f1c33",accent:"#eea42a",shoe:"#5a2a1c",trim:"#f0b13c",hair:"#1c1210"}},jonas:{height:1.74,wide:1.06,belly:.35,hunch:.22,garment:"coat",hem:.42,flare:.05,head:"cap",hair:"short",beard:1,cup:!0,buttons:!0,collar:!0,piping:!0,lampHand:-1,gait:{step:.8,quick:.92,sway:1.3,lean:.06,swing:.6},colors:{skin:"#dd9c80",coat:"#24406e",legs:"#393b47",accent:"#24406e",hair:"#f0e9db",trim:"#eab13f",shoe:"#2e221e",metal:"#e9b84a",paper:"#f3efe4"}},ida:{height:1.5,wide:.94,hunch:1,garment:"dress",hem:.09,flare:.11,hair:"bun",shawl:!0,stick:!0,lampHand:-1,gait:{step:.55,quick:.95,sway:1.2,lean:.05,swing:.3},colors:{skin:"#e8b596",coat:"#4b3860",legs:"#33293f",accent:"#a9608f",hair:"#f2ece4",trim:"#e3b9a0",shoe:"#2b2028",wood:"#94602f"}},yuki:{height:1.61,wide:.93,garment:"coat",hem:.55,flare:.085,hair:"bob",scarf:!0,glasses:!0,pockets:!0,gait:{step:.98,quick:1.08,bounce:1.3},colors:{skin:"#f0c29f",coat:"#86aebc",legs:"#38335a",accent:"#dc3b2a",hair:"#201a26",shoe:"#5b2f2b",trim:"#5f8795",metal:"#3a2a2a"}}},ZM=["#f0c4a2","#e3a987","#d79a74","#c98860","#a86b48","#7f4b30","#5c3524"],Bd=["#b5482f","#d08a22","#24406e","#17605a","#7a3350","#86aebc","#c9b48a","#4b3860","#5d6b3a","#d9694f","#3d4a63","#93603a","#c4304a","#e0c690","#2f6f8a"],$M=["#26395c","#33364a","#4a4754","#3a2f3f","#4b3a2c","#2b3b3a","#5a4632"],JM=["#201a1e","#2c1a14","#4b2a18","#7a4420","#97391a","#c69045","#d8d0c4","#6b6460"],ki=(n,e)=>n[Math.floor(e*n.length)%n.length];function KM(n,e){let t=ec(n+11),i=ki(e?["coat","jacket","dress","cloak"]:["coat","coat","jacket","dress","cloak","coat","jacket"],t()),s=ki(["none","none","flat","beanie","none","hat","flat","none","beanie"],t()),r=!e&&t()<.2,a={skin:ki(ZM,t()),coat:ki(Bd,t()),legs:ki($M,t()),accent:ki(Bd,t()),hair:r?"#e9e2d6":ki(JM,t()),trim:ki(Bd,t()),shoe:ki(["#3b2a22","#5b2f2b","#2b2028"],t())};return{height:e?1.02+t()*.28:Ae(1.56,1.84,t())-(r?.08:0),wide:.92+t()*.2,belly:e?.25:t()**3,hunch:r?.4+t()*.5:t()*.12,garment:i,hem:i==="jacket"?.78:i==="dress"?.06+t()*.3:.28+t()*.35,flare:i==="jacket"?.03:.05+t()*.09,head:s,hair:ki(["short","bob","bun","long","curls","short"],t()),beard:!e&&i!=="dress"&&s!=="hat"&&t()<.3?.4+t()*.6:0,scarf:t()<.45,shawl:r&&t()<.5,belt:t()<.35,buttons:t()<.4,collar:t()<.6,satchel:t()<.2,apron:i==="dress"&&t()<.25,bands:i==="dress"&&t()<.5,gait:{step:.9+t()*.2,sway:.7+t()*.8,bounce:e?1.7:.7+t()*.6,quick:.94+t()*.14},colors:a}}function jM({who:n,seed:e=1,child:t=!1,height:i,look:s={},colors:r={},props:a=!0}){let o=n?YM[n]:KM(e,t);if(!o)throw new Error(`Nobody here is called ${n}`);let c={...XM,...o,...s,child:t};return i&&(c.height=i),a||Object.assign(c,{roll:!1,satchel:!1,cup:!1,stick:!1}),c.colors={...qM,...o.colors,...s.colors,...r},c.gait={step:1,bounce:1,sway:1,lean:0,swing:1,quick:1,...c.gait},c.seed=e+(n?n.length*13+n.charCodeAt(0):0),c}function QM(n){let e=n.height,t=n.child?Tt((1.5-e)/.5):0,i=Ae(.136,.121,t),s=e-i*2,r=s*Ae(.606,.575,t),a=s*Ae(.958,.945,t),o=e/1.68,c=Ae(.158,.142,t)*n.wide*Ae(1,o,.8),l=(a-r)*Ae(.55,.6,t),h=l*.86,u=1+n.belly*.1,d=[c+l*.16*u,a-.03-l*.985,-.02],f=[d[0]+h*.03,d[1]-h*.985,d[2]+h*.15],m=([w,b,E])=>[-w,b,E],v=.078*Ae(1,o,.7)*(1+n.belly*.2),p=.07*Ae(1,o,.6),g=Ae(p,r,.515),y=[];y[J.pelvis]=[0,r+.03*o,0],y[J.spine]=[0,Ae(r,a,.3),-.01],y[J.chest]=[0,Ae(r,a,.62),-.015],y[J.neck]=[0,a+.01,-.012],y[J.head]=[0,s+.03*o,0],y[J.armL]=[c,a-.03,-.012],y[J.foreL]=d,y[J.handL]=f,y[J.armR]=m(y[J.armL]),y[J.foreR]=m(d),y[J.handR]=m(f),y[J.legL]=[v,r,0],y[J.shinL]=[v,g,.012],y[J.footL]=[v,p,-.01],y[J.legR]=m(y[J.legL]),y[J.shinR]=m(y[J.shinL]),y[J.footR]=m(y[J.footL]);for(let w of["skirtF","skirtB","skirtL","skirtR"])y[J[w]]=[0,r+.03*o,0];return y[J.skirtF2]=[0,g,.09],y[J.skirtB2]=[0,g,-.09],y[J.tail]=[.05*o,a+.02,.1*o],y[J.tail2]=[.06*o,a-.17*o,.13*o],y[J.lamp]=[0,0,0],y[J.tool]=[0,0,0],{at:y,h:e,k:o,c:t,skull:i,top:s,hip:r,shoulder:a,sw:c,arm:l,fore:h,hx:v,ankle:p,knee:g,thigh:r-g,shin:g-p,wide:n.garment==="jacket"||n.garment==="shirt"?.05+n.belly*.08:.06+n.flare*1.6+n.belly*.08}}var Vd=class{constructor(e,t){this.detail=e,this.random=ec(t+5),this.points=[],this.normals=[],this.slots=[],this.shades=[],this.warms=[],this.bones=[],this.weights=[],this.index=[]}count(e,t=3){return Math.max(Math.max(3,Math.round(t*Math.min(1,this.detail/.3))),Math.round(e*this.detail))}net({cols:e,rows:t,at:i,paint:s,bind:r,flip:a=!1,open:o=!1,rough:c=.0016,from:l=0,to:h=rn}){let u=Array.isArray(t)?t:Array.from({length:t+1},(w,b)=>b/t),d=o?e+1:e,f=this.points.length/3,m=[];for(let w of u)for(let b=0;b<d;b++)m.push(i(l+(h-l)*b/e,w,b,e));let v=[];for(let w=0;w+1<u.length;w++)for(let b=0;b<e;b++){let E=w*d+b,S=w*d+(b+1)%d,x=E+d,T=S+d,I=(b+w)%2?[E,S,x,S,T,x]:[E,S,T,E,T,x];v.push(...a?I.reverse():I)}let p=()=>{let w=m.map(()=>[0,0,0]);for(let b=0;b<v.length;b+=3){let[E,S,x]=[m[v[b]],m[v[b+1]],m[v[b+2]]],[T,I,C,L,V,U]=[S[0]-E[0],S[1]-E[1],S[2]-E[2],x[0]-E[0],x[1]-E[1],x[2]-E[2]],N=[I*U-C*V,C*L-T*U,T*V-I*L];for(let k=0;k<3;k++)for(let Y=0;Y<3;Y++)w[v[b+k]][Y]+=N[Y]}for(let b of w){let E=Math.hypot(...b)||1;for(let S=0;S<3;S++)b[S]/=E}return w},g=p();c>0&&(m.forEach((w,b)=>{let E=m[b+(b%d===d-1?-1:1)],S=(this.random()-.5)*2*c*Tt(Math.hypot(E[0]-w[0],E[1]-w[1],E[2]-w[2])/.009);for(let x=0;x<3;x++)w[x]+=g[b][x]*S}),g=p());let y=0;for(let w of u)for(let b=0;b<d;b++,y++){let E=l+(h-l)*b/e,[S,x=1,T=0]=s(E,w,m[y]);this.points.push(...m[y]),this.normals.push(...g[y]),this.slots.push(S),this.shades.push(x),this.warms.push(T);let I=r(m[y],E,w).filter(([,L])=>L>.004).sort((L,V)=>V[1]-L[1]).slice(0,4),C=I.reduce((L,[,V])=>L+V,0)||1;for(let L=0;L<4;L++)this.bones.push(I[L]?.[0]??0),this.weights.push((I[L]?.[1]??0)/C)}for(let w of v)this.index.push(f+w)}ball(e,t,{cols:i=12,rows:s=8,paint:r,bind:a,turn:o,rough:c}){let l=o?new tn().setFromEuler(new zn(...o)):void 0,h=new B;this.net({cols:this.count(i,5),rows:this.count(s,3),paint:r,bind:a,rough:c,at:(u,d)=>{let f=.02+d*(Math.PI-.04);return h.set(Math.sin(u)*Math.sin(f)*t[0],-Math.cos(f)*t[1],Math.cos(u)*Math.sin(f)*t[2]),l&&h.applyQuaternion(l),[e[0]+h.x,e[1]+h.y,e[2]+h.z]}})}tube(e,{cols:t=12,rows:i,paint:s,bind:r,flat:a=1,rough:o,shape:c,inside:l=!1}){let h=ns(e.map(p=>[p[0],p[1],p[2],p[3],p[4]??1])),[u,d,f,m,v]=[new B,new B,new B,[],[]];this.net({cols:this.count(t,4),rows:i??this.count(e.length*4,e.length-1),paint:s,bind:r,rough:o,flip:!l,at:(p,g)=>{h(g,m),h(Math.min(1,g+.01),v);let y=h(Math.max(0,g-.01),[]);u.set(v[0]-y[0],v[1]-y[1],v[2]-y[2]).normalize(),d.set(1,0,0),Math.abs(u.x)>.9&&d.set(0,1,0),d.addScaledVector(u,-d.dot(u)).normalize(),f.crossVectors(u,d);let w=m[3],b=c?c(p,g):1,[E,S]=[Math.sin(p)*w*b,Math.cos(p)*w*m[4]*a*b];return[m[0]+d.x*E+f.x*S,m[1]+d.y*E+f.y*S,m[2]+d.z*E+f.z*S]}})}patch(e,[t,i],[s,r],{lift:a=.006,cols:o=6,rows:c=6,paint:l,bind:h,round:u=0}){let[d,f]=[this.count(o,2)+2,this.count(c,2)+2],m=.01,v=(g,y)=>Tt((g-1)/(y-2)),p=(g,y,w)=>{let b=Ae(t,i,g),E=Ae(s,r,y);u&&(b=Ae(b,(t+i)/2,u*(1-y)**4));let S=e(b,E),[x,T]=[e(b+m,E),e(b,E+m)],[I,C,L,V,U,N]=[x[0]-S[0],x[1]-S[1],x[2]-S[2],T[0]-S[0],T[1]-S[1],T[2]-S[2]],k=[C*N-L*U,L*V-I*N,I*U-C*V],Y=Math.hypot(...k)||1;return S.map((W,O)=>W+k[O]/Y*w)};this.net({cols:d,rows:f,open:!0,from:0,to:1,paint:l,bind:h,rough:6e-4,at:(g,y)=>{let[w,b]=[Math.round(g*d),Math.round(y*f)],E=w===0||b===0||w===d||b===f;return p(v(w,d),v(b,f),E?-.004:a)}})}};function ns(n){let e=n.length-1;return(t,i=[])=>{let s=Tt(t)*e,r=Math.min(e-1,Math.floor(s)),a=s-r,[o,c,l,h]=[n[Math.max(0,r-1)],n[r],n[r+1],n[Math.min(e,r+2)]];for(let u=0;u<c.length;u++)i[u]=.5*(2*c[u]+(l[u]-o[u])*a+(2*o[u]-5*c[u]+4*l[u]-h[u])*a*a+(3*c[u]-o[u]-3*l[u]+h[u])*a*a*a);return i}}function eb(n,e){let t=new Vd(e,n.seed),i=QM(n),{at:s,k:r,hip:a,shoulder:o,knee:c,ankle:l,top:h,skull:u,sw:d,arm:f,fore:m}=i,v=e>.6,p=ec(n.seed+3),g=n.garment==="coat"||n.garment==="dress"||n.garment==="cloak",y=Ae(1,r,.75)*Ae(1,n.wide,.7),w=(D,F=1,M=0)=>()=>[D,F,M],b=(...D)=>()=>D.map(F=>[F,1/D.length]),E=Math.max(.03,n.hem*a),S=Ae(a,o,.7),x=Ae(a,o,.36),T=n.belly,I=n.hunch,C=n.garment==="dress"?.93:1,L=n.flare*(g?1.6:1),V=[a+.02,.158+T*.035+L*.35,.122+T*.07+L*.25,.128+T*.02+L*.3,.2],U=[...g?[[E,.165+L,.15+L*.8,.155+L,1],[Ae(E,a,.45),.162+L*.75+T*.02,.14+L*.6+T*.035,.148+L*.7,.75]]:[[E,.163+L+T*.03,.128+L+T*.06,.132+L+T*.02,.35]],V,[x,(.138+T*.066)*C,.108+T*.105,.098+T*.01+I*.02,.05],[S,.158+T*.022,.118+T*.05-I*.01,.112+I*.055,0],[o-.045,.172,.092+T*.02,.112+I*.045,0],[o-.004,.148,.072,.092+I*.02,0],[o+.026,.082,.058,.07,0],[o+.045,.056,.05,.054,0]].map(([D,F,M,_,R])=>[D,F*y*(D>S-.01?d/(.158*y):1),M*y,_*y,R]),N=ns(U),k=[5+Math.floor(p()*3),8+Math.floor(p()*4),p()*9,p()*9],Y=D=>.55*Math.sin(k[0]*D+k[2])+.45*Math.sin(k[1]*D+k[3]+Math.sin(D)*1.3),W=[],O=(D,F,M=1)=>{N(F,W);let[_,R,H,z,Q]=W,[ne,Z]=[Math.sin(D),Math.cos(D)],$=.86,re=M*(1+Q*(n.garment==="dress"?.1:g?.07:.05)*Y(D));return[Math.sign(ne)*Math.abs(ne)**$*R*re,_+(g?Q*.012*Y(D+.4):0),Math.sign(Z)*Math.abs(Z)**$*(Z>0?H:z)*re-.006-I*.012*Oe(x,S,_)]},q=D=>{let[F,M]=[0,1];for(let _=0;_<18;_++)N((F+M)/2,W)[0]<D?F=(F+M)/2:M=(F+M)/2;return F},j=(D,F)=>{let M=D[1],_=Oe(Ae(a,o,.42),Ae(a,o,.75),M),R=Oe(a+.02,Ae(a,o,.36),M)-_,H=Oe(o-.005,o+.05,M)*.7,z=Oe(a+.07*r,a-.1*r,M)*(g?1:.8),Q=Oe(c+.1*r,c-.07*r,M),[ne,Z]=[Math.sin(F)**2,Math.cos(F)],$=Z>0?Z*Z:0,re=Z<0?Z*Z:0;return[[J.neck,H],[J.chest,_-H],[J.spine,R],[J.pelvis,Math.max(0,1-_-R)*(1-z)],[J.skirtF,z*$*(1-Q)],[J.skirtB,z*re*(1-Q)],[ue(F)?J.skirtL:J.skirtR,z*ne*(1-Q*.88)],[J.skirtF2,z*Q*($+(Z>0?ne*.88:0))],[J.skirtB2,z*Q*(re+(Z>0?0:ne*.88))]]},ue=D=>Math.sin(D)>=0,Me=(D,F)=>1-.2*Math.abs(Math.sin(D))**3*Oe(a-.1,a+.1,F)*Oe(o,S,F),Fe=U.length,K=ve.coat,ce=n.belt?[q(x-.022*r),q(x+.022*r)]:[2,2],me=D=>{if(!n.bands)return!1;let F=(D-E)/r;return F>.045&&F<.075||F>.095&&F<.16||F>.18&&F<.195},Ue=[];if(n.bands)for(let D of[.045,.075,.095,.16,.18,.195])Ue.push(q(E+D*r)-.002,q(E+D*r)+.002);if(n.piping)for(let D of[.018,.038])Ue.push(q(E+D*r)-.002,q(E+D*r)+.002);let we=Array.from({length:t.count(g?26:20,8)+1},(D,F,M)=>F/t.count(g?26:20,8)),He=[...new Set([...we,...v?Ue:[]])].filter(D=>D>=0&&D<=1).sort((D,F)=>D-F);t.net({cols:t.count(44,9),rows:He,at:(D,F)=>O(D,F),bind:j,rough:.0022*r,paint:(D,F,M)=>{let _=M[1],R=Me(D,_)*(.8+.2*Oe(E,E+.45*r,_))*(1-.3*St(Y(D))*Oe(a+.05,E,_));if(me(_-(g?.012*Y(D+.4):0)))return[ve.trim,R];let H=_-E-.012*Y(D+.4)*(g?1:0);return n.piping&&H>.018*r&&H<.038*r?[ve.trim,R]:[K,R]}});function St(D){return Tt(-D)}e>.15&&t.net({cols:t.count(28,8),rows:v?2:1,flip:!0,rough:0,at:(D,F)=>{let M=O(D,F*.16,.965);return F===0?O(D,0,1):M},bind:j,paint:(D,F)=>[ve.lining,.9-F*.5]});let ze=(D,F,M,_,R)=>t.patch(O,[M,_],[q(D),q(F)],{bind:j,...R});if((v||n.belt)&&n.belt&&t.net({cols:t.count(44,9),rows:[0,.2,.8,1],rough:0,bind:j,at:(D,F)=>O(D,Ae(ce[0],ce[1],F),F===0||F===1?.99:v?1.085:1.12),paint:w(n.garment==="dress"?ve.accent:ve.trim,.95)}),v){if(n.garment==="coat"||n.garment==="jacket"){ze(E+.006,o-.035*r,-.02,.16,{cols:2,rows:18,lift:.007,paint:w(ve.coat,1.06)});for(let D=0;D<(n.buttons?5:4);D++){let F=O(.085,q(Ae(a-.02,o-.07*r,D/(n.buttons?4:3))));t.ball([F[0],F[1],F[2]+.009],[.0095*r,.0095*r,.006],{cols:8,rows:5,rough:0,bind:()=>j(F,.05),paint:w(n.buttons?ve.metal:ve.trim,1.1)})}if(n.buttons)for(let D=0;D<5;D++){let F=O(-.42,q(Ae(a-.02,o-.07*r,D/4)));t.ball([F[0],F[1],F[2]+.006],[.0095*r,.0095*r,.006],{cols:8,rows:5,rough:0,bind:()=>j(F,-.4),paint:w(ve.metal,1.1)})}}if(n.pockets){for(let D of[1,-1]){let F=g?a-.1*r:a-.075*r;ze(F-.02*r,F+.095*r,D*.42,D*1,{lift:.009,paint:(M,_)=>[ve.coat,_>.8?.8:1.05],round:.12}),ze(F+.075*r,F+.1*r,D*.4,D*1.02,{lift:.013,rows:2,paint:w(ve.trim,1)})}g||ze(S-.06*r,S+.03*r,.45,.86,{lift:.008,paint:w(ve.coat,1.06)})}}if(n.apron){let D=g?Math.max(E+.1,a*.35):a*.56,F=g?O:(H,z)=>{let Q=Ae(D,o-.08*r,z),ne=O(H,q(Math.max(Q,E))),Z=Tt((a+.06-Q)/(a*.5));return[ne[0]*(1+Z*.06),Q,ne[2]+.012+Z*.012*(1+Math.sin(H*7))-Z*Z*.03]},M=(H,z)=>Ae(.52,1.18,Oe(.78,.66,z))*(H*2-1),_=t.count(16,4)+2,R=t.count(20,5)+2;if(t.net({cols:_,rows:R,open:!0,from:0,to:1,rough:.001,bind:(H,z,Q)=>j(H,M(z,Q)),at:(H,z)=>{let[Q,ne]=[Tt((H*_-1)/(_-2)),Tt((z*R-1)/(R-2))],Z=H===0||H===1||z===0||z===1,$=F(M(Q,ne),g?Ae(q(D),q(S+.02),ne):ne),re=Math.hypot($[0],$[2])||1,ae=Z?-.004:.012;return[$[0]+$[0]/re*ae,$[1],$[2]+$[2]/re*ae]},paint:(H,z)=>[ve.apron,(.9+.12*z)*(Math.abs(H-.5)>.47?.92:1)]}),v){g||t.net({cols:30,rows:[0,.3,.7,1],bind:j,at:(H,z)=>{let Q=O(H,q(x+(z-.5)*.028*r+.005),z===0||z===1?1:1.075);return[Q[0],Q[1],Q[2]+.004]},paint:w(ve.apron,.82)});for(let H of[1,-1])t.tube([0,.35,.7,1].map(z=>{let Q=Ae(o-.09*r,o+.03*r,z),ne=O(H*Ae(.5,1.7,z),q(Q));return[ne[0]*1.03,ne[1]+.006,ne[2]+.012*(1-z),.0085,.6]}),{cols:6,bind:qe(J.chest),paint:w(ve.apron,.85)})}}function qe(D){return()=>[[D,1]]}let nt=.062*y*(1+T*.25),he=n.garment==="dress";for(let D of[1,-1]){let[F,M,_]=D>0?[J.legL,J.shinL,J.footL]:[J.legR,J.shinR,J.footR],R=i.hx*D,H=$=>{let re=Oe(c+.05*r,c-.05*r,$[1]);return[[F,1-re],[M,re]]},z=he?.7:1;t.tube([[R,a-.01,0,nt*1.12],[R,Ae(a,c,.5),.004,nt*1.02*z],[R,c,.012,nt*.9*z],[R,Ae(c,l,.5),-.004,nt*.86*z],[R,l+.01,-.012,nt*(he?.6:.88)]],{cols:13,rows:t.count(12,5),bind:H,paint:($,re)=>[ve.legs,.72+.28*re-(re>.97?.3:0)],rough:.002});let Q=.95*Ae(1,r,.85),ne=ns([[-.062,.001,.034,.034],[-.05,.036,.075,.04],[0,.043,.094,.041],[.05,.045,.07,.043],[.1,.05,.055,.047],[.142,.038,.042,.036],[.155,2e-4,.002,.002]]),Z=[];t.net({cols:t.count(14,6),rows:t.count(13,5),bind:()=>[[_,1]],rough:.001,flip:!0,at:($,re)=>{ne(re,Z);let[ae,P]=[Math.sin($),Math.cos($)],ie=re>.4?.008*Oe(.4,1,re):0;return[R+ae*Z[1]*Q*(P<0?1.04:.95)+D*.012*Oe(.3,1,re),(P>0?Z[2]*P**.8*Q+.02:.02+P*.02)+ie,(Z[0]+.004)*Q]},paint:($,re,ae)=>[ve.shoe,ae[1]<.016?.55:.95+.12*mt(re,.85,.12)]}),t.tube([[R,l+.045*r,-.012,.045*Q],[R,l+.01,-.01,.043*Q],[R,.03,-.004,.036*Q]],{cols:11,rows:v?3:[0,1],bind:()=>[[_,1]],paint:w(ve.shoe,.9)})}let be=n.sleeves==="rolled",ge=n.sleeves==="wide"?1:n.garment==="cloak"?.7:0;for(let D of[1,-1]){let[F,M,_]=D>0?[J.armL,J.foreL,J.handL]:[J.armR,J.foreR,J.handR],[R,H,z]=[s[F],s[M],s[_]],Q=.05*y*(1+T*.12)*(n.shawl||n.garment==="cloak"?.86:1),ne=(fe,ye,Re)=>fe.map((Ze,pe)=>Ae(Ze,ye[pe],Re)),Z=fe=>{let ye=Oe(H[1]+.045*r,H[1]-.045*r,fe[1]);return[[F,1-ye],[M,ye]]},re=[[...[R[0]-D*.05*r,R[1]+.014*r,R[2]],.004],[R[0]-D*.026*r,R[1]-.004*r,R[2],Q*.86,1.2],[...ne(R,H,.13),Q*1.12,1.16],[...ne(R,H,.55),Q*1.04,1.08],[...H,Q*.96],...be?[[...ne(H,z,.1),Q*1.08]]:[[...ne(H,z,.5),Q*Ae(.92,1.1,ge),Ae(1,1.25,ge)],[...ne(H,z,.93),Q*Ae(.84,1.25,ge),Ae(1,1.6,ge)]]];t.tube(re,{cols:13,rows:t.count(18,6),bind:Z,rough:.002,paint:(fe,ye)=>[ve.coat,(.86+.16*Oe(0,.4,ye))*(Math.sin(fe)*D<-.3?.82:1)*(be&&ye>.93?1.12:1)]});let ae=re[re.length-1];if(v){let fe=be?ne(H,z,.02):ne(H,z,.78),ye=n.cuffs||n.piping||n.bands?ve.trim:ve.coat;(!ge||n.bands)&&t.tube([[...fe,ae[3]*.985],[...ne(fe,ae.slice(0,3),.1),ae[3]*1.1],[...ne(fe,ae.slice(0,3),.95),ae[3]*1.1],[...ne(fe,ae.slice(0,3),1.04),ae[3]*.9]].map(Re=>[...Re,ae[4]??1]),{cols:13,rows:[0,.33,.66,1],bind:Z,paint:w(be?ve.coat:ye,1.05),rough:8e-4}),t.tube([[...ae.slice(0,3),ae[3]*.98,ae[4]??1],[...ne(ae.slice(0,3),H,.06),ae[3]*.8,ae[4]??1],[...ne(ae.slice(0,3),H,.2),.002]],{cols:13,rows:3,bind:Z,paint:w(ve.lining,.8),rough:0,inside:!0})}t.tube([[...ne(H,z,be?.02:.6),.034*y*(be?1.05:1)],[...ne(H,z,.6),.032*y],[...z,.0235*y],[z[0],z[1]-.014,z[2]+.002,.024*y]],{cols:10,rows:v?4:[0,1],bind:qe(M),paint:w(ve.skin,.96)});let P=1*Ae(1,r,.75),ie=-D,de=[[z[0],z[1]+.012,z[2],.021*P,1.05],[z[0],z[1]-.024*P,z[2]+.004,.0205*P,1.75],[z[0]+ie*.002,z[1]-.06*P,z[2]+.008,.019*P,2.05],[z[0]+ie*.012*P,z[1]-.094*P,z[2]+.012,.0165*P,2],[z[0]+ie*.028*P,z[1]-.122*P,z[2]+.012,.0125*P,1.95],[z[0]+ie*.036*P,z[1]-.132*P,z[2]+.012,.003,1.6]];t.tube(de,{cols:14,rows:t.count(12,4),bind:qe(_),rough:8e-4,paint:(fe,ye)=>[ve.skin,1-.1*Oe(.5,1,ye)*(.5+.5*Math.cos(Math.cos(fe)*9)),.25*Oe(.6,1,ye)]}),v&&t.tube([[z[0]+ie*.004,z[1]-.018*P,z[2]+.02*P,.012*P],[z[0]+ie*.012*P,z[1]-.045*P,z[2]+.041*P,.0125*P],[z[0]+ie*.022*P,z[1]-.072*P,z[2]+.047*P,.01*P],[z[0]+ie*.026*P,z[1]-.082*P,z[2]+.046*P,.002]],{cols:8,rows:7,bind:qe(_),paint:w(ve.skin,.98),rough:5e-4})}let _e=[0,h+u*.98,.012*r],Ee=u*.76,Je=u*.86,Pe=qe(J.head),ot=n.child,it=(D,F,M=0,_=1)=>{let R=Math.sqrt(Math.max(0,1-Math.abs(F)**2.25)),H=Math.cos(D),z=Math.sin(D),Q=Math.atan2(z,H),ne=Ae(ot?.86:.74,1,Oe(-1,.05,F)),Z=z*Ee*R*ne,$=H*Je*R*(H>0?Ae(.93,1,Oe(-1,-.2,F)):Ae(.72,1.06,Oe(-.9,.2,F)));if(_&&H>0){let ae=mt(Q,0,.17)*(F<-.16?Oe(-.27,-.16,F):Oe(.3,-.16,F))*u*(ot?.13:.235),P=(mt(Q,.4,.2)+mt(Q,-.4,.2))*mt(F,.02,.12)*u*.014,ie=mt(Q,0,.75)*mt(F,.27,.09)*u*.045,de=mt(Q,0,.3)*(mt(F,-.43,.05)-.8*mt(F,-.5,.03)+mt(F,-.56,.05))*u*.028,fe=mt(Q,0,.4)*mt(F,-.8,.16)*u*.07,ye=(mt(Q,.72,.3)+mt(Q,-.72,.3))*mt(F,-.2,.2)*u*.03;$+=ae+ie+fe+de-P+ye*.6,Z+=Math.sign(z)*ye}let re=Math.hypot(Z/Ee,$/Je,F)||1;return[_e[0]+Z+Z/Ee/re*M,_e[1]+F*u+F/re*M,_e[2]+$+$/Je/re*M]},_t=D=>D-.6*Math.sin(D),G=(D,F=1)=>Array.from({length:D+1},(M,_)=>-Math.cos((.02+_/D*(1-.03))*Math.PI)*F);if(t.net({cols:t.count(48,9),rows:G(v?t.count(44,8):t.count(18,6)),rough:3e-4,bind:Pe,at:(D,F)=>it(_t(D),F),paint:(D,F)=>{let M=_t(D),_=Math.atan2(Math.sin(M),Math.cos(M)),R=(mt(_,.4,.17)+mt(_,-.4,.17))*mt(F,.075,.075),H=v?mt(_,0,.19)*mt(F,-.5,.03):0,z=(mt(_,.62,.28)+mt(_,-.62,.28))*mt(F,-.2,.17);return[ve.skin,1-R*.2-H*.4-.22*Oe(-.6,-1,F),z*.62+R*.3+.1+mt(_,0,.16)*mt(F,-.14,.1)*.5+H*.7]}}),v)for(let D of[1,-1]){t.tube([[.25,.035,.3],[.33,0,1],[.44,-.012,1.1],[.55,.012,1],[.62,.04,.3]].map(([M,_,R])=>[...it(D*M,_,3e-4),.0021*R*u/.13]),{cols:6,rows:10,bind:Pe,paint:w(ve.skin,.2),rough:0});let F=n.moustache||n.beard?1.7:1;(!n.glasses||F>1)&&t.tube([[.2,.235,.35],[.34,.275,1],[.52,.28,.9],[.68,.225,.25]].map(([M,_,R])=>[...it(D*M,_,5e-4),.0031*F*R*u/.13,1.2]),{cols:6,rows:9,bind:Pe,paint:w(ve.hair,.9),rough:0})}if(t.tube([[0,h+u*.5,-.004,.047*y],[0,o+.02,-.01,.05*y],[0,o-.03,-.012,.062*y]],{cols:14,rows:v?4:[0,1],bind:D=>[[J.neck,.6],[D[1]>o+.05?J.head:J.chest,.4]],paint:(D,F)=>[ve.skin,.72+.1*F]}),v&&!["bob","long"].includes(n.hair))for(let D of[1,-1]){let F=it(D*1.62,0,.004);t.ball(F,[u*.07,u*.2,u*.13],{cols:9,rows:7,turn:[.12,D*-.35,D*.12],bind:Pe,paint:(M,_)=>[ve.skin,.9,.5],rough:4e-4}),n.earrings&&t.ball([F[0]+D*.006,F[1]-u*.33,F[2]+.002],[.011,.017,.007],{cols:8,rows:6,bind:Pe,paint:w(ve.trim,1.15),rough:0})}let zt=(D,F,M,{rows:_=36,cols:R=56,paint:H,bind:z=Pe,low:Q=-1,move:ne,rough:Z=.0018}={})=>{let $=t.count(_,8),re=ae=>v?ae-.42*Math.sin(ae):ae;t.net({cols:t.count(R,9),rows:G($).map(ae=>Math.max(Q,ae)),rough:Z*(v?1:.5),bind:z,at:(ae,P)=>{ae=re(ae);let ie=Math.atan2(Math.sin(ae),Math.cos(ae)),de=D(ie,P),fe=it(ae,P,Ae(-.018,typeof F=="function"?F(ie,P):F,de),0);return ne?ne(fe,ie,P):fe},paint:H?(ae,P)=>(ae=re(ae),H(Math.atan2(Math.sin(ae),Math.cos(ae)),P)):(ae,P)=>[M,.86+.16*Oe(-.2,.9,P)+.06*Math.sin(ae*13)]})},ct=(D,F)=>{let M=Math.sin(D)*Math.sqrt(Math.max(0,1-F*F));return Math.abs(M)<.035?-1.6:Math.sin(Math.abs(M)*34+F*2)},Lt=(D,F=11)=>.0026*Math.sin(D*F+1.3*Math.sin(D*3))*(v?1:0);if(n.hair!=="none"||n.head==="none"){let D=n.hair==="none"?"short":n.hair,F=["cap","flat","beanie","hat","toque"].includes(n.head)?.55:1;if(D==="short"&&zt((M,_)=>{let R=Math.abs(M),H=R<.95?.44+.1*Math.sin(M*1.5+.6):R<1.42?Ae(.42,-.16,Oe(.95,1.3,R)):R<1.85?.2:Ae(0,-.62,Oe(1.85,2.3,R));return Oe(H-.05,H+.09,_)},(M,_)=>u*F*(.11+.12*Oe(.2,.8,_)+.1*mt(M,.45,.9)*mt(_,.66,.26))+(v?.0042*Math.sin(M*7+_*6)*Oe(.98,.7,_)*Oe(.1,.5,_+Math.abs(M)*.3):0),ve.hair,{rows:42,move:(M,_,R)=>[M[0]+.01*Oe(.3,1,R),M[1],M[2]],paint:(M,_)=>[ve.hair,.88+.1*Oe(0,.9,_)+.12*Math.sin(M*7+_*6)*Oe(.98,.7,_)]}),D==="bob"||D==="long"){let M=D==="bob"?-.72:-1;zt((_,R)=>{let H=Math.abs(_),z=H<.78?.36:Ae(.36,-1.2,Oe(.78,.98,H));return Oe(z-.03,z+.07,R)},(_,R)=>u*(F*.12+.1*Oe(.5,-.5,R)+.05)+Lt(_,14),ve.hair,{rows:40,low:M,move:(_,R,H)=>{let z=Oe(.55,.95,Math.abs(R)),Q=Oe(0,-1,H)*z,ne=D==="bob"?.02:.85,Z=Math.sqrt(Math.max(.02,1-Math.min(0,H)**2)),$=Ae(1,Tt(.95/Z,1,D==="bob"?2.4:2.1),Q);return[_[0]*$,_[1]-Q*u*ne,(_[2]-_e[2])*$+_e[2]-Q*(D==="bob"?0:.012)]},paint:(_,R)=>[ve.hair,.9+.3*mt(R,.42,.13)+.08*Math.sin(_*14)-(R<-.93?.4:0)]})}D==="bun"&&(zt((M,_)=>{let R=Math.abs(M),H=R<1.25?Ae(.5,.2,Oe(0,1.2,R)):Ae(.1,-.5,Oe(1.25,2.2,R));return Oe(H-.05,H+.1,_)},(M,_)=>u*(.1+.05*mt(_,.55,.3))*F+(v?.003*ct(M,_):0),ve.hair,{rows:44,rough:8e-4,paint:(M,_)=>[ve.hair,.9+.09*ct(M,_)]}),t.ball([0,_e[1]+u*.62,_e[2]-Je*1.12],[u*.42,u*.38,u*.36],{cols:14,rows:9,turn:[.5,0,0],bind:Pe,paint:(M,_)=>[ve.hair,.9+.12*Math.sin(M*3+_*9)]}),v&&t.tube([[-.05*r,_e[1]+u*.8,_e[2]-Je*1.2,.002],[-.045*r,_e[1]+u*.78,_e[2]-Je*1.2,.004],[.06*r,_e[1]+u*.45,_e[2]-Je*1.12,.0035],[.066*r,_e[1]+u*.43,_e[2]-Je*1.12,.002]],{cols:6,rows:5,bind:Pe,paint:w(ve.trim,1),rough:0})),D==="curls"&&zt((M,_)=>{let R=Math.abs(M),H=R<.9?.42:Ae(.42,-.55,Oe(.9,1.3,R));return Oe(H-.06,H+.12,_)},(M,_)=>u*(F<1?.03+.3*Oe(.3,.05,_):1)*(.42+.05*Math.sin(M*7+_*5)+.05*Math.sin(_*13-M*4)),ve.hair,{rough:.006})}if(n.beard){let D=n.beard;zt((F,M)=>{let _=Math.abs(F),R=_<.36?-.4+.1*Oe(0,.36,_):Ae(-.3,.18,Oe(.36,1.3,_)),H=mt(F,0,.17)*mt(M,-.5,.045);return Oe(R+.06,R-.08,M)*Oe(1.62,1.42,_)*(1-H*.9)},(F,M)=>u*(.1+.3*D*mt(M,-.75,.4))+Lt(F,17),ve.hair,{rows:40,move:(F,M,_)=>{let R=Oe(-.4,-1,_)*Oe(1.4,.5,Math.abs(M));return[F[0]*(1+.1*R),F[1]-R*u*.5*D,F[2]+R*u*.1]},paint:(F,M)=>[ve.hair,.94+.09*Math.sin(F*17+M*4)]})}if(n.moustache||n.beard)for(let D of[1,-1]){let F=n.moustache?1.15:1;t.tube([[.02,-.335,.03,.035],[.2,-.36,.07,.085],[.42,-.42,.055,.06],[.6*F,-.42+(n.moustache?.03:-.05),.04,.012]].map(([M,_,R,H])=>[...it(M*D,_,R*u),H*u*F]),{cols:8,rows:t.count(8,3),bind:Pe,paint:w(ve.hair,n.beard?1.04:1),rough:8e-4})}if(n.roll&&v){let[D,F]=[it(1.45,.2,.008),it(2,.24,.02)].map(([R,H,z])=>[-R,H,z]),[M,_]=[D.map((R,H)=>R+(D[H]-F[H])*.62),D.map((R,H)=>R+(D[H]-F[H])*.84)];t.tube([[...F,.0045],[...D,.0045],[...M,.0045]],{cols:6,rows:3,bind:Pe,paint:w(ve.trim,2.1),rough:0}),t.tube([[...M,.0045],[..._,8e-4]],{cols:6,rows:2,bind:Pe,paint:(R,H)=>[H>.9?ve.lining:ve.paper,1],rough:0})}if(n.glasses)for(let D of[1,-1]){if(!v)break;let F=it(D*.42,.06,.018),[M,_]=[u*.235,D*.24];t.tube(Array.from({length:13},(H,z)=>{let Q=z/12*rn,ne=Math.cos(Q)*M;return[F[0]+ne*Math.cos(_),F[1]+Math.sin(Q)*M*.96,F[2]-ne*Math.sin(_)+.004,.0034]}),{cols:6,rows:26,bind:Pe,paint:w(ve.metal),rough:0});let R=[F[0]+D*M*Math.cos(_),F[1]+.008,F[2]-M*Math.abs(Math.sin(_))];t.tube([[...R,.003],[D*(Ee+.008),_e[1]+.012,_e[2]+.02,.003],[D*(Ee+.004),_e[1]+.005,_e[2]-.03,.002]],{cols:5,rows:4,bind:Pe,paint:w(ve.metal),rough:0}),D>0&&t.tube([[-.016,F[1]+.006,F[2]+.004,.003],[0,F[1]+.012,F[2]+.01,.003],[.016,F[1]+.006,F[2]+.004,.003]],{cols:5,rows:4,bind:Pe,paint:w(ve.metal),rough:0})}let Te=(D,F,M)=>{let[_,R]=[D[1]-_e[1],D[2]-_e[2]];return[D[0]+M*_,D[1]-F*R-M*D[0],D[2]+F*_]},Rt=(D,{cols:F=30,slot:M,bind:_=Pe,turn:R=[0,0],squash:H=[1,1],paint:z,wave:Q=()=>0,rows:ne})=>{let Z=ns(D.map(([re,ae,P=0])=>[re,ae,P])),$=[];t.net({cols:t.count(F,7),rows:ne??t.count(D.length*3.2,D.length),bind:_,rough:.0014,at:(re,ae)=>{Z(ae,$);let P=1+Q(re,ae);return Te([Math.sin(re)*$[1]*u*H[0]*P,_e[1]+$[0]*u,_e[2]+Math.cos(re)*$[1]*u*H[1]*P+$[2]*u],...R)},paint:z??((re,ae)=>[M,.86+.2*ae])})};if(n.head==="flat"){Rt([[.34,.86],[.46,1,.02],[.72,1.07,.05],[.98,.86,.04],[1.08,.4,0],[1.09,.02,0]],{slot:ve.accent,squash:[.96,1.14],turn:[-.04,.04],paint:(F,M)=>[ve.accent,.78+.26*M+.05*Math.sin(F*8)]});let D=t.count(14,5);for(let F of[0,1])t.net({cols:D,rows:t.count(4,2),open:!0,from:-.95,to:.95,flip:!F,rough:6e-4,bind:Pe,at:(M,_)=>[Math.sin(M)*u*.95,_e[1]+u*(.52-_*.16-F*.05),_e[2]+Math.cos(M)*u*(1+_*.4*Math.cos(M))],paint:w(ve.accent,F?.45:.9)})}if(n.head==="cap"){Rt([[.34,.84],[.41,.91],[.66,.95],[.7,.97]],{slot:ve.trim,squash:[.97,1.12],turn:[-.12,0],rows:4,paint:(F,M)=>[ve.trim,.95]}),Rt([[.64,.93],[.75,1.05],[.98,1.25],[1.09,1.19],[1.17,.7],[1.18,.02]],{slot:ve.accent,squash:[.97,1.08],turn:[-.12,.03],paint:(F,M)=>[ve.accent,.72+.4*M]});let D=t.count(16,6);for(let F of e>.15?[0,1]:[0])t.net({cols:D,rows:t.count(5,2),open:!0,from:-1.05,to:1.05,flip:!F,rough:6e-4,bind:Pe,at:(M,_)=>{let R=.92+_*.52*Math.cos(M*.9)**.7;return Te([Math.sin(M)*u*.95*(.92+_*.1),_e[1]+u*(.42-_*.17-(1-Math.cos(M))*.05-F*.035),_e[2]+Math.cos(M)*u*R*1.1],-.12,0)},paint:w(ve.lining,F?.6:1.5)});v&&t.ball(Te([0,_e[1]+u*.86,_e[2]+u*1.2],-.12,0),[u*.13,u*.13,u*.05],{cols:10,rows:6,bind:Pe,paint:w(ve.metal,1.1),rough:0})}if(n.head==="toque"&&(Rt([[.3,.82],[.36,.93],[.74,.96],[.8,.9]],{slot:ve.accent,squash:[.95,1.12],turn:[-.14,.05],paint:(D,F)=>[ve.accent,.92]}),Rt([[.74,.9],[.86,1.12],[1.12,1.34],[1.42,1.22],[1.6,.72],[1.62,.02]],{slot:ve.accent,squash:[.97,1.06],turn:[-.2,.12],wave:(D,F)=>.05*Math.sin(D*9)*mt(F,.35,.35),paint:(D,F)=>[ve.accent,.78+.26*F+.07*Math.sin(D*9)]})),n.head==="beanie"&&(Rt([[.18,.84],[.22,.98],[.5,1],[.55,.92]],{slot:ve.accent,squash:[.92,1.06],turn:[-.1,0],wave:D=>.012*Math.sin(D*24),paint:D=>[ve.accent,.85+.1*Math.sin(D*24)]}),Rt([[.5,.94],[.8,.9],[1.14,.62],[1.3,.2],[1.32,.02]],{slot:ve.accent,squash:[.92,1.06],turn:[-.1,0],wave:D=>.012*Math.sin(D*16)}),t.ball([0,_e[1]+u*1.36,_e[2]-.016],[u*.22,u*.2,u*.22],{cols:9,rows:6,bind:Pe,paint:w(ve.trim),rough:.004})),n.head==="hat"){let D=(F,M)=>M<.4?.03*Math.sin(F*2+1):0;Rt([[.36,.86],[.3,1.1],[.27,1.55],[.31,1.56],[.4,1.1],[.5,.9],[.62,.88],[1.05,.8],[1.18,.6],[1.12,.02]],{slot:ve.accent,squash:[.95,1.08],turn:[-.14,.05],wave:D,paint:(F,M)=>M>.5&&M<.66?[ve.trim,.9]:[ve.accent,M<.2?.55:.95]})}if(n.collar&&v&&t.net({cols:34,rows:7,open:!0,from:.3,to:rn-.3,rough:8e-4,bind:D=>[[J.chest,.7],[J.neck,.3]],at:(D,F)=>{let M=Math.min(D,rn-D),_=mt(M,.42,.28),R=Math.sin(F*Math.PI*.5),H=Math.sin(F*Math.PI)*.034*r;return[Math.sin(D)*(.06+R*.044)*y*1.02,o+.026*r+H-F*F*(.032+.045*_)*r,Math.cos(D)*(.056+R*(.032+.036*_))*y+.004]},paint:(D,F)=>[n.piping?ve.trim:ve.coat,.85+.22*F]}),n.scarf){let D=t.count(12,5),F=(Q,ne,Z,$,re)=>t.net({cols:t.count(36,8),rows:D,rough:.0025,bind:ae=>[[J.neck,.45],[J.chest,.4],[J.head,.15]],at:(ae,P)=>{let ie=P*rn,de=$*(1+.1*Math.sin(ae*5+re)+.08*Math.sin(ie*3+ae*4));return[Math.sin(ae)*(ne+Math.cos(ie)*de)*1.05,Z+Math.sin(ie)*de*1.15+.012*r*Math.sin(ae*2+re)-.012*r*Math.cos(ae),Math.cos(ae)*(ne+Math.cos(ie)*de)*1.02-.004]},paint:(ae,P)=>[ve.accent,.84+.14*Math.cos(P*rn)+.08*Math.sin(ae*5+re+P*12)]});F(0,.084*r,o+.02*r,.04*r,0),F(1,.074*r,o+.07*r,.034*r,2.2);let[M,_,R]=s[J.tail],H=.4*r,z=.42;t.tube([[M-.01,_+.02,R-.02,.012*r,z],[M,_-.01,R+.004,.036*r,.62],[M+.006,_-H*.4,R+.03*r,.046*r,z],[M+.01,_-H*.8,R+.028*r,.05*r,z*.8],[M+.01,_-H*.99,R+.026*r,.05*r,z*.7],[M+.01,_-H,R+.026*r,.004*r,z]],{cols:12,rows:t.count(16,6),bind:Q=>{let ne=Oe(_-.12*r,_-.24*r,Q[1]);return[[J.tail,1-ne],[J.tail2,ne]]},shape:(Q,ne)=>1+.07*Math.sin(Q*4+ne*3),paint:(Q,ne)=>v&&(ne>.74&&ne<.79||ne>.84&&ne<.89)?[ve.paper,.98]:[ve.accent,.86+.14*ne]})}if(n.shawl){let D=[],F=ns([[o+.075*r,.066,.06,.075],[o+.03*r,.1,.086,.1],[o+.012*r,.196,.112,.138],[o-.05*r,.25,.142,.168],[Ae(o,a,.4),.262,.162,.185],[Ae(o,a,.64),.272,.172,.19],[Ae(o,a,.655),.262,.165,.18]].map(([M,..._])=>[M,..._.map(R=>R*y)]));if(t.net({cols:t.count(48,10),rows:t.count(24,7),flip:!0,rough:.0025,at:(M,_)=>{F(_,D);let[R,H]=[Math.sin(M),Math.cos(M)],z=Oe(.3,1,_),Q=z*(.24*r*Math.max(0,-H)**5+.13*r*mt(Math.atan2(R,H),.16,.34)-.05*r*Math.abs(R)),ne=1+z*.04*Math.sin(M*8+_*2)+.03*mt(Math.atan2(R,H)+_*.3,.2,.2);return[R*D[1]*ne,D[0]-Q,H*(H>0?D[2]:D[3])*ne-.012-I*.02*(1-z*.6)]},bind:(M,_)=>{let R=Oe(Ae(a,o,.3),Ae(a,o,.66),M[1]),H=Oe(.35,.8,Math.abs(Math.sin(_)))*Oe(o+.03,o-.07,M[1])*.9;return[[J.chest,R*(1-H)],[J.spine,(1-R)*(1-H)],[ue(_)?J.armL:J.armR,H]]},paint:(M,_)=>{let R=v&&(_>.72&&_<.77||_>.81&&_<.9),H=Math.sin(M*24)>0;return R&&(_<.8||H)?[ve.trim,.97]:[ve.accent,.8+.2*Oe(0,.5,_)+.05*Math.sin(M*8+_*2)]}}),v)for(let M=0;M<44;M++){let _=M/44*rn,R=Math.cos(_);F(.97,D);let H=.24*r*Math.max(0,-R)**5+.13*r*mt(Math.atan2(Math.sin(_),R),.16,.34)-.05*r*Math.abs(Math.sin(_)),z=[Math.sin(_)*D[1]*.985,D[0]-H,R*(R>0?D[2]:D[3])*.985-.014],Q=Oe(.35,.8,Math.abs(Math.sin(_)))*.9;t.tube([[...z,.0055],[z[0]*1.01,z[1]-.022*r,z[2]*1.01,.005],[z[0]*1.015,z[1]-.045*r,z[2]*1.015,.002]],{cols:4,rows:2,rough:0,bind:()=>[[J.spine,1-Q],[ue(_)?J.armL:J.armR,Q]],paint:w(ve.accent,.75)})}}if(n.garment==="cloak"){let D=[],F=ns([[o+.05*r,.07,.066,.08],[o-.01*r,.15,.1,.12],[o-.08*r,.225,.13,.16],[x,.255,.165,.19],[Ae(a,x,.1),.275,.185,.215],[Ae(a,x,.07),.262,.175,.2]].map(([M,..._])=>[M,..._.map(R=>R*y)]));t.net({cols:t.count(40,9),rows:t.count(16,6),flip:!0,rough:.002,at:(M,_)=>{F(_,D);let R=1+.05*Oe(.3,1,_)*Math.sin(M*7+1);return[Math.sin(M)*D[1]*R,D[0],Math.cos(M)*(Math.cos(M)>0?D[2]:D[3])*R-.008]},bind:(M,_)=>{let R=Oe(Ae(a,o,.3),Ae(a,o,.7),M[1]),H=Math.sin(_)**2*Oe(o,o-.12,M[1])*.45;return[[J.chest,R*(1-H)],[J.spine,(1-R)*(1-H)],[ue(_)?J.armL:J.armR,H]]},paint:(M,_)=>[ve.coat,1.06-.12*_+.05*Math.sin(M*7+1)]})}if(n.satchel){let D=(.19+n.flare*.5)*y,F=a-.03*r,M=R=>[[J.pelvis,.75],[J.skirtL,.25]],_=(R,H,z,Q,ne,Z,$,re,ae=.35)=>t.net({cols:t.count(20,8),rows:t.count(8,4),rough:.001,bind:M,at:(P,ie)=>{let de=ie*Math.PI,[fe,ye]=[Math.sin(P),Math.cos(P)],Re=Math.sin(de)**ae,Ze=pe=>Math.sign(pe)*Math.abs(pe)**.4;return[R+Ze(fe)*Q*Re,H-Ze(Math.cos(de))*ne,z+Ze(ye)*Z*Re]},paint:w($,re)});_(D+.02*r,F-.03*r,.01,.036*r,.09*r,.12*r,ve.wood,.88),_(D+.032*r,F+.012*r,.01,.034*r,.052*r,.127*r,ve.wood,1.08),v&&t.ball([D+.068*r,F-.03*r,.01],[.006,.014,.011],{cols:8,rows:5,bind:M,paint:w(ve.trim,2.2),rough:0});for(let[R,H,z]of[[1.25,-.75,1],[1.9,3.85,-1]]){let Q=Array.from({length:9},(ne,Z)=>{let $=Z/8,re=Ae(F+.05*r,o+.012*r,$),ae=O(Ae(R,H,$),q(re),1.05);return[ae[0]+($<.15?.012:0),ae[1]+.008*$,ae[2]+z*.004,.0125*r,.35]});t.tube(Q,{cols:6,rows:t.count(20,8),rough:0,bind:ne=>j(ne,0).filter(([Z])=>![J.neck,J.skirtF,J.skirtF2].includes(Z)).concat([[J.chest,.01]]),paint:w(ve.wood,.8)})}}if(n.roll){let D=d+.022*r,F=o-.155*r,M=R=>[D+.02*R,F+R*.1,R-.02],_=()=>[[J.chest,1]];t.tube([[...M(-.27),.03*r],[...M(-.26),.034*r],[...M(0),.0335*r],[...M(.33),.034*r],[...M(.34),.031*r]],{cols:18,rows:t.count(10,4),bind:_,rough:8e-4,paint:(R,H)=>[ve.paper,.92+.08*Math.cos(R*1+1)]});for(let[R,H]of[[.34,-.05],[-.27,.05]])t.tube([[...M(R),.031*r],[...M(R+H*.1),.022*r],[...M(R+H),.012*r],[...M(R+H*1.1),.001]],{cols:14,rows:4,bind:_,rough:0,paint:(z,Q)=>[Q>.5?ve.lining:ve.paper,Q>.3?.55:.8]});if(v)for(let R of[-.12,.2])t.tube([[...M(R),.034*r],[...M(R+.004),.037*r],[...M(R+.012),.037*r],[...M(R+.016),.034*r]],{cols:16,rows:3,bind:_,rough:0,paint:w(ve.trim,1.1)})}if(n.cup){let D=qe(J.tool),F=ns([[-.045,.024],[-.043,.036],[0,.0395],[.045,.043],[.048,.041],[.044,.038],[.02,.036],[.018,.001]]),M=[];t.net({cols:t.count(20,8),rows:t.count(20,7),bind:D,rough:4e-4,at:(_,R)=>(F(R,M),[Math.sin(_)*M[1],M[0],Math.cos(_)*M[1]]),paint:(_,R)=>R>.86?[ve.wood,.7]:R>.45&&R<.72?[ve.accent,.95]:[ve.paper,1]}),t.tube([[.036,.028,0,.0055],[.066,.022,0,.0055],[.07,-.008,0,.0055],[.036,-.024,0,.0055]],{cols:6,rows:9,bind:D,paint:w(ve.paper),rough:0})}if(n.stick){let D=a*.93,F=qe(J.tool);t.tube([[0,.012,.07,.006],[0,.03,.05,.0135],[0,.036,0,.0145],[0,.022,-.035,.0135],[0,-.05,-.034,.012],[.004,-D*.5,-.01,.0115],[0,-D+.02,0,.01],[0,-D,0,.007]],{cols:8,rows:t.count(24,8),bind:F,paint:(M,_)=>[_>.96?ve.lining:ve.wood,1-.1*Math.sin(_*40)],rough:.0014})}{let D=n.child?.8:1,F=qe(J.lamp),M=t.points.length/3,_=(R,H,z=16)=>{let Q=ns(R),ne=[];t.net({cols:t.count(z,6),rows:t.count(R.length*2.4,R.length-1),bind:F,rough:4e-4,at:(Z,$)=>(Q($,ne),[Math.sin(Z)*ne[1]*D,ne[0]*D,Math.cos(Z)*ne[1]*D]),paint:H})};if(v&&t.tube([[-.036,-.082,0,.0035],[-.04,-.05,0,.0035],[-.022,-.012,0,.0038],[0,-.001,0,.0042],[.022,-.012,0,.0038],[.04,-.05,0,.0035],[.036,-.082,0,.0035]].map(R=>R.map(H=>H*D)),{cols:6,rows:18,bind:F,paint:w(ve.metal,.9),rough:0}),_([[-.108,.058],[-.104,.062],[-.092,.045],[-.074,.02],[-.062,.017],[-.058,.001]],(R,H)=>[ve.metal,.75+.5*H]),_([[-.228,.04],[-.205,.05],[-.165,.054],[-.125,.05],[-.106,.042]],()=>[ve.glass,1]),_([[-.262,.001],[-.26,.052],[-.248,.057],[-.232,.052],[-.226,.042]],(R,H)=>[ve.metal,.6+.4*H]),v)for(let R=0;R<4;R++){let H=R/4*rn+.78;t.tube([[-.104,.054],[-.165,.0575],[-.236,.05]].map(([z,Q])=>[Math.sin(H)*Q*D,z*D,Math.cos(H)*Q*D,.0032*D]),{cols:5,rows:4,bind:F,paint:w(ve.metal,.8),rough:0})}t.lampFrom=M}return{clay:t,J:i,stick:a*.93}}var da=new et("#ffb45c"),tb=`
uniform float uWrap, uRim, uCarve, uGrain, uLampLight, uLampSelf;
uniform vec3 uRimTint, uLampColor;
varying vec3 vRest; varying vec2 vWear; varying vec3 vLampAt; varying float vLampOn; varying float vSeed;
float pHash(vec3 p){ p = fract(p * vec3(.1031, .1030, .0973)); p += dot(p, p.yxz + 33.33); return fract((p.x + p.y) * p.z); }
float pNoise(vec3 p){ vec3 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f);
  return mix(mix(mix(pHash(i), pHash(i + vec3(1,0,0)), f.x), mix(pHash(i + vec3(0,1,0)), pHash(i + vec3(1,1,0)), f.x), f.y),
             mix(mix(pHash(i + vec3(0,0,1)), pHash(i + vec3(1,0,1)), f.x), mix(pHash(i + vec3(0,1,1)), pHash(i + vec3(1,1,1)), f.x), f.y), f.z); }
vec3 pSoft(vec3 n, vec3 l, vec3 v, vec3 light, vec3 paint) {
  float ndl = dot(n, l);
  float w = clamp((ndl + uWrap) / (1. + uWrap), 0., 1.);
  vec3 lit = light * w * mix(w, 1., .45);
  // Light that comes round the edge from behind, warmer than it came.
  float edge = pow(1. - clamp(dot(n, v), 0., 1.), 2.);
  float behind = clamp(.55 - .75 * dot(v, l), 0., 1.);
  float round = smoothstep(-.35, .35, ndl);
  return lit * paint + light * uRimTint * mix(paint, vec3(1.), .4) * edge * behind * round * uRim;
}
`,_m=n=>n.replace("float dotNL = saturate( dot( geometryNormal, directLight.direction ) );",`float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 softLight = pSoft( geometryNormal, directLight.direction, geometryViewDir, directLight.color, vec3( 1.0 ) );`).replace("reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );","reflectedLight.directDiffuse += pSoft( geometryNormal, directLight.direction, geometryViewDir, directLight.color, material.diffuseContribution ) * RECIPROCAL_PI;").replace("reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );","reflectedLight.directDiffuse += pSoft( geometryNormal, directLight.direction, geometryViewDir, directLight.color, material.diffuseColor ) * RECIPROCAL_PI;").replace(`
	vec3 softLight = pSoft( geometryNormal, directLight.direction, geometryViewDir, directLight.color, vec3( 1.0 ) );`,"");function fa(n,{rim:e=2.6,wrap:t=.38,carve:i=.42,grain:s=1,rimTint:r="#ffd9ae",person:a=!1,crowd:o}={}){let c={uWrap:{value:t},uRim:{value:e},uCarve:{value:i},uGrain:{value:s},uRimTint:{value:new et(r)},uLampLight:{value:0},uLampSelf:{value:1},uLampColor:{value:da.clone()},uLampAt:{value:new B},...o?.uniforms};n.userData.dress={rim:c.uRim,wrap:c.uWrap,carve:c.uCarve,grain:c.uGrain,rimTint:c.uRimTint,lampLight:c.uLampLight,lampSelf:c.uLampSelf,lampAt:c.uLampAt,lampColor:c.uLampColor};let l=o?o.isRough?"rough":"crowd":a?"person":"thing";return n.customProgramCacheKey=()=>`people-${l}`,n.onBeforeCompile=h=>{Object.assign(h.uniforms,c);let u=`varying vec3 vRest; varying vec2 vWear; varying vec3 vLampAt; varying float vLampOn; varying float vSeed;
uniform vec3 uLampAt; uniform float uLampLight;
`;o?h.vertexShader=h.vertexShader.replace("#include <common>",`#include <common>
${u}${o.pars}`).replace("#include <beginnormal_vertex>",o.normal).replace("#include <begin_vertex>",o.position).replace("#include <color_vertex>",""):h.vertexShader=h.vertexShader.replace("#include <common>",`#include <common>
${u}${a?`attribute vec2 wear;
`:""}`).replace("#include <begin_vertex>",`#include <begin_vertex>
vRest = position; vWear = ${a?"wear":"vec2(0.)"}; vLampOn = uLampLight; vSeed = 0.; vLampAt = (viewMatrix * vec4(uLampAt, 1.)).xyz;`),o&&(h.vertexShader=h.vertexShader.replace("#include <common>",`#define USE_COLOR
${o.isRough?`#define ROUGH
`:""}#include <common>`)),h.fragmentShader=`${o?`#define USE_COLOR
`:""}${o?.isRough?`#define ROUGH
`:""}${h.fragmentShader}`.replace("#include <common>",`#include <common>
${tb}`).replace("#include <lights_physical_pars_fragment>",_m(rt.lights_physical_pars_fragment)).replace("#include <lights_lambert_pars_fragment>",_m(rt.lights_lambert_pars_fragment)).replace("#include <color_fragment>",`#include <color_fragment>
        { float far = length(fwidth(vRest));
          float broad = pNoise(vRest * 9. + vSeed * 31.) - .5;
          #ifdef ROUGH
          float fine = 0., speck = 0.;
          #else
          float fine = (pNoise(vRest * vec3(150., 16., 150.) + vSeed * 7.) - .5) * smoothstep(.012, .002, far);
          float speck = (pNoise(vRest * 420.) - .5) * smoothstep(.004, .0008, far);
          #endif
          diffuseColor.rgb *= 1. + uGrain * (broad * .22 + fine * .2 + speck * .12);
          diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(1.12, .98, .84), clamp(.5 + broad * 1.6, 0., 1.) * uGrain * .7);
          diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(1.22, .78, .7), vWear.y); }`).replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
        { vec3 cut = normalize(cross(dFdx(vViewPosition), dFdy(vViewPosition))); if (dot(cut, normal) > .2) normal = normalize(mix(normal, cut, uCarve)); }`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
        { float face = clamp(dot(normal, normalize(vViewPosition)), 0., 1.);
          float hot = pow(face, 2.2);
          totalEmissiveRadiance += vWear.x * vLampOn * mix(uLampColor * vec3(1., .62, .35) * 1.5, vec3(1., .86, .56) * 4.6, hot); }`).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
        reflectedLight.indirectDiffuse += irradiance * uRimTint * mix(diffuseColor.rgb, vec3(1.), .3) * pow(1. - clamp(dot(normal, normalize(vViewPosition)), 0., 1.), 2.6) * .16 * uRim * RECIPROCAL_PI;
        if (vLampOn > .001) { vec3 toLamp = vLampAt + vViewPosition; float d2 = dot(toLamp, toLamp); vec3 l = toLamp / sqrt(d2 + 1e-5);
          reflectedLight.directDiffuse += (1. - vWear.x) * uLampSelf * pSoft(normal, l, normalize(vViewPosition), uLampColor * vLampOn * 1.5 / (.24 + d2 * 2.), diffuseColor.rgb) * RECIPROCAL_PI; }`)},n}var lr;function wm(){if(lr)return lr;let n=64,e=new Uint8Array(n*n*4);for(let t=0;t<n*n;t++){let i=Math.hypot(t%n-31.5,Math.floor(t/n)-31.5)/31.5,s=Tt(1-i);e.set([255,255,255,255*Tt(s**3.2*.75+s**14)],t*4)}return lr=new Ii(e,n,n),lr.magFilter=lr.minFilter=un,lr.needsUpdate=!0,lr}var oe=Object.fromEntries("hx hy hz pp py pr sp sy sr np ny nr Lx Ly Lz Ls Lt Lb Rx Ry Rz Rs Rt Rb fLx fLy fLz fLp fLt fRx fRy fRz fRp fRt tip breath".split(" ").map((n,e)=>[n,e])),ua=Object.keys(oe).length,nb=Array.from({length:ua},(n,e)=>e>=oe.Lx&&e<=oe.Rb||e>=oe.np&&e<=oe.nr?1:e>=oe.sp&&e<=oe.sr?.6:0),dt=(n,e=1,t=0)=>Math.sin(n*e+t),zi=(n,e)=>(dt(n,.61,e)+dt(n,.37,e*2.3)+dt(n,.173,e*1.7))/2.2,On=(n,e,t,i,s,r=0,a=0,o=0)=>{let c=e>0?oe.Lx:oe.Rx;n[c]=t,n[c+1]=i,n[c+2]=s,n[c+3]=r,n[c+4]=a,n[c+5]=o},Rs=(n,e,t,i,s,r=0,a=0)=>{let o=e>0?oe.fLx:oe.fRx;n[o]=t,n[o+1]=i,n[o+2]=s,n[o+3]=r,n[o+4]=a},kd=(n,e,t,...i)=>{let s=t>0?oe.Lx:oe.Rx,r=1-e.busy(t);for(let a=0;a<6;a++)n[s+a]=Ae(n[s+a],i[a]??0,r)};function vm(n,e,t){let{one:i}=e;i.roll&&On(n,1,.2,-.62,.34,.5,.1,0),i.cup&&On(n,-1,-.12,-.42+.012*dt(t,.9),.55,-.15,.35,-.15),i.stick&&On(n,-1,.16,-.72,.46,.1,.4,-.3);let s=e.lampK;if(s>.001){let r=i.lampHand>0?oe.Rx:oe.Lx,a=[.16+e.J.wide,-.82+e.J.wide*.2,.38,0,.5,0];for(let o=0;o<6;o++)n[r+o]=Ae(n[r+o],a[o],s)}for(let r of[1,-1]){let a=r>0?e.holdL:e.holdR;if(a<.001)continue;let o=r>0?oe.Lx:oe.Rx,c=e.holdBoth>.5?[-.22,-.5,.52,.1,.9,0]:[.02,-.48,.58,0,.9,0];for(let l=0;l<6;l++)n[o+l]=Ae(n[o+l],c[l],a)}}var Gd={stand(n,e,t){let{one:i,luck:s}=e;n.fill(0);let r=Tt(zi(t*.55,s)*2.6,-1,1),a=r*(1.15-Math.abs(r)*.15);n[oe.hx]=.03*a,n[oe.hy]=-.012-.006*Math.abs(a),n[oe.pr]=.045*a,n[oe.py]=-.05*a,n[oe.sr]=-.06*a+.008*zi(t,s+4),n[oe.sy]=.05*a+.03*zi(t*.7,s+2),n[oe.sp]=.02+i.gait.lean+i.hunch*.42-i.belly*.05,n[oe.pp]=i.hunch*.1;let o=zi(t*.8,s+9);n[oe.ny]=.42*Math.sign(o)*Cs(Math.abs(o)*1.9-.25),n[oe.np]=.05+.05*zi(t*.6,s+7)+i.hunch*.12,n[oe.nr]=.05*zi(t*.5,s+5)-.02*a,n[oe.breath]=Math.sin(t*1.45+s);for(let c of[1,-1]){let l=Tt(-a*c);On(n,c,.13+i.belly*.06+.012*dt(t,.9,c+s),-.965,.07+.02*dt(t,.7,c*2+s)+i.hunch*.12,0,.12,.05),Rs(n,c,.012+l*.03,0,.012*c+l*.05,0,.16+l*.16)}vm(n,e,t)},walk(n,e,t){let{one:i,J:s,phase:r}=e,a=i.gait;n.fill(0);let o=Math.max(.05,e.pace),c=Tt(o/1.2,.35,1.6),l=e.stride/s.hip,h=.61,u=Math.cos(rn*(r-.03)),d=Math.sin(rn*(r-.06));n[oe.hx]=.026*a.sway*d,n[oe.hy]=-.004-.009*a.bounce*c*Math.cos(rn*2*(r-.045)),n[oe.hz]=.008*Math.sin(rn*2*r),n[oe.py]=-.13*l*.8*u,n[oe.pr]=.045*a.sway*d,n[oe.pp]=.03+i.hunch*.1,n[oe.sp]=.055*c+a.lean+i.hunch*.45-i.belly*.05+.014*Math.cos(rn*2*r),n[oe.sy]=.24*l*.8*Math.cos(rn*(r-.06)),n[oe.sr]=-.05*a.sway*d,n[oe.np]=.06+i.hunch*.1-.02*Math.cos(rn*2*r-.6),n[oe.ny]=.1*zi(t*.7,e.luck),n[oe.nr]=.02*a.sway*d,n[oe.breath]=Math.sin(t*2.2);for(let f of[1,-1]){let m=((f>0?r:r+.5)%1+1)%1,[v,p,g]=[0,0,0];if(m<h)v=l*(h/2-m),g=-.42*(1-Oe(0,.09,m))+.8*Oe(.36,h+.03,m)**1.3;else{let b=(m-h)/(1-h),E=-l*(1-h)*.8,[S,x]=[-l*h/2,l*h/2];v=(2*b**3-3*b*b+1)*S+(b**3-2*b*b+b)*E+(-2*b**3+3*b*b)*x+(b**3-b*b)*E,p=.055*a.bounce**.5*Math.sin(Math.PI*b)**1.2*(.6+.4*c),g=Ae(.8,-.42,Oe(0,.85,b))}Rs(n,f,-.018+.02*(a.sway-1),p,v+.015,g,.1);let y=-.52*a.swing*c**.6*Math.cos(rn*((f>0?r:r+.5)-.045))+.06,w=.965-.12*Tt(y+.1)*c;On(n,f,.12+i.belly*.07-.1*Tt(y),-Math.cos(y)*w,Math.sin(y)*w+i.hunch*.1,0,.15,-.05-.2*y)}if(vm(n,e,t),i.stick){let f=Math.cos(rn*(r-.05));On(n,-1,.14,-.7+.03*Math.max(0,-Math.sin(rn*(r-.05))),.48+.16*f,.1,.4,-.3)}else e.lampK>0&&(n[i.lampHand>0?oe.Rz:oe.Lz]+=.05*e.lampK*Math.cos(rn*r)*i.lampHand)},sit(n,e,t){let{J:i,one:s}=e,r=e.seat/i.hip,a=i.shin/i.hip;n[oe.hx]*=.2,n[oe.hy]=r+.09-1+.03,n[oe.pr]*=.2,n[oe.pp]=-.06,n[oe.sp]=.1+s.hunch*.4+.02*zi(t*.6,e.luck),n[oe.py]=0;let o=Tt(a+.085-r-.03,0,.6),c=Math.max(0,r-a-.1);for(let l of[1,-1])Rs(n,l,.03,c,i.thigh/i.hip*Math.sqrt(1-(o*.9)**2)*.96+o*.35-.02+.03*l,c?.25+.12*dt(t,1.6,l):0,.12);for(let l of[1,-1])kd(n,e,l,-.05,-.68+o*.35,.52,.55,.6,-.4);s.stick&&On(n,-1,0,-.5,.72,.1,.4,-.3)},reach(n,e,t){let i=e.giving;n[oe.hz]+=.04,n[oe.sp]+=.13-e.one.hunch*.26,n[oe.sy]+=-i*.24,n[oe.np]=.08,n[oe.ny]=i*.05,Rs(n,i,.02,0,.12,0,.1),Rs(n,-i,.02,0,-.13,.12,.3),On(n,i,-.12,-.2+.012*dt(t,1.2),.94,.1,1.2,-.25)},lift(n,e,t){let i=e.raises;n[oe.sp]-=.06,n[oe.sr]+=i*.05,n[oe.np]=-.24,n[oe.ny]=i*.22,n[oe.hy]+=.006,On(n,i,.48+.02*dt(t,.8),.42+.02*dt(t,1.3),.66,.1,.4,.3)},look(n,e,t){n[oe.sp]-=.07,n[oe.np]=-.42+.03*zi(t,e.luck),n[oe.ny]=.22*zi(t*.5,e.luck+1),n[oe.breath]*=1.3},sing(n,e,t){let i=(t*.125+e.luck*.1)%1,s=Oe(0,.16,i)*(1-Oe(.62,.98,i));n[oe.sp]=e.one.hunch*.3-.02-.08*s,n[oe.hx]=.03*dt(t,.785),n[oe.pr]=.04*dt(t,.785),n[oe.sr]=-.07*dt(t,.785,-.3),n[oe.np]=.02-.3*s,n[oe.ny]=.16*dt(t,.39),n[oe.nr]=.07*dt(t,.785,.6),n[oe.breath]=2.2*s-.6;for(let r of[1,-1])kd(n,e,r,Ae(0,.52,s),Ae(-.55,-.26,s),Ae(.42,.62,s)+.04*dt(t,1.1,r),.35,Ae(.6,1.4,s),-.2)},write(n,e,t){n[oe.sp]+=.12,n[oe.np]=.42,n[oe.ny]=-.08,On(n,1,-.26,-.46,.5,.2,1.2,0);let i=t*.42%1,s=Oe(.86,1,i);On(n,-1,Ae(-.12,-.42,Tt(i/.86)*(1-s))+.012*dt(t,17),-.4+.012*dt(t,21,1)+.05*Math.sin(s*Math.PI),.56,.15,.7,.35)},carry(n,e,t){n[oe.sp]-=.05;for(let i of[1,-1])On(n,i,-.1,-.5+.008*dt(t,1.3),.52,.12,1.25,-.1)},wave(n,e,t){let i=e.waves,s=dt(t,7.2);n[oe.sr]+=i*.07,n[oe.np]=-.08,n[oe.nr]=-i*.09,On(n,i,.56+.17*s,.5-.05*s*s,.34,.25,-1.4,.1)},bow(n,e){n[oe.pp]=.42,n[oe.sp]=.62,n[oe.np]=.75,n[oe.ny]=0,n[oe.sy]=0,n[oe.hz]=-.1,n[oe.hy]-=.015,n[oe.hx]=0,n[oe.pr]=0;for(let t of[1,-1])Rs(n,t,0,0,0,0,.12),kd(n,e,t,t<0?-.36:.04,t<0?-.42:-.86,t<0?.36:.2,.3,.4,-.2)},sleep(n,e,t){let i=Math.sin(t*1.05);n.fill(0),n[oe.tip]=1,n[oe.sp]=.3+.012*i,n[oe.np]=.38,n[oe.nr]=-.2,n[oe.breath]=i*1.8,Rs(n,1,.02,0,.12,.5,0),Rs(n,-1,.02,0,0,.5,0),On(n,1,-.12,.1,.86,.1,.9,0),On(n,-1,-.3,-.36,.5,.2,.5,0)}},Em=n=>Array.from({length:n},()=>new B),[Qt,Mt,In,hr,jo,zd,ym]=Em(7),[is,Gn,Qo]=[new tn,new tn,new tn],ib=new Qe,sb=new zn,Fn=(n,e,t,i,s="YXZ")=>n.setFromEuler(sb.set(e,t,i,s));function ts(n,e,t){return jo.copy(e).negate().normalize(),zd.copy(t).addScaledVector(jo,-t.dot(jo)).normalize(),ym.crossVectors(jo,zd),n.setFromRotationMatrix(ib.makeBasis(ym,jo,zd))}var Wd=class{constructor(e,t){this.one=e,this.J=t,this.luck=ec(e.seed+77)()*40,this.group=new Yt,this.bones=t.at.map((s,r)=>{let a=new Hr;return a.name=Object.keys(J)[r],a.position.set(...s),this.group.add(a),a}),this.rest=t.at.map(s=>new B(...s));let i=(s,r)=>this.rest[r].clone().sub(this.rest[s]);this.limbs=[[J.armL,J.foreL,J.handL,1],[J.armR,J.foreR,J.handR,-1],[J.legL,J.shinL,J.footL,1],[J.legR,J.shinR,J.footR,-1]].map(([s,r,a,o],c)=>{let[l,h]=[i(s,r),i(r,a)],u=new B(0,0,1);return{a:s,b:r,c:a,side:o,isArm:c<2,u:l.length()*(c<2?1:1.012),l:h.length()*(c<2?1:1.012),uq:ts(new tn,l,u).invert(),lq:ts(new tn,h,u).invert()}}),this.reachLength=this.limbs[0].u+this.limbs[0].l,this.time=this.luck,this.phase=0,this.pace=1.1,this.stride=1,this.seat=.45,this.lampK=0,this.lampGoal=0,this.holdL=this.holdR=this.holdBoth=0,this.giving=e.stick||e.cup?1:-1,this.raises=this.waves=-1,this.layers=[{name:"stand",w:1,k:1,goal:1}],this.above=[],this.now=new Float32Array(ua),this.one1=new Float32Array(ua),this.still=new Float32Array(ua),this.eye={yaw:0,pitch:0,w:0},this.skirt={f:0,f2:0,b:0,b2:0,vf:0,vf2:0,vb:0,vb2:0},this.swing={lamp:void 0,tail:void 0,tail2:void 0}}busy(e){let{one:t}=this;return e<0&&(t.cup||t.stick)||e>0&&t.roll?1:Math.max(t.lampHand===-e?Cs(this.lampK):0,Cs(e>0?this.holdL:this.holdR))}strideAt(e){return this.J.hip*this.one.gait.step*1.24*Tt(e/(1.25*Math.sqrt(this.J.hip/.86)),.12,2.2)**.52}blend(e){if(![...this.layers,...this.above].some(a=>a.name==="lift"||a.name==="wave")){let{one:a}=this,o=a.stick||a.cup;this.raises=this.lampK>.3||o?-a.lampHand:-1,this.waves=this.lampK>.3?o?-a.lampHand:a.lampHand:o?1:-1}let{now:t,one1:i,still:s}=this,r=this.time;this.stride=this.strideAt(this.pace),this.phase=(this.phase+e*this.pace/this.stride)%1,Gd.stand(s,this,r),t.set(s);for(let a of[this.layers,this.above]){for(let o of a){o.w=Tt(o.w+(e/o.seconds||0)*(o.leaves?-1:1)),o.k+=(o.goal-o.k)*(1-Math.exp(-e*14));let c=Cs(o.w)*o.k;if(c<5e-4||o.name==="stand"&&a===this.layers&&!o.under){if(o.name==="stand"&&a===this.layers)for(let h=0;h<ua;h++)t[h]=Ae(t[h],s[h],Cs(o.w));continue}let l=a===this.above;i.set(l?t:s),Gd[o.name](i,this,r);for(let h=0;h<ua;h++)t[h]=Ae(t[h],i[h],c*(l?nb[h]:1))}for(let o=a.length-1;o>=0;o--)a[o].leaves&&a[o].w<=0&&a.splice(o,1);if(a===this.layers){let o=a.findLastIndex(c=>c.w>=1);o>0&&a.splice(0,o)}}}solve(e){let{J:t,bones:i,now:s,rest:r,one:a}=this,o=t.hip,c=(p,g,y)=>{i[p].position.copy(g),i[p].quaternion.copy(y)},l=(p,g)=>Qt.copy(r[p]).sub(r[g]).applyQuaternion(i[g].quaternion).add(i[g].position),h=s[oe.tip],u=this.tipQ??=new tn;if(Fn(u,0,0,h*-Math.PI*.5),Fn(is,s[oe.pp],s[oe.py],s[oe.pr]).premultiply(u),Mt.set(s[oe.hx]*o,r[J.pelvis].y+s[oe.hy]*o,s[oe.hz]*o),h<.01){let p=1/0;for(let g of[this.limbs[2],this.limbs[3]]){this.ankle(g,In);let[y,w]=[In.x-(Mt.x+r[g.a].x),In.z-Mt.z],b=In.y+Math.sqrt(Math.max(.01,((g.u+g.l)*.994)**2-y*y-w*w));p=p===1/0?b:-.008*Math.log(Math.exp(-p/.008)+Math.exp(-b/.008))}Mt.y=Math.min(Mt.y,p+r[J.pelvis].y-r[J.legL].y)}Mt.y=Ae(Mt.y,.15*t.k*a.wide+.02,h),Mt.x-=h*.3*t.k,c(J.pelvis,Mt,is);let d=s[oe.breath];Fn(Gn,s[oe.sp]*.45,s[oe.sy]*.4,s[oe.sr]*.5),i[J.spine].quaternion.copy(is).multiply(Gn),i[J.spine].position.copy(l(J.spine,J.pelvis)),Fn(Gn,s[oe.sp]*.55-d*.011,s[oe.sy]*.6,s[oe.sr]*.5),i[J.chest].quaternion.copy(i[J.spine].quaternion).multiply(Gn),i[J.chest].position.copy(l(J.chest,J.spine)),i[J.chest].scale.set(1+d*.006,1,1+d*.012);let f=s[oe.py]+s[oe.sy],[m,v]=[s[oe.np],s[oe.ny]];this.eye.w>.001&&(v=Ae(v,Tt(this.eye.yaw-f,-1.25,1.25),this.eye.w),m=Ae(m,Tt(this.eye.pitch,-.85,.8),this.eye.w)),Fn(Gn,m,f+v,s[oe.nr]+s[oe.sr]*.3).premultiply(u),Qo.copy(i[J.chest].quaternion).slerp(Gn,.5),c(J.neck,l(J.neck,J.chest),Qo),c(J.head,l(J.head,J.neck),Gn),Fn(this.yawQ??=new tn,0,f,0).premultiply(u);for(let p of this.limbs){let{side:g}=p;if(p.isArm){let y=g>0?oe.Lx:oe.Rx;Mt.set(s[y]*g,s[y+1],s[y+2]).multiplyScalar(this.reachLength).applyQuaternion(this.yawQ);let w=Oe(-.4,.8,s[y+1]);l(p.a,J.chest),Qt.y+=w*.035*t.k+d*.0022,Qt.addScaledVector(In.set(g,0,0).applyQuaternion(i[J.chest].quaternion),-w*.022*t.k);let b=g>0?this.goalL:this.goalR;b&&b.w>.001&&Mt.lerp(In.copy(b.at).sub(Qt),b.w),In.set(-g*.42-g*s[y+3],.3+1.4*Tt(s[y+1]),.9).applyQuaternion(this.yawQ),this.bend(p,Qt,Mt,In),Gn.copy(i[p.b].quaternion),i[p.c].quaternion.copy(Gn).multiply(Fn(Qo,-s[y+5],-g*s[y+4],0))}else{let y=g>0?oe.fLx:oe.fRx;this.ankle(p,Mt),Fn(Gn,s[y+3],s[y+4]*g,0),l(p.a,J.pelvis),h>0&&(hr.set(r[p.c].x+.01*g,-o*(g<0?.56:.66),o*(.14+s[y+2])).applyQuaternion(u).add(Qt),g<0&&(hr.y=Math.max(hr.y,.05)),Mt.lerp(hr,h),Gn.slerp(Fn(Qo,.5,0,0).premultiply(u),h)),Mt.sub(Qt),In.set(g*(.12+s[y+4]*.6),.25,1).applyQuaternion(Fn(Qo,0,s[oe.py]*.5,0)).normalize(),h>0&&In.lerp(hr.set(0,.3,1).applyQuaternion(u),h),this.bend(p,Qt,Mt,In),i[p.c].quaternion.copy(Gn)}}this.cloth(e)}ankle({side:e,c:t},i){let{now:s,J:r,rest:a}=this,o=e>0?oe.fLx:oe.fRx,c=s[o+3],l=c>0?.095*r.k:-.05*r.k,{x:h,y:u,z:d}=a[t],[f,m]=[Math.sin(c),Math.cos(c)];return i.set(h+s[o]*r.hip*e,s[o+1]*r.hip+u*m+l*f,s[o+2]*r.hip+d+l-l*m+u*f)}bend(e,t,i,s){let{bones:r}=this,{u:a,l:o}=e,c=Tt(i.length(),Math.abs(a-o)+.02,(a+o)*.9985),l=hr.copy(i).normalize(),h=s.addScaledVector(l,-s.dot(l)).normalize(),u=(a*a-o*o+c*c)/(2*c),d=Math.sqrt(Math.max(0,a*a-u*u))*(e.isArm?-1:1);r[e.a].position.copy(t);let f=r[e.b].position.copy(t).addScaledVector(l,u).addScaledVector(h,d),m=r[e.c].position.copy(t).addScaledVector(l,c),v=new B().subVectors(f,t),p=new B().subVectors(m,f);ts(r[e.a].quaternion,v,h).multiply(e.uq),ts(r[e.b].quaternion,p,h).multiply(e.lq)}cloth(e){let{bones:t,skirt:i,rest:s,J:r,one:a}=this,o=(I,C)=>(Qt.copy(t[C].position).sub(t[I].position).applyQuaternion(is.copy(this.tipQ).invert()),Math.atan2(Qt.z,-Qt.y)),[c,l,h,u]=[o(J.legL,J.shinL),o(J.legR,J.shinR),o(J.shinL,J.footL),o(J.shinR,J.footR)],d=(I,C,L=130,V=15)=>{let U=`v${I}`;if(!(e>0)||e>.2){i[I]=C,i[U]=0;return}let N=Math.ceil(e/.012);for(let k=0;k<N;k++)i[U]+=((C-i[I])*L-i[U]*V)*(e/N),i[I]+=i[U]*(e/N)},f=Math.max(c,l),m=Oe(.8,1.3,f);d("f",Math.max(0,f)*Ae(.9,.98,m)),d("f2",Ae(Tt(Math.max(h,u),0,.6)*.9,Math.max(h,u),m));let v=Math.min(c,l);d("b",Ae(Math.min(0,v)*.85,.2,m)),d("b2",Ae(Math.max(-.42,Math.min(0,h,u)*.55),0,m),90,12);let p=.012*dt(this.time,1.7,this.luck),g=(I,C,L,V=0)=>{let U=I===J.skirtF2||I===J.skirtB2?Qt.copy(s[I]).sub(s[C]).applyQuaternion(t[C].quaternion).add(t[C].position):Qt.copy(s[I]).sub(s[J.pelvis]).applyQuaternion(t[J.pelvis].quaternion).add(t[J.pelvis].position);t[I].position.copy(U),Fn(t[I].quaternion,-L,this.now[oe.py]*.7,V).premultiply(this.tipQ)};g(J.skirtF,J.pelvis,i.f+p),g(J.skirtB,J.pelvis,i.b-p);let y=(c+l)/2;g(J.skirtL,J.pelvis,Ae(c*.42+y*.1,f*.9,m),this.now[oe.pr]*.5+m*.05),g(J.skirtR,J.pelvis,Ae(l*.42+y*.1,f*.9,m),this.now[oe.pr]*.5-m*.05),g(J.skirtF2,J.skirtF,i.f2+p*2),g(J.skirtB2,J.skirtB,i.b2-p*2);let w=this.group.matrixWorld,b=rb.copy(w).invert(),E=(I,C,L,V,U)=>{let N=Mt.copy(C).applyMatrix4(w),k=this.swing[I];(!k||!(e>0)||e>.2||k.at.distanceTo(N)>L*4+.5)&&(k=this.swing[I]={at:N.clone().setY(N.y-L),v:new B});let Y=Math.max(1,Math.ceil(e/.01)),W=e/Y;for(let O=0;O<Y&&W>0;O++)k.v.y-=9.8*W,k.v.x+=U*dt(this.time,1.3,this.luck)*W,k.v.z+=U*dt(this.time,.9,this.luck+1)*W,k.v.multiplyScalar(Math.exp(-V*W)),In.copy(k.at).addScaledVector(k.v,W).sub(N).setLength(L).add(N),k.v.subVectors(In,k.at).divideScalar(W),k.at.copy(In);return hr.copy(k.at).applyMatrix4(b).sub(C)},S=(I,C)=>{let L=I>0?J.handL:J.handR;return C.set(-I*.014,-.075*r.k,.018).applyQuaternion(t[L].quaternion).add(t[L].position)};this.palm=S;let x=S(-a.lampHand,t[J.lamp].position),T=E("lamp",x,.34,3.4,.1);if(Fn(is,0,this.now[oe.py]+this.now[oe.sy],0),In.set(0,0,1).applyQuaternion(is),ts(t[J.lamp].quaternion,T,In),a.scarf){let I=t[J.tail];I.position.copy(Qt.copy(s[J.tail]).sub(s[J.chest]).applyQuaternion(t[J.chest].quaternion).add(t[J.chest].position));let C=new B(0,0,1).applyQuaternion(t[J.chest].quaternion),L=(W,O)=>{let q=W.dot(C);return q<O&&W.addScaledVector(C,O-q),W},V=s[J.tail].distanceTo(s[J.tail2]),U=L(E("tail",I.position,V,3,.7).clone(),.03*r.k+a.belly*.03),N=s[J.tail2].clone().sub(s[J.tail]);ts(I.quaternion,U,C).multiply(ts(Gn,N,Mm).invert());let k=t[J.tail2];k.position.copy(Qt.copy(N).applyQuaternion(I.quaternion).add(I.position));let Y=L(E("tail2",k.position,V,3,1.2).clone(),-.01);ts(k.quaternion,Y,C).multiply(ts(Gn,N.setX(0).setZ(0),Mm).invert())}if(a.cup||a.stick){let I=t[J.tool];S(-1,I.position);let C=[...this.layers,...this.above].reduce((L,V)=>["write","carry","sleep"].includes(V.name)?Math.max(L,Cs(V.w)*V.k):L,this.holdR);if(I.scale.setScalar(Math.max(1e-4,1-Oe(.2,.6,C))),a.cup)I.position.add(Qt.set(.03,.03,.02).applyQuaternion(this.yawQ)),Fn(I.quaternion,0,this.now[oe.py]+this.now[oe.sy]-2.2,0);else{let L=r.hip*.93,V=this.layers.find(k=>k.name==="walk")?.w??0,U=Math.sin(rn*(this.phase-.1))*.17*Cs(V)+.05;Fn(I.quaternion,U,this.now[oe.py]*.5,.05);let N=I.position.y-Math.cos(U)*L;(N<0||V<.5)&&(I.position.y-=N)}}}update(e){this.time+=e,this.blend(e),this.solve(e)}},rb=new Qe,Mm=new B(0,0,1);function Eh(n={}){if(n.who==="plumb")return ab(n);let{detail:e=1,pointLight:t=!1}=n,i=jM(n),{clay:s,J:r}=eb(i,e),a=new Wd(i,r),{group:o,bones:c}=a;o.name=n.who??"somebody";let l=s.slots.length,h=new nn,u=new Float32Array(l*3),d=new Float32Array(l*2),f=Sm.map(O=>new et(i.colors[O]));for(let O=0;O<l;O++){let q=f[s.slots[O]],j=s.shades[O];u.set([q.r*j,q.g*j,q.b*j],O*3),d.set([s.slots[O]===ve.glass?1:0,s.warms[O]],O*2)}h.setAttribute("position",new vt(s.points,3)),h.setAttribute("normal",new vt(s.normals,3)),h.setAttribute("color",new hn(u,3)),h.setAttribute("wear",new hn(d,2)),h.setAttribute("skinIndex",new qa(s.bones,4)),h.setAttribute("skinWeight",new vt(s.weights,4));let m=s.index.findIndex(O=>O>=s.lampFrom);h.setIndex(s.index);let v=n.material??fa(new fn({vertexColors:!0,roughness:.82,metalness:0}),{person:!0}),p=new Ja(h,v);p.frustumCulled=!1,p.castShadow=p.receiveShadow=!0;let g=c.map(O=>new Qe().makeTranslation(O.position.clone().negate()));g[J.lamp].identity(),g[J.tool].identity(),o.add(p),p.bind(new Ka(c,g),new Qe);let y=new kr(new Gs({map:wm(),color:da,blending:Zs,depthWrite:!1,transparent:!0,opacity:0}));y.scale.setScalar(.62),y.visible=!1,c[J.lamp].add(y),y.position.y=-.17;let w=t?new xs(da,0,9,1.7):void 0;w&&(v.userData.dress&&(v.userData.dress.lampSelf.value=.3),c[J.lamp].add(w),w.position.y=-.17);let b={left:new Yt,right:new Yt,both:new Yt};o.add(b.left,b.right,b.both);let E={},S=!1,x=0,T,I,C,L,V=new B(1/0),U=0,N=ec(i.seed)()*90,k=(O,q)=>O.head?O.head(q):O.userData?.person?O.userData.person.head(q):O.isObject3D?O.getWorldPosition(q):q.copy(O),Y={get light(){return x},set light(O){x=O,O>0&&(S=!0)},get visible(){return S},set visible(O){S=O,O||(x=0)},color:v.userData.dress?.lampColor.value??da.clone(),pointLight:w,position:(O=new B)=>c[J.lamp].localToWorld(O.set(0,-.17,0))},W={who:n.who,group:o,mesh:p,material:v,lantern:Y,rig:a,height:i.height,colors:i.colors,speed:void 0,pose(O,q=1,{seconds:j=.55,seat:ue}={}){if(!Gd[O])throw new Error(`No pose is called ${O}`);ue!==void 0&&(a.seat=ue);let Me=a.layers.at(-1);return Me.name===O?Me.goal=q:(O==="walk"&&(a.phase=.86),a.layers.push({name:O,w:0,k:q,goal:q,seconds:j})),W},over(O,q=1,{seconds:j=.5}={}){for(let Me of a.above)Me.leaves=Me.name!==O;if(!O)return W;let ue=a.above.find(Me=>Me.name===O);return ue?Object.assign(ue,{goal:q,seconds:j}):a.above.push({name:O,w:0,k:q,goal:q,seconds:j}),W},lookAt(O){return I=O??void 0,W},reachFor(O){return C=O??void 0,W},go(O,q,j=1.1*Math.sqrt(r.hip/.86)){return L?.done(!1),new Promise(ue=>{L={x:O,z:q,speed:j,v:0,done:ue},W.pose("walk")})},hold(O,q="right"){let j=E[q];return j&&b[q].remove(j),E[q]=O??void 0,O&&b[q].add(O),j},hand(O,q=new B){return o.localToWorld(a.palm(O==="left"?1:-1,q))},head(O=new B){return c[J.head].localToWorld(O.set(0,r.skull*.75,0))},update(O){if(L){let[K,ce]=[L.x-o.position.x,L.z-o.position.z],me=Math.hypot(K,ce);L.v+=Tt(Math.min(L.speed,.25+me*1.6)-L.v,-O*2.4,O*2.4);let Ue=Math.min(me,L.v*O);if(me>.02){let He=(Math.atan2(K,ce)-o.rotation.y+Math.PI*3)%rn-Math.PI;o.rotation.y+=He*(1-Math.exp(-O*6)),o.position.x+=K/me*Ue,o.position.z+=ce/me*Ue}else{let{done:we}=L;L=void 0,W.pose("stand",1,{seconds:.45}),we(!0)}}o.updateMatrixWorld();let q=Qt.setFromMatrixPosition(o.matrixWorld);if(O>0&&V.x!==1/0){let K=Math.hypot(q.x-V.x,q.z-V.z)/O/o.scale.x;U=K<12?Ae(U,K,1-Math.exp(-O*9)):U}V.copy(q),a.pace=W.speed??(U>.04?U:1.1*Math.sqrt(r.hip/.86)),a.lampK+=((S?1:0)-a.lampK)*(1-Math.exp(-O*7));for(let[K,ce]of[["holdL",E.left||E.both],["holdR",E.right||E.both],["holdBoth",E.both]])a[K]+=((ce?1:0)-a[K])*(1-Math.exp(-O*8));if(a.eye.w+=((I?1:0)-a.eye.w)*(1-Math.exp(-O*5)),I){k(I,Mt),o.worldToLocal(Mt).sub(c[J.head].position),Mt.y-=r.skull;let K=1-Math.exp(-O*7);a.eye.yaw+=(Math.atan2(Mt.x,Mt.z)-a.eye.yaw)*K,a.eye.pitch+=(-Math.atan2(Mt.y,Math.hypot(Mt.x,Mt.z))-a.eye.pitch)*K}let j=[...a.layers,...a.above].find(K=>["reach","lift","wave"].includes(K.name)&&!K.leaves),ue=!j||j.name==="reach"?a.giving:j.name==="lift"?a.raises:a.waves;for(let[K,ce]of[["goalL",1],["goalR",-1]]){let me=a[K]??={at:new B,w:0};me.w+=((C&&j&&ce===ue?j.w*j.k:0)-me.w)*(1-Math.exp(-O*9)),C&&ce===ue&&(k(C,Mt),o.worldToLocal(Mt),Mt.y+=.05,me.w<.05?me.at.copy(Mt):me.at.lerp(Mt,1-Math.exp(-O*12)))}a.update(O),b.left.position.copy(a.palm(1,Qt)),b.right.position.copy(a.palm(-1,Qt)),b.both.position.copy(b.left.position).add(b.right.position).multiplyScalar(.5),Fn(is,0,a.now[oe.py]+a.now[oe.sy],0);for(let K of Object.values(b))K.quaternion.copy(is);T!==S&&(T=S,h.setDrawRange(0,S?1/0:m));let Me=a.time*1+N,Fe=x*(1+.035*Math.sin(Me*11.3)*Math.sin(Me*7.1)+.03*Math.sin(Me*3.7));v.userData.dress&&(v.userData.dress.lampLight.value=Fe,c[J.lamp].updateWorldMatrix(!1,!1),Y.position(v.userData.dress.lampAt.value)),y.visible=Fe>.004,y.material.opacity=Math.min(1,Fe)*.6,w&&(w.intensity=Fe*1.5)},dispose(){h.dispose(),n.material||v.dispose(),y.material.dispose(),o.removeFromParent()}};return o.userData.person=W,W.update(0),W}function ab({height:n=.34,seed:e=3,pointLight:t=!1}={}){let i=new Yt;i.name="plumb";let s=new Yt;i.add(s);let r=n/.34,a=(N,k,Y)=>{let W=ns(N);return new mo(Array.from({length:Y+1},(O,q)=>{let[j,ue]=W(q/Y);return new Se(Math.max(0,ue)*r,j*r)}),k)},o=new fn({color:"#1c4d86",roughness:.16,metalness:0,emissive:"#ffb45c",emissiveIntensity:1}),c={value:1};o.onBeforeCompile=N=>{N.uniforms.uFire=c,N.vertexShader=N.vertexShader.replace("#include <common>",`#include <common>
varying float vHigh;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vHigh = position.y;`),N.fragmentShader=N.fragmentShader.replace("#include <common>",`#include <common>
varying float vHigh; uniform float uFire;`).replace("#include <emissivemap_fragment>",`
      { float face = clamp(dot(normal, normalize(vViewPosition)), 0., 1.);
        float low = smoothstep(${(.06*r).toFixed(4)}, ${(-.16*r).toFixed(4)}, vHigh);
        // Gold inside, blue where the glass is thick at the edge, as in the star.
        vec3 gold = mix(vec3(1., .42, .08), vec3(1., .74, .34), pow(face, 4.)) * (.5 + .8 * pow(face, 6.));
        vec3 blue = vec3(.02, .16, .8) * (.35 + 1.3 * pow(1. - face, 1.5));
        totalEmissiveRadiance = uFire * mix(blue, gold, smoothstep(.45, .97, face) * mix(.75, 1., low)); }`)};let l=fa(new fn({color:"#d6a043",roughness:.42,metalness:.25}),{carve:.2,grain:.6});s.add(new at(a([[-.15,.012],[-.1,.034],[-.03,.062],[.025,.07],[.06,.052],[.078,.026]],28,26),o)),s.add(new at(a([[-.2,5e-4],[-.17,.0075],[-.145,.0165],[-.14,.0165],[-.138,.011]],16,12),l)),s.add(new at(a([[.066,.034],[.07,.04],[.082,.038],[.088,.02],[.108,.015],[.114,.02],[.122,.018],[.126,5e-4]],20,20),l));let h=new at(new qs(.0125*r,.0032*r,8,20),l);h.position.y=.136*r,s.add(h);for(let N of s.children)N.castShadow=!0;let u=new kr(new Gs({map:wm(),color:da,blending:Zs,depthWrite:!1,transparent:!0,opacity:.6}));u.scale.setScalar(.62*r),s.add(u);let d=new at(new Li(.0011*r,.0017*r,.34*r,5,8,!0),new us({color:"#ffd79a",transparent:!0,depthWrite:!1,blending:Zs,vertexColors:!0})),f=d.geometry.attributes.position;d.geometry.setAttribute("color",new vt(Array.from({length:f.count},(N,k)=>{let Y=Tt(.5-f.getY(k)/(.34*r))**1.6;return[Y,Y,Y]}).flat(),3)),d.position.y=.318*r,s.add(d);let m=t?new xs(da,2,8,1.7):void 0;m&&s.add(m);let v=1,[p,g]=["stand",1],y,w,b=e*3.7,E,S=new B(1/0),[x,T,I,C]=Em(4),L=new Yt;s.add(L);let V=1.25,U={who:"plumb",group:i,mesh:s,height:n,lantern:{get light(){return v},set light(N){v=N},visible:!0,pointLight:m,position:(N=new B)=>s.getWorldPosition(N)},speed:void 0,pose(N,k=1){return p=N,g=k,U},over(N,k=1){return N&&U.pose(N,k),U},lookAt(N){return y=N??void 0,U},reachFor(N){return w=N??void 0,U},go(N,k,Y=1.2){return new Promise(W=>{E={x:N,z:k,v:Y,done:W}})},hold(N){let k=L.children[0];return L.clear(),N&&L.add(N),k},hand:(N,k=new B)=>s.localToWorld(k.set(0,-.2*r,0)),head:(N=new B)=>s.getWorldPosition(N),update(N){b+=N;let k=b;if(E){let[ue,Me]=[E.x-i.position.x,E.z-i.position.z],Fe=Math.hypot(ue,Me),K=Math.min(Fe,Math.min(E.v,Fe*2+.05)*N);if(Fe>.01)i.position.x+=ue/Fe*K,i.position.z+=Me/Fe*K;else{let{done:ce}=E;E=void 0,ce(!0)}}i.updateMatrixWorld(),Qt.setFromMatrixPosition(i.matrixWorld),N>0&&S.x!==1/0&&x.lerp(Mt.subVectors(Qt,S).divideScalar(N).clampLength(0,6),1-Math.exp(-N*6)),S.copy(Qt),I.set(.05*dt(k,.7),V+.05*dt(k,1.3)+.02*dt(k,2.9),.05*dt(k,.9,1));let[Y,W,O]=[.05*dt(k,1.1),.05*dt(k,.8,2),1];(p==="sleep"||p==="sit")&&(I.y=Ae(V,p==="sleep"?.3:.75,g)+.02*dt(k,.8),O=p==="sleep"?.35+.08*dt(k,.9):1),p==="bow"&&(Y=.75*g),p==="wave"&&(W=.45*g*dt(k,7)),p==="look"&&(Y=-.35*g),p==="lift"&&(I.y+=.5*g),p==="reach"&&(I.z+=.35*g),p==="sing"&&(I.y+=.08*dt(k,1.57),O=1+.25*dt(k,1.57)),p==="write"&&(I.x+=g*(.16*dt(k,.8)+.02*dt(k,9)),I.z+=.2+.03*dt(k,7.3),I.y-=.12,W=.12*dt(k,9)),w&&I.lerp(i.worldToLocal(bm(w,C)).setY(C.y+.2*r),g),y&&(i.worldToLocal(bm(y,C)).sub(I).normalize(),Y+=.22*C.z,W-=.22*C.x),Mt.copy(x).applyQuaternion(i.getWorldQuaternion(is).invert()),Y+=Tt(Mt.z*.2,-.6,.6),W-=Tt(Mt.x*.2,-.6,.6);let q=N>0?1-Math.exp(-N*5):1;s.position.lerp(I,q),T.x+=(Y-T.x)*(N>0?1-Math.exp(-N*7):1),T.z+=(W-T.z)*(N>0?1-Math.exp(-N*7):1),s.rotation.set(T.x,k*.25,T.z);let j=v*O*(1+.03*dt(k,9));c.value=j,u.material.opacity=Tt(j)*.55,d.material.opacity=.7*Tt(j),m&&(m.intensity=2.2*j)},dispose(){s.traverse(N=>{N.geometry?.dispose(),N.material?.dispose?.()}),i.removeFromParent()}};return i.userData.person=U,U.update(0),U}var bm=(n,e)=>n.head?n.head(e):n.userData?.person?n.userData.person.head(e):n.isObject3D?n.getWorldPosition(e):e.copy(n);var Hd=4;var zT=`
#ifndef CROWD
#define CROWD
precision highp sampler3D;
attribute vec2 aBones; attribute float aBlend; attribute vec3 aPaint;
attribute vec4 iPlace, iState, iLook; attribute vec2 iMore;
uniform sampler3D uMoves; uniform vec3 uMovesSize; uniform sampler2D uPaints; uniform vec2 uPaintsSize; uniform float uClock; uniform vec3 uLampLow, uLampHigh;
mat4 oneBone(float b, float time, float z) {
  vec3 at = vec3((b * 3. + .5) / uMovesSize.x, time + .5 / uMovesSize.y, (z + iState.w * ${(Hd-1).toFixed(1)} + .5) / uMovesSize.z);
  float e = 1. / uMovesSize.x;
  vec4 r0 = texture(uMoves, at), r1 = texture(uMoves, at + vec3(e, 0., 0.)), r2 = texture(uMoves, at + vec3(2. * e, 0., 0.));
  return mat4(r0.x, r1.x, r2.x, 0., r0.y, r1.y, r2.y, 0., r0.z, r1.z, r2.z, 0., r0.w, r1.w, r2.w, 1.);
}
mat4 boneNow(float b) {
  float rest = fract(uClock * .125 + iLook.w);
  mat4 m = iMore.x > .5 ? oneBone(b, rest, ${(Hd*2).toFixed(1)}) : iState.y < .99 ? oneBone(b, rest, 0.) : mat4(0.);
  if (iState.y > .01 && iMore.x < .5) { mat4 go = oneBone(b, iState.x, ${Hd.toFixed(1)}); m = iState.y > .99 ? go : m * (1. - iState.y) + go * iState.y; }
  return m;
}
// Far away one bone for each point is enough, and a lantern that hangs still.
#ifdef ROUGH
mat4 poseNow() { return boneNow(aBones.x); }
vec3 lampNow() { return mix(uLampLow, uLampHigh, iState.w); }
#else
vec3 lampNow() { return (boneNow(${J.lamp.toFixed(1)}) * vec4(0., -.17, 0., 1.)).xyz; }
mat4 poseNow() { mat4 m = boneNow(aBones.x); return aBlend > .996 ? m : m * aBlend + boneNow(aBones.y) * (1. - aBlend); }
#endif
vec3 turned(vec3 p) { float s = sin(iPlace.w), c = cos(iPlace.w); return vec3(p.x * c + p.z * s, p.y, p.z * c - p.x * s); }
vec3 placed(vec3 p) { return turned(p * iLook.x * vec3(iLook.z, 1., iLook.z)) + iPlace.xyz; }
#endif
`;var ss=5,Xd=.8,Tm=new B(-.84,-.56,2.12),Am=new et("#e2a02f"),ob=new et("#7d7872");function cb(){let[n,e]=[1280,128],t=Object.assign(document.createElement("canvas"),{width:n,height:e}),i=t.getContext("2d");i.fillStyle="#f6efe0",i.fillRect(0,0,n,e),i.font="700 104px Martian",i.textAlign="center",i.textBaseline="alphabetic";for(let r=0;r<=10;r++)i.fillStyle="#b9ae99",i.fillRect((r+.5)*n/10-2,0,4,e),i.save(),i.translate(r*n/10,e/2),i.rotate(Math.PI/2),i.fillStyle="#17120d",i.fillText(String(r%10),0,37,100),i.restore();let s=new Pi(t);return s.colorSpace=_n,s.wrapS=Hs,s.anisotropy=8,s}function Rm(n){let e=(y,w,b=.15)=>fa(new fn({color:y,roughness:w,metalness:b}),{rim:1.2,carve:.05,grain:.4}),t=(y,w,b=n)=>{let E=new ja(y,w,b);return E.frustumCulled=!1,E.instanceMatrix.setUsage(ea),i.add(E),E},i=new Yt,s=t(new Cn(1.72,.84,.44,4,.12),new fn({roughness:.38,metalness:.2})),r=t(new Cn(1.48,.5,.06,2,.028).translate(0,0,.215),new fn({color:"#17130f",roughness:.8})),a=new Wr;a.add(new Ws(new B(-.52,0,0),new B(-.52,.62,0))),a.add(new Gr(new B(-.52,.62,0),new B(-.52,1.28,0),new B(.52,1.28,0),new B(.52,.62,0))),a.add(new Ws(new B(.52,.62,0),new B(.52,0,0)));let o=t(new xo(a,60,.115,14),e("#cfcac2",.3,.25)),c=t(new Li(.27,.27,.23,36,1).rotateZ(Math.PI/2),[new fn({map:cb(),roughness:.7}),new fn({color:"#8a8072"}),new fn({color:"#8a8072"})],n*ss),l=new Qe,h=new Qe,u=new Qe,d=new Qe().makeScale(0,0,0),f=new et,m=new zn(0,0,0,"YZX"),v=new B(Xd,Xd,Xd),p=new tn,g=new B;for(let y=0;y<n;y++)s.setColorAt(y,Am);return{group:i,at:Tm,hide(y){for(let w of[s,r,o])w.setMatrixAt(y,d);for(let w=0;w<ss;w++)c.setMatrixAt(y*ss+w,d)},set(y,{x:w,y:b,z:E,yaw:S,roll:x},T,I){p.setFromEuler(m.set(0,S,x)),g.copy(Tm).applyQuaternion(p),l.compose(g.set(g.x+w,g.y+b,g.z+E),p,v),T<1&&l.multiply(u.makeRotationZ((1-T)*.1)),s.setMatrixAt(y,l),r.setMatrixAt(y,l),s.setColorAt(y,f.copy(ob).lerp(Am,Math.max(0,T)));let C=1-T;h.copy(l).multiply(u.makeTranslation(-.52,.3+C*.3,0)).multiply(u.makeRotationY(C*.95)).multiply(u.makeTranslation(.52,0,0)),o.setMatrixAt(y,h);for(let L=0;L<ss;L++)h.copy(l).multiply(u.makeTranslation((L-2)*.275,0,.09)).multiply(u.makeRotationX(I[L])),c.setMatrixAt(y*ss+L,h)},done(){for(let y of[s,r,o,c])y.instanceMatrix.needsUpdate=!0;s.instanceColor.needsUpdate=!0}}}var bt=1.5,ur=4,Mi=72,Cm="0123456789abcdef.,",Th=80,Kn={fogColor:{value:new et(14473425).convertLinearToSRGB()},thick:{value:.012},sea:{value:-12},time:{value:0},sun:{value:new B(-.55,.62,.56).normalize()}};async function Im(){await document.fonts.load("700 100px Martian");let n=document.createElement("canvas"),[e,t]=[128,192];n.width=e*8,n.height=t*4;let i=n.getContext("2d");i.fillStyle="#000",i.fillRect(0,0,n.width,n.height),i.fillStyle="#fff",i.font="700 150px Martian",i.textAlign="center",i.textBaseline="alphabetic",[...Cm].forEach((r,a)=>i.fillText(r,(a%8+.5)*e,(Math.floor(a/8)+.79)*t,e*.96));let s=new Pi(n);return s.colorSpace=vi,s.anisotropy=8,s.flipY=!1,s}var tc=`
uniform vec3 fogColor, sun; uniform float thick, sea, time;
float rand(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
float noise(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(rand(i), rand(i + vec2(1, 0)), f.x), mix(rand(i + vec2(0, 1)), rand(i + 1.), f.x), f.y); }
vec3 sky(vec3 d) {
  vec3 c = mix(fogColor, vec3(.45,.594,.71), smoothstep(.02, .62, d.y));
  float to = max(dot(d, normalize(vec3(-.32, .16, -.93))), 0.);
  return c + vec3(.148,.082,.026) * pow(to, 6.);
}
// On a high pass the towers stand in a bank of clouds. Sample the
// layer in world space so the shadows stay with the folds as we turn.
vec3 cloudSea(vec3 ray) {
  vec2 p = (cameraPosition.xz + ray.xz * max(.1, cameraPosition.y - sea) / max(.06, -ray.y)) * .036;
  p += vec2(.021, -.009) * time;
  float ridges = noise(p) * .54 + noise(p * 2.4) * .29 + noise(p * 5.2) * .13 + noise(p * 13.1) * .04;
  float shade = noise(p + vec2(.13, .26)) - noise(p);
  vec3 silver = mix(vec3(.58,.657,.737), vec3(.989,.937,.812), smoothstep(.24, .81, ridges + .31 * shade));
  return mix(sky(ray), silver, .85 * smoothstep(.028,.25,-ray.y));
}
vec3 veil(vec3 c, vec3 p, vec3 eye) {
  vec3 d = p - eye; float far = max(length(d), .001); d /= far;
  float f = 1. - exp(-far * thick);
  float waves = noise(p.xz * .06 + time * .03) * 3. + noise(p.xz * .19 - time * .05) * 1.4;
  float low = 1. - smoothstep(sea - 7. + waves, sea + 5. + waves, p.y);
  vec3 mist = mix(sky(d), fogColor, .48);
  if (low > 0.) mist = mix(mist, cloudSea(d), low);
  return mix(c, mist, clamp(max(f, low), 0., 1.));
}
`,Ah=`
vec3 stone(vec3 n, vec3 v, vec3 p, float seed) {
  float grain = noise(p.xy * 7. + seed) * .5 + noise(p.zy * 9. + seed * 2.) * .5, fine = rand(floor(p.xy * 90. + p.zz * 70.));
  vec3 c = vec3(.040,.038,.040) + grain * .020 + fine * .008;
  float to = max(dot(n, sun), 0.), up = n.y * .5 + .5;
  c *= .55 + 2.6 * to + .9 * up;
  float shine = pow(1. - clamp(dot(n, v), 0., 1.), 4.);
  c += sky(reflect(-v, n)) * (.028 + .42 * shine) * (.55 + .45 * up);
  c += vec3(1.,.97,.92) * pow(max(dot(normalize(sun + v), n), 0.), 60.) * .22;
  return c;
}
const vec3 EMBER = vec3(1.02,.33,.03);
`,Pm=()=>new Cn(ur,bt-.09,ur,3,.07);function Lm(n,e,t){let i=new Zr;i.index=n.index,i.attributes.position=n.attributes.position,i.attributes.normal=n.attributes.normal;for(let[s,r]of Object.entries(t)){let a=new ds(new Float32Array(e*r),r);a.setUsage(ea),i.setAttribute(s,a)}return i.instanceCount=e,i}var Dm="mat3 turn(vec2 a) { float c = cos(a.x), s = sin(a.x), k = cos(a.y), t = sin(a.y); return mat3(c, 0., -s, 0., 1., 0., s, 0., c) * mat3(k, t, 0., -t, k, 0., 0., 0., 1.); }";function Nm(n){let e=new Uint8Array(Th*Mi).fill(255),t=new Ii(e,Th,Mi,Qr,An);t.needsUpdate=!0;let i=Lm(Pm(),Mi,{place:4,pose:4}),s=new dn({uniforms:{...Kn,glyphs:{value:n},text:{value:t},hole:{value:-1},open:{value:0},hot:{value:0}},vertexShader:`attribute vec4 place, pose; varying vec3 at, on, n, own; varying vec4 state; ${Dm}
void main() { mat3 m = turn(pose.xy); on = position; own = normal; n = m * normal; at = m * position + place.xyz; state = vec4(place.w, pose.z, pose.w, 0.); gl_Position = projectionMatrix * viewMatrix * vec4(at, 1.); }`,fragmentShader:`${tc}${Ah}
varying vec3 at, on, n, own; varying vec4 state; uniform sampler2D glyphs, text; uniform float hole, open, hot;
float sign_(float which, vec2 p) { if (which > 60. || p.x < 0. || p.x > 1. || p.y < 0. || p.y > 1.) return 0.;
  vec2 cell = vec2(mod(which, 8.), floor(which / 8.)); vec2 rim = smoothstep(vec2(.0), vec2(.05), p) * (1. - smoothstep(vec2(.95), vec2(1.), p)); return rim.x * rim.y * textureGrad(glyphs, (cell + clamp(p, .04, .96)) / vec2(8., 4.), dFdx(on.xy + on.zy) * vec2(.55, -.25), dFdy(on.xy + on.zy) * vec2(.55, -.25)).r; }
float at_(float column, float row) { return floor(texelFetch(text, ivec2(int(column), int(floor(row + .5))), 0).r * 255. + .5); }
void main() {
  vec3 v = normalize(cameraPosition - at), m = normalize(n); float row = floor(state.x + .5), heat = state.y, spin = state.z;
  vec3 c = stone(m, v, on + row * 3.7, row);
  float edge = (${bt.toFixed(2)} - .09) * .5 - abs(on.y);
  c *= own.y > .7 ? 1.5 : .55 + .45 * smoothstep(0., .22, edge);
  float isZero = 0., ink = 0.;
  if (own.z > .7) {
    // The beginning of the hash, one short line beside the padlock.
    vec2 p = vec2((on.x + .02) / 1.80 * 10., (.17 - on.y) / .34);
    if (p.x > 0. && p.x < 10. && p.y > 0. && p.y < 1.) {
      float column = floor(p.x), which = at_(column, row);
      if (spin > rand(vec2(column, row))) which = floor(rand(vec2(column + floor(time * 24.), row)) * 16.);
      ink = sign_(which, (fract(p) - vec2(.06, .02)) / vec2(.88, .96));
      isZero = 1.; for (float i = 0.; i <= column; i++) { if (at_(i, row) > .5) { isZero = 0.; break; } }
    }
  } else if (own.x > .7 && abs(hole - row) > .5) {
    vec2 p = vec2((1.68 - on.z) / 3.36 * 7., (.38 - on.y) / .76); float which = p.x > 0. && p.x < 7. ? at_(64. + floor(p.x), row) : 255.;
    if (p.y > 0. && p.y < 1.) ink = sign_(which, (vec2(fract(p.x), p.y) - vec2(.05, 0.)) / vec2(.9, 1.)) * .6;
  }
  vec3 cut = mix(vec3(.36,.35,.34), EMBER * mix(.55, 1.25, isZero) + vec3(.18,.13,.04) * isZero, min(1., heat)) * (1. + .5 * max(0., heat - 1.));
  c = mix(c, cut, ink * mix(.62, .96, min(1., heat)));
  // The joint glows and lights the edges of the stone.
  // On top it is the rim that glows, and the middle stays stone, so that somebody can stand there.
  float rim = own.y > .7 ? 1.94 - max(abs(on.x), abs(on.z)) : edge;
  c += EMBER * heat * (exp(-rim * 15.) * .95 + exp(-rim * 4.) * .16) * (.88 + .12 * sin(time * 1.7 + row));
  if (abs(hole - row) < .5 && own.x > .7) {
    vec2 q = abs(vec2(on.z, on.y)) - vec2(.80, .36); float inside = 1. - smoothstep(-.02, .02, max(q.x, q.y)), near_ = exp(-max(max(q.x, q.y), 0.) * 5.);
    float glow = mix(1., .0, open);
    c += EMBER * near_ * hot * .5; c = mix(c, mix(vec3(.012), EMBER * .8, glow), inside);
  }
  c += EMBER * hot * step(abs(hole - row), .5) * (.10 + .22 * noise(on.xy * 3. + time * 2.)) * smoothstep(-1., 1.2, noise(on.zy * 2. - time));
  gl_FragColor = vec4(veil(c, at, cameraPosition) + (rand(gl_FragCoord.xy + fract(time)) - .5) * .012, 1.);
}`}),r=new at(i,s);r.frustumCulled=!1;let a=new Map([...Cm].map((o,c)=>[o,c]));return{mesh:r,material:s,place:i.attributes.place,pose:i.attributes.pose,write(o,c,l=""){for(let h=0;h<64;h++)e[o*Th+h]=a.get(c[h])??255;for(let h=0;h<16;h++)e[o*Th+64+h]=a.get(l[h])??255;t.needsUpdate=!0}}}function Um(n,e){let t=[];for(let o=0;t.length<n;o++){let c=o*2.399963,l=15+Math.sqrt(o)*e,h=Math.cos(c)*l+Math.sin(o*12.9)*e*.22,u=Math.sin(c)*l+Math.sin(o*78.2)*e*.22,d=Math.atan2(h,u);l<84&&d>-.23&&d<1.91||t.push([h,u,Math.sin(o*5.1)*.9,l])}let i={...Kn,top:{value:0},fall:{value:9},pulse:{value:0},answer:{value:0}},s=(o,c)=>{let l=Lm(o,n,{spot:4});t.forEach((u,d)=>l.attributes.spot.setXYZW(d,...u));let h=new at(l,new dn({uniforms:i,vertexShader:`attribute vec4 spot; varying vec3 at, n; varying float drop, off; uniform float top, fall; ${Dm}
void main() { mat3 m = turn(vec2(spot.z, 0.)); n = m * normal; vec3 p = position; off = spot.w;
  // The news needs a moment to reach the far ones.
  float t = fall - spot.w * .0042; drop = t;
  ${c?`float h = t < 0. ? 60. : 26. * max(0., 1. - t / .62) * (1. - t / .62) * 1.; h += t > .62 ? .16 * exp(-(t - .62) * 9.) * abs(sin((t - .62) * 22.)) : 0.; p.y += top + h - ${bt.toFixed(2)} * .5;`:`p.y = p.y > 0. ? top - ${bt.toFixed(2)} - .045 : -45.;`}
  at = m * p + vec3(spot.x, 0., spot.y); gl_Position = projectionMatrix * viewMatrix * vec4(at, 1.); }`,fragmentShader:`${tc}${Ah}
varying vec3 at, n; varying float drop, off; uniform float top, pulse, answer;
void main() {
  if (${c?"drop < 0.":"false"}) discard;
  vec3 v = normalize(cameraPosition - at), m = normalize(n); float far = distance(cameraPosition, at);
  vec3 c = stone(m, v, at, off);
  float down = top - at.y, y = fract(down / ${bt.toFixed(2)}) * ${bt.toFixed(2)}, edge = min(y, ${bt.toFixed(2)} - y);
  float width = max(fwidth(at.y) * .8, .001), side = step(abs(m.y), .5);
  // Light lies on the tops, and the newest one arrives hot.
  c += (1. - side) * (vec3(.10,.098,.094) + .05 * noise(at.xz * 2.));
  ${c?"c += EMBER * smoothstep(.55, .66, drop) * exp(-max(0., drop - .62) * 1.5) * (1. - side) * 1.1;":""}
  // A thud runs down the joints.
  float beat = exp(-abs(down - max(drop - .62, 0.) * 46.) * .10) * step(.62, drop) * exp(-max(drop - .62, 0.) * .9);
  float heat = .62 + beat * 1.6 + answer * exp(-abs(off - (answer < 1. ? answer : 1.) * 400.) * .01);
  float near_ = 1. - smoothstep(40., 260., far);
  c *= mix(1., .6 + .4 * smoothstep(0., .25, edge), side);
  c = mix(c, EMBER, side * min(1., heat * ((1. - smoothstep(.045 - width * .5, .045 + width, edge)) * mix(.42, 1., near_))));
  c += EMBER * side * heat * exp(-edge * 7.) * .26;
  gl_FragColor = vec4(veil(c, at, cameraPosition) + (rand(gl_FragCoord.xy + fract(time)) - .5) * .012, 1.);
}`}));return h.frustumCulled=!1,h},r=new ei(ur,1,ur),a=new Yt;return a.add(s(r,!1),s(Pm(),!0)),{group:a,shared:i,spots:t}}function qd(n){let e={...Kn,glyphs:{value:n},heat:{value:1},roll:{value:0},slide:{value:0},isPlain:{value:n?0:1},ghost:{value:0}},t=new dn({uniforms:e,vertexShader:"varying vec3 at, n, on, own; void main() { on = position; own = normal; vec4 p = modelMatrix * vec4(position, 1.); at = p.xyz; n = mat3(modelMatrix) * normal; gl_Position = projectionMatrix * viewMatrix * p; }",fragmentShader:`${tc}${Ah}
varying vec3 at, n, on, own; uniform sampler2D glyphs; uniform float heat, roll, slide, isPlain, ghost;
void main() {
  // Imagine the buyer could make the payment disappear.
  if (ghost > 0. && rand(floor(on.xy * 26.) + floor(on.z * 26.)) < ghost) discard;
  vec3 v = normalize(cameraPosition - at), m = normalize(n); float to = max(dot(m, sun), 0.);
  float ripple = noise(on.xy * vec2(1.6, 4.) + time * .35) * .5 + noise(on.xz * 3. - time * .5) * .5;
  vec3 c = EMBER * (.80 + .35 * ripple + .25 * to) + vec3(.10,.22,.04) * (.35 + .65 * to);
  c += vec3(1.,.72,.38) * pow(1. - clamp(dot(m, v), 0., 1.), 2.4) * .45 + vec3(1.) * pow(max(dot(normalize(sun + v), m), 0.), 40.) * .5;
  c = mix(stone(m, v, on, 3.) + EMBER * .16, c, heat);
  if (own.z > .7 && isPlain < .5) {
    // A detail from the historical example, never a price tag for the car.
    // The points on the right stand for digits outside this close-up.
    vec2 p = vec2((on.x - slide + .54) / .34, (.27 - on.y) / .54);
    if (p.y > 0. && p.y < 1. && p.x >= 1. && p.x < 3.2) {
      float d = length(vec2((fract((p.x - 1.) / .72) - .5) * .46, p.y - .77));
      c = mix(c, vec3(.16,.035,.01), .88 * (1. - smoothstep(.042,.065,d)));
    }
    if (p.x > 0. && p.x < 1. && p.y > 0. && p.y < 1.) {
      float y = p.y + roll;
      float which = y > 1. ? 0. : 1.;
      y = fract(y);
      vec2 cell = vec2(mod(which, 8.), floor(which / 8.)); float ink = textureLod(glyphs, (cell + vec2(clamp((fract(p.x) - .04) / .92, .02, .98), clamp(y, .02, .98))) / vec2(8., 4.), 1.).r;
      c = mix(c, vec3(.16,.035,.01), ink * .92); }
  }
  gl_FragColor = vec4(veil(c, at, cameraPosition), 1.);
}`});return Object.assign(new at(new Cn(3.4,.68,1.56,3,.05),t),{set:e})}function Fm(n){let e=new at(new ti(2,2),new dn({uniforms:{...Kn,lens:{value:n.projectionMatrixInverse}},depthWrite:!1,depthTest:!1,vertexShader:`uniform mat4 lens; varying vec3 d;
    void main() {
      gl_Position = vec4(position.xy, 0., 1.);
      d = (lens * gl_Position).xyz * mat3(viewMatrix);
    }`,fragmentShader:`${tc} varying vec3 d; void main() { vec3 e = normalize(d); vec3 c = cloudSea(e);
  c = mix(c, vec3(1.,.985,.95), smoothstep(.9975, .9982, dot(e, normalize(vec3(-.32, .16, -.93)))) * .85);
  c += vec3(.10,.085,.06) * pow(max(dot(e, normalize(vec3(-.32, .16, -.93))), 0.), 30.);
  gl_FragColor = vec4(c + (rand(gl_FragCoord.xy + fract(time)) - .5) * .012, 1.); }`}));return e.frustumCulled=!1,e.renderOrder=-1,e}function Om(n=260){let e=new nn,t=new hn(new Float32Array(n*3),3),i=new hn(new Float32Array(n*2),2);e.setAttribute("position",t),e.setAttribute("kind",i);let s={value:1},r=new Qa(e,new dn({uniforms:{...Kn,size:s},transparent:!0,depthWrite:!1,vertexShader:"attribute vec2 kind; varying vec2 k; varying vec3 at; uniform float size; void main() { k = kind; at = position; vec4 p = viewMatrix * vec4(position, 1.); gl_Position = projectionMatrix * p; if (kind.x <= 0. || p.z >= -.3) { gl_Position = vec4(0.,0.,2.,1.); gl_PointSize = 1.; return; } gl_PointSize = min(192., size * mix(.035, .042, kind.y) / -p.z); }",fragmentShader:`${tc}${Ah} varying vec2 k; varying vec3 at; void main() { vec2 p = gl_PointCoord * 2. - 1.; float r = max(abs(p.x), abs(p.y)); if (k.y > .5 ? length(p) > 1. : r > .8) discard;
  gl_FragColor = vec4(veil(k.y > .5 ? mix(EMBER, vec3(1.1,.85,.45), k.x) : vec3(.07), at, cameraPosition), min(1., k.x * 2.5)); }`}));r.frustumCulled=!1;let a=Array.from({length:n},()=>({life:0,at:[0,0,0],go:[0,0,0],spark:1,fade:1})),o=0;return{points:r,size:s,throw(c,l,h,u){Object.assign(a[o++%n],{life:1,at:[...c],go:[...l],spark:h,fade:1/u})},move(c){a.forEach((l,h)=>{if(l.life>0){l.life-=c*l.fade,l.go[1]-=c*9;for(let u=0;u<3;u++)l.at[u]+=l.go[u]*c}t.setXYZ(h,...l.at),i.setXY(h,Math.max(0,l.life),l.spark)}),t.needsUpdate=i.needsUpdate=!0}}}function Bm(n,e,t){let i=new Se,s=new yt,r={value:null},a=new dn({uniforms:{plate:r,travel:{value:s}},depthWrite:!1,depthTest:!1,vertexShader:`
      varying vec2 at;
      void main() {
        at = uv;
        gl_Position = vec4(position.xy, 0., 1.);
      }
    `,fragmentShader:`
      uniform sampler2D plate;
      uniform vec4 travel;
      varying vec2 at;
      void main() {
        // Follow the projected vertical at this point, even when the
        // camera pitches or the vanishing point lies outside the frame.
        vec2 stepUV = (travel.xy - (2. * at - 1.) * travel.w) * .5;
        vec3 light = vec3(0.);
        for (int i = -12; i <= 12; ++i) {
          float t = float(i) / 25.;
          vec2 pos = at + stepUV * (t / (1. + t * travel.w));
          vec3 c = texture2D(plate, pos).rgb;
          light += c * c;
        }
        // Average the light, so narrow gold veins retain their warmth.
        gl_FragColor = vec4(sqrt(light / 25.), 1.);
      }
    `}),o=new at(new ti(2,2),a);return o.frustumCulled=!1,(c,l)=>{let h=t*Math.tanh(c*.036/t);if(h<.002)return;n.getDrawingBufferSize(i);let u=r.value;if(!u||u.image.width!==i.x||u.image.height!==i.y){u?.dispose();let d=new eo(i.x,i.y);d.minFilter=d.magFilter=un,r.value=d}n.copyFramebufferToTexture(r.value),s.set(0,h,0,0).applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix).divideScalar(l),n.render(o,e)}}var lb=Ye.bed({type:"bandpass",frequency:300,q:.5,wet:.6}),hb=Ye.bed({type:"bandpass",frequency:1300,q:.8,wet:.4});function Rh({from:n,to:e,seconds:t,loud:i,hiss:s=0,cut:r=900,far:a=1}){if(!Ye.isAwake)return;let{audio:o,dry:c,hall:l,noise:h,gain:u}=Ye.inside,d=o.currentTime,f=u(i,c);f.connect(u(a,l)),f.gain.setValueAtTime(i,d),f.gain.exponentialRampToValueAtTime(1e-4,d+t);let m=new OscillatorNode(o,{frequency:n});if(m.frequency.setValueAtTime(n,d),m.frequency.exponentialRampToValueAtTime(e,d+t*.6),m.connect(f),m.start(d),m.stop(d+t),!s)return;let v=new AudioBufferSourceNode(o,{buffer:h}),p=u(s,f);p.gain.setValueAtTime(s,d),p.gain.exponentialRampToValueAtTime(1e-4,d+t*.5),v.connect(new BiquadFilterNode(o,{type:"lowpass",frequency:r})).connect(p),v.start(d,Math.random(),t)}var Bn={turn(n,e){lb.set({loud:.05+n*.5,frequency:260+n*800}),hb.set({loud:e*.12})},thud:n=>Rh({from:74,to:29,seconds:1.7,loud:.4+n*.6,hiss:1.2,cut:320+n*500,far:.8}),crack:n=>Rh({from:210+n*260,to:60+n*60,seconds:.2,loud:.4,hiss:2.4,cut:2600,far:.4}),snap:n=>Rh({from:330-n*120,to:160,seconds:.12,loud:.24,hiss:1.4,cut:3600,far:.4}),slide:n=>Ye.air({from:170,to:240,seconds:n,loud:.5,attack:.15,q:2.2}),strike:()=>Rh({from:900+Math.random()*500,to:620,seconds:.09,loud:.07,hiss:1.5,cut:7e3,far:.4}),theme(n=.62){[...dh,...Ed].forEach((e,t)=>{let i=t*n+(t>3?n*.5:0);Ye.note("wood",e,{loud:.42,late:i,wet:1}),Ye.note("deep",e,{loud:.3,late:i,wet:.9}),Ye.note("ice",e+12,{loud:.05,late:i,wet:1})})}};var pa=(n,e=.6,t=0)=>fa(new fn({color:n,roughness:e,metalness:t}),{rim:1.6,carve:.1,grain:.5});function ub(){let n=new Yt,e=pa("#1f7f7c",.34,.1),t=pa("#191c20",.5),i=new fn({color:"#2b3d47",roughness:.12,metalness:.4}),s=pa("#d8d4cc",.3,.3),r=(c,l,h,u)=>{let d=new Xr;d.moveTo(...c[0]);for(let v of c.slice(1))v.length===2?d.lineTo(...v):d.bezierCurveTo(...v);let f=new po(d,{depth:l,bevelEnabled:!0,bevelSize:h,bevelThickness:h,bevelSegments:5,curveSegments:20});f.translate(0,0,-l/2);let m=new at(f,u);return n.add(m),m};r([[-1.55,.36],[1.52,.36],[1.64,.4,1.66,.62,1.6,.7],[1.5,.84,1,.86,.78,.88],[-1.3,.9],[-1.62,.9,-1.68,.4,-1.55,.36]],1.2,.12,e),r([[-1.2,.9],[.86,.88],[.7,.98,.42,1.32,.3,1.38],[.1,1.46,-.8,1.46,-.95,1.38],[-1.1,1.3,-1.2,1,-1.2,.9]],1.08,.06,i),r([[.34,1.4],[.1,1.53,-.84,1.53,-1.02,1.4],[-.9,1.44,-.7,1.45,-.36,1.45],[0,1.45,.2,1.44,.34,1.4]],1.12,.055,e);let a=(c,l,h,u,d=.09)=>[1,-1].forEach(f=>{let m=new at(new Cn(d,u,.07,2,.03),e);m.position.set(c,l,f*.585),m.rotation.z=h,n.add(m)});a(.6,1.14,.72,.66),a(-.32,1.17,0,.56,.1),a(-1.12,1.15,-.2,.56,.16);for(let[c,l]of[[1,1],[1,-1],[-1.02,1],[-1.02,-1]]){let h=new at(new qs(.225,.095,14,32),t),u=new at(new Li(.17,.19,.1,28).rotateX(Math.PI/2),s),d=new at(new Li(.385,.385,.06,32).rotateX(Math.PI/2),t);d.position.set(c,.38,l*.7),h.position.set(c,.32,l*.72),u.position.set(c,.32,l*.73),n.add(d,h,u)}let o=new fn({color:"#fff3d8",roughness:.3,emissive:"#ffd48a",emissiveIntensity:0});for(let c of[1,-1]){let l=new at(new go(.13,20,14),o);l.scale.x=.55,l.position.set(1.66,.66,c*.47);let h=new at(new Cn(.05,.16,.1,2,.02),pa("#b3261a",.4));h.position.set(-1.72,.68,c*.5);let u=new at(new Cn(.16,.035,.03,2,.012),s);u.position.set(-.16,.8,c*.73),n.add(l,h,u)}for(let c of[1.72,-1.72]){let l=new at(new Cn(.1,.1,1.36,3,.045),s);l.position.set(c,.42,0),n.add(l)}for(let[c,l,h,u,d]of[[.52,.68,.014,.42,-.1],[-.34,.68,.014,.42,0],[.11,.47,.84,.014,0]]){let f=new at(new ei(h,u,.01),t);f.position.set(c,l,.718),f.rotation.z=d,n.add(f)}return{group:n,lamp:o}}function db(){let n=new Yt,e=pa("#2c2a2a",.75),t=new at(new Cn(.62,.98,.5,3,.03),e);t.position.y=.49;let i=new Yt,s=new at(new Cn(1.34,.07,.86,3,.02),e),r=Object.assign(document.createElement("canvas"),{width:1024,height:640}),a=r.getContext("2d"),o=new Pi(r);o.colorSpace=_n,o.anisotropy=8;let c=(m,v,p)=>{a.save(),a.translate(m,v),a.scale(p,p),a.beginPath(),a.moveTo(-50,0),a.lineTo(-48,-20),a.lineTo(-30,-23),a.quadraticCurveTo(-24,-44,-10,-44),a.lineTo(12,-44),a.quadraticCurveTo(22,-40,30,-23),a.quadraticCurveTo(50,-22,50,0),a.fill();for(let g of[-28,28])a.beginPath(),a.arc(g,1,11,0,7),a.fill();a.restore()};function l(m){a.fillStyle="#f3ecdc",a.fillRect(0,0,1024,640);let v=a.createLinearGradient(420,0,604,0);v.addColorStop(0,"rgb(120 100 70 / 0)"),v.addColorStop(.5,"rgb(90 70 45 / .55)"),v.addColorStop(1,"rgb(120 100 70 / 0)"),a.fillStyle=v,a.fillRect(420,0,184,640),a.strokeStyle="rgb(60 50 40 / .5)",a.lineWidth=7,a.lineCap="round";for(let p of[70,580])for(let g=0;g<6;g++)if(!(p>500&&(g===2||g===3))){a.beginPath();for(let y=0;y<=30;y++)a.lineTo(p+y*12,90+g*92+Math.sin(y*1.9+g*2+p)*7);a.stroke()}a.fillStyle="#1d1813",c(660,338,1.35),a.font="700 66px Martian",a.fillText(l.note??"",755,338,216),m>0&&(a.strokeStyle="#ff5a0a",a.lineWidth=20,a.beginPath(),a.moveTo(570,330),a.lineTo(570+425*m,330-24*m),a.stroke()),o.needsUpdate=!0}let h=new ti(1.24,.78,48,1),u=h.attributes.position;for(let m=0;m<u.count;m++){let v=Math.abs(u.getX(m))/.62;u.setZ(m,.06+.075*Math.sin(Math.min(1,v*1.1)*Math.PI)**.8*(1-v*.35))}h.computeVertexNormals();let d=new at(h.rotateX(-Math.PI/2),new fn({map:o,roughness:.9,side:ni})),f=new at(new Cn(1.3,.05,.82,2,.02),pa("#7c2f14",.6));return f.position.y=.05,d.position.y=.01,i.add(s,f,d),i.position.y=1.03,i.rotation.x=.5,n.add(t,i),{group:n,draw:l}}function Yd(n,e){let t=Object.assign(document.createElement("canvas"),{width:128,height:128}),i=t.getContext("2d"),s=i.createRadialGradient(64,64,8,64,64,64);s.addColorStop(0,"rgb(0 0 0 / .85)"),s.addColorStop(1,"rgb(0 0 0 / 0)"),i.fillStyle=s,i.fillRect(0,0,128,128);let r=new at(new ti(n,e).rotateX(-Math.PI/2),new us({map:new Pi(t),transparent:!0,depthWrite:!1}));return r.position.y=.012,r}function km(){let n=new Yt,e=Eh({seed:5,look:{garment:"coat",head:"none",hair:"bob",scarf:!0,satchel:!1,beard:0},colors:{coat:"#e9e2d3",accent:"#1f7f7c",legs:"#2b3040",hair:"#3a2419"}}),t=Eh({seed:9,look:{garment:"jacket",head:"none",hair:"short",scarf:!1,satchel:!1,beard:0,height:1.8},colors:{coat:"#5b4a7d",accent:"#5b4a7d",legs:"#23252e",hair:"#2c1a14",trim:"#2a2230"}}),i=Eh({seed:14,look:{garment:"coat",head:"none",hair:"short",glasses:!0,scarf:!1,satchel:!1,belt:!1},colors:{coat:"#3d4a63",hair:"#d8d0c4",legs:"#23252e"}}),s=ub(),r=db(),a=[e,t,i];for(let l of a)l.group.add(Yd(1.1,1.1)),n.add(l.group);s.group.add(Yd(4.4,2.6)),r.group.add(Yd(1.6,1.4)),n.add(s.group,r.group);let o=new xs("#ff6a1c",0,0,1.6),c=[new Mo("#f2f1ee","#6b5a4e",2.1),new Eo("#fff1dc",2.6)];return c[1].position.set(-5.5,6.2,5.6),{group:n,you:e,buyer:t,clerk:i,car:s,desk:r,glow:o,lights:c,show(...l){let h={you:e.group,buyer:t.group,clerk:i.group,car:s.group,desk:r.group};for(let[u,d]of Object.entries(h))d.visible=l.includes(u);n.visible=l.length>0},update(l){if(n.visible)for(let h of a)h.group.visible&&h.update(l)}}}var zm={en:{title:"Take It Back",paid:"You sell your car. The buyer pays in bitcoin. A week later he calls you. \u201CI\u2019m cancelling the payment.\u201D",call:"What does his call change? Not a single line.",book:"Imagine one person keeping the only book. They could cross out a line. With Bitcoin, many computers check the payment independently.",stepOne:"Your payment goes on a page alongside others. In Bitcoin a page like this is called a block.",stepTwo:"Each block carries a digital fingerprint of the previous one. Change one digit and the reference in the next block no longer fits. The change shows.",stepThree:"The people working on new blocks are called miners. Their machines make many attempts to find a valid proof of work. The result is quick to check.",pace:"When a miner succeeds is a matter of chance. The difficulty adjusts periodically. The target is one block every ten minutes on average.",race:"This change fails the checks. Even another valid chain would have to catch up with all that work. And everyone else keeps building.",fork:"Back to the day of the sale. Two miners find valid blocks almost simultaneously. Only one includes the payment for your car.",choice:"One computer sees the block on the left first. The payment has one confirmation. The other sees the block on the right first. There, it has none.",work:"Another block lands on the right. Of the valid chains, the one with the most accumulated work wins. Both computers follow it. The confirmation is gone.",again:"The payment is still valid. Here it goes into a later block. That\u2019s the first confirmation again.",deeper:"Five more blocks go on top. Count the block with your payment too. That makes six confirmations.",honest:"How long would you wait before handing over a loaf of bread? What about the keys to your car?",take:"By the time he calls a week later, the tower has grown much taller. Even if you send him the money back, that\u2019s a new payment. The original is still in the book.",next:"How much new bitcoin is a miner allowed to claim on a page like that?",s1:"Payments become a page",s2:"Pages hang together",s3:"Every page takes work",cues:{pays:"pays in",talk:"cross out",called:"In Bitcoin",change:"Change one",machines:"machines",again:"result",faster:"catch up"},you:"you",buyer:"the buyer",theirs:"keeps the car",payment:"Payment for the car",carNote:"Car",returned:"A week later",later:n=>n===1?"1 day later":`${n} days later`,cancel:"\u201CI\u2019m cancelling.\u201D",pen:"If there were only one book \u2026",copy:["the book","every tower is one computer\u2019s copy"],others:"other payments",yours:"the payment for your car",page:"a page",block:"a page = a block",seal:["Digital fingerprint","links successive blocks"],old:["Part of the amount","Watch the digit one"],changed:["Edited copy","A one becomes a zero"],broken:["the padlock springs open","its number no longer fits"],after:"Later references no longer match",tries:"Miners test many possibilities",looking:"Looking for a proof",fits:"Proof verified",above:["From the change onward","a new proof for every block"],ahead:n=>["everybody else",n===1?"1 page ahead":`${n} pages ahead`],cheat:"the changed book",refused:["This version is rejected","Broken links"],depth:n=>n===0?"1 confirmation":n+1+" confirmations",fresh:"new bitcoin",truth:["The car is fictional. The historical example for the block fingerprint is Bitcoin block 57,043. The payment in it is for 10,000 BTC. A changed digit changes the fingerprint. This is a comparison of data, not a way to authorise another payment.","Wheels stand for attempts to meet the proof-of-work target. They are animated. Your device does not mine. The tower compresses the intervening blocks and the numbers on many higher levels are illustrations. A correct proof never waives the other rules, such as valid spending conditions.","On Bitcoin\u2019s main network the difficulty is normally recalculated after 2,016 blocks. It aims for about ten minutes per block on average. Our five intervals illustrate a mean. They are invented. The next interval has no appointment.","Two blocks can extend the same parent. A node works with a valid branch it knows. On learning of a valid branch with more cumulative proof of work it changes over. Blocks in our example have equal difficulty. In general it is the sum of work implied by the targets that counts, not a tally of pages or computers.","The payment can return to the set of pending transactions if it is still valid. No later inclusion is guaranteed. A block containing the payment counts as confirmation one. A suitable wait depends on the risk you are prepared to bear."]},de:{title:"Nimm es zur\xFCck",paid:"Du verkaufst dein Auto. Der K\xE4ufer bezahlt mit Bitcoin. Eine Woche sp\xE4ter ruft er dich an. \u201EIch storniere die Zahlung.\u201C",call:"Was \xE4ndert sein Anruf? Keine einzige Zeile.",book:"Stell dir vor, ein Mensch f\xFChrt das einzige Buch. Er k\xF6nnte eine Zeile streichen. Bei Bitcoin pr\xFCfen viele Rechner die Zahlung, jeder f\xFCr sich.",stepOne:"Hier landet deine Zahlung zusammen mit anderen auf einer Seite. So eine Seite hei\xDFt bei Bitcoin Block.",stepTwo:"Jeder Block tr\xE4gt den digitalen Fingerabdruck seines Vorg\xE4ngers. \xC4ndert sich eine Ziffer, passt der Verweis im n\xE4chsten Block nicht mehr. Die \xC4nderung f\xE4llt auf.",stepThree:"Wer neue Bl\xF6cke sucht, hei\xDFt Miner. Die Maschinen probieren viele M\xF6glichkeiten, bis sie einen g\xFCltigen Arbeitsnachweis finden. Das Ergebnis l\xE4sst sich schnell pr\xFCfen.",pace:"Wann jemand Erfolg hat, ist Zufall. Die Schwierigkeit passt sich regelm\xE4\xDFig an. Das Ziel ist im Mittel ein Block in zehn Minuten.",race:"Diese \xC4nderung f\xE4llt also raus. Selbst eine andere g\xFCltige Fassung m\xFCsste die ganze Arbeit aufholen. Und die anderen schreiben weiter.",fork:"Spulen wir eine Woche zur\xFCck. Zwei Miner finden fast gleichzeitig je einen g\xFCltigen Block. Nur in einem steht die Zahlung f\xFCr dein Auto.",forkRead:"Spulen wir eine Woche zur\xFCck. Zwei Mainer finden fast gleichzeitig je einen g\xFCltigen Block. Nur in einem steht die Zahlung f\xFCr dein Auto.",choice:"Ein Rechner sieht den linken Block zuerst. Die Zahlung hat eine Best\xE4tigung. Der andere sieht den rechten zuerst. Dort hat sie noch keine.",work:"Rechts kommt ein Block dazu. Von den g\xFCltigen Ketten z\xE4hlt die mit der meisten angesammelten Arbeit. Beide Rechner folgen ihr. Die Best\xE4tigung ist weg.",again:"Die Zahlung ist weiterhin g\xFCltig. Hier kommt sie sp\xE4ter wieder in einen Block. Das ist wieder die erste Best\xE4tigung.",deeper:"F\xFCnf weitere Bl\xF6cke kommen dazu. Der Block mit deiner Zahlung z\xE4hlt mit. Zusammen sind das sechs Best\xE4tigungen.",honest:"Wie lange w\xFCrdest du warten, bevor du ein Brot \xFCber die Theke reichst? Und die Schl\xFCssel f\xFCr dein Auto?",take:"Beim Anruf eine Woche sp\xE4ter ist der Turm viel h\xF6her. Selbst wenn du ihm das Geld zur\xFCckschickst, ist das eine neue Zahlung. Die alte bleibt im Buch.",next:"Und wie viele neue Bitcoin darf ein Miner sich auf so einer Seite gutschreiben?",s1:"Zahlungen werden zur Seite",s2:"Die Seiten h\xE4ngen zusammen",s3:"Jede Seite macht Arbeit",cues:{pays:"bezahlt mit",talk:"Zeile streichen",called:"bei Bitcoin",change:"\xC4ndert",machines:"Maschinen",again:"Ergebnis",faster:"aufholen"},you:"du",buyer:"der K\xE4ufer",theirs:"beh\xE4lt das Auto",payment:"Zahlung f\xFCrs Auto",carNote:"Auto",returned:"Eine Woche sp\xE4ter",later:n=>n===1?"1 Tag sp\xE4ter":`${n} Tage sp\xE4ter`,cancel:"\u201EIch storniere.\u201C",pen:"Wenn es nur ein Buch g\xE4be \u2026",copy:["das Buch","jeder Turm ist die Kopie eines Computers"],others:"andere Zahlungen",yours:"die Zahlung f\xFCr dein Auto",page:"eine Seite",block:"eine Seite = ein Block",seal:["Digitaler Fingerabdruck","verkn\xFCpft zwei Bl\xF6cke"],old:["Ausschnitt aus dem Betrag","Achte auf die Eins"],changed:["Ge\xE4nderte Kopie","Aus der Eins wird eine Null"],broken:["das Schloss springt auf","seine Zahl passt nicht mehr"],after:"Die n\xE4chsten Verweise passen nicht",tries:"Miner probieren viele M\xF6glichkeiten",looking:"Suche nach einem Nachweis",fits:"Nachweis gepr\xFCft",above:["Ab der \xC4nderung","f\xFCr jeden Block ein neuer Nachweis"],ahead:n=>["alle anderen",n===1?"1 Seite voraus":`${n} Seiten voraus`],cheat:"das ge\xE4nderte Buch",refused:["Diese Fassung scheidet aus","Die Verweise passen nicht"],depth:n=>n===0?"1 Best\xE4tigung":n+1+" Best\xE4tigungen",fresh:"neue Bitcoin",truth:["Das Auto ist erfunden. Das historische Beispiel f\xFCr den Fingerabdruck ist Bitcoin-Block 57.043. Darin steht eine Zahlung \xFCber 10.000 BTC. \xC4ndert sich eine Ziffer, \xE4ndert sich der Fingerabdruck. Dadurch wird keine neue Zahlung autorisiert.","Die R\xE4der zeigen als Animation, wie Miner viele M\xF6glichkeiten ausprobieren. Dein Ger\xE4t betreibt kein Mining. Der Turm verk\xFCrzt die Geschichte, viele Ziffern in den oberen Etagen sind gezeichnet. Auch ein g\xFCltiger Arbeitsnachweis ersetzt keine der \xFCbrigen Pr\xFCfungen, zum Beispiel die der Ausgabebedingungen.","Im Bitcoin-Hauptnetz wird die Schwierigkeit in der Regel alle 2.016 Bl\xF6cke angepasst. Das Ziel sind etwa zehn Minuten je Block im Durchschnitt. Die f\xFCnf Zeitabst\xE4nde im Film sind ein erfundenes Rechenbeispiel. Der n\xE4chste Block hat keinen Termin.","Zwei Bl\xF6cke k\xF6nnen an denselben Vorg\xE4nger anschlie\xDFen. Kennt ein Rechner einen g\xFCltigen Zweig mit mehr angesammelter Arbeit, wechselt er dorthin. Im Film ist die Schwierigkeit aller gezeigten Bl\xF6cke gleich. Allgemein z\xE4hlt die Summe der Arbeit, die sich aus den jeweiligen Zielwerten ergibt. Weder die Zahl der Rechner noch die blo\xDFe Zahl der Seiten entscheidet.","Bei einem Wechsel kann die Zahlung wieder in die Warteliste kommen, sofern sie weiterhin g\xFCltig ist. Ob sie sp\xE4ter aufgenommen wird, bleibt offen. Der Block mit der Zahlung z\xE4hlt schon als erste Best\xE4tigung. Wie lange jemand warten m\xF6chte, h\xE4ngt vom jeweiligen Risiko ab."]}};var Ch={en:{paid:7.18,call:3.07,book:8.89,stepOne:6.64,stepTwo:10.1,stepThree:8.21,pace:8.6,race:7.42,fork:8.91,choice:10.37,work:10.63,again:6.39,deeper:7.18,honest:5.93,take:10.74,next:4.4},de:{paid:7.89,call:2.81,book:8.05,stepOne:5.81,stepTwo:8.98,stepThree:9.19,pace:7.51,race:7.77,fork:7.9,choice:8.03,work:8.8,again:6.08,deeper:6.2,honest:4.85,take:7.51,next:3.88}};var At=560,pb="0123456789abcdef",ci=n=>{let e=Math.sin(n*127.1)*43758.5453;return e-Math.floor(e)},Xm=document.querySelector("canvas"),Hm=document.querySelector("#mist"),ga=new ch({canvas:Xm,antialias:!0,powerPreference:"high-performance"});ga.setClearColor(14473425);var Fh=new Xa;Fh.fog=new Wa(14473425,0,60);var kn=new En(34,1,.3,2e3),mb=Bm(ga,kn,bt),qm=await Im(),dr=Nm(qm),$d=Math.min(innerWidth,innerHeight)<600,Lh=Um($d?700:1700,$d?9.5:8.6),qt=qd(qm),jd=Array.from({length:40},()=>Object.assign(qd(),{visible:!1})),xa=Om(),Is=Rm(Mi),Bt=km();Bt.group.scale.setScalar(.62);Bt.show();qt.add(Bt.glow);Fh.add(Fm(kn),dr.mesh,Lh.group,qt,...jd,Is.group,xa.points,Bt.group,...Bt.lights);var Jd={far:10},Et={x:0,y:0,yaw:.4,pitch:.2,far:.5,open:0},le={isFree:!0,pull:0,digit:0,hover:0,isBlank:!0,spin:0,heat:0,forging:0,broken:-1,whole:1/0,ownTop:-1,othersTop:-1,fell:9,answer:0,shake:0,jolt:0,wind:0,speed:0,distance:0,glow:new Map,safer:0,lock:{shut:0,spin:0,isThere:!1},latest:new Map,isTrying:!1,crossed:0},Nh,cn="opening";function Qd(n){return n<60?ai+n:n>At-60?Od-(At-n):Math.round(Ft(ai+60,Od-60,(n-60)/(At-120)))}function gb(n){let e=Qd(n),t=n>=0&&n<=le.broken&&n<le.whole;if(t&&Nh?.has(e))return Nh.get(e);if(!t&&As.has(e))return As.get(e);let i=t?0:Math.round(8+11*sn(n/At)),s="0".repeat(i);for(let r=i;r<64;r++)s+=pb[Math.floor(ci(n*71.7+r*3.1+(t?9:0))*16)];return s}var xb=n=>Math.round(n).toLocaleString(Kt.language),Vm=Array(ss).fill(0);function _b(n,e){for(let t=0;t<ss;t++){let i=Math.floor(n/10**(ss-1-t))%10;Vm[t]=i/10*Math.PI*2+e*e*(5+t*2.6)*(t%2?-1:1)}return Vm}var ma={x:0,y:0,z:0,yaw:0,roll:0};function vb(n,e,t,i,s){let r=e===0?le.lock:le.latest.get(e);if(s||!le.lock.isThere)return Is.hide(n);let a=r?r.shut:i?1-vd(t*1.6,2.4):1;e===0&&le.isTrying&&(a+=.34*Math.max(0,Math.sin(xe.time*7.5))**6);let o=gm(Qd(e))??Math.floor(ci(e*3.3)*99999);Is.set(n,ma,a,_b(o,e===0&&le.isTrying?pt?.1:Math.sqrt(xe.time%73):r?.spin??0))}async function ef(n,e,t=.3){n.shut=0;let i=0;await xe.during(e,s=>{n.spin=1.6*(1-s),t&&s*e*14>i&&(i++,Ye.note("wood",76+i%3,{loud:.05*(t/.3)}))}),n.spin=0,await xe.during(.13,s=>n.shut=s),n.shut=1,t&&(Bn.snap(0),Ye.note("ice",74,{loud:t*.6,wet:.7}))}var Zd=Array(Mi).fill(),Gm=0;function yb(n){let e=Math.floor(Et.y/bt)-Math.floor(Mi*.42);for(let r=0;r<Mi;r++){let a=e+r,o=(a%Mi+Mi)%Mi,c=a===0,l=a>=0&&a<=le.broken&&a<le.whole,h;c&&(h=le.isBlank?"":le.digit>.5&&!(le.whole<=0)?Nh.get(ai):As.get(ai));let u=c?`0${h}${Kt.language}`:`${a}${l}${Kt.language}`;Zd[o]!==u&&(a>0&&Math.abs(a*bt-Et.y)<26&&Zd[o]===`${a}${!l}${Kt.language}`&&n-Gm>.03&&((l?Bn.crack:Bn.snap)(sn(a/30)),Gm=n),Zd[o]=u,dr.write(o,h??gb(a),xb(Qd(a)).padStart(7).replace(/[^\d.,]/g," ")));let d=l?sn((le.broken-a)/3.2):le.whole<1/0?1-sn((a-le.whole)/2.4):0,f=a>0?l?Math.sin(Math.min(1,d*1.15)*1.9)*1.06:yn(d)*(a<=le.broken?1:0):0,m=a*3.7,v=a*bt;if(a>=le.ownTop+1)v=c&&le.hover>0?v+le.hover:-900;else if(a>le.ownTop){let w=le.ownTop-a+1,b=le.latest.get(a)?.descent;v+=b?(1-w)*(1+.46*w)*b:(1-w*w)*13}let p=c?le.forging*.012*Math.sin(n*61)*(pt?0:1):0;Object.assign(ma,{x:(ci(m)-.5)*.62*f+p,y:v,z:(ci(m+1)-.5)*.62*f,yaw:(ci(m+2)-.5)*.36*f,roll:(ci(m+3)-.5)*.022*f}),vb(o,a,d,l,v<-800),dr.place.setXYZW(o,ma.x,v,ma.z,o);let g=(le.glow.get(a)??0)+le.safer*sn((le.ownTop-a)/6)*.35,y=le.latest.get(a)?.shut??1;dr.pose.setXYZW(o,ma.yaw,ma.roll,c?le.heat+g:l?Math.max(0,1-d*3)*1.6:.2+.8*y+g,c?le.spin:l&&d<1?1-d*.8:y<1?1:0)}Is.done(),dr.place.needsUpdate=dr.pose.needsUpdate=!0;let{hole:t,open:i,hot:s}=dr.material.uniforms;t.value=e<=0?0:-9,i.value=sn(le.pull*3),s.value=Math.max(le.forging,le.pull>0&&le.pull<1.1?.35:0)}var Mb=n=>({x:.55+n*3.5,y:le.hover,z:0});function bb(n){if(qt.set.roll.value=yn(le.digit),le.isFree)return;let{x:e,y:t,z:i}=Mb(le.pull),s=le.jolt*(Math.sin(n*47)*.012+Math.sin(n*71)*.01)*(pt?0:1);qt.position.set(e+le.jolt*.07*Math.max(0,Math.sin(n*5))**3,t+s,i),qt.rotation.set(0,0,0),qt.scale.setScalar(1),qt.set.slide.value=.52}var xe=L0({highest:$d?1.6:2,resize({W:n,H:e,ratio:t}){ga.setPixelRatio(t),ga.setSize(n,e,!1),kn.aspect=n/e,kn.setViewOffset(n,e,0,e*(n<e*.95?.1:.085),n,e);let i=Math.tan(34*Math.PI/360);Jd.far=Math.max(3.05/i,3.55/(i*kn.aspect)),xa.size.value=e*t/i},step(n,e){le.fell+=n,le.shake=P0(le.shake,0,n,4),le.answer=Math.max(0,le.answer-n*.5);for(let[t,i]of le.glow)i<.01?le.glow.delete(t):le.glow.set(t,i*Math.exp(-n*1.5));if(le.forging>.3&&Math.random()<n*7){Bn.strike();for(let t=0;t<3;t++)xa.throw([-.92+(Math.random()-.5)*1.2,-.2,2.35],[(Math.random()-.5)*5,1+Math.random()*4,1+Math.random()*3],1,.7)}Bt.update(n),bb(e),yb(e),xa.move(n),Bn.turn(le.wind,le.forging),Sb(e),$m()},draw(){xe.isBlind||(ga.render(Fh,kn),le.speed>0&&mb(le.speed,le.distance))}}),Kt=tm(xe,Ye,zm,()=>queueMicrotask(Eb)),Pn=Q0(xe,Ye,Kt,Ch),fr=nm(xe,Pn,Kt),{tell:rs}=Pn;Xm.addEventListener("pointerdown",()=>xe.touched());function Sb(n){let e=34+16*Et.open;Math.abs(kn.fov-e)>.01&&(kn.fov=e,kn.updateProjectionMatrix()),Kn.sea.value=Ft(Math.max(-12,Et.y-27),Et.y-27,Et.open),Kn.thick.value=Ft(.017*Math.min(1,10.5/Jd.far),.0034,Et.open),Kn.time.value=n,Fh.fog.far=Ft(60,320,Et.open);let t=pt?.2:1,i=Et.yaw+Math.sin(n*.21)*.022*t,s=Et.pitch+Math.sin(n*.17)*.012*t,r=Jd.far*(xe.isTall&&Et.far>1?1+(Et.far-1)*.55:Et.far);le.distance=Math.max(1,r-ur*.6);let a=le.shake*.06*(pt?0:1);kn.position.set(Et.x+Math.sin(i)*Math.cos(s)*r+Math.sin(n*71)*a,Et.y+Math.sin(s)*r+Math.sin(n*83)*a,Math.cos(i)*Math.cos(s)*r),kn.lookAt(Et.x,Et.y,0),kn.updateMatrixWorld(),Object.assign(Lh.shared.top,{value:le.othersTop*bt+bt/2}),Lh.shared.fall.value=le.fell,Lh.shared.answer.value=le.answer}var _a=0;function Hi(n,e,t=yn){let i=++_a,s={...Et};return xe.during(e,r=>{if(i===_a)for(let a of Object.keys(n))Et[a]=Ft(s[a],n[a],t(r))})}async function Ps(n,e){await xe.during(.5,t=>Hm.style.opacity=Jt(t)),_a++,wb(),n(),Object.assign(Et,e),await xe.wait(.12),xe.during(.8,t=>Hm.style.opacity=1-Jt(t))}async function Kd(n,e){if(pt)return Ps(()=>{},{open:0,...n});let t=++_a,i={...Et},s=n.y>i.y;await xe.during(e,r=>{if(t!==_a)return;let a=yn(r);for(let o of Object.keys(n))Et[o]=Ft(i[o],n[o],a);Et.open=sn(Et.y/(At*bt))**8,s&&(Et.pitch=Ft(i.pitch,n.pitch,a)-.18*Math.sin(a*Math.PI)),le.speed=Math.abs(n.y-i.y)*30*r*r*(1-r)**2/e,le.wind=Math.sin(r*Math.PI)}),le.speed=0,le.wind=0}var Be=(n,e)=>xe.isTall?n:e,nc=(n,e={})=>({x:0,y:n*bt,yaw:1.06,pitch:.3,far:3.1,open:1,...e}),Dh=new B,gn=(n,e,t)=>(Dh.set(n,e,t).project(kn),{x:(Dh.x+1)*xe.W/2,y:(1-Dh.y)*xe.H/2}),Ym=n=>gn(Math.cos(Et.yaw)*2.7,n,-Math.sin(Et.yaw)*2.7),Ih=(n,e,t)=>()=>{let{position:i,scale:s}=Bt.group;return gn(i.x+n*s.x,i.y+e*s.x,i.z+t*s.x)},Zm=n=>()=>gn(Be(Is.at.x,-1.62),n*bt+Be(-.98,-.56),2.3),Oh=(n=0,e=0,t=0)=>()=>{let i=Dh.set(n,e,t).applyMatrix4(qt.matrixWorld);return gn(i.x,i.y,i.z)},pr=[];function kt(n,e,t="right",i=""){let s=Object.assign(document.createElement("p"),{className:`tag ${i}`});s.append(document.createElement("span")),document.body.append(s);let r={box:s,at:n,side:t,lines:e,off:xe.H<480?16:24};return pr.push(r),va(r),$m(),requestAnimationFrame(()=>requestAnimationFrame(()=>r.isGone||s.classList.add("shown"))),r}function va({box:n,lines:e}){let t=typeof e=="function"?e():Kt.of(e),[i,s]=Array.isArray(t)?t:[t];n.firstChild.replaceChildren(i,...s?[Object.assign(document.createElement("small"),{textContent:s})]:[])}function Bh(n,e,t){n.lines=e,t!==void 0&&(n.box.className=`tag shown ${t}`),va(n)}function en(...n){for(let e of n)!e||e.isGone||(e.isGone=!0,e.box.classList.remove("shown"),setTimeout(()=>(e.box.remove(),pr.splice(pr.indexOf(e),1)),400))}var wb=()=>en(...pr);function $m(){for(let{box:n,at:e,side:t,off:i}of pr){let{x:s,y:r}=e(),[a,o]=[n.offsetWidth,n.offsetHeight],c=t==="right"?s+i:t==="left"?s-i-a:s-a/2,l=t==="up"?r-i*.7-o:t==="down"?r+i*.7:r-o/2;n.dataset.side=t,n.style.transform=`translate(${Math.round(sn(c,10,Math.max(10,xe.W-a-10)))}px, ${Math.round(Math.max(8,l))}px)`}}function Eb(){Kt.of&&(Bt.desk.draw.note=Kt.of("carNote"),Bt.desk.draw(le.crossed??0),pr.forEach(va))}function ya(n,e,t=xe.time){let s=Kt.of(n).indexOf(Kt.of("cues")[e]);if(s<0)throw new Error(`${n} does not say ${e}`);return xe.wait(Math.max(0,t+Pn.at(n,s)-xe.time))}function Tb(n){let e=new Qe().multiplyMatrices(kn.projectionMatrix,kn.matrixWorldInverse).elements,t=r=>e[r+1]-1.025*e[r+3],s=((.5*ur+.25)*(Math.abs(t(0))+Math.abs(t(8)))-t(12))/t(4);return Math.max(bt,s+1.2-n*bt)}async function tf(n=.4,{loud:e=.6,tries:t=.4}={}){let i=le.ownTop,s=i+1,r={shut:0,spin:1.6,descent:Tb(s)};le.latest.set(s,r),await xe.during(n,a=>le.ownTop=i+a),le.ownTop=i+1,le.shake=.3,Bn.thud(e),await ef(r,t,e*.5),le.glow.set(s,2.2),le.latest.delete(s)}async function Uh(n=1){le.othersTop++,le.fell=0,await xe.wait(.62),Bn.thud(n),le.shake=Math.max(le.shake,.3)}function Ph(n,e,{heat:t=1,ghost:i=0,turn:s=Et.yaw}={}){le.isFree=!0,qt.position.set(n.x,n.y,n.z),qt.scale.setScalar(e),qt.rotation.set(0,s,0),qt.set.slide.value=0,qt.set.heat.value=t,qt.set.ghost.value=i}var Wm=(n,e,t)=>new B(n,e,t).multiplyScalar(Bt.group.scale.x).add(Bt.group.position),Ab=n=>Bt.group.position.set(0,n*bt+(bt-.09)/2,0);async function Rb(){cn="deal";let{you:n,buyer:e,car:t}=Bt;qt.set.isPlain.value=1,Bt.desk.draw.note=Kt.of("carNote"),Ab(-1),Bt.show("you","buyer","car"),t.group.position.set(-.7,0,-1.25),t.group.rotation.y=-.12,n.group.position.set(2.25,0,.7),n.group.rotation.y=-Math.PI/2+.35,e.group.position.set(.15,0,.95),e.group.rotation.y=Math.PI/2-.35,n.lookAt(e),e.lookAt(n),e.pose("reach",.7),Object.assign(Et,{x:Be(.12,.35),y:Be(.02,-.12),yaw:Be(.2,.3),pitch:.2,far:Be(.52,.52),open:0});let i=Wm(.85,1.5,1.1),s=Wm(1.72,1.35,1.05),r=.17;Ph(i,r),Bt.glow.intensity=1.6,Ye.mood("open",{loud:.45,open:700,seconds:2}),Pn.ready("paid","call","book","stepOne"),await X0(xe,{to:()=>({...Oh()(),size:70}),hold:.8,seconds:1.4});let a=[kt(Ih(2.25,1.75,.7),"you","up"),kt(()=>{let p=e.head(new B);return gn(p.x,p.y+.16,p.z)},"buyer","up")];Hi({far:Be(.47,.47),yaw:Be(.12,.2)},6);let o=rs("paid",{rest:.7});await ya("paid","pays"),en(...a),Ye.note("ice",74,{loud:.16,wet:.8}),Ye.air({from:700,to:1500,seconds:.9,loud:.05,attack:.2}),n.pose("carry",.8),await xe.during(1.1,p=>Ph({x:Ft(i.x,s.x,yn(p)),y:Ft(i.y,s.y,yn(p))+Math.sin(p*Math.PI)*.22,z:Ft(i.z,s.z,p)},r)),Ye.note("wood",62,{loud:.3}),Ye.note("glass",69,{loud:.12});let c=kt(Ih(Be(1.1,1.2),1.1,1.05),"payment","down","fire");e.pose("stand"),await xe.wait(.9);let l=1,h=kt(()=>({x:xe.W/2,y:xe.H*.16}),()=>Kt.of("later")(l),"none","dead");e.go(-.75,.35,1.5);let u=Kn.sun.value.clone(),d=new B(0,1,0);for(;l<=7;l++){va(h),Ye.note("wood",54+l,{loud:.16});let p=l-1;await xe.during(.24,g=>{pt||Kn.sun.value.copy(u).applyAxisAngle(d,(p+g)/7*Math.PI*2),Bt.lights[1].position.copy(Kn.sun.value).multiplyScalar(10)})}l=7,Kn.sun.value.copy(u),e.lookAt(n),e.pose("lift",.55),Ye.mood("tense",{loud:.45,open:420,seconds:.8}),Bh(c,"cancel","dead"),Ye.air({from:900,to:240,seconds:1,loud:.1}),n.lookAt(qt),await xe.during(.9,p=>Ph(s,r,{heat:1-Jt(p),ghost:.62*Jt(p)})),Bt.glow.intensity=0,n.lookAt(e),await xe.wait(.3),en(h);let f=kt(Ih(-1.6,1.5,-1.2),"theirs","up","dead");t.lamp.emissiveIntensity=3,Ye.note("horn",62,{loud:.1,long:.18}),Ye.note("horn",62,{loud:.1,long:.18,late:.3}),e.pose("wave"),await o,en(c,f);let m=fr("call",[["Keine","Not a single"]]);await m.until(0,.2),await xe.during(.48,p=>{Ph(s,r,{heat:Jt(p),ghost:.62*(1-Jt(p))}),Bt.glow.intensity=1.6*Jt(p)});let v=kt(Ih(Be(1.1,1.2),1.1,1.05),"payment","down","fire");await m.done,en(v),Bt.glow.intensity=0}async function Cb(){cn="book";let{buyer:n,clerk:e,desk:t,car:i}=Bt;await Ps(()=>{i.lamp.emissiveIntensity=0,qt.visible=!1,Bt.show("buyer","clerk","desk"),t.group.position.set(.1,0,.3),t.group.rotation.y=.1,e.group.position.set(1.15,0,.05),e.group.rotation.y=-Math.PI/2+.25,e.pose("write"),n.group.position.set(-1,0,.2),n.group.rotation.y=Math.PI/2-.2,n.pose("stand"),n.lookAt(e),Bt.desk.draw(0)},{x:.05,y:Be(-.02,-.08),yaw:.02,pitch:.3,far:Be(.34,.36),open:0}),Ye.mood("night",{loud:.4,open:520,seconds:1.5});let s=kt(()=>{let o=e.head(new B);return gn(o.x+.02,o.y+.17,o.z)},"pen","up"),r=rs("book",{rest:.6});Hi({far:Be(.31,.33)},4),await ya("book","talk"),n.pose("reach",.8),Ye.air({from:2400,to:3600,seconds:.6,loud:.07}),xe.during(.7,o=>Bt.desk.draw(le.crossed=o)),e.lookAt(n),await xe.wait(Ch[Kt.language].book*.1),en(s),Ye.mood("lift",{loud:.6,open:1200,seconds:1.6}),Ye.thump({note:38,loud:.6,seconds:2}),le.wind=.7,xe.during(2.6,o=>le.wind=.7*(1-o)),await Hi(nc(-1,{yaw:.75,y:-1.2}),pt?1.6:3.2);let a=kt(()=>Ym(-4.2),"copy","right");await r,await xe.wait(1.7),en(a)}async function Ib(){cn="pages",Pn.ready("stepOne","stepTwo"),await Ps(()=>{Bt.show(),qt.visible=!0,qt.set.heat.value=1,qt.set.ghost.value=0,Object.assign(le,{isFree:!1,pull:1.75,hover:1.05,isBlank:!0,heat:.25})},{x:Be(.3,.75),y:1.35,yaw:.56,pitch:.13,far:Be(1.1,1.24),open:0}),Pn.steps(["s1","s2","s3"],1),Ye.mood("open",{loud:.5,open:760,seconds:1.5}),jd.forEach((s,r)=>{let a=ci(r+3)*Math.PI*2,o=new B(Math.sin(a)*9+1,2+ci(r+40)*6,Math.abs(Math.cos(a))*6+2),c=.17+ci(r+9)*.17;(async()=>(await xe.wait(r*.115),s.visible=!0,await xe.during(1.5,l=>{let h=yn(l);s.position.set(Ft(o.x,(ci(r)-.5)*2,h),Ft(o.y,le.hover,h)+Math.sin(l*Math.PI)*.8,Ft(o.z,.6,h)),s.rotation.set((1-h)*2*ci(r+5),Et.yaw+(1-h)*3*(ci(r+6)-.5),0),s.scale.setScalar(c*Jt(l*5))}),s.visible=!1,le.heat=Math.min(.75,le.heat+.02),Ye.note("wood",[62,66,69,74,78,81][r%6],{loud:.12,wet:.7,pan:Math.sin(a)*.5})))()});let n=kt(()=>({x:xe.W*Be(.72,.2),y:xe.H*Be(.2,.17)}),"others","none","fire"),e=kt(()=>gn(Be(-1,-2),le.hover-Be(.6,0),2),"page",Be("down","left")),t=rs("stepOne",{rest:.5});await ya("stepOne","called"),Bh(e,"block"),en(n);let i=kt(Oh(Be(.4,.6),Be(.34,-.34),.78),"yours",Be("up","down"),"fire");Bn.slide(1.4),await xe.during(1.9,s=>le.pull=1.75*(1-yn(s))),Ye.note("wood",57,{loud:.4}),await t,en(e,i)}async function Pb(){cn="seals",Pn.steps(["s1","s2","s3"],2),Pn.ready("stepTwo","stepThree"),Hi({x:Be(.2,-.35),y:1,far:Be(1.05,1.24)},1.4),await xe.during(.4,s=>le.hover=1.05*(1-s*s)),Object.assign(le,{hover:0,ownTop:0,isBlank:!1,heat:.25,shake:.4}),le.lock.isThere=!0,Bn.thud(.7),xe.during(1,s=>le.spin=1-s);let n=xe.time,e=rs("stepTwo",{rest:.2}),t=kt(Zm(0),"seal",Be("down","left"));await ef(le.lock,1),le.heat=1,le.glow.set(0,2.4);for(let s=0;s<3;s++)await tf(.36,{tries:.2});await ya("stepTwo","change",n),en(t),Hi({x:Be(.95,1.25),y:.1,far:Be(1.06,1)},1.3),(async()=>{for(;le.ownTop<40;)await xe.during(.05,()=>le.ownTop+=.5);le.ownTop=le.othersTop=At})(),Bn.slide(.9),await xe.during(1,s=>le.pull=.66*yn(s)),qt.set.isPlain.value=0;let i=kt(Oh(.45,-.34,.78),"old","down","fire");await xe.wait(.82),await Lb(i),await e}async function Lb(n){cn="change",Nh??=bh(0),Ye.mood("tense",{loud:.5,open:380,seconds:.4}),Ye.note("wood",50,{loud:.5}),await xe.during(pt?.2:.45,i=>le.digit=i),le.digit=1,Bh(n,"changed","fire"),Bn.crack(0),le.shake=.5,xe.during(.9,i=>(le.spin=1-i,le.heat=1-Jt(i*1.4))),xe.during(.32,i=>le.lock.shut=1-vd(i,3));let e=kt(Be(()=>gn(Is.at.x,.62,2.3),Zm(0)),"broken",Be("up","left"),"dead");await xe.wait(2.1),le.broken=0,xe.during(5,(i,s)=>le.broken=.6+s**1.7*9).then(()=>le.broken=At+99),xe.during(2.6,i=>{Math.random()<.6&&xa.throw([(Math.random()-.5)*4,Math.min(le.broken*bt,24),2.1],[(Math.random()-.5)*2,Math.random(),Math.random()*2],0,1.8)}),await xe.wait(.7),en(e,n),qt.set.isPlain.value=1,await Hi({x:.4,y:17,pitch:pt?-.2:-.45,far:Be(1.35,1.5)},2);let t=kt(()=>gn(Be(-.9,-2.1),17.6,2),"after",Be("down","left"),"dead");await xe.wait(2),en(t)}async function Db(){cn="work",Pn.steps(["s1","s2","s3"],3),Pn.ready("stepThree","pace","race"),le.isTrying=!0,Ye.mood("dark",{loud:.45,open:480,seconds:1.2}),xe.during(1.2,a=>(le.forging=Jt(a),le.heat=.35*Jt(a))),await Hi({x:Be(-1.5,-1.15),y:Be(-.2,-.3),yaw:.34,pitch:.1,far:Be(.72,.8)},1.6);let n=kt(()=>gn(Be(Is.at.x,-.25),Be(.78,.48),2.3),"tries",Be("up","right"),"fire");await xe.wait(.6);let e=xe.time,t=rs("stepThree",{rest:.7});await ya("stepThree","machines",e-.45);let i={shut:0,spin:3};await Ps(()=>{le.latest.set(At,i),Object.assign(le,{isTrying:!1,forging:0,broken:-1,fell:9})},{x:Be(-.3,0),y:At*bt+Be(-.2,0),yaw:.5,pitch:.2,far:Be(.72,.86),open:.3}),en(n),Ye.mood("warm",{loud:.5,open:800,seconds:.8});let s=kt(()=>gn(Is.at.x,At*bt+.95,2.3),"looking","up"),r=Math.max(1.42,e+Pn.at("stepThree",Kt.of("cues").again)-xe.time-.64);await ef(i,r),Bh(s,"fits","fire"),le.latest.delete(At),le.glow.set(At,2.4),Bn.thud(.5),await t,en(s)}async function Nb(){cn="pace",Pn.noSteps();let n=cm(xe,Kt);xe.exampleMinutes=n.minutes,xe.clock=n.state,await n.fade(1);let e=fr("pace",[["Ziel","target"]],1.18),t=Math.max(.44,e.times[0]/n.minutes.length);for(let[i,s]of n.minutes.entries())await xe.during(t,r=>n.state.blocks=i+r),Ye.note("wood",46+s,{loud:.17,pan:i*.2-.4,wet:.43});await xe.during(.86,i=>n.state.mean=Jt(i)),await e.done,_a++,Object.assign(le,{broken:At+99,heat:0}),Object.assign(Et,{x:Be(.95,1.25),y:.1,yaw:.56,pitch:.13,far:Be(1.06,1),open:0}),qt.set.isPlain.value=0,Ye.mood("tense",{loud:.5,open:420,seconds:.6}),await n.fade(0),n.remove()}async function Ub(){cn="altered";let n=kt(Oh(.45,-.34,.78),"changed","down","fire");await xe.wait(1.96),en(n),qt.set.isPlain.value=1;let e=()=>({x:xe.W*.5,y:Math.max(88,xe.H*Be(.24,.17))});pt&&await Kd(nc(At),3.05);let t=kt(e,"above","none","dead");pt?await xe.wait(3.05):await Kd(nc(At),3.05),en(t)}async function Fb(){cn="race",Pn.noSteps(),Pn.ready("race","fork","choice"),Ye.mood("lift",{loud:.55,open:900,seconds:1.5}),Hi({yaw:1.35},3,r=>r);let n=xe.time,e=rs("race",{rest:.6});Uh(),await xe.wait(.5);let t=kt(Be(()=>gn(0,(At+.6)*bt,0),()=>Ym((At-1)*bt)),"cheat",Be("up","right"),"dead");await ya("race","faster",n);let i=kt(()=>({x:xe.W*Be(.5,.72),y:xe.H*Be(.13,.12)}),()=>Kt.of("ahead")(le.othersTop-At),"none","fire");Hi({x:0,y:At*bt+Be(1.6,2.2),yaw:.72,pitch:-.2,far:Be(1.5,1.5),open:.62},pt?.8:2);for(let r=0;r<8;r++)Uh(.5+r*.06),va(i),await xe.wait(.55);await e,en(i,t),await Ps(()=>{},{x:Be(0,-.1),y:(At-1.1)*bt,yaw:.5,pitch:.12,far:Be(1.05,1.18),open:.25});let s=kt(()=>gn(Be(-.9,-2.1),(At-Be(-.7,.4))*bt,2.2),"refused",Be("up","left"),"dead");await xe.wait(1.7),Ye.mood("hope",{loud:.6,open:1100,seconds:1.2}),le.answer=1,en(s),await xe.during(2,r=>le.whole=At+2.5-9*r),Ye.thump({note:38,loud:.6}),await xe.wait(.7)}async function Ob(){cn="fork",Pn.ready("work","again","deeper","honest");let n=um(xe,Kt);xe.branch=n.branch;let e=(a,o)=>xe.during(o,c=>n.state[a]=Jt(c));Ye.mood("open",{loud:.19,seconds:1.5}),await n.fade(1),Ye.cue("branches");let t=fr("fork",[["fast gleichzeitig","almost simultaneously"],["Zahlung","payment"]]);await t.until(0,.93),await e("fork",1.36),await t.until(1,.52),await e("seal",.81),Ye.cue("wood",{level:.47}),await t.done,cn="choice";let i=fr("choice",[["eine Best\xE4tigung","one confirmation"],["noch keine","none"]]);await i.until(0,.46),e("a",.72),await i.until(1,.34),await e("b",.73),await i.done,cn="more";let s=fr("work",[["g\xFCltigen","valid chains"],["Best\xE4tigung","confirmation"]],1.11);await e("more",1.31),Ye.cue("page",{level:.75}),await s.until(0,.26),await e("valid",.68),await s.until(1,.75),await e("select",1.09),await s.done,cn="again";let r=fr("again",[["in einen Block","later block"]],1.16);await r.until(0,.4),await e("again",1.33),Ye.cue("wood",{level:.6}),await r.done,await n.fade(0),n.remove()}async function Bb(){cn="deeper",await Ps(()=>Object.assign(le,{broken:-1,whole:1/0,digit:0,pull:0,heat:1,ownTop:0,othersTop:0,forging:0,safer:1,isBlank:!1,lock:{shut:1,spin:0,isThere:!0}}),{x:Be(.2,0),y:Be(3.6,3.3),yaw:.62,pitch:.1,far:Be(1.5,1.62),open:0}),Ye.mood("warm",{loud:.55,open:900,seconds:1.4});let n=kt(()=>gn(2,Be(-.4,0),Be(0,-.9)),"yours",Be("down","right"),"fire"),e=rs("deeper",{rest:1.2}),t=kt(()=>gn(-2,le.ownTop*bt/2+.6,2),()=>Kt.of("depth")(Math.max(0,Math.floor(le.ownTop+.01))),Be("up","left"));xe.isTall&&(t.at=()=>gn(-.6,le.ownTop*bt+.7,2)),await xe.wait(.5);for(let i=0;i<5;i++)await xe.wait(.15),await tf(.4,{loud:.5,tries:.18}),va(t);await e,en(n,t)}async function kb(){cn="honest",Ye.mood("alone",{loud:.31,open:460,seconds:1.4});let n=hm(xe,Kt);await n.fade(1,.8);let e=fr("honest",[["Auto","car"]],.98);await e.until(0,.43),await xe.during(.9,t=>n.state.car=Jt(t)),await e.done,await n.fade(0),n.remove()}async function zb(){cn="take",Pn.ready("take","next"),await Ps(()=>{Bt.show(),Object.assign(le,{ownTop:At,othersTop:At,fell:9,heat:1,safer:0})},nc(At+1,{yaw:1.4,far:3.3})),Ye.mood("home",{loud:.7,open:1e3,seconds:2}),Hi({yaw:1.3},1.6,i=>i),await xe.wait(.7),Uh(.6),await xe.wait(.7);let n=kt(()=>({x:xe.W*.5,y:xe.H*.14}),"returned","none"),e=rs("take",{rest:1.8});await Kd({x:Be(.6,.75),y:.05,yaw:.56,pitch:.13,far:Be(1.05,1.02)},Ch[Kt.language].take*.72),en(n),le.shake=.5,le.glow.set(0,2.6);for(let i=0;i<40;i++)xa.throw([2.1,(Math.random()-.5)*.8,(Math.random()-.5)*1.6],[2+Math.random()*4,Math.random()*3.4,(Math.random()-.5)*5],1,1.1);Bn.thud(.8),Bn.theme();let t=kt(()=>gn(2,Be(-.4,0),Be(0,-.9)),"yours",Be("down","right"),"fire");await e,await xe.wait(1.8),en(t)}async function Hb(){cn="next";let n=jd[0];await Ps(()=>{qt.visible=!1,Object.assign(le,{ownTop:At,othersTop:At,fell:9})},nc(At+1,{y:(At+1.4)*bt,far:Be(1.5,1.3),pitch:.24,yaw:.6})),Ye.mood("open",{loud:.4,open:800,seconds:2});let e=rs("next",{rest:2});await xe.wait(.3),Uh(.5),await tf(.62,{tries:.2}),n.visible=!0,le.glow.set(At+1,2.4);let t=()=>({x:0,y:(At+1)*bt+1.5,z:0});xe.until(()=>(n.rotation.y=Et.yaw+(pt?0:Math.sin(xe.time*.8)*.5),cn==="over")),await xe.during(1,s=>(n.position.set(0,Ft((At+1)*bt,t().y,I0(s)),0),n.scale.setScalar(.42*Jt(s*2)))),Ye.note("glass",74,{loud:.14,wet:.9});let i=kt(()=>gn(.7,t().y,0),"fresh","right","fire");await e,en(i),xe.during(1.2,s=>n.scale.setScalar(.42*(1-Jt(s)))),await Kt.end({from:()=>({...gn(t().x,t().y,t().z),size:70})}),cn="over"}xe.start(ga);globalThis.film=Object.assign(xe,{S:le,eye:Et,words:Kt,yard:Bt,isValid:wh,PIZZA:ai,isReal:()=>Sh(1e4)===As.get(ai)&&wh(As.get(ai))&&!wh(Sh(0))&&bh(0).size>60&&bh(0).get(ai)===Sh(0),async to(n,e=240){xe.isBlind=!0;let t=!1;for(let i=0;i<e&&!(t=!!n());i+=.05)await xe.run(.05,.05);return xe.isBlind=!1,t}});Object.defineProperties(xe,{act:{get:()=>cn},line:{get:()=>document.getElementById("together-line").textContent},tags:{get:()=>pr.filter(n=>!n.isGone).map(n=>n.box.textContent)}});await Rb();await Cb();await Ib();await Pb();await Db();await Nb();await Ub();await Fb();await Ob();await Bb();await kb();await zb();await Hb();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
