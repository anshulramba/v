var _y=Object.create;var yg=Object.defineProperty;var vy=Object.getOwnPropertyDescriptor;var xy=Object.getOwnPropertyNames;var yy=Object.getPrototypeOf,My=Object.prototype.hasOwnProperty;var Sn=(n,t,e)=>()=>{if(e)throw e[0];try{return n&&(t=n(n=0)),t}catch(i){throw e=[i],i}};var Sy=(n,t)=>()=>{try{return t||n((t={exports:{}}).exports,t),t.exports}catch(e){throw t=0,e}};var by=(n,t,e,i)=>{if(t&&typeof t=="object"||typeof t=="function")for(let r of xy(t))!My.call(n,r)&&r!==e&&yg(n,r,{get:()=>t[r],enumerable:!(i=vy(t,r))||i.enumerable});return n};var wy=(n,t,e)=>(e=n!=null?_y(yy(n)):{},by(t||!n||!n.__esModule?yg(e,"default",{value:n,enumerable:!0}):e,n));function Ty(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Ay(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function sl(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function G_(){let n=sl("canvas");return n.style.display="block",n}function rl(...n){let t="THREE."+n.shift();Fo?Fo("log",t,...n):console.log(t,...n)}function V_(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function ae(...n){n=V_(n);let t="THREE."+n.shift();if(Fo)Fo("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function ne(...n){n=V_(n);let t="THREE."+n.shift();if(Fo)Fo("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function Pi(...n){let t=n.join(" ");t in Mg||(Mg[t]=!0,ae(...n))}function H_(n,t,e){return new Promise(function(i,r){function o(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(o,e);break;default:i()}}setTimeout(o,e)})}function zs(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(On[n&255]+On[n>>8&255]+On[n>>16&255]+On[n>>24&255]+"-"+On[t&255]+On[t>>8&255]+"-"+On[t>>16&15|64]+On[t>>24&255]+"-"+On[e&63|128]+On[e>>8&255]+"-"+On[e>>16&255]+On[e>>24&255]+On[i&255]+On[i>>8&255]+On[i>>16&255]+On[i>>24&255]).toLowerCase()}function Me(n,t,e){return Math.max(t,Math.min(e,n))}function cp(n,t){return(n%t+t)%t}function Cy(n,t,e,i,r){return i+(n-t)*(r-i)/(e-t)}function Py(n,t,e){return n!==t?(e-n)/(t-n):0}function ja(n,t,e){return(1-e)*n+e*t}function Ry(n,t,e,i){return ja(n,t,1-Math.exp(-e*i))}function Iy(n,t=1){return t-Math.abs(cp(n,t*2)-t)}function Ly(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function Ny(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function Dy(n,t){return n+Math.floor(Math.random()*(t-n+1))}function Oy(n,t){return n+Math.random()*(t-n)}function Uy(n){return n*(.5-Math.random())}function Fy(n){n!==void 0&&(Sg=n);let t=Sg+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function By(n){return n*Ka}function zy(n){return n*Bo}function ky(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function Gy(n){return Math.pow(2,Math.ceil(Math.log2(n)))}function Xl(n){return Math.pow(2,Math.floor(Math.log2(n)))}function Vy(n,t,e,i,r){let o=Math.cos,l=Math.sin,c=o(e/2),u=l(e/2),d=o((t+i)/2),f=l((t+i)/2),g=o((t-i)/2),m=l((t-i)/2),_=o((i-t)/2),M=l((i-t)/2);switch(r){case"XYX":n.set(c*f,u*g,u*m,c*d);break;case"YZY":n.set(u*m,c*f,u*g,c*d);break;case"ZXZ":n.set(u*g,u*m,c*f,c*d);break;case"XZX":n.set(c*f,u*M,u*_,c*d);break;case"YXY":n.set(u*_,c*f,u*M,c*d);break;case"ZYZ":n.set(u*M,u*_,c*f,c*d);break;default:ae("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function Hu(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function hp(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=Hu(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function up(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=Hu(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}function Hy(){let n={enabled:!0,workingColorSpace:nl,spaces:{},convert:function(r,o,l){return this.enabled===!1||o===l||!o||!l||(this.spaces[o].transfer===Be&&(r.r=Ls(r.r),r.g=Ls(r.g),r.b=Ls(r.b)),this.spaces[o].primaries!==this.spaces[l].primaries&&(r.applyMatrix3(this.spaces[o].toXYZ),r.applyMatrix3(this.spaces[l].fromXYZ)),this.spaces[l].transfer===Be&&(r.r=No(r.r),r.g=No(r.g),r.b=No(r.b))),r},workingToColorSpace:function(r,o){return this.convert(r,this.workingColorSpace,o)},colorSpaceToWorking:function(r,o){return this.convert(r,o,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Bs?il:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,o=this.workingColorSpace){return r.fromArray(this.spaces[o].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,o,l){return r.copy(this.spaces[l].fromXYZ).multiply(this.spaces[o].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[nl]:{primaries:t,whitePoint:i,transfer:il,toXYZ:wg,fromXYZ:Tg,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:cn},outputColorSpaceConfig:{drawingBufferColorSpace:cn}},[cn]:{primaries:t,whitePoint:i,transfer:Be,toXYZ:wg,fromXYZ:Tg,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:cn}}}),n}function Ls(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function No(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}function of(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Lh.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(ae("Texture: Unable to serialize Texture."),{})}function uf(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}function xf(n,t,e,i,r){for(let o=0,l=n.length-3;o<=l;o+=3){Dr.fromArray(n,o);let c=r.x*Math.abs(Dr.x)+r.y*Math.abs(Dr.y)+r.z*Math.abs(Dr.z),u=t.dot(Dr),d=e.dot(Dr),f=i.dot(Dr);if(Math.max(-Math.max(u,d,f),Math.min(u,d,f))>c)return!1}return!0}function Dg(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=zs()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}function jc(n,t,e,i,r,o){Co.subVectors(n,e).addScalar(.5).multiply(i),r!==void 0?(Za.x=o*Co.x-r*Co.y,Za.y=r*Co.x+o*Co.y):Za.copy(Co),n.copy(t),n.x+=Za.x,n.y+=Za.y,n.applyMatrix4(Z_)}function o1(n,t,e,i,r,o,l,c){let u;if(t.side===Dn?u=i.intersectTriangle(l,o,r,!0,c):u=i.intersectTriangle(r,o,l,t.side===or,c),u===null)return null;ch.copy(c),ch.applyMatrix4(n.matrixWorld);let d=e.ray.origin.distanceTo(ch);return d<e.near||d>e.far?null:{distance:d,point:ch.clone(),object:n}}function hh(n,t,e,i,r,o,l,c,u,d){n.getVertexAttribute("position",c,nh),n.getVertexAttribute("position",u,ih),n.getVertexAttribute("position",d,sh);let f=o1(n,t,e,i,nh,ih,sh,Vg);if(f){let g=new k;Ho.getBarycoord(Vg,nh,ih,sh,g),r&&(n.getVertexAttribute("uv",c,rh),n.getVertexAttribute("uv",u,oh),n.getVertexAttribute("uv",d,ah),f.uv=new dt().addScaledVector(rh,g.x).addScaledVector(oh,g.y).addScaledVector(ah,g.z)),o&&(n.getVertexAttribute("uv1",c,rh),n.getVertexAttribute("uv1",u,oh),n.getVertexAttribute("uv1",d,ah),f.uv1=new dt().addScaledVector(rh,g.x).addScaledVector(oh,g.y).addScaledVector(ah,g.z)),l&&(n.getVertexAttribute("normal",c,zg),n.getVertexAttribute("normal",u,kg),n.getVertexAttribute("normal",d,Gg),f.normal=new k().addScaledVector(zg,g.x).addScaledVector(kg,g.y).addScaledVector(Gg,g.z),f.normal.dot(i.direction)>0&&f.normal.multiplyScalar(-1));let m={a:c,b:u,c:d,normal:new k,materialIndex:0};Ho.getNormal(nh,ih,sh,m.normal),f.face=m,f.barycoord=g}return f}function qg(n,t,e,i,r,o,l){let c=Df.distanceSqToPoint(n);if(c<e){let u=new k;Df.closestPointToPoint(n,u),u.applyMatrix4(i);let d=r.ray.origin.distanceTo(u);if(d<r.near||d>r.far)return;o.push({distance:d,distanceToRay:Math.sqrt(c),point:u,index:t,face:null,faceIndex:null,barycoord:null,object:l})}}function dp(){let n=0,t=0,e=0,i=0;function r(o,l,c,u){n=o,t=c,e=-3*o+3*l-2*c-u,i=2*o-2*l+c+u}return{initCatmullRom:function(o,l,c,u,d){r(l,c,d*(c-o),d*(u-l))},initNonuniformCatmullRom:function(o,l,c,u,d,f,g){let m=(l-o)/d-(c-o)/(d+f)+(c-l)/f,_=(c-l)/f-(u-l)/(f+g)+(u-c)/g;m*=f,_*=f,r(l,c,m,_)},calc:function(o){let l=o*o,c=l*o;return n+t*o+e*l+i*c}}}function Jg(n,t,e,i,r){let o=(i-t)*.5,l=(r-e)*.5,c=n*n,u=n*c;return(2*e-2*i+o+l)*u+(-3*e+3*i-2*o-l)*c+o*n+e}function c1(n,t){let e=1-n;return e*e*t}function h1(n,t){return 2*(1-n)*n*t}function u1(n,t){return n*n*t}function Qa(n,t,e,i){return c1(n,t)+h1(n,e)+u1(n,i)}function d1(n,t){let e=1-n;return e*e*e*t}function f1(n,t){let e=1-n;return 3*e*e*n*t}function p1(n,t){return 3*(1-n)*n*n*t}function m1(n,t){return n*n*n*t}function tl(n,t,e,i,r){return d1(n,t)+f1(n,e)+p1(n,i)+m1(n,r)}function g1(n,t,e=2){let i=t&&t.length,r=i?t[0]*e:n.length,o=q_(n,0,r,e,!0),l=[];if(!o||o.next===o.prev)return l;let c,u,d;if(i&&(o=M1(n,t,o,e)),n.length>80*e){c=n[0],u=n[1];let f=c,g=u;for(let m=e;m<r;m+=e){let _=n[m],M=n[m+1];_<c&&(c=_),M<u&&(u=M),_>f&&(f=_),M>g&&(g=M)}d=Math.max(f-c,g-u),d=d!==0?32767/d:0}return Ml(o,l,e,c,u,d,0),l}function q_(n,t,e,i,r){let o;if(r===L1(n,t,e,i)>0)for(let l=t;l<e;l+=i)o=Kg(l/i|0,n[l],n[l+1],o);else for(let l=e-i;l>=t;l-=i)o=Kg(l/i|0,n[l],n[l+1],o);return o&&Yo(o,o.next)&&(bl(o),o=o.next),o}function zr(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(Yo(e,e.next)||hn(e.prev,e,e.next)===0)){if(bl(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function Ml(n,t,e,i,r,o,l){if(!n)return;!l&&o&&E1(n,i,r,o);let c=n;for(;n.prev!==n.next;){let u=n.prev,d=n.next;if(o?v1(n,i,r,o):_1(n)){t.push(u.i,n.i,d.i),bl(n),n=d.next,c=d.next;continue}if(n=d,n===c){l?l===1?(n=x1(zr(n),t),Ml(n,t,e,i,r,o,2)):l===2&&y1(n,t,e,i,r,o):Ml(zr(n),t,e,i,r,o,1);break}}}function _1(n){let t=n.prev,e=n,i=n.next;if(hn(t,e,i)>=0)return!1;let r=t.x,o=e.x,l=i.x,c=t.y,u=e.y,d=i.y,f=Math.min(r,o,l),g=Math.min(c,u,d),m=Math.max(r,o,l),_=Math.max(c,u,d),M=i.next;for(;M!==t;){if(M.x>=f&&M.x<=m&&M.y>=g&&M.y<=_&&Ja(r,c,o,u,l,d,M.x,M.y)&&hn(M.prev,M,M.next)>=0)return!1;M=M.next}return!0}function v1(n,t,e,i){let r=n.prev,o=n,l=n.next;if(hn(r,o,l)>=0)return!1;let c=r.x,u=o.x,d=l.x,f=r.y,g=o.y,m=l.y,_=Math.min(c,u,d),M=Math.min(f,g,m),w=Math.max(c,u,d),v=Math.max(f,g,m),y=Uf(_,M,t,e,i),b=Uf(w,v,t,e,i),C=n.prevZ,T=n.nextZ;for(;C&&C.z>=y&&T&&T.z<=b;){if(C.x>=_&&C.x<=w&&C.y>=M&&C.y<=v&&C!==r&&C!==l&&Ja(c,f,u,g,d,m,C.x,C.y)&&hn(C.prev,C,C.next)>=0||(C=C.prevZ,T.x>=_&&T.x<=w&&T.y>=M&&T.y<=v&&T!==r&&T!==l&&Ja(c,f,u,g,d,m,T.x,T.y)&&hn(T.prev,T,T.next)>=0))return!1;T=T.nextZ}for(;C&&C.z>=y;){if(C.x>=_&&C.x<=w&&C.y>=M&&C.y<=v&&C!==r&&C!==l&&Ja(c,f,u,g,d,m,C.x,C.y)&&hn(C.prev,C,C.next)>=0)return!1;C=C.prevZ}for(;T&&T.z<=b;){if(T.x>=_&&T.x<=w&&T.y>=M&&T.y<=v&&T!==r&&T!==l&&Ja(c,f,u,g,d,m,T.x,T.y)&&hn(T.prev,T,T.next)>=0)return!1;T=T.nextZ}return!0}function x1(n,t){let e=n;do{let i=e.prev,r=e.next.next;!Yo(i,r)&&$_(i,e,e.next,r)&&Sl(i,r)&&Sl(r,i)&&(t.push(i.i,e.i,r.i),bl(e),bl(e.next),e=n=r),e=e.next}while(e!==n);return zr(e)}function y1(n,t,e,i,r,o){let l=n;do{let c=l.next.next;for(;c!==l.prev;){if(l.i!==c.i&&P1(l,c)){let u=J_(l,c);l=zr(l,l.next),u=zr(u,u.next),Ml(l,t,e,i,r,o,0),Ml(u,t,e,i,r,o,0);return}c=c.next}l=l.next}while(l!==n)}function M1(n,t,e,i){let r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o]*i,u=o<l-1?t[o+1]*i:n.length,d=q_(n,c,u,i,!1);d===d.next&&(d.steiner=!0),r.push(C1(d))}r.sort(S1);for(let o=0;o<r.length;o++)e=b1(r[o],e);return e}function S1(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),r=(t.next.y-t.y)/(t.next.x-t.x);e=i-r}return e}function b1(n,t){let e=w1(n,t);if(!e)return t;let i=J_(e,n);return zr(i,i.next),zr(e,e.next)}function w1(n,t){let e=t,i=n.x,r=n.y,o=-1/0,l;if(Yo(n,e))return e;do{if(Yo(n,e.next))return e.next;if(r<=e.y&&r>=e.next.y&&e.next.y!==e.y){let g=e.x+(r-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(g<=i&&g>o&&(o=g,l=e.x<e.next.x?e:e.next,g===i))return l}e=e.next}while(e!==t);if(!l)return null;let c=l,u=l.x,d=l.y,f=1/0;e=l;do{if(i>=e.x&&e.x>=u&&i!==e.x&&Y_(r<d?i:o,r,u,d,r<d?o:i,r,e.x,e.y)){let g=Math.abs(r-e.y)/(i-e.x);Sl(e,n)&&(g<f||g===f&&(e.x>l.x||e.x===l.x&&T1(l,e)))&&(l=e,f=g)}e=e.next}while(e!==c);return l}function T1(n,t){return hn(n.prev,n,t.prev)<0&&hn(t.next,n,n.next)<0}function E1(n,t,e,i){let r=n;do r.z===0&&(r.z=Uf(r.x,r.y,t,e,i)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==n);r.prevZ.nextZ=null,r.prevZ=null,A1(r)}function A1(n){let t,e=1;do{let i=n,r;n=null;let o=null;for(t=0;i;){t++;let l=i,c=0;for(let d=0;d<e&&(c++,l=l.nextZ,!!l);d++);let u=e;for(;c>0||u>0&&l;)c!==0&&(u===0||!l||i.z<=l.z)?(r=i,i=i.nextZ,c--):(r=l,l=l.nextZ,u--),o?o.nextZ=r:n=r,r.prevZ=o,o=r;i=l}o.nextZ=null,e*=2}while(t>1);return n}function Uf(n,t,e,i,r){return n=(n-e)*r|0,t=(t-i)*r|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function C1(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function Y_(n,t,e,i,r,o,l,c){return(r-l)*(t-c)>=(n-l)*(o-c)&&(n-l)*(i-c)>=(e-l)*(t-c)&&(e-l)*(o-c)>=(r-l)*(i-c)}function Ja(n,t,e,i,r,o,l,c){return!(n===l&&t===c)&&Y_(n,t,e,i,r,o,l,c)}function P1(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!R1(n,t)&&(Sl(n,t)&&Sl(t,n)&&I1(n,t)&&(hn(n.prev,n,t.prev)||hn(n,t.prev,t))||Yo(n,t)&&hn(n.prev,n,n.next)>0&&hn(t.prev,t,t.next)>0)}function hn(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function Yo(n,t){return n.x===t.x&&n.y===t.y}function $_(n,t,e,i){let r=gh(hn(n,t,e)),o=gh(hn(n,t,i)),l=gh(hn(e,i,n)),c=gh(hn(e,i,t));return!!(r!==o&&l!==c||r===0&&mh(n,e,t)||o===0&&mh(n,i,t)||l===0&&mh(e,n,i)||c===0&&mh(e,t,i))}function mh(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function gh(n){return n>0?1:n<0?-1:0}function R1(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&$_(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function Sl(n,t){return hn(n.prev,n,n.next)<0?hn(n,t,n.next)>=0&&hn(n,n.prev,t)>=0:hn(n,t,n.prev)<0||hn(n,n.next,t)<0}function I1(n,t){let e=n,i=!1,r=(n.x+t.x)/2,o=(n.y+t.y)/2;do e.y>o!=e.next.y>o&&e.next.y!==e.y&&r<(e.next.x-e.x)*(o-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function J_(n,t){let e=Ff(n.i,n.x,n.y),i=Ff(t.i,t.x,t.y),r=n.next,o=t.prev;return n.next=t,t.prev=n,e.next=r,r.prev=e,i.next=e,e.prev=i,o.next=i,i.prev=o,i}function Kg(n,t,e,i){let r=Ff(n,t,e);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function bl(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Ff(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function L1(n,t,e,i){let r=0;for(let o=t,l=e-i;o<e;o+=i)r+=(n[l]-n[o])*(n[o+1]+n[l+1]),l=o;return r}function jg(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function Qg(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}function D1(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,r=n.length;i<r;i++){let o=n[i];e.shapes.push(o.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}function O1(n,t){if(t.shapes=[],Array.isArray(n))for(let e=0,i=n.length;e<i;e++){let r=n[e];t.shapes.push(r.uuid)}else t.shapes.push(n.uuid);return t}function Jr(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let r=n[e][i];if(t_(r))r.isRenderTargetTexture?(ae("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=r.clone();else if(Array.isArray(r))if(t_(r[0])){let o=[];for(let l=0,c=r.length;l<c;l++)o[l]=r[l].clone();t[e][i]=o}else t[e][i]=r.slice();else t[e][i]=r}}return t}function kn(n){let t={};for(let e=0;e<n.length;e++){let i=Jr(n[e]);for(let r in i)t[r]=i[r]}return t}function t_(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function U1(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function fp(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ee.workingColorSpace}function Ro(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function _h(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}function K_(n,t,e,i,r){let o=1-n;return o*o*o*t+3*o*o*n*e+3*o*n*n*i+n*n*n*r}function z1(n,t,e,i,r){let o=1-n;return 3*o*o*(e-t)+6*o*n*(i-e)+3*n*n*(r-i)}function k1(n,t,e,i,r){let o=(n-t)/(r-t);for(let l=0;l<8;l++){let c=K_(o,t,e,i,r)-n;if(Math.abs(c)<1e-10)break;let u=z1(o,t,e,i,r);if(Math.abs(u)<1e-10)break;o=Math.max(0,Math.min(1,o-c/u))}return o}function e_(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function n_(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}function G1(){this._document.hidden===!1&&this.reset()}function l_(n,t){return n.distance-t.distance}function Vf(n,t,e,i){let r=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(r=!1),r===!0&&i===!0){let o=n.children;for(let l=0,c=o.length;l<c;l++)Vf(o[l],t,e,!0)}}function gp(n,t,e,i){let r=J1(i);switch(e){case np:return n*t;case lu:return n*t/r.components*r.byteLength;case cu:return n*t/r.components*r.byteLength;case lr:return n*t*2/r.components*r.byteLength;case hu:return n*t*2/r.components*r.byteLength;case ip:return n*t*3/r.components*r.byteLength;case Vi:return n*t*4/r.components*r.byteLength;case uu:return n*t*4/r.components*r.byteLength;case zl:case kl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Gl:case Vl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case fu:case mu:return Math.max(n,16)*Math.max(t,8)/4;case du:case pu:return Math.max(n,8)*Math.max(t,8)/2;case gu:case _u:case xu:case yu:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case vu:case Hl:case Mu:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Su:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case bu:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case wu:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Tu:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Eu:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Au:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Cu:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Pu:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Ru:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Iu:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Lu:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Nu:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Du:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Ou:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Uu:case Fu:case Bu:return Math.ceil(n/4)*Math.ceil(t/4)*16;case zu:case ku:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Wl:case Gu:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function J1(n){switch(n){case oi:case jf:return{byteLength:1,components:1};case sa:case Qf:case gn:return{byteLength:2,components:1};case ou:case au:return{byteLength:2,components:4};case Gi:case ru:case _i:return{byteLength:4,components:1};case tp:case ep:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}var c_,Wf,h_,Wr,u_,na,or,Dn,wn,Us,ia,Xr,Xf,Zf,d_,Zr,f_,p_,m_,g_,__,v_,x_,y_,qf,Yf,M_,S_,b_,w_,T_,E_,A_,C_,P_,bh,wh,Th,Do,Eh,Ah,Ch,Ph,$f,R_,I_,os,Il,Ll,Nl,Dl,Ol,qr,Ul,Jf,Fs,ar,Fl,Bl,Oo,Qi,Rh,un,su,Kf,$n,L_,Yr,oi,jf,Qf,sa,ru,Gi,_i,gn,ou,au,$r,tp,ep,np,ip,Vi,es,as,lu,cu,lr,hu,uu,zl,kl,Gl,Vl,du,fu,pu,mu,gu,_u,vu,xu,yu,Hl,Mu,Su,bu,wu,Tu,Eu,Au,Cu,Pu,Ru,Iu,Lu,Nu,Du,Ou,Uu,Fu,Bu,zu,ku,Wl,Gu,el,Ih,Mh,Rf,If,Lf,Nf,N_,Vu,D_,Bs,cn,nl,il,Be,Sh,O_,U_,F_,B_,sp,z_,k_,rp,op,ap,lp,Ci,Uo,Ey,Mg,Fo,W_,ns,On,Sg,Ka,Bo,_n,dt,Ri,k,sf,bg,ue,rf,wg,Tg,Ee,mo,Lh,Wy,zo,Xy,af,Jn,Ve,Nh,dn,ol,Dh,Pe,go,Ui,Zy,qy,js,Vc,di,Eg,Ag,ki,ko,Yy,Cg,_o,As,Hc,Ga,$y,Jy,Pg,Rg,Ig,Lg,Ky,vo,lf,cf,hf,Bn,de,jy,Go,X_,Fi,Lr,$t,Un,Vo,Bi,Cs,df,Ps,xo,yo,Ng,ff,pf,mf,gf,_f,vf,Ho,is,Rs,zi,Wc,Mo,So,bo,Qs,tr,Nr,Va,Xc,Zc,Dr,Qy,bn,qc,t1,Yn,al,ll,Se,e1,Ha,yf,Ns,n1,Ai,Mf,wo,fi,Wa,Ki,Yc,$c,fn,Oh,Zn,cl,Sf,i1,s1,qn,r1,ss,Fr,To,Xa,Eo,Ao,Co,Za,Z_,Jc,qa,Kc,Og,bf,Ug,Wo,Is,wf,Qc,th,Xo,si,Fg,Or,eh,Bg,nh,ih,sh,zg,kg,Gg,rh,oh,ah,Tf,lh,Vg,ch,Re,hl,ul,Po,Hg,uh,Wg,a1,Ya,$a,Br,Ur,l1,dh,nr,Xg,Uh,Fh,Zg,Df,fh,ph,dl,fl,pi,Ds,pl,ml,zn,Os,ri,Zo,Bh,mi,qo,zh,Yg,$g,Ef,Af,Cf,kh,gl,Gh,_l,Vh,vl,Hh,xl,Of,Wh,yl,rs,Bf,ts,kr,N1,$o,Cn,Gr,Jo,Nn,Ko,Hi,F1,B1,sn,jo,Kn,wl,Xh,Zh,ir,qh,Yh,$h,Jh,gi,sr,Kh,jh,Qh,Tl,rr,tu,eu,j_,nu,Qo,El,Pf,i_,s_,Al,vh,xh,ji,Cl,er,r_,o_,Fn,zf,Pl,Vr,kf,ta,Io,Lo,ea,iu,Hr,pp,V1,mp,H1,W1,X1,Z1,q1,Y1,$1,yh,Gf,Ke,lE,a_,Rl,Hf,_p=Sn(()=>{c_=0,Wf=1,h_=2,Wr=1,u_=2,na=3,or=0,Dn=1,wn=2,Us=0,ia=1,Xr=2,Xf=3,Zf=4,d_=5,Zr=100,f_=101,p_=102,m_=103,g_=104,__=200,v_=201,x_=202,y_=203,qf=204,Yf=205,M_=206,S_=207,b_=208,w_=209,T_=210,E_=211,A_=212,C_=213,P_=214,bh=0,wh=1,Th=2,Do=3,Eh=4,Ah=5,Ch=6,Ph=7,$f=0,R_=1,I_=2,os=0,Il=1,Ll=2,Nl=3,Dl=4,Ol=5,qr=6,Ul=7,Jf=300,Fs=301,ar=302,Fl=303,Bl=304,Oo=1e3,Qi=1001,Rh=1002,un=1003,su=1004,Kf=1005,$n=1006,L_=1007,Yr=1008,oi=1009,jf=1010,Qf=1011,sa=1012,ru=1013,Gi=1014,_i=1015,gn=1016,ou=1017,au=1018,$r=1020,tp=35902,ep=35899,np=1021,ip=1022,Vi=1023,es=1026,as=1027,lu=1028,cu=1029,lr=1030,hu=1031,uu=1033,zl=33776,kl=33777,Gl=33778,Vl=33779,du=35840,fu=35841,pu=35842,mu=35843,gu=36196,_u=37492,vu=37496,xu=37488,yu=37489,Hl=37490,Mu=37491,Su=37808,bu=37809,wu=37810,Tu=37811,Eu=37812,Au=37813,Cu=37814,Pu=37815,Ru=37816,Iu=37817,Lu=37818,Nu=37819,Du=37820,Ou=37821,Uu=36492,Fu=36494,Bu=36495,zu=36283,ku=36284,Wl=36285,Gu=36286,el=2300,Ih=2301,Mh=2302,Rf=2303,If=2400,Lf=2401,Nf=2402,N_=3200,Vu=0,D_=1,Bs="",cn="srgb",nl="srgb-linear",il="linear",Be="srgb",Sh=7680,O_=519,U_=512,F_=513,B_=514,sp=515,z_=516,k_=517,rp=518,op=519,ap=35044,lp="300 es",Ci=2e3,Uo=2001;Ey={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Ey.Float16Array=Float16Array);Mg={},Fo=null;W_={[bh]:bh,[Th]:Ch,[Eh]:Eh,[Do]:Ah,[wh]:wh,[Ch]:Th,[Ph]:Ph,[Ah]:Do},ns=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let r=i[t];if(r!==void 0){let o=r.indexOf(e);o!==-1&&r.splice(o,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let r=i.slice(0);for(let o=0,l=r.length;o<l;o++)r[o].call(this,t);t.target=null}}},On=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Sg=1234567,Ka=Math.PI/180,Bo=180/Math.PI;_n={DEG2RAD:Ka,RAD2DEG:Bo,generateUUID:zs,clamp:Me,euclideanModulo:cp,mapLinear:Cy,inverseLerp:Py,lerp:ja,damp:Ry,pingpong:Iy,smoothstep:Ly,smootherstep:Ny,randInt:Dy,randFloat:Oy,randFloatSpread:Uy,seededRandom:Fy,degToRad:By,radToDeg:zy,isPowerOfTwo:ky,ceilPowerOfTwo:Gy,floorPowerOfTwo:Xl,setQuaternionFromProperEuler:Vy,normalize:up,denormalize:hp},dt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6],this.y=r[1]*e+r[4]*i+r[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Me(this.x,t.x,e.x),this.y=Me(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Me(this.x,t,e),this.y=Me(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Me(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Me(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),r=Math.sin(e),o=this.x-t.x,l=this.y-t.y;return this.x=o*i-l*r+t.x,this.y=o*r+l*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ri=class{constructor(t=0,e=0,i=0,r=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=r}static slerpFlat(t,e,i,r,o,l,c){let u=i[r+0],d=i[r+1],f=i[r+2],g=i[r+3],m=o[l+0],_=o[l+1],M=o[l+2],w=o[l+3];if(g!==w||u!==m||d!==_||f!==M){let v=u*m+d*_+f*M+g*w;v<0&&(m=-m,_=-_,M=-M,w=-w,v=-v);let y=1-c;if(v<.9995){let b=Math.acos(v),C=Math.sin(b);y=Math.sin(y*b)/C,c=Math.sin(c*b)/C,u=u*y+m*c,d=d*y+_*c,f=f*y+M*c,g=g*y+w*c}else{u=u*y+m*c,d=d*y+_*c,f=f*y+M*c,g=g*y+w*c;let b=1/Math.sqrt(u*u+d*d+f*f+g*g);u*=b,d*=b,f*=b,g*=b}}t[e]=u,t[e+1]=d,t[e+2]=f,t[e+3]=g}static multiplyQuaternionsFlat(t,e,i,r,o,l){let c=i[r],u=i[r+1],d=i[r+2],f=i[r+3],g=o[l],m=o[l+1],_=o[l+2],M=o[l+3];return t[e]=c*M+f*g+u*_-d*m,t[e+1]=u*M+f*m+d*g-c*_,t[e+2]=d*M+f*_+c*m-u*g,t[e+3]=f*M-c*g-u*m-d*_,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,r){return this._x=t,this._y=e,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,r=t._y,o=t._z,l=t._order,c=Math.cos,u=Math.sin,d=c(i/2),f=c(r/2),g=c(o/2),m=u(i/2),_=u(r/2),M=u(o/2);switch(l){case"XYZ":this._x=m*f*g+d*_*M,this._y=d*_*g-m*f*M,this._z=d*f*M+m*_*g,this._w=d*f*g-m*_*M;break;case"YXZ":this._x=m*f*g+d*_*M,this._y=d*_*g-m*f*M,this._z=d*f*M-m*_*g,this._w=d*f*g+m*_*M;break;case"ZXY":this._x=m*f*g-d*_*M,this._y=d*_*g+m*f*M,this._z=d*f*M+m*_*g,this._w=d*f*g-m*_*M;break;case"ZYX":this._x=m*f*g-d*_*M,this._y=d*_*g+m*f*M,this._z=d*f*M-m*_*g,this._w=d*f*g+m*_*M;break;case"YZX":this._x=m*f*g+d*_*M,this._y=d*_*g+m*f*M,this._z=d*f*M-m*_*g,this._w=d*f*g-m*_*M;break;case"XZY":this._x=m*f*g-d*_*M,this._y=d*_*g-m*f*M,this._z=d*f*M+m*_*g,this._w=d*f*g+m*_*M;break;default:ae("Quaternion: .setFromEuler() encountered an unknown order: "+l)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,r=Math.sin(i);return this._x=t.x*r,this._y=t.y*r,this._z=t.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],r=e[4],o=e[8],l=e[1],c=e[5],u=e[9],d=e[2],f=e[6],g=e[10],m=i+c+g;if(m>0){let _=.5/Math.sqrt(m+1);this._w=.25/_,this._x=(f-u)*_,this._y=(o-d)*_,this._z=(l-r)*_}else if(i>c&&i>g){let _=2*Math.sqrt(1+i-c-g);this._w=(f-u)/_,this._x=.25*_,this._y=(r+l)/_,this._z=(o+d)/_}else if(c>g){let _=2*Math.sqrt(1+c-i-g);this._w=(o-d)/_,this._x=(r+l)/_,this._y=.25*_,this._z=(u+f)/_}else{let _=2*Math.sqrt(1+g-i-c);this._w=(l-r)/_,this._x=(o+d)/_,this._y=(u+f)/_,this._z=.25*_}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Me(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let r=Math.min(1,e/i);return this.slerp(t,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,r=t._y,o=t._z,l=t._w,c=e._x,u=e._y,d=e._z,f=e._w;return this._x=i*f+l*c+r*d-o*u,this._y=r*f+l*u+o*c-i*d,this._z=o*f+l*d+i*u-r*c,this._w=l*f-i*c-r*u-o*d,this._onChangeCallback(),this}slerp(t,e){let i=t._x,r=t._y,o=t._z,l=t._w,c=this.dot(t);c<0&&(i=-i,r=-r,o=-o,l=-l,c=-c);let u=1-e;if(c<.9995){let d=Math.acos(c),f=Math.sin(d);u=Math.sin(u*d)/f,e=Math.sin(e*d)/f,this._x=this._x*u+i*e,this._y=this._y*u+r*e,this._z=this._z*u+o*e,this._w=this._w*u+l*e,this._onChangeCallback()}else this._x=this._x*u+i*e,this._y=this._y*u+r*e,this._z=this._z*u+o*e,this._w=this._w*u+l*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),o=Math.sqrt(i);return this.set(r*Math.sin(t),r*Math.cos(t),o*Math.sin(e),o*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},k=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(bg.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(bg.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,r=this.z,o=t.elements;return this.x=o[0]*e+o[3]*i+o[6]*r,this.y=o[1]*e+o[4]*i+o[7]*r,this.z=o[2]*e+o[5]*i+o[8]*r,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,r=this.z,o=t.elements,l=1/(o[3]*e+o[7]*i+o[11]*r+o[15]);return this.x=(o[0]*e+o[4]*i+o[8]*r+o[12])*l,this.y=(o[1]*e+o[5]*i+o[9]*r+o[13])*l,this.z=(o[2]*e+o[6]*i+o[10]*r+o[14])*l,this}applyQuaternion(t){let e=this.x,i=this.y,r=this.z,o=t.x,l=t.y,c=t.z,u=t.w,d=2*(l*r-c*i),f=2*(c*e-o*r),g=2*(o*i-l*e);return this.x=e+u*d+l*g-c*f,this.y=i+u*f+c*d-o*g,this.z=r+u*g+o*f-l*d,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,r=this.z,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*r,this.y=o[1]*e+o[5]*i+o[9]*r,this.z=o[2]*e+o[6]*i+o[10]*r,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Me(this.x,t.x,e.x),this.y=Me(this.y,t.y,e.y),this.z=Me(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Me(this.x,t,e),this.y=Me(this.y,t,e),this.z=Me(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Me(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,r=t.y,o=t.z,l=e.x,c=e.y,u=e.z;return this.x=r*u-o*c,this.y=o*l-i*u,this.z=i*c-r*l,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return sf.copy(this).projectOnVector(t),this.sub(sf)}reflect(t){return this.sub(sf.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Me(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,r=this.z-t.z;return e*e+i*i+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let r=Math.sin(e)*t;return this.x=r*Math.sin(i),this.y=Math.cos(e)*t,this.z=r*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),r=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=r,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},sf=new k,bg=new Ri,ue=class{static{this.prototype.isMatrix3=!0}constructor(t,e,i,r,o,l,c,u,d){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,r,o,l,c,u,d)}set(t,e,i,r,o,l,c,u,d){let f=this.elements;return f[0]=t,f[1]=r,f[2]=c,f[3]=e,f[4]=o,f[5]=u,f[6]=i,f[7]=l,f[8]=d,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,r=e.elements,o=this.elements,l=i[0],c=i[3],u=i[6],d=i[1],f=i[4],g=i[7],m=i[2],_=i[5],M=i[8],w=r[0],v=r[3],y=r[6],b=r[1],C=r[4],T=r[7],N=r[2],E=r[5],x=r[8];return o[0]=l*w+c*b+u*N,o[3]=l*v+c*C+u*E,o[6]=l*y+c*T+u*x,o[1]=d*w+f*b+g*N,o[4]=d*v+f*C+g*E,o[7]=d*y+f*T+g*x,o[2]=m*w+_*b+M*N,o[5]=m*v+_*C+M*E,o[8]=m*y+_*T+M*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],r=t[2],o=t[3],l=t[4],c=t[5],u=t[6],d=t[7],f=t[8];return e*l*f-e*c*d-i*o*f+i*c*u+r*o*d-r*l*u}invert(){let t=this.elements,e=t[0],i=t[1],r=t[2],o=t[3],l=t[4],c=t[5],u=t[6],d=t[7],f=t[8],g=f*l-c*d,m=c*u-f*o,_=d*o-l*u,M=e*g+i*m+r*_;if(M===0)return this.set(0,0,0,0,0,0,0,0,0);let w=1/M;return t[0]=g*w,t[1]=(r*d-f*i)*w,t[2]=(c*i-r*l)*w,t[3]=m*w,t[4]=(f*e-r*u)*w,t[5]=(r*o-c*e)*w,t[6]=_*w,t[7]=(i*u-d*e)*w,t[8]=(l*e-i*o)*w,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,r,o,l,c){let u=Math.cos(o),d=Math.sin(o);return this.set(i*u,i*d,-i*(u*l+d*c)+l+t,-r*d,r*u,-r*(-d*l+u*c)+c+e,0,0,1),this}scale(t,e){return Pi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(rf.makeScale(t,e)),this}rotate(t){return Pi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(rf.makeRotation(-t)),this}translate(t,e){return Pi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(rf.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let r=0;r<9;r++)if(e[r]!==i[r])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},rf=new ue,wg=new ue().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Tg=new ue().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Ee=Hy();Lh=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{mo===void 0&&(mo=sl("canvas")),mo.width=t.width,mo.height=t.height;let r=mo.getContext("2d");t instanceof ImageData?r.putImageData(t,0,0):r.drawImage(t,0,0,t.width,t.height),i=mo}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=sl("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let r=i.getImageData(0,0,t.width,t.height),o=r.data;for(let l=0;l<o.length;l++)o[l]=Ls(o[l]/255)*255;return i.putImageData(r,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Ls(e[i]/255)*255):e[i]=Ls(e[i]);return{data:e,width:t.width,height:t.height}}else return ae("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Wy=0,zo=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Wy++}),this.uuid=zs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let o;if(Array.isArray(r)){o=[];for(let l=0,c=r.length;l<c;l++)r[l].isDataTexture?o.push(of(r[l].image)):o.push(of(r[l]))}else o=of(r);i.url=o}return e||(t.images[this.uuid]=i),i}};Xy=0,af=new k,Jn=class n extends ns{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Qi,r=Qi,o=$n,l=Yr,c=Vi,u=oi,d=n.DEFAULT_ANISOTROPY,f=Bs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Xy++}),this.uuid=zs(),this.name="",this.source=new zo(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=o,this.minFilter=l,this.anisotropy=d,this.format=c,this.internalFormat=null,this.type=u,this.offset=new dt(0,0),this.repeat=new dt(1,1),this.center=new dt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ue,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(af).x}get height(){return this.source.getSize(af).y}get depth(){return this.source.getSize(af).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){ae(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let r=this[e];if(r===void 0){ae(`Texture.setValues(): property '${e}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Jf)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Oo:t.x=t.x-Math.floor(t.x);break;case Qi:t.x=t.x<0?0:1;break;case Rh:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Oo:t.y=t.y-Math.floor(t.y);break;case Qi:t.y=t.y<0?0:1;break;case Rh:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Jn.DEFAULT_IMAGE=null;Jn.DEFAULT_MAPPING=Jf;Jn.DEFAULT_ANISOTROPY=1;Ve=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,i=0,r=1){this.x=t,this.y=e,this.z=i,this.w=r}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,r){return this.x=t,this.y=e,this.z=i,this.w=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,r=this.z,o=this.w,l=t.elements;return this.x=l[0]*e+l[4]*i+l[8]*r+l[12]*o,this.y=l[1]*e+l[5]*i+l[9]*r+l[13]*o,this.z=l[2]*e+l[6]*i+l[10]*r+l[14]*o,this.w=l[3]*e+l[7]*i+l[11]*r+l[15]*o,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=Me(t.w,-1,1);this.w=2*Math.acos(e);let i=Math.sqrt(1-e*e);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let e,i,r,o,u=t.elements,d=u[0],f=u[4],g=u[8],m=u[1],_=u[5],M=u[9],w=u[2],v=u[6],y=u[10];if(Math.abs(f-m)<.01&&Math.abs(g-w)<.01&&Math.abs(M-v)<.01){if(Math.abs(f+m)<.1&&Math.abs(g+w)<.1&&Math.abs(M+v)<.1&&Math.abs(d+_+y-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let C=(d+1)/2,T=(_+1)/2,N=(y+1)/2,E=(f+m)/4,x=(g+w)/4,A=(M+v)/4;return C>T&&C>N?C<.01?(i=0,r=.707106781,o=.707106781):(i=Math.sqrt(C),r=E/i,o=x/i):T>N?T<.01?(i=.707106781,r=0,o=.707106781):(r=Math.sqrt(T),i=E/r,o=A/r):N<.01?(i=.707106781,r=.707106781,o=0):(o=Math.sqrt(N),i=x/o,r=A/o),this.set(i,r,o,e),this}let b=Math.sqrt((v-M)*(v-M)+(g-w)*(g-w)+(m-f)*(m-f));return Math.abs(b)<.001&&(b=1),this.x=(v-M)/b,this.y=(g-w)/b,this.z=(m-f)/b,this.w=Math.acos((d+_+y-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Me(this.x,t.x,e.x),this.y=Me(this.y,t.y,e.y),this.z=Me(this.z,t.z,e.z),this.w=Me(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Me(this.x,t,e),this.y=Me(this.y,t,e),this.z=Me(this.z,t,e),this.w=Me(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Me(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Nh=class extends ns{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:$n,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Ve(0,0,t,e),this.scissorTest=!1,this.viewport=new Ve(0,0,t,e),this.textures=[];let r=i.count;for(let o=0;o<r;o++)this.textures[o]=new Jn({width:t,height:e,depth:i.depth}),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:$n,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let o=0,l=this.textures.length;o<l;o++){let c=this.textures[o],u=c.images?c.images[0]:c.image;u.width=t,u.height=e,u.depth=i,c.isData3DTexture!==!0&&(c.isArrayTexture=u.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=t,r.image.height=e,r.image.depth=i),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let r=Object.assign({},t.textures[e].image);this.textures[e].source=new zo(r)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},dn=class extends Nh{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},ol=class extends Jn{constructor(t=null,e=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:r},this.magFilter=un,this.minFilter=un,this.wrapR=Qi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}},Dh=class extends Jn{constructor(t=null,e=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:r},this.magFilter=un,this.minFilter=un,this.wrapR=Qi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}},Pe=class n{static{this.prototype.isMatrix4=!0}constructor(t,e,i,r,o,l,c,u,d,f,g,m,_,M,w,v){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,r,o,l,c,u,d,f,g,m,_,M,w,v)}set(t,e,i,r,o,l,c,u,d,f,g,m,_,M,w,v){let y=this.elements;return y[0]=t,y[4]=e,y[8]=i,y[12]=r,y[1]=o,y[5]=l,y[9]=c,y[13]=u,y[2]=d,y[6]=f,y[10]=g,y[14]=m,y[3]=_,y[7]=M,y[11]=w,y[15]=v,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,r=1/go.setFromMatrixColumn(t,0).length(),o=1/go.setFromMatrixColumn(t,1).length(),l=1/go.setFromMatrixColumn(t,2).length();return e[0]=i[0]*r,e[1]=i[1]*r,e[2]=i[2]*r,e[3]=0,e[4]=i[4]*o,e[5]=i[5]*o,e[6]=i[6]*o,e[7]=0,e[8]=i[8]*l,e[9]=i[9]*l,e[10]=i[10]*l,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,r=t.y,o=t.z,l=Math.cos(i),c=Math.sin(i),u=Math.cos(r),d=Math.sin(r),f=Math.cos(o),g=Math.sin(o);if(t.order==="XYZ"){let m=l*f,_=l*g,M=c*f,w=c*g;e[0]=u*f,e[4]=-u*g,e[8]=d,e[1]=_+M*d,e[5]=m-w*d,e[9]=-c*u,e[2]=w-m*d,e[6]=M+_*d,e[10]=l*u}else if(t.order==="YXZ"){let m=u*f,_=u*g,M=d*f,w=d*g;e[0]=m+w*c,e[4]=M*c-_,e[8]=l*d,e[1]=l*g,e[5]=l*f,e[9]=-c,e[2]=_*c-M,e[6]=w+m*c,e[10]=l*u}else if(t.order==="ZXY"){let m=u*f,_=u*g,M=d*f,w=d*g;e[0]=m-w*c,e[4]=-l*g,e[8]=M+_*c,e[1]=_+M*c,e[5]=l*f,e[9]=w-m*c,e[2]=-l*d,e[6]=c,e[10]=l*u}else if(t.order==="ZYX"){let m=l*f,_=l*g,M=c*f,w=c*g;e[0]=u*f,e[4]=M*d-_,e[8]=m*d+w,e[1]=u*g,e[5]=w*d+m,e[9]=_*d-M,e[2]=-d,e[6]=c*u,e[10]=l*u}else if(t.order==="YZX"){let m=l*u,_=l*d,M=c*u,w=c*d;e[0]=u*f,e[4]=w-m*g,e[8]=M*g+_,e[1]=g,e[5]=l*f,e[9]=-c*f,e[2]=-d*f,e[6]=_*g+M,e[10]=m-w*g}else if(t.order==="XZY"){let m=l*u,_=l*d,M=c*u,w=c*d;e[0]=u*f,e[4]=-g,e[8]=d*f,e[1]=m*g+w,e[5]=l*f,e[9]=_*g-M,e[2]=M*g-_,e[6]=c*f,e[10]=w*g+m}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Zy,t,qy)}lookAt(t,e,i){let r=this.elements;return di.subVectors(t,e),di.lengthSq()===0&&(di.z=1),di.normalize(),js.crossVectors(i,di),js.lengthSq()===0&&(Math.abs(i.z)===1?di.x+=1e-4:di.z+=1e-4,di.normalize(),js.crossVectors(i,di)),js.normalize(),Vc.crossVectors(di,js),r[0]=js.x,r[4]=Vc.x,r[8]=di.x,r[1]=js.y,r[5]=Vc.y,r[9]=di.y,r[2]=js.z,r[6]=Vc.z,r[10]=di.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,r=e.elements,o=this.elements,l=i[0],c=i[4],u=i[8],d=i[12],f=i[1],g=i[5],m=i[9],_=i[13],M=i[2],w=i[6],v=i[10],y=i[14],b=i[3],C=i[7],T=i[11],N=i[15],E=r[0],x=r[4],A=r[8],F=r[12],D=r[1],H=r[5],G=r[9],W=r[13],Z=r[2],J=r[6],Y=r[10],K=r[14],j=r[3],it=r[7],ct=r[11],xt=r[15];return o[0]=l*E+c*D+u*Z+d*j,o[4]=l*x+c*H+u*J+d*it,o[8]=l*A+c*G+u*Y+d*ct,o[12]=l*F+c*W+u*K+d*xt,o[1]=f*E+g*D+m*Z+_*j,o[5]=f*x+g*H+m*J+_*it,o[9]=f*A+g*G+m*Y+_*ct,o[13]=f*F+g*W+m*K+_*xt,o[2]=M*E+w*D+v*Z+y*j,o[6]=M*x+w*H+v*J+y*it,o[10]=M*A+w*G+v*Y+y*ct,o[14]=M*F+w*W+v*K+y*xt,o[3]=b*E+C*D+T*Z+N*j,o[7]=b*x+C*H+T*J+N*it,o[11]=b*A+C*G+T*Y+N*ct,o[15]=b*F+C*W+T*K+N*xt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],r=t[8],o=t[12],l=t[1],c=t[5],u=t[9],d=t[13],f=t[2],g=t[6],m=t[10],_=t[14],M=t[3],w=t[7],v=t[11],y=t[15],b=u*_-d*m,C=c*_-d*g,T=c*m-u*g,N=l*_-d*f,E=l*m-u*f,x=l*g-c*f;return e*(w*b-v*C+y*T)-i*(M*b-v*N+y*E)+r*(M*C-w*N+y*x)-o*(M*T-w*E+v*x)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],r=t[8],o=t[1],l=t[5],c=t[9],u=t[2],d=t[6],f=t[10];return e*(l*f-c*d)-i*(o*f-c*u)+r*(o*d-l*u)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let r=this.elements;return t.isVector3?(r[12]=t.x,r[13]=t.y,r[14]=t.z):(r[12]=t,r[13]=e,r[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],r=t[2],o=t[3],l=t[4],c=t[5],u=t[6],d=t[7],f=t[8],g=t[9],m=t[10],_=t[11],M=t[12],w=t[13],v=t[14],y=t[15],b=e*c-i*l,C=e*u-r*l,T=e*d-o*l,N=i*u-r*c,E=i*d-o*c,x=r*d-o*u,A=f*w-g*M,F=f*v-m*M,D=f*y-_*M,H=g*v-m*w,G=g*y-_*w,W=m*y-_*v,Z=b*W-C*G+T*H+N*D-E*F+x*A;if(Z===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let J=1/Z;return t[0]=(c*W-u*G+d*H)*J,t[1]=(r*G-i*W-o*H)*J,t[2]=(w*x-v*E+y*N)*J,t[3]=(m*E-g*x-_*N)*J,t[4]=(u*D-l*W-d*F)*J,t[5]=(e*W-r*D+o*F)*J,t[6]=(v*T-M*x-y*C)*J,t[7]=(f*x-m*T+_*C)*J,t[8]=(l*G-c*D+d*A)*J,t[9]=(i*D-e*G-o*A)*J,t[10]=(M*E-w*T+y*b)*J,t[11]=(g*T-f*E-_*b)*J,t[12]=(c*F-l*H-u*A)*J,t[13]=(e*H-i*F+r*A)*J,t[14]=(w*C-M*N-v*b)*J,t[15]=(f*N-g*C+m*b)*J,this}scale(t){let e=this.elements,i=t.x,r=t.y,o=t.z;return e[0]*=i,e[4]*=r,e[8]*=o,e[1]*=i,e[5]*=r,e[9]*=o,e[2]*=i,e[6]*=r,e[10]*=o,e[3]*=i,e[7]*=r,e[11]*=o,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],r=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,r))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),r=Math.sin(e),o=1-i,l=t.x,c=t.y,u=t.z,d=o*l,f=o*c;return this.set(d*l+i,d*c-r*u,d*u+r*c,0,d*c+r*u,f*c+i,f*u-r*l,0,d*u-r*c,f*u+r*l,o*u*u+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,r,o,l){return this.set(1,i,o,0,t,1,l,0,e,r,1,0,0,0,0,1),this}compose(t,e,i){let r=this.elements,o=e._x,l=e._y,c=e._z,u=e._w,d=o+o,f=l+l,g=c+c,m=o*d,_=o*f,M=o*g,w=l*f,v=l*g,y=c*g,b=u*d,C=u*f,T=u*g,N=i.x,E=i.y,x=i.z;return r[0]=(1-(w+y))*N,r[1]=(_+T)*N,r[2]=(M-C)*N,r[3]=0,r[4]=(_-T)*E,r[5]=(1-(m+y))*E,r[6]=(v+b)*E,r[7]=0,r[8]=(M+C)*x,r[9]=(v-b)*x,r[10]=(1-(m+w))*x,r[11]=0,r[12]=t.x,r[13]=t.y,r[14]=t.z,r[15]=1,this}decompose(t,e,i){let r=this.elements;t.x=r[12],t.y=r[13],t.z=r[14];let o=this.determinantAffine();if(o===0)return i.set(1,1,1),e.identity(),this;let l=go.set(r[0],r[1],r[2]).length(),c=go.set(r[4],r[5],r[6]).length(),u=go.set(r[8],r[9],r[10]).length();o<0&&(l=-l),Ui.copy(this);let d=1/l,f=1/c,g=1/u;return Ui.elements[0]*=d,Ui.elements[1]*=d,Ui.elements[2]*=d,Ui.elements[4]*=f,Ui.elements[5]*=f,Ui.elements[6]*=f,Ui.elements[8]*=g,Ui.elements[9]*=g,Ui.elements[10]*=g,e.setFromRotationMatrix(Ui),i.x=l,i.y=c,i.z=u,this}makePerspective(t,e,i,r,o,l,c=Ci,u=!1){let d=this.elements,f=2*o/(e-t),g=2*o/(i-r),m=(e+t)/(e-t),_=(i+r)/(i-r),M,w;if(u)M=o/(l-o),w=l*o/(l-o);else if(c===Ci)M=-(l+o)/(l-o),w=-2*l*o/(l-o);else if(c===Uo)M=-l/(l-o),w=-l*o/(l-o);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+c);return d[0]=f,d[4]=0,d[8]=m,d[12]=0,d[1]=0,d[5]=g,d[9]=_,d[13]=0,d[2]=0,d[6]=0,d[10]=M,d[14]=w,d[3]=0,d[7]=0,d[11]=-1,d[15]=0,this}makeOrthographic(t,e,i,r,o,l,c=Ci,u=!1){let d=this.elements,f=2/(e-t),g=2/(i-r),m=-(e+t)/(e-t),_=-(i+r)/(i-r),M,w;if(u)M=1/(l-o),w=l/(l-o);else if(c===Ci)M=-2/(l-o),w=-(l+o)/(l-o);else if(c===Uo)M=-1/(l-o),w=-o/(l-o);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+c);return d[0]=f,d[4]=0,d[8]=0,d[12]=m,d[1]=0,d[5]=g,d[9]=0,d[13]=_,d[2]=0,d[6]=0,d[10]=M,d[14]=w,d[3]=0,d[7]=0,d[11]=0,d[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let r=0;r<16;r++)if(e[r]!==i[r])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},go=new k,Ui=new Pe,Zy=new k(0,0,0),qy=new k(1,1,1),js=new k,Vc=new k,di=new k,Eg=new Pe,Ag=new Ri,ki=class n{constructor(t=0,e=0,i=0,r=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=r}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,r=this._order){return this._x=t,this._y=e,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let r=t.elements,o=r[0],l=r[4],c=r[8],u=r[1],d=r[5],f=r[9],g=r[2],m=r[6],_=r[10];switch(e){case"XYZ":this._y=Math.asin(Me(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-f,_),this._z=Math.atan2(-l,o)):(this._x=Math.atan2(m,d),this._z=0);break;case"YXZ":this._x=Math.asin(-Me(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(c,_),this._z=Math.atan2(u,d)):(this._y=Math.atan2(-g,o),this._z=0);break;case"ZXY":this._x=Math.asin(Me(m,-1,1)),Math.abs(m)<.9999999?(this._y=Math.atan2(-g,_),this._z=Math.atan2(-l,d)):(this._y=0,this._z=Math.atan2(u,o));break;case"ZYX":this._y=Math.asin(-Me(g,-1,1)),Math.abs(g)<.9999999?(this._x=Math.atan2(m,_),this._z=Math.atan2(u,o)):(this._x=0,this._z=Math.atan2(-l,d));break;case"YZX":this._z=Math.asin(Me(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(-f,d),this._y=Math.atan2(-g,o)):(this._x=0,this._y=Math.atan2(c,_));break;case"XZY":this._z=Math.asin(-Me(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(m,d),this._y=Math.atan2(c,o)):(this._x=Math.atan2(-f,_),this._y=0);break;default:ae("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Eg.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Eg,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Ag.setFromEuler(this),this.setFromQuaternion(Ag,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ki.DEFAULT_ORDER="XYZ";ko=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Yy=0,Cg=new k,_o=new Ri,As=new Pe,Hc=new k,Ga=new k,$y=new k,Jy=new Ri,Pg=new k(1,0,0),Rg=new k(0,1,0),Ig=new k(0,0,1),Lg={type:"added"},Ky={type:"removed"},vo={type:"childadded",child:null},lf={type:"childremoved",child:null},cf=!0,hf=!0,Bn=class n extends ns{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Yy++}),this.uuid=zs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new k,e=new ki,i=new Ri,r=new k(1,1,1);function o(){i.setFromEuler(e,!1)}function l(){e.setFromQuaternion(i,void 0,!1)}e._onChange(o),i._onChange(l),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Pe},normalMatrix:{value:new ue}}),this.matrix=new Pe,this.matrixWorld=new Pe,this.matrixAutoUpdate=cf,this.matrixWorldAutoUpdate=hf,this.matrixWorldNeedsUpdate=!1,this.layers=new ko,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return _o.setFromAxisAngle(t,e),this.quaternion.multiply(_o),this}rotateOnWorldAxis(t,e){return _o.setFromAxisAngle(t,e),this.quaternion.premultiply(_o),this}rotateX(t){return this.rotateOnAxis(Pg,t)}rotateY(t){return this.rotateOnAxis(Rg,t)}rotateZ(t){return this.rotateOnAxis(Ig,t)}translateOnAxis(t,e){return Cg.copy(t).applyQuaternion(this.quaternion),this.position.add(Cg.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Pg,t)}translateY(t){return this.translateOnAxis(Rg,t)}translateZ(t){return this.translateOnAxis(Ig,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(As.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Hc.copy(t):Hc.set(t,e,i);let r=this.parent;this.updateWorldMatrix(!0,!1),Ga.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?As.lookAt(Ga,Hc,this.up):As.lookAt(Hc,Ga,this.up),this.quaternion.setFromRotationMatrix(As),r&&(As.extractRotation(r.matrixWorld),_o.setFromRotationMatrix(As),this.quaternion.premultiply(_o.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(ne("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Lg),vo.child=t,this.dispatchEvent(vo),vo.child=null):ne("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Ky),lf.child=t,this.dispatchEvent(lf),lf.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),As.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),As.multiply(t.parent.matrixWorld)),t.applyMatrix4(As),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Lg),vo.child=t,this.dispatchEvent(vo),vo.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,r=this.children.length;i<r;i++){let l=this.children[i].getObjectByProperty(t,e);if(l!==void 0)return l}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let r=this.children;for(let o=0,l=r.length;o<l;o++)r[o].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ga,t,$y),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ga,Jy,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,r=e.length;i<r;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,r=e.length;i<r;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,r=t.z,o=this.matrix.elements;o[12]+=e-o[0]*e-o[4]*i-o[8]*r,o[13]+=i-o[1]*e-o[5]*i-o[9]*r,o[14]+=r-o[2]*e-o[6]*i-o[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,r=e.length;i<r;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let r=this.parent;if(t===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let o=this.children;for(let l=0,c=o.length;l<c;l++)o[l].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type="InstancedMesh",r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(c=>({...c,boundingBox:c.boundingBox?c.boundingBox.toJSON():void 0,boundingSphere:c.boundingSphere?c.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(c=>({...c})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(t),r.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function o(c,u){return c[u.uuid]===void 0&&(c[u.uuid]=u.toJSON(t)),u.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=o(t.geometries,this.geometry);let c=this.geometry.parameters;if(c!==void 0&&c.shapes!==void 0){let u=c.shapes;if(Array.isArray(u))for(let d=0,f=u.length;d<f;d++){let g=u[d];o(t.shapes,g)}else o(t.shapes,u)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(t.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let c=[];for(let u=0,d=this.material.length;u<d;u++)c.push(o(t.materials,this.material[u]));r.material=c}else r.material=o(t.materials,this.material);if(this.children.length>0){r.children=[];for(let c=0;c<this.children.length;c++)r.children.push(this.children[c].toJSON(t).object)}if(this.animations.length>0){r.animations=[];for(let c=0;c<this.animations.length;c++){let u=this.animations[c];r.animations.push(o(t.animations,u))}}if(e){let c=l(t.geometries),u=l(t.materials),d=l(t.textures),f=l(t.images),g=l(t.shapes),m=l(t.skeletons),_=l(t.animations),M=l(t.nodes);c.length>0&&(i.geometries=c),u.length>0&&(i.materials=u),d.length>0&&(i.textures=d),f.length>0&&(i.images=f),g.length>0&&(i.shapes=g),m.length>0&&(i.skeletons=m),_.length>0&&(i.animations=_),M.length>0&&(i.nodes=M)}return i.object=r,i;function l(c){let u=[];for(let d in c){let f=c[d];delete f.metadata,u.push(f)}return u}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let r=t.children[i];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Pi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),cf}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Pi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),cf=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Pi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),hf}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Pi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),hf=t}};Bn.DEFAULT_UP=new k(0,1,0);de=class extends Bn{constructor(){super(),this.isGroup=!0,this.type="Group"}},jy={type:"move"},Go=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new de,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new de,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new de,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let r=null,o=null,l=null,c=this._targetRay,u=this._grip,d=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(d&&t.hand){l=!0;for(let w of t.hand.values()){let v=e.getJointPose(w,i),y=this._getHandJoint(d,w);v!==null&&(y.matrix.fromArray(v.transform.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale),y.matrixWorldNeedsUpdate=!0,y.jointRadius=v.radius),y.visible=v!==null}let f=d.joints["index-finger-tip"],g=d.joints["thumb-tip"],m=f.position.distanceTo(g.position),_=.02,M=.005;d.inputState.pinching&&m>_+M?(d.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!d.inputState.pinching&&m<=_-M&&(d.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else u!==null&&t.gripSpace&&(o=e.getPose(t.gripSpace,i),o!==null&&(u.matrix.fromArray(o.transform.matrix),u.matrix.decompose(u.position,u.quaternion,u.scale),u.matrixWorldNeedsUpdate=!0,o.linearVelocity?(u.hasLinearVelocity=!0,u.linearVelocity.copy(o.linearVelocity)):u.hasLinearVelocity=!1,o.angularVelocity?(u.hasAngularVelocity=!0,u.angularVelocity.copy(o.angularVelocity)):u.hasAngularVelocity=!1,u.eventsEnabled&&u.dispatchEvent({type:"gripUpdated",data:t,target:this})));c!==null&&(r=e.getPose(t.targetRaySpace,i),r===null&&o!==null&&(r=o),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,this.dispatchEvent(jy)))}return c!==null&&(c.visible=r!==null),u!==null&&(u.visible=o!==null),d!==null&&(d.visible=l!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new de;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},X_={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Fi={h:0,s:0,l:0},Lr={h:0,s:0,l:0};$t=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let r=t;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=cn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ee.colorSpaceToWorking(this,e),this}setRGB(t,e,i,r=Ee.workingColorSpace){return this.r=t,this.g=e,this.b=i,Ee.colorSpaceToWorking(this,r),this}setHSL(t,e,i,r=Ee.workingColorSpace){if(t=cp(t,1),e=Me(e,0,1),i=Me(i,0,1),e===0)this.r=this.g=this.b=i;else{let o=i<=.5?i*(1+e):i+e-i*e,l=2*i-o;this.r=uf(l,o,t+1/3),this.g=uf(l,o,t),this.b=uf(l,o,t-1/3)}return Ee.colorSpaceToWorking(this,r),this}setStyle(t,e=cn){function i(o){o!==void 0&&parseFloat(o)<1&&ae("Color: Alpha component of "+t+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(t)){let o,l=r[1],c=r[2];switch(l){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(c))return i(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,e);if(o=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(c))return i(o[4]),this.setRGB(Math.min(100,parseFloat(o[1]))/100,Math.min(100,parseFloat(o[2]))/100,Math.min(100,parseFloat(o[3]))/100,e);break;case"hsl":case"hsla":if(o=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(c))return i(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,e);break;default:ae("Color: Unknown color model "+t)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(t)){let o=r[1],l=o.length;if(l===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,e);if(l===6)return this.setHex(parseInt(o,16),e);ae("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=cn){let i=X_[t.toLowerCase()];return i!==void 0?this.setHex(i,e):ae("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ls(t.r),this.g=Ls(t.g),this.b=Ls(t.b),this}copyLinearToSRGB(t){return this.r=No(t.r),this.g=No(t.g),this.b=No(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=cn){return Ee.workingToColorSpace(Un.copy(this),t),Math.round(Me(Un.r*255,0,255))*65536+Math.round(Me(Un.g*255,0,255))*256+Math.round(Me(Un.b*255,0,255))}getHexString(t=cn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ee.workingColorSpace){Ee.workingToColorSpace(Un.copy(this),e);let i=Un.r,r=Un.g,o=Un.b,l=Math.max(i,r,o),c=Math.min(i,r,o),u,d,f=(c+l)/2;if(c===l)u=0,d=0;else{let g=l-c;switch(d=f<=.5?g/(l+c):g/(2-l-c),l){case i:u=(r-o)/g+(r<o?6:0);break;case r:u=(o-i)/g+2;break;case o:u=(i-r)/g+4;break}u/=6}return t.h=u,t.s=d,t.l=f,t}getRGB(t,e=Ee.workingColorSpace){return Ee.workingToColorSpace(Un.copy(this),e),t.r=Un.r,t.g=Un.g,t.b=Un.b,t}getStyle(t=cn){Ee.workingToColorSpace(Un.copy(this),t);let e=Un.r,i=Un.g,r=Un.b;return t!==cn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(t,e,i){return this.getHSL(Fi),this.setHSL(Fi.h+t,Fi.s+e,Fi.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Fi),t.getHSL(Lr),Fi.s===0&&(Fi.h=Lr.h),Lr.s===0&&(Lr.h=Fi.h);let i=ja(Fi.h,Lr.h,e),r=ja(Fi.s,Lr.s,e),o=ja(Fi.l,Lr.l,e);return this.setHSL(i,r,o),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,r=this.b,o=t.elements;return this.r=o[0]*e+o[3]*i+o[6]*r,this.g=o[1]*e+o[4]*i+o[7]*r,this.b=o[2]*e+o[5]*i+o[8]*r,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Un=new $t;$t.NAMES=X_;Vo=class extends Bn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ki,this.environmentIntensity=1,this.environmentRotation=new ki,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Bi=new k,Cs=new k,df=new k,Ps=new k,xo=new k,yo=new k,Ng=new k,ff=new k,pf=new k,mf=new k,gf=new Ve,_f=new Ve,vf=new Ve,Ho=class n{constructor(t=new k,e=new k,i=new k){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,r){r.subVectors(i,e),Bi.subVectors(t,e),r.cross(Bi);let o=r.lengthSq();return o>0?r.multiplyScalar(1/Math.sqrt(o)):r.set(0,0,0)}static getBarycoord(t,e,i,r,o){Bi.subVectors(r,e),Cs.subVectors(i,e),df.subVectors(t,e);let l=Bi.dot(Bi),c=Bi.dot(Cs),u=Bi.dot(df),d=Cs.dot(Cs),f=Cs.dot(df),g=l*d-c*c;if(g===0)return o.set(0,0,0),null;let m=1/g,_=(d*u-c*f)*m,M=(l*f-c*u)*m;return o.set(1-_-M,M,_)}static containsPoint(t,e,i,r){return this.getBarycoord(t,e,i,r,Ps)===null?!1:Ps.x>=0&&Ps.y>=0&&Ps.x+Ps.y<=1}static getInterpolation(t,e,i,r,o,l,c,u){return this.getBarycoord(t,e,i,r,Ps)===null?(u.x=0,u.y=0,"z"in u&&(u.z=0),"w"in u&&(u.w=0),null):(u.setScalar(0),u.addScaledVector(o,Ps.x),u.addScaledVector(l,Ps.y),u.addScaledVector(c,Ps.z),u)}static getInterpolatedAttribute(t,e,i,r,o,l){return gf.setScalar(0),_f.setScalar(0),vf.setScalar(0),gf.fromBufferAttribute(t,e),_f.fromBufferAttribute(t,i),vf.fromBufferAttribute(t,r),l.setScalar(0),l.addScaledVector(gf,o.x),l.addScaledVector(_f,o.y),l.addScaledVector(vf,o.z),l}static isFrontFacing(t,e,i,r){return Bi.subVectors(i,e),Cs.subVectors(t,e),Bi.cross(Cs).dot(r)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,r){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[r]),this}setFromAttributeAndIndices(t,e,i,r){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,r),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Bi.subVectors(this.c,this.b),Cs.subVectors(this.a,this.b),Bi.cross(Cs).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,r,o){return n.getInterpolation(t,this.a,this.b,this.c,e,i,r,o)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,r=this.b,o=this.c,l,c;xo.subVectors(r,i),yo.subVectors(o,i),ff.subVectors(t,i);let u=xo.dot(ff),d=yo.dot(ff);if(u<=0&&d<=0)return e.copy(i);pf.subVectors(t,r);let f=xo.dot(pf),g=yo.dot(pf);if(f>=0&&g<=f)return e.copy(r);let m=u*g-f*d;if(m<=0&&u>=0&&f<=0&&u-f>0)return l=u/(u-f),e.copy(i).addScaledVector(xo,l);mf.subVectors(t,o);let _=xo.dot(mf),M=yo.dot(mf);if(M>=0&&_<=M)return e.copy(o);let w=_*d-u*M;if(w<=0&&d>=0&&M<=0)return c=d/(d-M),e.copy(i).addScaledVector(yo,c);let v=f*M-_*g;if(v<=0&&g-f>=0&&_-M>=0)return Ng.subVectors(o,r),c=(g-f)/(g-f+(_-M)),e.copy(r).addScaledVector(Ng,c);let y=1/(v+w+m);return l=w*y,c=m*y,e.copy(i).addScaledVector(xo,l).addScaledVector(yo,c)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},is=class{constructor(t=new k(1/0,1/0,1/0),e=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(zi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(zi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=zi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let o=i.getAttribute("position");if(e===!0&&o!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let l=0,c=o.count;l<c;l++)t.isMesh===!0?t.getVertexPosition(l,zi):zi.fromBufferAttribute(o,l),zi.applyMatrix4(t.matrixWorld),this.expandByPoint(zi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Wc.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Wc.copy(i.boundingBox)),Wc.applyMatrix4(t.matrixWorld),this.union(Wc)}let r=t.children;for(let o=0,l=r.length;o<l;o++)this.expandByObject(r[o],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,zi),zi.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Va),Xc.subVectors(this.max,Va),Mo.subVectors(t.a,Va),So.subVectors(t.b,Va),bo.subVectors(t.c,Va),!xf(Qy,Mo,So,bo,Xc)))return!1;Qs.subVectors(So,Mo),tr.subVectors(bo,So),Nr.subVectors(Mo,bo);let e=[0,-Qs.z,Qs.y,0,-tr.z,tr.y,0,-Nr.z,Nr.y,Qs.z,0,-Qs.x,tr.z,0,-tr.x,Nr.z,0,-Nr.x,-Qs.y,Qs.x,0,-tr.y,tr.x,0,-Nr.y,Nr.x,0];return xf(e,Mo,So,bo,Xc)?(Zc.crossVectors(Qs,tr),e=[Zc.x,Zc.y,Zc.z],xf(e,Mo,So,bo,Xc)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,zi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(zi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Rs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Rs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Rs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Rs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Rs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Rs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Rs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Rs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Rs),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Rs=[new k,new k,new k,new k,new k,new k,new k,new k],zi=new k,Wc=new is,Mo=new k,So=new k,bo=new k,Qs=new k,tr=new k,Nr=new k,Va=new k,Xc=new k,Zc=new k,Dr=new k,Qy=[1,0,0,0,1,0,0,0,1];bn=new k,qc=new dt,t1=0,Yn=class extends ns{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:t1++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=ap,this.updateRanges=[],this.gpuType=_i,this.version=0,this._normalizationScale=t!==void 0?Hu(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let r=0,o=this.itemSize;r<o;r++)this.array[t+r]=e.array[i+r];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)qc.fromBufferAttribute(this,e),qc.applyMatrix3(t),this.setXY(e,qc.x,qc.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)bn.fromBufferAttribute(this,e),bn.applyMatrix3(t),this.setXYZ(e,bn.x,bn.y,bn.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)bn.fromBufferAttribute(this,e),bn.applyMatrix4(t),this.setXYZ(e,bn.x,bn.y,bn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)bn.fromBufferAttribute(this,e),bn.applyNormalMatrix(t),this.setXYZ(e,bn.x,bn.y,bn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)bn.fromBufferAttribute(this,e),bn.transformDirection(t),this.setXYZ(e,bn.x,bn.y,bn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=r,this}setXYZW(t,e,i,r,o){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),r=this._normalize(r),o=this._normalize(o)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=r,this.array[t+3]=o,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):hp(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):up(t,this.array)}},al=class extends Yn{constructor(t,e,i){super(new Uint16Array(t),e,i)}},ll=class extends Yn{constructor(t,e,i){super(new Uint32Array(t),e,i)}},Se=class extends Yn{constructor(t,e,i){super(new Float32Array(t),e,i)}},e1=new is,Ha=new k,yf=new k,Ns=class{constructor(t=new k,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):e1.setFromPoints(t).getCenter(i);let r=0;for(let o=0,l=t.length;o<l;o++)r=Math.max(r,i.distanceToSquared(t[o]));return this.radius=Math.sqrt(r),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ha.subVectors(t,this.center);let e=Ha.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),r=(i-this.radius)*.5;this.center.addScaledVector(Ha,r/i),this.radius+=r}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(yf.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ha.copy(t.center).add(yf)),this.expandByPoint(Ha.copy(t.center).sub(yf))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},n1=0,Ai=new Pe,Mf=new Bn,wo=new k,fi=new is,Wa=new is,Ki=new k,Yc=new k,$c=new k,fn=class n extends ns{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:n1++}),this.uuid=zs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Ty(t)?ll:al)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let o=new ue().getNormalMatrix(t);i.applyNormalMatrix(o),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(t),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Ai.makeRotationFromQuaternion(t),this.applyMatrix4(Ai),this}rotateX(t){return Ai.makeRotationX(t),this.applyMatrix4(Ai),this}rotateY(t){return Ai.makeRotationY(t),this.applyMatrix4(Ai),this}rotateZ(t){return Ai.makeRotationZ(t),this.applyMatrix4(Ai),this}translate(t,e,i){return Ai.makeTranslation(t,e,i),this.applyMatrix4(Ai),this}scale(t,e,i){return Ai.makeScale(t,e,i),this.applyMatrix4(Ai),this}lookAt(t){return Mf.lookAt(t),Mf.updateMatrix(),this.applyMatrix4(Mf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(wo).negate(),this.translate(wo.x,wo.y,wo.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let r=0,o=t.length;r<o;r++){let l=t[r];i.push(l.x,l.y,l.z||0)}this.setAttribute("position",new Se(i,3))}else{let i=Math.min(t.length,e.count);for(let r=0;r<i;r++){let o=t[r];e.setXYZ(r,o.x,o.y,o.z||0)}t.length>e.count&&ae("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new is);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ne("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,r=e.length;i<r;i++){let o=e[i];fi.setFromBufferAttribute(o),this.morphTargetsRelative?(Yc.addVectors(this.boundingBox.min,fi.min),$c.addVectors(this.boundingBox.max,fi.max),this.boundingBox.expandByPoint(Yc),this.boundingBox.expandByPoint($c)):(this.boundingBox.expandByPoint(fi.min),this.boundingBox.expandByPoint(fi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ne('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ns);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ne("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(t){let i=this.boundingSphere.center;if(fi.setFromBufferAttribute(t),e)for(let o=0,l=e.length;o<l;o++){let c=e[o];Wa.setFromBufferAttribute(c),this.morphTargetsRelative?(Yc.addVectors(fi.min,Wa.min),$c.addVectors(fi.max,Wa.max),fi.expandByPoint(Yc),fi.expandByPoint($c)):(fi.expandByPoint(Wa.min),fi.expandByPoint(Wa.max))}fi.getCenter(i);let r=0;for(let o=0,l=t.count;o<l;o++)Ki.fromBufferAttribute(t,o),r=Math.max(r,i.distanceToSquared(Ki));if(e)for(let o=0,l=e.length;o<l;o++){let c=e[o],u=this.morphTargetsRelative;for(let d=0,f=c.count;d<f;d++)Ki.fromBufferAttribute(c,d),u&&(wo.fromBufferAttribute(t,d),Ki.add(wo)),r=Math.max(r,i.distanceToSquared(Ki))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&ne('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){ne("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,r=e.normal,o=e.uv,l=this.getAttribute("tangent");(l===void 0||l.count!==i.count)&&(l=new Yn(new Float32Array(4*i.count),4),this.setAttribute("tangent",l));let c=[],u=[],d=new Uint8Array(i.count);for(let F=0;F<i.count;F++)c[F]=new k,u[F]=new k;let f=new k,g=new k,m=new k,_=new dt,M=new dt,w=new dt,v=new k,y=new k;function b(F,D,H){d[F]=d[D]=d[H]=1,f.fromBufferAttribute(i,F),g.fromBufferAttribute(i,D),m.fromBufferAttribute(i,H),_.fromBufferAttribute(o,F),M.fromBufferAttribute(o,D),w.fromBufferAttribute(o,H),g.sub(f),m.sub(f),M.sub(_),w.sub(_);let G=1/(M.x*w.y-w.x*M.y);isFinite(G)&&(v.copy(g).multiplyScalar(w.y).addScaledVector(m,-M.y).multiplyScalar(G),y.copy(m).multiplyScalar(M.x).addScaledVector(g,-w.x).multiplyScalar(G),c[F].add(v),c[D].add(v),c[H].add(v),u[F].add(y),u[D].add(y),u[H].add(y))}let C=this.groups;C.length===0&&(C=[{start:0,count:t.count}]);for(let F=0,D=C.length;F<D;++F){let H=C[F],G=H.start,W=H.count;for(let Z=G,J=Math.min(t.count,G+W);Z<J;Z+=3)b(t.getX(Z+0),t.getX(Z+1),t.getX(Z+2))}let T=new k,N=new k,E=new k,x=new k;function A(F){E.fromBufferAttribute(r,F),x.copy(E);let D=c[F];T.copy(D),T.sub(E.multiplyScalar(E.dot(D))).normalize(),T.lengthSq()===0&&(Math.abs(x.x)<.9?T.set(1,0,0):T.set(0,1,0),T.crossVectors(x,T).normalize()),N.crossVectors(x,D);let G=N.dot(u[F])<0?-1:1;l.setXYZW(F,T.x,T.y,T.z,G)}for(let F=0,D=i.count;F<D;++F)d[F]&&A(F);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new Yn(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let m=0,_=i.count;m<_;m++)i.setXYZ(m,0,0,0);let r=new k,o=new k,l=new k,c=new k,u=new k,d=new k,f=new k,g=new k;if(t)for(let m=0,_=t.count;m<_;m+=3){let M=t.getX(m+0),w=t.getX(m+1),v=t.getX(m+2);r.fromBufferAttribute(e,M),o.fromBufferAttribute(e,w),l.fromBufferAttribute(e,v),f.subVectors(l,o),g.subVectors(r,o),f.cross(g),c.fromBufferAttribute(i,M),u.fromBufferAttribute(i,w),d.fromBufferAttribute(i,v),c.add(f),u.add(f),d.add(f),i.setXYZ(M,c.x,c.y,c.z),i.setXYZ(w,u.x,u.y,u.z),i.setXYZ(v,d.x,d.y,d.z)}else for(let m=0,_=e.count;m<_;m+=3)r.fromBufferAttribute(e,m+0),o.fromBufferAttribute(e,m+1),l.fromBufferAttribute(e,m+2),f.subVectors(l,o),g.subVectors(r,o),f.cross(g),i.setXYZ(m+0,f.x,f.y,f.z),i.setXYZ(m+1,f.x,f.y,f.z),i.setXYZ(m+2,f.x,f.y,f.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Ki.fromBufferAttribute(t,e),Ki.normalize(),t.setXYZ(e,Ki.x,Ki.y,Ki.z)}toNonIndexed(){function t(c,u){let d=c.array,f=c.itemSize,g=c.normalized,m=new d.constructor(u.length*f),_=0,M=0;for(let w=0,v=u.length;w<v;w++){c.isInterleavedBufferAttribute?_=u[w]*c.data.stride+c.offset:_=u[w]*f;for(let y=0;y<f;y++)m[M++]=d[_++]}return new Yn(m,f,g)}if(this.index===null)return ae("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,r=this.attributes;for(let c in r){let u=r[c],d=t(u,i);e.setAttribute(c,d)}let o=this.morphAttributes;for(let c in o){let u=[],d=o[c];for(let f=0,g=d.length;f<g;f++){let m=d[f],_=t(m,i);u.push(_)}e.morphAttributes[c]=u}e.morphTargetsRelative=this.morphTargetsRelative;let l=this.groups;for(let c=0,u=l.length;c<u;c++){let d=l[c];e.addGroup(d.start,d.count,d.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let u=this.parameters;for(let d in u)u[d]!==void 0&&(t[d]=u[d]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let u in i){let d=i[u];t.data.attributes[u]=d.toJSON(t.data)}let r={},o=!1;for(let u in this.morphAttributes){let d=this.morphAttributes[u],f=[];for(let g=0,m=d.length;g<m;g++){let _=d[g];f.push(_.toJSON(t.data))}f.length>0&&(r[u]=f,o=!0)}o&&(t.data.morphAttributes=r,t.data.morphTargetsRelative=this.morphTargetsRelative);let l=this.groups;l.length>0&&(t.data.groups=JSON.parse(JSON.stringify(l)));let c=this.boundingSphere;return c!==null&&(t.data.boundingSphere=c.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let r=t.attributes;for(let d in r){let f=r[d];this.setAttribute(d,f.clone(e))}let o=t.morphAttributes;for(let d in o){let f=[],g=o[d];for(let m=0,_=g.length;m<_;m++)f.push(g[m].clone(e));this.morphAttributes[d]=f}this.morphTargetsRelative=t.morphTargetsRelative;let l=t.groups;for(let d=0,f=l.length;d<f;d++){let g=l[d];this.addGroup(g.start,g.count,g.materialIndex)}let c=t.boundingBox;c!==null&&(this.boundingBox=c.clone());let u=t.boundingSphere;return u!==null&&(this.boundingSphere=u.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Oh=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=ap,this.updateRanges=[],this.version=0,this.uuid=zs()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let r=0,o=this.stride;r<o;r++)this.array[t+r]=e.array[i+r];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Dg(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let i=new this.array.constructor(t.arrayBuffers[e]),r=new this.constructor(i,this.stride);return r.setUsage(this.usage),r}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Dg(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};Zn=new k,cl=class n{constructor(t,e,i,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=r,this._normalizationScale=t!==void 0?Hu(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)Zn.fromBufferAttribute(this,e),Zn.applyMatrix4(t),this.setXYZ(e,Zn.x,Zn.y,Zn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Zn.fromBufferAttribute(this,e),Zn.applyNormalMatrix(t),this.setXYZ(e,Zn.x,Zn.y,Zn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Zn.fromBufferAttribute(this,e),Zn.transformDirection(t),this.setXYZ(e,Zn.x,Zn.y,Zn.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=r,this}setXYZW(t,e,i,r,o){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),r=this._normalize(r),o=this._normalize(o)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=r,this.data.array[t+3]=o,this}clone(t){if(t===void 0){rl("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let r=i*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)e.push(this.data.array[r+o])}return new Yn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new n(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){rl("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let r=i*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)e.push(this.data.array[r+o])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):hp(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):up(t,this.data.array)}},Sf=new k,i1=new k,s1=new ue,qn=class{constructor(t=new k(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,r){return this.normal.set(t,e,i),this.constant=r,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let r=Sf.subVectors(i,e).cross(i1.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(r,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let r=t.delta(Sf),o=this.normal.dot(r);if(o===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let l=-(t.start.dot(this.normal)+this.constant)/o;return i===!0&&(l<0||l>1)?null:e.copy(t.start).addScaledVector(r,l)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||s1.getNormalMatrix(t),r=this.coplanarPoint(Sf).applyMatrix4(t),o=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(o),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},r1=0,ss=class extends ns{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:r1++}),this.uuid=zs(),this.name="",this.type="Material",this.blending=ia,this.side=or,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=qf,this.blendDst=Yf,this.blendEquation=Zr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new $t(0,0,0),this.blendAlpha=0,this.depthFunc=Do,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=O_,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Sh,this.stencilZFail=Sh,this.stencilZPass=Sh,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){ae(`Material: parameter '${e}' has value of undefined.`);continue}let r=this[e];if(r===void 0){ae(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(o=>o.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}if(e){let o=r(t.textures),l=r(t.images);o.length>0&&(i.textures=o),l.length>0&&(i.images=l)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new $t().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new qn().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new dt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new dt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let r=e.length;i=new Array(r);for(let o=0;o!==r;++o)i[o]=e[o].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Fr=class extends ss{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new $t(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Xa=new k,Eo=new k,Ao=new k,Co=new dt,Za=new dt,Z_=new Pe,Jc=new k,qa=new k,Kc=new k,Og=new dt,bf=new dt,Ug=new dt,Wo=class extends Bn{constructor(t=new Fr){if(super(),this.isSprite=!0,this.type="Sprite",To===void 0){To=new fn;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Oh(e,5);To.setIndex([0,1,2,0,2,3]),To.setAttribute("position",new cl(i,3,0,!1)),To.setAttribute("uv",new cl(i,2,3,!1))}this.geometry=To,this.material=t,this.center=new dt(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&ne('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Eo.setFromMatrixScale(this.matrixWorld),Z_.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Ao.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Eo.multiplyScalar(-Ao.z);let i=this.material.rotation,r,o;i!==0&&(o=Math.cos(i),r=Math.sin(i));let l=this.center;jc(Jc.set(-.5,-.5,0),Ao,l,Eo,r,o),jc(qa.set(.5,-.5,0),Ao,l,Eo,r,o),jc(Kc.set(.5,.5,0),Ao,l,Eo,r,o),Og.set(0,0),bf.set(1,0),Ug.set(1,1);let c=t.ray.intersectTriangle(Jc,qa,Kc,!1,Xa);if(c===null&&(jc(qa.set(-.5,.5,0),Ao,l,Eo,r,o),bf.set(0,1),c=t.ray.intersectTriangle(Jc,Kc,qa,!1,Xa),c===null))return;let u=t.ray.origin.distanceTo(Xa);u<t.near||u>t.far||e.push({distance:u,point:Xa.clone(),uv:Ho.getInterpolation(Xa,Jc,qa,Kc,Og,bf,Ug,new dt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this.count=t.count,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e.object.count=this.count,e}};Is=new k,wf=new k,Qc=new k,th=new k,Xo=class{constructor(t=new k,e=new k(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Is)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Is.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Is.copy(this.origin).addScaledVector(this.direction,e),Is.distanceToSquared(t))}distanceSqToSegment(t,e,i,r){wf.copy(t).add(e).multiplyScalar(.5),Qc.copy(e).sub(t).normalize(),th.copy(this.origin).sub(wf);let o=t.distanceTo(e)*.5,l=-this.direction.dot(Qc),c=th.dot(this.direction),u=-th.dot(Qc),d=th.lengthSq(),f=Math.abs(1-l*l),g,m,_,M;if(f>0)if(g=l*u-c,m=l*c-u,M=o*f,g>=0)if(m>=-M)if(m<=M){let w=1/f;g*=w,m*=w,_=g*(g+l*m+2*c)+m*(l*g+m+2*u)+d}else m=o,g=Math.max(0,-(l*m+c)),_=-g*g+m*(m+2*u)+d;else m=-o,g=Math.max(0,-(l*m+c)),_=-g*g+m*(m+2*u)+d;else m<=-M?(g=Math.max(0,-(-l*o+c)),m=g>0?-o:Math.min(Math.max(-o,-u),o),_=-g*g+m*(m+2*u)+d):m<=M?(g=0,m=Math.min(Math.max(-o,-u),o),_=m*(m+2*u)+d):(g=Math.max(0,-(l*o+c)),m=g>0?o:Math.min(Math.max(-o,-u),o),_=-g*g+m*(m+2*u)+d);else m=l>0?-o:o,g=Math.max(0,-(l*m+c)),_=-g*g+m*(m+2*u)+d;return i&&i.copy(this.origin).addScaledVector(this.direction,g),r&&r.copy(wf).addScaledVector(Qc,m),_}intersectSphere(t,e){if(t.radius<0)return null;Is.subVectors(t.center,this.origin);let i=Is.dot(this.direction),r=Is.dot(Is)-i*i,o=t.radius*t.radius;if(r>o)return null;let l=Math.sqrt(o-r),c=i-l,u=i+l;return u<0?null:c<0?this.at(u,e):this.at(c,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,r,o,l,c,u,d=1/this.direction.x,f=1/this.direction.y,g=1/this.direction.z,m=this.origin;return d>=0?(i=(t.min.x-m.x)*d,r=(t.max.x-m.x)*d):(i=(t.max.x-m.x)*d,r=(t.min.x-m.x)*d),f>=0?(o=(t.min.y-m.y)*f,l=(t.max.y-m.y)*f):(o=(t.max.y-m.y)*f,l=(t.min.y-m.y)*f),i>l||o>r||((o>i||isNaN(i))&&(i=o),(l<r||isNaN(r))&&(r=l),g>=0?(c=(t.min.z-m.z)*g,u=(t.max.z-m.z)*g):(c=(t.max.z-m.z)*g,u=(t.min.z-m.z)*g),i>u||c>r)||((c>i||i!==i)&&(i=c),(u<r||r!==r)&&(r=u),r<0)?null:this.at(i>=0?i:r,e)}intersectsBox(t){return this.intersectBox(t,Is)!==null}intersectTriangle(t,e,i,r,o){let l=this.origin,c=this.direction,u=c.x,d=c.y,f=c.z,g=t.x-l.x,m=t.y-l.y,_=t.z-l.z,M=e.x-l.x,w=e.y-l.y,v=e.z-l.z,y=i.x-l.x,b=i.y-l.y,C=i.z-l.z,T=Math.abs(u),N=Math.abs(d),E=Math.abs(f),x,A,F,D,H,G,W,Z,J,Y,K,j;if(T>=N&&T>=E?(F=u,G=g,J=M,j=y,u>=0?(x=d,A=f,D=m,H=_,W=w,Z=v,Y=b,K=C):(x=f,A=d,D=_,H=m,W=v,Z=w,Y=C,K=b)):N>=E?(F=d,G=m,J=w,j=b,d>=0?(x=f,A=u,D=_,H=g,W=v,Z=M,Y=C,K=y):(x=u,A=f,D=g,H=_,W=M,Z=v,Y=y,K=C)):(F=f,G=_,J=v,j=C,f>=0?(x=u,A=d,D=g,H=m,W=M,Z=w,Y=y,K=b):(x=d,A=u,D=m,H=g,W=w,Z=M,Y=b,K=y)),F===0)return null;let it=x/F,ct=A/F,xt=1/F,bt=D-it*G,Bt=H-ct*G,nt=W-it*J,Tt=Z-ct*J,zt=Y-it*j,Kt=K-ct*j,Dt=zt*Tt-Kt*nt,Jt=bt*Kt-Bt*zt,ze=nt*Bt-Tt*bt;if(r){if(Dt<0||Jt<0||ze<0)return null}else if((Dt<0||Jt<0||ze<0)&&(Dt>0||Jt>0||ze>0))return null;let jt=Dt+Jt+ze;if(jt===0)return null;let ge=xt*(Dt*G+Jt*J+ze*j);return(jt>0?ge<0:ge>0)?null:this.at(ge/jt,o)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},si=class extends ss{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new $t(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ki,this.combine=$f,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Fg=new Pe,Or=new Xo,eh=new Ns,Bg=new k,nh=new k,ih=new k,sh=new k,zg=new k,kg=new k,Gg=new k,rh=new dt,oh=new dt,ah=new dt,Tf=new Ve,lh=new Ve,Vg=new k,ch=new k,Re=class extends Bn{constructor(t=new fn,e=new si){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let r=e[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,l=r.length;o<l;o++){let c=r[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[c]=o}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,i){let r=this.geometry,o=r.attributes[t],l=r.morphAttributes[t],c=r.morphTargetsRelative;i.fromBufferAttribute(o,e);let u=this.morphTargetInfluences;if(l&&u){lh.setScalar(0);for(let d=0,f=l.length;d<f;d++){let g=u[d];g!==0&&(Tf.fromBufferAttribute(l[d],e),c?lh.addScaledVector(Tf,g):lh.addScaledVector(Tf.sub(i),g))}i.add(lh)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,r=this.material,o=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),eh.copy(i.boundingSphere),eh.applyMatrix4(o),Or.copy(t.ray).recast(t.near),!(eh.containsPoint(Or.origin)===!1&&(Or.intersectSphere(eh,Bg)===null||Or.origin.distanceToSquared(Bg)>(t.far-t.near)**2))&&(Fg.copy(o).invert(),Or.copy(t.ray).applyMatrix4(Fg),!(i.boundingBox!==null&&Or.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Or)))}_computeIntersections(t,e,i){let r,o=this.geometry,l=this.material,c=o.index,u=o.attributes.position,d=o.attributes.uv,f=o.attributes.uv1,g=o.attributes.normal,m=o.groups,_=o.drawRange;if(c!==null)if(Array.isArray(l))for(let M=0,w=m.length;M<w;M++){let v=m[M],y=l[v.materialIndex],b=Math.max(v.start,_.start),C=Math.min(c.count,Math.min(v.start+v.count,_.start+_.count));for(let T=b,N=C;T<N;T+=3){let E=c.getX(T),x=c.getX(T+1),A=c.getX(T+2);r=hh(this,y,t,i,d,f,g,E,x,A),r&&(r.faceIndex=Math.floor(T/3),r.face.materialIndex=v.materialIndex,e.push(r))}}else{let M=Math.max(0,_.start),w=Math.min(c.count,_.start+_.count);for(let v=M,y=w;v<y;v+=3){let b=c.getX(v),C=c.getX(v+1),T=c.getX(v+2);r=hh(this,l,t,i,d,f,g,b,C,T),r&&(r.faceIndex=Math.floor(v/3),e.push(r))}}else if(u!==void 0)if(Array.isArray(l))for(let M=0,w=m.length;M<w;M++){let v=m[M],y=l[v.materialIndex],b=Math.max(v.start,_.start),C=Math.min(u.count,Math.min(v.start+v.count,_.start+_.count));for(let T=b,N=C;T<N;T+=3){let E=T,x=T+1,A=T+2;r=hh(this,y,t,i,d,f,g,E,x,A),r&&(r.faceIndex=Math.floor(T/3),r.face.materialIndex=v.materialIndex,e.push(r))}}else{let M=Math.max(0,_.start),w=Math.min(u.count,_.start+_.count);for(let v=M,y=w;v<y;v+=3){let b=v,C=v+1,T=v+2;r=hh(this,l,t,i,d,f,g,b,C,T),r&&(r.faceIndex=Math.floor(v/3),e.push(r))}}}};hl=class extends Jn{constructor(t=null,e=1,i=1,r,o,l,c,u,d=un,f=un,g,m){super(null,l,c,u,d,f,r,o,g,m),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},ul=class extends Yn{constructor(t,e,i,r=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Po=new Pe,Hg=new Pe,uh=[],Wg=new is,a1=new Pe,Ya=new Re,$a=new Ns,Br=class extends Re{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ul(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,a1)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new is),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Po),Wg.copy(t.boundingBox).applyMatrix4(Po),this.boundingBox.union(Wg)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ns),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Po),$a.copy(t.boundingSphere).applyMatrix4(Po),this.boundingSphere.union($a)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,r=this.morphTexture.source.data.data,o=i.length+1,l=t*o+1;for(let c=0;c<i.length;c++)i[c]=r[l+c]}raycast(t,e){let i=this.matrixWorld,r=this.count;if(Ya.geometry=this.geometry,Ya.material=this.material,Ya.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),$a.copy(this.boundingSphere),$a.applyMatrix4(i),t.ray.intersectsSphere($a)!==!1))for(let o=0;o<r;o++){this.getMatrixAt(o,Po),Hg.multiplyMatrices(i,Po),Ya.matrixWorld=Hg,Ya.raycast(t,uh);for(let l=0,c=uh.length;l<c;l++){let u=uh[l];u.instanceId=o,u.object=this,e.push(u)}uh.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new ul(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new hl(new Float32Array(r*this.count),r,this.count,lu,_i));let o=this.morphTexture.source.data.data,l=0;for(let d=0;d<i.length;d++)l+=i[d];let c=this.geometry.morphTargetsRelative?1:1-l,u=r*t;return o[u]=c,o.set(i,u+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Ur=new Ns,l1=new dt(.5,.5),dh=new k,nr=class{constructor(t=new qn,e=new qn,i=new qn,r=new qn,o=new qn,l=new qn){this.planes=[t,e,i,r,o,l]}set(t,e,i,r,o,l){let c=this.planes;return c[0].copy(t),c[1].copy(e),c[2].copy(i),c[3].copy(r),c[4].copy(o),c[5].copy(l),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Ci,i=!1){let r=this.planes,o=t.elements,l=o[0],c=o[1],u=o[2],d=o[3],f=o[4],g=o[5],m=o[6],_=o[7],M=o[8],w=o[9],v=o[10],y=o[11],b=o[12],C=o[13],T=o[14],N=o[15];if(r[0].setComponents(d-l,_-f,y-M,N-b).normalize(),r[1].setComponents(d+l,_+f,y+M,N+b).normalize(),r[2].setComponents(d+c,_+g,y+w,N+C).normalize(),r[3].setComponents(d-c,_-g,y-w,N-C).normalize(),i)r[4].setComponents(u,m,v,T).normalize(),r[5].setComponents(d-u,_-m,y-v,N-T).normalize();else if(r[4].setComponents(d-u,_-m,y-v,N-T).normalize(),e===Ci)r[5].setComponents(d+u,_+m,y+v,N+T).normalize();else if(e===Uo)r[5].setComponents(u,m,v,T).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ur.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ur.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ur)}intersectsSprite(t){Ur.center.set(0,0,0);let e=l1.distanceTo(t.center);return Ur.radius=.7071067811865476+e,Ur.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ur)}intersectsSphere(t){let e=this.planes,i=t.center,r=-t.radius;for(let o=0;o<6;o++)if(e[o].distanceToPoint(i)<r)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let r=e[i];if(dh.x=r.normal.x>0?t.max.x:t.min.x,dh.y=r.normal.y>0?t.max.y:t.min.y,dh.z=r.normal.z>0?t.max.z:t.min.z,r.distanceToPoint(dh)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Xg=new Pe,Uh=class n{constructor(){this.coordinateSystem=Ci,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let r=0;r<e.length;r++){let o=e[r];Xg.multiplyMatrices(o.projectionMatrix,o.matrixWorldInverse),i[r]===void 0&&(i[r]=new nr),i[r].setFromProjectionMatrix(Xg,o.coordinateSystem,o.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let r=0;r<t._count;r++)e[r]===void 0&&(e[r]=new nr),e[r].copy(i[r]);return this._count=t._count,this}clone(){return new n().copy(this)}},Fh=class extends ss{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new $t(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Zg=new Pe,Df=new Xo,fh=new Ns,ph=new k,dl=class extends Bn{constructor(t=new fn,e=new Fh){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,r=this.matrixWorld,o=t.params.Points.threshold,l=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),fh.copy(i.boundingSphere),fh.applyMatrix4(r),fh.radius+=o,t.ray.intersectsSphere(fh)===!1)return;Zg.copy(r).invert(),Df.copy(t.ray).applyMatrix4(Zg);let c=o/r.getMaxScaleOnAxis(),u=c*c,d=i.index,g=i.attributes.position;if(d!==null){let m=Math.max(0,l.start),_=Math.min(d.count,l.start+l.count);for(let M=m,w=_;M<w;M++){let v=d.getX(M);ph.fromBufferAttribute(g,v),qg(ph,v,u,r,t,e,this)}}else{let m=Math.max(0,l.start),_=Math.min(g.count,l.start+l.count);for(let M=m,w=_;M<w;M++)ph.fromBufferAttribute(g,M),qg(ph,M,u,r,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let r=e[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,l=r.length;o<l;o++){let c=r[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[c]=o}}}}};fl=class extends Jn{constructor(t=[],e=Fs,i,r,o,l,c,u,d,f){super(t,e,i,r,o,l,c,u,d,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},pi=class extends Jn{constructor(t,e,i,r,o,l,c,u,d){super(t,e,i,r,o,l,c,u,d),this.isCanvasTexture=!0,this.needsUpdate=!0}},Ds=class extends Jn{constructor(t,e,i=Gi,r,o,l,c=un,u=un,d,f=es,g=1){if(f!==es&&f!==as)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let m={width:t,height:e,depth:g};super(m,r,o,l,c,u,f,i,d),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new zo(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},pl=class extends Ds{constructor(t,e=Gi,i=Fs,r,o,l=un,c=un,u,d=es){let f={width:t,height:t,depth:1},g=[f,f,f,f,f,f];super(t,t,e,i,r,o,l,c,u,d),this.image=g,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},ml=class extends Jn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},zn=class n extends fn{constructor(t=1,e=1,i=1,r=1,o=1,l=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:r,heightSegments:o,depthSegments:l};let c=this;r=Math.floor(r),o=Math.floor(o),l=Math.floor(l);let u=[],d=[],f=[],g=[],m=0,_=0;M("z","y","x",-1,-1,i,e,t,l,o,0),M("z","y","x",1,-1,i,e,-t,l,o,1),M("x","z","y",1,1,t,i,e,r,l,2),M("x","z","y",1,-1,t,i,-e,r,l,3),M("x","y","z",1,-1,t,e,i,r,o,4),M("x","y","z",-1,-1,t,e,-i,r,o,5),this.setIndex(u),this.setAttribute("position",new Se(d,3)),this.setAttribute("normal",new Se(f,3)),this.setAttribute("uv",new Se(g,2));function M(w,v,y,b,C,T,N,E,x,A,F){let D=T/x,H=N/A,G=T/2,W=N/2,Z=E/2,J=x+1,Y=A+1,K=0,j=0,it=new k;for(let ct=0;ct<Y;ct++){let xt=ct*H-W;for(let bt=0;bt<J;bt++){let Bt=bt*D-G;it[w]=Bt*b,it[v]=xt*C,it[y]=Z,d.push(it.x,it.y,it.z),it[w]=0,it[v]=0,it[y]=E>0?1:-1,f.push(it.x,it.y,it.z),g.push(bt/x),g.push(1-ct/A),K+=1}}for(let ct=0;ct<A;ct++)for(let xt=0;xt<x;xt++){let bt=m+xt+J*ct,Bt=m+xt+J*(ct+1),nt=m+(xt+1)+J*(ct+1),Tt=m+(xt+1)+J*ct;u.push(bt,Bt,Tt),u.push(Bt,nt,Tt),j+=6}c.addGroup(_,j,F),_+=j,m+=K}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Os=class n extends fn{constructor(t=1,e=32,i=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:r},e=Math.max(3,e);let o=[],l=[],c=[],u=[],d=new k,f=new dt;l.push(0,0,0),c.push(0,0,1),u.push(.5,.5);for(let g=0,m=3;g<=e;g++,m+=3){let _=i+g/e*r;d.x=t*Math.cos(_),d.y=t*Math.sin(_),l.push(d.x,d.y,d.z),c.push(0,0,1),f.x=(l[m]/t+1)/2,f.y=(l[m+1]/t+1)/2,u.push(f.x,f.y)}for(let g=1;g<=e;g++)o.push(g,g+1,0);this.setIndex(o),this.setAttribute("position",new Se(l,3)),this.setAttribute("normal",new Se(c,3)),this.setAttribute("uv",new Se(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},ri=class n extends fn{constructor(t=1,e=1,i=1,r=32,o=1,l=!1,c=0,u=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:r,heightSegments:o,openEnded:l,thetaStart:c,thetaLength:u};let d=this;r=Math.floor(r),o=Math.floor(o);let f=[],g=[],m=[],_=[],M=0,w=[],v=i/2,y=0;b(),l===!1&&(t>0&&C(!0),e>0&&C(!1)),this.setIndex(f),this.setAttribute("position",new Se(g,3)),this.setAttribute("normal",new Se(m,3)),this.setAttribute("uv",new Se(_,2));function b(){let T=new k,N=new k,E=0,x=(e-t)/i;for(let A=0;A<=o;A++){let F=[],D=A/o,H=D*(e-t)+t;for(let G=0;G<=r;G++){let W=G/r,Z=W*u+c,J=Math.sin(Z),Y=Math.cos(Z);N.x=H*J,N.y=-D*i+v,N.z=H*Y,g.push(N.x,N.y,N.z),T.set(J,x,Y).normalize(),m.push(T.x,T.y,T.z),_.push(W,1-D),F.push(M++)}w.push(F)}for(let A=0;A<r;A++)for(let F=0;F<o;F++){let D=w[F][A],H=w[F+1][A],G=w[F+1][A+1],W=w[F][A+1];(t>0||F!==0)&&(f.push(D,H,W),E+=3),(e>0||F!==o-1)&&(f.push(H,G,W),E+=3)}d.addGroup(y,E,0),y+=E}function C(T){let N=M,E=new dt,x=new k,A=0,F=T===!0?t:e,D=T===!0?1:-1;for(let G=1;G<=r;G++)g.push(0,v*D,0),m.push(0,D,0),_.push(.5,.5),M++;let H=M;for(let G=0;G<=r;G++){let Z=G/r*u+c,J=Math.cos(Z),Y=Math.sin(Z);x.x=F*Y,x.y=v*D,x.z=F*J,g.push(x.x,x.y,x.z),m.push(0,D,0),E.x=J*.5+.5,E.y=Y*.5*D+.5,_.push(E.x,E.y),M++}for(let G=0;G<r;G++){let W=N+G,Z=H+G;T===!0?f.push(Z,Z+1,W):f.push(Z+1,Z,W),A+=3}d.addGroup(y,A,T===!0?1:2),y+=A}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Zo=class n extends ri{constructor(t=1,e=1,i=32,r=1,o=!1,l=0,c=Math.PI*2){super(0,t,e,i,r,o,l,c),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:l,thetaLength:c}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Bh=class n extends fn{constructor(t=[],e=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:r};let o=[],l=[];c(r),d(i),f(),this.setAttribute("position",new Se(o,3)),this.setAttribute("normal",new Se(o.slice(),3)),this.setAttribute("uv",new Se(l,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function c(b){let C=new k,T=new k,N=new k;for(let E=0;E<e.length;E+=3)_(e[E+0],C),_(e[E+1],T),_(e[E+2],N),u(C,T,N,b)}function u(b,C,T,N){let E=N+1,x=[];for(let A=0;A<=E;A++){x[A]=[];let F=b.clone().lerp(T,A/E),D=C.clone().lerp(T,A/E),H=E-A;for(let G=0;G<=H;G++)G===0&&A===E?x[A][G]=F:x[A][G]=F.clone().lerp(D,G/H)}for(let A=0;A<E;A++)for(let F=0;F<2*(E-A)-1;F++){let D=Math.floor(F/2);F%2===0?(m(x[A][D+1]),m(x[A+1][D]),m(x[A][D])):(m(x[A][D+1]),m(x[A+1][D+1]),m(x[A+1][D]))}}function d(b){let C=new k;for(let T=0;T<o.length;T+=3)C.x=o[T+0],C.y=o[T+1],C.z=o[T+2],C.normalize().multiplyScalar(b),o[T+0]=C.x,o[T+1]=C.y,o[T+2]=C.z}function f(){let b=new k;for(let C=0;C<o.length;C+=3){b.x=o[C+0],b.y=o[C+1],b.z=o[C+2];let T=v(b)/2/Math.PI+.5,N=y(b)/Math.PI+.5;l.push(T,1-N)}M(),g()}function g(){for(let b=0;b<l.length;b+=6){let C=l[b+0],T=l[b+2],N=l[b+4],E=Math.max(C,T,N),x=Math.min(C,T,N);E>.9&&x<.1&&(C<.2&&(l[b+0]+=1),T<.2&&(l[b+2]+=1),N<.2&&(l[b+4]+=1))}}function m(b){o.push(b.x,b.y,b.z)}function _(b,C){let T=b*3;C.x=t[T+0],C.y=t[T+1],C.z=t[T+2]}function M(){let b=new k,C=new k,T=new k,N=new k,E=new dt,x=new dt,A=new dt;for(let F=0,D=0;F<o.length;F+=9,D+=6){b.set(o[F+0],o[F+1],o[F+2]),C.set(o[F+3],o[F+4],o[F+5]),T.set(o[F+6],o[F+7],o[F+8]),E.set(l[D+0],l[D+1]),x.set(l[D+2],l[D+3]),A.set(l[D+4],l[D+5]),N.copy(b).add(C).add(T).divideScalar(3);let H=v(N);w(E,D+0,b,H),w(x,D+2,C,H),w(A,D+4,T,H)}}function w(b,C,T,N){N<0&&b.x===1&&(l[C]=b.x-1),T.x===0&&T.z===0&&(l[C]=N/2/Math.PI+.5)}function v(b){return Math.atan2(b.z,-b.x)}function y(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.detail)}},mi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ae("Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,r=this.getPoint(0),o=0;e.push(0);for(let l=1;l<=t;l++)i=this.getPoint(l/t),o+=i.distanceTo(r),e.push(o),r=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),r=0,o=i.length,l;e?l=e:l=t*i[o-1];let c=0,u=o-1,d;for(;c<=u;)if(r=Math.floor(c+(u-c)/2),d=i[r]-l,d<0)c=r+1;else if(d>0)u=r-1;else{u=r;break}if(r=u,i[r]===l)return r/(o-1);let f=i[r],m=i[r+1]-f,_=(l-f)/m;return(r+_)/(o-1)}getTangent(t,e){let r=t-1e-4,o=t+1e-4;r<0&&(r=0),o>1&&(o=1);let l=this.getPoint(r),c=this.getPoint(o),u=e||(l.isVector2?new dt:new k);return u.copy(c).sub(l).normalize(),u}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new k,r=[],o=[],l=[],c=new k,u=new Pe;for(let _=0;_<=t;_++){let M=_/t;r[_]=this.getTangentAt(M,new k)}o[0]=new k,l[0]=new k;let d=Number.MAX_VALUE,f=Math.abs(r[0].x),g=Math.abs(r[0].y),m=Math.abs(r[0].z);f<=d&&(d=f,i.set(1,0,0)),g<=d&&(d=g,i.set(0,1,0)),m<=d&&i.set(0,0,1),c.crossVectors(r[0],i).normalize(),o[0].crossVectors(r[0],c),l[0].crossVectors(r[0],o[0]);for(let _=1;_<=t;_++){if(o[_]=o[_-1].clone(),l[_]=l[_-1].clone(),c.crossVectors(r[_-1],r[_]),c.length()>Number.EPSILON){c.normalize();let M=Math.acos(Me(r[_-1].dot(r[_]),-1,1));o[_].applyMatrix4(u.makeRotationAxis(c,M))}l[_].crossVectors(r[_],o[_])}if(e===!0){let _=Math.acos(Me(o[0].dot(o[t]),-1,1));_/=t,r[0].dot(c.crossVectors(o[0],o[t]))>0&&(_=-_);for(let M=1;M<=t;M++)o[M].applyMatrix4(u.makeRotationAxis(r[M],_*M)),l[M].crossVectors(r[M],o[M])}return{tangents:r,normals:o,binormals:l}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},qo=class extends mi{constructor(t=0,e=0,i=1,r=1,o=0,l=Math.PI*2,c=!1,u=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=r,this.aStartAngle=o,this.aEndAngle=l,this.aClockwise=c,this.aRotation=u}getPoint(t,e=new dt){let i=e,r=Math.PI*2,o=this.aEndAngle-this.aStartAngle,l=Math.abs(o)<Number.EPSILON;for(;o<0;)o+=r;for(;o>r;)o-=r;o<Number.EPSILON&&(l?o=0:o=r),this.aClockwise===!0&&!l&&(o===r?o=-r:o=o-r);let c=this.aStartAngle+t*o,u=this.aX+this.xRadius*Math.cos(c),d=this.aY+this.yRadius*Math.sin(c);if(this.aRotation!==0){let f=Math.cos(this.aRotation),g=Math.sin(this.aRotation),m=u-this.aX,_=d-this.aY;u=m*f-_*g+this.aX,d=m*g+_*f+this.aY}return i.set(u,d)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},zh=class extends qo{constructor(t,e,i,r,o,l){super(t,e,i,i,r,o,l),this.isArcCurve=!0,this.type="ArcCurve"}};Yg=new k,$g=new k,Ef=new dp,Af=new dp,Cf=new dp,kh=class extends mi{constructor(t=[],e=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=r}getPoint(t,e=new k){let i=e,r=this.points,o=r.length,l=(o-(this.closed?0:1))*t,c=Math.floor(l),u=l-c;this.closed?c+=c>0?0:(Math.floor(Math.abs(c)/o)+1)*o:u===0&&c===o-1&&(c=o-2,u=1);let d,f;this.closed||c>0?d=r[(c-1)%o]:($g.subVectors(r[0],r[1]).add(r[0]),d=$g);let g=r[c%o],m=r[(c+1)%o];if(this.closed||c+2<o?f=r[(c+2)%o]:(Yg.subVectors(r[o-1],r[o-2]).add(r[o-1]),f=Yg),this.curveType==="centripetal"||this.curveType==="chordal"){let _=this.curveType==="chordal"?.5:.25,M=Math.pow(d.distanceToSquared(g),_),w=Math.pow(g.distanceToSquared(m),_),v=Math.pow(m.distanceToSquared(f),_);w<1e-4&&(w=1),M<1e-4&&(M=w),v<1e-4&&(v=w),Ef.initNonuniformCatmullRom(d.x,g.x,m.x,f.x,M,w,v),Af.initNonuniformCatmullRom(d.y,g.y,m.y,f.y,M,w,v),Cf.initNonuniformCatmullRom(d.z,g.z,m.z,f.z,M,w,v)}else this.curveType==="catmullrom"&&(Ef.initCatmullRom(d.x,g.x,m.x,f.x,this.tension),Af.initCatmullRom(d.y,g.y,m.y,f.y,this.tension),Cf.initCatmullRom(d.z,g.z,m.z,f.z,this.tension));return i.set(Ef.calc(u),Af.calc(u),Cf.calc(u)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let r=t.points[e];this.points.push(r.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let r=this.points[e];t.points.push(r.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let r=t.points[e];this.points.push(new k().fromArray(r))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};gl=class extends mi{constructor(t=new dt,e=new dt,i=new dt,r=new dt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=r}getPoint(t,e=new dt){let i=e,r=this.v0,o=this.v1,l=this.v2,c=this.v3;return i.set(tl(t,r.x,o.x,l.x,c.x),tl(t,r.y,o.y,l.y,c.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Gh=class extends mi{constructor(t=new k,e=new k,i=new k,r=new k){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=r}getPoint(t,e=new k){let i=e,r=this.v0,o=this.v1,l=this.v2,c=this.v3;return i.set(tl(t,r.x,o.x,l.x,c.x),tl(t,r.y,o.y,l.y,c.y),tl(t,r.z,o.z,l.z,c.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},_l=class extends mi{constructor(t=new dt,e=new dt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new dt){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new dt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Vh=class extends mi{constructor(t=new k,e=new k){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new k){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new k){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},vl=class extends mi{constructor(t=new dt,e=new dt,i=new dt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new dt){let i=e,r=this.v0,o=this.v1,l=this.v2;return i.set(Qa(t,r.x,o.x,l.x),Qa(t,r.y,o.y,l.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Hh=class extends mi{constructor(t=new k,e=new k,i=new k){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new k){let i=e,r=this.v0,o=this.v1,l=this.v2;return i.set(Qa(t,r.x,o.x,l.x),Qa(t,r.y,o.y,l.y),Qa(t,r.z,o.z,l.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},xl=class extends mi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new dt){let i=e,r=this.points,o=(r.length-1)*t,l=Math.floor(o),c=o-l,u=r[l===0?l:l-1],d=r[l],f=r[l>r.length-2?r.length-1:l+1],g=r[l>r.length-3?r.length-1:l+2];return i.set(Jg(c,u.x,d.x,f.x,g.x),Jg(c,u.y,d.y,f.y,g.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let r=t.points[e];this.points.push(r.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let r=this.points[e];t.points.push(r.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let r=t.points[e];this.points.push(new dt().fromArray(r))}return this}},Of=Object.freeze({__proto__:null,ArcCurve:zh,CatmullRomCurve3:kh,CubicBezierCurve:gl,CubicBezierCurve3:Gh,EllipseCurve:qo,LineCurve:_l,LineCurve3:Vh,QuadraticBezierCurve:vl,QuadraticBezierCurve3:Hh,SplineCurve:xl}),Wh=class extends mi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Of[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),r=this.getCurveLengths(),o=0;for(;o<r.length;){if(r[o]>=i){let l=r[o]-i,c=this.curves[o],u=c.getLength(),d=u===0?0:1-l/u;return c.getPointAt(d,e)}o++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,r=this.curves.length;i<r;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let r=0,o=this.curves;r<o.length;r++){let l=o[r],c=l.isEllipseCurve?t*2:l.isLineCurve||l.isLineCurve3?1:l.isSplineCurve?t*l.points.length:t,u=l.getPoints(c);for(let d=0;d<u.length;d++){let f=u[d];i&&i.equals(f)||(e.push(f),i=f)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let r=t.curves[e];this.curves.push(r.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let r=this.curves[e];t.curves.push(r.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let r=t.curves[e];this.curves.push(new Of[r.type]().fromJSON(r))}return this.cacheLengths=null,this}},yl=class extends Wh{constructor(t){super(),this.type="Path",this.currentPoint=new dt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new _l(this.currentPoint.clone(),new dt(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,r){let o=new vl(this.currentPoint.clone(),new dt(t,e),new dt(i,r));return this.curves.push(o),this.currentPoint.set(i,r),this}bezierCurveTo(t,e,i,r,o,l){let c=new gl(this.currentPoint.clone(),new dt(t,e),new dt(i,r),new dt(o,l));return this.curves.push(c),this.currentPoint.set(o,l),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new xl(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,r,o,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absarc(t+c,e+u,i,r,o,l),this}absarc(t,e,i,r,o,l){return this.absellipse(t,e,i,i,r,o,l),this}ellipse(t,e,i,r,o,l,c,u){let d=this.currentPoint.x,f=this.currentPoint.y;return this.absellipse(t+d,e+f,i,r,o,l,c,u),this}absellipse(t,e,i,r,o,l,c,u){let d=new qo(t,e,i,r,o,l,c,u);if(this.curves.length>0){let g=d.getPoint(0);g.equals(this.currentPoint)||this.lineTo(g.x,g.y)}this.curves.push(d);let f=d.getPoint(1);return this.currentPoint.copy(f),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},rs=class extends yl{constructor(t){super(t),this.uuid=zs(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,r=this.holes.length;i<r;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let r=t.holes[e];this.holes.push(r.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let r=this.holes[e];t.holes.push(r.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let r=t.holes[e];this.holes.push(new yl().fromJSON(r))}return this}};Bf=class{static triangulate(t,e,i=2){return g1(t,e,i)}},ts=class n{static area(t){let e=t.length,i=0;for(let r=e-1,o=0;o<e;r=o++)i+=t[r].x*t[o].y-t[o].x*t[r].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],r=[],o=[];jg(t),Qg(i,t);let l=t.length;e.forEach(jg);for(let u=0;u<e.length;u++)r.push(l),l+=e[u].length,Qg(i,e[u]);let c=Bf.triangulate(i,r);for(let u=0;u<c.length;u+=3)o.push(c.slice(u,u+3));return o}};kr=class n extends fn{constructor(t=new rs([new dt(.5,.5),new dt(-.5,.5),new dt(-.5,-.5),new dt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,r=[],o=[];for(let c=0,u=t.length;c<u;c++){let d=t[c];l(d)}this.setAttribute("position",new Se(r,3)),this.setAttribute("uv",new Se(o,2)),this.computeVertexNormals();function l(c){let u=[],d=e.curveSegments!==void 0?e.curveSegments:12,f=e.steps!==void 0?e.steps:1,g=e.depth!==void 0?e.depth:1,m=e.bevelEnabled!==void 0?e.bevelEnabled:!0,_=e.bevelThickness!==void 0?e.bevelThickness:.2,M=e.bevelSize!==void 0?e.bevelSize:_-.1,w=e.bevelOffset!==void 0?e.bevelOffset:0,v=e.bevelSegments!==void 0?e.bevelSegments:3,y=e.extrudePath,b=e.UVGenerator!==void 0?e.UVGenerator:N1,C,T=!1,N,E,x,A;if(y){C=y.getSpacedPoints(f),T=!0,m=!1;let ft=y.isCatmullRomCurve3?y.closed:!1;N=y.computeFrenetFrames(f,ft),E=new k,x=new k,A=new k}m||(v=0,_=0,M=0,w=0);let F=c.extractPoints(d),D=F.shape,H=F.holes;!ts.isClockWise(D)&&(D=D.reverse());for(let ft=0,Et=H.length;ft<Et;ft++){let Mt=H[ft];ts.isClockWise(Mt)&&(H[ft]=Mt.reverse())}function W(ft){let Mt=10000000000000001e-36,Zt=ft[0];for(let Lt=1;Lt<=ft.length;Lt++){let ce=Lt%ft.length,Yt=ft[ce],_e=Yt.x-Zt.x,we=Yt.y-Zt.y,De=_e*_e+we*we,X=Math.max(Math.abs(Yt.x),Math.abs(Yt.y),Math.abs(Zt.x),Math.abs(Zt.y)),on=Mt*X*X;if(De<=on){ft.splice(ce,1),Lt--;continue}Zt=Yt}}W(D),H.forEach(W);let Z=H.length,J=D;for(let ft=0;ft<Z;ft++){let Et=H[ft];D=D.concat(Et)}function Y(ft,Et,Mt){return Et||ne("ExtrudeGeometry: vec does not exist"),ft.clone().addScaledVector(Et,Mt)}let K=D.length;function j(ft,Et,Mt){let Zt,Lt,ce,Yt=ft.x-Et.x,_e=ft.y-Et.y,we=Mt.x-ft.x,De=Mt.y-ft.y,X=Yt*Yt+_e*_e,on=Yt*De-_e*we;if(Math.abs(on)>Number.EPSILON){let ve=Math.sqrt(X),ke=Math.sqrt(we*we+De*De),At=Et.x-_e/ve,Je=Et.y+Yt/ve,Qt=Mt.x-De/ke,oe=Mt.y+we/ke,U=((Qt-At)*De-(oe-Je)*we)/(Yt*De-_e*we);Zt=At+Yt*U-ft.x,Lt=Je+_e*U-ft.y;let P=Zt*Zt+Lt*Lt;if(P<=2)return new dt(Zt,Lt);ce=Math.sqrt(P/2)}else{let ve=!1;Yt>Number.EPSILON?we>Number.EPSILON&&(ve=!0):Yt<-Number.EPSILON?we<-Number.EPSILON&&(ve=!0):Math.sign(_e)===Math.sign(De)&&(ve=!0),ve?(Zt=-_e,Lt=Yt,ce=Math.sqrt(X)):(Zt=Yt,Lt=_e,ce=Math.sqrt(X/2))}return new dt(Zt/ce,Lt/ce)}let it=[];for(let ft=0,Et=J.length,Mt=Et-1,Zt=ft+1;ft<Et;ft++,Mt++,Zt++)Mt===Et&&(Mt=0),Zt===Et&&(Zt=0),it[ft]=j(J[ft],J[Mt],J[Zt]);let ct=[],xt,bt=it.concat();for(let ft=0,Et=Z;ft<Et;ft++){let Mt=H[ft];xt=[];for(let Zt=0,Lt=Mt.length,ce=Lt-1,Yt=Zt+1;Zt<Lt;Zt++,ce++,Yt++)ce===Lt&&(ce=0),Yt===Lt&&(Yt=0),xt[Zt]=j(Mt[Zt],Mt[ce],Mt[Yt]);ct.push(xt),bt=bt.concat(xt)}let Bt;if(v===0)Bt=ts.triangulateShape(J,H);else{let ft=[],Et=[];for(let Mt=0;Mt<v;Mt++){let Zt=Mt/v,Lt=_*Math.cos(Zt*Math.PI/2),ce=M*Math.sin(Zt*Math.PI/2)+w;for(let Yt=0,_e=J.length;Yt<_e;Yt++){let we=Y(J[Yt],it[Yt],ce);Jt(we.x,we.y,-Lt),Zt===0&&ft.push(we)}for(let Yt=0,_e=Z;Yt<_e;Yt++){let we=H[Yt];xt=ct[Yt];let De=[];for(let X=0,on=we.length;X<on;X++){let ve=Y(we[X],xt[X],ce);Jt(ve.x,ve.y,-Lt),Zt===0&&De.push(ve)}Zt===0&&Et.push(De)}}Bt=ts.triangulateShape(ft,Et)}let nt=Bt.length,Tt=M+w;for(let ft=0;ft<K;ft++){let Et=m?Y(D[ft],bt[ft],Tt):D[ft];T?(x.copy(N.normals[0]).multiplyScalar(Et.x),E.copy(N.binormals[0]).multiplyScalar(Et.y),A.copy(C[0]).add(x).add(E),Jt(A.x,A.y,A.z)):Jt(Et.x,Et.y,0)}for(let ft=1;ft<=f;ft++)for(let Et=0;Et<K;Et++){let Mt=m?Y(D[Et],bt[Et],Tt):D[Et];T?(x.copy(N.normals[ft]).multiplyScalar(Mt.x),E.copy(N.binormals[ft]).multiplyScalar(Mt.y),A.copy(C[ft]).add(x).add(E),Jt(A.x,A.y,A.z)):Jt(Mt.x,Mt.y,g/f*ft)}for(let ft=v-1;ft>=0;ft--){let Et=ft/v,Mt=_*Math.cos(Et*Math.PI/2),Zt=M*Math.sin(Et*Math.PI/2)+w;for(let Lt=0,ce=J.length;Lt<ce;Lt++){let Yt=Y(J[Lt],it[Lt],Zt);Jt(Yt.x,Yt.y,g+Mt)}for(let Lt=0,ce=H.length;Lt<ce;Lt++){let Yt=H[Lt];xt=ct[Lt];for(let _e=0,we=Yt.length;_e<we;_e++){let De=Y(Yt[_e],xt[_e],Zt);T?Jt(De.x,De.y+C[f-1].y,C[f-1].x+Mt):Jt(De.x,De.y,g+Mt)}}}zt(),Kt();function zt(){let ft=r.length/3;if(m){let Et=0,Mt=K*Et;for(let Zt=0;Zt<nt;Zt++){let Lt=Bt[Zt];ze(Lt[2]+Mt,Lt[1]+Mt,Lt[0]+Mt)}Et=f+v*2,Mt=K*Et;for(let Zt=0;Zt<nt;Zt++){let Lt=Bt[Zt];ze(Lt[0]+Mt,Lt[1]+Mt,Lt[2]+Mt)}}else{for(let Et=0;Et<nt;Et++){let Mt=Bt[Et];ze(Mt[2],Mt[1],Mt[0])}for(let Et=0;Et<nt;Et++){let Mt=Bt[Et];ze(Mt[0]+K*f,Mt[1]+K*f,Mt[2]+K*f)}}i.addGroup(ft,r.length/3-ft,0)}function Kt(){let ft=r.length/3,Et=0;Dt(J,Et),Et+=J.length;for(let Mt=0,Zt=H.length;Mt<Zt;Mt++){let Lt=H[Mt];Dt(Lt,Et),Et+=Lt.length}i.addGroup(ft,r.length/3-ft,1)}function Dt(ft,Et){let Mt=ft.length;for(;--Mt>=0;){let Zt=Mt,Lt=Mt-1;Lt<0&&(Lt=ft.length-1);for(let ce=0,Yt=f+v*2;ce<Yt;ce++){let _e=K*ce,we=K*(ce+1),De=Et+Zt+_e,X=Et+Lt+_e,on=Et+Lt+we,ve=Et+Zt+we;jt(De,X,on,ve)}}}function Jt(ft,Et,Mt){u.push(ft),u.push(Et),u.push(Mt)}function ze(ft,Et,Mt){ge(ft),ge(Et),ge(Mt);let Zt=r.length/3,Lt=b.generateTopUV(i,r,Zt-3,Zt-2,Zt-1);Ae(Lt[0]),Ae(Lt[1]),Ae(Lt[2])}function jt(ft,Et,Mt,Zt){ge(ft),ge(Et),ge(Zt),ge(Et),ge(Mt),ge(Zt);let Lt=r.length/3,ce=b.generateSideWallUV(i,r,Lt-6,Lt-3,Lt-2,Lt-1);Ae(ce[0]),Ae(ce[1]),Ae(ce[3]),Ae(ce[1]),Ae(ce[2]),Ae(ce[3])}function ge(ft){r.push(u[ft*3+0]),r.push(u[ft*3+1]),r.push(u[ft*3+2])}function Ae(ft){o.push(ft.x),o.push(ft.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return D1(e,i,t)}static fromJSON(t,e){let i=[];for(let o=0,l=t.shapes.length;o<l;o++){let c=e[t.shapes[o]];i.push(c)}let r=t.options.extrudePath;return r!==void 0&&(t.options.extrudePath=new Of[r.type]().fromJSON(r)),new n(i,t.options)}},N1={generateTopUV:function(n,t,e,i,r){let o=t[e*3],l=t[e*3+1],c=t[i*3],u=t[i*3+1],d=t[r*3],f=t[r*3+1];return[new dt(o,l),new dt(c,u),new dt(d,f)]},generateSideWallUV:function(n,t,e,i,r,o){let l=t[e*3],c=t[e*3+1],u=t[e*3+2],d=t[i*3],f=t[i*3+1],g=t[i*3+2],m=t[r*3],_=t[r*3+1],M=t[r*3+2],w=t[o*3],v=t[o*3+1],y=t[o*3+2];return Math.abs(c-f)<Math.abs(l-d)?[new dt(l,1-u),new dt(d,1-g),new dt(m,1-M),new dt(w,1-y)]:[new dt(c,1-u),new dt(f,1-g),new dt(_,1-M),new dt(v,1-y)]}};$o=class n extends Bh{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,r=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],o=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,o,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}},Cn=class n extends fn{constructor(t=1,e=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:r};let o=t/2,l=e/2,c=Math.floor(i),u=Math.floor(r),d=c+1,f=u+1,g=t/c,m=e/u,_=[],M=[],w=[],v=[];for(let y=0;y<f;y++){let b=y*m-l;for(let C=0;C<d;C++){let T=C*g-o;M.push(T,-b,0),w.push(0,0,1),v.push(C/c),v.push(1-y/u)}}for(let y=0;y<u;y++)for(let b=0;b<c;b++){let C=b+d*y,T=b+d*(y+1),N=b+1+d*(y+1),E=b+1+d*y;_.push(C,T,E),_.push(T,N,E)}this.setIndex(_),this.setAttribute("position",new Se(M,3)),this.setAttribute("normal",new Se(w,3)),this.setAttribute("uv",new Se(v,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},Gr=class n extends fn{constructor(t=.5,e=1,i=32,r=1,o=0,l=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:r,thetaStart:o,thetaLength:l},i=Math.max(3,i),r=Math.max(1,r);let c=[],u=[],d=[],f=[],g=t,m=(e-t)/r,_=new k,M=new dt;for(let w=0;w<=r;w++){for(let v=0;v<=i;v++){let y=o+v/i*l;_.x=g*Math.cos(y),_.y=g*Math.sin(y),u.push(_.x,_.y,_.z),d.push(0,0,1),M.x=(_.x/e+1)/2,M.y=(_.y/e+1)/2,f.push(M.x,M.y)}g+=m}for(let w=0;w<r;w++){let v=w*(i+1);for(let y=0;y<i;y++){let b=y+v,C=b,T=b+i+1,N=b+i+2,E=b+1;c.push(C,T,E),c.push(T,N,E)}}this.setIndex(c),this.setAttribute("position",new Se(u,3)),this.setAttribute("normal",new Se(d,3)),this.setAttribute("uv",new Se(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},Jo=class n extends fn{constructor(t=new rs([new dt(0,.5),new dt(-.5,-.5),new dt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let i=[],r=[],o=[],l=[],c=0,u=0;if(Array.isArray(t)===!1)d(t);else for(let f=0;f<t.length;f++)d(t[f]),this.addGroup(c,u,f),c+=u,u=0;this.setIndex(i),this.setAttribute("position",new Se(r,3)),this.setAttribute("normal",new Se(o,3)),this.setAttribute("uv",new Se(l,2));function d(f){let g=r.length/3,m=f.extractPoints(e),_=m.shape,M=m.holes;ts.isClockWise(_)===!1&&(_=_.reverse());for(let v=0,y=M.length;v<y;v++){let b=M[v];ts.isClockWise(b)===!0&&(M[v]=b.reverse())}let w=ts.triangulateShape(_,M);for(let v=0,y=M.length;v<y;v++){let b=M[v];_=_.concat(b)}for(let v=0,y=_.length;v<y;v++){let b=_[v];r.push(b.x,b.y,0),o.push(0,0,1),l.push(b.x,b.y)}for(let v=0,y=w.length;v<y;v++){let b=w[v],C=b[0]+g,T=b[1]+g,N=b[2]+g;i.push(C,T,N),u+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return O1(e,t)}static fromJSON(t,e){let i=[];for(let r=0,o=t.shapes.length;r<o;r++){let l=e[t.shapes[r]];i.push(l)}return new n(i,t.curveSegments)}};Nn=class n extends fn{constructor(t=1,e=32,i=16,r=0,o=Math.PI*2,l=0,c=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:r,phiLength:o,thetaStart:l,thetaLength:c},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let u=Math.min(l+c,Math.PI),d=0,f=[],g=new k,m=new k,_=[],M=[],w=[],v=[];for(let y=0;y<=i;y++){let b=[],C=y/i,T=l+C*c,N=t*Math.cos(T),E=Math.sqrt(t*t-N*N),x=0;y===0&&l===0?x=.5/e:y===i&&u===Math.PI&&(x=-.5/e);for(let A=0;A<=e;A++){let F=A/e,D=r+F*o;g.x=-E*Math.cos(D),g.y=N,g.z=E*Math.sin(D),M.push(g.x,g.y,g.z),m.copy(g).normalize(),w.push(m.x,m.y,m.z),v.push(F+x,1-C),b.push(d++)}f.push(b)}for(let y=0;y<i;y++)for(let b=0;b<e;b++){let C=f[y][b+1],T=f[y][b],N=f[y+1][b],E=f[y+1][b+1];(y!==0||l>0)&&_.push(C,T,E),(y!==i-1||u<Math.PI)&&_.push(T,N,E)}this.setIndex(_),this.setAttribute("position",new Se(M,3)),this.setAttribute("normal",new Se(w,3)),this.setAttribute("uv",new Se(v,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},Ko=class n extends fn{constructor(t=1,e=.4,i=12,r=48,o=Math.PI*2,l=0,c=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:r,arc:o,thetaStart:l,thetaLength:c},i=Math.floor(i),r=Math.floor(r);let u=[],d=[],f=[],g=[],m=new k,_=new k,M=new k;for(let w=0;w<=i;w++){let v=l+w/i*c;for(let y=0;y<=r;y++){let b=y/r*o;_.x=(t+e*Math.cos(v))*Math.cos(b),_.y=(t+e*Math.cos(v))*Math.sin(b),_.z=e*Math.sin(v),d.push(_.x,_.y,_.z),m.x=t*Math.cos(b),m.y=t*Math.sin(b),M.subVectors(_,m).normalize(),f.push(M.x,M.y,M.z),g.push(y/r),g.push(w/i)}}for(let w=1;w<=i;w++)for(let v=1;v<=r;v++){let y=(r+1)*w+v-1,b=(r+1)*(w-1)+v-1,C=(r+1)*(w-1)+v,T=(r+1)*w+v;u.push(y,b,T),u.push(b,C,T)}this.setIndex(u),this.setAttribute("position",new Se(d,3)),this.setAttribute("normal",new Se(f,3)),this.setAttribute("uv",new Se(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};Hi={clone:Jr,merge:kn},F1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,B1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,sn=class extends ss{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=F1,this.fragmentShader=B1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Jr(t.uniforms),this.uniformsGroups=U1(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let r in this.uniforms){let l=this.uniforms[r].value;l&&l.isTexture?e.uniforms[r]={type:"t",value:l.toJSON(t).uuid}:l&&l.isColor?e.uniforms[r]={type:"c",value:l.getHex()}:l&&l.isVector2?e.uniforms[r]={type:"v2",value:l.toArray()}:l&&l.isVector3?e.uniforms[r]={type:"v3",value:l.toArray()}:l&&l.isVector4?e.uniforms[r]={type:"v4",value:l.toArray()}:l&&l.isMatrix3?e.uniforms[r]={type:"m3",value:l.toArray()}:l&&l.isMatrix4?e.uniforms[r]={type:"m4",value:l.toArray()}:e.uniforms[r]={value:l}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let r=t.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=e[r.value]||null;break;case"c":this.uniforms[i].value=new $t().setHex(r.value);break;case"v2":this.uniforms[i].value=new dt().fromArray(r.value);break;case"v3":this.uniforms[i].value=new k().fromArray(r.value);break;case"v4":this.uniforms[i].value=new Ve().fromArray(r.value);break;case"m3":this.uniforms[i].value=new ue().fromArray(r.value);break;case"m4":this.uniforms[i].value=new Pe().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},jo=class extends sn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Kn=class extends ss{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new $t(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new $t(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Vu,this.normalScale=new dt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ki,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},wl=class extends Kn{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new dt(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new $t(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new $t(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new $t(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get reflectivity(){return Me(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(t){this.ior=(1+.4*t)/(1-.4*t)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return Pi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){Pi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}},Xh=class extends ss{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=N_,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Zh=class extends ss{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};ir=class{constructor(t,e,i,r){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,r=e[i],o=e[i-1];n:{t:{let l;e:{i:if(!(t<r)){for(let c=i+2;;){if(r===void 0){if(t<o)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===c)break;if(o=r,r=e[++i],t<r)break t}l=e.length;break e}if(!(t>=o)){let c=e[1];t<c&&(i=2,o=c);for(let u=i-2;;){if(o===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===u)break;if(r=o,o=e[--i-1],t>=o)break t}l=i,i=0;break e}break n}for(;i<l;){let c=i+l>>>1;t<e[c]?l=c:i=c+1}if(r=e[i],o=e[i-1],o===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,o,r)}return this.interpolate_(i,o,t,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,r=this.valueSize,o=t*r;for(let l=0;l!==r;++l)e[l]=i[o+l];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},qh=class extends ir{constructor(t,e,i,r){super(t,e,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:If,endingEnd:If}}intervalChanged_(t,e,i){let r=this.parameterPositions,o=t-2,l=t+1,c=r[o],u=r[l];if(c===void 0)switch(this.getSettings_().endingStart){case Lf:o=t,c=2*e-i;break;case Nf:o=r.length-2,c=e+r[o]-r[o+1];break;default:o=t,c=i}if(u===void 0)switch(this.getSettings_().endingEnd){case Lf:l=t,u=2*i-e;break;case Nf:l=1,u=i+r[1]-r[0];break;default:l=t-1,u=e}let d=(i-e)*.5,f=this.valueSize;this._weightPrev=d/(e-c),this._weightNext=d/(u-i),this._offsetPrev=o*f,this._offsetNext=l*f}interpolate_(t,e,i,r){let o=this.resultBuffer,l=this.sampleValues,c=this.valueSize,u=t*c,d=u-c,f=this._offsetPrev,g=this._offsetNext,m=this._weightPrev,_=this._weightNext,M=(i-e)/(r-e),w=M*M,v=w*M,y=-m*v+2*m*w-m*M,b=(1+m)*v+(-1.5-2*m)*w+(-.5+m)*M+1,C=(-1-_)*v+(1.5+_)*w+.5*M,T=_*v-_*w;for(let N=0;N!==c;++N)o[N]=y*l[f+N]+b*l[d+N]+C*l[u+N]+T*l[g+N];return o}},Yh=class extends ir{constructor(t,e,i,r){super(t,e,i,r)}interpolate_(t,e,i,r){let o=this.resultBuffer,l=this.sampleValues,c=this.valueSize,u=t*c,d=u-c,f=(i-e)/(r-e),g=1-f;for(let m=0;m!==c;++m)o[m]=l[d+m]*g+l[u+m]*f;return o}},$h=class extends ir{constructor(t,e,i,r){super(t,e,i,r)}interpolate_(t){return this.copySampleValue_(t-1)}},Jh=class extends ir{interpolate_(t,e,i,r){let o=this.resultBuffer,l=this.sampleValues,c=this.valueSize,u=t*c,d=u-c,f=this.inTangents,g=this.outTangents;if(!f||!g){let M=(i-e)/(r-e),w=1-M;for(let v=0;v!==c;++v)o[v]=l[d+v]*w+l[u+v]*M;return o}let m=c*2,_=t-1;for(let M=0;M!==c;++M){let w=l[d+M],v=l[u+M],y=_*m+M*2,b=g[y],C=g[y+1],T=t*m+M*2,N=f[T],E=f[T+1],x=k1(i,e,b,N,r);o[M]=K_(x,w,C,E,v)}return o}};gi=class{constructor(t,e,i,r){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ro(e,this.TimeBufferType),this.values=Ro(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Ro(t.times,Array),values:Ro(t.values,Array)};let r=t.getInterpolation();r!==t.DefaultInterpolation&&(i.interpolation=r),_h(t.settings)&&(i.settings={inTangents:Ro(t.settings.inTangents,Array),outTangents:Ro(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new $h(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Yh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new qh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Jh(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case el:e=this.InterpolantFactoryMethodDiscrete;break;case Ih:e=this.InterpolantFactoryMethodLinear;break;case Mh:e=this.InterpolantFactoryMethodSmooth;break;case Rf:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return ae("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return el;case this.InterpolantFactoryMethodLinear:return Ih;case this.InterpolantFactoryMethodSmooth:return Mh;case this.InterpolantFactoryMethodBezier:return Rf}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,r=e.length;i!==r;++i)e[i]+=t;_h(this.settings)&&(e_(this.settings.inTangents,t),e_(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,r=e.length;i!==r;++i)e[i]*=t;_h(this.settings)&&(n_(this.settings.inTangents,t),n_(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,r=i.length,o=0,l=r-1;for(;o!==r&&i[o]<t;)++o;for(;l!==-1&&i[l]>e;)--l;if(++l,o!==0||l!==r){o>=l&&(l=Math.max(l,1),o=l-1);let c=this.getValueSize();this.times=i.slice(o,l),this.values=this.values.slice(o*c,l*c)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(ne("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,r=this.values,o=i.length;o===0&&(ne("KeyframeTrack: Track is empty.",this),t=!1);let l=null;for(let c=0;c!==o;c++){let u=i[c];if(typeof u=="number"&&isNaN(u)){ne("KeyframeTrack: Time is not a valid number.",this,c,u),t=!1;break}if(l!==null&&l>u){ne("KeyframeTrack: Out of order keys.",this,c,u,l),t=!1;break}l=u}if(r!==void 0&&Ay(r))for(let c=0,u=r.length;c!==u;++c){let d=r[c];if(isNaN(d)){ne("KeyframeTrack: Value is not a valid number.",this,c,d),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===Mh,o=t.length-1,l=1;for(let c=1;c<o;++c){let u=!1,d=t[c],f=t[c+1];if(d!==f&&(c!==1||d!==t[0]))if(r)u=!0;else{let g=c*i,m=g-i,_=g+i;for(let M=0;M!==i;++M){let w=e[g+M];if(w!==e[m+M]||w!==e[_+M]){u=!0;break}}}if(u){if(c!==l){t[l]=t[c];let g=c*i,m=l*i;for(let _=0;_!==i;++_)e[m+_]=e[g+_]}++l}}if(o>0){t[l]=t[o];for(let c=o*i,u=l*i,d=0;d!==i;++d)e[u+d]=e[c+d];++l}return l!==t.length?(this.times=t.slice(0,l),this.values=e.slice(0,l*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,r=new i(this.name,t,e);return r.createInterpolant=this.createInterpolant,_h(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};gi.prototype.ValueTypeName="";gi.prototype.TimeBufferType=Float32Array;gi.prototype.ValueBufferType=Float32Array;gi.prototype.DefaultInterpolation=Ih;sr=class extends gi{constructor(t,e,i){super(t,e,i)}};sr.prototype.ValueTypeName="bool";sr.prototype.ValueBufferType=Array;sr.prototype.DefaultInterpolation=el;sr.prototype.InterpolantFactoryMethodLinear=void 0;sr.prototype.InterpolantFactoryMethodSmooth=void 0;Kh=class extends gi{constructor(t,e,i,r){super(t,e,i,r)}};Kh.prototype.ValueTypeName="color";jh=class extends gi{constructor(t,e,i,r){super(t,e,i,r)}};jh.prototype.ValueTypeName="number";Qh=class extends ir{constructor(t,e,i,r){super(t,e,i,r)}interpolate_(t,e,i,r){let o=this.resultBuffer,l=this.sampleValues,c=this.valueSize,u=(i-e)/(r-e),d=t*c;for(let f=d+c;d!==f;d+=4)Ri.slerpFlat(o,0,l,d-c,l,d,u);return o}},Tl=class extends gi{constructor(t,e,i,r){super(t,e,i,r)}InterpolantFactoryMethodLinear(t){return new Qh(this.times,this.values,this.getValueSize(),t)}};Tl.prototype.ValueTypeName="quaternion";Tl.prototype.InterpolantFactoryMethodSmooth=void 0;rr=class extends gi{constructor(t,e,i){super(t,e,i)}};rr.prototype.ValueTypeName="string";rr.prototype.ValueBufferType=Array;rr.prototype.DefaultInterpolation=el;rr.prototype.InterpolantFactoryMethodLinear=void 0;rr.prototype.InterpolantFactoryMethodSmooth=void 0;tu=class extends gi{constructor(t,e,i,r){super(t,e,i,r)}};tu.prototype.ValueTypeName="vector";eu=class{constructor(t,e,i){let r=this,o=!1,l=0,c=0,u,d=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(f){c++,o===!1&&r.onStart!==void 0&&r.onStart(f,l,c),o=!0},this.itemEnd=function(f){l++,r.onProgress!==void 0&&r.onProgress(f,l,c),l===c&&(o=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(f){r.onError!==void 0&&r.onError(f)},this.resolveURL=function(f){return f=f.normalize("NFC"),u?u(f):f},this.setURLModifier=function(f){return u=f,this},this.addHandler=function(f,g){return d.push(f,g),this},this.removeHandler=function(f){let g=d.indexOf(f);return g!==-1&&d.splice(g,2),this},this.getHandler=function(f){for(let g=0,m=d.length;g<m;g+=2){let _=d[g],M=d[g+1];if(_.global&&(_.lastIndex=0),_.test(f))return M}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},j_=new eu,nu=class{constructor(t){this.manager=t!==void 0?t:j_,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(r,o){i.load(t,r,e,o)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};nu.DEFAULT_MATERIAL_NAME="__DEFAULT";Qo=class extends Bn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new $t(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},El=class extends Qo{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Bn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new $t(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Pf=new Pe,i_=new k,s_=new k,Al=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new dt(512,512),this.mapType=oi,this.map=null,this.mapPass=null,this.matrix=new Pe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new nr,this._frameExtents=new dt(1,1),this._viewportCount=1,this._viewports=[new Ve(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;i_.setFromMatrixPosition(t.matrixWorld),e.position.copy(i_),s_.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(s_),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,r){Pf.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(Pf,t.coordinateSystem,t.reversedDepth);let o=this._frameExtents,l=r?r.z/o.x:1,c=r?r.w/o.y:1,u=r?r.x/o.x:0,d=r?r.y/o.y:0;t.coordinateSystem===Uo||t.reversedDepth?e.set(.5*l,0,0,.5*l+u,0,.5*c,0,.5*c+d,0,0,1,0,0,0,0,1):e.set(.5*l,0,0,.5*l+u,0,.5*c,0,.5*c+d,0,0,.5,.5,0,0,0,1),e.multiply(Pf)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},vh=new k,xh=new Ri,ji=new k,Cl=class extends Bn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Pe,this.projectionMatrix=new Pe,this.projectionMatrixInverse=new Pe,this.coordinateSystem=Ci,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(vh,xh,ji),ji.x===1&&ji.y===1&&ji.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(vh,xh,ji.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){let r=super.updateWorldMatrix(t,e,i);return this.matrixWorld.decompose(vh,xh,ji),ji.x===1&&ji.y===1&&ji.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(vh,xh,ji.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},er=new k,r_=new dt,o_=new dt,Fn=class extends Cl{constructor(t=50,e=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Bo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ka*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Bo*2*Math.atan(Math.tan(Ka*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){er.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(er.x,er.y).multiplyScalar(-t/er.z),er.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(er.x,er.y).multiplyScalar(-t/er.z)}getViewSize(t,e){return this.getViewBounds(t,r_,o_),e.subVectors(o_,r_)}setViewOffset(t,e,i,r,o,l){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=r,this.view.width=o,this.view.height=l,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Ka*.5*this.fov)/this.zoom,i=2*e,r=this.aspect*i,o=-.5*r,l=this.view;if(this.view!==null&&this.view.enabled){let u=l.fullWidth,d=l.fullHeight;o+=l.offsetX*r/u,e-=l.offsetY*i/d,r*=l.width/u,i*=l.height/d}let c=this.filmOffset;c!==0&&(o+=t*c/this.getFilmWidth()),this.projectionMatrix.makePerspective(o,o+r,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},zf=class extends Al{constructor(){super(new Fn(90,1,.5,500)),this.isPointLightShadow=!0}},Pl=class extends Qo{constructor(t,e,i=0,r=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new zf}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},Vr=class extends Cl{constructor(t=-1,e=1,i=1,r=-1,o=.1,l=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=r,this.near=o,this.far=l,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,r,o,l){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=r,this.view.width=o,this.view.height=l,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,o=i-t,l=i+t,c=r+e,u=r-e;if(this.view!==null&&this.view.enabled){let d=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=d*this.view.offsetX,l=o+d*this.view.width,c-=f*this.view.offsetY,u=c-f*this.view.height}this.projectionMatrix.makeOrthographic(o,l,c,u,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},kf=class extends Al{constructor(){super(new Vr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ta=class extends Qo{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Bn.DEFAULT_UP),this.updateMatrix(),this.target=new Bn,this.shadow=new kf}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}},Io=-90,Lo=1,ea=class extends Bn{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Fn(Io,Lo,t,e);r.layers=this.layers,this.add(r);let o=new Fn(Io,Lo,t,e);o.layers=this.layers,this.add(o);let l=new Fn(Io,Lo,t,e);l.layers=this.layers,this.add(l);let c=new Fn(Io,Lo,t,e);c.layers=this.layers,this.add(c);let u=new Fn(Io,Lo,t,e);u.layers=this.layers,this.add(u);let d=new Fn(Io,Lo,t,e);d.layers=this.layers,this.add(d)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,r,o,l,c,u]=e;for(let d of e)this.remove(d);if(t===Ci)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),l.up.set(0,0,1),l.lookAt(0,-1,0),c.up.set(0,1,0),c.lookAt(0,0,1),u.up.set(0,1,0),u.lookAt(0,0,-1);else if(t===Uo)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),l.up.set(0,0,-1),l.lookAt(0,-1,0),c.up.set(0,-1,0),c.lookAt(0,0,1),u.up.set(0,-1,0),u.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let d of e)this.add(d),d.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[o,l,c,u,d,f]=this.children,g=t.getRenderTarget(),m=t.getActiveCubeFace(),_=t.getActiveMipmapLevel(),M=t.xr.enabled;t.xr.enabled=!1;let w=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let v=!1;t.isWebGLRenderer===!0?v=t.state.buffers.depth.getReversed():v=t.reversedDepthBuffer,t.setRenderTarget(i,0,r),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,1,r),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,2,r),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(i,3,r),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(i,4,r),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,d),i.texture.mipmapsAutoUpdate=w,t.setRenderTarget(i,5,r),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,f),t.setRenderTarget(g,m,_),t.xr.enabled=M,i.texture.needsPMREMUpdate=!0}},iu=class extends Fn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},Hr=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=G1.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};pp="\\[\\]\\.:\\/",V1=new RegExp("["+pp+"]","g"),mp="[^"+pp+"]",H1="[^"+pp.replace("\\.","")+"]",W1=/((?:WC+[\/:])*)/.source.replace("WC",mp),X1=/(WCOD+)?/.source.replace("WCOD",H1),Z1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",mp),q1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",mp),Y1=new RegExp("^"+W1+X1+Z1+q1+"$"),$1=["material","materials","bones","map"],yh=["__proto__","constructor","prototype"],Gf=class{constructor(t,e,i){let r=i||Ke.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,r)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,o=i.length;r!==o;++r)i[r].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Ke=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(V1,"")}static parseTrackName(t){let e=Y1.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let o=i.nodeName.substring(r+1);$1.indexOf(o)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=o)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(o){for(let l=0;l<o.length;l++){let c=o[l];if(c.name===e||c.uuid===e)return c;let u=i(c.children);if(u)return u}return null},r=i(t.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let r=0,o=i.length;r!==o;++r)t[e++]=i[r]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let r=0,o=i.length;r!==o;++r)i[r]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let r=0,o=i.length;r!==o;++r)i[r]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let r=0,o=i.length;r!==o;++r)i[r]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,r=e.propertyName,o=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){ae("PropertyBinding: No target node found for track: "+this.path+".");return}if(yh.includes(i)||yh.includes(e.objectIndex)||yh.includes(r)||yh.includes(o)){ne("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let d=e.objectIndex;switch(i){case"materials":if(!t.material){ne("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){ne("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){ne("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let f=0;f<t.length;f++)if(t[f].name===d){d=f;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){ne("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){ne("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){ne("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(d!==void 0){if(t[d]===void 0){ne("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[d]}}let l=t[r];if(l===void 0){let d=e.nodeName;ne("PropertyBinding: Trying to update property for track: "+d+"."+r+" but it wasn't found.",t);return}let c=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?c=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(c=this.Versioning.MatrixWorldNeedsUpdate);let u=this.BindingType.Direct;if(o!==void 0){if(r==="morphTargetInfluences"){if(!t.geometry){ne("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){ne("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[o]!==void 0&&(o=t.morphTargetDictionary[o])}if(l[o]===void 0){ne("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}u=this.BindingType.ArrayElement,this.resolvedProperty=l,this.propertyIndex=o}else l.fromArray!==void 0&&l.toArray!==void 0?(u=this.BindingType.HasFromToArray,this.resolvedProperty=l):Array.isArray(l)?(u=this.BindingType.EntireArray,this.resolvedProperty=l):this.propertyName=r;this.getValue=this.GetterByBindingType[u],this.setValue=this.SetterByBindingTypeAndVersioning[u][c]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ke.Composite=Gf;Ke.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ke.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ke.prototype.GetterByBindingType=[Ke.prototype._getValue_direct,Ke.prototype._getValue_array,Ke.prototype._getValue_arrayElement,Ke.prototype._getValue_toArray];Ke.prototype.SetterByBindingTypeAndVersioning=[[Ke.prototype._setValue_direct,Ke.prototype._setValue_direct_setNeedsUpdate,Ke.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ke.prototype._setValue_array,Ke.prototype._setValue_array_setNeedsUpdate,Ke.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ke.prototype._setValue_arrayElement,Ke.prototype._setValue_arrayElement_setNeedsUpdate,Ke.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ke.prototype._setValue_fromArray,Ke.prototype._setValue_fromArray_setNeedsUpdate,Ke.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];lE=new Float32Array(1),a_=new Pe,Rl=class{constructor(t,e,i=0,r=1/0){this.ray=new Xo(t,e),this.near=i,this.far=r,this.camera=null,this.layers=new ko,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):ne("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return a_.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(a_),this}intersectObject(t,e=!0,i=[]){return Vf(t,this,i,e),i.sort(l_),i}intersectObjects(t,e=!0,i=[]){for(let r=0,o=t.length;r<o;r++)Vf(t[r],this,i,e);return i.sort(l_),i}};Hf=class{static{this.prototype.isMatrix2=!0}constructor(t,e,i,r){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,r)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,r){let o=this.elements;return o[0]=t,o[2]=e,o[1]=i,o[3]=r,this}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?ae("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188")});function y0(){let n=null,t=!1,e=null,i=null;function r(o,l){i=n.requestAnimationFrame(r),e(o,l)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(r),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(o){e=o},setContext:function(o){n=o}}}function j1(n){let t=new WeakMap;function e(u,d){let f=u.array,g=u.usage,m=f.byteLength,_=n.createBuffer();n.bindBuffer(d,_),n.bufferData(d,f,g),u.onUploadCallback();let M;if(f instanceof Float32Array)M=n.FLOAT;else if(typeof Float16Array<"u"&&f instanceof Float16Array)M=n.HALF_FLOAT;else if(f instanceof Uint16Array)M=n.UNSIGNED_SHORT;else if(f instanceof Int16Array)M=n.SHORT;else if(f instanceof Uint32Array)M=n.UNSIGNED_INT;else if(f instanceof Int32Array)M=n.INT;else if(f instanceof Int8Array)M=n.BYTE;else if(f instanceof Uint8Array)M=n.UNSIGNED_BYTE;else if(f instanceof Uint8ClampedArray)M=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+f);return{buffer:_,type:M,bytesPerElement:f.BYTES_PER_ELEMENT,version:u.version,size:m}}function i(u,d,f){let g=d.array,m=d.updateRanges;if(n.bindBuffer(f,u),m.length===0)n.bufferSubData(f,0,g);else{m.sort(r);let _=0;for(let M=1;M<m.length;M++){let w=m[_],v=m[M];v.start<=w.start+w.count+1?w.count=Math.max(w.count,v.start+v.count-w.start):(++_,m[_]=v)}m.length=_+1;for(let M=0,w=m.length;M<w;M++){let v=m[M];n.bufferSubData(f,v.start*g.BYTES_PER_ELEMENT,g,v.start,v.count)}d.clearUpdateRanges()}d.onUploadCallback()}function r(u,d){return u.start-d.start}function o(u){return u.isInterleavedBufferAttribute&&(u=u.data),t.get(u)}function l(u){u.isInterleavedBufferAttribute&&(u=u.data);let d=t.get(u);d&&(n.deleteBuffer(d.buffer),t.delete(u))}function c(u,d){if(u.isInterleavedBufferAttribute&&(u=u.data),u.isGLBufferAttribute){let g=t.get(u);(!g||g.version<u.version)&&t.set(u,{buffer:u.buffer,type:u.type,bytesPerElement:u.elementSize,version:u.version});return}let f=t.get(u);if(f===void 0)t.set(u,e(u,d));else if(f.version<u.version){if(f.size!==u.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(f.buffer,u,d),f.version=u.version}}return{get:o,remove:l,update:c}}function qu(n,t,e){return new Yl(n,{minFilter:Yr,generateMipmaps:t,type:gn,colorSpace:nl,depthBuffer:e})}function aa(n,t,e){return new sn({name:n,uniforms:t,vertexShader:be.cube_vert,fragmentShader:e,side:Dn,blending:Us,depthTest:!1,depthWrite:!1})}function Q_(n){return aa(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function t0(n){return aa(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}function Db(){return aa("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}function Ub(n,t,e,i,r,o){let l=new $t(0),c=r===!0?0:1,u,d,f=null,g=0,m=null,_=new WeakMap,M=null;function w(N){let E=N.isScene===!0?N.background:null;if(E&&E.isTexture){let x=E.mapping;(x===Fs||x===ar||x===Fl||x===Bl)&&N.backgroundBlurriness>0&&E.isPMREMTexture===!1?E=v(N):E=t.get(E)}return E}function v(N){let E=N.background,x=_.get(N);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},_.set(N,x));let A=N.backgroundBlurriness;if(x.texture!==E||x.version!==E.pmremVersion||x.blurriness!==A){let F=E.image;if(!(F&&(E.isCubeTexture===!0?F.length===6&&F.includes(void 0)===!1:F.height>0)))return null;M===null&&(M=new yp(n)),x.renderTarget=M.fromTexture(E,A,x.renderTarget),x.texture!==E&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),E.addEventListener("dispose",x.onTextureDispose),x.texture=E),x.version=E.pmremVersion,x.blurriness=A}return x.renderTarget.texture}function y(N){let E=!1,x=w(N);x===null?C(l,c):x&&x.isColor&&(C(x,1),E=!0);let A=n.xr.getEnvironmentBlendMode();A==="additive"?e.buffers.color.setClear(0,0,0,1,o):A==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,o),(n.autoClear||E)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function b(N,E){let x=w(E);x&&x.isCubeTexture?(d===void 0&&(d=new Re(new zn(1,1,1),new sn({name:"BackgroundCubeMaterial",uniforms:Jr(cs.backgroundCube.uniforms),vertexShader:cs.backgroundCube.vertexShader,fragmentShader:cs.backgroundCube.fragmentShader,side:Dn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),d.geometry.deleteAttribute("normal"),d.geometry.deleteAttribute("uv"),d.onBeforeRender=function(A,F,D){this.matrixWorld.copyPosition(D.matrixWorld)},Object.defineProperty(d.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(d)),d.material.uniforms.envMap.value=x,d.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,d.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,d.material.uniforms.backgroundRotation.value.setFromMatrix4(Ob.makeRotationFromEuler(E.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&d.material.uniforms.backgroundRotation.value.premultiply(M0),d.material.toneMapped=Ee.getTransfer(x.colorSpace)!==Be,(f!==x||g!==x.version||m!==n.toneMapping)&&(d.material.needsUpdate=!0,f=x,g=x.version,m=n.toneMapping),d.layers.enableAll(),N.unshift(d,d.geometry,d.material,0,0,null)):x&&x.isTexture&&(u===void 0&&(u=new Re(new Cn(2,2),new sn({name:"BackgroundMaterial",uniforms:Jr(cs.background.uniforms),vertexShader:cs.background.vertexShader,fragmentShader:cs.background.fragmentShader,side:or,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),Object.defineProperty(u.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(u)),u.material.uniforms.t2D.value=x,u.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,u.material.toneMapped=Ee.getTransfer(x.colorSpace)!==Be,x.matrixAutoUpdate===!0&&x.updateMatrix(),u.material.uniforms.uvTransform.value.copy(x.matrix),(f!==x||g!==x.version||m!==n.toneMapping)&&(u.material.needsUpdate=!0,f=x,g=x.version,m=n.toneMapping),u.layers.enableAll(),N.unshift(u,u.geometry,u.material,0,0,null))}function C(N,E){N.getRGB(Wu,fp(n)),e.buffers.color.setClear(Wu.r,Wu.g,Wu.b,E,o)}function T(){d!==void 0&&(d.geometry.dispose(),d.material.dispose(),d=void 0),u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),_=new WeakMap,M!==null&&(M.dispose(),M=null)}return{getClearColor:function(){return l},setClearColor:function(N,E=1){l.set(N),c=E,C(l,c)},getClearAlpha:function(){return c},setClearAlpha:function(N){c=N,C(l,c)},render:y,addToRenderList:b,dispose:T}}function Fb(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=m(null),o=r,l=!1;function c(H,G,W,Z,J){let Y=!1,K=g(H,Z,W,G);o!==K&&(o=K,d(o.object)),Y=_(H,Z,W,J),Y&&M(H,Z,W,J),J!==null&&t.update(J,n.ELEMENT_ARRAY_BUFFER),(Y||l)&&(l=!1,T(H,G,W,Z),J!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(J).buffer))}function u(){return n.createVertexArray()}function d(H){return n.bindVertexArray(H)}function f(H){return n.deleteVertexArray(H)}function g(H,G,W,Z){let J=Z.wireframe===!0,Y=i[G.id];Y===void 0&&(Y={},i[G.id]=Y);let K=H.isInstancedMesh===!0?H.id:0,j=Y[K];j===void 0&&(j={},Y[K]=j);let it=j[W.id];it===void 0&&(it={},j[W.id]=it);let ct=it[J];return ct===void 0&&(ct=m(u()),it[J]=ct),ct}function m(H){let G=[],W=[],Z=[];for(let J=0;J<e;J++)G[J]=0,W[J]=0,Z[J]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:G,enabledAttributes:W,attributeDivisors:Z,object:H,attributes:{},index:null}}function _(H,G,W,Z){let J=o.attributes,Y=G.attributes,K=0,j=W.getAttributes();for(let it in j)if(j[it].location>=0){let xt=J[it],bt=Y[it];if(bt===void 0&&(it==="instanceMatrix"&&H.instanceMatrix&&(bt=H.instanceMatrix),it==="instanceColor"&&H.instanceColor&&(bt=H.instanceColor)),xt===void 0||xt.attribute!==bt||bt&&xt.data!==bt.data)return!0;K++}return o.attributesNum!==K||o.index!==Z}function M(H,G,W,Z){let J={},Y=G.attributes,K=0,j=W.getAttributes();for(let it in j)if(j[it].location>=0){let xt=Y[it];xt===void 0&&(it==="instanceMatrix"&&H.instanceMatrix&&(xt=H.instanceMatrix),it==="instanceColor"&&H.instanceColor&&(xt=H.instanceColor));let bt={};bt.attribute=xt,xt&&xt.data&&(bt.data=xt.data),J[it]=bt,K++}o.attributes=J,o.attributesNum=K,o.index=Z}function w(){let H=o.newAttributes;for(let G=0,W=H.length;G<W;G++)H[G]=0}function v(H){y(H,0)}function y(H,G){let W=o.newAttributes,Z=o.enabledAttributes,J=o.attributeDivisors;W[H]=1,Z[H]===0&&(n.enableVertexAttribArray(H),Z[H]=1),J[H]!==G&&(n.vertexAttribDivisor(H,G),J[H]=G)}function b(){let H=o.newAttributes,G=o.enabledAttributes;for(let W=0,Z=G.length;W<Z;W++)G[W]!==H[W]&&(n.disableVertexAttribArray(W),G[W]=0)}function C(H,G,W,Z,J,Y,K){K===!0?n.vertexAttribIPointer(H,G,W,J,Y):n.vertexAttribPointer(H,G,W,Z,J,Y)}function T(H,G,W,Z){w();let J=Z.attributes,Y=W.getAttributes(),K=G.defaultAttributeValues;for(let j in Y){let it=Y[j];if(it.location>=0){let ct=J[j];if(ct===void 0&&(j==="instanceMatrix"&&H.instanceMatrix&&(ct=H.instanceMatrix),j==="instanceColor"&&H.instanceColor&&(ct=H.instanceColor)),ct!==void 0){let xt=ct.normalized,bt=ct.itemSize,Bt=t.get(ct);if(Bt===void 0)continue;let nt=Bt.buffer,Tt=Bt.type,zt=Bt.bytesPerElement,Kt=Tt===n.INT||Tt===n.UNSIGNED_INT||ct.gpuType===ru;if(ct.isInterleavedBufferAttribute){let Dt=ct.data,Jt=Dt.isInterleavedBuffer===!0?Dt.stride:Dt.itemSize,ze=ct.offset;if(Dt.isInstancedInterleavedBuffer||Dt.isInstancedBufferAttribute){for(let jt=0;jt<it.locationSize;jt++)y(it.location+jt,Dt.meshPerAttribute);H.isInstancedMesh!==!0&&Z._maxInstanceCount===void 0&&(Z._maxInstanceCount=Dt.meshPerAttribute*Dt.count)}else for(let jt=0;jt<it.locationSize;jt++)v(it.location+jt);n.bindBuffer(n.ARRAY_BUFFER,nt);for(let jt=0;jt<it.locationSize;jt++)C(it.location+jt,bt/it.locationSize,Tt,xt,Jt*zt,(ze+bt/it.locationSize*jt)*zt,Kt)}else{if(ct.isInstancedBufferAttribute){for(let Dt=0;Dt<it.locationSize;Dt++)y(it.location+Dt,ct.meshPerAttribute);H.isInstancedMesh!==!0&&Z._maxInstanceCount===void 0&&(Z._maxInstanceCount=ct.meshPerAttribute*ct.count)}else for(let Dt=0;Dt<it.locationSize;Dt++)v(it.location+Dt);n.bindBuffer(n.ARRAY_BUFFER,nt);for(let Dt=0;Dt<it.locationSize;Dt++)C(it.location+Dt,bt/it.locationSize,Tt,xt,bt*zt,bt/it.locationSize*Dt*zt,Kt)}}else if(K!==void 0){let xt=K[j];if(xt!==void 0)switch(xt.length){case 2:n.vertexAttrib2fv(it.location,xt);break;case 3:n.vertexAttrib3fv(it.location,xt);break;case 4:n.vertexAttrib4fv(it.location,xt);break;default:n.vertexAttrib1fv(it.location,xt)}}}}b()}function N(){F();for(let H in i){let G=i[H];for(let W in G){let Z=G[W];for(let J in Z){let Y=Z[J];for(let K in Y)f(Y[K].object),delete Y[K];delete Z[J]}}delete i[H]}}function E(H){if(i[H.id]===void 0)return;let G=i[H.id];for(let W in G){let Z=G[W];for(let J in Z){let Y=Z[J];for(let K in Y)f(Y[K].object),delete Y[K];delete Z[J]}}delete i[H.id]}function x(H){for(let G in i){let W=i[G];for(let Z in W){let J=W[Z];if(J[H.id]===void 0)continue;let Y=J[H.id];for(let K in Y)f(Y[K].object),delete Y[K];delete J[H.id]}}}function A(H){for(let G in i){let W=i[G],Z=H.isInstancedMesh===!0?H.id:0,J=W[Z];if(J!==void 0){for(let Y in J){let K=J[Y];for(let j in K)f(K[j].object),delete K[j];delete J[Y]}delete W[Z],Object.keys(W).length===0&&delete i[G]}}}function F(){D(),l=!0,o!==r&&(o=r,d(o.object))}function D(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:c,reset:F,resetDefaultState:D,dispose:N,releaseStatesOfGeometry:E,releaseStatesOfObject:A,releaseStatesOfProgram:x,initAttributes:w,enableAttribute:v,disableUnusedAttributes:b}}function Bb(n,t,e){let i;function r(u){i=u}function o(u,d){n.drawArrays(i,u,d),e.update(d,i,1)}function l(u,d,f){f!==0&&(n.drawArraysInstanced(i,u,d,f),e.update(d,i,f))}function c(u,d,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,u,0,d,0,f);let m=0;for(let _=0;_<f;_++)m+=d[_];e.update(m,i,1)}this.setMode=r,this.render=o,this.renderInstances=l,this.renderMultiDraw=c}function zb(n,t,e,i){let r;function o(){if(r!==void 0)return r;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");r=n.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function l(x){return!(x!==Vi&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function c(x){let A=x===gn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==oi&&x!==_i&&!A&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function u(x){if(x==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let d=e.precision!==void 0?e.precision:"highp",f=u(d);f!==d&&(ae("WebGLRenderer:",d,"not supported, using",f,"instead."),d=f);let g=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),m=e.logarithmicDepthBuffer===!0&&g===!1;e.reversedDepthBuffer===!0&&g===!1&&ae("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&g===!0&&ae("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let _=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),M=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),w=n.getParameter(n.MAX_TEXTURE_SIZE),v=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),y=n.getParameter(n.MAX_VERTEX_ATTRIBS),b=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),C=n.getParameter(n.MAX_VARYING_VECTORS),T=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),N=n.getParameter(n.MAX_SAMPLES),E=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:u,textureFormatReadable:l,textureTypeReadable:c,precision:d,logarithmicDepthBuffer:m,reversedDepthBuffer:g,maxTextures:_,maxVertexTextures:M,maxTextureSize:w,maxCubemapSize:v,maxAttributes:y,maxVertexUniforms:b,maxVaryings:C,maxFragmentUniforms:T,maxSamples:N,samples:E}}function kb(n){let t=this,e=null,i=0,r=!1,o=!1,l=new qn,c=new ue,u={value:null,needsUpdate:!1};this.uniform=u,this.numPlanes=0,this.numIntersection=0,this.init=function(g,m){let _=g.length!==0||m||i!==0||r;return r=m,i=g.length,_},this.beginShadows=function(){o=!0,f(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(g,m){e=f(g,m,0)},this.setState=function(g,m,_){let M=g.clippingPlanes,w=g.clipIntersection,v=g.clipShadows,y=n.get(g);if(!r||M===null||M.length===0||o&&!v)o?f(null):d();else{let b=o?0:i,C=b*4,T=y.clippingState||null;u.value=T,T=f(M,m,C,_);for(let N=0;N!==C;++N)T[N]=e[N];y.clippingState=T,this.numIntersection=w?this.numPlanes:0,this.numPlanes+=b}};function d(){u.value!==e&&(u.value=e,u.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function f(g,m,_,M){let w=g!==null?g.length:0,v=null;if(w!==0){if(v=u.value,M!==!0||v===null){let y=_+w*4,b=m.matrixWorldInverse;c.getNormalMatrix(b),(v===null||v.length<y)&&(v=new Float32Array(y));for(let C=0,T=_;C!==w;++C,T+=4)l.copy(g[C]).applyMatrix4(b,c),l.normal.toArray(v,T),v[T+3]=l.constant}u.value=v,u.needsUpdate=!0}return t.numPlanes=w,t.numIntersection=0,v}}function Zb(){return aa("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${S0}u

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
	`)}function qb(){return aa("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:b0}},`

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
	`)}function Yb(){return aa("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Vb}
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
	`)}function $b(n){let t=new WeakMap,e=new WeakMap,i=null;function r(m,_=!1){return m==null?null:_?l(m):o(m)}function o(m){if(m&&m.isTexture){let _=m.mapping;if(_===Fl||_===Bl)if(t.has(m)){let M=t.get(m).texture;return c(M,m.mapping)}else{let M=m.image;if(M&&M.height>0){let w=new Yl(M.height);return w.fromEquirectangularTexture(n,m),t.set(m,w),m.addEventListener("dispose",d),c(w.texture,m.mapping)}else return null}}return m}function l(m){if(m&&m.isTexture&&m.isPMREMTexture!==!0){let _=m.mapping,M=_===Fl||_===Bl,w=_===Fs||_===ar;if(M||w){let v=e.get(m),y=v!==void 0?v.texture.pmremVersion:0;if(m.isRenderTargetTexture&&m.pmremVersion!==y)return i===null&&(i=new oa(n)),v=M?i.fromEquirectangular(m,v):i.fromCubemap(m,v),v.texture.pmremVersion=m.pmremVersion,e.set(m,v),v.texture;if(v!==void 0)return v.texture;{let b=m.image;return M&&b&&b.height>0||w&&b&&u(b)?(i===null&&(i=new oa(n)),v=M?i.fromEquirectangular(m):i.fromCubemap(m),v.texture.pmremVersion=m.pmremVersion,e.set(m,v),m.addEventListener("dispose",f),v.texture):null}}}return m}function c(m,_){return _===Fl?m.mapping=Fs:_===Bl&&(m.mapping=ar),m}function u(m){let _=0,M=6;for(let w=0;w<M;w++)m[w]!==void 0&&_++;return _===M}function d(m){let _=m.target;_.removeEventListener("dispose",d);let M=t.get(_);M!==void 0&&(t.delete(_),M.dispose())}function f(m){let _=m.target;_.removeEventListener("dispose",f);let M=e.get(_);M!==void 0&&(e.delete(_),M.dispose())}function g(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:g}}function Jb(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let r=n.getExtension(i);return t[i]=r,r}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let r=e(i);return r===null&&Pi("WebGLRenderer: "+i+" extension not supported."),r}}}function Kb(n,t,e,i){let r={},o=new WeakMap,l=new FinalizationRegistry(M=>delete r[M]);function c(M){u(M.target)}function u(M){M.index!==null&&t.remove(M.index);for(let v in M.attributes)t.remove(M.attributes[v]);M.removeEventListener("dispose",c),delete r[M.id],l.unregister(M);let w=o.get(M);w&&(t.remove(w),o.delete(M)),i.releaseStatesOfGeometry(M),M.isInstancedBufferGeometry===!0&&delete M._maxInstanceCount,e.memory.geometries--}function d(M,w){return r[w.id]!==void 0||(w.addEventListener("dispose",c),r[w.id]=new WeakRef(w),l.register(w,w.id,w),e.memory.geometries++),w}function f(M){let w=M.attributes;for(let v in w)t.update(w[v],n.ARRAY_BUFFER)}function g(M){let w=M.index,v=M.attributes.position,y=0;if(v===void 0)return;let b=w!==null?w.count:v.count-1,C=v.count>=65535?ll:al,T=new C(Math.ceil(b/3)*6,1),N=T.array;if(w!==null){let x=w.array;y=w.version;for(let A=0,F=0;A<b;A+=3){let D=x[A+0],H=x[A+1],G=x[A+2];N[F++]=D,N[F++]=H,N[F++]=H,N[F++]=G,N[F++]=G,N[F++]=D}}else{y=v.version;for(let x=0,A=0;x<b;x+=3){let F=x+0,D=x+1,H=x+2;N[A++]=F,N[A++]=D,N[A++]=D,N[A++]=H,N[A++]=H,N[A++]=F}}T.version=y;let E=o.get(M);E&&t.remove(E),o.set(M,T)}function m(M){let w=o.get(M);if(w){let v=M.index;v!==null&&w.version<v.version&&g(M)}else g(M);return o.get(M)}function _(){for(let M in r){let w=r[M].deref();w!==void 0&&u(w)}}return{get:d,update:f,getWireframeAttribute:m,dispose:_}}function jb(n,t,e){let i;function r(g){i=g}let o,l;function c(g){o=g.type,l=g.bytesPerElement}function u(g,m){n.drawElements(i,m,o,g*l),e.update(m,i,1)}function d(g,m,_){_!==0&&(n.drawElementsInstanced(i,m,o,g*l,_),e.update(m,i,_))}function f(g,m,_){if(_===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,m,0,o,g,0,_);let w=0;for(let v=0;v<_;v++)w+=m[v];e.update(w,i,1)}this.setMode=r,this.setIndex=c,this.render=u,this.renderInstances=d,this.renderMultiDraw=f}function Qb(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(o,l,c){switch(e.calls++,l){case n.TRIANGLES:e.triangles+=c*(o/3);break;case n.LINES:e.lines+=c*(o/2);break;case n.LINE_STRIP:e.lines+=c*(o-1);break;case n.LINE_LOOP:e.lines+=c*o;break;case n.POINTS:e.points+=c*o;break;default:ne("WebGLInfo: Unknown draw mode:",l);break}}function r(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:r,update:i}}function tw(n,t,e){let i=new WeakMap,r=new Ve;function o(l,c,u){let d=l.morphTargetInfluences,f=c.morphAttributes.position||c.morphAttributes.normal||c.morphAttributes.color,g=f!==void 0?f.length:0,m=i.get(c);if(m===void 0||m.count!==g){let F=function(){x.dispose(),i.delete(c),c.removeEventListener("dispose",F)};m!==void 0&&m.texture.dispose();let _=c.morphAttributes.position!==void 0,M=c.morphAttributes.normal!==void 0,w=c.morphAttributes.color!==void 0,v=c.morphAttributes.position||[],y=c.morphAttributes.normal||[],b=c.morphAttributes.color||[],C=0;_===!0&&(C=1),M===!0&&(C=2),w===!0&&(C=3);let T=c.attributes.position.count*C,N=1;T>t.maxTextureSize&&(N=Math.ceil(T/t.maxTextureSize),T=t.maxTextureSize);let E=new Float32Array(T*N*4*g),x=new ol(E,T,N,g);x.type=_i,x.needsUpdate=!0;let A=C*4;for(let D=0;D<g;D++){let H=v[D],G=y[D],W=b[D],Z=T*N*4*D;for(let J=0;J<H.count;J++){let Y=J*A;_===!0&&(r.fromBufferAttribute(H,J),E[Z+Y+0]=r.x,E[Z+Y+1]=r.y,E[Z+Y+2]=r.z,E[Z+Y+3]=0),M===!0&&(r.fromBufferAttribute(G,J),E[Z+Y+4]=r.x,E[Z+Y+5]=r.y,E[Z+Y+6]=r.z,E[Z+Y+7]=0),w===!0&&(r.fromBufferAttribute(W,J),E[Z+Y+8]=r.x,E[Z+Y+9]=r.y,E[Z+Y+10]=r.z,E[Z+Y+11]=W.itemSize===4?r.w:1)}}m={count:g,texture:x,size:new dt(T,N)},i.set(c,m),c.addEventListener("dispose",F)}if(l.isInstancedMesh===!0&&l.morphTexture!==null)u.getUniforms().setValue(n,"morphTexture",l.morphTexture,e);else{let _=0;for(let w=0;w<d.length;w++)_+=d[w];let M=c.morphTargetsRelative?1:1-_;u.getUniforms().setValue(n,"morphTargetBaseInfluence",M),u.getUniforms().setValue(n,"morphTargetInfluences",d)}u.getUniforms().setValue(n,"morphTargetsTexture",m.texture,e),u.getUniforms().setValue(n,"morphTargetsTextureSize",m.size)}return{update:o}}function ew(n,t,e,i,r){let o=new WeakMap;function l(d){let f=r.render.frame,g=d.geometry,m=t.get(d,g);if(o.get(m)!==f&&(t.update(m),o.set(m,f)),d.isInstancedMesh&&(d.hasEventListener("dispose",u)===!1&&d.addEventListener("dispose",u),o.get(d)!==f&&(e.update(d.instanceMatrix,n.ARRAY_BUFFER),d.instanceColor!==null&&e.update(d.instanceColor,n.ARRAY_BUFFER),o.set(d,f))),d.isSkinnedMesh){let _=d.skeleton;o.get(_)!==f&&(_.update(),o.set(_,f))}return m}function c(){o=new WeakMap}function u(d){let f=d.target;f.removeEventListener("dispose",u),i.releaseStatesOfObject(f),e.remove(f.instanceMatrix),f.instanceColor!==null&&e.remove(f.instanceColor)}return{update:l,dispose:c}}function iw(n,t,e,i,r,o){let l=new dn(t,e,{type:n,depthBuffer:r,stencilBuffer:o,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),c=null,u=null,d=null,f=new fn;f.setAttribute("position",new Se([-1,3,0,-1,-1,0,3,-1,0],3)),f.setAttribute("uv",new Se([0,2,0,0,2,0],2));let g=new jo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),m=new Re(f,g),_=new Vr(-1,1,1,-1,0,1),M=null,w=null,v=!1,y,b=null,C=[],T=!1,N=performance.now();this.setSize=function(E,x){l.setSize(E,x),c!==null&&c.setSize(E,x),u!==null&&u.setSize(E,x);for(let A=0;A<C.length;A++){let F=C[A];F.setSize&&F.setSize(E,x)}},this.setEffects=function(E){C=E,T=C.length>0&&C[0].isRenderPass===!0;let x=l.width,A=l.height;C.length>0&&c===null&&(c=new dn(x,A,{type:gn,depthBuffer:!1,stencilBuffer:!1}),u=new dn(x,A,{type:gn,depthBuffer:!1,stencilBuffer:!1}));let F=r===!0&&C.some(D=>D.needsDepthTexture===!0);F!==(l.depthTexture!==null)&&(F===!0&&d===null&&(d=new Ds(x,A),o===!0&&(d.format=as,d.type=$r)),l.dispose(),l.depthTexture=F?d:null,l.resolveDepthBuffer=F,l.storeMultisampledDepthBuffer=F);for(let D=0;D<C.length;D++){let H=C[D];H.setSize&&H.setSize(x,A),F&&H.needsDepthTexture===!0&&H.setDepthTexture&&H.setDepthTexture(d)}},this.begin=function(E,x){if(v||E.toneMapping===os&&C.length===0)return!1;if(b=x,x!==null){let A=x.width,F=x.height;(l.width!==A||l.height!==F)&&this.setSize(A,F)}return T===!1&&E.setRenderTarget(l),y=E.toneMapping,E.toneMapping=os,!0},this.hasRenderPass=function(){return T},this.end=function(E){E.toneMapping=y,v=!0;let x=performance.now(),A=(x-N)/1e3;N=x;let F=l,D=c;for(let H=0;H<C.length;H++){let G=C[H];G.enabled!==!1&&(G.render(E,D,F,A),G.needsSwap!==!1&&(F=D,D=D===c?u:c))}if(M!==E.outputColorSpace||w!==E.toneMapping){M=E.outputColorSpace,w=E.toneMapping,g.defines={},Ee.getTransfer(M)===Be&&(g.defines.SRGB_TRANSFER="");let H=nw[w];H&&(g.defines[H]=""),g.needsUpdate=!0}g.uniforms.tDiffuse.value=F.texture,E.setRenderTarget(b),E.render(m,_),b=null,v=!1},this.isCompositing=function(){return v},this.dispose=function(){l.dispose(),c!==null&&c.dispose(),u!==null&&u.dispose(),d!==null&&d.dispose(),f.dispose(),g.dispose()}}function la(n,t,e){let i=n[0];if(i<=0||i>0)return n;let r=t*e,o=i0[r];if(o===void 0&&(o=new Float32Array(r),i0[r]=o),t!==0){i.toArray(o,0);for(let l=1,c=0;l!==t;++l)c+=e,n[l].toArray(o,c)}return o}function Tn(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function En(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function $u(n,t){let e=s0[t];e===void 0&&(e=new Int32Array(t),s0[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function sw(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function rw(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Tn(e,t))return;n.uniform2fv(this.addr,t),En(e,t)}}function ow(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Tn(e,t))return;n.uniform3fv(this.addr,t),En(e,t)}}function aw(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Tn(e,t))return;n.uniform4fv(this.addr,t),En(e,t)}}function lw(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Tn(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),En(e,t)}else{if(Tn(e,i))return;a0.set(i),n.uniformMatrix2fv(this.addr,!1,a0),En(e,i)}}function cw(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Tn(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),En(e,t)}else{if(Tn(e,i))return;o0.set(i),n.uniformMatrix3fv(this.addr,!1,o0),En(e,i)}}function hw(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Tn(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),En(e,t)}else{if(Tn(e,i))return;r0.set(i),n.uniformMatrix4fv(this.addr,!1,r0),En(e,i)}}function uw(n,t){let e=this.cache;t=Number(t),e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function dw(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Tn(e,t))return;n.uniform2iv(this.addr,t),En(e,t)}}function fw(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Tn(e,t))return;n.uniform3iv(this.addr,t),En(e,t)}}function pw(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Tn(e,t))return;n.uniform4iv(this.addr,t),En(e,t)}}function mw(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function gw(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Tn(e,t))return;n.uniform2uiv(this.addr,t),En(e,t)}}function _w(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Tn(e,t))return;n.uniform3uiv(this.addr,t),En(e,t)}}function vw(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Tn(e,t))return;n.uniform4uiv(this.addr,t),En(e,t)}}function Ju(n){return n.version===0&&(n.compareFunction=op,n.needsUpdate=!0),n}function xw(n,t,e){let i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let o;this.type===n.SAMPLER_2D_SHADOW?o=Ju(T0):o=w0,e.setTexture2D(t||o,r)}function yw(n,t,e){let i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),e.setTexture3D(t||C0,r)}function Mw(n,t,e){let i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let o;this.type===n.SAMPLER_CUBE_SHADOW?o=Ju(E0):o=P0,e.setTextureCube(t||o,r)}function Sw(n,t,e){let i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),e.setTexture2DArray(t||A0,r)}function bw(n){switch(n){case 5126:return sw;case 35664:return rw;case 35665:return ow;case 35666:return aw;case 35674:return lw;case 35675:return cw;case 35676:return hw;case 5124:case 35670:return uw;case 35667:case 35671:return dw;case 35668:case 35672:return fw;case 35669:case 35673:return pw;case 5125:return mw;case 36294:return gw;case 36295:return _w;case 36296:return vw;case 35678:case 36198:case 36298:case 36306:case 35682:return xw;case 35679:case 36299:case 36307:return yw;case 35680:case 36300:case 36308:case 36293:return Mw;case 36289:case 36303:case 36311:case 36292:return Sw}}function ww(n,t){n.uniform1fv(this.addr,t)}function Tw(n,t){let e=la(t,this.size,2);n.uniform2fv(this.addr,e)}function Ew(n,t){let e=la(t,this.size,3);n.uniform3fv(this.addr,e)}function Aw(n,t){let e=la(t,this.size,4);n.uniform4fv(this.addr,e)}function Cw(n,t){let e=la(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function Pw(n,t){let e=la(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function Rw(n,t){let e=la(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function Iw(n,t){n.uniform1iv(this.addr,t)}function Lw(n,t){n.uniform2iv(this.addr,t)}function Nw(n,t){n.uniform3iv(this.addr,t)}function Dw(n,t){n.uniform4iv(this.addr,t)}function Ow(n,t){n.uniform1uiv(this.addr,t)}function Uw(n,t){n.uniform2uiv(this.addr,t)}function Fw(n,t){n.uniform3uiv(this.addr,t)}function Bw(n,t){n.uniform4uiv(this.addr,t)}function zw(n,t,e){let i=this.cache,r=t.length,o=$u(e,r);Tn(i,o)||(n.uniform1iv(this.addr,o),En(i,o));let l;this.type===n.SAMPLER_2D_SHADOW?l=Ju(T0):l=w0;for(let c=0;c!==r;++c)e.setTexture2D(t[c]||l,o[c])}function kw(n,t,e){let i=this.cache,r=t.length,o=$u(e,r);Tn(i,o)||(n.uniform1iv(this.addr,o),En(i,o));for(let l=0;l!==r;++l)e.setTexture3D(t[l]||C0,o[l])}function Gw(n,t,e){let i=this.cache,r=t.length,o=$u(e,r);Tn(i,o)||(n.uniform1iv(this.addr,o),En(i,o));let l;this.type===n.SAMPLER_CUBE_SHADOW?l=Ju(E0):l=P0;for(let c=0;c!==r;++c)e.setTextureCube(t[c]||l,o[c])}function Vw(n,t,e){let i=this.cache,r=t.length,o=$u(e,r);Tn(i,o)||(n.uniform1iv(this.addr,o),En(i,o));for(let l=0;l!==r;++l)e.setTexture2DArray(t[l]||A0,o[l])}function Hw(n){switch(n){case 5126:return ww;case 35664:return Tw;case 35665:return Ew;case 35666:return Aw;case 35674:return Cw;case 35675:return Pw;case 35676:return Rw;case 5124:case 35670:return Iw;case 35667:case 35671:return Lw;case 35668:case 35672:return Nw;case 35669:case 35673:return Dw;case 5125:return Ow;case 36294:return Uw;case 36295:return Fw;case 36296:return Bw;case 35678:case 36198:case 36298:case 36306:case 35682:return zw;case 35679:case 36299:case 36307:return kw;case 35680:case 36300:case 36308:case 36293:return Gw;case 36289:case 36303:case 36311:case 36292:return Vw}}function l0(n,t){n.seq.push(t),n.map[t.id]=t}function Ww(n,t,e){let i=n.name,r=i.length;for(vp.lastIndex=0;;){let o=vp.exec(i),l=vp.lastIndex,c=o[1],u=o[2]==="]",d=o[3];if(u&&(c=c|0),d===void 0||d==="["&&l+2===r){l0(e,d===void 0?new Mp(c,n,t):new Sp(c,n,t));break}else{let g=e.map[c];g===void 0&&(g=new bp(c),l0(e,g)),e=g}}}function c0(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}function qw(n,t){let e=n.split(`
`),i=[],r=Math.max(t-6,0),o=Math.min(t+6,e.length);for(let l=r;l<o;l++){let c=l+1;i.push(`${c===t?">":" "} ${c}: ${e[l]}`)}return i.join(`
`)}function Yw(n){Ee._getMatrix(h0,Ee.workingColorSpace,n);let t=`mat3( ${h0.elements.map(e=>e.toFixed(4))} )`;switch(Ee.getTransfer(n)){case il:return[t,"LinearTransferOETF"];case Be:return[t,"sRGBTransferOETF"];default:return ae("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function u0(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),o=(n.getShaderInfoLog(t)||"").trim();if(i&&o==="")return"";let l=/ERROR: 0:(\d+)/.exec(o);if(l){let c=parseInt(l[1]);return e.toUpperCase()+`

`+o+`

`+qw(n.getShaderSource(t),c)}else return o}function $w(n,t){let e=Yw(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}function Kw(n,t){let e=Jw[t];return e===void 0?(ae("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function jw(){Ee.getLuminanceCoefficients(Xu);let n=Xu.x.toFixed(4),t=Xu.y.toFixed(4),e=Xu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Qw(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ql).join(`
`)}function tT(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function eT(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){let o=n.getActiveAttrib(t,r),l=o.name,c=1;o.type===n.FLOAT_MAT2&&(c=2),o.type===n.FLOAT_MAT3&&(c=3),o.type===n.FLOAT_MAT4&&(c=4),e[l]={type:o.type,location:n.getAttribLocation(t,l),locationSize:c}}return e}function ql(n){return n!==""}function d0(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function f0(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}function wp(n){return n.replace(nT,iT)}function iT(n,t){let e=be[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return wp(e)}function p0(n){return n.replace(sT,rT)}function rT(n,t,e,i){let r="";for(let o=parseInt(t);o<parseInt(e);o++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return r}function m0(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function aT(n){return oT[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}function cT(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":lT[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}function uT(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":hT[n.combine]||"ENVMAP_BLENDING_NONE"}function dT(n,t,e,i){let r=n.getContext(),o=e.defines,l=e.vertexShader,c=e.fragmentShader,u=aT(e),d=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",f=cT(e),g=uT(e),m=Qw(e),_=tT(o),M=r.createProgram(),w,v,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(w=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(ql).join(`
`),w.length>0&&(w+=`
`),v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(ql).join(`
`),v.length>0&&(v+=`
`)):(w=[m0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+f:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+u:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ql).join(`
`),v=[m0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+d:"",e.envMap?"#define "+f:"",e.envMap?"#define "+g:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+u:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==os?"#define TONE_MAPPING":"",e.toneMapping!==os?be.tonemapping_pars_fragment:"",e.toneMapping!==os?Kw("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",be.colorspace_pars_fragment,$w("linearToOutputTexel",e.outputColorSpace),jw(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ql).join(`
`)),l=wp(l),l=d0(l,e),l=f0(l,e),c=wp(c),c=d0(c,e),c=f0(c,e),l=p0(l),c=p0(c),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,w=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+w,v=["#define varying in",e.glslVersion===lp?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===lp?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+v);let b=y+w+l,C=y+v+c,T=c0(r,r.VERTEX_SHADER,b),N=c0(r,r.FRAGMENT_SHADER,C);r.attachShader(M,T),r.attachShader(M,N),e.index0AttributeName!==void 0?r.bindAttribLocation(M,0,e.index0AttributeName):e.hasPositionAttribute===!0&&r.bindAttribLocation(M,0,"position"),r.linkProgram(M);function E(D){if(n.debug.checkShaderErrors){let H=r.getProgramInfoLog(M)||"",G=r.getShaderInfoLog(T)||"",W=r.getShaderInfoLog(N)||"",Z=H.trim(),J=G.trim(),Y=W.trim(),K=!0,j=!0;if(r.getProgramParameter(M,r.LINK_STATUS)===!1)if(K=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,M,T,N);else{let it=u0(r,T,"vertex"),ct=u0(r,N,"fragment");ne("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(M,r.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+Z+`
`+it+`
`+ct)}else Z!==""?ae("WebGLProgram: Program Info Log:",Z):(J===""||Y==="")&&(j=!1);j&&(D.diagnostics={runnable:K,programLog:Z,vertexShader:{log:J,prefix:w},fragmentShader:{log:Y,prefix:v}})}r.deleteShader(T),r.deleteShader(N),x=new ra(r,M),A=eT(r,M)}let x;this.getUniforms=function(){return x===void 0&&E(this),x};let A;this.getAttributes=function(){return A===void 0&&E(this),A};let F=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return F===!1&&(F=r.getProgramParameter(M,Xw)),F},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(M),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Zw++,this.cacheKey=t,this.usedTimes=1,this.program=M,this.vertexShader=T,this.fragmentShader=N,this}function pT(n){return n===lr||n===Hl||n===Wl}function mT(n,t,e,i,r,o){let l=new ko,c=new Tp,u=new Set,d=[],f=new Map,g=i.logarithmicDepthBuffer,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(x){return u.add(x),x===0?"uv":`uv${x}`}function M(x,A,F,D,H,G){let W=D.fog,Z=H.geometry,J=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?D.environment:null,Y=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,K=t.get(x.envMap||J,Y),j=m[x.type],it=i.precision;x.precision!==null&&(it=i.getMaxPrecision(x.precision),it!==x.precision&&ae("WebGLProgram.getParameters:",x.precision,"not supported, using",it,"instead."));let ct=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,xt=ct!==void 0?ct.length:0,bt=0;Z.morphAttributes.position!==void 0&&(bt=1),Z.morphAttributes.normal!==void 0&&(bt=2),Z.morphAttributes.color!==void 0&&(bt=3);let Bt,nt,Tt,zt;if(j){let ot=cs[j];Bt=ot.vertexShader,nt=ot.fragmentShader}else{Bt=x.vertexShader,nt=x.fragmentShader;let ot=c.getVertexShaderStage(x),pe=c.getFragmentShaderStage(x);c.update(x,ot,pe),Tt=ot.id,zt=pe.id}let Kt=n.getRenderTarget(),Dt=n.state.buffers.depth.getReversed(),Jt=H.isInstancedMesh===!0,ze=H.isBatchedMesh===!0,jt=!!x.map,ge=!!x.matcap,Ae=!!K,ft=Ae&&K.isPMREMTexture===!0,Et=!!x.aoMap,Mt=!!x.lightMap,Zt=!!x.bumpMap&&x.wireframe===!1,Lt=!!x.normalMap,ce=!!x.displacementMap,Yt=!!x.emissiveMap,_e=!!x.metalnessMap,we=!!x.roughnessMap,De=x.anisotropy>0,X=x.clearcoat>0,on=x.diffuseRoughness>0,ve=x.dispersion>0,ke=x.retroreflectivity>0,At=x.iridescence>0,Je=x.sheen>0,Qt=x.transmission>0,oe=De&&!!x.anisotropyMap,U=X&&!!x.clearcoatMap,P=X&&!!x.clearcoatNormalMap,Q=X&&!!x.clearcoatRoughnessMap,mt=on&&!!x.diffuseRoughnessMap,ut=At&&!!x.iridescenceMap,Ct=At&&!!x.iridescenceThicknessMap,It=Je&&!!x.sheenColorMap,at=Je&&!!x.sheenRoughnessMap,lt=!!x.specularMap,Pt=!!x.specularColorMap,qt=!!x.specularIntensityMap,B=Qt&&!!x.transmissionMap,rt=Qt&&!!x.thicknessMap,gt=!!x.gradientMap,St=!!x.alphaMap,Nt=x.alphaTest>0,Ot=!!x.alphaHash,re=!!x.extensions,_t=os;x.toneMapped&&(Kt===null||Kt.isXRRenderTarget===!0)&&(_t=n.toneMapping);let fe=ft?K.isCompressedCubeTexture?K.image[0].mipmaps:K.mipmaps:null,Gt={shaderID:j,shaderType:x.type,shaderName:x.name,vertexShader:Bt,fragmentShader:nt,defines:x.defines,customVertexShaderID:Tt,customFragmentShaderID:zt,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:it,batching:ze,batchingColor:ze&&H._colorsTexture!==null,instancing:Jt,instancingColor:Jt&&H.instanceColor!==null,instancingMorph:Jt&&H.morphTexture!==null,outputColorSpace:Kt===null?n.outputColorSpace:Kt.isXRRenderTarget===!0?Kt.texture.colorSpace:Ee.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:jt,matcap:ge,envMap:Ae,envMapMode:Ae&&K.mapping,envMapPMREM:ft,envMapMaxLod:ft?fe.length-1:null,envMapSize:ft?fe[0].width:null,aoMap:Et,lightMap:Mt,bumpMap:Zt,normalMap:Lt,displacementMap:ce,emissiveMap:Yt,normalMapObjectSpace:Lt&&x.normalMapType===D_,normalMapTangentSpace:Lt&&x.normalMapType===Vu,packedNormalMap:Lt&&x.normalMapType===Vu&&pT(x.normalMap.format),metalnessMap:_e,roughnessMap:we,anisotropy:De,anisotropyMap:oe,clearcoat:X,clearcoatMap:U,clearcoatNormalMap:P,clearcoatRoughnessMap:Q,diffuseRoughness:on,diffuseRoughnessMap:mt,dispersion:ve,retroreflection:ke,iridescence:At,iridescenceMap:ut,iridescenceThicknessMap:Ct,sheen:Je,sheenColorMap:It,sheenRoughnessMap:at,specularMap:lt,specularColorMap:Pt,specularIntensityMap:qt,transmission:Qt,transmissionMap:B,thicknessMap:rt,gradientMap:gt,opaque:x.transparent===!1&&x.blending===ia&&x.alphaToCoverage===!1,alphaMap:St,alphaTest:Nt,alphaHash:Ot,combine:x.combine,mapUv:jt&&_(x.map.channel),aoMapUv:Et&&_(x.aoMap.channel),lightMapUv:Mt&&_(x.lightMap.channel),bumpMapUv:Zt&&_(x.bumpMap.channel),normalMapUv:Lt&&_(x.normalMap.channel),displacementMapUv:ce&&_(x.displacementMap.channel),emissiveMapUv:Yt&&_(x.emissiveMap.channel),metalnessMapUv:_e&&_(x.metalnessMap.channel),roughnessMapUv:we&&_(x.roughnessMap.channel),anisotropyMapUv:oe&&_(x.anisotropyMap.channel),clearcoatMapUv:U&&_(x.clearcoatMap.channel),clearcoatNormalMapUv:P&&_(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Q&&_(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:mt&&_(x.diffuseRoughnessMap.channel),iridescenceMapUv:ut&&_(x.iridescenceMap.channel),iridescenceThicknessMapUv:Ct&&_(x.iridescenceThicknessMap.channel),sheenColorMapUv:It&&_(x.sheenColorMap.channel),sheenRoughnessMapUv:at&&_(x.sheenRoughnessMap.channel),specularMapUv:lt&&_(x.specularMap.channel),specularColorMapUv:Pt&&_(x.specularColorMap.channel),specularIntensityMapUv:qt&&_(x.specularIntensityMap.channel),transmissionMapUv:B&&_(x.transmissionMap.channel),thicknessMapUv:rt&&_(x.thicknessMap.channel),alphaMapUv:St&&_(x.alphaMap.channel),vertexTangents:!!Z.attributes.tangent&&(Lt||De),vertexNormals:!!Z.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,pointsUvs:H.isPoints===!0&&!!Z.attributes.uv&&(jt||St),fog:!!W,useFog:x.fog===!0,fogExp2:!!W&&W.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||Z.attributes.normal===void 0&&Lt===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:g,reversedDepthBuffer:Dt,skinning:H.isSkinnedMesh===!0,hasPositionAttribute:Z.attributes.position!==void 0,morphTargets:Z.morphAttributes.position!==void 0,morphNormals:Z.morphAttributes.normal!==void 0,morphColors:Z.morphAttributes.color!==void 0,morphTargetsCount:xt,morphTextureStride:bt,numSunLights:A.sun.length,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numSunLightShadows:A.sunShadowMap.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbeGrids:G.filter(ot=>ot.texture!==null).length,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:x.dithering,shadowMapEnabled:n.shadowMap.enabled&&F.length>0,shadowMapType:n.shadowMap.type,toneMapping:_t,decodeVideoTexture:jt&&x.map.isVideoTexture===!0&&Ee.getTransfer(x.map.colorSpace)===Be,decodeVideoTextureEmissive:Yt&&x.emissiveMap.isVideoTexture===!0&&Ee.getTransfer(x.emissiveMap.colorSpace)===Be,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===wn,flipSided:x.side===Dn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:re&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(re&&x.extensions.multiDraw===!0||ze)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Gt.vertexUv1s=u.has(1),Gt.vertexUv2s=u.has(2),Gt.vertexUv3s=u.has(3),u.clear(),Gt}function w(x){let A=[];if(x.shaderID?A.push(x.shaderID):(A.push(x.customVertexShaderID),A.push(x.customFragmentShaderID)),x.defines!==void 0)for(let F in x.defines)A.push(F),A.push(x.defines[F]);return x.isRawShaderMaterial===!1&&(v(A,x),y(A,x)),A.push(x.customProgramCacheKey),A.join()}function v(x,A){x.push(A.precision),x.push(A.outputColorSpace),x.push(A.envMapMode),x.push(A.envMapPMREM),x.push(A.envMapMaxLod),x.push(A.envMapSize),x.push(A.mapUv),x.push(A.alphaMapUv),x.push(A.lightMapUv),x.push(A.aoMapUv),x.push(A.bumpMapUv),x.push(A.normalMapUv),x.push(A.displacementMapUv),x.push(A.emissiveMapUv),x.push(A.metalnessMapUv),x.push(A.roughnessMapUv),x.push(A.anisotropyMapUv),x.push(A.clearcoatMapUv),x.push(A.clearcoatNormalMapUv),x.push(A.clearcoatRoughnessMapUv),x.push(A.diffuseRoughnessMapUv),x.push(A.iridescenceMapUv),x.push(A.iridescenceThicknessMapUv),x.push(A.sheenColorMapUv),x.push(A.sheenRoughnessMapUv),x.push(A.specularMapUv),x.push(A.specularColorMapUv),x.push(A.specularIntensityMapUv),x.push(A.transmissionMapUv),x.push(A.thicknessMapUv),x.push(A.combine),x.push(A.fogExp2),x.push(A.sizeAttenuation),x.push(A.morphTargetsCount),x.push(A.numSunLights),x.push(A.numDirLights),x.push(A.numPointLights),x.push(A.numSpotLights),x.push(A.numSpotLightMaps),x.push(A.numHemiLights),x.push(A.numRectAreaLights),x.push(A.numSunLightShadows),x.push(A.numDirLightShadows),x.push(A.numPointLightShadows),x.push(A.numSpotLightShadows),x.push(A.numSpotLightShadowsWithMaps),x.push(A.numLightProbeGrids),x.push(A.shadowMapType),x.push(A.toneMapping),x.push(A.numClippingPlanes),x.push(A.numClipIntersection),x.push(A.depthPacking)}function y(x,A){l.disableAll(),A.instancing&&l.enable(0),A.instancingColor&&l.enable(1),A.instancingMorph&&l.enable(2),A.matcap&&l.enable(3),A.envMap&&l.enable(4),A.normalMapObjectSpace&&l.enable(5),A.normalMapTangentSpace&&l.enable(6),A.clearcoat&&l.enable(7),A.iridescence&&l.enable(8),A.alphaTest&&l.enable(9),A.vertexColors&&l.enable(10),A.vertexAlphas&&l.enable(11),A.vertexUv1s&&l.enable(12),A.vertexUv2s&&l.enable(13),A.vertexUv3s&&l.enable(14),A.vertexTangents&&l.enable(15),A.anisotropy&&l.enable(16),A.alphaHash&&l.enable(17),A.batching&&l.enable(18),A.dispersion&&l.enable(19),A.retroreflection&&l.enable(24),A.diffuseRoughness&&l.enable(25),A.batchingColor&&l.enable(20),A.gradientMap&&l.enable(21),A.packedNormalMap&&l.enable(22),A.vertexNormals&&l.enable(23),x.push(l.mask),l.disableAll(),A.fog&&l.enable(0),A.useFog&&l.enable(1),A.flatShading&&l.enable(2),A.logarithmicDepthBuffer&&l.enable(3),A.reversedDepthBuffer&&l.enable(4),A.skinning&&l.enable(5),A.morphTargets&&l.enable(6),A.morphNormals&&l.enable(7),A.morphColors&&l.enable(8),A.premultipliedAlpha&&l.enable(9),A.shadowMapEnabled&&l.enable(10),A.doubleSided&&l.enable(11),A.flipSided&&l.enable(12),A.useDepthPacking&&l.enable(13),A.dithering&&l.enable(14),A.transmission&&l.enable(15),A.sheen&&l.enable(16),A.opaque&&l.enable(17),A.pointsUvs&&l.enable(18),A.decodeVideoTexture&&l.enable(19),A.decodeVideoTextureEmissive&&l.enable(20),A.alphaToCoverage&&l.enable(21),A.numLightProbeGrids>0&&l.enable(22),A.hasPositionAttribute&&l.enable(23),x.push(l.mask)}function b(x){let A=m[x.type],F;if(A){let D=cs[A];F=Hi.clone(D.uniforms)}else F=x.uniforms;return F}function C(x,A){let F=f.get(A);return F!==void 0?++F.usedTimes:(F=new dT(n,A,x,r),d.push(F),f.set(A,F)),F}function T(x){if(--x.usedTimes===0){let A=d.indexOf(x);d[A]=d[d.length-1],d.pop(),f.delete(x.cacheKey),x.destroy()}}function N(x){c.remove(x)}function E(){c.dispose()}return{getParameters:M,getProgramCacheKey:w,getUniforms:b,acquireProgram:C,releaseProgram:T,releaseShaderCache:N,programs:d,dispose:E}}function gT(){let n=new WeakMap;function t(l){return n.has(l)}function e(l){let c=n.get(l);return c===void 0&&(c={},n.set(l,c)),c}function i(l){n.delete(l)}function r(l,c,u){n.get(l)[c]=u}function o(){n=new WeakMap}return{has:t,get:e,remove:i,update:r,dispose:o}}function _T(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function g0(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function _0(){let n=[],t=0,e=[],i=[],r=[];function o(){t=0,e.length=0,i.length=0,r.length=0}function l(m){let _=0;return m.isInstancedMesh&&(_+=2),m.isSkinnedMesh&&(_+=1),_}function c(m,_,M,w,v,y){let b=n[t];return b===void 0?(b={id:m.id,object:m,geometry:_,material:M,materialVariant:l(m),groupOrder:w,renderOrder:m.renderOrder,z:v,group:y},n[t]=b):(b.id=m.id,b.object=m,b.geometry=_,b.material=M,b.materialVariant=l(m),b.groupOrder=w,b.renderOrder=m.renderOrder,b.z=v,b.group=y),t++,b}function u(m,_,M,w,v,y,b){b.reversedDepth===!0&&(v=-v);let C=c(m,_,M,w,v,y);M.transmission>0?i.push(C):M.transparent===!0?r.push(C):e.push(C)}function d(m,_,M,w,v,y){let b=c(m,_,M,w,v,y);M.transmission>0?i.unshift(b):M.transparent===!0?r.unshift(b):e.unshift(b)}function f(m,_){e.length>1&&e.sort(m||_T),i.length>1&&i.sort(_||g0),r.length>1&&r.sort(_||g0)}function g(){for(let m=t,_=n.length;m<_;m++){let M=n[m];if(M.id===null)break;M.id=null,M.object=null,M.geometry=null,M.material=null,M.group=null}}return{opaque:e,transmissive:i,transparent:r,init:o,push:u,unshift:d,finish:g,sort:f}}function vT(){let n=new WeakMap;function t(i,r){let o=n.get(i),l;return o===void 0?(l=new _0,n.set(i,[l])):r>=o.length?(l=new _0,o.push(l)):l=o[r],l}function e(){n=new WeakMap}return{get:t,dispose:e}}function xT(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new k,color:new $t};break;case"SpotLight":e={position:new k,direction:new k,color:new $t,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new k,color:new $t,distance:0,decay:0};break;case"HemisphereLight":e={direction:new k,skyColor:new $t,groundColor:new $t};break;case"RectAreaLight":e={color:new $t,position:new k,halfWidth:new k,halfHeight:new k};break}return n[t.id]=e,e}}}function yT(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}function ST(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function bT(n){let t=new xT,e=yT(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},r=new k,o=new Pe,l=new Pe;function c(d){let f=0,g=0,m=0,_=0,M=0,w=0,v=0,y=0,b=0,C=0,T=0,N=0,E=0,x=0,A=0,F=0;d.sort(ST);for(let H=0,G=d.length;H<G;H++){let W=d[H],Z=W.color,J=W.intensity,Y=W.distance,K=null;if(W.shadow&&W.shadow.map&&(W.shadow.map.texture.format===lr?K=W.shadow.map.texture:K=W.shadow.map.depthTexture||W.shadow.map.texture),W.isAmbientLight)f+=Z.r*J,g+=Z.g*J,m+=Z.b*J;else if(W.isSunLight){let j=t.get(W);if(j.color.copy(W.color).multiplyScalar(W.intensity),W.castShadow){let it=W.shadow,ct=e.get(W);ct.shadowIntensity=it.intensity,ct.shadowBias=it.bias,ct.shadowNormalBias=it.normalBias,ct.shadowRadius=it.radius,ct.shadowMapSize.copy(it.mapSize).multiply(it.getFrameExtents()),i.sunShadow[M]=ct,i.sunShadowMap[M]=K;let xt=it.getViewportCount();for(let bt=0;bt<xt;bt++)i.sunShadowMatrix[w+bt]=it.getMatrix(bt),i.sunShadowCascade[w+bt]=it._cascadeData[bt];w+=xt,M++}i.sun[_]=j,_++}else if(W.isDirectionalLight){let j=t.get(W);if(j.color.copy(W.color).multiplyScalar(W.intensity),W.castShadow){let it=W.shadow,ct=e.get(W);ct.shadowIntensity=it.intensity,ct.shadowBias=it.bias,ct.shadowNormalBias=it.normalBias,ct.shadowRadius=it.radius,ct.shadowMapSize=it.mapSize,i.directionalShadow[v]=ct,i.directionalShadowMap[v]=K,i.directionalShadowMatrix[v]=W.shadow.matrix,N++}i.directional[v]=j,v++}else if(W.isSpotLight){let j=t.get(W);j.position.setFromMatrixPosition(W.matrixWorld),j.color.copy(Z).multiplyScalar(J),j.distance=Y,j.coneCos=Math.cos(W.angle),j.penumbraCos=Math.cos(W.angle*(1-W.penumbra)),j.decay=W.decay,i.spot[b]=j;let it=W.shadow;if(W.map&&(i.spotLightMap[A]=W.map,A++,it.updateMatrices(W),W.castShadow&&F++),i.spotLightMatrix[b]=it.matrix,W.castShadow){let ct=e.get(W);ct.shadowIntensity=it.intensity,ct.shadowBias=it.bias,ct.shadowNormalBias=it.normalBias,ct.shadowRadius=it.radius,ct.shadowMapSize=it.mapSize,i.spotShadow[b]=ct,i.spotShadowMap[b]=K,x++}b++}else if(W.isRectAreaLight){let j=t.get(W);j.color.copy(Z).multiplyScalar(J),j.halfWidth.set(W.width*.5,0,0),j.halfHeight.set(0,W.height*.5,0),i.rectArea[C]=j,C++}else if(W.isPointLight){let j=t.get(W);if(j.color.copy(W.color).multiplyScalar(W.intensity),j.distance=W.distance,j.decay=W.decay,W.castShadow){let it=W.shadow,ct=e.get(W);ct.shadowIntensity=it.intensity,ct.shadowBias=it.bias,ct.shadowNormalBias=it.normalBias,ct.shadowRadius=it.radius,ct.shadowMapSize=it.mapSize,ct.shadowCameraNear=it.camera.near,ct.shadowCameraFar=it.camera.far,i.pointShadow[y]=ct,i.pointShadowMap[y]=K,i.pointShadowMatrix[y]=W.shadow.matrix,E++}i.point[y]=j,y++}else if(W.isHemisphereLight){let j=t.get(W);j.skyColor.copy(W.color).multiplyScalar(J),j.groundColor.copy(W.groundColor).multiplyScalar(J),i.hemi[T]=j,T++}}C>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ft.LTC_FLOAT_1,i.rectAreaLTC2=Ft.LTC_FLOAT_2):(i.rectAreaLTC1=Ft.LTC_HALF_1,i.rectAreaLTC2=Ft.LTC_HALF_2)),i.ambient[0]=f,i.ambient[1]=g,i.ambient[2]=m;let D=i.hash;(D.sunLength!==_||D.directionalLength!==v||D.pointLength!==y||D.spotLength!==b||D.rectAreaLength!==C||D.hemiLength!==T||D.numSunShadows!==M||D.numDirectionalShadows!==N||D.numPointShadows!==E||D.numSpotShadows!==x||D.numSpotMaps!==A)&&(i.sun.length=_,i.directional.length=v,i.spot.length=b,i.rectArea.length=C,i.point.length=y,i.hemi.length=T,i.sunShadow.length=M,i.sunShadowMap.length=M,i.sunShadowMatrix.length=w,i.sunShadowCascade.length=w,i.directionalShadow.length=N,i.directionalShadowMap.length=N,i.directionalShadowMatrix.length=N,i.pointShadow.length=E,i.pointShadowMap.length=E,i.pointShadowMatrix.length=E,i.spotShadow.length=x,i.spotShadowMap.length=x,i.spotLightMatrix.length=x+A-F,i.spotLightMap.length=A,i.numSpotLightShadowsWithMaps=F,D.sunLength=_,D.directionalLength=v,D.pointLength=y,D.spotLength=b,D.rectAreaLength=C,D.hemiLength=T,D.numSunShadows=M,D.numDirectionalShadows=N,D.numPointShadows=E,D.numSpotShadows=x,D.numSpotMaps=A,i.version=MT++)}function u(d,f){let g=0,m=0,_=0,M=0,w=0,v=0,y=f.matrixWorldInverse;for(let b=0,C=d.length;b<C;b++){let T=d[b];if(T.isSunLight){let N=i.sun[g];N.direction.setFromMatrixPosition(T.matrixWorld),N.direction.transformDirection(y),g++}else if(T.isDirectionalLight){let N=i.directional[m];N.direction.setFromMatrixPosition(T.matrixWorld),r.setFromMatrixPosition(T.target.matrixWorld),N.direction.sub(r),N.direction.transformDirection(y),m++}else if(T.isSpotLight){let N=i.spot[M];N.position.setFromMatrixPosition(T.matrixWorld),N.position.applyMatrix4(y),N.direction.setFromMatrixPosition(T.matrixWorld),r.setFromMatrixPosition(T.target.matrixWorld),N.direction.sub(r),N.direction.transformDirection(y),M++}else if(T.isRectAreaLight){let N=i.rectArea[w];N.position.setFromMatrixPosition(T.matrixWorld),N.position.applyMatrix4(y),l.identity(),o.copy(T.matrixWorld),o.premultiply(y),l.extractRotation(o),N.halfWidth.set(T.width*.5,0,0),N.halfHeight.set(0,T.height*.5,0),N.halfWidth.applyMatrix4(l),N.halfHeight.applyMatrix4(l),w++}else if(T.isPointLight){let N=i.point[_];N.position.setFromMatrixPosition(T.matrixWorld),N.position.applyMatrix4(y),_++}else if(T.isHemisphereLight){let N=i.hemi[v];N.direction.setFromMatrixPosition(T.matrixWorld),N.direction.transformDirection(y),v++}}}return{setup:c,setupView:u,state:i}}function v0(n){let t=new bT(n),e=[],i=[],r=[];function o(g){f.camera=g,e.length=0,i.length=0,r.length=0}function l(g){g.isLightProbeGrid?r.push(g):e.push(g)}function c(g){i.push(g)}function u(){t.setup(e),r.sort((g,m)=>g.priority-m.priority||g.id-m.id)}function d(g){t.setupView(e,g)}let f={lightsArray:e,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:o,state:f,setupLights:u,setupLightsView:d,pushLight:l,pushShadow:c}}function wT(n){let t=new WeakMap;function e(r,o=0){let l=t.get(r),c;return l===void 0?(c=new v0(n),t.set(r,[c])):o>=l.length?(c=new v0(n),l.push(c)):c=l[o],c}function i(){t=new WeakMap}return{get:e,dispose:i}}function PT(n,t,e){let i=new nr,r=new dt,o=new dt,l=new Ve,c=new Xh,u=new Zh,d={},f=e.maxTextureSize,g={[or]:Dn,[Dn]:or,[wn]:wn},m=new sn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new dt},radius:{value:4}},vertexShader:TT,fragmentShader:ET}),_=m.clone();_.defines.HORIZONTAL_PASS=1;let M=new fn;M.setAttribute("position",new Yn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let w=new Re(M,m),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Wr;let y=this.type;this.render=function(E,x,A){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||E.length===0)return;this.type===u_&&(ae("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Wr);let F=n.getRenderTarget(),D=n.getActiveCubeFace(),H=n.getActiveMipmapLevel(),G=n.state;G.setBlending(Us),G.buffers.depth.getReversed()===!0?G.buffers.color.setClear(0,0,0,0):G.buffers.color.setClear(1,1,1,1),G.buffers.depth.setTest(!0),G.setScissorTest(!1);let W=y!==this.type;W&&x.traverse(function(Z){Z.material&&(Array.isArray(Z.material)?Z.material.forEach(J=>J.needsUpdate=!0):Z.material.needsUpdate=!0)});for(let Z=0,J=E.length;Z<J;Z++){let Y=E[Z],K=Y.shadow;if(K===void 0){ae("WebGLShadowMap:",Y,"has no shadow.");continue}if(K.autoUpdate===!1&&K.needsUpdate===!1)continue;r.copy(K.mapSize);let j=K.getFrameExtents();r.multiply(j),o.copy(K.mapSize),(r.x>f||r.y>f)&&(r.x>f&&(o.x=Math.floor(f/j.x),r.x=o.x*j.x,K.mapSize.x=o.x),r.y>f&&(o.y=Math.floor(f/j.y),r.y=o.y*j.y,K.mapSize.y=o.y));let it=n.state.buffers.depth.getReversed();if(K.camera._reversedDepth=it,K.map===null||W===!0){if(K.map!==null&&(K.map.depthTexture!==null&&(K.map.depthTexture.dispose(),K.map.depthTexture=null),K.map.dispose()),this.type===na){if(Y.isPointLight){ae("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}K.map=new dn(r.x,r.y,{format:lr,type:gn,minFilter:$n,magFilter:$n,generateMipmaps:!1}),K.map.texture.name=Y.name+".shadowMap",K.map.depthTexture=new Ds(r.x,r.y,_i),K.map.depthTexture.name=Y.name+".shadowMapDepth",K.map.depthTexture.format=es,K.map.depthTexture.compareFunction=null,K.map.depthTexture.minFilter=un,K.map.depthTexture.magFilter=un}else Y.isPointLight?(K.map=new Yl(r.x),K.map.depthTexture=new pl(r.x,Gi)):(K.map=new dn(r.x,r.y),K.map.depthTexture=new Ds(r.x,r.y,Gi)),K.map.depthTexture.name=Y.name+".shadowMap",K.map.depthTexture.format=es,this.type===Wr?(K.map.depthTexture.compareFunction=it?rp:sp,K.map.depthTexture.minFilter=$n,K.map.depthTexture.magFilter=$n):(K.map.depthTexture.compareFunction=null,K.map.depthTexture.minFilter=un,K.map.depthTexture.magFilter=un);K.camera.updateProjectionMatrix()}K.map.isWebGLCubeRenderTarget!==!0&&(K.map.width!==r.x||K.map.height!==r.y)&&K.map.setSize(r.x,r.y);let ct=K.map.isWebGLCubeRenderTarget?6:K.getViewportCount();Y.isPointLight!==!0&&K.updateMatrices(Y,A);let xt=(K.camera.layers.mask&4294967294)!==0?K.camera.layers:A.layers;for(let bt=0;bt<ct;bt++){let Bt=K.getCamera(bt);if(Y.isPointLight){let nt=K.camera,Tt=K.matrix,zt=Y.distance||nt.far;zt!==nt.far&&(nt.far=zt,nt.updateProjectionMatrix()),Zl.setFromMatrixPosition(Y.matrixWorld),nt.position.copy(Zl),xp.copy(nt.position),xp.add(AT[bt]),nt.up.copy(CT[bt]),nt.lookAt(xp),nt.updateMatrixWorld(),Tt.makeTranslation(-Zl.x,-Zl.y,-Zl.z),x0.multiplyMatrices(nt.projectionMatrix,nt.matrixWorldInverse),K._frustum.setFromProjectionMatrix(x0,nt.coordinateSystem,nt.reversedDepth)}if(K.map.isWebGLCubeRenderTarget)n.setRenderTarget(K.map,bt),n.clear();else{bt===0&&(n.setRenderTarget(K.map),n.clear());let nt=K.getViewport(bt);l.set(o.x*nt.x,o.y*nt.y,o.x*nt.z,o.y*nt.w),G.viewport(l)}i=K.getFrustum(bt),T(x,A,Bt,Y,xt,this.type)}K.isPointLightShadow!==!0&&this.type===na&&b(K,A),K.needsUpdate=!1}y=this.type,v.needsUpdate=!1,n.setRenderTarget(F,D,H)};function b(E,x){let A=t.update(w);m.defines.VSM_SAMPLES!==E.blurSamples&&(m.defines.VSM_SAMPLES=E.blurSamples,_.defines.VSM_SAMPLES=E.blurSamples,m.needsUpdate=!0,_.needsUpdate=!0),E.mapPass===null?E.mapPass=new dn(r.x,r.y,{format:lr,type:gn}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),m.uniforms.shadow_pass.value=E.map.depthTexture,m.uniforms.resolution.value.set(E.map.width,E.map.height),m.uniforms.radius.value=E.radius,n.setRenderTarget(E.mapPass),n.clear(),n.renderBufferDirect(x,null,A,m,w,null),_.uniforms.shadow_pass.value=E.mapPass.texture,_.uniforms.resolution.value.set(E.map.width,E.map.height),_.uniforms.radius.value=E.radius,n.setRenderTarget(E.map),n.clear(),n.renderBufferDirect(x,null,A,_,w,null)}function C(E,x,A,F){let D=null,H=A.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(H!==void 0)D=H;else if(D=A.isPointLight===!0?u:c,n.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let G=D.uuid,W=x.uuid,Z=d[G];Z===void 0&&(Z={},d[G]=Z);let J=Z[W];J===void 0&&(J=D.clone(),Z[W]=J,x.addEventListener("dispose",N)),D=J}if(D.visible=x.visible,D.wireframe=x.wireframe,F===na?D.side=x.shadowSide!==null?x.shadowSide:x.side:D.side=x.shadowSide!==null?x.shadowSide:g[x.side],D.alphaMap=x.alphaMap,D.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,D.map=x.map,D.clipShadows=x.clipShadows,D.clippingPlanes=x.clippingPlanes,D.clipIntersection=x.clipIntersection,D.displacementMap=x.displacementMap,D.displacementScale=x.displacementScale,D.displacementBias=x.displacementBias,D.wireframeLinewidth=x.wireframeLinewidth,D.linewidth=x.linewidth,A.isPointLight===!0&&D.isMeshDistanceMaterial===!0){let G=n.properties.get(D);G.light=A}return D}function T(E,x,A,F,D,H){if(E.visible===!1)return;if(E.layers.test(D)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&H===na)&&(!E.frustumCulled||E.intersectsFrustum(i))){E.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,E.matrixWorld);let Z=t.update(E),J=E.material;if(Array.isArray(J)){let Y=Z.groups;for(let K=0,j=Y.length;K<j;K++){let it=Y[K],ct=J[it.materialIndex];if(ct&&ct.visible){let xt=C(E,ct,F,H);E.onBeforeShadow(n,E,x,A,Z,xt,it),n.renderBufferDirect(A,null,Z,xt,E,it),E.onAfterShadow(n,E,x,A,Z,xt,it)}}}else if(J.visible){let Y=C(E,J,F,H);E.onBeforeShadow(n,E,x,A,Z,Y,null),n.renderBufferDirect(A,null,Z,Y,E,null),E.onAfterShadow(n,E,x,A,Z,Y,null)}}let W=E.children;for(let Z=0,J=W.length;Z<J;Z++)T(W[Z],x,A,F,D,H)}function N(E){E.target.removeEventListener("dispose",N);for(let A in d){let F=d[A],D=E.target.uuid;D in F&&(F[D].dispose(),delete F[D])}}}function RT(n,t){function e(){let B=!1,rt=new Ve,gt=null,St=new Ve(0,0,0,0);return{setMask:function(Nt){gt!==Nt&&!B&&(n.colorMask(Nt,Nt,Nt,Nt),gt=Nt)},setLocked:function(Nt){B=Nt},setClear:function(Nt,Ot,re,_t,fe){fe===!0&&(Nt*=_t,Ot*=_t,re*=_t),rt.set(Nt,Ot,re,_t),St.equals(rt)===!1&&(n.clearColor(Nt,Ot,re,_t),St.copy(rt))},reset:function(){B=!1,gt=null,St.set(-1,0,0,0)}}}function i(){let B=!1,rt=!1,gt=null,St=null,Nt=null;return{setReversed:function(Ot){if(rt!==Ot){let re=t.get("EXT_clip_control");Ot?re.clipControlEXT(re.LOWER_LEFT_EXT,re.ZERO_TO_ONE_EXT):re.clipControlEXT(re.LOWER_LEFT_EXT,re.NEGATIVE_ONE_TO_ONE_EXT),rt=Ot;let _t=Nt;Nt=null,this.setClear(_t)}},getReversed:function(){return rt},setTest:function(Ot){Ot?Dt(n.DEPTH_TEST):Jt(n.DEPTH_TEST)},setMask:function(Ot){gt!==Ot&&!B&&(n.depthMask(Ot),gt=Ot)},setFunc:function(Ot){if(rt&&(Ot=W_[Ot]),St!==Ot){switch(Ot){case bh:n.depthFunc(n.NEVER);break;case wh:n.depthFunc(n.ALWAYS);break;case Th:n.depthFunc(n.LESS);break;case Do:n.depthFunc(n.LEQUAL);break;case Eh:n.depthFunc(n.EQUAL);break;case Ah:n.depthFunc(n.GEQUAL);break;case Ch:n.depthFunc(n.GREATER);break;case Ph:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}St=Ot}},setLocked:function(Ot){B=Ot},setClear:function(Ot){Nt!==Ot&&(Nt=Ot,rt&&(Ot=1-Ot),n.clearDepth(Ot))},reset:function(){B=!1,gt=null,St=null,Nt=null,rt=!1}}}function r(){let B=!1,rt=null,gt=null,St=null,Nt=null,Ot=null,re=null,_t=null,fe=null;return{setTest:function(Gt){B||(Gt?Dt(n.STENCIL_TEST):Jt(n.STENCIL_TEST))},setMask:function(Gt){rt!==Gt&&!B&&(n.stencilMask(Gt),rt=Gt)},setFunc:function(Gt,ot,pe){(gt!==Gt||St!==ot||Nt!==pe)&&(n.stencilFunc(Gt,ot,pe),gt=Gt,St=ot,Nt=pe)},setOp:function(Gt,ot,pe){(Ot!==Gt||re!==ot||_t!==pe)&&(n.stencilOp(Gt,ot,pe),Ot=Gt,re=ot,_t=pe)},setLocked:function(Gt){B=Gt},setClear:function(Gt){fe!==Gt&&(n.clearStencil(Gt),fe=Gt)},reset:function(){B=!1,rt=null,gt=null,St=null,Nt=null,Ot=null,re=null,_t=null,fe=null}}}let o=new e,l=new i,c=new r,u={},d=new WeakMap,f={},g={},m={},_=new WeakMap,M=[],w=null,v=!1,y=null,b=null,C=null,T=null,N=null,E=null,x=null,A=new $t(0,0,0),F=0,D=!1,H=null,G=null,W=null,Z=null,J=null,Y=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),K=!1,j=0,it=n.getParameter(n.VERSION);it.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(it)[1]),K=j>=1):it.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(it)[1]),K=j>=2);let ct=null,xt={},bt=n.getParameter(n.SCISSOR_BOX),Bt=n.getParameter(n.VIEWPORT),nt=new Ve().fromArray(bt),Tt=new Ve().fromArray(Bt);function zt(B,rt,gt,St){let Nt=new Uint8Array(4),Ot=n.createTexture();n.bindTexture(B,Ot),n.texParameteri(B,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(B,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let re=0;re<gt;re++)B===n.TEXTURE_3D||B===n.TEXTURE_2D_ARRAY?n.texImage3D(rt,0,n.RGBA,1,1,St,0,n.RGBA,n.UNSIGNED_BYTE,Nt):n.texImage2D(rt+re,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Nt);return Ot}let Kt={};Kt[n.TEXTURE_2D]=zt(n.TEXTURE_2D,n.TEXTURE_2D,1),Kt[n.TEXTURE_CUBE_MAP]=zt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Kt[n.TEXTURE_2D_ARRAY]=zt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Kt[n.TEXTURE_3D]=zt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),o.setClear(0,0,0,1),l.setClear(1),c.setClear(0),Dt(n.DEPTH_TEST),l.setFunc(Do),Lt(!1),ce(Wf),Dt(n.CULL_FACE),Mt(Us);function Dt(B){f[B]!==!0&&(n.enable(B),f[B]=!0)}function Jt(B){f[B]!==!1&&(n.disable(B),f[B]=!1)}function ze(B,rt){return B===n.FRAMEBUFFER?m[n.DRAW_FRAMEBUFFER]===rt&&m[n.READ_FRAMEBUFFER]===rt?!1:(n.bindFramebuffer(n.FRAMEBUFFER,rt),m[n.DRAW_FRAMEBUFFER]=rt,m[n.READ_FRAMEBUFFER]=rt,!0):m[B]===rt?!1:(n.bindFramebuffer(B,rt),m[B]=rt,!0)}function jt(B){return B===n.FRAMEBUFFER&&(B=n.DRAW_FRAMEBUFFER),m[B]||null}function ge(B,rt){let gt=M,St=!1;if(B){gt=_.get(rt),gt===void 0&&(gt=[],_.set(rt,gt));let Nt=B.textures;if(gt.length!==Nt.length||gt[0]!==n.COLOR_ATTACHMENT0){for(let Ot=0,re=Nt.length;Ot<re;Ot++)gt[Ot]=n.COLOR_ATTACHMENT0+Ot;gt.length=Nt.length,St=!0}}else gt[0]!==n.BACK&&(gt[0]=n.BACK,St=!0);St&&n.drawBuffers(gt)}function Ae(B){return w!==B?(n.useProgram(B),w=B,!0):!1}let ft={[Zr]:n.FUNC_ADD,[f_]:n.FUNC_SUBTRACT,[p_]:n.FUNC_REVERSE_SUBTRACT};ft[m_]=n.MIN,ft[g_]=n.MAX;let Et={[__]:n.ZERO,[v_]:n.ONE,[x_]:n.SRC_COLOR,[qf]:n.SRC_ALPHA,[T_]:n.SRC_ALPHA_SATURATE,[b_]:n.DST_COLOR,[M_]:n.DST_ALPHA,[y_]:n.ONE_MINUS_SRC_COLOR,[Yf]:n.ONE_MINUS_SRC_ALPHA,[w_]:n.ONE_MINUS_DST_COLOR,[S_]:n.ONE_MINUS_DST_ALPHA,[E_]:n.CONSTANT_COLOR,[A_]:n.ONE_MINUS_CONSTANT_COLOR,[C_]:n.CONSTANT_ALPHA,[P_]:n.ONE_MINUS_CONSTANT_ALPHA};function Mt(B,rt,gt,St,Nt,Ot,re,_t,fe,Gt){if(B===Us){v===!0&&(Jt(n.BLEND),v=!1);return}if(v===!1&&(Dt(n.BLEND),v=!0),B!==d_){if(B!==y||Gt!==D){if((b!==Zr||N!==Zr)&&(n.blendEquation(n.FUNC_ADD),b=Zr,N=Zr),Gt)switch(B){case ia:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Xr:n.blendFunc(n.ONE,n.ONE);break;case Xf:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Zf:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:ne("WebGLState: Invalid blending: ",B);break}else switch(B){case ia:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Xr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Xf:ne("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Zf:ne("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ne("WebGLState: Invalid blending: ",B);break}C=null,T=null,E=null,x=null,A.set(0,0,0),F=0,y=B,D=Gt}return}Nt=Nt||rt,Ot=Ot||gt,re=re||St,(rt!==b||Nt!==N)&&(n.blendEquationSeparate(ft[rt],ft[Nt]),b=rt,N=Nt),(gt!==C||St!==T||Ot!==E||re!==x)&&(n.blendFuncSeparate(Et[gt],Et[St],Et[Ot],Et[re]),C=gt,T=St,E=Ot,x=re),(_t.equals(A)===!1||fe!==F)&&(n.blendColor(_t.r,_t.g,_t.b,fe),A.copy(_t),F=fe),y=B,D=!1}function Zt(B,rt){B.side===wn?Jt(n.CULL_FACE):Dt(n.CULL_FACE);let gt=B.side===Dn;rt&&(gt=!gt),Lt(gt),B.blending===ia&&B.transparent===!1?Mt(Us):Mt(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),l.setFunc(B.depthFunc),l.setTest(B.depthTest),l.setMask(B.depthWrite),o.setMask(B.colorWrite);let St=B.stencilWrite;c.setTest(St),St&&(c.setMask(B.stencilWriteMask),c.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),c.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),_e(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?Dt(n.SAMPLE_ALPHA_TO_COVERAGE):Jt(n.SAMPLE_ALPHA_TO_COVERAGE)}function Lt(B){H!==B&&(B?n.frontFace(n.CW):n.frontFace(n.CCW),H=B)}function ce(B){B!==c_?(Dt(n.CULL_FACE),B!==G&&(B===Wf?n.cullFace(n.BACK):B===h_?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Jt(n.CULL_FACE),G=B}function Yt(B){B!==W&&(K&&n.lineWidth(B),W=B)}function _e(B,rt,gt){B?(Dt(n.POLYGON_OFFSET_FILL),(Z!==rt||J!==gt)&&(Z=rt,J=gt,l.getReversed()&&(rt=-rt,gt=-gt),n.polygonOffset(rt,gt))):Jt(n.POLYGON_OFFSET_FILL)}function we(B){B?Dt(n.SCISSOR_TEST):Jt(n.SCISSOR_TEST)}function De(B){B===void 0&&(B=n.TEXTURE0+Y-1),ct!==B&&(n.activeTexture(B),ct=B)}function X(B,rt,gt){gt===void 0&&(ct===null?gt=n.TEXTURE0+Y-1:gt=ct);let St=xt[gt];St===void 0&&(St={type:void 0,texture:void 0},xt[gt]=St),(St.type!==B||St.texture!==rt)&&(ct!==gt&&(n.activeTexture(gt),ct=gt),n.bindTexture(B,rt||Kt[B]),St.type=B,St.texture=rt)}function on(){let B=xt[ct];B!==void 0&&B.type!==void 0&&(n.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function ve(){try{n.compressedTexImage2D(...arguments)}catch(B){ne("WebGLState:",B)}}function ke(){try{n.compressedTexImage3D(...arguments)}catch(B){ne("WebGLState:",B)}}function At(){try{n.texSubImage2D(...arguments)}catch(B){ne("WebGLState:",B)}}function Je(){try{n.texSubImage3D(...arguments)}catch(B){ne("WebGLState:",B)}}function Qt(){try{n.compressedTexSubImage2D(...arguments)}catch(B){ne("WebGLState:",B)}}function oe(){try{n.compressedTexSubImage3D(...arguments)}catch(B){ne("WebGLState:",B)}}function U(){try{n.texStorage2D(...arguments)}catch(B){ne("WebGLState:",B)}}function P(){try{n.texStorage3D(...arguments)}catch(B){ne("WebGLState:",B)}}function Q(){try{n.texImage2D(...arguments)}catch(B){ne("WebGLState:",B)}}function mt(){try{n.texImage3D(...arguments)}catch(B){ne("WebGLState:",B)}}function ut(B){return g[B]!==void 0?g[B]:n.getParameter(B)}function Ct(B,rt){g[B]!==rt&&(n.pixelStorei(B,rt),g[B]=rt)}function It(B){nt.equals(B)===!1&&(n.scissor(B.x,B.y,B.z,B.w),nt.copy(B))}function at(B){Tt.equals(B)===!1&&(n.viewport(B.x,B.y,B.z,B.w),Tt.copy(B))}function lt(B,rt){let gt=d.get(rt);gt===void 0&&(gt=new WeakMap,d.set(rt,gt));let St=gt.get(B);St===void 0&&(St=n.getUniformBlockIndex(rt,B.name),n.uniformBlockBinding(rt,St,St),gt.set(B,St))}function Pt(B,rt,gt){let Nt=d.get(rt).get(B);u[Nt]!==gt&&(n.bindBufferBase(n.UNIFORM_BUFFER,Nt,gt),u[Nt]=gt)}function qt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),l.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),f={},g={},ct=null,xt={},m={},u={},_=new WeakMap,M=[],w=null,v=!1,y=null,b=null,C=null,T=null,N=null,E=null,x=null,A=new $t(0,0,0),F=0,D=!1,H=null,G=null,W=null,Z=null,J=null,nt.set(0,0,n.canvas.width,n.canvas.height),Tt.set(0,0,n.canvas.width,n.canvas.height),o.reset(),l.reset(),c.reset()}return{buffers:{color:o,depth:l,stencil:c},enable:Dt,disable:Jt,bindFramebuffer:ze,getBoundFramebuffer:jt,drawBuffers:ge,useProgram:Ae,setBlending:Mt,setMaterial:Zt,setFlipSided:Lt,setCullFace:ce,setLineWidth:Yt,setPolygonOffset:_e,setScissorTest:we,activeTexture:De,bindTexture:X,unbindTexture:on,compressedTexImage2D:ve,compressedTexImage3D:ke,texImage2D:Q,texImage3D:mt,pixelStorei:Ct,getParameter:ut,updateUBOMapping:lt,uniformBlockBinding:Pt,texStorage2D:U,texStorage3D:P,texSubImage2D:At,texSubImage3D:Je,compressedTexSubImage2D:Qt,compressedTexSubImage3D:oe,scissor:It,viewport:at,reset:qt}}function IT(n,t,e,i,r,o,l){let c=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,u=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),d=new dt,f=new WeakMap,g=new Set,m,_=new WeakMap,M=new Set,w=new FinalizationRegistry(U=>M.delete(U)),v=!1;try{v=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function y(U,P){return v?new OffscreenCanvas(U,P):sl("canvas")}function b(U,P,Q){let mt=1,ut=oe(U);if((ut.width>Q||ut.height>Q)&&(mt=Q/Math.max(ut.width,ut.height)),mt<1)if(typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&U instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&U instanceof ImageBitmap||typeof VideoFrame<"u"&&U instanceof VideoFrame){let Ct=Math.floor(mt*ut.width),It=Math.floor(mt*ut.height);m===void 0&&(m=y(Ct,It));let at=P?y(Ct,It):m;return at.width=Ct,at.height=It,at.getContext("2d").drawImage(U,0,0,Ct,It),ae("WebGLRenderer: Texture has been resized from ("+ut.width+"x"+ut.height+") to ("+Ct+"x"+It+")."),at}else return"data"in U&&ae("WebGLRenderer: Image in DataTexture is too big ("+ut.width+"x"+ut.height+")."),U;return U}function C(U){return U.type===_i&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:U.generateMipmaps}function T(U){n.generateMipmap(U)}function N(U){return U.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:U.isWebGL3DRenderTarget?n.TEXTURE_3D:U.isWebGLArrayRenderTarget||U.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function E(U,P,Q,mt,ut,Ct=!1){if(U!==null){if(n[U]!==void 0)return n[U];ae("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+U+"'")}let It;mt&&(It=t.get("EXT_texture_norm16"),It||ae("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let at=P;if(P===n.RED&&(Q===n.FLOAT&&(at=n.R32F),Q===n.HALF_FLOAT&&(at=n.R16F),Q===n.UNSIGNED_BYTE&&(at=n.R8),Q===n.UNSIGNED_SHORT&&It&&(at=It.R16_EXT),Q===n.SHORT&&It&&(at=It.R16_SNORM_EXT)),P===n.RED_INTEGER&&(Q===n.UNSIGNED_BYTE&&(at=n.R8UI),Q===n.UNSIGNED_SHORT&&(at=n.R16UI),Q===n.UNSIGNED_INT&&(at=n.R32UI),Q===n.BYTE&&(at=n.R8I),Q===n.SHORT&&(at=n.R16I),Q===n.INT&&(at=n.R32I)),P===n.RG&&(Q===n.FLOAT&&(at=n.RG32F),Q===n.HALF_FLOAT&&(at=n.RG16F),Q===n.UNSIGNED_BYTE&&(at=n.RG8),Q===n.UNSIGNED_SHORT&&It&&(at=It.RG16_EXT),Q===n.SHORT&&It&&(at=It.RG16_SNORM_EXT)),P===n.RG_INTEGER&&(Q===n.UNSIGNED_BYTE&&(at=n.RG8UI),Q===n.UNSIGNED_SHORT&&(at=n.RG16UI),Q===n.UNSIGNED_INT&&(at=n.RG32UI),Q===n.BYTE&&(at=n.RG8I),Q===n.SHORT&&(at=n.RG16I),Q===n.INT&&(at=n.RG32I)),P===n.RGB_INTEGER&&(Q===n.UNSIGNED_BYTE&&(at=n.RGB8UI),Q===n.UNSIGNED_SHORT&&(at=n.RGB16UI),Q===n.UNSIGNED_INT&&(at=n.RGB32UI),Q===n.BYTE&&(at=n.RGB8I),Q===n.SHORT&&(at=n.RGB16I),Q===n.INT&&(at=n.RGB32I)),P===n.RGBA_INTEGER&&(Q===n.UNSIGNED_BYTE&&(at=n.RGBA8UI),Q===n.UNSIGNED_SHORT&&(at=n.RGBA16UI),Q===n.UNSIGNED_INT&&(at=n.RGBA32UI),Q===n.BYTE&&(at=n.RGBA8I),Q===n.SHORT&&(at=n.RGBA16I),Q===n.INT&&(at=n.RGBA32I)),P===n.RGB&&(Q===n.UNSIGNED_SHORT&&It&&(at=It.RGB16_EXT),Q===n.SHORT&&It&&(at=It.RGB16_SNORM_EXT),Q===n.UNSIGNED_INT_5_9_9_9_REV&&(at=n.RGB9_E5),Q===n.UNSIGNED_INT_10F_11F_11F_REV&&(at=n.R11F_G11F_B10F)),P===n.RGBA){let lt=Ct?il:Ee.getTransfer(ut);Q===n.FLOAT&&(at=n.RGBA32F),Q===n.HALF_FLOAT&&(at=n.RGBA16F),Q===n.UNSIGNED_BYTE&&(at=lt===Be?n.SRGB8_ALPHA8:n.RGBA8),Q===n.UNSIGNED_SHORT&&It&&(at=It.RGBA16_EXT),Q===n.SHORT&&It&&(at=It.RGBA16_SNORM_EXT),Q===n.UNSIGNED_SHORT_4_4_4_4&&(at=n.RGBA4),Q===n.UNSIGNED_SHORT_5_5_5_1&&(at=n.RGB5_A1)}return(at===n.R16F||at===n.R32F||at===n.RG16F||at===n.RG32F||at===n.RGBA16F||at===n.RGBA32F)&&t.get("EXT_color_buffer_float"),at}function x(U,P){let Q;return U?P===null||P===Gi||P===$r?Q=n.DEPTH24_STENCIL8:P===_i?Q=n.DEPTH32F_STENCIL8:P===sa&&(Q=n.DEPTH24_STENCIL8,ae("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):P===null||P===Gi||P===$r?Q=n.DEPTH_COMPONENT24:P===_i?Q=n.DEPTH_COMPONENT32F:P===sa&&(Q=n.DEPTH_COMPONENT16),Q}function A(U,P){return C(U)===!0||U.isFramebufferTexture&&U.minFilter!==un&&U.minFilter!==$n?Math.log2(Math.max(P.width,P.height))+1:U.mipmaps.length>0?U.mipmaps.length:U.isCompressedTexture&&Array.isArray(U.image)?P.mipmaps.length:1}function F(U){let P=new WeakRef(U);i.get(U).__ref=P,M.add(P),w.register(U,P,P)}function D(U){let P=i.get(U).__ref;P!==void 0&&(M.delete(P),w.unregister(P))}function H(U){W(U.target)}function G(U){Z(U.target)}function W(U){U.removeEventListener("dispose",H),D(U),Y(U),U.isVideoTexture&&f.delete(U),U.isHTMLTexture&&g.delete(U)}function Z(U){U.removeEventListener("dispose",G),D(U),j(U)}function J(){for(let U of M){let P=U.deref();P!==void 0&&(P.isRenderTarget===!0?Z(P):W(P))}M.clear(),g.clear()}function Y(U){let P=i.get(U);if(P.__webglInit===void 0)return;let Q=U.source,mt=_.get(Q);if(mt){let ut=mt[P.__cacheKey];ut.usedTimes--,ut.usedTimes===0&&K(U),Object.keys(mt).length===0&&_.delete(Q)}i.remove(U)}function K(U){let P=i.get(U);n.deleteTexture(P.__webglTexture);let Q=U.source,mt=_.get(Q);delete mt[P.__cacheKey],l.memory.textures--}function j(U){let P=i.get(U);P.__depthDisposeCallback&&P.__depthDisposeCallback();let Q=U.depthTexture;if(Q&&Q.renderTarget===U&&W(Q),U.isWebGLCubeRenderTarget)for(let ut=0;ut<6;ut++){if(Array.isArray(P.__webglFramebuffer[ut]))for(let Ct=0;Ct<P.__webglFramebuffer[ut].length;Ct++)n.deleteFramebuffer(P.__webglFramebuffer[ut][Ct]);else n.deleteFramebuffer(P.__webglFramebuffer[ut]);P.__webglDepthbuffer&&n.deleteRenderbuffer(P.__webglDepthbuffer[ut])}else{if(Array.isArray(P.__webglFramebuffer))for(let ut=0;ut<P.__webglFramebuffer.length;ut++)n.deleteFramebuffer(P.__webglFramebuffer[ut]);else n.deleteFramebuffer(P.__webglFramebuffer);if(P.__webglDepthbuffer&&n.deleteRenderbuffer(P.__webglDepthbuffer),P.__webglMultisampledFramebuffer&&n.deleteFramebuffer(P.__webglMultisampledFramebuffer),P.__webglColorRenderbuffer)for(let ut=0;ut<P.__webglColorRenderbuffer.length;ut++)P.__webglColorRenderbuffer[ut]&&n.deleteRenderbuffer(P.__webglColorRenderbuffer[ut]);P.__webglDepthRenderbuffer&&n.deleteRenderbuffer(P.__webglDepthRenderbuffer)}let mt=U.textures;for(let ut=0,Ct=mt.length;ut<Ct;ut++){let It=i.get(mt[ut]);It.__webglTexture&&(n.deleteTexture(It.__webglTexture),l.memory.textures--),i.remove(mt[ut])}i.remove(U)}let it=0;function ct(){it=0}function xt(){return it}function bt(U){it=U}function Bt(){let U=it;return U>=r.maxTextures&&ae("WebGLTextures: Trying to use "+(U+1)+" texture units while this GPU supports only "+r.maxTextures),it+=1,U}function nt(U){let P=[];return P.push(U.wrapS),P.push(U.wrapT),P.push(U.wrapR||0),P.push(U.magFilter),P.push(U.minFilter),P.push(U.anisotropy),P.push(U.internalFormat),P.push(U.format),P.push(U.type),P.push(U.generateMipmaps),P.push(U.mipmapsAutoUpdate),P.push(U.premultiplyAlpha),P.push(U.flipY),P.push(U.unpackAlignment),P.push(U.colorSpace),P.join()}function Tt(U,P){let Q=i.get(U);if(U.isVideoTexture&&Je(U),U.isRenderTargetTexture===!1&&U.isExternalTexture!==!0&&U.version>0&&Q.__version!==U.version){let mt=U.image;if(mt===null)ae("WebGLRenderer: Texture marked for update but no image data found.");else if(mt.complete===!1)ae("WebGLRenderer: Texture marked for update but image is incomplete");else{Mt(Q,U,P);return}}else U.isExternalTexture&&(Q.__webglTexture=U.sourceTexture?U.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,Q.__webglTexture,n.TEXTURE0+P)}function zt(U,P){let Q=i.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&Q.__version!==U.version){Mt(Q,U,P);return}else U.isExternalTexture&&(Q.__webglTexture=U.sourceTexture?U.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,Q.__webglTexture,n.TEXTURE0+P)}function Kt(U,P){let Q=i.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&Q.__version!==U.version){Mt(Q,U,P);return}e.bindTexture(n.TEXTURE_3D,Q.__webglTexture,n.TEXTURE0+P)}function Dt(U,P){let Q=i.get(U);if(U.version>0&&Q.__version!==U.version){Zt(Q,U,P);return}e.bindTexture(n.TEXTURE_CUBE_MAP,Q.__webglTexture,n.TEXTURE0+P)}let Jt={[Oo]:n.REPEAT,[Qi]:n.CLAMP_TO_EDGE,[Rh]:n.MIRRORED_REPEAT},ze={[un]:n.NEAREST,[su]:n.NEAREST_MIPMAP_NEAREST,[Kf]:n.NEAREST_MIPMAP_LINEAR,[$n]:n.LINEAR,[L_]:n.LINEAR_MIPMAP_NEAREST,[Yr]:n.LINEAR_MIPMAP_LINEAR},jt={[U_]:n.NEVER,[op]:n.ALWAYS,[F_]:n.LESS,[sp]:n.LEQUAL,[B_]:n.EQUAL,[rp]:n.GEQUAL,[z_]:n.GREATER,[k_]:n.NOTEQUAL};function ge(U,P){let Q=P.magFilter,mt=P.minFilter;if(P.type===_i&&P.format!==es&&P.format!==as&&t.has("OES_texture_float_linear")===!1&&((Q!==un||mt!==un&&mt!==su)&&Pi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),Q=un,mt=mt!==un&&mt!==$n&&P.mipmaps.length>0?su:un),n.texParameteri(U,n.TEXTURE_WRAP_S,Jt[P.wrapS]),n.texParameteri(U,n.TEXTURE_WRAP_T,Jt[P.wrapT]),(U===n.TEXTURE_3D||U===n.TEXTURE_2D_ARRAY)&&n.texParameteri(U,n.TEXTURE_WRAP_R,Jt[P.wrapR]),n.texParameteri(U,n.TEXTURE_MAG_FILTER,ze[Q]),n.texParameteri(U,n.TEXTURE_MIN_FILTER,ze[mt]),P.compareFunction&&(n.texParameteri(U,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(U,n.TEXTURE_COMPARE_FUNC,jt[P.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(P.magFilter===un||P.minFilter!==Kf&&P.minFilter!==Yr||P.type===_i&&t.has("OES_texture_float_linear")===!1)return;if(P.anisotropy>1||i.get(P).__currentAnisotropy){let ut=t.get("EXT_texture_filter_anisotropic");n.texParameterf(U,ut.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(P.anisotropy,r.getMaxAnisotropy())),i.get(P).__currentAnisotropy=P.anisotropy}}}function Ae(U,P){let Q=!1;U.__webglInit===void 0&&(U.__webglInit=!0,P.addEventListener("dispose",H),F(P));let mt=P.source,ut=_.get(mt);ut===void 0&&(ut={},_.set(mt,ut));let Ct=nt(P);if(Ct!==U.__cacheKey){ut[Ct]===void 0&&(ut[Ct]={texture:n.createTexture(),usedTimes:0},l.memory.textures++,Q=!0),ut[Ct].usedTimes++;let It=ut[U.__cacheKey];It!==void 0&&(ut[U.__cacheKey].usedTimes--,It.usedTimes===0&&K(P)),U.__cacheKey=Ct,U.__webglTexture=ut[Ct].texture}return Q}function ft(U,P,Q){return Math.floor(Math.floor(U/Q)/P)}function Et(U,P,Q,mt){let Ct=U.updateRanges;if(Ct.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,P.width,P.height,Q,mt,P.data);else{Ct.sort((qt,B)=>qt.start-B.start);let It=0;for(let qt=1;qt<Ct.length;qt++){let B=Ct[It],rt=Ct[qt],gt=B.start+B.count,St=ft(rt.start,P.width,4),Nt=ft(B.start,P.width,4);rt.start<=gt+1&&St===Nt&&ft(rt.start+rt.count-1,P.width,4)===St?B.count=Math.max(B.count,rt.start+rt.count-B.start):(++It,Ct[It]=rt)}Ct.length=It+1;let at=e.getParameter(n.UNPACK_ROW_LENGTH),lt=e.getParameter(n.UNPACK_SKIP_PIXELS),Pt=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,P.width);for(let qt=0,B=Ct.length;qt<B;qt++){let rt=Ct[qt],gt=Math.floor(rt.start/4),St=Math.ceil(rt.count/4),Nt=gt%P.width,Ot=Math.floor(gt/P.width),re=St,_t=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,Nt),e.pixelStorei(n.UNPACK_SKIP_ROWS,Ot),e.texSubImage2D(n.TEXTURE_2D,0,Nt,Ot,re,_t,Q,mt,P.data)}U.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,at),e.pixelStorei(n.UNPACK_SKIP_PIXELS,lt),e.pixelStorei(n.UNPACK_SKIP_ROWS,Pt)}}function Mt(U,P,Q){let mt=n.TEXTURE_2D;(P.isDataArrayTexture||P.isCompressedArrayTexture)&&(mt=n.TEXTURE_2D_ARRAY),P.isData3DTexture&&(mt=n.TEXTURE_3D);let ut=Ae(U,P),Ct=P.source;e.bindTexture(mt,U.__webglTexture,n.TEXTURE0+Q);let It=i.get(Ct);if(Ct.version!==It.__version||ut===!0){if(e.activeTexture(n.TEXTURE0+Q),(typeof ImageBitmap<"u"&&P.image instanceof ImageBitmap)===!1){let _t=Ee.getPrimaries(Ee.workingColorSpace),fe=P.colorSpace===Bs?null:Ee.getPrimaries(P.colorSpace),Gt=P.colorSpace===Bs||_t===fe?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,P.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Gt)}e.pixelStorei(n.UNPACK_ALIGNMENT,P.unpackAlignment);let lt=b(P.image,!1,r.maxTextureSize);lt=Qt(P,lt);let Pt=o.convert(P.format,P.colorSpace),qt=o.convert(P.type),B=E(P.internalFormat,Pt,qt,P.normalized,P.colorSpace,P.isVideoTexture);ge(mt,P);let rt,gt=P.mipmaps,St=P.isVideoTexture!==!0,Nt=It.__version===void 0||ut===!0,Ot=Ct.dataReady,re=A(P,lt);if(P.isDepthTexture)B=x(P.format===as,P.type),Nt&&(St?e.texStorage2D(n.TEXTURE_2D,1,B,lt.width,lt.height):e.texImage2D(n.TEXTURE_2D,0,B,lt.width,lt.height,0,Pt,qt,null));else if(P.isDataTexture)if(gt.length>0){St&&Nt&&e.texStorage2D(n.TEXTURE_2D,re,B,gt[0].width,gt[0].height);for(let _t=0,fe=gt.length;_t<fe;_t++)rt=gt[_t],St?Ot&&e.texSubImage2D(n.TEXTURE_2D,_t,0,0,rt.width,rt.height,Pt,qt,rt.data):e.texImage2D(n.TEXTURE_2D,_t,B,rt.width,rt.height,0,Pt,qt,rt.data);P.generateMipmaps=!1}else St?(Nt&&e.texStorage2D(n.TEXTURE_2D,re,B,lt.width,lt.height),Ot&&Et(P,lt,Pt,qt)):e.texImage2D(n.TEXTURE_2D,0,B,lt.width,lt.height,0,Pt,qt,lt.data);else if(P.isCompressedTexture)if(P.isCompressedArrayTexture){St&&Nt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,re,B,gt[0].width,gt[0].height,lt.depth);for(let _t=0,fe=gt.length;_t<fe;_t++)if(rt=gt[_t],P.format!==Vi)if(Pt!==null)if(St){if(Ot)if(P.layerUpdates.size>0){let Gt=gp(rt.width,rt.height,P.format,P.type);for(let ot of P.layerUpdates){let pe=rt.data.subarray(ot*Gt/rt.data.BYTES_PER_ELEMENT,(ot+1)*Gt/rt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,_t,0,0,ot,rt.width,rt.height,1,Pt,pe)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,_t,0,0,0,rt.width,rt.height,lt.depth,Pt,rt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,_t,B,rt.width,rt.height,lt.depth,0,rt.data,0,0);else ae("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else St?Ot&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,_t,0,0,0,rt.width,rt.height,lt.depth,Pt,qt,rt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,_t,B,rt.width,rt.height,lt.depth,0,Pt,qt,rt.data);P.layerUpdates.size>0&&P.clearLayerUpdates()}else{St&&Nt&&e.texStorage2D(n.TEXTURE_2D,re,B,gt[0].width,gt[0].height);for(let _t=0,fe=gt.length;_t<fe;_t++)rt=gt[_t],P.format!==Vi?Pt!==null?St?Ot&&e.compressedTexSubImage2D(n.TEXTURE_2D,_t,0,0,rt.width,rt.height,Pt,rt.data):e.compressedTexImage2D(n.TEXTURE_2D,_t,B,rt.width,rt.height,0,rt.data):ae("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):St?Ot&&e.texSubImage2D(n.TEXTURE_2D,_t,0,0,rt.width,rt.height,Pt,qt,rt.data):e.texImage2D(n.TEXTURE_2D,_t,B,rt.width,rt.height,0,Pt,qt,rt.data)}else if(P.isDataArrayTexture)if(St){if(Nt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,re,B,lt.width,lt.height,lt.depth),Ot)if(P.layerUpdates.size>0){let _t=gp(lt.width,lt.height,P.format,P.type);for(let fe of P.layerUpdates){let Gt=lt.data.subarray(fe*_t/lt.data.BYTES_PER_ELEMENT,(fe+1)*_t/lt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,fe,lt.width,lt.height,1,Pt,qt,Gt)}P.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,lt.width,lt.height,lt.depth,Pt,qt,lt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,B,lt.width,lt.height,lt.depth,0,Pt,qt,lt.data);else if(P.isData3DTexture)St?(Nt&&e.texStorage3D(n.TEXTURE_3D,re,B,lt.width,lt.height,lt.depth),Ot&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,lt.width,lt.height,lt.depth,Pt,qt,lt.data)):e.texImage3D(n.TEXTURE_3D,0,B,lt.width,lt.height,lt.depth,0,Pt,qt,lt.data);else if(P.isFramebufferTexture){if(Nt)if(St)e.texStorage2D(n.TEXTURE_2D,re,B,lt.width,lt.height);else{let _t=lt.width,fe=lt.height;for(let Gt=0;Gt<re;Gt++)e.texImage2D(n.TEXTURE_2D,Gt,B,_t,fe,0,Pt,qt,null),_t>>=1,fe>>=1}}else if(P.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let _t=n.canvas;if(_t.getAttribute("content")!=="drawable"&&_t.setAttribute("content","drawable"),lt.hasAttribute("drawable")||lt.setAttribute("drawable",""),lt.parentNode!==_t){_t.appendChild(lt),g.add(P),_t.onpaint=pe=>{let an=pe.changedElements;for(let ei of g)an.includes(ei.image)&&(ei.needsUpdate=!0)},_t.requestPaint();return}let fe;try{fe=_t.getElementImageDefaultSize(lt)}catch(pe){if(pe.name!=="InvalidStateError")throw pe;_t.requestPaint();return}let Gt=Math.ceil(fe.width),ot=Math.ceil(fe.height);if(Gt===0||ot===0)return;(Nt||U.__width!==Gt||U.__height!==ot)&&(e.texImage2D(n.TEXTURE_2D,0,n.RGBA8,Gt,ot,0,n.RGBA,n.UNSIGNED_BYTE,null),U.__width=Gt,U.__height=ot),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,lt,{width:Gt,height:ot}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(gt.length>0){if(St&&Nt){let _t=oe(gt[0]);e.texStorage2D(n.TEXTURE_2D,re,B,_t.width,_t.height)}for(let _t=0,fe=gt.length;_t<fe;_t++)rt=gt[_t],St?Ot&&e.texSubImage2D(n.TEXTURE_2D,_t,0,0,Pt,qt,rt):e.texImage2D(n.TEXTURE_2D,_t,B,Pt,qt,rt);P.generateMipmaps=!1}else if(St){if(Nt){let _t=oe(lt);e.texStorage2D(n.TEXTURE_2D,re,B,_t.width,_t.height)}Ot&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,Pt,qt,lt)}else e.texImage2D(n.TEXTURE_2D,0,B,Pt,qt,lt);C(P)&&P.mipmapsAutoUpdate===!0&&T(mt),It.__version=Ct.version,P.onUpdate&&P.onUpdate(P)}U.__version=P.version}function Zt(U,P,Q){if(P.image.length!==6)return;let mt=Ae(U,P),ut=P.source;e.bindTexture(n.TEXTURE_CUBE_MAP,U.__webglTexture,n.TEXTURE0+Q);let Ct=i.get(ut);if(ut.version!==Ct.__version||mt===!0){e.activeTexture(n.TEXTURE0+Q);let It=Ee.getPrimaries(Ee.workingColorSpace),at=P.colorSpace===Bs?null:Ee.getPrimaries(P.colorSpace),lt=P.colorSpace===Bs||It===at?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,P.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,P.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,lt);let Pt=P.isCompressedTexture||P.image[0].isCompressedTexture,qt=P.image[0]&&P.image[0].isDataTexture,B=[];for(let ot=0;ot<6;ot++)!Pt&&!qt?B[ot]=b(P.image[ot],!0,r.maxCubemapSize):B[ot]=qt?P.image[ot].image:P.image[ot],B[ot]=Qt(P,B[ot]);let rt=B[0],gt=o.convert(P.format,P.colorSpace),St=o.convert(P.type),Nt=E(P.internalFormat,gt,St,P.normalized,P.colorSpace),Ot=P.isVideoTexture!==!0,re=Ct.__version===void 0||mt===!0,_t=ut.dataReady,fe=A(P,rt);ge(n.TEXTURE_CUBE_MAP,P);let Gt;if(P.isDepthTexture){if(Nt=x(P.format===as,P.type),re)if(Ot)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,Nt,rt.width,rt.height);else for(let ot=0;ot<6;ot++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,Nt,rt.width,rt.height,0,gt,St,null)}else if(Pt){Ot&&re&&e.texStorage2D(n.TEXTURE_CUBE_MAP,fe,Nt,rt.width,rt.height);for(let ot=0;ot<6;ot++){Gt=B[ot].mipmaps;for(let pe=0;pe<Gt.length;pe++){let an=Gt[pe];P.format!==Vi?gt!==null?Ot?_t&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,pe,0,0,an.width,an.height,gt,an.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,pe,Nt,an.width,an.height,0,an.data):ae("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ot?_t&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,pe,0,0,an.width,an.height,gt,St,an.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,pe,Nt,an.width,an.height,0,gt,St,an.data)}}}else{if(Gt=P.mipmaps,Ot&&re){Gt.length>0&&fe++;let ot=oe(B[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,fe,Nt,ot.width,ot.height)}for(let ot=0;ot<6;ot++)if(qt){Ot?_t&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,0,0,B[ot].width,B[ot].height,gt,St,B[ot].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,Nt,B[ot].width,B[ot].height,0,gt,St,B[ot].data);for(let pe=0;pe<Gt.length;pe++){let ei=Gt[pe].image[ot].image;Ot?_t&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,pe+1,0,0,ei.width,ei.height,gt,St,ei.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,pe+1,Nt,ei.width,ei.height,0,gt,St,ei.data)}}else{Ot?_t&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,0,0,gt,St,B[ot]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,Nt,gt,St,B[ot]);for(let pe=0;pe<Gt.length;pe++){let an=Gt[pe];Ot?_t&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,pe+1,0,0,gt,St,an.image[ot]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ot,pe+1,Nt,gt,St,an.image[ot])}}}C(P)&&P.mipmapsAutoUpdate===!0&&T(n.TEXTURE_CUBE_MAP),Ct.__version=ut.version,P.onUpdate&&P.onUpdate(P)}U.__version=P.version}function Lt(U,P,Q,mt,ut,Ct){let It=o.convert(Q.format,Q.colorSpace),at=o.convert(Q.type),lt=E(Q.internalFormat,It,at,Q.normalized,Q.colorSpace),Pt=i.get(P),qt=i.get(Q);if(qt.__renderTarget=P,!Pt.__hasExternalTextures){let B=Math.max(1,P.width>>Ct),rt=Math.max(1,P.height>>Ct);ut===n.TEXTURE_3D||ut===n.TEXTURE_2D_ARRAY?e.texImage3D(ut,Ct,lt,B,rt,P.depth,0,It,at,null):e.texImage2D(ut,Ct,lt,B,rt,0,It,at,null)}e.bindFramebuffer(n.FRAMEBUFFER,U),At(P)?c.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,mt,ut,qt.__webglTexture,0,ke(P)):(ut===n.TEXTURE_2D||ut>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ut<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,mt,ut,qt.__webglTexture,Ct),e.bindFramebuffer(n.FRAMEBUFFER,null)}function ce(U,P,Q){if(n.bindRenderbuffer(n.RENDERBUFFER,U),P.depthBuffer){let mt=P.depthTexture,ut=mt&&mt.isDepthTexture?mt.type:null,Ct=x(P.stencilBuffer,ut),It=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;At(P)?c.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ke(P),Ct,P.width,P.height):Q?n.renderbufferStorageMultisample(n.RENDERBUFFER,ke(P),Ct,P.width,P.height):n.renderbufferStorage(n.RENDERBUFFER,Ct,P.width,P.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,It,n.RENDERBUFFER,U)}else{let mt=P.textures;for(let ut=0;ut<mt.length;ut++){let Ct=mt[ut],It=o.convert(Ct.format,Ct.colorSpace),at=o.convert(Ct.type),lt=E(Ct.internalFormat,It,at,Ct.normalized,Ct.colorSpace);At(P)?c.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ke(P),lt,P.width,P.height):Q?n.renderbufferStorageMultisample(n.RENDERBUFFER,ke(P),lt,P.width,P.height):n.renderbufferStorage(n.RENDERBUFFER,lt,P.width,P.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Yt(U,P,Q){let mt=P.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,U),!(P.depthTexture&&P.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ut=i.get(P.depthTexture);ut.__renderTarget=P;let Ct=mt?P.depthTexture.image[0]:P.depthTexture.image;(!ut.__webglTexture||Ct.width!==P.width||Ct.height!==P.height)&&(Ct.width=P.width,Ct.height=P.height,P.depthTexture.needsUpdate=!0),mt?Dt(P.depthTexture,0):Tt(P.depthTexture,0);let It=ut.__webglTexture,at=ke(P),lt=mt?n.TEXTURE_CUBE_MAP_POSITIVE_X+Q:n.TEXTURE_2D,Pt=P.depthTexture.format===as?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(P.depthTexture.format===es)At(P)?c.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Pt,lt,It,0,at):n.framebufferTexture2D(n.FRAMEBUFFER,Pt,lt,It,0);else if(P.depthTexture.format===as)At(P)?c.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Pt,lt,It,0,at):n.framebufferTexture2D(n.FRAMEBUFFER,Pt,lt,It,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function _e(U){let P=i.get(U),Q=U.isWebGLCubeRenderTarget===!0;if(P.__boundDepthTexture!==U.depthTexture){let mt=U.depthTexture;if(P.__depthDisposeCallback&&P.__depthDisposeCallback(),mt){let ut=()=>{delete P.__boundDepthTexture,delete P.__depthDisposeCallback,mt.removeEventListener("dispose",ut)};mt.addEventListener("dispose",ut),P.__depthDisposeCallback=ut}P.__boundDepthTexture=mt}if(U.depthTexture&&!P.__autoAllocateDepthBuffer)if(Q)for(let mt=0;mt<6;mt++)Yt(P.__webglFramebuffer[mt],U,mt);else U.texture.mipmaps.length>0?Yt(P.__webglFramebuffer[0],U,0):Yt(P.__webglFramebuffer,U,0);else if(Q){P.__webglDepthbuffer=[];for(let mt=0;mt<6;mt++)if(e.bindFramebuffer(n.FRAMEBUFFER,P.__webglFramebuffer[mt]),P.__webglDepthbuffer[mt]===void 0)P.__webglDepthbuffer[mt]=n.createRenderbuffer(),ce(P.__webglDepthbuffer[mt],U,!1);else{let ut=U.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ct=P.__webglDepthbuffer[mt];n.bindRenderbuffer(n.RENDERBUFFER,Ct),n.framebufferRenderbuffer(n.FRAMEBUFFER,ut,n.RENDERBUFFER,Ct)}}else if(U.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,P.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,P.__webglFramebuffer),P.__webglDepthbuffer===void 0)P.__webglDepthbuffer=n.createRenderbuffer(),ce(P.__webglDepthbuffer,U,!1);else{let ut=U.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ct=P.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Ct),n.framebufferRenderbuffer(n.FRAMEBUFFER,ut,n.RENDERBUFFER,Ct)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function we(U,P,Q){let mt=i.get(U);P!==void 0&&Lt(mt.__webglFramebuffer,U,U.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),Q!==void 0&&_e(U)}function De(U){let P=U.texture,Q=i.get(U),mt=i.get(P);U.addEventListener("dispose",G),F(U);let ut=U.textures,Ct=U.isWebGLCubeRenderTarget===!0,It=ut.length>1;if(It||(mt.__webglTexture===void 0&&(mt.__webglTexture=n.createTexture()),mt.__version=P.version,l.memory.textures++),Ct){Q.__webglFramebuffer=[];for(let at=0;at<6;at++)if(P.mipmaps.length>0){Q.__webglFramebuffer[at]=[];for(let lt=0;lt<P.mipmaps.length;lt++)Q.__webglFramebuffer[at][lt]=n.createFramebuffer()}else Q.__webglFramebuffer[at]=n.createFramebuffer()}else{if(P.mipmaps.length>0){Q.__webglFramebuffer=[];for(let at=0;at<P.mipmaps.length;at++)Q.__webglFramebuffer[at]=n.createFramebuffer()}else Q.__webglFramebuffer=n.createFramebuffer();if(It)for(let at=0,lt=ut.length;at<lt;at++){let Pt=i.get(ut[at]);Pt.__webglTexture===void 0&&(Pt.__webglTexture=n.createTexture(),l.memory.textures++)}if(U.samples>0&&At(U)===!1){Q.__webglMultisampledFramebuffer=n.createFramebuffer(),Q.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,Q.__webglMultisampledFramebuffer);for(let at=0;at<ut.length;at++){let lt=ut[at];Q.__webglColorRenderbuffer[at]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,Q.__webglColorRenderbuffer[at]);let Pt=o.convert(lt.format,lt.colorSpace),qt=o.convert(lt.type),B=E(lt.internalFormat,Pt,qt,lt.normalized,lt.colorSpace,U.isXRRenderTarget===!0),rt=ke(U);n.renderbufferStorageMultisample(n.RENDERBUFFER,rt,B,U.width,U.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+at,n.RENDERBUFFER,Q.__webglColorRenderbuffer[at])}n.bindRenderbuffer(n.RENDERBUFFER,null),U.depthBuffer&&(Q.__webglDepthRenderbuffer=n.createRenderbuffer(),ce(Q.__webglDepthRenderbuffer,U,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Ct){e.bindTexture(n.TEXTURE_CUBE_MAP,mt.__webglTexture),ge(n.TEXTURE_CUBE_MAP,P);for(let at=0;at<6;at++)if(P.mipmaps.length>0)for(let lt=0;lt<P.mipmaps.length;lt++)Lt(Q.__webglFramebuffer[at][lt],U,P,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+at,lt);else Lt(Q.__webglFramebuffer[at],U,P,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+at,0);C(P)?T(n.TEXTURE_CUBE_MAP):P.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,P.mipmaps.length-1),e.unbindTexture()}else if(It){for(let at=0,lt=ut.length;at<lt;at++){let Pt=ut[at],qt=i.get(Pt),B=n.TEXTURE_2D;(U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(B=U.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(B,qt.__webglTexture),ge(B,Pt),Lt(Q.__webglFramebuffer,U,Pt,n.COLOR_ATTACHMENT0+at,B,0),C(Pt)&&T(B)}e.unbindTexture()}else{let at=n.TEXTURE_2D;if((U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(at=U.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(at,mt.__webglTexture),ge(at,P),P.mipmaps.length>0)for(let lt=0;lt<P.mipmaps.length;lt++)Lt(Q.__webglFramebuffer[lt],U,P,n.COLOR_ATTACHMENT0,at,lt);else Lt(Q.__webglFramebuffer,U,P,n.COLOR_ATTACHMENT0,at,0);C(P)?T(at):P.mipmaps.length>0&&n.texParameteri(at,n.TEXTURE_MAX_LEVEL,P.mipmaps.length-1),e.unbindTexture()}U.depthBuffer&&_e(U)}function X(U){let P=U.textures;for(let Q=0,mt=P.length;Q<mt;Q++){let ut=P[Q];if(C(ut)&&ut.mipmapsAutoUpdate===!0){let Ct=N(U),It=i.get(ut).__webglTexture;e.bindTexture(Ct,It),T(Ct),e.unbindTexture()}}}let on=[];function ve(U){if(U.samples>0){if(At(U)===!1){let P=U.textures,Q=U.width,mt=U.height,ut=n.COLOR_BUFFER_BIT,Ct=U.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,It=i.get(U),at=P.length>1;if(at)for(let Pt=0;Pt<P.length;Pt++)e.bindFramebuffer(n.FRAMEBUFFER,It.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Pt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,It.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Pt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,It.__webglMultisampledFramebuffer),U.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,It.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,It.__webglFramebuffer);for(let Pt=0;Pt<P.length;Pt++){if(U.resolveDepthBuffer&&(U.depthBuffer&&(ut|=n.DEPTH_BUFFER_BIT),U.stencilBuffer&&U.resolveStencilBuffer&&(ut|=n.STENCIL_BUFFER_BIT)),at){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,It.__webglColorRenderbuffer[Pt]);let qt=i.get(P[Pt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,qt,0)}n.blitFramebuffer(0,0,Q,mt,0,0,Q,mt,ut,n.NEAREST),u===!0&&(on.length=0,on.push(n.COLOR_ATTACHMENT0+Pt),U.depthBuffer&&U.storeMultisampledDepthBuffer===!1&&on.push(Ct),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,on))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),at)for(let Pt=0;Pt<P.length;Pt++){e.bindFramebuffer(n.FRAMEBUFFER,It.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Pt,n.RENDERBUFFER,It.__webglColorRenderbuffer[Pt]);let qt=i.get(P[Pt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,It.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Pt,n.TEXTURE_2D,qt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,It.__webglMultisampledFramebuffer)}else if(U.depthBuffer&&U.storeMultisampledDepthBuffer===!1&&u){let P=U.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[P])}}}function ke(U){return Math.min(r.maxSamples,U.samples)}function At(U){let P=i.get(U);return U.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&P.__useRenderToTexture!==!1}function Je(U){let P=l.render.frame;f.get(U)!==P&&(f.set(U,P),U.update())}function Qt(U,P){let Q=U.colorSpace,mt=U.format,ut=U.type;return U.isCompressedTexture===!0||U.isVideoTexture===!0||Q!==nl&&Q!==Bs&&(Ee.getTransfer(Q)===Be?(mt!==Vi||ut!==oi)&&ae("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ne("WebGLTextures: Unsupported texture color space:",Q)),P}function oe(U){return typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement?(d.width=U.naturalWidth||U.width,d.height=U.naturalHeight||U.height):typeof VideoFrame<"u"&&U instanceof VideoFrame?(d.width=U.displayWidth,d.height=U.displayHeight):(d.width=U.width,d.height=U.height),d}this.allocateTextureUnit=Bt,this.resetTextureUnits=ct,this.getTextureUnits=xt,this.setTextureUnits=bt,this.setTexture2D=Tt,this.setTexture2DArray=zt,this.setTexture3D=Kt,this.setTextureCube=Dt,this.rebindTextures=we,this.setupRenderTarget=De,this.updateRenderTargetMipmap=X,this.updateMultisampleRenderTarget=ve,this.setupDepthRenderbuffer=_e,this.setupFrameBufferTexture=Lt,this.useMultisampledRTT=At,this.dispose=J}function LT(n,t){function e(i,r=Bs){let o,l=Ee.getTransfer(r);if(i===oi)return n.UNSIGNED_BYTE;if(i===ou)return n.UNSIGNED_SHORT_4_4_4_4;if(i===au)return n.UNSIGNED_SHORT_5_5_5_1;if(i===tp)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===ep)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===jf)return n.BYTE;if(i===Qf)return n.SHORT;if(i===sa)return n.UNSIGNED_SHORT;if(i===ru)return n.INT;if(i===Gi)return n.UNSIGNED_INT;if(i===_i)return n.FLOAT;if(i===gn)return n.HALF_FLOAT;if(i===np)return n.ALPHA;if(i===ip)return n.RGB;if(i===Vi)return n.RGBA;if(i===es)return n.DEPTH_COMPONENT;if(i===as)return n.DEPTH_STENCIL;if(i===lu)return n.RED;if(i===cu)return n.RED_INTEGER;if(i===lr)return n.RG;if(i===hu)return n.RG_INTEGER;if(i===uu)return n.RGBA_INTEGER;if(i===zl||i===kl||i===Gl||i===Vl)if(l===Be)if(o=t.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(i===zl)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===kl)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Gl)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Vl)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=t.get("WEBGL_compressed_texture_s3tc"),o!==null){if(i===zl)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===kl)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Gl)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Vl)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===du||i===fu||i===pu||i===mu)if(o=t.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(i===du)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===fu)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===pu)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===mu)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===gu||i===_u||i===vu||i===xu||i===yu||i===Hl||i===Mu)if(o=t.get("WEBGL_compressed_texture_etc"),o!==null){if(i===gu||i===_u)return l===Be?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(i===vu)return l===Be?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC;if(i===xu)return o.COMPRESSED_R11_EAC;if(i===yu)return o.COMPRESSED_SIGNED_R11_EAC;if(i===Hl)return o.COMPRESSED_RG11_EAC;if(i===Mu)return o.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Su||i===bu||i===wu||i===Tu||i===Eu||i===Au||i===Cu||i===Pu||i===Ru||i===Iu||i===Lu||i===Nu||i===Du||i===Ou)if(o=t.get("WEBGL_compressed_texture_astc"),o!==null){if(i===Su)return l===Be?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===bu)return l===Be?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===wu)return l===Be?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Tu)return l===Be?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Eu)return l===Be?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Au)return l===Be?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Cu)return l===Be?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Pu)return l===Be?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Ru)return l===Be?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Iu)return l===Be?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Lu)return l===Be?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Nu)return l===Be?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Du)return l===Be?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Ou)return l===Be?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Uu||i===Fu||i===Bu)if(o=t.get("EXT_texture_compression_bptc"),o!==null){if(i===Uu)return l===Be?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Fu)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Bu)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===zu||i===ku||i===Wl||i===Gu)if(o=t.get("EXT_texture_compression_rgtc"),o!==null){if(i===zu)return o.COMPRESSED_RED_RGTC1_EXT;if(i===ku)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Wl)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Gu)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===$r?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}function UT(n,t){function e(v,y){v.matrixAutoUpdate===!0&&v.updateMatrix(),y.value.copy(v.matrix)}function i(v,y){y.color.getRGB(v.fogColor.value,fp(n)),y.isFog?(v.fogNear.value=y.near,v.fogFar.value=y.far):y.isFogExp2&&(v.fogDensity.value=y.density)}function r(v,y,b,C,T){y.isNodeMaterial?y.uniformsNeedUpdate=!1:y.isMeshBasicMaterial?o(v,y):y.isMeshLambertMaterial?(o(v,y),y.envMap&&(v.envMapIntensity.value=y.envMapIntensity)):y.isMeshToonMaterial?(o(v,y),g(v,y)):y.isMeshPhongMaterial?(o(v,y),f(v,y),y.envMap&&(v.envMapIntensity.value=y.envMapIntensity)):y.isMeshStandardMaterial?(o(v,y),m(v,y),y.isMeshPhysicalMaterial&&_(v,y,T)):y.isMeshMatcapMaterial?(o(v,y),M(v,y)):y.isMeshDepthMaterial?o(v,y):y.isMeshDistanceMaterial?(o(v,y),w(v,y)):y.isMeshNormalMaterial?o(v,y):y.isLineBasicMaterial?(l(v,y),y.isLineDashedMaterial&&c(v,y)):y.isPointsMaterial?u(v,y,b,C):y.isSpriteMaterial?d(v,y):y.isShadowMaterial?(v.color.value.copy(y.color),v.opacity.value=y.opacity):y.isShaderMaterial&&(y.uniformsNeedUpdate=!1)}function o(v,y){v.opacity.value=y.opacity,y.color&&v.diffuse.value.copy(y.color),y.emissive&&v.emissive.value.copy(y.emissive).multiplyScalar(y.emissiveIntensity),y.map&&(v.map.value=y.map,e(y.map,v.mapTransform)),y.alphaMap&&(v.alphaMap.value=y.alphaMap,e(y.alphaMap,v.alphaMapTransform)),y.bumpMap&&(v.bumpMap.value=y.bumpMap,e(y.bumpMap,v.bumpMapTransform),v.bumpScale.value=y.bumpScale,y.side===Dn&&(v.bumpScale.value*=-1)),y.normalMap&&(v.normalMap.value=y.normalMap,e(y.normalMap,v.normalMapTransform),v.normalScale.value.copy(y.normalScale),y.side===Dn&&v.normalScale.value.negate()),y.displacementMap&&(v.displacementMap.value=y.displacementMap,e(y.displacementMap,v.displacementMapTransform),v.displacementScale.value=y.displacementScale,v.displacementBias.value=y.displacementBias),y.emissiveMap&&(v.emissiveMap.value=y.emissiveMap,e(y.emissiveMap,v.emissiveMapTransform)),y.specularMap&&(v.specularMap.value=y.specularMap,e(y.specularMap,v.specularMapTransform)),y.alphaTest>0&&(v.alphaTest.value=y.alphaTest);let b=t.get(y),C=b.envMap,T=b.envMapRotation;C&&(v.envMap.value=C,v.envMapRotation.value.setFromMatrix4(OT.makeRotationFromEuler(T)).transpose(),C.isCubeTexture&&C.isRenderTargetTexture===!1&&v.envMapRotation.value.premultiply(R0),v.reflectivity.value=y.reflectivity,v.ior.value=y.ior,v.refractionRatio.value=y.refractionRatio),y.lightMap&&(v.lightMap.value=y.lightMap,v.lightMapIntensity.value=y.lightMapIntensity,e(y.lightMap,v.lightMapTransform)),y.aoMap&&(v.aoMap.value=y.aoMap,v.aoMapIntensity.value=y.aoMapIntensity,e(y.aoMap,v.aoMapTransform))}function l(v,y){v.diffuse.value.copy(y.color),v.opacity.value=y.opacity,y.map&&(v.map.value=y.map,e(y.map,v.mapTransform))}function c(v,y){v.dashSize.value=y.dashSize,v.totalSize.value=y.dashSize+y.gapSize,v.scale.value=y.scale}function u(v,y,b,C){v.diffuse.value.copy(y.color),v.opacity.value=y.opacity,v.size.value=y.size*b,v.scale.value=C*.5,y.map&&(v.map.value=y.map,e(y.map,v.uvTransform)),y.alphaMap&&(v.alphaMap.value=y.alphaMap,e(y.alphaMap,v.alphaMapTransform)),y.alphaTest>0&&(v.alphaTest.value=y.alphaTest)}function d(v,y){v.diffuse.value.copy(y.color),v.opacity.value=y.opacity,v.rotation.value=y.rotation,y.map&&(v.map.value=y.map,e(y.map,v.mapTransform)),y.alphaMap&&(v.alphaMap.value=y.alphaMap,e(y.alphaMap,v.alphaMapTransform)),y.alphaTest>0&&(v.alphaTest.value=y.alphaTest)}function f(v,y){v.specular.value.copy(y.specular),v.shininess.value=Math.max(y.shininess,1e-4)}function g(v,y){y.gradientMap&&(v.gradientMap.value=y.gradientMap)}function m(v,y){v.metalness.value=y.metalness,y.metalnessMap&&(v.metalnessMap.value=y.metalnessMap,e(y.metalnessMap,v.metalnessMapTransform)),v.roughness.value=y.roughness,y.roughnessMap&&(v.roughnessMap.value=y.roughnessMap,e(y.roughnessMap,v.roughnessMapTransform)),y.envMap&&(v.envMapIntensity.value=y.envMapIntensity)}function _(v,y,b){v.ior.value=y.ior,y.diffuseRoughness>0&&(v.diffuseRoughness.value=y.diffuseRoughness,y.diffuseRoughnessMap&&(v.diffuseRoughnessMap.value=y.diffuseRoughnessMap,e(y.diffuseRoughnessMap,v.diffuseRoughnessMapTransform))),y.sheen>0&&(v.sheenColor.value.copy(y.sheenColor).multiplyScalar(y.sheen),v.sheenRoughness.value=y.sheenRoughness,y.sheenColorMap&&(v.sheenColorMap.value=y.sheenColorMap,e(y.sheenColorMap,v.sheenColorMapTransform)),y.sheenRoughnessMap&&(v.sheenRoughnessMap.value=y.sheenRoughnessMap,e(y.sheenRoughnessMap,v.sheenRoughnessMapTransform))),y.clearcoat>0&&(v.clearcoat.value=y.clearcoat,v.clearcoatRoughness.value=y.clearcoatRoughness,y.clearcoatMap&&(v.clearcoatMap.value=y.clearcoatMap,e(y.clearcoatMap,v.clearcoatMapTransform)),y.clearcoatRoughnessMap&&(v.clearcoatRoughnessMap.value=y.clearcoatRoughnessMap,e(y.clearcoatRoughnessMap,v.clearcoatRoughnessMapTransform)),y.clearcoatNormalMap&&(v.clearcoatNormalMap.value=y.clearcoatNormalMap,e(y.clearcoatNormalMap,v.clearcoatNormalMapTransform),v.clearcoatNormalScale.value.copy(y.clearcoatNormalScale),y.side===Dn&&v.clearcoatNormalScale.value.negate())),y.dispersion>0&&(v.dispersion.value=y.dispersion),y.retroreflectivity>0&&(v.retroreflectivity.value=y.retroreflectivity),y.iridescence>0&&(v.iridescence.value=y.iridescence,v.iridescenceIOR.value=y.iridescenceIOR,v.iridescenceThicknessMinimum.value=y.iridescenceThicknessMinimum,v.iridescenceThicknessMaximum.value=y.iridescenceThicknessMaximum,y.iridescenceMap&&(v.iridescenceMap.value=y.iridescenceMap,e(y.iridescenceMap,v.iridescenceMapTransform)),y.iridescenceThicknessMap&&(v.iridescenceThicknessMap.value=y.iridescenceThicknessMap,e(y.iridescenceThicknessMap,v.iridescenceThicknessMapTransform))),y.transmission>0&&(v.transmission.value=y.transmission,v.transmissionSamplerMap.value=b.texture,v.transmissionSamplerSize.value.set(b.width,b.height),y.transmissionMap&&(v.transmissionMap.value=y.transmissionMap,e(y.transmissionMap,v.transmissionMapTransform)),v.thickness.value=y.thickness,y.thicknessMap&&(v.thicknessMap.value=y.thicknessMap,e(y.thicknessMap,v.thicknessMapTransform)),v.attenuationDistance.value=y.attenuationDistance,v.attenuationColor.value.copy(y.attenuationColor)),y.anisotropy>0&&(v.anisotropyVector.value.set(y.anisotropy*Math.cos(y.anisotropyRotation),y.anisotropy*Math.sin(y.anisotropyRotation)),y.anisotropyMap&&(v.anisotropyMap.value=y.anisotropyMap,e(y.anisotropyMap,v.anisotropyMapTransform))),v.specularIntensity.value=y.specularIntensity,v.specularColor.value.copy(y.specularColor),y.specularColorMap&&(v.specularColorMap.value=y.specularColorMap,e(y.specularColorMap,v.specularColorMapTransform)),y.specularIntensityMap&&(v.specularIntensityMap.value=y.specularIntensityMap,e(y.specularIntensityMap,v.specularIntensityMapTransform))}function M(v,y){y.matcap&&(v.matcap.value=y.matcap)}function w(v,y){let b=t.get(y).light;v.referencePosition.value.setFromMatrixPosition(b.matrixWorld),v.nearDistance.value=b.shadow.camera.near,v.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function FT(n,t,e,i){let r={},o={};function l(b,C){let T=C.program;i.uniformBlockBinding(b,T,r[b.id])}function c(b,C){let T=r[b.id];T===void 0&&(M(b),T=u(b),r[b.id]=T,b.addEventListener("dispose",v));let N=C.program;i.updateUBOMapping(b,N);let E=t.render.frame;o[b.id]!==E&&(d(b),o[b.id]=E)}function u(b){let C=n.createBuffer(),T=b.__size,N=b.usage;return n.bindBuffer(n.UNIFORM_BUFFER,C),n.bufferData(n.UNIFORM_BUFFER,T,N),n.bindBuffer(n.UNIFORM_BUFFER,null),C}function d(b){let C=r[b.id],T=b.uniforms,N=b.__cache;n.bindBuffer(n.UNIFORM_BUFFER,C);for(let E=0,x=T.length;E<x;E++){let A=T[E];if(Array.isArray(A))for(let F=0,D=A.length;F<D;F++)f(A[F],E,F,N);else f(A,E,0,N)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(b,C,T,N){if(m(b,C,T,N)===!0){let E=b.__offset,x=b.value;if(Array.isArray(x)){let A=0;for(let F=0;F<x.length;F++){let D=x[F],H=w(D,!0);g(D,b.__data,A),A+=H.storage/Float32Array.BYTES_PER_ELEMENT}}else g(x,b.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,E,b.__data)}}function g(b,C,T){typeof b=="number"||typeof b=="boolean"?C[T]=b:b.isMatrix3?(C[T]=b.elements[0],C[T+1]=b.elements[1],C[T+2]=b.elements[2],C[T+3]=0,C[T+4]=b.elements[3],C[T+5]=b.elements[4],C[T+6]=b.elements[5],C[T+7]=0,C[T+8]=b.elements[6],C[T+9]=b.elements[7],C[T+10]=b.elements[8],C[T+11]=0):ArrayBuffer.isView(b)?C.set(b.subarray(0,C.length-T),T):b.toArray(C,T)}function m(b,C,T,N){let E=b.value,x=C+"_"+T;if(Array.isArray(E)){N[x]===void 0&&(N[x]=[]);let A=N[x],F=!1;for(let D=0;D<E.length;D++)_(E[D],A,D)===!0&&(F=!0);return F}return _(E,N,x)}function _(b,C,T){if(C[T]===void 0)return typeof b=="number"||typeof b=="boolean"?C[T]=b:ArrayBuffer.isView(b)?C[T]=b.slice():C[T]=b.clone(),!0;{let N=C[T];if(typeof b=="number"||typeof b=="boolean"){if(N!==b)return C[T]=b,!0}else{if(ArrayBuffer.isView(b))return!0;if(N.equals(b)===!1)return N.copy(b),!0}}return!1}function M(b){let C=b.uniforms,T=0,N=16;for(let x=0,A=C.length;x<A;x++){let F=Array.isArray(C[x])?C[x]:[C[x]];for(let D=0,H=F.length;D<H;D++){let G=F[D],W=Array.isArray(G.value)?G.value:[G.value],Z=Array.isArray(C[x])||Array.isArray(G.value),J=T;for(let K=0,j=W.length;K<j;K++){let it=W[K],ct=w(it,Z),xt=T%N,bt=xt%ct.boundary,Bt=xt+bt;T+=bt,Bt!==0&&N-Bt<ct.storage&&(T+=N-Bt),K===0&&(J=T),T+=ct.storage}let Y=G.type==="int"?Int32Array:G.type==="uint"?Uint32Array:Float32Array;G.__data=new Y((T-J)/Float32Array.BYTES_PER_ELEMENT),G.__offset=J}}let E=T%N;return E>0&&(T+=N-E),b.__size=T,b.__cache={},this}function w(b,C){let T={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(T.boundary=4,T.storage=4):b.isVector2?(T.boundary=8,T.storage=8):b.isVector3||b.isColor?(T.boundary=16,T.storage=12):b.isVector4?(T.boundary=16,T.storage=16):b.isMatrix3?(T.boundary=16,T.storage=48):b.isMatrix4?(T.boundary=16,T.storage=64):b.isTexture?ae("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(b)?(T.boundary=16,T.storage=b.byteLength):ae("WebGLRenderer: Unsupported uniform value type.",b),C===!0&&(T.boundary=16,T.storage=Math.ceil(T.storage/16)*16),T}function v(b){let C=b.target;C.removeEventListener("dispose",v),n.deleteBuffer(r[C.id]),delete r[C.id],delete o[C.id]}function y(){for(let b in r)n.deleteBuffer(r[b]);r={},o={}}return{bind:l,update:c,dispose:y}}function zT(){return ls===null&&(ls=new hl(BT,16,16,lr,gn),ls.name="DFG_LUT",ls.minFilter=$n,ls.magFilter=$n,ls.wrapS=Qi,ls.wrapT=Qi,ls.generateMipmaps=!1,ls.needsUpdate=!0),ls}var Q1,tM,eM,nM,iM,sM,rM,oM,aM,lM,cM,hM,uM,dM,fM,pM,mM,gM,_M,vM,xM,yM,MM,SM,bM,wM,TM,EM,AM,CM,PM,RM,IM,LM,NM,DM,OM,UM,FM,BM,zM,kM,GM,VM,HM,WM,XM,ZM,qM,YM,$M,JM,KM,jM,QM,tS,eS,nS,iS,sS,rS,oS,aS,lS,cS,hS,uS,dS,fS,pS,mS,gS,_S,vS,xS,yS,MS,SS,bS,wS,TS,ES,AS,CS,PS,RS,IS,LS,NS,DS,OS,US,FS,BS,zS,kS,GS,VS,HS,WS,XS,ZS,qS,YS,$S,JS,KS,jS,QS,tb,eb,nb,ib,sb,rb,ob,ab,lb,cb,hb,ub,db,fb,pb,mb,gb,_b,vb,xb,yb,Mb,Sb,bb,wb,Tb,Eb,Ab,Cb,Pb,Rb,Ib,be,Yl,Zu,Lb,e0,Nb,yp,Ft,cs,Wu,Ob,M0,n0,Gb,Vb,S0,b0,Hb,Wb,Xb,oa,nw,w0,T0,E0,A0,C0,P0,i0,s0,r0,o0,a0,Mp,Sp,bp,vp,ra,Xw,Zw,h0,Jw,Xu,nT,sT,oT,lT,hT,fT,Tp,Ep,MT,TT,ET,AT,CT,x0,Zl,xp,NT,DT,Ap,Cp,OT,R0,BT,ls,Yu,Ii=Sn(()=>{_p();_p();Q1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,tM=`#ifdef USE_ALPHAHASH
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
#endif`,eM=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,nM=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,iM=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,sM=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,rM=`#ifdef USE_AOMAP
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
#endif`,oM=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,aM=`#ifdef USE_BATCHING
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
#endif`,lM=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,cM=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,hM=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,uM=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,dM=`#ifdef USE_IRIDESCENCE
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
#endif`,fM=`#ifdef USE_BUMPMAP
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
#endif`,pM=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,mM=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,gM=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,_M=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,vM=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,xM=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,yM=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,MM=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,SM=`#define PI 3.141592653589793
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
} // validated`,bM=`vec3 transformedNormal = objectNormal;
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
#endif`,wM=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,TM=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,EM=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,AM=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,CM="gl_FragColor = linearToOutputTexel( gl_FragColor );",PM=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,RM=`#ifdef USE_ENVMAP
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
#endif`,IM=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,LM=`#ifdef USE_ENVMAP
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
#endif`,NM=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,DM=`#ifdef USE_ENVMAP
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
#endif`,OM=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,UM=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,FM=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,BM=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,zM=`#ifdef USE_GRADIENTMAP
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
}`,kM=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,GM=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,VM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,HM=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,WM=`#ifdef USE_ANISOTROPY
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
#endif`,XM=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ZM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,qM=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,YM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,$M=`PhysicalMaterial material;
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
#endif`,JM=`uniform sampler2D dfgLUT;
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
}`,KM=`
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
#endif`,jM=`#if defined( RE_IndirectDiffuse )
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
#endif`,QM=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,tS=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,eS=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,nS=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,iS=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,sS=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,rS=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,oS=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,aS=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,lS=`#if defined( USE_POINTS_UV )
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
#endif`,cS=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,hS=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,uS=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,dS=`#if defined( USE_MORPHCOLORS )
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
#endif`,fS=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,pS=`#ifdef USE_MORPHTARGETS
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
#endif`,mS=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,gS=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,_S=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,vS=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,xS=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,yS=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,MS=`#ifdef USE_NORMALMAP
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
#endif`,SS=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,bS=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,wS=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,TS=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ES=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,AS=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,CS=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,PS=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,RS=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,IS=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,LS=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,NS=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,DS=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,OS=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,US=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,FS=`float getShadowMask() {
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
}`,BS=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,zS=`#ifdef USE_SKINNING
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
#endif`,kS=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,GS=`#ifdef USE_SKINNING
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
#endif`,VS=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,HS=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,WS=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,XS=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ZS=`#ifdef USE_TRANSMISSION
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
#endif`,qS=`#ifdef USE_TRANSMISSION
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
#endif`,YS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$S=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,JS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,KS=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,jS=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,QS=`uniform sampler2D t2D;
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
}`,tb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,eb=`uniform float backgroundBlurriness;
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
}`,nb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ib=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,sb=`#include <common>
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
}`,rb=`#if DEPTH_PACKING == 3200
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
}`,ob=`#define DISTANCE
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
}`,ab=`#define DISTANCE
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
}`,lb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,cb=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,hb=`uniform float scale;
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
}`,ub=`uniform vec3 diffuse;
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
}`,db=`#include <common>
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
}`,fb=`uniform vec3 diffuse;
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
}`,pb=`#define LAMBERT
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
}`,mb=`#define LAMBERT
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
}`,gb=`#define MATCAP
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
}`,_b=`#define MATCAP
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
}`,vb=`#define NORMAL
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
}`,xb=`#define NORMAL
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
}`,yb=`#define PHONG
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
}`,Mb=`#define PHONG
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
}`,Sb=`#define STANDARD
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
}`,bb=`#define STANDARD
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
}`,wb=`#define TOON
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
}`,Tb=`#define TOON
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
}`,Eb=`uniform float size;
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
}`,Ab=`uniform vec3 diffuse;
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
}`,Cb=`#include <common>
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
}`,Pb=`uniform vec3 color;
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
}`,Rb=`uniform float rotation;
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
}`,Ib=`uniform vec3 diffuse;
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
}`,be={alphahash_fragment:Q1,alphahash_pars_fragment:tM,alphamap_fragment:eM,alphamap_pars_fragment:nM,alphatest_fragment:iM,alphatest_pars_fragment:sM,aomap_fragment:rM,aomap_pars_fragment:oM,batching_pars_vertex:aM,batching_vertex:lM,begin_vertex:cM,beginnormal_vertex:hM,bsdfs:uM,iridescence_fragment:dM,bumpmap_pars_fragment:fM,clipping_planes_fragment:pM,clipping_planes_pars_fragment:mM,clipping_planes_pars_vertex:gM,clipping_planes_vertex:_M,color_fragment:vM,color_pars_fragment:xM,color_pars_vertex:yM,color_vertex:MM,common:SM,defaultnormal_vertex:bM,displacementmap_pars_vertex:wM,displacementmap_vertex:TM,emissivemap_fragment:EM,emissivemap_pars_fragment:AM,colorspace_fragment:CM,colorspace_pars_fragment:PM,envmap_fragment:RM,envmap_common_pars_fragment:IM,envmap_pars_fragment:LM,envmap_pars_vertex:NM,envmap_physical_pars_fragment:WM,envmap_vertex:DM,fog_vertex:OM,fog_pars_vertex:UM,fog_fragment:FM,fog_pars_fragment:BM,gradientmap_pars_fragment:zM,lightmap_pars_fragment:kM,lights_lambert_fragment:GM,lights_lambert_pars_fragment:VM,lights_pars_begin:HM,lights_toon_fragment:XM,lights_toon_pars_fragment:ZM,lights_phong_fragment:qM,lights_phong_pars_fragment:YM,lights_physical_fragment:$M,lights_physical_pars_fragment:JM,lights_fragment_begin:KM,lights_fragment_maps:jM,lights_fragment_end:QM,lightprobes_pars_fragment:tS,logdepthbuf_fragment:eS,logdepthbuf_pars_fragment:nS,logdepthbuf_pars_vertex:iS,logdepthbuf_vertex:sS,map_fragment:rS,map_pars_fragment:oS,map_particle_fragment:aS,map_particle_pars_fragment:lS,metalnessmap_fragment:cS,metalnessmap_pars_fragment:hS,morphinstance_vertex:uS,morphcolor_vertex:dS,morphnormal_vertex:fS,morphtarget_pars_vertex:pS,morphtarget_vertex:mS,normal_fragment_begin:gS,normal_fragment_maps:_S,normal_pars_fragment:vS,normal_pars_vertex:xS,normal_vertex:yS,normalmap_pars_fragment:MS,clearcoat_normal_fragment_begin:SS,clearcoat_normal_fragment_maps:bS,clearcoat_pars_fragment:wS,iridescence_pars_fragment:TS,opaque_fragment:ES,packing:AS,premultiplied_alpha_fragment:CS,project_vertex:PS,dithering_fragment:RS,dithering_pars_fragment:IS,roughnessmap_fragment:LS,roughnessmap_pars_fragment:NS,shadowmap_pars_fragment:DS,shadowmap_pars_vertex:OS,shadowmap_vertex:US,shadowmask_pars_fragment:FS,skinbase_vertex:BS,skinning_pars_vertex:zS,skinning_vertex:kS,skinnormal_vertex:GS,specularmap_fragment:VS,specularmap_pars_fragment:HS,tonemapping_fragment:WS,tonemapping_pars_fragment:XS,transmission_fragment:ZS,transmission_pars_fragment:qS,uv_pars_fragment:YS,uv_pars_vertex:$S,uv_vertex:JS,worldpos_vertex:KS,background_vert:jS,background_frag:QS,backgroundCube_vert:tb,backgroundCube_frag:eb,cube_vert:nb,cube_frag:ib,depth_vert:sb,depth_frag:rb,distance_vert:ob,distance_frag:ab,equirect_vert:lb,equirect_frag:cb,linedashed_vert:hb,linedashed_frag:ub,meshbasic_vert:db,meshbasic_frag:fb,meshlambert_vert:pb,meshlambert_frag:mb,meshmatcap_vert:gb,meshmatcap_frag:_b,meshnormal_vert:vb,meshnormal_frag:xb,meshphong_vert:yb,meshphong_frag:Mb,meshphysical_vert:Sb,meshphysical_frag:bb,meshtoon_vert:wb,meshtoon_frag:Tb,points_vert:Eb,points_frag:Ab,shadow_vert:Cb,shadow_frag:Pb,sprite_vert:Rb,sprite_frag:Ib},Yl=class extends dn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},r=[i,i,i,i,i,i];this.texture=new fl(r),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new zn(5,5,5),o=new sn({name:"CubemapFromEquirect",uniforms:Jr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Dn,blending:Us});o.uniforms.tEquirect.value=e;let l=new Re(r,o),c=e.minFilter;return e.minFilter===Yr&&(e.minFilter=$n),new ea(1,10,this).update(t,l),e.minFilter=c,l.geometry.dispose(),l.material.dispose(),this}clear(t,e=!0,i=!0,r=!0){let o=t.getRenderTarget();for(let l=0;l<6;l++)t.setRenderTarget(this,l),t.clear(e,i,r);t.setRenderTarget(o)}},Zu=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new ea(1,10,null),this._boxMesh=new Re(new zn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let i;return t.mapping===Fs||t.mapping===ar?(this._cubemapMaterial===null&&(this._cubemapMaterial=t0(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Q_(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=t,this.render(e,0,i),e}render(t,e,i){let r=this._boxMesh,o=this._cubeCamera;r.material=i,o.renderTarget=t,o.activeMipmapLevel=e;let l=t.width>>e;t.viewport.set(0,0,l,l),o.update(this._renderer,r),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=t0(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Q_(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};Lb=256,e0=256,Nb=512,yp=class{constructor(t){this._cubeMapGenerator=new Zu(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,i=null){let r=e*9-1,o=(r<0?Math.max(r+1,0):Math.pow(2,r))/64,l=Math.min(Math.max(Xl(6/o),16),Lb),c=Math.min(2*l,e0),u=2/c,d=2/l,f=Math.max(Math.sqrt(Math.max(o*o-d*d/3-u*u/6,0)),.25*d);i!==null&&i.width!==l&&(i.dispose(),i=null),i===null&&(i=qu(l,!1,!1),i.texture.minFilter=$n);let g=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Db());let m=this._blurMaterial.uniforms;return m.envMap.value=g.texture,m.falloff.value=-.5/(f*f),m.level.value=Math.log2(g.width/c),m.sourceSize.value=c,m.radius.value=l>16?Math.ceil(4*f/u):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,r=t.mapping===Fs||t.mapping===ar?e[0].width||e[0].image.width:e.width/8,o=Math.min(Math.max(Xl(r),e0),Nb);return this._sourceTarget!==null&&this._sourceTarget.width!==o&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=qu(o,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};Ft={common:{diffuse:{value:new $t(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ue},alphaMap:{value:null},alphaMapTransform:{value:new ue},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ue}},envmap:{envMap:{value:null},envMapRotation:{value:new ue},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ue}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ue}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ue},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ue},normalScale:{value:new dt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ue},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ue}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ue}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ue}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new $t(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new $t(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ue},alphaTest:{value:0},uvTransform:{value:new ue}},sprite:{diffuse:{value:new $t(16777215)},opacity:{value:1},center:{value:new dt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ue},alphaMap:{value:null},alphaMapTransform:{value:new ue},alphaTest:{value:0}}},cs={basic:{uniforms:kn([Ft.common,Ft.specularmap,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.fog]),vertexShader:be.meshbasic_vert,fragmentShader:be.meshbasic_frag},lambert:{uniforms:kn([Ft.common,Ft.specularmap,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.fog,Ft.lights,{emissive:{value:new $t(0)},envMapIntensity:{value:1}}]),vertexShader:be.meshlambert_vert,fragmentShader:be.meshlambert_frag},phong:{uniforms:kn([Ft.common,Ft.specularmap,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.fog,Ft.lights,{emissive:{value:new $t(0)},specular:{value:new $t(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:be.meshphong_vert,fragmentShader:be.meshphong_frag},standard:{uniforms:kn([Ft.common,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.roughnessmap,Ft.metalnessmap,Ft.fog,Ft.lights,{emissive:{value:new $t(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:be.meshphysical_vert,fragmentShader:be.meshphysical_frag},toon:{uniforms:kn([Ft.common,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.gradientmap,Ft.fog,Ft.lights,{emissive:{value:new $t(0)}}]),vertexShader:be.meshtoon_vert,fragmentShader:be.meshtoon_frag},matcap:{uniforms:kn([Ft.common,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.fog,{matcap:{value:null}}]),vertexShader:be.meshmatcap_vert,fragmentShader:be.meshmatcap_frag},points:{uniforms:kn([Ft.points,Ft.fog]),vertexShader:be.points_vert,fragmentShader:be.points_frag},dashed:{uniforms:kn([Ft.common,Ft.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:be.linedashed_vert,fragmentShader:be.linedashed_frag},depth:{uniforms:kn([Ft.common,Ft.displacementmap]),vertexShader:be.depth_vert,fragmentShader:be.depth_frag},normal:{uniforms:kn([Ft.common,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,{opacity:{value:1}}]),vertexShader:be.meshnormal_vert,fragmentShader:be.meshnormal_frag},sprite:{uniforms:kn([Ft.sprite,Ft.fog]),vertexShader:be.sprite_vert,fragmentShader:be.sprite_frag},background:{uniforms:{uvTransform:{value:new ue},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:be.background_vert,fragmentShader:be.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ue}},vertexShader:be.backgroundCube_vert,fragmentShader:be.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:be.cube_vert,fragmentShader:be.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:be.equirect_vert,fragmentShader:be.equirect_frag},distance:{uniforms:kn([Ft.common,Ft.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:be.distance_vert,fragmentShader:be.distance_frag},shadow:{uniforms:kn([Ft.lights,Ft.fog,{color:{value:new $t(0)},opacity:{value:1}}]),vertexShader:be.shadow_vert,fragmentShader:be.shadow_frag}};cs.physical={uniforms:kn([cs.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ue},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ue},clearcoatNormalScale:{value:new dt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ue},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ue},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ue},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ue},sheen:{value:0},sheenColor:{value:new $t(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ue},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ue},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ue},transmissionSamplerSize:{value:new dt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ue},attenuationDistance:{value:0},attenuationColor:{value:new $t(0)},specularColor:{value:new $t(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ue},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ue},anisotropyVector:{value:new dt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ue}}]),vertexShader:be.meshphysical_vert,fragmentShader:be.meshphysical_frag};Wu={r:0,b:0,g:0},Ob=new Pe,M0=new ue;M0.set(-1,0,0,0,1,0,0,0,1);n0=256,Gb=3,Vb=20,S0=256,b0=16,Hb=3,Wb=new k,Xb=new $t,oa=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Zu(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,r=100,o={}){let{size:l=256,position:c=Wb}=o,u=this._renderer;this._setSize(l);let d=this._allocateTarget(),f=this._getSourceTarget(!0);e>0&&(f.texture.mipmapsAutoUpdate=!1);let g=u.autoClear,m=u.autoClearColor,_=u.autoClearDepth,M=u.autoClearStencil,w=t.background;u.autoClear=!0,u.autoClearColor=!0,u.autoClearDepth=!0,u.autoClearStencil=!0,w===null&&(t.background=u.getClearColor(Xb));let v=new ea(i,r,f);return v.position.copy(c),v.update(u,t),u.autoClear=g,u.autoClearColor=m,u.autoClearDepth=_,u.autoClearStencil=M,t.background=w,e>0&&(f.texture.mipmapsAutoUpdate=!0,this._blur(d,e)),this._applyPMREM(d),d}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(n0,Xl(t))}_fromTexture(t,e){t.mapping===Fs||t.mapping===ar?this._setSize(t.image.length===0?n0:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=qu(t,!1,!1),i=Math.log2(t)-Gb;for(let r=0;r<=i;r++)e.texture.mipmaps.push({width:t>>r,height:t>>r});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=qu(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Zb(),this._integrationMaterial=qb());let e=this._cubeSize,i=t.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;let o=this._integrationMaterial.uniforms;o.envMap.value=this._sourceTarget.texture,o.sourceLod.value=Math.log2(e/b0);for(let l=0;l<=i;l++){let c=n.lodToRoughness(l,i);if(l>i-Hb)o.roughness.value=c,this._cubeMapGenerator.render(t,l,this._integrationMaterial);else{let u=c>0?Math.log2(e)+.5*Math.log2(6/(S0*Math.pow(c,4)))+.5:0;r.roughness.value=c,r.lodBias.value=u,this._cubeMapGenerator.render(t,l,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Yb());let i=this._blurMaterial,r=i.uniforms,o=this._sourceTarget;r.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,r.envMap.value=o.texture,this._cubeMapGenerator.render(t,0,i),r.envMap.value=t.texture,this._cubeMapGenerator.render(o,0,i)}};nw={[Il]:"LINEAR_TONE_MAPPING",[Ll]:"REINHARD_TONE_MAPPING",[Nl]:"CINEON_TONE_MAPPING",[Dl]:"ACES_FILMIC_TONE_MAPPING",[qr]:"AGX_TONE_MAPPING",[Ul]:"NEUTRAL_TONE_MAPPING",[Ol]:"CUSTOM_TONE_MAPPING"};w0=new Jn,T0=new Ds(1,1),E0=new pl(1),A0=new ol,C0=new Dh,P0=new fl,i0=[],s0=[],r0=new Float32Array(16),o0=new Float32Array(9),a0=new Float32Array(4);Mp=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=bw(e.type)}},Sp=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Hw(e.type)}},bp=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let r=this.seq;for(let o=0,l=r.length;o!==l;++o){let c=r[o];c.setValue(t,e[c.id],i)}}},vp=/(\w+)(\])?(\[|\.)?/g;ra=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let l=0;l<i;++l){let c=t.getActiveUniform(e,l),u=t.getUniformLocation(e,c.name);Ww(c,u,this)}let r=[],o=[];for(let l of this.seq)l.type===t.SAMPLER_2D_SHADOW||l.type===t.SAMPLER_CUBE_SHADOW||l.type===t.SAMPLER_2D_ARRAY_SHADOW?r.push(l):o.push(l);r.length>0&&(this.seq=r.concat(o))}setValue(t,e,i,r){let o=this.map[e];o!==void 0&&o.setValue(t,i,r)}setOptional(t,e,i){let r=e[i];r!==void 0&&this.setValue(t,i,r)}static upload(t,e,i,r){for(let o=0,l=e.length;o!==l;++o){let c=e[o],u=i[c.id];u.needsUpdate!==!1&&c.setValue(t,u.value,r)}}static seqWithValue(t,e){let i=[];for(let r=0,o=t.length;r!==o;++r){let l=t[r];l.id in e&&i.push(l)}return i}};Xw=37297,Zw=0;h0=new ue;Jw={[Il]:"Linear",[Ll]:"Reinhard",[Nl]:"Cineon",[Dl]:"ACESFilmic",[qr]:"AgX",[Ul]:"Neutral",[Ol]:"Custom"};Xu=new k;nT=/^[ \t]*#include +<([\w\d./]+)>/gm;sT=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;oT={[Wr]:"SHADOWMAP_TYPE_PCF",[na]:"SHADOWMAP_TYPE_VSM"};lT={[ar]:"ENVMAP_MODE_REFRACTION"};hT={[$f]:"ENVMAP_BLENDING_MULTIPLY",[R_]:"ENVMAP_BLENDING_MIX",[I_]:"ENVMAP_BLENDING_ADD"};fT=0,Tp=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let r=this._getShaderCacheForMaterial(t);return r.has(e)===!1&&(r.add(e),e.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Ep(t),e.set(t,i)),i}},Ep=class{constructor(t){this.id=fT++,this.code=t,this.usedTimes=0}};MT=0;TT=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ET=`uniform sampler2D shadow_pass;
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
}`,AT=[new k(1,0,0),new k(-1,0,0),new k(0,1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1)],CT=[new k(0,-1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1),new k(0,-1,0),new k(0,-1,0)],x0=new Pe,Zl=new k,xp=new k;NT=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,DT=`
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

}`,Ap=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new ml(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new sn({vertexShader:NT,fragmentShader:DT,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Re(new Cn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Cp=class extends ns{constructor(t,e){super();let i=this,r=null,o=1,l=null,c="local-floor",u=1,d=null,f=null,g=null,m=null,_=null,M=null,w=typeof XRWebGLBinding<"u",v=new Ap,y={},b=e.getContextAttributes(),C=null,T=null,N=[],E=[],x=new dt,A=null,F=null,D=new Fn;D.viewport=new Ve;let H=new Fn;H.viewport=new Ve;let G=[D,H],W=new iu,Z=null,J=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(nt){let Tt=N[nt];return Tt===void 0&&(Tt=new Go,N[nt]=Tt),Tt.getTargetRaySpace()},this.getControllerGrip=function(nt){let Tt=N[nt];return Tt===void 0&&(Tt=new Go,N[nt]=Tt),Tt.getGripSpace()},this.getHand=function(nt){let Tt=N[nt];return Tt===void 0&&(Tt=new Go,N[nt]=Tt),Tt.getHandSpace()};function Y(nt){let Tt=E.indexOf(nt.inputSource);if(Tt===-1)return;let zt=N[Tt];zt!==void 0&&(zt.update(nt.inputSource,nt.frame,d||l),zt.dispatchEvent({type:nt.type,data:nt.inputSource}))}function K(){r.removeEventListener("select",Y),r.removeEventListener("selectstart",Y),r.removeEventListener("selectend",Y),r.removeEventListener("squeeze",Y),r.removeEventListener("squeezestart",Y),r.removeEventListener("squeezeend",Y),r.removeEventListener("end",K),r.removeEventListener("inputsourceschange",j);for(let nt=0;nt<N.length;nt++){let Tt=E[nt];Tt!==null&&(E[nt]=null,N[nt].disconnect(Tt))}Z=null,J=null,v.reset();for(let nt in y)delete y[nt];if(t.setRenderTarget(C),_=null,m=null,g=null,r=null,T=null,Bt.stop(),i.isPresenting=!1,t.setPixelRatio(A),t.setSize(x.width,x.height,!1),F!==null){let nt=F.camera;nt.fov=F.fov,nt.zoom=F.zoom,nt.updateProjectionMatrix(),F=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(nt){o=nt,i.isPresenting===!0&&ae("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(nt){c=nt,i.isPresenting===!0&&ae("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return d||l},this.setReferenceSpace=function(nt){d=nt},this.getBaseLayer=function(){return m!==null?m:_},this.getBinding=function(){return g===null&&w&&(g=new XRWebGLBinding(r,e)),g},this.getFrame=function(){return M},this.getSession=function(){return r},this.setSession=async function(nt){if(r=nt,r!==null){if(C=t.getRenderTarget(),r.addEventListener("select",Y),r.addEventListener("selectstart",Y),r.addEventListener("selectend",Y),r.addEventListener("squeeze",Y),r.addEventListener("squeezestart",Y),r.addEventListener("squeezeend",Y),r.addEventListener("end",K),r.addEventListener("inputsourceschange",j),b.xrCompatible!==!0&&await e.makeXRCompatible(),A=t.getPixelRatio(),t.getSize(x),w&&"createProjectionLayer"in XRWebGLBinding.prototype){let zt=null,Kt=null,Dt=null;b.depth&&(Dt=b.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,zt=b.stencil?as:es,Kt=b.stencil?$r:Gi);let Jt={colorFormat:e.RGBA8,depthFormat:Dt,scaleFactor:o};g=this.getBinding(),m=g.createProjectionLayer(Jt),r.updateRenderState({layers:[m]}),t.setPixelRatio(1),t.setSize(m.textureWidth,m.textureHeight,!1),T=new dn(m.textureWidth,m.textureHeight,{format:Vi,type:oi,depthTexture:new Ds(m.textureWidth,m.textureHeight,Kt,void 0,void 0,void 0,void 0,void 0,void 0,zt),stencilBuffer:b.stencil,colorSpace:t.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}else{let zt={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:o};_=new XRWebGLLayer(r,e,zt),r.updateRenderState({baseLayer:_}),t.setPixelRatio(1),t.setSize(_.framebufferWidth,_.framebufferHeight,!1),T=new dn(_.framebufferWidth,_.framebufferHeight,{format:Vi,type:oi,colorSpace:t.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:_.ignoreDepthValues===!1,resolveStencilBuffer:_.ignoreDepthValues===!1,storeMultisampledDepthBuffer:_.ignoreDepthValues===!1,storeMultisampledStencilBuffer:_.ignoreDepthValues===!1})}T.isXRRenderTarget=!0,this.setFoveation(u),d=null,l=await r.requestReferenceSpace(c),Bt.setContext(r),Bt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function j(nt){for(let Tt=0;Tt<nt.removed.length;Tt++){let zt=nt.removed[Tt],Kt=E.indexOf(zt);Kt>=0&&(E[Kt]=null,N[Kt].disconnect(zt))}for(let Tt=0;Tt<nt.added.length;Tt++){let zt=nt.added[Tt],Kt=E.indexOf(zt);if(Kt===-1){for(let Jt=0;Jt<N.length;Jt++)if(Jt>=E.length){E.push(zt),Kt=Jt;break}else if(E[Jt]===null){E[Jt]=zt,Kt=Jt;break}if(Kt===-1)break}let Dt=N[Kt];Dt&&Dt.connect(zt)}}function it(nt,Tt){Tt===null?nt.matrixWorld.copy(nt.matrix):nt.matrixWorld.multiplyMatrices(Tt.matrixWorld,nt.matrix),nt.matrixWorldInverse.copy(nt.matrixWorld).invert()}this.updateCamera=function(nt){if(r===null)return;let Tt=nt.near,zt=nt.far;v.texture!==null&&(v.depthNear>0&&(Tt=v.depthNear),v.depthFar>0&&(zt=v.depthFar)),W.near=H.near=D.near=Tt,W.far=H.far=D.far=zt,(Z!==W.near||J!==W.far)&&(r.updateRenderState({depthNear:W.near,depthFar:W.far}),Z=W.near,J=W.far),W.layers.mask=nt.layers.mask|6,D.layers.mask=W.layers.mask&-5,H.layers.mask=W.layers.mask&-3;let Kt=nt.parent,Dt=W.cameras;it(W,Kt);for(let Jt=0;Jt<Dt.length;Jt++)it(Dt[Jt],Kt);W.projectionMatrix.copy(D.projectionMatrix),W.projectionMatrixInverse.copy(D.projectionMatrixInverse),F===null&&nt.isPerspectiveCamera&&(F={camera:nt,fov:nt.fov,zoom:nt.zoom}),ct(nt,W,Kt)};function ct(nt,Tt,zt){zt===null?nt.matrix.copy(Tt.matrixWorld):(nt.matrix.copy(zt.matrixWorld),nt.matrix.invert(),nt.matrix.multiply(Tt.matrixWorld)),nt.matrix.decompose(nt.position,nt.quaternion,nt.scale),nt.updateMatrixWorld(!0),nt.projectionMatrix.copy(Tt.projectionMatrix),nt.projectionMatrixInverse.copy(Tt.projectionMatrixInverse),nt.isPerspectiveCamera&&(nt.fov=Bo*2*Math.atan(1/nt.projectionMatrix.elements[5]),nt.zoom=1)}this.getCamera=function(){return W},this.getFoveation=function(){if(!(m===null&&_===null))return u},this.setFoveation=function(nt){u=nt,m!==null&&(m.fixedFoveation=nt),_!==null&&_.fixedFoveation!==void 0&&(_.fixedFoveation=nt)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(W)},this.getCameraTexture=function(nt){return y[nt]};let xt=null;function bt(nt,Tt){if(f=Tt.getViewerPose(d||l),M=Tt,f!==null){let zt=f.views;_!==null&&(t.setRenderTargetFramebuffer(T,_.framebuffer),t.setRenderTarget(T));let Kt=!1;zt.length!==W.cameras.length&&(W.cameras.length=0,Kt=!0);for(let jt=0;jt<zt.length;jt++){let ge=zt[jt],Ae=null;if(_!==null)Ae=_.getViewport(ge);else{let Et=g.getViewSubImage(m,ge);Ae=Et.viewport,jt===0&&(t.setRenderTargetTextures(T,Et.colorTexture,Et.depthStencilTexture),t.setRenderTarget(T))}let ft=G[jt];ft===void 0&&(ft=new Fn,ft.layers.enable(jt),ft.viewport=new Ve,G[jt]=ft),ft.matrix.fromArray(ge.transform.matrix),ft.matrix.decompose(ft.position,ft.quaternion,ft.scale),ft.projectionMatrix.fromArray(ge.projectionMatrix),ft.projectionMatrixInverse.copy(ft.projectionMatrix).invert(),ft.viewport.set(Ae.x,Ae.y,Ae.width,Ae.height),jt===0&&(W.matrix.copy(ft.matrix),W.matrix.decompose(W.position,W.quaternion,W.scale)),Kt===!0&&W.cameras.push(ft)}let Dt=r.enabledFeatures;if(Dt&&Dt.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&w){g=i.getBinding();let jt=g.getDepthInformation(zt[0]);jt&&jt.isValid&&jt.texture&&v.init(jt,r.renderState)}if(Dt&&Dt.includes("camera-access")&&w){t.state.unbindTexture(),g=i.getBinding();for(let jt=0;jt<zt.length;jt++){let ge=zt[jt].camera;if(ge){let Ae=y[ge];Ae||(Ae=new ml,y[ge]=Ae);let ft=g.getCameraImage(ge);Ae.sourceTexture=ft}}}}for(let zt=0;zt<N.length;zt++){let Kt=E[zt],Dt=N[zt];Kt!==null&&Dt!==void 0&&Dt.update(Kt,Tt,d||l)}xt&&xt(nt,Tt),Tt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Tt}),M=null}let Bt=new y0;Bt.setAnimationLoop(bt),this.setAnimationLoop=function(nt){xt=nt},this.dispose=function(){}}},OT=new Pe,R0=new ue;R0.set(-1,0,0,0,1,0,0,0,1);BT=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ls=null;Yu=class{constructor(t={}){let{canvas:e=G_(),context:i=null,depth:r=!0,stencil:o=!1,alpha:l=!1,antialias:c=!1,premultipliedAlpha:u=!0,preserveDrawingBuffer:d=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:g=!1,reversedDepthBuffer:m=!1,outputBufferType:_=oi}=t;this.isWebGLRenderer=!0;let M;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");M=i.getContextAttributes().alpha}else M=l;let w=_,v=new Set([uu,hu,cu]),y=new Set([oi,Gi,sa,$r,ou,au]),b=new Uint32Array(4),C=new Int32Array(4),T={textures:[],min:[],max:[],resolution:[],intensity:[]},N=null,E=null,x=[],A=[],F=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=os,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let D=this,H=!1,G=null,W=null,Z=null,J=null;this._outputColorSpace=cn;let Y=0,K=0,j=null,it=-1,ct=null,xt=new Ve,bt=new Ve,Bt=null,nt=new $t(0),Tt=0,zt=e.width,Kt=e.height,Dt=1,Jt=null,ze=null,jt=new Ve(0,0,zt,Kt),ge=new Ve(0,0,zt,Kt),Ae=!1,ft=new nr,Et=new Uh,Mt=!1,Zt=!1,Lt=new Pe,ce=new k,Yt=new Ve,_e={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},we=!1;function De(){return j===null?Dt:1}let X=i;function on(R,V){return e.getContext(R,V)}let ve,ke,At,Je,Qt,oe,U,P,Q,mt,ut,Ct,It,at,lt,Pt,qt,B,rt,gt,St,Nt,Ot;try{let R={alpha:!0,depth:r,stencil:o,antialias:c,premultipliedAlpha:u,preserveDrawingBuffer:d,powerPreference:f,failIfMajorPerformanceCaveat:g};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",fe,!1),e.addEventListener("webglcontextrestored",Gt,!1),e.addEventListener("webglcontextcreationerror",ot,!1),X===null){let V="webgl2";if(X=on(V,R),X===null)throw on(V)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}re()}catch(R){throw e.removeEventListener("webglcontextlost",fe,!1),e.removeEventListener("webglcontextrestored",Gt,!1),e.removeEventListener("webglcontextcreationerror",ot,!1),ne("WebGLRenderer: "+R.message),R}function re(){ve=new Jb(X),ve.init(),St=new LT(X,ve),ke=new zb(X,ve,t,St),At=new RT(X,ve),ke.reversedDepthBuffer&&m&&At.buffers.depth.setReversed(!0),W=X.createFramebuffer(),Z=X.createFramebuffer(),J=X.createFramebuffer(),Je=new Qb(X),Qt=new gT,oe=new IT(X,ve,At,Qt,ke,St,Je),U=new $b(D),P=new j1(X),Nt=new Fb(X,P),Q=new Kb(X,P,Je,Nt),mt=new ew(X,Q,P,Nt,Je),B=new tw(X,ke,oe),lt=new kb(Qt),ut=new mT(D,U,ve,ke,Nt,lt),Ct=new UT(D,Qt),It=new vT,at=new wT(ve),qt=new Ub(D,U,At,mt,M,u),Pt=new PT(D,mt,ke),Ot=new FT(X,Je,ke,At),rt=new Bb(X,ve,Je),gt=new jb(X,ve,Je),Je.programs=ut.programs,D.capabilities=ke,D.extensions=ve,D.properties=Qt,D.renderLists=It,D.shadowMap=Pt,D.state=At,D.info=Je}w!==oi&&(F=new iw(w,e.width,e.height,c,r,o));let _t=new Cp(D,X);this.xr=_t,this.getContext=function(){return X},this.getContextAttributes=function(){return X.getContextAttributes()},this.forceContextLoss=function(){let R=ve.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=ve.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return Dt},this.setPixelRatio=function(R){R===void 0||R===Dt||(Dt=R,this.setSize(zt,Kt,!1))},this.getSize=function(R){return R.set(zt,Kt)},this.setSize=function(R,V,$=!0){if(_t.isPresenting){ae("WebGLRenderer: Can't change size while VR device is presenting.");return}zt=R,Kt=V,e.width=Math.floor(R*Dt),e.height=Math.floor(V*Dt),$===!0&&(e.style.width=R+"px",e.style.height=V+"px"),F!==null&&F.setSize(e.width,e.height),this.setViewport(0,0,R,V)},this.getDrawingBufferSize=function(R){return R.set(zt*Dt,Kt*Dt).floor()},this.setDrawingBufferSize=function(R,V,$){zt=R,Kt=V,Dt=$,e.width=Math.floor(R*$),e.height=Math.floor(V*$),F!==null&&F.setSize(e.width,e.height),this.setViewport(0,0,R,V)},this.setEffects=function(R){if(w===oi){ne("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let V=0;V<R.length;V++)if(R[V].isOutputPass===!0){ae("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}F.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(xt)},this.getViewport=function(R){return R.copy(jt)},this.setViewport=function(R,V,$,q){R.isVector4?jt.set(R.x,R.y,R.z,R.w):jt.set(R,V,$,q),At.viewport(xt.copy(jt).multiplyScalar(De()).round())},this.getScissor=function(R){return R.copy(ge)},this.setScissor=function(R,V,$,q){R.isVector4?ge.set(R.x,R.y,R.z,R.w):ge.set(R,V,$,q),At.scissor(bt.copy(ge).multiplyScalar(De()).round())},this.getScissorTest=function(){return Ae},this.setScissorTest=function(R){At.setScissorTest(Ae=R)},this.setOpaqueSort=function(R){Jt=R},this.setTransparentSort=function(R){ze=R},this.getClearColor=function(R){return R.copy(qt.getClearColor())},this.setClearColor=function(){qt.setClearColor(...arguments)},this.getClearAlpha=function(){return qt.getClearAlpha()},this.setClearAlpha=function(){qt.setClearAlpha(...arguments)},this.clear=function(R=!0,V=!0,$=!0){let q=0;if(R){let tt=!1;if(j!==null){let wt=j.texture.format;tt=v.has(wt)}if(tt){let wt=j.texture.type,Vt=y.has(wt),Rt=qt.getClearColor(),pt=qt.getClearAlpha(),Ut=Rt.r,ee=Rt.g,xe=Rt.b;Vt?(b[0]=Ut,b[1]=ee,b[2]=xe,b[3]=pt,X.clearBufferuiv(X.COLOR,0,b)):(C[0]=Ut,C[1]=ee,C[2]=xe,C[3]=pt,X.clearBufferiv(X.COLOR,0,C))}else q|=X.COLOR_BUFFER_BIT}V&&(q|=X.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),$&&(q|=X.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),q!==0&&X.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(R){R.setRenderer(this),G=R},this.dispose=function(){e.removeEventListener("webglcontextlost",fe,!1),e.removeEventListener("webglcontextrestored",Gt,!1),e.removeEventListener("webglcontextcreationerror",ot,!1),F!==null&&F.dispose(),qt.dispose(),It.dispose(),at.dispose(),oe.dispose(),Qt.dispose(),U.dispose(),mt.dispose(),Q.dispose(),Nt.dispose(),Ot.dispose(),ut.dispose(),_t.dispose(),_t.removeEventListener("sessionstart",Ms),_t.removeEventListener("sessionend",Ra),Ss.stop()};function fe(R){R.preventDefault(),rl("WebGLRenderer: Context Lost."),H=!0}function Gt(){rl("WebGLRenderer: Context Restored."),H=!1;let R=Je.autoReset,V=Pt.enabled,$=Pt.autoUpdate,q=Pt.needsUpdate,tt=Pt.type;re(),Je.autoReset=R,Pt.enabled=V,Pt.autoUpdate=$,Pt.needsUpdate=q,Pt.type=tt}function ot(R){ne("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function pe(R){let V=R.target;V.removeEventListener("dispose",pe),an(V)}function an(R){ei(R),Qt.remove(R)}function ei(R){let V=Qt.get(R).programs;V!==void 0&&(V.forEach(function($){ut.releaseProgram($)}),(R.isShaderMaterial||R.isNodeMaterial)&&ut.releaseShaderCache(R))}this.renderBufferDirect=function(R,V,$,q,tt,wt){V===null&&(V=_e);let Vt=tt.isMesh&&tt.matrixWorld.determinantAffine()<0,Rt=kd(R,V,$,q,tt);At.setMaterial(q,Vt);let pt=$.index,Ut=1;if(q.wireframe===!0){if(pt=Q.getWireframeAttribute($),pt===void 0)return;Ut=2}let ee=$.drawRange,xe=$.attributes.position,kt=ee.start*Ut,ye=(ee.start+ee.count)*Ut;wt!==null&&(kt=Math.max(kt,wt.start*Ut),ye=Math.min(ye,(wt.start+wt.count)*Ut)),pt!==null?(kt=Math.max(kt,0),ye=Math.min(ye,pt.count)):xe!=null&&(kt=Math.max(kt,0),ye=Math.min(ye,xe.count));let qe=ye-kt;if(qe<0||qe===1/0)return;Nt.setup(tt,q,Rt,$,pt);let Oe,he=rt;if(pt!==null&&(Oe=P.get(pt),he=gt,he.setIndex(Oe)),tt.isMesh)q.wireframe===!0?(At.setLineWidth(q.wireframeLinewidth*De()),he.setMode(X.LINES)):he.setMode(X.TRIANGLES);else if(tt.isLine){let nn=q.linewidth;nn===void 0&&(nn=1),At.setLineWidth(nn*De()),tt.isLineSegments?he.setMode(X.LINES):tt.isLineLoop?he.setMode(X.LINE_LOOP):he.setMode(X.LINE_STRIP)}else tt.isPoints?he.setMode(X.POINTS):tt.isSprite&&he.setMode(X.TRIANGLES);if(tt.isBatchedMesh)if(ve.get("WEBGL_multi_draw"))he.renderMultiDraw(tt._multiDrawStarts,tt._multiDrawCounts,tt._multiDrawCount);else{let nn=tt._multiDrawStarts,Wt=tt._multiDrawCounts,pn=tt._multiDrawCount,Ie=pt?P.get(pt).bytesPerElement:1,ci=Qt.get(q).currentProgram.getUniforms();for(let yn=0;yn<pn;yn++)ci.setValue(X,"_gl_DrawID",yn),he.render(nn[yn]/Ie,Wt[yn])}else if(tt.isInstancedMesh)he.renderInstances(kt,qe,tt.count);else if($.isInstancedBufferGeometry){let nn=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,Wt=Math.min($.instanceCount,nn);he.renderInstances(kt,qe,Wt)}else he.render(kt,qe)};function Pa(R,V,$,q){G!==null&&R.isNodeMaterial&&G.setObject(q,R),Mt===!0&&lt.setState(R,$,!1),R.transparent===!0&&R.side===wn&&R.forceSinglePass===!1?(R.side=Dn,R.needsUpdate=!0,Ar(R,V,q),R.side=or,R.needsUpdate=!0,Ar(R,V,q),R.side=wn):Ar(R,V,q)}this.compile=function(R,V,$=null){$===null&&($=R),G!==null&&G.renderStart(R,V,$),E=at.get($),E.init(V),A.push(E),$.traverseVisible(function(tt){tt.isLight&&tt.layers.test(V.layers)&&(E.pushLight(tt),tt.castShadow&&E.pushShadow(tt))}),R!==$&&R.traverseVisible(function(tt){tt.isLight&&tt.layers.test(V.layers)&&(E.pushLight(tt),tt.castShadow&&E.pushShadow(tt))}),E.setupLights(),G!==null&&G.updateLights(E.state.lightsArray),Zt=this.localClippingEnabled,Mt=lt.init(this.clippingPlanes,Zt),Mt===!0&&lt.setGlobalState(this.clippingPlanes,V),G!==null&&Pt.render(E.state.shadowsArray,$,V);let q=new Set;return R.traverse(function(tt){if(!(tt.isMesh||tt.isPoints||tt.isLine||tt.isSprite))return;let wt=tt.material;if(wt)if(Array.isArray(wt))for(let Vt=0;Vt<wt.length;Vt++){let Rt=wt[Vt];Pa(Rt,$,V,tt),q.add(Rt)}else Pa(wt,$,V,tt),q.add(wt)}),E=A.pop(),G!==null&&G.renderEnd(),q},this.compileAsync=function(R,V,$=null){let q=this.compile(R,V,$);return new Promise(tt=>{function wt(){if(q.forEach(function(Vt){let pt=Qt.get(Vt).currentProgram;(pt===void 0||pt.isReady())&&q.delete(Vt)}),q.size===0){tt(R);return}setTimeout(wt,10)}ve.get("KHR_parallel_shader_compile")!==null?wt():setTimeout(wt,10)})};let wr=null;function wc(R){wr&&wr(R)}function Ms(){Ss.stop()}function Ra(){Ss.start()}let Ss=new y0;Ss.setAnimationLoop(wc),typeof self<"u"&&Ss.setContext(self),this.setAnimationLoop=function(R){wr=R,_t.setAnimationLoop(R),R===null?Ss.stop():Ss.start()},_t.addEventListener("sessionstart",Ms),_t.addEventListener("sessionend",Ra),this.render=function(R,V){if(V!==void 0&&V.isCamera!==!0){ne("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(H===!0)return;G!==null&&G.renderStart(R,V);let $=_t.enabled===!0&&_t.isPresenting===!0,q=F!==null&&(j===null||$)&&F.begin(D,j);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),_t.enabled===!0&&_t.isPresenting===!0&&(F===null||F.isCompositing()===!1)&&(_t.cameraAutoUpdate===!0&&_t.updateCamera(V),V=_t.getCamera()),R.isScene===!0&&R.onBeforeRender(D,R,V,j),E=at.get(R,A.length),E.init(V),E.state.textureUnits=oe.getTextureUnits(),A.push(E),Lt.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),V.isArrayCamera?Et.setFromArrayCamera(V):ft.setFromProjectionMatrix(Lt,Ci,V.reversedDepth),Zt=this.localClippingEnabled,Mt=lt.init(this.clippingPlanes,Zt),N=It.get(R,x.length),N.init(),x.push(N),this.info.render.frame++,_t.enabled===!0&&_t.isPresenting===!0){let Vt=D.xr.getDepthSensingMesh();Vt!==null&&Ia(Vt,V,-1/0,D.sortObjects)}Ia(R,V,0,D.sortObjects),N.finish(),G!==null&&G.updateLights(E.state.lightsArray),D.sortObjects===!0&&N.sort(Jt,ze),we=_t.enabled===!1||_t.isPresenting===!1||_t.hasDepthSensing()===!1,we&&qt.addToRenderList(N,R),this.info.autoReset===!0&&this.info.reset(),Mt===!0&&lt.beginShadows();let tt=E.state.shadowsArray;if(Pt.render(tt,R,V),Mt===!0&&lt.endShadows(),(q&&F.hasRenderPass())===!1){let Vt=N.opaque,Rt=N.transmissive;if(E.setupLights(),V.isArrayCamera){let pt=V.cameras;if(Rt.length>0)for(let Ut=0,ee=pt.length;Ut<ee;Ut++){let xe=pt[Ut];Ec(Vt,Rt,R,xe)}we&&qt.render(R);for(let Ut=0,ee=pt.length;Ut<ee;Ut++){let xe=pt[Ut];Tc(N,R,xe,xe.viewport)}}else Rt.length>0&&Ec(Vt,Rt,R,V),we&&qt.render(R),Tc(N,R,V)}j!==null&&K===0&&(oe.updateMultisampleRenderTarget(j),oe.updateRenderTargetMipmap(j)),q&&F.end(D),R.isScene===!0&&R.onAfterRender(D,R,V),Nt.resetDefaultState(),it=-1,ct=null,A.pop(),A.length>0?(E=A[A.length-1],oe.setTextureUnits(E.state.textureUnits),Mt===!0&&lt.setGlobalState(D.clippingPlanes,E.state.camera)):E=null,x.pop(),x.length>0?N=x[x.length-1]:N=null,G!==null&&G.renderEnd()};function Ia(R,V,$,q){if(R.visible===!1)return;if(R.layers.test(V.layers)){if(R.isGroup)$=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(V);else if(R.isLight)E.pushLight(R),R.castShadow&&E.pushShadow(R);else if(R.isSprite){let Vt=V.isArrayCamera?Et:ft;if(!R.frustumCulled||R.intersectsFrustum(Vt)){q&&Yt.setFromMatrixPosition(R.matrixWorld).applyMatrix4(Lt);let Rt=mt.update(R),pt=R.material;pt.visible&&N.push(R,Rt,pt,$,Yt.z,null,V)}}else if(R.isMesh||R.isLine||R.isPoints){let Vt=V.isArrayCamera?Et:ft;if(!R.frustumCulled||R.intersectsFrustum(Vt)){let Rt=mt.update(R),pt=R.material;if(q&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Yt.copy(R.boundingSphere.center)):(Rt.boundingSphere===null&&Rt.computeBoundingSphere(),Yt.copy(Rt.boundingSphere.center)),Yt.applyMatrix4(R.matrixWorld).applyMatrix4(Lt)),Array.isArray(pt)){let Ut=Rt.groups;for(let ee=0,xe=Ut.length;ee<xe;ee++){let kt=Ut[ee],ye=pt[kt.materialIndex];ye&&ye.visible&&N.push(R,Rt,ye,$,Yt.z,kt,V)}}else pt.visible&&N.push(R,Rt,pt,$,Yt.z,null,V)}}}let wt=R.children;for(let Vt=0,Rt=wt.length;Vt<Rt;Vt++)Ia(wt[Vt],V,$,q)}function Tc(R,V,$,q){let{opaque:tt,transmissive:wt,transparent:Vt}=R;E.setupLightsView($),Mt===!0&&lt.setGlobalState(D.clippingPlanes,$),q&&At.viewport(xt.copy(q)),tt.length>0&&Tr(tt,V,$),wt.length>0&&Tr(wt,V,$),Vt.length>0&&Tr(Vt,V,$),At.buffers.depth.setTest(!0),At.buffers.depth.setMask(!0),At.buffers.color.setMask(!0),At.setPolygonOffset(!1)}function Ec(R,V,$,q){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[q.id]===void 0){let kt=ve.has("EXT_color_buffer_half_float")||ve.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[q.id]=new dn(1,1,{generateMipmaps:!0,type:kt?gn:oi,minFilter:Yr,samples:Math.max(4,ke.samples),stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ee.workingColorSpace})}let wt=E.state.transmissionRenderTarget[q.id],Vt=q.viewport||xt;wt.setSize(Vt.z*D.transmissionResolutionScale,Vt.w*D.transmissionResolutionScale);let Rt=D.getRenderTarget(),pt=D.getActiveCubeFace(),Ut=D.getActiveMipmapLevel();D.setRenderTarget(wt),D.getClearColor(nt),Tt=D.getClearAlpha(),Tt<1&&D.setClearColor(16777215,.5),D.clear(),we&&qt.render($);let ee=D.toneMapping;D.toneMapping=os;let xe=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),E.setupLightsView(q),Mt===!0&&lt.setGlobalState(D.clippingPlanes,q),Tr(R,$,q),oe.updateMultisampleRenderTarget(wt),oe.updateRenderTargetMipmap(wt),ve.has("WEBGL_multisampled_render_to_texture")===!1){let kt=!1;for(let ye=0,qe=V.length;ye<qe;ye++){let Oe=V[ye],{object:he,geometry:nn,material:Wt,group:pn}=Oe;if(Wt.side===wn&&he.layers.test(q.layers)){let Ie=Wt.side;Wt.side=Dn,Wt.needsUpdate=!0,Ac(he,$,q,nn,Wt,pn),Wt.side=Ie,Wt.needsUpdate=!0,kt=!0}}kt===!0&&(oe.updateMultisampleRenderTarget(wt),oe.updateRenderTargetMipmap(wt))}D.setRenderTarget(Rt,pt,Ut),D.setClearColor(nt,Tt),xe!==void 0&&(q.viewport=xe),D.toneMapping=ee}function Tr(R,V,$){let q=V.isScene===!0?V.overrideMaterial:null;for(let tt=0,wt=R.length;tt<wt;tt++){let Vt=R[tt],{object:Rt,geometry:pt,group:Ut}=Vt,ee=Vt.material;ee.allowOverride===!0&&q!==null&&(ee=q),Rt.layers.test($.layers)&&Ac(Rt,V,$,pt,ee,Ut)}}function Ac(R,V,$,q,tt,wt){G!==null&&tt.isNodeMaterial&&G.setObject(R,tt),R.onBeforeRender(D,V,$,q,tt,wt),R.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),tt.onBeforeRender(D,V,$,q,R,wt),tt.transparent===!0&&tt.side===wn&&tt.forceSinglePass===!1?(tt.side=Dn,tt.needsUpdate=!0,D.renderBufferDirect($,V,q,tt,R,wt),tt.side=or,tt.needsUpdate=!0,D.renderBufferDirect($,V,q,tt,R,wt),tt.side=wn):D.renderBufferDirect($,V,q,tt,R,wt),R.onAfterRender(D,V,$,q,tt,wt)}function Er(R){let V=0;for(let $ of R)$.texture!==null&&V++;return V}function Ar(R,V,$){V.isScene!==!0&&(V=_e);let q=Qt.get(R),tt=E.state.lights,wt=E.state.shadowsArray,Vt=tt.state.version,Rt=ut.getParameters(R,tt.state,wt,V,$,E.state.lightProbeGridArray),pt=ut.getProgramCacheKey(Rt),Ut=q.programs;q.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?V.environment:null,q.fog=V.fog;let ee=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;q.envMap=U.get(R.envMap||q.environment,ee),q.envMapRotation=q.environment!==null&&R.envMap===null?V.environmentRotation:R.envMapRotation,Ut===void 0&&(R.addEventListener("dispose",pe),Ut=new Map,q.programs=Ut,q.programVariants=new Map);let xe=Ut.get(pt);if(xe!==void 0){if(q.currentProgram===xe&&q.lightsStateVersion===Vt)return Pc(R,Rt),xe}else Rt.uniforms=ut.getUniforms(R),G!==null&&R.isNodeMaterial&&G.build(R,$,Rt),R.onBeforeCompile(Rt,D),xe=ut.acquireProgram(Rt,pt),Ut.set(pt,xe),q.uniforms=Rt.uniforms;let kt=q.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(kt.clippingPlanes=lt.uniform),Pc(R,Rt),q.needsLights=Cr(R),q.lightsStateVersion=Vt,q.needsLights&&(kt.ambientLightColor.value=tt.state.ambient,kt.sunLights.value=tt.state.sun,kt.sunLightShadows.value=tt.state.sunShadow,kt.directionalLights.value=tt.state.directional,kt.directionalLightShadows.value=tt.state.directionalShadow,kt.spotLights.value=tt.state.spot,kt.spotLightShadows.value=tt.state.spotShadow,kt.rectAreaLights.value=tt.state.rectArea,kt.ltc_1.value=tt.state.rectAreaLTC1,kt.ltc_2.value=tt.state.rectAreaLTC2,kt.pointLights.value=tt.state.point,kt.pointLightShadows.value=tt.state.pointShadow,kt.hemisphereLights.value=tt.state.hemi,kt.sunShadowMatrix.value=tt.state.sunShadowMatrix,kt.sunShadowCascade.value=tt.state.sunShadowCascade,kt.directionalShadowMatrix.value=tt.state.directionalShadowMatrix,kt.spotLightMatrix.value=tt.state.spotLightMatrix,kt.spotLightMap.value=tt.state.spotLightMap,kt.pointShadowMatrix.value=tt.state.pointShadowMatrix),q.numLightProbeGrids=Er(E.state.lightProbeGridArray),q.currentProgram=xe,q.uniformsList=null,xe}function zd(R,V,$,q,tt){let wt=Qt.get(R),Vt=wt.currentProgram.id+","+q+","+tt,Rt=wt.programVariants.get(Vt);return Rt===void 0?(Rt=Ar(R,V,$),wt.programVariants.set(Vt,Rt)):(wt.currentProgram=Rt,wt.uniformsList=null,wt.outputColorSpace=q,wt.toneMapping=tt),Rt}function Cc(R){if(R.uniformsList===null){let V=R.currentProgram.getUniforms();R.uniformsList=ra.seqWithValue(V.seq,R.uniforms)}return R.uniformsList}function Pc(R,V){let $=Qt.get(R);$.outputColorSpace=V.outputColorSpace,$.batching=V.batching,$.batchingColor=V.batchingColor,$.instancing=V.instancing,$.instancingColor=V.instancingColor,$.instancingMorph=V.instancingMorph,$.skinning=V.skinning,$.morphTargets=V.morphTargets,$.morphNormals=V.morphNormals,$.morphColors=V.morphColors,$.morphTargetsCount=V.morphTargetsCount,$.numClippingPlanes=V.numClippingPlanes,$.numIntersection=V.numClipIntersection,$.vertexAlphas=V.vertexAlphas,$.vertexTangents=V.vertexTangents,$.toneMapping=V.toneMapping}function kd(R,V,$,q,tt){V.isScene!==!0&&(V=_e),oe.resetTextureUnits();let wt=V.fog,Vt=q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial?V.environment:null,Rt=j===null?D.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:Ee.workingColorSpace,pt=q.isMeshStandardMaterial||q.isMeshLambertMaterial&&!q.envMap||q.isMeshPhongMaterial&&!q.envMap,Ut=U.get(q.envMap||Vt,pt),ee=q.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,xe=!!$.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),kt=!!$.morphAttributes.position,ye=!!$.morphAttributes.normal,qe=!!$.morphAttributes.color,Oe=os;q.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(Oe=D.toneMapping);let he=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,nn=he!==void 0?he.length:0,Wt=Qt.get(q),pn=E.state.lights;if(Mt===!0&&(Zt===!0||R!==ct)){let Ge=R===ct&&q.id===it;lt.setState(q,R,Ge)}let Ie=!1,ci=!1;q.version===Wt.__version?Wt.needsLights&&Wt.lightsStateVersion!==pn.state.version||tt.isBatchedMesh&&Wt.batching===!1||!tt.isBatchedMesh&&Wt.batching===!0||tt.isBatchedMesh&&Wt.batchingColor===!0&&tt._colorsTexture===null||tt.isBatchedMesh&&Wt.batchingColor===!1&&tt._colorsTexture!==null||tt.isInstancedMesh&&Wt.instancing===!1||!tt.isInstancedMesh&&Wt.instancing===!0||tt.isSkinnedMesh&&Wt.skinning===!1||!tt.isSkinnedMesh&&Wt.skinning===!0||tt.isInstancedMesh&&Wt.instancingColor===!0&&tt.instanceColor===null||tt.isInstancedMesh&&Wt.instancingColor===!1&&tt.instanceColor!==null||tt.isInstancedMesh&&Wt.instancingMorph===!0&&tt.morphTexture===null||tt.isInstancedMesh&&Wt.instancingMorph===!1&&tt.morphTexture!==null||Wt.envMap!==Ut||q.fog===!0&&Wt.fog!==wt||Wt.numClippingPlanes!==void 0&&(Wt.numClippingPlanes!==lt.numPlanes||Wt.numIntersection!==lt.numIntersection)||Wt.vertexAlphas!==ee||Wt.vertexTangents!==xe||Wt.morphTargets!==kt||Wt.morphNormals!==ye||Wt.morphColors!==qe||Wt.morphTargetsCount!==nn||Wt.numLightProbeGrids!==Er(E.state.lightProbeGridArray)?Ie=!0:(Wt.outputColorSpace!==Rt||Wt.toneMapping!==Oe)&&(ci=!0):(Ie=!0,Wt.__version=q.version);let yn=Wt.currentProgram;(Ie===!0||ci===!0)&&(yn=ci===!0?zd(q,V,tt,Rt,Oe):Ar(q,V,tt),G&&q.isNodeMaterial&&G.onUpdateProgram(q,yn,Wt));let $s=!1,hi=!1,Ni=!1,Ce=yn.getUniforms(),ln=Wt.uniforms;if(At.useProgram(yn.program)&&($s=!0,hi=!0,Ni=!0),q.id!==it&&(it=q.id,hi=!0),$s||ct!==R){At.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),Ce.setValue(X,"projectionMatrix",R.projectionMatrix),Ce.setValue(X,"viewMatrix",R.matrixWorldInverse);let mn=Ce.map.cameraPosition;mn!==void 0&&mn.setValue(X,ce.setFromMatrixPosition(R.matrixWorld)),ke.logarithmicDepthBuffer&&Ce.setValue(X,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&Ce.setValue(X,"isOrthographic",R.isOrthographicCamera===!0),ct!==R&&(ct=R,hi=!0,Ni=!0)}if(Wt.needsLights&&(pn.state.sunShadowMap.length>0&&Ce.setValue(X,"sunShadowMap",pn.state.sunShadowMap,oe),pn.state.directionalShadowMap.length>0&&Ce.setValue(X,"directionalShadowMap",pn.state.directionalShadowMap,oe),pn.state.spotShadowMap.length>0&&Ce.setValue(X,"spotShadowMap",pn.state.spotShadowMap,oe),pn.state.pointShadowMap.length>0&&Ce.setValue(X,"pointShadowMap",pn.state.pointShadowMap,oe)),tt.isSkinnedMesh){Ce.setOptional(X,tt,"bindMatrix"),Ce.setOptional(X,tt,"bindMatrixInverse");let Ge=tt.skeleton;Ge&&(Ge.boneTexture===null&&Ge.computeBoneTexture(),Ce.setValue(X,"boneTexture",Ge.boneTexture,oe))}tt.isBatchedMesh&&(Ce.setOptional(X,tt,"batchingTexture"),Ce.setValue(X,"batchingTexture",tt._matricesTexture,oe),Ce.setOptional(X,tt,"batchingIdTexture"),Ce.setValue(X,"batchingIdTexture",tt._indirectTexture,oe),Ce.setOptional(X,tt,"batchingColorTexture"),tt._colorsTexture!==null&&Ce.setValue(X,"batchingColorTexture",tt._colorsTexture,oe));let ni=$.morphAttributes;if((ni.position!==void 0||ni.normal!==void 0||ni.color!==void 0)&&B.update(tt,$,yn),(hi||Wt.receiveShadow!==tt.receiveShadow)&&(Wt.receiveShadow=tt.receiveShadow,Ce.setValue(X,"receiveShadow",tt.receiveShadow)),(q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial)&&q.envMap===null&&V.environment!==null&&(ln.envMapIntensity.value=V.environmentIntensity),ln.dfgLUT!==void 0&&(ln.dfgLUT.value=zT()),hi){if(Ce.setValue(X,"toneMappingExposure",D.toneMappingExposure),Wt.needsLights&&La(ln,Ni),wt&&q.fog===!0&&Ct.refreshFogUniforms(ln,wt),Ct.refreshMaterialUniforms(ln,q,Dt,Kt,E.state.transmissionRenderTarget[R.id]),Wt.needsLights&&Wt.numLightProbeGrids>0){let Ge=T,mn=0;for(let te of E.state.lightProbeGridArray)te.texture!==null&&(Ge.textures[mn]=te.texture,Ge.min[mn]=te.boundingBox.min,Ge.max[mn]=te.boundingBox.max,Ge.resolution[mn]=te.resolution,Ge.intensity[mn]=te.intensity,mn++);for(let te in Ge)Ge[te].length=mn;ln.probesSH.value=Ge.textures,ln.probesMin.value=Ge.min,ln.probesMax.value=Ge.max,ln.probesResolution.value=Ge.resolution,ln.probesIntensity.value=Ge.intensity}ra.upload(X,Cc(Wt),ln,oe)}if(q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(ra.upload(X,Cc(Wt),ln,oe),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&Ce.setValue(X,"center",tt.center),Ce.setValue(X,"modelViewMatrix",tt.modelViewMatrix),Ce.setValue(X,"normalMatrix",tt.normalMatrix),Ce.setValue(X,"modelMatrix",tt.matrixWorld),q.uniformsGroups!==void 0){let Ge=q.uniformsGroups;for(let mn=0,te=Ge.length;mn<te;mn++){let ui=Ge[mn];Ot.update(ui,yn),Ot.bind(ui,yn)}}return yn}function La(R,V){R.ambientLightColor.needsUpdate=V,R.sunLights.needsUpdate=V,R.sunLightShadows.needsUpdate=V,R.directionalLights.needsUpdate=V,R.directionalLightShadows.needsUpdate=V,R.pointLights.needsUpdate=V,R.pointLightShadows.needsUpdate=V,R.spotLights.needsUpdate=V,R.spotLightShadows.needsUpdate=V,R.rectAreaLights.needsUpdate=V,R.hemisphereLights.needsUpdate=V}function Cr(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return Y},this.getActiveMipmapLevel=function(){return K},this.getRenderTarget=function(){return j},this.setRenderTargetTextures=function(R,V,$){let q=Qt.get(R);q.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),Qt.get(R.texture).__webglTexture=V,Qt.get(R.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:$,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,V){let $=Qt.get(R);$.__webglFramebuffer=V,$.__useDefaultFramebuffer=V===void 0},this.setRenderTarget=function(R,V=0,$=0){j=R,Y=V,K=$;let q=null,tt=!1,wt=!1;if(R){let Rt=Qt.get(R);if(Rt.__useDefaultFramebuffer!==void 0){At.bindFramebuffer(X.FRAMEBUFFER,Rt.__webglFramebuffer),xt.copy(R.viewport),bt.copy(R.scissor),Bt=R.scissorTest,At.viewport(xt),At.scissor(bt),At.setScissorTest(Bt),it=-1;return}else if(Rt.__webglFramebuffer===void 0)oe.setupRenderTarget(R);else if(Rt.__hasExternalTextures)oe.rebindTextures(R,Qt.get(R.texture).__webglTexture,Qt.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let ee=R.depthTexture;if(Rt.__boundDepthTexture!==ee){if(ee!==null&&Qt.has(ee)&&(R.width!==ee.image.width||R.height!==ee.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");oe.setupDepthRenderbuffer(R)}}let pt=R.texture;(pt.isData3DTexture||pt.isDataArrayTexture||pt.isCompressedArrayTexture)&&(wt=!0);let Ut=Qt.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Ut[V])?q=Ut[V][$]:q=Ut[V],tt=!0):R.samples>0&&oe.useMultisampledRTT(R)===!1?q=Qt.get(R).__webglMultisampledFramebuffer:Array.isArray(Ut)?q=Ut[$]:q=Ut,xt.copy(R.viewport),bt.copy(R.scissor),Bt=R.scissorTest}else xt.copy(jt).multiplyScalar(Dt).round(),bt.copy(ge).multiplyScalar(Dt).round(),Bt=Ae;if($!==0&&(q=W),At.bindFramebuffer(X.FRAMEBUFFER,q)&&At.drawBuffers(R,q),At.viewport(xt),At.scissor(bt),At.setScissorTest(Bt),tt){let Rt=Qt.get(R.texture);X.framebufferTexture2D(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_CUBE_MAP_POSITIVE_X+V,Rt.__webglTexture,$)}else if(wt){let Rt=V;for(let pt=0;pt<R.textures.length;pt++){let Ut=Qt.get(R.textures[pt]);X.framebufferTextureLayer(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0+pt,Ut.__webglTexture,$,Rt)}}else if(R!==null&&$!==0){let Rt=Qt.get(R.texture);X.framebufferTexture2D(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,Rt.__webglTexture,$)}it=-1};function Na(R){let V=Qt.get(R);return(V.__readFormat!==R.format||V.__readType!==R.type)&&(V.__readFormat=R.format,V.__readType=R.type,V.__formatReadable=ke.textureFormatReadable(R.format),V.__typeReadable=ke.textureTypeReadable(R.type)),V}this.readRenderTargetPixels=function(R,V,$,q,tt,wt,Vt,Rt=0){if(!(R&&R.isWebGLRenderTarget)){ne("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let pt=Qt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Vt!==void 0&&(pt=pt[Vt]),Array.isArray(pt)&&(pt=pt[0]),pt){let Ut=At.getBoundFramebuffer(X.READ_FRAMEBUFFER);At.bindFramebuffer(X.READ_FRAMEBUFFER,pt);try{let ee=R.textures[Rt],xe=ee.format,kt=ee.type;R.textures.length>1&&X.readBuffer(X.COLOR_ATTACHMENT0+Rt);let ye=Na(ee);if(ye.__formatReadable===!1){ne("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ye.__typeReadable===!1){ne("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=R.width-q&&$>=0&&$<=R.height-tt&&X.readPixels(V,$,q,tt,St.convert(xe),St.convert(kt),wt)}finally{At.bindFramebuffer(X.READ_FRAMEBUFFER,Ut)}}},this.readRenderTargetPixelsAsync=async function(R,V,$,q,tt,wt,Vt,Rt=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let pt=Qt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Vt!==void 0&&(pt=pt[Vt]),Array.isArray(pt)&&(pt=pt[0]),pt)if(V>=0&&V<=R.width-q&&$>=0&&$<=R.height-tt){let Ut=At.getBoundFramebuffer(X.READ_FRAMEBUFFER);At.bindFramebuffer(X.READ_FRAMEBUFFER,pt);let ee=R.textures[Rt],xe=ee.format,kt=ee.type;R.textures.length>1&&X.readBuffer(X.COLOR_ATTACHMENT0+Rt);let ye=Na(ee);if(ye.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ye.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let qe=X.createBuffer();X.bindBuffer(X.PIXEL_PACK_BUFFER,qe),X.bufferData(X.PIXEL_PACK_BUFFER,wt.byteLength,X.STREAM_READ),X.readPixels(V,$,q,tt,St.convert(xe),St.convert(kt),0),X.bindBuffer(X.PIXEL_PACK_BUFFER,null),At.bindFramebuffer(X.READ_FRAMEBUFFER,Ut);let Oe=X.fenceSync(X.SYNC_GPU_COMMANDS_COMPLETE,0);return X.flush(),await H_(X,Oe,4),X.bindBuffer(X.PIXEL_PACK_BUFFER,qe),X.getBufferSubData(X.PIXEL_PACK_BUFFER,0,wt),X.bindBuffer(X.PIXEL_PACK_BUFFER,null),X.deleteBuffer(qe),X.deleteSync(Oe),wt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,V=null,$=0){let q=Math.pow(2,-$),tt=Math.floor(R.image.width*q),wt=Math.floor(R.image.height*q),Vt=V!==null?V.x:0,Rt=V!==null?V.y:0;oe.setTexture2D(R,0),At.activeTexture(X.TEXTURE0),X.copyTexSubImage2D(X.TEXTURE_2D,$,0,0,Vt,Rt,tt,wt),At.unbindTexture()},this.copyTextureToTexture=function(R,V,$=null,q=null,tt=0,wt=0){let Vt,Rt,pt,Ut,ee,xe,kt,ye,qe,Oe=R.isCompressedTexture?R.mipmaps[wt]:R.image;if($!==null)Vt=$.max.x-$.min.x,Rt=$.max.y-$.min.y,pt=$.isBox3?$.max.z-$.min.z:1,Ut=$.min.x,ee=$.min.y,xe=$.isBox3?$.min.z:0;else{let Ce=Math.pow(2,-tt);Vt=Math.floor(R.width*Ce),Rt=Math.floor(R.height*Ce),R.isDataArrayTexture?pt=Oe.depth:R.isData3DTexture?pt=Math.floor(Oe.depth*Ce):pt=1,Ut=0,ee=0,xe=0}q!==null?(kt=q.x,ye=q.y,qe=q.z):(kt=0,ye=0,qe=0);let he=St.convert(V.format),nn=St.convert(V.type),Wt;V.isData3DTexture?(oe.setTexture3D(V,0),Wt=X.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(oe.setTexture2DArray(V,0),Wt=X.TEXTURE_2D_ARRAY):(oe.setTexture2D(V,0),Wt=X.TEXTURE_2D),At.activeTexture(X.TEXTURE0),At.pixelStorei(X.UNPACK_FLIP_Y_WEBGL,V.flipY),At.pixelStorei(X.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),At.pixelStorei(X.UNPACK_ALIGNMENT,V.unpackAlignment);let pn=At.getParameter(X.UNPACK_ROW_LENGTH),Ie=At.getParameter(X.UNPACK_IMAGE_HEIGHT),ci=At.getParameter(X.UNPACK_SKIP_PIXELS),yn=At.getParameter(X.UNPACK_SKIP_ROWS),$s=At.getParameter(X.UNPACK_SKIP_IMAGES);At.pixelStorei(X.UNPACK_ROW_LENGTH,Oe.width),At.pixelStorei(X.UNPACK_IMAGE_HEIGHT,Oe.height),At.pixelStorei(X.UNPACK_SKIP_PIXELS,Ut),At.pixelStorei(X.UNPACK_SKIP_ROWS,ee),At.pixelStorei(X.UNPACK_SKIP_IMAGES,xe);let hi=R.isDataArrayTexture||R.isData3DTexture,Ni=V.isDataArrayTexture||V.isData3DTexture;if(R.isDepthTexture){let Ce=Qt.get(R),ln=Qt.get(V),ni=Qt.get(Ce.__renderTarget),Ge=Qt.get(ln.__renderTarget);At.bindFramebuffer(X.READ_FRAMEBUFFER,ni.__webglFramebuffer),At.bindFramebuffer(X.DRAW_FRAMEBUFFER,Ge.__webglFramebuffer);for(let mn=0;mn<pt;mn++)hi&&(X.framebufferTextureLayer(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,Qt.get(R).__webglTexture,tt,xe+mn),X.framebufferTextureLayer(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,Qt.get(V).__webglTexture,wt,qe+mn)),X.blitFramebuffer(Ut,ee,Ut+Vt,ee+Rt,kt,ye,kt+Vt,ye+Rt,X.DEPTH_BUFFER_BIT,X.NEAREST);At.bindFramebuffer(X.READ_FRAMEBUFFER,null),At.bindFramebuffer(X.DRAW_FRAMEBUFFER,null)}else if(tt!==0||R.isRenderTargetTexture||Qt.has(R)){let Ce=Qt.get(R),ln=Qt.get(V);At.bindFramebuffer(X.READ_FRAMEBUFFER,Z),At.bindFramebuffer(X.DRAW_FRAMEBUFFER,J);for(let ni=0;ni<pt;ni++)hi?X.framebufferTextureLayer(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,Ce.__webglTexture,tt,xe+ni):X.framebufferTexture2D(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,Ce.__webglTexture,tt),Ni?X.framebufferTextureLayer(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,ln.__webglTexture,wt,qe+ni):X.framebufferTexture2D(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,ln.__webglTexture,wt),tt!==0?X.blitFramebuffer(Ut,ee,Ut+Vt,ee+Rt,kt,ye,kt+Vt,ye+Rt,X.COLOR_BUFFER_BIT,X.NEAREST):Ni?X.copyTexSubImage3D(Wt,wt,kt,ye,qe+ni,Ut,ee,Vt,Rt):X.copyTexSubImage2D(Wt,wt,kt,ye,Ut,ee,Vt,Rt);At.bindFramebuffer(X.READ_FRAMEBUFFER,null),At.bindFramebuffer(X.DRAW_FRAMEBUFFER,null)}else Ni?R.isDataTexture||R.isData3DTexture?X.texSubImage3D(Wt,wt,kt,ye,qe,Vt,Rt,pt,he,nn,Oe.data):V.isCompressedArrayTexture?X.compressedTexSubImage3D(Wt,wt,kt,ye,qe,Oe.width,Oe.height,pt,he,Oe.data):X.texSubImage3D(Wt,wt,kt,ye,qe,Vt,Rt,pt,he,nn,Oe):R.isDataTexture?X.texSubImage2D(X.TEXTURE_2D,wt,kt,ye,Vt,Rt,he,nn,Oe.data):R.isCompressedTexture?X.compressedTexSubImage2D(X.TEXTURE_2D,wt,kt,ye,Oe.width,Oe.height,he,Oe.data):X.texSubImage2D(X.TEXTURE_2D,wt,kt,ye,Vt,Rt,he,nn,Oe);At.pixelStorei(X.UNPACK_ROW_LENGTH,pn),At.pixelStorei(X.UNPACK_IMAGE_HEIGHT,Ie),At.pixelStorei(X.UNPACK_SKIP_PIXELS,ci),At.pixelStorei(X.UNPACK_SKIP_ROWS,yn),At.pixelStorei(X.UNPACK_SKIP_IMAGES,$s),wt===0&&V.generateMipmaps===!0&&V.mipmapsAutoUpdate===!0&&X.generateMipmap(Wt),At.unbindTexture()},this.initRenderTarget=function(R){Qt.get(R).__webglFramebuffer===void 0&&oe.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?oe.setTextureCube(R,0):R.isData3DTexture?oe.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?oe.setTexture2DArray(R,0):oe.setTexture2D(R,0),At.unbindTexture()},this.resetState=function(){Y=0,K=0,j=null,At.reset(),Nt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ci}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Ee._getDrawingBufferColorSpace(t),e.unpackColorSpace=Ee._getUnpackColorSpace()}}});var ca,Pp=Sn(()=>{ca={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`}});var vi,kT,Rp,GT,cr,ha=Sn(()=>{Ii();vi=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},kT=new Vr(-1,1,1,-1,0,1),Rp=class extends fn{constructor(){super(),this.setAttribute("position",new Se([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Se([0,2,0,0,2,0],2))}},GT=new Rp,cr=class{constructor(t){this._mesh=new Re(GT,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,kT)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}});var Ku,L0=Sn(()=>{Ii();ha();Ku=class extends vi{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof sn?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Hi.clone(t.uniforms),this.material=new sn({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new cr(this.material)}render(t,e,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}});var $l,ju,N0=Sn(()=>{ha();$l=class extends vi{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,i){let r=t.getContext(),o=t.state;o.buffers.color.setMask(!1),o.buffers.depth.setMask(!1),o.buffers.color.setLocked(!0),o.buffers.depth.setLocked(!0);let l,c;this.inverse?(l=0,c=1):(l=1,c=0),o.buffers.stencil.setTest(!0),o.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),o.buffers.stencil.setFunc(r.ALWAYS,l,4294967295),o.buffers.stencil.setClear(c),o.buffers.stencil.setLocked(!0),t.setRenderTarget(i),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),o.buffers.color.setLocked(!1),o.buffers.depth.setLocked(!1),o.buffers.color.setMask(!0),o.buffers.depth.setMask(!0),o.buffers.stencil.setLocked(!1),o.buffers.stencil.setFunc(r.EQUAL,1,4294967295),o.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),o.buffers.stencil.setLocked(!0)}},ju=class extends vi{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}});var Qu,D0=Sn(()=>{Ii();Pp();L0();N0();Qu=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let i=t.getSize(new dt);this._width=i.width,this._height=i.height,e=new dn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:gn}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Ku(ca),this.copyPass.material.blending=Us,this.timer=new Hr}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){this.timer.update(),t===void 0&&(t=this.timer.getDelta());let e=this.renderer.getRenderTarget(),i=!1;for(let r=0,o=this.passes.length;r<o;r++){let l=this.passes[r];if(l.enabled!==!1){if(l.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(r),l.render(this.renderer,this.writeBuffer,this.readBuffer,t,i),l.needsSwap){if(i){let c=this.renderer.getContext(),u=this.renderer.state.buffers.stencil;u.setFunc(c.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),u.setFunc(c.EQUAL,1,4294967295)}this.swapBuffers()}$l!==void 0&&(l instanceof $l?i=!0:l instanceof ju&&(i=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new dt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let i=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(i,r),this.renderTarget2.setSize(i,r);for(let o=0;o<this.passes.length;o++)this.passes[o].setSize(i,r)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}});var td,O0=Sn(()=>{Ii();ha();td=class extends vi{constructor(t,e,i=null,r=null,o=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=i,this.clearColor=r,this.clearAlpha=o,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new $t}render(t,e,i){let r=t.autoClear;t.autoClear=!1;let o,l;this.overrideMaterial!==null&&(l=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(o=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(o),this.overrideMaterial!==null&&(this.scene.overrideMaterial=l),t.autoClear=r}}});var U0,F0=Sn(()=>{Ii();U0={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new $t(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`}});var ua,B0=Sn(()=>{Ii();ha();Pp();F0();ua=class n extends vi{constructor(t,e=1,i,r){super(),this.strength=e,this.radius=i,this.threshold=r,this.resolution=t!==void 0?new dt(t.x,t.y):new dt(256,256),this.clearColor=new $t(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let o=Math.round(this.resolution.x/2),l=Math.round(this.resolution.y/2);this.renderTargetBright=new dn(o,l,{type:gn,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let f=0;f<this.nMips;f++){let g=new dn(o,l,{type:gn,depthBuffer:!1});g.texture.name="UnrealBloomPass.h"+f,g.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(g);let m=new dn(o,l,{type:gn,depthBuffer:!1});m.texture.name="UnrealBloomPass.v"+f,m.texture.generateMipmaps=!1,this.renderTargetsVertical.push(m),o=Math.round(o/2),l=Math.round(l/2)}let c=U0;this.highPassUniforms=Hi.clone(c.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new sn({uniforms:this.highPassUniforms,vertexShader:c.vertexShader,fragmentShader:c.fragmentShader}),this.separableBlurMaterials=[];let u=[6,10,14,18,22];o=Math.round(this.resolution.x/2),l=Math.round(this.resolution.y/2);for(let f=0;f<this.nMips;f++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(u[f])),this.separableBlurMaterials[f].uniforms.invSize.value=new dt(1/o,1/l),o=Math.round(o/2),l=Math.round(l/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let d=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=d,this.bloomTintColors=[new k(1,1,1),new k(1,1,1),new k(1,1,1),new k(1,1,1),new k(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Hi.clone(ca.uniforms),this.blendMaterial=new sn({uniforms:this.copyUniforms,vertexShader:ca.vertexShader,fragmentShader:ca.fragmentShader,premultipliedAlpha:!0,blending:Xr,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new $t,this._oldClearAlpha=1,this._basic=new si,this._fsQuad=new cr(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let i=Math.round(t/2),r=Math.round(e/2);this.renderTargetBright.setSize(i,r);for(let o=0;o<this.nMips;o++)this.renderTargetsHorizontal[o].setSize(i,r),this.renderTargetsVertical[o].setSize(i,r),this.separableBlurMaterials[o].uniforms.invSize.value=new dt(1/i,1/r),i=Math.round(i/2),r=Math.round(r/2)}render(t,e,i,r,o){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let l=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),o&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let c=this.renderTargetBright;for(let u=0;u<this.nMips;u++)this._fsQuad.material=this.separableBlurMaterials[u],this.separableBlurMaterials[u].uniforms.colorTexture.value=c.texture,this.separableBlurMaterials[u].uniforms.direction.value=n.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[u]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[u].uniforms.colorTexture.value=this.renderTargetsHorizontal[u].texture,this.separableBlurMaterials[u].uniforms.direction.value=n.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[u]),t.clear(),this._fsQuad.render(t),c=this.renderTargetsVertical[u];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,o&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(i),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=l}_getSeparableBlurMaterial(t){let e=[],i=t/3;for(let l=0;l<t;l++)e.push(.39894*Math.exp(-.5*l*l/(i*i))/i);let r=[],o=[];for(let l=1;l<t;l+=2){let c=e[l],u=l+1<t?e[l+1]:0,d=c+u;r.push((l*c+(l+1)*u)/d),o.push(d)}return new sn({defines:{KERNEL_PAIRS:r.length},uniforms:{colorTexture:{value:null},invSize:{value:new dt(.5,.5)},direction:{value:new dt(.5,.5)},centerWeight:{value:e[0]},gaussianOffsets:{value:r},gaussianWeights:{value:o}},vertexShader:`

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

				}`})}_getCompositeMaterial(t){return new sn({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};ua.BlurDirectionX=new dt(1,0);ua.BlurDirectionY=new dt(0,1)});var Jl,z0=Sn(()=>{Jl={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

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

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`}});var ed,k0=Sn(()=>{Ii();ha();z0();ed=class extends vi{constructor(){super(),this.isOutputPass=!0,this.uniforms=Hi.clone(Jl.uniforms),this.material=new jo({name:Jl.name,uniforms:this.uniforms,vertexShader:Jl.vertexShader,fragmentShader:Jl.fragmentShader}),this._fsQuad=new cr(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},Ee.getTransfer(this._outputColorSpace)===Be&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Il?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Ll?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Nl?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Dl?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===qr?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Ul?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Ol&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}});var Kl,G0=Sn(()=>{Ii();Kl=class n extends Re{constructor(t,e={}){super(t),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this._reflectionCameras=new WeakMap;let i=this,r=e.color!==void 0?new $t(e.color):new $t(8355711),o=e.textureWidth||512,l=e.textureHeight||512,c=e.clipBias||0,u=e.shader||n.ReflectorShader,d=e.multisample!==void 0?e.multisample:4,f=new qn,g=new k,m=new k,_=new k,M=new Pe,w=new k(0,0,-1),v=new Ve,y=new k,b=new k,C=new Ve,T=new Pe,N=new dn(o,l,{samples:d,type:gn}),E=new sn({name:u.name!==void 0?u.name:"unspecified",uniforms:Hi.clone(u.uniforms),fragmentShader:u.fragmentShader,vertexShader:u.vertexShader});E.uniforms.tDiffuse.value=N.texture,E.uniforms.color.value=r,E.uniforms.textureMatrix.value=T,this.material=E,this.onBeforeRender=function(x,A,F){let D=this.getReflectionCamera(F);if(m.setFromMatrixPosition(i.matrixWorld),_.setFromMatrixPosition(F.matrixWorld),M.extractRotation(i.matrixWorld),g.set(0,0,1),g.applyMatrix4(M),y.subVectors(m,_),y.dot(g)>0===!0&&this.forceUpdate===!1)return;y.reflect(g).negate(),y.add(m),M.extractRotation(F.matrixWorld),w.set(0,0,-1),w.applyMatrix4(M),w.add(_),b.subVectors(m,w),b.reflect(g).negate(),b.add(m),D.position.copy(y),D.up.set(0,1,0),D.up.applyMatrix4(M),D.up.reflect(g),D.lookAt(b),D.far=F.far,D.updateMatrixWorld(),D.projectionMatrix.copy(F.projectionMatrix),D.projectionMatrix.elements[8]*=-1,D.projectionMatrix.elements[12]*=-1,T.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),T.multiply(D.projectionMatrix),T.multiply(D.matrixWorldInverse),T.multiply(i.matrixWorld),f.setFromNormalAndCoplanarPoint(g,m),f.applyMatrix4(D.matrixWorldInverse),v.set(f.normal.x,f.normal.y,f.normal.z,f.constant);let G=D.projectionMatrix;D.isOrthographicCamera?(C.x=(Math.sign(v.x)+G.elements[8])/G.elements[0],C.y=(Math.sign(v.y)+G.elements[9])/G.elements[5],C.z=-F.far,C.w=1):(C.x=(Math.sign(v.x)+G.elements[8])/G.elements[0],C.y=(Math.sign(v.y)+G.elements[9])/G.elements[5],C.z=-1,C.w=(1+G.elements[10])/G.elements[14]),v.multiplyScalar(2/v.dot(C)),G.elements[2]=v.x,G.elements[6]=v.y,D.isOrthographicCamera?(G.elements[10]=v.z-c,G.elements[14]=v.w-1):(G.elements[10]=v.z+1-c,G.elements[14]=v.w),i.visible=!1;let W=x.getRenderTarget(),Z=x.xr.enabled,J=x.shadowMap.autoUpdate;x.xr.enabled=!1,x.shadowMap.autoUpdate=!1,x.setRenderTarget(N),x.state.buffers.depth.setMask(!0),x.autoClear===!1&&x.clear(),x.render(A,D),x.xr.enabled=Z,x.shadowMap.autoUpdate=J,x.setRenderTarget(W);let Y=F.viewport;Y!==void 0&&x.state.viewport(Y),i.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return N},this.dispose=()=>{super.dispose(),N.dispose(),i.material.dispose()},this.getReflectionCamera=function(x){let A=this._reflectionCameras.get(x);return A===void 0&&(A=x.clone(),this._reflectionCameras.set(x,A)),A}}};Kl.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
		uniform mat4 textureMatrix;
		varying vec4 vUv;

		#include <common>
		#include <logdepthbuf_pars_vertex>

		void main() {

			vUv = textureMatrix * vec4( position, 1.0 );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

			#include <logdepthbuf_vertex>

		}`,fragmentShader:`
		uniform vec3 color;
		uniform sampler2D tDiffuse;
		varying vec4 vUv;

		#include <logdepthbuf_pars_fragment>

		float blendOverlay( float base, float blend ) {

			return( base < 0.5 ? ( 2.0 * base * blend ) : ( 1.0 - 2.0 * ( 1.0 - base ) * ( 1.0 - blend ) ) );

		}

		vec3 blendOverlay( vec3 base, vec3 blend ) {

			return vec3( blendOverlay( base.r, blend.r ), blendOverlay( base.g, blend.g ), blendOverlay( base.b, blend.b ) );

		}

		void main() {

			#include <logdepthbuf_fragment>

			vec4 base = texture2DProj( tDiffuse, vUv );
			gl_FragColor = vec4( blendOverlay( base.rgb, color ), 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`}});function Li(n,t,e,i,r,o){let l=2*Math.PI*r/4,c=Math.max(o-2*r,0),u=Math.PI/4;jl.copy(t),jl[i]=0,jl.normalize();let d=.5*l/(l+c),f=1-jl.angleTo(n)/u;return Math.sign(jl[e])===1?f*d:c/(l+c)+d+d*(1-f)}var jl,da,Ip=Sn(()=>{Ii();jl=new k;da=class n extends zn{constructor(t=1,e=1,i=1,r=2,o=.1){let l=r*2+1;if(o=Math.min(t/2,e/2,i/2,o),super(1,1,1,l,l,l),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:i,segments:r,radius:o},l===1)return;let c=this.toNonIndexed();this.index=null,this.attributes.position=c.attributes.position,this.attributes.normal=c.attributes.normal,this.attributes.uv=c.attributes.uv;let u=new k,d=new k,f=new k(t,e,i).divideScalar(2).subScalar(o),g=this.attributes.position.array,m=this.attributes.normal.array,_=this.attributes.uv.array,M=g.length/6,w=new k,v=.5/l;for(let y=0,b=0;y<g.length;y+=3,b+=2)switch(u.fromArray(g,y),d.copy(u),d.x-=Math.sign(d.x)*v,d.y-=Math.sign(d.y)*v,d.z-=Math.sign(d.z)*v,d.normalize(),g[y+0]=f.x*Math.sign(u.x)+d.x*o,g[y+1]=f.y*Math.sign(u.y)+d.y*o,g[y+2]=f.z*Math.sign(u.z)+d.z*o,m[y+0]=d.x,m[y+1]=d.y,m[y+2]=d.z,Math.floor(y/M)){case 0:w.set(1,0,0),_[b+0]=Li(w,d,"z","y",o,i),_[b+1]=1-Li(w,d,"y","z",o,e);break;case 1:w.set(-1,0,0),_[b+0]=1-Li(w,d,"z","y",o,i),_[b+1]=1-Li(w,d,"y","z",o,e);break;case 2:w.set(0,1,0),_[b+0]=1-Li(w,d,"x","z",o,t),_[b+1]=Li(w,d,"z","x",o,i);break;case 3:w.set(0,-1,0),_[b+0]=1-Li(w,d,"x","z",o,t),_[b+1]=1-Li(w,d,"z","x",o,i);break;case 4:w.set(0,0,1),_[b+0]=1-Li(w,d,"x","y",o,t),_[b+1]=1-Li(w,d,"y","x",o,e);break;case 5:w.set(0,0,-1),_[b+0]=Li(w,d,"x","y",o,t),_[b+1]=1-Li(w,d,"y","x",o,e);break}}static fromJSON(t){return new n(t.width,t.height,t.depth,t.segments,t.radius)}}});function Lp(n,t,e){let[i,r,o]=XT[YT.includes(n)?"slab":qT.includes(n)?"tiles":"oak"],l=new Cn(1,1),c=l.attributes.uv;for(let u=0;u<4;u++)c.setXY(u,c.getX(u)*t/r,c.getY(u)*e/r);return l.rotateX(-Math.PI/2),new Re(l,new Kn({map:i,roughness:o}))}var fa,V0,je,tc,X0,VT,Z0,HT,nd,WT,rn,XT,ht,Wi,ie,Xe,He,Ql,H0,W0,ZT,id,qT,YT,q0,Y0,$0=Sn(()=>{Ii();Ip();fa=(n,t,e)=>{let i=document.createElement("canvas");i.width=n,i.height=t,e(i.getContext("2d"),n,t);let r=new pi(i);return r.colorSpace=cn,r.wrapS=r.wrapT=Oo,r.anisotropy=8,r},V0=11,je=()=>(V0=V0*16807%2147483647)/2147483647,tc=(n,t,e,i)=>{let r=n.getImageData(0,0,t,e),o=r.data;for(let l=0;l<o.length;l+=4){let c=(je()-.5)*i;o[l]+=c,o[l+1]+=c,o[l+2]+=c}n.putImageData(r,0,0)},X0=fa(1024,1024,(n,t,e)=>{let r=e/10;for(let o=0;o<10;o++){let l=-je()*400;for(;l<t;){let c=380+je()*330,u=52+je()*13;n.fillStyle=`hsl(${29+je()*6} ${26+je()*9}% ${u}%)`,n.fillRect(l,o*r,c,r);for(let d=0;d<26;d++){n.strokeStyle=`rgba(70,42,20,${.03+je()*.07})`,n.lineWidth=.6+je()*1.6;let f=o*r+je()*r;n.beginPath(),n.moveTo(l,f),n.bezierCurveTo(l+c*.3,f+je()*8-4,l+c*.6,f+je()*8-4,l+c,f),n.stroke()}n.fillStyle="rgba(40,24,12,.5)",n.fillRect(l,o*r,1.6,r),l+=c}n.fillStyle="rgba(40,24,12,.42)",n.fillRect(0,o*r,t,1.6)}tc(n,t,e,9)}),VT=fa(512,512,(n,t,e)=>{n.fillStyle="#a9a6a0",n.fillRect(0,0,t,e);for(let i=0;i<2;i++)for(let r=0;r<2;r++){n.fillStyle=`hsl(40 7% ${79+je()*4}%)`,n.fillRect(i*256+2,r*256+2,252,252);for(let o=0;o<9;o++){n.strokeStyle=`rgba(120,115,108,${.05+je()*.09})`,n.lineWidth=1+je()*3;let l=i*256+je()*252,c=r*256+je()*252;n.save(),n.beginPath(),n.rect(i*256+2,r*256+2,252,252),n.clip(),n.beginPath(),n.moveTo(l,c),n.bezierCurveTo(l+60,c+30,l+30,c+90,l+130,c+130),n.stroke(),n.restore()}}tc(n,t,e,7)}),Z0=fa(512,512,(n,t,e)=>{n.fillStyle="#9b9a96",n.fillRect(0,0,t,e);for(let i=0;i<60;i++){let r=30+je()*90,o=je()*t,l=je()*e,c=n.createRadialGradient(o,l,0,o,l,r);c.addColorStop(0,`rgba(${je()<.5?"70,70,68":"190,189,184"},.1)`),c.addColorStop(1,"rgba(128,128,126,0)"),n.fillStyle=c,n.fillRect(0,0,t,e)}tc(n,t,e,16)}),HT=fa(512,256,(n,t,e)=>{n.fillStyle="#e9e6e0",n.fillRect(0,0,t,e);for(let i=0;i<16;i++){n.strokeStyle=`rgba(110,108,106,${.08+je()*.2})`,n.lineWidth=.5+je()*2;let r=je()*t;n.beginPath(),n.moveTo(r,0),n.bezierCurveTo(r+80,e*.3,r-30,e*.6,r+120,e),n.stroke()}tc(n,t,e,5)}),nd=(n,t)=>fa(256,256,(e,i,r)=>{e.fillStyle=n,e.fillRect(0,0,i,r);for(let o=0;o<i;o+=4)for(let l=0;l<r;l+=4)e.fillStyle=`rgba(${je()<.5?"0,0,0":"255,255,255"},${je()*t})`,e.fillRect(o,l,(o+l)%8?4:3,3)}),WT=fa(512,384,(n,t,e)=>{n.fillStyle="#d8ccb8",n.fillRect(0,0,t,e),n.strokeStyle="#8f6a4e",n.lineWidth=10,n.strokeRect(22,22,t-44,e-44),n.lineWidth=2,n.strokeRect(38,38,t-76,e-76),n.strokeStyle="rgba(143,106,78,.55)";for(let i=0;i<7;i++)for(let r=0;r<5;r++){let o=80+i*58,l=74+r*58;n.beginPath(),n.moveTo(o,l-20),n.lineTo(o+20,l),n.lineTo(o,l+20),n.lineTo(o-20,l),n.closePath(),n.stroke()}tc(n,t,e,26)}),rn=(n,t={})=>new Kn({color:n,roughness:.8,...t}),XT={oak:[X0,2.2,.5],tiles:[VT,1.2,.32],slab:[Z0,3,.78]},ht={linen:rn(16777215,{map:nd("#e8e3d9",.07),roughness:.95}),sheet:rn(16184301,{roughness:.9}),sofa:rn(16777215,{map:nd("#9a968c",.1),roughness:.97}),throwC:rn(16777215,{map:nd("#a8654a",.1),roughness:.97}),walnut:rn(5979434,{roughness:.48}),oakM:rn(11570019,{roughness:.55}),cab:rn(14934232,{roughness:.5}),navy:rn(3622478,{roughness:.5}),top:rn(16777215,{map:HT,roughness:.22}),steel:rn(12172993,{metalness:.85,roughness:.32}),black:rn(1513755,{roughness:.28}),screen:rn(790290,{roughness:.08,metalness:.4}),porcelain:rn(16250610,{roughness:.13}),brass:rn(12094020,{metalness:.95,roughness:.3}),mirror:rn(13227224,{metalness:1,roughness:.04}),rug:rn(16777215,{map:WT,roughness:1}),leaf:rn(4942661,{roughness:.8}),pot:rn(13222840),white:rn(15855593,{roughness:.5}),brick:rn(9132615,{roughness:.95}),fire:rn(16754002,{emissive:16742944,emissiveIntensity:1.7}),shade:rn(16773336,{emissive:16764820,emissiveIntensity:.5}),cloth:rn(16777215,{map:nd("#8d2f2a",.08),roughness:.9}),glass:new wl({color:14675696,transparent:!0,opacity:.22,roughness:.03})},Wi=(n,t,e,i,r,o)=>{let l=new Re(t,e);return l.position.set(i,r,o),l.castShadow=e!==ht.glass,l.receiveShadow=!0,n.add(l),l},ie=(n,t,e,i,r,o,l,c)=>Wi(n,new zn(t,e,i),r,o,l+e/2,c),Xe=(n,t,e,i,r,o,l,c,u=.06)=>Wi(n,new da(t,e,i,4,Math.min(u,t/2.1,e/2.1,i/2.1)),r,o,l+e/2,c),He=(n,t,e,i,r,o,l,c,u=28)=>Wi(n,new ri(t,e,i,u),r,o,l+i/2,c),Ql=(n,t,e,i,r,o,l,c=.025)=>{for(let u of[-1,1])for(let d of[-1,1])He(n,c,c*.75,i,r,o+u*(t/2-c*2),0,l+d*(e/2-c*2),12)},H0=(n,t,e,i=1.1)=>{He(n,.17,.13,.32,ht.pot,t,0,e);for(let r=0;r<15;r++){let o=r*2.4,l=i*(.45+.4*(r*7%5)/5),c=Wi(n,new Nn(1,8,6),ht.leaf,t+Math.cos(o)*l*.24,.3+l*.52,e+Math.sin(o)*l*.24);c.scale.set(.05,l*.5,.014),c.rotation.set(Math.sin(o)*.5,-o,-Math.cos(o)*.5)}},W0=(n,t,e,i)=>{He(n,.05,.07,.22,ht.brass,t,e,i,16),He(n,.1,.15,.2,ht.shade,t,e+.22,i,24)},ZT=(n,t,e,i,r,o)=>{for(let l=0;l<e;l++)ie(n,.012,.14,.02,ht.steel,t+i*(l+.5)+i*.36,r,o)},id={bedroom(n,t,e){let i=t>3.1?1.93:1.5,r=2.03,o=-e/2+.1;if(t>2.9&&e>2.9){let l=ie(n,Math.min(t-.7,i+1.1),.012,1.7,ht.rug,0,0,o+r-.35);l.castShadow=!1}ie(n,i+.1,.26,r,ht.walnut,0,.06,o+r/2+.05),Xe(n,i+.22,1.12,.09,ht.sofa,0,.06,o+.02,.04),Xe(n,i,.24,r-.04,ht.sheet,0,.32,o+r/2+.06,.07),Xe(n,i+.07,.1,r*.64,ht.linen,0,.51,o+r*.67+.06,.05),Xe(n,i+.09,.05,.5,ht.throwC,0,.59,o+r*.83,.024);for(let l of[-1,1]){let c=Xe(n,i*.43,.17,.44,ht.sheet,l*i*.235,.55,o+.36,.08);c.rotation.x=.32,t>i+1.2&&(Xe(n,.46,.42,.4,ht.walnut,l*(i/2+.36),.08,o+.22,.012),W0(n,l*(i/2+.36),.5,o+.18))}e>3.4&&(ie(n,Math.min(1.5,t-1),.78,.44,ht.walnut,0,.06,e/2-.3).visible=t>3.4)},living(n,t,e){let i=Math.min(2.4,t-.7),r=-e/2+.55;ie(n,Math.min(t-.6,3),.014,Math.min(e-1,2.1),ht.rug,0,0,Math.min(.1,r+1.35)).castShadow=!1,Xe(n,i,.26,.92,ht.sofa,0,.14,r,.05),Xe(n,i,.52,.22,ht.sofa,0,.34,r-.36,.09);for(let o of[-1,1]){Xe(n,.18,.46,.92,ht.sofa,o*(i/2-.09),.14,r,.07),Xe(n,(i-.4)/2-.02,.17,.66,ht.sofa,o*(i-.4)/4,.38,r+.08,.07);let l=Xe(n,.42,.42,.13,o<0?ht.throwC:ht.linen,o*(i/2-.42),.52,r-.14,.06);l.rotation.x=-.25}Ql(n,i-.1,.8,.14,ht.walnut,0,r),t>3.6&&e>3&&(Xe(n,.86,.22,1.5,ht.sofa,i/2-.43,.16,r+.75,.06),Xe(n,.8,.15,1.4,ht.sofa,i/2-.43,.38,r+.8,.06)),e>2.6&&(ie(n,1.05,.035,.58,ht.oakM,-.25,.38,r+1.28),Ql(n,1,.52,.38,ht.black,-.25,r+1.28,.016),Xe(n,.26,.03,.19,ht.navy,-.45,.415,r+1.25,.008),He(n,.06,.045,.06,ht.porcelain,0,.415,r+1.33)),e>3.2&&(ie(n,Math.min(1.9,t-.8),.42,.4,ht.walnut,0,.08,e/2-.28),ie(n,Math.min(1.45,t-1),.82,.045,ht.screen,0,.58,e/2-.24)),t>3.4&&H0(n,-t/2+.4,-e/2+.4,1.5)},kitchen(n,t,e){let i=-e/2+.32,r=t-.12,o=.92,l=r-o,c=-r/2+o;Xe(n,o-.03,1.8,.7,ht.steel,-r/2+o/2,.02,i+.03,.02),ie(n,.008,1.76,.012,ht.black,-r/2+o/2,.04,i+.385);for(let f of[-1,1])ie(n,.018,.7,.03,ht.steel,-r/2+o/2+f*.06,.85,i+.4);ie(n,l,.1,.52,ht.black,c+l/2,0,i-.03),ie(n,l,.77,.6,ht.navy,c+l/2,.1,i),ie(n,l+.02,.04,.65,ht.top,c+l/2,.87,i+.015);let u=Math.max(1,Math.round(l/.5));ZT(n,c,u,l/u,.66,i+.31);for(let f=1;f<u;f++)ie(n,.006,.76,.01,ht.black,c+l*f/u,.1,i+.3);let d=c+l*.62;ie(n,.76,.88,.64,ht.steel,d,.02,i+.02),ie(n,.74,.02,.58,ht.screen,d,.905,i);for(let f of[-1,1])for(let g of[-1,1])Wi(n,new Ko(.085,.008,8,28).rotateX(Math.PI/2),ht.steel,d+f*.18,.93,i+g*.14);if(ie(n,.56,.36,.012,ht.screen,d,.3,i+.345),ie(n,.6,.022,.03,ht.steel,d,.74,i+.37),l>1.7){let f=c+Math.min(.55,l*.2);ie(n,.5,.012,.38,ht.steel,f,.905,i+.02),ie(n,.44,.014,.32,ht.black,f,.906,i+.02),He(n,.013,.013,.3,ht.steel,f,.91,i-.2,12),ie(n,.022,.022,.2,ht.steel,f,1.2,i-.1)}if(e>3&&t>2.8){let f=Math.min(1.9,t-1.3),g=i+1.55;ie(n,f,.86,.7,ht.cab,0,.02,g),ie(n,f+.12,.04,.95,ht.top,0,.88,g+.1);for(let m=0;m<(f>1.5?3:2);m++){let _=(m-(f>1.5?1:.5))*.56;He(n,.17,.17,.05,ht.walnut,_,.63,g+.62),He(n,.018,.018,.61,ht.black,_,.02,g+.62,12),He(n,.17,.18,.018,ht.black,_,0,g+.62)}}},toilet(n,t,e){let i=-e/2,r=Math.min(1.1,t*.45),o=-t/2+r/2+.06;ie(n,r,.72,.5,ht.walnut,o,.1,i+.28),ie(n,r+.02,.03,.53,ht.top,o,.82,i+.29),He(n,.2,.15,.1,ht.porcelain,o,.85,i+.3),He(n,.17,.17,.008,ht.mirror,o,.945,i+.3),He(n,.012,.012,.22,ht.brass,o,.85,i+.1,12);let l=o+r/2+.45;if(l<t/2-.2){Xe(n,.38,.4,.17,ht.porcelain,l,.4,i+.12,.03);let c=Wi(n,new ri(.19,.13,.4,32),ht.porcelain,l,.2,i+.45);c.scale.z=1.3;let u=Wi(n,new ri(.2,.2,.04,32),ht.white,l,.42,i+.45);u.scale.z=1.28}if(e>1.9){let c=Math.min(1.6,t-.16),u=e/2-.44;Xe(n,c,.55,.75,ht.porcelain,0,0,u,.11),Xe(n,c-.18,.05,.55,rn(14673638,{roughness:.1}),0,.51,u,.02),Wi(n,new Cn(c*.55,1.35),ht.glass,-c*.22,1.2,u-.38).material.side=wn}},pooja(n,t,e){let i=-e/2+.36,r=Math.min(1.25,t-.3);ie(n,Math.min(1.5,t-.2),.012,Math.min(1.1,e-.9),ht.cloth,0,0,i+.95).castShadow=!1,ie(n,r,.62,.52,ht.walnut,0,.03,i),ie(n,r+.06,.035,.58,ht.top,0,.65,i+.01);for(let l=0;l<2;l++)ie(n,.02,.02,.02,ht.brass,(l-.5)*.08,.4,i+.27);for(let l of[-1,1])for(let c of[-.2,.18])He(n,.024,.03,.72,ht.oakM,l*(r/2-.07),.685,i+c,18);ie(n,r,.05,.5,ht.oakM,0,1.4,i);for(let l=0;l<4;l++)He(n,r*(.27-l*.06),r*(.31-l*.06),.09,ht.oakM,0,1.45+l*.09,i,8);He(n,0,.03,.14,ht.brass,0,1.81,i,16),ie(n,r-.16,.68,.02,ht.throwC,0,.69,i-.22),Xe(n,.3,.4,.03,ht.brass,0,.72,i-.18,.01),Xe(n,.25,.35,.035,ht.linen,0,.745,i-.175,.01);for(let l of[-1,1]){He(n,.045,.02,.03,ht.brass,l*.28,.685+.09,i+.1,20),He(n,.012,.012,.09,ht.brass,l*.28,.685,i+.1,12),He(n,.035,.045,.012,ht.brass,l*.28,.685,i+.1,20);let c=Wi(n,new Nn(.012,8,8),ht.fire,l*.28,.83,i+.1);c.scale.y=2}He(n,.1,.09,.016,ht.brass,0,.685,i+.12);let o=He(n,.012,.04,.06,ht.brass,0,1.28,i+.12,18);o.castShadow=!1},study(n,t,e){let i=-e/2+.38,r=Math.min(1.5,t-.4);ie(n,r,.035,.7,ht.oakM,0,.71,i),Ql(n,r-.1,.6,.71,ht.black,0,i,.02),ie(n,.62,.36,.02,ht.screen,0,.9,i-.16),He(n,.02,.02,.16,ht.steel,0,.745,i-.17,12),He(n,.11,.11,.012,ht.steel,0,.745,i-.17),Xe(n,.4,.018,.13,ht.white,0,.746,i+.12,.006),W0(n,-r/2+.18,.745,i-.12),Xe(n,.48,.09,.47,ht.sofa,0,.45,i+.72,.04),Xe(n,.46,.55,.08,ht.sofa,0,.57,i+.96,.04),He(n,.025,.025,.36,ht.steel,0,.09,i+.72,12);for(let o=0;o<5;o++){let l=o*1.257,c=ie(n,.27,.03,.035,ht.black,Math.cos(l)*.14,.05,i+.72+Math.sin(l)*.14);c.rotation.y=-l}if(t>2.5){let o=t/2-.2;for(let l=0;l<5;l++)ie(n,.3,.025,.9,ht.walnut,o,.1+l*.42,-e/2+.6);for(let l of[-1,1])ie(n,.3,1.8,.025,ht.walnut,o,.05,-e/2+.6+l*.45);for(let l=0;l<4;l++)for(let c=0;c<11;c++)ie(n,.17,.2+(c*7+l*3)%5*.025,.036,[ht.navy,ht.linen,ht.throwC,ht.oakM][(c*3+l)%4],o,.125+l*.42,-e/2+.24+c*.045)}},laundry(n,t,e){let i=-e/2+.38,r=t>1.45?[-.35,.35]:[0];for(let o of r){Xe(n,.66,.94,.66,ht.white,o,.02,i,.025);let l=Wi(n,new Ko(.2,.022,12,40),ht.steel,o,.48,i+.34);Wi(n,new ri(.19,.19,.02,36).rotateX(Math.PI/2),ht.screen,o,.48,i+.33),ie(n,.58,.09,.008,ht.black,o,.83,i+.332)}ie(n,Math.min(1.5,t-.1),.04,.7,ht.oakM,0,.98,i)},furnace(n,t,e){Xe(n,.56,1.45,.72,ht.steel,-.4,0,0,.02),ie(n,.3,.7,.3,ht.steel,-.4,1.45,0),He(n,.27,.27,1.35,ht.white,.42,.05,0,36),He(n,.03,.03,.5,ht.brass,.36,1.4,0,12)},fireplace(n){ie(n,1.5,1.2,.4,ht.brick,0,0,0),ie(n,1.8,.09,.52,ht.walnut,0,1.2,.03),ie(n,.82,.68,.06,ht.black,0,.1,.19),ie(n,.7,.05,.07,ht.fire,0,.17,.21),ie(n,1.7,.05,.85,ht.top,0,0,.22),ie(n,1.1,1,.32,ht.brick,0,1.29,-.03)},stairs(n,t,e){let r=Math.min(1.05,t),o=Math.min(e,3.4),l=2.4/13*.5;for(let c=0;c<13;c++)ie(n,r,l*(c+1),o/13,ht.white,0,0,o/2-(c+.5)*o/13),ie(n,r+.02,.03,o/13+.03,ht.oakM,0,l*(c+1),o/2-(c+.5)*o/13)},basement(n,t,e){id.living(n,Math.min(t,3.5),Math.min(e,3))},other(n,t,e){let i=Math.min(1.8,t-1.3),r=Math.min(.95,e-1.5);if(i<.8||r<.5)return;ie(n,Math.min(t-.5,i+1.1),.012,Math.min(e-.5,r+1.3),ht.rug,0,0,0).castShadow=!1,ie(n,i,.04,r,ht.walnut,0,.71,0),Ql(n,i-.16,r-.16,.71,ht.walnut,0,0,.035);let o=i>1.4?2:1;for(let l of[-1,1])for(let c=0;c<o;c++){let u=(c-(o-1)/2)*.72,d=l*(r/2+.2);Xe(n,.46,.07,.44,ht.linen,u,.43,d,.03),Xe(n,.44,.44,.05,ht.linen,u,.5,d+l*.2,.024),Ql(n,.44,.42,.43,ht.walnut,u,d,.018)}He(n,.13,.08,.08,ht.porcelain,0,.75,0)},locker(n){Xe(n,.8,1.1,.6,ht.steel,0,0,0,.02),He(n,.07,.07,.05,ht.black,.15,.6,.3).rotation.x=Math.PI/2},mirror(n){ie(n,.8,1.7,.05,ht.walnut,0,.05,0),ie(n,.7,1.6,.055,ht.mirror,0,.1,0)},plant(n){H0(n,0,0,1.4)},water(n){He(n,.6,.65,.55,ht.brick,0,0,0,40),He(n,.5,.5,.03,ht.mirror,0,.53,0,40)}},qT=["kitchen","toilet","laundry","water"],YT=["garage","furnace","basement"];q0=n=>{let t=X0.clone();return t.repeat.set(n/2.2,n/2.2),t.needsUpdate=!0,t},Y0=n=>{let t=Z0.clone();return t.repeat.set(n/3,n/3),t.needsUpdate=!0,t}});function xd(n=""){nc=/condo|apartment/i.test(n)?"condo":/town|semi/i.test(n)?"town":"detached",zp=pc[nc],vd.visible=nc==="detached"}function mc(n){uc=n??180}function p2(n){Object.assign(n.uniforms,ld),n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
varying vec2 sp;`).replace("#include <begin_vertex>",`#include <begin_vertex>
sp=position.xz;`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 sp;uniform float cr,top;`).replace("#include <map_fragment>",`#include <map_fragment>
#ifdef USE_MAP
{float e=1.6/2048.;vec3 b=(texture2D(map,vMapUv+vec2(e,0.)).rgb+texture2D(map,vMapUv-vec2(e,0.)).rgb+texture2D(map,vMapUv+vec2(0.,e)).rgb+texture2D(map,vMapUv-vec2(0.,e)).rgb)*.25;diffuseColor.rgb=max(diffuseColor.rgb+(diffuseColor.rgb-b)*.9,0.);}
#endif
float sr=length(sp);if(sr>cr)discard;diffuseColor.rgb=mix(pow(diffuseColor.rgb,vec3(.74))*.74,pow(diffuseColor.rgb,vec3(.88))*mix(1.,.42,smoothstep(6.5,6.9,sr)),top);`)}function xv(){for(let n of yd){let t=Md[n],e=pr[n],i=lm(n),r=t.userData;for(let _ of["plate","deck","cut","full"])r[_]&&t.remove(r[_]);let o=new rs(i.map(([_,M])=>new dt(_,-M))),l=new Re(e?new Cn(Ne,Fe).rotateX(-Math.PI/2):new Jo(o).rotateX(-Math.PI/2),new Kn({map:e||null,color:e?16777215:16774106,transparent:!0,roughness:1,depthWrite:!1,side:wn}));l.position.y=-.02;let c=new Re(new kr(o,{depth:.14,bevelEnabled:!1}).rotateX(-Math.PI/2),[new Kn({map:n<0?Y0(1/Pn):q0(1/Pn),roughness:n<0?.85:.5}),g2]);c.position.y=-.14,c.receiveShadow=c.castShadow=!0;let u=new de,d=new de,f=(_,M,w,v,y,b,C,T)=>xn(new zn(_,M,w),v,y,b+M/2,C,T),g=n<0?yt.stone:yt.siding,m=Vp();i.forEach(([_,M],w)=>{let[v,y]=i[(w+1)%i.length],b=Math.hypot(v-_,y-M);if(b<.05)return;let C=-Math.atan2(y-M,v-_),T=(_+v)/2,N=(M+y)/2,E=bd(i,T+Math.sin(C)*.04,N+Math.cos(C)*.04)?-1:1;for(let[x,A]of[[u,m],[d,_r-.02]]){let F=new de;if(F.position.set(T,0,N),F.rotation.y=C,x.add(F),f(b+.08,A+.14,.04,g,0,-.14,E*.03,F),f(b+.02,A,.04,yt.plaster,0,0,-E*.01,F),x===u)f(b+.1,.025,.1,yt.trim,0,A,E*.01,F);else{f(b+.1,.07,.06,yt.trim,0,_r-.09,E*.04,F);let D=Math.floor(b/Pn/2.9);for(let H=0;H<D;H++){let G=Rn((H-(D-1)/2)*b/D,_r*.53,E*.02,1.25*Pn,1.2*Pn,E<0?Math.PI:0);F.add(G)}}}}),t.add(l,c,u,d),Object.assign(r,{plate:l,deck:c,cut:u,full:d})}mr&&eo.remove(mr),mr=um("Front"),eo.add(mr)}function yv(n){Vn=n}function gc(n,t,e){if(vn=n||null,!vn)return;let i=Math.max(n.w,n.d)/6.4;Ne=n.w/i,Fe=n.d/i,Pn=1/i,_r=_n.clamp(2.7*Pn,.8,1.35),xv(),t||(_a.visible=!1);for(let[r,o]of[[sm,t],[rm,e]])if(o){let l=new pi(o);l.colorSpace=cn,l.anisotropy=8,r.map?.dispose(),r.map=l,r.needsUpdate=!0}e&&(_a.visible=!0)}function Sd(n,t=Vn){pr[t]?.dispose(),pr[t]=n?new pi(n):null,n&&(pr[t].colorSpace=cn,pr[t].anisotropy=8),vn&&xv()}function _c(n,t){let e=n.x*Ne,i=n.z*Fe,r=((Math.atan2(e,-i)*180/Math.PI+uc-180)%360+360)%360;return{deg:Math.round(r)%360,zone:t!=="entrance"&&Math.abs(n.x)<1/6&&Math.abs(n.z)<1/6?"CENTRE":md[Math.round(r/45)%8]}}function x2(n){let t=n.pos,e=bv.includes(n.icon)?.85:.5;if(n.icon==="entrance"&&vn.shape&&!pr[n.pos.f]){let i=1e9,r=vn.shape.map(([c,u])=>[c*Ne,u*Fe]),o=t.x*Ne,l=t.z*Fe;r.forEach(([c,u],d)=>{let[f,g]=r[(d+1)%r.length],m=f-c,_=g-u,M=_n.clamp(((o-c)*m+(l-u)*_)/(m*m+_*_||1),0,1),w=c+M*m,v=u+M*_,y=Math.hypot(o-w,l-v);if(y<i){i=y;let b=Math.hypot(m,_)||1,C=_/b,T=-m/b;bd(r,w+C*.05,v+T*.05)&&(C=-C,T=-T),n.ry=Math.atan2(C,T),t.x=w/Ne,t.z=v/Fe}})}else if(n.icon==="entrance"){n.ry=null;let i=(.5-Math.abs(t.x))*Ne,r=(.5-Math.abs(t.z))*Fe;t.x=_n.clamp(t.x,-.5,.5),t.z=_n.clamp(t.z,-.5,.5),i<r?t.x=Math.sign(t.x||1)*.5:t.z=Math.sign(t.z||1)*.5}else t.x=_n.clamp(t.x,-e,e),t.z=_n.clamp(t.z,-e,e)}function y2(n,t,e){let i=n.pos.x*Ne,r=n.pos.z*Fe,o=[i-t/2,i+t/2,r-e/2,r+e/2];if(bv.includes(n.icon)&&n.icon!=="other")return o;let l=lm(n.pos.f),c=.035;o[0]=Math.max(o[0],-Ne/2+c),o[1]=Math.min(o[1],Ne/2-c),o[2]=Math.max(o[2],-Fe/2+c),o[3]=Math.min(o[3],Fe/2-c);for(let u=0;u<40;u++){let d=!0,[f,g,m,_]=o,M=(g-f)*.04,w=(_-m)*.04;for(let[v,y]of[[0,2],[1,2],[0,3],[1,3]])bd(l,o[v]+(v?-1:1)*.001-(v?-1:1)*c,o[y]+(y===3?-1:1)*.001-(y===3?-1:1)*c)||(d=!1,o[v]+=v?-M:M,o[y]+=y===3?-w:w);if(d)break}return o}function vc(n){let t=n.g,e=n.pos;t.clear(),n.key=Tv(n);let i=n.icon==="entrance",r=wv.includes(n.icon),o=Math.max(.7,(e.w||1.7/Ne)*Ne),l=Math.max(.7,(e.d||1.7/Fe)*Fe),c=new de;t.add(c),n.floor=null;let u;if(i||r)u=Gp(n.icon,1.6,3),u.scale.setScalar(Pn),c.add(u);else{let[d,f,g,m]=y2(n,o,l),_=Math.max(.3,f-d),M=Math.max(.3,m-g),w=Vp();c.position.set((d+f)/2-e.x*Ne,0,(g+m)/2-e.z*Fe),u=Gp(n.icon,_/Pn,M/Pn),u.scale.setScalar(Pn),c.add(u),n.floor=Lp(n.icon,_/Pn,M/Pn),n.floor.scale.set(_,1,M),n.floor.position.y=.006+qi.length%12*6e-4,n.floor.receiveShadow=!0,c.add(n.floor);let v=lm(e.f),y=(d+f)/2,b=(g+m)/2,C=(E,x)=>!bd(v,y+(E==="x"?x*(_/2+.13):0),b+(E==="z"?x*(M/2+.13):0)),T=e.z>.12,N=e.x>0?-1:1;for(let[E,x]of[["x",-1],["x",1],["z",-1],["z",1]]){if(C(E,x))continue;let A=E==="z"?_:M,F=T?E==="x"&&x===N:E==="z"&&x===1,D=Math.min(.95*Pn,A*.4),H=F?[[(A-D)*.72,-(A-(A-D)*.72)/2],[(A-D)*.28,(A-(A-D)*.28)/2]]:[[A,0]];for(let[G,W]of H)for(let[Z,J,Y,K]of[[.05,0,w,yt.plaster],[.066,w,w+.02,yt.trim]])xn(new zn(E==="z"?G+.05:Z,Y-J,E==="z"?Z:G+.05),K,E==="z"?W:x*_/2,(J+Y)/2,E==="z"?x*M/2:W,c)}}n.lb=um(n.label||"",Fp[n.status]),n.lb.scale.multiplyScalar(.8),n.lb.position.set(c.position.x,i?2.9*Pn:r?1.9*Pn:Vp()+.36,c.position.z+(i?.2:0)),t.add(n.lb),n.solid=[c,n.lb],n.bub=i?S2():M2(n.icon,o,l),n.note=null,t.add(n.bub)}function M2(n,t,e){let i=new de,r=j0[n]||j0.other,o=new Re(new Os(.5,56).rotateX(-Math.PI/2),Hp(r,.58)),l=new Re(new Gr(.475,.5,64).rotateX(-Math.PI/2),Hp(16777215,.95));return o.renderOrder=5,l.renderOrder=6,i.add(o,l),i.scale.set(t,1,e),i.position.y=.6,i}function S2(){let n=new de,t=(r,o,l=1)=>{let c=new Re(r.rotateX(-Math.PI/2),Hp(o,l));return c.renderOrder=7,n.add(c),c};t(new Os(.42,40),727590,.55),t(new Cn(.62,.1),16777215).position.z=0,t(new Cn(.06,.58),16758062).position.set(-.29,0,-.29),t(new Gr(.555,.585,28,1,0,Math.PI/2),16777215,.8).position.x=-.29,t(new Cn(.09,.5),16758062).position.z=.62;let i=new rs([new dt(-.2,0),new dt(.2,0),new dt(0,-.28)]);return t(new Jo(i),16758062).position.z=.85,n.position.y=.62,n}function w2(n){let t=_c(n.pos,n.icon),e=t.zone==="CENTRE"?"Centre":t.zone+" "+t.deg+"\xB0";n.note?.userData.txt!==e&&(n.note&&(n.g.remove(n.note),n.note.material.map.dispose()),n.note=b2(n.label||"",e),n.note.userData.txt=e,n.g.add(n.note))}function cc(n,t,e,i){let r={real:!0,icon:n,status:t,label:e,pos:v2(n,i),g:new de,t:0};return vc(r),fd(r,!0),Md[r.pos.f].add(r.g),qi.push(r),r}function Av(n,t,e,i){let r={it:null,resize(c){let u=r.it;u&&(u.pos.w=_n.clamp(u.pos.w*c,.1,1),u.pos.d=_n.clamp(u.pos.d*c,.1,1),vc(u))},end(c){return Zi===l&&(Zi=null),!c&&r.it&&ya(r.it),r.it}},o=()=>{let c=_c(r.it.pos,n);Qr=c.zone,i(c)},l={down(c){if(!r.it)return!1;let u=(c.x-r.it.pos.x)*Ne,d=(c.z-r.it.pos.z)*Fe;return Math.hypot(u,d)>Math.max(44*Qn,(r.it.pos.w||0)*Ne/2)?!1:(l.o={x:r.it.pos.x-c.x,z:r.it.pos.z-c.z},!0)},move(c){tv(r.it,{x:c.x+l.o.x,z:c.z+l.o.z}),o()},tap(c){r.it?tv(r.it,c):r.it=cc(n,null,t,c),o()}};return Zi=l,e&&(r.it=cc(n,null,t,e),o()),r}function Cv(n){let t=null,e=null,i=null,r=c=>{rd();let u=_c(me.pos,me.icon);Qr=u.zone,n(me,u,c)},o=c=>{let u=c.x*Ne,d=c.z*Fe,f=30*Qn,g=1e9,m=null;for(let _ of qi){if(_.pos.f!==Vn)continue;let M=u-_.pos.x*Ne,w=d-_.pos.z*Fe,v=_.icon==="entrance",y=Math.max(f,(_.pos.w||0)*Ne/2),b=Math.max(f,(_.pos.d||0)*Fe/2),C=v?Math.hypot(M,w)/(f*1.5):Math.hypot(M/y,w/b);C<1&&(v?C-1:C)<g&&(g=v?C-1:C,m=_)}return m};Zi={down(c){if(t=null,i)return!1;let u=c.x*Ne,d=c.z*Fe;if(me&&vs.visible){let g=Math.hypot(me.pos.x*Ne-u,me.pos.z*Fe-d);if(vs.children.some(m=>{let _=Math.hypot(m.position.x-u,m.position.z-d);return _<24*Qn&&_<g*.8}))return t="size",e={x:Math.max(.02,Math.abs(c.x-me.pos.x)),z:Math.max(.02,Math.abs(c.z-me.pos.z)),w:me.pos.w,d:me.pos.d},!0}let f=o(c);return f?(me=f,t="move",e={x:f.pos.x-c.x,z:f.pos.z-c.z},r(),!0):!1},move(c){me&&(t==="move"?(me.pos.x=c.x+e.x,me.pos.z=c.z+e.z,fd(me),r()):t==="size"&&(me.pos.w=_n.clamp(e.w*Math.abs(c.x-me.pos.x)/e.x,.06,1),me.pos.d=_n.clamp(e.d*Math.abs(c.z-me.pos.z)/e.z,.06,1),vc(me),fd(me),r()))},tap(c){i?(me=cc(i.icon,null,i.label,c),i=null,r(!0)):(me=null,rd(),Qr=null)}};let l=()=>{for(let[c,u]of[[-.27,.24],[.27,.24],[-.27,-.24],[.27,-.24],[0,-.3],[-.33,0],[.33,0],[0,.3],[0,0]])if(!qi.some(d=>d.pos.f===Vn&&d.icon!=="entrance"&&Math.hypot((d.pos.x-c)*Ne,(d.pos.z-u)*Fe)<1))return{x:c,z:u};return{x:0,z:0}};return{add(c,u,d){let f=d?hc(d):c==="entrance"?{x:0,z:.5}:l();f&&(me=cc(c,null,u,f),t="move",e={x:0,z:0},r(!0))},drag(c){let u=hc(c);u&&me&&Zi.move(u)},deselect(){me=null,rd(),Qr=null},remove(){me&&ya(me),me=null,rd(),Qr=null}}}function Lv(n,t){Wp={x:n,y:t}}function Ed(n,t,e,i,r){if(vn&&r)return cc(n,e,i,r);let o=dc[gd(t)];if(o&&K0[n]&&o.m.color.set(K0[n]),o&&i&&o.items.filter(f=>f.tag).length<3){var l=um(i);o.g.add(l),l.position.y=1.95+o.items.filter(f=>f.tag).length*.46}if(!o)return null;let c=new de,u=Gp(n,3.9,3.9);if(u.scale.setScalar(.47),c.add(u),!wv.includes(n)){let f=Lp(n,4.1,4.1);f.scale.set(1.93,1,1.93),f.position.y=.012,c.add(f)}c.userData.t=0,c.scale.setScalar(.001),o.g.add(c);let d={g:c,status:e,z:o,tag:l};return o.items.push(d),o.items.forEach((f,g)=>{let m=o.items.length;f.s=m===1?1:.5,f.px=m===1?0:g%2?.48:-.48,f.pz=m<3?0:g%4<2?-.48:.48}),Td(o),d}var ks,av,Fp,ga,yi,ac,ai,jr,fr,lv,cd,yr,Bp,cv,$T,JT,hv,J0,uv,KT,dv,_s,Jp,Kp,fv,jT,QT,xi,Le,yt,jp,t2,xn,se,Zs,e2,Mr,Xs,uc,hd,md,gd,n2,i2,pv,Mi,gs,Qp,s2,r2,o2,a2,lc,mv,l2,dc,c2,K0,h2,fc,Si,u2,tn,Rn,tm,_d,vd,gv,pc,zp,nc,kp,Gp,em,od,ad,d2,_v,nm,ic,im,ud,f2,xa,eo,vn,Ne,Fe,Kr,Pn,_r,ld,vv,sm,rm,dd,om,_a,am,sc,Qr,Vn,yd,pr,Md,qi,m2,mr,g2,Vp,lm,cm,Mv,Sv,bv,wv,bd,_2,v2,Tv,Np,j0,Hp,b2,Ev,fd,T2,ya,Zi,Q0,sd,E2,hc,tv,vs,me,rd,Pv,va,Rv,gr,Xi,Vs,Wp,hr,to,Xp,Iv,pd,Dp,qs,Qn,wd,vr,xr,ms,Nv,hm,jn,Zp,us,ds,Qe,fs,ur,Gs,Dv,Gn,hs,qp,dr,We,Ov,Uv,Fv,Ys,Yp,ev,Td,um,dm,fm,Bv,pm,ps,Ws,rc,oc,ma,Hs,$p,Op,pa,nv,A2,iv,sv,C2,Up,ec,P2,rv,ov,zv=Sn(()=>{Ii();D0();O0();B0();k0();G0();$0();Ip();ks=matchMedia("(prefers-reduced-motion:reduce)").matches,av={NW:[-1,-1],N:[0,-1],NE:[1,-1],W:[-1,0],CENTRE:[0,0],E:[1,0],SW:[-1,1],S:[0,1],SE:[1,1]},Fp={good:3130770,okay:16758062,bad:15878447,neutral:9416890},ga=document.getElementById("gl"),yi=new Yu({canvas:ga,antialias:!0,powerPreference:"high-performance"});yi.toneMapping=qr;yi.toneMappingExposure=1.35;ac=matchMedia("(pointer:coarse)").matches;yi.shadowMap.enabled=!0;yi.shadowMap.type=Wr;ai=new Vo,jr=new Fn(38,1,.1,600),fr={time:{value:0},dawn:{value:0},sun:{value:new k(1,0,0)}},lv=`uniform float time,dawn; uniform vec3 sun;
float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y);}
vec3 sky(vec3 d){float h=clamp(d.y,0.,1.),s=max(dot(d,sun),0.),side=.5+.5*dot(normalize(d.xz+1e-4),normalize(sun.xz));
 vec3 top=mix(vec3(.008,.03,.07),vec3(.05,.2,.36),dawn);
 vec3 hor=mix(mix(vec3(.03,.09,.15),vec3(.34,.17,.12),side*side),mix(vec3(.3,.36,.42),vec3(1.,.5,.2),side),dawn);
 vec3 c=mix(hor,top,pow(h,.42)); c+=vec3(1.,.42,.12)*pow(s,7.)*(.22+.4*dawn);
 float cl=noise(d.xz/(h+.12)*1.6+time*.012)*noise(d.xz/(h+.12)*4.+3.); c+=vec3(1.,.55,.38)*smoothstep(.25,.7,cl)*(.07+.3*dawn)*smoothstep(0.,.2,h);
 vec2 hd=normalize(d.xz+1e-4);float hill=.022+.06*noise(hd*3.+7.)*noise(hd*1.3+2.)+.014*noise(hd*14.);float hm=smoothstep(hill+.0025,hill-.0025,d.y);
 vec3 hc=mix(hor*.5,vec3(.5,.58,.7)*(.16+.75*dawn),smoothstep(.45,.8,noise(hd*9.+vec2(d.y*26.,d.y*14.)))*.4);c=mix(c,mix(hc,hor,.25),hm);
 return c;}`,cd=new Re(new Nn(300,32,24),new sn({side:Dn,depthWrite:!1,uniforms:fr,vertexShader:"varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:lv+`varying vec3 d;void main(){vec3 n=normalize(d);vec3 c=sky(n);
   vec2 g=vec2(atan(n.z,n.x)*70.,n.y*90.);float r=hash(floor(g));float st=step(.985,r)*smoothstep(.35,.0,length(fract(g)-.5));
   c+=st*(.5+.5*sin(time*2.+r*900.))*(1.-dawn)*smoothstep(.03,.3,n.y)*1.4;
   c+=vec3(3.,1.7,.7)*smoothstep(.9985,.9991,dot(n,sun))*smoothstep(.035,.06,n.y);
   gl_FragColor=vec4(c,1.);}`}));ai.add(cd);yr=new Kl(new Os(290,64),{textureWidth:ac?512:1024,textureHeight:ac?512:1024,clipBias:.002,multisample:0,shader:{name:"Lake",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null},time:{value:0},dawn:{value:0},sun:{value:new k},mir:{value:1}},vertexShader:"uniform mat4 textureMatrix;varying vec4 muv;varying vec3 w;void main(){muv=textureMatrix*vec4(position,1.);vec4 p=modelMatrix*vec4(position,1.);w=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}",fragmentShader:lv+`uniform sampler2D tDiffuse;uniform float mir;varying vec4 muv;varying vec3 w;
  vec2 wv(vec2 p,vec2 d,float L,float a){float k=6.2832/L;return d*k*a*cos(dot(d,p)*k-sqrt(9.8*k)*.42*time);}
  float rip(vec2 p){return noise(p*2.1+vec2(time*.55,time*.32))*.6+noise(p*4.7-vec2(time*.5,-time*.7))*.3+noise(p*9.+time*.9)*.12;}
  void main(){vec3 v=normalize(w-cameraPosition);float dist=length(w-cameraPosition),fade=1./(1.+dist*.022),e=.05;vec2 p=w.xz;float gust=.55+.9*noise(p*.12+time*.12);
   vec2 g=wv(p,normalize(vec2(1.,.35)),3.4,.020)+wv(p,normalize(vec2(.7,-.75)),2.1,.012)+wv(p,normalize(vec2(-.25,1.)),1.25,.007)+wv(p,normalize(vec2(.95,.1)),.7,.0035);
   float a=rip(p);g+=vec2(rip(p+vec2(e,0.))-a,rip(p+vec2(0.,e))-a)/e*.055;g*=gust*fade*1.5;
   vec3 n=normalize(vec3(-g.x,1.,-g.y)),r=reflect(v,n);r.y=abs(r.y)+.004;float f=.03+.97*pow(1.-max(dot(-v,n),0.),5.);
   vec2 uv=muv.xy/muv.w+vec2(-g.x,g.y)*vec2(.16,.22)*(.35+.65*fade);vec3 rc=mix(sky(r),min(texture2D(tDiffuse,clamp(uv,.002,.998)).rgb,vec3(6.)),mir);
   vec3 deep=mix(vec3(.004,.022,.034),vec3(.012,.075,.095),dawn);deep+=vec3(.0,.02,.022)*max(0.,g.x+g.y)*2.;
   vec3 c=mix(deep,rc,f);c+=vec3(1.,.6,.3)*pow(max(dot(r,sun),0.),420.)*(1.2+4.*dawn);
   float q=length(p)-5.95+.35*noise(p*1.4)+.12*sin(time*.9+noise(p)*6.);float ice=smoothstep(.75,.1,q)*(.55+.45*noise(p*7.));c=mix(c,vec3(.5,.6,.72)*(.22+.8*dawn),ice*.75);
   gl_FragColor=vec4(c,1.);}`}});yr.rotation.x=-Math.PI/2;yr.position.y=-.62;for(let n of["time","dawn","sun"])yr.material.uniforms[n]=fr[n];ai.add(yr);Bp=!0,cv=0,$T=yr.onBeforeRender;yr.onBeforeRender=function(...n){let t=Bp&&(Qe==="hero"||Qe==="type"||!vn&&Qe!=="compass");yr.material.uniforms.mir.value=t?1:0,t&&(!ac||cv%2===0)&&$T.apply(this,n)};JT=new oa(yi),hv=new Vo;hv.add(new Re(cd.geometry,cd.material));J0=null,uv=-1,KT=()=>{uv=Gs;let n=JT.fromScene(hv,0,.1,400);ai.environment=n.texture,J0?.dispose(),J0=n},dv=new El(14865356,4860956,.7);ai.add(dv);_s=new ta(16762250,1);_s.castShadow=!0;_s.shadow.mapSize.setScalar(ac?1024:2048);_s.shadow.bias=-6e-4;_s.shadow.normalBias=.03;Object.assign(_s.shadow.camera,{left:-7,right:7,top:7,bottom:-7,near:1,far:40});ai.add(_s);Jp=new ta(16767408,.9);Jp.position.set(-8,9,8);Jp.intensity=.45;ai.add(Jp);Kp=new Pl(16753226,14,9,1.8);Kp.position.set(0,1.6,0);ai.add(Kp);fv={value:new Pe},jT="float pH(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}float pN(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(pH(i),pH(i+vec2(1,0)),f.x),mix(pH(i+vec2(0,1)),pH(i+vec2(1,1)),f.x),f.y);}",QT={siding:"float q=uvp.y/.118,f=fract(q);ph=(1.-f)*.004;k*=1.-.42*smoothstep(.86,1.,f);k*=.93+.1*pN(vec2(uvp.x*2.5,floor(q)*7.))+.05*pN(vec2(uvp.x*30.,q*9.));rg=.62;",shingle:"float q=uvp.y/.092,row=floor(q);float cx=uvp.x/.17+pH(vec2(row,3.))*7.;vec2 id=vec2(floor(cx),row);float f=fract(q);ph=(1.-f)*.008+pH(id)*.004;k*=.62+.75*pH(id);k*=1.-.5*smoothstep(.82,1.,f);k*=1.-.45*smoothstep(.93,1.,fract(cx));k*=.85+.3*pN(uvp*60.);rg=.92;",brick:"float q=uvp.y/.074,row=floor(q);float cx=uvp.x/.215+.5*mod(row,2.);vec2 id=vec2(floor(cx),row),b=vec2(fract(cx),fract(q));float m=smoothstep(.0,.05,b.x)*smoothstep(1.,.95,b.x)*smoothstep(.0,.13,b.y)*smoothstep(1.,.87,b.y);ph=m*.014+pN(uvp*50.)*.003;k=mix(vec3(.42,.39,.36),k*(.68+.6*pH(id)),m)*(.86+.25*pN(uvp*40.));rg=.9;",concrete:"k*=.82+.22*pN(uvp*5.)+.12*pN(uvp*38.);ph=pN(uvp*42.)*.004;rg=.8;",drive:"float wet=smoothstep(.42,.7,pN(uvp*1.9));k*=(.8+.25*pN(uvp*30.))*(1.-.45*wet);ph=pN(uvp*46.)*.004*(1.-wet);rg=mix(.9,.22,wet);",lawn:"float g=pN(uvp*3.)*.5+pN(uvp*17.)*.3+pN(uvp*55.)*.3;k*=.45+.75*g;ph=g*.03;rg=1.;",fir:"float g=pN(vP.xy*22.+vP.z*9.);k*=.5+.9*g;ph=g*.05;rg=.95;",planks:"float q=uvp.y/.16,row=floor(q);float cx=uvp.x/1.1+pH(vec2(row,1.))*5.;float id=pH(vec2(floor(cx),row));k*=.74+.4*id;k*=.9+.16*pN(vec2(uvp.x*5.,uvp.y*70.));k*=1.-.45*smoothstep(.94,1.,fract(q));rg=.42;"},xi=(n,t,e=0)=>(n.onBeforeCompile=i=>{i.uniforms.planInv=fv,i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
uniform mat4 planInv;varying vec3 vP;varying vec3 vPN;`).replace("#include <begin_vertex>",`#include <begin_vertex>
{mat4 q=planInv*modelMatrix;vP=(q*vec4(position,1.)).xyz;vPN=normalize(mat3(q)*normal);}`),i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vP;varying vec3 vPN;float ph=0.,rg=.8;`+jT).replace("#include <color_fragment>",`#include <color_fragment>
{vec3 an=abs(vPN);vec2 uvp=an.y>.93?vP.xz:(an.x>an.z?vec2(vP.z,vP.y*(1.+.5*an.y)):vec2(vP.x,vP.y*(1.+.5*an.y)));vec3 k=diffuseColor.rgb;`+QT[t]+(e?"float sn=smoothstep(.4,.72,vPN.y+(pN(vP.xz*5.)-.5)*.3)*smoothstep("+(.78-e*.6).toFixed(2)+","+(.98-e*.6).toFixed(2)+",pN(vP.xz*1.15+3.)*.75+pN(vP.xz*6.)*.35);k=mix(k,vec3(.80,.86,.95)*(.93+.09*pN(vP.xz*24.)),sn);ph=mix(ph,.035+.02*pN(vP.xz*4.),sn);rg=mix(rg,.75,sn);":"")+"diffuseColor.rgb=k;}").replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor=rg;`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
{vec3 px=dFdx(-vViewPosition),py=dFdy(-vViewPosition);vec3 a=cross(py,normal),b=cross(normal,px);float dt=dot(px,a);normal=normalize(abs(dt)*normal-sign(dt)*(clamp(dFdx(ph),-.008,.008)*a+clamp(dFdy(ph),-.008,.008)*b)*.9);}`)},n.customProgramCacheKey=()=>"v-"+t+e,n),Le=(n,t={})=>new Kn({color:n,roughness:.75,...t}),yt={glass:Le(3229007,{roughness:.04,metalness:.85,envMapIntensity:1.8}),stone:xi(Le(10327949),"concrete"),stone2:xi(Le(9061938),"brick"),brickOut:xi(Le(8208174),"brick",.5),plaster:Le(14605266,{roughness:.85}),siding:xi(Le(6321532),"siding",.3),sidingB:xi(Le(13619400),"siding",.3),trim:Le(15658214,{roughness:.45}),grass:xi(Le(6122298),"lawn",1),soil:xi(Le(4933184),"concrete",.6),drive:xi(Le(5593179),"drive"),walk:xi(Le(10196620),"concrete",.35),car:Le(3950157,{roughness:.24,metalness:.6,envMapIntensity:1.6}),dark:Le(1317149,{roughness:.35}),maple:Le(14248235),fir:xi(Le(2573102),"fir",.62),tile:xi(Le(4672338),"shingle",.72),door:Le(8003354,{roughness:.38}),chrome:Le(14015198,{metalness:1,roughness:.18}),rubber:Le(790032,{roughness:.9}),lampGlass:Le(16769712,{emissive:16757852,emissiveIntensity:2}),gold:Le(16760909,{metalness:.9,roughness:.28,emissive:5911040,emissiveIntensity:.6}),wood:Le(7158560),glow:Le(16760944,{emissive:16751157,emissiveIntensity:2.4}),white:Le(16315628,{roughness:.4}),teal:Le(1867654),red:Le(13582122),steel:Le(11451586,{metalness:.7,roughness:.3}),leaf:Le(3967566,{flatShading:!0}),water:Le(3910102,{roughness:.1,emissive:744838,emissiveIntensity:.6}),cloth:Le(15774012)},jp=[0,1,2].map(n=>{let t=document.createElement("canvas");t.width=t.height=256;let e=t.getContext("2d"),i=e.createLinearGradient(0,0,0,256);i.addColorStop(0,"#c98a4a"),i.addColorStop(.6,"#8a5426"),i.addColorStop(1,"#3b2212"),e.fillStyle=i,e.fillRect(0,0,256,256),i=e.createRadialGradient(80+n*50,90,4,80+n*50,90,150),i.addColorStop(0,"#fff0c4"),i.addColorStop(.25,"#ffc878"),i.addColorStop(1,"#ffb05000"),e.fillStyle=i,e.fillRect(0,0,256,256),e.fillStyle="#2a1a10",n===0&&(e.fillRect(120,170,110,60),e.fillRect(200,120,30,60)),n===1&&(e.fillRect(30,180,120,50),e.beginPath(),e.arc(200,170,34,0,7),e.fill(),e.fillRect(192,190,16,60)),n===2&&(e.fillRect(150,60,70,50),e.fillStyle="#6d4a2a",e.fillRect(156,66,58,38));for(let o of[0,1])for(let l=0;l<7;l++)e.fillStyle=l%2?"#e8cfa6d9":"#c9a877d9",e.fillRect(o?256-(l+1)*8:l*8,0,8,256);let r=new pi(t);return r.colorSpace=cn,new Kn({color:724239,roughness:.04,metalness:.2,envMapIntensity:1.7,emissive:16777215,emissiveMap:r,emissiveIntensity:1.15})}),t2=0,xn=(n,t,e=0,i=0,r=0,o)=>{let l=new Re(n,t);return l.position.set(e,i,r),l.castShadow=l.receiveShadow=!0,o?.add(l),l},se=(n,t,e,i,r,o,l,c)=>xn(new da(n,t,e,2,Math.min(n,t,e)*.12),i,r,o,l,c),Zs=(n,t,e,i,r,o,l,c,u=20)=>xn(new ri(n,t,e,u),i,r,o,l,c),e2=(n,t,e,i,r=1)=>{let o=xn(new Nn(.09*r,10,10),yt.glow,n,t,e,i);return o.scale.y=1.8,o.castShadow=!1,o},Mr=new de,Xs=new de;ai.add(Mr);Mr.add(Xs);uc=180,hd={N:0,NE:45,E:90,SE:135,S:180,SW:225,W:270,NW:315},md=Object.keys(hd),gd=n=>hd[n]==null?n:md[(Math.round((hd[n]-(uc-180))/45)%8+8)%8],n2=Zs(6,5.7,.34,yt.grass,0,-.33,0,Mr,72);Zs(5.7,5.2,.3,yt.soil,0,-.6,0,Mr,72);i2=se(6.9,.3,6.9,yt.stone,0,-.08,0,Xs),pv=[],Mi=new de;Xs.add(Mi);gs=(()=>{let n=7;return()=>(n=n*16807%2147483647,n/2147483647)})(),Qp=(n,t)=>{let e=n.attributes.position,i={};for(let r=0;r<e.count;r++){let o=[e.getX(r),e.getY(r),e.getZ(r)].map(c=>c.toFixed(3)).join(),l=i[o]??=1+(gs()-.5)*t;e.setXYZ(r,e.getX(r)*l,e.getY(r)*l,e.getZ(r)*l)}return n.computeVertexNormals(),n},s2=(n,t,e,i=Mi)=>{let r=new de;r.position.set(n,-.2,t),r.scale.setScalar(e),r.rotation.y=gs()*6,i.add(r),Zs(.05,.09,.5,yt.wood,0,.25,0,r,8);let o=9;for(let l=0;l<o;l++){let c=l/(o-1),u=.72*(1-c)+.1,d=new Zo(u,.52-.16*c,26,2,!0),f=d.attributes.position;for(let m=0;m<f.count;m++){let _=Math.atan2(f.getZ(m),f.getX(m)),M=f.getY(m)<0,w=1+(M?.2:.06)*Math.sin(_*9+l*2.1)+(gs()-.5)*.16;f.setX(m,f.getX(m)*w),f.setZ(m,f.getZ(m)*w),M&&f.setY(m,f.getY(m)-.07*Math.sin(_*9+l*2.1)-gs()*.04)}d.computeVertexNormals();let g=xn(d,yt.fir,0,.5+l*.245,0,r);g.rotation.y=l*1.3}return r.userData.sway=gs()*6,r};yt.fir.side=wn;r2=[[-4.4,-2.6,1.15],[-3.3,-4.1,1.4],[-1.5,-4.9,1.05],[1.4,-4.8,1.3],[3.2,-3.9,1.55],[4.7,-2,1.1],[4.9,.6,.85],[-5,.4,.95]].map(n=>s2(...n));for(let[n,t,e]of[[-3,3.72,.3],[-2.5,3.8,.26],[-2,3.75,.28],[.35,3,.22]]){let i=xn(Qp(new $o(e,3),.16),yt.fir,n,-.02,t,Mi);i.scale.y=.82}o2=xi(Le(14673906),"concrete",1);for(let[n,t,e,i,r]of[[.75,4.3,.3,.2,1.2],[3.2,4,.36,.26,1.3],[-1.2,4.5,.6,.13,.45],[-4,1.6,.8,.16,1.1],[4.1,-1.2,.6,.15,.9],[-3.6,3.3,.5,.12,.5]])xn(Qp(new Nn(1,28,14),.1),o2,n,-.2,t,Mi).scale.set(e,i,r);a2=xi(Le(5592922),"concrete",.75);for(let n=0;n<46;n++){let t=n/46*6.283+gs()*.1,e=5.85+gs()*.3,i=xn(Qp(new $o(.16+gs()*.24,1),.5),a2,Math.cos(t)*e,-.42+gs()*.1,Math.sin(t)*e,Mr);i.scale.y=.65,i.rotation.y=gs()*6,pv.push(i)}lc=new de,mv=[];lc.position.y=-.5;Mr.add(lc);{let n=(r,o,l,c,u)=>{let d=new si({color:o,transparent:!0,depthWrite:!1,toneMapped:!1,map:u||null});d.userData.o=l,mv.push(d);let f=new Re(r,d);return f.renderOrder=c,lc.add(f),f},t=(r,o)=>new Gr(r,o,220).rotateX(-Math.PI/2);n(t(6.56,8.32),727590,.74,1);for(let[r,o]of[[8.28,8.33],[6.54,6.58]])n(t(r,o),16766602,1,2);let e=(r,o,l,c)=>{let u=[];for(let f=0;f<360;f++)if(r(f)){let g=f*Math.PI/180,m=Math.sin(g),_=-Math.cos(g),M=Math.cos(g)*l/2,w=Math.sin(g)*l/2,v=(N,E)=>[m*N+M*E,0,_*N+w*E],y=v(8.28,-1),b=v(8.28,1),C=v(8.28-o,1),T=v(8.28-o,-1);u.push(...y,...T,...b,...b,...T,...C)}let d=new fn;d.setAttribute("position",new Se(u,3)),n(d,c,1,3).material.side=wn};e(r=>r%5,.13,.014,14269829),e(r=>r%5===0&&r%15,.24,.022,16766602),e(r=>r%15===0&&r%45,.34,.03,16766602),e(r=>r%45===0,.44,.055,16770744);let i=(r,o,l,c,u,d)=>{let f=document.createElement("canvas");f.width=384,f.height=192;let g=f.getContext("2d");g.font=o,g.textAlign="center",g.textBaseline="middle",g.fillStyle=l,g.fillText(r,192,100);let m=new pi(f);m.colorSpace=cn,m.anisotropy=8;let _=new Cn(c*2,c).rotateX(-Math.PI/2),M=n(_,16777215,1,4,m),w=d*Math.PI/180;M.position.set(Math.sin(w)*u,.002,-Math.cos(w)*u),M.rotation.y=-w};Promise.all([document.fonts.load('80px "Rozha One"'),document.fonts.load("600 42px Hind")]).then(()=>{md.forEach((r,o)=>{i(r,'150px "Rozha One",serif',r==="N"?"#ff8a66":"#ffe6b8",.98,7.42,o*45),i(o*45+"\xB0","600 104px Hind,sans-serif","#ffe6b8",.5,6.84,o*45)});for(let r=15;r<360;r+=15)r%45&&i(r+"\xB0","600 112px Hind,sans-serif","#ffe6b8",.62,7.5,r)})}l2=n=>mv.forEach(t=>t.opacity=t.userData.o*n),dc={},c2=(()=>{let n=document.createElement("canvas");n.width=n.height=256;let t=n.getContext("2d");t.fillStyle="#1d4a63",t.fillRect(0,0,256,256),t.strokeStyle="#5f93ab",t.lineWidth=1;for(let i=32;i<256;i+=32)t.beginPath(),t.moveTo(i,0),t.lineTo(i,256),t.moveTo(0,i),t.lineTo(256,i),t.stroke();t.strokeStyle="#d8eef5",t.lineWidth=5,t.setLineDash([18,12]),t.strokeRect(14,14,228,228);let e=new pi(n);return e.colorSpace=cn,e})(),K0={kitchen:14278620,toilet:12572376,laundry:13226708,garage:10133411,basement:11051159,furnace:10133411,pooja:15784358,water:10470089,entrance:13808780,plant:9418099},h2=n=>new sn({transparent:!0,depthWrite:!1,side:wn,blending:Xr,uniforms:{c:{value:new $t(n)},a:{value:0}},vertexShader:"varying float h;void main(){h=uv.y;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"uniform vec3 c;uniform float a;varying float h;void main(){gl_FragColor=vec4(c,pow(max(1.-h,0.),2.2)*a);}"});for(let[n,[t,e]]of Object.entries(av)){let i=new de;i.position.set(t*2.15,.1,e*2.15),Xs.add(i);let r=Le(n==="CENTRE"?15321487:14203020,{emissive:0}),o=se(2.02,.16,2.02,r,0,0,0,i),l=h2(16777215),c=new Re(new ri(1,1,3.4,4,1,!0).rotateY(Math.PI/4),l);c.position.y=1.75,i.add(c);let u=new Re(new Cn(1.96,1.96).rotateX(-Math.PI/2),new Kn({map:c2,transparent:!0,roughness:.9}));u.position.y=.085,u.receiveShadow=!0,i.add(u);let d=new de;if(d.position.y=.08,d.visible=!1,i.add(d),t||e)for(let[f,g]of[["x",-1],["x",1],["z",-1],["z",1]]){let m=e?f==="z"&&g===-e:f==="x"&&g===-t;for(let[_,M]of m?[[.62,-.68],[.62,.68]]:[[1.98,0]]){let w=f==="z"?[_,.5,.06]:[.06,.5,_],v=f==="z"?[M,.25,g*.95]:[g*.95,.25,M];se(...w,yt.plaster,...v,d),se(w[0]+.03,.05,w[2]+.03,yt.trim,v[0],.51,v[2],d)}}dc[n]={g:i,slab:o,m:r,b:l,top:u,rw:d,build:0,items:[],glow:0,want:0,lift:0}}fc=new de,Si=new de,u2=new de;Xs.add(fc,u2);fc.add(Si);tn=new de;tn.position.y=.07;fc.add(tn);Rn=(n,t,e,i,r,o=0)=>{let l=new de;return l.position.set(n,t,e),l.rotation.y=o,se(i+.16,r+.16,.08,yt.trim,0,0,0,l),xn(new zn(i,r,.1),jp[t2++%3],0,0,0,l),se(.028,r,.125,yt.trim,0,0,0,l),se(i,.028,.125,yt.trim,0,.05,0,l),se(i+.26,.05,.2,yt.trim,0,-r/2-.09,.02,l),se(i+.22,.07,.13,yt.trim,0,r/2+.1,.01,l),l},tm=(n,t,e,i,r,o,l)=>{se(n,t,e,yt.siding,i,r,o,l);for(let c of[-1,1])for(let u of[-1,1])se(.12,t,.12,yt.trim,i+c*(n/2-.02),r,o+u*(e/2-.02),l)},_d=(n,t,e,i,r,o,l,c,u=yt.siding)=>{let d=new de;d.position.set(i,r,o),d.rotation.y=l,c.add(d);let f=.3,g=Math.atan2(e,n/2),m=Math.hypot(n/2,e)+f,_=new rs([new dt(-n/2,0),new dt(n/2,0),new dt(0,e)]);xn(new kr(_,{depth:t,bevelEnabled:!1}),u,0,0,-t/2,d);for(let M of[-1,1]){let w=se(m,.1,t+.6,yt.tile,M*(n/4+f/2*Math.cos(g)),e/2-f/2*Math.sin(g)+.05,0,d);w.rotation.z=-M*g;for(let v of[-1,1]){let y=se(m,.16,.07,yt.trim,M*(n/4+f/2*Math.cos(g)),e/2-f/2*Math.sin(g)+.02,v*(t/2+.31),d);y.rotation.z=-M*g}}return d};tm(3.9,1.75,5.4,-1.25,.88,-.2,tn);se(3.98,.42,5.48,yt.brickOut,-1.25,.2,-.2,tn);tm(2.5,1.5,4.2,1.95,.75,.2,tn);se(2.56,.42,4.26,yt.brickOut,1.95,.2,.2,tn);{let n=new de;n.position.set(1.95,0,2.32),tn.add(n),se(2,1.2,.08,yt.trim,0,.62,0,n);for(let t=0;t<4;t++)se(1.84,.25,.12,yt.plaster,0,.17+t*.28,0,n);for(let t=-1.5;t<2;t++)se(.36,.17,.15,yt.glow,t*.44,1.01,0,n)}tn.add(Rn(-2.35,1.05,2.52,.85,.8),Rn(-3.22,1.1,1.2,.7,.75,Math.PI/2),Rn(-3.22,1.1,-1.4,.7,.75,Math.PI/2),Rn(3.22,.95,.4,.8,.6,Math.PI/2),Rn(-2.3,1.1,-2.92,.8,.75),Rn(-.3,1.1,-2.92,.8,.75));vd=new de;Mi.add(vd);se(.95,1.4,.1,yt.trim,-.4,.72,2.52,tn);se(.72,1.24,.12,yt.door,-.4,.66,2.53,tn);for(let n of[-1,1])for(let t of[.32,.72])se(.25,t===.32?.38:.24,.15,yt.door,-.4+n*.16,t,2.535,tn);for(let n of[-1,1])xn(new zn(.13,1.1,.12),jp[0],-.4+n*.56,.7,2.53,tn);for(let n of[-1.05,.32])se(.08,.2,.08,yt.dark,n,1.18,2.6,tn),se(.06,.12,.06,yt.lampGlass,n,1.17,2.63,tn);for(let[n,t]of[[-2.4,-1.15]]){se(t-n,.04,.05,yt.trim,(n+t)/2,.62,3.38,tn);for(let e=1;e<9;e++)se(.025,.5,.025,yt.trim,n+(t-n)*e/9,.36,3.38,tn)}for(let n=0;n<2;n++)se(1,.07,.26,yt.walk,-.45,-.05-n*.06,3.6+n*.22,tn);xn(new Nn(.05,10,8),yt.gold,-.14,.62,2.63,tn);se(.4,.24,.16,yt.glow,-.4,1.05,2.54,tn);for(let n=-4;n<5;n++)xn(new Nn(.06,8,6),n%2?yt.cloth:yt.maple,-.4+n*.115,1.44-Math.cos(n*.39)*.09,2.64,tn),n%2===0&&(xn(new Zo(.04,.13,6),yt.leaf,-.4+n*.115,1.33-Math.cos(n*.39)*.09,2.64,tn).rotation.x=Math.PI);se(2.6,.14,.95,yt.walk,-1.2,.02,3,tn);for(let n of[-2.4,-1.15,0])se(.11,1.5,.11,yt.trim,n,.82,3.38,tn);se(2.8,.09,1.2,yt.tile,-1.2,1.64,3.02,tn).rotation.x=.16;se(1.9,.06,2.5,yt.drive,1.95,-.13,4,vd);se(.7,.05,1.7,yt.walk,-.4,-.13,4.2,Mi);[[.3,16738877],[.22,16765503],[.14,14696842],[.07,16777215]].forEach(([n,t],e)=>{let i=xn(new ri(n,n,.02,e%2?8:16),Le(t),-.4,-.09+e*.012,3.85,Mi);i.castShadow=!1});for(let n of[-1,1])Zs(.07,.05,.05,yt.stone2,-.4+n*.42,-.08,3.85,Mi),e2(-.4+n*.42,0,3.85,Mi,.6);{let n=new de;n.position.set(1.95,-.1,4.1),n.rotation.y=Math.PI/2,n.scale.setScalar(1.05),vd.add(n),gv=n}se(.05,.5,.05,yt.wood,-1.5,.08,5,Mi);se(.2,.17,.32,yt.dark,-1.5,.38,5,Mi);for(let n of[2.95,-3.35]);tm(3.9,1.45,4.6,-1.25,2.62,-.45,Si);se(4.06,.12,5.55,yt.trim,-1.25,1.86,-.2,Si);for(let n of[2.16,-3.06]){let t=Zs(.055,.055,4.4,yt.trim,-1.25,3.3,n,Si,10);t.rotation.z=Math.PI/2}for(let n of[-3.1,.6])Zs(.035,.035,1.5,yt.trim,n,2.6,1.98,Si,8);_d(4.6,3.9,1.5,-1.25,3.34,-.45,Math.PI/2,Si);_d(2,2,1,-2,3.34,1,0,Si,yt.sidingB);_d(2.5,4.2,1,1.95,1.57,.2,0,Si,yt.sidingB);Si.add(Rn(-2,2.7,1.87,.8,.75),Rn(-.35,2.7,1.87,.7,.75),Rn(-3.22,2.7,.5,.7,.7,Math.PI/2),Rn(-3.22,2.7,-1.5,.7,.7,Math.PI/2),Rn(-2.2,2.7,-2.77,.7,.7),Rn(-.4,2.7,-2.77,.7,.7),Rn(.72,2.95,-1.2,.6,.55,Math.PI/2));se(.6,2.2,.6,yt.brickOut,-.1,4.4,-1.5,Si);Zs(.1,.12,.22,yt.dark,-.1,5.66,-1.5,Si);se(.72,.12,.72,yt.stone,-.1,5.52,-1.5,Si);pc={detached:{walls:tn,roof:Si}},zp=pc.detached,nc="detached";{let n=new de,t=new de;n.position.y=.07,fc.add(n,t),pc.town={walls:n,roof:t},[-1,0,1].forEach(e=>{let i=e*2.2,r=e===0?yt.siding:yt.stone2;se(2.16,1.75,5.4,r,i,.88,-.1,n),se(.62,1.2,.12,e===0?yt.car:yt.dark,i-.55,.62,2.62,n),se(.8,1.32,.08,yt.trim,i-.55,.66,2.61,n),n.add(Rn(i+.42,.95,2.62,.72,.8)),se(1,.12,.7,yt.walk,i-.55,.04,3,n),se(1,.08,.75,yt.tile,i-.55,1.5,2.95,n),se(2.16,1.7,5.4,r,i,2.72,-.1,t),t.add(Rn(i-.45,2.75,2.62,.62,.85),Rn(i+.45,2.75,2.62,.62,.85),Rn(i,2.75,-2.82,.9,.8)),_d(2,5.2,1,i,3.55,-.1,0,t,r),se(.1,1.9,5.5,yt.trim,i+1.09,2.7,-.1,t)});for(let e=-4;e<5;e++)xn(new Nn(.055,8,6),e%2?yt.cloth:yt.maple,-.55+e*.09,1.38-Math.cos(e*.39)*.08,2.7,n)}{let n=new de,t=new de;n.position.y=.07,fc.add(n,t),pc.condo={walls:n,roof:t};for(let e=0;e<6;e++){let i=e?t:n,r=e?e*1.02+.6:.55,o=e===2;se(4.9,.92,4.9,o?yt.plaster:yt.dark,0,r,0,i),se(5.5,.1,5.5,yt.trim,0,r+.5,0,i);for(let l of[0,1,2,3]){let c=new de;c.rotation.y=l*Math.PI/2,i.add(c);for(let u=-2;u<3;u++)(o||(u*7+e*5+l*3)%3)&&se(.76,.68,.08,o||(u+e+l)%4===0?yt.glow:yt.glass,u*.92,r,2.46,c);l%2===0&&se(5.4,.05,.05,yt.steel,0,r-.1,2.72,c)}}se(1.6,.7,1.6,yt.stone,0,7.1,0,t)}kp={garage:n=>{let t=(e,i,r,o=.035)=>{let l=new rs;return e.forEach(([u,d],f)=>f?l.lineTo(u,d):l.moveTo(u,d)),xn(new kr(l,{depth:i-o*2,bevelEnabled:!0,bevelSize:o,bevelThickness:o,bevelSegments:3}),r,0,0,-(i-o*2)/2,n)};t([[-.72,.16],[-.74,.36],[-.66,.42],[-.3,.45],[.3,.44],[.66,.37],[.74,.3],[.74,.16]],.62,yt.car),t([[-.58,.43],[-.42,.62],[-.3,.665],[.06,.66],[.32,.45]],.54,yt.glass,.03),t([[-.44,.645],[-.3,.69],[.05,.685],[.1,.66]],.5,yt.car,.02);for(let e of[-.46,.47])for(let i of[-.3,.3]){let r=Zs(.145,.145,.11,yt.rubber,e,.15,i,n,28);r.rotation.x=Math.PI/2,r=Zs(.09,.09,.118,yt.chrome,e,.15,i,n,10),r.rotation.x=Math.PI/2}for(let e of[-.22,.22])se(.05,.06,.13,yt.lampGlass,.75,.32,e,n),se(.04,.06,.13,yt.car,-.755,.35,e,n);se(.05,.05,.3,yt.dark,.765,.25,0,n)},entrance:n=>{let t=(e,i,r,o,l,c,u)=>xn(new zn(e,i,r),o,l,c+i/2,u,n);for(let e of[-1,1])t(.12,2.2,.24,yt.trim,e*.56,0,0);t(1.36,.14,.28,yt.trim,0,2.2,0),t(1,2.18,.07,yt.door,0,.02,.02);for(let e of[-1,1])for(let[i,r]of[[.62,.2],[.72,1]])t(.34,i,.03,yt.door,e*.22,r,.07);for(let e of[-1,1])t(.34,.24,.02,jp[0],e*.22,1.84,.065);xn(new Nn(.035,12,10),yt.chrome,.4,1.02,.1,n),t(1.5,.1,.8,yt.walk,0,-.1,.5);for(let e=-6;e<7;e++){let i=2.16-Math.cos(e*.26)*.1;xn(new Nn(.045,8,6),e%2?yt.cloth:yt.maple,e*.075,i,.15,n)}}},Gp=(n,t,e)=>{let i=new de;if(n==="garage"){let r=new de;kp.garage(r);let o=Math.max(t,e),l=Math.min(3.05,(o-.5)/1.6,(Math.min(t,e)-.5)/.75);r.scale.setScalar(l),e>=t&&(r.rotation.y=Math.PI/2),e>=t&&t>5.2&&(r.position.x=-t/4),i.add(r)}else n==="entrance"?kp.entrance(i):(id[n]||id.other)(i,t,e);return i};kp.garage(gv);em=46,od=new Br(new Nn(.07,8,8),new si({color:new $t(1.9,.62,.1)}),em),ad=new Br(new ri(.2,.1,.1,10),yt.stone2,em),d2=Array.from({length:em},(n,t)=>{let e=t*2.4,i=9.5+t*37%100/100*26;return[Math.cos(e)*i,Math.sin(e)*i,t]});ai.add(od,ad);_v=ac?1500:3200,nm=new fn;nm.setAttribute("position",new Yn(new Float32Array(_v*3).map((n,t)=>t%3===1?Math.random()*14:(Math.random()-.5)*34),3));nm.setAttribute("seed",new Yn(new Float32Array(_v).map(()=>Math.random()),1));ic=new dl(nm,new sn({transparent:!0,depthWrite:!1,uniforms:{time:fr.time,dawn:fr.dawn,px:{value:1},a:{value:1}},vertexShader:"attribute float seed;uniform float time,px;varying float al;void main(){float v=.55+.75*seed;vec3 p=position;p.y=mod(p.y-time*v,14.)-.6;float gust=.7+.5*sin(time*.23)+.25*sin(time*.61+p.y*.4);p.x=mod(p.x+time*gust*(.35+.3*seed)+sin(time*(1.+seed)+seed*40.)*.22+17.,34.)-17.;p.z=mod(p.z+time*.12+cos(time*(.8+seed)+seed*70.)*.22+17.,34.)-17.;vec4 m=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*m;float d=-m.z;gl_PointSize=clamp(px*(16.+22.*seed*seed)/d,1.2,11.*px);al=smoothstep(1.5,5.,d)*(.45+.5*seed)*smoothstep(-.6,.3,p.y);}",fragmentShader:"uniform float dawn,a;varying float al;void main(){float r=length(gl_PointCoord-.5);gl_FragColor=vec4(vec3(.62,.68,.78)*(.75+.75*dawn),al*a*smoothstep(.5,.12,r));}"}));ic.frustumCulled=!1;ai.add(ic);im=0,ud=new Br(new Os(.075,6).scale(1,.6,1),new Kn({color:16751900,side:wn,emissive:11749120,emissiveIntensity:.5}),im||1);ud.visible=im>0;ai.add(ud);f2=Array.from({length:im},()=>[Math.random()*18-9,Math.random()*9,Math.random()*18-9,Math.random()*6]),xa=new de,eo=new de;Mr.add(xa);Xs.add(eo);vn=null,Ne=6.4,Fe=6.4,Kr=0,Pn=.5,_r=1.2,ld={cr:{value:6.75},top:{value:0}},vv=()=>{let n=new si({color:16777215,transparent:!0,opacity:0,toneMapped:!1,depthWrite:!1});return n.onBeforeCompile=p2,n};sm=vv(),rm=vv(),dd=3,om=new Re(new Cn(13.5*dd,13.5*dd).rotateX(-Math.PI/2),sm);om.position.y=-.14;om.renderOrder=-2;xa.add(om);_a=new Re(new Cn(13.5,13.5).rotateX(-Math.PI/2),rm);_a.position.y=-.135;_a.renderOrder=-1;_a.visible=!1;xa.add(_a);am=new de;xa.add(am);for(let n=0;n<8;n++){let t=new de;t.rotation.y=-(n*45+22.5)*Math.PI/180;let e=new Re(new Cn(.035,5.3).rotateX(-Math.PI/2),new si({color:16768926,transparent:!0,opacity:.75,depthWrite:!1}));e.position.set(0,.03,-2.65),t.add(e),am.add(t)}sc=new Re(new Os(5.3,24,Math.PI/2-Math.PI/8,Math.PI/4).rotateX(-Math.PI/2),new si({color:16758062,transparent:!0,opacity:0,depthWrite:!1}));sc.position.y=-.1;xa.add(sc);Qr=null,Vn=0,yd=[-1,0,1,2],pr={},Md={};yd.forEach(n=>{let t=Md[n]=new de;t.userData.f=n,eo.add(t)});qi=[],m2=n=>n===0||n===Vn||qi.some(t=>t.pos.f===n),mr=null,g2=new Kn({color:14276303,roughness:.85}),Vp=()=>1.05*Pn,lm=n=>vn.shape&&!pr[n]?vn.shape.map(([t,e])=>[t*Ne,e*Fe]):[[-Ne/2,-Fe/2],[Ne/2,-Fe/2],[Ne/2,Fe/2],[-Ne/2,Fe/2]];cm=n=>Math.max(n.w,n.d)/6.4*6.75*dd,Mv=n=>cm(n)/dd;Sv=()=>yd.forEach(n=>Sd(null,n));bv=["garage","water","plant","other"],wv=["entrance","mirror","plant","stairs","water","locker","fireplace","furnace"],bd=(n,t,e)=>{let i=!1;for(let r=0,o=n.length-1;r<n.length;o=r++){let[l,c]=n[r],[u,d]=n[o];c>e!=d>e&&t<(u-l)*(e-c)/(d-c)+l&&(i=!i)}return i},_2={kitchen:[4,3.6],bedroom:[4,3.8],pooja:[2,2],toilet:[2.6,2.2],living:[4.8,4.2],study:[3,3],garage:[5.6,5.8],laundry:[2.2,2.2],basement:[4,4],stairs:[1.5,3],other:[3.4,3.4]},v2=(n,t)=>{let e={...t};if(e.f??=Vn,e.w==null&&n!=="entrance"){let i=_2[n]||[1.6,1.6];e.w=Math.min(.6,i[0]/vn.w),e.d=Math.min(.6,i[1]/vn.d)}return e};Tv=n=>[n.pos.x,n.pos.z,n.pos.w,n.pos.d,n.pos.f,Ne,Fe,Pn,n.status].join();Np=()=>{if(vn)for(let n of qi)n.key!==Tv(n)&&vc(n)},j0={kitchen:16742972,bedroom:5214169,pooja:16762161,toilet:6276297,living:6534508,study:10127064,garage:9214371,laundry:8829398,stairs:12946011,basement:11047290,fireplace:14832943,furnace:11891050,water:3910102,plant:6135116,other:14262364},Hp=(n,t)=>new si({color:n,transparent:!0,opacity:t,depthTest:!1,depthWrite:!1,side:wn});b2=(n,t)=>{let e=document.createElement("canvas");e.width=512,e.height=150;let i=e.getContext("2d");i.textAlign="center",i.lineJoin="round",i.strokeStyle="#0b1a26",i.fillStyle="#fff";for(let[l,c,u]of[[n,60,"600 58px Hind,sans-serif"],[t,122,"500 50px Hind,sans-serif"]]){i.font=u;let d=Math.min(1,490/i.measureText(l).width);i.save(),i.translate(256,c),i.scale(d,d),i.lineWidth=13,i.strokeText(l,0,0),i.fillText(l,0,0),i.restore()}let r=new pi(e);r.colorSpace=cn;let o=new Wo(new Fr({map:r,depthTest:!1,transparent:!0,toneMapped:!1}));return o.renderOrder=9,o},Ev=n=>{let t=n.ryT,e=((Math.atan2(Math.sin(t),-Math.cos(t))*180/Math.PI+uc-180)%360+360)%360;return{deg:Math.round(e)%360,zone:md[Math.round(e/45)%8]}};fd=(n,t)=>{x2(n),n.ryT=n.icon!=="entrance"?0:n.ry!=null?n.ry:Math.abs(n.pos.z)===.5?n.pos.z>0?0:Math.PI:n.pos.x>0?Math.PI/2:-Math.PI/2,t&&(n.g.position.set(n.pos.x*Ne,0,n.pos.z*Fe),n.g.rotation.y=n.ryT)},T2=n=>{Qe!=="place"&&vc(n)};ya=n=>{n.g.removeFromParent();let t=qi.indexOf(n);t>=0&&qi.splice(t,1)},Zi=null,Q0=new Rl,sd=new k,E2=new qn(new k(0,1,0),0),hc=n=>(Q0.setFromCamera(new dt(n.clientX/gr*2-1,1-n.clientY/Xi*2),jr),Q0.ray.intersectPlane(E2,sd)?(eo.worldToLocal(sd),{x:sd.x/Ne,z:sd.z/Fe}):null),tv=(n,t)=>{n.pos.x=t.x,n.pos.z=t.z,fd(n)};vs=new de;eo.add(vs);for(let n=0;n<4;n++){let t=new Re(new Nn(.13,16,12),new si({color:16777215,depthTest:!1,transparent:!0}));t.renderOrder=8,vs.add(t)}vs.visible=!1;me=null,rd=()=>{vs.visible=!!me&&me.icon!=="entrance"&&me.pos.f===Vn};Pv=()=>{Zi=null,me=null,vs.visible=!1,Qr=null},va=new Qu(yi,new dn(4,4,{type:gn,samples:4}));va.addPass(new td(ai,jr));Rv=new ua(new dt(256,256),.42,.6,.95);va.addPass(Rv);va.addPass(new ed);gr=1,Xi=1,Vs=Math.min(devicePixelRatio,innerWidth<860?1.75:2),Wp={x:0,y:0},hr={x:0,y:0},to=!1,Xp=Vs,Iv=()=>Math.min(devicePixelRatio||1,2.6),pd=()=>{gr=innerWidth,Xi=innerHeight,jr.aspect=gr/Xi,Xp=to?Iv():Vs,yi.setPixelRatio(Xp),to||va.setPixelRatio(Vs),yi.setSize(gr,Xi,!1),to||va.setSize(gr,Xi)};addEventListener("resize",pd);pd();Dp=1,qs=1,Qn=.03,wd=!1,vr=0,xr=0,ms={x:0,z:0},Nv=()=>{wd=!0,qs=1,vr=xr=0},hm=n=>{qs=_n.clamp(qs*n,.2,1.5)},jn={az:-.62,pol:1.3,w:11,h:8.6,y:2.1,x:0,z:0},Zp={...jn},us=0,ds=0,Qe="hero",fs=null,ur=0,Gs=0,Dv=.12,Gn=0,hs=0,qp=null,dr=n=>(qs=1,wd=!0,vr=xr=0,Object.assign(Zp,{x:0,z:0,y:.4},n)),We={hero(){Qe="hero",hs=0,dr({az:-.62,pol:1.3,w:12.4,h:9,y:2.2}),fs=null},type(){Qe="type",hs=0,us=ds=0,fs=null,dr({az:-.5,pol:1.2,w:11,h:nc==="condo"?9.6:8.4,y:nc==="condo"?2.9:2})},board(){Qe="board",hs=1,us=ds=0,fs=null,dr({az:-.5,pol:.78,w:10.6,h:8.6,y:.1})},zone(n){Qe="zone",hs=1,us=ds=0,fs=null;let t=av[gd(n)];if(!t)return We.board();let e=Yp(),i=[t[0]*Math.cos(e)+t[1]*Math.sin(e),-t[0]*Math.sin(e)+t[1]*Math.cos(e)];dr({az:-.5+i[0]*.3,pol:.82,w:5.4,h:5,x:i[0]*1.9,z:i[1]*1.9,y:.6})},compass(){Qe="compass",hs=1,us=ds=0,dr({az:0,pol:.03,w:16.4,h:16.4,y:0})},place(n){Qe=n?"board":"place",hs=1,us=ds=0,fs=null,Np();let t=Math.max(0,Vn)*_r;dr(n?{az:-.5,pol:.86,w:9.2,h:6.6+t*1.1,y:.2+t*.7}:{az:0,pol:.02,w:13.7,h:13.7,y:0})},focus(n){Qe="zone",hs=1,us=ds=0,fs=null,Vn=n.pos.f,Np();let t=Math.max(0,Vn)*_r,e=Yp(),i=n.pos.x*Ne*.8,r=n.pos.z*Fe*.8;dr({az:-.5,pol:.74,w:5,h:4.6,x:i*Math.cos(e)+r*Math.sin(e),z:-i*Math.sin(e)+r*Math.cos(e),y:.4+t})},report(){Qe="report",hs=1,us=ds=0,fs=null,Np();let n=vn?Math.max(0,Vn)*_r:0;dr({az:-.6,pol:.88,w:vn?9:11,h:(vn?6.8:8.2)+n*1.1,y:.2+n*.7})}},Ov=n=>fs=n,Uv=n=>Dv=n,Fv=null,Ys=n=>{Fv=n,qp=n&&gd(n)},Yp=()=>(180-uc)*Math.PI/180,ev={bad:3,okay:2,good:1,neutral:0},Td=n=>{let t=n.items.map(e=>e.status).filter(Boolean).sort((e,i)=>ev[i]-ev[e])[0];n.want=t?1:0,t&&(n.b.uniforms.c.value.set(Fp[t]),n.m.userData.c=new $t(Fp[t]))},um=(n,t)=>{let e=document.createElement("canvas"),i=e.getContext("2d"),r="600 44px Hind,sans-serif";i.font=r;let o=Math.ceil(i.measureText(n).width)+56+(t?34:0);e.width=o,e.height=76,i.font=r,i.fillStyle="#fbf7ef",i.beginPath(),i.roundRect(2,2,o-4,72,36),i.fill(),i.fillStyle="#142630",i.textBaseline="middle",i.fillText(n,t?62:28,41),t&&(i.fillStyle="#"+t.toString(16).padStart(6,"0"),i.beginPath(),i.arc(38,38,13,0,7),i.fill());let l=new pi(e);l.colorSpace=cn;let c=new Wo(new Fr({toneMapped:!1,map:l,depthTest:!1,transparent:!0,color:16777215}));return c.renderOrder=9,c.scale.set(o/76*.42,.42,1),c.userData.r=o/76,c};dm=(n,t)=>{n&&(n.status=t,n.real?T2(n):Td(n.z))},fm=(n,t)=>{let e=dc[gd(n)];e&&(e.items.push({status:t,z:e}),Td(e))},Bv=n=>{n?.real?ya(n):n&&(n.z.items=n.z.items.filter(t=>t!==n),n.g&&n.z.g.remove(n.g),n.tag&&n.z.g.remove(n.tag),Td(n.z))},pm=()=>([...qi].forEach(ya),Object.values(dc).forEach(n=>{n.items.forEach(t=>{t.g&&n.g.remove(t.g),t.tag&&n.g.remove(t.tag)}),n.items=[],n.want=0})),ps=null,Ws=new Map,rc=!1,oc=0,ma=null,Hs=null,$p=(n,t)=>{let e=Qe==="place"?0:jn.az+us,i=Qn*(Qe==="place"?1:1.2);ms.x=_n.clamp(ms.x-(n*Math.cos(e)+t*Math.sin(e))*i,-6,6),ms.z=_n.clamp(ms.z-(-n*Math.sin(e)+t*Math.cos(e))*i,-6,6)};ga.addEventListener("pointerdown",n=>{if(wd=!1,vr=xr=0,Ws.set(n.pointerId,n),ga.setPointerCapture(n.pointerId),Ws.size===2){let[e,i]=[...Ws.values()];oc=Math.hypot(e.clientX-i.clientX,e.clientY-i.clientY),ma=[(e.clientX+i.clientX)/2,(e.clientY+i.clientY)/2],rc=!1,ps=Hs=null;return}let t=Zi&&Qe==="place"&&hc(n);rc=!!(t&&Zi.down(t)),Hs=rc?null:[n.clientX,n.clientY],ps=[n.clientX,n.clientY]});ga.addEventListener("wheel",n=>{qs=_n.clamp(qs*(1+n.deltaY*.001),.2,1.5)},{passive:!0});ga.addEventListener("pointermove",n=>{if(Ws.has(n.pointerId)&&Ws.set(n.pointerId,n),Ws.size===2){let[t,e]=[...Ws.values()],i=Math.hypot(t.clientX-e.clientX,t.clientY-e.clientY);oc&&(qs=_n.clamp(qs*oc/i,.2,1.5)),oc=i;let r=[(t.clientX+e.clientX)/2,(t.clientY+e.clientY)/2];ma&&Qe!=="compass"&&$p(r[0]-ma[0],r[1]-ma[1]),ma=r;return}if(rc){let t=hc(n);t&&Zi.move(t);return}if(!(!ps||Qe==="compass")){if(Hs&&Math.hypot(n.clientX-Hs[0],n.clientY-Hs[1])>9&&(Hs=null),Qe==="place"){Hs||(vr=n.clientX-ps[0],xr=n.clientY-ps[1],$p(vr,xr)),ps=[n.clientX,n.clientY];return}us-=(n.clientX-ps[0])*.007,ds=_n.clamp(ds-(n.clientY-ps[1])*.004,-.6,.4),ps=[n.clientX,n.clientY]}});for(let n of["pointerup","pointercancel"])ga.addEventListener(n,t=>{if(n==="pointerup"&&Hs&&Zi&&Qe==="place"){let e=hc(t);e&&Zi.tap(e)}Ws.delete(t.pointerId),oc=0,rc=!1,ps=Hs=ma=null});Op=new Hr,pa=new Pe,nv=new Ri,A2=new ki,iv=new k,sv=new k(1,1,1),C2=new $t(0),Up=new $t,ec=0,P2=0,rv=!1,ov=n=>1+2.4*Math.pow(n-1,3)+1.4*Math.pow(n-1,2);yi.setAnimationLoop(n=>{Op.update(n);let t=Op.getDelta(),e=Math.min(t,.12),i=Op.getElapsed(),r=ks?1:1-Math.exp(-e*3.2);fr.time.value=i,fv.value.copy(Xs.matrixWorld).invert(),Gs+=(Dv-Gs)*r*.5,fr.dawn.value=Gs;let o=.055+Gs*.4;fr.sun.value.set(.95,o,-.5).normalize(),_s.position.copy(fr.sun.value).multiplyScalar(16),_s.position.y=Math.max(_s.position.y,5)+3,_s.intensity=.7+Gs*3,dv.intensity=.22+Gs*.4,Math.abs(Gs-uv)>.05&&KT(),ai.environmentIntensity=1.15,cv++,Kp.intensity=(rv?0:1)*(1-Gs*.7)*14*(.94+.06*Math.sin(i*9)),Gn+=(hs-Gn)*r*.9;{let b=Yp()-Xs.rotation.y;b=Math.atan2(Math.sin(b),Math.cos(b)),Xs.rotation.y+=b*r}for(let[b,C]of Object.entries(pc))C!==zp&&(C.walls.visible=C.roof.visible=!1);let{roof:l,walls:c}=zp;Mi.scale.y=1-Gn*.45,l.position.y=Gn*9,l.rotation.y=Gn*1.3,l.scale.setScalar(Math.max(.001,1-Gn*Gn)),l.visible=Gn<(vn?.4:.9),c.scale.y=Math.max(.001,1-Gn),c.visible=Gn<(vn?.4:.9),Kr+=((vn&&hs?1:0)-Kr)*r;let u=!!vn&&Kr>.35;xa.visible=eo.visible=u,sm.opacity=rm.opacity=_n.clamp((Kr-.35)/.5,0,1),n2.visible=i2.visible=Mi.visible=!u;for(let b of pv)b.visible=!u;if(!u)for(let b of r2){let C=b.userData.sway;b.rotation.z=Math.sin(i*.9+C)*.012,b.rotation.x=Math.sin(i*.7+C*2)*.01}ic.material.uniforms.px.value=Vs,ic.material.uniforms.a.value=1-.8*Kr,lc.scale.setScalar(1-.2*Kr),lc.position.y=-.5+.42*Kr,rv=u;{let b=qp&&vn?Fv:Qr,C=b&&b!=="CENTRE";sc.material.opacity+=((C?.34:0)-sc.material.opacity)*r*2,C&&(sc.rotation.y=-hd[b]*Math.PI/180)}let d=Qe==="place"&&jn.pol<.12&&!!vn;to=d,am.position.y=d?0:-.155,ld.top.value+=((d?1:0)-ld.top.value)*Math.min(1,e*7),ld.cr.value=d?99:6.75,yr.visible=cd.visible=ic.visible=od.visible=ad.visible=!d;for(let b of yd){let C=Md[b],T=C.userData,N=b===Vn,E=Vn>0&&b>=0&&b<Vn;C.position.y=d?0:Math.max(0,b)*_r,C.visible=d?m2(b):N||E,T.plate&&(T.plate.visible=d&&N,T.plate.material.opacity=pr[b]?.93:.13,T.deck.visible=!d,T.cut.visible=N,T.full.visible=E&&!d)}if(mr){mr.position.set(0,.3,Fe/2+(d?20*Qn:.6));let b=d?17*Qn:.42;mr.scale.set(b*mr.userData.r,b,1)}for(let b of qi){b.t=ks?1:Math.min(1,b.t+e*2.2);let C=b.pos.f===Vn,T=b.g,N=ks?1:Math.min(1,e*20),E=b.icon==="entrance";T.position.x+=(b.pos.x*Ne-T.position.x)*N,T.position.z+=(b.pos.z*Fe-T.position.z)*N,T.position.y=d?0:(1-b.t)*(1-b.t)*3;{let x=b.ryT-T.rotation.y;x=Math.atan2(Math.sin(x),Math.cos(x)),T.rotation.y+=x*N}if(T.scale.setScalar(Math.max(.001,ov(b.t))),b.solid.forEach(x=>x.visible=!d&&(C||E)),!d&&!C&&(b.lb.visible=!1),b.bub.visible=d,b.lb.material.opacity=Gn,d){w2(b),E||b.bub.scale.set(Math.max(b.pos.w*Ne,46*Qn),1,Math.max(b.pos.d*Fe,46*Qn)),b.fade=(b.fade??1)+((C?1:.2)-(b.fade??1))*Math.min(1,e*10),b.bub.traverse(A=>{A.material&&(A.material.userData.o??=A.material.opacity,A.material.opacity=A.material.userData.o*b.fade*(b===me&&A.renderOrder===5?1.25:1))}),b.note.material.opacity=C?1:0;let x=(E?104:Math.max(92,Math.min(150,b.pos.w*Ne/Qn*1.05)))*Qn;if(b.note.scale.set(x,x*.293,1),E){let A=54*Qn;b.bub.scale.setScalar(A);let F=b.g.position.x-Math.sin(b.ryT)*A*.78,D=b.g.position.z-Math.cos(b.ryT)*A*.78,H=qi.some(G=>G!==b&&G.pos.f===b.pos.f&&Math.hypot(G.pos.x*Ne-F,G.pos.z*Fe-D)<x*.75);b.note.position.set(0,.7,H?A*1.38:-A*.78)}else b.note.position.set(0,.7,0)}b.note&&(b.note.visible=d)}vs.visible=d&&!!me&&me.icon!=="entrance"&&me.pos.f===Vn,yi.shadowMap.autoUpdate=!d,me&&vs.visible&&vs.children.forEach((b,C)=>{b.position.set(me.g.position.x+(C%2?1:-1)*Math.max(me.pos.w*.3535*Ne,27*Qn),.66,me.g.position.z+(C>>1?1:-1)*Math.max(me.pos.d*.3535*Fe,27*Qn)),b.scale.setScalar(Math.max(.01,8*Qn/.13))}),Dp+=(qs-Dp)*(ks?1:Math.min(1,e*14)),wd?(ms.x-=ms.x*Math.min(1,e*8),ms.z-=ms.z*Math.min(1,e*8)):!Ws.size&&(Math.abs(vr)>.2||Math.abs(xr)>.2)&&($p(vr,xr),vr*=.92,xr*=.92);for(let[b,C]of Object.entries(dc)){C.g.visible=!u&&Gn>.08,C.glow+=(C.want-C.glow)*r;let T=C.items.some(E=>E.g);C.build+=((T?1:0)-C.build)*(ks?1:Math.min(1,e*3)),C.rw.visible=C.build>.02,C.rw.scale.y=Math.max(.01,C.build),C.top.material.opacity=1-C.build,C.top.visible=C.build<.98;let N=qp===b;C.lift+=((N?.28:0)-C.lift)*(ks?1:Math.min(1,e*10)),C.g.position.y=.1+C.lift+Gn*.02,C.b.uniforms.a.value=(C.glow*(.26+.05*Math.sin(i*2+C.g.position.x))+(N?.25:0))*Gn,N&&!C.want&&C.b.uniforms.c.value.set(16762204),Up.copy(C.m.userData.c||C2).multiplyScalar(C.glow*.55),N&&Up.addScalar(.12),C.m.emissive.copy(Up);for(let E of C.items)if(E.g){let x=E.g.userData;x.t=ks?1:Math.min(1,x.t+e*1.15),E.g.scale.setScalar(Math.max(.001,ov(x.t)*E.s)),E.g.position.set(E.px,.08+(1-x.t)*(1-x.t)*5,E.pz),E.g.rotation.y=0,E.tag&&(E.tag.material.opacity=Gn*_n.clamp(x.t*3-2,0,1))}}if(Qe==="compass"&&fs!=null){let b=(fs*Math.PI/180-ur)%(2*Math.PI);b>Math.PI&&(b-=2*Math.PI),b<-Math.PI&&(b+=2*Math.PI),ur+=b*(ks?1:Math.min(1,e*9))}else Qe!=="compass"&&(ur=Math.atan2(Math.sin(ur),Math.cos(ur)),ur+=-ur*r);Mr.rotation.y=ur,l2(.45+.55*Gn);for(let b of["pol","w","h","x","y","z"])jn[b]+=(Zp[b]-jn[b])*r;{let b=Zp.az-jn.az;jn.az+=b*r}let f=ks||Qe==="compass"||Qe==="place"?0:Math.sin(i*.16)*(Qe==="hero"?.28:.12),g=jn.az+us+f,m=_n.clamp(jn.pol+ds,.02,1.45);hr.x+=(Wp.x-hr.x)*r,hr.y+=(Wp.y-hr.y)*r;let _=gr-hr.x,M=Xi-hr.y,w=Dp*Math.max(jn.w/(.689*_/Xi),jn.h/(.689*M/Xi)),v=jn.x+ms.x,y=jn.z+ms.z;Qn=w*.689/Xi,jr.position.set(v+Math.sin(g)*Math.sin(m)*w,jn.y+Math.cos(m)*w,y+Math.cos(g)*Math.sin(m)*w),jr.lookAt(v,jn.y,y),jr.setViewOffset(gr,Xi,hr.x/2,hr.y/2,gr,Xi),d2.forEach(([b,C,T])=>{let N=-.52+Math.sin(i*1.1+T)*.03,E=Math.sin(i*.1+T)*.6;pa.makeTranslation(b+E,N,C),ad.setMatrixAt(T,pa),pa.compose(iv.set(b+E,N+.13+0,C),nv.identity(),sv),od.setMatrixAt(T,pa)}),od.instanceMatrix.needsUpdate=ad.instanceMatrix.needsUpdate=!0,f2.forEach((b,C)=>{b[1]-=e*.35,b[1]<-.5&&(b[1]=8.5),pa.compose(iv.set(b[0]+Math.sin(i*.5+b[3])*.7,b[1],b[2]+Math.cos(i*.4+b[3])*.5),nv.setFromEuler(A2.set(i+b[3],i*.7+b[3],b[3])),sv),ud.setMatrixAt(C,pa)}),ud.instanceMatrix.needsUpdate=!0,++P2>60&&!to&&document.visibilityState==="visible"&&t<.5&&(ec+=t>.026?1:-1,ec=Math.max(ec,0),ec>50&&(ec=0,Bp&&Vs<1.5?Bp=!1:Vs>1.1?(Vs=Math.max(1,Vs-.35),pd()):Rv.enabled=!1)),Xp!==(to?Iv():Vs)&&pd(),to?(yi.setRenderTarget(null),yi.setClearColor(793896,1),yi.render(ai,jr)):va.render(e)})});var Gv=Sy((Ad,kv)=>{(function(n,t){typeof Ad=="object"&&typeof kv<"u"?t(Ad):typeof define=="function"&&define.amd?define(["exports"],t):(n=typeof globalThis<"u"?globalThis:n||self,t(n.leaflet={}))})(Ad,(function(n){"use strict";var t="1.9.4";function e(s){var a,h,p,S;for(h=1,p=arguments.length;h<p;h++){S=arguments[h];for(a in S)s[a]=S[a]}return s}var i=Object.create||(function(){function s(){}return function(a){return s.prototype=a,new s}})();function r(s,a){var h=Array.prototype.slice;if(s.bind)return s.bind.apply(s,h.call(arguments,1));var p=h.call(arguments,2);return function(){return s.apply(a,p.length?p.concat(h.call(arguments)):arguments)}}var o=0;function l(s){return"_leaflet_id"in s||(s._leaflet_id=++o),s._leaflet_id}function c(s,a,h){var p,S,I,z;return z=function(){p=!1,S&&(I.apply(h,S),S=!1)},I=function(){p?S=arguments:(s.apply(h,arguments),setTimeout(z,a),p=!0)},I}function u(s,a,h){var p=a[1],S=a[0],I=p-S;return s===p&&h?s:((s-S)%I+I)%I+S}function d(){return!1}function f(s,a){if(a===!1)return s;var h=Math.pow(10,a===void 0?6:a);return Math.round(s*h)/h}function g(s){return s.trim?s.trim():s.replace(/^\s+|\s+$/g,"")}function m(s){return g(s).split(/\s+/)}function _(s,a){Object.prototype.hasOwnProperty.call(s,"options")||(s.options=s.options?i(s.options):{});for(var h in a)s.options[h]=a[h];return s.options}function M(s,a,h){var p=[];for(var S in s)p.push(encodeURIComponent(h?S.toUpperCase():S)+"="+encodeURIComponent(s[S]));return(!a||a.indexOf("?")===-1?"?":"&")+p.join("&")}var w=/\{ *([\w_ -]+) *\}/g;function v(s,a){return s.replace(w,function(h,p){var S=a[p];if(S===void 0)throw new Error("No value provided for variable "+h);return typeof S=="function"&&(S=S(a)),S})}var y=Array.isArray||function(s){return Object.prototype.toString.call(s)==="[object Array]"};function b(s,a){for(var h=0;h<s.length;h++)if(s[h]===a)return h;return-1}var C="data:image/gif;base64,R0lGODlhAQABAAD/ACwAAAAAAQABAAACADs=";function T(s){return window["webkit"+s]||window["moz"+s]||window["ms"+s]}var N=0;function E(s){var a=+new Date,h=Math.max(0,16-(a-N));return N=a+h,window.setTimeout(s,h)}var x=window.requestAnimationFrame||T("RequestAnimationFrame")||E,A=window.cancelAnimationFrame||T("CancelAnimationFrame")||T("CancelRequestAnimationFrame")||function(s){window.clearTimeout(s)};function F(s,a,h){if(h&&x===E)s.call(a);else return x.call(window,r(s,a))}function D(s){s&&A.call(window,s)}var H={__proto__:null,extend:e,create:i,bind:r,get lastId(){return o},stamp:l,throttle:c,wrapNum:u,falseFn:d,formatNum:f,trim:g,splitWords:m,setOptions:_,getParamString:M,template:v,isArray:y,indexOf:b,emptyImageUrl:C,requestFn:x,cancelFn:A,requestAnimFrame:F,cancelAnimFrame:D};function G(){}G.extend=function(s){var a=function(){_(this),this.initialize&&this.initialize.apply(this,arguments),this.callInitHooks()},h=a.__super__=this.prototype,p=i(h);p.constructor=a,a.prototype=p;for(var S in this)Object.prototype.hasOwnProperty.call(this,S)&&S!=="prototype"&&S!=="__super__"&&(a[S]=this[S]);return s.statics&&e(a,s.statics),s.includes&&(W(s.includes),e.apply(null,[p].concat(s.includes))),e(p,s),delete p.statics,delete p.includes,p.options&&(p.options=h.options?i(h.options):{},e(p.options,s.options)),p._initHooks=[],p.callInitHooks=function(){if(!this._initHooksCalled){h.callInitHooks&&h.callInitHooks.call(this),this._initHooksCalled=!0;for(var I=0,z=p._initHooks.length;I<z;I++)p._initHooks[I].call(this)}},a},G.include=function(s){var a=this.prototype.options;return e(this.prototype,s),s.options&&(this.prototype.options=a,this.mergeOptions(s.options)),this},G.mergeOptions=function(s){return e(this.prototype.options,s),this},G.addInitHook=function(s){var a=Array.prototype.slice.call(arguments,1),h=typeof s=="function"?s:function(){this[s].apply(this,a)};return this.prototype._initHooks=this.prototype._initHooks||[],this.prototype._initHooks.push(h),this};function W(s){if(!(typeof L>"u"||!L||!L.Mixin)){s=y(s)?s:[s];for(var a=0;a<s.length;a++)s[a]===L.Mixin.Events&&console.warn("Deprecated include of L.Mixin.Events: this property will be removed in future releases, please inherit from L.Evented instead.",new Error().stack)}}var Z={on:function(s,a,h){if(typeof s=="object")for(var p in s)this._on(p,s[p],a);else{s=m(s);for(var S=0,I=s.length;S<I;S++)this._on(s[S],a,h)}return this},off:function(s,a,h){if(!arguments.length)delete this._events;else if(typeof s=="object")for(var p in s)this._off(p,s[p],a);else{s=m(s);for(var S=arguments.length===1,I=0,z=s.length;I<z;I++)S?this._off(s[I]):this._off(s[I],a,h)}return this},_on:function(s,a,h,p){if(typeof a!="function"){console.warn("wrong listener type: "+typeof a);return}if(this._listens(s,a,h)===!1){h===this&&(h=void 0);var S={fn:a,ctx:h};p&&(S.once=!0),this._events=this._events||{},this._events[s]=this._events[s]||[],this._events[s].push(S)}},_off:function(s,a,h){var p,S,I;if(this._events&&(p=this._events[s],!!p)){if(arguments.length===1){if(this._firingCount)for(S=0,I=p.length;S<I;S++)p[S].fn=d;delete this._events[s];return}if(typeof a!="function"){console.warn("wrong listener type: "+typeof a);return}var z=this._listens(s,a,h);if(z!==!1){var et=p[z];this._firingCount&&(et.fn=d,this._events[s]=p=p.slice()),p.splice(z,1)}}},fire:function(s,a,h){if(!this.listens(s,h))return this;var p=e({},a,{type:s,target:this,sourceTarget:a&&a.sourceTarget||this});if(this._events){var S=this._events[s];if(S){this._firingCount=this._firingCount+1||1;for(var I=0,z=S.length;I<z;I++){var et=S[I],st=et.fn;et.once&&this.off(s,st,et.ctx),st.call(et.ctx||this,p)}this._firingCount--}}return h&&this._propagateEvent(p),this},listens:function(s,a,h,p){typeof s!="string"&&console.warn('"string" type argument expected');var S=a;typeof a!="function"&&(p=!!a,S=void 0,h=void 0);var I=this._events&&this._events[s];if(I&&I.length&&this._listens(s,S,h)!==!1)return!0;if(p){for(var z in this._eventParents)if(this._eventParents[z].listens(s,a,h,p))return!0}return!1},_listens:function(s,a,h){if(!this._events)return!1;var p=this._events[s]||[];if(!a)return!!p.length;h===this&&(h=void 0);for(var S=0,I=p.length;S<I;S++)if(p[S].fn===a&&p[S].ctx===h)return S;return!1},once:function(s,a,h){if(typeof s=="object")for(var p in s)this._on(p,s[p],a,!0);else{s=m(s);for(var S=0,I=s.length;S<I;S++)this._on(s[S],a,h,!0)}return this},addEventParent:function(s){return this._eventParents=this._eventParents||{},this._eventParents[l(s)]=s,this},removeEventParent:function(s){return this._eventParents&&delete this._eventParents[l(s)],this},_propagateEvent:function(s){for(var a in this._eventParents)this._eventParents[a].fire(s.type,e({layer:s.target,propagatedFrom:s.target},s),!0)}};Z.addEventListener=Z.on,Z.removeEventListener=Z.clearAllEventListeners=Z.off,Z.addOneTimeEventListener=Z.once,Z.fireEvent=Z.fire,Z.hasEventListeners=Z.listens;var J=G.extend(Z);function Y(s,a,h){this.x=h?Math.round(s):s,this.y=h?Math.round(a):a}var K=Math.trunc||function(s){return s>0?Math.floor(s):Math.ceil(s)};Y.prototype={clone:function(){return new Y(this.x,this.y)},add:function(s){return this.clone()._add(j(s))},_add:function(s){return this.x+=s.x,this.y+=s.y,this},subtract:function(s){return this.clone()._subtract(j(s))},_subtract:function(s){return this.x-=s.x,this.y-=s.y,this},divideBy:function(s){return this.clone()._divideBy(s)},_divideBy:function(s){return this.x/=s,this.y/=s,this},multiplyBy:function(s){return this.clone()._multiplyBy(s)},_multiplyBy:function(s){return this.x*=s,this.y*=s,this},scaleBy:function(s){return new Y(this.x*s.x,this.y*s.y)},unscaleBy:function(s){return new Y(this.x/s.x,this.y/s.y)},round:function(){return this.clone()._round()},_round:function(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this},floor:function(){return this.clone()._floor()},_floor:function(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this},ceil:function(){return this.clone()._ceil()},_ceil:function(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this},trunc:function(){return this.clone()._trunc()},_trunc:function(){return this.x=K(this.x),this.y=K(this.y),this},distanceTo:function(s){s=j(s);var a=s.x-this.x,h=s.y-this.y;return Math.sqrt(a*a+h*h)},equals:function(s){return s=j(s),s.x===this.x&&s.y===this.y},contains:function(s){return s=j(s),Math.abs(s.x)<=Math.abs(this.x)&&Math.abs(s.y)<=Math.abs(this.y)},toString:function(){return"Point("+f(this.x)+", "+f(this.y)+")"}};function j(s,a,h){return s instanceof Y?s:y(s)?new Y(s[0],s[1]):s==null?s:typeof s=="object"&&"x"in s&&"y"in s?new Y(s.x,s.y):new Y(s,a,h)}function it(s,a){if(s)for(var h=a?[s,a]:s,p=0,S=h.length;p<S;p++)this.extend(h[p])}it.prototype={extend:function(s){var a,h;if(!s)return this;if(s instanceof Y||typeof s[0]=="number"||"x"in s)a=h=j(s);else if(s=ct(s),a=s.min,h=s.max,!a||!h)return this;return!this.min&&!this.max?(this.min=a.clone(),this.max=h.clone()):(this.min.x=Math.min(a.x,this.min.x),this.max.x=Math.max(h.x,this.max.x),this.min.y=Math.min(a.y,this.min.y),this.max.y=Math.max(h.y,this.max.y)),this},getCenter:function(s){return j((this.min.x+this.max.x)/2,(this.min.y+this.max.y)/2,s)},getBottomLeft:function(){return j(this.min.x,this.max.y)},getTopRight:function(){return j(this.max.x,this.min.y)},getTopLeft:function(){return this.min},getBottomRight:function(){return this.max},getSize:function(){return this.max.subtract(this.min)},contains:function(s){var a,h;return typeof s[0]=="number"||s instanceof Y?s=j(s):s=ct(s),s instanceof it?(a=s.min,h=s.max):a=h=s,a.x>=this.min.x&&h.x<=this.max.x&&a.y>=this.min.y&&h.y<=this.max.y},intersects:function(s){s=ct(s);var a=this.min,h=this.max,p=s.min,S=s.max,I=S.x>=a.x&&p.x<=h.x,z=S.y>=a.y&&p.y<=h.y;return I&&z},overlaps:function(s){s=ct(s);var a=this.min,h=this.max,p=s.min,S=s.max,I=S.x>a.x&&p.x<h.x,z=S.y>a.y&&p.y<h.y;return I&&z},isValid:function(){return!!(this.min&&this.max)},pad:function(s){var a=this.min,h=this.max,p=Math.abs(a.x-h.x)*s,S=Math.abs(a.y-h.y)*s;return ct(j(a.x-p,a.y-S),j(h.x+p,h.y+S))},equals:function(s){return s?(s=ct(s),this.min.equals(s.getTopLeft())&&this.max.equals(s.getBottomRight())):!1}};function ct(s,a){return!s||s instanceof it?s:new it(s,a)}function xt(s,a){if(s)for(var h=a?[s,a]:s,p=0,S=h.length;p<S;p++)this.extend(h[p])}xt.prototype={extend:function(s){var a=this._southWest,h=this._northEast,p,S;if(s instanceof Bt)p=s,S=s;else if(s instanceof xt){if(p=s._southWest,S=s._northEast,!p||!S)return this}else return s?this.extend(nt(s)||bt(s)):this;return!a&&!h?(this._southWest=new Bt(p.lat,p.lng),this._northEast=new Bt(S.lat,S.lng)):(a.lat=Math.min(p.lat,a.lat),a.lng=Math.min(p.lng,a.lng),h.lat=Math.max(S.lat,h.lat),h.lng=Math.max(S.lng,h.lng)),this},pad:function(s){var a=this._southWest,h=this._northEast,p=Math.abs(a.lat-h.lat)*s,S=Math.abs(a.lng-h.lng)*s;return new xt(new Bt(a.lat-p,a.lng-S),new Bt(h.lat+p,h.lng+S))},getCenter:function(){return new Bt((this._southWest.lat+this._northEast.lat)/2,(this._southWest.lng+this._northEast.lng)/2)},getSouthWest:function(){return this._southWest},getNorthEast:function(){return this._northEast},getNorthWest:function(){return new Bt(this.getNorth(),this.getWest())},getSouthEast:function(){return new Bt(this.getSouth(),this.getEast())},getWest:function(){return this._southWest.lng},getSouth:function(){return this._southWest.lat},getEast:function(){return this._northEast.lng},getNorth:function(){return this._northEast.lat},contains:function(s){typeof s[0]=="number"||s instanceof Bt||"lat"in s?s=nt(s):s=bt(s);var a=this._southWest,h=this._northEast,p,S;return s instanceof xt?(p=s.getSouthWest(),S=s.getNorthEast()):p=S=s,p.lat>=a.lat&&S.lat<=h.lat&&p.lng>=a.lng&&S.lng<=h.lng},intersects:function(s){s=bt(s);var a=this._southWest,h=this._northEast,p=s.getSouthWest(),S=s.getNorthEast(),I=S.lat>=a.lat&&p.lat<=h.lat,z=S.lng>=a.lng&&p.lng<=h.lng;return I&&z},overlaps:function(s){s=bt(s);var a=this._southWest,h=this._northEast,p=s.getSouthWest(),S=s.getNorthEast(),I=S.lat>a.lat&&p.lat<h.lat,z=S.lng>a.lng&&p.lng<h.lng;return I&&z},toBBoxString:function(){return[this.getWest(),this.getSouth(),this.getEast(),this.getNorth()].join(",")},equals:function(s,a){return s?(s=bt(s),this._southWest.equals(s.getSouthWest(),a)&&this._northEast.equals(s.getNorthEast(),a)):!1},isValid:function(){return!!(this._southWest&&this._northEast)}};function bt(s,a){return s instanceof xt?s:new xt(s,a)}function Bt(s,a,h){if(isNaN(s)||isNaN(a))throw new Error("Invalid LatLng object: ("+s+", "+a+")");this.lat=+s,this.lng=+a,h!==void 0&&(this.alt=+h)}Bt.prototype={equals:function(s,a){if(!s)return!1;s=nt(s);var h=Math.max(Math.abs(this.lat-s.lat),Math.abs(this.lng-s.lng));return h<=(a===void 0?1e-9:a)},toString:function(s){return"LatLng("+f(this.lat,s)+", "+f(this.lng,s)+")"},distanceTo:function(s){return zt.distance(this,nt(s))},wrap:function(){return zt.wrapLatLng(this)},toBounds:function(s){var a=180*s/40075017,h=a/Math.cos(Math.PI/180*this.lat);return bt([this.lat-a,this.lng-h],[this.lat+a,this.lng+h])},clone:function(){return new Bt(this.lat,this.lng,this.alt)}};function nt(s,a,h){return s instanceof Bt?s:y(s)&&typeof s[0]!="object"?s.length===3?new Bt(s[0],s[1],s[2]):s.length===2?new Bt(s[0],s[1]):null:s==null?s:typeof s=="object"&&"lat"in s?new Bt(s.lat,"lng"in s?s.lng:s.lon,s.alt):a===void 0?null:new Bt(s,a,h)}var Tt={latLngToPoint:function(s,a){var h=this.projection.project(s),p=this.scale(a);return this.transformation._transform(h,p)},pointToLatLng:function(s,a){var h=this.scale(a),p=this.transformation.untransform(s,h);return this.projection.unproject(p)},project:function(s){return this.projection.project(s)},unproject:function(s){return this.projection.unproject(s)},scale:function(s){return 256*Math.pow(2,s)},zoom:function(s){return Math.log(s/256)/Math.LN2},getProjectedBounds:function(s){if(this.infinite)return null;var a=this.projection.bounds,h=this.scale(s),p=this.transformation.transform(a.min,h),S=this.transformation.transform(a.max,h);return new it(p,S)},infinite:!1,wrapLatLng:function(s){var a=this.wrapLng?u(s.lng,this.wrapLng,!0):s.lng,h=this.wrapLat?u(s.lat,this.wrapLat,!0):s.lat,p=s.alt;return new Bt(h,a,p)},wrapLatLngBounds:function(s){var a=s.getCenter(),h=this.wrapLatLng(a),p=a.lat-h.lat,S=a.lng-h.lng;if(p===0&&S===0)return s;var I=s.getSouthWest(),z=s.getNorthEast(),et=new Bt(I.lat-p,I.lng-S),st=new Bt(z.lat-p,z.lng-S);return new xt(et,st)}},zt=e({},Tt,{wrapLng:[-180,180],R:6371e3,distance:function(s,a){var h=Math.PI/180,p=s.lat*h,S=a.lat*h,I=Math.sin((a.lat-s.lat)*h/2),z=Math.sin((a.lng-s.lng)*h/2),et=I*I+Math.cos(p)*Math.cos(S)*z*z,st=2*Math.atan2(Math.sqrt(et),Math.sqrt(1-et));return this.R*st}}),Kt=6378137,Dt={R:Kt,MAX_LATITUDE:85.0511287798,project:function(s){var a=Math.PI/180,h=this.MAX_LATITUDE,p=Math.max(Math.min(h,s.lat),-h),S=Math.sin(p*a);return new Y(this.R*s.lng*a,this.R*Math.log((1+S)/(1-S))/2)},unproject:function(s){var a=180/Math.PI;return new Bt((2*Math.atan(Math.exp(s.y/this.R))-Math.PI/2)*a,s.x*a/this.R)},bounds:(function(){var s=Kt*Math.PI;return new it([-s,-s],[s,s])})()};function Jt(s,a,h,p){if(y(s)){this._a=s[0],this._b=s[1],this._c=s[2],this._d=s[3];return}this._a=s,this._b=a,this._c=h,this._d=p}Jt.prototype={transform:function(s,a){return this._transform(s.clone(),a)},_transform:function(s,a){return a=a||1,s.x=a*(this._a*s.x+this._b),s.y=a*(this._c*s.y+this._d),s},untransform:function(s,a){return a=a||1,new Y((s.x/a-this._b)/this._a,(s.y/a-this._d)/this._c)}};function ze(s,a,h,p){return new Jt(s,a,h,p)}var jt=e({},zt,{code:"EPSG:3857",projection:Dt,transformation:(function(){var s=.5/(Math.PI*Dt.R);return ze(s,.5,-s,.5)})()}),ge=e({},jt,{code:"EPSG:900913"});function Ae(s){return document.createElementNS("http://www.w3.org/2000/svg",s)}function ft(s,a){var h="",p,S,I,z,et,st;for(p=0,I=s.length;p<I;p++){for(et=s[p],S=0,z=et.length;S<z;S++)st=et[S],h+=(S?"L":"M")+st.x+" "+st.y;h+=a?ot.svg?"z":"x":""}return h||"M0 0"}var Et=document.documentElement.style,Mt="ActiveXObject"in window,Zt=Mt&&!document.addEventListener,Lt="msLaunchUri"in navigator&&!("documentMode"in document),ce=Gt("webkit"),Yt=Gt("android"),_e=Gt("android 2")||Gt("android 3"),we=parseInt(/WebKit\/([0-9]+)|$/.exec(navigator.userAgent)[1],10),De=Yt&&Gt("Google")&&we<537&&!("AudioNode"in window),X=!!window.opera,on=!Lt&&Gt("chrome"),ve=Gt("gecko")&&!ce&&!X&&!Mt,ke=!on&&Gt("safari"),At=Gt("phantom"),Je="OTransition"in Et,Qt=navigator.platform.indexOf("Win")===0,oe=Mt&&"transition"in Et,U="WebKitCSSMatrix"in window&&"m11"in new window.WebKitCSSMatrix&&!_e,P="MozPerspective"in Et,Q=!window.L_DISABLE_3D&&(oe||U||P)&&!Je&&!At,mt=typeof orientation<"u"||Gt("mobile"),ut=mt&&ce,Ct=mt&&U,It=!window.PointerEvent&&window.MSPointerEvent,at=!!(window.PointerEvent||It),lt="ontouchstart"in window||!!window.TouchEvent,Pt=!window.L_NO_TOUCH&&(lt||at),qt=mt&&X,B=mt&&ve,rt=(window.devicePixelRatio||window.screen.deviceXDPI/window.screen.logicalXDPI)>1,gt=(function(){var s=!1;try{var a=Object.defineProperty({},"passive",{get:function(){s=!0}});window.addEventListener("testPassiveEventSupport",d,a),window.removeEventListener("testPassiveEventSupport",d,a)}catch{}return s})(),St=(function(){return!!document.createElement("canvas").getContext})(),Nt=!!(document.createElementNS&&Ae("svg").createSVGRect),Ot=!!Nt&&(function(){var s=document.createElement("div");return s.innerHTML="<svg/>",(s.firstChild&&s.firstChild.namespaceURI)==="http://www.w3.org/2000/svg"})(),re=!Nt&&(function(){try{var s=document.createElement("div");s.innerHTML='<v:shape adj="1"/>';var a=s.firstChild;return a.style.behavior="url(#default#VML)",a&&typeof a.adj=="object"}catch{return!1}})(),_t=navigator.platform.indexOf("Mac")===0,fe=navigator.platform.indexOf("Linux")===0;function Gt(s){return navigator.userAgent.toLowerCase().indexOf(s)>=0}var ot={ie:Mt,ielt9:Zt,edge:Lt,webkit:ce,android:Yt,android23:_e,androidStock:De,opera:X,chrome:on,gecko:ve,safari:ke,phantom:At,opera12:Je,win:Qt,ie3d:oe,webkit3d:U,gecko3d:P,any3d:Q,mobile:mt,mobileWebkit:ut,mobileWebkit3d:Ct,msPointer:It,pointer:at,touch:Pt,touchNative:lt,mobileOpera:qt,mobileGecko:B,retina:rt,passiveEvents:gt,canvas:St,svg:Nt,vml:re,inlineSvg:Ot,mac:_t,linux:fe},pe=ot.msPointer?"MSPointerDown":"pointerdown",an=ot.msPointer?"MSPointerMove":"pointermove",ei=ot.msPointer?"MSPointerUp":"pointerup",Pa=ot.msPointer?"MSPointerCancel":"pointercancel",wr={touchstart:pe,touchmove:an,touchend:ei,touchcancel:Pa},wc={touchstart:Ar,touchmove:Er,touchend:Er,touchcancel:Er},Ms={},Ra=!1;function Ss(s,a,h){return a==="touchstart"&&Ac(),wc[a]?(h=wc[a].bind(this,h),s.addEventListener(wr[a],h,!1),h):(console.warn("wrong event specified:",a),d)}function Ia(s,a,h){if(!wr[a]){console.warn("wrong event specified:",a);return}s.removeEventListener(wr[a],h,!1)}function Tc(s){Ms[s.pointerId]=s}function Ec(s){Ms[s.pointerId]&&(Ms[s.pointerId]=s)}function Tr(s){delete Ms[s.pointerId]}function Ac(){Ra||(document.addEventListener(pe,Tc,!0),document.addEventListener(an,Ec,!0),document.addEventListener(ei,Tr,!0),document.addEventListener(Pa,Tr,!0),Ra=!0)}function Er(s,a){if(a.pointerType!==(a.MSPOINTER_TYPE_MOUSE||"mouse")){a.touches=[];for(var h in Ms)a.touches.push(Ms[h]);a.changedTouches=[a],s(a)}}function Ar(s,a){a.MSPOINTER_TYPE_TOUCH&&a.pointerType===a.MSPOINTER_TYPE_TOUCH&&Ln(a),Er(s,a)}function zd(s){var a={},h,p;for(p in s)h=s[p],a[p]=h&&h.bind?h.bind(s):h;return s=a,a.type="dblclick",a.detail=2,a.isTrusted=!1,a._simulated=!0,a}var Cc=200;function Pc(s,a){s.addEventListener("dblclick",a);var h=0,p;function S(I){if(I.detail!==1){p=I.detail;return}if(!(I.pointerType==="mouse"||I.sourceCapabilities&&!I.sourceCapabilities.firesTouchEvents)){var z=Um(I);if(!(z.some(function(st){return st instanceof HTMLLabelElement&&st.attributes.for})&&!z.some(function(st){return st instanceof HTMLInputElement||st instanceof HTMLSelectElement}))){var et=Date.now();et-h<=Cc?(p++,p===2&&a(zd(I))):p=1,h=et}}}return s.addEventListener("click",S),{dblclick:a,simDblclick:S}}function kd(s,a){s.removeEventListener("dblclick",a.dblclick),s.removeEventListener("click",a.simDblclick)}var La=qe(["transform","webkitTransform","OTransform","MozTransform","msTransform"]),Cr=qe(["webkitTransition","transition","OTransition","MozTransition","msTransition"]),Na=Cr==="webkitTransition"||Cr==="OTransition"?Cr+"End":"transitionend";function R(s){return typeof s=="string"?document.getElementById(s):s}function V(s,a){var h=s.style[a]||s.currentStyle&&s.currentStyle[a];if((!h||h==="auto")&&document.defaultView){var p=document.defaultView.getComputedStyle(s,null);h=p?p[a]:null}return h==="auto"?null:h}function $(s,a,h){var p=document.createElement(s);return p.className=a||"",h&&h.appendChild(p),p}function q(s){var a=s.parentNode;a&&a.removeChild(s)}function tt(s){for(;s.firstChild;)s.removeChild(s.firstChild)}function wt(s){var a=s.parentNode;a&&a.lastChild!==s&&a.appendChild(s)}function Vt(s){var a=s.parentNode;a&&a.firstChild!==s&&a.insertBefore(s,a.firstChild)}function Rt(s,a){if(s.classList!==void 0)return s.classList.contains(a);var h=xe(s);return h.length>0&&new RegExp("(^|\\s)"+a+"(\\s|$)").test(h)}function pt(s,a){if(s.classList!==void 0)for(var h=m(a),p=0,S=h.length;p<S;p++)s.classList.add(h[p]);else if(!Rt(s,a)){var I=xe(s);ee(s,(I?I+" ":"")+a)}}function Ut(s,a){s.classList!==void 0?s.classList.remove(a):ee(s,g((" "+xe(s)+" ").replace(" "+a+" "," ")))}function ee(s,a){s.className.baseVal===void 0?s.className=a:s.className.baseVal=a}function xe(s){return s.correspondingElement&&(s=s.correspondingElement),s.className.baseVal===void 0?s.className:s.className.baseVal}function kt(s,a){"opacity"in s.style?s.style.opacity=a:"filter"in s.style&&ye(s,a)}function ye(s,a){var h=!1,p="DXImageTransform.Microsoft.Alpha";try{h=s.filters.item(p)}catch{if(a===1)return}a=Math.round(a*100),h?(h.Enabled=a!==100,h.Opacity=a):s.style.filter+=" progid:"+p+"(opacity="+a+")"}function qe(s){for(var a=document.documentElement.style,h=0;h<s.length;h++)if(s[h]in a)return s[h];return!1}function Oe(s,a,h){var p=a||new Y(0,0);s.style[La]=(ot.ie3d?"translate("+p.x+"px,"+p.y+"px)":"translate3d("+p.x+"px,"+p.y+"px,0)")+(h?" scale("+h+")":"")}function he(s,a){s._leaflet_pos=a,ot.any3d?Oe(s,a):(s.style.left=a.x+"px",s.style.top=a.y+"px")}function nn(s){return s._leaflet_pos||new Y(0,0)}var Wt,pn,Ie;if("onselectstart"in document)Wt=function(){te(window,"selectstart",Ln)},pn=function(){Ye(window,"selectstart",Ln)};else{var ci=qe(["userSelect","WebkitUserSelect","OUserSelect","MozUserSelect","msUserSelect"]);Wt=function(){if(ci){var s=document.documentElement.style;Ie=s[ci],s[ci]="none"}},pn=function(){ci&&(document.documentElement.style[ci]=Ie,Ie=void 0)}}function yn(){te(window,"dragstart",Ln)}function $s(){Ye(window,"dragstart",Ln)}var hi,Ni;function Ce(s){for(;s.tabIndex===-1;)s=s.parentNode;s.style&&(ln(),hi=s,Ni=s.style.outlineStyle,s.style.outlineStyle="none",te(window,"keydown",ln))}function ln(){hi&&(hi.style.outlineStyle=Ni,hi=void 0,Ni=void 0,Ye(window,"keydown",ln))}function ni(s){do s=s.parentNode;while((!s.offsetWidth||!s.offsetHeight)&&s!==document.body);return s}function Ge(s){var a=s.getBoundingClientRect();return{x:a.width/s.offsetWidth||1,y:a.height/s.offsetHeight||1,boundingClientRect:a}}var mn={__proto__:null,TRANSFORM:La,TRANSITION:Cr,TRANSITION_END:Na,get:R,getStyle:V,create:$,remove:q,empty:tt,toFront:wt,toBack:Vt,hasClass:Rt,addClass:pt,removeClass:Ut,setClass:ee,getClass:xe,setOpacity:kt,testProp:qe,setTransform:Oe,setPosition:he,getPosition:nn,get disableTextSelection(){return Wt},get enableTextSelection(){return pn},disableImageDrag:yn,enableImageDrag:$s,preventOutline:Ce,restoreOutline:ln,getSizedParentNode:ni,getScale:Ge};function te(s,a,h,p){if(a&&typeof a=="object")for(var S in a)Vd(s,S,a[S],h);else{a=m(a);for(var I=0,z=a.length;I<z;I++)Vd(s,a[I],h,p)}return this}var ui="_leaflet_events";function Ye(s,a,h,p){if(arguments.length===1)Om(s),delete s[ui];else if(a&&typeof a=="object")for(var S in a)Hd(s,S,a[S],h);else if(a=m(a),arguments.length===2)Om(s,function(et){return b(a,et)!==-1});else for(var I=0,z=a.length;I<z;I++)Hd(s,a[I],h,p);return this}function Om(s,a){for(var h in s[ui]){var p=h.split(/\d/)[0];(!a||a(p))&&Hd(s,p,null,null,h)}}var Gd={mouseenter:"mouseover",mouseleave:"mouseout",wheel:!("onwheel"in window)&&"mousewheel"};function Vd(s,a,h,p){var S=a+l(h)+(p?"_"+l(p):"");if(s[ui]&&s[ui][S])return this;var I=function(et){return h.call(p||s,et||window.event)},z=I;!ot.touchNative&&ot.pointer&&a.indexOf("touch")===0?I=Ss(s,a,I):ot.touch&&a==="dblclick"?I=Pc(s,I):"addEventListener"in s?a==="touchstart"||a==="touchmove"||a==="wheel"||a==="mousewheel"?s.addEventListener(Gd[a]||a,I,ot.passiveEvents?{passive:!1}:!1):a==="mouseenter"||a==="mouseleave"?(I=function(et){et=et||window.event,Xd(s,et)&&z(et)},s.addEventListener(Gd[a],I,!1)):s.addEventListener(a,z,!1):s.attachEvent("on"+a,I),s[ui]=s[ui]||{},s[ui][S]=I}function Hd(s,a,h,p,S){S=S||a+l(h)+(p?"_"+l(p):"");var I=s[ui]&&s[ui][S];if(!I)return this;!ot.touchNative&&ot.pointer&&a.indexOf("touch")===0?Ia(s,a,I):ot.touch&&a==="dblclick"?kd(s,I):"removeEventListener"in s?s.removeEventListener(Gd[a]||a,I,!1):s.detachEvent("on"+a,I),s[ui][S]=null}function Pr(s){return s.stopPropagation?s.stopPropagation():s.originalEvent?s.originalEvent._stopped=!0:s.cancelBubble=!0,this}function Wd(s){return Vd(s,"wheel",Pr),this}function Da(s){return te(s,"mousedown touchstart dblclick contextmenu",Pr),s._leaflet_disable_click=!0,this}function Ln(s){return s.preventDefault?s.preventDefault():s.returnValue=!1,this}function Rr(s){return Ln(s),Pr(s),this}function Um(s){if(s.composedPath)return s.composedPath();for(var a=[],h=s.target;h;)a.push(h),h=h.parentNode;return a}function Fm(s,a){if(!a)return new Y(s.clientX,s.clientY);var h=Ge(a),p=h.boundingClientRect;return new Y((s.clientX-p.left)/h.x-a.clientLeft,(s.clientY-p.top)/h.y-a.clientTop)}var wx=ot.linux&&ot.chrome?window.devicePixelRatio:ot.mac?window.devicePixelRatio*3:window.devicePixelRatio>0?2*window.devicePixelRatio:1;function Bm(s){return ot.edge?s.wheelDeltaY/2:s.deltaY&&s.deltaMode===0?-s.deltaY/wx:s.deltaY&&s.deltaMode===1?-s.deltaY*20:s.deltaY&&s.deltaMode===2?-s.deltaY*60:s.deltaX||s.deltaZ?0:s.wheelDelta?(s.wheelDeltaY||s.wheelDelta)/2:s.detail&&Math.abs(s.detail)<32765?-s.detail*20:s.detail?s.detail/-32765*60:0}function Xd(s,a){var h=a.relatedTarget;if(!h)return!0;try{for(;h&&h!==s;)h=h.parentNode}catch{return!1}return h!==s}var Tx={__proto__:null,on:te,off:Ye,stopPropagation:Pr,disableScrollPropagation:Wd,disableClickPropagation:Da,preventDefault:Ln,stop:Rr,getPropagationPath:Um,getMousePosition:Fm,getWheelDelta:Bm,isExternalTarget:Xd,addListener:te,removeListener:Ye},zm=J.extend({run:function(s,a,h,p){this.stop(),this._el=s,this._inProgress=!0,this._duration=h||.25,this._easeOutPower=1/Math.max(p||.5,.2),this._startPos=nn(s),this._offset=a.subtract(this._startPos),this._startTime=+new Date,this.fire("start"),this._animate()},stop:function(){this._inProgress&&(this._step(!0),this._complete())},_animate:function(){this._animId=F(this._animate,this),this._step()},_step:function(s){var a=+new Date-this._startTime,h=this._duration*1e3;a<h?this._runFrame(this._easeOut(a/h),s):(this._runFrame(1),this._complete())},_runFrame:function(s,a){var h=this._startPos.add(this._offset.multiplyBy(s));a&&h._round(),he(this._el,h),this.fire("step")},_complete:function(){D(this._animId),this._inProgress=!1,this.fire("end")},_easeOut:function(s){return 1-Math.pow(1-s,this._easeOutPower)}}),Ue=J.extend({options:{crs:jt,center:void 0,zoom:void 0,minZoom:void 0,maxZoom:void 0,layers:[],maxBounds:void 0,renderer:void 0,zoomAnimation:!0,zoomAnimationThreshold:4,fadeAnimation:!0,markerZoomAnimation:!0,transform3DLimit:8388608,zoomSnap:1,zoomDelta:1,trackResize:!0},initialize:function(s,a){a=_(this,a),this._handlers=[],this._layers={},this._zoomBoundLayers={},this._sizeChanged=!0,this._initContainer(s),this._initLayout(),this._onResize=r(this._onResize,this),this._initEvents(),a.maxBounds&&this.setMaxBounds(a.maxBounds),a.zoom!==void 0&&(this._zoom=this._limitZoom(a.zoom)),a.center&&a.zoom!==void 0&&this.setView(nt(a.center),a.zoom,{reset:!0}),this.callInitHooks(),this._zoomAnimated=Cr&&ot.any3d&&!ot.mobileOpera&&this.options.zoomAnimation,this._zoomAnimated&&(this._createAnimProxy(),te(this._proxy,Na,this._catchTransitionEnd,this)),this._addLayers(this.options.layers)},setView:function(s,a,h){if(a=a===void 0?this._zoom:this._limitZoom(a),s=this._limitCenter(nt(s),a,this.options.maxBounds),h=h||{},this._stop(),this._loaded&&!h.reset&&h!==!0){h.animate!==void 0&&(h.zoom=e({animate:h.animate},h.zoom),h.pan=e({animate:h.animate,duration:h.duration},h.pan));var p=this._zoom!==a?this._tryAnimatedZoom&&this._tryAnimatedZoom(s,a,h.zoom):this._tryAnimatedPan(s,h.pan);if(p)return clearTimeout(this._sizeTimer),this}return this._resetView(s,a,h.pan&&h.pan.noMoveStart),this},setZoom:function(s,a){return this._loaded?this.setView(this.getCenter(),s,{zoom:a}):(this._zoom=s,this)},zoomIn:function(s,a){return s=s||(ot.any3d?this.options.zoomDelta:1),this.setZoom(this._zoom+s,a)},zoomOut:function(s,a){return s=s||(ot.any3d?this.options.zoomDelta:1),this.setZoom(this._zoom-s,a)},setZoomAround:function(s,a,h){var p=this.getZoomScale(a),S=this.getSize().divideBy(2),I=s instanceof Y?s:this.latLngToContainerPoint(s),z=I.subtract(S).multiplyBy(1-1/p),et=this.containerPointToLatLng(S.add(z));return this.setView(et,a,{zoom:h})},_getBoundsCenterZoom:function(s,a){a=a||{},s=s.getBounds?s.getBounds():bt(s);var h=j(a.paddingTopLeft||a.padding||[0,0]),p=j(a.paddingBottomRight||a.padding||[0,0]),S=this.getBoundsZoom(s,!1,h.add(p));if(S=typeof a.maxZoom=="number"?Math.min(a.maxZoom,S):S,S===1/0)return{center:s.getCenter(),zoom:S};var I=p.subtract(h).divideBy(2),z=this.project(s.getSouthWest(),S),et=this.project(s.getNorthEast(),S),st=this.unproject(z.add(et).divideBy(2).add(I),S);return{center:st,zoom:S}},fitBounds:function(s,a){if(s=bt(s),!s.isValid())throw new Error("Bounds are not valid.");var h=this._getBoundsCenterZoom(s,a);return this.setView(h.center,h.zoom,a)},fitWorld:function(s){return this.fitBounds([[-90,-180],[90,180]],s)},panTo:function(s,a){return this.setView(s,this._zoom,{pan:a})},panBy:function(s,a){if(s=j(s).round(),a=a||{},!s.x&&!s.y)return this.fire("moveend");if(a.animate!==!0&&!this.getSize().contains(s))return this._resetView(this.unproject(this.project(this.getCenter()).add(s)),this.getZoom()),this;if(this._panAnim||(this._panAnim=new zm,this._panAnim.on({step:this._onPanTransitionStep,end:this._onPanTransitionEnd},this)),a.noMoveStart||this.fire("movestart"),a.animate!==!1){pt(this._mapPane,"leaflet-pan-anim");var h=this._getMapPanePos().subtract(s).round();this._panAnim.run(this._mapPane,h,a.duration||.25,a.easeLinearity)}else this._rawPanBy(s),this.fire("move").fire("moveend");return this},flyTo:function(s,a,h){if(h=h||{},h.animate===!1||!ot.any3d)return this.setView(s,a,h);this._stop();var p=this.project(this.getCenter()),S=this.project(s),I=this.getSize(),z=this._zoom;s=nt(s),a=a===void 0?z:a;var et=Math.max(I.x,I.y),st=et*this.getZoomScale(z,a),vt=S.distanceTo(p)||1,Ht=1.42,le=Ht*Ht;function Te(Mn){var Gc=Mn?-1:1,fy=Mn?st:et,py=st*st-et*et+Gc*le*le*vt*vt,my=2*fy*le*vt,nf=py/my,xg=Math.sqrt(nf*nf+1)-nf,gy=xg<1e-9?-18:Math.log(xg);return gy}function Xn(Mn){return(Math.exp(Mn)-Math.exp(-Mn))/2}function An(Mn){return(Math.exp(Mn)+Math.exp(-Mn))/2}function Ei(Mn){return Xn(Mn)/An(Mn)}var ii=Te(0);function po(Mn){return et*(An(ii)/An(ii+Ht*Mn))}function cy(Mn){return et*(An(ii)*Ei(ii+Ht*Mn)-Xn(ii))/le}function hy(Mn){return 1-Math.pow(1-Mn,1.5)}var uy=Date.now(),_g=(Te(1)-ii)/Ht,dy=h.duration?1e3*h.duration:1e3*_g*.8;function vg(){var Mn=(Date.now()-uy)/dy,Gc=hy(Mn)*_g;Mn<=1?(this._flyToFrame=F(vg,this),this._move(this.unproject(p.add(S.subtract(p).multiplyBy(cy(Gc)/vt)),z),this.getScaleZoom(et/po(Gc),z),{flyTo:!0})):this._move(s,a)._moveEnd(!0)}return this._moveStart(!0,h.noMoveStart),vg.call(this),this},flyToBounds:function(s,a){var h=this._getBoundsCenterZoom(s,a);return this.flyTo(h.center,h.zoom,a)},setMaxBounds:function(s){return s=bt(s),this.listens("moveend",this._panInsideMaxBounds)&&this.off("moveend",this._panInsideMaxBounds),s.isValid()?(this.options.maxBounds=s,this._loaded&&this._panInsideMaxBounds(),this.on("moveend",this._panInsideMaxBounds)):(this.options.maxBounds=null,this)},setMinZoom:function(s){var a=this.options.minZoom;return this.options.minZoom=s,this._loaded&&a!==s&&(this.fire("zoomlevelschange"),this.getZoom()<this.options.minZoom)?this.setZoom(s):this},setMaxZoom:function(s){var a=this.options.maxZoom;return this.options.maxZoom=s,this._loaded&&a!==s&&(this.fire("zoomlevelschange"),this.getZoom()>this.options.maxZoom)?this.setZoom(s):this},panInsideBounds:function(s,a){this._enforcingBounds=!0;var h=this.getCenter(),p=this._limitCenter(h,this._zoom,bt(s));return h.equals(p)||this.panTo(p,a),this._enforcingBounds=!1,this},panInside:function(s,a){a=a||{};var h=j(a.paddingTopLeft||a.padding||[0,0]),p=j(a.paddingBottomRight||a.padding||[0,0]),S=this.project(this.getCenter()),I=this.project(s),z=this.getPixelBounds(),et=ct([z.min.add(h),z.max.subtract(p)]),st=et.getSize();if(!et.contains(I)){this._enforcingBounds=!0;var vt=I.subtract(et.getCenter()),Ht=et.extend(I).getSize().subtract(st);S.x+=vt.x<0?-Ht.x:Ht.x,S.y+=vt.y<0?-Ht.y:Ht.y,this.panTo(this.unproject(S),a),this._enforcingBounds=!1}return this},invalidateSize:function(s){if(!this._loaded)return this;s=e({animate:!1,pan:!0},s===!0?{animate:!0}:s);var a=this.getSize();this._sizeChanged=!0,this._lastCenter=null;var h=this.getSize(),p=a.divideBy(2).round(),S=h.divideBy(2).round(),I=p.subtract(S);return!I.x&&!I.y?this:(s.animate&&s.pan?this.panBy(I):(s.pan&&this._rawPanBy(I),this.fire("move"),s.debounceMoveend?(clearTimeout(this._sizeTimer),this._sizeTimer=setTimeout(r(this.fire,this,"moveend"),200)):this.fire("moveend")),this.fire("resize",{oldSize:a,newSize:h}))},stop:function(){return this.setZoom(this._limitZoom(this._zoom)),this.options.zoomSnap||this.fire("viewreset"),this._stop()},locate:function(s){if(s=this._locateOptions=e({timeout:1e4,watch:!1},s),!("geolocation"in navigator))return this._handleGeolocationError({code:0,message:"Geolocation not supported."}),this;var a=r(this._handleGeolocationResponse,this),h=r(this._handleGeolocationError,this);return s.watch?this._locationWatchId=navigator.geolocation.watchPosition(a,h,s):navigator.geolocation.getCurrentPosition(a,h,s),this},stopLocate:function(){return navigator.geolocation&&navigator.geolocation.clearWatch&&navigator.geolocation.clearWatch(this._locationWatchId),this._locateOptions&&(this._locateOptions.setView=!1),this},_handleGeolocationError:function(s){if(this._container._leaflet_id){var a=s.code,h=s.message||(a===1?"permission denied":a===2?"position unavailable":"timeout");this._locateOptions.setView&&!this._loaded&&this.fitWorld(),this.fire("locationerror",{code:a,message:"Geolocation error: "+h+"."})}},_handleGeolocationResponse:function(s){if(this._container._leaflet_id){var a=s.coords.latitude,h=s.coords.longitude,p=new Bt(a,h),S=p.toBounds(s.coords.accuracy*2),I=this._locateOptions;if(I.setView){var z=this.getBoundsZoom(S);this.setView(p,I.maxZoom?Math.min(z,I.maxZoom):z)}var et={latlng:p,bounds:S,timestamp:s.timestamp};for(var st in s.coords)typeof s.coords[st]=="number"&&(et[st]=s.coords[st]);this.fire("locationfound",et)}},addHandler:function(s,a){if(!a)return this;var h=this[s]=new a(this);return this._handlers.push(h),this.options[s]&&h.enable(),this},remove:function(){if(this._initEvents(!0),this.options.maxBounds&&this.off("moveend",this._panInsideMaxBounds),this._containerId!==this._container._leaflet_id)throw new Error("Map container is being reused by another instance");try{delete this._container._leaflet_id,delete this._containerId}catch{this._container._leaflet_id=void 0,this._containerId=void 0}this._locationWatchId!==void 0&&this.stopLocate(),this._stop(),q(this._mapPane),this._clearControlPos&&this._clearControlPos(),this._resizeRequest&&(D(this._resizeRequest),this._resizeRequest=null),this._clearHandlers(),this._loaded&&this.fire("unload");var s;for(s in this._layers)this._layers[s].remove();for(s in this._panes)q(this._panes[s]);return this._layers=[],this._panes=[],delete this._mapPane,delete this._renderer,this},createPane:function(s,a){var h="leaflet-pane"+(s?" leaflet-"+s.replace("Pane","")+"-pane":""),p=$("div",h,a||this._mapPane);return s&&(this._panes[s]=p),p},getCenter:function(){return this._checkIfLoaded(),this._lastCenter&&!this._moved()?this._lastCenter.clone():this.layerPointToLatLng(this._getCenterLayerPoint())},getZoom:function(){return this._zoom},getBounds:function(){var s=this.getPixelBounds(),a=this.unproject(s.getBottomLeft()),h=this.unproject(s.getTopRight());return new xt(a,h)},getMinZoom:function(){return this.options.minZoom===void 0?this._layersMinZoom||0:this.options.minZoom},getMaxZoom:function(){return this.options.maxZoom===void 0?this._layersMaxZoom===void 0?1/0:this._layersMaxZoom:this.options.maxZoom},getBoundsZoom:function(s,a,h){s=bt(s),h=j(h||[0,0]);var p=this.getZoom()||0,S=this.getMinZoom(),I=this.getMaxZoom(),z=s.getNorthWest(),et=s.getSouthEast(),st=this.getSize().subtract(h),vt=ct(this.project(et,p),this.project(z,p)).getSize(),Ht=ot.any3d?this.options.zoomSnap:1,le=st.x/vt.x,Te=st.y/vt.y,Xn=a?Math.max(le,Te):Math.min(le,Te);return p=this.getScaleZoom(Xn,p),Ht&&(p=Math.round(p/(Ht/100))*(Ht/100),p=a?Math.ceil(p/Ht)*Ht:Math.floor(p/Ht)*Ht),Math.max(S,Math.min(I,p))},getSize:function(){return(!this._size||this._sizeChanged)&&(this._size=new Y(this._container.clientWidth||0,this._container.clientHeight||0),this._sizeChanged=!1),this._size.clone()},getPixelBounds:function(s,a){var h=this._getTopLeftPoint(s,a);return new it(h,h.add(this.getSize()))},getPixelOrigin:function(){return this._checkIfLoaded(),this._pixelOrigin},getPixelWorldBounds:function(s){return this.options.crs.getProjectedBounds(s===void 0?this.getZoom():s)},getPane:function(s){return typeof s=="string"?this._panes[s]:s},getPanes:function(){return this._panes},getContainer:function(){return this._container},getZoomScale:function(s,a){var h=this.options.crs;return a=a===void 0?this._zoom:a,h.scale(s)/h.scale(a)},getScaleZoom:function(s,a){var h=this.options.crs;a=a===void 0?this._zoom:a;var p=h.zoom(s*h.scale(a));return isNaN(p)?1/0:p},project:function(s,a){return a=a===void 0?this._zoom:a,this.options.crs.latLngToPoint(nt(s),a)},unproject:function(s,a){return a=a===void 0?this._zoom:a,this.options.crs.pointToLatLng(j(s),a)},layerPointToLatLng:function(s){var a=j(s).add(this.getPixelOrigin());return this.unproject(a)},latLngToLayerPoint:function(s){var a=this.project(nt(s))._round();return a._subtract(this.getPixelOrigin())},wrapLatLng:function(s){return this.options.crs.wrapLatLng(nt(s))},wrapLatLngBounds:function(s){return this.options.crs.wrapLatLngBounds(bt(s))},distance:function(s,a){return this.options.crs.distance(nt(s),nt(a))},containerPointToLayerPoint:function(s){return j(s).subtract(this._getMapPanePos())},layerPointToContainerPoint:function(s){return j(s).add(this._getMapPanePos())},containerPointToLatLng:function(s){var a=this.containerPointToLayerPoint(j(s));return this.layerPointToLatLng(a)},latLngToContainerPoint:function(s){return this.layerPointToContainerPoint(this.latLngToLayerPoint(nt(s)))},mouseEventToContainerPoint:function(s){return Fm(s,this._container)},mouseEventToLayerPoint:function(s){return this.containerPointToLayerPoint(this.mouseEventToContainerPoint(s))},mouseEventToLatLng:function(s){return this.layerPointToLatLng(this.mouseEventToLayerPoint(s))},_initContainer:function(s){var a=this._container=R(s);if(a){if(a._leaflet_id)throw new Error("Map container is already initialized.")}else throw new Error("Map container not found.");te(a,"scroll",this._onScroll,this),this._containerId=l(a)},_initLayout:function(){var s=this._container;this._fadeAnimated=this.options.fadeAnimation&&ot.any3d,pt(s,"leaflet-container"+(ot.touch?" leaflet-touch":"")+(ot.retina?" leaflet-retina":"")+(ot.ielt9?" leaflet-oldie":"")+(ot.safari?" leaflet-safari":"")+(this._fadeAnimated?" leaflet-fade-anim":""));var a=V(s,"position");a!=="absolute"&&a!=="relative"&&a!=="fixed"&&a!=="sticky"&&(s.style.position="relative"),this._initPanes(),this._initControlPos&&this._initControlPos()},_initPanes:function(){var s=this._panes={};this._paneRenderers={},this._mapPane=this.createPane("mapPane",this._container),he(this._mapPane,new Y(0,0)),this.createPane("tilePane"),this.createPane("overlayPane"),this.createPane("shadowPane"),this.createPane("markerPane"),this.createPane("tooltipPane"),this.createPane("popupPane"),this.options.markerZoomAnimation||(pt(s.markerPane,"leaflet-zoom-hide"),pt(s.shadowPane,"leaflet-zoom-hide"))},_resetView:function(s,a,h){he(this._mapPane,new Y(0,0));var p=!this._loaded;this._loaded=!0,a=this._limitZoom(a),this.fire("viewprereset");var S=this._zoom!==a;this._moveStart(S,h)._move(s,a)._moveEnd(S),this.fire("viewreset"),p&&this.fire("load")},_moveStart:function(s,a){return s&&this.fire("zoomstart"),a||this.fire("movestart"),this},_move:function(s,a,h,p){a===void 0&&(a=this._zoom);var S=this._zoom!==a;return this._zoom=a,this._lastCenter=s,this._pixelOrigin=this._getNewPixelOrigin(s),p?h&&h.pinch&&this.fire("zoom",h):((S||h&&h.pinch)&&this.fire("zoom",h),this.fire("move",h)),this},_moveEnd:function(s){return s&&this.fire("zoomend"),this.fire("moveend")},_stop:function(){return D(this._flyToFrame),this._panAnim&&this._panAnim.stop(),this},_rawPanBy:function(s){he(this._mapPane,this._getMapPanePos().subtract(s))},_getZoomSpan:function(){return this.getMaxZoom()-this.getMinZoom()},_panInsideMaxBounds:function(){this._enforcingBounds||this.panInsideBounds(this.options.maxBounds)},_checkIfLoaded:function(){if(!this._loaded)throw new Error("Set map center and zoom first.")},_initEvents:function(s){this._targets={},this._targets[l(this._container)]=this;var a=s?Ye:te;a(this._container,"click dblclick mousedown mouseup mouseover mouseout mousemove contextmenu keypress keydown keyup",this._handleDOMEvent,this),this.options.trackResize&&a(window,"resize",this._onResize,this),ot.any3d&&this.options.transform3DLimit&&(s?this.off:this.on).call(this,"moveend",this._onMoveEnd)},_onResize:function(){D(this._resizeRequest),this._resizeRequest=F(function(){this.invalidateSize({debounceMoveend:!0})},this)},_onScroll:function(){this._container.scrollTop=0,this._container.scrollLeft=0},_onMoveEnd:function(){var s=this._getMapPanePos();Math.max(Math.abs(s.x),Math.abs(s.y))>=this.options.transform3DLimit&&this._resetView(this.getCenter(),this.getZoom())},_findEventTargets:function(s,a){for(var h=[],p,S=a==="mouseout"||a==="mouseover",I=s.target||s.srcElement,z=!1;I;){if(p=this._targets[l(I)],p&&(a==="click"||a==="preclick")&&this._draggableMoved(p)){z=!0;break}if(p&&p.listens(a,!0)&&(S&&!Xd(I,s)||(h.push(p),S))||I===this._container)break;I=I.parentNode}return!h.length&&!z&&!S&&this.listens(a,!0)&&(h=[this]),h},_isClickDisabled:function(s){for(;s&&s!==this._container;){if(s._leaflet_disable_click)return!0;s=s.parentNode}},_handleDOMEvent:function(s){var a=s.target||s.srcElement;if(!(!this._loaded||a._leaflet_disable_events||s.type==="click"&&this._isClickDisabled(a))){var h=s.type;h==="mousedown"&&Ce(a),this._fireDOMEvent(s,h)}},_mouseEvents:["click","dblclick","mouseover","mouseout","contextmenu"],_fireDOMEvent:function(s,a,h){if(s.type==="click"){var p=e({},s);p.type="preclick",this._fireDOMEvent(p,p.type,h)}var S=this._findEventTargets(s,a);if(h){for(var I=[],z=0;z<h.length;z++)h[z].listens(a,!0)&&I.push(h[z]);S=I.concat(S)}if(S.length){a==="contextmenu"&&Ln(s);var et=S[0],st={originalEvent:s};if(s.type!=="keypress"&&s.type!=="keydown"&&s.type!=="keyup"){var vt=et.getLatLng&&(!et._radius||et._radius<=10);st.containerPoint=vt?this.latLngToContainerPoint(et.getLatLng()):this.mouseEventToContainerPoint(s),st.layerPoint=this.containerPointToLayerPoint(st.containerPoint),st.latlng=vt?et.getLatLng():this.layerPointToLatLng(st.layerPoint)}for(z=0;z<S.length;z++)if(S[z].fire(a,st,!0),st.originalEvent._stopped||S[z].options.bubblingMouseEvents===!1&&b(this._mouseEvents,a)!==-1)return}},_draggableMoved:function(s){return s=s.dragging&&s.dragging.enabled()?s:this,s.dragging&&s.dragging.moved()||this.boxZoom&&this.boxZoom.moved()},_clearHandlers:function(){for(var s=0,a=this._handlers.length;s<a;s++)this._handlers[s].disable()},whenReady:function(s,a){return this._loaded?s.call(a||this,{target:this}):this.on("load",s,a),this},_getMapPanePos:function(){return nn(this._mapPane)||new Y(0,0)},_moved:function(){var s=this._getMapPanePos();return s&&!s.equals([0,0])},_getTopLeftPoint:function(s,a){var h=s&&a!==void 0?this._getNewPixelOrigin(s,a):this.getPixelOrigin();return h.subtract(this._getMapPanePos())},_getNewPixelOrigin:function(s,a){var h=this.getSize()._divideBy(2);return this.project(s,a)._subtract(h)._add(this._getMapPanePos())._round()},_latLngToNewLayerPoint:function(s,a,h){var p=this._getNewPixelOrigin(h,a);return this.project(s,a)._subtract(p)},_latLngBoundsToNewLayerBounds:function(s,a,h){var p=this._getNewPixelOrigin(h,a);return ct([this.project(s.getSouthWest(),a)._subtract(p),this.project(s.getNorthWest(),a)._subtract(p),this.project(s.getSouthEast(),a)._subtract(p),this.project(s.getNorthEast(),a)._subtract(p)])},_getCenterLayerPoint:function(){return this.containerPointToLayerPoint(this.getSize()._divideBy(2))},_getCenterOffset:function(s){return this.latLngToLayerPoint(s).subtract(this._getCenterLayerPoint())},_limitCenter:function(s,a,h){if(!h)return s;var p=this.project(s,a),S=this.getSize().divideBy(2),I=new it(p.subtract(S),p.add(S)),z=this._getBoundsOffset(I,h,a);return Math.abs(z.x)<=1&&Math.abs(z.y)<=1?s:this.unproject(p.add(z),a)},_limitOffset:function(s,a){if(!a)return s;var h=this.getPixelBounds(),p=new it(h.min.add(s),h.max.add(s));return s.add(this._getBoundsOffset(p,a))},_getBoundsOffset:function(s,a,h){var p=ct(this.project(a.getNorthEast(),h),this.project(a.getSouthWest(),h)),S=p.min.subtract(s.min),I=p.max.subtract(s.max),z=this._rebound(S.x,-I.x),et=this._rebound(S.y,-I.y);return new Y(z,et)},_rebound:function(s,a){return s+a>0?Math.round(s-a)/2:Math.max(0,Math.ceil(s))-Math.max(0,Math.floor(a))},_limitZoom:function(s){var a=this.getMinZoom(),h=this.getMaxZoom(),p=ot.any3d?this.options.zoomSnap:1;return p&&(s=Math.round(s/p)*p),Math.max(a,Math.min(h,s))},_onPanTransitionStep:function(){this.fire("move")},_onPanTransitionEnd:function(){Ut(this._mapPane,"leaflet-pan-anim"),this.fire("moveend")},_tryAnimatedPan:function(s,a){var h=this._getCenterOffset(s)._trunc();return(a&&a.animate)!==!0&&!this.getSize().contains(h)?!1:(this.panBy(h,a),!0)},_createAnimProxy:function(){var s=this._proxy=$("div","leaflet-proxy leaflet-zoom-animated");this._panes.mapPane.appendChild(s),this.on("zoomanim",function(a){var h=La,p=this._proxy.style[h];Oe(this._proxy,this.project(a.center,a.zoom),this.getZoomScale(a.zoom,1)),p===this._proxy.style[h]&&this._animatingZoom&&this._onZoomTransitionEnd()},this),this.on("load moveend",this._animMoveEnd,this),this._on("unload",this._destroyAnimProxy,this)},_destroyAnimProxy:function(){q(this._proxy),this.off("load moveend",this._animMoveEnd,this),delete this._proxy},_animMoveEnd:function(){var s=this.getCenter(),a=this.getZoom();Oe(this._proxy,this.project(s,a),this.getZoomScale(a,1))},_catchTransitionEnd:function(s){this._animatingZoom&&s.propertyName.indexOf("transform")>=0&&this._onZoomTransitionEnd()},_nothingToAnimate:function(){return!this._container.getElementsByClassName("leaflet-zoom-animated").length},_tryAnimatedZoom:function(s,a,h){if(this._animatingZoom)return!0;if(h=h||{},!this._zoomAnimated||h.animate===!1||this._nothingToAnimate()||Math.abs(a-this._zoom)>this.options.zoomAnimationThreshold)return!1;var p=this.getZoomScale(a),S=this._getCenterOffset(s)._divideBy(1-1/p);return h.animate!==!0&&!this.getSize().contains(S)?!1:(F(function(){this._moveStart(!0,h.noMoveStart||!1)._animateZoom(s,a,!0)},this),!0)},_animateZoom:function(s,a,h,p){this._mapPane&&(h&&(this._animatingZoom=!0,this._animateToCenter=s,this._animateToZoom=a,pt(this._mapPane,"leaflet-zoom-anim")),this.fire("zoomanim",{center:s,zoom:a,noUpdate:p}),this._tempFireZoomEvent||(this._tempFireZoomEvent=this._zoom!==this._animateToZoom),this._move(this._animateToCenter,this._animateToZoom,void 0,!0),setTimeout(r(this._onZoomTransitionEnd,this),250))},_onZoomTransitionEnd:function(){this._animatingZoom&&(this._mapPane&&Ut(this._mapPane,"leaflet-zoom-anim"),this._animatingZoom=!1,this._move(this._animateToCenter,this._animateToZoom,void 0,!0),this._tempFireZoomEvent&&this.fire("zoom"),delete this._tempFireZoomEvent,this.fire("move"),this._moveEnd(!0))}});function Ex(s,a){return new Ue(s,a)}var Di=G.extend({options:{position:"topright"},initialize:function(s){_(this,s)},getPosition:function(){return this.options.position},setPosition:function(s){var a=this._map;return a&&a.removeControl(this),this.options.position=s,a&&a.addControl(this),this},getContainer:function(){return this._container},addTo:function(s){this.remove(),this._map=s;var a=this._container=this.onAdd(s),h=this.getPosition(),p=s._controlCorners[h];return pt(a,"leaflet-control"),h.indexOf("bottom")!==-1?p.insertBefore(a,p.firstChild):p.appendChild(a),this._map.on("unload",this.remove,this),this},remove:function(){return this._map?(q(this._container),this.onRemove&&this.onRemove(this._map),this._map.off("unload",this.remove,this),this._map=null,this):this},_refocusOnMap:function(s){this._map&&s&&s.screenX>0&&s.screenY>0&&this._map.getContainer().focus()}}),Oa=function(s){return new Di(s)};Ue.include({addControl:function(s){return s.addTo(this),this},removeControl:function(s){return s.remove(),this},_initControlPos:function(){var s=this._controlCorners={},a="leaflet-",h=this._controlContainer=$("div",a+"control-container",this._container);function p(S,I){var z=a+S+" "+a+I;s[S+I]=$("div",z,h)}p("top","left"),p("top","right"),p("bottom","left"),p("bottom","right")},_clearControlPos:function(){for(var s in this._controlCorners)q(this._controlCorners[s]);q(this._controlContainer),delete this._controlCorners,delete this._controlContainer}});var km=Di.extend({options:{collapsed:!0,position:"topright",autoZIndex:!0,hideSingleBase:!1,sortLayers:!1,sortFunction:function(s,a,h,p){return h<p?-1:p<h?1:0}},initialize:function(s,a,h){_(this,h),this._layerControlInputs=[],this._layers=[],this._lastZIndex=0,this._handlingClick=!1,this._preventClick=!1;for(var p in s)this._addLayer(s[p],p);for(p in a)this._addLayer(a[p],p,!0)},onAdd:function(s){this._initLayout(),this._update(),this._map=s,s.on("zoomend",this._checkDisabledLayers,this);for(var a=0;a<this._layers.length;a++)this._layers[a].layer.on("add remove",this._onLayerChange,this);return this._container},addTo:function(s){return Di.prototype.addTo.call(this,s),this._expandIfNotCollapsed()},onRemove:function(){this._map.off("zoomend",this._checkDisabledLayers,this);for(var s=0;s<this._layers.length;s++)this._layers[s].layer.off("add remove",this._onLayerChange,this)},addBaseLayer:function(s,a){return this._addLayer(s,a),this._map?this._update():this},addOverlay:function(s,a){return this._addLayer(s,a,!0),this._map?this._update():this},removeLayer:function(s){s.off("add remove",this._onLayerChange,this);var a=this._getLayer(l(s));return a&&this._layers.splice(this._layers.indexOf(a),1),this._map?this._update():this},expand:function(){pt(this._container,"leaflet-control-layers-expanded"),this._section.style.height=null;var s=this._map.getSize().y-(this._container.offsetTop+50);return s<this._section.clientHeight?(pt(this._section,"leaflet-control-layers-scrollbar"),this._section.style.height=s+"px"):Ut(this._section,"leaflet-control-layers-scrollbar"),this._checkDisabledLayers(),this},collapse:function(){return Ut(this._container,"leaflet-control-layers-expanded"),this},_initLayout:function(){var s="leaflet-control-layers",a=this._container=$("div",s),h=this.options.collapsed;a.setAttribute("aria-haspopup",!0),Da(a),Wd(a);var p=this._section=$("section",s+"-list");h&&(this._map.on("click",this.collapse,this),te(a,{mouseenter:this._expandSafely,mouseleave:this.collapse},this));var S=this._layersLink=$("a",s+"-toggle",a);S.href="#",S.title="Layers",S.setAttribute("role","button"),te(S,{keydown:function(I){I.keyCode===13&&this._expandSafely()},click:function(I){Ln(I),this._expandSafely()}},this),h||this.expand(),this._baseLayersList=$("div",s+"-base",p),this._separator=$("div",s+"-separator",p),this._overlaysList=$("div",s+"-overlays",p),a.appendChild(p)},_getLayer:function(s){for(var a=0;a<this._layers.length;a++)if(this._layers[a]&&l(this._layers[a].layer)===s)return this._layers[a]},_addLayer:function(s,a,h){this._map&&s.on("add remove",this._onLayerChange,this),this._layers.push({layer:s,name:a,overlay:h}),this.options.sortLayers&&this._layers.sort(r(function(p,S){return this.options.sortFunction(p.layer,S.layer,p.name,S.name)},this)),this.options.autoZIndex&&s.setZIndex&&(this._lastZIndex++,s.setZIndex(this._lastZIndex)),this._expandIfNotCollapsed()},_update:function(){if(!this._container)return this;tt(this._baseLayersList),tt(this._overlaysList),this._layerControlInputs=[];var s,a,h,p,S=0;for(h=0;h<this._layers.length;h++)p=this._layers[h],this._addItem(p),a=a||p.overlay,s=s||!p.overlay,S+=p.overlay?0:1;return this.options.hideSingleBase&&(s=s&&S>1,this._baseLayersList.style.display=s?"":"none"),this._separator.style.display=a&&s?"":"none",this},_onLayerChange:function(s){this._handlingClick||this._update();var a=this._getLayer(l(s.target)),h=a.overlay?s.type==="add"?"overlayadd":"overlayremove":s.type==="add"?"baselayerchange":null;h&&this._map.fire(h,a)},_createRadioElement:function(s,a){var h='<input type="radio" class="leaflet-control-layers-selector" name="'+s+'"'+(a?' checked="checked"':"")+"/>",p=document.createElement("div");return p.innerHTML=h,p.firstChild},_addItem:function(s){var a=document.createElement("label"),h=this._map.hasLayer(s.layer),p;s.overlay?(p=document.createElement("input"),p.type="checkbox",p.className="leaflet-control-layers-selector",p.defaultChecked=h):p=this._createRadioElement("leaflet-base-layers_"+l(this),h),this._layerControlInputs.push(p),p.layerId=l(s.layer),te(p,"click",this._onInputClick,this);var S=document.createElement("span");S.innerHTML=" "+s.name;var I=document.createElement("span");a.appendChild(I),I.appendChild(p),I.appendChild(S);var z=s.overlay?this._overlaysList:this._baseLayersList;return z.appendChild(a),this._checkDisabledLayers(),a},_onInputClick:function(){if(!this._preventClick){var s=this._layerControlInputs,a,h,p=[],S=[];this._handlingClick=!0;for(var I=s.length-1;I>=0;I--)a=s[I],h=this._getLayer(a.layerId).layer,a.checked?p.push(h):a.checked||S.push(h);for(I=0;I<S.length;I++)this._map.hasLayer(S[I])&&this._map.removeLayer(S[I]);for(I=0;I<p.length;I++)this._map.hasLayer(p[I])||this._map.addLayer(p[I]);this._handlingClick=!1,this._refocusOnMap()}},_checkDisabledLayers:function(){for(var s=this._layerControlInputs,a,h,p=this._map.getZoom(),S=s.length-1;S>=0;S--)a=s[S],h=this._getLayer(a.layerId).layer,a.disabled=h.options.minZoom!==void 0&&p<h.options.minZoom||h.options.maxZoom!==void 0&&p>h.options.maxZoom},_expandIfNotCollapsed:function(){return this._map&&!this.options.collapsed&&this.expand(),this},_expandSafely:function(){var s=this._section;this._preventClick=!0,te(s,"click",Ln),this.expand();var a=this;setTimeout(function(){Ye(s,"click",Ln),a._preventClick=!1})}}),Ax=function(s,a,h){return new km(s,a,h)},Zd=Di.extend({options:{position:"topleft",zoomInText:'<span aria-hidden="true">+</span>',zoomInTitle:"Zoom in",zoomOutText:'<span aria-hidden="true">&#x2212;</span>',zoomOutTitle:"Zoom out"},onAdd:function(s){var a="leaflet-control-zoom",h=$("div",a+" leaflet-bar"),p=this.options;return this._zoomInButton=this._createButton(p.zoomInText,p.zoomInTitle,a+"-in",h,this._zoomIn),this._zoomOutButton=this._createButton(p.zoomOutText,p.zoomOutTitle,a+"-out",h,this._zoomOut),this._updateDisabled(),s.on("zoomend zoomlevelschange",this._updateDisabled,this),h},onRemove:function(s){s.off("zoomend zoomlevelschange",this._updateDisabled,this)},disable:function(){return this._disabled=!0,this._updateDisabled(),this},enable:function(){return this._disabled=!1,this._updateDisabled(),this},_zoomIn:function(s){!this._disabled&&this._map._zoom<this._map.getMaxZoom()&&this._map.zoomIn(this._map.options.zoomDelta*(s.shiftKey?3:1))},_zoomOut:function(s){!this._disabled&&this._map._zoom>this._map.getMinZoom()&&this._map.zoomOut(this._map.options.zoomDelta*(s.shiftKey?3:1))},_createButton:function(s,a,h,p,S){var I=$("a",h,p);return I.innerHTML=s,I.href="#",I.title=a,I.setAttribute("role","button"),I.setAttribute("aria-label",a),Da(I),te(I,"click",Rr),te(I,"click",S,this),te(I,"click",this._refocusOnMap,this),I},_updateDisabled:function(){var s=this._map,a="leaflet-disabled";Ut(this._zoomInButton,a),Ut(this._zoomOutButton,a),this._zoomInButton.setAttribute("aria-disabled","false"),this._zoomOutButton.setAttribute("aria-disabled","false"),(this._disabled||s._zoom===s.getMinZoom())&&(pt(this._zoomOutButton,a),this._zoomOutButton.setAttribute("aria-disabled","true")),(this._disabled||s._zoom===s.getMaxZoom())&&(pt(this._zoomInButton,a),this._zoomInButton.setAttribute("aria-disabled","true"))}});Ue.mergeOptions({zoomControl:!0}),Ue.addInitHook(function(){this.options.zoomControl&&(this.zoomControl=new Zd,this.addControl(this.zoomControl))});var Cx=function(s){return new Zd(s)},Gm=Di.extend({options:{position:"bottomleft",maxWidth:100,metric:!0,imperial:!0},onAdd:function(s){var a="leaflet-control-scale",h=$("div",a),p=this.options;return this._addScales(p,a+"-line",h),s.on(p.updateWhenIdle?"moveend":"move",this._update,this),s.whenReady(this._update,this),h},onRemove:function(s){s.off(this.options.updateWhenIdle?"moveend":"move",this._update,this)},_addScales:function(s,a,h){s.metric&&(this._mScale=$("div",a,h)),s.imperial&&(this._iScale=$("div",a,h))},_update:function(){var s=this._map,a=s.getSize().y/2,h=s.distance(s.containerPointToLatLng([0,a]),s.containerPointToLatLng([this.options.maxWidth,a]));this._updateScales(h)},_updateScales:function(s){this.options.metric&&s&&this._updateMetric(s),this.options.imperial&&s&&this._updateImperial(s)},_updateMetric:function(s){var a=this._getRoundNum(s),h=a<1e3?a+" m":a/1e3+" km";this._updateScale(this._mScale,h,a/s)},_updateImperial:function(s){var a=s*3.2808399,h,p,S;a>5280?(h=a/5280,p=this._getRoundNum(h),this._updateScale(this._iScale,p+" mi",p/h)):(S=this._getRoundNum(a),this._updateScale(this._iScale,S+" ft",S/a))},_updateScale:function(s,a,h){s.style.width=Math.round(this.options.maxWidth*h)+"px",s.innerHTML=a},_getRoundNum:function(s){var a=Math.pow(10,(Math.floor(s)+"").length-1),h=s/a;return h=h>=10?10:h>=5?5:h>=3?3:h>=2?2:1,a*h}}),Px=function(s){return new Gm(s)},Rx='<svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="12" height="8" viewBox="0 0 12 8" class="leaflet-attribution-flag"><path fill="#4C7BE1" d="M0 0h12v4H0z"/><path fill="#FFD500" d="M0 4h12v3H0z"/><path fill="#E0BC00" d="M0 7h12v1H0z"/></svg>',qd=Di.extend({options:{position:"bottomright",prefix:'<a href="https://leafletjs.com" title="A JavaScript library for interactive maps">'+(ot.inlineSvg?Rx+" ":"")+"Leaflet</a>"},initialize:function(s){_(this,s),this._attributions={}},onAdd:function(s){s.attributionControl=this,this._container=$("div","leaflet-control-attribution"),Da(this._container);for(var a in s._layers)s._layers[a].getAttribution&&this.addAttribution(s._layers[a].getAttribution());return this._update(),s.on("layeradd",this._addAttribution,this),this._container},onRemove:function(s){s.off("layeradd",this._addAttribution,this)},_addAttribution:function(s){s.layer.getAttribution&&(this.addAttribution(s.layer.getAttribution()),s.layer.once("remove",function(){this.removeAttribution(s.layer.getAttribution())},this))},setPrefix:function(s){return this.options.prefix=s,this._update(),this},addAttribution:function(s){return s?(this._attributions[s]||(this._attributions[s]=0),this._attributions[s]++,this._update(),this):this},removeAttribution:function(s){return s?(this._attributions[s]&&(this._attributions[s]--,this._update()),this):this},_update:function(){if(this._map){var s=[];for(var a in this._attributions)this._attributions[a]&&s.push(a);var h=[];this.options.prefix&&h.push(this.options.prefix),s.length&&h.push(s.join(", ")),this._container.innerHTML=h.join(' <span aria-hidden="true">|</span> ')}}});Ue.mergeOptions({attributionControl:!0}),Ue.addInitHook(function(){this.options.attributionControl&&new qd().addTo(this)});var Ix=function(s){return new qd(s)};Di.Layers=km,Di.Zoom=Zd,Di.Scale=Gm,Di.Attribution=qd,Oa.layers=Ax,Oa.zoom=Cx,Oa.scale=Px,Oa.attribution=Ix;var $i=G.extend({initialize:function(s){this._map=s},enable:function(){return this._enabled?this:(this._enabled=!0,this.addHooks(),this)},disable:function(){return this._enabled?(this._enabled=!1,this.removeHooks(),this):this},enabled:function(){return!!this._enabled}});$i.addTo=function(s,a){return s.addHandler(a,this),this};var Lx={Events:Z},Vm=ot.touch?"touchstart mousedown":"mousedown",Js=J.extend({options:{clickTolerance:3},initialize:function(s,a,h,p){_(this,p),this._element=s,this._dragStartTarget=a||s,this._preventOutline=h},enable:function(){this._enabled||(te(this._dragStartTarget,Vm,this._onDown,this),this._enabled=!0)},disable:function(){this._enabled&&(Js._dragging===this&&this.finishDrag(!0),Ye(this._dragStartTarget,Vm,this._onDown,this),this._enabled=!1,this._moved=!1)},_onDown:function(s){if(this._enabled&&(this._moved=!1,!Rt(this._element,"leaflet-zoom-anim"))){if(s.touches&&s.touches.length!==1){Js._dragging===this&&this.finishDrag();return}if(!(Js._dragging||s.shiftKey||s.which!==1&&s.button!==1&&!s.touches)&&(Js._dragging=this,this._preventOutline&&Ce(this._element),yn(),Wt(),!this._moving)){this.fire("down");var a=s.touches?s.touches[0]:s,h=ni(this._element);this._startPoint=new Y(a.clientX,a.clientY),this._startPos=nn(this._element),this._parentScale=Ge(h);var p=s.type==="mousedown";te(document,p?"mousemove":"touchmove",this._onMove,this),te(document,p?"mouseup":"touchend touchcancel",this._onUp,this)}}},_onMove:function(s){if(this._enabled){if(s.touches&&s.touches.length>1){this._moved=!0;return}var a=s.touches&&s.touches.length===1?s.touches[0]:s,h=new Y(a.clientX,a.clientY)._subtract(this._startPoint);!h.x&&!h.y||Math.abs(h.x)+Math.abs(h.y)<this.options.clickTolerance||(h.x/=this._parentScale.x,h.y/=this._parentScale.y,Ln(s),this._moved||(this.fire("dragstart"),this._moved=!0,pt(document.body,"leaflet-dragging"),this._lastTarget=s.target||s.srcElement,window.SVGElementInstance&&this._lastTarget instanceof window.SVGElementInstance&&(this._lastTarget=this._lastTarget.correspondingUseElement),pt(this._lastTarget,"leaflet-drag-target")),this._newPos=this._startPos.add(h),this._moving=!0,this._lastEvent=s,this._updatePosition())}},_updatePosition:function(){var s={originalEvent:this._lastEvent};this.fire("predrag",s),he(this._element,this._newPos),this.fire("drag",s)},_onUp:function(){this._enabled&&this.finishDrag()},finishDrag:function(s){Ut(document.body,"leaflet-dragging"),this._lastTarget&&(Ut(this._lastTarget,"leaflet-drag-target"),this._lastTarget=null),Ye(document,"mousemove touchmove",this._onMove,this),Ye(document,"mouseup touchend touchcancel",this._onUp,this),$s(),pn();var a=this._moved&&this._moving;this._moving=!1,Js._dragging=!1,a&&this.fire("dragend",{noInertia:s,distance:this._newPos.distanceTo(this._startPos)})}});function Hm(s,a,h){var p,S=[1,4,2,8],I,z,et,st,vt,Ht,le,Te;for(I=0,Ht=s.length;I<Ht;I++)s[I]._code=Ir(s[I],a);for(et=0;et<4;et++){for(le=S[et],p=[],I=0,Ht=s.length,z=Ht-1;I<Ht;z=I++)st=s[I],vt=s[z],st._code&le?vt._code&le||(Te=Rc(vt,st,le,a,h),Te._code=Ir(Te,a),p.push(Te)):(vt._code&le&&(Te=Rc(vt,st,le,a,h),Te._code=Ir(Te,a),p.push(Te)),p.push(st));s=p}return s}function Wm(s,a){var h,p,S,I,z,et,st,vt,Ht;if(!s||s.length===0)throw new Error("latlngs not passed");Ti(s)||(console.warn("latlngs are not flat! Only the first ring will be used"),s=s[0]);var le=nt([0,0]),Te=bt(s),Xn=Te.getNorthWest().distanceTo(Te.getSouthWest())*Te.getNorthEast().distanceTo(Te.getNorthWest());Xn<1700&&(le=Yd(s));var An=s.length,Ei=[];for(h=0;h<An;h++){var ii=nt(s[h]);Ei.push(a.project(nt([ii.lat-le.lat,ii.lng-le.lng])))}for(et=st=vt=0,h=0,p=An-1;h<An;p=h++)S=Ei[h],I=Ei[p],z=S.y*I.x-I.y*S.x,st+=(S.x+I.x)*z,vt+=(S.y+I.y)*z,et+=z*3;et===0?Ht=Ei[0]:Ht=[st/et,vt/et];var po=a.unproject(j(Ht));return nt([po.lat+le.lat,po.lng+le.lng])}function Yd(s){for(var a=0,h=0,p=0,S=0;S<s.length;S++){var I=nt(s[S]);a+=I.lat,h+=I.lng,p++}return nt([a/p,h/p])}var Nx={__proto__:null,clipPolygon:Hm,polygonCenter:Wm,centroid:Yd};function Xm(s,a){if(!a||!s.length)return s.slice();var h=a*a;return s=Ux(s,h),s=Ox(s,h),s}function Zm(s,a,h){return Math.sqrt(Ua(s,a,h,!0))}function Dx(s,a,h){return Ua(s,a,h)}function Ox(s,a){var h=s.length,p=typeof Uint8Array<"u"?Uint8Array:Array,S=new p(h);S[0]=S[h-1]=1,$d(s,S,a,0,h-1);var I,z=[];for(I=0;I<h;I++)S[I]&&z.push(s[I]);return z}function $d(s,a,h,p,S){var I=0,z,et,st;for(et=p+1;et<=S-1;et++)st=Ua(s[et],s[p],s[S],!0),st>I&&(z=et,I=st);I>h&&(a[z]=1,$d(s,a,h,p,z),$d(s,a,h,z,S))}function Ux(s,a){for(var h=[s[0]],p=1,S=0,I=s.length;p<I;p++)Fx(s[p],s[S])>a&&(h.push(s[p]),S=p);return S<I-1&&h.push(s[I-1]),h}var qm;function Ym(s,a,h,p,S){var I=p?qm:Ir(s,h),z=Ir(a,h),et,st,vt;for(qm=z;;){if(!(I|z))return[s,a];if(I&z)return!1;et=I||z,st=Rc(s,a,et,h,S),vt=Ir(st,h),et===I?(s=st,I=vt):(a=st,z=vt)}}function Rc(s,a,h,p,S){var I=a.x-s.x,z=a.y-s.y,et=p.min,st=p.max,vt,Ht;return h&8?(vt=s.x+I*(st.y-s.y)/z,Ht=st.y):h&4?(vt=s.x+I*(et.y-s.y)/z,Ht=et.y):h&2?(vt=st.x,Ht=s.y+z*(st.x-s.x)/I):h&1&&(vt=et.x,Ht=s.y+z*(et.x-s.x)/I),new Y(vt,Ht,S)}function Ir(s,a){var h=0;return s.x<a.min.x?h|=1:s.x>a.max.x&&(h|=2),s.y<a.min.y?h|=4:s.y>a.max.y&&(h|=8),h}function Fx(s,a){var h=a.x-s.x,p=a.y-s.y;return h*h+p*p}function Ua(s,a,h,p){var S=a.x,I=a.y,z=h.x-S,et=h.y-I,st=z*z+et*et,vt;return st>0&&(vt=((s.x-S)*z+(s.y-I)*et)/st,vt>1?(S=h.x,I=h.y):vt>0&&(S+=z*vt,I+=et*vt)),z=s.x-S,et=s.y-I,p?z*z+et*et:new Y(S,I)}function Ti(s){return!y(s[0])||typeof s[0][0]!="object"&&typeof s[0][0]<"u"}function $m(s){return console.warn("Deprecated use of _flat, please use L.LineUtil.isFlat instead."),Ti(s)}function Jm(s,a){var h,p,S,I,z,et,st,vt;if(!s||s.length===0)throw new Error("latlngs not passed");Ti(s)||(console.warn("latlngs are not flat! Only the first ring will be used"),s=s[0]);var Ht=nt([0,0]),le=bt(s),Te=le.getNorthWest().distanceTo(le.getSouthWest())*le.getNorthEast().distanceTo(le.getNorthWest());Te<1700&&(Ht=Yd(s));var Xn=s.length,An=[];for(h=0;h<Xn;h++){var Ei=nt(s[h]);An.push(a.project(nt([Ei.lat-Ht.lat,Ei.lng-Ht.lng])))}for(h=0,p=0;h<Xn-1;h++)p+=An[h].distanceTo(An[h+1])/2;if(p===0)vt=An[0];else for(h=0,I=0;h<Xn-1;h++)if(z=An[h],et=An[h+1],S=z.distanceTo(et),I+=S,I>p){st=(I-p)/S,vt=[et.x-st*(et.x-z.x),et.y-st*(et.y-z.y)];break}var ii=a.unproject(j(vt));return nt([ii.lat+Ht.lat,ii.lng+Ht.lng])}var Bx={__proto__:null,simplify:Xm,pointToSegmentDistance:Zm,closestPointOnSegment:Dx,clipSegment:Ym,_getEdgeIntersection:Rc,_getBitCode:Ir,_sqClosestPointOnSegment:Ua,isFlat:Ti,_flat:$m,polylineCenter:Jm},Jd={project:function(s){return new Y(s.lng,s.lat)},unproject:function(s){return new Bt(s.y,s.x)},bounds:new it([-180,-90],[180,90])},Kd={R:6378137,R_MINOR:6356752314245179e-9,bounds:new it([-2003750834279e-5,-1549657073972e-5],[2003750834279e-5,1876465623138e-5]),project:function(s){var a=Math.PI/180,h=this.R,p=s.lat*a,S=this.R_MINOR/h,I=Math.sqrt(1-S*S),z=I*Math.sin(p),et=Math.tan(Math.PI/4-p/2)/Math.pow((1-z)/(1+z),I/2);return p=-h*Math.log(Math.max(et,1e-10)),new Y(s.lng*a*h,p)},unproject:function(s){for(var a=180/Math.PI,h=this.R,p=this.R_MINOR/h,S=Math.sqrt(1-p*p),I=Math.exp(-s.y/h),z=Math.PI/2-2*Math.atan(I),et=0,st=.1,vt;et<15&&Math.abs(st)>1e-7;et++)vt=S*Math.sin(z),vt=Math.pow((1-vt)/(1+vt),S/2),st=Math.PI/2-2*Math.atan(I*vt)-z,z+=st;return new Bt(z*a,s.x*a/h)}},zx={__proto__:null,LonLat:Jd,Mercator:Kd,SphericalMercator:Dt},kx=e({},zt,{code:"EPSG:3395",projection:Kd,transformation:(function(){var s=.5/(Math.PI*Kd.R);return ze(s,.5,-s,.5)})()}),Km=e({},zt,{code:"EPSG:4326",projection:Jd,transformation:ze(1/180,1,-1/180,.5)}),Gx=e({},Tt,{projection:Jd,transformation:ze(1,0,-1,0),scale:function(s){return Math.pow(2,s)},zoom:function(s){return Math.log(s)/Math.LN2},distance:function(s,a){var h=a.lng-s.lng,p=a.lat-s.lat;return Math.sqrt(h*h+p*p)},infinite:!0});Tt.Earth=zt,Tt.EPSG3395=kx,Tt.EPSG3857=jt,Tt.EPSG900913=ge,Tt.EPSG4326=Km,Tt.Simple=Gx;var Oi=J.extend({options:{pane:"overlayPane",attribution:null,bubblingMouseEvents:!0},addTo:function(s){return s.addLayer(this),this},remove:function(){return this.removeFrom(this._map||this._mapToAdd)},removeFrom:function(s){return s&&s.removeLayer(this),this},getPane:function(s){return this._map.getPane(s?this.options[s]||s:this.options.pane)},addInteractiveTarget:function(s){return this._map._targets[l(s)]=this,this},removeInteractiveTarget:function(s){return delete this._map._targets[l(s)],this},getAttribution:function(){return this.options.attribution},_layerAdd:function(s){var a=s.target;if(a.hasLayer(this)){if(this._map=a,this._zoomAnimated=a._zoomAnimated,this.getEvents){var h=this.getEvents();a.on(h,this),this.once("remove",function(){a.off(h,this)},this)}this.onAdd(a),this.fire("add"),a.fire("layeradd",{layer:this})}}});Ue.include({addLayer:function(s){if(!s._layerAdd)throw new Error("The provided object is not a Layer.");var a=l(s);return this._layers[a]?this:(this._layers[a]=s,s._mapToAdd=this,s.beforeAdd&&s.beforeAdd(this),this.whenReady(s._layerAdd,s),this)},removeLayer:function(s){var a=l(s);return this._layers[a]?(this._loaded&&s.onRemove(this),delete this._layers[a],this._loaded&&(this.fire("layerremove",{layer:s}),s.fire("remove")),s._map=s._mapToAdd=null,this):this},hasLayer:function(s){return l(s)in this._layers},eachLayer:function(s,a){for(var h in this._layers)s.call(a,this._layers[h]);return this},_addLayers:function(s){s=s?y(s)?s:[s]:[];for(var a=0,h=s.length;a<h;a++)this.addLayer(s[a])},_addZoomLimit:function(s){(!isNaN(s.options.maxZoom)||!isNaN(s.options.minZoom))&&(this._zoomBoundLayers[l(s)]=s,this._updateZoomLevels())},_removeZoomLimit:function(s){var a=l(s);this._zoomBoundLayers[a]&&(delete this._zoomBoundLayers[a],this._updateZoomLevels())},_updateZoomLevels:function(){var s=1/0,a=-1/0,h=this._getZoomSpan();for(var p in this._zoomBoundLayers){var S=this._zoomBoundLayers[p].options;s=S.minZoom===void 0?s:Math.min(s,S.minZoom),a=S.maxZoom===void 0?a:Math.max(a,S.maxZoom)}this._layersMaxZoom=a===-1/0?void 0:a,this._layersMinZoom=s===1/0?void 0:s,h!==this._getZoomSpan()&&this.fire("zoomlevelschange"),this.options.maxZoom===void 0&&this._layersMaxZoom&&this.getZoom()>this._layersMaxZoom&&this.setZoom(this._layersMaxZoom),this.options.minZoom===void 0&&this._layersMinZoom&&this.getZoom()<this._layersMinZoom&&this.setZoom(this._layersMinZoom)}});var lo=Oi.extend({initialize:function(s,a){_(this,a),this._layers={};var h,p;if(s)for(h=0,p=s.length;h<p;h++)this.addLayer(s[h])},addLayer:function(s){var a=this.getLayerId(s);return this._layers[a]=s,this._map&&this._map.addLayer(s),this},removeLayer:function(s){var a=s in this._layers?s:this.getLayerId(s);return this._map&&this._layers[a]&&this._map.removeLayer(this._layers[a]),delete this._layers[a],this},hasLayer:function(s){var a=typeof s=="number"?s:this.getLayerId(s);return a in this._layers},clearLayers:function(){return this.eachLayer(this.removeLayer,this)},invoke:function(s){var a=Array.prototype.slice.call(arguments,1),h,p;for(h in this._layers)p=this._layers[h],p[s]&&p[s].apply(p,a);return this},onAdd:function(s){this.eachLayer(s.addLayer,s)},onRemove:function(s){this.eachLayer(s.removeLayer,s)},eachLayer:function(s,a){for(var h in this._layers)s.call(a,this._layers[h]);return this},getLayer:function(s){return this._layers[s]},getLayers:function(){var s=[];return this.eachLayer(s.push,s),s},setZIndex:function(s){return this.invoke("setZIndex",s)},getLayerId:function(s){return l(s)}}),Vx=function(s,a){return new lo(s,a)},bs=lo.extend({addLayer:function(s){return this.hasLayer(s)?this:(s.addEventParent(this),lo.prototype.addLayer.call(this,s),this.fire("layeradd",{layer:s}))},removeLayer:function(s){return this.hasLayer(s)?(s in this._layers&&(s=this._layers[s]),s.removeEventParent(this),lo.prototype.removeLayer.call(this,s),this.fire("layerremove",{layer:s})):this},setStyle:function(s){return this.invoke("setStyle",s)},bringToFront:function(){return this.invoke("bringToFront")},bringToBack:function(){return this.invoke("bringToBack")},getBounds:function(){var s=new xt;for(var a in this._layers){var h=this._layers[a];s.extend(h.getBounds?h.getBounds():h.getLatLng())}return s}}),Hx=function(s,a){return new bs(s,a)},co=G.extend({options:{popupAnchor:[0,0],tooltipAnchor:[0,0],crossOrigin:!1},initialize:function(s){_(this,s)},createIcon:function(s){return this._createIcon("icon",s)},createShadow:function(s){return this._createIcon("shadow",s)},_createIcon:function(s,a){var h=this._getIconUrl(s);if(!h){if(s==="icon")throw new Error("iconUrl not set in Icon options (see the docs).");return null}var p=this._createImg(h,a&&a.tagName==="IMG"?a:null);return this._setIconStyles(p,s),(this.options.crossOrigin||this.options.crossOrigin==="")&&(p.crossOrigin=this.options.crossOrigin===!0?"":this.options.crossOrigin),p},_setIconStyles:function(s,a){var h=this.options,p=h[a+"Size"];typeof p=="number"&&(p=[p,p]);var S=j(p),I=j(a==="shadow"&&h.shadowAnchor||h.iconAnchor||S&&S.divideBy(2,!0));s.className="leaflet-marker-"+a+" "+(h.className||""),I&&(s.style.marginLeft=-I.x+"px",s.style.marginTop=-I.y+"px"),S&&(s.style.width=S.x+"px",s.style.height=S.y+"px")},_createImg:function(s,a){return a=a||document.createElement("img"),a.src=s,a},_getIconUrl:function(s){return ot.retina&&this.options[s+"RetinaUrl"]||this.options[s+"Url"]}});function Wx(s){return new co(s)}var Fa=co.extend({options:{iconUrl:"marker-icon.png",iconRetinaUrl:"marker-icon-2x.png",shadowUrl:"marker-shadow.png",iconSize:[25,41],iconAnchor:[12,41],popupAnchor:[1,-34],tooltipAnchor:[16,-28],shadowSize:[41,41]},_getIconUrl:function(s){return typeof Fa.imagePath!="string"&&(Fa.imagePath=this._detectIconPath()),(this.options.imagePath||Fa.imagePath)+co.prototype._getIconUrl.call(this,s)},_stripUrl:function(s){var a=function(h,p,S){var I=p.exec(h);return I&&I[S]};return s=a(s,/^url\((['"])?(.+)\1\)$/,2),s&&a(s,/^(.*)marker-icon\.png$/,1)},_detectIconPath:function(){var s=$("div","leaflet-default-icon-path",document.body),a=V(s,"background-image")||V(s,"backgroundImage");if(document.body.removeChild(s),a=this._stripUrl(a),a)return a;var h=document.querySelector('link[href$="leaflet.css"]');return h?h.href.substring(0,h.href.length-11-1):""}}),jm=$i.extend({initialize:function(s){this._marker=s},addHooks:function(){var s=this._marker._icon;this._draggable||(this._draggable=new Js(s,s,!0)),this._draggable.on({dragstart:this._onDragStart,predrag:this._onPreDrag,drag:this._onDrag,dragend:this._onDragEnd},this).enable(),pt(s,"leaflet-marker-draggable")},removeHooks:function(){this._draggable.off({dragstart:this._onDragStart,predrag:this._onPreDrag,drag:this._onDrag,dragend:this._onDragEnd},this).disable(),this._marker._icon&&Ut(this._marker._icon,"leaflet-marker-draggable")},moved:function(){return this._draggable&&this._draggable._moved},_adjustPan:function(s){var a=this._marker,h=a._map,p=this._marker.options.autoPanSpeed,S=this._marker.options.autoPanPadding,I=nn(a._icon),z=h.getPixelBounds(),et=h.getPixelOrigin(),st=ct(z.min._subtract(et).add(S),z.max._subtract(et).subtract(S));if(!st.contains(I)){var vt=j((Math.max(st.max.x,I.x)-st.max.x)/(z.max.x-st.max.x)-(Math.min(st.min.x,I.x)-st.min.x)/(z.min.x-st.min.x),(Math.max(st.max.y,I.y)-st.max.y)/(z.max.y-st.max.y)-(Math.min(st.min.y,I.y)-st.min.y)/(z.min.y-st.min.y)).multiplyBy(p);h.panBy(vt,{animate:!1}),this._draggable._newPos._add(vt),this._draggable._startPos._add(vt),he(a._icon,this._draggable._newPos),this._onDrag(s),this._panRequest=F(this._adjustPan.bind(this,s))}},_onDragStart:function(){this._oldLatLng=this._marker.getLatLng(),this._marker.closePopup&&this._marker.closePopup(),this._marker.fire("movestart").fire("dragstart")},_onPreDrag:function(s){this._marker.options.autoPan&&(D(this._panRequest),this._panRequest=F(this._adjustPan.bind(this,s)))},_onDrag:function(s){var a=this._marker,h=a._shadow,p=nn(a._icon),S=a._map.layerPointToLatLng(p);h&&he(h,p),a._latlng=S,s.latlng=S,s.oldLatLng=this._oldLatLng,a.fire("move",s).fire("drag",s)},_onDragEnd:function(s){D(this._panRequest),delete this._oldLatLng,this._marker.fire("moveend").fire("dragend",s)}}),Ic=Oi.extend({options:{icon:new Fa,interactive:!0,keyboard:!0,title:"",alt:"Marker",zIndexOffset:0,opacity:1,riseOnHover:!1,riseOffset:250,pane:"markerPane",shadowPane:"shadowPane",bubblingMouseEvents:!1,autoPanOnFocus:!0,draggable:!1,autoPan:!1,autoPanPadding:[50,50],autoPanSpeed:10},initialize:function(s,a){_(this,a),this._latlng=nt(s)},onAdd:function(s){this._zoomAnimated=this._zoomAnimated&&s.options.markerZoomAnimation,this._zoomAnimated&&s.on("zoomanim",this._animateZoom,this),this._initIcon(),this.update()},onRemove:function(s){this.dragging&&this.dragging.enabled()&&(this.options.draggable=!0,this.dragging.removeHooks()),delete this.dragging,this._zoomAnimated&&s.off("zoomanim",this._animateZoom,this),this._removeIcon(),this._removeShadow()},getEvents:function(){return{zoom:this.update,viewreset:this.update}},getLatLng:function(){return this._latlng},setLatLng:function(s){var a=this._latlng;return this._latlng=nt(s),this.update(),this.fire("move",{oldLatLng:a,latlng:this._latlng})},setZIndexOffset:function(s){return this.options.zIndexOffset=s,this.update()},getIcon:function(){return this.options.icon},setIcon:function(s){return this.options.icon=s,this._map&&(this._initIcon(),this.update()),this._popup&&this.bindPopup(this._popup,this._popup.options),this},getElement:function(){return this._icon},update:function(){if(this._icon&&this._map){var s=this._map.latLngToLayerPoint(this._latlng).round();this._setPos(s)}return this},_initIcon:function(){var s=this.options,a="leaflet-zoom-"+(this._zoomAnimated?"animated":"hide"),h=s.icon.createIcon(this._icon),p=!1;h!==this._icon&&(this._icon&&this._removeIcon(),p=!0,s.title&&(h.title=s.title),h.tagName==="IMG"&&(h.alt=s.alt||"")),pt(h,a),s.keyboard&&(h.tabIndex="0",h.setAttribute("role","button")),this._icon=h,s.riseOnHover&&this.on({mouseover:this._bringToFront,mouseout:this._resetZIndex}),this.options.autoPanOnFocus&&te(h,"focus",this._panOnFocus,this);var S=s.icon.createShadow(this._shadow),I=!1;S!==this._shadow&&(this._removeShadow(),I=!0),S&&(pt(S,a),S.alt=""),this._shadow=S,s.opacity<1&&this._updateOpacity(),p&&this.getPane().appendChild(this._icon),this._initInteraction(),S&&I&&this.getPane(s.shadowPane).appendChild(this._shadow)},_removeIcon:function(){this.options.riseOnHover&&this.off({mouseover:this._bringToFront,mouseout:this._resetZIndex}),this.options.autoPanOnFocus&&Ye(this._icon,"focus",this._panOnFocus,this),q(this._icon),this.removeInteractiveTarget(this._icon),this._icon=null},_removeShadow:function(){this._shadow&&q(this._shadow),this._shadow=null},_setPos:function(s){this._icon&&he(this._icon,s),this._shadow&&he(this._shadow,s),this._zIndex=s.y+this.options.zIndexOffset,this._resetZIndex()},_updateZIndex:function(s){this._icon&&(this._icon.style.zIndex=this._zIndex+s)},_animateZoom:function(s){var a=this._map._latLngToNewLayerPoint(this._latlng,s.zoom,s.center).round();this._setPos(a)},_initInteraction:function(){if(this.options.interactive&&(pt(this._icon,"leaflet-interactive"),this.addInteractiveTarget(this._icon),jm)){var s=this.options.draggable;this.dragging&&(s=this.dragging.enabled(),this.dragging.disable()),this.dragging=new jm(this),s&&this.dragging.enable()}},setOpacity:function(s){return this.options.opacity=s,this._map&&this._updateOpacity(),this},_updateOpacity:function(){var s=this.options.opacity;this._icon&&kt(this._icon,s),this._shadow&&kt(this._shadow,s)},_bringToFront:function(){this._updateZIndex(this.options.riseOffset)},_resetZIndex:function(){this._updateZIndex(0)},_panOnFocus:function(){var s=this._map;if(s){var a=this.options.icon.options,h=a.iconSize?j(a.iconSize):j(0,0),p=a.iconAnchor?j(a.iconAnchor):j(0,0);s.panInside(this._latlng,{paddingTopLeft:p,paddingBottomRight:h.subtract(p)})}},_getPopupAnchor:function(){return this.options.icon.options.popupAnchor},_getTooltipAnchor:function(){return this.options.icon.options.tooltipAnchor}});function Xx(s,a){return new Ic(s,a)}var Ks=Oi.extend({options:{stroke:!0,color:"#3388ff",weight:3,opacity:1,lineCap:"round",lineJoin:"round",dashArray:null,dashOffset:null,fill:!1,fillColor:null,fillOpacity:.2,fillRule:"evenodd",interactive:!0,bubblingMouseEvents:!0},beforeAdd:function(s){this._renderer=s.getRenderer(this)},onAdd:function(){this._renderer._initPath(this),this._reset(),this._renderer._addPath(this)},onRemove:function(){this._renderer._removePath(this)},redraw:function(){return this._map&&this._renderer._updatePath(this),this},setStyle:function(s){return _(this,s),this._renderer&&(this._renderer._updateStyle(this),this.options.stroke&&s&&Object.prototype.hasOwnProperty.call(s,"weight")&&this._updateBounds()),this},bringToFront:function(){return this._renderer&&this._renderer._bringToFront(this),this},bringToBack:function(){return this._renderer&&this._renderer._bringToBack(this),this},getElement:function(){return this._path},_reset:function(){this._project(),this._update()},_clickTolerance:function(){return(this.options.stroke?this.options.weight/2:0)+(this._renderer.options.tolerance||0)}}),Lc=Ks.extend({options:{fill:!0,radius:10},initialize:function(s,a){_(this,a),this._latlng=nt(s),this._radius=this.options.radius},setLatLng:function(s){var a=this._latlng;return this._latlng=nt(s),this.redraw(),this.fire("move",{oldLatLng:a,latlng:this._latlng})},getLatLng:function(){return this._latlng},setRadius:function(s){return this.options.radius=this._radius=s,this.redraw()},getRadius:function(){return this._radius},setStyle:function(s){var a=s&&s.radius||this._radius;return Ks.prototype.setStyle.call(this,s),this.setRadius(a),this},_project:function(){this._point=this._map.latLngToLayerPoint(this._latlng),this._updateBounds()},_updateBounds:function(){var s=this._radius,a=this._radiusY||s,h=this._clickTolerance(),p=[s+h,a+h];this._pxBounds=new it(this._point.subtract(p),this._point.add(p))},_update:function(){this._map&&this._updatePath()},_updatePath:function(){this._renderer._updateCircle(this)},_empty:function(){return this._radius&&!this._renderer._bounds.intersects(this._pxBounds)},_containsPoint:function(s){return s.distanceTo(this._point)<=this._radius+this._clickTolerance()}});function Zx(s,a){return new Lc(s,a)}var jd=Lc.extend({initialize:function(s,a,h){if(typeof a=="number"&&(a=e({},h,{radius:a})),_(this,a),this._latlng=nt(s),isNaN(this.options.radius))throw new Error("Circle radius cannot be NaN");this._mRadius=this.options.radius},setRadius:function(s){return this._mRadius=s,this.redraw()},getRadius:function(){return this._mRadius},getBounds:function(){var s=[this._radius,this._radiusY||this._radius];return new xt(this._map.layerPointToLatLng(this._point.subtract(s)),this._map.layerPointToLatLng(this._point.add(s)))},setStyle:Ks.prototype.setStyle,_project:function(){var s=this._latlng.lng,a=this._latlng.lat,h=this._map,p=h.options.crs;if(p.distance===zt.distance){var S=Math.PI/180,I=this._mRadius/zt.R/S,z=h.project([a+I,s]),et=h.project([a-I,s]),st=z.add(et).divideBy(2),vt=h.unproject(st).lat,Ht=Math.acos((Math.cos(I*S)-Math.sin(a*S)*Math.sin(vt*S))/(Math.cos(a*S)*Math.cos(vt*S)))/S;(isNaN(Ht)||Ht===0)&&(Ht=I/Math.cos(Math.PI/180*a)),this._point=st.subtract(h.getPixelOrigin()),this._radius=isNaN(Ht)?0:st.x-h.project([vt,s-Ht]).x,this._radiusY=st.y-z.y}else{var le=p.unproject(p.project(this._latlng).subtract([this._mRadius,0]));this._point=h.latLngToLayerPoint(this._latlng),this._radius=this._point.x-h.latLngToLayerPoint(le).x}this._updateBounds()}});function qx(s,a,h){return new jd(s,a,h)}var ws=Ks.extend({options:{smoothFactor:1,noClip:!1},initialize:function(s,a){_(this,a),this._setLatLngs(s)},getLatLngs:function(){return this._latlngs},setLatLngs:function(s){return this._setLatLngs(s),this.redraw()},isEmpty:function(){return!this._latlngs.length},closestLayerPoint:function(s){for(var a=1/0,h=null,p=Ua,S,I,z=0,et=this._parts.length;z<et;z++)for(var st=this._parts[z],vt=1,Ht=st.length;vt<Ht;vt++){S=st[vt-1],I=st[vt];var le=p(s,S,I,!0);le<a&&(a=le,h=p(s,S,I))}return h&&(h.distance=Math.sqrt(a)),h},getCenter:function(){if(!this._map)throw new Error("Must add layer to map before using getCenter()");return Jm(this._defaultShape(),this._map.options.crs)},getBounds:function(){return this._bounds},addLatLng:function(s,a){return a=a||this._defaultShape(),s=nt(s),a.push(s),this._bounds.extend(s),this.redraw()},_setLatLngs:function(s){this._bounds=new xt,this._latlngs=this._convertLatLngs(s)},_defaultShape:function(){return Ti(this._latlngs)?this._latlngs:this._latlngs[0]},_convertLatLngs:function(s){for(var a=[],h=Ti(s),p=0,S=s.length;p<S;p++)h?(a[p]=nt(s[p]),this._bounds.extend(a[p])):a[p]=this._convertLatLngs(s[p]);return a},_project:function(){var s=new it;this._rings=[],this._projectLatlngs(this._latlngs,this._rings,s),this._bounds.isValid()&&s.isValid()&&(this._rawPxBounds=s,this._updateBounds())},_updateBounds:function(){var s=this._clickTolerance(),a=new Y(s,s);this._rawPxBounds&&(this._pxBounds=new it([this._rawPxBounds.min.subtract(a),this._rawPxBounds.max.add(a)]))},_projectLatlngs:function(s,a,h){var p=s[0]instanceof Bt,S=s.length,I,z;if(p){for(z=[],I=0;I<S;I++)z[I]=this._map.latLngToLayerPoint(s[I]),h.extend(z[I]);a.push(z)}else for(I=0;I<S;I++)this._projectLatlngs(s[I],a,h)},_clipPoints:function(){var s=this._renderer._bounds;if(this._parts=[],!(!this._pxBounds||!this._pxBounds.intersects(s))){if(this.options.noClip){this._parts=this._rings;return}var a=this._parts,h,p,S,I,z,et,st;for(h=0,S=0,I=this._rings.length;h<I;h++)for(st=this._rings[h],p=0,z=st.length;p<z-1;p++)et=Ym(st[p],st[p+1],s,p,!0),et&&(a[S]=a[S]||[],a[S].push(et[0]),(et[1]!==st[p+1]||p===z-2)&&(a[S].push(et[1]),S++))}},_simplifyPoints:function(){for(var s=this._parts,a=this.options.smoothFactor,h=0,p=s.length;h<p;h++)s[h]=Xm(s[h],a)},_update:function(){this._map&&(this._clipPoints(),this._simplifyPoints(),this._updatePath())},_updatePath:function(){this._renderer._updatePoly(this)},_containsPoint:function(s,a){var h,p,S,I,z,et,st=this._clickTolerance();if(!this._pxBounds||!this._pxBounds.contains(s))return!1;for(h=0,I=this._parts.length;h<I;h++)for(et=this._parts[h],p=0,z=et.length,S=z-1;p<z;S=p++)if(!(!a&&p===0)&&Zm(s,et[S],et[p])<=st)return!0;return!1}});function Yx(s,a){return new ws(s,a)}ws._flat=$m;var ho=ws.extend({options:{fill:!0},isEmpty:function(){return!this._latlngs.length||!this._latlngs[0].length},getCenter:function(){if(!this._map)throw new Error("Must add layer to map before using getCenter()");return Wm(this._defaultShape(),this._map.options.crs)},_convertLatLngs:function(s){var a=ws.prototype._convertLatLngs.call(this,s),h=a.length;return h>=2&&a[0]instanceof Bt&&a[0].equals(a[h-1])&&a.pop(),a},_setLatLngs:function(s){ws.prototype._setLatLngs.call(this,s),Ti(this._latlngs)&&(this._latlngs=[this._latlngs])},_defaultShape:function(){return Ti(this._latlngs[0])?this._latlngs[0]:this._latlngs[0][0]},_clipPoints:function(){var s=this._renderer._bounds,a=this.options.weight,h=new Y(a,a);if(s=new it(s.min.subtract(h),s.max.add(h)),this._parts=[],!(!this._pxBounds||!this._pxBounds.intersects(s))){if(this.options.noClip){this._parts=this._rings;return}for(var p=0,S=this._rings.length,I;p<S;p++)I=Hm(this._rings[p],s,!0),I.length&&this._parts.push(I)}},_updatePath:function(){this._renderer._updatePoly(this,!0)},_containsPoint:function(s){var a=!1,h,p,S,I,z,et,st,vt;if(!this._pxBounds||!this._pxBounds.contains(s))return!1;for(I=0,st=this._parts.length;I<st;I++)for(h=this._parts[I],z=0,vt=h.length,et=vt-1;z<vt;et=z++)p=h[z],S=h[et],p.y>s.y!=S.y>s.y&&s.x<(S.x-p.x)*(s.y-p.y)/(S.y-p.y)+p.x&&(a=!a);return a||ws.prototype._containsPoint.call(this,s,!0)}});function $x(s,a){return new ho(s,a)}var Ts=bs.extend({initialize:function(s,a){_(this,a),this._layers={},s&&this.addData(s)},addData:function(s){var a=y(s)?s:s.features,h,p,S;if(a){for(h=0,p=a.length;h<p;h++)S=a[h],(S.geometries||S.geometry||S.features||S.coordinates)&&this.addData(S);return this}var I=this.options;if(I.filter&&!I.filter(s))return this;var z=Nc(s,I);return z?(z.feature=Uc(s),z.defaultOptions=z.options,this.resetStyle(z),I.onEachFeature&&I.onEachFeature(s,z),this.addLayer(z)):this},resetStyle:function(s){return s===void 0?this.eachLayer(this.resetStyle,this):(s.options=e({},s.defaultOptions),this._setLayerStyle(s,this.options.style),this)},setStyle:function(s){return this.eachLayer(function(a){this._setLayerStyle(a,s)},this)},_setLayerStyle:function(s,a){s.setStyle&&(typeof a=="function"&&(a=a(s.feature)),s.setStyle(a))}});function Nc(s,a){var h=s.type==="Feature"?s.geometry:s,p=h?h.coordinates:null,S=[],I=a&&a.pointToLayer,z=a&&a.coordsToLatLng||Qd,et,st,vt,Ht;if(!p&&!h)return null;switch(h.type){case"Point":return et=z(p),Qm(I,s,et,a);case"MultiPoint":for(vt=0,Ht=p.length;vt<Ht;vt++)et=z(p[vt]),S.push(Qm(I,s,et,a));return new bs(S);case"LineString":case"MultiLineString":return st=Dc(p,h.type==="LineString"?0:1,z),new ws(st,a);case"Polygon":case"MultiPolygon":return st=Dc(p,h.type==="Polygon"?1:2,z),new ho(st,a);case"GeometryCollection":for(vt=0,Ht=h.geometries.length;vt<Ht;vt++){var le=Nc({geometry:h.geometries[vt],type:"Feature",properties:s.properties},a);le&&S.push(le)}return new bs(S);case"FeatureCollection":for(vt=0,Ht=h.features.length;vt<Ht;vt++){var Te=Nc(h.features[vt],a);Te&&S.push(Te)}return new bs(S);default:throw new Error("Invalid GeoJSON object.")}}function Qm(s,a,h,p){return s?s(a,h):new Ic(h,p&&p.markersInheritOptions&&p)}function Qd(s){return new Bt(s[1],s[0],s[2])}function Dc(s,a,h){for(var p=[],S=0,I=s.length,z;S<I;S++)z=a?Dc(s[S],a-1,h):(h||Qd)(s[S]),p.push(z);return p}function tf(s,a){return s=nt(s),s.alt!==void 0?[f(s.lng,a),f(s.lat,a),f(s.alt,a)]:[f(s.lng,a),f(s.lat,a)]}function Oc(s,a,h,p){for(var S=[],I=0,z=s.length;I<z;I++)S.push(a?Oc(s[I],Ti(s[I])?0:a-1,h,p):tf(s[I],p));return!a&&h&&S.length>0&&S.push(S[0].slice()),S}function uo(s,a){return s.feature?e({},s.feature,{geometry:a}):Uc(a)}function Uc(s){return s.type==="Feature"||s.type==="FeatureCollection"?s:{type:"Feature",properties:{},geometry:s}}var ef={toGeoJSON:function(s){return uo(this,{type:"Point",coordinates:tf(this.getLatLng(),s)})}};Ic.include(ef),jd.include(ef),Lc.include(ef),ws.include({toGeoJSON:function(s){var a=!Ti(this._latlngs),h=Oc(this._latlngs,a?1:0,!1,s);return uo(this,{type:(a?"Multi":"")+"LineString",coordinates:h})}}),ho.include({toGeoJSON:function(s){var a=!Ti(this._latlngs),h=a&&!Ti(this._latlngs[0]),p=Oc(this._latlngs,h?2:a?1:0,!0,s);return a||(p=[p]),uo(this,{type:(h?"Multi":"")+"Polygon",coordinates:p})}}),lo.include({toMultiPoint:function(s){var a=[];return this.eachLayer(function(h){a.push(h.toGeoJSON(s).geometry.coordinates)}),uo(this,{type:"MultiPoint",coordinates:a})},toGeoJSON:function(s){var a=this.feature&&this.feature.geometry&&this.feature.geometry.type;if(a==="MultiPoint")return this.toMultiPoint(s);var h=a==="GeometryCollection",p=[];return this.eachLayer(function(S){if(S.toGeoJSON){var I=S.toGeoJSON(s);if(h)p.push(I.geometry);else{var z=Uc(I);z.type==="FeatureCollection"?p.push.apply(p,z.features):p.push(z)}}}),h?uo(this,{geometries:p,type:"GeometryCollection"}):{type:"FeatureCollection",features:p}}});function tg(s,a){return new Ts(s,a)}var Jx=tg,Fc=Oi.extend({options:{opacity:1,alt:"",interactive:!1,crossOrigin:!1,errorOverlayUrl:"",zIndex:1,className:""},initialize:function(s,a,h){this._url=s,this._bounds=bt(a),_(this,h)},onAdd:function(){this._image||(this._initImage(),this.options.opacity<1&&this._updateOpacity()),this.options.interactive&&(pt(this._image,"leaflet-interactive"),this.addInteractiveTarget(this._image)),this.getPane().appendChild(this._image),this._reset()},onRemove:function(){q(this._image),this.options.interactive&&this.removeInteractiveTarget(this._image)},setOpacity:function(s){return this.options.opacity=s,this._image&&this._updateOpacity(),this},setStyle:function(s){return s.opacity&&this.setOpacity(s.opacity),this},bringToFront:function(){return this._map&&wt(this._image),this},bringToBack:function(){return this._map&&Vt(this._image),this},setUrl:function(s){return this._url=s,this._image&&(this._image.src=s),this},setBounds:function(s){return this._bounds=bt(s),this._map&&this._reset(),this},getEvents:function(){var s={zoom:this._reset,viewreset:this._reset};return this._zoomAnimated&&(s.zoomanim=this._animateZoom),s},setZIndex:function(s){return this.options.zIndex=s,this._updateZIndex(),this},getBounds:function(){return this._bounds},getElement:function(){return this._image},_initImage:function(){var s=this._url.tagName==="IMG",a=this._image=s?this._url:$("img");if(pt(a,"leaflet-image-layer"),this._zoomAnimated&&pt(a,"leaflet-zoom-animated"),this.options.className&&pt(a,this.options.className),a.onselectstart=d,a.onmousemove=d,a.onload=r(this.fire,this,"load"),a.onerror=r(this._overlayOnError,this,"error"),(this.options.crossOrigin||this.options.crossOrigin==="")&&(a.crossOrigin=this.options.crossOrigin===!0?"":this.options.crossOrigin),this.options.zIndex&&this._updateZIndex(),s){this._url=a.src;return}a.src=this._url,a.alt=this.options.alt},_animateZoom:function(s){var a=this._map.getZoomScale(s.zoom),h=this._map._latLngBoundsToNewLayerBounds(this._bounds,s.zoom,s.center).min;Oe(this._image,h,a)},_reset:function(){var s=this._image,a=new it(this._map.latLngToLayerPoint(this._bounds.getNorthWest()),this._map.latLngToLayerPoint(this._bounds.getSouthEast())),h=a.getSize();he(s,a.min),s.style.width=h.x+"px",s.style.height=h.y+"px"},_updateOpacity:function(){kt(this._image,this.options.opacity)},_updateZIndex:function(){this._image&&this.options.zIndex!==void 0&&this.options.zIndex!==null&&(this._image.style.zIndex=this.options.zIndex)},_overlayOnError:function(){this.fire("error");var s=this.options.errorOverlayUrl;s&&this._url!==s&&(this._url=s,this._image.src=s)},getCenter:function(){return this._bounds.getCenter()}}),Kx=function(s,a,h){return new Fc(s,a,h)},eg=Fc.extend({options:{autoplay:!0,loop:!0,keepAspectRatio:!0,muted:!1,playsInline:!0},_initImage:function(){var s=this._url.tagName==="VIDEO",a=this._image=s?this._url:$("video");if(pt(a,"leaflet-image-layer"),this._zoomAnimated&&pt(a,"leaflet-zoom-animated"),this.options.className&&pt(a,this.options.className),a.onselectstart=d,a.onmousemove=d,a.onloadeddata=r(this.fire,this,"load"),s){for(var h=a.getElementsByTagName("source"),p=[],S=0;S<h.length;S++)p.push(h[S].src);this._url=h.length>0?p:[a.src];return}y(this._url)||(this._url=[this._url]),!this.options.keepAspectRatio&&Object.prototype.hasOwnProperty.call(a.style,"objectFit")&&(a.style.objectFit="fill"),a.autoplay=!!this.options.autoplay,a.loop=!!this.options.loop,a.muted=!!this.options.muted,a.playsInline=!!this.options.playsInline;for(var I=0;I<this._url.length;I++){var z=$("source");z.src=this._url[I],a.appendChild(z)}}});function jx(s,a,h){return new eg(s,a,h)}var ng=Fc.extend({_initImage:function(){var s=this._image=this._url;pt(s,"leaflet-image-layer"),this._zoomAnimated&&pt(s,"leaflet-zoom-animated"),this.options.className&&pt(s,this.options.className),s.onselectstart=d,s.onmousemove=d}});function Qx(s,a,h){return new ng(s,a,h)}var Ji=Oi.extend({options:{interactive:!1,offset:[0,0],className:"",pane:void 0,content:""},initialize:function(s,a){s&&(s instanceof Bt||y(s))?(this._latlng=nt(s),_(this,a)):(_(this,s),this._source=a),this.options.content&&(this._content=this.options.content)},openOn:function(s){return s=arguments.length?s:this._source._map,s.hasLayer(this)||s.addLayer(this),this},close:function(){return this._map&&this._map.removeLayer(this),this},toggle:function(s){return this._map?this.close():(arguments.length?this._source=s:s=this._source,this._prepareOpen(),this.openOn(s._map)),this},onAdd:function(s){this._zoomAnimated=s._zoomAnimated,this._container||this._initLayout(),s._fadeAnimated&&kt(this._container,0),clearTimeout(this._removeTimeout),this.getPane().appendChild(this._container),this.update(),s._fadeAnimated&&kt(this._container,1),this.bringToFront(),this.options.interactive&&(pt(this._container,"leaflet-interactive"),this.addInteractiveTarget(this._container))},onRemove:function(s){s._fadeAnimated?(kt(this._container,0),this._removeTimeout=setTimeout(r(q,void 0,this._container),200)):q(this._container),this.options.interactive&&(Ut(this._container,"leaflet-interactive"),this.removeInteractiveTarget(this._container))},getLatLng:function(){return this._latlng},setLatLng:function(s){return this._latlng=nt(s),this._map&&(this._updatePosition(),this._adjustPan()),this},getContent:function(){return this._content},setContent:function(s){return this._content=s,this.update(),this},getElement:function(){return this._container},update:function(){this._map&&(this._container.style.visibility="hidden",this._updateContent(),this._updateLayout(),this._updatePosition(),this._container.style.visibility="",this._adjustPan())},getEvents:function(){var s={zoom:this._updatePosition,viewreset:this._updatePosition};return this._zoomAnimated&&(s.zoomanim=this._animateZoom),s},isOpen:function(){return!!this._map&&this._map.hasLayer(this)},bringToFront:function(){return this._map&&wt(this._container),this},bringToBack:function(){return this._map&&Vt(this._container),this},_prepareOpen:function(s){var a=this._source;if(!a._map)return!1;if(a instanceof bs){a=null;var h=this._source._layers;for(var p in h)if(h[p]._map){a=h[p];break}if(!a)return!1;this._source=a}if(!s)if(a.getCenter)s=a.getCenter();else if(a.getLatLng)s=a.getLatLng();else if(a.getBounds)s=a.getBounds().getCenter();else throw new Error("Unable to get source layer LatLng.");return this.setLatLng(s),this._map&&this.update(),!0},_updateContent:function(){if(this._content){var s=this._contentNode,a=typeof this._content=="function"?this._content(this._source||this):this._content;if(typeof a=="string")s.innerHTML=a;else{for(;s.hasChildNodes();)s.removeChild(s.firstChild);s.appendChild(a)}this.fire("contentupdate")}},_updatePosition:function(){if(this._map){var s=this._map.latLngToLayerPoint(this._latlng),a=j(this.options.offset),h=this._getAnchor();this._zoomAnimated?he(this._container,s.add(h)):a=a.add(s).add(h);var p=this._containerBottom=-a.y,S=this._containerLeft=-Math.round(this._containerWidth/2)+a.x;this._container.style.bottom=p+"px",this._container.style.left=S+"px"}},_getAnchor:function(){return[0,0]}});Ue.include({_initOverlay:function(s,a,h,p){var S=a;return S instanceof s||(S=new s(p).setContent(a)),h&&S.setLatLng(h),S}}),Oi.include({_initOverlay:function(s,a,h,p){var S=h;return S instanceof s?(_(S,p),S._source=this):(S=a&&!p?a:new s(p,this),S.setContent(h)),S}});var Bc=Ji.extend({options:{pane:"popupPane",offset:[0,7],maxWidth:300,minWidth:50,maxHeight:null,autoPan:!0,autoPanPaddingTopLeft:null,autoPanPaddingBottomRight:null,autoPanPadding:[5,5],keepInView:!1,closeButton:!0,autoClose:!0,closeOnEscapeKey:!0,className:""},openOn:function(s){return s=arguments.length?s:this._source._map,!s.hasLayer(this)&&s._popup&&s._popup.options.autoClose&&s.removeLayer(s._popup),s._popup=this,Ji.prototype.openOn.call(this,s)},onAdd:function(s){Ji.prototype.onAdd.call(this,s),s.fire("popupopen",{popup:this}),this._source&&(this._source.fire("popupopen",{popup:this},!0),this._source instanceof Ks||this._source.on("preclick",Pr))},onRemove:function(s){Ji.prototype.onRemove.call(this,s),s.fire("popupclose",{popup:this}),this._source&&(this._source.fire("popupclose",{popup:this},!0),this._source instanceof Ks||this._source.off("preclick",Pr))},getEvents:function(){var s=Ji.prototype.getEvents.call(this);return(this.options.closeOnClick!==void 0?this.options.closeOnClick:this._map.options.closePopupOnClick)&&(s.preclick=this.close),this.options.keepInView&&(s.moveend=this._adjustPan),s},_initLayout:function(){var s="leaflet-popup",a=this._container=$("div",s+" "+(this.options.className||"")+" leaflet-zoom-animated"),h=this._wrapper=$("div",s+"-content-wrapper",a);if(this._contentNode=$("div",s+"-content",h),Da(a),Wd(this._contentNode),te(a,"contextmenu",Pr),this._tipContainer=$("div",s+"-tip-container",a),this._tip=$("div",s+"-tip",this._tipContainer),this.options.closeButton){var p=this._closeButton=$("a",s+"-close-button",a);p.setAttribute("role","button"),p.setAttribute("aria-label","Close popup"),p.href="#close",p.innerHTML='<span aria-hidden="true">&#215;</span>',te(p,"click",function(S){Ln(S),this.close()},this)}},_updateLayout:function(){var s=this._contentNode,a=s.style;a.width="",a.whiteSpace="nowrap";var h=s.offsetWidth;h=Math.min(h,this.options.maxWidth),h=Math.max(h,this.options.minWidth),a.width=h+1+"px",a.whiteSpace="",a.height="";var p=s.offsetHeight,S=this.options.maxHeight,I="leaflet-popup-scrolled";S&&p>S?(a.height=S+"px",pt(s,I)):Ut(s,I),this._containerWidth=this._container.offsetWidth},_animateZoom:function(s){var a=this._map._latLngToNewLayerPoint(this._latlng,s.zoom,s.center),h=this._getAnchor();he(this._container,a.add(h))},_adjustPan:function(){if(this.options.autoPan){if(this._map._panAnim&&this._map._panAnim.stop(),this._autopanning){this._autopanning=!1;return}var s=this._map,a=parseInt(V(this._container,"marginBottom"),10)||0,h=this._container.offsetHeight+a,p=this._containerWidth,S=new Y(this._containerLeft,-h-this._containerBottom);S._add(nn(this._container));var I=s.layerPointToContainerPoint(S),z=j(this.options.autoPanPadding),et=j(this.options.autoPanPaddingTopLeft||z),st=j(this.options.autoPanPaddingBottomRight||z),vt=s.getSize(),Ht=0,le=0;I.x+p+st.x>vt.x&&(Ht=I.x+p-vt.x+st.x),I.x-Ht-et.x<0&&(Ht=I.x-et.x),I.y+h+st.y>vt.y&&(le=I.y+h-vt.y+st.y),I.y-le-et.y<0&&(le=I.y-et.y),(Ht||le)&&(this.options.keepInView&&(this._autopanning=!0),s.fire("autopanstart").panBy([Ht,le]))}},_getAnchor:function(){return j(this._source&&this._source._getPopupAnchor?this._source._getPopupAnchor():[0,0])}}),ty=function(s,a){return new Bc(s,a)};Ue.mergeOptions({closePopupOnClick:!0}),Ue.include({openPopup:function(s,a,h){return this._initOverlay(Bc,s,a,h).openOn(this),this},closePopup:function(s){return s=arguments.length?s:this._popup,s&&s.close(),this}}),Oi.include({bindPopup:function(s,a){return this._popup=this._initOverlay(Bc,this._popup,s,a),this._popupHandlersAdded||(this.on({click:this._openPopup,keypress:this._onKeyPress,remove:this.closePopup,move:this._movePopup}),this._popupHandlersAdded=!0),this},unbindPopup:function(){return this._popup&&(this.off({click:this._openPopup,keypress:this._onKeyPress,remove:this.closePopup,move:this._movePopup}),this._popupHandlersAdded=!1,this._popup=null),this},openPopup:function(s){return this._popup&&(this instanceof bs||(this._popup._source=this),this._popup._prepareOpen(s||this._latlng)&&this._popup.openOn(this._map)),this},closePopup:function(){return this._popup&&this._popup.close(),this},togglePopup:function(){return this._popup&&this._popup.toggle(this),this},isPopupOpen:function(){return this._popup?this._popup.isOpen():!1},setPopupContent:function(s){return this._popup&&this._popup.setContent(s),this},getPopup:function(){return this._popup},_openPopup:function(s){if(!(!this._popup||!this._map)){Rr(s);var a=s.layer||s.target;if(this._popup._source===a&&!(a instanceof Ks)){this._map.hasLayer(this._popup)?this.closePopup():this.openPopup(s.latlng);return}this._popup._source=a,this.openPopup(s.latlng)}},_movePopup:function(s){this._popup.setLatLng(s.latlng)},_onKeyPress:function(s){s.originalEvent.keyCode===13&&this._openPopup(s)}});var zc=Ji.extend({options:{pane:"tooltipPane",offset:[0,0],direction:"auto",permanent:!1,sticky:!1,opacity:.9},onAdd:function(s){Ji.prototype.onAdd.call(this,s),this.setOpacity(this.options.opacity),s.fire("tooltipopen",{tooltip:this}),this._source&&(this.addEventParent(this._source),this._source.fire("tooltipopen",{tooltip:this},!0))},onRemove:function(s){Ji.prototype.onRemove.call(this,s),s.fire("tooltipclose",{tooltip:this}),this._source&&(this.removeEventParent(this._source),this._source.fire("tooltipclose",{tooltip:this},!0))},getEvents:function(){var s=Ji.prototype.getEvents.call(this);return this.options.permanent||(s.preclick=this.close),s},_initLayout:function(){var s="leaflet-tooltip",a=s+" "+(this.options.className||"")+" leaflet-zoom-"+(this._zoomAnimated?"animated":"hide");this._contentNode=this._container=$("div",a),this._container.setAttribute("role","tooltip"),this._container.setAttribute("id","leaflet-tooltip-"+l(this))},_updateLayout:function(){},_adjustPan:function(){},_setPosition:function(s){var a,h,p=this._map,S=this._container,I=p.latLngToContainerPoint(p.getCenter()),z=p.layerPointToContainerPoint(s),et=this.options.direction,st=S.offsetWidth,vt=S.offsetHeight,Ht=j(this.options.offset),le=this._getAnchor();et==="top"?(a=st/2,h=vt):et==="bottom"?(a=st/2,h=0):et==="center"?(a=st/2,h=vt/2):et==="right"?(a=0,h=vt/2):et==="left"?(a=st,h=vt/2):z.x<I.x?(et="right",a=0,h=vt/2):(et="left",a=st+(Ht.x+le.x)*2,h=vt/2),s=s.subtract(j(a,h,!0)).add(Ht).add(le),Ut(S,"leaflet-tooltip-right"),Ut(S,"leaflet-tooltip-left"),Ut(S,"leaflet-tooltip-top"),Ut(S,"leaflet-tooltip-bottom"),pt(S,"leaflet-tooltip-"+et),he(S,s)},_updatePosition:function(){var s=this._map.latLngToLayerPoint(this._latlng);this._setPosition(s)},setOpacity:function(s){this.options.opacity=s,this._container&&kt(this._container,s)},_animateZoom:function(s){var a=this._map._latLngToNewLayerPoint(this._latlng,s.zoom,s.center);this._setPosition(a)},_getAnchor:function(){return j(this._source&&this._source._getTooltipAnchor&&!this.options.sticky?this._source._getTooltipAnchor():[0,0])}}),ey=function(s,a){return new zc(s,a)};Ue.include({openTooltip:function(s,a,h){return this._initOverlay(zc,s,a,h).openOn(this),this},closeTooltip:function(s){return s.close(),this}}),Oi.include({bindTooltip:function(s,a){return this._tooltip&&this.isTooltipOpen()&&this.unbindTooltip(),this._tooltip=this._initOverlay(zc,this._tooltip,s,a),this._initTooltipInteractions(),this._tooltip.options.permanent&&this._map&&this._map.hasLayer(this)&&this.openTooltip(),this},unbindTooltip:function(){return this._tooltip&&(this._initTooltipInteractions(!0),this.closeTooltip(),this._tooltip=null),this},_initTooltipInteractions:function(s){if(!(!s&&this._tooltipHandlersAdded)){var a=s?"off":"on",h={remove:this.closeTooltip,move:this._moveTooltip};this._tooltip.options.permanent?h.add=this._openTooltip:(h.mouseover=this._openTooltip,h.mouseout=this.closeTooltip,h.click=this._openTooltip,this._map?this._addFocusListeners():h.add=this._addFocusListeners),this._tooltip.options.sticky&&(h.mousemove=this._moveTooltip),this[a](h),this._tooltipHandlersAdded=!s}},openTooltip:function(s){return this._tooltip&&(this instanceof bs||(this._tooltip._source=this),this._tooltip._prepareOpen(s)&&(this._tooltip.openOn(this._map),this.getElement?this._setAriaDescribedByOnLayer(this):this.eachLayer&&this.eachLayer(this._setAriaDescribedByOnLayer,this))),this},closeTooltip:function(){if(this._tooltip)return this._tooltip.close()},toggleTooltip:function(){return this._tooltip&&this._tooltip.toggle(this),this},isTooltipOpen:function(){return this._tooltip.isOpen()},setTooltipContent:function(s){return this._tooltip&&this._tooltip.setContent(s),this},getTooltip:function(){return this._tooltip},_addFocusListeners:function(){this.getElement?this._addFocusListenersOnLayer(this):this.eachLayer&&this.eachLayer(this._addFocusListenersOnLayer,this)},_addFocusListenersOnLayer:function(s){var a=typeof s.getElement=="function"&&s.getElement();a&&(te(a,"focus",function(){this._tooltip._source=s,this.openTooltip()},this),te(a,"blur",this.closeTooltip,this))},_setAriaDescribedByOnLayer:function(s){var a=typeof s.getElement=="function"&&s.getElement();a&&a.setAttribute("aria-describedby",this._tooltip._container.id)},_openTooltip:function(s){if(!(!this._tooltip||!this._map)){if(this._map.dragging&&this._map.dragging.moving()&&!this._openOnceFlag){this._openOnceFlag=!0;var a=this;this._map.once("moveend",function(){a._openOnceFlag=!1,a._openTooltip(s)});return}this._tooltip._source=s.layer||s.target,this.openTooltip(this._tooltip.options.sticky?s.latlng:void 0)}},_moveTooltip:function(s){var a=s.latlng,h,p;this._tooltip.options.sticky&&s.originalEvent&&(h=this._map.mouseEventToContainerPoint(s.originalEvent),p=this._map.containerPointToLayerPoint(h),a=this._map.layerPointToLatLng(p)),this._tooltip.setLatLng(a)}});var ig=co.extend({options:{iconSize:[12,12],html:!1,bgPos:null,className:"leaflet-div-icon"},createIcon:function(s){var a=s&&s.tagName==="DIV"?s:document.createElement("div"),h=this.options;if(h.html instanceof Element?(tt(a),a.appendChild(h.html)):a.innerHTML=h.html!==!1?h.html:"",h.bgPos){var p=j(h.bgPos);a.style.backgroundPosition=-p.x+"px "+-p.y+"px"}return this._setIconStyles(a,"icon"),a},createShadow:function(){return null}});function ny(s){return new ig(s)}co.Default=Fa;var Ba=Oi.extend({options:{tileSize:256,opacity:1,updateWhenIdle:ot.mobile,updateWhenZooming:!0,updateInterval:200,zIndex:1,bounds:null,minZoom:0,maxZoom:void 0,maxNativeZoom:void 0,minNativeZoom:void 0,noWrap:!1,pane:"tilePane",className:"",keepBuffer:2},initialize:function(s){_(this,s)},onAdd:function(){this._initContainer(),this._levels={},this._tiles={},this._resetView()},beforeAdd:function(s){s._addZoomLimit(this)},onRemove:function(s){this._removeAllTiles(),q(this._container),s._removeZoomLimit(this),this._container=null,this._tileZoom=void 0},bringToFront:function(){return this._map&&(wt(this._container),this._setAutoZIndex(Math.max)),this},bringToBack:function(){return this._map&&(Vt(this._container),this._setAutoZIndex(Math.min)),this},getContainer:function(){return this._container},setOpacity:function(s){return this.options.opacity=s,this._updateOpacity(),this},setZIndex:function(s){return this.options.zIndex=s,this._updateZIndex(),this},isLoading:function(){return this._loading},redraw:function(){if(this._map){this._removeAllTiles();var s=this._clampZoom(this._map.getZoom());s!==this._tileZoom&&(this._tileZoom=s,this._updateLevels()),this._update()}return this},getEvents:function(){var s={viewprereset:this._invalidateAll,viewreset:this._resetView,zoom:this._resetView,moveend:this._onMoveEnd};return this.options.updateWhenIdle||(this._onMove||(this._onMove=c(this._onMoveEnd,this.options.updateInterval,this)),s.move=this._onMove),this._zoomAnimated&&(s.zoomanim=this._animateZoom),s},createTile:function(){return document.createElement("div")},getTileSize:function(){var s=this.options.tileSize;return s instanceof Y?s:new Y(s,s)},_updateZIndex:function(){this._container&&this.options.zIndex!==void 0&&this.options.zIndex!==null&&(this._container.style.zIndex=this.options.zIndex)},_setAutoZIndex:function(s){for(var a=this.getPane().children,h=-s(-1/0,1/0),p=0,S=a.length,I;p<S;p++)I=a[p].style.zIndex,a[p]!==this._container&&I&&(h=s(h,+I));isFinite(h)&&(this.options.zIndex=h+s(-1,1),this._updateZIndex())},_updateOpacity:function(){if(this._map&&!ot.ielt9){kt(this._container,this.options.opacity);var s=+new Date,a=!1,h=!1;for(var p in this._tiles){var S=this._tiles[p];if(!(!S.current||!S.loaded)){var I=Math.min(1,(s-S.loaded)/200);kt(S.el,I),I<1?a=!0:(S.active?h=!0:this._onOpaqueTile(S),S.active=!0)}}h&&!this._noPrune&&this._pruneTiles(),a&&(D(this._fadeFrame),this._fadeFrame=F(this._updateOpacity,this))}},_onOpaqueTile:d,_initContainer:function(){this._container||(this._container=$("div","leaflet-layer "+(this.options.className||"")),this._updateZIndex(),this.options.opacity<1&&this._updateOpacity(),this.getPane().appendChild(this._container))},_updateLevels:function(){var s=this._tileZoom,a=this.options.maxZoom;if(s!==void 0){for(var h in this._levels)h=Number(h),this._levels[h].el.children.length||h===s?(this._levels[h].el.style.zIndex=a-Math.abs(s-h),this._onUpdateLevel(h)):(q(this._levels[h].el),this._removeTilesAtZoom(h),this._onRemoveLevel(h),delete this._levels[h]);var p=this._levels[s],S=this._map;return p||(p=this._levels[s]={},p.el=$("div","leaflet-tile-container leaflet-zoom-animated",this._container),p.el.style.zIndex=a,p.origin=S.project(S.unproject(S.getPixelOrigin()),s).round(),p.zoom=s,this._setZoomTransform(p,S.getCenter(),S.getZoom()),d(p.el.offsetWidth),this._onCreateLevel(p)),this._level=p,p}},_onUpdateLevel:d,_onRemoveLevel:d,_onCreateLevel:d,_pruneTiles:function(){if(this._map){var s,a,h=this._map.getZoom();if(h>this.options.maxZoom||h<this.options.minZoom){this._removeAllTiles();return}for(s in this._tiles)a=this._tiles[s],a.retain=a.current;for(s in this._tiles)if(a=this._tiles[s],a.current&&!a.active){var p=a.coords;this._retainParent(p.x,p.y,p.z,p.z-5)||this._retainChildren(p.x,p.y,p.z,p.z+2)}for(s in this._tiles)this._tiles[s].retain||this._removeTile(s)}},_removeTilesAtZoom:function(s){for(var a in this._tiles)this._tiles[a].coords.z===s&&this._removeTile(a)},_removeAllTiles:function(){for(var s in this._tiles)this._removeTile(s)},_invalidateAll:function(){for(var s in this._levels)q(this._levels[s].el),this._onRemoveLevel(Number(s)),delete this._levels[s];this._removeAllTiles(),this._tileZoom=void 0},_retainParent:function(s,a,h,p){var S=Math.floor(s/2),I=Math.floor(a/2),z=h-1,et=new Y(+S,+I);et.z=+z;var st=this._tileCoordsToKey(et),vt=this._tiles[st];return vt&&vt.active?(vt.retain=!0,!0):(vt&&vt.loaded&&(vt.retain=!0),z>p?this._retainParent(S,I,z,p):!1)},_retainChildren:function(s,a,h,p){for(var S=2*s;S<2*s+2;S++)for(var I=2*a;I<2*a+2;I++){var z=new Y(S,I);z.z=h+1;var et=this._tileCoordsToKey(z),st=this._tiles[et];if(st&&st.active){st.retain=!0;continue}else st&&st.loaded&&(st.retain=!0);h+1<p&&this._retainChildren(S,I,h+1,p)}},_resetView:function(s){var a=s&&(s.pinch||s.flyTo);this._setView(this._map.getCenter(),this._map.getZoom(),a,a)},_animateZoom:function(s){this._setView(s.center,s.zoom,!0,s.noUpdate)},_clampZoom:function(s){var a=this.options;return a.minNativeZoom!==void 0&&s<a.minNativeZoom?a.minNativeZoom:a.maxNativeZoom!==void 0&&a.maxNativeZoom<s?a.maxNativeZoom:s},_setView:function(s,a,h,p){var S=Math.round(a);this.options.maxZoom!==void 0&&S>this.options.maxZoom||this.options.minZoom!==void 0&&S<this.options.minZoom?S=void 0:S=this._clampZoom(S);var I=this.options.updateWhenZooming&&S!==this._tileZoom;(!p||I)&&(this._tileZoom=S,this._abortLoading&&this._abortLoading(),this._updateLevels(),this._resetGrid(),S!==void 0&&this._update(s),h||this._pruneTiles(),this._noPrune=!!h),this._setZoomTransforms(s,a)},_setZoomTransforms:function(s,a){for(var h in this._levels)this._setZoomTransform(this._levels[h],s,a)},_setZoomTransform:function(s,a,h){var p=this._map.getZoomScale(h,s.zoom),S=s.origin.multiplyBy(p).subtract(this._map._getNewPixelOrigin(a,h)).round();ot.any3d?Oe(s.el,S,p):he(s.el,S)},_resetGrid:function(){var s=this._map,a=s.options.crs,h=this._tileSize=this.getTileSize(),p=this._tileZoom,S=this._map.getPixelWorldBounds(this._tileZoom);S&&(this._globalTileRange=this._pxBoundsToTileRange(S)),this._wrapX=a.wrapLng&&!this.options.noWrap&&[Math.floor(s.project([0,a.wrapLng[0]],p).x/h.x),Math.ceil(s.project([0,a.wrapLng[1]],p).x/h.y)],this._wrapY=a.wrapLat&&!this.options.noWrap&&[Math.floor(s.project([a.wrapLat[0],0],p).y/h.x),Math.ceil(s.project([a.wrapLat[1],0],p).y/h.y)]},_onMoveEnd:function(){!this._map||this._map._animatingZoom||this._update()},_getTiledPixelBounds:function(s){var a=this._map,h=a._animatingZoom?Math.max(a._animateToZoom,a.getZoom()):a.getZoom(),p=a.getZoomScale(h,this._tileZoom),S=a.project(s,this._tileZoom).floor(),I=a.getSize().divideBy(p*2);return new it(S.subtract(I),S.add(I))},_update:function(s){var a=this._map;if(a){var h=this._clampZoom(a.getZoom());if(s===void 0&&(s=a.getCenter()),this._tileZoom!==void 0){var p=this._getTiledPixelBounds(s),S=this._pxBoundsToTileRange(p),I=S.getCenter(),z=[],et=this.options.keepBuffer,st=new it(S.getBottomLeft().subtract([et,-et]),S.getTopRight().add([et,-et]));if(!(isFinite(S.min.x)&&isFinite(S.min.y)&&isFinite(S.max.x)&&isFinite(S.max.y)))throw new Error("Attempted to load an infinite number of tiles");for(var vt in this._tiles){var Ht=this._tiles[vt].coords;(Ht.z!==this._tileZoom||!st.contains(new Y(Ht.x,Ht.y)))&&(this._tiles[vt].current=!1)}if(Math.abs(h-this._tileZoom)>1){this._setView(s,h);return}for(var le=S.min.y;le<=S.max.y;le++)for(var Te=S.min.x;Te<=S.max.x;Te++){var Xn=new Y(Te,le);if(Xn.z=this._tileZoom,!!this._isValidTile(Xn)){var An=this._tiles[this._tileCoordsToKey(Xn)];An?An.current=!0:z.push(Xn)}}if(z.sort(function(ii,po){return ii.distanceTo(I)-po.distanceTo(I)}),z.length!==0){this._loading||(this._loading=!0,this.fire("loading"));var Ei=document.createDocumentFragment();for(Te=0;Te<z.length;Te++)this._addTile(z[Te],Ei);this._level.el.appendChild(Ei)}}}},_isValidTile:function(s){var a=this._map.options.crs;if(!a.infinite){var h=this._globalTileRange;if(!a.wrapLng&&(s.x<h.min.x||s.x>h.max.x)||!a.wrapLat&&(s.y<h.min.y||s.y>h.max.y))return!1}if(!this.options.bounds)return!0;var p=this._tileCoordsToBounds(s);return bt(this.options.bounds).overlaps(p)},_keyToBounds:function(s){return this._tileCoordsToBounds(this._keyToTileCoords(s))},_tileCoordsToNwSe:function(s){var a=this._map,h=this.getTileSize(),p=s.scaleBy(h),S=p.add(h),I=a.unproject(p,s.z),z=a.unproject(S,s.z);return[I,z]},_tileCoordsToBounds:function(s){var a=this._tileCoordsToNwSe(s),h=new xt(a[0],a[1]);return this.options.noWrap||(h=this._map.wrapLatLngBounds(h)),h},_tileCoordsToKey:function(s){return s.x+":"+s.y+":"+s.z},_keyToTileCoords:function(s){var a=s.split(":"),h=new Y(+a[0],+a[1]);return h.z=+a[2],h},_removeTile:function(s){var a=this._tiles[s];a&&(q(a.el),delete this._tiles[s],this.fire("tileunload",{tile:a.el,coords:this._keyToTileCoords(s)}))},_initTile:function(s){pt(s,"leaflet-tile");var a=this.getTileSize();s.style.width=a.x+"px",s.style.height=a.y+"px",s.onselectstart=d,s.onmousemove=d,ot.ielt9&&this.options.opacity<1&&kt(s,this.options.opacity)},_addTile:function(s,a){var h=this._getTilePos(s),p=this._tileCoordsToKey(s),S=this.createTile(this._wrapCoords(s),r(this._tileReady,this,s));this._initTile(S),this.createTile.length<2&&F(r(this._tileReady,this,s,null,S)),he(S,h),this._tiles[p]={el:S,coords:s,current:!0},a.appendChild(S),this.fire("tileloadstart",{tile:S,coords:s})},_tileReady:function(s,a,h){a&&this.fire("tileerror",{error:a,tile:h,coords:s});var p=this._tileCoordsToKey(s);h=this._tiles[p],h&&(h.loaded=+new Date,this._map._fadeAnimated?(kt(h.el,0),D(this._fadeFrame),this._fadeFrame=F(this._updateOpacity,this)):(h.active=!0,this._pruneTiles()),a||(pt(h.el,"leaflet-tile-loaded"),this.fire("tileload",{tile:h.el,coords:s})),this._noTilesToLoad()&&(this._loading=!1,this.fire("load"),ot.ielt9||!this._map._fadeAnimated?F(this._pruneTiles,this):setTimeout(r(this._pruneTiles,this),250)))},_getTilePos:function(s){return s.scaleBy(this.getTileSize()).subtract(this._level.origin)},_wrapCoords:function(s){var a=new Y(this._wrapX?u(s.x,this._wrapX):s.x,this._wrapY?u(s.y,this._wrapY):s.y);return a.z=s.z,a},_pxBoundsToTileRange:function(s){var a=this.getTileSize();return new it(s.min.unscaleBy(a).floor(),s.max.unscaleBy(a).ceil().subtract([1,1]))},_noTilesToLoad:function(){for(var s in this._tiles)if(!this._tiles[s].loaded)return!1;return!0}});function iy(s){return new Ba(s)}var fo=Ba.extend({options:{minZoom:0,maxZoom:18,subdomains:"abc",errorTileUrl:"",zoomOffset:0,tms:!1,zoomReverse:!1,detectRetina:!1,crossOrigin:!1,referrerPolicy:!1},initialize:function(s,a){this._url=s,a=_(this,a),a.detectRetina&&ot.retina&&a.maxZoom>0?(a.tileSize=Math.floor(a.tileSize/2),a.zoomReverse?(a.zoomOffset--,a.minZoom=Math.min(a.maxZoom,a.minZoom+1)):(a.zoomOffset++,a.maxZoom=Math.max(a.minZoom,a.maxZoom-1)),a.minZoom=Math.max(0,a.minZoom)):a.zoomReverse?a.minZoom=Math.min(a.maxZoom,a.minZoom):a.maxZoom=Math.max(a.minZoom,a.maxZoom),typeof a.subdomains=="string"&&(a.subdomains=a.subdomains.split("")),this.on("tileunload",this._onTileRemove)},setUrl:function(s,a){return this._url===s&&a===void 0&&(a=!0),this._url=s,a||this.redraw(),this},createTile:function(s,a){var h=document.createElement("img");return te(h,"load",r(this._tileOnLoad,this,a,h)),te(h,"error",r(this._tileOnError,this,a,h)),(this.options.crossOrigin||this.options.crossOrigin==="")&&(h.crossOrigin=this.options.crossOrigin===!0?"":this.options.crossOrigin),typeof this.options.referrerPolicy=="string"&&(h.referrerPolicy=this.options.referrerPolicy),h.alt="",h.src=this.getTileUrl(s),h},getTileUrl:function(s){var a={r:ot.retina?"@2x":"",s:this._getSubdomain(s),x:s.x,y:s.y,z:this._getZoomForUrl()};if(this._map&&!this._map.options.crs.infinite){var h=this._globalTileRange.max.y-s.y;this.options.tms&&(a.y=h),a["-y"]=h}return v(this._url,e(a,this.options))},_tileOnLoad:function(s,a){ot.ielt9?setTimeout(r(s,this,null,a),0):s(null,a)},_tileOnError:function(s,a,h){var p=this.options.errorTileUrl;p&&a.getAttribute("src")!==p&&(a.src=p),s(h,a)},_onTileRemove:function(s){s.tile.onload=null},_getZoomForUrl:function(){var s=this._tileZoom,a=this.options.maxZoom,h=this.options.zoomReverse,p=this.options.zoomOffset;return h&&(s=a-s),s+p},_getSubdomain:function(s){var a=Math.abs(s.x+s.y)%this.options.subdomains.length;return this.options.subdomains[a]},_abortLoading:function(){var s,a;for(s in this._tiles)if(this._tiles[s].coords.z!==this._tileZoom&&(a=this._tiles[s].el,a.onload=d,a.onerror=d,!a.complete)){a.src=C;var h=this._tiles[s].coords;q(a),delete this._tiles[s],this.fire("tileabort",{tile:a,coords:h})}},_removeTile:function(s){var a=this._tiles[s];if(a)return a.el.setAttribute("src",C),Ba.prototype._removeTile.call(this,s)},_tileReady:function(s,a,h){if(!(!this._map||h&&h.getAttribute("src")===C))return Ba.prototype._tileReady.call(this,s,a,h)}});function sg(s,a){return new fo(s,a)}var rg=fo.extend({defaultWmsParams:{service:"WMS",request:"GetMap",layers:"",styles:"",format:"image/jpeg",transparent:!1,version:"1.1.1"},options:{crs:null,uppercase:!1},initialize:function(s,a){this._url=s;var h=e({},this.defaultWmsParams);for(var p in a)p in this.options||(h[p]=a[p]);a=_(this,a);var S=a.detectRetina&&ot.retina?2:1,I=this.getTileSize();h.width=I.x*S,h.height=I.y*S,this.wmsParams=h},onAdd:function(s){this._crs=this.options.crs||s.options.crs,this._wmsVersion=parseFloat(this.wmsParams.version);var a=this._wmsVersion>=1.3?"crs":"srs";this.wmsParams[a]=this._crs.code,fo.prototype.onAdd.call(this,s)},getTileUrl:function(s){var a=this._tileCoordsToNwSe(s),h=this._crs,p=ct(h.project(a[0]),h.project(a[1])),S=p.min,I=p.max,z=(this._wmsVersion>=1.3&&this._crs===Km?[S.y,S.x,I.y,I.x]:[S.x,S.y,I.x,I.y]).join(","),et=fo.prototype.getTileUrl.call(this,s);return et+M(this.wmsParams,et,this.options.uppercase)+(this.options.uppercase?"&BBOX=":"&bbox=")+z},setParams:function(s,a){return e(this.wmsParams,s),a||this.redraw(),this}});function sy(s,a){return new rg(s,a)}fo.WMS=rg,sg.wms=sy;var Es=Oi.extend({options:{padding:.1},initialize:function(s){_(this,s),l(this),this._layers=this._layers||{}},onAdd:function(){this._container||(this._initContainer(),pt(this._container,"leaflet-zoom-animated")),this.getPane().appendChild(this._container),this._update(),this.on("update",this._updatePaths,this)},onRemove:function(){this.off("update",this._updatePaths,this),this._destroyContainer()},getEvents:function(){var s={viewreset:this._reset,zoom:this._onZoom,moveend:this._update,zoomend:this._onZoomEnd};return this._zoomAnimated&&(s.zoomanim=this._onAnimZoom),s},_onAnimZoom:function(s){this._updateTransform(s.center,s.zoom)},_onZoom:function(){this._updateTransform(this._map.getCenter(),this._map.getZoom())},_updateTransform:function(s,a){var h=this._map.getZoomScale(a,this._zoom),p=this._map.getSize().multiplyBy(.5+this.options.padding),S=this._map.project(this._center,a),I=p.multiplyBy(-h).add(S).subtract(this._map._getNewPixelOrigin(s,a));ot.any3d?Oe(this._container,I,h):he(this._container,I)},_reset:function(){this._update(),this._updateTransform(this._center,this._zoom);for(var s in this._layers)this._layers[s]._reset()},_onZoomEnd:function(){for(var s in this._layers)this._layers[s]._project()},_updatePaths:function(){for(var s in this._layers)this._layers[s]._update()},_update:function(){var s=this.options.padding,a=this._map.getSize(),h=this._map.containerPointToLayerPoint(a.multiplyBy(-s)).round();this._bounds=new it(h,h.add(a.multiplyBy(1+s*2)).round()),this._center=this._map.getCenter(),this._zoom=this._map.getZoom()}}),og=Es.extend({options:{tolerance:0},getEvents:function(){var s=Es.prototype.getEvents.call(this);return s.viewprereset=this._onViewPreReset,s},_onViewPreReset:function(){this._postponeUpdatePaths=!0},onAdd:function(){Es.prototype.onAdd.call(this),this._draw()},_initContainer:function(){var s=this._container=document.createElement("canvas");te(s,"mousemove",this._onMouseMove,this),te(s,"click dblclick mousedown mouseup contextmenu",this._onClick,this),te(s,"mouseout",this._handleMouseOut,this),s._leaflet_disable_events=!0,this._ctx=s.getContext("2d")},_destroyContainer:function(){D(this._redrawRequest),delete this._ctx,q(this._container),Ye(this._container),delete this._container},_updatePaths:function(){if(!this._postponeUpdatePaths){var s;this._redrawBounds=null;for(var a in this._layers)s=this._layers[a],s._update();this._redraw()}},_update:function(){if(!(this._map._animatingZoom&&this._bounds)){Es.prototype._update.call(this);var s=this._bounds,a=this._container,h=s.getSize(),p=ot.retina?2:1;he(a,s.min),a.width=p*h.x,a.height=p*h.y,a.style.width=h.x+"px",a.style.height=h.y+"px",ot.retina&&this._ctx.scale(2,2),this._ctx.translate(-s.min.x,-s.min.y),this.fire("update")}},_reset:function(){Es.prototype._reset.call(this),this._postponeUpdatePaths&&(this._postponeUpdatePaths=!1,this._updatePaths())},_initPath:function(s){this._updateDashArray(s),this._layers[l(s)]=s;var a=s._order={layer:s,prev:this._drawLast,next:null};this._drawLast&&(this._drawLast.next=a),this._drawLast=a,this._drawFirst=this._drawFirst||this._drawLast},_addPath:function(s){this._requestRedraw(s)},_removePath:function(s){var a=s._order,h=a.next,p=a.prev;h?h.prev=p:this._drawLast=p,p?p.next=h:this._drawFirst=h,delete s._order,delete this._layers[l(s)],this._requestRedraw(s)},_updatePath:function(s){this._extendRedrawBounds(s),s._project(),s._update(),this._requestRedraw(s)},_updateStyle:function(s){this._updateDashArray(s),this._requestRedraw(s)},_updateDashArray:function(s){if(typeof s.options.dashArray=="string"){var a=s.options.dashArray.split(/[, ]+/),h=[],p,S;for(S=0;S<a.length;S++){if(p=Number(a[S]),isNaN(p))return;h.push(p)}s.options._dashArray=h}else s.options._dashArray=s.options.dashArray},_requestRedraw:function(s){this._map&&(this._extendRedrawBounds(s),this._redrawRequest=this._redrawRequest||F(this._redraw,this))},_extendRedrawBounds:function(s){if(s._pxBounds){var a=(s.options.weight||0)+1;this._redrawBounds=this._redrawBounds||new it,this._redrawBounds.extend(s._pxBounds.min.subtract([a,a])),this._redrawBounds.extend(s._pxBounds.max.add([a,a]))}},_redraw:function(){this._redrawRequest=null,this._redrawBounds&&(this._redrawBounds.min._floor(),this._redrawBounds.max._ceil()),this._clear(),this._draw(),this._redrawBounds=null},_clear:function(){var s=this._redrawBounds;if(s){var a=s.getSize();this._ctx.clearRect(s.min.x,s.min.y,a.x,a.y)}else this._ctx.save(),this._ctx.setTransform(1,0,0,1,0,0),this._ctx.clearRect(0,0,this._container.width,this._container.height),this._ctx.restore()},_draw:function(){var s,a=this._redrawBounds;if(this._ctx.save(),a){var h=a.getSize();this._ctx.beginPath(),this._ctx.rect(a.min.x,a.min.y,h.x,h.y),this._ctx.clip()}this._drawing=!0;for(var p=this._drawFirst;p;p=p.next)s=p.layer,(!a||s._pxBounds&&s._pxBounds.intersects(a))&&s._updatePath();this._drawing=!1,this._ctx.restore()},_updatePoly:function(s,a){if(this._drawing){var h,p,S,I,z=s._parts,et=z.length,st=this._ctx;if(et){for(st.beginPath(),h=0;h<et;h++){for(p=0,S=z[h].length;p<S;p++)I=z[h][p],st[p?"lineTo":"moveTo"](I.x,I.y);a&&st.closePath()}this._fillStroke(st,s)}}},_updateCircle:function(s){if(!(!this._drawing||s._empty())){var a=s._point,h=this._ctx,p=Math.max(Math.round(s._radius),1),S=(Math.max(Math.round(s._radiusY),1)||p)/p;S!==1&&(h.save(),h.scale(1,S)),h.beginPath(),h.arc(a.x,a.y/S,p,0,Math.PI*2,!1),S!==1&&h.restore(),this._fillStroke(h,s)}},_fillStroke:function(s,a){var h=a.options;h.fill&&(s.globalAlpha=h.fillOpacity,s.fillStyle=h.fillColor||h.color,s.fill(h.fillRule||"evenodd")),h.stroke&&h.weight!==0&&(s.setLineDash&&s.setLineDash(a.options&&a.options._dashArray||[]),s.globalAlpha=h.opacity,s.lineWidth=h.weight,s.strokeStyle=h.color,s.lineCap=h.lineCap,s.lineJoin=h.lineJoin,s.stroke())},_onClick:function(s){for(var a=this._map.mouseEventToLayerPoint(s),h,p,S=this._drawFirst;S;S=S.next)h=S.layer,h.options.interactive&&h._containsPoint(a)&&(!(s.type==="click"||s.type==="preclick")||!this._map._draggableMoved(h))&&(p=h);this._fireEvent(p?[p]:!1,s)},_onMouseMove:function(s){if(!(!this._map||this._map.dragging.moving()||this._map._animatingZoom)){var a=this._map.mouseEventToLayerPoint(s);this._handleMouseHover(s,a)}},_handleMouseOut:function(s){var a=this._hoveredLayer;a&&(Ut(this._container,"leaflet-interactive"),this._fireEvent([a],s,"mouseout"),this._hoveredLayer=null,this._mouseHoverThrottled=!1)},_handleMouseHover:function(s,a){if(!this._mouseHoverThrottled){for(var h,p,S=this._drawFirst;S;S=S.next)h=S.layer,h.options.interactive&&h._containsPoint(a)&&(p=h);p!==this._hoveredLayer&&(this._handleMouseOut(s),p&&(pt(this._container,"leaflet-interactive"),this._fireEvent([p],s,"mouseover"),this._hoveredLayer=p)),this._fireEvent(this._hoveredLayer?[this._hoveredLayer]:!1,s),this._mouseHoverThrottled=!0,setTimeout(r(function(){this._mouseHoverThrottled=!1},this),32)}},_fireEvent:function(s,a,h){this._map._fireDOMEvent(a,h||a.type,s)},_bringToFront:function(s){var a=s._order;if(a){var h=a.next,p=a.prev;if(h)h.prev=p;else return;p?p.next=h:h&&(this._drawFirst=h),a.prev=this._drawLast,this._drawLast.next=a,a.next=null,this._drawLast=a,this._requestRedraw(s)}},_bringToBack:function(s){var a=s._order;if(a){var h=a.next,p=a.prev;if(p)p.next=h;else return;h?h.prev=p:p&&(this._drawLast=p),a.prev=null,a.next=this._drawFirst,this._drawFirst.prev=a,this._drawFirst=a,this._requestRedraw(s)}}});function ag(s){return ot.canvas?new og(s):null}var za=(function(){try{return document.namespaces.add("lvml","urn:schemas-microsoft-com:vml"),function(s){return document.createElement("<lvml:"+s+' class="lvml">')}}catch{}return function(s){return document.createElement("<"+s+' xmlns="urn:schemas-microsoft.com:vml" class="lvml">')}})(),ry={_initContainer:function(){this._container=$("div","leaflet-vml-container")},_update:function(){this._map._animatingZoom||(Es.prototype._update.call(this),this.fire("update"))},_initPath:function(s){var a=s._container=za("shape");pt(a,"leaflet-vml-shape "+(this.options.className||"")),a.coordsize="1 1",s._path=za("path"),a.appendChild(s._path),this._updateStyle(s),this._layers[l(s)]=s},_addPath:function(s){var a=s._container;this._container.appendChild(a),s.options.interactive&&s.addInteractiveTarget(a)},_removePath:function(s){var a=s._container;q(a),s.removeInteractiveTarget(a),delete this._layers[l(s)]},_updateStyle:function(s){var a=s._stroke,h=s._fill,p=s.options,S=s._container;S.stroked=!!p.stroke,S.filled=!!p.fill,p.stroke?(a||(a=s._stroke=za("stroke")),S.appendChild(a),a.weight=p.weight+"px",a.color=p.color,a.opacity=p.opacity,p.dashArray?a.dashStyle=y(p.dashArray)?p.dashArray.join(" "):p.dashArray.replace(/( *, *)/g," "):a.dashStyle="",a.endcap=p.lineCap.replace("butt","flat"),a.joinstyle=p.lineJoin):a&&(S.removeChild(a),s._stroke=null),p.fill?(h||(h=s._fill=za("fill")),S.appendChild(h),h.color=p.fillColor||p.color,h.opacity=p.fillOpacity):h&&(S.removeChild(h),s._fill=null)},_updateCircle:function(s){var a=s._point.round(),h=Math.round(s._radius),p=Math.round(s._radiusY||h);this._setPath(s,s._empty()?"M0 0":"AL "+a.x+","+a.y+" "+h+","+p+" 0,"+65535*360)},_setPath:function(s,a){s._path.v=a},_bringToFront:function(s){wt(s._container)},_bringToBack:function(s){Vt(s._container)}},kc=ot.vml?za:Ae,ka=Es.extend({_initContainer:function(){this._container=kc("svg"),this._container.setAttribute("pointer-events","none"),this._rootGroup=kc("g"),this._container.appendChild(this._rootGroup)},_destroyContainer:function(){q(this._container),Ye(this._container),delete this._container,delete this._rootGroup,delete this._svgSize},_update:function(){if(!(this._map._animatingZoom&&this._bounds)){Es.prototype._update.call(this);var s=this._bounds,a=s.getSize(),h=this._container;(!this._svgSize||!this._svgSize.equals(a))&&(this._svgSize=a,h.setAttribute("width",a.x),h.setAttribute("height",a.y)),he(h,s.min),h.setAttribute("viewBox",[s.min.x,s.min.y,a.x,a.y].join(" ")),this.fire("update")}},_initPath:function(s){var a=s._path=kc("path");s.options.className&&pt(a,s.options.className),s.options.interactive&&pt(a,"leaflet-interactive"),this._updateStyle(s),this._layers[l(s)]=s},_addPath:function(s){this._rootGroup||this._initContainer(),this._rootGroup.appendChild(s._path),s.addInteractiveTarget(s._path)},_removePath:function(s){q(s._path),s.removeInteractiveTarget(s._path),delete this._layers[l(s)]},_updatePath:function(s){s._project(),s._update()},_updateStyle:function(s){var a=s._path,h=s.options;a&&(h.stroke?(a.setAttribute("stroke",h.color),a.setAttribute("stroke-opacity",h.opacity),a.setAttribute("stroke-width",h.weight),a.setAttribute("stroke-linecap",h.lineCap),a.setAttribute("stroke-linejoin",h.lineJoin),h.dashArray?a.setAttribute("stroke-dasharray",h.dashArray):a.removeAttribute("stroke-dasharray"),h.dashOffset?a.setAttribute("stroke-dashoffset",h.dashOffset):a.removeAttribute("stroke-dashoffset")):a.setAttribute("stroke","none"),h.fill?(a.setAttribute("fill",h.fillColor||h.color),a.setAttribute("fill-opacity",h.fillOpacity),a.setAttribute("fill-rule",h.fillRule||"evenodd")):a.setAttribute("fill","none"))},_updatePoly:function(s,a){this._setPath(s,ft(s._parts,a))},_updateCircle:function(s){var a=s._point,h=Math.max(Math.round(s._radius),1),p=Math.max(Math.round(s._radiusY),1)||h,S="a"+h+","+p+" 0 1,0 ",I=s._empty()?"M0 0":"M"+(a.x-h)+","+a.y+S+h*2+",0 "+S+-h*2+",0 ";this._setPath(s,I)},_setPath:function(s,a){s._path.setAttribute("d",a)},_bringToFront:function(s){wt(s._path)},_bringToBack:function(s){Vt(s._path)}});ot.vml&&ka.include(ry);function lg(s){return ot.svg||ot.vml?new ka(s):null}Ue.include({getRenderer:function(s){var a=s.options.renderer||this._getPaneRenderer(s.options.pane)||this.options.renderer||this._renderer;return a||(a=this._renderer=this._createRenderer()),this.hasLayer(a)||this.addLayer(a),a},_getPaneRenderer:function(s){if(s==="overlayPane"||s===void 0)return!1;var a=this._paneRenderers[s];return a===void 0&&(a=this._createRenderer({pane:s}),this._paneRenderers[s]=a),a},_createRenderer:function(s){return this.options.preferCanvas&&ag(s)||lg(s)}});var cg=ho.extend({initialize:function(s,a){ho.prototype.initialize.call(this,this._boundsToLatLngs(s),a)},setBounds:function(s){return this.setLatLngs(this._boundsToLatLngs(s))},_boundsToLatLngs:function(s){return s=bt(s),[s.getSouthWest(),s.getNorthWest(),s.getNorthEast(),s.getSouthEast()]}});function oy(s,a){return new cg(s,a)}ka.create=kc,ka.pointsToPath=ft,Ts.geometryToLayer=Nc,Ts.coordsToLatLng=Qd,Ts.coordsToLatLngs=Dc,Ts.latLngToCoords=tf,Ts.latLngsToCoords=Oc,Ts.getFeature=uo,Ts.asFeature=Uc,Ue.mergeOptions({boxZoom:!0});var hg=$i.extend({initialize:function(s){this._map=s,this._container=s._container,this._pane=s._panes.overlayPane,this._resetStateTimeout=0,s.on("unload",this._destroy,this)},addHooks:function(){te(this._container,"mousedown",this._onMouseDown,this)},removeHooks:function(){Ye(this._container,"mousedown",this._onMouseDown,this)},moved:function(){return this._moved},_destroy:function(){q(this._pane),delete this._pane},_resetState:function(){this._resetStateTimeout=0,this._moved=!1},_clearDeferredResetState:function(){this._resetStateTimeout!==0&&(clearTimeout(this._resetStateTimeout),this._resetStateTimeout=0)},_onMouseDown:function(s){if(!s.shiftKey||s.which!==1&&s.button!==1)return!1;this._clearDeferredResetState(),this._resetState(),Wt(),yn(),this._startPoint=this._map.mouseEventToContainerPoint(s),te(document,{contextmenu:Rr,mousemove:this._onMouseMove,mouseup:this._onMouseUp,keydown:this._onKeyDown},this)},_onMouseMove:function(s){this._moved||(this._moved=!0,this._box=$("div","leaflet-zoom-box",this._container),pt(this._container,"leaflet-crosshair"),this._map.fire("boxzoomstart")),this._point=this._map.mouseEventToContainerPoint(s);var a=new it(this._point,this._startPoint),h=a.getSize();he(this._box,a.min),this._box.style.width=h.x+"px",this._box.style.height=h.y+"px"},_finish:function(){this._moved&&(q(this._box),Ut(this._container,"leaflet-crosshair")),pn(),$s(),Ye(document,{contextmenu:Rr,mousemove:this._onMouseMove,mouseup:this._onMouseUp,keydown:this._onKeyDown},this)},_onMouseUp:function(s){if(!(s.which!==1&&s.button!==1)&&(this._finish(),!!this._moved)){this._clearDeferredResetState(),this._resetStateTimeout=setTimeout(r(this._resetState,this),0);var a=new xt(this._map.containerPointToLatLng(this._startPoint),this._map.containerPointToLatLng(this._point));this._map.fitBounds(a).fire("boxzoomend",{boxZoomBounds:a})}},_onKeyDown:function(s){s.keyCode===27&&(this._finish(),this._clearDeferredResetState(),this._resetState())}});Ue.addInitHook("addHandler","boxZoom",hg),Ue.mergeOptions({doubleClickZoom:!0});var ug=$i.extend({addHooks:function(){this._map.on("dblclick",this._onDoubleClick,this)},removeHooks:function(){this._map.off("dblclick",this._onDoubleClick,this)},_onDoubleClick:function(s){var a=this._map,h=a.getZoom(),p=a.options.zoomDelta,S=s.originalEvent.shiftKey?h-p:h+p;a.options.doubleClickZoom==="center"?a.setZoom(S):a.setZoomAround(s.containerPoint,S)}});Ue.addInitHook("addHandler","doubleClickZoom",ug),Ue.mergeOptions({dragging:!0,inertia:!0,inertiaDeceleration:3400,inertiaMaxSpeed:1/0,easeLinearity:.2,worldCopyJump:!1,maxBoundsViscosity:0});var dg=$i.extend({addHooks:function(){if(!this._draggable){var s=this._map;this._draggable=new Js(s._mapPane,s._container),this._draggable.on({dragstart:this._onDragStart,drag:this._onDrag,dragend:this._onDragEnd},this),this._draggable.on("predrag",this._onPreDragLimit,this),s.options.worldCopyJump&&(this._draggable.on("predrag",this._onPreDragWrap,this),s.on("zoomend",this._onZoomEnd,this),s.whenReady(this._onZoomEnd,this))}pt(this._map._container,"leaflet-grab leaflet-touch-drag"),this._draggable.enable(),this._positions=[],this._times=[]},removeHooks:function(){Ut(this._map._container,"leaflet-grab"),Ut(this._map._container,"leaflet-touch-drag"),this._draggable.disable()},moved:function(){return this._draggable&&this._draggable._moved},moving:function(){return this._draggable&&this._draggable._moving},_onDragStart:function(){var s=this._map;if(s._stop(),this._map.options.maxBounds&&this._map.options.maxBoundsViscosity){var a=bt(this._map.options.maxBounds);this._offsetLimit=ct(this._map.latLngToContainerPoint(a.getNorthWest()).multiplyBy(-1),this._map.latLngToContainerPoint(a.getSouthEast()).multiplyBy(-1).add(this._map.getSize())),this._viscosity=Math.min(1,Math.max(0,this._map.options.maxBoundsViscosity))}else this._offsetLimit=null;s.fire("movestart").fire("dragstart"),s.options.inertia&&(this._positions=[],this._times=[])},_onDrag:function(s){if(this._map.options.inertia){var a=this._lastTime=+new Date,h=this._lastPos=this._draggable._absPos||this._draggable._newPos;this._positions.push(h),this._times.push(a),this._prunePositions(a)}this._map.fire("move",s).fire("drag",s)},_prunePositions:function(s){for(;this._positions.length>1&&s-this._times[0]>50;)this._positions.shift(),this._times.shift()},_onZoomEnd:function(){var s=this._map.getSize().divideBy(2),a=this._map.latLngToLayerPoint([0,0]);this._initialWorldOffset=a.subtract(s).x,this._worldWidth=this._map.getPixelWorldBounds().getSize().x},_viscousLimit:function(s,a){return s-(s-a)*this._viscosity},_onPreDragLimit:function(){if(!(!this._viscosity||!this._offsetLimit)){var s=this._draggable._newPos.subtract(this._draggable._startPos),a=this._offsetLimit;s.x<a.min.x&&(s.x=this._viscousLimit(s.x,a.min.x)),s.y<a.min.y&&(s.y=this._viscousLimit(s.y,a.min.y)),s.x>a.max.x&&(s.x=this._viscousLimit(s.x,a.max.x)),s.y>a.max.y&&(s.y=this._viscousLimit(s.y,a.max.y)),this._draggable._newPos=this._draggable._startPos.add(s)}},_onPreDragWrap:function(){var s=this._worldWidth,a=Math.round(s/2),h=this._initialWorldOffset,p=this._draggable._newPos.x,S=(p-a+h)%s+a-h,I=(p+a+h)%s-a-h,z=Math.abs(S+h)<Math.abs(I+h)?S:I;this._draggable._absPos=this._draggable._newPos.clone(),this._draggable._newPos.x=z},_onDragEnd:function(s){var a=this._map,h=a.options,p=!h.inertia||s.noInertia||this._times.length<2;if(a.fire("dragend",s),p)a.fire("moveend");else{this._prunePositions(+new Date);var S=this._lastPos.subtract(this._positions[0]),I=(this._lastTime-this._times[0])/1e3,z=h.easeLinearity,et=S.multiplyBy(z/I),st=et.distanceTo([0,0]),vt=Math.min(h.inertiaMaxSpeed,st),Ht=et.multiplyBy(vt/st),le=vt/(h.inertiaDeceleration*z),Te=Ht.multiplyBy(-le/2).round();!Te.x&&!Te.y?a.fire("moveend"):(Te=a._limitOffset(Te,a.options.maxBounds),F(function(){a.panBy(Te,{duration:le,easeLinearity:z,noMoveStart:!0,animate:!0})}))}}});Ue.addInitHook("addHandler","dragging",dg),Ue.mergeOptions({keyboard:!0,keyboardPanDelta:80});var fg=$i.extend({keyCodes:{left:[37],right:[39],down:[40],up:[38],zoomIn:[187,107,61,171],zoomOut:[189,109,54,173]},initialize:function(s){this._map=s,this._setPanDelta(s.options.keyboardPanDelta),this._setZoomDelta(s.options.zoomDelta)},addHooks:function(){var s=this._map._container;s.tabIndex<=0&&(s.tabIndex="0"),te(s,{focus:this._onFocus,blur:this._onBlur,mousedown:this._onMouseDown},this),this._map.on({focus:this._addHooks,blur:this._removeHooks},this)},removeHooks:function(){this._removeHooks(),Ye(this._map._container,{focus:this._onFocus,blur:this._onBlur,mousedown:this._onMouseDown},this),this._map.off({focus:this._addHooks,blur:this._removeHooks},this)},_onMouseDown:function(){if(!this._focused){var s=document.body,a=document.documentElement,h=s.scrollTop||a.scrollTop,p=s.scrollLeft||a.scrollLeft;this._map._container.focus(),window.scrollTo(p,h)}},_onFocus:function(){this._focused=!0,this._map.fire("focus")},_onBlur:function(){this._focused=!1,this._map.fire("blur")},_setPanDelta:function(s){var a=this._panKeys={},h=this.keyCodes,p,S;for(p=0,S=h.left.length;p<S;p++)a[h.left[p]]=[-1*s,0];for(p=0,S=h.right.length;p<S;p++)a[h.right[p]]=[s,0];for(p=0,S=h.down.length;p<S;p++)a[h.down[p]]=[0,s];for(p=0,S=h.up.length;p<S;p++)a[h.up[p]]=[0,-1*s]},_setZoomDelta:function(s){var a=this._zoomKeys={},h=this.keyCodes,p,S;for(p=0,S=h.zoomIn.length;p<S;p++)a[h.zoomIn[p]]=s;for(p=0,S=h.zoomOut.length;p<S;p++)a[h.zoomOut[p]]=-s},_addHooks:function(){te(document,"keydown",this._onKeyDown,this)},_removeHooks:function(){Ye(document,"keydown",this._onKeyDown,this)},_onKeyDown:function(s){if(!(s.altKey||s.ctrlKey||s.metaKey)){var a=s.keyCode,h=this._map,p;if(a in this._panKeys){if(!h._panAnim||!h._panAnim._inProgress)if(p=this._panKeys[a],s.shiftKey&&(p=j(p).multiplyBy(3)),h.options.maxBounds&&(p=h._limitOffset(j(p),h.options.maxBounds)),h.options.worldCopyJump){var S=h.wrapLatLng(h.unproject(h.project(h.getCenter()).add(p)));h.panTo(S)}else h.panBy(p)}else if(a in this._zoomKeys)h.setZoom(h.getZoom()+(s.shiftKey?3:1)*this._zoomKeys[a]);else if(a===27&&h._popup&&h._popup.options.closeOnEscapeKey)h.closePopup();else return;Rr(s)}}});Ue.addInitHook("addHandler","keyboard",fg),Ue.mergeOptions({scrollWheelZoom:!0,wheelDebounceTime:40,wheelPxPerZoomLevel:60});var pg=$i.extend({addHooks:function(){te(this._map._container,"wheel",this._onWheelScroll,this),this._delta=0},removeHooks:function(){Ye(this._map._container,"wheel",this._onWheelScroll,this)},_onWheelScroll:function(s){var a=Bm(s),h=this._map.options.wheelDebounceTime;this._delta+=a,this._lastMousePos=this._map.mouseEventToContainerPoint(s),this._startTime||(this._startTime=+new Date);var p=Math.max(h-(+new Date-this._startTime),0);clearTimeout(this._timer),this._timer=setTimeout(r(this._performZoom,this),p),Rr(s)},_performZoom:function(){var s=this._map,a=s.getZoom(),h=this._map.options.zoomSnap||0;s._stop();var p=this._delta/(this._map.options.wheelPxPerZoomLevel*4),S=4*Math.log(2/(1+Math.exp(-Math.abs(p))))/Math.LN2,I=h?Math.ceil(S/h)*h:S,z=s._limitZoom(a+(this._delta>0?I:-I))-a;this._delta=0,this._startTime=null,z&&(s.options.scrollWheelZoom==="center"?s.setZoom(a+z):s.setZoomAround(this._lastMousePos,a+z))}});Ue.addInitHook("addHandler","scrollWheelZoom",pg);var ay=600;Ue.mergeOptions({tapHold:ot.touchNative&&ot.safari&&ot.mobile,tapTolerance:15});var mg=$i.extend({addHooks:function(){te(this._map._container,"touchstart",this._onDown,this)},removeHooks:function(){Ye(this._map._container,"touchstart",this._onDown,this)},_onDown:function(s){if(clearTimeout(this._holdTimeout),s.touches.length===1){var a=s.touches[0];this._startPos=this._newPos=new Y(a.clientX,a.clientY),this._holdTimeout=setTimeout(r(function(){this._cancel(),this._isTapValid()&&(te(document,"touchend",Ln),te(document,"touchend touchcancel",this._cancelClickPrevent),this._simulateEvent("contextmenu",a))},this),ay),te(document,"touchend touchcancel contextmenu",this._cancel,this),te(document,"touchmove",this._onMove,this)}},_cancelClickPrevent:function s(){Ye(document,"touchend",Ln),Ye(document,"touchend touchcancel",s)},_cancel:function(){clearTimeout(this._holdTimeout),Ye(document,"touchend touchcancel contextmenu",this._cancel,this),Ye(document,"touchmove",this._onMove,this)},_onMove:function(s){var a=s.touches[0];this._newPos=new Y(a.clientX,a.clientY)},_isTapValid:function(){return this._newPos.distanceTo(this._startPos)<=this._map.options.tapTolerance},_simulateEvent:function(s,a){var h=new MouseEvent(s,{bubbles:!0,cancelable:!0,view:window,screenX:a.screenX,screenY:a.screenY,clientX:a.clientX,clientY:a.clientY});h._simulated=!0,a.target.dispatchEvent(h)}});Ue.addInitHook("addHandler","tapHold",mg),Ue.mergeOptions({touchZoom:ot.touch,bounceAtZoomLimits:!0});var gg=$i.extend({addHooks:function(){pt(this._map._container,"leaflet-touch-zoom"),te(this._map._container,"touchstart",this._onTouchStart,this)},removeHooks:function(){Ut(this._map._container,"leaflet-touch-zoom"),Ye(this._map._container,"touchstart",this._onTouchStart,this)},_onTouchStart:function(s){var a=this._map;if(!(!s.touches||s.touches.length!==2||a._animatingZoom||this._zooming)){var h=a.mouseEventToContainerPoint(s.touches[0]),p=a.mouseEventToContainerPoint(s.touches[1]);this._centerPoint=a.getSize()._divideBy(2),this._startLatLng=a.containerPointToLatLng(this._centerPoint),a.options.touchZoom!=="center"&&(this._pinchStartLatLng=a.containerPointToLatLng(h.add(p)._divideBy(2))),this._startDist=h.distanceTo(p),this._startZoom=a.getZoom(),this._moved=!1,this._zooming=!0,a._stop(),te(document,"touchmove",this._onTouchMove,this),te(document,"touchend touchcancel",this._onTouchEnd,this),Ln(s)}},_onTouchMove:function(s){if(!(!s.touches||s.touches.length!==2||!this._zooming)){var a=this._map,h=a.mouseEventToContainerPoint(s.touches[0]),p=a.mouseEventToContainerPoint(s.touches[1]),S=h.distanceTo(p)/this._startDist;if(this._zoom=a.getScaleZoom(S,this._startZoom),!a.options.bounceAtZoomLimits&&(this._zoom<a.getMinZoom()&&S<1||this._zoom>a.getMaxZoom()&&S>1)&&(this._zoom=a._limitZoom(this._zoom)),a.options.touchZoom==="center"){if(this._center=this._startLatLng,S===1)return}else{var I=h._add(p)._divideBy(2)._subtract(this._centerPoint);if(S===1&&I.x===0&&I.y===0)return;this._center=a.unproject(a.project(this._pinchStartLatLng,this._zoom).subtract(I),this._zoom)}this._moved||(a._moveStart(!0,!1),this._moved=!0),D(this._animRequest);var z=r(a._move,a,this._center,this._zoom,{pinch:!0,round:!1},void 0);this._animRequest=F(z,this,!0),Ln(s)}},_onTouchEnd:function(){if(!this._moved||!this._zooming){this._zooming=!1;return}this._zooming=!1,D(this._animRequest),Ye(document,"touchmove",this._onTouchMove,this),Ye(document,"touchend touchcancel",this._onTouchEnd,this),this._map.options.zoomAnimation?this._map._animateZoom(this._center,this._map._limitZoom(this._zoom),!0,this._map.options.zoomSnap):this._map._resetView(this._center,this._map._limitZoom(this._zoom))}});Ue.addInitHook("addHandler","touchZoom",gg),Ue.BoxZoom=hg,Ue.DoubleClickZoom=ug,Ue.Drag=dg,Ue.Keyboard=fg,Ue.ScrollWheelZoom=pg,Ue.TapHold=mg,Ue.TouchZoom=gg,n.Bounds=it,n.Browser=ot,n.CRS=Tt,n.Canvas=og,n.Circle=jd,n.CircleMarker=Lc,n.Class=G,n.Control=Di,n.DivIcon=ig,n.DivOverlay=Ji,n.DomEvent=Tx,n.DomUtil=mn,n.Draggable=Js,n.Evented=J,n.FeatureGroup=bs,n.GeoJSON=Ts,n.GridLayer=Ba,n.Handler=$i,n.Icon=co,n.ImageOverlay=Fc,n.LatLng=Bt,n.LatLngBounds=xt,n.Layer=Oi,n.LayerGroup=lo,n.LineUtil=Bx,n.Map=Ue,n.Marker=Ic,n.Mixin=Lx,n.Path=Ks,n.Point=Y,n.PolyUtil=Nx,n.Polygon=ho,n.Polyline=ws,n.Popup=Bc,n.PosAnimation=zm,n.Projection=zx,n.Rectangle=cg,n.Renderer=Es,n.SVG=ka,n.SVGOverlay=ng,n.TileLayer=fo,n.Tooltip=zc,n.Transformation=Jt,n.Util=H,n.VideoOverlay=eg,n.bind=r,n.bounds=ct,n.canvas=ag,n.circle=qx,n.circleMarker=Zx,n.control=Oa,n.divIcon=ny,n.extend=e,n.featureGroup=Hx,n.geoJSON=tg,n.geoJson=Jx,n.gridLayer=iy,n.icon=Wx,n.imageOverlay=Kx,n.latLng=nt,n.latLngBounds=bt,n.layerGroup=Vx,n.map=Ex,n.marker=Xx,n.point=j,n.polygon=$x,n.polyline=Yx,n.popup=ty,n.rectangle=oy,n.setOptions=_,n.stamp=l,n.svg=lg,n.svgOverlay=Qx,n.tileLayer=sg,n.tooltip=ey,n.transformation=ze,n.version=t,n.videoOverlay=jx;var ly=window.L;n.noConflict=function(){return window.L=ly,this},window.L=n}))});async function Vv(n,t){let e=await fetch("https://photon.komoot.io/api/?limit=6&lang=en&q="+encodeURIComponent(n),{signal:t});if(!e.ok)throw Error("search");let i=new Set;return(await e.json()).features.map(r=>{let o=r.properties,l=[o.housenumber,o.street].filter(Boolean).join(" ")||o.name||"",c=[o.city||o.town||o.village||o.county,o.state,o.postcode,o.country].filter(Boolean).join(", ");return{line:l,rest:c,lat:r.geometry.coordinates[1],lon:r.geometry.coordinates[0]}}).filter(r=>{let o=r.line+r.rest;return!r.line||i.has(o)?!1:(i.add(o),!0)})}function Hv(n,t,e,i=19){let r=Ma.default.map(n,{zoomControl:!1,attributionControl:!0,minZoom:14,maxZoom:21,zoomSnap:.25,scrollWheelZoom:"center",touchZoom:"center",doubleClickZoom:"center"}).setView([t,e],19.5);return r.attributionControl.setPrefix(!1),Ma.default.control.zoom({position:"topright"}).addTo(r),Ma.default.tileLayer("https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}?blankTile=false",{maxNativeZoom:i,maxZoom:21,attribution:"Imagery: Esri, Maxar, Earthstar Geographics"}).addTo(r),new ResizeObserver(()=>r.invalidateSize()).observe(n),r}async function mm(n,t){for(let e of[21,20,19,18])try{let[i,r]=Xv(n,t,e);if((await fetch(Wv(e,Math.floor(i),Math.floor(r)))).ok)return e}catch{}return 17}async function gm(n,t,e){let r=document.createElement("canvas");r.width=r.height=2048;let o=r.getContext("2d");o.fillStyle="#39483a",o.fillRect(0,0,2048,2048),o.imageSmoothingQuality="high";let l=await mm(n,t),c=0;for(let u of[Math.min(l,18),l]){let[d,f]=Xv(n,t,u),g=e/Cd(n,u)/256,m=2048/(2*g),_=[];for(let M=Math.floor(d-g);M<=Math.floor(d+g);M++)for(let w=Math.floor(f-g);w<=Math.floor(f+g);w++)_.push(fetch(Wv(u,M,w)).then(async v=>{if(!v.ok)return;let y=await createImageBitmap(await v.blob());o.drawImage(y,(M-d+g)*m,(w-f+g)*m,m+1,m+1),c++}).catch(()=>{}));await Promise.all(_)}if(!c)throw Error("imagery");return r}async function Yv(n,t,e=""){let i=Zv(n,t),r=fetch("https://overpass-api.de/api/interpreter",{method:"POST",signal:AbortSignal.timeout(12e3),body:new URLSearchParams({data:`[out:json][timeout:10];(way(around:40,${n},${t})[building];way(around:90,${n},${t})[highway~"^(residential|tertiary|secondary|primary|unclassified|living_street|service)$"];);out tags geom;`})}).then(T=>T.json()).then(T=>T.elements).catch(()=>[]),o=fetch("https://services.arcgis.com/P3ePLMYs2RVChkJx/arcgis/rest/services/MSBFP2/FeatureServer/0/query?"+new URLSearchParams({geometry:`${t},${n}`,geometryType:"esriGeometryPoint",inSR:4326,outSR:4326,distance:40,units:"esriSRUnit_Meter",spatialRel:"esriSpatialRelIntersects",returnGeometry:!0,outFields:"",f:"geojson"}),{signal:AbortSignal.timeout(12e3)}).then(T=>T.json()).then(T=>T.features||[]).catch(()=>[]),[l,c]=await Promise.all([r,o]),d=[...l.filter(T=>T.tags?.building&&T.geometry).map(T=>T.geometry.map(N=>i.to(N.lat,N.lon))),...c.map(T=>(T.geometry.type==="MultiPolygon"?T.geometry.coordinates[0]:T.geometry.coordinates)[0].map(([N,E])=>i.to(E,N)))].map(T=>T.slice(0,-1)).filter(T=>T.length>2).map(T=>({P:T,d:L2(T)})).filter(T=>T.d<30).sort((T,N)=>T.d-N.d)[0]?.P;if(!d)return null;let f=null;d.forEach((T,N)=>{let E=d[(N+1)%d.length],x=Math.atan2(E[1]-T[1],E[0]-T[0]),A=Math.cos(x),F=Math.sin(x),D=d.map(([K,j])=>K*A+j*F),H=d.map(([K,j])=>-K*F+j*A),G=Math.min(...D),W=Math.max(...D),Z=Math.min(...H),J=Math.max(...H),Y=(W-G)*(J-Z);if(!f||Y<f.A-1e-6){let K=(G+W)/2,j=(Z+J)/2;f={A:Y,t:x,w:W-G,h:J-Z,cx:K*A-j*F,cy:K*F+j*A}}});let g=l.filter(T=>T.tags?.highway&&T.geometry).map(T=>{let N=T.geometry.map(x=>{let[A,F]=i.to(x.lat,x.lon);return[A-f.cx,F-f.cy]}),E=N.slice(1).map((x,A)=>qv(N[A],x)).sort((x,A)=>Math.hypot(...x)-Math.hypot(...A))[0];return E&&{n:E,d:Math.hypot(...E)+(T.tags.highway==="service"?60:0)-(e&&T.tags.name&&e.toLowerCase().includes(T.tags.name.toLowerCase())?80:0)}}).filter(Boolean).sort((T,N)=>T.d-N.d),m=90-f.t*180/Math.PI,_=g[0]?Math.atan2(...g[0].n)*180/Math.PI:180,M=(T,N)=>Math.abs(((T-N)%360+540)%360-180),w=[0,1,2,3].sort((T,N)=>M(m+T*90,_)-M(m+N*90,_))[0],v=((m+w*90)%360+360)%360,y=w%2===0,[b,C]=i.back(f.cx,f.cy);return{lat:b,lon:C,front:v,road:!!g[0],w:y?f.h:f.w,d:y?f.w:f.h,poly:d.map(T=>i.back(...T))}}function $v(n,t){let e=Zv(t.lat,t.lon),i=(t.front-180)*Math.PI/180;return n.map(([r,o])=>{let[l,c]=e.to(r,o),u=-c;return[+((l*Math.cos(i)+u*Math.sin(i))/t.w).toFixed(3),+((-l*Math.sin(i)+u*Math.cos(i))/t.d).toFixed(3)]})}var Ma,Wv,Xv,Cd,Zv,I2,qv,L2,Jv=Sn(()=>{Ma=wy(Gv(),1);Wv=(n,t,e)=>`https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/${n}/${e}/${t}?blankTile=false`,Xv=(n,t,e)=>{let i=2**e,r=n*Math.PI/180;return[(t+180)/360*i,(1-Math.log(Math.tan(r)+1/Math.cos(r))/Math.PI)/2*i]},Cd=(n,t)=>156543.03392*Math.cos(n*Math.PI/180)/2**t;Zv=(n,t)=>{let e=111320*Math.cos(n*Math.PI/180);return{to:(i,r)=>[(r-t)*e,(i-n)*110574],back:(i,r)=>[n+r/110574,t+i/e]}},I2=(n,t=0,e=0)=>{let i=!1;for(let r=0,o=n.length-1;r<n.length;o=r++){let[l,c]=n[r],[u,d]=n[o];c>e!=d>e&&t<(u-l)*(e-c)/(d-c)+l&&(i=!i)}return i},qv=([n,t],[e,i])=>{let r=e-n,o=i-t,l=Math.max(0,Math.min(1,-(n*r+t*o)/(r*r+o*o||1)));return[n+l*r,t+l*o]},L2=n=>I2(n)?0:Math.min(...n.map((t,e)=>Math.hypot(...qv(t,n[(e+1)%n.length]))))});function li(n,t={}){if(!Pd){Rd.length<40&&Rd.push([n,t]);return}window.gtag?.("event",n,t),window.clarity?.("event",n)}function _m(n){if(xs=n||xs,!(Pd||!xs||Id()!=="yes")&&!(!xs.ga&&!xs.clarity)){(location.hash||location.search)&&history.replaceState(null,"",location.pathname),Pd=!0,xs.ga&&(window.dataLayer=window.dataLayer||[],window.gtag=function(){dataLayer.push(arguments)},gtag("consent","default",{ad_storage:"denied",ad_user_data:"denied",ad_personalization:"denied",analytics_storage:"granted"}),gtag("js",new Date),gtag("config",xs.ga,{page_location:location.origin+location.pathname,allow_google_signals:!1,allow_ad_personalization_signals:!1}),Kv("https://www.googletagmanager.com/gtag/js?id="+xs.ga)),xs.clarity&&(window.clarity=window.clarity||function(){(clarity.q=clarity.q||[]).push(arguments)},clarity("consentv2",{ad_Storage:"denied",analytics_Storage:"granted"}),Kv("https://www.clarity.ms/tag/"+xs.clarity));for(let[t,e]of Rd.splice(0))li(t,e)}}function Ld(n){let t=Pd;localStorage.vastuMeasure=n?"yes":"no",n?_m():(Rd.length=0,t&&location.reload())}var Pd,xs,Rd,Kv,Id,jv=Sn(()=>{Pd=!1,xs=null,Rd=[],Kv=n=>{let t=document.createElement("script");t.async=!0,t.src=n,document.head.append(t)};Id=()=>localStorage.vastuMeasure});var no,Qv=Sn(()=>{no={step:5,w:72,d:[128.4,122.1,116.2,110.6,105.2,100,95.1,90.3,85.7,81.2,76.9,72.7,68.5,64.5,60.5,56.5,52.6,48.7,44.9,41.1,37.3,33.5,29.7,26,22.3,18.5,14.8,11.1,7.3,3.6,-.2,-4.1,-7.9,-11.8,-15.8,-19.8,-23.9,-28.1,-32.3,-36.5,-40.9,-45.3,-49.7,-54.2,-58.8,-63.4,-68.1,-72.9,-77.7,-82.6,-87.6,-92.7,-97.9,-103.2,-108.6,-114.3,-120.1,-126.1,-132.3,-138.7,-145.4,-152.2,-159.4,-166.6,-174.1,178.4,170.8,163.3,155.9,148.6,141.6,134.8,109.6,103.6,98.2,93.2,88.6,84.3,80.2,76.4,72.7,69.2,65.8,62.4,59.1,55.8,52.5,49.2,45.8,42.5,39.2,35.8,32.5,29.1,25.8,22.5,19.1,15.8,12.6,9.3,6,2.7,-.6,-4,-7.4,-10.9,-14.5,-18.2,-22,-25.9,-29.9,-33.9,-38.1,-42.3,-46.6,-50.9,-55.3,-59.7,-64.1,-68.6,-73.1,-77.7,-82.3,-87,-91.9,-96.8,-102,-107.4,-113,-119,-125.5,-132.5,-140.1,-148.4,-157.4,-167.2,-177.5,171.8,161.1,150.7,140.9,131.9,123.7,116.3,85.9,81.6,77.9,74.5,71.3,68.5,65.8,63.2,60.7,58.3,55.9,53.5,51,48.5,45.9,43.2,40.4,37.5,34.5,31.5,28.4,25.3,22.1,19,16,13,10,7.1,4.2,1.3,-1.6,-4.5,-7.5,-10.7,-13.9,-17.3,-20.9,-24.6,-28.4,-32.4,-36.4,-40.6,-44.7,-48.9,-53.1,-57.2,-61.4,-65.5,-69.6,-73.7,-77.8,-81.9,-86,-90.2,-94.6,-99.2,-104,-109.3,-115.2,-122,-130.1,-140,-152.5,-168.1,173.5,154.3,137.1,123.1,112.1,103.5,96.5,90.8,64.2,62.2,60.2,58.4,56.7,55.1,53.5,52,50.6,49.1,47.6,46.1,44.4,42.6,40.6,38.5,36.1,33.6,30.9,28,25,21.9,18.9,15.8,12.8,9.9,7.1,4.4,1.8,-.7,-3.1,-5.6,-8.2,-11,-13.9,-17,-20.4,-23.9,-27.7,-31.6,-35.6,-39.6,-43.7,-47.8,-51.7,-55.6,-59.4,-63.1,-66.7,-70.1,-73.5,-76.7,-79.9,-82.9,-86,-89,-92.1,-95.2,-98.6,-102.4,-107,-113.7,-126.7,-172,112.6,91.6,83.3,78.2,74.5,71.5,68.8,66.4,48.9,48.2,47.4,46.5,45.6,44.8,43.9,43.2,42.4,41.6,40.8,39.9,39,37.8,36.4,34.7,32.7,30.5,28,25.2,22.2,19.1,15.8,12.6,9.5,6.5,3.8,1.2,-1.1,-3.3,-5.3,-7.4,-9.5,-11.8,-14.4,-17.2,-20.3,-23.7,-27.4,-31.3,-35.2,-39.2,-43.2,-47.1,-50.8,-54.4,-57.8,-61,-63.9,-66.6,-69,-71.1,-73,-74.6,-75.8,-76.6,-76.7,-76.1,-74.1,-69.9,-61.5,-45.2,-17.2,12.2,30.7,40.3,45.3,48,49.3,49.8,49.8,49.5,38.8,38.7,38.5,38.1,37.6,37.1,36.7,36.2,35.9,35.5,35.2,34.8,34.3,33.6,32.7,31.5,29.9,27.9,25.5,22.8,19.7,16.4,12.9,9.4,6.1,2.9,0,-2.5,-4.7,-6.6,-8.2,-9.8,-11.4,-13.2,-15.3,-17.7,-20.5,-23.8,-27.3,-31.1,-35,-39,-42.8,-46.5,-50,-53.2,-56,-58.6,-60.8,-62.6,-64,-64.9,-65.3,-65.2,-64.3,-62.5,-59.4,-54.8,-48.1,-38.9,-27.1,-13.8,-.6,10.6,19.4,25.8,30.4,33.7,35.9,37.3,38.2,38.7,31.9,32.1,32.1,31.9,31.7,31.4,31.1,30.8,30.6,30.4,30.3,30.2,30,29.7,29.2,28.4,27.1,25.4,23.2,20.4,17.3,13.7,9.9,6.1,2.4,-1.1,-4.1,-6.7,-8.8,-10.4,-11.7,-12.8,-13.9,-15.1,-16.6,-18.5,-20.9,-23.9,-27.2,-30.9,-34.7,-38.5,-42.2,-45.6,-48.7,-51.5,-53.8,-55.6,-57,-57.9,-58.1,-57.8,-56.8,-54.9,-52.1,-48.3,-43.2,-36.8,-29.4,-21.1,-12.7,-4.5,3,9.5,15,19.4,23,25.9,28,29.6,30.8,31.5,26.9,27.2,27.3,27.3,27.1,27,26.7,26.5,26.3,26.2,26.2,26.1,26.1,26,25.8,25.2,24.3,22.8,20.7,18,14.7,10.9,6.8,2.6,-1.5,-5.2,-8.4,-11,-13,-14.5,-15.5,-16.3,-16.9,-17.5,-18.3,-19.6,-21.4,-23.9,-26.9,-30.3,-33.9,-37.5,-40.9,-44,-46.7,-48.9,-50.6,-51.7,-52.3,-52.2,-51.4,-49.9,-47.6,-44.4,-40.4,-35.6,-30.1,-24,-17.8,-11.7,-6,-.7,4.1,8.4,12.3,15.6,18.5,20.9,22.8,24.4,25.5,26.3,23,23.3,23.5,23.5,23.5,23.4,23.2,23,22.8,22.7,22.6,22.6,22.6,22.5,22.4,22,21.3,20,18,15.3,12,8,3.6,-.9,-5.2,-9.2,-12.4,-15,-16.9,-18.3,-19.1,-19.6,-19.9,-20.1,-20.3,-20.8,-21.8,-23.5,-25.9,-28.9,-32.1,-35.4,-38.4,-41.1,-43.3,-45,-46.1,-46.5,-46.3,-45.3,-43.7,-41.3,-38.3,-34.5,-30.1,-25.3,-20.3,-15.4,-10.7,-6.4,-2.5,1.1,4.4,7.5,10.3,12.9,15.3,17.3,19.1,20.5,21.6,22.4,19.8,20.2,20.4,20.5,20.5,20.4,20.3,20.1,19.9,19.7,19.5,19.4,19.4,19.3,19.2,18.9,18.3,17.1,15.2,12.6,9.1,5,.4,-4.3,-8.7,-12.6,-15.8,-18.3,-20.1,-21.2,-22,-22.3,-22.4,-22.3,-22,-21.7,-21.7,-22.4,-23.9,-26,-28.7,-31.5,-34.1,-36.4,-38.2,-39.4,-40,-40,-39.2,-37.7,-35.6,-32.8,-29.5,-25.7,-21.6,-17.4,-13.3,-9.5,-6.1,-3.2,-.5,1.9,4.2,6.5,8.8,10.9,12.9,14.6,16.2,17.5,18.5,19.3,17.3,17.6,17.8,17.9,17.9,17.9,17.8,17.7,17.4,17.2,17,16.8,16.6,16.5,16.4,16.1,15.5,14.4,12.5,9.8,6.3,2.1,-2.6,-7.3,-11.7,-15.4,-18.4,-20.7,-22.2,-23.2,-23.8,-24,-23.9,-23.5,-22.6,-21.5,-20.5,-20,-20.3,-21.4,-23.2,-25.4,-27.6,-29.6,-31.2,-32.3,-32.7,-32.5,-31.5,-29.9,-27.7,-25.1,-22,-18.6,-15.1,-11.6,-8.3,-5.5,-3.1,-1.2,.6,2.2,3.9,5.7,7.5,9.3,11,12.6,14,15.2,16.1,16.8,15.2,15.5,15.6,15.7,15.7,15.7,15.7,15.6,15.4,15.1,14.8,14.6,14.3,14.1,14,13.7,13,11.9,10,7.3,3.7,-.6,-5.2,-9.8,-13.9,-17.5,-20.2,-22.2,-23.4,-24.1,-24.5,-24.4,-24,-23.1,-21.7,-19.9,-18,-16.4,-15.5,-15.5,-16.3,-17.9,-19.7,-21.6,-23.3,-24.5,-25,-24.9,-24.1,-22.7,-20.8,-18.6,-16,-13.2,-10.3,-7.4,-4.9,-2.8,-1.2,0,1.1,2.2,3.4,4.9,6.4,7.9,9.5,10.9,12.2,13.3,14.2,14.8,13.5,13.7,13.8,13.8,13.9,13.9,13.8,13.8,13.6,13.3,13,12.7,12.4,12.2,12,11.6,11,9.8,7.8,5,1.4,-2.8,-7.3,-11.6,-15.6,-18.8,-21.2,-22.8,-23.8,-24.1,-24,-23.5,-22.6,-21.2,-19.3,-17,-14.6,-12.3,-10.7,-9.8,-9.9,-10.7,-12.2,-14,-15.7,-17.1,-17.9,-18.1,-17.7,-16.7,-15.3,-13.5,-11.5,-9.2,-6.9,-4.6,-2.6,-1.1,0,.7,1.3,2,2.9,4.1,5.4,6.9,8.3,9.6,10.8,11.8,12.6,13.2,12.2,12.3,12.3,12.3,12.3,12.3,12.3,12.2,12.1,11.8,11.5,11.2,10.9,10.7,10.4,10,9.3,8,6,3.2,-.4,-4.5,-8.8,-12.9,-16.5,-19.4,-21.5,-22.8,-23.3,-23.2,-22.6,-21.6,-20.1,-18.2,-16,-13.6,-11,-8.7,-6.8,-5.5,-5,-5.3,-6.3,-7.8,-9.5,-11,-12.1,-12.6,-12.5,-12,-11,-9.8,-8.2,-6.5,-4.6,-2.7,-1.2,-.1,.6,.9,1.2,1.6,2.3,3.3,4.6,5.9,7.3,8.6,9.7,10.7,11.5,12,11.2,11.3,11.2,11.1,11,11,11,10.9,10.8,10.6,10.3,10,9.7,9.5,9.2,8.7,8,6.6,4.5,1.6,-1.9,-5.9,-9.9,-13.7,-17,-19.6,-21.3,-22.2,-22.3,-21.7,-20.6,-19,-17.1,-15,-12.7,-10.3,-8,-5.9,-4.1,-2.7,-1.8,-1.7,-2.3,-3.5,-5.1,-6.5,-7.7,-8.4,-8.6,-8.4,-7.8,-7,-5.9,-4.6,-3.1,-1.6,-.4,.4,.8,.9,.9,1.1,1.6,2.6,3.8,5.1,6.4,7.7,8.8,9.8,10.6,11,10.5,10.5,10.3,10.2,10.1,10,10,10,9.9,9.7,9.4,9.1,8.9,8.6,8.3,7.8,6.9,5.4,3.2,.3,-3.1,-6.9,-10.7,-14.2,-17.1,-19.3,-20.7,-21.2,-20.9,-19.8,-18.3,-16.3,-14.2,-11.9,-9.7,-7.6,-5.6,-3.8,-2.2,-.8,.1,.5,.2,-.8,-2,-3.4,-4.6,-5.4,-5.7,-5.8,-5.5,-5,-4.3,-3.3,-2.1,-1,0,.5,.7,.6,.4,.5,.9,1.8,3,4.3,5.6,6.9,8.1,9.1,9.9,10.3,10,9.9,9.7,9.5,9.4,9.3,9.3,9.3,9.2,9.1,8.9,8.6,8.3,8,7.6,7,6,4.4,2.2,-.7,-4.1,-7.7,-11.2,-14.3,-16.9,-18.8,-19.8,-19.9,-19.3,-17.9,-16.1,-13.9,-11.6,-9.4,-7.3,-5.4,-3.8,-2.3,-.9,.3,1.3,1.8,1.7,1,-.1,-1.3,-2.4,-3.2,-3.6,-3.8,-3.8,-3.5,-3.1,-2.4,-1.6,-.7,0,.4,.3,.1,-.2,-.3,.1,.9,2.1,3.4,4.8,6.1,7.3,8.4,9.3,9.8,9.6,9.6,9.4,9.2,9,8.9,9,9,9,8.9,8.7,8.4,8.1,7.7,7.2,6.5,5.3,3.6,1.2,-1.6,-4.9,-8.3,-11.5,-14.3,-16.6,-18.1,-18.8,-18.6,-17.6,-16.1,-14.1,-11.8,-9.6,-7.4,-5.4,-3.8,-2.4,-1.1,0,1.1,2,2.5,2.6,2.1,1.2,.2,-.8,-1.6,-2.1,-2.4,-2.5,-2.4,-2.2,-1.8,-1.2,-.6,-.2,0,-.2,-.6,-1,-1.1,-.8,0,1.1,2.4,3.8,5.2,6.5,7.7,8.7,9.3,9.2,9.2,9.1,9,8.9,8.8,8.9,9,9.1,9,8.8,8.5,8.1,7.7,7.1,6.1,4.8,2.9,.4,-2.5,-5.6,-8.8,-11.7,-14.3,-16.2,-17.3,-17.7,-17.2,-16.1,-14.4,-12.4,-10.2,-7.9,-5.9,-4,-2.5,-1.3,-.2,.8,1.7,2.5,3.1,3.2,2.8,2.1,1.2,.3,-.4,-.9,-1.2,-1.4,-1.5,-1.5,-1.3,-1,-.6,-.4,-.5,-.8,-1.3,-1.8,-2,-1.8,-1.1,-.1,1.3,2.7,4.1,5.6,6.9,8,8.7,8.6,8.9,9,8.9,8.9,9,9.2,9.3,9.5,9.4,9.3,8.9,8.5,7.9,7.1,6,4.4,2.3,-.3,-3.2,-6.3,-9.3,-12,-14.2,-15.7,-16.5,-16.6,-15.9,-14.6,-12.9,-11,-8.8,-6.7,-4.7,-3,-1.6,-.4,.5,1.3,2.2,2.9,3.4,3.6,3.4,2.8,2,1.2,.5,0,-.3,-.5,-.7,-.8,-.8,-.8,-.7,-.7,-1,-1.5,-2.1,-2.7,-3.1,-3,-2.4,-1.4,-.1,1.3,2.9,4.4,5.8,7.1,8,8,8.5,8.8,8.9,9.1,9.3,9.6,9.9,10.1,10.1,10,9.7,9.1,8.4,7.4,6,4.2,1.9,-.8,-3.8,-6.9,-9.7,-12.2,-14.1,-15.3,-15.8,-15.6,-14.7,-13.4,-11.7,-9.8,-7.8,-5.8,-3.9,-2.2,-.9,.2,1.1,1.9,2.6,3.3,3.8,4,3.8,3.3,2.6,1.9,1.4,.9,.6,.3,0,-.2,-.4,-.5,-.7,-1,-1.5,-2.2,-3,-3.8,-4.2,-4.2,-3.7,-2.8,-1.6,-.2,1.4,3,4.6,6,7.1,7.1,7.9,8.5,8.9,9.3,9.8,10.2,10.6,10.9,11,10.9,10.6,10,9.1,7.9,6.3,4.2,1.6,-1.3,-4.4,-7.4,-10.2,-12.5,-14.1,-15,-15.2,-14.8,-13.8,-12.5,-10.8,-9,-7.1,-5.1,-3.3,-1.7,-.3,.8,1.6,2.4,3,3.6,4.1,4.3,4.2,3.9,3.3,2.7,2.2,1.8,1.5,1.2,.8,.5,.1,-.2,-.7,-1.3,-2,-3,-4,-4.8,-5.4,-5.6,-5.2,-4.4,-3.3,-1.8,-.3,1.4,3.1,4.7,6,6.1,7.2,8.1,8.9,9.6,10.3,10.9,11.4,11.8,12,11.9,11.5,10.9,9.9,8.5,6.6,4.3,1.5,-1.7,-4.9,-8,-10.7,-12.8,-14.2,-14.9,-14.9,-14.3,-13.2,-11.8,-10.2,-8.5,-6.6,-4.7,-2.9,-1.3,.1,1.2,2.1,2.8,3.4,4,4.5,4.7,4.8,4.5,4.1,3.7,3.3,2.9,2.6,2.2,1.8,1.3,.8,.1,-.6,-1.5,-2.6,-3.8,-5,-6,-6.7,-7,-6.7,-6,-5,-3.6,-2,-.3,1.5,3.2,4.8,5,6.4,7.7,8.8,9.8,10.7,11.6,12.3,12.8,13,13,12.6,11.8,10.7,9.1,7,4.4,1.4,-2,-5.4,-8.5,-11.2,-13.2,-14.5,-15,-14.9,-14.2,-13,-11.6,-10,-8.2,-6.4,-4.6,-2.8,-1.1,.3,1.5,2.4,3.2,3.9,4.5,4.9,5.3,5.4,5.4,5.1,4.9,4.6,4.2,3.9,3.5,3,2.3,1.5,.6,-.5,-1.8,-3.1,-4.6,-6,-7.2,-8.1,-8.5,-8.3,-7.7,-6.6,-5.3,-3.7,-1.9,-.1,1.7,3.4,3.9,5.6,7.2,8.6,10,11.2,12.2,13.1,13.7,14,14,13.6,12.8,11.6,9.8,7.5,4.6,1.3,-2.3,-5.9,-9.2,-11.9,-13.9,-15.1,-15.5,-15.2,-14.5,-13.3,-11.8,-10.2,-8.4,-6.5,-4.7,-2.9,-1.2,.3,1.6,2.7,3.6,4.3,5,5.6,6,6.3,6.5,6.5,6.4,6.2,6,5.6,5.1,4.4,3.5,2.4,1.2,-.3,-2,-3.7,-5.5,-7.2,-8.5,-9.5,-9.9,-9.8,-9.3,-8.2,-6.9,-5.3,-3.5,-1.7,.2,2.1,2.9,4.8,6.7,8.4,10,11.5,12.8,13.8,14.6,15,15,14.7,13.8,12.5,10.5,8,4.8,1.2,-2.7,-6.5,-10,-12.8,-14.8,-16,-16.3,-16,-15.2,-14,-12.5,-10.8,-8.9,-7,-5.1,-3.2,-1.5,.2,1.6,2.8,3.9,4.8,5.6,6.3,7,7.5,7.9,8.2,8.3,8.3,8.1,7.8,7.1,6.3,5.1,3.6,1.9,-.1,-2.2,-4.4,-6.5,-8.4,-9.9,-10.9,-11.4,-11.3,-10.8,-9.7,-8.4,-6.8,-5,-3.1,-1.1,.9,2,4.1,6.2,8.2,10.1,11.8,13.3,14.5,15.4,16,16.1,15.8,14.9,13.4,11.3,8.4,4.9,.9,-3.4,-7.5,-11.2,-14.1,-16.1,-17.3,-17.7,-17.3,-16.5,-15.2,-13.6,-11.9,-10,-8,-5.9,-3.9,-2,-.2,1.4,2.8,4.1,5.3,6.4,7.4,8.3,9.1,9.8,10.4,10.8,10.9,10.8,10.4,9.7,8.5,7,5.1,2.9,.3,-2.3,-5,-7.5,-9.6,-11.3,-12.4,-12.9,-12.8,-12.2,-11.1,-9.7,-8.1,-6.3,-4.3,-2.2,-.1,1.3,3.5,5.8,7.9,10,11.9,13.6,15.1,16.2,16.9,17.1,16.9,16,14.4,12,8.8,4.9,.4,-4.4,-8.9,-12.9,-16,-18.1,-19.2,-19.6,-19.2,-18.3,-17,-15.3,-13.4,-11.4,-9.3,-7.1,-5,-2.9,-.9,1,2.8,4.4,6,7.4,8.8,10,11.2,12.3,13.1,13.8,14.1,14.1,13.7,12.9,11.5,9.6,7.1,4.2,1.1,-2.3,-5.5,-8.4,-10.9,-12.7,-13.8,-14.3,-14.2,-13.5,-12.4,-11,-9.3,-7.4,-5.4,-3.2,-1,.5,2.9,5.3,7.6,9.9,12,13.9,15.5,16.8,17.7,18.1,17.9,17,15.3,12.7,9,4.5,-.7,-6.1,-11.1,-15.4,-18.6,-20.8,-21.9,-22.2,-21.7,-20.7,-19.3,-17.5,-15.5,-13.3,-11,-8.6,-6.2,-3.9,-1.6,.6,2.8,4.8,6.8,8.7,10.5,12.2,13.8,15.2,16.4,17.3,17.9,18.1,17.8,16.9,15.3,13,10,6.4,2.4,-1.8,-5.8,-9.2,-12,-14.1,-15.3,-15.8,-15.6,-14.9,-13.8,-12.3,-10.5,-8.5,-6.4,-4.2,-1.8,-.3,2.2,4.7,7.2,9.5,11.8,13.8,15.6,17.1,18.2,18.8,18.7,17.8,15.9,12.9,8.6,3.3,-2.7,-8.9,-14.5,-19.1,-22.4,-24.5,-25.4,-25.5,-24.9,-23.7,-22,-20,-17.8,-15.4,-12.9,-10.3,-7.6,-5,-2.3,.3,2.9,5.4,7.8,10.2,12.5,14.7,16.7,18.6,20.2,21.5,22.5,23,22.8,22,20.4,17.8,14.3,9.9,4.8,-.4,-5.4,-9.7,-13,-15.4,-16.8,-17.3,-17.2,-16.4,-15.2,-13.7,-11.8,-9.8,-7.6,-5.2,-2.8,-1.5,1.1,3.7,6.2,8.7,11.1,13.3,15.2,16.8,18,18.5,18.4,17.4,15.1,11.6,6.5,.2,-6.9,-13.8,-19.8,-24.3,-27.4,-29.1,-29.7,-29.4,-28.4,-26.9,-25,-22.7,-20.2,-17.5,-14.7,-11.8,-8.8,-5.8,-2.7,.3,3.3,6.3,9.2,12.1,14.8,17.5,20,22.4,24.5,26.3,27.8,28.7,29.1,28.7,27.4,24.9,21.1,16,9.8,3,-3.5,-9.1,-13.5,-16.5,-18.3,-19,-19,-18.3,-17,-15.4,-13.5,-11.4,-9.1,-6.7,-4.1,-3.6,-.9,1.7,4.3,6.8,9.2,11.4,13.3,14.8,15.8,16.1,15.6,14,10.9,6.3,0,-7.4,-15.1,-22.1,-27.5,-31.3,-33.5,-34.4,-34.3,-33.4,-31.9,-29.9,-27.6,-24.9,-22.1,-19.1,-15.9,-12.7,-9.3,-6,-2.6,.8,4.2,7.6,11,14.3,17.6,20.7,23.8,26.6,29.3,31.8,33.9,35.6,36.8,37.4,37,35.4,32.2,27.3,20.3,11.7,2.6,-5.7,-12.2,-16.8,-19.5,-20.9,-21.2,-20.7,-19.5,-17.9,-16,-13.8,-11.4,-8.9,-6.3,-8.2,-5.5,-3,-.5,1.7,3.8,5.6,6.9,7.7,7.8,7,5,1.6,-3.3,-9.6,-16.7,-23.8,-29.9,-34.6,-37.7,-39.4,-39.9,-39.5,-38.3,-36.6,-34.4,-31.9,-29.1,-26,-22.8,-19.5,-16,-12.5,-8.8,-5.1,-1.4,2.3,6.1,9.8,13.6,17.3,21,24.6,28.2,31.7,35,38.3,41.3,44.1,46.5,48.6,50,50.7,50.3,48.2,43.8,36.1,24.6,10.7,-2.6,-12.6,-19,-22.5,-24.1,-24.3,-23.5,-22.2,-20.3,-18.2,-15.8,-13.4,-10.8]}});var sE={};async function B2(){if(bm)return xc="";for(let[n,t]of[["https://api.github.com/repos/"+F2+"/contents/live.json",{headers:{accept:"application/vnd.github.raw+json"},cache:"no-store"}],["live.json?t="+Date.now(),{cache:"no-store"}]])try{let e=await fetch(n,t);if(e.ok){let i=(await e.json()).api;if(/^https:\/\/[a-z0-9.-]+$/.test(i))return xc=i}}catch{}throw Error("Could not find the Claude helper. Check your internet connection and try again.")}async function wm(n,t){for(let e=0;;e++)try{xc==null&&await B2();let i=await fetch(xc+n,t);if(i.status>=502)throw 0;return i}catch(i){if(xc=bm?"":null,e>1)throw i instanceof Error&&i.message.startsWith("Could")?i:Error("The Claude helper is offline. The computer running it needs to be on.");await new Promise(r=>setTimeout(r,1200))}}async function ao(n,t={}){let e=await wm("/api/"+n,{method:"POST",headers:{"content-type":"application/json","x-key":U2},body:JSON.stringify({home:{type:Xt.home.type,tenure:Xt.home.tenure,concern:Xt.home.concern,front:Xt.home.geo?.front},history:Xt.history.map(({topic:r,question:o,answer:l,degrees:c,verdict:u})=>({topic:r,question:o,answer:l,degrees:c,status:u?.status,title:u?.title})),...t})}),i;try{i=await e.json()}catch{throw Error("The connection dropped. Try again.")}if(!e.ok)throw Error(i.error);return i}function $e(n,...t){document.body.dataset.view=n,iE(),Pv(),Ys(null),ro("#readout").hidden=!0,t=t.flat().filter(Boolean),t.forEach((i,r)=>i.style.setProperty("--i",r)),ti.replaceChildren(...t),ti.scrollTop=0,k2(),Em();let e=n==="hero"?0:n==="setup"?1:n==="place"?3:n==="map"||ti.querySelector(".field")?2:!Wn()&&!Xt.history.length&&!Xt.home.concern?1:Xt.history.length||Wn()?ti.querySelector("details")?4:3:1;ro("#steps").dataset.n=e,ro("#steps").setAttribute("aria-label",`Step ${e} of 4`)}function Em(){let n=document.body.dataset.view==="hero",t=z2.matches,e=t||innerWidth>=860;Lv(e?n?-innerWidth*(t?.5:.34):t?ti.offsetWidth:490:0,e?0:n?Math.min(innerHeight*.6,ti.offsetHeight-60):ti.offsetHeight+(document.body.dataset.view==="place"?26:-20)),ti.style.pointerEvents=n&&ti.scrollHeight>ti.clientHeight+2?"auto":""}function cx(){let n=Xt.history.map(e=>e.verdict).filter(e=>e&&e.status!=="neutral");if(!n.length)return null;let t=n.reduce((e,i)=>e+i.weight,0);return Math.round(n.reduce((e,i)=>e+i.points*i.weight,0)/t)}function k2(){let n=cx(),t=ro("#score");t.hidden=n==null||document.body.dataset.view==="hero",n!=null&&t.replaceChildren(O("b",{},String(n)),"out of 100"),Uv(document.body.dataset.view==="hero"?.12:Math.min(1,.28+Xt.history.length*.09))}function oo(){Ze++,We.hero();let n=Xt.history.length>0,t=localStorage.vastuOrder;$e("hero",O("h1",{},"Is your home good by Vastu?"),O("p",{},"Place your rooms on your real house. See what works, what to change, and which pujas suit it."),O("div",{},O("button",{class:"main",onclick:()=>n?G2():Ud()},n?"Continue my check":"Check my home")),(n||t)&&O("div",{class:"foot"},t&&O("button",{class:"link",onclick:()=>Mc(t)},"My consultation"),n&&O("button",{class:"link",onclick:()=>hx()},"Start a new home")),O("small",{},"Vastu is a tradition, not a science. Advice is written by AI. ",O("button",{class:"tiny",onclick:()=>Mx(oo)},"Privacy")))}function hx(){Ze++,Xt={home:{},history:[]},bi=null,In=null,en=[];for(let n of[-1,0,1,2])delete localStorage["vastuPlan"+n];Ea(0),Sv(),gc(null),mc(),Yi(),pm(),Ud()}function G2(){bi||Aa(),Xt.history.length>=3?wi():Ta()}function Ud(n=0){n||li("check_started"),xd(Xt.home.type),We.type();let[t,e,i]=V2[n];$e("setup",O("h2",{},e),O("div",{class:"opts"},i.map(r=>O("button",{class:"opt","aria-pressed":String(Xt.home[t]===r),onclick:o=>{Xt.home[t]=r,Yi(),[...o.currentTarget.parentNode.children].forEach(l=>l.setAttribute("aria-pressed",String(l===o.currentTarget))),t==="type"&&(xd(r),We.type()),setTimeout(()=>n<2?Ud(n+1):ux(),t==="type"?900:260)}},r))),n>0&&O("div",{class:"foot"},O("button",{class:"link",onclick:()=>Ud(n-1)},"Back")))}function Am(){li("questions_started"),Wn()||Cm(),Yi(),bi=null,Aa(),Ta()}function ux(){We.type();let n,t,e=O("div",{class:"opts",role:"listbox","aria-label":"Matching addresses"}),i=O("p",{class:"sub",role:"status"},""),r=O("input",{class:"field",type:"search",autocomplete:"off",enterkeyhint:"search",placeholder:"Start typing your address","aria-label":"Home address",oninput:()=>{clearTimeout(n),t?.abort();let o=r.value.trim();if(o.length<4){e.replaceChildren();return}n=setTimeout(async()=>{t=new AbortController;try{let l=await Vv(o,t.signal);i.textContent=l.length?"":"No match. Try the street and city, then move the map to your house.",e.replaceChildren(...l.map(c=>O("button",{class:"opt",role:"option",onclick:()=>ym(c)},c.line,O("small",{class:"under"},c.rest))))}catch(l){l.name!=="AbortError"&&(i.textContent="Address search is not answering. Use your location or skip this step.")}},350)}});$e("ask",O("h2",{},"Where is the home?"),O("p",{class:"sub"},"We use it to find your real house from above and work out true north."),r,i,e,O("div",{class:"row"},O("button",{class:"main dark",onclick:()=>{i.textContent="Finding you",navigator.geolocation?navigator.geolocation.getCurrentPosition(o=>ym({line:"Current location",lat:o.coords.latitude,lon:o.coords.longitude}),()=>i.textContent="Location was not allowed. Type the address instead.",{enableHighAccuracy:!0,timeout:15e3}):i.textContent="This browser has no location."}},"I am at home now")),O("div",{class:"foot"},O("button",{class:"link",onclick:()=>{delete Xt.home.geo,Am()}},"Skip, I will use the compass")),O("p",{class:"fine"},"Address search and house shapes come from OpenStreetMap and Microsoft, pictures from Esri, so they see the place you look up. It is not sent to Claude."))}function ym(n){let t=n.front??180,e,i=n.w||12,r=n.d||10,o=84,l=70,c=null,u=null,d=0,f=O("div",{class:"sat"}),g=document.createElementNS("http://www.w3.org/2000/svg","svg");g.setAttribute("viewBox","-160 -160 320 320"),g.setAttribute("class","aim"),g.innerHTML='<g><rect x="-36" y="-30" width="72" height="60" rx="3" fill="#ffb52e33" stroke="#0b1a26" stroke-width="6"/><rect x="-36" y="-30" width="72" height="60" rx="3" fill="none" stroke="#ffb52e" stroke-width="3"/><path d="M0-30V-66" stroke="#0b1a26" stroke-width="7"/><path d="M0-30V-66" stroke="#ffb52e" stroke-width="4"/><g class="grip"><circle cy="-76" r="24" fill="transparent"/><circle cy="-76" r="14" fill="#ffb52e" stroke="#0b1a26" stroke-width="2.5"/><path d="M-6-73L0-82L6-73" fill="none" stroke="#0b1a26" stroke-width="3"/></g></g>',g.innerHTML='<g><rect class="o" rx="3" fill="#ffb52e22" stroke="#0b1a26" stroke-width="6"/><rect class="o" rx="3" fill="none" stroke="#ffb52e" stroke-width="3"/><path class="st" stroke="#0b1a26" stroke-width="7"/><path class="st" stroke="#ffb52e" stroke-width="4"/><g class="grip"><circle r="24" fill="transparent"/><circle r="14" fill="#ffb52e" stroke="#0b1a26" stroke-width="2.5"/><path d="M-6 3L0-6L6 3" fill="none" stroke="#0b1a26" stroke-width="3"/></g><g class="hw size"><circle r="20" fill="transparent"/><circle r="9" fill="#fff" stroke="#0b1a26" stroke-width="2.5"/></g><g class="hd size"><circle r="20" fill="transparent"/><circle r="9" fill="#fff" stroke="#0b1a26" stroke-width="2.5"/></g></g>';let m=()=>{if(e){let E=Cd(e.getCenter().lat,e.getZoom());o=i/E,l=r/E}g.querySelectorAll(".o").forEach(E=>Object.entries({x:-o/2,y:-l/2,width:o,height:l}).forEach(([x,A])=>E.setAttribute(x,A))),g.querySelectorAll(".st").forEach(E=>E.setAttribute("d",`M0 ${-l/2}V${-l/2-26}`));let N=(E,x,A)=>g.querySelector(E).setAttribute("transform",`translate(${x} ${A})`);N(".grip",0,-l/2-38),N(".hw",o/2,0),N(".hd",0,l/2)};m();for(let[N,E]of[[".hw",0],[".hd",1]]){let x=g.querySelector(N);x.addEventListener("pointerdown",A=>{A.preventDefault(),A.stopPropagation(),x.setPointerCapture(A.pointerId)}),x.addEventListener("pointermove",A=>{if(!x.hasPointerCapture(A.pointerId))return;let F=g.getBoundingClientRect(),D=A.clientX-F.left-F.width/2,H=A.clientY-F.top-F.height/2,G=t*Math.PI/180,W=Math.max(24,Math.min(230,2*Math.abs(E?-D*Math.sin(G)+H*Math.cos(G):D*Math.cos(G)+H*Math.sin(G)))),Z=Cd(e.getCenter().lat,e.getZoom());E?r=W*Z:i=W*Z,m()})}let _=O("p",{class:"sub",role:"status"}),M=O("input",{type:"range",min:0,max:359,step:1,class:"turn","aria-label":"Direction the front faces, in degrees",oninput:()=>w(+M.value)}),w=N=>{t=(Math.round(N)+360)%360,g.firstChild.setAttribute("transform",`rotate(${t})`),M.value=t,_.replaceChildren("Front faces ",O("b",{},ys(sx(t))),`, ${t}\xB0 from true north`),mc(t)},v=g.querySelector(".grip");v.addEventListener("pointerdown",N=>{N.preventDefault(),N.stopPropagation(),v.setPointerCapture(N.pointerId)}),v.addEventListener("pointermove",N=>{if(!v.hasPointerCapture(N.pointerId))return;let E=g.getBoundingClientRect();w(Math.atan2(N.clientX-E.left-E.width/2,-(N.clientY-E.top-E.height/2))*180/Math.PI)}),$e("map",O("h2",{},"Line up your home"),O("p",{class:"sub"},`Wrong house? Drag the map to yours. ${rx()?"Pull the white dots to fit just your unit, and":"Then"} turn the arrow to the ${ox()}.`),O("div",{class:"satwrap"},f,g,O("span",{class:"north"},"N \u2191")),M,_,O("div",{class:"row"},O("button",{class:"main",onclick:()=>{let N=e.getCenter(),E=c&&e.distance(N,[c.lat,c.lon])<4&&Math.abs(((t-c.front)%360+540)%360-180)%90<6;Xt.home.geo={label:n.line,lat:N.lat,lon:N.lng,front:t,w:+i.toFixed(1),d:+r.toFixed(1)},E&&(Xt.home.geo.shape=$v(c.poly,Xt.home.geo)),Yi(),Cm(),wa()}},"This is my home")),O("div",{class:"foot"},O("button",{class:"link",onclick:ux},"Search again")));let y=O("p",{class:"sub",role:"status"},"Looking for the shape of your house");f.parentNode.after(y),e=Hv(f,n.lat,n.lon),w(t),m(),e.on("zoom",m);let b=()=>Math.min(21,Math.max(17,Math.log2(156543.03*Math.cos(e.getCenter().lat*Math.PI/180)*150/Math.max(i,r)))),C=async(N,E)=>{let x=++d;y.textContent="Looking for the shape of your house";let A=await Yv(N,E,n.line).catch(()=>null);if(!(x!==d||!f.isConnected)){if(u?.remove(),c=A,!A){y.textContent="No outline on record here. Pull the white dots to match your house.";return}i=A.w,r=A.d,u=Ma.default.polygon(A.poly,{color:"#fff",weight:2.5,fillOpacity:.12,interactive:!1}).addTo(e),e.setView([A.lat,A.lon],b(),{animate:!1}),w(A.front),m(),y.textContent=A.road?"Found your house shape. Check that the arrow points to the street.":"Found your house shape. Turn the arrow to the front."}},T;e.on("dragend",()=>{clearTimeout(T),T=setTimeout(()=>{let N=e.getCenter();(!c||e.distance(N,[c.lat,c.lon])>Math.max(i,r)*.6)&&C(N.lat,N.lng)},500)}),n.front==null?C(n.lat,n.lon):(y.textContent="",e.setZoom(b(),{animate:!1}),m()),mm(n.lat,n.lon).then(N=>{e.eachLayer(E=>{E.options.maxNativeZoom&&E.options.maxNativeZoom!==N&&(E.options.maxNativeZoom=N,E.remove(),E.addTo(e))})})}function Cm(){let n=Wn();if(mc(Xt.home.geo?.front),!n)return gc(null);Dm(n.lat,n.lon),gc(n),Promise.all([gm(n.lat,n.lon,cm(n)),gm(n.lat,n.lon,Mv(n)).catch(()=>null)]).then(([t,e])=>{Wn()===n&&gc(n,t,e)},()=>{})}function dx(){io=!1;let n=(i,r,o)=>O("button",{"aria-label":i,title:i,onclick:o},r),t=n("See in 3D","3D",()=>{io=!io,We.place(io),t.textContent=io?"2D":"3D",t.setAttribute("aria-label",io?"Back to top view":"See in 3D")}),e=n("Centre the house","",()=>Nv());e.className="mid",Rm.replaceChildren(t,e,n("Zoom in","+",()=>hm(.75)),n("Zoom out","\u2212",()=>hm(1.33)))}async function W2(n,t){let e=++Ze;$e("ask",br("Reading your floor plan. This can take up to a minute"));try{let i=URL.createObjectURL(n),r=await fx(i),o=Math.min(1,1400/Math.max(r.width,r.height)),l=document.createElement("canvas");l.width=r.width*o,l.height=r.height*o;let c=l.getContext("2d");c.fillStyle="#fff",c.fillRect(0,0,l.width,l.height),c.drawImage(r,0,0,l.width,l.height),URL.revokeObjectURL(i);let u=await ao("plan",{image:l.toDataURL("image/jpeg",.82).split(",")[1]});if(e!==Ze)return;if(!u.isPlan||!u.rooms.length)throw Error("We could not find rooms in that picture. Try a clearer, straight picture of one floor.");let d=w=>Math.min(1,Math.max(0,w)),{x0:f,y0:g,x1:m,y1:_}=u.building;[f,g,m,_]=[f,g,m,_].map(d),(m-f<.2||_-g<.2)&&([f,g,m,_]=[0,0,1,1]);let M=document.createElement("canvas");M.width=(m-f)*l.width,M.height=(_-g)*l.height,M.getContext("2d").drawImage(l,-f*l.width,-g*l.height),In={f:t,canvas:M,flip:!1,turn:{bottom:0,right:1,top:2,left:3}[u.front]??0,rooms:u.rooms.slice(0,16).map(w=>({name:w.name,icon:w.icon,x:((w.x0+w.x1)/2-f)/(m-f),y:((w.y0+w.y1)/2-g)/(_-g),w:Math.abs(w.x1-w.x0)/(m-f),h:Math.abs(w.y1-w.y0)/(_-g)}))},mx(),wa()}catch(i){e===Ze&&Ca(i,()=>wa())}}function px(){let{canvas:n,turn:t,flip:e}=In,i=t%2,r=document.createElement("canvas");r.width=i?n.height:n.width,r.height=i?n.width:n.height;let o=r.getContext("2d");return o.translate(r.width/2,r.height/2),o.rotate(t*Math.PI/2),e&&o.scale(-1,1),o.drawImage(n,-n.width/2,-n.height/2),r}function X2(n){let t=n.x-.5,e=n.y-.5,i=n.w,r=n.h;In.flip&&(t=-t);for(let o=0;o<In.turn;o++)[t,e]=[-e,t],[i,r]=[r,i];return{x:t,z:e,w:i,d:r,f:In.f}}function mx(){Ea(In.f),en=en.filter(n=>n.pos.f!==In.f?!0:(ya(n),!1)),Sd(px(),In.f),en.push(...In.rooms.map(n=>Ed(n.icon,null,null,n.name,X2(n))))}function wa(){li("builder_opened"),We.place(),dx(),yc().includes(ba)||Ea(yc().includes(0)?0:yc()[0]);let n=null,t,e="Tap a room to drop it, or drag it onto your house.",i=O("p",{class:"say",role:"status"},e),r=O("button",{class:"link",hidden:!0,onclick:()=>{en.splice(en.indexOf(n),1),t.remove(),o(),c()}},"Remove"),o=()=>{n=null,r.hidden=!0,i.textContent=e},l=O("button",{class:"main",onclick:()=>vx()},"Check my home"),c=()=>{l.disabled=!en.length,l.textContent=en.length?`Check my home (${en.length} ${en.length===1?"spot":"spots"})`:"Add a room to start"},u=O("div",{class:"strip"},H2.map(([M,w,v])=>{let y=null,b=!1,C=!1,T=O("button",{class:"chip room",onclick:()=>{if(C){C=!1;return}ex(),t.add(M,w)},onpointerdown:N=>{y=[N.clientX,N.clientY],b=!1,C=!1},onpointermove:N=>{y&&(!b&&y[1]-N.clientY>14&&y[1]-N.clientY>Math.abs(N.clientX-y[0])?(b=!0,T.setPointerCapture(N.pointerId),ex(),t.add(M,w,N)):b&&t.drag(N))},onpointerup:()=>{C=b,y=null,b=!1},onpointercancel:()=>{y=null,b=!1}},O("i",{style:`background:${v}`}),w);return T})),d=O("input",{type:"file",accept:"image/*",hidden:!0,onchange:()=>d.files[0]&&W2(d.files[0],ba)}),f=M=>{M(),mx(),wa()},g=()=>In&&In.f===ba,m=O("div",{class:"row",hidden:!g()},O("button",{class:"chip",onclick:()=>f(()=>In.turn=(In.turn+1)%4)},"Turn plan"),O("button",{class:"chip",onclick:()=>f(()=>In.flip=!In.flip)},"Mirror plan"));$e("place",Pm(()=>{t.deselect(),o(),m.hidden=!g()}),O("div",{class:"now"},i,r),u,m,O("div",{class:"row"},l),d,O("div",{class:"foot"},O("button",{class:"link",onclick:()=>d.click()},"Upload a floor plan"),O("button",{class:"link",onclick:()=>{Z2(),Am()}},"Ask me instead"),O("button",{class:"link",onclick:()=>Xt.history.length>=3?(bc(),wi()):ym({...Xt.home.geo,line:Xt.home.geo.label})},"Back")));let _=null;t=Cv((M,w,v)=>{if(v&&(en.push(M),c()),_!==w.zone){_=w.zone;try{navigator.userActivation?.hasBeenActive&&navigator.vibrate?.(6)}catch{}}n=M,r.hidden=!1,i.replaceChildren(O("b",{},M.label)," ",Bd(w.zone,w.deg)+Tm(M),v?O("span",{class:"tip"},"Now drag it to its real place."):"")}),c()}function Im(){let n=[];for(let t of en)for(let e of en)if(t.pos.f===e.pos.f+1&&t.pos.w&&e.pos.w){let i=Math.min(t.pos.x+t.pos.w/2,e.pos.x+e.pos.w/2)-Math.max(t.pos.x-t.pos.w/2,e.pos.x-e.pos.w/2),r=Math.min(t.pos.z+t.pos.d/2,e.pos.z+e.pos.d/2)-Math.max(t.pos.z-t.pos.d/2,e.pos.z-e.pos.d/2);i>0&&r>0&&i*r>.3*Math.min(t.pos.w*t.pos.d,e.pos.w*e.pos.d)&&n.push(`${t.label} (${Od[t.pos.f].toLowerCase()} floor) is directly above ${e.label} (${Od[e.pos.f].toLowerCase()} floor)`)}return n.slice(0,12)}function Z2(){let n=Xt.history.filter(t=>!t.pos);Xt.history=[...en.map(t=>_x(t,Xt.history)),...n],Yi()}async function vx(){let n=++Ze,t=Xt.history,e=en.map(u=>_x(u,t)),i=t.filter(u=>!u.pos),r=e.filter(u=>!u.verdict),o=[...e.map(u=>`${u.topic}: ${u.answer}`),...Im()];li("rooms_checked",{rooms:en.length}),We.report();let l=0,c=br(`Checking ${r.length} ${r.length===1?"spot":"spots"} against Vastu`);$e("ask",c);try{let u=[];for(let d=0;d<r.length;d+=5)u.push(r.slice(d,d+5));for(let d=0;d<u.length;d+=3)await Promise.all(u.slice(d,d+3).map(async f=>{let g=await ao("review",{layout:o,rooms:f.map((m,_)=>({id:_,name:m.topic+lx(m.pos.f),zone:m.zone,degrees:m.degrees}))});f.forEach((m,_)=>{m.verdict=g.rooms.find(M=>M.id===_)||null,m.verdict&&(l++,dm(en.find(M=>M.pin===m.pin),m.verdict.status))}),n===Ze&&(c.lastChild.textContent=`Checked ${l} of ${r.length}`)}));if(n!==Ze)return;if(r.some(d=>!d.verdict))throw Error("Some rooms were not checked. Try again.");if(Xt.history=[...e,...i],Xt.report=null,bi=null,In)try{localStorage["vastuPlan"+In.f]=px().toDataURL("image/jpeg",.7)}catch{}Yi(),bc(),Aa(),wi()}catch(u){n===Ze&&Ca(u,()=>vx())}}function q2(n){We.place(),dx();let t=null;n.pos&&Ea(n.pos.f??ba);let e=n.icon==="entrance",i=O("p",{class:"say",role:"status"},e?"Tap the outside wall where the door is, then slide it along.":"Tap the spot on your house, then drag to adjust."),r=O("button",{class:"main",disabled:!0,onclick:()=>{let d=c.end(!0);Sr(n,gx(d).answer,t.zone,t.deg,d)}},"Tap your house first"),o=d=>()=>{c.end(),d()},l=O("span",{hidden:!0},O("button",{class:"link",onclick:()=>c.resize(.85)},"Smaller")," ",O("button",{class:"link",onclick:()=>c.resize(1.18)},"Bigger")),c,u=d=>{c=Av(n.icon,n.topic,d,f=>{t=f,i.replaceChildren(O("b",{},Bd(f.zone,f.deg)),c?.it?Tm(c.it):""),r.disabled=!1,r.textContent="It is here",l.hidden=e})};$e("place",O("h2",{},n.question),Pm(d=>{let f=c.it&&{...c.it.pos,f:d};c.end(),u(f)}),i,O("div",{class:"row"},r),O("div",{class:"foot"},l,O("button",{class:"link",onclick:o(()=>Sm(n))},"Use the compass"),O("button",{class:"link",onclick:o(()=>Sr(n,"Not sure, or my home does not have this"))},"Not sure / not there"),Xt.history.length>=3?O("button",{class:"link",onclick:o(()=>{bi=Promise.resolve(n),wi()})},"See my report"):O("button",{class:"link",onclick:o(wa)},"Build it all myself"))),u(n.pos)}async function Ta(){let n=++Ze;Wn()?We.place(!0):We.board(),$e("ask",br(Xt.history.length?"Choosing your next question from what you have told us":"Preparing your first question")),bi||Aa();let t;try{t=await bi}catch(e){n===Ze&&(bi=null,Ca(e,Ta));return}n===Ze&&Lm(t)}function Lm(n){if(n.kind==="location"&&Wn())return q2(n);Wn()?We.place(!0):We.board();let t=n.kind!=="choice",e=O("form",{class:"own",hidden:!0,onsubmit:c=>{c.preventDefault();let u=c.target.elements.a.value.trim();u&&Sr(n,u)}},O("input",{name:"a",maxlength:200,"aria-label":"Your answer",placeholder:"Type your answer"}),O("button",{},"Send")),i=Xt.home.geo?.front,r=n.kind==="location"&&i!=null,o=()=>[O("div",{class:"rose"},D2.map(([c,u])=>{let d=u==null?"CENTRE":sx(i+u);return O("button",{onpointerenter:()=>Ys(d),onpointerleave:()=>Ys(null),onfocus:()=>Ys(d),onclick:()=>Sr(n,`${ys(d)} (${c.toLowerCase()} of the home)`,d)},c,d!=="CENTRE"&&O("span",{},ys(d)))})),O("p",{class:"street"},`${ox()}, as you look at the home`)],l=()=>O("div",{class:"rose"},nx.map(([c,u,d])=>c==="CENTRE"&&n.kind==="facing"?O("div"):O("button",{onpointerenter:()=>Ys(c),onpointerleave:()=>Ys(null),onfocus:()=>Ys(c),onclick:()=>Sr(n,u,c)},u,O("span",{},d))));$e("ask",O("h2",{},n.question),O("p",{class:"sub"},n.why),t&&!r&&O("div",{class:"row"},O("button",{class:"main dark",onclick:()=>Sm(n)},"Find it with the compass")),...r?o():[],r?null:t?l():O("div",{class:"opts"},n.options.map(c=>O("button",{class:"opt",onclick:()=>Sr(n,c)},c))),e,O("div",{class:"foot"},r&&O("button",{class:"link",onclick:()=>Sm(n)},"Use the compass"),O("button",{class:"link",onclick:()=>{e.hidden=!1,e.elements.a.focus()}},"Type my own answer"),O("button",{class:"link",onclick:()=>Sr(n,"Not sure, or my home does not have this")},"Not sure / not there"),Xt.history.length>=3&&O("button",{class:"link",onclick:()=>{bi=Promise.resolve(n),wi()}},"See my report")))}async function Sr(n,t,e,i,r){li("question_answered",{topic_kind:n.icon});let o=++Ze;navigator.vibrate?.(15);let l={topic:n.topic,question:n.question,answer:t+(i!=null&&!r?` (compass reading, ${i} degrees from true north)`:""),degrees:i,icon:n.icon,zone:n.kind==="location"?e:null};if(Xt.history.push(l),bi=null,!r&&l.zone&&Wn()&&i==null&&(i=null),l.zone&&Wn()&&!r){let f=(i-(Wn().front-180))*Math.PI/180,g=l.zone==="CENTRE"?0:.36;l.pos={x:Math.sin(f)*g,z:-Math.cos(f)*g}}r&&(l.pos={...r.pos},r.pin=l.pin=crypto.randomUUID(),en.push(r));let c=r||(l.zone?Ed(n.icon,l.zone,null,n.topic,l.pos):null);c?.real&&!r&&(c.pin=l.pin=crypto.randomUUID(),en.push(c)),c?.real?We.focus(c):l.zone?We.zone(l.zone):Wn()?We.place(!0):We.board();let u=()=>{Ze++,Xt.history=Xt.history.filter(f=>f!==l),Yi(),Bv(c),en=en.filter(f=>f!==c),l.tint&&bc(),bi=Promise.resolve(n),Lm({...n,pos:c?.real?{...c.pos}:void 0})};$e("ask",br(e?`${ys(e)}. Checking this against the rest of your home`:"Checking this against the rest of your home")),Aa();let d=async()=>{try{let f=await ao("verdict");if(o!==Ze)return;l.verdict=f,Yi(),c?dm(c,f.status):f.zone!=="NONE"&&(l.tint=f.zone,Wn()||(fm(f.zone,f.status),We.zone(f.zone))),Yi(),Y2(l,u)}catch(f){o===Ze&&Ca(f,()=>{$e("ask",br("Checking again")),d()})}};d()}function Y2(n,t){let e=n.verdict,i=Xt.history.length;$e("ask",O("div",{},O("span",{class:"tag "+e.status},ax[e.status])),O("h2",{},e.title),O("p",{class:"body"},e.explanation),e.fixes.length>0&&O("h3",{},"What you can change"),e.fixes.length>0&&O("ul",{class:"list"},e.fixes.map(r=>O("li",{},r.step," ",O("small",{},O2[r.cost])))),e.remedy&&O("div",{class:"rite"},O("h3",{},"The traditional remedy"),O("p",{},e.remedy)),e.leave&&O("h3",{},"What to leave as it is"),e.leave&&O("p",{class:"body",style:"margin-top:4px"},e.leave),e.schools&&O("h3",{},"Where traditions differ"),e.schools&&O("p",{class:"body",style:"margin-top:4px"},e.schools),O("div",{class:"row"},O("button",{class:"main",onclick:Ta},"Next question")),O("div",{class:"foot"},O("button",{class:"link",onclick:t},"Change my answer"),i>=3&&O("button",{class:"link",onclick:wi},"See my report")))}async function wi(){let n=++Ze;We.report(),$e("ask",br(`Bringing your ${Xt.history.length} answers together`));let t,e="2"+JSON.stringify(Xt.history.map(l=>[l.question,l.answer]));try{t=Xt.report?.key===e?Xt.report.r:await ao("report",{layout:Im()})}catch(l){n===Ze&&Ca(l,wi);return}if(n!==Ze)return;Xt.report={key:e,r:t},Yi();let i=[...new Set(en.map(l=>l.pos.f))];i.length&&Ea(i.includes(0)?0:i[0]),We.report(),li("report_viewed",{score:cx(),answers:Xt.history.length});let r=l=>O("ul",{class:"list"},l.map(c=>typeof c=="string"?O("li",{},c):O("li",{},O("b",{},c.what),O("small",{},c.why)))),o=(l,c)=>c?.length?O("details",{class:"fold"},O("summary",{},O("b",{},l),O("small",{},String(c.length))),r(c)):null;$e("ask",i.length>1&&Pm(()=>We.report(),i),O("h2",{},t.headline),O("p",{class:"body"},t.summary),t.now.length>0&&O("section",{},O("h3",{},"Do these first"),O("ol",{class:"first"},t.now.map(l=>O("li",{},O("b",{},l.what),O("small",{},l.why))))),t.pujas?.length>0&&O("section",{},O("h3",{},"Pujas for this home"),O("p",{class:"fine"},"Optional, and all of them can be done at home. Confirm the day in your local panchang."),t.pujas.map(l=>O("details",{class:"puja"},O("summary",{},O("b",{},l.name),O("small",{},l.when)),O("p",{},l.why),O("ol",{},l.how.map(c=>O("li",{},c))),l.mantra&&O("p",{class:"mantra"},l.mantra)))),t.daily?.length>0&&O("section",{},O("h3",{},"Daily and weekly practice"),r(t.daily)),J2(),O("section",{},O("h3",{},"Room by room"),O("ul",{class:"list"},Xt.history.filter(l=>l.verdict&&l.verdict.status!=="neutral").map(l=>O("li",{},O("details",{},O("summary",{},O("span",{class:"dot "+l.verdict.status}),O("b",{},l.topic),O("small",{},`${ax[l.verdict.status]}${l.zone?" \xB7 "+(l.degrees!=null?Bd(l.zone,l.degrees):ys(l.zone)):""}`)),O("p",{},l.verdict.title.replace(/\.$/,"")+". "+l.verdict.explanation),...(l.verdict.fixes||[]).map(c=>O("p",{},O("b",{},"Do: "),c.step)),l.verdict.remedy&&O("p",{},O("b",{},"Tradition: "),l.verdict.remedy)))))),O("section",{},o("Already good",t.good),o("Leave as it is",t.leave),o("Only if you renovate",t.later)),t.deeper.length>0&&O("section",{},O("h3",{},"Check something else"),O("div",{class:"chips"},t.deeper.map(l=>O("button",{class:"chip",title:l.reason,onclick:()=>{Aa(l.topic),Ta()}},l.topic)))),O("div",{class:"row"},O("button",{class:"main dark",onclick:Ta},"Next question"),en.length>0&&O("button",{class:"main plain",onclick:()=>wa()},"Edit rooms")),O("div",{class:"foot"},O("button",{class:"link",onclick:()=>hx()},"Start a new home"),O("button",{class:"link",onclick:()=>Mx(wi)},"Privacy")))}function j2(n){if(Xt.history.length<3)return Am();li("consult_opened"),We.report();let t=Xt.intake||{},e=(o,l,c,u=2)=>O("label",{class:"ask"},l,O("textarea",{name:o,rows:u,maxlength:o==="questions"?1500:300,placeholder:c},t[o]||"")),i=O("p",{class:"sub",role:"alert"},n||""),r=O("button",{class:"main",disabled:!Hn.pay},Hn.pay?`Continue to payment, ${Mm}`:"Payments open soon");$e("ask",O("h2",{},"Tell us about your family"),O("p",{class:"sub"},"Everything is optional. The more you share, the more personal the reading."),Hn.test&&O("p",{class:"test"},"Test mode. No real money is taken."),O("form",{oninput:o=>{Xt.intake=Object.fromEntries(new FormData(o.currentTarget)),Yi()},onsubmit:async o=>{if(o.preventDefault(),!r.disabled){r.disabled=!0,r.textContent="Opening the payment page",i.textContent="";try{let l=await ao("checkout",{layout:Im(),intake:Xt.intake||{}});localStorage.vastuPending=l.id,li("begin_checkout",{currency:"CAD",value:100}),top.location.href=l.url}catch(l){r.disabled=!1,r.textContent=`Continue to payment, ${Mm}`,i.textContent=l.message}}}},e("questions","What would you like answered?","For example: we are expecting a baby, where should the nursery be?",3),e("family","Who lives in the home?","Ages and who sleeps in which room"),e("tradition","Your tradition or family deity","For example: Gujarati Vaishnav, Punjabi Sikh, not religious"),e("routine","Any prayer routine now?","For example: diya in the evening"),O("label",{class:"tick"},O("input",{type:"checkbox",required:!0}),O("span",{},"I understand that this is written by AI from Vastu tradition, not by a human priest. It is not science, and it does not promise results.")),i,r),O("p",{class:"fine"},"Paid on Stripe with a card, Apple Pay, Google Pay or Link. We never see your card."),Sc(),O("div",{class:"foot"},O("button",{class:"link",onclick:wi},"Back to my report")))}function Q2(){li("visit_opened"),We.report();let n=(r,o,l)=>O("label",{class:"ask"},o,O("input",{class:"field",name:r,...l})),t=O("p",{class:"sub",role:"alert"}),e=`Continue to payment, ${xx}`,i=O("button",{class:"main",disabled:!Hn.visit},Hn.visit?e:"Bookings open soon");$e("ask",O("h2",{},"Book a site visit in Calgary"),O("p",{class:"sub"},"One in-person Vastu consultation at your home. After you book, we call you to set the day and time."),Hn.test&&O("p",{class:"test"},"Test mode. No real money is taken."),O("form",{onsubmit:async r=>{if(r.preventDefault(),i.disabled)return;let o=Object.fromEntries(new FormData(r.currentTarget));i.disabled=!0,i.textContent="Opening the payment page",t.textContent="";try{let l=await ao("book",{visit:o});li("begin_checkout",{currency:"CAD",value:250}),top.location.href=l.url}catch(l){i.disabled=!1,i.textContent=e,t.textContent=l.message}}},n("name","Your name",{autocomplete:"name",required:!0,maxlength:80}),n("phone","Phone",{type:"tel",autocomplete:"tel",required:!0,maxlength:30}),n("address","Street address",{autocomplete:"street-address",required:!0,maxlength:160}),n("postal","Postal code",{autocomplete:"postal-code",required:!0,maxlength:7,placeholder:"T2P 1J9",pattern:"[Tt](1[Yy]|2[A-Za-z]|3[A-Sa-s]) ?[0-9][A-Za-z][0-9]",title:"A Calgary postal code"}),n("times","Days and times that suit you",{maxlength:200,placeholder:"For example: weekday evenings"}),t,i),O("p",{class:"fine"},"Paid on Stripe. Your name, phone and address are used only for this visit and are not sent to Claude."),Sc(),O("div",{class:"foot"},O("button",{class:"link",onclick:wi},"Back to my report")))}async function Fd(n){let t=++Ze;Wn()?We.report():We.board(),$e("ask",br("Checking your booking"));let e;try{for(let r=0;r<8;r++){if(e=await Nm("order",{id:n}),t!==Ze)return;if(e.status!=="new")break;await new Promise(o=>setTimeout(o,3e3))}}catch(r){t===Ze&&Ca(r,()=>Fd(n));return}if(t!==Ze)return;let i=e.status==="booked";i&&localStorage.vastuVisitSeen!==n&&(localStorage.vastuVisitSeen=n,li("purchase",{currency:"CAD",value:250,transaction_id:e.ref})),$e("ask",O("h2",{},i?"Your site visit is booked":"Payment not received"),e.test&&O("p",{class:"test"},"Test booking. No real money was taken."),O("p",{class:"body"},i?`We will call the number ending in ${e.phone} to set the day and time.`:"Stripe has not confirmed a payment for this booking. If you have just paid, wait a minute and check again."),O("p",{class:"fine"},`Booking ${e.ref}`),Sc(),O("div",{class:"row"},i?O("button",{class:"main",onclick:Xt.history.length>=3?wi:oo},"Done"):O("button",{class:"main",onclick:()=>Fd(n)},"Check again")),!i&&O("div",{class:"foot"},O("button",{class:"link",onclick:()=>{delete localStorage.vastuVisit,oo()}},"Home")))}async function Mc(n,t="overview"){let e=++Ze;clearTimeout(vm),Wn()?We.report():We.board(),$e("ask",br("Opening your consultation"));let i="",r=Date.now(),o=async()=>{let l;try{l=await Nm("order",{id:n})}catch(u){e===Ze&&$e("ask",O("h2",{},"We could not open it"),O("p",{class:"sub"},u.message),O("div",{class:"row"},O("button",{class:"main",onclick:()=>Mc(n)},"Try again")),O("div",{class:"foot"},O("button",{class:"link",onclick:oo},"Home")));return}if(e!==Ze)return;if(l.status==="new"||l.status==="expired"){if(l.status==="new"&&Date.now()-r<3e4){vm=setTimeout(o,3e3);return}$e("ask",O("h2",{},"Payment not received"),O("p",{class:"sub"},"Stripe has not confirmed a payment for this order. If you have just paid, wait a minute and check again."),O("div",{class:"row"},O("button",{class:"main",onclick:()=>Mc(n)},"Check again")),O("div",{class:"foot"},O("button",{class:"link",onclick:()=>{delete localStorage.vastuOrder,oo()}},"Home")));return}localStorage.vastuBought!==n&&(localStorage.vastuBought=n,delete localStorage.vastuPending,li("purchase",{currency:"CAD",value:100,transaction_id:l.ref}));let c=JSON.stringify([l.status,l.stuck,l.chapters.map(u=>u.done),l.chat.length]);c!==i&&(i=c,yx(n,l,ti.querySelector(".chapter[open]")?.dataset.key||t)),l.status!=="ready"&&!l.stuck&&(vm=setTimeout(o,3e3))};o()}function yx(n,t,e){let i=ti.scrollTop,r=t.chapters.filter(f=>f.done).length,o=t.status==="ready",l=f=>f.done?O("details",{class:"chapter","data-key":f.key,open:f.key===e},O("summary",{},O("b",{},f.title)),O("p",{class:"body"},f.intro),f.sections.map(g=>O("section",{},O("h4",{},g.heading),O("p",{},g.body),g.steps.length>0&&O("ol",{},g.steps.map(m=>O("li",{},m))),g.note&&O("p",{class:"aside"},g.note)))):O("div",{class:"chapter soon"},O("b",{},f.title),O("small",{},"Being written")),c=O("textarea",{rows:2,maxlength:600,"aria-label":"Your question",placeholder:"Ask anything about your home"}),u=O("p",{class:"sub",role:"alert"}),d=O("button",{class:"main dark",onclick:async()=>{if(!c.value.trim())return;d.disabled=!0,d.textContent="Thinking about your home",u.textContent="";let f=Ze;try{let g=await Nm("ask",{id:n,q:c.value.trim()});f===Ze&&yx(n,g,null)}catch(g){u.textContent=g.message,d.disabled=!1,d.textContent="Ask"}}},"Ask");$e("ask",O("h2",{},"Your consultation"),t.test&&O("p",{class:"test"},"Test order. No real money was taken."),!o&&O("p",{class:"sub",role:"status"},t.stuck?`We are sorry, part of your reading could not be finished. Quote order ${t.ref} when you contact us.`:`${r} of 7 chapters are ready. This takes a few minutes. You can close the page and come back.`),...t.chapters.map(l),o&&O("section",{class:"talk"},O("h3",{},"Follow-up questions"),t.chat.map(f=>O("div",{class:"qa"},O("b",{},f.q),O("p",{},f.a))),t.left>0?[c,u,O("div",{class:"row"},d),O("p",{class:"fine"},`${t.left} of 10 questions left`)]:O("p",{class:"fine"},"You have used all 10 questions.")),O("div",{class:"row"},o&&O("button",{class:"main plain",onclick:()=>print()},"Print or save as PDF"),Xt.history.length>=3&&O("button",{class:"main plain",onclick:wi},"Free report")),Sc(),O("p",{class:"fine"},`Order ${t.ref}. Written by AI from Vastu tradition. Check building, electrical and gas work with a licensed professional.`)),ti.scrollTop=i}function Mx(n){$e("ask",O("h2",{},"Your privacy"),O("ul",{class:"list"},[["Your address","Stays on this phone. Map services see the place you look up. It is not saved or sent to Claude. If you book a site visit, we keep the address you type for that visit."],["Your answers","Rooms, directions and notes go to Claude, an AI by Anthropic, to write your results. With each report we save the date, home type, whether you own or rent, what matters most to you, which way the home faces, how many questions you answered, and each room with its direction and rating. This has no name, address or notes, and is kept in Google Firebase in Canada."],["A paid consultation","Your notes and reading are kept so you can reopen them. Stripe handles the payment, and we never see your card."],["Usage measurement","Only if you allow it. Google Analytics and Microsoft Clarity show us which screens people use. The text in this panel is hidden from them."]].map(([t,e])=>O("li",{},O("b",{},t),O("small",{},e)))),O("label",{class:"tick"},O("input",{type:"checkbox",checked:Id()==="yes",onchange:t=>Ld(t.currentTarget.checked)}),O("span",{},"Allow usage measurement")),O("div",{class:"row"},O("button",{class:"main",onclick:n},"Done")),Sc())}function eE(){let n=O("div",{id:"consent",role:"region","aria-label":"Usage measurement"},O("p",{},"May we measure which screens you use? Your answers stay hidden."),O("button",{onclick:()=>{Ld(!1),n.remove()}},"No thanks"),O("button",{class:"yes",onclick:()=>{Ld(!0),n.remove()}},"Allow"));document.body.append(n)}function Dm(n,t){let e=(Math.max(-80,Math.min(79.99,n))+80)/no.step,i=(t+180)/no.step,r=Math.floor(e),o=Math.floor(i)%no.w,l=e-r,c=i-Math.floor(i),u=(d,f)=>no.d[d*no.w+f%no.w];Sa=(u(r,o)*(1-c)+u(r,o+1)*c)*(1-l)+(u(r+1,o)*(1-c)+u(r+1,o+1)*c)*l}function iE(){so&&(removeEventListener("deviceorientation",so),removeEventListener("deviceorientationabsolute",so),so=null),clearTimeout(Sx)}async function Sm(n){let t=!0;try{typeof DeviceOrientationEvent<"u"&&DeviceOrientationEvent.requestPermission&&(t=await DeviceOrientationEvent.requestPermission(!0)==="granted")}catch{t=!1}We.compass();let e=null,i=0,r=0,o=null,l=O("button",{class:"main",disabled:!0,onclick:()=>Sr(n,ys(o),o,Math.round(e)%360)},"Waiting for the compass"),c=O("p",{class:"sub",role:"status"},"");$e("ask",O("h2",{},"Point your phone"),O("p",{class:"sub"},n.measure||"Hold the phone flat and point its top edge at the place."),c,O("div",{class:"row"},l),O("div",{class:"foot"},O("button",{class:"link",onclick:()=>Lm(n)},"Pick by hand instead")));let u=()=>{e==null&&(l.textContent="No compass found",c.textContent=t?"This device is not sending a compass reading. Open this link on your phone, or pick the direction by hand.":"Compass access was not allowed. Reload the page to allow it, or pick the direction by hand.")};nE(),so=d=>{let f=d.webkitCompassHeading;if(f==null){if(d.alpha==null||!(d.absolute||d.type==="deviceorientationabsolute"))return;f=360-d.alpha}f+=(screen.orientation?.angle||0)+(Sa||0);let g=f*Math.PI/180,m=e==null?1:.18;i+=(Math.sin(g)-i)*m,r+=(Math.cos(g)-r)*m,e=(Math.atan2(i,r)*180/Math.PI+360)%360;let _=ix[Math.round(e/45)%8];Ov(e),_!==o&&(o=_,Ys(o),navigator.vibrate?.(8),l.disabled=!1,l.textContent=`Use ${ys(o)}`);let M=Sa==null?"Allow location to correct for true north. It stays on your phone. Until then this can be off by up to 20\xB0.":`Corrected to true north for your area (${Math.abs(Math.round(Sa))}\xB0 ${Sa<0?"west":"east"}).`,w=Math.abs(d.beta||0)>40||Math.abs(d.gamma||0)>40,v=d.webkitCompassAccuracy<0||d.webkitCompassAccuracy>25;c.textContent=w?"Hold the phone flatter for a true reading.":v?"Weak signal. Move the phone in a figure of eight, away from metal.":M;let y=ro("#readout");y.hidden=!1,y.replaceChildren(O("b",{},ys(o)),O("span",{},Math.round(e)%360+"\xB0"))},addEventListener("deviceorientationabsolute",so),addEventListener("deviceorientation",so),Sx=setTimeout(u,2500)}function bc(){pm(),en=[],xd(Xt.home.type),mc(Xt.home.geo?.front),Xt.home.geo&&Dm(Xt.home.geo.lat,Xt.home.geo.lon);for(let n of Xt.history)if(n.zone){let t=Ed(n.icon,n.zone,n.verdict?.status,n.topic,n.pos);t?.real&&(t.pin=n.pin,en.push(t))}else n.tint&&fm(n.tint,n.verdict?.status)}var ro,ti,O,nx,ys,ix,D2,sx,rx,ox,ax,O2,xm,Nd,Dd,U2,bm,F2,xc,Xt,Yi,bi,Ze,Od,yc,ba,lx,Ea,Tm,Wn,Bd,Aa,z2,tx,br,Ca,V2,H2,Pm,io,Rm,ex,en,In,fx,gx,_x,Mm,$2,J2,xx,K2,Sc,vm,Nm,Hn,tE,Sa,nE,so,Sx,bx=Sn(()=>{zv();Jv();jv();Qv();ro=n=>document.querySelector(n),ti=ro("#panel"),O=(n,t={},...e)=>{let i=document.createElement(n);for(let[r,o]of Object.entries(t))r.startsWith("on")?i.addEventListener(r.slice(2),o):r==="class"?i.className=o:o===!0?i.setAttribute(r,""):o!==!1&&o!=null&&i.setAttribute(r,o);return i.append(...e.flat().filter(r=>r!=null&&r!==!1&&r!=="")),i},nx=[["NW","North-West","Vayavya"],["N","North","Uttara"],["NE","North-East","Ishanya"],["W","West","Paschima"],["CENTRE","Centre","Brahmasthan"],["E","East","Purva"],["SW","South-West","Nairutya"],["S","South","Dakshina"],["SE","South-East","Agneya"]],ys=n=>nx.find(t=>t[0]===n)?.[1],ix=["N","NE","E","SE","S","SW","W","NW"],D2=[["Back left",135],["Back",180],["Back right",-135],["Left side",90],["Centre",null],["Right side",-90],["Front left",45],["Front",0],["Front right",-45]],sx=n=>ix[(Math.round(n/45)%8+8)%8],rx=()=>/condo/i.test(Xt.home.type||""),ox=()=>rx()?"balcony or main window side":"street side",ax={good:"Good",okay:"Mixed",bad:"Needs attention",neutral:"Not judged"},O2={free:"Free",small:"Small cost",renovation:"Only if renovating"},xm=new URLSearchParams(location.hash.slice(1)).get("k")||location.hash.match(/^#([a-z0-9]{6,20})$/)?.[1]||new URLSearchParams(location.search).get("k"),Nd=location.hash.match(/^#order=([\w-]{24})$/)?.[1];Nd&&(localStorage.vastuOrder=Nd);Dd=location.hash.match(/^#visit=([\w-]{24})$/)?.[1];Dd&&(localStorage.vastuVisit=Dd);U2=xm||localStorage.vastuKey||"";xm&&(localStorage.vastuKey=xm);bm=["localhost","127.0.0.1"].includes(location.hostname),F2="anshulramba/v",xc=bm?"":null;Xt={home:{},history:[]};try{let n=JSON.parse(localStorage.vastu);Array.isArray(n?.history)&&(Xt=n)}catch{}Yi=()=>localStorage.vastu=JSON.stringify(Xt),bi=null,Ze=0;Od={"-1":"Basement",0:"Main",1:"Upper",2:"Top"},yc=()=>/condo/i.test(Xt.home.type||"")?[0]:/suite/i.test(Xt.home.type||"")?[-1]:/town/i.test(Xt.home.type||"")?[-1,0,1,2]:[-1,0,1],ba=0,lx=n=>yc().length>1&&n!=null?`, ${Od[n].toLowerCase()} floor`:"",Ea=n=>{ba=n,yv(n)},Tm=n=>{if(n?.icon!=="entrance")return"";let t=Ev(n);return`. It opens facing ${ys(t.zone)}, ${t.deg}\xB0`},Wn=()=>Xt.home.geo?.w?Xt.home.geo:null,Bd=(n,t)=>n==="CENTRE"?"Centre":`${ys(n)}, ${t}\xB0`,Aa=n=>{bi=ao("question",{focus:n}),bi.catch(()=>{})};z2=matchMedia("(min-width:540px) and (max-height:500px) and (orientation:landscape)");tx=window.visualViewport;tx?.addEventListener("resize",()=>{let n=document.activeElement?.matches("input:not([type=range],[type=checkbox]),textarea"),t=n?Math.max(0,innerHeight-tx.height):0;document.documentElement.style.setProperty("--kb",(t>80?Math.round(t):0)+"px"),t>80&&document.activeElement.scrollIntoView({block:"center"})});new ResizeObserver(Em).observe(ti);addEventListener("resize",Em);br=n=>O("div",{class:"wait",role:"status"},O("div",{class:"dial"}),O("p",{},n)),Ca=(n,t)=>$e("ask",O("h2",{},"That did not go through"),O("p",{class:"sub"},n.message),O("div",{class:"row"},O("button",{class:"main",onclick:t},"Try again")));V2=[["type","What kind of home is it?",["Detached house","Townhouse or semi","Condo or apartment","Basement suite","Buying or building"]],["tenure","Do you own it?",["Own","Rent","Not bought yet"]],["concern","What matters most to you?",["General check","Peace at home","Better sleep","Money and work","Studies"]]];H2=[["entrance","Main door","#ffb52e"],["kitchen","Kitchen","#ff7a3c"],["bedroom","Primary bedroom","#4f8fd9"],["bedroom","Bedroom","#4f8fd9"],["toilet","Bathroom","#5fc4c9"],["living","Living room","#63b56c"],["other","Dining","#d9a05c"],["pooja","Prayer room","#ffc531"],["stairs","Stairs","#c58a5b"],["garage","Garage","#8c99a3"],["study","Office","#9a86d8"],["laundry","Laundry","#86b9d6"],["fireplace","Fireplace","#e2552f"],["furnace","Furnace","#b5716a"]],Pm=(n,t)=>{let e=yc().filter(r=>!t||t.includes(r));if(e.length<2)return null;let i=O("div",{class:"seg",role:"tablist","aria-label":"Floor"},e.map(r=>O("button",{role:"tab","aria-selected":String(r===ba),onclick:o=>{Ea(r),[...i.children].forEach(l=>l.setAttribute("aria-selected",String(l===o.currentTarget))),n?.(r)}},Od[r])));return i},io=!1,Rm=O("div",{id:"tools"});document.body.append(Rm);ex=()=>{io&&Rm.firstChild.click()},en=[],In=null,fx=n=>new Promise((t,e)=>{let i=new Image;i.onload=()=>t(i),i.onerror=()=>e(Error("That file is not a picture we can open. Try a screenshot of the plan.")),i.src=n});gx=n=>{let t=_c(n.pos,n.icon);return{zone:t.zone,degrees:t.deg,answer:(t.zone==="CENTRE"?"In the centre of the home":Bd(t.zone,t.deg)+" from the centre of the home")+lx(n.pos.f)+Tm(n)}};_x=(n,t)=>{let e=gx(n),i=n.pin&&t.find(o=>o.pin===n.pin),r=i&&i.answer===e.answer;return n.pin||=crypto.randomUUID(),{...i||{topic:n.label,question:`Where is the ${n.label}?`,icon:n.icon},...e,pos:{...n.pos},pin:n.pin,verdict:r?i.verdict:null}};Mm="CA$100",$2=["A full reading of every room and floor","4 to 6 pujas chosen for your home, with samagri and steps","A daily practice and a 40-day start","Colours and objects for all eight directions","What to change if you renovate or move","Your own questions answered, plus 10 follow-ups"],J2=()=>{let n=localStorage.vastuOrder;return O("section",{class:"offer"},O("h3",{},n?"Your deeper consultation":"Go much deeper"),O("p",{},n?"Your written reading is saved on this phone.":"A long written consultation on this home, in seven chapters. You can keep it and print it."),!n&&O("ul",{},$2.map(t=>O("li",{},t))),O("div",{class:"row"},O("button",{class:"main",onclick:()=>n?Mc(n):j2()},n?"Open my consultation":`Get the consultation, ${Mm}`)),K2()&&O("div",{class:"visit"},O("h3",{},localStorage.vastuVisit?"Your site visit":"We can come to you in Calgary"),O("p",{},localStorage.vastuVisit?"Your in-person consultation is saved here.":"One in-person consultation at your home. We walk through it with you, room by room."),O("div",{class:"row"},O("button",{class:"main cream",onclick:()=>localStorage.vastuVisit?Fd(localStorage.vastuVisit):Q2()},localStorage.vastuVisit?"See my booking":`Book a site visit, ${xx}`))))},xx="CA$250",K2=()=>{let n=Xt.home.geo;return!n?.lat||Math.hypot((n.lat-51.0447)*111,(n.lon+114.0719)*70)<35},Sc=()=>O("p",{class:"fine"},Hn.refunds||"",Hn.refunds&&Hn.contact?" ":"",Hn.contact?O("a",{href:"mailto:"+Hn.contact},Hn.contact):"");vm=0,Nm=async(n,t)=>{let e=await wm("/api/"+n,{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify(t)}),i=await e.json();if(!e.ok)throw Object.assign(Error(i.error),{code:e.status});return i};addEventListener("beforeprint",()=>ti.querySelectorAll("details").forEach(n=>n.open=!0));Hn={},tE=(async()=>{try{let n=await wm("/config",{});n.ok&&(Hn=await n.json())}catch{}_m(Hn),(Hn.ga||Hn.clarity)&&!Id()&&eE()})();Sa=null;nE=()=>{Sa==null&&navigator.geolocation?.getCurrentPosition(n=>Dm(n.coords.latitude,n.coords.longitude),()=>{},{maximumAge:864e5,timeout:15e3})},so=null,Sx=0;Xt.history=Xt.history.filter(n=>n.verdict||n.pos);Wn()&&Cm();for(let n of[-1,0,1,2]){let t=localStorage["vastuPlan"+n];t&&fx(t).then(e=>{let i=document.createElement("canvas");i.width=e.width,i.height=e.height,i.getContext("2d").drawImage(e,0,0),Sd(i,n),bc()},()=>{})}bc();ro("#brand").addEventListener("click",oo);Nd?(history.replaceState(null,"",location.pathname),Mc(Nd)):Dd?(history.replaceState(null,"",location.pathname),Fd(Dd)):location.hash==="#cancelled"&&Xt.history.length>=3?(history.replaceState(null,"",location.pathname),tE.then(wi)):oo()});var rE=screen.width>screen.height==innerWidth>innerHeight?screen.width:screen.height,oE=top===self&&navigator.maxTouchPoints>0&&Math.min(screen.width,screen.height)<600&&innerWidth>rE*1.25;if(oE){let n=document.createElement("iframe");n.src=location.href.split("#")[0].replace(/\?.*/,"")+"?phone"+location.search.replace("?","&")+location.hash,n.allow="geolocation; accelerometer; gyroscope; magnetometer; payment",n.title=document.title;let t=()=>{let e=innerWidth/(screen.width>screen.height==innerWidth>innerHeight?screen.width:screen.height);n.style.cssText=`position:fixed;left:0;top:0;border:0;transform-origin:0 0;width:${innerWidth/e}px;height:${innerHeight/e}px;transform:scale(${e})`};document.body.replaceChildren(n),t(),addEventListener("resize",t),location.hash&&history.replaceState(null,"",location.pathname)}else Promise.resolve().then(()=>bx());
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)

leaflet/dist/leaflet-src.js:
  (* @preserve
   * Leaflet 1.9.4, a JS library for interactive maps. https://leafletjs.com
   * (c) 2010-2023 Vladimir Agafonkin, (c) 2010-2011 CloudMade
   *)
*/
