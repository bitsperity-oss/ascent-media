await document.querySelector("#together-wait img").decode().catch(() => {}); await new Promise((seen) => setTimeout(seen, 350));
var Kt=["ripple","crust","page","token","drizzle"];var $t={de:{question:"Warum kann Tom\xE1s das Brot schon herausgeben?",simple:"Auf Lightning \xE4ndern beide Seiten eines schon finanzierten Kanals ihre Anteile. F\xFCr eine solche Zahlung brauchen sie keinen neuen Bitcoin-Block. Ida hat auf dem direkten Weg zwei Punkte. Von den neun im zweiten Kanal setzt sie sieben ein.",detail:"Erst wird auf jedem Abschnitt ein eigener Betrag gebunden. Das passende Geheimnis l\xF6st die Zusage ein. Jede Station kann danach mit demselben Geheimnis ihren Anspruch geltend machen. Wenn es zum Streit kommt, l\xE4uft die Frist nahe bei Tom\xE1s zuerst ab. Die Station davor hat mehr Zeit, um ihren Betrag einzufordern.",tryIt:"Folge zuerst der Sieben, dann dem Zimtstern. Wer gibt f\xFCnf und bekommt sechs? Z\xE4hle vor und nach der Zahlung die Punkte in einem einzigen Kanal."},en:{question:"Why can Tom\xE1s hand the bread over already?",simple:"On Lightning the two sides of an existing funded channel update their balances. Such a payment needs no new Bitcoin block. Ida has two points on the direct route. In her second channel she can use seven of her nine.",detail:"Each step locks a separate amount. When the right secret fulfils the last promise, each stop in turn can use the same secret to claim its payment. In a dispute the deadline nearest to Tom\xE1s comes first. The previous stop has more time to collect its share.",tryIt:"Follow the seven first. Then follow the cinnamon star. Who gives five and receives six? Count the lights in one channel before and after the payment."},sources:[["Lightning Labs \xB7 Liquidity","https://docs.lightning.engineering/the-lightning-network/liquidity/manage-liquidity"],["BOLT 2 \xB7 HTLCs","https://github.com/lightning/bolts/blob/master/02-peer-protocol.md"],["NOAA \xB7 Return stroke","https://www.weather.gov/safety/lightning-science-return-stroke"],["BOLT 7 \xB7 Fees","https://github.com/lightning/bolts/blob/master/07-routing-gossip.md"],["Lightning Labs \xB7 HTLC","https://docs.lightning.engineering/the-lightning-network/multihop-payments/hash-time-lock-contract-htlc"],["Lightning Labs \xB7 Channels","https://docs.lightning.engineering/the-lightning-network/payment-channels/etymology"]]};var Jt={de:{slow:[0,138,160,176,192,202,226,244,256,274,310,422,430,486,506,530,568,590,614,642,740,760,784,806,836,864,886,924,1016,1032,1048,1068],idea:[0,16,32,134,158,188,214,246,274,292,324,412,444,462,490,532,556,580,600,726,742,794,834,858,876,910,936],network:[0,44,94,126,140,202,264,282,310,336,364,386,432,532,582,600,612,630,646],bank:[0,28,96,108,160,244,284,318,377,416,458,570,594,626,676,768,794,812,846,866,896,922],route:[0,32,64,164,188,222,316,370,412,420,444,458,470,506,536,574,648,664,692,706],second:[0,24,40,52,66,86,192,202,238,260,290,332,358,385,412,516,544,564,578,608,672,758,790,826,874,886,908,945,974,998,1010],problem:[0,18,32,72,88,122,164,292,320,334,348,372,398,424,440,454,488,506],stepOne:[0,28,52,76,104,120,160,274,284,304,320,352,408,508,518,534,546,558,572,598,724,738,756,790,836,866],stepTwo:[0,34,72,98,118,142,174,202,318,338,366,400,438,464,570,580,608,628,654,754,778,802,842,874,886,914],stepThree:[0,28,54,76,129,158,174,198,228,320,342,366,386,398,508,514,540,550,582,642,654,684,718,748],fees:[0,32,64,104,132,154,198,226,242,338,364,472,504,520,534,562,589,686,712,750,790,878,896,928,940,964,998,1026],safe:[0,18,30,58,88,128,146,162,258,278,308,328,426,456,476,564,582,600,652,668,700,726,842,858,908,922,948,984],quick:[0,42,54,66,182,203,227,240,290,300,418,440,460,496,526,544,558,586,684,722,744,760,782],take:[0,22,58,86,108,238,278,300,322,378,386,400],next:[0,24,66,94,118,164,174,188,216,252]},en:{slow:[0,0,66,150,182,210,254,284,300,320,406,440,456,494,512,556,604,628,650,668,770,792,828,872,900,922,946,1070,1084,1098,1122,1142],idea:[0,30,66,200,232,266,298,330,378,392,482,496,510,544,558,588,626,652,756,778,790,814,828,904,918,974,1004,1044],network:[0,62,84,116,154,168,246,314,346,380,420,436,448,472,592,636,652,676,714,734,748],bank:[0,20,38,80,116,138,160,180,192,312,358,382,414,472,504,547,624,650,678,731,828,858,872,888,908,936,964,986],route:[0,51,163,184,218,258,348,368,404,432,458,484,504,532,554,564,584,698,736],second:[0,14,40,66,192,202,216,254,274,286,312,350,392,419,450,550,574,594,612,648,690,748,776,802,848,894,914,963,998,1024,1036],problem:[0,18,48,78,112,136,172,290,320,350,376,412,434,456,478,516,536],stepOne:[0,42,68,94,136,180,198,284,318,342,368,404,426,538,576,596,618,644,674,724,744,756,794],stepTwo:[0,36,68,92,132,154,168,198,302,326,350,386,416,442,468,490,510,586,594,622,648,676,706,736,830,848,878,900,940,960,974,1e3],stepThree:[0,38,78,106,142,176,196,222,318,348,372,400,430,502,516,550,638,658,668,682,710,738,764],fees:[0,32,66,98,146,176,218,254,268,286,380,414,508,572,586,604,632,692,732,764,780,794,818,900,912,956,1074,1086,1116,1138,1166,1204,1236,1262],safe:[0,18,34,74,116,158,192,286,298,324,374,464,482,514,544,612,620,650,674,702,726,824,842,852,910,920,938,954,972,992],quick:[0,22,40,50,128,150,188,216,254,286,394,406,422,458,492,512,534,556,580,650,676,698,728,754],take:[0,54,112,220,256,296,320,370,394,438],next:[0,22,74,98,110,142,164,178,210]}};var tp=0,gd=1,ep=2;var Wa=1,np=2,Fo=3,rr=0,$n=1,Rn=2,Pr=0,Uo=1,As=2,xd=3,vd=4,or=5;var Dr=100,ip=101,sp=102,rp=103,Yc=104,op=200,ts=201,ap=202,lp=203,_d=204,qa=205,cp=206,hp=207,up=208,dp=209,fp=210,pp=211,mp=212,gp=213,xp=214,bc=0,Mc=1,Sc=2,Mo=3,wc=4,Tc=5,Ec=6,Ac=7,yd=0,vp=1,_p=2,es=0,bd=1,Md=2,Sd=3,wd=4,Td=5,Ed=6,Ad=7,ad="attached",yp="detached",Rd=300,Rs=301,ar=302,Xa=303,Ya=304,bs=1e3,Zi=1001,Rc=1002,en=1003,Zc=1004;var Cd=1005;var Qe=1006,bp=1007;var Cs=1008;var ni=1009,Id=1010,Ld=1011,Oo=1012,$c=1013,pi=1014,zn=1015,mn=1016,Jc=1017,Kc=1018,Nr=1020,Pd=35902,Dd=35899,Nd=1021,Fd=1022,Ln=1023,Ji=1026,ns=1027,Za=1028,jc=1029,lr=1030,Qc=1031;var th=1033,$a=33776,Ja=33777,Ka=33778,ja=33779,eh=35840,nh=35841,ih=35842,sh=35843,rh=36196,oh=37492,ah=37496,lh=37488,ch=37489,Qa=37490,hh=37491,uh=37808,dh=37809,fh=37810,ph=37811,mh=37812,gh=37813,xh=37814,vh=37815,_h=37816,yh=37817,bh=37818,Mh=37819,Sh=37820,wh=37821,Th=36492,Eh=36494,Ah=36495,Rh=36283,Ch=36284,tl=36285,Ih=36286;var ya=2300,Cc=2301,_c=2302,ld=2303,cd=2400,hd=2401,ud=2402;var Mp=3200;var Lh=0,Sp=1,Is="",Bn="srgb",Cr="srgb-linear",ba="linear",De="srgb";var yc=7680;var wp=519,Tp=512,Ep=513,Ap=514,Ud=515,Rp=516,Cp=517,Od=518,Bd=519,kd=35044,Bo=35048;var el="300 es",bi=2e3,So=2001;function I1(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}var L1={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(L1.Float16Array=Float16Array);function P1(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Ma(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Ip(){let n=Ma("canvas");return n.style.display="block",n}var y0={},wo=null;function Sa(...n){let t="THREE."+n.shift();wo?wo("log",t,...n):console.log(t,...n)}function Lp(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function zt(...n){n=Lp(n);let t="THREE."+n.shift();if(wo)wo("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function Ht(...n){n=Lp(n);let t="THREE."+n.shift();if(wo)wo("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function $i(...n){let t=n.join(" ");t in y0||(y0[t]=!0,zt(...n))}function Pp(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var Dp={[bc]:bc,[Sc]:Ec,[wc]:wc,[Mo]:Tc,[Mc]:Mc,[Ec]:Sc,[Ac]:Ac,[Tc]:Mo},Ki=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Un=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Nu=Math.PI/180,Ic=180/Math.PI;function cr(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Un[n&255]+Un[n>>8&255]+Un[n>>16&255]+Un[n>>24&255]+"-"+Un[t&255]+Un[t>>8&255]+"-"+Un[t>>16&15|64]+Un[t>>24&255]+"-"+Un[e&63|128]+Un[e>>8&255]+"-"+Un[e>>16&255]+Un[e>>24&255]+Un[i&255]+Un[i>>8&255]+Un[i>>16&255]+Un[i>>24&255]).toLowerCase()}function de(n,t,e){return Math.max(t,Math.min(e,n))}function D1(n,t){return(n%t+t)%t}function Fu(n,t,e){return(1-e)*n+e*t}function Ph(n){return Math.pow(2,Math.floor(Math.log2(n)))}function Dh(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Np(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=Dh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function Fp(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=Dh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var At=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=de(this.x,t.x,e.x),this.y=de(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=de(this.x,t,e),this.y=de(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(de(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(de(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},vn=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let l=i[s+0],c=i[s+1],u=i[s+2],h=i[s+3],d=r[o+0],m=r[o+1],x=r[o+2],_=r[o+3];if(h!==_||l!==d||c!==m||u!==x){let p=l*d+c*m+u*x+h*_;p<0&&(d=-d,m=-m,x=-x,_=-_,p=-p);let f=1-a;if(p<.9995){let y=Math.acos(p),E=Math.sin(y);f=Math.sin(f*y)/E,a=Math.sin(a*y)/E,l=l*f+d*a,c=c*f+m*a,u=u*f+x*a,h=h*f+_*a}else{l=l*f+d*a,c=c*f+m*a,u=u*f+x*a,h=h*f+_*a;let y=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=y,c*=y,u*=y,h*=y}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=h}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],u=i[s+3],h=r[o],d=r[o+1],m=r[o+2],x=r[o+3];return t[e]=a*x+u*h+l*m-c*d,t[e+1]=l*x+u*d+c*h-a*m,t[e+2]=c*x+u*m+a*d-l*h,t[e+3]=u*x-a*h-l*d-c*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),u=a(s/2),h=a(r/2),d=l(i/2),m=l(s/2),x=l(r/2);switch(o){case"XYZ":this._x=d*u*h+c*m*x,this._y=c*m*h-d*u*x,this._z=c*u*x+d*m*h,this._w=c*u*h-d*m*x;break;case"YXZ":this._x=d*u*h+c*m*x,this._y=c*m*h-d*u*x,this._z=c*u*x-d*m*h,this._w=c*u*h+d*m*x;break;case"ZXY":this._x=d*u*h-c*m*x,this._y=c*m*h+d*u*x,this._z=c*u*x+d*m*h,this._w=c*u*h-d*m*x;break;case"ZYX":this._x=d*u*h-c*m*x,this._y=c*m*h+d*u*x,this._z=c*u*x-d*m*h,this._w=c*u*h+d*m*x;break;case"YZX":this._x=d*u*h+c*m*x,this._y=c*m*h+d*u*x,this._z=c*u*x-d*m*h,this._w=c*u*h-d*m*x;break;case"XZY":this._x=d*u*h-c*m*x,this._y=c*m*h-d*u*x,this._z=c*u*x+d*m*h,this._w=c*u*h+d*m*x;break;default:zt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],u=e[6],h=e[10],d=i+a+h;if(d>0){let m=.5/Math.sqrt(d+1);this._w=.25/m,this._x=(u-l)*m,this._y=(r-c)*m,this._z=(o-s)*m}else if(i>a&&i>h){let m=2*Math.sqrt(1+i-a-h);this._w=(u-l)/m,this._x=.25*m,this._y=(s+o)/m,this._z=(r+c)/m}else if(a>h){let m=2*Math.sqrt(1+a-i-h);this._w=(r-c)/m,this._x=(s+o)/m,this._y=.25*m,this._z=(l+u)/m}else{let m=2*Math.sqrt(1+h-i-a);this._w=(o-s)/m,this._x=(r+c)/m,this._y=(l+u)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(de(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,u=e._w;return this._x=i*u+o*a+s*c-r*l,this._y=s*u+o*l+r*a-i*c,this._z=r*u+o*c+i*l-s*a,this._w=o*u-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(i=-i,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),u=Math.sin(c);l=Math.sin(l*c)/u,e=Math.sin(e*c)/u,this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},G=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(b0.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(b0.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*i),u=2*(a*e-r*s),h=2*(r*i-o*e);return this.x=e+l*c+o*h-a*u,this.y=i+l*u+a*c-r*h,this.z=s+l*h+r*u-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=de(this.x,t.x,e.x),this.y=de(this.y,t.y,e.y),this.z=de(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=de(this.x,t,e),this.y=de(this.y,t,e),this.z=de(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(de(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Uu.copy(this).projectOnVector(t),this.sub(Uu)}reflect(t){return this.sub(Uu.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(de(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Uu=new G,b0=new vn,Yt=class{static{this.prototype.isMatrix3=!0}constructor(t,e,i,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c)}set(t,e,i,s,r,o,a,l,c){let u=this.elements;return u[0]=t,u[1]=s,u[2]=a,u[3]=e,u[4]=r,u[5]=l,u[6]=i,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],u=i[4],h=i[7],d=i[2],m=i[5],x=i[8],_=s[0],p=s[3],f=s[6],y=s[1],E=s[4],M=s[7],S=s[2],b=s[5],g=s[8];return r[0]=o*_+a*y+l*S,r[3]=o*p+a*E+l*b,r[6]=o*f+a*M+l*g,r[1]=c*_+u*y+h*S,r[4]=c*p+u*E+h*b,r[7]=c*f+u*M+h*g,r[2]=d*_+m*y+x*S,r[5]=d*p+m*E+x*b,r[8]=d*f+m*M+x*g,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8];return e*o*u-e*a*c-i*r*u+i*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],h=u*o-a*c,d=a*l-u*r,m=c*r-o*l,x=e*h+i*d+s*m;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/x;return t[0]=h*_,t[1]=(s*c-u*i)*_,t[2]=(a*i-s*o)*_,t[3]=d*_,t[4]=(u*e-s*l)*_,t[5]=(s*r-a*e)*_,t[6]=m*_,t[7]=(i*l-c*e)*_,t[8]=(o*e-i*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return $i("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ou.makeScale(t,e)),this}rotate(t){return $i("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ou.makeRotation(-t)),this}translate(t,e){return $i("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ou.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Ou=new Yt,M0=new Yt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),S0=new Yt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function N1(){let n={enabled:!0,workingColorSpace:Cr,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===De&&(s.r=ys(s.r),s.g=ys(s.g),s.b=ys(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===De&&(s.r=bo(s.r),s.g=bo(s.g),s.b=bo(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Is?ba:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Cr]:{primaries:t,whitePoint:i,transfer:ba,toXYZ:M0,fromXYZ:S0,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Bn},outputColorSpaceConfig:{drawingBufferColorSpace:Bn}},[Bn]:{primaries:t,whitePoint:i,transfer:De,toXYZ:M0,fromXYZ:S0,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Bn}}}),n}var xe=N1();function ys(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function bo(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var io,Lc=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{io===void 0&&(io=Ma("canvas")),io.width=t.width,io.height=t.height;let s=io.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=io}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ma("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ys(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(ys(e[i]/255)*255):e[i]=ys(e[i]);return{data:e,width:t.width,height:t.height}}else return zt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},F1=0,To=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:F1++}),this.uuid=cr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Bu(s[o].image)):r.push(Bu(s[o]))}else r=Bu(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function Bu(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Lc.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(zt("Texture: Unable to serialize Texture."),{})}var U1=0,ku=new G,Zn=class n extends Ki{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Zi,s=Zi,r=Qe,o=Cs,a=Ln,l=ni,c=n.DEFAULT_ANISOTROPY,u=Is){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:U1++}),this.uuid=cr(),this.name="",this.source=new To(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new At(0,0),this.repeat=new At(1,1),this.center=new At(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Yt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ku).x}get height(){return this.source.getSize(ku).y}get depth(){return this.source.getSize(ku).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){zt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){zt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Rd)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case bs:t.x=t.x-Math.floor(t.x);break;case Zi:t.x=t.x<0?0:1;break;case Rc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case bs:t.y=t.y-Math.floor(t.y);break;case Zi:t.y=t.y<0?0:1;break;case Rc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Zn.DEFAULT_IMAGE=null;Zn.DEFAULT_MAPPING=Rd;Zn.DEFAULT_ANISOTROPY=1;var _e=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=de(t.w,-1,1);this.w=2*Math.acos(e);let i=Math.sqrt(1-e*e);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],u=l[4],h=l[8],d=l[1],m=l[5],x=l[9],_=l[2],p=l[6],f=l[10];if(Math.abs(u-d)<.01&&Math.abs(h-_)<.01&&Math.abs(x-p)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+_)<.1&&Math.abs(x+p)<.1&&Math.abs(c+m+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let E=(c+1)/2,M=(m+1)/2,S=(f+1)/2,b=(u+d)/4,g=(h+_)/4,T=(x+p)/4;return E>M&&E>S?E<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(E),s=b/i,r=g/i):M>S?M<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),i=b/s,r=T/s):S<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(S),i=g/r,s=T/r),this.set(i,s,r,e),this}let y=Math.sqrt((p-x)*(p-x)+(h-_)*(h-_)+(d-u)*(d-u));return Math.abs(y)<.001&&(y=1),this.x=(p-x)/y,this.y=(h-_)/y,this.z=(d-u)/y,this.w=Math.acos((c+m+f-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=de(this.x,t.x,e.x),this.y=de(this.y,t.y,e.y),this.z=de(this.z,t.z,e.z),this.w=de(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=de(this.x,t,e),this.y=de(this.y,t,e),this.z=de(this.z,t,e),this.w=de(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(de(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Pc=class extends Ki{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Qe,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new _e(0,0,t,e),this.scissorTest=!1,this.viewport=new _e(0,0,t,e),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new Zn({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Qe,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=t,l.height=e,l.depth=i,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=i),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new To(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},_n=class extends Pc{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},wa=class extends Zn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=en,this.minFilter=en,this.wrapR=Zi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ir=class extends Zn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=en,this.minFilter=en,this.wrapR=Zi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Gt=class n{static{this.prototype.isMatrix4=!0}constructor(t,e,i,s,r,o,a,l,c,u,h,d,m,x,_,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c,u,h,d,m,x,_,p)}set(t,e,i,s,r,o,a,l,c,u,h,d,m,x,_,p){let f=this.elements;return f[0]=t,f[4]=e,f[8]=i,f[12]=s,f[1]=r,f[5]=o,f[9]=a,f[13]=l,f[2]=c,f[6]=u,f[10]=h,f[14]=d,f[3]=m,f[7]=x,f[11]=_,f[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/so.setFromMatrixColumn(t,0).length(),r=1/so.setFromMatrixColumn(t,1).length(),o=1/so.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){let d=o*u,m=o*h,x=a*u,_=a*h;e[0]=l*u,e[4]=-l*h,e[8]=c,e[1]=m+x*c,e[5]=d-_*c,e[9]=-a*l,e[2]=_-d*c,e[6]=x+m*c,e[10]=o*l}else if(t.order==="YXZ"){let d=l*u,m=l*h,x=c*u,_=c*h;e[0]=d+_*a,e[4]=x*a-m,e[8]=o*c,e[1]=o*h,e[5]=o*u,e[9]=-a,e[2]=m*a-x,e[6]=_+d*a,e[10]=o*l}else if(t.order==="ZXY"){let d=l*u,m=l*h,x=c*u,_=c*h;e[0]=d-_*a,e[4]=-o*h,e[8]=x+m*a,e[1]=m+x*a,e[5]=o*u,e[9]=_-d*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let d=o*u,m=o*h,x=a*u,_=a*h;e[0]=l*u,e[4]=x*c-m,e[8]=d*c+_,e[1]=l*h,e[5]=_*c+d,e[9]=m*c-x,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let d=o*l,m=o*c,x=a*l,_=a*c;e[0]=l*u,e[4]=_-d*h,e[8]=x*h+m,e[1]=h,e[5]=o*u,e[9]=-a*u,e[2]=-c*u,e[6]=m*h+x,e[10]=d-_*h}else if(t.order==="XZY"){let d=o*l,m=o*c,x=a*l,_=a*c;e[0]=l*u,e[4]=-h,e[8]=c*u,e[1]=d*h+_,e[5]=o*u,e[9]=m*h-x,e[2]=x*h-m,e[6]=a*u,e[10]=_*h+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(O1,t,B1)}lookAt(t,e,i){let s=this.elements;return ui.subVectors(t,e),ui.lengthSq()===0&&(ui.z=1),ui.normalize(),Ys.crossVectors(i,ui),Ys.lengthSq()===0&&(Math.abs(i.z)===1?ui.x+=1e-4:ui.z+=1e-4,ui.normalize(),Ys.crossVectors(i,ui)),Ys.normalize(),Wl.crossVectors(ui,Ys),s[0]=Ys.x,s[4]=Wl.x,s[8]=ui.x,s[1]=Ys.y,s[5]=Wl.y,s[9]=ui.y,s[2]=Ys.z,s[6]=Wl.z,s[10]=ui.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],u=i[1],h=i[5],d=i[9],m=i[13],x=i[2],_=i[6],p=i[10],f=i[14],y=i[3],E=i[7],M=i[11],S=i[15],b=s[0],g=s[4],T=s[8],I=s[12],A=s[1],P=s[5],N=s[9],F=s[13],R=s[2],B=s[6],W=s[10],V=s[14],U=s[3],q=s[7],Q=s[11],dt=s[15];return r[0]=o*b+a*A+l*R+c*U,r[4]=o*g+a*P+l*B+c*q,r[8]=o*T+a*N+l*W+c*Q,r[12]=o*I+a*F+l*V+c*dt,r[1]=u*b+h*A+d*R+m*U,r[5]=u*g+h*P+d*B+m*q,r[9]=u*T+h*N+d*W+m*Q,r[13]=u*I+h*F+d*V+m*dt,r[2]=x*b+_*A+p*R+f*U,r[6]=x*g+_*P+p*B+f*q,r[10]=x*T+_*N+p*W+f*Q,r[14]=x*I+_*F+p*V+f*dt,r[3]=y*b+E*A+M*R+S*U,r[7]=y*g+E*P+M*B+S*q,r[11]=y*T+E*N+M*W+S*Q,r[15]=y*I+E*F+M*V+S*dt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],u=t[2],h=t[6],d=t[10],m=t[14],x=t[3],_=t[7],p=t[11],f=t[15],y=l*m-c*d,E=a*m-c*h,M=a*d-l*h,S=o*m-c*u,b=o*d-l*u,g=o*h-a*u;return e*(_*y-p*E+f*M)-i*(x*y-p*S+f*b)+s*(x*E-_*S+f*g)-r*(x*M-_*b+p*g)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],u=t[10];return e*(o*u-a*c)-i*(r*u-a*l)+s*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],h=t[9],d=t[10],m=t[11],x=t[12],_=t[13],p=t[14],f=t[15],y=e*a-i*o,E=e*l-s*o,M=e*c-r*o,S=i*l-s*a,b=i*c-r*a,g=s*c-r*l,T=u*_-h*x,I=u*p-d*x,A=u*f-m*x,P=h*p-d*_,N=h*f-m*_,F=d*f-m*p,R=y*F-E*N+M*P+S*A-b*I+g*T;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let B=1/R;return t[0]=(a*F-l*N+c*P)*B,t[1]=(s*N-i*F-r*P)*B,t[2]=(_*g-p*b+f*S)*B,t[3]=(d*b-h*g-m*S)*B,t[4]=(l*A-o*F-c*I)*B,t[5]=(e*F-s*A+r*I)*B,t[6]=(p*M-x*g-f*E)*B,t[7]=(u*g-d*M+m*E)*B,t[8]=(o*N-a*A+c*T)*B,t[9]=(i*A-e*N-r*T)*B,t[10]=(x*b-_*M+f*y)*B,t[11]=(h*M-u*b-m*y)*B,t[12]=(a*I-o*P-l*T)*B,t[13]=(e*P-i*I+s*T)*B,t[14]=(_*E-x*S-p*y)*B,t[15]=(u*S-h*E+d*y)*B,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,l=t.z,c=r*o,u=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,u*a+i,u*l-s*o,0,c*l-s*a,u*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,u=o+o,h=a+a,d=r*c,m=r*u,x=r*h,_=o*u,p=o*h,f=a*h,y=l*c,E=l*u,M=l*h,S=i.x,b=i.y,g=i.z;return s[0]=(1-(_+f))*S,s[1]=(m+M)*S,s[2]=(x-E)*S,s[3]=0,s[4]=(m-M)*b,s[5]=(1-(d+f))*b,s[6]=(p+y)*b,s[7]=0,s[8]=(x+E)*g,s[9]=(p-y)*g,s[10]=(1-(d+_))*g,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let o=so.set(s[0],s[1],s[2]).length(),a=so.set(s[4],s[5],s[6]).length(),l=so.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Pi.copy(this);let c=1/o,u=1/a,h=1/l;return Pi.elements[0]*=c,Pi.elements[1]*=c,Pi.elements[2]*=c,Pi.elements[4]*=u,Pi.elements[5]*=u,Pi.elements[6]*=u,Pi.elements[8]*=h,Pi.elements[9]*=h,Pi.elements[10]*=h,e.setFromRotationMatrix(Pi),i.x=o,i.y=a,i.z=l,this}makePerspective(t,e,i,s,r,o,a=bi,l=!1){let c=this.elements,u=2*r/(e-t),h=2*r/(i-s),d=(e+t)/(e-t),m=(i+s)/(i-s),x,_;if(l)x=r/(o-r),_=o*r/(o-r);else if(a===bi)x=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===So)x=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=h,c[9]=m,c[13]=0,c[2]=0,c[6]=0,c[10]=x,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=bi,l=!1){let c=this.elements,u=2/(e-t),h=2/(i-s),d=-(e+t)/(e-t),m=-(i+s)/(i-s),x,_;if(l)x=1/(o-r),_=o/(o-r);else if(a===bi)x=-2/(o-r),_=-(o+r)/(o-r);else if(a===So)x=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=h,c[9]=0,c[13]=m,c[2]=0,c[6]=0,c[10]=x,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},so=new G,Pi=new Gt,O1=new G(0,0,0),B1=new G(1,1,1),Ys=new G,Wl=new G,ui=new G,w0=new Gt,T0=new vn,Mi=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],u=s[9],h=s[2],d=s[6],m=s[10];switch(e){case"XYZ":this._y=Math.asin(de(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,m),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-de(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(de(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,m),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-de(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,m),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(de(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,m));break;case"XZY":this._z=Math.asin(-de(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,m),this._y=0);break;default:zt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return w0.makeRotationFromQuaternion(t),this.setFromRotationMatrix(w0,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return T0.setFromEuler(this),this.setFromQuaternion(T0,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Mi.DEFAULT_ORDER="XYZ";var Ta=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},k1=0,E0=new G,ro=new vn,ps=new Gt,ql=new G,ua=new G,z1=new G,H1=new vn,A0=new G(1,0,0),R0=new G(0,1,0),C0=new G(0,0,1),I0={type:"added"},V1={type:"removed"},oo={type:"childadded",child:null},zu={type:"childremoved",child:null},Hu=!0,Vu=!0,kn=class n extends Ki{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:k1++}),this.uuid=cr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new G,e=new Mi,i=new vn,s=new G(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Gt},normalMatrix:{value:new Yt}}),this.matrix=new Gt,this.matrixWorld=new Gt,this.matrixAutoUpdate=Hu,this.matrixWorldAutoUpdate=Vu,this.matrixWorldNeedsUpdate=!1,this.layers=new Ta,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ro.setFromAxisAngle(t,e),this.quaternion.multiply(ro),this}rotateOnWorldAxis(t,e){return ro.setFromAxisAngle(t,e),this.quaternion.premultiply(ro),this}rotateX(t){return this.rotateOnAxis(A0,t)}rotateY(t){return this.rotateOnAxis(R0,t)}rotateZ(t){return this.rotateOnAxis(C0,t)}translateOnAxis(t,e){return E0.copy(t).applyQuaternion(this.quaternion),this.position.add(E0.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(A0,t)}translateY(t){return this.translateOnAxis(R0,t)}translateZ(t){return this.translateOnAxis(C0,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ps.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?ql.copy(t):ql.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),ua.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ps.lookAt(ua,ql,this.up):ps.lookAt(ql,ua,this.up),this.quaternion.setFromRotationMatrix(ps),s&&(ps.extractRotation(s.matrixWorld),ro.setFromRotationMatrix(ps),this.quaternion.premultiply(ro.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Ht("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(I0),oo.child=t,this.dispatchEvent(oo),oo.child=null):Ht("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(V1),zu.child=t,this.dispatchEvent(zu),zu.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ps.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ps.multiply(t.parent.matrixWorld)),t.applyMatrix4(ps),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(I0),oo.child=t,this.dispatchEvent(oo),oo.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ua,t,z1),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ua,H1,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];r(t.shapes,h)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),u=o(t.images),h=o(t.shapes),d=o(t.skeletons),m=o(t.animations),x=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),d.length>0&&(i.skeletons=d),m.length>0&&(i.animations=m),x.length>0&&(i.nodes=x)}return i.object=s,i;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return $i('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Hu}static set DEFAULT_MATRIX_AUTO_UPDATE(t){$i('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Hu=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return $i('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Vu}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){$i('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Vu=t}};kn.DEFAULT_UP=new G(0,1,0);var Ue=class extends kn{constructor(){super(),this.isGroup=!0,this.type="Group"}},G1={type:"move"},Eo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ue,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ue,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ue,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let _ of t.hand.values()){let p=e.getJointPose(_,i),f=this._getHandJoint(c,_);p!==null&&(f.matrix.fromArray(p.transform.matrix),f.matrix.decompose(f.position,f.quaternion,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=p.radius),f.visible=p!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],d=u.position.distanceTo(h.position),m=.02,x=.005;c.inputState.pinching&&d>m+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=m-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(G1)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Ue;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Up={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Di={h:0,s:0,l:0},wr={h:0,s:0,l:0};function Gu(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Wt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Bn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,xe.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=xe.workingColorSpace){return this.r=t,this.g=e,this.b=i,xe.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=xe.workingColorSpace){if(t=D1(t,1),e=de(e,0,1),i=de(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=Gu(o,r,t+1/3),this.g=Gu(o,r,t),this.b=Gu(o,r,t-1/3)}return xe.colorSpaceToWorking(this,s),this}setStyle(t,e=Bn){function i(r){r!==void 0&&parseFloat(r)<1&&zt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:zt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);zt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Bn){let i=Up[t.toLowerCase()];return i!==void 0?this.setHex(i,e):zt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ys(t.r),this.g=ys(t.g),this.b=ys(t.b),this}copyLinearToSRGB(t){return this.r=bo(t.r),this.g=bo(t.g),this.b=bo(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Bn){return xe.workingToColorSpace(On.copy(this),t),Math.round(de(On.r*255,0,255))*65536+Math.round(de(On.g*255,0,255))*256+Math.round(de(On.b*255,0,255))}getHexString(t=Bn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=xe.workingColorSpace){xe.workingToColorSpace(On.copy(this),e);let i=On.r,s=On.g,r=On.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let h=o-a;switch(c=u<=.5?h/(o+a):h/(2-o-a),o){case i:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-i)/h+2;break;case r:l=(i-s)/h+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=xe.workingColorSpace){return xe.workingToColorSpace(On.copy(this),e),t.r=On.r,t.g=On.g,t.b=On.b,t}getStyle(t=Bn){xe.workingToColorSpace(On.copy(this),t);let e=On.r,i=On.g,s=On.b;return t!==Bn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Di),this.setHSL(Di.h+t,Di.s+e,Di.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Di),t.getHSL(wr),Di.s===0&&(Di.h=wr.h),wr.s===0&&(wr.h=Di.h);let i=Fu(Di.h,wr.h,e),s=Fu(Di.s,wr.s,e),r=Fu(Di.l,wr.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},On=new Wt;Wt.NAMES=Up;var ji=class extends kn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Mi,this.environmentIntensity=1,this.environmentRotation=new Mi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Ni=new G,ms=new G,Wu=new G,gs=new G,ao=new G,lo=new G,L0=new G,qu=new G,Xu=new G,Yu=new G,Zu=new _e,$u=new _e,Ju=new _e,Ao=class n{constructor(t=new G,e=new G,i=new G){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Ni.subVectors(t,e),s.cross(Ni);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Ni.subVectors(s,e),ms.subVectors(i,e),Wu.subVectors(t,e);let o=Ni.dot(Ni),a=Ni.dot(ms),l=Ni.dot(Wu),c=ms.dot(ms),u=ms.dot(Wu),h=o*c-a*a;if(h===0)return r.set(0,0,0),null;let d=1/h,m=(c*l-a*u)*d,x=(o*u-a*l)*d;return r.set(1-m-x,x,m)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,gs)===null?!1:gs.x>=0&&gs.y>=0&&gs.x+gs.y<=1}static getInterpolation(t,e,i,s,r,o,a,l){return this.getBarycoord(t,e,i,s,gs)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,gs.x),l.addScaledVector(o,gs.y),l.addScaledVector(a,gs.z),l)}static getInterpolatedAttribute(t,e,i,s,r,o){return Zu.setScalar(0),$u.setScalar(0),Ju.setScalar(0),Zu.fromBufferAttribute(t,e),$u.fromBufferAttribute(t,i),Ju.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Zu,r.x),o.addScaledVector($u,r.y),o.addScaledVector(Ju,r.z),o}static isFrontFacing(t,e,i,s){return Ni.subVectors(i,e),ms.subVectors(t,e),Ni.cross(ms).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ni.subVectors(this.c,this.b),ms.subVectors(this.a,this.b),Ni.cross(ms).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;ao.subVectors(s,i),lo.subVectors(r,i),qu.subVectors(t,i);let l=ao.dot(qu),c=lo.dot(qu);if(l<=0&&c<=0)return e.copy(i);Xu.subVectors(t,s);let u=ao.dot(Xu),h=lo.dot(Xu);if(u>=0&&h<=u)return e.copy(s);let d=l*h-u*c;if(d<=0&&l>=0&&u<=0&&l-u>0)return o=l/(l-u),e.copy(i).addScaledVector(ao,o);Yu.subVectors(t,r);let m=ao.dot(Yu),x=lo.dot(Yu);if(x>=0&&m<=x)return e.copy(r);let _=m*c-l*x;if(_<=0&&c>=0&&x<=0)return a=c/(c-x),e.copy(i).addScaledVector(lo,a);let p=u*x-m*h;if(p<=0&&h-u>=0&&m-x>=0)return L0.subVectors(r,s),a=(h-u)/(h-u+(m-x)),e.copy(s).addScaledVector(L0,a);let f=1/(p+_+d);return o=_*f,a=d*f,e.copy(i).addScaledVector(ao,o).addScaledVector(lo,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ms=class{constructor(t=new G(1/0,1/0,1/0),e=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Fi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Fi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Fi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Fi):Fi.fromBufferAttribute(r,o),Fi.applyMatrix4(t.matrixWorld),this.expandByPoint(Fi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Xl.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Xl.copy(i.boundingBox)),Xl.applyMatrix4(t.matrixWorld),this.union(Xl)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Fi),Fi.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(da),Yl.subVectors(this.max,da),co.subVectors(t.a,da),ho.subVectors(t.b,da),uo.subVectors(t.c,da),!Ku(W1,co,ho,uo,Yl)))return!1;Zs.subVectors(ho,co),$s.subVectors(uo,ho),Tr.subVectors(co,uo);let e=[0,-Zs.z,Zs.y,0,-$s.z,$s.y,0,-Tr.z,Tr.y,Zs.z,0,-Zs.x,$s.z,0,-$s.x,Tr.z,0,-Tr.x,-Zs.y,Zs.x,0,-$s.y,$s.x,0,-Tr.y,Tr.x,0];return Ku(e,co,ho,uo,Yl)?(Zl.crossVectors(Zs,$s),e=[Zl.x,Zl.y,Zl.z],Ku(e,co,ho,uo,Yl)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Fi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Fi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(xs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),xs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),xs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),xs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),xs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),xs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),xs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),xs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(xs),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},xs=[new G,new G,new G,new G,new G,new G,new G,new G],Fi=new G,Xl=new Ms,co=new G,ho=new G,uo=new G,Zs=new G,$s=new G,Tr=new G,da=new G,Yl=new G,Zl=new G,Er=new G,W1=[1,0,0,0,1,0,0,0,1];function Ku(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Er.fromArray(n,r);let a=s.x*Math.abs(Er.x)+s.y*Math.abs(Er.y)+s.z*Math.abs(Er.z),l=t.dot(Er),c=e.dot(Er),u=i.dot(Er);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var pn=new G,$l=new At,q1=0,qe=class extends Ki{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:q1++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=kd,this.updateRanges=[],this.gpuType=zn,this.version=0,this._normalizationScale=t!==void 0?Dh(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)$l.fromBufferAttribute(this,e),$l.applyMatrix3(t),this.setXY(e,$l.x,$l.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)pn.fromBufferAttribute(this,e),pn.applyMatrix3(t),this.setXYZ(e,pn.x,pn.y,pn.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)pn.fromBufferAttribute(this,e),pn.applyMatrix4(t),this.setXYZ(e,pn.x,pn.y,pn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)pn.fromBufferAttribute(this,e),pn.applyNormalMatrix(t),this.setXYZ(e,pn.x,pn.y,pn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)pn.fromBufferAttribute(this,e),pn.transformDirection(t),this.setXYZ(e,pn.x,pn.y,pn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Np(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Fp(t,this.array)}};var Ea=class extends qe{constructor(t,e,i){super(new Uint8Array(t),e,i)}};var Aa=class extends qe{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Ra=class extends qe{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var te=class extends qe{constructor(t,e,i){super(new Float32Array(t),e,i)}},X1=new Ms,fa=new G,ju=new G,Ks=class{constructor(t=new G,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):X1.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;fa.subVectors(t,this.center);let e=fa.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(fa,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ju.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(fa.copy(t.center).add(ju)),this.expandByPoint(fa.copy(t.center).sub(ju))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Y1=0,yi=new Gt,Qu=new kn,fo=new G,di=new Ms,pa=new Ms,Xi=new G,Jl=new G,Kl=new G,cn=class n extends Ki{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Y1++}),this.uuid=cr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(I1(t)?Ra:Aa)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Yt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return yi.makeRotationFromQuaternion(t),this.applyMatrix4(yi),this}rotateX(t){return yi.makeRotationX(t),this.applyMatrix4(yi),this}rotateY(t){return yi.makeRotationY(t),this.applyMatrix4(yi),this}rotateZ(t){return yi.makeRotationZ(t),this.applyMatrix4(yi),this}translate(t,e,i){return yi.makeTranslation(t,e,i),this.applyMatrix4(yi),this}scale(t,e,i){return yi.makeScale(t,e,i),this.applyMatrix4(yi),this}lookAt(t){return Qu.lookAt(t),Qu.updateMatrix(),this.applyMatrix4(Qu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(fo).negate(),this.translate(fo.x,fo.y,fo.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new te(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&zt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ms);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ht("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];di.setFromBufferAttribute(r),this.morphTargetsRelative?(Jl.addVectors(this.boundingBox.min,di.min),Kl.addVectors(this.boundingBox.max,di.max),this.boundingBox.expandByPoint(Jl),this.boundingBox.expandByPoint(Kl)):(this.boundingBox.expandByPoint(di.min),this.boundingBox.expandByPoint(di.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ht('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ks);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ht("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new G,1/0);return}if(t){let i=this.boundingSphere.center;if(di.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];pa.setFromBufferAttribute(a),this.morphTargetsRelative?(Jl.addVectors(di.min,pa.min),Kl.addVectors(di.max,pa.max),di.expandByPoint(Jl),di.expandByPoint(Kl)):(di.expandByPoint(pa.min),di.expandByPoint(pa.max))}di.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)Xi.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Xi));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)Xi.fromBufferAttribute(a,c),l&&(fo.fromBufferAttribute(t,c),Xi.add(fo)),s=Math.max(s,i.distanceToSquared(Xi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ht('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Ht("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new qe(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(i.count);for(let I=0;I<i.count;I++)a[I]=new G,l[I]=new G;let u=new G,h=new G,d=new G,m=new At,x=new At,_=new At,p=new G,f=new G;function y(I,A,P){c[I]=c[A]=c[P]=1,u.fromBufferAttribute(i,I),h.fromBufferAttribute(i,A),d.fromBufferAttribute(i,P),m.fromBufferAttribute(r,I),x.fromBufferAttribute(r,A),_.fromBufferAttribute(r,P),h.sub(u),d.sub(u),x.sub(m),_.sub(m);let N=1/(x.x*_.y-_.x*x.y);isFinite(N)&&(p.copy(h).multiplyScalar(_.y).addScaledVector(d,-x.y).multiplyScalar(N),f.copy(d).multiplyScalar(x.x).addScaledVector(h,-_.x).multiplyScalar(N),a[I].add(p),a[A].add(p),a[P].add(p),l[I].add(f),l[A].add(f),l[P].add(f))}let E=this.groups;E.length===0&&(E=[{start:0,count:t.count}]);for(let I=0,A=E.length;I<A;++I){let P=E[I],N=P.start,F=P.count;for(let R=N,B=Math.min(t.count,N+F);R<B;R+=3)y(t.getX(R+0),t.getX(R+1),t.getX(R+2))}let M=new G,S=new G,b=new G,g=new G;function T(I){b.fromBufferAttribute(s,I),g.copy(b);let A=a[I];M.copy(A),M.sub(b.multiplyScalar(b.dot(A))).normalize(),M.lengthSq()===0&&(Math.abs(g.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(g,M).normalize()),S.crossVectors(g,A);let N=S.dot(l[I])<0?-1:1;o.setXYZW(I,M.x,M.y,M.z,N)}for(let I=0,A=i.count;I<A;++I)c[I]&&T(I);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new qe(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,m=i.count;d<m;d++)i.setXYZ(d,0,0,0);let s=new G,r=new G,o=new G,a=new G,l=new G,c=new G,u=new G,h=new G;if(t)for(let d=0,m=t.count;d<m;d+=3){let x=t.getX(d+0),_=t.getX(d+1),p=t.getX(d+2);s.fromBufferAttribute(e,x),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,p),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),a.fromBufferAttribute(i,x),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,p),a.add(u),l.add(u),c.add(u),i.setXYZ(x,a.x,a.y,a.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(p,c.x,c.y,c.z)}else for(let d=0,m=e.count;d<m;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),i.setXYZ(d+0,u.x,u.y,u.z),i.setXYZ(d+1,u.x,u.y,u.z),i.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Xi.fromBufferAttribute(t,e),Xi.normalize(),t.setXYZ(e,Xi.x,Xi.y,Xi.z)}toNonIndexed(){function t(a,l){let c=a.array,u=a.itemSize,h=a.normalized,d=new c.constructor(l.length*u),m=0,x=0;for(let _=0,p=l.length;_<p;_++){a.isInterleavedBufferAttribute?m=l[_]*a.data.stride+a.offset:m=l[_]*u;for(let f=0;f<u;f++)d[x++]=c[m++]}return new qe(d,u,h)}if(this.index===null)return zt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,i);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let u=0,h=c.length;u<h;u++){let d=c[u],m=t(d,i);l.push(m)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,d=c.length;h<d;h++){let m=c[h];u.push(m.toJSON(t.data))}u.length>0&&(s[l]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(e))}let r=t.morphAttributes;for(let c in r){let u=[],h=r[c];for(let d=0,m=h.length;d<m;d++)u.push(h[d].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,u=o.length;c<u;c++){let h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Dc=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=kd,this.updateRanges=[],this.version=0,this.uuid=cr()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=P0(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let i=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=P0(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function P0(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=cr()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}var Yn=new G,Ca=class n{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s,this._normalizationScale=t!==void 0?Dh(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)Yn.fromBufferAttribute(this,e),Yn.applyMatrix4(t),this.setXYZ(e,Yn.x,Yn.y,Yn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Yn.fromBufferAttribute(this,e),Yn.applyNormalMatrix(t),this.setXYZ(e,Yn.x,Yn.y,Yn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Yn.fromBufferAttribute(this,e),Yn.transformDirection(t),this.setXYZ(e,Yn.x,Yn.y,Yn.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){Sa("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new qe(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new n(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Sa("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Np(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Fp(t,this.data.array)}},td=new G,Z1=new G,$1=new Yt,Ui=class{constructor(t=new G(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=td.subVectors(i,e).cross(Z1.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(td),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||$1.getNormalMatrix(t),s=this.coplanarPoint(td).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},J1=0,Ss=class extends Ki{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:J1++}),this.uuid=cr(),this.name="",this.type="Material",this.blending=Uo,this.side=rr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=_d,this.blendDst=qa,this.blendEquation=Dr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Wt(0,0,0),this.blendAlpha=0,this.depthFunc=Mo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=wp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=yc,this.stencilZFail=yc,this.stencilZPass=yc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){zt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){zt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Wt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new Ui().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new At().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new At().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Lr=class extends Ss{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Wt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},po,ma=new G,mo=new G,go=new G,xo=new At,ga=new At,Op=new Gt,jl=new G,xa=new G,Ql=new G,D0=new At,ed=new At,N0=new At,Ro=class extends kn{constructor(t=new Lr){if(super(),this.isSprite=!0,this.type="Sprite",po===void 0){po=new cn;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Dc(e,5);po.setIndex([0,1,2,0,2,3]),po.setAttribute("position",new Ca(i,3,0,!1)),po.setAttribute("uv",new Ca(i,2,3,!1))}this.geometry=po,this.material=t,this.center=new At(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&Ht('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),mo.setFromMatrixScale(this.matrixWorld),Op.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),go.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&mo.multiplyScalar(-go.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let o=this.center;tc(jl.set(-.5,-.5,0),go,o,mo,s,r),tc(xa.set(.5,-.5,0),go,o,mo,s,r),tc(Ql.set(.5,.5,0),go,o,mo,s,r),D0.set(0,0),ed.set(1,0),N0.set(1,1);let a=t.ray.intersectTriangle(jl,xa,Ql,!1,ma);if(a===null&&(tc(xa.set(-.5,.5,0),go,o,mo,s,r),ed.set(0,1),a=t.ray.intersectTriangle(jl,Ql,xa,!1,ma),a===null))return;let l=t.ray.origin.distanceTo(ma);l<t.near||l>t.far||e.push({distance:l,point:ma.clone(),uv:Ao.getInterpolation(ma,jl,xa,Ql,D0,ed,N0,new At),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this.count=t.count,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e.object.count=this.count,e}};function tc(n,t,e,i,s,r){xo.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(ga.x=r*xo.x-s*xo.y,ga.y=s*xo.x+r*xo.y):ga.copy(xo),n.copy(t),n.x+=ga.x,n.y+=ga.y,n.applyMatrix4(Op)}var vs=new G,nd=new G,ec=new G,nc=new G,Ia=class{constructor(t=new G,e=new G(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,vs)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=vs.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(vs.copy(this.origin).addScaledVector(this.direction,e),vs.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){nd.copy(t).add(e).multiplyScalar(.5),ec.copy(e).sub(t).normalize(),nc.copy(this.origin).sub(nd);let r=t.distanceTo(e)*.5,o=-this.direction.dot(ec),a=nc.dot(this.direction),l=-nc.dot(ec),c=nc.lengthSq(),u=Math.abs(1-o*o),h,d,m,x;if(u>0)if(h=o*l-a,d=o*a-l,x=r*u,h>=0)if(d>=-x)if(d<=x){let _=1/u;h*=_,d*=_,m=h*(h+o*d+2*a)+d*(o*h+d+2*l)+c}else d=r,h=Math.max(0,-(o*d+a)),m=-h*h+d*(d+2*l)+c;else d=-r,h=Math.max(0,-(o*d+a)),m=-h*h+d*(d+2*l)+c;else d<=-x?(h=Math.max(0,-(-o*r+a)),d=h>0?-r:Math.min(Math.max(-r,-l),r),m=-h*h+d*(d+2*l)+c):d<=x?(h=0,d=Math.min(Math.max(-r,-l),r),m=d*(d+2*l)+c):(h=Math.max(0,-(o*r+a)),d=h>0?r:Math.min(Math.max(-r,-l),r),m=-h*h+d*(d+2*l)+c);else d=o>0?-r:r,h=Math.max(0,-(o*d+a)),m=-h*h+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(nd).addScaledVector(ec,d),m}intersectSphere(t,e){if(t.radius<0)return null;vs.subVectors(t.center,this.origin);let i=vs.dot(this.direction),s=vs.dot(vs)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return c>=0?(i=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(i=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),u>=0?(r=(t.min.y-d.y)*u,o=(t.max.y-d.y)*u):(r=(t.max.y-d.y)*u,o=(t.min.y-d.y)*u),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(t.min.z-d.z)*h,l=(t.max.z-d.z)*h):(a=(t.max.z-d.z)*h,l=(t.min.z-d.z)*h),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,vs)!==null}intersectTriangle(t,e,i,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,u=a.z,h=t.x-o.x,d=t.y-o.y,m=t.z-o.z,x=e.x-o.x,_=e.y-o.y,p=e.z-o.z,f=i.x-o.x,y=i.y-o.y,E=i.z-o.z,M=Math.abs(l),S=Math.abs(c),b=Math.abs(u),g,T,I,A,P,N,F,R,B,W,V,U;if(M>=S&&M>=b?(I=l,N=h,B=x,U=f,l>=0?(g=c,T=u,A=d,P=m,F=_,R=p,W=y,V=E):(g=u,T=c,A=m,P=d,F=p,R=_,W=E,V=y)):S>=b?(I=c,N=d,B=_,U=y,c>=0?(g=u,T=l,A=m,P=h,F=p,R=x,W=E,V=f):(g=l,T=u,A=h,P=m,F=x,R=p,W=f,V=E)):(I=u,N=m,B=p,U=E,u>=0?(g=l,T=c,A=h,P=d,F=x,R=_,W=f,V=y):(g=c,T=l,A=d,P=h,F=_,R=x,W=y,V=f)),I===0)return null;let q=g/I,Q=T/I,dt=1/I,gt=A-q*N,Lt=P-Q*N,K=F-q*B,ft=R-Q*B,xt=W-q*U,Nt=V-Q*U,St=xt*ft-Nt*K,Zt=gt*Nt-Lt*xt,sn=K*Lt-ft*gt;if(s){if(St<0||Zt<0||sn<0)return null}else if((St<0||Zt<0||sn<0)&&(St>0||Zt>0||sn>0))return null;let Bt=St+Zt+sn;if(Bt===0)return null;let he=dt*(St*N+Zt*B+sn*U);return(Bt>0?he<0:he>0)?null:this.at(he/Bt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Qi=class extends Ss{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Wt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mi,this.combine=yd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},F0=new Gt,Ar=new Ia,ic=new Ks,U0=new G,sc=new G,rc=new G,oc=new G,O0=new G,B0=new G,k0=new G,ac=new At,lc=new At,cc=new At,id=new _e,hc=new _e,z0=new G,uc=new G,ve=class extends kn{constructor(t=new cn,e=new Qi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,i){let s=this.geometry,r=s.attributes[t],o=s.morphAttributes[t],a=s.morphTargetsRelative;i.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(o&&l){hc.setScalar(0);for(let c=0,u=o.length;c<u;c++){let h=l[c];h!==0&&(id.fromBufferAttribute(o[c],e),a?hc.addScaledVector(id,h):hc.addScaledVector(id.sub(i),h))}i.add(hc)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ic.copy(i.boundingSphere),ic.applyMatrix4(r),Ar.copy(t.ray).recast(t.near),!(ic.containsPoint(Ar.origin)===!1&&(Ar.intersectSphere(ic,U0)===null||Ar.origin.distanceToSquared(U0)>(t.far-t.near)**2))&&(F0.copy(r).invert(),Ar.copy(t.ray).applyMatrix4(F0),!(i.boundingBox!==null&&Ar.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Ar)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,d=r.groups,m=r.drawRange;if(a!==null)if(Array.isArray(o))for(let x=0,_=d.length;x<_;x++){let p=d[x],f=o[p.materialIndex],y=Math.max(p.start,m.start),E=Math.min(a.count,Math.min(p.start+p.count,m.start+m.count));for(let M=y,S=E;M<S;M+=3){let b=a.getX(M),g=a.getX(M+1),T=a.getX(M+2);s=dc(this,f,t,i,c,u,h,b,g,T),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let x=Math.max(0,m.start),_=Math.min(a.count,m.start+m.count);for(let p=x,f=_;p<f;p+=3){let y=a.getX(p),E=a.getX(p+1),M=a.getX(p+2);s=dc(this,o,t,i,c,u,h,y,E,M),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let x=0,_=d.length;x<_;x++){let p=d[x],f=o[p.materialIndex],y=Math.max(p.start,m.start),E=Math.min(l.count,Math.min(p.start+p.count,m.start+m.count));for(let M=y,S=E;M<S;M+=3){let b=M,g=M+1,T=M+2;s=dc(this,f,t,i,c,u,h,b,g,T),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let x=Math.max(0,m.start),_=Math.min(l.count,m.start+m.count);for(let p=x,f=_;p<f;p+=3){let y=p,E=p+1,M=p+2;s=dc(this,o,t,i,c,u,h,y,E,M),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function K1(n,t,e,i,s,r,o,a){let l;if(t.side===$n?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,t.side===rr,a),l===null)return null;uc.copy(a),uc.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(uc);return c<e.near||c>e.far?null:{distance:c,point:uc.clone(),object:n}}function dc(n,t,e,i,s,r,o,a,l,c){n.getVertexAttribute("position",a,sc),n.getVertexAttribute("position",l,rc),n.getVertexAttribute("position",c,oc);let u=K1(n,t,e,i,sc,rc,oc,z0);if(u){let h=new G;Ao.getBarycoord(z0,sc,rc,oc,h),s&&(n.getVertexAttribute("uv",a,ac),n.getVertexAttribute("uv",l,lc),n.getVertexAttribute("uv",c,cc),u.uv=new At().addScaledVector(ac,h.x).addScaledVector(lc,h.y).addScaledVector(cc,h.z)),r&&(n.getVertexAttribute("uv1",a,ac),n.getVertexAttribute("uv1",l,lc),n.getVertexAttribute("uv1",c,cc),u.uv1=new At().addScaledVector(ac,h.x).addScaledVector(lc,h.y).addScaledVector(cc,h.z)),o&&(n.getVertexAttribute("normal",a,O0),n.getVertexAttribute("normal",l,B0),n.getVertexAttribute("normal",c,k0),u.normal=new G().addScaledVector(O0,h.x).addScaledVector(B0,h.y).addScaledVector(k0,h.z),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new G,materialIndex:0};Ao.getNormal(sc,rc,oc,d.normal),u.face=d,u.barycoord=h}return u}var va=new _e,H0=new _e,V0=new _e,G0=new _e,_a=new _e,fc=new G,sd=new Ks,W0=new Gt,rd=new Ia,La=class extends ve{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=ad,this.bindMatrix=new Gt,this.bindMatrixInverse=new Gt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new Ms),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let i=0;i<e.count;i++)this.getVertexPosition(i,fc),this.boundingBox.expandByPoint(fc)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Ks),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let i=0;i<e.count;i++)this.getVertexPosition(i,fc),this.boundingSphere.expandByPoint(fc)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}raycast(t,e){let i=this.material,s=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),sd.copy(this.boundingSphere),sd.applyMatrix4(s),t.ray.intersectsSphere(sd)!==!1&&(W0.copy(s).invert(),rd.copy(t.ray).applyMatrix4(W0),!(this.boundingBox!==null&&rd.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,rd)))}getVertexAttribute(t,e,i){return super.getVertexAttribute(t,e,i),t==="position"?this.applyBoneTransform(e,i):(t==="normal"||t==="tangent")&&(_a.set(i.x,i.y,i.z,0),this.applyBoneTransform(e,_a),i.x=_a.x,i.y=_a.y,i.z=_a.z),i}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new _e,e=this.geometry.attributes.skinWeight;for(let i=0,s=e.count;i<s;i++){t.fromBufferAttribute(e,i);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(i,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===ad?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===yp?this.bindMatrixInverse.copy(this.bindMatrix).invert():zt("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let i=this.skeleton,s=this.geometry;H0.fromBufferAttribute(s.attributes.skinIndex,t),V0.fromBufferAttribute(s.attributes.skinWeight,t),e.isVector4?(va.copy(e),e.set(0,0,0,0)):(va.set(e.x,e.y,e.z,1),e.set(0,0,0)),va.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let o=V0.getComponent(r);if(o!==0){let a=H0.getComponent(r);G0.copy(va).applyMatrix4(i.boneInverses[a]).applyMatrix4(i.bones[a].matrixWorld),e.addScaledVector(G0,o)}}return e.isVector4&&(e.w=va.w),e.applyMatrix4(this.bindMatrixInverse)}},Co=class extends kn{constructor(){super(),this.isBone=!0,this.type="Bone"}},Qn=class extends Zn{constructor(t=null,e=1,i=1,s,r,o,a,l,c=en,u=en,h,d){super(null,o,a,l,c,u,s,r,h,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},q0=new Gt,j1=new Gt,Pa=class n{constructor(t=[],e=[]){this.uuid=cr(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){zt("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,s=this.bones.length;i<s;i++)this.boneInverses.push(new Gt)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let i=new Gt;this.bones[t]&&i.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let i=this.bones[t];i&&i.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let i=this.bones[t];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let t=this.bones,e=this.boneInverses,i=this.boneMatrices,s=this.boneTexture;for(let r=0,o=t.length;r<o;r++){let a=t[r]?t[r].matrixWorld:j1;q0.multiplyMatrices(a,e[r]),q0.toArray(i,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new n(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let i=new Qn(e,t,t,Ln,zn);return i.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=i,this}getBoneByName(t){for(let e=0,i=this.bones.length;e<i;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let i=0,s=t.bones.length;i<s;i++){let r=t.bones[i],o=e[r];o===void 0&&(zt("Skeleton: No bone found with UUID:",r),o=new Co),this.bones.push(o),this.boneInverses.push(new Gt().fromArray(t.boneInverses[i]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,i=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let o=e[s];t.bones.push(o.uuid);let a=i[s];t.boneInverses.push(a.toArray())}return t}},Si=class extends qe{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}};var Rr=new Ks,Q1=new At(.5,.5),pc=new G,js=class{constructor(t=new Ui,e=new Ui,i=new Ui,s=new Ui,r=new Ui,o=new Ui){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=bi,i=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],u=r[4],h=r[5],d=r[6],m=r[7],x=r[8],_=r[9],p=r[10],f=r[11],y=r[12],E=r[13],M=r[14],S=r[15];if(s[0].setComponents(c-o,m-u,f-x,S-y).normalize(),s[1].setComponents(c+o,m+u,f+x,S+y).normalize(),s[2].setComponents(c+a,m+h,f+_,S+E).normalize(),s[3].setComponents(c-a,m-h,f-_,S-E).normalize(),i)s[4].setComponents(l,d,p,M).normalize(),s[5].setComponents(c-l,m-d,f-p,S-M).normalize();else if(s[4].setComponents(c-l,m-d,f-p,S-M).normalize(),e===bi)s[5].setComponents(c+l,m+d,f+p,S+M).normalize();else if(e===So)s[5].setComponents(l,d,p,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Rr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Rr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Rr)}intersectsSprite(t){Rr.center.set(0,0,0);let e=Q1.distanceTo(t.center);return Rr.radius=.7071067811865476+e,Rr.applyMatrix4(t.matrixWorld),this.intersectsSphere(Rr)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(pc.x=s.normal.x>0?t.max.x:t.min.x,pc.y=s.normal.y>0?t.max.y:t.min.y,pc.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(pc)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},X0=new Gt,Nc=class n{constructor(){this.coordinateSystem=bi,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];X0.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new js),i[s].setFromProjectionMatrix(X0,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new js),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new n().copy(this)}};var Da=class extends Zn{constructor(t=[],e=Rs,i,s,r,o,a,l,c,u){super(t,e,i,s,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Io=class extends Zn{constructor(t,e,i,s,r,o,a,l,c){super(t,e,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Oi=class extends Zn{constructor(t,e,i=pi,s,r,o,a=en,l=en,c,u=Ji,h=1){if(u!==Ji&&u!==ns)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:h};super(d,s,r,o,a,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new To(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Na=class extends Oi{constructor(t,e=pi,i=Rs,s,r,o=en,a=en,l,c=Ji){let u={width:t,height:t,depth:1},h=[u,u,u,u,u,u];super(t,t,e,i,s,r,o,a,l,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Fa=class extends Zn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Qs=class n extends cn{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],u=[],h=[],d=0,m=0;x("z","y","x",-1,-1,i,e,t,o,r,0),x("z","y","x",1,-1,i,e,-t,o,r,1),x("x","z","y",1,1,t,i,e,s,o,2),x("x","z","y",1,-1,t,i,-e,s,o,3),x("x","y","z",1,-1,t,e,i,s,r,4),x("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new te(c,3)),this.setAttribute("normal",new te(u,3)),this.setAttribute("uv",new te(h,2));function x(_,p,f,y,E,M,S,b,g,T,I){let A=M/g,P=S/T,N=M/2,F=S/2,R=b/2,B=g+1,W=T+1,V=0,U=0,q=new G;for(let Q=0;Q<W;Q++){let dt=Q*P-F;for(let gt=0;gt<B;gt++){let Lt=gt*A-N;q[_]=Lt*y,q[p]=dt*E,q[f]=R,c.push(q.x,q.y,q.z),q[_]=0,q[p]=0,q[f]=b>0?1:-1,u.push(q.x,q.y,q.z),h.push(gt/g),h.push(1-Q/T),V+=1}}for(let Q=0;Q<T;Q++)for(let dt=0;dt<g;dt++){let gt=d+dt+B*Q,Lt=d+dt+B*(Q+1),K=d+(dt+1)+B*(Q+1),ft=d+(dt+1)+B*Q;l.push(gt,Lt,ft),l.push(Lt,K,ft),U+=6}a.addGroup(m,U,I),m+=U,d+=V}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Ua=class n extends cn{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new G,u=new At;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let h=0,d=3;h<=e;h++,d+=3){let m=i+h/e*s;c.x=t*Math.cos(m),c.y=t*Math.sin(m),o.push(c.x,c.y,c.z),a.push(0,0,1),u.x=(o[d]/t+1)/2,u.y=(o[d+1]/t+1)/2,l.push(u.x,u.y)}for(let h=1;h<=e;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new te(o,3)),this.setAttribute("normal",new te(a,3)),this.setAttribute("uv",new te(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},ti=class n extends cn{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],d=[],m=[],x=0,_=[],p=i/2,f=0;y(),o===!1&&(t>0&&E(!0),e>0&&E(!1)),this.setIndex(u),this.setAttribute("position",new te(h,3)),this.setAttribute("normal",new te(d,3)),this.setAttribute("uv",new te(m,2));function y(){let M=new G,S=new G,b=0,g=(e-t)/i;for(let T=0;T<=r;T++){let I=[],A=T/r,P=A*(e-t)+t;for(let N=0;N<=s;N++){let F=N/s,R=F*l+a,B=Math.sin(R),W=Math.cos(R);S.x=P*B,S.y=-A*i+p,S.z=P*W,h.push(S.x,S.y,S.z),M.set(B,g,W).normalize(),d.push(M.x,M.y,M.z),m.push(F,1-A),I.push(x++)}_.push(I)}for(let T=0;T<s;T++)for(let I=0;I<r;I++){let A=_[I][T],P=_[I+1][T],N=_[I+1][T+1],F=_[I][T+1];(t>0||I!==0)&&(u.push(A,P,F),b+=3),(e>0||I!==r-1)&&(u.push(P,N,F),b+=3)}c.addGroup(f,b,0),f+=b}function E(M){let S=x,b=new At,g=new G,T=0,I=M===!0?t:e,A=M===!0?1:-1;for(let N=1;N<=s;N++)h.push(0,p*A,0),d.push(0,A,0),m.push(.5,.5),x++;let P=x;for(let N=0;N<=s;N++){let R=N/s*l+a,B=Math.cos(R),W=Math.sin(R);g.x=I*W,g.y=p*A,g.z=I*B,h.push(g.x,g.y,g.z),d.push(0,A,0),b.x=B*.5+.5,b.y=W*.5*A+.5,m.push(b.x,b.y),x++}for(let N=0;N<s;N++){let F=S+N,R=P+N;M===!0?u.push(R,R+1,F):u.push(R+1,R,F),T+=3}c.addGroup(f,T,M===!0?1:2),f+=T}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Oa=class n extends ti{constructor(t=1,e=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var ws=class n extends cn{constructor(t=[new At(0,-.5),new At(.5,0),new At(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=de(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],u=1/e,h=new G,d=new At,m=new G,x=new G,_=new G,p=0,f=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:p=t[y+1].x-t[y].x,f=t[y+1].y-t[y].y,m.x=f*1,m.y=-p,m.z=f*0,_.copy(m),m.normalize(),l.push(m.x,m.y,m.z);break;case t.length-1:_.normalize(),l.push(_.x,_.y,_.z);break;default:p=t[y+1].x-t[y].x,f=t[y+1].y-t[y].y,m.x=f*1,m.y=-p,m.z=f*0,x.copy(m),m.x+=_.x,m.y+=_.y,m.z+=_.z,m.normalize(),l.push(m.x,m.y,m.z),_.copy(x)}for(let y=0;y<=e;y++){let E=i+y*u*s,M=Math.sin(E),S=Math.cos(E);for(let b=0;b<=t.length-1;b++){h.x=t[b].x*M,h.y=t[b].y,h.z=t[b].x*S,o.push(h.x,h.y,h.z),d.x=y/e,d.y=b/(t.length-1),a.push(d.x,d.y);let g=l[3*b+0]*M,T=l[3*b+1],I=l[3*b+0]*S;c.push(g,T,I)}}for(let y=0;y<e;y++)for(let E=0;E<t.length-1;E++){let M=E+y*t.length,S=M,b=M+t.length,g=M+t.length+1,T=M+1;r.push(S,b,T),r.push(g,T,b)}this.setIndex(r),this.setAttribute("position",new te(o,3)),this.setAttribute("uv",new te(a,2)),this.setAttribute("normal",new te(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.points,t.segments,t.phiStart,t.phiLength)}};var wi=class n extends cn{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),l=Math.floor(s),c=a+1,u=l+1,h=t/a,d=e/l,m=[],x=[],_=[],p=[];for(let f=0;f<u;f++){let y=f*d-o;for(let E=0;E<c;E++){let M=E*h-r;x.push(M,-y,0),_.push(0,0,1),p.push(E/a),p.push(1-f/l)}}for(let f=0;f<l;f++)for(let y=0;y<a;y++){let E=y+c*f,M=y+c*(f+1),S=y+1+c*(f+1),b=y+1+c*f;m.push(E,M,b),m.push(M,S,b)}this.setIndex(m),this.setAttribute("position",new te(x,3)),this.setAttribute("normal",new te(_,3)),this.setAttribute("uv",new te(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}};var tr=class n extends cn{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,u=[],h=new G,d=new G,m=[],x=[],_=[],p=[];for(let f=0;f<=i;f++){let y=[],E=f/i,M=o+E*a,S=t*Math.cos(M),b=Math.sqrt(t*t-S*S),g=0;f===0&&o===0?g=.5/e:f===i&&l===Math.PI&&(g=-.5/e);for(let T=0;T<=e;T++){let I=T/e,A=s+I*r;h.x=-b*Math.cos(A),h.y=S,h.z=b*Math.sin(A),x.push(h.x,h.y,h.z),d.copy(h).normalize(),_.push(d.x,d.y,d.z),p.push(I+g,1-E),y.push(c++)}u.push(y)}for(let f=0;f<i;f++)for(let y=0;y<e;y++){let E=u[f][y+1],M=u[f][y],S=u[f+1][y],b=u[f+1][y+1];(f!==0||o>0)&&m.push(E,M,b),(f!==i-1||l<Math.PI)&&m.push(M,S,b)}this.setIndex(m),this.setAttribute("position",new te(x,3)),this.setAttribute("normal",new te(_,3)),this.setAttribute("uv",new te(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Ts=class n extends cn{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},i=Math.floor(i),s=Math.floor(s);let l=[],c=[],u=[],h=[],d=new G,m=new G,x=new G;for(let _=0;_<=i;_++){let p=o+_/i*a;for(let f=0;f<=s;f++){let y=f/s*r;m.x=(t+e*Math.cos(p))*Math.cos(y),m.y=(t+e*Math.cos(p))*Math.sin(y),m.z=e*Math.sin(p),c.push(m.x,m.y,m.z),d.x=t*Math.cos(y),d.y=t*Math.sin(y),x.subVectors(m,d).normalize(),u.push(x.x,x.y,x.z),h.push(f/s),h.push(_/i)}}for(let _=1;_<=i;_++)for(let p=1;p<=s;p++){let f=(s+1)*_+p-1,y=(s+1)*(_-1)+p-1,E=(s+1)*(_-1)+p,M=(s+1)*_+p;l.push(f,y,M),l.push(y,E,M)}this.setIndex(l),this.setAttribute("position",new te(c,3)),this.setAttribute("normal",new te(u,3)),this.setAttribute("uv",new te(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function Fr(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(Y0(s))s.isRenderTargetTexture?(zt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(Y0(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function Hn(n){let t={};for(let e=0;e<n.length;e++){let i=Fr(n[e]);for(let s in i)t[s]=i[s]}return t}function Y0(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function tx(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function zd(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:xe.workingColorSpace}var nl={clone:Fr,merge:Hn},ex=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,nx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Te=class extends Ss{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ex,this.fragmentShader=nx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Fr(t.uniforms),this.uniformsGroups=tx(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new Wt().setHex(s.value);break;case"v2":this.uniforms[i].value=new At().fromArray(s.value);break;case"v3":this.uniforms[i].value=new G().fromArray(s.value);break;case"v4":this.uniforms[i].value=new _e().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Yt().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Gt().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Fc=class extends Te{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Bi=class extends Ss{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Wt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Wt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Lh,this.normalScale=new At(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Ba=class extends Ss{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Mp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},ka=class extends Ss{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function vo(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function mc(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var er=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Uc=class extends er{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:cd,endingEnd:cd}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case hd:r=t,a=2*e-i;break;case ud:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case hd:o=t,l=2*i-e;break;case ud:o=1,l=i+s[1]-s[0];break;default:o=t-1,l=e}let c=(i-e)*.5,u=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-i),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,m=this._weightNext,x=(i-e)/(s-e),_=x*x,p=_*x,f=-d*p+2*d*_-d*x,y=(1+d)*p+(-1.5-2*d)*_+(-.5+d)*x+1,E=(-1-m)*p+(1.5+m)*_+.5*x,M=m*p-m*_;for(let S=0;S!==a;++S)r[S]=f*o[u+S]+y*o[c+S]+E*o[l+S]+M*o[h+S];return r}},Oc=class extends er{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=(i-e)/(s-e),h=1-u;for(let d=0;d!==a;++d)r[d]=o[c+d]*h+o[l+d]*u;return r}},Bc=class extends er{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},kc=class extends er{interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=this.inTangents,h=this.outTangents;if(!u||!h){let x=(i-e)/(s-e),_=1-x;for(let p=0;p!==a;++p)r[p]=o[c+p]*_+o[l+p]*x;return r}let d=a*2,m=t-1;for(let x=0;x!==a;++x){let _=o[c+x],p=o[l+x],f=m*d+x*2,y=h[f],E=h[f+1],M=t*d+x*2,S=u[M],b=u[M+1],g=sx(i,e,y,S,s);r[x]=Bp(g,_,E,b,p)}return r}};function Bp(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function ix(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function sx(n,t,e,i,s){let r=(n-t)/(s-t);for(let o=0;o<8;o++){let a=Bp(r,t,e,i,s)-n;if(Math.abs(a)<1e-10)break;let l=ix(r,t,e,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var fi=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=vo(e,this.TimeBufferType),this.values=vo(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:vo(t.times,Array),values:vo(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),mc(t.settings)&&(i.settings={inTangents:vo(t.settings.inTangents,Array),outTangents:vo(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Bc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Oc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Uc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new kc(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case ya:e=this.InterpolantFactoryMethodDiscrete;break;case Cc:e=this.InterpolantFactoryMethodLinear;break;case _c:e=this.InterpolantFactoryMethodSmooth;break;case ld:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return zt("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ya;case this.InterpolantFactoryMethodLinear:return Cc;case this.InterpolantFactoryMethodSmooth:return _c;case this.InterpolantFactoryMethodBezier:return ld}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;mc(this.settings)&&(Z0(this.settings.inTangents,t),Z0(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;mc(this.settings)&&($0(this.settings.inTangents,t),$0(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Ht("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(Ht("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){Ht("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){Ht("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&P1(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){Ht("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===_c,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],u=t[a+1];if(c!==u&&(a!==1||c!==t[0]))if(s)l=!0;else{let h=a*i,d=h-i,m=h+i;for(let x=0;x!==i;++x){let _=e[h+x];if(_!==e[d+x]||_!==e[m+x]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let h=a*i,d=o*i;for(let m=0;m!==i;++m)e[d+m]=e[h+m]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,mc(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Z0(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function $0(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}fi.prototype.ValueTypeName="";fi.prototype.TimeBufferType=Float32Array;fi.prototype.ValueBufferType=Float32Array;fi.prototype.DefaultInterpolation=Cc;var nr=class extends fi{constructor(t,e,i){super(t,e,i)}};nr.prototype.ValueTypeName="bool";nr.prototype.ValueBufferType=Array;nr.prototype.DefaultInterpolation=ya;nr.prototype.InterpolantFactoryMethodLinear=void 0;nr.prototype.InterpolantFactoryMethodSmooth=void 0;var zc=class extends fi{constructor(t,e,i,s){super(t,e,i,s)}};zc.prototype.ValueTypeName="color";var Hc=class extends fi{constructor(t,e,i,s){super(t,e,i,s)}};Hc.prototype.ValueTypeName="number";var Vc=class extends er{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-e)/(s-e),c=t*a;for(let u=c+a;c!==u;c+=4)vn.slerpFlat(r,0,o,c-a,o,c,l);return r}},za=class extends fi{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new Vc(this.times,this.values,this.getValueSize(),t)}};za.prototype.ValueTypeName="quaternion";za.prototype.InterpolantFactoryMethodSmooth=void 0;var ir=class extends fi{constructor(t,e,i){super(t,e,i)}};ir.prototype.ValueTypeName="string";ir.prototype.ValueBufferType=Array;ir.prototype.DefaultInterpolation=ya;ir.prototype.InterpolantFactoryMethodLinear=void 0;ir.prototype.InterpolantFactoryMethodSmooth=void 0;var Gc=class extends fi{constructor(t,e,i,s){super(t,e,i,s)}};Gc.prototype.ValueTypeName="vector";var Wc=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=c.length;h<d;h+=2){let m=c[h],x=c[h+1];if(m.global&&(m.lastIndex=0),m.test(u))return x}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},kp=new Wc,qc=class{constructor(t){this.manager=t!==void 0?t:kp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};qc.DEFAULT_MATERIAL_NAME="__DEFAULT";var Lo=class extends kn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Wt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Ha=class extends Lo{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(kn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Wt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},od=new Gt,J0=new G,K0=new G,Va=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new At(512,512),this.mapType=ni,this.map=null,this.mapPass=null,this.matrix=new Gt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new js,this._frameExtents=new At(1,1),this._viewportCount=1,this._viewports=[new _e(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;J0.setFromMatrixPosition(t.matrixWorld),e.position.copy(J0),K0.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(K0),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,s){od.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(od,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===So||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(od)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},gc=new G,xc=new vn,Yi=new G,Ga=class extends kn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Gt,this.projectionMatrix=new Gt,this.projectionMatrixInverse=new Gt,this.coordinateSystem=bi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(gc,xc,Yi),Yi.x===1&&Yi.y===1&&Yi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(gc,xc,Yi.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){let s=super.updateWorldMatrix(t,e,i);return this.matrixWorld.decompose(gc,xc,Yi),Yi.x===1&&Yi.y===1&&Yi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(gc,xc,Yi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Js=new G,j0=new At,Q0=new At,In=class extends Ga{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ic*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Nu*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ic*2*Math.atan(Math.tan(Nu*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Js.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Js.x,Js.y).multiplyScalar(-t/Js.z),Js.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Js.x,Js.y).multiplyScalar(-t/Js.z)}getViewSize(t,e){return this.getViewBounds(t,j0,Q0),e.subVectors(Q0,j0)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Nu*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var dd=class extends Va{constructor(){super(new In(90,1,.5,500)),this.isPointLightShadow=!0}},sr=class extends Lo{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new dd}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},Es=class extends Ga{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},fd=class extends Va{constructor(){super(new Es(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Po=class extends Lo{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(kn.DEFAULT_UP),this.updateMatrix(),this.target=new kn,this.shadow=new fd}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var ei=class extends cn{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var _o=-90,yo=1,Do=class extends kn{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new In(_o,yo,t,e);s.layers=this.layers,this.add(s);let r=new In(_o,yo,t,e);r.layers=this.layers,this.add(r);let o=new In(_o,yo,t,e);o.layers=this.layers,this.add(o);let a=new In(_o,yo,t,e);a.layers=this.layers,this.add(a);let l=new In(_o,yo,t,e);l.layers=this.layers,this.add(l);let c=new In(_o,yo,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===bi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===So)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,u]=this.children,h=t.getRenderTarget(),d=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),x=t.xr.enabled;t.xr.enabled=!1;let _=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,2,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,3,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=_,t.setRenderTarget(i,5,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(h,d,m),t.xr.enabled=x,i.texture.needsPMREMUpdate=!0}},Xc=class extends In{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Hd="\\[\\]\\.:\\/",rx=new RegExp("["+Hd+"]","g"),Vd="[^"+Hd+"]",ox="[^"+Hd.replace("\\.","")+"]",ax=/((?:WC+[\/:])*)/.source.replace("WC",Vd),lx=/(WCOD+)?/.source.replace("WCOD",ox),cx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Vd),hx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Vd),ux=new RegExp("^"+ax+lx+cx+hx+"$"),dx=["material","materials","bones","map"],vc=["__proto__","constructor","prototype"],pd=class{constructor(t,e,i){let s=i||Je.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Je=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(rx,"")}static parseTrackName(t){let e=ux.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);dx.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=i(a.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){zt("PropertyBinding: No target node found for track: "+this.path+".");return}if(vc.includes(i)||vc.includes(e.objectIndex)||vc.includes(s)||vc.includes(r)){Ht("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){Ht("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Ht("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Ht("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Ht("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Ht("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){Ht("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){Ht("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;Ht("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Ht("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Ht("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(o[r]===void 0){Ht("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Je.Composite=pd;Je.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Je.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Je.prototype.GetterByBindingType=[Je.prototype._getValue_direct,Je.prototype._getValue_array,Je.prototype._getValue_arrayElement,Je.prototype._getValue_toArray];Je.prototype.SetterByBindingTypeAndVersioning=[[Je.prototype._setValue_direct,Je.prototype._setValue_direct_setNeedsUpdate,Je.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Je.prototype._setValue_array,Je.prototype._setValue_array_setNeedsUpdate,Je.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Je.prototype._setValue_arrayElement,Je.prototype._setValue_arrayElement_setNeedsUpdate,Je.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Je.prototype._setValue_fromArray,Je.prototype._setValue_fromArray_setNeedsUpdate,Je.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var SS=new Float32Array(1);var md=class{static{this.prototype.isMatrix2=!0}constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};var _s=fx();function fx(){let n=new ArrayBuffer(4),t=new Float32Array(n),e=new Uint32Array(n),i=new Uint32Array(512),s=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(i[l]=0,i[l|256]=32768,s[l]=24,s[l|256]=24):c<-14?(i[l]=1024>>-c-14,i[l|256]=1024>>-c-14|32768,s[l]=-c-1,s[l|256]=-c-1):c<=15?(i[l]=c+15<<10,i[l|256]=c+15<<10|32768,s[l]=13,s[l|256]=13):c<128?(i[l]=31744,i[l|256]=64512,s[l]=24,s[l|256]=24):(i[l]=31744,i[l|256]=64512,s[l]=13,s[l|256]=13)}let r=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,u=0;for(;(c&8388608)===0;)c<<=1,u-=8388608;c&=-8388609,u+=947912704,r[l]=c|u}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)o[l]=l<<23;o[31]=1199570944,o[32]=2147483648;for(let l=33;l<63;++l)o[l]=2147483648+(l-32<<23);o[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(a[l]=1024);return{floatView:t,uint32View:e,baseTable:i,shiftTable:s,mantissaTable:r,exponentTable:o,offsetTable:a}}function px(n){Math.abs(n)>65504&&zt("DataUtils.toHalfFloat(): Value out of range."),n=de(n,-65504,65504),_s.floatView[0]=n;let t=_s.uint32View[0],e=t>>23&511;return _s.baseTable[e]+((t&8388607)>>_s.shiftTable[e])}function mx(n){let t=n>>10;return _s.uint32View[0]=_s.mantissaTable[_s.offsetTable[t]+(n&1023)]+_s.exponentTable[t],_s.floatView[0]}var No=class{static toHalfFloat(t){return px(t)}static fromHalfFloat(t){return mx(t)}};function Gd(n,t,e,i){let s=gx(i);switch(e){case Nd:return n*t;case Za:return n*t/s.components*s.byteLength;case jc:return n*t/s.components*s.byteLength;case lr:return n*t*2/s.components*s.byteLength;case Qc:return n*t*2/s.components*s.byteLength;case Fd:return n*t*3/s.components*s.byteLength;case Ln:return n*t*4/s.components*s.byteLength;case th:return n*t*4/s.components*s.byteLength;case $a:case Ja:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Ka:case ja:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case nh:case sh:return Math.max(n,16)*Math.max(t,8)/4;case eh:case ih:return Math.max(n,8)*Math.max(t,8)/2;case rh:case oh:case lh:case ch:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case ah:case Qa:case hh:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case uh:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case dh:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case fh:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case ph:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case mh:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case gh:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case xh:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case vh:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case _h:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case yh:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case bh:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Mh:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Sh:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case wh:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Th:case Eh:case Ah:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Rh:case Ch:return Math.ceil(n/4)*Math.ceil(t/4)*8;case tl:case Ih:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function gx(n){switch(n){case ni:case Id:return{byteLength:1,components:1};case Oo:case Ld:case mn:return{byteLength:2,components:1};case Jc:case Kc:return{byteLength:2,components:4};case pi:case $c:case zn:return{byteLength:4,components:1};case Pd:case Dd:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?zt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function am(){let n=null,t=!1,e=null,i=null;function s(r,o){i=n.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function _x(n){let t=new WeakMap;function e(l,c){let u=l.array,h=l.usage,d=u.byteLength,m=n.createBuffer();n.bindBuffer(c,m),n.bufferData(c,u,h),l.onUploadCallback();let x;if(u instanceof Float32Array)x=n.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)x=n.HALF_FLOAT;else if(u instanceof Uint16Array)x=n.UNSIGNED_SHORT;else if(u instanceof Int16Array)x=n.SHORT;else if(u instanceof Uint32Array)x=n.UNSIGNED_INT;else if(u instanceof Int32Array)x=n.INT;else if(u instanceof Int8Array)x=n.BYTE;else if(u instanceof Uint8Array)x=n.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)x=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:m,type:x,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:d}}function i(l,c,u){let h=c.array,d=c.updateRanges;if(n.bindBuffer(u,l),d.length===0)n.bufferSubData(u,0,h);else{d.sort(s);let m=0;for(let x=1;x<d.length;x++){let _=d[m],p=d[x];p.start<=_.start+_.count+1?_.count=Math.max(_.count,p.start+p.count-_.start):(++m,d[m]=p)}d.length=m+1;for(let x=0,_=d.length;x<_;x++){let p=d[x];n.bufferSubData(u,p.start*h.BYTES_PER_ELEMENT,h,p.start,p.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(n.deleteBuffer(c.buffer),t.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let h=t.get(l);(!h||h.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let u=t.get(l);if(u===void 0)t.set(l,e(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,l,c),u.version=l.version}}return{get:r,remove:o,update:a}}var yx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,bx=`#ifdef USE_ALPHAHASH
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
#endif`,Sx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,wx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Tx=`#ifdef USE_ALPHATEST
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
#endif`,Ax=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Rx=`#ifdef USE_BATCHING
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
#endif`,Cx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ix=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Lx=`vec3 objectNormal = vec3( normal );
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
} // validated`,Dx=`#ifdef USE_IRIDESCENCE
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
#endif`,Nx=`#ifdef USE_BUMPMAP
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
#endif`,Fx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Ox=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Bx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,kx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,zx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Hx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Vx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Gx=`#define PI 3.141592653589793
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
} // validated`,Wx=`vec3 transformedNormal = objectNormal;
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
#endif`,qx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Xx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Yx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Zx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,$x="gl_FragColor = linearToOutputTexel( gl_FragColor );",Jx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Kx=`#ifdef USE_ENVMAP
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
#endif`,jx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Qx=`#ifdef USE_ENVMAP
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
#endif`,tv=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ev=`#ifdef USE_ENVMAP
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
#endif`,nv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,iv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,sv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,rv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ov=`#ifdef USE_GRADIENTMAP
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
}`,av=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,cv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,hv=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,uv=`#ifdef USE_ANISOTROPY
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
#endif`,dv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,fv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,pv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,mv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,gv=`PhysicalMaterial material;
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
#endif`,xv=`uniform sampler2D dfgLUT;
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
}`,vv=`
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
#endif`,_v=`#if defined( RE_IndirectDiffuse )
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
#endif`,yv=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,bv=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Mv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Sv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,wv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Tv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ev=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Av=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Rv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Cv=`#if defined( USE_POINTS_UV )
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
#endif`,Iv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Lv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Pv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Dv=`#if defined( USE_MORPHCOLORS )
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
#endif`,Nv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Fv=`#ifdef USE_MORPHTARGETS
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
#endif`,Uv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ov=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Bv=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,kv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,zv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Hv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Vv=`#ifdef USE_NORMALMAP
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
#endif`,Gv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Wv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,qv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Xv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Yv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Zv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,$v=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Jv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Kv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,jv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Qv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,t_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,e_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,n_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,i_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,s_=`float getShadowMask() {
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
}`,r_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,o_=`#ifdef USE_SKINNING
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
#endif`,a_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,l_=`#ifdef USE_SKINNING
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
#endif`,c_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,h_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,u_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,d_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,f_=`#ifdef USE_TRANSMISSION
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
#endif`,p_=`#ifdef USE_TRANSMISSION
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
#endif`,m_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,g_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,x_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,v_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,__=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,y_=`uniform sampler2D t2D;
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
}`,b_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,M_=`uniform float backgroundBlurriness;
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
}`,S_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,w_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,T_=`#include <common>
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
}`,E_=`#if DEPTH_PACKING == 3200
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
}`,A_=`#define DISTANCE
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
}`,R_=`#define DISTANCE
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
}`,C_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,I_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,L_=`uniform float scale;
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
}`,P_=`uniform vec3 diffuse;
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
}`,D_=`#include <common>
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
}`,N_=`uniform vec3 diffuse;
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
}`,F_=`#define LAMBERT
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
}`,U_=`#define LAMBERT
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
}`,O_=`#define MATCAP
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
}`,B_=`#define MATCAP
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
}`,k_=`#define NORMAL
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
}`,z_=`#define NORMAL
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
}`,H_=`#define PHONG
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
}`,V_=`#define PHONG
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
}`,G_=`#define STANDARD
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
}`,W_=`#define STANDARD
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
}`,q_=`#define TOON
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
}`,X_=`#define TOON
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
}`,Y_=`uniform float size;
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
}`,Z_=`uniform vec3 diffuse;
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
}`,$_=`#include <common>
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
}`,J_=`uniform vec3 color;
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
}`,K_=`uniform float rotation;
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
}`,j_=`uniform vec3 diffuse;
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
}`,ee={alphahash_fragment:yx,alphahash_pars_fragment:bx,alphamap_fragment:Mx,alphamap_pars_fragment:Sx,alphatest_fragment:wx,alphatest_pars_fragment:Tx,aomap_fragment:Ex,aomap_pars_fragment:Ax,batching_pars_vertex:Rx,batching_vertex:Cx,begin_vertex:Ix,beginnormal_vertex:Lx,bsdfs:Px,iridescence_fragment:Dx,bumpmap_pars_fragment:Nx,clipping_planes_fragment:Fx,clipping_planes_pars_fragment:Ux,clipping_planes_pars_vertex:Ox,clipping_planes_vertex:Bx,color_fragment:kx,color_pars_fragment:zx,color_pars_vertex:Hx,color_vertex:Vx,common:Gx,defaultnormal_vertex:Wx,displacementmap_pars_vertex:qx,displacementmap_vertex:Xx,emissivemap_fragment:Yx,emissivemap_pars_fragment:Zx,colorspace_fragment:$x,colorspace_pars_fragment:Jx,envmap_fragment:Kx,envmap_common_pars_fragment:jx,envmap_pars_fragment:Qx,envmap_pars_vertex:tv,envmap_physical_pars_fragment:uv,envmap_vertex:ev,fog_vertex:nv,fog_pars_vertex:iv,fog_fragment:sv,fog_pars_fragment:rv,gradientmap_pars_fragment:ov,lightmap_pars_fragment:av,lights_lambert_fragment:lv,lights_lambert_pars_fragment:cv,lights_pars_begin:hv,lights_toon_fragment:dv,lights_toon_pars_fragment:fv,lights_phong_fragment:pv,lights_phong_pars_fragment:mv,lights_physical_fragment:gv,lights_physical_pars_fragment:xv,lights_fragment_begin:vv,lights_fragment_maps:_v,lights_fragment_end:yv,lightprobes_pars_fragment:bv,logdepthbuf_fragment:Mv,logdepthbuf_pars_fragment:Sv,logdepthbuf_pars_vertex:wv,logdepthbuf_vertex:Tv,map_fragment:Ev,map_pars_fragment:Av,map_particle_fragment:Rv,map_particle_pars_fragment:Cv,metalnessmap_fragment:Iv,metalnessmap_pars_fragment:Lv,morphinstance_vertex:Pv,morphcolor_vertex:Dv,morphnormal_vertex:Nv,morphtarget_pars_vertex:Fv,morphtarget_vertex:Uv,normal_fragment_begin:Ov,normal_fragment_maps:Bv,normal_pars_fragment:kv,normal_pars_vertex:zv,normal_vertex:Hv,normalmap_pars_fragment:Vv,clearcoat_normal_fragment_begin:Gv,clearcoat_normal_fragment_maps:Wv,clearcoat_pars_fragment:qv,iridescence_pars_fragment:Xv,opaque_fragment:Yv,packing:Zv,premultiplied_alpha_fragment:$v,project_vertex:Jv,dithering_fragment:Kv,dithering_pars_fragment:jv,roughnessmap_fragment:Qv,roughnessmap_pars_fragment:t_,shadowmap_pars_fragment:e_,shadowmap_pars_vertex:n_,shadowmap_vertex:i_,shadowmask_pars_fragment:s_,skinbase_vertex:r_,skinning_pars_vertex:o_,skinning_vertex:a_,skinnormal_vertex:l_,specularmap_fragment:c_,specularmap_pars_fragment:h_,tonemapping_fragment:u_,tonemapping_pars_fragment:d_,transmission_fragment:f_,transmission_pars_fragment:p_,uv_pars_fragment:m_,uv_pars_vertex:g_,uv_vertex:x_,worldpos_vertex:v_,background_vert:__,background_frag:y_,backgroundCube_vert:b_,backgroundCube_frag:M_,cube_vert:S_,cube_frag:w_,depth_vert:T_,depth_frag:E_,distance_vert:A_,distance_frag:R_,equirect_vert:C_,equirect_frag:I_,linedashed_vert:L_,linedashed_frag:P_,meshbasic_vert:D_,meshbasic_frag:N_,meshlambert_vert:F_,meshlambert_frag:U_,meshmatcap_vert:O_,meshmatcap_frag:B_,meshnormal_vert:k_,meshnormal_frag:z_,meshphong_vert:H_,meshphong_frag:V_,meshphysical_vert:G_,meshphysical_frag:W_,meshtoon_vert:q_,meshtoon_frag:X_,points_vert:Y_,points_frag:Z_,shadow_vert:$_,shadow_frag:J_,sprite_vert:K_,sprite_frag:j_},rl=class extends _n{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Da(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Qs(5,5,5),r=new Te({name:"CubemapFromEquirect",uniforms:Fr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:$n,blending:Pr});r.uniforms.tEquirect.value=e;let o=new ve(s,r),a=e.minFilter;return e.minFilter===Cs&&(e.minFilter=Qe),new Do(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},Uh=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Do(1,10,null),this._boxMesh=new ve(new Qs(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let i;return t.mapping===Rs||t.mapping===ar?(this._cubemapMaterial===null&&(this._cubemapMaterial=Hp(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=zp(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=t,this.render(e,0,i),e}render(t,e,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Hp(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=zp(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Oh(n,t,e){return new rl(n,{minFilter:Cs,generateMipmaps:t,type:mn,colorSpace:Cr,depthBuffer:e})}function zo(n,t,e){return new Te({name:n,uniforms:t,vertexShader:ee.cube_vert,fragmentShader:e,side:$n,blending:Pr,depthTest:!1,depthWrite:!1})}function zp(n){return zo(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Hp(n){return zo(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Q_=256,Vp=256,ty=512,Xd=class{constructor(t){this._cubeMapGenerator=new Uh(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,i=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(Ph(6/r),16),Q_),a=Math.min(2*o,Vp),l=2/a,c=2/o,u=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==o&&(i.dispose(),i=null),i===null&&(i=Oh(o,!1,!1),i.texture.minFilter=Qe);let h=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=ey());let d=this._blurMaterial.uniforms;return d.envMap.value=h.texture,d.falloff.value=-.5/(u*u),d.level.value=Math.log2(h.width/a),d.sourceSize.value=a,d.radius.value=o>16?Math.ceil(4*u/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Rs||t.mapping===ar?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Ph(s),Vp),ty);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Oh(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function ey(){return zo("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Tt={common:{diffuse:{value:new Wt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Yt},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Yt}},envmap:{envMap:{value:null},envMapRotation:{value:new Yt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Yt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Yt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Yt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Yt},normalScale:{value:new At(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Yt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Yt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Yt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Yt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Wt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Wt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0},uvTransform:{value:new Yt}},sprite:{diffuse:{value:new Wt(16777215)},opacity:{value:1},center:{value:new At(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Yt},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0}}},ss={basic:{uniforms:Hn([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.fog]),vertexShader:ee.meshbasic_vert,fragmentShader:ee.meshbasic_frag},lambert:{uniforms:Hn([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,Tt.lights,{emissive:{value:new Wt(0)},envMapIntensity:{value:1}}]),vertexShader:ee.meshlambert_vert,fragmentShader:ee.meshlambert_frag},phong:{uniforms:Hn([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,Tt.lights,{emissive:{value:new Wt(0)},specular:{value:new Wt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ee.meshphong_vert,fragmentShader:ee.meshphong_frag},standard:{uniforms:Hn([Tt.common,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.roughnessmap,Tt.metalnessmap,Tt.fog,Tt.lights,{emissive:{value:new Wt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ee.meshphysical_vert,fragmentShader:ee.meshphysical_frag},toon:{uniforms:Hn([Tt.common,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.gradientmap,Tt.fog,Tt.lights,{emissive:{value:new Wt(0)}}]),vertexShader:ee.meshtoon_vert,fragmentShader:ee.meshtoon_frag},matcap:{uniforms:Hn([Tt.common,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,{matcap:{value:null}}]),vertexShader:ee.meshmatcap_vert,fragmentShader:ee.meshmatcap_frag},points:{uniforms:Hn([Tt.points,Tt.fog]),vertexShader:ee.points_vert,fragmentShader:ee.points_frag},dashed:{uniforms:Hn([Tt.common,Tt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ee.linedashed_vert,fragmentShader:ee.linedashed_frag},depth:{uniforms:Hn([Tt.common,Tt.displacementmap]),vertexShader:ee.depth_vert,fragmentShader:ee.depth_frag},normal:{uniforms:Hn([Tt.common,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,{opacity:{value:1}}]),vertexShader:ee.meshnormal_vert,fragmentShader:ee.meshnormal_frag},sprite:{uniforms:Hn([Tt.sprite,Tt.fog]),vertexShader:ee.sprite_vert,fragmentShader:ee.sprite_frag},background:{uniforms:{uvTransform:{value:new Yt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ee.background_vert,fragmentShader:ee.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Yt}},vertexShader:ee.backgroundCube_vert,fragmentShader:ee.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ee.cube_vert,fragmentShader:ee.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ee.equirect_vert,fragmentShader:ee.equirect_frag},distance:{uniforms:Hn([Tt.common,Tt.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ee.distance_vert,fragmentShader:ee.distance_frag},shadow:{uniforms:Hn([Tt.lights,Tt.fog,{color:{value:new Wt(0)},opacity:{value:1}}]),vertexShader:ee.shadow_vert,fragmentShader:ee.shadow_frag}};ss.physical={uniforms:Hn([ss.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Yt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Yt},clearcoatNormalScale:{value:new At(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Yt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Yt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Yt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Yt},sheen:{value:0},sheenColor:{value:new Wt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Yt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Yt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Yt},transmissionSamplerSize:{value:new At},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Yt},attenuationDistance:{value:0},attenuationColor:{value:new Wt(0)},specularColor:{value:new Wt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Yt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Yt},anisotropyVector:{value:new At},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Yt}}]),vertexShader:ee.meshphysical_vert,fragmentShader:ee.meshphysical_frag};var Nh={r:0,b:0,g:0},ny=new Gt,lm=new Yt;lm.set(-1,0,0,0,1,0,0,0,1);function iy(n,t,e,i,s,r){let o=new Wt(0),a=s===!0?0:1,l,c,u=null,h=0,d=null,m=new WeakMap,x=null;function _(S){let b=S.isScene===!0?S.background:null;if(b&&b.isTexture){let g=b.mapping;(g===Rs||g===ar||g===Xa||g===Ya)&&S.backgroundBlurriness>0&&b.isPMREMTexture===!1?b=p(S):b=t.get(b)}return b}function p(S){let b=S.background,g=m.get(S);g===void 0&&(g={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){g.texture.removeEventListener("dispose",g.onTextureDispose),g.texture=null,g.renderTarget.dispose(),g.renderTarget=null}},m.set(S,g));let T=S.backgroundBlurriness;if(g.texture!==b||g.version!==b.pmremVersion||g.blurriness!==T){let I=b.image;if(!(I&&(b.isCubeTexture===!0?I.length===6&&I.includes(void 0)===!1:I.height>0)))return null;x===null&&(x=new Xd(n)),g.renderTarget=x.fromTexture(b,T,g.renderTarget),g.texture!==b&&(g.texture!==null&&g.texture.removeEventListener("dispose",g.onTextureDispose),b.addEventListener("dispose",g.onTextureDispose),g.texture=b),g.version=b.pmremVersion,g.blurriness=T}return g.renderTarget.texture}function f(S){let b=!1,g=_(S);g===null?E(o,a):g&&g.isColor&&(E(g,1),b=!0);let T=n.xr.getEnvironmentBlendMode();T==="additive"?e.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||b)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function y(S,b){let g=_(b);g&&g.isCubeTexture?(c===void 0&&(c=new ve(new Qs(1,1,1),new Te({name:"BackgroundCubeMaterial",uniforms:Fr(ss.backgroundCube.uniforms),vertexShader:ss.backgroundCube.vertexShader,fragmentShader:ss.backgroundCube.fragmentShader,side:$n,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(T,I,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=g,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(ny.makeRotationFromEuler(b.backgroundRotation)).transpose(),g.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(lm),c.material.toneMapped=xe.getTransfer(g.colorSpace)!==De,(u!==g||h!==g.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,u=g,h=g.version,d=n.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null)):g&&g.isTexture&&(l===void 0&&(l=new ve(new wi(2,2),new Te({name:"BackgroundMaterial",uniforms:Fr(ss.background.uniforms),vertexShader:ss.background.vertexShader,fragmentShader:ss.background.fragmentShader,side:rr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=g,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=xe.getTransfer(g.colorSpace)!==De,g.matrixAutoUpdate===!0&&g.updateMatrix(),l.material.uniforms.uvTransform.value.copy(g.matrix),(u!==g||h!==g.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,u=g,h=g.version,d=n.toneMapping),l.layers.enableAll(),S.unshift(l,l.geometry,l.material,0,0,null))}function E(S,b){S.getRGB(Nh,zd(n)),e.buffers.color.setClear(Nh.r,Nh.g,Nh.b,b,r)}function M(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),m=new WeakMap,x!==null&&(x.dispose(),x=null)}return{getClearColor:function(){return o},setClearColor:function(S,b=1){o.set(S),a=b,E(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(S){a=S,E(o,a)},render:f,addToRenderList:y,dispose:M}}function sy(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,o=!1;function a(P,N,F,R,B){let W=!1,V=h(P,R,F,N);r!==V&&(r=V,c(r.object)),W=m(P,R,F,B),W&&x(P,R,F,B),B!==null&&t.update(B,n.ELEMENT_ARRAY_BUFFER),(W||o)&&(o=!1,M(P,N,F,R),B!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(B).buffer))}function l(){return n.createVertexArray()}function c(P){return n.bindVertexArray(P)}function u(P){return n.deleteVertexArray(P)}function h(P,N,F,R){let B=R.wireframe===!0,W=i[N.id];W===void 0&&(W={},i[N.id]=W);let V=P.isInstancedMesh===!0?P.id:0,U=W[V];U===void 0&&(U={},W[V]=U);let q=U[F.id];q===void 0&&(q={},U[F.id]=q);let Q=q[B];return Q===void 0&&(Q=d(l()),q[B]=Q),Q}function d(P){let N=[],F=[],R=[];for(let B=0;B<e;B++)N[B]=0,F[B]=0,R[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:F,attributeDivisors:R,object:P,attributes:{},index:null}}function m(P,N,F,R){let B=r.attributes,W=N.attributes,V=0,U=F.getAttributes();for(let q in U)if(U[q].location>=0){let dt=B[q],gt=W[q];if(gt===void 0&&(q==="instanceMatrix"&&P.instanceMatrix&&(gt=P.instanceMatrix),q==="instanceColor"&&P.instanceColor&&(gt=P.instanceColor)),dt===void 0||dt.attribute!==gt||gt&&dt.data!==gt.data)return!0;V++}return r.attributesNum!==V||r.index!==R}function x(P,N,F,R){let B={},W=N.attributes,V=0,U=F.getAttributes();for(let q in U)if(U[q].location>=0){let dt=W[q];dt===void 0&&(q==="instanceMatrix"&&P.instanceMatrix&&(dt=P.instanceMatrix),q==="instanceColor"&&P.instanceColor&&(dt=P.instanceColor));let gt={};gt.attribute=dt,dt&&dt.data&&(gt.data=dt.data),B[q]=gt,V++}r.attributes=B,r.attributesNum=V,r.index=R}function _(){let P=r.newAttributes;for(let N=0,F=P.length;N<F;N++)P[N]=0}function p(P){f(P,0)}function f(P,N){let F=r.newAttributes,R=r.enabledAttributes,B=r.attributeDivisors;F[P]=1,R[P]===0&&(n.enableVertexAttribArray(P),R[P]=1),B[P]!==N&&(n.vertexAttribDivisor(P,N),B[P]=N)}function y(){let P=r.newAttributes,N=r.enabledAttributes;for(let F=0,R=N.length;F<R;F++)N[F]!==P[F]&&(n.disableVertexAttribArray(F),N[F]=0)}function E(P,N,F,R,B,W,V){V===!0?n.vertexAttribIPointer(P,N,F,B,W):n.vertexAttribPointer(P,N,F,R,B,W)}function M(P,N,F,R){_();let B=R.attributes,W=F.getAttributes(),V=N.defaultAttributeValues;for(let U in W){let q=W[U];if(q.location>=0){let Q=B[U];if(Q===void 0&&(U==="instanceMatrix"&&P.instanceMatrix&&(Q=P.instanceMatrix),U==="instanceColor"&&P.instanceColor&&(Q=P.instanceColor)),Q!==void 0){let dt=Q.normalized,gt=Q.itemSize,Lt=t.get(Q);if(Lt===void 0)continue;let K=Lt.buffer,ft=Lt.type,xt=Lt.bytesPerElement,Nt=ft===n.INT||ft===n.UNSIGNED_INT||Q.gpuType===$c;if(Q.isInterleavedBufferAttribute){let St=Q.data,Zt=St.isInterleavedBuffer===!0?St.stride:St.itemSize,sn=Q.offset;if(St.isInstancedInterleavedBuffer||St.isInstancedBufferAttribute){for(let Bt=0;Bt<q.locationSize;Bt++)f(q.location+Bt,St.meshPerAttribute);P.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=St.meshPerAttribute*St.count)}else for(let Bt=0;Bt<q.locationSize;Bt++)p(q.location+Bt);n.bindBuffer(n.ARRAY_BUFFER,K);for(let Bt=0;Bt<q.locationSize;Bt++)E(q.location+Bt,gt/q.locationSize,ft,dt,Zt*xt,(sn+gt/q.locationSize*Bt)*xt,Nt)}else{if(Q.isInstancedBufferAttribute){for(let St=0;St<q.locationSize;St++)f(q.location+St,Q.meshPerAttribute);P.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let St=0;St<q.locationSize;St++)p(q.location+St);n.bindBuffer(n.ARRAY_BUFFER,K);for(let St=0;St<q.locationSize;St++)E(q.location+St,gt/q.locationSize,ft,dt,gt*xt,gt/q.locationSize*St*xt,Nt)}}else if(V!==void 0){let dt=V[U];if(dt!==void 0)switch(dt.length){case 2:n.vertexAttrib2fv(q.location,dt);break;case 3:n.vertexAttrib3fv(q.location,dt);break;case 4:n.vertexAttrib4fv(q.location,dt);break;default:n.vertexAttrib1fv(q.location,dt)}}}}y()}function S(){I();for(let P in i){let N=i[P];for(let F in N){let R=N[F];for(let B in R){let W=R[B];for(let V in W)u(W[V].object),delete W[V];delete R[B]}}delete i[P]}}function b(P){if(i[P.id]===void 0)return;let N=i[P.id];for(let F in N){let R=N[F];for(let B in R){let W=R[B];for(let V in W)u(W[V].object),delete W[V];delete R[B]}}delete i[P.id]}function g(P){for(let N in i){let F=i[N];for(let R in F){let B=F[R];if(B[P.id]===void 0)continue;let W=B[P.id];for(let V in W)u(W[V].object),delete W[V];delete B[P.id]}}}function T(P){for(let N in i){let F=i[N],R=P.isInstancedMesh===!0?P.id:0,B=F[R];if(B!==void 0){for(let W in B){let V=B[W];for(let U in V)u(V[U].object),delete V[U];delete B[W]}delete F[R],Object.keys(F).length===0&&delete i[N]}}}function I(){A(),o=!0,r!==s&&(r=s,c(r.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:I,resetDefaultState:A,dispose:S,releaseStatesOfGeometry:b,releaseStatesOfObject:T,releaseStatesOfProgram:g,initAttributes:_,enableAttribute:p,disableUnusedAttributes:y}}function ry(n,t,e){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),e.update(c,i,1)}function o(l,c,u){u!==0&&(n.drawArraysInstanced(i,l,c,u),e.update(c,i,u))}function a(l,c,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,u);let d=0;for(let m=0;m<u;m++)d+=c[m];e.update(d,i,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function oy(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let g=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(g){return!(g!==Ln&&i.convert(g)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(g){let T=g===mn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(g!==ni&&g!==zn&&!T&&i.convert(g)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(g){if(g==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",u=l(c);u!==c&&(zt("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&h===!1;e.reversedDepthBuffer===!0&&h===!1&&zt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&h===!0&&zt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let m=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),f=n.getParameter(n.MAX_VERTEX_ATTRIBS),y=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),E=n.getParameter(n.MAX_VARYING_VECTORS),M=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),S=n.getParameter(n.MAX_SAMPLES),b=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:h,maxTextures:m,maxVertexTextures:x,maxTextureSize:_,maxCubemapSize:p,maxAttributes:f,maxVertexUniforms:y,maxVaryings:E,maxFragmentUniforms:M,maxSamples:S,samples:b}}function ay(n){let t=this,e=null,i=0,s=!1,r=!1,o=new Ui,a=new Yt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let m=h.length!==0||d||i!==0||s;return s=d,i=h.length,m},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){e=u(h,d,0)},this.setState=function(h,d,m){let x=h.clippingPlanes,_=h.clipIntersection,p=h.clipShadows,f=n.get(h);if(!s||x===null||x.length===0||r&&!p)r?u(null):c();else{let y=r?0:i,E=y*4,M=f.clippingState||null;l.value=M,M=u(x,d,E,m);for(let S=0;S!==E;++S)M[S]=e[S];f.clippingState=M,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function u(h,d,m,x){let _=h!==null?h.length:0,p=null;if(_!==0){if(p=l.value,x!==!0||p===null){let f=m+_*4,y=d.matrixWorldInverse;a.getNormalMatrix(y),(p===null||p.length<f)&&(p=new Float32Array(f));for(let E=0,M=m;E!==_;++E,M+=4)o.copy(h[E]).applyMatrix4(y,a),o.normal.toArray(p,M),p[M+3]=o.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,p}}var Gp=256,ly=3,cy=20,cm=256,hm=16,hy=3,uy=new G,dy=new Wt,Bh=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Uh(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:o=256,position:a=uy}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),u=this._getSourceTarget(!0);e>0&&(u.texture.mipmapsAutoUpdate=!1);let h=l.autoClear,d=l.autoClearColor,m=l.autoClearDepth,x=l.autoClearStencil,_=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(t.background=l.getClearColor(dy));let p=new Do(i,s,u);return p.position.copy(a),p.update(l,t),l.autoClear=h,l.autoClearColor=d,l.autoClearDepth=m,l.autoClearStencil=x,t.background=_,e>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Gp,Ph(t))}_fromTexture(t,e){t.mapping===Rs||t.mapping===ar?this._setSize(t.image.length===0?Gp:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=Oh(t,!1,!1),i=Math.log2(t)-ly;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Oh(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=fy(),this._integrationMaterial=py());let e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/hm);for(let o=0;o<=i;o++){let a=n.lodToRoughness(o,i);if(o>i-hy)r.roughness.value=a,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(cm*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=my());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,i),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,i)}};function fy(){return zo("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${cm}u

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
	`)}function py(){return zo("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:hm}},`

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
	`)}function my(){return zo("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${cy}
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
	`)}function gy(n){let t=new WeakMap,e=new WeakMap,i=null;function s(d,m=!1){return d==null?null:m?o(d):r(d)}function r(d){if(d&&d.isTexture){let m=d.mapping;if(m===Xa||m===Ya)if(t.has(d)){let x=t.get(d).texture;return a(x,d.mapping)}else{let x=d.image;if(x&&x.height>0){let _=new rl(x.height);return _.fromEquirectangularTexture(n,d),t.set(d,_),d.addEventListener("dispose",c),a(_.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let m=d.mapping,x=m===Xa||m===Ya,_=m===Rs||m===ar;if(x||_){let p=e.get(d),f=p!==void 0?p.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==f)return i===null&&(i=new Bh(n)),p=x?i.fromEquirectangular(d,p):i.fromCubemap(d,p),p.texture.pmremVersion=d.pmremVersion,e.set(d,p),p.texture;if(p!==void 0)return p.texture;{let y=d.image;return x&&y&&y.height>0||_&&y&&l(y)?(i===null&&(i=new Bh(n)),p=x?i.fromEquirectangular(d):i.fromCubemap(d),p.texture.pmremVersion=d.pmremVersion,e.set(d,p),d.addEventListener("dispose",u),p.texture):null}}}return d}function a(d,m){return m===Xa?d.mapping=Rs:m===Ya&&(d.mapping=ar),d}function l(d){let m=0,x=6;for(let _=0;_<x;_++)d[_]!==void 0&&m++;return m===x}function c(d){let m=d.target;m.removeEventListener("dispose",c);let x=t.get(m);x!==void 0&&(t.delete(m),x.dispose())}function u(d){let m=d.target;m.removeEventListener("dispose",u);let x=e.get(m);x!==void 0&&(e.delete(m),x.dispose())}function h(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:h}}function xy(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&$i("WebGLRenderer: "+i+" extension not supported."),s}}}function vy(n,t,e,i){let s={},r=new WeakMap,o=new FinalizationRegistry(x=>delete s[x]);function a(x){l(x.target)}function l(x){x.index!==null&&t.remove(x.index);for(let p in x.attributes)t.remove(x.attributes[p]);x.removeEventListener("dispose",a),delete s[x.id],o.unregister(x);let _=r.get(x);_&&(t.remove(_),r.delete(x)),i.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,e.memory.geometries--}function c(x,_){return s[_.id]!==void 0||(_.addEventListener("dispose",a),s[_.id]=new WeakRef(_),o.register(_,_.id,_),e.memory.geometries++),_}function u(x){let _=x.attributes;for(let p in _)t.update(_[p],n.ARRAY_BUFFER)}function h(x){let _=x.index,p=x.attributes.position,f=0;if(p===void 0)return;let y=_!==null?_.count:p.count-1,E=p.count>=65535?Ra:Aa,M=new E(Math.ceil(y/3)*6,1),S=M.array;if(_!==null){let g=_.array;f=_.version;for(let T=0,I=0;T<y;T+=3){let A=g[T+0],P=g[T+1],N=g[T+2];S[I++]=A,S[I++]=P,S[I++]=P,S[I++]=N,S[I++]=N,S[I++]=A}}else{f=p.version;for(let g=0,T=0;g<y;g+=3){let I=g+0,A=g+1,P=g+2;S[T++]=I,S[T++]=A,S[T++]=A,S[T++]=P,S[T++]=P,S[T++]=I}}M.version=f;let b=r.get(x);b&&t.remove(b),r.set(x,M)}function d(x){let _=r.get(x);if(_){let p=x.index;p!==null&&_.version<p.version&&h(x)}else h(x);return r.get(x)}function m(){for(let x in s){let _=s[x].deref();_!==void 0&&l(_)}}return{get:c,update:u,getWireframeAttribute:d,dispose:m}}function _y(n,t,e){let i;function s(h){i=h}let r,o;function a(h){r=h.type,o=h.bytesPerElement}function l(h,d){n.drawElements(i,d,r,h*o),e.update(d,i,1)}function c(h,d,m){m!==0&&(n.drawElementsInstanced(i,d,r,h*o,m),e.update(d,i,m))}function u(h,d,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,h,0,m);let _=0;for(let p=0;p<m;p++)_+=d[p];e.update(_,i,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function yy(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:Ht("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function by(n,t,e){let i=new WeakMap,s=new _e;function r(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,d=i.get(a);if(d===void 0||d.count!==h){let I=function(){g.dispose(),i.delete(a),a.removeEventListener("dispose",I)};d!==void 0&&d.texture.dispose();let m=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],f=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],E=0;m===!0&&(E=1),x===!0&&(E=2),_===!0&&(E=3);let M=a.attributes.position.count*E,S=1;M>t.maxTextureSize&&(S=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let b=new Float32Array(M*S*4*h),g=new wa(b,M,S,h);g.type=zn,g.needsUpdate=!0;let T=E*4;for(let A=0;A<h;A++){let P=p[A],N=f[A],F=y[A],R=M*S*4*A;for(let B=0;B<P.count;B++){let W=B*T;m===!0&&(s.fromBufferAttribute(P,B),b[R+W+0]=s.x,b[R+W+1]=s.y,b[R+W+2]=s.z,b[R+W+3]=0),x===!0&&(s.fromBufferAttribute(N,B),b[R+W+4]=s.x,b[R+W+5]=s.y,b[R+W+6]=s.z,b[R+W+7]=0),_===!0&&(s.fromBufferAttribute(F,B),b[R+W+8]=s.x,b[R+W+9]=s.y,b[R+W+10]=s.z,b[R+W+11]=F.itemSize===4?s.w:1)}}d={count:h,texture:g,size:new At(M,S)},i.set(a,d),a.addEventListener("dispose",I)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let m=0;for(let _=0;_<c.length;_++)m+=c[_];let x=a.morphTargetsRelative?1:1-m;l.getUniforms().setValue(n,"morphTargetBaseInfluence",x),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function My(n,t,e,i,s){let r=new WeakMap;function o(c){let u=s.render.frame,h=c.geometry,d=t.get(c,h);if(r.get(d)!==u&&(t.update(d),r.set(d,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let m=c.skeleton;r.get(m)!==u&&(m.update(),r.set(m,u))}return d}function a(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),i.releaseStatesOfObject(u),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:o,dispose:a}}var Sy={[bd]:"LINEAR_TONE_MAPPING",[Md]:"REINHARD_TONE_MAPPING",[Sd]:"CINEON_TONE_MAPPING",[wd]:"ACES_FILMIC_TONE_MAPPING",[Ed]:"AGX_TONE_MAPPING",[Ad]:"NEUTRAL_TONE_MAPPING",[Td]:"CUSTOM_TONE_MAPPING"};function wy(n,t,e,i,s,r){let o=new _n(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,u=new cn;u.setAttribute("position",new te([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new te([0,2,0,0,2,0],2));let h=new Fc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new ve(u,h),m=new Es(-1,1,1,-1,0,1),x=null,_=null,p=!1,f,y=null,E=[],M=!1,S=performance.now();this.setSize=function(b,g){o.setSize(b,g),a!==null&&a.setSize(b,g),l!==null&&l.setSize(b,g);for(let T=0;T<E.length;T++){let I=E[T];I.setSize&&I.setSize(b,g)}},this.setEffects=function(b){E=b,M=E.length>0&&E[0].isRenderPass===!0;let g=o.width,T=o.height;E.length>0&&a===null&&(a=new _n(g,T,{type:mn,depthBuffer:!1,stencilBuffer:!1}),l=new _n(g,T,{type:mn,depthBuffer:!1,stencilBuffer:!1}));let I=s===!0&&E.some(A=>A.needsDepthTexture===!0);I!==(o.depthTexture!==null)&&(I===!0&&c===null&&(c=new Oi(g,T),r===!0&&(c.format=ns,c.type=Nr)),o.dispose(),o.depthTexture=I?c:null,o.resolveDepthBuffer=I,o.storeMultisampledDepthBuffer=I);for(let A=0;A<E.length;A++){let P=E[A];P.setSize&&P.setSize(g,T),I&&P.needsDepthTexture===!0&&P.setDepthTexture&&P.setDepthTexture(c)}},this.begin=function(b,g){if(p||b.toneMapping===es&&E.length===0)return!1;if(y=g,g!==null){let T=g.width,I=g.height;(o.width!==T||o.height!==I)&&this.setSize(T,I)}return M===!1&&b.setRenderTarget(o),f=b.toneMapping,b.toneMapping=es,!0},this.hasRenderPass=function(){return M},this.end=function(b){b.toneMapping=f,p=!0;let g=performance.now(),T=(g-S)/1e3;S=g;let I=o,A=a;for(let P=0;P<E.length;P++){let N=E[P];N.enabled!==!1&&(N.render(b,A,I,T),N.needsSwap!==!1&&(I=A,A=A===a?l:a))}if(x!==b.outputColorSpace||_!==b.toneMapping){x=b.outputColorSpace,_=b.toneMapping,h.defines={},xe.getTransfer(x)===De&&(h.defines.SRGB_TRANSFER="");let P=Sy[_];P&&(h.defines[P]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=I.texture,b.setRenderTarget(y),b.render(d,m),y=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u.dispose(),h.dispose()}}var um=new Zn,dm=new Oi(1,1),fm=new Na(1),pm=new wa,mm=new Ir,gm=new Da,Wp=[],qp=[],Xp=new Float32Array(16),Yp=new Float32Array(9),Zp=new Float32Array(4);function Ho(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=Wp[s];if(r===void 0&&(r=new Float32Array(s),Wp[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function yn(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function bn(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function zh(n,t){let e=qp[t];e===void 0&&(e=new Int32Array(t),qp[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function Ty(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function Ey(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(yn(e,t))return;n.uniform2fv(this.addr,t),bn(e,t)}}function Ay(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(yn(e,t))return;n.uniform3fv(this.addr,t),bn(e,t)}}function Ry(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(yn(e,t))return;n.uniform4fv(this.addr,t),bn(e,t)}}function Cy(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(yn(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),bn(e,t)}else{if(yn(e,i))return;Zp.set(i),n.uniformMatrix2fv(this.addr,!1,Zp),bn(e,i)}}function Iy(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(yn(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),bn(e,t)}else{if(yn(e,i))return;Yp.set(i),n.uniformMatrix3fv(this.addr,!1,Yp),bn(e,i)}}function Ly(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(yn(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),bn(e,t)}else{if(yn(e,i))return;Xp.set(i),n.uniformMatrix4fv(this.addr,!1,Xp),bn(e,i)}}function Py(n,t){let e=this.cache;t=Number(t),e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function Dy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(yn(e,t))return;n.uniform2iv(this.addr,t),bn(e,t)}}function Ny(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(yn(e,t))return;n.uniform3iv(this.addr,t),bn(e,t)}}function Fy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(yn(e,t))return;n.uniform4iv(this.addr,t),bn(e,t)}}function Uy(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function Oy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(yn(e,t))return;n.uniform2uiv(this.addr,t),bn(e,t)}}function By(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(yn(e,t))return;n.uniform3uiv(this.addr,t),bn(e,t)}}function ky(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(yn(e,t))return;n.uniform4uiv(this.addr,t),bn(e,t)}}function Hh(n){return n.version===0&&(n.compareFunction=Bd,n.needsUpdate=!0),n}function zy(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=Hh(dm):r=um,e.setTexture2D(t||r,s)}function Hy(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||mm,s)}function Vy(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=Hh(fm):r=gm,e.setTextureCube(t||r,s)}function Gy(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||pm,s)}function Wy(n){switch(n){case 5126:return Ty;case 35664:return Ey;case 35665:return Ay;case 35666:return Ry;case 35674:return Cy;case 35675:return Iy;case 35676:return Ly;case 5124:case 35670:return Py;case 35667:case 35671:return Dy;case 35668:case 35672:return Ny;case 35669:case 35673:return Fy;case 5125:return Uy;case 36294:return Oy;case 36295:return By;case 36296:return ky;case 35678:case 36198:case 36298:case 36306:case 35682:return zy;case 35679:case 36299:case 36307:return Hy;case 35680:case 36300:case 36308:case 36293:return Vy;case 36289:case 36303:case 36311:case 36292:return Gy}}function qy(n,t){n.uniform1fv(this.addr,t)}function Xy(n,t){let e=Ho(t,this.size,2);n.uniform2fv(this.addr,e)}function Yy(n,t){let e=Ho(t,this.size,3);n.uniform3fv(this.addr,e)}function Zy(n,t){let e=Ho(t,this.size,4);n.uniform4fv(this.addr,e)}function $y(n,t){let e=Ho(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function Jy(n,t){let e=Ho(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function Ky(n,t){let e=Ho(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function jy(n,t){n.uniform1iv(this.addr,t)}function Qy(n,t){n.uniform2iv(this.addr,t)}function tb(n,t){n.uniform3iv(this.addr,t)}function eb(n,t){n.uniform4iv(this.addr,t)}function nb(n,t){n.uniform1uiv(this.addr,t)}function ib(n,t){n.uniform2uiv(this.addr,t)}function sb(n,t){n.uniform3uiv(this.addr,t)}function rb(n,t){n.uniform4uiv(this.addr,t)}function ob(n,t,e){let i=this.cache,s=t.length,r=zh(e,s);yn(i,r)||(n.uniform1iv(this.addr,r),bn(i,r));let o;this.type===n.SAMPLER_2D_SHADOW?o=Hh(dm):o=um;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function ab(n,t,e){let i=this.cache,s=t.length,r=zh(e,s);yn(i,r)||(n.uniform1iv(this.addr,r),bn(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||mm,r[o])}function lb(n,t,e){let i=this.cache,s=t.length,r=zh(e,s);yn(i,r)||(n.uniform1iv(this.addr,r),bn(i,r));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=Hh(fm):o=gm;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function cb(n,t,e){let i=this.cache,s=t.length,r=zh(e,s);yn(i,r)||(n.uniform1iv(this.addr,r),bn(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||pm,r[o])}function hb(n){switch(n){case 5126:return qy;case 35664:return Xy;case 35665:return Yy;case 35666:return Zy;case 35674:return $y;case 35675:return Jy;case 35676:return Ky;case 5124:case 35670:return jy;case 35667:case 35671:return Qy;case 35668:case 35672:return tb;case 35669:case 35673:return eb;case 5125:return nb;case 36294:return ib;case 36295:return sb;case 36296:return rb;case 35678:case 36198:case 36298:case 36306:case 35682:return ob;case 35679:case 36299:case 36307:return ab;case 35680:case 36300:case 36308:case 36293:return lb;case 36289:case 36303:case 36311:case 36292:return cb}}var Yd=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Wy(e.type)}},Zd=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=hb(e.type)}},$d=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},Wd=/(\w+)(\])?(\[|\.)?/g;function $p(n,t){n.seq.push(t),n.map[t.id]=t}function ub(n,t,e){let i=n.name,s=i.length;for(Wd.lastIndex=0;;){let r=Wd.exec(i),o=Wd.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){$p(e,c===void 0?new Yd(a,n,t):new Zd(a,n,t));break}else{let h=e.map[a];h===void 0&&(h=new $d(a),$p(e,h)),e=h}}}var ko=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);ub(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function Jp(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var db=37297,fb=0;function pb(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var Kp=new Yt;function mb(n){xe._getMatrix(Kp,xe.workingColorSpace,n);let t=`mat3( ${Kp.elements.map(e=>e.toFixed(4))} )`;switch(xe.getTransfer(n)){case ba:return[t,"LinearTransferOETF"];case De:return[t,"sRGBTransferOETF"];default:return zt("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function jp(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+pb(n.getShaderSource(t),a)}else return r}function gb(n,t){let e=mb(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var xb={[bd]:"Linear",[Md]:"Reinhard",[Sd]:"Cineon",[wd]:"ACESFilmic",[Ed]:"AgX",[Ad]:"Neutral",[Td]:"Custom"};function vb(n,t){let e=xb[t];return e===void 0?(zt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Fh=new G;function _b(){xe.getLuminanceCoefficients(Fh);let n=Fh.x.toFixed(4),t=Fh.y.toFixed(4),e=Fh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function yb(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(sl).join(`
`)}function bb(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Mb(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function sl(n){return n!==""}function Qp(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function tm(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Sb=/^[ \t]*#include +<([\w\d./]+)>/gm;function Jd(n){return n.replace(Sb,wb)}function wb(n,t){let e=ee[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Jd(e)}var Tb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function em(n){return n.replace(Tb,Eb)}function Eb(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function nm(n){let t=`precision ${n.precision} float;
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
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var Ab={[Wa]:"SHADOWMAP_TYPE_PCF",[Fo]:"SHADOWMAP_TYPE_VSM"};function Rb(n){return Ab[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Cb={[ar]:"ENVMAP_MODE_REFRACTION"};function Ib(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":Cb[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Lb={[yd]:"ENVMAP_BLENDING_MULTIPLY",[vp]:"ENVMAP_BLENDING_MIX",[_p]:"ENVMAP_BLENDING_ADD"};function Pb(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":Lb[n.combine]||"ENVMAP_BLENDING_NONE"}function Db(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=Rb(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=Ib(e),h=Pb(e),d=yb(e),m=bb(r),x=s.createProgram(),_,p,f=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(sl).join(`
`),_.length>0&&(_+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(sl).join(`
`),p.length>0&&(p+=`
`)):(_=[nm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(sl).join(`
`),p=[nm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+h:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==es?"#define TONE_MAPPING":"",e.toneMapping!==es?ee.tonemapping_pars_fragment:"",e.toneMapping!==es?vb("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ee.colorspace_pars_fragment,gb("linearToOutputTexel",e.outputColorSpace),_b(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(sl).join(`
`)),o=Jd(o),o=Qp(o,e),o=tm(o,e),a=Jd(a),a=Qp(a,e),a=tm(a,e),o=em(o),a=em(a),e.isRawShaderMaterial!==!0&&(f=`#version 300 es
`,_=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,p=["#define varying in",e.glslVersion===el?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===el?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let y=f+_+o,E=f+p+a,M=Jp(s,s.VERTEX_SHADER,y),S=Jp(s,s.FRAGMENT_SHADER,E);s.attachShader(x,M),s.attachShader(x,S),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function b(A){if(n.debug.checkShaderErrors){let P=s.getProgramInfoLog(x)||"",N=s.getShaderInfoLog(M)||"",F=s.getShaderInfoLog(S)||"",R=P.trim(),B=N.trim(),W=F.trim(),V=!0,U=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(V=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,x,M,S);else{let q=jp(s,M,"vertex"),Q=jp(s,S,"fragment");Ht("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+R+`
`+q+`
`+Q)}else R!==""?zt("WebGLProgram: Program Info Log:",R):(B===""||W==="")&&(U=!1);U&&(A.diagnostics={runnable:V,programLog:R,vertexShader:{log:B,prefix:_},fragmentShader:{log:W,prefix:p}})}s.deleteShader(M),s.deleteShader(S),g=new ko(s,x),T=Mb(s,x)}let g;this.getUniforms=function(){return g===void 0&&b(this),g};let T;this.getAttributes=function(){return T===void 0&&b(this),T};let I=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=s.getProgramParameter(x,db)),I},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=fb++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=M,this.fragmentShader=S,this}var Nb=0,Kd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new jd(t),e.set(t,i)),i}},jd=class{constructor(t){this.id=Nb++,this.code=t,this.usedTimes=0}};function Fb(n){return n===lr||n===Qa||n===tl}function Ub(n,t,e,i,s,r){let o=new Ta,a=new Kd,l=new Set,c=[],u=new Map,h=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(g){return l.add(g),g===0?"uv":`uv${g}`}function x(g,T,I,A,P,N){let F=A.fog,R=P.geometry,B=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?A.environment:null,W=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,V=t.get(g.envMap||B,W),U=d[g.type],q=i.precision;g.precision!==null&&(q=i.getMaxPrecision(g.precision),q!==g.precision&&zt("WebGLProgram.getParameters:",g.precision,"not supported, using",q,"instead."));let Q=R.morphAttributes.position||R.morphAttributes.normal||R.morphAttributes.color,dt=Q!==void 0?Q.length:0,gt=0;R.morphAttributes.position!==void 0&&(gt=1),R.morphAttributes.normal!==void 0&&(gt=2),R.morphAttributes.color!==void 0&&(gt=3);let Lt,K,ft,xt;if(U){let wt=ss[U];Lt=wt.vertexShader,K=wt.fragmentShader}else{Lt=g.vertexShader,K=g.fragmentShader;let wt=a.getVertexShaderStage(g),re=a.getFragmentShaderStage(g);a.update(g,wt,re),ft=wt.id,xt=re.id}let Nt=n.getRenderTarget(),St=n.state.buffers.depth.getReversed(),Zt=P.isInstancedMesh===!0,sn=P.isBatchedMesh===!0,Bt=!!g.map,he=!!g.matcap,Le=!!V,le=Le&&V.isPMREMTexture===!0,je=!!g.aoMap,Ne=!!g.lightMap,Qt=!!g.bumpMap&&g.wireframe===!1,Pe=!!g.normalMap,dn=!!g.displacementMap,pe=!!g.emissiveMap,Dn=!!g.metalnessMap,rn=!!g.roughnessMap,qn=g.anisotropy>0,Y=g.clearcoat>0,En=g.diffuseRoughness>0,ze=g.dispersion>0,He=g.retroreflectivity>0,vt=g.iridescence>0,Fe=g.sheen>0,O=g.transmission>0,k=qn&&!!g.anisotropyMap,w=Y&&!!g.clearcoatMap,v=Y&&!!g.clearcoatNormalMap,L=Y&&!!g.clearcoatRoughnessMap,H=En&&!!g.diffuseRoughnessMap,z=vt&&!!g.iridescenceMap,j=vt&&!!g.iridescenceThicknessMap,nt=Fe&&!!g.sheenColorMap,Z=Fe&&!!g.sheenRoughnessMap,$=!!g.specularMap,rt=!!g.specularColorMap,ot=!!g.specularIntensityMap,D=O&&!!g.transmissionMap,it=O&&!!g.thicknessMap,ct=!!g.gradientMap,ht=!!g.alphaMap,mt=g.alphaTest>0,yt=!!g.alphaHash,Ot=!!g.extensions,ut=es;g.toneMapped&&(Nt===null||Nt.isXRRenderTarget===!0)&&(ut=n.toneMapping);let ie=le?V.isCompressedCubeTexture?V.image[0].mipmaps:V.mipmaps:null,Ut={shaderID:U,shaderType:g.type,shaderName:g.name,vertexShader:Lt,fragmentShader:K,defines:g.defines,customVertexShaderID:ft,customFragmentShaderID:xt,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:q,batching:sn,batchingColor:sn&&P._colorsTexture!==null,instancing:Zt,instancingColor:Zt&&P.instanceColor!==null,instancingMorph:Zt&&P.morphTexture!==null,outputColorSpace:Nt===null?n.outputColorSpace:Nt.isXRRenderTarget===!0?Nt.texture.colorSpace:xe.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:Bt,matcap:he,envMap:Le,envMapMode:Le&&V.mapping,envMapPMREM:le,envMapMaxLod:le?ie.length-1:null,envMapSize:le?ie[0].width:null,aoMap:je,lightMap:Ne,bumpMap:Qt,normalMap:Pe,displacementMap:dn,emissiveMap:pe,normalMapObjectSpace:Pe&&g.normalMapType===Sp,normalMapTangentSpace:Pe&&g.normalMapType===Lh,packedNormalMap:Pe&&g.normalMapType===Lh&&Fb(g.normalMap.format),metalnessMap:Dn,roughnessMap:rn,anisotropy:qn,anisotropyMap:k,clearcoat:Y,clearcoatMap:w,clearcoatNormalMap:v,clearcoatRoughnessMap:L,diffuseRoughness:En,diffuseRoughnessMap:H,dispersion:ze,retroreflection:He,iridescence:vt,iridescenceMap:z,iridescenceThicknessMap:j,sheen:Fe,sheenColorMap:nt,sheenRoughnessMap:Z,specularMap:$,specularColorMap:rt,specularIntensityMap:ot,transmission:O,transmissionMap:D,thicknessMap:it,gradientMap:ct,opaque:g.transparent===!1&&g.blending===Uo&&g.alphaToCoverage===!1,alphaMap:ht,alphaTest:mt,alphaHash:yt,combine:g.combine,mapUv:Bt&&m(g.map.channel),aoMapUv:je&&m(g.aoMap.channel),lightMapUv:Ne&&m(g.lightMap.channel),bumpMapUv:Qt&&m(g.bumpMap.channel),normalMapUv:Pe&&m(g.normalMap.channel),displacementMapUv:dn&&m(g.displacementMap.channel),emissiveMapUv:pe&&m(g.emissiveMap.channel),metalnessMapUv:Dn&&m(g.metalnessMap.channel),roughnessMapUv:rn&&m(g.roughnessMap.channel),anisotropyMapUv:k&&m(g.anisotropyMap.channel),clearcoatMapUv:w&&m(g.clearcoatMap.channel),clearcoatNormalMapUv:v&&m(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:L&&m(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:H&&m(g.diffuseRoughnessMap.channel),iridescenceMapUv:z&&m(g.iridescenceMap.channel),iridescenceThicknessMapUv:j&&m(g.iridescenceThicknessMap.channel),sheenColorMapUv:nt&&m(g.sheenColorMap.channel),sheenRoughnessMapUv:Z&&m(g.sheenRoughnessMap.channel),specularMapUv:$&&m(g.specularMap.channel),specularColorMapUv:rt&&m(g.specularColorMap.channel),specularIntensityMapUv:ot&&m(g.specularIntensityMap.channel),transmissionMapUv:D&&m(g.transmissionMap.channel),thicknessMapUv:it&&m(g.thicknessMap.channel),alphaMapUv:ht&&m(g.alphaMap.channel),vertexTangents:!!R.attributes.tangent&&(Pe||qn),vertexNormals:!!R.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!R.attributes.color&&R.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!R.attributes.uv&&(Bt||ht),fog:!!F,useFog:g.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||R.attributes.normal===void 0&&Pe===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:St,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:R.attributes.position!==void 0,morphTargets:R.morphAttributes.position!==void 0,morphNormals:R.morphAttributes.normal!==void 0,morphColors:R.morphAttributes.color!==void 0,morphTargetsCount:dt,morphTextureStride:gt,numSunLights:T.sun.length,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numSunLightShadows:T.sunShadowMap.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbeGrids:N.filter(wt=>wt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:g.dithering,shadowMapEnabled:n.shadowMap.enabled&&I.length>0,shadowMapType:n.shadowMap.type,toneMapping:ut,decodeVideoTexture:Bt&&g.map.isVideoTexture===!0&&xe.getTransfer(g.map.colorSpace)===De,decodeVideoTextureEmissive:pe&&g.emissiveMap.isVideoTexture===!0&&xe.getTransfer(g.emissiveMap.colorSpace)===De,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===Rn,flipSided:g.side===$n,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:Ot&&g.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ot&&g.extensions.multiDraw===!0||sn)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return Ut.vertexUv1s=l.has(1),Ut.vertexUv2s=l.has(2),Ut.vertexUv3s=l.has(3),l.clear(),Ut}function _(g){let T=[];if(g.shaderID?T.push(g.shaderID):(T.push(g.customVertexShaderID),T.push(g.customFragmentShaderID)),g.defines!==void 0)for(let I in g.defines)T.push(I),T.push(g.defines[I]);return g.isRawShaderMaterial===!1&&(p(T,g),f(T,g)),T.push(g.customProgramCacheKey),T.join()}function p(g,T){g.push(T.precision),g.push(T.outputColorSpace),g.push(T.envMapMode),g.push(T.envMapPMREM),g.push(T.envMapMaxLod),g.push(T.envMapSize),g.push(T.mapUv),g.push(T.alphaMapUv),g.push(T.lightMapUv),g.push(T.aoMapUv),g.push(T.bumpMapUv),g.push(T.normalMapUv),g.push(T.displacementMapUv),g.push(T.emissiveMapUv),g.push(T.metalnessMapUv),g.push(T.roughnessMapUv),g.push(T.anisotropyMapUv),g.push(T.clearcoatMapUv),g.push(T.clearcoatNormalMapUv),g.push(T.clearcoatRoughnessMapUv),g.push(T.diffuseRoughnessMapUv),g.push(T.iridescenceMapUv),g.push(T.iridescenceThicknessMapUv),g.push(T.sheenColorMapUv),g.push(T.sheenRoughnessMapUv),g.push(T.specularMapUv),g.push(T.specularColorMapUv),g.push(T.specularIntensityMapUv),g.push(T.transmissionMapUv),g.push(T.thicknessMapUv),g.push(T.combine),g.push(T.fogExp2),g.push(T.sizeAttenuation),g.push(T.morphTargetsCount),g.push(T.numSunLights),g.push(T.numDirLights),g.push(T.numPointLights),g.push(T.numSpotLights),g.push(T.numSpotLightMaps),g.push(T.numHemiLights),g.push(T.numRectAreaLights),g.push(T.numSunLightShadows),g.push(T.numDirLightShadows),g.push(T.numPointLightShadows),g.push(T.numSpotLightShadows),g.push(T.numSpotLightShadowsWithMaps),g.push(T.numLightProbeGrids),g.push(T.shadowMapType),g.push(T.toneMapping),g.push(T.numClippingPlanes),g.push(T.numClipIntersection),g.push(T.depthPacking)}function f(g,T){o.disableAll(),T.instancing&&o.enable(0),T.instancingColor&&o.enable(1),T.instancingMorph&&o.enable(2),T.matcap&&o.enable(3),T.envMap&&o.enable(4),T.normalMapObjectSpace&&o.enable(5),T.normalMapTangentSpace&&o.enable(6),T.clearcoat&&o.enable(7),T.iridescence&&o.enable(8),T.alphaTest&&o.enable(9),T.vertexColors&&o.enable(10),T.vertexAlphas&&o.enable(11),T.vertexUv1s&&o.enable(12),T.vertexUv2s&&o.enable(13),T.vertexUv3s&&o.enable(14),T.vertexTangents&&o.enable(15),T.anisotropy&&o.enable(16),T.alphaHash&&o.enable(17),T.batching&&o.enable(18),T.dispersion&&o.enable(19),T.retroreflection&&o.enable(24),T.diffuseRoughness&&o.enable(25),T.batchingColor&&o.enable(20),T.gradientMap&&o.enable(21),T.packedNormalMap&&o.enable(22),T.vertexNormals&&o.enable(23),g.push(o.mask),o.disableAll(),T.fog&&o.enable(0),T.useFog&&o.enable(1),T.flatShading&&o.enable(2),T.logarithmicDepthBuffer&&o.enable(3),T.reversedDepthBuffer&&o.enable(4),T.skinning&&o.enable(5),T.morphTargets&&o.enable(6),T.morphNormals&&o.enable(7),T.morphColors&&o.enable(8),T.premultipliedAlpha&&o.enable(9),T.shadowMapEnabled&&o.enable(10),T.doubleSided&&o.enable(11),T.flipSided&&o.enable(12),T.useDepthPacking&&o.enable(13),T.dithering&&o.enable(14),T.transmission&&o.enable(15),T.sheen&&o.enable(16),T.opaque&&o.enable(17),T.pointsUvs&&o.enable(18),T.decodeVideoTexture&&o.enable(19),T.decodeVideoTextureEmissive&&o.enable(20),T.alphaToCoverage&&o.enable(21),T.numLightProbeGrids>0&&o.enable(22),T.hasPositionAttribute&&o.enable(23),g.push(o.mask)}function y(g){let T=d[g.type],I;if(T){let A=ss[T];I=nl.clone(A.uniforms)}else I=g.uniforms;return I}function E(g,T){let I=u.get(T);return I!==void 0?++I.usedTimes:(I=new Db(n,T,g,s),c.push(I),u.set(T,I)),I}function M(g){if(--g.usedTimes===0){let T=c.indexOf(g);c[T]=c[c.length-1],c.pop(),u.delete(g.cacheKey),g.destroy()}}function S(g){a.remove(g)}function b(){a.dispose()}return{getParameters:x,getProgramCacheKey:_,getUniforms:y,acquireProgram:E,releaseProgram:M,releaseShaderCache:S,programs:c,dispose:b}}function Ob(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function Bb(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function im(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function sm(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(d){let m=0;return d.isInstancedMesh&&(m+=2),d.isSkinnedMesh&&(m+=1),m}function a(d,m,x,_,p,f){let y=n[t];return y===void 0?(y={id:d.id,object:d,geometry:m,material:x,materialVariant:o(d),groupOrder:_,renderOrder:d.renderOrder,z:p,group:f},n[t]=y):(y.id=d.id,y.object=d,y.geometry=m,y.material=x,y.materialVariant=o(d),y.groupOrder=_,y.renderOrder=d.renderOrder,y.z=p,y.group=f),t++,y}function l(d,m,x,_,p,f,y){y.reversedDepth===!0&&(p=-p);let E=a(d,m,x,_,p,f);x.transmission>0?i.push(E):x.transparent===!0?s.push(E):e.push(E)}function c(d,m,x,_,p,f){let y=a(d,m,x,_,p,f);x.transmission>0?i.unshift(y):x.transparent===!0?s.unshift(y):e.unshift(y)}function u(d,m){e.length>1&&e.sort(d||Bb),i.length>1&&i.sort(m||im),s.length>1&&s.sort(m||im)}function h(){for(let d=t,m=n.length;d<m;d++){let x=n[d];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:h,sort:u}}function kb(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new sm,n.set(i,[o])):s>=r.length?(o=new sm,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function zb(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new G,color:new Wt};break;case"SpotLight":e={position:new G,direction:new G,color:new Wt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new G,color:new Wt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new G,skyColor:new Wt,groundColor:new Wt};break;case"RectAreaLight":e={color:new Wt,position:new G,halfWidth:new G,halfHeight:new G};break}return n[t.id]=e,e}}}function Hb(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new At};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new At};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new At,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var Vb=0;function Gb(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function Wb(n){let t=new zb,e=Hb(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new G,r=new Gt,o=new Gt;function a(c){let u=0,h=0,d=0,m=0,x=0,_=0,p=0,f=0,y=0,E=0,M=0,S=0,b=0,g=0,T=0,I=0;c.sort(Gb);for(let P=0,N=c.length;P<N;P++){let F=c[P],R=F.color,B=F.intensity,W=F.distance,V=null;if(F.shadow&&F.shadow.map&&(F.shadow.map.texture.format===lr?V=F.shadow.map.texture:V=F.shadow.map.depthTexture||F.shadow.map.texture),F.isAmbientLight)u+=R.r*B,h+=R.g*B,d+=R.b*B;else if(F.isSunLight){let U=t.get(F);if(U.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){let q=F.shadow,Q=e.get(F);Q.shadowIntensity=q.intensity,Q.shadowBias=q.bias,Q.shadowNormalBias=q.normalBias,Q.shadowRadius=q.radius,Q.shadowMapSize.copy(q.mapSize).multiply(q.getFrameExtents()),i.sunShadow[x]=Q,i.sunShadowMap[x]=V;let dt=q.getViewportCount();for(let gt=0;gt<dt;gt++)i.sunShadowMatrix[_+gt]=q.getMatrix(gt),i.sunShadowCascade[_+gt]=q._cascadeData[gt];_+=dt,x++}i.sun[m]=U,m++}else if(F.isDirectionalLight){let U=t.get(F);if(U.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){let q=F.shadow,Q=e.get(F);Q.shadowIntensity=q.intensity,Q.shadowBias=q.bias,Q.shadowNormalBias=q.normalBias,Q.shadowRadius=q.radius,Q.shadowMapSize=q.mapSize,i.directionalShadow[p]=Q,i.directionalShadowMap[p]=V,i.directionalShadowMatrix[p]=F.shadow.matrix,S++}i.directional[p]=U,p++}else if(F.isSpotLight){let U=t.get(F);U.position.setFromMatrixPosition(F.matrixWorld),U.color.copy(R).multiplyScalar(B),U.distance=W,U.coneCos=Math.cos(F.angle),U.penumbraCos=Math.cos(F.angle*(1-F.penumbra)),U.decay=F.decay,i.spot[y]=U;let q=F.shadow;if(F.map&&(i.spotLightMap[T]=F.map,T++,q.updateMatrices(F),F.castShadow&&I++),i.spotLightMatrix[y]=q.matrix,F.castShadow){let Q=e.get(F);Q.shadowIntensity=q.intensity,Q.shadowBias=q.bias,Q.shadowNormalBias=q.normalBias,Q.shadowRadius=q.radius,Q.shadowMapSize=q.mapSize,i.spotShadow[y]=Q,i.spotShadowMap[y]=V,g++}y++}else if(F.isRectAreaLight){let U=t.get(F);U.color.copy(R).multiplyScalar(B),U.halfWidth.set(F.width*.5,0,0),U.halfHeight.set(0,F.height*.5,0),i.rectArea[E]=U,E++}else if(F.isPointLight){let U=t.get(F);if(U.color.copy(F.color).multiplyScalar(F.intensity),U.distance=F.distance,U.decay=F.decay,F.castShadow){let q=F.shadow,Q=e.get(F);Q.shadowIntensity=q.intensity,Q.shadowBias=q.bias,Q.shadowNormalBias=q.normalBias,Q.shadowRadius=q.radius,Q.shadowMapSize=q.mapSize,Q.shadowCameraNear=q.camera.near,Q.shadowCameraFar=q.camera.far,i.pointShadow[f]=Q,i.pointShadowMap[f]=V,i.pointShadowMatrix[f]=F.shadow.matrix,b++}i.point[f]=U,f++}else if(F.isHemisphereLight){let U=t.get(F);U.skyColor.copy(F.color).multiplyScalar(B),U.groundColor.copy(F.groundColor).multiplyScalar(B),i.hemi[M]=U,M++}}E>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Tt.LTC_FLOAT_1,i.rectAreaLTC2=Tt.LTC_FLOAT_2):(i.rectAreaLTC1=Tt.LTC_HALF_1,i.rectAreaLTC2=Tt.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=h,i.ambient[2]=d;let A=i.hash;(A.sunLength!==m||A.directionalLength!==p||A.pointLength!==f||A.spotLength!==y||A.rectAreaLength!==E||A.hemiLength!==M||A.numSunShadows!==x||A.numDirectionalShadows!==S||A.numPointShadows!==b||A.numSpotShadows!==g||A.numSpotMaps!==T)&&(i.sun.length=m,i.directional.length=p,i.spot.length=y,i.rectArea.length=E,i.point.length=f,i.hemi.length=M,i.sunShadow.length=x,i.sunShadowMap.length=x,i.sunShadowMatrix.length=_,i.sunShadowCascade.length=_,i.directionalShadow.length=S,i.directionalShadowMap.length=S,i.directionalShadowMatrix.length=S,i.pointShadow.length=b,i.pointShadowMap.length=b,i.pointShadowMatrix.length=b,i.spotShadow.length=g,i.spotShadowMap.length=g,i.spotLightMatrix.length=g+T-I,i.spotLightMap.length=T,i.numSpotLightShadowsWithMaps=I,A.sunLength=m,A.directionalLength=p,A.pointLength=f,A.spotLength=y,A.rectAreaLength=E,A.hemiLength=M,A.numSunShadows=x,A.numDirectionalShadows=S,A.numPointShadows=b,A.numSpotShadows=g,A.numSpotMaps=T,i.version=Vb++)}function l(c,u){let h=0,d=0,m=0,x=0,_=0,p=0,f=u.matrixWorldInverse;for(let y=0,E=c.length;y<E;y++){let M=c[y];if(M.isSunLight){let S=i.sun[h];S.direction.setFromMatrixPosition(M.matrixWorld),S.direction.transformDirection(f),h++}else if(M.isDirectionalLight){let S=i.directional[d];S.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(f),d++}else if(M.isSpotLight){let S=i.spot[x];S.position.setFromMatrixPosition(M.matrixWorld),S.position.applyMatrix4(f),S.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(f),x++}else if(M.isRectAreaLight){let S=i.rectArea[_];S.position.setFromMatrixPosition(M.matrixWorld),S.position.applyMatrix4(f),o.identity(),r.copy(M.matrixWorld),r.premultiply(f),o.extractRotation(r),S.halfWidth.set(M.width*.5,0,0),S.halfHeight.set(0,M.height*.5,0),S.halfWidth.applyMatrix4(o),S.halfHeight.applyMatrix4(o),_++}else if(M.isPointLight){let S=i.point[m];S.position.setFromMatrixPosition(M.matrixWorld),S.position.applyMatrix4(f),m++}else if(M.isHemisphereLight){let S=i.hemi[p];S.direction.setFromMatrixPosition(M.matrixWorld),S.direction.transformDirection(f),p++}}}return{setup:a,setupView:l,state:i}}function rm(n){let t=new Wb(n),e=[],i=[],s=[];function r(h){u.camera=h,e.length=0,i.length=0,s.length=0}function o(h){h.isLightProbeGrid?s.push(h):e.push(h)}function a(h){i.push(h)}function l(){t.setup(e),s.sort((h,d)=>h.priority-d.priority||h.id-d.id)}function c(h){t.setupView(e,h)}let u={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function qb(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new rm(n),t.set(s,[a])):r>=o.length?(a=new rm(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var Xb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Yb=`uniform sampler2D shadow_pass;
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
}`,Zb=[new G(1,0,0),new G(-1,0,0),new G(0,1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1)],$b=[new G(0,-1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1),new G(0,-1,0),new G(0,-1,0)],om=new Gt,il=new G,qd=new G;function Jb(n,t,e){let i=new js,s=new At,r=new At,o=new _e,a=new Ba,l=new ka,c={},u=e.maxTextureSize,h={[rr]:$n,[$n]:rr,[Rn]:Rn},d=new Te({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new At},radius:{value:4}},vertexShader:Xb,fragmentShader:Yb}),m=d.clone();m.defines.HORIZONTAL_PASS=1;let x=new cn;x.setAttribute("position",new qe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new ve(x,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Wa;let f=this.type;this.render=function(b,g,T){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||b.length===0)return;this.type===np&&(zt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Wa);let I=n.getRenderTarget(),A=n.getActiveCubeFace(),P=n.getActiveMipmapLevel(),N=n.state;N.setBlending(Pr),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let F=f!==this.type;F&&g.traverse(function(R){R.material&&(Array.isArray(R.material)?R.material.forEach(B=>B.needsUpdate=!0):R.material.needsUpdate=!0)});for(let R=0,B=b.length;R<B;R++){let W=b[R],V=W.shadow;if(V===void 0){zt("WebGLShadowMap:",W,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);let U=V.getFrameExtents();s.multiply(U),r.copy(V.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/U.x),s.x=r.x*U.x,V.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/U.y),s.y=r.y*U.y,V.mapSize.y=r.y));let q=n.state.buffers.depth.getReversed();if(V.camera._reversedDepth=q,V.map===null||F===!0){if(V.map!==null&&(V.map.depthTexture!==null&&(V.map.depthTexture.dispose(),V.map.depthTexture=null),V.map.dispose()),this.type===Fo){if(W.isPointLight){zt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}V.map=new _n(s.x,s.y,{format:lr,type:mn,minFilter:Qe,magFilter:Qe,generateMipmaps:!1}),V.map.texture.name=W.name+".shadowMap",V.map.depthTexture=new Oi(s.x,s.y,zn),V.map.depthTexture.name=W.name+".shadowMapDepth",V.map.depthTexture.format=Ji,V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=en,V.map.depthTexture.magFilter=en}else W.isPointLight?(V.map=new rl(s.x),V.map.depthTexture=new Na(s.x,pi)):(V.map=new _n(s.x,s.y),V.map.depthTexture=new Oi(s.x,s.y,pi)),V.map.depthTexture.name=W.name+".shadowMap",V.map.depthTexture.format=Ji,this.type===Wa?(V.map.depthTexture.compareFunction=q?Od:Ud,V.map.depthTexture.minFilter=Qe,V.map.depthTexture.magFilter=Qe):(V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=en,V.map.depthTexture.magFilter=en);V.camera.updateProjectionMatrix()}V.map.isWebGLCubeRenderTarget!==!0&&(V.map.width!==s.x||V.map.height!==s.y)&&V.map.setSize(s.x,s.y);let Q=V.map.isWebGLCubeRenderTarget?6:V.getViewportCount();W.isPointLight!==!0&&V.updateMatrices(W,T);let dt=(V.camera.layers.mask&4294967294)!==0?V.camera.layers:T.layers;for(let gt=0;gt<Q;gt++){let Lt=V.getCamera(gt);if(W.isPointLight){let K=V.camera,ft=V.matrix,xt=W.distance||K.far;xt!==K.far&&(K.far=xt,K.updateProjectionMatrix()),il.setFromMatrixPosition(W.matrixWorld),K.position.copy(il),qd.copy(K.position),qd.add(Zb[gt]),K.up.copy($b[gt]),K.lookAt(qd),K.updateMatrixWorld(),ft.makeTranslation(-il.x,-il.y,-il.z),om.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),V._frustum.setFromProjectionMatrix(om,K.coordinateSystem,K.reversedDepth)}if(V.map.isWebGLCubeRenderTarget)n.setRenderTarget(V.map,gt),n.clear();else{gt===0&&(n.setRenderTarget(V.map),n.clear());let K=V.getViewport(gt);o.set(r.x*K.x,r.y*K.y,r.x*K.z,r.y*K.w),N.viewport(o)}i=V.getFrustum(gt),M(g,T,Lt,W,dt,this.type)}V.isPointLightShadow!==!0&&this.type===Fo&&y(V,T),V.needsUpdate=!1}f=this.type,p.needsUpdate=!1,n.setRenderTarget(I,A,P)};function y(b,g){let T=t.update(_);d.defines.VSM_SAMPLES!==b.blurSamples&&(d.defines.VSM_SAMPLES=b.blurSamples,m.defines.VSM_SAMPLES=b.blurSamples,d.needsUpdate=!0,m.needsUpdate=!0),b.mapPass===null?b.mapPass=new _n(s.x,s.y,{format:lr,type:mn}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),d.uniforms.shadow_pass.value=b.map.depthTexture,d.uniforms.resolution.value.set(b.map.width,b.map.height),d.uniforms.radius.value=b.radius,n.setRenderTarget(b.mapPass),n.clear(),n.renderBufferDirect(g,null,T,d,_,null),m.uniforms.shadow_pass.value=b.mapPass.texture,m.uniforms.resolution.value.set(b.map.width,b.map.height),m.uniforms.radius.value=b.radius,n.setRenderTarget(b.map),n.clear(),n.renderBufferDirect(g,null,T,m,_,null)}function E(b,g,T,I){let A=null,P=T.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(P!==void 0)A=P;else if(A=T.isPointLight===!0?l:a,n.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){let N=A.uuid,F=g.uuid,R=c[N];R===void 0&&(R={},c[N]=R);let B=R[F];B===void 0&&(B=A.clone(),R[F]=B,g.addEventListener("dispose",S)),A=B}if(A.visible=g.visible,A.wireframe=g.wireframe,I===Fo?A.side=g.shadowSide!==null?g.shadowSide:g.side:A.side=g.shadowSide!==null?g.shadowSide:h[g.side],A.alphaMap=g.alphaMap,A.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,A.map=g.map,A.clipShadows=g.clipShadows,A.clippingPlanes=g.clippingPlanes,A.clipIntersection=g.clipIntersection,A.displacementMap=g.displacementMap,A.displacementScale=g.displacementScale,A.displacementBias=g.displacementBias,A.wireframeLinewidth=g.wireframeLinewidth,A.linewidth=g.linewidth,T.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let N=n.properties.get(A);N.light=T}return A}function M(b,g,T,I,A,P){if(b.visible===!1)return;if(b.layers.test(A)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&P===Fo)&&(!b.frustumCulled||b.intersectsFrustum(i))){b.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,b.matrixWorld);let R=t.update(b),B=b.material;if(Array.isArray(B)){let W=R.groups;for(let V=0,U=W.length;V<U;V++){let q=W[V],Q=B[q.materialIndex];if(Q&&Q.visible){let dt=E(b,Q,I,P);b.onBeforeShadow(n,b,g,T,R,dt,q),n.renderBufferDirect(T,null,R,dt,b,q),b.onAfterShadow(n,b,g,T,R,dt,q)}}}else if(B.visible){let W=E(b,B,I,P);b.onBeforeShadow(n,b,g,T,R,W,null),n.renderBufferDirect(T,null,R,W,b,null),b.onAfterShadow(n,b,g,T,R,W,null)}}let F=b.children;for(let R=0,B=F.length;R<B;R++)M(F[R],g,T,I,A,P)}function S(b){b.target.removeEventListener("dispose",S);for(let T in c){let I=c[T],A=b.target.uuid;A in I&&(I[A].dispose(),delete I[A])}}}function Kb(n,t){function e(){let D=!1,it=new _e,ct=null,ht=new _e(0,0,0,0);return{setMask:function(mt){ct!==mt&&!D&&(n.colorMask(mt,mt,mt,mt),ct=mt)},setLocked:function(mt){D=mt},setClear:function(mt,yt,Ot,ut,ie){ie===!0&&(mt*=ut,yt*=ut,Ot*=ut),it.set(mt,yt,Ot,ut),ht.equals(it)===!1&&(n.clearColor(mt,yt,Ot,ut),ht.copy(it))},reset:function(){D=!1,ct=null,ht.set(-1,0,0,0)}}}function i(){let D=!1,it=!1,ct=null,ht=null,mt=null;return{setReversed:function(yt){if(it!==yt){let Ot=t.get("EXT_clip_control");yt?Ot.clipControlEXT(Ot.LOWER_LEFT_EXT,Ot.ZERO_TO_ONE_EXT):Ot.clipControlEXT(Ot.LOWER_LEFT_EXT,Ot.NEGATIVE_ONE_TO_ONE_EXT),it=yt;let ut=mt;mt=null,this.setClear(ut)}},getReversed:function(){return it},setTest:function(yt){yt?St(n.DEPTH_TEST):Zt(n.DEPTH_TEST)},setMask:function(yt){ct!==yt&&!D&&(n.depthMask(yt),ct=yt)},setFunc:function(yt){if(it&&(yt=Dp[yt]),ht!==yt){switch(yt){case bc:n.depthFunc(n.NEVER);break;case Mc:n.depthFunc(n.ALWAYS);break;case Sc:n.depthFunc(n.LESS);break;case Mo:n.depthFunc(n.LEQUAL);break;case wc:n.depthFunc(n.EQUAL);break;case Tc:n.depthFunc(n.GEQUAL);break;case Ec:n.depthFunc(n.GREATER);break;case Ac:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ht=yt}},setLocked:function(yt){D=yt},setClear:function(yt){mt!==yt&&(mt=yt,it&&(yt=1-yt),n.clearDepth(yt))},reset:function(){D=!1,ct=null,ht=null,mt=null,it=!1}}}function s(){let D=!1,it=null,ct=null,ht=null,mt=null,yt=null,Ot=null,ut=null,ie=null;return{setTest:function(Ut){D||(Ut?St(n.STENCIL_TEST):Zt(n.STENCIL_TEST))},setMask:function(Ut){it!==Ut&&!D&&(n.stencilMask(Ut),it=Ut)},setFunc:function(Ut,wt,re){(ct!==Ut||ht!==wt||mt!==re)&&(n.stencilFunc(Ut,wt,re),ct=Ut,ht=wt,mt=re)},setOp:function(Ut,wt,re){(yt!==Ut||Ot!==wt||ut!==re)&&(n.stencilOp(Ut,wt,re),yt=Ut,Ot=wt,ut=re)},setLocked:function(Ut){D=Ut},setClear:function(Ut){ie!==Ut&&(n.clearStencil(Ut),ie=Ut)},reset:function(){D=!1,it=null,ct=null,ht=null,mt=null,yt=null,Ot=null,ut=null,ie=null}}}let r=new e,o=new i,a=new s,l={},c=new WeakMap,u={},h={},d={},m=new WeakMap,x=[],_=null,p=!1,f=null,y=null,E=null,M=null,S=null,b=null,g=null,T=new Wt(0,0,0),I=0,A=!1,P=null,N=null,F=null,R=null,B=null,W=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,U=0,q=n.getParameter(n.VERSION);q.indexOf("WebGL")!==-1?(U=parseFloat(/^WebGL (\d)/.exec(q)[1]),V=U>=1):q.indexOf("OpenGL ES")!==-1&&(U=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),V=U>=2);let Q=null,dt={},gt=n.getParameter(n.SCISSOR_BOX),Lt=n.getParameter(n.VIEWPORT),K=new _e().fromArray(gt),ft=new _e().fromArray(Lt);function xt(D,it,ct,ht){let mt=new Uint8Array(4),yt=n.createTexture();n.bindTexture(D,yt),n.texParameteri(D,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(D,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ot=0;Ot<ct;Ot++)D===n.TEXTURE_3D||D===n.TEXTURE_2D_ARRAY?n.texImage3D(it,0,n.RGBA,1,1,ht,0,n.RGBA,n.UNSIGNED_BYTE,mt):n.texImage2D(it+Ot,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,mt);return yt}let Nt={};Nt[n.TEXTURE_2D]=xt(n.TEXTURE_2D,n.TEXTURE_2D,1),Nt[n.TEXTURE_CUBE_MAP]=xt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Nt[n.TEXTURE_2D_ARRAY]=xt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Nt[n.TEXTURE_3D]=xt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),St(n.DEPTH_TEST),o.setFunc(Mo),Pe(!1),dn(gd),St(n.CULL_FACE),Ne(Pr);function St(D){u[D]!==!0&&(n.enable(D),u[D]=!0)}function Zt(D){u[D]!==!1&&(n.disable(D),u[D]=!1)}function sn(D,it){return D===n.FRAMEBUFFER?d[n.DRAW_FRAMEBUFFER]===it&&d[n.READ_FRAMEBUFFER]===it?!1:(n.bindFramebuffer(n.FRAMEBUFFER,it),d[n.DRAW_FRAMEBUFFER]=it,d[n.READ_FRAMEBUFFER]=it,!0):d[D]===it?!1:(n.bindFramebuffer(D,it),d[D]=it,!0)}function Bt(D){return D===n.FRAMEBUFFER&&(D=n.DRAW_FRAMEBUFFER),d[D]||null}function he(D,it){let ct=x,ht=!1;if(D){ct=m.get(it),ct===void 0&&(ct=[],m.set(it,ct));let mt=D.textures;if(ct.length!==mt.length||ct[0]!==n.COLOR_ATTACHMENT0){for(let yt=0,Ot=mt.length;yt<Ot;yt++)ct[yt]=n.COLOR_ATTACHMENT0+yt;ct.length=mt.length,ht=!0}}else ct[0]!==n.BACK&&(ct[0]=n.BACK,ht=!0);ht&&n.drawBuffers(ct)}function Le(D){return _!==D?(n.useProgram(D),_=D,!0):!1}let le={[Dr]:n.FUNC_ADD,[ip]:n.FUNC_SUBTRACT,[sp]:n.FUNC_REVERSE_SUBTRACT};le[rp]=n.MIN,le[Yc]=n.MAX;let je={[op]:n.ZERO,[ts]:n.ONE,[ap]:n.SRC_COLOR,[_d]:n.SRC_ALPHA,[fp]:n.SRC_ALPHA_SATURATE,[up]:n.DST_COLOR,[cp]:n.DST_ALPHA,[lp]:n.ONE_MINUS_SRC_COLOR,[qa]:n.ONE_MINUS_SRC_ALPHA,[dp]:n.ONE_MINUS_DST_COLOR,[hp]:n.ONE_MINUS_DST_ALPHA,[pp]:n.CONSTANT_COLOR,[mp]:n.ONE_MINUS_CONSTANT_COLOR,[gp]:n.CONSTANT_ALPHA,[xp]:n.ONE_MINUS_CONSTANT_ALPHA};function Ne(D,it,ct,ht,mt,yt,Ot,ut,ie,Ut){if(D===Pr){p===!0&&(Zt(n.BLEND),p=!1);return}if(p===!1&&(St(n.BLEND),p=!0),D!==or){if(D!==f||Ut!==A){if((y!==Dr||S!==Dr)&&(n.blendEquation(n.FUNC_ADD),y=Dr,S=Dr),Ut)switch(D){case Uo:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case As:n.blendFunc(n.ONE,n.ONE);break;case xd:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case vd:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Ht("WebGLState: Invalid blending: ",D);break}else switch(D){case Uo:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case As:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case xd:Ht("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case vd:Ht("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ht("WebGLState: Invalid blending: ",D);break}E=null,M=null,b=null,g=null,T.set(0,0,0),I=0,f=D,A=Ut}return}mt=mt||it,yt=yt||ct,Ot=Ot||ht,(it!==y||mt!==S)&&(n.blendEquationSeparate(le[it],le[mt]),y=it,S=mt),(ct!==E||ht!==M||yt!==b||Ot!==g)&&(n.blendFuncSeparate(je[ct],je[ht],je[yt],je[Ot]),E=ct,M=ht,b=yt,g=Ot),(ut.equals(T)===!1||ie!==I)&&(n.blendColor(ut.r,ut.g,ut.b,ie),T.copy(ut),I=ie),f=D,A=!1}function Qt(D,it){D.side===Rn?Zt(n.CULL_FACE):St(n.CULL_FACE);let ct=D.side===$n;it&&(ct=!ct),Pe(ct),D.blending===Uo&&D.transparent===!1?Ne(Pr):Ne(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),o.setFunc(D.depthFunc),o.setTest(D.depthTest),o.setMask(D.depthWrite),r.setMask(D.colorWrite);let ht=D.stencilWrite;a.setTest(ht),ht&&(a.setMask(D.stencilWriteMask),a.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),a.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),Dn(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?St(n.SAMPLE_ALPHA_TO_COVERAGE):Zt(n.SAMPLE_ALPHA_TO_COVERAGE)}function Pe(D){P!==D&&(D?n.frontFace(n.CW):n.frontFace(n.CCW),P=D)}function dn(D){D!==tp?(St(n.CULL_FACE),D!==N&&(D===gd?n.cullFace(n.BACK):D===ep?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Zt(n.CULL_FACE),N=D}function pe(D){D!==F&&(V&&n.lineWidth(D),F=D)}function Dn(D,it,ct){D?(St(n.POLYGON_OFFSET_FILL),(R!==it||B!==ct)&&(R=it,B=ct,o.getReversed()&&(it=-it,ct=-ct),n.polygonOffset(it,ct))):Zt(n.POLYGON_OFFSET_FILL)}function rn(D){D?St(n.SCISSOR_TEST):Zt(n.SCISSOR_TEST)}function qn(D){D===void 0&&(D=n.TEXTURE0+W-1),Q!==D&&(n.activeTexture(D),Q=D)}function Y(D,it,ct){ct===void 0&&(Q===null?ct=n.TEXTURE0+W-1:ct=Q);let ht=dt[ct];ht===void 0&&(ht={type:void 0,texture:void 0},dt[ct]=ht),(ht.type!==D||ht.texture!==it)&&(Q!==ct&&(n.activeTexture(ct),Q=ct),n.bindTexture(D,it||Nt[D]),ht.type=D,ht.texture=it)}function En(){let D=dt[Q];D!==void 0&&D.type!==void 0&&(n.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function ze(){try{n.compressedTexImage2D(...arguments)}catch(D){Ht("WebGLState:",D)}}function He(){try{n.compressedTexImage3D(...arguments)}catch(D){Ht("WebGLState:",D)}}function vt(){try{n.texSubImage2D(...arguments)}catch(D){Ht("WebGLState:",D)}}function Fe(){try{n.texSubImage3D(...arguments)}catch(D){Ht("WebGLState:",D)}}function O(){try{n.compressedTexSubImage2D(...arguments)}catch(D){Ht("WebGLState:",D)}}function k(){try{n.compressedTexSubImage3D(...arguments)}catch(D){Ht("WebGLState:",D)}}function w(){try{n.texStorage2D(...arguments)}catch(D){Ht("WebGLState:",D)}}function v(){try{n.texStorage3D(...arguments)}catch(D){Ht("WebGLState:",D)}}function L(){try{n.texImage2D(...arguments)}catch(D){Ht("WebGLState:",D)}}function H(){try{n.texImage3D(...arguments)}catch(D){Ht("WebGLState:",D)}}function z(D){return h[D]!==void 0?h[D]:n.getParameter(D)}function j(D,it){h[D]!==it&&(n.pixelStorei(D,it),h[D]=it)}function nt(D){K.equals(D)===!1&&(n.scissor(D.x,D.y,D.z,D.w),K.copy(D))}function Z(D){ft.equals(D)===!1&&(n.viewport(D.x,D.y,D.z,D.w),ft.copy(D))}function $(D,it){let ct=c.get(it);ct===void 0&&(ct=new WeakMap,c.set(it,ct));let ht=ct.get(D);ht===void 0&&(ht=n.getUniformBlockIndex(it,D.name),n.uniformBlockBinding(it,ht,ht),ct.set(D,ht))}function rt(D,it,ct){let mt=c.get(it).get(D);l[mt]!==ct&&(n.bindBufferBase(n.UNIFORM_BUFFER,mt,ct),l[mt]=ct)}function ot(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),u={},h={},Q=null,dt={},d={},l={},m=new WeakMap,x=[],_=null,p=!1,f=null,y=null,E=null,M=null,S=null,b=null,g=null,T=new Wt(0,0,0),I=0,A=!1,P=null,N=null,F=null,R=null,B=null,K.set(0,0,n.canvas.width,n.canvas.height),ft.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:St,disable:Zt,bindFramebuffer:sn,getBoundFramebuffer:Bt,drawBuffers:he,useProgram:Le,setBlending:Ne,setMaterial:Qt,setFlipSided:Pe,setCullFace:dn,setLineWidth:pe,setPolygonOffset:Dn,setScissorTest:rn,activeTexture:qn,bindTexture:Y,unbindTexture:En,compressedTexImage2D:ze,compressedTexImage3D:He,texImage2D:L,texImage3D:H,pixelStorei:j,getParameter:z,updateUBOMapping:$,uniformBlockBinding:rt,texStorage2D:w,texStorage3D:v,texSubImage2D:vt,texSubImage3D:Fe,compressedTexSubImage2D:O,compressedTexSubImage3D:k,scissor:nt,viewport:Z,reset:ot}}function jb(n,t,e,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new At,u=new WeakMap,h=new Set,d,m=new WeakMap,x=new Set,_=new FinalizationRegistry(w=>x.delete(w)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(w,v){return p?new OffscreenCanvas(w,v):Ma("canvas")}function y(w,v,L){let H=1,z=k(w);if((z.width>L||z.height>L)&&(H=L/Math.max(z.width,z.height)),H<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){let j=Math.floor(H*z.width),nt=Math.floor(H*z.height);d===void 0&&(d=f(j,nt));let Z=v?f(j,nt):d;return Z.width=j,Z.height=nt,Z.getContext("2d").drawImage(w,0,0,j,nt),zt("WebGLRenderer: Texture has been resized from ("+z.width+"x"+z.height+") to ("+j+"x"+nt+")."),Z}else return"data"in w&&zt("WebGLRenderer: Image in DataTexture is too big ("+z.width+"x"+z.height+")."),w;return w}function E(w){return w.type===zn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:w.generateMipmaps}function M(w){n.generateMipmap(w)}function S(w){return w.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?n.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function b(w,v,L,H,z,j=!1){if(w!==null){if(n[w]!==void 0)return n[w];zt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let nt;H&&(nt=t.get("EXT_texture_norm16"),nt||zt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Z=v;if(v===n.RED&&(L===n.FLOAT&&(Z=n.R32F),L===n.HALF_FLOAT&&(Z=n.R16F),L===n.UNSIGNED_BYTE&&(Z=n.R8),L===n.UNSIGNED_SHORT&&nt&&(Z=nt.R16_EXT),L===n.SHORT&&nt&&(Z=nt.R16_SNORM_EXT)),v===n.RED_INTEGER&&(L===n.UNSIGNED_BYTE&&(Z=n.R8UI),L===n.UNSIGNED_SHORT&&(Z=n.R16UI),L===n.UNSIGNED_INT&&(Z=n.R32UI),L===n.BYTE&&(Z=n.R8I),L===n.SHORT&&(Z=n.R16I),L===n.INT&&(Z=n.R32I)),v===n.RG&&(L===n.FLOAT&&(Z=n.RG32F),L===n.HALF_FLOAT&&(Z=n.RG16F),L===n.UNSIGNED_BYTE&&(Z=n.RG8),L===n.UNSIGNED_SHORT&&nt&&(Z=nt.RG16_EXT),L===n.SHORT&&nt&&(Z=nt.RG16_SNORM_EXT)),v===n.RG_INTEGER&&(L===n.UNSIGNED_BYTE&&(Z=n.RG8UI),L===n.UNSIGNED_SHORT&&(Z=n.RG16UI),L===n.UNSIGNED_INT&&(Z=n.RG32UI),L===n.BYTE&&(Z=n.RG8I),L===n.SHORT&&(Z=n.RG16I),L===n.INT&&(Z=n.RG32I)),v===n.RGB_INTEGER&&(L===n.UNSIGNED_BYTE&&(Z=n.RGB8UI),L===n.UNSIGNED_SHORT&&(Z=n.RGB16UI),L===n.UNSIGNED_INT&&(Z=n.RGB32UI),L===n.BYTE&&(Z=n.RGB8I),L===n.SHORT&&(Z=n.RGB16I),L===n.INT&&(Z=n.RGB32I)),v===n.RGBA_INTEGER&&(L===n.UNSIGNED_BYTE&&(Z=n.RGBA8UI),L===n.UNSIGNED_SHORT&&(Z=n.RGBA16UI),L===n.UNSIGNED_INT&&(Z=n.RGBA32UI),L===n.BYTE&&(Z=n.RGBA8I),L===n.SHORT&&(Z=n.RGBA16I),L===n.INT&&(Z=n.RGBA32I)),v===n.RGB&&(L===n.UNSIGNED_SHORT&&nt&&(Z=nt.RGB16_EXT),L===n.SHORT&&nt&&(Z=nt.RGB16_SNORM_EXT),L===n.UNSIGNED_INT_5_9_9_9_REV&&(Z=n.RGB9_E5),L===n.UNSIGNED_INT_10F_11F_11F_REV&&(Z=n.R11F_G11F_B10F)),v===n.RGBA){let $=j?ba:xe.getTransfer(z);L===n.FLOAT&&(Z=n.RGBA32F),L===n.HALF_FLOAT&&(Z=n.RGBA16F),L===n.UNSIGNED_BYTE&&(Z=$===De?n.SRGB8_ALPHA8:n.RGBA8),L===n.UNSIGNED_SHORT&&nt&&(Z=nt.RGBA16_EXT),L===n.SHORT&&nt&&(Z=nt.RGBA16_SNORM_EXT),L===n.UNSIGNED_SHORT_4_4_4_4&&(Z=n.RGBA4),L===n.UNSIGNED_SHORT_5_5_5_1&&(Z=n.RGB5_A1)}return(Z===n.R16F||Z===n.R32F||Z===n.RG16F||Z===n.RG32F||Z===n.RGBA16F||Z===n.RGBA32F)&&t.get("EXT_color_buffer_float"),Z}function g(w,v){let L;return w?v===null||v===pi||v===Nr?L=n.DEPTH24_STENCIL8:v===zn?L=n.DEPTH32F_STENCIL8:v===Oo&&(L=n.DEPTH24_STENCIL8,zt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===pi||v===Nr?L=n.DEPTH_COMPONENT24:v===zn?L=n.DEPTH_COMPONENT32F:v===Oo&&(L=n.DEPTH_COMPONENT16),L}function T(w,v){return E(w)===!0||w.isFramebufferTexture&&w.minFilter!==en&&w.minFilter!==Qe?Math.log2(Math.max(v.width,v.height))+1:w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?v.mipmaps.length:1}function I(w){let v=new WeakRef(w);i.get(w).__ref=v,x.add(v),_.register(w,v,v)}function A(w){let v=i.get(w).__ref;v!==void 0&&(x.delete(v),_.unregister(v))}function P(w){F(w.target)}function N(w){R(w.target)}function F(w){w.removeEventListener("dispose",P),A(w),W(w),w.isVideoTexture&&u.delete(w),w.isHTMLTexture&&h.delete(w)}function R(w){w.removeEventListener("dispose",N),A(w),U(w)}function B(){for(let w of x){let v=w.deref();v!==void 0&&(v.isRenderTarget===!0?R(v):F(v))}x.clear(),h.clear()}function W(w){let v=i.get(w);if(v.__webglInit===void 0)return;let L=w.source,H=m.get(L);if(H){let z=H[v.__cacheKey];z.usedTimes--,z.usedTimes===0&&V(w),Object.keys(H).length===0&&m.delete(L)}i.remove(w)}function V(w){let v=i.get(w);n.deleteTexture(v.__webglTexture);let L=w.source,H=m.get(L);delete H[v.__cacheKey],o.memory.textures--}function U(w){let v=i.get(w);v.__depthDisposeCallback&&v.__depthDisposeCallback();let L=w.depthTexture;if(L&&L.renderTarget===w&&F(L),w.isWebGLCubeRenderTarget)for(let z=0;z<6;z++){if(Array.isArray(v.__webglFramebuffer[z]))for(let j=0;j<v.__webglFramebuffer[z].length;j++)n.deleteFramebuffer(v.__webglFramebuffer[z][j]);else n.deleteFramebuffer(v.__webglFramebuffer[z]);v.__webglDepthbuffer&&n.deleteRenderbuffer(v.__webglDepthbuffer[z])}else{if(Array.isArray(v.__webglFramebuffer))for(let z=0;z<v.__webglFramebuffer.length;z++)n.deleteFramebuffer(v.__webglFramebuffer[z]);else n.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&n.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&n.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let z=0;z<v.__webglColorRenderbuffer.length;z++)v.__webglColorRenderbuffer[z]&&n.deleteRenderbuffer(v.__webglColorRenderbuffer[z]);v.__webglDepthRenderbuffer&&n.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let H=w.textures;for(let z=0,j=H.length;z<j;z++){let nt=i.get(H[z]);nt.__webglTexture&&(n.deleteTexture(nt.__webglTexture),o.memory.textures--),i.remove(H[z])}i.remove(w)}let q=0;function Q(){q=0}function dt(){return q}function gt(w){q=w}function Lt(){let w=q;return w>=s.maxTextures&&zt("WebGLTextures: Trying to use "+(w+1)+" texture units while this GPU supports only "+s.maxTextures),q+=1,w}function K(w){let v=[];return v.push(w.wrapS),v.push(w.wrapT),v.push(w.wrapR||0),v.push(w.magFilter),v.push(w.minFilter),v.push(w.anisotropy),v.push(w.internalFormat),v.push(w.format),v.push(w.type),v.push(w.generateMipmaps),v.push(w.mipmapsAutoUpdate),v.push(w.premultiplyAlpha),v.push(w.flipY),v.push(w.unpackAlignment),v.push(w.colorSpace),v.join()}function ft(w,v){let L=i.get(w);if(w.isVideoTexture&&Fe(w),w.isRenderTargetTexture===!1&&w.isExternalTexture!==!0&&w.version>0&&L.__version!==w.version){let H=w.image;if(H===null)zt("WebGLRenderer: Texture marked for update but no image data found.");else if(H.complete===!1)zt("WebGLRenderer: Texture marked for update but image is incomplete");else{Ne(L,w,v);return}}else w.isExternalTexture&&(L.__webglTexture=w.sourceTexture?w.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,L.__webglTexture,n.TEXTURE0+v)}function xt(w,v){let L=i.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&L.__version!==w.version){Ne(L,w,v);return}else w.isExternalTexture&&(L.__webglTexture=w.sourceTexture?w.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,L.__webglTexture,n.TEXTURE0+v)}function Nt(w,v){let L=i.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&L.__version!==w.version){Ne(L,w,v);return}e.bindTexture(n.TEXTURE_3D,L.__webglTexture,n.TEXTURE0+v)}function St(w,v){let L=i.get(w);if(w.version>0&&L.__version!==w.version){Qt(L,w,v);return}e.bindTexture(n.TEXTURE_CUBE_MAP,L.__webglTexture,n.TEXTURE0+v)}let Zt={[bs]:n.REPEAT,[Zi]:n.CLAMP_TO_EDGE,[Rc]:n.MIRRORED_REPEAT},sn={[en]:n.NEAREST,[Zc]:n.NEAREST_MIPMAP_NEAREST,[Cd]:n.NEAREST_MIPMAP_LINEAR,[Qe]:n.LINEAR,[bp]:n.LINEAR_MIPMAP_NEAREST,[Cs]:n.LINEAR_MIPMAP_LINEAR},Bt={[Tp]:n.NEVER,[Bd]:n.ALWAYS,[Ep]:n.LESS,[Ud]:n.LEQUAL,[Ap]:n.EQUAL,[Od]:n.GEQUAL,[Rp]:n.GREATER,[Cp]:n.NOTEQUAL};function he(w,v){let L=v.magFilter,H=v.minFilter;if(v.type===zn&&v.format!==Ji&&v.format!==ns&&t.has("OES_texture_float_linear")===!1&&((L!==en||H!==en&&H!==Zc)&&$i("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),L=en,H=H!==en&&H!==Qe&&v.mipmaps.length>0?Zc:en),n.texParameteri(w,n.TEXTURE_WRAP_S,Zt[v.wrapS]),n.texParameteri(w,n.TEXTURE_WRAP_T,Zt[v.wrapT]),(w===n.TEXTURE_3D||w===n.TEXTURE_2D_ARRAY)&&n.texParameteri(w,n.TEXTURE_WRAP_R,Zt[v.wrapR]),n.texParameteri(w,n.TEXTURE_MAG_FILTER,sn[L]),n.texParameteri(w,n.TEXTURE_MIN_FILTER,sn[H]),v.compareFunction&&(n.texParameteri(w,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(w,n.TEXTURE_COMPARE_FUNC,Bt[v.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===en||v.minFilter!==Cd&&v.minFilter!==Cs||v.type===zn&&t.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||i.get(v).__currentAnisotropy){let z=t.get("EXT_texture_filter_anisotropic");n.texParameterf(w,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),i.get(v).__currentAnisotropy=v.anisotropy}}}function Le(w,v){let L=!1;w.__webglInit===void 0&&(w.__webglInit=!0,v.addEventListener("dispose",P),I(v));let H=v.source,z=m.get(H);z===void 0&&(z={},m.set(H,z));let j=K(v);if(j!==w.__cacheKey){z[j]===void 0&&(z[j]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,L=!0),z[j].usedTimes++;let nt=z[w.__cacheKey];nt!==void 0&&(z[w.__cacheKey].usedTimes--,nt.usedTimes===0&&V(v)),w.__cacheKey=j,w.__webglTexture=z[j].texture}return L}function le(w,v,L){return Math.floor(Math.floor(w/L)/v)}function je(w,v,L,H){let j=w.updateRanges;if(j.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,v.width,v.height,L,H,v.data);else{j.sort((ot,D)=>ot.start-D.start);let nt=0;for(let ot=1;ot<j.length;ot++){let D=j[nt],it=j[ot],ct=D.start+D.count,ht=le(it.start,v.width,4),mt=le(D.start,v.width,4);it.start<=ct+1&&ht===mt&&le(it.start+it.count-1,v.width,4)===ht?D.count=Math.max(D.count,it.start+it.count-D.start):(++nt,j[nt]=it)}j.length=nt+1;let Z=e.getParameter(n.UNPACK_ROW_LENGTH),$=e.getParameter(n.UNPACK_SKIP_PIXELS),rt=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,v.width);for(let ot=0,D=j.length;ot<D;ot++){let it=j[ot],ct=Math.floor(it.start/4),ht=Math.ceil(it.count/4),mt=ct%v.width,yt=Math.floor(ct/v.width),Ot=ht,ut=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,mt),e.pixelStorei(n.UNPACK_SKIP_ROWS,yt),e.texSubImage2D(n.TEXTURE_2D,0,mt,yt,Ot,ut,L,H,v.data)}w.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,Z),e.pixelStorei(n.UNPACK_SKIP_PIXELS,$),e.pixelStorei(n.UNPACK_SKIP_ROWS,rt)}}function Ne(w,v,L){let H=n.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(H=n.TEXTURE_2D_ARRAY),v.isData3DTexture&&(H=n.TEXTURE_3D);let z=Le(w,v),j=v.source;e.bindTexture(H,w.__webglTexture,n.TEXTURE0+L);let nt=i.get(j);if(j.version!==nt.__version||z===!0){if(e.activeTexture(n.TEXTURE0+L),(typeof ImageBitmap<"u"&&v.image instanceof ImageBitmap)===!1){let ut=xe.getPrimaries(xe.workingColorSpace),ie=v.colorSpace===Is?null:xe.getPrimaries(v.colorSpace),Ut=v.colorSpace===Is||ut===ie?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,v.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ut)}e.pixelStorei(n.UNPACK_ALIGNMENT,v.unpackAlignment);let $=y(v.image,!1,s.maxTextureSize);$=O(v,$);let rt=r.convert(v.format,v.colorSpace),ot=r.convert(v.type),D=b(v.internalFormat,rt,ot,v.normalized,v.colorSpace,v.isVideoTexture);he(H,v);let it,ct=v.mipmaps,ht=v.isVideoTexture!==!0,mt=nt.__version===void 0||z===!0,yt=j.dataReady,Ot=T(v,$);if(v.isDepthTexture)D=g(v.format===ns,v.type),mt&&(ht?e.texStorage2D(n.TEXTURE_2D,1,D,$.width,$.height):e.texImage2D(n.TEXTURE_2D,0,D,$.width,$.height,0,rt,ot,null));else if(v.isDataTexture)if(ct.length>0){ht&&mt&&e.texStorage2D(n.TEXTURE_2D,Ot,D,ct[0].width,ct[0].height);for(let ut=0,ie=ct.length;ut<ie;ut++)it=ct[ut],ht?yt&&e.texSubImage2D(n.TEXTURE_2D,ut,0,0,it.width,it.height,rt,ot,it.data):e.texImage2D(n.TEXTURE_2D,ut,D,it.width,it.height,0,rt,ot,it.data);v.generateMipmaps=!1}else ht?(mt&&e.texStorage2D(n.TEXTURE_2D,Ot,D,$.width,$.height),yt&&je(v,$,rt,ot)):e.texImage2D(n.TEXTURE_2D,0,D,$.width,$.height,0,rt,ot,$.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){ht&&mt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Ot,D,ct[0].width,ct[0].height,$.depth);for(let ut=0,ie=ct.length;ut<ie;ut++)if(it=ct[ut],v.format!==Ln)if(rt!==null)if(ht){if(yt)if(v.layerUpdates.size>0){let Ut=Gd(it.width,it.height,v.format,v.type);for(let wt of v.layerUpdates){let re=it.data.subarray(wt*Ut/it.data.BYTES_PER_ELEMENT,(wt+1)*Ut/it.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ut,0,0,wt,it.width,it.height,1,rt,re)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ut,0,0,0,it.width,it.height,$.depth,rt,it.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ut,D,it.width,it.height,$.depth,0,it.data,0,0);else zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ht?yt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,ut,0,0,0,it.width,it.height,$.depth,rt,ot,it.data):e.texImage3D(n.TEXTURE_2D_ARRAY,ut,D,it.width,it.height,$.depth,0,rt,ot,it.data);v.layerUpdates.size>0&&v.clearLayerUpdates()}else{ht&&mt&&e.texStorage2D(n.TEXTURE_2D,Ot,D,ct[0].width,ct[0].height);for(let ut=0,ie=ct.length;ut<ie;ut++)it=ct[ut],v.format!==Ln?rt!==null?ht?yt&&e.compressedTexSubImage2D(n.TEXTURE_2D,ut,0,0,it.width,it.height,rt,it.data):e.compressedTexImage2D(n.TEXTURE_2D,ut,D,it.width,it.height,0,it.data):zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ht?yt&&e.texSubImage2D(n.TEXTURE_2D,ut,0,0,it.width,it.height,rt,ot,it.data):e.texImage2D(n.TEXTURE_2D,ut,D,it.width,it.height,0,rt,ot,it.data)}else if(v.isDataArrayTexture)if(ht){if(mt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Ot,D,$.width,$.height,$.depth),yt)if(v.layerUpdates.size>0){let ut=Gd($.width,$.height,v.format,v.type);for(let ie of v.layerUpdates){let Ut=$.data.subarray(ie*ut/$.data.BYTES_PER_ELEMENT,(ie+1)*ut/$.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ie,$.width,$.height,1,rt,ot,Ut)}v.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,$.width,$.height,$.depth,rt,ot,$.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,D,$.width,$.height,$.depth,0,rt,ot,$.data);else if(v.isData3DTexture)ht?(mt&&e.texStorage3D(n.TEXTURE_3D,Ot,D,$.width,$.height,$.depth),yt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,$.width,$.height,$.depth,rt,ot,$.data)):e.texImage3D(n.TEXTURE_3D,0,D,$.width,$.height,$.depth,0,rt,ot,$.data);else if(v.isFramebufferTexture){if(mt)if(ht)e.texStorage2D(n.TEXTURE_2D,Ot,D,$.width,$.height);else{let ut=$.width,ie=$.height;for(let Ut=0;Ut<Ot;Ut++)e.texImage2D(n.TEXTURE_2D,Ut,D,ut,ie,0,rt,ot,null),ut>>=1,ie>>=1}}else if(v.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let ut=n.canvas;if(ut.getAttribute("content")!=="drawable"&&ut.setAttribute("content","drawable"),$.hasAttribute("drawable")||$.setAttribute("drawable",""),$.parentNode!==ut){ut.appendChild($),h.add(v),ut.onpaint=re=>{let fn=re.changedElements;for(let Ii of h)fn.includes(Ii.image)&&(Ii.needsUpdate=!0)},ut.requestPaint();return}let ie;try{ie=ut.getElementImageDefaultSize($)}catch(re){if(re.name!=="InvalidStateError")throw re;ut.requestPaint();return}let Ut=Math.ceil(ie.width),wt=Math.ceil(ie.height);if(Ut===0||wt===0)return;(mt||w.__width!==Ut||w.__height!==wt)&&(e.texImage2D(n.TEXTURE_2D,0,n.RGBA8,Ut,wt,0,n.RGBA,n.UNSIGNED_BYTE,null),w.__width=Ut,w.__height=wt),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,$,{width:Ut,height:wt}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(ct.length>0){if(ht&&mt){let ut=k(ct[0]);e.texStorage2D(n.TEXTURE_2D,Ot,D,ut.width,ut.height)}for(let ut=0,ie=ct.length;ut<ie;ut++)it=ct[ut],ht?yt&&e.texSubImage2D(n.TEXTURE_2D,ut,0,0,rt,ot,it):e.texImage2D(n.TEXTURE_2D,ut,D,rt,ot,it);v.generateMipmaps=!1}else if(ht){if(mt){let ut=k($);e.texStorage2D(n.TEXTURE_2D,Ot,D,ut.width,ut.height)}yt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,rt,ot,$)}else e.texImage2D(n.TEXTURE_2D,0,D,rt,ot,$);E(v)&&v.mipmapsAutoUpdate===!0&&M(H),nt.__version=j.version,v.onUpdate&&v.onUpdate(v)}w.__version=v.version}function Qt(w,v,L){if(v.image.length!==6)return;let H=Le(w,v),z=v.source;e.bindTexture(n.TEXTURE_CUBE_MAP,w.__webglTexture,n.TEXTURE0+L);let j=i.get(z);if(z.version!==j.__version||H===!0){e.activeTexture(n.TEXTURE0+L);let nt=xe.getPrimaries(xe.workingColorSpace),Z=v.colorSpace===Is?null:xe.getPrimaries(v.colorSpace),$=v.colorSpace===Is||nt===Z?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,v.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,v.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,$);let rt=v.isCompressedTexture||v.image[0].isCompressedTexture,ot=v.image[0]&&v.image[0].isDataTexture,D=[];for(let wt=0;wt<6;wt++)!rt&&!ot?D[wt]=y(v.image[wt],!0,s.maxCubemapSize):D[wt]=ot?v.image[wt].image:v.image[wt],D[wt]=O(v,D[wt]);let it=D[0],ct=r.convert(v.format,v.colorSpace),ht=r.convert(v.type),mt=b(v.internalFormat,ct,ht,v.normalized,v.colorSpace),yt=v.isVideoTexture!==!0,Ot=j.__version===void 0||H===!0,ut=z.dataReady,ie=T(v,it);he(n.TEXTURE_CUBE_MAP,v);let Ut;if(v.isDepthTexture){if(mt=g(v.format===ns,v.type),Ot)if(yt)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,mt,it.width,it.height);else for(let wt=0;wt<6;wt++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,mt,it.width,it.height,0,ct,ht,null)}else if(rt){yt&&Ot&&e.texStorage2D(n.TEXTURE_CUBE_MAP,ie,mt,it.width,it.height);for(let wt=0;wt<6;wt++){Ut=D[wt].mipmaps;for(let re=0;re<Ut.length;re++){let fn=Ut[re];v.format!==Ln?ct!==null?yt?ut&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,re,0,0,fn.width,fn.height,ct,fn.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,re,mt,fn.width,fn.height,0,fn.data):zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):yt?ut&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,re,0,0,fn.width,fn.height,ct,ht,fn.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,re,mt,fn.width,fn.height,0,ct,ht,fn.data)}}}else{if(Ut=v.mipmaps,yt&&Ot){Ut.length>0&&ie++;let wt=k(D[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,ie,mt,wt.width,wt.height)}for(let wt=0;wt<6;wt++)if(ot){yt?ut&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,0,0,D[wt].width,D[wt].height,ct,ht,D[wt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,mt,D[wt].width,D[wt].height,0,ct,ht,D[wt].data);for(let re=0;re<Ut.length;re++){let Ii=Ut[re].image[wt].image;yt?ut&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,re+1,0,0,Ii.width,Ii.height,ct,ht,Ii.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,re+1,mt,Ii.width,Ii.height,0,ct,ht,Ii.data)}}else{yt?ut&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,0,0,ct,ht,D[wt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,mt,ct,ht,D[wt]);for(let re=0;re<Ut.length;re++){let fn=Ut[re];yt?ut&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,re+1,0,0,ct,ht,fn.image[wt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,re+1,mt,ct,ht,fn.image[wt])}}}E(v)&&v.mipmapsAutoUpdate===!0&&M(n.TEXTURE_CUBE_MAP),j.__version=z.version,v.onUpdate&&v.onUpdate(v)}w.__version=v.version}function Pe(w,v,L,H,z,j){let nt=r.convert(L.format,L.colorSpace),Z=r.convert(L.type),$=b(L.internalFormat,nt,Z,L.normalized,L.colorSpace),rt=i.get(v),ot=i.get(L);if(ot.__renderTarget=v,!rt.__hasExternalTextures){let D=Math.max(1,v.width>>j),it=Math.max(1,v.height>>j);z===n.TEXTURE_3D||z===n.TEXTURE_2D_ARRAY?e.texImage3D(z,j,$,D,it,v.depth,0,nt,Z,null):e.texImage2D(z,j,$,D,it,0,nt,Z,null)}e.bindFramebuffer(n.FRAMEBUFFER,w),vt(v)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,H,z,ot.__webglTexture,0,He(v)):(z===n.TEXTURE_2D||z>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&z<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,H,z,ot.__webglTexture,j),e.bindFramebuffer(n.FRAMEBUFFER,null)}function dn(w,v,L){if(n.bindRenderbuffer(n.RENDERBUFFER,w),v.depthBuffer){let H=v.depthTexture,z=H&&H.isDepthTexture?H.type:null,j=g(v.stencilBuffer,z),nt=v.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;vt(v)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,He(v),j,v.width,v.height):L?n.renderbufferStorageMultisample(n.RENDERBUFFER,He(v),j,v.width,v.height):n.renderbufferStorage(n.RENDERBUFFER,j,v.width,v.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,nt,n.RENDERBUFFER,w)}else{let H=v.textures;for(let z=0;z<H.length;z++){let j=H[z],nt=r.convert(j.format,j.colorSpace),Z=r.convert(j.type),$=b(j.internalFormat,nt,Z,j.normalized,j.colorSpace);vt(v)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,He(v),$,v.width,v.height):L?n.renderbufferStorageMultisample(n.RENDERBUFFER,He(v),$,v.width,v.height):n.renderbufferStorage(n.RENDERBUFFER,$,v.width,v.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function pe(w,v,L){let H=v.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,w),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let z=i.get(v.depthTexture);z.__renderTarget=v;let j=H?v.depthTexture.image[0]:v.depthTexture.image;(!z.__webglTexture||j.width!==v.width||j.height!==v.height)&&(j.width=v.width,j.height=v.height,v.depthTexture.needsUpdate=!0),H?St(v.depthTexture,0):ft(v.depthTexture,0);let nt=z.__webglTexture,Z=He(v),$=H?n.TEXTURE_CUBE_MAP_POSITIVE_X+L:n.TEXTURE_2D,rt=v.depthTexture.format===ns?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(v.depthTexture.format===Ji)vt(v)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,rt,$,nt,0,Z):n.framebufferTexture2D(n.FRAMEBUFFER,rt,$,nt,0);else if(v.depthTexture.format===ns)vt(v)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,rt,$,nt,0,Z):n.framebufferTexture2D(n.FRAMEBUFFER,rt,$,nt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Dn(w){let v=i.get(w),L=w.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==w.depthTexture){let H=w.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),H){let z=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,H.removeEventListener("dispose",z)};H.addEventListener("dispose",z),v.__depthDisposeCallback=z}v.__boundDepthTexture=H}if(w.depthTexture&&!v.__autoAllocateDepthBuffer)if(L)for(let H=0;H<6;H++)pe(v.__webglFramebuffer[H],w,H);else w.texture.mipmaps.length>0?pe(v.__webglFramebuffer[0],w,0):pe(v.__webglFramebuffer,w,0);else if(L){v.__webglDepthbuffer=[];for(let H=0;H<6;H++)if(e.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer[H]),v.__webglDepthbuffer[H]===void 0)v.__webglDepthbuffer[H]=n.createRenderbuffer(),dn(v.__webglDepthbuffer[H],w,!1);else{let z=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,j=v.__webglDepthbuffer[H];n.bindRenderbuffer(n.RENDERBUFFER,j),n.framebufferRenderbuffer(n.FRAMEBUFFER,z,n.RENDERBUFFER,j)}}else if(w.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=n.createRenderbuffer(),dn(v.__webglDepthbuffer,w,!1);else{let z=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,j=v.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,j),n.framebufferRenderbuffer(n.FRAMEBUFFER,z,n.RENDERBUFFER,j)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function rn(w,v,L){let H=i.get(w);v!==void 0&&Pe(H.__webglFramebuffer,w,w.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),L!==void 0&&Dn(w)}function qn(w){let v=w.texture,L=i.get(w),H=i.get(v);w.addEventListener("dispose",N),I(w);let z=w.textures,j=w.isWebGLCubeRenderTarget===!0,nt=z.length>1;if(nt||(H.__webglTexture===void 0&&(H.__webglTexture=n.createTexture()),H.__version=v.version,o.memory.textures++),j){L.__webglFramebuffer=[];for(let Z=0;Z<6;Z++)if(v.mipmaps.length>0){L.__webglFramebuffer[Z]=[];for(let $=0;$<v.mipmaps.length;$++)L.__webglFramebuffer[Z][$]=n.createFramebuffer()}else L.__webglFramebuffer[Z]=n.createFramebuffer()}else{if(v.mipmaps.length>0){L.__webglFramebuffer=[];for(let Z=0;Z<v.mipmaps.length;Z++)L.__webglFramebuffer[Z]=n.createFramebuffer()}else L.__webglFramebuffer=n.createFramebuffer();if(nt)for(let Z=0,$=z.length;Z<$;Z++){let rt=i.get(z[Z]);rt.__webglTexture===void 0&&(rt.__webglTexture=n.createTexture(),o.memory.textures++)}if(w.samples>0&&vt(w)===!1){L.__webglMultisampledFramebuffer=n.createFramebuffer(),L.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,L.__webglMultisampledFramebuffer);for(let Z=0;Z<z.length;Z++){let $=z[Z];L.__webglColorRenderbuffer[Z]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,L.__webglColorRenderbuffer[Z]);let rt=r.convert($.format,$.colorSpace),ot=r.convert($.type),D=b($.internalFormat,rt,ot,$.normalized,$.colorSpace,w.isXRRenderTarget===!0),it=He(w);n.renderbufferStorageMultisample(n.RENDERBUFFER,it,D,w.width,w.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Z,n.RENDERBUFFER,L.__webglColorRenderbuffer[Z])}n.bindRenderbuffer(n.RENDERBUFFER,null),w.depthBuffer&&(L.__webglDepthRenderbuffer=n.createRenderbuffer(),dn(L.__webglDepthRenderbuffer,w,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(j){e.bindTexture(n.TEXTURE_CUBE_MAP,H.__webglTexture),he(n.TEXTURE_CUBE_MAP,v);for(let Z=0;Z<6;Z++)if(v.mipmaps.length>0)for(let $=0;$<v.mipmaps.length;$++)Pe(L.__webglFramebuffer[Z][$],w,v,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,$);else Pe(L.__webglFramebuffer[Z],w,v,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0);E(v)?M(n.TEXTURE_CUBE_MAP):v.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),e.unbindTexture()}else if(nt){for(let Z=0,$=z.length;Z<$;Z++){let rt=z[Z],ot=i.get(rt),D=n.TEXTURE_2D;(w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(D=w.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(D,ot.__webglTexture),he(D,rt),Pe(L.__webglFramebuffer,w,rt,n.COLOR_ATTACHMENT0+Z,D,0),E(rt)&&M(D)}e.unbindTexture()}else{let Z=n.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(Z=w.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(Z,H.__webglTexture),he(Z,v),v.mipmaps.length>0)for(let $=0;$<v.mipmaps.length;$++)Pe(L.__webglFramebuffer[$],w,v,n.COLOR_ATTACHMENT0,Z,$);else Pe(L.__webglFramebuffer,w,v,n.COLOR_ATTACHMENT0,Z,0);E(v)?M(Z):v.mipmaps.length>0&&n.texParameteri(Z,n.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),e.unbindTexture()}w.depthBuffer&&Dn(w)}function Y(w){let v=w.textures;for(let L=0,H=v.length;L<H;L++){let z=v[L];if(E(z)&&z.mipmapsAutoUpdate===!0){let j=S(w),nt=i.get(z).__webglTexture;e.bindTexture(j,nt),M(j),e.unbindTexture()}}}let En=[];function ze(w){if(w.samples>0){if(vt(w)===!1){let v=w.textures,L=w.width,H=w.height,z=n.COLOR_BUFFER_BIT,j=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,nt=i.get(w),Z=v.length>1;if(Z)for(let rt=0;rt<v.length;rt++)e.bindFramebuffer(n.FRAMEBUFFER,nt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+rt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,nt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+rt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,nt.__webglMultisampledFramebuffer),w.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,nt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,nt.__webglFramebuffer);for(let rt=0;rt<v.length;rt++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(z|=n.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(z|=n.STENCIL_BUFFER_BIT)),Z){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,nt.__webglColorRenderbuffer[rt]);let ot=i.get(v[rt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ot,0)}n.blitFramebuffer(0,0,L,H,0,0,L,H,z,n.NEAREST),l===!0&&(En.length=0,En.push(n.COLOR_ATTACHMENT0+rt),w.depthBuffer&&w.storeMultisampledDepthBuffer===!1&&En.push(j),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,En))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Z)for(let rt=0;rt<v.length;rt++){e.bindFramebuffer(n.FRAMEBUFFER,nt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+rt,n.RENDERBUFFER,nt.__webglColorRenderbuffer[rt]);let ot=i.get(v[rt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,nt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+rt,n.TEXTURE_2D,ot,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,nt.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.storeMultisampledDepthBuffer===!1&&l){let v=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[v])}}}function He(w){return Math.min(s.maxSamples,w.samples)}function vt(w){let v=i.get(w);return w.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function Fe(w){let v=o.render.frame;u.get(w)!==v&&(u.set(w,v),w.update())}function O(w,v){let L=w.colorSpace,H=w.format,z=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||L!==Cr&&L!==Is&&(xe.getTransfer(L)===De?(H!==Ln||z!==ni)&&zt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ht("WebGLTextures: Unsupported texture color space:",L)),v}function k(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(c.width=w.naturalWidth||w.width,c.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(c.width=w.displayWidth,c.height=w.displayHeight):(c.width=w.width,c.height=w.height),c}this.allocateTextureUnit=Lt,this.resetTextureUnits=Q,this.getTextureUnits=dt,this.setTextureUnits=gt,this.setTexture2D=ft,this.setTexture2DArray=xt,this.setTexture3D=Nt,this.setTextureCube=St,this.rebindTextures=rn,this.setupRenderTarget=qn,this.updateRenderTargetMipmap=Y,this.updateMultisampleRenderTarget=ze,this.setupDepthRenderbuffer=Dn,this.setupFrameBufferTexture=Pe,this.useMultisampledRTT=vt,this.dispose=B}function Qb(n,t){function e(i,s=Is){let r,o=xe.getTransfer(s);if(i===ni)return n.UNSIGNED_BYTE;if(i===Jc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Kc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Pd)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Dd)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Id)return n.BYTE;if(i===Ld)return n.SHORT;if(i===Oo)return n.UNSIGNED_SHORT;if(i===$c)return n.INT;if(i===pi)return n.UNSIGNED_INT;if(i===zn)return n.FLOAT;if(i===mn)return n.HALF_FLOAT;if(i===Nd)return n.ALPHA;if(i===Fd)return n.RGB;if(i===Ln)return n.RGBA;if(i===Ji)return n.DEPTH_COMPONENT;if(i===ns)return n.DEPTH_STENCIL;if(i===Za)return n.RED;if(i===jc)return n.RED_INTEGER;if(i===lr)return n.RG;if(i===Qc)return n.RG_INTEGER;if(i===th)return n.RGBA_INTEGER;if(i===$a||i===Ja||i===Ka||i===ja)if(o===De)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===$a)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ja)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ka)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ja)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===$a)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ja)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ka)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ja)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===eh||i===nh||i===ih||i===sh)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===eh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===nh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===ih)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===sh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===rh||i===oh||i===ah||i===lh||i===ch||i===Qa||i===hh)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===rh||i===oh)return o===De?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===ah)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===lh)return r.COMPRESSED_R11_EAC;if(i===ch)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Qa)return r.COMPRESSED_RG11_EAC;if(i===hh)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===uh||i===dh||i===fh||i===ph||i===mh||i===gh||i===xh||i===vh||i===_h||i===yh||i===bh||i===Mh||i===Sh||i===wh)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===uh)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===dh)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===fh)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===ph)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===mh)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===gh)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===xh)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===vh)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===_h)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===yh)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===bh)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Mh)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Sh)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===wh)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Th||i===Eh||i===Ah)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Th)return o===De?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Eh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Ah)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Rh||i===Ch||i===tl||i===Ih)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Rh)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Ch)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===tl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Ih)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Nr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var t2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,e2=`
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

}`,Qd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new Fa(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Te({vertexShader:t2,fragmentShader:e2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ve(new wi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},tf=class extends Ki{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,h=null,d=null,m=null,x=null,_=typeof XRWebGLBinding<"u",p=new Qd,f={},y=e.getContextAttributes(),E=null,M=null,S=[],b=[],g=new At,T=null,I=null,A=new In;A.viewport=new _e;let P=new In;P.viewport=new _e;let N=[A,P],F=new Xc,R=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let ft=S[K];return ft===void 0&&(ft=new Eo,S[K]=ft),ft.getTargetRaySpace()},this.getControllerGrip=function(K){let ft=S[K];return ft===void 0&&(ft=new Eo,S[K]=ft),ft.getGripSpace()},this.getHand=function(K){let ft=S[K];return ft===void 0&&(ft=new Eo,S[K]=ft),ft.getHandSpace()};function W(K){let ft=b.indexOf(K.inputSource);if(ft===-1)return;let xt=S[ft];xt!==void 0&&(xt.update(K.inputSource,K.frame,c||o),xt.dispatchEvent({type:K.type,data:K.inputSource}))}function V(){s.removeEventListener("select",W),s.removeEventListener("selectstart",W),s.removeEventListener("selectend",W),s.removeEventListener("squeeze",W),s.removeEventListener("squeezestart",W),s.removeEventListener("squeezeend",W),s.removeEventListener("end",V),s.removeEventListener("inputsourceschange",U);for(let K=0;K<S.length;K++){let ft=b[K];ft!==null&&(b[K]=null,S[K].disconnect(ft))}R=null,B=null,p.reset();for(let K in f)delete f[K];if(t.setRenderTarget(E),m=null,d=null,h=null,s=null,M=null,Lt.stop(),i.isPresenting=!1,t.setPixelRatio(T),t.setSize(g.width,g.height,!1),I!==null){let K=I.camera;K.fov=I.fov,K.zoom=I.zoom,K.updateProjectionMatrix(),I=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,i.isPresenting===!0&&zt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){a=K,i.isPresenting===!0&&zt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return d!==null?d:m},this.getBinding=function(){return h===null&&_&&(h=new XRWebGLBinding(s,e)),h},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(K){if(s=K,s!==null){if(E=t.getRenderTarget(),s.addEventListener("select",W),s.addEventListener("selectstart",W),s.addEventListener("selectend",W),s.addEventListener("squeeze",W),s.addEventListener("squeezestart",W),s.addEventListener("squeezeend",W),s.addEventListener("end",V),s.addEventListener("inputsourceschange",U),y.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(g),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let xt=null,Nt=null,St=null;y.depth&&(St=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,xt=y.stencil?ns:Ji,Nt=y.stencil?Nr:pi);let Zt={colorFormat:e.RGBA8,depthFormat:St,scaleFactor:r};h=this.getBinding(),d=h.createProjectionLayer(Zt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),M=new _n(d.textureWidth,d.textureHeight,{format:Ln,type:ni,depthTexture:new Oi(d.textureWidth,d.textureHeight,Nt,void 0,void 0,void 0,void 0,void 0,void 0,xt),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let xt={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,e,xt),s.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),M=new _n(m.framebufferWidth,m.framebufferHeight,{format:Ln,type:ni,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Lt.setContext(s),Lt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function U(K){for(let ft=0;ft<K.removed.length;ft++){let xt=K.removed[ft],Nt=b.indexOf(xt);Nt>=0&&(b[Nt]=null,S[Nt].disconnect(xt))}for(let ft=0;ft<K.added.length;ft++){let xt=K.added[ft],Nt=b.indexOf(xt);if(Nt===-1){for(let Zt=0;Zt<S.length;Zt++)if(Zt>=b.length){b.push(xt),Nt=Zt;break}else if(b[Zt]===null){b[Zt]=xt,Nt=Zt;break}if(Nt===-1)break}let St=S[Nt];St&&St.connect(xt)}}function q(K,ft){ft===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(ft.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(s===null)return;let ft=K.near,xt=K.far;p.texture!==null&&(p.depthNear>0&&(ft=p.depthNear),p.depthFar>0&&(xt=p.depthFar)),F.near=P.near=A.near=ft,F.far=P.far=A.far=xt,(R!==F.near||B!==F.far)&&(s.updateRenderState({depthNear:F.near,depthFar:F.far}),R=F.near,B=F.far),F.layers.mask=K.layers.mask|6,A.layers.mask=F.layers.mask&-5,P.layers.mask=F.layers.mask&-3;let Nt=K.parent,St=F.cameras;q(F,Nt);for(let Zt=0;Zt<St.length;Zt++)q(St[Zt],Nt);F.projectionMatrix.copy(A.projectionMatrix),F.projectionMatrixInverse.copy(A.projectionMatrixInverse),I===null&&K.isPerspectiveCamera&&(I={camera:K,fov:K.fov,zoom:K.zoom}),Q(K,F,Nt)};function Q(K,ft,xt){xt===null?K.matrix.copy(ft.matrixWorld):(K.matrix.copy(xt.matrixWorld),K.matrix.invert(),K.matrix.multiply(ft.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(ft.projectionMatrix),K.projectionMatrixInverse.copy(ft.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=Ic*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(d===null&&m===null))return l},this.setFoveation=function(K){l=K,d!==null&&(d.fixedFoveation=K),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=K)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(F)},this.getCameraTexture=function(K){return f[K]};let dt=null;function gt(K,ft){if(u=ft.getViewerPose(c||o),x=ft,u!==null){let xt=u.views;m!==null&&(t.setRenderTargetFramebuffer(M,m.framebuffer),t.setRenderTarget(M));let Nt=!1;xt.length!==F.cameras.length&&(F.cameras.length=0,Nt=!0);for(let Bt=0;Bt<xt.length;Bt++){let he=xt[Bt],Le=null;if(m!==null)Le=m.getViewport(he);else{let je=h.getViewSubImage(d,he);Le=je.viewport,Bt===0&&(t.setRenderTargetTextures(M,je.colorTexture,je.depthStencilTexture),t.setRenderTarget(M))}let le=N[Bt];le===void 0&&(le=new In,le.layers.enable(Bt),le.viewport=new _e,N[Bt]=le),le.matrix.fromArray(he.transform.matrix),le.matrix.decompose(le.position,le.quaternion,le.scale),le.projectionMatrix.fromArray(he.projectionMatrix),le.projectionMatrixInverse.copy(le.projectionMatrix).invert(),le.viewport.set(Le.x,Le.y,Le.width,Le.height),Bt===0&&(F.matrix.copy(le.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),Nt===!0&&F.cameras.push(le)}let St=s.enabledFeatures;if(St&&St.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){h=i.getBinding();let Bt=h.getDepthInformation(xt[0]);Bt&&Bt.isValid&&Bt.texture&&p.init(Bt,s.renderState)}if(St&&St.includes("camera-access")&&_){t.state.unbindTexture(),h=i.getBinding();for(let Bt=0;Bt<xt.length;Bt++){let he=xt[Bt].camera;if(he){let Le=f[he];Le||(Le=new Fa,f[he]=Le);let le=h.getCameraImage(he);Le.sourceTexture=le}}}}for(let xt=0;xt<S.length;xt++){let Nt=b[xt],St=S[xt];Nt!==null&&St!==void 0&&St.update(Nt,ft,c||o)}dt&&dt(K,ft),ft.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ft}),x=null}let Lt=new am;Lt.setAnimationLoop(gt),this.setAnimationLoop=function(K){dt=K},this.dispose=function(){}}},n2=new Gt,xm=new Yt;xm.set(-1,0,0,0,1,0,0,0,1);function i2(n,t){function e(p,f){p.matrixAutoUpdate===!0&&p.updateMatrix(),f.value.copy(p.matrix)}function i(p,f){f.color.getRGB(p.fogColor.value,zd(n)),f.isFog?(p.fogNear.value=f.near,p.fogFar.value=f.far):f.isFogExp2&&(p.fogDensity.value=f.density)}function s(p,f,y,E,M){f.isNodeMaterial?f.uniformsNeedUpdate=!1:f.isMeshBasicMaterial?r(p,f):f.isMeshLambertMaterial?(r(p,f),f.envMap&&(p.envMapIntensity.value=f.envMapIntensity)):f.isMeshToonMaterial?(r(p,f),h(p,f)):f.isMeshPhongMaterial?(r(p,f),u(p,f),f.envMap&&(p.envMapIntensity.value=f.envMapIntensity)):f.isMeshStandardMaterial?(r(p,f),d(p,f),f.isMeshPhysicalMaterial&&m(p,f,M)):f.isMeshMatcapMaterial?(r(p,f),x(p,f)):f.isMeshDepthMaterial?r(p,f):f.isMeshDistanceMaterial?(r(p,f),_(p,f)):f.isMeshNormalMaterial?r(p,f):f.isLineBasicMaterial?(o(p,f),f.isLineDashedMaterial&&a(p,f)):f.isPointsMaterial?l(p,f,y,E):f.isSpriteMaterial?c(p,f):f.isShadowMaterial?(p.color.value.copy(f.color),p.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(p,f){p.opacity.value=f.opacity,f.color&&p.diffuse.value.copy(f.color),f.emissive&&p.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(p.map.value=f.map,e(f.map,p.mapTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,e(f.alphaMap,p.alphaMapTransform)),f.bumpMap&&(p.bumpMap.value=f.bumpMap,e(f.bumpMap,p.bumpMapTransform),p.bumpScale.value=f.bumpScale,f.side===$n&&(p.bumpScale.value*=-1)),f.normalMap&&(p.normalMap.value=f.normalMap,e(f.normalMap,p.normalMapTransform),p.normalScale.value.copy(f.normalScale),f.side===$n&&p.normalScale.value.negate()),f.displacementMap&&(p.displacementMap.value=f.displacementMap,e(f.displacementMap,p.displacementMapTransform),p.displacementScale.value=f.displacementScale,p.displacementBias.value=f.displacementBias),f.emissiveMap&&(p.emissiveMap.value=f.emissiveMap,e(f.emissiveMap,p.emissiveMapTransform)),f.specularMap&&(p.specularMap.value=f.specularMap,e(f.specularMap,p.specularMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest);let y=t.get(f),E=y.envMap,M=y.envMapRotation;E&&(p.envMap.value=E,p.envMapRotation.value.setFromMatrix4(n2.makeRotationFromEuler(M)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(xm),p.reflectivity.value=f.reflectivity,p.ior.value=f.ior,p.refractionRatio.value=f.refractionRatio),f.lightMap&&(p.lightMap.value=f.lightMap,p.lightMapIntensity.value=f.lightMapIntensity,e(f.lightMap,p.lightMapTransform)),f.aoMap&&(p.aoMap.value=f.aoMap,p.aoMapIntensity.value=f.aoMapIntensity,e(f.aoMap,p.aoMapTransform))}function o(p,f){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,f.map&&(p.map.value=f.map,e(f.map,p.mapTransform))}function a(p,f){p.dashSize.value=f.dashSize,p.totalSize.value=f.dashSize+f.gapSize,p.scale.value=f.scale}function l(p,f,y,E){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,p.size.value=f.size*y,p.scale.value=E*.5,f.map&&(p.map.value=f.map,e(f.map,p.uvTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,e(f.alphaMap,p.alphaMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest)}function c(p,f){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,p.rotation.value=f.rotation,f.map&&(p.map.value=f.map,e(f.map,p.mapTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,e(f.alphaMap,p.alphaMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest)}function u(p,f){p.specular.value.copy(f.specular),p.shininess.value=Math.max(f.shininess,1e-4)}function h(p,f){f.gradientMap&&(p.gradientMap.value=f.gradientMap)}function d(p,f){p.metalness.value=f.metalness,f.metalnessMap&&(p.metalnessMap.value=f.metalnessMap,e(f.metalnessMap,p.metalnessMapTransform)),p.roughness.value=f.roughness,f.roughnessMap&&(p.roughnessMap.value=f.roughnessMap,e(f.roughnessMap,p.roughnessMapTransform)),f.envMap&&(p.envMapIntensity.value=f.envMapIntensity)}function m(p,f,y){p.ior.value=f.ior,f.diffuseRoughness>0&&(p.diffuseRoughness.value=f.diffuseRoughness,f.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=f.diffuseRoughnessMap,e(f.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),f.sheen>0&&(p.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),p.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(p.sheenColorMap.value=f.sheenColorMap,e(f.sheenColorMap,p.sheenColorMapTransform)),f.sheenRoughnessMap&&(p.sheenRoughnessMap.value=f.sheenRoughnessMap,e(f.sheenRoughnessMap,p.sheenRoughnessMapTransform))),f.clearcoat>0&&(p.clearcoat.value=f.clearcoat,p.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(p.clearcoatMap.value=f.clearcoatMap,e(f.clearcoatMap,p.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,e(f.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(p.clearcoatNormalMap.value=f.clearcoatNormalMap,e(f.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===$n&&p.clearcoatNormalScale.value.negate())),f.dispersion>0&&(p.dispersion.value=f.dispersion),f.retroreflectivity>0&&(p.retroreflectivity.value=f.retroreflectivity),f.iridescence>0&&(p.iridescence.value=f.iridescence,p.iridescenceIOR.value=f.iridescenceIOR,p.iridescenceThicknessMinimum.value=f.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=f.iridescenceThicknessMaximum,f.iridescenceMap&&(p.iridescenceMap.value=f.iridescenceMap,e(f.iridescenceMap,p.iridescenceMapTransform)),f.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=f.iridescenceThicknessMap,e(f.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),f.transmission>0&&(p.transmission.value=f.transmission,p.transmissionSamplerMap.value=y.texture,p.transmissionSamplerSize.value.set(y.width,y.height),f.transmissionMap&&(p.transmissionMap.value=f.transmissionMap,e(f.transmissionMap,p.transmissionMapTransform)),p.thickness.value=f.thickness,f.thicknessMap&&(p.thicknessMap.value=f.thicknessMap,e(f.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=f.attenuationDistance,p.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(p.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(p.anisotropyMap.value=f.anisotropyMap,e(f.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=f.specularIntensity,p.specularColor.value.copy(f.specularColor),f.specularColorMap&&(p.specularColorMap.value=f.specularColorMap,e(f.specularColorMap,p.specularColorMapTransform)),f.specularIntensityMap&&(p.specularIntensityMap.value=f.specularIntensityMap,e(f.specularIntensityMap,p.specularIntensityMapTransform))}function x(p,f){f.matcap&&(p.matcap.value=f.matcap)}function _(p,f){let y=t.get(f).light;p.referencePosition.value.setFromMatrixPosition(y.matrixWorld),p.nearDistance.value=y.shadow.camera.near,p.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function s2(n,t,e,i){let s={},r={};function o(y,E){let M=E.program;i.uniformBlockBinding(y,M,s[y.id])}function a(y,E){let M=s[y.id];M===void 0&&(x(y),M=l(y),s[y.id]=M,y.addEventListener("dispose",p));let S=E.program;i.updateUBOMapping(y,S);let b=t.render.frame;r[y.id]!==b&&(c(y),r[y.id]=b)}function l(y){let E=n.createBuffer(),M=y.__size,S=y.usage;return n.bindBuffer(n.UNIFORM_BUFFER,E),n.bufferData(n.UNIFORM_BUFFER,M,S),n.bindBuffer(n.UNIFORM_BUFFER,null),E}function c(y){let E=s[y.id],M=y.uniforms,S=y.__cache;n.bindBuffer(n.UNIFORM_BUFFER,E);for(let b=0,g=M.length;b<g;b++){let T=M[b];if(Array.isArray(T))for(let I=0,A=T.length;I<A;I++)u(T[I],b,I,S);else u(T,b,0,S)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(y,E,M,S){if(d(y,E,M,S)===!0){let b=y.__offset,g=y.value;if(Array.isArray(g)){let T=0;for(let I=0;I<g.length;I++){let A=g[I],P=_(A,!0);h(A,y.__data,T),T+=P.storage/Float32Array.BYTES_PER_ELEMENT}}else h(g,y.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,b,y.__data)}}function h(y,E,M){typeof y=="number"||typeof y=="boolean"?E[M]=y:y.isMatrix3?(E[M]=y.elements[0],E[M+1]=y.elements[1],E[M+2]=y.elements[2],E[M+3]=0,E[M+4]=y.elements[3],E[M+5]=y.elements[4],E[M+6]=y.elements[5],E[M+7]=0,E[M+8]=y.elements[6],E[M+9]=y.elements[7],E[M+10]=y.elements[8],E[M+11]=0):ArrayBuffer.isView(y)?E.set(y.subarray(0,E.length-M),M):y.toArray(E,M)}function d(y,E,M,S){let b=y.value,g=E+"_"+M;if(Array.isArray(b)){S[g]===void 0&&(S[g]=[]);let T=S[g],I=!1;for(let A=0;A<b.length;A++)m(b[A],T,A)===!0&&(I=!0);return I}return m(b,S,g)}function m(y,E,M){if(E[M]===void 0)return typeof y=="number"||typeof y=="boolean"?E[M]=y:ArrayBuffer.isView(y)?E[M]=y.slice():E[M]=y.clone(),!0;{let S=E[M];if(typeof y=="number"||typeof y=="boolean"){if(S!==y)return E[M]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(S.equals(y)===!1)return S.copy(y),!0}}return!1}function x(y){let E=y.uniforms,M=0,S=16;for(let g=0,T=E.length;g<T;g++){let I=Array.isArray(E[g])?E[g]:[E[g]];for(let A=0,P=I.length;A<P;A++){let N=I[A],F=Array.isArray(N.value)?N.value:[N.value],R=Array.isArray(E[g])||Array.isArray(N.value),B=M;for(let V=0,U=F.length;V<U;V++){let q=F[V],Q=_(q,R),dt=M%S,gt=dt%Q.boundary,Lt=dt+gt;M+=gt,Lt!==0&&S-Lt<Q.storage&&(M+=S-Lt),V===0&&(B=M),M+=Q.storage}let W=N.type==="int"?Int32Array:N.type==="uint"?Uint32Array:Float32Array;N.__data=new W((M-B)/Float32Array.BYTES_PER_ELEMENT),N.__offset=B}}let b=M%S;return b>0&&(M+=S-b),y.__size=M,y.__cache={},this}function _(y,E){let M={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(M.boundary=4,M.storage=4):y.isVector2?(M.boundary=8,M.storage=8):y.isVector3||y.isColor?(M.boundary=16,M.storage=12):y.isVector4?(M.boundary=16,M.storage=16):y.isMatrix3?(M.boundary=16,M.storage=48):y.isMatrix4?(M.boundary=16,M.storage=64):y.isTexture?zt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(M.boundary=16,M.storage=y.byteLength):zt("WebGLRenderer: Unsupported uniform value type.",y),E===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function p(y){let E=y.target;E.removeEventListener("dispose",p),n.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function f(){for(let y in s)n.deleteBuffer(s[y]);s={},r={}}return{bind:o,update:a,dispose:f}}var r2=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),is=null;function o2(){return is===null&&(is=new Qn(r2,16,16,lr,mn),is.name="DFG_LUT",is.minFilter=Qe,is.magFilter=Qe,is.wrapS=Zi,is.wrapT=Zi,is.generateMipmaps=!1,is.needsUpdate=!0),is}var kh=class{constructor(t={}){let{canvas:e=Ip(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1,outputBufferType:m=ni}=t;this.isWebGLRenderer=!0;let x;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=i.getContextAttributes().alpha}else x=o;let _=m,p=new Set([th,Qc,jc]),f=new Set([ni,pi,Oo,Nr,Jc,Kc]),y=new Uint32Array(4),E=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},S=null,b=null,g=[],T=[],I=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=es,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,P=!1,N=null,F=null,R=null,B=null;this._outputColorSpace=Bn;let W=0,V=0,U=null,q=-1,Q=null,dt=new _e,gt=new _e,Lt=null,K=new Wt(0),ft=0,xt=e.width,Nt=e.height,St=1,Zt=null,sn=null,Bt=new _e(0,0,xt,Nt),he=new _e(0,0,xt,Nt),Le=!1,le=new js,je=new Nc,Ne=!1,Qt=!1,Pe=new Gt,dn=new G,pe=new _e,Dn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},rn=!1;function qn(){return U===null?St:1}let Y=i;function En(C,X){return e.getContext(C,X)}let ze,He,vt,Fe,O,k,w,v,L,H,z,j,nt,Z,$,rt,ot,D,it,ct,ht,mt,yt;try{let C={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",ie,!1),e.addEventListener("webglcontextrestored",Ut,!1),e.addEventListener("webglcontextcreationerror",wt,!1),Y===null){let X="webgl2";if(Y=En(X,C),Y===null)throw En(X)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ot()}catch(C){throw e.removeEventListener("webglcontextlost",ie,!1),e.removeEventListener("webglcontextrestored",Ut,!1),e.removeEventListener("webglcontextcreationerror",wt,!1),Ht("WebGLRenderer: "+C.message),C}function Ot(){ze=new xy(Y),ze.init(),ht=new Qb(Y,ze),He=new oy(Y,ze,t,ht),vt=new Kb(Y,ze),He.reversedDepthBuffer&&d&&vt.buffers.depth.setReversed(!0),F=Y.createFramebuffer(),R=Y.createFramebuffer(),B=Y.createFramebuffer(),Fe=new yy(Y),O=new Ob,k=new jb(Y,ze,vt,O,He,ht,Fe),w=new gy(A),v=new _x(Y),mt=new sy(Y,v),L=new vy(Y,v,Fe,mt),H=new My(Y,L,v,mt,Fe),D=new by(Y,He,k),$=new ay(O),z=new Ub(A,w,ze,He,mt,$),j=new i2(A,O),nt=new kb,Z=new qb(ze),ot=new iy(A,w,vt,H,x,l),rt=new Jb(A,H,He),yt=new s2(Y,Fe,He,vt),it=new ry(Y,ze,Fe),ct=new _y(Y,ze,Fe),Fe.programs=z.programs,A.capabilities=He,A.extensions=ze,A.properties=O,A.renderLists=nt,A.shadowMap=rt,A.state=vt,A.info=Fe}_!==ni&&(I=new wy(_,e.width,e.height,a,s,r));let ut=new tf(A,Y);this.xr=ut,this.getContext=function(){return Y},this.getContextAttributes=function(){return Y.getContextAttributes()},this.forceContextLoss=function(){let C=ze.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=ze.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return St},this.setPixelRatio=function(C){C===void 0||C===St||(St=C,this.setSize(xt,Nt,!1))},this.getSize=function(C){return C.set(xt,Nt)},this.setSize=function(C,X,st=!0){if(ut.isPresenting){zt("WebGLRenderer: Can't change size while VR device is presenting.");return}xt=C,Nt=X,e.width=Math.floor(C*St),e.height=Math.floor(X*St),st===!0&&(e.style.width=C+"px",e.style.height=X+"px"),I!==null&&I.setSize(e.width,e.height),this.setViewport(0,0,C,X)},this.getDrawingBufferSize=function(C){return C.set(xt*St,Nt*St).floor()},this.setDrawingBufferSize=function(C,X,st){xt=C,Nt=X,St=st,e.width=Math.floor(C*st),e.height=Math.floor(X*st),I!==null&&I.setSize(e.width,e.height),this.setViewport(0,0,C,X)},this.setEffects=function(C){if(_===ni){Ht("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(C){for(let X=0;X<C.length;X++)if(C[X].isOutputPass===!0){zt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(C||[])},this.getCurrentViewport=function(C){return C.copy(dt)},this.getViewport=function(C){return C.copy(Bt)},this.setViewport=function(C,X,st,tt){C.isVector4?Bt.set(C.x,C.y,C.z,C.w):Bt.set(C,X,st,tt),vt.viewport(dt.copy(Bt).multiplyScalar(qn()).round())},this.getScissor=function(C){return C.copy(he)},this.setScissor=function(C,X,st,tt){C.isVector4?he.set(C.x,C.y,C.z,C.w):he.set(C,X,st,tt),vt.scissor(gt.copy(he).multiplyScalar(qn()).round())},this.getScissorTest=function(){return Le},this.setScissorTest=function(C){vt.setScissorTest(Le=C)},this.setOpaqueSort=function(C){Zt=C},this.setTransparentSort=function(C){sn=C},this.getClearColor=function(C){return C.copy(ot.getClearColor())},this.setClearColor=function(){ot.setClearColor(...arguments)},this.getClearAlpha=function(){return ot.getClearAlpha()},this.setClearAlpha=function(){ot.setClearAlpha(...arguments)},this.clear=function(C=!0,X=!0,st=!0){let tt=0;if(C){let et=!1;if(U!==null){let bt=U.texture.format;et=p.has(bt)}if(et){let bt=U.texture.type,Pt=f.has(bt),Mt=ot.getClearColor(),Et=ot.getClearAlpha(),kt=Mt.r,Xt=Mt.g,ge=Mt.b;Pt?(y[0]=kt,y[1]=Xt,y[2]=ge,y[3]=Et,Y.clearBufferuiv(Y.COLOR,0,y)):(E[0]=kt,E[1]=Xt,E[2]=ge,E[3]=Et,Y.clearBufferiv(Y.COLOR,0,E))}else tt|=Y.COLOR_BUFFER_BIT}X&&(tt|=Y.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),st&&(tt|=Y.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),tt!==0&&Y.clear(tt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(C){C.setRenderer(this),N=C},this.dispose=function(){e.removeEventListener("webglcontextlost",ie,!1),e.removeEventListener("webglcontextrestored",Ut,!1),e.removeEventListener("webglcontextcreationerror",wt,!1),I!==null&&I.dispose(),ot.dispose(),nt.dispose(),Z.dispose(),k.dispose(),O.dispose(),w.dispose(),H.dispose(),L.dispose(),mt.dispose(),yt.dispose(),z.dispose(),ut.dispose(),ut.removeEventListener("sessionstart",h0),ut.removeEventListener("sessionend",u0),br.stop()};function ie(C){C.preventDefault(),Sa("WebGLRenderer: Context Lost."),P=!0}function Ut(){Sa("WebGLRenderer: Context Restored."),P=!1;let C=Fe.autoReset,X=rt.enabled,st=rt.autoUpdate,tt=rt.needsUpdate,et=rt.type;Ot(),Fe.autoReset=C,rt.enabled=X,rt.autoUpdate=st,rt.needsUpdate=tt,rt.type=et}function wt(C){Ht("WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function re(C){let X=C.target;X.removeEventListener("dispose",re),fn(X)}function fn(C){Ii(C),O.remove(C)}function Ii(C){let X=O.get(C).programs;X!==void 0&&(X.forEach(function(st){z.releaseProgram(st)}),(C.isShaderMaterial||C.isNodeMaterial)&&z.releaseShaderCache(C))}this.renderBufferDirect=function(C,X,st,tt,et,bt){X===null&&(X=Dn);let Pt=et.isMesh&&et.matrixWorld.determinantAffine()<0,Mt=w1(C,X,st,tt,et);vt.setMaterial(tt,Pt);let Et=st.index,kt=1;if(tt.wireframe===!0){if(Et=L.getWireframeAttribute(st),Et===void 0)return;kt=2}let Xt=st.drawRange,ge=st.attributes.position,Ft=Xt.start*kt,ue=(Xt.start+Xt.count)*kt;bt!==null&&(Ft=Math.max(Ft,bt.start*kt),ue=Math.min(ue,(bt.start+bt.count)*kt)),Et!==null?(Ft=Math.max(Ft,0),ue=Math.min(ue,Et.count)):ge!=null&&(Ft=Math.max(Ft,0),ue=Math.min(ue,ge.count));let on=ue-Ft;if(on<0||on===1/0)return;mt.setup(et,tt,Mt,st,Et);let We,Ve=it;if(Et!==null&&(We=v.get(Et),Ve=ct,Ve.setIndex(We)),et.isMesh)tt.wireframe===!0?(vt.setLineWidth(tt.wireframeLinewidth*qn()),Ve.setMode(Y.LINES)):Ve.setMode(Y.TRIANGLES);else if(et.isLine){let Nn=tt.linewidth;Nn===void 0&&(Nn=1),vt.setLineWidth(Nn*qn()),et.isLineSegments?Ve.setMode(Y.LINES):et.isLineLoop?Ve.setMode(Y.LINE_LOOP):Ve.setMode(Y.LINE_STRIP)}else et.isPoints?Ve.setMode(Y.POINTS):et.isSprite&&Ve.setMode(Y.TRIANGLES);if(et.isBatchedMesh)if(ze.get("WEBGL_multi_draw"))Ve.renderMultiDraw(et._multiDrawStarts,et._multiDrawCounts,et._multiDrawCount);else{let Nn=et._multiDrawStarts,Dt=et._multiDrawCounts,Xn=et._multiDrawCount,Ie=Et?v.get(Et).bytesPerElement:1,Mr=O.get(tt).currentProgram.getUniforms();for(let Fn=0;Fn<Xn;Fn++)Mr.setValue(Y,"_gl_DrawID",Fn),Ve.render(Nn[Fn]/Ie,Dt[Fn])}else if(et.isInstancedMesh)Ve.renderInstances(Ft,on,et.count);else if(st.isInstancedBufferGeometry){let Nn=st._maxInstanceCount!==void 0?st._maxInstanceCount:1/0,Dt=Math.min(st.instanceCount,Nn);Ve.renderInstances(Ft,on,Dt)}else Ve.render(Ft,on)};function c0(C,X,st,tt){N!==null&&C.isNodeMaterial&&N.setObject(tt,C),Ne===!0&&$.setState(C,st,!1),C.transparent===!0&&C.side===Rn&&C.forceSinglePass===!1?(C.side=$n,C.needsUpdate=!0,ha(C,X,tt),C.side=rr,C.needsUpdate=!0,ha(C,X,tt),C.side=Rn):ha(C,X,tt)}this.compile=function(C,X,st=null){st===null&&(st=C),N!==null&&N.renderStart(C,X,st),b=Z.get(st),b.init(X),T.push(b),st.traverseVisible(function(et){et.isLight&&et.layers.test(X.layers)&&(b.pushLight(et),et.castShadow&&b.pushShadow(et))}),C!==st&&C.traverseVisible(function(et){et.isLight&&et.layers.test(X.layers)&&(b.pushLight(et),et.castShadow&&b.pushShadow(et))}),b.setupLights(),N!==null&&N.updateLights(b.state.lightsArray),Qt=this.localClippingEnabled,Ne=$.init(this.clippingPlanes,Qt),Ne===!0&&$.setGlobalState(this.clippingPlanes,X),N!==null&&rt.render(b.state.shadowsArray,st,X);let tt=new Set;return C.traverse(function(et){if(!(et.isMesh||et.isPoints||et.isLine||et.isSprite))return;let bt=et.material;if(bt)if(Array.isArray(bt))for(let Pt=0;Pt<bt.length;Pt++){let Mt=bt[Pt];c0(Mt,st,X,et),tt.add(Mt)}else c0(bt,st,X,et),tt.add(bt)}),b=T.pop(),N!==null&&N.renderEnd(),tt},this.compileAsync=function(C,X,st=null){let tt=this.compile(C,X,st);return new Promise(et=>{function bt(){if(tt.forEach(function(Pt){let Et=O.get(Pt).currentProgram;(Et===void 0||Et.isReady())&&tt.delete(Pt)}),tt.size===0){et(C);return}setTimeout(bt,10)}ze.get("KHR_parallel_shader_compile")!==null?bt():setTimeout(bt,10)})};let Pu=null;function M1(C){Pu&&Pu(C)}function h0(){br.stop()}function u0(){br.start()}let br=new am;br.setAnimationLoop(M1),typeof self<"u"&&br.setContext(self),this.setAnimationLoop=function(C){Pu=C,ut.setAnimationLoop(C),C===null?br.stop():br.start()},ut.addEventListener("sessionstart",h0),ut.addEventListener("sessionend",u0),this.render=function(C,X){if(X!==void 0&&X.isCamera!==!0){Ht("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;N!==null&&N.renderStart(C,X);let st=ut.enabled===!0&&ut.isPresenting===!0,tt=I!==null&&(U===null||st)&&I.begin(A,U);if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),X.parent===null&&X.matrixWorldAutoUpdate===!0&&X.updateMatrixWorld(),ut.enabled===!0&&ut.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(ut.cameraAutoUpdate===!0&&ut.updateCamera(X),X=ut.getCamera()),C.isScene===!0&&C.onBeforeRender(A,C,X,U),b=Z.get(C,T.length),b.init(X),b.state.textureUnits=k.getTextureUnits(),T.push(b),Pe.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),X.isArrayCamera?je.setFromArrayCamera(X):le.setFromProjectionMatrix(Pe,bi,X.reversedDepth),Qt=this.localClippingEnabled,Ne=$.init(this.clippingPlanes,Qt),S=nt.get(C,g.length),S.init(),g.push(S),this.info.render.frame++,ut.enabled===!0&&ut.isPresenting===!0){let Pt=A.xr.getDepthSensingMesh();Pt!==null&&Du(Pt,X,-1/0,A.sortObjects)}Du(C,X,0,A.sortObjects),S.finish(),N!==null&&N.updateLights(b.state.lightsArray),A.sortObjects===!0&&S.sort(Zt,sn),rn=ut.enabled===!1||ut.isPresenting===!1||ut.hasDepthSensing()===!1,rn&&ot.addToRenderList(S,C),this.info.autoReset===!0&&this.info.reset(),Ne===!0&&$.beginShadows();let et=b.state.shadowsArray;if(rt.render(et,C,X),Ne===!0&&$.endShadows(),(tt&&I.hasRenderPass())===!1){let Pt=S.opaque,Mt=S.transmissive;if(b.setupLights(),X.isArrayCamera){let Et=X.cameras;if(Mt.length>0)for(let kt=0,Xt=Et.length;kt<Xt;kt++){let ge=Et[kt];f0(Pt,Mt,C,ge)}rn&&ot.render(C);for(let kt=0,Xt=Et.length;kt<Xt;kt++){let ge=Et[kt];d0(S,C,ge,ge.viewport)}}else Mt.length>0&&f0(Pt,Mt,C,X),rn&&ot.render(C),d0(S,C,X)}U!==null&&V===0&&(k.updateMultisampleRenderTarget(U),k.updateRenderTargetMipmap(U)),tt&&I.end(A),C.isScene===!0&&C.onAfterRender(A,C,X),mt.resetDefaultState(),q=-1,Q=null,T.pop(),T.length>0?(b=T[T.length-1],k.setTextureUnits(b.state.textureUnits),Ne===!0&&$.setGlobalState(A.clippingPlanes,b.state.camera)):b=null,g.pop(),g.length>0?S=g[g.length-1]:S=null,N!==null&&N.renderEnd()};function Du(C,X,st,tt){if(C.visible===!1)return;if(C.layers.test(X.layers)){if(C.isGroup)st=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(X);else if(C.isLight)b.pushLight(C),C.castShadow&&b.pushShadow(C);else if(C.isSprite){let Pt=X.isArrayCamera?je:le;if(!C.frustumCulled||C.intersectsFrustum(Pt)){tt&&pe.setFromMatrixPosition(C.matrixWorld).applyMatrix4(Pe);let Mt=H.update(C),Et=C.material;Et.visible&&S.push(C,Mt,Et,st,pe.z,null,X)}}else if(C.isMesh||C.isLine||C.isPoints){let Pt=X.isArrayCamera?je:le;if(!C.frustumCulled||C.intersectsFrustum(Pt)){let Mt=H.update(C),Et=C.material;if(tt&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),pe.copy(C.boundingSphere.center)):(Mt.boundingSphere===null&&Mt.computeBoundingSphere(),pe.copy(Mt.boundingSphere.center)),pe.applyMatrix4(C.matrixWorld).applyMatrix4(Pe)),Array.isArray(Et)){let kt=Mt.groups;for(let Xt=0,ge=kt.length;Xt<ge;Xt++){let Ft=kt[Xt],ue=Et[Ft.materialIndex];ue&&ue.visible&&S.push(C,Mt,ue,st,pe.z,Ft,X)}}else Et.visible&&S.push(C,Mt,Et,st,pe.z,null,X)}}}let bt=C.children;for(let Pt=0,Mt=bt.length;Pt<Mt;Pt++)Du(bt[Pt],X,st,tt)}function d0(C,X,st,tt){let{opaque:et,transmissive:bt,transparent:Pt}=C;b.setupLightsView(st),Ne===!0&&$.setGlobalState(A.clippingPlanes,st),tt&&vt.viewport(dt.copy(tt)),et.length>0&&Vl(et,X,st),bt.length>0&&Vl(bt,X,st),Pt.length>0&&Vl(Pt,X,st),vt.buffers.depth.setTest(!0),vt.buffers.depth.setMask(!0),vt.buffers.color.setMask(!0),vt.setPolygonOffset(!1)}function f0(C,X,st,tt){if((st.isScene===!0?st.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[tt.id]===void 0){let Ft=ze.has("EXT_color_buffer_half_float")||ze.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[tt.id]=new _n(1,1,{generateMipmaps:!0,type:Ft?mn:ni,minFilter:Cs,samples:Math.max(4,He.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:xe.workingColorSpace})}let bt=b.state.transmissionRenderTarget[tt.id],Pt=tt.viewport||dt;bt.setSize(Pt.z*A.transmissionResolutionScale,Pt.w*A.transmissionResolutionScale);let Mt=A.getRenderTarget(),Et=A.getActiveCubeFace(),kt=A.getActiveMipmapLevel();A.setRenderTarget(bt),A.getClearColor(K),ft=A.getClearAlpha(),ft<1&&A.setClearColor(16777215,.5),A.clear(),rn&&ot.render(st);let Xt=A.toneMapping;A.toneMapping=es;let ge=tt.viewport;if(tt.viewport!==void 0&&(tt.viewport=void 0),b.setupLightsView(tt),Ne===!0&&$.setGlobalState(A.clippingPlanes,tt),Vl(C,st,tt),k.updateMultisampleRenderTarget(bt),k.updateRenderTargetMipmap(bt),ze.has("WEBGL_multisampled_render_to_texture")===!1){let Ft=!1;for(let ue=0,on=X.length;ue<on;ue++){let We=X[ue],{object:Ve,geometry:Nn,material:Dt,group:Xn}=We;if(Dt.side===Rn&&Ve.layers.test(tt.layers)){let Ie=Dt.side;Dt.side=$n,Dt.needsUpdate=!0,p0(Ve,st,tt,Nn,Dt,Xn),Dt.side=Ie,Dt.needsUpdate=!0,Ft=!0}}Ft===!0&&(k.updateMultisampleRenderTarget(bt),k.updateRenderTargetMipmap(bt))}A.setRenderTarget(Mt,Et,kt),A.setClearColor(K,ft),ge!==void 0&&(tt.viewport=ge),A.toneMapping=Xt}function Vl(C,X,st){let tt=X.isScene===!0?X.overrideMaterial:null;for(let et=0,bt=C.length;et<bt;et++){let Pt=C[et],{object:Mt,geometry:Et,group:kt}=Pt,Xt=Pt.material;Xt.allowOverride===!0&&tt!==null&&(Xt=tt),Mt.layers.test(st.layers)&&p0(Mt,X,st,Et,Xt,kt)}}function p0(C,X,st,tt,et,bt){N!==null&&et.isNodeMaterial&&N.setObject(C,et),C.onBeforeRender(A,X,st,tt,et,bt),C.modelViewMatrix.multiplyMatrices(st.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),et.onBeforeRender(A,X,st,tt,C,bt),et.transparent===!0&&et.side===Rn&&et.forceSinglePass===!1?(et.side=$n,et.needsUpdate=!0,A.renderBufferDirect(st,X,tt,et,C,bt),et.side=rr,et.needsUpdate=!0,A.renderBufferDirect(st,X,tt,et,C,bt),et.side=Rn):A.renderBufferDirect(st,X,tt,et,C,bt),C.onAfterRender(A,X,st,tt,et,bt)}function m0(C){let X=0;for(let st of C)st.texture!==null&&X++;return X}function ha(C,X,st){X.isScene!==!0&&(X=Dn);let tt=O.get(C),et=b.state.lights,bt=b.state.shadowsArray,Pt=et.state.version,Mt=z.getParameters(C,et.state,bt,X,st,b.state.lightProbeGridArray),Et=z.getProgramCacheKey(Mt),kt=tt.programs;tt.environment=C.isMeshStandardMaterial||C.isMeshLambertMaterial||C.isMeshPhongMaterial?X.environment:null,tt.fog=X.fog;let Xt=C.isMeshStandardMaterial||C.isMeshLambertMaterial&&!C.envMap||C.isMeshPhongMaterial&&!C.envMap;tt.envMap=w.get(C.envMap||tt.environment,Xt),tt.envMapRotation=tt.environment!==null&&C.envMap===null?X.environmentRotation:C.envMapRotation,kt===void 0&&(C.addEventListener("dispose",re),kt=new Map,tt.programs=kt,tt.programVariants=new Map);let ge=kt.get(Et);if(ge!==void 0){if(tt.currentProgram===ge&&tt.lightsStateVersion===Pt)return x0(C,Mt),ge}else Mt.uniforms=z.getUniforms(C),N!==null&&C.isNodeMaterial&&N.build(C,st,Mt),C.onBeforeCompile(Mt,A),ge=z.acquireProgram(Mt,Et),kt.set(Et,ge),tt.uniforms=Mt.uniforms;let Ft=tt.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Ft.clippingPlanes=$.uniform),x0(C,Mt),tt.needsLights=E1(C),tt.lightsStateVersion=Pt,tt.needsLights&&(Ft.ambientLightColor.value=et.state.ambient,Ft.sunLights.value=et.state.sun,Ft.sunLightShadows.value=et.state.sunShadow,Ft.directionalLights.value=et.state.directional,Ft.directionalLightShadows.value=et.state.directionalShadow,Ft.spotLights.value=et.state.spot,Ft.spotLightShadows.value=et.state.spotShadow,Ft.rectAreaLights.value=et.state.rectArea,Ft.ltc_1.value=et.state.rectAreaLTC1,Ft.ltc_2.value=et.state.rectAreaLTC2,Ft.pointLights.value=et.state.point,Ft.pointLightShadows.value=et.state.pointShadow,Ft.hemisphereLights.value=et.state.hemi,Ft.sunShadowMatrix.value=et.state.sunShadowMatrix,Ft.sunShadowCascade.value=et.state.sunShadowCascade,Ft.directionalShadowMatrix.value=et.state.directionalShadowMatrix,Ft.spotLightMatrix.value=et.state.spotLightMatrix,Ft.spotLightMap.value=et.state.spotLightMap,Ft.pointShadowMatrix.value=et.state.pointShadowMatrix),tt.numLightProbeGrids=m0(b.state.lightProbeGridArray),tt.currentProgram=ge,tt.uniformsList=null,ge}function S1(C,X,st,tt,et){let bt=O.get(C),Pt=bt.currentProgram.id+","+tt+","+et,Mt=bt.programVariants.get(Pt);return Mt===void 0?(Mt=ha(C,X,st),bt.programVariants.set(Pt,Mt)):(bt.currentProgram=Mt,bt.uniformsList=null,bt.outputColorSpace=tt,bt.toneMapping=et),Mt}function g0(C){if(C.uniformsList===null){let X=C.currentProgram.getUniforms();C.uniformsList=ko.seqWithValue(X.seq,C.uniforms)}return C.uniformsList}function x0(C,X){let st=O.get(C);st.outputColorSpace=X.outputColorSpace,st.batching=X.batching,st.batchingColor=X.batchingColor,st.instancing=X.instancing,st.instancingColor=X.instancingColor,st.instancingMorph=X.instancingMorph,st.skinning=X.skinning,st.morphTargets=X.morphTargets,st.morphNormals=X.morphNormals,st.morphColors=X.morphColors,st.morphTargetsCount=X.morphTargetsCount,st.numClippingPlanes=X.numClippingPlanes,st.numIntersection=X.numClipIntersection,st.vertexAlphas=X.vertexAlphas,st.vertexTangents=X.vertexTangents,st.toneMapping=X.toneMapping}function w1(C,X,st,tt,et){X.isScene!==!0&&(X=Dn),k.resetTextureUnits();let bt=X.fog,Pt=tt.isMeshStandardMaterial||tt.isMeshLambertMaterial||tt.isMeshPhongMaterial?X.environment:null,Mt=U===null?A.outputColorSpace:U.isXRRenderTarget===!0?U.texture.colorSpace:xe.workingColorSpace,Et=tt.isMeshStandardMaterial||tt.isMeshLambertMaterial&&!tt.envMap||tt.isMeshPhongMaterial&&!tt.envMap,kt=w.get(tt.envMap||Pt,Et),Xt=tt.vertexColors===!0&&!!st.attributes.color&&st.attributes.color.itemSize===4,ge=!!st.attributes.tangent&&(!!tt.normalMap||tt.anisotropy>0),Ft=!!st.morphAttributes.position,ue=!!st.morphAttributes.normal,on=!!st.morphAttributes.color,We=es;tt.toneMapped&&(U===null||U.isXRRenderTarget===!0)&&(We=A.toneMapping);let Ve=st.morphAttributes.position||st.morphAttributes.normal||st.morphAttributes.color,Nn=Ve!==void 0?Ve.length:0,Dt=O.get(tt),Xn=b.state.lights;if(Ne===!0&&(Qt===!0||C!==Q)){let $e=C===Q&&tt.id===q;$.setState(tt,C,$e)}let Ie=!1,Mr=!1;tt.version===Dt.__version?Dt.needsLights&&Dt.lightsStateVersion!==Xn.state.version||et.isBatchedMesh&&Dt.batching===!1||!et.isBatchedMesh&&Dt.batching===!0||et.isBatchedMesh&&Dt.batchingColor===!0&&et._colorsTexture===null||et.isBatchedMesh&&Dt.batchingColor===!1&&et._colorsTexture!==null||et.isInstancedMesh&&Dt.instancing===!1||!et.isInstancedMesh&&Dt.instancing===!0||et.isSkinnedMesh&&Dt.skinning===!1||!et.isSkinnedMesh&&Dt.skinning===!0||et.isInstancedMesh&&Dt.instancingColor===!0&&et.instanceColor===null||et.isInstancedMesh&&Dt.instancingColor===!1&&et.instanceColor!==null||et.isInstancedMesh&&Dt.instancingMorph===!0&&et.morphTexture===null||et.isInstancedMesh&&Dt.instancingMorph===!1&&et.morphTexture!==null||Dt.envMap!==kt||tt.fog===!0&&Dt.fog!==bt||Dt.numClippingPlanes!==void 0&&(Dt.numClippingPlanes!==$.numPlanes||Dt.numIntersection!==$.numIntersection)||Dt.vertexAlphas!==Xt||Dt.vertexTangents!==ge||Dt.morphTargets!==Ft||Dt.morphNormals!==ue||Dt.morphColors!==on||Dt.morphTargetsCount!==Nn||Dt.numLightProbeGrids!==m0(b.state.lightProbeGridArray)?Ie=!0:(Dt.outputColorSpace!==Mt||Dt.toneMapping!==We)&&(Mr=!0):(Ie=!0,Dt.__version=tt.version);let Fn=Dt.currentProgram;(Ie===!0||Mr===!0)&&(Fn=Mr===!0?S1(tt,X,et,Mt,We):ha(tt,X,et),N&&tt.isNodeMaterial&&N.onUpdateProgram(tt,Fn,Dt));let Gl=!1,Xs=!1,Sr=!1,Me=Fn.getUniforms(),An=Dt.uniforms;if(vt.useProgram(Fn.program)&&(Gl=!0,Xs=!0,Sr=!0),tt.id!==q&&(q=tt.id,Xs=!0),Gl||Q!==C){vt.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),Me.setValue(Y,"projectionMatrix",C.projectionMatrix),Me.setValue(Y,"viewMatrix",C.matrixWorldInverse);let xn=Me.map.cameraPosition;xn!==void 0&&xn.setValue(Y,dn.setFromMatrixPosition(C.matrixWorld)),He.logarithmicDepthBuffer&&Me.setValue(Y,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(tt.isMeshPhongMaterial||tt.isMeshToonMaterial||tt.isMeshLambertMaterial||tt.isMeshBasicMaterial||tt.isMeshStandardMaterial||tt.isShaderMaterial)&&Me.setValue(Y,"isOrthographic",C.isOrthographicCamera===!0),Q!==C&&(Q=C,Xs=!0,Sr=!0)}if(Dt.needsLights&&(Xn.state.sunShadowMap.length>0&&Me.setValue(Y,"sunShadowMap",Xn.state.sunShadowMap,k),Xn.state.directionalShadowMap.length>0&&Me.setValue(Y,"directionalShadowMap",Xn.state.directionalShadowMap,k),Xn.state.spotShadowMap.length>0&&Me.setValue(Y,"spotShadowMap",Xn.state.spotShadowMap,k),Xn.state.pointShadowMap.length>0&&Me.setValue(Y,"pointShadowMap",Xn.state.pointShadowMap,k)),et.isSkinnedMesh){Me.setOptional(Y,et,"bindMatrix"),Me.setOptional(Y,et,"bindMatrixInverse");let $e=et.skeleton;$e&&($e.boneTexture===null&&$e.computeBoneTexture(),Me.setValue(Y,"boneTexture",$e.boneTexture,k))}et.isBatchedMesh&&(Me.setOptional(Y,et,"batchingTexture"),Me.setValue(Y,"batchingTexture",et._matricesTexture,k),Me.setOptional(Y,et,"batchingIdTexture"),Me.setValue(Y,"batchingIdTexture",et._indirectTexture,k),Me.setOptional(Y,et,"batchingColorTexture"),et._colorsTexture!==null&&Me.setValue(Y,"batchingColorTexture",et._colorsTexture,k));let Li=st.morphAttributes;if((Li.position!==void 0||Li.normal!==void 0||Li.color!==void 0)&&D.update(et,st,Fn),(Xs||Dt.receiveShadow!==et.receiveShadow)&&(Dt.receiveShadow=et.receiveShadow,Me.setValue(Y,"receiveShadow",et.receiveShadow)),(tt.isMeshStandardMaterial||tt.isMeshLambertMaterial||tt.isMeshPhongMaterial)&&tt.envMap===null&&X.environment!==null&&(An.envMapIntensity.value=X.environmentIntensity),An.dfgLUT!==void 0&&(An.dfgLUT.value=o2()),Xs){if(Me.setValue(Y,"toneMappingExposure",A.toneMappingExposure),Dt.needsLights&&T1(An,Sr),bt&&tt.fog===!0&&j.refreshFogUniforms(An,bt),j.refreshMaterialUniforms(An,tt,St,Nt,b.state.transmissionRenderTarget[C.id]),Dt.needsLights&&Dt.numLightProbeGrids>0){let $e=M,xn=0;for(let qi of b.state.lightProbeGridArray)qi.texture!==null&&($e.textures[xn]=qi.texture,$e.min[xn]=qi.boundingBox.min,$e.max[xn]=qi.boundingBox.max,$e.resolution[xn]=qi.resolution,$e.intensity[xn]=qi.intensity,xn++);for(let qi in $e)$e[qi].length=xn;An.probesSH.value=$e.textures,An.probesMin.value=$e.min,An.probesMax.value=$e.max,An.probesResolution.value=$e.resolution,An.probesIntensity.value=$e.intensity}ko.upload(Y,g0(Dt),An,k)}if(tt.isShaderMaterial&&tt.uniformsNeedUpdate===!0&&(ko.upload(Y,g0(Dt),An,k),tt.uniformsNeedUpdate=!1),tt.isSpriteMaterial&&Me.setValue(Y,"center",et.center),Me.setValue(Y,"modelViewMatrix",et.modelViewMatrix),Me.setValue(Y,"normalMatrix",et.normalMatrix),Me.setValue(Y,"modelMatrix",et.matrixWorld),tt.uniformsGroups!==void 0){let $e=tt.uniformsGroups;for(let xn=0,qi=$e.length;xn<qi;xn++){let _0=$e[xn];yt.update(_0,Fn),yt.bind(_0,Fn)}}return Fn}function T1(C,X){C.ambientLightColor.needsUpdate=X,C.sunLights.needsUpdate=X,C.sunLightShadows.needsUpdate=X,C.directionalLights.needsUpdate=X,C.directionalLightShadows.needsUpdate=X,C.pointLights.needsUpdate=X,C.pointLightShadows.needsUpdate=X,C.spotLights.needsUpdate=X,C.spotLightShadows.needsUpdate=X,C.rectAreaLights.needsUpdate=X,C.hemisphereLights.needsUpdate=X}function E1(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return W},this.getActiveMipmapLevel=function(){return V},this.getRenderTarget=function(){return U},this.setRenderTargetTextures=function(C,X,st){let tt=O.get(C);tt.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,tt.__autoAllocateDepthBuffer===!1&&(tt.__useRenderToTexture=!1),O.get(C.texture).__webglTexture=X,O.get(C.depthTexture).__webglTexture=tt.__autoAllocateDepthBuffer?void 0:st,tt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,X){let st=O.get(C);st.__webglFramebuffer=X,st.__useDefaultFramebuffer=X===void 0},this.setRenderTarget=function(C,X=0,st=0){U=C,W=X,V=st;let tt=null,et=!1,bt=!1;if(C){let Mt=O.get(C);if(Mt.__useDefaultFramebuffer!==void 0){vt.bindFramebuffer(Y.FRAMEBUFFER,Mt.__webglFramebuffer),dt.copy(C.viewport),gt.copy(C.scissor),Lt=C.scissorTest,vt.viewport(dt),vt.scissor(gt),vt.setScissorTest(Lt),q=-1;return}else if(Mt.__webglFramebuffer===void 0)k.setupRenderTarget(C);else if(Mt.__hasExternalTextures)k.rebindTextures(C,O.get(C.texture).__webglTexture,O.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let Xt=C.depthTexture;if(Mt.__boundDepthTexture!==Xt){if(Xt!==null&&O.has(Xt)&&(C.width!==Xt.image.width||C.height!==Xt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");k.setupDepthRenderbuffer(C)}}let Et=C.texture;(Et.isData3DTexture||Et.isDataArrayTexture||Et.isCompressedArrayTexture)&&(bt=!0);let kt=O.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(kt[X])?tt=kt[X][st]:tt=kt[X],et=!0):C.samples>0&&k.useMultisampledRTT(C)===!1?tt=O.get(C).__webglMultisampledFramebuffer:Array.isArray(kt)?tt=kt[st]:tt=kt,dt.copy(C.viewport),gt.copy(C.scissor),Lt=C.scissorTest}else dt.copy(Bt).multiplyScalar(St).round(),gt.copy(he).multiplyScalar(St).round(),Lt=Le;if(st!==0&&(tt=F),vt.bindFramebuffer(Y.FRAMEBUFFER,tt)&&vt.drawBuffers(C,tt),vt.viewport(dt),vt.scissor(gt),vt.setScissorTest(Lt),et){let Mt=O.get(C.texture);Y.framebufferTexture2D(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_CUBE_MAP_POSITIVE_X+X,Mt.__webglTexture,st)}else if(bt){let Mt=X;for(let Et=0;Et<C.textures.length;Et++){let kt=O.get(C.textures[Et]);Y.framebufferTextureLayer(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0+Et,kt.__webglTexture,st,Mt)}}else if(C!==null&&st!==0){let Mt=O.get(C.texture);Y.framebufferTexture2D(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_2D,Mt.__webglTexture,st)}q=-1};function v0(C){let X=O.get(C);return(X.__readFormat!==C.format||X.__readType!==C.type)&&(X.__readFormat=C.format,X.__readType=C.type,X.__formatReadable=He.textureFormatReadable(C.format),X.__typeReadable=He.textureTypeReadable(C.type)),X}this.readRenderTargetPixels=function(C,X,st,tt,et,bt,Pt,Mt=0){if(!(C&&C.isWebGLRenderTarget)){Ht("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Et=O.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Pt!==void 0&&(Et=Et[Pt]),Array.isArray(Et)&&(Et=Et[0]),Et){let kt=vt.getBoundFramebuffer(Y.READ_FRAMEBUFFER);vt.bindFramebuffer(Y.READ_FRAMEBUFFER,Et);try{let Xt=C.textures[Mt],ge=Xt.format,Ft=Xt.type;C.textures.length>1&&Y.readBuffer(Y.COLOR_ATTACHMENT0+Mt);let ue=v0(Xt);if(ue.__formatReadable===!1){Ht("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ue.__typeReadable===!1){Ht("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}X>=0&&X<=C.width-tt&&st>=0&&st<=C.height-et&&Y.readPixels(X,st,tt,et,ht.convert(ge),ht.convert(Ft),bt)}finally{vt.bindFramebuffer(Y.READ_FRAMEBUFFER,kt)}}},this.readRenderTargetPixelsAsync=async function(C,X,st,tt,et,bt,Pt,Mt=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Et=O.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Pt!==void 0&&(Et=Et[Pt]),Array.isArray(Et)&&(Et=Et[0]),Et)if(X>=0&&X<=C.width-tt&&st>=0&&st<=C.height-et){let kt=vt.getBoundFramebuffer(Y.READ_FRAMEBUFFER);vt.bindFramebuffer(Y.READ_FRAMEBUFFER,Et);let Xt=C.textures[Mt],ge=Xt.format,Ft=Xt.type;C.textures.length>1&&Y.readBuffer(Y.COLOR_ATTACHMENT0+Mt);let ue=v0(Xt);if(ue.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ue.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let on=Y.createBuffer();Y.bindBuffer(Y.PIXEL_PACK_BUFFER,on),Y.bufferData(Y.PIXEL_PACK_BUFFER,bt.byteLength,Y.STREAM_READ),Y.readPixels(X,st,tt,et,ht.convert(ge),ht.convert(Ft),0),Y.bindBuffer(Y.PIXEL_PACK_BUFFER,null),vt.bindFramebuffer(Y.READ_FRAMEBUFFER,kt);let We=Y.fenceSync(Y.SYNC_GPU_COMMANDS_COMPLETE,0);return Y.flush(),await Pp(Y,We,4),Y.bindBuffer(Y.PIXEL_PACK_BUFFER,on),Y.getBufferSubData(Y.PIXEL_PACK_BUFFER,0,bt),Y.bindBuffer(Y.PIXEL_PACK_BUFFER,null),Y.deleteBuffer(on),Y.deleteSync(We),bt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,X=null,st=0){let tt=Math.pow(2,-st),et=Math.floor(C.image.width*tt),bt=Math.floor(C.image.height*tt),Pt=X!==null?X.x:0,Mt=X!==null?X.y:0;k.setTexture2D(C,0),vt.activeTexture(Y.TEXTURE0),Y.copyTexSubImage2D(Y.TEXTURE_2D,st,0,0,Pt,Mt,et,bt),vt.unbindTexture()},this.copyTextureToTexture=function(C,X,st=null,tt=null,et=0,bt=0){let Pt,Mt,Et,kt,Xt,ge,Ft,ue,on,We=C.isCompressedTexture?C.mipmaps[bt]:C.image;if(st!==null)Pt=st.max.x-st.min.x,Mt=st.max.y-st.min.y,Et=st.isBox3?st.max.z-st.min.z:1,kt=st.min.x,Xt=st.min.y,ge=st.isBox3?st.min.z:0;else{let Me=Math.pow(2,-et);Pt=Math.floor(C.width*Me),Mt=Math.floor(C.height*Me),C.isDataArrayTexture?Et=We.depth:C.isData3DTexture?Et=Math.floor(We.depth*Me):Et=1,kt=0,Xt=0,ge=0}tt!==null?(Ft=tt.x,ue=tt.y,on=tt.z):(Ft=0,ue=0,on=0);let Ve=ht.convert(X.format),Nn=ht.convert(X.type),Dt;X.isData3DTexture?(k.setTexture3D(X,0),Dt=Y.TEXTURE_3D):X.isDataArrayTexture||X.isCompressedArrayTexture?(k.setTexture2DArray(X,0),Dt=Y.TEXTURE_2D_ARRAY):(k.setTexture2D(X,0),Dt=Y.TEXTURE_2D),vt.activeTexture(Y.TEXTURE0),vt.pixelStorei(Y.UNPACK_FLIP_Y_WEBGL,X.flipY),vt.pixelStorei(Y.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),vt.pixelStorei(Y.UNPACK_ALIGNMENT,X.unpackAlignment);let Xn=vt.getParameter(Y.UNPACK_ROW_LENGTH),Ie=vt.getParameter(Y.UNPACK_IMAGE_HEIGHT),Mr=vt.getParameter(Y.UNPACK_SKIP_PIXELS),Fn=vt.getParameter(Y.UNPACK_SKIP_ROWS),Gl=vt.getParameter(Y.UNPACK_SKIP_IMAGES);vt.pixelStorei(Y.UNPACK_ROW_LENGTH,We.width),vt.pixelStorei(Y.UNPACK_IMAGE_HEIGHT,We.height),vt.pixelStorei(Y.UNPACK_SKIP_PIXELS,kt),vt.pixelStorei(Y.UNPACK_SKIP_ROWS,Xt),vt.pixelStorei(Y.UNPACK_SKIP_IMAGES,ge);let Xs=C.isDataArrayTexture||C.isData3DTexture,Sr=X.isDataArrayTexture||X.isData3DTexture;if(C.isDepthTexture){let Me=O.get(C),An=O.get(X),Li=O.get(Me.__renderTarget),$e=O.get(An.__renderTarget);vt.bindFramebuffer(Y.READ_FRAMEBUFFER,Li.__webglFramebuffer),vt.bindFramebuffer(Y.DRAW_FRAMEBUFFER,$e.__webglFramebuffer);for(let xn=0;xn<Et;xn++)Xs&&(Y.framebufferTextureLayer(Y.READ_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,O.get(C).__webglTexture,et,ge+xn),Y.framebufferTextureLayer(Y.DRAW_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,O.get(X).__webglTexture,bt,on+xn)),Y.blitFramebuffer(kt,Xt,kt+Pt,Xt+Mt,Ft,ue,Ft+Pt,ue+Mt,Y.DEPTH_BUFFER_BIT,Y.NEAREST);vt.bindFramebuffer(Y.READ_FRAMEBUFFER,null),vt.bindFramebuffer(Y.DRAW_FRAMEBUFFER,null)}else if(et!==0||C.isRenderTargetTexture||O.has(C)){let Me=O.get(C),An=O.get(X);vt.bindFramebuffer(Y.READ_FRAMEBUFFER,R),vt.bindFramebuffer(Y.DRAW_FRAMEBUFFER,B);for(let Li=0;Li<Et;Li++)Xs?Y.framebufferTextureLayer(Y.READ_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Me.__webglTexture,et,ge+Li):Y.framebufferTexture2D(Y.READ_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_2D,Me.__webglTexture,et),Sr?Y.framebufferTextureLayer(Y.DRAW_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,An.__webglTexture,bt,on+Li):Y.framebufferTexture2D(Y.DRAW_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_2D,An.__webglTexture,bt),et!==0?Y.blitFramebuffer(kt,Xt,kt+Pt,Xt+Mt,Ft,ue,Ft+Pt,ue+Mt,Y.COLOR_BUFFER_BIT,Y.NEAREST):Sr?Y.copyTexSubImage3D(Dt,bt,Ft,ue,on+Li,kt,Xt,Pt,Mt):Y.copyTexSubImage2D(Dt,bt,Ft,ue,kt,Xt,Pt,Mt);vt.bindFramebuffer(Y.READ_FRAMEBUFFER,null),vt.bindFramebuffer(Y.DRAW_FRAMEBUFFER,null)}else Sr?C.isDataTexture||C.isData3DTexture?Y.texSubImage3D(Dt,bt,Ft,ue,on,Pt,Mt,Et,Ve,Nn,We.data):X.isCompressedArrayTexture?Y.compressedTexSubImage3D(Dt,bt,Ft,ue,on,We.width,We.height,Et,Ve,We.data):Y.texSubImage3D(Dt,bt,Ft,ue,on,Pt,Mt,Et,Ve,Nn,We):C.isDataTexture?Y.texSubImage2D(Y.TEXTURE_2D,bt,Ft,ue,Pt,Mt,Ve,Nn,We.data):C.isCompressedTexture?Y.compressedTexSubImage2D(Y.TEXTURE_2D,bt,Ft,ue,We.width,We.height,Ve,We.data):Y.texSubImage2D(Y.TEXTURE_2D,bt,Ft,ue,Pt,Mt,Ve,Nn,We);vt.pixelStorei(Y.UNPACK_ROW_LENGTH,Xn),vt.pixelStorei(Y.UNPACK_IMAGE_HEIGHT,Ie),vt.pixelStorei(Y.UNPACK_SKIP_PIXELS,Mr),vt.pixelStorei(Y.UNPACK_SKIP_ROWS,Fn),vt.pixelStorei(Y.UNPACK_SKIP_IMAGES,Gl),bt===0&&X.generateMipmaps===!0&&X.mipmapsAutoUpdate===!0&&Y.generateMipmap(Dt),vt.unbindTexture()},this.initRenderTarget=function(C){O.get(C).__webglFramebuffer===void 0&&k.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?k.setTextureCube(C,0):C.isData3DTexture?k.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?k.setTexture2DArray(C,0):k.setTexture2D(C,0),vt.unbindTexture()},this.resetState=function(){W=0,V=0,U=null,vt.reset(),mt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return bi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=xe._getDrawingBufferColorSpace(t),e.unpackColorSpace=xe._getUnpackColorSpace()}};var ye=matchMedia("(prefers-reduced-motion: reduce)").matches,se=(n,t=0,e=1)=>Math.min(e,Math.max(t,n)),Vt=(n,t,e)=>n+(t-n)*e,jt=n=>(n=se(n))*n*(3-2*n),Vn=n=>(n=se(n))*n*n*(n*(n*6-15)+10);var nn=(n,t,e,i)=>n+(t-n)*(1-Math.exp(-e*i)),ef=Number(/^#gently-(\d)$/.exec(location.hash)?.[1]??0);function a2(){ef>=3||(location.replace(`#gently-${ef+1}`),location.reload())}function vm({step:n=()=>{},draw:t=()=>{},resize:e=()=>{},highest:i=2,lowest:s=.6}){let r=Math.max(s,Math.min(devicePixelRatio||1,i)*.6**ef),o=[],a=!1,l,c,u,h=[],d=0,m,x={time:0,paused:!1,seeking:!1,deferPaint:!1,layers:new Set,idle:0,W:innerWidth,H:innerHeight,isTall:innerWidth<innerHeight*.95,touched(){x.idle=0},followAudio(S){c=S,u=void 0},during(S,b=()=>{}){return new Promise(g=>o.push({t:0,seconds:S,fn:b,done:g}))},wait:S=>x.during(S),until(S,b=1/0){return new Promise(g=>o.push({t:0,seconds:b,test:S,done:g}))},async run(S,b=1/30){x.seeking=!0;try{for(let g=0;g<S;g+=b){y(b);for(let T=0;T<6;T++)await null}p(b)}finally{x.seeking=!1}},sharpen(S=2){a=!0,r=S,_()},async start(S){_(),addEventListener("resize",_),document.addEventListener("visibilitychange",()=>{l=void 0}),addEventListener("webglcontextlost",a2,{capture:!0});for(let b of["pointerdown","pointermove","keydown","wheel"])addEventListener(b,g=>(b!=="pointermove"||g.buttons||g.pointerType==="mouse")&&x.touched(),{capture:!0,passive:!0});S&&await f(S),requestAnimationFrame(M)}};function _(){x.W=innerWidth,x.H=innerHeight,x.isTall=innerWidth<innerHeight*.95,x.ratio=r,e({W:x.W,H:x.H,ratio:r}),x.paused&&p(0)}function p(S){if(t(S),!x.isBlind)for(let b of x.layers)b(x)}async function f(S){let{render:b,debug:g}=S;g.checkShaderErrors=!1,S.render=(I,A)=>S.compile(I,A);try{t(0)}finally{S.render=b,S.setRenderTarget(null)}let T=performance.now()+6e3;for(;performance.now()<T&&!S.info.programs.every(I=>I.isReady());)await new Promise(I=>setTimeout(I,30))}function y(S){x.time+=S,x.idle+=S;let b=o;o=[];for(let g of b){if(g.t+=S,g.test){let T=!!g.test();T||g.t>=g.seconds?g.done(T):o.push(g);continue}g.fn(g.seconds>0?se(g.t/g.seconds):1,g.t),g.t>=g.seconds?g.done():o.push(g)}n(S,x.time)}function E(S){if(a||S>.4||(d+=S,h.push(S)<30&&(h.length<9||d<.8)))return;let b=h.sort((g,T)=>g-T)[h.length>>1];h=[],d=0,m&&b>m.usual*.9?(m.isAgain||r<=s?(r=m.ratio,a=!0):(m.isAgain=!0,r=Math.max(s,r*.65)),_()):b>.026&&r>s?(m={ratio:r,usual:b},r=Math.max(s,r*se(Math.sqrt(.018/b),.5,.85)),_()):m=void 0}function M(S){if(x.paused||document.hidden){l=void 0,requestAnimationFrame(M);return}let b=l===void 0?0:(S-l)/1e3,g=c?.state==="running"?Math.round(c.currentTime*c.sampleRate):void 0,I=b>0&&g!==void 0&&u!==void 0?Math.max(0,g-u)/c.sampleRate:Math.max(0,b);u=g,l=S,b>0&&E(b);let A=Math.min(2,I),P=Math.ceil(A/.05)||1;for(let N=0;N<P;N++)y(A/P);x.deferPaint||p(Math.min(.05,I)),requestAnimationFrame(M)}return x}var{abs:Vo,sin:ol,cos:_m,min:ii,max:Ur,floor:Ls}=Math;function Go(n,t){for(let[e,i]of t)n.addColorStop(e,i);return n}function l2(n,t,e,i){let s=t/2,r=e*.94,o=ii(t,e);n.fillStyle=Go(n.createLinearGradient(0,0,0,e),[[0,"#030919"],[.34,"#0a2036"],[.62,"#194155"],[.8,"#517078"],[1,"#f5b879"]]),n.fillRect(0,0,t,e),n.fillStyle=Go(n.createRadialGradient(s,r,0,s,r,Ur(t*.43,e*.8)),[[0,"#fff3ba"],[.13,"#ffbd70df"],[.32,"#ef88585a"],[.58,"#d28a6122"],[1,"#dc734400"]]),n.fillRect(0,0,t,e);for(let a=0;a<140;a++){let l=i(),c=(.32+l*.44-.09*ol(l*3)+(i()-.5)*.11)*t,u=e*(1-l),h=o*(.033+i()*.16);n.fillStyle=Go(n.createRadialGradient(c,u,0,c,u,h),[[0,a%4?"#7eb9fe06":"#c5e0dc0b"],[1,"#7ca6f200"]]),n.fillRect(c-h,u-h,2*h,2*h)}for(let a=0;a<3200;a++){let l=i(),c=a<1900?.32+l*.44-.09*ol(l*3)+(i()+i()+i()-1.5)*.14:i(),u=i()**6*(a<1900?1.1:1.68)*o/640+.66,h=c*t,d=e*(1-l);n.globalAlpha=ii(.9,l*i()*(a<1900?.73:1.25)),n.fillStyle=a%4===1?"#ffe8b7":"#c3e3f7",n.fillRect(h,d,u,u),a>1900&&u>1.8&&i()<.3&&(n.globalAlpha*=.52,n.fillRect(h+u*.5,d-u*1.5,.85,u*4),n.fillRect(h-u*1.5,d+u*.5,u*4,.85))}n.globalAlpha=1}function c2(n,t,e,i){let s=new Float32Array(t+1);function r(a,l,c){if(l-a<2)return;let u=a+l>>1;s[u]=(s[a]+s[l])*.5+(i()-.5)*c,r(a,u,c*.62),r(u,l,c*.62)}let o=0;for(let[a,l]of n){let c=Ls(a*t);s[c]=l,r(o,c,e*Math.sqrt((c-o)/t)),o=c}return s}function h2(n,t,e,i,s){n.beginPath();let r=t+(s()-.5)*i*.074,o=ii(18,3+Ls(i/6));for(let a of[-1,1]){n.moveTo(t,e),n.lineTo(r,e-i);for(let l=1;l<=o;l++){let c=l/o,u=e-i*(1-c),h=t+(1-c)*(r-t),d=i*a*Math.sqrt(c)*(.04+s()*.11);n.lineTo(h+d*.55,u-.31*Vo(d)),n.lineTo(h+d,u+(s()-.2)*Vo(d)*.44),n.lineTo(h+d*.2,u-i*.045)}}n.fill()}function u2(n,t,e,i){let s=ii(t*.74,e),r=[[[0,.31],[.15,.44],[.27,.21],[.34,.26],[.39,.13],[.54,.076],[.65,.26],[.74,.18],[.83,.39],[1,.44]],[[0,.54],[.085,.62],[.155,.39],[.22,.46],[.32,.206],[.42,.106],[.48,.05],[.65,.13],[.765,.4],[.84,.35],[.94,.58],[1,.51]],[[0,.22],[.17,.325],[.28,.14],[.4,.09],[.57,.025],[.69,.13],[.86,.29],[1,.34]],[[0,.39],[.12,.24],[.31,.06],[.5,.017],[.61,.036],[.75,.14],[.91,.24],[1,.2]],[[0,.23],[.16,.094],[.34,.016],[.55,0],[.67,.013],[.85,.082],[1,.24]],[[0,.13],[.1,.063],[.29,-.02],[.69,-.04],[.94,.09],[1,.09]]],o=["#9b7772","#433e56","#253449","#14293a","#0b1c2b","#06101c"];r.forEach((a,l)=>{let c=c2(a,t,[.16,.23,.081,.06,.045,.032][l],i);if(l>=4)for(let h=0;h<=t;h++)c[h]*=ii(1,Ur(0,(Vo(h/t-.5)-.06)*17));n.fillStyle=o[l],n.beginPath(),n.moveTo(0,e);for(let h=0;h<=t;h++)n.lineTo(h,e-c[h]*s);if(n.lineTo(t,e),n.fill(),l<=1)for(let h=1;h<t;h+=2){let d=h<t/2?1:-1,m=c[h]-c[ii(t,Ur(0,h+d*Ls(.047*s)))];if(c[h]<.22)continue;let x=e-c[h]*s,_=s*(.1+Vo(m))*(.19+i()*.82),p=-d*_*(.29+.17*ol(h*65/t));n.fillStyle=m>.028?"#ffb67315":"#160c2912",n.beginPath(),n.moveTo(h,x),n.lineTo(h+d*1.8,x+3),n.lineTo(h+p*.47+d*3,x+_*.3),n.lineTo(h+p,x+_),n.lineTo(h+p*.74,x+_*.38),n.fill()}else for(let h=0;h<t;h+=Ur(1,Ls((.35+i())*s*.0043*(l-1)))){if(c[h]<=.002||Vo(h/t-.5)<.062)continue;let d=l===5?.045+.67*(2*Vo(h/t-.5))**12:.005*(l-1)**2,m=s*d*(.23+i()**2);h2(n,h,e-c[h]*s+m*.19,m,i)}if(l>=4)return;n.fillStyle=Go(n.createLinearGradient(0,e-s*.27,0,e),[[0,"#7594a300"],[.68,"#a8c0b825"],[1,"#d9dcc585"]]),n.fillRect(0,e-s*.27,t,s*.27);let u=ii(t*.39,e*.68)*(1-l*.14);n.fillStyle=Go(n.createRadialGradient(t/2,e,0,t/2,e,u),[[0,"#ffd389b3"],[.54,"#ffa75333"],[1,"#ffad5c00"]]),n.fillRect(t/2-u,e-u,2*u,u)})}function d2(n,t,e){n.width=t,n.height=e;let i=n.getContext("2d",{alpha:!1}),s=35634,r=()=>(s=Math.imul(1664525,s)+1013904223>>>0)/4294967296,o=Ls(e*.599);l2(i,t,o,r),u2(i,t,o,r);let a=document.createElement("canvas"),l=e-o;a.width=t,a.height=l;let c=a.getContext("2d");c.translate(0,l),c.scale(1,-1),c.drawImage(n,0,o-l,t,l,0,0,t,l);let u=Go(i.createLinearGradient(0,o,0,e),[[0,"#0b122633"],[.15,"#06142abc"],[.31,"#040f20e6"],[1,"#010713f3"]]),h=Array.from({length:490},()=>{let d=r()**2,m=r()<.56;return{x:m?t/2+(r()+r()-1)*ii(t,e)*(.045+d*.46):r()*t,v:d,bright:m,phase:r()*6.28,length:ii(t,e)*(.004+d*.11)*r()}});return d=>{let m=ii(t,e);for(let x=0;x<l;){let _=x/l,p=ii(l-x,1+Ls(_*m*.015)),f=_m(x*.41+d*1.8)+ol(x*1.85-d*1.3),y=f*(1+m*_*.021),E=ii(l-p,Ur(0,x+Ls(f*(1+_*m*.009)))),M=1+m*_*.043;i.drawImage(a,0,E,t,p,y-M,o+x,t+M*2,p),x+=p}i.fillStyle=u,i.fillRect(0,o,t,l);for(let{x,v:_,bright:p,phase:f,length:y}of h){let E=p?.045+.8*(1-_)**14:.115;i.globalAlpha=(.4+.36*_m(d*1.7+f))*E,i.fillStyle=p?"#ffdb87":"#78959f",i.fillRect(x+m*.014*ol(d+f),o+l*_,y,1+_*m*.002)}i.globalAlpha=1}}function ym(n){let t=document.createElement("canvas");t.style.cssText="position:absolute;inset:0;width:100%;height:100%;pointer-events:none;",t.setAttribute("aria-hidden","true"),n.append(t);let e=matchMedia("(prefers-reduced-motion: reduce)"),i=0,s=0,r=0,o;function a(h){h-r>=32&&(i+=ii(.05,(h-r)/1e3),r=h,o(i)),s=requestAnimationFrame(a)}function l(){if(!n.isConnected||document.hidden||n.hidden||n.style.opacity==="0")return!1;let h=getComputedStyle(n);return h.opacity!=="0"&&h.display!=="none"&&h.visibility!=="hidden"}function c(){let h=l(),d=document.documentElement.hasAttribute("data-paused");if(h){let m=ii(2,devicePixelRatio,Math.sqrt(18e5/(innerWidth*innerHeight))),x=Ur(1,Ls(innerWidth*m)),_=Ur(4,Ls(innerHeight*m));(!o||t.width!==x||t.height!==_)&&(o=d2(t,x,_),o(i))}!h||d||e.matches?(cancelAnimationFrame(s),s=0):s||(r=performance.now(),s=requestAnimationFrame(a))}let u=new MutationObserver(c);u.observe(n,{attributeFilter:["style","class","hidden"]}),u.observe(document.body,{attributeFilter:["class"]}),u.observe(document.documentElement,{attributeFilter:["data-paused"]}),addEventListener("resize",c),document.addEventListener("visibilitychange",c),e.addEventListener("change",c),c()}var f2="WKWebView API client did not respond to this postMessage",ll,p2=0,al=new Map;function m2(){let n=new Worker("read-asset.js");return n.onmessage=({data:{id:t,bytes:e,type:i,error:s}})=>{let r=al.get(t);r&&(al.delete(t),s?r.reject(new Error(s)):r.resolve(new Response(e,{headers:{"Content-Type":i}})))},n.onerror=n.onmessageerror=()=>{if(n===ll){n.terminate(),ll=void 0;for(let t of al.values())t.reject(new Error("Could not read "+t.file));al.clear()}},n}async function cl(n){if(!/^(?:[\w-]+\/)*[\w-]+\.(?:bin|json|mp3)$/.test(n))throw new Error("Expected a file of this film");if(!ll)try{return await fetch(n)}catch(t){if(!globalThis.ascent||t?.message!==f2)throw t;ll??=m2()}return new Promise((t,e)=>{let i=++p2;ll.postMessage({id:i,file:n}),al.set(i,{file:n,resolve:t,reject:e})})}function bm(){try{let n=navigator.audioSession;if(n)return n.type!=="auto"?!1:(n.type="playback",n.type!=="playback")}catch{return!0}return CSS.supports("-webkit-touch-callout","none")}function Mm(n,t,e){let i,s,r=!1,o=()=>{},a,l=()=>r||document.hidden,c=()=>i&&!i.paused&&i.readyState<2,u=()=>!l()&&n.state==="running"&&c();function h(){u()?a??=setTimeout(()=>{a=void 0,u()&&d()},1e3):(clearTimeout(a),a=void 0),o()}function d(){if(i&&(i.pause(),i.srcObject&&(i.srcObject=null),i=void 0),s){t.disconnect(s);for(let p of s.stream.getTracks())p.stop();s=void 0}t.connect(n.destination),h()}if(e&&n.createMediaStreamDestination)try{i=new Audio,s=t.connect(n.createMediaStreamDestination()),i.srcObject=s.stream;for(let p of["playing","pause","waiting"])i.addEventListener(p,h);i.addEventListener("error",()=>{i&&d()})}catch{d()}else d();function m(p=!1){l()||n.state==="closed"||((p||n.state!=="running")&&n.resume().catch(()=>h()),i?.paused&&(i.play().catch(f=>{!i||l()||(f.name==="NotAllowedError"||f.name==="AbortError"?h():d())}),h()))}function x(){l()?(i?.pause(),n.state!=="closed"&&n.suspend().catch(()=>h())):m(!0),h()}let _=()=>m();for(let p of["pointerdown","pointerup","touchend","keydown","click"])addEventListener(p,f=>_(f),{capture:!0,passive:!0});return n.addEventListener("statechange",()=>h()),document.addEventListener("visibilitychange",x),addEventListener("pageshow",()=>m()),{wake:m,hold(p){r=p,x()},get waiting(){return!l()&&(n.state!=="running"||i?.paused||!!c())},bindControl(p,f){o=p,_=f}}}function Sm(n,t,e){let i=()=>!t.muted&&t.playback.waiting,s=()=>{let a=!t.muted&&!i();n.setAttribute("aria-label",a?e().soundOff:e().soundOn),n.setAttribute("aria-pressed",String(a)),i()?n.dataset.tap=e().tap:delete n.dataset.tap},r=!1;function o(a){let l=a.composedPath().includes(n);(a.type==="pointerdown"||a.type==="keydown")&&(r=!1),!(a.type==="click"&&l)&&i()&&(l&&(r=!0),t.playback.wake())}return n.onclick=()=>{!r&&!i()&&t.toggle(),r=!1,t.muted||t.playback.wake(),s()},t.playback.bindControl(s,o),s}var Gh=[62,69,71,66],x2=[67,69,64,62],qh=[38,45,50,52,54,57,59,62,64,66,69,71,74,76,78,81,83,86,88,90,93],v2={alone:[38,45],night:[38,45,52,57],open:[38,45,50,57,64],warm:[43,50,54,59,66],tense:[37,45,52,55,64],dark:[35,42,47,50,57],lift:[40,47,55,59,66],hope:[33,45,52,59,61,64],home:[38,45,50,54,57,62,69]},Ps=n=>440*2**((n-69)/12),Ct,ul,Em,rf,of,dl,fl,Br,Or=!1,ki,Wh,Am=bm(),nf=new Map,Rm=[],Ti={chord:"alone",loud:0,open:500},sf=new Map,wm,Ke=(n,t)=>{let e=new GainNode(Ct,{gain:n});return t&&e.connect(t),e};function Cm(n){let t=Float32Array.from({length:4097},(r,o)=>{let a=(o/2048-1)*2,l=Math.abs(a);return l<=.596?a:Math.sign(a)*(.596+.081*Math.tanh((l-.596)/.081))}),e=new WaveShaperNode(n,{curve:t,oversample:"2x"}),i=new GainNode(n,{gain:Or?0:1,channelCount:2,channelCountMode:"explicit"}),s=new GainNode(n,{gain:.98});return s.connect(i),i.connect(new GainNode(n,{gain:.5})).connect(e),{master:i,voice:s,output:e}}function _2(){Ct=new AudioContext({latencyHint:"interactive"}),{master:ul,voice:Em,output:rf}=Cm(Ct),Wh=Mm(Ct,rf,Am),of=Ke(.37,ul);let n=new DynamicsCompressorNode(Ct,{threshold:-34,knee:20,ratio:3,attack:.02,release:.5});n.connect(of),dl=Ke(1,n);let t=Math.floor(Ct.sampleRate*4.6),e=Ct.createBuffer(2,t,Ct.sampleRate);Br=Ct.createBuffer(1,Ct.sampleRate*3,Ct.sampleRate);let i=Br.getChannelData(0);for(let o=0;o<i.length;o++)i[o]=Math.random()*2-1;for(let o of[0,1]){let a=e.getChannelData(o),l=0;for(let c=0;c<t;c++){let u=c/Ct.sampleRate;u<.018||(l+=(Math.random()*2-1-l)*(.12+.55*Math.exp(-u*1.5)),a[c]=l*Math.exp(-u*1.35)*(1-c/t))}}let s=new ConvolverNode(Ct,{buffer:e});fl=Ke(1,s),s.connect(Ke(.9,n));for(let o=0;o<7;o++){let a=Ke(0,dl);a.connect(Ke(.6,fl));let l=new BiquadFilterNode(Ct,{type:"lowpass",frequency:500,Q:.3});l.connect(a);let c=[-6,5].map((u,h)=>{let d=new OscillatorNode(Ct,{type:h?"triangle":"sawtooth",frequency:110,detune:u});return d.connect(Ke(h?.9:.42,l)),d.start(),d});Rm.push({loud:a,filter:l,tones:c})}let r=new AudioBufferSourceNode(Ct,{buffer:Br,loop:!0});r.connect(new BiquadFilterNode(Ct,{type:"lowpass",frequency:650,Q:.2})).connect(Ke(.072,ul)),r.start(),Vh(.05)}function Vh(n){if(!Ct)return;let t=Array.isArray(Ti.chord)?Ti.chord:v2[Ti.chord];Rm.forEach((e,i)=>{let s=t[i];if(e.loud.gain.setTargetAtTime(s===void 0?0:Ti.loud*.055/(1+i*.28),Ct.currentTime,n),e.filter.frequency.setTargetAtTime(Ti.open,Ct.currentTime,n),s!==void 0)for(let r of e.tones)r.frequency.setTargetAtTime(Ps(s),Ct.currentTime,.35)})}function y2(n,t){let e=`${n}:${t}`;if(sf.has(e))return sf.get(e);let i=Ct.sampleRate,s=Math.round(i/Ps(n)),r=Ct.createBuffer(1,i*3,i),o=r.getChannelData(0),a=0;for(let l=0;l<s;l++)o[l]=a+=(Math.random()*2-1-a)*(1-t);for(let l=s;l<o.length;l++)o[l]=(o[l-s]*.5+o[l-s+1>=0?l-s+1:0]*.5)*.9965;return sf.set(e,r),r}var Tm={glass:{partials:[[1,.6,3.6],[2.76,.22,2],[5.4,.1,1.1],[8.9,.04,.6]],attack:.004},bell:{partials:[[.5,.26,5.5],[1,.5,4.4],[1.19,.2,3.2],[1.5,.14,2.4],[2,.26,2.4],[2.74,.1,1.4],[4.07,.06,.7]],attack:.003},bowl:{partials:[[1,.6,7],[1.004,.5,7],[2.71,.24,4.5],[5.15,.09,2.2]],attack:.06},gong:{partials:[[.5,.5,6],[1,.42,5],[1.48,.22,3.6],[2.09,.16,2.8],[2.62,.12,2],[3.4,.07,1.4]],attack:.03},wood:{partials:[[1,.7,.55],[3.93,.24,.14],[9.2,.08,.05]],attack:.002},ice:{partials:[[1,.42,1.5],[2.31,.3,.9],[4.17,.18,.5],[7.03,.12,.3]],attack:.002},grain:{partials:[[1,.5,.32],[2.01,.2,.16],[6.3,.18,.02]],attack:.001},piano:{partials:[[1,.6,3.2],[2.001,.28,2.2],[3.004,.13,1.5],[4.01,.08,1],[5.02,.04,.7]],attack:.004},deep:{partials:[[.25,.7,5],[.5,.6,4],[1,.2,2.6],[1.5,.05,1.4]],attack:.02}},b2={organ:{waves:[["sine",.5,.5],["sine",1,.6],["sine",2,.3],["sine",3,.12],["triangle",4,.05]],cut:2600,attack:.09},string:{waves:[["sawtooth",1,.22],["sawtooth",1.003,.2],["sawtooth",.5,.1]],cut:1700,attack:.16,shake:5.2},whistle:{waves:[["sine",2,.5],["triangle",2,.06]],cut:5e3,attack:.07,shake:5.6,air:.05},horn:{waves:[["sawtooth",.5,.28],["sawtooth",.502,.24],["sine",.25,.3]],cut:620,attack:.12}},M2={ah:[[760,1,7],[1180,.5,9],[2800,.22,11]],oo:[[340,1,6],[820,.28,9],[2500,.06,11]]};function hl(n,t,e,i){let s=Ke(t),r=new StereoPannerNode(Ct,{pan:Math.max(-1,Math.min(1,e))});return s.connect(r),r.connect(dl),r.connect(Ke(i,fl)),s}var It={get playback(){return Wh},get usePlayer(){return Am},hold(n){Wh.hold(n)},async shore(n=!1){let t=Ct.currentTime;wm??=cl("shore.mp3").then(c=>c.arrayBuffer()).then(c=>Ct.decodeAudioData(c)).catch(()=>{});let e=await wm,i=n?8:3.8,s=Ct.currentTime-t;if(!e||s>=i-1||!It.isAwake)return;let r=new AudioBufferSourceNode(Ct,{buffer:e}),o=Ke(0,of);r.connect(o);let a=Ct.currentTime,l=t+i;o.gain.linearRampToValueAtTime(.27,a+.45),o.gain.setTargetAtTime(0,Math.max(a+.45,l-1.5),.28),r.start(a,(n?5:0)+s,l-a)},load(n){return nf.has(n)||nf.set(n,cl("sound/"+n+".mp3").then(t=>{if(!t.ok)throw new Error("Missing cue "+n);return t.arrayBuffer()}).then(t=>Ct.decodeAudioData(t))),nf.get(n)},async cue(n,{level:t=1,late:e=0,offset:i=0,duration:s=1/0,fade:r=.04,pan:o=0}={}){let a=Ct.currentTime+e,l=await It.load(n);if(!It.isAwake)return;let c=Math.max(a,Ct.currentTime),u=Math.min(l.duration-i,s)-(c-a);if(u<=0)return;let h=new AudioBufferSourceNode(Ct,{buffer:l}),d=Ke(0,ul);o?h.connect(new StereoPannerNode(Ct,{pan:o})).connect(d):h.connect(d);let m=Math.min(u/2,r);d.gain.setValueAtTime(0,c),d.gain.linearRampToValueAtTime(t,c+Math.min(m,.18)),d.gain.setValueAtTime(t,c+u-m),d.gain.linearRampToValueAtTime(0,c+u),h.start(c,i+c-a,u)},get isAwake(){return!!Ct&&Ct.state==="running"},get inside(){return Ct?{audio:Ct,out:Em,mix:rf,dry:dl,hall:fl,noise:Br,gain:Ke}:void 0},get muted(){return Or},review(){if(!ki){let n=new AudioContext({latencyHint:"interactive"});ki={context:n,...Cm(n)},ki.output.connect(n.destination)}return{...ki,ready:ki.context.resume()}},finishReview(){ki&&ki.context.close(),ki=void 0},toggle(){return Or=!Or,ul?.gain.setTargetAtTime(Or?0:1,Ct.currentTime,.08),ki&&ki.master.gain.setTargetAtTime(Or?0:1,ki.context.currentTime,.02),!Or},mood(n,{loud:t=.5,open:e=700,seconds:i=1.6}={}){Ti={chord:n,loud:t,open:e},Vh(i)},hush(n=.25){Ti={...Ti,open:Math.min(Ti.open,440)},Vh(n)},rest(){Ti={...Ti,open:Math.min(Ti.open,510)},Vh(2.5)},note(n,t,{loud:e=.3,pan:i=0,late:s=0,long:r=1.2,wet:o=.5,mouth:a="ah"}={}){if(!Ct||Ct.state!=="running")return;let l=Ct.currentTime+s;if(n in Tm){let{partials:c,attack:u}=Tm[n],h=hl(l,e,i,o);for(let[d,m,x]of c){let _=Ps(t)*d;if(_>15e3)continue;let p=new OscillatorNode(Ct,{frequency:_}),f=Ke(0,h),y=x*Math.min(1.4,(440/Ps(t))**.35);f.gain.setValueAtTime(0,l),f.gain.linearRampToValueAtTime(m,l+u),f.gain.exponentialRampToValueAtTime(1e-4,l+u+y),p.connect(f),p.start(l),p.stop(l+u+y+.05)}}else if(n==="pluck"||n==="paper"){let c=hl(l,e*1.5,i,o),u=new AudioBufferSourceNode(Ct,{buffer:y2(t,n==="paper"?.82:.45)});u.connect(c),u.start(l)}else{let c=n==="voice",{waves:u,cut:h,attack:d,shake:m,air:x}=c?{waves:[["sawtooth",1,.5],["sawtooth",1.004,.35]],cut:6e3,attack:.14,shake:5}:b2[n],_=hl(l,e*(c?1.4:1),i,o),p=Ke(0);p.gain.setValueAtTime(0,l),p.gain.linearRampToValueAtTime(1,l+d),p.gain.setValueAtTime(1,l+Math.max(d,r-.1)),p.gain.setTargetAtTime(0,l+Math.max(d,r-.1),.18);let f=new BiquadFilterNode(Ct,{type:"lowpass",frequency:h,Q:.4});if(c)for(let[E,M,S]of M2[a])f.connect(new BiquadFilterNode(Ct,{type:"bandpass",frequency:E,Q:S})).connect(Ke(M,p));else f.connect(p);p.connect(_);let y=l+r+1.4;for(let[E,M,S]of u){let b=new OscillatorNode(Ct,{type:E,frequency:Ps(t)*M});if(b.connect(Ke(S,f)),m){let g=new OscillatorNode(Ct,{frequency:m}),T=Ke(0,b.detune);T.gain.setValueAtTime(0,l),T.gain.linearRampToValueAtTime(c?22:12,l+Math.min(.7,r)),g.connect(T),g.start(l),g.stop(y)}b.start(l),b.stop(y)}if(x){let E=new AudioBufferSourceNode(Ct,{buffer:Br,loop:!0});E.connect(new BiquadFilterNode(Ct,{type:"bandpass",frequency:Ps(t)*2,Q:4})).connect(Ke(x,p)),E.start(l),E.stop(y)}}},theme(n,{beat:t=.62,loud:e=.34,answer:i=!0,up:s=0,late:r=0,pan:o=0,wet:a=.7}={}){let l=i?[...Gh,...x2]:Gh,c=l.map((u,h)=>h*t+(h>=4?t*.5:0));return l.forEach((u,h)=>It.note(n,u+s,{loud:e,pan:o,wet:a,late:r+c[h],long:h%4===3?t*2.2:t*1.05})),r+c.at(-1)+t*2.5},air({from:n=800,to:t=n,seconds:e=.5,loud:i=.2,pan:s=0,late:r=0,q:o=.8,attack:a=.02,type:l="bandpass",wet:c=.35}={}){if(!Ct||Ct.state!=="running")return;let u=Ct.currentTime+r,h=Ke(0,hl(u,1,s,c));h.gain.setValueAtTime(1e-4,u),h.gain.exponentialRampToValueAtTime(i,u+a),h.gain.exponentialRampToValueAtTime(1e-4,u+a+e);let d=new BiquadFilterNode(Ct,{type:l,frequency:n,Q:o});d.frequency.setValueAtTime(n,u),d.frequency.exponentialRampToValueAtTime(t,u+a+e);let m=new AudioBufferSourceNode(Ct,{buffer:Br,loop:!0});m.connect(d).connect(h),m.start(u,Math.random()*2),m.stop(u+a+e+.1)},thump({note:n=38,loud:t=.8,seconds:e=1.4,late:i=0}={}){if(!Ct||Ct.state!=="running")return;let s=Ct.currentTime+i,r=Ke(0,hl(s,ye?t*.5:t,0,.3)),o=new OscillatorNode(Ct,{frequency:Ps(n)*2.4});o.frequency.setValueAtTime(Ps(n)*2.4,s),o.frequency.exponentialRampToValueAtTime(Ps(n),s+.09),r.gain.setValueAtTime(1,s),r.gain.exponentialRampToValueAtTime(1e-4,s+e),o.connect(r),o.start(s),o.stop(s+e)},bed({frequency:n=500,loud:t=0,q:e=.5,type:i="lowpass",breath:s=0,wet:r=.15,pan:o=0}={}){let a={frequency:n,loud:t,pan:o},l,c=()=>{if(l||!Ct)return;let u=new StereoPannerNode(Ct,{pan:o});u.connect(dl),u.connect(Ke(r,fl));let h=Ke(0,u),d=new BiquadFilterNode(Ct,{type:i,frequency:n,Q:e}),m=new AudioBufferSourceNode(Ct,{buffer:Br,loop:!0});if(m.connect(d).connect(h),m.start(0,Math.random()*2),s){let x=new OscillatorNode(Ct,{frequency:s}),_=Ke(1,u);h.disconnect(),h.connect(_),x.connect(Ke(.45,_.gain)),x.start()}l={level:h,filter:d,side:u}};return{set(u,h=.15){a={...a,...u},c(),l&&(l.level.gain.setTargetAtTime(a.loud,Ct.currentTime,h),l.filter.frequency.setTargetAtTime(a.frequency,Ct.currentTime,h),l.side.pan.setTargetAtTime(a.pan,Ct.currentTime,h))}}}};_2();Wh.wake();var Wo=Object.assign(document.createElement("div"),{id:"together-night"}),Xh=Object.assign(document.createElement("img"),{id:"together-star",src:"star.webp",alt:"",draggable:!1});document.body.append(Wo,Xh);ym(Wo);var os=()=>({x:innerWidth/2,y:innerHeight*.42,size:Math.min(innerWidth,innerHeight)*.3}),lf=document.querySelector("#together-wait");function S2(){let n=lf;lf=null,n&&(n.style.opacity=0,setTimeout(()=>n.remove(),500))}var Ds={...os(),light:0,turn:0};function hr(n){Ds={...Ds,...n},Xh.style.transform=`translate(${Ds.x}px, ${Ds.y}px) rotate(${Ds.turn}rad) scale(${Math.max(1e-4,Ds.size/86)})`,Xh.style.opacity=Ds.light,Xh.style.visibility=Ds.light>.003?"visible":"hidden",lf&&Ds.light>.97&&S2()}hr({});var Im=(n,t,e,i)=>{let s=Math.sin(e*Math.PI)*i;return{x:Vt(n.x,t.x,e)+s*(t.y-n.y)*.35,y:Vt(n.y,t.y,e)-s*Math.abs(t.x-n.x)*.35,size:n.size*(t.size/n.size)**e}};async function Lm(n,{to:t=os,hold:e=1,seconds:i=1.7,bend:s=.6,stays:r=!1}={}){It.shore(),performance.now()>3500&&(e*=.3);let o=()=>typeof t=="function"?t():t;await n.during(.5,a=>hr({...os(),light:a,turn:0,size:os().size*Vt(.86,1,Vn(a))})),await n.during(e,a=>hr({...os(),light:1,size:os().size*(1+Math.sin(a*Math.PI)*(ye?0:.05))})),await n.during(ye?.9:i,a=>{let l=Vn(a);hr({...Im(os(),o(),ye?a<.5?0:1:l,s),light:ye?Math.abs(a*2-1):1,turn:ye?0:l*Math.PI*.5}),Wo.style.opacity=1-Vn(se((a-.25)/.75))}),Wo.style.opacity=0,r||await n.during(.5,a=>hr({...o(),light:1-a}))}async function Pm(n,{from:t=os,seconds:e=2.2,bend:i=-.5}={}){It.shore(!0);let s=typeof t=="function"?t():t;await n.during(.6,r=>hr({...s,light:Vn(r),turn:0})),await n.during(ye?1:e,r=>{let o=Vn(r);hr({...Im(s,os(),ye?r<.5?0:1:o,i),light:ye?Math.abs(r*2-1):1,turn:ye?0:o*Math.PI*.5}),Wo.style.opacity=Vn(se(r/.8))}),hr({...os(),light:1,turn:0}),Wo.style.opacity=1}var w2={de:{read:"Zum Film",pause:"Pausieren",resume:"Weiter",close:"Zur\xFCck zum Film",notes:"Zum Film",transcript:"Wort f\xFCr Wort",listen:"Noch einmal h\xF6ren",stop:"Anhalten",detail:"Genauer betrachtet",tryIt:"Zum Weiterdenken",sources:"Quellen",unavailable:"Der Ton ist gerade nicht verf\xFCgbar.",muted:"Der Film ist stummgeschaltet.",cc:"Untertitel",more:"Hinter den Bildern"},en:{read:"About the film",pause:"Pause",resume:"Resume",close:"Back to the film",notes:"About the film",transcript:"Transcript",listen:"Listen again",stop:"Stop",detail:"A closer look",tryIt:"Something to consider",sources:"Sources",unavailable:"Audio is unavailable right now.",muted:"Sound is turned off.",cc:"Subtitles",more:"Behind the pictures"}},T2={pause:"M9 5v14m6-14v14",play:"M7 4.5 19 12 7 19.5z",read:"M12 7C9 5 5 5 2 5v13c3 0 7 0 10 2 3-2 7-2 10-2V5c-3 0-7 0-10 2v13",back:"M5 5l14 14M5 19 19 5",stop:"M6 6h12v12H6z",cc:"M4 5h16q2 0 2 2v10q0 2-2 2H4q-2 0-2-2V7q0-2 2-2M6 11h3m4 0h5M6 15h6m4 0h2"};function tn(n,t,e=""){let i=document.createElement(n);return i.className=e,t&&(i.textContent=t),i}function qo(n,t){let e=tn("button");return e.type="button",e.id="together-"+n,e.onclick=t,e}function kr(n,t,e){n.title=e,n.setAttribute("aria-label",e),n.innerHTML=`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${T2[t]}"/></svg>`}function Dm(n,t,e,i,s){let r=typeof $t>"u"?null:$t,o={};if(!r)return o;let a=tn("div");a.id="together-tools";let l=tn("dialog");l.id="together-reader";let c=qo("pause",()=>{T=!T,F()}),u=qo("captions",()=>{let U=document.documentElement.toggleAttribute("data-no-captions");u.setAttribute("aria-pressed",String(!U))});u.setAttribute("aria-pressed","true");let h=qo("read",()=>{I="notes",l.showModal(),F(),V(),d.focus({preventScroll:!0})}),d=qo("return",()=>l.close()),m=qo("notes",()=>W("notes")),x=qo("transcript",()=>W("transcript")),_=tn("div","","reader-tabs"),p=tn("article"),f=tn("header"),y=tn("div","","reader-cover"),E=tn("h2"),M=tn("p"),S=tn("span");S.setAttribute("role","status");let b=new Image;b.alt="",b.loading="lazy",b.src="preview.webp",y.append(b,M,E),_.append(m,x),f.append(_,d);let g=tn("section");g.append(f,S,p),l.append(y,g),a.append(u,h,c),document.body.append(a,l);let T=!1,I,A,P,N;function F(){N=w2[e.language];let U=T||l.open;n.paused!==U&&(n.paused=U,document.documentElement.toggleAttribute("data-paused",U),t.hold(U)),kr(c,T?"play":"pause",T?N.resume:N.pause),kr(u,"cc",N.cc),kr(h,"read",N.read),kr(d,"back",N.close),l.open&&l.setAttribute("aria-label",e.of("title")),m.textContent=N.notes,x.textContent=N.transcript}function R(){A&&(A.source?.stop(),A.player?.pause(),A=void 0,P.setAttribute("aria-pressed","false"),kr(P.firstElementChild,"play",N.listen))}async function B(U,q){let Q=A&&P===U;if(R(),Q||(S.textContent=t.muted?N.muted:"",t.muted))return;P=U;let dt=A={};U.setAttribute("aria-pressed","true"),kr(U.firstElementChild,"stop",N.stop);try{if(t.usePlayer){let Nt=dt.player=new Audio(`voice/${e.language}/${q}.mp3`);Nt.volume=.98,Nt.onended=()=>A===dt&&R(),await Nt.play();return}let{context:gt,voice:Lt,ready:K}=t.review(),[ft]=await Promise.all([s(e.language,q),K]);if(A!==dt)return;if(!ft)throw new Error("Missing speech");let xt=dt.source=new AudioBufferSourceNode(gt,{buffer:ft});xt.connect(Lt),xt.onended=()=>A===dt&&R(),xt.start()}catch{if(A!==dt)return;R(),S.textContent=N.unavailable}}function W(U){I!==U&&(I=U,V())}function V(){R(),S.textContent="";let{question:U,simple:q,detail:Q,tryIt:dt}=r[e.language];M.textContent=e.of("title"),E.textContent=U;let gt=I==="notes";if(m.setAttribute("aria-pressed",String(gt)),x.setAttribute("aria-pressed",String(!gt)),p.replaceChildren(),g.scrollTop=l.scrollTop=0,gt){p.append(tn("p",q,"reader-intro")),p.append(tn("h3",N.detail),tn("p",Q));for(let[K,ft]of r[e.language].evidence??[])p.append(tn("h3",K),tn("p",ft));p.append(tn("h3",N.tryIt),tn("p",dt));let Lt=tn("div","","reader-links");for(let[K,ft]of r.sources){let xt=tn("a",K+" \u2197");xt.href=ft,xt.rel="noopener noreferrer",Lt.append(xt)}p.append(tn("h3",N.sources),Lt);return}for(let Lt of Object.keys(i[e.language])){let K=tn("button");K.type="button",K.dataset.line=Lt,Lt===o.current&&K.setAttribute("aria-current","true"),K.setAttribute("aria-pressed","false");let ft=tn("span");kr(ft,"play",N.listen),K.append(ft,tn("span",e.printed(Lt))),K.onclick=()=>B(K,Lt),p.append(K)}p.querySelector("[aria-current]")?.scrollIntoView({block:"center"})}return l.onclose=()=>{R(),t.finishReview(),F()},l.addEventListener("keydown",U=>{U.stopPropagation(),U.key==="Escape"&&(U.preventDefault(),l.close())}),a.addEventListener("keydown",U=>U.stopPropagation()),document.addEventListener("keydown",U=>{U.code!=="Space"||U.repeat||document.querySelector("dialog[open]")||U.target.closest("button, a, input, textarea, [contenteditable]")||(U.preventDefault(),c.click())}),document.addEventListener("visibilitychange",()=>document.hidden&&R()),e.onChange(()=>{F(),l.open&&V()}),F(),o}var E2=new Map(Object.entries({neunzehnhundertneunundzwanzig:"1929",neunzehnhundertdreiunddrei\u00DFig:"1933",zweitausenddrei:"2003",zweitausendneun:"2009",zweitausenddreizehn:"2013",zweitausendneunzehn:"2019",zweitausendvierundzwanzig:"2024",zweitausendf\u00FCnfundzwanzig:"2025",zweitausendeinhundertvierzig:"2140",f\u00FCnfzehn:"15",sechzehn:"16",achtzehn:"18",neunzehn:"19",zwanzig:"20",einundzwanzig:"21",vierundzwanzig:"24",f\u00FCnfundzwanzig:"25",drei\u00DFig:"30",f\u00FCnfunddrei\u00DFig:"35",sechsunddrei\u00DFig:"36",neununddrei\u00DFig:"39",vierzig:"40",f\u00FCnfundvierzig:"45",f\u00FCnfzig:"50",sechzig:"60",vierundsechzig:"64",f\u00FCnfundsiebzig:"75",achtundsiebzig:"78",f\u00FCnfundneunzig:"95",hundert:"100",hundertzehn:"110",hundertf\u00FCnfundzwanzig:"125",hundertf\u00FCnfzig:"150",zweihundert:"200",tausend:"1.000",dreitausend:"3.000",sechstausendachthundert:"6.800",zehntausend:"10.000",vierundachtzigtausend:"84.000",zweihundertzehntausend:"210.000"})),A2={de:{"m zwei":"M2","f\xFCnfzehn euro zwanzig":"15,20 Euro"},en:{"m two":"M2","fifteen euros twenty":"15.20 euros","the fourth of october":"4 October","nineteen twenty-nine":"1929","nineteen thirty-three":"1933","two thousand and three":"2003","two thousand and nine":"2009","twenty thirteen":"2013","twenty nineteen":"2019","twenty twenty-four":"2024","twenty twenty-five":"2025","twenty-one forty":"2140","a hundred":"100","a hundred and ten":"110","a hundred and twenty-five":"125","a hundred and fifty":"150","two hundred":"200","a thousand":"1,000","three thousand":"3,000","six thousand eight hundred":"6,800","ten thousand":"10,000","eighty-four thousand":"84,000","two hundred and ten thousand":"210,000",fifteen:"15",sixteen:"16",eighteen:"18",nineteen:"19",twenty:"20","twenty-one":"21","twenty-four":"24","twenty-five":"25","thirty-five":"35","thirty-six":"36","thirty-nine":"39",forty:"40","forty-five":"45",fifty:"50",sixty:"60","sixty-four":"64","seventy-five":"75","seventy-eight":"78","ninety-five":"95"}};function cf(n,t,e=[]){let i=n.match(/\S+/gu),s=[],r=[],o=i.map(a=>a.toLowerCase().replace(/[^\p{L}-]+$/u,""));for(let a=0;a<i.length;){let l=1,c=i[a];for(let u=Math.min(5,i.length-a);u>0;u--){if(u>1&&i.slice(a,a+u-1).some(p=>/[,.?!]$/.test(p)))continue;let h=o.slice(a,a+u).join(" "),d=A2[t],m=Object.hasOwn(d,h)?d[h]:t==="de"?E2.get(h):null;if(!m)continue;l=u;let x=a+l-1,_=i[x].slice(o[x].length);c=m+(m==="4 October"&&_===","?"":_);break}s.push(c);for(let u=0;u<c.split(" ").length;u++)r.push(e[a+u]);a+=l}return{text:s.join(" "),timing:r}}var Nm=(n,t)=>cf(n,t).text;var Fm=typeof Jt>"u"?{}:Jt;function Um(n,t,e){return Array.from(n.matchAll(/\S+/gu),(i,s)=>({word:i[0],index:i.index,at:e?.[s]!=null?e[s]/100:t*i.index/n.length}))}function Om(n,t,e,i,s){let r=typeof s=="number"?s:n.indexOf(s);if(!(r>=0))throw new Error("Missing speech cue in "+t+"/"+e+" \xB7 "+s);return r>=n.length?i:Um(n,i,Fm[t]?.[e]).findLast(o=>o.index<=r)?.at??0}var R2=/[.!?…][’”»"]?$/u,C2=new Set("alle als am an auch auf aus bei beide beim bis das dass dem den denn der die diese diesem diesen dieser dieses durch ein eine einem einen einer eines f\xFCr ihr ihre ihren ihrem im in jede jedem jeden jeder kein keine keinem keinen mit nach nur ohne seit seine seinen seinem um und unter vom von vor wenn wie wo zu zum zur \xFCber dein deine deinen deinem a about after an and are as at because before between by can could each every for from has her his if into is it\u2019s its must of on one only or our that\u2019s the their these this than to was were what when which who why with without would your".split(" ")),I2=/^(?:euro|euros|cents?|sats?|satoshis?|bitcoin|jahre[n]?|tage[n]?|minuten|monate[n]?|prozent|millionen|münzen|stunden|punkte?|years?|days?|minutes?|hours?|percent|million|coins?|thousand|hundred|blocks?|blöcken?|sekunden|seconds?)[,.?!]?$/iu,L2=/^(?:\d+(?:[.,]\d+)*|one|two|three|four|five|six|seven|eight|nine|ten|half|ein[es]?|zwei|drei|vier|fünf|sechs|sieben|acht|neun|zehn|zwölf)$/iu;function P2(n,t){return C2.has(n.toLowerCase())||L2.test(n)&&I2.test(t)||n==="United"&&t.startsWith("States")||n==="checking"&&t.startsWith("accounts")||n==="eigenen,"&&t==="abgeschirmten"||/^(?:Dezember|December|October|Oktober)$/u.test(n)&&/^\d/.test(t)||n==="more"&&t.startsWith("point")||/^(?:lässt|lassen|ließen|lohnt|kann|hat)$/iu.test(n)&&t==="sich"}var D2=/^(und|and|or|but|aber|denn|als|oder|wo|mit|where|when|that|wenn|weil|bis|dass|ob|wie|how|so|sondern)$/iu;function N2(n,t,e,i=t){let s=Um(n,t,e),r=s.length;if(!r)return[];let o=[];o[r]=[{at:i,score:0}];for(let c=r-1;c>=0;c--){let u=s[c],d=(c?[-.36,-.22,-.08,.04,.16,.28,.4].map(x=>u.at+x):[0]).map(x=>({at:x,score:1/0})),m=0;for(let x=c+1;x<=r;x++){let _=s[x],p=s[x-1].word,f=_?.index??n.length,y=f-u.index-+!!_;if(x>c+1&&y>65)break;let E=!_||R2.test(p),S=(E?0:P2(p,_.word)?24:/[,–—:;]$/u.test(p)||D2.test(_.word)?2:7)+2.4+((y-41)/21)**2+.065*Math.max(0,y-54)**2+m*(E?2:11);E&&m++;for(let b of d)for(let g of o[x]){let T=g.at-b.at;if(T<.3||g.score===1/0)continue;let I=y/T,A=S+g.score+29*Math.max(0,1.65-T)**2+1.9*Math.max(0,T-4.7)**2+1.6*Math.max(0,I-17.4)**2+8*Math.max(0,I-19.5)**2+(c?42*(b.at-u.at+.08)**2:0);A<b.score&&Object.assign(b,{score:A,end:f,j:x,next:g})}}o[c]=d}let a=[],l=o[0][0];for(let c=0;c<r;){if(!l?.next)return[{at:0,text:n}];a.push({at:l.at,text:n.slice(s[c].index,l.end)}),c=l.j,l=l.next}return a}function Bm(n,t,e,i,s,r=i){let o=Fm[t]?.[e],a=!r||r===i?o:o?.map(c=>c*i/r),l=cf(n,t,a);return N2(l.text,i,l.timing,s)}function km(n,t,e,i){let s=new Map,r=t.inside.audio;n.followAudio(r);let o,a,l=()=>o&&!n.seeking&&t.isAwake&&r.currentTime<a,c,u=0,h=(y,E)=>{let M=`voice/${y}/${E}.mp3`;return s.has(M)||s.set(M,(async()=>{let S=await cl(M);if(!S.ok)throw new Error(`${M} is missing`);return t.inside.audio.decodeAudioData(await S.arrayBuffer())})().catch(S=>console.warn(S.message))),s.get(M)},d=Dm(n,t,e,i,h),m=y=>{let E=Object.keys(i[e.language]),M=Math.max(0,E.indexOf(y));for(let S of E.slice(M,M+3))h(e.language,S)};m();for(let y of Kt)t.load(y);let x=()=>{o?.stop(),o=void 0};async function _(y){let E=++u;x();let M=n.time,S=await h(e.language,y);if(E!==u||!S||n.seeking)return;let{audio:b,out:g}=t.inside;t.isAwake||await n.until(()=>E!==u||t.isAwake,S.duration);let T=n.time-M;E!==u||T>=S.duration||!t.isAwake||(o=new AudioBufferSourceNode(b,{buffer:S}),o.connect(g),o.start(0,T),a=b.currentTime+S.duration-T)}let p=Object.assign(document.createElement("ol"),{id:"together-steps",hidden:!0});document.body.append(p);function f(y,E){c={keys:y,now:E},p.hidden=!1,p.replaceChildren(...y.map((M,S)=>{let b=Object.assign(document.createElement("li"),{textContent:e.of(M)});return b.dataset.order=String(S+1).padStart(2,"0"),S+1===E?b.setAttribute("aria-current","step"):S+1<E&&(b.className="done"),b})),requestAnimationFrame(()=>p.classList.add("shown"))}return e.onChange(()=>{m(d.current),c&&f(c.keys,c.now)}),document.getElementById("together-line").classList.add("told"),{ready:(...y)=>y.forEach(E=>{h(e.language,E)}),at(y,E){return Om(e.of(y),e.language,y,i[e.language][y],E)},async tell(y,{at:E,rest:M=.25,fill:S,isShown:b=!0}={}){l()&&await n.until(()=>!l());let g=i[e.language]?.[y];if(!g)throw new Error(`Nobody has spoken the line ${y}`);d.current=y,m(y),_(y),await(b?e.say(y,{seconds:g+M,at:E,fill:S,spokenFor:g,times:i}):n.wait(g+M))},steps:f,noSteps(){c=void 0,p.classList.remove("shown")},stop(){u++,x()}}}var zm={en:{soundOn:"Turn the sound on",soundOff:"Turn the sound off",tap:"Tap for sound",truth:"What was real",again:"Once more",back:"Close"},de:{soundOn:"Ton anschalten",soundOff:"Ton ausschalten",tap:"Tippen f\xFCr Ton",truth:"Was echt war",again:"Noch einmal",back:"Schlie\xDFen"}},ur=(n,t,e={})=>Object.assign(document.createElement(n),{id:t,...e});function Hm(n,t,e,i=()=>{}){let s=ur("p","together-line");s.setAttribute("aria-live","polite");let r=ur("button","together-sound",{type:"button",innerHTML:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.5v5h3.5L12 18V6L7.5 9.5z"/><g class="waves"><path d="M15.2 9.2a4 4 0 0 1 0 5.6"/><path d="M17.8 6.8a7.4 7.4 0 0 1 0 10.4"/></g><path class="off" d="m15.5 9.8 4.4 4.4m0-4.4-4.4 4.4"/></svg>'});document.body.append(s,r);let o="en",a={...zm.en,...e.en},l,c=0,u=0,h=0,d,m=[],x=0,_=[],p=0,f=Sm(r,t,()=>a);function y(b){for(h=b;m[x+1]?.at<=b;)s.children[x].hidden=!0,s.children[++x].hidden=!1}function E(b,g){let T=typeof a[b]=="function"?a[b](g):a[b];return s.dataset.key=b,s.toggleAttribute("data-voiced",!!c),m=c?Bm(T,o,b,c,u,d?.[o]?.[b]):[],x=0,m.length>1?s.replaceChildren(...m.map((I,A)=>ur("span","",{textContent:I.text,hidden:A>0}))):s.textContent=m[0]?.text??T,T}function M(b){let g=o,[T]=b.map(I=>I.slice(0,2).toLowerCase()).filter(I=>e[I]);if(o=T??"en",a={...zm[o],...e[o]},document.documentElement.lang=o,document.title=a.title??"",l&&(E(l,S.fill),y(h)),f(),i(o,a),o!==g)for(let I of _)I(o)}let S={onChange:b=>_.push(b),fill:{},get language(){return o},of:b=>a[b],printed:b=>Nm(a[b],o),async say(b,{seconds:g,at:T="low",fill:I={},spokenFor:A=0,times:P}={}){let N=++p;if(!A&&s.classList.contains("shown")&&(s.classList.remove("shown"),await n.wait(.7),N!==p))return;if(!(b in a))throw new Error(`No line is called ${b}`);l=b,S.fill=I,c=A,d=P,u=Math.min(A+.75,(g??A)+.34),h=0;let F=E(b,I);s.dataset.at=T,s.classList.add("shown");let R=g??Math.max(3.2,1.6+F.length*.062);R!==1/0&&(await n.during(R,(B,W)=>{N===p&&y(W)}),N===p&&(u<=R?(s.classList.remove("shown"),await n.wait(.6)):await n.during(.6,(B,W)=>{N===p&&(W+R<u?y(W+R):s.classList.remove("shown"))})))},hush(){p++,s.classList.remove("shown")},async end({from:b,again:g=()=>location.reload()}={}){S.hush(),t.rest?.(),await Pm(n,{from:b});let T=ur("div","together-end"),I=ur("button","together-ask",{type:"button",textContent:a.truth}),A=ur("button","together-again",{type:"button",textContent:a.again,hidden:!0}),P=ur("dialog","together-truth"),N=ur("button","together-back",{type:"button",textContent:a.back}),F=Object.assign(document.createElement("h2"),{textContent:a.truth,tabIndex:-1});function R(){I.textContent=F.textContent=a.truth,A.textContent=a.again,N.textContent=a.back,P.replaceChildren(F,...a.truth_.map(W=>Object.assign(document.createElement("p"),{textContent:W})),N),P.setAttribute("aria-label",a.truth)}R(),S.onChange(R),T.append(I,A),document.body.append(T,P),requestAnimationFrame(()=>T.classList.add("shown"));let B=!0;I.onclick=()=>{B=!1,P.showModal(),F.focus({preventScroll:!0}),P.scrollTop=0},N.onclick=()=>P.close(),P.oncancel=W=>W.stopPropagation(),P.addEventListener("keydown",W=>W.key==="Escape"&&(W.preventDefault(),P.close())),P.onclose=()=>B=!0,A.onclick=g,await n.wait(6.5),await n.until(()=>B),S.isOver=!0,globalThis.ascent?.finished().catch(W=>console.warn(W.message)),A.hidden=!1}};for(let b of Object.values(e))b.truth_??=b.truth,delete b.truth;return globalThis.ascent?ascent.onLanguages(M):M(navigator.languages),S}var F2=It.bed({frequency:2400,loud:0,q:.3,breath:.09,wet:.1}),U2=It.bed({frequency:210,loud:0,q:.7,breath:.06,wet:.3}),O2=It.bed({frequency:420,loud:0,q:.4,breath:.13,wet:.2}),an=n=>se(n*2-1,-.9,.9),Vm=0,Gm=-1,Ee={weather(n,t,e=.12){let i=se(Math.abs(n))**.5,s=Math.round(i*40)+Math.round(t*40)*100+(It.isAwake?1e6:0);s!==Gm&&(Gm=s,F2.set({frequency:Vt(190,2900,i),loud:t*Vt(.031,.021,i)},e),U2.set({loud:.045+.031*t,frequency:Vt(90,230,i)},e),O2.set({loud:.035+.02*i,frequency:Vt(120,460,i)},e))},step(n,t,e){e-Vm<.045||(Vm=e,It.note("grain",qh[qh.length-1-Math.round(se(t)*11)],{loud:.05+Math.random()*.05,pan:an(n),wet:.7}),It.air({from:5200-t*2600,to:2400,seconds:.03,loud:.05,pan:an(n),q:3,attack:.002}))},thunder(n,t=0,e=1){ye&&(n*=.5),e>.5&&(It.air({from:2600,to:240,seconds:.55,loud:.5*n,late:t,q:.4,attack:.004,wet:.7}),It.air({from:900,to:130,seconds:.9,loud:.45*n,late:t+.09,q:.5,attack:.01,wet:.7}),It.thump({note:26,loud:.9*n,seconds:2.2,late:t}),It.thump({note:31,loud:.5*n,seconds:1.4,late:t+.31}));for(let i=0,s=t+.05;i<11;i++,s+=.22+Math.random()*.4)It.air({from:60+Math.random()*120,to:42,seconds:.7+Math.random()*1.4,loud:n*1.3*.86**i*(.5+Math.random()*.6),late:s,q:.6,type:"lowpass",attack:.09,wet:.5,pan:Math.random()*1.2-.6})},rise(n=1.4,t=.16){It.air({from:160,to:5200,seconds:n,loud:t,attack:n*.7,q:1.4,wet:.6})},rewind(){It.air({from:4200,to:180,seconds:1.3,loud:.13,attack:.5,q:2.2,wet:.6}),[81,78,74,69,66].forEach((n,t)=>It.note("glass",n,{loud:.05,late:t*.16,wet:.9}))},hop(n,t){It.note("pluck",[62,64,66,69,71,74,76,78,81][n%9],{loud:.13,pan:an(t),wet:.6}),It.note("wood",50+n%3*2,{loud:.2,pan:an(t),late:.05,wet:.3})},back(n,t){It.note("pluck",[78,74,71,69,66,64,62][n%7],{loud:.08,pan:an(t),wet:.8})},paper(n){It.air({from:3600,to:1500,seconds:.16,loud:.12,pan:an(n),q:1.2,attack:.02}),It.air({from:2200,to:4200,seconds:.1,loud:.06,late:.12,pan:an(n),q:1.6,attack:.02})},scratch(n){It.air({from:4300+n%3*500,to:3e3,seconds:.07,loud:.05,q:4,attack:.01,pan:(n%5-2)*.1})},stamp(){It.note("wood",45,{loud:.6}),It.thump({note:36,loud:.45,seconds:.5})},no(n){It.note("wood",40,{loud:.4,pan:an(n)}),It.note("gong",49,{loud:.14,pan:an(n)})},coin(n,t,e=0){It.note("ice",86+n*2%7,{loud:.13,pan:an(t),late:e,wet:.35}),It.note("grain",93,{loud:.1,pan:an(t),late:e+.01,wet:.2})},snap(n){It.note("wood",57,{loud:.35,pan:an(n)}),It.note("ice",74,{loud:.16,pan:an(n),late:.03,wet:.2})},click(n){It.note("wood",64,{loud:.4,pan:an(n)}),It.note("ice",81,{loud:.2,pan:an(n),late:.05,wet:.3}),It.note("wood",48,{loud:.28,pan:an(n),late:.18})},rattle(n){for(let t=0;t<5;t++)It.note("wood",52+t%2*3,{loud:.22,pan:an(n),late:t*.085})},word(n){[74,78,81].forEach((t,e)=>It.note("glass",t,{loud:.09,pan:an(n),late:e*.07,wet:.8}))},right(n,t){let e=Gh[n%4];It.note("string",e,{loud:.32,pan:an(t)*.6,long:.7,wet:.8}),It.note("pluck",e+12,{loud:.22,pan:an(t),wet:.7})},paid(n,t,e=.12){let i=qh[5+Math.round(se(n)*13)];It.note("pluck",i,{loud:e,pan:an(t),wet:.55}),Math.random()<.25&&It.note("string",i-12,{loud:e*.7,pan:an(t),long:.7,wet:.8})}};function B2(n){return n instanceof Uint8Array||ArrayBuffer.isView(n)&&n.constructor.name==="Uint8Array"}function hf(n,t,e=""){let i=B2(n),s=n?.length,r=t!==void 0;if(!i||r&&s!==t){let o=e&&`"${e}" `,a=r?` of length ${t}`:"",l=i?`length=${s}`:`type=${typeof n}`;throw new Error(o+"expected Uint8Array"+a+", got "+l)}return n}function uf(n,t=!0){if(n.destroyed)throw new Error("Hash instance has been destroyed");if(t&&n.finished)throw new Error("Hash#digest() has already been called")}function Wm(n,t){hf(n,void 0,"digestInto() output");let e=t.outputLen;if(n.length<e)throw new Error('"digestInto() output" expected to be of length >='+e)}function pl(...n){for(let t=0;t<n.length;t++)n[t].fill(0)}function Yh(n){return new DataView(n.buffer,n.byteOffset,n.byteLength)}function zi(n,t){return n<<32-t|n>>>t}function qm(n,t={}){let e=(s,r)=>n(r).update(s).digest(),i=n(void 0);return e.outputLen=i.outputLen,e.blockLen=i.blockLen,e.create=s=>n(s),Object.assign(e,t),Object.freeze(e)}var Xm=n=>({oid:Uint8Array.from([6,9,96,134,72,1,101,3,4,2,n])});function Ym(n,t,e){return n&t^~n&e}function Zm(n,t,e){return n&t^n&e^t&e}var Zh=class{blockLen;outputLen;padOffset;isLE;buffer;view;finished=!1;length=0;pos=0;destroyed=!1;constructor(t,e,i,s){this.blockLen=t,this.outputLen=e,this.padOffset=i,this.isLE=s,this.buffer=new Uint8Array(t),this.view=Yh(this.buffer)}update(t){uf(this),hf(t);let{view:e,buffer:i,blockLen:s}=this,r=t.length;for(let o=0;o<r;){let a=Math.min(s-this.pos,r-o);if(a===s){let l=Yh(t);for(;s<=r-o;o+=s)this.process(l,o);continue}i.set(t.subarray(o,o+a),this.pos),this.pos+=a,o+=a,this.pos===s&&(this.process(e,0),this.pos=0)}return this.length+=t.length,this.roundClean(),this}digestInto(t){uf(this),Wm(t,this),this.finished=!0;let{buffer:e,view:i,blockLen:s,isLE:r}=this,{pos:o}=this;e[o++]=128,pl(this.buffer.subarray(o)),this.padOffset>s-o&&(this.process(i,0),o=0);for(let h=o;h<s;h++)e[h]=0;i.setBigUint64(s-8,BigInt(this.length*8),r),this.process(i,0);let a=Yh(t),l=this.outputLen;if(l%4)throw new Error("_sha2: outputLen must be aligned to 32bit");let c=l/4,u=this.get();if(c>u.length)throw new Error("_sha2: outputLen bigger than state");for(let h=0;h<c;h++)a.setUint32(4*h,u[h],r)}digest(){let{buffer:t,outputLen:e}=this;this.digestInto(t);let i=t.slice(0,e);return this.destroy(),i}_cloneInto(t){t||=new this.constructor,t.set(...this.get());let{blockLen:e,buffer:i,length:s,finished:r,destroyed:o,pos:a}=this;return t.destroyed=o,t.finished=r,t.length=s,t.pos=a,s%e&&t.buffer.set(i),t}clone(){return this._cloneInto()}},Ns=Uint32Array.from([1779033703,3144134277,1013904242,2773480762,1359893119,2600822924,528734635,1541459225]);var k2=Uint32Array.from([1116352408,1899447441,3049323471,3921009573,961987163,1508970993,2453635748,2870763221,3624381080,310598401,607225278,1426881987,1925078388,2162078206,2614888103,3248222580,3835390401,4022224774,264347078,604807628,770255983,1249150122,1555081692,1996064986,2554220882,2821834349,2952996808,3210313671,3336571891,3584528711,113926993,338241895,666307205,773529912,1294757372,1396182291,1695183700,1986661051,2177026350,2456956037,2730485921,2820302411,3259730800,3345764771,3516065817,3600352804,4094571909,275423344,430227734,506948616,659060556,883997877,958139571,1322822218,1537002063,1747873779,1955562222,2024104815,2227730452,2361852424,2428436474,2756734187,3204031479,3329325298]),dr=new Uint32Array(64),df=class extends Zh{constructor(t){super(64,t,8,!1)}get(){let{A:t,B:e,C:i,D:s,E:r,F:o,G:a,H:l}=this;return[t,e,i,s,r,o,a,l]}set(t,e,i,s,r,o,a,l){this.A=t|0,this.B=e|0,this.C=i|0,this.D=s|0,this.E=r|0,this.F=o|0,this.G=a|0,this.H=l|0}process(t,e){for(let h=0;h<16;h++,e+=4)dr[h]=t.getUint32(e,!1);for(let h=16;h<64;h++){let d=dr[h-15],m=dr[h-2],x=zi(d,7)^zi(d,18)^d>>>3,_=zi(m,17)^zi(m,19)^m>>>10;dr[h]=_+dr[h-7]+x+dr[h-16]|0}let{A:i,B:s,C:r,D:o,E:a,F:l,G:c,H:u}=this;for(let h=0;h<64;h++){let d=zi(a,6)^zi(a,11)^zi(a,25),m=u+d+Ym(a,l,c)+k2[h]+dr[h]|0,_=(zi(i,2)^zi(i,13)^zi(i,22))+Zm(i,s,r)|0;u=c,c=l,l=a,a=o+m|0,o=r,r=s,s=i,i=m+_|0}i=i+this.A|0,s=s+this.B|0,r=r+this.C|0,o=o+this.D|0,a=a+this.E|0,l=l+this.F|0,c=c+this.G|0,u=u+this.H|0,this.set(i,s,r,o,a,l,c,u)}roundClean(){pl(dr)}destroy(){this.set(0,0,0,0,0,0,0,0),pl(this.buffer)}},ff=class extends df{A=Ns[0]|0;B=Ns[1]|0;C=Ns[2]|0;D=Ns[3]|0;E=Ns[4]|0;F=Ns[5]|0;G=Ns[6]|0;H=Ns[7]|0;constructor(){super(32)}};var ml=qm(()=>new ff,Xm(1));var z2=document.querySelector("#papers"),$h=new Set,Jh=Object.assign(document.createElement("canvas"),{width:290,height:290});function $m(n){let t=Jh.getContext("2d"),[e,i,s]=[25,10,20],r=[0,1,2].flatMap(l=>[...ml(Uint8Array.of(l,...n))]);t.fillStyle="#fbf4e4",t.fillRect(0,0,290,290),t.fillStyle="#15172a";let o=(l,c,u=1,h=u)=>t.fillRect(s+l*i,s+c*i,u*i,h*i),a=(l,c)=>l<8&&c<8||l>e-9&&c<8||l<8&&c>e-9;for(let l=0;l<e*e;l++){let[c,u]=[l%e,Math.floor(l/e)];!a(c,u)&&r[(l>>3)%r.length]>>(l&7)&1&&o(c,u)}for(let[l,c]of[[0,0],[e-7,0],[0,e-7]])o(l,c,7),t.fillStyle="#fbf4e4",o(l+1,c+1,5),t.fillStyle="#15172a",o(l+2,c+2,3)}var pf=Object.assign(document.createElement("canvas"),{width:256,height:256});function Jm(n){let t=pf.getContext("2d"),e=5+n[0]%4,[i,s]=[["#3b2a86","#e8663c"],["#8c1f3f","#2f7f8f"],["#17577a","#e0912c"],["#26603f","#b8417c"]][n[1]%4],[r,o]=[22+n[2]%12,.35+n[3]/255*.4];t.fillStyle="#fbf1da",t.fillRect(0,0,256,256),t.translate(128,128);for(let a=0;a<e;a++)t.rotate(Math.PI*2/e),t.fillStyle=i,t.beginPath(),t.moveTo(0,-16),t.bezierCurveTo(r*1.6,-100*o,r,-98,0,-106),t.bezierCurveTo(-r,-98,-r*1.6,-100*o,0,-16),t.fill();t.fillStyle="#fbf1da",t.beginPath(),t.arc(0,0,38,0,7),t.fill(),t.fillStyle=s,t.beginPath(),t.arc(0,0,27,0,7),t.fill(),t.setTransform(1,0,0,1,0,0)}var Pn=(n,t,e="")=>Object.assign(document.createElement(n),{className:t,textContent:e});function zr(n,t,{text:e,build:i,lean:s=0,late:r=0}={}){let o=Pn("div",`paper ${n}`),a=Pn("div","in");a.style.setProperty("--lean",`${s}deg`),o.append(a);let l={box:o,inner:a,at:t,filled:[],isName:n==="name"},c=(u,h)=>(l.filled.push(()=>u.textContent=h()),u.textContent=h(),u);return e&&c(a,e),i?.(a,c),z2.append(o),$h.add(l),setTimeout(()=>o.classList.add("shown"),30+r*1e3),l}function mi(...n){for(let t of n)!t||t.isGone||(t.isGone=!0,t.box.classList.remove("shown"),setTimeout(()=>(t.box.remove(),$h.delete(t)),500))}function Km(){for(let n of $h)for(let t of n.filled)t()}function jm(n,t,e){for(let{box:i,at:s,isName:r}of $h){let{x:o,y:a,k:l=1}=s();i.style.visibility=o<-30||o>n+30||r&&a>e?"hidden":"";let c=i.offsetWidth*l/2+6,u=c*2>n?n/2:se(o,c,n-c);i.style.transform=`translate(${u.toFixed(1)}px, ${se(a,6,t).toFixed(1)}px) scale(${l.toFixed(3)}) translate(-50%, -50%)`}}function mf(n,t,{isLater:e=!1}={}){let i=[],s=zr(e?"page later":"page",n,{lean:-1.5,build(r,o){o(r.appendChild(Pn("b","")),()=>t.of(e?"book":"page"));let a=r.appendChild(Pn("p","clock"));a.innerHTML='<svg viewBox="-12 -12 24 24" aria-hidden="true"><circle r="10"/><path class="hand" d="M0 0V-7.5"/><path d="M0 0V-4.5" transform="rotate(130)"/></svg>',o(a.appendChild(Pn("span","")),()=>t.of("minutes"));let l=r.appendChild(Pn("div","rows"));for(let c=0;c<72;c++)i.push(l.appendChild(Pn("i","")));o(r.appendChild(Pn("strong","full")),()=>t.of("full"))}});return s.fillUp=r=>{i.forEach((o,a)=>o.classList.toggle("on",a<r*i.length)),s.box.classList.toggle("isFull",r>=1)},s}function Qm(n,t,e){let i=zr("card",n,{lean:-1.5,build(s,r){r(s.appendChild(Pn("small","")),()=>t.of("secret")),r(s.appendChild(Pn("b","")),e)}});return i.show=s=>i.box.classList.toggle("shown",s),i.brief=()=>i.box.classList.add("brief"),i}function tg(n,t){let e="scans",i=zr("phone",n,{lean:2,build(s,r){let o=s.appendChild(Pn("div","screen")),a=o.appendChild(Pn("div","frame"));a.appendChild(Object.assign(document.createElement("canvas"),{width:290,height:290})).getContext("2d").drawImage(Jh,0,0),a.append(Pn("i","beam"));let c=o.appendChild(Pn("div","dots"));for(let u=0;u<3;u++)c.append(Pn("i",""));o.appendChild(Pn("div","tick")).innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 12.5 4.6 4.6L19 7.4"/></svg>',r(o.appendChild(Pn("p","")),()=>t.of({scans:"scan",waits:"wait",done:"done"}[e]))}});return i.show=s=>{i.box.dataset.is=e=s;for(let r of i.filled)r()},i.show("scans"),i}var Kh=()=>crypto.getRandomValues(new Uint8Array(32)),jh=n=>ml(n),H2=(n,t)=>ml(n).every((e,i)=>e===t[i]),Xo=class{constructor(t,e,i){this.channels=e.map(([s,r],o)=>{let a=2e8*(.6+i()),l=a*(.25+i()*.5);return{id:o,a:s,b:r,money:{[s]:Math.round(l),[r]:Math.round(a-l)}}}),this.at=Array.from({length:t},()=>[]);for(let s of this.channels)for(let r of[s.a,s.b])this.at[r].push(s);this.fee=Array.from({length:t},()=>({base:1e3,part:20+Math.round(i()*180)})),this.dark=new Set}between(t,e){return this.at[t].find(i=>i.a===e||i.b===e)}neighbours(t){return this.at[t].map(e=>e.a===t?e.b:e.a).filter(e=>!this.dark.has(e))}toll(t,e){return this.fee[t].base+Math.ceil(e*this.fee[t].part/1e6)}search(t,e,i,{avoid:s=new Set,dear:r=()=>0}={}){let o=new Map([[e,{cost:0,amount:i,next:void 0}]]),a=new Set([e]),l=[];for(;a.size>0;){let u;for(let d of a)(u===void 0||o.get(d).cost<o.get(u).cost)&&(u=d);if(a.delete(u),l.push(u),u===t)break;let h=o.get(u);for(let d of this.at[u]){let m=d.a===u?d.b:d.a;if(this.dark.has(m)||s.has(m)||d.money[m]<h.amount)continue;let x=m===t?0:this.toll(m,h.amount),_=h.cost+x+400+r(m,u);o.has(m)&&o.get(m).cost<=_||(o.set(m,{cost:_,amount:h.amount+x,next:u,channel:d,moves:h.amount}),a.add(m))}}if(!o.has(t))return{steps:void 0,seen:l};let c=[];for(let u=t;u!==e;){let{next:h,channel:d,moves:m}=o.get(u);c.push({from:u,to:h,channel:d,amount:m}),u=h}return{steps:this.withDeadlines(c),seen:l}}withDeadlines(t){return t.map((e,i)=>({...e,until:40*(t.length-i)}))}along(t,e){let i=[],s=e;for(let r=t.length-1;r>0;r--)i.unshift({from:t[r-1],to:t[r],channel:this.between(t[r-1],t[r]),amount:s}),r>1&&(s+=this.toll(t[r-1],s));return this.withDeadlines(i)}lock(t,e){return t.channel.money[t.from]<t.amount?!1:(t.channel.money[t.from]-=t.amount,t.box={lock:e,state:"shut"},!0)}open(t,e){return t.box?.state!=="shut"||!H2(e,t.box.lock)?!1:(t.box.state="open",t.channel.money[t.to]+=t.amount,!0)}giveBack(t){return t.box?.state!=="shut"?!1:(t.box.state="returned",t.channel.money[t.from]+=t.amount,!0)}owns(t){return this.at[t].reduce((e,{money:i})=>e+i[t],0)}get all(){return this.channels.reduce((t,{money:e,a:i,b:s})=>t+e[i]+e[s],0)}};var gf=5,V2=[[0,1],[1,2],[2,3],[0,3]],eg=[9,7,10,2],G2=12,ng=n=>[n.channel.money[n.from],n.channel.money[n.to]];function xf(){let n=new Xo(4,V2,()=>.5);for(let{id:c,a:u,b:h,money:d}of n.channels)d[u]=eg[c],d[h]=G2-eg[c];for(let c of n.fee)Object.assign(c,{base:1,part:0});let t=Kh(),e=jh(t),{steps:i}=n.search(0,3,gf),s=n.between(0,3),r=[s.money[0],s.money[3]],o=i.map(ng),a=[0,1,2,3].map(c=>n.owns(c));function l(){return{before:o,after:i.map(ng),delta:a.map((c,u)=>n.owns(u)-c),fees:i.slice(1).map((c,u)=>i[u].amount-c.amount),amounts:i.map(({amount:c})=>c),channel:r}}return{hands:n,deal:{word:t,lock:e,steps:i},receipt:l,channel:r}}function Yo(n=3711){return()=>{n|=0,n=n+1831565813|0;let t=Math.imul(n^n>>>15,1|n);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}var Zo=Math.PI*2;function gi(n,t){for(let[e,i]of t)n.addColorStop(e,i);return n}function Ae(n,t,e,i=1,s=!1){n.beginPath();for(let r=0;r<t.length;r+=2)r?n.lineTo(t[r],t[r+1]):n.moveTo(t[r],t[r+1]);s?(n.closePath(),n.fillStyle=e,n.fill()):(n.lineWidth=i,n.strokeStyle=e,n.stroke())}var Mn=(n,t,e)=>Ae(n,t,e,0,!0);function hn(n,t,e,i,s,r,o=0){n.beginPath(),n.ellipse(t,e,i,s,o,0,Zo),n.fillStyle=r,n.fill()}function Fs(n,t,e,i,s,r="transparent",o=i){n.save(),n.translate(t,e),n.scale(1,o/i),n.fillStyle=gi(n.createRadialGradient(0,0,0,0,0,i),[[0,s],[1,r]]),n.fillRect(-i,-i,2*i,2*i),n.restore()}function Qh(n,t,e,i,s="#ffda88"){n.save(),n.translate(t,e),n.scale(i,i),n.fillStyle=s,n.beginPath(),n.moveTo(0,-1.32);for(let r=0;r<4;r++)n.quadraticCurveTo(.06,-.07,r%2?1.32:1,0),n.rotate(Math.PI/2);n.fill(),n.restore()}function tu(n,t,e,i=.06){let r=document.createElement("canvas");r.width=r.height=173;let o=r.getContext("2d"),a=o.createImageData(173,173),l=Yo(794);for(let c=0;c<a.data.length;c+=4)a.data[c]=a.data[c+1]=a.data[c+2]=l()<.5?255:0,a.data[c+3]=255*l()*i;o.putImageData(a,0,0),n.fillStyle=n.createPattern(r,"repeat"),n.fillRect(0,0,t,e)}function vf(n,t,e,i=0){let s=document.createElement("canvas");s.setAttribute("aria-hidden","true"),s.className="together-print",s.dataset.print=t,s.style.opacity=i;let r=s.getContext("2d"),o=new Map,a=n.time,l,c,u,h,d;function m(){l=Math.min(n.W,n.H)/800,c=n.W/l,u=n.H/l,h=l*Math.min(n.ratio??1,2,Math.sqrt(27e5/(n.W*n.H)));let f=Math.round(c*h),y=Math.round(u*h);(s.width!==f||s.height!==y)&&(s.width=f,s.height=y,o.clear())}function x(f,y,E=0,M=1){let S=Math.min(h*M,Math.sqrt(42e5/(c*u)));if(!o.has(f)){let g=document.createElement("canvas");g.width=Math.ceil((c+2*E)*S),g.height=Math.ceil((u+2*E)*S);let T=g.getContext("2d");T.lineJoin=T.lineCap="round",T.setTransform(S,0,0,S,E*S,E*S),y(T),o.set(f,g)}let b=o.get(f);r.drawImage(b,-E,-E,b.width/S,b.height/S)}function _(){m();let f=n.time-a;d===f&&o.size&&n.paused||(d=f,r.save(),r.setTransform(h,0,0,h,0,0),r.clearRect(0,0,c+1,u+1),r.lineJoin=r.lineCap="round",e({c:r,w:c,h:u,t:f,cache:x,unit:l,tall:c<.95*u}),r.restore())}m(),document.body.append(s),n.layers.add(_);let p={paint:_,get size(){return{w:c,h:u,unit:l}},opacity(f){s.style.opacity=se(f)},fade(f,y=.8){let E=Number(s.style.opacity);return n.during(y,M=>p.opacity(Vt(E,f,jt(M))))},remove(){n.layers.delete(_),s.remove(),s.width=s.height=1,o.clear()}};return p}var W2="Fraunces",Hr="Plex Sans";function si(n,t,e,i,s,r,o=800,a=W2,l="center",c=510){n.fillStyle=r,n.textAlign=l,n.textBaseline="middle",n.font=c+" "+s+'px "'+a+'", sans-serif',n.fillText(t,e,i,o)}function ig(n,t,e,i,s,r,o,a,l=2){n.strokeStyle=a,n.lineWidth=l,n.beginPath(),n.moveTo(t,e),n.quadraticCurveTo(i,s,r,o),n.stroke()}function sg(n,t,e){return(i,s=[],r=.8)=>{let o=e.language==="de",a=s.map(([u,h])=>t.at(i,o?u:h)),l=n.time;return{done:t.tell(i,{rest:r}),times:a,until(u,h=0){return n.wait(Math.max(0,l+a[u]-h-n.time))}}}}var{sin:KA,cos:jA,abs:QA,min:tR,max:eR,floor:nR,pow:iR,PI:sR}=Math;function rg(n,t,e,i,s,r,o){let a=(o()-.5)*.13;n.save(),n.translate(t,e),n.rotate(a),n.scale(i/100,i/100),Mn(n,[-1.6,2,0,-102,1.8,2],s);for(let l=0;l<11;l++)for(let c of[-1,1]){let u=-103+l*7.1+o()*2,h=(4+1.28*l)*(.72+o()*.46)*c,d=u+12+o()*8;Mn(n,[0,u,h*.62,d-3,h,d,h*.72,d+1,h*1.15,d+4,h*.65,d+3,h*.78,d+6,0,d+1],s),r&&o()>.46&&Mn(n,[0,u,h*.65,d-3,h,d,h*.56,d-.7],r)}n.restore()}function og(n,t,e,i,s,r,o=!1){n.save(),n.translate(t,e),n.scale(i/108,i/108),Mn(n,[-73,1,-32,-6,74,-9,88,-3,5,6],"#23394b"),Mn(n,[-80,2,-13,-3,84,-7,68,3,-31,11],"#bcd2d3");let a=s?"#ffd689":"#9bc5cb";Mn(n,[-52,-63,23,-72,72,-58,72,-7,18,0,-52,-5],"#392f37"),Mn(n,[-52,-60,-16,-99,22,-58,22,0,-52,-4],"#775044"),Mn(n,[-52,-13,22,-8,72,-13,72,-6,22,1,-52,-3],"#2a2731");for(let c=-53;c<-12;c+=5)Ae(n,[-51,c-2,22,c+2,71,c-4],"#11142780",1.1),Ae(n,[-50,c-3,21,c+1],"#ffd59b3b",.55);let l=(c,u,h,d,m=!0)=>{n.fillStyle="#201e2b",n.fillRect(c-2.3,u-2.4,h+4.6,d+5),n.fillStyle=gi(n.createLinearGradient(c,u,c,u+d),[[0,a],[1,s?"#ff8c35":"#64878f"]]),n.fillRect(c,u,h,d),m&&(Ae(n,[c+h/2,u,c+h/2,u+d],"#412632",.92),Ae(n,[c,u+d*.46,c+h,u+d*.46],"#412632",1.2)),Ae(n,[c-3,u+d+2,c+h+3,u+d+2],"#bcd2cf",1.2),s&&Fs(n,c+h*.5,u+d*.45,d*1.6,"#ffb13b71","#ff8b1800")};l(-25,-69,13,13),l(-43,-37,18,15),l(-12,-38,17,33,!1),l(32,-40,10,16),l(55,-41,9,15),Mn(n,[-72,-51,-17,-112,38,-111,85,-61,31,-52,-17,-99,-61,-47],"#152538"),Mn(n,[-73,-53,-18,-113,36,-113,85,-64,34,-57,-17,-106],"#87aebc"),Mn(n,[-72,-54,-18,-115,36,-115,40,-110,-18,-108],"#f7e1be");for(let c=0;c<25;c++){let u=r();Ae(n,[-17+50*u,-111,35+48*u,-57-7*u],r()<.5?"#47657d52":"#e6eee453",r()*1.6)}if(Mn(n,[26,-91,26,-127,37,-126,37,-92],"#413640"),Ae(n,[24,-127,39,-127],"#92adba",3),Ae(n,[-54,-4,21,0,73,-8],"#dbe6dd",2),o){Ae(n,[-43,-53,-78,-53,-78,-49],"#181c27",2.4),Ae(n,[-53,-44,-62,-53],"#181c27",2),Ae(n,[-63,-51,-63,-44,-74,-44,-74,-51],"#8f603c",1.6),hn(n,-68,-36,12.5,12.5,"#312432"),hn(n,-68,-36,11.6,11.6,"#e29c57"),hn(n,-68,-36,10.7,10.7,"#56332d"),hn(n,-68,-36,8.5,4.7,"#ffda8b",-.5);for(let c=-1;c<=1;c++)Ae(n,[-70+c*3,-39.5-c*1.5,-68+c*3,-36-c*1.5],"#9d502a",1.15);for(let c=0;c<7;c++){let u=-47+c*4;Mn(n,[u,-43,u+4,-43,u+3,-37,u-1,-37],c%2?"#aa4633":"#fad59e"),hn(n,u+1,-37,2,1.6,c%2?"#8f3c2b":"#efb97e")}for(let c=0;c<3;c++)hn(n,-40+c*5,-24,3.2,2,"#89421f",-.2);Ae(n,[-12,-17,5,-17,5,-5,-12,-5,-12,-17],"#593832",1.2),Ae(n,[-11,-16,4,-16,4,-6,-11,-6,-11,-16],"#864d31",1.1),n.fillStyle="#794237",n.fillRect(-10.5,-15.6,14.5,9.2),Ae(n,[-7,-37,-7,-18],"#694332",1.2),Ae(n,[-1,-37,-1,-18],"#694332",1.2),Ae(n,[-12,-29,5,-29],"#694332",1.2),hn(n,-10,-19,1,1,"#972f18");for(let c=0;c<5;c++)Ae(n,[21+c,-10+c*2,70,-16+c*2],"#513e3b",1.1)}s&&(Mn(n,[-13,-4,5,-4,-26,11,-78,13],"#ffca7048"),Fs(n,-10,-5,79,"#ffbf5d7c","#ff842300",21)),n.restore()}var{sin:Vr,cos:_f}=Math;function q2(n,t){let e=Yo(7401+t*17),i=.96+e()*.06,s=new Path2D;for(let r=0;r<=138;r++){let o=r/138*Zo,a=.99+Vr(o*3)*.025+_f(o*8)*.011+e()*.009;s.lineTo(204*a*_f(o),135*a*Vr(o)*i)}s.closePath(),n.save(),n.shadowBlur=20,n.shadowColor="#1a0909bf",n.shadowOffsetY=16,n.fillStyle="#512015",n.fill(s),n.restore(),n.save(),n.clip(s),n.fillStyle=gi(n.createRadialGradient(-52,-64,18,5,0,164),[[0,"#ffe1a0"],[.31,"#eeb467"],[.56,"#d6893d"],[.81,"#b35926"],[1,"#632a1b"]]),n.fillRect(-220,-145,440,290);for(let r=0;r<570;r++){let o=e()*413-206,a=e()*280-140,l=2.2+e()**2*18;hn(n,o,a,l,l*.69,e()<.5?"#74341711":"#ffeab413",e()-.5)}for(let r=0;r<9800;r++){let o=e()*411-206,a=e()*280-140,l=.21+e()**3*1.65,c=e()+.22*Vr(o*.06+a*.033)-.12*a/140;hn(n,o,a,l,l*.84,c>.68?"#fff0c27d":c>.33?"#ffcd8654":"#5c251431")}for(let[r,o]of[-98,0,99].entries()){n.save(),n.translate(o,r===1?-5:-1),n.rotate(.45+t*.013+.092*r),n.scale(1,r===1?1:.79);let a=new Path2D;a.moveTo(6,-105),a.bezierCurveTo(-40,-57,-38,63,10,102);for(let l=0;l<45;l++){let c=l/44;a.lineTo(7+7*Vr(c*Math.PI)+2.6*(e()-.5),102-c*207)}a.closePath(),n.lineWidth=6,n.strokeStyle="#f4bb72",n.stroke(a),n.fillStyle=gi(n.createLinearGradient(-34,0,19,0),[[0,"#9d481c"],[.07,"#40170b"],[.33,"#a44d21"],[.67,"#cb7429"],[.89,"#efae58"],[1,"#a9532e"]]),n.fill(a),n.clip(a);for(let l=0;l<221;l++){let c=e()*50-33,u=e()*192-96,h=.6+e()**2*4;hn(n,c,u,h,h*.73,"#ffdfa464",-.5),hn(n,c-1,u-1.7,h,h*.78,"#56220c82",-.5)}n.restore()}for(let r=0;r<76;r++){let o=e()*Zo,a=e()*3.2,l=(160+e()*46)*_f(o),c=(101+e()*38)*Vr(o),u=3+e()*5;hn(n,l,c+1.9,u,2.8,"#52250c86",a),hn(n,l-1,c,u,2.3,"#e5ba79",a),hn(n,l-1,c-.4,u*.87,.8,"#f7e0b0",a)}n.fillStyle=gi(n.createLinearGradient(0,-135,0,130),[[0,"#ffe0a247"],[.64,"#94361900"],[1,"#480e04a6"]]),n.fillRect(-220,-160,440,320),n.restore()}var yf=new Map;function ag(n,t,e,i,s=0,r=0){let o=r%4;if(!yf.has(o)){let a=document.createElement("canvas");a.width=784,a.height=584;let l=a.getContext("2d");l.translate(392,292),l.scale(1.6,1.6),q2(l,o),yf.set(o,a)}n.save(),n.translate(t,e),n.rotate(s),n.scale(i/406,i/406),n.drawImage(yf.get(o),-245,-182.5,490,365),n.restore()}function lg(n,t,e,i,s){n.save();for(let r=0;r<5;r++){let o=(r*3.75+s*.28)%1,a=i*(.03+o*.13);n.globalAlpha=.16*Vr(o*Math.PI);let l=t+Vr(r*5+o*4)*i*.25;Fs(n,l,e-i*.45*o,a,"#fffad7","transparent",a*2.82)}n.restore()}var{sin:xl,cos:vR,min:vi,max:Tf,abs:cg,PI:X2}=Math,gl="#ffc374",bf="#81eddd",xi="#fff3d4",Mf="#d2dfef",Sf=["#ffba61","#f7e288","#a0ead0","#86dcfc"];function hg(n,t,e,i){let s=Yo(527),r=e*.531;n.fillStyle=gi(n.createLinearGradient(0,0,0,e),[[0,"#0b1329"],[.23,"#342f54"],[.43,"#806881"],[.545,"#eea780"],[.563,"#50586e"],[.71,"#1c2b43"],[1,"#0c1123"]]),n.fillRect(0,0,t,e),Fs(n,t/2,r,.49*t,"#ffe199b0","transparent",e*.168);for(let o=0;o<140;o++){let a=t*s(),l=e*s()*.47,c=.35+s()**3*1.65;hn(n,a,l,c,c,"#f9ffff83"),c>1.6&&Qh(n,a,l,4,"#ffeac1a8")}for(let o=0;o<21;o++){let a=t*s(),l=e*(.32+s()*.11);Fs(n,a,l,(.18+s()*.27)*t,"#3b365833","#46405200",e*(.033+s()*.073))}for(let o=0;o<4;o++){let a=[0,r+15],l=0;for(let h=0;h<t+18;h+=14){let d=h/t,m=cg(d-.5),x=.54*(1-(o+1)*.132);l=l*.77+(s()-.5)*.026;let _=r-e*Tf(0,l+m*x+.046*xl(18*d+1.87*o)*(1-o*.126));a.push(h,_)}let c=["#615b74","#413f61","#262e49","#17273d"][o],u=r-.26*e;Mn(n,[...a,t,r+18],gi(n.createLinearGradient(0,u,0,r),[[0,c],[.8,c],[1,"#4b5364"]]))}for(let o=0;o<2;o++){n.save(),o&&(n.translate(t,0),n.scale(-1,1));let a=t*(o?.41:.36),l=[0,r+22];for(let c=0;c<=a;c+=13){let u=1-c/a,h=r-e*u**2*.122+4*xl(c*.046)+3*s();rg(n,c,h+9,17+s()*(e*.144*u),"#122336","#9d94802d",s),l.push(c,h)}Mn(n,[...l,a,r+18],"#112034"),n.restore()}n.fillStyle=gi(n.createLinearGradient(0,r,0,e),[[0,"#8b7882"],[.11,"#475975"],[.49,"#1f2944"],[1,"#0b182c"]]),n.fillRect(0,r,t,e-r);for(let o=0;o<1940;o++){let a=s()*t,l=s()**1.8,c=Vt(r,e,l),u=cg(a/t-.5)<.1*s()+.025&&l<.36,h=(3+.06*t*l)*s()+1;Ae(n,[a,c,a+h,c+.6-s()],u?"#ffcc8974":s()<.5?"#e3d8d137":"#1217362d",.35+s()**2*2)}for(let o of[.137,.863]){let a=t*o,l=vi(t*.122,e*.145),c=r-14;Mn(n,[-1.4,0,-.78,-.2,-.24,-.11,.7,-.18,1.45,.03,.31,.19,-.33,.18].map((h,d)=>h*l+(d%2?c:a)),"#141b31"),og(n,a,c,l,!0,s,o>.5);for(let h=0;h<73;h++){let d=s()**1.65,m=r+9+d*.17*e,x=a+xl(h*2.6)*l*.24;Ae(n,[x-s()*25,m,x+s()*17,m+s()],"#ffe397"+(d>.5?"13":"59"),s()*2.8)}}i&&(n.fillStyle="#0e1b34d6",n.fillRect(0,0,t,e)),n.fillStyle=gi(n.createLinearGradient(0,0,0,e),[[0,"#08142682"],[.39,"#1216314a"],[.64,"#0c132904"],[.845,"#080c21bb"],[1,"#101527"]]),n.fillRect(0,0,t,e),tu(n,t,e,.044)}function wf(n,t,e,i,s,r=0,o=0){let a=i*(1+.025*xl(r));Fs(n,t,e,a*(3+o),s+(o>0?"9e":"57")),hn(n,t,e,a+1.5,a+2.4,"#342036"),hn(n,t,e,a,a,s);let l=gi(n.createRadialGradient(t,e,0,t,e,a),[[0,"#ffffffed"],[.35,"#fffae096"],[.7,"#1c335014"],[1,"#30245268"]]);hn(n,t,e,a,a,l),ig(n,t-.75*a,e,t-.67*a,e-.72*a,t-.2*a,e-.74*a,"#ffffffca",Tf(1.05,i*.135)),o>.6&&Qh(n,t,e,1.13*a,xi)}function Gr(n,t,e,i,s,r,o){n.save(),n.shadowBlur=12,n.shadowColor="#070c1e",n.shadowOffsetY=3,si(n,t,e,i,s,r,o),n.restore()}function ug({c:n,w:t,h:e,tall:i,cache:s,t:r},o,a){let[l,c]=o.channel,{price:u}=o,h=l+c,d=jt(o.other),m=o.direction*(1-jt(o.detour*2))*(1-d),x=t/2,_=e*.549,p=[t*.135,t*.865],f=vi(t/860,e/801),y=ye?3.6:r,E=vi(23*f,t*.024);s("bay",R=>hg(R,t,e,!1));let M=o.other>.5?a?"Idas zwei Kan\xE4le":"Ida\u2019s two channels":o.liquidity>=.64?a?"Liquidit\xE4t":"Liquidity":a?"Ein Kanal":"One channel";si(n,M,x,e*.102,i?68:51,xi,t*.93);let S=h+(o.other>.5?a?" je Kanal":" per channel":a?" Lichtpunkte":" points of light");si(n,S,x,e*.187,i?35:28,Mf,t*.81,Hr);let b=vi(t*.403,499),g=x-b,T=x+b,I=2*b/(h+.6),A=2*b-I*(h-1),P=R=>g+I*R+(R>=l?A:0),N=e*.649;Ae(n,[g-I*.55,N,T+I*.55,N],"#0f172b",9.5*f),Ae(n,[g-I*.55,N-2,T+I*.55,N-2],"#7a90a8",2*f);for(let R=0;R<2;R++){let B=R?T+I*.55:g-I*.55;Ae(n,[B,N-11*f,B,N+11*f],"#ccb283",7)}for(let R=0;R<h;R++){let B=R<l?o.left:o.right,W=R<l?l-1-R:h-R-1,V=P(R),U=jt(B*(R<l?l+1:c+1)-W);n.save(),n.globalAlpha*=.16+U*.84;let q=R<l?gl:bf,Q=R<l?0:m*(R>=h-u?.97:.14);wf(n,V,N,E,q,y*1.1+R*.52,Q),n.restore()}for(let R of[0,1]){let B=p[R],W=t*.227,V=R?"Tom\xE1s":"Ida",U=R?bf:gl;n.save(),n.globalAlpha*=1-jt(2*d),Gr(n,V,B,e*(i?.385:.302),(i?51:38)*f,xi,W),n.restore(),n.save(),n.globalAlpha*=jt(2*d-1);let q=B+(R?-1:1)*vi(t*.149,112);Gr(n,V,q,_+.023*e,i?38:32,xi,t*.169),n.restore(),n.save(),n.globalAlpha=R?o.right:o.left,Gr(n,String(o.channel[R]),B,_+.023*e,i?57:48,U,W),n.restore()}let F=vi(t*.26,245);if(o.loaf>0){n.save(),n.globalAlpha*=o.loaf;let R=x,B=e*.336,W=vi(F,e*.247),V=(1-o.loaf)*(ye?0:53);ag(n,R,B-V,W*.9,.04,1),lg(n,R,B-W*.28,W,y),Gr(n,u+(a?" Punkte":" points"),R,B+.43*W,i?42:31,xi,t*.31),n.restore()}if(o.direction>0){let R=a?"Tom\xE1s kann 5 senden":"Tom\xE1s can send 5",B=a?"Ida fehlen "+(u-l):"Ida needs "+(u-l)+" more";n.save(),n.globalAlpha*=o.direction*(1-jt(d*2)),si(n,R,t*.714,e*.742,i?33:31,bf,t*.44,Hr),n.globalAlpha*=o.short,si(n,B,t*.226,e*.742,i?33:31,gl,t*.368,Hr),n.restore()}if(o.detour>0){let R=o.detour;n.save(),n.globalAlpha=R*(1-jt(d*2));let B=e*.522,W=e*.232,V=[[t*.175,B],[t*.29,B-W],[t*.71,B-W],[t*.825,B]];for(let U=0;U<3;U++){let[q,Q]=V[U],[dt,gt]=V[U+1],Lt=jt(R*3-U),K=Vt(q,dt,Lt),ft=Vt(Q,gt,Lt);if(Ae(n,[q,Q,K,ft],gl+"54",8),Ae(n,[q,Q,K,ft],xi,2),Lt>0&&wf(n,K,ft,U===2?8:15,gl,y,Lt),U<2&&Lt===1){let xt=(a?"Station ":"Stop ")+(U?"B":"A");Gr(n,xt,K,ft-e*.049,i?35:28,xi,t*.285)}}n.restore()}if(o.other>0){let{before:R,amounts:B,fees:W}=o.data,V=vi(t*.636,e*.9),U=e*(i?.336:.299);n.save(),n.globalAlpha=o.other,dg(n,x,U,V,i,"Ida","A",R[0],R[0],0,0,0,y,o.send*B[0]),n.globalAlpha*=jt(d*2-1),si(n,a?"Direkt fehlen Ida 3":"Ida is 3 short on the direct route",x,e*.746,i?33:29,Mf,t*.854,Hr),n.globalAlpha*=o.send;let Q=B[0]+" = "+u+" + "+(W[0]+W[1]);Gr(n,Q,x,e*.422,i?47:36,xi,t*.44),Gr(n,a?"Brot + Geb\xFChren":"Bread + fees",x,e*.478,i?34:29,xi,t*.413),n.restore()}}function dg(n,t,e,i,s,r,o,a,l,c,u,h,d,m=0){let x=a[0]+a[1],_=i/(x+1),p=vi(19,_*.39),f=(R,B)=>t-i/2+_*(R+(R<B?0:2)),y=1.33*_,E=t-i/2-y,M=t+i/2+y,S=Sf[u],b=Sf[u+1],g=a[0]-Math.round(jt(h)*c),T=vi(_*(s?1.17:.91),s?55:44);si(n,r,E,e-T*.88,T*.73,xi,2.71*_,Hr),si(n,o,M,e-T*.88,T*.73,xi,2.71*_,Hr),si(n,String(g),E,e+T*.21,T,S,2.27*_),si(n,String(x-g),M,e+T*.21,T,b,2.27*_);let I=_*.4;Ae(n,[f(0,g)-I,e,f(x-1,g)+I,e],Mf+"9b",2);for(let R=0;R<x;R++){let W=R>=l[0]&&R<a[0]?jt((h*(c+1.24)-(a[0]-R-1))/2.24):1,V=Vt(f(R,a[0]),f(R,l[0]),W),U=xl(W*X2),q=e-p*U*(ye?0:1.74),Q=R<l[0]||W<.5?S:b,dt=R<a[0]?jt(m-(a[0]-R-1)):0;wf(n,V,q,p,Q,d*1.5+R,Tf(U,dt))}n.save(),n.globalAlpha*=jt(h*3-1.98);let A=vi(3*_,145),N=e+(s?58:40),F=R=>R+"bd";Ae(n,[t-A-_,N,t-1.34*_,N],F(S),2),Ae(n,[t+A+_,N,t+1.34*_,N],F(b),2),si(n,String(x),t,N,s?37:28,xi,_*1.58),n.restore()}function fg({c:n,w:t,h:e,tall:i,t:s,cache:r},o,a){r("night",f=>hg(f,t,e,!0));let l=t/2,c=vi(t*.647,e*.986),{amounts:u,before:h,after:d,fees:m}=o.data,x=["Ida","A","B","Tom\xE1s"],_=o.same>.5?a?"12 je Kanal":"12 in each channel":a?"Die Geb\xFChr":"The fee";si(n,_,l,e*.097,i?61:47,xi,.87*t);let p=vi(t*.237,c*.43);for(let f=0;f<2;f++){let y=l+(f?p:-p),E=u[f]+" \u2212 "+u[f+1]+" = "+m[f],M=x[f+1]+"   "+E;n.save(),n.globalAlpha*=jt(o.fee*2.5-f*1.18),si(n,M,y,e*.198,i?43:35,Sf[f+1],p*1.93),n.restore()}for(let f=0;f<3;f++){let y=jt(o.show*3.35-f*.98),E=jt(o.move*2.83-(2-f)*.913);n.save(),n.globalAlpha*=y,dg(n,l,e*(.353+f*.19),c,i,x[f],x[f+1],h[f],d[f],u[f],f,E,ye?1:s),n.restore()}}var Y2={direct:ug,shares:fg};async function pg(n,{film:t,sound:e,teller:i,words:s,data:r,here:o}){let a=Y2[n],l={price:gf,data:r,channel:r.channel,ends:r.ends,left:0,right:0,loaf:0,direction:0,short:0,liquidity:0,detour:0,other:0,send:0,same:0,fee:0,show:0,move:0},c=vf(t,n,m=>a(m,l,s.language==="de")),u=(m,x,_=1,p=jt)=>{let f=l[m];return t.during(x,y=>l[m]=Vt(f,_,p(y)))},h=sg(t,i,s),d=(m,x,_=0)=>e.note("glass",m,{loud:.092,pan:x,late:_,wet:1.24,long:1.06});if(e.mood("night",{open:710,loud:.17,seconds:1.42}),t.canal=l,await c.fade(1,.94),t.reading=!0,n==="direct"){o("bank"),e.cue("ripple");let m=h("bank",[["Zehn geh\xF6ren","Tom\xE1s has"],["zwei geh\xF6ren","Ida has"],["Das Brot","The loaf"]],1.35);await m.until(0,.54);for(let p=0;p<5;p++)d([62,69,71,74,78][p],.49-.106*p,.93*p/5);await u("right",1.05),await m.until(1,.3),d(62,-.5),await u("left",.61),await m.until(2,.35),e.cue("crust",{level:.48}),await u("loaf",.95),await m.done,o("route");let x=h("route",[["Ida fehlen","Ida is"],["Liquidit\xE4t","liquidity"]],1.28);await u("direction",.98),await x.until(0,.32),await u("short",.8),await x.until(1,.31),await u("liquidity",.64),await x.done,o("second");let _=h("second",[["neun Punkte","nine points"],["sieben","seven"]],1.12);await u("loaf",.49,0);for(let p=0;p<3;p++)d([69,71,78][p],(p-1)*.33,(p+.85)*.65);await u("detour",2,1,p=>p),await _.until(0,.89),await t.wait(.66),await u("other",.79),l.detour=0,await _.until(1,.6),await u("send",.91),await _.done}else{o("fees");let m=h("fees",[["einen Punkt","one more"],["Die Anteile","balances"],["Summe","total"]],1.68);await u("show",1.33),await m.until(0,.25);for(let x=0;x<2;x++){let _=x?.34:-.34;e.cue("token",{level:.42,pan:_,late:x*.88})}await u("fee",1.93),await m.until(1,.54);for(let x=0;x<3;x++)d([69,66,62][x],(1-x)*.21,.95*x);await u("move",Math.max(2.6,m.times[2]-m.times[1]+.56),1,x=>x),await m.until(2),await u("same",.82),await m.done}t.reading=!1,await c.fade(0,.88),c.remove()}function gn(n){let t=n>>>0;return()=>{t=t+1831565813>>>0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}var eu=(n,t)=>{let e=Math.imul(n,374761393)^Math.imul(t,668265263);return e=Math.imul(e^e>>>13,1274126177),((e^e>>>16)>>>0)/4294967296},mg=n=>n*n*n*(n*(n*6-15)+10);function Sn(n,t){let[e,i]=[Math.floor(n),Math.floor(t)],[s,r]=[mg(n-e),mg(t-i)];return(eu(e,i)*(1-s)+eu(e+1,i)*s)*(1-r)+(eu(e,i+1)*(1-s)+eu(e+1,i+1)*s)*r}function gg(n,t,e=5){let i=0,s=.5;for(let r=0;r<e;r++)i+=s*Sn(n,t),[n,t]=[n*1.62+t*1.17+5.2,t*1.62-n*1.17+1.3],s*=.5;return i}function $o(n,t,e=5){let i=0,s=.5,r=1;for(let o=0;o<e;o++){let a=1-Math.abs(Sn(n,t)*2-1);i+=s*a*a*r,r=a,[n,t]=[n*1.62+t*1.17+5.2,t*1.62-n*1.17+1.3],s*=.5}return i}var xg=[];for(let n=-1;n<=1;n++)for(let t=-1;t<=1;t++)for(let e=-1;e<=1;e++)(e||t||n)&&xg.push([e,t,n]);var vl=class{constructor({from:t,to:e,cell:i,seed:s=1,pull:r=.5,sharp:o=2.2,most:a=2e3}){Object.assign(this,{from:t,to:{...e},cell:i,pull:r,sharp:o,most:a}),this.random=gn(s),this.sites=[],this.taken=new Set,this.edge=new Map,this.nearest=0,this.add(0,0,0,-1)}distance(t){return Math.hypot(t.x-this.to.x,t.y-this.to.y,t.z-this.to.z)}add(t,e,i,s){let{cell:r,from:o,sites:a,random:l}=this,c=s<0?0:r*.92,u={i:t,j:e,k:i,parent:s,x:o.x+t*r+(l()-.5)*c,y:o.y+e*r+(l()-.5)*c,z:o.z+i*r+(l()-.5)*c,depth:s<0?0:a[s].depth+1},h=a.push(u)-1,d=`${t},${e},${i}`;this.taken.add(d),this.edge.delete(d);for(let m of this.edge.values())m.field+=1-.5/Math.hypot(m.i-t,m.j-e,m.k-i);for(let[m,x,_]of xg){let[p,f,y]=[t+m,e+x,i+_],E=`${p},${f},${y}`;if(this.taken.has(E))continue;let M=this.edge.get(E);if(M){l()<.4&&(M.parent=h);continue}let S=0;for(let b of a)S+=1-.5/Math.hypot(b.i-p,b.j-f,b.k-y);this.edge.set(E,{i:p,j:f,k:y,name:E,field:S,parent:h,weak:Math.exp((l()-.5)*2.6),x:o.x+p*r,y:o.y+f*r,z:o.z+y*r})}return this.distance(u)<this.distance(a[this.nearest])&&(this.nearest=h),h}step(){if(this.sites.length>=this.most)return;let t=1/0,e=-1/0,i=1/0;for(let a of this.edge.values())t=Math.min(t,a.field),e=Math.max(e,a.field),a.far=this.distance(a),i=Math.min(i,a.far);let s=e-t||1,r=0;for(let a of this.edge.values()){let l=(a.far-i)/this.cell;a.chance=l>26?0:(.02+(a.field-t)/s)**this.sharp*a.weak*Math.exp(-l*this.pull)*(a.far>this.distance(this.sites[a.parent])?.1:1),r+=a.chance}let o=this.random()*r;for(let a of this.edge.values())if(o-=a.chance,o<=0&&a.chance>0)return this.sites[this.add(a.i,a.j,a.k,a.parent)]}reach(t=1.6){for(;this.distance(this.sites[this.nearest])>this.cell*t&&this.step(););return this}chain(t=this.nearest){let e=[];for(let i=t;i>=0;i=this.sites[i].parent)e.push(i);return e}};function _l(n,t,e,i,s,r,o=0,a=1){if(e===0)return r(n,t,o,a);let l=Math.hypot(t.x-n.x,t.y-n.y,t.z-n.z)*i,c={x:(n.x+t.x)/2+(s()-.5)*l,y:(n.y+t.y)/2+(s()-.5)*l,z:(n.z+t.z)/2+(s()-.5)*l},u=(o+a)/2;_l(n,c,e-1,i,s,r,o,u),_l(c,t,e-1,i,s,r,u,a)}var ri=10,wn={x:-1e3,z:-440,wide:2e3,deep:1160,nx:128,nz:80},Z2=(()=>{let t=new Uint8Array(262144),e=gn(11);for(let s=0;s<4;s++){let r=new Float32Array(65536);for(let l=8,c=1;l<=128;l*=2,c*=.55){let u=Float32Array.from({length:l*l},e);for(let h=0;h<256;h++)for(let d=0;d<256;d++){let[m,x]=[d/256*l,h/256*l],[_,p]=[Math.floor(m),Math.floor(x)],[f,y]=[m-_,x-p].map(M=>M*M*(3-2*M)),E=(M,S)=>u[S%l*l+M%l];r[h*256+d]+=c*((E(_,p)*(1-f)+E(_+1,p)*f)*(1-y)+(E(_,p+1)*(1-f)+E(_+1,p+1)*f)*y)}}let o=9,a=-9;for(let l of r)o=Math.min(o,l),a=Math.max(a,l);r.forEach((l,c)=>t[c*4+s]=255*(l-o)/(a-o))}let i=new Qn(t,256,256);return i.wrapS=i.wrapT=bs,i.magFilter=Qe,i.minFilter=Cs,i.generateMipmaps=!0,i.anisotropy=4,i.needsUpdate=!0,i})(),Oe={time:{value:0},noise:{value:Z2},eye:{value:new G},lampAt:{value:Array.from({length:ri},()=>new _e(0,700,0,40))},lampIs:{value:Array.from({length:ri},()=>new G)},lampCount:{value:0},glow:{value:new G},wet:{value:1},laid:{value:void 0}},nu=new Float32Array(wn.nx*wn.nz),yl=new Qn(new Uint8Array(wn.nx*wn.nz*4),wn.nx,wn.nz);yl.magFilter=yl.minFilter=Qe;Oe.laid.value=yl;var iu={begin:()=>nu.fill(0),put({x:n,z:t},e){let i=(n-wn.x)/wn.wide*wn.nx-.5,s=(t-wn.z)/wn.deep*wn.nz-.5,[r,o]=[Math.round(i),Math.round(s)];for(let a=Math.max(0,o-3);a<=Math.min(wn.nz-1,o+3);a++)for(let l=Math.max(0,r-3);l<=Math.min(wn.nx-1,r+3);l++){let c=(l-i)**2+(a-s)**2;nu[a*wn.nx+l]+=e*Math.exp(-c*.42)}},end(){let{data:n}=yl.image;for(let t=0;t<nu.length;t++)n[t*4]=255*Math.sqrt(Math.min(1,nu[t]/3));yl.needsUpdate=!0}},Hi=`
uniform float time, wet;
uniform sampler2D noise;
uniform vec3 eye, glow;
uniform int lampCount;
uniform vec4 lampAt[${ri}];
uniform vec3 lampIs[${ri}];
uniform sampler2D laid;
const vec3 VIOLET = vec3(.50, .36, 1.);
vec3 fallsOn(vec3 p, vec3 n, float wrap){
  vec3 c = mix(vec3(.009,.011,.024), vec3(.030,.038,.070), n.y * .5 + .5);
  c += glow * (.30 + .70 * max(n.y * .6 + .4, 0.));
  for (int i = 0; i < ${ri}; i++) {
    if (i >= lampCount) break;
    vec3 v = lampAt[i].xyz - p; float d2 = dot(v, v) + lampAt[i].w * lampAt[i].w;
    c += lampIs[i] * max((dot(n, v) / sqrt(d2) + wrap) / (1. + wrap), 0.) * 19000. / d2;
  }
  float l = texture2D(laid, (p.xz - vec2(${wn.x}., ${wn.z}.)) / vec2(${wn.wide}., ${wn.deep}.)).r;
  c += vec3(.74,.62,1.) * l * l * 2.6 * (.45 + .55 * max(n.y, 0.));
  return c;
}
/** The wet shine. */
vec3 shines(vec3 p, vec3 n, float sharp){
  vec3 to = normalize(eye - p), c = vec3(0.);
  for (int i = 0; i < ${ri}; i++) {
    if (i >= lampCount) break;
    vec3 v = lampAt[i].xyz - p; float d2 = dot(v, v) + lampAt[i].w * lampAt[i].w;
    vec3 half_ = normalize(normalize(v) + to);
    c += lampIs[i] * pow(max(dot(n, half_), 0.), sharp) * 10000. / d2;
  }
  return c;
}`;var Us=560;function $2(){let t=new Uint8Array(1048576),e=gn(5),i=d=>d*d*(3-2*d),s=new Float32Array(64**3);for(let d=4,m=1;d<=32;d*=2,m*=.5){let x=Float32Array.from({length:d**3},e),_=(f,y,E)=>x[(E%d*d+y%d)*d+f%d],p=d/64;for(let f=0,y=0;f<64;f++){let E=Math.floor(f*p),M=i(f*p-E);for(let S=0;S<64;S++){let b=Math.floor(S*p),g=i(S*p-b);for(let T=0;T<64;T++,y++){let I=Math.floor(T*p),A=i(T*p-I),P=(_(I,b,E)*(1-A)+_(I+1,b,E)*A)*(1-g)+(_(I,b+1,E)*(1-A)+_(I+1,b+1,E)*A)*g,N=(_(I,b,E+1)*(1-A)+_(I+1,b,E+1)*A)*(1-g)+(_(I,b+1,E+1)*(1-A)+_(I+1,b+1,E+1)*A)*g;s[y]+=m*(P*(1-M)+N*M)}}}}let r=d=>{let m=Array.from({length:d**3},()=>[e(),e(),e()]),x=new Float32Array(64**3),_=d/64;for(let p=0,f=0;p<64;p++)for(let y=0;y<64;y++)for(let E=0;E<64;E++,f++){let[M,S,b]=[E*_,y*_,p*_],[g,T,I]=[Math.floor(M),Math.floor(S),Math.floor(b)],A=9;for(let P=-1;P<=1;P++)for(let N=-1;N<=1;N++)for(let F=-1;F<=1;F++){let R=m[((I+P+d)%d*d+(T+N+d)%d)*d+(g+F+d)%d],[B,W,V]=[g+F+R[0]-M,T+N+R[1]-S,I+P+R[2]-b];A=Math.min(A,B*B+W*W+V*V)}x[f]=1-Math.min(1,Math.sqrt(A))}return x},[o,a,l]=[4,8,16].map(r),c=9,u=0;for(let d of s)c=Math.min(c,d),u=Math.max(u,d);for(let d=0;d<s.length;d++)t[d*4]=255*(s[d]-c)/(u-c),t[d*4+1]=255*(o[d]*.62+a[d]*.38),t[d*4+2]=255*(a[d]*.45+l[d]*.55),t[d*4+3]=255;let h=new Ir(t,64,64,64);return h.format=Ln,h.wrapS=h.wrapT=h.wrapR=bs,h.magFilter=h.minFilter=Qe,h.unpackAlignment=1,h.needsUpdate=!0,h}var bl=new Te({transparent:!0,depthTest:!1,depthWrite:!1,uniforms:{...Oe,block:{value:$2()},back:{value:new Gt},calmer:{value:0},frame:{value:0}},vertexShader:"varying vec2 uv_; void main(){ uv_ = uv; gl_Position = vec4(position.xy, 0., 1.); }",fragmentShader:`precision highp sampler3D;
varying vec2 uv_;
uniform sampler3D block; uniform mat4 back; uniform float calmer, frame;
${Hi}
const float BASE = ${Us}., TOP = 1900.;
float thick(vec3 p, bool fine){
  vec3 q = p + vec3(time * 9., 0., time * 2.);
  float big = texture(block, q / 2900.).r;
  vec3 warp = q + 90. * (texture(block, q / 1300.).rgb - .5);
  float lump = texture(block, warp * vec3(1., 1.25, 1.) / 1500.).g;
  float under = BASE + 60. - 210. * (big - .34) - 240. * (lump - .30);
  float low = smoothstep(under - 10., under + 90., p.y);
  float shape = lump * .62 + big * .55;
  float d = low * smoothstep(.28 + calmer * .16, .60 + calmer * .10, shape);
  if (d < .001) return 0.;
  // Billows are cut into its edges, large ones and small ones on them.
  float cut = 1. - texture(block, warp / 640.).g;
  if (fine) cut = cut * .52 + (1. - texture(block, warp / 250. + .3).b) * .30 + (1. - texture(block, q / 105.).b) * .20;
  cut *= .82;
  return clamp((d - cut) / (1. - cut), 0., 1.);
}
float curtain(vec3 p, float seed){
  float x = p.x * .0011 + seed + time * .0035;
  float a = texture2D(noise, vec2(x, seed + p.y * .00004)).r;
  float b = texture2D(noise, vec2(x * 7. + p.y * .0007, seed * 3. + p.y * .00016)).g;
  return smoothstep(.40, .92, a) * (.45 + .8 * b);
}
void main(){
  vec4 at = back * vec4(uv_ * 2. - 1., 1., 1.);
  vec3 ray = normalize(at.xyz / at.w - eye);
  float j = fract(52.9829189 * fract(dot(gl_FragCoord.xy + 5.588238 * mod(frame, 32.), vec2(.06711056, .00583715))));
  float y = max(ray.y, 0.);
  // The strip of far sky between the sea and the storm.
  vec3 c = mix(vec3(.066,.080,.130), vec3(.018,.022,.048), smoothstep(0., .24, y));
  float along = texture2D(noise, vec2(ray.x / max(-ray.z, .1) * .23 + .1, .37)).r;
  c *= mix(.42 + .9 * along, 1., smoothstep(.0, .3, y));
  c = mix(vec3(.030,.036,.062) + glow * .5 * VIOLET, c, smoothstep(-.004, .035, ray.y + along * .012));
  c += glow * VIOLET * .5 * exp(-y * 5.);

  float clear = 1.; vec3 lay = vec3(0.);
  // Rain, in four curtains one behind the other.
  if (wet > .01) for (int i = 0; i < 4; i++) {
    float z = -640. - 560. * float(i) * (1. + .3 * float(i));
    if (ray.z > -.02) break;
    float t = (z - eye.z) / ray.z; vec3 p = eye + ray * t;
    if (p.y > BASE || p.y < -20.) continue;
    float a = curtain(p, 1.7 + float(i) * 2.31) * (.17 + .06 * float(i)) * wet * smoothstep(BASE + 60., BASE - 240., p.y);
    vec3 l = vec3(.026,.030,.054) + glow * .55 * mix(vec3(1.), VIOLET, .6);
    for (int k = 0; k < ${ri}; k++) {
      if (k >= lampCount) break;
      vec3 v = lampAt[k].xyz - p; float d = length(v);
      l += lampIs[k] * mix(vec3(1.), VIOLET, .7) * 16000. / (d * d + 90000.) * exp(-d * .0006);
    }
    lay += clear * a * l; clear *= 1. - a;
  }
  if (ray.y > .012) {
    float t0 = max((BASE - 170. - eye.y) / ray.y, 0.), t1 = min((TOP - eye.y) / ray.y, t0 + 3400.);
    t0 = min(t0, 6500.);
    float far = 1., dt = (t1 - t0) / 34., through = 1.; vec3 sum = vec3(0.);
    for (int i = 0; i < 34; i++) {
      float t = t0 + (float(i) + j) * dt;
      vec3 p = eye + ray * t;
      float d = thick(p, true);
      if (d < .004) continue;
      float h = clamp((p.y - BASE) / (TOP - BASE), 0., 1.);
      vec3 l = mix(vec3(.018,.020,.042), vec3(.070,.078,.135), h);
      l *= 1.25 - d * .75;
      l += glow * mix(VIOLET, vec3(1.), .25) * .16;
      for (int k = 0; k < ${ri}; k++) {
        if (k >= lampCount) break;
        vec3 lamp = lampIs[k];
        vec3 v = lampAt[k].xyz - p; float r = length(v); v /= r;
        // Billows between the light and here take some of it, and that gives them their form.
        float seen = k < 2 && r < 1300. ? .07 + 1.9 * exp(-1.9 * (thick(p + v * min(34., r * .5), true) + thick(p + v * min(95., r * .7), false))) : .6;
        vec3 tint = mix(vec3(1.05, 1., 1.02), VIOLET, clamp(1. - exp(-r / 330.), 0., .92));
        l += lamp * tint * seen * 8200. / (r * r + 14000. + lampAt[k].w * lampAt[k].w) * exp(-r * .0021);
      }
      float a = 1. - exp(-d * dt * .045);
      float haze = exp(-t * .00022);
      l = mix(vec3(.022,.026,.048) + glow * .25 * VIOLET, l, haze);
      sum += through * a * l; through *= 1. - a;
      if (through < .02) break;
    }
    lay += clear * sum; clear *= mix(through, 1., 0.);
  }
  // Every picture is laid over the ones before, which takes the grain out of it.
  gl_FragColor = vec4(lay + clear * c, .38);
}`});var Af=1024,Ef=new Float32Array(Af*2*4),Rf=new Qn(Ef,Af,2,Ln,zn);Rf.needsUpdate=!0;var fr={time:Oe.time,telling:{value:Rf},shape:{value:new At(1280,800)},depth:{value:null},isMirror:{value:0},thin:{value:1},near:{value:1}},J2=new Te({uniforms:fr,transparent:!0,depthTest:!1,depthWrite:!1,side:Rn,blending:or,blendEquation:Yc,blendSrc:ts,blendDst:ts,vertexShader:`
in vec3 a, b; in vec4 along; in vec4 kind; // along: out at a, out at b, back at a, back at b. kind: way, strength, luck, is it the main channel
uniform sampler2D telling; uniform vec2 shape; uniform float thin, near, time;
out vec2 at; out float long_, wide, side_; flat out vec2 lit; out float deep; flat out float warm;
float outs(float s, float front, float tail){
  if (s > front) return 0.;
  float d = front - s;
  return .20 + 1.5 * exp(-d / (tail * .10)) + .30 * exp(-d / (tail * .8));
}
float backs(float s, float front, float tail){
  if (s > front) return 0.;
  float d = front - s;
  return .30 + .9 * exp(-d / (tail * .22)) + .55 * exp(-d / tail);
}
void main(){
  int way = int(kind.x + .5);
  vec4 one = texelFetch(telling, ivec2(way, 0), 0), two = texelFetch(telling, ivec2(way, 1), 0);
  vec4 s = two.x > .5 ? along.zwxy : along;
  float faint = max(outs(s.x, one.x, two.z), outs(s.y, one.x, two.z)) * one.z * (.35 + .65 * max(kind.w, kind.y));
  float bright = max(backs(s.z, one.y, two.z), backs(s.w, one.y, two.z)) * one.w * kind.y;
  lit = vec2(faint, bright);
  warm = two.w;
  vec4 A = projectionMatrix * viewMatrix * vec4(a, 1.), B = projectionMatrix * viewMatrix * vec4(b, 1.);
  if (faint + bright < .004 || A.w < 1. || B.w < 1.) { gl_Position = vec4(2., 2., 2., 1.); return; }
  vec2 p = A.xy / A.w * shape * .5, q = B.xy / B.w * shape * .5;
  float w = mix(A.w, B.w, .5);
  // Thickness follows the distance, but a flash is never thinner than what a lens makes of it.
  wide = thin * clamp(near * shape.y / w * (.20 + 1.05 * kind.y) * (.55 + min(bright, 1.6) * .75) / thin, .85, 3.4);
  float reach = wide * 3. + min(bright, 3.) * shape.y * .028 + faint * 3. * thin;
  vec2 d = q - p; float l = max(length(d), .001); d /= l;
  vec2 n = vec2(-d.y, d.x);
  float u = position.x, v = position.y;
  vec2 to = mix(p, q, u) + d * (u * 2. - 1.) * reach + n * v * reach;
  at = vec2(u * l + (u * 2. - 1.) * reach, v * reach);
  long_ = l;
  float W = mix(A.w, B.w, u);
  deep = mix(A.z / A.w, B.z / B.w, u) * .5 + .5;
  side_ = mix(a.y, b.y, u);
  gl_Position = vec4(to / (shape * .5) * W, mix(A.z, B.z, u), W);
}`,fragmentShader:`
in vec2 at; in float long_, wide, side_, deep; flat in vec2 lit; flat in float warm;
uniform sampler2D depth; uniform vec2 shape; uniform float isMirror;
out vec4 to;
void main(){
  float x = at.x - clamp(at.x, 0., long_), r = length(vec2(x, at.y)) / wide;
  float seen = 1.;
  if (isMirror < .5) { float z = texture(depth, gl_FragCoord.xy / shape).r; seen = smoothstep(-.00035, .00005, z - deep); }
  // In the cloud the channel itself is veiled, and only its light comes out.
  seen *= 1. - .985 * smoothstep(${Us-130}., ${Us+90}., side_);
  float core = exp(-r * r * 1.6), skin = exp(-r * 1.15), air = 1. / (1. + r * r * .55) * smoothstep(1., .0, length(vec2(x, at.y)) / (wide * 3. + min(lit.y, 3.) * shape.y * .028 + lit.x * 3.));
  vec3 cold = mix(vec3(.50, .42, 1.), vec3(1., .72, .36), warm);
  vec3 c = lit.x * (mix(cold, vec3(1.), .45) * core * 1.1 + cold * skin * .35);
  float e = lit.y;
  // The brighter it is, the whiter. A small one keeps its colour.
  vec3 tint = mix(vec3(.58, .44, 1.), vec3(1., .62, .24), warm);
  c += e * (mix(tint * 1.1, vec3(1., .97, 1.), smoothstep(.25, .95, e)) * core * mix(4., 6.5, smoothstep(.3, 1., e)) + tint * (skin * 1.5 + air * .13));
  to = vec4(c * seen, 0.);
}`,glslVersion:el}),K2=()=>{let n=new ei;return n.setAttribute("position",new qe(new Float32Array([0,-1,0,1,-1,0,1,1,0,0,1,0]),3)),n.setIndex([0,1,2,0,2,3]),n},su=class{constructor(t){this.most=t,this.count=0,this.geometry=K2();for(let[e,i]of[["a",3],["b",3],["along",4],["kind",4]])this[e]=new Float32Array(t*i),this.geometry.setAttribute(e,new Si(this[e],i).setUsage(Bo));this.geometry.instanceCount=0,this.mesh=new ve(this.geometry,J2),this.mesh.frustumCulled=!1}put(t,e,i,s,r,o,a){let l=this.count;return l>=this.most?-1:(this.a.set([t.x,t.y,t.z],l*3),this.b.set([e.x,e.y,e.z],l*3),this.along.set(i,l*4),this.kind.set([s,r,o,a],l*4),this.count++,l)}sent(t=["a","b","along","kind"]){for(let e of t)this.geometry.attributes[e].needsUpdate=!0;this.geometry.instanceCount=this.count}};function vg(n,{out:t=0,back:e=0,faint:i=0,bright:s=0,isTurned:r=0,long:o=1,tail:a=200,warm:l=0}){Ef.set([t,e,i,s],n*4),Ef.set([r,o,a,l],(Af+n)*4),Rf.needsUpdate=!0}function _g(n,t=n.nearest){let{sites:e}=n,i=n.chain(t),s=new Uint8Array(e.length);for(let h of i)s[h]=1;let r=new Float32Array(e.length),o=new Float32Array(e.length),a=new Float32Array(e.length).fill(1);for(let h=e.length-1;h>0;h--)a[e[h].parent]+=a[h];let l=h=>Math.hypot(e[h].x-e[e[h].parent].x,e[h].y-e[e[h].parent].y,e[h].z-e[e[h].parent].z);for(let h=1;h<i.length;h++)r[i[h]]=r[i[h-1]]+l(i[h-1]);for(let h=1;h<e.length;h++)o[h]=o[e[h].parent]+l(h),s[h]||(r[h]=r[e[h].parent]+l(h));let c=Math.max(1,...e.map((h,d)=>!s[d]&&h.parent>=0&&s[h.parent]?a[d]:0));return{main:i,isMain:s,back:r,out:o,strong:h=>s[h]?1:.05+.38*se(a[h]/c)**.55,long:r[0]}}var ru=class{constructor(t,e=1500){this.way=t,this.fine=4,this.bundle=new su(e*this.fine),this.mesh=this.bundle.mesh,this.state={out:0,back:0,faint:0,bright:0,long:1,tail:260}}begin(t){return this.growth=new vl(t),this.random=gn((t.seed??1)+99),this.bundle.count=0,this.drawn=1,this.length=0,this.isMet=!1,Object.assign(this.state,{out:0,back:0,faint:1,bright:0}),this}get tip(){return this.growth.sites[this.growth.nearest]}grow(t){let{growth:e,bundle:i}=this,s=0;for(let r=0;r<t;r++)e.step()&&s++;for(;this.drawn<e.sites.length;this.drawn++){let r=e.sites[this.drawn],o=e.sites[r.parent];this.length+=e.cell*.34,_l(o,r,2,.34,this.random,(a,l)=>i.put(a,l,[this.length,this.length,1e6,1e6],this.way,.5,this.random(),0))}return this.state.out=this.length,this.glint(),i.sent(),s}glint(){let{bundle:t,growth:e,fine:i}=this;for(let s=0;s<t.count;s++)t.kind[s*4+3]*=.86;for(let s of e.chain())if(s>0)for(let r=0;r<i;r++)t.kind[((s-1)*i+r)*4+3]=Math.min(1,t.kind[((s-1)*i+r)*4+3]+.3)}meet(){let{bundle:t,growth:e,fine:i}=this,{back:s,strong:r,isMain:o,long:a,main:l}=_g(e);this.state.long=a,this.path=l.map(c=>({...e.sites[c],back:s[c]}));for(let c=1;c<e.sites.length;c++){let u=e.sites[c].parent;for(let h=0;h<i;h++){let d=(c-1)*i+h;t.along[d*4+2]=s[u]+(s[c]-s[u])*h/i,t.along[d*4+3]=s[u]+(s[c]-s[u])*(h+1)/i,t.kind[d*4+1]=r(c),t.kind[d*4+3]=o[c]}}return this.isMet=!0,t.sent(["along","kind"]),a}place(t){let{path:e}=this,i=1;for(;i<e.length-1&&e[i].back<t;)i++;let[s,r]=[e[i-1],e[i]],o=se((t-s.back)/(r.back-s.back||1));return{x:s.x+(r.x-s.x)*o,y:s.y+(r.y-s.y)*o,z:s.z+(r.z-s.z)*o}}show(){vg(this.way,this.state)}},ou=class{constructor(t,e){this.first=t,this.bundle=new su(e.length*160),this.mesh=this.bundle.mesh,this.long=[],this.paths=[];let i=Array.from({length:26},(s,r)=>{let o=new vl({from:{x:0,y:0,z:0},to:{x:1,y:0,z:0},cell:1/(r<20?13:30),seed:40+r,pull:.85,sharp:1.6,most:260}).reach(1.2);return{growth:o,..._g(o)}});e.forEach(([s,r],o)=>{let a=gn(o+700),l=Math.hypot(r.x-s.x,r.y-s.y,r.z-s.z),c=l>190?i[20+o%6]:i[o*7%20],u=new G(r.x-s.x,r.y-s.y,r.z-s.z).normalize(),h=new G().crossVectors(u,new G(0,1,0)).normalize(),d=new G().crossVectors(h,u),m=a()*Math.PI*2,[x]=c.main,_=c.growth.sites[x],p=c.growth.sites.map(y=>{let E=y.x/_.x,[M,S]=[y.y-_.y*E,y.z-_.z*E],[b,g]=[M*Math.cos(m)-S*Math.sin(m),(M*Math.sin(m)+S*Math.cos(m))*.7],T=4*E*(1-E)*Math.min(l*.17,60);return{x:s.x+(u.x*E+d.x*b+h.x*g)*l,y:s.y+(u.y*E+d.y*b+h.y*g)*l+(E>0&&E<1?T:0),z:s.z+(u.z*E+d.z*b+h.z*g)*l}}),f=l/c.long;for(let y=1;y<p.length;y++){let{parent:E}=c.growth.sites[y],[M,S,b,g]=[c.out[E],c.out[y],c.back[E],c.back[y]].map(T=>T*f);_l(p[E],p[y],l>190?2:1,.3,a,(T,I,A,P)=>this.bundle.put(T,I,[M+(S-M)*A,M+(S-M)*P,b+(g-b)*A,b+(g-b)*P],t+o,c.strong(y),a(),c.isMain[y]))}this.long.push(l),this.paths.push(c.main.map(y=>p[y]).reverse())}),this.bundle.sent()}place(t,e){let i=this.paths[t],s=se(e)*(i.length-1),r=Math.min(i.length-2,Math.floor(s)),[o,a,l]=[i[r],i[r+1],s-r];return{x:o.x+(a.x-o.x)*l,y:o.y+(a.y-o.y)*l,z:o.z+(a.z-o.z)*l}}tell(t,e){vg(this.first+t,{long:this.long[t],tail:this.long[t],...e})}};var yg=(n,t,e)=>{let i=se(.5+(t-n)/(2*e));return Vt(t,n,i)-e*i*(1-i)},bg=n=>jt((-n-170)/120)*(120*(Sn(n*.013+4,1.3)-.5)+60*(Sn(n*.041,7.7)-.5));function Mg(n,t){let e=9e-4*n*n+46*(Sn(n*.011+3.1,.5)-.5)+16*(Sn(n*.043,8.2)-.5)-t,i=n+205+bg(t)+.1*t+90*(Sn(t*.008+1.7,4.4)-.5)+30*(Sn(t*.03,2.2)-.5)+jt((-t-190)/110)*(110*(Sn(n*.021+5,t*.012)-.5)+60*(Sn(n*.06+2,t*.03)-.5))-170*jt((-t-340)/220);return yg(e,i,60)}function Sg(n,t){let e=-n-470+.3*Math.max(0,t-200)+120*(Sn(t*.007+8,1.1)-.5)+34*(Sn(t*.026,5.7)-.5);return yg(e,t+190+60*(Sn(n*.01,3.3)-.5),70)}var Ml=(n,t)=>Math.max(Mg(n,t),Sg(n,t));function Os(n,t){let[e,i]=[Mg(n,t),Sg(n,t)],s=Math.max(e,i);if(s<-90)return-40;let r=jt((s-8)/150),o;if(e>=i){let a=jt((n-190)/420);o=Vt(315*jt((e+6)/330)**1.02,170*jt(e/300),a);let l=jt((e-40)/330);o+=760*Math.exp(-(((n+bg(t)*.8-300)/235)**2)-((t+640)/230)**2)*l,o+=340*Math.exp(-(((n-620)/230)**2)-((t+520)/260)**2)*l;let c=jt((n+230)/80)*jt((290-n)/120)*jt((t+420)/90);o+=($o(n*.0052+4,t*.0052+7,6)-.3)*Vt(230,46,c)*r+($o(n*.013+1,t*.013+2,5)-.3)*Vt(60,170,jt((-t-330)/150))*(1-c)*r}else o=105*jt(i/260)*(.55+.9*Sn(n*.004+9,t*.004))+($o(n*.007+4,t*.007+7,5)-.3)*70*r;return o+=(gg(n*.019,t*.019,5)-.47)*Vt(6,30,r),s<0?s*.42+o*.18:Math.max(o,.35+s*.05)}function Sl(n,t,e=3){return new G(Os(n-e,t)-Os(n+e,t),e*2,Os(n,t-e)-Os(n,t+e)).normalize()}var Cf={x:1500,near:660,far:-1050};function wg(n){let[t,e]=[430,330],i=new Float32Array(t*e*3),s=new Float32Array(t*e);for(let l=0,c=0;l<e;l++)for(let u=0;u<t;u++,c++){let h=u/(t-1)*2-1,d=Math.sign(h)*(.42*Math.abs(h)+.58*Math.abs(h)**2.4)*Cf.x,m=l/(e-1),x=m<.62?Vt(Cf.far,-330,m/.24>1?1:m/.24)+(m>.24?(m-.24)/.38*350:0):Vt(20,Cf.near,(m-.62)/.38);i[c*3]=d,i[c*3+1]=Os(d,x),i[c*3+2]=x}for(let l of n){let[c,u]=[6.2*l.size,11.5*l.size],h=46,d=Math.max(h+8,u+1.6*l.size),m=[];for(let x=0;x<e;x++)if(!(Math.abs(i[x*t*3+2]-l.z)>d))for(let _=0;_<t;_++)Math.abs(i[_*3]-l.x)<=d&&m.push(x*t+_);for(let x of m){let _=Math.hypot(i[x*3]-l.x,i[x*3+2]-l.z-1.6*l.size);_<u&&(i[x*3+1]=Vt(l.y+.1*l.size,i[x*3+1],jt((_-c)/(u-c))))}for(let x of m){let[_,p,f]=[i[x*3]-l.x,i[x*3+1]-l.y-5,i[x*3+2]-l.z-8];if(Math.abs(_)>h||Math.abs(f)>h)continue;let y=_*_+p*p+f*f;s[x]+=80/(y+130)*Math.max(0,1-Math.sqrt(y)/h)}}let r=new Uint32Array((t-1)*(e-1)*6);for(let l=0,c=0;l<e-1;l++)for(let u=0;u<t-1;u++){let h=l*t+u;for(let d of[h,h+t,h+1,h+1,h+t,h+t+1])r[c++]=d}let o=new cn;o.setAttribute("position",new qe(i,3)),o.setAttribute("warm",new qe(s,1)),o.setIndex(new qe(r,1)),o.computeVertexNormals();let a=new ve(o,new Te({uniforms:{...Oe},vertexShader:"attribute float warm; varying vec3 p, n; varying float w; void main(){ p = position; n = normal; w = warm; gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.); }",fragmentShader:`varying vec3 p, n; varying float w; ${Hi}
void main(){
  vec3 N = normalize(n);
  float near = 1. / (1. + length(eye - p) * .0016);
  vec2 g = mat2(.80, .60, -.60, .80) * p.xz;
  vec4 a = texture2D(noise, g * .0031), b = texture2D(noise, g * .0193 + p.y * .011), c = texture2D(noise, vec2(p.x * .9 + p.z * .5, p.y * 1.9 + p.x * .3) * .0137);
  float steep = 1. - N.y;
  float rock = smoothstep(.20, .42, steep + (a.r - .5) * .30);
  vec3 bump = vec3(b.r - .5, 0., b.g - .5) * .85 + vec3(c.r - .5, (c.g - .5) * .9, c.b - .5) * rock * 1.1 + vec3(a.g - .5, 0., a.b - .5) * .5;
  N = normalize(N + bump * (.5 + near) * 1.1);
  vec3 grass = mix(vec3(.050,.066,.046), vec3(.095,.105,.070), b.b) * (.6 + .8 * a.r);
  vec3 stone = mix(vec3(.050,.051,.060), vec3(.150,.146,.155), c.r * .7 + b.r * .3) * (.45 + .5 * c.a);
  vec3 col = mix(grass, stone, rock);
  float shore = smoothstep(7., 1., p.y + (a.r - .5) * 6.);
  col = mix(col, vec3(.115,.105,.095), shore * .8);
  vec3 l = col * fallsOn(p, N, .12) * 1.35;
  l += shines(p, N, 26.) * (.05 + .16 * shore + .07 * rock) * (b.a * .8 + .3);
  l += col * vec3(.72,.60,1.) * pow(texture2D(laid, (p.xz - vec2(-1000., -440.)) / vec2(2000., 1160.)).r, 2.) * 6. * (.35 + .65 * max(dot(N, normalize(vec3(.1,.7,.7))), 0.));
  l += (col + .02) * vec3(1., .50, .17) * w * 1.7 * (.45 + .55 * max(N.y * .5 + N.z * .7, 0.));
  gl_FragColor = vec4(l, 1.);
}`}));return a.frustumCulled=!1,a}function Tg(n,t=7500){let e=[],i=[],s=[],r=gn(77);for(let h=0;h<5;h++){let[d,m,x]=[.1+h*.17,.42+h*.155,.235*(1-h*.175)],_=9,p=Array.from({length:_},(f,y)=>{let E=(y+h%2*.5)/_*Math.PI*2,M=x*(y%2?.68:1.1)*(.85+r()*.3);return[Math.cos(E)*M,d-(y%2?0:.035)+r()*.02,Math.sin(E)*M]});for(let f=0;f<_;f++){let[y,E]=[p[f],p[(f+1)%_]];e.push(...y,0,m,0,...E);for(let M of[y,[(y[0]+E[0])/2,0,(y[2]+E[2])/2],E]){let S=Math.hypot(M[0],M[2])||1;i.push(M[0]/S*.85,.5,M[2]/S*.85)}s.push(.5,1,.5)}}let o=new ei;o.setAttribute("position",new te(e,3)),o.setAttribute("normal",new te(i,3)),o.setAttribute("tone",new te(s,1));let a=[],l=gn(31);for(let h=0;a.length<t&&h<t*14;h++){let d=l()*2-1,m=Math.sign(d)*Math.abs(d)**1.2*1e3,x=Vt(640,-760,l()**.9);if(Ml(m,x)<6)continue;let _=Os(m,x);_<7||_>560||Sn(m*.013+40,x*.013)<.4+l()*.16||Sl(m,x).y<.45||n.some(p=>Math.hypot(p.x-m,(p.z-x)*(x>p.z?.55:1))<24)||a.push(m,_-1.2,x,9+l()**2*15)}o.setAttribute("spot",new Si(new Float32Array(a),4)),o.instanceCount=a.length/4;let c=o.instanceCount,u=new ve(o,new Te({uniforms:{...Oe},side:Rn,vertexShader:`attribute vec4 spot; attribute float tone; varying vec3 p, n; varying float t; uniform float time;
void main(){
  float a = fract(sin(spot.x * 12.98 + spot.z * 4.1) * 43758.5) * 6.283, c = cos(a), s = sin(a);
  vec3 q = position; q.xz = mat2(c, -s, s, c) * q.xz; n = normal; n.xz = mat2(c, -s, s, c) * n.xz;
  q *= vec3(spot.w * 1.05, spot.w, spot.w * 1.05);
  q.x += q.y * q.y * .0016 * (1.6 + sin(time * 1.7 + spot.x * .02) + .5 * sin(time * 4.1 + spot.z));
  p = q + spot.xyz; t = tone; gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.);
}`,fragmentShader:`varying vec3 p, n; varying float t; ${Hi}
void main(){
  vec3 N = normalize(n);
  float ragged = texture2D(noise, vec2(p.x + p.z, p.y) * .09).r;
  vec3 col = mix(vec3(.020,.034,.028), vec3(.050,.074,.052), ragged) * (.35 + t * .9);
  gl_FragColor = vec4(col * fallsOn(p, N, .25) * 1.4 + shines(p, N, 9.) * .012 * ragged, 1.);
}`}));return u.frustumCulled=!1,u.userData.thin=h=>o.instanceCount=Math.floor(c*h),u}var Wr={mirror:{value:null},mirrorBy:{value:new Gt},heights:{value:null},sky:{value:null},skyBy:{value:new Gt}};function Eg(){let t=new Float32Array(65536);for(let r=0;r<256;r++)for(let o=0;o<256;o++)t[r*256+o]=Os(((o+.5)/256-.5)*2400,(r+.5)/256*1500-700);let e=new Qn(t,256,256,Za,mn),i=new Uint16Array(256*256);for(let r=0;r<t.length;r++)i[r]=No.toHalfFloat(se(t[r],-60,900));e.image.data=i,e.magFilter=e.minFilter=Qe,e.needsUpdate=!0,Wr.heights.value=e;let s=new ve(new wi(9e3,9e3,1,1).rotateX(-Math.PI/2),new Te({uniforms:{...Oe,...Wr},vertexShader:"varying vec3 p; void main(){ p = position; gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.); }",fragmentShader:`varying vec3 p; ${Hi}
uniform sampler2D mirror, sky, heights; uniform mat4 mirrorBy, skyBy;
vec3 mirrored(vec3 q){ vec4 a = mirrorBy * vec4(q, 1.); vec2 u = a.xy / a.w * .5 + .5; return vec3(u, 1.); }
void main(){
  vec3 v = p - eye; float d = length(v); v /= d;
  float t = time;
  vec2 q = p.xz + vec2(texture2D(noise, p.xz * .0016 + t * .002).r, texture2D(noise, p.xz * .0016 - t * .002).g) * 60.;
  vec2 s1 = texture2D(noise, q * .0042 + vec2(t * .010, t * .016)).rg - .5;
  vec2 s2 = texture2D(noise, q * .0137 + vec2(-t * .022, t * .031)).gb - .5;
  vec2 s3 = texture2D(noise, q * .051 + vec2(t * .05, t * .07)).br - .5;
  vec2 s4 = texture2D(noise, p.xz * .23 + vec2(-t * .13, t * .11)).ra - .5;
  float fine = exp(-d * .0021);
  vec2 slope = s1 * .16 + s2 * .17 + s3 * .15 * (.3 + fine) + s4 * .13 * fine;
  // Rain beats it rough in patches.
  slope *= .55 + .9 * texture2D(noise, p.xz * .0019 + 3.).r;
  vec3 N = normalize(vec3(slope.x, 1., slope.y));
  float grazing = 1. - max(dot(-v, N), 0.);
  float fresnel = .025 + .975 * pow(grazing, 5.);
  fresnel = min(fresnel, .72);
  vec3 r = reflect(v, N); r.y = abs(r.y);
  vec3 seen = vec3(0.); 
  vec3 lean = vec3(slope.x * .55, 0., slope.y * 1.5) * min(d, 900.) * .34;
  for (int i = 0; i < 5; i++) {
    float k = (float(i) - 2.) * .5;
    vec4 a = mirrorBy * vec4(p + lean * (1. + k * .5) + vec3(0., 0., k * d * .034), 1.);
    vec4 m = texture2D(mirror, clamp(a.xy / a.w * .5 + .5, .002, .998));
    vec3 R = normalize(vec3(r.x, r.y * (1. + k * .28) + .01, r.z));
    vec4 b = skyBy * vec4(R, 0.);
    vec2 u = b.xy / b.w * .5 + .5;
    vec3 above = texture2D(sky, clamp(u, .004, .996)).rgb * (b.w > 0. ? 1. : .4);
    seen += mix(above, m.rgb, m.a) + (1. - m.a) * m.rgb;
  }
  seen /= 5.;
  vec3 c = seen * fresnel * 1.35;
  c += vec3(.030,.052,.075) * fallsOn(p, N, .4) * .55;
  c += shines(p, N, 420.) * .12 + shines(p, N, 60.) * .010;
  float h = texture2D(heights, vec2(p.x / 2400. + .5, (p.z + 700.) / 1500.)).r;
  if (abs(p.x) < 1190. && p.z > -690. && p.z < 790.) {
    float lap = sin(h * 1.1 + t * 1.1 + s2.x * 9.) * .5 + .5;
    float foam = smoothstep(-7., -.4, h) * smoothstep(.35, .8, texture2D(noise, p.xz * .06 + t * .01).r * .6 + lap * .5);
    c = mix(c, vec3(.42,.46,.52) * fallsOn(p, vec3(0.,1.,0.), .5), foam * .75);
  }
  // Every drop that falls in throws up a little light.
  float drops = smoothstep(.80, .95, texture2D(noise, p.xz * .31 + floor(t * 9.) * .37).g) * exp(-d * .006) * wet;
  c += drops * .5 * fallsOn(p, vec3(0.,1.,0.), 1.) * .5;
  gl_FragColor = vec4(c, 1.);
}`}));return s.frustumCulled=!1,s}var j2=2.2,Bs=gn(2140),Tl=(n,t,e=j2)=>({x:n,z:t,y:Os(n,t+3)+.4,size:e,turn:0,luck:Bs()}),wl=(n,t)=>Math.hypot(n.x-t.x,n.y-t.y,n.z-t.z),ne=[Tl(120,-246),Tl(-70,-24)],au=0;function If(n,t,e,i){for(let s=0;s<9e3&&n>0;s++){let r=e();!i(r)||ne.some(o=>wl(r,o)<t||Math.hypot(r.x-o.x,(r.z-o.z)*.6)<31)||(ne.push(r),n--)}}If(34,57,()=>Tl(-205+Bs()*420,30-Bs()*350),n=>Ml(n.x,n.z)>7&&n.y>3.5&&n.y<312&&Sl(n.x,n.z,8).z>.22&&(n.x<150||n.y<250));au=ne.length;If(60,50,()=>Tl(210+Bs()*620,560-Bs()*760,2),n=>Ml(n.x,n.z)>6&&n.y<190&&Sl(n.x,n.z,8).y>.5);If(75,46,()=>Tl(-960+Bs()*560,620-Bs()*800,2),n=>Ml(n.x,n.z)>6&&n.y<150&&Sl(n.x,n.z,8).y>.6);for(let[n,t]of[[-208,592],[-92,470],[44,330],[196,430],[-24,176],[-360,210],[-196,318],[330,250],[96,545],[-372,-30],[150,160],[-300,452]])ne.push({x:n,z:t,y:0,size:2.1,turn:(Bs()-.5)*1.5,luck:Bs(),isBoat:!0});var Lf=({x:n,y:t,z:e,size:i,isBoat:s})=>s?{x:n,y:3,z:e}:{x:n+2.1*i,y:t+1.4*i,z:e+5.2*i},qr=[];for(let n=0;n<ne.length;n++)for(let t=n+1;t<ne.length;t++){let e=wl(ne[n],ne[t]);e>(t<au?128:ne[t].isBoat?250:175)||ne.some((i,s)=>s!==n&&s!==t&&wl(ne[n],i)**2+wl(ne[t],i)**2<e**2)||qr.push([n,t])}var Q2=(n,t)=>ne.map((e,i)=>[e,i]).filter(([e,i])=>i>=n&&i<t&&e.y<30).map(([,e])=>e),[Ag,Rg,Cg]=[Q2(0,au),ne.map((n,t)=>t).filter(n=>n>=au&&ne[n].x>0),ne.map((n,t)=>t).filter(n=>ne[n].x<-400)];function Pf(n,t,e,i){let s=n.flatMap(o=>t.map(a=>[o,a,wl(ne[o],ne[a])])).filter(([,,o])=>o<i).sort((o,a)=>o[2]-a[2]),r=new Set;for(let[o,a]of s){if(e===0)break;r.has(o)||r.has(a)||qr.some(([l,c])=>l===o&&c===a||l===a&&c===o)||(r.add(o).add(a),qr.push([o,a]),e--)}}Pf(Ag,Cg,5,620);Pf(Rg,Cg,5,1100);Pf(Ag,Rg.filter(n=>ne[n].y<40),3,420);var Re=(n,t=0,e=1)=>Math.min(e,Math.max(t,n)),_t=(n,t,e)=>n+(t-n)*e,mr=n=>(n=Re(n))*n*(3-2*n),Rt=(n,t,e)=>mr((e-n)/(t-n)),fe=(n,t,e)=>Math.exp(-(((n-t)/e)**2)),un=Math.PI*2;function Rl(n){let t=(Math.floor(n*7919)^2654435769)>>>0;return()=>{t=t+1831565813>>>0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}var J=Object.fromEntries("pelvis spine chest neck head armL foreL handL armR foreR handR legL shinL footL legR shinR footR skirtF skirtF2 skirtB skirtB2 skirtL skirtR tail tail2 lamp tool".split(" ").map((n,t)=>[n,t])),_5=Object.keys(J).length,Fg=["skin","coat","legs","accent","hair","shoe","apron","wood","glass","paper","lining","trim","metal"],pt=Object.fromEntries(Fg.map((n,t)=>[n,t])),tM={height:1.68,wide:1,belly:0,hunch:0,garment:"coat",hem:.36,flare:.06,head:"none",hair:"short",beard:0,moustache:!1,scarf:!1,shawl:!1,apron:!1,satchel:!1,roll:!1,cup:!1,stick:!1,glasses:!1,belt:!1,sleeves:"long",lampHand:1,gait:{},colors:{}},eM={skin:"#dca27f",coat:"#8a5a3c",legs:"#33364a",accent:"#c8553d",hair:"#3a2419",shoe:"#3b2a22",apron:"#eadfc6",wood:"#8f5f35",glass:"#c9c2a8",paper:"#efe4c9",lining:"#2a2230",trim:"#d9a441",metal:"#6b4a2a"},nM={nora:{height:1.72,garment:"jacket",hem:.8,flare:.035,hair:"bun",roll:!0,collar:!0,pockets:!0,cuffs:!0,gait:{step:1.08,quick:1.05,swing:1.1},colors:{skin:"#e3a585",coat:"#d08a22",legs:"#26395c",hair:"#c8934a",shoe:"#4d2f20",trim:"#8f5512",accent:"#e9d9b4"}},mira:{height:1.68,garment:"coat",hem:.3,flare:.075,hair:"long",satchel:!0,belt:!0,collar:!0,gait:{step:1,sway:.8,swing:.8},colors:{skin:"#d79a74",coat:"#17605a",legs:"#26283a",accent:"#e08a72",hair:"#4b2a18",shoe:"#40251f",wood:"#a9612a",trim:"#0f4643"}},tomas:{height:1.7,wide:1.14,belly:1,garment:"shirt",hem:.86,flare:0,head:"toque",hair:"short",moustache:!0,apron:!0,sleeves:"rolled",gait:{step:.9,sway:1.9,bounce:.8,lean:-.05},colors:{skin:"#cf8d66",coat:"#b23f2a",legs:"#4a4754",accent:"#f4ead4",apron:"#f1e5cb",hair:"#2c1a14",shoe:"#3a2a24"}},amara:{height:1.84,wide:.95,garment:"dress",hem:.05,flare:.13,hair:"curls",belt:!0,earrings:!0,sleeves:"wide",bands:!0,gait:{step:.95,sway:1.5,bounce:.6,lean:-.03,swing:.8},colors:{skin:"#7a452c",coat:"#c4304a",legs:"#6f1c33",accent:"#eea42a",shoe:"#5a2a1c",trim:"#f0b13c",hair:"#1c1210"}},jonas:{height:1.74,wide:1.06,belly:.35,hunch:.22,garment:"coat",hem:.42,flare:.05,head:"cap",hair:"short",beard:1,cup:!0,buttons:!0,collar:!0,piping:!0,lampHand:-1,gait:{step:.8,quick:.92,sway:1.3,lean:.06,swing:.6},colors:{skin:"#dd9c80",coat:"#24406e",legs:"#393b47",accent:"#24406e",hair:"#f0e9db",trim:"#eab13f",shoe:"#2e221e",metal:"#e9b84a",paper:"#f3efe4"}},ida:{height:1.5,wide:.94,hunch:1,garment:"dress",hem:.09,flare:.11,hair:"bun",shawl:!0,stick:!0,lampHand:-1,gait:{step:.55,quick:.95,sway:1.2,lean:.05,swing:.3},colors:{skin:"#e8b596",coat:"#4b3860",legs:"#33293f",accent:"#a9608f",hair:"#f2ece4",trim:"#e3b9a0",shoe:"#2b2028",wood:"#94602f"}},yuki:{height:1.61,wide:.93,garment:"coat",hem:.55,flare:.085,hair:"bob",scarf:!0,glasses:!0,pockets:!0,gait:{step:.98,quick:1.08,bounce:1.3},colors:{skin:"#f0c29f",coat:"#86aebc",legs:"#38335a",accent:"#dc3b2a",hair:"#201a26",shoe:"#5b2f2b",trim:"#5f8795",metal:"#3a2a2a"}}},iM=["#f0c4a2","#e3a987","#d79a74","#c98860","#a86b48","#7f4b30","#5c3524"],Df=["#b5482f","#d08a22","#24406e","#17605a","#7a3350","#86aebc","#c9b48a","#4b3860","#5d6b3a","#d9694f","#3d4a63","#93603a","#c4304a","#e0c690","#2f6f8a"],sM=["#26395c","#33364a","#4a4754","#3a2f3f","#4b3a2c","#2b3b3a","#5a4632"],rM=["#201a1e","#2c1a14","#4b2a18","#7a4420","#97391a","#c69045","#d8d0c4","#6b6460"],as=(n,t)=>n[Math.floor(t*n.length)%n.length];function oM(n,t){let e=Rl(n+11),i=as(t?["coat","jacket","dress","cloak"]:["coat","coat","jacket","dress","cloak","coat","jacket"],e()),s=as(["none","none","flat","beanie","none","hat","flat","none","beanie"],e()),r=!t&&e()<.2,o={skin:as(iM,e()),coat:as(Df,e()),legs:as(sM,e()),accent:as(Df,e()),hair:r?"#e9e2d6":as(rM,e()),trim:as(Df,e()),shoe:as(["#3b2a22","#5b2f2b","#2b2028"],e())};return{height:t?1.02+e()*.28:_t(1.56,1.84,e())-(r?.08:0),wide:.92+e()*.2,belly:t?.25:e()**3,hunch:r?.4+e()*.5:e()*.12,garment:i,hem:i==="jacket"?.78:i==="dress"?.06+e()*.3:.28+e()*.35,flare:i==="jacket"?.03:.05+e()*.09,head:s,hair:as(["short","bob","bun","long","curls","short"],e()),beard:!t&&i!=="dress"&&s!=="hat"&&e()<.3?.4+e()*.6:0,scarf:e()<.45,shawl:r&&e()<.5,belt:e()<.35,buttons:e()<.4,collar:e()<.6,satchel:e()<.2,apron:i==="dress"&&e()<.25,bands:i==="dress"&&e()<.5,gait:{step:.9+e()*.2,sway:.7+e()*.8,bounce:t?1.7:.7+e()*.6,quick:.94+e()*.14},colors:o}}function aM({who:n,seed:t=1,child:e=!1,height:i,look:s={},colors:r={},props:o=!0}){let a=n?nM[n]:oM(t,e);if(!a)throw new Error(`Nobody here is called ${n}`);let l={...tM,...a,...s,child:e};return i&&(l.height=i),o||Object.assign(l,{roll:!1,satchel:!1,cup:!1,stick:!1}),l.colors={...eM,...a.colors,...s.colors,...r},l.gait={step:1,bounce:1,sway:1,lean:0,swing:1,quick:1,...l.gait},l.seed=t+(n?n.length*13+n.charCodeAt(0):0),l}function lM(n){let t=n.height,e=n.child?Re((1.5-t)/.5):0,i=_t(.136,.121,e),s=t-i*2,r=s*_t(.606,.575,e),o=s*_t(.958,.945,e),a=t/1.68,l=_t(.158,.142,e)*n.wide*_t(1,a,.8),c=(o-r)*_t(.55,.6,e),u=c*.86,h=1+n.belly*.1,d=[l+c*.16*h,o-.03-c*.985,-.02],m=[d[0]+u*.03,d[1]-u*.985,d[2]+u*.15],x=([E,M,S])=>[-E,M,S],_=.078*_t(1,a,.7)*(1+n.belly*.2),p=.07*_t(1,a,.6),f=_t(p,r,.515),y=[];y[J.pelvis]=[0,r+.03*a,0],y[J.spine]=[0,_t(r,o,.3),-.01],y[J.chest]=[0,_t(r,o,.62),-.015],y[J.neck]=[0,o+.01,-.012],y[J.head]=[0,s+.03*a,0],y[J.armL]=[l,o-.03,-.012],y[J.foreL]=d,y[J.handL]=m,y[J.armR]=x(y[J.armL]),y[J.foreR]=x(d),y[J.handR]=x(m),y[J.legL]=[_,r,0],y[J.shinL]=[_,f,.012],y[J.footL]=[_,p,-.01],y[J.legR]=x(y[J.legL]),y[J.shinR]=x(y[J.shinL]),y[J.footR]=x(y[J.footL]);for(let E of["skirtF","skirtB","skirtL","skirtR"])y[J[E]]=[0,r+.03*a,0];return y[J.skirtF2]=[0,f,.09],y[J.skirtB2]=[0,f,-.09],y[J.tail]=[.05*a,o+.02,.1*a],y[J.tail2]=[.06*a,o-.17*a,.13*a],y[J.lamp]=[0,0,0],y[J.tool]=[0,0,0],{at:y,h:t,k:a,c:e,skull:i,top:s,hip:r,shoulder:o,sw:l,arm:c,fore:u,hx:_,ankle:p,knee:f,thigh:r-f,shin:f-p,wide:n.garment==="jacket"||n.garment==="shirt"?.05+n.belly*.08:.06+n.flare*1.6+n.belly*.08}}var Of=class{constructor(t,e){this.detail=t,this.random=Rl(e+5),this.points=[],this.normals=[],this.slots=[],this.shades=[],this.warms=[],this.bones=[],this.weights=[],this.index=[]}count(t,e=3){return Math.max(Math.max(3,Math.round(e*Math.min(1,this.detail/.3))),Math.round(t*this.detail))}net({cols:t,rows:e,at:i,paint:s,bind:r,flip:o=!1,open:a=!1,rough:l=.0016,from:c=0,to:u=un}){let h=Array.isArray(e)?e:Array.from({length:e+1},(E,M)=>M/e),d=a?t+1:t,m=this.points.length/3,x=[];for(let E of h)for(let M=0;M<d;M++)x.push(i(c+(u-c)*M/t,E,M,t));let _=[];for(let E=0;E+1<h.length;E++)for(let M=0;M<t;M++){let S=E*d+M,b=E*d+(M+1)%d,g=S+d,T=b+d,I=(M+E)%2?[S,b,g,b,T,g]:[S,b,T,S,T,g];_.push(...o?I.reverse():I)}let p=()=>{let E=x.map(()=>[0,0,0]);for(let M=0;M<_.length;M+=3){let[S,b,g]=[x[_[M]],x[_[M+1]],x[_[M+2]]],[T,I,A,P,N,F]=[b[0]-S[0],b[1]-S[1],b[2]-S[2],g[0]-S[0],g[1]-S[1],g[2]-S[2]],R=[I*F-A*N,A*P-T*F,T*N-I*P];for(let B=0;B<3;B++)for(let W=0;W<3;W++)E[_[M+B]][W]+=R[W]}for(let M of E){let S=Math.hypot(...M)||1;for(let b=0;b<3;b++)M[b]/=S}return E},f=p();l>0&&(x.forEach((E,M)=>{let S=x[M+(M%d===d-1?-1:1)],b=(this.random()-.5)*2*l*Re(Math.hypot(S[0]-E[0],S[1]-E[1],S[2]-E[2])/.009);for(let g=0;g<3;g++)E[g]+=f[M][g]*b}),f=p());let y=0;for(let E of h)for(let M=0;M<d;M++,y++){let S=c+(u-c)*M/t,[b,g=1,T=0]=s(S,E,x[y]);this.points.push(...x[y]),this.normals.push(...f[y]),this.slots.push(b),this.shades.push(g),this.warms.push(T);let I=r(x[y],S,E).filter(([,P])=>P>.004).sort((P,N)=>N[1]-P[1]).slice(0,4),A=I.reduce((P,[,N])=>P+N,0)||1;for(let P=0;P<4;P++)this.bones.push(I[P]?.[0]??0),this.weights.push((I[P]?.[1]??0)/A)}for(let E of _)this.index.push(m+E)}ball(t,e,{cols:i=12,rows:s=8,paint:r,bind:o,turn:a,rough:l}){let c=a?new vn().setFromEuler(new Mi(...a)):void 0,u=new G;this.net({cols:this.count(i,5),rows:this.count(s,3),paint:r,bind:o,rough:l,at:(h,d)=>{let m=.02+d*(Math.PI-.04);return u.set(Math.sin(h)*Math.sin(m)*e[0],-Math.cos(m)*e[1],Math.cos(h)*Math.sin(m)*e[2]),c&&u.applyQuaternion(c),[t[0]+u.x,t[1]+u.y,t[2]+u.z]}})}tube(t,{cols:e=12,rows:i,paint:s,bind:r,flat:o=1,rough:a,shape:l,inside:c=!1}){let u=zs(t.map(p=>[p[0],p[1],p[2],p[3],p[4]??1])),[h,d,m,x,_]=[new G,new G,new G,[],[]];this.net({cols:this.count(e,4),rows:i??this.count(t.length*4,t.length-1),paint:s,bind:r,rough:a,flip:!c,at:(p,f)=>{u(f,x),u(Math.min(1,f+.01),_);let y=u(Math.max(0,f-.01),[]);h.set(_[0]-y[0],_[1]-y[1],_[2]-y[2]).normalize(),d.set(1,0,0),Math.abs(h.x)>.9&&d.set(0,1,0),d.addScaledVector(h,-d.dot(h)).normalize(),m.crossVectors(h,d);let E=x[3],M=l?l(p,f):1,[S,b]=[Math.sin(p)*E*M,Math.cos(p)*E*x[4]*o*M];return[x[0]+d.x*S+m.x*b,x[1]+d.y*S+m.y*b,x[2]+d.z*S+m.z*b]}})}patch(t,[e,i],[s,r],{lift:o=.006,cols:a=6,rows:l=6,paint:c,bind:u,round:h=0}){let[d,m]=[this.count(a,2)+2,this.count(l,2)+2],x=.01,_=(f,y)=>Re((f-1)/(y-2)),p=(f,y,E)=>{let M=_t(e,i,f),S=_t(s,r,y);h&&(M=_t(M,(e+i)/2,h*(1-y)**4));let b=t(M,S),[g,T]=[t(M+x,S),t(M,S+x)],[I,A,P,N,F,R]=[g[0]-b[0],g[1]-b[1],g[2]-b[2],T[0]-b[0],T[1]-b[1],T[2]-b[2]],B=[A*R-P*F,P*N-I*R,I*F-A*N],W=Math.hypot(...B)||1;return b.map((V,U)=>V+B[U]/W*E)};this.net({cols:d,rows:m,open:!0,from:0,to:1,paint:c,bind:u,rough:6e-4,at:(f,y)=>{let[E,M]=[Math.round(f*d),Math.round(y*m)],S=E===0||M===0||E===d||M===m;return p(_(E,d),_(M,m),S?-.004:o)}})}};function zs(n){let t=n.length-1;return(e,i=[])=>{let s=Re(e)*t,r=Math.min(t-1,Math.floor(s)),o=s-r,[a,l,c,u]=[n[Math.max(0,r-1)],n[r],n[r+1],n[Math.min(t,r+2)]];for(let h=0;h<l.length;h++)i[h]=.5*(2*l[h]+(c[h]-a[h])*o+(2*a[h]-5*l[h]+4*c[h]-u[h])*o*o+(3*l[h]-a[h]-3*c[h]+u[h])*o*o*o);return i}}function cM(n,t){let e=new Of(t,n.seed),i=lM(n),{at:s,k:r,hip:o,shoulder:a,knee:l,ankle:c,top:u,skull:h,sw:d,arm:m,fore:x}=i,_=t>.6,p=Rl(n.seed+3),f=n.garment==="coat"||n.garment==="dress"||n.garment==="cloak",y=_t(1,r,.75)*_t(1,n.wide,.7),E=(O,k=1,w=0)=>()=>[O,k,w],M=(...O)=>()=>O.map(k=>[k,1/O.length]),S=Math.max(.03,n.hem*o),b=_t(o,a,.7),g=_t(o,a,.36),T=n.belly,I=n.hunch,A=n.garment==="dress"?.93:1,P=n.flare*(f?1.6:1),N=[o+.02,.158+T*.035+P*.35,.122+T*.07+P*.25,.128+T*.02+P*.3,.2],F=[...f?[[S,.165+P,.15+P*.8,.155+P,1],[_t(S,o,.45),.162+P*.75+T*.02,.14+P*.6+T*.035,.148+P*.7,.75]]:[[S,.163+P+T*.03,.128+P+T*.06,.132+P+T*.02,.35]],N,[g,(.138+T*.066)*A,.108+T*.105,.098+T*.01+I*.02,.05],[b,.158+T*.022,.118+T*.05-I*.01,.112+I*.055,0],[a-.045,.172,.092+T*.02,.112+I*.045,0],[a-.004,.148,.072,.092+I*.02,0],[a+.026,.082,.058,.07,0],[a+.045,.056,.05,.054,0]].map(([O,k,w,v,L])=>[O,k*y*(O>b-.01?d/(.158*y):1),w*y,v*y,L]),R=zs(F),B=[5+Math.floor(p()*3),8+Math.floor(p()*4),p()*9,p()*9],W=O=>.55*Math.sin(B[0]*O+B[2])+.45*Math.sin(B[1]*O+B[3]+Math.sin(O)*1.3),V=[],U=(O,k,w=1)=>{R(k,V);let[v,L,H,z,j]=V,[nt,Z]=[Math.sin(O),Math.cos(O)],$=.86,rt=w*(1+j*(n.garment==="dress"?.1:f?.07:.05)*W(O));return[Math.sign(nt)*Math.abs(nt)**$*L*rt,v+(f?j*.012*W(O+.4):0),Math.sign(Z)*Math.abs(Z)**$*(Z>0?H:z)*rt-.006-I*.012*Rt(g,b,v)]},q=O=>{let[k,w]=[0,1];for(let v=0;v<18;v++)R((k+w)/2,V)[0]<O?k=(k+w)/2:w=(k+w)/2;return k},Q=(O,k)=>{let w=O[1],v=Rt(_t(o,a,.42),_t(o,a,.75),w),L=Rt(o+.02,_t(o,a,.36),w)-v,H=Rt(a-.005,a+.05,w)*.7,z=Rt(o+.07*r,o-.1*r,w)*(f?1:.8),j=Rt(l+.1*r,l-.07*r,w),[nt,Z]=[Math.sin(k)**2,Math.cos(k)],$=Z>0?Z*Z:0,rt=Z<0?Z*Z:0;return[[J.neck,H],[J.chest,v-H],[J.spine,L],[J.pelvis,Math.max(0,1-v-L)*(1-z)],[J.skirtF,z*$*(1-j)],[J.skirtB,z*rt*(1-j)],[dt(k)?J.skirtL:J.skirtR,z*nt*(1-j*.88)],[J.skirtF2,z*j*($+(Z>0?nt*.88:0))],[J.skirtB2,z*j*(rt+(Z>0?0:nt*.88))]]},dt=O=>Math.sin(O)>=0,gt=(O,k)=>1-.2*Math.abs(Math.sin(O))**3*Rt(o-.1,o+.1,k)*Rt(a,b,k),Lt=F.length,K=pt.coat,ft=n.belt?[q(g-.022*r),q(g+.022*r)]:[2,2],xt=O=>{if(!n.bands)return!1;let k=(O-S)/r;return k>.045&&k<.075||k>.095&&k<.16||k>.18&&k<.195},Nt=[];if(n.bands)for(let O of[.045,.075,.095,.16,.18,.195])Nt.push(q(S+O*r)-.002,q(S+O*r)+.002);if(n.piping)for(let O of[.018,.038])Nt.push(q(S+O*r)-.002,q(S+O*r)+.002);let St=Array.from({length:e.count(f?26:20,8)+1},(O,k,w)=>k/e.count(f?26:20,8)),Zt=[...new Set([...St,..._?Nt:[]])].filter(O=>O>=0&&O<=1).sort((O,k)=>O-k);e.net({cols:e.count(44,9),rows:Zt,at:(O,k)=>U(O,k),bind:Q,rough:.0022*r,paint:(O,k,w)=>{let v=w[1],L=gt(O,v)*(.8+.2*Rt(S,S+.45*r,v))*(1-.3*sn(W(O))*Rt(o+.05,S,v));if(xt(v-(f?.012*W(O+.4):0)))return[pt.trim,L];let H=v-S-.012*W(O+.4)*(f?1:0);return n.piping&&H>.018*r&&H<.038*r?[pt.trim,L]:[K,L]}});function sn(O){return Re(-O)}t>.15&&e.net({cols:e.count(28,8),rows:_?2:1,flip:!0,rough:0,at:(O,k)=>{let w=U(O,k*.16,.965);return k===0?U(O,0,1):w},bind:Q,paint:(O,k)=>[pt.lining,.9-k*.5]});let Bt=(O,k,w,v,L)=>e.patch(U,[w,v],[q(O),q(k)],{bind:Q,...L});if((_||n.belt)&&n.belt&&e.net({cols:e.count(44,9),rows:[0,.2,.8,1],rough:0,bind:Q,at:(O,k)=>U(O,_t(ft[0],ft[1],k),k===0||k===1?.99:_?1.085:1.12),paint:E(n.garment==="dress"?pt.accent:pt.trim,.95)}),_){if(n.garment==="coat"||n.garment==="jacket"){Bt(S+.006,a-.035*r,-.02,.16,{cols:2,rows:18,lift:.007,paint:E(pt.coat,1.06)});for(let O=0;O<(n.buttons?5:4);O++){let k=U(.085,q(_t(o-.02,a-.07*r,O/(n.buttons?4:3))));e.ball([k[0],k[1],k[2]+.009],[.0095*r,.0095*r,.006],{cols:8,rows:5,rough:0,bind:()=>Q(k,.05),paint:E(n.buttons?pt.metal:pt.trim,1.1)})}if(n.buttons)for(let O=0;O<5;O++){let k=U(-.42,q(_t(o-.02,a-.07*r,O/4)));e.ball([k[0],k[1],k[2]+.006],[.0095*r,.0095*r,.006],{cols:8,rows:5,rough:0,bind:()=>Q(k,-.4),paint:E(pt.metal,1.1)})}}if(n.pockets){for(let O of[1,-1]){let k=f?o-.1*r:o-.075*r;Bt(k-.02*r,k+.095*r,O*.42,O*1,{lift:.009,paint:(w,v)=>[pt.coat,v>.8?.8:1.05],round:.12}),Bt(k+.075*r,k+.1*r,O*.4,O*1.02,{lift:.013,rows:2,paint:E(pt.trim,1)})}f||Bt(b-.06*r,b+.03*r,.45,.86,{lift:.008,paint:E(pt.coat,1.06)})}}if(n.apron){let O=f?Math.max(S+.1,o*.35):o*.56,k=f?U:(H,z)=>{let j=_t(O,a-.08*r,z),nt=U(H,q(Math.max(j,S))),Z=Re((o+.06-j)/(o*.5));return[nt[0]*(1+Z*.06),j,nt[2]+.012+Z*.012*(1+Math.sin(H*7))-Z*Z*.03]},w=(H,z)=>_t(.52,1.18,Rt(.78,.66,z))*(H*2-1),v=e.count(16,4)+2,L=e.count(20,5)+2;if(e.net({cols:v,rows:L,open:!0,from:0,to:1,rough:.001,bind:(H,z,j)=>Q(H,w(z,j)),at:(H,z)=>{let[j,nt]=[Re((H*v-1)/(v-2)),Re((z*L-1)/(L-2))],Z=H===0||H===1||z===0||z===1,$=k(w(j,nt),f?_t(q(O),q(b+.02),nt):nt),rt=Math.hypot($[0],$[2])||1,ot=Z?-.004:.012;return[$[0]+$[0]/rt*ot,$[1],$[2]+$[2]/rt*ot]},paint:(H,z)=>[pt.apron,(.9+.12*z)*(Math.abs(H-.5)>.47?.92:1)]}),_){f||e.net({cols:30,rows:[0,.3,.7,1],bind:Q,at:(H,z)=>{let j=U(H,q(g+(z-.5)*.028*r+.005),z===0||z===1?1:1.075);return[j[0],j[1],j[2]+.004]},paint:E(pt.apron,.82)});for(let H of[1,-1])e.tube([0,.35,.7,1].map(z=>{let j=_t(a-.09*r,a+.03*r,z),nt=U(H*_t(.5,1.7,z),q(j));return[nt[0]*1.03,nt[1]+.006,nt[2]+.012*(1-z),.0085,.6]}),{cols:6,bind:he(J.chest),paint:E(pt.apron,.85)})}}function he(O){return()=>[[O,1]]}let Le=.062*y*(1+T*.25),le=n.garment==="dress";for(let O of[1,-1]){let[k,w,v]=O>0?[J.legL,J.shinL,J.footL]:[J.legR,J.shinR,J.footR],L=i.hx*O,H=$=>{let rt=Rt(l+.05*r,l-.05*r,$[1]);return[[k,1-rt],[w,rt]]},z=le?.7:1;e.tube([[L,o-.01,0,Le*1.12],[L,_t(o,l,.5),.004,Le*1.02*z],[L,l,.012,Le*.9*z],[L,_t(l,c,.5),-.004,Le*.86*z],[L,c+.01,-.012,Le*(le?.6:.88)]],{cols:13,rows:e.count(12,5),bind:H,paint:($,rt)=>[pt.legs,.72+.28*rt-(rt>.97?.3:0)],rough:.002});let j=.95*_t(1,r,.85),nt=zs([[-.062,.001,.034,.034],[-.05,.036,.075,.04],[0,.043,.094,.041],[.05,.045,.07,.043],[.1,.05,.055,.047],[.142,.038,.042,.036],[.155,2e-4,.002,.002]]),Z=[];e.net({cols:e.count(14,6),rows:e.count(13,5),bind:()=>[[v,1]],rough:.001,flip:!0,at:($,rt)=>{nt(rt,Z);let[ot,D]=[Math.sin($),Math.cos($)],it=rt>.4?.008*Rt(.4,1,rt):0;return[L+ot*Z[1]*j*(D<0?1.04:.95)+O*.012*Rt(.3,1,rt),(D>0?Z[2]*D**.8*j+.02:.02+D*.02)+it,(Z[0]+.004)*j]},paint:($,rt,ot)=>[pt.shoe,ot[1]<.016?.55:.95+.12*fe(rt,.85,.12)]}),e.tube([[L,c+.045*r,-.012,.045*j],[L,c+.01,-.01,.043*j],[L,.03,-.004,.036*j]],{cols:11,rows:_?3:[0,1],bind:()=>[[v,1]],paint:E(pt.shoe,.9)})}let je=n.sleeves==="rolled",Ne=n.sleeves==="wide"?1:n.garment==="cloak"?.7:0;for(let O of[1,-1]){let[k,w,v]=O>0?[J.armL,J.foreL,J.handL]:[J.armR,J.foreR,J.handR],[L,H,z]=[s[k],s[w],s[v]],j=.05*y*(1+T*.12)*(n.shawl||n.garment==="cloak"?.86:1),nt=(ht,mt,yt)=>ht.map((Ot,ut)=>_t(Ot,mt[ut],yt)),Z=ht=>{let mt=Rt(H[1]+.045*r,H[1]-.045*r,ht[1]);return[[k,1-mt],[w,mt]]},rt=[[...[L[0]-O*.05*r,L[1]+.014*r,L[2]],.004],[L[0]-O*.026*r,L[1]-.004*r,L[2],j*.86,1.2],[...nt(L,H,.13),j*1.12,1.16],[...nt(L,H,.55),j*1.04,1.08],[...H,j*.96],...je?[[...nt(H,z,.1),j*1.08]]:[[...nt(H,z,.5),j*_t(.92,1.1,Ne),_t(1,1.25,Ne)],[...nt(H,z,.93),j*_t(.84,1.25,Ne),_t(1,1.6,Ne)]]];e.tube(rt,{cols:13,rows:e.count(18,6),bind:Z,rough:.002,paint:(ht,mt)=>[pt.coat,(.86+.16*Rt(0,.4,mt))*(Math.sin(ht)*O<-.3?.82:1)*(je&&mt>.93?1.12:1)]});let ot=rt[rt.length-1];if(_){let ht=je?nt(H,z,.02):nt(H,z,.78),mt=n.cuffs||n.piping||n.bands?pt.trim:pt.coat;(!Ne||n.bands)&&e.tube([[...ht,ot[3]*.985],[...nt(ht,ot.slice(0,3),.1),ot[3]*1.1],[...nt(ht,ot.slice(0,3),.95),ot[3]*1.1],[...nt(ht,ot.slice(0,3),1.04),ot[3]*.9]].map(yt=>[...yt,ot[4]??1]),{cols:13,rows:[0,.33,.66,1],bind:Z,paint:E(je?pt.coat:mt,1.05),rough:8e-4}),e.tube([[...ot.slice(0,3),ot[3]*.98,ot[4]??1],[...nt(ot.slice(0,3),H,.06),ot[3]*.8,ot[4]??1],[...nt(ot.slice(0,3),H,.2),.002]],{cols:13,rows:3,bind:Z,paint:E(pt.lining,.8),rough:0,inside:!0})}e.tube([[...nt(H,z,je?.02:.6),.034*y*(je?1.05:1)],[...nt(H,z,.6),.032*y],[...z,.0235*y],[z[0],z[1]-.014,z[2]+.002,.024*y]],{cols:10,rows:_?4:[0,1],bind:he(w),paint:E(pt.skin,.96)});let D=1*_t(1,r,.75),it=-O,ct=[[z[0],z[1]+.012,z[2],.021*D,1.05],[z[0],z[1]-.024*D,z[2]+.004,.0205*D,1.75],[z[0]+it*.002,z[1]-.06*D,z[2]+.008,.019*D,2.05],[z[0]+it*.012*D,z[1]-.094*D,z[2]+.012,.0165*D,2],[z[0]+it*.028*D,z[1]-.122*D,z[2]+.012,.0125*D,1.95],[z[0]+it*.036*D,z[1]-.132*D,z[2]+.012,.003,1.6]];e.tube(ct,{cols:14,rows:e.count(12,4),bind:he(v),rough:8e-4,paint:(ht,mt)=>[pt.skin,1-.1*Rt(.5,1,mt)*(.5+.5*Math.cos(Math.cos(ht)*9)),.25*Rt(.6,1,mt)]}),_&&e.tube([[z[0]+it*.004,z[1]-.018*D,z[2]+.02*D,.012*D],[z[0]+it*.012*D,z[1]-.045*D,z[2]+.041*D,.0125*D],[z[0]+it*.022*D,z[1]-.072*D,z[2]+.047*D,.01*D],[z[0]+it*.026*D,z[1]-.082*D,z[2]+.046*D,.002]],{cols:8,rows:7,bind:he(v),paint:E(pt.skin,.98),rough:5e-4})}let Qt=[0,u+h*.98,.012*r],Pe=h*.76,dn=h*.86,pe=he(J.head),Dn=n.child,rn=(O,k,w=0,v=1)=>{let L=Math.sqrt(Math.max(0,1-Math.abs(k)**2.25)),H=Math.cos(O),z=Math.sin(O),j=Math.atan2(z,H),nt=_t(Dn?.86:.74,1,Rt(-1,.05,k)),Z=z*Pe*L*nt,$=H*dn*L*(H>0?_t(.93,1,Rt(-1,-.2,k)):_t(.72,1.06,Rt(-.9,.2,k)));if(v&&H>0){let ot=fe(j,0,.17)*(k<-.16?Rt(-.27,-.16,k):Rt(.3,-.16,k))*h*(Dn?.13:.235),D=(fe(j,.4,.2)+fe(j,-.4,.2))*fe(k,.02,.12)*h*.014,it=fe(j,0,.75)*fe(k,.27,.09)*h*.045,ct=fe(j,0,.3)*(fe(k,-.43,.05)-.8*fe(k,-.5,.03)+fe(k,-.56,.05))*h*.028,ht=fe(j,0,.4)*fe(k,-.8,.16)*h*.07,mt=(fe(j,.72,.3)+fe(j,-.72,.3))*fe(k,-.2,.2)*h*.03;$+=ot+it+ht+ct-D+mt*.6,Z+=Math.sign(z)*mt}let rt=Math.hypot(Z/Pe,$/dn,k)||1;return[Qt[0]+Z+Z/Pe/rt*w,Qt[1]+k*h+k/rt*w,Qt[2]+$+$/dn/rt*w]},qn=O=>O-.6*Math.sin(O),Y=(O,k=1)=>Array.from({length:O+1},(w,v)=>-Math.cos((.02+v/O*(1-.03))*Math.PI)*k);if(e.net({cols:e.count(48,9),rows:Y(_?e.count(44,8):e.count(18,6)),rough:3e-4,bind:pe,at:(O,k)=>rn(qn(O),k),paint:(O,k)=>{let w=qn(O),v=Math.atan2(Math.sin(w),Math.cos(w)),L=(fe(v,.4,.17)+fe(v,-.4,.17))*fe(k,.075,.075),H=_?fe(v,0,.19)*fe(k,-.5,.03):0,z=(fe(v,.62,.28)+fe(v,-.62,.28))*fe(k,-.2,.17);return[pt.skin,1-L*.2-H*.4-.22*Rt(-.6,-1,k),z*.62+L*.3+.1+fe(v,0,.16)*fe(k,-.14,.1)*.5+H*.7]}}),_)for(let O of[1,-1]){e.tube([[.25,.035,.3],[.33,0,1],[.44,-.012,1.1],[.55,.012,1],[.62,.04,.3]].map(([w,v,L])=>[...rn(O*w,v,3e-4),.0021*L*h/.13]),{cols:6,rows:10,bind:pe,paint:E(pt.skin,.2),rough:0});let k=n.moustache||n.beard?1.7:1;(!n.glasses||k>1)&&e.tube([[.2,.235,.35],[.34,.275,1],[.52,.28,.9],[.68,.225,.25]].map(([w,v,L])=>[...rn(O*w,v,5e-4),.0031*k*L*h/.13,1.2]),{cols:6,rows:9,bind:pe,paint:E(pt.hair,.9),rough:0})}if(e.tube([[0,u+h*.5,-.004,.047*y],[0,a+.02,-.01,.05*y],[0,a-.03,-.012,.062*y]],{cols:14,rows:_?4:[0,1],bind:O=>[[J.neck,.6],[O[1]>a+.05?J.head:J.chest,.4]],paint:(O,k)=>[pt.skin,.72+.1*k]}),_&&!["bob","long"].includes(n.hair))for(let O of[1,-1]){let k=rn(O*1.62,0,.004);e.ball(k,[h*.07,h*.2,h*.13],{cols:9,rows:7,turn:[.12,O*-.35,O*.12],bind:pe,paint:(w,v)=>[pt.skin,.9,.5],rough:4e-4}),n.earrings&&e.ball([k[0]+O*.006,k[1]-h*.33,k[2]+.002],[.011,.017,.007],{cols:8,rows:6,bind:pe,paint:E(pt.trim,1.15),rough:0})}let En=(O,k,w,{rows:v=36,cols:L=56,paint:H,bind:z=pe,low:j=-1,move:nt,rough:Z=.0018}={})=>{let $=e.count(v,8),rt=ot=>_?ot-.42*Math.sin(ot):ot;e.net({cols:e.count(L,9),rows:Y($).map(ot=>Math.max(j,ot)),rough:Z*(_?1:.5),bind:z,at:(ot,D)=>{ot=rt(ot);let it=Math.atan2(Math.sin(ot),Math.cos(ot)),ct=O(it,D),ht=rn(ot,D,_t(-.018,typeof k=="function"?k(it,D):k,ct),0);return nt?nt(ht,it,D):ht},paint:H?(ot,D)=>(ot=rt(ot),H(Math.atan2(Math.sin(ot),Math.cos(ot)),D)):(ot,D)=>[w,.86+.16*Rt(-.2,.9,D)+.06*Math.sin(ot*13)]})},ze=(O,k)=>{let w=Math.sin(O)*Math.sqrt(Math.max(0,1-k*k));return Math.abs(w)<.035?-1.6:Math.sin(Math.abs(w)*34+k*2)},He=(O,k=11)=>.0026*Math.sin(O*k+1.3*Math.sin(O*3))*(_?1:0);if(n.hair!=="none"||n.head==="none"){let O=n.hair==="none"?"short":n.hair,k=["cap","flat","beanie","hat","toque"].includes(n.head)?.55:1;if(O==="short"&&En((w,v)=>{let L=Math.abs(w),H=L<.95?.44+.1*Math.sin(w*1.5+.6):L<1.42?_t(.42,-.16,Rt(.95,1.3,L)):L<1.85?.2:_t(0,-.62,Rt(1.85,2.3,L));return Rt(H-.05,H+.09,v)},(w,v)=>h*k*(.11+.12*Rt(.2,.8,v)+.1*fe(w,.45,.9)*fe(v,.66,.26))+(_?.0042*Math.sin(w*7+v*6)*Rt(.98,.7,v)*Rt(.1,.5,v+Math.abs(w)*.3):0),pt.hair,{rows:42,move:(w,v,L)=>[w[0]+.01*Rt(.3,1,L),w[1],w[2]],paint:(w,v)=>[pt.hair,.88+.1*Rt(0,.9,v)+.12*Math.sin(w*7+v*6)*Rt(.98,.7,v)]}),O==="bob"||O==="long"){let w=O==="bob"?-.72:-1;En((v,L)=>{let H=Math.abs(v),z=H<.78?.36:_t(.36,-1.2,Rt(.78,.98,H));return Rt(z-.03,z+.07,L)},(v,L)=>h*(k*.12+.1*Rt(.5,-.5,L)+.05)+He(v,14),pt.hair,{rows:40,low:w,move:(v,L,H)=>{let z=Rt(.55,.95,Math.abs(L)),j=Rt(0,-1,H)*z,nt=O==="bob"?.02:.85,Z=Math.sqrt(Math.max(.02,1-Math.min(0,H)**2)),$=_t(1,Re(.95/Z,1,O==="bob"?2.4:2.1),j);return[v[0]*$,v[1]-j*h*nt,(v[2]-Qt[2])*$+Qt[2]-j*(O==="bob"?0:.012)]},paint:(v,L)=>[pt.hair,.9+.3*fe(L,.42,.13)+.08*Math.sin(v*14)-(L<-.93?.4:0)]})}O==="bun"&&(En((w,v)=>{let L=Math.abs(w),H=L<1.25?_t(.5,.2,Rt(0,1.2,L)):_t(.1,-.5,Rt(1.25,2.2,L));return Rt(H-.05,H+.1,v)},(w,v)=>h*(.1+.05*fe(v,.55,.3))*k+(_?.003*ze(w,v):0),pt.hair,{rows:44,rough:8e-4,paint:(w,v)=>[pt.hair,.9+.09*ze(w,v)]}),e.ball([0,Qt[1]+h*.62,Qt[2]-dn*1.12],[h*.42,h*.38,h*.36],{cols:14,rows:9,turn:[.5,0,0],bind:pe,paint:(w,v)=>[pt.hair,.9+.12*Math.sin(w*3+v*9)]}),_&&e.tube([[-.05*r,Qt[1]+h*.8,Qt[2]-dn*1.2,.002],[-.045*r,Qt[1]+h*.78,Qt[2]-dn*1.2,.004],[.06*r,Qt[1]+h*.45,Qt[2]-dn*1.12,.0035],[.066*r,Qt[1]+h*.43,Qt[2]-dn*1.12,.002]],{cols:6,rows:5,bind:pe,paint:E(pt.trim,1),rough:0})),O==="curls"&&En((w,v)=>{let L=Math.abs(w),H=L<.9?.42:_t(.42,-.55,Rt(.9,1.3,L));return Rt(H-.06,H+.12,v)},(w,v)=>h*(k<1?.03+.3*Rt(.3,.05,v):1)*(.42+.05*Math.sin(w*7+v*5)+.05*Math.sin(v*13-w*4)),pt.hair,{rough:.006})}if(n.beard){let O=n.beard;En((k,w)=>{let v=Math.abs(k),L=v<.36?-.4+.1*Rt(0,.36,v):_t(-.3,.18,Rt(.36,1.3,v)),H=fe(k,0,.17)*fe(w,-.5,.045);return Rt(L+.06,L-.08,w)*Rt(1.62,1.42,v)*(1-H*.9)},(k,w)=>h*(.1+.3*O*fe(w,-.75,.4))+He(k,17),pt.hair,{rows:40,move:(k,w,v)=>{let L=Rt(-.4,-1,v)*Rt(1.4,.5,Math.abs(w));return[k[0]*(1+.1*L),k[1]-L*h*.5*O,k[2]+L*h*.1]},paint:(k,w)=>[pt.hair,.94+.09*Math.sin(k*17+w*4)]})}if(n.moustache||n.beard)for(let O of[1,-1]){let k=n.moustache?1.15:1;e.tube([[.02,-.335,.03,.035],[.2,-.36,.07,.085],[.42,-.42,.055,.06],[.6*k,-.42+(n.moustache?.03:-.05),.04,.012]].map(([w,v,L,H])=>[...rn(w*O,v,L*h),H*h*k]),{cols:8,rows:e.count(8,3),bind:pe,paint:E(pt.hair,n.beard?1.04:1),rough:8e-4})}if(n.roll&&_){let[O,k]=[rn(1.45,.2,.008),rn(2,.24,.02)].map(([L,H,z])=>[-L,H,z]),[w,v]=[O.map((L,H)=>L+(O[H]-k[H])*.62),O.map((L,H)=>L+(O[H]-k[H])*.84)];e.tube([[...k,.0045],[...O,.0045],[...w,.0045]],{cols:6,rows:3,bind:pe,paint:E(pt.trim,2.1),rough:0}),e.tube([[...w,.0045],[...v,8e-4]],{cols:6,rows:2,bind:pe,paint:(L,H)=>[H>.9?pt.lining:pt.paper,1],rough:0})}if(n.glasses)for(let O of[1,-1]){if(!_)break;let k=rn(O*.42,.06,.018),[w,v]=[h*.235,O*.24];e.tube(Array.from({length:13},(H,z)=>{let j=z/12*un,nt=Math.cos(j)*w;return[k[0]+nt*Math.cos(v),k[1]+Math.sin(j)*w*.96,k[2]-nt*Math.sin(v)+.004,.0034]}),{cols:6,rows:26,bind:pe,paint:E(pt.metal),rough:0});let L=[k[0]+O*w*Math.cos(v),k[1]+.008,k[2]-w*Math.abs(Math.sin(v))];e.tube([[...L,.003],[O*(Pe+.008),Qt[1]+.012,Qt[2]+.02,.003],[O*(Pe+.004),Qt[1]+.005,Qt[2]-.03,.002]],{cols:5,rows:4,bind:pe,paint:E(pt.metal),rough:0}),O>0&&e.tube([[-.016,k[1]+.006,k[2]+.004,.003],[0,k[1]+.012,k[2]+.01,.003],[.016,k[1]+.006,k[2]+.004,.003]],{cols:5,rows:4,bind:pe,paint:E(pt.metal),rough:0})}let vt=(O,k,w)=>{let[v,L]=[O[1]-Qt[1],O[2]-Qt[2]];return[O[0]+w*v,O[1]-k*L-w*O[0],O[2]+k*v]},Fe=(O,{cols:k=30,slot:w,bind:v=pe,turn:L=[0,0],squash:H=[1,1],paint:z,wave:j=()=>0,rows:nt})=>{let Z=zs(O.map(([rt,ot,D=0])=>[rt,ot,D])),$=[];e.net({cols:e.count(k,7),rows:nt??e.count(O.length*3.2,O.length),bind:v,rough:.0014,at:(rt,ot)=>{Z(ot,$);let D=1+j(rt,ot);return vt([Math.sin(rt)*$[1]*h*H[0]*D,Qt[1]+$[0]*h,Qt[2]+Math.cos(rt)*$[1]*h*H[1]*D+$[2]*h],...L)},paint:z??((rt,ot)=>[w,.86+.2*ot])})};if(n.head==="flat"){Fe([[.34,.86],[.46,1,.02],[.72,1.07,.05],[.98,.86,.04],[1.08,.4,0],[1.09,.02,0]],{slot:pt.accent,squash:[.96,1.14],turn:[-.04,.04],paint:(k,w)=>[pt.accent,.78+.26*w+.05*Math.sin(k*8)]});let O=e.count(14,5);for(let k of[0,1])e.net({cols:O,rows:e.count(4,2),open:!0,from:-.95,to:.95,flip:!k,rough:6e-4,bind:pe,at:(w,v)=>[Math.sin(w)*h*.95,Qt[1]+h*(.52-v*.16-k*.05),Qt[2]+Math.cos(w)*h*(1+v*.4*Math.cos(w))],paint:E(pt.accent,k?.45:.9)})}if(n.head==="cap"){Fe([[.34,.84],[.41,.91],[.66,.95],[.7,.97]],{slot:pt.trim,squash:[.97,1.12],turn:[-.12,0],rows:4,paint:(k,w)=>[pt.trim,.95]}),Fe([[.64,.93],[.75,1.05],[.98,1.25],[1.09,1.19],[1.17,.7],[1.18,.02]],{slot:pt.accent,squash:[.97,1.08],turn:[-.12,.03],paint:(k,w)=>[pt.accent,.72+.4*w]});let O=e.count(16,6);for(let k of t>.15?[0,1]:[0])e.net({cols:O,rows:e.count(5,2),open:!0,from:-1.05,to:1.05,flip:!k,rough:6e-4,bind:pe,at:(w,v)=>{let L=.92+v*.52*Math.cos(w*.9)**.7;return vt([Math.sin(w)*h*.95*(.92+v*.1),Qt[1]+h*(.42-v*.17-(1-Math.cos(w))*.05-k*.035),Qt[2]+Math.cos(w)*h*L*1.1],-.12,0)},paint:E(pt.lining,k?.6:1.5)});_&&e.ball(vt([0,Qt[1]+h*.86,Qt[2]+h*1.2],-.12,0),[h*.13,h*.13,h*.05],{cols:10,rows:6,bind:pe,paint:E(pt.metal,1.1),rough:0})}if(n.head==="toque"&&(Fe([[.3,.82],[.36,.93],[.74,.96],[.8,.9]],{slot:pt.accent,squash:[.95,1.12],turn:[-.14,.05],paint:(O,k)=>[pt.accent,.92]}),Fe([[.74,.9],[.86,1.12],[1.12,1.34],[1.42,1.22],[1.6,.72],[1.62,.02]],{slot:pt.accent,squash:[.97,1.06],turn:[-.2,.12],wave:(O,k)=>.05*Math.sin(O*9)*fe(k,.35,.35),paint:(O,k)=>[pt.accent,.78+.26*k+.07*Math.sin(O*9)]})),n.head==="beanie"&&(Fe([[.18,.84],[.22,.98],[.5,1],[.55,.92]],{slot:pt.accent,squash:[.92,1.06],turn:[-.1,0],wave:O=>.012*Math.sin(O*24),paint:O=>[pt.accent,.85+.1*Math.sin(O*24)]}),Fe([[.5,.94],[.8,.9],[1.14,.62],[1.3,.2],[1.32,.02]],{slot:pt.accent,squash:[.92,1.06],turn:[-.1,0],wave:O=>.012*Math.sin(O*16)}),e.ball([0,Qt[1]+h*1.36,Qt[2]-.016],[h*.22,h*.2,h*.22],{cols:9,rows:6,bind:pe,paint:E(pt.trim),rough:.004})),n.head==="hat"){let O=(k,w)=>w<.4?.03*Math.sin(k*2+1):0;Fe([[.36,.86],[.3,1.1],[.27,1.55],[.31,1.56],[.4,1.1],[.5,.9],[.62,.88],[1.05,.8],[1.18,.6],[1.12,.02]],{slot:pt.accent,squash:[.95,1.08],turn:[-.14,.05],wave:O,paint:(k,w)=>w>.5&&w<.66?[pt.trim,.9]:[pt.accent,w<.2?.55:.95]})}if(n.collar&&_&&e.net({cols:34,rows:7,open:!0,from:.3,to:un-.3,rough:8e-4,bind:O=>[[J.chest,.7],[J.neck,.3]],at:(O,k)=>{let w=Math.min(O,un-O),v=fe(w,.42,.28),L=Math.sin(k*Math.PI*.5),H=Math.sin(k*Math.PI)*.034*r;return[Math.sin(O)*(.06+L*.044)*y*1.02,a+.026*r+H-k*k*(.032+.045*v)*r,Math.cos(O)*(.056+L*(.032+.036*v))*y+.004]},paint:(O,k)=>[n.piping?pt.trim:pt.coat,.85+.22*k]}),n.scarf){let O=e.count(12,5),k=(j,nt,Z,$,rt)=>e.net({cols:e.count(36,8),rows:O,rough:.0025,bind:ot=>[[J.neck,.45],[J.chest,.4],[J.head,.15]],at:(ot,D)=>{let it=D*un,ct=$*(1+.1*Math.sin(ot*5+rt)+.08*Math.sin(it*3+ot*4));return[Math.sin(ot)*(nt+Math.cos(it)*ct)*1.05,Z+Math.sin(it)*ct*1.15+.012*r*Math.sin(ot*2+rt)-.012*r*Math.cos(ot),Math.cos(ot)*(nt+Math.cos(it)*ct)*1.02-.004]},paint:(ot,D)=>[pt.accent,.84+.14*Math.cos(D*un)+.08*Math.sin(ot*5+rt+D*12)]});k(0,.084*r,a+.02*r,.04*r,0),k(1,.074*r,a+.07*r,.034*r,2.2);let[w,v,L]=s[J.tail],H=.4*r,z=.42;e.tube([[w-.01,v+.02,L-.02,.012*r,z],[w,v-.01,L+.004,.036*r,.62],[w+.006,v-H*.4,L+.03*r,.046*r,z],[w+.01,v-H*.8,L+.028*r,.05*r,z*.8],[w+.01,v-H*.99,L+.026*r,.05*r,z*.7],[w+.01,v-H,L+.026*r,.004*r,z]],{cols:12,rows:e.count(16,6),bind:j=>{let nt=Rt(v-.12*r,v-.24*r,j[1]);return[[J.tail,1-nt],[J.tail2,nt]]},shape:(j,nt)=>1+.07*Math.sin(j*4+nt*3),paint:(j,nt)=>_&&(nt>.74&&nt<.79||nt>.84&&nt<.89)?[pt.paper,.98]:[pt.accent,.86+.14*nt]})}if(n.shawl){let O=[],k=zs([[a+.075*r,.066,.06,.075],[a+.03*r,.1,.086,.1],[a+.012*r,.196,.112,.138],[a-.05*r,.25,.142,.168],[_t(a,o,.4),.262,.162,.185],[_t(a,o,.64),.272,.172,.19],[_t(a,o,.655),.262,.165,.18]].map(([w,...v])=>[w,...v.map(L=>L*y)]));if(e.net({cols:e.count(48,10),rows:e.count(24,7),flip:!0,rough:.0025,at:(w,v)=>{k(v,O);let[L,H]=[Math.sin(w),Math.cos(w)],z=Rt(.3,1,v),j=z*(.24*r*Math.max(0,-H)**5+.13*r*fe(Math.atan2(L,H),.16,.34)-.05*r*Math.abs(L)),nt=1+z*.04*Math.sin(w*8+v*2)+.03*fe(Math.atan2(L,H)+v*.3,.2,.2);return[L*O[1]*nt,O[0]-j,H*(H>0?O[2]:O[3])*nt-.012-I*.02*(1-z*.6)]},bind:(w,v)=>{let L=Rt(_t(o,a,.3),_t(o,a,.66),w[1]),H=Rt(.35,.8,Math.abs(Math.sin(v)))*Rt(a+.03,a-.07,w[1])*.9;return[[J.chest,L*(1-H)],[J.spine,(1-L)*(1-H)],[dt(v)?J.armL:J.armR,H]]},paint:(w,v)=>{let L=_&&(v>.72&&v<.77||v>.81&&v<.9),H=Math.sin(w*24)>0;return L&&(v<.8||H)?[pt.trim,.97]:[pt.accent,.8+.2*Rt(0,.5,v)+.05*Math.sin(w*8+v*2)]}}),_)for(let w=0;w<44;w++){let v=w/44*un,L=Math.cos(v);k(.97,O);let H=.24*r*Math.max(0,-L)**5+.13*r*fe(Math.atan2(Math.sin(v),L),.16,.34)-.05*r*Math.abs(Math.sin(v)),z=[Math.sin(v)*O[1]*.985,O[0]-H,L*(L>0?O[2]:O[3])*.985-.014],j=Rt(.35,.8,Math.abs(Math.sin(v)))*.9;e.tube([[...z,.0055],[z[0]*1.01,z[1]-.022*r,z[2]*1.01,.005],[z[0]*1.015,z[1]-.045*r,z[2]*1.015,.002]],{cols:4,rows:2,rough:0,bind:()=>[[J.spine,1-j],[dt(v)?J.armL:J.armR,j]],paint:E(pt.accent,.75)})}}if(n.garment==="cloak"){let O=[],k=zs([[a+.05*r,.07,.066,.08],[a-.01*r,.15,.1,.12],[a-.08*r,.225,.13,.16],[g,.255,.165,.19],[_t(o,g,.1),.275,.185,.215],[_t(o,g,.07),.262,.175,.2]].map(([w,...v])=>[w,...v.map(L=>L*y)]));e.net({cols:e.count(40,9),rows:e.count(16,6),flip:!0,rough:.002,at:(w,v)=>{k(v,O);let L=1+.05*Rt(.3,1,v)*Math.sin(w*7+1);return[Math.sin(w)*O[1]*L,O[0],Math.cos(w)*(Math.cos(w)>0?O[2]:O[3])*L-.008]},bind:(w,v)=>{let L=Rt(_t(o,a,.3),_t(o,a,.7),w[1]),H=Math.sin(v)**2*Rt(a,a-.12,w[1])*.45;return[[J.chest,L*(1-H)],[J.spine,(1-L)*(1-H)],[dt(v)?J.armL:J.armR,H]]},paint:(w,v)=>[pt.coat,1.06-.12*v+.05*Math.sin(w*7+1)]})}if(n.satchel){let O=(.19+n.flare*.5)*y,k=o-.03*r,w=L=>[[J.pelvis,.75],[J.skirtL,.25]],v=(L,H,z,j,nt,Z,$,rt,ot=.35)=>e.net({cols:e.count(20,8),rows:e.count(8,4),rough:.001,bind:w,at:(D,it)=>{let ct=it*Math.PI,[ht,mt]=[Math.sin(D),Math.cos(D)],yt=Math.sin(ct)**ot,Ot=ut=>Math.sign(ut)*Math.abs(ut)**.4;return[L+Ot(ht)*j*yt,H-Ot(Math.cos(ct))*nt,z+Ot(mt)*Z*yt]},paint:E($,rt)});v(O+.02*r,k-.03*r,.01,.036*r,.09*r,.12*r,pt.wood,.88),v(O+.032*r,k+.012*r,.01,.034*r,.052*r,.127*r,pt.wood,1.08),_&&e.ball([O+.068*r,k-.03*r,.01],[.006,.014,.011],{cols:8,rows:5,bind:w,paint:E(pt.trim,2.2),rough:0});for(let[L,H,z]of[[1.25,-.75,1],[1.9,3.85,-1]]){let j=Array.from({length:9},(nt,Z)=>{let $=Z/8,rt=_t(k+.05*r,a+.012*r,$),ot=U(_t(L,H,$),q(rt),1.05);return[ot[0]+($<.15?.012:0),ot[1]+.008*$,ot[2]+z*.004,.0125*r,.35]});e.tube(j,{cols:6,rows:e.count(20,8),rough:0,bind:nt=>Q(nt,0).filter(([Z])=>![J.neck,J.skirtF,J.skirtF2].includes(Z)).concat([[J.chest,.01]]),paint:E(pt.wood,.8)})}}if(n.roll){let O=d+.022*r,k=a-.155*r,w=L=>[O+.02*L,k+L*.1,L-.02],v=()=>[[J.chest,1]];e.tube([[...w(-.27),.03*r],[...w(-.26),.034*r],[...w(0),.0335*r],[...w(.33),.034*r],[...w(.34),.031*r]],{cols:18,rows:e.count(10,4),bind:v,rough:8e-4,paint:(L,H)=>[pt.paper,.92+.08*Math.cos(L*1+1)]});for(let[L,H]of[[.34,-.05],[-.27,.05]])e.tube([[...w(L),.031*r],[...w(L+H*.1),.022*r],[...w(L+H),.012*r],[...w(L+H*1.1),.001]],{cols:14,rows:4,bind:v,rough:0,paint:(z,j)=>[j>.5?pt.lining:pt.paper,j>.3?.55:.8]});if(_)for(let L of[-.12,.2])e.tube([[...w(L),.034*r],[...w(L+.004),.037*r],[...w(L+.012),.037*r],[...w(L+.016),.034*r]],{cols:16,rows:3,bind:v,rough:0,paint:E(pt.trim,1.1)})}if(n.cup){let O=he(J.tool),k=zs([[-.045,.024],[-.043,.036],[0,.0395],[.045,.043],[.048,.041],[.044,.038],[.02,.036],[.018,.001]]),w=[];e.net({cols:e.count(20,8),rows:e.count(20,7),bind:O,rough:4e-4,at:(v,L)=>(k(L,w),[Math.sin(v)*w[1],w[0],Math.cos(v)*w[1]]),paint:(v,L)=>L>.86?[pt.wood,.7]:L>.45&&L<.72?[pt.accent,.95]:[pt.paper,1]}),e.tube([[.036,.028,0,.0055],[.066,.022,0,.0055],[.07,-.008,0,.0055],[.036,-.024,0,.0055]],{cols:6,rows:9,bind:O,paint:E(pt.paper),rough:0})}if(n.stick){let O=o*.93,k=he(J.tool);e.tube([[0,.012,.07,.006],[0,.03,.05,.0135],[0,.036,0,.0145],[0,.022,-.035,.0135],[0,-.05,-.034,.012],[.004,-O*.5,-.01,.0115],[0,-O+.02,0,.01],[0,-O,0,.007]],{cols:8,rows:e.count(24,8),bind:k,paint:(w,v)=>[v>.96?pt.lining:pt.wood,1-.1*Math.sin(v*40)],rough:.0014})}{let O=n.child?.8:1,k=he(J.lamp),w=e.points.length/3,v=(L,H,z=16)=>{let j=zs(L),nt=[];e.net({cols:e.count(z,6),rows:e.count(L.length*2.4,L.length-1),bind:k,rough:4e-4,at:(Z,$)=>(j($,nt),[Math.sin(Z)*nt[1]*O,nt[0]*O,Math.cos(Z)*nt[1]*O]),paint:H})};if(_&&e.tube([[-.036,-.082,0,.0035],[-.04,-.05,0,.0035],[-.022,-.012,0,.0038],[0,-.001,0,.0042],[.022,-.012,0,.0038],[.04,-.05,0,.0035],[.036,-.082,0,.0035]].map(L=>L.map(H=>H*O)),{cols:6,rows:18,bind:k,paint:E(pt.metal,.9),rough:0}),v([[-.108,.058],[-.104,.062],[-.092,.045],[-.074,.02],[-.062,.017],[-.058,.001]],(L,H)=>[pt.metal,.75+.5*H]),v([[-.228,.04],[-.205,.05],[-.165,.054],[-.125,.05],[-.106,.042]],()=>[pt.glass,1]),v([[-.262,.001],[-.26,.052],[-.248,.057],[-.232,.052],[-.226,.042]],(L,H)=>[pt.metal,.6+.4*H]),_)for(let L=0;L<4;L++){let H=L/4*un+.78;e.tube([[-.104,.054],[-.165,.0575],[-.236,.05]].map(([z,j])=>[Math.sin(H)*j*O,z*O,Math.cos(H)*j*O,.0032*O]),{cols:5,rows:4,bind:k,paint:E(pt.metal,.8),rough:0})}e.lampFrom=w}return{clay:e,J:i,stick:o*.93}}var Ko=new Wt("#ffb45c"),hM=`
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
`,Ig=n=>n.replace("float dotNL = saturate( dot( geometryNormal, directLight.direction ) );",`float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 softLight = pSoft( geometryNormal, directLight.direction, geometryViewDir, directLight.color, vec3( 1.0 ) );`).replace("reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );","reflectedLight.directDiffuse += pSoft( geometryNormal, directLight.direction, geometryViewDir, directLight.color, material.diffuseContribution ) * RECIPROCAL_PI;").replace("reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );","reflectedLight.directDiffuse += pSoft( geometryNormal, directLight.direction, geometryViewDir, directLight.color, material.diffuseColor ) * RECIPROCAL_PI;").replace(`
	vec3 softLight = pSoft( geometryNormal, directLight.direction, geometryViewDir, directLight.color, vec3( 1.0 ) );`,"");function lu(n,{rim:t=2.6,wrap:e=.38,carve:i=.42,grain:s=1,rimTint:r="#ffd9ae",person:o=!1,crowd:a}={}){let l={uWrap:{value:e},uRim:{value:t},uCarve:{value:i},uGrain:{value:s},uRimTint:{value:new Wt(r)},uLampLight:{value:0},uLampSelf:{value:1},uLampColor:{value:Ko.clone()},uLampAt:{value:new G},...a?.uniforms};n.userData.dress={rim:l.uRim,wrap:l.uWrap,carve:l.uCarve,grain:l.uGrain,rimTint:l.uRimTint,lampLight:l.uLampLight,lampSelf:l.uLampSelf,lampAt:l.uLampAt,lampColor:l.uLampColor};let c=a?a.isRough?"rough":"crowd":o?"person":"thing";return n.customProgramCacheKey=()=>`people-${c}`,n.onBeforeCompile=u=>{Object.assign(u.uniforms,l);let h=`varying vec3 vRest; varying vec2 vWear; varying vec3 vLampAt; varying float vLampOn; varying float vSeed;
uniform vec3 uLampAt; uniform float uLampLight;
`;a?u.vertexShader=u.vertexShader.replace("#include <common>",`#include <common>
${h}${a.pars}`).replace("#include <beginnormal_vertex>",a.normal).replace("#include <begin_vertex>",a.position).replace("#include <color_vertex>",""):u.vertexShader=u.vertexShader.replace("#include <common>",`#include <common>
${h}${o?`attribute vec2 wear;
`:""}`).replace("#include <begin_vertex>",`#include <begin_vertex>
vRest = position; vWear = ${o?"wear":"vec2(0.)"}; vLampOn = uLampLight; vSeed = 0.; vLampAt = (viewMatrix * vec4(uLampAt, 1.)).xyz;`),a&&(u.vertexShader=u.vertexShader.replace("#include <common>",`#define USE_COLOR
${a.isRough?`#define ROUGH
`:""}#include <common>`)),u.fragmentShader=`${a?`#define USE_COLOR
`:""}${a?.isRough?`#define ROUGH
`:""}${u.fragmentShader}`.replace("#include <common>",`#include <common>
${hM}`).replace("#include <lights_physical_pars_fragment>",Ig(ee.lights_physical_pars_fragment)).replace("#include <lights_lambert_pars_fragment>",Ig(ee.lights_lambert_pars_fragment)).replace("#include <color_fragment>",`#include <color_fragment>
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
          reflectedLight.directDiffuse += (1. - vWear.x) * uLampSelf * pSoft(normal, l, normalize(vViewPosition), uLampColor * vLampOn * 1.5 / (.24 + d2 * 2.), diffuseColor.rgb) * RECIPROCAL_PI; }`)},n}var Xr;function Ug(){if(Xr)return Xr;let n=64,t=new Uint8Array(n*n*4);for(let e=0;e<n*n;e++){let i=Math.hypot(e%n-31.5,Math.floor(e/n)-31.5)/31.5,s=Re(1-i);t.set([255,255,255,255*Re(s**3.2*.75+s**14)],e*4)}return Xr=new Qn(t,n,n),Xr.magFilter=Xr.minFilter=Qe,Xr.needsUpdate=!0,Xr}var at=Object.fromEntries("hx hy hz pp py pr sp sy sr np ny nr Lx Ly Lz Ls Lt Lb Rx Ry Rz Rs Rt Rb fLx fLy fLz fLp fLt fRx fRy fRz fRp fRt tip breath".split(" ").map((n,t)=>[n,t])),Jo=Object.keys(at).length,uM=Array.from({length:Jo},(n,t)=>t>=at.Lx&&t<=at.Rb||t>=at.np&&t<=at.nr?1:t>=at.sp&&t<=at.sr?.6:0),ce=(n,t=1,e=0)=>Math.sin(n*t+e),ls=(n,t)=>(ce(n,.61,t)+ce(n,.37,t*2.3)+ce(n,.173,t*1.7))/2.2,Kn=(n,t,e,i,s,r=0,o=0,a=0)=>{let l=t>0?at.Lx:at.Rx;n[l]=e,n[l+1]=i,n[l+2]=s,n[l+3]=r,n[l+4]=o,n[l+5]=a},pr=(n,t,e,i,s,r=0,o=0)=>{let a=t>0?at.fLx:at.fRx;n[a]=e,n[a+1]=i,n[a+2]=s,n[a+3]=r,n[a+4]=o},Nf=(n,t,e,...i)=>{let s=e>0?at.Lx:at.Rx,r=1-t.busy(e);for(let o=0;o<6;o++)n[s+o]=_t(n[s+o],i[o]??0,r)};function Lg(n,t,e){let{one:i}=t;i.roll&&Kn(n,1,.2,-.62,.34,.5,.1,0),i.cup&&Kn(n,-1,-.12,-.42+.012*ce(e,.9),.55,-.15,.35,-.15),i.stick&&Kn(n,-1,.16,-.72,.46,.1,.4,-.3);let s=t.lampK;if(s>.001){let r=i.lampHand>0?at.Rx:at.Lx,o=[.16+t.J.wide,-.82+t.J.wide*.2,.38,0,.5,0];for(let a=0;a<6;a++)n[r+a]=_t(n[r+a],o[a],s)}for(let r of[1,-1]){let o=r>0?t.holdL:t.holdR;if(o<.001)continue;let a=r>0?at.Lx:at.Rx,l=t.holdBoth>.5?[-.22,-.5,.52,.1,.9,0]:[.02,-.48,.58,0,.9,0];for(let c=0;c<6;c++)n[a+c]=_t(n[a+c],l[c],o)}}var Bf={stand(n,t,e){let{one:i,luck:s}=t;n.fill(0);let r=Re(ls(e*.55,s)*2.6,-1,1),o=r*(1.15-Math.abs(r)*.15);n[at.hx]=.03*o,n[at.hy]=-.012-.006*Math.abs(o),n[at.pr]=.045*o,n[at.py]=-.05*o,n[at.sr]=-.06*o+.008*ls(e,s+4),n[at.sy]=.05*o+.03*ls(e*.7,s+2),n[at.sp]=.02+i.gait.lean+i.hunch*.42-i.belly*.05,n[at.pp]=i.hunch*.1;let a=ls(e*.8,s+9);n[at.ny]=.42*Math.sign(a)*mr(Math.abs(a)*1.9-.25),n[at.np]=.05+.05*ls(e*.6,s+7)+i.hunch*.12,n[at.nr]=.05*ls(e*.5,s+5)-.02*o,n[at.breath]=Math.sin(e*1.45+s);for(let l of[1,-1]){let c=Re(-o*l);Kn(n,l,.13+i.belly*.06+.012*ce(e,.9,l+s),-.965,.07+.02*ce(e,.7,l*2+s)+i.hunch*.12,0,.12,.05),pr(n,l,.012+c*.03,0,.012*l+c*.05,0,.16+c*.16)}Lg(n,t,e)},walk(n,t,e){let{one:i,J:s,phase:r}=t,o=i.gait;n.fill(0);let a=Math.max(.05,t.pace),l=Re(a/1.2,.35,1.6),c=t.stride/s.hip,u=.61,h=Math.cos(un*(r-.03)),d=Math.sin(un*(r-.06));n[at.hx]=.026*o.sway*d,n[at.hy]=-.004-.009*o.bounce*l*Math.cos(un*2*(r-.045)),n[at.hz]=.008*Math.sin(un*2*r),n[at.py]=-.13*c*.8*h,n[at.pr]=.045*o.sway*d,n[at.pp]=.03+i.hunch*.1,n[at.sp]=.055*l+o.lean+i.hunch*.45-i.belly*.05+.014*Math.cos(un*2*r),n[at.sy]=.24*c*.8*Math.cos(un*(r-.06)),n[at.sr]=-.05*o.sway*d,n[at.np]=.06+i.hunch*.1-.02*Math.cos(un*2*r-.6),n[at.ny]=.1*ls(e*.7,t.luck),n[at.nr]=.02*o.sway*d,n[at.breath]=Math.sin(e*2.2);for(let m of[1,-1]){let x=((m>0?r:r+.5)%1+1)%1,[_,p,f]=[0,0,0];if(x<u)_=c*(u/2-x),f=-.42*(1-Rt(0,.09,x))+.8*Rt(.36,u+.03,x)**1.3;else{let M=(x-u)/(1-u),S=-c*(1-u)*.8,[b,g]=[-c*u/2,c*u/2];_=(2*M**3-3*M*M+1)*b+(M**3-2*M*M+M)*S+(-2*M**3+3*M*M)*g+(M**3-M*M)*S,p=.055*o.bounce**.5*Math.sin(Math.PI*M)**1.2*(.6+.4*l),f=_t(.8,-.42,Rt(0,.85,M))}pr(n,m,-.018+.02*(o.sway-1),p,_+.015,f,.1);let y=-.52*o.swing*l**.6*Math.cos(un*((m>0?r:r+.5)-.045))+.06,E=.965-.12*Re(y+.1)*l;Kn(n,m,.12+i.belly*.07-.1*Re(y),-Math.cos(y)*E,Math.sin(y)*E+i.hunch*.1,0,.15,-.05-.2*y)}if(Lg(n,t,e),i.stick){let m=Math.cos(un*(r-.05));Kn(n,-1,.14,-.7+.03*Math.max(0,-Math.sin(un*(r-.05))),.48+.16*m,.1,.4,-.3)}else t.lampK>0&&(n[i.lampHand>0?at.Rz:at.Lz]+=.05*t.lampK*Math.cos(un*r)*i.lampHand)},sit(n,t,e){let{J:i,one:s}=t,r=t.seat/i.hip,o=i.shin/i.hip;n[at.hx]*=.2,n[at.hy]=r+.09-1+.03,n[at.pr]*=.2,n[at.pp]=-.06,n[at.sp]=.1+s.hunch*.4+.02*ls(e*.6,t.luck),n[at.py]=0;let a=Re(o+.085-r-.03,0,.6),l=Math.max(0,r-o-.1);for(let c of[1,-1])pr(n,c,.03,l,i.thigh/i.hip*Math.sqrt(1-(a*.9)**2)*.96+a*.35-.02+.03*c,l?.25+.12*ce(e,1.6,c):0,.12);for(let c of[1,-1])Nf(n,t,c,-.05,-.68+a*.35,.52,.55,.6,-.4);s.stick&&Kn(n,-1,0,-.5,.72,.1,.4,-.3)},reach(n,t,e){let i=t.giving;n[at.hz]+=.04,n[at.sp]+=.13-t.one.hunch*.26,n[at.sy]+=-i*.24,n[at.np]=.08,n[at.ny]=i*.05,pr(n,i,.02,0,.12,0,.1),pr(n,-i,.02,0,-.13,.12,.3),Kn(n,i,-.12,-.2+.012*ce(e,1.2),.94,.1,1.2,-.25)},lift(n,t,e){let i=t.raises;n[at.sp]-=.06,n[at.sr]+=i*.05,n[at.np]=-.24,n[at.ny]=i*.22,n[at.hy]+=.006,Kn(n,i,.48+.02*ce(e,.8),.42+.02*ce(e,1.3),.66,.1,.4,.3)},look(n,t,e){n[at.sp]-=.07,n[at.np]=-.42+.03*ls(e,t.luck),n[at.ny]=.22*ls(e*.5,t.luck+1),n[at.breath]*=1.3},sing(n,t,e){let i=(e*.125+t.luck*.1)%1,s=Rt(0,.16,i)*(1-Rt(.62,.98,i));n[at.sp]=t.one.hunch*.3-.02-.08*s,n[at.hx]=.03*ce(e,.785),n[at.pr]=.04*ce(e,.785),n[at.sr]=-.07*ce(e,.785,-.3),n[at.np]=.02-.3*s,n[at.ny]=.16*ce(e,.39),n[at.nr]=.07*ce(e,.785,.6),n[at.breath]=2.2*s-.6;for(let r of[1,-1])Nf(n,t,r,_t(0,.52,s),_t(-.55,-.26,s),_t(.42,.62,s)+.04*ce(e,1.1,r),.35,_t(.6,1.4,s),-.2)},write(n,t,e){n[at.sp]+=.12,n[at.np]=.42,n[at.ny]=-.08,Kn(n,1,-.26,-.46,.5,.2,1.2,0);let i=e*.42%1,s=Rt(.86,1,i);Kn(n,-1,_t(-.12,-.42,Re(i/.86)*(1-s))+.012*ce(e,17),-.4+.012*ce(e,21,1)+.05*Math.sin(s*Math.PI),.56,.15,.7,.35)},carry(n,t,e){n[at.sp]-=.05;for(let i of[1,-1])Kn(n,i,-.1,-.5+.008*ce(e,1.3),.52,.12,1.25,-.1)},wave(n,t,e){let i=t.waves,s=ce(e,7.2);n[at.sr]+=i*.07,n[at.np]=-.08,n[at.nr]=-i*.09,Kn(n,i,.56+.17*s,.5-.05*s*s,.34,.25,-1.4,.1)},bow(n,t){n[at.pp]=.42,n[at.sp]=.62,n[at.np]=.75,n[at.ny]=0,n[at.sy]=0,n[at.hz]=-.1,n[at.hy]-=.015,n[at.hx]=0,n[at.pr]=0;for(let e of[1,-1])pr(n,e,0,0,0,0,.12),Nf(n,t,e,e<0?-.36:.04,e<0?-.42:-.86,e<0?.36:.2,.3,.4,-.2)},sleep(n,t,e){let i=Math.sin(e*1.05);n.fill(0),n[at.tip]=1,n[at.sp]=.3+.012*i,n[at.np]=.38,n[at.nr]=-.2,n[at.breath]=i*1.8,pr(n,1,.02,0,.12,.5,0),pr(n,-1,.02,0,0,.5,0),Kn(n,1,-.12,.1,.86,.1,.9,0),Kn(n,-1,-.3,-.36,.5,.2,.5,0)}},Og=n=>Array.from({length:n},()=>new G),[ln,be,Gn,Yr,El,Ff,Pg]=Og(7),[Hs,oi,Al]=[new vn,new vn,new vn],dM=new Gt,fM=new Mi,Jn=(n,t,e,i,s="YXZ")=>n.setFromEuler(fM.set(t,e,i,s));function ks(n,t,e){return El.copy(t).negate().normalize(),Ff.copy(e).addScaledVector(El,-e.dot(El)).normalize(),Pg.crossVectors(El,Ff),n.setFromRotationMatrix(dM.makeBasis(Pg,El,Ff))}var kf=class{constructor(t,e){this.one=t,this.J=e,this.luck=Rl(t.seed+77)()*40,this.group=new Ue,this.bones=e.at.map((s,r)=>{let o=new Co;return o.name=Object.keys(J)[r],o.position.set(...s),this.group.add(o),o}),this.rest=e.at.map(s=>new G(...s));let i=(s,r)=>this.rest[r].clone().sub(this.rest[s]);this.limbs=[[J.armL,J.foreL,J.handL,1],[J.armR,J.foreR,J.handR,-1],[J.legL,J.shinL,J.footL,1],[J.legR,J.shinR,J.footR,-1]].map(([s,r,o,a],l)=>{let[c,u]=[i(s,r),i(r,o)],h=new G(0,0,1);return{a:s,b:r,c:o,side:a,isArm:l<2,u:c.length()*(l<2?1:1.012),l:u.length()*(l<2?1:1.012),uq:ks(new vn,c,h).invert(),lq:ks(new vn,u,h).invert()}}),this.reachLength=this.limbs[0].u+this.limbs[0].l,this.time=this.luck,this.phase=0,this.pace=1.1,this.stride=1,this.seat=.45,this.lampK=0,this.lampGoal=0,this.holdL=this.holdR=this.holdBoth=0,this.giving=t.stick||t.cup?1:-1,this.raises=this.waves=-1,this.layers=[{name:"stand",w:1,k:1,goal:1}],this.above=[],this.now=new Float32Array(Jo),this.one1=new Float32Array(Jo),this.still=new Float32Array(Jo),this.eye={yaw:0,pitch:0,w:0},this.skirt={f:0,f2:0,b:0,b2:0,vf:0,vf2:0,vb:0,vb2:0},this.swing={lamp:void 0,tail:void 0,tail2:void 0}}busy(t){let{one:e}=this;return t<0&&(e.cup||e.stick)||t>0&&e.roll?1:Math.max(e.lampHand===-t?mr(this.lampK):0,mr(t>0?this.holdL:this.holdR))}strideAt(t){return this.J.hip*this.one.gait.step*1.24*Re(t/(1.25*Math.sqrt(this.J.hip/.86)),.12,2.2)**.52}blend(t){if(![...this.layers,...this.above].some(o=>o.name==="lift"||o.name==="wave")){let{one:o}=this,a=o.stick||o.cup;this.raises=this.lampK>.3||a?-o.lampHand:-1,this.waves=this.lampK>.3?a?-o.lampHand:o.lampHand:a?1:-1}let{now:e,one1:i,still:s}=this,r=this.time;this.stride=this.strideAt(this.pace),this.phase=(this.phase+t*this.pace/this.stride)%1,Bf.stand(s,this,r),e.set(s);for(let o of[this.layers,this.above]){for(let a of o){a.w=Re(a.w+(t/a.seconds||0)*(a.leaves?-1:1)),a.k+=(a.goal-a.k)*(1-Math.exp(-t*14));let l=mr(a.w)*a.k;if(l<5e-4||a.name==="stand"&&o===this.layers&&!a.under){if(a.name==="stand"&&o===this.layers)for(let u=0;u<Jo;u++)e[u]=_t(e[u],s[u],mr(a.w));continue}let c=o===this.above;i.set(c?e:s),Bf[a.name](i,this,r);for(let u=0;u<Jo;u++)e[u]=_t(e[u],i[u],l*(c?uM[u]:1))}for(let a=o.length-1;a>=0;a--)o[a].leaves&&o[a].w<=0&&o.splice(a,1);if(o===this.layers){let a=o.findLastIndex(l=>l.w>=1);a>0&&o.splice(0,a)}}}solve(t){let{J:e,bones:i,now:s,rest:r,one:o}=this,a=e.hip,l=(p,f,y)=>{i[p].position.copy(f),i[p].quaternion.copy(y)},c=(p,f)=>ln.copy(r[p]).sub(r[f]).applyQuaternion(i[f].quaternion).add(i[f].position),u=s[at.tip],h=this.tipQ??=new vn;if(Jn(h,0,0,u*-Math.PI*.5),Jn(Hs,s[at.pp],s[at.py],s[at.pr]).premultiply(h),be.set(s[at.hx]*a,r[J.pelvis].y+s[at.hy]*a,s[at.hz]*a),u<.01){let p=1/0;for(let f of[this.limbs[2],this.limbs[3]]){this.ankle(f,Gn);let[y,E]=[Gn.x-(be.x+r[f.a].x),Gn.z-be.z],M=Gn.y+Math.sqrt(Math.max(.01,((f.u+f.l)*.994)**2-y*y-E*E));p=p===1/0?M:-.008*Math.log(Math.exp(-p/.008)+Math.exp(-M/.008))}be.y=Math.min(be.y,p+r[J.pelvis].y-r[J.legL].y)}be.y=_t(be.y,.15*e.k*o.wide+.02,u),be.x-=u*.3*e.k,l(J.pelvis,be,Hs);let d=s[at.breath];Jn(oi,s[at.sp]*.45,s[at.sy]*.4,s[at.sr]*.5),i[J.spine].quaternion.copy(Hs).multiply(oi),i[J.spine].position.copy(c(J.spine,J.pelvis)),Jn(oi,s[at.sp]*.55-d*.011,s[at.sy]*.6,s[at.sr]*.5),i[J.chest].quaternion.copy(i[J.spine].quaternion).multiply(oi),i[J.chest].position.copy(c(J.chest,J.spine)),i[J.chest].scale.set(1+d*.006,1,1+d*.012);let m=s[at.py]+s[at.sy],[x,_]=[s[at.np],s[at.ny]];this.eye.w>.001&&(_=_t(_,Re(this.eye.yaw-m,-1.25,1.25),this.eye.w),x=_t(x,Re(this.eye.pitch,-.85,.8),this.eye.w)),Jn(oi,x,m+_,s[at.nr]+s[at.sr]*.3).premultiply(h),Al.copy(i[J.chest].quaternion).slerp(oi,.5),l(J.neck,c(J.neck,J.chest),Al),l(J.head,c(J.head,J.neck),oi),Jn(this.yawQ??=new vn,0,m,0).premultiply(h);for(let p of this.limbs){let{side:f}=p;if(p.isArm){let y=f>0?at.Lx:at.Rx;be.set(s[y]*f,s[y+1],s[y+2]).multiplyScalar(this.reachLength).applyQuaternion(this.yawQ);let E=Rt(-.4,.8,s[y+1]);c(p.a,J.chest),ln.y+=E*.035*e.k+d*.0022,ln.addScaledVector(Gn.set(f,0,0).applyQuaternion(i[J.chest].quaternion),-E*.022*e.k);let M=f>0?this.goalL:this.goalR;M&&M.w>.001&&be.lerp(Gn.copy(M.at).sub(ln),M.w),Gn.set(-f*.42-f*s[y+3],.3+1.4*Re(s[y+1]),.9).applyQuaternion(this.yawQ),this.bend(p,ln,be,Gn),oi.copy(i[p.b].quaternion),i[p.c].quaternion.copy(oi).multiply(Jn(Al,-s[y+5],-f*s[y+4],0))}else{let y=f>0?at.fLx:at.fRx;this.ankle(p,be),Jn(oi,s[y+3],s[y+4]*f,0),c(p.a,J.pelvis),u>0&&(Yr.set(r[p.c].x+.01*f,-a*(f<0?.56:.66),a*(.14+s[y+2])).applyQuaternion(h).add(ln),f<0&&(Yr.y=Math.max(Yr.y,.05)),be.lerp(Yr,u),oi.slerp(Jn(Al,.5,0,0).premultiply(h),u)),be.sub(ln),Gn.set(f*(.12+s[y+4]*.6),.25,1).applyQuaternion(Jn(Al,0,s[at.py]*.5,0)).normalize(),u>0&&Gn.lerp(Yr.set(0,.3,1).applyQuaternion(h),u),this.bend(p,ln,be,Gn),i[p.c].quaternion.copy(oi)}}this.cloth(t)}ankle({side:t,c:e},i){let{now:s,J:r,rest:o}=this,a=t>0?at.fLx:at.fRx,l=s[a+3],c=l>0?.095*r.k:-.05*r.k,{x:u,y:h,z:d}=o[e],[m,x]=[Math.sin(l),Math.cos(l)];return i.set(u+s[a]*r.hip*t,s[a+1]*r.hip+h*x+c*m,s[a+2]*r.hip+d+c-c*x+h*m)}bend(t,e,i,s){let{bones:r}=this,{u:o,l:a}=t,l=Re(i.length(),Math.abs(o-a)+.02,(o+a)*.9985),c=Yr.copy(i).normalize(),u=s.addScaledVector(c,-s.dot(c)).normalize(),h=(o*o-a*a+l*l)/(2*l),d=Math.sqrt(Math.max(0,o*o-h*h))*(t.isArm?-1:1);r[t.a].position.copy(e);let m=r[t.b].position.copy(e).addScaledVector(c,h).addScaledVector(u,d),x=r[t.c].position.copy(e).addScaledVector(c,l),_=new G().subVectors(m,e),p=new G().subVectors(x,m);ks(r[t.a].quaternion,_,u).multiply(t.uq),ks(r[t.b].quaternion,p,u).multiply(t.lq)}cloth(t){let{bones:e,skirt:i,rest:s,J:r,one:o}=this,a=(I,A)=>(ln.copy(e[A].position).sub(e[I].position).applyQuaternion(Hs.copy(this.tipQ).invert()),Math.atan2(ln.z,-ln.y)),[l,c,u,h]=[a(J.legL,J.shinL),a(J.legR,J.shinR),a(J.shinL,J.footL),a(J.shinR,J.footR)],d=(I,A,P=130,N=15)=>{let F=`v${I}`;if(!(t>0)||t>.2){i[I]=A,i[F]=0;return}let R=Math.ceil(t/.012);for(let B=0;B<R;B++)i[F]+=((A-i[I])*P-i[F]*N)*(t/R),i[I]+=i[F]*(t/R)},m=Math.max(l,c),x=Rt(.8,1.3,m);d("f",Math.max(0,m)*_t(.9,.98,x)),d("f2",_t(Re(Math.max(u,h),0,.6)*.9,Math.max(u,h),x));let _=Math.min(l,c);d("b",_t(Math.min(0,_)*.85,.2,x)),d("b2",_t(Math.max(-.42,Math.min(0,u,h)*.55),0,x),90,12);let p=.012*ce(this.time,1.7,this.luck),f=(I,A,P,N=0)=>{let F=I===J.skirtF2||I===J.skirtB2?ln.copy(s[I]).sub(s[A]).applyQuaternion(e[A].quaternion).add(e[A].position):ln.copy(s[I]).sub(s[J.pelvis]).applyQuaternion(e[J.pelvis].quaternion).add(e[J.pelvis].position);e[I].position.copy(F),Jn(e[I].quaternion,-P,this.now[at.py]*.7,N).premultiply(this.tipQ)};f(J.skirtF,J.pelvis,i.f+p),f(J.skirtB,J.pelvis,i.b-p);let y=(l+c)/2;f(J.skirtL,J.pelvis,_t(l*.42+y*.1,m*.9,x),this.now[at.pr]*.5+x*.05),f(J.skirtR,J.pelvis,_t(c*.42+y*.1,m*.9,x),this.now[at.pr]*.5-x*.05),f(J.skirtF2,J.skirtF,i.f2+p*2),f(J.skirtB2,J.skirtB,i.b2-p*2);let E=this.group.matrixWorld,M=pM.copy(E).invert(),S=(I,A,P,N,F)=>{let R=be.copy(A).applyMatrix4(E),B=this.swing[I];(!B||!(t>0)||t>.2||B.at.distanceTo(R)>P*4+.5)&&(B=this.swing[I]={at:R.clone().setY(R.y-P),v:new G});let W=Math.max(1,Math.ceil(t/.01)),V=t/W;for(let U=0;U<W&&V>0;U++)B.v.y-=9.8*V,B.v.x+=F*ce(this.time,1.3,this.luck)*V,B.v.z+=F*ce(this.time,.9,this.luck+1)*V,B.v.multiplyScalar(Math.exp(-N*V)),Gn.copy(B.at).addScaledVector(B.v,V).sub(R).setLength(P).add(R),B.v.subVectors(Gn,B.at).divideScalar(V),B.at.copy(Gn);return Yr.copy(B.at).applyMatrix4(M).sub(A)},b=(I,A)=>{let P=I>0?J.handL:J.handR;return A.set(-I*.014,-.075*r.k,.018).applyQuaternion(e[P].quaternion).add(e[P].position)};this.palm=b;let g=b(-o.lampHand,e[J.lamp].position),T=S("lamp",g,.34,3.4,.1);if(Jn(Hs,0,this.now[at.py]+this.now[at.sy],0),Gn.set(0,0,1).applyQuaternion(Hs),ks(e[J.lamp].quaternion,T,Gn),o.scarf){let I=e[J.tail];I.position.copy(ln.copy(s[J.tail]).sub(s[J.chest]).applyQuaternion(e[J.chest].quaternion).add(e[J.chest].position));let A=new G(0,0,1).applyQuaternion(e[J.chest].quaternion),P=(V,U)=>{let q=V.dot(A);return q<U&&V.addScaledVector(A,U-q),V},N=s[J.tail].distanceTo(s[J.tail2]),F=P(S("tail",I.position,N,3,.7).clone(),.03*r.k+o.belly*.03),R=s[J.tail2].clone().sub(s[J.tail]);ks(I.quaternion,F,A).multiply(ks(oi,R,Dg).invert());let B=e[J.tail2];B.position.copy(ln.copy(R).applyQuaternion(I.quaternion).add(I.position));let W=P(S("tail2",B.position,N,3,1.2).clone(),-.01);ks(B.quaternion,W,A).multiply(ks(oi,R.setX(0).setZ(0),Dg).invert())}if(o.cup||o.stick){let I=e[J.tool];b(-1,I.position);let A=[...this.layers,...this.above].reduce((P,N)=>["write","carry","sleep"].includes(N.name)?Math.max(P,mr(N.w)*N.k):P,this.holdR);if(I.scale.setScalar(Math.max(1e-4,1-Rt(.2,.6,A))),o.cup)I.position.add(ln.set(.03,.03,.02).applyQuaternion(this.yawQ)),Jn(I.quaternion,0,this.now[at.py]+this.now[at.sy]-2.2,0);else{let P=r.hip*.93,N=this.layers.find(B=>B.name==="walk")?.w??0,F=Math.sin(un*(this.phase-.1))*.17*mr(N)+.05;Jn(I.quaternion,F,this.now[at.py]*.5,.05);let R=I.position.y-Math.cos(F)*P;(R<0||N<.5)&&(I.position.y-=R)}}}update(t){this.time+=t,this.blend(t),this.solve(t)}},pM=new Gt,Dg=new G(0,0,1);function Bg(n={}){if(n.who==="plumb")return mM(n);let{detail:t=1,pointLight:e=!1}=n,i=aM(n),{clay:s,J:r}=cM(i,t),o=new kf(i,r),{group:a,bones:l}=o;a.name=n.who??"somebody";let c=s.slots.length,u=new cn,h=new Float32Array(c*3),d=new Float32Array(c*2),m=Fg.map(U=>new Wt(i.colors[U]));for(let U=0;U<c;U++){let q=m[s.slots[U]],Q=s.shades[U];h.set([q.r*Q,q.g*Q,q.b*Q],U*3),d.set([s.slots[U]===pt.glass?1:0,s.warms[U]],U*2)}u.setAttribute("position",new te(s.points,3)),u.setAttribute("normal",new te(s.normals,3)),u.setAttribute("color",new qe(h,3)),u.setAttribute("wear",new qe(d,2)),u.setAttribute("skinIndex",new Ea(s.bones,4)),u.setAttribute("skinWeight",new te(s.weights,4));let x=s.index.findIndex(U=>U>=s.lampFrom);u.setIndex(s.index);let _=n.material??lu(new Bi({vertexColors:!0,roughness:.82,metalness:0}),{person:!0}),p=new La(u,_);p.frustumCulled=!1,p.castShadow=p.receiveShadow=!0;let f=l.map(U=>new Gt().makeTranslation(U.position.clone().negate()));f[J.lamp].identity(),f[J.tool].identity(),a.add(p),p.bind(new Pa(l,f),new Gt);let y=new Ro(new Lr({map:Ug(),color:Ko,blending:As,depthWrite:!1,transparent:!0,opacity:0}));y.scale.setScalar(.62),y.visible=!1,l[J.lamp].add(y),y.position.y=-.17;let E=e?new sr(Ko,0,9,1.7):void 0;E&&(_.userData.dress&&(_.userData.dress.lampSelf.value=.3),l[J.lamp].add(E),E.position.y=-.17);let M={left:new Ue,right:new Ue,both:new Ue};a.add(M.left,M.right,M.both);let S={},b=!1,g=0,T,I,A,P,N=new G(1/0),F=0,R=Rl(i.seed)()*90,B=(U,q)=>U.head?U.head(q):U.userData?.person?U.userData.person.head(q):U.isObject3D?U.getWorldPosition(q):q.copy(U),W={get light(){return g},set light(U){g=U,U>0&&(b=!0)},get visible(){return b},set visible(U){b=U,U||(g=0)},color:_.userData.dress?.lampColor.value??Ko.clone(),pointLight:E,position:(U=new G)=>l[J.lamp].localToWorld(U.set(0,-.17,0))},V={who:n.who,group:a,mesh:p,material:_,lantern:W,rig:o,height:i.height,colors:i.colors,speed:void 0,pose(U,q=1,{seconds:Q=.55,seat:dt}={}){if(!Bf[U])throw new Error(`No pose is called ${U}`);dt!==void 0&&(o.seat=dt);let gt=o.layers.at(-1);return gt.name===U?gt.goal=q:(U==="walk"&&(o.phase=.86),o.layers.push({name:U,w:0,k:q,goal:q,seconds:Q})),V},over(U,q=1,{seconds:Q=.5}={}){for(let gt of o.above)gt.leaves=gt.name!==U;if(!U)return V;let dt=o.above.find(gt=>gt.name===U);return dt?Object.assign(dt,{goal:q,seconds:Q}):o.above.push({name:U,w:0,k:q,goal:q,seconds:Q}),V},lookAt(U){return I=U??void 0,V},reachFor(U){return A=U??void 0,V},go(U,q,Q=1.1*Math.sqrt(r.hip/.86)){return P?.done(!1),new Promise(dt=>{P={x:U,z:q,speed:Q,v:0,done:dt},V.pose("walk")})},hold(U,q="right"){let Q=S[q];return Q&&M[q].remove(Q),S[q]=U??void 0,U&&M[q].add(U),Q},hand(U,q=new G){return a.localToWorld(o.palm(U==="left"?1:-1,q))},head(U=new G){return l[J.head].localToWorld(U.set(0,r.skull*.75,0))},update(U){if(P){let[K,ft]=[P.x-a.position.x,P.z-a.position.z],xt=Math.hypot(K,ft);P.v+=Re(Math.min(P.speed,.25+xt*1.6)-P.v,-U*2.4,U*2.4);let Nt=Math.min(xt,P.v*U);if(xt>.02){let Zt=(Math.atan2(K,ft)-a.rotation.y+Math.PI*3)%un-Math.PI;a.rotation.y+=Zt*(1-Math.exp(-U*6)),a.position.x+=K/xt*Nt,a.position.z+=ft/xt*Nt}else{let{done:St}=P;P=void 0,V.pose("stand",1,{seconds:.45}),St(!0)}}a.updateMatrixWorld();let q=ln.setFromMatrixPosition(a.matrixWorld);if(U>0&&N.x!==1/0){let K=Math.hypot(q.x-N.x,q.z-N.z)/U/a.scale.x;F=K<12?_t(F,K,1-Math.exp(-U*9)):F}N.copy(q),o.pace=V.speed??(F>.04?F:1.1*Math.sqrt(r.hip/.86)),o.lampK+=((b?1:0)-o.lampK)*(1-Math.exp(-U*7));for(let[K,ft]of[["holdL",S.left||S.both],["holdR",S.right||S.both],["holdBoth",S.both]])o[K]+=((ft?1:0)-o[K])*(1-Math.exp(-U*8));if(o.eye.w+=((I?1:0)-o.eye.w)*(1-Math.exp(-U*5)),I){B(I,be),a.worldToLocal(be).sub(l[J.head].position),be.y-=r.skull;let K=1-Math.exp(-U*7);o.eye.yaw+=(Math.atan2(be.x,be.z)-o.eye.yaw)*K,o.eye.pitch+=(-Math.atan2(be.y,Math.hypot(be.x,be.z))-o.eye.pitch)*K}let Q=[...o.layers,...o.above].find(K=>["reach","lift","wave"].includes(K.name)&&!K.leaves),dt=!Q||Q.name==="reach"?o.giving:Q.name==="lift"?o.raises:o.waves;for(let[K,ft]of[["goalL",1],["goalR",-1]]){let xt=o[K]??={at:new G,w:0};xt.w+=((A&&Q&&ft===dt?Q.w*Q.k:0)-xt.w)*(1-Math.exp(-U*9)),A&&ft===dt&&(B(A,be),a.worldToLocal(be),be.y+=.05,xt.w<.05?xt.at.copy(be):xt.at.lerp(be,1-Math.exp(-U*12)))}o.update(U),M.left.position.copy(o.palm(1,ln)),M.right.position.copy(o.palm(-1,ln)),M.both.position.copy(M.left.position).add(M.right.position).multiplyScalar(.5),Jn(Hs,0,o.now[at.py]+o.now[at.sy],0);for(let K of Object.values(M))K.quaternion.copy(Hs);T!==b&&(T=b,u.setDrawRange(0,b?1/0:x));let gt=o.time*1+R,Lt=g*(1+.035*Math.sin(gt*11.3)*Math.sin(gt*7.1)+.03*Math.sin(gt*3.7));_.userData.dress&&(_.userData.dress.lampLight.value=Lt,l[J.lamp].updateWorldMatrix(!1,!1),W.position(_.userData.dress.lampAt.value)),y.visible=Lt>.004,y.material.opacity=Math.min(1,Lt)*.6,E&&(E.intensity=Lt*1.5)},dispose(){u.dispose(),n.material||_.dispose(),y.material.dispose(),a.removeFromParent()}};return a.userData.person=V,V.update(0),V}function mM({height:n=.34,seed:t=3,pointLight:e=!1}={}){let i=new Ue;i.name="plumb";let s=new Ue;i.add(s);let r=n/.34,o=(R,B,W)=>{let V=zs(R);return new ws(Array.from({length:W+1},(U,q)=>{let[Q,dt]=V(q/W);return new At(Math.max(0,dt)*r,Q*r)}),B)},a=new Bi({color:"#1c4d86",roughness:.16,metalness:0,emissive:"#ffb45c",emissiveIntensity:1}),l={value:1};a.onBeforeCompile=R=>{R.uniforms.uFire=l,R.vertexShader=R.vertexShader.replace("#include <common>",`#include <common>
varying float vHigh;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vHigh = position.y;`),R.fragmentShader=R.fragmentShader.replace("#include <common>",`#include <common>
varying float vHigh; uniform float uFire;`).replace("#include <emissivemap_fragment>",`
      { float face = clamp(dot(normal, normalize(vViewPosition)), 0., 1.);
        float low = smoothstep(${(.06*r).toFixed(4)}, ${(-.16*r).toFixed(4)}, vHigh);
        // Gold inside, blue where the glass is thick at the edge, as in the star.
        vec3 gold = mix(vec3(1., .42, .08), vec3(1., .74, .34), pow(face, 4.)) * (.5 + .8 * pow(face, 6.));
        vec3 blue = vec3(.02, .16, .8) * (.35 + 1.3 * pow(1. - face, 1.5));
        totalEmissiveRadiance = uFire * mix(blue, gold, smoothstep(.45, .97, face) * mix(.75, 1., low)); }`)};let c=lu(new Bi({color:"#d6a043",roughness:.42,metalness:.25}),{carve:.2,grain:.6});s.add(new ve(o([[-.15,.012],[-.1,.034],[-.03,.062],[.025,.07],[.06,.052],[.078,.026]],28,26),a)),s.add(new ve(o([[-.2,5e-4],[-.17,.0075],[-.145,.0165],[-.14,.0165],[-.138,.011]],16,12),c)),s.add(new ve(o([[.066,.034],[.07,.04],[.082,.038],[.088,.02],[.108,.015],[.114,.02],[.122,.018],[.126,5e-4]],20,20),c));let u=new ve(new Ts(.0125*r,.0032*r,8,20),c);u.position.y=.136*r,s.add(u);for(let R of s.children)R.castShadow=!0;let h=new Ro(new Lr({map:Ug(),color:Ko,blending:As,depthWrite:!1,transparent:!0,opacity:.6}));h.scale.setScalar(.62*r),s.add(h);let d=new ve(new ti(.0011*r,.0017*r,.34*r,5,8,!0),new Qi({color:"#ffd79a",transparent:!0,depthWrite:!1,blending:As,vertexColors:!0})),m=d.geometry.attributes.position;d.geometry.setAttribute("color",new te(Array.from({length:m.count},(R,B)=>{let W=Re(.5-m.getY(B)/(.34*r))**1.6;return[W,W,W]}).flat(),3)),d.position.y=.318*r,s.add(d);let x=e?new sr(Ko,2,8,1.7):void 0;x&&s.add(x);let _=1,[p,f]=["stand",1],y,E,M=t*3.7,S,b=new G(1/0),[g,T,I,A]=Og(4),P=new Ue;s.add(P);let N=1.25,F={who:"plumb",group:i,mesh:s,height:n,lantern:{get light(){return _},set light(R){_=R},visible:!0,pointLight:x,position:(R=new G)=>s.getWorldPosition(R)},speed:void 0,pose(R,B=1){return p=R,f=B,F},over(R,B=1){return R&&F.pose(R,B),F},lookAt(R){return y=R??void 0,F},reachFor(R){return E=R??void 0,F},go(R,B,W=1.2){return new Promise(V=>{S={x:R,z:B,v:W,done:V}})},hold(R){let B=P.children[0];return P.clear(),R&&P.add(R),B},hand:(R,B=new G)=>s.localToWorld(B.set(0,-.2*r,0)),head:(R=new G)=>s.getWorldPosition(R),update(R){M+=R;let B=M;if(S){let[dt,gt]=[S.x-i.position.x,S.z-i.position.z],Lt=Math.hypot(dt,gt),K=Math.min(Lt,Math.min(S.v,Lt*2+.05)*R);if(Lt>.01)i.position.x+=dt/Lt*K,i.position.z+=gt/Lt*K;else{let{done:ft}=S;S=void 0,ft(!0)}}i.updateMatrixWorld(),ln.setFromMatrixPosition(i.matrixWorld),R>0&&b.x!==1/0&&g.lerp(be.subVectors(ln,b).divideScalar(R).clampLength(0,6),1-Math.exp(-R*6)),b.copy(ln),I.set(.05*ce(B,.7),N+.05*ce(B,1.3)+.02*ce(B,2.9),.05*ce(B,.9,1));let[W,V,U]=[.05*ce(B,1.1),.05*ce(B,.8,2),1];(p==="sleep"||p==="sit")&&(I.y=_t(N,p==="sleep"?.3:.75,f)+.02*ce(B,.8),U=p==="sleep"?.35+.08*ce(B,.9):1),p==="bow"&&(W=.75*f),p==="wave"&&(V=.45*f*ce(B,7)),p==="look"&&(W=-.35*f),p==="lift"&&(I.y+=.5*f),p==="reach"&&(I.z+=.35*f),p==="sing"&&(I.y+=.08*ce(B,1.57),U=1+.25*ce(B,1.57)),p==="write"&&(I.x+=f*(.16*ce(B,.8)+.02*ce(B,9)),I.z+=.2+.03*ce(B,7.3),I.y-=.12,V=.12*ce(B,9)),E&&I.lerp(i.worldToLocal(Ng(E,A)).setY(A.y+.2*r),f),y&&(i.worldToLocal(Ng(y,A)).sub(I).normalize(),W+=.22*A.z,V-=.22*A.x),be.copy(g).applyQuaternion(i.getWorldQuaternion(Hs).invert()),W+=Re(be.z*.2,-.6,.6),V-=Re(be.x*.2,-.6,.6);let q=R>0?1-Math.exp(-R*5):1;s.position.lerp(I,q),T.x+=(W-T.x)*(R>0?1-Math.exp(-R*7):1),T.z+=(V-T.z)*(R>0?1-Math.exp(-R*7):1),s.rotation.set(T.x,B*.25,T.z);let Q=_*U*(1+.03*ce(B,9));l.value=Q,h.material.opacity=Re(Q)*.55,d.material.opacity=.7*Re(Q),x&&(x.intensity=2.2*Q)},dispose(){s.traverse(R=>{R.geometry?.dispose(),R.material?.dispose?.()}),i.removeFromParent()}};return i.userData.person=F,F.update(0),F}var Ng=(n,t)=>n.head?n.head(t):n.userData?.person?n.userData.person.head(t):n.isObject3D?n.getWorldPosition(t):t.copy(n);var Uf=4;var y5=`
#ifndef CROWD
#define CROWD
precision highp sampler3D;
attribute vec2 aBones; attribute float aBlend; attribute vec3 aPaint;
attribute vec4 iPlace, iState, iLook; attribute vec2 iMore;
uniform sampler3D uMoves; uniform vec3 uMovesSize; uniform sampler2D uPaints; uniform vec2 uPaintsSize; uniform float uClock; uniform vec3 uLampLow, uLampHigh;
mat4 oneBone(float b, float time, float z) {
  vec3 at = vec3((b * 3. + .5) / uMovesSize.x, time + .5 / uMovesSize.y, (z + iState.w * ${(Uf-1).toFixed(1)} + .5) / uMovesSize.z);
  float e = 1. / uMovesSize.x;
  vec4 r0 = texture(uMoves, at), r1 = texture(uMoves, at + vec3(e, 0., 0.)), r2 = texture(uMoves, at + vec3(2. * e, 0., 0.));
  return mat4(r0.x, r1.x, r2.x, 0., r0.y, r1.y, r2.y, 0., r0.z, r1.z, r2.z, 0., r0.w, r1.w, r2.w, 1.);
}
mat4 boneNow(float b) {
  float rest = fract(uClock * .125 + iLook.w);
  mat4 m = iMore.x > .5 ? oneBone(b, rest, ${(Uf*2).toFixed(1)}) : iState.y < .99 ? oneBone(b, rest, 0.) : mat4(0.);
  if (iState.y > .01 && iMore.x < .5) { mat4 go = oneBone(b, iState.x, ${Uf.toFixed(1)}); m = iState.y > .99 ? go : m * (1. - iState.y) + go * iState.y; }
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
`;var cu=class{position=[];kind=[];quad(t,e,i,s,r){this.position.push(...t,...e,...i,...t,...i,...s);for(let o=0;o<6;o++)this.kind.push(r)}triangle(t,e,i,s){this.position.push(...t,...e,...i);for(let r=0;r<3;r++)this.kind.push(s)}box([t,e,i],[s,r,o],a){this.quad([t,e,o],[s,e,o],[s,r,o],[t,r,o],a),this.quad([s,e,i],[t,e,i],[t,r,i],[s,r,i],a),this.quad([t,e,i],[t,e,o],[t,r,o],[t,r,i],a),this.quad([s,e,o],[s,e,i],[s,r,i],[s,r,o],a),this.quad([t,r,o],[s,r,o],[s,r,i],[t,r,i],a),this.quad([t,e,i],[s,e,i],[s,e,o],[t,e,o],a)}geometry(){let t=new ei;return t.setAttribute("position",new te(this.position,3)),t.setAttribute("kind",new te(this.kind,1)),t.computeVertexNormals(),t}};function gM(){let n=new cu;n.box([-4.3,-9,-3.4],[4.3,.7,3.4],4),n.box([-4,.7,-3.1],[4,5.2,3.1],0),n.triangle([-4,5.2,3.1],[4,5.2,3.1],[0,8.6,3.1],0),n.triangle([4,5.2,-3.1],[-4,5.2,-3.1],[0,8.6,-3.1],0);for(let e of[-1,1]){let s=l=>[[e*5,4.45,l],[0,8.95,l],[0,9.45,l],[e*5,4.8500000000000005,l]],[r,o]=[s(4.1),s(-4.1)],a=(l,c,u,h,d)=>e>0?n.quad(l,c,u,h,d):n.quad(h,u,c,l,d);a(r[3],o[3],o[2],r[2],1),a(o[0],r[0],r[1],o[1],3),a(r[0],r[3],r[2],r[1],3),a(o[3],o[0],o[1],o[2],3),a(r[0],o[0],o[3],r[3],3)}n.box([1.9,6,-1.8],[3.1,10.2,-.6],4),n.box([-.75,.7,3.05],[.75,3.7,3.22],3);let t=(e,i,s,r,o=3.16)=>{n.quad([e-s,i-r,o],[e+s,i-r,o],[e+s,i+r,o],[e-s,i+r,o],2),n.box([e-s-.14,i-r-.14,o-.1],[e-s,i+r+.14,o+.1],3),n.box([e+s,i-r-.14,o-.1],[e+s+.14,i+r+.14,o+.1],3),n.box([e-s,i+r,o-.1],[e+s,i+r+.14,o+.1],3),n.box([e-s-.1,i-r-.16,o-.1],[e+s+.1,i-r,o+.26],3),n.box([e-.05,i-r,o-.05],[e+.05,i+r,o+.06],3),n.box([e-s,i-.05,o-.05],[e+s,i+.05,o+.06],3)};t(-2.35,2.75,.78,.82),t(2.35,2.75,.78,.82),t(0,6.3,.5,.5);for(let e of[-1,1]){let i=e*4.04,s=[[i,2,.8],[i,2,-.8],[i,3.6,-.8],[i,3.6,.8]];n.quad(...e>0?s:s.reverse(),2)}n.box([-1.2,-9,3.2],[1.2,.5,4.6],4),n.box([-3.8,.2,3.3],[-1.7,.95,4],3);for(let e=0;e<3;e++)n.box([-4.9,.3+e*.75,-2.6],[-4.05,.95+e*.75,1.6-e*.4],3);return n.geometry()}var xM=`varying vec3 p, n, o; varying float k, on; flat varying float luck;
${Hi}
void main(){
  vec3 N = normalize(n);
  vec4 a = texture2D(noise, vec2(o.x + o.z * 1.3, o.y) * .035 + luck), b = texture2D(noise, vec2(o.x - o.z, o.y * 7.) * .06 + luck * 3.);
  vec3 c = vec3(0.), col = vec3(.1); float wetness = .06;
  if (k < .5) {
    float board = abs(fract(o.x * .9 + o.z * .9) - .5);
    col = mix(vec3(.115,.085,.062), vec3(.24,.19,.145), b.r) * (.55 + .5 * a.g) * smoothstep(.0, .06, board);
  } else if (k < 1.5) {
    float row = abs(o.x) * 1.5;
    float gap = abs(fract(o.z * 1.15 + floor(row) * .5) - .5);
    float one = fract(sin(floor(row) * 7.1 + floor(o.z * 1.15 + floor(row) * .5) * 3.7) * 43.7);
    col = mix(vec3(.060,.062,.078), vec3(.135,.13,.15), a.r * .6 + one * .4) * (.45 + .55 * smoothstep(0., .22, fract(row))) * (.6 + .4 * smoothstep(.02, .08, gap));
    N = normalize(N + (vec3(a.g, a.b, a.r) - .5) * .35 + (one - .5) * .1); wetness = .55;
  } else if (k < 2.5) {
    float flame = .86 + .14 * sin(time * 7. + luck * 40.) * sin(time * 3.1 + luck * 9.);
    c = mix(vec3(1.2,.48,.13), vec3(2.0,1.02,.38), smoothstep(-.4, 1., a.r * 1.2 + (o.y - 2.6) * -.25)) * on * flame * 1.1;
    col = vec3(.02,.022,.03); wetness = .8;
  } else if (k < 3.5) { col = mix(vec3(.050,.034,.024), vec3(.125,.083,.055), b.g); wetness = .12; }
  else if (k < 4.5) { col = mix(vec3(.07,.07,.08), vec3(.19,.185,.19), a.r * a.g * 2.); wetness = .16; }
  else if (k < 5.5) { col = vec3(.44,.29,.10); wetness = .6; }
  c += col * fallsOn(p, N, .1) * 1.5 + shines(p, N, 40.) * wetness * .28;
  if (k < 1.5 || k > 2.5) c += col * vec3(1.,.52,.19) * on * max(.35 + .65 * dot(N, vec3(0., -.35, .9)), 0.) * exp(-length(o - vec3(0., 2.6, 5.4)) * .30) * 3.4;
  gl_FragColor = vec4(c, 1.);
}`,jo=(n,t=!0)=>{let e=new Si(new Float32Array(n*4),4);return t?e.setUsage(Bo):e};function vM(){let n=new cu,t=8,e=i=>{let s=i/t*9-4.5,r=Math.abs(s)/4.5;return{x:s*(1+.04*r),wide:1.55*(1-r**2.6)+.03,top:.95+.75*r**2.4,low:-.7+.5*r**3}};for(let i=0;i<t;i++){let[s,r]=[e(i),e(i+1)];for(let o of[1,-1]){let[a,l]=[[[s.x,s.low,o*s.wide*.55],[r.x,r.low,o*r.wide*.55]],[[s.x,s.top,o*s.wide],[r.x,r.top,o*r.wide]]],c=[[s.x,s.top,o*s.wide*.86],[r.x,r.top,o*r.wide*.86]],u=[[s.x,.25,o*s.wide*.6],[r.x,.25,o*r.wide*.6]],h=(d,m,x,_,p)=>o>0?n.quad(d,m,x,_,p):n.quad(_,x,m,d,p);h(a[0],a[1],l[1],l[0],0),h(l[0],l[1],c[1],c[0],3),h(c[0],c[1],u[1],u[0],3),h(u[0],u[1],[r.x,.25,0],[s.x,.25,0],3)}}return n.box([-1.6,.75,-1.1],[-1,.9,1.1],3),n.box([1.5,.75,-1.05],[2.1,.9,1.05],3),n.box([1.72,.3,-.09],[1.9,6.4,.09],3),n.box([1.1,5.6,-.06],[1.75,5.72,.06],3),n.box([.86,4.75,-.22],[1.3,5.4,.22],2),n.box([.82,5.4,-.26],[1.34,5.52,.26],5),n.geometry()}var hu=n=>zg(n,gM(),({isBoat:t})=>!t),kg=n=>zg(n,vM(),({isBoat:t})=>t,"float a = sin(time * .8 + spot.x) * .05; q.xy = vec2(q.x * cos(a) - q.y * sin(a), q.x * sin(a) + q.y * cos(a)); q.y += sin(time * 1.1 + spot.z) * .16;");function zg(n,t,e,i=""){let s=n.length,[r,o]=[jo(s,!1),jo(s)];n.forEach((l,c)=>{r.array.set([l.x,l.y,l.z,e(l,c)?l.size:0],c*4),o.array.set([l.turn,l.luck,1,.9+l.luck*.25],c*4)}),t.setAttribute("spot",r),t.setAttribute("look",o),t.instanceCount=s;let a=new ve(t,new Te({uniforms:{...Oe},vertexShader:`attribute float kind; attribute vec4 spot, look; varying vec3 p, n, o; varying float k, on; flat varying float luck; uniform float time;
void main(){
  float c = cos(look.x), s = sin(look.x); mat2 m = mat2(c, -s, s, c);
  o = position; k = kind; luck = look.y; on = look.z; n = normal; vec3 q = position * vec3(1., look.w, 1.); ${i}
  q.xz = m * q.xz; n.xz = m * n.xz; p = q * spot.w + spot.xyz;
  gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.);
}`,fragmentShader:xM}));return a.frustumCulled=!1,{mesh:a,light:(l,c)=>(o.array[l*4+2]=c,o.needsUpdate=!0)}}var _M={transparent:!0,blending:or,blendSrc:ts,blendDst:ts},yM=()=>{let n=new ei;return n.setAttribute("position",new qe(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3)),n.setIndex([0,1,2,0,2,3]),n.instanceCount=0,n};function Hg(n){let t=yM(),[e,i]=[jo(n),jo(n)];t.setAttribute("spot",e),t.setAttribute("tint",i);let s=new ve(t,new Te({..._M,depthWrite:!1,vertexShader:`attribute vec4 spot, tint; varying vec2 u; varying vec3 c;
void main(){ u = position.xy; c = tint.rgb; vec4 q = viewMatrix * vec4(spot.xyz, 1.); q.xy += position.xy * spot.w; q.z += spot.w * 1.; gl_Position = projectionMatrix * q; if (tint.r + tint.b < .002) gl_Position = vec4(2.); }`,fragmentShader:"varying vec2 u; varying vec3 c; void main(){ float r = length(u); if (r > 1.) discard; float g = pow(1. - r, 2.6) + .5 * exp(-r * r * 90.); gl_FragColor = vec4(c * g, 0.); }"}));s.frustumCulled=!1;let r=0;return{mesh:s,begin:()=>r=0,put(o,a,l,c,u,h,d){r>=n||(e.array.set([o,a,l,c],r*4),i.array.set([u,h,d,0],r*4),r++)},end(){t.instanceCount=r,e.needsUpdate=i.needsUpdate=!0}}}function Vg(n){let t=[new ws([[.02,0],[.6,0],[.62,.15],[.5,.9],[.42,1.5],[.38,1.95],[.28,2.26],[0,2.42]].map(([o,a])=>new At(o,a)),12),new tr(.34,12,9).translate(0,2.72,.04),new tr(.39,12,8,0,Math.PI*2,0,1.5).rotateX(-.35).translate(0,2.78,-.02)].map(o=>o.toNonIndexed()),e=new ei;for(let[o,a]of[["position",3],["normal",3]])e.setAttribute(o,new te(t.flatMap(l=>[...l.attributes[o].array]),a));e.setAttribute("kind",new te(t.flatMap((o,a)=>Array(o.attributes.position.count).fill(a)),1));let[i,s]=[jo(n.length),jo(n.length)];n.forEach(({x:o,y:a,z:l,size:c,luck:u,isBoat:h},d)=>{if(h)return i.array.set([o-.5,a+.5,l+.2,c*.78],d*4),s.array.set([u,0,1,0],d*4);i.array.set([o-(1.1+u*1.2)*c,a+.3*c,l+5.1*c,c*(.72+u*.22)],d*4),s.array.set([u,0,1,0],d*4)}),e.setAttribute("spot",i),e.setAttribute("look",s),e.instanceCount=n.length;let r=new ve(e,new Te({uniforms:{...Oe},side:Rn,vertexShader:`attribute float kind; attribute vec4 spot, look; varying vec3 p, n, o; varying vec4 l; varying float k; uniform float time;
void main(){ o = position; k = kind; l = look; n = normal; vec3 q = position; q.x += q.y * .03 * sin(time * .8 + look.x * 50.); q.y += look.y; p = q * spot.w + spot.xyz; gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.); }`,fragmentShader:`varying vec3 p, n, o; varying vec4 l; varying float k; ${Hi}
void main(){
  vec3 N = normalize(n), to = normalize(eye - p); if (dot(N, to) < 0.) N = -N;
  vec3 h = fract(l.x * vec3(7.3, 13.7, 29.1));
  vec3 col = k < .5 ? mix(vec3(.10,.07,.07), vec3(.34,.24,.20), h) : k < 1.5 ? mix(vec3(.52,.36,.28), vec3(.24,.14,.10), h.x) : mix(vec3(.07,.06,.06), vec3(.36,.33,.30), h.y);
  vec3 c = col * fallsOn(p, N, .3) * 1.5 + pow(1. - clamp(dot(N, to), 0., 1.), 3.) * fallsOn(p, normalize(N + vec3(0., .6, -.4)), .5) * .22;
  c += col * vec3(1.,.55,.21) * l.z * (.30 + .70 * max(dot(N, normalize(vec3(.55, .35, .75))), 0.)) * .55;
  gl_FragColor = vec4(c, 1.);
}`}));return r.frustumCulled=!1,{mesh:r,set(o,a,l){s.array[o*4+1]=a,s.array[o*4+2]=l,s.needsUpdate=!0}}}var Tn=4,Ce={x:-250,y:9,z:560},[oe,me,Be,Xe]=[0,1,2,3],Zr=4,gr=(n=0,t=0,e=0)=>new G(n,t,e),Jr=(n,{rough:t=.85,metal:e=0,carve:i=.5,grain:s=1,rim:r=1.2,...o}={})=>lu(new Bi({color:n,roughness:t,metalness:e,...o}),{carve:i,grain:s,rim:r}),$r=Jr("#6d4a33",{rough:.62}),hs=Jr("#3c2a22",{rough:.7}),cs=Jr("#2b2c33",{rough:.5,metal:.4}),bM=Jr("#1d2338",{rough:.62,carve:.8,rim:1.1}),MM=Jr("#c47a35",{rough:.8,carve:.15}),Gg=Jr("#f2b13c",{rough:.3,metal:.35,carve:0,grain:.3,emissive:"#7a4405",emissiveIntensity:.55}),SM=Jr("#8d93b8",{rough:.35,metal:.5,carve:0,grain:.3}),wM=new Qi({color:new Wt(3,1.75,.72)});function Se(n,t,{at:e=[0,0,0],turn:i=[0,0,0],to:s}={}){let r=new ve(n,t);return r.position.set(...e),r.rotation.set(...i),r.castShadow=r.receiveShadow=!0,s?.add(r),r}var Wn=(n,t,e)=>new Qs(n,t,e),TM={wide:{step:[2.5,.6,.22],half:.95,barrel:.78,stairs:3,box:[1.52,.02,.2],size:1},tall:{step:[1.3,1.3,.42],half:.62,barrel:-.62,stairs:5,box:[.52,0,.52],size:.74}},EM=({step:[n,t,e]})=>[0,1,2,3].map(i=>gr((i-1.5)*n,(3-i)*t,(i-1.5)*e));function AM({half:n},t){let[e,i]=[215,90],s=new wi(30,13,e,i).rotateX(-Math.PI/2),{position:r}=s.attributes,[o,a]=[t[0],t[3]],l=c=>{if(c<o.x-n)return[o.y+jt((o.x-n-c)/5)*2.2,o.z];if(c>a.x)return[a.y-jt((c-a.x-6.5)/2.4)*5,a.z];let u=t.findLastIndex(x=>x.x<=c+.001);if(u<0)return[o.y,o.z];let[h,d]=[t[u],t[Math.min(3,u+1)]],m=d===h?0:(c-h.x)/(d.x-h.x);return[Vt(h.y,d.y,m),Vt(h.z,d.z,m)]};for(let c=0;c<r.count;c++){let u=r.getX(c),h=r.getZ(c),[d,m]=l(u),x=Math.max(0,h-m-.75),_=Math.max(0,m-1-h),p=$o(u*.42+9,h*.42,6)-.3,f=se(.25+x*.6+_*.5);r.setX(c,u+(Sn(u*.9,h*.9+5)-.5)*.5*f),r.setY(c,Math.max(-6,d-.42+p*1.9*f-x*(.9+.8*Sn(u*.7,3.3))-_*.7))}return s.computeVertexNormals(),Se(s,bM)}function Wg(n,t=1.7){let e=new Ue,i=gn(Math.round(n*900)),s=Math.round(n*2/.24);for(let r=0;r<s;r++){let o=n*2/s;Se(Wn(o-.018,.06,t+(i()-.5)*.07),r%3?$r:hs,{at:[-n+o*(r+.5),-.03+(i()-.5)*.012,0],turn:[0,(i()-.5)*.012,0],to:e})}for(let r of[-1,1])Se(Wn(n*2+.06,.13,.1),hs,{at:[0,-.13,r*(t/2-.06)],to:e});for(let r of[-1,1])for(let o of[-1,1])Se(Wn(.13,3.4,.13),hs,{at:[r*(n-.08),-1.75,o*(t/2-.12)],to:e});return e}function RM(){let n=new Ue;Se(new ti(.035,.045,2.3,10),hs,{at:[0,1.15,0],to:n}),Se(Wn(.34,.045,.045),hs,{at:[.13,2.2,0],to:n});let t=new Ue;t.position.set(.27,1.96,0),n.add(t);let e=Se(new ti(.075,.06,.2,12),wM.clone(),{to:t});e.castShadow=!1;for(let s of[-.12,.12])Se(new ti(.1,.09,.03,12),cs,{at:[0,s,0],to:t});Se(new Oa(.1,.09,12),cs,{at:[0,.18,0],to:t});let i=new sr("#ffac55",0,46,1.7);return i.position.set(0,-.02,.16),t.add(i),{group:n,lamp:t,glass:e,light:i,is:0,wanted:0}}var qg={high:.66,wide:.25};function CM(){let n=new Ue,t=[[.2,0],[.235,.16],[.25,.33],[.235,.5],[.205,.65],[0,.65]].map(([e,i])=>new At(e,i));Se(new ws(t,20),$r,{to:n});for(let e of[.13,.5])Se(new Ts(.238,.014,6,24),cs,{at:[0,e,0],turn:[Math.PI/2,0,0],to:n});return n}function Xg(n=.27,t=.135){let e=new tr(1,40,26),{position:i}=e.attributes;for(let s=0;s<i.count;s++){let[r,o,a]=[i.getX(s),i.getY(s),i.getZ(s)],l=o>0?Math.max(0,Math.cos(r*7.4))**9*.16*o:0;i.setXYZ(s,r*n,(o>0?o*.9-l:o*.5)*t,a*t)}return e.computeVertexNormals(),Se(e,MM)}function IM(n){let t=new Ue,e=new Io(n);return e.colorSpace=Bn,Se(Wn(.46,.46,.03),$r,{at:[0,.27,-.02],to:t}),Se(new wi(.4,.4),new Bi({map:e,roughness:.9}),{at:[0,.27,.001],to:t}).castShadow=!1,t.rotation.x=-.16,t}var du={wide:.88,high:.5,deep:.46};function LM(){let n=new Ue,{wide:t,high:e,deep:i}=du;Se(Wn(t+.1,.06,i+.1),$r,{at:[0,-.03,0],to:n});for(let o of[-1,1])Se(Wn(.07,1.1,i),hs,{at:[o*(t/2-.04),-.6,0],to:n});Se(Wn(t,.04,i),hs,{at:[0,.02,0],to:n});for(let o of[-1,1])for(let a of[-1,1])Se(Wn(.035,e,.035),cs,{at:[o*(t/2-.017),e/2,a*(i/2-.017)],to:n});for(let o of[-1,1])Se(Wn(t,.03,.035),cs,{at:[0,e-.015,o*(i/2-.017)],to:n});let s=new ti(.011,.011,e,8);for(let o of[-.31,-.2,.2,.31])Se(s,cs,{at:[o,e/2,i/2-.017],to:n});for(let o of[-1,1])for(let a of[-.1,0,.1])Se(s,cs,{at:[o*(t/2-.017),e/2,a],to:n});let r=new Ue;r.position.set(0,e+.005,-i/2),Se(Wn(t+.05,.05,i+.05),$r,{at:[0,.025,i/2],to:r});for(let o of[-.29,.29])Se(Wn(.05,.056,i+.06),cs,{at:[o,.027,i/2],to:r});return n.add(r),{group:n,lid:r}}function PM(n){let t=new Ue,e=Se(new ti(.155,.155,.07,36),SM,{turn:[Math.PI/2,0,0],to:t});e.castShadow=!0;let i=new Bi({map:n,emissive:"#ffffff",emissiveMap:n,emissiveIntensity:.3,roughness:.8});Se(new Ua(.13,36),i,{at:[0,0,.037],to:t}).castShadow=!1;let s=new Ue;Se(new Ts(.085,.022,8,20,Math.PI),cs,{at:[0,.07,0],to:s});for(let r of[-1,1])Se(new ti(.022,.022,.1,8),cs,{at:[r*.085,.03,0],to:s});return s.position.y=.12,t.add(s),{group:t,bow:s,material:i}}var DM=18,zf=.15,uu=.056,NM=[{who:"ida",props:!1,turn:.5},{seed:9,props:!1,turn:.22,look:{garment:"coat",head:"beanie",hair:"bob",beard:0,belly:0,hunch:0,scarf:!0,shawl:!1,height:1.68,colors:{coat:"#3f7f56",accent:"#e0c690",legs:"#2b3b3a",skin:"#c98860",hair:"#3a2419"}}},{seed:33,props:!1,turn:-.12,look:{garment:"jacket",hem:.72,flare:.035,belt:!1,collar:!0,head:"hat",hair:"short",beard:0,belly:.4,hunch:0,scarf:!1,shawl:!1,height:1.76,colors:{coat:"#3a6ea5",accent:"#a5432f",legs:"#33364a",skin:"#8a5436",hair:"#2c1a14"}}},{who:"tomas",props:!1,turn:-.42}];function Yg(n,t,e){let i=new Ue;i.scale.setScalar(Tn),i.position.set(Ce.x,Ce.y,Ce.z),n.add(i);let s=new Ha("#7d8ad6","#2b2230",.9),r=(M,S)=>(M.castShadow=!0,M.shadow.mapSize.set(1024,1024),Object.assign(M.shadow.camera,{left:-S,right:S,top:S*.8,bottom:-S*.8,near:10,far:320}),M.shadow.normalBias=.12,M.shadow.radius=4,M.target.position.set(Ce.x+4,Ce.y+4,Ce.z),n.add(M,M.target),M);r(new Po("#ffd0a0",1.5),34).position.set(Ce.x-60,Ce.y+66,Ce.z+110);let a=r(new Po("#b9a2ff",0),34);a.position.set(Ce.x+80,Ce.y+90,Ce.z-110),n.add(s);let l=NM.map(({turn:M,...S})=>{let b=Bg(S);return b.turn=b.turnTo=M,i.add(b.group),b}),c=l.map(()=>i.add(CM()).children.at(-1)),u=l.map(()=>RM());i.add(...u.map(M=>M.group));let h=new Ue;Se(Wn(1.3,.06,.62),$r,{at:[0,.79,0],to:h}),Se(Wn(1.34,.12,.04),hs,{at:[0,.72,.3],to:h});for(let M of[-.58,.58])for(let S of[-.24,.24])Se(Wn(.07,.78,.07),hs,{at:[M,.39,S],to:h});for(let[M,S,b,g]of[[.12,.88,-.1,.3],[.44,.88,-.02,-.3],[.28,.88,.18,.05],[.28,1.06,.03,.5]]){let T=Xg();T.position.set(M,S,b),T.rotation.y=g,h.add(T)}let d=IM(t);d.position.set(-.36,.82,.02),d.visible=!1,h.add(d),i.add(h);let m=Object.fromEntries(Object.entries(TM).map(([M,S])=>{let b=EM(S),g=new Ue;g.add(AM(S,b)),b.forEach((N,F)=>{let R=Wg(S.half);if(R.position.copy(N),g.add(R),F===3){let U=Wg(1);U.position.set(N.x+S.half+1.02,N.y,N.z),g.add(U);return}let B=b[F+1],W=N.x+S.half,V=B.x-S.half;for(let U=1;U<=S.stairs;U++){let q=U/(S.stairs+1),Q=Math.max(.3,(V-W)/S.stairs+.04);Se(Wn(Q,.07,.95),U%2?$r:hs,{at:[Vt(W,V,q),Vt(N.y,B.y,q)-.03,Vt(N.z,B.z,q)],to:g})}}),i.add(g);let T=(N,F,R)=>({x:Ce.x+N*Tn,y:Ce.y+F*Tn,z:Ce.z+R*Tn}),[I,A]=[b[0],b[3]],P=hu([{...T(I.x-S.half-1.5,I.y-.3,I.z-2.9),size:2.5,turn:.1,luck:.3},{...T(A.x+S.half+4.4,A.y-.3,A.z-3.4),size:2.4,turn:-.12,luck:.7}]);return n.add(P.mesh),P.light(0,.42),P.light(1,.42),[M,{layout:S,spots:b,own:g,huts:P.mesh}]})),x,_=Array.from({length:DM},()=>{let M=Se(new ti(zf*.985,zf,uu*.74,28),Gg,{to:i});return Se(new Ts(zf*.8,.011,6,28),Gg,{at:[0,uu*.37,0],turn:[Math.PI/2,0,0],to:M}),M.visible=!1,{mesh:M,owner:void 0,place:0,turn:Math.random()*6}}),p=new Io(e);p.colorSpace=Bn,p.anisotropy=8;let f=[oe,me,Be].map(()=>{let M={...LM(),lock:PM(p),is:0,wanted:0,lift:1,isOpen:!0,shine:0,rattle:0,place:gr()};return Object.assign(M.lock,{is:0,wanted:0,bowIs:0,isOpen:!1,way:void 0}),i.add(M.group,M.lock.group),M}),y=Xg(.3,.15);l[Xe].hold(y,"both"),y.position.set(0,.02,.1);let E={group:i,people:l,lanterns:u,coins:_,code:d,boxes:f,get spots(){return x.spots},get half(){return x.layout.half},lay(M){x=m[M?"tall":"wide"];for(let g of Object.values(m))g.own.visible=g.huts.visible=g===x;let{spots:S,layout:b}=x;l.forEach((g,T)=>{g.guest||(g.group.position.copy(S[T]),c[T].position.set(S[T].x+b.barrel,S[T].y,S[T].z+.42),u[T].group.position.set(S[T].x-(b.half-.12)*Math.sign(b.barrel),S[T].y,S[T].z-.62),u[T].group.scale.x=Math.sign(b.barrel))}),f.forEach((g,T)=>g.place.set(...b.box).add(S[T])),h.position.set(S[3].x+b.half+.72,S[3].y,S[3].z+.1),l[oe].guest&&E.visit(!0)},at(M,S=0,b=0,g=0){let T=x.spots[M];return{x:Ce.x+(T.x+S)*Tn,y:Ce.y+(T.y+b)*Tn,z:Ce.z+(T.z+g)*Tn}},pile:M=>_.filter(S=>S.owner===M),till(M,S=0){let{x:b,y:g,z:T}=c[M].position;return{x:Ce.x+b*Tn,y:Ce.y+(g+qg.high+S)*Tn,z:Ce.z+T*Tn}},deal(M,{drops:S=!1,only:b}={}){if(!b)for(let g of _)g.owner=g.way=void 0;M.forEach((g,T)=>{if(!(b&&!b.includes(T))){for(let I of E.pile(T))I.owner=void 0;_.filter(I=>I.owner===void 0).slice(0,g).forEach((I,A)=>Object.assign(I,{owner:T,place:A,way:S?{t:-A*.09,seconds:.4,from:void 0}:void 0}))}})},give(M,S,b=1/0,{seconds:g=.75,apart:T=.07,onLand:I=()=>{}}={}){let A=E.pile(M).sort((N,F)=>F.place-N.place).slice(0,b),P=E.pile(S).length;return A.forEach((N,F)=>Object.assign(N,{owner:S,place:P+F,way:{t:-F*T,seconds:g,from:N.mesh.position.clone(),onLand:()=>I(F)}})),A.length*T+g},visit(M){let S=l[oe];if(S.guest=M,!M)return E.lay(x===m.tall);S.group.position.set(x.spots[3].x+x.layout.half+1.72,x.spots[3].y,x.spots[3].z+.12)},lockAt:M=>f[M].lock.group.getWorldPosition(gr()),overBox(M,S=0){let{x:b,y:g,z:T}=f[M].place;return{x:Ce.x+b*Tn,y:Ce.y+(g+(du.high+S)*x.layout.size)*Tn,z:Ce.z+T*Tn}},showLock(M){let{lock:S}=f[Be];S.held=gr(...M),S.isOpen=!1,S.wanted=1},handOutLock(M){let S=f[Be].lock.held??f[Be].lock.from,{lock:b}=f[M];Object.assign(b,{held:void 0,from:S,isOpen:!0,wanted:1,is:M===Be?b.is:1,way:{t:0}})},box(M,{isThere:S,isOpen:b,isLocked:g}){let T=f[M];S!==void 0&&(T.wanted=T.lock.wanted=S?1:0),b!==void 0&&(T.isOpen=b),g!==void 0&&(T.lock.isOpen=!g)},handOver(){let[M,S]=[l[oe],l[Xe]],b=i.worldToLocal(y.getWorldPosition(gr()));S.hold(null,"both"),i.add(y),E.loafWay={t:0,from:b,done:()=>(M.hold(y,"both"),y.position.set(0,.02,.1))}},loaf:(M=gr())=>y.getWorldPosition(M),update(M,S,b){a.intensity=7*b,l.forEach((A,P)=>{if(!A.group.visible)return;let N=A.guest?void 0:x.spots[P];A.back=nn(A.back??0,A.backTo??0,M,3.2),N&&A.group.position.set(N.x,N.y,N.z-A.back*.75),A.now=nn(A.now??A.turn,A.turnTo,M,4.5),A.group.rotation.y=A.now,A.update(M)}),u.forEach((A,P)=>{A.is=nn(A.is,A.wanted,M,3.5);let N=A.is*(1+.05*Math.sin(S*9+P*2)*Math.sin(S*4.1+P));A.light.intensity=46*N,A.glass.material.color.setRGB(.06+3*N,.05+1.75*N,.05+.72*N),A.lamp.rotation.z=Math.sin(S*1.3+P)*.05});let{size:g}=x.layout;f.forEach((A,P)=>{let{group:N,lid:F,lock:R,place:B}=A;A.is=nn(A.is,A.wanted,M,7),A.lift=nn(A.lift,A.isOpen?1:0,M,9),A.shine=nn(A.shine,0,M,1.3),A.rattle=Math.max(0,A.rattle-M),N.visible=A.is>.02,N.position.copy(B),N.scale.setScalar(Math.max(.001,A.is*g)),F.rotation.x=-1.75*A.lift,R.is=nn(R.is,R.wanted,M,7),R.bowIs=nn(R.bowIs,R.isOpen?1:0,M,16),R.bow.position.y=.12+.07*R.bowIs,R.bow.rotation.y=.9*R.bowIs,R.material.emissiveIntensity=.3+.7*A.shine,R.group.visible=R.is>.02&&(N.visible||!!(R.held||R.way));let W=gr(0,du.high-.1,du.deep/2+.05).multiplyScalar(g).add(B),V=g;if(R.held)R.group.position.copy(x.spots[Xe]).add(R.held),V=1.45;else if(R.way){R.way.t+=M/.95;let q=Vn(se(R.way.t));R.group.position.copy(x.spots[Xe]).add(R.from).lerp(W,q),R.group.position.y+=Math.sin(q*Math.PI)*.5,V=Vt(1.45,g,q),R.way.t>=1&&(R.way=void 0)}else R.group.position.copy(W);let U=Math.sin(A.rattle*42)*Math.min(1,A.rattle*2.5);R.group.rotation.set(0,0,U*.28),F.rotation.x-=Math.abs(U)*.05,R.group.scale.setScalar(Math.max(.001,R.is*V))});let T=(A,P,N)=>{if(A>=Zr){let{x:W,y:V,z:U}=f[A-Zr].place;return[W+(P%2?.215:-.215)*g,V+(.04+uu*(Math.floor(P/2)+.5))*g,U+.02*g]}let{x:F,y:R,z:B}=c[A].position;return[F+Math.sin(N*5)*.03,R+qg.high+uu*(P+.5),B+Math.cos(N*5)*.03]};for(let A of _){let{mesh:P,owner:N,place:F,way:R}=A;if(P.visible=N!==void 0&&!(R&&!R.from&&R.t<0),N===void 0)continue;let B=T(N,F,A.turn);if(P.scale.setScalar(nn(P.scale.x,N>=Zr?g:1,M,6)),R){R.t+=M/R.seconds;let W=se(R.t),V=R.from??gr(B[0],B[1]+.9,B[2]),U=R.from?Vn(W):W*W;P.position.set(Vt(V.x,B[0],U),Vt(V.y,B[1],U)+(R.from?Math.sin(W*Math.PI)*.55:0),Vt(V.z,B[2],U)+(R.from?Math.sin(W*Math.PI)*.45:0)),P.rotation.set(R.from?Math.sin(W*Math.PI)*1.3:0,A.turn,R.from?W*Math.PI*2:0),W>=1&&(A.way=void 0,R.onLand?.())}else P.position.set(...B),P.rotation.set(0,A.turn,0)}let{loafWay:I}=E;if(I){I.t+=M/1.1;let A=se(I.t),P=l[oe].group.position;y.position.set(Vt(I.from.x,P.x-.3,Vn(A)),Vt(I.from.y,P.y+.8,Vn(A))+Math.sin(A*Math.PI)*.22,Vt(I.from.z,P.z+.3,Vn(A))),A>=1&&(E.loafWay=void 0,I.done())}}};return E}var Zg=[46,26,40],Qo={time:Oe.time,wet:Oe.wet,eye:Oe.eye,blur:{value:1},shape:{value:new At},turn:{value:new Yt}};function $g(n){let t=gn(3),e=new ei;e.setAttribute("position",new qe(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3)),e.setIndex([0,1,2,0,2,3]);let i=Float32Array.from({length:n*4},(r,o)=>o%4<3?t()*Zg[o%4]:t());e.setAttribute("spot",new Si(i,4)),e.instanceCount=n;let s=new ve(e,new Te({uniforms:Qo,side:Rn,transparent:!0,depthTest:!1,depthWrite:!1,blending:or,blendSrc:ts,blendDst:qa,vertexShader:`attribute vec4 spot; uniform float time, blur, wet; uniform vec3 eye; uniform vec2 shape; uniform mat3 turn;
varying vec2 u; varying float along, a; flat varying vec2 side;
const vec3 box = vec3(${Zg.join(".,")}.);
void main(){
  vec3 dir = normalize(vec3(.10, -1., .03));
  float fast = 8.5 + 1.5 * spot.w;
  // The block of rain hangs before the eye and repeats itself.
  vec3 ahead = turn * vec3(0., 0., -box.z * .52);
  vec3 p = mod(spot.xyz + dir * fast * time - eye - ahead + box * .5, box) - box * .5 + ahead + eye;
  float size = mix(.0075, .017, spot.w * spot.w) + .040 * pow(fract(spot.w * 7.13), 14.), half_ = size + fast * blur * .5;
  vec4 A = projectionMatrix * viewMatrix * vec4(p - dir * (half_ - size), 1.), B = projectionMatrix * viewMatrix * vec4(p + dir * (half_ - size), 1.);
  if (A.w < .9 || B.w < .9 || fract(spot.w * 91.7) > wet) { gl_Position = vec4(2.); return; }
  vec2 s = shape * .5, P = A.xy / A.w * s, Q = B.xy / B.w * s, d = Q - P; float l = length(d); d = l > .01 ? d / l : vec2(0., -1.);
  float r = size / A.w * projectionMatrix[1][1] * s.y, wide = max(r, .55);
  u = vec2(position.x, position.y); along = 1. + l * .5 / wide; side = vec2(-d.y, d.x);
  a = min(1., r / wide) * mix(1., mix(1., .22, smoothstep(1.2, 4., r)), smoothstep(1., 8., l / wide)) * mix(1., .30, smoothstep(0., 8., l / wide)) * smoothstep(1., 2.6, A.w) * smoothstep(box.z, box.z * .7, A.w);
  gl_Position = vec4((mix(P, Q, position.y * .5 + .5) + side * position.x * wide + d * position.y * wide) / s, 0., 1.);
}`,fragmentShader:`varying vec2 u; varying float along, a; flat varying vec2 side;
void main(){
  vec2 q = vec2(u.x, sign(u.y) * max(abs(u.y) * along - along + 1., 0.));
  float r = dot(q, q); if (r > 1.) discard;
  vec2 way = vec2(side.y, -side.x);
  float edge = smoothstep(1., .72, r), k = a * edge;
  // A ball of water turns the picture round.
  vec2 off = -(side * q.x + way * q.y) * (.16 + .30 * r);
  float bright = pow(max(1. - length(q - vec2(-.38, .42)), 0.), 6.) * 1.8 + pow(r, 4.) * .30 + smoothstep(1.5, 6., along) * .8;
  gl_FragColor = vec4(off * k, bright * k, k);
}`}));return s.frustumCulled=!1,s}var fu=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},FM=new Es(-1,1,1,-1,0,1),Hf=class extends cn{constructor(){super(),this.setAttribute("position",new te([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new te([0,2,0,0,2,0],2))}},UM=new Hf,pu=class{constructor(t){this._mesh=new ve(UM,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,FM)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var mu={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var Jg={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Wt(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var ta=class n extends fu{constructor(t,e=1,i,s){super(),this.strength=e,this.radius=i,this.threshold=s,this.resolution=t!==void 0?new At(t.x,t.y):new At(256,256),this.clearColor=new Wt(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new _n(r,o,{type:mn,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){let h=new _n(r,o,{type:mn,depthBuffer:!1});h.texture.name="UnrealBloomPass.h"+u,h.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(h);let d=new _n(r,o,{type:mn,depthBuffer:!1});d.texture.name="UnrealBloomPass.v"+u,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),r=Math.round(r/2),o=Math.round(o/2)}let a=Jg;this.highPassUniforms=nl.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Te({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new At(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new G(1,1,1),new G(1,1,1),new G(1,1,1),new G(1,1,1),new G(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=nl.clone(mu.uniforms),this.blendMaterial=new Te({uniforms:this.copyUniforms,vertexShader:mu.vertexShader,fragmentShader:mu.fragmentShader,premultipliedAlpha:!0,blending:As,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Wt,this._oldClearAlpha=1,this._basic=new Qi,this._fsQuad=new pu(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let i=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(i,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(i,s),this.renderTargetsVertical[r].setSize(i,s),this.separableBlurMaterials[r].uniforms.invSize.value=new At(1/i,1/s),i=Math.round(i/2),s=Math.round(s/2)}render(t,e,i,s,r){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this._fsQuad.render(t),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(i),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(t){let e=[],i=t/3;for(let o=0;o<t;o++)e.push(.39894*Math.exp(-.5*o*o/(i*i))/i);let s=[],r=[];for(let o=1;o<t;o+=2){let a=e[o],l=o+1<t?e[o+1]:0,c=a+l;s.push((o*a+(o+1)*l)/c),r.push(c)}return new Te({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new At(.5,.5)},direction:{value:new At(.5,.5)},centerWeight:{value:e[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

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

				}`})}_getCompositeMaterial(t){return new Te({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};ta.BlurDirectionX=new At(1,0);ta.BlurDirectionY=new At(0,1);var OM=document.querySelector("#storm"),Ge=new kh({canvas:OM,powerPreference:"high-performance",antialias:!1});Ge.outputColorSpace=Cr;Ge.setClearColor(0,0);Ge.autoClear=!1;var we=new In(46,1,1,9e3),Ei=new In(46,1,1,9e3),Kr=new ji,xu=new ji,vu=new ji,Gf=new ji,BM=new ji,Qg=new ji;Qg.add($g(innerWidth<700?2600:5200));var Vf=new ve(new wi(2,2));Vf.frustumCulled=!1;var kM=new Es(-1,1,1,-1,0,1),zM="varying vec2 uv_; void main(){ uv_ = uv; gl_Position = vec4(position.xy, 0., 1.); }",jr=n=>new _n(4,4,{type:mn,...n}),Ll=jr({samples:4,depthTexture:new Oi(4,4,pi)}),Wf=jr({depthBuffer:!1}),yu=jr({depthBuffer:!1}),qf=jr({}),Xf=jr({depthBuffer:!1}),_u=jr({depthBuffer:!1}),Yf=jr({depthBuffer:!1});Wr.mirror.value=qf.texture;Wr.sky.value=yu.texture;var Zf=(n,t,e={})=>new Te({depthTest:!1,depthWrite:!1,uniforms:t,vertexShader:zM,fragmentShader:n,...e}),t1=Zf(`varying vec2 uv_; uniform sampler2D picture; uniform vec2 dot_;
void main(){ vec4 c = texture2D(picture, uv_) * .25;
for (int i = 0; i < 4; i++) { float a = float(i) * 1.5708; vec2 d = vec2(cos(a), sin(a)); c += texture2D(picture, uv_ + d * dot_ * 1.2) * .115; c += texture2D(picture, uv_ + vec2(d.x - d.y, d.x + d.y) * dot_ * 1.3) * .0725; }
gl_FragColor = c; }`,{picture:{value:Wf.texture},dot_:{value:new At}}),Kg=Zf(`varying vec2 uv_;
uniform sampler2D picture, depth, clouds, flashes; uniform mat4 back; uniform float thick;
${Hi}
void main(){
  float z = texture2D(depth, uv_).r;
  vec4 at = back * vec4(vec3(uv_, z) * 2. - 1., 1.); at.xyz /= at.w;
  vec3 ray = at.xyz - eye; float far = length(ray); ray /= far;
  vec3 above = texture2D(clouds, uv_).rgb, c;
  if (z >= 1.) { c = above; far = 2600.; }
  else {
    c = texture2D(picture, uv_).rgb;
    vec3 p = at.xyz;
    // The mountain goes up into the clouds, and rain hangs before all that is far.
    float wisp = texture2D(noise, p.xy * .0021 + time * .002).r + .5 * texture2D(noise, p.xy * .0083 - time * .004).g;
    float into = smoothstep(${Us-170}., ${Us+30}., p.y + (wisp - .75) * 210.);
    float veil = 1. - exp(-pow(far / 1250., 1.7) * (.55 + .5 * wet));
    // Banks of mist lie on the slope.
    float bank = smoothstep(.62, 1.15, wisp) * smoothstep(20., 120., p.y) * .30 * wet;
    vec3 mist = vec3(.028,.033,.058) + glow * .42 * mix(vec3(1.), VIOLET, .85);
    c = mix(c, mist, clamp(bank * smoothstep(120., 500., far), 0., 1.));
    c = mix(c, mist * 1.05, veil * (p.y < .5 ? mix(.72, 1., smoothstep(700., 2300., far)) : 1.));
    c = mix(c, above, into);
  }
  // Every light hangs in the wet air.
  for (int i = 0; i < ${ri}; i++) {
    if (i >= lampCount) break;
    if (lampAt[i].w < 0.) continue;
    vec3 v = lampAt[i].xyz - eye; float b = dot(v, ray), size = lampAt[i].w * .6 + 6., q = sqrt(max(dot(v, v) - b * b, 0.) + size * size);
    float s = (atan((far - b) / q) + atan(b / q)) / q;
    c += lampIs[i] * mix(vec3(.80,.72,1.), VIOLET, clamp(q / 200., 0., .9)) * s * thick * exp(-q * .0016) * (.35 + .65 * wet) * smoothstep(${Us+260}., ${Us-60}., lampAt[i].y);
  }
  vec4 f = texture2D(flashes, uv_);
  c = c * (1. - clamp(f.a, 0., 1.)) + f.rgb;
  gl_FragColor = vec4(c, 1.);
}`,{...Oe,picture:{value:Ll.texture},depth:{value:Ll.depthTexture},clouds:{value:yu.texture},flashes:{value:Xf.texture},back:{value:new Gt},thick:{value:.1}}),ea=new ta(new At(256,256),.4,.72,1),Pl={picture:{value:_u.texture},drops:{value:Yf.texture},clock:{value:0},light:{value:1},shape:{value:1},wideGlow:{value:new G}},HM=Zf(`varying vec2 uv_; uniform sampler2D picture, drops; uniform float clock, light, shape; uniform vec3 wideGlow;
vec3 film(vec3 x){ return clamp((x * (2.51 * x + .03)) / (x * (2.43 * x + .59) + .14), 0., 1.); }
void main(){
  vec4 w = texture2D(drops, uv_);
  vec2 d = uv_ - .5; vec2 e = d * vec2(min(shape, 1.), min(1. / shape, 1.) * .5 + .5); float r = dot(e, e);
  vec2 off = w.a > .001 ? w.xy / vec2(max(shape, 1.), max(1. / shape, 1.)) : vec2(0.);
  vec2 u = clamp(uv_ + off, .003, .997);
  vec3 c = vec3(texture2D(picture, u - d * r * .0026).r, texture2D(picture, u).g, texture2D(picture, u + d * r * .0026).b);
  c = mix(c, c * 1.2 + (vec3(.075,.088,.135) + wideGlow * 7.) * w.z / max(w.a, .001), w.a);
  c *= 1. - smoothstep(.12, .62, r) * .55;
  c = film(c * light);
  c = pow(c, vec3(1. / 2.2));
  c = mix(c, c * c * (3. - 2. * c), .5);
  float g = fract(sin(dot(gl_FragCoord.xy + fract(clock * 7.) * 91., vec2(12.9898, 78.233))) * 43758.5453) - .5;
  gl_FragColor = vec4(c + g * .026 * (1. - .5 * c), 1.);
}`,Pl),Cl=1,Il=1;function e1({W:n,H:t,ratio:e}){[Cl,Il]=[n,t],Ge.setPixelRatio(e),Ge.setSize(Cl,Il,!1);let[i,s]=[Math.round(Cl*e),Math.round(Il*e)];for(let l of[Ll,Xf,_u,Yf])l.setSize(i,s);qf.setSize(Math.round(i*.4),Math.round(s*.4));let r=Math.min(.5,470/Math.max(i,s)),[o,a]=[Math.round(i*r),Math.round(s*r)];Wf.setSize(o,a),yu.setSize(o,a),t1.uniforms.dot_.value.set(1/o,1/a),ea.setSize(i>>1,s>>1),fr.shape.value.set(i,s),fr.thin.value=e,Qo.shape.value.set(i,s),Pl.shape.value=Cl/Il,we.aspect=Cl/Il}var n1=new Set,gu=(n,t)=>{n1.has(n)||(Vf.material=n,Ge.setRenderTarget(t),Ge.render(Vf,kM))},jg=new Gt().makeScale(1,-1,1),VM=new Gt().makeScale(-1,1,1);function i1(n){we.updateProjectionMatrix(),we.updateMatrixWorld(),Oe.eye.value.copy(we.position);let t=new Gt().multiplyMatrices(we.matrixWorld,we.projectionMatrixInverse);bl.uniforms.back.value.copy(t),bl.uniforms.frame.value=(bl.uniforms.frame.value+1)%64,Kg.uniforms.back.value.copy(t),Wr.skyBy.value.multiplyMatrices(we.projectionMatrix,new Gt().extractRotation(we.matrixWorldInverse)),Qo.turn.value.setFromMatrix4(we.matrixWorld),gu(bl,Wf),gu(t1,yu),Ei.projectionMatrix.multiplyMatrices(VM,we.projectionMatrix),Ei.projectionMatrixInverse.copy(Ei.projectionMatrix).invert(),Ei.matrixWorldInverse.multiplyMatrices(we.matrixWorldInverse,jg),Ei.matrixWorld.copy(Ei.matrixWorldInverse).invert(),Ei.matrixAutoUpdate=Ei.matrixWorldAutoUpdate=!1,Wr.mirrorBy.value.multiplyMatrices(Ei.projectionMatrix,we.matrixWorldInverse).multiply(jg),Ge.setRenderTarget(qf),Ge.clear();for(let e of Kr.children)e.userData.thin?.(.35);Ge.render(Kr,Ei);for(let e of Kr.children)e.userData.thin?.(1);Ge.render(xu,Ei),fr.depth.value=null,fr.isMirror.value=1,Ge.render(vu,Ei),fr.isMirror.value=0,Ge.setRenderTarget(Ll),Ge.clear(),Ge.render(Kr,we),Ge.render(Gf,we),Ge.render(xu,we),fr.depth.value=Ll.depthTexture,Ge.setRenderTarget(Xf),Ge.clear(),Ge.render(vu,we),Ge.render(BM,we),gu(Kg,_u),n1.has(ea)||ea.render(Ge,null,_u,n,!1),Ge.setRenderTarget(Yf),Ge.clear(),Ge.render(Qg,we),gu(HM,null)}var s1={en:{title:"The Flash Runs Back",slow:"Paid. It took Ida just seconds to buy her bread. A new page in Bitcoin\u2019s ledger is called a block. One appears every ten minutes on average. How can both be true?",idea:"This is Lightning. Two people lock bitcoin into a channel. They can change their shares over and over. When they close it together, Bitcoin records the final balances.",network:"Channels like these form a network. Ida and Tom\xE1s even have a direct channel. Look at who owns what in it.",bank:"There are twelve points of light in the channel. Tom\xE1s has ten and Ida has two. The loaf costs five. Which of them can send five right now?",route:"Tom\xE1s could. Ida is three short. What matters is how much can move in the right direction. That\u2019s liquidity.",second:"But there\u2019s another way. In her channel to the first stop Ida has nine points. She can use seven here. Five for bread and, in this example, two for the detour.",problem:"The other route runs through two strangers. What stops the first one from just keeping the money?",stepOne:"Tom\xE1s has his device pick a secret. He sends out only its fingerprint. Imagine a lock that opens only for the matching secret.",stepTwo:"Ida locks up seven of her nine points. The first stop locks up six of its own. The second locks up five for Tom\xE1s. All three locks open with the same secret.",stepThree:"Tom\xE1s reveals the secret and gets his five. Now his neighbour knows it. He claims six. And the one before him gets seven.",fees:"Each stop gets one more point than it gives up. Its fee. We\u2019ve made the fees extra large so you can see them. The balances change. The total in each channel stays the same.",safe:"What if Tom\xE1s never reveals the secret? The box stays locked. If someone drops out, the parties can release the funds. In a dispute they have to wait for deadlines.",quick:"Back at the counter. Ida scans the invoice and confirms. A few seconds later the bread is paid for. No new block was needed.",take:"Promises travel forward. The secret that fulfils them travels back.",next:"How private can a payment on your phone be?",s1:"A secret and a lock",s2:"Three promises",s3:"The secret runs back",cues:{page:"A new page",room:"ten minutes",aside:"into a channel",later:"close it",name:"Channels like",keep:"stops",lock:"fingerprint",only:"matching secret",first:"seven",second:"six",third:"five for",learns:"Now his",six:"claims six",seven:"gets seven",drops:"drops out",back:"release",few:"A few seconds",paid:"paid for"},ida:"Ida",tomas:"Tom\xE1s, baker",firstStop:"Stop A",secondStop:"Stop B",page:"Next Bitcoin block",book:"The book",minutes:"10 min on average",full:"full",bread:"Ida\u2019s bread",waits:"waits in this example",aside:"set aside for this",written:"final balances at closing",keeps:"without a lock?",nothing:"gets nothing",secret:"his secret",paid:"paid",extra:"one point kept",shut:"stays shut",gone:"drops out",returned:"back with Ida",scan:"Scan to pay",wait:"One moment",done:"Paid",wordForBread:"Cinnamon star",truth:["A Lightning channel has a balance on each side. The twelve points, five for bread and one per stop are round numbers for this story. Real limits also depend on reserves, fees and pending payments. Directly Ida has two. She has nine in her channel to the first stop.","Only the amounts being forwarded appear on the steps. When the payment succeeds the three channels change from 9/3 to 2/10, 7/5 to 1/11 and 10/2 to 5/7. Each still holds twelve. No new coins have been created.","The name \u201CCinnamon star\u201D on the card represents 32 random bytes made on your device. Each box in the film checks the same SHA-256 fingerprint. A conditional payment of this kind is called a hash time locked contract, or HTLC. The phone and code are illustrations.","An agreed cancellation can release funds early. Otherwise block heights determine deadlines. The incoming HTLC expires later than the outgoing one, leaving time to make a claim. The 40-block steps here are an example, not a network constant. A node or a service acting for it must respond in time.","In a common cloud-to-ground strike a faint leader comes down and a much brighter return stroke travels up. Our slow-motion flash follows that path. Lightning payments need a suitable route, available participants and enough capacity in the right direction."]},de:{title:"Der Blitz l\xE4uft zur\xFCck",slow:"Bezahlt. Ida hat f\xFCr ihr Brot nur ein paar Sekunden gebraucht. Im Zahlungsbuch von Bitcoin hei\xDFt eine neue Seite Block. Im Schnitt kommt alle zehn Minuten eine dazu. Wie passt das zusammen?",idea:"Das ist Lightning. Zwei Menschen legen Bitcoin in einem Kanal fest. Sie k\xF6nnen ihre Anteile immer wieder neu aufteilen. Beim gemeinsamen Schlie\xDFen kommt der Endstand ins Bitcoin-Buch.",network:"Solche Kan\xE4le bilden ein Netz. Ida und Tom\xE1s haben sogar einen direkten Kanal. Schau, wem dort wie viel geh\xF6rt.",bank:"Zw\xF6lf Lichtpunkte im Kanal. Zehn geh\xF6ren Tom\xE1s und zwei geh\xF6ren Ida. Das Brot kostet f\xFCnf. Wer von beiden kann gerade f\xFCnf verschicken?",route:"Tom\xE1s k\xF6nnte es. Ida fehlen drei. Entscheidend ist, wie viel in die richtige Richtung flie\xDFen kann. Das nennt man Liquidit\xE4t.",second:"Aber da ist noch ein Weg. Im Kanal zur ersten Station hat Ida neun Punkte. Hier kann sie sieben einsetzen. F\xFCnf f\xFCrs Brot und in diesem Beispiel zwei f\xFCr den Umweg.",problem:"Auf dem Umweg liegen zwei fremde Stationen. Was h\xE4lt die erste davon ab, das Geld einfach zu behalten?",stepOne:"Tom\xE1s l\xE4sst sein Ger\xE4t ein Geheimnis ziehen. Er gibt nur dessen Fingerabdruck heraus. Stell ihn dir wie ein Schloss vor. Nur das passende Geheimnis \xF6ffnet es.",stepTwo:"Ida legt sieben ihrer neun Punkte unter Verschluss. Die erste Station bindet sechs eigene. Die zweite f\xFCnf f\xFCr Tom\xE1s. Alle drei Schl\xF6sser passen zum gleichen Geheimnis.",stepThree:"Tom\xE1s gibt das Geheimnis preis und bekommt seine f\xFCnf. Jetzt kennt es sein Nachbar. Er holt sich sechs. Und die Station davor bekommt sieben.",fees:"Jede Station bekommt einen Punkt mehr, als sie abgibt. Ihre Geb\xFChr. Wir haben sie extra gro\xDF gezeichnet. Die Anteile verschieben sich. Die Summe in jedem Kanal bleibt gleich.",safe:"Und wenn Tom\xE1s das Geheimnis gar nicht verr\xE4t? Die Kiste bleibt zu. Steigt jemand aus, k\xF6nnen die Beteiligten die Betr\xE4ge wieder freigeben. Im Streitfall m\xFCssen sie Fristen abwarten.",quick:"Zur\xFCck an der Theke. Ida scannt die Rechnung und best\xE4tigt. Ein paar Sekunden sp\xE4ter ist das Brot bezahlt. Kein neuer Block war n\xF6tig.",take:"Nach vorn laufen die Zusagen. Zur\xFCck kommt das Geheimnis, das sie einl\xF6st.",next:"Wie privat kann eine Zahlung mit dem Handy eigentlich sein?",s1:"Geheimnis und Schloss",s2:"Drei Zusagen",s3:"Das Geheimnis l\xE4uft zur\xFCck",cues:{page:"Im Zahlungsbuch",room:"Im Schnitt",aside:"Kanal fest",later:"gemeinsamen",name:"Solche Kan\xE4le",keep:"Was h\xE4lt",lock:"Fingerabdruck",only:"passende Geheimnis",first:"sieben",second:"sechs",third:"f\xFCnf f\xFCr",learns:"Jetzt kennt",six:"holt sich sechs",seven:"bekommt sieben",drops:"Steigt jemand",back:"wieder freigeben",few:"Ein paar Sekunden",paid:"Brot bezahlt"},ida:"Ida",tomas:"Tom\xE1s, B\xE4cker",firstStop:"Station A",secondStop:"Station B",page:"N\xE4chster Block",book:"Das Buch",minutes:"im Mittel 10 Minuten",full:"voll",bread:"Idas Brot",waits:"wartet in diesem Beispiel",aside:"daf\xFCr beiseitegelegt",written:"Endstand beim Schlie\xDFen",keeps:"ohne Schloss?",nothing:"bekommt nichts",secret:"sein Geheimnis",paid:"bezahlt",extra:"ein Punkt Geb\xFChr",shut:"bleibt zu",gone:"steigt aus",returned:"wieder bei Ida",scan:"Scannen und zahlen",wait:"Einen Moment",done:"Bezahlt",wordForBread:"Zimtstern",truth:["Jeder Kanal hat auf beiden Seiten ein Guthaben. Zw\xF6lf Punkte, f\xFCnf f\xFCrs Brot und einer je Station sind runde Zahlen f\xFCr dieses Beispiel. Tats\xE4chlich z\xE4hlen auch Reserven, Geb\xFChren und laufende Zahlungen. Ida hat im direkten Kanal zwei Punkte. Im Kanal zur ersten Station hat sie neun.","Auf der Treppe liegen nur die weitergereichten Betr\xE4ge. Bei Erfolg \xE4ndern sich die drei Kan\xE4le von 9/3 auf 2/10, von 7/5 auf 1/11 und von 10/2 auf 5/7. Jeder enth\xE4lt weiter zw\xF6lf. Es sind keine neuen M\xFCnzen entstanden.","\u201EZimtstern\u201C auf der Karte steht f\xFCr 32 zuf\xE4llige Bytes, die auf deinem Ger\xE4t entstehen. Jede Kiste im Film pr\xFCft denselben SHA-256-Fingerabdruck. Solche bedingten Zahlungen hei\xDFen Hash Time Locked Contracts, kurz HTLCs. Das Telefon und sein Code sind Illustrationen.","Bei einvernehmlichem Abbruch k\xF6nnen die Beteiligten die Betr\xE4ge fr\xFCh freigeben. Sonst z\xE4hlen Fristen in Bitcoin-Bl\xF6cken. Die eingehende Zusage gilt l\xE4nger als die ausgehende. So kann die Station ihren Anspruch noch durchsetzen. Ab der gleichen Ausgangsh\xF6he bleiben auf den drei Teilstrecken beispielhaft 120, 80 und 40 Bl\xF6cke. Der Knoten oder ein beauftragter Dienst muss rechtzeitig reagieren.","Bei einer h\xE4ufigen Art von Wolke-Erde-Blitz wandert ein schwacher Leitblitz abw\xE4rts. Die helle R\xFCckentladung l\xE4uft aufw\xE4rts. Dieser Bewegung folgt die Zeitlupe. Eine Lightning-Zahlung braucht einen geeigneten Weg, erreichbare Stationen und genug Liquidit\xE4t in der richtigen Richtung."]}};var r1={en:{slow:12.07,idea:11.34,network:7.87,bank:10.46,route:8.2,second:11.21,problem:5.99,stepOne:8.66,stepTwo:10.77,stepThree:8.34,fees:13.2,safe:10.68,quick:8.11,take:5.24,next:2.66},de:{slow:11.17,idea:10.25,network:7.07,bank:10.03,route:8.09,second:10.66,problem:5.74,stepOne:9.19,stepTwo:9.8,stepThree:8.01,fees:10.74,safe:10.44,quick:8.36,take:4.64,next:2.95}};var zl=Math.min(innerWidth,innerHeight)<600,{sin:_i,max:Vi,min:oa,hypot:i0,random:ra,abs:wu,PI:Hl}=Math,Au=xf(),{hands:s0,deal:yr}=Au,Ri=yr.steps.map(({amount:n})=>n);$m(yr.lock);Jm(yr.lock);var a1=hu(ne),l1=kg(ne),Vs=Hg(700),c1=Vg(ne),Dl=new Float32Array(ne.length).fill(9),aa=new ou(1,qr.map(([n,t])=>[Lf(ne[n]),Lf(ne[t])])),ae=new ru(0),qt=Yg(Kr,Jh,pf),{people:Ze,lanterns:Bl}=qt;Kr.add(wg(ne),Tg(ne,zl?3400:6500),a1.mesh,l1.mesh,c1.mesh);xu.add(Vs.mesh);vu.add(ae.mesh,aa.mesh);Gf.add(Eg());var ia=gn(2009),Ul=new Xo(ne.length,qr,ia),Qr=new Float32Array(ne.length).fill(1),Nl=new Float32Array(ne.length).fill(1),WM=ne.map(({luck:n})=>.35+n*.8),h1=34,u1=Math.tan(h1*Hl/360)*2,qM=()=>lt.isTall?[.2,.63]:lt.H<480?[.15,.62]:[.17,.7];function sa(n,t,e,i,s=0){let[r,o]=qM(),a=Vi((i-e)/(o-r),(t-n)/(lt.W/lt.H)),l=(o-r)*a-(i-e),[c,u]=[(n+t)/2,e-l/2+(o-.5)*a],h=[Ce.x+c*Tn,Ce.y+u*Tn,Ce.z+s*Tn];return{at:[h[0],h[1]+.9,h[2]+a*Tn/u1],to:h,fov:h1,tall:a}}var Ye=n=>qt.spots[n],Ru={all:()=>sa(Ye(0).x-qt.half-.1,Ye(3).x+qt.half+.5,Ye(3).y,Ye(0).y+1.7),first:()=>$f(0),second:()=>$f(1),third:()=>$f(2),baker:()=>sa(Ye(3).x-1.1,Ye(3).x+1.7,Ye(3).y,Ye(3).y+2.05,Ye(3).z),counter:()=>sa(Ye(3).x-.75,Ye(3).x+qt.half+2.25,Ye(3).y,Ye(3).y+2.1,Ye(3).z),calm:()=>lt.isTall?sa(Ye(1).x-.9,Ye(3).x+3.15,Ye(3).y,Ye(1).y+1.8):sa(Ye(0).x+.8,Ye(3).x+4,Ye(3).y,Ye(0).y+1.6),sky:()=>lt.isTall?{at:[Ce.x+14,24,776],to:[Ce.x+26,190,80],fov:58}:{at:[Ce.x+52,34,740],to:[Ce.x+72,176,80],fov:58},bay:()=>lt.isTall?{at:[-10,330,700],to:[16,112,-60],fov:60}:{at:[-86,236,800],to:[-50,104,0],fov:55}},$f=n=>sa(Ye(n).x-.95,Ye(n+1).x+.95,Ye(n+1).y,Ye(n).y+1.7),r0=()=>lt.H/Ru.all().tall<88,kl=(n,t="all")=>r0()?n:t,ke={at:new G,to:new G,fov:50,shake:0},ai={from:void 0,name:"all",k:1};function ci(n,t=0){if(n===ai.name&&ai.k>=1)return lt.wait(0);ai={from:t?{at:ke.at.clone(),to:ke.to.clone(),fov:ke.fov}:void 0,name:n,k:t?0:1};let e=ai;return t?lt.during(ye?t*.8:t,i=>e===ai&&(e.k=i)):void 0}var to=new G;function XM(n){let t=Ru[ai.name](),e=Vn(ai.k);ke.at.fromArray(t.at),ke.to.fromArray(t.to),ke.fov=t.fov,ai.from&&ai.k<1&&(ke.at.lerpVectors(ai.from.at,to.copy(ke.at),e),ke.to.lerpVectors(ai.from.to,to.copy(ke.to),e),ke.fov=Vt(ai.from.fov,t.fov,e)),we.position.copy(ke.at);let i=Vi(.06,ke.at.distanceTo(ke.to)*.0016);ye||(we.position.x+=(_i(n*.31)+.5*_i(n*.73+1))*i*1.6,we.position.y+=(_i(n*.27+2)+.5*_i(n*.61))*i,we.position.x+=_i(n*41)*ke.shake*i,we.position.y+=_i(n*37+1)*ke.shake*i),we.position.y=Vi(we.position.y,6),we.fov=ke.fov,we.lookAt(ke.to),we.updateProjectionMatrix(),we.updateMatrixWorld()}var Ci=({x:n,y:t,z:e})=>(to.set(n,t,e).project(we),{x:(to.x*.5+.5)*lt.W,y:(.5-to.y*.5)*lt.H}),o0=({x:n,y:t,z:e})=>Tn*lt.H/(2*Math.tan(we.fov*Hl/360)*to.set(n,t,e).distanceTo(we.position)),la=(n,t,e,i=.4,s=0)=>()=>{let r=qt.at(n,t,e,i),o=se(o0(r)/128,.78,1.25),{x:a,y:l}=Ci(r);return{x:a,y:l-s*o,k:o}},d1=(n,t,e)=>()=>{let[i,s,r]=[n(),t(),Vn(e())];return{x:Vt(i.x,s.x,r),y:Vt(i.y,s.y,r)-_i(r*Hl)*34,k:Vt(i.k,s.k,r)}},Ws={light:0,wanted:0,at:{x:-126,y:632,z:80}},Fl=[],na=(n,t,e,i=[1,.95,1.1])=>e>.003&&Fl.push({at:n,size:t,strong:e,tint:i}),YM=(n,t,e)=>n>t?0:.3+.9*Math.exp(-(t-n)/(e*.22))+.55*Math.exp(-(t-n)/e),us={value:0,last:-9};function ZM(n,t,e){let i=!ye&&n>us.value+.25&&e-us.last>1.1;i&&(us.last=e);let s=i||e-us.last<.09?60:ye?.9:1.6;return us.value=n>us.value?oa(n,us.value+s*t):Vi(n,us.value-(ye?.8:2.4)*t),us.value}var bu=0,Ai={t:3,at:{x:0,y:900,z:-1400},light:0,wanted:0};function $M(n,t){Fl=[],Ws.light=nn(Ws.light,Ws.wanted,n,2.2),na(Ws.at,60,Ws.light*(.85+.15*_i(t*2.1)*_i(t*.9))*.95),Ai.t-=n*(.3+.7*oa(1,wu(ds.now))),Ai.t<0&&(Ai.t=2.4+ia()*4,Ai.at={x:-1500+ia()*2600,y:780+ia()*350,z:-900-ia()*900},Ai.wanted=(ye?1.6:3.4)*(.5+ia()*.6));let e=Vi(0,Ai.light);Ai.wanted=nn(Ai.wanted,0,n,ye?.8:2.4),Ai.light=nn(Ai.light,Ai.wanted,n,6),na(Ai.at,160,e*3*xr.wet);let i=0,{back:s,bright:r,faint:o,out:a,long:l,tail:c}=ae.state;if(ae.isMet){if(r>.004&&s>0){for(let[h,d]of[[.9,2.4],[.72,1.5],[.45,.8],[.2,.6],[.02,.5]]){let m=YM(l*h,s,c)*r;m>0&&na(ae.place(l*h),34,m*d*t0.value),i+=m*d/5}s<l&&na(ae.place(s),16,r*.9)}o>.05&&a>0&&na(f1(a),12,o*.1)}for(let h of a0)na(h.at,h.size,h.strong,h.tint),i+=h.strong*.05;let u=ZM(i,n,t);t0.value=i>.001?se(u/i,.02,1):1,bu=u*.017+e*.0016,Oe.glow.value.set(bu*.92,bu*.86,bu*1.1),Fl.sort((h,d)=>d.strong-h.strong),Oe.lampCount.value=oa(ri,Fl.length);for(let h=0;h<ri;h++){let d=Fl[h];d&&Oe.lampAt.value[h].set(d.at.x,d.at.y,d.at.z,d.size),Oe.lampIs.value[h].set(...d?d.tint.map(m=>m*d.strong):[0,0,0])}return Mu.value=nn(Mu.value,1.5/(1+u*.42),n,u>.6?7:.9),Pl.light.value=Mu.value,ea.strength=nn(ea.strength,vr.length>5?.24:.4,n,1.5),Pl.wideGlow.value.copy(Oe.glow.value).multiplyScalar(2.2),se(u)}var t0={value:1},Mu={value:1.5},a0=[],ds={now:1,wanted:1,soon:5},xr={wet:.55,wanted:.55},Su=(n,t=5)=>Object.assign(ds,{wanted:n,soon:t}),ca=[],o1=n=>(ca.find(t=>t.y<=n)??ca.at(-1)).out,f1=n=>ca.findLast(t=>t.out<=n)??ca[0],JM=n=>(ae.path.findLast(t=>t.y<=n)??ae.path[0]).back;async function KM(){let n=Ru.all(),t=n.at[0]+(lt.isTall?.27:.195)*u1*(lt.W/lt.H)*(n.at[2]-80);for(let e=5;!ae.isMet;e++){Ws.at={x:t+24,y:632,z:80},ca=[],ae.begin({from:Ws.at,to:{x:t,y:0,z:80},cell:13,seed:e,pull:.5,sharp:2.3,most:1450}),ae.state.faint=0;let i=()=>ae.growth.distance(ae.tip)<22;await lt.until(()=>{ae.grow(9);let{x:s,y:r,z:o}=ae.tip;return ca.push({x:s,y:r,z:o,out:ae.length}),i()||ae.growth.sites.length>=1440}),i()&&ae.meet()}ae.state.out=0}async function jM(n,t){let e=ae.state.out||o1(230),i=n<=0?ae.length:o1(n);ae.state.tail=420;let s=0;await lt.during(t,r=>{let o=Math.floor(r*9)/9;if(ae.state.out=Vt(e,i,ye?r:o+(r-o)*.25),ae.state.faint=nn(ae.state.faint,1,1/60,2),o!==s){s=o;let{x:a,y:l}=Ci(f1(ae.state.out));Ee.step(a/lt.W,l/lt.H,m1)}}),ae.state.out=i}function QM(n,t){let e=Vi(0,ae.state.back),i=n>=600?ae.state.long*1.04:JM(n);return lt.during(t,s=>ae.state.back=Vt(e,i,jt(s)))}var Tu=new Map;function tS({channel:n,from:t},e){let{id:i}=n,s=Tu.get(i),r=(e.bright??0)*3+(e.faint??0);s&&s.weight>r||Tu.set(i,{weight:r,state:{...e,isTurned:n.a===t?0:1}})}var eS=({channel:n,from:t},e)=>aa.place(n.id,n.a===t?e:1-e);function nS(n,{out:t,back:e=0,faint:i=0,bright:s=0,isTurned:r}){let o=aa.long[n],a=Vi(3,Math.ceil(o/16));for(let l=0;l<=a;l++){let c=l/a,u=r?c*o:(1-c)*o,h=(u<=e?s*.34:0)+(o-u<=t?i*.045:0);h>.004&&iu.put(aa.place(n,c),h*t0.value)}}var e0=n=>aa.long[n.channel.id];function iS(n){n.steps.forEach((t,e)=>{let i=e0(t),s=se(n.at-e)*i*1.02,r=se(n.back-(n.steps.length-1-e))*i*1.02;s>0&&tS(t,{out:s,back:r,faint:n.faint*Ol*(n.back>0?.6:1),bright:r>0?n.bright*Ol:0,tail:i*1.6,warm:n.warm})})}var n0=0,p1=0,Ol=0,eo=0,Jf=0,vr=[];function sS(n,t){if(n===t||vr.length>(zl?34:60))return;let{steps:e}=Ul.search(n,t,1e3+Math.floor(ra()**3*4e6));if(!e||e.length>14)return;let i=Kh(),s=jh(i);if(!e.every(r=>Ul.lock(r,s)))return void e.forEach(r=>Ul.giveBack(r));vr.push({steps:e,word:i,at:0,back:0,bright:0,faint:.55,warm:ra()**2*.9,t:0,opened:0})}function rS(){let n=Math.floor(ra()*ne.length),t=ne.map((e,i)=>i).filter(e=>e!==n&&(ra()<.12||i0(ne[e].x-ne[n].x,ne[e].z-ne[n].z)<420));t.length&&sS(n,t[Math.floor(ra()*t.length)])}function Kf(n,t){if(!Ul.open(t,n.word))throw new Error("A promise stayed shut for the right word")}function oS(n){for(Jf+=n*eo;Jf>1;Jf--)rS();let t=ye?.55:1;Ol=nn(Ol,ai.name==="bay"?1:.22,n,.4);let e=0;for(let i of vr){let{steps:s}=i;if(i.at<s.length)i.at=oa(s.length,i.at+n*1150*t/e0(s[Math.floor(i.at)]));else if(i.back<s.length){i.bright=.34;let r=Math.floor(i.back),o=s[s.length-1-r];for(;i.opened<r;i.opened++)Kf(i,s[s.length-1-i.opened]);if(i.opened===r&&(Kf(i,o),i.opened++,Nl[o.to]=2,Dl[o.to]=0,n0>(r===0?.03:.075)&&(n0=0,Ee.paid(ne[o.to].y/300,Ci(ne[o.to]).x/lt.W,.07))),i.back=oa(s.length,i.back+n*1900*t/e0(o)),i.back===s.length)for(;i.opened<s.length;i.opened++)Kf(i,s[s.length-1-i.opened]);if(e<6){e++;let a=eS(o,se(1-(i.back-r))),l=i0(a.x-ke.at.x,a.y-ke.at.y,a.z-ke.at.z),c=jt(se((l-60)/170)),u=(ye?.09:.36)*Ol*c;u>.003&&a0.push({at:a,size:-34,strong:u,tint:[1,.95,1.1]})}}else i.t+=n,i.bright=.34*Vi(0,1-i.t/.55)**1.4,i.faint=.55*Vi(0,1-i.t/.5);iS(i)}for(let i=vr.length-1;i>=0;i--)vr[i].t>.55&&(vr.splice(i,1),p1++)}var m1=0,lt=vm({resize(n){e1(n),qt.lay(lt.isTall)},step(n,t){m1=t,ds.now=nn(ds.now,ds.wanted,n,ds.soon),xr.wet=nn(xr.wet,xr.wanted,n,.7),Oe.time.value+=n*ds.now,Oe.wet.value=xr.wet,Qo.blur.value=wu(ds.now)*.017,ke.shake=nn(ke.shake,0,n,2.6),XM(t),Ee.weather(ds.now,xr.wet),n0+=n,Tu.clear(),a0=[],oS(n),qt.update(n,t,$M(n,t)),ae.show(),iu.begin(),qr.forEach((e,i)=>{let s=Tu.get(i);s&&nS(i,s.state),(s||jf.has(i))&&aa.tell(i,s?s.state:{}),s?jf.add(i):jf.delete(i)}),iu.end(),aS(n,t),jm(lt.W,lt.H,lt.H*(lt.isTall?.74:lt.H<480?.75:.82))},draw:n=>lt.isBlind||lt.reading||i1(n)}),jf=new Set,hi=Hm(lt,It,s1,()=>Km()),fs=km(lt,It,hi,r1),g1=0,Gi=(n,t)=>(g1=lt.time,fs.tell(n,t)),jn=(n,t,e=0)=>{let i=fs.at(n,hi.of("cues")[t]);return lt.wait(Vi(0,g1+i-lt.time-e))},li="",x1=(n,t)=>pg(n,{film:lt,sound:It,teller:fs,words:hi,data:t,here:e=>li=e});function aS(n,t){Vs.begin();let e=lt.isTall?1.25:1,i=s=>se(i0(s.x-ke.at.x,s.y-ke.at.y,s.z-ke.at.z)/420,.02,1);ne.forEach((s,r)=>{let o=Qr[r];Qr[r]=nn(Qr[r],Nl[r]*WM[r],n,3),Nl[r]=nn(Nl[r],oa(Nl[r],1.35),n,.8),wu(o-Qr[r])>.002&&(s.isBoat?l1:a1).light(r,Qr[r]),Dl[r]+=n,c1.set(r,Dl[r]<.9?wu(_i(Dl[r]/.45*Hl))*.55*(1-Dl[r]):0,.35+Qr[r]*.8);let a=Qr[r]*(.93+.07*_i(t*3+r*9))*i(s)*.7;if(s.isBoat){let[l,c]=[Math.cos(s.turn)*1.08*s.size,_i(s.turn)*1.08*s.size],u=s.y+(5.1+_i(Oe.time.value*1.1+s.z)*.16)*s.size;Vs.put(s.x+l,u,s.z-c,12*e,.55*a,.27*a,.085*a),Vs.put(s.x+l,u,s.z-c,20,.12*a,.055*a,.016*a);return}for(let l of[-1,1])Vs.put(s.x+l*2.35*s.size,s.y+2.75*s.size,s.z+3.6*s.size,9*e,.34*a,.155*a,.045*a);Vs.put(s.x,s.y+3*s.size,s.z+5*s.size,24,.085*a,.036*a,.01*a)});for(let s of Bl){if(s.is<.01)continue;let{x:r,y:o,z:a}=s.light.getWorldPosition(to);Vs.put(r,o,a,3.6,.26*s.is,.14*s.is,.048*s.is),Vs.put(r,o,a,11,.035*s.is,.017*s.is,.006*s.is)}Vs.end()}var Cn=(n,t)=>Ze[n].lookAt(t===void 0?null:Ze[t]);function Cu(n,t,e=1.1){let i=qt.at(t,0,1,.3);Ze[n].reachFor(new G(i.x,i.y,i.z)),Ze[n].pose("reach",.85,{seconds:.35}),lt.wait(e).then(()=>Ze[n].pose("stand",1,{seconds:.5}))}function l0(n,t=!0){let e=Ze[n];if(Bl[n].wanted=t?1:0,t){e.group.visible=!0,e.back=1,e.backTo=0,e.turnTo=e.turn,lt.during(.35,i=>e.group.scale.setScalar(Vi(.001,jt(i))));return}e.turnTo=e.turn+Hl,e.backTo=1}var qs=[],Eu=n=>(qs[n]??=zr("name",la(n,0,-.17,.95),{text:()=>hi.of(["ida","firstStop","secondStop","tomas"][n]),lean:[-1,1.2,-1.2,1][n]}),qs[n]),_r=(n,t,e="",i={})=>zr(`note ${e}`,n,{text:()=>hi.of(t),lean:ra()*3-1.5,...i}),Qf=n=>la(n,0,lt.H<480?.7:.8,.5),v1=n=>()=>({...Ci(qt.lockAt(n)),k:.3}),no=n=>Ci(qt.at(n)).x/lt.W,Iu=(n,t)=>()=>{let e=qt.till(n,0),i=se(o0(e)/128,.78,1.25),{x:s,y:r}=Ci(e);return{x:s,y:r+t*i,k:i}},lS=()=>hi.of("wordForBread"),Lu=n=>t=>Ee.coin(t,Ci(qt.at(n)).x/lt.W);function _1(){qt.visit(!0),Ze[oe].turnTo=-.55,Ze[Xe].turnTo=.5,Cn(oe,Xe),Cn(Xe,oe),qt.code.visible=!0,ci("counter")}var y1=()=>tg(()=>{let n=qt.at(Xe,qt.half+(lt.isTall?.95:1.02),lt.isTall?2.1:1.52,.3);return{...Ci(n),k:lt.H<480?.56:lt.isTall?.78:1}},hi);async function cS(){li="slow",Ze[me].group.visible=Ze[Be].group.visible=!1,Bl[oe].wanted=Bl[Xe].wanted=1,qt.deal([Ri[0],0,0,0]),_1(),KM().catch(_S),fs.ready("slow","idea","network"),await Lm(lt,{to:()=>({...Ci(qt.loaf()),size:37})}),It.mood("night",{loud:.45,open:560,seconds:2});let n=y1();n.show("done"),Ee.right(3,.6),Ze[oe].pose("reach",.72);let t=Gi("slow",{rest:.7});It.cue("crust",{level:.6,pan:.37}),It.cue("drizzle",{level:.87}),await jn("slow","page",.78),mi(n),Ze[oe].pose("stand"),await lt.wait(.55);let i=mf(()=>({x:lt.W*.5,y:lt.H*(lt.isTall?.3:.34),k:lt.isTall?.92:lt.H<480?.72:1.07}),hi);Ee.paper(.5),await jn("slow","room",.53);let s=0;await lt.during(1.7,r=>{i.fillUp(r*.8),Math.floor(r*14)!==s&&(s=Math.floor(r*14),Ee.scratch(s))}),await t,Ee.rewind(),mi(i),qt.visit(!1),qt.code.visible=!1;for(let r of[oe,Xe])Ze[r].turnTo=Ze[r].turn;ci("all"),Eu(oe),Eu(Xe),await lt.wait(.75)}async function hS(){li="idea",It.mood("open",{loud:.5,open:800,seconds:2});let n=Gi("idea",{rest:.9});for(let o of[me,Be])l0(o),Ee.hop(o,o/3),lt.wait(.5).then(()=>Eu(o)),await lt.wait(.45);await jn("idea","aside"),qt.deal([0,Ri[1],Ri[2]],{drops:!0,only:[me,Be]});for(let o of[me,Be])for(let a=0;a<Ri[o];a++)Ee.coin(a,o/3,.35+a*.09+(o-1)*.04);let t=[me,Be].map(o=>_r(Iu(o,lt.isTall?26:-84),"aside","good",{late:.7}));await jn("idea","later",.28),mi(...t),await lt.wait(.2);let e=()=>lt.isTall?{x:lt.W*.56,y:lt.H*.15,k:.8}:lt.H<480?{x:lt.W*.9,y:lt.H*.24,k:.6}:{x:lt.W*.71,y:lt.H*.17,k:.9},i=mf(e,hi,{isLater:!0});i.fillUp(.1);let s=_r(()=>{let{x:o,y:a,k:l}=e();return{x:o,y:a+l*128,k:lt.H<480?.8:1}},"written","",{lean:1});Ee.paper(.5),await n;let r=Gi("network",{rest:.59});await jn("network","name"),mi(i,s),Wi(!0),eo=zl?9:15,ci("bay",3.2),It.mood("lift",{loud:.65,open:1200,seconds:2}),await r,await lt.wait(.42),eo=0,await x1("direct",Au.receipt())}var Wi=n=>qs.forEach(t=>t?.box.classList.toggle("shown",!n));async function uS(){li="problem",eo=0,fs.ready("stepOne","stepTwo","stepThree"),It.mood("tense",{loud:.45,open:480,seconds:1.5}),ci(kl("first"),2.4).then(()=>Wi(!1));let n=Gi("problem",{rest:.9});await lt.wait(1.1),Cu(oe,me,1.6),Cn(oe,me),Cn(me,oe),await jn("problem","keep",.42),await lt.wait(qt.give(oe,me,1/0,{onLand:Lu(me)})),Ze[me].lookAt(null),Ze[me].turnTo=Ze[me].turn+2.5,Ze[me].backTo=.5,Ee.no(.4);let t=[_r(Iu(me,lt.isTall?26:-118),"keeps","bad")];r0()||t.push(_r(la(Xe,0,2.12,0,0),"nothing","bad",{late:.5})),await n,await lt.wait(1.1),mi(...t),Ee.rewind(),Ze[me].turnTo=Ze[me].turn,Ze[me].backTo=0,await lt.wait(qt.give(me,oe,Ri[0],{seconds:.5,apart:.04}))}var Gs;async function b1(n,t,e=1){let i={k:0};Gs.at=d1(t,v1(n),()=>i.k),await lt.during(e,s=>i.k=s),Gs.show(!1),qt.boxes[n].shine=1,Ee.click(no(n)),qt.box(n,{isLocked:!1})}async function dS(){li="one",It.mood("night",{loud:.5,open:640,seconds:1.5}),fs.steps(["s1","s2","s3"],1),Cn(me),Cn(oe),Cn(Xe),ci("baker",2);let n=Gi("stepOne",{rest:.9});await lt.wait(1.6),Wi(!0);let t=lt.isTall?la(Xe,-.3,.62,.7):la(Xe,-.78,1.42,.5);Gs=Qm(t,hi,lS),Ee.word(.8),await jn("stepOne","lock"),qt.showLock(lt.isTall?[.62,.55,.75]:[-.78,.68,.5]),Ee.snap(.5),await jn("stepOne","only",.15),await b1(Be,t,.8),await lt.wait(.7),ci("all",1.6).then(()=>Wi(!1));for(let e of[oe,me,Be])qt.box(e,{isThere:!0,isOpen:!0});await lt.wait(.5);for(let e of[oe,me,Be])qt.handOutLock(e),Ee.hop(4-e*2,.6),await lt.wait(.3);await n,await lt.wait(1)}async function fS(){li="two",fs.steps(["s1","s2","s3"],2),ci(kl("first"),1.4),Cn(oe,me),Cn(me,oe);let n=Gi("stepTwo",{rest:.5});for(let t of[oe,me,Be]){if(await jn("stepTwo",["first","second","third"][t],t?.97:.19),t>0&&(ci(kl(["first","second","third"][t]),1),Cn(t,t+1),Cn(t+1,t),await lt.wait(.53)),!s0.lock(yr.steps[t],yr.lock))throw new Error("Somebody has too little money for the box");Cu(t,t+1,1.3);let e=qt.give(t,Zr+t,Ri[t],{seconds:.6,onLand:i=>Ee.coin(i,no(t))});await lt.wait(e+.1),qt.box(t,{isOpen:!1}),await lt.wait(.4),qt.box(t,{isLocked:!0}),qt.boxes[t].shine=.5,Ee.snap(no(t)),await lt.wait(.55)}await n,await lt.wait(.5)}async function pS(){li="three",fs.steps(["s1","s2","s3"],3),It.mood("warm",{loud:.5,open:900,seconds:1.5}),fs.ready("fees","safe","quick");let n=Gi("stepThree",{rest:.4});Wi(!0),Gs.brief(),Gs.at=Qf(Xe),Gs.show(!0),Ee.word(.9),Ze[Xe].pose("sing",.6,{seconds:.3}),await lt.wait(1.1),Ze[Xe].pose("stand");for(let t of[Be,me,oe]){if(t!==Be&&await jn("stepThree",t?"six":"seven",1.32),Cn(t+1,t),Cn(t,t+1),Cu(t+1,t,1.6),!s0.open(yr.steps[t],yr.word))throw new Error("The right word did not open the lock");await b1(t,Qf(t+1),.81),Ee.right(2-t,no(t)),await lt.wait(.22),qt.box(t,{isOpen:!0}),await lt.wait(.24);let e=qt.give(Zr+t,t+1,Ri[t],{onLand:Lu(t+1)});await lt.wait(e*.9);let i=_r(Iu(t+1,lt.isTall?26:-(38+Ri[t]*8)),t===Be?"paid":"extra","good");await lt.wait(.6),t===Be&&await jn("stepThree","learns"),mi(i),t>oe&&ci(kl(["first","second","third"][t-1]),1);let s={k:0},r=v1(t);Gs.at=d1(r,Qf(t),()=>s.k),Gs.show(!0),Ee.word(no(t)),await lt.during(.8,o=>s.k=o),await lt.wait(.24)}await n,await lt.wait(.3),fs.noSteps(),mi(Gs)}async function mS(){li="sky",Wi(!0),hi.hush(),It.hush(.3),Su(.35,1.5),Ws.wanted=.8,ci("sky",3.8),await jM(0,1.9),Ee.rise(1.2,.16),Su(.06,2),ae.state.tail=520,ae.state.bright=.6,await QM(632,ye?2.6:1.7),It.mood("home",{loud:.85,open:1500,seconds:.4}),It.theme("string",{beat:.42,loud:.36}),It.thump({note:26,loud:.8,seconds:2.6}),Ee.thunder(.9,.5),lt.wait(.5).then(()=>ke.shake=1),ae.state.tail=1500,await lt.during(3,n=>{ae.state.bright=ye?.8*(1-.6*n):Vt(1.35,.42,jt(n*1.4))+.5*Math.exp(-(((n*3-.9)/.13)**2))}),Su(.8,1.6),await lt.during(1,n=>{ae.state.bright=.42*(1-n)**1.5,ae.state.faint=.6*(1-n)}),ae.state.bright=ae.state.faint=ae.state.back=0,Ws.wanted=0,await x1("shares",Au.receipt())}async function gS(){li="safe";let{hands:n,deal:t}=xf();lt.attempt={bank:n,retry:t};for(let o of t.steps)if(!n.lock(o,t.lock))throw new Error("Missing balance on the second attempt");It.mood("open",{loud:.45,open:760,seconds:2}),qt.deal([0,0,0,0,...Ri]);for(let o of[oe,me,Be])qt.box(o,{isOpen:!1,isLocked:!0});ci(kl("second"),2).then(()=>Wi(!1));let e=Gi("safe",{rest:1});await lt.wait(1.9),Cn(Be,me),Cu(Be,me,1.6),await lt.wait(.3),qt.boxes[me].rattle=1,Ee.rattle(no(me));let i=_r(()=>({...Ci(qt.overBox(me,.24)),k:1}),"shut","bad",{late:.3});await jn("safe","drops"),mi(i),ci("all",1.4),l0(Be,!1),Ee.no(.62);let s=_r(la(Be,0,1.95,0),"gone","bad");await jn("safe","back",.5);for(let o of[Be,me,oe]){if(!n.giveBack(t.steps[o]))throw new Error("An unresolved box was omitted");qt.box(o,{isOpen:!0,isLocked:!1}),Ee.back(o*2,no(o)),lt.wait(.25).then(()=>qt.give(Zr+o,o,Ri[o],{onLand:Lu(o)})),await lt.wait(.35)}await lt.wait(1);let r=_r(Iu(oe,lt.isTall?26:-94),"returned","good");Ee.right(3,.1),Cn(oe),await e,await lt.wait(.4),mi(r,s),Wi(!0)}async function xS(){li="quick",It.mood("warm",{loud:.5,open:900,seconds:1.5}),xr.wanted=.25,Su(1,1),await lt.wait(.2),Wi(!0);for(let e of[oe,me,Be])qt.box(e,{isThere:!1});l0(Be),_1(),eo=zl?2:4;let n=Gi("quick",{rest:.9});await lt.wait(.5),qs[oe]=mi(qs[oe]),qs[Xe]=mi(qs[Xe]),qs[oe]=zr("name",()=>{let e=qt.at(Xe,qt.half+1.72,-.17,.95);return{...Ci(e),k:se(o0(e)/128,.78,1.25)}},{text:()=>hi.of("ida"),lean:-1}),Eu(Xe);let t=y1();Ze[oe].pose("reach",.8),await jn("quick","few"),t.show("waits"),Ee.right(0,.6),await jn("quick","paid"),t.show("done");for(let e=0;e<3;e++)qt.give(e,e+1,Ri[e],{apart:.03,onLand:e===2?Lu(Xe):void 0});Ee.right(3,.6),It.thump({note:45,loud:.3}),Ze[oe].pose("stand"),await lt.wait(.7),qt.handOver(),It.cue("crust",{level:.58,pan:.15}),Ee.paper(.6),await n,await lt.wait(.8),mi(t)}async function vS(){li="home",eo=zl?4:7,It.mood("home",{loud:.6,open:1e3,seconds:2}),xr.wanted=.08,ci("calm",3.4),lt.wait(1.6).then(()=>Wi(!1)),Cn(Xe),Cn(oe),await Gi("take",{rest:1.6}),li="next",eo=0,It.mood("open",{loud:.4,open:700,seconds:2});let n=Gi("next",{rest:.9});await lt.wait(.6);for(let t of[Xe,Be,me])Cn(t,oe),await lt.wait(.25);Ze[oe].turnTo=.9,await n,Wi(!0),await hi.end({from:()=>({...Ci(qt.loaf()),size:60})}),li="over"}var _S=n=>setTimeout(()=>{throw n});document.fonts?.load?.("400 24px Fraunces").catch(()=>{});qt.lay(innerWidth<innerHeight*.95);lt.start(Ge);ci("all");globalThis.film=Object.assign(lt,{path:qt,hands:s0,deal:yr,payment:Au,amounts:Ri,crowd:vr,words:hi,view:ke,guard:us,flash:ae,tempo:ds,eye:Mu,names:qs,net:Ul,SHOTS:Ru,lanterns:Bl,isClose:r0,async to(n,t=240){lt.isBlind=!0;let e=!1;for(let i=0;i<t&&!(e=!!n());i+=.05)await lt.run(.05,.05);return lt.isBlind=!1,e}});Object.defineProperties(lt,{act:{get:()=>li},paid:{get:()=>p1},shot:{get:()=>ai},line:{get:()=>document.getElementById("together-line").textContent}});for(let n of[cS,hS,uS,dS,fS,pS,mS,gS,xS,vS])await n();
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
*/
