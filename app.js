var Qv=Object.create;var Cm=Object.defineProperty;var tx=Object.getOwnPropertyDescriptor;var ex=Object.getOwnPropertyNames;var nx=Object.getPrototypeOf,ix=Object.prototype.hasOwnProperty;var sx=(n,t)=>()=>{try{return t||n((t={exports:{}}).exports,t),t.exports}catch(e){throw t=0,e}};var rx=(n,t,e,i)=>{if(t&&typeof t=="object"||typeof t=="function")for(let r of ex(t))!ix.call(n,r)&&r!==e&&Cm(n,r,{get:()=>t[r],enumerable:!(i=tx(t,r))||i.enumerable});return n};var ox=(n,t,e)=>(e=n!=null?Qv(nx(n)):{},rx(t||!n||!n.__esModule?Cm(e,"default",{value:n,enumerable:!0}):e,n));var P0=sx((od,C0)=>{(function(n,t){typeof od=="object"&&typeof C0<"u"?t(od):typeof define=="function"&&define.amd?define(["exports"],t):(n=typeof globalThis<"u"?globalThis:n||self,t(n.leaflet={}))})(od,(function(n){"use strict";var t="1.9.4";function e(s){var a,h,p,S;for(h=1,p=arguments.length;h<p;h++){S=arguments[h];for(a in S)s[a]=S[a]}return s}var i=Object.create||(function(){function s(){}return function(a){return s.prototype=a,new s}})();function r(s,a){var h=Array.prototype.slice;if(s.bind)return s.bind.apply(s,h.call(arguments,1));var p=h.call(arguments,2);return function(){return s.apply(a,p.length?p.concat(h.call(arguments)):arguments)}}var o=0;function l(s){return"_leaflet_id"in s||(s._leaflet_id=++o),s._leaflet_id}function c(s,a,h){var p,S,I,B;return B=function(){p=!1,S&&(I.apply(h,S),S=!1)},I=function(){p?S=arguments:(s.apply(h,arguments),setTimeout(B,a),p=!0)},I}function u(s,a,h){var p=a[1],S=a[0],I=p-S;return s===p&&h?s:((s-S)%I+I)%I+S}function d(){return!1}function f(s,a){if(a===!1)return s;var h=Math.pow(10,a===void 0?6:a);return Math.round(s*h)/h}function g(s){return s.trim?s.trim():s.replace(/^\s+|\s+$/g,"")}function m(s){return g(s).split(/\s+/)}function _(s,a){Object.prototype.hasOwnProperty.call(s,"options")||(s.options=s.options?i(s.options):{});for(var h in a)s.options[h]=a[h];return s.options}function M(s,a,h){var p=[];for(var S in s)p.push(encodeURIComponent(h?S.toUpperCase():S)+"="+encodeURIComponent(s[S]));return(!a||a.indexOf("?")===-1?"?":"&")+p.join("&")}var w=/\{ *([\w_ -]+) *\}/g;function v(s,a){return s.replace(w,function(h,p){var S=a[p];if(S===void 0)throw new Error("No value provided for variable "+h);return typeof S=="function"&&(S=S(a)),S})}var y=Array.isArray||function(s){return Object.prototype.toString.call(s)==="[object Array]"};function b(s,a){for(var h=0;h<s.length;h++)if(s[h]===a)return h;return-1}var E="data:image/gif;base64,R0lGODlhAQABAAD/ACwAAAAAAQABAAACADs=";function T(s){return window["webkit"+s]||window["moz"+s]||window["ms"+s]}var N=0;function C(s){var a=+new Date,h=Math.max(0,16-(a-N));return N=a+h,window.setTimeout(s,h)}var x=window.requestAnimationFrame||T("RequestAnimationFrame")||C,A=window.cancelAnimationFrame||T("CancelAnimationFrame")||T("CancelRequestAnimationFrame")||function(s){window.clearTimeout(s)};function O(s,a,h){if(h&&x===C)s.call(a);else return x.call(window,r(s,a))}function D(s){s&&A.call(window,s)}var W={__proto__:null,extend:e,create:i,bind:r,get lastId(){return o},stamp:l,throttle:c,wrapNum:u,falseFn:d,formatNum:f,trim:g,splitWords:m,setOptions:_,getParamString:M,template:v,isArray:y,indexOf:b,emptyImageUrl:E,requestFn:x,cancelFn:A,requestAnimFrame:O,cancelAnimFrame:D};function H(){}H.extend=function(s){var a=function(){_(this),this.initialize&&this.initialize.apply(this,arguments),this.callInitHooks()},h=a.__super__=this.prototype,p=i(h);p.constructor=a,a.prototype=p;for(var S in this)Object.prototype.hasOwnProperty.call(this,S)&&S!=="prototype"&&S!=="__super__"&&(a[S]=this[S]);return s.statics&&e(a,s.statics),s.includes&&(V(s.includes),e.apply(null,[p].concat(s.includes))),e(p,s),delete p.statics,delete p.includes,p.options&&(p.options=h.options?i(h.options):{},e(p.options,s.options)),p._initHooks=[],p.callInitHooks=function(){if(!this._initHooksCalled){h.callInitHooks&&h.callInitHooks.call(this),this._initHooksCalled=!0;for(var I=0,B=p._initHooks.length;I<B;I++)p._initHooks[I].call(this)}},a},H.include=function(s){var a=this.prototype.options;return e(this.prototype,s),s.options&&(this.prototype.options=a,this.mergeOptions(s.options)),this},H.mergeOptions=function(s){return e(this.prototype.options,s),this},H.addInitHook=function(s){var a=Array.prototype.slice.call(arguments,1),h=typeof s=="function"?s:function(){this[s].apply(this,a)};return this.prototype._initHooks=this.prototype._initHooks||[],this.prototype._initHooks.push(h),this};function V(s){if(!(typeof L>"u"||!L||!L.Mixin)){s=y(s)?s:[s];for(var a=0;a<s.length;a++)s[a]===L.Mixin.Events&&console.warn("Deprecated include of L.Mixin.Events: this property will be removed in future releases, please inherit from L.Evented instead.",new Error().stack)}}var Z={on:function(s,a,h){if(typeof s=="object")for(var p in s)this._on(p,s[p],a);else{s=m(s);for(var S=0,I=s.length;S<I;S++)this._on(s[S],a,h)}return this},off:function(s,a,h){if(!arguments.length)delete this._events;else if(typeof s=="object")for(var p in s)this._off(p,s[p],a);else{s=m(s);for(var S=arguments.length===1,I=0,B=s.length;I<B;I++)S?this._off(s[I]):this._off(s[I],a,h)}return this},_on:function(s,a,h,p){if(typeof a!="function"){console.warn("wrong listener type: "+typeof a);return}if(this._listens(s,a,h)===!1){h===this&&(h=void 0);var S={fn:a,ctx:h};p&&(S.once=!0),this._events=this._events||{},this._events[s]=this._events[s]||[],this._events[s].push(S)}},_off:function(s,a,h){var p,S,I;if(this._events&&(p=this._events[s],!!p)){if(arguments.length===1){if(this._firingCount)for(S=0,I=p.length;S<I;S++)p[S].fn=d;delete this._events[s];return}if(typeof a!="function"){console.warn("wrong listener type: "+typeof a);return}var B=this._listens(s,a,h);if(B!==!1){var tt=p[B];this._firingCount&&(tt.fn=d,this._events[s]=p=p.slice()),p.splice(B,1)}}},fire:function(s,a,h){if(!this.listens(s,h))return this;var p=e({},a,{type:s,target:this,sourceTarget:a&&a.sourceTarget||this});if(this._events){var S=this._events[s];if(S){this._firingCount=this._firingCount+1||1;for(var I=0,B=S.length;I<B;I++){var tt=S[I],rt=tt.fn;tt.once&&this.off(s,rt,tt.ctx),rt.call(tt.ctx||this,p)}this._firingCount--}}return h&&this._propagateEvent(p),this},listens:function(s,a,h,p){typeof s!="string"&&console.warn('"string" type argument expected');var S=a;typeof a!="function"&&(p=!!a,S=void 0,h=void 0);var I=this._events&&this._events[s];if(I&&I.length&&this._listens(s,S,h)!==!1)return!0;if(p){for(var B in this._eventParents)if(this._eventParents[B].listens(s,a,h,p))return!0}return!1},_listens:function(s,a,h){if(!this._events)return!1;var p=this._events[s]||[];if(!a)return!!p.length;h===this&&(h=void 0);for(var S=0,I=p.length;S<I;S++)if(p[S].fn===a&&p[S].ctx===h)return S;return!1},once:function(s,a,h){if(typeof s=="object")for(var p in s)this._on(p,s[p],a,!0);else{s=m(s);for(var S=0,I=s.length;S<I;S++)this._on(s[S],a,h,!0)}return this},addEventParent:function(s){return this._eventParents=this._eventParents||{},this._eventParents[l(s)]=s,this},removeEventParent:function(s){return this._eventParents&&delete this._eventParents[l(s)],this},_propagateEvent:function(s){for(var a in this._eventParents)this._eventParents[a].fire(s.type,e({layer:s.target,propagatedFrom:s.target},s),!0)}};Z.addEventListener=Z.on,Z.removeEventListener=Z.clearAllEventListeners=Z.off,Z.addOneTimeEventListener=Z.once,Z.fireEvent=Z.fire,Z.hasEventListeners=Z.listens;var j=H.extend(Z);function Y(s,a,h){this.x=h?Math.round(s):s,this.y=h?Math.round(a):a}var K=Math.trunc||function(s){return s>0?Math.floor(s):Math.ceil(s)};Y.prototype={clone:function(){return new Y(this.x,this.y)},add:function(s){return this.clone()._add(J(s))},_add:function(s){return this.x+=s.x,this.y+=s.y,this},subtract:function(s){return this.clone()._subtract(J(s))},_subtract:function(s){return this.x-=s.x,this.y-=s.y,this},divideBy:function(s){return this.clone()._divideBy(s)},_divideBy:function(s){return this.x/=s,this.y/=s,this},multiplyBy:function(s){return this.clone()._multiplyBy(s)},_multiplyBy:function(s){return this.x*=s,this.y*=s,this},scaleBy:function(s){return new Y(this.x*s.x,this.y*s.y)},unscaleBy:function(s){return new Y(this.x/s.x,this.y/s.y)},round:function(){return this.clone()._round()},_round:function(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this},floor:function(){return this.clone()._floor()},_floor:function(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this},ceil:function(){return this.clone()._ceil()},_ceil:function(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this},trunc:function(){return this.clone()._trunc()},_trunc:function(){return this.x=K(this.x),this.y=K(this.y),this},distanceTo:function(s){s=J(s);var a=s.x-this.x,h=s.y-this.y;return Math.sqrt(a*a+h*h)},equals:function(s){return s=J(s),s.x===this.x&&s.y===this.y},contains:function(s){return s=J(s),Math.abs(s.x)<=Math.abs(this.x)&&Math.abs(s.y)<=Math.abs(this.y)},toString:function(){return"Point("+f(this.x)+", "+f(this.y)+")"}};function J(s,a,h){return s instanceof Y?s:y(s)?new Y(s[0],s[1]):s==null?s:typeof s=="object"&&"x"in s&&"y"in s?new Y(s.x,s.y):new Y(s,a,h)}function nt(s,a){if(s)for(var h=a?[s,a]:s,p=0,S=h.length;p<S;p++)this.extend(h[p])}nt.prototype={extend:function(s){var a,h;if(!s)return this;if(s instanceof Y||typeof s[0]=="number"||"x"in s)a=h=J(s);else if(s=ht(s),a=s.min,h=s.max,!a||!h)return this;return!this.min&&!this.max?(this.min=a.clone(),this.max=h.clone()):(this.min.x=Math.min(a.x,this.min.x),this.max.x=Math.max(h.x,this.max.x),this.min.y=Math.min(a.y,this.min.y),this.max.y=Math.max(h.y,this.max.y)),this},getCenter:function(s){return J((this.min.x+this.max.x)/2,(this.min.y+this.max.y)/2,s)},getBottomLeft:function(){return J(this.min.x,this.max.y)},getTopRight:function(){return J(this.max.x,this.min.y)},getTopLeft:function(){return this.min},getBottomRight:function(){return this.max},getSize:function(){return this.max.subtract(this.min)},contains:function(s){var a,h;return typeof s[0]=="number"||s instanceof Y?s=J(s):s=ht(s),s instanceof nt?(a=s.min,h=s.max):a=h=s,a.x>=this.min.x&&h.x<=this.max.x&&a.y>=this.min.y&&h.y<=this.max.y},intersects:function(s){s=ht(s);var a=this.min,h=this.max,p=s.min,S=s.max,I=S.x>=a.x&&p.x<=h.x,B=S.y>=a.y&&p.y<=h.y;return I&&B},overlaps:function(s){s=ht(s);var a=this.min,h=this.max,p=s.min,S=s.max,I=S.x>a.x&&p.x<h.x,B=S.y>a.y&&p.y<h.y;return I&&B},isValid:function(){return!!(this.min&&this.max)},pad:function(s){var a=this.min,h=this.max,p=Math.abs(a.x-h.x)*s,S=Math.abs(a.y-h.y)*s;return ht(J(a.x-p,a.y-S),J(h.x+p,h.y+S))},equals:function(s){return s?(s=ht(s),this.min.equals(s.getTopLeft())&&this.max.equals(s.getBottomRight())):!1}};function ht(s,a){return!s||s instanceof nt?s:new nt(s,a)}function xt(s,a){if(s)for(var h=a?[s,a]:s,p=0,S=h.length;p<S;p++)this.extend(h[p])}xt.prototype={extend:function(s){var a=this._southWest,h=this._northEast,p,S;if(s instanceof Bt)p=s,S=s;else if(s instanceof xt){if(p=s._southWest,S=s._northEast,!p||!S)return this}else return s?this.extend(et(s)||bt(s)):this;return!a&&!h?(this._southWest=new Bt(p.lat,p.lng),this._northEast=new Bt(S.lat,S.lng)):(a.lat=Math.min(p.lat,a.lat),a.lng=Math.min(p.lng,a.lng),h.lat=Math.max(S.lat,h.lat),h.lng=Math.max(S.lng,h.lng)),this},pad:function(s){var a=this._southWest,h=this._northEast,p=Math.abs(a.lat-h.lat)*s,S=Math.abs(a.lng-h.lng)*s;return new xt(new Bt(a.lat-p,a.lng-S),new Bt(h.lat+p,h.lng+S))},getCenter:function(){return new Bt((this._southWest.lat+this._northEast.lat)/2,(this._southWest.lng+this._northEast.lng)/2)},getSouthWest:function(){return this._southWest},getNorthEast:function(){return this._northEast},getNorthWest:function(){return new Bt(this.getNorth(),this.getWest())},getSouthEast:function(){return new Bt(this.getSouth(),this.getEast())},getWest:function(){return this._southWest.lng},getSouth:function(){return this._southWest.lat},getEast:function(){return this._northEast.lng},getNorth:function(){return this._northEast.lat},contains:function(s){typeof s[0]=="number"||s instanceof Bt||"lat"in s?s=et(s):s=bt(s);var a=this._southWest,h=this._northEast,p,S;return s instanceof xt?(p=s.getSouthWest(),S=s.getNorthEast()):p=S=s,p.lat>=a.lat&&S.lat<=h.lat&&p.lng>=a.lng&&S.lng<=h.lng},intersects:function(s){s=bt(s);var a=this._southWest,h=this._northEast,p=s.getSouthWest(),S=s.getNorthEast(),I=S.lat>=a.lat&&p.lat<=h.lat,B=S.lng>=a.lng&&p.lng<=h.lng;return I&&B},overlaps:function(s){s=bt(s);var a=this._southWest,h=this._northEast,p=s.getSouthWest(),S=s.getNorthEast(),I=S.lat>a.lat&&p.lat<h.lat,B=S.lng>a.lng&&p.lng<h.lng;return I&&B},toBBoxString:function(){return[this.getWest(),this.getSouth(),this.getEast(),this.getNorth()].join(",")},equals:function(s,a){return s?(s=bt(s),this._southWest.equals(s.getSouthWest(),a)&&this._northEast.equals(s.getNorthEast(),a)):!1},isValid:function(){return!!(this._southWest&&this._northEast)}};function bt(s,a){return s instanceof xt?s:new xt(s,a)}function Bt(s,a,h){if(isNaN(s)||isNaN(a))throw new Error("Invalid LatLng object: ("+s+", "+a+")");this.lat=+s,this.lng=+a,h!==void 0&&(this.alt=+h)}Bt.prototype={equals:function(s,a){if(!s)return!1;s=et(s);var h=Math.max(Math.abs(this.lat-s.lat),Math.abs(this.lng-s.lng));return h<=(a===void 0?1e-9:a)},toString:function(s){return"LatLng("+f(this.lat,s)+", "+f(this.lng,s)+")"},distanceTo:function(s){return zt.distance(this,et(s))},wrap:function(){return zt.wrapLatLng(this)},toBounds:function(s){var a=180*s/40075017,h=a/Math.cos(Math.PI/180*this.lat);return bt([this.lat-a,this.lng-h],[this.lat+a,this.lng+h])},clone:function(){return new Bt(this.lat,this.lng,this.alt)}};function et(s,a,h){return s instanceof Bt?s:y(s)&&typeof s[0]!="object"?s.length===3?new Bt(s[0],s[1],s[2]):s.length===2?new Bt(s[0],s[1]):null:s==null?s:typeof s=="object"&&"lat"in s?new Bt(s.lat,"lng"in s?s.lng:s.lon,s.alt):a===void 0?null:new Bt(s,a,h)}var Tt={latLngToPoint:function(s,a){var h=this.projection.project(s),p=this.scale(a);return this.transformation._transform(h,p)},pointToLatLng:function(s,a){var h=this.scale(a),p=this.transformation.untransform(s,h);return this.projection.unproject(p)},project:function(s){return this.projection.project(s)},unproject:function(s){return this.projection.unproject(s)},scale:function(s){return 256*Math.pow(2,s)},zoom:function(s){return Math.log(s/256)/Math.LN2},getProjectedBounds:function(s){if(this.infinite)return null;var a=this.projection.bounds,h=this.scale(s),p=this.transformation.transform(a.min,h),S=this.transformation.transform(a.max,h);return new nt(p,S)},infinite:!1,wrapLatLng:function(s){var a=this.wrapLng?u(s.lng,this.wrapLng,!0):s.lng,h=this.wrapLat?u(s.lat,this.wrapLat,!0):s.lat,p=s.alt;return new Bt(h,a,p)},wrapLatLngBounds:function(s){var a=s.getCenter(),h=this.wrapLatLng(a),p=a.lat-h.lat,S=a.lng-h.lng;if(p===0&&S===0)return s;var I=s.getSouthWest(),B=s.getNorthEast(),tt=new Bt(I.lat-p,I.lng-S),rt=new Bt(B.lat-p,B.lng-S);return new xt(tt,rt)}},zt=e({},Tt,{wrapLng:[-180,180],R:6371e3,distance:function(s,a){var h=Math.PI/180,p=s.lat*h,S=a.lat*h,I=Math.sin((a.lat-s.lat)*h/2),B=Math.sin((a.lng-s.lng)*h/2),tt=I*I+Math.cos(p)*Math.cos(S)*B*B,rt=2*Math.atan2(Math.sqrt(tt),Math.sqrt(1-tt));return this.R*rt}}),$t=6378137,Dt={R:$t,MAX_LATITUDE:85.0511287798,project:function(s){var a=Math.PI/180,h=this.MAX_LATITUDE,p=Math.max(Math.min(h,s.lat),-h),S=Math.sin(p*a);return new Y(this.R*s.lng*a,this.R*Math.log((1+S)/(1-S))/2)},unproject:function(s){var a=180/Math.PI;return new Bt((2*Math.atan(Math.exp(s.y/this.R))-Math.PI/2)*a,s.x*a/this.R)},bounds:(function(){var s=$t*Math.PI;return new nt([-s,-s],[s,s])})()};function Jt(s,a,h,p){if(y(s)){this._a=s[0],this._b=s[1],this._c=s[2],this._d=s[3];return}this._a=s,this._b=a,this._c=h,this._d=p}Jt.prototype={transform:function(s,a){return this._transform(s.clone(),a)},_transform:function(s,a){return a=a||1,s.x=a*(this._a*s.x+this._b),s.y=a*(this._c*s.y+this._d),s},untransform:function(s,a){return a=a||1,new Y((s.x/a-this._b)/this._a,(s.y/a-this._d)/this._c)}};function Ue(s,a,h,p){return new Jt(s,a,h,p)}var Kt=e({},zt,{code:"EPSG:3857",projection:Dt,transformation:(function(){var s=.5/(Math.PI*Dt.R);return Ue(s,.5,-s,.5)})()}),pe=e({},Kt,{code:"EPSG:900913"});function Te(s){return document.createElementNS("http://www.w3.org/2000/svg",s)}function dt(s,a){var h="",p,S,I,B,tt,rt;for(p=0,I=s.length;p<I;p++){for(tt=s[p],S=0,B=tt.length;S<B;S++)rt=tt[S],h+=(S?"L":"M")+rt.x+" "+rt.y;h+=a?at.svg?"z":"x":""}return h||"M0 0"}var Et=document.documentElement.style,Mt="ActiveXObject"in window,Xt=Mt&&!document.addEventListener,Lt="msLaunchUri"in navigator&&!("documentMode"in document),ae=Gt("webkit"),qt=Gt("android"),me=Gt("android 2")||Gt("android 3"),Se=parseInt(/WebKit\/([0-9]+)|$/.exec(navigator.userAgent)[1],10),Re=qt&&Gt("Google")&&Se<537&&!("AudioNode"in window),G=!!window.opera,$e=!Lt&&Gt("chrome"),ge=Gt("gecko")&&!ae&&!G&&!Mt,Oe=!$e&&Gt("safari"),At=Gt("phantom"),He="OTransition"in Et,Qt=navigator.platform.indexOf("Win")===0,se=Mt&&"transition"in Et,U="WebKitCSSMatrix"in window&&"m11"in new window.WebKitCSSMatrix&&!me,P="MozPerspective"in Et,$=!window.L_DISABLE_3D&&(se||U||P)&&!He&&!At,mt=typeof orientation<"u"||Gt("mobile"),ut=mt&&ae,Ct=mt&&U,It=!window.PointerEvent&&window.MSPointerEvent,lt=!!(window.PointerEvent||It),ct="ontouchstart"in window||!!window.TouchEvent,Pt=!window.L_NO_TOUCH&&(ct||lt),Zt=mt&&G,F=mt&&ge,ot=(window.devicePixelRatio||window.screen.deviceXDPI/window.screen.logicalXDPI)>1,gt=(function(){var s=!1;try{var a=Object.defineProperty({},"passive",{get:function(){s=!0}});window.addEventListener("testPassiveEventSupport",d,a),window.removeEventListener("testPassiveEventSupport",d,a)}catch{}return s})(),St=(function(){return!!document.createElement("canvas").getContext})(),Nt=!!(document.createElementNS&&Te("svg").createSVGRect),Ut=!!Nt&&(function(){var s=document.createElement("div");return s.innerHTML="<svg/>",(s.firstChild&&s.firstChild.namespaceURI)==="http://www.w3.org/2000/svg"})(),ie=!Nt&&(function(){try{var s=document.createElement("div");s.innerHTML='<v:shape adj="1"/>';var a=s.firstChild;return a.style.behavior="url(#default#VML)",a&&typeof a.adj=="object"}catch{return!1}})(),_t=navigator.platform.indexOf("Mac")===0,he=navigator.platform.indexOf("Linux")===0;function Gt(s){return navigator.userAgent.toLowerCase().indexOf(s)>=0}var at={ie:Mt,ielt9:Xt,edge:Lt,webkit:ae,android:qt,android23:me,androidStock:Re,opera:G,chrome:$e,gecko:ge,safari:Oe,phantom:At,opera12:He,win:Qt,ie3d:se,webkit3d:U,gecko3d:P,any3d:$,mobile:mt,mobileWebkit:ut,mobileWebkit3d:Ct,msPointer:It,pointer:lt,touch:Pt,touchNative:ct,mobileOpera:Zt,mobileGecko:F,retina:ot,passiveEvents:gt,canvas:St,svg:Nt,vml:ie,inlineSvg:Ut,mac:_t,linux:he},ue=at.msPointer?"MSPointerDown":"pointerdown",Ke=at.msPointer?"MSPointerMove":"pointermove",Gn=at.msPointer?"MSPointerUp":"pointerup",la=at.msPointer?"MSPointerCancel":"pointercancel",cr={touchstart:ue,touchmove:Ke,touchend:Gn,touchcancel:la},rc={touchstart:dr,touchmove:ur,touchend:ur,touchcancel:ur},rs={},ca=!1;function os(s,a,h){return a==="touchstart"&&lc(),rc[a]?(h=rc[a].bind(this,h),s.addEventListener(cr[a],h,!1),h):(console.warn("wrong event specified:",a),d)}function ha(s,a,h){if(!cr[a]){console.warn("wrong event specified:",a);return}s.removeEventListener(cr[a],h,!1)}function oc(s){rs[s.pointerId]=s}function ac(s){rs[s.pointerId]&&(rs[s.pointerId]=s)}function hr(s){delete rs[s.pointerId]}function lc(){ca||(document.addEventListener(ue,oc,!0),document.addEventListener(Ke,ac,!0),document.addEventListener(Gn,hr,!0),document.addEventListener(la,hr,!0),ca=!0)}function ur(s,a){if(a.pointerType!==(a.MSPOINTER_TYPE_MOUSE||"mouse")){a.touches=[];for(var h in rs)a.touches.push(rs[h]);a.changedTouches=[a],s(a)}}function dr(s,a){a.MSPOINTER_TYPE_TOUCH&&a.pointerType===a.MSPOINTER_TYPE_TOUCH&&yn(a),ur(s,a)}function ud(s){var a={},h,p;for(p in s)h=s[p],a[p]=h&&h.bind?h.bind(s):h;return s=a,a.type="dblclick",a.detail=2,a.isTrusted=!1,a._simulated=!0,a}var cc=200;function hc(s,a){s.addEventListener("dblclick",a);var h=0,p;function S(I){if(I.detail!==1){p=I.detail;return}if(!(I.pointerType==="mouse"||I.sourceCapabilities&&!I.sourceCapabilities.firesTouchEvents)){var B=Wp(I);if(!(B.some(function(rt){return rt instanceof HTMLLabelElement&&rt.attributes.for})&&!B.some(function(rt){return rt instanceof HTMLInputElement||rt instanceof HTMLSelectElement}))){var tt=Date.now();tt-h<=cc?(p++,p===2&&a(ud(I))):p=1,h=tt}}}return s.addEventListener("click",S),{dblclick:a,simDblclick:S}}function dd(s,a){s.removeEventListener("dblclick",a.dblclick),s.removeEventListener("click",a.simDblclick)}var ua=ze(["transform","webkitTransform","OTransform","MozTransform","msTransform"]),fr=ze(["webkitTransition","transition","OTransition","MozTransition","msTransition"]),da=fr==="webkitTransition"||fr==="OTransition"?fr+"End":"transitionend";function R(s){return typeof s=="string"?document.getElementById(s):s}function k(s,a){var h=s.style[a]||s.currentStyle&&s.currentStyle[a];if((!h||h==="auto")&&document.defaultView){var p=document.defaultView.getComputedStyle(s,null);h=p?p[a]:null}return h==="auto"?null:h}function q(s,a,h){var p=document.createElement(s);return p.className=a||"",h&&h.appendChild(p),p}function X(s){var a=s.parentNode;a&&a.removeChild(s)}function Q(s){for(;s.firstChild;)s.removeChild(s.firstChild)}function wt(s){var a=s.parentNode;a&&a.lastChild!==s&&a.appendChild(s)}function Vt(s){var a=s.parentNode;a&&a.firstChild!==s&&a.insertBefore(s,a.firstChild)}function Rt(s,a){if(s.classList!==void 0)return s.classList.contains(a);var h=_e(s);return h.length>0&&new RegExp("(^|\\s)"+a+"(\\s|$)").test(h)}function pt(s,a){if(s.classList!==void 0)for(var h=m(a),p=0,S=h.length;p<S;p++)s.classList.add(h[p]);else if(!Rt(s,a)){var I=_e(s);ee(s,(I?I+" ":"")+a)}}function Ot(s,a){s.classList!==void 0?s.classList.remove(a):ee(s,g((" "+_e(s)+" ").replace(" "+a+" "," ")))}function ee(s,a){s.className.baseVal===void 0?s.className=a:s.className.baseVal=a}function _e(s){return s.correspondingElement&&(s=s.correspondingElement),s.className.baseVal===void 0?s.className:s.className.baseVal}function kt(s,a){"opacity"in s.style?s.style.opacity=a:"filter"in s.style&&ve(s,a)}function ve(s,a){var h=!1,p="DXImageTransform.Microsoft.Alpha";try{h=s.filters.item(p)}catch{if(a===1)return}a=Math.round(a*100),h?(h.Enabled=a!==100,h.Opacity=a):s.style.filter+=" progid:"+p+"(opacity="+a+")"}function ze(s){for(var a=document.documentElement.style,h=0;h<s.length;h++)if(s[h]in a)return s[h];return!1}function Ie(s,a,h){var p=a||new Y(0,0);s.style[ua]=(at.ie3d?"translate("+p.x+"px,"+p.y+"px)":"translate3d("+p.x+"px,"+p.y+"px,0)")+(h?" scale("+h+")":"")}function le(s,a){s._leaflet_pos=a,at.any3d?Ie(s,a):(s.style.left=a.x+"px",s.style.top=a.y+"px")}function qe(s){return s._leaflet_pos||new Y(0,0)}var Wt,on,Ce;if("onselectstart"in document)Wt=function(){te(window,"selectstart",yn)},on=function(){Ge(window,"selectstart",yn)};else{var Yn=ze(["userSelect","WebkitUserSelect","OUserSelect","MozUserSelect","msUserSelect"]);Wt=function(){if(Yn){var s=document.documentElement.style;Ce=s[Yn],s[Yn]="none"}},on=function(){Yn&&(document.documentElement.style[Yn]=Ce,Ce=void 0)}}function un(){te(window,"dragstart",yn)}function Ns(){Ge(window,"dragstart",yn)}var Jn,mi;function Ee(s){for(;s.tabIndex===-1;)s=s.parentNode;s.style&&(je(),Jn=s,mi=s.style.outlineStyle,s.style.outlineStyle="none",te(window,"keydown",je))}function je(){Jn&&(Jn.style.outlineStyle=mi,Jn=void 0,mi=void 0,Ge(window,"keydown",je))}function Vn(s){do s=s.parentNode;while((!s.offsetWidth||!s.offsetHeight)&&s!==document.body);return s}function Fe(s){var a=s.getBoundingClientRect();return{x:a.width/s.offsetWidth||1,y:a.height/s.offsetHeight||1,boundingClientRect:a}}var an={__proto__:null,TRANSFORM:ua,TRANSITION:fr,TRANSITION_END:da,get:R,getStyle:k,create:q,remove:X,empty:Q,toFront:wt,toBack:Vt,hasClass:Rt,addClass:pt,removeClass:Ot,setClass:ee,getClass:_e,setOpacity:kt,testProp:ze,setTransform:Ie,setPosition:le,getPosition:qe,get disableTextSelection(){return Wt},get enableTextSelection(){return on},disableImageDrag:un,enableImageDrag:Ns,preventOutline:Ee,restoreOutline:je,getSizedParentNode:Vn,getScale:Fe};function te(s,a,h,p){if(a&&typeof a=="object")for(var S in a)pd(s,S,a[S],h);else{a=m(a);for(var I=0,B=a.length;I<B;I++)pd(s,a[I],h,p)}return this}var $n="_leaflet_events";function Ge(s,a,h,p){if(arguments.length===1)Hp(s),delete s[$n];else if(a&&typeof a=="object")for(var S in a)md(s,S,a[S],h);else if(a=m(a),arguments.length===2)Hp(s,function(tt){return b(a,tt)!==-1});else for(var I=0,B=a.length;I<B;I++)md(s,a[I],h,p);return this}function Hp(s,a){for(var h in s[$n]){var p=h.split(/\d/)[0];(!a||a(p))&&md(s,p,null,null,h)}}var fd={mouseenter:"mouseover",mouseleave:"mouseout",wheel:!("onwheel"in window)&&"mousewheel"};function pd(s,a,h,p){var S=a+l(h)+(p?"_"+l(p):"");if(s[$n]&&s[$n][S])return this;var I=function(tt){return h.call(p||s,tt||window.event)},B=I;!at.touchNative&&at.pointer&&a.indexOf("touch")===0?I=os(s,a,I):at.touch&&a==="dblclick"?I=hc(s,I):"addEventListener"in s?a==="touchstart"||a==="touchmove"||a==="wheel"||a==="mousewheel"?s.addEventListener(fd[a]||a,I,at.passiveEvents?{passive:!1}:!1):a==="mouseenter"||a==="mouseleave"?(I=function(tt){tt=tt||window.event,_d(s,tt)&&B(tt)},s.addEventListener(fd[a],I,!1)):s.addEventListener(a,B,!1):s.attachEvent("on"+a,I),s[$n]=s[$n]||{},s[$n][S]=I}function md(s,a,h,p,S){S=S||a+l(h)+(p?"_"+l(p):"");var I=s[$n]&&s[$n][S];if(!I)return this;!at.touchNative&&at.pointer&&a.indexOf("touch")===0?ha(s,a,I):at.touch&&a==="dblclick"?dd(s,I):"removeEventListener"in s?s.removeEventListener(fd[a]||a,I,!1):s.detachEvent("on"+a,I),s[$n][S]=null}function pr(s){return s.stopPropagation?s.stopPropagation():s.originalEvent?s.originalEvent._stopped=!0:s.cancelBubble=!0,this}function gd(s){return pd(s,"wheel",pr),this}function fa(s){return te(s,"mousedown touchstart dblclick contextmenu",pr),s._leaflet_disable_click=!0,this}function yn(s){return s.preventDefault?s.preventDefault():s.returnValue=!1,this}function mr(s){return yn(s),pr(s),this}function Wp(s){if(s.composedPath)return s.composedPath();for(var a=[],h=s.target;h;)a.push(h),h=h.parentNode;return a}function Xp(s,a){if(!a)return new Y(s.clientX,s.clientY);var h=Fe(a),p=h.boundingClientRect;return new Y((s.clientX-p.left)/h.x-a.clientLeft,(s.clientY-p.top)/h.y-a.clientTop)}var ov=at.linux&&at.chrome?window.devicePixelRatio:at.mac?window.devicePixelRatio*3:window.devicePixelRatio>0?2*window.devicePixelRatio:1;function Zp(s){return at.edge?s.wheelDeltaY/2:s.deltaY&&s.deltaMode===0?-s.deltaY/ov:s.deltaY&&s.deltaMode===1?-s.deltaY*20:s.deltaY&&s.deltaMode===2?-s.deltaY*60:s.deltaX||s.deltaZ?0:s.wheelDelta?(s.wheelDeltaY||s.wheelDelta)/2:s.detail&&Math.abs(s.detail)<32765?-s.detail*20:s.detail?s.detail/-32765*60:0}function _d(s,a){var h=a.relatedTarget;if(!h)return!0;try{for(;h&&h!==s;)h=h.parentNode}catch{return!1}return h!==s}var av={__proto__:null,on:te,off:Ge,stopPropagation:pr,disableScrollPropagation:gd,disableClickPropagation:fa,preventDefault:yn,stop:mr,getPropagationPath:Wp,getMousePosition:Xp,getWheelDelta:Zp,isExternalTarget:_d,addListener:te,removeListener:Ge},qp=j.extend({run:function(s,a,h,p){this.stop(),this._el=s,this._inProgress=!0,this._duration=h||.25,this._easeOutPower=1/Math.max(p||.5,.2),this._startPos=qe(s),this._offset=a.subtract(this._startPos),this._startTime=+new Date,this.fire("start"),this._animate()},stop:function(){this._inProgress&&(this._step(!0),this._complete())},_animate:function(){this._animId=O(this._animate,this),this._step()},_step:function(s){var a=+new Date-this._startTime,h=this._duration*1e3;a<h?this._runFrame(this._easeOut(a/h),s):(this._runFrame(1),this._complete())},_runFrame:function(s,a){var h=this._startPos.add(this._offset.multiplyBy(s));a&&h._round(),le(this._el,h),this.fire("step")},_complete:function(){D(this._animId),this._inProgress=!1,this.fire("end")},_easeOut:function(s){return 1-Math.pow(1-s,this._easeOutPower)}}),Le=j.extend({options:{crs:Kt,center:void 0,zoom:void 0,minZoom:void 0,maxZoom:void 0,layers:[],maxBounds:void 0,renderer:void 0,zoomAnimation:!0,zoomAnimationThreshold:4,fadeAnimation:!0,markerZoomAnimation:!0,transform3DLimit:8388608,zoomSnap:1,zoomDelta:1,trackResize:!0},initialize:function(s,a){a=_(this,a),this._handlers=[],this._layers={},this._zoomBoundLayers={},this._sizeChanged=!0,this._initContainer(s),this._initLayout(),this._onResize=r(this._onResize,this),this._initEvents(),a.maxBounds&&this.setMaxBounds(a.maxBounds),a.zoom!==void 0&&(this._zoom=this._limitZoom(a.zoom)),a.center&&a.zoom!==void 0&&this.setView(et(a.center),a.zoom,{reset:!0}),this.callInitHooks(),this._zoomAnimated=fr&&at.any3d&&!at.mobileOpera&&this.options.zoomAnimation,this._zoomAnimated&&(this._createAnimProxy(),te(this._proxy,da,this._catchTransitionEnd,this)),this._addLayers(this.options.layers)},setView:function(s,a,h){if(a=a===void 0?this._zoom:this._limitZoom(a),s=this._limitCenter(et(s),a,this.options.maxBounds),h=h||{},this._stop(),this._loaded&&!h.reset&&h!==!0){h.animate!==void 0&&(h.zoom=e({animate:h.animate},h.zoom),h.pan=e({animate:h.animate,duration:h.duration},h.pan));var p=this._zoom!==a?this._tryAnimatedZoom&&this._tryAnimatedZoom(s,a,h.zoom):this._tryAnimatedPan(s,h.pan);if(p)return clearTimeout(this._sizeTimer),this}return this._resetView(s,a,h.pan&&h.pan.noMoveStart),this},setZoom:function(s,a){return this._loaded?this.setView(this.getCenter(),s,{zoom:a}):(this._zoom=s,this)},zoomIn:function(s,a){return s=s||(at.any3d?this.options.zoomDelta:1),this.setZoom(this._zoom+s,a)},zoomOut:function(s,a){return s=s||(at.any3d?this.options.zoomDelta:1),this.setZoom(this._zoom-s,a)},setZoomAround:function(s,a,h){var p=this.getZoomScale(a),S=this.getSize().divideBy(2),I=s instanceof Y?s:this.latLngToContainerPoint(s),B=I.subtract(S).multiplyBy(1-1/p),tt=this.containerPointToLatLng(S.add(B));return this.setView(tt,a,{zoom:h})},_getBoundsCenterZoom:function(s,a){a=a||{},s=s.getBounds?s.getBounds():bt(s);var h=J(a.paddingTopLeft||a.padding||[0,0]),p=J(a.paddingBottomRight||a.padding||[0,0]),S=this.getBoundsZoom(s,!1,h.add(p));if(S=typeof a.maxZoom=="number"?Math.min(a.maxZoom,S):S,S===1/0)return{center:s.getCenter(),zoom:S};var I=p.subtract(h).divideBy(2),B=this.project(s.getSouthWest(),S),tt=this.project(s.getNorthEast(),S),rt=this.unproject(B.add(tt).divideBy(2).add(I),S);return{center:rt,zoom:S}},fitBounds:function(s,a){if(s=bt(s),!s.isValid())throw new Error("Bounds are not valid.");var h=this._getBoundsCenterZoom(s,a);return this.setView(h.center,h.zoom,a)},fitWorld:function(s){return this.fitBounds([[-90,-180],[90,180]],s)},panTo:function(s,a){return this.setView(s,this._zoom,{pan:a})},panBy:function(s,a){if(s=J(s).round(),a=a||{},!s.x&&!s.y)return this.fire("moveend");if(a.animate!==!0&&!this.getSize().contains(s))return this._resetView(this.unproject(this.project(this.getCenter()).add(s)),this.getZoom()),this;if(this._panAnim||(this._panAnim=new qp,this._panAnim.on({step:this._onPanTransitionStep,end:this._onPanTransitionEnd},this)),a.noMoveStart||this.fire("movestart"),a.animate!==!1){pt(this._mapPane,"leaflet-pan-anim");var h=this._getMapPanePos().subtract(s).round();this._panAnim.run(this._mapPane,h,a.duration||.25,a.easeLinearity)}else this._rawPanBy(s),this.fire("move").fire("moveend");return this},flyTo:function(s,a,h){if(h=h||{},h.animate===!1||!at.any3d)return this.setView(s,a,h);this._stop();var p=this.project(this.getCenter()),S=this.project(s),I=this.getSize(),B=this._zoom;s=et(s),a=a===void 0?B:a;var tt=Math.max(I.x,I.y),rt=tt*this.getZoomScale(B,a),vt=S.distanceTo(p)||1,Ht=1.42,oe=Ht*Ht;function be(dn){var Sc=dn?-1:1,Jv=dn?rt:tt,$v=rt*rt-tt*tt+Sc*oe*oe*vt*vt,Kv=2*Jv*oe*vt,Cd=$v/Kv,Am=Math.sqrt(Cd*Cd+1)-Cd,jv=Am<1e-9?-18:Math.log(Am);return jv}function Nn(dn){return(Math.exp(dn)-Math.exp(-dn))/2}function vn(dn){return(Math.exp(dn)+Math.exp(-dn))/2}function hi(dn){return Nn(dn)/vn(dn)}var Hn=be(0);function jr(dn){return tt*(vn(Hn)/vn(Hn+Ht*dn))}function Xv(dn){return tt*(vn(Hn)*hi(Hn+Ht*dn)-Nn(Hn))/oe}function Zv(dn){return 1-Math.pow(1-dn,1.5)}var qv=Date.now(),Tm=(be(1)-Hn)/Ht,Yv=h.duration?1e3*h.duration:1e3*Tm*.8;function Em(){var dn=(Date.now()-qv)/Yv,Sc=Zv(dn)*Tm;dn<=1?(this._flyToFrame=O(Em,this),this._move(this.unproject(p.add(S.subtract(p).multiplyBy(Xv(Sc)/vt)),B),this.getScaleZoom(tt/jr(Sc),B),{flyTo:!0})):this._move(s,a)._moveEnd(!0)}return this._moveStart(!0,h.noMoveStart),Em.call(this),this},flyToBounds:function(s,a){var h=this._getBoundsCenterZoom(s,a);return this.flyTo(h.center,h.zoom,a)},setMaxBounds:function(s){return s=bt(s),this.listens("moveend",this._panInsideMaxBounds)&&this.off("moveend",this._panInsideMaxBounds),s.isValid()?(this.options.maxBounds=s,this._loaded&&this._panInsideMaxBounds(),this.on("moveend",this._panInsideMaxBounds)):(this.options.maxBounds=null,this)},setMinZoom:function(s){var a=this.options.minZoom;return this.options.minZoom=s,this._loaded&&a!==s&&(this.fire("zoomlevelschange"),this.getZoom()<this.options.minZoom)?this.setZoom(s):this},setMaxZoom:function(s){var a=this.options.maxZoom;return this.options.maxZoom=s,this._loaded&&a!==s&&(this.fire("zoomlevelschange"),this.getZoom()>this.options.maxZoom)?this.setZoom(s):this},panInsideBounds:function(s,a){this._enforcingBounds=!0;var h=this.getCenter(),p=this._limitCenter(h,this._zoom,bt(s));return h.equals(p)||this.panTo(p,a),this._enforcingBounds=!1,this},panInside:function(s,a){a=a||{};var h=J(a.paddingTopLeft||a.padding||[0,0]),p=J(a.paddingBottomRight||a.padding||[0,0]),S=this.project(this.getCenter()),I=this.project(s),B=this.getPixelBounds(),tt=ht([B.min.add(h),B.max.subtract(p)]),rt=tt.getSize();if(!tt.contains(I)){this._enforcingBounds=!0;var vt=I.subtract(tt.getCenter()),Ht=tt.extend(I).getSize().subtract(rt);S.x+=vt.x<0?-Ht.x:Ht.x,S.y+=vt.y<0?-Ht.y:Ht.y,this.panTo(this.unproject(S),a),this._enforcingBounds=!1}return this},invalidateSize:function(s){if(!this._loaded)return this;s=e({animate:!1,pan:!0},s===!0?{animate:!0}:s);var a=this.getSize();this._sizeChanged=!0,this._lastCenter=null;var h=this.getSize(),p=a.divideBy(2).round(),S=h.divideBy(2).round(),I=p.subtract(S);return!I.x&&!I.y?this:(s.animate&&s.pan?this.panBy(I):(s.pan&&this._rawPanBy(I),this.fire("move"),s.debounceMoveend?(clearTimeout(this._sizeTimer),this._sizeTimer=setTimeout(r(this.fire,this,"moveend"),200)):this.fire("moveend")),this.fire("resize",{oldSize:a,newSize:h}))},stop:function(){return this.setZoom(this._limitZoom(this._zoom)),this.options.zoomSnap||this.fire("viewreset"),this._stop()},locate:function(s){if(s=this._locateOptions=e({timeout:1e4,watch:!1},s),!("geolocation"in navigator))return this._handleGeolocationError({code:0,message:"Geolocation not supported."}),this;var a=r(this._handleGeolocationResponse,this),h=r(this._handleGeolocationError,this);return s.watch?this._locationWatchId=navigator.geolocation.watchPosition(a,h,s):navigator.geolocation.getCurrentPosition(a,h,s),this},stopLocate:function(){return navigator.geolocation&&navigator.geolocation.clearWatch&&navigator.geolocation.clearWatch(this._locationWatchId),this._locateOptions&&(this._locateOptions.setView=!1),this},_handleGeolocationError:function(s){if(this._container._leaflet_id){var a=s.code,h=s.message||(a===1?"permission denied":a===2?"position unavailable":"timeout");this._locateOptions.setView&&!this._loaded&&this.fitWorld(),this.fire("locationerror",{code:a,message:"Geolocation error: "+h+"."})}},_handleGeolocationResponse:function(s){if(this._container._leaflet_id){var a=s.coords.latitude,h=s.coords.longitude,p=new Bt(a,h),S=p.toBounds(s.coords.accuracy*2),I=this._locateOptions;if(I.setView){var B=this.getBoundsZoom(S);this.setView(p,I.maxZoom?Math.min(B,I.maxZoom):B)}var tt={latlng:p,bounds:S,timestamp:s.timestamp};for(var rt in s.coords)typeof s.coords[rt]=="number"&&(tt[rt]=s.coords[rt]);this.fire("locationfound",tt)}},addHandler:function(s,a){if(!a)return this;var h=this[s]=new a(this);return this._handlers.push(h),this.options[s]&&h.enable(),this},remove:function(){if(this._initEvents(!0),this.options.maxBounds&&this.off("moveend",this._panInsideMaxBounds),this._containerId!==this._container._leaflet_id)throw new Error("Map container is being reused by another instance");try{delete this._container._leaflet_id,delete this._containerId}catch{this._container._leaflet_id=void 0,this._containerId=void 0}this._locationWatchId!==void 0&&this.stopLocate(),this._stop(),X(this._mapPane),this._clearControlPos&&this._clearControlPos(),this._resizeRequest&&(D(this._resizeRequest),this._resizeRequest=null),this._clearHandlers(),this._loaded&&this.fire("unload");var s;for(s in this._layers)this._layers[s].remove();for(s in this._panes)X(this._panes[s]);return this._layers=[],this._panes=[],delete this._mapPane,delete this._renderer,this},createPane:function(s,a){var h="leaflet-pane"+(s?" leaflet-"+s.replace("Pane","")+"-pane":""),p=q("div",h,a||this._mapPane);return s&&(this._panes[s]=p),p},getCenter:function(){return this._checkIfLoaded(),this._lastCenter&&!this._moved()?this._lastCenter.clone():this.layerPointToLatLng(this._getCenterLayerPoint())},getZoom:function(){return this._zoom},getBounds:function(){var s=this.getPixelBounds(),a=this.unproject(s.getBottomLeft()),h=this.unproject(s.getTopRight());return new xt(a,h)},getMinZoom:function(){return this.options.minZoom===void 0?this._layersMinZoom||0:this.options.minZoom},getMaxZoom:function(){return this.options.maxZoom===void 0?this._layersMaxZoom===void 0?1/0:this._layersMaxZoom:this.options.maxZoom},getBoundsZoom:function(s,a,h){s=bt(s),h=J(h||[0,0]);var p=this.getZoom()||0,S=this.getMinZoom(),I=this.getMaxZoom(),B=s.getNorthWest(),tt=s.getSouthEast(),rt=this.getSize().subtract(h),vt=ht(this.project(tt,p),this.project(B,p)).getSize(),Ht=at.any3d?this.options.zoomSnap:1,oe=rt.x/vt.x,be=rt.y/vt.y,Nn=a?Math.max(oe,be):Math.min(oe,be);return p=this.getScaleZoom(Nn,p),Ht&&(p=Math.round(p/(Ht/100))*(Ht/100),p=a?Math.ceil(p/Ht)*Ht:Math.floor(p/Ht)*Ht),Math.max(S,Math.min(I,p))},getSize:function(){return(!this._size||this._sizeChanged)&&(this._size=new Y(this._container.clientWidth||0,this._container.clientHeight||0),this._sizeChanged=!1),this._size.clone()},getPixelBounds:function(s,a){var h=this._getTopLeftPoint(s,a);return new nt(h,h.add(this.getSize()))},getPixelOrigin:function(){return this._checkIfLoaded(),this._pixelOrigin},getPixelWorldBounds:function(s){return this.options.crs.getProjectedBounds(s===void 0?this.getZoom():s)},getPane:function(s){return typeof s=="string"?this._panes[s]:s},getPanes:function(){return this._panes},getContainer:function(){return this._container},getZoomScale:function(s,a){var h=this.options.crs;return a=a===void 0?this._zoom:a,h.scale(s)/h.scale(a)},getScaleZoom:function(s,a){var h=this.options.crs;a=a===void 0?this._zoom:a;var p=h.zoom(s*h.scale(a));return isNaN(p)?1/0:p},project:function(s,a){return a=a===void 0?this._zoom:a,this.options.crs.latLngToPoint(et(s),a)},unproject:function(s,a){return a=a===void 0?this._zoom:a,this.options.crs.pointToLatLng(J(s),a)},layerPointToLatLng:function(s){var a=J(s).add(this.getPixelOrigin());return this.unproject(a)},latLngToLayerPoint:function(s){var a=this.project(et(s))._round();return a._subtract(this.getPixelOrigin())},wrapLatLng:function(s){return this.options.crs.wrapLatLng(et(s))},wrapLatLngBounds:function(s){return this.options.crs.wrapLatLngBounds(bt(s))},distance:function(s,a){return this.options.crs.distance(et(s),et(a))},containerPointToLayerPoint:function(s){return J(s).subtract(this._getMapPanePos())},layerPointToContainerPoint:function(s){return J(s).add(this._getMapPanePos())},containerPointToLatLng:function(s){var a=this.containerPointToLayerPoint(J(s));return this.layerPointToLatLng(a)},latLngToContainerPoint:function(s){return this.layerPointToContainerPoint(this.latLngToLayerPoint(et(s)))},mouseEventToContainerPoint:function(s){return Xp(s,this._container)},mouseEventToLayerPoint:function(s){return this.containerPointToLayerPoint(this.mouseEventToContainerPoint(s))},mouseEventToLatLng:function(s){return this.layerPointToLatLng(this.mouseEventToLayerPoint(s))},_initContainer:function(s){var a=this._container=R(s);if(a){if(a._leaflet_id)throw new Error("Map container is already initialized.")}else throw new Error("Map container not found.");te(a,"scroll",this._onScroll,this),this._containerId=l(a)},_initLayout:function(){var s=this._container;this._fadeAnimated=this.options.fadeAnimation&&at.any3d,pt(s,"leaflet-container"+(at.touch?" leaflet-touch":"")+(at.retina?" leaflet-retina":"")+(at.ielt9?" leaflet-oldie":"")+(at.safari?" leaflet-safari":"")+(this._fadeAnimated?" leaflet-fade-anim":""));var a=k(s,"position");a!=="absolute"&&a!=="relative"&&a!=="fixed"&&a!=="sticky"&&(s.style.position="relative"),this._initPanes(),this._initControlPos&&this._initControlPos()},_initPanes:function(){var s=this._panes={};this._paneRenderers={},this._mapPane=this.createPane("mapPane",this._container),le(this._mapPane,new Y(0,0)),this.createPane("tilePane"),this.createPane("overlayPane"),this.createPane("shadowPane"),this.createPane("markerPane"),this.createPane("tooltipPane"),this.createPane("popupPane"),this.options.markerZoomAnimation||(pt(s.markerPane,"leaflet-zoom-hide"),pt(s.shadowPane,"leaflet-zoom-hide"))},_resetView:function(s,a,h){le(this._mapPane,new Y(0,0));var p=!this._loaded;this._loaded=!0,a=this._limitZoom(a),this.fire("viewprereset");var S=this._zoom!==a;this._moveStart(S,h)._move(s,a)._moveEnd(S),this.fire("viewreset"),p&&this.fire("load")},_moveStart:function(s,a){return s&&this.fire("zoomstart"),a||this.fire("movestart"),this},_move:function(s,a,h,p){a===void 0&&(a=this._zoom);var S=this._zoom!==a;return this._zoom=a,this._lastCenter=s,this._pixelOrigin=this._getNewPixelOrigin(s),p?h&&h.pinch&&this.fire("zoom",h):((S||h&&h.pinch)&&this.fire("zoom",h),this.fire("move",h)),this},_moveEnd:function(s){return s&&this.fire("zoomend"),this.fire("moveend")},_stop:function(){return D(this._flyToFrame),this._panAnim&&this._panAnim.stop(),this},_rawPanBy:function(s){le(this._mapPane,this._getMapPanePos().subtract(s))},_getZoomSpan:function(){return this.getMaxZoom()-this.getMinZoom()},_panInsideMaxBounds:function(){this._enforcingBounds||this.panInsideBounds(this.options.maxBounds)},_checkIfLoaded:function(){if(!this._loaded)throw new Error("Set map center and zoom first.")},_initEvents:function(s){this._targets={},this._targets[l(this._container)]=this;var a=s?Ge:te;a(this._container,"click dblclick mousedown mouseup mouseover mouseout mousemove contextmenu keypress keydown keyup",this._handleDOMEvent,this),this.options.trackResize&&a(window,"resize",this._onResize,this),at.any3d&&this.options.transform3DLimit&&(s?this.off:this.on).call(this,"moveend",this._onMoveEnd)},_onResize:function(){D(this._resizeRequest),this._resizeRequest=O(function(){this.invalidateSize({debounceMoveend:!0})},this)},_onScroll:function(){this._container.scrollTop=0,this._container.scrollLeft=0},_onMoveEnd:function(){var s=this._getMapPanePos();Math.max(Math.abs(s.x),Math.abs(s.y))>=this.options.transform3DLimit&&this._resetView(this.getCenter(),this.getZoom())},_findEventTargets:function(s,a){for(var h=[],p,S=a==="mouseout"||a==="mouseover",I=s.target||s.srcElement,B=!1;I;){if(p=this._targets[l(I)],p&&(a==="click"||a==="preclick")&&this._draggableMoved(p)){B=!0;break}if(p&&p.listens(a,!0)&&(S&&!_d(I,s)||(h.push(p),S))||I===this._container)break;I=I.parentNode}return!h.length&&!B&&!S&&this.listens(a,!0)&&(h=[this]),h},_isClickDisabled:function(s){for(;s&&s!==this._container;){if(s._leaflet_disable_click)return!0;s=s.parentNode}},_handleDOMEvent:function(s){var a=s.target||s.srcElement;if(!(!this._loaded||a._leaflet_disable_events||s.type==="click"&&this._isClickDisabled(a))){var h=s.type;h==="mousedown"&&Ee(a),this._fireDOMEvent(s,h)}},_mouseEvents:["click","dblclick","mouseover","mouseout","contextmenu"],_fireDOMEvent:function(s,a,h){if(s.type==="click"){var p=e({},s);p.type="preclick",this._fireDOMEvent(p,p.type,h)}var S=this._findEventTargets(s,a);if(h){for(var I=[],B=0;B<h.length;B++)h[B].listens(a,!0)&&I.push(h[B]);S=I.concat(S)}if(S.length){a==="contextmenu"&&yn(s);var tt=S[0],rt={originalEvent:s};if(s.type!=="keypress"&&s.type!=="keydown"&&s.type!=="keyup"){var vt=tt.getLatLng&&(!tt._radius||tt._radius<=10);rt.containerPoint=vt?this.latLngToContainerPoint(tt.getLatLng()):this.mouseEventToContainerPoint(s),rt.layerPoint=this.containerPointToLayerPoint(rt.containerPoint),rt.latlng=vt?tt.getLatLng():this.layerPointToLatLng(rt.layerPoint)}for(B=0;B<S.length;B++)if(S[B].fire(a,rt,!0),rt.originalEvent._stopped||S[B].options.bubblingMouseEvents===!1&&b(this._mouseEvents,a)!==-1)return}},_draggableMoved:function(s){return s=s.dragging&&s.dragging.enabled()?s:this,s.dragging&&s.dragging.moved()||this.boxZoom&&this.boxZoom.moved()},_clearHandlers:function(){for(var s=0,a=this._handlers.length;s<a;s++)this._handlers[s].disable()},whenReady:function(s,a){return this._loaded?s.call(a||this,{target:this}):this.on("load",s,a),this},_getMapPanePos:function(){return qe(this._mapPane)||new Y(0,0)},_moved:function(){var s=this._getMapPanePos();return s&&!s.equals([0,0])},_getTopLeftPoint:function(s,a){var h=s&&a!==void 0?this._getNewPixelOrigin(s,a):this.getPixelOrigin();return h.subtract(this._getMapPanePos())},_getNewPixelOrigin:function(s,a){var h=this.getSize()._divideBy(2);return this.project(s,a)._subtract(h)._add(this._getMapPanePos())._round()},_latLngToNewLayerPoint:function(s,a,h){var p=this._getNewPixelOrigin(h,a);return this.project(s,a)._subtract(p)},_latLngBoundsToNewLayerBounds:function(s,a,h){var p=this._getNewPixelOrigin(h,a);return ht([this.project(s.getSouthWest(),a)._subtract(p),this.project(s.getNorthWest(),a)._subtract(p),this.project(s.getSouthEast(),a)._subtract(p),this.project(s.getNorthEast(),a)._subtract(p)])},_getCenterLayerPoint:function(){return this.containerPointToLayerPoint(this.getSize()._divideBy(2))},_getCenterOffset:function(s){return this.latLngToLayerPoint(s).subtract(this._getCenterLayerPoint())},_limitCenter:function(s,a,h){if(!h)return s;var p=this.project(s,a),S=this.getSize().divideBy(2),I=new nt(p.subtract(S),p.add(S)),B=this._getBoundsOffset(I,h,a);return Math.abs(B.x)<=1&&Math.abs(B.y)<=1?s:this.unproject(p.add(B),a)},_limitOffset:function(s,a){if(!a)return s;var h=this.getPixelBounds(),p=new nt(h.min.add(s),h.max.add(s));return s.add(this._getBoundsOffset(p,a))},_getBoundsOffset:function(s,a,h){var p=ht(this.project(a.getNorthEast(),h),this.project(a.getSouthWest(),h)),S=p.min.subtract(s.min),I=p.max.subtract(s.max),B=this._rebound(S.x,-I.x),tt=this._rebound(S.y,-I.y);return new Y(B,tt)},_rebound:function(s,a){return s+a>0?Math.round(s-a)/2:Math.max(0,Math.ceil(s))-Math.max(0,Math.floor(a))},_limitZoom:function(s){var a=this.getMinZoom(),h=this.getMaxZoom(),p=at.any3d?this.options.zoomSnap:1;return p&&(s=Math.round(s/p)*p),Math.max(a,Math.min(h,s))},_onPanTransitionStep:function(){this.fire("move")},_onPanTransitionEnd:function(){Ot(this._mapPane,"leaflet-pan-anim"),this.fire("moveend")},_tryAnimatedPan:function(s,a){var h=this._getCenterOffset(s)._trunc();return(a&&a.animate)!==!0&&!this.getSize().contains(h)?!1:(this.panBy(h,a),!0)},_createAnimProxy:function(){var s=this._proxy=q("div","leaflet-proxy leaflet-zoom-animated");this._panes.mapPane.appendChild(s),this.on("zoomanim",function(a){var h=ua,p=this._proxy.style[h];Ie(this._proxy,this.project(a.center,a.zoom),this.getZoomScale(a.zoom,1)),p===this._proxy.style[h]&&this._animatingZoom&&this._onZoomTransitionEnd()},this),this.on("load moveend",this._animMoveEnd,this),this._on("unload",this._destroyAnimProxy,this)},_destroyAnimProxy:function(){X(this._proxy),this.off("load moveend",this._animMoveEnd,this),delete this._proxy},_animMoveEnd:function(){var s=this.getCenter(),a=this.getZoom();Ie(this._proxy,this.project(s,a),this.getZoomScale(a,1))},_catchTransitionEnd:function(s){this._animatingZoom&&s.propertyName.indexOf("transform")>=0&&this._onZoomTransitionEnd()},_nothingToAnimate:function(){return!this._container.getElementsByClassName("leaflet-zoom-animated").length},_tryAnimatedZoom:function(s,a,h){if(this._animatingZoom)return!0;if(h=h||{},!this._zoomAnimated||h.animate===!1||this._nothingToAnimate()||Math.abs(a-this._zoom)>this.options.zoomAnimationThreshold)return!1;var p=this.getZoomScale(a),S=this._getCenterOffset(s)._divideBy(1-1/p);return h.animate!==!0&&!this.getSize().contains(S)?!1:(O(function(){this._moveStart(!0,h.noMoveStart||!1)._animateZoom(s,a,!0)},this),!0)},_animateZoom:function(s,a,h,p){this._mapPane&&(h&&(this._animatingZoom=!0,this._animateToCenter=s,this._animateToZoom=a,pt(this._mapPane,"leaflet-zoom-anim")),this.fire("zoomanim",{center:s,zoom:a,noUpdate:p}),this._tempFireZoomEvent||(this._tempFireZoomEvent=this._zoom!==this._animateToZoom),this._move(this._animateToCenter,this._animateToZoom,void 0,!0),setTimeout(r(this._onZoomTransitionEnd,this),250))},_onZoomTransitionEnd:function(){this._animatingZoom&&(this._mapPane&&Ot(this._mapPane,"leaflet-zoom-anim"),this._animatingZoom=!1,this._move(this._animateToCenter,this._animateToZoom,void 0,!0),this._tempFireZoomEvent&&this.fire("zoom"),delete this._tempFireZoomEvent,this.fire("move"),this._moveEnd(!0))}});function lv(s,a){return new Le(s,a)}var gi=H.extend({options:{position:"topright"},initialize:function(s){_(this,s)},getPosition:function(){return this.options.position},setPosition:function(s){var a=this._map;return a&&a.removeControl(this),this.options.position=s,a&&a.addControl(this),this},getContainer:function(){return this._container},addTo:function(s){this.remove(),this._map=s;var a=this._container=this.onAdd(s),h=this.getPosition(),p=s._controlCorners[h];return pt(a,"leaflet-control"),h.indexOf("bottom")!==-1?p.insertBefore(a,p.firstChild):p.appendChild(a),this._map.on("unload",this.remove,this),this},remove:function(){return this._map?(X(this._container),this.onRemove&&this.onRemove(this._map),this._map.off("unload",this.remove,this),this._map=null,this):this},_refocusOnMap:function(s){this._map&&s&&s.screenX>0&&s.screenY>0&&this._map.getContainer().focus()}}),pa=function(s){return new gi(s)};Le.include({addControl:function(s){return s.addTo(this),this},removeControl:function(s){return s.remove(),this},_initControlPos:function(){var s=this._controlCorners={},a="leaflet-",h=this._controlContainer=q("div",a+"control-container",this._container);function p(S,I){var B=a+S+" "+a+I;s[S+I]=q("div",B,h)}p("top","left"),p("top","right"),p("bottom","left"),p("bottom","right")},_clearControlPos:function(){for(var s in this._controlCorners)X(this._controlCorners[s]);X(this._controlContainer),delete this._controlCorners,delete this._controlContainer}});var Yp=gi.extend({options:{collapsed:!0,position:"topright",autoZIndex:!0,hideSingleBase:!1,sortLayers:!1,sortFunction:function(s,a,h,p){return h<p?-1:p<h?1:0}},initialize:function(s,a,h){_(this,h),this._layerControlInputs=[],this._layers=[],this._lastZIndex=0,this._handlingClick=!1,this._preventClick=!1;for(var p in s)this._addLayer(s[p],p);for(p in a)this._addLayer(a[p],p,!0)},onAdd:function(s){this._initLayout(),this._update(),this._map=s,s.on("zoomend",this._checkDisabledLayers,this);for(var a=0;a<this._layers.length;a++)this._layers[a].layer.on("add remove",this._onLayerChange,this);return this._container},addTo:function(s){return gi.prototype.addTo.call(this,s),this._expandIfNotCollapsed()},onRemove:function(){this._map.off("zoomend",this._checkDisabledLayers,this);for(var s=0;s<this._layers.length;s++)this._layers[s].layer.off("add remove",this._onLayerChange,this)},addBaseLayer:function(s,a){return this._addLayer(s,a),this._map?this._update():this},addOverlay:function(s,a){return this._addLayer(s,a,!0),this._map?this._update():this},removeLayer:function(s){s.off("add remove",this._onLayerChange,this);var a=this._getLayer(l(s));return a&&this._layers.splice(this._layers.indexOf(a),1),this._map?this._update():this},expand:function(){pt(this._container,"leaflet-control-layers-expanded"),this._section.style.height=null;var s=this._map.getSize().y-(this._container.offsetTop+50);return s<this._section.clientHeight?(pt(this._section,"leaflet-control-layers-scrollbar"),this._section.style.height=s+"px"):Ot(this._section,"leaflet-control-layers-scrollbar"),this._checkDisabledLayers(),this},collapse:function(){return Ot(this._container,"leaflet-control-layers-expanded"),this},_initLayout:function(){var s="leaflet-control-layers",a=this._container=q("div",s),h=this.options.collapsed;a.setAttribute("aria-haspopup",!0),fa(a),gd(a);var p=this._section=q("section",s+"-list");h&&(this._map.on("click",this.collapse,this),te(a,{mouseenter:this._expandSafely,mouseleave:this.collapse},this));var S=this._layersLink=q("a",s+"-toggle",a);S.href="#",S.title="Layers",S.setAttribute("role","button"),te(S,{keydown:function(I){I.keyCode===13&&this._expandSafely()},click:function(I){yn(I),this._expandSafely()}},this),h||this.expand(),this._baseLayersList=q("div",s+"-base",p),this._separator=q("div",s+"-separator",p),this._overlaysList=q("div",s+"-overlays",p),a.appendChild(p)},_getLayer:function(s){for(var a=0;a<this._layers.length;a++)if(this._layers[a]&&l(this._layers[a].layer)===s)return this._layers[a]},_addLayer:function(s,a,h){this._map&&s.on("add remove",this._onLayerChange,this),this._layers.push({layer:s,name:a,overlay:h}),this.options.sortLayers&&this._layers.sort(r(function(p,S){return this.options.sortFunction(p.layer,S.layer,p.name,S.name)},this)),this.options.autoZIndex&&s.setZIndex&&(this._lastZIndex++,s.setZIndex(this._lastZIndex)),this._expandIfNotCollapsed()},_update:function(){if(!this._container)return this;Q(this._baseLayersList),Q(this._overlaysList),this._layerControlInputs=[];var s,a,h,p,S=0;for(h=0;h<this._layers.length;h++)p=this._layers[h],this._addItem(p),a=a||p.overlay,s=s||!p.overlay,S+=p.overlay?0:1;return this.options.hideSingleBase&&(s=s&&S>1,this._baseLayersList.style.display=s?"":"none"),this._separator.style.display=a&&s?"":"none",this},_onLayerChange:function(s){this._handlingClick||this._update();var a=this._getLayer(l(s.target)),h=a.overlay?s.type==="add"?"overlayadd":"overlayremove":s.type==="add"?"baselayerchange":null;h&&this._map.fire(h,a)},_createRadioElement:function(s,a){var h='<input type="radio" class="leaflet-control-layers-selector" name="'+s+'"'+(a?' checked="checked"':"")+"/>",p=document.createElement("div");return p.innerHTML=h,p.firstChild},_addItem:function(s){var a=document.createElement("label"),h=this._map.hasLayer(s.layer),p;s.overlay?(p=document.createElement("input"),p.type="checkbox",p.className="leaflet-control-layers-selector",p.defaultChecked=h):p=this._createRadioElement("leaflet-base-layers_"+l(this),h),this._layerControlInputs.push(p),p.layerId=l(s.layer),te(p,"click",this._onInputClick,this);var S=document.createElement("span");S.innerHTML=" "+s.name;var I=document.createElement("span");a.appendChild(I),I.appendChild(p),I.appendChild(S);var B=s.overlay?this._overlaysList:this._baseLayersList;return B.appendChild(a),this._checkDisabledLayers(),a},_onInputClick:function(){if(!this._preventClick){var s=this._layerControlInputs,a,h,p=[],S=[];this._handlingClick=!0;for(var I=s.length-1;I>=0;I--)a=s[I],h=this._getLayer(a.layerId).layer,a.checked?p.push(h):a.checked||S.push(h);for(I=0;I<S.length;I++)this._map.hasLayer(S[I])&&this._map.removeLayer(S[I]);for(I=0;I<p.length;I++)this._map.hasLayer(p[I])||this._map.addLayer(p[I]);this._handlingClick=!1,this._refocusOnMap()}},_checkDisabledLayers:function(){for(var s=this._layerControlInputs,a,h,p=this._map.getZoom(),S=s.length-1;S>=0;S--)a=s[S],h=this._getLayer(a.layerId).layer,a.disabled=h.options.minZoom!==void 0&&p<h.options.minZoom||h.options.maxZoom!==void 0&&p>h.options.maxZoom},_expandIfNotCollapsed:function(){return this._map&&!this.options.collapsed&&this.expand(),this},_expandSafely:function(){var s=this._section;this._preventClick=!0,te(s,"click",yn),this.expand();var a=this;setTimeout(function(){Ge(s,"click",yn),a._preventClick=!1})}}),cv=function(s,a,h){return new Yp(s,a,h)},vd=gi.extend({options:{position:"topleft",zoomInText:'<span aria-hidden="true">+</span>',zoomInTitle:"Zoom in",zoomOutText:'<span aria-hidden="true">&#x2212;</span>',zoomOutTitle:"Zoom out"},onAdd:function(s){var a="leaflet-control-zoom",h=q("div",a+" leaflet-bar"),p=this.options;return this._zoomInButton=this._createButton(p.zoomInText,p.zoomInTitle,a+"-in",h,this._zoomIn),this._zoomOutButton=this._createButton(p.zoomOutText,p.zoomOutTitle,a+"-out",h,this._zoomOut),this._updateDisabled(),s.on("zoomend zoomlevelschange",this._updateDisabled,this),h},onRemove:function(s){s.off("zoomend zoomlevelschange",this._updateDisabled,this)},disable:function(){return this._disabled=!0,this._updateDisabled(),this},enable:function(){return this._disabled=!1,this._updateDisabled(),this},_zoomIn:function(s){!this._disabled&&this._map._zoom<this._map.getMaxZoom()&&this._map.zoomIn(this._map.options.zoomDelta*(s.shiftKey?3:1))},_zoomOut:function(s){!this._disabled&&this._map._zoom>this._map.getMinZoom()&&this._map.zoomOut(this._map.options.zoomDelta*(s.shiftKey?3:1))},_createButton:function(s,a,h,p,S){var I=q("a",h,p);return I.innerHTML=s,I.href="#",I.title=a,I.setAttribute("role","button"),I.setAttribute("aria-label",a),fa(I),te(I,"click",mr),te(I,"click",S,this),te(I,"click",this._refocusOnMap,this),I},_updateDisabled:function(){var s=this._map,a="leaflet-disabled";Ot(this._zoomInButton,a),Ot(this._zoomOutButton,a),this._zoomInButton.setAttribute("aria-disabled","false"),this._zoomOutButton.setAttribute("aria-disabled","false"),(this._disabled||s._zoom===s.getMinZoom())&&(pt(this._zoomOutButton,a),this._zoomOutButton.setAttribute("aria-disabled","true")),(this._disabled||s._zoom===s.getMaxZoom())&&(pt(this._zoomInButton,a),this._zoomInButton.setAttribute("aria-disabled","true"))}});Le.mergeOptions({zoomControl:!0}),Le.addInitHook(function(){this.options.zoomControl&&(this.zoomControl=new vd,this.addControl(this.zoomControl))});var hv=function(s){return new vd(s)},Jp=gi.extend({options:{position:"bottomleft",maxWidth:100,metric:!0,imperial:!0},onAdd:function(s){var a="leaflet-control-scale",h=q("div",a),p=this.options;return this._addScales(p,a+"-line",h),s.on(p.updateWhenIdle?"moveend":"move",this._update,this),s.whenReady(this._update,this),h},onRemove:function(s){s.off(this.options.updateWhenIdle?"moveend":"move",this._update,this)},_addScales:function(s,a,h){s.metric&&(this._mScale=q("div",a,h)),s.imperial&&(this._iScale=q("div",a,h))},_update:function(){var s=this._map,a=s.getSize().y/2,h=s.distance(s.containerPointToLatLng([0,a]),s.containerPointToLatLng([this.options.maxWidth,a]));this._updateScales(h)},_updateScales:function(s){this.options.metric&&s&&this._updateMetric(s),this.options.imperial&&s&&this._updateImperial(s)},_updateMetric:function(s){var a=this._getRoundNum(s),h=a<1e3?a+" m":a/1e3+" km";this._updateScale(this._mScale,h,a/s)},_updateImperial:function(s){var a=s*3.2808399,h,p,S;a>5280?(h=a/5280,p=this._getRoundNum(h),this._updateScale(this._iScale,p+" mi",p/h)):(S=this._getRoundNum(a),this._updateScale(this._iScale,S+" ft",S/a))},_updateScale:function(s,a,h){s.style.width=Math.round(this.options.maxWidth*h)+"px",s.innerHTML=a},_getRoundNum:function(s){var a=Math.pow(10,(Math.floor(s)+"").length-1),h=s/a;return h=h>=10?10:h>=5?5:h>=3?3:h>=2?2:1,a*h}}),uv=function(s){return new Jp(s)},dv='<svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="12" height="8" viewBox="0 0 12 8" class="leaflet-attribution-flag"><path fill="#4C7BE1" d="M0 0h12v4H0z"/><path fill="#FFD500" d="M0 4h12v3H0z"/><path fill="#E0BC00" d="M0 7h12v1H0z"/></svg>',xd=gi.extend({options:{position:"bottomright",prefix:'<a href="https://leafletjs.com" title="A JavaScript library for interactive maps">'+(at.inlineSvg?dv+" ":"")+"Leaflet</a>"},initialize:function(s){_(this,s),this._attributions={}},onAdd:function(s){s.attributionControl=this,this._container=q("div","leaflet-control-attribution"),fa(this._container);for(var a in s._layers)s._layers[a].getAttribution&&this.addAttribution(s._layers[a].getAttribution());return this._update(),s.on("layeradd",this._addAttribution,this),this._container},onRemove:function(s){s.off("layeradd",this._addAttribution,this)},_addAttribution:function(s){s.layer.getAttribution&&(this.addAttribution(s.layer.getAttribution()),s.layer.once("remove",function(){this.removeAttribution(s.layer.getAttribution())},this))},setPrefix:function(s){return this.options.prefix=s,this._update(),this},addAttribution:function(s){return s?(this._attributions[s]||(this._attributions[s]=0),this._attributions[s]++,this._update(),this):this},removeAttribution:function(s){return s?(this._attributions[s]&&(this._attributions[s]--,this._update()),this):this},_update:function(){if(this._map){var s=[];for(var a in this._attributions)this._attributions[a]&&s.push(a);var h=[];this.options.prefix&&h.push(this.options.prefix),s.length&&h.push(s.join(", ")),this._container.innerHTML=h.join(' <span aria-hidden="true">|</span> ')}}});Le.mergeOptions({attributionControl:!0}),Le.addInitHook(function(){this.options.attributionControl&&new xd().addTo(this)});var fv=function(s){return new xd(s)};gi.Layers=Yp,gi.Zoom=vd,gi.Scale=Jp,gi.Attribution=xd,pa.layers=cv,pa.zoom=hv,pa.scale=uv,pa.attribution=fv;var Ri=H.extend({initialize:function(s){this._map=s},enable:function(){return this._enabled?this:(this._enabled=!0,this.addHooks(),this)},disable:function(){return this._enabled?(this._enabled=!1,this.removeHooks(),this):this},enabled:function(){return!!this._enabled}});Ri.addTo=function(s,a){return s.addHandler(a,this),this};var pv={Events:Z},$p=at.touch?"touchstart mousedown":"mousedown",Ds=j.extend({options:{clickTolerance:3},initialize:function(s,a,h,p){_(this,p),this._element=s,this._dragStartTarget=a||s,this._preventOutline=h},enable:function(){this._enabled||(te(this._dragStartTarget,$p,this._onDown,this),this._enabled=!0)},disable:function(){this._enabled&&(Ds._dragging===this&&this.finishDrag(!0),Ge(this._dragStartTarget,$p,this._onDown,this),this._enabled=!1,this._moved=!1)},_onDown:function(s){if(this._enabled&&(this._moved=!1,!Rt(this._element,"leaflet-zoom-anim"))){if(s.touches&&s.touches.length!==1){Ds._dragging===this&&this.finishDrag();return}if(!(Ds._dragging||s.shiftKey||s.which!==1&&s.button!==1&&!s.touches)&&(Ds._dragging=this,this._preventOutline&&Ee(this._element),un(),Wt(),!this._moving)){this.fire("down");var a=s.touches?s.touches[0]:s,h=Vn(this._element);this._startPoint=new Y(a.clientX,a.clientY),this._startPos=qe(this._element),this._parentScale=Fe(h);var p=s.type==="mousedown";te(document,p?"mousemove":"touchmove",this._onMove,this),te(document,p?"mouseup":"touchend touchcancel",this._onUp,this)}}},_onMove:function(s){if(this._enabled){if(s.touches&&s.touches.length>1){this._moved=!0;return}var a=s.touches&&s.touches.length===1?s.touches[0]:s,h=new Y(a.clientX,a.clientY)._subtract(this._startPoint);!h.x&&!h.y||Math.abs(h.x)+Math.abs(h.y)<this.options.clickTolerance||(h.x/=this._parentScale.x,h.y/=this._parentScale.y,yn(s),this._moved||(this.fire("dragstart"),this._moved=!0,pt(document.body,"leaflet-dragging"),this._lastTarget=s.target||s.srcElement,window.SVGElementInstance&&this._lastTarget instanceof window.SVGElementInstance&&(this._lastTarget=this._lastTarget.correspondingUseElement),pt(this._lastTarget,"leaflet-drag-target")),this._newPos=this._startPos.add(h),this._moving=!0,this._lastEvent=s,this._updatePosition())}},_updatePosition:function(){var s={originalEvent:this._lastEvent};this.fire("predrag",s),le(this._element,this._newPos),this.fire("drag",s)},_onUp:function(){this._enabled&&this.finishDrag()},finishDrag:function(s){Ot(document.body,"leaflet-dragging"),this._lastTarget&&(Ot(this._lastTarget,"leaflet-drag-target"),this._lastTarget=null),Ge(document,"mousemove touchmove",this._onMove,this),Ge(document,"mouseup touchend touchcancel",this._onUp,this),Ns(),on();var a=this._moved&&this._moving;this._moving=!1,Ds._dragging=!1,a&&this.fire("dragend",{noInertia:s,distance:this._newPos.distanceTo(this._startPos)})}});function Kp(s,a,h){var p,S=[1,4,2,8],I,B,tt,rt,vt,Ht,oe,be;for(I=0,Ht=s.length;I<Ht;I++)s[I]._code=gr(s[I],a);for(tt=0;tt<4;tt++){for(oe=S[tt],p=[],I=0,Ht=s.length,B=Ht-1;I<Ht;B=I++)rt=s[I],vt=s[B],rt._code&oe?vt._code&oe||(be=uc(vt,rt,oe,a,h),be._code=gr(be,a),p.push(be)):(vt._code&oe&&(be=uc(vt,rt,oe,a,h),be._code=gr(be,a),p.push(be)),p.push(rt));s=p}return s}function jp(s,a){var h,p,S,I,B,tt,rt,vt,Ht;if(!s||s.length===0)throw new Error("latlngs not passed");ci(s)||(console.warn("latlngs are not flat! Only the first ring will be used"),s=s[0]);var oe=et([0,0]),be=bt(s),Nn=be.getNorthWest().distanceTo(be.getSouthWest())*be.getNorthEast().distanceTo(be.getNorthWest());Nn<1700&&(oe=yd(s));var vn=s.length,hi=[];for(h=0;h<vn;h++){var Hn=et(s[h]);hi.push(a.project(et([Hn.lat-oe.lat,Hn.lng-oe.lng])))}for(tt=rt=vt=0,h=0,p=vn-1;h<vn;p=h++)S=hi[h],I=hi[p],B=S.y*I.x-I.y*S.x,rt+=(S.x+I.x)*B,vt+=(S.y+I.y)*B,tt+=B*3;tt===0?Ht=hi[0]:Ht=[rt/tt,vt/tt];var jr=a.unproject(J(Ht));return et([jr.lat+oe.lat,jr.lng+oe.lng])}function yd(s){for(var a=0,h=0,p=0,S=0;S<s.length;S++){var I=et(s[S]);a+=I.lat,h+=I.lng,p++}return et([a/p,h/p])}var mv={__proto__:null,clipPolygon:Kp,polygonCenter:jp,centroid:yd};function Qp(s,a){if(!a||!s.length)return s.slice();var h=a*a;return s=vv(s,h),s=_v(s,h),s}function tm(s,a,h){return Math.sqrt(ma(s,a,h,!0))}function gv(s,a,h){return ma(s,a,h)}function _v(s,a){var h=s.length,p=typeof Uint8Array<"u"?Uint8Array:Array,S=new p(h);S[0]=S[h-1]=1,Md(s,S,a,0,h-1);var I,B=[];for(I=0;I<h;I++)S[I]&&B.push(s[I]);return B}function Md(s,a,h,p,S){var I=0,B,tt,rt;for(tt=p+1;tt<=S-1;tt++)rt=ma(s[tt],s[p],s[S],!0),rt>I&&(B=tt,I=rt);I>h&&(a[B]=1,Md(s,a,h,p,B),Md(s,a,h,B,S))}function vv(s,a){for(var h=[s[0]],p=1,S=0,I=s.length;p<I;p++)xv(s[p],s[S])>a&&(h.push(s[p]),S=p);return S<I-1&&h.push(s[I-1]),h}var em;function nm(s,a,h,p,S){var I=p?em:gr(s,h),B=gr(a,h),tt,rt,vt;for(em=B;;){if(!(I|B))return[s,a];if(I&B)return!1;tt=I||B,rt=uc(s,a,tt,h,S),vt=gr(rt,h),tt===I?(s=rt,I=vt):(a=rt,B=vt)}}function uc(s,a,h,p,S){var I=a.x-s.x,B=a.y-s.y,tt=p.min,rt=p.max,vt,Ht;return h&8?(vt=s.x+I*(rt.y-s.y)/B,Ht=rt.y):h&4?(vt=s.x+I*(tt.y-s.y)/B,Ht=tt.y):h&2?(vt=rt.x,Ht=s.y+B*(rt.x-s.x)/I):h&1&&(vt=tt.x,Ht=s.y+B*(tt.x-s.x)/I),new Y(vt,Ht,S)}function gr(s,a){var h=0;return s.x<a.min.x?h|=1:s.x>a.max.x&&(h|=2),s.y<a.min.y?h|=4:s.y>a.max.y&&(h|=8),h}function xv(s,a){var h=a.x-s.x,p=a.y-s.y;return h*h+p*p}function ma(s,a,h,p){var S=a.x,I=a.y,B=h.x-S,tt=h.y-I,rt=B*B+tt*tt,vt;return rt>0&&(vt=((s.x-S)*B+(s.y-I)*tt)/rt,vt>1?(S=h.x,I=h.y):vt>0&&(S+=B*vt,I+=tt*vt)),B=s.x-S,tt=s.y-I,p?B*B+tt*tt:new Y(S,I)}function ci(s){return!y(s[0])||typeof s[0][0]!="object"&&typeof s[0][0]<"u"}function im(s){return console.warn("Deprecated use of _flat, please use L.LineUtil.isFlat instead."),ci(s)}function sm(s,a){var h,p,S,I,B,tt,rt,vt;if(!s||s.length===0)throw new Error("latlngs not passed");ci(s)||(console.warn("latlngs are not flat! Only the first ring will be used"),s=s[0]);var Ht=et([0,0]),oe=bt(s),be=oe.getNorthWest().distanceTo(oe.getSouthWest())*oe.getNorthEast().distanceTo(oe.getNorthWest());be<1700&&(Ht=yd(s));var Nn=s.length,vn=[];for(h=0;h<Nn;h++){var hi=et(s[h]);vn.push(a.project(et([hi.lat-Ht.lat,hi.lng-Ht.lng])))}for(h=0,p=0;h<Nn-1;h++)p+=vn[h].distanceTo(vn[h+1])/2;if(p===0)vt=vn[0];else for(h=0,I=0;h<Nn-1;h++)if(B=vn[h],tt=vn[h+1],S=B.distanceTo(tt),I+=S,I>p){rt=(I-p)/S,vt=[tt.x-rt*(tt.x-B.x),tt.y-rt*(tt.y-B.y)];break}var Hn=a.unproject(J(vt));return et([Hn.lat+Ht.lat,Hn.lng+Ht.lng])}var yv={__proto__:null,simplify:Qp,pointToSegmentDistance:tm,closestPointOnSegment:gv,clipSegment:nm,_getEdgeIntersection:uc,_getBitCode:gr,_sqClosestPointOnSegment:ma,isFlat:ci,_flat:im,polylineCenter:sm},Sd={project:function(s){return new Y(s.lng,s.lat)},unproject:function(s){return new Bt(s.y,s.x)},bounds:new nt([-180,-90],[180,90])},bd={R:6378137,R_MINOR:6356752314245179e-9,bounds:new nt([-2003750834279e-5,-1549657073972e-5],[2003750834279e-5,1876465623138e-5]),project:function(s){var a=Math.PI/180,h=this.R,p=s.lat*a,S=this.R_MINOR/h,I=Math.sqrt(1-S*S),B=I*Math.sin(p),tt=Math.tan(Math.PI/4-p/2)/Math.pow((1-B)/(1+B),I/2);return p=-h*Math.log(Math.max(tt,1e-10)),new Y(s.lng*a*h,p)},unproject:function(s){for(var a=180/Math.PI,h=this.R,p=this.R_MINOR/h,S=Math.sqrt(1-p*p),I=Math.exp(-s.y/h),B=Math.PI/2-2*Math.atan(I),tt=0,rt=.1,vt;tt<15&&Math.abs(rt)>1e-7;tt++)vt=S*Math.sin(B),vt=Math.pow((1-vt)/(1+vt),S/2),rt=Math.PI/2-2*Math.atan(I*vt)-B,B+=rt;return new Bt(B*a,s.x*a/h)}},Mv={__proto__:null,LonLat:Sd,Mercator:bd,SphericalMercator:Dt},Sv=e({},zt,{code:"EPSG:3395",projection:bd,transformation:(function(){var s=.5/(Math.PI*bd.R);return Ue(s,.5,-s,.5)})()}),rm=e({},zt,{code:"EPSG:4326",projection:Sd,transformation:Ue(1/180,1,-1/180,.5)}),bv=e({},Tt,{projection:Sd,transformation:Ue(1,0,-1,0),scale:function(s){return Math.pow(2,s)},zoom:function(s){return Math.log(s)/Math.LN2},distance:function(s,a){var h=a.lng-s.lng,p=a.lat-s.lat;return Math.sqrt(h*h+p*p)},infinite:!0});Tt.Earth=zt,Tt.EPSG3395=Sv,Tt.EPSG3857=Kt,Tt.EPSG900913=pe,Tt.EPSG4326=rm,Tt.Simple=bv;var _i=j.extend({options:{pane:"overlayPane",attribution:null,bubblingMouseEvents:!0},addTo:function(s){return s.addLayer(this),this},remove:function(){return this.removeFrom(this._map||this._mapToAdd)},removeFrom:function(s){return s&&s.removeLayer(this),this},getPane:function(s){return this._map.getPane(s?this.options[s]||s:this.options.pane)},addInteractiveTarget:function(s){return this._map._targets[l(s)]=this,this},removeInteractiveTarget:function(s){return delete this._map._targets[l(s)],this},getAttribution:function(){return this.options.attribution},_layerAdd:function(s){var a=s.target;if(a.hasLayer(this)){if(this._map=a,this._zoomAnimated=a._zoomAnimated,this.getEvents){var h=this.getEvents();a.on(h,this),this.once("remove",function(){a.off(h,this)},this)}this.onAdd(a),this.fire("add"),a.fire("layeradd",{layer:this})}}});Le.include({addLayer:function(s){if(!s._layerAdd)throw new Error("The provided object is not a Layer.");var a=l(s);return this._layers[a]?this:(this._layers[a]=s,s._mapToAdd=this,s.beforeAdd&&s.beforeAdd(this),this.whenReady(s._layerAdd,s),this)},removeLayer:function(s){var a=l(s);return this._layers[a]?(this._loaded&&s.onRemove(this),delete this._layers[a],this._loaded&&(this.fire("layerremove",{layer:s}),s.fire("remove")),s._map=s._mapToAdd=null,this):this},hasLayer:function(s){return l(s)in this._layers},eachLayer:function(s,a){for(var h in this._layers)s.call(a,this._layers[h]);return this},_addLayers:function(s){s=s?y(s)?s:[s]:[];for(var a=0,h=s.length;a<h;a++)this.addLayer(s[a])},_addZoomLimit:function(s){(!isNaN(s.options.maxZoom)||!isNaN(s.options.minZoom))&&(this._zoomBoundLayers[l(s)]=s,this._updateZoomLevels())},_removeZoomLimit:function(s){var a=l(s);this._zoomBoundLayers[a]&&(delete this._zoomBoundLayers[a],this._updateZoomLevels())},_updateZoomLevels:function(){var s=1/0,a=-1/0,h=this._getZoomSpan();for(var p in this._zoomBoundLayers){var S=this._zoomBoundLayers[p].options;s=S.minZoom===void 0?s:Math.min(s,S.minZoom),a=S.maxZoom===void 0?a:Math.max(a,S.maxZoom)}this._layersMaxZoom=a===-1/0?void 0:a,this._layersMinZoom=s===1/0?void 0:s,h!==this._getZoomSpan()&&this.fire("zoomlevelschange"),this.options.maxZoom===void 0&&this._layersMaxZoom&&this.getZoom()>this._layersMaxZoom&&this.setZoom(this._layersMaxZoom),this.options.minZoom===void 0&&this._layersMinZoom&&this.getZoom()<this._layersMinZoom&&this.setZoom(this._layersMinZoom)}});var qr=_i.extend({initialize:function(s,a){_(this,a),this._layers={};var h,p;if(s)for(h=0,p=s.length;h<p;h++)this.addLayer(s[h])},addLayer:function(s){var a=this.getLayerId(s);return this._layers[a]=s,this._map&&this._map.addLayer(s),this},removeLayer:function(s){var a=s in this._layers?s:this.getLayerId(s);return this._map&&this._layers[a]&&this._map.removeLayer(this._layers[a]),delete this._layers[a],this},hasLayer:function(s){var a=typeof s=="number"?s:this.getLayerId(s);return a in this._layers},clearLayers:function(){return this.eachLayer(this.removeLayer,this)},invoke:function(s){var a=Array.prototype.slice.call(arguments,1),h,p;for(h in this._layers)p=this._layers[h],p[s]&&p[s].apply(p,a);return this},onAdd:function(s){this.eachLayer(s.addLayer,s)},onRemove:function(s){this.eachLayer(s.removeLayer,s)},eachLayer:function(s,a){for(var h in this._layers)s.call(a,this._layers[h]);return this},getLayer:function(s){return this._layers[s]},getLayers:function(){var s=[];return this.eachLayer(s.push,s),s},setZIndex:function(s){return this.invoke("setZIndex",s)},getLayerId:function(s){return l(s)}}),wv=function(s,a){return new qr(s,a)},as=qr.extend({addLayer:function(s){return this.hasLayer(s)?this:(s.addEventParent(this),qr.prototype.addLayer.call(this,s),this.fire("layeradd",{layer:s}))},removeLayer:function(s){return this.hasLayer(s)?(s in this._layers&&(s=this._layers[s]),s.removeEventParent(this),qr.prototype.removeLayer.call(this,s),this.fire("layerremove",{layer:s})):this},setStyle:function(s){return this.invoke("setStyle",s)},bringToFront:function(){return this.invoke("bringToFront")},bringToBack:function(){return this.invoke("bringToBack")},getBounds:function(){var s=new xt;for(var a in this._layers){var h=this._layers[a];s.extend(h.getBounds?h.getBounds():h.getLatLng())}return s}}),Tv=function(s,a){return new as(s,a)},Yr=H.extend({options:{popupAnchor:[0,0],tooltipAnchor:[0,0],crossOrigin:!1},initialize:function(s){_(this,s)},createIcon:function(s){return this._createIcon("icon",s)},createShadow:function(s){return this._createIcon("shadow",s)},_createIcon:function(s,a){var h=this._getIconUrl(s);if(!h){if(s==="icon")throw new Error("iconUrl not set in Icon options (see the docs).");return null}var p=this._createImg(h,a&&a.tagName==="IMG"?a:null);return this._setIconStyles(p,s),(this.options.crossOrigin||this.options.crossOrigin==="")&&(p.crossOrigin=this.options.crossOrigin===!0?"":this.options.crossOrigin),p},_setIconStyles:function(s,a){var h=this.options,p=h[a+"Size"];typeof p=="number"&&(p=[p,p]);var S=J(p),I=J(a==="shadow"&&h.shadowAnchor||h.iconAnchor||S&&S.divideBy(2,!0));s.className="leaflet-marker-"+a+" "+(h.className||""),I&&(s.style.marginLeft=-I.x+"px",s.style.marginTop=-I.y+"px"),S&&(s.style.width=S.x+"px",s.style.height=S.y+"px")},_createImg:function(s,a){return a=a||document.createElement("img"),a.src=s,a},_getIconUrl:function(s){return at.retina&&this.options[s+"RetinaUrl"]||this.options[s+"Url"]}});function Ev(s){return new Yr(s)}var ga=Yr.extend({options:{iconUrl:"marker-icon.png",iconRetinaUrl:"marker-icon-2x.png",shadowUrl:"marker-shadow.png",iconSize:[25,41],iconAnchor:[12,41],popupAnchor:[1,-34],tooltipAnchor:[16,-28],shadowSize:[41,41]},_getIconUrl:function(s){return typeof ga.imagePath!="string"&&(ga.imagePath=this._detectIconPath()),(this.options.imagePath||ga.imagePath)+Yr.prototype._getIconUrl.call(this,s)},_stripUrl:function(s){var a=function(h,p,S){var I=p.exec(h);return I&&I[S]};return s=a(s,/^url\((['"])?(.+)\1\)$/,2),s&&a(s,/^(.*)marker-icon\.png$/,1)},_detectIconPath:function(){var s=q("div","leaflet-default-icon-path",document.body),a=k(s,"background-image")||k(s,"backgroundImage");if(document.body.removeChild(s),a=this._stripUrl(a),a)return a;var h=document.querySelector('link[href$="leaflet.css"]');return h?h.href.substring(0,h.href.length-11-1):""}}),om=Ri.extend({initialize:function(s){this._marker=s},addHooks:function(){var s=this._marker._icon;this._draggable||(this._draggable=new Ds(s,s,!0)),this._draggable.on({dragstart:this._onDragStart,predrag:this._onPreDrag,drag:this._onDrag,dragend:this._onDragEnd},this).enable(),pt(s,"leaflet-marker-draggable")},removeHooks:function(){this._draggable.off({dragstart:this._onDragStart,predrag:this._onPreDrag,drag:this._onDrag,dragend:this._onDragEnd},this).disable(),this._marker._icon&&Ot(this._marker._icon,"leaflet-marker-draggable")},moved:function(){return this._draggable&&this._draggable._moved},_adjustPan:function(s){var a=this._marker,h=a._map,p=this._marker.options.autoPanSpeed,S=this._marker.options.autoPanPadding,I=qe(a._icon),B=h.getPixelBounds(),tt=h.getPixelOrigin(),rt=ht(B.min._subtract(tt).add(S),B.max._subtract(tt).subtract(S));if(!rt.contains(I)){var vt=J((Math.max(rt.max.x,I.x)-rt.max.x)/(B.max.x-rt.max.x)-(Math.min(rt.min.x,I.x)-rt.min.x)/(B.min.x-rt.min.x),(Math.max(rt.max.y,I.y)-rt.max.y)/(B.max.y-rt.max.y)-(Math.min(rt.min.y,I.y)-rt.min.y)/(B.min.y-rt.min.y)).multiplyBy(p);h.panBy(vt,{animate:!1}),this._draggable._newPos._add(vt),this._draggable._startPos._add(vt),le(a._icon,this._draggable._newPos),this._onDrag(s),this._panRequest=O(this._adjustPan.bind(this,s))}},_onDragStart:function(){this._oldLatLng=this._marker.getLatLng(),this._marker.closePopup&&this._marker.closePopup(),this._marker.fire("movestart").fire("dragstart")},_onPreDrag:function(s){this._marker.options.autoPan&&(D(this._panRequest),this._panRequest=O(this._adjustPan.bind(this,s)))},_onDrag:function(s){var a=this._marker,h=a._shadow,p=qe(a._icon),S=a._map.layerPointToLatLng(p);h&&le(h,p),a._latlng=S,s.latlng=S,s.oldLatLng=this._oldLatLng,a.fire("move",s).fire("drag",s)},_onDragEnd:function(s){D(this._panRequest),delete this._oldLatLng,this._marker.fire("moveend").fire("dragend",s)}}),dc=_i.extend({options:{icon:new ga,interactive:!0,keyboard:!0,title:"",alt:"Marker",zIndexOffset:0,opacity:1,riseOnHover:!1,riseOffset:250,pane:"markerPane",shadowPane:"shadowPane",bubblingMouseEvents:!1,autoPanOnFocus:!0,draggable:!1,autoPan:!1,autoPanPadding:[50,50],autoPanSpeed:10},initialize:function(s,a){_(this,a),this._latlng=et(s)},onAdd:function(s){this._zoomAnimated=this._zoomAnimated&&s.options.markerZoomAnimation,this._zoomAnimated&&s.on("zoomanim",this._animateZoom,this),this._initIcon(),this.update()},onRemove:function(s){this.dragging&&this.dragging.enabled()&&(this.options.draggable=!0,this.dragging.removeHooks()),delete this.dragging,this._zoomAnimated&&s.off("zoomanim",this._animateZoom,this),this._removeIcon(),this._removeShadow()},getEvents:function(){return{zoom:this.update,viewreset:this.update}},getLatLng:function(){return this._latlng},setLatLng:function(s){var a=this._latlng;return this._latlng=et(s),this.update(),this.fire("move",{oldLatLng:a,latlng:this._latlng})},setZIndexOffset:function(s){return this.options.zIndexOffset=s,this.update()},getIcon:function(){return this.options.icon},setIcon:function(s){return this.options.icon=s,this._map&&(this._initIcon(),this.update()),this._popup&&this.bindPopup(this._popup,this._popup.options),this},getElement:function(){return this._icon},update:function(){if(this._icon&&this._map){var s=this._map.latLngToLayerPoint(this._latlng).round();this._setPos(s)}return this},_initIcon:function(){var s=this.options,a="leaflet-zoom-"+(this._zoomAnimated?"animated":"hide"),h=s.icon.createIcon(this._icon),p=!1;h!==this._icon&&(this._icon&&this._removeIcon(),p=!0,s.title&&(h.title=s.title),h.tagName==="IMG"&&(h.alt=s.alt||"")),pt(h,a),s.keyboard&&(h.tabIndex="0",h.setAttribute("role","button")),this._icon=h,s.riseOnHover&&this.on({mouseover:this._bringToFront,mouseout:this._resetZIndex}),this.options.autoPanOnFocus&&te(h,"focus",this._panOnFocus,this);var S=s.icon.createShadow(this._shadow),I=!1;S!==this._shadow&&(this._removeShadow(),I=!0),S&&(pt(S,a),S.alt=""),this._shadow=S,s.opacity<1&&this._updateOpacity(),p&&this.getPane().appendChild(this._icon),this._initInteraction(),S&&I&&this.getPane(s.shadowPane).appendChild(this._shadow)},_removeIcon:function(){this.options.riseOnHover&&this.off({mouseover:this._bringToFront,mouseout:this._resetZIndex}),this.options.autoPanOnFocus&&Ge(this._icon,"focus",this._panOnFocus,this),X(this._icon),this.removeInteractiveTarget(this._icon),this._icon=null},_removeShadow:function(){this._shadow&&X(this._shadow),this._shadow=null},_setPos:function(s){this._icon&&le(this._icon,s),this._shadow&&le(this._shadow,s),this._zIndex=s.y+this.options.zIndexOffset,this._resetZIndex()},_updateZIndex:function(s){this._icon&&(this._icon.style.zIndex=this._zIndex+s)},_animateZoom:function(s){var a=this._map._latLngToNewLayerPoint(this._latlng,s.zoom,s.center).round();this._setPos(a)},_initInteraction:function(){if(this.options.interactive&&(pt(this._icon,"leaflet-interactive"),this.addInteractiveTarget(this._icon),om)){var s=this.options.draggable;this.dragging&&(s=this.dragging.enabled(),this.dragging.disable()),this.dragging=new om(this),s&&this.dragging.enable()}},setOpacity:function(s){return this.options.opacity=s,this._map&&this._updateOpacity(),this},_updateOpacity:function(){var s=this.options.opacity;this._icon&&kt(this._icon,s),this._shadow&&kt(this._shadow,s)},_bringToFront:function(){this._updateZIndex(this.options.riseOffset)},_resetZIndex:function(){this._updateZIndex(0)},_panOnFocus:function(){var s=this._map;if(s){var a=this.options.icon.options,h=a.iconSize?J(a.iconSize):J(0,0),p=a.iconAnchor?J(a.iconAnchor):J(0,0);s.panInside(this._latlng,{paddingTopLeft:p,paddingBottomRight:h.subtract(p)})}},_getPopupAnchor:function(){return this.options.icon.options.popupAnchor},_getTooltipAnchor:function(){return this.options.icon.options.tooltipAnchor}});function Av(s,a){return new dc(s,a)}var Us=_i.extend({options:{stroke:!0,color:"#3388ff",weight:3,opacity:1,lineCap:"round",lineJoin:"round",dashArray:null,dashOffset:null,fill:!1,fillColor:null,fillOpacity:.2,fillRule:"evenodd",interactive:!0,bubblingMouseEvents:!0},beforeAdd:function(s){this._renderer=s.getRenderer(this)},onAdd:function(){this._renderer._initPath(this),this._reset(),this._renderer._addPath(this)},onRemove:function(){this._renderer._removePath(this)},redraw:function(){return this._map&&this._renderer._updatePath(this),this},setStyle:function(s){return _(this,s),this._renderer&&(this._renderer._updateStyle(this),this.options.stroke&&s&&Object.prototype.hasOwnProperty.call(s,"weight")&&this._updateBounds()),this},bringToFront:function(){return this._renderer&&this._renderer._bringToFront(this),this},bringToBack:function(){return this._renderer&&this._renderer._bringToBack(this),this},getElement:function(){return this._path},_reset:function(){this._project(),this._update()},_clickTolerance:function(){return(this.options.stroke?this.options.weight/2:0)+(this._renderer.options.tolerance||0)}}),fc=Us.extend({options:{fill:!0,radius:10},initialize:function(s,a){_(this,a),this._latlng=et(s),this._radius=this.options.radius},setLatLng:function(s){var a=this._latlng;return this._latlng=et(s),this.redraw(),this.fire("move",{oldLatLng:a,latlng:this._latlng})},getLatLng:function(){return this._latlng},setRadius:function(s){return this.options.radius=this._radius=s,this.redraw()},getRadius:function(){return this._radius},setStyle:function(s){var a=s&&s.radius||this._radius;return Us.prototype.setStyle.call(this,s),this.setRadius(a),this},_project:function(){this._point=this._map.latLngToLayerPoint(this._latlng),this._updateBounds()},_updateBounds:function(){var s=this._radius,a=this._radiusY||s,h=this._clickTolerance(),p=[s+h,a+h];this._pxBounds=new nt(this._point.subtract(p),this._point.add(p))},_update:function(){this._map&&this._updatePath()},_updatePath:function(){this._renderer._updateCircle(this)},_empty:function(){return this._radius&&!this._renderer._bounds.intersects(this._pxBounds)},_containsPoint:function(s){return s.distanceTo(this._point)<=this._radius+this._clickTolerance()}});function Cv(s,a){return new fc(s,a)}var wd=fc.extend({initialize:function(s,a,h){if(typeof a=="number"&&(a=e({},h,{radius:a})),_(this,a),this._latlng=et(s),isNaN(this.options.radius))throw new Error("Circle radius cannot be NaN");this._mRadius=this.options.radius},setRadius:function(s){return this._mRadius=s,this.redraw()},getRadius:function(){return this._mRadius},getBounds:function(){var s=[this._radius,this._radiusY||this._radius];return new xt(this._map.layerPointToLatLng(this._point.subtract(s)),this._map.layerPointToLatLng(this._point.add(s)))},setStyle:Us.prototype.setStyle,_project:function(){var s=this._latlng.lng,a=this._latlng.lat,h=this._map,p=h.options.crs;if(p.distance===zt.distance){var S=Math.PI/180,I=this._mRadius/zt.R/S,B=h.project([a+I,s]),tt=h.project([a-I,s]),rt=B.add(tt).divideBy(2),vt=h.unproject(rt).lat,Ht=Math.acos((Math.cos(I*S)-Math.sin(a*S)*Math.sin(vt*S))/(Math.cos(a*S)*Math.cos(vt*S)))/S;(isNaN(Ht)||Ht===0)&&(Ht=I/Math.cos(Math.PI/180*a)),this._point=rt.subtract(h.getPixelOrigin()),this._radius=isNaN(Ht)?0:rt.x-h.project([vt,s-Ht]).x,this._radiusY=rt.y-B.y}else{var oe=p.unproject(p.project(this._latlng).subtract([this._mRadius,0]));this._point=h.latLngToLayerPoint(this._latlng),this._radius=this._point.x-h.latLngToLayerPoint(oe).x}this._updateBounds()}});function Pv(s,a,h){return new wd(s,a,h)}var ls=Us.extend({options:{smoothFactor:1,noClip:!1},initialize:function(s,a){_(this,a),this._setLatLngs(s)},getLatLngs:function(){return this._latlngs},setLatLngs:function(s){return this._setLatLngs(s),this.redraw()},isEmpty:function(){return!this._latlngs.length},closestLayerPoint:function(s){for(var a=1/0,h=null,p=ma,S,I,B=0,tt=this._parts.length;B<tt;B++)for(var rt=this._parts[B],vt=1,Ht=rt.length;vt<Ht;vt++){S=rt[vt-1],I=rt[vt];var oe=p(s,S,I,!0);oe<a&&(a=oe,h=p(s,S,I))}return h&&(h.distance=Math.sqrt(a)),h},getCenter:function(){if(!this._map)throw new Error("Must add layer to map before using getCenter()");return sm(this._defaultShape(),this._map.options.crs)},getBounds:function(){return this._bounds},addLatLng:function(s,a){return a=a||this._defaultShape(),s=et(s),a.push(s),this._bounds.extend(s),this.redraw()},_setLatLngs:function(s){this._bounds=new xt,this._latlngs=this._convertLatLngs(s)},_defaultShape:function(){return ci(this._latlngs)?this._latlngs:this._latlngs[0]},_convertLatLngs:function(s){for(var a=[],h=ci(s),p=0,S=s.length;p<S;p++)h?(a[p]=et(s[p]),this._bounds.extend(a[p])):a[p]=this._convertLatLngs(s[p]);return a},_project:function(){var s=new nt;this._rings=[],this._projectLatlngs(this._latlngs,this._rings,s),this._bounds.isValid()&&s.isValid()&&(this._rawPxBounds=s,this._updateBounds())},_updateBounds:function(){var s=this._clickTolerance(),a=new Y(s,s);this._rawPxBounds&&(this._pxBounds=new nt([this._rawPxBounds.min.subtract(a),this._rawPxBounds.max.add(a)]))},_projectLatlngs:function(s,a,h){var p=s[0]instanceof Bt,S=s.length,I,B;if(p){for(B=[],I=0;I<S;I++)B[I]=this._map.latLngToLayerPoint(s[I]),h.extend(B[I]);a.push(B)}else for(I=0;I<S;I++)this._projectLatlngs(s[I],a,h)},_clipPoints:function(){var s=this._renderer._bounds;if(this._parts=[],!(!this._pxBounds||!this._pxBounds.intersects(s))){if(this.options.noClip){this._parts=this._rings;return}var a=this._parts,h,p,S,I,B,tt,rt;for(h=0,S=0,I=this._rings.length;h<I;h++)for(rt=this._rings[h],p=0,B=rt.length;p<B-1;p++)tt=nm(rt[p],rt[p+1],s,p,!0),tt&&(a[S]=a[S]||[],a[S].push(tt[0]),(tt[1]!==rt[p+1]||p===B-2)&&(a[S].push(tt[1]),S++))}},_simplifyPoints:function(){for(var s=this._parts,a=this.options.smoothFactor,h=0,p=s.length;h<p;h++)s[h]=Qp(s[h],a)},_update:function(){this._map&&(this._clipPoints(),this._simplifyPoints(),this._updatePath())},_updatePath:function(){this._renderer._updatePoly(this)},_containsPoint:function(s,a){var h,p,S,I,B,tt,rt=this._clickTolerance();if(!this._pxBounds||!this._pxBounds.contains(s))return!1;for(h=0,I=this._parts.length;h<I;h++)for(tt=this._parts[h],p=0,B=tt.length,S=B-1;p<B;S=p++)if(!(!a&&p===0)&&tm(s,tt[S],tt[p])<=rt)return!0;return!1}});function Rv(s,a){return new ls(s,a)}ls._flat=im;var Jr=ls.extend({options:{fill:!0},isEmpty:function(){return!this._latlngs.length||!this._latlngs[0].length},getCenter:function(){if(!this._map)throw new Error("Must add layer to map before using getCenter()");return jp(this._defaultShape(),this._map.options.crs)},_convertLatLngs:function(s){var a=ls.prototype._convertLatLngs.call(this,s),h=a.length;return h>=2&&a[0]instanceof Bt&&a[0].equals(a[h-1])&&a.pop(),a},_setLatLngs:function(s){ls.prototype._setLatLngs.call(this,s),ci(this._latlngs)&&(this._latlngs=[this._latlngs])},_defaultShape:function(){return ci(this._latlngs[0])?this._latlngs[0]:this._latlngs[0][0]},_clipPoints:function(){var s=this._renderer._bounds,a=this.options.weight,h=new Y(a,a);if(s=new nt(s.min.subtract(h),s.max.add(h)),this._parts=[],!(!this._pxBounds||!this._pxBounds.intersects(s))){if(this.options.noClip){this._parts=this._rings;return}for(var p=0,S=this._rings.length,I;p<S;p++)I=Kp(this._rings[p],s,!0),I.length&&this._parts.push(I)}},_updatePath:function(){this._renderer._updatePoly(this,!0)},_containsPoint:function(s){var a=!1,h,p,S,I,B,tt,rt,vt;if(!this._pxBounds||!this._pxBounds.contains(s))return!1;for(I=0,rt=this._parts.length;I<rt;I++)for(h=this._parts[I],B=0,vt=h.length,tt=vt-1;B<vt;tt=B++)p=h[B],S=h[tt],p.y>s.y!=S.y>s.y&&s.x<(S.x-p.x)*(s.y-p.y)/(S.y-p.y)+p.x&&(a=!a);return a||ls.prototype._containsPoint.call(this,s,!0)}});function Iv(s,a){return new Jr(s,a)}var cs=as.extend({initialize:function(s,a){_(this,a),this._layers={},s&&this.addData(s)},addData:function(s){var a=y(s)?s:s.features,h,p,S;if(a){for(h=0,p=a.length;h<p;h++)S=a[h],(S.geometries||S.geometry||S.features||S.coordinates)&&this.addData(S);return this}var I=this.options;if(I.filter&&!I.filter(s))return this;var B=pc(s,I);return B?(B.feature=_c(s),B.defaultOptions=B.options,this.resetStyle(B),I.onEachFeature&&I.onEachFeature(s,B),this.addLayer(B)):this},resetStyle:function(s){return s===void 0?this.eachLayer(this.resetStyle,this):(s.options=e({},s.defaultOptions),this._setLayerStyle(s,this.options.style),this)},setStyle:function(s){return this.eachLayer(function(a){this._setLayerStyle(a,s)},this)},_setLayerStyle:function(s,a){s.setStyle&&(typeof a=="function"&&(a=a(s.feature)),s.setStyle(a))}});function pc(s,a){var h=s.type==="Feature"?s.geometry:s,p=h?h.coordinates:null,S=[],I=a&&a.pointToLayer,B=a&&a.coordsToLatLng||Td,tt,rt,vt,Ht;if(!p&&!h)return null;switch(h.type){case"Point":return tt=B(p),am(I,s,tt,a);case"MultiPoint":for(vt=0,Ht=p.length;vt<Ht;vt++)tt=B(p[vt]),S.push(am(I,s,tt,a));return new as(S);case"LineString":case"MultiLineString":return rt=mc(p,h.type==="LineString"?0:1,B),new ls(rt,a);case"Polygon":case"MultiPolygon":return rt=mc(p,h.type==="Polygon"?1:2,B),new Jr(rt,a);case"GeometryCollection":for(vt=0,Ht=h.geometries.length;vt<Ht;vt++){var oe=pc({geometry:h.geometries[vt],type:"Feature",properties:s.properties},a);oe&&S.push(oe)}return new as(S);case"FeatureCollection":for(vt=0,Ht=h.features.length;vt<Ht;vt++){var be=pc(h.features[vt],a);be&&S.push(be)}return new as(S);default:throw new Error("Invalid GeoJSON object.")}}function am(s,a,h,p){return s?s(a,h):new dc(h,p&&p.markersInheritOptions&&p)}function Td(s){return new Bt(s[1],s[0],s[2])}function mc(s,a,h){for(var p=[],S=0,I=s.length,B;S<I;S++)B=a?mc(s[S],a-1,h):(h||Td)(s[S]),p.push(B);return p}function Ed(s,a){return s=et(s),s.alt!==void 0?[f(s.lng,a),f(s.lat,a),f(s.alt,a)]:[f(s.lng,a),f(s.lat,a)]}function gc(s,a,h,p){for(var S=[],I=0,B=s.length;I<B;I++)S.push(a?gc(s[I],ci(s[I])?0:a-1,h,p):Ed(s[I],p));return!a&&h&&S.length>0&&S.push(S[0].slice()),S}function $r(s,a){return s.feature?e({},s.feature,{geometry:a}):_c(a)}function _c(s){return s.type==="Feature"||s.type==="FeatureCollection"?s:{type:"Feature",properties:{},geometry:s}}var Ad={toGeoJSON:function(s){return $r(this,{type:"Point",coordinates:Ed(this.getLatLng(),s)})}};dc.include(Ad),wd.include(Ad),fc.include(Ad),ls.include({toGeoJSON:function(s){var a=!ci(this._latlngs),h=gc(this._latlngs,a?1:0,!1,s);return $r(this,{type:(a?"Multi":"")+"LineString",coordinates:h})}}),Jr.include({toGeoJSON:function(s){var a=!ci(this._latlngs),h=a&&!ci(this._latlngs[0]),p=gc(this._latlngs,h?2:a?1:0,!0,s);return a||(p=[p]),$r(this,{type:(h?"Multi":"")+"Polygon",coordinates:p})}}),qr.include({toMultiPoint:function(s){var a=[];return this.eachLayer(function(h){a.push(h.toGeoJSON(s).geometry.coordinates)}),$r(this,{type:"MultiPoint",coordinates:a})},toGeoJSON:function(s){var a=this.feature&&this.feature.geometry&&this.feature.geometry.type;if(a==="MultiPoint")return this.toMultiPoint(s);var h=a==="GeometryCollection",p=[];return this.eachLayer(function(S){if(S.toGeoJSON){var I=S.toGeoJSON(s);if(h)p.push(I.geometry);else{var B=_c(I);B.type==="FeatureCollection"?p.push.apply(p,B.features):p.push(B)}}}),h?$r(this,{geometries:p,type:"GeometryCollection"}):{type:"FeatureCollection",features:p}}});function lm(s,a){return new cs(s,a)}var Lv=lm,vc=_i.extend({options:{opacity:1,alt:"",interactive:!1,crossOrigin:!1,errorOverlayUrl:"",zIndex:1,className:""},initialize:function(s,a,h){this._url=s,this._bounds=bt(a),_(this,h)},onAdd:function(){this._image||(this._initImage(),this.options.opacity<1&&this._updateOpacity()),this.options.interactive&&(pt(this._image,"leaflet-interactive"),this.addInteractiveTarget(this._image)),this.getPane().appendChild(this._image),this._reset()},onRemove:function(){X(this._image),this.options.interactive&&this.removeInteractiveTarget(this._image)},setOpacity:function(s){return this.options.opacity=s,this._image&&this._updateOpacity(),this},setStyle:function(s){return s.opacity&&this.setOpacity(s.opacity),this},bringToFront:function(){return this._map&&wt(this._image),this},bringToBack:function(){return this._map&&Vt(this._image),this},setUrl:function(s){return this._url=s,this._image&&(this._image.src=s),this},setBounds:function(s){return this._bounds=bt(s),this._map&&this._reset(),this},getEvents:function(){var s={zoom:this._reset,viewreset:this._reset};return this._zoomAnimated&&(s.zoomanim=this._animateZoom),s},setZIndex:function(s){return this.options.zIndex=s,this._updateZIndex(),this},getBounds:function(){return this._bounds},getElement:function(){return this._image},_initImage:function(){var s=this._url.tagName==="IMG",a=this._image=s?this._url:q("img");if(pt(a,"leaflet-image-layer"),this._zoomAnimated&&pt(a,"leaflet-zoom-animated"),this.options.className&&pt(a,this.options.className),a.onselectstart=d,a.onmousemove=d,a.onload=r(this.fire,this,"load"),a.onerror=r(this._overlayOnError,this,"error"),(this.options.crossOrigin||this.options.crossOrigin==="")&&(a.crossOrigin=this.options.crossOrigin===!0?"":this.options.crossOrigin),this.options.zIndex&&this._updateZIndex(),s){this._url=a.src;return}a.src=this._url,a.alt=this.options.alt},_animateZoom:function(s){var a=this._map.getZoomScale(s.zoom),h=this._map._latLngBoundsToNewLayerBounds(this._bounds,s.zoom,s.center).min;Ie(this._image,h,a)},_reset:function(){var s=this._image,a=new nt(this._map.latLngToLayerPoint(this._bounds.getNorthWest()),this._map.latLngToLayerPoint(this._bounds.getSouthEast())),h=a.getSize();le(s,a.min),s.style.width=h.x+"px",s.style.height=h.y+"px"},_updateOpacity:function(){kt(this._image,this.options.opacity)},_updateZIndex:function(){this._image&&this.options.zIndex!==void 0&&this.options.zIndex!==null&&(this._image.style.zIndex=this.options.zIndex)},_overlayOnError:function(){this.fire("error");var s=this.options.errorOverlayUrl;s&&this._url!==s&&(this._url=s,this._image.src=s)},getCenter:function(){return this._bounds.getCenter()}}),Nv=function(s,a,h){return new vc(s,a,h)},cm=vc.extend({options:{autoplay:!0,loop:!0,keepAspectRatio:!0,muted:!1,playsInline:!0},_initImage:function(){var s=this._url.tagName==="VIDEO",a=this._image=s?this._url:q("video");if(pt(a,"leaflet-image-layer"),this._zoomAnimated&&pt(a,"leaflet-zoom-animated"),this.options.className&&pt(a,this.options.className),a.onselectstart=d,a.onmousemove=d,a.onloadeddata=r(this.fire,this,"load"),s){for(var h=a.getElementsByTagName("source"),p=[],S=0;S<h.length;S++)p.push(h[S].src);this._url=h.length>0?p:[a.src];return}y(this._url)||(this._url=[this._url]),!this.options.keepAspectRatio&&Object.prototype.hasOwnProperty.call(a.style,"objectFit")&&(a.style.objectFit="fill"),a.autoplay=!!this.options.autoplay,a.loop=!!this.options.loop,a.muted=!!this.options.muted,a.playsInline=!!this.options.playsInline;for(var I=0;I<this._url.length;I++){var B=q("source");B.src=this._url[I],a.appendChild(B)}}});function Dv(s,a,h){return new cm(s,a,h)}var hm=vc.extend({_initImage:function(){var s=this._image=this._url;pt(s,"leaflet-image-layer"),this._zoomAnimated&&pt(s,"leaflet-zoom-animated"),this.options.className&&pt(s,this.options.className),s.onselectstart=d,s.onmousemove=d}});function Uv(s,a,h){return new hm(s,a,h)}var Ii=_i.extend({options:{interactive:!1,offset:[0,0],className:"",pane:void 0,content:""},initialize:function(s,a){s&&(s instanceof Bt||y(s))?(this._latlng=et(s),_(this,a)):(_(this,s),this._source=a),this.options.content&&(this._content=this.options.content)},openOn:function(s){return s=arguments.length?s:this._source._map,s.hasLayer(this)||s.addLayer(this),this},close:function(){return this._map&&this._map.removeLayer(this),this},toggle:function(s){return this._map?this.close():(arguments.length?this._source=s:s=this._source,this._prepareOpen(),this.openOn(s._map)),this},onAdd:function(s){this._zoomAnimated=s._zoomAnimated,this._container||this._initLayout(),s._fadeAnimated&&kt(this._container,0),clearTimeout(this._removeTimeout),this.getPane().appendChild(this._container),this.update(),s._fadeAnimated&&kt(this._container,1),this.bringToFront(),this.options.interactive&&(pt(this._container,"leaflet-interactive"),this.addInteractiveTarget(this._container))},onRemove:function(s){s._fadeAnimated?(kt(this._container,0),this._removeTimeout=setTimeout(r(X,void 0,this._container),200)):X(this._container),this.options.interactive&&(Ot(this._container,"leaflet-interactive"),this.removeInteractiveTarget(this._container))},getLatLng:function(){return this._latlng},setLatLng:function(s){return this._latlng=et(s),this._map&&(this._updatePosition(),this._adjustPan()),this},getContent:function(){return this._content},setContent:function(s){return this._content=s,this.update(),this},getElement:function(){return this._container},update:function(){this._map&&(this._container.style.visibility="hidden",this._updateContent(),this._updateLayout(),this._updatePosition(),this._container.style.visibility="",this._adjustPan())},getEvents:function(){var s={zoom:this._updatePosition,viewreset:this._updatePosition};return this._zoomAnimated&&(s.zoomanim=this._animateZoom),s},isOpen:function(){return!!this._map&&this._map.hasLayer(this)},bringToFront:function(){return this._map&&wt(this._container),this},bringToBack:function(){return this._map&&Vt(this._container),this},_prepareOpen:function(s){var a=this._source;if(!a._map)return!1;if(a instanceof as){a=null;var h=this._source._layers;for(var p in h)if(h[p]._map){a=h[p];break}if(!a)return!1;this._source=a}if(!s)if(a.getCenter)s=a.getCenter();else if(a.getLatLng)s=a.getLatLng();else if(a.getBounds)s=a.getBounds().getCenter();else throw new Error("Unable to get source layer LatLng.");return this.setLatLng(s),this._map&&this.update(),!0},_updateContent:function(){if(this._content){var s=this._contentNode,a=typeof this._content=="function"?this._content(this._source||this):this._content;if(typeof a=="string")s.innerHTML=a;else{for(;s.hasChildNodes();)s.removeChild(s.firstChild);s.appendChild(a)}this.fire("contentupdate")}},_updatePosition:function(){if(this._map){var s=this._map.latLngToLayerPoint(this._latlng),a=J(this.options.offset),h=this._getAnchor();this._zoomAnimated?le(this._container,s.add(h)):a=a.add(s).add(h);var p=this._containerBottom=-a.y,S=this._containerLeft=-Math.round(this._containerWidth/2)+a.x;this._container.style.bottom=p+"px",this._container.style.left=S+"px"}},_getAnchor:function(){return[0,0]}});Le.include({_initOverlay:function(s,a,h,p){var S=a;return S instanceof s||(S=new s(p).setContent(a)),h&&S.setLatLng(h),S}}),_i.include({_initOverlay:function(s,a,h,p){var S=h;return S instanceof s?(_(S,p),S._source=this):(S=a&&!p?a:new s(p,this),S.setContent(h)),S}});var xc=Ii.extend({options:{pane:"popupPane",offset:[0,7],maxWidth:300,minWidth:50,maxHeight:null,autoPan:!0,autoPanPaddingTopLeft:null,autoPanPaddingBottomRight:null,autoPanPadding:[5,5],keepInView:!1,closeButton:!0,autoClose:!0,closeOnEscapeKey:!0,className:""},openOn:function(s){return s=arguments.length?s:this._source._map,!s.hasLayer(this)&&s._popup&&s._popup.options.autoClose&&s.removeLayer(s._popup),s._popup=this,Ii.prototype.openOn.call(this,s)},onAdd:function(s){Ii.prototype.onAdd.call(this,s),s.fire("popupopen",{popup:this}),this._source&&(this._source.fire("popupopen",{popup:this},!0),this._source instanceof Us||this._source.on("preclick",pr))},onRemove:function(s){Ii.prototype.onRemove.call(this,s),s.fire("popupclose",{popup:this}),this._source&&(this._source.fire("popupclose",{popup:this},!0),this._source instanceof Us||this._source.off("preclick",pr))},getEvents:function(){var s=Ii.prototype.getEvents.call(this);return(this.options.closeOnClick!==void 0?this.options.closeOnClick:this._map.options.closePopupOnClick)&&(s.preclick=this.close),this.options.keepInView&&(s.moveend=this._adjustPan),s},_initLayout:function(){var s="leaflet-popup",a=this._container=q("div",s+" "+(this.options.className||"")+" leaflet-zoom-animated"),h=this._wrapper=q("div",s+"-content-wrapper",a);if(this._contentNode=q("div",s+"-content",h),fa(a),gd(this._contentNode),te(a,"contextmenu",pr),this._tipContainer=q("div",s+"-tip-container",a),this._tip=q("div",s+"-tip",this._tipContainer),this.options.closeButton){var p=this._closeButton=q("a",s+"-close-button",a);p.setAttribute("role","button"),p.setAttribute("aria-label","Close popup"),p.href="#close",p.innerHTML='<span aria-hidden="true">&#215;</span>',te(p,"click",function(S){yn(S),this.close()},this)}},_updateLayout:function(){var s=this._contentNode,a=s.style;a.width="",a.whiteSpace="nowrap";var h=s.offsetWidth;h=Math.min(h,this.options.maxWidth),h=Math.max(h,this.options.minWidth),a.width=h+1+"px",a.whiteSpace="",a.height="";var p=s.offsetHeight,S=this.options.maxHeight,I="leaflet-popup-scrolled";S&&p>S?(a.height=S+"px",pt(s,I)):Ot(s,I),this._containerWidth=this._container.offsetWidth},_animateZoom:function(s){var a=this._map._latLngToNewLayerPoint(this._latlng,s.zoom,s.center),h=this._getAnchor();le(this._container,a.add(h))},_adjustPan:function(){if(this.options.autoPan){if(this._map._panAnim&&this._map._panAnim.stop(),this._autopanning){this._autopanning=!1;return}var s=this._map,a=parseInt(k(this._container,"marginBottom"),10)||0,h=this._container.offsetHeight+a,p=this._containerWidth,S=new Y(this._containerLeft,-h-this._containerBottom);S._add(qe(this._container));var I=s.layerPointToContainerPoint(S),B=J(this.options.autoPanPadding),tt=J(this.options.autoPanPaddingTopLeft||B),rt=J(this.options.autoPanPaddingBottomRight||B),vt=s.getSize(),Ht=0,oe=0;I.x+p+rt.x>vt.x&&(Ht=I.x+p-vt.x+rt.x),I.x-Ht-tt.x<0&&(Ht=I.x-tt.x),I.y+h+rt.y>vt.y&&(oe=I.y+h-vt.y+rt.y),I.y-oe-tt.y<0&&(oe=I.y-tt.y),(Ht||oe)&&(this.options.keepInView&&(this._autopanning=!0),s.fire("autopanstart").panBy([Ht,oe]))}},_getAnchor:function(){return J(this._source&&this._source._getPopupAnchor?this._source._getPopupAnchor():[0,0])}}),Ov=function(s,a){return new xc(s,a)};Le.mergeOptions({closePopupOnClick:!0}),Le.include({openPopup:function(s,a,h){return this._initOverlay(xc,s,a,h).openOn(this),this},closePopup:function(s){return s=arguments.length?s:this._popup,s&&s.close(),this}}),_i.include({bindPopup:function(s,a){return this._popup=this._initOverlay(xc,this._popup,s,a),this._popupHandlersAdded||(this.on({click:this._openPopup,keypress:this._onKeyPress,remove:this.closePopup,move:this._movePopup}),this._popupHandlersAdded=!0),this},unbindPopup:function(){return this._popup&&(this.off({click:this._openPopup,keypress:this._onKeyPress,remove:this.closePopup,move:this._movePopup}),this._popupHandlersAdded=!1,this._popup=null),this},openPopup:function(s){return this._popup&&(this instanceof as||(this._popup._source=this),this._popup._prepareOpen(s||this._latlng)&&this._popup.openOn(this._map)),this},closePopup:function(){return this._popup&&this._popup.close(),this},togglePopup:function(){return this._popup&&this._popup.toggle(this),this},isPopupOpen:function(){return this._popup?this._popup.isOpen():!1},setPopupContent:function(s){return this._popup&&this._popup.setContent(s),this},getPopup:function(){return this._popup},_openPopup:function(s){if(!(!this._popup||!this._map)){mr(s);var a=s.layer||s.target;if(this._popup._source===a&&!(a instanceof Us)){this._map.hasLayer(this._popup)?this.closePopup():this.openPopup(s.latlng);return}this._popup._source=a,this.openPopup(s.latlng)}},_movePopup:function(s){this._popup.setLatLng(s.latlng)},_onKeyPress:function(s){s.originalEvent.keyCode===13&&this._openPopup(s)}});var yc=Ii.extend({options:{pane:"tooltipPane",offset:[0,0],direction:"auto",permanent:!1,sticky:!1,opacity:.9},onAdd:function(s){Ii.prototype.onAdd.call(this,s),this.setOpacity(this.options.opacity),s.fire("tooltipopen",{tooltip:this}),this._source&&(this.addEventParent(this._source),this._source.fire("tooltipopen",{tooltip:this},!0))},onRemove:function(s){Ii.prototype.onRemove.call(this,s),s.fire("tooltipclose",{tooltip:this}),this._source&&(this.removeEventParent(this._source),this._source.fire("tooltipclose",{tooltip:this},!0))},getEvents:function(){var s=Ii.prototype.getEvents.call(this);return this.options.permanent||(s.preclick=this.close),s},_initLayout:function(){var s="leaflet-tooltip",a=s+" "+(this.options.className||"")+" leaflet-zoom-"+(this._zoomAnimated?"animated":"hide");this._contentNode=this._container=q("div",a),this._container.setAttribute("role","tooltip"),this._container.setAttribute("id","leaflet-tooltip-"+l(this))},_updateLayout:function(){},_adjustPan:function(){},_setPosition:function(s){var a,h,p=this._map,S=this._container,I=p.latLngToContainerPoint(p.getCenter()),B=p.layerPointToContainerPoint(s),tt=this.options.direction,rt=S.offsetWidth,vt=S.offsetHeight,Ht=J(this.options.offset),oe=this._getAnchor();tt==="top"?(a=rt/2,h=vt):tt==="bottom"?(a=rt/2,h=0):tt==="center"?(a=rt/2,h=vt/2):tt==="right"?(a=0,h=vt/2):tt==="left"?(a=rt,h=vt/2):B.x<I.x?(tt="right",a=0,h=vt/2):(tt="left",a=rt+(Ht.x+oe.x)*2,h=vt/2),s=s.subtract(J(a,h,!0)).add(Ht).add(oe),Ot(S,"leaflet-tooltip-right"),Ot(S,"leaflet-tooltip-left"),Ot(S,"leaflet-tooltip-top"),Ot(S,"leaflet-tooltip-bottom"),pt(S,"leaflet-tooltip-"+tt),le(S,s)},_updatePosition:function(){var s=this._map.latLngToLayerPoint(this._latlng);this._setPosition(s)},setOpacity:function(s){this.options.opacity=s,this._container&&kt(this._container,s)},_animateZoom:function(s){var a=this._map._latLngToNewLayerPoint(this._latlng,s.zoom,s.center);this._setPosition(a)},_getAnchor:function(){return J(this._source&&this._source._getTooltipAnchor&&!this.options.sticky?this._source._getTooltipAnchor():[0,0])}}),Fv=function(s,a){return new yc(s,a)};Le.include({openTooltip:function(s,a,h){return this._initOverlay(yc,s,a,h).openOn(this),this},closeTooltip:function(s){return s.close(),this}}),_i.include({bindTooltip:function(s,a){return this._tooltip&&this.isTooltipOpen()&&this.unbindTooltip(),this._tooltip=this._initOverlay(yc,this._tooltip,s,a),this._initTooltipInteractions(),this._tooltip.options.permanent&&this._map&&this._map.hasLayer(this)&&this.openTooltip(),this},unbindTooltip:function(){return this._tooltip&&(this._initTooltipInteractions(!0),this.closeTooltip(),this._tooltip=null),this},_initTooltipInteractions:function(s){if(!(!s&&this._tooltipHandlersAdded)){var a=s?"off":"on",h={remove:this.closeTooltip,move:this._moveTooltip};this._tooltip.options.permanent?h.add=this._openTooltip:(h.mouseover=this._openTooltip,h.mouseout=this.closeTooltip,h.click=this._openTooltip,this._map?this._addFocusListeners():h.add=this._addFocusListeners),this._tooltip.options.sticky&&(h.mousemove=this._moveTooltip),this[a](h),this._tooltipHandlersAdded=!s}},openTooltip:function(s){return this._tooltip&&(this instanceof as||(this._tooltip._source=this),this._tooltip._prepareOpen(s)&&(this._tooltip.openOn(this._map),this.getElement?this._setAriaDescribedByOnLayer(this):this.eachLayer&&this.eachLayer(this._setAriaDescribedByOnLayer,this))),this},closeTooltip:function(){if(this._tooltip)return this._tooltip.close()},toggleTooltip:function(){return this._tooltip&&this._tooltip.toggle(this),this},isTooltipOpen:function(){return this._tooltip.isOpen()},setTooltipContent:function(s){return this._tooltip&&this._tooltip.setContent(s),this},getTooltip:function(){return this._tooltip},_addFocusListeners:function(){this.getElement?this._addFocusListenersOnLayer(this):this.eachLayer&&this.eachLayer(this._addFocusListenersOnLayer,this)},_addFocusListenersOnLayer:function(s){var a=typeof s.getElement=="function"&&s.getElement();a&&(te(a,"focus",function(){this._tooltip._source=s,this.openTooltip()},this),te(a,"blur",this.closeTooltip,this))},_setAriaDescribedByOnLayer:function(s){var a=typeof s.getElement=="function"&&s.getElement();a&&a.setAttribute("aria-describedby",this._tooltip._container.id)},_openTooltip:function(s){if(!(!this._tooltip||!this._map)){if(this._map.dragging&&this._map.dragging.moving()&&!this._openOnceFlag){this._openOnceFlag=!0;var a=this;this._map.once("moveend",function(){a._openOnceFlag=!1,a._openTooltip(s)});return}this._tooltip._source=s.layer||s.target,this.openTooltip(this._tooltip.options.sticky?s.latlng:void 0)}},_moveTooltip:function(s){var a=s.latlng,h,p;this._tooltip.options.sticky&&s.originalEvent&&(h=this._map.mouseEventToContainerPoint(s.originalEvent),p=this._map.containerPointToLayerPoint(h),a=this._map.layerPointToLatLng(p)),this._tooltip.setLatLng(a)}});var um=Yr.extend({options:{iconSize:[12,12],html:!1,bgPos:null,className:"leaflet-div-icon"},createIcon:function(s){var a=s&&s.tagName==="DIV"?s:document.createElement("div"),h=this.options;if(h.html instanceof Element?(Q(a),a.appendChild(h.html)):a.innerHTML=h.html!==!1?h.html:"",h.bgPos){var p=J(h.bgPos);a.style.backgroundPosition=-p.x+"px "+-p.y+"px"}return this._setIconStyles(a,"icon"),a},createShadow:function(){return null}});function Bv(s){return new um(s)}Yr.Default=ga;var _a=_i.extend({options:{tileSize:256,opacity:1,updateWhenIdle:at.mobile,updateWhenZooming:!0,updateInterval:200,zIndex:1,bounds:null,minZoom:0,maxZoom:void 0,maxNativeZoom:void 0,minNativeZoom:void 0,noWrap:!1,pane:"tilePane",className:"",keepBuffer:2},initialize:function(s){_(this,s)},onAdd:function(){this._initContainer(),this._levels={},this._tiles={},this._resetView()},beforeAdd:function(s){s._addZoomLimit(this)},onRemove:function(s){this._removeAllTiles(),X(this._container),s._removeZoomLimit(this),this._container=null,this._tileZoom=void 0},bringToFront:function(){return this._map&&(wt(this._container),this._setAutoZIndex(Math.max)),this},bringToBack:function(){return this._map&&(Vt(this._container),this._setAutoZIndex(Math.min)),this},getContainer:function(){return this._container},setOpacity:function(s){return this.options.opacity=s,this._updateOpacity(),this},setZIndex:function(s){return this.options.zIndex=s,this._updateZIndex(),this},isLoading:function(){return this._loading},redraw:function(){if(this._map){this._removeAllTiles();var s=this._clampZoom(this._map.getZoom());s!==this._tileZoom&&(this._tileZoom=s,this._updateLevels()),this._update()}return this},getEvents:function(){var s={viewprereset:this._invalidateAll,viewreset:this._resetView,zoom:this._resetView,moveend:this._onMoveEnd};return this.options.updateWhenIdle||(this._onMove||(this._onMove=c(this._onMoveEnd,this.options.updateInterval,this)),s.move=this._onMove),this._zoomAnimated&&(s.zoomanim=this._animateZoom),s},createTile:function(){return document.createElement("div")},getTileSize:function(){var s=this.options.tileSize;return s instanceof Y?s:new Y(s,s)},_updateZIndex:function(){this._container&&this.options.zIndex!==void 0&&this.options.zIndex!==null&&(this._container.style.zIndex=this.options.zIndex)},_setAutoZIndex:function(s){for(var a=this.getPane().children,h=-s(-1/0,1/0),p=0,S=a.length,I;p<S;p++)I=a[p].style.zIndex,a[p]!==this._container&&I&&(h=s(h,+I));isFinite(h)&&(this.options.zIndex=h+s(-1,1),this._updateZIndex())},_updateOpacity:function(){if(this._map&&!at.ielt9){kt(this._container,this.options.opacity);var s=+new Date,a=!1,h=!1;for(var p in this._tiles){var S=this._tiles[p];if(!(!S.current||!S.loaded)){var I=Math.min(1,(s-S.loaded)/200);kt(S.el,I),I<1?a=!0:(S.active?h=!0:this._onOpaqueTile(S),S.active=!0)}}h&&!this._noPrune&&this._pruneTiles(),a&&(D(this._fadeFrame),this._fadeFrame=O(this._updateOpacity,this))}},_onOpaqueTile:d,_initContainer:function(){this._container||(this._container=q("div","leaflet-layer "+(this.options.className||"")),this._updateZIndex(),this.options.opacity<1&&this._updateOpacity(),this.getPane().appendChild(this._container))},_updateLevels:function(){var s=this._tileZoom,a=this.options.maxZoom;if(s!==void 0){for(var h in this._levels)h=Number(h),this._levels[h].el.children.length||h===s?(this._levels[h].el.style.zIndex=a-Math.abs(s-h),this._onUpdateLevel(h)):(X(this._levels[h].el),this._removeTilesAtZoom(h),this._onRemoveLevel(h),delete this._levels[h]);var p=this._levels[s],S=this._map;return p||(p=this._levels[s]={},p.el=q("div","leaflet-tile-container leaflet-zoom-animated",this._container),p.el.style.zIndex=a,p.origin=S.project(S.unproject(S.getPixelOrigin()),s).round(),p.zoom=s,this._setZoomTransform(p,S.getCenter(),S.getZoom()),d(p.el.offsetWidth),this._onCreateLevel(p)),this._level=p,p}},_onUpdateLevel:d,_onRemoveLevel:d,_onCreateLevel:d,_pruneTiles:function(){if(this._map){var s,a,h=this._map.getZoom();if(h>this.options.maxZoom||h<this.options.minZoom){this._removeAllTiles();return}for(s in this._tiles)a=this._tiles[s],a.retain=a.current;for(s in this._tiles)if(a=this._tiles[s],a.current&&!a.active){var p=a.coords;this._retainParent(p.x,p.y,p.z,p.z-5)||this._retainChildren(p.x,p.y,p.z,p.z+2)}for(s in this._tiles)this._tiles[s].retain||this._removeTile(s)}},_removeTilesAtZoom:function(s){for(var a in this._tiles)this._tiles[a].coords.z===s&&this._removeTile(a)},_removeAllTiles:function(){for(var s in this._tiles)this._removeTile(s)},_invalidateAll:function(){for(var s in this._levels)X(this._levels[s].el),this._onRemoveLevel(Number(s)),delete this._levels[s];this._removeAllTiles(),this._tileZoom=void 0},_retainParent:function(s,a,h,p){var S=Math.floor(s/2),I=Math.floor(a/2),B=h-1,tt=new Y(+S,+I);tt.z=+B;var rt=this._tileCoordsToKey(tt),vt=this._tiles[rt];return vt&&vt.active?(vt.retain=!0,!0):(vt&&vt.loaded&&(vt.retain=!0),B>p?this._retainParent(S,I,B,p):!1)},_retainChildren:function(s,a,h,p){for(var S=2*s;S<2*s+2;S++)for(var I=2*a;I<2*a+2;I++){var B=new Y(S,I);B.z=h+1;var tt=this._tileCoordsToKey(B),rt=this._tiles[tt];if(rt&&rt.active){rt.retain=!0;continue}else rt&&rt.loaded&&(rt.retain=!0);h+1<p&&this._retainChildren(S,I,h+1,p)}},_resetView:function(s){var a=s&&(s.pinch||s.flyTo);this._setView(this._map.getCenter(),this._map.getZoom(),a,a)},_animateZoom:function(s){this._setView(s.center,s.zoom,!0,s.noUpdate)},_clampZoom:function(s){var a=this.options;return a.minNativeZoom!==void 0&&s<a.minNativeZoom?a.minNativeZoom:a.maxNativeZoom!==void 0&&a.maxNativeZoom<s?a.maxNativeZoom:s},_setView:function(s,a,h,p){var S=Math.round(a);this.options.maxZoom!==void 0&&S>this.options.maxZoom||this.options.minZoom!==void 0&&S<this.options.minZoom?S=void 0:S=this._clampZoom(S);var I=this.options.updateWhenZooming&&S!==this._tileZoom;(!p||I)&&(this._tileZoom=S,this._abortLoading&&this._abortLoading(),this._updateLevels(),this._resetGrid(),S!==void 0&&this._update(s),h||this._pruneTiles(),this._noPrune=!!h),this._setZoomTransforms(s,a)},_setZoomTransforms:function(s,a){for(var h in this._levels)this._setZoomTransform(this._levels[h],s,a)},_setZoomTransform:function(s,a,h){var p=this._map.getZoomScale(h,s.zoom),S=s.origin.multiplyBy(p).subtract(this._map._getNewPixelOrigin(a,h)).round();at.any3d?Ie(s.el,S,p):le(s.el,S)},_resetGrid:function(){var s=this._map,a=s.options.crs,h=this._tileSize=this.getTileSize(),p=this._tileZoom,S=this._map.getPixelWorldBounds(this._tileZoom);S&&(this._globalTileRange=this._pxBoundsToTileRange(S)),this._wrapX=a.wrapLng&&!this.options.noWrap&&[Math.floor(s.project([0,a.wrapLng[0]],p).x/h.x),Math.ceil(s.project([0,a.wrapLng[1]],p).x/h.y)],this._wrapY=a.wrapLat&&!this.options.noWrap&&[Math.floor(s.project([a.wrapLat[0],0],p).y/h.x),Math.ceil(s.project([a.wrapLat[1],0],p).y/h.y)]},_onMoveEnd:function(){!this._map||this._map._animatingZoom||this._update()},_getTiledPixelBounds:function(s){var a=this._map,h=a._animatingZoom?Math.max(a._animateToZoom,a.getZoom()):a.getZoom(),p=a.getZoomScale(h,this._tileZoom),S=a.project(s,this._tileZoom).floor(),I=a.getSize().divideBy(p*2);return new nt(S.subtract(I),S.add(I))},_update:function(s){var a=this._map;if(a){var h=this._clampZoom(a.getZoom());if(s===void 0&&(s=a.getCenter()),this._tileZoom!==void 0){var p=this._getTiledPixelBounds(s),S=this._pxBoundsToTileRange(p),I=S.getCenter(),B=[],tt=this.options.keepBuffer,rt=new nt(S.getBottomLeft().subtract([tt,-tt]),S.getTopRight().add([tt,-tt]));if(!(isFinite(S.min.x)&&isFinite(S.min.y)&&isFinite(S.max.x)&&isFinite(S.max.y)))throw new Error("Attempted to load an infinite number of tiles");for(var vt in this._tiles){var Ht=this._tiles[vt].coords;(Ht.z!==this._tileZoom||!rt.contains(new Y(Ht.x,Ht.y)))&&(this._tiles[vt].current=!1)}if(Math.abs(h-this._tileZoom)>1){this._setView(s,h);return}for(var oe=S.min.y;oe<=S.max.y;oe++)for(var be=S.min.x;be<=S.max.x;be++){var Nn=new Y(be,oe);if(Nn.z=this._tileZoom,!!this._isValidTile(Nn)){var vn=this._tiles[this._tileCoordsToKey(Nn)];vn?vn.current=!0:B.push(Nn)}}if(B.sort(function(Hn,jr){return Hn.distanceTo(I)-jr.distanceTo(I)}),B.length!==0){this._loading||(this._loading=!0,this.fire("loading"));var hi=document.createDocumentFragment();for(be=0;be<B.length;be++)this._addTile(B[be],hi);this._level.el.appendChild(hi)}}}},_isValidTile:function(s){var a=this._map.options.crs;if(!a.infinite){var h=this._globalTileRange;if(!a.wrapLng&&(s.x<h.min.x||s.x>h.max.x)||!a.wrapLat&&(s.y<h.min.y||s.y>h.max.y))return!1}if(!this.options.bounds)return!0;var p=this._tileCoordsToBounds(s);return bt(this.options.bounds).overlaps(p)},_keyToBounds:function(s){return this._tileCoordsToBounds(this._keyToTileCoords(s))},_tileCoordsToNwSe:function(s){var a=this._map,h=this.getTileSize(),p=s.scaleBy(h),S=p.add(h),I=a.unproject(p,s.z),B=a.unproject(S,s.z);return[I,B]},_tileCoordsToBounds:function(s){var a=this._tileCoordsToNwSe(s),h=new xt(a[0],a[1]);return this.options.noWrap||(h=this._map.wrapLatLngBounds(h)),h},_tileCoordsToKey:function(s){return s.x+":"+s.y+":"+s.z},_keyToTileCoords:function(s){var a=s.split(":"),h=new Y(+a[0],+a[1]);return h.z=+a[2],h},_removeTile:function(s){var a=this._tiles[s];a&&(X(a.el),delete this._tiles[s],this.fire("tileunload",{tile:a.el,coords:this._keyToTileCoords(s)}))},_initTile:function(s){pt(s,"leaflet-tile");var a=this.getTileSize();s.style.width=a.x+"px",s.style.height=a.y+"px",s.onselectstart=d,s.onmousemove=d,at.ielt9&&this.options.opacity<1&&kt(s,this.options.opacity)},_addTile:function(s,a){var h=this._getTilePos(s),p=this._tileCoordsToKey(s),S=this.createTile(this._wrapCoords(s),r(this._tileReady,this,s));this._initTile(S),this.createTile.length<2&&O(r(this._tileReady,this,s,null,S)),le(S,h),this._tiles[p]={el:S,coords:s,current:!0},a.appendChild(S),this.fire("tileloadstart",{tile:S,coords:s})},_tileReady:function(s,a,h){a&&this.fire("tileerror",{error:a,tile:h,coords:s});var p=this._tileCoordsToKey(s);h=this._tiles[p],h&&(h.loaded=+new Date,this._map._fadeAnimated?(kt(h.el,0),D(this._fadeFrame),this._fadeFrame=O(this._updateOpacity,this)):(h.active=!0,this._pruneTiles()),a||(pt(h.el,"leaflet-tile-loaded"),this.fire("tileload",{tile:h.el,coords:s})),this._noTilesToLoad()&&(this._loading=!1,this.fire("load"),at.ielt9||!this._map._fadeAnimated?O(this._pruneTiles,this):setTimeout(r(this._pruneTiles,this),250)))},_getTilePos:function(s){return s.scaleBy(this.getTileSize()).subtract(this._level.origin)},_wrapCoords:function(s){var a=new Y(this._wrapX?u(s.x,this._wrapX):s.x,this._wrapY?u(s.y,this._wrapY):s.y);return a.z=s.z,a},_pxBoundsToTileRange:function(s){var a=this.getTileSize();return new nt(s.min.unscaleBy(a).floor(),s.max.unscaleBy(a).ceil().subtract([1,1]))},_noTilesToLoad:function(){for(var s in this._tiles)if(!this._tiles[s].loaded)return!1;return!0}});function zv(s){return new _a(s)}var Kr=_a.extend({options:{minZoom:0,maxZoom:18,subdomains:"abc",errorTileUrl:"",zoomOffset:0,tms:!1,zoomReverse:!1,detectRetina:!1,crossOrigin:!1,referrerPolicy:!1},initialize:function(s,a){this._url=s,a=_(this,a),a.detectRetina&&at.retina&&a.maxZoom>0?(a.tileSize=Math.floor(a.tileSize/2),a.zoomReverse?(a.zoomOffset--,a.minZoom=Math.min(a.maxZoom,a.minZoom+1)):(a.zoomOffset++,a.maxZoom=Math.max(a.minZoom,a.maxZoom-1)),a.minZoom=Math.max(0,a.minZoom)):a.zoomReverse?a.minZoom=Math.min(a.maxZoom,a.minZoom):a.maxZoom=Math.max(a.minZoom,a.maxZoom),typeof a.subdomains=="string"&&(a.subdomains=a.subdomains.split("")),this.on("tileunload",this._onTileRemove)},setUrl:function(s,a){return this._url===s&&a===void 0&&(a=!0),this._url=s,a||this.redraw(),this},createTile:function(s,a){var h=document.createElement("img");return te(h,"load",r(this._tileOnLoad,this,a,h)),te(h,"error",r(this._tileOnError,this,a,h)),(this.options.crossOrigin||this.options.crossOrigin==="")&&(h.crossOrigin=this.options.crossOrigin===!0?"":this.options.crossOrigin),typeof this.options.referrerPolicy=="string"&&(h.referrerPolicy=this.options.referrerPolicy),h.alt="",h.src=this.getTileUrl(s),h},getTileUrl:function(s){var a={r:at.retina?"@2x":"",s:this._getSubdomain(s),x:s.x,y:s.y,z:this._getZoomForUrl()};if(this._map&&!this._map.options.crs.infinite){var h=this._globalTileRange.max.y-s.y;this.options.tms&&(a.y=h),a["-y"]=h}return v(this._url,e(a,this.options))},_tileOnLoad:function(s,a){at.ielt9?setTimeout(r(s,this,null,a),0):s(null,a)},_tileOnError:function(s,a,h){var p=this.options.errorTileUrl;p&&a.getAttribute("src")!==p&&(a.src=p),s(h,a)},_onTileRemove:function(s){s.tile.onload=null},_getZoomForUrl:function(){var s=this._tileZoom,a=this.options.maxZoom,h=this.options.zoomReverse,p=this.options.zoomOffset;return h&&(s=a-s),s+p},_getSubdomain:function(s){var a=Math.abs(s.x+s.y)%this.options.subdomains.length;return this.options.subdomains[a]},_abortLoading:function(){var s,a;for(s in this._tiles)if(this._tiles[s].coords.z!==this._tileZoom&&(a=this._tiles[s].el,a.onload=d,a.onerror=d,!a.complete)){a.src=E;var h=this._tiles[s].coords;X(a),delete this._tiles[s],this.fire("tileabort",{tile:a,coords:h})}},_removeTile:function(s){var a=this._tiles[s];if(a)return a.el.setAttribute("src",E),_a.prototype._removeTile.call(this,s)},_tileReady:function(s,a,h){if(!(!this._map||h&&h.getAttribute("src")===E))return _a.prototype._tileReady.call(this,s,a,h)}});function dm(s,a){return new Kr(s,a)}var fm=Kr.extend({defaultWmsParams:{service:"WMS",request:"GetMap",layers:"",styles:"",format:"image/jpeg",transparent:!1,version:"1.1.1"},options:{crs:null,uppercase:!1},initialize:function(s,a){this._url=s;var h=e({},this.defaultWmsParams);for(var p in a)p in this.options||(h[p]=a[p]);a=_(this,a);var S=a.detectRetina&&at.retina?2:1,I=this.getTileSize();h.width=I.x*S,h.height=I.y*S,this.wmsParams=h},onAdd:function(s){this._crs=this.options.crs||s.options.crs,this._wmsVersion=parseFloat(this.wmsParams.version);var a=this._wmsVersion>=1.3?"crs":"srs";this.wmsParams[a]=this._crs.code,Kr.prototype.onAdd.call(this,s)},getTileUrl:function(s){var a=this._tileCoordsToNwSe(s),h=this._crs,p=ht(h.project(a[0]),h.project(a[1])),S=p.min,I=p.max,B=(this._wmsVersion>=1.3&&this._crs===rm?[S.y,S.x,I.y,I.x]:[S.x,S.y,I.x,I.y]).join(","),tt=Kr.prototype.getTileUrl.call(this,s);return tt+M(this.wmsParams,tt,this.options.uppercase)+(this.options.uppercase?"&BBOX=":"&bbox=")+B},setParams:function(s,a){return e(this.wmsParams,s),a||this.redraw(),this}});function kv(s,a){return new fm(s,a)}Kr.WMS=fm,dm.wms=kv;var hs=_i.extend({options:{padding:.1},initialize:function(s){_(this,s),l(this),this._layers=this._layers||{}},onAdd:function(){this._container||(this._initContainer(),pt(this._container,"leaflet-zoom-animated")),this.getPane().appendChild(this._container),this._update(),this.on("update",this._updatePaths,this)},onRemove:function(){this.off("update",this._updatePaths,this),this._destroyContainer()},getEvents:function(){var s={viewreset:this._reset,zoom:this._onZoom,moveend:this._update,zoomend:this._onZoomEnd};return this._zoomAnimated&&(s.zoomanim=this._onAnimZoom),s},_onAnimZoom:function(s){this._updateTransform(s.center,s.zoom)},_onZoom:function(){this._updateTransform(this._map.getCenter(),this._map.getZoom())},_updateTransform:function(s,a){var h=this._map.getZoomScale(a,this._zoom),p=this._map.getSize().multiplyBy(.5+this.options.padding),S=this._map.project(this._center,a),I=p.multiplyBy(-h).add(S).subtract(this._map._getNewPixelOrigin(s,a));at.any3d?Ie(this._container,I,h):le(this._container,I)},_reset:function(){this._update(),this._updateTransform(this._center,this._zoom);for(var s in this._layers)this._layers[s]._reset()},_onZoomEnd:function(){for(var s in this._layers)this._layers[s]._project()},_updatePaths:function(){for(var s in this._layers)this._layers[s]._update()},_update:function(){var s=this.options.padding,a=this._map.getSize(),h=this._map.containerPointToLayerPoint(a.multiplyBy(-s)).round();this._bounds=new nt(h,h.add(a.multiplyBy(1+s*2)).round()),this._center=this._map.getCenter(),this._zoom=this._map.getZoom()}}),pm=hs.extend({options:{tolerance:0},getEvents:function(){var s=hs.prototype.getEvents.call(this);return s.viewprereset=this._onViewPreReset,s},_onViewPreReset:function(){this._postponeUpdatePaths=!0},onAdd:function(){hs.prototype.onAdd.call(this),this._draw()},_initContainer:function(){var s=this._container=document.createElement("canvas");te(s,"mousemove",this._onMouseMove,this),te(s,"click dblclick mousedown mouseup contextmenu",this._onClick,this),te(s,"mouseout",this._handleMouseOut,this),s._leaflet_disable_events=!0,this._ctx=s.getContext("2d")},_destroyContainer:function(){D(this._redrawRequest),delete this._ctx,X(this._container),Ge(this._container),delete this._container},_updatePaths:function(){if(!this._postponeUpdatePaths){var s;this._redrawBounds=null;for(var a in this._layers)s=this._layers[a],s._update();this._redraw()}},_update:function(){if(!(this._map._animatingZoom&&this._bounds)){hs.prototype._update.call(this);var s=this._bounds,a=this._container,h=s.getSize(),p=at.retina?2:1;le(a,s.min),a.width=p*h.x,a.height=p*h.y,a.style.width=h.x+"px",a.style.height=h.y+"px",at.retina&&this._ctx.scale(2,2),this._ctx.translate(-s.min.x,-s.min.y),this.fire("update")}},_reset:function(){hs.prototype._reset.call(this),this._postponeUpdatePaths&&(this._postponeUpdatePaths=!1,this._updatePaths())},_initPath:function(s){this._updateDashArray(s),this._layers[l(s)]=s;var a=s._order={layer:s,prev:this._drawLast,next:null};this._drawLast&&(this._drawLast.next=a),this._drawLast=a,this._drawFirst=this._drawFirst||this._drawLast},_addPath:function(s){this._requestRedraw(s)},_removePath:function(s){var a=s._order,h=a.next,p=a.prev;h?h.prev=p:this._drawLast=p,p?p.next=h:this._drawFirst=h,delete s._order,delete this._layers[l(s)],this._requestRedraw(s)},_updatePath:function(s){this._extendRedrawBounds(s),s._project(),s._update(),this._requestRedraw(s)},_updateStyle:function(s){this._updateDashArray(s),this._requestRedraw(s)},_updateDashArray:function(s){if(typeof s.options.dashArray=="string"){var a=s.options.dashArray.split(/[, ]+/),h=[],p,S;for(S=0;S<a.length;S++){if(p=Number(a[S]),isNaN(p))return;h.push(p)}s.options._dashArray=h}else s.options._dashArray=s.options.dashArray},_requestRedraw:function(s){this._map&&(this._extendRedrawBounds(s),this._redrawRequest=this._redrawRequest||O(this._redraw,this))},_extendRedrawBounds:function(s){if(s._pxBounds){var a=(s.options.weight||0)+1;this._redrawBounds=this._redrawBounds||new nt,this._redrawBounds.extend(s._pxBounds.min.subtract([a,a])),this._redrawBounds.extend(s._pxBounds.max.add([a,a]))}},_redraw:function(){this._redrawRequest=null,this._redrawBounds&&(this._redrawBounds.min._floor(),this._redrawBounds.max._ceil()),this._clear(),this._draw(),this._redrawBounds=null},_clear:function(){var s=this._redrawBounds;if(s){var a=s.getSize();this._ctx.clearRect(s.min.x,s.min.y,a.x,a.y)}else this._ctx.save(),this._ctx.setTransform(1,0,0,1,0,0),this._ctx.clearRect(0,0,this._container.width,this._container.height),this._ctx.restore()},_draw:function(){var s,a=this._redrawBounds;if(this._ctx.save(),a){var h=a.getSize();this._ctx.beginPath(),this._ctx.rect(a.min.x,a.min.y,h.x,h.y),this._ctx.clip()}this._drawing=!0;for(var p=this._drawFirst;p;p=p.next)s=p.layer,(!a||s._pxBounds&&s._pxBounds.intersects(a))&&s._updatePath();this._drawing=!1,this._ctx.restore()},_updatePoly:function(s,a){if(this._drawing){var h,p,S,I,B=s._parts,tt=B.length,rt=this._ctx;if(tt){for(rt.beginPath(),h=0;h<tt;h++){for(p=0,S=B[h].length;p<S;p++)I=B[h][p],rt[p?"lineTo":"moveTo"](I.x,I.y);a&&rt.closePath()}this._fillStroke(rt,s)}}},_updateCircle:function(s){if(!(!this._drawing||s._empty())){var a=s._point,h=this._ctx,p=Math.max(Math.round(s._radius),1),S=(Math.max(Math.round(s._radiusY),1)||p)/p;S!==1&&(h.save(),h.scale(1,S)),h.beginPath(),h.arc(a.x,a.y/S,p,0,Math.PI*2,!1),S!==1&&h.restore(),this._fillStroke(h,s)}},_fillStroke:function(s,a){var h=a.options;h.fill&&(s.globalAlpha=h.fillOpacity,s.fillStyle=h.fillColor||h.color,s.fill(h.fillRule||"evenodd")),h.stroke&&h.weight!==0&&(s.setLineDash&&s.setLineDash(a.options&&a.options._dashArray||[]),s.globalAlpha=h.opacity,s.lineWidth=h.weight,s.strokeStyle=h.color,s.lineCap=h.lineCap,s.lineJoin=h.lineJoin,s.stroke())},_onClick:function(s){for(var a=this._map.mouseEventToLayerPoint(s),h,p,S=this._drawFirst;S;S=S.next)h=S.layer,h.options.interactive&&h._containsPoint(a)&&(!(s.type==="click"||s.type==="preclick")||!this._map._draggableMoved(h))&&(p=h);this._fireEvent(p?[p]:!1,s)},_onMouseMove:function(s){if(!(!this._map||this._map.dragging.moving()||this._map._animatingZoom)){var a=this._map.mouseEventToLayerPoint(s);this._handleMouseHover(s,a)}},_handleMouseOut:function(s){var a=this._hoveredLayer;a&&(Ot(this._container,"leaflet-interactive"),this._fireEvent([a],s,"mouseout"),this._hoveredLayer=null,this._mouseHoverThrottled=!1)},_handleMouseHover:function(s,a){if(!this._mouseHoverThrottled){for(var h,p,S=this._drawFirst;S;S=S.next)h=S.layer,h.options.interactive&&h._containsPoint(a)&&(p=h);p!==this._hoveredLayer&&(this._handleMouseOut(s),p&&(pt(this._container,"leaflet-interactive"),this._fireEvent([p],s,"mouseover"),this._hoveredLayer=p)),this._fireEvent(this._hoveredLayer?[this._hoveredLayer]:!1,s),this._mouseHoverThrottled=!0,setTimeout(r(function(){this._mouseHoverThrottled=!1},this),32)}},_fireEvent:function(s,a,h){this._map._fireDOMEvent(a,h||a.type,s)},_bringToFront:function(s){var a=s._order;if(a){var h=a.next,p=a.prev;if(h)h.prev=p;else return;p?p.next=h:h&&(this._drawFirst=h),a.prev=this._drawLast,this._drawLast.next=a,a.next=null,this._drawLast=a,this._requestRedraw(s)}},_bringToBack:function(s){var a=s._order;if(a){var h=a.next,p=a.prev;if(p)p.next=h;else return;h?h.prev=p:p&&(this._drawLast=p),a.prev=null,a.next=this._drawFirst,this._drawFirst.prev=a,this._drawFirst=a,this._requestRedraw(s)}}});function mm(s){return at.canvas?new pm(s):null}var va=(function(){try{return document.namespaces.add("lvml","urn:schemas-microsoft-com:vml"),function(s){return document.createElement("<lvml:"+s+' class="lvml">')}}catch{}return function(s){return document.createElement("<"+s+' xmlns="urn:schemas-microsoft.com:vml" class="lvml">')}})(),Gv={_initContainer:function(){this._container=q("div","leaflet-vml-container")},_update:function(){this._map._animatingZoom||(hs.prototype._update.call(this),this.fire("update"))},_initPath:function(s){var a=s._container=va("shape");pt(a,"leaflet-vml-shape "+(this.options.className||"")),a.coordsize="1 1",s._path=va("path"),a.appendChild(s._path),this._updateStyle(s),this._layers[l(s)]=s},_addPath:function(s){var a=s._container;this._container.appendChild(a),s.options.interactive&&s.addInteractiveTarget(a)},_removePath:function(s){var a=s._container;X(a),s.removeInteractiveTarget(a),delete this._layers[l(s)]},_updateStyle:function(s){var a=s._stroke,h=s._fill,p=s.options,S=s._container;S.stroked=!!p.stroke,S.filled=!!p.fill,p.stroke?(a||(a=s._stroke=va("stroke")),S.appendChild(a),a.weight=p.weight+"px",a.color=p.color,a.opacity=p.opacity,p.dashArray?a.dashStyle=y(p.dashArray)?p.dashArray.join(" "):p.dashArray.replace(/( *, *)/g," "):a.dashStyle="",a.endcap=p.lineCap.replace("butt","flat"),a.joinstyle=p.lineJoin):a&&(S.removeChild(a),s._stroke=null),p.fill?(h||(h=s._fill=va("fill")),S.appendChild(h),h.color=p.fillColor||p.color,h.opacity=p.fillOpacity):h&&(S.removeChild(h),s._fill=null)},_updateCircle:function(s){var a=s._point.round(),h=Math.round(s._radius),p=Math.round(s._radiusY||h);this._setPath(s,s._empty()?"M0 0":"AL "+a.x+","+a.y+" "+h+","+p+" 0,"+65535*360)},_setPath:function(s,a){s._path.v=a},_bringToFront:function(s){wt(s._container)},_bringToBack:function(s){Vt(s._container)}},Mc=at.vml?va:Te,xa=hs.extend({_initContainer:function(){this._container=Mc("svg"),this._container.setAttribute("pointer-events","none"),this._rootGroup=Mc("g"),this._container.appendChild(this._rootGroup)},_destroyContainer:function(){X(this._container),Ge(this._container),delete this._container,delete this._rootGroup,delete this._svgSize},_update:function(){if(!(this._map._animatingZoom&&this._bounds)){hs.prototype._update.call(this);var s=this._bounds,a=s.getSize(),h=this._container;(!this._svgSize||!this._svgSize.equals(a))&&(this._svgSize=a,h.setAttribute("width",a.x),h.setAttribute("height",a.y)),le(h,s.min),h.setAttribute("viewBox",[s.min.x,s.min.y,a.x,a.y].join(" ")),this.fire("update")}},_initPath:function(s){var a=s._path=Mc("path");s.options.className&&pt(a,s.options.className),s.options.interactive&&pt(a,"leaflet-interactive"),this._updateStyle(s),this._layers[l(s)]=s},_addPath:function(s){this._rootGroup||this._initContainer(),this._rootGroup.appendChild(s._path),s.addInteractiveTarget(s._path)},_removePath:function(s){X(s._path),s.removeInteractiveTarget(s._path),delete this._layers[l(s)]},_updatePath:function(s){s._project(),s._update()},_updateStyle:function(s){var a=s._path,h=s.options;a&&(h.stroke?(a.setAttribute("stroke",h.color),a.setAttribute("stroke-opacity",h.opacity),a.setAttribute("stroke-width",h.weight),a.setAttribute("stroke-linecap",h.lineCap),a.setAttribute("stroke-linejoin",h.lineJoin),h.dashArray?a.setAttribute("stroke-dasharray",h.dashArray):a.removeAttribute("stroke-dasharray"),h.dashOffset?a.setAttribute("stroke-dashoffset",h.dashOffset):a.removeAttribute("stroke-dashoffset")):a.setAttribute("stroke","none"),h.fill?(a.setAttribute("fill",h.fillColor||h.color),a.setAttribute("fill-opacity",h.fillOpacity),a.setAttribute("fill-rule",h.fillRule||"evenodd")):a.setAttribute("fill","none"))},_updatePoly:function(s,a){this._setPath(s,dt(s._parts,a))},_updateCircle:function(s){var a=s._point,h=Math.max(Math.round(s._radius),1),p=Math.max(Math.round(s._radiusY),1)||h,S="a"+h+","+p+" 0 1,0 ",I=s._empty()?"M0 0":"M"+(a.x-h)+","+a.y+S+h*2+",0 "+S+-h*2+",0 ";this._setPath(s,I)},_setPath:function(s,a){s._path.setAttribute("d",a)},_bringToFront:function(s){wt(s._path)},_bringToBack:function(s){Vt(s._path)}});at.vml&&xa.include(Gv);function gm(s){return at.svg||at.vml?new xa(s):null}Le.include({getRenderer:function(s){var a=s.options.renderer||this._getPaneRenderer(s.options.pane)||this.options.renderer||this._renderer;return a||(a=this._renderer=this._createRenderer()),this.hasLayer(a)||this.addLayer(a),a},_getPaneRenderer:function(s){if(s==="overlayPane"||s===void 0)return!1;var a=this._paneRenderers[s];return a===void 0&&(a=this._createRenderer({pane:s}),this._paneRenderers[s]=a),a},_createRenderer:function(s){return this.options.preferCanvas&&mm(s)||gm(s)}});var _m=Jr.extend({initialize:function(s,a){Jr.prototype.initialize.call(this,this._boundsToLatLngs(s),a)},setBounds:function(s){return this.setLatLngs(this._boundsToLatLngs(s))},_boundsToLatLngs:function(s){return s=bt(s),[s.getSouthWest(),s.getNorthWest(),s.getNorthEast(),s.getSouthEast()]}});function Vv(s,a){return new _m(s,a)}xa.create=Mc,xa.pointsToPath=dt,cs.geometryToLayer=pc,cs.coordsToLatLng=Td,cs.coordsToLatLngs=mc,cs.latLngToCoords=Ed,cs.latLngsToCoords=gc,cs.getFeature=$r,cs.asFeature=_c,Le.mergeOptions({boxZoom:!0});var vm=Ri.extend({initialize:function(s){this._map=s,this._container=s._container,this._pane=s._panes.overlayPane,this._resetStateTimeout=0,s.on("unload",this._destroy,this)},addHooks:function(){te(this._container,"mousedown",this._onMouseDown,this)},removeHooks:function(){Ge(this._container,"mousedown",this._onMouseDown,this)},moved:function(){return this._moved},_destroy:function(){X(this._pane),delete this._pane},_resetState:function(){this._resetStateTimeout=0,this._moved=!1},_clearDeferredResetState:function(){this._resetStateTimeout!==0&&(clearTimeout(this._resetStateTimeout),this._resetStateTimeout=0)},_onMouseDown:function(s){if(!s.shiftKey||s.which!==1&&s.button!==1)return!1;this._clearDeferredResetState(),this._resetState(),Wt(),un(),this._startPoint=this._map.mouseEventToContainerPoint(s),te(document,{contextmenu:mr,mousemove:this._onMouseMove,mouseup:this._onMouseUp,keydown:this._onKeyDown},this)},_onMouseMove:function(s){this._moved||(this._moved=!0,this._box=q("div","leaflet-zoom-box",this._container),pt(this._container,"leaflet-crosshair"),this._map.fire("boxzoomstart")),this._point=this._map.mouseEventToContainerPoint(s);var a=new nt(this._point,this._startPoint),h=a.getSize();le(this._box,a.min),this._box.style.width=h.x+"px",this._box.style.height=h.y+"px"},_finish:function(){this._moved&&(X(this._box),Ot(this._container,"leaflet-crosshair")),on(),Ns(),Ge(document,{contextmenu:mr,mousemove:this._onMouseMove,mouseup:this._onMouseUp,keydown:this._onKeyDown},this)},_onMouseUp:function(s){if(!(s.which!==1&&s.button!==1)&&(this._finish(),!!this._moved)){this._clearDeferredResetState(),this._resetStateTimeout=setTimeout(r(this._resetState,this),0);var a=new xt(this._map.containerPointToLatLng(this._startPoint),this._map.containerPointToLatLng(this._point));this._map.fitBounds(a).fire("boxzoomend",{boxZoomBounds:a})}},_onKeyDown:function(s){s.keyCode===27&&(this._finish(),this._clearDeferredResetState(),this._resetState())}});Le.addInitHook("addHandler","boxZoom",vm),Le.mergeOptions({doubleClickZoom:!0});var xm=Ri.extend({addHooks:function(){this._map.on("dblclick",this._onDoubleClick,this)},removeHooks:function(){this._map.off("dblclick",this._onDoubleClick,this)},_onDoubleClick:function(s){var a=this._map,h=a.getZoom(),p=a.options.zoomDelta,S=s.originalEvent.shiftKey?h-p:h+p;a.options.doubleClickZoom==="center"?a.setZoom(S):a.setZoomAround(s.containerPoint,S)}});Le.addInitHook("addHandler","doubleClickZoom",xm),Le.mergeOptions({dragging:!0,inertia:!0,inertiaDeceleration:3400,inertiaMaxSpeed:1/0,easeLinearity:.2,worldCopyJump:!1,maxBoundsViscosity:0});var ym=Ri.extend({addHooks:function(){if(!this._draggable){var s=this._map;this._draggable=new Ds(s._mapPane,s._container),this._draggable.on({dragstart:this._onDragStart,drag:this._onDrag,dragend:this._onDragEnd},this),this._draggable.on("predrag",this._onPreDragLimit,this),s.options.worldCopyJump&&(this._draggable.on("predrag",this._onPreDragWrap,this),s.on("zoomend",this._onZoomEnd,this),s.whenReady(this._onZoomEnd,this))}pt(this._map._container,"leaflet-grab leaflet-touch-drag"),this._draggable.enable(),this._positions=[],this._times=[]},removeHooks:function(){Ot(this._map._container,"leaflet-grab"),Ot(this._map._container,"leaflet-touch-drag"),this._draggable.disable()},moved:function(){return this._draggable&&this._draggable._moved},moving:function(){return this._draggable&&this._draggable._moving},_onDragStart:function(){var s=this._map;if(s._stop(),this._map.options.maxBounds&&this._map.options.maxBoundsViscosity){var a=bt(this._map.options.maxBounds);this._offsetLimit=ht(this._map.latLngToContainerPoint(a.getNorthWest()).multiplyBy(-1),this._map.latLngToContainerPoint(a.getSouthEast()).multiplyBy(-1).add(this._map.getSize())),this._viscosity=Math.min(1,Math.max(0,this._map.options.maxBoundsViscosity))}else this._offsetLimit=null;s.fire("movestart").fire("dragstart"),s.options.inertia&&(this._positions=[],this._times=[])},_onDrag:function(s){if(this._map.options.inertia){var a=this._lastTime=+new Date,h=this._lastPos=this._draggable._absPos||this._draggable._newPos;this._positions.push(h),this._times.push(a),this._prunePositions(a)}this._map.fire("move",s).fire("drag",s)},_prunePositions:function(s){for(;this._positions.length>1&&s-this._times[0]>50;)this._positions.shift(),this._times.shift()},_onZoomEnd:function(){var s=this._map.getSize().divideBy(2),a=this._map.latLngToLayerPoint([0,0]);this._initialWorldOffset=a.subtract(s).x,this._worldWidth=this._map.getPixelWorldBounds().getSize().x},_viscousLimit:function(s,a){return s-(s-a)*this._viscosity},_onPreDragLimit:function(){if(!(!this._viscosity||!this._offsetLimit)){var s=this._draggable._newPos.subtract(this._draggable._startPos),a=this._offsetLimit;s.x<a.min.x&&(s.x=this._viscousLimit(s.x,a.min.x)),s.y<a.min.y&&(s.y=this._viscousLimit(s.y,a.min.y)),s.x>a.max.x&&(s.x=this._viscousLimit(s.x,a.max.x)),s.y>a.max.y&&(s.y=this._viscousLimit(s.y,a.max.y)),this._draggable._newPos=this._draggable._startPos.add(s)}},_onPreDragWrap:function(){var s=this._worldWidth,a=Math.round(s/2),h=this._initialWorldOffset,p=this._draggable._newPos.x,S=(p-a+h)%s+a-h,I=(p+a+h)%s-a-h,B=Math.abs(S+h)<Math.abs(I+h)?S:I;this._draggable._absPos=this._draggable._newPos.clone(),this._draggable._newPos.x=B},_onDragEnd:function(s){var a=this._map,h=a.options,p=!h.inertia||s.noInertia||this._times.length<2;if(a.fire("dragend",s),p)a.fire("moveend");else{this._prunePositions(+new Date);var S=this._lastPos.subtract(this._positions[0]),I=(this._lastTime-this._times[0])/1e3,B=h.easeLinearity,tt=S.multiplyBy(B/I),rt=tt.distanceTo([0,0]),vt=Math.min(h.inertiaMaxSpeed,rt),Ht=tt.multiplyBy(vt/rt),oe=vt/(h.inertiaDeceleration*B),be=Ht.multiplyBy(-oe/2).round();!be.x&&!be.y?a.fire("moveend"):(be=a._limitOffset(be,a.options.maxBounds),O(function(){a.panBy(be,{duration:oe,easeLinearity:B,noMoveStart:!0,animate:!0})}))}}});Le.addInitHook("addHandler","dragging",ym),Le.mergeOptions({keyboard:!0,keyboardPanDelta:80});var Mm=Ri.extend({keyCodes:{left:[37],right:[39],down:[40],up:[38],zoomIn:[187,107,61,171],zoomOut:[189,109,54,173]},initialize:function(s){this._map=s,this._setPanDelta(s.options.keyboardPanDelta),this._setZoomDelta(s.options.zoomDelta)},addHooks:function(){var s=this._map._container;s.tabIndex<=0&&(s.tabIndex="0"),te(s,{focus:this._onFocus,blur:this._onBlur,mousedown:this._onMouseDown},this),this._map.on({focus:this._addHooks,blur:this._removeHooks},this)},removeHooks:function(){this._removeHooks(),Ge(this._map._container,{focus:this._onFocus,blur:this._onBlur,mousedown:this._onMouseDown},this),this._map.off({focus:this._addHooks,blur:this._removeHooks},this)},_onMouseDown:function(){if(!this._focused){var s=document.body,a=document.documentElement,h=s.scrollTop||a.scrollTop,p=s.scrollLeft||a.scrollLeft;this._map._container.focus(),window.scrollTo(p,h)}},_onFocus:function(){this._focused=!0,this._map.fire("focus")},_onBlur:function(){this._focused=!1,this._map.fire("blur")},_setPanDelta:function(s){var a=this._panKeys={},h=this.keyCodes,p,S;for(p=0,S=h.left.length;p<S;p++)a[h.left[p]]=[-1*s,0];for(p=0,S=h.right.length;p<S;p++)a[h.right[p]]=[s,0];for(p=0,S=h.down.length;p<S;p++)a[h.down[p]]=[0,s];for(p=0,S=h.up.length;p<S;p++)a[h.up[p]]=[0,-1*s]},_setZoomDelta:function(s){var a=this._zoomKeys={},h=this.keyCodes,p,S;for(p=0,S=h.zoomIn.length;p<S;p++)a[h.zoomIn[p]]=s;for(p=0,S=h.zoomOut.length;p<S;p++)a[h.zoomOut[p]]=-s},_addHooks:function(){te(document,"keydown",this._onKeyDown,this)},_removeHooks:function(){Ge(document,"keydown",this._onKeyDown,this)},_onKeyDown:function(s){if(!(s.altKey||s.ctrlKey||s.metaKey)){var a=s.keyCode,h=this._map,p;if(a in this._panKeys){if(!h._panAnim||!h._panAnim._inProgress)if(p=this._panKeys[a],s.shiftKey&&(p=J(p).multiplyBy(3)),h.options.maxBounds&&(p=h._limitOffset(J(p),h.options.maxBounds)),h.options.worldCopyJump){var S=h.wrapLatLng(h.unproject(h.project(h.getCenter()).add(p)));h.panTo(S)}else h.panBy(p)}else if(a in this._zoomKeys)h.setZoom(h.getZoom()+(s.shiftKey?3:1)*this._zoomKeys[a]);else if(a===27&&h._popup&&h._popup.options.closeOnEscapeKey)h.closePopup();else return;mr(s)}}});Le.addInitHook("addHandler","keyboard",Mm),Le.mergeOptions({scrollWheelZoom:!0,wheelDebounceTime:40,wheelPxPerZoomLevel:60});var Sm=Ri.extend({addHooks:function(){te(this._map._container,"wheel",this._onWheelScroll,this),this._delta=0},removeHooks:function(){Ge(this._map._container,"wheel",this._onWheelScroll,this)},_onWheelScroll:function(s){var a=Zp(s),h=this._map.options.wheelDebounceTime;this._delta+=a,this._lastMousePos=this._map.mouseEventToContainerPoint(s),this._startTime||(this._startTime=+new Date);var p=Math.max(h-(+new Date-this._startTime),0);clearTimeout(this._timer),this._timer=setTimeout(r(this._performZoom,this),p),mr(s)},_performZoom:function(){var s=this._map,a=s.getZoom(),h=this._map.options.zoomSnap||0;s._stop();var p=this._delta/(this._map.options.wheelPxPerZoomLevel*4),S=4*Math.log(2/(1+Math.exp(-Math.abs(p))))/Math.LN2,I=h?Math.ceil(S/h)*h:S,B=s._limitZoom(a+(this._delta>0?I:-I))-a;this._delta=0,this._startTime=null,B&&(s.options.scrollWheelZoom==="center"?s.setZoom(a+B):s.setZoomAround(this._lastMousePos,a+B))}});Le.addInitHook("addHandler","scrollWheelZoom",Sm);var Hv=600;Le.mergeOptions({tapHold:at.touchNative&&at.safari&&at.mobile,tapTolerance:15});var bm=Ri.extend({addHooks:function(){te(this._map._container,"touchstart",this._onDown,this)},removeHooks:function(){Ge(this._map._container,"touchstart",this._onDown,this)},_onDown:function(s){if(clearTimeout(this._holdTimeout),s.touches.length===1){var a=s.touches[0];this._startPos=this._newPos=new Y(a.clientX,a.clientY),this._holdTimeout=setTimeout(r(function(){this._cancel(),this._isTapValid()&&(te(document,"touchend",yn),te(document,"touchend touchcancel",this._cancelClickPrevent),this._simulateEvent("contextmenu",a))},this),Hv),te(document,"touchend touchcancel contextmenu",this._cancel,this),te(document,"touchmove",this._onMove,this)}},_cancelClickPrevent:function s(){Ge(document,"touchend",yn),Ge(document,"touchend touchcancel",s)},_cancel:function(){clearTimeout(this._holdTimeout),Ge(document,"touchend touchcancel contextmenu",this._cancel,this),Ge(document,"touchmove",this._onMove,this)},_onMove:function(s){var a=s.touches[0];this._newPos=new Y(a.clientX,a.clientY)},_isTapValid:function(){return this._newPos.distanceTo(this._startPos)<=this._map.options.tapTolerance},_simulateEvent:function(s,a){var h=new MouseEvent(s,{bubbles:!0,cancelable:!0,view:window,screenX:a.screenX,screenY:a.screenY,clientX:a.clientX,clientY:a.clientY});h._simulated=!0,a.target.dispatchEvent(h)}});Le.addInitHook("addHandler","tapHold",bm),Le.mergeOptions({touchZoom:at.touch,bounceAtZoomLimits:!0});var wm=Ri.extend({addHooks:function(){pt(this._map._container,"leaflet-touch-zoom"),te(this._map._container,"touchstart",this._onTouchStart,this)},removeHooks:function(){Ot(this._map._container,"leaflet-touch-zoom"),Ge(this._map._container,"touchstart",this._onTouchStart,this)},_onTouchStart:function(s){var a=this._map;if(!(!s.touches||s.touches.length!==2||a._animatingZoom||this._zooming)){var h=a.mouseEventToContainerPoint(s.touches[0]),p=a.mouseEventToContainerPoint(s.touches[1]);this._centerPoint=a.getSize()._divideBy(2),this._startLatLng=a.containerPointToLatLng(this._centerPoint),a.options.touchZoom!=="center"&&(this._pinchStartLatLng=a.containerPointToLatLng(h.add(p)._divideBy(2))),this._startDist=h.distanceTo(p),this._startZoom=a.getZoom(),this._moved=!1,this._zooming=!0,a._stop(),te(document,"touchmove",this._onTouchMove,this),te(document,"touchend touchcancel",this._onTouchEnd,this),yn(s)}},_onTouchMove:function(s){if(!(!s.touches||s.touches.length!==2||!this._zooming)){var a=this._map,h=a.mouseEventToContainerPoint(s.touches[0]),p=a.mouseEventToContainerPoint(s.touches[1]),S=h.distanceTo(p)/this._startDist;if(this._zoom=a.getScaleZoom(S,this._startZoom),!a.options.bounceAtZoomLimits&&(this._zoom<a.getMinZoom()&&S<1||this._zoom>a.getMaxZoom()&&S>1)&&(this._zoom=a._limitZoom(this._zoom)),a.options.touchZoom==="center"){if(this._center=this._startLatLng,S===1)return}else{var I=h._add(p)._divideBy(2)._subtract(this._centerPoint);if(S===1&&I.x===0&&I.y===0)return;this._center=a.unproject(a.project(this._pinchStartLatLng,this._zoom).subtract(I),this._zoom)}this._moved||(a._moveStart(!0,!1),this._moved=!0),D(this._animRequest);var B=r(a._move,a,this._center,this._zoom,{pinch:!0,round:!1},void 0);this._animRequest=O(B,this,!0),yn(s)}},_onTouchEnd:function(){if(!this._moved||!this._zooming){this._zooming=!1;return}this._zooming=!1,D(this._animRequest),Ge(document,"touchmove",this._onTouchMove,this),Ge(document,"touchend touchcancel",this._onTouchEnd,this),this._map.options.zoomAnimation?this._map._animateZoom(this._center,this._map._limitZoom(this._zoom),!0,this._map.options.zoomSnap):this._map._resetView(this._center,this._map._limitZoom(this._zoom))}});Le.addInitHook("addHandler","touchZoom",wm),Le.BoxZoom=vm,Le.DoubleClickZoom=xm,Le.Drag=ym,Le.Keyboard=Mm,Le.ScrollWheelZoom=Sm,Le.TapHold=bm,Le.TouchZoom=wm,n.Bounds=nt,n.Browser=at,n.CRS=Tt,n.Canvas=pm,n.Circle=wd,n.CircleMarker=fc,n.Class=H,n.Control=gi,n.DivIcon=um,n.DivOverlay=Ii,n.DomEvent=av,n.DomUtil=an,n.Draggable=Ds,n.Evented=j,n.FeatureGroup=as,n.GeoJSON=cs,n.GridLayer=_a,n.Handler=Ri,n.Icon=Yr,n.ImageOverlay=vc,n.LatLng=Bt,n.LatLngBounds=xt,n.Layer=_i,n.LayerGroup=qr,n.LineUtil=yv,n.Map=Le,n.Marker=dc,n.Mixin=pv,n.Path=Us,n.Point=Y,n.PolyUtil=mv,n.Polygon=Jr,n.Polyline=ls,n.Popup=xc,n.PosAnimation=qp,n.Projection=Mv,n.Rectangle=_m,n.Renderer=hs,n.SVG=xa,n.SVGOverlay=hm,n.TileLayer=Kr,n.Tooltip=yc,n.Transformation=Jt,n.Util=W,n.VideoOverlay=cm,n.bind=r,n.bounds=ht,n.canvas=mm,n.circle=Pv,n.circleMarker=Cv,n.control=pa,n.divIcon=Bv,n.extend=e,n.featureGroup=Tv,n.geoJSON=lm,n.geoJson=Lv,n.gridLayer=zv,n.icon=Ev,n.imageOverlay=Nv,n.latLng=et,n.latLngBounds=bt,n.layerGroup=wv,n.map=lv,n.marker=Av,n.point=J,n.polygon=Iv,n.polyline=Rv,n.popup=Ov,n.rectangle=Vv,n.setOptions=_,n.stamp=l,n.svg=gm,n.svgOverlay=Uv,n.tileLayer=dm,n.tooltip=Fv,n.transformation=Ue,n.version=t,n.videoOverlay=Dv;var Wv=window.L;n.noConflict=function(){return window.L=Wv,this},window.L=n}))});var _g=0,gf=1,vg=2;var Pr=1,xg=2,Bo=3,Xs=0,Mn=1,Sn=2,Ms=0,zo=1,Rr=2,_f=3,vf=4,yg=5;var Ir=100,Mg=101,Sg=102,bg=103,wg=104,Tg=200,Eg=201,Ag=202,Cg=203,xf=204,yf=205,Pg=206,Rg=207,Ig=208,Lg=209,Ng=210,Dg=211,Ug=212,Og=213,Fg=214,sh=0,rh=1,oh=2,xo=3,ah=4,lh=5,ch=6,hh=7,Mf=0,Bg=1,zg=2,Hi=0,dl=1,fl=2,pl=3,ml=4,gl=5,Lr=6,_l=7;var Sf=300,Ss=301,Zs=302,vl=303,xl=304,uh=1e3,Di=1001,dh=1002,tn=1003,zh=1004;var bf=1005;var Fn=1006,kg=1007;var Nr=1008;var Xn=1009,wf=1010,Tf=1011,ko=1012,kh=1013,Ti=1014,ni=1015,cn=1016,Gh=1017,Vh=1018,Dr=1020,Ef=35902,Af=35899,Cf=1021,Pf=1022,Ei=1023,Fi=1026,Wi=1027,Hh=1028,Wh=1029,qs=1030,Xh=1031;var Zh=1033,yl=33776,Ml=33777,Sl=33778,bl=33779,qh=35840,Yh=35841,Jh=35842,$h=35843,Kh=36196,jh=37492,Qh=37496,tu=37488,eu=37489,wl=37490,nu=37491,iu=37808,su=37809,ru=37810,ou=37811,au=37812,lu=37813,cu=37814,hu=37815,uu=37816,du=37817,fu=37818,pu=37819,mu=37820,gu=37821,_u=36492,vu=36494,xu=36495,yu=36283,Mu=36284,Tl=36285,Su=36286;var Da=2300,fh=2301,nh=2302,ef=2303,nf=2400,sf=2401,rf=2402;var Gg=3200;var bu=0,Vg=1,bs="",ln="srgb",Ua="srgb-linear",Oa="linear",De="srgb";var ih=7680;var Hg=519,Wg=512,Xg=513,Zg=514,Rf=515,qg=516,Yg=517,If=518,Lf=519,Nf=35044;var Df="300 es",di=2e3,yo=2001;function ax(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}var lx={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(lx.Float16Array=Float16Array);function cx(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Fa(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Jg(){let n=Fa("canvas");return n.style.display="block",n}var Pm={},Mo=null;function Ba(...n){let t="THREE."+n.shift();Mo?Mo("log",t,...n):console.log(t,...n)}function $g(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function re(...n){n=$g(n);let t="THREE."+n.shift();if(Mo)Mo("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function ne(...n){n=$g(n);let t="THREE."+n.shift();if(Mo)Mo("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function Ui(...n){let t=n.join(" ");t in Pm||(Pm[t]=!0,re(...n))}function Kg(n,t,e){return new Promise(function(i,r){function o(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(o,e);break;default:i()}}setTimeout(o,e)})}var jg={[sh]:sh,[oh]:ch,[ah]:ah,[xo]:lh,[rh]:rh,[ch]:oh,[hh]:hh,[lh]:xo},Bi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let r=i[t];if(r!==void 0){let o=r.indexOf(e);o!==-1&&r.splice(o,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let r=i.slice(0);for(let o=0,l=r.length;o<l;o++)r[o].call(this,t);t.target=null}}},An=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Rm=1234567,Ra=Math.PI/180,So=180/Math.PI;function ws(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(An[n&255]+An[n>>8&255]+An[n>>16&255]+An[n>>24&255]+"-"+An[t&255]+An[t>>8&255]+"-"+An[t>>16&15|64]+An[t>>24&255]+"-"+An[e&63|128]+An[e>>8&255]+"-"+An[e>>16&255]+An[e>>24&255]+An[i&255]+An[i>>8&255]+An[i>>16&255]+An[i>>24&255]).toLowerCase()}function Me(n,t,e){return Math.max(t,Math.min(e,n))}function Uf(n,t){return(n%t+t)%t}function hx(n,t,e,i,r){return i+(n-t)*(r-i)/(e-t)}function ux(n,t,e){return n!==t?(e-n)/(t-n):0}function Ia(n,t,e){return(1-e)*n+e*t}function dx(n,t,e,i){return Ia(n,t,1-Math.exp(-e*i))}function fx(n,t=1){return t-Math.abs(Uf(n,t*2)-t)}function px(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function mx(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function gx(n,t){return n+Math.floor(Math.random()*(t-n+1))}function _x(n,t){return n+Math.random()*(t-n)}function vx(n){return n*(.5-Math.random())}function xx(n){n!==void 0&&(Rm=n);let t=Rm+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function yx(n){return n*Ra}function Mx(n){return n*So}function Sx(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function bx(n){return Math.pow(2,Math.ceil(Math.log2(n)))}function El(n){return Math.pow(2,Math.floor(Math.log2(n)))}function wx(n,t,e,i,r){let o=Math.cos,l=Math.sin,c=o(e/2),u=l(e/2),d=o((t+i)/2),f=l((t+i)/2),g=o((t-i)/2),m=l((t-i)/2),_=o((i-t)/2),M=l((i-t)/2);switch(r){case"XYX":n.set(c*f,u*g,u*m,c*d);break;case"YZY":n.set(u*m,c*f,u*g,c*d);break;case"ZXZ":n.set(u*g,u*m,c*f,c*d);break;case"XZX":n.set(c*f,u*M,u*_,c*d);break;case"YXY":n.set(u*_,c*f,u*M,c*d);break;case"ZYZ":n.set(u*M,u*_,c*f,c*d);break;default:re("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function wu(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Of(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=wu(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function Ff(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=wu(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var pn={DEG2RAD:Ra,RAD2DEG:So,generateUUID:ws,clamp:Me,euclideanModulo:Uf,mapLinear:hx,inverseLerp:ux,lerp:Ia,damp:dx,pingpong:fx,smoothstep:px,smootherstep:mx,randInt:gx,randFloat:_x,randFloatSpread:vx,seededRandom:xx,degToRad:yx,radToDeg:Mx,isPowerOfTwo:Sx,ceilPowerOfTwo:bx,floorPowerOfTwo:El,setQuaternionFromProperEuler:wx,normalize:Ff,denormalize:Of},ft=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6],this.y=r[1]*e+r[4]*i+r[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Me(this.x,t.x,e.x),this.y=Me(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Me(this.x,t,e),this.y=Me(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Me(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Me(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),r=Math.sin(e),o=this.x-t.x,l=this.y-t.y;return this.x=o*i-l*r+t.x,this.y=o*r+l*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},fi=class{constructor(t=0,e=0,i=0,r=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=r}static slerpFlat(t,e,i,r,o,l,c){let u=i[r+0],d=i[r+1],f=i[r+2],g=i[r+3],m=o[l+0],_=o[l+1],M=o[l+2],w=o[l+3];if(g!==w||u!==m||d!==_||f!==M){let v=u*m+d*_+f*M+g*w;v<0&&(m=-m,_=-_,M=-M,w=-w,v=-v);let y=1-c;if(v<.9995){let b=Math.acos(v),E=Math.sin(b);y=Math.sin(y*b)/E,c=Math.sin(c*b)/E,u=u*y+m*c,d=d*y+_*c,f=f*y+M*c,g=g*y+w*c}else{u=u*y+m*c,d=d*y+_*c,f=f*y+M*c,g=g*y+w*c;let b=1/Math.sqrt(u*u+d*d+f*f+g*g);u*=b,d*=b,f*=b,g*=b}}t[e]=u,t[e+1]=d,t[e+2]=f,t[e+3]=g}static multiplyQuaternionsFlat(t,e,i,r,o,l){let c=i[r],u=i[r+1],d=i[r+2],f=i[r+3],g=o[l],m=o[l+1],_=o[l+2],M=o[l+3];return t[e]=c*M+f*g+u*_-d*m,t[e+1]=u*M+f*m+d*g-c*_,t[e+2]=d*M+f*_+c*m-u*g,t[e+3]=f*M-c*g-u*m-d*_,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,r){return this._x=t,this._y=e,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,r=t._y,o=t._z,l=t._order,c=Math.cos,u=Math.sin,d=c(i/2),f=c(r/2),g=c(o/2),m=u(i/2),_=u(r/2),M=u(o/2);switch(l){case"XYZ":this._x=m*f*g+d*_*M,this._y=d*_*g-m*f*M,this._z=d*f*M+m*_*g,this._w=d*f*g-m*_*M;break;case"YXZ":this._x=m*f*g+d*_*M,this._y=d*_*g-m*f*M,this._z=d*f*M-m*_*g,this._w=d*f*g+m*_*M;break;case"ZXY":this._x=m*f*g-d*_*M,this._y=d*_*g+m*f*M,this._z=d*f*M+m*_*g,this._w=d*f*g-m*_*M;break;case"ZYX":this._x=m*f*g-d*_*M,this._y=d*_*g+m*f*M,this._z=d*f*M-m*_*g,this._w=d*f*g+m*_*M;break;case"YZX":this._x=m*f*g+d*_*M,this._y=d*_*g+m*f*M,this._z=d*f*M-m*_*g,this._w=d*f*g-m*_*M;break;case"XZY":this._x=m*f*g-d*_*M,this._y=d*_*g-m*f*M,this._z=d*f*M+m*_*g,this._w=d*f*g+m*_*M;break;default:re("Quaternion: .setFromEuler() encountered an unknown order: "+l)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,r=Math.sin(i);return this._x=t.x*r,this._y=t.y*r,this._z=t.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],r=e[4],o=e[8],l=e[1],c=e[5],u=e[9],d=e[2],f=e[6],g=e[10],m=i+c+g;if(m>0){let _=.5/Math.sqrt(m+1);this._w=.25/_,this._x=(f-u)*_,this._y=(o-d)*_,this._z=(l-r)*_}else if(i>c&&i>g){let _=2*Math.sqrt(1+i-c-g);this._w=(f-u)/_,this._x=.25*_,this._y=(r+l)/_,this._z=(o+d)/_}else if(c>g){let _=2*Math.sqrt(1+c-i-g);this._w=(o-d)/_,this._x=(r+l)/_,this._y=.25*_,this._z=(u+f)/_}else{let _=2*Math.sqrt(1+g-i-c);this._w=(l-r)/_,this._x=(o+d)/_,this._y=(u+f)/_,this._z=.25*_}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Me(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let r=Math.min(1,e/i);return this.slerp(t,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,r=t._y,o=t._z,l=t._w,c=e._x,u=e._y,d=e._z,f=e._w;return this._x=i*f+l*c+r*d-o*u,this._y=r*f+l*u+o*c-i*d,this._z=o*f+l*d+i*u-r*c,this._w=l*f-i*c-r*u-o*d,this._onChangeCallback(),this}slerp(t,e){let i=t._x,r=t._y,o=t._z,l=t._w,c=this.dot(t);c<0&&(i=-i,r=-r,o=-o,l=-l,c=-c);let u=1-e;if(c<.9995){let d=Math.acos(c),f=Math.sin(d);u=Math.sin(u*d)/f,e=Math.sin(e*d)/f,this._x=this._x*u+i*e,this._y=this._y*u+r*e,this._z=this._z*u+o*e,this._w=this._w*u+l*e,this._onChangeCallback()}else this._x=this._x*u+i*e,this._y=this._y*u+r*e,this._z=this._z*u+o*e,this._w=this._w*u+l*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),o=Math.sqrt(i);return this.set(r*Math.sin(t),r*Math.cos(t),o*Math.sin(e),o*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},z=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Im.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Im.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,r=this.z,o=t.elements;return this.x=o[0]*e+o[3]*i+o[6]*r,this.y=o[1]*e+o[4]*i+o[7]*r,this.z=o[2]*e+o[5]*i+o[8]*r,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,r=this.z,o=t.elements,l=1/(o[3]*e+o[7]*i+o[11]*r+o[15]);return this.x=(o[0]*e+o[4]*i+o[8]*r+o[12])*l,this.y=(o[1]*e+o[5]*i+o[9]*r+o[13])*l,this.z=(o[2]*e+o[6]*i+o[10]*r+o[14])*l,this}applyQuaternion(t){let e=this.x,i=this.y,r=this.z,o=t.x,l=t.y,c=t.z,u=t.w,d=2*(l*r-c*i),f=2*(c*e-o*r),g=2*(o*i-l*e);return this.x=e+u*d+l*g-c*f,this.y=i+u*f+c*d-o*g,this.z=r+u*g+o*f-l*d,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,r=this.z,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*r,this.y=o[1]*e+o[5]*i+o[9]*r,this.z=o[2]*e+o[6]*i+o[10]*r,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Me(this.x,t.x,e.x),this.y=Me(this.y,t.y,e.y),this.z=Me(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Me(this.x,t,e),this.y=Me(this.y,t,e),this.z=Me(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Me(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,r=t.y,o=t.z,l=e.x,c=e.y,u=e.z;return this.x=r*u-o*c,this.y=o*l-i*u,this.z=i*c-r*l,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Pd.copy(this).projectOnVector(t),this.sub(Pd)}reflect(t){return this.sub(Pd.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Me(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,r=this.z-t.z;return e*e+i*i+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let r=Math.sin(e)*t;return this.x=r*Math.sin(i),this.y=Math.cos(e)*t,this.z=r*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),r=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=r,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Pd=new z,Im=new fi,ce=class{static{this.prototype.isMatrix3=!0}constructor(t,e,i,r,o,l,c,u,d){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,r,o,l,c,u,d)}set(t,e,i,r,o,l,c,u,d){let f=this.elements;return f[0]=t,f[1]=r,f[2]=c,f[3]=e,f[4]=o,f[5]=u,f[6]=i,f[7]=l,f[8]=d,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,r=e.elements,o=this.elements,l=i[0],c=i[3],u=i[6],d=i[1],f=i[4],g=i[7],m=i[2],_=i[5],M=i[8],w=r[0],v=r[3],y=r[6],b=r[1],E=r[4],T=r[7],N=r[2],C=r[5],x=r[8];return o[0]=l*w+c*b+u*N,o[3]=l*v+c*E+u*C,o[6]=l*y+c*T+u*x,o[1]=d*w+f*b+g*N,o[4]=d*v+f*E+g*C,o[7]=d*y+f*T+g*x,o[2]=m*w+_*b+M*N,o[5]=m*v+_*E+M*C,o[8]=m*y+_*T+M*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],r=t[2],o=t[3],l=t[4],c=t[5],u=t[6],d=t[7],f=t[8];return e*l*f-e*c*d-i*o*f+i*c*u+r*o*d-r*l*u}invert(){let t=this.elements,e=t[0],i=t[1],r=t[2],o=t[3],l=t[4],c=t[5],u=t[6],d=t[7],f=t[8],g=f*l-c*d,m=c*u-f*o,_=d*o-l*u,M=e*g+i*m+r*_;if(M===0)return this.set(0,0,0,0,0,0,0,0,0);let w=1/M;return t[0]=g*w,t[1]=(r*d-f*i)*w,t[2]=(c*i-r*l)*w,t[3]=m*w,t[4]=(f*e-r*u)*w,t[5]=(r*o-c*e)*w,t[6]=_*w,t[7]=(i*u-d*e)*w,t[8]=(l*e-i*o)*w,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,r,o,l,c){let u=Math.cos(o),d=Math.sin(o);return this.set(i*u,i*d,-i*(u*l+d*c)+l+t,-r*d,r*u,-r*(-d*l+u*c)+c+e,0,0,1),this}scale(t,e){return Ui("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Rd.makeScale(t,e)),this}rotate(t){return Ui("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Rd.makeRotation(-t)),this}translate(t,e){return Ui("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Rd.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let r=0;r<9;r++)if(e[r]!==i[r])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Rd=new ce,Lm=new ce().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Nm=new ce().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Tx(){let n={enabled:!0,workingColorSpace:Ua,spaces:{},convert:function(r,o,l){return this.enabled===!1||o===l||!o||!l||(this.spaces[o].transfer===De&&(r.r=gs(r.r),r.g=gs(r.g),r.b=gs(r.b)),this.spaces[o].primaries!==this.spaces[l].primaries&&(r.applyMatrix3(this.spaces[o].toXYZ),r.applyMatrix3(this.spaces[l].fromXYZ)),this.spaces[l].transfer===De&&(r.r=vo(r.r),r.g=vo(r.g),r.b=vo(r.b))),r},workingToColorSpace:function(r,o){return this.convert(r,this.workingColorSpace,o)},colorSpaceToWorking:function(r,o){return this.convert(r,o,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===bs?Oa:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,o=this.workingColorSpace){return r.fromArray(this.spaces[o].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,o,l){return r.copy(this.spaces[l].fromXYZ).multiply(this.spaces[o].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Ua]:{primaries:t,whitePoint:i,transfer:Oa,toXYZ:Lm,fromXYZ:Nm,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:ln},outputColorSpaceConfig:{drawingBufferColorSpace:ln}},[ln]:{primaries:t,whitePoint:i,transfer:De,toXYZ:Lm,fromXYZ:Nm,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:ln}}}),n}var we=Tx();function gs(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function vo(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Qr,ph=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Qr===void 0&&(Qr=Fa("canvas")),Qr.width=t.width,Qr.height=t.height;let r=Qr.getContext("2d");t instanceof ImageData?r.putImageData(t,0,0):r.drawImage(t,0,0,t.width,t.height),i=Qr}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Fa("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let r=i.getImageData(0,0,t.width,t.height),o=r.data;for(let l=0;l<o.length;l++)o[l]=gs(o[l]/255)*255;return i.putImageData(r,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(gs(e[i]/255)*255):e[i]=gs(e[i]);return{data:e,width:t.width,height:t.height}}else return re("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Ex=0,bo=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Ex++}),this.uuid=ws(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let o;if(Array.isArray(r)){o=[];for(let l=0,c=r.length;l<c;l++)r[l].isDataTexture?o.push(Id(r[l].image)):o.push(Id(r[l]))}else o=Id(r);i.url=o}return e||(t.images[this.uuid]=i),i}};function Id(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?ph.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(re("Texture: Unable to serialize Texture."),{})}var Ax=0,Ld=new z,Bn=class n extends Bi{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Di,r=Di,o=Fn,l=Nr,c=Ei,u=Xn,d=n.DEFAULT_ANISOTROPY,f=bs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ax++}),this.uuid=ws(),this.name="",this.source=new bo(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=o,this.minFilter=l,this.anisotropy=d,this.format=c,this.internalFormat=null,this.type=u,this.offset=new ft(0,0),this.repeat=new ft(1,1),this.center=new ft(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ce,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ld).x}get height(){return this.source.getSize(Ld).y}get depth(){return this.source.getSize(Ld).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){re(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let r=this[e];if(r===void 0){re(`Texture.setValues(): property '${e}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Sf)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case uh:t.x=t.x-Math.floor(t.x);break;case Di:t.x=t.x<0?0:1;break;case dh:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case uh:t.y=t.y-Math.floor(t.y);break;case Di:t.y=t.y<0?0:1;break;case dh:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Bn.DEFAULT_IMAGE=null;Bn.DEFAULT_MAPPING=Sf;Bn.DEFAULT_ANISOTROPY=1;var Be=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,i=0,r=1){this.x=t,this.y=e,this.z=i,this.w=r}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,r){return this.x=t,this.y=e,this.z=i,this.w=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,r=this.z,o=this.w,l=t.elements;return this.x=l[0]*e+l[4]*i+l[8]*r+l[12]*o,this.y=l[1]*e+l[5]*i+l[9]*r+l[13]*o,this.z=l[2]*e+l[6]*i+l[10]*r+l[14]*o,this.w=l[3]*e+l[7]*i+l[11]*r+l[15]*o,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=Me(t.w,-1,1);this.w=2*Math.acos(e);let i=Math.sqrt(1-e*e);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let e,i,r,o,u=t.elements,d=u[0],f=u[4],g=u[8],m=u[1],_=u[5],M=u[9],w=u[2],v=u[6],y=u[10];if(Math.abs(f-m)<.01&&Math.abs(g-w)<.01&&Math.abs(M-v)<.01){if(Math.abs(f+m)<.1&&Math.abs(g+w)<.1&&Math.abs(M+v)<.1&&Math.abs(d+_+y-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let E=(d+1)/2,T=(_+1)/2,N=(y+1)/2,C=(f+m)/4,x=(g+w)/4,A=(M+v)/4;return E>T&&E>N?E<.01?(i=0,r=.707106781,o=.707106781):(i=Math.sqrt(E),r=C/i,o=x/i):T>N?T<.01?(i=.707106781,r=0,o=.707106781):(r=Math.sqrt(T),i=C/r,o=A/r):N<.01?(i=.707106781,r=.707106781,o=0):(o=Math.sqrt(N),i=x/o,r=A/o),this.set(i,r,o,e),this}let b=Math.sqrt((v-M)*(v-M)+(g-w)*(g-w)+(m-f)*(m-f));return Math.abs(b)<.001&&(b=1),this.x=(v-M)/b,this.y=(g-w)/b,this.z=(m-f)/b,this.w=Math.acos((d+_+y-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Me(this.x,t.x,e.x),this.y=Me(this.y,t.y,e.y),this.z=Me(this.z,t.z,e.z),this.w=Me(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Me(this.x,t,e),this.y=Me(this.y,t,e),this.z=Me(this.z,t,e),this.w=Me(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Me(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},mh=class extends Bi{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Fn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Be(0,0,t,e),this.scissorTest=!1,this.viewport=new Be(0,0,t,e),this.textures=[];let r=i.count;for(let o=0;o<r;o++)this.textures[o]=new Bn({width:t,height:e,depth:i.depth}),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Fn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let o=0,l=this.textures.length;o<l;o++){let c=this.textures[o],u=c.images?c.images[0]:c.image;u.width=t,u.height=e,u.depth=i,c.isData3DTexture!==!0&&(c.isArrayTexture=u.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=t,r.image.height=e,r.image.depth=i),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let r=Object.assign({},t.textures[e].image);this.textures[e].source=new bo(r)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},en=class extends mh{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},za=class extends Bn{constructor(t=null,e=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:r},this.magFilter=tn,this.minFilter=tn,this.wrapR=Di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var gh=class extends Bn{constructor(t=null,e=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:r},this.magFilter=tn,this.minFilter=tn,this.wrapR=Di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Ae=class n{static{this.prototype.isMatrix4=!0}constructor(t,e,i,r,o,l,c,u,d,f,g,m,_,M,w,v){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,r,o,l,c,u,d,f,g,m,_,M,w,v)}set(t,e,i,r,o,l,c,u,d,f,g,m,_,M,w,v){let y=this.elements;return y[0]=t,y[4]=e,y[8]=i,y[12]=r,y[1]=o,y[5]=l,y[9]=c,y[13]=u,y[2]=d,y[6]=f,y[10]=g,y[14]=m,y[3]=_,y[7]=M,y[11]=w,y[15]=v,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,r=1/to.setFromMatrixColumn(t,0).length(),o=1/to.setFromMatrixColumn(t,1).length(),l=1/to.setFromMatrixColumn(t,2).length();return e[0]=i[0]*r,e[1]=i[1]*r,e[2]=i[2]*r,e[3]=0,e[4]=i[4]*o,e[5]=i[5]*o,e[6]=i[6]*o,e[7]=0,e[8]=i[8]*l,e[9]=i[9]*l,e[10]=i[10]*l,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,r=t.y,o=t.z,l=Math.cos(i),c=Math.sin(i),u=Math.cos(r),d=Math.sin(r),f=Math.cos(o),g=Math.sin(o);if(t.order==="XYZ"){let m=l*f,_=l*g,M=c*f,w=c*g;e[0]=u*f,e[4]=-u*g,e[8]=d,e[1]=_+M*d,e[5]=m-w*d,e[9]=-c*u,e[2]=w-m*d,e[6]=M+_*d,e[10]=l*u}else if(t.order==="YXZ"){let m=u*f,_=u*g,M=d*f,w=d*g;e[0]=m+w*c,e[4]=M*c-_,e[8]=l*d,e[1]=l*g,e[5]=l*f,e[9]=-c,e[2]=_*c-M,e[6]=w+m*c,e[10]=l*u}else if(t.order==="ZXY"){let m=u*f,_=u*g,M=d*f,w=d*g;e[0]=m-w*c,e[4]=-l*g,e[8]=M+_*c,e[1]=_+M*c,e[5]=l*f,e[9]=w-m*c,e[2]=-l*d,e[6]=c,e[10]=l*u}else if(t.order==="ZYX"){let m=l*f,_=l*g,M=c*f,w=c*g;e[0]=u*f,e[4]=M*d-_,e[8]=m*d+w,e[1]=u*g,e[5]=w*d+m,e[9]=_*d-M,e[2]=-d,e[6]=c*u,e[10]=l*u}else if(t.order==="YZX"){let m=l*u,_=l*d,M=c*u,w=c*d;e[0]=u*f,e[4]=w-m*g,e[8]=M*g+_,e[1]=g,e[5]=l*f,e[9]=-c*f,e[2]=-d*f,e[6]=_*g+M,e[10]=m-w*g}else if(t.order==="XZY"){let m=l*u,_=l*d,M=c*u,w=c*d;e[0]=u*f,e[4]=-g,e[8]=d*f,e[1]=m*g+w,e[5]=l*f,e[9]=_*g-M,e[2]=M*g-_,e[6]=c*f,e[10]=w*g+m}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Cx,t,Px)}lookAt(t,e,i){let r=this.elements;return Kn.subVectors(t,e),Kn.lengthSq()===0&&(Kn.z=1),Kn.normalize(),Os.crossVectors(i,Kn),Os.lengthSq()===0&&(Math.abs(i.z)===1?Kn.x+=1e-4:Kn.z+=1e-4,Kn.normalize(),Os.crossVectors(i,Kn)),Os.normalize(),bc.crossVectors(Kn,Os),r[0]=Os.x,r[4]=bc.x,r[8]=Kn.x,r[1]=Os.y,r[5]=bc.y,r[9]=Kn.y,r[2]=Os.z,r[6]=bc.z,r[10]=Kn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,r=e.elements,o=this.elements,l=i[0],c=i[4],u=i[8],d=i[12],f=i[1],g=i[5],m=i[9],_=i[13],M=i[2],w=i[6],v=i[10],y=i[14],b=i[3],E=i[7],T=i[11],N=i[15],C=r[0],x=r[4],A=r[8],O=r[12],D=r[1],W=r[5],H=r[9],V=r[13],Z=r[2],j=r[6],Y=r[10],K=r[14],J=r[3],nt=r[7],ht=r[11],xt=r[15];return o[0]=l*C+c*D+u*Z+d*J,o[4]=l*x+c*W+u*j+d*nt,o[8]=l*A+c*H+u*Y+d*ht,o[12]=l*O+c*V+u*K+d*xt,o[1]=f*C+g*D+m*Z+_*J,o[5]=f*x+g*W+m*j+_*nt,o[9]=f*A+g*H+m*Y+_*ht,o[13]=f*O+g*V+m*K+_*xt,o[2]=M*C+w*D+v*Z+y*J,o[6]=M*x+w*W+v*j+y*nt,o[10]=M*A+w*H+v*Y+y*ht,o[14]=M*O+w*V+v*K+y*xt,o[3]=b*C+E*D+T*Z+N*J,o[7]=b*x+E*W+T*j+N*nt,o[11]=b*A+E*H+T*Y+N*ht,o[15]=b*O+E*V+T*K+N*xt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],r=t[8],o=t[12],l=t[1],c=t[5],u=t[9],d=t[13],f=t[2],g=t[6],m=t[10],_=t[14],M=t[3],w=t[7],v=t[11],y=t[15],b=u*_-d*m,E=c*_-d*g,T=c*m-u*g,N=l*_-d*f,C=l*m-u*f,x=l*g-c*f;return e*(w*b-v*E+y*T)-i*(M*b-v*N+y*C)+r*(M*E-w*N+y*x)-o*(M*T-w*C+v*x)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],r=t[8],o=t[1],l=t[5],c=t[9],u=t[2],d=t[6],f=t[10];return e*(l*f-c*d)-i*(o*f-c*u)+r*(o*d-l*u)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let r=this.elements;return t.isVector3?(r[12]=t.x,r[13]=t.y,r[14]=t.z):(r[12]=t,r[13]=e,r[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],r=t[2],o=t[3],l=t[4],c=t[5],u=t[6],d=t[7],f=t[8],g=t[9],m=t[10],_=t[11],M=t[12],w=t[13],v=t[14],y=t[15],b=e*c-i*l,E=e*u-r*l,T=e*d-o*l,N=i*u-r*c,C=i*d-o*c,x=r*d-o*u,A=f*w-g*M,O=f*v-m*M,D=f*y-_*M,W=g*v-m*w,H=g*y-_*w,V=m*y-_*v,Z=b*V-E*H+T*W+N*D-C*O+x*A;if(Z===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let j=1/Z;return t[0]=(c*V-u*H+d*W)*j,t[1]=(r*H-i*V-o*W)*j,t[2]=(w*x-v*C+y*N)*j,t[3]=(m*C-g*x-_*N)*j,t[4]=(u*D-l*V-d*O)*j,t[5]=(e*V-r*D+o*O)*j,t[6]=(v*T-M*x-y*E)*j,t[7]=(f*x-m*T+_*E)*j,t[8]=(l*H-c*D+d*A)*j,t[9]=(i*D-e*H-o*A)*j,t[10]=(M*C-w*T+y*b)*j,t[11]=(g*T-f*C-_*b)*j,t[12]=(c*O-l*W-u*A)*j,t[13]=(e*W-i*O+r*A)*j,t[14]=(w*E-M*N-v*b)*j,t[15]=(f*N-g*E+m*b)*j,this}scale(t){let e=this.elements,i=t.x,r=t.y,o=t.z;return e[0]*=i,e[4]*=r,e[8]*=o,e[1]*=i,e[5]*=r,e[9]*=o,e[2]*=i,e[6]*=r,e[10]*=o,e[3]*=i,e[7]*=r,e[11]*=o,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],r=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,r))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),r=Math.sin(e),o=1-i,l=t.x,c=t.y,u=t.z,d=o*l,f=o*c;return this.set(d*l+i,d*c-r*u,d*u+r*c,0,d*c+r*u,f*c+i,f*u-r*l,0,d*u-r*c,f*u+r*l,o*u*u+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,r,o,l){return this.set(1,i,o,0,t,1,l,0,e,r,1,0,0,0,0,1),this}compose(t,e,i){let r=this.elements,o=e._x,l=e._y,c=e._z,u=e._w,d=o+o,f=l+l,g=c+c,m=o*d,_=o*f,M=o*g,w=l*f,v=l*g,y=c*g,b=u*d,E=u*f,T=u*g,N=i.x,C=i.y,x=i.z;return r[0]=(1-(w+y))*N,r[1]=(_+T)*N,r[2]=(M-E)*N,r[3]=0,r[4]=(_-T)*C,r[5]=(1-(m+y))*C,r[6]=(v+b)*C,r[7]=0,r[8]=(M+E)*x,r[9]=(v-b)*x,r[10]=(1-(m+w))*x,r[11]=0,r[12]=t.x,r[13]=t.y,r[14]=t.z,r[15]=1,this}decompose(t,e,i){let r=this.elements;t.x=r[12],t.y=r[13],t.z=r[14];let o=this.determinantAffine();if(o===0)return i.set(1,1,1),e.identity(),this;let l=to.set(r[0],r[1],r[2]).length(),c=to.set(r[4],r[5],r[6]).length(),u=to.set(r[8],r[9],r[10]).length();o<0&&(l=-l),vi.copy(this);let d=1/l,f=1/c,g=1/u;return vi.elements[0]*=d,vi.elements[1]*=d,vi.elements[2]*=d,vi.elements[4]*=f,vi.elements[5]*=f,vi.elements[6]*=f,vi.elements[8]*=g,vi.elements[9]*=g,vi.elements[10]*=g,e.setFromRotationMatrix(vi),i.x=l,i.y=c,i.z=u,this}makePerspective(t,e,i,r,o,l,c=di,u=!1){let d=this.elements,f=2*o/(e-t),g=2*o/(i-r),m=(e+t)/(e-t),_=(i+r)/(i-r),M,w;if(u)M=o/(l-o),w=l*o/(l-o);else if(c===di)M=-(l+o)/(l-o),w=-2*l*o/(l-o);else if(c===yo)M=-l/(l-o),w=-l*o/(l-o);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+c);return d[0]=f,d[4]=0,d[8]=m,d[12]=0,d[1]=0,d[5]=g,d[9]=_,d[13]=0,d[2]=0,d[6]=0,d[10]=M,d[14]=w,d[3]=0,d[7]=0,d[11]=-1,d[15]=0,this}makeOrthographic(t,e,i,r,o,l,c=di,u=!1){let d=this.elements,f=2/(e-t),g=2/(i-r),m=-(e+t)/(e-t),_=-(i+r)/(i-r),M,w;if(u)M=1/(l-o),w=l/(l-o);else if(c===di)M=-2/(l-o),w=-(l+o)/(l-o);else if(c===yo)M=-1/(l-o),w=-o/(l-o);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+c);return d[0]=f,d[4]=0,d[8]=0,d[12]=m,d[1]=0,d[5]=g,d[9]=0,d[13]=_,d[2]=0,d[6]=0,d[10]=M,d[14]=w,d[3]=0,d[7]=0,d[11]=0,d[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let r=0;r<16;r++)if(e[r]!==i[r])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},to=new z,vi=new Ae,Cx=new z(0,0,0),Px=new z(1,1,1),Os=new z,bc=new z,Kn=new z,Dm=new Ae,Um=new fi,Si=class n{constructor(t=0,e=0,i=0,r=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=r}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,r=this._order){return this._x=t,this._y=e,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let r=t.elements,o=r[0],l=r[4],c=r[8],u=r[1],d=r[5],f=r[9],g=r[2],m=r[6],_=r[10];switch(e){case"XYZ":this._y=Math.asin(Me(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-f,_),this._z=Math.atan2(-l,o)):(this._x=Math.atan2(m,d),this._z=0);break;case"YXZ":this._x=Math.asin(-Me(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(c,_),this._z=Math.atan2(u,d)):(this._y=Math.atan2(-g,o),this._z=0);break;case"ZXY":this._x=Math.asin(Me(m,-1,1)),Math.abs(m)<.9999999?(this._y=Math.atan2(-g,_),this._z=Math.atan2(-l,d)):(this._y=0,this._z=Math.atan2(u,o));break;case"ZYX":this._y=Math.asin(-Me(g,-1,1)),Math.abs(g)<.9999999?(this._x=Math.atan2(m,_),this._z=Math.atan2(u,o)):(this._x=0,this._z=Math.atan2(-l,d));break;case"YZX":this._z=Math.asin(Me(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(-f,d),this._y=Math.atan2(-g,o)):(this._x=0,this._y=Math.atan2(c,_));break;case"XZY":this._z=Math.asin(-Me(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(m,d),this._y=Math.atan2(c,o)):(this._x=Math.atan2(-f,_),this._y=0);break;default:re("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Dm.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Dm,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Um.setFromEuler(this),this.setFromQuaternion(Um,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Si.DEFAULT_ORDER="XYZ";var wo=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Rx=0,Om=new z,eo=new fi,us=new Ae,wc=new z,ya=new z,Ix=new z,Lx=new fi,Fm=new z(1,0,0),Bm=new z(0,1,0),zm=new z(0,0,1),km={type:"added"},Nx={type:"removed"},no={type:"childadded",child:null},Nd={type:"childremoved",child:null},Dd=!0,Ud=!0,Rn=class n extends Bi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Rx++}),this.uuid=ws(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new z,e=new Si,i=new fi,r=new z(1,1,1);function o(){i.setFromEuler(e,!1)}function l(){e.setFromQuaternion(i,void 0,!1)}e._onChange(o),i._onChange(l),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Ae},normalMatrix:{value:new ce}}),this.matrix=new Ae,this.matrixWorld=new Ae,this.matrixAutoUpdate=Dd,this.matrixWorldAutoUpdate=Ud,this.matrixWorldNeedsUpdate=!1,this.layers=new wo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return eo.setFromAxisAngle(t,e),this.quaternion.multiply(eo),this}rotateOnWorldAxis(t,e){return eo.setFromAxisAngle(t,e),this.quaternion.premultiply(eo),this}rotateX(t){return this.rotateOnAxis(Fm,t)}rotateY(t){return this.rotateOnAxis(Bm,t)}rotateZ(t){return this.rotateOnAxis(zm,t)}translateOnAxis(t,e){return Om.copy(t).applyQuaternion(this.quaternion),this.position.add(Om.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Fm,t)}translateY(t){return this.translateOnAxis(Bm,t)}translateZ(t){return this.translateOnAxis(zm,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(us.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?wc.copy(t):wc.set(t,e,i);let r=this.parent;this.updateWorldMatrix(!0,!1),ya.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?us.lookAt(ya,wc,this.up):us.lookAt(wc,ya,this.up),this.quaternion.setFromRotationMatrix(us),r&&(us.extractRotation(r.matrixWorld),eo.setFromRotationMatrix(us),this.quaternion.premultiply(eo.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(ne("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(km),no.child=t,this.dispatchEvent(no),no.child=null):ne("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Nx),Nd.child=t,this.dispatchEvent(Nd),Nd.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),us.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),us.multiply(t.parent.matrixWorld)),t.applyMatrix4(us),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(km),no.child=t,this.dispatchEvent(no),no.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,r=this.children.length;i<r;i++){let l=this.children[i].getObjectByProperty(t,e);if(l!==void 0)return l}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let r=this.children;for(let o=0,l=r.length;o<l;o++)r[o].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ya,t,Ix),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ya,Lx,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,r=e.length;i<r;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,r=e.length;i<r;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,r=t.z,o=this.matrix.elements;o[12]+=e-o[0]*e-o[4]*i-o[8]*r,o[13]+=i-o[1]*e-o[5]*i-o[9]*r,o[14]+=r-o[2]*e-o[6]*i-o[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,r=e.length;i<r;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let r=this.parent;if(t===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let o=this.children;for(let l=0,c=o.length;l<c;l++)o[l].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type="InstancedMesh",r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(c=>({...c,boundingBox:c.boundingBox?c.boundingBox.toJSON():void 0,boundingSphere:c.boundingSphere?c.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(c=>({...c})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(t),r.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function o(c,u){return c[u.uuid]===void 0&&(c[u.uuid]=u.toJSON(t)),u.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=o(t.geometries,this.geometry);let c=this.geometry.parameters;if(c!==void 0&&c.shapes!==void 0){let u=c.shapes;if(Array.isArray(u))for(let d=0,f=u.length;d<f;d++){let g=u[d];o(t.shapes,g)}else o(t.shapes,u)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(t.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let c=[];for(let u=0,d=this.material.length;u<d;u++)c.push(o(t.materials,this.material[u]));r.material=c}else r.material=o(t.materials,this.material);if(this.children.length>0){r.children=[];for(let c=0;c<this.children.length;c++)r.children.push(this.children[c].toJSON(t).object)}if(this.animations.length>0){r.animations=[];for(let c=0;c<this.animations.length;c++){let u=this.animations[c];r.animations.push(o(t.animations,u))}}if(e){let c=l(t.geometries),u=l(t.materials),d=l(t.textures),f=l(t.images),g=l(t.shapes),m=l(t.skeletons),_=l(t.animations),M=l(t.nodes);c.length>0&&(i.geometries=c),u.length>0&&(i.materials=u),d.length>0&&(i.textures=d),f.length>0&&(i.images=f),g.length>0&&(i.shapes=g),m.length>0&&(i.skeletons=m),_.length>0&&(i.animations=_),M.length>0&&(i.nodes=M)}return i.object=r,i;function l(c){let u=[];for(let d in c){let f=c[d];delete f.metadata,u.push(f)}return u}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let r=t.children[i];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Ui('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Dd}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Ui('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Dd=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Ui('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ud}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Ui('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ud=t}};Rn.DEFAULT_UP=new z(0,1,0);var de=class extends Rn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Dx={type:"move"},To=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new de,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new de,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new de,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let r=null,o=null,l=null,c=this._targetRay,u=this._grip,d=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(d&&t.hand){l=!0;for(let w of t.hand.values()){let v=e.getJointPose(w,i),y=this._getHandJoint(d,w);v!==null&&(y.matrix.fromArray(v.transform.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale),y.matrixWorldNeedsUpdate=!0,y.jointRadius=v.radius),y.visible=v!==null}let f=d.joints["index-finger-tip"],g=d.joints["thumb-tip"],m=f.position.distanceTo(g.position),_=.02,M=.005;d.inputState.pinching&&m>_+M?(d.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!d.inputState.pinching&&m<=_-M&&(d.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else u!==null&&t.gripSpace&&(o=e.getPose(t.gripSpace,i),o!==null&&(u.matrix.fromArray(o.transform.matrix),u.matrix.decompose(u.position,u.quaternion,u.scale),u.matrixWorldNeedsUpdate=!0,o.linearVelocity?(u.hasLinearVelocity=!0,u.linearVelocity.copy(o.linearVelocity)):u.hasLinearVelocity=!1,o.angularVelocity?(u.hasAngularVelocity=!0,u.angularVelocity.copy(o.angularVelocity)):u.hasAngularVelocity=!1,u.eventsEnabled&&u.dispatchEvent({type:"gripUpdated",data:t,target:this})));c!==null&&(r=e.getPose(t.targetRaySpace,i),r===null&&o!==null&&(r=o),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,this.dispatchEvent(Dx)))}return c!==null&&(c.visible=r!==null),u!==null&&(u.visible=o!==null),d!==null&&(d.visible=l!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new de;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Qg={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},xi={h:0,s:0,l:0},_r={h:0,s:0,l:0};function Od(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var jt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let r=t;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ln){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,we.colorSpaceToWorking(this,e),this}setRGB(t,e,i,r=we.workingColorSpace){return this.r=t,this.g=e,this.b=i,we.colorSpaceToWorking(this,r),this}setHSL(t,e,i,r=we.workingColorSpace){if(t=Uf(t,1),e=Me(e,0,1),i=Me(i,0,1),e===0)this.r=this.g=this.b=i;else{let o=i<=.5?i*(1+e):i+e-i*e,l=2*i-o;this.r=Od(l,o,t+1/3),this.g=Od(l,o,t),this.b=Od(l,o,t-1/3)}return we.colorSpaceToWorking(this,r),this}setStyle(t,e=ln){function i(o){o!==void 0&&parseFloat(o)<1&&re("Color: Alpha component of "+t+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(t)){let o,l=r[1],c=r[2];switch(l){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(c))return i(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,e);if(o=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(c))return i(o[4]),this.setRGB(Math.min(100,parseFloat(o[1]))/100,Math.min(100,parseFloat(o[2]))/100,Math.min(100,parseFloat(o[3]))/100,e);break;case"hsl":case"hsla":if(o=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(c))return i(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,e);break;default:re("Color: Unknown color model "+t)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(t)){let o=r[1],l=o.length;if(l===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,e);if(l===6)return this.setHex(parseInt(o,16),e);re("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ln){let i=Qg[t.toLowerCase()];return i!==void 0?this.setHex(i,e):re("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=gs(t.r),this.g=gs(t.g),this.b=gs(t.b),this}copyLinearToSRGB(t){return this.r=vo(t.r),this.g=vo(t.g),this.b=vo(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ln){return we.workingToColorSpace(Cn.copy(this),t),Math.round(Me(Cn.r*255,0,255))*65536+Math.round(Me(Cn.g*255,0,255))*256+Math.round(Me(Cn.b*255,0,255))}getHexString(t=ln){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=we.workingColorSpace){we.workingToColorSpace(Cn.copy(this),e);let i=Cn.r,r=Cn.g,o=Cn.b,l=Math.max(i,r,o),c=Math.min(i,r,o),u,d,f=(c+l)/2;if(c===l)u=0,d=0;else{let g=l-c;switch(d=f<=.5?g/(l+c):g/(2-l-c),l){case i:u=(r-o)/g+(r<o?6:0);break;case r:u=(o-i)/g+2;break;case o:u=(i-r)/g+4;break}u/=6}return t.h=u,t.s=d,t.l=f,t}getRGB(t,e=we.workingColorSpace){return we.workingToColorSpace(Cn.copy(this),e),t.r=Cn.r,t.g=Cn.g,t.b=Cn.b,t}getStyle(t=ln){we.workingToColorSpace(Cn.copy(this),t);let e=Cn.r,i=Cn.g,r=Cn.b;return t!==ln?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(t,e,i){return this.getHSL(xi),this.setHSL(xi.h+t,xi.s+e,xi.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(xi),t.getHSL(_r),xi.s===0&&(xi.h=_r.h),_r.s===0&&(_r.h=xi.h);let i=Ia(xi.h,_r.h,e),r=Ia(xi.s,_r.s,e),o=Ia(xi.l,_r.l,e);return this.setHSL(i,r,o),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,r=this.b,o=t.elements;return this.r=o[0]*e+o[3]*i+o[6]*r,this.g=o[1]*e+o[4]*i+o[7]*r,this.b=o[2]*e+o[5]*i+o[8]*r,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Cn=new jt;jt.NAMES=Qg;var Eo=class extends Rn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Si,this.environmentIntensity=1,this.environmentRotation=new Si,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},yi=new z,ds=new z,Fd=new z,fs=new z,io=new z,so=new z,Gm=new z,Bd=new z,zd=new z,kd=new z,Gd=new Be,Vd=new Be,Hd=new Be,Ao=class n{constructor(t=new z,e=new z,i=new z){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,r){r.subVectors(i,e),yi.subVectors(t,e),r.cross(yi);let o=r.lengthSq();return o>0?r.multiplyScalar(1/Math.sqrt(o)):r.set(0,0,0)}static getBarycoord(t,e,i,r,o){yi.subVectors(r,e),ds.subVectors(i,e),Fd.subVectors(t,e);let l=yi.dot(yi),c=yi.dot(ds),u=yi.dot(Fd),d=ds.dot(ds),f=ds.dot(Fd),g=l*d-c*c;if(g===0)return o.set(0,0,0),null;let m=1/g,_=(d*u-c*f)*m,M=(l*f-c*u)*m;return o.set(1-_-M,M,_)}static containsPoint(t,e,i,r){return this.getBarycoord(t,e,i,r,fs)===null?!1:fs.x>=0&&fs.y>=0&&fs.x+fs.y<=1}static getInterpolation(t,e,i,r,o,l,c,u){return this.getBarycoord(t,e,i,r,fs)===null?(u.x=0,u.y=0,"z"in u&&(u.z=0),"w"in u&&(u.w=0),null):(u.setScalar(0),u.addScaledVector(o,fs.x),u.addScaledVector(l,fs.y),u.addScaledVector(c,fs.z),u)}static getInterpolatedAttribute(t,e,i,r,o,l){return Gd.setScalar(0),Vd.setScalar(0),Hd.setScalar(0),Gd.fromBufferAttribute(t,e),Vd.fromBufferAttribute(t,i),Hd.fromBufferAttribute(t,r),l.setScalar(0),l.addScaledVector(Gd,o.x),l.addScaledVector(Vd,o.y),l.addScaledVector(Hd,o.z),l}static isFrontFacing(t,e,i,r){return yi.subVectors(i,e),ds.subVectors(t,e),yi.cross(ds).dot(r)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,r){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[r]),this}setFromAttributeAndIndices(t,e,i,r){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,r),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return yi.subVectors(this.c,this.b),ds.subVectors(this.a,this.b),yi.cross(ds).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,r,o){return n.getInterpolation(t,this.a,this.b,this.c,e,i,r,o)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,r=this.b,o=this.c,l,c;io.subVectors(r,i),so.subVectors(o,i),Bd.subVectors(t,i);let u=io.dot(Bd),d=so.dot(Bd);if(u<=0&&d<=0)return e.copy(i);zd.subVectors(t,r);let f=io.dot(zd),g=so.dot(zd);if(f>=0&&g<=f)return e.copy(r);let m=u*g-f*d;if(m<=0&&u>=0&&f<=0&&u-f>0)return l=u/(u-f),e.copy(i).addScaledVector(io,l);kd.subVectors(t,o);let _=io.dot(kd),M=so.dot(kd);if(M>=0&&_<=M)return e.copy(o);let w=_*d-u*M;if(w<=0&&d>=0&&M<=0)return c=d/(d-M),e.copy(i).addScaledVector(so,c);let v=f*M-_*g;if(v<=0&&g-f>=0&&_-M>=0)return Gm.subVectors(o,r),c=(g-f)/(g-f+(_-M)),e.copy(r).addScaledVector(Gm,c);let y=1/(v+w+m);return l=w*y,c=m*y,e.copy(i).addScaledVector(io,l).addScaledVector(so,c)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},zi=class{constructor(t=new z(1/0,1/0,1/0),e=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Mi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Mi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Mi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let o=i.getAttribute("position");if(e===!0&&o!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let l=0,c=o.count;l<c;l++)t.isMesh===!0?t.getVertexPosition(l,Mi):Mi.fromBufferAttribute(o,l),Mi.applyMatrix4(t.matrixWorld),this.expandByPoint(Mi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Tc.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Tc.copy(i.boundingBox)),Tc.applyMatrix4(t.matrixWorld),this.union(Tc)}let r=t.children;for(let o=0,l=r.length;o<l;o++)this.expandByObject(r[o],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Mi),Mi.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Ma),Ec.subVectors(this.max,Ma),ro.subVectors(t.a,Ma),oo.subVectors(t.b,Ma),ao.subVectors(t.c,Ma),!Wd(Ux,ro,oo,ao,Ec)))return!1;Fs.subVectors(oo,ro),Bs.subVectors(ao,oo),vr.subVectors(ro,ao);let e=[0,-Fs.z,Fs.y,0,-Bs.z,Bs.y,0,-vr.z,vr.y,Fs.z,0,-Fs.x,Bs.z,0,-Bs.x,vr.z,0,-vr.x,-Fs.y,Fs.x,0,-Bs.y,Bs.x,0,-vr.y,vr.x,0];return Wd(e,ro,oo,ao,Ec)?(Ac.crossVectors(Fs,Bs),e=[Ac.x,Ac.y,Ac.z],Wd(e,ro,oo,ao,Ec)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Mi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Mi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ps[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ps[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ps[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ps[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ps[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ps[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ps[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ps[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ps),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},ps=[new z,new z,new z,new z,new z,new z,new z,new z],Mi=new z,Tc=new zi,ro=new z,oo=new z,ao=new z,Fs=new z,Bs=new z,vr=new z,Ma=new z,Ec=new z,Ac=new z,xr=new z,Ux=[1,0,0,0,1,0,0,0,1];function Wd(n,t,e,i,r){for(let o=0,l=n.length-3;o<=l;o+=3){xr.fromArray(n,o);let c=r.x*Math.abs(xr.x)+r.y*Math.abs(xr.y)+r.z*Math.abs(xr.z),u=t.dot(xr),d=e.dot(xr),f=i.dot(xr);if(Math.max(-Math.max(u,d,f),Math.min(u,d,f))>c)return!1}return!0}var fn=new z,Cc=new ft,Ox=0,On=class extends Bi{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ox++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Nf,this.updateRanges=[],this.gpuType=ni,this.version=0,this._normalizationScale=t!==void 0?wu(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let r=0,o=this.itemSize;r<o;r++)this.array[t+r]=e.array[i+r];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Cc.fromBufferAttribute(this,e),Cc.applyMatrix3(t),this.setXY(e,Cc.x,Cc.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)fn.fromBufferAttribute(this,e),fn.applyMatrix3(t),this.setXYZ(e,fn.x,fn.y,fn.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)fn.fromBufferAttribute(this,e),fn.applyMatrix4(t),this.setXYZ(e,fn.x,fn.y,fn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)fn.fromBufferAttribute(this,e),fn.applyNormalMatrix(t),this.setXYZ(e,fn.x,fn.y,fn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)fn.fromBufferAttribute(this,e),fn.transformDirection(t),this.setXYZ(e,fn.x,fn.y,fn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=r,this}setXYZW(t,e,i,r,o){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),r=this._normalize(r),o=this._normalize(o)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=r,this.array[t+3]=o,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Of(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Ff(t,this.array)}};var ka=class extends On{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Ga=class extends On{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var xe=class extends On{constructor(t,e,i){super(new Float32Array(t),e,i)}},Fx=new zi,Sa=new z,Xd=new z,_s=class{constructor(t=new z,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Fx.setFromPoints(t).getCenter(i);let r=0;for(let o=0,l=t.length;o<l;o++)r=Math.max(r,i.distanceToSquared(t[o]));return this.radius=Math.sqrt(r),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Sa.subVectors(t,this.center);let e=Sa.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),r=(i-this.radius)*.5;this.center.addScaledVector(Sa,r/i),this.radius+=r}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Xd.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Sa.copy(t.center).add(Xd)),this.expandByPoint(Sa.copy(t.center).sub(Xd))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Bx=0,ui=new Ae,Zd=new Rn,lo=new z,jn=new zi,ba=new zi,Li=new z,Pc=new z,Rc=new z,nn=class n extends Bi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Bx++}),this.uuid=ws(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(ax(t)?Ga:ka)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let o=new ce().getNormalMatrix(t);i.applyNormalMatrix(o),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(t),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return ui.makeRotationFromQuaternion(t),this.applyMatrix4(ui),this}rotateX(t){return ui.makeRotationX(t),this.applyMatrix4(ui),this}rotateY(t){return ui.makeRotationY(t),this.applyMatrix4(ui),this}rotateZ(t){return ui.makeRotationZ(t),this.applyMatrix4(ui),this}translate(t,e,i){return ui.makeTranslation(t,e,i),this.applyMatrix4(ui),this}scale(t,e,i){return ui.makeScale(t,e,i),this.applyMatrix4(ui),this}lookAt(t){return Zd.lookAt(t),Zd.updateMatrix(),this.applyMatrix4(Zd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(lo).negate(),this.translate(lo.x,lo.y,lo.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let r=0,o=t.length;r<o;r++){let l=t[r];i.push(l.x,l.y,l.z||0)}this.setAttribute("position",new xe(i,3))}else{let i=Math.min(t.length,e.count);for(let r=0;r<i;r++){let o=t[r];e.setXYZ(r,o.x,o.y,o.z||0)}t.length>e.count&&re("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new zi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ne("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,r=e.length;i<r;i++){let o=e[i];jn.setFromBufferAttribute(o),this.morphTargetsRelative?(Pc.addVectors(this.boundingBox.min,jn.min),Rc.addVectors(this.boundingBox.max,jn.max),this.boundingBox.expandByPoint(Pc),this.boundingBox.expandByPoint(Rc)):(this.boundingBox.expandByPoint(jn.min),this.boundingBox.expandByPoint(jn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ne('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new _s);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ne("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(t){let i=this.boundingSphere.center;if(jn.setFromBufferAttribute(t),e)for(let o=0,l=e.length;o<l;o++){let c=e[o];ba.setFromBufferAttribute(c),this.morphTargetsRelative?(Pc.addVectors(jn.min,ba.min),Rc.addVectors(jn.max,ba.max),jn.expandByPoint(Pc),jn.expandByPoint(Rc)):(jn.expandByPoint(ba.min),jn.expandByPoint(ba.max))}jn.getCenter(i);let r=0;for(let o=0,l=t.count;o<l;o++)Li.fromBufferAttribute(t,o),r=Math.max(r,i.distanceToSquared(Li));if(e)for(let o=0,l=e.length;o<l;o++){let c=e[o],u=this.morphTargetsRelative;for(let d=0,f=c.count;d<f;d++)Li.fromBufferAttribute(c,d),u&&(lo.fromBufferAttribute(t,d),Li.add(lo)),r=Math.max(r,i.distanceToSquared(Li))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&ne('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){ne("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,r=e.normal,o=e.uv,l=this.getAttribute("tangent");(l===void 0||l.count!==i.count)&&(l=new On(new Float32Array(4*i.count),4),this.setAttribute("tangent",l));let c=[],u=[],d=new Uint8Array(i.count);for(let O=0;O<i.count;O++)c[O]=new z,u[O]=new z;let f=new z,g=new z,m=new z,_=new ft,M=new ft,w=new ft,v=new z,y=new z;function b(O,D,W){d[O]=d[D]=d[W]=1,f.fromBufferAttribute(i,O),g.fromBufferAttribute(i,D),m.fromBufferAttribute(i,W),_.fromBufferAttribute(o,O),M.fromBufferAttribute(o,D),w.fromBufferAttribute(o,W),g.sub(f),m.sub(f),M.sub(_),w.sub(_);let H=1/(M.x*w.y-w.x*M.y);isFinite(H)&&(v.copy(g).multiplyScalar(w.y).addScaledVector(m,-M.y).multiplyScalar(H),y.copy(m).multiplyScalar(M.x).addScaledVector(g,-w.x).multiplyScalar(H),c[O].add(v),c[D].add(v),c[W].add(v),u[O].add(y),u[D].add(y),u[W].add(y))}let E=this.groups;E.length===0&&(E=[{start:0,count:t.count}]);for(let O=0,D=E.length;O<D;++O){let W=E[O],H=W.start,V=W.count;for(let Z=H,j=Math.min(t.count,H+V);Z<j;Z+=3)b(t.getX(Z+0),t.getX(Z+1),t.getX(Z+2))}let T=new z,N=new z,C=new z,x=new z;function A(O){C.fromBufferAttribute(r,O),x.copy(C);let D=c[O];T.copy(D),T.sub(C.multiplyScalar(C.dot(D))).normalize(),T.lengthSq()===0&&(Math.abs(x.x)<.9?T.set(1,0,0):T.set(0,1,0),T.crossVectors(x,T).normalize()),N.crossVectors(x,D);let H=N.dot(u[O])<0?-1:1;l.setXYZW(O,T.x,T.y,T.z,H)}for(let O=0,D=i.count;O<D;++O)d[O]&&A(O);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new On(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let m=0,_=i.count;m<_;m++)i.setXYZ(m,0,0,0);let r=new z,o=new z,l=new z,c=new z,u=new z,d=new z,f=new z,g=new z;if(t)for(let m=0,_=t.count;m<_;m+=3){let M=t.getX(m+0),w=t.getX(m+1),v=t.getX(m+2);r.fromBufferAttribute(e,M),o.fromBufferAttribute(e,w),l.fromBufferAttribute(e,v),f.subVectors(l,o),g.subVectors(r,o),f.cross(g),c.fromBufferAttribute(i,M),u.fromBufferAttribute(i,w),d.fromBufferAttribute(i,v),c.add(f),u.add(f),d.add(f),i.setXYZ(M,c.x,c.y,c.z),i.setXYZ(w,u.x,u.y,u.z),i.setXYZ(v,d.x,d.y,d.z)}else for(let m=0,_=e.count;m<_;m+=3)r.fromBufferAttribute(e,m+0),o.fromBufferAttribute(e,m+1),l.fromBufferAttribute(e,m+2),f.subVectors(l,o),g.subVectors(r,o),f.cross(g),i.setXYZ(m+0,f.x,f.y,f.z),i.setXYZ(m+1,f.x,f.y,f.z),i.setXYZ(m+2,f.x,f.y,f.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Li.fromBufferAttribute(t,e),Li.normalize(),t.setXYZ(e,Li.x,Li.y,Li.z)}toNonIndexed(){function t(c,u){let d=c.array,f=c.itemSize,g=c.normalized,m=new d.constructor(u.length*f),_=0,M=0;for(let w=0,v=u.length;w<v;w++){c.isInterleavedBufferAttribute?_=u[w]*c.data.stride+c.offset:_=u[w]*f;for(let y=0;y<f;y++)m[M++]=d[_++]}return new On(m,f,g)}if(this.index===null)return re("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,r=this.attributes;for(let c in r){let u=r[c],d=t(u,i);e.setAttribute(c,d)}let o=this.morphAttributes;for(let c in o){let u=[],d=o[c];for(let f=0,g=d.length;f<g;f++){let m=d[f],_=t(m,i);u.push(_)}e.morphAttributes[c]=u}e.morphTargetsRelative=this.morphTargetsRelative;let l=this.groups;for(let c=0,u=l.length;c<u;c++){let d=l[c];e.addGroup(d.start,d.count,d.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let u=this.parameters;for(let d in u)u[d]!==void 0&&(t[d]=u[d]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let u in i){let d=i[u];t.data.attributes[u]=d.toJSON(t.data)}let r={},o=!1;for(let u in this.morphAttributes){let d=this.morphAttributes[u],f=[];for(let g=0,m=d.length;g<m;g++){let _=d[g];f.push(_.toJSON(t.data))}f.length>0&&(r[u]=f,o=!0)}o&&(t.data.morphAttributes=r,t.data.morphTargetsRelative=this.morphTargetsRelative);let l=this.groups;l.length>0&&(t.data.groups=JSON.parse(JSON.stringify(l)));let c=this.boundingSphere;return c!==null&&(t.data.boundingSphere=c.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let r=t.attributes;for(let d in r){let f=r[d];this.setAttribute(d,f.clone(e))}let o=t.morphAttributes;for(let d in o){let f=[],g=o[d];for(let m=0,_=g.length;m<_;m++)f.push(g[m].clone(e));this.morphAttributes[d]=f}this.morphTargetsRelative=t.morphTargetsRelative;let l=t.groups;for(let d=0,f=l.length;d<f;d++){let g=l[d];this.addGroup(g.start,g.count,g.materialIndex)}let c=t.boundingBox;c!==null&&(this.boundingBox=c.clone());let u=t.boundingSphere;return u!==null&&(this.boundingSphere=u.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},_h=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Nf,this.updateRanges=[],this.version=0,this.uuid=ws()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let r=0,o=this.stride;r<o;r++)this.array[t+r]=e.array[i+r];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Vm(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let i=new this.array.constructor(t.arrayBuffers[e]),r=new this.constructor(i,this.stride);return r.setUsage(this.usage),r}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Vm(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function Vm(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=ws()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}var Dn=new z,Va=class n{constructor(t,e,i,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=r,this._normalizationScale=t!==void 0?wu(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)Dn.fromBufferAttribute(this,e),Dn.applyMatrix4(t),this.setXYZ(e,Dn.x,Dn.y,Dn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Dn.fromBufferAttribute(this,e),Dn.applyNormalMatrix(t),this.setXYZ(e,Dn.x,Dn.y,Dn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Dn.fromBufferAttribute(this,e),Dn.transformDirection(t),this.setXYZ(e,Dn.x,Dn.y,Dn.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=r,this}setXYZW(t,e,i,r,o){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),r=this._normalize(r),o=this._normalize(o)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=r,this.data.array[t+3]=o,this}clone(t){if(t===void 0){Ba("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let r=i*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)e.push(this.data.array[r+o])}return new On(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new n(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Ba("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let r=i*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)e.push(this.data.array[r+o])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Of(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Ff(t,this.data.array)}},qd=new z,zx=new z,kx=new ce,Un=class{constructor(t=new z(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,r){return this.normal.set(t,e,i),this.constant=r,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let r=qd.subVectors(i,e).cross(zx.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(r,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let r=t.delta(qd),o=this.normal.dot(r);if(o===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let l=-(t.start.dot(this.normal)+this.constant)/o;return i===!0&&(l<0||l>1)?null:e.copy(t.start).addScaledVector(r,l)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||kx.getNormalMatrix(t),r=this.coplanarPoint(qd).applyMatrix4(t),o=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(o),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Gx=0,ki=class extends Bi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Gx++}),this.uuid=ws(),this.name="",this.type="Material",this.blending=zo,this.side=Xs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=xf,this.blendDst=yf,this.blendEquation=Ir,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new jt(0,0,0),this.blendAlpha=0,this.depthFunc=xo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Hg,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ih,this.stencilZFail=ih,this.stencilZPass=ih,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){re(`Material: parameter '${e}' has value of undefined.`);continue}let r=this[e];if(r===void 0){re(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(o=>o.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}if(e){let o=r(t.textures),l=r(t.images);o.length>0&&(i.textures=o),l.length>0&&(i.images=l)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new jt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new Un().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new ft().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ft().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let r=e.length;i=new Array(r);for(let o=0;o!==r;++o)i[o]=e[o].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Sr=class extends ki{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new jt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},co,wa=new z,ho=new z,uo=new z,fo=new ft,Ta=new ft,t_=new Ae,Ic=new z,Ea=new z,Lc=new z,Hm=new ft,Yd=new ft,Wm=new ft,Co=class extends Rn{constructor(t=new Sr){if(super(),this.isSprite=!0,this.type="Sprite",co===void 0){co=new nn;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new _h(e,5);co.setIndex([0,1,2,0,2,3]),co.setAttribute("position",new Va(i,3,0,!1)),co.setAttribute("uv",new Va(i,2,3,!1))}this.geometry=co,this.material=t,this.center=new ft(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&ne('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ho.setFromMatrixScale(this.matrixWorld),t_.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),uo.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ho.multiplyScalar(-uo.z);let i=this.material.rotation,r,o;i!==0&&(o=Math.cos(i),r=Math.sin(i));let l=this.center;Nc(Ic.set(-.5,-.5,0),uo,l,ho,r,o),Nc(Ea.set(.5,-.5,0),uo,l,ho,r,o),Nc(Lc.set(.5,.5,0),uo,l,ho,r,o),Hm.set(0,0),Yd.set(1,0),Wm.set(1,1);let c=t.ray.intersectTriangle(Ic,Ea,Lc,!1,wa);if(c===null&&(Nc(Ea.set(-.5,.5,0),uo,l,ho,r,o),Yd.set(0,1),c=t.ray.intersectTriangle(Ic,Lc,Ea,!1,wa),c===null))return;let u=t.ray.origin.distanceTo(wa);u<t.near||u>t.far||e.push({distance:u,point:wa.clone(),uv:Ao.getInterpolation(wa,Ic,Ea,Lc,Hm,Yd,Wm,new ft),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this.count=t.count,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e.object.count=this.count,e}};function Nc(n,t,e,i,r,o){fo.subVectors(n,e).addScalar(.5).multiply(i),r!==void 0?(Ta.x=o*fo.x-r*fo.y,Ta.y=r*fo.x+o*fo.y):Ta.copy(fo),n.copy(t),n.x+=Ta.x,n.y+=Ta.y,n.applyMatrix4(t_)}var ms=new z,Jd=new z,Dc=new z,Uc=new z,Po=class{constructor(t=new z,e=new z(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ms)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ms.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ms.copy(this.origin).addScaledVector(this.direction,e),ms.distanceToSquared(t))}distanceSqToSegment(t,e,i,r){Jd.copy(t).add(e).multiplyScalar(.5),Dc.copy(e).sub(t).normalize(),Uc.copy(this.origin).sub(Jd);let o=t.distanceTo(e)*.5,l=-this.direction.dot(Dc),c=Uc.dot(this.direction),u=-Uc.dot(Dc),d=Uc.lengthSq(),f=Math.abs(1-l*l),g,m,_,M;if(f>0)if(g=l*u-c,m=l*c-u,M=o*f,g>=0)if(m>=-M)if(m<=M){let w=1/f;g*=w,m*=w,_=g*(g+l*m+2*c)+m*(l*g+m+2*u)+d}else m=o,g=Math.max(0,-(l*m+c)),_=-g*g+m*(m+2*u)+d;else m=-o,g=Math.max(0,-(l*m+c)),_=-g*g+m*(m+2*u)+d;else m<=-M?(g=Math.max(0,-(-l*o+c)),m=g>0?-o:Math.min(Math.max(-o,-u),o),_=-g*g+m*(m+2*u)+d):m<=M?(g=0,m=Math.min(Math.max(-o,-u),o),_=m*(m+2*u)+d):(g=Math.max(0,-(l*o+c)),m=g>0?o:Math.min(Math.max(-o,-u),o),_=-g*g+m*(m+2*u)+d);else m=l>0?-o:o,g=Math.max(0,-(l*m+c)),_=-g*g+m*(m+2*u)+d;return i&&i.copy(this.origin).addScaledVector(this.direction,g),r&&r.copy(Jd).addScaledVector(Dc,m),_}intersectSphere(t,e){if(t.radius<0)return null;ms.subVectors(t.center,this.origin);let i=ms.dot(this.direction),r=ms.dot(ms)-i*i,o=t.radius*t.radius;if(r>o)return null;let l=Math.sqrt(o-r),c=i-l,u=i+l;return u<0?null:c<0?this.at(u,e):this.at(c,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,r,o,l,c,u,d=1/this.direction.x,f=1/this.direction.y,g=1/this.direction.z,m=this.origin;return d>=0?(i=(t.min.x-m.x)*d,r=(t.max.x-m.x)*d):(i=(t.max.x-m.x)*d,r=(t.min.x-m.x)*d),f>=0?(o=(t.min.y-m.y)*f,l=(t.max.y-m.y)*f):(o=(t.max.y-m.y)*f,l=(t.min.y-m.y)*f),i>l||o>r||((o>i||isNaN(i))&&(i=o),(l<r||isNaN(r))&&(r=l),g>=0?(c=(t.min.z-m.z)*g,u=(t.max.z-m.z)*g):(c=(t.max.z-m.z)*g,u=(t.min.z-m.z)*g),i>u||c>r)||((c>i||i!==i)&&(i=c),(u<r||r!==r)&&(r=u),r<0)?null:this.at(i>=0?i:r,e)}intersectsBox(t){return this.intersectBox(t,ms)!==null}intersectTriangle(t,e,i,r,o){let l=this.origin,c=this.direction,u=c.x,d=c.y,f=c.z,g=t.x-l.x,m=t.y-l.y,_=t.z-l.z,M=e.x-l.x,w=e.y-l.y,v=e.z-l.z,y=i.x-l.x,b=i.y-l.y,E=i.z-l.z,T=Math.abs(u),N=Math.abs(d),C=Math.abs(f),x,A,O,D,W,H,V,Z,j,Y,K,J;if(T>=N&&T>=C?(O=u,H=g,j=M,J=y,u>=0?(x=d,A=f,D=m,W=_,V=w,Z=v,Y=b,K=E):(x=f,A=d,D=_,W=m,V=v,Z=w,Y=E,K=b)):N>=C?(O=d,H=m,j=w,J=b,d>=0?(x=f,A=u,D=_,W=g,V=v,Z=M,Y=E,K=y):(x=u,A=f,D=g,W=_,V=M,Z=v,Y=y,K=E)):(O=f,H=_,j=v,J=E,f>=0?(x=u,A=d,D=g,W=m,V=M,Z=w,Y=y,K=b):(x=d,A=u,D=m,W=g,V=w,Z=M,Y=b,K=y)),O===0)return null;let nt=x/O,ht=A/O,xt=1/O,bt=D-nt*H,Bt=W-ht*H,et=V-nt*j,Tt=Z-ht*j,zt=Y-nt*J,$t=K-ht*J,Dt=zt*Tt-$t*et,Jt=bt*$t-Bt*zt,Ue=et*Bt-Tt*bt;if(r){if(Dt<0||Jt<0||Ue<0)return null}else if((Dt<0||Jt<0||Ue<0)&&(Dt>0||Jt>0||Ue>0))return null;let Kt=Dt+Jt+Ue;if(Kt===0)return null;let pe=xt*(Dt*H+Jt*j+Ue*J);return(Kt>0?pe<0:pe>0)?null:this.at(pe/Kt,o)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Wn=class extends ki{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new jt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Si,this.combine=Mf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Xm=new Ae,yr=new Po,Oc=new _s,Zm=new z,Fc=new z,Bc=new z,zc=new z,qm=new z,Ym=new z,Jm=new z,kc=new ft,Gc=new ft,Vc=new ft,$d=new Be,Hc=new Be,$m=new z,Wc=new z,Ne=class extends Rn{constructor(t=new nn,e=new Wn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let r=e[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,l=r.length;o<l;o++){let c=r[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[c]=o}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,i){let r=this.geometry,o=r.attributes[t],l=r.morphAttributes[t],c=r.morphTargetsRelative;i.fromBufferAttribute(o,e);let u=this.morphTargetInfluences;if(l&&u){Hc.setScalar(0);for(let d=0,f=l.length;d<f;d++){let g=u[d];g!==0&&($d.fromBufferAttribute(l[d],e),c?Hc.addScaledVector($d,g):Hc.addScaledVector($d.sub(i),g))}i.add(Hc)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,r=this.material,o=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Oc.copy(i.boundingSphere),Oc.applyMatrix4(o),yr.copy(t.ray).recast(t.near),!(Oc.containsPoint(yr.origin)===!1&&(yr.intersectSphere(Oc,Zm)===null||yr.origin.distanceToSquared(Zm)>(t.far-t.near)**2))&&(Xm.copy(o).invert(),yr.copy(t.ray).applyMatrix4(Xm),!(i.boundingBox!==null&&yr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,yr)))}_computeIntersections(t,e,i){let r,o=this.geometry,l=this.material,c=o.index,u=o.attributes.position,d=o.attributes.uv,f=o.attributes.uv1,g=o.attributes.normal,m=o.groups,_=o.drawRange;if(c!==null)if(Array.isArray(l))for(let M=0,w=m.length;M<w;M++){let v=m[M],y=l[v.materialIndex],b=Math.max(v.start,_.start),E=Math.min(c.count,Math.min(v.start+v.count,_.start+_.count));for(let T=b,N=E;T<N;T+=3){let C=c.getX(T),x=c.getX(T+1),A=c.getX(T+2);r=Xc(this,y,t,i,d,f,g,C,x,A),r&&(r.faceIndex=Math.floor(T/3),r.face.materialIndex=v.materialIndex,e.push(r))}}else{let M=Math.max(0,_.start),w=Math.min(c.count,_.start+_.count);for(let v=M,y=w;v<y;v+=3){let b=c.getX(v),E=c.getX(v+1),T=c.getX(v+2);r=Xc(this,l,t,i,d,f,g,b,E,T),r&&(r.faceIndex=Math.floor(v/3),e.push(r))}}else if(u!==void 0)if(Array.isArray(l))for(let M=0,w=m.length;M<w;M++){let v=m[M],y=l[v.materialIndex],b=Math.max(v.start,_.start),E=Math.min(u.count,Math.min(v.start+v.count,_.start+_.count));for(let T=b,N=E;T<N;T+=3){let C=T,x=T+1,A=T+2;r=Xc(this,y,t,i,d,f,g,C,x,A),r&&(r.faceIndex=Math.floor(T/3),r.face.materialIndex=v.materialIndex,e.push(r))}}else{let M=Math.max(0,_.start),w=Math.min(u.count,_.start+_.count);for(let v=M,y=w;v<y;v+=3){let b=v,E=v+1,T=v+2;r=Xc(this,l,t,i,d,f,g,b,E,T),r&&(r.faceIndex=Math.floor(v/3),e.push(r))}}}};function Vx(n,t,e,i,r,o,l,c){let u;if(t.side===Mn?u=i.intersectTriangle(l,o,r,!0,c):u=i.intersectTriangle(r,o,l,t.side===Xs,c),u===null)return null;Wc.copy(c),Wc.applyMatrix4(n.matrixWorld);let d=e.ray.origin.distanceTo(Wc);return d<e.near||d>e.far?null:{distance:d,point:Wc.clone(),object:n}}function Xc(n,t,e,i,r,o,l,c,u,d){n.getVertexAttribute("position",c,Fc),n.getVertexAttribute("position",u,Bc),n.getVertexAttribute("position",d,zc);let f=Vx(n,t,e,i,Fc,Bc,zc,$m);if(f){let g=new z;Ao.getBarycoord($m,Fc,Bc,zc,g),r&&(n.getVertexAttribute("uv",c,kc),n.getVertexAttribute("uv",u,Gc),n.getVertexAttribute("uv",d,Vc),f.uv=new ft().addScaledVector(kc,g.x).addScaledVector(Gc,g.y).addScaledVector(Vc,g.z)),o&&(n.getVertexAttribute("uv1",c,kc),n.getVertexAttribute("uv1",u,Gc),n.getVertexAttribute("uv1",d,Vc),f.uv1=new ft().addScaledVector(kc,g.x).addScaledVector(Gc,g.y).addScaledVector(Vc,g.z)),l&&(n.getVertexAttribute("normal",c,qm),n.getVertexAttribute("normal",u,Ym),n.getVertexAttribute("normal",d,Jm),f.normal=new z().addScaledVector(qm,g.x).addScaledVector(Ym,g.y).addScaledVector(Jm,g.z),f.normal.dot(i.direction)>0&&f.normal.multiplyScalar(-1));let m={a:c,b:u,c:d,normal:new z,materialIndex:0};Ao.getNormal(Fc,Bc,zc,m.normal),f.face=m,f.barycoord=g}return f}var Ha=class extends Bn{constructor(t=null,e=1,i=1,r,o,l,c,u,d=tn,f=tn,g,m){super(null,l,c,u,d,f,r,o,g,m),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Wa=class extends On{constructor(t,e,i,r=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},po=new Ae,Km=new Ae,Zc=[],jm=new zi,Hx=new Ae,Aa=new Ne,Ca=new _s,br=class extends Ne{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Wa(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,Hx)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new zi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,po),jm.copy(t.boundingBox).applyMatrix4(po),this.boundingBox.union(jm)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new _s),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,po),Ca.copy(t.boundingSphere).applyMatrix4(po),this.boundingSphere.union(Ca)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,r=this.morphTexture.source.data.data,o=i.length+1,l=t*o+1;for(let c=0;c<i.length;c++)i[c]=r[l+c]}raycast(t,e){let i=this.matrixWorld,r=this.count;if(Aa.geometry=this.geometry,Aa.material=this.material,Aa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ca.copy(this.boundingSphere),Ca.applyMatrix4(i),t.ray.intersectsSphere(Ca)!==!1))for(let o=0;o<r;o++){this.getMatrixAt(o,po),Km.multiplyMatrices(i,po),Aa.matrixWorld=Km,Aa.raycast(t,Zc);for(let l=0,c=Zc.length;l<c;l++){let u=Zc[l];u.instanceId=o,u.object=this,e.push(u)}Zc.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Wa(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new Ha(new Float32Array(r*this.count),r,this.count,Hh,ni));let o=this.morphTexture.source.data.data,l=0;for(let d=0;d<i.length;d++)l+=i[d];let c=this.geometry.morphTargetsRelative?1:1-l,u=r*t;return o[u]=c,o.set(i,u+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Mr=new _s,Wx=new ft(.5,.5),qc=new z,ks=class{constructor(t=new Un,e=new Un,i=new Un,r=new Un,o=new Un,l=new Un){this.planes=[t,e,i,r,o,l]}set(t,e,i,r,o,l){let c=this.planes;return c[0].copy(t),c[1].copy(e),c[2].copy(i),c[3].copy(r),c[4].copy(o),c[5].copy(l),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=di,i=!1){let r=this.planes,o=t.elements,l=o[0],c=o[1],u=o[2],d=o[3],f=o[4],g=o[5],m=o[6],_=o[7],M=o[8],w=o[9],v=o[10],y=o[11],b=o[12],E=o[13],T=o[14],N=o[15];if(r[0].setComponents(d-l,_-f,y-M,N-b).normalize(),r[1].setComponents(d+l,_+f,y+M,N+b).normalize(),r[2].setComponents(d+c,_+g,y+w,N+E).normalize(),r[3].setComponents(d-c,_-g,y-w,N-E).normalize(),i)r[4].setComponents(u,m,v,T).normalize(),r[5].setComponents(d-u,_-m,y-v,N-T).normalize();else if(r[4].setComponents(d-u,_-m,y-v,N-T).normalize(),e===di)r[5].setComponents(d+u,_+m,y+v,N+T).normalize();else if(e===yo)r[5].setComponents(u,m,v,T).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Mr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Mr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Mr)}intersectsSprite(t){Mr.center.set(0,0,0);let e=Wx.distanceTo(t.center);return Mr.radius=.7071067811865476+e,Mr.applyMatrix4(t.matrixWorld),this.intersectsSphere(Mr)}intersectsSphere(t){let e=this.planes,i=t.center,r=-t.radius;for(let o=0;o<6;o++)if(e[o].distanceToPoint(i)<r)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let r=e[i];if(qc.x=r.normal.x>0?t.max.x:t.min.x,qc.y=r.normal.y>0?t.max.y:t.min.y,qc.z=r.normal.z>0?t.max.z:t.min.z,r.distanceToPoint(qc)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Qm=new Ae,vh=class n{constructor(){this.coordinateSystem=di,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let r=0;r<e.length;r++){let o=e[r];Qm.multiplyMatrices(o.projectionMatrix,o.matrixWorldInverse),i[r]===void 0&&(i[r]=new ks),i[r].setFromProjectionMatrix(Qm,o.coordinateSystem,o.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let r=0;r<t._count;r++)e[r]===void 0&&(e[r]=new ks),e[r].copy(i[r]);return this._count=t._count,this}clone(){return new n().copy(this)}};var xh=class extends ki{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new jt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},tg=new Ae,of=new Po,Yc=new _s,Jc=new z,Xa=class extends Rn{constructor(t=new nn,e=new xh){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,r=this.matrixWorld,o=t.params.Points.threshold,l=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Yc.copy(i.boundingSphere),Yc.applyMatrix4(r),Yc.radius+=o,t.ray.intersectsSphere(Yc)===!1)return;tg.copy(r).invert(),of.copy(t.ray).applyMatrix4(tg);let c=o/r.getMaxScaleOnAxis(),u=c*c,d=i.index,g=i.attributes.position;if(d!==null){let m=Math.max(0,l.start),_=Math.min(d.count,l.start+l.count);for(let M=m,w=_;M<w;M++){let v=d.getX(M);Jc.fromBufferAttribute(g,v),eg(Jc,v,u,r,t,e,this)}}else{let m=Math.max(0,l.start),_=Math.min(g.count,l.start+l.count);for(let M=m,w=_;M<w;M++)Jc.fromBufferAttribute(g,M),eg(Jc,M,u,r,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let r=e[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,l=r.length;o<l;o++){let c=r[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[c]=o}}}}};function eg(n,t,e,i,r,o,l){let c=of.distanceSqToPoint(n);if(c<e){let u=new z;of.closestPointToPoint(n,u),u.applyMatrix4(i);let d=r.ray.origin.distanceTo(u);if(d<r.near||d>r.far)return;o.push({distance:d,distanceToRay:Math.sqrt(c),point:u,index:t,face:null,faceIndex:null,barycoord:null,object:l})}}var Za=class extends Bn{constructor(t=[],e=Ss,i,r,o,l,c,u,d,f){super(t,e,i,r,o,l,c,u,d,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},bi=class extends Bn{constructor(t,e,i,r,o,l,c,u,d){super(t,e,i,r,o,l,c,u,d),this.isCanvasTexture=!0,this.needsUpdate=!0}};var vs=class extends Bn{constructor(t,e,i=Ti,r,o,l,c=tn,u=tn,d,f=Fi,g=1){if(f!==Fi&&f!==Wi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let m={width:t,height:e,depth:g};super(m,r,o,l,c,u,f,i,d),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new bo(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},qa=class extends vs{constructor(t,e=Ti,i=Ss,r,o,l=tn,c=tn,u,d=Fi){let f={width:t,height:t,depth:1},g=[f,f,f,f,f,f];super(t,t,e,i,r,o,l,c,u,d),this.image=g,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Ya=class extends Bn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},wi=class n extends nn{constructor(t=1,e=1,i=1,r=1,o=1,l=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:r,heightSegments:o,depthSegments:l};let c=this;r=Math.floor(r),o=Math.floor(o),l=Math.floor(l);let u=[],d=[],f=[],g=[],m=0,_=0;M("z","y","x",-1,-1,i,e,t,l,o,0),M("z","y","x",1,-1,i,e,-t,l,o,1),M("x","z","y",1,1,t,i,e,r,l,2),M("x","z","y",1,-1,t,i,-e,r,l,3),M("x","y","z",1,-1,t,e,i,r,o,4),M("x","y","z",-1,-1,t,e,-i,r,o,5),this.setIndex(u),this.setAttribute("position",new xe(d,3)),this.setAttribute("normal",new xe(f,3)),this.setAttribute("uv",new xe(g,2));function M(w,v,y,b,E,T,N,C,x,A,O){let D=T/x,W=N/A,H=T/2,V=N/2,Z=C/2,j=x+1,Y=A+1,K=0,J=0,nt=new z;for(let ht=0;ht<Y;ht++){let xt=ht*W-V;for(let bt=0;bt<j;bt++){let Bt=bt*D-H;nt[w]=Bt*b,nt[v]=xt*E,nt[y]=Z,d.push(nt.x,nt.y,nt.z),nt[w]=0,nt[v]=0,nt[y]=C>0?1:-1,f.push(nt.x,nt.y,nt.z),g.push(bt/x),g.push(1-ht/A),K+=1}}for(let ht=0;ht<A;ht++)for(let xt=0;xt<x;xt++){let bt=m+xt+j*ht,Bt=m+xt+j*(ht+1),et=m+(xt+1)+j*(ht+1),Tt=m+(xt+1)+j*ht;u.push(bt,Bt,Tt),u.push(Bt,et,Tt),J+=6}c.addGroup(_,J,O),_+=J,m+=K}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var xs=class n extends nn{constructor(t=1,e=32,i=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:r},e=Math.max(3,e);let o=[],l=[],c=[],u=[],d=new z,f=new ft;l.push(0,0,0),c.push(0,0,1),u.push(.5,.5);for(let g=0,m=3;g<=e;g++,m+=3){let _=i+g/e*r;d.x=t*Math.cos(_),d.y=t*Math.sin(_),l.push(d.x,d.y,d.z),c.push(0,0,1),f.x=(l[m]/t+1)/2,f.y=(l[m+1]/t+1)/2,u.push(f.x,f.y)}for(let g=1;g<=e;g++)o.push(g,g+1,0);this.setIndex(o),this.setAttribute("position",new xe(l,3)),this.setAttribute("normal",new xe(c,3)),this.setAttribute("uv",new xe(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},ys=class n extends nn{constructor(t=1,e=1,i=1,r=32,o=1,l=!1,c=0,u=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:r,heightSegments:o,openEnded:l,thetaStart:c,thetaLength:u};let d=this;r=Math.floor(r),o=Math.floor(o);let f=[],g=[],m=[],_=[],M=0,w=[],v=i/2,y=0;b(),l===!1&&(t>0&&E(!0),e>0&&E(!1)),this.setIndex(f),this.setAttribute("position",new xe(g,3)),this.setAttribute("normal",new xe(m,3)),this.setAttribute("uv",new xe(_,2));function b(){let T=new z,N=new z,C=0,x=(e-t)/i;for(let A=0;A<=o;A++){let O=[],D=A/o,W=D*(e-t)+t;for(let H=0;H<=r;H++){let V=H/r,Z=V*u+c,j=Math.sin(Z),Y=Math.cos(Z);N.x=W*j,N.y=-D*i+v,N.z=W*Y,g.push(N.x,N.y,N.z),T.set(j,x,Y).normalize(),m.push(T.x,T.y,T.z),_.push(V,1-D),O.push(M++)}w.push(O)}for(let A=0;A<r;A++)for(let O=0;O<o;O++){let D=w[O][A],W=w[O+1][A],H=w[O+1][A+1],V=w[O][A+1];(t>0||O!==0)&&(f.push(D,W,V),C+=3),(e>0||O!==o-1)&&(f.push(W,H,V),C+=3)}d.addGroup(y,C,0),y+=C}function E(T){let N=M,C=new ft,x=new z,A=0,O=T===!0?t:e,D=T===!0?1:-1;for(let H=1;H<=r;H++)g.push(0,v*D,0),m.push(0,D,0),_.push(.5,.5),M++;let W=M;for(let H=0;H<=r;H++){let Z=H/r*u+c,j=Math.cos(Z),Y=Math.sin(Z);x.x=O*Y,x.y=v*D,x.z=O*j,g.push(x.x,x.y,x.z),m.push(0,D,0),C.x=j*.5+.5,C.y=Y*.5*D+.5,_.push(C.x,C.y),M++}for(let H=0;H<r;H++){let V=N+H,Z=W+H;T===!0?f.push(Z,Z+1,V):f.push(Z+1,Z,V),A+=3}d.addGroup(y,A,T===!0?1:2),y+=A}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Gs=class n extends ys{constructor(t=1,e=1,i=32,r=1,o=!1,l=0,c=Math.PI*2){super(0,t,e,i,r,o,l,c),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:l,thetaLength:c}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ja=class n extends nn{constructor(t=[],e=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:r};let o=[],l=[];c(r),d(i),f(),this.setAttribute("position",new xe(o,3)),this.setAttribute("normal",new xe(o.slice(),3)),this.setAttribute("uv",new xe(l,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function c(b){let E=new z,T=new z,N=new z;for(let C=0;C<e.length;C+=3)_(e[C+0],E),_(e[C+1],T),_(e[C+2],N),u(E,T,N,b)}function u(b,E,T,N){let C=N+1,x=[];for(let A=0;A<=C;A++){x[A]=[];let O=b.clone().lerp(T,A/C),D=E.clone().lerp(T,A/C),W=C-A;for(let H=0;H<=W;H++)H===0&&A===C?x[A][H]=O:x[A][H]=O.clone().lerp(D,H/W)}for(let A=0;A<C;A++)for(let O=0;O<2*(C-A)-1;O++){let D=Math.floor(O/2);O%2===0?(m(x[A][D+1]),m(x[A+1][D]),m(x[A][D])):(m(x[A][D+1]),m(x[A+1][D+1]),m(x[A+1][D]))}}function d(b){let E=new z;for(let T=0;T<o.length;T+=3)E.x=o[T+0],E.y=o[T+1],E.z=o[T+2],E.normalize().multiplyScalar(b),o[T+0]=E.x,o[T+1]=E.y,o[T+2]=E.z}function f(){let b=new z;for(let E=0;E<o.length;E+=3){b.x=o[E+0],b.y=o[E+1],b.z=o[E+2];let T=v(b)/2/Math.PI+.5,N=y(b)/Math.PI+.5;l.push(T,1-N)}M(),g()}function g(){for(let b=0;b<l.length;b+=6){let E=l[b+0],T=l[b+2],N=l[b+4],C=Math.max(E,T,N),x=Math.min(E,T,N);C>.9&&x<.1&&(E<.2&&(l[b+0]+=1),T<.2&&(l[b+2]+=1),N<.2&&(l[b+4]+=1))}}function m(b){o.push(b.x,b.y,b.z)}function _(b,E){let T=b*3;E.x=t[T+0],E.y=t[T+1],E.z=t[T+2]}function M(){let b=new z,E=new z,T=new z,N=new z,C=new ft,x=new ft,A=new ft;for(let O=0,D=0;O<o.length;O+=9,D+=6){b.set(o[O+0],o[O+1],o[O+2]),E.set(o[O+3],o[O+4],o[O+5]),T.set(o[O+6],o[O+7],o[O+8]),C.set(l[D+0],l[D+1]),x.set(l[D+2],l[D+3]),A.set(l[D+4],l[D+5]),N.copy(b).add(E).add(T).divideScalar(3);let W=v(N);w(C,D+0,b,W),w(x,D+2,E,W),w(A,D+4,T,W)}}function w(b,E,T,N){N<0&&b.x===1&&(l[E]=b.x-1),T.x===0&&T.z===0&&(l[E]=N/2/Math.PI+.5)}function v(b){return Math.atan2(b.z,-b.x)}function y(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.detail)}};var Qn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){re("Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,r=this.getPoint(0),o=0;e.push(0);for(let l=1;l<=t;l++)i=this.getPoint(l/t),o+=i.distanceTo(r),e.push(o),r=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),r=0,o=i.length,l;e?l=e:l=t*i[o-1];let c=0,u=o-1,d;for(;c<=u;)if(r=Math.floor(c+(u-c)/2),d=i[r]-l,d<0)c=r+1;else if(d>0)u=r-1;else{u=r;break}if(r=u,i[r]===l)return r/(o-1);let f=i[r],m=i[r+1]-f,_=(l-f)/m;return(r+_)/(o-1)}getTangent(t,e){let r=t-1e-4,o=t+1e-4;r<0&&(r=0),o>1&&(o=1);let l=this.getPoint(r),c=this.getPoint(o),u=e||(l.isVector2?new ft:new z);return u.copy(c).sub(l).normalize(),u}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new z,r=[],o=[],l=[],c=new z,u=new Ae;for(let _=0;_<=t;_++){let M=_/t;r[_]=this.getTangentAt(M,new z)}o[0]=new z,l[0]=new z;let d=Number.MAX_VALUE,f=Math.abs(r[0].x),g=Math.abs(r[0].y),m=Math.abs(r[0].z);f<=d&&(d=f,i.set(1,0,0)),g<=d&&(d=g,i.set(0,1,0)),m<=d&&i.set(0,0,1),c.crossVectors(r[0],i).normalize(),o[0].crossVectors(r[0],c),l[0].crossVectors(r[0],o[0]);for(let _=1;_<=t;_++){if(o[_]=o[_-1].clone(),l[_]=l[_-1].clone(),c.crossVectors(r[_-1],r[_]),c.length()>Number.EPSILON){c.normalize();let M=Math.acos(Me(r[_-1].dot(r[_]),-1,1));o[_].applyMatrix4(u.makeRotationAxis(c,M))}l[_].crossVectors(r[_],o[_])}if(e===!0){let _=Math.acos(Me(o[0].dot(o[t]),-1,1));_/=t,r[0].dot(c.crossVectors(o[0],o[t]))>0&&(_=-_);for(let M=1;M<=t;M++)o[M].applyMatrix4(u.makeRotationAxis(r[M],_*M)),l[M].crossVectors(r[M],o[M])}return{tangents:r,normals:o,binormals:l}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Ro=class extends Qn{constructor(t=0,e=0,i=1,r=1,o=0,l=Math.PI*2,c=!1,u=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=r,this.aStartAngle=o,this.aEndAngle=l,this.aClockwise=c,this.aRotation=u}getPoint(t,e=new ft){let i=e,r=Math.PI*2,o=this.aEndAngle-this.aStartAngle,l=Math.abs(o)<Number.EPSILON;for(;o<0;)o+=r;for(;o>r;)o-=r;o<Number.EPSILON&&(l?o=0:o=r),this.aClockwise===!0&&!l&&(o===r?o=-r:o=o-r);let c=this.aStartAngle+t*o,u=this.aX+this.xRadius*Math.cos(c),d=this.aY+this.yRadius*Math.sin(c);if(this.aRotation!==0){let f=Math.cos(this.aRotation),g=Math.sin(this.aRotation),m=u-this.aX,_=d-this.aY;u=m*f-_*g+this.aX,d=m*g+_*f+this.aY}return i.set(u,d)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},yh=class extends Ro{constructor(t,e,i,r,o,l){super(t,e,i,i,r,o,l),this.isArcCurve=!0,this.type="ArcCurve"}};function Bf(){let n=0,t=0,e=0,i=0;function r(o,l,c,u){n=o,t=c,e=-3*o+3*l-2*c-u,i=2*o-2*l+c+u}return{initCatmullRom:function(o,l,c,u,d){r(l,c,d*(c-o),d*(u-l))},initNonuniformCatmullRom:function(o,l,c,u,d,f,g){let m=(l-o)/d-(c-o)/(d+f)+(c-l)/f,_=(c-l)/f-(u-l)/(f+g)+(u-c)/g;m*=f,_*=f,r(l,c,m,_)},calc:function(o){let l=o*o,c=l*o;return n+t*o+e*l+i*c}}}var ng=new z,ig=new z,Kd=new Bf,jd=new Bf,Qd=new Bf,Mh=class extends Qn{constructor(t=[],e=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=r}getPoint(t,e=new z){let i=e,r=this.points,o=r.length,l=(o-(this.closed?0:1))*t,c=Math.floor(l),u=l-c;this.closed?c+=c>0?0:(Math.floor(Math.abs(c)/o)+1)*o:u===0&&c===o-1&&(c=o-2,u=1);let d,f;this.closed||c>0?d=r[(c-1)%o]:(ig.subVectors(r[0],r[1]).add(r[0]),d=ig);let g=r[c%o],m=r[(c+1)%o];if(this.closed||c+2<o?f=r[(c+2)%o]:(ng.subVectors(r[o-1],r[o-2]).add(r[o-1]),f=ng),this.curveType==="centripetal"||this.curveType==="chordal"){let _=this.curveType==="chordal"?.5:.25,M=Math.pow(d.distanceToSquared(g),_),w=Math.pow(g.distanceToSquared(m),_),v=Math.pow(m.distanceToSquared(f),_);w<1e-4&&(w=1),M<1e-4&&(M=w),v<1e-4&&(v=w),Kd.initNonuniformCatmullRom(d.x,g.x,m.x,f.x,M,w,v),jd.initNonuniformCatmullRom(d.y,g.y,m.y,f.y,M,w,v),Qd.initNonuniformCatmullRom(d.z,g.z,m.z,f.z,M,w,v)}else this.curveType==="catmullrom"&&(Kd.initCatmullRom(d.x,g.x,m.x,f.x,this.tension),jd.initCatmullRom(d.y,g.y,m.y,f.y,this.tension),Qd.initCatmullRom(d.z,g.z,m.z,f.z,this.tension));return i.set(Kd.calc(u),jd.calc(u),Qd.calc(u)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let r=t.points[e];this.points.push(r.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let r=this.points[e];t.points.push(r.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let r=t.points[e];this.points.push(new z().fromArray(r))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function sg(n,t,e,i,r){let o=(i-t)*.5,l=(r-e)*.5,c=n*n,u=n*c;return(2*e-2*i+o+l)*u+(-3*e+3*i-2*o-l)*c+o*n+e}function Xx(n,t){let e=1-n;return e*e*t}function Zx(n,t){return 2*(1-n)*n*t}function qx(n,t){return n*n*t}function La(n,t,e,i){return Xx(n,t)+Zx(n,e)+qx(n,i)}function Yx(n,t){let e=1-n;return e*e*e*t}function Jx(n,t){let e=1-n;return 3*e*e*n*t}function $x(n,t){return 3*(1-n)*n*n*t}function Kx(n,t){return n*n*n*t}function Na(n,t,e,i,r){return Yx(n,t)+Jx(n,e)+$x(n,i)+Kx(n,r)}var $a=class extends Qn{constructor(t=new ft,e=new ft,i=new ft,r=new ft){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=r}getPoint(t,e=new ft){let i=e,r=this.v0,o=this.v1,l=this.v2,c=this.v3;return i.set(Na(t,r.x,o.x,l.x,c.x),Na(t,r.y,o.y,l.y,c.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Sh=class extends Qn{constructor(t=new z,e=new z,i=new z,r=new z){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=r}getPoint(t,e=new z){let i=e,r=this.v0,o=this.v1,l=this.v2,c=this.v3;return i.set(Na(t,r.x,o.x,l.x,c.x),Na(t,r.y,o.y,l.y,c.y),Na(t,r.z,o.z,l.z,c.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ka=class extends Qn{constructor(t=new ft,e=new ft){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ft){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ft){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},bh=class extends Qn{constructor(t=new z,e=new z){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new z){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new z){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ja=class extends Qn{constructor(t=new ft,e=new ft,i=new ft){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new ft){let i=e,r=this.v0,o=this.v1,l=this.v2;return i.set(La(t,r.x,o.x,l.x),La(t,r.y,o.y,l.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},wh=class extends Qn{constructor(t=new z,e=new z,i=new z){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new z){let i=e,r=this.v0,o=this.v1,l=this.v2;return i.set(La(t,r.x,o.x,l.x),La(t,r.y,o.y,l.y),La(t,r.z,o.z,l.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Qa=class extends Qn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ft){let i=e,r=this.points,o=(r.length-1)*t,l=Math.floor(o),c=o-l,u=r[l===0?l:l-1],d=r[l],f=r[l>r.length-2?r.length-1:l+1],g=r[l>r.length-3?r.length-1:l+2];return i.set(sg(c,u.x,d.x,f.x,g.x),sg(c,u.y,d.y,f.y,g.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let r=t.points[e];this.points.push(r.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let r=this.points[e];t.points.push(r.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let r=t.points[e];this.points.push(new ft().fromArray(r))}return this}},af=Object.freeze({__proto__:null,ArcCurve:yh,CatmullRomCurve3:Mh,CubicBezierCurve:$a,CubicBezierCurve3:Sh,EllipseCurve:Ro,LineCurve:Ka,LineCurve3:bh,QuadraticBezierCurve:ja,QuadraticBezierCurve3:wh,SplineCurve:Qa}),Th=class extends Qn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new af[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),r=this.getCurveLengths(),o=0;for(;o<r.length;){if(r[o]>=i){let l=r[o]-i,c=this.curves[o],u=c.getLength(),d=u===0?0:1-l/u;return c.getPointAt(d,e)}o++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,r=this.curves.length;i<r;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let r=0,o=this.curves;r<o.length;r++){let l=o[r],c=l.isEllipseCurve?t*2:l.isLineCurve||l.isLineCurve3?1:l.isSplineCurve?t*l.points.length:t,u=l.getPoints(c);for(let d=0;d<u.length;d++){let f=u[d];i&&i.equals(f)||(e.push(f),i=f)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let r=t.curves[e];this.curves.push(r.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let r=this.curves[e];t.curves.push(r.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let r=t.curves[e];this.curves.push(new af[r.type]().fromJSON(r))}return this.cacheLengths=null,this}},tl=class extends Th{constructor(t){super(),this.type="Path",this.currentPoint=new ft,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new Ka(this.currentPoint.clone(),new ft(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,r){let o=new ja(this.currentPoint.clone(),new ft(t,e),new ft(i,r));return this.curves.push(o),this.currentPoint.set(i,r),this}bezierCurveTo(t,e,i,r,o,l){let c=new $a(this.currentPoint.clone(),new ft(t,e),new ft(i,r),new ft(o,l));return this.curves.push(c),this.currentPoint.set(o,l),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new Qa(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,r,o,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absarc(t+c,e+u,i,r,o,l),this}absarc(t,e,i,r,o,l){return this.absellipse(t,e,i,i,r,o,l),this}ellipse(t,e,i,r,o,l,c,u){let d=this.currentPoint.x,f=this.currentPoint.y;return this.absellipse(t+d,e+f,i,r,o,l,c,u),this}absellipse(t,e,i,r,o,l,c,u){let d=new Ro(t,e,i,r,o,l,c,u);if(this.curves.length>0){let g=d.getPoint(0);g.equals(this.currentPoint)||this.lineTo(g.x,g.y)}this.curves.push(d);let f=d.getPoint(1);return this.currentPoint.copy(f),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Gi=class extends tl{constructor(t){super(t),this.uuid=ws(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,r=this.holes.length;i<r;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let r=t.holes[e];this.holes.push(r.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let r=this.holes[e];t.holes.push(r.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let r=t.holes[e];this.holes.push(new tl().fromJSON(r))}return this}};function jx(n,t,e=2){let i=t&&t.length,r=i?t[0]*e:n.length,o=e_(n,0,r,e,!0),l=[];if(!o||o.next===o.prev)return l;let c,u,d;if(i&&(o=iy(n,t,o,e)),n.length>80*e){c=n[0],u=n[1];let f=c,g=u;for(let m=e;m<r;m+=e){let _=n[m],M=n[m+1];_<c&&(c=_),M<u&&(u=M),_>f&&(f=_),M>g&&(g=M)}d=Math.max(f-c,g-u),d=d!==0?32767/d:0}return el(o,l,e,c,u,d,0),l}function e_(n,t,e,i,r){let o;if(r===py(n,t,e,i)>0)for(let l=t;l<e;l+=i)o=rg(l/i|0,n[l],n[l+1],o);else for(let l=e-i;l>=t;l-=i)o=rg(l/i|0,n[l],n[l+1],o);return o&&Io(o,o.next)&&(il(o),o=o.next),o}function wr(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(Io(e,e.next)||Qe(e.prev,e,e.next)===0)){if(il(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function el(n,t,e,i,r,o,l){if(!n)return;!l&&o&&ly(n,i,r,o);let c=n;for(;n.prev!==n.next;){let u=n.prev,d=n.next;if(o?ty(n,i,r,o):Qx(n)){t.push(u.i,n.i,d.i),il(n),n=d.next,c=d.next;continue}if(n=d,n===c){l?l===1?(n=ey(wr(n),t),el(n,t,e,i,r,o,2)):l===2&&ny(n,t,e,i,r,o):el(wr(n),t,e,i,r,o,1);break}}}function Qx(n){let t=n.prev,e=n,i=n.next;if(Qe(t,e,i)>=0)return!1;let r=t.x,o=e.x,l=i.x,c=t.y,u=e.y,d=i.y,f=Math.min(r,o,l),g=Math.min(c,u,d),m=Math.max(r,o,l),_=Math.max(c,u,d),M=i.next;for(;M!==t;){if(M.x>=f&&M.x<=m&&M.y>=g&&M.y<=_&&Pa(r,c,o,u,l,d,M.x,M.y)&&Qe(M.prev,M,M.next)>=0)return!1;M=M.next}return!0}function ty(n,t,e,i){let r=n.prev,o=n,l=n.next;if(Qe(r,o,l)>=0)return!1;let c=r.x,u=o.x,d=l.x,f=r.y,g=o.y,m=l.y,_=Math.min(c,u,d),M=Math.min(f,g,m),w=Math.max(c,u,d),v=Math.max(f,g,m),y=lf(_,M,t,e,i),b=lf(w,v,t,e,i),E=n.prevZ,T=n.nextZ;for(;E&&E.z>=y&&T&&T.z<=b;){if(E.x>=_&&E.x<=w&&E.y>=M&&E.y<=v&&E!==r&&E!==l&&Pa(c,f,u,g,d,m,E.x,E.y)&&Qe(E.prev,E,E.next)>=0||(E=E.prevZ,T.x>=_&&T.x<=w&&T.y>=M&&T.y<=v&&T!==r&&T!==l&&Pa(c,f,u,g,d,m,T.x,T.y)&&Qe(T.prev,T,T.next)>=0))return!1;T=T.nextZ}for(;E&&E.z>=y;){if(E.x>=_&&E.x<=w&&E.y>=M&&E.y<=v&&E!==r&&E!==l&&Pa(c,f,u,g,d,m,E.x,E.y)&&Qe(E.prev,E,E.next)>=0)return!1;E=E.prevZ}for(;T&&T.z<=b;){if(T.x>=_&&T.x<=w&&T.y>=M&&T.y<=v&&T!==r&&T!==l&&Pa(c,f,u,g,d,m,T.x,T.y)&&Qe(T.prev,T,T.next)>=0)return!1;T=T.nextZ}return!0}function ey(n,t){let e=n;do{let i=e.prev,r=e.next.next;!Io(i,r)&&i_(i,e,e.next,r)&&nl(i,r)&&nl(r,i)&&(t.push(i.i,e.i,r.i),il(e),il(e.next),e=n=r),e=e.next}while(e!==n);return wr(e)}function ny(n,t,e,i,r,o){let l=n;do{let c=l.next.next;for(;c!==l.prev;){if(l.i!==c.i&&uy(l,c)){let u=s_(l,c);l=wr(l,l.next),u=wr(u,u.next),el(l,t,e,i,r,o,0),el(u,t,e,i,r,o,0);return}c=c.next}l=l.next}while(l!==n)}function iy(n,t,e,i){let r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o]*i,u=o<l-1?t[o+1]*i:n.length,d=e_(n,c,u,i,!1);d===d.next&&(d.steiner=!0),r.push(hy(d))}r.sort(sy);for(let o=0;o<r.length;o++)e=ry(r[o],e);return e}function sy(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),r=(t.next.y-t.y)/(t.next.x-t.x);e=i-r}return e}function ry(n,t){let e=oy(n,t);if(!e)return t;let i=s_(e,n);return wr(i,i.next),wr(e,e.next)}function oy(n,t){let e=t,i=n.x,r=n.y,o=-1/0,l;if(Io(n,e))return e;do{if(Io(n,e.next))return e.next;if(r<=e.y&&r>=e.next.y&&e.next.y!==e.y){let g=e.x+(r-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(g<=i&&g>o&&(o=g,l=e.x<e.next.x?e:e.next,g===i))return l}e=e.next}while(e!==t);if(!l)return null;let c=l,u=l.x,d=l.y,f=1/0;e=l;do{if(i>=e.x&&e.x>=u&&i!==e.x&&n_(r<d?i:o,r,u,d,r<d?o:i,r,e.x,e.y)){let g=Math.abs(r-e.y)/(i-e.x);nl(e,n)&&(g<f||g===f&&(e.x>l.x||e.x===l.x&&ay(l,e)))&&(l=e,f=g)}e=e.next}while(e!==c);return l}function ay(n,t){return Qe(n.prev,n,t.prev)<0&&Qe(t.next,n,n.next)<0}function ly(n,t,e,i){let r=n;do r.z===0&&(r.z=lf(r.x,r.y,t,e,i)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==n);r.prevZ.nextZ=null,r.prevZ=null,cy(r)}function cy(n){let t,e=1;do{let i=n,r;n=null;let o=null;for(t=0;i;){t++;let l=i,c=0;for(let d=0;d<e&&(c++,l=l.nextZ,!!l);d++);let u=e;for(;c>0||u>0&&l;)c!==0&&(u===0||!l||i.z<=l.z)?(r=i,i=i.nextZ,c--):(r=l,l=l.nextZ,u--),o?o.nextZ=r:n=r,r.prevZ=o,o=r;i=l}o.nextZ=null,e*=2}while(t>1);return n}function lf(n,t,e,i,r){return n=(n-e)*r|0,t=(t-i)*r|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function hy(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function n_(n,t,e,i,r,o,l,c){return(r-l)*(t-c)>=(n-l)*(o-c)&&(n-l)*(i-c)>=(e-l)*(t-c)&&(e-l)*(o-c)>=(r-l)*(i-c)}function Pa(n,t,e,i,r,o,l,c){return!(n===l&&t===c)&&n_(n,t,e,i,r,o,l,c)}function uy(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!dy(n,t)&&(nl(n,t)&&nl(t,n)&&fy(n,t)&&(Qe(n.prev,n,t.prev)||Qe(n,t.prev,t))||Io(n,t)&&Qe(n.prev,n,n.next)>0&&Qe(t.prev,t,t.next)>0)}function Qe(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function Io(n,t){return n.x===t.x&&n.y===t.y}function i_(n,t,e,i){let r=Kc(Qe(n,t,e)),o=Kc(Qe(n,t,i)),l=Kc(Qe(e,i,n)),c=Kc(Qe(e,i,t));return!!(r!==o&&l!==c||r===0&&$c(n,e,t)||o===0&&$c(n,i,t)||l===0&&$c(e,n,i)||c===0&&$c(e,t,i))}function $c(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function Kc(n){return n>0?1:n<0?-1:0}function dy(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&i_(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function nl(n,t){return Qe(n.prev,n,n.next)<0?Qe(n,t,n.next)>=0&&Qe(n,n.prev,t)>=0:Qe(n,t,n.prev)<0||Qe(n,n.next,t)<0}function fy(n,t){let e=n,i=!1,r=(n.x+t.x)/2,o=(n.y+t.y)/2;do e.y>o!=e.next.y>o&&e.next.y!==e.y&&r<(e.next.x-e.x)*(o-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function s_(n,t){let e=cf(n.i,n.x,n.y),i=cf(t.i,t.x,t.y),r=n.next,o=t.prev;return n.next=t,t.prev=n,e.next=r,r.prev=e,i.next=e,e.prev=i,o.next=i,i.prev=o,i}function rg(n,t,e,i){let r=cf(n,t,e);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function il(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function cf(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function py(n,t,e,i){let r=0;for(let o=t,l=e-i;o<e;o+=i)r+=(n[l]-n[o])*(n[o+1]+n[l+1]),l=o;return r}var hf=class{static triangulate(t,e,i=2){return jx(t,e,i)}},Oi=class n{static area(t){let e=t.length,i=0;for(let r=e-1,o=0;o<e;r=o++)i+=t[r].x*t[o].y-t[o].x*t[r].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],r=[],o=[];og(t),ag(i,t);let l=t.length;e.forEach(og);for(let u=0;u<e.length;u++)r.push(l),l+=e[u].length,ag(i,e[u]);let c=hf.triangulate(i,r);for(let u=0;u<c.length;u+=3)o.push(c.slice(u,u+3));return o}};function og(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function ag(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var Lo=class n extends nn{constructor(t=new Gi([new ft(.5,.5),new ft(-.5,.5),new ft(-.5,-.5),new ft(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,r=[],o=[];for(let c=0,u=t.length;c<u;c++){let d=t[c];l(d)}this.setAttribute("position",new xe(r,3)),this.setAttribute("uv",new xe(o,2)),this.computeVertexNormals();function l(c){let u=[],d=e.curveSegments!==void 0?e.curveSegments:12,f=e.steps!==void 0?e.steps:1,g=e.depth!==void 0?e.depth:1,m=e.bevelEnabled!==void 0?e.bevelEnabled:!0,_=e.bevelThickness!==void 0?e.bevelThickness:.2,M=e.bevelSize!==void 0?e.bevelSize:_-.1,w=e.bevelOffset!==void 0?e.bevelOffset:0,v=e.bevelSegments!==void 0?e.bevelSegments:3,y=e.extrudePath,b=e.UVGenerator!==void 0?e.UVGenerator:my,E,T=!1,N,C,x,A;if(y){E=y.getSpacedPoints(f),T=!0,m=!1;let dt=y.isCatmullRomCurve3?y.closed:!1;N=y.computeFrenetFrames(f,dt),C=new z,x=new z,A=new z}m||(v=0,_=0,M=0,w=0);let O=c.extractPoints(d),D=O.shape,W=O.holes;!Oi.isClockWise(D)&&(D=D.reverse());for(let dt=0,Et=W.length;dt<Et;dt++){let Mt=W[dt];Oi.isClockWise(Mt)&&(W[dt]=Mt.reverse())}function V(dt){let Mt=10000000000000001e-36,Xt=dt[0];for(let Lt=1;Lt<=dt.length;Lt++){let ae=Lt%dt.length,qt=dt[ae],me=qt.x-Xt.x,Se=qt.y-Xt.y,Re=me*me+Se*Se,G=Math.max(Math.abs(qt.x),Math.abs(qt.y),Math.abs(Xt.x),Math.abs(Xt.y)),$e=Mt*G*G;if(Re<=$e){dt.splice(ae,1),Lt--;continue}Xt=qt}}V(D),W.forEach(V);let Z=W.length,j=D;for(let dt=0;dt<Z;dt++){let Et=W[dt];D=D.concat(Et)}function Y(dt,Et,Mt){return Et||ne("ExtrudeGeometry: vec does not exist"),dt.clone().addScaledVector(Et,Mt)}let K=D.length;function J(dt,Et,Mt){let Xt,Lt,ae,qt=dt.x-Et.x,me=dt.y-Et.y,Se=Mt.x-dt.x,Re=Mt.y-dt.y,G=qt*qt+me*me,$e=qt*Re-me*Se;if(Math.abs($e)>Number.EPSILON){let ge=Math.sqrt(G),Oe=Math.sqrt(Se*Se+Re*Re),At=Et.x-me/ge,He=Et.y+qt/ge,Qt=Mt.x-Re/Oe,se=Mt.y+Se/Oe,U=((Qt-At)*Re-(se-He)*Se)/(qt*Re-me*Se);Xt=At+qt*U-dt.x,Lt=He+me*U-dt.y;let P=Xt*Xt+Lt*Lt;if(P<=2)return new ft(Xt,Lt);ae=Math.sqrt(P/2)}else{let ge=!1;qt>Number.EPSILON?Se>Number.EPSILON&&(ge=!0):qt<-Number.EPSILON?Se<-Number.EPSILON&&(ge=!0):Math.sign(me)===Math.sign(Re)&&(ge=!0),ge?(Xt=-me,Lt=qt,ae=Math.sqrt(G)):(Xt=qt,Lt=me,ae=Math.sqrt(G/2))}return new ft(Xt/ae,Lt/ae)}let nt=[];for(let dt=0,Et=j.length,Mt=Et-1,Xt=dt+1;dt<Et;dt++,Mt++,Xt++)Mt===Et&&(Mt=0),Xt===Et&&(Xt=0),nt[dt]=J(j[dt],j[Mt],j[Xt]);let ht=[],xt,bt=nt.concat();for(let dt=0,Et=Z;dt<Et;dt++){let Mt=W[dt];xt=[];for(let Xt=0,Lt=Mt.length,ae=Lt-1,qt=Xt+1;Xt<Lt;Xt++,ae++,qt++)ae===Lt&&(ae=0),qt===Lt&&(qt=0),xt[Xt]=J(Mt[Xt],Mt[ae],Mt[qt]);ht.push(xt),bt=bt.concat(xt)}let Bt;if(v===0)Bt=Oi.triangulateShape(j,W);else{let dt=[],Et=[];for(let Mt=0;Mt<v;Mt++){let Xt=Mt/v,Lt=_*Math.cos(Xt*Math.PI/2),ae=M*Math.sin(Xt*Math.PI/2)+w;for(let qt=0,me=j.length;qt<me;qt++){let Se=Y(j[qt],nt[qt],ae);Jt(Se.x,Se.y,-Lt),Xt===0&&dt.push(Se)}for(let qt=0,me=Z;qt<me;qt++){let Se=W[qt];xt=ht[qt];let Re=[];for(let G=0,$e=Se.length;G<$e;G++){let ge=Y(Se[G],xt[G],ae);Jt(ge.x,ge.y,-Lt),Xt===0&&Re.push(ge)}Xt===0&&Et.push(Re)}}Bt=Oi.triangulateShape(dt,Et)}let et=Bt.length,Tt=M+w;for(let dt=0;dt<K;dt++){let Et=m?Y(D[dt],bt[dt],Tt):D[dt];T?(x.copy(N.normals[0]).multiplyScalar(Et.x),C.copy(N.binormals[0]).multiplyScalar(Et.y),A.copy(E[0]).add(x).add(C),Jt(A.x,A.y,A.z)):Jt(Et.x,Et.y,0)}for(let dt=1;dt<=f;dt++)for(let Et=0;Et<K;Et++){let Mt=m?Y(D[Et],bt[Et],Tt):D[Et];T?(x.copy(N.normals[dt]).multiplyScalar(Mt.x),C.copy(N.binormals[dt]).multiplyScalar(Mt.y),A.copy(E[dt]).add(x).add(C),Jt(A.x,A.y,A.z)):Jt(Mt.x,Mt.y,g/f*dt)}for(let dt=v-1;dt>=0;dt--){let Et=dt/v,Mt=_*Math.cos(Et*Math.PI/2),Xt=M*Math.sin(Et*Math.PI/2)+w;for(let Lt=0,ae=j.length;Lt<ae;Lt++){let qt=Y(j[Lt],nt[Lt],Xt);Jt(qt.x,qt.y,g+Mt)}for(let Lt=0,ae=W.length;Lt<ae;Lt++){let qt=W[Lt];xt=ht[Lt];for(let me=0,Se=qt.length;me<Se;me++){let Re=Y(qt[me],xt[me],Xt);T?Jt(Re.x,Re.y+E[f-1].y,E[f-1].x+Mt):Jt(Re.x,Re.y,g+Mt)}}}zt(),$t();function zt(){let dt=r.length/3;if(m){let Et=0,Mt=K*Et;for(let Xt=0;Xt<et;Xt++){let Lt=Bt[Xt];Ue(Lt[2]+Mt,Lt[1]+Mt,Lt[0]+Mt)}Et=f+v*2,Mt=K*Et;for(let Xt=0;Xt<et;Xt++){let Lt=Bt[Xt];Ue(Lt[0]+Mt,Lt[1]+Mt,Lt[2]+Mt)}}else{for(let Et=0;Et<et;Et++){let Mt=Bt[Et];Ue(Mt[2],Mt[1],Mt[0])}for(let Et=0;Et<et;Et++){let Mt=Bt[Et];Ue(Mt[0]+K*f,Mt[1]+K*f,Mt[2]+K*f)}}i.addGroup(dt,r.length/3-dt,0)}function $t(){let dt=r.length/3,Et=0;Dt(j,Et),Et+=j.length;for(let Mt=0,Xt=W.length;Mt<Xt;Mt++){let Lt=W[Mt];Dt(Lt,Et),Et+=Lt.length}i.addGroup(dt,r.length/3-dt,1)}function Dt(dt,Et){let Mt=dt.length;for(;--Mt>=0;){let Xt=Mt,Lt=Mt-1;Lt<0&&(Lt=dt.length-1);for(let ae=0,qt=f+v*2;ae<qt;ae++){let me=K*ae,Se=K*(ae+1),Re=Et+Xt+me,G=Et+Lt+me,$e=Et+Lt+Se,ge=Et+Xt+Se;Kt(Re,G,$e,ge)}}}function Jt(dt,Et,Mt){u.push(dt),u.push(Et),u.push(Mt)}function Ue(dt,Et,Mt){pe(dt),pe(Et),pe(Mt);let Xt=r.length/3,Lt=b.generateTopUV(i,r,Xt-3,Xt-2,Xt-1);Te(Lt[0]),Te(Lt[1]),Te(Lt[2])}function Kt(dt,Et,Mt,Xt){pe(dt),pe(Et),pe(Xt),pe(Et),pe(Mt),pe(Xt);let Lt=r.length/3,ae=b.generateSideWallUV(i,r,Lt-6,Lt-3,Lt-2,Lt-1);Te(ae[0]),Te(ae[1]),Te(ae[3]),Te(ae[1]),Te(ae[2]),Te(ae[3])}function pe(dt){r.push(u[dt*3+0]),r.push(u[dt*3+1]),r.push(u[dt*3+2])}function Te(dt){o.push(dt.x),o.push(dt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return gy(e,i,t)}static fromJSON(t,e){let i=[];for(let o=0,l=t.shapes.length;o<l;o++){let c=e[t.shapes[o]];i.push(c)}let r=t.options.extrudePath;return r!==void 0&&(t.options.extrudePath=new af[r.type]().fromJSON(r)),new n(i,t.options)}},my={generateTopUV:function(n,t,e,i,r){let o=t[e*3],l=t[e*3+1],c=t[i*3],u=t[i*3+1],d=t[r*3],f=t[r*3+1];return[new ft(o,l),new ft(c,u),new ft(d,f)]},generateSideWallUV:function(n,t,e,i,r,o){let l=t[e*3],c=t[e*3+1],u=t[e*3+2],d=t[i*3],f=t[i*3+1],g=t[i*3+2],m=t[r*3],_=t[r*3+1],M=t[r*3+2],w=t[o*3],v=t[o*3+1],y=t[o*3+2];return Math.abs(c-f)<Math.abs(l-d)?[new ft(l,1-u),new ft(d,1-g),new ft(m,1-M),new ft(w,1-y)]:[new ft(c,1-u),new ft(f,1-g),new ft(_,1-M),new ft(v,1-y)]}};function gy(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,r=n.length;i<r;i++){let o=n[i];e.shapes.push(o.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Tr=class n extends Ja{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,r=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],o=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,o,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}};var sl=class n extends Ja{constructor(t=1,e=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],r=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,r,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}},In=class n extends nn{constructor(t=1,e=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:r};let o=t/2,l=e/2,c=Math.floor(i),u=Math.floor(r),d=c+1,f=u+1,g=t/c,m=e/u,_=[],M=[],w=[],v=[];for(let y=0;y<f;y++){let b=y*m-l;for(let E=0;E<d;E++){let T=E*g-o;M.push(T,-b,0),w.push(0,0,1),v.push(E/c),v.push(1-y/u)}}for(let y=0;y<u;y++)for(let b=0;b<c;b++){let E=b+d*y,T=b+d*(y+1),N=b+1+d*(y+1),C=b+1+d*y;_.push(E,T,C),_.push(T,N,C)}this.setIndex(_),this.setAttribute("position",new xe(M,3)),this.setAttribute("normal",new xe(w,3)),this.setAttribute("uv",new xe(v,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},Er=class n extends nn{constructor(t=.5,e=1,i=32,r=1,o=0,l=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:r,thetaStart:o,thetaLength:l},i=Math.max(3,i),r=Math.max(1,r);let c=[],u=[],d=[],f=[],g=t,m=(e-t)/r,_=new z,M=new ft;for(let w=0;w<=r;w++){for(let v=0;v<=i;v++){let y=o+v/i*l;_.x=g*Math.cos(y),_.y=g*Math.sin(y),u.push(_.x,_.y,_.z),d.push(0,0,1),M.x=(_.x/e+1)/2,M.y=(_.y/e+1)/2,f.push(M.x,M.y)}g+=m}for(let w=0;w<r;w++){let v=w*(i+1);for(let y=0;y<i;y++){let b=y+v,E=b,T=b+i+1,N=b+i+2,C=b+1;c.push(E,T,C),c.push(T,N,C)}}this.setIndex(c),this.setAttribute("position",new xe(u,3)),this.setAttribute("normal",new xe(d,3)),this.setAttribute("uv",new xe(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},No=class n extends nn{constructor(t=new Gi([new ft(0,.5),new ft(-.5,-.5),new ft(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let i=[],r=[],o=[],l=[],c=0,u=0;if(Array.isArray(t)===!1)d(t);else for(let f=0;f<t.length;f++)d(t[f]),this.addGroup(c,u,f),c+=u,u=0;this.setIndex(i),this.setAttribute("position",new xe(r,3)),this.setAttribute("normal",new xe(o,3)),this.setAttribute("uv",new xe(l,2));function d(f){let g=r.length/3,m=f.extractPoints(e),_=m.shape,M=m.holes;Oi.isClockWise(_)===!1&&(_=_.reverse());for(let v=0,y=M.length;v<y;v++){let b=M[v];Oi.isClockWise(b)===!0&&(M[v]=b.reverse())}let w=Oi.triangulateShape(_,M);for(let v=0,y=M.length;v<y;v++){let b=M[v];_=_.concat(b)}for(let v=0,y=_.length;v<y;v++){let b=_[v];r.push(b.x,b.y,0),o.push(0,0,1),l.push(b.x,b.y)}for(let v=0,y=w.length;v<y;v++){let b=w[v],E=b[0]+g,T=b[1]+g,N=b[2]+g;i.push(E,T,N),u+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return _y(e,t)}static fromJSON(t,e){let i=[];for(let r=0,o=t.shapes.length;r<o;r++){let l=e[t.shapes[r]];i.push(l)}return new n(i,t.curveSegments)}};function _y(n,t){if(t.shapes=[],Array.isArray(n))for(let e=0,i=n.length;e<i;e++){let r=n[e];t.shapes.push(r.uuid)}else t.shapes.push(n.uuid);return t}var ti=class n extends nn{constructor(t=1,e=32,i=16,r=0,o=Math.PI*2,l=0,c=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:r,phiLength:o,thetaStart:l,thetaLength:c},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let u=Math.min(l+c,Math.PI),d=0,f=[],g=new z,m=new z,_=[],M=[],w=[],v=[];for(let y=0;y<=i;y++){let b=[],E=y/i,T=l+E*c,N=t*Math.cos(T),C=Math.sqrt(t*t-N*N),x=0;y===0&&l===0?x=.5/e:y===i&&u===Math.PI&&(x=-.5/e);for(let A=0;A<=e;A++){let O=A/e,D=r+O*o;g.x=-C*Math.cos(D),g.y=N,g.z=C*Math.sin(D),M.push(g.x,g.y,g.z),m.copy(g).normalize(),w.push(m.x,m.y,m.z),v.push(O+x,1-E),b.push(d++)}f.push(b)}for(let y=0;y<i;y++)for(let b=0;b<e;b++){let E=f[y][b+1],T=f[y][b],N=f[y+1][b],C=f[y+1][b+1];(y!==0||l>0)&&_.push(E,T,C),(y!==i-1||u<Math.PI)&&_.push(T,N,C)}this.setIndex(_),this.setAttribute("position",new xe(M,3)),this.setAttribute("normal",new xe(w,3)),this.setAttribute("uv",new xe(v,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var rl=class n extends nn{constructor(t=1,e=.4,i=12,r=48,o=Math.PI*2,l=0,c=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:r,arc:o,thetaStart:l,thetaLength:c},i=Math.floor(i),r=Math.floor(r);let u=[],d=[],f=[],g=[],m=new z,_=new z,M=new z;for(let w=0;w<=i;w++){let v=l+w/i*c;for(let y=0;y<=r;y++){let b=y/r*o;_.x=(t+e*Math.cos(v))*Math.cos(b),_.y=(t+e*Math.cos(v))*Math.sin(b),_.z=e*Math.sin(v),d.push(_.x,_.y,_.z),m.x=t*Math.cos(b),m.y=t*Math.sin(b),M.subVectors(_,m).normalize(),f.push(M.x,M.y,M.z),g.push(y/r),g.push(w/i)}}for(let w=1;w<=i;w++)for(let v=1;v<=r;v++){let y=(r+1)*w+v-1,b=(r+1)*(w-1)+v-1,E=(r+1)*(w-1)+v,T=(r+1)*w+v;u.push(y,b,T),u.push(b,E,T)}this.setIndex(u),this.setAttribute("position",new xe(d,3)),this.setAttribute("normal",new xe(f,3)),this.setAttribute("uv",new xe(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function Ur(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let r=n[e][i];if(lg(r))r.isRenderTargetTexture?(re("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=r.clone();else if(Array.isArray(r))if(lg(r[0])){let o=[];for(let l=0,c=r.length;l<c;l++)o[l]=r[l].clone();t[e][i]=o}else t[e][i]=r.slice();else t[e][i]=r}}return t}function Ln(n){let t={};for(let e=0;e<n.length;e++){let i=Ur(n[e]);for(let r in i)t[r]=i[r]}return t}function lg(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function vy(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function zf(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:we.workingColorSpace}var Ai={clone:Ur,merge:Ln},xy=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,yy=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ye=class extends ki{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=xy,this.fragmentShader=yy,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ur(t.uniforms),this.uniformsGroups=vy(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let r in this.uniforms){let l=this.uniforms[r].value;l&&l.isTexture?e.uniforms[r]={type:"t",value:l.toJSON(t).uuid}:l&&l.isColor?e.uniforms[r]={type:"c",value:l.getHex()}:l&&l.isVector2?e.uniforms[r]={type:"v2",value:l.toArray()}:l&&l.isVector3?e.uniforms[r]={type:"v3",value:l.toArray()}:l&&l.isVector4?e.uniforms[r]={type:"v4",value:l.toArray()}:l&&l.isMatrix3?e.uniforms[r]={type:"m3",value:l.toArray()}:l&&l.isMatrix4?e.uniforms[r]={type:"m4",value:l.toArray()}:e.uniforms[r]={value:l}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let r=t.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=e[r.value]||null;break;case"c":this.uniforms[i].value=new jt().setHex(r.value);break;case"v2":this.uniforms[i].value=new ft().fromArray(r.value);break;case"v3":this.uniforms[i].value=new z().fromArray(r.value);break;case"v4":this.uniforms[i].value=new Be().fromArray(r.value);break;case"m3":this.uniforms[i].value=new ce().fromArray(r.value);break;case"m4":this.uniforms[i].value=new Ae().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Do=class extends Ye{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Vi=class extends ki{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new jt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new jt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=bu,this.normalScale=new ft(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Si,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Eh=class extends ki{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Gg,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ah=class extends ki{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function mo(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function jc(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Vs=class{constructor(t,e,i,r){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,r=e[i],o=e[i-1];n:{t:{let l;e:{i:if(!(t<r)){for(let c=i+2;;){if(r===void 0){if(t<o)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===c)break;if(o=r,r=e[++i],t<r)break t}l=e.length;break e}if(!(t>=o)){let c=e[1];t<c&&(i=2,o=c);for(let u=i-2;;){if(o===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===u)break;if(r=o,o=e[--i-1],t>=o)break t}l=i,i=0;break e}break n}for(;i<l;){let c=i+l>>>1;t<e[c]?l=c:i=c+1}if(r=e[i],o=e[i-1],o===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,o,r)}return this.interpolate_(i,o,t,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,r=this.valueSize,o=t*r;for(let l=0;l!==r;++l)e[l]=i[o+l];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ch=class extends Vs{constructor(t,e,i,r){super(t,e,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:nf,endingEnd:nf}}intervalChanged_(t,e,i){let r=this.parameterPositions,o=t-2,l=t+1,c=r[o],u=r[l];if(c===void 0)switch(this.getSettings_().endingStart){case sf:o=t,c=2*e-i;break;case rf:o=r.length-2,c=e+r[o]-r[o+1];break;default:o=t,c=i}if(u===void 0)switch(this.getSettings_().endingEnd){case sf:l=t,u=2*i-e;break;case rf:l=1,u=i+r[1]-r[0];break;default:l=t-1,u=e}let d=(i-e)*.5,f=this.valueSize;this._weightPrev=d/(e-c),this._weightNext=d/(u-i),this._offsetPrev=o*f,this._offsetNext=l*f}interpolate_(t,e,i,r){let o=this.resultBuffer,l=this.sampleValues,c=this.valueSize,u=t*c,d=u-c,f=this._offsetPrev,g=this._offsetNext,m=this._weightPrev,_=this._weightNext,M=(i-e)/(r-e),w=M*M,v=w*M,y=-m*v+2*m*w-m*M,b=(1+m)*v+(-1.5-2*m)*w+(-.5+m)*M+1,E=(-1-_)*v+(1.5+_)*w+.5*M,T=_*v-_*w;for(let N=0;N!==c;++N)o[N]=y*l[f+N]+b*l[d+N]+E*l[u+N]+T*l[g+N];return o}},Ph=class extends Vs{constructor(t,e,i,r){super(t,e,i,r)}interpolate_(t,e,i,r){let o=this.resultBuffer,l=this.sampleValues,c=this.valueSize,u=t*c,d=u-c,f=(i-e)/(r-e),g=1-f;for(let m=0;m!==c;++m)o[m]=l[d+m]*g+l[u+m]*f;return o}},Rh=class extends Vs{constructor(t,e,i,r){super(t,e,i,r)}interpolate_(t){return this.copySampleValue_(t-1)}},Ih=class extends Vs{interpolate_(t,e,i,r){let o=this.resultBuffer,l=this.sampleValues,c=this.valueSize,u=t*c,d=u-c,f=this.inTangents,g=this.outTangents;if(!f||!g){let M=(i-e)/(r-e),w=1-M;for(let v=0;v!==c;++v)o[v]=l[d+v]*w+l[u+v]*M;return o}let m=c*2,_=t-1;for(let M=0;M!==c;++M){let w=l[d+M],v=l[u+M],y=_*m+M*2,b=g[y],E=g[y+1],T=t*m+M*2,N=f[T],C=f[T+1],x=Sy(i,e,b,N,r);o[M]=r_(x,w,E,C,v)}return o}};function r_(n,t,e,i,r){let o=1-n;return o*o*o*t+3*o*o*n*e+3*o*n*n*i+n*n*n*r}function My(n,t,e,i,r){let o=1-n;return 3*o*o*(e-t)+6*o*n*(i-e)+3*n*n*(r-i)}function Sy(n,t,e,i,r){let o=(n-t)/(r-t);for(let l=0;l<8;l++){let c=r_(o,t,e,i,r)-n;if(Math.abs(c)<1e-10)break;let u=My(o,t,e,i,r);if(Math.abs(u)<1e-10)break;o=Math.max(0,Math.min(1,o-c/u))}return o}var ei=class{constructor(t,e,i,r){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=mo(e,this.TimeBufferType),this.values=mo(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:mo(t.times,Array),values:mo(t.values,Array)};let r=t.getInterpolation();r!==t.DefaultInterpolation&&(i.interpolation=r),jc(t.settings)&&(i.settings={inTangents:mo(t.settings.inTangents,Array),outTangents:mo(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Rh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ph(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ch(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Ih(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Da:e=this.InterpolantFactoryMethodDiscrete;break;case fh:e=this.InterpolantFactoryMethodLinear;break;case nh:e=this.InterpolantFactoryMethodSmooth;break;case ef:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return re("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Da;case this.InterpolantFactoryMethodLinear:return fh;case this.InterpolantFactoryMethodSmooth:return nh;case this.InterpolantFactoryMethodBezier:return ef}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,r=e.length;i!==r;++i)e[i]+=t;jc(this.settings)&&(cg(this.settings.inTangents,t),cg(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,r=e.length;i!==r;++i)e[i]*=t;jc(this.settings)&&(hg(this.settings.inTangents,t),hg(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,r=i.length,o=0,l=r-1;for(;o!==r&&i[o]<t;)++o;for(;l!==-1&&i[l]>e;)--l;if(++l,o!==0||l!==r){o>=l&&(l=Math.max(l,1),o=l-1);let c=this.getValueSize();this.times=i.slice(o,l),this.values=this.values.slice(o*c,l*c)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(ne("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,r=this.values,o=i.length;o===0&&(ne("KeyframeTrack: Track is empty.",this),t=!1);let l=null;for(let c=0;c!==o;c++){let u=i[c];if(typeof u=="number"&&isNaN(u)){ne("KeyframeTrack: Time is not a valid number.",this,c,u),t=!1;break}if(l!==null&&l>u){ne("KeyframeTrack: Out of order keys.",this,c,u,l),t=!1;break}l=u}if(r!==void 0&&cx(r))for(let c=0,u=r.length;c!==u;++c){let d=r[c];if(isNaN(d)){ne("KeyframeTrack: Value is not a valid number.",this,c,d),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===nh,o=t.length-1,l=1;for(let c=1;c<o;++c){let u=!1,d=t[c],f=t[c+1];if(d!==f&&(c!==1||d!==t[0]))if(r)u=!0;else{let g=c*i,m=g-i,_=g+i;for(let M=0;M!==i;++M){let w=e[g+M];if(w!==e[m+M]||w!==e[_+M]){u=!0;break}}}if(u){if(c!==l){t[l]=t[c];let g=c*i,m=l*i;for(let _=0;_!==i;++_)e[m+_]=e[g+_]}++l}}if(o>0){t[l]=t[o];for(let c=o*i,u=l*i,d=0;d!==i;++d)e[u+d]=e[c+d];++l}return l!==t.length?(this.times=t.slice(0,l),this.values=e.slice(0,l*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,r=new i(this.name,t,e);return r.createInterpolant=this.createInterpolant,jc(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};function cg(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function hg(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}ei.prototype.ValueTypeName="";ei.prototype.TimeBufferType=Float32Array;ei.prototype.ValueBufferType=Float32Array;ei.prototype.DefaultInterpolation=fh;var Hs=class extends ei{constructor(t,e,i){super(t,e,i)}};Hs.prototype.ValueTypeName="bool";Hs.prototype.ValueBufferType=Array;Hs.prototype.DefaultInterpolation=Da;Hs.prototype.InterpolantFactoryMethodLinear=void 0;Hs.prototype.InterpolantFactoryMethodSmooth=void 0;var Lh=class extends ei{constructor(t,e,i,r){super(t,e,i,r)}};Lh.prototype.ValueTypeName="color";var Nh=class extends ei{constructor(t,e,i,r){super(t,e,i,r)}};Nh.prototype.ValueTypeName="number";var Dh=class extends Vs{constructor(t,e,i,r){super(t,e,i,r)}interpolate_(t,e,i,r){let o=this.resultBuffer,l=this.sampleValues,c=this.valueSize,u=(i-e)/(r-e),d=t*c;for(let f=d+c;d!==f;d+=4)fi.slerpFlat(o,0,l,d-c,l,d,u);return o}},ol=class extends ei{constructor(t,e,i,r){super(t,e,i,r)}InterpolantFactoryMethodLinear(t){return new Dh(this.times,this.values,this.getValueSize(),t)}};ol.prototype.ValueTypeName="quaternion";ol.prototype.InterpolantFactoryMethodSmooth=void 0;var Ws=class extends ei{constructor(t,e,i){super(t,e,i)}};Ws.prototype.ValueTypeName="string";Ws.prototype.ValueBufferType=Array;Ws.prototype.DefaultInterpolation=Da;Ws.prototype.InterpolantFactoryMethodLinear=void 0;Ws.prototype.InterpolantFactoryMethodSmooth=void 0;var Uh=class extends ei{constructor(t,e,i,r){super(t,e,i,r)}};Uh.prototype.ValueTypeName="vector";var Oh=class{constructor(t,e,i){let r=this,o=!1,l=0,c=0,u,d=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(f){c++,o===!1&&r.onStart!==void 0&&r.onStart(f,l,c),o=!0},this.itemEnd=function(f){l++,r.onProgress!==void 0&&r.onProgress(f,l,c),l===c&&(o=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(f){r.onError!==void 0&&r.onError(f)},this.resolveURL=function(f){return f=f.normalize("NFC"),u?u(f):f},this.setURLModifier=function(f){return u=f,this},this.addHandler=function(f,g){return d.push(f,g),this},this.removeHandler=function(f){let g=d.indexOf(f);return g!==-1&&d.splice(g,2),this},this.getHandler=function(f){for(let g=0,m=d.length;g<m;g+=2){let _=d[g],M=d[g+1];if(_.global&&(_.lastIndex=0),_.test(f))return M}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},o_=new Oh,Fh=class{constructor(t){this.manager=t!==void 0?t:o_,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(r,o){i.load(t,r,e,o)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Fh.DEFAULT_MATERIAL_NAME="__DEFAULT";var Uo=class extends Rn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new jt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},al=class extends Uo{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Rn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new jt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},tf=new Ae,ug=new z,dg=new z,ll=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ft(512,512),this.mapType=Xn,this.map=null,this.mapPass=null,this.matrix=new Ae,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ks,this._frameExtents=new ft(1,1),this._viewportCount=1,this._viewports=[new Be(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;ug.setFromMatrixPosition(t.matrixWorld),e.position.copy(ug),dg.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(dg),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,r){tf.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(tf,t.coordinateSystem,t.reversedDepth);let o=this._frameExtents,l=r?r.z/o.x:1,c=r?r.w/o.y:1,u=r?r.x/o.x:0,d=r?r.y/o.y:0;t.coordinateSystem===yo||t.reversedDepth?e.set(.5*l,0,0,.5*l+u,0,.5*c,0,.5*c+d,0,0,1,0,0,0,0,1):e.set(.5*l,0,0,.5*l+u,0,.5*c,0,.5*c+d,0,0,.5,.5,0,0,0,1),e.multiply(tf)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Qc=new z,th=new fi,Ni=new z,cl=class extends Rn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ae,this.projectionMatrix=new Ae,this.projectionMatrixInverse=new Ae,this.coordinateSystem=di,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Qc,th,Ni),Ni.x===1&&Ni.y===1&&Ni.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Qc,th,Ni.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){let r=super.updateWorldMatrix(t,e,i);return this.matrixWorld.decompose(Qc,th,Ni),Ni.x===1&&Ni.y===1&&Ni.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Qc,th,Ni.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},zs=new z,fg=new ft,pg=new ft,Pn=class extends cl{constructor(t=50,e=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=So*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ra*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return So*2*Math.atan(Math.tan(Ra*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){zs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(zs.x,zs.y).multiplyScalar(-t/zs.z),zs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(zs.x,zs.y).multiplyScalar(-t/zs.z)}getViewSize(t,e){return this.getViewBounds(t,fg,pg),e.subVectors(pg,fg)}setViewOffset(t,e,i,r,o,l){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=r,this.view.width=o,this.view.height=l,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Ra*.5*this.fov)/this.zoom,i=2*e,r=this.aspect*i,o=-.5*r,l=this.view;if(this.view!==null&&this.view.enabled){let u=l.fullWidth,d=l.fullHeight;o+=l.offsetX*r/u,e-=l.offsetY*i/d,r*=l.width/u,i*=l.height/d}let c=this.filmOffset;c!==0&&(o+=t*c/this.getFilmWidth()),this.projectionMatrix.makePerspective(o,o+r,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var uf=class extends ll{constructor(){super(new Pn(90,1,.5,500)),this.isPointLightShadow=!0}},hl=class extends Uo{constructor(t,e,i=0,r=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new uf}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},Ar=class extends cl{constructor(t=-1,e=1,i=1,r=-1,o=.1,l=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=r,this.near=o,this.far=l,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,r,o,l){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=r,this.view.width=o,this.view.height=l,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,o=i-t,l=i+t,c=r+e,u=r-e;if(this.view!==null&&this.view.enabled){let d=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=d*this.view.offsetX,l=o+d*this.view.width,c-=f*this.view.offsetY,u=c-f*this.view.height}this.projectionMatrix.makeOrthographic(o,l,c,u,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},df=class extends ll{constructor(){super(new Ar(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Oo=class extends Uo{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Rn.DEFAULT_UP),this.updateMatrix(),this.target=new Rn,this.shadow=new df}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var go=-90,_o=1,Fo=class extends Rn{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Pn(go,_o,t,e);r.layers=this.layers,this.add(r);let o=new Pn(go,_o,t,e);o.layers=this.layers,this.add(o);let l=new Pn(go,_o,t,e);l.layers=this.layers,this.add(l);let c=new Pn(go,_o,t,e);c.layers=this.layers,this.add(c);let u=new Pn(go,_o,t,e);u.layers=this.layers,this.add(u);let d=new Pn(go,_o,t,e);d.layers=this.layers,this.add(d)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,r,o,l,c,u]=e;for(let d of e)this.remove(d);if(t===di)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),l.up.set(0,0,1),l.lookAt(0,-1,0),c.up.set(0,1,0),c.lookAt(0,0,1),u.up.set(0,1,0),u.lookAt(0,0,-1);else if(t===yo)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),l.up.set(0,0,-1),l.lookAt(0,-1,0),c.up.set(0,-1,0),c.lookAt(0,0,1),u.up.set(0,-1,0),u.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let d of e)this.add(d),d.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[o,l,c,u,d,f]=this.children,g=t.getRenderTarget(),m=t.getActiveCubeFace(),_=t.getActiveMipmapLevel(),M=t.xr.enabled;t.xr.enabled=!1;let w=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let v=!1;t.isWebGLRenderer===!0?v=t.state.buffers.depth.getReversed():v=t.reversedDepthBuffer,t.setRenderTarget(i,0,r),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,1,r),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,2,r),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(i,3,r),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(i,4,r),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,d),i.texture.mipmapsAutoUpdate=w,t.setRenderTarget(i,5,r),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,f),t.setRenderTarget(g,m,_),t.xr.enabled=M,i.texture.needsPMREMUpdate=!0}},Bh=class extends Pn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},Cr=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=by.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function by(){this._document.hidden===!1&&this.reset()}var kf="\\[\\]\\.:\\/",wy=new RegExp("["+kf+"]","g"),Gf="[^"+kf+"]",Ty="[^"+kf.replace("\\.","")+"]",Ey=/((?:WC+[\/:])*)/.source.replace("WC",Gf),Ay=/(WCOD+)?/.source.replace("WCOD",Ty),Cy=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Gf),Py=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Gf),Ry=new RegExp("^"+Ey+Ay+Cy+Py+"$"),Iy=["material","materials","bones","map"],eh=["__proto__","constructor","prototype"],ff=class{constructor(t,e,i){let r=i||We.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,r)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,o=i.length;r!==o;++r)i[r].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},We=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(wy,"")}static parseTrackName(t){let e=Ry.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let o=i.nodeName.substring(r+1);Iy.indexOf(o)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=o)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(o){for(let l=0;l<o.length;l++){let c=o[l];if(c.name===e||c.uuid===e)return c;let u=i(c.children);if(u)return u}return null},r=i(t.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let r=0,o=i.length;r!==o;++r)t[e++]=i[r]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let r=0,o=i.length;r!==o;++r)i[r]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let r=0,o=i.length;r!==o;++r)i[r]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let r=0,o=i.length;r!==o;++r)i[r]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,r=e.propertyName,o=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){re("PropertyBinding: No target node found for track: "+this.path+".");return}if(eh.includes(i)||eh.includes(e.objectIndex)||eh.includes(r)||eh.includes(o)){ne("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let d=e.objectIndex;switch(i){case"materials":if(!t.material){ne("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){ne("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){ne("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let f=0;f<t.length;f++)if(t[f].name===d){d=f;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){ne("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){ne("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){ne("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(d!==void 0){if(t[d]===void 0){ne("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[d]}}let l=t[r];if(l===void 0){let d=e.nodeName;ne("PropertyBinding: Trying to update property for track: "+d+"."+r+" but it wasn't found.",t);return}let c=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?c=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(c=this.Versioning.MatrixWorldNeedsUpdate);let u=this.BindingType.Direct;if(o!==void 0){if(r==="morphTargetInfluences"){if(!t.geometry){ne("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){ne("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[o]!==void 0&&(o=t.morphTargetDictionary[o])}if(l[o]===void 0){ne("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}u=this.BindingType.ArrayElement,this.resolvedProperty=l,this.propertyIndex=o}else l.fromArray!==void 0&&l.toArray!==void 0?(u=this.BindingType.HasFromToArray,this.resolvedProperty=l):Array.isArray(l)?(u=this.BindingType.EntireArray,this.resolvedProperty=l):this.propertyName=r;this.getValue=this.GetterByBindingType[u],this.setValue=this.SetterByBindingTypeAndVersioning[u][c]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};We.Composite=ff;We.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};We.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};We.prototype.GetterByBindingType=[We.prototype._getValue_direct,We.prototype._getValue_array,We.prototype._getValue_arrayElement,We.prototype._getValue_toArray];We.prototype.SetterByBindingTypeAndVersioning=[[We.prototype._setValue_direct,We.prototype._setValue_direct_setNeedsUpdate,We.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[We.prototype._setValue_array,We.prototype._setValue_array_setNeedsUpdate,We.prototype._setValue_array_setMatrixWorldNeedsUpdate],[We.prototype._setValue_arrayElement,We.prototype._setValue_arrayElement_setNeedsUpdate,We.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[We.prototype._setValue_fromArray,We.prototype._setValue_fromArray_setNeedsUpdate,We.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var AT=new Float32Array(1);var mg=new Ae,ul=class{constructor(t,e,i=0,r=1/0){this.ray=new Po(t,e),this.near=i,this.far=r,this.camera=null,this.layers=new wo,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):ne("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return mg.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(mg),this}intersectObject(t,e=!0,i=[]){return pf(t,this,i,e),i.sort(gg),i}intersectObjects(t,e=!0,i=[]){for(let r=0,o=t.length;r<o;r++)pf(t[r],this,i,e);return i.sort(gg),i}};function gg(n,t){return n.distance-t.distance}function pf(n,t,e,i){let r=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(r=!1),r===!0&&i===!0){let o=n.children;for(let l=0,c=o.length;l<c;l++)pf(o[l],t,e,!0)}}var mf=class{static{this.prototype.isMatrix2=!0}constructor(t,e,i,r){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,r)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,r){let o=this.elements;return o[0]=t,o[2]=e,o[1]=i,o[3]=r,this}};function Vf(n,t,e,i){let r=Ly(i);switch(e){case Cf:return n*t;case Hh:return n*t/r.components*r.byteLength;case Wh:return n*t/r.components*r.byteLength;case qs:return n*t*2/r.components*r.byteLength;case Xh:return n*t*2/r.components*r.byteLength;case Pf:return n*t*3/r.components*r.byteLength;case Ei:return n*t*4/r.components*r.byteLength;case Zh:return n*t*4/r.components*r.byteLength;case yl:case Ml:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Sl:case bl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Yh:case $h:return Math.max(n,16)*Math.max(t,8)/4;case qh:case Jh:return Math.max(n,8)*Math.max(t,8)/2;case Kh:case jh:case tu:case eu:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Qh:case wl:case nu:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case iu:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case su:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case ru:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case ou:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case au:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case lu:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case cu:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case hu:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case uu:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case du:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case fu:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case pu:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case mu:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case gu:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case _u:case vu:case xu:return Math.ceil(n/4)*Math.ceil(t/4)*16;case yu:case Mu:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Tl:case Su:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Ly(n){switch(n){case Xn:case wf:return{byteLength:1,components:1};case ko:case Tf:case cn:return{byteLength:2,components:1};case Gh:case Vh:return{byteLength:2,components:4};case Ti:case kh:case ni:return{byteLength:4,components:1};case Ef:case Af:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?re("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function C_(){let n=null,t=!1,e=null,i=null;function r(o,l){i=n.requestAnimationFrame(r),e(o,l)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(r),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(o){e=o},setContext:function(o){n=o}}}function Dy(n){let t=new WeakMap;function e(u,d){let f=u.array,g=u.usage,m=f.byteLength,_=n.createBuffer();n.bindBuffer(d,_),n.bufferData(d,f,g),u.onUploadCallback();let M;if(f instanceof Float32Array)M=n.FLOAT;else if(typeof Float16Array<"u"&&f instanceof Float16Array)M=n.HALF_FLOAT;else if(f instanceof Uint16Array)M=n.UNSIGNED_SHORT;else if(f instanceof Int16Array)M=n.SHORT;else if(f instanceof Uint32Array)M=n.UNSIGNED_INT;else if(f instanceof Int32Array)M=n.INT;else if(f instanceof Int8Array)M=n.BYTE;else if(f instanceof Uint8Array)M=n.UNSIGNED_BYTE;else if(f instanceof Uint8ClampedArray)M=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+f);return{buffer:_,type:M,bytesPerElement:f.BYTES_PER_ELEMENT,version:u.version,size:m}}function i(u,d,f){let g=d.array,m=d.updateRanges;if(n.bindBuffer(f,u),m.length===0)n.bufferSubData(f,0,g);else{m.sort(r);let _=0;for(let M=1;M<m.length;M++){let w=m[_],v=m[M];v.start<=w.start+w.count+1?w.count=Math.max(w.count,v.start+v.count-w.start):(++_,m[_]=v)}m.length=_+1;for(let M=0,w=m.length;M<w;M++){let v=m[M];n.bufferSubData(f,v.start*g.BYTES_PER_ELEMENT,g,v.start,v.count)}d.clearUpdateRanges()}d.onUploadCallback()}function r(u,d){return u.start-d.start}function o(u){return u.isInterleavedBufferAttribute&&(u=u.data),t.get(u)}function l(u){u.isInterleavedBufferAttribute&&(u=u.data);let d=t.get(u);d&&(n.deleteBuffer(d.buffer),t.delete(u))}function c(u,d){if(u.isInterleavedBufferAttribute&&(u=u.data),u.isGLBufferAttribute){let g=t.get(u);(!g||g.version<u.version)&&t.set(u,{buffer:u.buffer,type:u.type,bytesPerElement:u.elementSize,version:u.version});return}let f=t.get(u);if(f===void 0)t.set(u,e(u,d));else if(f.version<u.version){if(f.size!==u.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(f.buffer,u,d),f.version=u.version}}return{get:o,remove:l,update:c}}var Uy=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Oy=`#ifdef USE_ALPHAHASH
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
#endif`,Fy=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,By=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,zy=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ky=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Gy=`#ifdef USE_AOMAP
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
#endif`,Vy=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Hy=`#ifdef USE_BATCHING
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
#endif`,Wy=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Xy=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Zy=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,qy=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Yy=`#ifdef USE_IRIDESCENCE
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
#endif`,Jy=`#ifdef USE_BUMPMAP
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
#endif`,$y=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Ky=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,jy=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Qy=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,t1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,e1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,n1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,i1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,s1=`#define PI 3.141592653589793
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
} // validated`,r1=`vec3 transformedNormal = objectNormal;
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
#endif`,o1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,a1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,l1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,c1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,h1="gl_FragColor = linearToOutputTexel( gl_FragColor );",u1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,d1=`#ifdef USE_ENVMAP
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
#endif`,f1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,p1=`#ifdef USE_ENVMAP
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
#endif`,m1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,g1=`#ifdef USE_ENVMAP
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
#endif`,_1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,v1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,x1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,y1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,M1=`#ifdef USE_GRADIENTMAP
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
}`,S1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,b1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,w1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,T1=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,E1=`#ifdef USE_ANISOTROPY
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
#endif`,A1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,C1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,P1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,R1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,I1=`PhysicalMaterial material;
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
#endif`,L1=`uniform sampler2D dfgLUT;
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
}`,N1=`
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
#endif`,D1=`#if defined( RE_IndirectDiffuse )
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
#endif`,U1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,O1=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,F1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,B1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,z1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,k1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,G1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,V1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,H1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,W1=`#if defined( USE_POINTS_UV )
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
#endif`,X1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Z1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,q1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Y1=`#if defined( USE_MORPHCOLORS )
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
#endif`,J1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$1=`#ifdef USE_MORPHTARGETS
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
#endif`,K1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,j1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Q1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,tM=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,eM=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,nM=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,iM=`#ifdef USE_NORMALMAP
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
#endif`,sM=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,rM=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,oM=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,aM=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,lM=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,cM=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,hM=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,uM=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dM=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,fM=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,pM=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,mM=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,gM=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,_M=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,vM=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,xM=`float getShadowMask() {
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
}`,yM=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,MM=`#ifdef USE_SKINNING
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
#endif`,SM=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,bM=`#ifdef USE_SKINNING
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
#endif`,wM=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,TM=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,EM=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,AM=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,CM=`#ifdef USE_TRANSMISSION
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
#endif`,PM=`#ifdef USE_TRANSMISSION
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
#endif`,RM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,IM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,LM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,NM=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,DM=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,UM=`uniform sampler2D t2D;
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
}`,OM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,FM=`uniform float backgroundBlurriness;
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
}`,BM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,zM=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,kM=`#include <common>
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
}`,GM=`#if DEPTH_PACKING == 3200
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
}`,VM=`#define DISTANCE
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
}`,HM=`#define DISTANCE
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
}`,WM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,XM=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ZM=`uniform float scale;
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
}`,qM=`uniform vec3 diffuse;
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
}`,YM=`#include <common>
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
}`,JM=`uniform vec3 diffuse;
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
}`,$M=`#define LAMBERT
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
}`,KM=`#define LAMBERT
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
}`,jM=`#define MATCAP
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
}`,QM=`#define MATCAP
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
}`,tS=`#define NORMAL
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
}`,eS=`#define NORMAL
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
}`,nS=`#define PHONG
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
}`,iS=`#define PHONG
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
}`,sS=`#define STANDARD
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
}`,rS=`#define STANDARD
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
}`,oS=`#define TOON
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
}`,aS=`#define TOON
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
}`,lS=`uniform float size;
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
}`,cS=`uniform vec3 diffuse;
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
}`,hS=`#include <common>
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
}`,uS=`uniform vec3 color;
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
}`,dS=`uniform float rotation;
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
}`,fS=`uniform vec3 diffuse;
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
}`,ye={alphahash_fragment:Uy,alphahash_pars_fragment:Oy,alphamap_fragment:Fy,alphamap_pars_fragment:By,alphatest_fragment:zy,alphatest_pars_fragment:ky,aomap_fragment:Gy,aomap_pars_fragment:Vy,batching_pars_vertex:Hy,batching_vertex:Wy,begin_vertex:Xy,beginnormal_vertex:Zy,bsdfs:qy,iridescence_fragment:Yy,bumpmap_pars_fragment:Jy,clipping_planes_fragment:$y,clipping_planes_pars_fragment:Ky,clipping_planes_pars_vertex:jy,clipping_planes_vertex:Qy,color_fragment:t1,color_pars_fragment:e1,color_pars_vertex:n1,color_vertex:i1,common:s1,defaultnormal_vertex:r1,displacementmap_pars_vertex:o1,displacementmap_vertex:a1,emissivemap_fragment:l1,emissivemap_pars_fragment:c1,colorspace_fragment:h1,colorspace_pars_fragment:u1,envmap_fragment:d1,envmap_common_pars_fragment:f1,envmap_pars_fragment:p1,envmap_pars_vertex:m1,envmap_physical_pars_fragment:E1,envmap_vertex:g1,fog_vertex:_1,fog_pars_vertex:v1,fog_fragment:x1,fog_pars_fragment:y1,gradientmap_pars_fragment:M1,lightmap_pars_fragment:S1,lights_lambert_fragment:b1,lights_lambert_pars_fragment:w1,lights_pars_begin:T1,lights_toon_fragment:A1,lights_toon_pars_fragment:C1,lights_phong_fragment:P1,lights_phong_pars_fragment:R1,lights_physical_fragment:I1,lights_physical_pars_fragment:L1,lights_fragment_begin:N1,lights_fragment_maps:D1,lights_fragment_end:U1,lightprobes_pars_fragment:O1,logdepthbuf_fragment:F1,logdepthbuf_pars_fragment:B1,logdepthbuf_pars_vertex:z1,logdepthbuf_vertex:k1,map_fragment:G1,map_pars_fragment:V1,map_particle_fragment:H1,map_particle_pars_fragment:W1,metalnessmap_fragment:X1,metalnessmap_pars_fragment:Z1,morphinstance_vertex:q1,morphcolor_vertex:Y1,morphnormal_vertex:J1,morphtarget_pars_vertex:$1,morphtarget_vertex:K1,normal_fragment_begin:j1,normal_fragment_maps:Q1,normal_pars_fragment:tM,normal_pars_vertex:eM,normal_vertex:nM,normalmap_pars_fragment:iM,clearcoat_normal_fragment_begin:sM,clearcoat_normal_fragment_maps:rM,clearcoat_pars_fragment:oM,iridescence_pars_fragment:aM,opaque_fragment:lM,packing:cM,premultiplied_alpha_fragment:hM,project_vertex:uM,dithering_fragment:dM,dithering_pars_fragment:fM,roughnessmap_fragment:pM,roughnessmap_pars_fragment:mM,shadowmap_pars_fragment:gM,shadowmap_pars_vertex:_M,shadowmap_vertex:vM,shadowmask_pars_fragment:xM,skinbase_vertex:yM,skinning_pars_vertex:MM,skinning_vertex:SM,skinnormal_vertex:bM,specularmap_fragment:wM,specularmap_pars_fragment:TM,tonemapping_fragment:EM,tonemapping_pars_fragment:AM,transmission_fragment:CM,transmission_pars_fragment:PM,uv_pars_fragment:RM,uv_pars_vertex:IM,uv_vertex:LM,worldpos_vertex:NM,background_vert:DM,background_frag:UM,backgroundCube_vert:OM,backgroundCube_frag:FM,cube_vert:BM,cube_frag:zM,depth_vert:kM,depth_frag:GM,distance_vert:VM,distance_frag:HM,equirect_vert:WM,equirect_frag:XM,linedashed_vert:ZM,linedashed_frag:qM,meshbasic_vert:YM,meshbasic_frag:JM,meshlambert_vert:$M,meshlambert_frag:KM,meshmatcap_vert:jM,meshmatcap_frag:QM,meshnormal_vert:tS,meshnormal_frag:eS,meshphong_vert:nS,meshphong_frag:iS,meshphysical_vert:sS,meshphysical_frag:rS,meshtoon_vert:oS,meshtoon_frag:aS,points_vert:lS,points_frag:cS,shadow_vert:hS,shadow_frag:uS,sprite_vert:dS,sprite_frag:fS},Pl=class extends en{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},r=[i,i,i,i,i,i];this.texture=new Za(r),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new wi(5,5,5),o=new Ye({name:"CubemapFromEquirect",uniforms:Ur(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Mn,blending:Ms});o.uniforms.tEquirect.value=e;let l=new Ne(r,o),c=e.minFilter;return e.minFilter===Nr&&(e.minFilter=Fn),new Fo(1,10,this).update(t,l),e.minFilter=c,l.geometry.dispose(),l.material.dispose(),this}clear(t,e=!0,i=!0,r=!0){let o=t.getRenderTarget();for(let l=0;l<6;l++)t.setRenderTarget(this,l),t.clear(e,i,r);t.setRenderTarget(o)}},Au=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Fo(1,10,null),this._boxMesh=new Ne(new wi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let i;return t.mapping===Ss||t.mapping===Zs?(this._cubemapMaterial===null&&(this._cubemapMaterial=l_(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=a_(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=t,this.render(e,0,i),e}render(t,e,i){let r=this._boxMesh,o=this._cubeCamera;r.material=i,o.renderTarget=t,o.activeMipmapLevel=e;let l=t.width>>e;t.viewport.set(0,0,l,l),o.update(this._renderer,r),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=l_(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=a_(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Cu(n,t,e){return new Pl(n,{minFilter:Nr,generateMipmaps:t,type:cn,colorSpace:Ua,depthBuffer:e})}function Ho(n,t,e){return new Ye({name:n,uniforms:t,vertexShader:ye.cube_vert,fragmentShader:e,side:Mn,blending:Ms,depthTest:!1,depthWrite:!1})}function a_(n){return Ho(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function l_(n){return Ho(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var pS=256,c_=256,mS=512,Xf=class{constructor(t){this._cubeMapGenerator=new Au(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,i=null){let r=e*9-1,o=(r<0?Math.max(r+1,0):Math.pow(2,r))/64,l=Math.min(Math.max(El(6/o),16),pS),c=Math.min(2*l,c_),u=2/c,d=2/l,f=Math.max(Math.sqrt(Math.max(o*o-d*d/3-u*u/6,0)),.25*d);i!==null&&i.width!==l&&(i.dispose(),i=null),i===null&&(i=Cu(l,!1,!1),i.texture.minFilter=Fn);let g=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=gS());let m=this._blurMaterial.uniforms;return m.envMap.value=g.texture,m.falloff.value=-.5/(f*f),m.level.value=Math.log2(g.width/c),m.sourceSize.value=c,m.radius.value=l>16?Math.ceil(4*f/u):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,r=t.mapping===Ss||t.mapping===Zs?e[0].width||e[0].image.width:e.width/8,o=Math.min(Math.max(El(r),c_),mS);return this._sourceTarget!==null&&this._sourceTarget.width!==o&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Cu(o,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function gS(){return Ho("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Ft={common:{diffuse:{value:new jt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ce},alphaMap:{value:null},alphaMapTransform:{value:new ce},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ce}},envmap:{envMap:{value:null},envMapRotation:{value:new ce},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ce}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ce}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ce},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ce},normalScale:{value:new ft(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ce},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ce}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ce}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ce}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new jt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new jt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ce},alphaTest:{value:0},uvTransform:{value:new ce}},sprite:{diffuse:{value:new jt(16777215)},opacity:{value:1},center:{value:new ft(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ce},alphaMap:{value:null},alphaMapTransform:{value:new ce},alphaTest:{value:0}}},Zi={basic:{uniforms:Ln([Ft.common,Ft.specularmap,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.fog]),vertexShader:ye.meshbasic_vert,fragmentShader:ye.meshbasic_frag},lambert:{uniforms:Ln([Ft.common,Ft.specularmap,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.fog,Ft.lights,{emissive:{value:new jt(0)},envMapIntensity:{value:1}}]),vertexShader:ye.meshlambert_vert,fragmentShader:ye.meshlambert_frag},phong:{uniforms:Ln([Ft.common,Ft.specularmap,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.fog,Ft.lights,{emissive:{value:new jt(0)},specular:{value:new jt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ye.meshphong_vert,fragmentShader:ye.meshphong_frag},standard:{uniforms:Ln([Ft.common,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.roughnessmap,Ft.metalnessmap,Ft.fog,Ft.lights,{emissive:{value:new jt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ye.meshphysical_vert,fragmentShader:ye.meshphysical_frag},toon:{uniforms:Ln([Ft.common,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.gradientmap,Ft.fog,Ft.lights,{emissive:{value:new jt(0)}}]),vertexShader:ye.meshtoon_vert,fragmentShader:ye.meshtoon_frag},matcap:{uniforms:Ln([Ft.common,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.fog,{matcap:{value:null}}]),vertexShader:ye.meshmatcap_vert,fragmentShader:ye.meshmatcap_frag},points:{uniforms:Ln([Ft.points,Ft.fog]),vertexShader:ye.points_vert,fragmentShader:ye.points_frag},dashed:{uniforms:Ln([Ft.common,Ft.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ye.linedashed_vert,fragmentShader:ye.linedashed_frag},depth:{uniforms:Ln([Ft.common,Ft.displacementmap]),vertexShader:ye.depth_vert,fragmentShader:ye.depth_frag},normal:{uniforms:Ln([Ft.common,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,{opacity:{value:1}}]),vertexShader:ye.meshnormal_vert,fragmentShader:ye.meshnormal_frag},sprite:{uniforms:Ln([Ft.sprite,Ft.fog]),vertexShader:ye.sprite_vert,fragmentShader:ye.sprite_frag},background:{uniforms:{uvTransform:{value:new ce},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ye.background_vert,fragmentShader:ye.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ce}},vertexShader:ye.backgroundCube_vert,fragmentShader:ye.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ye.cube_vert,fragmentShader:ye.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ye.equirect_vert,fragmentShader:ye.equirect_frag},distance:{uniforms:Ln([Ft.common,Ft.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ye.distance_vert,fragmentShader:ye.distance_frag},shadow:{uniforms:Ln([Ft.lights,Ft.fog,{color:{value:new jt(0)},opacity:{value:1}}]),vertexShader:ye.shadow_vert,fragmentShader:ye.shadow_frag}};Zi.physical={uniforms:Ln([Zi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ce},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ce},clearcoatNormalScale:{value:new ft(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ce},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ce},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ce},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ce},sheen:{value:0},sheenColor:{value:new jt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ce},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ce},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ce},transmissionSamplerSize:{value:new ft},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ce},attenuationDistance:{value:0},attenuationColor:{value:new jt(0)},specularColor:{value:new jt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ce},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ce},anisotropyVector:{value:new ft},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ce}}]),vertexShader:ye.meshphysical_vert,fragmentShader:ye.meshphysical_frag};var Tu={r:0,b:0,g:0},_S=new Ae,P_=new ce;P_.set(-1,0,0,0,1,0,0,0,1);function vS(n,t,e,i,r,o){let l=new jt(0),c=r===!0?0:1,u,d,f=null,g=0,m=null,_=new WeakMap,M=null;function w(N){let C=N.isScene===!0?N.background:null;if(C&&C.isTexture){let x=C.mapping;(x===Ss||x===Zs||x===vl||x===xl)&&N.backgroundBlurriness>0&&C.isPMREMTexture===!1?C=v(N):C=t.get(C)}return C}function v(N){let C=N.background,x=_.get(N);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},_.set(N,x));let A=N.backgroundBlurriness;if(x.texture!==C||x.version!==C.pmremVersion||x.blurriness!==A){let O=C.image;if(!(O&&(C.isCubeTexture===!0?O.length===6&&O.includes(void 0)===!1:O.height>0)))return null;M===null&&(M=new Xf(n)),x.renderTarget=M.fromTexture(C,A,x.renderTarget),x.texture!==C&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),C.addEventListener("dispose",x.onTextureDispose),x.texture=C),x.version=C.pmremVersion,x.blurriness=A}return x.renderTarget.texture}function y(N){let C=!1,x=w(N);x===null?E(l,c):x&&x.isColor&&(E(x,1),C=!0);let A=n.xr.getEnvironmentBlendMode();A==="additive"?e.buffers.color.setClear(0,0,0,1,o):A==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,o),(n.autoClear||C)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function b(N,C){let x=w(C);x&&x.isCubeTexture?(d===void 0&&(d=new Ne(new wi(1,1,1),new Ye({name:"BackgroundCubeMaterial",uniforms:Ur(Zi.backgroundCube.uniforms),vertexShader:Zi.backgroundCube.vertexShader,fragmentShader:Zi.backgroundCube.fragmentShader,side:Mn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),d.geometry.deleteAttribute("normal"),d.geometry.deleteAttribute("uv"),d.onBeforeRender=function(A,O,D){this.matrixWorld.copyPosition(D.matrixWorld)},Object.defineProperty(d.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(d)),d.material.uniforms.envMap.value=x,d.material.uniforms.backgroundBlurriness.value=C.backgroundBlurriness,d.material.uniforms.backgroundIntensity.value=C.backgroundIntensity,d.material.uniforms.backgroundRotation.value.setFromMatrix4(_S.makeRotationFromEuler(C.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&d.material.uniforms.backgroundRotation.value.premultiply(P_),d.material.toneMapped=we.getTransfer(x.colorSpace)!==De,(f!==x||g!==x.version||m!==n.toneMapping)&&(d.material.needsUpdate=!0,f=x,g=x.version,m=n.toneMapping),d.layers.enableAll(),N.unshift(d,d.geometry,d.material,0,0,null)):x&&x.isTexture&&(u===void 0&&(u=new Ne(new In(2,2),new Ye({name:"BackgroundMaterial",uniforms:Ur(Zi.background.uniforms),vertexShader:Zi.background.vertexShader,fragmentShader:Zi.background.fragmentShader,side:Xs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),Object.defineProperty(u.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(u)),u.material.uniforms.t2D.value=x,u.material.uniforms.backgroundIntensity.value=C.backgroundIntensity,u.material.toneMapped=we.getTransfer(x.colorSpace)!==De,x.matrixAutoUpdate===!0&&x.updateMatrix(),u.material.uniforms.uvTransform.value.copy(x.matrix),(f!==x||g!==x.version||m!==n.toneMapping)&&(u.material.needsUpdate=!0,f=x,g=x.version,m=n.toneMapping),u.layers.enableAll(),N.unshift(u,u.geometry,u.material,0,0,null))}function E(N,C){N.getRGB(Tu,zf(n)),e.buffers.color.setClear(Tu.r,Tu.g,Tu.b,C,o)}function T(){d!==void 0&&(d.geometry.dispose(),d.material.dispose(),d=void 0),u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),_=new WeakMap,M!==null&&(M.dispose(),M=null)}return{getClearColor:function(){return l},setClearColor:function(N,C=1){l.set(N),c=C,E(l,c)},getClearAlpha:function(){return c},setClearAlpha:function(N){c=N,E(l,c)},render:y,addToRenderList:b,dispose:T}}function xS(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=m(null),o=r,l=!1;function c(W,H,V,Z,j){let Y=!1,K=g(W,Z,V,H);o!==K&&(o=K,d(o.object)),Y=_(W,Z,V,j),Y&&M(W,Z,V,j),j!==null&&t.update(j,n.ELEMENT_ARRAY_BUFFER),(Y||l)&&(l=!1,T(W,H,V,Z),j!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(j).buffer))}function u(){return n.createVertexArray()}function d(W){return n.bindVertexArray(W)}function f(W){return n.deleteVertexArray(W)}function g(W,H,V,Z){let j=Z.wireframe===!0,Y=i[H.id];Y===void 0&&(Y={},i[H.id]=Y);let K=W.isInstancedMesh===!0?W.id:0,J=Y[K];J===void 0&&(J={},Y[K]=J);let nt=J[V.id];nt===void 0&&(nt={},J[V.id]=nt);let ht=nt[j];return ht===void 0&&(ht=m(u()),nt[j]=ht),ht}function m(W){let H=[],V=[],Z=[];for(let j=0;j<e;j++)H[j]=0,V[j]=0,Z[j]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:H,enabledAttributes:V,attributeDivisors:Z,object:W,attributes:{},index:null}}function _(W,H,V,Z){let j=o.attributes,Y=H.attributes,K=0,J=V.getAttributes();for(let nt in J)if(J[nt].location>=0){let xt=j[nt],bt=Y[nt];if(bt===void 0&&(nt==="instanceMatrix"&&W.instanceMatrix&&(bt=W.instanceMatrix),nt==="instanceColor"&&W.instanceColor&&(bt=W.instanceColor)),xt===void 0||xt.attribute!==bt||bt&&xt.data!==bt.data)return!0;K++}return o.attributesNum!==K||o.index!==Z}function M(W,H,V,Z){let j={},Y=H.attributes,K=0,J=V.getAttributes();for(let nt in J)if(J[nt].location>=0){let xt=Y[nt];xt===void 0&&(nt==="instanceMatrix"&&W.instanceMatrix&&(xt=W.instanceMatrix),nt==="instanceColor"&&W.instanceColor&&(xt=W.instanceColor));let bt={};bt.attribute=xt,xt&&xt.data&&(bt.data=xt.data),j[nt]=bt,K++}o.attributes=j,o.attributesNum=K,o.index=Z}function w(){let W=o.newAttributes;for(let H=0,V=W.length;H<V;H++)W[H]=0}function v(W){y(W,0)}function y(W,H){let V=o.newAttributes,Z=o.enabledAttributes,j=o.attributeDivisors;V[W]=1,Z[W]===0&&(n.enableVertexAttribArray(W),Z[W]=1),j[W]!==H&&(n.vertexAttribDivisor(W,H),j[W]=H)}function b(){let W=o.newAttributes,H=o.enabledAttributes;for(let V=0,Z=H.length;V<Z;V++)H[V]!==W[V]&&(n.disableVertexAttribArray(V),H[V]=0)}function E(W,H,V,Z,j,Y,K){K===!0?n.vertexAttribIPointer(W,H,V,j,Y):n.vertexAttribPointer(W,H,V,Z,j,Y)}function T(W,H,V,Z){w();let j=Z.attributes,Y=V.getAttributes(),K=H.defaultAttributeValues;for(let J in Y){let nt=Y[J];if(nt.location>=0){let ht=j[J];if(ht===void 0&&(J==="instanceMatrix"&&W.instanceMatrix&&(ht=W.instanceMatrix),J==="instanceColor"&&W.instanceColor&&(ht=W.instanceColor)),ht!==void 0){let xt=ht.normalized,bt=ht.itemSize,Bt=t.get(ht);if(Bt===void 0)continue;let et=Bt.buffer,Tt=Bt.type,zt=Bt.bytesPerElement,$t=Tt===n.INT||Tt===n.UNSIGNED_INT||ht.gpuType===kh;if(ht.isInterleavedBufferAttribute){let Dt=ht.data,Jt=Dt.isInterleavedBuffer===!0?Dt.stride:Dt.itemSize,Ue=ht.offset;if(Dt.isInstancedInterleavedBuffer||Dt.isInstancedBufferAttribute){for(let Kt=0;Kt<nt.locationSize;Kt++)y(nt.location+Kt,Dt.meshPerAttribute);W.isInstancedMesh!==!0&&Z._maxInstanceCount===void 0&&(Z._maxInstanceCount=Dt.meshPerAttribute*Dt.count)}else for(let Kt=0;Kt<nt.locationSize;Kt++)v(nt.location+Kt);n.bindBuffer(n.ARRAY_BUFFER,et);for(let Kt=0;Kt<nt.locationSize;Kt++)E(nt.location+Kt,bt/nt.locationSize,Tt,xt,Jt*zt,(Ue+bt/nt.locationSize*Kt)*zt,$t)}else{if(ht.isInstancedBufferAttribute){for(let Dt=0;Dt<nt.locationSize;Dt++)y(nt.location+Dt,ht.meshPerAttribute);W.isInstancedMesh!==!0&&Z._maxInstanceCount===void 0&&(Z._maxInstanceCount=ht.meshPerAttribute*ht.count)}else for(let Dt=0;Dt<nt.locationSize;Dt++)v(nt.location+Dt);n.bindBuffer(n.ARRAY_BUFFER,et);for(let Dt=0;Dt<nt.locationSize;Dt++)E(nt.location+Dt,bt/nt.locationSize,Tt,xt,bt*zt,bt/nt.locationSize*Dt*zt,$t)}}else if(K!==void 0){let xt=K[J];if(xt!==void 0)switch(xt.length){case 2:n.vertexAttrib2fv(nt.location,xt);break;case 3:n.vertexAttrib3fv(nt.location,xt);break;case 4:n.vertexAttrib4fv(nt.location,xt);break;default:n.vertexAttrib1fv(nt.location,xt)}}}}b()}function N(){O();for(let W in i){let H=i[W];for(let V in H){let Z=H[V];for(let j in Z){let Y=Z[j];for(let K in Y)f(Y[K].object),delete Y[K];delete Z[j]}}delete i[W]}}function C(W){if(i[W.id]===void 0)return;let H=i[W.id];for(let V in H){let Z=H[V];for(let j in Z){let Y=Z[j];for(let K in Y)f(Y[K].object),delete Y[K];delete Z[j]}}delete i[W.id]}function x(W){for(let H in i){let V=i[H];for(let Z in V){let j=V[Z];if(j[W.id]===void 0)continue;let Y=j[W.id];for(let K in Y)f(Y[K].object),delete Y[K];delete j[W.id]}}}function A(W){for(let H in i){let V=i[H],Z=W.isInstancedMesh===!0?W.id:0,j=V[Z];if(j!==void 0){for(let Y in j){let K=j[Y];for(let J in K)f(K[J].object),delete K[J];delete j[Y]}delete V[Z],Object.keys(V).length===0&&delete i[H]}}}function O(){D(),l=!0,o!==r&&(o=r,d(o.object))}function D(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:c,reset:O,resetDefaultState:D,dispose:N,releaseStatesOfGeometry:C,releaseStatesOfObject:A,releaseStatesOfProgram:x,initAttributes:w,enableAttribute:v,disableUnusedAttributes:b}}function yS(n,t,e){let i;function r(u){i=u}function o(u,d){n.drawArrays(i,u,d),e.update(d,i,1)}function l(u,d,f){f!==0&&(n.drawArraysInstanced(i,u,d,f),e.update(d,i,f))}function c(u,d,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,u,0,d,0,f);let m=0;for(let _=0;_<f;_++)m+=d[_];e.update(m,i,1)}this.setMode=r,this.render=o,this.renderInstances=l,this.renderMultiDraw=c}function MS(n,t,e,i){let r;function o(){if(r!==void 0)return r;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");r=n.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function l(x){return!(x!==Ei&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function c(x){let A=x===cn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==Xn&&x!==ni&&!A&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function u(x){if(x==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let d=e.precision!==void 0?e.precision:"highp",f=u(d);f!==d&&(re("WebGLRenderer:",d,"not supported, using",f,"instead."),d=f);let g=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),m=e.logarithmicDepthBuffer===!0&&g===!1;e.reversedDepthBuffer===!0&&g===!1&&re("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&g===!0&&re("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let _=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),M=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),w=n.getParameter(n.MAX_TEXTURE_SIZE),v=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),y=n.getParameter(n.MAX_VERTEX_ATTRIBS),b=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),E=n.getParameter(n.MAX_VARYING_VECTORS),T=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),N=n.getParameter(n.MAX_SAMPLES),C=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:u,textureFormatReadable:l,textureTypeReadable:c,precision:d,logarithmicDepthBuffer:m,reversedDepthBuffer:g,maxTextures:_,maxVertexTextures:M,maxTextureSize:w,maxCubemapSize:v,maxAttributes:y,maxVertexUniforms:b,maxVaryings:E,maxFragmentUniforms:T,maxSamples:N,samples:C}}function SS(n){let t=this,e=null,i=0,r=!1,o=!1,l=new Un,c=new ce,u={value:null,needsUpdate:!1};this.uniform=u,this.numPlanes=0,this.numIntersection=0,this.init=function(g,m){let _=g.length!==0||m||i!==0||r;return r=m,i=g.length,_},this.beginShadows=function(){o=!0,f(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(g,m){e=f(g,m,0)},this.setState=function(g,m,_){let M=g.clippingPlanes,w=g.clipIntersection,v=g.clipShadows,y=n.get(g);if(!r||M===null||M.length===0||o&&!v)o?f(null):d();else{let b=o?0:i,E=b*4,T=y.clippingState||null;u.value=T,T=f(M,m,E,_);for(let N=0;N!==E;++N)T[N]=e[N];y.clippingState=T,this.numIntersection=w?this.numPlanes:0,this.numPlanes+=b}};function d(){u.value!==e&&(u.value=e,u.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function f(g,m,_,M){let w=g!==null?g.length:0,v=null;if(w!==0){if(v=u.value,M!==!0||v===null){let y=_+w*4,b=m.matrixWorldInverse;c.getNormalMatrix(b),(v===null||v.length<y)&&(v=new Float32Array(y));for(let E=0,T=_;E!==w;++E,T+=4)l.copy(g[E]).applyMatrix4(b,c),l.normal.toArray(v,T),v[T+3]=l.constant}u.value=v,u.needsUpdate=!0}return t.numPlanes=w,t.numIntersection=0,v}}var h_=256,bS=3,wS=20,R_=256,I_=16,TS=3,ES=new z,AS=new jt,Vo=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Au(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,r=100,o={}){let{size:l=256,position:c=ES}=o,u=this._renderer;this._setSize(l);let d=this._allocateTarget(),f=this._getSourceTarget(!0);e>0&&(f.texture.mipmapsAutoUpdate=!1);let g=u.autoClear,m=u.autoClearColor,_=u.autoClearDepth,M=u.autoClearStencil,w=t.background;u.autoClear=!0,u.autoClearColor=!0,u.autoClearDepth=!0,u.autoClearStencil=!0,w===null&&(t.background=u.getClearColor(AS));let v=new Fo(i,r,f);return v.position.copy(c),v.update(u,t),u.autoClear=g,u.autoClearColor=m,u.autoClearDepth=_,u.autoClearStencil=M,t.background=w,e>0&&(f.texture.mipmapsAutoUpdate=!0,this._blur(d,e)),this._applyPMREM(d),d}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(h_,El(t))}_fromTexture(t,e){t.mapping===Ss||t.mapping===Zs?this._setSize(t.image.length===0?h_:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=Cu(t,!1,!1),i=Math.log2(t)-bS;for(let r=0;r<=i;r++)e.texture.mipmaps.push({width:t>>r,height:t>>r});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Cu(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=CS(),this._integrationMaterial=PS());let e=this._cubeSize,i=t.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;let o=this._integrationMaterial.uniforms;o.envMap.value=this._sourceTarget.texture,o.sourceLod.value=Math.log2(e/I_);for(let l=0;l<=i;l++){let c=n.lodToRoughness(l,i);if(l>i-TS)o.roughness.value=c,this._cubeMapGenerator.render(t,l,this._integrationMaterial);else{let u=c>0?Math.log2(e)+.5*Math.log2(6/(R_*Math.pow(c,4)))+.5:0;r.roughness.value=c,r.lodBias.value=u,this._cubeMapGenerator.render(t,l,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=RS());let i=this._blurMaterial,r=i.uniforms,o=this._sourceTarget;r.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,r.envMap.value=o.texture,this._cubeMapGenerator.render(t,0,i),r.envMap.value=t.texture,this._cubeMapGenerator.render(o,0,i)}};function CS(){return Ho("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${R_}u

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
	`)}function PS(){return Ho("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:I_}},`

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
	`)}function RS(){return Ho("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${wS}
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
	`)}function IS(n){let t=new WeakMap,e=new WeakMap,i=null;function r(m,_=!1){return m==null?null:_?l(m):o(m)}function o(m){if(m&&m.isTexture){let _=m.mapping;if(_===vl||_===xl)if(t.has(m)){let M=t.get(m).texture;return c(M,m.mapping)}else{let M=m.image;if(M&&M.height>0){let w=new Pl(M.height);return w.fromEquirectangularTexture(n,m),t.set(m,w),m.addEventListener("dispose",d),c(w.texture,m.mapping)}else return null}}return m}function l(m){if(m&&m.isTexture&&m.isPMREMTexture!==!0){let _=m.mapping,M=_===vl||_===xl,w=_===Ss||_===Zs;if(M||w){let v=e.get(m),y=v!==void 0?v.texture.pmremVersion:0;if(m.isRenderTargetTexture&&m.pmremVersion!==y)return i===null&&(i=new Vo(n)),v=M?i.fromEquirectangular(m,v):i.fromCubemap(m,v),v.texture.pmremVersion=m.pmremVersion,e.set(m,v),v.texture;if(v!==void 0)return v.texture;{let b=m.image;return M&&b&&b.height>0||w&&b&&u(b)?(i===null&&(i=new Vo(n)),v=M?i.fromEquirectangular(m):i.fromCubemap(m),v.texture.pmremVersion=m.pmremVersion,e.set(m,v),m.addEventListener("dispose",f),v.texture):null}}}return m}function c(m,_){return _===vl?m.mapping=Ss:_===xl&&(m.mapping=Zs),m}function u(m){let _=0,M=6;for(let w=0;w<M;w++)m[w]!==void 0&&_++;return _===M}function d(m){let _=m.target;_.removeEventListener("dispose",d);let M=t.get(_);M!==void 0&&(t.delete(_),M.dispose())}function f(m){let _=m.target;_.removeEventListener("dispose",f);let M=e.get(_);M!==void 0&&(e.delete(_),M.dispose())}function g(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:g}}function LS(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let r=n.getExtension(i);return t[i]=r,r}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let r=e(i);return r===null&&Ui("WebGLRenderer: "+i+" extension not supported."),r}}}function NS(n,t,e,i){let r={},o=new WeakMap,l=new FinalizationRegistry(M=>delete r[M]);function c(M){u(M.target)}function u(M){M.index!==null&&t.remove(M.index);for(let v in M.attributes)t.remove(M.attributes[v]);M.removeEventListener("dispose",c),delete r[M.id],l.unregister(M);let w=o.get(M);w&&(t.remove(w),o.delete(M)),i.releaseStatesOfGeometry(M),M.isInstancedBufferGeometry===!0&&delete M._maxInstanceCount,e.memory.geometries--}function d(M,w){return r[w.id]!==void 0||(w.addEventListener("dispose",c),r[w.id]=new WeakRef(w),l.register(w,w.id,w),e.memory.geometries++),w}function f(M){let w=M.attributes;for(let v in w)t.update(w[v],n.ARRAY_BUFFER)}function g(M){let w=M.index,v=M.attributes.position,y=0;if(v===void 0)return;let b=w!==null?w.count:v.count-1,E=v.count>=65535?Ga:ka,T=new E(Math.ceil(b/3)*6,1),N=T.array;if(w!==null){let x=w.array;y=w.version;for(let A=0,O=0;A<b;A+=3){let D=x[A+0],W=x[A+1],H=x[A+2];N[O++]=D,N[O++]=W,N[O++]=W,N[O++]=H,N[O++]=H,N[O++]=D}}else{y=v.version;for(let x=0,A=0;x<b;x+=3){let O=x+0,D=x+1,W=x+2;N[A++]=O,N[A++]=D,N[A++]=D,N[A++]=W,N[A++]=W,N[A++]=O}}T.version=y;let C=o.get(M);C&&t.remove(C),o.set(M,T)}function m(M){let w=o.get(M);if(w){let v=M.index;v!==null&&w.version<v.version&&g(M)}else g(M);return o.get(M)}function _(){for(let M in r){let w=r[M].deref();w!==void 0&&u(w)}}return{get:d,update:f,getWireframeAttribute:m,dispose:_}}function DS(n,t,e){let i;function r(g){i=g}let o,l;function c(g){o=g.type,l=g.bytesPerElement}function u(g,m){n.drawElements(i,m,o,g*l),e.update(m,i,1)}function d(g,m,_){_!==0&&(n.drawElementsInstanced(i,m,o,g*l,_),e.update(m,i,_))}function f(g,m,_){if(_===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,m,0,o,g,0,_);let w=0;for(let v=0;v<_;v++)w+=m[v];e.update(w,i,1)}this.setMode=r,this.setIndex=c,this.render=u,this.renderInstances=d,this.renderMultiDraw=f}function US(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(o,l,c){switch(e.calls++,l){case n.TRIANGLES:e.triangles+=c*(o/3);break;case n.LINES:e.lines+=c*(o/2);break;case n.LINE_STRIP:e.lines+=c*(o-1);break;case n.LINE_LOOP:e.lines+=c*o;break;case n.POINTS:e.points+=c*o;break;default:ne("WebGLInfo: Unknown draw mode:",l);break}}function r(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:r,update:i}}function OS(n,t,e){let i=new WeakMap,r=new Be;function o(l,c,u){let d=l.morphTargetInfluences,f=c.morphAttributes.position||c.morphAttributes.normal||c.morphAttributes.color,g=f!==void 0?f.length:0,m=i.get(c);if(m===void 0||m.count!==g){let O=function(){x.dispose(),i.delete(c),c.removeEventListener("dispose",O)};m!==void 0&&m.texture.dispose();let _=c.morphAttributes.position!==void 0,M=c.morphAttributes.normal!==void 0,w=c.morphAttributes.color!==void 0,v=c.morphAttributes.position||[],y=c.morphAttributes.normal||[],b=c.morphAttributes.color||[],E=0;_===!0&&(E=1),M===!0&&(E=2),w===!0&&(E=3);let T=c.attributes.position.count*E,N=1;T>t.maxTextureSize&&(N=Math.ceil(T/t.maxTextureSize),T=t.maxTextureSize);let C=new Float32Array(T*N*4*g),x=new za(C,T,N,g);x.type=ni,x.needsUpdate=!0;let A=E*4;for(let D=0;D<g;D++){let W=v[D],H=y[D],V=b[D],Z=T*N*4*D;for(let j=0;j<W.count;j++){let Y=j*A;_===!0&&(r.fromBufferAttribute(W,j),C[Z+Y+0]=r.x,C[Z+Y+1]=r.y,C[Z+Y+2]=r.z,C[Z+Y+3]=0),M===!0&&(r.fromBufferAttribute(H,j),C[Z+Y+4]=r.x,C[Z+Y+5]=r.y,C[Z+Y+6]=r.z,C[Z+Y+7]=0),w===!0&&(r.fromBufferAttribute(V,j),C[Z+Y+8]=r.x,C[Z+Y+9]=r.y,C[Z+Y+10]=r.z,C[Z+Y+11]=V.itemSize===4?r.w:1)}}m={count:g,texture:x,size:new ft(T,N)},i.set(c,m),c.addEventListener("dispose",O)}if(l.isInstancedMesh===!0&&l.morphTexture!==null)u.getUniforms().setValue(n,"morphTexture",l.morphTexture,e);else{let _=0;for(let w=0;w<d.length;w++)_+=d[w];let M=c.morphTargetsRelative?1:1-_;u.getUniforms().setValue(n,"morphTargetBaseInfluence",M),u.getUniforms().setValue(n,"morphTargetInfluences",d)}u.getUniforms().setValue(n,"morphTargetsTexture",m.texture,e),u.getUniforms().setValue(n,"morphTargetsTextureSize",m.size)}return{update:o}}function FS(n,t,e,i,r){let o=new WeakMap;function l(d){let f=r.render.frame,g=d.geometry,m=t.get(d,g);if(o.get(m)!==f&&(t.update(m),o.set(m,f)),d.isInstancedMesh&&(d.hasEventListener("dispose",u)===!1&&d.addEventListener("dispose",u),o.get(d)!==f&&(e.update(d.instanceMatrix,n.ARRAY_BUFFER),d.instanceColor!==null&&e.update(d.instanceColor,n.ARRAY_BUFFER),o.set(d,f))),d.isSkinnedMesh){let _=d.skeleton;o.get(_)!==f&&(_.update(),o.set(_,f))}return m}function c(){o=new WeakMap}function u(d){let f=d.target;f.removeEventListener("dispose",u),i.releaseStatesOfObject(f),e.remove(f.instanceMatrix),f.instanceColor!==null&&e.remove(f.instanceColor)}return{update:l,dispose:c}}var BS={[dl]:"LINEAR_TONE_MAPPING",[fl]:"REINHARD_TONE_MAPPING",[pl]:"CINEON_TONE_MAPPING",[ml]:"ACES_FILMIC_TONE_MAPPING",[Lr]:"AGX_TONE_MAPPING",[_l]:"NEUTRAL_TONE_MAPPING",[gl]:"CUSTOM_TONE_MAPPING"};function zS(n,t,e,i,r,o){let l=new en(t,e,{type:n,depthBuffer:r,stencilBuffer:o,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),c=null,u=null,d=null,f=new nn;f.setAttribute("position",new xe([-1,3,0,-1,-1,0,3,-1,0],3)),f.setAttribute("uv",new xe([0,2,0,0,2,0],2));let g=new Do({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),m=new Ne(f,g),_=new Ar(-1,1,1,-1,0,1),M=null,w=null,v=!1,y,b=null,E=[],T=!1,N=performance.now();this.setSize=function(C,x){l.setSize(C,x),c!==null&&c.setSize(C,x),u!==null&&u.setSize(C,x);for(let A=0;A<E.length;A++){let O=E[A];O.setSize&&O.setSize(C,x)}},this.setEffects=function(C){E=C,T=E.length>0&&E[0].isRenderPass===!0;let x=l.width,A=l.height;E.length>0&&c===null&&(c=new en(x,A,{type:cn,depthBuffer:!1,stencilBuffer:!1}),u=new en(x,A,{type:cn,depthBuffer:!1,stencilBuffer:!1}));let O=r===!0&&E.some(D=>D.needsDepthTexture===!0);O!==(l.depthTexture!==null)&&(O===!0&&d===null&&(d=new vs(x,A),o===!0&&(d.format=Wi,d.type=Dr)),l.dispose(),l.depthTexture=O?d:null,l.resolveDepthBuffer=O,l.storeMultisampledDepthBuffer=O);for(let D=0;D<E.length;D++){let W=E[D];W.setSize&&W.setSize(x,A),O&&W.needsDepthTexture===!0&&W.setDepthTexture&&W.setDepthTexture(d)}},this.begin=function(C,x){if(v||C.toneMapping===Hi&&E.length===0)return!1;if(b=x,x!==null){let A=x.width,O=x.height;(l.width!==A||l.height!==O)&&this.setSize(A,O)}return T===!1&&C.setRenderTarget(l),y=C.toneMapping,C.toneMapping=Hi,!0},this.hasRenderPass=function(){return T},this.end=function(C){C.toneMapping=y,v=!0;let x=performance.now(),A=(x-N)/1e3;N=x;let O=l,D=c;for(let W=0;W<E.length;W++){let H=E[W];H.enabled!==!1&&(H.render(C,D,O,A),H.needsSwap!==!1&&(O=D,D=D===c?u:c))}if(M!==C.outputColorSpace||w!==C.toneMapping){M=C.outputColorSpace,w=C.toneMapping,g.defines={},we.getTransfer(M)===De&&(g.defines.SRGB_TRANSFER="");let W=BS[w];W&&(g.defines[W]=""),g.needsUpdate=!0}g.uniforms.tDiffuse.value=O.texture,C.setRenderTarget(b),C.render(m,_),b=null,v=!1},this.isCompositing=function(){return v},this.dispose=function(){l.dispose(),c!==null&&c.dispose(),u!==null&&u.dispose(),d!==null&&d.dispose(),f.dispose(),g.dispose()}}var L_=new Bn,N_=new vs(1,1),D_=new qa(1),U_=new za,O_=new gh,F_=new Za,u_=[],d_=[],f_=new Float32Array(16),p_=new Float32Array(9),m_=new Float32Array(4);function Wo(n,t,e){let i=n[0];if(i<=0||i>0)return n;let r=t*e,o=u_[r];if(o===void 0&&(o=new Float32Array(r),u_[r]=o),t!==0){i.toArray(o,0);for(let l=1,c=0;l!==t;++l)c+=e,n[l].toArray(o,c)}return o}function mn(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function gn(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Ru(n,t){let e=d_[t];e===void 0&&(e=new Int32Array(t),d_[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function kS(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function GS(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(mn(e,t))return;n.uniform2fv(this.addr,t),gn(e,t)}}function VS(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(mn(e,t))return;n.uniform3fv(this.addr,t),gn(e,t)}}function HS(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(mn(e,t))return;n.uniform4fv(this.addr,t),gn(e,t)}}function WS(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(mn(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),gn(e,t)}else{if(mn(e,i))return;m_.set(i),n.uniformMatrix2fv(this.addr,!1,m_),gn(e,i)}}function XS(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(mn(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),gn(e,t)}else{if(mn(e,i))return;p_.set(i),n.uniformMatrix3fv(this.addr,!1,p_),gn(e,i)}}function ZS(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(mn(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),gn(e,t)}else{if(mn(e,i))return;f_.set(i),n.uniformMatrix4fv(this.addr,!1,f_),gn(e,i)}}function qS(n,t){let e=this.cache;t=Number(t),e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function YS(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(mn(e,t))return;n.uniform2iv(this.addr,t),gn(e,t)}}function JS(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(mn(e,t))return;n.uniform3iv(this.addr,t),gn(e,t)}}function $S(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(mn(e,t))return;n.uniform4iv(this.addr,t),gn(e,t)}}function KS(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function jS(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(mn(e,t))return;n.uniform2uiv(this.addr,t),gn(e,t)}}function QS(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(mn(e,t))return;n.uniform3uiv(this.addr,t),gn(e,t)}}function tb(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(mn(e,t))return;n.uniform4uiv(this.addr,t),gn(e,t)}}function Iu(n){return n.version===0&&(n.compareFunction=Lf,n.needsUpdate=!0),n}function eb(n,t,e){let i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let o;this.type===n.SAMPLER_2D_SHADOW?o=Iu(N_):o=L_,e.setTexture2D(t||o,r)}function nb(n,t,e){let i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),e.setTexture3D(t||O_,r)}function ib(n,t,e){let i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let o;this.type===n.SAMPLER_CUBE_SHADOW?o=Iu(D_):o=F_,e.setTextureCube(t||o,r)}function sb(n,t,e){let i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),e.setTexture2DArray(t||U_,r)}function rb(n){switch(n){case 5126:return kS;case 35664:return GS;case 35665:return VS;case 35666:return HS;case 35674:return WS;case 35675:return XS;case 35676:return ZS;case 5124:case 35670:return qS;case 35667:case 35671:return YS;case 35668:case 35672:return JS;case 35669:case 35673:return $S;case 5125:return KS;case 36294:return jS;case 36295:return QS;case 36296:return tb;case 35678:case 36198:case 36298:case 36306:case 35682:return eb;case 35679:case 36299:case 36307:return nb;case 35680:case 36300:case 36308:case 36293:return ib;case 36289:case 36303:case 36311:case 36292:return sb}}function ob(n,t){n.uniform1fv(this.addr,t)}function ab(n,t){let e=Wo(t,this.size,2);n.uniform2fv(this.addr,e)}function lb(n,t){let e=Wo(t,this.size,3);n.uniform3fv(this.addr,e)}function cb(n,t){let e=Wo(t,this.size,4);n.uniform4fv(this.addr,e)}function hb(n,t){let e=Wo(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function ub(n,t){let e=Wo(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function db(n,t){let e=Wo(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function fb(n,t){n.uniform1iv(this.addr,t)}function pb(n,t){n.uniform2iv(this.addr,t)}function mb(n,t){n.uniform3iv(this.addr,t)}function gb(n,t){n.uniform4iv(this.addr,t)}function _b(n,t){n.uniform1uiv(this.addr,t)}function vb(n,t){n.uniform2uiv(this.addr,t)}function xb(n,t){n.uniform3uiv(this.addr,t)}function yb(n,t){n.uniform4uiv(this.addr,t)}function Mb(n,t,e){let i=this.cache,r=t.length,o=Ru(e,r);mn(i,o)||(n.uniform1iv(this.addr,o),gn(i,o));let l;this.type===n.SAMPLER_2D_SHADOW?l=Iu(N_):l=L_;for(let c=0;c!==r;++c)e.setTexture2D(t[c]||l,o[c])}function Sb(n,t,e){let i=this.cache,r=t.length,o=Ru(e,r);mn(i,o)||(n.uniform1iv(this.addr,o),gn(i,o));for(let l=0;l!==r;++l)e.setTexture3D(t[l]||O_,o[l])}function bb(n,t,e){let i=this.cache,r=t.length,o=Ru(e,r);mn(i,o)||(n.uniform1iv(this.addr,o),gn(i,o));let l;this.type===n.SAMPLER_CUBE_SHADOW?l=Iu(D_):l=F_;for(let c=0;c!==r;++c)e.setTextureCube(t[c]||l,o[c])}function wb(n,t,e){let i=this.cache,r=t.length,o=Ru(e,r);mn(i,o)||(n.uniform1iv(this.addr,o),gn(i,o));for(let l=0;l!==r;++l)e.setTexture2DArray(t[l]||U_,o[l])}function Tb(n){switch(n){case 5126:return ob;case 35664:return ab;case 35665:return lb;case 35666:return cb;case 35674:return hb;case 35675:return ub;case 35676:return db;case 5124:case 35670:return fb;case 35667:case 35671:return pb;case 35668:case 35672:return mb;case 35669:case 35673:return gb;case 5125:return _b;case 36294:return vb;case 36295:return xb;case 36296:return yb;case 35678:case 36198:case 36298:case 36306:case 35682:return Mb;case 35679:case 36299:case 36307:return Sb;case 35680:case 36300:case 36308:case 36293:return bb;case 36289:case 36303:case 36311:case 36292:return wb}}var Zf=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=rb(e.type)}},qf=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Tb(e.type)}},Yf=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let r=this.seq;for(let o=0,l=r.length;o!==l;++o){let c=r[o];c.setValue(t,e[c.id],i)}}},Hf=/(\w+)(\])?(\[|\.)?/g;function g_(n,t){n.seq.push(t),n.map[t.id]=t}function Eb(n,t,e){let i=n.name,r=i.length;for(Hf.lastIndex=0;;){let o=Hf.exec(i),l=Hf.lastIndex,c=o[1],u=o[2]==="]",d=o[3];if(u&&(c=c|0),d===void 0||d==="["&&l+2===r){g_(e,d===void 0?new Zf(c,n,t):new qf(c,n,t));break}else{let g=e.map[c];g===void 0&&(g=new Yf(c),g_(e,g)),e=g}}}var Go=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let l=0;l<i;++l){let c=t.getActiveUniform(e,l),u=t.getUniformLocation(e,c.name);Eb(c,u,this)}let r=[],o=[];for(let l of this.seq)l.type===t.SAMPLER_2D_SHADOW||l.type===t.SAMPLER_CUBE_SHADOW||l.type===t.SAMPLER_2D_ARRAY_SHADOW?r.push(l):o.push(l);r.length>0&&(this.seq=r.concat(o))}setValue(t,e,i,r){let o=this.map[e];o!==void 0&&o.setValue(t,i,r)}setOptional(t,e,i){let r=e[i];r!==void 0&&this.setValue(t,i,r)}static upload(t,e,i,r){for(let o=0,l=e.length;o!==l;++o){let c=e[o],u=i[c.id];u.needsUpdate!==!1&&c.setValue(t,u.value,r)}}static seqWithValue(t,e){let i=[];for(let r=0,o=t.length;r!==o;++r){let l=t[r];l.id in e&&i.push(l)}return i}};function __(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var Ab=37297,Cb=0;function Pb(n,t){let e=n.split(`
`),i=[],r=Math.max(t-6,0),o=Math.min(t+6,e.length);for(let l=r;l<o;l++){let c=l+1;i.push(`${c===t?">":" "} ${c}: ${e[l]}`)}return i.join(`
`)}var v_=new ce;function Rb(n){we._getMatrix(v_,we.workingColorSpace,n);let t=`mat3( ${v_.elements.map(e=>e.toFixed(4))} )`;switch(we.getTransfer(n)){case Oa:return[t,"LinearTransferOETF"];case De:return[t,"sRGBTransferOETF"];default:return re("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function x_(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),o=(n.getShaderInfoLog(t)||"").trim();if(i&&o==="")return"";let l=/ERROR: 0:(\d+)/.exec(o);if(l){let c=parseInt(l[1]);return e.toUpperCase()+`

`+o+`

`+Pb(n.getShaderSource(t),c)}else return o}function Ib(n,t){let e=Rb(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Lb={[dl]:"Linear",[fl]:"Reinhard",[pl]:"Cineon",[ml]:"ACESFilmic",[Lr]:"AgX",[_l]:"Neutral",[gl]:"Custom"};function Nb(n,t){let e=Lb[t];return e===void 0?(re("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Eu=new z;function Db(){we.getLuminanceCoefficients(Eu);let n=Eu.x.toFixed(4),t=Eu.y.toFixed(4),e=Eu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ub(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Cl).join(`
`)}function Ob(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Fb(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){let o=n.getActiveAttrib(t,r),l=o.name,c=1;o.type===n.FLOAT_MAT2&&(c=2),o.type===n.FLOAT_MAT3&&(c=3),o.type===n.FLOAT_MAT4&&(c=4),e[l]={type:o.type,location:n.getAttribLocation(t,l),locationSize:c}}return e}function Cl(n){return n!==""}function y_(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function M_(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Bb=/^[ \t]*#include +<([\w\d./]+)>/gm;function Jf(n){return n.replace(Bb,zb)}function zb(n,t){let e=ye[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Jf(e)}var kb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function S_(n){return n.replace(kb,Gb)}function Gb(n,t,e,i){let r="";for(let o=parseInt(t);o<parseInt(e);o++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return r}function b_(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}var Vb={[Pr]:"SHADOWMAP_TYPE_PCF",[Bo]:"SHADOWMAP_TYPE_VSM"};function Hb(n){return Vb[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Wb={[Zs]:"ENVMAP_MODE_REFRACTION"};function Xb(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":Wb[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Zb={[Mf]:"ENVMAP_BLENDING_MULTIPLY",[Bg]:"ENVMAP_BLENDING_MIX",[zg]:"ENVMAP_BLENDING_ADD"};function qb(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":Zb[n.combine]||"ENVMAP_BLENDING_NONE"}function Yb(n,t,e,i){let r=n.getContext(),o=e.defines,l=e.vertexShader,c=e.fragmentShader,u=Hb(e),d=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",f=Xb(e),g=qb(e),m=Ub(e),_=Ob(o),M=r.createProgram(),w,v,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(w=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(Cl).join(`
`),w.length>0&&(w+=`
`),v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(Cl).join(`
`),v.length>0&&(v+=`
`)):(w=[b_(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+f:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+u:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Cl).join(`
`),v=[b_(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+d:"",e.envMap?"#define "+f:"",e.envMap?"#define "+g:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+u:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Hi?"#define TONE_MAPPING":"",e.toneMapping!==Hi?ye.tonemapping_pars_fragment:"",e.toneMapping!==Hi?Nb("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ye.colorspace_pars_fragment,Ib("linearToOutputTexel",e.outputColorSpace),Db(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Cl).join(`
`)),l=Jf(l),l=y_(l,e),l=M_(l,e),c=Jf(c),c=y_(c,e),c=M_(c,e),l=S_(l),c=S_(c),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,w=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+w,v=["#define varying in",e.glslVersion===Df?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Df?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+v);let b=y+w+l,E=y+v+c,T=__(r,r.VERTEX_SHADER,b),N=__(r,r.FRAGMENT_SHADER,E);r.attachShader(M,T),r.attachShader(M,N),e.index0AttributeName!==void 0?r.bindAttribLocation(M,0,e.index0AttributeName):e.hasPositionAttribute===!0&&r.bindAttribLocation(M,0,"position"),r.linkProgram(M);function C(D){if(n.debug.checkShaderErrors){let W=r.getProgramInfoLog(M)||"",H=r.getShaderInfoLog(T)||"",V=r.getShaderInfoLog(N)||"",Z=W.trim(),j=H.trim(),Y=V.trim(),K=!0,J=!0;if(r.getProgramParameter(M,r.LINK_STATUS)===!1)if(K=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,M,T,N);else{let nt=x_(r,T,"vertex"),ht=x_(r,N,"fragment");ne("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(M,r.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+Z+`
`+nt+`
`+ht)}else Z!==""?re("WebGLProgram: Program Info Log:",Z):(j===""||Y==="")&&(J=!1);J&&(D.diagnostics={runnable:K,programLog:Z,vertexShader:{log:j,prefix:w},fragmentShader:{log:Y,prefix:v}})}r.deleteShader(T),r.deleteShader(N),x=new Go(r,M),A=Fb(r,M)}let x;this.getUniforms=function(){return x===void 0&&C(this),x};let A;this.getAttributes=function(){return A===void 0&&C(this),A};let O=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return O===!1&&(O=r.getProgramParameter(M,Ab)),O},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(M),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Cb++,this.cacheKey=t,this.usedTimes=1,this.program=M,this.vertexShader=T,this.fragmentShader=N,this}var Jb=0,$f=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let r=this._getShaderCacheForMaterial(t);return r.has(e)===!1&&(r.add(e),e.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Kf(t),e.set(t,i)),i}},Kf=class{constructor(t){this.id=Jb++,this.code=t,this.usedTimes=0}};function $b(n){return n===qs||n===wl||n===Tl}function Kb(n,t,e,i,r,o){let l=new wo,c=new $f,u=new Set,d=[],f=new Map,g=i.logarithmicDepthBuffer,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(x){return u.add(x),x===0?"uv":`uv${x}`}function M(x,A,O,D,W,H){let V=D.fog,Z=W.geometry,j=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?D.environment:null,Y=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,K=t.get(x.envMap||j,Y),J=m[x.type],nt=i.precision;x.precision!==null&&(nt=i.getMaxPrecision(x.precision),nt!==x.precision&&re("WebGLProgram.getParameters:",x.precision,"not supported, using",nt,"instead."));let ht=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,xt=ht!==void 0?ht.length:0,bt=0;Z.morphAttributes.position!==void 0&&(bt=1),Z.morphAttributes.normal!==void 0&&(bt=2),Z.morphAttributes.color!==void 0&&(bt=3);let Bt,et,Tt,zt;if(J){let at=Zi[J];Bt=at.vertexShader,et=at.fragmentShader}else{Bt=x.vertexShader,et=x.fragmentShader;let at=c.getVertexShaderStage(x),ue=c.getFragmentShaderStage(x);c.update(x,at,ue),Tt=at.id,zt=ue.id}let $t=n.getRenderTarget(),Dt=n.state.buffers.depth.getReversed(),Jt=W.isInstancedMesh===!0,Ue=W.isBatchedMesh===!0,Kt=!!x.map,pe=!!x.matcap,Te=!!K,dt=Te&&K.isPMREMTexture===!0,Et=!!x.aoMap,Mt=!!x.lightMap,Xt=!!x.bumpMap&&x.wireframe===!1,Lt=!!x.normalMap,ae=!!x.displacementMap,qt=!!x.emissiveMap,me=!!x.metalnessMap,Se=!!x.roughnessMap,Re=x.anisotropy>0,G=x.clearcoat>0,$e=x.diffuseRoughness>0,ge=x.dispersion>0,Oe=x.retroreflectivity>0,At=x.iridescence>0,He=x.sheen>0,Qt=x.transmission>0,se=Re&&!!x.anisotropyMap,U=G&&!!x.clearcoatMap,P=G&&!!x.clearcoatNormalMap,$=G&&!!x.clearcoatRoughnessMap,mt=$e&&!!x.diffuseRoughnessMap,ut=At&&!!x.iridescenceMap,Ct=At&&!!x.iridescenceThicknessMap,It=He&&!!x.sheenColorMap,lt=He&&!!x.sheenRoughnessMap,ct=!!x.specularMap,Pt=!!x.specularColorMap,Zt=!!x.specularIntensityMap,F=Qt&&!!x.transmissionMap,ot=Qt&&!!x.thicknessMap,gt=!!x.gradientMap,St=!!x.alphaMap,Nt=x.alphaTest>0,Ut=!!x.alphaHash,ie=!!x.extensions,_t=Hi;x.toneMapped&&($t===null||$t.isXRRenderTarget===!0)&&(_t=n.toneMapping);let he=dt?K.isCompressedCubeTexture?K.image[0].mipmaps:K.mipmaps:null,Gt={shaderID:J,shaderType:x.type,shaderName:x.name,vertexShader:Bt,fragmentShader:et,defines:x.defines,customVertexShaderID:Tt,customFragmentShaderID:zt,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:nt,batching:Ue,batchingColor:Ue&&W._colorsTexture!==null,instancing:Jt,instancingColor:Jt&&W.instanceColor!==null,instancingMorph:Jt&&W.morphTexture!==null,outputColorSpace:$t===null?n.outputColorSpace:$t.isXRRenderTarget===!0?$t.texture.colorSpace:we.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Kt,matcap:pe,envMap:Te,envMapMode:Te&&K.mapping,envMapPMREM:dt,envMapMaxLod:dt?he.length-1:null,envMapSize:dt?he[0].width:null,aoMap:Et,lightMap:Mt,bumpMap:Xt,normalMap:Lt,displacementMap:ae,emissiveMap:qt,normalMapObjectSpace:Lt&&x.normalMapType===Vg,normalMapTangentSpace:Lt&&x.normalMapType===bu,packedNormalMap:Lt&&x.normalMapType===bu&&$b(x.normalMap.format),metalnessMap:me,roughnessMap:Se,anisotropy:Re,anisotropyMap:se,clearcoat:G,clearcoatMap:U,clearcoatNormalMap:P,clearcoatRoughnessMap:$,diffuseRoughness:$e,diffuseRoughnessMap:mt,dispersion:ge,retroreflection:Oe,iridescence:At,iridescenceMap:ut,iridescenceThicknessMap:Ct,sheen:He,sheenColorMap:It,sheenRoughnessMap:lt,specularMap:ct,specularColorMap:Pt,specularIntensityMap:Zt,transmission:Qt,transmissionMap:F,thicknessMap:ot,gradientMap:gt,opaque:x.transparent===!1&&x.blending===zo&&x.alphaToCoverage===!1,alphaMap:St,alphaTest:Nt,alphaHash:Ut,combine:x.combine,mapUv:Kt&&_(x.map.channel),aoMapUv:Et&&_(x.aoMap.channel),lightMapUv:Mt&&_(x.lightMap.channel),bumpMapUv:Xt&&_(x.bumpMap.channel),normalMapUv:Lt&&_(x.normalMap.channel),displacementMapUv:ae&&_(x.displacementMap.channel),emissiveMapUv:qt&&_(x.emissiveMap.channel),metalnessMapUv:me&&_(x.metalnessMap.channel),roughnessMapUv:Se&&_(x.roughnessMap.channel),anisotropyMapUv:se&&_(x.anisotropyMap.channel),clearcoatMapUv:U&&_(x.clearcoatMap.channel),clearcoatNormalMapUv:P&&_(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:$&&_(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:mt&&_(x.diffuseRoughnessMap.channel),iridescenceMapUv:ut&&_(x.iridescenceMap.channel),iridescenceThicknessMapUv:Ct&&_(x.iridescenceThicknessMap.channel),sheenColorMapUv:It&&_(x.sheenColorMap.channel),sheenRoughnessMapUv:lt&&_(x.sheenRoughnessMap.channel),specularMapUv:ct&&_(x.specularMap.channel),specularColorMapUv:Pt&&_(x.specularColorMap.channel),specularIntensityMapUv:Zt&&_(x.specularIntensityMap.channel),transmissionMapUv:F&&_(x.transmissionMap.channel),thicknessMapUv:ot&&_(x.thicknessMap.channel),alphaMapUv:St&&_(x.alphaMap.channel),vertexTangents:!!Z.attributes.tangent&&(Lt||Re),vertexNormals:!!Z.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,pointsUvs:W.isPoints===!0&&!!Z.attributes.uv&&(Kt||St),fog:!!V,useFog:x.fog===!0,fogExp2:!!V&&V.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||Z.attributes.normal===void 0&&Lt===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:g,reversedDepthBuffer:Dt,skinning:W.isSkinnedMesh===!0,hasPositionAttribute:Z.attributes.position!==void 0,morphTargets:Z.morphAttributes.position!==void 0,morphNormals:Z.morphAttributes.normal!==void 0,morphColors:Z.morphAttributes.color!==void 0,morphTargetsCount:xt,morphTextureStride:bt,numSunLights:A.sun.length,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numSunLightShadows:A.sunShadowMap.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbeGrids:H.filter(at=>at.texture!==null).length,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:x.dithering,shadowMapEnabled:n.shadowMap.enabled&&O.length>0,shadowMapType:n.shadowMap.type,toneMapping:_t,decodeVideoTexture:Kt&&x.map.isVideoTexture===!0&&we.getTransfer(x.map.colorSpace)===De,decodeVideoTextureEmissive:qt&&x.emissiveMap.isVideoTexture===!0&&we.getTransfer(x.emissiveMap.colorSpace)===De,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Sn,flipSided:x.side===Mn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:ie&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ie&&x.extensions.multiDraw===!0||Ue)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Gt.vertexUv1s=u.has(1),Gt.vertexUv2s=u.has(2),Gt.vertexUv3s=u.has(3),u.clear(),Gt}function w(x){let A=[];if(x.shaderID?A.push(x.shaderID):(A.push(x.customVertexShaderID),A.push(x.customFragmentShaderID)),x.defines!==void 0)for(let O in x.defines)A.push(O),A.push(x.defines[O]);return x.isRawShaderMaterial===!1&&(v(A,x),y(A,x)),A.push(x.customProgramCacheKey),A.join()}function v(x,A){x.push(A.precision),x.push(A.outputColorSpace),x.push(A.envMapMode),x.push(A.envMapPMREM),x.push(A.envMapMaxLod),x.push(A.envMapSize),x.push(A.mapUv),x.push(A.alphaMapUv),x.push(A.lightMapUv),x.push(A.aoMapUv),x.push(A.bumpMapUv),x.push(A.normalMapUv),x.push(A.displacementMapUv),x.push(A.emissiveMapUv),x.push(A.metalnessMapUv),x.push(A.roughnessMapUv),x.push(A.anisotropyMapUv),x.push(A.clearcoatMapUv),x.push(A.clearcoatNormalMapUv),x.push(A.clearcoatRoughnessMapUv),x.push(A.diffuseRoughnessMapUv),x.push(A.iridescenceMapUv),x.push(A.iridescenceThicknessMapUv),x.push(A.sheenColorMapUv),x.push(A.sheenRoughnessMapUv),x.push(A.specularMapUv),x.push(A.specularColorMapUv),x.push(A.specularIntensityMapUv),x.push(A.transmissionMapUv),x.push(A.thicknessMapUv),x.push(A.combine),x.push(A.fogExp2),x.push(A.sizeAttenuation),x.push(A.morphTargetsCount),x.push(A.numSunLights),x.push(A.numDirLights),x.push(A.numPointLights),x.push(A.numSpotLights),x.push(A.numSpotLightMaps),x.push(A.numHemiLights),x.push(A.numRectAreaLights),x.push(A.numSunLightShadows),x.push(A.numDirLightShadows),x.push(A.numPointLightShadows),x.push(A.numSpotLightShadows),x.push(A.numSpotLightShadowsWithMaps),x.push(A.numLightProbeGrids),x.push(A.shadowMapType),x.push(A.toneMapping),x.push(A.numClippingPlanes),x.push(A.numClipIntersection),x.push(A.depthPacking)}function y(x,A){l.disableAll(),A.instancing&&l.enable(0),A.instancingColor&&l.enable(1),A.instancingMorph&&l.enable(2),A.matcap&&l.enable(3),A.envMap&&l.enable(4),A.normalMapObjectSpace&&l.enable(5),A.normalMapTangentSpace&&l.enable(6),A.clearcoat&&l.enable(7),A.iridescence&&l.enable(8),A.alphaTest&&l.enable(9),A.vertexColors&&l.enable(10),A.vertexAlphas&&l.enable(11),A.vertexUv1s&&l.enable(12),A.vertexUv2s&&l.enable(13),A.vertexUv3s&&l.enable(14),A.vertexTangents&&l.enable(15),A.anisotropy&&l.enable(16),A.alphaHash&&l.enable(17),A.batching&&l.enable(18),A.dispersion&&l.enable(19),A.retroreflection&&l.enable(24),A.diffuseRoughness&&l.enable(25),A.batchingColor&&l.enable(20),A.gradientMap&&l.enable(21),A.packedNormalMap&&l.enable(22),A.vertexNormals&&l.enable(23),x.push(l.mask),l.disableAll(),A.fog&&l.enable(0),A.useFog&&l.enable(1),A.flatShading&&l.enable(2),A.logarithmicDepthBuffer&&l.enable(3),A.reversedDepthBuffer&&l.enable(4),A.skinning&&l.enable(5),A.morphTargets&&l.enable(6),A.morphNormals&&l.enable(7),A.morphColors&&l.enable(8),A.premultipliedAlpha&&l.enable(9),A.shadowMapEnabled&&l.enable(10),A.doubleSided&&l.enable(11),A.flipSided&&l.enable(12),A.useDepthPacking&&l.enable(13),A.dithering&&l.enable(14),A.transmission&&l.enable(15),A.sheen&&l.enable(16),A.opaque&&l.enable(17),A.pointsUvs&&l.enable(18),A.decodeVideoTexture&&l.enable(19),A.decodeVideoTextureEmissive&&l.enable(20),A.alphaToCoverage&&l.enable(21),A.numLightProbeGrids>0&&l.enable(22),A.hasPositionAttribute&&l.enable(23),x.push(l.mask)}function b(x){let A=m[x.type],O;if(A){let D=Zi[A];O=Ai.clone(D.uniforms)}else O=x.uniforms;return O}function E(x,A){let O=f.get(A);return O!==void 0?++O.usedTimes:(O=new Yb(n,A,x,r),d.push(O),f.set(A,O)),O}function T(x){if(--x.usedTimes===0){let A=d.indexOf(x);d[A]=d[d.length-1],d.pop(),f.delete(x.cacheKey),x.destroy()}}function N(x){c.remove(x)}function C(){c.dispose()}return{getParameters:M,getProgramCacheKey:w,getUniforms:b,acquireProgram:E,releaseProgram:T,releaseShaderCache:N,programs:d,dispose:C}}function jb(){let n=new WeakMap;function t(l){return n.has(l)}function e(l){let c=n.get(l);return c===void 0&&(c={},n.set(l,c)),c}function i(l){n.delete(l)}function r(l,c,u){n.get(l)[c]=u}function o(){n=new WeakMap}return{has:t,get:e,remove:i,update:r,dispose:o}}function Qb(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function w_(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function T_(){let n=[],t=0,e=[],i=[],r=[];function o(){t=0,e.length=0,i.length=0,r.length=0}function l(m){let _=0;return m.isInstancedMesh&&(_+=2),m.isSkinnedMesh&&(_+=1),_}function c(m,_,M,w,v,y){let b=n[t];return b===void 0?(b={id:m.id,object:m,geometry:_,material:M,materialVariant:l(m),groupOrder:w,renderOrder:m.renderOrder,z:v,group:y},n[t]=b):(b.id=m.id,b.object=m,b.geometry=_,b.material=M,b.materialVariant=l(m),b.groupOrder=w,b.renderOrder=m.renderOrder,b.z=v,b.group=y),t++,b}function u(m,_,M,w,v,y,b){b.reversedDepth===!0&&(v=-v);let E=c(m,_,M,w,v,y);M.transmission>0?i.push(E):M.transparent===!0?r.push(E):e.push(E)}function d(m,_,M,w,v,y){let b=c(m,_,M,w,v,y);M.transmission>0?i.unshift(b):M.transparent===!0?r.unshift(b):e.unshift(b)}function f(m,_){e.length>1&&e.sort(m||Qb),i.length>1&&i.sort(_||w_),r.length>1&&r.sort(_||w_)}function g(){for(let m=t,_=n.length;m<_;m++){let M=n[m];if(M.id===null)break;M.id=null,M.object=null,M.geometry=null,M.material=null,M.group=null}}return{opaque:e,transmissive:i,transparent:r,init:o,push:u,unshift:d,finish:g,sort:f}}function tw(){let n=new WeakMap;function t(i,r){let o=n.get(i),l;return o===void 0?(l=new T_,n.set(i,[l])):r>=o.length?(l=new T_,o.push(l)):l=o[r],l}function e(){n=new WeakMap}return{get:t,dispose:e}}function ew(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new z,color:new jt};break;case"SpotLight":e={position:new z,direction:new z,color:new jt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new z,color:new jt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new z,skyColor:new jt,groundColor:new jt};break;case"RectAreaLight":e={color:new jt,position:new z,halfWidth:new z,halfHeight:new z};break}return n[t.id]=e,e}}}function nw(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ft};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ft};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ft,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var iw=0;function sw(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function rw(n){let t=new ew,e=nw(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},r=new z,o=new Ae,l=new Ae;function c(d){let f=0,g=0,m=0,_=0,M=0,w=0,v=0,y=0,b=0,E=0,T=0,N=0,C=0,x=0,A=0,O=0;d.sort(sw);for(let W=0,H=d.length;W<H;W++){let V=d[W],Z=V.color,j=V.intensity,Y=V.distance,K=null;if(V.shadow&&V.shadow.map&&(V.shadow.map.texture.format===qs?K=V.shadow.map.texture:K=V.shadow.map.depthTexture||V.shadow.map.texture),V.isAmbientLight)f+=Z.r*j,g+=Z.g*j,m+=Z.b*j;else if(V.isSunLight){let J=t.get(V);if(J.color.copy(V.color).multiplyScalar(V.intensity),V.castShadow){let nt=V.shadow,ht=e.get(V);ht.shadowIntensity=nt.intensity,ht.shadowBias=nt.bias,ht.shadowNormalBias=nt.normalBias,ht.shadowRadius=nt.radius,ht.shadowMapSize.copy(nt.mapSize).multiply(nt.getFrameExtents()),i.sunShadow[M]=ht,i.sunShadowMap[M]=K;let xt=nt.getViewportCount();for(let bt=0;bt<xt;bt++)i.sunShadowMatrix[w+bt]=nt.getMatrix(bt),i.sunShadowCascade[w+bt]=nt._cascadeData[bt];w+=xt,M++}i.sun[_]=J,_++}else if(V.isDirectionalLight){let J=t.get(V);if(J.color.copy(V.color).multiplyScalar(V.intensity),V.castShadow){let nt=V.shadow,ht=e.get(V);ht.shadowIntensity=nt.intensity,ht.shadowBias=nt.bias,ht.shadowNormalBias=nt.normalBias,ht.shadowRadius=nt.radius,ht.shadowMapSize=nt.mapSize,i.directionalShadow[v]=ht,i.directionalShadowMap[v]=K,i.directionalShadowMatrix[v]=V.shadow.matrix,N++}i.directional[v]=J,v++}else if(V.isSpotLight){let J=t.get(V);J.position.setFromMatrixPosition(V.matrixWorld),J.color.copy(Z).multiplyScalar(j),J.distance=Y,J.coneCos=Math.cos(V.angle),J.penumbraCos=Math.cos(V.angle*(1-V.penumbra)),J.decay=V.decay,i.spot[b]=J;let nt=V.shadow;if(V.map&&(i.spotLightMap[A]=V.map,A++,nt.updateMatrices(V),V.castShadow&&O++),i.spotLightMatrix[b]=nt.matrix,V.castShadow){let ht=e.get(V);ht.shadowIntensity=nt.intensity,ht.shadowBias=nt.bias,ht.shadowNormalBias=nt.normalBias,ht.shadowRadius=nt.radius,ht.shadowMapSize=nt.mapSize,i.spotShadow[b]=ht,i.spotShadowMap[b]=K,x++}b++}else if(V.isRectAreaLight){let J=t.get(V);J.color.copy(Z).multiplyScalar(j),J.halfWidth.set(V.width*.5,0,0),J.halfHeight.set(0,V.height*.5,0),i.rectArea[E]=J,E++}else if(V.isPointLight){let J=t.get(V);if(J.color.copy(V.color).multiplyScalar(V.intensity),J.distance=V.distance,J.decay=V.decay,V.castShadow){let nt=V.shadow,ht=e.get(V);ht.shadowIntensity=nt.intensity,ht.shadowBias=nt.bias,ht.shadowNormalBias=nt.normalBias,ht.shadowRadius=nt.radius,ht.shadowMapSize=nt.mapSize,ht.shadowCameraNear=nt.camera.near,ht.shadowCameraFar=nt.camera.far,i.pointShadow[y]=ht,i.pointShadowMap[y]=K,i.pointShadowMatrix[y]=V.shadow.matrix,C++}i.point[y]=J,y++}else if(V.isHemisphereLight){let J=t.get(V);J.skyColor.copy(V.color).multiplyScalar(j),J.groundColor.copy(V.groundColor).multiplyScalar(j),i.hemi[T]=J,T++}}E>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ft.LTC_FLOAT_1,i.rectAreaLTC2=Ft.LTC_FLOAT_2):(i.rectAreaLTC1=Ft.LTC_HALF_1,i.rectAreaLTC2=Ft.LTC_HALF_2)),i.ambient[0]=f,i.ambient[1]=g,i.ambient[2]=m;let D=i.hash;(D.sunLength!==_||D.directionalLength!==v||D.pointLength!==y||D.spotLength!==b||D.rectAreaLength!==E||D.hemiLength!==T||D.numSunShadows!==M||D.numDirectionalShadows!==N||D.numPointShadows!==C||D.numSpotShadows!==x||D.numSpotMaps!==A)&&(i.sun.length=_,i.directional.length=v,i.spot.length=b,i.rectArea.length=E,i.point.length=y,i.hemi.length=T,i.sunShadow.length=M,i.sunShadowMap.length=M,i.sunShadowMatrix.length=w,i.sunShadowCascade.length=w,i.directionalShadow.length=N,i.directionalShadowMap.length=N,i.directionalShadowMatrix.length=N,i.pointShadow.length=C,i.pointShadowMap.length=C,i.pointShadowMatrix.length=C,i.spotShadow.length=x,i.spotShadowMap.length=x,i.spotLightMatrix.length=x+A-O,i.spotLightMap.length=A,i.numSpotLightShadowsWithMaps=O,D.sunLength=_,D.directionalLength=v,D.pointLength=y,D.spotLength=b,D.rectAreaLength=E,D.hemiLength=T,D.numSunShadows=M,D.numDirectionalShadows=N,D.numPointShadows=C,D.numSpotShadows=x,D.numSpotMaps=A,i.version=iw++)}function u(d,f){let g=0,m=0,_=0,M=0,w=0,v=0,y=f.matrixWorldInverse;for(let b=0,E=d.length;b<E;b++){let T=d[b];if(T.isSunLight){let N=i.sun[g];N.direction.setFromMatrixPosition(T.matrixWorld),N.direction.transformDirection(y),g++}else if(T.isDirectionalLight){let N=i.directional[m];N.direction.setFromMatrixPosition(T.matrixWorld),r.setFromMatrixPosition(T.target.matrixWorld),N.direction.sub(r),N.direction.transformDirection(y),m++}else if(T.isSpotLight){let N=i.spot[M];N.position.setFromMatrixPosition(T.matrixWorld),N.position.applyMatrix4(y),N.direction.setFromMatrixPosition(T.matrixWorld),r.setFromMatrixPosition(T.target.matrixWorld),N.direction.sub(r),N.direction.transformDirection(y),M++}else if(T.isRectAreaLight){let N=i.rectArea[w];N.position.setFromMatrixPosition(T.matrixWorld),N.position.applyMatrix4(y),l.identity(),o.copy(T.matrixWorld),o.premultiply(y),l.extractRotation(o),N.halfWidth.set(T.width*.5,0,0),N.halfHeight.set(0,T.height*.5,0),N.halfWidth.applyMatrix4(l),N.halfHeight.applyMatrix4(l),w++}else if(T.isPointLight){let N=i.point[_];N.position.setFromMatrixPosition(T.matrixWorld),N.position.applyMatrix4(y),_++}else if(T.isHemisphereLight){let N=i.hemi[v];N.direction.setFromMatrixPosition(T.matrixWorld),N.direction.transformDirection(y),v++}}}return{setup:c,setupView:u,state:i}}function E_(n){let t=new rw(n),e=[],i=[],r=[];function o(g){f.camera=g,e.length=0,i.length=0,r.length=0}function l(g){g.isLightProbeGrid?r.push(g):e.push(g)}function c(g){i.push(g)}function u(){t.setup(e),r.sort((g,m)=>g.priority-m.priority||g.id-m.id)}function d(g){t.setupView(e,g)}let f={lightsArray:e,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:o,state:f,setupLights:u,setupLightsView:d,pushLight:l,pushShadow:c}}function ow(n){let t=new WeakMap;function e(r,o=0){let l=t.get(r),c;return l===void 0?(c=new E_(n),t.set(r,[c])):o>=l.length?(c=new E_(n),l.push(c)):c=l[o],c}function i(){t=new WeakMap}return{get:e,dispose:i}}var aw=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,lw=`uniform sampler2D shadow_pass;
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
}`,cw=[new z(1,0,0),new z(-1,0,0),new z(0,1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1)],hw=[new z(0,-1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1),new z(0,-1,0),new z(0,-1,0)],A_=new Ae,Al=new z,Wf=new z;function uw(n,t,e){let i=new ks,r=new ft,o=new ft,l=new Be,c=new Eh,u=new Ah,d={},f=e.maxTextureSize,g={[Xs]:Mn,[Mn]:Xs,[Sn]:Sn},m=new Ye({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ft},radius:{value:4}},vertexShader:aw,fragmentShader:lw}),_=m.clone();_.defines.HORIZONTAL_PASS=1;let M=new nn;M.setAttribute("position",new On(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let w=new Ne(M,m),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Pr;let y=this.type;this.render=function(C,x,A){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||C.length===0)return;this.type===xg&&(re("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Pr);let O=n.getRenderTarget(),D=n.getActiveCubeFace(),W=n.getActiveMipmapLevel(),H=n.state;H.setBlending(Ms),H.buffers.depth.getReversed()===!0?H.buffers.color.setClear(0,0,0,0):H.buffers.color.setClear(1,1,1,1),H.buffers.depth.setTest(!0),H.setScissorTest(!1);let V=y!==this.type;V&&x.traverse(function(Z){Z.material&&(Array.isArray(Z.material)?Z.material.forEach(j=>j.needsUpdate=!0):Z.material.needsUpdate=!0)});for(let Z=0,j=C.length;Z<j;Z++){let Y=C[Z],K=Y.shadow;if(K===void 0){re("WebGLShadowMap:",Y,"has no shadow.");continue}if(K.autoUpdate===!1&&K.needsUpdate===!1)continue;r.copy(K.mapSize);let J=K.getFrameExtents();r.multiply(J),o.copy(K.mapSize),(r.x>f||r.y>f)&&(r.x>f&&(o.x=Math.floor(f/J.x),r.x=o.x*J.x,K.mapSize.x=o.x),r.y>f&&(o.y=Math.floor(f/J.y),r.y=o.y*J.y,K.mapSize.y=o.y));let nt=n.state.buffers.depth.getReversed();if(K.camera._reversedDepth=nt,K.map===null||V===!0){if(K.map!==null&&(K.map.depthTexture!==null&&(K.map.depthTexture.dispose(),K.map.depthTexture=null),K.map.dispose()),this.type===Bo){if(Y.isPointLight){re("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}K.map=new en(r.x,r.y,{format:qs,type:cn,minFilter:Fn,magFilter:Fn,generateMipmaps:!1}),K.map.texture.name=Y.name+".shadowMap",K.map.depthTexture=new vs(r.x,r.y,ni),K.map.depthTexture.name=Y.name+".shadowMapDepth",K.map.depthTexture.format=Fi,K.map.depthTexture.compareFunction=null,K.map.depthTexture.minFilter=tn,K.map.depthTexture.magFilter=tn}else Y.isPointLight?(K.map=new Pl(r.x),K.map.depthTexture=new qa(r.x,Ti)):(K.map=new en(r.x,r.y),K.map.depthTexture=new vs(r.x,r.y,Ti)),K.map.depthTexture.name=Y.name+".shadowMap",K.map.depthTexture.format=Fi,this.type===Pr?(K.map.depthTexture.compareFunction=nt?If:Rf,K.map.depthTexture.minFilter=Fn,K.map.depthTexture.magFilter=Fn):(K.map.depthTexture.compareFunction=null,K.map.depthTexture.minFilter=tn,K.map.depthTexture.magFilter=tn);K.camera.updateProjectionMatrix()}K.map.isWebGLCubeRenderTarget!==!0&&(K.map.width!==r.x||K.map.height!==r.y)&&K.map.setSize(r.x,r.y);let ht=K.map.isWebGLCubeRenderTarget?6:K.getViewportCount();Y.isPointLight!==!0&&K.updateMatrices(Y,A);let xt=(K.camera.layers.mask&4294967294)!==0?K.camera.layers:A.layers;for(let bt=0;bt<ht;bt++){let Bt=K.getCamera(bt);if(Y.isPointLight){let et=K.camera,Tt=K.matrix,zt=Y.distance||et.far;zt!==et.far&&(et.far=zt,et.updateProjectionMatrix()),Al.setFromMatrixPosition(Y.matrixWorld),et.position.copy(Al),Wf.copy(et.position),Wf.add(cw[bt]),et.up.copy(hw[bt]),et.lookAt(Wf),et.updateMatrixWorld(),Tt.makeTranslation(-Al.x,-Al.y,-Al.z),A_.multiplyMatrices(et.projectionMatrix,et.matrixWorldInverse),K._frustum.setFromProjectionMatrix(A_,et.coordinateSystem,et.reversedDepth)}if(K.map.isWebGLCubeRenderTarget)n.setRenderTarget(K.map,bt),n.clear();else{bt===0&&(n.setRenderTarget(K.map),n.clear());let et=K.getViewport(bt);l.set(o.x*et.x,o.y*et.y,o.x*et.z,o.y*et.w),H.viewport(l)}i=K.getFrustum(bt),T(x,A,Bt,Y,xt,this.type)}K.isPointLightShadow!==!0&&this.type===Bo&&b(K,A),K.needsUpdate=!1}y=this.type,v.needsUpdate=!1,n.setRenderTarget(O,D,W)};function b(C,x){let A=t.update(w);m.defines.VSM_SAMPLES!==C.blurSamples&&(m.defines.VSM_SAMPLES=C.blurSamples,_.defines.VSM_SAMPLES=C.blurSamples,m.needsUpdate=!0,_.needsUpdate=!0),C.mapPass===null?C.mapPass=new en(r.x,r.y,{format:qs,type:cn}):(C.mapPass.width!==C.map.width||C.mapPass.height!==C.map.height)&&C.mapPass.setSize(C.map.width,C.map.height),m.uniforms.shadow_pass.value=C.map.depthTexture,m.uniforms.resolution.value.set(C.map.width,C.map.height),m.uniforms.radius.value=C.radius,n.setRenderTarget(C.mapPass),n.clear(),n.renderBufferDirect(x,null,A,m,w,null),_.uniforms.shadow_pass.value=C.mapPass.texture,_.uniforms.resolution.value.set(C.map.width,C.map.height),_.uniforms.radius.value=C.radius,n.setRenderTarget(C.map),n.clear(),n.renderBufferDirect(x,null,A,_,w,null)}function E(C,x,A,O){let D=null,W=A.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(W!==void 0)D=W;else if(D=A.isPointLight===!0?u:c,n.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let H=D.uuid,V=x.uuid,Z=d[H];Z===void 0&&(Z={},d[H]=Z);let j=Z[V];j===void 0&&(j=D.clone(),Z[V]=j,x.addEventListener("dispose",N)),D=j}if(D.visible=x.visible,D.wireframe=x.wireframe,O===Bo?D.side=x.shadowSide!==null?x.shadowSide:x.side:D.side=x.shadowSide!==null?x.shadowSide:g[x.side],D.alphaMap=x.alphaMap,D.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,D.map=x.map,D.clipShadows=x.clipShadows,D.clippingPlanes=x.clippingPlanes,D.clipIntersection=x.clipIntersection,D.displacementMap=x.displacementMap,D.displacementScale=x.displacementScale,D.displacementBias=x.displacementBias,D.wireframeLinewidth=x.wireframeLinewidth,D.linewidth=x.linewidth,A.isPointLight===!0&&D.isMeshDistanceMaterial===!0){let H=n.properties.get(D);H.light=A}return D}function T(C,x,A,O,D,W){if(C.visible===!1)return;if(C.layers.test(D)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&W===Bo)&&(!C.frustumCulled||C.intersectsFrustum(i))){C.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,C.matrixWorld);let Z=t.update(C),j=C.material;if(Array.isArray(j)){let Y=Z.groups;for(let K=0,J=Y.length;K<J;K++){let nt=Y[K],ht=j[nt.materialIndex];if(ht&&ht.visible){let xt=E(C,ht,O,W);C.onBeforeShadow(n,C,x,A,Z,xt,nt),n.renderBufferDirect(A,null,Z,xt,C,nt),C.onAfterShadow(n,C,x,A,Z,xt,nt)}}}else if(j.visible){let Y=E(C,j,O,W);C.onBeforeShadow(n,C,x,A,Z,Y,null),n.renderBufferDirect(A,null,Z,Y,C,null),C.onAfterShadow(n,C,x,A,Z,Y,null)}}let V=C.children;for(let Z=0,j=V.length;Z<j;Z++)T(V[Z],x,A,O,D,W)}function N(C){C.target.removeEventListener("dispose",N);for(let A in d){let O=d[A],D=C.target.uuid;D in O&&(O[D].dispose(),delete O[D])}}}function dw(n,t){function e(){let F=!1,ot=new Be,gt=null,St=new Be(0,0,0,0);return{setMask:function(Nt){gt!==Nt&&!F&&(n.colorMask(Nt,Nt,Nt,Nt),gt=Nt)},setLocked:function(Nt){F=Nt},setClear:function(Nt,Ut,ie,_t,he){he===!0&&(Nt*=_t,Ut*=_t,ie*=_t),ot.set(Nt,Ut,ie,_t),St.equals(ot)===!1&&(n.clearColor(Nt,Ut,ie,_t),St.copy(ot))},reset:function(){F=!1,gt=null,St.set(-1,0,0,0)}}}function i(){let F=!1,ot=!1,gt=null,St=null,Nt=null;return{setReversed:function(Ut){if(ot!==Ut){let ie=t.get("EXT_clip_control");Ut?ie.clipControlEXT(ie.LOWER_LEFT_EXT,ie.ZERO_TO_ONE_EXT):ie.clipControlEXT(ie.LOWER_LEFT_EXT,ie.NEGATIVE_ONE_TO_ONE_EXT),ot=Ut;let _t=Nt;Nt=null,this.setClear(_t)}},getReversed:function(){return ot},setTest:function(Ut){Ut?Dt(n.DEPTH_TEST):Jt(n.DEPTH_TEST)},setMask:function(Ut){gt!==Ut&&!F&&(n.depthMask(Ut),gt=Ut)},setFunc:function(Ut){if(ot&&(Ut=jg[Ut]),St!==Ut){switch(Ut){case sh:n.depthFunc(n.NEVER);break;case rh:n.depthFunc(n.ALWAYS);break;case oh:n.depthFunc(n.LESS);break;case xo:n.depthFunc(n.LEQUAL);break;case ah:n.depthFunc(n.EQUAL);break;case lh:n.depthFunc(n.GEQUAL);break;case ch:n.depthFunc(n.GREATER);break;case hh:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}St=Ut}},setLocked:function(Ut){F=Ut},setClear:function(Ut){Nt!==Ut&&(Nt=Ut,ot&&(Ut=1-Ut),n.clearDepth(Ut))},reset:function(){F=!1,gt=null,St=null,Nt=null,ot=!1}}}function r(){let F=!1,ot=null,gt=null,St=null,Nt=null,Ut=null,ie=null,_t=null,he=null;return{setTest:function(Gt){F||(Gt?Dt(n.STENCIL_TEST):Jt(n.STENCIL_TEST))},setMask:function(Gt){ot!==Gt&&!F&&(n.stencilMask(Gt),ot=Gt)},setFunc:function(Gt,at,ue){(gt!==Gt||St!==at||Nt!==ue)&&(n.stencilFunc(Gt,at,ue),gt=Gt,St=at,Nt=ue)},setOp:function(Gt,at,ue){(Ut!==Gt||ie!==at||_t!==ue)&&(n.stencilOp(Gt,at,ue),Ut=Gt,ie=at,_t=ue)},setLocked:function(Gt){F=Gt},setClear:function(Gt){he!==Gt&&(n.clearStencil(Gt),he=Gt)},reset:function(){F=!1,ot=null,gt=null,St=null,Nt=null,Ut=null,ie=null,_t=null,he=null}}}let o=new e,l=new i,c=new r,u={},d=new WeakMap,f={},g={},m={},_=new WeakMap,M=[],w=null,v=!1,y=null,b=null,E=null,T=null,N=null,C=null,x=null,A=new jt(0,0,0),O=0,D=!1,W=null,H=null,V=null,Z=null,j=null,Y=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),K=!1,J=0,nt=n.getParameter(n.VERSION);nt.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(nt)[1]),K=J>=1):nt.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(nt)[1]),K=J>=2);let ht=null,xt={},bt=n.getParameter(n.SCISSOR_BOX),Bt=n.getParameter(n.VIEWPORT),et=new Be().fromArray(bt),Tt=new Be().fromArray(Bt);function zt(F,ot,gt,St){let Nt=new Uint8Array(4),Ut=n.createTexture();n.bindTexture(F,Ut),n.texParameteri(F,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(F,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let ie=0;ie<gt;ie++)F===n.TEXTURE_3D||F===n.TEXTURE_2D_ARRAY?n.texImage3D(ot,0,n.RGBA,1,1,St,0,n.RGBA,n.UNSIGNED_BYTE,Nt):n.texImage2D(ot+ie,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Nt);return Ut}let $t={};$t[n.TEXTURE_2D]=zt(n.TEXTURE_2D,n.TEXTURE_2D,1),$t[n.TEXTURE_CUBE_MAP]=zt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),$t[n.TEXTURE_2D_ARRAY]=zt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),$t[n.TEXTURE_3D]=zt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),o.setClear(0,0,0,1),l.setClear(1),c.setClear(0),Dt(n.DEPTH_TEST),l.setFunc(xo),Lt(!1),ae(gf),Dt(n.CULL_FACE),Mt(Ms);function Dt(F){f[F]!==!0&&(n.enable(F),f[F]=!0)}function Jt(F){f[F]!==!1&&(n.disable(F),f[F]=!1)}function Ue(F,ot){return F===n.FRAMEBUFFER?m[n.DRAW_FRAMEBUFFER]===ot&&m[n.READ_FRAMEBUFFER]===ot?!1:(n.bindFramebuffer(n.FRAMEBUFFER,ot),m[n.DRAW_FRAMEBUFFER]=ot,m[n.READ_FRAMEBUFFER]=ot,!0):m[F]===ot?!1:(n.bindFramebuffer(F,ot),m[F]=ot,!0)}function Kt(F){return F===n.FRAMEBUFFER&&(F=n.DRAW_FRAMEBUFFER),m[F]||null}function pe(F,ot){let gt=M,St=!1;if(F){gt=_.get(ot),gt===void 0&&(gt=[],_.set(ot,gt));let Nt=F.textures;if(gt.length!==Nt.length||gt[0]!==n.COLOR_ATTACHMENT0){for(let Ut=0,ie=Nt.length;Ut<ie;Ut++)gt[Ut]=n.COLOR_ATTACHMENT0+Ut;gt.length=Nt.length,St=!0}}else gt[0]!==n.BACK&&(gt[0]=n.BACK,St=!0);St&&n.drawBuffers(gt)}function Te(F){return w!==F?(n.useProgram(F),w=F,!0):!1}let dt={[Ir]:n.FUNC_ADD,[Mg]:n.FUNC_SUBTRACT,[Sg]:n.FUNC_REVERSE_SUBTRACT};dt[bg]=n.MIN,dt[wg]=n.MAX;let Et={[Tg]:n.ZERO,[Eg]:n.ONE,[Ag]:n.SRC_COLOR,[xf]:n.SRC_ALPHA,[Ng]:n.SRC_ALPHA_SATURATE,[Ig]:n.DST_COLOR,[Pg]:n.DST_ALPHA,[Cg]:n.ONE_MINUS_SRC_COLOR,[yf]:n.ONE_MINUS_SRC_ALPHA,[Lg]:n.ONE_MINUS_DST_COLOR,[Rg]:n.ONE_MINUS_DST_ALPHA,[Dg]:n.CONSTANT_COLOR,[Ug]:n.ONE_MINUS_CONSTANT_COLOR,[Og]:n.CONSTANT_ALPHA,[Fg]:n.ONE_MINUS_CONSTANT_ALPHA};function Mt(F,ot,gt,St,Nt,Ut,ie,_t,he,Gt){if(F===Ms){v===!0&&(Jt(n.BLEND),v=!1);return}if(v===!1&&(Dt(n.BLEND),v=!0),F!==yg){if(F!==y||Gt!==D){if((b!==Ir||N!==Ir)&&(n.blendEquation(n.FUNC_ADD),b=Ir,N=Ir),Gt)switch(F){case zo:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Rr:n.blendFunc(n.ONE,n.ONE);break;case _f:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case vf:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:ne("WebGLState: Invalid blending: ",F);break}else switch(F){case zo:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Rr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case _f:ne("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case vf:ne("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ne("WebGLState: Invalid blending: ",F);break}E=null,T=null,C=null,x=null,A.set(0,0,0),O=0,y=F,D=Gt}return}Nt=Nt||ot,Ut=Ut||gt,ie=ie||St,(ot!==b||Nt!==N)&&(n.blendEquationSeparate(dt[ot],dt[Nt]),b=ot,N=Nt),(gt!==E||St!==T||Ut!==C||ie!==x)&&(n.blendFuncSeparate(Et[gt],Et[St],Et[Ut],Et[ie]),E=gt,T=St,C=Ut,x=ie),(_t.equals(A)===!1||he!==O)&&(n.blendColor(_t.r,_t.g,_t.b,he),A.copy(_t),O=he),y=F,D=!1}function Xt(F,ot){F.side===Sn?Jt(n.CULL_FACE):Dt(n.CULL_FACE);let gt=F.side===Mn;ot&&(gt=!gt),Lt(gt),F.blending===zo&&F.transparent===!1?Mt(Ms):Mt(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),l.setFunc(F.depthFunc),l.setTest(F.depthTest),l.setMask(F.depthWrite),o.setMask(F.colorWrite);let St=F.stencilWrite;c.setTest(St),St&&(c.setMask(F.stencilWriteMask),c.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),c.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),me(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?Dt(n.SAMPLE_ALPHA_TO_COVERAGE):Jt(n.SAMPLE_ALPHA_TO_COVERAGE)}function Lt(F){W!==F&&(F?n.frontFace(n.CW):n.frontFace(n.CCW),W=F)}function ae(F){F!==_g?(Dt(n.CULL_FACE),F!==H&&(F===gf?n.cullFace(n.BACK):F===vg?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Jt(n.CULL_FACE),H=F}function qt(F){F!==V&&(K&&n.lineWidth(F),V=F)}function me(F,ot,gt){F?(Dt(n.POLYGON_OFFSET_FILL),(Z!==ot||j!==gt)&&(Z=ot,j=gt,l.getReversed()&&(ot=-ot,gt=-gt),n.polygonOffset(ot,gt))):Jt(n.POLYGON_OFFSET_FILL)}function Se(F){F?Dt(n.SCISSOR_TEST):Jt(n.SCISSOR_TEST)}function Re(F){F===void 0&&(F=n.TEXTURE0+Y-1),ht!==F&&(n.activeTexture(F),ht=F)}function G(F,ot,gt){gt===void 0&&(ht===null?gt=n.TEXTURE0+Y-1:gt=ht);let St=xt[gt];St===void 0&&(St={type:void 0,texture:void 0},xt[gt]=St),(St.type!==F||St.texture!==ot)&&(ht!==gt&&(n.activeTexture(gt),ht=gt),n.bindTexture(F,ot||$t[F]),St.type=F,St.texture=ot)}function $e(){let F=xt[ht];F!==void 0&&F.type!==void 0&&(n.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function ge(){try{n.compressedTexImage2D(...arguments)}catch(F){ne("WebGLState:",F)}}function Oe(){try{n.compressedTexImage3D(...arguments)}catch(F){ne("WebGLState:",F)}}function At(){try{n.texSubImage2D(...arguments)}catch(F){ne("WebGLState:",F)}}function He(){try{n.texSubImage3D(...arguments)}catch(F){ne("WebGLState:",F)}}function Qt(){try{n.compressedTexSubImage2D(...arguments)}catch(F){ne("WebGLState:",F)}}function se(){try{n.compressedTexSubImage3D(...arguments)}catch(F){ne("WebGLState:",F)}}function U(){try{n.texStorage2D(...arguments)}catch(F){ne("WebGLState:",F)}}function P(){try{n.texStorage3D(...arguments)}catch(F){ne("WebGLState:",F)}}function $(){try{n.texImage2D(...arguments)}catch(F){ne("WebGLState:",F)}}function mt(){try{n.texImage3D(...arguments)}catch(F){ne("WebGLState:",F)}}function ut(F){return g[F]!==void 0?g[F]:n.getParameter(F)}function Ct(F,ot){g[F]!==ot&&(n.pixelStorei(F,ot),g[F]=ot)}function It(F){et.equals(F)===!1&&(n.scissor(F.x,F.y,F.z,F.w),et.copy(F))}function lt(F){Tt.equals(F)===!1&&(n.viewport(F.x,F.y,F.z,F.w),Tt.copy(F))}function ct(F,ot){let gt=d.get(ot);gt===void 0&&(gt=new WeakMap,d.set(ot,gt));let St=gt.get(F);St===void 0&&(St=n.getUniformBlockIndex(ot,F.name),n.uniformBlockBinding(ot,St,St),gt.set(F,St))}function Pt(F,ot,gt){let Nt=d.get(ot).get(F);u[Nt]!==gt&&(n.bindBufferBase(n.UNIFORM_BUFFER,Nt,gt),u[Nt]=gt)}function Zt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),l.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),f={},g={},ht=null,xt={},m={},u={},_=new WeakMap,M=[],w=null,v=!1,y=null,b=null,E=null,T=null,N=null,C=null,x=null,A=new jt(0,0,0),O=0,D=!1,W=null,H=null,V=null,Z=null,j=null,et.set(0,0,n.canvas.width,n.canvas.height),Tt.set(0,0,n.canvas.width,n.canvas.height),o.reset(),l.reset(),c.reset()}return{buffers:{color:o,depth:l,stencil:c},enable:Dt,disable:Jt,bindFramebuffer:Ue,getBoundFramebuffer:Kt,drawBuffers:pe,useProgram:Te,setBlending:Mt,setMaterial:Xt,setFlipSided:Lt,setCullFace:ae,setLineWidth:qt,setPolygonOffset:me,setScissorTest:Se,activeTexture:Re,bindTexture:G,unbindTexture:$e,compressedTexImage2D:ge,compressedTexImage3D:Oe,texImage2D:$,texImage3D:mt,pixelStorei:Ct,getParameter:ut,updateUBOMapping:ct,uniformBlockBinding:Pt,texStorage2D:U,texStorage3D:P,texSubImage2D:At,texSubImage3D:He,compressedTexSubImage2D:Qt,compressedTexSubImage3D:se,scissor:It,viewport:lt,reset:Zt}}function fw(n,t,e,i,r,o,l){let c=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,u=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),d=new ft,f=new WeakMap,g=new Set,m,_=new WeakMap,M=new Set,w=new FinalizationRegistry(U=>M.delete(U)),v=!1;try{v=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function y(U,P){return v?new OffscreenCanvas(U,P):Fa("canvas")}function b(U,P,$){let mt=1,ut=se(U);if((ut.width>$||ut.height>$)&&(mt=$/Math.max(ut.width,ut.height)),mt<1)if(typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&U instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&U instanceof ImageBitmap||typeof VideoFrame<"u"&&U instanceof VideoFrame){let Ct=Math.floor(mt*ut.width),It=Math.floor(mt*ut.height);m===void 0&&(m=y(Ct,It));let lt=P?y(Ct,It):m;return lt.width=Ct,lt.height=It,lt.getContext("2d").drawImage(U,0,0,Ct,It),re("WebGLRenderer: Texture has been resized from ("+ut.width+"x"+ut.height+") to ("+Ct+"x"+It+")."),lt}else return"data"in U&&re("WebGLRenderer: Image in DataTexture is too big ("+ut.width+"x"+ut.height+")."),U;return U}function E(U){return U.type===ni&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:U.generateMipmaps}function T(U){n.generateMipmap(U)}function N(U){return U.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:U.isWebGL3DRenderTarget?n.TEXTURE_3D:U.isWebGLArrayRenderTarget||U.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function C(U,P,$,mt,ut,Ct=!1){if(U!==null){if(n[U]!==void 0)return n[U];re("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+U+"'")}let It;mt&&(It=t.get("EXT_texture_norm16"),It||re("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let lt=P;if(P===n.RED&&($===n.FLOAT&&(lt=n.R32F),$===n.HALF_FLOAT&&(lt=n.R16F),$===n.UNSIGNED_BYTE&&(lt=n.R8),$===n.UNSIGNED_SHORT&&It&&(lt=It.R16_EXT),$===n.SHORT&&It&&(lt=It.R16_SNORM_EXT)),P===n.RED_INTEGER&&($===n.UNSIGNED_BYTE&&(lt=n.R8UI),$===n.UNSIGNED_SHORT&&(lt=n.R16UI),$===n.UNSIGNED_INT&&(lt=n.R32UI),$===n.BYTE&&(lt=n.R8I),$===n.SHORT&&(lt=n.R16I),$===n.INT&&(lt=n.R32I)),P===n.RG&&($===n.FLOAT&&(lt=n.RG32F),$===n.HALF_FLOAT&&(lt=n.RG16F),$===n.UNSIGNED_BYTE&&(lt=n.RG8),$===n.UNSIGNED_SHORT&&It&&(lt=It.RG16_EXT),$===n.SHORT&&It&&(lt=It.RG16_SNORM_EXT)),P===n.RG_INTEGER&&($===n.UNSIGNED_BYTE&&(lt=n.RG8UI),$===n.UNSIGNED_SHORT&&(lt=n.RG16UI),$===n.UNSIGNED_INT&&(lt=n.RG32UI),$===n.BYTE&&(lt=n.RG8I),$===n.SHORT&&(lt=n.RG16I),$===n.INT&&(lt=n.RG32I)),P===n.RGB_INTEGER&&($===n.UNSIGNED_BYTE&&(lt=n.RGB8UI),$===n.UNSIGNED_SHORT&&(lt=n.RGB16UI),$===n.UNSIGNED_INT&&(lt=n.RGB32UI),$===n.BYTE&&(lt=n.RGB8I),$===n.SHORT&&(lt=n.RGB16I),$===n.INT&&(lt=n.RGB32I)),P===n.RGBA_INTEGER&&($===n.UNSIGNED_BYTE&&(lt=n.RGBA8UI),$===n.UNSIGNED_SHORT&&(lt=n.RGBA16UI),$===n.UNSIGNED_INT&&(lt=n.RGBA32UI),$===n.BYTE&&(lt=n.RGBA8I),$===n.SHORT&&(lt=n.RGBA16I),$===n.INT&&(lt=n.RGBA32I)),P===n.RGB&&($===n.UNSIGNED_SHORT&&It&&(lt=It.RGB16_EXT),$===n.SHORT&&It&&(lt=It.RGB16_SNORM_EXT),$===n.UNSIGNED_INT_5_9_9_9_REV&&(lt=n.RGB9_E5),$===n.UNSIGNED_INT_10F_11F_11F_REV&&(lt=n.R11F_G11F_B10F)),P===n.RGBA){let ct=Ct?Oa:we.getTransfer(ut);$===n.FLOAT&&(lt=n.RGBA32F),$===n.HALF_FLOAT&&(lt=n.RGBA16F),$===n.UNSIGNED_BYTE&&(lt=ct===De?n.SRGB8_ALPHA8:n.RGBA8),$===n.UNSIGNED_SHORT&&It&&(lt=It.RGBA16_EXT),$===n.SHORT&&It&&(lt=It.RGBA16_SNORM_EXT),$===n.UNSIGNED_SHORT_4_4_4_4&&(lt=n.RGBA4),$===n.UNSIGNED_SHORT_5_5_5_1&&(lt=n.RGB5_A1)}return(lt===n.R16F||lt===n.R32F||lt===n.RG16F||lt===n.RG32F||lt===n.RGBA16F||lt===n.RGBA32F)&&t.get("EXT_color_buffer_float"),lt}function x(U,P){let $;return U?P===null||P===Ti||P===Dr?$=n.DEPTH24_STENCIL8:P===ni?$=n.DEPTH32F_STENCIL8:P===ko&&($=n.DEPTH24_STENCIL8,re("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):P===null||P===Ti||P===Dr?$=n.DEPTH_COMPONENT24:P===ni?$=n.DEPTH_COMPONENT32F:P===ko&&($=n.DEPTH_COMPONENT16),$}function A(U,P){return E(U)===!0||U.isFramebufferTexture&&U.minFilter!==tn&&U.minFilter!==Fn?Math.log2(Math.max(P.width,P.height))+1:U.mipmaps.length>0?U.mipmaps.length:U.isCompressedTexture&&Array.isArray(U.image)?P.mipmaps.length:1}function O(U){let P=new WeakRef(U);i.get(U).__ref=P,M.add(P),w.register(U,P,P)}function D(U){let P=i.get(U).__ref;P!==void 0&&(M.delete(P),w.unregister(P))}function W(U){V(U.target)}function H(U){Z(U.target)}function V(U){U.removeEventListener("dispose",W),D(U),Y(U),U.isVideoTexture&&f.delete(U),U.isHTMLTexture&&g.delete(U)}function Z(U){U.removeEventListener("dispose",H),D(U),J(U)}function j(){for(let U of M){let P=U.deref();P!==void 0&&(P.isRenderTarget===!0?Z(P):V(P))}M.clear(),g.clear()}function Y(U){let P=i.get(U);if(P.__webglInit===void 0)return;let $=U.source,mt=_.get($);if(mt){let ut=mt[P.__cacheKey];ut.usedTimes--,ut.usedTimes===0&&K(U),Object.keys(mt).length===0&&_.delete($)}i.remove(U)}function K(U){let P=i.get(U);n.deleteTexture(P.__webglTexture);let $=U.source,mt=_.get($);delete mt[P.__cacheKey],l.memory.textures--}function J(U){let P=i.get(U);P.__depthDisposeCallback&&P.__depthDisposeCallback();let $=U.depthTexture;if($&&$.renderTarget===U&&V($),U.isWebGLCubeRenderTarget)for(let ut=0;ut<6;ut++){if(Array.isArray(P.__webglFramebuffer[ut]))for(let Ct=0;Ct<P.__webglFramebuffer[ut].length;Ct++)n.deleteFramebuffer(P.__webglFramebuffer[ut][Ct]);else n.deleteFramebuffer(P.__webglFramebuffer[ut]);P.__webglDepthbuffer&&n.deleteRenderbuffer(P.__webglDepthbuffer[ut])}else{if(Array.isArray(P.__webglFramebuffer))for(let ut=0;ut<P.__webglFramebuffer.length;ut++)n.deleteFramebuffer(P.__webglFramebuffer[ut]);else n.deleteFramebuffer(P.__webglFramebuffer);if(P.__webglDepthbuffer&&n.deleteRenderbuffer(P.__webglDepthbuffer),P.__webglMultisampledFramebuffer&&n.deleteFramebuffer(P.__webglMultisampledFramebuffer),P.__webglColorRenderbuffer)for(let ut=0;ut<P.__webglColorRenderbuffer.length;ut++)P.__webglColorRenderbuffer[ut]&&n.deleteRenderbuffer(P.__webglColorRenderbuffer[ut]);P.__webglDepthRenderbuffer&&n.deleteRenderbuffer(P.__webglDepthRenderbuffer)}let mt=U.textures;for(let ut=0,Ct=mt.length;ut<Ct;ut++){let It=i.get(mt[ut]);It.__webglTexture&&(n.deleteTexture(It.__webglTexture),l.memory.textures--),i.remove(mt[ut])}i.remove(U)}let nt=0;function ht(){nt=0}function xt(){return nt}function bt(U){nt=U}function Bt(){let U=nt;return U>=r.maxTextures&&re("WebGLTextures: Trying to use "+(U+1)+" texture units while this GPU supports only "+r.maxTextures),nt+=1,U}function et(U){let P=[];return P.push(U.wrapS),P.push(U.wrapT),P.push(U.wrapR||0),P.push(U.magFilter),P.push(U.minFilter),P.push(U.anisotropy),P.push(U.internalFormat),P.push(U.format),P.push(U.type),P.push(U.generateMipmaps),P.push(U.mipmapsAutoUpdate),P.push(U.premultiplyAlpha),P.push(U.flipY),P.push(U.unpackAlignment),P.push(U.colorSpace),P.join()}function Tt(U,P){let $=i.get(U);if(U.isVideoTexture&&He(U),U.isRenderTargetTexture===!1&&U.isExternalTexture!==!0&&U.version>0&&$.__version!==U.version){let mt=U.image;if(mt===null)re("WebGLRenderer: Texture marked for update but no image data found.");else if(mt.complete===!1)re("WebGLRenderer: Texture marked for update but image is incomplete");else{Mt($,U,P);return}}else U.isExternalTexture&&($.__webglTexture=U.sourceTexture?U.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,$.__webglTexture,n.TEXTURE0+P)}function zt(U,P){let $=i.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&$.__version!==U.version){Mt($,U,P);return}else U.isExternalTexture&&($.__webglTexture=U.sourceTexture?U.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,$.__webglTexture,n.TEXTURE0+P)}function $t(U,P){let $=i.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&$.__version!==U.version){Mt($,U,P);return}e.bindTexture(n.TEXTURE_3D,$.__webglTexture,n.TEXTURE0+P)}function Dt(U,P){let $=i.get(U);if(U.version>0&&$.__version!==U.version){Xt($,U,P);return}e.bindTexture(n.TEXTURE_CUBE_MAP,$.__webglTexture,n.TEXTURE0+P)}let Jt={[uh]:n.REPEAT,[Di]:n.CLAMP_TO_EDGE,[dh]:n.MIRRORED_REPEAT},Ue={[tn]:n.NEAREST,[zh]:n.NEAREST_MIPMAP_NEAREST,[bf]:n.NEAREST_MIPMAP_LINEAR,[Fn]:n.LINEAR,[kg]:n.LINEAR_MIPMAP_NEAREST,[Nr]:n.LINEAR_MIPMAP_LINEAR},Kt={[Wg]:n.NEVER,[Lf]:n.ALWAYS,[Xg]:n.LESS,[Rf]:n.LEQUAL,[Zg]:n.EQUAL,[If]:n.GEQUAL,[qg]:n.GREATER,[Yg]:n.NOTEQUAL};function pe(U,P){let $=P.magFilter,mt=P.minFilter;if(P.type===ni&&P.format!==Fi&&P.format!==Wi&&t.has("OES_texture_float_linear")===!1&&(($!==tn||mt!==tn&&mt!==zh)&&Ui("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),$=tn,mt=mt!==tn&&mt!==Fn&&P.mipmaps.length>0?zh:tn),n.texParameteri(U,n.TEXTURE_WRAP_S,Jt[P.wrapS]),n.texParameteri(U,n.TEXTURE_WRAP_T,Jt[P.wrapT]),(U===n.TEXTURE_3D||U===n.TEXTURE_2D_ARRAY)&&n.texParameteri(U,n.TEXTURE_WRAP_R,Jt[P.wrapR]),n.texParameteri(U,n.TEXTURE_MAG_FILTER,Ue[$]),n.texParameteri(U,n.TEXTURE_MIN_FILTER,Ue[mt]),P.compareFunction&&(n.texParameteri(U,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(U,n.TEXTURE_COMPARE_FUNC,Kt[P.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(P.magFilter===tn||P.minFilter!==bf&&P.minFilter!==Nr||P.type===ni&&t.has("OES_texture_float_linear")===!1)return;if(P.anisotropy>1||i.get(P).__currentAnisotropy){let ut=t.get("EXT_texture_filter_anisotropic");n.texParameterf(U,ut.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(P.anisotropy,r.getMaxAnisotropy())),i.get(P).__currentAnisotropy=P.anisotropy}}}function Te(U,P){let $=!1;U.__webglInit===void 0&&(U.__webglInit=!0,P.addEventListener("dispose",W),O(P));let mt=P.source,ut=_.get(mt);ut===void 0&&(ut={},_.set(mt,ut));let Ct=et(P);if(Ct!==U.__cacheKey){ut[Ct]===void 0&&(ut[Ct]={texture:n.createTexture(),usedTimes:0},l.memory.textures++,$=!0),ut[Ct].usedTimes++;let It=ut[U.__cacheKey];It!==void 0&&(ut[U.__cacheKey].usedTimes--,It.usedTimes===0&&K(P)),U.__cacheKey=Ct,U.__webglTexture=ut[Ct].texture}return $}function dt(U,P,$){return Math.floor(Math.floor(U/$)/P)}function Et(U,P,$,mt){let Ct=U.updateRanges;if(Ct.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,P.width,P.height,$,mt,P.data);else{Ct.sort((Zt,F)=>Zt.start-F.start);let It=0;for(let Zt=1;Zt<Ct.length;Zt++){let F=Ct[It],ot=Ct[Zt],gt=F.start+F.count,St=dt(ot.start,P.width,4),Nt=dt(F.start,P.width,4);ot.start<=gt+1&&St===Nt&&dt(ot.start+ot.count-1,P.width,4)===St?F.count=Math.max(F.count,ot.start+ot.count-F.start):(++It,Ct[It]=ot)}Ct.length=It+1;let lt=e.getParameter(n.UNPACK_ROW_LENGTH),ct=e.getParameter(n.UNPACK_SKIP_PIXELS),Pt=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,P.width);for(let Zt=0,F=Ct.length;Zt<F;Zt++){let ot=Ct[Zt],gt=Math.floor(ot.start/4),St=Math.ceil(ot.count/4),Nt=gt%P.width,Ut=Math.floor(gt/P.width),ie=St,_t=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,Nt),e.pixelStorei(n.UNPACK_SKIP_ROWS,Ut),e.texSubImage2D(n.TEXTURE_2D,0,Nt,Ut,ie,_t,$,mt,P.data)}U.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,lt),e.pixelStorei(n.UNPACK_SKIP_PIXELS,ct),e.pixelStorei(n.UNPACK_SKIP_ROWS,Pt)}}function Mt(U,P,$){let mt=n.TEXTURE_2D;(P.isDataArrayTexture||P.isCompressedArrayTexture)&&(mt=n.TEXTURE_2D_ARRAY),P.isData3DTexture&&(mt=n.TEXTURE_3D);let ut=Te(U,P),Ct=P.source;e.bindTexture(mt,U.__webglTexture,n.TEXTURE0+$);let It=i.get(Ct);if(Ct.version!==It.__version||ut===!0){if(e.activeTexture(n.TEXTURE0+$),(typeof ImageBitmap<"u"&&P.image instanceof ImageBitmap)===!1){let _t=we.getPrimaries(we.workingColorSpace),he=P.colorSpace===bs?null:we.getPrimaries(P.colorSpace),Gt=P.colorSpace===bs||_t===he?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,P.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Gt)}e.pixelStorei(n.UNPACK_ALIGNMENT,P.unpackAlignment);let ct=b(P.image,!1,r.maxTextureSize);ct=Qt(P,ct);let Pt=o.convert(P.format,P.colorSpace),Zt=o.convert(P.type),F=C(P.internalFormat,Pt,Zt,P.normalized,P.colorSpace,P.isVideoTexture);pe(mt,P);let ot,gt=P.mipmaps,St=P.isVideoTexture!==!0,Nt=It.__version===void 0||ut===!0,Ut=Ct.dataReady,ie=A(P,ct);if(P.isDepthTexture)F=x(P.format===Wi,P.type),Nt&&(St?e.texStorage2D(n.TEXTURE_2D,1,F,ct.width,ct.height):e.texImage2D(n.TEXTURE_2D,0,F,ct.width,ct.height,0,Pt,Zt,null));else if(P.isDataTexture)if(gt.length>0){St&&Nt&&e.texStorage2D(n.TEXTURE_2D,ie,F,gt[0].width,gt[0].height);for(let _t=0,he=gt.length;_t<he;_t++)ot=gt[_t],St?Ut&&e.texSubImage2D(n.TEXTURE_2D,_t,0,0,ot.width,ot.height,Pt,Zt,ot.data):e.texImage2D(n.TEXTURE_2D,_t,F,ot.width,ot.height,0,Pt,Zt,ot.data);P.generateMipmaps=!1}else St?(Nt&&e.texStorage2D(n.TEXTURE_2D,ie,F,ct.width,ct.height),Ut&&Et(P,ct,Pt,Zt)):e.texImage2D(n.TEXTURE_2D,0,F,ct.width,ct.height,0,Pt,Zt,ct.data);else if(P.isCompressedTexture)if(P.isCompressedArrayTexture){St&&Nt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,ie,F,gt[0].width,gt[0].height,ct.depth);for(let _t=0,he=gt.length;_t<he;_t++)if(ot=gt[_t],P.format!==Ei)if(Pt!==null)if(St){if(Ut)if(P.layerUpdates.size>0){let Gt=Vf(ot.width,ot.height,P.format,P.type);for(let at of P.layerUpdates){let ue=ot.data.subarray(at*Gt/ot.data.BYTES_PER_ELEMENT,(at+1)*Gt/ot.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,_t,0,0,at,ot.width,ot.height,1,Pt,ue)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,_t,0,0,0,ot.width,ot.height,ct.depth,Pt,ot.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,_t,F,ot.width,ot.height,ct.depth,0,ot.data,0,0);else re("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else St?Ut&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,_t,0,0,0,ot.width,ot.height,ct.depth,Pt,Zt,ot.data):e.texImage3D(n.TEXTURE_2D_ARRAY,_t,F,ot.width,ot.height,ct.depth,0,Pt,Zt,ot.data);P.layerUpdates.size>0&&P.clearLayerUpdates()}else{St&&Nt&&e.texStorage2D(n.TEXTURE_2D,ie,F,gt[0].width,gt[0].height);for(let _t=0,he=gt.length;_t<he;_t++)ot=gt[_t],P.format!==Ei?Pt!==null?St?Ut&&e.compressedTexSubImage2D(n.TEXTURE_2D,_t,0,0,ot.width,ot.height,Pt,ot.data):e.compressedTexImage2D(n.TEXTURE_2D,_t,F,ot.width,ot.height,0,ot.data):re("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):St?Ut&&e.texSubImage2D(n.TEXTURE_2D,_t,0,0,ot.width,ot.height,Pt,Zt,ot.data):e.texImage2D(n.TEXTURE_2D,_t,F,ot.width,ot.height,0,Pt,Zt,ot.data)}else if(P.isDataArrayTexture)if(St){if(Nt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,ie,F,ct.width,ct.height,ct.depth),Ut)if(P.layerUpdates.size>0){let _t=Vf(ct.width,ct.height,P.format,P.type);for(let he of P.layerUpdates){let Gt=ct.data.subarray(he*_t/ct.data.BYTES_PER_ELEMENT,(he+1)*_t/ct.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,he,ct.width,ct.height,1,Pt,Zt,Gt)}P.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ct.width,ct.height,ct.depth,Pt,Zt,ct.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,F,ct.width,ct.height,ct.depth,0,Pt,Zt,ct.data);else if(P.isData3DTexture)St?(Nt&&e.texStorage3D(n.TEXTURE_3D,ie,F,ct.width,ct.height,ct.depth),Ut&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ct.width,ct.height,ct.depth,Pt,Zt,ct.data)):e.texImage3D(n.TEXTURE_3D,0,F,ct.width,ct.height,ct.depth,0,Pt,Zt,ct.data);else if(P.isFramebufferTexture){if(Nt)if(St)e.texStorage2D(n.TEXTURE_2D,ie,F,ct.width,ct.height);else{let _t=ct.width,he=ct.height;for(let Gt=0;Gt<ie;Gt++)e.texImage2D(n.TEXTURE_2D,Gt,F,_t,he,0,Pt,Zt,null),_t>>=1,he>>=1}}else if(P.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let _t=n.canvas;if(_t.getAttribute("content")!=="drawable"&&_t.setAttribute("content","drawable"),ct.hasAttribute("drawable")||ct.setAttribute("drawable",""),ct.parentNode!==_t){_t.appendChild(ct),g.add(P),_t.onpaint=ue=>{let Ke=ue.changedElements;for(let Gn of g)Ke.includes(Gn.image)&&(Gn.needsUpdate=!0)},_t.requestPaint();return}let he;try{he=_t.getElementImageDefaultSize(ct)}catch(ue){if(ue.name!=="InvalidStateError")throw ue;_t.requestPaint();return}let Gt=Math.ceil(he.width),at=Math.ceil(he.height);if(Gt===0||at===0)return;(Nt||U.__width!==Gt||U.__height!==at)&&(e.texImage2D(n.TEXTURE_2D,0,n.RGBA8,Gt,at,0,n.RGBA,n.UNSIGNED_BYTE,null),U.__width=Gt,U.__height=at),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,ct,{width:Gt,height:at}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(gt.length>0){if(St&&Nt){let _t=se(gt[0]);e.texStorage2D(n.TEXTURE_2D,ie,F,_t.width,_t.height)}for(let _t=0,he=gt.length;_t<he;_t++)ot=gt[_t],St?Ut&&e.texSubImage2D(n.TEXTURE_2D,_t,0,0,Pt,Zt,ot):e.texImage2D(n.TEXTURE_2D,_t,F,Pt,Zt,ot);P.generateMipmaps=!1}else if(St){if(Nt){let _t=se(ct);e.texStorage2D(n.TEXTURE_2D,ie,F,_t.width,_t.height)}Ut&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,Pt,Zt,ct)}else e.texImage2D(n.TEXTURE_2D,0,F,Pt,Zt,ct);E(P)&&P.mipmapsAutoUpdate===!0&&T(mt),It.__version=Ct.version,P.onUpdate&&P.onUpdate(P)}U.__version=P.version}function Xt(U,P,$){if(P.image.length!==6)return;let mt=Te(U,P),ut=P.source;e.bindTexture(n.TEXTURE_CUBE_MAP,U.__webglTexture,n.TEXTURE0+$);let Ct=i.get(ut);if(ut.version!==Ct.__version||mt===!0){e.activeTexture(n.TEXTURE0+$);let It=we.getPrimaries(we.workingColorSpace),lt=P.colorSpace===bs?null:we.getPrimaries(P.colorSpace),ct=P.colorSpace===bs||It===lt?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,P.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,P.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ct);let Pt=P.isCompressedTexture||P.image[0].isCompressedTexture,Zt=P.image[0]&&P.image[0].isDataTexture,F=[];for(let at=0;at<6;at++)!Pt&&!Zt?F[at]=b(P.image[at],!0,r.maxCubemapSize):F[at]=Zt?P.image[at].image:P.image[at],F[at]=Qt(P,F[at]);let ot=F[0],gt=o.convert(P.format,P.colorSpace),St=o.convert(P.type),Nt=C(P.internalFormat,gt,St,P.normalized,P.colorSpace),Ut=P.isVideoTexture!==!0,ie=Ct.__version===void 0||mt===!0,_t=ut.dataReady,he=A(P,ot);pe(n.TEXTURE_CUBE_MAP,P);let Gt;if(P.isDepthTexture){if(Nt=x(P.format===Wi,P.type),ie)if(Ut)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,Nt,ot.width,ot.height);else for(let at=0;at<6;at++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,Nt,ot.width,ot.height,0,gt,St,null)}else if(Pt){Ut&&ie&&e.texStorage2D(n.TEXTURE_CUBE_MAP,he,Nt,ot.width,ot.height);for(let at=0;at<6;at++){Gt=F[at].mipmaps;for(let ue=0;ue<Gt.length;ue++){let Ke=Gt[ue];P.format!==Ei?gt!==null?Ut?_t&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,ue,0,0,Ke.width,Ke.height,gt,Ke.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,ue,Nt,Ke.width,Ke.height,0,Ke.data):re("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ut?_t&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,ue,0,0,Ke.width,Ke.height,gt,St,Ke.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,ue,Nt,Ke.width,Ke.height,0,gt,St,Ke.data)}}}else{if(Gt=P.mipmaps,Ut&&ie){Gt.length>0&&he++;let at=se(F[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,he,Nt,at.width,at.height)}for(let at=0;at<6;at++)if(Zt){Ut?_t&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,0,0,F[at].width,F[at].height,gt,St,F[at].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,Nt,F[at].width,F[at].height,0,gt,St,F[at].data);for(let ue=0;ue<Gt.length;ue++){let Gn=Gt[ue].image[at].image;Ut?_t&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,ue+1,0,0,Gn.width,Gn.height,gt,St,Gn.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,ue+1,Nt,Gn.width,Gn.height,0,gt,St,Gn.data)}}else{Ut?_t&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,0,0,gt,St,F[at]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,Nt,gt,St,F[at]);for(let ue=0;ue<Gt.length;ue++){let Ke=Gt[ue];Ut?_t&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,ue+1,0,0,gt,St,Ke.image[at]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,ue+1,Nt,gt,St,Ke.image[at])}}}E(P)&&P.mipmapsAutoUpdate===!0&&T(n.TEXTURE_CUBE_MAP),Ct.__version=ut.version,P.onUpdate&&P.onUpdate(P)}U.__version=P.version}function Lt(U,P,$,mt,ut,Ct){let It=o.convert($.format,$.colorSpace),lt=o.convert($.type),ct=C($.internalFormat,It,lt,$.normalized,$.colorSpace),Pt=i.get(P),Zt=i.get($);if(Zt.__renderTarget=P,!Pt.__hasExternalTextures){let F=Math.max(1,P.width>>Ct),ot=Math.max(1,P.height>>Ct);ut===n.TEXTURE_3D||ut===n.TEXTURE_2D_ARRAY?e.texImage3D(ut,Ct,ct,F,ot,P.depth,0,It,lt,null):e.texImage2D(ut,Ct,ct,F,ot,0,It,lt,null)}e.bindFramebuffer(n.FRAMEBUFFER,U),At(P)?c.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,mt,ut,Zt.__webglTexture,0,Oe(P)):(ut===n.TEXTURE_2D||ut>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ut<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,mt,ut,Zt.__webglTexture,Ct),e.bindFramebuffer(n.FRAMEBUFFER,null)}function ae(U,P,$){if(n.bindRenderbuffer(n.RENDERBUFFER,U),P.depthBuffer){let mt=P.depthTexture,ut=mt&&mt.isDepthTexture?mt.type:null,Ct=x(P.stencilBuffer,ut),It=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;At(P)?c.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Oe(P),Ct,P.width,P.height):$?n.renderbufferStorageMultisample(n.RENDERBUFFER,Oe(P),Ct,P.width,P.height):n.renderbufferStorage(n.RENDERBUFFER,Ct,P.width,P.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,It,n.RENDERBUFFER,U)}else{let mt=P.textures;for(let ut=0;ut<mt.length;ut++){let Ct=mt[ut],It=o.convert(Ct.format,Ct.colorSpace),lt=o.convert(Ct.type),ct=C(Ct.internalFormat,It,lt,Ct.normalized,Ct.colorSpace);At(P)?c.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Oe(P),ct,P.width,P.height):$?n.renderbufferStorageMultisample(n.RENDERBUFFER,Oe(P),ct,P.width,P.height):n.renderbufferStorage(n.RENDERBUFFER,ct,P.width,P.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function qt(U,P,$){let mt=P.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,U),!(P.depthTexture&&P.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ut=i.get(P.depthTexture);ut.__renderTarget=P;let Ct=mt?P.depthTexture.image[0]:P.depthTexture.image;(!ut.__webglTexture||Ct.width!==P.width||Ct.height!==P.height)&&(Ct.width=P.width,Ct.height=P.height,P.depthTexture.needsUpdate=!0),mt?Dt(P.depthTexture,0):Tt(P.depthTexture,0);let It=ut.__webglTexture,lt=Oe(P),ct=mt?n.TEXTURE_CUBE_MAP_POSITIVE_X+$:n.TEXTURE_2D,Pt=P.depthTexture.format===Wi?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(P.depthTexture.format===Fi)At(P)?c.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Pt,ct,It,0,lt):n.framebufferTexture2D(n.FRAMEBUFFER,Pt,ct,It,0);else if(P.depthTexture.format===Wi)At(P)?c.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Pt,ct,It,0,lt):n.framebufferTexture2D(n.FRAMEBUFFER,Pt,ct,It,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function me(U){let P=i.get(U),$=U.isWebGLCubeRenderTarget===!0;if(P.__boundDepthTexture!==U.depthTexture){let mt=U.depthTexture;if(P.__depthDisposeCallback&&P.__depthDisposeCallback(),mt){let ut=()=>{delete P.__boundDepthTexture,delete P.__depthDisposeCallback,mt.removeEventListener("dispose",ut)};mt.addEventListener("dispose",ut),P.__depthDisposeCallback=ut}P.__boundDepthTexture=mt}if(U.depthTexture&&!P.__autoAllocateDepthBuffer)if($)for(let mt=0;mt<6;mt++)qt(P.__webglFramebuffer[mt],U,mt);else U.texture.mipmaps.length>0?qt(P.__webglFramebuffer[0],U,0):qt(P.__webglFramebuffer,U,0);else if($){P.__webglDepthbuffer=[];for(let mt=0;mt<6;mt++)if(e.bindFramebuffer(n.FRAMEBUFFER,P.__webglFramebuffer[mt]),P.__webglDepthbuffer[mt]===void 0)P.__webglDepthbuffer[mt]=n.createRenderbuffer(),ae(P.__webglDepthbuffer[mt],U,!1);else{let ut=U.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ct=P.__webglDepthbuffer[mt];n.bindRenderbuffer(n.RENDERBUFFER,Ct),n.framebufferRenderbuffer(n.FRAMEBUFFER,ut,n.RENDERBUFFER,Ct)}}else if(U.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,P.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,P.__webglFramebuffer),P.__webglDepthbuffer===void 0)P.__webglDepthbuffer=n.createRenderbuffer(),ae(P.__webglDepthbuffer,U,!1);else{let ut=U.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ct=P.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Ct),n.framebufferRenderbuffer(n.FRAMEBUFFER,ut,n.RENDERBUFFER,Ct)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Se(U,P,$){let mt=i.get(U);P!==void 0&&Lt(mt.__webglFramebuffer,U,U.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),$!==void 0&&me(U)}function Re(U){let P=U.texture,$=i.get(U),mt=i.get(P);U.addEventListener("dispose",H),O(U);let ut=U.textures,Ct=U.isWebGLCubeRenderTarget===!0,It=ut.length>1;if(It||(mt.__webglTexture===void 0&&(mt.__webglTexture=n.createTexture()),mt.__version=P.version,l.memory.textures++),Ct){$.__webglFramebuffer=[];for(let lt=0;lt<6;lt++)if(P.mipmaps.length>0){$.__webglFramebuffer[lt]=[];for(let ct=0;ct<P.mipmaps.length;ct++)$.__webglFramebuffer[lt][ct]=n.createFramebuffer()}else $.__webglFramebuffer[lt]=n.createFramebuffer()}else{if(P.mipmaps.length>0){$.__webglFramebuffer=[];for(let lt=0;lt<P.mipmaps.length;lt++)$.__webglFramebuffer[lt]=n.createFramebuffer()}else $.__webglFramebuffer=n.createFramebuffer();if(It)for(let lt=0,ct=ut.length;lt<ct;lt++){let Pt=i.get(ut[lt]);Pt.__webglTexture===void 0&&(Pt.__webglTexture=n.createTexture(),l.memory.textures++)}if(U.samples>0&&At(U)===!1){$.__webglMultisampledFramebuffer=n.createFramebuffer(),$.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,$.__webglMultisampledFramebuffer);for(let lt=0;lt<ut.length;lt++){let ct=ut[lt];$.__webglColorRenderbuffer[lt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,$.__webglColorRenderbuffer[lt]);let Pt=o.convert(ct.format,ct.colorSpace),Zt=o.convert(ct.type),F=C(ct.internalFormat,Pt,Zt,ct.normalized,ct.colorSpace,U.isXRRenderTarget===!0),ot=Oe(U);n.renderbufferStorageMultisample(n.RENDERBUFFER,ot,F,U.width,U.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+lt,n.RENDERBUFFER,$.__webglColorRenderbuffer[lt])}n.bindRenderbuffer(n.RENDERBUFFER,null),U.depthBuffer&&($.__webglDepthRenderbuffer=n.createRenderbuffer(),ae($.__webglDepthRenderbuffer,U,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Ct){e.bindTexture(n.TEXTURE_CUBE_MAP,mt.__webglTexture),pe(n.TEXTURE_CUBE_MAP,P);for(let lt=0;lt<6;lt++)if(P.mipmaps.length>0)for(let ct=0;ct<P.mipmaps.length;ct++)Lt($.__webglFramebuffer[lt][ct],U,P,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,ct);else Lt($.__webglFramebuffer[lt],U,P,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0);E(P)?T(n.TEXTURE_CUBE_MAP):P.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,P.mipmaps.length-1),e.unbindTexture()}else if(It){for(let lt=0,ct=ut.length;lt<ct;lt++){let Pt=ut[lt],Zt=i.get(Pt),F=n.TEXTURE_2D;(U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(F=U.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(F,Zt.__webglTexture),pe(F,Pt),Lt($.__webglFramebuffer,U,Pt,n.COLOR_ATTACHMENT0+lt,F,0),E(Pt)&&T(F)}e.unbindTexture()}else{let lt=n.TEXTURE_2D;if((U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(lt=U.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(lt,mt.__webglTexture),pe(lt,P),P.mipmaps.length>0)for(let ct=0;ct<P.mipmaps.length;ct++)Lt($.__webglFramebuffer[ct],U,P,n.COLOR_ATTACHMENT0,lt,ct);else Lt($.__webglFramebuffer,U,P,n.COLOR_ATTACHMENT0,lt,0);E(P)?T(lt):P.mipmaps.length>0&&n.texParameteri(lt,n.TEXTURE_MAX_LEVEL,P.mipmaps.length-1),e.unbindTexture()}U.depthBuffer&&me(U)}function G(U){let P=U.textures;for(let $=0,mt=P.length;$<mt;$++){let ut=P[$];if(E(ut)&&ut.mipmapsAutoUpdate===!0){let Ct=N(U),It=i.get(ut).__webglTexture;e.bindTexture(Ct,It),T(Ct),e.unbindTexture()}}}let $e=[];function ge(U){if(U.samples>0){if(At(U)===!1){let P=U.textures,$=U.width,mt=U.height,ut=n.COLOR_BUFFER_BIT,Ct=U.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,It=i.get(U),lt=P.length>1;if(lt)for(let Pt=0;Pt<P.length;Pt++)e.bindFramebuffer(n.FRAMEBUFFER,It.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Pt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,It.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Pt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,It.__webglMultisampledFramebuffer),U.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,It.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,It.__webglFramebuffer);for(let Pt=0;Pt<P.length;Pt++){if(U.resolveDepthBuffer&&(U.depthBuffer&&(ut|=n.DEPTH_BUFFER_BIT),U.stencilBuffer&&U.resolveStencilBuffer&&(ut|=n.STENCIL_BUFFER_BIT)),lt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,It.__webglColorRenderbuffer[Pt]);let Zt=i.get(P[Pt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Zt,0)}n.blitFramebuffer(0,0,$,mt,0,0,$,mt,ut,n.NEAREST),u===!0&&($e.length=0,$e.push(n.COLOR_ATTACHMENT0+Pt),U.depthBuffer&&U.storeMultisampledDepthBuffer===!1&&$e.push(Ct),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,$e))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),lt)for(let Pt=0;Pt<P.length;Pt++){e.bindFramebuffer(n.FRAMEBUFFER,It.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Pt,n.RENDERBUFFER,It.__webglColorRenderbuffer[Pt]);let Zt=i.get(P[Pt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,It.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Pt,n.TEXTURE_2D,Zt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,It.__webglMultisampledFramebuffer)}else if(U.depthBuffer&&U.storeMultisampledDepthBuffer===!1&&u){let P=U.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[P])}}}function Oe(U){return Math.min(r.maxSamples,U.samples)}function At(U){let P=i.get(U);return U.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&P.__useRenderToTexture!==!1}function He(U){let P=l.render.frame;f.get(U)!==P&&(f.set(U,P),U.update())}function Qt(U,P){let $=U.colorSpace,mt=U.format,ut=U.type;return U.isCompressedTexture===!0||U.isVideoTexture===!0||$!==Ua&&$!==bs&&(we.getTransfer($)===De?(mt!==Ei||ut!==Xn)&&re("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ne("WebGLTextures: Unsupported texture color space:",$)),P}function se(U){return typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement?(d.width=U.naturalWidth||U.width,d.height=U.naturalHeight||U.height):typeof VideoFrame<"u"&&U instanceof VideoFrame?(d.width=U.displayWidth,d.height=U.displayHeight):(d.width=U.width,d.height=U.height),d}this.allocateTextureUnit=Bt,this.resetTextureUnits=ht,this.getTextureUnits=xt,this.setTextureUnits=bt,this.setTexture2D=Tt,this.setTexture2DArray=zt,this.setTexture3D=$t,this.setTextureCube=Dt,this.rebindTextures=Se,this.setupRenderTarget=Re,this.updateRenderTargetMipmap=G,this.updateMultisampleRenderTarget=ge,this.setupDepthRenderbuffer=me,this.setupFrameBufferTexture=Lt,this.useMultisampledRTT=At,this.dispose=j}function pw(n,t){function e(i,r=bs){let o,l=we.getTransfer(r);if(i===Xn)return n.UNSIGNED_BYTE;if(i===Gh)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Vh)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Ef)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Af)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===wf)return n.BYTE;if(i===Tf)return n.SHORT;if(i===ko)return n.UNSIGNED_SHORT;if(i===kh)return n.INT;if(i===Ti)return n.UNSIGNED_INT;if(i===ni)return n.FLOAT;if(i===cn)return n.HALF_FLOAT;if(i===Cf)return n.ALPHA;if(i===Pf)return n.RGB;if(i===Ei)return n.RGBA;if(i===Fi)return n.DEPTH_COMPONENT;if(i===Wi)return n.DEPTH_STENCIL;if(i===Hh)return n.RED;if(i===Wh)return n.RED_INTEGER;if(i===qs)return n.RG;if(i===Xh)return n.RG_INTEGER;if(i===Zh)return n.RGBA_INTEGER;if(i===yl||i===Ml||i===Sl||i===bl)if(l===De)if(o=t.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(i===yl)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ml)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Sl)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===bl)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=t.get("WEBGL_compressed_texture_s3tc"),o!==null){if(i===yl)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ml)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Sl)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===bl)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===qh||i===Yh||i===Jh||i===$h)if(o=t.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(i===qh)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Yh)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Jh)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===$h)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Kh||i===jh||i===Qh||i===tu||i===eu||i===wl||i===nu)if(o=t.get("WEBGL_compressed_texture_etc"),o!==null){if(i===Kh||i===jh)return l===De?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(i===Qh)return l===De?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC;if(i===tu)return o.COMPRESSED_R11_EAC;if(i===eu)return o.COMPRESSED_SIGNED_R11_EAC;if(i===wl)return o.COMPRESSED_RG11_EAC;if(i===nu)return o.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===iu||i===su||i===ru||i===ou||i===au||i===lu||i===cu||i===hu||i===uu||i===du||i===fu||i===pu||i===mu||i===gu)if(o=t.get("WEBGL_compressed_texture_astc"),o!==null){if(i===iu)return l===De?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===su)return l===De?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===ru)return l===De?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===ou)return l===De?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===au)return l===De?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===lu)return l===De?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===cu)return l===De?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===hu)return l===De?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===uu)return l===De?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===du)return l===De?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===fu)return l===De?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===pu)return l===De?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===mu)return l===De?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===gu)return l===De?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===_u||i===vu||i===xu)if(o=t.get("EXT_texture_compression_bptc"),o!==null){if(i===_u)return l===De?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===vu)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===xu)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===yu||i===Mu||i===Tl||i===Su)if(o=t.get("EXT_texture_compression_rgtc"),o!==null){if(i===yu)return o.COMPRESSED_RED_RGTC1_EXT;if(i===Mu)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Tl)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Su)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Dr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var mw=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,gw=`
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

}`,jf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new Ya(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Ye({vertexShader:mw,fragmentShader:gw,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ne(new In(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Qf=class extends Bi{constructor(t,e){super();let i=this,r=null,o=1,l=null,c="local-floor",u=1,d=null,f=null,g=null,m=null,_=null,M=null,w=typeof XRWebGLBinding<"u",v=new jf,y={},b=e.getContextAttributes(),E=null,T=null,N=[],C=[],x=new ft,A=null,O=null,D=new Pn;D.viewport=new Be;let W=new Pn;W.viewport=new Be;let H=[D,W],V=new Bh,Z=null,j=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(et){let Tt=N[et];return Tt===void 0&&(Tt=new To,N[et]=Tt),Tt.getTargetRaySpace()},this.getControllerGrip=function(et){let Tt=N[et];return Tt===void 0&&(Tt=new To,N[et]=Tt),Tt.getGripSpace()},this.getHand=function(et){let Tt=N[et];return Tt===void 0&&(Tt=new To,N[et]=Tt),Tt.getHandSpace()};function Y(et){let Tt=C.indexOf(et.inputSource);if(Tt===-1)return;let zt=N[Tt];zt!==void 0&&(zt.update(et.inputSource,et.frame,d||l),zt.dispatchEvent({type:et.type,data:et.inputSource}))}function K(){r.removeEventListener("select",Y),r.removeEventListener("selectstart",Y),r.removeEventListener("selectend",Y),r.removeEventListener("squeeze",Y),r.removeEventListener("squeezestart",Y),r.removeEventListener("squeezeend",Y),r.removeEventListener("end",K),r.removeEventListener("inputsourceschange",J);for(let et=0;et<N.length;et++){let Tt=C[et];Tt!==null&&(C[et]=null,N[et].disconnect(Tt))}Z=null,j=null,v.reset();for(let et in y)delete y[et];if(t.setRenderTarget(E),_=null,m=null,g=null,r=null,T=null,Bt.stop(),i.isPresenting=!1,t.setPixelRatio(A),t.setSize(x.width,x.height,!1),O!==null){let et=O.camera;et.fov=O.fov,et.zoom=O.zoom,et.updateProjectionMatrix(),O=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(et){o=et,i.isPresenting===!0&&re("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(et){c=et,i.isPresenting===!0&&re("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return d||l},this.setReferenceSpace=function(et){d=et},this.getBaseLayer=function(){return m!==null?m:_},this.getBinding=function(){return g===null&&w&&(g=new XRWebGLBinding(r,e)),g},this.getFrame=function(){return M},this.getSession=function(){return r},this.setSession=async function(et){if(r=et,r!==null){if(E=t.getRenderTarget(),r.addEventListener("select",Y),r.addEventListener("selectstart",Y),r.addEventListener("selectend",Y),r.addEventListener("squeeze",Y),r.addEventListener("squeezestart",Y),r.addEventListener("squeezeend",Y),r.addEventListener("end",K),r.addEventListener("inputsourceschange",J),b.xrCompatible!==!0&&await e.makeXRCompatible(),A=t.getPixelRatio(),t.getSize(x),w&&"createProjectionLayer"in XRWebGLBinding.prototype){let zt=null,$t=null,Dt=null;b.depth&&(Dt=b.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,zt=b.stencil?Wi:Fi,$t=b.stencil?Dr:Ti);let Jt={colorFormat:e.RGBA8,depthFormat:Dt,scaleFactor:o};g=this.getBinding(),m=g.createProjectionLayer(Jt),r.updateRenderState({layers:[m]}),t.setPixelRatio(1),t.setSize(m.textureWidth,m.textureHeight,!1),T=new en(m.textureWidth,m.textureHeight,{format:Ei,type:Xn,depthTexture:new vs(m.textureWidth,m.textureHeight,$t,void 0,void 0,void 0,void 0,void 0,void 0,zt),stencilBuffer:b.stencil,colorSpace:t.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}else{let zt={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:o};_=new XRWebGLLayer(r,e,zt),r.updateRenderState({baseLayer:_}),t.setPixelRatio(1),t.setSize(_.framebufferWidth,_.framebufferHeight,!1),T=new en(_.framebufferWidth,_.framebufferHeight,{format:Ei,type:Xn,colorSpace:t.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:_.ignoreDepthValues===!1,resolveStencilBuffer:_.ignoreDepthValues===!1,storeMultisampledDepthBuffer:_.ignoreDepthValues===!1,storeMultisampledStencilBuffer:_.ignoreDepthValues===!1})}T.isXRRenderTarget=!0,this.setFoveation(u),d=null,l=await r.requestReferenceSpace(c),Bt.setContext(r),Bt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function J(et){for(let Tt=0;Tt<et.removed.length;Tt++){let zt=et.removed[Tt],$t=C.indexOf(zt);$t>=0&&(C[$t]=null,N[$t].disconnect(zt))}for(let Tt=0;Tt<et.added.length;Tt++){let zt=et.added[Tt],$t=C.indexOf(zt);if($t===-1){for(let Jt=0;Jt<N.length;Jt++)if(Jt>=C.length){C.push(zt),$t=Jt;break}else if(C[Jt]===null){C[Jt]=zt,$t=Jt;break}if($t===-1)break}let Dt=N[$t];Dt&&Dt.connect(zt)}}function nt(et,Tt){Tt===null?et.matrixWorld.copy(et.matrix):et.matrixWorld.multiplyMatrices(Tt.matrixWorld,et.matrix),et.matrixWorldInverse.copy(et.matrixWorld).invert()}this.updateCamera=function(et){if(r===null)return;let Tt=et.near,zt=et.far;v.texture!==null&&(v.depthNear>0&&(Tt=v.depthNear),v.depthFar>0&&(zt=v.depthFar)),V.near=W.near=D.near=Tt,V.far=W.far=D.far=zt,(Z!==V.near||j!==V.far)&&(r.updateRenderState({depthNear:V.near,depthFar:V.far}),Z=V.near,j=V.far),V.layers.mask=et.layers.mask|6,D.layers.mask=V.layers.mask&-5,W.layers.mask=V.layers.mask&-3;let $t=et.parent,Dt=V.cameras;nt(V,$t);for(let Jt=0;Jt<Dt.length;Jt++)nt(Dt[Jt],$t);V.projectionMatrix.copy(D.projectionMatrix),V.projectionMatrixInverse.copy(D.projectionMatrixInverse),O===null&&et.isPerspectiveCamera&&(O={camera:et,fov:et.fov,zoom:et.zoom}),ht(et,V,$t)};function ht(et,Tt,zt){zt===null?et.matrix.copy(Tt.matrixWorld):(et.matrix.copy(zt.matrixWorld),et.matrix.invert(),et.matrix.multiply(Tt.matrixWorld)),et.matrix.decompose(et.position,et.quaternion,et.scale),et.updateMatrixWorld(!0),et.projectionMatrix.copy(Tt.projectionMatrix),et.projectionMatrixInverse.copy(Tt.projectionMatrixInverse),et.isPerspectiveCamera&&(et.fov=So*2*Math.atan(1/et.projectionMatrix.elements[5]),et.zoom=1)}this.getCamera=function(){return V},this.getFoveation=function(){if(!(m===null&&_===null))return u},this.setFoveation=function(et){u=et,m!==null&&(m.fixedFoveation=et),_!==null&&_.fixedFoveation!==void 0&&(_.fixedFoveation=et)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(V)},this.getCameraTexture=function(et){return y[et]};let xt=null;function bt(et,Tt){if(f=Tt.getViewerPose(d||l),M=Tt,f!==null){let zt=f.views;_!==null&&(t.setRenderTargetFramebuffer(T,_.framebuffer),t.setRenderTarget(T));let $t=!1;zt.length!==V.cameras.length&&(V.cameras.length=0,$t=!0);for(let Kt=0;Kt<zt.length;Kt++){let pe=zt[Kt],Te=null;if(_!==null)Te=_.getViewport(pe);else{let Et=g.getViewSubImage(m,pe);Te=Et.viewport,Kt===0&&(t.setRenderTargetTextures(T,Et.colorTexture,Et.depthStencilTexture),t.setRenderTarget(T))}let dt=H[Kt];dt===void 0&&(dt=new Pn,dt.layers.enable(Kt),dt.viewport=new Be,H[Kt]=dt),dt.matrix.fromArray(pe.transform.matrix),dt.matrix.decompose(dt.position,dt.quaternion,dt.scale),dt.projectionMatrix.fromArray(pe.projectionMatrix),dt.projectionMatrixInverse.copy(dt.projectionMatrix).invert(),dt.viewport.set(Te.x,Te.y,Te.width,Te.height),Kt===0&&(V.matrix.copy(dt.matrix),V.matrix.decompose(V.position,V.quaternion,V.scale)),$t===!0&&V.cameras.push(dt)}let Dt=r.enabledFeatures;if(Dt&&Dt.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&w){g=i.getBinding();let Kt=g.getDepthInformation(zt[0]);Kt&&Kt.isValid&&Kt.texture&&v.init(Kt,r.renderState)}if(Dt&&Dt.includes("camera-access")&&w){t.state.unbindTexture(),g=i.getBinding();for(let Kt=0;Kt<zt.length;Kt++){let pe=zt[Kt].camera;if(pe){let Te=y[pe];Te||(Te=new Ya,y[pe]=Te);let dt=g.getCameraImage(pe);Te.sourceTexture=dt}}}}for(let zt=0;zt<N.length;zt++){let $t=C[zt],Dt=N[zt];$t!==null&&Dt!==void 0&&Dt.update($t,Tt,d||l)}xt&&xt(et,Tt),Tt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Tt}),M=null}let Bt=new C_;Bt.setAnimationLoop(bt),this.setAnimationLoop=function(et){xt=et},this.dispose=function(){}}},_w=new Ae,B_=new ce;B_.set(-1,0,0,0,1,0,0,0,1);function vw(n,t){function e(v,y){v.matrixAutoUpdate===!0&&v.updateMatrix(),y.value.copy(v.matrix)}function i(v,y){y.color.getRGB(v.fogColor.value,zf(n)),y.isFog?(v.fogNear.value=y.near,v.fogFar.value=y.far):y.isFogExp2&&(v.fogDensity.value=y.density)}function r(v,y,b,E,T){y.isNodeMaterial?y.uniformsNeedUpdate=!1:y.isMeshBasicMaterial?o(v,y):y.isMeshLambertMaterial?(o(v,y),y.envMap&&(v.envMapIntensity.value=y.envMapIntensity)):y.isMeshToonMaterial?(o(v,y),g(v,y)):y.isMeshPhongMaterial?(o(v,y),f(v,y),y.envMap&&(v.envMapIntensity.value=y.envMapIntensity)):y.isMeshStandardMaterial?(o(v,y),m(v,y),y.isMeshPhysicalMaterial&&_(v,y,T)):y.isMeshMatcapMaterial?(o(v,y),M(v,y)):y.isMeshDepthMaterial?o(v,y):y.isMeshDistanceMaterial?(o(v,y),w(v,y)):y.isMeshNormalMaterial?o(v,y):y.isLineBasicMaterial?(l(v,y),y.isLineDashedMaterial&&c(v,y)):y.isPointsMaterial?u(v,y,b,E):y.isSpriteMaterial?d(v,y):y.isShadowMaterial?(v.color.value.copy(y.color),v.opacity.value=y.opacity):y.isShaderMaterial&&(y.uniformsNeedUpdate=!1)}function o(v,y){v.opacity.value=y.opacity,y.color&&v.diffuse.value.copy(y.color),y.emissive&&v.emissive.value.copy(y.emissive).multiplyScalar(y.emissiveIntensity),y.map&&(v.map.value=y.map,e(y.map,v.mapTransform)),y.alphaMap&&(v.alphaMap.value=y.alphaMap,e(y.alphaMap,v.alphaMapTransform)),y.bumpMap&&(v.bumpMap.value=y.bumpMap,e(y.bumpMap,v.bumpMapTransform),v.bumpScale.value=y.bumpScale,y.side===Mn&&(v.bumpScale.value*=-1)),y.normalMap&&(v.normalMap.value=y.normalMap,e(y.normalMap,v.normalMapTransform),v.normalScale.value.copy(y.normalScale),y.side===Mn&&v.normalScale.value.negate()),y.displacementMap&&(v.displacementMap.value=y.displacementMap,e(y.displacementMap,v.displacementMapTransform),v.displacementScale.value=y.displacementScale,v.displacementBias.value=y.displacementBias),y.emissiveMap&&(v.emissiveMap.value=y.emissiveMap,e(y.emissiveMap,v.emissiveMapTransform)),y.specularMap&&(v.specularMap.value=y.specularMap,e(y.specularMap,v.specularMapTransform)),y.alphaTest>0&&(v.alphaTest.value=y.alphaTest);let b=t.get(y),E=b.envMap,T=b.envMapRotation;E&&(v.envMap.value=E,v.envMapRotation.value.setFromMatrix4(_w.makeRotationFromEuler(T)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&v.envMapRotation.value.premultiply(B_),v.reflectivity.value=y.reflectivity,v.ior.value=y.ior,v.refractionRatio.value=y.refractionRatio),y.lightMap&&(v.lightMap.value=y.lightMap,v.lightMapIntensity.value=y.lightMapIntensity,e(y.lightMap,v.lightMapTransform)),y.aoMap&&(v.aoMap.value=y.aoMap,v.aoMapIntensity.value=y.aoMapIntensity,e(y.aoMap,v.aoMapTransform))}function l(v,y){v.diffuse.value.copy(y.color),v.opacity.value=y.opacity,y.map&&(v.map.value=y.map,e(y.map,v.mapTransform))}function c(v,y){v.dashSize.value=y.dashSize,v.totalSize.value=y.dashSize+y.gapSize,v.scale.value=y.scale}function u(v,y,b,E){v.diffuse.value.copy(y.color),v.opacity.value=y.opacity,v.size.value=y.size*b,v.scale.value=E*.5,y.map&&(v.map.value=y.map,e(y.map,v.uvTransform)),y.alphaMap&&(v.alphaMap.value=y.alphaMap,e(y.alphaMap,v.alphaMapTransform)),y.alphaTest>0&&(v.alphaTest.value=y.alphaTest)}function d(v,y){v.diffuse.value.copy(y.color),v.opacity.value=y.opacity,v.rotation.value=y.rotation,y.map&&(v.map.value=y.map,e(y.map,v.mapTransform)),y.alphaMap&&(v.alphaMap.value=y.alphaMap,e(y.alphaMap,v.alphaMapTransform)),y.alphaTest>0&&(v.alphaTest.value=y.alphaTest)}function f(v,y){v.specular.value.copy(y.specular),v.shininess.value=Math.max(y.shininess,1e-4)}function g(v,y){y.gradientMap&&(v.gradientMap.value=y.gradientMap)}function m(v,y){v.metalness.value=y.metalness,y.metalnessMap&&(v.metalnessMap.value=y.metalnessMap,e(y.metalnessMap,v.metalnessMapTransform)),v.roughness.value=y.roughness,y.roughnessMap&&(v.roughnessMap.value=y.roughnessMap,e(y.roughnessMap,v.roughnessMapTransform)),y.envMap&&(v.envMapIntensity.value=y.envMapIntensity)}function _(v,y,b){v.ior.value=y.ior,y.diffuseRoughness>0&&(v.diffuseRoughness.value=y.diffuseRoughness,y.diffuseRoughnessMap&&(v.diffuseRoughnessMap.value=y.diffuseRoughnessMap,e(y.diffuseRoughnessMap,v.diffuseRoughnessMapTransform))),y.sheen>0&&(v.sheenColor.value.copy(y.sheenColor).multiplyScalar(y.sheen),v.sheenRoughness.value=y.sheenRoughness,y.sheenColorMap&&(v.sheenColorMap.value=y.sheenColorMap,e(y.sheenColorMap,v.sheenColorMapTransform)),y.sheenRoughnessMap&&(v.sheenRoughnessMap.value=y.sheenRoughnessMap,e(y.sheenRoughnessMap,v.sheenRoughnessMapTransform))),y.clearcoat>0&&(v.clearcoat.value=y.clearcoat,v.clearcoatRoughness.value=y.clearcoatRoughness,y.clearcoatMap&&(v.clearcoatMap.value=y.clearcoatMap,e(y.clearcoatMap,v.clearcoatMapTransform)),y.clearcoatRoughnessMap&&(v.clearcoatRoughnessMap.value=y.clearcoatRoughnessMap,e(y.clearcoatRoughnessMap,v.clearcoatRoughnessMapTransform)),y.clearcoatNormalMap&&(v.clearcoatNormalMap.value=y.clearcoatNormalMap,e(y.clearcoatNormalMap,v.clearcoatNormalMapTransform),v.clearcoatNormalScale.value.copy(y.clearcoatNormalScale),y.side===Mn&&v.clearcoatNormalScale.value.negate())),y.dispersion>0&&(v.dispersion.value=y.dispersion),y.retroreflectivity>0&&(v.retroreflectivity.value=y.retroreflectivity),y.iridescence>0&&(v.iridescence.value=y.iridescence,v.iridescenceIOR.value=y.iridescenceIOR,v.iridescenceThicknessMinimum.value=y.iridescenceThicknessMinimum,v.iridescenceThicknessMaximum.value=y.iridescenceThicknessMaximum,y.iridescenceMap&&(v.iridescenceMap.value=y.iridescenceMap,e(y.iridescenceMap,v.iridescenceMapTransform)),y.iridescenceThicknessMap&&(v.iridescenceThicknessMap.value=y.iridescenceThicknessMap,e(y.iridescenceThicknessMap,v.iridescenceThicknessMapTransform))),y.transmission>0&&(v.transmission.value=y.transmission,v.transmissionSamplerMap.value=b.texture,v.transmissionSamplerSize.value.set(b.width,b.height),y.transmissionMap&&(v.transmissionMap.value=y.transmissionMap,e(y.transmissionMap,v.transmissionMapTransform)),v.thickness.value=y.thickness,y.thicknessMap&&(v.thicknessMap.value=y.thicknessMap,e(y.thicknessMap,v.thicknessMapTransform)),v.attenuationDistance.value=y.attenuationDistance,v.attenuationColor.value.copy(y.attenuationColor)),y.anisotropy>0&&(v.anisotropyVector.value.set(y.anisotropy*Math.cos(y.anisotropyRotation),y.anisotropy*Math.sin(y.anisotropyRotation)),y.anisotropyMap&&(v.anisotropyMap.value=y.anisotropyMap,e(y.anisotropyMap,v.anisotropyMapTransform))),v.specularIntensity.value=y.specularIntensity,v.specularColor.value.copy(y.specularColor),y.specularColorMap&&(v.specularColorMap.value=y.specularColorMap,e(y.specularColorMap,v.specularColorMapTransform)),y.specularIntensityMap&&(v.specularIntensityMap.value=y.specularIntensityMap,e(y.specularIntensityMap,v.specularIntensityMapTransform))}function M(v,y){y.matcap&&(v.matcap.value=y.matcap)}function w(v,y){let b=t.get(y).light;v.referencePosition.value.setFromMatrixPosition(b.matrixWorld),v.nearDistance.value=b.shadow.camera.near,v.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function xw(n,t,e,i){let r={},o={};function l(b,E){let T=E.program;i.uniformBlockBinding(b,T,r[b.id])}function c(b,E){let T=r[b.id];T===void 0&&(M(b),T=u(b),r[b.id]=T,b.addEventListener("dispose",v));let N=E.program;i.updateUBOMapping(b,N);let C=t.render.frame;o[b.id]!==C&&(d(b),o[b.id]=C)}function u(b){let E=n.createBuffer(),T=b.__size,N=b.usage;return n.bindBuffer(n.UNIFORM_BUFFER,E),n.bufferData(n.UNIFORM_BUFFER,T,N),n.bindBuffer(n.UNIFORM_BUFFER,null),E}function d(b){let E=r[b.id],T=b.uniforms,N=b.__cache;n.bindBuffer(n.UNIFORM_BUFFER,E);for(let C=0,x=T.length;C<x;C++){let A=T[C];if(Array.isArray(A))for(let O=0,D=A.length;O<D;O++)f(A[O],C,O,N);else f(A,C,0,N)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(b,E,T,N){if(m(b,E,T,N)===!0){let C=b.__offset,x=b.value;if(Array.isArray(x)){let A=0;for(let O=0;O<x.length;O++){let D=x[O],W=w(D,!0);g(D,b.__data,A),A+=W.storage/Float32Array.BYTES_PER_ELEMENT}}else g(x,b.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,C,b.__data)}}function g(b,E,T){typeof b=="number"||typeof b=="boolean"?E[T]=b:b.isMatrix3?(E[T]=b.elements[0],E[T+1]=b.elements[1],E[T+2]=b.elements[2],E[T+3]=0,E[T+4]=b.elements[3],E[T+5]=b.elements[4],E[T+6]=b.elements[5],E[T+7]=0,E[T+8]=b.elements[6],E[T+9]=b.elements[7],E[T+10]=b.elements[8],E[T+11]=0):ArrayBuffer.isView(b)?E.set(b.subarray(0,E.length-T),T):b.toArray(E,T)}function m(b,E,T,N){let C=b.value,x=E+"_"+T;if(Array.isArray(C)){N[x]===void 0&&(N[x]=[]);let A=N[x],O=!1;for(let D=0;D<C.length;D++)_(C[D],A,D)===!0&&(O=!0);return O}return _(C,N,x)}function _(b,E,T){if(E[T]===void 0)return typeof b=="number"||typeof b=="boolean"?E[T]=b:ArrayBuffer.isView(b)?E[T]=b.slice():E[T]=b.clone(),!0;{let N=E[T];if(typeof b=="number"||typeof b=="boolean"){if(N!==b)return E[T]=b,!0}else{if(ArrayBuffer.isView(b))return!0;if(N.equals(b)===!1)return N.copy(b),!0}}return!1}function M(b){let E=b.uniforms,T=0,N=16;for(let x=0,A=E.length;x<A;x++){let O=Array.isArray(E[x])?E[x]:[E[x]];for(let D=0,W=O.length;D<W;D++){let H=O[D],V=Array.isArray(H.value)?H.value:[H.value],Z=Array.isArray(E[x])||Array.isArray(H.value),j=T;for(let K=0,J=V.length;K<J;K++){let nt=V[K],ht=w(nt,Z),xt=T%N,bt=xt%ht.boundary,Bt=xt+bt;T+=bt,Bt!==0&&N-Bt<ht.storage&&(T+=N-Bt),K===0&&(j=T),T+=ht.storage}let Y=H.type==="int"?Int32Array:H.type==="uint"?Uint32Array:Float32Array;H.__data=new Y((T-j)/Float32Array.BYTES_PER_ELEMENT),H.__offset=j}}let C=T%N;return C>0&&(T+=N-C),b.__size=T,b.__cache={},this}function w(b,E){let T={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(T.boundary=4,T.storage=4):b.isVector2?(T.boundary=8,T.storage=8):b.isVector3||b.isColor?(T.boundary=16,T.storage=12):b.isVector4?(T.boundary=16,T.storage=16):b.isMatrix3?(T.boundary=16,T.storage=48):b.isMatrix4?(T.boundary=16,T.storage=64):b.isTexture?re("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(b)?(T.boundary=16,T.storage=b.byteLength):re("WebGLRenderer: Unsupported uniform value type.",b),E===!0&&(T.boundary=16,T.storage=Math.ceil(T.storage/16)*16),T}function v(b){let E=b.target;E.removeEventListener("dispose",v),n.deleteBuffer(r[E.id]),delete r[E.id],delete o[E.id]}function y(){for(let b in r)n.deleteBuffer(r[b]);r={},o={}}return{bind:l,update:c,dispose:y}}var yw=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Xi=null;function Mw(){return Xi===null&&(Xi=new Ha(yw,16,16,qs,cn),Xi.name="DFG_LUT",Xi.minFilter=Fn,Xi.magFilter=Fn,Xi.wrapS=Di,Xi.wrapT=Di,Xi.generateMipmaps=!1,Xi.needsUpdate=!0),Xi}var Pu=class{constructor(t={}){let{canvas:e=Jg(),context:i=null,depth:r=!0,stencil:o=!1,alpha:l=!1,antialias:c=!1,premultipliedAlpha:u=!0,preserveDrawingBuffer:d=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:g=!1,reversedDepthBuffer:m=!1,outputBufferType:_=Xn}=t;this.isWebGLRenderer=!0;let M;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");M=i.getContextAttributes().alpha}else M=l;let w=_,v=new Set([Zh,Xh,Wh]),y=new Set([Xn,Ti,ko,Dr,Gh,Vh]),b=new Uint32Array(4),E=new Int32Array(4),T={textures:[],min:[],max:[],resolution:[],intensity:[]},N=null,C=null,x=[],A=[],O=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Hi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let D=this,W=!1,H=null,V=null,Z=null,j=null;this._outputColorSpace=ln;let Y=0,K=0,J=null,nt=-1,ht=null,xt=new Be,bt=new Be,Bt=null,et=new jt(0),Tt=0,zt=e.width,$t=e.height,Dt=1,Jt=null,Ue=null,Kt=new Be(0,0,zt,$t),pe=new Be(0,0,zt,$t),Te=!1,dt=new ks,Et=new vh,Mt=!1,Xt=!1,Lt=new Ae,ae=new z,qt=new Be,me={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Se=!1;function Re(){return J===null?Dt:1}let G=i;function $e(R,k){return e.getContext(R,k)}let ge,Oe,At,He,Qt,se,U,P,$,mt,ut,Ct,It,lt,ct,Pt,Zt,F,ot,gt,St,Nt,Ut;try{let R={alpha:!0,depth:r,stencil:o,antialias:c,premultipliedAlpha:u,preserveDrawingBuffer:d,powerPreference:f,failIfMajorPerformanceCaveat:g};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",he,!1),e.addEventListener("webglcontextrestored",Gt,!1),e.addEventListener("webglcontextcreationerror",at,!1),G===null){let k="webgl2";if(G=$e(k,R),G===null)throw $e(k)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ie()}catch(R){throw e.removeEventListener("webglcontextlost",he,!1),e.removeEventListener("webglcontextrestored",Gt,!1),e.removeEventListener("webglcontextcreationerror",at,!1),ne("WebGLRenderer: "+R.message),R}function ie(){ge=new LS(G),ge.init(),St=new pw(G,ge),Oe=new MS(G,ge,t,St),At=new dw(G,ge),Oe.reversedDepthBuffer&&m&&At.buffers.depth.setReversed(!0),V=G.createFramebuffer(),Z=G.createFramebuffer(),j=G.createFramebuffer(),He=new US(G),Qt=new jb,se=new fw(G,ge,At,Qt,Oe,St,He),U=new IS(D),P=new Dy(G),Nt=new xS(G,P),$=new NS(G,P,He,Nt),mt=new FS(G,$,P,Nt,He),F=new OS(G,Oe,se),ct=new SS(Qt),ut=new Kb(D,U,ge,Oe,Nt,ct),Ct=new vw(D,Qt),It=new tw,lt=new ow(ge),Zt=new vS(D,U,At,mt,M,u),Pt=new uw(D,mt,Oe),Ut=new xw(G,He,Oe,At),ot=new yS(G,ge,He),gt=new DS(G,ge,He),He.programs=ut.programs,D.capabilities=Oe,D.extensions=ge,D.properties=Qt,D.renderLists=It,D.shadowMap=Pt,D.state=At,D.info=He}w!==Xn&&(O=new zS(w,e.width,e.height,c,r,o));let _t=new Qf(D,G);this.xr=_t,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){let R=ge.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=ge.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return Dt},this.setPixelRatio=function(R){R===void 0||R===Dt||(Dt=R,this.setSize(zt,$t,!1))},this.getSize=function(R){return R.set(zt,$t)},this.setSize=function(R,k,q=!0){if(_t.isPresenting){re("WebGLRenderer: Can't change size while VR device is presenting.");return}zt=R,$t=k,e.width=Math.floor(R*Dt),e.height=Math.floor(k*Dt),q===!0&&(e.style.width=R+"px",e.style.height=k+"px"),O!==null&&O.setSize(e.width,e.height),this.setViewport(0,0,R,k)},this.getDrawingBufferSize=function(R){return R.set(zt*Dt,$t*Dt).floor()},this.setDrawingBufferSize=function(R,k,q){zt=R,$t=k,Dt=q,e.width=Math.floor(R*q),e.height=Math.floor(k*q),O!==null&&O.setSize(e.width,e.height),this.setViewport(0,0,R,k)},this.setEffects=function(R){if(w===Xn){ne("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let k=0;k<R.length;k++)if(R[k].isOutputPass===!0){re("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}O.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(xt)},this.getViewport=function(R){return R.copy(Kt)},this.setViewport=function(R,k,q,X){R.isVector4?Kt.set(R.x,R.y,R.z,R.w):Kt.set(R,k,q,X),At.viewport(xt.copy(Kt).multiplyScalar(Re()).round())},this.getScissor=function(R){return R.copy(pe)},this.setScissor=function(R,k,q,X){R.isVector4?pe.set(R.x,R.y,R.z,R.w):pe.set(R,k,q,X),At.scissor(bt.copy(pe).multiplyScalar(Re()).round())},this.getScissorTest=function(){return Te},this.setScissorTest=function(R){At.setScissorTest(Te=R)},this.setOpaqueSort=function(R){Jt=R},this.setTransparentSort=function(R){Ue=R},this.getClearColor=function(R){return R.copy(Zt.getClearColor())},this.setClearColor=function(){Zt.setClearColor(...arguments)},this.getClearAlpha=function(){return Zt.getClearAlpha()},this.setClearAlpha=function(){Zt.setClearAlpha(...arguments)},this.clear=function(R=!0,k=!0,q=!0){let X=0;if(R){let Q=!1;if(J!==null){let wt=J.texture.format;Q=v.has(wt)}if(Q){let wt=J.texture.type,Vt=y.has(wt),Rt=Zt.getClearColor(),pt=Zt.getClearAlpha(),Ot=Rt.r,ee=Rt.g,_e=Rt.b;Vt?(b[0]=Ot,b[1]=ee,b[2]=_e,b[3]=pt,G.clearBufferuiv(G.COLOR,0,b)):(E[0]=Ot,E[1]=ee,E[2]=_e,E[3]=pt,G.clearBufferiv(G.COLOR,0,E))}else X|=G.COLOR_BUFFER_BIT}k&&(X|=G.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),q&&(X|=G.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),X!==0&&G.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(R){R.setRenderer(this),H=R},this.dispose=function(){e.removeEventListener("webglcontextlost",he,!1),e.removeEventListener("webglcontextrestored",Gt,!1),e.removeEventListener("webglcontextcreationerror",at,!1),O!==null&&O.dispose(),Zt.dispose(),It.dispose(),lt.dispose(),se.dispose(),Qt.dispose(),U.dispose(),mt.dispose(),$.dispose(),Nt.dispose(),Ut.dispose(),ut.dispose(),_t.dispose(),_t.removeEventListener("sessionstart",rs),_t.removeEventListener("sessionend",ca),os.stop()};function he(R){R.preventDefault(),Ba("WebGLRenderer: Context Lost."),W=!0}function Gt(){Ba("WebGLRenderer: Context Restored."),W=!1;let R=He.autoReset,k=Pt.enabled,q=Pt.autoUpdate,X=Pt.needsUpdate,Q=Pt.type;ie(),He.autoReset=R,Pt.enabled=k,Pt.autoUpdate=q,Pt.needsUpdate=X,Pt.type=Q}function at(R){ne("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function ue(R){let k=R.target;k.removeEventListener("dispose",ue),Ke(k)}function Ke(R){Gn(R),Qt.remove(R)}function Gn(R){let k=Qt.get(R).programs;k!==void 0&&(k.forEach(function(q){ut.releaseProgram(q)}),(R.isShaderMaterial||R.isNodeMaterial)&&ut.releaseShaderCache(R))}this.renderBufferDirect=function(R,k,q,X,Q,wt){k===null&&(k=me);let Vt=Q.isMesh&&Q.matrixWorld.determinantAffine()<0,Rt=dd(R,k,q,X,Q);At.setMaterial(X,Vt);let pt=q.index,Ot=1;if(X.wireframe===!0){if(pt=$.getWireframeAttribute(q),pt===void 0)return;Ot=2}let ee=q.drawRange,_e=q.attributes.position,kt=ee.start*Ot,ve=(ee.start+ee.count)*Ot;wt!==null&&(kt=Math.max(kt,wt.start*Ot),ve=Math.min(ve,(wt.start+wt.count)*Ot)),pt!==null?(kt=Math.max(kt,0),ve=Math.min(ve,pt.count)):_e!=null&&(kt=Math.max(kt,0),ve=Math.min(ve,_e.count));let ze=ve-kt;if(ze<0||ze===1/0)return;Nt.setup(Q,X,Rt,q,pt);let Ie,le=ot;if(pt!==null&&(Ie=P.get(pt),le=gt,le.setIndex(Ie)),Q.isMesh)X.wireframe===!0?(At.setLineWidth(X.wireframeLinewidth*Re()),le.setMode(G.LINES)):le.setMode(G.TRIANGLES);else if(Q.isLine){let qe=X.linewidth;qe===void 0&&(qe=1),At.setLineWidth(qe*Re()),Q.isLineSegments?le.setMode(G.LINES):Q.isLineLoop?le.setMode(G.LINE_LOOP):le.setMode(G.LINE_STRIP)}else Q.isPoints?le.setMode(G.POINTS):Q.isSprite&&le.setMode(G.TRIANGLES);if(Q.isBatchedMesh)if(ge.get("WEBGL_multi_draw"))le.renderMultiDraw(Q._multiDrawStarts,Q._multiDrawCounts,Q._multiDrawCount);else{let qe=Q._multiDrawStarts,Wt=Q._multiDrawCounts,on=Q._multiDrawCount,Ce=pt?P.get(pt).bytesPerElement:1,Yn=Qt.get(X).currentProgram.getUniforms();for(let un=0;un<on;un++)Yn.setValue(G,"_gl_DrawID",un),le.render(qe[un]/Ce,Wt[un])}else if(Q.isInstancedMesh)le.renderInstances(kt,ze,Q.count);else if(q.isInstancedBufferGeometry){let qe=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,Wt=Math.min(q.instanceCount,qe);le.renderInstances(kt,ze,Wt)}else le.render(kt,ze)};function la(R,k,q,X){H!==null&&R.isNodeMaterial&&H.setObject(X,R),Mt===!0&&ct.setState(R,q,!1),R.transparent===!0&&R.side===Sn&&R.forceSinglePass===!1?(R.side=Mn,R.needsUpdate=!0,dr(R,k,X),R.side=Xs,R.needsUpdate=!0,dr(R,k,X),R.side=Sn):dr(R,k,X)}this.compile=function(R,k,q=null){q===null&&(q=R),H!==null&&H.renderStart(R,k,q),C=lt.get(q),C.init(k),A.push(C),q.traverseVisible(function(Q){Q.isLight&&Q.layers.test(k.layers)&&(C.pushLight(Q),Q.castShadow&&C.pushShadow(Q))}),R!==q&&R.traverseVisible(function(Q){Q.isLight&&Q.layers.test(k.layers)&&(C.pushLight(Q),Q.castShadow&&C.pushShadow(Q))}),C.setupLights(),H!==null&&H.updateLights(C.state.lightsArray),Xt=this.localClippingEnabled,Mt=ct.init(this.clippingPlanes,Xt),Mt===!0&&ct.setGlobalState(this.clippingPlanes,k),H!==null&&Pt.render(C.state.shadowsArray,q,k);let X=new Set;return R.traverse(function(Q){if(!(Q.isMesh||Q.isPoints||Q.isLine||Q.isSprite))return;let wt=Q.material;if(wt)if(Array.isArray(wt))for(let Vt=0;Vt<wt.length;Vt++){let Rt=wt[Vt];la(Rt,q,k,Q),X.add(Rt)}else la(wt,q,k,Q),X.add(wt)}),C=A.pop(),H!==null&&H.renderEnd(),X},this.compileAsync=function(R,k,q=null){let X=this.compile(R,k,q);return new Promise(Q=>{function wt(){if(X.forEach(function(Vt){let pt=Qt.get(Vt).currentProgram;(pt===void 0||pt.isReady())&&X.delete(Vt)}),X.size===0){Q(R);return}setTimeout(wt,10)}ge.get("KHR_parallel_shader_compile")!==null?wt():setTimeout(wt,10)})};let cr=null;function rc(R){cr&&cr(R)}function rs(){os.stop()}function ca(){os.start()}let os=new C_;os.setAnimationLoop(rc),typeof self<"u"&&os.setContext(self),this.setAnimationLoop=function(R){cr=R,_t.setAnimationLoop(R),R===null?os.stop():os.start()},_t.addEventListener("sessionstart",rs),_t.addEventListener("sessionend",ca),this.render=function(R,k){if(k!==void 0&&k.isCamera!==!0){ne("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(W===!0)return;H!==null&&H.renderStart(R,k);let q=_t.enabled===!0&&_t.isPresenting===!0,X=O!==null&&(J===null||q)&&O.begin(D,J);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),_t.enabled===!0&&_t.isPresenting===!0&&(O===null||O.isCompositing()===!1)&&(_t.cameraAutoUpdate===!0&&_t.updateCamera(k),k=_t.getCamera()),R.isScene===!0&&R.onBeforeRender(D,R,k,J),C=lt.get(R,A.length),C.init(k),C.state.textureUnits=se.getTextureUnits(),A.push(C),Lt.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),k.isArrayCamera?Et.setFromArrayCamera(k):dt.setFromProjectionMatrix(Lt,di,k.reversedDepth),Xt=this.localClippingEnabled,Mt=ct.init(this.clippingPlanes,Xt),N=It.get(R,x.length),N.init(),x.push(N),this.info.render.frame++,_t.enabled===!0&&_t.isPresenting===!0){let Vt=D.xr.getDepthSensingMesh();Vt!==null&&ha(Vt,k,-1/0,D.sortObjects)}ha(R,k,0,D.sortObjects),N.finish(),H!==null&&H.updateLights(C.state.lightsArray),D.sortObjects===!0&&N.sort(Jt,Ue),Se=_t.enabled===!1||_t.isPresenting===!1||_t.hasDepthSensing()===!1,Se&&Zt.addToRenderList(N,R),this.info.autoReset===!0&&this.info.reset(),Mt===!0&&ct.beginShadows();let Q=C.state.shadowsArray;if(Pt.render(Q,R,k),Mt===!0&&ct.endShadows(),(X&&O.hasRenderPass())===!1){let Vt=N.opaque,Rt=N.transmissive;if(C.setupLights(),k.isArrayCamera){let pt=k.cameras;if(Rt.length>0)for(let Ot=0,ee=pt.length;Ot<ee;Ot++){let _e=pt[Ot];ac(Vt,Rt,R,_e)}Se&&Zt.render(R);for(let Ot=0,ee=pt.length;Ot<ee;Ot++){let _e=pt[Ot];oc(N,R,_e,_e.viewport)}}else Rt.length>0&&ac(Vt,Rt,R,k),Se&&Zt.render(R),oc(N,R,k)}J!==null&&K===0&&(se.updateMultisampleRenderTarget(J),se.updateRenderTargetMipmap(J)),X&&O.end(D),R.isScene===!0&&R.onAfterRender(D,R,k),Nt.resetDefaultState(),nt=-1,ht=null,A.pop(),A.length>0?(C=A[A.length-1],se.setTextureUnits(C.state.textureUnits),Mt===!0&&ct.setGlobalState(D.clippingPlanes,C.state.camera)):C=null,x.pop(),x.length>0?N=x[x.length-1]:N=null,H!==null&&H.renderEnd()};function ha(R,k,q,X){if(R.visible===!1)return;if(R.layers.test(k.layers)){if(R.isGroup)q=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(k);else if(R.isLight)C.pushLight(R),R.castShadow&&C.pushShadow(R);else if(R.isSprite){let Vt=k.isArrayCamera?Et:dt;if(!R.frustumCulled||R.intersectsFrustum(Vt)){X&&qt.setFromMatrixPosition(R.matrixWorld).applyMatrix4(Lt);let Rt=mt.update(R),pt=R.material;pt.visible&&N.push(R,Rt,pt,q,qt.z,null,k)}}else if(R.isMesh||R.isLine||R.isPoints){let Vt=k.isArrayCamera?Et:dt;if(!R.frustumCulled||R.intersectsFrustum(Vt)){let Rt=mt.update(R),pt=R.material;if(X&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),qt.copy(R.boundingSphere.center)):(Rt.boundingSphere===null&&Rt.computeBoundingSphere(),qt.copy(Rt.boundingSphere.center)),qt.applyMatrix4(R.matrixWorld).applyMatrix4(Lt)),Array.isArray(pt)){let Ot=Rt.groups;for(let ee=0,_e=Ot.length;ee<_e;ee++){let kt=Ot[ee],ve=pt[kt.materialIndex];ve&&ve.visible&&N.push(R,Rt,ve,q,qt.z,kt,k)}}else pt.visible&&N.push(R,Rt,pt,q,qt.z,null,k)}}}let wt=R.children;for(let Vt=0,Rt=wt.length;Vt<Rt;Vt++)ha(wt[Vt],k,q,X)}function oc(R,k,q,X){let{opaque:Q,transmissive:wt,transparent:Vt}=R;C.setupLightsView(q),Mt===!0&&ct.setGlobalState(D.clippingPlanes,q),X&&At.viewport(xt.copy(X)),Q.length>0&&hr(Q,k,q),wt.length>0&&hr(wt,k,q),Vt.length>0&&hr(Vt,k,q),At.buffers.depth.setTest(!0),At.buffers.depth.setMask(!0),At.buffers.color.setMask(!0),At.setPolygonOffset(!1)}function ac(R,k,q,X){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;if(C.state.transmissionRenderTarget[X.id]===void 0){let kt=ge.has("EXT_color_buffer_half_float")||ge.has("EXT_color_buffer_float");C.state.transmissionRenderTarget[X.id]=new en(1,1,{generateMipmaps:!0,type:kt?cn:Xn,minFilter:Nr,samples:Math.max(4,Oe.samples),stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:we.workingColorSpace})}let wt=C.state.transmissionRenderTarget[X.id],Vt=X.viewport||xt;wt.setSize(Vt.z*D.transmissionResolutionScale,Vt.w*D.transmissionResolutionScale);let Rt=D.getRenderTarget(),pt=D.getActiveCubeFace(),Ot=D.getActiveMipmapLevel();D.setRenderTarget(wt),D.getClearColor(et),Tt=D.getClearAlpha(),Tt<1&&D.setClearColor(16777215,.5),D.clear(),Se&&Zt.render(q);let ee=D.toneMapping;D.toneMapping=Hi;let _e=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),C.setupLightsView(X),Mt===!0&&ct.setGlobalState(D.clippingPlanes,X),hr(R,q,X),se.updateMultisampleRenderTarget(wt),se.updateRenderTargetMipmap(wt),ge.has("WEBGL_multisampled_render_to_texture")===!1){let kt=!1;for(let ve=0,ze=k.length;ve<ze;ve++){let Ie=k[ve],{object:le,geometry:qe,material:Wt,group:on}=Ie;if(Wt.side===Sn&&le.layers.test(X.layers)){let Ce=Wt.side;Wt.side=Mn,Wt.needsUpdate=!0,lc(le,q,X,qe,Wt,on),Wt.side=Ce,Wt.needsUpdate=!0,kt=!0}}kt===!0&&(se.updateMultisampleRenderTarget(wt),se.updateRenderTargetMipmap(wt))}D.setRenderTarget(Rt,pt,Ot),D.setClearColor(et,Tt),_e!==void 0&&(X.viewport=_e),D.toneMapping=ee}function hr(R,k,q){let X=k.isScene===!0?k.overrideMaterial:null;for(let Q=0,wt=R.length;Q<wt;Q++){let Vt=R[Q],{object:Rt,geometry:pt,group:Ot}=Vt,ee=Vt.material;ee.allowOverride===!0&&X!==null&&(ee=X),Rt.layers.test(q.layers)&&lc(Rt,k,q,pt,ee,Ot)}}function lc(R,k,q,X,Q,wt){H!==null&&Q.isNodeMaterial&&H.setObject(R,Q),R.onBeforeRender(D,k,q,X,Q,wt),R.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),Q.onBeforeRender(D,k,q,X,R,wt),Q.transparent===!0&&Q.side===Sn&&Q.forceSinglePass===!1?(Q.side=Mn,Q.needsUpdate=!0,D.renderBufferDirect(q,k,X,Q,R,wt),Q.side=Xs,Q.needsUpdate=!0,D.renderBufferDirect(q,k,X,Q,R,wt),Q.side=Sn):D.renderBufferDirect(q,k,X,Q,R,wt),R.onAfterRender(D,k,q,X,Q,wt)}function ur(R){let k=0;for(let q of R)q.texture!==null&&k++;return k}function dr(R,k,q){k.isScene!==!0&&(k=me);let X=Qt.get(R),Q=C.state.lights,wt=C.state.shadowsArray,Vt=Q.state.version,Rt=ut.getParameters(R,Q.state,wt,k,q,C.state.lightProbeGridArray),pt=ut.getProgramCacheKey(Rt),Ot=X.programs;X.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?k.environment:null,X.fog=k.fog;let ee=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;X.envMap=U.get(R.envMap||X.environment,ee),X.envMapRotation=X.environment!==null&&R.envMap===null?k.environmentRotation:R.envMapRotation,Ot===void 0&&(R.addEventListener("dispose",ue),Ot=new Map,X.programs=Ot,X.programVariants=new Map);let _e=Ot.get(pt);if(_e!==void 0){if(X.currentProgram===_e&&X.lightsStateVersion===Vt)return hc(R,Rt),_e}else Rt.uniforms=ut.getUniforms(R),H!==null&&R.isNodeMaterial&&H.build(R,q,Rt),R.onBeforeCompile(Rt,D),_e=ut.acquireProgram(Rt,pt),Ot.set(pt,_e),X.uniforms=Rt.uniforms;let kt=X.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(kt.clippingPlanes=ct.uniform),hc(R,Rt),X.needsLights=fr(R),X.lightsStateVersion=Vt,X.needsLights&&(kt.ambientLightColor.value=Q.state.ambient,kt.sunLights.value=Q.state.sun,kt.sunLightShadows.value=Q.state.sunShadow,kt.directionalLights.value=Q.state.directional,kt.directionalLightShadows.value=Q.state.directionalShadow,kt.spotLights.value=Q.state.spot,kt.spotLightShadows.value=Q.state.spotShadow,kt.rectAreaLights.value=Q.state.rectArea,kt.ltc_1.value=Q.state.rectAreaLTC1,kt.ltc_2.value=Q.state.rectAreaLTC2,kt.pointLights.value=Q.state.point,kt.pointLightShadows.value=Q.state.pointShadow,kt.hemisphereLights.value=Q.state.hemi,kt.sunShadowMatrix.value=Q.state.sunShadowMatrix,kt.sunShadowCascade.value=Q.state.sunShadowCascade,kt.directionalShadowMatrix.value=Q.state.directionalShadowMatrix,kt.spotLightMatrix.value=Q.state.spotLightMatrix,kt.spotLightMap.value=Q.state.spotLightMap,kt.pointShadowMatrix.value=Q.state.pointShadowMatrix),X.numLightProbeGrids=ur(C.state.lightProbeGridArray),X.currentProgram=_e,X.uniformsList=null,_e}function ud(R,k,q,X,Q){let wt=Qt.get(R),Vt=wt.currentProgram.id+","+X+","+Q,Rt=wt.programVariants.get(Vt);return Rt===void 0?(Rt=dr(R,k,q),wt.programVariants.set(Vt,Rt)):(wt.currentProgram=Rt,wt.uniformsList=null,wt.outputColorSpace=X,wt.toneMapping=Q),Rt}function cc(R){if(R.uniformsList===null){let k=R.currentProgram.getUniforms();R.uniformsList=Go.seqWithValue(k.seq,R.uniforms)}return R.uniformsList}function hc(R,k){let q=Qt.get(R);q.outputColorSpace=k.outputColorSpace,q.batching=k.batching,q.batchingColor=k.batchingColor,q.instancing=k.instancing,q.instancingColor=k.instancingColor,q.instancingMorph=k.instancingMorph,q.skinning=k.skinning,q.morphTargets=k.morphTargets,q.morphNormals=k.morphNormals,q.morphColors=k.morphColors,q.morphTargetsCount=k.morphTargetsCount,q.numClippingPlanes=k.numClippingPlanes,q.numIntersection=k.numClipIntersection,q.vertexAlphas=k.vertexAlphas,q.vertexTangents=k.vertexTangents,q.toneMapping=k.toneMapping}function dd(R,k,q,X,Q){k.isScene!==!0&&(k=me),se.resetTextureUnits();let wt=k.fog,Vt=X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial?k.environment:null,Rt=J===null?D.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:we.workingColorSpace,pt=X.isMeshStandardMaterial||X.isMeshLambertMaterial&&!X.envMap||X.isMeshPhongMaterial&&!X.envMap,Ot=U.get(X.envMap||Vt,pt),ee=X.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,_e=!!q.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),kt=!!q.morphAttributes.position,ve=!!q.morphAttributes.normal,ze=!!q.morphAttributes.color,Ie=Hi;X.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(Ie=D.toneMapping);let le=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,qe=le!==void 0?le.length:0,Wt=Qt.get(X),on=C.state.lights;if(Mt===!0&&(Xt===!0||R!==ht)){let Fe=R===ht&&X.id===nt;ct.setState(X,R,Fe)}let Ce=!1,Yn=!1;X.version===Wt.__version?Wt.needsLights&&Wt.lightsStateVersion!==on.state.version||Q.isBatchedMesh&&Wt.batching===!1||!Q.isBatchedMesh&&Wt.batching===!0||Q.isBatchedMesh&&Wt.batchingColor===!0&&Q._colorsTexture===null||Q.isBatchedMesh&&Wt.batchingColor===!1&&Q._colorsTexture!==null||Q.isInstancedMesh&&Wt.instancing===!1||!Q.isInstancedMesh&&Wt.instancing===!0||Q.isSkinnedMesh&&Wt.skinning===!1||!Q.isSkinnedMesh&&Wt.skinning===!0||Q.isInstancedMesh&&Wt.instancingColor===!0&&Q.instanceColor===null||Q.isInstancedMesh&&Wt.instancingColor===!1&&Q.instanceColor!==null||Q.isInstancedMesh&&Wt.instancingMorph===!0&&Q.morphTexture===null||Q.isInstancedMesh&&Wt.instancingMorph===!1&&Q.morphTexture!==null||Wt.envMap!==Ot||X.fog===!0&&Wt.fog!==wt||Wt.numClippingPlanes!==void 0&&(Wt.numClippingPlanes!==ct.numPlanes||Wt.numIntersection!==ct.numIntersection)||Wt.vertexAlphas!==ee||Wt.vertexTangents!==_e||Wt.morphTargets!==kt||Wt.morphNormals!==ve||Wt.morphColors!==ze||Wt.morphTargetsCount!==qe||Wt.numLightProbeGrids!==ur(C.state.lightProbeGridArray)?Ce=!0:(Wt.outputColorSpace!==Rt||Wt.toneMapping!==Ie)&&(Yn=!0):(Ce=!0,Wt.__version=X.version);let un=Wt.currentProgram;(Ce===!0||Yn===!0)&&(un=Yn===!0?ud(X,k,Q,Rt,Ie):dr(X,k,Q),H&&X.isNodeMaterial&&H.onUpdateProgram(X,un,Wt));let Ns=!1,Jn=!1,mi=!1,Ee=un.getUniforms(),je=Wt.uniforms;if(At.useProgram(un.program)&&(Ns=!0,Jn=!0,mi=!0),X.id!==nt&&(nt=X.id,Jn=!0),Ns||ht!==R){At.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),Ee.setValue(G,"projectionMatrix",R.projectionMatrix),Ee.setValue(G,"viewMatrix",R.matrixWorldInverse);let an=Ee.map.cameraPosition;an!==void 0&&an.setValue(G,ae.setFromMatrixPosition(R.matrixWorld)),Oe.logarithmicDepthBuffer&&Ee.setValue(G,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&Ee.setValue(G,"isOrthographic",R.isOrthographicCamera===!0),ht!==R&&(ht=R,Jn=!0,mi=!0)}if(Wt.needsLights&&(on.state.sunShadowMap.length>0&&Ee.setValue(G,"sunShadowMap",on.state.sunShadowMap,se),on.state.directionalShadowMap.length>0&&Ee.setValue(G,"directionalShadowMap",on.state.directionalShadowMap,se),on.state.spotShadowMap.length>0&&Ee.setValue(G,"spotShadowMap",on.state.spotShadowMap,se),on.state.pointShadowMap.length>0&&Ee.setValue(G,"pointShadowMap",on.state.pointShadowMap,se)),Q.isSkinnedMesh){Ee.setOptional(G,Q,"bindMatrix"),Ee.setOptional(G,Q,"bindMatrixInverse");let Fe=Q.skeleton;Fe&&(Fe.boneTexture===null&&Fe.computeBoneTexture(),Ee.setValue(G,"boneTexture",Fe.boneTexture,se))}Q.isBatchedMesh&&(Ee.setOptional(G,Q,"batchingTexture"),Ee.setValue(G,"batchingTexture",Q._matricesTexture,se),Ee.setOptional(G,Q,"batchingIdTexture"),Ee.setValue(G,"batchingIdTexture",Q._indirectTexture,se),Ee.setOptional(G,Q,"batchingColorTexture"),Q._colorsTexture!==null&&Ee.setValue(G,"batchingColorTexture",Q._colorsTexture,se));let Vn=q.morphAttributes;if((Vn.position!==void 0||Vn.normal!==void 0||Vn.color!==void 0)&&F.update(Q,q,un),(Jn||Wt.receiveShadow!==Q.receiveShadow)&&(Wt.receiveShadow=Q.receiveShadow,Ee.setValue(G,"receiveShadow",Q.receiveShadow)),(X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial)&&X.envMap===null&&k.environment!==null&&(je.envMapIntensity.value=k.environmentIntensity),je.dfgLUT!==void 0&&(je.dfgLUT.value=Mw()),Jn){if(Ee.setValue(G,"toneMappingExposure",D.toneMappingExposure),Wt.needsLights&&ua(je,mi),wt&&X.fog===!0&&Ct.refreshFogUniforms(je,wt),Ct.refreshMaterialUniforms(je,X,Dt,$t,C.state.transmissionRenderTarget[R.id]),Wt.needsLights&&Wt.numLightProbeGrids>0){let Fe=T,an=0;for(let te of C.state.lightProbeGridArray)te.texture!==null&&(Fe.textures[an]=te.texture,Fe.min[an]=te.boundingBox.min,Fe.max[an]=te.boundingBox.max,Fe.resolution[an]=te.resolution,Fe.intensity[an]=te.intensity,an++);for(let te in Fe)Fe[te].length=an;je.probesSH.value=Fe.textures,je.probesMin.value=Fe.min,je.probesMax.value=Fe.max,je.probesResolution.value=Fe.resolution,je.probesIntensity.value=Fe.intensity}Go.upload(G,cc(Wt),je,se)}if(X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(Go.upload(G,cc(Wt),je,se),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&Ee.setValue(G,"center",Q.center),Ee.setValue(G,"modelViewMatrix",Q.modelViewMatrix),Ee.setValue(G,"normalMatrix",Q.normalMatrix),Ee.setValue(G,"modelMatrix",Q.matrixWorld),X.uniformsGroups!==void 0){let Fe=X.uniformsGroups;for(let an=0,te=Fe.length;an<te;an++){let $n=Fe[an];Ut.update($n,un),Ut.bind($n,un)}}return un}function ua(R,k){R.ambientLightColor.needsUpdate=k,R.sunLights.needsUpdate=k,R.sunLightShadows.needsUpdate=k,R.directionalLights.needsUpdate=k,R.directionalLightShadows.needsUpdate=k,R.pointLights.needsUpdate=k,R.pointLightShadows.needsUpdate=k,R.spotLights.needsUpdate=k,R.spotLightShadows.needsUpdate=k,R.rectAreaLights.needsUpdate=k,R.hemisphereLights.needsUpdate=k}function fr(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return Y},this.getActiveMipmapLevel=function(){return K},this.getRenderTarget=function(){return J},this.setRenderTargetTextures=function(R,k,q){let X=Qt.get(R);X.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1&&(X.__useRenderToTexture=!1),Qt.get(R.texture).__webglTexture=k,Qt.get(R.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:q,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,k){let q=Qt.get(R);q.__webglFramebuffer=k,q.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(R,k=0,q=0){J=R,Y=k,K=q;let X=null,Q=!1,wt=!1;if(R){let Rt=Qt.get(R);if(Rt.__useDefaultFramebuffer!==void 0){At.bindFramebuffer(G.FRAMEBUFFER,Rt.__webglFramebuffer),xt.copy(R.viewport),bt.copy(R.scissor),Bt=R.scissorTest,At.viewport(xt),At.scissor(bt),At.setScissorTest(Bt),nt=-1;return}else if(Rt.__webglFramebuffer===void 0)se.setupRenderTarget(R);else if(Rt.__hasExternalTextures)se.rebindTextures(R,Qt.get(R.texture).__webglTexture,Qt.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let ee=R.depthTexture;if(Rt.__boundDepthTexture!==ee){if(ee!==null&&Qt.has(ee)&&(R.width!==ee.image.width||R.height!==ee.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");se.setupDepthRenderbuffer(R)}}let pt=R.texture;(pt.isData3DTexture||pt.isDataArrayTexture||pt.isCompressedArrayTexture)&&(wt=!0);let Ot=Qt.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Ot[k])?X=Ot[k][q]:X=Ot[k],Q=!0):R.samples>0&&se.useMultisampledRTT(R)===!1?X=Qt.get(R).__webglMultisampledFramebuffer:Array.isArray(Ot)?X=Ot[q]:X=Ot,xt.copy(R.viewport),bt.copy(R.scissor),Bt=R.scissorTest}else xt.copy(Kt).multiplyScalar(Dt).round(),bt.copy(pe).multiplyScalar(Dt).round(),Bt=Te;if(q!==0&&(X=V),At.bindFramebuffer(G.FRAMEBUFFER,X)&&At.drawBuffers(R,X),At.viewport(xt),At.scissor(bt),At.setScissorTest(Bt),Q){let Rt=Qt.get(R.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_CUBE_MAP_POSITIVE_X+k,Rt.__webglTexture,q)}else if(wt){let Rt=k;for(let pt=0;pt<R.textures.length;pt++){let Ot=Qt.get(R.textures[pt]);G.framebufferTextureLayer(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0+pt,Ot.__webglTexture,q,Rt)}}else if(R!==null&&q!==0){let Rt=Qt.get(R.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,Rt.__webglTexture,q)}nt=-1};function da(R){let k=Qt.get(R);return(k.__readFormat!==R.format||k.__readType!==R.type)&&(k.__readFormat=R.format,k.__readType=R.type,k.__formatReadable=Oe.textureFormatReadable(R.format),k.__typeReadable=Oe.textureTypeReadable(R.type)),k}this.readRenderTargetPixels=function(R,k,q,X,Q,wt,Vt,Rt=0){if(!(R&&R.isWebGLRenderTarget)){ne("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let pt=Qt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Vt!==void 0&&(pt=pt[Vt]),Array.isArray(pt)&&(pt=pt[0]),pt){let Ot=At.getBoundFramebuffer(G.READ_FRAMEBUFFER);At.bindFramebuffer(G.READ_FRAMEBUFFER,pt);try{let ee=R.textures[Rt],_e=ee.format,kt=ee.type;R.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+Rt);let ve=da(ee);if(ve.__formatReadable===!1){ne("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ve.__typeReadable===!1){ne("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=R.width-X&&q>=0&&q<=R.height-Q&&G.readPixels(k,q,X,Q,St.convert(_e),St.convert(kt),wt)}finally{At.bindFramebuffer(G.READ_FRAMEBUFFER,Ot)}}},this.readRenderTargetPixelsAsync=async function(R,k,q,X,Q,wt,Vt,Rt=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let pt=Qt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Vt!==void 0&&(pt=pt[Vt]),Array.isArray(pt)&&(pt=pt[0]),pt)if(k>=0&&k<=R.width-X&&q>=0&&q<=R.height-Q){let Ot=At.getBoundFramebuffer(G.READ_FRAMEBUFFER);At.bindFramebuffer(G.READ_FRAMEBUFFER,pt);let ee=R.textures[Rt],_e=ee.format,kt=ee.type;R.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+Rt);let ve=da(ee);if(ve.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ve.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ze=G.createBuffer();G.bindBuffer(G.PIXEL_PACK_BUFFER,ze),G.bufferData(G.PIXEL_PACK_BUFFER,wt.byteLength,G.STREAM_READ),G.readPixels(k,q,X,Q,St.convert(_e),St.convert(kt),0),G.bindBuffer(G.PIXEL_PACK_BUFFER,null),At.bindFramebuffer(G.READ_FRAMEBUFFER,Ot);let Ie=G.fenceSync(G.SYNC_GPU_COMMANDS_COMPLETE,0);return G.flush(),await Kg(G,Ie,4),G.bindBuffer(G.PIXEL_PACK_BUFFER,ze),G.getBufferSubData(G.PIXEL_PACK_BUFFER,0,wt),G.bindBuffer(G.PIXEL_PACK_BUFFER,null),G.deleteBuffer(ze),G.deleteSync(Ie),wt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,k=null,q=0){let X=Math.pow(2,-q),Q=Math.floor(R.image.width*X),wt=Math.floor(R.image.height*X),Vt=k!==null?k.x:0,Rt=k!==null?k.y:0;se.setTexture2D(R,0),At.activeTexture(G.TEXTURE0),G.copyTexSubImage2D(G.TEXTURE_2D,q,0,0,Vt,Rt,Q,wt),At.unbindTexture()},this.copyTextureToTexture=function(R,k,q=null,X=null,Q=0,wt=0){let Vt,Rt,pt,Ot,ee,_e,kt,ve,ze,Ie=R.isCompressedTexture?R.mipmaps[wt]:R.image;if(q!==null)Vt=q.max.x-q.min.x,Rt=q.max.y-q.min.y,pt=q.isBox3?q.max.z-q.min.z:1,Ot=q.min.x,ee=q.min.y,_e=q.isBox3?q.min.z:0;else{let Ee=Math.pow(2,-Q);Vt=Math.floor(R.width*Ee),Rt=Math.floor(R.height*Ee),R.isDataArrayTexture?pt=Ie.depth:R.isData3DTexture?pt=Math.floor(Ie.depth*Ee):pt=1,Ot=0,ee=0,_e=0}X!==null?(kt=X.x,ve=X.y,ze=X.z):(kt=0,ve=0,ze=0);let le=St.convert(k.format),qe=St.convert(k.type),Wt;k.isData3DTexture?(se.setTexture3D(k,0),Wt=G.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(se.setTexture2DArray(k,0),Wt=G.TEXTURE_2D_ARRAY):(se.setTexture2D(k,0),Wt=G.TEXTURE_2D),At.activeTexture(G.TEXTURE0),At.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,k.flipY),At.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),At.pixelStorei(G.UNPACK_ALIGNMENT,k.unpackAlignment);let on=At.getParameter(G.UNPACK_ROW_LENGTH),Ce=At.getParameter(G.UNPACK_IMAGE_HEIGHT),Yn=At.getParameter(G.UNPACK_SKIP_PIXELS),un=At.getParameter(G.UNPACK_SKIP_ROWS),Ns=At.getParameter(G.UNPACK_SKIP_IMAGES);At.pixelStorei(G.UNPACK_ROW_LENGTH,Ie.width),At.pixelStorei(G.UNPACK_IMAGE_HEIGHT,Ie.height),At.pixelStorei(G.UNPACK_SKIP_PIXELS,Ot),At.pixelStorei(G.UNPACK_SKIP_ROWS,ee),At.pixelStorei(G.UNPACK_SKIP_IMAGES,_e);let Jn=R.isDataArrayTexture||R.isData3DTexture,mi=k.isDataArrayTexture||k.isData3DTexture;if(R.isDepthTexture){let Ee=Qt.get(R),je=Qt.get(k),Vn=Qt.get(Ee.__renderTarget),Fe=Qt.get(je.__renderTarget);At.bindFramebuffer(G.READ_FRAMEBUFFER,Vn.__webglFramebuffer),At.bindFramebuffer(G.DRAW_FRAMEBUFFER,Fe.__webglFramebuffer);for(let an=0;an<pt;an++)Jn&&(G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Qt.get(R).__webglTexture,Q,_e+an),G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Qt.get(k).__webglTexture,wt,ze+an)),G.blitFramebuffer(Ot,ee,Ot+Vt,ee+Rt,kt,ve,kt+Vt,ve+Rt,G.DEPTH_BUFFER_BIT,G.NEAREST);At.bindFramebuffer(G.READ_FRAMEBUFFER,null),At.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else if(Q!==0||R.isRenderTargetTexture||Qt.has(R)){let Ee=Qt.get(R),je=Qt.get(k);At.bindFramebuffer(G.READ_FRAMEBUFFER,Z),At.bindFramebuffer(G.DRAW_FRAMEBUFFER,j);for(let Vn=0;Vn<pt;Vn++)Jn?G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Ee.__webglTexture,Q,_e+Vn):G.framebufferTexture2D(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,Ee.__webglTexture,Q),mi?G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,je.__webglTexture,wt,ze+Vn):G.framebufferTexture2D(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,je.__webglTexture,wt),Q!==0?G.blitFramebuffer(Ot,ee,Ot+Vt,ee+Rt,kt,ve,kt+Vt,ve+Rt,G.COLOR_BUFFER_BIT,G.NEAREST):mi?G.copyTexSubImage3D(Wt,wt,kt,ve,ze+Vn,Ot,ee,Vt,Rt):G.copyTexSubImage2D(Wt,wt,kt,ve,Ot,ee,Vt,Rt);At.bindFramebuffer(G.READ_FRAMEBUFFER,null),At.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else mi?R.isDataTexture||R.isData3DTexture?G.texSubImage3D(Wt,wt,kt,ve,ze,Vt,Rt,pt,le,qe,Ie.data):k.isCompressedArrayTexture?G.compressedTexSubImage3D(Wt,wt,kt,ve,ze,Ie.width,Ie.height,pt,le,Ie.data):G.texSubImage3D(Wt,wt,kt,ve,ze,Vt,Rt,pt,le,qe,Ie):R.isDataTexture?G.texSubImage2D(G.TEXTURE_2D,wt,kt,ve,Vt,Rt,le,qe,Ie.data):R.isCompressedTexture?G.compressedTexSubImage2D(G.TEXTURE_2D,wt,kt,ve,Ie.width,Ie.height,le,Ie.data):G.texSubImage2D(G.TEXTURE_2D,wt,kt,ve,Vt,Rt,le,qe,Ie);At.pixelStorei(G.UNPACK_ROW_LENGTH,on),At.pixelStorei(G.UNPACK_IMAGE_HEIGHT,Ce),At.pixelStorei(G.UNPACK_SKIP_PIXELS,Yn),At.pixelStorei(G.UNPACK_SKIP_ROWS,un),At.pixelStorei(G.UNPACK_SKIP_IMAGES,Ns),wt===0&&k.generateMipmaps===!0&&k.mipmapsAutoUpdate===!0&&G.generateMipmap(Wt),At.unbindTexture()},this.initRenderTarget=function(R){Qt.get(R).__webglFramebuffer===void 0&&se.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?se.setTextureCube(R,0):R.isData3DTexture?se.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?se.setTexture2DArray(R,0):se.setTexture2D(R,0),At.unbindTexture()},this.resetState=function(){Y=0,K=0,J=null,At.reset(),Nt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return di}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=we._getDrawingBufferColorSpace(t),e.unpackColorSpace=we._getUnpackColorSpace()}};var Xo={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var ii=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},bw=new Ar(-1,1,1,-1,0,1),tp=class extends nn{constructor(){super(),this.setAttribute("position",new xe([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new xe([0,2,0,0,2,0],2))}},ww=new tp,Ys=class{constructor(t){this._mesh=new Ne(ww,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,bw)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var Lu=class extends ii{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof Ye?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Ai.clone(t.uniforms),this.material=new Ye({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new Ys(this.material)}render(t,e,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Rl=class extends ii{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,i){let r=t.getContext(),o=t.state;o.buffers.color.setMask(!1),o.buffers.depth.setMask(!1),o.buffers.color.setLocked(!0),o.buffers.depth.setLocked(!0);let l,c;this.inverse?(l=0,c=1):(l=1,c=0),o.buffers.stencil.setTest(!0),o.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),o.buffers.stencil.setFunc(r.ALWAYS,l,4294967295),o.buffers.stencil.setClear(c),o.buffers.stencil.setLocked(!0),t.setRenderTarget(i),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),o.buffers.color.setLocked(!1),o.buffers.depth.setLocked(!1),o.buffers.color.setMask(!0),o.buffers.depth.setMask(!0),o.buffers.stencil.setLocked(!1),o.buffers.stencil.setFunc(r.EQUAL,1,4294967295),o.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),o.buffers.stencil.setLocked(!0)}},Nu=class extends ii{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var Du=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let i=t.getSize(new ft);this._width=i.width,this._height=i.height,e=new en(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:cn}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Lu(Xo),this.copyPass.material.blending=Ms,this.timer=new Cr}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){this.timer.update(),t===void 0&&(t=this.timer.getDelta());let e=this.renderer.getRenderTarget(),i=!1;for(let r=0,o=this.passes.length;r<o;r++){let l=this.passes[r];if(l.enabled!==!1){if(l.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(r),l.render(this.renderer,this.writeBuffer,this.readBuffer,t,i),l.needsSwap){if(i){let c=this.renderer.getContext(),u=this.renderer.state.buffers.stencil;u.setFunc(c.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),u.setFunc(c.EQUAL,1,4294967295)}this.swapBuffers()}Rl!==void 0&&(l instanceof Rl?i=!0:l instanceof Nu&&(i=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new ft);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let i=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(i,r),this.renderTarget2.setSize(i,r);for(let o=0;o<this.passes.length;o++)this.passes[o].setSize(i,r)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Uu=class extends ii{constructor(t,e,i=null,r=null,o=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=i,this.clearColor=r,this.clearAlpha=o,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new jt}render(t,e,i){let r=t.autoClear;t.autoClear=!1;let o,l;this.overrideMaterial!==null&&(l=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(o=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(o),this.overrideMaterial!==null&&(this.scene.overrideMaterial=l),t.autoClear=r}};var z_={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new jt(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var Zo=class n extends ii{constructor(t,e=1,i,r){super(),this.strength=e,this.radius=i,this.threshold=r,this.resolution=t!==void 0?new ft(t.x,t.y):new ft(256,256),this.clearColor=new jt(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let o=Math.round(this.resolution.x/2),l=Math.round(this.resolution.y/2);this.renderTargetBright=new en(o,l,{type:cn,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let f=0;f<this.nMips;f++){let g=new en(o,l,{type:cn,depthBuffer:!1});g.texture.name="UnrealBloomPass.h"+f,g.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(g);let m=new en(o,l,{type:cn,depthBuffer:!1});m.texture.name="UnrealBloomPass.v"+f,m.texture.generateMipmaps=!1,this.renderTargetsVertical.push(m),o=Math.round(o/2),l=Math.round(l/2)}let c=z_;this.highPassUniforms=Ai.clone(c.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Ye({uniforms:this.highPassUniforms,vertexShader:c.vertexShader,fragmentShader:c.fragmentShader}),this.separableBlurMaterials=[];let u=[6,10,14,18,22];o=Math.round(this.resolution.x/2),l=Math.round(this.resolution.y/2);for(let f=0;f<this.nMips;f++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(u[f])),this.separableBlurMaterials[f].uniforms.invSize.value=new ft(1/o,1/l),o=Math.round(o/2),l=Math.round(l/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let d=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=d,this.bloomTintColors=[new z(1,1,1),new z(1,1,1),new z(1,1,1),new z(1,1,1),new z(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Ai.clone(Xo.uniforms),this.blendMaterial=new Ye({uniforms:this.copyUniforms,vertexShader:Xo.vertexShader,fragmentShader:Xo.fragmentShader,premultipliedAlpha:!0,blending:Rr,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new jt,this._oldClearAlpha=1,this._basic=new Wn,this._fsQuad=new Ys(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let i=Math.round(t/2),r=Math.round(e/2);this.renderTargetBright.setSize(i,r);for(let o=0;o<this.nMips;o++)this.renderTargetsHorizontal[o].setSize(i,r),this.renderTargetsVertical[o].setSize(i,r),this.separableBlurMaterials[o].uniforms.invSize.value=new ft(1/i,1/r),i=Math.round(i/2),r=Math.round(r/2)}render(t,e,i,r,o){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let l=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),o&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let c=this.renderTargetBright;for(let u=0;u<this.nMips;u++)this._fsQuad.material=this.separableBlurMaterials[u],this.separableBlurMaterials[u].uniforms.colorTexture.value=c.texture,this.separableBlurMaterials[u].uniforms.direction.value=n.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[u]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[u].uniforms.colorTexture.value=this.renderTargetsHorizontal[u].texture,this.separableBlurMaterials[u].uniforms.direction.value=n.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[u]),t.clear(),this._fsQuad.render(t),c=this.renderTargetsVertical[u];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,o&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(i),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=l}_getSeparableBlurMaterial(t){let e=[],i=t/3;for(let l=0;l<t;l++)e.push(.39894*Math.exp(-.5*l*l/(i*i))/i);let r=[],o=[];for(let l=1;l<t;l+=2){let c=e[l],u=l+1<t?e[l+1]:0,d=c+u;r.push((l*c+(l+1)*u)/d),o.push(d)}return new Ye({defines:{KERNEL_PAIRS:r.length},uniforms:{colorTexture:{value:null},invSize:{value:new ft(.5,.5)},direction:{value:new ft(.5,.5)},centerWeight:{value:e[0]},gaussianOffsets:{value:r},gaussianWeights:{value:o}},vertexShader:`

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

				}`})}_getCompositeMaterial(t){return new Ye({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};Zo.BlurDirectionX=new ft(1,0);Zo.BlurDirectionY=new ft(0,1);var Il={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var Ou=class extends ii{constructor(){super(),this.isOutputPass=!0,this.uniforms=Ai.clone(Il.uniforms),this.material=new Do({name:Il.name,uniforms:this.uniforms,vertexShader:Il.vertexShader,fragmentShader:Il.fragmentShader}),this._fsQuad=new Ys(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},we.getTransfer(this._outputColorSpace)===De&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===dl?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===fl?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===pl?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===ml?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Lr?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===_l?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===gl&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Ll=class n extends Ne{constructor(t,e={}){super(t),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this._reflectionCameras=new WeakMap;let i=this,r=e.color!==void 0?new jt(e.color):new jt(8355711),o=e.textureWidth||512,l=e.textureHeight||512,c=e.clipBias||0,u=e.shader||n.ReflectorShader,d=e.multisample!==void 0?e.multisample:4,f=new Un,g=new z,m=new z,_=new z,M=new Ae,w=new z(0,0,-1),v=new Be,y=new z,b=new z,E=new Be,T=new Ae,N=new en(o,l,{samples:d,type:cn}),C=new Ye({name:u.name!==void 0?u.name:"unspecified",uniforms:Ai.clone(u.uniforms),fragmentShader:u.fragmentShader,vertexShader:u.vertexShader});C.uniforms.tDiffuse.value=N.texture,C.uniforms.color.value=r,C.uniforms.textureMatrix.value=T,this.material=C,this.onBeforeRender=function(x,A,O){let D=this.getReflectionCamera(O);if(m.setFromMatrixPosition(i.matrixWorld),_.setFromMatrixPosition(O.matrixWorld),M.extractRotation(i.matrixWorld),g.set(0,0,1),g.applyMatrix4(M),y.subVectors(m,_),y.dot(g)>0===!0&&this.forceUpdate===!1)return;y.reflect(g).negate(),y.add(m),M.extractRotation(O.matrixWorld),w.set(0,0,-1),w.applyMatrix4(M),w.add(_),b.subVectors(m,w),b.reflect(g).negate(),b.add(m),D.position.copy(y),D.up.set(0,1,0),D.up.applyMatrix4(M),D.up.reflect(g),D.lookAt(b),D.far=O.far,D.updateMatrixWorld(),D.projectionMatrix.copy(O.projectionMatrix),D.projectionMatrix.elements[8]*=-1,D.projectionMatrix.elements[12]*=-1,T.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),T.multiply(D.projectionMatrix),T.multiply(D.matrixWorldInverse),T.multiply(i.matrixWorld),f.setFromNormalAndCoplanarPoint(g,m),f.applyMatrix4(D.matrixWorldInverse),v.set(f.normal.x,f.normal.y,f.normal.z,f.constant);let H=D.projectionMatrix;D.isOrthographicCamera?(E.x=(Math.sign(v.x)+H.elements[8])/H.elements[0],E.y=(Math.sign(v.y)+H.elements[9])/H.elements[5],E.z=-O.far,E.w=1):(E.x=(Math.sign(v.x)+H.elements[8])/H.elements[0],E.y=(Math.sign(v.y)+H.elements[9])/H.elements[5],E.z=-1,E.w=(1+H.elements[10])/H.elements[14]),v.multiplyScalar(2/v.dot(E)),H.elements[2]=v.x,H.elements[6]=v.y,D.isOrthographicCamera?(H.elements[10]=v.z-c,H.elements[14]=v.w-1):(H.elements[10]=v.z+1-c,H.elements[14]=v.w),i.visible=!1;let V=x.getRenderTarget(),Z=x.xr.enabled,j=x.shadowMap.autoUpdate;x.xr.enabled=!1,x.shadowMap.autoUpdate=!1,x.setRenderTarget(N),x.state.buffers.depth.setMask(!0),x.autoClear===!1&&x.clear(),x.render(A,D),x.xr.enabled=Z,x.shadowMap.autoUpdate=j,x.setRenderTarget(V);let Y=O.viewport;Y!==void 0&&x.state.viewport(Y),i.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return N},this.dispose=()=>{super.dispose(),N.dispose(),i.material.dispose()},this.getReflectionCamera=function(x){let A=this._reflectionCameras.get(x);return A===void 0&&(A=x.clone(),this._reflectionCameras.set(x,A)),A}}};Ll.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};var Nl=new z;function pi(n,t,e,i,r,o){let l=2*Math.PI*r/4,c=Math.max(o-2*r,0),u=Math.PI/4;Nl.copy(t),Nl[i]=0,Nl.normalize();let d=.5*l/(l+c),f=1-Nl.angleTo(n)/u;return Math.sign(Nl[e])===1?f*d:c/(l+c)+d+d*(1-f)}var Fu=class n extends wi{constructor(t=1,e=1,i=1,r=2,o=.1){let l=r*2+1;if(o=Math.min(t/2,e/2,i/2,o),super(1,1,1,l,l,l),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:i,segments:r,radius:o},l===1)return;let c=this.toNonIndexed();this.index=null,this.attributes.position=c.attributes.position,this.attributes.normal=c.attributes.normal,this.attributes.uv=c.attributes.uv;let u=new z,d=new z,f=new z(t,e,i).divideScalar(2).subScalar(o),g=this.attributes.position.array,m=this.attributes.normal.array,_=this.attributes.uv.array,M=g.length/6,w=new z,v=.5/l;for(let y=0,b=0;y<g.length;y+=3,b+=2)switch(u.fromArray(g,y),d.copy(u),d.x-=Math.sign(d.x)*v,d.y-=Math.sign(d.y)*v,d.z-=Math.sign(d.z)*v,d.normalize(),g[y+0]=f.x*Math.sign(u.x)+d.x*o,g[y+1]=f.y*Math.sign(u.y)+d.y*o,g[y+2]=f.z*Math.sign(u.z)+d.z*o,m[y+0]=d.x,m[y+1]=d.y,m[y+2]=d.z,Math.floor(y/M)){case 0:w.set(1,0,0),_[b+0]=pi(w,d,"z","y",o,i),_[b+1]=1-pi(w,d,"y","z",o,e);break;case 1:w.set(-1,0,0),_[b+0]=1-pi(w,d,"z","y",o,i),_[b+1]=1-pi(w,d,"y","z",o,e);break;case 2:w.set(0,1,0),_[b+0]=1-pi(w,d,"x","z",o,t),_[b+1]=pi(w,d,"z","x",o,i);break;case 3:w.set(0,-1,0),_[b+0]=1-pi(w,d,"x","z",o,t),_[b+1]=1-pi(w,d,"z","x",o,i);break;case 4:w.set(0,0,1),_[b+0]=1-pi(w,d,"x","y",o,t),_[b+1]=1-pi(w,d,"y","x",o,e);break;case 5:w.set(0,0,-1),_[b+0]=pi(w,d,"x","y",o,t),_[b+1]=1-pi(w,d,"y","x",o,e);break}}static fromJSON(t){return new n(t.width,t.height,t.depth,t.segments,t.radius)}};var Ts=matchMedia("(prefers-reduced-motion:reduce)").matches,$_={NW:[-1,-1],N:[0,-1],NE:[1,-1],W:[-1,0],CENTRE:[0,0],E:[1,0],SW:[-1,1],S:[0,1],SE:[1,1]},Hu={good:3130770,okay:16758062,bad:15878447,neutral:9416890},Jo=document.getElementById("gl"),ri=new Pu({canvas:Jo,antialias:!0,powerPreference:"high-performance"});ri.toneMapping=Lr;ri.toneMappingExposure=1.35;var Gl=matchMedia("(pointer:coarse)").matches;ri.shadowMap.enabled=!0;ri.shadowMap.type=Pr;var Zn=new Eo,Br=new Pn(38,1,.1,600),js={time:{value:0},dawn:{value:0},sun:{value:new z(1,0,0)}},K_=`uniform float time,dawn; uniform vec3 sun;
float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y);}
vec3 sky(vec3 d){float h=clamp(d.y,0.,1.),s=max(dot(d,sun),0.),side=.5+.5*dot(normalize(d.xz+1e-4),normalize(sun.xz));
 vec3 top=mix(vec3(.008,.03,.07),vec3(.05,.2,.36),dawn);
 vec3 hor=mix(mix(vec3(.03,.09,.15),vec3(.34,.17,.12),side*side),mix(vec3(.3,.36,.42),vec3(1.,.5,.2),side),dawn);
 vec3 c=mix(hor,top,pow(h,.42)); c+=vec3(1.,.42,.12)*pow(s,7.)*(.22+.4*dawn);
 float cl=noise(d.xz/(h+.12)*1.6+time*.012)*noise(d.xz/(h+.12)*4.+3.); c+=vec3(1.,.55,.38)*smoothstep(.25,.7,cl)*(.07+.3*dawn)*smoothstep(0.,.2,h);
 vec2 hd=normalize(d.xz+1e-4);float hill=.022+.06*noise(hd*3.+7.)*noise(hd*1.3+2.)+.014*noise(hd*14.);float hm=smoothstep(hill+.0025,hill-.0025,d.y);
 vec3 hc=mix(hor*.5,vec3(.5,.58,.7)*(.16+.75*dawn),smoothstep(.45,.8,noise(hd*9.+vec2(d.y*26.,d.y*14.)))*.4);c=mix(c,mix(hc,hor,.25),hm);
 return c;}`,Wu=new Ne(new ti(300,32,24),new Ye({side:Mn,depthWrite:!1,uniforms:js,vertexShader:"varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:K_+`varying vec3 d;void main(){vec3 n=normalize(d);vec3 c=sky(n);
   vec2 g=vec2(atan(n.z,n.x)*70.,n.y*90.);float r=hash(floor(g));float st=step(.985,r)*smoothstep(.35,.0,length(fract(g)-.5));
   c+=st*(.5+.5*sin(time*2.+r*900.))*(1.-dawn)*smoothstep(.03,.3,n.y)*1.4;
   c+=vec3(3.,1.7,.7)*smoothstep(.9985,.9991,dot(n,sun))*smoothstep(.035,.06,n.y);
   gl_FragColor=vec4(c,1.);}`}));Zn.add(Wu);var rr=new Ll(new xs(290,64),{textureWidth:Gl?512:1024,textureHeight:Gl?512:1024,clipBias:.002,multisample:0,shader:{name:"Lake",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null},time:{value:0},dawn:{value:0},sun:{value:new z},mir:{value:1}},vertexShader:"uniform mat4 textureMatrix;varying vec4 muv;varying vec3 w;void main(){muv=textureMatrix*vec4(position,1.);vec4 p=modelMatrix*vec4(position,1.);w=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}",fragmentShader:K_+`uniform sampler2D tDiffuse;uniform float mir;varying vec4 muv;varying vec3 w;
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
   gl_FragColor=vec4(c,1.);}`}});rr.rotation.x=-Math.PI/2;rr.position.y=-.62;for(let n of["time","dawn","sun"])rr.material.uniforms[n]=js[n];Zn.add(rr);var sp=!0,j_=0,Tw=rr.onBeforeRender;rr.onBeforeRender=function(...n){let t=sp&&(Xe==="hero"||Xe==="type"||!Tn&&Xe!=="compass");rr.material.uniforms.mir.value=t?1:0,t&&(!Gl||j_%2===0)&&Tw.apply(this,n)};var Ew=new Vo(ri),Q_=new Eo;Q_.add(new Ne(Wu.geometry,Wu.material));var k_=null,t0=-1,Aw=()=>{t0=Es;let n=Ew.fromScene(Q_,0,.1,400);Zn.environment=n.texture,k_?.dispose(),k_=n},e0=new al(14865356,4860956,.7);Zn.add(e0);var ts=new Oo(16762250,1);ts.castShadow=!0;ts.shadow.mapSize.setScalar(Gl?1024:2048);ts.shadow.bias=-6e-4;ts.shadow.normalBias=.03;Object.assign(ts.shadow.camera,{left:-7,right:7,top:7,bottom:-7,near:1,far:40});Zn.add(ts);var pp=new Oo(16767408,.9);pp.position.set(-8,9,8);pp.intensity=.45;Zn.add(pp);var mp=new hl(16753226,14,9,1.8);mp.position.set(0,1.6,0);Zn.add(mp);var n0={value:new Ae},Cw="float pH(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}float pN(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(pH(i),pH(i+vec2(1,0)),f.x),mix(pH(i+vec2(0,1)),pH(i+vec2(1,1)),f.x),f.y);}",Pw={siding:"float q=uvp.y/.118,f=fract(q);ph=(1.-f)*.004;k*=1.-.42*smoothstep(.86,1.,f);k*=.93+.1*pN(vec2(uvp.x*2.5,floor(q)*7.))+.05*pN(vec2(uvp.x*30.,q*9.));rg=.62;",shingle:"float q=uvp.y/.092,row=floor(q);float cx=uvp.x/.17+pH(vec2(row,3.))*7.;vec2 id=vec2(floor(cx),row);float f=fract(q);ph=(1.-f)*.008+pH(id)*.004;k*=.62+.75*pH(id);k*=1.-.5*smoothstep(.82,1.,f);k*=1.-.45*smoothstep(.93,1.,fract(cx));k*=.85+.3*pN(uvp*60.);rg=.92;",brick:"float q=uvp.y/.074,row=floor(q);float cx=uvp.x/.215+.5*mod(row,2.);vec2 id=vec2(floor(cx),row),b=vec2(fract(cx),fract(q));float m=smoothstep(.0,.05,b.x)*smoothstep(1.,.95,b.x)*smoothstep(.0,.13,b.y)*smoothstep(1.,.87,b.y);ph=m*.014+pN(uvp*50.)*.003;k=mix(vec3(.42,.39,.36),k*(.68+.6*pH(id)),m)*(.86+.25*pN(uvp*40.));rg=.9;",concrete:"k*=.82+.22*pN(uvp*5.)+.12*pN(uvp*38.);ph=pN(uvp*42.)*.004;rg=.8;",drive:"float wet=smoothstep(.42,.7,pN(uvp*1.9));k*=(.8+.25*pN(uvp*30.))*(1.-.45*wet);ph=pN(uvp*46.)*.004*(1.-wet);rg=mix(.9,.22,wet);",lawn:"float g=pN(uvp*3.)*.5+pN(uvp*17.)*.3+pN(uvp*55.)*.3;k*=.45+.75*g;ph=g*.03;rg=1.;",fir:"float g=pN(vP.xy*22.+vP.z*9.);k*=.5+.9*g;ph=g*.05;rg=.95;",planks:"float q=uvp.y/.16,row=floor(q);float cx=uvp.x/1.1+pH(vec2(row,1.))*5.;float id=pH(vec2(floor(cx),row));k*=.74+.4*id;k*=.9+.16*pN(vec2(uvp.x*5.,uvp.y*70.));k*=1.-.45*smoothstep(.94,1.,fract(q));rg=.42;"},si=(n,t,e=0)=>(n.onBeforeCompile=i=>{i.uniforms.planInv=n0,i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
uniform mat4 planInv;varying vec3 vP;varying vec3 vPN;`).replace("#include <begin_vertex>",`#include <begin_vertex>
{mat4 q=planInv*modelMatrix;vP=(q*vec4(position,1.)).xyz;vPN=normalize(mat3(q)*normal);}`),i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vP;varying vec3 vPN;float ph=0.,rg=.8;`+Cw).replace("#include <color_fragment>",`#include <color_fragment>
{vec3 an=abs(vPN);vec2 uvp=an.y>.93?vP.xz:(an.x>an.z?vec2(vP.z,vP.y*(1.+.5*an.y)):vec2(vP.x,vP.y*(1.+.5*an.y)));vec3 k=diffuseColor.rgb;`+Pw[t]+(e?"float sn=smoothstep(.4,.72,vPN.y+(pN(vP.xz*5.)-.5)*.3)*smoothstep("+(.78-e*.6).toFixed(2)+","+(.98-e*.6).toFixed(2)+",pN(vP.xz*1.15+3.)*.75+pN(vP.xz*6.)*.35);k=mix(k,vec3(.80,.86,.95)*(.93+.09*pN(vP.xz*24.)),sn);ph=mix(ph,.035+.02*pN(vP.xz*4.),sn);rg=mix(rg,.75,sn);":"")+"diffuseColor.rgb=k;}").replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor=rg;`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
{vec3 px=dFdx(-vViewPosition),py=dFdy(-vViewPosition);vec3 a=cross(py,normal),b=cross(normal,px);float dt=dot(px,a);normal=normalize(abs(dt)*normal-sign(dt)*(clamp(dFdx(ph),-.008,.008)*a+clamp(dFdy(ph),-.008,.008)*b)*.9);}`)},n.customProgramCacheKey=()=>"v-"+t+e,n),Pe=(n,t={})=>new Vi({color:n,roughness:.75,...t}),st={glass:Pe(3229007,{roughness:.04,metalness:.85,envMapIntensity:1.8}),stone:si(Pe(10327949),"concrete"),stone2:si(Pe(9061938),"brick"),brickOut:si(Pe(8208174),"brick",.5),plaster:Pe(14605266,{roughness:.85}),siding:si(Pe(6321532),"siding",.3),sidingB:si(Pe(13619400),"siding",.3),trim:Pe(15658214,{roughness:.45}),grass:si(Pe(6122298),"lawn",1),soil:si(Pe(4933184),"concrete",.6),drive:si(Pe(5593179),"drive"),walk:si(Pe(10196620),"concrete",.35),car:Pe(8134427,{roughness:.22,metalness:.55,envMapIntensity:1.6}),dark:Pe(1317149,{roughness:.35}),maple:Pe(14248235),fir:si(Pe(2573102),"fir",.62),tile:si(Pe(4672338),"shingle",.72),door:Pe(8003354,{roughness:.38}),chrome:Pe(14015198,{metalness:1,roughness:.18}),rubber:Pe(790032,{roughness:.9}),lampGlass:Pe(16769712,{emissive:16757852,emissiveIntensity:2}),gold:Pe(16760909,{metalness:.9,roughness:.28,emissive:5911040,emissiveIntensity:.6}),wood:Pe(7158560),glow:Pe(16760944,{emissive:16751157,emissiveIntensity:2.4}),white:Pe(16315628,{roughness:.4}),teal:Pe(1867654),red:Pe(13582122),steel:Pe(11451586,{metalness:.7,roughness:.3}),leaf:Pe(3967566,{flatShading:!0}),water:Pe(3910102,{roughness:.1,emissive:744838,emissiveIntensity:.6}),cloth:Pe(15774012)},i0=[0,1,2].map(n=>{let t=document.createElement("canvas");t.width=t.height=256;let e=t.getContext("2d"),i=e.createLinearGradient(0,0,0,256);i.addColorStop(0,"#c98a4a"),i.addColorStop(.6,"#8a5426"),i.addColorStop(1,"#3b2212"),e.fillStyle=i,e.fillRect(0,0,256,256),i=e.createRadialGradient(80+n*50,90,4,80+n*50,90,150),i.addColorStop(0,"#fff0c4"),i.addColorStop(.25,"#ffc878"),i.addColorStop(1,"#ffb05000"),e.fillStyle=i,e.fillRect(0,0,256,256),e.fillStyle="#2a1a10",n===0&&(e.fillRect(120,170,110,60),e.fillRect(200,120,30,60)),n===1&&(e.fillRect(30,180,120,50),e.beginPath(),e.arc(200,170,34,0,7),e.fill(),e.fillRect(192,190,16,60)),n===2&&(e.fillRect(150,60,70,50),e.fillStyle="#6d4a2a",e.fillRect(156,66,58,38));for(let o of[0,1])for(let l=0;l<7;l++)e.fillStyle=l%2?"#e8cfa6d9":"#c9a877d9",e.fillRect(o?256-(l+1)*8:l*8,0,8,256);let r=new bi(t);return r.colorSpace=ln,new Vi({color:724239,roughness:.04,metalness:.2,envMapIntensity:1.7,emissive:16777215,emissiveMap:r,emissiveIntensity:1.15})}),Rw=0,rn=(n,t,e=0,i=0,r=0,o)=>{let l=new Ne(n,t);return l.position.set(e,i,r),l.castShadow=l.receiveShadow=!0,o?.add(l),l},yt=(n,t,e,i,r,o,l,c)=>rn(new Fu(n,t,e,2,Math.min(n,t,e)*.12),i,r,o,l,c),Je=(n,t,e,i,r,o,l,c,u=20)=>rn(new ys(n,t,e,u),i,r,o,l,c),Fr=(n,t,e,i,r=1)=>{let o=rn(new ti(.09*r,10,10),st.glow,n,t,e,i);return o.scale.y=1.8,o.castShadow=!1,o},ar=new de,Rs=new de;Zn.add(ar);ar.add(Rs);var Zl=180,Xu={N:0,NE:45,E:90,SE:135,S:180,SW:225,W:270,NW:315},$u=Object.keys(Xu),Ku=n=>Xu[n]==null?n:$u[(Math.round((Xu[n]-(Zl-180))/45)%8+8)%8],Iw=Je(6,5.7,.34,st.grass,0,-.33,0,ar,72);Je(5.7,5.2,.3,st.soil,0,-.6,0,ar,72);var Lw=yt(6.9,.3,6.9,st.stone,0,-.08,0,Rs),s0=[],oi=new de;Rs.add(oi);var Qi=(()=>{let n=7;return()=>(n=n*16807%2147483647,n/2147483647)})(),gp=(n,t)=>{let e=n.attributes.position,i={};for(let r=0;r<e.count;r++){let o=[e.getX(r),e.getY(r),e.getZ(r)].map(c=>c.toFixed(3)).join(),l=i[o]??=1+(Qi()-.5)*t;e.setXYZ(r,e.getX(r)*l,e.getY(r)*l,e.getZ(r)*l)}return n.computeVertexNormals(),n},Nw=(n,t,e,i=oi)=>{let r=new de;r.position.set(n,-.2,t),r.scale.setScalar(e),r.rotation.y=Qi()*6,i.add(r),Je(.05,.09,.5,st.wood,0,.25,0,r,8);let o=9;for(let l=0;l<o;l++){let c=l/(o-1),u=.72*(1-c)+.1,d=new Gs(u,.52-.16*c,26,2,!0),f=d.attributes.position;for(let m=0;m<f.count;m++){let _=Math.atan2(f.getZ(m),f.getX(m)),M=f.getY(m)<0,w=1+(M?.2:.06)*Math.sin(_*9+l*2.1)+(Qi()-.5)*.16;f.setX(m,f.getX(m)*w),f.setZ(m,f.getZ(m)*w),M&&f.setY(m,f.getY(m)-.07*Math.sin(_*9+l*2.1)-Qi()*.04)}d.computeVertexNormals();let g=rn(d,st.fir,0,.5+l*.245,0,r);g.rotation.y=l*1.3}return r.userData.sway=Qi()*6,r};st.fir.side=Sn;var Dw=[[-4.4,-2.6,1.15],[-3.3,-4.1,1.4],[-1.5,-4.9,1.05],[1.4,-4.8,1.3],[3.2,-3.9,1.55],[4.7,-2,1.1],[4.9,.6,.85],[-5,.4,.95]].map(n=>Nw(...n));for(let[n,t,e]of[[-3,3.72,.3],[-2.5,3.8,.26],[-2,3.75,.28],[.35,3,.22]]){let i=rn(gp(new Tr(e,3),.16),st.fir,n,-.02,t,oi);i.scale.y=.82}var Uw=si(Pe(14673906),"concrete",1);for(let[n,t,e,i,r]of[[.75,4.3,.3,.2,1.2],[3.2,4,.36,.26,1.3],[-1.2,4.5,.6,.13,.45],[-4,1.6,.8,.16,1.1],[4.1,-1.2,.6,.15,.9],[-3.6,3.3,.5,.12,.5]])rn(gp(new ti(1,28,14),.1),Uw,n,-.2,t,oi).scale.set(e,i,r);var Ow=si(Pe(5592922),"concrete",.75);for(let n=0;n<46;n++){let t=n/46*6.283+Qi()*.1,e=5.85+Qi()*.3,i=rn(gp(new Tr(.16+Qi()*.24,1),.5),Ow,Math.cos(t)*e,-.42+Qi()*.1,Math.sin(t)*e,ar);i.scale.y=.65,i.rotation.y=Qi()*6,s0.push(i)}var Vl=new de,r0=[];Vl.position.y=-.5;ar.add(Vl);{let n=(r,o,l,c,u)=>{let d=new Wn({color:o,transparent:!0,depthWrite:!1,toneMapped:!1,map:u||null});d.userData.o=l,r0.push(d);let f=new Ne(r,d);return f.renderOrder=c,Vl.add(f),f},t=(r,o)=>new Er(r,o,220).rotateX(-Math.PI/2);n(t(6.56,8.32),727590,.74,1);for(let[r,o]of[[8.28,8.33],[6.54,6.58]])n(t(r,o),16766602,1,2);let e=(r,o,l,c)=>{let u=[];for(let f=0;f<360;f++)if(r(f)){let g=f*Math.PI/180,m=Math.sin(g),_=-Math.cos(g),M=Math.cos(g)*l/2,w=Math.sin(g)*l/2,v=(N,C)=>[m*N+M*C,0,_*N+w*C],y=v(8.28,-1),b=v(8.28,1),E=v(8.28-o,1),T=v(8.28-o,-1);u.push(...y,...T,...b,...b,...T,...E)}let d=new nn;d.setAttribute("position",new xe(u,3)),n(d,c,1,3).material.side=Sn};e(r=>r%5,.13,.014,14269829),e(r=>r%5===0&&r%15,.24,.022,16766602),e(r=>r%15===0&&r%45,.34,.03,16766602),e(r=>r%45===0,.44,.055,16770744);let i=(r,o,l,c,u,d)=>{let f=document.createElement("canvas");f.width=384,f.height=192;let g=f.getContext("2d");g.font=o,g.textAlign="center",g.textBaseline="middle",g.fillStyle=l,g.fillText(r,192,100);let m=new bi(f);m.colorSpace=ln,m.anisotropy=8;let _=new In(c*2,c).rotateX(-Math.PI/2),M=n(_,16777215,1,4,m),w=d*Math.PI/180;M.position.set(Math.sin(w)*u,.002,-Math.cos(w)*u),M.rotation.y=-w};Promise.all([document.fonts.load('80px "Rozha One"'),document.fonts.load("600 42px Hind")]).then(()=>{$u.forEach((r,o)=>{i(r,'150px "Rozha One",serif',r==="N"?"#ff8a66":"#ffe6b8",.98,7.42,o*45),i(o*45+"\xB0","600 104px Hind,sans-serif","#ffe6b8",.5,6.84,o*45)});for(let r=15;r<360;r+=15)r%45&&i(r+"\xB0","600 112px Hind,sans-serif","#ffe6b8",.62,7.5,r)})}var Fw=n=>r0.forEach(t=>t.opacity=t.userData.o*n),ql={},Bw=(()=>{let n=document.createElement("canvas");n.width=n.height=256;let t=n.getContext("2d");t.fillStyle="#1d4a63",t.fillRect(0,0,256,256),t.strokeStyle="#5f93ab",t.lineWidth=1;for(let i=32;i<256;i+=32)t.beginPath(),t.moveTo(i,0),t.lineTo(i,256),t.moveTo(0,i),t.lineTo(256,i),t.stroke();t.strokeStyle="#d8eef5",t.lineWidth=5,t.setLineDash([18,12]),t.strokeRect(14,14,228,228);let e=new bi(n);return e.colorSpace=ln,e})(),rp={kitchen:14278620,toilet:12572376,laundry:13226708,garage:10133411,basement:11051159,furnace:10133411,pooja:15784358,water:10470089,entrance:13808780,plant:9418099},zw=n=>new Ye({transparent:!0,depthWrite:!1,side:Sn,blending:Rr,uniforms:{c:{value:new jt(n)},a:{value:0}},vertexShader:"varying float h;void main(){h=uv.y;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"uniform vec3 c;uniform float a;varying float h;void main(){gl_FragColor=vec4(c,pow(max(1.-h,0.),2.2)*a);}"});for(let[n,[t,e]]of Object.entries($_)){let i=new de;i.position.set(t*2.15,.1,e*2.15),Rs.add(i);let r=Pe(n==="CENTRE"?15321487:14203020,{emissive:0}),o=yt(2.02,.16,2.02,r,0,0,0,i),l=zw(16777215),c=new Ne(new ys(1,1,3.4,4,1,!0).rotateY(Math.PI/4),l);c.position.y=1.75,i.add(c);let u=new Ne(new In(1.96,1.96).rotateX(-Math.PI/2),new Vi({map:Bw,transparent:!0,roughness:.9}));u.position.y=.085,u.receiveShadow=!0,i.add(u);let d=new de;if(d.position.y=.08,d.visible=!1,i.add(d),t||e)for(let[f,g]of[["x",-1],["x",1],["z",-1],["z",1]]){let m=e?f==="z"&&g===-e:f==="x"&&g===-t;for(let[_,M]of m?[[.62,-.68],[.62,.68]]:[[1.98,0]]){let w=f==="z"?[_,.8,.08]:[.08,.8,_],v=f==="z"?[M,.4,g*.95]:[g*.95,.4,M];yt(...w,st.plaster,...v,d),yt(w[0]+.03,.05,w[2]+.03,st.trim,v[0],.81,v[2],d)}}ql[n]={g:i,slab:o,m:r,b:l,top:u,rw:d,build:0,items:[],glow:0,want:0,lift:0}}var Yl=new de,ai=new de,kw=new de;Rs.add(Yl,kw);Yl.add(ai);var Ze=new de;Ze.position.y=.07;Yl.add(Ze);var wn=(n,t,e,i,r,o=0)=>{let l=new de;return l.position.set(n,t,e),l.rotation.y=o,yt(i+.16,r+.16,.08,st.trim,0,0,0,l),rn(new wi(i,r,.1),i0[Rw++%3],0,0,0,l),yt(.028,r,.125,st.trim,0,0,0,l),yt(i,.028,.125,st.trim,0,.05,0,l),yt(i+.26,.05,.2,st.trim,0,-r/2-.09,.02,l),yt(i+.22,.07,.13,st.trim,0,r/2+.1,.01,l),l},_p=(n,t,e,i,r,o,l)=>{yt(n,t,e,st.siding,i,r,o,l);for(let c of[-1,1])for(let u of[-1,1])yt(.12,t,.12,st.trim,i+c*(n/2-.02),r,o+u*(e/2-.02),l)},ju=(n,t,e,i,r,o,l,c,u=st.siding)=>{let d=new de;d.position.set(i,r,o),d.rotation.y=l,c.add(d);let f=.3,g=Math.atan2(e,n/2),m=Math.hypot(n/2,e)+f,_=new Gi([new ft(-n/2,0),new ft(n/2,0),new ft(0,e)]);rn(new Lo(_,{depth:t,bevelEnabled:!1}),u,0,0,-t/2,d);for(let M of[-1,1]){let w=yt(m,.1,t+.6,st.tile,M*(n/4+f/2*Math.cos(g)),e/2-f/2*Math.sin(g)+.05,0,d);w.rotation.z=-M*g;for(let v of[-1,1]){let y=yt(m,.16,.07,st.trim,M*(n/4+f/2*Math.cos(g)),e/2-f/2*Math.sin(g)+.02,v*(t/2+.31),d);y.rotation.z=-M*g}}return d};_p(3.9,1.75,5.4,-1.25,.88,-.2,Ze);yt(3.98,.42,5.48,st.brickOut,-1.25,.2,-.2,Ze);_p(2.5,1.5,4.2,1.95,.75,.2,Ze);yt(2.56,.42,4.26,st.brickOut,1.95,.2,.2,Ze);{let n=new de;n.position.set(1.95,0,2.32),Ze.add(n),yt(2,1.2,.08,st.trim,0,.62,0,n);for(let t=0;t<4;t++)yt(1.84,.25,.12,st.plaster,0,.17+t*.28,0,n);for(let t=-1.5;t<2;t++)yt(.36,.17,.15,st.glow,t*.44,1.01,0,n)}Ze.add(wn(-2.35,1.05,2.52,.85,.8),wn(-3.22,1.1,1.2,.7,.75,Math.PI/2),wn(-3.22,1.1,-1.4,.7,.75,Math.PI/2),wn(3.22,.95,.4,.8,.6,Math.PI/2),wn(-2.3,1.1,-2.92,.8,.75),wn(-.3,1.1,-2.92,.8,.75));var Qu=new de;oi.add(Qu);yt(.95,1.4,.1,st.trim,-.4,.72,2.52,Ze);yt(.72,1.24,.12,st.door,-.4,.66,2.53,Ze);for(let n of[-1,1])for(let t of[.32,.72])yt(.25,t===.32?.38:.24,.15,st.door,-.4+n*.16,t,2.535,Ze);for(let n of[-1,1])rn(new wi(.13,1.1,.12),i0[0],-.4+n*.56,.7,2.53,Ze);for(let n of[-1.05,.32])yt(.08,.2,.08,st.dark,n,1.18,2.6,Ze),yt(.06,.12,.06,st.lampGlass,n,1.17,2.63,Ze);for(let[n,t]of[[-2.4,-1.15]]){yt(t-n,.04,.05,st.trim,(n+t)/2,.62,3.38,Ze);for(let e=1;e<9;e++)yt(.025,.5,.025,st.trim,n+(t-n)*e/9,.36,3.38,Ze)}for(let n=0;n<2;n++)yt(1,.07,.26,st.walk,-.45,-.05-n*.06,3.6+n*.22,Ze);rn(new ti(.05,10,8),st.gold,-.14,.62,2.63,Ze);yt(.4,.24,.16,st.glow,-.4,1.05,2.54,Ze);for(let n=-4;n<5;n++)rn(new ti(.06,8,6),n%2?st.cloth:st.maple,-.4+n*.115,1.44-Math.cos(n*.39)*.09,2.64,Ze),n%2===0&&(rn(new Gs(.04,.13,6),st.leaf,-.4+n*.115,1.33-Math.cos(n*.39)*.09,2.64,Ze).rotation.x=Math.PI);yt(2.6,.14,.95,st.walk,-1.2,.02,3,Ze);for(let n of[-2.4,-1.15,0])yt(.11,1.5,.11,st.trim,n,.82,3.38,Ze);yt(2.8,.09,1.2,st.tile,-1.2,1.64,3.02,Ze).rotation.x=.16;yt(1.9,.06,2.5,st.drive,1.95,-.13,4,Qu);yt(.7,.05,1.7,st.walk,-.4,-.13,4.2,oi);[[.3,16738877],[.22,16765503],[.14,14696842],[.07,16777215]].forEach(([n,t],e)=>{let i=rn(new ys(n,n,.02,e%2?8:16),Pe(t),-.4,-.09+e*.012,3.85,oi);i.castShadow=!1});for(let n of[-1,1])Je(.07,.05,.05,st.stone2,-.4+n*.42,-.08,3.85,oi),Fr(-.4+n*.42,0,3.85,oi,.6);{let n=new de;n.position.set(1.95,-.1,4.1),n.rotation.y=Math.PI/2,n.scale.setScalar(1.05),Qu.add(n),o0=n}var o0;yt(.05,.5,.05,st.wood,-1.5,.08,5,oi);yt(.2,.17,.32,st.dark,-1.5,.38,5,oi);for(let n of[2.95,-3.35]);_p(3.9,1.45,4.6,-1.25,2.62,-.45,ai);yt(4.06,.12,5.55,st.trim,-1.25,1.86,-.2,ai);for(let n of[2.16,-3.06]){let t=Je(.055,.055,4.4,st.trim,-1.25,3.3,n,ai,10);t.rotation.z=Math.PI/2}for(let n of[-3.1,.6])Je(.035,.035,1.5,st.trim,n,2.6,1.98,ai,8);ju(4.6,3.9,1.5,-1.25,3.34,-.45,Math.PI/2,ai);ju(2,2,1,-2,3.34,1,0,ai,st.sidingB);ju(2.5,4.2,1,1.95,1.57,.2,0,ai,st.sidingB);ai.add(wn(-2,2.7,1.87,.8,.75),wn(-.35,2.7,1.87,.7,.75),wn(-3.22,2.7,.5,.7,.7,Math.PI/2),wn(-3.22,2.7,-1.5,.7,.7,Math.PI/2),wn(-2.2,2.7,-2.77,.7,.7),wn(-.4,2.7,-2.77,.7,.7),wn(.72,2.95,-1.2,.6,.55,Math.PI/2));yt(.6,2.2,.6,st.brickOut,-.1,4.4,-1.5,ai);Je(.1,.12,.22,st.dark,-.1,5.66,-1.5,ai);yt(.72,.12,.72,st.stone,-.1,5.52,-1.5,ai);var Jl={detached:{walls:Ze,roof:ai}},op=Jl.detached,Ul="detached";{let n=new de,t=new de;n.position.y=.07,Yl.add(n,t),Jl.town={walls:n,roof:t},[-1,0,1].forEach(e=>{let i=e*2.2,r=e===0?st.siding:st.stone2;yt(2.16,1.75,5.4,r,i,.88,-.1,n),yt(.62,1.2,.12,e===0?st.car:st.dark,i-.55,.62,2.62,n),yt(.8,1.32,.08,st.trim,i-.55,.66,2.61,n),n.add(wn(i+.42,.95,2.62,.72,.8)),yt(1,.12,.7,st.walk,i-.55,.04,3,n),yt(1,.08,.75,st.tile,i-.55,1.5,2.95,n),yt(2.16,1.7,5.4,r,i,2.72,-.1,t),t.add(wn(i-.45,2.75,2.62,.62,.85),wn(i+.45,2.75,2.62,.62,.85),wn(i,2.75,-2.82,.9,.8)),ju(2,5.2,1,i,3.55,-.1,0,t,r),yt(.1,1.9,5.5,st.trim,i+1.09,2.7,-.1,t)});for(let e=-4;e<5;e++)rn(new ti(.055,8,6),e%2?st.cloth:st.maple,-.55+e*.09,1.38-Math.cos(e*.39)*.08,2.7,n)}{let n=new de,t=new de;n.position.y=.07,Yl.add(n,t),Jl.condo={walls:n,roof:t};for(let e=0;e<6;e++){let i=e?t:n,r=e?e*1.02+.6:.55,o=e===2;yt(4.9,.92,4.9,o?st.plaster:st.dark,0,r,0,i),yt(5.5,.1,5.5,st.trim,0,r+.5,0,i);for(let l of[0,1,2,3]){let c=new de;c.rotation.y=l*Math.PI/2,i.add(c);for(let u=-2;u<3;u++)(o||(u*7+e*5+l*3)%3)&&yt(.76,.68,.08,o||(u+e+l)%4===0?st.glow:st.glass,u*.92,r,2.46,c);l%2===0&&yt(5.4,.05,.05,st.steel,0,r-.1,2.72,c)}}yt(1.6,.7,1.6,st.stone,0,7.1,0,t)}function td(n=""){Ul=/condo|apartment/i.test(n)?"condo":/town|semi/i.test(n)?"town":"detached",op=Jl[Ul],Qu.visible=Ul==="detached"}function $l(n){Zl=n??180}var Hl={garage:n=>{let t=(e,i,r,o=.035)=>{let l=new Gi;return e.forEach(([u,d],f)=>f?l.lineTo(u,d):l.moveTo(u,d)),rn(new Lo(l,{depth:i-o*2,bevelEnabled:!0,bevelSize:o,bevelThickness:o,bevelSegments:3}),r,0,0,-(i-o*2)/2,n)};t([[-.72,.16],[-.74,.36],[-.66,.42],[-.3,.45],[.3,.44],[.66,.37],[.74,.3],[.74,.16]],.62,st.car),t([[-.58,.43],[-.42,.62],[-.3,.665],[.06,.66],[.32,.45]],.54,st.glass,.03),t([[-.44,.645],[-.3,.69],[.05,.685],[.1,.66]],.5,st.car,.02);for(let e of[-.46,.47])for(let i of[-.3,.3]){let r=Je(.145,.145,.11,st.rubber,e,.15,i,n,28);r.rotation.x=Math.PI/2,r=Je(.09,.09,.118,st.chrome,e,.15,i,n,10),r.rotation.x=Math.PI/2}for(let e of[-.22,.22])yt(.05,.06,.13,st.lampGlass,.75,.32,e,n),yt(.04,.06,.13,st.car,-.755,.35,e,n);yt(.05,.05,.3,st.dark,.765,.25,0,n)},fireplace:n=>{yt(1.1,1.1,.36,st.stone2,0,.55,0,n),yt(1.3,.1,.5,st.trim,0,1.12,0,n),yt(.6,.5,.4,st.dark,0,.3,.02,n),Fr(-.1,.24,.24,n,1.3),Fr(.1,.2,.24,n),yt(.5,1,.3,st.stone2,0,1.6,-.03,n)},basement:n=>{for(let t=0;t<5;t++)yt(.9,.1,.24,st.wood,0,.52-t*.11,-.5+t*.24,n);for(let t of[-1,1])yt(.06,.9,1.3,st.trim,t*.5,.45,0,n)},laundry:n=>{for(let t of[-1,1]){yt(.6,.8,.6,st.white,t*.33,.4,0,n);let e=Je(.2,.2,.05,st.dark,t*.33,.4,.3,n);e.rotation.x=Math.PI/2}},furnace:n=>{yt(.55,1.2,.55,st.steel,-.32,.6,0,n),Je(.25,.25,1,st.white,.35,.5,0,n),Fr(-.32,.3,.3,n)},entrance:n=>{for(let t of[-1,1])yt(.18,1.3,.22,st.wood,t*.5,.65,0,n);yt(1.4,.2,.3,st.wood,0,1.36,0,n),yt(.78,1.18,.06,st.glow,0,.6,0,n);for(let t=-3;t<4;t++)rn(new ti(.075,10,8),st.cloth,t*.17,1.2-Math.cos(t*.5)*.07,.17,n)},kitchen:n=>{yt(.5,1.3,.5,st.steel,-.95,.65,-.05,n),yt(1.4,.6,.6,st.white,0,.3,0,n),yt(1.46,.07,.66,st.dark,0,.63,0,n),Je(.2,.17,.2,st.steel,.35,.82,0,n),Fr(-.35,.78,0,n),Fr(-.24,.74,.06,n,.7),yt(1.4,.1,.3,st.wood,0,1.25,-.18,n)},bedroom:n=>{yt(1.2,.24,1.5,st.wood,0,.15,0,n),yt(1.1,.2,1.4,st.white,0,.34,0,n),yt(1.14,.1,.85,st.teal,0,.45,.26,n),yt(1.26,.75,.1,st.wood,0,.42,-.75,n);for(let t of[-1,1])yt(.42,.13,.27,st.cloth,t*.27,.49,-.5,n)},pooja:n=>{yt(1,.2,.8,st.stone2,0,.1,0,n);for(let t of[-.36,.36])for(let e of[-.26,.26])Je(.05,.05,.7,st.gold,t,.55,e,n);for(let t=0;t<4;t++)yt(.98-t*.22,.15,.78-t*.17,st.white,0,.97+t*.14,0,n);rn(new Gs(.06,.25,12),st.gold,0,1.58,0,n),Fr(0,.34,0,n,1.1)},toilet:n=>{Je(.27,.18,.4,st.white,0,.2,.12,n);let t=rn(new rl(.23,.06,10,24),st.white,0,.43,.12,n);t.rotation.x=Math.PI/2,yt(.62,.6,.22,st.white,0,.6,-.26,n),yt(1.1,1,.06,st.teal,0,.5,-.45,n)},stairs:n=>{for(let t=0;t<6;t++)yt(.8,.18*(t+1),.24,t%2?st.stone:st.stone2,0,.09*(t+1),.62-t*.24,n)},water:n=>{Je(.5,.55,.62,st.stone2,0,.31,0,n,28),Je(.43,.43,.05,st.water,0,.62,0,n,28);for(let e of[-1,1])Je(.04,.04,.9,st.wood,e*.48,.8,0,n);let t=Je(.05,.05,1.1,st.wood,0,1.22,0,n);t.rotation.z=Math.PI/2},living:n=>{yt(1.4,.3,.6,st.teal,0,.24,-.2,n),yt(1.4,.6,.17,st.teal,0,.5,-.5,n);for(let t of[-1,1])yt(.17,.45,.62,st.teal,t*.7,.35,-.2,n),yt(.34,.32,.12,st.cloth,t*.36,.52,-.36,n);Je(.35,.35,.06,st.wood,0,.28,.48,n),Je(.05,.05,.26,st.wood,0,.13,.48,n)},study:n=>{yt(1.3,.08,.65,st.wood,0,.65,0,n);for(let t of[-1,1])yt(.08,.62,.58,st.wood,t*.55,.31,0,n);[st.red,st.teal,st.cloth].forEach((t,e)=>yt(.36-e*.03,.08,.26,t,-.32,.74+e*.08,0,n)),Je(.02,.02,.4,st.gold,.38,.88,-.1,n),rn(new Gs(.15,.18,16),st.glow,.38,1.1,-.1,n)},plant:n=>{Je(.28,.2,.42,st.red,0,.21,0,n),[[0,.8,0,.38],[.22,.62,.1,.25],[-.2,.66,-.08,.27]].forEach(([t,e,i,r])=>rn(new Tr(r,1),st.leaf,t,e,i,n))},mirror:n=>{yt(.9,1.35,.08,st.gold,0,.75,0,n),yt(.76,1.2,.1,st.steel,0,.75,.01,n),yt(.6,.1,.4,st.wood,0,.05,0,n)},locker:n=>{yt(.95,1,.75,st.steel,0,.5,0,n);let t=Je(.18,.18,.08,st.gold,0,.55,.4,n);t.rotation.x=Math.PI/2},other:n=>{Je(.3,.38,.3,st.stone2,0,.15,0,n);let t=rn(new sl(.34),st.gold,0,.8,0,n);n.userData.spin=t}};Hl.garage(o0);var vp=46,ku=new br(new ti(.07,8,8),new Wn({color:new jt(1.9,.62,.1)}),vp),Gu=new br(new ys(.2,.1,.1,10),st.stone2,vp),Gw=Array.from({length:vp},(n,t)=>{let e=t*2.4,i=9.5+t*37%100/100*26;return[Math.cos(e)*i,Math.sin(e)*i,t]});Zn.add(ku,Gu);var a0=Gl?1500:3200,xp=new nn;xp.setAttribute("position",new On(new Float32Array(a0*3).map((n,t)=>t%3===1?Math.random()*14:(Math.random()-.5)*34),3));xp.setAttribute("seed",new On(new Float32Array(a0).map(()=>Math.random()),1));var Ol=new Xa(xp,new Ye({transparent:!0,depthWrite:!1,uniforms:{time:js.time,dawn:js.dawn,px:{value:1},a:{value:1}},vertexShader:"attribute float seed;uniform float time,px;varying float al;void main(){float v=.55+.75*seed;vec3 p=position;p.y=mod(p.y-time*v,14.)-.6;float gust=.7+.5*sin(time*.23)+.25*sin(time*.61+p.y*.4);p.x=mod(p.x+time*gust*(.35+.3*seed)+sin(time*(1.+seed)+seed*40.)*.22+17.,34.)-17.;p.z=mod(p.z+time*.12+cos(time*(.8+seed)+seed*70.)*.22+17.,34.)-17.;vec4 m=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*m;float d=-m.z;gl_PointSize=clamp(px*(16.+22.*seed*seed)/d,1.2,11.*px);al=smoothstep(1.5,5.,d)*(.45+.5*seed)*smoothstep(-.6,.3,p.y);}",fragmentShader:"uniform float dawn,a;varying float al;void main(){float r=length(gl_PointCoord-.5);gl_FragColor=vec4(vec3(.62,.68,.78)*(.75+.75*dawn),al*a*smoothstep(.5,.12,r));}"}));Ol.frustumCulled=!1;Zn.add(Ol);var yp=0,Zu=new br(new xs(.075,6).scale(1,.6,1),new Vi({color:16751900,side:Sn,emissive:11749120,emissiveIntensity:.5}),yp||1);Zu.visible=yp>0;Zn.add(Zu);var Vw=Array.from({length:yp},()=>[Math.random()*18-9,Math.random()*9,Math.random()*18-9,Math.random()*6]),jo=new de,Gr=new de;ar.add(jo);Rs.add(Gr);var Tn=null,ke=6.4,Ve=6.4,Or=0,Vu={cr:{value:6.75},top:{value:0}},l0=()=>{let n=new Wn({color:16777215,transparent:!0,opacity:0,toneMapped:!1,depthWrite:!1});return n.onBeforeCompile=Hw,n};function Hw(n){Object.assign(n.uniforms,Vu),n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
varying vec2 sp;`).replace("#include <begin_vertex>",`#include <begin_vertex>
sp=position.xz;`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 sp;uniform float cr,top;`).replace("#include <map_fragment>",`#include <map_fragment>
#ifdef USE_MAP
{float e=1.6/2048.;vec3 b=(texture2D(map,vMapUv+vec2(e,0.)).rgb+texture2D(map,vMapUv-vec2(e,0.)).rgb+texture2D(map,vMapUv+vec2(0.,e)).rgb+texture2D(map,vMapUv-vec2(0.,e)).rgb)*.25;diffuseColor.rgb=max(diffuseColor.rgb+(diffuseColor.rgb-b)*.9,0.);}
#endif
float sr=length(sp);if(sr>cr)discard;diffuseColor.rgb=mix(pow(diffuseColor.rgb,vec3(.74))*.74,pow(diffuseColor.rgb,vec3(.88))*mix(1.,.42,smoothstep(6.5,6.9,sr)),top);`)}var Mp=l0(),Sp=l0(),qu=3,bp=new Ne(new In(13.5*qu,13.5*qu).rotateX(-Math.PI/2),Mp);bp.position.y=-.14;bp.renderOrder=-2;jo.add(bp);var $o=new Ne(new In(13.5,13.5).rotateX(-Math.PI/2),Sp);$o.position.y=-.135;$o.renderOrder=-1;$o.visible=!1;jo.add($o);var c0=new de;jo.add(c0);for(let n=0;n<8;n++){let t=new de;t.rotation.y=-(n*45+22.5)*Math.PI/180;let e=new Ne(new In(.035,5.3).rotateX(-Math.PI/2),new Wn({color:16768926,transparent:!0,opacity:.75,depthWrite:!1}));e.position.set(0,.03,-2.65),t.add(e),c0.add(t)}var Fl=new Ne(new xs(5.3,24,Math.PI/2-Math.PI/8,Math.PI/4).rotateX(-Math.PI/2),new Wn({color:16758062,transparent:!0,opacity:0,depthWrite:!1}));Fl.position.y=-.1;jo.add(Fl);var zr=null,es=0,nr=[-1,0,1,2],Qs={},ed={};nr.forEach(n=>{let t=ed[n]=new de;t.userData.f=n,Gr.add(t)});var or=[],Bl=n=>n===0||n===es||or.some(t=>t.pos.f===n),tr=null;function h0(){let n=Tn.shape?.map(([t,e])=>[t*ke,e*Ve]);for(let t of nr){let e=ed[t],i=Qs[t];for(let l of[e.userData.plate,e.userData.wall])l&&e.remove(l);let r=new Ne(n&&!i?new No(new Gi(n.map(([l,c])=>new ft(l,-c)))).rotateX(-Math.PI/2):new In(ke,Ve).rotateX(-Math.PI/2),new Vi({map:i||null,color:i?16777215:16774106,transparent:!0,roughness:1,depthWrite:!1,side:Sn}));r.position.y=-.02,r.receiveShadow=!0,e.add(r);let o=new de;if(n)n.forEach(([l,c],u)=>{let[d,f]=n[(u+1)%n.length],g=Math.hypot(d-l,f-c);if(g<.05)return;let m=new de;m.position.set((l+d)/2,0,(c+f)/2),m.rotation.y=-Math.atan2(f-c,d-l),yt(g+.07,.42,.07,st.plaster,0,.2,0,m),yt(g+.09,.05,.1,st.gold,0,.43,0,m),o.add(m)});else for(let l of[-1,1])yt(ke+.1,.09,.06,st.gold,0,0,l*(Ve/2+.03),o),yt(.06,.09,Ve+.1,st.gold,l*(ke/2+.03),0,0,o);e.add(o),Object.assign(e.userData,{plate:r,wall:o})}tr&&Gr.remove(tr),tr=Ap("Front"),Gr.add(tr)}function u0(n){es=n}function Kl(n,t,e){if(Tn=n||null,!Tn)return;let i=Math.max(n.w,n.d)/6.4;ke=n.w/i,Ve=n.d/i,h0(),t||($o.visible=!1);for(let[r,o]of[[Mp,t],[Sp,e]])if(o){let l=new bi(o);l.colorSpace=ln,l.anisotropy=8,r.map?.dispose(),r.map=l,r.needsUpdate=!0}e&&($o.visible=!0)}var wp=n=>Math.max(n.w,n.d)/6.4*6.75*qu,d0=n=>wp(n)/qu;function nd(n,t=es){Qs[t]?.dispose(),Qs[t]=n?new bi(n):null,n&&(Qs[t].colorSpace=ln,Qs[t].anisotropy=8),Tn&&h0()}var f0=()=>nr.forEach(n=>nd(null,n));function jl(n,t){let e=n.x*ke,i=n.z*Ve,r=((Math.atan2(e,-i)*180/Math.PI+Zl-180)%360+360)%360;return{deg:Math.round(r)%360,zone:t!=="entrance"&&Math.abs(n.x)<1/6&&Math.abs(n.z)<1/6?"CENTRE":$u[Math.round(r/45)%8]}}var Ww=["garage","water","plant","other"],Xw=["entrance","mirror","plant","stairs","water","locker","fireplace","furnace"],Zw=(n,t,e)=>{let i=!1;for(let r=0,o=n.length-1;r<n.length;o=r++){let[l,c]=n[r],[u,d]=n[o];c>e!=d>e&&t<(u-l)*(e-c)/(d-c)+l&&(i=!i)}return i},qw={kitchen:[4,3.6],bedroom:[4,3.8],pooja:[2,2],toilet:[2.6,2.2],living:[4.8,4.2],study:[3,3],garage:[5.6,5.8],laundry:[2.2,2.2],basement:[4,4],stairs:[1.5,3],other:[3.4,3.4]},Yw=(n,t)=>{let e={...t};if(e.f??=es,e.w==null&&n!=="entrance"){let i=qw[n]||[1.6,1.6];e.w=Math.min(.6,i[0]/Tn.w),e.d=Math.min(.6,i[1]/Tn.d)}return e};function Jw(n){let t=n.pos,e=Ww.includes(n.icon)?.85:.5;if(n.icon==="entrance"&&Tn.shape&&!Qs[n.pos.f]){let i=1e9,r=Tn.shape.map(([c,u])=>[c*ke,u*Ve]),o=t.x*ke,l=t.z*Ve;r.forEach(([c,u],d)=>{let[f,g]=r[(d+1)%r.length],m=f-c,_=g-u,M=pn.clamp(((o-c)*m+(l-u)*_)/(m*m+_*_||1),0,1),w=c+M*m,v=u+M*_,y=Math.hypot(o-w,l-v);if(y<i){i=y;let b=Math.hypot(m,_)||1,E=_/b,T=-m/b;Zw(r,w+E*.05,v+T*.05)&&(E=-E,T=-T),n.ry=Math.atan2(E,T),t.x=w/ke,t.z=v/Ve}})}else if(n.icon==="entrance"){n.ry=null;let i=(.5-Math.abs(t.x))*ke,r=(.5-Math.abs(t.z))*Ve;t.x=pn.clamp(t.x,-.5,.5),t.z=pn.clamp(t.z,-.5,.5),i<r?t.x=Math.sign(t.x||1)*.5:t.z=Math.sign(t.z||1)*.5}else t.x=pn.clamp(t.x,-e,e),t.z=pn.clamp(t.z,-e,e)}function Tp(n){let t=n.g,e=n.pos;t.clear();let i=n.icon==="entrance",r=Xw.includes(n.icon),o=Math.max(.7,(e.w||1.7/ke)*ke),l=Math.max(.7,(e.d||1.7/Ve)*Ve),c=new de;if((Hl[n.icon]||Hl.other)(c),t.add(c),i?c.scale.setScalar(.8):(!r&&l<o*.75&&n.icon==="bedroom"&&(c.rotation.y=Math.PI/2),c.scale.setScalar(Math.min(1.15,(r?.62:.5)*Math.min(o,l)))),n.floor=null,i||(n.floor=new Ne(new In(o-.04,l-.04).rotateX(-Math.PI/2),new Vi({color:rp[n.icon]||14203020,transparent:!0,opacity:Qs[n.pos.f]?.5:.94,roughness:.9})),n.floor.position.y=.01,n.floor.receiveShadow=!0,t.add(n.floor)),!r)for(let[u,d]of[["x",-1],["x",1],["z",-1],["z",1]]){let f=u==="z"?o:l,g=u==="z"&&d===(e.z>0?-1:1),m=g?[[f*.33,-f*.335],[f*.33,f*.335]]:[[f,0]];for(let[_,M]of m){let w=u==="z"?[_,.5,.06]:[.06,.5,_],v=u==="z"?[M,.25,d*l/2]:[d*o/2,.25,M];yt(...w,st.plaster,...v,t),yt(w[0]+.02,.04,w[2]+.02,st.trim,v[0],.51,v[2],t)}}n.lb=Ap(n.label||""),n.lb.scale.multiplyScalar(.98),n.lb.position.set(0,1.05,i?.5:0),t.add(n.lb),n.solid=[...t.children],n.bub=i?Kw():$w(n.icon,o,l),n.note=null,t.add(n.bub),n.status&&m0(n)}var G_={kitchen:16742972,bedroom:5214169,pooja:16762161,toilet:6276297,living:6534508,study:10127064,garage:9214371,laundry:8829398,stairs:12946011,basement:11047290,fireplace:14832943,furnace:11891050,water:3910102,plant:6135116,other:14262364},ap=(n,t)=>new Wn({color:n,transparent:!0,opacity:t,depthTest:!1,depthWrite:!1,side:Sn});function $w(n,t,e){let i=new de,r=G_[n]||G_.other,o=new Ne(new xs(.5,56).rotateX(-Math.PI/2),ap(r,.58)),l=new Ne(new Er(.475,.5,64).rotateX(-Math.PI/2),ap(16777215,.95));return o.renderOrder=5,l.renderOrder=6,i.add(o,l),i.scale.set(t,1,e),i.position.y=.6,i}function Kw(){let n=new de,t=(r,o,l=1)=>{let c=new Ne(r.rotateX(-Math.PI/2),ap(o,l));return c.renderOrder=7,n.add(c),c};t(new xs(.42,40),727590,.55),t(new In(.62,.1),16777215).position.z=0,t(new In(.06,.58),16758062).position.set(-.29,0,-.29),t(new Er(.555,.585,28,1,0,Math.PI/2),16777215,.8).position.x=-.29,t(new In(.09,.5),16758062).position.z=.62;let i=new Gi([new ft(-.2,0),new ft(.2,0),new ft(0,-.28)]);return t(new No(i),16758062).position.z=.85,n.position.y=.62,n}var jw=(n,t)=>{let e=document.createElement("canvas");e.width=512,e.height=150;let i=e.getContext("2d");i.textAlign="center",i.lineJoin="round",i.strokeStyle="#0b1a26",i.fillStyle="#fff";for(let[l,c,u]of[[n,60,"600 58px Hind,sans-serif"],[t,122,"500 50px Hind,sans-serif"]]){i.font=u;let d=Math.min(1,490/i.measureText(l).width);i.save(),i.translate(256,c),i.scale(d,d),i.lineWidth=13,i.strokeText(l,0,0),i.fillText(l,0,0),i.restore()}let r=new bi(e);r.colorSpace=ln;let o=new Co(new Sr({map:r,depthTest:!1,transparent:!0,toneMapped:!1}));return o.renderOrder=9,o},p0=n=>{let t=n.ryT,e=((Math.atan2(Math.sin(t),-Math.cos(t))*180/Math.PI+Zl-180)%360+360)%360;return{deg:Math.round(e)%360,zone:$u[Math.round(e/45)%8]}};function Qw(n){let t=jl(n.pos,n.icon),e=t.zone==="CENTRE"?"Centre":t.zone+" "+t.deg+"\xB0";n.note?.userData.txt!==e&&(n.note&&(n.g.remove(n.note),n.note.material.map.dispose()),n.note=jw(n.label||"",e),n.note.userData.txt=e,n.g.add(n.note))}var Yu=(n,t)=>{Jw(n),n.ryT=n.icon!=="entrance"?0:n.ry!=null?n.ry:Math.abs(n.pos.z)===.5?n.pos.z>0?0:Math.PI:n.pos.x>0?Math.PI/2:-Math.PI/2,t&&(n.g.position.set(n.pos.x*ke,0,n.pos.z*Ve),n.g.rotation.y=n.ryT)},m0=n=>{n.floor&&Hu[n.status]&&n.status!=="neutral"&&(n.floor.material.emissive.set(Hu[n.status]),n.floor.material.emissiveIntensity=.42)};function Wl(n,t,e,i){let r={real:!0,icon:n,status:t,label:e,pos:Yw(n,i),g:new de,t:0};return Tp(r),Yu(r,!0),ed[r.pos.f].add(r.g),or.push(r),r}var Qo=n=>{n.g.removeFromParent();let t=or.indexOf(n);t>=0&&or.splice(t,1)},Pi=null,V_=new ul,Bu=new z,tT=new Un(new z(0,1,0),0),Xl=n=>(V_.setFromCamera(new ft(n.clientX/er*2-1,1-n.clientY/Ci*2),Br),V_.ray.intersectPlane(tT,Bu)?(Gr.worldToLocal(Bu),{x:Bu.x/ke,z:Bu.z/Ve}):null),H_=(n,t)=>{n.pos.x=t.x,n.pos.z=t.z,Yu(n)};function g0(n,t,e,i){let r={it:null,resize(c){let u=r.it;u&&(u.pos.w=pn.clamp(u.pos.w*c,.1,1),u.pos.d=pn.clamp(u.pos.d*c,.1,1),Tp(u))},end(c){return Pi===l&&(Pi=null),!c&&r.it&&Qo(r.it),r.it}},o=()=>{let c=jl(r.it.pos,n);zr=c.zone,i(c)},l={down(c){if(!r.it)return!1;let u=(c.x-r.it.pos.x)*ke,d=(c.z-r.it.pos.z)*Ve;return Math.hypot(u,d)>Math.max(44*kn,(r.it.pos.w||0)*ke/2)?!1:(l.o={x:r.it.pos.x-c.x,z:r.it.pos.z-c.z},!0)},move(c){H_(r.it,{x:c.x+l.o.x,z:c.z+l.o.z}),o()},tap(c){r.it?H_(r.it,c):r.it=Wl(n,null,t,c),o()}};return Pi=l,e&&(r.it=Wl(n,null,t,e),o()),r}var ns=new de;Gr.add(ns);for(let n=0;n<4;n++){let t=new Ne(new ti(.13,16,12),new Wn({color:16777215,depthTest:!1,transparent:!0}));t.renderOrder=8,ns.add(t)}ns.visible=!1;var fe=null,zu=()=>{ns.visible=!!fe&&fe.icon!=="entrance"&&fe.pos.f===es};function _0(n){let t=null,e=null,i=null,r=c=>{zu();let u=jl(fe.pos,fe.icon);zr=u.zone,n(fe,u,c)},o=c=>{let u=c.x*ke,d=c.z*Ve,f=30*kn,g=1e9,m=null;for(let _ of or){if(_.pos.f!==es)continue;let M=u-_.pos.x*ke,w=d-_.pos.z*Ve,v=_.icon==="entrance",y=Math.max(f,(_.pos.w||0)*ke/2),b=Math.max(f,(_.pos.d||0)*Ve/2),E=v?Math.hypot(M,w)/(f*1.5):Math.hypot(M/y,w/b);E<1&&(v?E-1:E)<g&&(g=v?E-1:E,m=_)}return m};Pi={down(c){if(t=null,i)return!1;let u=c.x*ke,d=c.z*Ve;if(fe&&ns.visible){let g=Math.hypot(fe.pos.x*ke-u,fe.pos.z*Ve-d);if(ns.children.some(m=>{let _=Math.hypot(m.position.x-u,m.position.z-d);return _<24*kn&&_<g*.8}))return t="size",e={x:Math.max(.02,Math.abs(c.x-fe.pos.x)),z:Math.max(.02,Math.abs(c.z-fe.pos.z)),w:fe.pos.w,d:fe.pos.d},!0}let f=o(c);return f?(fe=f,t="move",e={x:f.pos.x-c.x,z:f.pos.z-c.z},r(),!0):!1},move(c){fe&&(t==="move"?(fe.pos.x=c.x+e.x,fe.pos.z=c.z+e.z,Yu(fe),r()):t==="size"&&(fe.pos.w=pn.clamp(e.w*Math.abs(c.x-fe.pos.x)/e.x,.06,1),fe.pos.d=pn.clamp(e.d*Math.abs(c.z-fe.pos.z)/e.z,.06,1),Tp(fe),Yu(fe),r()))},tap(c){i?(fe=Wl(i.icon,null,i.label,c),i=null,r(!0)):(fe=null,zu(),zr=null)}};let l=()=>{for(let[c,u]of[[0,0],[-.27,.24],[.27,.24],[-.27,-.24],[.27,-.24],[0,.3],[0,-.3],[-.33,0],[.33,0]])if(!or.some(d=>d.pos.f===es&&d.icon!=="entrance"&&Math.hypot((d.pos.x-c)*ke,(d.pos.z-u)*Ve)<1))return{x:c,z:u};return{x:0,z:0}};return{add(c,u,d){let f=d?Xl(d):c==="entrance"?{x:0,z:.5}:l();f&&(fe=Wl(c,null,u,f),t="move",e={x:0,z:0},r(!0))},drag(c){let u=Xl(c);u&&fe&&Pi.move(u)},deselect(){fe=null,zu(),zr=null},remove(){fe&&Qo(fe),fe=null,zu(),zr=null}}}var v0=()=>{Pi=null,fe=null,ns.visible=!1,zr=null};var Ko=new Du(ri,new en(4,4,{type:cn,samples:4}));Ko.addPass(new Uu(Zn,Br));var x0=new Zo(new ft(256,256),.42,.6,.95);Ko.addPass(x0);Ko.addPass(new Ou);var er=1,Ci=1,As=Math.min(devicePixelRatio,innerWidth<860?1.75:2),lp={x:0,y:0},Js={x:0,y:0},kr=!1,cp=As,y0=()=>Math.min(devicePixelRatio||1,2.6),Ju=()=>{er=innerWidth,Ci=innerHeight,Br.aspect=er/Ci,cp=kr?y0():As,ri.setPixelRatio(cp),kr||Ko.setPixelRatio(As),ri.setSize(er,Ci,!1),kr||Ko.setSize(er,Ci)};addEventListener("resize",Ju);Ju();function M0(n,t){lp={x:n,y:t}}var ep=1,Is=1,kn=.03,id=!1,ir=0,sr=0,ji={x:0,z:0},S0=()=>{id=!0,Is=1,ir=sr=0},Ep=n=>{Is=pn.clamp(Is*n,.2,1.5)},zn={az:-.62,pol:1.3,w:11,h:8.6,y:2.1,x:0,z:0},hp={...zn},Yi=0,Ji=0,Xe="hero",$i=null,$s=0,Es=0,b0=.12,bn=0,qi=0,up=null,Ks=n=>(Is=1,id=!0,ir=sr=0,Object.assign(hp,{x:0,z:0,y:.4},n)),hn={hero(){Xe="hero",qi=0,Ks({az:-.62,pol:1.3,w:12.4,h:9,y:2.2}),$i=null},type(){Xe="type",qi=0,Yi=Ji=0,$i=null,Ks({az:-.5,pol:1.2,w:11,h:Ul==="condo"?9.6:8.4,y:Ul==="condo"?2.9:2})},board(){Xe="board",qi=1,Yi=Ji=0,$i=null,Ks({az:-.5,pol:.78,w:10.6,h:8.6,y:.1})},zone(n){Xe="zone",qi=1,Yi=Ji=0,$i=null;let t=$_[Ku(n)];if(!t)return hn.board();let e=dp(),i=[t[0]*Math.cos(e)+t[1]*Math.sin(e),-t[0]*Math.sin(e)+t[1]*Math.cos(e)];Ks({az:-.5+i[0]*.3,pol:.82,w:5.4,h:5,x:i[0]*1.9,z:i[1]*1.9,y:.6})},compass(){Xe="compass",qi=1,Yi=Ji=0,Ks({az:0,pol:.03,w:16.4,h:16.4,y:0})},place(n){Xe=n?"board":"place",qi=1,Yi=Ji=0,$i=null;let t=nr.filter(Bl).length;Ks(n?{az:-.5,pol:.95,w:9.8,h:6.9+(t-1)*1.7,y:.2+(t-1)*.85}:{az:0,pol:.02,w:13.7,h:13.7,y:0})},focus(n){Xe="zone",qi=1,Yi=Ji=0,$i=null;let t=(n.pos.f-Math.min(...nr.filter(Bl)))*1.75,e=dp(),i=n.pos.x*ke*.8,r=n.pos.z*Ve*.8;Ks({az:-.5,pol:.8,w:5.6,h:5.2,x:i*Math.cos(e)+r*Math.sin(e),z:-i*Math.sin(e)+r*Math.cos(e),y:.4+t})},report(){Xe="report",qi=1,Yi=Ji=0,$i=null;let n=Tn?nr.filter(Bl).length:1;Ks({az:-.75,pol:.95,w:11,h:8.2+(n-1)*1.6,y:.2+(n-1)*.85})}},w0=n=>$i=n,T0=n=>b0=n,E0=null,Ls=n=>{E0=n,up=n&&Ku(n)},dp=()=>(180-Zl)*Math.PI/180,W_={bad:3,okay:2,good:1,neutral:0},sd=n=>{let t=n.items.map(e=>e.status).filter(Boolean).sort((e,i)=>W_[i]-W_[e])[0];n.want=t?1:0,t&&(n.b.uniforms.c.value.set(Hu[t]),n.m.userData.c=new jt(Hu[t]))},Ap=n=>{let t=document.createElement("canvas"),e=t.getContext("2d"),i="600 44px Hind,sans-serif";e.font=i;let r=Math.ceil(e.measureText(n).width)+56;t.width=r,t.height=76,e.font=i,e.fillStyle="#fbf7ef",e.beginPath(),e.roundRect(2,2,r-4,72,36),e.fill(),e.fillStyle="#142630",e.textBaseline="middle",e.fillText(n,28,41);let o=new bi(t);o.colorSpace=ln;let l=new Co(new Sr({toneMapped:!1,map:o,depthTest:!1,transparent:!0,color:14211288}));return l.renderOrder=9,l.scale.set(r/76*.42,.42,1),l.userData.r=r/76,l};function rd(n,t,e,i,r){if(Tn&&r)return Wl(n,e,i,r);let o=ql[Ku(t)];if(o&&rp[n]&&o.m.color.set(rp[n]),o&&i&&o.items.filter(d=>d.tag).length<3){var l=Ap(i);o.g.add(l),l.position.y=1.95+o.items.filter(d=>d.tag).length*.46}if(!o)return null;let c=new de;(Hl[n]||Hl.other)(c),c.userData.t=0,c.scale.setScalar(.001),o.g.add(c);let u={g:c,status:e,z:o,tag:l};return o.items.push(u),o.items.forEach((d,f)=>{let g=o.items.length;d.s=g===1?1.05:g===2?.66:.52,d.px=g===1?0:f%2?.48:-.48,d.pz=g<3?0:f%4<2?-.48:.48}),sd(o),u}var Cp=(n,t)=>{n&&(n.status=t,n.real?m0(n):sd(n.z))},Pp=(n,t)=>{let e=ql[Ku(n)];e&&(e.items.push({status:t,z:e}),sd(e))},A0=n=>{n?.real?Qo(n):n&&(n.z.items=n.z.items.filter(t=>t!==n),n.g&&n.z.g.remove(n.g),n.tag&&n.z.g.remove(n.tag),sd(n.z))},Rp=()=>([...or].forEach(Qo),Object.values(ql).forEach(n=>{n.items.forEach(t=>{t.g&&n.g.remove(t.g),t.tag&&n.g.remove(t.tag)}),n.items=[],n.want=0})),Ki=null,Ps=new Map,zl=!1,kl=0,Yo=null,Cs=null,fp=(n,t)=>{let e=Xe==="place"?0:zn.az+Yi,i=kn*(Xe==="place"?1:1.2);ji.x=pn.clamp(ji.x-(n*Math.cos(e)+t*Math.sin(e))*i,-6,6),ji.z=pn.clamp(ji.z-(-n*Math.sin(e)+t*Math.cos(e))*i,-6,6)};Jo.addEventListener("pointerdown",n=>{if(id=!1,ir=sr=0,Ps.set(n.pointerId,n),Jo.setPointerCapture(n.pointerId),Ps.size===2){let[e,i]=[...Ps.values()];kl=Math.hypot(e.clientX-i.clientX,e.clientY-i.clientY),Yo=[(e.clientX+i.clientX)/2,(e.clientY+i.clientY)/2],zl=!1,Ki=Cs=null;return}let t=Pi&&Xe==="place"&&Xl(n);zl=!!(t&&Pi.down(t)),Cs=zl?null:[n.clientX,n.clientY],Ki=[n.clientX,n.clientY]});Jo.addEventListener("wheel",n=>{Is=pn.clamp(Is*(1+n.deltaY*.001),.2,1.5)},{passive:!0});Jo.addEventListener("pointermove",n=>{if(Ps.has(n.pointerId)&&Ps.set(n.pointerId,n),Ps.size===2){let[t,e]=[...Ps.values()],i=Math.hypot(t.clientX-e.clientX,t.clientY-e.clientY);kl&&(Is=pn.clamp(Is*kl/i,.2,1.5)),kl=i;let r=[(t.clientX+e.clientX)/2,(t.clientY+e.clientY)/2];Yo&&Xe!=="compass"&&fp(r[0]-Yo[0],r[1]-Yo[1]),Yo=r;return}if(zl){let t=Xl(n);t&&Pi.move(t);return}if(!(!Ki||Xe==="compass")){if(Cs&&Math.hypot(n.clientX-Cs[0],n.clientY-Cs[1])>9&&(Cs=null),Xe==="place"){Cs||(ir=n.clientX-Ki[0],sr=n.clientY-Ki[1],fp(ir,sr)),Ki=[n.clientX,n.clientY];return}Yi-=(n.clientX-Ki[0])*.007,Ji=pn.clamp(Ji-(n.clientY-Ki[1])*.004,-.6,.4),Ki=[n.clientX,n.clientY]}});for(let n of["pointerup","pointercancel"])Jo.addEventListener(n,t=>{if(n==="pointerup"&&Cs&&Pi&&Xe==="place"){let e=Xl(t);e&&Pi.tap(e)}Ps.delete(t.pointerId),kl=0,zl=!1,Ki=Cs=Yo=null});var np=new Cr,qo=new Ae,X_=new fi,eT=new Si,Z_=new z,q_=new z(1,1,1),nT=new jt(0),ip=new jt,Dl=0,iT=0,Y_=!1,J_=n=>1+2.4*Math.pow(n-1,3)+1.4*Math.pow(n-1,2);ri.setAnimationLoop(n=>{np.update(n);let t=np.getDelta(),e=Math.min(t,.12),i=np.getElapsed(),r=Ts?1:1-Math.exp(-e*3.2);js.time.value=i,n0.value.copy(Rs.matrixWorld).invert(),Es+=(b0-Es)*r*.5,js.dawn.value=Es;let o=.055+Es*.4;js.sun.value.set(.95,o,-.5).normalize(),ts.position.copy(js.sun.value).multiplyScalar(16),ts.position.y=Math.max(ts.position.y,5)+3,ts.intensity=.7+Es*3,e0.intensity=.22+Es*.4,Math.abs(Es-t0)>.05&&Aw(),Zn.environmentIntensity=1.15,j_++,mp.intensity=(Y_?.25:1)*(1-Es*.7)*14*(.94+.06*Math.sin(i*9)),bn+=(qi-bn)*r*.9;{let b=dp()-Rs.rotation.y;b=Math.atan2(Math.sin(b),Math.cos(b)),Rs.rotation.y+=b*r}for(let[b,E]of Object.entries(Jl))E!==op&&(E.walls.visible=E.roof.visible=!1);let{roof:l,walls:c}=op;oi.scale.y=1-bn*.45,l.position.y=bn*9,l.rotation.y=bn*1.3,l.scale.setScalar(Math.max(.001,1-bn*bn)),l.visible=bn<(Tn?.4:.9),c.scale.y=Math.max(.001,1-bn),c.visible=bn<(Tn?.4:.9),Or+=((Tn&&qi?1:0)-Or)*r;let u=!!Tn&&Or>.35;jo.visible=Gr.visible=u,Mp.opacity=Sp.opacity=pn.clamp((Or-.35)/.5,0,1),Iw.visible=Lw.visible=oi.visible=!u;for(let b of s0)b.visible=!u;if(!u)for(let b of Dw){let E=b.userData.sway;b.rotation.z=Math.sin(i*.9+E)*.012,b.rotation.x=Math.sin(i*.7+E*2)*.01}Ol.material.uniforms.px.value=As,Ol.material.uniforms.a.value=1-.8*Or,Vl.scale.setScalar(1-.2*Or),Vl.position.y=-.5+.42*Or,Y_=u;{let b=up&&Tn?E0:zr,E=b&&b!=="CENTRE";Fl.material.opacity+=((E?.34:0)-Fl.material.opacity)*r*2,E&&(Fl.rotation.y=-Xu[b]*Math.PI/180)}let d=Xe==="place"&&zn.pol<.12&&!!Tn;kr=d,Vu.top.value+=((d?1:0)-Vu.top.value)*Math.min(1,e*7),Vu.cr.value=d?99:6.75,rr.visible=Wu.visible=Ol.visible=ku.visible=Gu.visible=!d;{let b=Math.min(...nr.filter(Bl));for(let E of nr){let T=ed[E],N=Bl(E);T.visible=N;let C=Xe==="place"?0:(E-b)*1.75*bn;T.position.y+=(C-T.position.y)*r;let x=T.userData;if(!x.plate)continue;x.plate.visible=x.wall.visible=!d||E===es;let A=!!Qs[E];x.plate.material.opacity=A?.93:d?.13:E===b?.16:.34}if(tr){tr.position.set(0,.3,Ve/2+(d?20*kn:.6));let E=d?17*kn:.42;tr.scale.set(E*tr.userData.r,E,1)}}for(let b of or){b.t=Ts?1:Math.min(1,b.t+e*2.2);let E=b.pos.f===es,T=b.g,N=Ts?1:Math.min(1,e*20),C=b.icon==="entrance";T.position.x+=(b.pos.x*ke-T.position.x)*N,T.position.z+=(b.pos.z*Ve-T.position.z)*N,T.position.y=d?0:(1-b.t)*(1-b.t)*3;{let x=b.ryT-T.rotation.y;x=Math.atan2(Math.sin(x),Math.cos(x)),T.rotation.y+=x*N}if(T.scale.setScalar(Math.max(.001,J_(b.t))),b.solid.forEach(x=>x.visible=!d),b.bub.visible=d,b.lb.material.opacity=bn,d){Qw(b),C||b.bub.scale.set(Math.max(b.pos.w*ke,46*kn),1,Math.max(b.pos.d*Ve,46*kn)),b.fade=(b.fade??1)+((E?1:.2)-(b.fade??1))*Math.min(1,e*10),b.bub.traverse(A=>{A.material&&(A.material.userData.o??=A.material.opacity,A.material.opacity=A.material.userData.o*b.fade*(b===fe&&A.renderOrder===5?1.25:1))}),b.note.material.opacity=E?1:0;let x=(C?104:Math.max(92,Math.min(150,b.pos.w*ke/kn*1.05)))*kn;if(b.note.scale.set(x,x*.293,1),C){let A=54*kn;b.bub.scale.setScalar(A),b.note.position.set(0,.7,-A*.78)}else b.note.position.set(0,.7,0)}b.note&&(b.note.visible=d)}ns.visible=d&&!!fe&&fe.icon!=="entrance"&&fe.pos.f===es,ri.shadowMap.autoUpdate=!d,fe&&ns.visible&&ns.children.forEach((b,E)=>{b.position.set(fe.g.position.x+(E%2?1:-1)*Math.max(fe.pos.w*.3535*ke,27*kn),.66,fe.g.position.z+(E>>1?1:-1)*Math.max(fe.pos.d*.3535*Ve,27*kn)),b.scale.setScalar(Math.max(.01,8*kn/.13))}),ep+=(Is-ep)*(Ts?1:Math.min(1,e*14)),id?(ji.x-=ji.x*Math.min(1,e*8),ji.z-=ji.z*Math.min(1,e*8)):!Ps.size&&(Math.abs(ir)>.2||Math.abs(sr)>.2)&&(fp(ir,sr),ir*=.92,sr*=.92);for(let[b,E]of Object.entries(ql)){E.g.visible=!u&&bn>.08,E.glow+=(E.want-E.glow)*r;let T=E.items.some(C=>C.g);E.build+=((T?1:0)-E.build)*(Ts?1:Math.min(1,e*3)),E.rw.visible=E.build>.02,E.rw.scale.y=Math.max(.01,E.build),E.top.material.opacity=1-E.build,E.top.visible=E.build<.98;let N=up===b;E.lift+=((N?.28:0)-E.lift)*(Ts?1:Math.min(1,e*10)),E.g.position.y=.1+E.lift+bn*.02,E.b.uniforms.a.value=(E.glow*(.26+.05*Math.sin(i*2+E.g.position.x))+(N?.25:0))*bn,N&&!E.want&&E.b.uniforms.c.value.set(16762204),ip.copy(E.m.userData.c||nT).multiplyScalar(E.glow*.55),N&&ip.addScalar(.12),E.m.emissive.copy(ip);for(let C of E.items)if(C.g){let x=C.g.userData;x.t=Ts?1:Math.min(1,x.t+e*1.15),C.g.scale.setScalar(Math.max(.001,J_(x.t)*C.s)),C.g.position.set(C.px,.08+(1-x.t)*(1-x.t)*5,C.pz),C.g.rotation.y=(1-x.t)*3-.35,x.spin&&(x.spin.rotation.y=i),C.tag&&(C.tag.material.opacity=bn*pn.clamp(x.t*3-2,0,1))}}if(Xe==="compass"&&$i!=null){let b=($i*Math.PI/180-$s)%(2*Math.PI);b>Math.PI&&(b-=2*Math.PI),b<-Math.PI&&(b+=2*Math.PI),$s+=b*(Ts?1:Math.min(1,e*9))}else Xe!=="compass"&&($s=Math.atan2(Math.sin($s),Math.cos($s)),$s+=-$s*r);ar.rotation.y=$s,Fw(.45+.55*bn);for(let b of["pol","w","h","x","y","z"])zn[b]+=(hp[b]-zn[b])*r;{let b=hp.az-zn.az;zn.az+=b*r}let f=Ts||Xe==="compass"||Xe==="place"?0:Math.sin(i*.16)*(Xe==="hero"?.28:.12),g=zn.az+Yi+f,m=pn.clamp(zn.pol+Ji,.02,1.45);Js.x+=(lp.x-Js.x)*r,Js.y+=(lp.y-Js.y)*r;let _=er-Js.x,M=Ci-Js.y,w=ep*Math.max(zn.w/(.689*_/Ci),zn.h/(.689*M/Ci)),v=zn.x+ji.x,y=zn.z+ji.z;kn=w*.689/Ci,Br.position.set(v+Math.sin(g)*Math.sin(m)*w,zn.y+Math.cos(m)*w,y+Math.cos(g)*Math.sin(m)*w),Br.lookAt(v,zn.y,y),Br.setViewOffset(er,Ci,Js.x/2,Js.y/2,er,Ci),Gw.forEach(([b,E,T])=>{let N=-.52+Math.sin(i*1.1+T)*.03,C=Math.sin(i*.1+T)*.6;qo.makeTranslation(b+C,N,E),Gu.setMatrixAt(T,qo),qo.compose(Z_.set(b+C,N+.13+0,E),X_.identity(),q_),ku.setMatrixAt(T,qo)}),ku.instanceMatrix.needsUpdate=Gu.instanceMatrix.needsUpdate=!0,Vw.forEach((b,E)=>{b[1]-=e*.35,b[1]<-.5&&(b[1]=8.5),qo.compose(Z_.set(b[0]+Math.sin(i*.5+b[3])*.7,b[1],b[2]+Math.cos(i*.4+b[3])*.5),X_.setFromEuler(eT.set(i+b[3],i*.7+b[3],b[3])),q_),Zu.setMatrixAt(E,qo)}),Zu.instanceMatrix.needsUpdate=!0,++iT>60&&!kr&&document.visibilityState==="visible"&&t<.5&&(Dl+=t>.026?1:-1,Dl=Math.max(Dl,0),Dl>50&&(Dl=0,sp&&As<1.5?sp=!1:As>1.1?(As=Math.max(1,As-.35),Ju()):x0.enabled=!1)),cp!==(kr?y0():As)&&Ju(),kr?(ri.setRenderTarget(null),ri.setClearColor(793896,1),ri.render(Zn,Br)):Ko.render(e)});var ta=ox(P0(),1);async function R0(n,t){let e=await fetch("https://photon.komoot.io/api/?limit=6&lang=en&q="+encodeURIComponent(n),{signal:t});if(!e.ok)throw Error("search");let i=new Set;return(await e.json()).features.map(r=>{let o=r.properties,l=[o.housenumber,o.street].filter(Boolean).join(" ")||o.name||"",c=[o.city||o.town||o.village||o.county,o.state,o.postcode,o.country].filter(Boolean).join(", ");return{line:l,rest:c,lat:r.geometry.coordinates[1],lon:r.geometry.coordinates[0]}}).filter(r=>{let o=r.line+r.rest;return!r.line||i.has(o)?!1:(i.add(o),!0)})}function I0(n,t,e,i=19){let r=ta.default.map(n,{zoomControl:!1,attributionControl:!0,minZoom:14,maxZoom:21,zoomSnap:.25,scrollWheelZoom:"center",touchZoom:"center",doubleClickZoom:"center"}).setView([t,e],19.5);return r.attributionControl.setPrefix(!1),ta.default.control.zoom({position:"topright"}).addTo(r),ta.default.tileLayer("https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}?blankTile=false",{maxNativeZoom:i,maxZoom:21,attribution:"Imagery: Esri, Maxar, Earthstar Geographics"}).addTo(r),new ResizeObserver(()=>r.invalidateSize()).observe(n),r}var L0=(n,t,e)=>`https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/${n}/${e}/${t}?blankTile=false`,N0=(n,t,e)=>{let i=2**e,r=n*Math.PI/180;return[(t+180)/360*i,(1-Math.log(Math.tan(r)+1/Math.cos(r))/Math.PI)/2*i]},ad=(n,t)=>156543.03392*Math.cos(n*Math.PI/180)/2**t;async function Ip(n,t){for(let e of[21,20,19,18])try{let[i,r]=N0(n,t,e);if((await fetch(L0(e,Math.floor(i),Math.floor(r)))).ok)return e}catch{}return 17}async function Lp(n,t,e){let r=document.createElement("canvas");r.width=r.height=2048;let o=r.getContext("2d");o.fillStyle="#39483a",o.fillRect(0,0,2048,2048),o.imageSmoothingQuality="high";let l=await Ip(n,t),c=0;for(let u of[Math.min(l,18),l]){let[d,f]=N0(n,t,u),g=e/ad(n,u)/256,m=2048/(2*g),_=[];for(let M=Math.floor(d-g);M<=Math.floor(d+g);M++)for(let w=Math.floor(f-g);w<=Math.floor(f+g);w++)_.push(fetch(L0(u,M,w)).then(async v=>{if(!v.ok)return;let y=await createImageBitmap(await v.blob());o.drawImage(y,(M-d+g)*m,(w-f+g)*m,m+1,m+1),c++}).catch(()=>{}));await Promise.all(_)}if(!c)throw Error("imagery");return r}var D0=(n,t)=>{let e=111320*Math.cos(n*Math.PI/180);return{to:(i,r)=>[(r-t)*e,(i-n)*110574],back:(i,r)=>[n+r/110574,t+i/e]}},rT=(n,t=0,e=0)=>{let i=!1;for(let r=0,o=n.length-1;r<n.length;o=r++){let[l,c]=n[r],[u,d]=n[o];c>e!=d>e&&t<(u-l)*(e-c)/(d-c)+l&&(i=!i)}return i},U0=([n,t],[e,i])=>{let r=e-n,o=i-t,l=Math.max(0,Math.min(1,-(n*r+t*o)/(r*r+o*o||1)));return[n+l*r,t+l*o]},oT=n=>rT(n)?0:Math.min(...n.map((t,e)=>Math.hypot(...U0(t,n[(e+1)%n.length]))));async function O0(n,t,e=""){let i=D0(n,t),r=fetch("https://overpass-api.de/api/interpreter",{method:"POST",signal:AbortSignal.timeout(12e3),body:new URLSearchParams({data:`[out:json][timeout:10];(way(around:40,${n},${t})[building];way(around:90,${n},${t})[highway~"^(residential|tertiary|secondary|primary|unclassified|living_street|service)$"];);out tags geom;`})}).then(T=>T.json()).then(T=>T.elements).catch(()=>[]),o=fetch("https://services.arcgis.com/P3ePLMYs2RVChkJx/arcgis/rest/services/MSBFP2/FeatureServer/0/query?"+new URLSearchParams({geometry:`${t},${n}`,geometryType:"esriGeometryPoint",inSR:4326,outSR:4326,distance:40,units:"esriSRUnit_Meter",spatialRel:"esriSpatialRelIntersects",returnGeometry:!0,outFields:"",f:"geojson"}),{signal:AbortSignal.timeout(12e3)}).then(T=>T.json()).then(T=>T.features||[]).catch(()=>[]),[l,c]=await Promise.all([r,o]),d=[...l.filter(T=>T.tags?.building&&T.geometry).map(T=>T.geometry.map(N=>i.to(N.lat,N.lon))),...c.map(T=>(T.geometry.type==="MultiPolygon"?T.geometry.coordinates[0]:T.geometry.coordinates)[0].map(([N,C])=>i.to(C,N)))].map(T=>T.slice(0,-1)).filter(T=>T.length>2).map(T=>({P:T,d:oT(T)})).filter(T=>T.d<30).sort((T,N)=>T.d-N.d)[0]?.P;if(!d)return null;let f=null;d.forEach((T,N)=>{let C=d[(N+1)%d.length],x=Math.atan2(C[1]-T[1],C[0]-T[0]),A=Math.cos(x),O=Math.sin(x),D=d.map(([K,J])=>K*A+J*O),W=d.map(([K,J])=>-K*O+J*A),H=Math.min(...D),V=Math.max(...D),Z=Math.min(...W),j=Math.max(...W),Y=(V-H)*(j-Z);if(!f||Y<f.A-1e-6){let K=(H+V)/2,J=(Z+j)/2;f={A:Y,t:x,w:V-H,h:j-Z,cx:K*A-J*O,cy:K*O+J*A}}});let g=l.filter(T=>T.tags?.highway&&T.geometry).map(T=>{let N=T.geometry.map(x=>{let[A,O]=i.to(x.lat,x.lon);return[A-f.cx,O-f.cy]}),C=N.slice(1).map((x,A)=>U0(N[A],x)).sort((x,A)=>Math.hypot(...x)-Math.hypot(...A))[0];return C&&{n:C,d:Math.hypot(...C)+(T.tags.highway==="service"?60:0)-(e&&T.tags.name&&e.toLowerCase().includes(T.tags.name.toLowerCase())?80:0)}}).filter(Boolean).sort((T,N)=>T.d-N.d),m=90-f.t*180/Math.PI,_=g[0]?Math.atan2(...g[0].n)*180/Math.PI:180,M=(T,N)=>Math.abs(((T-N)%360+540)%360-180),w=[0,1,2,3].sort((T,N)=>M(m+T*90,_)-M(m+N*90,_))[0],v=((m+w*90)%360+360)%360,y=w%2===0,[b,E]=i.back(f.cx,f.cy);return{lat:b,lon:E,front:v,road:!!g[0],w:y?f.h:f.w,d:y?f.w:f.h,poly:d.map(T=>i.back(...T))}}function F0(n,t){let e=D0(t.lat,t.lon),i=(t.front-180)*Math.PI/180;return n.map(([r,o])=>{let[l,c]=e.to(r,o),u=-c;return[+((l*Math.cos(i)+u*Math.sin(i))/t.w).toFixed(3),+((-l*Math.sin(i)+u*Math.cos(i))/t.d).toFixed(3)]})}var Vr={step:5,w:72,d:[128.4,122.2,116.2,110.6,105.2,100,95.1,90.3,85.7,81.2,76.9,72.7,68.5,64.5,60.5,56.5,52.6,48.7,44.9,41.1,37.3,33.5,29.7,26,22.3,18.5,14.8,11.1,7.3,3.6,-.2,-4.1,-7.9,-11.8,-15.8,-19.8,-23.9,-28.1,-32.3,-36.5,-40.9,-45.3,-49.7,-54.2,-58.8,-63.4,-68.1,-72.9,-77.7,-82.6,-87.6,-92.7,-97.9,-103.2,-108.6,-114.3,-120.1,-126.1,-132.3,-138.7,-145.4,-152.2,-159.4,-166.6,-174.1,178.4,170.8,163.3,155.9,148.6,141.6,134.8,109.6,103.6,98.2,93.2,88.6,84.3,80.2,76.4,72.7,69.2,65.8,62.4,59.1,55.8,52.5,49.2,45.8,42.5,39.2,35.8,32.5,29.1,25.8,22.5,19.1,15.8,12.6,9.3,6,2.7,-.6,-4,-7.4,-10.9,-14.5,-18.2,-22,-25.9,-29.9,-33.9,-38.1,-42.3,-46.6,-50.9,-55.3,-59.7,-64.1,-68.6,-73.1,-77.7,-82.3,-87,-91.9,-96.8,-102,-107.4,-113,-119,-125.5,-132.5,-140.1,-148.4,-157.4,-167.2,-177.5,171.8,161.1,150.7,140.9,131.9,123.7,116.3,85.9,81.6,77.9,74.5,71.3,68.5,65.8,63.2,60.7,58.3,55.9,53.5,51,48.5,45.9,43.2,40.4,37.5,34.5,31.5,28.4,25.3,22.1,19,16,13,10,7.1,4.2,1.3,-1.6,-4.5,-7.5,-10.7,-13.9,-17.3,-20.9,-24.6,-28.4,-32.4,-36.4,-40.6,-44.7,-48.9,-53.1,-57.2,-61.4,-65.5,-69.6,-73.7,-77.8,-81.9,-86,-90.2,-94.6,-99.2,-104,-109.3,-115.2,-122,-130.1,-140,-152.5,-168.1,173.5,154.3,137.1,123.1,112.1,103.5,96.5,90.8,64.2,62.2,60.2,58.4,56.7,55.1,53.5,52,50.6,49.1,47.6,46.1,44.4,42.6,40.6,38.5,36.1,33.6,30.9,28,25,21.9,18.9,15.8,12.8,9.9,7.1,4.4,1.8,-.7,-3.1,-5.6,-8.2,-11,-13.9,-17,-20.4,-23.9,-27.7,-31.6,-35.6,-39.6,-43.7,-47.8,-51.7,-55.6,-59.4,-63.1,-66.7,-70.1,-73.5,-76.7,-79.9,-82.9,-86,-89,-92.1,-95.2,-98.6,-102.4,-107,-113.7,-126.7,-172,112.6,91.6,83.3,78.2,74.5,71.5,68.8,66.4,48.9,48.2,47.4,46.5,45.6,44.8,43.9,43.1,42.4,41.6,40.8,39.9,39,37.8,36.4,34.7,32.7,30.5,28,25.2,22.2,19.1,15.8,12.6,9.5,6.5,3.8,1.2,-1.1,-3.3,-5.3,-7.4,-9.5,-11.8,-14.4,-17.2,-20.3,-23.7,-27.4,-31.3,-35.2,-39.2,-43.2,-47.1,-50.8,-54.4,-57.8,-61,-63.9,-66.6,-69,-71.1,-73,-74.6,-75.8,-76.6,-76.7,-76.1,-74.1,-69.8,-61.5,-45.2,-17.3,12.2,30.6,40.3,45.3,48,49.3,49.8,49.8,49.5,38.8,38.7,38.5,38.1,37.6,37.1,36.7,36.2,35.9,35.5,35.2,34.8,34.3,33.6,32.7,31.5,29.9,27.9,25.5,22.8,19.7,16.4,12.9,9.4,6.1,2.9,0,-2.5,-4.7,-6.6,-8.2,-9.8,-11.4,-13.2,-15.3,-17.7,-20.5,-23.8,-27.3,-31.1,-35,-39,-42.8,-46.5,-50,-53.2,-56,-58.6,-60.8,-62.6,-64,-64.9,-65.3,-65.2,-64.3,-62.5,-59.4,-54.8,-48.1,-38.9,-27.1,-13.8,-.6,10.6,19.4,25.8,30.4,33.7,35.9,37.3,38.2,38.7,31.9,32.1,32.1,31.9,31.7,31.4,31.1,30.8,30.6,30.4,30.3,30.2,30,29.7,29.2,28.4,27.1,25.4,23.2,20.4,17.3,13.7,9.9,6.1,2.4,-1.1,-4.1,-6.7,-8.8,-10.4,-11.7,-12.8,-13.9,-15.1,-16.6,-18.5,-20.9,-23.9,-27.2,-30.9,-34.7,-38.5,-42.2,-45.6,-48.7,-51.5,-53.8,-55.6,-57,-57.9,-58.1,-57.8,-56.8,-54.9,-52.1,-48.3,-43.2,-36.8,-29.4,-21.1,-12.7,-4.5,3,9.5,15,19.4,23,25.9,28,29.6,30.8,31.5,26.9,27.2,27.3,27.3,27.1,27,26.7,26.5,26.3,26.2,26.2,26.1,26.1,26,25.8,25.2,24.3,22.8,20.7,18,14.7,10.9,6.8,2.6,-1.5,-5.2,-8.4,-11,-13,-14.5,-15.5,-16.3,-16.9,-17.5,-18.3,-19.6,-21.4,-23.9,-26.9,-30.3,-33.9,-37.5,-40.9,-44,-46.7,-48.9,-50.6,-51.7,-52.3,-52.2,-51.4,-49.9,-47.6,-44.4,-40.4,-35.6,-30.1,-24,-17.8,-11.7,-6,-.7,4.1,8.4,12.3,15.6,18.5,20.9,22.8,24.4,25.5,26.3,23,23.3,23.5,23.5,23.5,23.4,23.2,23,22.8,22.7,22.6,22.6,22.6,22.5,22.4,22,21.3,20,18,15.3,12,8,3.6,-.9,-5.2,-9.2,-12.4,-15,-16.9,-18.3,-19.1,-19.6,-19.9,-20.1,-20.3,-20.8,-21.8,-23.5,-25.9,-28.9,-32.1,-35.4,-38.4,-41.1,-43.3,-45,-46.1,-46.5,-46.3,-45.3,-43.7,-41.3,-38.3,-34.5,-30.1,-25.3,-20.3,-15.4,-10.7,-6.4,-2.5,1.1,4.4,7.5,10.3,12.9,15.3,17.3,19.1,20.5,21.6,22.4,19.8,20.2,20.4,20.5,20.5,20.4,20.3,20.1,19.9,19.7,19.5,19.4,19.4,19.3,19.2,18.9,18.3,17.1,15.2,12.6,9.1,5,.4,-4.3,-8.7,-12.6,-15.8,-18.3,-20.1,-21.2,-22,-22.3,-22.4,-22.3,-22,-21.7,-21.7,-22.4,-23.9,-26,-28.7,-31.4,-34.1,-36.4,-38.2,-39.4,-40,-40,-39.2,-37.7,-35.6,-32.8,-29.5,-25.7,-21.6,-17.4,-13.3,-9.5,-6.1,-3.2,-.5,1.9,4.2,6.5,8.8,10.9,12.9,14.6,16.2,17.5,18.5,19.3,17.3,17.6,17.8,17.9,17.9,17.9,17.8,17.7,17.4,17.2,17,16.8,16.6,16.5,16.4,16.1,15.5,14.4,12.5,9.8,6.3,2.1,-2.6,-7.3,-11.7,-15.4,-18.4,-20.7,-22.2,-23.2,-23.8,-24,-23.9,-23.5,-22.6,-21.5,-20.5,-20,-20.3,-21.4,-23.2,-25.4,-27.6,-29.6,-31.2,-32.3,-32.7,-32.5,-31.5,-29.9,-27.7,-25.1,-22,-18.6,-15.1,-11.6,-8.3,-5.5,-3.1,-1.2,.6,2.2,3.9,5.7,7.5,9.3,11,12.6,14,15.2,16.1,16.8,15.2,15.5,15.6,15.7,15.7,15.7,15.7,15.6,15.4,15.1,14.8,14.6,14.3,14.1,14,13.7,13,11.9,10,7.3,3.7,-.6,-5.2,-9.7,-13.9,-17.5,-20.2,-22.2,-23.4,-24.1,-24.5,-24.4,-24,-23.1,-21.7,-19.9,-18,-16.4,-15.5,-15.5,-16.3,-17.9,-19.7,-21.6,-23.3,-24.5,-25,-24.9,-24.1,-22.7,-20.8,-18.6,-16,-13.2,-10.3,-7.4,-4.9,-2.8,-1.2,0,1.1,2.2,3.4,4.9,6.4,7.9,9.5,10.9,12.2,13.3,14.2,14.8,13.5,13.7,13.8,13.8,13.9,13.9,13.8,13.8,13.6,13.3,13,12.7,12.4,12.2,12,11.6,11,9.8,7.8,5,1.4,-2.8,-7.3,-11.6,-15.6,-18.8,-21.2,-22.8,-23.8,-24.1,-24,-23.5,-22.6,-21.2,-19.3,-17,-14.6,-12.3,-10.7,-9.8,-9.9,-10.7,-12.2,-13.9,-15.7,-17.1,-17.9,-18.1,-17.7,-16.7,-15.3,-13.5,-11.5,-9.2,-6.9,-4.6,-2.6,-1.1,0,.7,1.3,2,2.9,4.1,5.4,6.9,8.3,9.6,10.8,11.8,12.6,13.2,12.2,12.3,12.3,12.3,12.3,12.3,12.3,12.2,12.1,11.8,11.5,11.2,10.9,10.7,10.4,10,9.3,8,6,3.2,-.4,-4.5,-8.8,-12.9,-16.5,-19.4,-21.5,-22.8,-23.3,-23.2,-22.6,-21.6,-20.1,-18.2,-16,-13.6,-11,-8.7,-6.8,-5.5,-5,-5.3,-6.3,-7.8,-9.5,-11,-12.1,-12.6,-12.5,-12,-11,-9.8,-8.2,-6.5,-4.6,-2.7,-1.2,-.1,.6,.9,1.2,1.6,2.3,3.3,4.6,5.9,7.3,8.6,9.7,10.7,11.5,12,11.2,11.3,11.2,11.1,11,11,11,10.9,10.8,10.6,10.3,10,9.7,9.5,9.2,8.7,8,6.6,4.5,1.6,-1.9,-5.9,-9.9,-13.7,-17,-19.6,-21.3,-22.2,-22.3,-21.7,-20.6,-19,-17.1,-15,-12.7,-10.3,-8,-5.9,-4.1,-2.7,-1.8,-1.7,-2.3,-3.5,-5.1,-6.5,-7.7,-8.4,-8.6,-8.4,-7.8,-7,-5.9,-4.6,-3.1,-1.6,-.4,.4,.8,.9,.9,1.1,1.6,2.6,3.8,5.1,6.4,7.7,8.8,9.8,10.6,11,10.5,10.5,10.3,10.2,10.1,10,10,10,9.9,9.7,9.4,9.1,8.9,8.6,8.3,7.8,6.9,5.4,3.2,.3,-3.1,-6.9,-10.7,-14.2,-17.1,-19.3,-20.7,-21.2,-20.9,-19.8,-18.3,-16.3,-14.2,-11.9,-9.7,-7.6,-5.6,-3.8,-2.2,-.8,.1,.5,.2,-.7,-2,-3.4,-4.6,-5.4,-5.7,-5.8,-5.5,-5,-4.3,-3.3,-2.1,-1,0,.5,.7,.6,.4,.5,.9,1.8,3,4.3,5.6,6.9,8.1,9.1,9.9,10.3,10,9.9,9.7,9.5,9.4,9.3,9.3,9.3,9.2,9.1,8.9,8.6,8.3,8,7.6,7,6,4.4,2.2,-.7,-4.1,-7.7,-11.2,-14.3,-16.9,-18.8,-19.8,-19.9,-19.3,-17.9,-16.1,-13.9,-11.6,-9.4,-7.3,-5.4,-3.8,-2.3,-.9,.3,1.3,1.8,1.7,1,-.1,-1.3,-2.4,-3.2,-3.6,-3.8,-3.8,-3.5,-3.1,-2.4,-1.6,-.7,0,.4,.3,.1,-.2,-.3,.1,.9,2.1,3.4,4.8,6.1,7.3,8.4,9.3,9.8,9.6,9.6,9.4,9.2,9,8.9,9,9,9,8.9,8.7,8.4,8.1,7.7,7.2,6.5,5.3,3.6,1.2,-1.6,-4.9,-8.3,-11.5,-14.3,-16.6,-18.1,-18.8,-18.6,-17.6,-16.1,-14.1,-11.8,-9.6,-7.4,-5.4,-3.8,-2.4,-1.1,0,1.1,2,2.5,2.6,2.1,1.2,.2,-.8,-1.6,-2.1,-2.4,-2.5,-2.4,-2.2,-1.8,-1.2,-.6,-.2,0,-.2,-.6,-1,-1.1,-.8,0,1.1,2.4,3.8,5.2,6.5,7.7,8.7,9.3,9.2,9.2,9.1,9,8.9,8.8,8.9,9,9.1,9,8.8,8.5,8.1,7.7,7.1,6.1,4.8,2.9,.4,-2.5,-5.6,-8.8,-11.7,-14.3,-16.2,-17.3,-17.7,-17.2,-16.1,-14.4,-12.4,-10.2,-7.9,-5.9,-4,-2.5,-1.3,-.2,.7,1.7,2.5,3.1,3.2,2.8,2.1,1.2,.3,-.4,-.9,-1.2,-1.4,-1.5,-1.5,-1.3,-1,-.6,-.4,-.5,-.8,-1.3,-1.8,-2,-1.8,-1.1,-.1,1.3,2.7,4.1,5.6,6.9,8,8.7,8.6,8.9,9,8.9,8.9,9,9.2,9.3,9.5,9.4,9.3,8.9,8.5,7.9,7.1,6,4.4,2.3,-.3,-3.2,-6.3,-9.3,-12,-14.2,-15.7,-16.5,-16.6,-15.9,-14.6,-12.9,-11,-8.8,-6.7,-4.7,-3,-1.6,-.4,.5,1.3,2.2,2.9,3.4,3.6,3.4,2.8,2,1.2,.5,0,-.3,-.5,-.7,-.8,-.8,-.8,-.7,-.7,-1,-1.5,-2.1,-2.7,-3.1,-3,-2.4,-1.4,-.1,1.3,2.9,4.4,5.8,7.1,8,8,8.5,8.8,8.9,9.1,9.3,9.6,9.9,10.1,10.1,10,9.7,9.1,8.4,7.4,6,4.2,1.9,-.8,-3.8,-6.9,-9.7,-12.2,-14.1,-15.3,-15.8,-15.6,-14.7,-13.4,-11.7,-9.8,-7.8,-5.8,-3.9,-2.2,-.9,.2,1.1,1.9,2.6,3.3,3.8,4,3.8,3.3,2.6,1.9,1.4,.9,.6,.3,0,-.2,-.4,-.5,-.7,-1,-1.5,-2.2,-3,-3.8,-4.2,-4.2,-3.7,-2.8,-1.6,-.2,1.4,3,4.6,6,7.1,7.1,7.9,8.5,8.9,9.3,9.8,10.2,10.6,10.9,11,10.9,10.6,10,9.1,7.9,6.3,4.2,1.6,-1.3,-4.4,-7.4,-10.2,-12.5,-14.1,-15,-15.2,-14.8,-13.8,-12.5,-10.8,-9,-7.1,-5.1,-3.3,-1.7,-.3,.8,1.6,2.4,3,3.6,4.1,4.3,4.2,3.9,3.3,2.7,2.2,1.8,1.5,1.2,.8,.5,.1,-.2,-.7,-1.3,-2,-3,-4,-4.8,-5.4,-5.6,-5.2,-4.4,-3.3,-1.8,-.3,1.4,3.1,4.7,6,6.1,7.2,8.1,8.9,9.6,10.3,10.9,11.4,11.8,12,11.9,11.5,10.9,9.9,8.5,6.6,4.3,1.5,-1.7,-4.9,-8,-10.7,-12.8,-14.2,-14.9,-14.9,-14.3,-13.2,-11.8,-10.2,-8.5,-6.6,-4.7,-2.9,-1.3,.1,1.2,2.1,2.8,3.4,4,4.5,4.7,4.8,4.5,4.1,3.7,3.3,2.9,2.6,2.2,1.8,1.3,.8,.1,-.6,-1.5,-2.6,-3.8,-5,-6,-6.7,-7,-6.7,-6,-5,-3.6,-2,-.3,1.5,3.2,4.8,5,6.4,7.7,8.8,9.8,10.7,11.6,12.3,12.8,13,13,12.6,11.8,10.7,9.1,7,4.4,1.4,-2,-5.4,-8.5,-11.2,-13.2,-14.5,-15,-14.9,-14.2,-13,-11.6,-10,-8.2,-6.4,-4.6,-2.8,-1.1,.3,1.5,2.4,3.2,3.9,4.5,4.9,5.3,5.4,5.4,5.1,4.9,4.6,4.2,3.9,3.5,3,2.3,1.5,.6,-.5,-1.8,-3.1,-4.6,-6,-7.2,-8.1,-8.5,-8.3,-7.7,-6.6,-5.3,-3.7,-1.9,-.1,1.7,3.4,3.9,5.6,7.2,8.6,10,11.2,12.2,13.1,13.7,14,14,13.6,12.8,11.6,9.8,7.5,4.6,1.3,-2.3,-5.9,-9.2,-11.9,-13.9,-15.1,-15.5,-15.2,-14.5,-13.3,-11.8,-10.2,-8.4,-6.5,-4.7,-2.9,-1.2,.3,1.6,2.7,3.6,4.3,5,5.6,6,6.3,6.5,6.5,6.4,6.2,6,5.6,5.1,4.4,3.5,2.4,1.2,-.3,-2,-3.7,-5.5,-7.2,-8.5,-9.5,-9.9,-9.8,-9.3,-8.2,-6.9,-5.3,-3.5,-1.7,.2,2.1,2.9,4.8,6.7,8.4,10,11.5,12.8,13.8,14.6,15,15,14.7,13.8,12.5,10.5,8,4.8,1.2,-2.7,-6.5,-10,-12.8,-14.8,-16,-16.3,-16,-15.2,-14,-12.5,-10.8,-9,-7,-5.1,-3.2,-1.5,.2,1.6,2.8,3.9,4.8,5.6,6.3,7,7.5,7.9,8.2,8.3,8.3,8.1,7.8,7.1,6.3,5.1,3.6,1.9,-.1,-2.2,-4.4,-6.5,-8.4,-9.9,-10.9,-11.4,-11.3,-10.8,-9.7,-8.4,-6.8,-5,-3.1,-1.1,.9,2,4.1,6.2,8.2,10.1,11.8,13.3,14.5,15.4,16,16.1,15.8,14.9,13.4,11.3,8.4,4.9,.9,-3.4,-7.5,-11.2,-14.1,-16.1,-17.3,-17.7,-17.3,-16.5,-15.2,-13.6,-11.9,-10,-8,-5.9,-3.9,-2,-.2,1.4,2.8,4.1,5.3,6.4,7.4,8.3,9.1,9.8,10.4,10.8,10.9,10.8,10.4,9.7,8.5,7,5.1,2.9,.3,-2.3,-5,-7.5,-9.6,-11.3,-12.4,-12.9,-12.8,-12.2,-11.1,-9.7,-8.1,-6.2,-4.3,-2.2,-.1,1.3,3.5,5.8,7.9,10,11.9,13.6,15.1,16.2,16.9,17.1,16.9,16,14.4,12,8.8,4.9,.4,-4.4,-8.9,-12.9,-16,-18.1,-19.2,-19.6,-19.2,-18.3,-17,-15.3,-13.4,-11.4,-9.3,-7.1,-5,-2.9,-.9,1,2.8,4.4,6,7.4,8.8,10,11.2,12.3,13.1,13.8,14.1,14.1,13.7,12.9,11.5,9.6,7.1,4.2,1.1,-2.3,-5.5,-8.4,-10.9,-12.7,-13.8,-14.3,-14.2,-13.5,-12.4,-11,-9.3,-7.4,-5.4,-3.2,-1,.5,2.9,5.3,7.6,9.9,12,13.9,15.5,16.8,17.7,18.1,17.9,17,15.3,12.7,9,4.5,-.7,-6.1,-11.1,-15.4,-18.6,-20.8,-21.9,-22.2,-21.7,-20.7,-19.3,-17.5,-15.5,-13.3,-11,-8.6,-6.2,-3.9,-1.6,.6,2.8,4.8,6.8,8.7,10.5,12.2,13.8,15.2,16.4,17.3,17.9,18.1,17.8,16.9,15.3,13,10,6.4,2.4,-1.8,-5.8,-9.2,-12,-14.1,-15.3,-15.8,-15.6,-14.9,-13.7,-12.3,-10.5,-8.5,-6.4,-4.2,-1.8,-.3,2.2,4.7,7.2,9.5,11.8,13.8,15.6,17.1,18.2,18.8,18.7,17.8,15.9,12.9,8.6,3.3,-2.7,-8.9,-14.5,-19.1,-22.4,-24.5,-25.4,-25.5,-24.9,-23.7,-22,-20,-17.8,-15.4,-12.9,-10.3,-7.6,-5,-2.3,.3,2.9,5.4,7.8,10.2,12.5,14.7,16.7,18.6,20.2,21.5,22.5,23,22.8,22,20.4,17.8,14.3,9.9,4.8,-.4,-5.4,-9.7,-13,-15.4,-16.8,-17.3,-17.2,-16.4,-15.2,-13.7,-11.8,-9.8,-7.6,-5.2,-2.8,-1.5,1.1,3.7,6.2,8.7,11.1,13.3,15.2,16.8,18,18.6,18.4,17.4,15.1,11.6,6.5,.2,-6.9,-13.8,-19.8,-24.4,-27.4,-29.1,-29.7,-29.4,-28.4,-26.9,-25,-22.7,-20.2,-17.5,-14.7,-11.8,-8.8,-5.8,-2.7,.3,3.3,6.3,9.2,12,14.8,17.5,20,22.4,24.5,26.3,27.8,28.7,29.1,28.7,27.4,24.9,21.1,16,9.8,3,-3.5,-9.1,-13.5,-16.5,-18.3,-19,-19,-18.3,-17,-15.4,-13.5,-11.4,-9.1,-6.6,-4.1,-3.6,-.9,1.7,4.3,6.8,9.2,11.4,13.3,14.8,15.8,16.1,15.6,14,10.9,6.3,0,-7.4,-15.1,-22.1,-27.5,-31.3,-33.5,-34.4,-34.3,-33.4,-31.9,-29.9,-27.6,-24.9,-22.1,-19.1,-15.9,-12.7,-9.3,-6,-2.6,.8,4.2,7.6,11,14.3,17.6,20.7,23.8,26.6,29.3,31.8,33.9,35.6,36.8,37.4,37,35.4,32.2,27.3,20.3,11.7,2.6,-5.7,-12.2,-16.8,-19.5,-20.9,-21.2,-20.6,-19.5,-17.9,-16,-13.8,-11.4,-8.9,-6.3,-8.1,-5.5,-3,-.5,1.7,3.8,5.6,6.9,7.7,7.8,7,5,1.6,-3.3,-9.6,-16.7,-23.8,-29.9,-34.6,-37.7,-39.4,-39.9,-39.5,-38.3,-36.6,-34.4,-31.9,-29.1,-26.1,-22.8,-19.5,-16,-12.5,-8.8,-5.1,-1.4,2.3,6.1,9.8,13.6,17.3,21,24.6,28.2,31.7,35,38.3,41.3,44.1,46.5,48.6,50,50.7,50.3,48.2,43.8,36.1,24.6,10.7,-2.6,-12.6,-19,-22.5,-24.1,-24.3,-23.5,-22.2,-20.3,-18.2,-15.8,-13.3,-10.8]};var Xr=n=>document.querySelector(n),ea=Xr("#panel"),it=(n,t={},...e)=>{let i=document.createElement(n);for(let[r,o]of Object.entries(t))r.startsWith("on")?i.addEventListener(r.slice(2),o):r==="class"?i.className=o:o===!0?i.setAttribute(r,""):o!==!1&&o!=null&&i.setAttribute(r,o);return i.append(...e.flat().filter(r=>r!=null&&r!==!1&&r!=="")),i},z0=[["NW","North-West","Vayavya"],["N","North","Uttara"],["NE","North-East","Ishanya"],["W","West","Paschima"],["CENTRE","Centre","Brahmasthan"],["E","East","Purva"],["SW","South-West","Nairutya"],["S","South","Dakshina"],["SE","South-East","Agneya"]],is=n=>z0.find(t=>t[0]===n)?.[1],k0=["N","NE","E","SE","S","SW","W","NW"],lT=[["Back left",135],["Back",180],["Back right",-135],["Left side",90],["Centre",null],["Right side",-90],["Front left",45],["Front",0],["Front right",-45]],G0=n=>k0[(Math.round(n/45)%8+8)%8],V0=()=>/condo/i.test(Yt.home.type||""),H0=()=>V0()?"balcony or main window side":"street side",W0={good:"Good",okay:"Mixed",bad:"Needs attention",neutral:"Not judged"},cT={free:"Free",small:"Small cost",renovation:"Only if renovating"},Np=new URLSearchParams(location.hash.slice(1)).get("k")||location.hash.match(/^#([a-z0-9]{6,20})$/)?.[1]||new URLSearchParams(location.search).get("k"),hT=Np||localStorage.vastuKey||"";Np&&(localStorage.vastuKey=Np);var Op=["localhost","127.0.0.1"].includes(location.hostname),uT="anshulramba/v",Ql=Op?"":null;async function dT(){if(Op)return Ql="";for(let[n,t]of[["https://api.github.com/repos/"+uT+"/contents/live.json",{headers:{accept:"application/vnd.github.raw+json"},cache:"no-store"}],["live.json?t="+Date.now(),{cache:"no-store"}]])try{let e=await fetch(n,t);if(e.ok){let i=(await e.json()).api;if(/^https:\/\/[a-z0-9.-]+$/.test(i))return Ql=i}}catch{}throw Error("Could not find the Claude helper. Check your internet connection and try again.")}async function fT(n,t){for(let e=0;;e++)try{Ql==null&&await dT();let i=await fetch(Ql+n,t);if(i.status>=502)throw 0;return i}catch(i){if(Ql=Op?"":null,e)throw i instanceof Error&&i.message.startsWith("Could")?i:Error("The Claude helper is offline. The computer running it needs to be on.");await new Promise(r=>setTimeout(r,1200))}}var Yt={home:{},history:[]};try{let n=JSON.parse(localStorage.vastu);Array.isArray(n?.history)&&(Yt=n)}catch{}var ss=()=>localStorage.vastu=JSON.stringify(Yt),li=null,_n=0;async function ec(n,t={}){let e=await fT("/api/"+n,{method:"POST",headers:{"content-type":"application/json","x-key":hT},body:JSON.stringify({home:{type:Yt.home.type,tenure:Yt.home.tenure,concern:Yt.home.concern,front:Yt.home.geo?.front},history:Yt.history.map(({topic:r,question:o,answer:l,degrees:c,verdict:u})=>({topic:r,question:o,answer:l,degrees:c,status:u?.status,title:u?.title})),...t})}),i;try{i=await e.json()}catch{throw Error("The connection dropped. Try again.")}if(!e.ok)throw Error(i.error);return i}var ld={"-1":"Basement",0:"Main",1:"Upper",2:"Top"},tc=()=>/condo/i.test(Yt.home.type||"")?[0]:/suite/i.test(Yt.home.type||"")?[-1]:/town/i.test(Yt.home.type||"")?[-1,0,1,2]:[-1,0,1],ia=0,X0=n=>tc().length>1&&n!=null?`, ${ld[n].toLowerCase()} floor`:"",nc=n=>{ia=n,u0(n)},Fp=n=>{if(n?.icon!=="entrance")return"";let t=p0(n);return`. It opens facing ${is(t.zone)}, ${t.deg}\xB0`},qn=()=>Yt.home.geo?.w?Yt.home.geo:null,hd=(n,t)=>n==="CENTRE"?"Centre":`${is(n)}, ${t}\xB0`,aa=n=>{li=ec("question",{focus:n}),li.catch(()=>{})};function En(n,...t){document.body.dataset.view=n,TT(),v0(),Ls(null),Xr("#readout").hidden=!0,t=t.flat().filter(Boolean),t.forEach((i,r)=>i.style.setProperty("--i",r)),ea.replaceChildren(...t),ea.scrollTop=0,mT(),Bp();let e=n==="hero"?0:n==="setup"?1:n==="place"?3:n==="map"||ea.querySelector(".field")?2:!qn()&&!Yt.history.length&&!Yt.home.concern?1:Yt.history.length||qn()?ea.querySelector("details")?4:3:1;Xr("#steps").dataset.n=e,Xr("#steps").setAttribute("aria-label",`Step ${e} of 4`)}function Bp(){let n=document.body.dataset.view==="hero",t=innerWidth>=860;M0(t?n?-innerWidth*.34:490:0,t?0:n?innerHeight*.34:ea.offsetHeight-20)}new ResizeObserver(Bp).observe(ea);addEventListener("resize",Bp);function pT(){let n=Yt.history.map(e=>e.verdict).filter(e=>e&&e.status!=="neutral");if(!n.length)return null;let t=n.reduce((e,i)=>e+i.weight,0);return Math.round(n.reduce((e,i)=>e+i.points*i.weight,0)/t)}function mT(){let n=pT(),t=Xr("#score");t.hidden=n==null||document.body.dataset.view==="hero",n!=null&&t.replaceChildren(it("b",{},String(n)),"out of 100"),T0(document.body.dataset.view==="hero"?.12:Math.min(1,.28+Yt.history.length*.09))}var sa=n=>it("div",{class:"wait",role:"status"},it("div",{class:"dial"}),it("p",{},n)),ic=(n,t)=>En("ask",it("h2",{},"That did not go through"),it("p",{class:"sub"},n.message),it("div",{class:"row"},it("button",{class:"main",onclick:t},"Try again")));function Z0(){hn.hero();let n=Yt.history.length>0;En("hero",it("h1",{},"Is your home good by Vastu?"),it("p",{},"Answer simple questions about your rooms. See what already works, what to change, and what to leave alone."),it("div",{},it("button",{class:"main",onclick:()=>n?gT():cd()},n?"Continue my check":"Check my home")),n&&it("div",{},it("button",{class:"link",style:"color:#d9e2e2",onclick:()=>q0()},"Start a new home")),it("small",{},"Vastu is a tradition, not a science. Questions and advice are written by Claude, so check big decisions with an expert."))}function q0(){_n++,Yt={home:{},history:[]},li=null,xn=null,sn=[];for(let n of[-1,0,1,2])delete localStorage["vastuPlan"+n];nc(0),f0(),Kl(null),$l(),ss(),Rp(),cd()}function gT(){li||aa(),Yt.history.length>=3?Zr():oa()}var _T=[["type","What kind of home is it?",["Detached house","Townhouse or semi","Condo or apartment","Basement suite","Buying or building"]],["tenure","Do you own it?",["Own","Rent","Not bought yet"]],["concern","What matters most to you?",["General check","Peace at home","Better sleep","Money and work","Studies"]]];function cd(n=0){td(Yt.home.type),hn.type();let[t,e,i]=_T[n];En("setup",it("h2",{},e),it("div",{class:"opts"},i.map(r=>it("button",{class:"opt","aria-pressed":String(Yt.home[t]===r),onclick:o=>{Yt.home[t]=r,ss(),[...o.currentTarget.parentNode.children].forEach(l=>l.setAttribute("aria-pressed",String(l===o.currentTarget))),t==="type"&&(td(r),hn.type()),setTimeout(()=>n<2?cd(n+1):J0(),t==="type"?900:260)}},r))),n>0&&it("div",{class:"foot"},it("button",{class:"link",onclick:()=>cd(n-1)},"Back")))}function Y0(){qn()||zp(),ss(),li=null,aa(),oa()}function J0(){hn.type();let n,t,e=it("div",{class:"opts",role:"listbox","aria-label":"Matching addresses"}),i=it("p",{class:"sub",role:"status"},""),r=it("input",{class:"field",type:"search",autocomplete:"off",enterkeyhint:"search",placeholder:"Start typing your address","aria-label":"Home address",oninput:()=>{clearTimeout(n),t?.abort();let o=r.value.trim();if(o.length<4){e.replaceChildren();return}n=setTimeout(async()=>{t=new AbortController;try{let l=await R0(o,t.signal);i.textContent=l.length?"":"No match. Try the street and city, then move the map to your house.",e.replaceChildren(...l.map(c=>it("button",{class:"opt",role:"option",onclick:()=>Dp(c)},c.line,it("small",{class:"under"},c.rest))))}catch(l){l.name!=="AbortError"&&(i.textContent="Address search is not answering. Use your location or skip this step.")}},350)}});En("ask",it("h2",{},"Where is the home?"),it("p",{class:"sub"},"We use it to find your real house from above and work out true north."),r,i,e,it("div",{class:"row"},it("button",{class:"main dark",onclick:()=>{i.textContent="Finding you",navigator.geolocation?navigator.geolocation.getCurrentPosition(o=>Dp({line:"Current location",lat:o.coords.latitude,lon:o.coords.longitude}),()=>i.textContent="Location was not allowed. Type the address instead.",{enableHighAccuracy:!0,timeout:15e3}):i.textContent="This browser has no location."}},"I am at home now")),it("div",{class:"foot"},it("button",{class:"link",onclick:()=>{delete Yt.home.geo,Y0()}},"Skip, I will use the compass")),it("p",{class:"fine"},"Address search and house shapes come from OpenStreetMap and Microsoft, pictures from Esri, so they see the place you look up. It is not sent to Claude."))}function Dp(n){let t=n.front??180,e,i=n.w||12,r=n.d||10,o=84,l=70,c=null,u=null,d=0,f=it("div",{class:"sat"}),g=document.createElementNS("http://www.w3.org/2000/svg","svg");g.setAttribute("viewBox","-160 -160 320 320"),g.setAttribute("class","aim"),g.innerHTML='<g><rect x="-36" y="-30" width="72" height="60" rx="3" fill="#ffb52e33" stroke="#0b1a26" stroke-width="6"/><rect x="-36" y="-30" width="72" height="60" rx="3" fill="none" stroke="#ffb52e" stroke-width="3"/><path d="M0-30V-66" stroke="#0b1a26" stroke-width="7"/><path d="M0-30V-66" stroke="#ffb52e" stroke-width="4"/><g class="grip"><circle cy="-76" r="24" fill="transparent"/><circle cy="-76" r="14" fill="#ffb52e" stroke="#0b1a26" stroke-width="2.5"/><path d="M-6-73L0-82L6-73" fill="none" stroke="#0b1a26" stroke-width="3"/></g></g>',g.innerHTML='<g><rect class="o" rx="3" fill="#ffb52e22" stroke="#0b1a26" stroke-width="6"/><rect class="o" rx="3" fill="none" stroke="#ffb52e" stroke-width="3"/><path class="st" stroke="#0b1a26" stroke-width="7"/><path class="st" stroke="#ffb52e" stroke-width="4"/><g class="grip"><circle r="24" fill="transparent"/><circle r="14" fill="#ffb52e" stroke="#0b1a26" stroke-width="2.5"/><path d="M-6 3L0-6L6 3" fill="none" stroke="#0b1a26" stroke-width="3"/></g><g class="hw size"><circle r="20" fill="transparent"/><circle r="9" fill="#fff" stroke="#0b1a26" stroke-width="2.5"/></g><g class="hd size"><circle r="20" fill="transparent"/><circle r="9" fill="#fff" stroke="#0b1a26" stroke-width="2.5"/></g></g>';let m=()=>{if(e){let C=ad(e.getCenter().lat,e.getZoom());o=i/C,l=r/C}g.querySelectorAll(".o").forEach(C=>Object.entries({x:-o/2,y:-l/2,width:o,height:l}).forEach(([x,A])=>C.setAttribute(x,A))),g.querySelectorAll(".st").forEach(C=>C.setAttribute("d",`M0 ${-l/2}V${-l/2-26}`));let N=(C,x,A)=>g.querySelector(C).setAttribute("transform",`translate(${x} ${A})`);N(".grip",0,-l/2-38),N(".hw",o/2,0),N(".hd",0,l/2)};m();for(let[N,C]of[[".hw",0],[".hd",1]]){let x=g.querySelector(N);x.addEventListener("pointerdown",A=>{A.preventDefault(),A.stopPropagation(),x.setPointerCapture(A.pointerId)}),x.addEventListener("pointermove",A=>{if(!x.hasPointerCapture(A.pointerId))return;let O=g.getBoundingClientRect(),D=A.clientX-O.left-O.width/2,W=A.clientY-O.top-O.height/2,H=t*Math.PI/180,V=Math.max(24,Math.min(230,2*Math.abs(C?-D*Math.sin(H)+W*Math.cos(H):D*Math.cos(H)+W*Math.sin(H)))),Z=ad(e.getCenter().lat,e.getZoom());C?r=V*Z:i=V*Z,m()})}let _=it("p",{class:"sub",role:"status"}),M=it("input",{type:"range",min:0,max:359,step:1,class:"turn","aria-label":"Direction the front faces, in degrees",oninput:()=>w(+M.value)}),w=N=>{t=(Math.round(N)+360)%360,g.firstChild.setAttribute("transform",`rotate(${t})`),M.value=t,_.replaceChildren("Front faces ",it("b",{},is(G0(t))),`, ${t}\xB0 from true north`),$l(t)},v=g.querySelector(".grip");v.addEventListener("pointerdown",N=>{N.preventDefault(),N.stopPropagation(),v.setPointerCapture(N.pointerId)}),v.addEventListener("pointermove",N=>{if(!v.hasPointerCapture(N.pointerId))return;let C=g.getBoundingClientRect();w(Math.atan2(N.clientX-C.left-C.width/2,-(N.clientY-C.top-C.height/2))*180/Math.PI)}),En("map",it("h2",{},"Line up your home"),it("p",{class:"sub"},`Wrong house? Drag the map to yours. ${V0()?"Pull the white dots to fit just your unit, and":"Then"} turn the arrow to the ${H0()}.`),it("div",{class:"satwrap"},f,g,it("span",{class:"north"},"N \u2191")),M,_,it("div",{class:"row"},it("button",{class:"main",onclick:()=>{let N=e.getCenter(),C=c&&e.distance(N,[c.lat,c.lon])<4&&Math.abs(((t-c.front)%360+540)%360-180)%90<6;Yt.home.geo={label:n.line,lat:N.lat,lon:N.lng,front:t,w:+i.toFixed(1),d:+r.toFixed(1)},C&&(Yt.home.geo.shape=F0(c.poly,Yt.home.geo)),ss(),zp(),ra()}},"This is my home")),it("div",{class:"foot"},it("button",{class:"link",onclick:J0},"Search again")));let y=it("p",{class:"sub",role:"status"},"Looking for the shape of your house");f.parentNode.after(y),e=I0(f,n.lat,n.lon),w(t),m(),e.on("zoom",m);let b=()=>Math.min(21,Math.max(17,Math.log2(156543.03*Math.cos(e.getCenter().lat*Math.PI/180)*150/Math.max(i,r)))),E=async(N,C)=>{let x=++d;y.textContent="Looking for the shape of your house";let A=await O0(N,C,n.line).catch(()=>null);if(!(x!==d||!f.isConnected)){if(u?.remove(),c=A,!A){y.textContent="No outline on record here. Pull the white dots to match your house.";return}i=A.w,r=A.d,u=ta.default.polygon(A.poly,{color:"#fff",weight:2.5,fillOpacity:.12,interactive:!1}).addTo(e),e.setView([A.lat,A.lon],b(),{animate:!1}),w(A.front),m(),y.textContent=A.road?"Found your house shape. Check that the arrow points to the street.":"Found your house shape. Turn the arrow to the front."}},T;e.on("dragend",()=>{clearTimeout(T),T=setTimeout(()=>{let N=e.getCenter();(!c||e.distance(N,[c.lat,c.lon])>Math.max(i,r)*.6)&&E(N.lat,N.lng)},500)}),n.front==null?E(n.lat,n.lon):(y.textContent="",e.setZoom(b(),{animate:!1}),m()),Ip(n.lat,n.lon).then(N=>{e.eachLayer(C=>{C.options.maxNativeZoom&&(C.options.maxNativeZoom=N,C.redraw())})})}function zp(){let n=qn();if($l(Yt.home.geo?.front),!n)return Kl(null);Vp(n.lat,n.lon),Kl(n),Promise.all([Lp(n.lat,n.lon,wp(n)),Lp(n.lat,n.lon,d0(n)).catch(()=>null)]).then(([t,e])=>{qn()===n&&Kl(n,t,e)},()=>{})}var vT=[["entrance","Main door","#ffb52e"],["kitchen","Kitchen","#ff7a3c"],["bedroom","Primary bedroom","#4f8fd9"],["bedroom","Bedroom","#4f8fd9"],["toilet","Bathroom","#5fc4c9"],["living","Living room","#63b56c"],["other","Dining","#d9a05c"],["pooja","Prayer room","#ffc531"],["stairs","Stairs","#c58a5b"],["garage","Garage","#8c99a3"],["study","Office","#9a86d8"],["laundry","Laundry","#86b9d6"],["fireplace","Fireplace","#e2552f"],["furnace","Furnace","#b5716a"]],$0=n=>{let t=tc();if(t.length<2)return null;let e=it("div",{class:"seg",role:"tablist","aria-label":"Floor"},t.map(i=>it("button",{role:"tab","aria-selected":String(i===ia),onclick:r=>{nc(i),[...e.children].forEach(o=>o.setAttribute("aria-selected",String(o===r.currentTarget))),n?.(i)}},ld[i])));return e},Hr=!1,kp=it("div",{id:"tools"});document.body.append(kp);function K0(){Hr=!1;let n=(i,r,o)=>it("button",{"aria-label":i,title:i,onclick:o},r),t=n("See in 3D","3D",()=>{Hr=!Hr,hn.place(Hr),t.textContent=Hr?"2D":"3D",t.setAttribute("aria-label",Hr?"Back to top view":"See in 3D")}),e=n("Centre the house","",()=>S0());e.className="mid",kp.replaceChildren(t,e,n("Zoom in","+",()=>Ep(.75)),n("Zoom out","\u2212",()=>Ep(1.33)))}var B0=()=>{Hr&&kp.firstChild.click()},sn=[],xn=null,j0=n=>new Promise((t,e)=>{let i=new Image;i.onload=()=>t(i),i.onerror=()=>e(Error("That file is not a picture we can open. Try a screenshot of the plan.")),i.src=n});async function xT(n,t){let e=++_n;En("ask",sa("Reading your floor plan. This can take up to a minute"));try{let i=URL.createObjectURL(n),r=await j0(i),o=Math.min(1,1400/Math.max(r.width,r.height)),l=document.createElement("canvas");l.width=r.width*o,l.height=r.height*o;let c=l.getContext("2d");c.fillStyle="#fff",c.fillRect(0,0,l.width,l.height),c.drawImage(r,0,0,l.width,l.height),URL.revokeObjectURL(i);let u=await ec("plan",{image:l.toDataURL("image/jpeg",.82).split(",")[1]});if(e!==_n)return;if(!u.isPlan||!u.rooms.length)throw Error("We could not find rooms in that picture. Try a clearer, straight picture of one floor.");let d=w=>Math.min(1,Math.max(0,w)),{x0:f,y0:g,x1:m,y1:_}=u.building;[f,g,m,_]=[f,g,m,_].map(d),(m-f<.2||_-g<.2)&&([f,g,m,_]=[0,0,1,1]);let M=document.createElement("canvas");M.width=(m-f)*l.width,M.height=(_-g)*l.height,M.getContext("2d").drawImage(l,-f*l.width,-g*l.height),xn={f:t,canvas:M,flip:!1,turn:{bottom:0,right:1,top:2,left:3}[u.front]??0,rooms:u.rooms.slice(0,16).map(w=>({name:w.name,icon:w.icon,x:((w.x0+w.x1)/2-f)/(m-f),y:((w.y0+w.y1)/2-g)/(_-g),w:Math.abs(w.x1-w.x0)/(m-f),h:Math.abs(w.y1-w.y0)/(_-g)}))},tv(),ra()}catch(i){e===_n&&ic(i,()=>ra())}}function Q0(){let{canvas:n,turn:t,flip:e}=xn,i=t%2,r=document.createElement("canvas");r.width=i?n.height:n.width,r.height=i?n.width:n.height;let o=r.getContext("2d");return o.translate(r.width/2,r.height/2),o.rotate(t*Math.PI/2),e&&o.scale(-1,1),o.drawImage(n,-n.width/2,-n.height/2),r}function yT(n){let t=n.x-.5,e=n.y-.5,i=n.w,r=n.h;xn.flip&&(t=-t);for(let o=0;o<xn.turn;o++)[t,e]=[-e,t],[i,r]=[r,i];return{x:t,z:e,w:i,d:r,f:xn.f}}function tv(){nc(xn.f),sn=sn.filter(n=>n.pos.f!==xn.f?!0:(Qo(n),!1)),nd(Q0(),xn.f),sn.push(...xn.rooms.map(n=>rd(n.icon,null,null,n.name,yT(n))))}function ra(){hn.place(),K0(),tc().includes(ia)||nc(tc().includes(0)?0:tc()[0]);let n=null,t,e="Tap a room to drop it, or drag it onto your house.",i=it("p",{class:"say",role:"status"},e),r=it("button",{class:"link",hidden:!0,onclick:()=>{sn.splice(sn.indexOf(n),1),t.remove(),o(),c()}},"Remove"),o=()=>{n=null,r.hidden=!0,i.textContent=e},l=it("button",{class:"main",onclick:()=>sv()},"Check my home"),c=()=>{l.disabled=!sn.length,l.textContent=sn.length?`Check my home (${sn.length} ${sn.length===1?"spot":"spots"})`:"Add a room to start"},u=it("div",{class:"strip"},vT.map(([M,w,v])=>{let y=null,b=!1,E=!1,T=it("button",{class:"chip room",onclick:()=>{if(E){E=!1;return}B0(),t.add(M,w)},onpointerdown:N=>{y=[N.clientX,N.clientY],b=!1,E=!1},onpointermove:N=>{y&&(!b&&y[1]-N.clientY>14&&y[1]-N.clientY>Math.abs(N.clientX-y[0])?(b=!0,T.setPointerCapture(N.pointerId),B0(),t.add(M,w,N)):b&&t.drag(N))},onpointerup:()=>{E=b,y=null,b=!1},onpointercancel:()=>{y=null,b=!1}},it("i",{style:`background:${v}`}),w);return T})),d=it("input",{type:"file",accept:"image/*",hidden:!0,onchange:()=>d.files[0]&&xT(d.files[0],ia)}),f=M=>{M(),tv(),ra()},g=()=>xn&&xn.f===ia,m=it("div",{class:"row",hidden:!g()},it("button",{class:"chip",onclick:()=>f(()=>xn.turn=(xn.turn+1)%4)},"Turn plan"),it("button",{class:"chip",onclick:()=>f(()=>xn.flip=!xn.flip)},"Mirror plan"));En("place",$0(()=>{t.deselect(),o(),m.hidden=!g()}),it("div",{class:"now"},i,r),u,m,it("div",{class:"row"},l),d,it("div",{class:"foot"},it("button",{class:"link",onclick:()=>d.click()},"Upload a floor plan"),it("button",{class:"link",onclick:()=>{MT(),Y0()}},"Ask me instead"),it("button",{class:"link",onclick:()=>Yt.history.length>=3?(sc(),Zr()):Dp({...Yt.home.geo,line:Yt.home.geo.label})},"Back")));let _=null;t=_0((M,w,v)=>{if(v&&(sn.push(M),c()),_!==w.zone){_=w.zone;try{navigator.userActivation?.hasBeenActive&&navigator.vibrate?.(6)}catch{}}n=M,r.hidden=!1,i.replaceChildren(it("b",{},M.label)," ",hd(w.zone,w.deg)+Fp(M))}),c()}var ev=n=>{let t=jl(n.pos,n.icon);return{zone:t.zone,degrees:t.deg,answer:(t.zone==="CENTRE"?"In the centre of the home":hd(t.zone,t.deg)+" from the centre of the home")+X0(n.pos.f)+Fp(n)}};function nv(){let n=[];for(let t of sn)for(let e of sn)if(t.pos.f===e.pos.f+1&&t.pos.w&&e.pos.w){let i=Math.min(t.pos.x+t.pos.w/2,e.pos.x+e.pos.w/2)-Math.max(t.pos.x-t.pos.w/2,e.pos.x-e.pos.w/2),r=Math.min(t.pos.z+t.pos.d/2,e.pos.z+e.pos.d/2)-Math.max(t.pos.z-t.pos.d/2,e.pos.z-e.pos.d/2);i>0&&r>0&&i*r>.3*Math.min(t.pos.w*t.pos.d,e.pos.w*e.pos.d)&&n.push(`${t.label} (${ld[t.pos.f].toLowerCase()} floor) is directly above ${e.label} (${ld[e.pos.f].toLowerCase()} floor)`)}return n.slice(0,12)}var iv=(n,t)=>{let e=ev(n),i=n.pin&&t.find(o=>o.pin===n.pin),r=i&&i.answer===e.answer;return n.pin||=crypto.randomUUID(),{...i||{topic:n.label,question:`Where is the ${n.label}?`,icon:n.icon},...e,pos:{...n.pos},pin:n.pin,verdict:r?i.verdict:null}};function MT(){let n=Yt.history.filter(t=>!t.pos);Yt.history=[...sn.map(t=>iv(t,Yt.history)),...n],ss()}async function sv(){let n=++_n,t=Yt.history,e=sn.map(u=>iv(u,t)),i=t.filter(u=>!u.pos),r=e.filter(u=>!u.verdict),o=[...e.map(u=>`${u.topic}: ${u.answer}`),...nv()];hn.report();let l=0,c=sa(`Checking ${r.length} ${r.length===1?"spot":"spots"} against Vastu`);En("ask",c);try{let u=[];for(let d=0;d<r.length;d+=5)u.push(r.slice(d,d+5));for(let d=0;d<u.length;d+=3)await Promise.all(u.slice(d,d+3).map(async f=>{let g=await ec("review",{layout:o,rooms:f.map((m,_)=>({id:_,name:m.topic+X0(m.pos.f),zone:m.zone,degrees:m.degrees}))});f.forEach((m,_)=>{m.verdict=g.rooms.find(M=>M.id===_)||null,m.verdict&&(l++,Cp(sn.find(M=>M.pin===m.pin),m.verdict.status))}),n===_n&&(c.lastChild.textContent=`Checked ${l} of ${r.length}`)}));if(n!==_n)return;if(r.some(d=>!d.verdict))throw Error("Some rooms were not checked. Try again.");if(Yt.history=[...e,...i],Yt.report=null,li=null,xn)try{localStorage["vastuPlan"+xn.f]=Q0().toDataURL("image/jpeg",.7)}catch{}ss(),sc(),aa(),Zr()}catch(u){n===_n&&ic(u,()=>sv())}}function ST(n){hn.place(),K0();let t=null;n.pos&&nc(n.pos.f??ia);let e=n.icon==="entrance",i=it("p",{class:"say",role:"status"},e?"Tap the outside wall where the door is, then slide it along.":"Tap the spot on your house, then drag to adjust."),r=it("button",{class:"main",disabled:!0,onclick:()=>{let d=c.end(!0);lr(n,ev(d).answer,t.zone,t.deg,d)}},"Tap your house first"),o=d=>()=>{c.end(),d()},l=it("span",{hidden:!0},it("button",{class:"link",onclick:()=>c.resize(.85)},"Smaller")," ",it("button",{class:"link",onclick:()=>c.resize(1.18)},"Bigger")),c,u=d=>{c=g0(n.icon,n.topic,d,f=>{t=f,i.replaceChildren(it("b",{},hd(f.zone,f.deg)),c?.it?Fp(c.it):""),r.disabled=!1,r.textContent="It is here",l.hidden=e})};En("place",it("h2",{},n.question),$0(d=>{let f=c.it&&{...c.it.pos,f:d};c.end(),u(f)}),i,it("div",{class:"row"},r),it("div",{class:"foot"},l,it("button",{class:"link",onclick:o(()=>Up(n))},"Use the compass"),it("button",{class:"link",onclick:o(()=>lr(n,"Not sure, or my home does not have this"))},"Not sure / not there"),Yt.history.length>=3?it("button",{class:"link",onclick:o(()=>{li=Promise.resolve(n),Zr()})},"See my report"):it("button",{class:"link",onclick:o(ra)},"Build it all myself"))),u(n.pos)}async function oa(){let n=++_n;qn()?hn.place(!0):hn.board(),En("ask",sa(Yt.history.length?"Choosing your next question from what you have told us":"Preparing your first question")),li||aa();let t;try{t=await li}catch(e){n===_n&&(li=null,ic(e,oa));return}n===_n&&Gp(t)}function Gp(n){if(n.kind==="location"&&qn())return ST(n);qn()?hn.place(!0):hn.board();let t=n.kind!=="choice",e=it("form",{class:"own",hidden:!0,onsubmit:c=>{c.preventDefault();let u=c.target.elements.a.value.trim();u&&lr(n,u)}},it("input",{name:"a",maxlength:200,"aria-label":"Your answer",placeholder:"Type your answer"}),it("button",{},"Send")),i=Yt.home.geo?.front,r=n.kind==="location"&&i!=null,o=()=>[it("div",{class:"rose"},lT.map(([c,u])=>{let d=u==null?"CENTRE":G0(i+u);return it("button",{onpointerenter:()=>Ls(d),onpointerleave:()=>Ls(null),onfocus:()=>Ls(d),onclick:()=>lr(n,`${is(d)} (${c.toLowerCase()} of the home)`,d)},c,d!=="CENTRE"&&it("span",{},is(d)))})),it("p",{class:"street"},`${H0()}, as you look at the home`)],l=()=>it("div",{class:"rose"},z0.map(([c,u,d])=>c==="CENTRE"&&n.kind==="facing"?it("div"):it("button",{onpointerenter:()=>Ls(c),onpointerleave:()=>Ls(null),onfocus:()=>Ls(c),onclick:()=>lr(n,u,c)},u,it("span",{},d))));En("ask",it("h2",{},n.question),it("p",{class:"sub"},n.why),t&&!r&&it("div",{class:"row"},it("button",{class:"main dark",onclick:()=>Up(n)},"Find it with the compass")),...r?o():[],r?null:t?l():it("div",{class:"opts"},n.options.map(c=>it("button",{class:"opt",onclick:()=>lr(n,c)},c))),e,it("div",{class:"foot"},r&&it("button",{class:"link",onclick:()=>Up(n)},"Use the compass"),it("button",{class:"link",onclick:()=>{e.hidden=!1,e.elements.a.focus()}},"Type my own answer"),it("button",{class:"link",onclick:()=>lr(n,"Not sure, or my home does not have this")},"Not sure / not there"),Yt.history.length>=3&&it("button",{class:"link",onclick:()=>{li=Promise.resolve(n),Zr()}},"See my report")))}async function lr(n,t,e,i,r){let o=++_n;navigator.vibrate?.(15);let l={topic:n.topic,question:n.question,answer:t+(i!=null&&!r?` (compass reading, ${i} degrees from true north)`:""),degrees:i,icon:n.icon,zone:n.kind==="location"?e:null};if(Yt.history.push(l),li=null,!r&&l.zone&&qn()&&i==null&&(i=null),l.zone&&qn()&&!r){let f=(i-(qn().front-180))*Math.PI/180,g=l.zone==="CENTRE"?0:.36;l.pos={x:Math.sin(f)*g,z:-Math.cos(f)*g}}r&&(l.pos={...r.pos},r.pin=l.pin=crypto.randomUUID(),sn.push(r));let c=r||(l.zone?rd(n.icon,l.zone,null,n.topic,l.pos):null);c?.real&&!r&&(c.pin=l.pin=crypto.randomUUID(),sn.push(c)),c?.real?hn.focus(c):l.zone?hn.zone(l.zone):qn()?hn.place(!0):hn.board();let u=()=>{_n++,Yt.history=Yt.history.filter(f=>f!==l),ss(),A0(c),sn=sn.filter(f=>f!==c),l.tint&&sc(),li=Promise.resolve(n),Gp({...n,pos:c?.real?{...c.pos}:void 0})};En("ask",sa(e?`${is(e)}. Checking this against the rest of your home`:"Checking this against the rest of your home")),aa();let d=async()=>{try{let f=await ec("verdict");if(o!==_n)return;l.verdict=f,ss(),c?Cp(c,f.status):f.zone!=="NONE"&&(l.tint=f.zone,qn()||(Pp(f.zone,f.status),hn.zone(f.zone))),ss(),bT(l,u)}catch(f){o===_n&&ic(f,()=>{En("ask",sa("Checking again")),d()})}};d()}function bT(n,t){let e=n.verdict,i=Yt.history.length;En("ask",it("div",{},it("span",{class:"tag "+e.status},W0[e.status])),it("h2",{},e.title),it("p",{class:"body"},e.explanation),e.fixes.length>0&&it("h3",{},"What you can change"),e.fixes.length>0&&it("ul",{class:"list"},e.fixes.map(r=>it("li",{},r.step," ",it("small",{},cT[r.cost])))),e.leave&&it("h3",{},"What to leave as it is"),e.leave&&it("p",{class:"body",style:"margin-top:4px"},e.leave),e.schools&&it("h3",{},"Where traditions differ"),e.schools&&it("p",{class:"body",style:"margin-top:4px"},e.schools),it("div",{class:"row"},it("button",{class:"main",onclick:oa},"Next question")),it("div",{class:"foot"},it("button",{class:"link",onclick:t},"Change my answer"),i>=3&&it("button",{class:"link",onclick:Zr},"See my report")))}async function Zr(){let n=++_n;hn.report(),En("ask",sa(`Bringing your ${Yt.history.length} answers together`));let t,e=JSON.stringify(Yt.history.map(r=>[r.question,r.answer]));try{t=Yt.report?.key===e?Yt.report.r:await ec("report",{layout:nv()})}catch(r){n===_n&&ic(r,Zr);return}if(n!==_n)return;Yt.report={key:e,r:t},ss();let i=(r,o)=>o.length?[it("h3",{},r),it("ul",{class:"list"},o.map(l=>typeof l=="string"?it("li",{},l):it("li",{},it("b",{},l.what),it("small",{},l.why))))]:[];En("ask",it("h2",{},t.headline),it("p",{class:"body"},t.summary),...i("Change now",t.now),...i("Only if you renovate",t.later),...i("Leave as it is",t.leave),...i("Already good",t.good),it("h3",{},"Room by room"),it("ul",{class:"list"},Yt.history.filter(r=>r.verdict&&r.verdict.status!=="neutral").map(r=>it("li",{},it("details",{},it("summary",{},it("span",{class:"dot "+r.verdict.status}),it("b",{},r.topic),it("small",{},`${W0[r.verdict.status]}${r.zone?" \xB7 "+(r.degrees!=null?hd(r.zone,r.degrees):is(r.zone)):""}`)),it("p",{},r.verdict.title+". "+r.verdict.explanation),...(r.verdict.fixes||[]).map(o=>it("p",{},"To do: "+o.step)))))),sn.length>0&&it("button",{class:"main dark",onclick:()=>ra()},"Edit my floor plan"),it("h3",{},"Go deeper"),it("div",{class:"opts",style:"margin-top:8px"},t.deeper.map(r=>it("button",{class:"opt",onclick:()=>{aa(r.topic),oa()}},r.topic,it("small",{style:"display:block;font-weight:400;color:var(--mute);font-size:15px"},r.reason)))),it("div",{class:"row"},it("button",{class:"main",onclick:oa},"Keep going")),it("div",{class:"foot"},it("button",{class:"link",onclick:()=>q0()},"Start a new home")))}var na=null;function Vp(n,t){let e=(Math.max(-80,Math.min(79.99,n))+80)/Vr.step,i=(t+180)/Vr.step,r=Math.floor(e),o=Math.floor(i)%Vr.w,l=e-r,c=i-Math.floor(i),u=(d,f)=>Vr.d[d*Vr.w+f%Vr.w];na=(u(r,o)*(1-c)+u(r,o+1)*c)*(1-l)+(u(r+1,o)*(1-c)+u(r+1,o+1)*c)*l}var wT=()=>{na==null&&navigator.geolocation?.getCurrentPosition(n=>Vp(n.coords.latitude,n.coords.longitude),()=>{},{maximumAge:864e5,timeout:15e3})},Wr=null,rv=0;function TT(){Wr&&(removeEventListener("deviceorientation",Wr),removeEventListener("deviceorientationabsolute",Wr),Wr=null),clearTimeout(rv)}async function Up(n){let t=!0;try{typeof DeviceOrientationEvent<"u"&&DeviceOrientationEvent.requestPermission&&(t=await DeviceOrientationEvent.requestPermission(!0)==="granted")}catch{t=!1}hn.compass();let e=null,i=0,r=0,o=null,l=it("button",{class:"main",disabled:!0,onclick:()=>lr(n,is(o),o,Math.round(e)%360)},"Waiting for the compass"),c=it("p",{class:"sub",role:"status"},"");En("ask",it("h2",{},"Point your phone"),it("p",{class:"sub"},n.measure||"Hold the phone flat and point its top edge at the place."),c,it("div",{class:"row"},l),it("div",{class:"foot"},it("button",{class:"link",onclick:()=>Gp(n)},"Pick by hand instead")));let u=()=>{e==null&&(l.textContent="No compass found",c.textContent=t?"This device is not sending a compass reading. Open this link on your phone, or pick the direction by hand.":"Compass access was not allowed. Reload the page to allow it, or pick the direction by hand.")};wT(),Wr=d=>{let f=d.webkitCompassHeading;if(f==null){if(d.alpha==null||!(d.absolute||d.type==="deviceorientationabsolute"))return;f=360-d.alpha}f+=(screen.orientation?.angle||0)+(na||0);let g=f*Math.PI/180,m=e==null?1:.18;i+=(Math.sin(g)-i)*m,r+=(Math.cos(g)-r)*m,e=(Math.atan2(i,r)*180/Math.PI+360)%360;let _=k0[Math.round(e/45)%8];w0(e),_!==o&&(o=_,Ls(o),navigator.vibrate?.(8),l.disabled=!1,l.textContent=`Use ${is(o)}`);let M=na==null?"Allow location to correct for true north. It stays on your phone. Until then this can be off by up to 20\xB0.":`Corrected to true north for your area (${Math.abs(Math.round(na))}\xB0 ${na<0?"west":"east"}).`,w=Math.abs(d.beta||0)>40||Math.abs(d.gamma||0)>40,v=d.webkitCompassAccuracy<0||d.webkitCompassAccuracy>25;c.textContent=w?"Hold the phone flatter for a true reading.":v?"Weak signal. Move the phone in a figure of eight, away from metal.":M;let y=Xr("#readout");y.hidden=!1,y.replaceChildren(it("b",{},is(o)),it("span",{},Math.round(e)%360+"\xB0"))},addEventListener("deviceorientationabsolute",Wr),addEventListener("deviceorientation",Wr),rv=setTimeout(u,2500)}function sc(){Rp(),sn=[],td(Yt.home.type),$l(Yt.home.geo?.front),Yt.home.geo&&Vp(Yt.home.geo.lat,Yt.home.geo.lon);for(let n of Yt.history)if(n.zone){let t=rd(n.icon,n.zone,n.verdict?.status,n.topic,n.pos);t?.real&&(t.pin=n.pin,sn.push(t))}else n.tint&&Pp(n.tint,n.verdict?.status)}Yt.history=Yt.history.filter(n=>n.verdict||n.pos);qn()&&zp();for(let n of[-1,0,1,2]){let t=localStorage["vastuPlan"+n];t&&j0(t).then(e=>{let i=document.createElement("canvas");i.width=e.width,i.height=e.height,i.getContext("2d").drawImage(e,0,0),nd(i,n),sc()},()=>{})}sc();Xr("#brand").addEventListener("click",()=>{_n++,Z0()});Z0();
/*! Bundled license information:

leaflet/dist/leaflet-src.js:
  (* @preserve
   * Leaflet 1.9.4, a JS library for interactive maps. https://leafletjs.com
   * (c) 2010-2023 Vladimir Agafonkin, (c) 2010-2011 CloudMade
   *)

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
