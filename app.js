var H0=Object.create;var Dp=Object.defineProperty;var W0=Object.getOwnPropertyDescriptor;var X0=Object.getOwnPropertyNames;var Z0=Object.getPrototypeOf,q0=Object.prototype.hasOwnProperty;var Y0=(i,t)=>()=>{try{return t||i((t={exports:{}}).exports,t),t.exports}catch(e){throw t=0,e}};var J0=(i,t,e,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let r of X0(t))!q0.call(i,r)&&r!==e&&Dp(i,r,{get:()=>t[r],enumerable:!(n=W0(t,r))||n.enumerable});return i};var $0=(i,t,e)=>(e=i!=null?H0(Z0(i)):{},J0(t||!i||!i.__esModule?Dp(e,"default",{value:i,enumerable:!0}):e,i));var w_=Y0((Cu,b_)=>{(function(i,t){typeof Cu=="object"&&typeof b_<"u"?t(Cu):typeof define=="function"&&define.amd?define(["exports"],t):(i=typeof globalThis<"u"?globalThis:i||self,t(i.leaflet={}))})(Cu,(function(i){"use strict";var t="1.9.4";function e(s){var a,c,f,x;for(c=1,f=arguments.length;c<f;c++){x=arguments[c];for(a in x)s[a]=x[a]}return s}var n=Object.create||(function(){function s(){}return function(a){return s.prototype=a,new s}})();function r(s,a){var c=Array.prototype.slice;if(s.bind)return s.bind.apply(s,c.call(arguments,1));var f=c.call(arguments,2);return function(){return s.apply(a,f.length?f.concat(c.call(arguments)):arguments)}}var o=0;function l(s){return"_leaflet_id"in s||(s._leaflet_id=++o),s._leaflet_id}function h(s,a,c){var f,x,P,B;return B=function(){f=!1,x&&(P.apply(c,x),x=!1)},P=function(){f?x=arguments:(s.apply(c,arguments),setTimeout(B,a),f=!0)},P}function u(s,a,c){var f=a[1],x=a[0],P=f-x;return s===f&&c?s:((s-x)%P+P)%P+x}function d(){return!1}function p(s,a){if(a===!1)return s;var c=Math.pow(10,a===void 0?6:a);return Math.round(s*c)/c}function m(s){return s.trim?s.trim():s.replace(/^\s+|\s+$/g,"")}function g(s){return m(s).split(/\s+/)}function _(s,a){Object.prototype.hasOwnProperty.call(s,"options")||(s.options=s.options?n(s.options):{});for(var c in a)s.options[c]=a[c];return s.options}function S(s,a,c){var f=[];for(var x in s)f.push(encodeURIComponent(c?x.toUpperCase():x)+"="+encodeURIComponent(s[x]));return(!a||a.indexOf("?")===-1?"?":"&")+f.join("&")}var b=/\{ *([\w_ -]+) *\}/g;function v(s,a){return s.replace(b,function(c,f){var x=a[f];if(x===void 0)throw new Error("No value provided for variable "+c);return typeof x=="function"&&(x=x(a)),x})}var y=Array.isArray||function(s){return Object.prototype.toString.call(s)==="[object Array]"};function E(s,a){for(var c=0;c<s.length;c++)if(s[c]===a)return c;return-1}var I="data:image/gif;base64,R0lGODlhAQABAAD/ACwAAAAAAQABAAACADs=";function w(s){return window["webkit"+s]||window["moz"+s]||window["ms"+s]}var N=0;function R(s){var a=+new Date,c=Math.max(0,16-(a-N));return N=a+c,window.setTimeout(s,c)}var M=window.requestAnimationFrame||w("RequestAnimationFrame")||R,C=window.cancelAnimationFrame||w("CancelAnimationFrame")||w("CancelRequestAnimationFrame")||function(s){window.clearTimeout(s)};function F(s,a,c){if(c&&M===R)s.call(a);else return M.call(window,r(s,a))}function U(s){s&&C.call(window,s)}var H={__proto__:null,extend:e,create:n,bind:r,get lastId(){return o},stamp:l,throttle:h,wrapNum:u,falseFn:d,formatNum:p,trim:m,splitWords:g,setOptions:_,getParamString:S,template:v,isArray:y,indexOf:E,emptyImageUrl:I,requestFn:M,cancelFn:C,requestAnimFrame:F,cancelAnimFrame:U};function X(){}X.extend=function(s){var a=function(){_(this),this.initialize&&this.initialize.apply(this,arguments),this.callInitHooks()},c=a.__super__=this.prototype,f=n(c);f.constructor=a,a.prototype=f;for(var x in this)Object.prototype.hasOwnProperty.call(this,x)&&x!=="prototype"&&x!=="__super__"&&(a[x]=this[x]);return s.statics&&e(a,s.statics),s.includes&&(V(s.includes),e.apply(null,[f].concat(s.includes))),e(f,s),delete f.statics,delete f.includes,f.options&&(f.options=c.options?n(c.options):{},e(f.options,s.options)),f._initHooks=[],f.callInitHooks=function(){if(!this._initHooksCalled){c.callInitHooks&&c.callInitHooks.call(this),this._initHooksCalled=!0;for(var P=0,B=f._initHooks.length;P<B;P++)f._initHooks[P].call(this)}},a},X.include=function(s){var a=this.prototype.options;return e(this.prototype,s),s.options&&(this.prototype.options=a,this.mergeOptions(s.options)),this},X.mergeOptions=function(s){return e(this.prototype.options,s),this},X.addInitHook=function(s){var a=Array.prototype.slice.call(arguments,1),c=typeof s=="function"?s:function(){this[s].apply(this,a)};return this.prototype._initHooks=this.prototype._initHooks||[],this.prototype._initHooks.push(c),this};function V(s){if(!(typeof L>"u"||!L||!L.Mixin)){s=y(s)?s:[s];for(var a=0;a<s.length;a++)s[a]===L.Mixin.Events&&console.warn("Deprecated include of L.Mixin.Events: this property will be removed in future releases, please inherit from L.Evented instead.",new Error().stack)}}var Z={on:function(s,a,c){if(typeof s=="object")for(var f in s)this._on(f,s[f],a);else{s=g(s);for(var x=0,P=s.length;x<P;x++)this._on(s[x],a,c)}return this},off:function(s,a,c){if(!arguments.length)delete this._events;else if(typeof s=="object")for(var f in s)this._off(f,s[f],a);else{s=g(s);for(var x=arguments.length===1,P=0,B=s.length;P<B;P++)x?this._off(s[P]):this._off(s[P],a,c)}return this},_on:function(s,a,c,f){if(typeof a!="function"){console.warn("wrong listener type: "+typeof a);return}if(this._listens(s,a,c)===!1){c===this&&(c=void 0);var x={fn:a,ctx:c};f&&(x.once=!0),this._events=this._events||{},this._events[s]=this._events[s]||[],this._events[s].push(x)}},_off:function(s,a,c){var f,x,P;if(this._events&&(f=this._events[s],!!f)){if(arguments.length===1){if(this._firingCount)for(x=0,P=f.length;x<P;x++)f[x].fn=d;delete this._events[s];return}if(typeof a!="function"){console.warn("wrong listener type: "+typeof a);return}var B=this._listens(s,a,c);if(B!==!1){var Q=f[B];this._firingCount&&(Q.fn=d,this._events[s]=f=f.slice()),f.splice(B,1)}}},fire:function(s,a,c){if(!this.listens(s,c))return this;var f=e({},a,{type:s,target:this,sourceTarget:a&&a.sourceTarget||this});if(this._events){var x=this._events[s];if(x){this._firingCount=this._firingCount+1||1;for(var P=0,B=x.length;P<B;P++){var Q=x[P],st=Q.fn;Q.once&&this.off(s,st,Q.ctx),st.call(Q.ctx||this,f)}this._firingCount--}}return c&&this._propagateEvent(f),this},listens:function(s,a,c,f){typeof s!="string"&&console.warn('"string" type argument expected');var x=a;typeof a!="function"&&(f=!!a,x=void 0,c=void 0);var P=this._events&&this._events[s];if(P&&P.length&&this._listens(s,x,c)!==!1)return!0;if(f){for(var B in this._eventParents)if(this._eventParents[B].listens(s,a,c,f))return!0}return!1},_listens:function(s,a,c){if(!this._events)return!1;var f=this._events[s]||[];if(!a)return!!f.length;c===this&&(c=void 0);for(var x=0,P=f.length;x<P;x++)if(f[x].fn===a&&f[x].ctx===c)return x;return!1},once:function(s,a,c){if(typeof s=="object")for(var f in s)this._on(f,s[f],a,!0);else{s=g(s);for(var x=0,P=s.length;x<P;x++)this._on(s[x],a,c,!0)}return this},addEventParent:function(s){return this._eventParents=this._eventParents||{},this._eventParents[l(s)]=s,this},removeEventParent:function(s){return this._eventParents&&delete this._eventParents[l(s)],this},_propagateEvent:function(s){for(var a in this._eventParents)this._eventParents[a].fire(s.type,e({layer:s.target,propagatedFrom:s.target},s),!0)}};Z.addEventListener=Z.on,Z.removeEventListener=Z.clearAllEventListeners=Z.off,Z.addOneTimeEventListener=Z.once,Z.fireEvent=Z.fire,Z.hasEventListeners=Z.listens;var et=X.extend(Z);function Y(s,a,c){this.x=c?Math.round(s):s,this.y=c?Math.round(a):a}var K=Math.trunc||function(s){return s>0?Math.floor(s):Math.ceil(s)};Y.prototype={clone:function(){return new Y(this.x,this.y)},add:function(s){return this.clone()._add(J(s))},_add:function(s){return this.x+=s.x,this.y+=s.y,this},subtract:function(s){return this.clone()._subtract(J(s))},_subtract:function(s){return this.x-=s.x,this.y-=s.y,this},divideBy:function(s){return this.clone()._divideBy(s)},_divideBy:function(s){return this.x/=s,this.y/=s,this},multiplyBy:function(s){return this.clone()._multiplyBy(s)},_multiplyBy:function(s){return this.x*=s,this.y*=s,this},scaleBy:function(s){return new Y(this.x*s.x,this.y*s.y)},unscaleBy:function(s){return new Y(this.x/s.x,this.y/s.y)},round:function(){return this.clone()._round()},_round:function(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this},floor:function(){return this.clone()._floor()},_floor:function(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this},ceil:function(){return this.clone()._ceil()},_ceil:function(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this},trunc:function(){return this.clone()._trunc()},_trunc:function(){return this.x=K(this.x),this.y=K(this.y),this},distanceTo:function(s){s=J(s);var a=s.x-this.x,c=s.y-this.y;return Math.sqrt(a*a+c*c)},equals:function(s){return s=J(s),s.x===this.x&&s.y===this.y},contains:function(s){return s=J(s),Math.abs(s.x)<=Math.abs(this.x)&&Math.abs(s.y)<=Math.abs(this.y)},toString:function(){return"Point("+p(this.x)+", "+p(this.y)+")"}};function J(s,a,c){return s instanceof Y?s:y(s)?new Y(s[0],s[1]):s==null?s:typeof s=="object"&&"x"in s&&"y"in s?new Y(s.x,s.y):new Y(s,a,c)}function it(s,a){if(s)for(var c=a?[s,a]:s,f=0,x=c.length;f<x;f++)this.extend(c[f])}it.prototype={extend:function(s){var a,c;if(!s)return this;if(s instanceof Y||typeof s[0]=="number"||"x"in s)a=c=J(s);else if(s=ht(s),a=s.min,c=s.max,!a||!c)return this;return!this.min&&!this.max?(this.min=a.clone(),this.max=c.clone()):(this.min.x=Math.min(a.x,this.min.x),this.max.x=Math.max(c.x,this.max.x),this.min.y=Math.min(a.y,this.min.y),this.max.y=Math.max(c.y,this.max.y)),this},getCenter:function(s){return J((this.min.x+this.max.x)/2,(this.min.y+this.max.y)/2,s)},getBottomLeft:function(){return J(this.min.x,this.max.y)},getTopRight:function(){return J(this.max.x,this.min.y)},getTopLeft:function(){return this.min},getBottomRight:function(){return this.max},getSize:function(){return this.max.subtract(this.min)},contains:function(s){var a,c;return typeof s[0]=="number"||s instanceof Y?s=J(s):s=ht(s),s instanceof it?(a=s.min,c=s.max):a=c=s,a.x>=this.min.x&&c.x<=this.max.x&&a.y>=this.min.y&&c.y<=this.max.y},intersects:function(s){s=ht(s);var a=this.min,c=this.max,f=s.min,x=s.max,P=x.x>=a.x&&f.x<=c.x,B=x.y>=a.y&&f.y<=c.y;return P&&B},overlaps:function(s){s=ht(s);var a=this.min,c=this.max,f=s.min,x=s.max,P=x.x>a.x&&f.x<c.x,B=x.y>a.y&&f.y<c.y;return P&&B},isValid:function(){return!!(this.min&&this.max)},pad:function(s){var a=this.min,c=this.max,f=Math.abs(a.x-c.x)*s,x=Math.abs(a.y-c.y)*s;return ht(J(a.x-f,a.y-x),J(c.x+f,c.y+x))},equals:function(s){return s?(s=ht(s),this.min.equals(s.getTopLeft())&&this.max.equals(s.getBottomRight())):!1}};function ht(s,a){return!s||s instanceof it?s:new it(s,a)}function xt(s,a){if(s)for(var c=a?[s,a]:s,f=0,x=c.length;f<x;f++)this.extend(c[f])}xt.prototype={extend:function(s){var a=this._southWest,c=this._northEast,f,x;if(s instanceof Bt)f=s,x=s;else if(s instanceof xt){if(f=s._southWest,x=s._northEast,!f||!x)return this}else return s?this.extend(tt(s)||St(s)):this;return!a&&!c?(this._southWest=new Bt(f.lat,f.lng),this._northEast=new Bt(x.lat,x.lng)):(a.lat=Math.min(f.lat,a.lat),a.lng=Math.min(f.lng,a.lng),c.lat=Math.max(x.lat,c.lat),c.lng=Math.max(x.lng,c.lng)),this},pad:function(s){var a=this._southWest,c=this._northEast,f=Math.abs(a.lat-c.lat)*s,x=Math.abs(a.lng-c.lng)*s;return new xt(new Bt(a.lat-f,a.lng-x),new Bt(c.lat+f,c.lng+x))},getCenter:function(){return new Bt((this._southWest.lat+this._northEast.lat)/2,(this._southWest.lng+this._northEast.lng)/2)},getSouthWest:function(){return this._southWest},getNorthEast:function(){return this._northEast},getNorthWest:function(){return new Bt(this.getNorth(),this.getWest())},getSouthEast:function(){return new Bt(this.getSouth(),this.getEast())},getWest:function(){return this._southWest.lng},getSouth:function(){return this._southWest.lat},getEast:function(){return this._northEast.lng},getNorth:function(){return this._northEast.lat},contains:function(s){typeof s[0]=="number"||s instanceof Bt||"lat"in s?s=tt(s):s=St(s);var a=this._southWest,c=this._northEast,f,x;return s instanceof xt?(f=s.getSouthWest(),x=s.getNorthEast()):f=x=s,f.lat>=a.lat&&x.lat<=c.lat&&f.lng>=a.lng&&x.lng<=c.lng},intersects:function(s){s=St(s);var a=this._southWest,c=this._northEast,f=s.getSouthWest(),x=s.getNorthEast(),P=x.lat>=a.lat&&f.lat<=c.lat,B=x.lng>=a.lng&&f.lng<=c.lng;return P&&B},overlaps:function(s){s=St(s);var a=this._southWest,c=this._northEast,f=s.getSouthWest(),x=s.getNorthEast(),P=x.lat>a.lat&&f.lat<c.lat,B=x.lng>a.lng&&f.lng<c.lng;return P&&B},toBBoxString:function(){return[this.getWest(),this.getSouth(),this.getEast(),this.getNorth()].join(",")},equals:function(s,a){return s?(s=St(s),this._southWest.equals(s.getSouthWest(),a)&&this._northEast.equals(s.getNorthEast(),a)):!1},isValid:function(){return!!(this._southWest&&this._northEast)}};function St(s,a){return s instanceof xt?s:new xt(s,a)}function Bt(s,a,c){if(isNaN(s)||isNaN(a))throw new Error("Invalid LatLng object: ("+s+", "+a+")");this.lat=+s,this.lng=+a,c!==void 0&&(this.alt=+c)}Bt.prototype={equals:function(s,a){if(!s)return!1;s=tt(s);var c=Math.max(Math.abs(this.lat-s.lat),Math.abs(this.lng-s.lng));return c<=(a===void 0?1e-9:a)},toString:function(s){return"LatLng("+p(this.lat,s)+", "+p(this.lng,s)+")"},distanceTo:function(s){return zt.distance(this,tt(s))},wrap:function(){return zt.wrapLatLng(this)},toBounds:function(s){var a=180*s/40075017,c=a/Math.cos(Math.PI/180*this.lat);return St([this.lat-a,this.lng-c],[this.lat+a,this.lng+c])},clone:function(){return new Bt(this.lat,this.lng,this.alt)}};function tt(s,a,c){return s instanceof Bt?s:y(s)&&typeof s[0]!="object"?s.length===3?new Bt(s[0],s[1],s[2]):s.length===2?new Bt(s[0],s[1]):null:s==null?s:typeof s=="object"&&"lat"in s?new Bt(s.lat,"lng"in s?s.lng:s.lon,s.alt):a===void 0?null:new Bt(s,a,c)}var wt={latLngToPoint:function(s,a){var c=this.projection.project(s),f=this.scale(a);return this.transformation._transform(c,f)},pointToLatLng:function(s,a){var c=this.scale(a),f=this.transformation.untransform(s,c);return this.projection.unproject(f)},project:function(s){return this.projection.project(s)},unproject:function(s){return this.projection.unproject(s)},scale:function(s){return 256*Math.pow(2,s)},zoom:function(s){return Math.log(s/256)/Math.LN2},getProjectedBounds:function(s){if(this.infinite)return null;var a=this.projection.bounds,c=this.scale(s),f=this.transformation.transform(a.min,c),x=this.transformation.transform(a.max,c);return new it(f,x)},infinite:!1,wrapLatLng:function(s){var a=this.wrapLng?u(s.lng,this.wrapLng,!0):s.lng,c=this.wrapLat?u(s.lat,this.wrapLat,!0):s.lat,f=s.alt;return new Bt(c,a,f)},wrapLatLngBounds:function(s){var a=s.getCenter(),c=this.wrapLatLng(a),f=a.lat-c.lat,x=a.lng-c.lng;if(f===0&&x===0)return s;var P=s.getSouthWest(),B=s.getNorthEast(),Q=new Bt(P.lat-f,P.lng-x),st=new Bt(B.lat-f,B.lng-x);return new xt(Q,st)}},zt=e({},wt,{wrapLng:[-180,180],R:6371e3,distance:function(s,a){var c=Math.PI/180,f=s.lat*c,x=a.lat*c,P=Math.sin((a.lat-s.lat)*c/2),B=Math.sin((a.lng-s.lng)*c/2),Q=P*P+Math.cos(f)*Math.cos(x)*B*B,st=2*Math.atan2(Math.sqrt(Q),Math.sqrt(1-Q));return this.R*st}}),Jt=6378137,Dt={R:Jt,MAX_LATITUDE:85.0511287798,project:function(s){var a=Math.PI/180,c=this.MAX_LATITUDE,f=Math.max(Math.min(c,s.lat),-c),x=Math.sin(f*a);return new Y(this.R*s.lng*a,this.R*Math.log((1+x)/(1-x))/2)},unproject:function(s){var a=180/Math.PI;return new Bt((2*Math.atan(Math.exp(s.y/this.R))-Math.PI/2)*a,s.x*a/this.R)},bounds:(function(){var s=Jt*Math.PI;return new it([-s,-s],[s,s])})()};function Yt(s,a,c,f){if(y(s)){this._a=s[0],this._b=s[1],this._c=s[2],this._d=s[3];return}this._a=s,this._b=a,this._c=c,this._d=f}Yt.prototype={transform:function(s,a){return this._transform(s.clone(),a)},_transform:function(s,a){return a=a||1,s.x=a*(this._a*s.x+this._b),s.y=a*(this._c*s.y+this._d),s},untransform:function(s,a){return a=a||1,new Y((s.x/a-this._b)/this._a,(s.y/a-this._d)/this._c)}};function Ne(s,a,c,f){return new Yt(s,a,c,f)}var $t=e({},zt,{code:"EPSG:3857",projection:Dt,transformation:(function(){var s=.5/(Math.PI*Dt.R);return Ne(s,.5,-s,.5)})()}),de=e({},$t,{code:"EPSG:900913"});function be(s){return document.createElementNS("http://www.w3.org/2000/svg",s)}function dt(s,a){var c="",f,x,P,B,Q,st;for(f=0,P=s.length;f<P;f++){for(Q=s[f],x=0,B=Q.length;x<B;x++)st=Q[x],c+=(x?"L":"M")+st.x+" "+st.y;c+=a?at.svg?"z":"x":""}return c||"M0 0"}var Tt=document.documentElement.style,yt="ActiveXObject"in window,Xt=yt&&!document.addEventListener,It="msLaunchUri"in navigator&&!("documentMode"in document),ae=Gt("webkit"),qt=Gt("android"),fe=Gt("android 2")||Gt("android 3"),xe=parseInt(/WebKit\/([0-9]+)|$/.exec(navigator.userAgent)[1],10),Ae=qt&&Gt("Google")&&xe<537&&!("AudioNode"in window),G=!!window.opera,We=!It&&Gt("chrome"),pe=Gt("gecko")&&!ae&&!G&&!yt,De=!We&&Gt("safari"),Et=Gt("phantom"),Ge="OTransition"in Tt,Kt=navigator.platform.indexOf("Win")===0,se=yt&&"transition"in Tt,D="WebKitCSSMatrix"in window&&"m11"in new window.WebKitCSSMatrix&&!fe,T="MozPerspective"in Tt,$=!window.L_DISABLE_3D&&(se||D||T)&&!Ge&&!Et,mt=typeof orientation<"u"||Gt("mobile"),ut=mt&&ae,Ct=mt&&D,Lt=!window.PointerEvent&&window.MSPointerEvent,lt=!!(window.PointerEvent||Lt),ct="ontouchstart"in window||!!window.TouchEvent,Pt=!window.L_NO_TOUCH&&(ct||lt),Zt=mt&&G,O=mt&&pe,ot=(window.devicePixelRatio||window.screen.deviceXDPI/window.screen.logicalXDPI)>1,gt=(function(){var s=!1;try{var a=Object.defineProperty({},"passive",{get:function(){s=!0}});window.addEventListener("testPassiveEventSupport",d,a),window.removeEventListener("testPassiveEventSupport",d,a)}catch{}return s})(),Mt=(function(){return!!document.createElement("canvas").getContext})(),Nt=!!(document.createElementNS&&be("svg").createSVGRect),Ut=!!Nt&&(function(){var s=document.createElement("div");return s.innerHTML="<svg/>",(s.firstChild&&s.firstChild.namespaceURI)==="http://www.w3.org/2000/svg"})(),ie=!Nt&&(function(){try{var s=document.createElement("div");s.innerHTML='<v:shape adj="1"/>';var a=s.firstChild;return a.style.behavior="url(#default#VML)",a&&typeof a.adj=="object"}catch{return!1}})(),_t=navigator.platform.indexOf("Mac")===0,he=navigator.platform.indexOf("Linux")===0;function Gt(s){return navigator.userAgent.toLowerCase().indexOf(s)>=0}var at={ie:yt,ielt9:Xt,edge:It,webkit:ae,android:qt,android23:fe,androidStock:Ae,opera:G,chrome:We,gecko:pe,safari:De,phantom:Et,opera12:Ge,win:Kt,ie3d:se,webkit3d:D,gecko3d:T,any3d:$,mobile:mt,mobileWebkit:ut,mobileWebkit3d:Ct,msPointer:Lt,pointer:lt,touch:Pt,touchNative:ct,mobileOpera:Zt,mobileGecko:O,retina:ot,passiveEvents:gt,canvas:Mt,svg:Nt,vml:ie,inlineSvg:Ut,mac:_t,linux:he},ue=at.msPointer?"MSPointerDown":"pointerdown",Xe=at.msPointer?"MSPointerMove":"pointermove",Ii=at.msPointer?"MSPointerUp":"pointerup",Do=at.msPointer?"MSPointerCancel":"pointercancel",Xs={touchstart:ue,touchmove:Xe,touchend:Ii,touchcancel:Do},Dl={touchstart:Ys,touchmove:qs,touchend:qs,touchcancel:qs},Hn={},Uo=!1;function Wn(s,a,c){return a==="touchstart"&&Fl(),Dl[a]?(c=Dl[a].bind(this,c),s.addEventListener(Xs[a],c,!1),c):(console.warn("wrong event specified:",a),d)}function Oo(s,a,c){if(!Xs[a]){console.warn("wrong event specified:",a);return}s.removeEventListener(Xs[a],c,!1)}function Ul(s){Hn[s.pointerId]=s}function Ol(s){Hn[s.pointerId]&&(Hn[s.pointerId]=s)}function Zs(s){delete Hn[s.pointerId]}function Fl(){Uo||(document.addEventListener(ue,Ul,!0),document.addEventListener(Xe,Ol,!0),document.addEventListener(Ii,Zs,!0),document.addEventListener(Do,Zs,!0),Uo=!0)}function qs(s,a){if(a.pointerType!==(a.MSPOINTER_TYPE_MOUSE||"mouse")){a.touches=[];for(var c in Hn)a.touches.push(Hn[c]);a.changedTouches=[a],s(a)}}function Ys(s,a){a.MSPOINTER_TYPE_TOUCH&&a.pointerType===a.MSPOINTER_TYPE_TOUCH&&gi(a),qs(s,a)}function Iu(s){var a={},c,f;for(f in s)c=s[f],a[f]=c&&c.bind?c.bind(s):c;return s=a,a.type="dblclick",a.detail=2,a.isTrusted=!1,a._simulated=!0,a}var Bl=200;function zl(s,a){s.addEventListener("dblclick",a);var c=0,f;function x(P){if(P.detail!==1){f=P.detail;return}if(!(P.pointerType==="mouse"||P.sourceCapabilities&&!P.sourceCapabilities.firesTouchEvents)){var B=$f(P);if(!(B.some(function(st){return st instanceof HTMLLabelElement&&st.attributes.for})&&!B.some(function(st){return st instanceof HTMLInputElement||st instanceof HTMLSelectElement}))){var Q=Date.now();Q-c<=Bl?(f++,f===2&&a(Iu(P))):f=1,c=Q}}}return s.addEventListener("click",x),{dblclick:a,simDblclick:x}}function Nu(s,a){s.removeEventListener("dblclick",a.dblclick),s.removeEventListener("click",a.simDblclick)}var Fo=Oe(["transform","webkitTransform","OTransform","MozTransform","msTransform"]),Js=Oe(["webkitTransition","transition","OTransition","MozTransition","msTransition"]),Bo=Js==="webkitTransition"||Js==="OTransition"?Js+"End":"transitionend";function A(s){return typeof s=="string"?document.getElementById(s):s}function k(s,a){var c=s.style[a]||s.currentStyle&&s.currentStyle[a];if((!c||c==="auto")&&document.defaultView){var f=document.defaultView.getComputedStyle(s,null);c=f?f[a]:null}return c==="auto"?null:c}function q(s,a,c){var f=document.createElement(s);return f.className=a||"",c&&c.appendChild(f),f}function W(s){var a=s.parentNode;a&&a.removeChild(s)}function j(s){for(;s.firstChild;)s.removeChild(s.firstChild)}function bt(s){var a=s.parentNode;a&&a.lastChild!==s&&a.appendChild(s)}function Vt(s){var a=s.parentNode;a&&a.firstChild!==s&&a.insertBefore(s,a.firstChild)}function Rt(s,a){if(s.classList!==void 0)return s.classList.contains(a);var c=me(s);return c.length>0&&new RegExp("(^|\\s)"+a+"(\\s|$)").test(c)}function ft(s,a){if(s.classList!==void 0)for(var c=g(a),f=0,x=c.length;f<x;f++)s.classList.add(c[f]);else if(!Rt(s,a)){var P=me(s);te(s,(P?P+" ":"")+a)}}function Ot(s,a){s.classList!==void 0?s.classList.remove(a):te(s,m((" "+me(s)+" ").replace(" "+a+" "," ")))}function te(s,a){s.className.baseVal===void 0?s.className=a:s.className.baseVal=a}function me(s){return s.correspondingElement&&(s=s.correspondingElement),s.className.baseVal===void 0?s.className:s.className.baseVal}function kt(s,a){"opacity"in s.style?s.style.opacity=a:"filter"in s.style&&ge(s,a)}function ge(s,a){var c=!1,f="DXImageTransform.Microsoft.Alpha";try{c=s.filters.item(f)}catch{if(a===1)return}a=Math.round(a*100),c?(c.Enabled=a!==100,c.Opacity=a):s.style.filter+=" progid:"+f+"(opacity="+a+")"}function Oe(s){for(var a=document.documentElement.style,c=0;c<s.length;c++)if(s[c]in a)return s[c];return!1}function Ce(s,a,c){var f=a||new Y(0,0);s.style[Fo]=(at.ie3d?"translate("+f.x+"px,"+f.y+"px)":"translate3d("+f.x+"px,"+f.y+"px,0)")+(c?" scale("+c+")":"")}function le(s,a){s._leaflet_pos=a,at.any3d?Ce(s,a):(s.style.left=a.x+"px",s.style.top=a.y+"px")}function He(s){return s._leaflet_pos||new Y(0,0)}var Wt,Ke,Te;if("onselectstart"in document)Wt=function(){jt(window,"selectstart",gi)},Ke=function(){Be(window,"selectstart",gi)};else{var Fi=Oe(["userSelect","WebkitUserSelect","OUserSelect","MozUserSelect","msUserSelect"]);Wt=function(){if(Fi){var s=document.documentElement.style;Te=s[Fi],s[Fi]="none"}},Ke=function(){Fi&&(document.documentElement.style[Fi]=Te,Te=void 0)}}function ei(){jt(window,"dragstart",gi)}function vs(){Be(window,"dragstart",gi)}var Bi,ln;function we(s){for(;s.tabIndex===-1;)s=s.parentNode;s.style&&(Ze(),Bi=s,ln=s.style.outlineStyle,s.style.outlineStyle="none",jt(window,"keydown",Ze))}function Ze(){Bi&&(Bi.style.outlineStyle=ln,Bi=void 0,ln=void 0,Be(window,"keydown",Ze))}function Ni(s){do s=s.parentNode;while((!s.offsetWidth||!s.offsetHeight)&&s!==document.body);return s}function Ue(s){var a=s.getBoundingClientRect();return{x:a.width/s.offsetWidth||1,y:a.height/s.offsetHeight||1,boundingClientRect:a}}var je={__proto__:null,TRANSFORM:Fo,TRANSITION:Js,TRANSITION_END:Bo,get:A,getStyle:k,create:q,remove:W,empty:j,toFront:bt,toBack:Vt,hasClass:Rt,addClass:ft,removeClass:Ot,setClass:te,getClass:me,setOpacity:kt,testProp:Oe,setTransform:Ce,setPosition:le,getPosition:He,get disableTextSelection(){return Wt},get enableTextSelection(){return Ke},disableImageDrag:ei,enableImageDrag:vs,preventOutline:we,restoreOutline:Ze,getSizedParentNode:Ni,getScale:Ue};function jt(s,a,c,f){if(a&&typeof a=="object")for(var x in a)Uu(s,x,a[x],c);else{a=g(a);for(var P=0,B=a.length;P<B;P++)Uu(s,a[P],c,f)}return this}var zi="_leaflet_events";function Be(s,a,c,f){if(arguments.length===1)Jf(s),delete s[zi];else if(a&&typeof a=="object")for(var x in a)Ou(s,x,a[x],c);else if(a=g(a),arguments.length===2)Jf(s,function(Q){return E(a,Q)!==-1});else for(var P=0,B=a.length;P<B;P++)Ou(s,a[P],c,f);return this}function Jf(s,a){for(var c in s[zi]){var f=c.split(/\d/)[0];(!a||a(f))&&Ou(s,f,null,null,c)}}var Du={mouseenter:"mouseover",mouseleave:"mouseout",wheel:!("onwheel"in window)&&"mousewheel"};function Uu(s,a,c,f){var x=a+l(c)+(f?"_"+l(f):"");if(s[zi]&&s[zi][x])return this;var P=function(Q){return c.call(f||s,Q||window.event)},B=P;!at.touchNative&&at.pointer&&a.indexOf("touch")===0?P=Wn(s,a,P):at.touch&&a==="dblclick"?P=zl(s,P):"addEventListener"in s?a==="touchstart"||a==="touchmove"||a==="wheel"||a==="mousewheel"?s.addEventListener(Du[a]||a,P,at.passiveEvents?{passive:!1}:!1):a==="mouseenter"||a==="mouseleave"?(P=function(Q){Q=Q||window.event,Bu(s,Q)&&B(Q)},s.addEventListener(Du[a],P,!1)):s.addEventListener(a,B,!1):s.attachEvent("on"+a,P),s[zi]=s[zi]||{},s[zi][x]=P}function Ou(s,a,c,f,x){x=x||a+l(c)+(f?"_"+l(f):"");var P=s[zi]&&s[zi][x];if(!P)return this;!at.touchNative&&at.pointer&&a.indexOf("touch")===0?Oo(s,a,P):at.touch&&a==="dblclick"?Nu(s,P):"removeEventListener"in s?s.removeEventListener(Du[a]||a,P,!1):s.detachEvent("on"+a,P),s[zi][x]=null}function $s(s){return s.stopPropagation?s.stopPropagation():s.originalEvent?s.originalEvent._stopped=!0:s.cancelBubble=!0,this}function Fu(s){return Uu(s,"wheel",$s),this}function zo(s){return jt(s,"mousedown touchstart dblclick contextmenu",$s),s._leaflet_disable_click=!0,this}function gi(s){return s.preventDefault?s.preventDefault():s.returnValue=!1,this}function Ks(s){return gi(s),$s(s),this}function $f(s){if(s.composedPath)return s.composedPath();for(var a=[],c=s.target;c;)a.push(c),c=c.parentNode;return a}function Kf(s,a){if(!a)return new Y(s.clientX,s.clientY);var c=Ue(a),f=c.boundingClientRect;return new Y((s.clientX-f.left)/c.x-a.clientLeft,(s.clientY-f.top)/c.y-a.clientTop)}var $_=at.linux&&at.chrome?window.devicePixelRatio:at.mac?window.devicePixelRatio*3:window.devicePixelRatio>0?2*window.devicePixelRatio:1;function jf(s){return at.edge?s.wheelDeltaY/2:s.deltaY&&s.deltaMode===0?-s.deltaY/$_:s.deltaY&&s.deltaMode===1?-s.deltaY*20:s.deltaY&&s.deltaMode===2?-s.deltaY*60:s.deltaX||s.deltaZ?0:s.wheelDelta?(s.wheelDeltaY||s.wheelDelta)/2:s.detail&&Math.abs(s.detail)<32765?-s.detail*20:s.detail?s.detail/-32765*60:0}function Bu(s,a){var c=a.relatedTarget;if(!c)return!0;try{for(;c&&c!==s;)c=c.parentNode}catch{return!1}return c!==s}var K_={__proto__:null,on:jt,off:Be,stopPropagation:$s,disableScrollPropagation:Fu,disableClickPropagation:zo,preventDefault:gi,stop:Ks,getPropagationPath:$f,getMousePosition:Kf,getWheelDelta:jf,isExternalTarget:Bu,addListener:jt,removeListener:Be},Qf=et.extend({run:function(s,a,c,f){this.stop(),this._el=s,this._inProgress=!0,this._duration=c||.25,this._easeOutPower=1/Math.max(f||.5,.2),this._startPos=He(s),this._offset=a.subtract(this._startPos),this._startTime=+new Date,this.fire("start"),this._animate()},stop:function(){this._inProgress&&(this._step(!0),this._complete())},_animate:function(){this._animId=F(this._animate,this),this._step()},_step:function(s){var a=+new Date-this._startTime,c=this._duration*1e3;a<c?this._runFrame(this._easeOut(a/c),s):(this._runFrame(1),this._complete())},_runFrame:function(s,a){var c=this._startPos.add(this._offset.multiplyBy(s));a&&c._round(),le(this._el,c),this.fire("step")},_complete:function(){U(this._animId),this._inProgress=!1,this.fire("end")},_easeOut:function(s){return 1-Math.pow(1-s,this._easeOutPower)}}),Pe=et.extend({options:{crs:$t,center:void 0,zoom:void 0,minZoom:void 0,maxZoom:void 0,layers:[],maxBounds:void 0,renderer:void 0,zoomAnimation:!0,zoomAnimationThreshold:4,fadeAnimation:!0,markerZoomAnimation:!0,transform3DLimit:8388608,zoomSnap:1,zoomDelta:1,trackResize:!0},initialize:function(s,a){a=_(this,a),this._handlers=[],this._layers={},this._zoomBoundLayers={},this._sizeChanged=!0,this._initContainer(s),this._initLayout(),this._onResize=r(this._onResize,this),this._initEvents(),a.maxBounds&&this.setMaxBounds(a.maxBounds),a.zoom!==void 0&&(this._zoom=this._limitZoom(a.zoom)),a.center&&a.zoom!==void 0&&this.setView(tt(a.center),a.zoom,{reset:!0}),this.callInitHooks(),this._zoomAnimated=Js&&at.any3d&&!at.mobileOpera&&this.options.zoomAnimation,this._zoomAnimated&&(this._createAnimProxy(),jt(this._proxy,Bo,this._catchTransitionEnd,this)),this._addLayers(this.options.layers)},setView:function(s,a,c){if(a=a===void 0?this._zoom:this._limitZoom(a),s=this._limitCenter(tt(s),a,this.options.maxBounds),c=c||{},this._stop(),this._loaded&&!c.reset&&c!==!0){c.animate!==void 0&&(c.zoom=e({animate:c.animate},c.zoom),c.pan=e({animate:c.animate,duration:c.duration},c.pan));var f=this._zoom!==a?this._tryAnimatedZoom&&this._tryAnimatedZoom(s,a,c.zoom):this._tryAnimatedPan(s,c.pan);if(f)return clearTimeout(this._sizeTimer),this}return this._resetView(s,a,c.pan&&c.pan.noMoveStart),this},setZoom:function(s,a){return this._loaded?this.setView(this.getCenter(),s,{zoom:a}):(this._zoom=s,this)},zoomIn:function(s,a){return s=s||(at.any3d?this.options.zoomDelta:1),this.setZoom(this._zoom+s,a)},zoomOut:function(s,a){return s=s||(at.any3d?this.options.zoomDelta:1),this.setZoom(this._zoom-s,a)},setZoomAround:function(s,a,c){var f=this.getZoomScale(a),x=this.getSize().divideBy(2),P=s instanceof Y?s:this.latLngToContainerPoint(s),B=P.subtract(x).multiplyBy(1-1/f),Q=this.containerPointToLatLng(x.add(B));return this.setView(Q,a,{zoom:c})},_getBoundsCenterZoom:function(s,a){a=a||{},s=s.getBounds?s.getBounds():St(s);var c=J(a.paddingTopLeft||a.padding||[0,0]),f=J(a.paddingBottomRight||a.padding||[0,0]),x=this.getBoundsZoom(s,!1,c.add(f));if(x=typeof a.maxZoom=="number"?Math.min(a.maxZoom,x):x,x===1/0)return{center:s.getCenter(),zoom:x};var P=f.subtract(c).divideBy(2),B=this.project(s.getSouthWest(),x),Q=this.project(s.getNorthEast(),x),st=this.unproject(B.add(Q).divideBy(2).add(P),x);return{center:st,zoom:x}},fitBounds:function(s,a){if(s=St(s),!s.isValid())throw new Error("Bounds are not valid.");var c=this._getBoundsCenterZoom(s,a);return this.setView(c.center,c.zoom,a)},fitWorld:function(s){return this.fitBounds([[-90,-180],[90,180]],s)},panTo:function(s,a){return this.setView(s,this._zoom,{pan:a})},panBy:function(s,a){if(s=J(s).round(),a=a||{},!s.x&&!s.y)return this.fire("moveend");if(a.animate!==!0&&!this.getSize().contains(s))return this._resetView(this.unproject(this.project(this.getCenter()).add(s)),this.getZoom()),this;if(this._panAnim||(this._panAnim=new Qf,this._panAnim.on({step:this._onPanTransitionStep,end:this._onPanTransitionEnd},this)),a.noMoveStart||this.fire("movestart"),a.animate!==!1){ft(this._mapPane,"leaflet-pan-anim");var c=this._getMapPanePos().subtract(s).round();this._panAnim.run(this._mapPane,c,a.duration||.25,a.easeLinearity)}else this._rawPanBy(s),this.fire("move").fire("moveend");return this},flyTo:function(s,a,c){if(c=c||{},c.animate===!1||!at.any3d)return this.setView(s,a,c);this._stop();var f=this.project(this.getCenter()),x=this.project(s),P=this.getSize(),B=this._zoom;s=tt(s),a=a===void 0?B:a;var Q=Math.max(P.x,P.y),st=Q*this.getZoomScale(B,a),vt=x.distanceTo(f)||1,Ht=1.42,oe=Ht*Ht;function ye(ii){var Kl=ii?-1:1,z0=ii?st:Q,k0=st*st-Q*Q+Kl*oe*oe*vt*vt,G0=2*z0*oe*vt,Ju=k0/G0,Np=Math.sqrt(Ju*Ju+1)-Ju,V0=Np<1e-9?-18:Math.log(Np);return V0}function wi(ii){return(Math.exp(ii)-Math.exp(-ii))/2}function hi(ii){return(Math.exp(ii)+Math.exp(-ii))/2}function Ki(ii){return wi(ii)/hi(ii)}var Di=ye(0);function Lr(ii){return Q*(hi(Di)/hi(Di+Ht*ii))}function U0(ii){return Q*(hi(Di)*Ki(Di+Ht*ii)-wi(Di))/oe}function O0(ii){return 1-Math.pow(1-ii,1.5)}var F0=Date.now(),Lp=(ye(1)-Di)/Ht,B0=c.duration?1e3*c.duration:1e3*Lp*.8;function Ip(){var ii=(Date.now()-F0)/B0,Kl=O0(ii)*Lp;ii<=1?(this._flyToFrame=F(Ip,this),this._move(this.unproject(f.add(x.subtract(f).multiplyBy(U0(Kl)/vt)),B),this.getScaleZoom(Q/Lr(Kl),B),{flyTo:!0})):this._move(s,a)._moveEnd(!0)}return this._moveStart(!0,c.noMoveStart),Ip.call(this),this},flyToBounds:function(s,a){var c=this._getBoundsCenterZoom(s,a);return this.flyTo(c.center,c.zoom,a)},setMaxBounds:function(s){return s=St(s),this.listens("moveend",this._panInsideMaxBounds)&&this.off("moveend",this._panInsideMaxBounds),s.isValid()?(this.options.maxBounds=s,this._loaded&&this._panInsideMaxBounds(),this.on("moveend",this._panInsideMaxBounds)):(this.options.maxBounds=null,this)},setMinZoom:function(s){var a=this.options.minZoom;return this.options.minZoom=s,this._loaded&&a!==s&&(this.fire("zoomlevelschange"),this.getZoom()<this.options.minZoom)?this.setZoom(s):this},setMaxZoom:function(s){var a=this.options.maxZoom;return this.options.maxZoom=s,this._loaded&&a!==s&&(this.fire("zoomlevelschange"),this.getZoom()>this.options.maxZoom)?this.setZoom(s):this},panInsideBounds:function(s,a){this._enforcingBounds=!0;var c=this.getCenter(),f=this._limitCenter(c,this._zoom,St(s));return c.equals(f)||this.panTo(f,a),this._enforcingBounds=!1,this},panInside:function(s,a){a=a||{};var c=J(a.paddingTopLeft||a.padding||[0,0]),f=J(a.paddingBottomRight||a.padding||[0,0]),x=this.project(this.getCenter()),P=this.project(s),B=this.getPixelBounds(),Q=ht([B.min.add(c),B.max.subtract(f)]),st=Q.getSize();if(!Q.contains(P)){this._enforcingBounds=!0;var vt=P.subtract(Q.getCenter()),Ht=Q.extend(P).getSize().subtract(st);x.x+=vt.x<0?-Ht.x:Ht.x,x.y+=vt.y<0?-Ht.y:Ht.y,this.panTo(this.unproject(x),a),this._enforcingBounds=!1}return this},invalidateSize:function(s){if(!this._loaded)return this;s=e({animate:!1,pan:!0},s===!0?{animate:!0}:s);var a=this.getSize();this._sizeChanged=!0,this._lastCenter=null;var c=this.getSize(),f=a.divideBy(2).round(),x=c.divideBy(2).round(),P=f.subtract(x);return!P.x&&!P.y?this:(s.animate&&s.pan?this.panBy(P):(s.pan&&this._rawPanBy(P),this.fire("move"),s.debounceMoveend?(clearTimeout(this._sizeTimer),this._sizeTimer=setTimeout(r(this.fire,this,"moveend"),200)):this.fire("moveend")),this.fire("resize",{oldSize:a,newSize:c}))},stop:function(){return this.setZoom(this._limitZoom(this._zoom)),this.options.zoomSnap||this.fire("viewreset"),this._stop()},locate:function(s){if(s=this._locateOptions=e({timeout:1e4,watch:!1},s),!("geolocation"in navigator))return this._handleGeolocationError({code:0,message:"Geolocation not supported."}),this;var a=r(this._handleGeolocationResponse,this),c=r(this._handleGeolocationError,this);return s.watch?this._locationWatchId=navigator.geolocation.watchPosition(a,c,s):navigator.geolocation.getCurrentPosition(a,c,s),this},stopLocate:function(){return navigator.geolocation&&navigator.geolocation.clearWatch&&navigator.geolocation.clearWatch(this._locationWatchId),this._locateOptions&&(this._locateOptions.setView=!1),this},_handleGeolocationError:function(s){if(this._container._leaflet_id){var a=s.code,c=s.message||(a===1?"permission denied":a===2?"position unavailable":"timeout");this._locateOptions.setView&&!this._loaded&&this.fitWorld(),this.fire("locationerror",{code:a,message:"Geolocation error: "+c+"."})}},_handleGeolocationResponse:function(s){if(this._container._leaflet_id){var a=s.coords.latitude,c=s.coords.longitude,f=new Bt(a,c),x=f.toBounds(s.coords.accuracy*2),P=this._locateOptions;if(P.setView){var B=this.getBoundsZoom(x);this.setView(f,P.maxZoom?Math.min(B,P.maxZoom):B)}var Q={latlng:f,bounds:x,timestamp:s.timestamp};for(var st in s.coords)typeof s.coords[st]=="number"&&(Q[st]=s.coords[st]);this.fire("locationfound",Q)}},addHandler:function(s,a){if(!a)return this;var c=this[s]=new a(this);return this._handlers.push(c),this.options[s]&&c.enable(),this},remove:function(){if(this._initEvents(!0),this.options.maxBounds&&this.off("moveend",this._panInsideMaxBounds),this._containerId!==this._container._leaflet_id)throw new Error("Map container is being reused by another instance");try{delete this._container._leaflet_id,delete this._containerId}catch{this._container._leaflet_id=void 0,this._containerId=void 0}this._locationWatchId!==void 0&&this.stopLocate(),this._stop(),W(this._mapPane),this._clearControlPos&&this._clearControlPos(),this._resizeRequest&&(U(this._resizeRequest),this._resizeRequest=null),this._clearHandlers(),this._loaded&&this.fire("unload");var s;for(s in this._layers)this._layers[s].remove();for(s in this._panes)W(this._panes[s]);return this._layers=[],this._panes=[],delete this._mapPane,delete this._renderer,this},createPane:function(s,a){var c="leaflet-pane"+(s?" leaflet-"+s.replace("Pane","")+"-pane":""),f=q("div",c,a||this._mapPane);return s&&(this._panes[s]=f),f},getCenter:function(){return this._checkIfLoaded(),this._lastCenter&&!this._moved()?this._lastCenter.clone():this.layerPointToLatLng(this._getCenterLayerPoint())},getZoom:function(){return this._zoom},getBounds:function(){var s=this.getPixelBounds(),a=this.unproject(s.getBottomLeft()),c=this.unproject(s.getTopRight());return new xt(a,c)},getMinZoom:function(){return this.options.minZoom===void 0?this._layersMinZoom||0:this.options.minZoom},getMaxZoom:function(){return this.options.maxZoom===void 0?this._layersMaxZoom===void 0?1/0:this._layersMaxZoom:this.options.maxZoom},getBoundsZoom:function(s,a,c){s=St(s),c=J(c||[0,0]);var f=this.getZoom()||0,x=this.getMinZoom(),P=this.getMaxZoom(),B=s.getNorthWest(),Q=s.getSouthEast(),st=this.getSize().subtract(c),vt=ht(this.project(Q,f),this.project(B,f)).getSize(),Ht=at.any3d?this.options.zoomSnap:1,oe=st.x/vt.x,ye=st.y/vt.y,wi=a?Math.max(oe,ye):Math.min(oe,ye);return f=this.getScaleZoom(wi,f),Ht&&(f=Math.round(f/(Ht/100))*(Ht/100),f=a?Math.ceil(f/Ht)*Ht:Math.floor(f/Ht)*Ht),Math.max(x,Math.min(P,f))},getSize:function(){return(!this._size||this._sizeChanged)&&(this._size=new Y(this._container.clientWidth||0,this._container.clientHeight||0),this._sizeChanged=!1),this._size.clone()},getPixelBounds:function(s,a){var c=this._getTopLeftPoint(s,a);return new it(c,c.add(this.getSize()))},getPixelOrigin:function(){return this._checkIfLoaded(),this._pixelOrigin},getPixelWorldBounds:function(s){return this.options.crs.getProjectedBounds(s===void 0?this.getZoom():s)},getPane:function(s){return typeof s=="string"?this._panes[s]:s},getPanes:function(){return this._panes},getContainer:function(){return this._container},getZoomScale:function(s,a){var c=this.options.crs;return a=a===void 0?this._zoom:a,c.scale(s)/c.scale(a)},getScaleZoom:function(s,a){var c=this.options.crs;a=a===void 0?this._zoom:a;var f=c.zoom(s*c.scale(a));return isNaN(f)?1/0:f},project:function(s,a){return a=a===void 0?this._zoom:a,this.options.crs.latLngToPoint(tt(s),a)},unproject:function(s,a){return a=a===void 0?this._zoom:a,this.options.crs.pointToLatLng(J(s),a)},layerPointToLatLng:function(s){var a=J(s).add(this.getPixelOrigin());return this.unproject(a)},latLngToLayerPoint:function(s){var a=this.project(tt(s))._round();return a._subtract(this.getPixelOrigin())},wrapLatLng:function(s){return this.options.crs.wrapLatLng(tt(s))},wrapLatLngBounds:function(s){return this.options.crs.wrapLatLngBounds(St(s))},distance:function(s,a){return this.options.crs.distance(tt(s),tt(a))},containerPointToLayerPoint:function(s){return J(s).subtract(this._getMapPanePos())},layerPointToContainerPoint:function(s){return J(s).add(this._getMapPanePos())},containerPointToLatLng:function(s){var a=this.containerPointToLayerPoint(J(s));return this.layerPointToLatLng(a)},latLngToContainerPoint:function(s){return this.layerPointToContainerPoint(this.latLngToLayerPoint(tt(s)))},mouseEventToContainerPoint:function(s){return Kf(s,this._container)},mouseEventToLayerPoint:function(s){return this.containerPointToLayerPoint(this.mouseEventToContainerPoint(s))},mouseEventToLatLng:function(s){return this.layerPointToLatLng(this.mouseEventToLayerPoint(s))},_initContainer:function(s){var a=this._container=A(s);if(a){if(a._leaflet_id)throw new Error("Map container is already initialized.")}else throw new Error("Map container not found.");jt(a,"scroll",this._onScroll,this),this._containerId=l(a)},_initLayout:function(){var s=this._container;this._fadeAnimated=this.options.fadeAnimation&&at.any3d,ft(s,"leaflet-container"+(at.touch?" leaflet-touch":"")+(at.retina?" leaflet-retina":"")+(at.ielt9?" leaflet-oldie":"")+(at.safari?" leaflet-safari":"")+(this._fadeAnimated?" leaflet-fade-anim":""));var a=k(s,"position");a!=="absolute"&&a!=="relative"&&a!=="fixed"&&a!=="sticky"&&(s.style.position="relative"),this._initPanes(),this._initControlPos&&this._initControlPos()},_initPanes:function(){var s=this._panes={};this._paneRenderers={},this._mapPane=this.createPane("mapPane",this._container),le(this._mapPane,new Y(0,0)),this.createPane("tilePane"),this.createPane("overlayPane"),this.createPane("shadowPane"),this.createPane("markerPane"),this.createPane("tooltipPane"),this.createPane("popupPane"),this.options.markerZoomAnimation||(ft(s.markerPane,"leaflet-zoom-hide"),ft(s.shadowPane,"leaflet-zoom-hide"))},_resetView:function(s,a,c){le(this._mapPane,new Y(0,0));var f=!this._loaded;this._loaded=!0,a=this._limitZoom(a),this.fire("viewprereset");var x=this._zoom!==a;this._moveStart(x,c)._move(s,a)._moveEnd(x),this.fire("viewreset"),f&&this.fire("load")},_moveStart:function(s,a){return s&&this.fire("zoomstart"),a||this.fire("movestart"),this},_move:function(s,a,c,f){a===void 0&&(a=this._zoom);var x=this._zoom!==a;return this._zoom=a,this._lastCenter=s,this._pixelOrigin=this._getNewPixelOrigin(s),f?c&&c.pinch&&this.fire("zoom",c):((x||c&&c.pinch)&&this.fire("zoom",c),this.fire("move",c)),this},_moveEnd:function(s){return s&&this.fire("zoomend"),this.fire("moveend")},_stop:function(){return U(this._flyToFrame),this._panAnim&&this._panAnim.stop(),this},_rawPanBy:function(s){le(this._mapPane,this._getMapPanePos().subtract(s))},_getZoomSpan:function(){return this.getMaxZoom()-this.getMinZoom()},_panInsideMaxBounds:function(){this._enforcingBounds||this.panInsideBounds(this.options.maxBounds)},_checkIfLoaded:function(){if(!this._loaded)throw new Error("Set map center and zoom first.")},_initEvents:function(s){this._targets={},this._targets[l(this._container)]=this;var a=s?Be:jt;a(this._container,"click dblclick mousedown mouseup mouseover mouseout mousemove contextmenu keypress keydown keyup",this._handleDOMEvent,this),this.options.trackResize&&a(window,"resize",this._onResize,this),at.any3d&&this.options.transform3DLimit&&(s?this.off:this.on).call(this,"moveend",this._onMoveEnd)},_onResize:function(){U(this._resizeRequest),this._resizeRequest=F(function(){this.invalidateSize({debounceMoveend:!0})},this)},_onScroll:function(){this._container.scrollTop=0,this._container.scrollLeft=0},_onMoveEnd:function(){var s=this._getMapPanePos();Math.max(Math.abs(s.x),Math.abs(s.y))>=this.options.transform3DLimit&&this._resetView(this.getCenter(),this.getZoom())},_findEventTargets:function(s,a){for(var c=[],f,x=a==="mouseout"||a==="mouseover",P=s.target||s.srcElement,B=!1;P;){if(f=this._targets[l(P)],f&&(a==="click"||a==="preclick")&&this._draggableMoved(f)){B=!0;break}if(f&&f.listens(a,!0)&&(x&&!Bu(P,s)||(c.push(f),x))||P===this._container)break;P=P.parentNode}return!c.length&&!B&&!x&&this.listens(a,!0)&&(c=[this]),c},_isClickDisabled:function(s){for(;s&&s!==this._container;){if(s._leaflet_disable_click)return!0;s=s.parentNode}},_handleDOMEvent:function(s){var a=s.target||s.srcElement;if(!(!this._loaded||a._leaflet_disable_events||s.type==="click"&&this._isClickDisabled(a))){var c=s.type;c==="mousedown"&&we(a),this._fireDOMEvent(s,c)}},_mouseEvents:["click","dblclick","mouseover","mouseout","contextmenu"],_fireDOMEvent:function(s,a,c){if(s.type==="click"){var f=e({},s);f.type="preclick",this._fireDOMEvent(f,f.type,c)}var x=this._findEventTargets(s,a);if(c){for(var P=[],B=0;B<c.length;B++)c[B].listens(a,!0)&&P.push(c[B]);x=P.concat(x)}if(x.length){a==="contextmenu"&&gi(s);var Q=x[0],st={originalEvent:s};if(s.type!=="keypress"&&s.type!=="keydown"&&s.type!=="keyup"){var vt=Q.getLatLng&&(!Q._radius||Q._radius<=10);st.containerPoint=vt?this.latLngToContainerPoint(Q.getLatLng()):this.mouseEventToContainerPoint(s),st.layerPoint=this.containerPointToLayerPoint(st.containerPoint),st.latlng=vt?Q.getLatLng():this.layerPointToLatLng(st.layerPoint)}for(B=0;B<x.length;B++)if(x[B].fire(a,st,!0),st.originalEvent._stopped||x[B].options.bubblingMouseEvents===!1&&E(this._mouseEvents,a)!==-1)return}},_draggableMoved:function(s){return s=s.dragging&&s.dragging.enabled()?s:this,s.dragging&&s.dragging.moved()||this.boxZoom&&this.boxZoom.moved()},_clearHandlers:function(){for(var s=0,a=this._handlers.length;s<a;s++)this._handlers[s].disable()},whenReady:function(s,a){return this._loaded?s.call(a||this,{target:this}):this.on("load",s,a),this},_getMapPanePos:function(){return He(this._mapPane)||new Y(0,0)},_moved:function(){var s=this._getMapPanePos();return s&&!s.equals([0,0])},_getTopLeftPoint:function(s,a){var c=s&&a!==void 0?this._getNewPixelOrigin(s,a):this.getPixelOrigin();return c.subtract(this._getMapPanePos())},_getNewPixelOrigin:function(s,a){var c=this.getSize()._divideBy(2);return this.project(s,a)._subtract(c)._add(this._getMapPanePos())._round()},_latLngToNewLayerPoint:function(s,a,c){var f=this._getNewPixelOrigin(c,a);return this.project(s,a)._subtract(f)},_latLngBoundsToNewLayerBounds:function(s,a,c){var f=this._getNewPixelOrigin(c,a);return ht([this.project(s.getSouthWest(),a)._subtract(f),this.project(s.getNorthWest(),a)._subtract(f),this.project(s.getSouthEast(),a)._subtract(f),this.project(s.getNorthEast(),a)._subtract(f)])},_getCenterLayerPoint:function(){return this.containerPointToLayerPoint(this.getSize()._divideBy(2))},_getCenterOffset:function(s){return this.latLngToLayerPoint(s).subtract(this._getCenterLayerPoint())},_limitCenter:function(s,a,c){if(!c)return s;var f=this.project(s,a),x=this.getSize().divideBy(2),P=new it(f.subtract(x),f.add(x)),B=this._getBoundsOffset(P,c,a);return Math.abs(B.x)<=1&&Math.abs(B.y)<=1?s:this.unproject(f.add(B),a)},_limitOffset:function(s,a){if(!a)return s;var c=this.getPixelBounds(),f=new it(c.min.add(s),c.max.add(s));return s.add(this._getBoundsOffset(f,a))},_getBoundsOffset:function(s,a,c){var f=ht(this.project(a.getNorthEast(),c),this.project(a.getSouthWest(),c)),x=f.min.subtract(s.min),P=f.max.subtract(s.max),B=this._rebound(x.x,-P.x),Q=this._rebound(x.y,-P.y);return new Y(B,Q)},_rebound:function(s,a){return s+a>0?Math.round(s-a)/2:Math.max(0,Math.ceil(s))-Math.max(0,Math.floor(a))},_limitZoom:function(s){var a=this.getMinZoom(),c=this.getMaxZoom(),f=at.any3d?this.options.zoomSnap:1;return f&&(s=Math.round(s/f)*f),Math.max(a,Math.min(c,s))},_onPanTransitionStep:function(){this.fire("move")},_onPanTransitionEnd:function(){Ot(this._mapPane,"leaflet-pan-anim"),this.fire("moveend")},_tryAnimatedPan:function(s,a){var c=this._getCenterOffset(s)._trunc();return(a&&a.animate)!==!0&&!this.getSize().contains(c)?!1:(this.panBy(c,a),!0)},_createAnimProxy:function(){var s=this._proxy=q("div","leaflet-proxy leaflet-zoom-animated");this._panes.mapPane.appendChild(s),this.on("zoomanim",function(a){var c=Fo,f=this._proxy.style[c];Ce(this._proxy,this.project(a.center,a.zoom),this.getZoomScale(a.zoom,1)),f===this._proxy.style[c]&&this._animatingZoom&&this._onZoomTransitionEnd()},this),this.on("load moveend",this._animMoveEnd,this),this._on("unload",this._destroyAnimProxy,this)},_destroyAnimProxy:function(){W(this._proxy),this.off("load moveend",this._animMoveEnd,this),delete this._proxy},_animMoveEnd:function(){var s=this.getCenter(),a=this.getZoom();Ce(this._proxy,this.project(s,a),this.getZoomScale(a,1))},_catchTransitionEnd:function(s){this._animatingZoom&&s.propertyName.indexOf("transform")>=0&&this._onZoomTransitionEnd()},_nothingToAnimate:function(){return!this._container.getElementsByClassName("leaflet-zoom-animated").length},_tryAnimatedZoom:function(s,a,c){if(this._animatingZoom)return!0;if(c=c||{},!this._zoomAnimated||c.animate===!1||this._nothingToAnimate()||Math.abs(a-this._zoom)>this.options.zoomAnimationThreshold)return!1;var f=this.getZoomScale(a),x=this._getCenterOffset(s)._divideBy(1-1/f);return c.animate!==!0&&!this.getSize().contains(x)?!1:(F(function(){this._moveStart(!0,c.noMoveStart||!1)._animateZoom(s,a,!0)},this),!0)},_animateZoom:function(s,a,c,f){this._mapPane&&(c&&(this._animatingZoom=!0,this._animateToCenter=s,this._animateToZoom=a,ft(this._mapPane,"leaflet-zoom-anim")),this.fire("zoomanim",{center:s,zoom:a,noUpdate:f}),this._tempFireZoomEvent||(this._tempFireZoomEvent=this._zoom!==this._animateToZoom),this._move(this._animateToCenter,this._animateToZoom,void 0,!0),setTimeout(r(this._onZoomTransitionEnd,this),250))},_onZoomTransitionEnd:function(){this._animatingZoom&&(this._mapPane&&Ot(this._mapPane,"leaflet-zoom-anim"),this._animatingZoom=!1,this._move(this._animateToCenter,this._animateToZoom,void 0,!0),this._tempFireZoomEvent&&this.fire("zoom"),delete this._tempFireZoomEvent,this.fire("move"),this._moveEnd(!0))}});function j_(s,a){return new Pe(s,a)}var cn=X.extend({options:{position:"topright"},initialize:function(s){_(this,s)},getPosition:function(){return this.options.position},setPosition:function(s){var a=this._map;return a&&a.removeControl(this),this.options.position=s,a&&a.addControl(this),this},getContainer:function(){return this._container},addTo:function(s){this.remove(),this._map=s;var a=this._container=this.onAdd(s),c=this.getPosition(),f=s._controlCorners[c];return ft(a,"leaflet-control"),c.indexOf("bottom")!==-1?f.insertBefore(a,f.firstChild):f.appendChild(a),this._map.on("unload",this.remove,this),this},remove:function(){return this._map?(W(this._container),this.onRemove&&this.onRemove(this._map),this._map.off("unload",this.remove,this),this._map=null,this):this},_refocusOnMap:function(s){this._map&&s&&s.screenX>0&&s.screenY>0&&this._map.getContainer().focus()}}),ko=function(s){return new cn(s)};Pe.include({addControl:function(s){return s.addTo(this),this},removeControl:function(s){return s.remove(),this},_initControlPos:function(){var s=this._controlCorners={},a="leaflet-",c=this._controlContainer=q("div",a+"control-container",this._container);function f(x,P){var B=a+x+" "+a+P;s[x+P]=q("div",B,c)}f("top","left"),f("top","right"),f("bottom","left"),f("bottom","right")},_clearControlPos:function(){for(var s in this._controlCorners)W(this._controlCorners[s]);W(this._controlContainer),delete this._controlCorners,delete this._controlContainer}});var tp=cn.extend({options:{collapsed:!0,position:"topright",autoZIndex:!0,hideSingleBase:!1,sortLayers:!1,sortFunction:function(s,a,c,f){return c<f?-1:f<c?1:0}},initialize:function(s,a,c){_(this,c),this._layerControlInputs=[],this._layers=[],this._lastZIndex=0,this._handlingClick=!1,this._preventClick=!1;for(var f in s)this._addLayer(s[f],f);for(f in a)this._addLayer(a[f],f,!0)},onAdd:function(s){this._initLayout(),this._update(),this._map=s,s.on("zoomend",this._checkDisabledLayers,this);for(var a=0;a<this._layers.length;a++)this._layers[a].layer.on("add remove",this._onLayerChange,this);return this._container},addTo:function(s){return cn.prototype.addTo.call(this,s),this._expandIfNotCollapsed()},onRemove:function(){this._map.off("zoomend",this._checkDisabledLayers,this);for(var s=0;s<this._layers.length;s++)this._layers[s].layer.off("add remove",this._onLayerChange,this)},addBaseLayer:function(s,a){return this._addLayer(s,a),this._map?this._update():this},addOverlay:function(s,a){return this._addLayer(s,a,!0),this._map?this._update():this},removeLayer:function(s){s.off("add remove",this._onLayerChange,this);var a=this._getLayer(l(s));return a&&this._layers.splice(this._layers.indexOf(a),1),this._map?this._update():this},expand:function(){ft(this._container,"leaflet-control-layers-expanded"),this._section.style.height=null;var s=this._map.getSize().y-(this._container.offsetTop+50);return s<this._section.clientHeight?(ft(this._section,"leaflet-control-layers-scrollbar"),this._section.style.height=s+"px"):Ot(this._section,"leaflet-control-layers-scrollbar"),this._checkDisabledLayers(),this},collapse:function(){return Ot(this._container,"leaflet-control-layers-expanded"),this},_initLayout:function(){var s="leaflet-control-layers",a=this._container=q("div",s),c=this.options.collapsed;a.setAttribute("aria-haspopup",!0),zo(a),Fu(a);var f=this._section=q("section",s+"-list");c&&(this._map.on("click",this.collapse,this),jt(a,{mouseenter:this._expandSafely,mouseleave:this.collapse},this));var x=this._layersLink=q("a",s+"-toggle",a);x.href="#",x.title="Layers",x.setAttribute("role","button"),jt(x,{keydown:function(P){P.keyCode===13&&this._expandSafely()},click:function(P){gi(P),this._expandSafely()}},this),c||this.expand(),this._baseLayersList=q("div",s+"-base",f),this._separator=q("div",s+"-separator",f),this._overlaysList=q("div",s+"-overlays",f),a.appendChild(f)},_getLayer:function(s){for(var a=0;a<this._layers.length;a++)if(this._layers[a]&&l(this._layers[a].layer)===s)return this._layers[a]},_addLayer:function(s,a,c){this._map&&s.on("add remove",this._onLayerChange,this),this._layers.push({layer:s,name:a,overlay:c}),this.options.sortLayers&&this._layers.sort(r(function(f,x){return this.options.sortFunction(f.layer,x.layer,f.name,x.name)},this)),this.options.autoZIndex&&s.setZIndex&&(this._lastZIndex++,s.setZIndex(this._lastZIndex)),this._expandIfNotCollapsed()},_update:function(){if(!this._container)return this;j(this._baseLayersList),j(this._overlaysList),this._layerControlInputs=[];var s,a,c,f,x=0;for(c=0;c<this._layers.length;c++)f=this._layers[c],this._addItem(f),a=a||f.overlay,s=s||!f.overlay,x+=f.overlay?0:1;return this.options.hideSingleBase&&(s=s&&x>1,this._baseLayersList.style.display=s?"":"none"),this._separator.style.display=a&&s?"":"none",this},_onLayerChange:function(s){this._handlingClick||this._update();var a=this._getLayer(l(s.target)),c=a.overlay?s.type==="add"?"overlayadd":"overlayremove":s.type==="add"?"baselayerchange":null;c&&this._map.fire(c,a)},_createRadioElement:function(s,a){var c='<input type="radio" class="leaflet-control-layers-selector" name="'+s+'"'+(a?' checked="checked"':"")+"/>",f=document.createElement("div");return f.innerHTML=c,f.firstChild},_addItem:function(s){var a=document.createElement("label"),c=this._map.hasLayer(s.layer),f;s.overlay?(f=document.createElement("input"),f.type="checkbox",f.className="leaflet-control-layers-selector",f.defaultChecked=c):f=this._createRadioElement("leaflet-base-layers_"+l(this),c),this._layerControlInputs.push(f),f.layerId=l(s.layer),jt(f,"click",this._onInputClick,this);var x=document.createElement("span");x.innerHTML=" "+s.name;var P=document.createElement("span");a.appendChild(P),P.appendChild(f),P.appendChild(x);var B=s.overlay?this._overlaysList:this._baseLayersList;return B.appendChild(a),this._checkDisabledLayers(),a},_onInputClick:function(){if(!this._preventClick){var s=this._layerControlInputs,a,c,f=[],x=[];this._handlingClick=!0;for(var P=s.length-1;P>=0;P--)a=s[P],c=this._getLayer(a.layerId).layer,a.checked?f.push(c):a.checked||x.push(c);for(P=0;P<x.length;P++)this._map.hasLayer(x[P])&&this._map.removeLayer(x[P]);for(P=0;P<f.length;P++)this._map.hasLayer(f[P])||this._map.addLayer(f[P]);this._handlingClick=!1,this._refocusOnMap()}},_checkDisabledLayers:function(){for(var s=this._layerControlInputs,a,c,f=this._map.getZoom(),x=s.length-1;x>=0;x--)a=s[x],c=this._getLayer(a.layerId).layer,a.disabled=c.options.minZoom!==void 0&&f<c.options.minZoom||c.options.maxZoom!==void 0&&f>c.options.maxZoom},_expandIfNotCollapsed:function(){return this._map&&!this.options.collapsed&&this.expand(),this},_expandSafely:function(){var s=this._section;this._preventClick=!0,jt(s,"click",gi),this.expand();var a=this;setTimeout(function(){Be(s,"click",gi),a._preventClick=!1})}}),Q_=function(s,a,c){return new tp(s,a,c)},zu=cn.extend({options:{position:"topleft",zoomInText:'<span aria-hidden="true">+</span>',zoomInTitle:"Zoom in",zoomOutText:'<span aria-hidden="true">&#x2212;</span>',zoomOutTitle:"Zoom out"},onAdd:function(s){var a="leaflet-control-zoom",c=q("div",a+" leaflet-bar"),f=this.options;return this._zoomInButton=this._createButton(f.zoomInText,f.zoomInTitle,a+"-in",c,this._zoomIn),this._zoomOutButton=this._createButton(f.zoomOutText,f.zoomOutTitle,a+"-out",c,this._zoomOut),this._updateDisabled(),s.on("zoomend zoomlevelschange",this._updateDisabled,this),c},onRemove:function(s){s.off("zoomend zoomlevelschange",this._updateDisabled,this)},disable:function(){return this._disabled=!0,this._updateDisabled(),this},enable:function(){return this._disabled=!1,this._updateDisabled(),this},_zoomIn:function(s){!this._disabled&&this._map._zoom<this._map.getMaxZoom()&&this._map.zoomIn(this._map.options.zoomDelta*(s.shiftKey?3:1))},_zoomOut:function(s){!this._disabled&&this._map._zoom>this._map.getMinZoom()&&this._map.zoomOut(this._map.options.zoomDelta*(s.shiftKey?3:1))},_createButton:function(s,a,c,f,x){var P=q("a",c,f);return P.innerHTML=s,P.href="#",P.title=a,P.setAttribute("role","button"),P.setAttribute("aria-label",a),zo(P),jt(P,"click",Ks),jt(P,"click",x,this),jt(P,"click",this._refocusOnMap,this),P},_updateDisabled:function(){var s=this._map,a="leaflet-disabled";Ot(this._zoomInButton,a),Ot(this._zoomOutButton,a),this._zoomInButton.setAttribute("aria-disabled","false"),this._zoomOutButton.setAttribute("aria-disabled","false"),(this._disabled||s._zoom===s.getMinZoom())&&(ft(this._zoomOutButton,a),this._zoomOutButton.setAttribute("aria-disabled","true")),(this._disabled||s._zoom===s.getMaxZoom())&&(ft(this._zoomInButton,a),this._zoomInButton.setAttribute("aria-disabled","true"))}});Pe.mergeOptions({zoomControl:!0}),Pe.addInitHook(function(){this.options.zoomControl&&(this.zoomControl=new zu,this.addControl(this.zoomControl))});var t0=function(s){return new zu(s)},ep=cn.extend({options:{position:"bottomleft",maxWidth:100,metric:!0,imperial:!0},onAdd:function(s){var a="leaflet-control-scale",c=q("div",a),f=this.options;return this._addScales(f,a+"-line",c),s.on(f.updateWhenIdle?"moveend":"move",this._update,this),s.whenReady(this._update,this),c},onRemove:function(s){s.off(this.options.updateWhenIdle?"moveend":"move",this._update,this)},_addScales:function(s,a,c){s.metric&&(this._mScale=q("div",a,c)),s.imperial&&(this._iScale=q("div",a,c))},_update:function(){var s=this._map,a=s.getSize().y/2,c=s.distance(s.containerPointToLatLng([0,a]),s.containerPointToLatLng([this.options.maxWidth,a]));this._updateScales(c)},_updateScales:function(s){this.options.metric&&s&&this._updateMetric(s),this.options.imperial&&s&&this._updateImperial(s)},_updateMetric:function(s){var a=this._getRoundNum(s),c=a<1e3?a+" m":a/1e3+" km";this._updateScale(this._mScale,c,a/s)},_updateImperial:function(s){var a=s*3.2808399,c,f,x;a>5280?(c=a/5280,f=this._getRoundNum(c),this._updateScale(this._iScale,f+" mi",f/c)):(x=this._getRoundNum(a),this._updateScale(this._iScale,x+" ft",x/a))},_updateScale:function(s,a,c){s.style.width=Math.round(this.options.maxWidth*c)+"px",s.innerHTML=a},_getRoundNum:function(s){var a=Math.pow(10,(Math.floor(s)+"").length-1),c=s/a;return c=c>=10?10:c>=5?5:c>=3?3:c>=2?2:1,a*c}}),e0=function(s){return new ep(s)},i0='<svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="12" height="8" viewBox="0 0 12 8" class="leaflet-attribution-flag"><path fill="#4C7BE1" d="M0 0h12v4H0z"/><path fill="#FFD500" d="M0 4h12v3H0z"/><path fill="#E0BC00" d="M0 7h12v1H0z"/></svg>',ku=cn.extend({options:{position:"bottomright",prefix:'<a href="https://leafletjs.com" title="A JavaScript library for interactive maps">'+(at.inlineSvg?i0+" ":"")+"Leaflet</a>"},initialize:function(s){_(this,s),this._attributions={}},onAdd:function(s){s.attributionControl=this,this._container=q("div","leaflet-control-attribution"),zo(this._container);for(var a in s._layers)s._layers[a].getAttribution&&this.addAttribution(s._layers[a].getAttribution());return this._update(),s.on("layeradd",this._addAttribution,this),this._container},onRemove:function(s){s.off("layeradd",this._addAttribution,this)},_addAttribution:function(s){s.layer.getAttribution&&(this.addAttribution(s.layer.getAttribution()),s.layer.once("remove",function(){this.removeAttribution(s.layer.getAttribution())},this))},setPrefix:function(s){return this.options.prefix=s,this._update(),this},addAttribution:function(s){return s?(this._attributions[s]||(this._attributions[s]=0),this._attributions[s]++,this._update(),this):this},removeAttribution:function(s){return s?(this._attributions[s]&&(this._attributions[s]--,this._update()),this):this},_update:function(){if(this._map){var s=[];for(var a in this._attributions)this._attributions[a]&&s.push(a);var c=[];this.options.prefix&&c.push(this.options.prefix),s.length&&c.push(s.join(", ")),this._container.innerHTML=c.join(' <span aria-hidden="true">|</span> ')}}});Pe.mergeOptions({attributionControl:!0}),Pe.addInitHook(function(){this.options.attributionControl&&new ku().addTo(this)});var n0=function(s){return new ku(s)};cn.Layers=tp,cn.Zoom=zu,cn.Scale=ep,cn.Attribution=ku,ko.layers=Q_,ko.zoom=t0,ko.scale=e0,ko.attribution=n0;var yn=X.extend({initialize:function(s){this._map=s},enable:function(){return this._enabled?this:(this._enabled=!0,this.addHooks(),this)},disable:function(){return this._enabled?(this._enabled=!1,this.removeHooks(),this):this},enabled:function(){return!!this._enabled}});yn.addTo=function(s,a){return s.addHandler(a,this),this};var s0={Events:Z},ip=at.touch?"touchstart mousedown":"mousedown",xs=et.extend({options:{clickTolerance:3},initialize:function(s,a,c,f){_(this,f),this._element=s,this._dragStartTarget=a||s,this._preventOutline=c},enable:function(){this._enabled||(jt(this._dragStartTarget,ip,this._onDown,this),this._enabled=!0)},disable:function(){this._enabled&&(xs._dragging===this&&this.finishDrag(!0),Be(this._dragStartTarget,ip,this._onDown,this),this._enabled=!1,this._moved=!1)},_onDown:function(s){if(this._enabled&&(this._moved=!1,!Rt(this._element,"leaflet-zoom-anim"))){if(s.touches&&s.touches.length!==1){xs._dragging===this&&this.finishDrag();return}if(!(xs._dragging||s.shiftKey||s.which!==1&&s.button!==1&&!s.touches)&&(xs._dragging=this,this._preventOutline&&we(this._element),ei(),Wt(),!this._moving)){this.fire("down");var a=s.touches?s.touches[0]:s,c=Ni(this._element);this._startPoint=new Y(a.clientX,a.clientY),this._startPos=He(this._element),this._parentScale=Ue(c);var f=s.type==="mousedown";jt(document,f?"mousemove":"touchmove",this._onMove,this),jt(document,f?"mouseup":"touchend touchcancel",this._onUp,this)}}},_onMove:function(s){if(this._enabled){if(s.touches&&s.touches.length>1){this._moved=!0;return}var a=s.touches&&s.touches.length===1?s.touches[0]:s,c=new Y(a.clientX,a.clientY)._subtract(this._startPoint);!c.x&&!c.y||Math.abs(c.x)+Math.abs(c.y)<this.options.clickTolerance||(c.x/=this._parentScale.x,c.y/=this._parentScale.y,gi(s),this._moved||(this.fire("dragstart"),this._moved=!0,ft(document.body,"leaflet-dragging"),this._lastTarget=s.target||s.srcElement,window.SVGElementInstance&&this._lastTarget instanceof window.SVGElementInstance&&(this._lastTarget=this._lastTarget.correspondingUseElement),ft(this._lastTarget,"leaflet-drag-target")),this._newPos=this._startPos.add(c),this._moving=!0,this._lastEvent=s,this._updatePosition())}},_updatePosition:function(){var s={originalEvent:this._lastEvent};this.fire("predrag",s),le(this._element,this._newPos),this.fire("drag",s)},_onUp:function(){this._enabled&&this.finishDrag()},finishDrag:function(s){Ot(document.body,"leaflet-dragging"),this._lastTarget&&(Ot(this._lastTarget,"leaflet-drag-target"),this._lastTarget=null),Be(document,"mousemove touchmove",this._onMove,this),Be(document,"mouseup touchend touchcancel",this._onUp,this),vs(),Ke();var a=this._moved&&this._moving;this._moving=!1,xs._dragging=!1,a&&this.fire("dragend",{noInertia:s,distance:this._newPos.distanceTo(this._startPos)})}});function np(s,a,c){var f,x=[1,4,2,8],P,B,Q,st,vt,Ht,oe,ye;for(P=0,Ht=s.length;P<Ht;P++)s[P]._code=js(s[P],a);for(Q=0;Q<4;Q++){for(oe=x[Q],f=[],P=0,Ht=s.length,B=Ht-1;P<Ht;B=P++)st=s[P],vt=s[B],st._code&oe?vt._code&oe||(ye=kl(vt,st,oe,a,c),ye._code=js(ye,a),f.push(ye)):(vt._code&oe&&(ye=kl(vt,st,oe,a,c),ye._code=js(ye,a),f.push(ye)),f.push(st));s=f}return s}function sp(s,a){var c,f,x,P,B,Q,st,vt,Ht;if(!s||s.length===0)throw new Error("latlngs not passed");$i(s)||(console.warn("latlngs are not flat! Only the first ring will be used"),s=s[0]);var oe=tt([0,0]),ye=St(s),wi=ye.getNorthWest().distanceTo(ye.getSouthWest())*ye.getNorthEast().distanceTo(ye.getNorthWest());wi<1700&&(oe=Gu(s));var hi=s.length,Ki=[];for(c=0;c<hi;c++){var Di=tt(s[c]);Ki.push(a.project(tt([Di.lat-oe.lat,Di.lng-oe.lng])))}for(Q=st=vt=0,c=0,f=hi-1;c<hi;f=c++)x=Ki[c],P=Ki[f],B=x.y*P.x-P.y*x.x,st+=(x.x+P.x)*B,vt+=(x.y+P.y)*B,Q+=B*3;Q===0?Ht=Ki[0]:Ht=[st/Q,vt/Q];var Lr=a.unproject(J(Ht));return tt([Lr.lat+oe.lat,Lr.lng+oe.lng])}function Gu(s){for(var a=0,c=0,f=0,x=0;x<s.length;x++){var P=tt(s[x]);a+=P.lat,c+=P.lng,f++}return tt([a/f,c/f])}var r0={__proto__:null,clipPolygon:np,polygonCenter:sp,centroid:Gu};function rp(s,a){if(!a||!s.length)return s.slice();var c=a*a;return s=l0(s,c),s=a0(s,c),s}function op(s,a,c){return Math.sqrt(Go(s,a,c,!0))}function o0(s,a,c){return Go(s,a,c)}function a0(s,a){var c=s.length,f=typeof Uint8Array<"u"?Uint8Array:Array,x=new f(c);x[0]=x[c-1]=1,Vu(s,x,a,0,c-1);var P,B=[];for(P=0;P<c;P++)x[P]&&B.push(s[P]);return B}function Vu(s,a,c,f,x){var P=0,B,Q,st;for(Q=f+1;Q<=x-1;Q++)st=Go(s[Q],s[f],s[x],!0),st>P&&(B=Q,P=st);P>c&&(a[B]=1,Vu(s,a,c,f,B),Vu(s,a,c,B,x))}function l0(s,a){for(var c=[s[0]],f=1,x=0,P=s.length;f<P;f++)c0(s[f],s[x])>a&&(c.push(s[f]),x=f);return x<P-1&&c.push(s[P-1]),c}var ap;function lp(s,a,c,f,x){var P=f?ap:js(s,c),B=js(a,c),Q,st,vt;for(ap=B;;){if(!(P|B))return[s,a];if(P&B)return!1;Q=P||B,st=kl(s,a,Q,c,x),vt=js(st,c),Q===P?(s=st,P=vt):(a=st,B=vt)}}function kl(s,a,c,f,x){var P=a.x-s.x,B=a.y-s.y,Q=f.min,st=f.max,vt,Ht;return c&8?(vt=s.x+P*(st.y-s.y)/B,Ht=st.y):c&4?(vt=s.x+P*(Q.y-s.y)/B,Ht=Q.y):c&2?(vt=st.x,Ht=s.y+B*(st.x-s.x)/P):c&1&&(vt=Q.x,Ht=s.y+B*(Q.x-s.x)/P),new Y(vt,Ht,x)}function js(s,a){var c=0;return s.x<a.min.x?c|=1:s.x>a.max.x&&(c|=2),s.y<a.min.y?c|=4:s.y>a.max.y&&(c|=8),c}function c0(s,a){var c=a.x-s.x,f=a.y-s.y;return c*c+f*f}function Go(s,a,c,f){var x=a.x,P=a.y,B=c.x-x,Q=c.y-P,st=B*B+Q*Q,vt;return st>0&&(vt=((s.x-x)*B+(s.y-P)*Q)/st,vt>1?(x=c.x,P=c.y):vt>0&&(x+=B*vt,P+=Q*vt)),B=s.x-x,Q=s.y-P,f?B*B+Q*Q:new Y(x,P)}function $i(s){return!y(s[0])||typeof s[0][0]!="object"&&typeof s[0][0]<"u"}function cp(s){return console.warn("Deprecated use of _flat, please use L.LineUtil.isFlat instead."),$i(s)}function hp(s,a){var c,f,x,P,B,Q,st,vt;if(!s||s.length===0)throw new Error("latlngs not passed");$i(s)||(console.warn("latlngs are not flat! Only the first ring will be used"),s=s[0]);var Ht=tt([0,0]),oe=St(s),ye=oe.getNorthWest().distanceTo(oe.getSouthWest())*oe.getNorthEast().distanceTo(oe.getNorthWest());ye<1700&&(Ht=Gu(s));var wi=s.length,hi=[];for(c=0;c<wi;c++){var Ki=tt(s[c]);hi.push(a.project(tt([Ki.lat-Ht.lat,Ki.lng-Ht.lng])))}for(c=0,f=0;c<wi-1;c++)f+=hi[c].distanceTo(hi[c+1])/2;if(f===0)vt=hi[0];else for(c=0,P=0;c<wi-1;c++)if(B=hi[c],Q=hi[c+1],x=B.distanceTo(Q),P+=x,P>f){st=(P-f)/x,vt=[Q.x-st*(Q.x-B.x),Q.y-st*(Q.y-B.y)];break}var Di=a.unproject(J(vt));return tt([Di.lat+Ht.lat,Di.lng+Ht.lng])}var h0={__proto__:null,simplify:rp,pointToSegmentDistance:op,closestPointOnSegment:o0,clipSegment:lp,_getEdgeIntersection:kl,_getBitCode:js,_sqClosestPointOnSegment:Go,isFlat:$i,_flat:cp,polylineCenter:hp},Hu={project:function(s){return new Y(s.lng,s.lat)},unproject:function(s){return new Bt(s.y,s.x)},bounds:new it([-180,-90],[180,90])},Wu={R:6378137,R_MINOR:6356752314245179e-9,bounds:new it([-2003750834279e-5,-1549657073972e-5],[2003750834279e-5,1876465623138e-5]),project:function(s){var a=Math.PI/180,c=this.R,f=s.lat*a,x=this.R_MINOR/c,P=Math.sqrt(1-x*x),B=P*Math.sin(f),Q=Math.tan(Math.PI/4-f/2)/Math.pow((1-B)/(1+B),P/2);return f=-c*Math.log(Math.max(Q,1e-10)),new Y(s.lng*a*c,f)},unproject:function(s){for(var a=180/Math.PI,c=this.R,f=this.R_MINOR/c,x=Math.sqrt(1-f*f),P=Math.exp(-s.y/c),B=Math.PI/2-2*Math.atan(P),Q=0,st=.1,vt;Q<15&&Math.abs(st)>1e-7;Q++)vt=x*Math.sin(B),vt=Math.pow((1-vt)/(1+vt),x/2),st=Math.PI/2-2*Math.atan(P*vt)-B,B+=st;return new Bt(B*a,s.x*a/c)}},u0={__proto__:null,LonLat:Hu,Mercator:Wu,SphericalMercator:Dt},d0=e({},zt,{code:"EPSG:3395",projection:Wu,transformation:(function(){var s=.5/(Math.PI*Wu.R);return Ne(s,.5,-s,.5)})()}),up=e({},zt,{code:"EPSG:4326",projection:Hu,transformation:Ne(1/180,1,-1/180,.5)}),f0=e({},wt,{projection:Hu,transformation:Ne(1,0,-1,0),scale:function(s){return Math.pow(2,s)},zoom:function(s){return Math.log(s)/Math.LN2},distance:function(s,a){var c=a.lng-s.lng,f=a.lat-s.lat;return Math.sqrt(c*c+f*f)},infinite:!0});wt.Earth=zt,wt.EPSG3395=d0,wt.EPSG3857=$t,wt.EPSG900913=de,wt.EPSG4326=up,wt.Simple=f0;var hn=et.extend({options:{pane:"overlayPane",attribution:null,bubblingMouseEvents:!0},addTo:function(s){return s.addLayer(this),this},remove:function(){return this.removeFrom(this._map||this._mapToAdd)},removeFrom:function(s){return s&&s.removeLayer(this),this},getPane:function(s){return this._map.getPane(s?this.options[s]||s:this.options.pane)},addInteractiveTarget:function(s){return this._map._targets[l(s)]=this,this},removeInteractiveTarget:function(s){return delete this._map._targets[l(s)],this},getAttribution:function(){return this.options.attribution},_layerAdd:function(s){var a=s.target;if(a.hasLayer(this)){if(this._map=a,this._zoomAnimated=a._zoomAnimated,this.getEvents){var c=this.getEvents();a.on(c,this),this.once("remove",function(){a.off(c,this)},this)}this.onAdd(a),this.fire("add"),a.fire("layeradd",{layer:this})}}});Pe.include({addLayer:function(s){if(!s._layerAdd)throw new Error("The provided object is not a Layer.");var a=l(s);return this._layers[a]?this:(this._layers[a]=s,s._mapToAdd=this,s.beforeAdd&&s.beforeAdd(this),this.whenReady(s._layerAdd,s),this)},removeLayer:function(s){var a=l(s);return this._layers[a]?(this._loaded&&s.onRemove(this),delete this._layers[a],this._loaded&&(this.fire("layerremove",{layer:s}),s.fire("remove")),s._map=s._mapToAdd=null,this):this},hasLayer:function(s){return l(s)in this._layers},eachLayer:function(s,a){for(var c in this._layers)s.call(a,this._layers[c]);return this},_addLayers:function(s){s=s?y(s)?s:[s]:[];for(var a=0,c=s.length;a<c;a++)this.addLayer(s[a])},_addZoomLimit:function(s){(!isNaN(s.options.maxZoom)||!isNaN(s.options.minZoom))&&(this._zoomBoundLayers[l(s)]=s,this._updateZoomLevels())},_removeZoomLimit:function(s){var a=l(s);this._zoomBoundLayers[a]&&(delete this._zoomBoundLayers[a],this._updateZoomLevels())},_updateZoomLevels:function(){var s=1/0,a=-1/0,c=this._getZoomSpan();for(var f in this._zoomBoundLayers){var x=this._zoomBoundLayers[f].options;s=x.minZoom===void 0?s:Math.min(s,x.minZoom),a=x.maxZoom===void 0?a:Math.max(a,x.maxZoom)}this._layersMaxZoom=a===-1/0?void 0:a,this._layersMinZoom=s===1/0?void 0:s,c!==this._getZoomSpan()&&this.fire("zoomlevelschange"),this.options.maxZoom===void 0&&this._layersMaxZoom&&this.getZoom()>this._layersMaxZoom&&this.setZoom(this._layersMaxZoom),this.options.minZoom===void 0&&this._layersMinZoom&&this.getZoom()<this._layersMinZoom&&this.setZoom(this._layersMinZoom)}});var Er=hn.extend({initialize:function(s,a){_(this,a),this._layers={};var c,f;if(s)for(c=0,f=s.length;c<f;c++)this.addLayer(s[c])},addLayer:function(s){var a=this.getLayerId(s);return this._layers[a]=s,this._map&&this._map.addLayer(s),this},removeLayer:function(s){var a=s in this._layers?s:this.getLayerId(s);return this._map&&this._layers[a]&&this._map.removeLayer(this._layers[a]),delete this._layers[a],this},hasLayer:function(s){var a=typeof s=="number"?s:this.getLayerId(s);return a in this._layers},clearLayers:function(){return this.eachLayer(this.removeLayer,this)},invoke:function(s){var a=Array.prototype.slice.call(arguments,1),c,f;for(c in this._layers)f=this._layers[c],f[s]&&f[s].apply(f,a);return this},onAdd:function(s){this.eachLayer(s.addLayer,s)},onRemove:function(s){this.eachLayer(s.removeLayer,s)},eachLayer:function(s,a){for(var c in this._layers)s.call(a,this._layers[c]);return this},getLayer:function(s){return this._layers[s]},getLayers:function(){var s=[];return this.eachLayer(s.push,s),s},setZIndex:function(s){return this.invoke("setZIndex",s)},getLayerId:function(s){return l(s)}}),p0=function(s,a){return new Er(s,a)},Xn=Er.extend({addLayer:function(s){return this.hasLayer(s)?this:(s.addEventParent(this),Er.prototype.addLayer.call(this,s),this.fire("layeradd",{layer:s}))},removeLayer:function(s){return this.hasLayer(s)?(s in this._layers&&(s=this._layers[s]),s.removeEventParent(this),Er.prototype.removeLayer.call(this,s),this.fire("layerremove",{layer:s})):this},setStyle:function(s){return this.invoke("setStyle",s)},bringToFront:function(){return this.invoke("bringToFront")},bringToBack:function(){return this.invoke("bringToBack")},getBounds:function(){var s=new xt;for(var a in this._layers){var c=this._layers[a];s.extend(c.getBounds?c.getBounds():c.getLatLng())}return s}}),m0=function(s,a){return new Xn(s,a)},Ar=X.extend({options:{popupAnchor:[0,0],tooltipAnchor:[0,0],crossOrigin:!1},initialize:function(s){_(this,s)},createIcon:function(s){return this._createIcon("icon",s)},createShadow:function(s){return this._createIcon("shadow",s)},_createIcon:function(s,a){var c=this._getIconUrl(s);if(!c){if(s==="icon")throw new Error("iconUrl not set in Icon options (see the docs).");return null}var f=this._createImg(c,a&&a.tagName==="IMG"?a:null);return this._setIconStyles(f,s),(this.options.crossOrigin||this.options.crossOrigin==="")&&(f.crossOrigin=this.options.crossOrigin===!0?"":this.options.crossOrigin),f},_setIconStyles:function(s,a){var c=this.options,f=c[a+"Size"];typeof f=="number"&&(f=[f,f]);var x=J(f),P=J(a==="shadow"&&c.shadowAnchor||c.iconAnchor||x&&x.divideBy(2,!0));s.className="leaflet-marker-"+a+" "+(c.className||""),P&&(s.style.marginLeft=-P.x+"px",s.style.marginTop=-P.y+"px"),x&&(s.style.width=x.x+"px",s.style.height=x.y+"px")},_createImg:function(s,a){return a=a||document.createElement("img"),a.src=s,a},_getIconUrl:function(s){return at.retina&&this.options[s+"RetinaUrl"]||this.options[s+"Url"]}});function g0(s){return new Ar(s)}var Vo=Ar.extend({options:{iconUrl:"marker-icon.png",iconRetinaUrl:"marker-icon-2x.png",shadowUrl:"marker-shadow.png",iconSize:[25,41],iconAnchor:[12,41],popupAnchor:[1,-34],tooltipAnchor:[16,-28],shadowSize:[41,41]},_getIconUrl:function(s){return typeof Vo.imagePath!="string"&&(Vo.imagePath=this._detectIconPath()),(this.options.imagePath||Vo.imagePath)+Ar.prototype._getIconUrl.call(this,s)},_stripUrl:function(s){var a=function(c,f,x){var P=f.exec(c);return P&&P[x]};return s=a(s,/^url\((['"])?(.+)\1\)$/,2),s&&a(s,/^(.*)marker-icon\.png$/,1)},_detectIconPath:function(){var s=q("div","leaflet-default-icon-path",document.body),a=k(s,"background-image")||k(s,"backgroundImage");if(document.body.removeChild(s),a=this._stripUrl(a),a)return a;var c=document.querySelector('link[href$="leaflet.css"]');return c?c.href.substring(0,c.href.length-11-1):""}}),dp=yn.extend({initialize:function(s){this._marker=s},addHooks:function(){var s=this._marker._icon;this._draggable||(this._draggable=new xs(s,s,!0)),this._draggable.on({dragstart:this._onDragStart,predrag:this._onPreDrag,drag:this._onDrag,dragend:this._onDragEnd},this).enable(),ft(s,"leaflet-marker-draggable")},removeHooks:function(){this._draggable.off({dragstart:this._onDragStart,predrag:this._onPreDrag,drag:this._onDrag,dragend:this._onDragEnd},this).disable(),this._marker._icon&&Ot(this._marker._icon,"leaflet-marker-draggable")},moved:function(){return this._draggable&&this._draggable._moved},_adjustPan:function(s){var a=this._marker,c=a._map,f=this._marker.options.autoPanSpeed,x=this._marker.options.autoPanPadding,P=He(a._icon),B=c.getPixelBounds(),Q=c.getPixelOrigin(),st=ht(B.min._subtract(Q).add(x),B.max._subtract(Q).subtract(x));if(!st.contains(P)){var vt=J((Math.max(st.max.x,P.x)-st.max.x)/(B.max.x-st.max.x)-(Math.min(st.min.x,P.x)-st.min.x)/(B.min.x-st.min.x),(Math.max(st.max.y,P.y)-st.max.y)/(B.max.y-st.max.y)-(Math.min(st.min.y,P.y)-st.min.y)/(B.min.y-st.min.y)).multiplyBy(f);c.panBy(vt,{animate:!1}),this._draggable._newPos._add(vt),this._draggable._startPos._add(vt),le(a._icon,this._draggable._newPos),this._onDrag(s),this._panRequest=F(this._adjustPan.bind(this,s))}},_onDragStart:function(){this._oldLatLng=this._marker.getLatLng(),this._marker.closePopup&&this._marker.closePopup(),this._marker.fire("movestart").fire("dragstart")},_onPreDrag:function(s){this._marker.options.autoPan&&(U(this._panRequest),this._panRequest=F(this._adjustPan.bind(this,s)))},_onDrag:function(s){var a=this._marker,c=a._shadow,f=He(a._icon),x=a._map.layerPointToLatLng(f);c&&le(c,f),a._latlng=x,s.latlng=x,s.oldLatLng=this._oldLatLng,a.fire("move",s).fire("drag",s)},_onDragEnd:function(s){U(this._panRequest),delete this._oldLatLng,this._marker.fire("moveend").fire("dragend",s)}}),Gl=hn.extend({options:{icon:new Vo,interactive:!0,keyboard:!0,title:"",alt:"Marker",zIndexOffset:0,opacity:1,riseOnHover:!1,riseOffset:250,pane:"markerPane",shadowPane:"shadowPane",bubblingMouseEvents:!1,autoPanOnFocus:!0,draggable:!1,autoPan:!1,autoPanPadding:[50,50],autoPanSpeed:10},initialize:function(s,a){_(this,a),this._latlng=tt(s)},onAdd:function(s){this._zoomAnimated=this._zoomAnimated&&s.options.markerZoomAnimation,this._zoomAnimated&&s.on("zoomanim",this._animateZoom,this),this._initIcon(),this.update()},onRemove:function(s){this.dragging&&this.dragging.enabled()&&(this.options.draggable=!0,this.dragging.removeHooks()),delete this.dragging,this._zoomAnimated&&s.off("zoomanim",this._animateZoom,this),this._removeIcon(),this._removeShadow()},getEvents:function(){return{zoom:this.update,viewreset:this.update}},getLatLng:function(){return this._latlng},setLatLng:function(s){var a=this._latlng;return this._latlng=tt(s),this.update(),this.fire("move",{oldLatLng:a,latlng:this._latlng})},setZIndexOffset:function(s){return this.options.zIndexOffset=s,this.update()},getIcon:function(){return this.options.icon},setIcon:function(s){return this.options.icon=s,this._map&&(this._initIcon(),this.update()),this._popup&&this.bindPopup(this._popup,this._popup.options),this},getElement:function(){return this._icon},update:function(){if(this._icon&&this._map){var s=this._map.latLngToLayerPoint(this._latlng).round();this._setPos(s)}return this},_initIcon:function(){var s=this.options,a="leaflet-zoom-"+(this._zoomAnimated?"animated":"hide"),c=s.icon.createIcon(this._icon),f=!1;c!==this._icon&&(this._icon&&this._removeIcon(),f=!0,s.title&&(c.title=s.title),c.tagName==="IMG"&&(c.alt=s.alt||"")),ft(c,a),s.keyboard&&(c.tabIndex="0",c.setAttribute("role","button")),this._icon=c,s.riseOnHover&&this.on({mouseover:this._bringToFront,mouseout:this._resetZIndex}),this.options.autoPanOnFocus&&jt(c,"focus",this._panOnFocus,this);var x=s.icon.createShadow(this._shadow),P=!1;x!==this._shadow&&(this._removeShadow(),P=!0),x&&(ft(x,a),x.alt=""),this._shadow=x,s.opacity<1&&this._updateOpacity(),f&&this.getPane().appendChild(this._icon),this._initInteraction(),x&&P&&this.getPane(s.shadowPane).appendChild(this._shadow)},_removeIcon:function(){this.options.riseOnHover&&this.off({mouseover:this._bringToFront,mouseout:this._resetZIndex}),this.options.autoPanOnFocus&&Be(this._icon,"focus",this._panOnFocus,this),W(this._icon),this.removeInteractiveTarget(this._icon),this._icon=null},_removeShadow:function(){this._shadow&&W(this._shadow),this._shadow=null},_setPos:function(s){this._icon&&le(this._icon,s),this._shadow&&le(this._shadow,s),this._zIndex=s.y+this.options.zIndexOffset,this._resetZIndex()},_updateZIndex:function(s){this._icon&&(this._icon.style.zIndex=this._zIndex+s)},_animateZoom:function(s){var a=this._map._latLngToNewLayerPoint(this._latlng,s.zoom,s.center).round();this._setPos(a)},_initInteraction:function(){if(this.options.interactive&&(ft(this._icon,"leaflet-interactive"),this.addInteractiveTarget(this._icon),dp)){var s=this.options.draggable;this.dragging&&(s=this.dragging.enabled(),this.dragging.disable()),this.dragging=new dp(this),s&&this.dragging.enable()}},setOpacity:function(s){return this.options.opacity=s,this._map&&this._updateOpacity(),this},_updateOpacity:function(){var s=this.options.opacity;this._icon&&kt(this._icon,s),this._shadow&&kt(this._shadow,s)},_bringToFront:function(){this._updateZIndex(this.options.riseOffset)},_resetZIndex:function(){this._updateZIndex(0)},_panOnFocus:function(){var s=this._map;if(s){var a=this.options.icon.options,c=a.iconSize?J(a.iconSize):J(0,0),f=a.iconAnchor?J(a.iconAnchor):J(0,0);s.panInside(this._latlng,{paddingTopLeft:f,paddingBottomRight:c.subtract(f)})}},_getPopupAnchor:function(){return this.options.icon.options.popupAnchor},_getTooltipAnchor:function(){return this.options.icon.options.tooltipAnchor}});function _0(s,a){return new Gl(s,a)}var ys=hn.extend({options:{stroke:!0,color:"#3388ff",weight:3,opacity:1,lineCap:"round",lineJoin:"round",dashArray:null,dashOffset:null,fill:!1,fillColor:null,fillOpacity:.2,fillRule:"evenodd",interactive:!0,bubblingMouseEvents:!0},beforeAdd:function(s){this._renderer=s.getRenderer(this)},onAdd:function(){this._renderer._initPath(this),this._reset(),this._renderer._addPath(this)},onRemove:function(){this._renderer._removePath(this)},redraw:function(){return this._map&&this._renderer._updatePath(this),this},setStyle:function(s){return _(this,s),this._renderer&&(this._renderer._updateStyle(this),this.options.stroke&&s&&Object.prototype.hasOwnProperty.call(s,"weight")&&this._updateBounds()),this},bringToFront:function(){return this._renderer&&this._renderer._bringToFront(this),this},bringToBack:function(){return this._renderer&&this._renderer._bringToBack(this),this},getElement:function(){return this._path},_reset:function(){this._project(),this._update()},_clickTolerance:function(){return(this.options.stroke?this.options.weight/2:0)+(this._renderer.options.tolerance||0)}}),Vl=ys.extend({options:{fill:!0,radius:10},initialize:function(s,a){_(this,a),this._latlng=tt(s),this._radius=this.options.radius},setLatLng:function(s){var a=this._latlng;return this._latlng=tt(s),this.redraw(),this.fire("move",{oldLatLng:a,latlng:this._latlng})},getLatLng:function(){return this._latlng},setRadius:function(s){return this.options.radius=this._radius=s,this.redraw()},getRadius:function(){return this._radius},setStyle:function(s){var a=s&&s.radius||this._radius;return ys.prototype.setStyle.call(this,s),this.setRadius(a),this},_project:function(){this._point=this._map.latLngToLayerPoint(this._latlng),this._updateBounds()},_updateBounds:function(){var s=this._radius,a=this._radiusY||s,c=this._clickTolerance(),f=[s+c,a+c];this._pxBounds=new it(this._point.subtract(f),this._point.add(f))},_update:function(){this._map&&this._updatePath()},_updatePath:function(){this._renderer._updateCircle(this)},_empty:function(){return this._radius&&!this._renderer._bounds.intersects(this._pxBounds)},_containsPoint:function(s){return s.distanceTo(this._point)<=this._radius+this._clickTolerance()}});function v0(s,a){return new Vl(s,a)}var Xu=Vl.extend({initialize:function(s,a,c){if(typeof a=="number"&&(a=e({},c,{radius:a})),_(this,a),this._latlng=tt(s),isNaN(this.options.radius))throw new Error("Circle radius cannot be NaN");this._mRadius=this.options.radius},setRadius:function(s){return this._mRadius=s,this.redraw()},getRadius:function(){return this._mRadius},getBounds:function(){var s=[this._radius,this._radiusY||this._radius];return new xt(this._map.layerPointToLatLng(this._point.subtract(s)),this._map.layerPointToLatLng(this._point.add(s)))},setStyle:ys.prototype.setStyle,_project:function(){var s=this._latlng.lng,a=this._latlng.lat,c=this._map,f=c.options.crs;if(f.distance===zt.distance){var x=Math.PI/180,P=this._mRadius/zt.R/x,B=c.project([a+P,s]),Q=c.project([a-P,s]),st=B.add(Q).divideBy(2),vt=c.unproject(st).lat,Ht=Math.acos((Math.cos(P*x)-Math.sin(a*x)*Math.sin(vt*x))/(Math.cos(a*x)*Math.cos(vt*x)))/x;(isNaN(Ht)||Ht===0)&&(Ht=P/Math.cos(Math.PI/180*a)),this._point=st.subtract(c.getPixelOrigin()),this._radius=isNaN(Ht)?0:st.x-c.project([vt,s-Ht]).x,this._radiusY=st.y-B.y}else{var oe=f.unproject(f.project(this._latlng).subtract([this._mRadius,0]));this._point=c.latLngToLayerPoint(this._latlng),this._radius=this._point.x-c.latLngToLayerPoint(oe).x}this._updateBounds()}});function x0(s,a,c){return new Xu(s,a,c)}var Zn=ys.extend({options:{smoothFactor:1,noClip:!1},initialize:function(s,a){_(this,a),this._setLatLngs(s)},getLatLngs:function(){return this._latlngs},setLatLngs:function(s){return this._setLatLngs(s),this.redraw()},isEmpty:function(){return!this._latlngs.length},closestLayerPoint:function(s){for(var a=1/0,c=null,f=Go,x,P,B=0,Q=this._parts.length;B<Q;B++)for(var st=this._parts[B],vt=1,Ht=st.length;vt<Ht;vt++){x=st[vt-1],P=st[vt];var oe=f(s,x,P,!0);oe<a&&(a=oe,c=f(s,x,P))}return c&&(c.distance=Math.sqrt(a)),c},getCenter:function(){if(!this._map)throw new Error("Must add layer to map before using getCenter()");return hp(this._defaultShape(),this._map.options.crs)},getBounds:function(){return this._bounds},addLatLng:function(s,a){return a=a||this._defaultShape(),s=tt(s),a.push(s),this._bounds.extend(s),this.redraw()},_setLatLngs:function(s){this._bounds=new xt,this._latlngs=this._convertLatLngs(s)},_defaultShape:function(){return $i(this._latlngs)?this._latlngs:this._latlngs[0]},_convertLatLngs:function(s){for(var a=[],c=$i(s),f=0,x=s.length;f<x;f++)c?(a[f]=tt(s[f]),this._bounds.extend(a[f])):a[f]=this._convertLatLngs(s[f]);return a},_project:function(){var s=new it;this._rings=[],this._projectLatlngs(this._latlngs,this._rings,s),this._bounds.isValid()&&s.isValid()&&(this._rawPxBounds=s,this._updateBounds())},_updateBounds:function(){var s=this._clickTolerance(),a=new Y(s,s);this._rawPxBounds&&(this._pxBounds=new it([this._rawPxBounds.min.subtract(a),this._rawPxBounds.max.add(a)]))},_projectLatlngs:function(s,a,c){var f=s[0]instanceof Bt,x=s.length,P,B;if(f){for(B=[],P=0;P<x;P++)B[P]=this._map.latLngToLayerPoint(s[P]),c.extend(B[P]);a.push(B)}else for(P=0;P<x;P++)this._projectLatlngs(s[P],a,c)},_clipPoints:function(){var s=this._renderer._bounds;if(this._parts=[],!(!this._pxBounds||!this._pxBounds.intersects(s))){if(this.options.noClip){this._parts=this._rings;return}var a=this._parts,c,f,x,P,B,Q,st;for(c=0,x=0,P=this._rings.length;c<P;c++)for(st=this._rings[c],f=0,B=st.length;f<B-1;f++)Q=lp(st[f],st[f+1],s,f,!0),Q&&(a[x]=a[x]||[],a[x].push(Q[0]),(Q[1]!==st[f+1]||f===B-2)&&(a[x].push(Q[1]),x++))}},_simplifyPoints:function(){for(var s=this._parts,a=this.options.smoothFactor,c=0,f=s.length;c<f;c++)s[c]=rp(s[c],a)},_update:function(){this._map&&(this._clipPoints(),this._simplifyPoints(),this._updatePath())},_updatePath:function(){this._renderer._updatePoly(this)},_containsPoint:function(s,a){var c,f,x,P,B,Q,st=this._clickTolerance();if(!this._pxBounds||!this._pxBounds.contains(s))return!1;for(c=0,P=this._parts.length;c<P;c++)for(Q=this._parts[c],f=0,B=Q.length,x=B-1;f<B;x=f++)if(!(!a&&f===0)&&op(s,Q[x],Q[f])<=st)return!0;return!1}});function y0(s,a){return new Zn(s,a)}Zn._flat=cp;var Cr=Zn.extend({options:{fill:!0},isEmpty:function(){return!this._latlngs.length||!this._latlngs[0].length},getCenter:function(){if(!this._map)throw new Error("Must add layer to map before using getCenter()");return sp(this._defaultShape(),this._map.options.crs)},_convertLatLngs:function(s){var a=Zn.prototype._convertLatLngs.call(this,s),c=a.length;return c>=2&&a[0]instanceof Bt&&a[0].equals(a[c-1])&&a.pop(),a},_setLatLngs:function(s){Zn.prototype._setLatLngs.call(this,s),$i(this._latlngs)&&(this._latlngs=[this._latlngs])},_defaultShape:function(){return $i(this._latlngs[0])?this._latlngs[0]:this._latlngs[0][0]},_clipPoints:function(){var s=this._renderer._bounds,a=this.options.weight,c=new Y(a,a);if(s=new it(s.min.subtract(c),s.max.add(c)),this._parts=[],!(!this._pxBounds||!this._pxBounds.intersects(s))){if(this.options.noClip){this._parts=this._rings;return}for(var f=0,x=this._rings.length,P;f<x;f++)P=np(this._rings[f],s,!0),P.length&&this._parts.push(P)}},_updatePath:function(){this._renderer._updatePoly(this,!0)},_containsPoint:function(s){var a=!1,c,f,x,P,B,Q,st,vt;if(!this._pxBounds||!this._pxBounds.contains(s))return!1;for(P=0,st=this._parts.length;P<st;P++)for(c=this._parts[P],B=0,vt=c.length,Q=vt-1;B<vt;Q=B++)f=c[B],x=c[Q],f.y>s.y!=x.y>s.y&&s.x<(x.x-f.x)*(s.y-f.y)/(x.y-f.y)+f.x&&(a=!a);return a||Zn.prototype._containsPoint.call(this,s,!0)}});function M0(s,a){return new Cr(s,a)}var qn=Xn.extend({initialize:function(s,a){_(this,a),this._layers={},s&&this.addData(s)},addData:function(s){var a=y(s)?s:s.features,c,f,x;if(a){for(c=0,f=a.length;c<f;c++)x=a[c],(x.geometries||x.geometry||x.features||x.coordinates)&&this.addData(x);return this}var P=this.options;if(P.filter&&!P.filter(s))return this;var B=Hl(s,P);return B?(B.feature=Zl(s),B.defaultOptions=B.options,this.resetStyle(B),P.onEachFeature&&P.onEachFeature(s,B),this.addLayer(B)):this},resetStyle:function(s){return s===void 0?this.eachLayer(this.resetStyle,this):(s.options=e({},s.defaultOptions),this._setLayerStyle(s,this.options.style),this)},setStyle:function(s){return this.eachLayer(function(a){this._setLayerStyle(a,s)},this)},_setLayerStyle:function(s,a){s.setStyle&&(typeof a=="function"&&(a=a(s.feature)),s.setStyle(a))}});function Hl(s,a){var c=s.type==="Feature"?s.geometry:s,f=c?c.coordinates:null,x=[],P=a&&a.pointToLayer,B=a&&a.coordsToLatLng||Zu,Q,st,vt,Ht;if(!f&&!c)return null;switch(c.type){case"Point":return Q=B(f),fp(P,s,Q,a);case"MultiPoint":for(vt=0,Ht=f.length;vt<Ht;vt++)Q=B(f[vt]),x.push(fp(P,s,Q,a));return new Xn(x);case"LineString":case"MultiLineString":return st=Wl(f,c.type==="LineString"?0:1,B),new Zn(st,a);case"Polygon":case"MultiPolygon":return st=Wl(f,c.type==="Polygon"?1:2,B),new Cr(st,a);case"GeometryCollection":for(vt=0,Ht=c.geometries.length;vt<Ht;vt++){var oe=Hl({geometry:c.geometries[vt],type:"Feature",properties:s.properties},a);oe&&x.push(oe)}return new Xn(x);case"FeatureCollection":for(vt=0,Ht=c.features.length;vt<Ht;vt++){var ye=Hl(c.features[vt],a);ye&&x.push(ye)}return new Xn(x);default:throw new Error("Invalid GeoJSON object.")}}function fp(s,a,c,f){return s?s(a,c):new Gl(c,f&&f.markersInheritOptions&&f)}function Zu(s){return new Bt(s[1],s[0],s[2])}function Wl(s,a,c){for(var f=[],x=0,P=s.length,B;x<P;x++)B=a?Wl(s[x],a-1,c):(c||Zu)(s[x]),f.push(B);return f}function qu(s,a){return s=tt(s),s.alt!==void 0?[p(s.lng,a),p(s.lat,a),p(s.alt,a)]:[p(s.lng,a),p(s.lat,a)]}function Xl(s,a,c,f){for(var x=[],P=0,B=s.length;P<B;P++)x.push(a?Xl(s[P],$i(s[P])?0:a-1,c,f):qu(s[P],f));return!a&&c&&x.length>0&&x.push(x[0].slice()),x}function Pr(s,a){return s.feature?e({},s.feature,{geometry:a}):Zl(a)}function Zl(s){return s.type==="Feature"||s.type==="FeatureCollection"?s:{type:"Feature",properties:{},geometry:s}}var Yu={toGeoJSON:function(s){return Pr(this,{type:"Point",coordinates:qu(this.getLatLng(),s)})}};Gl.include(Yu),Xu.include(Yu),Vl.include(Yu),Zn.include({toGeoJSON:function(s){var a=!$i(this._latlngs),c=Xl(this._latlngs,a?1:0,!1,s);return Pr(this,{type:(a?"Multi":"")+"LineString",coordinates:c})}}),Cr.include({toGeoJSON:function(s){var a=!$i(this._latlngs),c=a&&!$i(this._latlngs[0]),f=Xl(this._latlngs,c?2:a?1:0,!0,s);return a||(f=[f]),Pr(this,{type:(c?"Multi":"")+"Polygon",coordinates:f})}}),Er.include({toMultiPoint:function(s){var a=[];return this.eachLayer(function(c){a.push(c.toGeoJSON(s).geometry.coordinates)}),Pr(this,{type:"MultiPoint",coordinates:a})},toGeoJSON:function(s){var a=this.feature&&this.feature.geometry&&this.feature.geometry.type;if(a==="MultiPoint")return this.toMultiPoint(s);var c=a==="GeometryCollection",f=[];return this.eachLayer(function(x){if(x.toGeoJSON){var P=x.toGeoJSON(s);if(c)f.push(P.geometry);else{var B=Zl(P);B.type==="FeatureCollection"?f.push.apply(f,B.features):f.push(B)}}}),c?Pr(this,{geometries:f,type:"GeometryCollection"}):{type:"FeatureCollection",features:f}}});function pp(s,a){return new qn(s,a)}var S0=pp,ql=hn.extend({options:{opacity:1,alt:"",interactive:!1,crossOrigin:!1,errorOverlayUrl:"",zIndex:1,className:""},initialize:function(s,a,c){this._url=s,this._bounds=St(a),_(this,c)},onAdd:function(){this._image||(this._initImage(),this.options.opacity<1&&this._updateOpacity()),this.options.interactive&&(ft(this._image,"leaflet-interactive"),this.addInteractiveTarget(this._image)),this.getPane().appendChild(this._image),this._reset()},onRemove:function(){W(this._image),this.options.interactive&&this.removeInteractiveTarget(this._image)},setOpacity:function(s){return this.options.opacity=s,this._image&&this._updateOpacity(),this},setStyle:function(s){return s.opacity&&this.setOpacity(s.opacity),this},bringToFront:function(){return this._map&&bt(this._image),this},bringToBack:function(){return this._map&&Vt(this._image),this},setUrl:function(s){return this._url=s,this._image&&(this._image.src=s),this},setBounds:function(s){return this._bounds=St(s),this._map&&this._reset(),this},getEvents:function(){var s={zoom:this._reset,viewreset:this._reset};return this._zoomAnimated&&(s.zoomanim=this._animateZoom),s},setZIndex:function(s){return this.options.zIndex=s,this._updateZIndex(),this},getBounds:function(){return this._bounds},getElement:function(){return this._image},_initImage:function(){var s=this._url.tagName==="IMG",a=this._image=s?this._url:q("img");if(ft(a,"leaflet-image-layer"),this._zoomAnimated&&ft(a,"leaflet-zoom-animated"),this.options.className&&ft(a,this.options.className),a.onselectstart=d,a.onmousemove=d,a.onload=r(this.fire,this,"load"),a.onerror=r(this._overlayOnError,this,"error"),(this.options.crossOrigin||this.options.crossOrigin==="")&&(a.crossOrigin=this.options.crossOrigin===!0?"":this.options.crossOrigin),this.options.zIndex&&this._updateZIndex(),s){this._url=a.src;return}a.src=this._url,a.alt=this.options.alt},_animateZoom:function(s){var a=this._map.getZoomScale(s.zoom),c=this._map._latLngBoundsToNewLayerBounds(this._bounds,s.zoom,s.center).min;Ce(this._image,c,a)},_reset:function(){var s=this._image,a=new it(this._map.latLngToLayerPoint(this._bounds.getNorthWest()),this._map.latLngToLayerPoint(this._bounds.getSouthEast())),c=a.getSize();le(s,a.min),s.style.width=c.x+"px",s.style.height=c.y+"px"},_updateOpacity:function(){kt(this._image,this.options.opacity)},_updateZIndex:function(){this._image&&this.options.zIndex!==void 0&&this.options.zIndex!==null&&(this._image.style.zIndex=this.options.zIndex)},_overlayOnError:function(){this.fire("error");var s=this.options.errorOverlayUrl;s&&this._url!==s&&(this._url=s,this._image.src=s)},getCenter:function(){return this._bounds.getCenter()}}),b0=function(s,a,c){return new ql(s,a,c)},mp=ql.extend({options:{autoplay:!0,loop:!0,keepAspectRatio:!0,muted:!1,playsInline:!0},_initImage:function(){var s=this._url.tagName==="VIDEO",a=this._image=s?this._url:q("video");if(ft(a,"leaflet-image-layer"),this._zoomAnimated&&ft(a,"leaflet-zoom-animated"),this.options.className&&ft(a,this.options.className),a.onselectstart=d,a.onmousemove=d,a.onloadeddata=r(this.fire,this,"load"),s){for(var c=a.getElementsByTagName("source"),f=[],x=0;x<c.length;x++)f.push(c[x].src);this._url=c.length>0?f:[a.src];return}y(this._url)||(this._url=[this._url]),!this.options.keepAspectRatio&&Object.prototype.hasOwnProperty.call(a.style,"objectFit")&&(a.style.objectFit="fill"),a.autoplay=!!this.options.autoplay,a.loop=!!this.options.loop,a.muted=!!this.options.muted,a.playsInline=!!this.options.playsInline;for(var P=0;P<this._url.length;P++){var B=q("source");B.src=this._url[P],a.appendChild(B)}}});function w0(s,a,c){return new mp(s,a,c)}var gp=ql.extend({_initImage:function(){var s=this._image=this._url;ft(s,"leaflet-image-layer"),this._zoomAnimated&&ft(s,"leaflet-zoom-animated"),this.options.className&&ft(s,this.options.className),s.onselectstart=d,s.onmousemove=d}});function T0(s,a,c){return new gp(s,a,c)}var Mn=hn.extend({options:{interactive:!1,offset:[0,0],className:"",pane:void 0,content:""},initialize:function(s,a){s&&(s instanceof Bt||y(s))?(this._latlng=tt(s),_(this,a)):(_(this,s),this._source=a),this.options.content&&(this._content=this.options.content)},openOn:function(s){return s=arguments.length?s:this._source._map,s.hasLayer(this)||s.addLayer(this),this},close:function(){return this._map&&this._map.removeLayer(this),this},toggle:function(s){return this._map?this.close():(arguments.length?this._source=s:s=this._source,this._prepareOpen(),this.openOn(s._map)),this},onAdd:function(s){this._zoomAnimated=s._zoomAnimated,this._container||this._initLayout(),s._fadeAnimated&&kt(this._container,0),clearTimeout(this._removeTimeout),this.getPane().appendChild(this._container),this.update(),s._fadeAnimated&&kt(this._container,1),this.bringToFront(),this.options.interactive&&(ft(this._container,"leaflet-interactive"),this.addInteractiveTarget(this._container))},onRemove:function(s){s._fadeAnimated?(kt(this._container,0),this._removeTimeout=setTimeout(r(W,void 0,this._container),200)):W(this._container),this.options.interactive&&(Ot(this._container,"leaflet-interactive"),this.removeInteractiveTarget(this._container))},getLatLng:function(){return this._latlng},setLatLng:function(s){return this._latlng=tt(s),this._map&&(this._updatePosition(),this._adjustPan()),this},getContent:function(){return this._content},setContent:function(s){return this._content=s,this.update(),this},getElement:function(){return this._container},update:function(){this._map&&(this._container.style.visibility="hidden",this._updateContent(),this._updateLayout(),this._updatePosition(),this._container.style.visibility="",this._adjustPan())},getEvents:function(){var s={zoom:this._updatePosition,viewreset:this._updatePosition};return this._zoomAnimated&&(s.zoomanim=this._animateZoom),s},isOpen:function(){return!!this._map&&this._map.hasLayer(this)},bringToFront:function(){return this._map&&bt(this._container),this},bringToBack:function(){return this._map&&Vt(this._container),this},_prepareOpen:function(s){var a=this._source;if(!a._map)return!1;if(a instanceof Xn){a=null;var c=this._source._layers;for(var f in c)if(c[f]._map){a=c[f];break}if(!a)return!1;this._source=a}if(!s)if(a.getCenter)s=a.getCenter();else if(a.getLatLng)s=a.getLatLng();else if(a.getBounds)s=a.getBounds().getCenter();else throw new Error("Unable to get source layer LatLng.");return this.setLatLng(s),this._map&&this.update(),!0},_updateContent:function(){if(this._content){var s=this._contentNode,a=typeof this._content=="function"?this._content(this._source||this):this._content;if(typeof a=="string")s.innerHTML=a;else{for(;s.hasChildNodes();)s.removeChild(s.firstChild);s.appendChild(a)}this.fire("contentupdate")}},_updatePosition:function(){if(this._map){var s=this._map.latLngToLayerPoint(this._latlng),a=J(this.options.offset),c=this._getAnchor();this._zoomAnimated?le(this._container,s.add(c)):a=a.add(s).add(c);var f=this._containerBottom=-a.y,x=this._containerLeft=-Math.round(this._containerWidth/2)+a.x;this._container.style.bottom=f+"px",this._container.style.left=x+"px"}},_getAnchor:function(){return[0,0]}});Pe.include({_initOverlay:function(s,a,c,f){var x=a;return x instanceof s||(x=new s(f).setContent(a)),c&&x.setLatLng(c),x}}),hn.include({_initOverlay:function(s,a,c,f){var x=c;return x instanceof s?(_(x,f),x._source=this):(x=a&&!f?a:new s(f,this),x.setContent(c)),x}});var Yl=Mn.extend({options:{pane:"popupPane",offset:[0,7],maxWidth:300,minWidth:50,maxHeight:null,autoPan:!0,autoPanPaddingTopLeft:null,autoPanPaddingBottomRight:null,autoPanPadding:[5,5],keepInView:!1,closeButton:!0,autoClose:!0,closeOnEscapeKey:!0,className:""},openOn:function(s){return s=arguments.length?s:this._source._map,!s.hasLayer(this)&&s._popup&&s._popup.options.autoClose&&s.removeLayer(s._popup),s._popup=this,Mn.prototype.openOn.call(this,s)},onAdd:function(s){Mn.prototype.onAdd.call(this,s),s.fire("popupopen",{popup:this}),this._source&&(this._source.fire("popupopen",{popup:this},!0),this._source instanceof ys||this._source.on("preclick",$s))},onRemove:function(s){Mn.prototype.onRemove.call(this,s),s.fire("popupclose",{popup:this}),this._source&&(this._source.fire("popupclose",{popup:this},!0),this._source instanceof ys||this._source.off("preclick",$s))},getEvents:function(){var s=Mn.prototype.getEvents.call(this);return(this.options.closeOnClick!==void 0?this.options.closeOnClick:this._map.options.closePopupOnClick)&&(s.preclick=this.close),this.options.keepInView&&(s.moveend=this._adjustPan),s},_initLayout:function(){var s="leaflet-popup",a=this._container=q("div",s+" "+(this.options.className||"")+" leaflet-zoom-animated"),c=this._wrapper=q("div",s+"-content-wrapper",a);if(this._contentNode=q("div",s+"-content",c),zo(a),Fu(this._contentNode),jt(a,"contextmenu",$s),this._tipContainer=q("div",s+"-tip-container",a),this._tip=q("div",s+"-tip",this._tipContainer),this.options.closeButton){var f=this._closeButton=q("a",s+"-close-button",a);f.setAttribute("role","button"),f.setAttribute("aria-label","Close popup"),f.href="#close",f.innerHTML='<span aria-hidden="true">&#215;</span>',jt(f,"click",function(x){gi(x),this.close()},this)}},_updateLayout:function(){var s=this._contentNode,a=s.style;a.width="",a.whiteSpace="nowrap";var c=s.offsetWidth;c=Math.min(c,this.options.maxWidth),c=Math.max(c,this.options.minWidth),a.width=c+1+"px",a.whiteSpace="",a.height="";var f=s.offsetHeight,x=this.options.maxHeight,P="leaflet-popup-scrolled";x&&f>x?(a.height=x+"px",ft(s,P)):Ot(s,P),this._containerWidth=this._container.offsetWidth},_animateZoom:function(s){var a=this._map._latLngToNewLayerPoint(this._latlng,s.zoom,s.center),c=this._getAnchor();le(this._container,a.add(c))},_adjustPan:function(){if(this.options.autoPan){if(this._map._panAnim&&this._map._panAnim.stop(),this._autopanning){this._autopanning=!1;return}var s=this._map,a=parseInt(k(this._container,"marginBottom"),10)||0,c=this._container.offsetHeight+a,f=this._containerWidth,x=new Y(this._containerLeft,-c-this._containerBottom);x._add(He(this._container));var P=s.layerPointToContainerPoint(x),B=J(this.options.autoPanPadding),Q=J(this.options.autoPanPaddingTopLeft||B),st=J(this.options.autoPanPaddingBottomRight||B),vt=s.getSize(),Ht=0,oe=0;P.x+f+st.x>vt.x&&(Ht=P.x+f-vt.x+st.x),P.x-Ht-Q.x<0&&(Ht=P.x-Q.x),P.y+c+st.y>vt.y&&(oe=P.y+c-vt.y+st.y),P.y-oe-Q.y<0&&(oe=P.y-Q.y),(Ht||oe)&&(this.options.keepInView&&(this._autopanning=!0),s.fire("autopanstart").panBy([Ht,oe]))}},_getAnchor:function(){return J(this._source&&this._source._getPopupAnchor?this._source._getPopupAnchor():[0,0])}}),E0=function(s,a){return new Yl(s,a)};Pe.mergeOptions({closePopupOnClick:!0}),Pe.include({openPopup:function(s,a,c){return this._initOverlay(Yl,s,a,c).openOn(this),this},closePopup:function(s){return s=arguments.length?s:this._popup,s&&s.close(),this}}),hn.include({bindPopup:function(s,a){return this._popup=this._initOverlay(Yl,this._popup,s,a),this._popupHandlersAdded||(this.on({click:this._openPopup,keypress:this._onKeyPress,remove:this.closePopup,move:this._movePopup}),this._popupHandlersAdded=!0),this},unbindPopup:function(){return this._popup&&(this.off({click:this._openPopup,keypress:this._onKeyPress,remove:this.closePopup,move:this._movePopup}),this._popupHandlersAdded=!1,this._popup=null),this},openPopup:function(s){return this._popup&&(this instanceof Xn||(this._popup._source=this),this._popup._prepareOpen(s||this._latlng)&&this._popup.openOn(this._map)),this},closePopup:function(){return this._popup&&this._popup.close(),this},togglePopup:function(){return this._popup&&this._popup.toggle(this),this},isPopupOpen:function(){return this._popup?this._popup.isOpen():!1},setPopupContent:function(s){return this._popup&&this._popup.setContent(s),this},getPopup:function(){return this._popup},_openPopup:function(s){if(!(!this._popup||!this._map)){Ks(s);var a=s.layer||s.target;if(this._popup._source===a&&!(a instanceof ys)){this._map.hasLayer(this._popup)?this.closePopup():this.openPopup(s.latlng);return}this._popup._source=a,this.openPopup(s.latlng)}},_movePopup:function(s){this._popup.setLatLng(s.latlng)},_onKeyPress:function(s){s.originalEvent.keyCode===13&&this._openPopup(s)}});var Jl=Mn.extend({options:{pane:"tooltipPane",offset:[0,0],direction:"auto",permanent:!1,sticky:!1,opacity:.9},onAdd:function(s){Mn.prototype.onAdd.call(this,s),this.setOpacity(this.options.opacity),s.fire("tooltipopen",{tooltip:this}),this._source&&(this.addEventParent(this._source),this._source.fire("tooltipopen",{tooltip:this},!0))},onRemove:function(s){Mn.prototype.onRemove.call(this,s),s.fire("tooltipclose",{tooltip:this}),this._source&&(this.removeEventParent(this._source),this._source.fire("tooltipclose",{tooltip:this},!0))},getEvents:function(){var s=Mn.prototype.getEvents.call(this);return this.options.permanent||(s.preclick=this.close),s},_initLayout:function(){var s="leaflet-tooltip",a=s+" "+(this.options.className||"")+" leaflet-zoom-"+(this._zoomAnimated?"animated":"hide");this._contentNode=this._container=q("div",a),this._container.setAttribute("role","tooltip"),this._container.setAttribute("id","leaflet-tooltip-"+l(this))},_updateLayout:function(){},_adjustPan:function(){},_setPosition:function(s){var a,c,f=this._map,x=this._container,P=f.latLngToContainerPoint(f.getCenter()),B=f.layerPointToContainerPoint(s),Q=this.options.direction,st=x.offsetWidth,vt=x.offsetHeight,Ht=J(this.options.offset),oe=this._getAnchor();Q==="top"?(a=st/2,c=vt):Q==="bottom"?(a=st/2,c=0):Q==="center"?(a=st/2,c=vt/2):Q==="right"?(a=0,c=vt/2):Q==="left"?(a=st,c=vt/2):B.x<P.x?(Q="right",a=0,c=vt/2):(Q="left",a=st+(Ht.x+oe.x)*2,c=vt/2),s=s.subtract(J(a,c,!0)).add(Ht).add(oe),Ot(x,"leaflet-tooltip-right"),Ot(x,"leaflet-tooltip-left"),Ot(x,"leaflet-tooltip-top"),Ot(x,"leaflet-tooltip-bottom"),ft(x,"leaflet-tooltip-"+Q),le(x,s)},_updatePosition:function(){var s=this._map.latLngToLayerPoint(this._latlng);this._setPosition(s)},setOpacity:function(s){this.options.opacity=s,this._container&&kt(this._container,s)},_animateZoom:function(s){var a=this._map._latLngToNewLayerPoint(this._latlng,s.zoom,s.center);this._setPosition(a)},_getAnchor:function(){return J(this._source&&this._source._getTooltipAnchor&&!this.options.sticky?this._source._getTooltipAnchor():[0,0])}}),A0=function(s,a){return new Jl(s,a)};Pe.include({openTooltip:function(s,a,c){return this._initOverlay(Jl,s,a,c).openOn(this),this},closeTooltip:function(s){return s.close(),this}}),hn.include({bindTooltip:function(s,a){return this._tooltip&&this.isTooltipOpen()&&this.unbindTooltip(),this._tooltip=this._initOverlay(Jl,this._tooltip,s,a),this._initTooltipInteractions(),this._tooltip.options.permanent&&this._map&&this._map.hasLayer(this)&&this.openTooltip(),this},unbindTooltip:function(){return this._tooltip&&(this._initTooltipInteractions(!0),this.closeTooltip(),this._tooltip=null),this},_initTooltipInteractions:function(s){if(!(!s&&this._tooltipHandlersAdded)){var a=s?"off":"on",c={remove:this.closeTooltip,move:this._moveTooltip};this._tooltip.options.permanent?c.add=this._openTooltip:(c.mouseover=this._openTooltip,c.mouseout=this.closeTooltip,c.click=this._openTooltip,this._map?this._addFocusListeners():c.add=this._addFocusListeners),this._tooltip.options.sticky&&(c.mousemove=this._moveTooltip),this[a](c),this._tooltipHandlersAdded=!s}},openTooltip:function(s){return this._tooltip&&(this instanceof Xn||(this._tooltip._source=this),this._tooltip._prepareOpen(s)&&(this._tooltip.openOn(this._map),this.getElement?this._setAriaDescribedByOnLayer(this):this.eachLayer&&this.eachLayer(this._setAriaDescribedByOnLayer,this))),this},closeTooltip:function(){if(this._tooltip)return this._tooltip.close()},toggleTooltip:function(){return this._tooltip&&this._tooltip.toggle(this),this},isTooltipOpen:function(){return this._tooltip.isOpen()},setTooltipContent:function(s){return this._tooltip&&this._tooltip.setContent(s),this},getTooltip:function(){return this._tooltip},_addFocusListeners:function(){this.getElement?this._addFocusListenersOnLayer(this):this.eachLayer&&this.eachLayer(this._addFocusListenersOnLayer,this)},_addFocusListenersOnLayer:function(s){var a=typeof s.getElement=="function"&&s.getElement();a&&(jt(a,"focus",function(){this._tooltip._source=s,this.openTooltip()},this),jt(a,"blur",this.closeTooltip,this))},_setAriaDescribedByOnLayer:function(s){var a=typeof s.getElement=="function"&&s.getElement();a&&a.setAttribute("aria-describedby",this._tooltip._container.id)},_openTooltip:function(s){if(!(!this._tooltip||!this._map)){if(this._map.dragging&&this._map.dragging.moving()&&!this._openOnceFlag){this._openOnceFlag=!0;var a=this;this._map.once("moveend",function(){a._openOnceFlag=!1,a._openTooltip(s)});return}this._tooltip._source=s.layer||s.target,this.openTooltip(this._tooltip.options.sticky?s.latlng:void 0)}},_moveTooltip:function(s){var a=s.latlng,c,f;this._tooltip.options.sticky&&s.originalEvent&&(c=this._map.mouseEventToContainerPoint(s.originalEvent),f=this._map.containerPointToLayerPoint(c),a=this._map.layerPointToLatLng(f)),this._tooltip.setLatLng(a)}});var _p=Ar.extend({options:{iconSize:[12,12],html:!1,bgPos:null,className:"leaflet-div-icon"},createIcon:function(s){var a=s&&s.tagName==="DIV"?s:document.createElement("div"),c=this.options;if(c.html instanceof Element?(j(a),a.appendChild(c.html)):a.innerHTML=c.html!==!1?c.html:"",c.bgPos){var f=J(c.bgPos);a.style.backgroundPosition=-f.x+"px "+-f.y+"px"}return this._setIconStyles(a,"icon"),a},createShadow:function(){return null}});function C0(s){return new _p(s)}Ar.Default=Vo;var Ho=hn.extend({options:{tileSize:256,opacity:1,updateWhenIdle:at.mobile,updateWhenZooming:!0,updateInterval:200,zIndex:1,bounds:null,minZoom:0,maxZoom:void 0,maxNativeZoom:void 0,minNativeZoom:void 0,noWrap:!1,pane:"tilePane",className:"",keepBuffer:2},initialize:function(s){_(this,s)},onAdd:function(){this._initContainer(),this._levels={},this._tiles={},this._resetView()},beforeAdd:function(s){s._addZoomLimit(this)},onRemove:function(s){this._removeAllTiles(),W(this._container),s._removeZoomLimit(this),this._container=null,this._tileZoom=void 0},bringToFront:function(){return this._map&&(bt(this._container),this._setAutoZIndex(Math.max)),this},bringToBack:function(){return this._map&&(Vt(this._container),this._setAutoZIndex(Math.min)),this},getContainer:function(){return this._container},setOpacity:function(s){return this.options.opacity=s,this._updateOpacity(),this},setZIndex:function(s){return this.options.zIndex=s,this._updateZIndex(),this},isLoading:function(){return this._loading},redraw:function(){if(this._map){this._removeAllTiles();var s=this._clampZoom(this._map.getZoom());s!==this._tileZoom&&(this._tileZoom=s,this._updateLevels()),this._update()}return this},getEvents:function(){var s={viewprereset:this._invalidateAll,viewreset:this._resetView,zoom:this._resetView,moveend:this._onMoveEnd};return this.options.updateWhenIdle||(this._onMove||(this._onMove=h(this._onMoveEnd,this.options.updateInterval,this)),s.move=this._onMove),this._zoomAnimated&&(s.zoomanim=this._animateZoom),s},createTile:function(){return document.createElement("div")},getTileSize:function(){var s=this.options.tileSize;return s instanceof Y?s:new Y(s,s)},_updateZIndex:function(){this._container&&this.options.zIndex!==void 0&&this.options.zIndex!==null&&(this._container.style.zIndex=this.options.zIndex)},_setAutoZIndex:function(s){for(var a=this.getPane().children,c=-s(-1/0,1/0),f=0,x=a.length,P;f<x;f++)P=a[f].style.zIndex,a[f]!==this._container&&P&&(c=s(c,+P));isFinite(c)&&(this.options.zIndex=c+s(-1,1),this._updateZIndex())},_updateOpacity:function(){if(this._map&&!at.ielt9){kt(this._container,this.options.opacity);var s=+new Date,a=!1,c=!1;for(var f in this._tiles){var x=this._tiles[f];if(!(!x.current||!x.loaded)){var P=Math.min(1,(s-x.loaded)/200);kt(x.el,P),P<1?a=!0:(x.active?c=!0:this._onOpaqueTile(x),x.active=!0)}}c&&!this._noPrune&&this._pruneTiles(),a&&(U(this._fadeFrame),this._fadeFrame=F(this._updateOpacity,this))}},_onOpaqueTile:d,_initContainer:function(){this._container||(this._container=q("div","leaflet-layer "+(this.options.className||"")),this._updateZIndex(),this.options.opacity<1&&this._updateOpacity(),this.getPane().appendChild(this._container))},_updateLevels:function(){var s=this._tileZoom,a=this.options.maxZoom;if(s!==void 0){for(var c in this._levels)c=Number(c),this._levels[c].el.children.length||c===s?(this._levels[c].el.style.zIndex=a-Math.abs(s-c),this._onUpdateLevel(c)):(W(this._levels[c].el),this._removeTilesAtZoom(c),this._onRemoveLevel(c),delete this._levels[c]);var f=this._levels[s],x=this._map;return f||(f=this._levels[s]={},f.el=q("div","leaflet-tile-container leaflet-zoom-animated",this._container),f.el.style.zIndex=a,f.origin=x.project(x.unproject(x.getPixelOrigin()),s).round(),f.zoom=s,this._setZoomTransform(f,x.getCenter(),x.getZoom()),d(f.el.offsetWidth),this._onCreateLevel(f)),this._level=f,f}},_onUpdateLevel:d,_onRemoveLevel:d,_onCreateLevel:d,_pruneTiles:function(){if(this._map){var s,a,c=this._map.getZoom();if(c>this.options.maxZoom||c<this.options.minZoom){this._removeAllTiles();return}for(s in this._tiles)a=this._tiles[s],a.retain=a.current;for(s in this._tiles)if(a=this._tiles[s],a.current&&!a.active){var f=a.coords;this._retainParent(f.x,f.y,f.z,f.z-5)||this._retainChildren(f.x,f.y,f.z,f.z+2)}for(s in this._tiles)this._tiles[s].retain||this._removeTile(s)}},_removeTilesAtZoom:function(s){for(var a in this._tiles)this._tiles[a].coords.z===s&&this._removeTile(a)},_removeAllTiles:function(){for(var s in this._tiles)this._removeTile(s)},_invalidateAll:function(){for(var s in this._levels)W(this._levels[s].el),this._onRemoveLevel(Number(s)),delete this._levels[s];this._removeAllTiles(),this._tileZoom=void 0},_retainParent:function(s,a,c,f){var x=Math.floor(s/2),P=Math.floor(a/2),B=c-1,Q=new Y(+x,+P);Q.z=+B;var st=this._tileCoordsToKey(Q),vt=this._tiles[st];return vt&&vt.active?(vt.retain=!0,!0):(vt&&vt.loaded&&(vt.retain=!0),B>f?this._retainParent(x,P,B,f):!1)},_retainChildren:function(s,a,c,f){for(var x=2*s;x<2*s+2;x++)for(var P=2*a;P<2*a+2;P++){var B=new Y(x,P);B.z=c+1;var Q=this._tileCoordsToKey(B),st=this._tiles[Q];if(st&&st.active){st.retain=!0;continue}else st&&st.loaded&&(st.retain=!0);c+1<f&&this._retainChildren(x,P,c+1,f)}},_resetView:function(s){var a=s&&(s.pinch||s.flyTo);this._setView(this._map.getCenter(),this._map.getZoom(),a,a)},_animateZoom:function(s){this._setView(s.center,s.zoom,!0,s.noUpdate)},_clampZoom:function(s){var a=this.options;return a.minNativeZoom!==void 0&&s<a.minNativeZoom?a.minNativeZoom:a.maxNativeZoom!==void 0&&a.maxNativeZoom<s?a.maxNativeZoom:s},_setView:function(s,a,c,f){var x=Math.round(a);this.options.maxZoom!==void 0&&x>this.options.maxZoom||this.options.minZoom!==void 0&&x<this.options.minZoom?x=void 0:x=this._clampZoom(x);var P=this.options.updateWhenZooming&&x!==this._tileZoom;(!f||P)&&(this._tileZoom=x,this._abortLoading&&this._abortLoading(),this._updateLevels(),this._resetGrid(),x!==void 0&&this._update(s),c||this._pruneTiles(),this._noPrune=!!c),this._setZoomTransforms(s,a)},_setZoomTransforms:function(s,a){for(var c in this._levels)this._setZoomTransform(this._levels[c],s,a)},_setZoomTransform:function(s,a,c){var f=this._map.getZoomScale(c,s.zoom),x=s.origin.multiplyBy(f).subtract(this._map._getNewPixelOrigin(a,c)).round();at.any3d?Ce(s.el,x,f):le(s.el,x)},_resetGrid:function(){var s=this._map,a=s.options.crs,c=this._tileSize=this.getTileSize(),f=this._tileZoom,x=this._map.getPixelWorldBounds(this._tileZoom);x&&(this._globalTileRange=this._pxBoundsToTileRange(x)),this._wrapX=a.wrapLng&&!this.options.noWrap&&[Math.floor(s.project([0,a.wrapLng[0]],f).x/c.x),Math.ceil(s.project([0,a.wrapLng[1]],f).x/c.y)],this._wrapY=a.wrapLat&&!this.options.noWrap&&[Math.floor(s.project([a.wrapLat[0],0],f).y/c.x),Math.ceil(s.project([a.wrapLat[1],0],f).y/c.y)]},_onMoveEnd:function(){!this._map||this._map._animatingZoom||this._update()},_getTiledPixelBounds:function(s){var a=this._map,c=a._animatingZoom?Math.max(a._animateToZoom,a.getZoom()):a.getZoom(),f=a.getZoomScale(c,this._tileZoom),x=a.project(s,this._tileZoom).floor(),P=a.getSize().divideBy(f*2);return new it(x.subtract(P),x.add(P))},_update:function(s){var a=this._map;if(a){var c=this._clampZoom(a.getZoom());if(s===void 0&&(s=a.getCenter()),this._tileZoom!==void 0){var f=this._getTiledPixelBounds(s),x=this._pxBoundsToTileRange(f),P=x.getCenter(),B=[],Q=this.options.keepBuffer,st=new it(x.getBottomLeft().subtract([Q,-Q]),x.getTopRight().add([Q,-Q]));if(!(isFinite(x.min.x)&&isFinite(x.min.y)&&isFinite(x.max.x)&&isFinite(x.max.y)))throw new Error("Attempted to load an infinite number of tiles");for(var vt in this._tiles){var Ht=this._tiles[vt].coords;(Ht.z!==this._tileZoom||!st.contains(new Y(Ht.x,Ht.y)))&&(this._tiles[vt].current=!1)}if(Math.abs(c-this._tileZoom)>1){this._setView(s,c);return}for(var oe=x.min.y;oe<=x.max.y;oe++)for(var ye=x.min.x;ye<=x.max.x;ye++){var wi=new Y(ye,oe);if(wi.z=this._tileZoom,!!this._isValidTile(wi)){var hi=this._tiles[this._tileCoordsToKey(wi)];hi?hi.current=!0:B.push(wi)}}if(B.sort(function(Di,Lr){return Di.distanceTo(P)-Lr.distanceTo(P)}),B.length!==0){this._loading||(this._loading=!0,this.fire("loading"));var Ki=document.createDocumentFragment();for(ye=0;ye<B.length;ye++)this._addTile(B[ye],Ki);this._level.el.appendChild(Ki)}}}},_isValidTile:function(s){var a=this._map.options.crs;if(!a.infinite){var c=this._globalTileRange;if(!a.wrapLng&&(s.x<c.min.x||s.x>c.max.x)||!a.wrapLat&&(s.y<c.min.y||s.y>c.max.y))return!1}if(!this.options.bounds)return!0;var f=this._tileCoordsToBounds(s);return St(this.options.bounds).overlaps(f)},_keyToBounds:function(s){return this._tileCoordsToBounds(this._keyToTileCoords(s))},_tileCoordsToNwSe:function(s){var a=this._map,c=this.getTileSize(),f=s.scaleBy(c),x=f.add(c),P=a.unproject(f,s.z),B=a.unproject(x,s.z);return[P,B]},_tileCoordsToBounds:function(s){var a=this._tileCoordsToNwSe(s),c=new xt(a[0],a[1]);return this.options.noWrap||(c=this._map.wrapLatLngBounds(c)),c},_tileCoordsToKey:function(s){return s.x+":"+s.y+":"+s.z},_keyToTileCoords:function(s){var a=s.split(":"),c=new Y(+a[0],+a[1]);return c.z=+a[2],c},_removeTile:function(s){var a=this._tiles[s];a&&(W(a.el),delete this._tiles[s],this.fire("tileunload",{tile:a.el,coords:this._keyToTileCoords(s)}))},_initTile:function(s){ft(s,"leaflet-tile");var a=this.getTileSize();s.style.width=a.x+"px",s.style.height=a.y+"px",s.onselectstart=d,s.onmousemove=d,at.ielt9&&this.options.opacity<1&&kt(s,this.options.opacity)},_addTile:function(s,a){var c=this._getTilePos(s),f=this._tileCoordsToKey(s),x=this.createTile(this._wrapCoords(s),r(this._tileReady,this,s));this._initTile(x),this.createTile.length<2&&F(r(this._tileReady,this,s,null,x)),le(x,c),this._tiles[f]={el:x,coords:s,current:!0},a.appendChild(x),this.fire("tileloadstart",{tile:x,coords:s})},_tileReady:function(s,a,c){a&&this.fire("tileerror",{error:a,tile:c,coords:s});var f=this._tileCoordsToKey(s);c=this._tiles[f],c&&(c.loaded=+new Date,this._map._fadeAnimated?(kt(c.el,0),U(this._fadeFrame),this._fadeFrame=F(this._updateOpacity,this)):(c.active=!0,this._pruneTiles()),a||(ft(c.el,"leaflet-tile-loaded"),this.fire("tileload",{tile:c.el,coords:s})),this._noTilesToLoad()&&(this._loading=!1,this.fire("load"),at.ielt9||!this._map._fadeAnimated?F(this._pruneTiles,this):setTimeout(r(this._pruneTiles,this),250)))},_getTilePos:function(s){return s.scaleBy(this.getTileSize()).subtract(this._level.origin)},_wrapCoords:function(s){var a=new Y(this._wrapX?u(s.x,this._wrapX):s.x,this._wrapY?u(s.y,this._wrapY):s.y);return a.z=s.z,a},_pxBoundsToTileRange:function(s){var a=this.getTileSize();return new it(s.min.unscaleBy(a).floor(),s.max.unscaleBy(a).ceil().subtract([1,1]))},_noTilesToLoad:function(){for(var s in this._tiles)if(!this._tiles[s].loaded)return!1;return!0}});function P0(s){return new Ho(s)}var Rr=Ho.extend({options:{minZoom:0,maxZoom:18,subdomains:"abc",errorTileUrl:"",zoomOffset:0,tms:!1,zoomReverse:!1,detectRetina:!1,crossOrigin:!1,referrerPolicy:!1},initialize:function(s,a){this._url=s,a=_(this,a),a.detectRetina&&at.retina&&a.maxZoom>0?(a.tileSize=Math.floor(a.tileSize/2),a.zoomReverse?(a.zoomOffset--,a.minZoom=Math.min(a.maxZoom,a.minZoom+1)):(a.zoomOffset++,a.maxZoom=Math.max(a.minZoom,a.maxZoom-1)),a.minZoom=Math.max(0,a.minZoom)):a.zoomReverse?a.minZoom=Math.min(a.maxZoom,a.minZoom):a.maxZoom=Math.max(a.minZoom,a.maxZoom),typeof a.subdomains=="string"&&(a.subdomains=a.subdomains.split("")),this.on("tileunload",this._onTileRemove)},setUrl:function(s,a){return this._url===s&&a===void 0&&(a=!0),this._url=s,a||this.redraw(),this},createTile:function(s,a){var c=document.createElement("img");return jt(c,"load",r(this._tileOnLoad,this,a,c)),jt(c,"error",r(this._tileOnError,this,a,c)),(this.options.crossOrigin||this.options.crossOrigin==="")&&(c.crossOrigin=this.options.crossOrigin===!0?"":this.options.crossOrigin),typeof this.options.referrerPolicy=="string"&&(c.referrerPolicy=this.options.referrerPolicy),c.alt="",c.src=this.getTileUrl(s),c},getTileUrl:function(s){var a={r:at.retina?"@2x":"",s:this._getSubdomain(s),x:s.x,y:s.y,z:this._getZoomForUrl()};if(this._map&&!this._map.options.crs.infinite){var c=this._globalTileRange.max.y-s.y;this.options.tms&&(a.y=c),a["-y"]=c}return v(this._url,e(a,this.options))},_tileOnLoad:function(s,a){at.ielt9?setTimeout(r(s,this,null,a),0):s(null,a)},_tileOnError:function(s,a,c){var f=this.options.errorTileUrl;f&&a.getAttribute("src")!==f&&(a.src=f),s(c,a)},_onTileRemove:function(s){s.tile.onload=null},_getZoomForUrl:function(){var s=this._tileZoom,a=this.options.maxZoom,c=this.options.zoomReverse,f=this.options.zoomOffset;return c&&(s=a-s),s+f},_getSubdomain:function(s){var a=Math.abs(s.x+s.y)%this.options.subdomains.length;return this.options.subdomains[a]},_abortLoading:function(){var s,a;for(s in this._tiles)if(this._tiles[s].coords.z!==this._tileZoom&&(a=this._tiles[s].el,a.onload=d,a.onerror=d,!a.complete)){a.src=I;var c=this._tiles[s].coords;W(a),delete this._tiles[s],this.fire("tileabort",{tile:a,coords:c})}},_removeTile:function(s){var a=this._tiles[s];if(a)return a.el.setAttribute("src",I),Ho.prototype._removeTile.call(this,s)},_tileReady:function(s,a,c){if(!(!this._map||c&&c.getAttribute("src")===I))return Ho.prototype._tileReady.call(this,s,a,c)}});function vp(s,a){return new Rr(s,a)}var xp=Rr.extend({defaultWmsParams:{service:"WMS",request:"GetMap",layers:"",styles:"",format:"image/jpeg",transparent:!1,version:"1.1.1"},options:{crs:null,uppercase:!1},initialize:function(s,a){this._url=s;var c=e({},this.defaultWmsParams);for(var f in a)f in this.options||(c[f]=a[f]);a=_(this,a);var x=a.detectRetina&&at.retina?2:1,P=this.getTileSize();c.width=P.x*x,c.height=P.y*x,this.wmsParams=c},onAdd:function(s){this._crs=this.options.crs||s.options.crs,this._wmsVersion=parseFloat(this.wmsParams.version);var a=this._wmsVersion>=1.3?"crs":"srs";this.wmsParams[a]=this._crs.code,Rr.prototype.onAdd.call(this,s)},getTileUrl:function(s){var a=this._tileCoordsToNwSe(s),c=this._crs,f=ht(c.project(a[0]),c.project(a[1])),x=f.min,P=f.max,B=(this._wmsVersion>=1.3&&this._crs===up?[x.y,x.x,P.y,P.x]:[x.x,x.y,P.x,P.y]).join(","),Q=Rr.prototype.getTileUrl.call(this,s);return Q+S(this.wmsParams,Q,this.options.uppercase)+(this.options.uppercase?"&BBOX=":"&bbox=")+B},setParams:function(s,a){return e(this.wmsParams,s),a||this.redraw(),this}});function R0(s,a){return new xp(s,a)}Rr.WMS=xp,vp.wms=R0;var Yn=hn.extend({options:{padding:.1},initialize:function(s){_(this,s),l(this),this._layers=this._layers||{}},onAdd:function(){this._container||(this._initContainer(),ft(this._container,"leaflet-zoom-animated")),this.getPane().appendChild(this._container),this._update(),this.on("update",this._updatePaths,this)},onRemove:function(){this.off("update",this._updatePaths,this),this._destroyContainer()},getEvents:function(){var s={viewreset:this._reset,zoom:this._onZoom,moveend:this._update,zoomend:this._onZoomEnd};return this._zoomAnimated&&(s.zoomanim=this._onAnimZoom),s},_onAnimZoom:function(s){this._updateTransform(s.center,s.zoom)},_onZoom:function(){this._updateTransform(this._map.getCenter(),this._map.getZoom())},_updateTransform:function(s,a){var c=this._map.getZoomScale(a,this._zoom),f=this._map.getSize().multiplyBy(.5+this.options.padding),x=this._map.project(this._center,a),P=f.multiplyBy(-c).add(x).subtract(this._map._getNewPixelOrigin(s,a));at.any3d?Ce(this._container,P,c):le(this._container,P)},_reset:function(){this._update(),this._updateTransform(this._center,this._zoom);for(var s in this._layers)this._layers[s]._reset()},_onZoomEnd:function(){for(var s in this._layers)this._layers[s]._project()},_updatePaths:function(){for(var s in this._layers)this._layers[s]._update()},_update:function(){var s=this.options.padding,a=this._map.getSize(),c=this._map.containerPointToLayerPoint(a.multiplyBy(-s)).round();this._bounds=new it(c,c.add(a.multiplyBy(1+s*2)).round()),this._center=this._map.getCenter(),this._zoom=this._map.getZoom()}}),yp=Yn.extend({options:{tolerance:0},getEvents:function(){var s=Yn.prototype.getEvents.call(this);return s.viewprereset=this._onViewPreReset,s},_onViewPreReset:function(){this._postponeUpdatePaths=!0},onAdd:function(){Yn.prototype.onAdd.call(this),this._draw()},_initContainer:function(){var s=this._container=document.createElement("canvas");jt(s,"mousemove",this._onMouseMove,this),jt(s,"click dblclick mousedown mouseup contextmenu",this._onClick,this),jt(s,"mouseout",this._handleMouseOut,this),s._leaflet_disable_events=!0,this._ctx=s.getContext("2d")},_destroyContainer:function(){U(this._redrawRequest),delete this._ctx,W(this._container),Be(this._container),delete this._container},_updatePaths:function(){if(!this._postponeUpdatePaths){var s;this._redrawBounds=null;for(var a in this._layers)s=this._layers[a],s._update();this._redraw()}},_update:function(){if(!(this._map._animatingZoom&&this._bounds)){Yn.prototype._update.call(this);var s=this._bounds,a=this._container,c=s.getSize(),f=at.retina?2:1;le(a,s.min),a.width=f*c.x,a.height=f*c.y,a.style.width=c.x+"px",a.style.height=c.y+"px",at.retina&&this._ctx.scale(2,2),this._ctx.translate(-s.min.x,-s.min.y),this.fire("update")}},_reset:function(){Yn.prototype._reset.call(this),this._postponeUpdatePaths&&(this._postponeUpdatePaths=!1,this._updatePaths())},_initPath:function(s){this._updateDashArray(s),this._layers[l(s)]=s;var a=s._order={layer:s,prev:this._drawLast,next:null};this._drawLast&&(this._drawLast.next=a),this._drawLast=a,this._drawFirst=this._drawFirst||this._drawLast},_addPath:function(s){this._requestRedraw(s)},_removePath:function(s){var a=s._order,c=a.next,f=a.prev;c?c.prev=f:this._drawLast=f,f?f.next=c:this._drawFirst=c,delete s._order,delete this._layers[l(s)],this._requestRedraw(s)},_updatePath:function(s){this._extendRedrawBounds(s),s._project(),s._update(),this._requestRedraw(s)},_updateStyle:function(s){this._updateDashArray(s),this._requestRedraw(s)},_updateDashArray:function(s){if(typeof s.options.dashArray=="string"){var a=s.options.dashArray.split(/[, ]+/),c=[],f,x;for(x=0;x<a.length;x++){if(f=Number(a[x]),isNaN(f))return;c.push(f)}s.options._dashArray=c}else s.options._dashArray=s.options.dashArray},_requestRedraw:function(s){this._map&&(this._extendRedrawBounds(s),this._redrawRequest=this._redrawRequest||F(this._redraw,this))},_extendRedrawBounds:function(s){if(s._pxBounds){var a=(s.options.weight||0)+1;this._redrawBounds=this._redrawBounds||new it,this._redrawBounds.extend(s._pxBounds.min.subtract([a,a])),this._redrawBounds.extend(s._pxBounds.max.add([a,a]))}},_redraw:function(){this._redrawRequest=null,this._redrawBounds&&(this._redrawBounds.min._floor(),this._redrawBounds.max._ceil()),this._clear(),this._draw(),this._redrawBounds=null},_clear:function(){var s=this._redrawBounds;if(s){var a=s.getSize();this._ctx.clearRect(s.min.x,s.min.y,a.x,a.y)}else this._ctx.save(),this._ctx.setTransform(1,0,0,1,0,0),this._ctx.clearRect(0,0,this._container.width,this._container.height),this._ctx.restore()},_draw:function(){var s,a=this._redrawBounds;if(this._ctx.save(),a){var c=a.getSize();this._ctx.beginPath(),this._ctx.rect(a.min.x,a.min.y,c.x,c.y),this._ctx.clip()}this._drawing=!0;for(var f=this._drawFirst;f;f=f.next)s=f.layer,(!a||s._pxBounds&&s._pxBounds.intersects(a))&&s._updatePath();this._drawing=!1,this._ctx.restore()},_updatePoly:function(s,a){if(this._drawing){var c,f,x,P,B=s._parts,Q=B.length,st=this._ctx;if(Q){for(st.beginPath(),c=0;c<Q;c++){for(f=0,x=B[c].length;f<x;f++)P=B[c][f],st[f?"lineTo":"moveTo"](P.x,P.y);a&&st.closePath()}this._fillStroke(st,s)}}},_updateCircle:function(s){if(!(!this._drawing||s._empty())){var a=s._point,c=this._ctx,f=Math.max(Math.round(s._radius),1),x=(Math.max(Math.round(s._radiusY),1)||f)/f;x!==1&&(c.save(),c.scale(1,x)),c.beginPath(),c.arc(a.x,a.y/x,f,0,Math.PI*2,!1),x!==1&&c.restore(),this._fillStroke(c,s)}},_fillStroke:function(s,a){var c=a.options;c.fill&&(s.globalAlpha=c.fillOpacity,s.fillStyle=c.fillColor||c.color,s.fill(c.fillRule||"evenodd")),c.stroke&&c.weight!==0&&(s.setLineDash&&s.setLineDash(a.options&&a.options._dashArray||[]),s.globalAlpha=c.opacity,s.lineWidth=c.weight,s.strokeStyle=c.color,s.lineCap=c.lineCap,s.lineJoin=c.lineJoin,s.stroke())},_onClick:function(s){for(var a=this._map.mouseEventToLayerPoint(s),c,f,x=this._drawFirst;x;x=x.next)c=x.layer,c.options.interactive&&c._containsPoint(a)&&(!(s.type==="click"||s.type==="preclick")||!this._map._draggableMoved(c))&&(f=c);this._fireEvent(f?[f]:!1,s)},_onMouseMove:function(s){if(!(!this._map||this._map.dragging.moving()||this._map._animatingZoom)){var a=this._map.mouseEventToLayerPoint(s);this._handleMouseHover(s,a)}},_handleMouseOut:function(s){var a=this._hoveredLayer;a&&(Ot(this._container,"leaflet-interactive"),this._fireEvent([a],s,"mouseout"),this._hoveredLayer=null,this._mouseHoverThrottled=!1)},_handleMouseHover:function(s,a){if(!this._mouseHoverThrottled){for(var c,f,x=this._drawFirst;x;x=x.next)c=x.layer,c.options.interactive&&c._containsPoint(a)&&(f=c);f!==this._hoveredLayer&&(this._handleMouseOut(s),f&&(ft(this._container,"leaflet-interactive"),this._fireEvent([f],s,"mouseover"),this._hoveredLayer=f)),this._fireEvent(this._hoveredLayer?[this._hoveredLayer]:!1,s),this._mouseHoverThrottled=!0,setTimeout(r(function(){this._mouseHoverThrottled=!1},this),32)}},_fireEvent:function(s,a,c){this._map._fireDOMEvent(a,c||a.type,s)},_bringToFront:function(s){var a=s._order;if(a){var c=a.next,f=a.prev;if(c)c.prev=f;else return;f?f.next=c:c&&(this._drawFirst=c),a.prev=this._drawLast,this._drawLast.next=a,a.next=null,this._drawLast=a,this._requestRedraw(s)}},_bringToBack:function(s){var a=s._order;if(a){var c=a.next,f=a.prev;if(f)f.next=c;else return;c?c.prev=f:f&&(this._drawLast=f),a.prev=null,a.next=this._drawFirst,this._drawFirst.prev=a,this._drawFirst=a,this._requestRedraw(s)}}});function Mp(s){return at.canvas?new yp(s):null}var Wo=(function(){try{return document.namespaces.add("lvml","urn:schemas-microsoft-com:vml"),function(s){return document.createElement("<lvml:"+s+' class="lvml">')}}catch{}return function(s){return document.createElement("<"+s+' xmlns="urn:schemas-microsoft.com:vml" class="lvml">')}})(),L0={_initContainer:function(){this._container=q("div","leaflet-vml-container")},_update:function(){this._map._animatingZoom||(Yn.prototype._update.call(this),this.fire("update"))},_initPath:function(s){var a=s._container=Wo("shape");ft(a,"leaflet-vml-shape "+(this.options.className||"")),a.coordsize="1 1",s._path=Wo("path"),a.appendChild(s._path),this._updateStyle(s),this._layers[l(s)]=s},_addPath:function(s){var a=s._container;this._container.appendChild(a),s.options.interactive&&s.addInteractiveTarget(a)},_removePath:function(s){var a=s._container;W(a),s.removeInteractiveTarget(a),delete this._layers[l(s)]},_updateStyle:function(s){var a=s._stroke,c=s._fill,f=s.options,x=s._container;x.stroked=!!f.stroke,x.filled=!!f.fill,f.stroke?(a||(a=s._stroke=Wo("stroke")),x.appendChild(a),a.weight=f.weight+"px",a.color=f.color,a.opacity=f.opacity,f.dashArray?a.dashStyle=y(f.dashArray)?f.dashArray.join(" "):f.dashArray.replace(/( *, *)/g," "):a.dashStyle="",a.endcap=f.lineCap.replace("butt","flat"),a.joinstyle=f.lineJoin):a&&(x.removeChild(a),s._stroke=null),f.fill?(c||(c=s._fill=Wo("fill")),x.appendChild(c),c.color=f.fillColor||f.color,c.opacity=f.fillOpacity):c&&(x.removeChild(c),s._fill=null)},_updateCircle:function(s){var a=s._point.round(),c=Math.round(s._radius),f=Math.round(s._radiusY||c);this._setPath(s,s._empty()?"M0 0":"AL "+a.x+","+a.y+" "+c+","+f+" 0,"+65535*360)},_setPath:function(s,a){s._path.v=a},_bringToFront:function(s){bt(s._container)},_bringToBack:function(s){Vt(s._container)}},$l=at.vml?Wo:be,Xo=Yn.extend({_initContainer:function(){this._container=$l("svg"),this._container.setAttribute("pointer-events","none"),this._rootGroup=$l("g"),this._container.appendChild(this._rootGroup)},_destroyContainer:function(){W(this._container),Be(this._container),delete this._container,delete this._rootGroup,delete this._svgSize},_update:function(){if(!(this._map._animatingZoom&&this._bounds)){Yn.prototype._update.call(this);var s=this._bounds,a=s.getSize(),c=this._container;(!this._svgSize||!this._svgSize.equals(a))&&(this._svgSize=a,c.setAttribute("width",a.x),c.setAttribute("height",a.y)),le(c,s.min),c.setAttribute("viewBox",[s.min.x,s.min.y,a.x,a.y].join(" ")),this.fire("update")}},_initPath:function(s){var a=s._path=$l("path");s.options.className&&ft(a,s.options.className),s.options.interactive&&ft(a,"leaflet-interactive"),this._updateStyle(s),this._layers[l(s)]=s},_addPath:function(s){this._rootGroup||this._initContainer(),this._rootGroup.appendChild(s._path),s.addInteractiveTarget(s._path)},_removePath:function(s){W(s._path),s.removeInteractiveTarget(s._path),delete this._layers[l(s)]},_updatePath:function(s){s._project(),s._update()},_updateStyle:function(s){var a=s._path,c=s.options;a&&(c.stroke?(a.setAttribute("stroke",c.color),a.setAttribute("stroke-opacity",c.opacity),a.setAttribute("stroke-width",c.weight),a.setAttribute("stroke-linecap",c.lineCap),a.setAttribute("stroke-linejoin",c.lineJoin),c.dashArray?a.setAttribute("stroke-dasharray",c.dashArray):a.removeAttribute("stroke-dasharray"),c.dashOffset?a.setAttribute("stroke-dashoffset",c.dashOffset):a.removeAttribute("stroke-dashoffset")):a.setAttribute("stroke","none"),c.fill?(a.setAttribute("fill",c.fillColor||c.color),a.setAttribute("fill-opacity",c.fillOpacity),a.setAttribute("fill-rule",c.fillRule||"evenodd")):a.setAttribute("fill","none"))},_updatePoly:function(s,a){this._setPath(s,dt(s._parts,a))},_updateCircle:function(s){var a=s._point,c=Math.max(Math.round(s._radius),1),f=Math.max(Math.round(s._radiusY),1)||c,x="a"+c+","+f+" 0 1,0 ",P=s._empty()?"M0 0":"M"+(a.x-c)+","+a.y+x+c*2+",0 "+x+-c*2+",0 ";this._setPath(s,P)},_setPath:function(s,a){s._path.setAttribute("d",a)},_bringToFront:function(s){bt(s._path)},_bringToBack:function(s){Vt(s._path)}});at.vml&&Xo.include(L0);function Sp(s){return at.svg||at.vml?new Xo(s):null}Pe.include({getRenderer:function(s){var a=s.options.renderer||this._getPaneRenderer(s.options.pane)||this.options.renderer||this._renderer;return a||(a=this._renderer=this._createRenderer()),this.hasLayer(a)||this.addLayer(a),a},_getPaneRenderer:function(s){if(s==="overlayPane"||s===void 0)return!1;var a=this._paneRenderers[s];return a===void 0&&(a=this._createRenderer({pane:s}),this._paneRenderers[s]=a),a},_createRenderer:function(s){return this.options.preferCanvas&&Mp(s)||Sp(s)}});var bp=Cr.extend({initialize:function(s,a){Cr.prototype.initialize.call(this,this._boundsToLatLngs(s),a)},setBounds:function(s){return this.setLatLngs(this._boundsToLatLngs(s))},_boundsToLatLngs:function(s){return s=St(s),[s.getSouthWest(),s.getNorthWest(),s.getNorthEast(),s.getSouthEast()]}});function I0(s,a){return new bp(s,a)}Xo.create=$l,Xo.pointsToPath=dt,qn.geometryToLayer=Hl,qn.coordsToLatLng=Zu,qn.coordsToLatLngs=Wl,qn.latLngToCoords=qu,qn.latLngsToCoords=Xl,qn.getFeature=Pr,qn.asFeature=Zl,Pe.mergeOptions({boxZoom:!0});var wp=yn.extend({initialize:function(s){this._map=s,this._container=s._container,this._pane=s._panes.overlayPane,this._resetStateTimeout=0,s.on("unload",this._destroy,this)},addHooks:function(){jt(this._container,"mousedown",this._onMouseDown,this)},removeHooks:function(){Be(this._container,"mousedown",this._onMouseDown,this)},moved:function(){return this._moved},_destroy:function(){W(this._pane),delete this._pane},_resetState:function(){this._resetStateTimeout=0,this._moved=!1},_clearDeferredResetState:function(){this._resetStateTimeout!==0&&(clearTimeout(this._resetStateTimeout),this._resetStateTimeout=0)},_onMouseDown:function(s){if(!s.shiftKey||s.which!==1&&s.button!==1)return!1;this._clearDeferredResetState(),this._resetState(),Wt(),ei(),this._startPoint=this._map.mouseEventToContainerPoint(s),jt(document,{contextmenu:Ks,mousemove:this._onMouseMove,mouseup:this._onMouseUp,keydown:this._onKeyDown},this)},_onMouseMove:function(s){this._moved||(this._moved=!0,this._box=q("div","leaflet-zoom-box",this._container),ft(this._container,"leaflet-crosshair"),this._map.fire("boxzoomstart")),this._point=this._map.mouseEventToContainerPoint(s);var a=new it(this._point,this._startPoint),c=a.getSize();le(this._box,a.min),this._box.style.width=c.x+"px",this._box.style.height=c.y+"px"},_finish:function(){this._moved&&(W(this._box),Ot(this._container,"leaflet-crosshair")),Ke(),vs(),Be(document,{contextmenu:Ks,mousemove:this._onMouseMove,mouseup:this._onMouseUp,keydown:this._onKeyDown},this)},_onMouseUp:function(s){if(!(s.which!==1&&s.button!==1)&&(this._finish(),!!this._moved)){this._clearDeferredResetState(),this._resetStateTimeout=setTimeout(r(this._resetState,this),0);var a=new xt(this._map.containerPointToLatLng(this._startPoint),this._map.containerPointToLatLng(this._point));this._map.fitBounds(a).fire("boxzoomend",{boxZoomBounds:a})}},_onKeyDown:function(s){s.keyCode===27&&(this._finish(),this._clearDeferredResetState(),this._resetState())}});Pe.addInitHook("addHandler","boxZoom",wp),Pe.mergeOptions({doubleClickZoom:!0});var Tp=yn.extend({addHooks:function(){this._map.on("dblclick",this._onDoubleClick,this)},removeHooks:function(){this._map.off("dblclick",this._onDoubleClick,this)},_onDoubleClick:function(s){var a=this._map,c=a.getZoom(),f=a.options.zoomDelta,x=s.originalEvent.shiftKey?c-f:c+f;a.options.doubleClickZoom==="center"?a.setZoom(x):a.setZoomAround(s.containerPoint,x)}});Pe.addInitHook("addHandler","doubleClickZoom",Tp),Pe.mergeOptions({dragging:!0,inertia:!0,inertiaDeceleration:3400,inertiaMaxSpeed:1/0,easeLinearity:.2,worldCopyJump:!1,maxBoundsViscosity:0});var Ep=yn.extend({addHooks:function(){if(!this._draggable){var s=this._map;this._draggable=new xs(s._mapPane,s._container),this._draggable.on({dragstart:this._onDragStart,drag:this._onDrag,dragend:this._onDragEnd},this),this._draggable.on("predrag",this._onPreDragLimit,this),s.options.worldCopyJump&&(this._draggable.on("predrag",this._onPreDragWrap,this),s.on("zoomend",this._onZoomEnd,this),s.whenReady(this._onZoomEnd,this))}ft(this._map._container,"leaflet-grab leaflet-touch-drag"),this._draggable.enable(),this._positions=[],this._times=[]},removeHooks:function(){Ot(this._map._container,"leaflet-grab"),Ot(this._map._container,"leaflet-touch-drag"),this._draggable.disable()},moved:function(){return this._draggable&&this._draggable._moved},moving:function(){return this._draggable&&this._draggable._moving},_onDragStart:function(){var s=this._map;if(s._stop(),this._map.options.maxBounds&&this._map.options.maxBoundsViscosity){var a=St(this._map.options.maxBounds);this._offsetLimit=ht(this._map.latLngToContainerPoint(a.getNorthWest()).multiplyBy(-1),this._map.latLngToContainerPoint(a.getSouthEast()).multiplyBy(-1).add(this._map.getSize())),this._viscosity=Math.min(1,Math.max(0,this._map.options.maxBoundsViscosity))}else this._offsetLimit=null;s.fire("movestart").fire("dragstart"),s.options.inertia&&(this._positions=[],this._times=[])},_onDrag:function(s){if(this._map.options.inertia){var a=this._lastTime=+new Date,c=this._lastPos=this._draggable._absPos||this._draggable._newPos;this._positions.push(c),this._times.push(a),this._prunePositions(a)}this._map.fire("move",s).fire("drag",s)},_prunePositions:function(s){for(;this._positions.length>1&&s-this._times[0]>50;)this._positions.shift(),this._times.shift()},_onZoomEnd:function(){var s=this._map.getSize().divideBy(2),a=this._map.latLngToLayerPoint([0,0]);this._initialWorldOffset=a.subtract(s).x,this._worldWidth=this._map.getPixelWorldBounds().getSize().x},_viscousLimit:function(s,a){return s-(s-a)*this._viscosity},_onPreDragLimit:function(){if(!(!this._viscosity||!this._offsetLimit)){var s=this._draggable._newPos.subtract(this._draggable._startPos),a=this._offsetLimit;s.x<a.min.x&&(s.x=this._viscousLimit(s.x,a.min.x)),s.y<a.min.y&&(s.y=this._viscousLimit(s.y,a.min.y)),s.x>a.max.x&&(s.x=this._viscousLimit(s.x,a.max.x)),s.y>a.max.y&&(s.y=this._viscousLimit(s.y,a.max.y)),this._draggable._newPos=this._draggable._startPos.add(s)}},_onPreDragWrap:function(){var s=this._worldWidth,a=Math.round(s/2),c=this._initialWorldOffset,f=this._draggable._newPos.x,x=(f-a+c)%s+a-c,P=(f+a+c)%s-a-c,B=Math.abs(x+c)<Math.abs(P+c)?x:P;this._draggable._absPos=this._draggable._newPos.clone(),this._draggable._newPos.x=B},_onDragEnd:function(s){var a=this._map,c=a.options,f=!c.inertia||s.noInertia||this._times.length<2;if(a.fire("dragend",s),f)a.fire("moveend");else{this._prunePositions(+new Date);var x=this._lastPos.subtract(this._positions[0]),P=(this._lastTime-this._times[0])/1e3,B=c.easeLinearity,Q=x.multiplyBy(B/P),st=Q.distanceTo([0,0]),vt=Math.min(c.inertiaMaxSpeed,st),Ht=Q.multiplyBy(vt/st),oe=vt/(c.inertiaDeceleration*B),ye=Ht.multiplyBy(-oe/2).round();!ye.x&&!ye.y?a.fire("moveend"):(ye=a._limitOffset(ye,a.options.maxBounds),F(function(){a.panBy(ye,{duration:oe,easeLinearity:B,noMoveStart:!0,animate:!0})}))}}});Pe.addInitHook("addHandler","dragging",Ep),Pe.mergeOptions({keyboard:!0,keyboardPanDelta:80});var Ap=yn.extend({keyCodes:{left:[37],right:[39],down:[40],up:[38],zoomIn:[187,107,61,171],zoomOut:[189,109,54,173]},initialize:function(s){this._map=s,this._setPanDelta(s.options.keyboardPanDelta),this._setZoomDelta(s.options.zoomDelta)},addHooks:function(){var s=this._map._container;s.tabIndex<=0&&(s.tabIndex="0"),jt(s,{focus:this._onFocus,blur:this._onBlur,mousedown:this._onMouseDown},this),this._map.on({focus:this._addHooks,blur:this._removeHooks},this)},removeHooks:function(){this._removeHooks(),Be(this._map._container,{focus:this._onFocus,blur:this._onBlur,mousedown:this._onMouseDown},this),this._map.off({focus:this._addHooks,blur:this._removeHooks},this)},_onMouseDown:function(){if(!this._focused){var s=document.body,a=document.documentElement,c=s.scrollTop||a.scrollTop,f=s.scrollLeft||a.scrollLeft;this._map._container.focus(),window.scrollTo(f,c)}},_onFocus:function(){this._focused=!0,this._map.fire("focus")},_onBlur:function(){this._focused=!1,this._map.fire("blur")},_setPanDelta:function(s){var a=this._panKeys={},c=this.keyCodes,f,x;for(f=0,x=c.left.length;f<x;f++)a[c.left[f]]=[-1*s,0];for(f=0,x=c.right.length;f<x;f++)a[c.right[f]]=[s,0];for(f=0,x=c.down.length;f<x;f++)a[c.down[f]]=[0,s];for(f=0,x=c.up.length;f<x;f++)a[c.up[f]]=[0,-1*s]},_setZoomDelta:function(s){var a=this._zoomKeys={},c=this.keyCodes,f,x;for(f=0,x=c.zoomIn.length;f<x;f++)a[c.zoomIn[f]]=s;for(f=0,x=c.zoomOut.length;f<x;f++)a[c.zoomOut[f]]=-s},_addHooks:function(){jt(document,"keydown",this._onKeyDown,this)},_removeHooks:function(){Be(document,"keydown",this._onKeyDown,this)},_onKeyDown:function(s){if(!(s.altKey||s.ctrlKey||s.metaKey)){var a=s.keyCode,c=this._map,f;if(a in this._panKeys){if(!c._panAnim||!c._panAnim._inProgress)if(f=this._panKeys[a],s.shiftKey&&(f=J(f).multiplyBy(3)),c.options.maxBounds&&(f=c._limitOffset(J(f),c.options.maxBounds)),c.options.worldCopyJump){var x=c.wrapLatLng(c.unproject(c.project(c.getCenter()).add(f)));c.panTo(x)}else c.panBy(f)}else if(a in this._zoomKeys)c.setZoom(c.getZoom()+(s.shiftKey?3:1)*this._zoomKeys[a]);else if(a===27&&c._popup&&c._popup.options.closeOnEscapeKey)c.closePopup();else return;Ks(s)}}});Pe.addInitHook("addHandler","keyboard",Ap),Pe.mergeOptions({scrollWheelZoom:!0,wheelDebounceTime:40,wheelPxPerZoomLevel:60});var Cp=yn.extend({addHooks:function(){jt(this._map._container,"wheel",this._onWheelScroll,this),this._delta=0},removeHooks:function(){Be(this._map._container,"wheel",this._onWheelScroll,this)},_onWheelScroll:function(s){var a=jf(s),c=this._map.options.wheelDebounceTime;this._delta+=a,this._lastMousePos=this._map.mouseEventToContainerPoint(s),this._startTime||(this._startTime=+new Date);var f=Math.max(c-(+new Date-this._startTime),0);clearTimeout(this._timer),this._timer=setTimeout(r(this._performZoom,this),f),Ks(s)},_performZoom:function(){var s=this._map,a=s.getZoom(),c=this._map.options.zoomSnap||0;s._stop();var f=this._delta/(this._map.options.wheelPxPerZoomLevel*4),x=4*Math.log(2/(1+Math.exp(-Math.abs(f))))/Math.LN2,P=c?Math.ceil(x/c)*c:x,B=s._limitZoom(a+(this._delta>0?P:-P))-a;this._delta=0,this._startTime=null,B&&(s.options.scrollWheelZoom==="center"?s.setZoom(a+B):s.setZoomAround(this._lastMousePos,a+B))}});Pe.addInitHook("addHandler","scrollWheelZoom",Cp);var N0=600;Pe.mergeOptions({tapHold:at.touchNative&&at.safari&&at.mobile,tapTolerance:15});var Pp=yn.extend({addHooks:function(){jt(this._map._container,"touchstart",this._onDown,this)},removeHooks:function(){Be(this._map._container,"touchstart",this._onDown,this)},_onDown:function(s){if(clearTimeout(this._holdTimeout),s.touches.length===1){var a=s.touches[0];this._startPos=this._newPos=new Y(a.clientX,a.clientY),this._holdTimeout=setTimeout(r(function(){this._cancel(),this._isTapValid()&&(jt(document,"touchend",gi),jt(document,"touchend touchcancel",this._cancelClickPrevent),this._simulateEvent("contextmenu",a))},this),N0),jt(document,"touchend touchcancel contextmenu",this._cancel,this),jt(document,"touchmove",this._onMove,this)}},_cancelClickPrevent:function s(){Be(document,"touchend",gi),Be(document,"touchend touchcancel",s)},_cancel:function(){clearTimeout(this._holdTimeout),Be(document,"touchend touchcancel contextmenu",this._cancel,this),Be(document,"touchmove",this._onMove,this)},_onMove:function(s){var a=s.touches[0];this._newPos=new Y(a.clientX,a.clientY)},_isTapValid:function(){return this._newPos.distanceTo(this._startPos)<=this._map.options.tapTolerance},_simulateEvent:function(s,a){var c=new MouseEvent(s,{bubbles:!0,cancelable:!0,view:window,screenX:a.screenX,screenY:a.screenY,clientX:a.clientX,clientY:a.clientY});c._simulated=!0,a.target.dispatchEvent(c)}});Pe.addInitHook("addHandler","tapHold",Pp),Pe.mergeOptions({touchZoom:at.touch,bounceAtZoomLimits:!0});var Rp=yn.extend({addHooks:function(){ft(this._map._container,"leaflet-touch-zoom"),jt(this._map._container,"touchstart",this._onTouchStart,this)},removeHooks:function(){Ot(this._map._container,"leaflet-touch-zoom"),Be(this._map._container,"touchstart",this._onTouchStart,this)},_onTouchStart:function(s){var a=this._map;if(!(!s.touches||s.touches.length!==2||a._animatingZoom||this._zooming)){var c=a.mouseEventToContainerPoint(s.touches[0]),f=a.mouseEventToContainerPoint(s.touches[1]);this._centerPoint=a.getSize()._divideBy(2),this._startLatLng=a.containerPointToLatLng(this._centerPoint),a.options.touchZoom!=="center"&&(this._pinchStartLatLng=a.containerPointToLatLng(c.add(f)._divideBy(2))),this._startDist=c.distanceTo(f),this._startZoom=a.getZoom(),this._moved=!1,this._zooming=!0,a._stop(),jt(document,"touchmove",this._onTouchMove,this),jt(document,"touchend touchcancel",this._onTouchEnd,this),gi(s)}},_onTouchMove:function(s){if(!(!s.touches||s.touches.length!==2||!this._zooming)){var a=this._map,c=a.mouseEventToContainerPoint(s.touches[0]),f=a.mouseEventToContainerPoint(s.touches[1]),x=c.distanceTo(f)/this._startDist;if(this._zoom=a.getScaleZoom(x,this._startZoom),!a.options.bounceAtZoomLimits&&(this._zoom<a.getMinZoom()&&x<1||this._zoom>a.getMaxZoom()&&x>1)&&(this._zoom=a._limitZoom(this._zoom)),a.options.touchZoom==="center"){if(this._center=this._startLatLng,x===1)return}else{var P=c._add(f)._divideBy(2)._subtract(this._centerPoint);if(x===1&&P.x===0&&P.y===0)return;this._center=a.unproject(a.project(this._pinchStartLatLng,this._zoom).subtract(P),this._zoom)}this._moved||(a._moveStart(!0,!1),this._moved=!0),U(this._animRequest);var B=r(a._move,a,this._center,this._zoom,{pinch:!0,round:!1},void 0);this._animRequest=F(B,this,!0),gi(s)}},_onTouchEnd:function(){if(!this._moved||!this._zooming){this._zooming=!1;return}this._zooming=!1,U(this._animRequest),Be(document,"touchmove",this._onTouchMove,this),Be(document,"touchend touchcancel",this._onTouchEnd,this),this._map.options.zoomAnimation?this._map._animateZoom(this._center,this._map._limitZoom(this._zoom),!0,this._map.options.zoomSnap):this._map._resetView(this._center,this._map._limitZoom(this._zoom))}});Pe.addInitHook("addHandler","touchZoom",Rp),Pe.BoxZoom=wp,Pe.DoubleClickZoom=Tp,Pe.Drag=Ep,Pe.Keyboard=Ap,Pe.ScrollWheelZoom=Cp,Pe.TapHold=Pp,Pe.TouchZoom=Rp,i.Bounds=it,i.Browser=at,i.CRS=wt,i.Canvas=yp,i.Circle=Xu,i.CircleMarker=Vl,i.Class=X,i.Control=cn,i.DivIcon=_p,i.DivOverlay=Mn,i.DomEvent=K_,i.DomUtil=je,i.Draggable=xs,i.Evented=et,i.FeatureGroup=Xn,i.GeoJSON=qn,i.GridLayer=Ho,i.Handler=yn,i.Icon=Ar,i.ImageOverlay=ql,i.LatLng=Bt,i.LatLngBounds=xt,i.Layer=hn,i.LayerGroup=Er,i.LineUtil=h0,i.Map=Pe,i.Marker=Gl,i.Mixin=s0,i.Path=ys,i.Point=Y,i.PolyUtil=r0,i.Polygon=Cr,i.Polyline=Zn,i.Popup=Yl,i.PosAnimation=Qf,i.Projection=u0,i.Rectangle=bp,i.Renderer=Yn,i.SVG=Xo,i.SVGOverlay=gp,i.TileLayer=Rr,i.Tooltip=Jl,i.Transformation=Yt,i.Util=H,i.VideoOverlay=mp,i.bind=r,i.bounds=ht,i.canvas=Mp,i.circle=x0,i.circleMarker=v0,i.control=ko,i.divIcon=C0,i.extend=e,i.featureGroup=m0,i.geoJSON=pp,i.geoJson=S0,i.gridLayer=P0,i.icon=g0,i.imageOverlay=b0,i.latLng=tt,i.latLngBounds=St,i.layerGroup=p0,i.map=j_,i.marker=_0,i.point=J,i.polygon=M0,i.polyline=y0,i.popup=E0,i.rectangle=I0,i.setOptions=_,i.stamp=l,i.svg=Sp,i.svgOverlay=T0,i.tileLayer=vp,i.tooltip=A0,i.transformation=Ne,i.version=t,i.videoOverlay=w0;var D0=window.L;i.noConflict=function(){return window.L=D0,this},window.L=i}))});var Mm=0,Ud=1,Sm=2;var hr=1,bm=2,fo=3,Is=0,_i=1,Zi=2,os=0,po=1,ur=2,Od=3,Fd=4,wm=5;var dr=100,Tm=101,Em=102,Am=103,Cm=104,Pm=200,Rm=201,Lm=202,Im=203,Bd=204,zd=205,Nm=206,Dm=207,Um=208,Om=209,Fm=210,Bm=211,zm=212,km=213,Gm=214,Lc=0,Ic=1,Nc=2,Kr=3,Dc=4,Uc=5,Oc=6,Fc=7,kd=0,Vm=1,Hm=2,Ln=0,Va=1,Ha=2,Wa=3,fr=4,Xa=5,Za=6,qa=7;var Gd=300,as=301,Ns=302,Ya=303,Ja=304,Bc=1e3,wn=1001,zc=1002,Ye=1003,uh=1004;var Vd=1005;var Ei=1006,Wm=1007;var pr=1008;var Ui=1009,Hd=1010,Wd=1011,mo=1012,dh=1013,_n=1014,qi=1015,ai=1016,fh=1017,ph=1018,mr=1020,Xd=35902,Zd=35899,qd=1021,Yd=1022,vn=1023,An=1026,In=1027,mh=1028,gh=1029,Ds=1030,_h=1031;var vh=1033,$a=33776,Ka=33777,ja=33778,Qa=33779,xh=35840,yh=35841,Mh=35842,Sh=35843,bh=36196,wh=37492,Th=37496,Eh=37488,Ah=37489,tl=37490,Ch=37491,Ph=37808,Rh=37809,Lh=37810,Ih=37811,Nh=37812,Dh=37813,Uh=37814,Oh=37815,Fh=37816,Bh=37817,zh=37818,kh=37819,Gh=37820,Vh=37821,Hh=36492,Wh=36494,Xh=36495,Zh=36283,qh=36284,el=36285,Yh=36286;var oa=2300,kc=2301,Pc=2302,Sd=2303,bd=2400,wd=2401,Td=2402;var Xm=3200;var Jh=0,Zm=1,ls="",oi="srgb",aa="srgb-linear",la="linear",Le="srgb";var Rc=7680;var qm=519,Ym=512,Jm=513,$m=514,Jd=515,Km=516,jm=517,$d=518,Kd=519,jd=35044;var Qd="300 es",Qi=2e3,jr=2001;function K0(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var j0={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(j0.Float16Array=Float16Array);function Q0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function ca(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Qm(){let i=ca("canvas");return i.style.display="block",i}var Up={},Qr=null;function ha(...i){let t="THREE."+i.shift();Qr?Qr("log",t,...i):console.log(t,...i)}function tg(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function re(...i){i=tg(i);let t="THREE."+i.shift();if(Qr)Qr("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function ee(...i){i=tg(i);let t="THREE."+i.shift();if(Qr)Qr("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Tn(...i){let t=i.join(" ");t in Up||(Up[t]=!0,re(...i))}function eg(i,t,e){return new Promise(function(n,r){function o(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(o,e);break;default:n()}}setTimeout(o,e)})}var ig={[Lc]:Lc,[Nc]:Oc,[Dc]:Dc,[Kr]:Uc,[Ic]:Ic,[Oc]:Nc,[Fc]:Fc,[Uc]:Kr},Cn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let r=n[t];if(r!==void 0){let o=r.indexOf(e);o!==-1&&r.splice(o,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let r=n.slice(0);for(let o=0,l=r.length;o<l;o++)r[o].call(this,t);t.target=null}}},xi=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Op=1234567,ia=Math.PI/180,to=180/Math.PI;function cs(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(xi[i&255]+xi[i>>8&255]+xi[i>>16&255]+xi[i>>24&255]+"-"+xi[t&255]+xi[t>>8&255]+"-"+xi[t>>16&15|64]+xi[t>>24&255]+"-"+xi[e&63|128]+xi[e>>8&255]+"-"+xi[e>>16&255]+xi[e>>24&255]+xi[n&255]+xi[n>>8&255]+xi[n>>16&255]+xi[n>>24&255]).toLowerCase()}function ve(i,t,e){return Math.max(t,Math.min(e,i))}function tf(i,t){return(i%t+t)%t}function tv(i,t,e,n,r){return n+(i-t)*(r-n)/(e-t)}function ev(i,t,e){return i!==t?(e-i)/(t-i):0}function na(i,t,e){return(1-e)*i+e*t}function iv(i,t,e,n){return na(i,t,1-Math.exp(-e*n))}function nv(i,t=1){return t-Math.abs(tf(i,t*2)-t)}function sv(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function rv(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function ov(i,t){return i+Math.floor(Math.random()*(t-i+1))}function av(i,t){return i+Math.random()*(t-i)}function lv(i){return i*(.5-Math.random())}function cv(i){i!==void 0&&(Op=i);let t=Op+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function hv(i){return i*ia}function uv(i){return i*to}function dv(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function fv(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function il(i){return Math.pow(2,Math.floor(Math.log2(i)))}function pv(i,t,e,n,r){let o=Math.cos,l=Math.sin,h=o(e/2),u=l(e/2),d=o((t+n)/2),p=l((t+n)/2),m=o((t-n)/2),g=l((t-n)/2),_=o((n-t)/2),S=l((n-t)/2);switch(r){case"XYX":i.set(h*p,u*m,u*g,h*d);break;case"YZY":i.set(u*g,h*p,u*m,h*d);break;case"ZXZ":i.set(u*m,u*g,h*p,h*d);break;case"XZX":i.set(h*p,u*S,u*_,h*d);break;case"YXY":i.set(u*_,h*p,u*S,h*d);break;case"ZYZ":i.set(u*S,u*_,h*p,h*d);break;default:re("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function $h(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function ef(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=$h(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function nf(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=$h(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Pi={DEG2RAD:ia,RAD2DEG:to,generateUUID:cs,clamp:ve,euclideanModulo:tf,mapLinear:tv,inverseLerp:ev,lerp:na,damp:iv,pingpong:nv,smoothstep:sv,smootherstep:rv,randInt:ov,randFloat:av,randFloatSpread:lv,seededRandom:cv,degToRad:hv,radToDeg:uv,isPowerOfTwo:dv,ceilPowerOfTwo:fv,floorPowerOfTwo:il,setQuaternionFromProperEuler:pv,normalize:nf,denormalize:ef},pt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6],this.y=r[1]*e+r[4]*n+r[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ve(this.x,t.x,e.x),this.y=ve(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ve(this.x,t,e),this.y=ve(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ve(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ve(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),r=Math.sin(e),o=this.x-t.x,l=this.y-t.y;return this.x=o*n-l*r+t.x,this.y=o*r+l*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},en=class{constructor(t=0,e=0,n=0,r=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=r}static slerpFlat(t,e,n,r,o,l,h){let u=n[r+0],d=n[r+1],p=n[r+2],m=n[r+3],g=o[l+0],_=o[l+1],S=o[l+2],b=o[l+3];if(m!==b||u!==g||d!==_||p!==S){let v=u*g+d*_+p*S+m*b;v<0&&(g=-g,_=-_,S=-S,b=-b,v=-v);let y=1-h;if(v<.9995){let E=Math.acos(v),I=Math.sin(E);y=Math.sin(y*E)/I,h=Math.sin(h*E)/I,u=u*y+g*h,d=d*y+_*h,p=p*y+S*h,m=m*y+b*h}else{u=u*y+g*h,d=d*y+_*h,p=p*y+S*h,m=m*y+b*h;let E=1/Math.sqrt(u*u+d*d+p*p+m*m);u*=E,d*=E,p*=E,m*=E}}t[e]=u,t[e+1]=d,t[e+2]=p,t[e+3]=m}static multiplyQuaternionsFlat(t,e,n,r,o,l){let h=n[r],u=n[r+1],d=n[r+2],p=n[r+3],m=o[l],g=o[l+1],_=o[l+2],S=o[l+3];return t[e]=h*S+p*m+u*_-d*g,t[e+1]=u*S+p*g+d*m-h*_,t[e+2]=d*S+p*_+h*g-u*m,t[e+3]=p*S-h*m-u*g-d*_,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,r){return this._x=t,this._y=e,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,r=t._y,o=t._z,l=t._order,h=Math.cos,u=Math.sin,d=h(n/2),p=h(r/2),m=h(o/2),g=u(n/2),_=u(r/2),S=u(o/2);switch(l){case"XYZ":this._x=g*p*m+d*_*S,this._y=d*_*m-g*p*S,this._z=d*p*S+g*_*m,this._w=d*p*m-g*_*S;break;case"YXZ":this._x=g*p*m+d*_*S,this._y=d*_*m-g*p*S,this._z=d*p*S-g*_*m,this._w=d*p*m+g*_*S;break;case"ZXY":this._x=g*p*m-d*_*S,this._y=d*_*m+g*p*S,this._z=d*p*S+g*_*m,this._w=d*p*m-g*_*S;break;case"ZYX":this._x=g*p*m-d*_*S,this._y=d*_*m+g*p*S,this._z=d*p*S-g*_*m,this._w=d*p*m+g*_*S;break;case"YZX":this._x=g*p*m+d*_*S,this._y=d*_*m+g*p*S,this._z=d*p*S-g*_*m,this._w=d*p*m-g*_*S;break;case"XZY":this._x=g*p*m-d*_*S,this._y=d*_*m-g*p*S,this._z=d*p*S+g*_*m,this._w=d*p*m+g*_*S;break;default:re("Quaternion: .setFromEuler() encountered an unknown order: "+l)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,r=Math.sin(n);return this._x=t.x*r,this._y=t.y*r,this._z=t.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],r=e[4],o=e[8],l=e[1],h=e[5],u=e[9],d=e[2],p=e[6],m=e[10],g=n+h+m;if(g>0){let _=.5/Math.sqrt(g+1);this._w=.25/_,this._x=(p-u)*_,this._y=(o-d)*_,this._z=(l-r)*_}else if(n>h&&n>m){let _=2*Math.sqrt(1+n-h-m);this._w=(p-u)/_,this._x=.25*_,this._y=(r+l)/_,this._z=(o+d)/_}else if(h>m){let _=2*Math.sqrt(1+h-n-m);this._w=(o-d)/_,this._x=(r+l)/_,this._y=.25*_,this._z=(u+p)/_}else{let _=2*Math.sqrt(1+m-n-h);this._w=(l-r)/_,this._x=(o+d)/_,this._y=(u+p)/_,this._z=.25*_}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ve(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let r=Math.min(1,e/n);return this.slerp(t,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,r=t._y,o=t._z,l=t._w,h=e._x,u=e._y,d=e._z,p=e._w;return this._x=n*p+l*h+r*d-o*u,this._y=r*p+l*u+o*h-n*d,this._z=o*p+l*d+n*u-r*h,this._w=l*p-n*h-r*u-o*d,this._onChangeCallback(),this}slerp(t,e){let n=t._x,r=t._y,o=t._z,l=t._w,h=this.dot(t);h<0&&(n=-n,r=-r,o=-o,l=-l,h=-h);let u=1-e;if(h<.9995){let d=Math.acos(h),p=Math.sin(d);u=Math.sin(u*d)/p,e=Math.sin(e*d)/p,this._x=this._x*u+n*e,this._y=this._y*u+r*e,this._z=this._z*u+o*e,this._w=this._w*u+l*e,this._onChangeCallback()}else this._x=this._x*u+n*e,this._y=this._y*u+r*e,this._z=this._z*u+o*e,this._w=this._w*u+l*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),o=Math.sqrt(n);return this.set(r*Math.sin(t),r*Math.cos(t),o*Math.sin(e),o*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},z=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Fp.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Fp.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,r=this.z,o=t.elements;return this.x=o[0]*e+o[3]*n+o[6]*r,this.y=o[1]*e+o[4]*n+o[7]*r,this.z=o[2]*e+o[5]*n+o[8]*r,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,r=this.z,o=t.elements,l=1/(o[3]*e+o[7]*n+o[11]*r+o[15]);return this.x=(o[0]*e+o[4]*n+o[8]*r+o[12])*l,this.y=(o[1]*e+o[5]*n+o[9]*r+o[13])*l,this.z=(o[2]*e+o[6]*n+o[10]*r+o[14])*l,this}applyQuaternion(t){let e=this.x,n=this.y,r=this.z,o=t.x,l=t.y,h=t.z,u=t.w,d=2*(l*r-h*n),p=2*(h*e-o*r),m=2*(o*n-l*e);return this.x=e+u*d+l*m-h*p,this.y=n+u*p+h*d-o*m,this.z=r+u*m+o*p-l*d,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,r=this.z,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*r,this.y=o[1]*e+o[5]*n+o[9]*r,this.z=o[2]*e+o[6]*n+o[10]*r,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ve(this.x,t.x,e.x),this.y=ve(this.y,t.y,e.y),this.z=ve(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ve(this.x,t,e),this.y=ve(this.y,t,e),this.z=ve(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ve(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,r=t.y,o=t.z,l=e.x,h=e.y,u=e.z;return this.x=r*u-o*h,this.y=o*l-n*u,this.z=n*h-r*l,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return $u.copy(this).projectOnVector(t),this.sub($u)}reflect(t){return this.sub($u.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ve(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,r=this.z-t.z;return e*e+n*n+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let r=Math.sin(e)*t;return this.x=r*Math.sin(n),this.y=Math.cos(e)*t,this.z=r*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),r=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=r,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},$u=new z,Fp=new en,ce=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,r,o,l,h,u,d){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,r,o,l,h,u,d)}set(t,e,n,r,o,l,h,u,d){let p=this.elements;return p[0]=t,p[1]=r,p[2]=h,p[3]=e,p[4]=o,p[5]=u,p[6]=n,p[7]=l,p[8]=d,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,r=e.elements,o=this.elements,l=n[0],h=n[3],u=n[6],d=n[1],p=n[4],m=n[7],g=n[2],_=n[5],S=n[8],b=r[0],v=r[3],y=r[6],E=r[1],I=r[4],w=r[7],N=r[2],R=r[5],M=r[8];return o[0]=l*b+h*E+u*N,o[3]=l*v+h*I+u*R,o[6]=l*y+h*w+u*M,o[1]=d*b+p*E+m*N,o[4]=d*v+p*I+m*R,o[7]=d*y+p*w+m*M,o[2]=g*b+_*E+S*N,o[5]=g*v+_*I+S*R,o[8]=g*y+_*w+S*M,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],r=t[2],o=t[3],l=t[4],h=t[5],u=t[6],d=t[7],p=t[8];return e*l*p-e*h*d-n*o*p+n*h*u+r*o*d-r*l*u}invert(){let t=this.elements,e=t[0],n=t[1],r=t[2],o=t[3],l=t[4],h=t[5],u=t[6],d=t[7],p=t[8],m=p*l-h*d,g=h*u-p*o,_=d*o-l*u,S=e*m+n*g+r*_;if(S===0)return this.set(0,0,0,0,0,0,0,0,0);let b=1/S;return t[0]=m*b,t[1]=(r*d-p*n)*b,t[2]=(h*n-r*l)*b,t[3]=g*b,t[4]=(p*e-r*u)*b,t[5]=(r*o-h*e)*b,t[6]=_*b,t[7]=(n*u-d*e)*b,t[8]=(l*e-n*o)*b,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,r,o,l,h){let u=Math.cos(o),d=Math.sin(o);return this.set(n*u,n*d,-n*(u*l+d*h)+l+t,-r*d,r*u,-r*(-d*l+u*h)+h+e,0,0,1),this}scale(t,e){return Tn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ku.makeScale(t,e)),this}rotate(t){return Tn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ku.makeRotation(-t)),this}translate(t,e){return Tn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ku.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let r=0;r<9;r++)if(e[r]!==n[r])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Ku=new ce,Bp=new ce().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),zp=new ce().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function mv(){let i={enabled:!0,workingColorSpace:aa,spaces:{},convert:function(r,o,l){return this.enabled===!1||o===l||!o||!l||(this.spaces[o].transfer===Le&&(r.r=ts(r.r),r.g=ts(r.g),r.b=ts(r.b)),this.spaces[o].primaries!==this.spaces[l].primaries&&(r.applyMatrix3(this.spaces[o].toXYZ),r.applyMatrix3(this.spaces[l].fromXYZ)),this.spaces[l].transfer===Le&&(r.r=$r(r.r),r.g=$r(r.g),r.b=$r(r.b))),r},workingToColorSpace:function(r,o){return this.convert(r,this.workingColorSpace,o)},colorSpaceToWorking:function(r,o){return this.convert(r,o,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===ls?la:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,o=this.workingColorSpace){return r.fromArray(this.spaces[o].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,o,l){return r.copy(this.spaces[l].fromXYZ).multiply(this.spaces[o].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[aa]:{primaries:t,whitePoint:n,transfer:la,toXYZ:Bp,fromXYZ:zp,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:oi},outputColorSpaceConfig:{drawingBufferColorSpace:oi}},[oi]:{primaries:t,whitePoint:n,transfer:Le,toXYZ:Bp,fromXYZ:zp,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:oi}}}),i}var Me=mv();function ts(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function $r(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ir,Gc=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Ir===void 0&&(Ir=ca("canvas")),Ir.width=t.width,Ir.height=t.height;let r=Ir.getContext("2d");t instanceof ImageData?r.putImageData(t,0,0):r.drawImage(t,0,0,t.width,t.height),n=Ir}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ca("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let r=n.getImageData(0,0,t.width,t.height),o=r.data;for(let l=0;l<o.length;l++)o[l]=ts(o[l]/255)*255;return n.putImageData(r,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ts(e[n]/255)*255):e[n]=ts(e[n]);return{data:e,width:t.width,height:t.height}}else return re("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},gv=0,eo=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:gv++}),this.uuid=cs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let o;if(Array.isArray(r)){o=[];for(let l=0,h=r.length;l<h;l++)r[l].isDataTexture?o.push(ju(r[l].image)):o.push(ju(r[l]))}else o=ju(r);n.url=o}return e||(t.images[this.uuid]=n),n}};function ju(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Gc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(re("Texture: Unable to serialize Texture."),{})}var _v=0,Qu=new z,Ai=class i extends Cn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=wn,r=wn,o=Ei,l=pr,h=vn,u=Ui,d=i.DEFAULT_ANISOTROPY,p=ls){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:_v++}),this.uuid=cs(),this.name="",this.source=new eo(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=o,this.minFilter=l,this.anisotropy=d,this.format=h,this.internalFormat=null,this.type=u,this.offset=new pt(0,0),this.repeat=new pt(1,1),this.center=new pt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ce,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=p,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Qu).x}get height(){return this.source.getSize(Qu).y}get depth(){return this.source.getSize(Qu).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){re(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let r=this[e];if(r===void 0){re(`Texture.setValues(): property '${e}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Gd)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Bc:t.x=t.x-Math.floor(t.x);break;case wn:t.x=t.x<0?0:1;break;case zc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Bc:t.y=t.y-Math.floor(t.y);break;case wn:t.y=t.y<0?0:1;break;case zc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Ai.DEFAULT_IMAGE=null;Ai.DEFAULT_MAPPING=Gd;Ai.DEFAULT_ANISOTROPY=1;var ze=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,r=1){this.x=t,this.y=e,this.z=n,this.w=r}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,r){return this.x=t,this.y=e,this.z=n,this.w=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,r=this.z,o=this.w,l=t.elements;return this.x=l[0]*e+l[4]*n+l[8]*r+l[12]*o,this.y=l[1]*e+l[5]*n+l[9]*r+l[13]*o,this.z=l[2]*e+l[6]*n+l[10]*r+l[14]*o,this.w=l[3]*e+l[7]*n+l[11]*r+l[15]*o,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=ve(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,r,o,u=t.elements,d=u[0],p=u[4],m=u[8],g=u[1],_=u[5],S=u[9],b=u[2],v=u[6],y=u[10];if(Math.abs(p-g)<.01&&Math.abs(m-b)<.01&&Math.abs(S-v)<.01){if(Math.abs(p+g)<.1&&Math.abs(m+b)<.1&&Math.abs(S+v)<.1&&Math.abs(d+_+y-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let I=(d+1)/2,w=(_+1)/2,N=(y+1)/2,R=(p+g)/4,M=(m+b)/4,C=(S+v)/4;return I>w&&I>N?I<.01?(n=0,r=.707106781,o=.707106781):(n=Math.sqrt(I),r=R/n,o=M/n):w>N?w<.01?(n=.707106781,r=0,o=.707106781):(r=Math.sqrt(w),n=R/r,o=C/r):N<.01?(n=.707106781,r=.707106781,o=0):(o=Math.sqrt(N),n=M/o,r=C/o),this.set(n,r,o,e),this}let E=Math.sqrt((v-S)*(v-S)+(m-b)*(m-b)+(g-p)*(g-p));return Math.abs(E)<.001&&(E=1),this.x=(v-S)/E,this.y=(m-b)/E,this.z=(g-p)/E,this.w=Math.acos((d+_+y-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ve(this.x,t.x,e.x),this.y=ve(this.y,t.y,e.y),this.z=ve(this.z,t.z,e.z),this.w=ve(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ve(this.x,t,e),this.y=ve(this.y,t,e),this.z=ve(this.z,t,e),this.w=ve(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ve(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Vc=class extends Cn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ei,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new ze(0,0,t,e),this.scissorTest=!1,this.viewport=new ze(0,0,t,e),this.textures=[];let r=n.count;for(let o=0;o<r;o++)this.textures[o]=new Ai({width:t,height:e,depth:n.depth}),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Ei,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let o=0,l=this.textures.length;o<l;o++){let h=this.textures[o],u=h.images?h.images[0]:h.image;u.width=t,u.height=e,u.depth=n,h.isData3DTexture!==!0&&(h.isArrayTexture=u.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=t,r.image.height=e,r.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let r=Object.assign({},t.textures[e].image);this.textures[e].source=new eo(r)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Qe=class extends Vc{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},ua=class extends Ai{constructor(t=null,e=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:r},this.magFilter=Ye,this.minFilter=Ye,this.wrapR=wn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Hc=class extends Ai{constructor(t=null,e=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:r},this.magFilter=Ye,this.minFilter=Ye,this.wrapR=wn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Ie=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,r,o,l,h,u,d,p,m,g,_,S,b,v){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,r,o,l,h,u,d,p,m,g,_,S,b,v)}set(t,e,n,r,o,l,h,u,d,p,m,g,_,S,b,v){let y=this.elements;return y[0]=t,y[4]=e,y[8]=n,y[12]=r,y[1]=o,y[5]=l,y[9]=h,y[13]=u,y[2]=d,y[6]=p,y[10]=m,y[14]=g,y[3]=_,y[7]=S,y[11]=b,y[15]=v,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,r=1/Nr.setFromMatrixColumn(t,0).length(),o=1/Nr.setFromMatrixColumn(t,1).length(),l=1/Nr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*r,e[1]=n[1]*r,e[2]=n[2]*r,e[3]=0,e[4]=n[4]*o,e[5]=n[5]*o,e[6]=n[6]*o,e[7]=0,e[8]=n[8]*l,e[9]=n[9]*l,e[10]=n[10]*l,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,r=t.y,o=t.z,l=Math.cos(n),h=Math.sin(n),u=Math.cos(r),d=Math.sin(r),p=Math.cos(o),m=Math.sin(o);if(t.order==="XYZ"){let g=l*p,_=l*m,S=h*p,b=h*m;e[0]=u*p,e[4]=-u*m,e[8]=d,e[1]=_+S*d,e[5]=g-b*d,e[9]=-h*u,e[2]=b-g*d,e[6]=S+_*d,e[10]=l*u}else if(t.order==="YXZ"){let g=u*p,_=u*m,S=d*p,b=d*m;e[0]=g+b*h,e[4]=S*h-_,e[8]=l*d,e[1]=l*m,e[5]=l*p,e[9]=-h,e[2]=_*h-S,e[6]=b+g*h,e[10]=l*u}else if(t.order==="ZXY"){let g=u*p,_=u*m,S=d*p,b=d*m;e[0]=g-b*h,e[4]=-l*m,e[8]=S+_*h,e[1]=_+S*h,e[5]=l*p,e[9]=b-g*h,e[2]=-l*d,e[6]=h,e[10]=l*u}else if(t.order==="ZYX"){let g=l*p,_=l*m,S=h*p,b=h*m;e[0]=u*p,e[4]=S*d-_,e[8]=g*d+b,e[1]=u*m,e[5]=b*d+g,e[9]=_*d-S,e[2]=-d,e[6]=h*u,e[10]=l*u}else if(t.order==="YZX"){let g=l*u,_=l*d,S=h*u,b=h*d;e[0]=u*p,e[4]=b-g*m,e[8]=S*m+_,e[1]=m,e[5]=l*p,e[9]=-h*p,e[2]=-d*p,e[6]=_*m+S,e[10]=g-b*m}else if(t.order==="XZY"){let g=l*u,_=l*d,S=h*u,b=h*d;e[0]=u*p,e[4]=-m,e[8]=d*p,e[1]=g*m+b,e[5]=l*p,e[9]=_*m-S,e[2]=S*m-_,e[6]=h*p,e[10]=b*m+g}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(vv,t,xv)}lookAt(t,e,n){let r=this.elements;return ki.subVectors(t,e),ki.lengthSq()===0&&(ki.z=1),ki.normalize(),Ms.crossVectors(n,ki),Ms.lengthSq()===0&&(Math.abs(n.z)===1?ki.x+=1e-4:ki.z+=1e-4,ki.normalize(),Ms.crossVectors(n,ki)),Ms.normalize(),jl.crossVectors(ki,Ms),r[0]=Ms.x,r[4]=jl.x,r[8]=ki.x,r[1]=Ms.y,r[5]=jl.y,r[9]=ki.y,r[2]=Ms.z,r[6]=jl.z,r[10]=ki.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,r=e.elements,o=this.elements,l=n[0],h=n[4],u=n[8],d=n[12],p=n[1],m=n[5],g=n[9],_=n[13],S=n[2],b=n[6],v=n[10],y=n[14],E=n[3],I=n[7],w=n[11],N=n[15],R=r[0],M=r[4],C=r[8],F=r[12],U=r[1],H=r[5],X=r[9],V=r[13],Z=r[2],et=r[6],Y=r[10],K=r[14],J=r[3],it=r[7],ht=r[11],xt=r[15];return o[0]=l*R+h*U+u*Z+d*J,o[4]=l*M+h*H+u*et+d*it,o[8]=l*C+h*X+u*Y+d*ht,o[12]=l*F+h*V+u*K+d*xt,o[1]=p*R+m*U+g*Z+_*J,o[5]=p*M+m*H+g*et+_*it,o[9]=p*C+m*X+g*Y+_*ht,o[13]=p*F+m*V+g*K+_*xt,o[2]=S*R+b*U+v*Z+y*J,o[6]=S*M+b*H+v*et+y*it,o[10]=S*C+b*X+v*Y+y*ht,o[14]=S*F+b*V+v*K+y*xt,o[3]=E*R+I*U+w*Z+N*J,o[7]=E*M+I*H+w*et+N*it,o[11]=E*C+I*X+w*Y+N*ht,o[15]=E*F+I*V+w*K+N*xt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],r=t[8],o=t[12],l=t[1],h=t[5],u=t[9],d=t[13],p=t[2],m=t[6],g=t[10],_=t[14],S=t[3],b=t[7],v=t[11],y=t[15],E=u*_-d*g,I=h*_-d*m,w=h*g-u*m,N=l*_-d*p,R=l*g-u*p,M=l*m-h*p;return e*(b*E-v*I+y*w)-n*(S*E-v*N+y*R)+r*(S*I-b*N+y*M)-o*(S*w-b*R+v*M)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],r=t[8],o=t[1],l=t[5],h=t[9],u=t[2],d=t[6],p=t[10];return e*(l*p-h*d)-n*(o*p-h*u)+r*(o*d-l*u)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let r=this.elements;return t.isVector3?(r[12]=t.x,r[13]=t.y,r[14]=t.z):(r[12]=t,r[13]=e,r[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],r=t[2],o=t[3],l=t[4],h=t[5],u=t[6],d=t[7],p=t[8],m=t[9],g=t[10],_=t[11],S=t[12],b=t[13],v=t[14],y=t[15],E=e*h-n*l,I=e*u-r*l,w=e*d-o*l,N=n*u-r*h,R=n*d-o*h,M=r*d-o*u,C=p*b-m*S,F=p*v-g*S,U=p*y-_*S,H=m*v-g*b,X=m*y-_*b,V=g*y-_*v,Z=E*V-I*X+w*H+N*U-R*F+M*C;if(Z===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let et=1/Z;return t[0]=(h*V-u*X+d*H)*et,t[1]=(r*X-n*V-o*H)*et,t[2]=(b*M-v*R+y*N)*et,t[3]=(g*R-m*M-_*N)*et,t[4]=(u*U-l*V-d*F)*et,t[5]=(e*V-r*U+o*F)*et,t[6]=(v*w-S*M-y*I)*et,t[7]=(p*M-g*w+_*I)*et,t[8]=(l*X-h*U+d*C)*et,t[9]=(n*U-e*X-o*C)*et,t[10]=(S*R-b*w+y*E)*et,t[11]=(m*w-p*R-_*E)*et,t[12]=(h*F-l*H-u*C)*et,t[13]=(e*H-n*F+r*C)*et,t[14]=(b*I-S*N-v*E)*et,t[15]=(p*N-m*I+g*E)*et,this}scale(t){let e=this.elements,n=t.x,r=t.y,o=t.z;return e[0]*=n,e[4]*=r,e[8]*=o,e[1]*=n,e[5]*=r,e[9]*=o,e[2]*=n,e[6]*=r,e[10]*=o,e[3]*=n,e[7]*=r,e[11]*=o,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],r=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,r))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),r=Math.sin(e),o=1-n,l=t.x,h=t.y,u=t.z,d=o*l,p=o*h;return this.set(d*l+n,d*h-r*u,d*u+r*h,0,d*h+r*u,p*h+n,p*u-r*l,0,d*u-r*h,p*u+r*l,o*u*u+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,r,o,l){return this.set(1,n,o,0,t,1,l,0,e,r,1,0,0,0,0,1),this}compose(t,e,n){let r=this.elements,o=e._x,l=e._y,h=e._z,u=e._w,d=o+o,p=l+l,m=h+h,g=o*d,_=o*p,S=o*m,b=l*p,v=l*m,y=h*m,E=u*d,I=u*p,w=u*m,N=n.x,R=n.y,M=n.z;return r[0]=(1-(b+y))*N,r[1]=(_+w)*N,r[2]=(S-I)*N,r[3]=0,r[4]=(_-w)*R,r[5]=(1-(g+y))*R,r[6]=(v+E)*R,r[7]=0,r[8]=(S+I)*M,r[9]=(v-E)*M,r[10]=(1-(g+b))*M,r[11]=0,r[12]=t.x,r[13]=t.y,r[14]=t.z,r[15]=1,this}decompose(t,e,n){let r=this.elements;t.x=r[12],t.y=r[13],t.z=r[14];let o=this.determinantAffine();if(o===0)return n.set(1,1,1),e.identity(),this;let l=Nr.set(r[0],r[1],r[2]).length(),h=Nr.set(r[4],r[5],r[6]).length(),u=Nr.set(r[8],r[9],r[10]).length();o<0&&(l=-l),un.copy(this);let d=1/l,p=1/h,m=1/u;return un.elements[0]*=d,un.elements[1]*=d,un.elements[2]*=d,un.elements[4]*=p,un.elements[5]*=p,un.elements[6]*=p,un.elements[8]*=m,un.elements[9]*=m,un.elements[10]*=m,e.setFromRotationMatrix(un),n.x=l,n.y=h,n.z=u,this}makePerspective(t,e,n,r,o,l,h=Qi,u=!1){let d=this.elements,p=2*o/(e-t),m=2*o/(n-r),g=(e+t)/(e-t),_=(n+r)/(n-r),S,b;if(u)S=o/(l-o),b=l*o/(l-o);else if(h===Qi)S=-(l+o)/(l-o),b=-2*l*o/(l-o);else if(h===jr)S=-l/(l-o),b=-l*o/(l-o);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+h);return d[0]=p,d[4]=0,d[8]=g,d[12]=0,d[1]=0,d[5]=m,d[9]=_,d[13]=0,d[2]=0,d[6]=0,d[10]=S,d[14]=b,d[3]=0,d[7]=0,d[11]=-1,d[15]=0,this}makeOrthographic(t,e,n,r,o,l,h=Qi,u=!1){let d=this.elements,p=2/(e-t),m=2/(n-r),g=-(e+t)/(e-t),_=-(n+r)/(n-r),S,b;if(u)S=1/(l-o),b=l/(l-o);else if(h===Qi)S=-2/(l-o),b=-(l+o)/(l-o);else if(h===jr)S=-1/(l-o),b=-o/(l-o);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+h);return d[0]=p,d[4]=0,d[8]=0,d[12]=g,d[1]=0,d[5]=m,d[9]=0,d[13]=_,d[2]=0,d[6]=0,d[10]=S,d[14]=b,d[3]=0,d[7]=0,d[11]=0,d[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let r=0;r<16;r++)if(e[r]!==n[r])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Nr=new z,un=new Ie,vv=new z(0,0,0),xv=new z(1,1,1),Ms=new z,jl=new z,ki=new z,kp=new Ie,Gp=new en,mn=class i{constructor(t=0,e=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=r}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,r=this._order){return this._x=t,this._y=e,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let r=t.elements,o=r[0],l=r[4],h=r[8],u=r[1],d=r[5],p=r[9],m=r[2],g=r[6],_=r[10];switch(e){case"XYZ":this._y=Math.asin(ve(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-p,_),this._z=Math.atan2(-l,o)):(this._x=Math.atan2(g,d),this._z=0);break;case"YXZ":this._x=Math.asin(-ve(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(h,_),this._z=Math.atan2(u,d)):(this._y=Math.atan2(-m,o),this._z=0);break;case"ZXY":this._x=Math.asin(ve(g,-1,1)),Math.abs(g)<.9999999?(this._y=Math.atan2(-m,_),this._z=Math.atan2(-l,d)):(this._y=0,this._z=Math.atan2(u,o));break;case"ZYX":this._y=Math.asin(-ve(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(g,_),this._z=Math.atan2(u,o)):(this._x=0,this._z=Math.atan2(-l,d));break;case"YZX":this._z=Math.asin(ve(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(-p,d),this._y=Math.atan2(-m,o)):(this._x=0,this._y=Math.atan2(h,_));break;case"XZY":this._z=Math.asin(-ve(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(g,d),this._y=Math.atan2(h,o)):(this._x=Math.atan2(-p,_),this._y=0);break;default:re("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return kp.makeRotationFromQuaternion(t),this.setFromRotationMatrix(kp,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Gp.setFromEuler(this),this.setFromQuaternion(Gp,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};mn.DEFAULT_ORDER="XYZ";var io=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},yv=0,Vp=new z,Dr=new en,Jn=new Ie,Ql=new z,Zo=new z,Mv=new z,Sv=new en,Hp=new z(1,0,0),Wp=new z(0,1,0),Xp=new z(0,0,1),Zp={type:"added"},bv={type:"removed"},Ur={type:"childadded",child:null},td={type:"childremoved",child:null},ed=!0,id=!0,Ci=class i extends Cn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:yv++}),this.uuid=cs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new z,e=new mn,n=new en,r=new z(1,1,1);function o(){n.setFromEuler(e,!1)}function l(){e.setFromQuaternion(n,void 0,!1)}e._onChange(o),n._onChange(l),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Ie},normalMatrix:{value:new ce}}),this.matrix=new Ie,this.matrixWorld=new Ie,this.matrixAutoUpdate=ed,this.matrixWorldAutoUpdate=id,this.matrixWorldNeedsUpdate=!1,this.layers=new io,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Dr.setFromAxisAngle(t,e),this.quaternion.multiply(Dr),this}rotateOnWorldAxis(t,e){return Dr.setFromAxisAngle(t,e),this.quaternion.premultiply(Dr),this}rotateX(t){return this.rotateOnAxis(Hp,t)}rotateY(t){return this.rotateOnAxis(Wp,t)}rotateZ(t){return this.rotateOnAxis(Xp,t)}translateOnAxis(t,e){return Vp.copy(t).applyQuaternion(this.quaternion),this.position.add(Vp.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Hp,t)}translateY(t){return this.translateOnAxis(Wp,t)}translateZ(t){return this.translateOnAxis(Xp,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Jn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ql.copy(t):Ql.set(t,e,n);let r=this.parent;this.updateWorldMatrix(!0,!1),Zo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Jn.lookAt(Zo,Ql,this.up):Jn.lookAt(Ql,Zo,this.up),this.quaternion.setFromRotationMatrix(Jn),r&&(Jn.extractRotation(r.matrixWorld),Dr.setFromRotationMatrix(Jn),this.quaternion.premultiply(Dr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(ee("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Zp),Ur.child=t,this.dispatchEvent(Ur),Ur.child=null):ee("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(bv),td.child=t,this.dispatchEvent(td),td.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Jn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Jn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Jn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Zp),Ur.child=t,this.dispatchEvent(Ur),Ur.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,r=this.children.length;n<r;n++){let l=this.children[n].getObjectByProperty(t,e);if(l!==void 0)return l}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let r=this.children;for(let o=0,l=r.length;o<l;o++)r[o].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Zo,t,Mv),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Zo,Sv,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,r=t.z,o=this.matrix.elements;o[12]+=e-o[0]*e-o[4]*n-o[8]*r,o[13]+=n-o[1]*e-o[5]*n-o[9]*r,o[14]+=r-o[2]*e-o[6]*n-o[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let r=this.parent;if(t===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let o=this.children;for(let l=0,h=o.length;l<h;l++)o[l].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type="InstancedMesh",r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(h=>({...h,boundingBox:h.boundingBox?h.boundingBox.toJSON():void 0,boundingSphere:h.boundingSphere?h.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(h=>({...h})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(t),r.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function o(h,u){return h[u.uuid]===void 0&&(h[u.uuid]=u.toJSON(t)),u.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=o(t.geometries,this.geometry);let h=this.geometry.parameters;if(h!==void 0&&h.shapes!==void 0){let u=h.shapes;if(Array.isArray(u))for(let d=0,p=u.length;d<p;d++){let m=u[d];o(t.shapes,m)}else o(t.shapes,u)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(t.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let h=[];for(let u=0,d=this.material.length;u<d;u++)h.push(o(t.materials,this.material[u]));r.material=h}else r.material=o(t.materials,this.material);if(this.children.length>0){r.children=[];for(let h=0;h<this.children.length;h++)r.children.push(this.children[h].toJSON(t).object)}if(this.animations.length>0){r.animations=[];for(let h=0;h<this.animations.length;h++){let u=this.animations[h];r.animations.push(o(t.animations,u))}}if(e){let h=l(t.geometries),u=l(t.materials),d=l(t.textures),p=l(t.images),m=l(t.shapes),g=l(t.skeletons),_=l(t.animations),S=l(t.nodes);h.length>0&&(n.geometries=h),u.length>0&&(n.materials=u),d.length>0&&(n.textures=d),p.length>0&&(n.images=p),m.length>0&&(n.shapes=m),g.length>0&&(n.skeletons=g),_.length>0&&(n.animations=_),S.length>0&&(n.nodes=S)}return n.object=r,n;function l(h){let u=[];for(let d in h){let p=h[d];delete p.metadata,u.push(p)}return u}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let r=t.children[n];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Tn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),ed}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Tn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),ed=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Tn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),id}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Tn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),id=t}};Ci.DEFAULT_UP=new z(0,1,0);var Se=class extends Ci{constructor(){super(),this.isGroup=!0,this.type="Group"}},wv={type:"move"},no=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Se,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Se,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Se,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let r=null,o=null,l=null,h=this._targetRay,u=this._grip,d=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(d&&t.hand){l=!0;for(let b of t.hand.values()){let v=e.getJointPose(b,n),y=this._getHandJoint(d,b);v!==null&&(y.matrix.fromArray(v.transform.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale),y.matrixWorldNeedsUpdate=!0,y.jointRadius=v.radius),y.visible=v!==null}let p=d.joints["index-finger-tip"],m=d.joints["thumb-tip"],g=p.position.distanceTo(m.position),_=.02,S=.005;d.inputState.pinching&&g>_+S?(d.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!d.inputState.pinching&&g<=_-S&&(d.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else u!==null&&t.gripSpace&&(o=e.getPose(t.gripSpace,n),o!==null&&(u.matrix.fromArray(o.transform.matrix),u.matrix.decompose(u.position,u.quaternion,u.scale),u.matrixWorldNeedsUpdate=!0,o.linearVelocity?(u.hasLinearVelocity=!0,u.linearVelocity.copy(o.linearVelocity)):u.hasLinearVelocity=!1,o.angularVelocity?(u.hasAngularVelocity=!0,u.angularVelocity.copy(o.angularVelocity)):u.hasAngularVelocity=!1,u.eventsEnabled&&u.dispatchEvent({type:"gripUpdated",data:t,target:this})));h!==null&&(r=e.getPose(t.targetRaySpace,n),r===null&&o!==null&&(r=o),r!==null&&(h.matrix.fromArray(r.transform.matrix),h.matrix.decompose(h.position,h.quaternion,h.scale),h.matrixWorldNeedsUpdate=!0,r.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(r.linearVelocity)):h.hasLinearVelocity=!1,r.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(r.angularVelocity)):h.hasAngularVelocity=!1,this.dispatchEvent(wv)))}return h!==null&&(h.visible=r!==null),u!==null&&(u.visible=o!==null),d!==null&&(d.visible=l!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Se;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},ng={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},dn={h:0,s:0,l:0},Qs={h:0,s:0,l:0};function nd(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var ne=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let r=t;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=oi){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Me.colorSpaceToWorking(this,e),this}setRGB(t,e,n,r=Me.workingColorSpace){return this.r=t,this.g=e,this.b=n,Me.colorSpaceToWorking(this,r),this}setHSL(t,e,n,r=Me.workingColorSpace){if(t=tf(t,1),e=ve(e,0,1),n=ve(n,0,1),e===0)this.r=this.g=this.b=n;else{let o=n<=.5?n*(1+e):n+e-n*e,l=2*n-o;this.r=nd(l,o,t+1/3),this.g=nd(l,o,t),this.b=nd(l,o,t-1/3)}return Me.colorSpaceToWorking(this,r),this}setStyle(t,e=oi){function n(o){o!==void 0&&parseFloat(o)<1&&re("Color: Alpha component of "+t+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(t)){let o,l=r[1],h=r[2];switch(l){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(h))return n(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,e);if(o=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(h))return n(o[4]),this.setRGB(Math.min(100,parseFloat(o[1]))/100,Math.min(100,parseFloat(o[2]))/100,Math.min(100,parseFloat(o[3]))/100,e);break;case"hsl":case"hsla":if(o=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(h))return n(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,e);break;default:re("Color: Unknown color model "+t)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(t)){let o=r[1],l=o.length;if(l===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,e);if(l===6)return this.setHex(parseInt(o,16),e);re("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=oi){let n=ng[t.toLowerCase()];return n!==void 0?this.setHex(n,e):re("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ts(t.r),this.g=ts(t.g),this.b=ts(t.b),this}copyLinearToSRGB(t){return this.r=$r(t.r),this.g=$r(t.g),this.b=$r(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=oi){return Me.workingToColorSpace(yi.copy(this),t),Math.round(ve(yi.r*255,0,255))*65536+Math.round(ve(yi.g*255,0,255))*256+Math.round(ve(yi.b*255,0,255))}getHexString(t=oi){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Me.workingColorSpace){Me.workingToColorSpace(yi.copy(this),e);let n=yi.r,r=yi.g,o=yi.b,l=Math.max(n,r,o),h=Math.min(n,r,o),u,d,p=(h+l)/2;if(h===l)u=0,d=0;else{let m=l-h;switch(d=p<=.5?m/(l+h):m/(2-l-h),l){case n:u=(r-o)/m+(r<o?6:0);break;case r:u=(o-n)/m+2;break;case o:u=(n-r)/m+4;break}u/=6}return t.h=u,t.s=d,t.l=p,t}getRGB(t,e=Me.workingColorSpace){return Me.workingToColorSpace(yi.copy(this),e),t.r=yi.r,t.g=yi.g,t.b=yi.b,t}getStyle(t=oi){Me.workingToColorSpace(yi.copy(this),t);let e=yi.r,n=yi.g,r=yi.b;return t!==oi?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(t,e,n){return this.getHSL(dn),this.setHSL(dn.h+t,dn.s+e,dn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(dn),t.getHSL(Qs),dn.s===0&&(dn.h=Qs.h),Qs.s===0&&(Qs.h=dn.h);let n=na(dn.h,Qs.h,e),r=na(dn.s,Qs.s,e),o=na(dn.l,Qs.l,e);return this.setHSL(n,r,o),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,r=this.b,o=t.elements;return this.r=o[0]*e+o[3]*n+o[6]*r,this.g=o[1]*e+o[4]*n+o[7]*r,this.b=o[2]*e+o[5]*n+o[8]*r,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},yi=new ne;ne.NAMES=ng;var da=class extends Ci{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new mn,this.environmentIntensity=1,this.environmentRotation=new mn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},fn=new z,$n=new z,sd=new z,Kn=new z,Or=new z,Fr=new z,qp=new z,rd=new z,od=new z,ad=new z,ld=new ze,cd=new ze,hd=new ze,so=class i{constructor(t=new z,e=new z,n=new z){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,r){r.subVectors(n,e),fn.subVectors(t,e),r.cross(fn);let o=r.lengthSq();return o>0?r.multiplyScalar(1/Math.sqrt(o)):r.set(0,0,0)}static getBarycoord(t,e,n,r,o){fn.subVectors(r,e),$n.subVectors(n,e),sd.subVectors(t,e);let l=fn.dot(fn),h=fn.dot($n),u=fn.dot(sd),d=$n.dot($n),p=$n.dot(sd),m=l*d-h*h;if(m===0)return o.set(0,0,0),null;let g=1/m,_=(d*u-h*p)*g,S=(l*p-h*u)*g;return o.set(1-_-S,S,_)}static containsPoint(t,e,n,r){return this.getBarycoord(t,e,n,r,Kn)===null?!1:Kn.x>=0&&Kn.y>=0&&Kn.x+Kn.y<=1}static getInterpolation(t,e,n,r,o,l,h,u){return this.getBarycoord(t,e,n,r,Kn)===null?(u.x=0,u.y=0,"z"in u&&(u.z=0),"w"in u&&(u.w=0),null):(u.setScalar(0),u.addScaledVector(o,Kn.x),u.addScaledVector(l,Kn.y),u.addScaledVector(h,Kn.z),u)}static getInterpolatedAttribute(t,e,n,r,o,l){return ld.setScalar(0),cd.setScalar(0),hd.setScalar(0),ld.fromBufferAttribute(t,e),cd.fromBufferAttribute(t,n),hd.fromBufferAttribute(t,r),l.setScalar(0),l.addScaledVector(ld,o.x),l.addScaledVector(cd,o.y),l.addScaledVector(hd,o.z),l}static isFrontFacing(t,e,n,r){return fn.subVectors(n,e),$n.subVectors(t,e),fn.cross($n).dot(r)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,r){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[r]),this}setFromAttributeAndIndices(t,e,n,r){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,r),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return fn.subVectors(this.c,this.b),$n.subVectors(this.a,this.b),fn.cross($n).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,r,o){return i.getInterpolation(t,this.a,this.b,this.c,e,n,r,o)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,r=this.b,o=this.c,l,h;Or.subVectors(r,n),Fr.subVectors(o,n),rd.subVectors(t,n);let u=Or.dot(rd),d=Fr.dot(rd);if(u<=0&&d<=0)return e.copy(n);od.subVectors(t,r);let p=Or.dot(od),m=Fr.dot(od);if(p>=0&&m<=p)return e.copy(r);let g=u*m-p*d;if(g<=0&&u>=0&&p<=0&&u-p>0)return l=u/(u-p),e.copy(n).addScaledVector(Or,l);ad.subVectors(t,o);let _=Or.dot(ad),S=Fr.dot(ad);if(S>=0&&_<=S)return e.copy(o);let b=_*d-u*S;if(b<=0&&d>=0&&S<=0)return h=d/(d-S),e.copy(n).addScaledVector(Fr,h);let v=p*S-_*m;if(v<=0&&m-p>=0&&_-S>=0)return qp.subVectors(o,r),h=(m-p)/(m-p+(_-S)),e.copy(r).addScaledVector(qp,h);let y=1/(v+b+g);return l=b*y,h=g*y,e.copy(n).addScaledVector(Or,l).addScaledVector(Fr,h)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Pn=class{constructor(t=new z(1/0,1/0,1/0),e=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(pn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(pn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=pn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let o=n.getAttribute("position");if(e===!0&&o!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let l=0,h=o.count;l<h;l++)t.isMesh===!0?t.getVertexPosition(l,pn):pn.fromBufferAttribute(o,l),pn.applyMatrix4(t.matrixWorld),this.expandByPoint(pn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),tc.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),tc.copy(n.boundingBox)),tc.applyMatrix4(t.matrixWorld),this.union(tc)}let r=t.children;for(let o=0,l=r.length;o<l;o++)this.expandByObject(r[o],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,pn),pn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(qo),ec.subVectors(this.max,qo),Br.subVectors(t.a,qo),zr.subVectors(t.b,qo),kr.subVectors(t.c,qo),!ud(Tv,Br,zr,kr,ec)))return!1;Ss.subVectors(zr,Br),bs.subVectors(kr,zr),tr.subVectors(Br,kr);let e=[0,-Ss.z,Ss.y,0,-bs.z,bs.y,0,-tr.z,tr.y,Ss.z,0,-Ss.x,bs.z,0,-bs.x,tr.z,0,-tr.x,-Ss.y,Ss.x,0,-bs.y,bs.x,0,-tr.y,tr.x,0];return ud(e,Br,zr,kr,ec)?(ic.crossVectors(Ss,bs),e=[ic.x,ic.y,ic.z],ud(e,Br,zr,kr,ec)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,pn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(pn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(jn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),jn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),jn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),jn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),jn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),jn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),jn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),jn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(jn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},jn=[new z,new z,new z,new z,new z,new z,new z,new z],pn=new z,tc=new Pn,Br=new z,zr=new z,kr=new z,Ss=new z,bs=new z,tr=new z,qo=new z,ec=new z,ic=new z,er=new z,Tv=[1,0,0,0,1,0,0,0,1];function ud(i,t,e,n,r){for(let o=0,l=i.length-3;o<=l;o+=3){er.fromArray(i,o);let h=r.x*Math.abs(er.x)+r.y*Math.abs(er.y)+r.z*Math.abs(er.z),u=t.dot(er),d=e.dot(er),p=n.dot(er);if(Math.max(-Math.max(u,d,p),Math.min(u,d,p))>h)return!1}return!0}var ni=new z,nc=new pt,Ev=0,tn=class extends Cn{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ev++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=jd,this.updateRanges=[],this.gpuType=qi,this.version=0,this._normalizationScale=t!==void 0?$h(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let r=0,o=this.itemSize;r<o;r++)this.array[t+r]=e.array[n+r];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)nc.fromBufferAttribute(this,e),nc.applyMatrix3(t),this.setXY(e,nc.x,nc.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)ni.fromBufferAttribute(this,e),ni.applyMatrix3(t),this.setXYZ(e,ni.x,ni.y,ni.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)ni.fromBufferAttribute(this,e),ni.applyMatrix4(t),this.setXYZ(e,ni.x,ni.y,ni.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ni.fromBufferAttribute(this,e),ni.applyNormalMatrix(t),this.setXYZ(e,ni.x,ni.y,ni.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ni.fromBufferAttribute(this,e),ni.transformDirection(t),this.setXYZ(e,ni.x,ni.y,ni.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=r,this}setXYZW(t,e,n,r,o){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),r=this._normalize(r),o=this._normalize(o)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=r,this.array[t+3]=o,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):ef(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):nf(t,this.array)}};var fa=class extends tn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var pa=class extends tn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Ee=class extends tn{constructor(t,e,n){super(new Float32Array(t),e,n)}},Av=new Pn,Yo=new z,dd=new z,Ts=class{constructor(t=new z,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Av.setFromPoints(t).getCenter(n);let r=0;for(let o=0,l=t.length;o<l;o++)r=Math.max(r,n.distanceToSquared(t[o]));return this.radius=Math.sqrt(r),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Yo.subVectors(t,this.center);let e=Yo.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),r=(n-this.radius)*.5;this.center.addScaledVector(Yo,r/n),this.radius+=r}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(dd.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Yo.copy(t.center).add(dd)),this.expandByPoint(Yo.copy(t.center).sub(dd))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Cv=0,ji=new Ie,fd=new Ci,Gr=new z,Gi=new Pn,Jo=new Pn,Sn=new z,sc=new z,rc=new z,ui=class i extends Cn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Cv++}),this.uuid=cs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(K0(t)?pa:fa)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let o=new ce().getNormalMatrix(t);n.applyNormalMatrix(o),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(t),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return ji.makeRotationFromQuaternion(t),this.applyMatrix4(ji),this}rotateX(t){return ji.makeRotationX(t),this.applyMatrix4(ji),this}rotateY(t){return ji.makeRotationY(t),this.applyMatrix4(ji),this}rotateZ(t){return ji.makeRotationZ(t),this.applyMatrix4(ji),this}translate(t,e,n){return ji.makeTranslation(t,e,n),this.applyMatrix4(ji),this}scale(t,e,n){return ji.makeScale(t,e,n),this.applyMatrix4(ji),this}lookAt(t){return fd.lookAt(t),fd.updateMatrix(),this.applyMatrix4(fd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Gr).negate(),this.translate(Gr.x,Gr.y,Gr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let r=0,o=t.length;r<o;r++){let l=t[r];n.push(l.x,l.y,l.z||0)}this.setAttribute("position",new Ee(n,3))}else{let n=Math.min(t.length,e.count);for(let r=0;r<n;r++){let o=t[r];e.setXYZ(r,o.x,o.y,o.z||0)}t.length>e.count&&re("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Pn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ee("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,r=e.length;n<r;n++){let o=e[n];Gi.setFromBufferAttribute(o),this.morphTargetsRelative?(sc.addVectors(this.boundingBox.min,Gi.min),rc.addVectors(this.boundingBox.max,Gi.max),this.boundingBox.expandByPoint(sc),this.boundingBox.expandByPoint(rc)):(this.boundingBox.expandByPoint(Gi.min),this.boundingBox.expandByPoint(Gi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ee('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ts);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ee("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(t){let n=this.boundingSphere.center;if(Gi.setFromBufferAttribute(t),e)for(let o=0,l=e.length;o<l;o++){let h=e[o];Jo.setFromBufferAttribute(h),this.morphTargetsRelative?(sc.addVectors(Gi.min,Jo.min),rc.addVectors(Gi.max,Jo.max),Gi.expandByPoint(sc),Gi.expandByPoint(rc)):(Gi.expandByPoint(Jo.min),Gi.expandByPoint(Jo.max))}Gi.getCenter(n);let r=0;for(let o=0,l=t.count;o<l;o++)Sn.fromBufferAttribute(t,o),r=Math.max(r,n.distanceToSquared(Sn));if(e)for(let o=0,l=e.length;o<l;o++){let h=e[o],u=this.morphTargetsRelative;for(let d=0,p=h.count;d<p;d++)Sn.fromBufferAttribute(h,d),u&&(Gr.fromBufferAttribute(t,d),Sn.add(Gr)),r=Math.max(r,n.distanceToSquared(Sn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&ee('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){ee("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,r=e.normal,o=e.uv,l=this.getAttribute("tangent");(l===void 0||l.count!==n.count)&&(l=new tn(new Float32Array(4*n.count),4),this.setAttribute("tangent",l));let h=[],u=[],d=new Uint8Array(n.count);for(let F=0;F<n.count;F++)h[F]=new z,u[F]=new z;let p=new z,m=new z,g=new z,_=new pt,S=new pt,b=new pt,v=new z,y=new z;function E(F,U,H){d[F]=d[U]=d[H]=1,p.fromBufferAttribute(n,F),m.fromBufferAttribute(n,U),g.fromBufferAttribute(n,H),_.fromBufferAttribute(o,F),S.fromBufferAttribute(o,U),b.fromBufferAttribute(o,H),m.sub(p),g.sub(p),S.sub(_),b.sub(_);let X=1/(S.x*b.y-b.x*S.y);isFinite(X)&&(v.copy(m).multiplyScalar(b.y).addScaledVector(g,-S.y).multiplyScalar(X),y.copy(g).multiplyScalar(S.x).addScaledVector(m,-b.x).multiplyScalar(X),h[F].add(v),h[U].add(v),h[H].add(v),u[F].add(y),u[U].add(y),u[H].add(y))}let I=this.groups;I.length===0&&(I=[{start:0,count:t.count}]);for(let F=0,U=I.length;F<U;++F){let H=I[F],X=H.start,V=H.count;for(let Z=X,et=Math.min(t.count,X+V);Z<et;Z+=3)E(t.getX(Z+0),t.getX(Z+1),t.getX(Z+2))}let w=new z,N=new z,R=new z,M=new z;function C(F){R.fromBufferAttribute(r,F),M.copy(R);let U=h[F];w.copy(U),w.sub(R.multiplyScalar(R.dot(U))).normalize(),w.lengthSq()===0&&(Math.abs(M.x)<.9?w.set(1,0,0):w.set(0,1,0),w.crossVectors(M,w).normalize()),N.crossVectors(M,U);let X=N.dot(u[F])<0?-1:1;l.setXYZW(F,w.x,w.y,w.z,X)}for(let F=0,U=n.count;F<U;++F)d[F]&&C(F);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new tn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let g=0,_=n.count;g<_;g++)n.setXYZ(g,0,0,0);let r=new z,o=new z,l=new z,h=new z,u=new z,d=new z,p=new z,m=new z;if(t)for(let g=0,_=t.count;g<_;g+=3){let S=t.getX(g+0),b=t.getX(g+1),v=t.getX(g+2);r.fromBufferAttribute(e,S),o.fromBufferAttribute(e,b),l.fromBufferAttribute(e,v),p.subVectors(l,o),m.subVectors(r,o),p.cross(m),h.fromBufferAttribute(n,S),u.fromBufferAttribute(n,b),d.fromBufferAttribute(n,v),h.add(p),u.add(p),d.add(p),n.setXYZ(S,h.x,h.y,h.z),n.setXYZ(b,u.x,u.y,u.z),n.setXYZ(v,d.x,d.y,d.z)}else for(let g=0,_=e.count;g<_;g+=3)r.fromBufferAttribute(e,g+0),o.fromBufferAttribute(e,g+1),l.fromBufferAttribute(e,g+2),p.subVectors(l,o),m.subVectors(r,o),p.cross(m),n.setXYZ(g+0,p.x,p.y,p.z),n.setXYZ(g+1,p.x,p.y,p.z),n.setXYZ(g+2,p.x,p.y,p.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Sn.fromBufferAttribute(t,e),Sn.normalize(),t.setXYZ(e,Sn.x,Sn.y,Sn.z)}toNonIndexed(){function t(h,u){let d=h.array,p=h.itemSize,m=h.normalized,g=new d.constructor(u.length*p),_=0,S=0;for(let b=0,v=u.length;b<v;b++){h.isInterleavedBufferAttribute?_=u[b]*h.data.stride+h.offset:_=u[b]*p;for(let y=0;y<p;y++)g[S++]=d[_++]}return new tn(g,p,m)}if(this.index===null)return re("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,r=this.attributes;for(let h in r){let u=r[h],d=t(u,n);e.setAttribute(h,d)}let o=this.morphAttributes;for(let h in o){let u=[],d=o[h];for(let p=0,m=d.length;p<m;p++){let g=d[p],_=t(g,n);u.push(_)}e.morphAttributes[h]=u}e.morphTargetsRelative=this.morphTargetsRelative;let l=this.groups;for(let h=0,u=l.length;h<u;h++){let d=l[h];e.addGroup(d.start,d.count,d.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let u=this.parameters;for(let d in u)u[d]!==void 0&&(t[d]=u[d]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let u in n){let d=n[u];t.data.attributes[u]=d.toJSON(t.data)}let r={},o=!1;for(let u in this.morphAttributes){let d=this.morphAttributes[u],p=[];for(let m=0,g=d.length;m<g;m++){let _=d[m];p.push(_.toJSON(t.data))}p.length>0&&(r[u]=p,o=!0)}o&&(t.data.morphAttributes=r,t.data.morphTargetsRelative=this.morphTargetsRelative);let l=this.groups;l.length>0&&(t.data.groups=JSON.parse(JSON.stringify(l)));let h=this.boundingSphere;return h!==null&&(t.data.boundingSphere=h.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let r=t.attributes;for(let d in r){let p=r[d];this.setAttribute(d,p.clone(e))}let o=t.morphAttributes;for(let d in o){let p=[],m=o[d];for(let g=0,_=m.length;g<_;g++)p.push(m[g].clone(e));this.morphAttributes[d]=p}this.morphTargetsRelative=t.morphTargetsRelative;let l=t.groups;for(let d=0,p=l.length;d<p;d++){let m=l[d];this.addGroup(m.start,m.count,m.materialIndex)}let h=t.boundingBox;h!==null&&(this.boundingBox=h.clone());let u=t.boundingSphere;return u!==null&&(this.boundingSphere=u.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Wc=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=jd,this.updateRanges=[],this.version=0,this.uuid=cs()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let r=0,o=this.stride;r<o;r++)this.array[t+r]=e.array[n+r];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Yp(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Yp(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Yp(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=cs()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var Ti=new z,ma=class i{constructor(t,e,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=r,this._normalizationScale=t!==void 0?$h(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Ti.fromBufferAttribute(this,e),Ti.applyMatrix4(t),this.setXYZ(e,Ti.x,Ti.y,Ti.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ti.fromBufferAttribute(this,e),Ti.applyNormalMatrix(t),this.setXYZ(e,Ti.x,Ti.y,Ti.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ti.fromBufferAttribute(this,e),Ti.transformDirection(t),this.setXYZ(e,Ti.x,Ti.y,Ti.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=r,this}setXYZW(t,e,n,r,o){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),r=this._normalize(r),o=this._normalize(o)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=r,this.data.array[t+3]=o,this}clone(t){if(t===void 0){ha("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)e.push(this.data.array[r+o])}return new tn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){ha("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)e.push(this.data.array[r+o])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):ef(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):nf(t,this.data.array)}},pd=new z,Pv=new z,Rv=new ce,Vi=class{constructor(t=new z(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,r){return this.normal.set(t,e,n),this.constant=r,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let r=pd.subVectors(n,e).cross(Pv.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(r,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let r=t.delta(pd),o=this.normal.dot(r);if(o===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let l=-(t.start.dot(this.normal)+this.constant)/o;return n===!0&&(l<0||l>1)?null:e.copy(t.start).addScaledVector(r,l)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Rv.getNormalMatrix(t),r=this.coplanarPoint(pd).applyMatrix4(t),o=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(o),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Lv=0,es=class extends Cn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Lv++}),this.uuid=cs(),this.name="",this.type="Material",this.blending=po,this.side=Is,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Bd,this.blendDst=zd,this.blendEquation=dr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ne(0,0,0),this.blendAlpha=0,this.depthFunc=Kr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=qm,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Rc,this.stencilZFail=Rc,this.stencilZPass=Rc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){re(`Material: parameter '${e}' has value of undefined.`);continue}let r=this[e];if(r===void 0){re(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(o=>o.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(o){let l=[];for(let h in o){let u=o[h];delete u.metadata,l.push(u)}return l}if(e){let o=r(t.textures),l=r(t.images);o.length>0&&(n.textures=o),l.length>0&&(n.images=l)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new ne().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Vi().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new pt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new pt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let r=e.length;n=new Array(r);for(let o=0;o!==r;++o)n[o]=e[o].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},ro=class extends es{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new ne(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Vr,$o=new z,Hr=new z,Wr=new z,Xr=new pt,Ko=new pt,sg=new Ie,oc=new z,jo=new z,ac=new z,Jp=new pt,md=new pt,$p=new pt,ga=class extends Ci{constructor(t=new ro){if(super(),this.isSprite=!0,this.type="Sprite",Vr===void 0){Vr=new ui;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Wc(e,5);Vr.setIndex([0,1,2,0,2,3]),Vr.setAttribute("position",new ma(n,3,0,!1)),Vr.setAttribute("uv",new ma(n,2,3,!1))}this.geometry=Vr,this.material=t,this.center=new pt(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&ee('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Hr.setFromMatrixScale(this.matrixWorld),sg.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Wr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Hr.multiplyScalar(-Wr.z);let n=this.material.rotation,r,o;n!==0&&(o=Math.cos(n),r=Math.sin(n));let l=this.center;lc(oc.set(-.5,-.5,0),Wr,l,Hr,r,o),lc(jo.set(.5,-.5,0),Wr,l,Hr,r,o),lc(ac.set(.5,.5,0),Wr,l,Hr,r,o),Jp.set(0,0),md.set(1,0),$p.set(1,1);let h=t.ray.intersectTriangle(oc,jo,ac,!1,$o);if(h===null&&(lc(jo.set(-.5,.5,0),Wr,l,Hr,r,o),md.set(0,1),h=t.ray.intersectTriangle(oc,ac,jo,!1,$o),h===null))return;let u=t.ray.origin.distanceTo($o);u<t.near||u>t.far||e.push({distance:u,point:$o.clone(),uv:so.getInterpolation($o,oc,jo,ac,Jp,md,$p,new pt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this.count=t.count,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e.object.count=this.count,e}};function lc(i,t,e,n,r,o){Xr.subVectors(i,e).addScalar(.5).multiply(n),r!==void 0?(Ko.x=o*Xr.x-r*Xr.y,Ko.y=r*Xr.x+o*Xr.y):Ko.copy(Xr),i.copy(t),i.x+=Ko.x,i.y+=Ko.y,i.applyMatrix4(sg)}var Qn=new z,gd=new z,cc=new z,hc=new z,_a=class{constructor(t=new z,e=new z(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Qn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Qn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Qn.copy(this.origin).addScaledVector(this.direction,e),Qn.distanceToSquared(t))}distanceSqToSegment(t,e,n,r){gd.copy(t).add(e).multiplyScalar(.5),cc.copy(e).sub(t).normalize(),hc.copy(this.origin).sub(gd);let o=t.distanceTo(e)*.5,l=-this.direction.dot(cc),h=hc.dot(this.direction),u=-hc.dot(cc),d=hc.lengthSq(),p=Math.abs(1-l*l),m,g,_,S;if(p>0)if(m=l*u-h,g=l*h-u,S=o*p,m>=0)if(g>=-S)if(g<=S){let b=1/p;m*=b,g*=b,_=m*(m+l*g+2*h)+g*(l*m+g+2*u)+d}else g=o,m=Math.max(0,-(l*g+h)),_=-m*m+g*(g+2*u)+d;else g=-o,m=Math.max(0,-(l*g+h)),_=-m*m+g*(g+2*u)+d;else g<=-S?(m=Math.max(0,-(-l*o+h)),g=m>0?-o:Math.min(Math.max(-o,-u),o),_=-m*m+g*(g+2*u)+d):g<=S?(m=0,g=Math.min(Math.max(-o,-u),o),_=g*(g+2*u)+d):(m=Math.max(0,-(l*o+h)),g=m>0?o:Math.min(Math.max(-o,-u),o),_=-m*m+g*(g+2*u)+d);else g=l>0?-o:o,m=Math.max(0,-(l*g+h)),_=-m*m+g*(g+2*u)+d;return n&&n.copy(this.origin).addScaledVector(this.direction,m),r&&r.copy(gd).addScaledVector(cc,g),_}intersectSphere(t,e){if(t.radius<0)return null;Qn.subVectors(t.center,this.origin);let n=Qn.dot(this.direction),r=Qn.dot(Qn)-n*n,o=t.radius*t.radius;if(r>o)return null;let l=Math.sqrt(o-r),h=n-l,u=n+l;return u<0?null:h<0?this.at(u,e):this.at(h,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,r,o,l,h,u,d=1/this.direction.x,p=1/this.direction.y,m=1/this.direction.z,g=this.origin;return d>=0?(n=(t.min.x-g.x)*d,r=(t.max.x-g.x)*d):(n=(t.max.x-g.x)*d,r=(t.min.x-g.x)*d),p>=0?(o=(t.min.y-g.y)*p,l=(t.max.y-g.y)*p):(o=(t.max.y-g.y)*p,l=(t.min.y-g.y)*p),n>l||o>r||((o>n||isNaN(n))&&(n=o),(l<r||isNaN(r))&&(r=l),m>=0?(h=(t.min.z-g.z)*m,u=(t.max.z-g.z)*m):(h=(t.max.z-g.z)*m,u=(t.min.z-g.z)*m),n>u||h>r)||((h>n||n!==n)&&(n=h),(u<r||r!==r)&&(r=u),r<0)?null:this.at(n>=0?n:r,e)}intersectsBox(t){return this.intersectBox(t,Qn)!==null}intersectTriangle(t,e,n,r,o){let l=this.origin,h=this.direction,u=h.x,d=h.y,p=h.z,m=t.x-l.x,g=t.y-l.y,_=t.z-l.z,S=e.x-l.x,b=e.y-l.y,v=e.z-l.z,y=n.x-l.x,E=n.y-l.y,I=n.z-l.z,w=Math.abs(u),N=Math.abs(d),R=Math.abs(p),M,C,F,U,H,X,V,Z,et,Y,K,J;if(w>=N&&w>=R?(F=u,X=m,et=S,J=y,u>=0?(M=d,C=p,U=g,H=_,V=b,Z=v,Y=E,K=I):(M=p,C=d,U=_,H=g,V=v,Z=b,Y=I,K=E)):N>=R?(F=d,X=g,et=b,J=E,d>=0?(M=p,C=u,U=_,H=m,V=v,Z=S,Y=I,K=y):(M=u,C=p,U=m,H=_,V=S,Z=v,Y=y,K=I)):(F=p,X=_,et=v,J=I,p>=0?(M=u,C=d,U=m,H=g,V=S,Z=b,Y=y,K=E):(M=d,C=u,U=g,H=m,V=b,Z=S,Y=E,K=y)),F===0)return null;let it=M/F,ht=C/F,xt=1/F,St=U-it*X,Bt=H-ht*X,tt=V-it*et,wt=Z-ht*et,zt=Y-it*J,Jt=K-ht*J,Dt=zt*wt-Jt*tt,Yt=St*Jt-Bt*zt,Ne=tt*Bt-wt*St;if(r){if(Dt<0||Yt<0||Ne<0)return null}else if((Dt<0||Yt<0||Ne<0)&&(Dt>0||Yt>0||Ne>0))return null;let $t=Dt+Yt+Ne;if($t===0)return null;let de=xt*(Dt*X+Yt*et+Ne*J);return($t>0?de<0:de>0)?null:this.at(de/$t,o)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Hi=class extends es{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ne(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mn,this.combine=kd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Kp=new Ie,ir=new _a,uc=new Ts,jp=new z,dc=new z,fc=new z,pc=new z,Qp=new z,tm=new z,em=new z,mc=new pt,gc=new pt,_c=new pt,_d=new ze,vc=new ze,im=new z,xc=new z,Fe=class extends Ci{constructor(t=new ui,e=new Hi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let r=e[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,l=r.length;o<l;o++){let h=r[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[h]=o}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let r=this.geometry,o=r.attributes[t],l=r.morphAttributes[t],h=r.morphTargetsRelative;n.fromBufferAttribute(o,e);let u=this.morphTargetInfluences;if(l&&u){vc.setScalar(0);for(let d=0,p=l.length;d<p;d++){let m=u[d];m!==0&&(_d.fromBufferAttribute(l[d],e),h?vc.addScaledVector(_d,m):vc.addScaledVector(_d.sub(n),m))}n.add(vc)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,r=this.material,o=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),uc.copy(n.boundingSphere),uc.applyMatrix4(o),ir.copy(t.ray).recast(t.near),!(uc.containsPoint(ir.origin)===!1&&(ir.intersectSphere(uc,jp)===null||ir.origin.distanceToSquared(jp)>(t.far-t.near)**2))&&(Kp.copy(o).invert(),ir.copy(t.ray).applyMatrix4(Kp),!(n.boundingBox!==null&&ir.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ir)))}_computeIntersections(t,e,n){let r,o=this.geometry,l=this.material,h=o.index,u=o.attributes.position,d=o.attributes.uv,p=o.attributes.uv1,m=o.attributes.normal,g=o.groups,_=o.drawRange;if(h!==null)if(Array.isArray(l))for(let S=0,b=g.length;S<b;S++){let v=g[S],y=l[v.materialIndex],E=Math.max(v.start,_.start),I=Math.min(h.count,Math.min(v.start+v.count,_.start+_.count));for(let w=E,N=I;w<N;w+=3){let R=h.getX(w),M=h.getX(w+1),C=h.getX(w+2);r=yc(this,y,t,n,d,p,m,R,M,C),r&&(r.faceIndex=Math.floor(w/3),r.face.materialIndex=v.materialIndex,e.push(r))}}else{let S=Math.max(0,_.start),b=Math.min(h.count,_.start+_.count);for(let v=S,y=b;v<y;v+=3){let E=h.getX(v),I=h.getX(v+1),w=h.getX(v+2);r=yc(this,l,t,n,d,p,m,E,I,w),r&&(r.faceIndex=Math.floor(v/3),e.push(r))}}else if(u!==void 0)if(Array.isArray(l))for(let S=0,b=g.length;S<b;S++){let v=g[S],y=l[v.materialIndex],E=Math.max(v.start,_.start),I=Math.min(u.count,Math.min(v.start+v.count,_.start+_.count));for(let w=E,N=I;w<N;w+=3){let R=w,M=w+1,C=w+2;r=yc(this,y,t,n,d,p,m,R,M,C),r&&(r.faceIndex=Math.floor(w/3),r.face.materialIndex=v.materialIndex,e.push(r))}}else{let S=Math.max(0,_.start),b=Math.min(u.count,_.start+_.count);for(let v=S,y=b;v<y;v+=3){let E=v,I=v+1,w=v+2;r=yc(this,l,t,n,d,p,m,E,I,w),r&&(r.faceIndex=Math.floor(v/3),e.push(r))}}}};function Iv(i,t,e,n,r,o,l,h){let u;if(t.side===_i?u=n.intersectTriangle(l,o,r,!0,h):u=n.intersectTriangle(r,o,l,t.side===Is,h),u===null)return null;xc.copy(h),xc.applyMatrix4(i.matrixWorld);let d=e.ray.origin.distanceTo(xc);return d<e.near||d>e.far?null:{distance:d,point:xc.clone(),object:i}}function yc(i,t,e,n,r,o,l,h,u,d){i.getVertexAttribute("position",h,dc),i.getVertexAttribute("position",u,fc),i.getVertexAttribute("position",d,pc);let p=Iv(i,t,e,n,dc,fc,pc,im);if(p){let m=new z;so.getBarycoord(im,dc,fc,pc,m),r&&(i.getVertexAttribute("uv",h,mc),i.getVertexAttribute("uv",u,gc),i.getVertexAttribute("uv",d,_c),p.uv=new pt().addScaledVector(mc,m.x).addScaledVector(gc,m.y).addScaledVector(_c,m.z)),o&&(i.getVertexAttribute("uv1",h,mc),i.getVertexAttribute("uv1",u,gc),i.getVertexAttribute("uv1",d,_c),p.uv1=new pt().addScaledVector(mc,m.x).addScaledVector(gc,m.y).addScaledVector(_c,m.z)),l&&(i.getVertexAttribute("normal",h,Qp),i.getVertexAttribute("normal",u,tm),i.getVertexAttribute("normal",d,em),p.normal=new z().addScaledVector(Qp,m.x).addScaledVector(tm,m.y).addScaledVector(em,m.z),p.normal.dot(n.direction)>0&&p.normal.multiplyScalar(-1));let g={a:h,b:u,c:d,normal:new z,materialIndex:0};so.getNormal(dc,fc,pc,g.normal),p.face=g,p.barycoord=m}return p}var va=class extends Ai{constructor(t=null,e=1,n=1,r,o,l,h,u,d=Ye,p=Ye,m,g){super(null,l,h,u,d,p,r,o,m,g),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var xa=class extends tn{constructor(t,e,n,r=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Zr=new Ie,nm=new Ie,Mc=[],sm=new Pn,Nv=new Ie,Qo=new Fe,ta=new Ts,sr=class extends Fe{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new xa(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,Nv)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Pn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Zr),sm.copy(t.boundingBox).applyMatrix4(Zr),this.boundingBox.union(sm)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ts),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Zr),ta.copy(t.boundingSphere).applyMatrix4(Zr),this.boundingSphere.union(ta)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,r=this.morphTexture.source.data.data,o=n.length+1,l=t*o+1;for(let h=0;h<n.length;h++)n[h]=r[l+h]}raycast(t,e){let n=this.matrixWorld,r=this.count;if(Qo.geometry=this.geometry,Qo.material=this.material,Qo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ta.copy(this.boundingSphere),ta.applyMatrix4(n),t.ray.intersectsSphere(ta)!==!1))for(let o=0;o<r;o++){this.getMatrixAt(o,Zr),nm.multiplyMatrices(n,Zr),Qo.matrixWorld=nm,Qo.raycast(t,Mc);for(let l=0,h=Mc.length;l<h;l++){let u=Mc[l];u.instanceId=o,u.object=this,e.push(u)}Mc.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new xa(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new va(new Float32Array(r*this.count),r,this.count,mh,qi));let o=this.morphTexture.source.data.data,l=0;for(let d=0;d<n.length;d++)l+=n[d];let h=this.geometry.morphTargetsRelative?1:1-l,u=r*t;return o[u]=h,o.set(n,u+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},nr=new Ts,Dv=new pt(.5,.5),Sc=new z,Es=class{constructor(t=new Vi,e=new Vi,n=new Vi,r=new Vi,o=new Vi,l=new Vi){this.planes=[t,e,n,r,o,l]}set(t,e,n,r,o,l){let h=this.planes;return h[0].copy(t),h[1].copy(e),h[2].copy(n),h[3].copy(r),h[4].copy(o),h[5].copy(l),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Qi,n=!1){let r=this.planes,o=t.elements,l=o[0],h=o[1],u=o[2],d=o[3],p=o[4],m=o[5],g=o[6],_=o[7],S=o[8],b=o[9],v=o[10],y=o[11],E=o[12],I=o[13],w=o[14],N=o[15];if(r[0].setComponents(d-l,_-p,y-S,N-E).normalize(),r[1].setComponents(d+l,_+p,y+S,N+E).normalize(),r[2].setComponents(d+h,_+m,y+b,N+I).normalize(),r[3].setComponents(d-h,_-m,y-b,N-I).normalize(),n)r[4].setComponents(u,g,v,w).normalize(),r[5].setComponents(d-u,_-g,y-v,N-w).normalize();else if(r[4].setComponents(d-u,_-g,y-v,N-w).normalize(),e===Qi)r[5].setComponents(d+u,_+g,y+v,N+w).normalize();else if(e===jr)r[5].setComponents(u,g,v,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),nr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),nr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(nr)}intersectsSprite(t){nr.center.set(0,0,0);let e=Dv.distanceTo(t.center);return nr.radius=.7071067811865476+e,nr.applyMatrix4(t.matrixWorld),this.intersectsSphere(nr)}intersectsSphere(t){let e=this.planes,n=t.center,r=-t.radius;for(let o=0;o<6;o++)if(e[o].distanceToPoint(n)<r)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let r=e[n];if(Sc.x=r.normal.x>0?t.max.x:t.min.x,Sc.y=r.normal.y>0?t.max.y:t.min.y,Sc.z=r.normal.z>0?t.max.z:t.min.z,r.distanceToPoint(Sc)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},rm=new Ie,Xc=class i{constructor(){this.coordinateSystem=Qi,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let r=0;r<e.length;r++){let o=e[r];rm.multiplyMatrices(o.projectionMatrix,o.matrixWorldInverse),n[r]===void 0&&(n[r]=new Es),n[r].setFromProjectionMatrix(rm,o.coordinateSystem,o.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let r=0;r<t._count;r++)e[r]===void 0&&(e[r]=new Es),e[r].copy(n[r]);return this._count=t._count,this}clone(){return new i().copy(this)}};var ya=class extends Ai{constructor(t=[],e=as,n,r,o,l,h,u,d,p){super(t,e,n,r,o,l,h,u,d,p),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},is=class extends Ai{constructor(t,e,n,r,o,l,h,u,d){super(t,e,n,r,o,l,h,u,d),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ns=class extends Ai{constructor(t,e,n=_n,r,o,l,h=Ye,u=Ye,d,p=An,m=1){if(p!==An&&p!==In)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let g={width:t,height:e,depth:m};super(g,r,o,l,h,u,p,n,d),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new eo(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Ma=class extends ns{constructor(t,e=_n,n=as,r,o,l=Ye,h=Ye,u,d=An){let p={width:t,height:t,depth:1},m=[p,p,p,p,p,p];super(t,t,e,n,r,o,l,h,u,d),this.image=m,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Sa=class extends Ai{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Rn=class i extends ui{constructor(t=1,e=1,n=1,r=1,o=1,l=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:r,heightSegments:o,depthSegments:l};let h=this;r=Math.floor(r),o=Math.floor(o),l=Math.floor(l);let u=[],d=[],p=[],m=[],g=0,_=0;S("z","y","x",-1,-1,n,e,t,l,o,0),S("z","y","x",1,-1,n,e,-t,l,o,1),S("x","z","y",1,1,t,n,e,r,l,2),S("x","z","y",1,-1,t,n,-e,r,l,3),S("x","y","z",1,-1,t,e,n,r,o,4),S("x","y","z",-1,-1,t,e,-n,r,o,5),this.setIndex(u),this.setAttribute("position",new Ee(d,3)),this.setAttribute("normal",new Ee(p,3)),this.setAttribute("uv",new Ee(m,2));function S(b,v,y,E,I,w,N,R,M,C,F){let U=w/M,H=N/C,X=w/2,V=N/2,Z=R/2,et=M+1,Y=C+1,K=0,J=0,it=new z;for(let ht=0;ht<Y;ht++){let xt=ht*H-V;for(let St=0;St<et;St++){let Bt=St*U-X;it[b]=Bt*E,it[v]=xt*I,it[y]=Z,d.push(it.x,it.y,it.z),it[b]=0,it[v]=0,it[y]=R>0?1:-1,p.push(it.x,it.y,it.z),m.push(St/M),m.push(1-ht/C),K+=1}}for(let ht=0;ht<C;ht++)for(let xt=0;xt<M;xt++){let St=g+xt+et*ht,Bt=g+xt+et*(ht+1),tt=g+(xt+1)+et*(ht+1),wt=g+(xt+1)+et*ht;u.push(St,Bt,wt),u.push(Bt,tt,wt),J+=6}h.addGroup(_,J,F),_+=J,g+=K}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var As=class i extends ui{constructor(t=1,e=32,n=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:r},e=Math.max(3,e);let o=[],l=[],h=[],u=[],d=new z,p=new pt;l.push(0,0,0),h.push(0,0,1),u.push(.5,.5);for(let m=0,g=3;m<=e;m++,g+=3){let _=n+m/e*r;d.x=t*Math.cos(_),d.y=t*Math.sin(_),l.push(d.x,d.y,d.z),h.push(0,0,1),p.x=(l[g]/t+1)/2,p.y=(l[g+1]/t+1)/2,u.push(p.x,p.y)}for(let m=1;m<=e;m++)o.push(m,m+1,0);this.setIndex(o),this.setAttribute("position",new Ee(l,3)),this.setAttribute("normal",new Ee(h,3)),this.setAttribute("uv",new Ee(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},ss=class i extends ui{constructor(t=1,e=1,n=1,r=32,o=1,l=!1,h=0,u=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:r,heightSegments:o,openEnded:l,thetaStart:h,thetaLength:u};let d=this;r=Math.floor(r),o=Math.floor(o);let p=[],m=[],g=[],_=[],S=0,b=[],v=n/2,y=0;E(),l===!1&&(t>0&&I(!0),e>0&&I(!1)),this.setIndex(p),this.setAttribute("position",new Ee(m,3)),this.setAttribute("normal",new Ee(g,3)),this.setAttribute("uv",new Ee(_,2));function E(){let w=new z,N=new z,R=0,M=(e-t)/n;for(let C=0;C<=o;C++){let F=[],U=C/o,H=U*(e-t)+t;for(let X=0;X<=r;X++){let V=X/r,Z=V*u+h,et=Math.sin(Z),Y=Math.cos(Z);N.x=H*et,N.y=-U*n+v,N.z=H*Y,m.push(N.x,N.y,N.z),w.set(et,M,Y).normalize(),g.push(w.x,w.y,w.z),_.push(V,1-U),F.push(S++)}b.push(F)}for(let C=0;C<r;C++)for(let F=0;F<o;F++){let U=b[F][C],H=b[F+1][C],X=b[F+1][C+1],V=b[F][C+1];(t>0||F!==0)&&(p.push(U,H,V),R+=3),(e>0||F!==o-1)&&(p.push(H,X,V),R+=3)}d.addGroup(y,R,0),y+=R}function I(w){let N=S,R=new pt,M=new z,C=0,F=w===!0?t:e,U=w===!0?1:-1;for(let X=1;X<=r;X++)m.push(0,v*U,0),g.push(0,U,0),_.push(.5,.5),S++;let H=S;for(let X=0;X<=r;X++){let Z=X/r*u+h,et=Math.cos(Z),Y=Math.sin(Z);M.x=F*Y,M.y=v*U,M.z=F*et,m.push(M.x,M.y,M.z),g.push(0,U,0),R.x=et*.5+.5,R.y=Y*.5*U+.5,_.push(R.x,R.y),S++}for(let X=0;X<r;X++){let V=N+X,Z=H+X;w===!0?p.push(Z,Z+1,V):p.push(Z+1,Z,V),C+=3}d.addGroup(y,C,w===!0?1:2),y+=C}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},rr=class i extends ss{constructor(t=1,e=1,n=32,r=1,o=!1,l=0,h=Math.PI*2){super(0,t,e,n,r,o,l,h),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:r,openEnded:o,thetaStart:l,thetaLength:h}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ba=class i extends ui{constructor(t=[],e=[],n=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:r};let o=[],l=[];h(r),d(n),p(),this.setAttribute("position",new Ee(o,3)),this.setAttribute("normal",new Ee(o.slice(),3)),this.setAttribute("uv",new Ee(l,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function h(E){let I=new z,w=new z,N=new z;for(let R=0;R<e.length;R+=3)_(e[R+0],I),_(e[R+1],w),_(e[R+2],N),u(I,w,N,E)}function u(E,I,w,N){let R=N+1,M=[];for(let C=0;C<=R;C++){M[C]=[];let F=E.clone().lerp(w,C/R),U=I.clone().lerp(w,C/R),H=R-C;for(let X=0;X<=H;X++)X===0&&C===R?M[C][X]=F:M[C][X]=F.clone().lerp(U,X/H)}for(let C=0;C<R;C++)for(let F=0;F<2*(R-C)-1;F++){let U=Math.floor(F/2);F%2===0?(g(M[C][U+1]),g(M[C+1][U]),g(M[C][U])):(g(M[C][U+1]),g(M[C+1][U+1]),g(M[C+1][U]))}}function d(E){let I=new z;for(let w=0;w<o.length;w+=3)I.x=o[w+0],I.y=o[w+1],I.z=o[w+2],I.normalize().multiplyScalar(E),o[w+0]=I.x,o[w+1]=I.y,o[w+2]=I.z}function p(){let E=new z;for(let I=0;I<o.length;I+=3){E.x=o[I+0],E.y=o[I+1],E.z=o[I+2];let w=v(E)/2/Math.PI+.5,N=y(E)/Math.PI+.5;l.push(w,1-N)}S(),m()}function m(){for(let E=0;E<l.length;E+=6){let I=l[E+0],w=l[E+2],N=l[E+4],R=Math.max(I,w,N),M=Math.min(I,w,N);R>.9&&M<.1&&(I<.2&&(l[E+0]+=1),w<.2&&(l[E+2]+=1),N<.2&&(l[E+4]+=1))}}function g(E){o.push(E.x,E.y,E.z)}function _(E,I){let w=E*3;I.x=t[w+0],I.y=t[w+1],I.z=t[w+2]}function S(){let E=new z,I=new z,w=new z,N=new z,R=new pt,M=new pt,C=new pt;for(let F=0,U=0;F<o.length;F+=9,U+=6){E.set(o[F+0],o[F+1],o[F+2]),I.set(o[F+3],o[F+4],o[F+5]),w.set(o[F+6],o[F+7],o[F+8]),R.set(l[U+0],l[U+1]),M.set(l[U+2],l[U+3]),C.set(l[U+4],l[U+5]),N.copy(E).add(I).add(w).divideScalar(3);let H=v(N);b(R,U+0,E,H),b(M,U+2,I,H),b(C,U+4,w,H)}}function b(E,I,w,N){N<0&&E.x===1&&(l[I]=E.x-1),w.x===0&&w.z===0&&(l[I]=N/2/Math.PI+.5)}function v(E){return Math.atan2(E.z,-E.x)}function y(E){return Math.atan2(-E.y,Math.sqrt(E.x*E.x+E.z*E.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var Wi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){re("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,r=this.getPoint(0),o=0;e.push(0);for(let l=1;l<=t;l++)n=this.getPoint(l/t),o+=n.distanceTo(r),e.push(o),r=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),r=0,o=n.length,l;e?l=e:l=t*n[o-1];let h=0,u=o-1,d;for(;h<=u;)if(r=Math.floor(h+(u-h)/2),d=n[r]-l,d<0)h=r+1;else if(d>0)u=r-1;else{u=r;break}if(r=u,n[r]===l)return r/(o-1);let p=n[r],g=n[r+1]-p,_=(l-p)/g;return(r+_)/(o-1)}getTangent(t,e){let r=t-1e-4,o=t+1e-4;r<0&&(r=0),o>1&&(o=1);let l=this.getPoint(r),h=this.getPoint(o),u=e||(l.isVector2?new pt:new z);return u.copy(h).sub(l).normalize(),u}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new z,r=[],o=[],l=[],h=new z,u=new Ie;for(let _=0;_<=t;_++){let S=_/t;r[_]=this.getTangentAt(S,new z)}o[0]=new z,l[0]=new z;let d=Number.MAX_VALUE,p=Math.abs(r[0].x),m=Math.abs(r[0].y),g=Math.abs(r[0].z);p<=d&&(d=p,n.set(1,0,0)),m<=d&&(d=m,n.set(0,1,0)),g<=d&&n.set(0,0,1),h.crossVectors(r[0],n).normalize(),o[0].crossVectors(r[0],h),l[0].crossVectors(r[0],o[0]);for(let _=1;_<=t;_++){if(o[_]=o[_-1].clone(),l[_]=l[_-1].clone(),h.crossVectors(r[_-1],r[_]),h.length()>Number.EPSILON){h.normalize();let S=Math.acos(ve(r[_-1].dot(r[_]),-1,1));o[_].applyMatrix4(u.makeRotationAxis(h,S))}l[_].crossVectors(r[_],o[_])}if(e===!0){let _=Math.acos(ve(o[0].dot(o[t]),-1,1));_/=t,r[0].dot(h.crossVectors(o[0],o[t]))>0&&(_=-_);for(let S=1;S<=t;S++)o[S].applyMatrix4(u.makeRotationAxis(r[S],_*S)),l[S].crossVectors(r[S],o[S])}return{tangents:r,normals:o,binormals:l}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},oo=class extends Wi{constructor(t=0,e=0,n=1,r=1,o=0,l=Math.PI*2,h=!1,u=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=r,this.aStartAngle=o,this.aEndAngle=l,this.aClockwise=h,this.aRotation=u}getPoint(t,e=new pt){let n=e,r=Math.PI*2,o=this.aEndAngle-this.aStartAngle,l=Math.abs(o)<Number.EPSILON;for(;o<0;)o+=r;for(;o>r;)o-=r;o<Number.EPSILON&&(l?o=0:o=r),this.aClockwise===!0&&!l&&(o===r?o=-r:o=o-r);let h=this.aStartAngle+t*o,u=this.aX+this.xRadius*Math.cos(h),d=this.aY+this.yRadius*Math.sin(h);if(this.aRotation!==0){let p=Math.cos(this.aRotation),m=Math.sin(this.aRotation),g=u-this.aX,_=d-this.aY;u=g*p-_*m+this.aX,d=g*m+_*p+this.aY}return n.set(u,d)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Zc=class extends oo{constructor(t,e,n,r,o,l){super(t,e,n,n,r,o,l),this.isArcCurve=!0,this.type="ArcCurve"}};function sf(){let i=0,t=0,e=0,n=0;function r(o,l,h,u){i=o,t=h,e=-3*o+3*l-2*h-u,n=2*o-2*l+h+u}return{initCatmullRom:function(o,l,h,u,d){r(l,h,d*(h-o),d*(u-l))},initNonuniformCatmullRom:function(o,l,h,u,d,p,m){let g=(l-o)/d-(h-o)/(d+p)+(h-l)/p,_=(h-l)/p-(u-l)/(p+m)+(u-h)/m;g*=p,_*=p,r(l,h,g,_)},calc:function(o){let l=o*o,h=l*o;return i+t*o+e*l+n*h}}}var om=new z,am=new z,vd=new sf,xd=new sf,yd=new sf,qc=class extends Wi{constructor(t=[],e=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=r}getPoint(t,e=new z){let n=e,r=this.points,o=r.length,l=(o-(this.closed?0:1))*t,h=Math.floor(l),u=l-h;this.closed?h+=h>0?0:(Math.floor(Math.abs(h)/o)+1)*o:u===0&&h===o-1&&(h=o-2,u=1);let d,p;this.closed||h>0?d=r[(h-1)%o]:(am.subVectors(r[0],r[1]).add(r[0]),d=am);let m=r[h%o],g=r[(h+1)%o];if(this.closed||h+2<o?p=r[(h+2)%o]:(om.subVectors(r[o-1],r[o-2]).add(r[o-1]),p=om),this.curveType==="centripetal"||this.curveType==="chordal"){let _=this.curveType==="chordal"?.5:.25,S=Math.pow(d.distanceToSquared(m),_),b=Math.pow(m.distanceToSquared(g),_),v=Math.pow(g.distanceToSquared(p),_);b<1e-4&&(b=1),S<1e-4&&(S=b),v<1e-4&&(v=b),vd.initNonuniformCatmullRom(d.x,m.x,g.x,p.x,S,b,v),xd.initNonuniformCatmullRom(d.y,m.y,g.y,p.y,S,b,v),yd.initNonuniformCatmullRom(d.z,m.z,g.z,p.z,S,b,v)}else this.curveType==="catmullrom"&&(vd.initCatmullRom(d.x,m.x,g.x,p.x,this.tension),xd.initCatmullRom(d.y,m.y,g.y,p.y,this.tension),yd.initCatmullRom(d.z,m.z,g.z,p.z,this.tension));return n.set(vd.calc(u),xd.calc(u),yd.calc(u)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let r=t.points[e];this.points.push(r.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let r=this.points[e];t.points.push(r.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let r=t.points[e];this.points.push(new z().fromArray(r))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function lm(i,t,e,n,r){let o=(n-t)*.5,l=(r-e)*.5,h=i*i,u=i*h;return(2*e-2*n+o+l)*u+(-3*e+3*n-2*o-l)*h+o*i+e}function Uv(i,t){let e=1-i;return e*e*t}function Ov(i,t){return 2*(1-i)*i*t}function Fv(i,t){return i*i*t}function sa(i,t,e,n){return Uv(i,t)+Ov(i,e)+Fv(i,n)}function Bv(i,t){let e=1-i;return e*e*e*t}function zv(i,t){let e=1-i;return 3*e*e*i*t}function kv(i,t){return 3*(1-i)*i*i*t}function Gv(i,t){return i*i*i*t}function ra(i,t,e,n,r){return Bv(i,t)+zv(i,e)+kv(i,n)+Gv(i,r)}var wa=class extends Wi{constructor(t=new pt,e=new pt,n=new pt,r=new pt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=r}getPoint(t,e=new pt){let n=e,r=this.v0,o=this.v1,l=this.v2,h=this.v3;return n.set(ra(t,r.x,o.x,l.x,h.x),ra(t,r.y,o.y,l.y,h.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Yc=class extends Wi{constructor(t=new z,e=new z,n=new z,r=new z){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=r}getPoint(t,e=new z){let n=e,r=this.v0,o=this.v1,l=this.v2,h=this.v3;return n.set(ra(t,r.x,o.x,l.x,h.x),ra(t,r.y,o.y,l.y,h.y),ra(t,r.z,o.z,l.z,h.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ta=class extends Wi{constructor(t=new pt,e=new pt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new pt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new pt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Jc=class extends Wi{constructor(t=new z,e=new z){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new z){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new z){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ea=class extends Wi{constructor(t=new pt,e=new pt,n=new pt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new pt){let n=e,r=this.v0,o=this.v1,l=this.v2;return n.set(sa(t,r.x,o.x,l.x),sa(t,r.y,o.y,l.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},$c=class extends Wi{constructor(t=new z,e=new z,n=new z){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new z){let n=e,r=this.v0,o=this.v1,l=this.v2;return n.set(sa(t,r.x,o.x,l.x),sa(t,r.y,o.y,l.y),sa(t,r.z,o.z,l.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Aa=class extends Wi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new pt){let n=e,r=this.points,o=(r.length-1)*t,l=Math.floor(o),h=o-l,u=r[l===0?l:l-1],d=r[l],p=r[l>r.length-2?r.length-1:l+1],m=r[l>r.length-3?r.length-1:l+2];return n.set(lm(h,u.x,d.x,p.x,m.x),lm(h,u.y,d.y,p.y,m.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let r=t.points[e];this.points.push(r.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let r=this.points[e];t.points.push(r.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let r=t.points[e];this.points.push(new pt().fromArray(r))}return this}},Ed=Object.freeze({__proto__:null,ArcCurve:Zc,CatmullRomCurve3:qc,CubicBezierCurve:wa,CubicBezierCurve3:Yc,EllipseCurve:oo,LineCurve:Ta,LineCurve3:Jc,QuadraticBezierCurve:Ea,QuadraticBezierCurve3:$c,SplineCurve:Aa}),Kc=class extends Wi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ed[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),r=this.getCurveLengths(),o=0;for(;o<r.length;){if(r[o]>=n){let l=r[o]-n,h=this.curves[o],u=h.getLength(),d=u===0?0:1-l/u;return h.getPointAt(d,e)}o++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,r=this.curves.length;n<r;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let r=0,o=this.curves;r<o.length;r++){let l=o[r],h=l.isEllipseCurve?t*2:l.isLineCurve||l.isLineCurve3?1:l.isSplineCurve?t*l.points.length:t,u=l.getPoints(h);for(let d=0;d<u.length;d++){let p=u[d];n&&n.equals(p)||(e.push(p),n=p)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let r=t.curves[e];this.curves.push(r.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let r=this.curves[e];t.curves.push(r.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let r=t.curves[e];this.curves.push(new Ed[r.type]().fromJSON(r))}return this.cacheLengths=null,this}},Ca=class extends Kc{constructor(t){super(),this.type="Path",this.currentPoint=new pt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Ta(this.currentPoint.clone(),new pt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,r){let o=new Ea(this.currentPoint.clone(),new pt(t,e),new pt(n,r));return this.curves.push(o),this.currentPoint.set(n,r),this}bezierCurveTo(t,e,n,r,o,l){let h=new wa(this.currentPoint.clone(),new pt(t,e),new pt(n,r),new pt(o,l));return this.curves.push(h),this.currentPoint.set(o,l),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Aa(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,r,o,l){let h=this.currentPoint.x,u=this.currentPoint.y;return this.absarc(t+h,e+u,n,r,o,l),this}absarc(t,e,n,r,o,l){return this.absellipse(t,e,n,n,r,o,l),this}ellipse(t,e,n,r,o,l,h,u){let d=this.currentPoint.x,p=this.currentPoint.y;return this.absellipse(t+d,e+p,n,r,o,l,h,u),this}absellipse(t,e,n,r,o,l,h,u){let d=new oo(t,e,n,r,o,l,h,u);if(this.curves.length>0){let m=d.getPoint(0);m.equals(this.currentPoint)||this.lineTo(m.x,m.y)}this.curves.push(d);let p=d.getPoint(1);return this.currentPoint.copy(p),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Cs=class extends Ca{constructor(t){super(t),this.uuid=cs(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,r=this.holes.length;n<r;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let r=t.holes[e];this.holes.push(r.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let r=this.holes[e];t.holes.push(r.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let r=t.holes[e];this.holes.push(new Ca().fromJSON(r))}return this}};function Vv(i,t,e=2){let n=t&&t.length,r=n?t[0]*e:i.length,o=rg(i,0,r,e,!0),l=[];if(!o||o.next===o.prev)return l;let h,u,d;if(n&&(o=qv(i,t,o,e)),i.length>80*e){h=i[0],u=i[1];let p=h,m=u;for(let g=e;g<r;g+=e){let _=i[g],S=i[g+1];_<h&&(h=_),S<u&&(u=S),_>p&&(p=_),S>m&&(m=S)}d=Math.max(p-h,m-u),d=d!==0?32767/d:0}return Pa(o,l,e,h,u,d,0),l}function rg(i,t,e,n,r){let o;if(r===sx(i,t,e,n)>0)for(let l=t;l<e;l+=n)o=cm(l/n|0,i[l],i[l+1],o);else for(let l=e-n;l>=t;l-=n)o=cm(l/n|0,i[l],i[l+1],o);return o&&ao(o,o.next)&&(La(o),o=o.next),o}function or(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(ao(e,e.next)||qe(e.prev,e,e.next)===0)){if(La(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Pa(i,t,e,n,r,o,l){if(!i)return;!l&&o&&jv(i,n,r,o);let h=i;for(;i.prev!==i.next;){let u=i.prev,d=i.next;if(o?Wv(i,n,r,o):Hv(i)){t.push(u.i,i.i,d.i),La(i),i=d.next,h=d.next;continue}if(i=d,i===h){l?l===1?(i=Xv(or(i),t),Pa(i,t,e,n,r,o,2)):l===2&&Zv(i,t,e,n,r,o):Pa(or(i),t,e,n,r,o,1);break}}}function Hv(i){let t=i.prev,e=i,n=i.next;if(qe(t,e,n)>=0)return!1;let r=t.x,o=e.x,l=n.x,h=t.y,u=e.y,d=n.y,p=Math.min(r,o,l),m=Math.min(h,u,d),g=Math.max(r,o,l),_=Math.max(h,u,d),S=n.next;for(;S!==t;){if(S.x>=p&&S.x<=g&&S.y>=m&&S.y<=_&&ea(r,h,o,u,l,d,S.x,S.y)&&qe(S.prev,S,S.next)>=0)return!1;S=S.next}return!0}function Wv(i,t,e,n){let r=i.prev,o=i,l=i.next;if(qe(r,o,l)>=0)return!1;let h=r.x,u=o.x,d=l.x,p=r.y,m=o.y,g=l.y,_=Math.min(h,u,d),S=Math.min(p,m,g),b=Math.max(h,u,d),v=Math.max(p,m,g),y=Ad(_,S,t,e,n),E=Ad(b,v,t,e,n),I=i.prevZ,w=i.nextZ;for(;I&&I.z>=y&&w&&w.z<=E;){if(I.x>=_&&I.x<=b&&I.y>=S&&I.y<=v&&I!==r&&I!==l&&ea(h,p,u,m,d,g,I.x,I.y)&&qe(I.prev,I,I.next)>=0||(I=I.prevZ,w.x>=_&&w.x<=b&&w.y>=S&&w.y<=v&&w!==r&&w!==l&&ea(h,p,u,m,d,g,w.x,w.y)&&qe(w.prev,w,w.next)>=0))return!1;w=w.nextZ}for(;I&&I.z>=y;){if(I.x>=_&&I.x<=b&&I.y>=S&&I.y<=v&&I!==r&&I!==l&&ea(h,p,u,m,d,g,I.x,I.y)&&qe(I.prev,I,I.next)>=0)return!1;I=I.prevZ}for(;w&&w.z<=E;){if(w.x>=_&&w.x<=b&&w.y>=S&&w.y<=v&&w!==r&&w!==l&&ea(h,p,u,m,d,g,w.x,w.y)&&qe(w.prev,w,w.next)>=0)return!1;w=w.nextZ}return!0}function Xv(i,t){let e=i;do{let n=e.prev,r=e.next.next;!ao(n,r)&&ag(n,e,e.next,r)&&Ra(n,r)&&Ra(r,n)&&(t.push(n.i,e.i,r.i),La(e),La(e.next),e=i=r),e=e.next}while(e!==i);return or(e)}function Zv(i,t,e,n,r,o){let l=i;do{let h=l.next.next;for(;h!==l.prev;){if(l.i!==h.i&&ex(l,h)){let u=lg(l,h);l=or(l,l.next),u=or(u,u.next),Pa(l,t,e,n,r,o,0),Pa(u,t,e,n,r,o,0);return}h=h.next}l=l.next}while(l!==i)}function qv(i,t,e,n){let r=[];for(let o=0,l=t.length;o<l;o++){let h=t[o]*n,u=o<l-1?t[o+1]*n:i.length,d=rg(i,h,u,n,!1);d===d.next&&(d.steiner=!0),r.push(tx(d))}r.sort(Yv);for(let o=0;o<r.length;o++)e=Jv(r[o],e);return e}function Yv(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),r=(t.next.y-t.y)/(t.next.x-t.x);e=n-r}return e}function Jv(i,t){let e=$v(i,t);if(!e)return t;let n=lg(e,i);return or(n,n.next),or(e,e.next)}function $v(i,t){let e=t,n=i.x,r=i.y,o=-1/0,l;if(ao(i,e))return e;do{if(ao(i,e.next))return e.next;if(r<=e.y&&r>=e.next.y&&e.next.y!==e.y){let m=e.x+(r-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(m<=n&&m>o&&(o=m,l=e.x<e.next.x?e:e.next,m===n))return l}e=e.next}while(e!==t);if(!l)return null;let h=l,u=l.x,d=l.y,p=1/0;e=l;do{if(n>=e.x&&e.x>=u&&n!==e.x&&og(r<d?n:o,r,u,d,r<d?o:n,r,e.x,e.y)){let m=Math.abs(r-e.y)/(n-e.x);Ra(e,i)&&(m<p||m===p&&(e.x>l.x||e.x===l.x&&Kv(l,e)))&&(l=e,p=m)}e=e.next}while(e!==h);return l}function Kv(i,t){return qe(i.prev,i,t.prev)<0&&qe(t.next,i,i.next)<0}function jv(i,t,e,n){let r=i;do r.z===0&&(r.z=Ad(r.x,r.y,t,e,n)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==i);r.prevZ.nextZ=null,r.prevZ=null,Qv(r)}function Qv(i){let t,e=1;do{let n=i,r;i=null;let o=null;for(t=0;n;){t++;let l=n,h=0;for(let d=0;d<e&&(h++,l=l.nextZ,!!l);d++);let u=e;for(;h>0||u>0&&l;)h!==0&&(u===0||!l||n.z<=l.z)?(r=n,n=n.nextZ,h--):(r=l,l=l.nextZ,u--),o?o.nextZ=r:i=r,r.prevZ=o,o=r;n=l}o.nextZ=null,e*=2}while(t>1);return i}function Ad(i,t,e,n,r){return i=(i-e)*r|0,t=(t-n)*r|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function tx(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function og(i,t,e,n,r,o,l,h){return(r-l)*(t-h)>=(i-l)*(o-h)&&(i-l)*(n-h)>=(e-l)*(t-h)&&(e-l)*(o-h)>=(r-l)*(n-h)}function ea(i,t,e,n,r,o,l,h){return!(i===l&&t===h)&&og(i,t,e,n,r,o,l,h)}function ex(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!ix(i,t)&&(Ra(i,t)&&Ra(t,i)&&nx(i,t)&&(qe(i.prev,i,t.prev)||qe(i,t.prev,t))||ao(i,t)&&qe(i.prev,i,i.next)>0&&qe(t.prev,t,t.next)>0)}function qe(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function ao(i,t){return i.x===t.x&&i.y===t.y}function ag(i,t,e,n){let r=wc(qe(i,t,e)),o=wc(qe(i,t,n)),l=wc(qe(e,n,i)),h=wc(qe(e,n,t));return!!(r!==o&&l!==h||r===0&&bc(i,e,t)||o===0&&bc(i,n,t)||l===0&&bc(e,i,n)||h===0&&bc(e,t,n))}function bc(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function wc(i){return i>0?1:i<0?-1:0}function ix(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&ag(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Ra(i,t){return qe(i.prev,i,i.next)<0?qe(i,t,i.next)>=0&&qe(i,i.prev,t)>=0:qe(i,t,i.prev)<0||qe(i,i.next,t)<0}function nx(i,t){let e=i,n=!1,r=(i.x+t.x)/2,o=(i.y+t.y)/2;do e.y>o!=e.next.y>o&&e.next.y!==e.y&&r<(e.next.x-e.x)*(o-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function lg(i,t){let e=Cd(i.i,i.x,i.y),n=Cd(t.i,t.x,t.y),r=i.next,o=t.prev;return i.next=t,t.prev=i,e.next=r,r.prev=e,n.next=e,e.prev=n,o.next=n,n.prev=o,n}function cm(i,t,e,n){let r=Cd(i,t,e);return n?(r.next=n.next,r.prev=n,n.next.prev=r,n.next=r):(r.prev=r,r.next=r),r}function La(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Cd(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function sx(i,t,e,n){let r=0;for(let o=t,l=e-n;o<e;o+=n)r+=(i[l]-i[o])*(i[o+1]+i[l+1]),l=o;return r}var Pd=class{static triangulate(t,e,n=2){return Vv(t,e,n)}},En=class i{static area(t){let e=t.length,n=0;for(let r=e-1,o=0;o<e;r=o++)n+=t[r].x*t[o].y-t[o].x*t[r].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],r=[],o=[];hm(t),um(n,t);let l=t.length;e.forEach(hm);for(let u=0;u<e.length;u++)r.push(l),l+=e[u].length,um(n,e[u]);let h=Pd.triangulate(n,r);for(let u=0;u<h.length;u+=3)o.push(h.slice(u,u+3));return o}};function hm(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function um(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Ia=class i extends ui{constructor(t=new Cs([new pt(.5,.5),new pt(-.5,.5),new pt(-.5,-.5),new pt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,r=[],o=[];for(let h=0,u=t.length;h<u;h++){let d=t[h];l(d)}this.setAttribute("position",new Ee(r,3)),this.setAttribute("uv",new Ee(o,2)),this.computeVertexNormals();function l(h){let u=[],d=e.curveSegments!==void 0?e.curveSegments:12,p=e.steps!==void 0?e.steps:1,m=e.depth!==void 0?e.depth:1,g=e.bevelEnabled!==void 0?e.bevelEnabled:!0,_=e.bevelThickness!==void 0?e.bevelThickness:.2,S=e.bevelSize!==void 0?e.bevelSize:_-.1,b=e.bevelOffset!==void 0?e.bevelOffset:0,v=e.bevelSegments!==void 0?e.bevelSegments:3,y=e.extrudePath,E=e.UVGenerator!==void 0?e.UVGenerator:rx,I,w=!1,N,R,M,C;if(y){I=y.getSpacedPoints(p),w=!0,g=!1;let dt=y.isCatmullRomCurve3?y.closed:!1;N=y.computeFrenetFrames(p,dt),R=new z,M=new z,C=new z}g||(v=0,_=0,S=0,b=0);let F=h.extractPoints(d),U=F.shape,H=F.holes;!En.isClockWise(U)&&(U=U.reverse());for(let dt=0,Tt=H.length;dt<Tt;dt++){let yt=H[dt];En.isClockWise(yt)&&(H[dt]=yt.reverse())}function V(dt){let yt=10000000000000001e-36,Xt=dt[0];for(let It=1;It<=dt.length;It++){let ae=It%dt.length,qt=dt[ae],fe=qt.x-Xt.x,xe=qt.y-Xt.y,Ae=fe*fe+xe*xe,G=Math.max(Math.abs(qt.x),Math.abs(qt.y),Math.abs(Xt.x),Math.abs(Xt.y)),We=yt*G*G;if(Ae<=We){dt.splice(ae,1),It--;continue}Xt=qt}}V(U),H.forEach(V);let Z=H.length,et=U;for(let dt=0;dt<Z;dt++){let Tt=H[dt];U=U.concat(Tt)}function Y(dt,Tt,yt){return Tt||ee("ExtrudeGeometry: vec does not exist"),dt.clone().addScaledVector(Tt,yt)}let K=U.length;function J(dt,Tt,yt){let Xt,It,ae,qt=dt.x-Tt.x,fe=dt.y-Tt.y,xe=yt.x-dt.x,Ae=yt.y-dt.y,G=qt*qt+fe*fe,We=qt*Ae-fe*xe;if(Math.abs(We)>Number.EPSILON){let pe=Math.sqrt(G),De=Math.sqrt(xe*xe+Ae*Ae),Et=Tt.x-fe/pe,Ge=Tt.y+qt/pe,Kt=yt.x-Ae/De,se=yt.y+xe/De,D=((Kt-Et)*Ae-(se-Ge)*xe)/(qt*Ae-fe*xe);Xt=Et+qt*D-dt.x,It=Ge+fe*D-dt.y;let T=Xt*Xt+It*It;if(T<=2)return new pt(Xt,It);ae=Math.sqrt(T/2)}else{let pe=!1;qt>Number.EPSILON?xe>Number.EPSILON&&(pe=!0):qt<-Number.EPSILON?xe<-Number.EPSILON&&(pe=!0):Math.sign(fe)===Math.sign(Ae)&&(pe=!0),pe?(Xt=-fe,It=qt,ae=Math.sqrt(G)):(Xt=qt,It=fe,ae=Math.sqrt(G/2))}return new pt(Xt/ae,It/ae)}let it=[];for(let dt=0,Tt=et.length,yt=Tt-1,Xt=dt+1;dt<Tt;dt++,yt++,Xt++)yt===Tt&&(yt=0),Xt===Tt&&(Xt=0),it[dt]=J(et[dt],et[yt],et[Xt]);let ht=[],xt,St=it.concat();for(let dt=0,Tt=Z;dt<Tt;dt++){let yt=H[dt];xt=[];for(let Xt=0,It=yt.length,ae=It-1,qt=Xt+1;Xt<It;Xt++,ae++,qt++)ae===It&&(ae=0),qt===It&&(qt=0),xt[Xt]=J(yt[Xt],yt[ae],yt[qt]);ht.push(xt),St=St.concat(xt)}let Bt;if(v===0)Bt=En.triangulateShape(et,H);else{let dt=[],Tt=[];for(let yt=0;yt<v;yt++){let Xt=yt/v,It=_*Math.cos(Xt*Math.PI/2),ae=S*Math.sin(Xt*Math.PI/2)+b;for(let qt=0,fe=et.length;qt<fe;qt++){let xe=Y(et[qt],it[qt],ae);Yt(xe.x,xe.y,-It),Xt===0&&dt.push(xe)}for(let qt=0,fe=Z;qt<fe;qt++){let xe=H[qt];xt=ht[qt];let Ae=[];for(let G=0,We=xe.length;G<We;G++){let pe=Y(xe[G],xt[G],ae);Yt(pe.x,pe.y,-It),Xt===0&&Ae.push(pe)}Xt===0&&Tt.push(Ae)}}Bt=En.triangulateShape(dt,Tt)}let tt=Bt.length,wt=S+b;for(let dt=0;dt<K;dt++){let Tt=g?Y(U[dt],St[dt],wt):U[dt];w?(M.copy(N.normals[0]).multiplyScalar(Tt.x),R.copy(N.binormals[0]).multiplyScalar(Tt.y),C.copy(I[0]).add(M).add(R),Yt(C.x,C.y,C.z)):Yt(Tt.x,Tt.y,0)}for(let dt=1;dt<=p;dt++)for(let Tt=0;Tt<K;Tt++){let yt=g?Y(U[Tt],St[Tt],wt):U[Tt];w?(M.copy(N.normals[dt]).multiplyScalar(yt.x),R.copy(N.binormals[dt]).multiplyScalar(yt.y),C.copy(I[dt]).add(M).add(R),Yt(C.x,C.y,C.z)):Yt(yt.x,yt.y,m/p*dt)}for(let dt=v-1;dt>=0;dt--){let Tt=dt/v,yt=_*Math.cos(Tt*Math.PI/2),Xt=S*Math.sin(Tt*Math.PI/2)+b;for(let It=0,ae=et.length;It<ae;It++){let qt=Y(et[It],it[It],Xt);Yt(qt.x,qt.y,m+yt)}for(let It=0,ae=H.length;It<ae;It++){let qt=H[It];xt=ht[It];for(let fe=0,xe=qt.length;fe<xe;fe++){let Ae=Y(qt[fe],xt[fe],Xt);w?Yt(Ae.x,Ae.y+I[p-1].y,I[p-1].x+yt):Yt(Ae.x,Ae.y,m+yt)}}}zt(),Jt();function zt(){let dt=r.length/3;if(g){let Tt=0,yt=K*Tt;for(let Xt=0;Xt<tt;Xt++){let It=Bt[Xt];Ne(It[2]+yt,It[1]+yt,It[0]+yt)}Tt=p+v*2,yt=K*Tt;for(let Xt=0;Xt<tt;Xt++){let It=Bt[Xt];Ne(It[0]+yt,It[1]+yt,It[2]+yt)}}else{for(let Tt=0;Tt<tt;Tt++){let yt=Bt[Tt];Ne(yt[2],yt[1],yt[0])}for(let Tt=0;Tt<tt;Tt++){let yt=Bt[Tt];Ne(yt[0]+K*p,yt[1]+K*p,yt[2]+K*p)}}n.addGroup(dt,r.length/3-dt,0)}function Jt(){let dt=r.length/3,Tt=0;Dt(et,Tt),Tt+=et.length;for(let yt=0,Xt=H.length;yt<Xt;yt++){let It=H[yt];Dt(It,Tt),Tt+=It.length}n.addGroup(dt,r.length/3-dt,1)}function Dt(dt,Tt){let yt=dt.length;for(;--yt>=0;){let Xt=yt,It=yt-1;It<0&&(It=dt.length-1);for(let ae=0,qt=p+v*2;ae<qt;ae++){let fe=K*ae,xe=K*(ae+1),Ae=Tt+Xt+fe,G=Tt+It+fe,We=Tt+It+xe,pe=Tt+Xt+xe;$t(Ae,G,We,pe)}}}function Yt(dt,Tt,yt){u.push(dt),u.push(Tt),u.push(yt)}function Ne(dt,Tt,yt){de(dt),de(Tt),de(yt);let Xt=r.length/3,It=E.generateTopUV(n,r,Xt-3,Xt-2,Xt-1);be(It[0]),be(It[1]),be(It[2])}function $t(dt,Tt,yt,Xt){de(dt),de(Tt),de(Xt),de(Tt),de(yt),de(Xt);let It=r.length/3,ae=E.generateSideWallUV(n,r,It-6,It-3,It-2,It-1);be(ae[0]),be(ae[1]),be(ae[3]),be(ae[1]),be(ae[2]),be(ae[3])}function de(dt){r.push(u[dt*3+0]),r.push(u[dt*3+1]),r.push(u[dt*3+2])}function be(dt){o.push(dt.x),o.push(dt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return ox(e,n,t)}static fromJSON(t,e){let n=[];for(let o=0,l=t.shapes.length;o<l;o++){let h=e[t.shapes[o]];n.push(h)}let r=t.options.extrudePath;return r!==void 0&&(t.options.extrudePath=new Ed[r.type]().fromJSON(r)),new i(n,t.options)}},rx={generateTopUV:function(i,t,e,n,r){let o=t[e*3],l=t[e*3+1],h=t[n*3],u=t[n*3+1],d=t[r*3],p=t[r*3+1];return[new pt(o,l),new pt(h,u),new pt(d,p)]},generateSideWallUV:function(i,t,e,n,r,o){let l=t[e*3],h=t[e*3+1],u=t[e*3+2],d=t[n*3],p=t[n*3+1],m=t[n*3+2],g=t[r*3],_=t[r*3+1],S=t[r*3+2],b=t[o*3],v=t[o*3+1],y=t[o*3+2];return Math.abs(h-p)<Math.abs(l-d)?[new pt(l,1-u),new pt(d,1-m),new pt(g,1-S),new pt(b,1-y)]:[new pt(h,1-u),new pt(p,1-m),new pt(_,1-S),new pt(v,1-y)]}};function ox(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,r=i.length;n<r;n++){let o=i[n];e.shapes.push(o.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var ar=class i extends ba{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],o=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,o,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var Na=class i extends ba{constructor(t=1,e=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],r=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,r,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},gn=class i extends ui{constructor(t=1,e=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:r};let o=t/2,l=e/2,h=Math.floor(n),u=Math.floor(r),d=h+1,p=u+1,m=t/h,g=e/u,_=[],S=[],b=[],v=[];for(let y=0;y<p;y++){let E=y*g-l;for(let I=0;I<d;I++){let w=I*m-o;S.push(w,-E,0),b.push(0,0,1),v.push(I/h),v.push(1-y/u)}}for(let y=0;y<u;y++)for(let E=0;E<h;E++){let I=E+d*y,w=E+d*(y+1),N=E+1+d*(y+1),R=E+1+d*y;_.push(I,w,R),_.push(w,N,R)}this.setIndex(_),this.setAttribute("position",new Ee(S,3)),this.setAttribute("normal",new Ee(b,3)),this.setAttribute("uv",new Ee(v,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var Da=class i extends ui{constructor(t=new Cs([new pt(0,.5),new pt(-.5,-.5),new pt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],r=[],o=[],l=[],h=0,u=0;if(Array.isArray(t)===!1)d(t);else for(let p=0;p<t.length;p++)d(t[p]),this.addGroup(h,u,p),h+=u,u=0;this.setIndex(n),this.setAttribute("position",new Ee(r,3)),this.setAttribute("normal",new Ee(o,3)),this.setAttribute("uv",new Ee(l,2));function d(p){let m=r.length/3,g=p.extractPoints(e),_=g.shape,S=g.holes;En.isClockWise(_)===!1&&(_=_.reverse());for(let v=0,y=S.length;v<y;v++){let E=S[v];En.isClockWise(E)===!0&&(S[v]=E.reverse())}let b=En.triangulateShape(_,S);for(let v=0,y=S.length;v<y;v++){let E=S[v];_=_.concat(E)}for(let v=0,y=_.length;v<y;v++){let E=_[v];r.push(E.x,E.y,0),o.push(0,0,1),l.push(E.x,E.y)}for(let v=0,y=b.length;v<y;v++){let E=b[v],I=E[0]+m,w=E[1]+m,N=E[2]+m;n.push(I,w,N),u+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return ax(e,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let l=e[t.shapes[r]];n.push(l)}return new i(n,t.curveSegments)}};function ax(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let r=i[e];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t}var nn=class i extends ui{constructor(t=1,e=32,n=16,r=0,o=Math.PI*2,l=0,h=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:r,phiLength:o,thetaStart:l,thetaLength:h},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let u=Math.min(l+h,Math.PI),d=0,p=[],m=new z,g=new z,_=[],S=[],b=[],v=[];for(let y=0;y<=n;y++){let E=[],I=y/n,w=l+I*h,N=t*Math.cos(w),R=Math.sqrt(t*t-N*N),M=0;y===0&&l===0?M=.5/e:y===n&&u===Math.PI&&(M=-.5/e);for(let C=0;C<=e;C++){let F=C/e,U=r+F*o;m.x=-R*Math.cos(U),m.y=N,m.z=R*Math.sin(U),S.push(m.x,m.y,m.z),g.copy(m).normalize(),b.push(g.x,g.y,g.z),v.push(F+M,1-I),E.push(d++)}p.push(E)}for(let y=0;y<n;y++)for(let E=0;E<e;E++){let I=p[y][E+1],w=p[y][E],N=p[y+1][E],R=p[y+1][E+1];(y!==0||l>0)&&_.push(I,w,R),(y!==n-1||u<Math.PI)&&_.push(w,N,R)}this.setIndex(_),this.setAttribute("position",new Ee(S,3)),this.setAttribute("normal",new Ee(b,3)),this.setAttribute("uv",new Ee(v,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Ua=class i extends ui{constructor(t=1,e=.4,n=12,r=48,o=Math.PI*2,l=0,h=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:r,arc:o,thetaStart:l,thetaLength:h},n=Math.floor(n),r=Math.floor(r);let u=[],d=[],p=[],m=[],g=new z,_=new z,S=new z;for(let b=0;b<=n;b++){let v=l+b/n*h;for(let y=0;y<=r;y++){let E=y/r*o;_.x=(t+e*Math.cos(v))*Math.cos(E),_.y=(t+e*Math.cos(v))*Math.sin(E),_.z=e*Math.sin(v),d.push(_.x,_.y,_.z),g.x=t*Math.cos(E),g.y=t*Math.sin(E),S.subVectors(_,g).normalize(),p.push(S.x,S.y,S.z),m.push(y/r),m.push(b/n)}}for(let b=1;b<=n;b++)for(let v=1;v<=r;v++){let y=(r+1)*b+v-1,E=(r+1)*(b-1)+v-1,I=(r+1)*(b-1)+v,w=(r+1)*b+v;u.push(y,E,w),u.push(E,I,w)}this.setIndex(u),this.setAttribute("position",new Ee(d,3)),this.setAttribute("normal",new Ee(p,3)),this.setAttribute("uv",new Ee(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function gr(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let r=i[e][n];if(dm(r))r.isRenderTargetTexture?(re("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=r.clone();else if(Array.isArray(r))if(dm(r[0])){let o=[];for(let l=0,h=r.length;l<h;l++)o[l]=r[l].clone();t[e][n]=o}else t[e][n]=r.slice();else t[e][n]=r}}return t}function Si(i){let t={};for(let e=0;e<i.length;e++){let n=gr(i[e]);for(let r in n)t[r]=n[r]}return t}function dm(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function lx(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function rf(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Me.workingColorSpace}var hs={clone:gr,merge:Si},cx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,hx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,$e=class extends es{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=cx,this.fragmentShader=hx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=gr(t.uniforms),this.uniformsGroups=lx(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let r in this.uniforms){let l=this.uniforms[r].value;l&&l.isTexture?e.uniforms[r]={type:"t",value:l.toJSON(t).uuid}:l&&l.isColor?e.uniforms[r]={type:"c",value:l.getHex()}:l&&l.isVector2?e.uniforms[r]={type:"v2",value:l.toArray()}:l&&l.isVector3?e.uniforms[r]={type:"v3",value:l.toArray()}:l&&l.isVector4?e.uniforms[r]={type:"v4",value:l.toArray()}:l&&l.isMatrix3?e.uniforms[r]={type:"m3",value:l.toArray()}:l&&l.isMatrix4?e.uniforms[r]={type:"m4",value:l.toArray()}:e.uniforms[r]={value:l}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let r=t.uniforms[n];switch(this.uniforms[n]={},r.type){case"t":this.uniforms[n].value=e[r.value]||null;break;case"c":this.uniforms[n].value=new ne().setHex(r.value);break;case"v2":this.uniforms[n].value=new pt().fromArray(r.value);break;case"v3":this.uniforms[n].value=new z().fromArray(r.value);break;case"v4":this.uniforms[n].value=new ze().fromArray(r.value);break;case"m3":this.uniforms[n].value=new ce().fromArray(r.value);break;case"m4":this.uniforms[n].value=new Ie().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},lo=class extends $e{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},rs=class extends es{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ne(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ne(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Jh,this.normalScale=new pt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var jc=class extends es{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Xm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Qc=class extends es{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function qr(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Tc(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Ps=class{constructor(t,e,n,r){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,r=e[n],o=e[n-1];i:{t:{let l;e:{n:if(!(t<r)){for(let h=n+2;;){if(r===void 0){if(t<o)break n;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===h)break;if(o=r,r=e[++n],t<r)break t}l=e.length;break e}if(!(t>=o)){let h=e[1];t<h&&(n=2,o=h);for(let u=n-2;;){if(o===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===u)break;if(r=o,o=e[--n-1],t>=o)break t}l=n,n=0;break e}break i}for(;n<l;){let h=n+l>>>1;t<e[h]?l=h:n=h+1}if(r=e[n],o=e[n-1],o===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,o,r)}return this.interpolate_(n,o,t,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,r=this.valueSize,o=t*r;for(let l=0;l!==r;++l)e[l]=n[o+l];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},th=class extends Ps{constructor(t,e,n,r){super(t,e,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:bd,endingEnd:bd}}intervalChanged_(t,e,n){let r=this.parameterPositions,o=t-2,l=t+1,h=r[o],u=r[l];if(h===void 0)switch(this.getSettings_().endingStart){case wd:o=t,h=2*e-n;break;case Td:o=r.length-2,h=e+r[o]-r[o+1];break;default:o=t,h=n}if(u===void 0)switch(this.getSettings_().endingEnd){case wd:l=t,u=2*n-e;break;case Td:l=1,u=n+r[1]-r[0];break;default:l=t-1,u=e}let d=(n-e)*.5,p=this.valueSize;this._weightPrev=d/(e-h),this._weightNext=d/(u-n),this._offsetPrev=o*p,this._offsetNext=l*p}interpolate_(t,e,n,r){let o=this.resultBuffer,l=this.sampleValues,h=this.valueSize,u=t*h,d=u-h,p=this._offsetPrev,m=this._offsetNext,g=this._weightPrev,_=this._weightNext,S=(n-e)/(r-e),b=S*S,v=b*S,y=-g*v+2*g*b-g*S,E=(1+g)*v+(-1.5-2*g)*b+(-.5+g)*S+1,I=(-1-_)*v+(1.5+_)*b+.5*S,w=_*v-_*b;for(let N=0;N!==h;++N)o[N]=y*l[p+N]+E*l[d+N]+I*l[u+N]+w*l[m+N];return o}},eh=class extends Ps{constructor(t,e,n,r){super(t,e,n,r)}interpolate_(t,e,n,r){let o=this.resultBuffer,l=this.sampleValues,h=this.valueSize,u=t*h,d=u-h,p=(n-e)/(r-e),m=1-p;for(let g=0;g!==h;++g)o[g]=l[d+g]*m+l[u+g]*p;return o}},ih=class extends Ps{constructor(t,e,n,r){super(t,e,n,r)}interpolate_(t){return this.copySampleValue_(t-1)}},nh=class extends Ps{interpolate_(t,e,n,r){let o=this.resultBuffer,l=this.sampleValues,h=this.valueSize,u=t*h,d=u-h,p=this.inTangents,m=this.outTangents;if(!p||!m){let S=(n-e)/(r-e),b=1-S;for(let v=0;v!==h;++v)o[v]=l[d+v]*b+l[u+v]*S;return o}let g=h*2,_=t-1;for(let S=0;S!==h;++S){let b=l[d+S],v=l[u+S],y=_*g+S*2,E=m[y],I=m[y+1],w=t*g+S*2,N=p[w],R=p[w+1],M=dx(n,e,E,N,r);o[S]=cg(M,b,I,R,v)}return o}};function cg(i,t,e,n,r){let o=1-i;return o*o*o*t+3*o*o*i*e+3*o*i*i*n+i*i*i*r}function ux(i,t,e,n,r){let o=1-i;return 3*o*o*(e-t)+6*o*i*(n-e)+3*i*i*(r-n)}function dx(i,t,e,n,r){let o=(i-t)/(r-t);for(let l=0;l<8;l++){let h=cg(o,t,e,n,r)-i;if(Math.abs(h)<1e-10)break;let u=ux(o,t,e,n,r);if(Math.abs(u)<1e-10)break;o=Math.max(0,Math.min(1,o-h/u))}return o}var Xi=class{constructor(t,e,n,r){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=qr(e,this.TimeBufferType),this.values=qr(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:qr(t.times,Array),values:qr(t.values,Array)};let r=t.getInterpolation();r!==t.DefaultInterpolation&&(n.interpolation=r),Tc(t.settings)&&(n.settings={inTangents:qr(t.settings.inTangents,Array),outTangents:qr(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new ih(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new eh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new th(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new nh(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case oa:e=this.InterpolantFactoryMethodDiscrete;break;case kc:e=this.InterpolantFactoryMethodLinear;break;case Pc:e=this.InterpolantFactoryMethodSmooth;break;case Sd:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return re("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return oa;case this.InterpolantFactoryMethodLinear:return kc;case this.InterpolantFactoryMethodSmooth:return Pc;case this.InterpolantFactoryMethodBezier:return Sd}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,r=e.length;n!==r;++n)e[n]+=t;Tc(this.settings)&&(fm(this.settings.inTangents,t),fm(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,r=e.length;n!==r;++n)e[n]*=t;Tc(this.settings)&&(pm(this.settings.inTangents,t),pm(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,r=n.length,o=0,l=r-1;for(;o!==r&&n[o]<t;)++o;for(;l!==-1&&n[l]>e;)--l;if(++l,o!==0||l!==r){o>=l&&(l=Math.max(l,1),o=l-1);let h=this.getValueSize();this.times=n.slice(o,l),this.values=this.values.slice(o*h,l*h)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(ee("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,r=this.values,o=n.length;o===0&&(ee("KeyframeTrack: Track is empty.",this),t=!1);let l=null;for(let h=0;h!==o;h++){let u=n[h];if(typeof u=="number"&&isNaN(u)){ee("KeyframeTrack: Time is not a valid number.",this,h,u),t=!1;break}if(l!==null&&l>u){ee("KeyframeTrack: Out of order keys.",this,h,u,l),t=!1;break}l=u}if(r!==void 0&&Q0(r))for(let h=0,u=r.length;h!==u;++h){let d=r[h];if(isNaN(d)){ee("KeyframeTrack: Value is not a valid number.",this,h,d),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===Pc,o=t.length-1,l=1;for(let h=1;h<o;++h){let u=!1,d=t[h],p=t[h+1];if(d!==p&&(h!==1||d!==t[0]))if(r)u=!0;else{let m=h*n,g=m-n,_=m+n;for(let S=0;S!==n;++S){let b=e[m+S];if(b!==e[g+S]||b!==e[_+S]){u=!0;break}}}if(u){if(h!==l){t[l]=t[h];let m=h*n,g=l*n;for(let _=0;_!==n;++_)e[g+_]=e[m+_]}++l}}if(o>0){t[l]=t[o];for(let h=o*n,u=l*n,d=0;d!==n;++d)e[u+d]=e[h+d];++l}return l!==t.length?(this.times=t.slice(0,l),this.values=e.slice(0,l*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,r=new n(this.name,t,e);return r.createInterpolant=this.createInterpolant,Tc(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};function fm(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function pm(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Xi.prototype.ValueTypeName="";Xi.prototype.TimeBufferType=Float32Array;Xi.prototype.ValueBufferType=Float32Array;Xi.prototype.DefaultInterpolation=kc;var Rs=class extends Xi{constructor(t,e,n){super(t,e,n)}};Rs.prototype.ValueTypeName="bool";Rs.prototype.ValueBufferType=Array;Rs.prototype.DefaultInterpolation=oa;Rs.prototype.InterpolantFactoryMethodLinear=void 0;Rs.prototype.InterpolantFactoryMethodSmooth=void 0;var sh=class extends Xi{constructor(t,e,n,r){super(t,e,n,r)}};sh.prototype.ValueTypeName="color";var rh=class extends Xi{constructor(t,e,n,r){super(t,e,n,r)}};rh.prototype.ValueTypeName="number";var oh=class extends Ps{constructor(t,e,n,r){super(t,e,n,r)}interpolate_(t,e,n,r){let o=this.resultBuffer,l=this.sampleValues,h=this.valueSize,u=(n-e)/(r-e),d=t*h;for(let p=d+h;d!==p;d+=4)en.slerpFlat(o,0,l,d-h,l,d,u);return o}},Oa=class extends Xi{constructor(t,e,n,r){super(t,e,n,r)}InterpolantFactoryMethodLinear(t){return new oh(this.times,this.values,this.getValueSize(),t)}};Oa.prototype.ValueTypeName="quaternion";Oa.prototype.InterpolantFactoryMethodSmooth=void 0;var Ls=class extends Xi{constructor(t,e,n){super(t,e,n)}};Ls.prototype.ValueTypeName="string";Ls.prototype.ValueBufferType=Array;Ls.prototype.DefaultInterpolation=oa;Ls.prototype.InterpolantFactoryMethodLinear=void 0;Ls.prototype.InterpolantFactoryMethodSmooth=void 0;var ah=class extends Xi{constructor(t,e,n,r){super(t,e,n,r)}};ah.prototype.ValueTypeName="vector";var lh=class{constructor(t,e,n){let r=this,o=!1,l=0,h=0,u,d=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(p){h++,o===!1&&r.onStart!==void 0&&r.onStart(p,l,h),o=!0},this.itemEnd=function(p){l++,r.onProgress!==void 0&&r.onProgress(p,l,h),l===h&&(o=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(p){r.onError!==void 0&&r.onError(p)},this.resolveURL=function(p){return p=p.normalize("NFC"),u?u(p):p},this.setURLModifier=function(p){return u=p,this},this.addHandler=function(p,m){return d.push(p,m),this},this.removeHandler=function(p){let m=d.indexOf(p);return m!==-1&&d.splice(m,2),this},this.getHandler=function(p){for(let m=0,g=d.length;m<g;m+=2){let _=d[m],S=d[m+1];if(_.global&&(_.lastIndex=0),_.test(p))return S}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},hg=new lh,ch=class{constructor(t){this.manager=t!==void 0?t:hg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(r,o){n.load(t,r,e,o)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};ch.DEFAULT_MATERIAL_NAME="__DEFAULT";var co=class extends Ci{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ne(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Fa=class extends co{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ci.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ne(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Md=new Ie,mm=new z,gm=new z,Ba=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new pt(512,512),this.mapType=Ui,this.map=null,this.mapPass=null,this.matrix=new Ie,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Es,this._frameExtents=new pt(1,1),this._viewportCount=1,this._viewports=[new ze(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;mm.setFromMatrixPosition(t.matrixWorld),e.position.copy(mm),gm.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(gm),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,r){Md.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Md,t.coordinateSystem,t.reversedDepth);let o=this._frameExtents,l=r?r.z/o.x:1,h=r?r.w/o.y:1,u=r?r.x/o.x:0,d=r?r.y/o.y:0;t.coordinateSystem===jr||t.reversedDepth?e.set(.5*l,0,0,.5*l+u,0,.5*h,0,.5*h+d,0,0,1,0,0,0,0,1):e.set(.5*l,0,0,.5*l+u,0,.5*h,0,.5*h+d,0,0,.5,.5,0,0,0,1),e.multiply(Md)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Ec=new z,Ac=new en,bn=new z,za=class extends Ci{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ie,this.projectionMatrix=new Ie,this.projectionMatrixInverse=new Ie,this.coordinateSystem=Qi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Ec,Ac,bn),bn.x===1&&bn.y===1&&bn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ec,Ac,bn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let r=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Ec,Ac,bn),bn.x===1&&bn.y===1&&bn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ec,Ac,bn.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},ws=new z,_m=new pt,vm=new pt,Mi=class extends za{constructor(t=50,e=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=to*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(ia*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return to*2*Math.atan(Math.tan(ia*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ws.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ws.x,ws.y).multiplyScalar(-t/ws.z),ws.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ws.x,ws.y).multiplyScalar(-t/ws.z)}getViewSize(t,e){return this.getViewBounds(t,_m,vm),e.subVectors(vm,_m)}setViewOffset(t,e,n,r,o,l){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=r,this.view.width=o,this.view.height=l,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(ia*.5*this.fov)/this.zoom,n=2*e,r=this.aspect*n,o=-.5*r,l=this.view;if(this.view!==null&&this.view.enabled){let u=l.fullWidth,d=l.fullHeight;o+=l.offsetX*r/u,e-=l.offsetY*n/d,r*=l.width/u,n*=l.height/d}let h=this.filmOffset;h!==0&&(o+=t*h/this.getFilmWidth()),this.projectionMatrix.makePerspective(o,o+r,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Rd=class extends Ba{constructor(){super(new Mi(90,1,.5,500)),this.isPointLightShadow=!0}},ka=class extends co{constructor(t,e,n=0,r=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=r,this.shadow=new Rd}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},lr=class extends za{constructor(t=-1,e=1,n=1,r=-1,o=.1,l=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=r,this.near=o,this.far=l,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,r,o,l){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=r,this.view.width=o,this.view.height=l,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,o=n-t,l=n+t,h=r+e,u=r-e;if(this.view!==null&&this.view.enabled){let d=(this.right-this.left)/this.view.fullWidth/this.zoom,p=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=d*this.view.offsetX,l=o+d*this.view.width,h-=p*this.view.offsetY,u=h-p*this.view.height}this.projectionMatrix.makeOrthographic(o,l,h,u,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Ld=class extends Ba{constructor(){super(new lr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ho=class extends co{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ci.DEFAULT_UP),this.updateMatrix(),this.target=new Ci,this.shadow=new Ld}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Yr=-90,Jr=1,uo=class extends Ci{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Mi(Yr,Jr,t,e);r.layers=this.layers,this.add(r);let o=new Mi(Yr,Jr,t,e);o.layers=this.layers,this.add(o);let l=new Mi(Yr,Jr,t,e);l.layers=this.layers,this.add(l);let h=new Mi(Yr,Jr,t,e);h.layers=this.layers,this.add(h);let u=new Mi(Yr,Jr,t,e);u.layers=this.layers,this.add(u);let d=new Mi(Yr,Jr,t,e);d.layers=this.layers,this.add(d)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,r,o,l,h,u]=e;for(let d of e)this.remove(d);if(t===Qi)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),l.up.set(0,0,1),l.lookAt(0,-1,0),h.up.set(0,1,0),h.lookAt(0,0,1),u.up.set(0,1,0),u.lookAt(0,0,-1);else if(t===jr)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),l.up.set(0,0,-1),l.lookAt(0,-1,0),h.up.set(0,-1,0),h.lookAt(0,0,1),u.up.set(0,-1,0),u.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let d of e)this.add(d),d.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[o,l,h,u,d,p]=this.children,m=t.getRenderTarget(),g=t.getActiveCubeFace(),_=t.getActiveMipmapLevel(),S=t.xr.enabled;t.xr.enabled=!1;let b=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let v=!1;t.isWebGLRenderer===!0?v=t.state.buffers.depth.getReversed():v=t.reversedDepthBuffer,t.setRenderTarget(n,0,r),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,1,r),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,2,r),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(n,3,r),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(n,4,r),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,d),n.texture.mipmapsAutoUpdate=b,t.setRenderTarget(n,5,r),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,p),t.setRenderTarget(m,g,_),t.xr.enabled=S,n.texture.needsPMREMUpdate=!0}},hh=class extends Mi{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},cr=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=fx.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function fx(){this._document.hidden===!1&&this.reset()}var of="\\[\\]\\.:\\/",px=new RegExp("["+of+"]","g"),af="[^"+of+"]",mx="[^"+of.replace("\\.","")+"]",gx=/((?:WC+[\/:])*)/.source.replace("WC",af),_x=/(WCOD+)?/.source.replace("WCOD",mx),vx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",af),xx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",af),yx=new RegExp("^"+gx+_x+vx+xx+"$"),Mx=["material","materials","bones","map"],Cc=["__proto__","constructor","prototype"],Id=class{constructor(t,e,n){let r=n||Ve.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,r)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,o=n.length;r!==o;++r)n[r].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ve=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(px,"")}static parseTrackName(t){let e=yx.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let o=n.nodeName.substring(r+1);Mx.indexOf(o)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=o)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(o){for(let l=0;l<o.length;l++){let h=o[l];if(h.name===e||h.uuid===e)return h;let u=n(h.children);if(u)return u}return null},r=n(t.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let r=0,o=n.length;r!==o;++r)t[e++]=n[r]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let r=0,o=n.length;r!==o;++r)n[r]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let r=0,o=n.length;r!==o;++r)n[r]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let r=0,o=n.length;r!==o;++r)n[r]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,r=e.propertyName,o=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){re("PropertyBinding: No target node found for track: "+this.path+".");return}if(Cc.includes(n)||Cc.includes(e.objectIndex)||Cc.includes(r)||Cc.includes(o)){ee("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let d=e.objectIndex;switch(n){case"materials":if(!t.material){ee("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){ee("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){ee("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let p=0;p<t.length;p++)if(t[p].name===d){d=p;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){ee("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){ee("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){ee("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(d!==void 0){if(t[d]===void 0){ee("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[d]}}let l=t[r];if(l===void 0){let d=e.nodeName;ee("PropertyBinding: Trying to update property for track: "+d+"."+r+" but it wasn't found.",t);return}let h=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?h=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(h=this.Versioning.MatrixWorldNeedsUpdate);let u=this.BindingType.Direct;if(o!==void 0){if(r==="morphTargetInfluences"){if(!t.geometry){ee("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){ee("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[o]!==void 0&&(o=t.morphTargetDictionary[o])}if(l[o]===void 0){ee("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}u=this.BindingType.ArrayElement,this.resolvedProperty=l,this.propertyIndex=o}else l.fromArray!==void 0&&l.toArray!==void 0?(u=this.BindingType.HasFromToArray,this.resolvedProperty=l):Array.isArray(l)?(u=this.BindingType.EntireArray,this.resolvedProperty=l):this.propertyName=r;this.getValue=this.GetterByBindingType[u],this.setValue=this.SetterByBindingTypeAndVersioning[u][h]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ve.Composite=Id;Ve.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ve.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ve.prototype.GetterByBindingType=[Ve.prototype._getValue_direct,Ve.prototype._getValue_array,Ve.prototype._getValue_arrayElement,Ve.prototype._getValue_toArray];Ve.prototype.SetterByBindingTypeAndVersioning=[[Ve.prototype._setValue_direct,Ve.prototype._setValue_direct_setNeedsUpdate,Ve.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ve.prototype._setValue_array,Ve.prototype._setValue_array_setNeedsUpdate,Ve.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ve.prototype._setValue_arrayElement,Ve.prototype._setValue_arrayElement_setNeedsUpdate,Ve.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ve.prototype._setValue_fromArray,Ve.prototype._setValue_fromArray_setNeedsUpdate,Ve.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var tw=new Float32Array(1);var xm=new Ie,Ga=class{constructor(t,e,n=0,r=1/0){this.ray=new _a(t,e),this.near=n,this.far=r,this.camera=null,this.layers=new io,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):ee("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return xm.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(xm),this}intersectObject(t,e=!0,n=[]){return Nd(t,this,n,e),n.sort(ym),n}intersectObjects(t,e=!0,n=[]){for(let r=0,o=t.length;r<o;r++)Nd(t[r],this,n,e);return n.sort(ym),n}};function ym(i,t){return i.distance-t.distance}function Nd(i,t,e,n){let r=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(r=!1),r===!0&&n===!0){let o=i.children;for(let l=0,h=o.length;l<h;l++)Nd(o[l],t,e,!0)}}var Dd=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,r){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,r){let o=this.elements;return o[0]=t,o[2]=e,o[1]=n,o[3]=r,this}};function lf(i,t,e,n){let r=Sx(n);switch(e){case qd:return i*t;case mh:return i*t/r.components*r.byteLength;case gh:return i*t/r.components*r.byteLength;case Ds:return i*t*2/r.components*r.byteLength;case _h:return i*t*2/r.components*r.byteLength;case Yd:return i*t*3/r.components*r.byteLength;case vn:return i*t*4/r.components*r.byteLength;case vh:return i*t*4/r.components*r.byteLength;case $a:case Ka:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ja:case Qa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case yh:case Sh:return Math.max(i,16)*Math.max(t,8)/4;case xh:case Mh:return Math.max(i,8)*Math.max(t,8)/2;case bh:case wh:case Eh:case Ah:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Th:case tl:case Ch:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ph:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Rh:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Lh:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Ih:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Nh:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Dh:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Uh:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Oh:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Fh:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Bh:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case zh:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case kh:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Gh:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Vh:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Hh:case Wh:case Xh:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Zh:case qh:return Math.ceil(i/4)*Math.ceil(t/4)*8;case el:case Yh:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Sx(i){switch(i){case Ui:case Hd:return{byteLength:1,components:1};case mo:case Wd:case ai:return{byteLength:2,components:1};case fh:case ph:return{byteLength:2,components:4};case _n:case dh:case qi:return{byteLength:4,components:1};case Xd:case Zd:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?re("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Ig(){let i=null,t=!1,e=null,n=null;function r(o,l){n=i.requestAnimationFrame(r),e(o,l)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(r),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(o){e=o},setContext:function(o){i=o}}}function wx(i){let t=new WeakMap;function e(u,d){let p=u.array,m=u.usage,g=p.byteLength,_=i.createBuffer();i.bindBuffer(d,_),i.bufferData(d,p,m),u.onUploadCallback();let S;if(p instanceof Float32Array)S=i.FLOAT;else if(typeof Float16Array<"u"&&p instanceof Float16Array)S=i.HALF_FLOAT;else if(p instanceof Uint16Array)S=i.UNSIGNED_SHORT;else if(p instanceof Int16Array)S=i.SHORT;else if(p instanceof Uint32Array)S=i.UNSIGNED_INT;else if(p instanceof Int32Array)S=i.INT;else if(p instanceof Int8Array)S=i.BYTE;else if(p instanceof Uint8Array)S=i.UNSIGNED_BYTE;else if(p instanceof Uint8ClampedArray)S=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+p);return{buffer:_,type:S,bytesPerElement:p.BYTES_PER_ELEMENT,version:u.version,size:g}}function n(u,d,p){let m=d.array,g=d.updateRanges;if(i.bindBuffer(p,u),g.length===0)i.bufferSubData(p,0,m);else{g.sort(r);let _=0;for(let S=1;S<g.length;S++){let b=g[_],v=g[S];v.start<=b.start+b.count+1?b.count=Math.max(b.count,v.start+v.count-b.start):(++_,g[_]=v)}g.length=_+1;for(let S=0,b=g.length;S<b;S++){let v=g[S];i.bufferSubData(p,v.start*m.BYTES_PER_ELEMENT,m,v.start,v.count)}d.clearUpdateRanges()}d.onUploadCallback()}function r(u,d){return u.start-d.start}function o(u){return u.isInterleavedBufferAttribute&&(u=u.data),t.get(u)}function l(u){u.isInterleavedBufferAttribute&&(u=u.data);let d=t.get(u);d&&(i.deleteBuffer(d.buffer),t.delete(u))}function h(u,d){if(u.isInterleavedBufferAttribute&&(u=u.data),u.isGLBufferAttribute){let m=t.get(u);(!m||m.version<u.version)&&t.set(u,{buffer:u.buffer,type:u.type,bytesPerElement:u.elementSize,version:u.version});return}let p=t.get(u);if(p===void 0)t.set(u,e(u,d));else if(p.version<u.version){if(p.size!==u.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(p.buffer,u,d),p.version=u.version}}return{get:o,remove:l,update:h}}var Tx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ex=`#ifdef USE_ALPHAHASH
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
#endif`,Ax=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Cx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Px=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Rx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Lx=`#ifdef USE_AOMAP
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
#endif`,Ix=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Nx=`#ifdef USE_BATCHING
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
#endif`,Dx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ux=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ox=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Fx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Bx=`#ifdef USE_IRIDESCENCE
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
#endif`,zx=`#ifdef USE_BUMPMAP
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
#endif`,kx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Gx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Vx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Hx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Wx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Xx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Zx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,qx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Yx=`#define PI 3.141592653589793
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
} // validated`,Jx=`vec3 transformedNormal = objectNormal;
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
#endif`,$x=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Kx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,jx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Qx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ty="gl_FragColor = linearToOutputTexel( gl_FragColor );",ey=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,iy=`#ifdef USE_ENVMAP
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
#endif`,ny=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,sy=`#ifdef USE_ENVMAP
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
#endif`,ry=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,oy=`#ifdef USE_ENVMAP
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
#endif`,ay=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ly=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,cy=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,hy=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,uy=`#ifdef USE_GRADIENTMAP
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
}`,dy=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,fy=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,py=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,my=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,gy=`#ifdef USE_ANISOTROPY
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
#endif`,_y=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,vy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,xy=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,yy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,My=`PhysicalMaterial material;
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
#endif`,Sy=`uniform sampler2D dfgLUT;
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
}`,by=`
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
#endif`,wy=`#if defined( RE_IndirectDiffuse )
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
#endif`,Ty=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ey=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Ay=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Cy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Py=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ry=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ly=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Iy=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ny=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Dy=`#if defined( USE_POINTS_UV )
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
#endif`,Uy=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Oy=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Fy=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,By=`#if defined( USE_MORPHCOLORS )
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
#endif`,zy=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ky=`#ifdef USE_MORPHTARGETS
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
#endif`,Gy=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Vy=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Hy=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Wy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Xy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Zy=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,qy=`#ifdef USE_NORMALMAP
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
#endif`,Yy=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Jy=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,$y=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ky=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,jy=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Qy=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,tM=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,eM=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,iM=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,nM=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,sM=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,rM=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,oM=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,aM=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,lM=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,cM=`float getShadowMask() {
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
}`,hM=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,uM=`#ifdef USE_SKINNING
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
#endif`,dM=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,fM=`#ifdef USE_SKINNING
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
#endif`,pM=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,mM=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,gM=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,_M=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,vM=`#ifdef USE_TRANSMISSION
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
#endif`,xM=`#ifdef USE_TRANSMISSION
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
#endif`,yM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,MM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,SM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,bM=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,wM=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,TM=`uniform sampler2D t2D;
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
}`,EM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,AM=`uniform float backgroundBlurriness;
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
}`,CM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,PM=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,RM=`#include <common>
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
}`,LM=`#if DEPTH_PACKING == 3200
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
}`,IM=`#define DISTANCE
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
}`,NM=`#define DISTANCE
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
}`,DM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,UM=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,OM=`uniform float scale;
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
}`,FM=`uniform vec3 diffuse;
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
}`,BM=`#include <common>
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
}`,zM=`uniform vec3 diffuse;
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
}`,kM=`#define LAMBERT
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
}`,GM=`#define LAMBERT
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
}`,VM=`#define MATCAP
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
}`,HM=`#define MATCAP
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
}`,WM=`#define NORMAL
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
}`,XM=`#define NORMAL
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
}`,ZM=`#define PHONG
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
}`,qM=`#define PHONG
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
}`,YM=`#define STANDARD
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
}`,JM=`#define STANDARD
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
}`,$M=`#define TOON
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
}`,KM=`#define TOON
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
}`,jM=`uniform float size;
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
}`,QM=`uniform vec3 diffuse;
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
}`,t1=`#include <common>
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
}`,e1=`uniform vec3 color;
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
}`,i1=`uniform float rotation;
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
}`,n1=`uniform vec3 diffuse;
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
}`,_e={alphahash_fragment:Tx,alphahash_pars_fragment:Ex,alphamap_fragment:Ax,alphamap_pars_fragment:Cx,alphatest_fragment:Px,alphatest_pars_fragment:Rx,aomap_fragment:Lx,aomap_pars_fragment:Ix,batching_pars_vertex:Nx,batching_vertex:Dx,begin_vertex:Ux,beginnormal_vertex:Ox,bsdfs:Fx,iridescence_fragment:Bx,bumpmap_pars_fragment:zx,clipping_planes_fragment:kx,clipping_planes_pars_fragment:Gx,clipping_planes_pars_vertex:Vx,clipping_planes_vertex:Hx,color_fragment:Wx,color_pars_fragment:Xx,color_pars_vertex:Zx,color_vertex:qx,common:Yx,defaultnormal_vertex:Jx,displacementmap_pars_vertex:$x,displacementmap_vertex:Kx,emissivemap_fragment:jx,emissivemap_pars_fragment:Qx,colorspace_fragment:ty,colorspace_pars_fragment:ey,envmap_fragment:iy,envmap_common_pars_fragment:ny,envmap_pars_fragment:sy,envmap_pars_vertex:ry,envmap_physical_pars_fragment:gy,envmap_vertex:oy,fog_vertex:ay,fog_pars_vertex:ly,fog_fragment:cy,fog_pars_fragment:hy,gradientmap_pars_fragment:uy,lightmap_pars_fragment:dy,lights_lambert_fragment:fy,lights_lambert_pars_fragment:py,lights_pars_begin:my,lights_toon_fragment:_y,lights_toon_pars_fragment:vy,lights_phong_fragment:xy,lights_phong_pars_fragment:yy,lights_physical_fragment:My,lights_physical_pars_fragment:Sy,lights_fragment_begin:by,lights_fragment_maps:wy,lights_fragment_end:Ty,lightprobes_pars_fragment:Ey,logdepthbuf_fragment:Ay,logdepthbuf_pars_fragment:Cy,logdepthbuf_pars_vertex:Py,logdepthbuf_vertex:Ry,map_fragment:Ly,map_pars_fragment:Iy,map_particle_fragment:Ny,map_particle_pars_fragment:Dy,metalnessmap_fragment:Uy,metalnessmap_pars_fragment:Oy,morphinstance_vertex:Fy,morphcolor_vertex:By,morphnormal_vertex:zy,morphtarget_pars_vertex:ky,morphtarget_vertex:Gy,normal_fragment_begin:Vy,normal_fragment_maps:Hy,normal_pars_fragment:Wy,normal_pars_vertex:Xy,normal_vertex:Zy,normalmap_pars_fragment:qy,clearcoat_normal_fragment_begin:Yy,clearcoat_normal_fragment_maps:Jy,clearcoat_pars_fragment:$y,iridescence_pars_fragment:Ky,opaque_fragment:jy,packing:Qy,premultiplied_alpha_fragment:tM,project_vertex:eM,dithering_fragment:iM,dithering_pars_fragment:nM,roughnessmap_fragment:sM,roughnessmap_pars_fragment:rM,shadowmap_pars_fragment:oM,shadowmap_pars_vertex:aM,shadowmap_vertex:lM,shadowmask_pars_fragment:cM,skinbase_vertex:hM,skinning_pars_vertex:uM,skinning_vertex:dM,skinnormal_vertex:fM,specularmap_fragment:pM,specularmap_pars_fragment:mM,tonemapping_fragment:gM,tonemapping_pars_fragment:_M,transmission_fragment:vM,transmission_pars_fragment:xM,uv_pars_fragment:yM,uv_pars_vertex:MM,uv_vertex:SM,worldpos_vertex:bM,background_vert:wM,background_frag:TM,backgroundCube_vert:EM,backgroundCube_frag:AM,cube_vert:CM,cube_frag:PM,depth_vert:RM,depth_frag:LM,distance_vert:IM,distance_frag:NM,equirect_vert:DM,equirect_frag:UM,linedashed_vert:OM,linedashed_frag:FM,meshbasic_vert:BM,meshbasic_frag:zM,meshlambert_vert:kM,meshlambert_frag:GM,meshmatcap_vert:VM,meshmatcap_frag:HM,meshnormal_vert:WM,meshnormal_frag:XM,meshphong_vert:ZM,meshphong_frag:qM,meshphysical_vert:YM,meshphysical_frag:JM,meshtoon_vert:$M,meshtoon_frag:KM,points_vert:jM,points_frag:QM,shadow_vert:t1,shadow_frag:e1,sprite_vert:i1,sprite_frag:n1},rl=class extends Qe{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},r=[n,n,n,n,n,n];this.texture=new ya(r),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Rn(5,5,5),o=new $e({name:"CubemapFromEquirect",uniforms:gr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:_i,blending:os});o.uniforms.tEquirect.value=e;let l=new Fe(r,o),h=e.minFilter;return e.minFilter===pr&&(e.minFilter=Ei),new uo(1,10,this).update(t,l),e.minFilter=h,l.geometry.dispose(),l.material.dispose(),this}clear(t,e=!0,n=!0,r=!0){let o=t.getRenderTarget();for(let l=0;l<6;l++)t.setRenderTarget(this,l),t.clear(e,n,r);t.setRenderTarget(o)}},Qh=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new uo(1,10,null),this._boxMesh=new Fe(new Rn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===as||t.mapping===Ns?(this._cubemapMaterial===null&&(this._cubemapMaterial=dg(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=ug(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let r=this._boxMesh,o=this._cubeCamera;r.material=n,o.renderTarget=t,o.activeMipmapLevel=e;let l=t.width>>e;t.viewport.set(0,0,l,l),o.update(this._renderer,r),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=dg(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ug(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function tu(i,t,e){return new rl(i,{minFilter:pr,generateMipmaps:t,type:ai,colorSpace:aa,depthBuffer:e})}function _o(i,t,e){return new $e({name:i,uniforms:t,vertexShader:_e.cube_vert,fragmentShader:e,side:_i,blending:os,depthTest:!1,depthWrite:!1})}function ug(i){return _o(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function dg(i){return _o(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var s1=256,fg=256,r1=512,uf=class{constructor(t){this._cubeMapGenerator=new Qh(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let r=e*9-1,o=(r<0?Math.max(r+1,0):Math.pow(2,r))/64,l=Math.min(Math.max(il(6/o),16),s1),h=Math.min(2*l,fg),u=2/h,d=2/l,p=Math.max(Math.sqrt(Math.max(o*o-d*d/3-u*u/6,0)),.25*d);n!==null&&n.width!==l&&(n.dispose(),n=null),n===null&&(n=tu(l,!1,!1),n.texture.minFilter=Ei);let m=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=o1());let g=this._blurMaterial.uniforms;return g.envMap.value=m.texture,g.falloff.value=-.5/(p*p),g.level.value=Math.log2(m.width/h),g.sourceSize.value=h,g.radius.value=l>16?Math.ceil(4*p/u):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,r=t.mapping===as||t.mapping===Ns?e[0].width||e[0].image.width:e.width/8,o=Math.min(Math.max(il(r),fg),r1);return this._sourceTarget!==null&&this._sourceTarget.width!==o&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=tu(o,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function o1(){return _o("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Ft={common:{diffuse:{value:new ne(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ce},alphaMap:{value:null},alphaMapTransform:{value:new ce},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ce}},envmap:{envMap:{value:null},envMapRotation:{value:new ce},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ce}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ce}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ce},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ce},normalScale:{value:new pt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ce},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ce}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ce}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ce}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ne(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new ne(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ce},alphaTest:{value:0},uvTransform:{value:new ce}},sprite:{diffuse:{value:new ne(16777215)},opacity:{value:1},center:{value:new pt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ce},alphaMap:{value:null},alphaMapTransform:{value:new ce},alphaTest:{value:0}}},Dn={basic:{uniforms:Si([Ft.common,Ft.specularmap,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.fog]),vertexShader:_e.meshbasic_vert,fragmentShader:_e.meshbasic_frag},lambert:{uniforms:Si([Ft.common,Ft.specularmap,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.fog,Ft.lights,{emissive:{value:new ne(0)},envMapIntensity:{value:1}}]),vertexShader:_e.meshlambert_vert,fragmentShader:_e.meshlambert_frag},phong:{uniforms:Si([Ft.common,Ft.specularmap,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.fog,Ft.lights,{emissive:{value:new ne(0)},specular:{value:new ne(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:_e.meshphong_vert,fragmentShader:_e.meshphong_frag},standard:{uniforms:Si([Ft.common,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.roughnessmap,Ft.metalnessmap,Ft.fog,Ft.lights,{emissive:{value:new ne(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:_e.meshphysical_vert,fragmentShader:_e.meshphysical_frag},toon:{uniforms:Si([Ft.common,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.gradientmap,Ft.fog,Ft.lights,{emissive:{value:new ne(0)}}]),vertexShader:_e.meshtoon_vert,fragmentShader:_e.meshtoon_frag},matcap:{uniforms:Si([Ft.common,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.fog,{matcap:{value:null}}]),vertexShader:_e.meshmatcap_vert,fragmentShader:_e.meshmatcap_frag},points:{uniforms:Si([Ft.points,Ft.fog]),vertexShader:_e.points_vert,fragmentShader:_e.points_frag},dashed:{uniforms:Si([Ft.common,Ft.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:_e.linedashed_vert,fragmentShader:_e.linedashed_frag},depth:{uniforms:Si([Ft.common,Ft.displacementmap]),vertexShader:_e.depth_vert,fragmentShader:_e.depth_frag},normal:{uniforms:Si([Ft.common,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,{opacity:{value:1}}]),vertexShader:_e.meshnormal_vert,fragmentShader:_e.meshnormal_frag},sprite:{uniforms:Si([Ft.sprite,Ft.fog]),vertexShader:_e.sprite_vert,fragmentShader:_e.sprite_frag},background:{uniforms:{uvTransform:{value:new ce},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:_e.background_vert,fragmentShader:_e.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ce}},vertexShader:_e.backgroundCube_vert,fragmentShader:_e.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:_e.cube_vert,fragmentShader:_e.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:_e.equirect_vert,fragmentShader:_e.equirect_frag},distance:{uniforms:Si([Ft.common,Ft.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:_e.distance_vert,fragmentShader:_e.distance_frag},shadow:{uniforms:Si([Ft.lights,Ft.fog,{color:{value:new ne(0)},opacity:{value:1}}]),vertexShader:_e.shadow_vert,fragmentShader:_e.shadow_frag}};Dn.physical={uniforms:Si([Dn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ce},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ce},clearcoatNormalScale:{value:new pt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ce},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ce},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ce},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ce},sheen:{value:0},sheenColor:{value:new ne(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ce},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ce},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ce},transmissionSamplerSize:{value:new pt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ce},attenuationDistance:{value:0},attenuationColor:{value:new ne(0)},specularColor:{value:new ne(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ce},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ce},anisotropyVector:{value:new pt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ce}}]),vertexShader:_e.meshphysical_vert,fragmentShader:_e.meshphysical_frag};var Kh={r:0,b:0,g:0},a1=new Ie,Ng=new ce;Ng.set(-1,0,0,0,1,0,0,0,1);function l1(i,t,e,n,r,o){let l=new ne(0),h=r===!0?0:1,u,d,p=null,m=0,g=null,_=new WeakMap,S=null;function b(N){let R=N.isScene===!0?N.background:null;if(R&&R.isTexture){let M=R.mapping;(M===as||M===Ns||M===Ya||M===Ja)&&N.backgroundBlurriness>0&&R.isPMREMTexture===!1?R=v(N):R=t.get(R)}return R}function v(N){let R=N.background,M=_.get(N);M===void 0&&(M={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){M.texture.removeEventListener("dispose",M.onTextureDispose),M.texture=null,M.renderTarget.dispose(),M.renderTarget=null}},_.set(N,M));let C=N.backgroundBlurriness;if(M.texture!==R||M.version!==R.pmremVersion||M.blurriness!==C){let F=R.image;if(!(F&&(R.isCubeTexture===!0?F.length===6&&F.includes(void 0)===!1:F.height>0)))return null;S===null&&(S=new uf(i)),M.renderTarget=S.fromTexture(R,C,M.renderTarget),M.texture!==R&&(M.texture!==null&&M.texture.removeEventListener("dispose",M.onTextureDispose),R.addEventListener("dispose",M.onTextureDispose),M.texture=R),M.version=R.pmremVersion,M.blurriness=C}return M.renderTarget.texture}function y(N){let R=!1,M=b(N);M===null?I(l,h):M&&M.isColor&&(I(M,1),R=!0);let C=i.xr.getEnvironmentBlendMode();C==="additive"?e.buffers.color.setClear(0,0,0,1,o):C==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,o),(i.autoClear||R)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function E(N,R){let M=b(R);M&&M.isCubeTexture?(d===void 0&&(d=new Fe(new Rn(1,1,1),new $e({name:"BackgroundCubeMaterial",uniforms:gr(Dn.backgroundCube.uniforms),vertexShader:Dn.backgroundCube.vertexShader,fragmentShader:Dn.backgroundCube.fragmentShader,side:_i,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),d.geometry.deleteAttribute("normal"),d.geometry.deleteAttribute("uv"),d.onBeforeRender=function(C,F,U){this.matrixWorld.copyPosition(U.matrixWorld)},Object.defineProperty(d.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(d)),d.material.uniforms.envMap.value=M,d.material.uniforms.backgroundBlurriness.value=R.backgroundBlurriness,d.material.uniforms.backgroundIntensity.value=R.backgroundIntensity,d.material.uniforms.backgroundRotation.value.setFromMatrix4(a1.makeRotationFromEuler(R.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&d.material.uniforms.backgroundRotation.value.premultiply(Ng),d.material.toneMapped=Me.getTransfer(M.colorSpace)!==Le,(p!==M||m!==M.version||g!==i.toneMapping)&&(d.material.needsUpdate=!0,p=M,m=M.version,g=i.toneMapping),d.layers.enableAll(),N.unshift(d,d.geometry,d.material,0,0,null)):M&&M.isTexture&&(u===void 0&&(u=new Fe(new gn(2,2),new $e({name:"BackgroundMaterial",uniforms:gr(Dn.background.uniforms),vertexShader:Dn.background.vertexShader,fragmentShader:Dn.background.fragmentShader,side:Is,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),Object.defineProperty(u.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(u)),u.material.uniforms.t2D.value=M,u.material.uniforms.backgroundIntensity.value=R.backgroundIntensity,u.material.toneMapped=Me.getTransfer(M.colorSpace)!==Le,M.matrixAutoUpdate===!0&&M.updateMatrix(),u.material.uniforms.uvTransform.value.copy(M.matrix),(p!==M||m!==M.version||g!==i.toneMapping)&&(u.material.needsUpdate=!0,p=M,m=M.version,g=i.toneMapping),u.layers.enableAll(),N.unshift(u,u.geometry,u.material,0,0,null))}function I(N,R){N.getRGB(Kh,rf(i)),e.buffers.color.setClear(Kh.r,Kh.g,Kh.b,R,o)}function w(){d!==void 0&&(d.geometry.dispose(),d.material.dispose(),d=void 0),u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),_=new WeakMap,S!==null&&(S.dispose(),S=null)}return{getClearColor:function(){return l},setClearColor:function(N,R=1){l.set(N),h=R,I(l,h)},getClearAlpha:function(){return h},setClearAlpha:function(N){h=N,I(l,h)},render:y,addToRenderList:E,dispose:w}}function c1(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=g(null),o=r,l=!1;function h(H,X,V,Z,et){let Y=!1,K=m(H,Z,V,X);o!==K&&(o=K,d(o.object)),Y=_(H,Z,V,et),Y&&S(H,Z,V,et),et!==null&&t.update(et,i.ELEMENT_ARRAY_BUFFER),(Y||l)&&(l=!1,w(H,X,V,Z),et!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(et).buffer))}function u(){return i.createVertexArray()}function d(H){return i.bindVertexArray(H)}function p(H){return i.deleteVertexArray(H)}function m(H,X,V,Z){let et=Z.wireframe===!0,Y=n[X.id];Y===void 0&&(Y={},n[X.id]=Y);let K=H.isInstancedMesh===!0?H.id:0,J=Y[K];J===void 0&&(J={},Y[K]=J);let it=J[V.id];it===void 0&&(it={},J[V.id]=it);let ht=it[et];return ht===void 0&&(ht=g(u()),it[et]=ht),ht}function g(H){let X=[],V=[],Z=[];for(let et=0;et<e;et++)X[et]=0,V[et]=0,Z[et]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:X,enabledAttributes:V,attributeDivisors:Z,object:H,attributes:{},index:null}}function _(H,X,V,Z){let et=o.attributes,Y=X.attributes,K=0,J=V.getAttributes();for(let it in J)if(J[it].location>=0){let xt=et[it],St=Y[it];if(St===void 0&&(it==="instanceMatrix"&&H.instanceMatrix&&(St=H.instanceMatrix),it==="instanceColor"&&H.instanceColor&&(St=H.instanceColor)),xt===void 0||xt.attribute!==St||St&&xt.data!==St.data)return!0;K++}return o.attributesNum!==K||o.index!==Z}function S(H,X,V,Z){let et={},Y=X.attributes,K=0,J=V.getAttributes();for(let it in J)if(J[it].location>=0){let xt=Y[it];xt===void 0&&(it==="instanceMatrix"&&H.instanceMatrix&&(xt=H.instanceMatrix),it==="instanceColor"&&H.instanceColor&&(xt=H.instanceColor));let St={};St.attribute=xt,xt&&xt.data&&(St.data=xt.data),et[it]=St,K++}o.attributes=et,o.attributesNum=K,o.index=Z}function b(){let H=o.newAttributes;for(let X=0,V=H.length;X<V;X++)H[X]=0}function v(H){y(H,0)}function y(H,X){let V=o.newAttributes,Z=o.enabledAttributes,et=o.attributeDivisors;V[H]=1,Z[H]===0&&(i.enableVertexAttribArray(H),Z[H]=1),et[H]!==X&&(i.vertexAttribDivisor(H,X),et[H]=X)}function E(){let H=o.newAttributes,X=o.enabledAttributes;for(let V=0,Z=X.length;V<Z;V++)X[V]!==H[V]&&(i.disableVertexAttribArray(V),X[V]=0)}function I(H,X,V,Z,et,Y,K){K===!0?i.vertexAttribIPointer(H,X,V,et,Y):i.vertexAttribPointer(H,X,V,Z,et,Y)}function w(H,X,V,Z){b();let et=Z.attributes,Y=V.getAttributes(),K=X.defaultAttributeValues;for(let J in Y){let it=Y[J];if(it.location>=0){let ht=et[J];if(ht===void 0&&(J==="instanceMatrix"&&H.instanceMatrix&&(ht=H.instanceMatrix),J==="instanceColor"&&H.instanceColor&&(ht=H.instanceColor)),ht!==void 0){let xt=ht.normalized,St=ht.itemSize,Bt=t.get(ht);if(Bt===void 0)continue;let tt=Bt.buffer,wt=Bt.type,zt=Bt.bytesPerElement,Jt=wt===i.INT||wt===i.UNSIGNED_INT||ht.gpuType===dh;if(ht.isInterleavedBufferAttribute){let Dt=ht.data,Yt=Dt.isInterleavedBuffer===!0?Dt.stride:Dt.itemSize,Ne=ht.offset;if(Dt.isInstancedInterleavedBuffer||Dt.isInstancedBufferAttribute){for(let $t=0;$t<it.locationSize;$t++)y(it.location+$t,Dt.meshPerAttribute);H.isInstancedMesh!==!0&&Z._maxInstanceCount===void 0&&(Z._maxInstanceCount=Dt.meshPerAttribute*Dt.count)}else for(let $t=0;$t<it.locationSize;$t++)v(it.location+$t);i.bindBuffer(i.ARRAY_BUFFER,tt);for(let $t=0;$t<it.locationSize;$t++)I(it.location+$t,St/it.locationSize,wt,xt,Yt*zt,(Ne+St/it.locationSize*$t)*zt,Jt)}else{if(ht.isInstancedBufferAttribute){for(let Dt=0;Dt<it.locationSize;Dt++)y(it.location+Dt,ht.meshPerAttribute);H.isInstancedMesh!==!0&&Z._maxInstanceCount===void 0&&(Z._maxInstanceCount=ht.meshPerAttribute*ht.count)}else for(let Dt=0;Dt<it.locationSize;Dt++)v(it.location+Dt);i.bindBuffer(i.ARRAY_BUFFER,tt);for(let Dt=0;Dt<it.locationSize;Dt++)I(it.location+Dt,St/it.locationSize,wt,xt,St*zt,St/it.locationSize*Dt*zt,Jt)}}else if(K!==void 0){let xt=K[J];if(xt!==void 0)switch(xt.length){case 2:i.vertexAttrib2fv(it.location,xt);break;case 3:i.vertexAttrib3fv(it.location,xt);break;case 4:i.vertexAttrib4fv(it.location,xt);break;default:i.vertexAttrib1fv(it.location,xt)}}}}E()}function N(){F();for(let H in n){let X=n[H];for(let V in X){let Z=X[V];for(let et in Z){let Y=Z[et];for(let K in Y)p(Y[K].object),delete Y[K];delete Z[et]}}delete n[H]}}function R(H){if(n[H.id]===void 0)return;let X=n[H.id];for(let V in X){let Z=X[V];for(let et in Z){let Y=Z[et];for(let K in Y)p(Y[K].object),delete Y[K];delete Z[et]}}delete n[H.id]}function M(H){for(let X in n){let V=n[X];for(let Z in V){let et=V[Z];if(et[H.id]===void 0)continue;let Y=et[H.id];for(let K in Y)p(Y[K].object),delete Y[K];delete et[H.id]}}}function C(H){for(let X in n){let V=n[X],Z=H.isInstancedMesh===!0?H.id:0,et=V[Z];if(et!==void 0){for(let Y in et){let K=et[Y];for(let J in K)p(K[J].object),delete K[J];delete et[Y]}delete V[Z],Object.keys(V).length===0&&delete n[X]}}}function F(){U(),l=!0,o!==r&&(o=r,d(o.object))}function U(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:h,reset:F,resetDefaultState:U,dispose:N,releaseStatesOfGeometry:R,releaseStatesOfObject:C,releaseStatesOfProgram:M,initAttributes:b,enableAttribute:v,disableUnusedAttributes:E}}function h1(i,t,e){let n;function r(u){n=u}function o(u,d){i.drawArrays(n,u,d),e.update(d,n,1)}function l(u,d,p){p!==0&&(i.drawArraysInstanced(n,u,d,p),e.update(d,n,p))}function h(u,d,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,u,0,d,0,p);let g=0;for(let _=0;_<p;_++)g+=d[_];e.update(g,n,1)}this.setMode=r,this.render=o,this.renderInstances=l,this.renderMultiDraw=h}function u1(i,t,e,n){let r;function o(){if(r!==void 0)return r;if(t.has("EXT_texture_filter_anisotropic")===!0){let M=t.get("EXT_texture_filter_anisotropic");r=i.getParameter(M.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function l(M){return!(M!==vn&&n.convert(M)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function h(M){let C=M===ai&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(M!==Ui&&M!==qi&&!C&&n.convert(M)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function u(M){if(M==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";M="mediump"}return M==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let d=e.precision!==void 0?e.precision:"highp",p=u(d);p!==d&&(re("WebGLRenderer:",d,"not supported, using",p,"instead."),d=p);let m=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),g=e.logarithmicDepthBuffer===!0&&m===!1;e.reversedDepthBuffer===!0&&m===!1&&re("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&m===!0&&re("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let _=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),S=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=i.getParameter(i.MAX_TEXTURE_SIZE),v=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),y=i.getParameter(i.MAX_VERTEX_ATTRIBS),E=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),I=i.getParameter(i.MAX_VARYING_VECTORS),w=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),N=i.getParameter(i.MAX_SAMPLES),R=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:u,textureFormatReadable:l,textureTypeReadable:h,precision:d,logarithmicDepthBuffer:g,reversedDepthBuffer:m,maxTextures:_,maxVertexTextures:S,maxTextureSize:b,maxCubemapSize:v,maxAttributes:y,maxVertexUniforms:E,maxVaryings:I,maxFragmentUniforms:w,maxSamples:N,samples:R}}function d1(i){let t=this,e=null,n=0,r=!1,o=!1,l=new Vi,h=new ce,u={value:null,needsUpdate:!1};this.uniform=u,this.numPlanes=0,this.numIntersection=0,this.init=function(m,g){let _=m.length!==0||g||n!==0||r;return r=g,n=m.length,_},this.beginShadows=function(){o=!0,p(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(m,g){e=p(m,g,0)},this.setState=function(m,g,_){let S=m.clippingPlanes,b=m.clipIntersection,v=m.clipShadows,y=i.get(m);if(!r||S===null||S.length===0||o&&!v)o?p(null):d();else{let E=o?0:n,I=E*4,w=y.clippingState||null;u.value=w,w=p(S,g,I,_);for(let N=0;N!==I;++N)w[N]=e[N];y.clippingState=w,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=E}};function d(){u.value!==e&&(u.value=e,u.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function p(m,g,_,S){let b=m!==null?m.length:0,v=null;if(b!==0){if(v=u.value,S!==!0||v===null){let y=_+b*4,E=g.matrixWorldInverse;h.getNormalMatrix(E),(v===null||v.length<y)&&(v=new Float32Array(y));for(let I=0,w=_;I!==b;++I,w+=4)l.copy(m[I]).applyMatrix4(E,h),l.normal.toArray(v,w),v[w+3]=l.constant}u.value=v,u.needsUpdate=!0}return t.numPlanes=b,t.numIntersection=0,v}}var pg=256,f1=3,p1=20,Dg=256,Ug=16,m1=3,g1=new z,_1=new ne,eu=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Qh(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,r=100,o={}){let{size:l=256,position:h=g1}=o,u=this._renderer;this._setSize(l);let d=this._allocateTarget(),p=this._getSourceTarget(!0);e>0&&(p.texture.mipmapsAutoUpdate=!1);let m=u.autoClear,g=u.autoClearColor,_=u.autoClearDepth,S=u.autoClearStencil,b=t.background;u.autoClear=!0,u.autoClearColor=!0,u.autoClearDepth=!0,u.autoClearStencil=!0,b===null&&(t.background=u.getClearColor(_1));let v=new uo(n,r,p);return v.position.copy(h),v.update(u,t),u.autoClear=m,u.autoClearColor=g,u.autoClearDepth=_,u.autoClearStencil=S,t.background=b,e>0&&(p.texture.mipmapsAutoUpdate=!0,this._blur(d,e)),this._applyPMREM(d),d}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(pg,il(t))}_fromTexture(t,e){t.mapping===as||t.mapping===Ns?this._setSize(t.image.length===0?pg:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=tu(t,!1,!1),n=Math.log2(t)-f1;for(let r=0;r<=n;r++)e.texture.mipmaps.push({width:t>>r,height:t>>r});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=tu(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=v1(),this._integrationMaterial=x1());let e=this._cubeSize,n=t.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;let o=this._integrationMaterial.uniforms;o.envMap.value=this._sourceTarget.texture,o.sourceLod.value=Math.log2(e/Ug);for(let l=0;l<=n;l++){let h=i.lodToRoughness(l,n);if(l>n-m1)o.roughness.value=h,this._cubeMapGenerator.render(t,l,this._integrationMaterial);else{let u=h>0?Math.log2(e)+.5*Math.log2(6/(Dg*Math.pow(h,4)))+.5:0;r.roughness.value=h,r.lodBias.value=u,this._cubeMapGenerator.render(t,l,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=y1());let n=this._blurMaterial,r=n.uniforms,o=this._sourceTarget;r.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,r.envMap.value=o.texture,this._cubeMapGenerator.render(t,0,n),r.envMap.value=t.texture,this._cubeMapGenerator.render(o,0,n)}};function v1(){return _o("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Dg}u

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
	`)}function x1(){return _o("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Ug}},`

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
	`)}function y1(){return _o("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${p1}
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
	`)}function M1(i){let t=new WeakMap,e=new WeakMap,n=null;function r(g,_=!1){return g==null?null:_?l(g):o(g)}function o(g){if(g&&g.isTexture){let _=g.mapping;if(_===Ya||_===Ja)if(t.has(g)){let S=t.get(g).texture;return h(S,g.mapping)}else{let S=g.image;if(S&&S.height>0){let b=new rl(S.height);return b.fromEquirectangularTexture(i,g),t.set(g,b),g.addEventListener("dispose",d),h(b.texture,g.mapping)}else return null}}return g}function l(g){if(g&&g.isTexture&&g.isPMREMTexture!==!0){let _=g.mapping,S=_===Ya||_===Ja,b=_===as||_===Ns;if(S||b){let v=e.get(g),y=v!==void 0?v.texture.pmremVersion:0;if(g.isRenderTargetTexture&&g.pmremVersion!==y)return n===null&&(n=new eu(i)),v=S?n.fromEquirectangular(g,v):n.fromCubemap(g,v),v.texture.pmremVersion=g.pmremVersion,e.set(g,v),v.texture;if(v!==void 0)return v.texture;{let E=g.image;return S&&E&&E.height>0||b&&E&&u(E)?(n===null&&(n=new eu(i)),v=S?n.fromEquirectangular(g):n.fromCubemap(g),v.texture.pmremVersion=g.pmremVersion,e.set(g,v),g.addEventListener("dispose",p),v.texture):null}}}return g}function h(g,_){return _===Ya?g.mapping=as:_===Ja&&(g.mapping=Ns),g}function u(g){let _=0,S=6;for(let b=0;b<S;b++)g[b]!==void 0&&_++;return _===S}function d(g){let _=g.target;_.removeEventListener("dispose",d);let S=t.get(_);S!==void 0&&(t.delete(_),S.dispose())}function p(g){let _=g.target;_.removeEventListener("dispose",p);let S=e.get(_);S!==void 0&&(e.delete(_),S.dispose())}function m(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:r,dispose:m}}function S1(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let r=i.getExtension(n);return t[n]=r,r}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let r=e(n);return r===null&&Tn("WebGLRenderer: "+n+" extension not supported."),r}}}function b1(i,t,e,n){let r={},o=new WeakMap,l=new FinalizationRegistry(S=>delete r[S]);function h(S){u(S.target)}function u(S){S.index!==null&&t.remove(S.index);for(let v in S.attributes)t.remove(S.attributes[v]);S.removeEventListener("dispose",h),delete r[S.id],l.unregister(S);let b=o.get(S);b&&(t.remove(b),o.delete(S)),n.releaseStatesOfGeometry(S),S.isInstancedBufferGeometry===!0&&delete S._maxInstanceCount,e.memory.geometries--}function d(S,b){return r[b.id]!==void 0||(b.addEventListener("dispose",h),r[b.id]=new WeakRef(b),l.register(b,b.id,b),e.memory.geometries++),b}function p(S){let b=S.attributes;for(let v in b)t.update(b[v],i.ARRAY_BUFFER)}function m(S){let b=S.index,v=S.attributes.position,y=0;if(v===void 0)return;let E=b!==null?b.count:v.count-1,I=v.count>=65535?pa:fa,w=new I(Math.ceil(E/3)*6,1),N=w.array;if(b!==null){let M=b.array;y=b.version;for(let C=0,F=0;C<E;C+=3){let U=M[C+0],H=M[C+1],X=M[C+2];N[F++]=U,N[F++]=H,N[F++]=H,N[F++]=X,N[F++]=X,N[F++]=U}}else{y=v.version;for(let M=0,C=0;M<E;M+=3){let F=M+0,U=M+1,H=M+2;N[C++]=F,N[C++]=U,N[C++]=U,N[C++]=H,N[C++]=H,N[C++]=F}}w.version=y;let R=o.get(S);R&&t.remove(R),o.set(S,w)}function g(S){let b=o.get(S);if(b){let v=S.index;v!==null&&b.version<v.version&&m(S)}else m(S);return o.get(S)}function _(){for(let S in r){let b=r[S].deref();b!==void 0&&u(b)}}return{get:d,update:p,getWireframeAttribute:g,dispose:_}}function w1(i,t,e){let n;function r(m){n=m}let o,l;function h(m){o=m.type,l=m.bytesPerElement}function u(m,g){i.drawElements(n,g,o,m*l),e.update(g,n,1)}function d(m,g,_){_!==0&&(i.drawElementsInstanced(n,g,o,m*l,_),e.update(g,n,_))}function p(m,g,_){if(_===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,g,0,o,m,0,_);let b=0;for(let v=0;v<_;v++)b+=g[v];e.update(b,n,1)}this.setMode=r,this.setIndex=h,this.render=u,this.renderInstances=d,this.renderMultiDraw=p}function T1(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(o,l,h){switch(e.calls++,l){case i.TRIANGLES:e.triangles+=h*(o/3);break;case i.LINES:e.lines+=h*(o/2);break;case i.LINE_STRIP:e.lines+=h*(o-1);break;case i.LINE_LOOP:e.lines+=h*o;break;case i.POINTS:e.points+=h*o;break;default:ee("WebGLInfo: Unknown draw mode:",l);break}}function r(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:r,update:n}}function E1(i,t,e){let n=new WeakMap,r=new ze;function o(l,h,u){let d=l.morphTargetInfluences,p=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,m=p!==void 0?p.length:0,g=n.get(h);if(g===void 0||g.count!==m){let F=function(){M.dispose(),n.delete(h),h.removeEventListener("dispose",F)};g!==void 0&&g.texture.dispose();let _=h.morphAttributes.position!==void 0,S=h.morphAttributes.normal!==void 0,b=h.morphAttributes.color!==void 0,v=h.morphAttributes.position||[],y=h.morphAttributes.normal||[],E=h.morphAttributes.color||[],I=0;_===!0&&(I=1),S===!0&&(I=2),b===!0&&(I=3);let w=h.attributes.position.count*I,N=1;w>t.maxTextureSize&&(N=Math.ceil(w/t.maxTextureSize),w=t.maxTextureSize);let R=new Float32Array(w*N*4*m),M=new ua(R,w,N,m);M.type=qi,M.needsUpdate=!0;let C=I*4;for(let U=0;U<m;U++){let H=v[U],X=y[U],V=E[U],Z=w*N*4*U;for(let et=0;et<H.count;et++){let Y=et*C;_===!0&&(r.fromBufferAttribute(H,et),R[Z+Y+0]=r.x,R[Z+Y+1]=r.y,R[Z+Y+2]=r.z,R[Z+Y+3]=0),S===!0&&(r.fromBufferAttribute(X,et),R[Z+Y+4]=r.x,R[Z+Y+5]=r.y,R[Z+Y+6]=r.z,R[Z+Y+7]=0),b===!0&&(r.fromBufferAttribute(V,et),R[Z+Y+8]=r.x,R[Z+Y+9]=r.y,R[Z+Y+10]=r.z,R[Z+Y+11]=V.itemSize===4?r.w:1)}}g={count:m,texture:M,size:new pt(w,N)},n.set(h,g),h.addEventListener("dispose",F)}if(l.isInstancedMesh===!0&&l.morphTexture!==null)u.getUniforms().setValue(i,"morphTexture",l.morphTexture,e);else{let _=0;for(let b=0;b<d.length;b++)_+=d[b];let S=h.morphTargetsRelative?1:1-_;u.getUniforms().setValue(i,"morphTargetBaseInfluence",S),u.getUniforms().setValue(i,"morphTargetInfluences",d)}u.getUniforms().setValue(i,"morphTargetsTexture",g.texture,e),u.getUniforms().setValue(i,"morphTargetsTextureSize",g.size)}return{update:o}}function A1(i,t,e,n,r){let o=new WeakMap;function l(d){let p=r.render.frame,m=d.geometry,g=t.get(d,m);if(o.get(g)!==p&&(t.update(g),o.set(g,p)),d.isInstancedMesh&&(d.hasEventListener("dispose",u)===!1&&d.addEventListener("dispose",u),o.get(d)!==p&&(e.update(d.instanceMatrix,i.ARRAY_BUFFER),d.instanceColor!==null&&e.update(d.instanceColor,i.ARRAY_BUFFER),o.set(d,p))),d.isSkinnedMesh){let _=d.skeleton;o.get(_)!==p&&(_.update(),o.set(_,p))}return g}function h(){o=new WeakMap}function u(d){let p=d.target;p.removeEventListener("dispose",u),n.releaseStatesOfObject(p),e.remove(p.instanceMatrix),p.instanceColor!==null&&e.remove(p.instanceColor)}return{update:l,dispose:h}}var C1={[Va]:"LINEAR_TONE_MAPPING",[Ha]:"REINHARD_TONE_MAPPING",[Wa]:"CINEON_TONE_MAPPING",[fr]:"ACES_FILMIC_TONE_MAPPING",[Za]:"AGX_TONE_MAPPING",[qa]:"NEUTRAL_TONE_MAPPING",[Xa]:"CUSTOM_TONE_MAPPING"};function P1(i,t,e,n,r,o){let l=new Qe(t,e,{type:i,depthBuffer:r,stencilBuffer:o,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),h=null,u=null,d=null,p=new ui;p.setAttribute("position",new Ee([-1,3,0,-1,-1,0,3,-1,0],3)),p.setAttribute("uv",new Ee([0,2,0,0,2,0],2));let m=new lo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),g=new Fe(p,m),_=new lr(-1,1,1,-1,0,1),S=null,b=null,v=!1,y,E=null,I=[],w=!1,N=performance.now();this.setSize=function(R,M){l.setSize(R,M),h!==null&&h.setSize(R,M),u!==null&&u.setSize(R,M);for(let C=0;C<I.length;C++){let F=I[C];F.setSize&&F.setSize(R,M)}},this.setEffects=function(R){I=R,w=I.length>0&&I[0].isRenderPass===!0;let M=l.width,C=l.height;I.length>0&&h===null&&(h=new Qe(M,C,{type:ai,depthBuffer:!1,stencilBuffer:!1}),u=new Qe(M,C,{type:ai,depthBuffer:!1,stencilBuffer:!1}));let F=r===!0&&I.some(U=>U.needsDepthTexture===!0);F!==(l.depthTexture!==null)&&(F===!0&&d===null&&(d=new ns(M,C),o===!0&&(d.format=In,d.type=mr)),l.dispose(),l.depthTexture=F?d:null,l.resolveDepthBuffer=F,l.storeMultisampledDepthBuffer=F);for(let U=0;U<I.length;U++){let H=I[U];H.setSize&&H.setSize(M,C),F&&H.needsDepthTexture===!0&&H.setDepthTexture&&H.setDepthTexture(d)}},this.begin=function(R,M){if(v||R.toneMapping===Ln&&I.length===0)return!1;if(E=M,M!==null){let C=M.width,F=M.height;(l.width!==C||l.height!==F)&&this.setSize(C,F)}return w===!1&&R.setRenderTarget(l),y=R.toneMapping,R.toneMapping=Ln,!0},this.hasRenderPass=function(){return w},this.end=function(R){R.toneMapping=y,v=!0;let M=performance.now(),C=(M-N)/1e3;N=M;let F=l,U=h;for(let H=0;H<I.length;H++){let X=I[H];X.enabled!==!1&&(X.render(R,U,F,C),X.needsSwap!==!1&&(F=U,U=U===h?u:h))}if(S!==R.outputColorSpace||b!==R.toneMapping){S=R.outputColorSpace,b=R.toneMapping,m.defines={},Me.getTransfer(S)===Le&&(m.defines.SRGB_TRANSFER="");let H=C1[b];H&&(m.defines[H]=""),m.needsUpdate=!0}m.uniforms.tDiffuse.value=F.texture,R.setRenderTarget(E),R.render(g,_),E=null,v=!1},this.isCompositing=function(){return v},this.dispose=function(){l.dispose(),h!==null&&h.dispose(),u!==null&&u.dispose(),d!==null&&d.dispose(),p.dispose(),m.dispose()}}var Og=new Ai,Fg=new ns(1,1),Bg=new Ma(1),zg=new ua,kg=new Hc,Gg=new ya,mg=[],gg=[],_g=new Float32Array(16),vg=new Float32Array(9),xg=new Float32Array(4);function vo(i,t,e){let n=i[0];if(n<=0||n>0)return i;let r=t*e,o=mg[r];if(o===void 0&&(o=new Float32Array(r),mg[r]=o),t!==0){n.toArray(o,0);for(let l=1,h=0;l!==t;++l)h+=e,i[l].toArray(o,h)}return o}function li(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function ci(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function nu(i,t){let e=gg[t];e===void 0&&(e=new Int32Array(t),gg[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function R1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function L1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(li(e,t))return;i.uniform2fv(this.addr,t),ci(e,t)}}function I1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(li(e,t))return;i.uniform3fv(this.addr,t),ci(e,t)}}function N1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(li(e,t))return;i.uniform4fv(this.addr,t),ci(e,t)}}function D1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(li(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),ci(e,t)}else{if(li(e,n))return;xg.set(n),i.uniformMatrix2fv(this.addr,!1,xg),ci(e,n)}}function U1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(li(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),ci(e,t)}else{if(li(e,n))return;vg.set(n),i.uniformMatrix3fv(this.addr,!1,vg),ci(e,n)}}function O1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(li(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),ci(e,t)}else{if(li(e,n))return;_g.set(n),i.uniformMatrix4fv(this.addr,!1,_g),ci(e,n)}}function F1(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function B1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(li(e,t))return;i.uniform2iv(this.addr,t),ci(e,t)}}function z1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(li(e,t))return;i.uniform3iv(this.addr,t),ci(e,t)}}function k1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(li(e,t))return;i.uniform4iv(this.addr,t),ci(e,t)}}function G1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function V1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(li(e,t))return;i.uniform2uiv(this.addr,t),ci(e,t)}}function H1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(li(e,t))return;i.uniform3uiv(this.addr,t),ci(e,t)}}function W1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(li(e,t))return;i.uniform4uiv(this.addr,t),ci(e,t)}}function su(i){return i.version===0&&(i.compareFunction=Kd,i.needsUpdate=!0),i}function X1(i,t,e){let n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let o;this.type===i.SAMPLER_2D_SHADOW?o=su(Fg):o=Og,e.setTexture2D(t||o,r)}function Z1(i,t,e){let n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTexture3D(t||kg,r)}function q1(i,t,e){let n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let o;this.type===i.SAMPLER_CUBE_SHADOW?o=su(Bg):o=Gg,e.setTextureCube(t||o,r)}function Y1(i,t,e){let n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTexture2DArray(t||zg,r)}function J1(i){switch(i){case 5126:return R1;case 35664:return L1;case 35665:return I1;case 35666:return N1;case 35674:return D1;case 35675:return U1;case 35676:return O1;case 5124:case 35670:return F1;case 35667:case 35671:return B1;case 35668:case 35672:return z1;case 35669:case 35673:return k1;case 5125:return G1;case 36294:return V1;case 36295:return H1;case 36296:return W1;case 35678:case 36198:case 36298:case 36306:case 35682:return X1;case 35679:case 36299:case 36307:return Z1;case 35680:case 36300:case 36308:case 36293:return q1;case 36289:case 36303:case 36311:case 36292:return Y1}}function $1(i,t){i.uniform1fv(this.addr,t)}function K1(i,t){let e=vo(t,this.size,2);i.uniform2fv(this.addr,e)}function j1(i,t){let e=vo(t,this.size,3);i.uniform3fv(this.addr,e)}function Q1(i,t){let e=vo(t,this.size,4);i.uniform4fv(this.addr,e)}function tS(i,t){let e=vo(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function eS(i,t){let e=vo(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function iS(i,t){let e=vo(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function nS(i,t){i.uniform1iv(this.addr,t)}function sS(i,t){i.uniform2iv(this.addr,t)}function rS(i,t){i.uniform3iv(this.addr,t)}function oS(i,t){i.uniform4iv(this.addr,t)}function aS(i,t){i.uniform1uiv(this.addr,t)}function lS(i,t){i.uniform2uiv(this.addr,t)}function cS(i,t){i.uniform3uiv(this.addr,t)}function hS(i,t){i.uniform4uiv(this.addr,t)}function uS(i,t,e){let n=this.cache,r=t.length,o=nu(e,r);li(n,o)||(i.uniform1iv(this.addr,o),ci(n,o));let l;this.type===i.SAMPLER_2D_SHADOW?l=su(Fg):l=Og;for(let h=0;h!==r;++h)e.setTexture2D(t[h]||l,o[h])}function dS(i,t,e){let n=this.cache,r=t.length,o=nu(e,r);li(n,o)||(i.uniform1iv(this.addr,o),ci(n,o));for(let l=0;l!==r;++l)e.setTexture3D(t[l]||kg,o[l])}function fS(i,t,e){let n=this.cache,r=t.length,o=nu(e,r);li(n,o)||(i.uniform1iv(this.addr,o),ci(n,o));let l;this.type===i.SAMPLER_CUBE_SHADOW?l=su(Bg):l=Gg;for(let h=0;h!==r;++h)e.setTextureCube(t[h]||l,o[h])}function pS(i,t,e){let n=this.cache,r=t.length,o=nu(e,r);li(n,o)||(i.uniform1iv(this.addr,o),ci(n,o));for(let l=0;l!==r;++l)e.setTexture2DArray(t[l]||zg,o[l])}function mS(i){switch(i){case 5126:return $1;case 35664:return K1;case 35665:return j1;case 35666:return Q1;case 35674:return tS;case 35675:return eS;case 35676:return iS;case 5124:case 35670:return nS;case 35667:case 35671:return sS;case 35668:case 35672:return rS;case 35669:case 35673:return oS;case 5125:return aS;case 36294:return lS;case 36295:return cS;case 36296:return hS;case 35678:case 36198:case 36298:case 36306:case 35682:return uS;case 35679:case 36299:case 36307:return dS;case 35680:case 36300:case 36308:case 36293:return fS;case 36289:case 36303:case 36311:case 36292:return pS}}var df=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=J1(e.type)}},ff=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=mS(e.type)}},pf=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let r=this.seq;for(let o=0,l=r.length;o!==l;++o){let h=r[o];h.setValue(t,e[h.id],n)}}},cf=/(\w+)(\])?(\[|\.)?/g;function yg(i,t){i.seq.push(t),i.map[t.id]=t}function gS(i,t,e){let n=i.name,r=n.length;for(cf.lastIndex=0;;){let o=cf.exec(n),l=cf.lastIndex,h=o[1],u=o[2]==="]",d=o[3];if(u&&(h=h|0),d===void 0||d==="["&&l+2===r){yg(e,d===void 0?new df(h,i,t):new ff(h,i,t));break}else{let m=e.map[h];m===void 0&&(m=new pf(h),yg(e,m)),e=m}}}var go=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let l=0;l<n;++l){let h=t.getActiveUniform(e,l),u=t.getUniformLocation(e,h.name);gS(h,u,this)}let r=[],o=[];for(let l of this.seq)l.type===t.SAMPLER_2D_SHADOW||l.type===t.SAMPLER_CUBE_SHADOW||l.type===t.SAMPLER_2D_ARRAY_SHADOW?r.push(l):o.push(l);r.length>0&&(this.seq=r.concat(o))}setValue(t,e,n,r){let o=this.map[e];o!==void 0&&o.setValue(t,n,r)}setOptional(t,e,n){let r=e[n];r!==void 0&&this.setValue(t,n,r)}static upload(t,e,n,r){for(let o=0,l=e.length;o!==l;++o){let h=e[o],u=n[h.id];u.needsUpdate!==!1&&h.setValue(t,u.value,r)}}static seqWithValue(t,e){let n=[];for(let r=0,o=t.length;r!==o;++r){let l=t[r];l.id in e&&n.push(l)}return n}};function Mg(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var _S=37297,vS=0;function xS(i,t){let e=i.split(`
`),n=[],r=Math.max(t-6,0),o=Math.min(t+6,e.length);for(let l=r;l<o;l++){let h=l+1;n.push(`${h===t?">":" "} ${h}: ${e[l]}`)}return n.join(`
`)}var Sg=new ce;function yS(i){Me._getMatrix(Sg,Me.workingColorSpace,i);let t=`mat3( ${Sg.elements.map(e=>e.toFixed(4))} )`;switch(Me.getTransfer(i)){case la:return[t,"LinearTransferOETF"];case Le:return[t,"sRGBTransferOETF"];default:return re("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function bg(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),o=(i.getShaderInfoLog(t)||"").trim();if(n&&o==="")return"";let l=/ERROR: 0:(\d+)/.exec(o);if(l){let h=parseInt(l[1]);return e.toUpperCase()+`

`+o+`

`+xS(i.getShaderSource(t),h)}else return o}function MS(i,t){let e=yS(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var SS={[Va]:"Linear",[Ha]:"Reinhard",[Wa]:"Cineon",[fr]:"ACESFilmic",[Za]:"AgX",[qa]:"Neutral",[Xa]:"Custom"};function bS(i,t){let e=SS[t];return e===void 0?(re("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var jh=new z;function wS(){Me.getLuminanceCoefficients(jh);let i=jh.x.toFixed(4),t=jh.y.toFixed(4),e=jh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function TS(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(sl).join(`
`)}function ES(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function AS(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let o=i.getActiveAttrib(t,r),l=o.name,h=1;o.type===i.FLOAT_MAT2&&(h=2),o.type===i.FLOAT_MAT3&&(h=3),o.type===i.FLOAT_MAT4&&(h=4),e[l]={type:o.type,location:i.getAttribLocation(t,l),locationSize:h}}return e}function sl(i){return i!==""}function wg(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Tg(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var CS=/^[ \t]*#include +<([\w\d./]+)>/gm;function mf(i){return i.replace(CS,PS)}function PS(i,t){let e=_e[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return mf(e)}var RS=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Eg(i){return i.replace(RS,LS)}function LS(i,t,e,n){let r="";for(let o=parseInt(t);o<parseInt(e);o++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return r}function Ag(i){let t=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var IS={[hr]:"SHADOWMAP_TYPE_PCF",[fo]:"SHADOWMAP_TYPE_VSM"};function NS(i){return IS[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var DS={[Ns]:"ENVMAP_MODE_REFRACTION"};function US(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":DS[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var OS={[kd]:"ENVMAP_BLENDING_MULTIPLY",[Vm]:"ENVMAP_BLENDING_MIX",[Hm]:"ENVMAP_BLENDING_ADD"};function FS(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":OS[i.combine]||"ENVMAP_BLENDING_NONE"}function BS(i,t,e,n){let r=i.getContext(),o=e.defines,l=e.vertexShader,h=e.fragmentShader,u=NS(e),d=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",p=US(e),m=FS(e),g=TS(e),_=ES(o),S=r.createProgram(),b,v,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(b=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(sl).join(`
`),b.length>0&&(b+=`
`),v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(sl).join(`
`),v.length>0&&(v+=`
`)):(b=[Ag(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+p:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+u:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(sl).join(`
`),v=[Ag(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+d:"",e.envMap?"#define "+p:"",e.envMap?"#define "+m:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+u:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ln?"#define TONE_MAPPING":"",e.toneMapping!==Ln?_e.tonemapping_pars_fragment:"",e.toneMapping!==Ln?bS("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",_e.colorspace_pars_fragment,MS("linearToOutputTexel",e.outputColorSpace),wS(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(sl).join(`
`)),l=mf(l),l=wg(l,e),l=Tg(l,e),h=mf(h),h=wg(h,e),h=Tg(h,e),l=Eg(l),h=Eg(h),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,b=[g,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+b,v=["#define varying in",e.glslVersion===Qd?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Qd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+v);let E=y+b+l,I=y+v+h,w=Mg(r,r.VERTEX_SHADER,E),N=Mg(r,r.FRAGMENT_SHADER,I);r.attachShader(S,w),r.attachShader(S,N),e.index0AttributeName!==void 0?r.bindAttribLocation(S,0,e.index0AttributeName):e.hasPositionAttribute===!0&&r.bindAttribLocation(S,0,"position"),r.linkProgram(S);function R(U){if(i.debug.checkShaderErrors){let H=r.getProgramInfoLog(S)||"",X=r.getShaderInfoLog(w)||"",V=r.getShaderInfoLog(N)||"",Z=H.trim(),et=X.trim(),Y=V.trim(),K=!0,J=!0;if(r.getProgramParameter(S,r.LINK_STATUS)===!1)if(K=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,S,w,N);else{let it=bg(r,w,"vertex"),ht=bg(r,N,"fragment");ee("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(S,r.VALIDATE_STATUS)+`

Material Name: `+U.name+`
Material Type: `+U.type+`

Program Info Log: `+Z+`
`+it+`
`+ht)}else Z!==""?re("WebGLProgram: Program Info Log:",Z):(et===""||Y==="")&&(J=!1);J&&(U.diagnostics={runnable:K,programLog:Z,vertexShader:{log:et,prefix:b},fragmentShader:{log:Y,prefix:v}})}r.deleteShader(w),r.deleteShader(N),M=new go(r,S),C=AS(r,S)}let M;this.getUniforms=function(){return M===void 0&&R(this),M};let C;this.getAttributes=function(){return C===void 0&&R(this),C};let F=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return F===!1&&(F=r.getProgramParameter(S,_S)),F},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(S),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=vS++,this.cacheKey=t,this.usedTimes=1,this.program=S,this.vertexShader=w,this.fragmentShader=N,this}var zS=0,gf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let r=this._getShaderCacheForMaterial(t);return r.has(e)===!1&&(r.add(e),e.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new _f(t),e.set(t,n)),n}},_f=class{constructor(t){this.id=zS++,this.code=t,this.usedTimes=0}};function kS(i){return i===Ds||i===tl||i===el}function GS(i,t,e,n,r,o){let l=new io,h=new gf,u=new Set,d=[],p=new Map,m=n.logarithmicDepthBuffer,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(M){return u.add(M),M===0?"uv":`uv${M}`}function S(M,C,F,U,H,X){let V=U.fog,Z=H.geometry,et=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?U.environment:null,Y=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap,K=t.get(M.envMap||et,Y),J=g[M.type],it=n.precision;M.precision!==null&&(it=n.getMaxPrecision(M.precision),it!==M.precision&&re("WebGLProgram.getParameters:",M.precision,"not supported, using",it,"instead."));let ht=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,xt=ht!==void 0?ht.length:0,St=0;Z.morphAttributes.position!==void 0&&(St=1),Z.morphAttributes.normal!==void 0&&(St=2),Z.morphAttributes.color!==void 0&&(St=3);let Bt,tt,wt,zt;if(J){let at=Dn[J];Bt=at.vertexShader,tt=at.fragmentShader}else{Bt=M.vertexShader,tt=M.fragmentShader;let at=h.getVertexShaderStage(M),ue=h.getFragmentShaderStage(M);h.update(M,at,ue),wt=at.id,zt=ue.id}let Jt=i.getRenderTarget(),Dt=i.state.buffers.depth.getReversed(),Yt=H.isInstancedMesh===!0,Ne=H.isBatchedMesh===!0,$t=!!M.map,de=!!M.matcap,be=!!K,dt=be&&K.isPMREMTexture===!0,Tt=!!M.aoMap,yt=!!M.lightMap,Xt=!!M.bumpMap&&M.wireframe===!1,It=!!M.normalMap,ae=!!M.displacementMap,qt=!!M.emissiveMap,fe=!!M.metalnessMap,xe=!!M.roughnessMap,Ae=M.anisotropy>0,G=M.clearcoat>0,We=M.diffuseRoughness>0,pe=M.dispersion>0,De=M.retroreflectivity>0,Et=M.iridescence>0,Ge=M.sheen>0,Kt=M.transmission>0,se=Ae&&!!M.anisotropyMap,D=G&&!!M.clearcoatMap,T=G&&!!M.clearcoatNormalMap,$=G&&!!M.clearcoatRoughnessMap,mt=We&&!!M.diffuseRoughnessMap,ut=Et&&!!M.iridescenceMap,Ct=Et&&!!M.iridescenceThicknessMap,Lt=Ge&&!!M.sheenColorMap,lt=Ge&&!!M.sheenRoughnessMap,ct=!!M.specularMap,Pt=!!M.specularColorMap,Zt=!!M.specularIntensityMap,O=Kt&&!!M.transmissionMap,ot=Kt&&!!M.thicknessMap,gt=!!M.gradientMap,Mt=!!M.alphaMap,Nt=M.alphaTest>0,Ut=!!M.alphaHash,ie=!!M.extensions,_t=Ln;M.toneMapped&&(Jt===null||Jt.isXRRenderTarget===!0)&&(_t=i.toneMapping);let he=dt?K.isCompressedCubeTexture?K.image[0].mipmaps:K.mipmaps:null,Gt={shaderID:J,shaderType:M.type,shaderName:M.name,vertexShader:Bt,fragmentShader:tt,defines:M.defines,customVertexShaderID:wt,customFragmentShaderID:zt,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:it,batching:Ne,batchingColor:Ne&&H._colorsTexture!==null,instancing:Yt,instancingColor:Yt&&H.instanceColor!==null,instancingMorph:Yt&&H.morphTexture!==null,outputColorSpace:Jt===null?i.outputColorSpace:Jt.isXRRenderTarget===!0?Jt.texture.colorSpace:Me.workingColorSpace,alphaToCoverage:!!M.alphaToCoverage,map:$t,matcap:de,envMap:be,envMapMode:be&&K.mapping,envMapPMREM:dt,envMapMaxLod:dt?he.length-1:null,envMapSize:dt?he[0].width:null,aoMap:Tt,lightMap:yt,bumpMap:Xt,normalMap:It,displacementMap:ae,emissiveMap:qt,normalMapObjectSpace:It&&M.normalMapType===Zm,normalMapTangentSpace:It&&M.normalMapType===Jh,packedNormalMap:It&&M.normalMapType===Jh&&kS(M.normalMap.format),metalnessMap:fe,roughnessMap:xe,anisotropy:Ae,anisotropyMap:se,clearcoat:G,clearcoatMap:D,clearcoatNormalMap:T,clearcoatRoughnessMap:$,diffuseRoughness:We,diffuseRoughnessMap:mt,dispersion:pe,retroreflection:De,iridescence:Et,iridescenceMap:ut,iridescenceThicknessMap:Ct,sheen:Ge,sheenColorMap:Lt,sheenRoughnessMap:lt,specularMap:ct,specularColorMap:Pt,specularIntensityMap:Zt,transmission:Kt,transmissionMap:O,thicknessMap:ot,gradientMap:gt,opaque:M.transparent===!1&&M.blending===po&&M.alphaToCoverage===!1,alphaMap:Mt,alphaTest:Nt,alphaHash:Ut,combine:M.combine,mapUv:$t&&_(M.map.channel),aoMapUv:Tt&&_(M.aoMap.channel),lightMapUv:yt&&_(M.lightMap.channel),bumpMapUv:Xt&&_(M.bumpMap.channel),normalMapUv:It&&_(M.normalMap.channel),displacementMapUv:ae&&_(M.displacementMap.channel),emissiveMapUv:qt&&_(M.emissiveMap.channel),metalnessMapUv:fe&&_(M.metalnessMap.channel),roughnessMapUv:xe&&_(M.roughnessMap.channel),anisotropyMapUv:se&&_(M.anisotropyMap.channel),clearcoatMapUv:D&&_(M.clearcoatMap.channel),clearcoatNormalMapUv:T&&_(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:$&&_(M.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:mt&&_(M.diffuseRoughnessMap.channel),iridescenceMapUv:ut&&_(M.iridescenceMap.channel),iridescenceThicknessMapUv:Ct&&_(M.iridescenceThicknessMap.channel),sheenColorMapUv:Lt&&_(M.sheenColorMap.channel),sheenRoughnessMapUv:lt&&_(M.sheenRoughnessMap.channel),specularMapUv:ct&&_(M.specularMap.channel),specularColorMapUv:Pt&&_(M.specularColorMap.channel),specularIntensityMapUv:Zt&&_(M.specularIntensityMap.channel),transmissionMapUv:O&&_(M.transmissionMap.channel),thicknessMapUv:ot&&_(M.thicknessMap.channel),alphaMapUv:Mt&&_(M.alphaMap.channel),vertexTangents:!!Z.attributes.tangent&&(It||Ae),vertexNormals:!!Z.attributes.normal,vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,pointsUvs:H.isPoints===!0&&!!Z.attributes.uv&&($t||Mt),fog:!!V,useFog:M.fog===!0,fogExp2:!!V&&V.isFogExp2,flatShading:M.wireframe===!1&&(M.flatShading===!0||Z.attributes.normal===void 0&&It===!1&&(M.isMeshLambertMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isMeshPhysicalMaterial)),sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:m,reversedDepthBuffer:Dt,skinning:H.isSkinnedMesh===!0,hasPositionAttribute:Z.attributes.position!==void 0,morphTargets:Z.morphAttributes.position!==void 0,morphNormals:Z.morphAttributes.normal!==void 0,morphColors:Z.morphAttributes.color!==void 0,morphTargetsCount:xt,morphTextureStride:St,numSunLights:C.sun.length,numDirLights:C.directional.length,numPointLights:C.point.length,numSpotLights:C.spot.length,numSpotLightMaps:C.spotLightMap.length,numRectAreaLights:C.rectArea.length,numHemiLights:C.hemi.length,numSunLightShadows:C.sunShadowMap.length,numDirLightShadows:C.directionalShadowMap.length,numPointLightShadows:C.pointShadowMap.length,numSpotLightShadows:C.spotShadowMap.length,numSpotLightShadowsWithMaps:C.numSpotLightShadowsWithMaps,numLightProbeGrids:X.filter(at=>at.texture!==null).length,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&F.length>0,shadowMapType:i.shadowMap.type,toneMapping:_t,decodeVideoTexture:$t&&M.map.isVideoTexture===!0&&Me.getTransfer(M.map.colorSpace)===Le,decodeVideoTextureEmissive:qt&&M.emissiveMap.isVideoTexture===!0&&Me.getTransfer(M.emissiveMap.colorSpace)===Le,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Zi,flipSided:M.side===_i,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:ie&&M.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ie&&M.extensions.multiDraw===!0||Ne)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return Gt.vertexUv1s=u.has(1),Gt.vertexUv2s=u.has(2),Gt.vertexUv3s=u.has(3),u.clear(),Gt}function b(M){let C=[];if(M.shaderID?C.push(M.shaderID):(C.push(M.customVertexShaderID),C.push(M.customFragmentShaderID)),M.defines!==void 0)for(let F in M.defines)C.push(F),C.push(M.defines[F]);return M.isRawShaderMaterial===!1&&(v(C,M),y(C,M)),C.push(M.customProgramCacheKey),C.join()}function v(M,C){M.push(C.precision),M.push(C.outputColorSpace),M.push(C.envMapMode),M.push(C.envMapPMREM),M.push(C.envMapMaxLod),M.push(C.envMapSize),M.push(C.mapUv),M.push(C.alphaMapUv),M.push(C.lightMapUv),M.push(C.aoMapUv),M.push(C.bumpMapUv),M.push(C.normalMapUv),M.push(C.displacementMapUv),M.push(C.emissiveMapUv),M.push(C.metalnessMapUv),M.push(C.roughnessMapUv),M.push(C.anisotropyMapUv),M.push(C.clearcoatMapUv),M.push(C.clearcoatNormalMapUv),M.push(C.clearcoatRoughnessMapUv),M.push(C.diffuseRoughnessMapUv),M.push(C.iridescenceMapUv),M.push(C.iridescenceThicknessMapUv),M.push(C.sheenColorMapUv),M.push(C.sheenRoughnessMapUv),M.push(C.specularMapUv),M.push(C.specularColorMapUv),M.push(C.specularIntensityMapUv),M.push(C.transmissionMapUv),M.push(C.thicknessMapUv),M.push(C.combine),M.push(C.fogExp2),M.push(C.sizeAttenuation),M.push(C.morphTargetsCount),M.push(C.numSunLights),M.push(C.numDirLights),M.push(C.numPointLights),M.push(C.numSpotLights),M.push(C.numSpotLightMaps),M.push(C.numHemiLights),M.push(C.numRectAreaLights),M.push(C.numSunLightShadows),M.push(C.numDirLightShadows),M.push(C.numPointLightShadows),M.push(C.numSpotLightShadows),M.push(C.numSpotLightShadowsWithMaps),M.push(C.numLightProbeGrids),M.push(C.shadowMapType),M.push(C.toneMapping),M.push(C.numClippingPlanes),M.push(C.numClipIntersection),M.push(C.depthPacking)}function y(M,C){l.disableAll(),C.instancing&&l.enable(0),C.instancingColor&&l.enable(1),C.instancingMorph&&l.enable(2),C.matcap&&l.enable(3),C.envMap&&l.enable(4),C.normalMapObjectSpace&&l.enable(5),C.normalMapTangentSpace&&l.enable(6),C.clearcoat&&l.enable(7),C.iridescence&&l.enable(8),C.alphaTest&&l.enable(9),C.vertexColors&&l.enable(10),C.vertexAlphas&&l.enable(11),C.vertexUv1s&&l.enable(12),C.vertexUv2s&&l.enable(13),C.vertexUv3s&&l.enable(14),C.vertexTangents&&l.enable(15),C.anisotropy&&l.enable(16),C.alphaHash&&l.enable(17),C.batching&&l.enable(18),C.dispersion&&l.enable(19),C.retroreflection&&l.enable(24),C.diffuseRoughness&&l.enable(25),C.batchingColor&&l.enable(20),C.gradientMap&&l.enable(21),C.packedNormalMap&&l.enable(22),C.vertexNormals&&l.enable(23),M.push(l.mask),l.disableAll(),C.fog&&l.enable(0),C.useFog&&l.enable(1),C.flatShading&&l.enable(2),C.logarithmicDepthBuffer&&l.enable(3),C.reversedDepthBuffer&&l.enable(4),C.skinning&&l.enable(5),C.morphTargets&&l.enable(6),C.morphNormals&&l.enable(7),C.morphColors&&l.enable(8),C.premultipliedAlpha&&l.enable(9),C.shadowMapEnabled&&l.enable(10),C.doubleSided&&l.enable(11),C.flipSided&&l.enable(12),C.useDepthPacking&&l.enable(13),C.dithering&&l.enable(14),C.transmission&&l.enable(15),C.sheen&&l.enable(16),C.opaque&&l.enable(17),C.pointsUvs&&l.enable(18),C.decodeVideoTexture&&l.enable(19),C.decodeVideoTextureEmissive&&l.enable(20),C.alphaToCoverage&&l.enable(21),C.numLightProbeGrids>0&&l.enable(22),C.hasPositionAttribute&&l.enable(23),M.push(l.mask)}function E(M){let C=g[M.type],F;if(C){let U=Dn[C];F=hs.clone(U.uniforms)}else F=M.uniforms;return F}function I(M,C){let F=p.get(C);return F!==void 0?++F.usedTimes:(F=new BS(i,C,M,r),d.push(F),p.set(C,F)),F}function w(M){if(--M.usedTimes===0){let C=d.indexOf(M);d[C]=d[d.length-1],d.pop(),p.delete(M.cacheKey),M.destroy()}}function N(M){h.remove(M)}function R(){h.dispose()}return{getParameters:S,getProgramCacheKey:b,getUniforms:E,acquireProgram:I,releaseProgram:w,releaseShaderCache:N,programs:d,dispose:R}}function VS(){let i=new WeakMap;function t(l){return i.has(l)}function e(l){let h=i.get(l);return h===void 0&&(h={},i.set(l,h)),h}function n(l){i.delete(l)}function r(l,h,u){i.get(l)[h]=u}function o(){i=new WeakMap}return{has:t,get:e,remove:n,update:r,dispose:o}}function HS(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Cg(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Pg(){let i=[],t=0,e=[],n=[],r=[];function o(){t=0,e.length=0,n.length=0,r.length=0}function l(g){let _=0;return g.isInstancedMesh&&(_+=2),g.isSkinnedMesh&&(_+=1),_}function h(g,_,S,b,v,y){let E=i[t];return E===void 0?(E={id:g.id,object:g,geometry:_,material:S,materialVariant:l(g),groupOrder:b,renderOrder:g.renderOrder,z:v,group:y},i[t]=E):(E.id=g.id,E.object=g,E.geometry=_,E.material=S,E.materialVariant=l(g),E.groupOrder=b,E.renderOrder=g.renderOrder,E.z=v,E.group=y),t++,E}function u(g,_,S,b,v,y,E){E.reversedDepth===!0&&(v=-v);let I=h(g,_,S,b,v,y);S.transmission>0?n.push(I):S.transparent===!0?r.push(I):e.push(I)}function d(g,_,S,b,v,y){let E=h(g,_,S,b,v,y);S.transmission>0?n.unshift(E):S.transparent===!0?r.unshift(E):e.unshift(E)}function p(g,_){e.length>1&&e.sort(g||HS),n.length>1&&n.sort(_||Cg),r.length>1&&r.sort(_||Cg)}function m(){for(let g=t,_=i.length;g<_;g++){let S=i[g];if(S.id===null)break;S.id=null,S.object=null,S.geometry=null,S.material=null,S.group=null}}return{opaque:e,transmissive:n,transparent:r,init:o,push:u,unshift:d,finish:m,sort:p}}function WS(){let i=new WeakMap;function t(n,r){let o=i.get(n),l;return o===void 0?(l=new Pg,i.set(n,[l])):r>=o.length?(l=new Pg,o.push(l)):l=o[r],l}function e(){i=new WeakMap}return{get:t,dispose:e}}function XS(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new z,color:new ne};break;case"SpotLight":e={position:new z,direction:new z,color:new ne,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new z,color:new ne,distance:0,decay:0};break;case"HemisphereLight":e={direction:new z,skyColor:new ne,groundColor:new ne};break;case"RectAreaLight":e={color:new ne,position:new z,halfWidth:new z,halfHeight:new z};break}return i[t.id]=e,e}}}function ZS(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var qS=0;function YS(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function JS(i){let t=new XS,e=ZS(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},r=new z,o=new Ie,l=new Ie;function h(d){let p=0,m=0,g=0,_=0,S=0,b=0,v=0,y=0,E=0,I=0,w=0,N=0,R=0,M=0,C=0,F=0;d.sort(YS);for(let H=0,X=d.length;H<X;H++){let V=d[H],Z=V.color,et=V.intensity,Y=V.distance,K=null;if(V.shadow&&V.shadow.map&&(V.shadow.map.texture.format===Ds?K=V.shadow.map.texture:K=V.shadow.map.depthTexture||V.shadow.map.texture),V.isAmbientLight)p+=Z.r*et,m+=Z.g*et,g+=Z.b*et;else if(V.isSunLight){let J=t.get(V);if(J.color.copy(V.color).multiplyScalar(V.intensity),V.castShadow){let it=V.shadow,ht=e.get(V);ht.shadowIntensity=it.intensity,ht.shadowBias=it.bias,ht.shadowNormalBias=it.normalBias,ht.shadowRadius=it.radius,ht.shadowMapSize.copy(it.mapSize).multiply(it.getFrameExtents()),n.sunShadow[S]=ht,n.sunShadowMap[S]=K;let xt=it.getViewportCount();for(let St=0;St<xt;St++)n.sunShadowMatrix[b+St]=it.getMatrix(St),n.sunShadowCascade[b+St]=it._cascadeData[St];b+=xt,S++}n.sun[_]=J,_++}else if(V.isDirectionalLight){let J=t.get(V);if(J.color.copy(V.color).multiplyScalar(V.intensity),V.castShadow){let it=V.shadow,ht=e.get(V);ht.shadowIntensity=it.intensity,ht.shadowBias=it.bias,ht.shadowNormalBias=it.normalBias,ht.shadowRadius=it.radius,ht.shadowMapSize=it.mapSize,n.directionalShadow[v]=ht,n.directionalShadowMap[v]=K,n.directionalShadowMatrix[v]=V.shadow.matrix,N++}n.directional[v]=J,v++}else if(V.isSpotLight){let J=t.get(V);J.position.setFromMatrixPosition(V.matrixWorld),J.color.copy(Z).multiplyScalar(et),J.distance=Y,J.coneCos=Math.cos(V.angle),J.penumbraCos=Math.cos(V.angle*(1-V.penumbra)),J.decay=V.decay,n.spot[E]=J;let it=V.shadow;if(V.map&&(n.spotLightMap[C]=V.map,C++,it.updateMatrices(V),V.castShadow&&F++),n.spotLightMatrix[E]=it.matrix,V.castShadow){let ht=e.get(V);ht.shadowIntensity=it.intensity,ht.shadowBias=it.bias,ht.shadowNormalBias=it.normalBias,ht.shadowRadius=it.radius,ht.shadowMapSize=it.mapSize,n.spotShadow[E]=ht,n.spotShadowMap[E]=K,M++}E++}else if(V.isRectAreaLight){let J=t.get(V);J.color.copy(Z).multiplyScalar(et),J.halfWidth.set(V.width*.5,0,0),J.halfHeight.set(0,V.height*.5,0),n.rectArea[I]=J,I++}else if(V.isPointLight){let J=t.get(V);if(J.color.copy(V.color).multiplyScalar(V.intensity),J.distance=V.distance,J.decay=V.decay,V.castShadow){let it=V.shadow,ht=e.get(V);ht.shadowIntensity=it.intensity,ht.shadowBias=it.bias,ht.shadowNormalBias=it.normalBias,ht.shadowRadius=it.radius,ht.shadowMapSize=it.mapSize,ht.shadowCameraNear=it.camera.near,ht.shadowCameraFar=it.camera.far,n.pointShadow[y]=ht,n.pointShadowMap[y]=K,n.pointShadowMatrix[y]=V.shadow.matrix,R++}n.point[y]=J,y++}else if(V.isHemisphereLight){let J=t.get(V);J.skyColor.copy(V.color).multiplyScalar(et),J.groundColor.copy(V.groundColor).multiplyScalar(et),n.hemi[w]=J,w++}}I>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ft.LTC_FLOAT_1,n.rectAreaLTC2=Ft.LTC_FLOAT_2):(n.rectAreaLTC1=Ft.LTC_HALF_1,n.rectAreaLTC2=Ft.LTC_HALF_2)),n.ambient[0]=p,n.ambient[1]=m,n.ambient[2]=g;let U=n.hash;(U.sunLength!==_||U.directionalLength!==v||U.pointLength!==y||U.spotLength!==E||U.rectAreaLength!==I||U.hemiLength!==w||U.numSunShadows!==S||U.numDirectionalShadows!==N||U.numPointShadows!==R||U.numSpotShadows!==M||U.numSpotMaps!==C)&&(n.sun.length=_,n.directional.length=v,n.spot.length=E,n.rectArea.length=I,n.point.length=y,n.hemi.length=w,n.sunShadow.length=S,n.sunShadowMap.length=S,n.sunShadowMatrix.length=b,n.sunShadowCascade.length=b,n.directionalShadow.length=N,n.directionalShadowMap.length=N,n.directionalShadowMatrix.length=N,n.pointShadow.length=R,n.pointShadowMap.length=R,n.pointShadowMatrix.length=R,n.spotShadow.length=M,n.spotShadowMap.length=M,n.spotLightMatrix.length=M+C-F,n.spotLightMap.length=C,n.numSpotLightShadowsWithMaps=F,U.sunLength=_,U.directionalLength=v,U.pointLength=y,U.spotLength=E,U.rectAreaLength=I,U.hemiLength=w,U.numSunShadows=S,U.numDirectionalShadows=N,U.numPointShadows=R,U.numSpotShadows=M,U.numSpotMaps=C,n.version=qS++)}function u(d,p){let m=0,g=0,_=0,S=0,b=0,v=0,y=p.matrixWorldInverse;for(let E=0,I=d.length;E<I;E++){let w=d[E];if(w.isSunLight){let N=n.sun[m];N.direction.setFromMatrixPosition(w.matrixWorld),N.direction.transformDirection(y),m++}else if(w.isDirectionalLight){let N=n.directional[g];N.direction.setFromMatrixPosition(w.matrixWorld),r.setFromMatrixPosition(w.target.matrixWorld),N.direction.sub(r),N.direction.transformDirection(y),g++}else if(w.isSpotLight){let N=n.spot[S];N.position.setFromMatrixPosition(w.matrixWorld),N.position.applyMatrix4(y),N.direction.setFromMatrixPosition(w.matrixWorld),r.setFromMatrixPosition(w.target.matrixWorld),N.direction.sub(r),N.direction.transformDirection(y),S++}else if(w.isRectAreaLight){let N=n.rectArea[b];N.position.setFromMatrixPosition(w.matrixWorld),N.position.applyMatrix4(y),l.identity(),o.copy(w.matrixWorld),o.premultiply(y),l.extractRotation(o),N.halfWidth.set(w.width*.5,0,0),N.halfHeight.set(0,w.height*.5,0),N.halfWidth.applyMatrix4(l),N.halfHeight.applyMatrix4(l),b++}else if(w.isPointLight){let N=n.point[_];N.position.setFromMatrixPosition(w.matrixWorld),N.position.applyMatrix4(y),_++}else if(w.isHemisphereLight){let N=n.hemi[v];N.direction.setFromMatrixPosition(w.matrixWorld),N.direction.transformDirection(y),v++}}}return{setup:h,setupView:u,state:n}}function Rg(i){let t=new JS(i),e=[],n=[],r=[];function o(m){p.camera=m,e.length=0,n.length=0,r.length=0}function l(m){m.isLightProbeGrid?r.push(m):e.push(m)}function h(m){n.push(m)}function u(){t.setup(e),r.sort((m,g)=>m.priority-g.priority||m.id-g.id)}function d(m){t.setupView(e,m)}let p={lightsArray:e,shadowsArray:n,lightProbeGridArray:r,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:o,state:p,setupLights:u,setupLightsView:d,pushLight:l,pushShadow:h}}function $S(i){let t=new WeakMap;function e(r,o=0){let l=t.get(r),h;return l===void 0?(h=new Rg(i),t.set(r,[h])):o>=l.length?(h=new Rg(i),l.push(h)):h=l[o],h}function n(){t=new WeakMap}return{get:e,dispose:n}}var KS=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,jS=`uniform sampler2D shadow_pass;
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
}`,QS=[new z(1,0,0),new z(-1,0,0),new z(0,1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1)],tb=[new z(0,-1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1),new z(0,-1,0),new z(0,-1,0)],Lg=new Ie,nl=new z,hf=new z;function eb(i,t,e){let n=new Es,r=new pt,o=new pt,l=new ze,h=new jc,u=new Qc,d={},p=e.maxTextureSize,m={[Is]:_i,[_i]:Is,[Zi]:Zi},g=new $e({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new pt},radius:{value:4}},vertexShader:KS,fragmentShader:jS}),_=g.clone();_.defines.HORIZONTAL_PASS=1;let S=new ui;S.setAttribute("position",new tn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new Fe(S,g),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=hr;let y=this.type;this.render=function(R,M,C){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||R.length===0)return;this.type===bm&&(re("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=hr);let F=i.getRenderTarget(),U=i.getActiveCubeFace(),H=i.getActiveMipmapLevel(),X=i.state;X.setBlending(os),X.buffers.depth.getReversed()===!0?X.buffers.color.setClear(0,0,0,0):X.buffers.color.setClear(1,1,1,1),X.buffers.depth.setTest(!0),X.setScissorTest(!1);let V=y!==this.type;V&&M.traverse(function(Z){Z.material&&(Array.isArray(Z.material)?Z.material.forEach(et=>et.needsUpdate=!0):Z.material.needsUpdate=!0)});for(let Z=0,et=R.length;Z<et;Z++){let Y=R[Z],K=Y.shadow;if(K===void 0){re("WebGLShadowMap:",Y,"has no shadow.");continue}if(K.autoUpdate===!1&&K.needsUpdate===!1)continue;r.copy(K.mapSize);let J=K.getFrameExtents();r.multiply(J),o.copy(K.mapSize),(r.x>p||r.y>p)&&(r.x>p&&(o.x=Math.floor(p/J.x),r.x=o.x*J.x,K.mapSize.x=o.x),r.y>p&&(o.y=Math.floor(p/J.y),r.y=o.y*J.y,K.mapSize.y=o.y));let it=i.state.buffers.depth.getReversed();if(K.camera._reversedDepth=it,K.map===null||V===!0){if(K.map!==null&&(K.map.depthTexture!==null&&(K.map.depthTexture.dispose(),K.map.depthTexture=null),K.map.dispose()),this.type===fo){if(Y.isPointLight){re("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}K.map=new Qe(r.x,r.y,{format:Ds,type:ai,minFilter:Ei,magFilter:Ei,generateMipmaps:!1}),K.map.texture.name=Y.name+".shadowMap",K.map.depthTexture=new ns(r.x,r.y,qi),K.map.depthTexture.name=Y.name+".shadowMapDepth",K.map.depthTexture.format=An,K.map.depthTexture.compareFunction=null,K.map.depthTexture.minFilter=Ye,K.map.depthTexture.magFilter=Ye}else Y.isPointLight?(K.map=new rl(r.x),K.map.depthTexture=new Ma(r.x,_n)):(K.map=new Qe(r.x,r.y),K.map.depthTexture=new ns(r.x,r.y,_n)),K.map.depthTexture.name=Y.name+".shadowMap",K.map.depthTexture.format=An,this.type===hr?(K.map.depthTexture.compareFunction=it?$d:Jd,K.map.depthTexture.minFilter=Ei,K.map.depthTexture.magFilter=Ei):(K.map.depthTexture.compareFunction=null,K.map.depthTexture.minFilter=Ye,K.map.depthTexture.magFilter=Ye);K.camera.updateProjectionMatrix()}K.map.isWebGLCubeRenderTarget!==!0&&(K.map.width!==r.x||K.map.height!==r.y)&&K.map.setSize(r.x,r.y);let ht=K.map.isWebGLCubeRenderTarget?6:K.getViewportCount();Y.isPointLight!==!0&&K.updateMatrices(Y,C);let xt=(K.camera.layers.mask&4294967294)!==0?K.camera.layers:C.layers;for(let St=0;St<ht;St++){let Bt=K.getCamera(St);if(Y.isPointLight){let tt=K.camera,wt=K.matrix,zt=Y.distance||tt.far;zt!==tt.far&&(tt.far=zt,tt.updateProjectionMatrix()),nl.setFromMatrixPosition(Y.matrixWorld),tt.position.copy(nl),hf.copy(tt.position),hf.add(QS[St]),tt.up.copy(tb[St]),tt.lookAt(hf),tt.updateMatrixWorld(),wt.makeTranslation(-nl.x,-nl.y,-nl.z),Lg.multiplyMatrices(tt.projectionMatrix,tt.matrixWorldInverse),K._frustum.setFromProjectionMatrix(Lg,tt.coordinateSystem,tt.reversedDepth)}if(K.map.isWebGLCubeRenderTarget)i.setRenderTarget(K.map,St),i.clear();else{St===0&&(i.setRenderTarget(K.map),i.clear());let tt=K.getViewport(St);l.set(o.x*tt.x,o.y*tt.y,o.x*tt.z,o.y*tt.w),X.viewport(l)}n=K.getFrustum(St),w(M,C,Bt,Y,xt,this.type)}K.isPointLightShadow!==!0&&this.type===fo&&E(K,C),K.needsUpdate=!1}y=this.type,v.needsUpdate=!1,i.setRenderTarget(F,U,H)};function E(R,M){let C=t.update(b);g.defines.VSM_SAMPLES!==R.blurSamples&&(g.defines.VSM_SAMPLES=R.blurSamples,_.defines.VSM_SAMPLES=R.blurSamples,g.needsUpdate=!0,_.needsUpdate=!0),R.mapPass===null?R.mapPass=new Qe(r.x,r.y,{format:Ds,type:ai}):(R.mapPass.width!==R.map.width||R.mapPass.height!==R.map.height)&&R.mapPass.setSize(R.map.width,R.map.height),g.uniforms.shadow_pass.value=R.map.depthTexture,g.uniforms.resolution.value.set(R.map.width,R.map.height),g.uniforms.radius.value=R.radius,i.setRenderTarget(R.mapPass),i.clear(),i.renderBufferDirect(M,null,C,g,b,null),_.uniforms.shadow_pass.value=R.mapPass.texture,_.uniforms.resolution.value.set(R.map.width,R.map.height),_.uniforms.radius.value=R.radius,i.setRenderTarget(R.map),i.clear(),i.renderBufferDirect(M,null,C,_,b,null)}function I(R,M,C,F){let U=null,H=C.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(H!==void 0)U=H;else if(U=C.isPointLight===!0?u:h,i.localClippingEnabled&&M.clipShadows===!0&&Array.isArray(M.clippingPlanes)&&M.clippingPlanes.length!==0||M.displacementMap&&M.displacementScale!==0||M.alphaMap&&M.alphaTest>0||M.map&&M.alphaTest>0||M.alphaToCoverage===!0){let X=U.uuid,V=M.uuid,Z=d[X];Z===void 0&&(Z={},d[X]=Z);let et=Z[V];et===void 0&&(et=U.clone(),Z[V]=et,M.addEventListener("dispose",N)),U=et}if(U.visible=M.visible,U.wireframe=M.wireframe,F===fo?U.side=M.shadowSide!==null?M.shadowSide:M.side:U.side=M.shadowSide!==null?M.shadowSide:m[M.side],U.alphaMap=M.alphaMap,U.alphaTest=M.alphaToCoverage===!0?.5:M.alphaTest,U.map=M.map,U.clipShadows=M.clipShadows,U.clippingPlanes=M.clippingPlanes,U.clipIntersection=M.clipIntersection,U.displacementMap=M.displacementMap,U.displacementScale=M.displacementScale,U.displacementBias=M.displacementBias,U.wireframeLinewidth=M.wireframeLinewidth,U.linewidth=M.linewidth,C.isPointLight===!0&&U.isMeshDistanceMaterial===!0){let X=i.properties.get(U);X.light=C}return U}function w(R,M,C,F,U,H){if(R.visible===!1)return;if(R.layers.test(U)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&H===fo)&&(!R.frustumCulled||R.intersectsFrustum(n))){R.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,R.matrixWorld);let Z=t.update(R),et=R.material;if(Array.isArray(et)){let Y=Z.groups;for(let K=0,J=Y.length;K<J;K++){let it=Y[K],ht=et[it.materialIndex];if(ht&&ht.visible){let xt=I(R,ht,F,H);R.onBeforeShadow(i,R,M,C,Z,xt,it),i.renderBufferDirect(C,null,Z,xt,R,it),R.onAfterShadow(i,R,M,C,Z,xt,it)}}}else if(et.visible){let Y=I(R,et,F,H);R.onBeforeShadow(i,R,M,C,Z,Y,null),i.renderBufferDirect(C,null,Z,Y,R,null),R.onAfterShadow(i,R,M,C,Z,Y,null)}}let V=R.children;for(let Z=0,et=V.length;Z<et;Z++)w(V[Z],M,C,F,U,H)}function N(R){R.target.removeEventListener("dispose",N);for(let C in d){let F=d[C],U=R.target.uuid;U in F&&(F[U].dispose(),delete F[U])}}}function ib(i,t){function e(){let O=!1,ot=new ze,gt=null,Mt=new ze(0,0,0,0);return{setMask:function(Nt){gt!==Nt&&!O&&(i.colorMask(Nt,Nt,Nt,Nt),gt=Nt)},setLocked:function(Nt){O=Nt},setClear:function(Nt,Ut,ie,_t,he){he===!0&&(Nt*=_t,Ut*=_t,ie*=_t),ot.set(Nt,Ut,ie,_t),Mt.equals(ot)===!1&&(i.clearColor(Nt,Ut,ie,_t),Mt.copy(ot))},reset:function(){O=!1,gt=null,Mt.set(-1,0,0,0)}}}function n(){let O=!1,ot=!1,gt=null,Mt=null,Nt=null;return{setReversed:function(Ut){if(ot!==Ut){let ie=t.get("EXT_clip_control");Ut?ie.clipControlEXT(ie.LOWER_LEFT_EXT,ie.ZERO_TO_ONE_EXT):ie.clipControlEXT(ie.LOWER_LEFT_EXT,ie.NEGATIVE_ONE_TO_ONE_EXT),ot=Ut;let _t=Nt;Nt=null,this.setClear(_t)}},getReversed:function(){return ot},setTest:function(Ut){Ut?Dt(i.DEPTH_TEST):Yt(i.DEPTH_TEST)},setMask:function(Ut){gt!==Ut&&!O&&(i.depthMask(Ut),gt=Ut)},setFunc:function(Ut){if(ot&&(Ut=ig[Ut]),Mt!==Ut){switch(Ut){case Lc:i.depthFunc(i.NEVER);break;case Ic:i.depthFunc(i.ALWAYS);break;case Nc:i.depthFunc(i.LESS);break;case Kr:i.depthFunc(i.LEQUAL);break;case Dc:i.depthFunc(i.EQUAL);break;case Uc:i.depthFunc(i.GEQUAL);break;case Oc:i.depthFunc(i.GREATER);break;case Fc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Mt=Ut}},setLocked:function(Ut){O=Ut},setClear:function(Ut){Nt!==Ut&&(Nt=Ut,ot&&(Ut=1-Ut),i.clearDepth(Ut))},reset:function(){O=!1,gt=null,Mt=null,Nt=null,ot=!1}}}function r(){let O=!1,ot=null,gt=null,Mt=null,Nt=null,Ut=null,ie=null,_t=null,he=null;return{setTest:function(Gt){O||(Gt?Dt(i.STENCIL_TEST):Yt(i.STENCIL_TEST))},setMask:function(Gt){ot!==Gt&&!O&&(i.stencilMask(Gt),ot=Gt)},setFunc:function(Gt,at,ue){(gt!==Gt||Mt!==at||Nt!==ue)&&(i.stencilFunc(Gt,at,ue),gt=Gt,Mt=at,Nt=ue)},setOp:function(Gt,at,ue){(Ut!==Gt||ie!==at||_t!==ue)&&(i.stencilOp(Gt,at,ue),Ut=Gt,ie=at,_t=ue)},setLocked:function(Gt){O=Gt},setClear:function(Gt){he!==Gt&&(i.clearStencil(Gt),he=Gt)},reset:function(){O=!1,ot=null,gt=null,Mt=null,Nt=null,Ut=null,ie=null,_t=null,he=null}}}let o=new e,l=new n,h=new r,u={},d=new WeakMap,p={},m={},g={},_=new WeakMap,S=[],b=null,v=!1,y=null,E=null,I=null,w=null,N=null,R=null,M=null,C=new ne(0,0,0),F=0,U=!1,H=null,X=null,V=null,Z=null,et=null,Y=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),K=!1,J=0,it=i.getParameter(i.VERSION);it.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(it)[1]),K=J>=1):it.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(it)[1]),K=J>=2);let ht=null,xt={},St=i.getParameter(i.SCISSOR_BOX),Bt=i.getParameter(i.VIEWPORT),tt=new ze().fromArray(St),wt=new ze().fromArray(Bt);function zt(O,ot,gt,Mt){let Nt=new Uint8Array(4),Ut=i.createTexture();i.bindTexture(O,Ut),i.texParameteri(O,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(O,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ie=0;ie<gt;ie++)O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY?i.texImage3D(ot,0,i.RGBA,1,1,Mt,0,i.RGBA,i.UNSIGNED_BYTE,Nt):i.texImage2D(ot+ie,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Nt);return Ut}let Jt={};Jt[i.TEXTURE_2D]=zt(i.TEXTURE_2D,i.TEXTURE_2D,1),Jt[i.TEXTURE_CUBE_MAP]=zt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Jt[i.TEXTURE_2D_ARRAY]=zt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Jt[i.TEXTURE_3D]=zt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),o.setClear(0,0,0,1),l.setClear(1),h.setClear(0),Dt(i.DEPTH_TEST),l.setFunc(Kr),It(!1),ae(Ud),Dt(i.CULL_FACE),yt(os);function Dt(O){p[O]!==!0&&(i.enable(O),p[O]=!0)}function Yt(O){p[O]!==!1&&(i.disable(O),p[O]=!1)}function Ne(O,ot){return O===i.FRAMEBUFFER?g[i.DRAW_FRAMEBUFFER]===ot&&g[i.READ_FRAMEBUFFER]===ot?!1:(i.bindFramebuffer(i.FRAMEBUFFER,ot),g[i.DRAW_FRAMEBUFFER]=ot,g[i.READ_FRAMEBUFFER]=ot,!0):g[O]===ot?!1:(i.bindFramebuffer(O,ot),g[O]=ot,!0)}function $t(O){return O===i.FRAMEBUFFER&&(O=i.DRAW_FRAMEBUFFER),g[O]||null}function de(O,ot){let gt=S,Mt=!1;if(O){gt=_.get(ot),gt===void 0&&(gt=[],_.set(ot,gt));let Nt=O.textures;if(gt.length!==Nt.length||gt[0]!==i.COLOR_ATTACHMENT0){for(let Ut=0,ie=Nt.length;Ut<ie;Ut++)gt[Ut]=i.COLOR_ATTACHMENT0+Ut;gt.length=Nt.length,Mt=!0}}else gt[0]!==i.BACK&&(gt[0]=i.BACK,Mt=!0);Mt&&i.drawBuffers(gt)}function be(O){return b!==O?(i.useProgram(O),b=O,!0):!1}let dt={[dr]:i.FUNC_ADD,[Tm]:i.FUNC_SUBTRACT,[Em]:i.FUNC_REVERSE_SUBTRACT};dt[Am]=i.MIN,dt[Cm]=i.MAX;let Tt={[Pm]:i.ZERO,[Rm]:i.ONE,[Lm]:i.SRC_COLOR,[Bd]:i.SRC_ALPHA,[Fm]:i.SRC_ALPHA_SATURATE,[Um]:i.DST_COLOR,[Nm]:i.DST_ALPHA,[Im]:i.ONE_MINUS_SRC_COLOR,[zd]:i.ONE_MINUS_SRC_ALPHA,[Om]:i.ONE_MINUS_DST_COLOR,[Dm]:i.ONE_MINUS_DST_ALPHA,[Bm]:i.CONSTANT_COLOR,[zm]:i.ONE_MINUS_CONSTANT_COLOR,[km]:i.CONSTANT_ALPHA,[Gm]:i.ONE_MINUS_CONSTANT_ALPHA};function yt(O,ot,gt,Mt,Nt,Ut,ie,_t,he,Gt){if(O===os){v===!0&&(Yt(i.BLEND),v=!1);return}if(v===!1&&(Dt(i.BLEND),v=!0),O!==wm){if(O!==y||Gt!==U){if((E!==dr||N!==dr)&&(i.blendEquation(i.FUNC_ADD),E=dr,N=dr),Gt)switch(O){case po:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ur:i.blendFunc(i.ONE,i.ONE);break;case Od:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Fd:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ee("WebGLState: Invalid blending: ",O);break}else switch(O){case po:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ur:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Od:ee("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Fd:ee("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ee("WebGLState: Invalid blending: ",O);break}I=null,w=null,R=null,M=null,C.set(0,0,0),F=0,y=O,U=Gt}return}Nt=Nt||ot,Ut=Ut||gt,ie=ie||Mt,(ot!==E||Nt!==N)&&(i.blendEquationSeparate(dt[ot],dt[Nt]),E=ot,N=Nt),(gt!==I||Mt!==w||Ut!==R||ie!==M)&&(i.blendFuncSeparate(Tt[gt],Tt[Mt],Tt[Ut],Tt[ie]),I=gt,w=Mt,R=Ut,M=ie),(_t.equals(C)===!1||he!==F)&&(i.blendColor(_t.r,_t.g,_t.b,he),C.copy(_t),F=he),y=O,U=!1}function Xt(O,ot){O.side===Zi?Yt(i.CULL_FACE):Dt(i.CULL_FACE);let gt=O.side===_i;ot&&(gt=!gt),It(gt),O.blending===po&&O.transparent===!1?yt(os):yt(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),l.setFunc(O.depthFunc),l.setTest(O.depthTest),l.setMask(O.depthWrite),o.setMask(O.colorWrite);let Mt=O.stencilWrite;h.setTest(Mt),Mt&&(h.setMask(O.stencilWriteMask),h.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),h.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),fe(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?Dt(i.SAMPLE_ALPHA_TO_COVERAGE):Yt(i.SAMPLE_ALPHA_TO_COVERAGE)}function It(O){H!==O&&(O?i.frontFace(i.CW):i.frontFace(i.CCW),H=O)}function ae(O){O!==Mm?(Dt(i.CULL_FACE),O!==X&&(O===Ud?i.cullFace(i.BACK):O===Sm?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Yt(i.CULL_FACE),X=O}function qt(O){O!==V&&(K&&i.lineWidth(O),V=O)}function fe(O,ot,gt){O?(Dt(i.POLYGON_OFFSET_FILL),(Z!==ot||et!==gt)&&(Z=ot,et=gt,l.getReversed()&&(ot=-ot,gt=-gt),i.polygonOffset(ot,gt))):Yt(i.POLYGON_OFFSET_FILL)}function xe(O){O?Dt(i.SCISSOR_TEST):Yt(i.SCISSOR_TEST)}function Ae(O){O===void 0&&(O=i.TEXTURE0+Y-1),ht!==O&&(i.activeTexture(O),ht=O)}function G(O,ot,gt){gt===void 0&&(ht===null?gt=i.TEXTURE0+Y-1:gt=ht);let Mt=xt[gt];Mt===void 0&&(Mt={type:void 0,texture:void 0},xt[gt]=Mt),(Mt.type!==O||Mt.texture!==ot)&&(ht!==gt&&(i.activeTexture(gt),ht=gt),i.bindTexture(O,ot||Jt[O]),Mt.type=O,Mt.texture=ot)}function We(){let O=xt[ht];O!==void 0&&O.type!==void 0&&(i.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function pe(){try{i.compressedTexImage2D(...arguments)}catch(O){ee("WebGLState:",O)}}function De(){try{i.compressedTexImage3D(...arguments)}catch(O){ee("WebGLState:",O)}}function Et(){try{i.texSubImage2D(...arguments)}catch(O){ee("WebGLState:",O)}}function Ge(){try{i.texSubImage3D(...arguments)}catch(O){ee("WebGLState:",O)}}function Kt(){try{i.compressedTexSubImage2D(...arguments)}catch(O){ee("WebGLState:",O)}}function se(){try{i.compressedTexSubImage3D(...arguments)}catch(O){ee("WebGLState:",O)}}function D(){try{i.texStorage2D(...arguments)}catch(O){ee("WebGLState:",O)}}function T(){try{i.texStorage3D(...arguments)}catch(O){ee("WebGLState:",O)}}function $(){try{i.texImage2D(...arguments)}catch(O){ee("WebGLState:",O)}}function mt(){try{i.texImage3D(...arguments)}catch(O){ee("WebGLState:",O)}}function ut(O){return m[O]!==void 0?m[O]:i.getParameter(O)}function Ct(O,ot){m[O]!==ot&&(i.pixelStorei(O,ot),m[O]=ot)}function Lt(O){tt.equals(O)===!1&&(i.scissor(O.x,O.y,O.z,O.w),tt.copy(O))}function lt(O){wt.equals(O)===!1&&(i.viewport(O.x,O.y,O.z,O.w),wt.copy(O))}function ct(O,ot){let gt=d.get(ot);gt===void 0&&(gt=new WeakMap,d.set(ot,gt));let Mt=gt.get(O);Mt===void 0&&(Mt=i.getUniformBlockIndex(ot,O.name),i.uniformBlockBinding(ot,Mt,Mt),gt.set(O,Mt))}function Pt(O,ot,gt){let Nt=d.get(ot).get(O);u[Nt]!==gt&&(i.bindBufferBase(i.UNIFORM_BUFFER,Nt,gt),u[Nt]=gt)}function Zt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),l.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),p={},m={},ht=null,xt={},g={},u={},_=new WeakMap,S=[],b=null,v=!1,y=null,E=null,I=null,w=null,N=null,R=null,M=null,C=new ne(0,0,0),F=0,U=!1,H=null,X=null,V=null,Z=null,et=null,tt.set(0,0,i.canvas.width,i.canvas.height),wt.set(0,0,i.canvas.width,i.canvas.height),o.reset(),l.reset(),h.reset()}return{buffers:{color:o,depth:l,stencil:h},enable:Dt,disable:Yt,bindFramebuffer:Ne,getBoundFramebuffer:$t,drawBuffers:de,useProgram:be,setBlending:yt,setMaterial:Xt,setFlipSided:It,setCullFace:ae,setLineWidth:qt,setPolygonOffset:fe,setScissorTest:xe,activeTexture:Ae,bindTexture:G,unbindTexture:We,compressedTexImage2D:pe,compressedTexImage3D:De,texImage2D:$,texImage3D:mt,pixelStorei:Ct,getParameter:ut,updateUBOMapping:ct,uniformBlockBinding:Pt,texStorage2D:D,texStorage3D:T,texSubImage2D:Et,texSubImage3D:Ge,compressedTexSubImage2D:Kt,compressedTexSubImage3D:se,scissor:Lt,viewport:lt,reset:Zt}}function nb(i,t,e,n,r,o,l){let h=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,u=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),d=new pt,p=new WeakMap,m=new Set,g,_=new WeakMap,S=new Set,b=new FinalizationRegistry(D=>S.delete(D)),v=!1;try{v=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function y(D,T){return v?new OffscreenCanvas(D,T):ca("canvas")}function E(D,T,$){let mt=1,ut=se(D);if((ut.width>$||ut.height>$)&&(mt=$/Math.max(ut.width,ut.height)),mt<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){let Ct=Math.floor(mt*ut.width),Lt=Math.floor(mt*ut.height);g===void 0&&(g=y(Ct,Lt));let lt=T?y(Ct,Lt):g;return lt.width=Ct,lt.height=Lt,lt.getContext("2d").drawImage(D,0,0,Ct,Lt),re("WebGLRenderer: Texture has been resized from ("+ut.width+"x"+ut.height+") to ("+Ct+"x"+Lt+")."),lt}else return"data"in D&&re("WebGLRenderer: Image in DataTexture is too big ("+ut.width+"x"+ut.height+")."),D;return D}function I(D){return D.type===qi&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:D.generateMipmaps}function w(D){i.generateMipmap(D)}function N(D){return D.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?i.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function R(D,T,$,mt,ut,Ct=!1){if(D!==null){if(i[D]!==void 0)return i[D];re("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let Lt;mt&&(Lt=t.get("EXT_texture_norm16"),Lt||re("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let lt=T;if(T===i.RED&&($===i.FLOAT&&(lt=i.R32F),$===i.HALF_FLOAT&&(lt=i.R16F),$===i.UNSIGNED_BYTE&&(lt=i.R8),$===i.UNSIGNED_SHORT&&Lt&&(lt=Lt.R16_EXT),$===i.SHORT&&Lt&&(lt=Lt.R16_SNORM_EXT)),T===i.RED_INTEGER&&($===i.UNSIGNED_BYTE&&(lt=i.R8UI),$===i.UNSIGNED_SHORT&&(lt=i.R16UI),$===i.UNSIGNED_INT&&(lt=i.R32UI),$===i.BYTE&&(lt=i.R8I),$===i.SHORT&&(lt=i.R16I),$===i.INT&&(lt=i.R32I)),T===i.RG&&($===i.FLOAT&&(lt=i.RG32F),$===i.HALF_FLOAT&&(lt=i.RG16F),$===i.UNSIGNED_BYTE&&(lt=i.RG8),$===i.UNSIGNED_SHORT&&Lt&&(lt=Lt.RG16_EXT),$===i.SHORT&&Lt&&(lt=Lt.RG16_SNORM_EXT)),T===i.RG_INTEGER&&($===i.UNSIGNED_BYTE&&(lt=i.RG8UI),$===i.UNSIGNED_SHORT&&(lt=i.RG16UI),$===i.UNSIGNED_INT&&(lt=i.RG32UI),$===i.BYTE&&(lt=i.RG8I),$===i.SHORT&&(lt=i.RG16I),$===i.INT&&(lt=i.RG32I)),T===i.RGB_INTEGER&&($===i.UNSIGNED_BYTE&&(lt=i.RGB8UI),$===i.UNSIGNED_SHORT&&(lt=i.RGB16UI),$===i.UNSIGNED_INT&&(lt=i.RGB32UI),$===i.BYTE&&(lt=i.RGB8I),$===i.SHORT&&(lt=i.RGB16I),$===i.INT&&(lt=i.RGB32I)),T===i.RGBA_INTEGER&&($===i.UNSIGNED_BYTE&&(lt=i.RGBA8UI),$===i.UNSIGNED_SHORT&&(lt=i.RGBA16UI),$===i.UNSIGNED_INT&&(lt=i.RGBA32UI),$===i.BYTE&&(lt=i.RGBA8I),$===i.SHORT&&(lt=i.RGBA16I),$===i.INT&&(lt=i.RGBA32I)),T===i.RGB&&($===i.UNSIGNED_SHORT&&Lt&&(lt=Lt.RGB16_EXT),$===i.SHORT&&Lt&&(lt=Lt.RGB16_SNORM_EXT),$===i.UNSIGNED_INT_5_9_9_9_REV&&(lt=i.RGB9_E5),$===i.UNSIGNED_INT_10F_11F_11F_REV&&(lt=i.R11F_G11F_B10F)),T===i.RGBA){let ct=Ct?la:Me.getTransfer(ut);$===i.FLOAT&&(lt=i.RGBA32F),$===i.HALF_FLOAT&&(lt=i.RGBA16F),$===i.UNSIGNED_BYTE&&(lt=ct===Le?i.SRGB8_ALPHA8:i.RGBA8),$===i.UNSIGNED_SHORT&&Lt&&(lt=Lt.RGBA16_EXT),$===i.SHORT&&Lt&&(lt=Lt.RGBA16_SNORM_EXT),$===i.UNSIGNED_SHORT_4_4_4_4&&(lt=i.RGBA4),$===i.UNSIGNED_SHORT_5_5_5_1&&(lt=i.RGB5_A1)}return(lt===i.R16F||lt===i.R32F||lt===i.RG16F||lt===i.RG32F||lt===i.RGBA16F||lt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),lt}function M(D,T){let $;return D?T===null||T===_n||T===mr?$=i.DEPTH24_STENCIL8:T===qi?$=i.DEPTH32F_STENCIL8:T===mo&&($=i.DEPTH24_STENCIL8,re("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===_n||T===mr?$=i.DEPTH_COMPONENT24:T===qi?$=i.DEPTH_COMPONENT32F:T===mo&&($=i.DEPTH_COMPONENT16),$}function C(D,T){return I(D)===!0||D.isFramebufferTexture&&D.minFilter!==Ye&&D.minFilter!==Ei?Math.log2(Math.max(T.width,T.height))+1:D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?T.mipmaps.length:1}function F(D){let T=new WeakRef(D);n.get(D).__ref=T,S.add(T),b.register(D,T,T)}function U(D){let T=n.get(D).__ref;T!==void 0&&(S.delete(T),b.unregister(T))}function H(D){V(D.target)}function X(D){Z(D.target)}function V(D){D.removeEventListener("dispose",H),U(D),Y(D),D.isVideoTexture&&p.delete(D),D.isHTMLTexture&&m.delete(D)}function Z(D){D.removeEventListener("dispose",X),U(D),J(D)}function et(){for(let D of S){let T=D.deref();T!==void 0&&(T.isRenderTarget===!0?Z(T):V(T))}S.clear(),m.clear()}function Y(D){let T=n.get(D);if(T.__webglInit===void 0)return;let $=D.source,mt=_.get($);if(mt){let ut=mt[T.__cacheKey];ut.usedTimes--,ut.usedTimes===0&&K(D),Object.keys(mt).length===0&&_.delete($)}n.remove(D)}function K(D){let T=n.get(D);i.deleteTexture(T.__webglTexture);let $=D.source,mt=_.get($);delete mt[T.__cacheKey],l.memory.textures--}function J(D){let T=n.get(D);T.__depthDisposeCallback&&T.__depthDisposeCallback();let $=D.depthTexture;if($&&$.renderTarget===D&&V($),D.isWebGLCubeRenderTarget)for(let ut=0;ut<6;ut++){if(Array.isArray(T.__webglFramebuffer[ut]))for(let Ct=0;Ct<T.__webglFramebuffer[ut].length;Ct++)i.deleteFramebuffer(T.__webglFramebuffer[ut][Ct]);else i.deleteFramebuffer(T.__webglFramebuffer[ut]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[ut])}else{if(Array.isArray(T.__webglFramebuffer))for(let ut=0;ut<T.__webglFramebuffer.length;ut++)i.deleteFramebuffer(T.__webglFramebuffer[ut]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let ut=0;ut<T.__webglColorRenderbuffer.length;ut++)T.__webglColorRenderbuffer[ut]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[ut]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let mt=D.textures;for(let ut=0,Ct=mt.length;ut<Ct;ut++){let Lt=n.get(mt[ut]);Lt.__webglTexture&&(i.deleteTexture(Lt.__webglTexture),l.memory.textures--),n.remove(mt[ut])}n.remove(D)}let it=0;function ht(){it=0}function xt(){return it}function St(D){it=D}function Bt(){let D=it;return D>=r.maxTextures&&re("WebGLTextures: Trying to use "+(D+1)+" texture units while this GPU supports only "+r.maxTextures),it+=1,D}function tt(D){let T=[];return T.push(D.wrapS),T.push(D.wrapT),T.push(D.wrapR||0),T.push(D.magFilter),T.push(D.minFilter),T.push(D.anisotropy),T.push(D.internalFormat),T.push(D.format),T.push(D.type),T.push(D.generateMipmaps),T.push(D.mipmapsAutoUpdate),T.push(D.premultiplyAlpha),T.push(D.flipY),T.push(D.unpackAlignment),T.push(D.colorSpace),T.join()}function wt(D,T){let $=n.get(D);if(D.isVideoTexture&&Ge(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&$.__version!==D.version){let mt=D.image;if(mt===null)re("WebGLRenderer: Texture marked for update but no image data found.");else if(mt.complete===!1)re("WebGLRenderer: Texture marked for update but image is incomplete");else{yt($,D,T);return}}else D.isExternalTexture&&($.__webglTexture=D.sourceTexture?D.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,$.__webglTexture,i.TEXTURE0+T)}function zt(D,T){let $=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&$.__version!==D.version){yt($,D,T);return}else D.isExternalTexture&&($.__webglTexture=D.sourceTexture?D.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,$.__webglTexture,i.TEXTURE0+T)}function Jt(D,T){let $=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&$.__version!==D.version){yt($,D,T);return}e.bindTexture(i.TEXTURE_3D,$.__webglTexture,i.TEXTURE0+T)}function Dt(D,T){let $=n.get(D);if(D.version>0&&$.__version!==D.version){Xt($,D,T);return}e.bindTexture(i.TEXTURE_CUBE_MAP,$.__webglTexture,i.TEXTURE0+T)}let Yt={[Bc]:i.REPEAT,[wn]:i.CLAMP_TO_EDGE,[zc]:i.MIRRORED_REPEAT},Ne={[Ye]:i.NEAREST,[uh]:i.NEAREST_MIPMAP_NEAREST,[Vd]:i.NEAREST_MIPMAP_LINEAR,[Ei]:i.LINEAR,[Wm]:i.LINEAR_MIPMAP_NEAREST,[pr]:i.LINEAR_MIPMAP_LINEAR},$t={[Ym]:i.NEVER,[Kd]:i.ALWAYS,[Jm]:i.LESS,[Jd]:i.LEQUAL,[$m]:i.EQUAL,[$d]:i.GEQUAL,[Km]:i.GREATER,[jm]:i.NOTEQUAL};function de(D,T){let $=T.magFilter,mt=T.minFilter;if(T.type===qi&&T.format!==An&&T.format!==In&&t.has("OES_texture_float_linear")===!1&&(($!==Ye||mt!==Ye&&mt!==uh)&&Tn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),$=Ye,mt=mt!==Ye&&mt!==Ei&&T.mipmaps.length>0?uh:Ye),i.texParameteri(D,i.TEXTURE_WRAP_S,Yt[T.wrapS]),i.texParameteri(D,i.TEXTURE_WRAP_T,Yt[T.wrapT]),(D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY)&&i.texParameteri(D,i.TEXTURE_WRAP_R,Yt[T.wrapR]),i.texParameteri(D,i.TEXTURE_MAG_FILTER,Ne[$]),i.texParameteri(D,i.TEXTURE_MIN_FILTER,Ne[mt]),T.compareFunction&&(i.texParameteri(D,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(D,i.TEXTURE_COMPARE_FUNC,$t[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Ye||T.minFilter!==Vd&&T.minFilter!==pr||T.type===qi&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let ut=t.get("EXT_texture_filter_anisotropic");i.texParameterf(D,ut.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,r.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function be(D,T){let $=!1;D.__webglInit===void 0&&(D.__webglInit=!0,T.addEventListener("dispose",H),F(T));let mt=T.source,ut=_.get(mt);ut===void 0&&(ut={},_.set(mt,ut));let Ct=tt(T);if(Ct!==D.__cacheKey){ut[Ct]===void 0&&(ut[Ct]={texture:i.createTexture(),usedTimes:0},l.memory.textures++,$=!0),ut[Ct].usedTimes++;let Lt=ut[D.__cacheKey];Lt!==void 0&&(ut[D.__cacheKey].usedTimes--,Lt.usedTimes===0&&K(T)),D.__cacheKey=Ct,D.__webglTexture=ut[Ct].texture}return $}function dt(D,T,$){return Math.floor(Math.floor(D/$)/T)}function Tt(D,T,$,mt){let Ct=D.updateRanges;if(Ct.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,T.width,T.height,$,mt,T.data);else{Ct.sort((Zt,O)=>Zt.start-O.start);let Lt=0;for(let Zt=1;Zt<Ct.length;Zt++){let O=Ct[Lt],ot=Ct[Zt],gt=O.start+O.count,Mt=dt(ot.start,T.width,4),Nt=dt(O.start,T.width,4);ot.start<=gt+1&&Mt===Nt&&dt(ot.start+ot.count-1,T.width,4)===Mt?O.count=Math.max(O.count,ot.start+ot.count-O.start):(++Lt,Ct[Lt]=ot)}Ct.length=Lt+1;let lt=e.getParameter(i.UNPACK_ROW_LENGTH),ct=e.getParameter(i.UNPACK_SKIP_PIXELS),Pt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,T.width);for(let Zt=0,O=Ct.length;Zt<O;Zt++){let ot=Ct[Zt],gt=Math.floor(ot.start/4),Mt=Math.ceil(ot.count/4),Nt=gt%T.width,Ut=Math.floor(gt/T.width),ie=Mt,_t=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Nt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Ut),e.texSubImage2D(i.TEXTURE_2D,0,Nt,Ut,ie,_t,$,mt,T.data)}D.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,lt),e.pixelStorei(i.UNPACK_SKIP_PIXELS,ct),e.pixelStorei(i.UNPACK_SKIP_ROWS,Pt)}}function yt(D,T,$){let mt=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(mt=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(mt=i.TEXTURE_3D);let ut=be(D,T),Ct=T.source;e.bindTexture(mt,D.__webglTexture,i.TEXTURE0+$);let Lt=n.get(Ct);if(Ct.version!==Lt.__version||ut===!0){if(e.activeTexture(i.TEXTURE0+$),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let _t=Me.getPrimaries(Me.workingColorSpace),he=T.colorSpace===ls?null:Me.getPrimaries(T.colorSpace),Gt=T.colorSpace===ls||_t===he?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Gt)}e.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment);let ct=E(T.image,!1,r.maxTextureSize);ct=Kt(T,ct);let Pt=o.convert(T.format,T.colorSpace),Zt=o.convert(T.type),O=R(T.internalFormat,Pt,Zt,T.normalized,T.colorSpace,T.isVideoTexture);de(mt,T);let ot,gt=T.mipmaps,Mt=T.isVideoTexture!==!0,Nt=Lt.__version===void 0||ut===!0,Ut=Ct.dataReady,ie=C(T,ct);if(T.isDepthTexture)O=M(T.format===In,T.type),Nt&&(Mt?e.texStorage2D(i.TEXTURE_2D,1,O,ct.width,ct.height):e.texImage2D(i.TEXTURE_2D,0,O,ct.width,ct.height,0,Pt,Zt,null));else if(T.isDataTexture)if(gt.length>0){Mt&&Nt&&e.texStorage2D(i.TEXTURE_2D,ie,O,gt[0].width,gt[0].height);for(let _t=0,he=gt.length;_t<he;_t++)ot=gt[_t],Mt?Ut&&e.texSubImage2D(i.TEXTURE_2D,_t,0,0,ot.width,ot.height,Pt,Zt,ot.data):e.texImage2D(i.TEXTURE_2D,_t,O,ot.width,ot.height,0,Pt,Zt,ot.data);T.generateMipmaps=!1}else Mt?(Nt&&e.texStorage2D(i.TEXTURE_2D,ie,O,ct.width,ct.height),Ut&&Tt(T,ct,Pt,Zt)):e.texImage2D(i.TEXTURE_2D,0,O,ct.width,ct.height,0,Pt,Zt,ct.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){Mt&&Nt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ie,O,gt[0].width,gt[0].height,ct.depth);for(let _t=0,he=gt.length;_t<he;_t++)if(ot=gt[_t],T.format!==vn)if(Pt!==null)if(Mt){if(Ut)if(T.layerUpdates.size>0){let Gt=lf(ot.width,ot.height,T.format,T.type);for(let at of T.layerUpdates){let ue=ot.data.subarray(at*Gt/ot.data.BYTES_PER_ELEMENT,(at+1)*Gt/ot.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,_t,0,0,at,ot.width,ot.height,1,Pt,ue)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,_t,0,0,0,ot.width,ot.height,ct.depth,Pt,ot.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,_t,O,ot.width,ot.height,ct.depth,0,ot.data,0,0);else re("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Mt?Ut&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,_t,0,0,0,ot.width,ot.height,ct.depth,Pt,Zt,ot.data):e.texImage3D(i.TEXTURE_2D_ARRAY,_t,O,ot.width,ot.height,ct.depth,0,Pt,Zt,ot.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{Mt&&Nt&&e.texStorage2D(i.TEXTURE_2D,ie,O,gt[0].width,gt[0].height);for(let _t=0,he=gt.length;_t<he;_t++)ot=gt[_t],T.format!==vn?Pt!==null?Mt?Ut&&e.compressedTexSubImage2D(i.TEXTURE_2D,_t,0,0,ot.width,ot.height,Pt,ot.data):e.compressedTexImage2D(i.TEXTURE_2D,_t,O,ot.width,ot.height,0,ot.data):re("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Mt?Ut&&e.texSubImage2D(i.TEXTURE_2D,_t,0,0,ot.width,ot.height,Pt,Zt,ot.data):e.texImage2D(i.TEXTURE_2D,_t,O,ot.width,ot.height,0,Pt,Zt,ot.data)}else if(T.isDataArrayTexture)if(Mt){if(Nt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ie,O,ct.width,ct.height,ct.depth),Ut)if(T.layerUpdates.size>0){let _t=lf(ct.width,ct.height,T.format,T.type);for(let he of T.layerUpdates){let Gt=ct.data.subarray(he*_t/ct.data.BYTES_PER_ELEMENT,(he+1)*_t/ct.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,he,ct.width,ct.height,1,Pt,Zt,Gt)}T.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ct.width,ct.height,ct.depth,Pt,Zt,ct.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,O,ct.width,ct.height,ct.depth,0,Pt,Zt,ct.data);else if(T.isData3DTexture)Mt?(Nt&&e.texStorage3D(i.TEXTURE_3D,ie,O,ct.width,ct.height,ct.depth),Ut&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ct.width,ct.height,ct.depth,Pt,Zt,ct.data)):e.texImage3D(i.TEXTURE_3D,0,O,ct.width,ct.height,ct.depth,0,Pt,Zt,ct.data);else if(T.isFramebufferTexture){if(Nt)if(Mt)e.texStorage2D(i.TEXTURE_2D,ie,O,ct.width,ct.height);else{let _t=ct.width,he=ct.height;for(let Gt=0;Gt<ie;Gt++)e.texImage2D(i.TEXTURE_2D,Gt,O,_t,he,0,Pt,Zt,null),_t>>=1,he>>=1}}else if(T.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let _t=i.canvas;if(_t.getAttribute("content")!=="drawable"&&_t.setAttribute("content","drawable"),ct.hasAttribute("drawable")||ct.setAttribute("drawable",""),ct.parentNode!==_t){_t.appendChild(ct),m.add(T),_t.onpaint=ue=>{let Xe=ue.changedElements;for(let Ii of m)Xe.includes(Ii.image)&&(Ii.needsUpdate=!0)},_t.requestPaint();return}let he;try{he=_t.getElementImageDefaultSize(ct)}catch(ue){if(ue.name!=="InvalidStateError")throw ue;_t.requestPaint();return}let Gt=Math.ceil(he.width),at=Math.ceil(he.height);if(Gt===0||at===0)return;(Nt||D.__width!==Gt||D.__height!==at)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Gt,at,0,i.RGBA,i.UNSIGNED_BYTE,null),D.__width=Gt,D.__height=at),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,ct,{width:Gt,height:at}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(gt.length>0){if(Mt&&Nt){let _t=se(gt[0]);e.texStorage2D(i.TEXTURE_2D,ie,O,_t.width,_t.height)}for(let _t=0,he=gt.length;_t<he;_t++)ot=gt[_t],Mt?Ut&&e.texSubImage2D(i.TEXTURE_2D,_t,0,0,Pt,Zt,ot):e.texImage2D(i.TEXTURE_2D,_t,O,Pt,Zt,ot);T.generateMipmaps=!1}else if(Mt){if(Nt){let _t=se(ct);e.texStorage2D(i.TEXTURE_2D,ie,O,_t.width,_t.height)}Ut&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Pt,Zt,ct)}else e.texImage2D(i.TEXTURE_2D,0,O,Pt,Zt,ct);I(T)&&T.mipmapsAutoUpdate===!0&&w(mt),Lt.__version=Ct.version,T.onUpdate&&T.onUpdate(T)}D.__version=T.version}function Xt(D,T,$){if(T.image.length!==6)return;let mt=be(D,T),ut=T.source;e.bindTexture(i.TEXTURE_CUBE_MAP,D.__webglTexture,i.TEXTURE0+$);let Ct=n.get(ut);if(ut.version!==Ct.__version||mt===!0){e.activeTexture(i.TEXTURE0+$);let Lt=Me.getPrimaries(Me.workingColorSpace),lt=T.colorSpace===ls?null:Me.getPrimaries(T.colorSpace),ct=T.colorSpace===ls||Lt===lt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ct);let Pt=T.isCompressedTexture||T.image[0].isCompressedTexture,Zt=T.image[0]&&T.image[0].isDataTexture,O=[];for(let at=0;at<6;at++)!Pt&&!Zt?O[at]=E(T.image[at],!0,r.maxCubemapSize):O[at]=Zt?T.image[at].image:T.image[at],O[at]=Kt(T,O[at]);let ot=O[0],gt=o.convert(T.format,T.colorSpace),Mt=o.convert(T.type),Nt=R(T.internalFormat,gt,Mt,T.normalized,T.colorSpace),Ut=T.isVideoTexture!==!0,ie=Ct.__version===void 0||mt===!0,_t=ut.dataReady,he=C(T,ot);de(i.TEXTURE_CUBE_MAP,T);let Gt;if(T.isDepthTexture){if(Nt=M(T.format===In,T.type),ie)if(Ut)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,Nt,ot.width,ot.height);else for(let at=0;at<6;at++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,Nt,ot.width,ot.height,0,gt,Mt,null)}else if(Pt){Ut&&ie&&e.texStorage2D(i.TEXTURE_CUBE_MAP,he,Nt,ot.width,ot.height);for(let at=0;at<6;at++){Gt=O[at].mipmaps;for(let ue=0;ue<Gt.length;ue++){let Xe=Gt[ue];T.format!==vn?gt!==null?Ut?_t&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,ue,0,0,Xe.width,Xe.height,gt,Xe.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,ue,Nt,Xe.width,Xe.height,0,Xe.data):re("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ut?_t&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,ue,0,0,Xe.width,Xe.height,gt,Mt,Xe.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,ue,Nt,Xe.width,Xe.height,0,gt,Mt,Xe.data)}}}else{if(Gt=T.mipmaps,Ut&&ie){Gt.length>0&&he++;let at=se(O[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,he,Nt,at.width,at.height)}for(let at=0;at<6;at++)if(Zt){Ut?_t&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,0,0,O[at].width,O[at].height,gt,Mt,O[at].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,Nt,O[at].width,O[at].height,0,gt,Mt,O[at].data);for(let ue=0;ue<Gt.length;ue++){let Ii=Gt[ue].image[at].image;Ut?_t&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,ue+1,0,0,Ii.width,Ii.height,gt,Mt,Ii.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,ue+1,Nt,Ii.width,Ii.height,0,gt,Mt,Ii.data)}}else{Ut?_t&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,0,0,gt,Mt,O[at]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,Nt,gt,Mt,O[at]);for(let ue=0;ue<Gt.length;ue++){let Xe=Gt[ue];Ut?_t&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,ue+1,0,0,gt,Mt,Xe.image[at]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,ue+1,Nt,gt,Mt,Xe.image[at])}}}I(T)&&T.mipmapsAutoUpdate===!0&&w(i.TEXTURE_CUBE_MAP),Ct.__version=ut.version,T.onUpdate&&T.onUpdate(T)}D.__version=T.version}function It(D,T,$,mt,ut,Ct){let Lt=o.convert($.format,$.colorSpace),lt=o.convert($.type),ct=R($.internalFormat,Lt,lt,$.normalized,$.colorSpace),Pt=n.get(T),Zt=n.get($);if(Zt.__renderTarget=T,!Pt.__hasExternalTextures){let O=Math.max(1,T.width>>Ct),ot=Math.max(1,T.height>>Ct);ut===i.TEXTURE_3D||ut===i.TEXTURE_2D_ARRAY?e.texImage3D(ut,Ct,ct,O,ot,T.depth,0,Lt,lt,null):e.texImage2D(ut,Ct,ct,O,ot,0,Lt,lt,null)}e.bindFramebuffer(i.FRAMEBUFFER,D),Et(T)?h.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,mt,ut,Zt.__webglTexture,0,De(T)):(ut===i.TEXTURE_2D||ut>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ut<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,mt,ut,Zt.__webglTexture,Ct),e.bindFramebuffer(i.FRAMEBUFFER,null)}function ae(D,T,$){if(i.bindRenderbuffer(i.RENDERBUFFER,D),T.depthBuffer){let mt=T.depthTexture,ut=mt&&mt.isDepthTexture?mt.type:null,Ct=M(T.stencilBuffer,ut),Lt=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Et(T)?h.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,De(T),Ct,T.width,T.height):$?i.renderbufferStorageMultisample(i.RENDERBUFFER,De(T),Ct,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,Ct,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Lt,i.RENDERBUFFER,D)}else{let mt=T.textures;for(let ut=0;ut<mt.length;ut++){let Ct=mt[ut],Lt=o.convert(Ct.format,Ct.colorSpace),lt=o.convert(Ct.type),ct=R(Ct.internalFormat,Lt,lt,Ct.normalized,Ct.colorSpace);Et(T)?h.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,De(T),ct,T.width,T.height):$?i.renderbufferStorageMultisample(i.RENDERBUFFER,De(T),ct,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,ct,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function qt(D,T,$){let mt=T.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,D),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ut=n.get(T.depthTexture);ut.__renderTarget=T;let Ct=mt?T.depthTexture.image[0]:T.depthTexture.image;(!ut.__webglTexture||Ct.width!==T.width||Ct.height!==T.height)&&(Ct.width=T.width,Ct.height=T.height,T.depthTexture.needsUpdate=!0),mt?Dt(T.depthTexture,0):wt(T.depthTexture,0);let Lt=ut.__webglTexture,lt=De(T),ct=mt?i.TEXTURE_CUBE_MAP_POSITIVE_X+$:i.TEXTURE_2D,Pt=T.depthTexture.format===In?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(T.depthTexture.format===An)Et(T)?h.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Pt,ct,Lt,0,lt):i.framebufferTexture2D(i.FRAMEBUFFER,Pt,ct,Lt,0);else if(T.depthTexture.format===In)Et(T)?h.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Pt,ct,Lt,0,lt):i.framebufferTexture2D(i.FRAMEBUFFER,Pt,ct,Lt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function fe(D){let T=n.get(D),$=D.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==D.depthTexture){let mt=D.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),mt){let ut=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,mt.removeEventListener("dispose",ut)};mt.addEventListener("dispose",ut),T.__depthDisposeCallback=ut}T.__boundDepthTexture=mt}if(D.depthTexture&&!T.__autoAllocateDepthBuffer)if($)for(let mt=0;mt<6;mt++)qt(T.__webglFramebuffer[mt],D,mt);else D.texture.mipmaps.length>0?qt(T.__webglFramebuffer[0],D,0):qt(T.__webglFramebuffer,D,0);else if($){T.__webglDepthbuffer=[];for(let mt=0;mt<6;mt++)if(e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[mt]),T.__webglDepthbuffer[mt]===void 0)T.__webglDepthbuffer[mt]=i.createRenderbuffer(),ae(T.__webglDepthbuffer[mt],D,!1);else{let ut=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ct=T.__webglDepthbuffer[mt];i.bindRenderbuffer(i.RENDERBUFFER,Ct),i.framebufferRenderbuffer(i.FRAMEBUFFER,ut,i.RENDERBUFFER,Ct)}}else if(D.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),ae(T.__webglDepthbuffer,D,!1);else{let ut=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ct=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Ct),i.framebufferRenderbuffer(i.FRAMEBUFFER,ut,i.RENDERBUFFER,Ct)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function xe(D,T,$){let mt=n.get(D);T!==void 0&&It(mt.__webglFramebuffer,D,D.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),$!==void 0&&fe(D)}function Ae(D){let T=D.texture,$=n.get(D),mt=n.get(T);D.addEventListener("dispose",X),F(D);let ut=D.textures,Ct=D.isWebGLCubeRenderTarget===!0,Lt=ut.length>1;if(Lt||(mt.__webglTexture===void 0&&(mt.__webglTexture=i.createTexture()),mt.__version=T.version,l.memory.textures++),Ct){$.__webglFramebuffer=[];for(let lt=0;lt<6;lt++)if(T.mipmaps.length>0){$.__webglFramebuffer[lt]=[];for(let ct=0;ct<T.mipmaps.length;ct++)$.__webglFramebuffer[lt][ct]=i.createFramebuffer()}else $.__webglFramebuffer[lt]=i.createFramebuffer()}else{if(T.mipmaps.length>0){$.__webglFramebuffer=[];for(let lt=0;lt<T.mipmaps.length;lt++)$.__webglFramebuffer[lt]=i.createFramebuffer()}else $.__webglFramebuffer=i.createFramebuffer();if(Lt)for(let lt=0,ct=ut.length;lt<ct;lt++){let Pt=n.get(ut[lt]);Pt.__webglTexture===void 0&&(Pt.__webglTexture=i.createTexture(),l.memory.textures++)}if(D.samples>0&&Et(D)===!1){$.__webglMultisampledFramebuffer=i.createFramebuffer(),$.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,$.__webglMultisampledFramebuffer);for(let lt=0;lt<ut.length;lt++){let ct=ut[lt];$.__webglColorRenderbuffer[lt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,$.__webglColorRenderbuffer[lt]);let Pt=o.convert(ct.format,ct.colorSpace),Zt=o.convert(ct.type),O=R(ct.internalFormat,Pt,Zt,ct.normalized,ct.colorSpace,D.isXRRenderTarget===!0),ot=De(D);i.renderbufferStorageMultisample(i.RENDERBUFFER,ot,O,D.width,D.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+lt,i.RENDERBUFFER,$.__webglColorRenderbuffer[lt])}i.bindRenderbuffer(i.RENDERBUFFER,null),D.depthBuffer&&($.__webglDepthRenderbuffer=i.createRenderbuffer(),ae($.__webglDepthRenderbuffer,D,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Ct){e.bindTexture(i.TEXTURE_CUBE_MAP,mt.__webglTexture),de(i.TEXTURE_CUBE_MAP,T);for(let lt=0;lt<6;lt++)if(T.mipmaps.length>0)for(let ct=0;ct<T.mipmaps.length;ct++)It($.__webglFramebuffer[lt][ct],D,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,ct);else It($.__webglFramebuffer[lt],D,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0);I(T)?w(i.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}else if(Lt){for(let lt=0,ct=ut.length;lt<ct;lt++){let Pt=ut[lt],Zt=n.get(Pt),O=i.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(O=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(O,Zt.__webglTexture),de(O,Pt),It($.__webglFramebuffer,D,Pt,i.COLOR_ATTACHMENT0+lt,O,0),I(Pt)&&w(O)}e.unbindTexture()}else{let lt=i.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(lt=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(lt,mt.__webglTexture),de(lt,T),T.mipmaps.length>0)for(let ct=0;ct<T.mipmaps.length;ct++)It($.__webglFramebuffer[ct],D,T,i.COLOR_ATTACHMENT0,lt,ct);else It($.__webglFramebuffer,D,T,i.COLOR_ATTACHMENT0,lt,0);I(T)?w(lt):T.mipmaps.length>0&&i.texParameteri(lt,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}D.depthBuffer&&fe(D)}function G(D){let T=D.textures;for(let $=0,mt=T.length;$<mt;$++){let ut=T[$];if(I(ut)&&ut.mipmapsAutoUpdate===!0){let Ct=N(D),Lt=n.get(ut).__webglTexture;e.bindTexture(Ct,Lt),w(Ct),e.unbindTexture()}}}let We=[];function pe(D){if(D.samples>0){if(Et(D)===!1){let T=D.textures,$=D.width,mt=D.height,ut=i.COLOR_BUFFER_BIT,Ct=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Lt=n.get(D),lt=T.length>1;if(lt)for(let Pt=0;Pt<T.length;Pt++)e.bindFramebuffer(i.FRAMEBUFFER,Lt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Lt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Lt.__webglMultisampledFramebuffer),D.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Lt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Lt.__webglFramebuffer);for(let Pt=0;Pt<T.length;Pt++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(ut|=i.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(ut|=i.STENCIL_BUFFER_BIT)),lt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Lt.__webglColorRenderbuffer[Pt]);let Zt=n.get(T[Pt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Zt,0)}i.blitFramebuffer(0,0,$,mt,0,0,$,mt,ut,i.NEAREST),u===!0&&(We.length=0,We.push(i.COLOR_ATTACHMENT0+Pt),D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&We.push(Ct),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,We))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),lt)for(let Pt=0;Pt<T.length;Pt++){e.bindFramebuffer(i.FRAMEBUFFER,Lt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pt,i.RENDERBUFFER,Lt.__webglColorRenderbuffer[Pt]);let Zt=n.get(T[Pt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Lt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pt,i.TEXTURE_2D,Zt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Lt.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&u){let T=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function De(D){return Math.min(r.maxSamples,D.samples)}function Et(D){let T=n.get(D);return D.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Ge(D){let T=l.render.frame;p.get(D)!==T&&(p.set(D,T),D.update())}function Kt(D,T){let $=D.colorSpace,mt=D.format,ut=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||$!==aa&&$!==ls&&(Me.getTransfer($)===Le?(mt!==vn||ut!==Ui)&&re("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ee("WebGLTextures: Unsupported texture color space:",$)),T}function se(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(d.width=D.naturalWidth||D.width,d.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(d.width=D.displayWidth,d.height=D.displayHeight):(d.width=D.width,d.height=D.height),d}this.allocateTextureUnit=Bt,this.resetTextureUnits=ht,this.getTextureUnits=xt,this.setTextureUnits=St,this.setTexture2D=wt,this.setTexture2DArray=zt,this.setTexture3D=Jt,this.setTextureCube=Dt,this.rebindTextures=xe,this.setupRenderTarget=Ae,this.updateRenderTargetMipmap=G,this.updateMultisampleRenderTarget=pe,this.setupDepthRenderbuffer=fe,this.setupFrameBufferTexture=It,this.useMultisampledRTT=Et,this.dispose=et}function sb(i,t){function e(n,r=ls){let o,l=Me.getTransfer(r);if(n===Ui)return i.UNSIGNED_BYTE;if(n===fh)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ph)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Xd)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Zd)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Hd)return i.BYTE;if(n===Wd)return i.SHORT;if(n===mo)return i.UNSIGNED_SHORT;if(n===dh)return i.INT;if(n===_n)return i.UNSIGNED_INT;if(n===qi)return i.FLOAT;if(n===ai)return i.HALF_FLOAT;if(n===qd)return i.ALPHA;if(n===Yd)return i.RGB;if(n===vn)return i.RGBA;if(n===An)return i.DEPTH_COMPONENT;if(n===In)return i.DEPTH_STENCIL;if(n===mh)return i.RED;if(n===gh)return i.RED_INTEGER;if(n===Ds)return i.RG;if(n===_h)return i.RG_INTEGER;if(n===vh)return i.RGBA_INTEGER;if(n===$a||n===Ka||n===ja||n===Qa)if(l===Le)if(o=t.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(n===$a)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ka)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ja)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Qa)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=t.get("WEBGL_compressed_texture_s3tc"),o!==null){if(n===$a)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ka)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ja)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Qa)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===xh||n===yh||n===Mh||n===Sh)if(o=t.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(n===xh)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===yh)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Mh)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Sh)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===bh||n===wh||n===Th||n===Eh||n===Ah||n===tl||n===Ch)if(o=t.get("WEBGL_compressed_texture_etc"),o!==null){if(n===bh||n===wh)return l===Le?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(n===Th)return l===Le?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC;if(n===Eh)return o.COMPRESSED_R11_EAC;if(n===Ah)return o.COMPRESSED_SIGNED_R11_EAC;if(n===tl)return o.COMPRESSED_RG11_EAC;if(n===Ch)return o.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Ph||n===Rh||n===Lh||n===Ih||n===Nh||n===Dh||n===Uh||n===Oh||n===Fh||n===Bh||n===zh||n===kh||n===Gh||n===Vh)if(o=t.get("WEBGL_compressed_texture_astc"),o!==null){if(n===Ph)return l===Le?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Rh)return l===Le?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Lh)return l===Le?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ih)return l===Le?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Nh)return l===Le?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Dh)return l===Le?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Uh)return l===Le?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Oh)return l===Le?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Fh)return l===Le?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Bh)return l===Le?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===zh)return l===Le?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===kh)return l===Le?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Gh)return l===Le?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Vh)return l===Le?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Hh||n===Wh||n===Xh)if(o=t.get("EXT_texture_compression_bptc"),o!==null){if(n===Hh)return l===Le?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Wh)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Xh)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Zh||n===qh||n===el||n===Yh)if(o=t.get("EXT_texture_compression_rgtc"),o!==null){if(n===Zh)return o.COMPRESSED_RED_RGTC1_EXT;if(n===qh)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===el)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Yh)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===mr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var rb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ob=`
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

}`,vf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Sa(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new $e({vertexShader:rb,fragmentShader:ob,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Fe(new gn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},xf=class extends Cn{constructor(t,e){super();let n=this,r=null,o=1,l=null,h="local-floor",u=1,d=null,p=null,m=null,g=null,_=null,S=null,b=typeof XRWebGLBinding<"u",v=new vf,y={},E=e.getContextAttributes(),I=null,w=null,N=[],R=[],M=new pt,C=null,F=null,U=new Mi;U.viewport=new ze;let H=new Mi;H.viewport=new ze;let X=[U,H],V=new hh,Z=null,et=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(tt){let wt=N[tt];return wt===void 0&&(wt=new no,N[tt]=wt),wt.getTargetRaySpace()},this.getControllerGrip=function(tt){let wt=N[tt];return wt===void 0&&(wt=new no,N[tt]=wt),wt.getGripSpace()},this.getHand=function(tt){let wt=N[tt];return wt===void 0&&(wt=new no,N[tt]=wt),wt.getHandSpace()};function Y(tt){let wt=R.indexOf(tt.inputSource);if(wt===-1)return;let zt=N[wt];zt!==void 0&&(zt.update(tt.inputSource,tt.frame,d||l),zt.dispatchEvent({type:tt.type,data:tt.inputSource}))}function K(){r.removeEventListener("select",Y),r.removeEventListener("selectstart",Y),r.removeEventListener("selectend",Y),r.removeEventListener("squeeze",Y),r.removeEventListener("squeezestart",Y),r.removeEventListener("squeezeend",Y),r.removeEventListener("end",K),r.removeEventListener("inputsourceschange",J);for(let tt=0;tt<N.length;tt++){let wt=R[tt];wt!==null&&(R[tt]=null,N[tt].disconnect(wt))}Z=null,et=null,v.reset();for(let tt in y)delete y[tt];if(t.setRenderTarget(I),_=null,g=null,m=null,r=null,w=null,Bt.stop(),n.isPresenting=!1,t.setPixelRatio(C),t.setSize(M.width,M.height,!1),F!==null){let tt=F.camera;tt.fov=F.fov,tt.zoom=F.zoom,tt.updateProjectionMatrix(),F=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(tt){o=tt,n.isPresenting===!0&&re("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(tt){h=tt,n.isPresenting===!0&&re("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return d||l},this.setReferenceSpace=function(tt){d=tt},this.getBaseLayer=function(){return g!==null?g:_},this.getBinding=function(){return m===null&&b&&(m=new XRWebGLBinding(r,e)),m},this.getFrame=function(){return S},this.getSession=function(){return r},this.setSession=async function(tt){if(r=tt,r!==null){if(I=t.getRenderTarget(),r.addEventListener("select",Y),r.addEventListener("selectstart",Y),r.addEventListener("selectend",Y),r.addEventListener("squeeze",Y),r.addEventListener("squeezestart",Y),r.addEventListener("squeezeend",Y),r.addEventListener("end",K),r.addEventListener("inputsourceschange",J),E.xrCompatible!==!0&&await e.makeXRCompatible(),C=t.getPixelRatio(),t.getSize(M),b&&"createProjectionLayer"in XRWebGLBinding.prototype){let zt=null,Jt=null,Dt=null;E.depth&&(Dt=E.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,zt=E.stencil?In:An,Jt=E.stencil?mr:_n);let Yt={colorFormat:e.RGBA8,depthFormat:Dt,scaleFactor:o};m=this.getBinding(),g=m.createProjectionLayer(Yt),r.updateRenderState({layers:[g]}),t.setPixelRatio(1),t.setSize(g.textureWidth,g.textureHeight,!1),w=new Qe(g.textureWidth,g.textureHeight,{format:vn,type:Ui,depthTexture:new ns(g.textureWidth,g.textureHeight,Jt,void 0,void 0,void 0,void 0,void 0,void 0,zt),stencilBuffer:E.stencil,colorSpace:t.outputColorSpace,samples:E.antialias?4:0,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1,storeMultisampledDepthBuffer:g.ignoreDepthValues===!1,storeMultisampledStencilBuffer:g.ignoreDepthValues===!1})}else{let zt={antialias:E.antialias,alpha:!0,depth:E.depth,stencil:E.stencil,framebufferScaleFactor:o};_=new XRWebGLLayer(r,e,zt),r.updateRenderState({baseLayer:_}),t.setPixelRatio(1),t.setSize(_.framebufferWidth,_.framebufferHeight,!1),w=new Qe(_.framebufferWidth,_.framebufferHeight,{format:vn,type:Ui,colorSpace:t.outputColorSpace,stencilBuffer:E.stencil,resolveDepthBuffer:_.ignoreDepthValues===!1,resolveStencilBuffer:_.ignoreDepthValues===!1,storeMultisampledDepthBuffer:_.ignoreDepthValues===!1,storeMultisampledStencilBuffer:_.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(u),d=null,l=await r.requestReferenceSpace(h),Bt.setContext(r),Bt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function J(tt){for(let wt=0;wt<tt.removed.length;wt++){let zt=tt.removed[wt],Jt=R.indexOf(zt);Jt>=0&&(R[Jt]=null,N[Jt].disconnect(zt))}for(let wt=0;wt<tt.added.length;wt++){let zt=tt.added[wt],Jt=R.indexOf(zt);if(Jt===-1){for(let Yt=0;Yt<N.length;Yt++)if(Yt>=R.length){R.push(zt),Jt=Yt;break}else if(R[Yt]===null){R[Yt]=zt,Jt=Yt;break}if(Jt===-1)break}let Dt=N[Jt];Dt&&Dt.connect(zt)}}function it(tt,wt){wt===null?tt.matrixWorld.copy(tt.matrix):tt.matrixWorld.multiplyMatrices(wt.matrixWorld,tt.matrix),tt.matrixWorldInverse.copy(tt.matrixWorld).invert()}this.updateCamera=function(tt){if(r===null)return;let wt=tt.near,zt=tt.far;v.texture!==null&&(v.depthNear>0&&(wt=v.depthNear),v.depthFar>0&&(zt=v.depthFar)),V.near=H.near=U.near=wt,V.far=H.far=U.far=zt,(Z!==V.near||et!==V.far)&&(r.updateRenderState({depthNear:V.near,depthFar:V.far}),Z=V.near,et=V.far),V.layers.mask=tt.layers.mask|6,U.layers.mask=V.layers.mask&-5,H.layers.mask=V.layers.mask&-3;let Jt=tt.parent,Dt=V.cameras;it(V,Jt);for(let Yt=0;Yt<Dt.length;Yt++)it(Dt[Yt],Jt);V.projectionMatrix.copy(U.projectionMatrix),V.projectionMatrixInverse.copy(U.projectionMatrixInverse),F===null&&tt.isPerspectiveCamera&&(F={camera:tt,fov:tt.fov,zoom:tt.zoom}),ht(tt,V,Jt)};function ht(tt,wt,zt){zt===null?tt.matrix.copy(wt.matrixWorld):(tt.matrix.copy(zt.matrixWorld),tt.matrix.invert(),tt.matrix.multiply(wt.matrixWorld)),tt.matrix.decompose(tt.position,tt.quaternion,tt.scale),tt.updateMatrixWorld(!0),tt.projectionMatrix.copy(wt.projectionMatrix),tt.projectionMatrixInverse.copy(wt.projectionMatrixInverse),tt.isPerspectiveCamera&&(tt.fov=to*2*Math.atan(1/tt.projectionMatrix.elements[5]),tt.zoom=1)}this.getCamera=function(){return V},this.getFoveation=function(){if(!(g===null&&_===null))return u},this.setFoveation=function(tt){u=tt,g!==null&&(g.fixedFoveation=tt),_!==null&&_.fixedFoveation!==void 0&&(_.fixedFoveation=tt)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(V)},this.getCameraTexture=function(tt){return y[tt]};let xt=null;function St(tt,wt){if(p=wt.getViewerPose(d||l),S=wt,p!==null){let zt=p.views;_!==null&&(t.setRenderTargetFramebuffer(w,_.framebuffer),t.setRenderTarget(w));let Jt=!1;zt.length!==V.cameras.length&&(V.cameras.length=0,Jt=!0);for(let $t=0;$t<zt.length;$t++){let de=zt[$t],be=null;if(_!==null)be=_.getViewport(de);else{let Tt=m.getViewSubImage(g,de);be=Tt.viewport,$t===0&&(t.setRenderTargetTextures(w,Tt.colorTexture,Tt.depthStencilTexture),t.setRenderTarget(w))}let dt=X[$t];dt===void 0&&(dt=new Mi,dt.layers.enable($t),dt.viewport=new ze,X[$t]=dt),dt.matrix.fromArray(de.transform.matrix),dt.matrix.decompose(dt.position,dt.quaternion,dt.scale),dt.projectionMatrix.fromArray(de.projectionMatrix),dt.projectionMatrixInverse.copy(dt.projectionMatrix).invert(),dt.viewport.set(be.x,be.y,be.width,be.height),$t===0&&(V.matrix.copy(dt.matrix),V.matrix.decompose(V.position,V.quaternion,V.scale)),Jt===!0&&V.cameras.push(dt)}let Dt=r.enabledFeatures;if(Dt&&Dt.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&b){m=n.getBinding();let $t=m.getDepthInformation(zt[0]);$t&&$t.isValid&&$t.texture&&v.init($t,r.renderState)}if(Dt&&Dt.includes("camera-access")&&b){t.state.unbindTexture(),m=n.getBinding();for(let $t=0;$t<zt.length;$t++){let de=zt[$t].camera;if(de){let be=y[de];be||(be=new Sa,y[de]=be);let dt=m.getCameraImage(de);be.sourceTexture=dt}}}}for(let zt=0;zt<N.length;zt++){let Jt=R[zt],Dt=N[zt];Jt!==null&&Dt!==void 0&&Dt.update(Jt,wt,d||l)}xt&&xt(tt,wt),wt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:wt}),S=null}let Bt=new Ig;Bt.setAnimationLoop(St),this.setAnimationLoop=function(tt){xt=tt},this.dispose=function(){}}},ab=new Ie,Vg=new ce;Vg.set(-1,0,0,0,1,0,0,0,1);function lb(i,t){function e(v,y){v.matrixAutoUpdate===!0&&v.updateMatrix(),y.value.copy(v.matrix)}function n(v,y){y.color.getRGB(v.fogColor.value,rf(i)),y.isFog?(v.fogNear.value=y.near,v.fogFar.value=y.far):y.isFogExp2&&(v.fogDensity.value=y.density)}function r(v,y,E,I,w){y.isNodeMaterial?y.uniformsNeedUpdate=!1:y.isMeshBasicMaterial?o(v,y):y.isMeshLambertMaterial?(o(v,y),y.envMap&&(v.envMapIntensity.value=y.envMapIntensity)):y.isMeshToonMaterial?(o(v,y),m(v,y)):y.isMeshPhongMaterial?(o(v,y),p(v,y),y.envMap&&(v.envMapIntensity.value=y.envMapIntensity)):y.isMeshStandardMaterial?(o(v,y),g(v,y),y.isMeshPhysicalMaterial&&_(v,y,w)):y.isMeshMatcapMaterial?(o(v,y),S(v,y)):y.isMeshDepthMaterial?o(v,y):y.isMeshDistanceMaterial?(o(v,y),b(v,y)):y.isMeshNormalMaterial?o(v,y):y.isLineBasicMaterial?(l(v,y),y.isLineDashedMaterial&&h(v,y)):y.isPointsMaterial?u(v,y,E,I):y.isSpriteMaterial?d(v,y):y.isShadowMaterial?(v.color.value.copy(y.color),v.opacity.value=y.opacity):y.isShaderMaterial&&(y.uniformsNeedUpdate=!1)}function o(v,y){v.opacity.value=y.opacity,y.color&&v.diffuse.value.copy(y.color),y.emissive&&v.emissive.value.copy(y.emissive).multiplyScalar(y.emissiveIntensity),y.map&&(v.map.value=y.map,e(y.map,v.mapTransform)),y.alphaMap&&(v.alphaMap.value=y.alphaMap,e(y.alphaMap,v.alphaMapTransform)),y.bumpMap&&(v.bumpMap.value=y.bumpMap,e(y.bumpMap,v.bumpMapTransform),v.bumpScale.value=y.bumpScale,y.side===_i&&(v.bumpScale.value*=-1)),y.normalMap&&(v.normalMap.value=y.normalMap,e(y.normalMap,v.normalMapTransform),v.normalScale.value.copy(y.normalScale),y.side===_i&&v.normalScale.value.negate()),y.displacementMap&&(v.displacementMap.value=y.displacementMap,e(y.displacementMap,v.displacementMapTransform),v.displacementScale.value=y.displacementScale,v.displacementBias.value=y.displacementBias),y.emissiveMap&&(v.emissiveMap.value=y.emissiveMap,e(y.emissiveMap,v.emissiveMapTransform)),y.specularMap&&(v.specularMap.value=y.specularMap,e(y.specularMap,v.specularMapTransform)),y.alphaTest>0&&(v.alphaTest.value=y.alphaTest);let E=t.get(y),I=E.envMap,w=E.envMapRotation;I&&(v.envMap.value=I,v.envMapRotation.value.setFromMatrix4(ab.makeRotationFromEuler(w)).transpose(),I.isCubeTexture&&I.isRenderTargetTexture===!1&&v.envMapRotation.value.premultiply(Vg),v.reflectivity.value=y.reflectivity,v.ior.value=y.ior,v.refractionRatio.value=y.refractionRatio),y.lightMap&&(v.lightMap.value=y.lightMap,v.lightMapIntensity.value=y.lightMapIntensity,e(y.lightMap,v.lightMapTransform)),y.aoMap&&(v.aoMap.value=y.aoMap,v.aoMapIntensity.value=y.aoMapIntensity,e(y.aoMap,v.aoMapTransform))}function l(v,y){v.diffuse.value.copy(y.color),v.opacity.value=y.opacity,y.map&&(v.map.value=y.map,e(y.map,v.mapTransform))}function h(v,y){v.dashSize.value=y.dashSize,v.totalSize.value=y.dashSize+y.gapSize,v.scale.value=y.scale}function u(v,y,E,I){v.diffuse.value.copy(y.color),v.opacity.value=y.opacity,v.size.value=y.size*E,v.scale.value=I*.5,y.map&&(v.map.value=y.map,e(y.map,v.uvTransform)),y.alphaMap&&(v.alphaMap.value=y.alphaMap,e(y.alphaMap,v.alphaMapTransform)),y.alphaTest>0&&(v.alphaTest.value=y.alphaTest)}function d(v,y){v.diffuse.value.copy(y.color),v.opacity.value=y.opacity,v.rotation.value=y.rotation,y.map&&(v.map.value=y.map,e(y.map,v.mapTransform)),y.alphaMap&&(v.alphaMap.value=y.alphaMap,e(y.alphaMap,v.alphaMapTransform)),y.alphaTest>0&&(v.alphaTest.value=y.alphaTest)}function p(v,y){v.specular.value.copy(y.specular),v.shininess.value=Math.max(y.shininess,1e-4)}function m(v,y){y.gradientMap&&(v.gradientMap.value=y.gradientMap)}function g(v,y){v.metalness.value=y.metalness,y.metalnessMap&&(v.metalnessMap.value=y.metalnessMap,e(y.metalnessMap,v.metalnessMapTransform)),v.roughness.value=y.roughness,y.roughnessMap&&(v.roughnessMap.value=y.roughnessMap,e(y.roughnessMap,v.roughnessMapTransform)),y.envMap&&(v.envMapIntensity.value=y.envMapIntensity)}function _(v,y,E){v.ior.value=y.ior,y.diffuseRoughness>0&&(v.diffuseRoughness.value=y.diffuseRoughness,y.diffuseRoughnessMap&&(v.diffuseRoughnessMap.value=y.diffuseRoughnessMap,e(y.diffuseRoughnessMap,v.diffuseRoughnessMapTransform))),y.sheen>0&&(v.sheenColor.value.copy(y.sheenColor).multiplyScalar(y.sheen),v.sheenRoughness.value=y.sheenRoughness,y.sheenColorMap&&(v.sheenColorMap.value=y.sheenColorMap,e(y.sheenColorMap,v.sheenColorMapTransform)),y.sheenRoughnessMap&&(v.sheenRoughnessMap.value=y.sheenRoughnessMap,e(y.sheenRoughnessMap,v.sheenRoughnessMapTransform))),y.clearcoat>0&&(v.clearcoat.value=y.clearcoat,v.clearcoatRoughness.value=y.clearcoatRoughness,y.clearcoatMap&&(v.clearcoatMap.value=y.clearcoatMap,e(y.clearcoatMap,v.clearcoatMapTransform)),y.clearcoatRoughnessMap&&(v.clearcoatRoughnessMap.value=y.clearcoatRoughnessMap,e(y.clearcoatRoughnessMap,v.clearcoatRoughnessMapTransform)),y.clearcoatNormalMap&&(v.clearcoatNormalMap.value=y.clearcoatNormalMap,e(y.clearcoatNormalMap,v.clearcoatNormalMapTransform),v.clearcoatNormalScale.value.copy(y.clearcoatNormalScale),y.side===_i&&v.clearcoatNormalScale.value.negate())),y.dispersion>0&&(v.dispersion.value=y.dispersion),y.retroreflectivity>0&&(v.retroreflectivity.value=y.retroreflectivity),y.iridescence>0&&(v.iridescence.value=y.iridescence,v.iridescenceIOR.value=y.iridescenceIOR,v.iridescenceThicknessMinimum.value=y.iridescenceThicknessMinimum,v.iridescenceThicknessMaximum.value=y.iridescenceThicknessMaximum,y.iridescenceMap&&(v.iridescenceMap.value=y.iridescenceMap,e(y.iridescenceMap,v.iridescenceMapTransform)),y.iridescenceThicknessMap&&(v.iridescenceThicknessMap.value=y.iridescenceThicknessMap,e(y.iridescenceThicknessMap,v.iridescenceThicknessMapTransform))),y.transmission>0&&(v.transmission.value=y.transmission,v.transmissionSamplerMap.value=E.texture,v.transmissionSamplerSize.value.set(E.width,E.height),y.transmissionMap&&(v.transmissionMap.value=y.transmissionMap,e(y.transmissionMap,v.transmissionMapTransform)),v.thickness.value=y.thickness,y.thicknessMap&&(v.thicknessMap.value=y.thicknessMap,e(y.thicknessMap,v.thicknessMapTransform)),v.attenuationDistance.value=y.attenuationDistance,v.attenuationColor.value.copy(y.attenuationColor)),y.anisotropy>0&&(v.anisotropyVector.value.set(y.anisotropy*Math.cos(y.anisotropyRotation),y.anisotropy*Math.sin(y.anisotropyRotation)),y.anisotropyMap&&(v.anisotropyMap.value=y.anisotropyMap,e(y.anisotropyMap,v.anisotropyMapTransform))),v.specularIntensity.value=y.specularIntensity,v.specularColor.value.copy(y.specularColor),y.specularColorMap&&(v.specularColorMap.value=y.specularColorMap,e(y.specularColorMap,v.specularColorMapTransform)),y.specularIntensityMap&&(v.specularIntensityMap.value=y.specularIntensityMap,e(y.specularIntensityMap,v.specularIntensityMapTransform))}function S(v,y){y.matcap&&(v.matcap.value=y.matcap)}function b(v,y){let E=t.get(y).light;v.referencePosition.value.setFromMatrixPosition(E.matrixWorld),v.nearDistance.value=E.shadow.camera.near,v.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function cb(i,t,e,n){let r={},o={};function l(E,I){let w=I.program;n.uniformBlockBinding(E,w,r[E.id])}function h(E,I){let w=r[E.id];w===void 0&&(S(E),w=u(E),r[E.id]=w,E.addEventListener("dispose",v));let N=I.program;n.updateUBOMapping(E,N);let R=t.render.frame;o[E.id]!==R&&(d(E),o[E.id]=R)}function u(E){let I=i.createBuffer(),w=E.__size,N=E.usage;return i.bindBuffer(i.UNIFORM_BUFFER,I),i.bufferData(i.UNIFORM_BUFFER,w,N),i.bindBuffer(i.UNIFORM_BUFFER,null),I}function d(E){let I=r[E.id],w=E.uniforms,N=E.__cache;i.bindBuffer(i.UNIFORM_BUFFER,I);for(let R=0,M=w.length;R<M;R++){let C=w[R];if(Array.isArray(C))for(let F=0,U=C.length;F<U;F++)p(C[F],R,F,N);else p(C,R,0,N)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(E,I,w,N){if(g(E,I,w,N)===!0){let R=E.__offset,M=E.value;if(Array.isArray(M)){let C=0;for(let F=0;F<M.length;F++){let U=M[F],H=b(U,!0);m(U,E.__data,C),C+=H.storage/Float32Array.BYTES_PER_ELEMENT}}else m(M,E.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,R,E.__data)}}function m(E,I,w){typeof E=="number"||typeof E=="boolean"?I[w]=E:E.isMatrix3?(I[w]=E.elements[0],I[w+1]=E.elements[1],I[w+2]=E.elements[2],I[w+3]=0,I[w+4]=E.elements[3],I[w+5]=E.elements[4],I[w+6]=E.elements[5],I[w+7]=0,I[w+8]=E.elements[6],I[w+9]=E.elements[7],I[w+10]=E.elements[8],I[w+11]=0):ArrayBuffer.isView(E)?I.set(E.subarray(0,I.length-w),w):E.toArray(I,w)}function g(E,I,w,N){let R=E.value,M=I+"_"+w;if(Array.isArray(R)){N[M]===void 0&&(N[M]=[]);let C=N[M],F=!1;for(let U=0;U<R.length;U++)_(R[U],C,U)===!0&&(F=!0);return F}return _(R,N,M)}function _(E,I,w){if(I[w]===void 0)return typeof E=="number"||typeof E=="boolean"?I[w]=E:ArrayBuffer.isView(E)?I[w]=E.slice():I[w]=E.clone(),!0;{let N=I[w];if(typeof E=="number"||typeof E=="boolean"){if(N!==E)return I[w]=E,!0}else{if(ArrayBuffer.isView(E))return!0;if(N.equals(E)===!1)return N.copy(E),!0}}return!1}function S(E){let I=E.uniforms,w=0,N=16;for(let M=0,C=I.length;M<C;M++){let F=Array.isArray(I[M])?I[M]:[I[M]];for(let U=0,H=F.length;U<H;U++){let X=F[U],V=Array.isArray(X.value)?X.value:[X.value],Z=Array.isArray(I[M])||Array.isArray(X.value),et=w;for(let K=0,J=V.length;K<J;K++){let it=V[K],ht=b(it,Z),xt=w%N,St=xt%ht.boundary,Bt=xt+St;w+=St,Bt!==0&&N-Bt<ht.storage&&(w+=N-Bt),K===0&&(et=w),w+=ht.storage}let Y=X.type==="int"?Int32Array:X.type==="uint"?Uint32Array:Float32Array;X.__data=new Y((w-et)/Float32Array.BYTES_PER_ELEMENT),X.__offset=et}}let R=w%N;return R>0&&(w+=N-R),E.__size=w,E.__cache={},this}function b(E,I){let w={boundary:0,storage:0};return typeof E=="number"||typeof E=="boolean"?(w.boundary=4,w.storage=4):E.isVector2?(w.boundary=8,w.storage=8):E.isVector3||E.isColor?(w.boundary=16,w.storage=12):E.isVector4?(w.boundary=16,w.storage=16):E.isMatrix3?(w.boundary=16,w.storage=48):E.isMatrix4?(w.boundary=16,w.storage=64):E.isTexture?re("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(E)?(w.boundary=16,w.storage=E.byteLength):re("WebGLRenderer: Unsupported uniform value type.",E),I===!0&&(w.boundary=16,w.storage=Math.ceil(w.storage/16)*16),w}function v(E){let I=E.target;I.removeEventListener("dispose",v),i.deleteBuffer(r[I.id]),delete r[I.id],delete o[I.id]}function y(){for(let E in r)i.deleteBuffer(r[E]);r={},o={}}return{bind:l,update:h,dispose:y}}var hb=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Nn=null;function ub(){return Nn===null&&(Nn=new va(hb,16,16,Ds,ai),Nn.name="DFG_LUT",Nn.minFilter=Ei,Nn.magFilter=Ei,Nn.wrapS=wn,Nn.wrapT=wn,Nn.generateMipmaps=!1,Nn.needsUpdate=!0),Nn}var iu=class{constructor(t={}){let{canvas:e=Qm(),context:n=null,depth:r=!0,stencil:o=!1,alpha:l=!1,antialias:h=!1,premultipliedAlpha:u=!0,preserveDrawingBuffer:d=!1,powerPreference:p="default",failIfMajorPerformanceCaveat:m=!1,reversedDepthBuffer:g=!1,outputBufferType:_=Ui}=t;this.isWebGLRenderer=!0;let S;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");S=n.getContextAttributes().alpha}else S=l;let b=_,v=new Set([vh,_h,gh]),y=new Set([Ui,_n,mo,mr,fh,ph]),E=new Uint32Array(4),I=new Int32Array(4),w={textures:[],min:[],max:[],resolution:[],intensity:[]},N=null,R=null,M=[],C=[],F=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ln,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let U=this,H=!1,X=null,V=null,Z=null,et=null;this._outputColorSpace=oi;let Y=0,K=0,J=null,it=-1,ht=null,xt=new ze,St=new ze,Bt=null,tt=new ne(0),wt=0,zt=e.width,Jt=e.height,Dt=1,Yt=null,Ne=null,$t=new ze(0,0,zt,Jt),de=new ze(0,0,zt,Jt),be=!1,dt=new Es,Tt=new Xc,yt=!1,Xt=!1,It=new Ie,ae=new z,qt=new ze,fe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},xe=!1;function Ae(){return J===null?Dt:1}let G=n;function We(A,k){return e.getContext(A,k)}let pe,De,Et,Ge,Kt,se,D,T,$,mt,ut,Ct,Lt,lt,ct,Pt,Zt,O,ot,gt,Mt,Nt,Ut;try{let A={alpha:!0,depth:r,stencil:o,antialias:h,premultipliedAlpha:u,preserveDrawingBuffer:d,powerPreference:p,failIfMajorPerformanceCaveat:m};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",he,!1),e.addEventListener("webglcontextrestored",Gt,!1),e.addEventListener("webglcontextcreationerror",at,!1),G===null){let k="webgl2";if(G=We(k,A),G===null)throw We(k)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ie()}catch(A){throw e.removeEventListener("webglcontextlost",he,!1),e.removeEventListener("webglcontextrestored",Gt,!1),e.removeEventListener("webglcontextcreationerror",at,!1),ee("WebGLRenderer: "+A.message),A}function ie(){pe=new S1(G),pe.init(),Mt=new sb(G,pe),De=new u1(G,pe,t,Mt),Et=new ib(G,pe),De.reversedDepthBuffer&&g&&Et.buffers.depth.setReversed(!0),V=G.createFramebuffer(),Z=G.createFramebuffer(),et=G.createFramebuffer(),Ge=new T1(G),Kt=new VS,se=new nb(G,pe,Et,Kt,De,Mt,Ge),D=new M1(U),T=new wx(G),Nt=new c1(G,T),$=new b1(G,T,Ge,Nt),mt=new A1(G,$,T,Nt,Ge),O=new E1(G,De,se),ct=new d1(Kt),ut=new GS(U,D,pe,De,Nt,ct),Ct=new lb(U,Kt),Lt=new WS,lt=new $S(pe),Zt=new l1(U,D,Et,mt,S,u),Pt=new eb(U,mt,De),Ut=new cb(G,Ge,De,Et),ot=new h1(G,pe,Ge),gt=new w1(G,pe,Ge),Ge.programs=ut.programs,U.capabilities=De,U.extensions=pe,U.properties=Kt,U.renderLists=Lt,U.shadowMap=Pt,U.state=Et,U.info=Ge}b!==Ui&&(F=new P1(b,e.width,e.height,h,r,o));let _t=new xf(U,G);this.xr=_t,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){let A=pe.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=pe.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return Dt},this.setPixelRatio=function(A){A===void 0||A===Dt||(Dt=A,this.setSize(zt,Jt,!1))},this.getSize=function(A){return A.set(zt,Jt)},this.setSize=function(A,k,q=!0){if(_t.isPresenting){re("WebGLRenderer: Can't change size while VR device is presenting.");return}zt=A,Jt=k,e.width=Math.floor(A*Dt),e.height=Math.floor(k*Dt),q===!0&&(e.style.width=A+"px",e.style.height=k+"px"),F!==null&&F.setSize(e.width,e.height),this.setViewport(0,0,A,k)},this.getDrawingBufferSize=function(A){return A.set(zt*Dt,Jt*Dt).floor()},this.setDrawingBufferSize=function(A,k,q){zt=A,Jt=k,Dt=q,e.width=Math.floor(A*q),e.height=Math.floor(k*q),F!==null&&F.setSize(e.width,e.height),this.setViewport(0,0,A,k)},this.setEffects=function(A){if(b===Ui){ee("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let k=0;k<A.length;k++)if(A[k].isOutputPass===!0){re("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}F.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(xt)},this.getViewport=function(A){return A.copy($t)},this.setViewport=function(A,k,q,W){A.isVector4?$t.set(A.x,A.y,A.z,A.w):$t.set(A,k,q,W),Et.viewport(xt.copy($t).multiplyScalar(Ae()).round())},this.getScissor=function(A){return A.copy(de)},this.setScissor=function(A,k,q,W){A.isVector4?de.set(A.x,A.y,A.z,A.w):de.set(A,k,q,W),Et.scissor(St.copy(de).multiplyScalar(Ae()).round())},this.getScissorTest=function(){return be},this.setScissorTest=function(A){Et.setScissorTest(be=A)},this.setOpaqueSort=function(A){Yt=A},this.setTransparentSort=function(A){Ne=A},this.getClearColor=function(A){return A.copy(Zt.getClearColor())},this.setClearColor=function(){Zt.setClearColor(...arguments)},this.getClearAlpha=function(){return Zt.getClearAlpha()},this.setClearAlpha=function(){Zt.setClearAlpha(...arguments)},this.clear=function(A=!0,k=!0,q=!0){let W=0;if(A){let j=!1;if(J!==null){let bt=J.texture.format;j=v.has(bt)}if(j){let bt=J.texture.type,Vt=y.has(bt),Rt=Zt.getClearColor(),ft=Zt.getClearAlpha(),Ot=Rt.r,te=Rt.g,me=Rt.b;Vt?(E[0]=Ot,E[1]=te,E[2]=me,E[3]=ft,G.clearBufferuiv(G.COLOR,0,E)):(I[0]=Ot,I[1]=te,I[2]=me,I[3]=ft,G.clearBufferiv(G.COLOR,0,I))}else W|=G.COLOR_BUFFER_BIT}k&&(W|=G.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),q&&(W|=G.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W!==0&&G.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),X=A},this.dispose=function(){e.removeEventListener("webglcontextlost",he,!1),e.removeEventListener("webglcontextrestored",Gt,!1),e.removeEventListener("webglcontextcreationerror",at,!1),F!==null&&F.dispose(),Zt.dispose(),Lt.dispose(),lt.dispose(),se.dispose(),Kt.dispose(),D.dispose(),mt.dispose(),$.dispose(),Nt.dispose(),Ut.dispose(),ut.dispose(),_t.dispose(),_t.removeEventListener("sessionstart",Hn),_t.removeEventListener("sessionend",Uo),Wn.stop()};function he(A){A.preventDefault(),ha("WebGLRenderer: Context Lost."),H=!0}function Gt(){ha("WebGLRenderer: Context Restored."),H=!1;let A=Ge.autoReset,k=Pt.enabled,q=Pt.autoUpdate,W=Pt.needsUpdate,j=Pt.type;ie(),Ge.autoReset=A,Pt.enabled=k,Pt.autoUpdate=q,Pt.needsUpdate=W,Pt.type=j}function at(A){ee("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function ue(A){let k=A.target;k.removeEventListener("dispose",ue),Xe(k)}function Xe(A){Ii(A),Kt.remove(A)}function Ii(A){let k=Kt.get(A).programs;k!==void 0&&(k.forEach(function(q){ut.releaseProgram(q)}),(A.isShaderMaterial||A.isNodeMaterial)&&ut.releaseShaderCache(A))}this.renderBufferDirect=function(A,k,q,W,j,bt){k===null&&(k=fe);let Vt=j.isMesh&&j.matrixWorld.determinantAffine()<0,Rt=Nu(A,k,q,W,j);Et.setMaterial(W,Vt);let ft=q.index,Ot=1;if(W.wireframe===!0){if(ft=$.getWireframeAttribute(q),ft===void 0)return;Ot=2}let te=q.drawRange,me=q.attributes.position,kt=te.start*Ot,ge=(te.start+te.count)*Ot;bt!==null&&(kt=Math.max(kt,bt.start*Ot),ge=Math.min(ge,(bt.start+bt.count)*Ot)),ft!==null?(kt=Math.max(kt,0),ge=Math.min(ge,ft.count)):me!=null&&(kt=Math.max(kt,0),ge=Math.min(ge,me.count));let Oe=ge-kt;if(Oe<0||Oe===1/0)return;Nt.setup(j,W,Rt,q,ft);let Ce,le=ot;if(ft!==null&&(Ce=T.get(ft),le=gt,le.setIndex(Ce)),j.isMesh)W.wireframe===!0?(Et.setLineWidth(W.wireframeLinewidth*Ae()),le.setMode(G.LINES)):le.setMode(G.TRIANGLES);else if(j.isLine){let He=W.linewidth;He===void 0&&(He=1),Et.setLineWidth(He*Ae()),j.isLineSegments?le.setMode(G.LINES):j.isLineLoop?le.setMode(G.LINE_LOOP):le.setMode(G.LINE_STRIP)}else j.isPoints?le.setMode(G.POINTS):j.isSprite&&le.setMode(G.TRIANGLES);if(j.isBatchedMesh)if(pe.get("WEBGL_multi_draw"))le.renderMultiDraw(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount);else{let He=j._multiDrawStarts,Wt=j._multiDrawCounts,Ke=j._multiDrawCount,Te=ft?T.get(ft).bytesPerElement:1,Fi=Kt.get(W).currentProgram.getUniforms();for(let ei=0;ei<Ke;ei++)Fi.setValue(G,"_gl_DrawID",ei),le.render(He[ei]/Te,Wt[ei])}else if(j.isInstancedMesh)le.renderInstances(kt,Oe,j.count);else if(q.isInstancedBufferGeometry){let He=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,Wt=Math.min(q.instanceCount,He);le.renderInstances(kt,Oe,Wt)}else le.render(kt,Oe)};function Do(A,k,q,W){X!==null&&A.isNodeMaterial&&X.setObject(W,A),yt===!0&&ct.setState(A,q,!1),A.transparent===!0&&A.side===Zi&&A.forceSinglePass===!1?(A.side=_i,A.needsUpdate=!0,Ys(A,k,W),A.side=Is,A.needsUpdate=!0,Ys(A,k,W),A.side=Zi):Ys(A,k,W)}this.compile=function(A,k,q=null){q===null&&(q=A),X!==null&&X.renderStart(A,k,q),R=lt.get(q),R.init(k),C.push(R),q.traverseVisible(function(j){j.isLight&&j.layers.test(k.layers)&&(R.pushLight(j),j.castShadow&&R.pushShadow(j))}),A!==q&&A.traverseVisible(function(j){j.isLight&&j.layers.test(k.layers)&&(R.pushLight(j),j.castShadow&&R.pushShadow(j))}),R.setupLights(),X!==null&&X.updateLights(R.state.lightsArray),Xt=this.localClippingEnabled,yt=ct.init(this.clippingPlanes,Xt),yt===!0&&ct.setGlobalState(this.clippingPlanes,k),X!==null&&Pt.render(R.state.shadowsArray,q,k);let W=new Set;return A.traverse(function(j){if(!(j.isMesh||j.isPoints||j.isLine||j.isSprite))return;let bt=j.material;if(bt)if(Array.isArray(bt))for(let Vt=0;Vt<bt.length;Vt++){let Rt=bt[Vt];Do(Rt,q,k,j),W.add(Rt)}else Do(bt,q,k,j),W.add(bt)}),R=C.pop(),X!==null&&X.renderEnd(),W},this.compileAsync=function(A,k,q=null){let W=this.compile(A,k,q);return new Promise(j=>{function bt(){if(W.forEach(function(Vt){let ft=Kt.get(Vt).currentProgram;(ft===void 0||ft.isReady())&&W.delete(Vt)}),W.size===0){j(A);return}setTimeout(bt,10)}pe.get("KHR_parallel_shader_compile")!==null?bt():setTimeout(bt,10)})};let Xs=null;function Dl(A){Xs&&Xs(A)}function Hn(){Wn.stop()}function Uo(){Wn.start()}let Wn=new Ig;Wn.setAnimationLoop(Dl),typeof self<"u"&&Wn.setContext(self),this.setAnimationLoop=function(A){Xs=A,_t.setAnimationLoop(A),A===null?Wn.stop():Wn.start()},_t.addEventListener("sessionstart",Hn),_t.addEventListener("sessionend",Uo),this.render=function(A,k){if(k!==void 0&&k.isCamera!==!0){ee("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(H===!0)return;X!==null&&X.renderStart(A,k);let q=_t.enabled===!0&&_t.isPresenting===!0,W=F!==null&&(J===null||q)&&F.begin(U,J);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),_t.enabled===!0&&_t.isPresenting===!0&&(F===null||F.isCompositing()===!1)&&(_t.cameraAutoUpdate===!0&&_t.updateCamera(k),k=_t.getCamera()),A.isScene===!0&&A.onBeforeRender(U,A,k,J),R=lt.get(A,C.length),R.init(k),R.state.textureUnits=se.getTextureUnits(),C.push(R),It.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),k.isArrayCamera?Tt.setFromArrayCamera(k):dt.setFromProjectionMatrix(It,Qi,k.reversedDepth),Xt=this.localClippingEnabled,yt=ct.init(this.clippingPlanes,Xt),N=Lt.get(A,M.length),N.init(),M.push(N),this.info.render.frame++,_t.enabled===!0&&_t.isPresenting===!0){let Vt=U.xr.getDepthSensingMesh();Vt!==null&&Oo(Vt,k,-1/0,U.sortObjects)}Oo(A,k,0,U.sortObjects),N.finish(),X!==null&&X.updateLights(R.state.lightsArray),U.sortObjects===!0&&N.sort(Yt,Ne),xe=_t.enabled===!1||_t.isPresenting===!1||_t.hasDepthSensing()===!1,xe&&Zt.addToRenderList(N,A),this.info.autoReset===!0&&this.info.reset(),yt===!0&&ct.beginShadows();let j=R.state.shadowsArray;if(Pt.render(j,A,k),yt===!0&&ct.endShadows(),(W&&F.hasRenderPass())===!1){let Vt=N.opaque,Rt=N.transmissive;if(R.setupLights(),k.isArrayCamera){let ft=k.cameras;if(Rt.length>0)for(let Ot=0,te=ft.length;Ot<te;Ot++){let me=ft[Ot];Ol(Vt,Rt,A,me)}xe&&Zt.render(A);for(let Ot=0,te=ft.length;Ot<te;Ot++){let me=ft[Ot];Ul(N,A,me,me.viewport)}}else Rt.length>0&&Ol(Vt,Rt,A,k),xe&&Zt.render(A),Ul(N,A,k)}J!==null&&K===0&&(se.updateMultisampleRenderTarget(J),se.updateRenderTargetMipmap(J)),W&&F.end(U),A.isScene===!0&&A.onAfterRender(U,A,k),Nt.resetDefaultState(),it=-1,ht=null,C.pop(),C.length>0?(R=C[C.length-1],se.setTextureUnits(R.state.textureUnits),yt===!0&&ct.setGlobalState(U.clippingPlanes,R.state.camera)):R=null,M.pop(),M.length>0?N=M[M.length-1]:N=null,X!==null&&X.renderEnd()};function Oo(A,k,q,W){if(A.visible===!1)return;if(A.layers.test(k.layers)){if(A.isGroup)q=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(k);else if(A.isLight)R.pushLight(A),A.castShadow&&R.pushShadow(A);else if(A.isSprite){let Vt=k.isArrayCamera?Tt:dt;if(!A.frustumCulled||A.intersectsFrustum(Vt)){W&&qt.setFromMatrixPosition(A.matrixWorld).applyMatrix4(It);let Rt=mt.update(A),ft=A.material;ft.visible&&N.push(A,Rt,ft,q,qt.z,null,k)}}else if(A.isMesh||A.isLine||A.isPoints){let Vt=k.isArrayCamera?Tt:dt;if(!A.frustumCulled||A.intersectsFrustum(Vt)){let Rt=mt.update(A),ft=A.material;if(W&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),qt.copy(A.boundingSphere.center)):(Rt.boundingSphere===null&&Rt.computeBoundingSphere(),qt.copy(Rt.boundingSphere.center)),qt.applyMatrix4(A.matrixWorld).applyMatrix4(It)),Array.isArray(ft)){let Ot=Rt.groups;for(let te=0,me=Ot.length;te<me;te++){let kt=Ot[te],ge=ft[kt.materialIndex];ge&&ge.visible&&N.push(A,Rt,ge,q,qt.z,kt,k)}}else ft.visible&&N.push(A,Rt,ft,q,qt.z,null,k)}}}let bt=A.children;for(let Vt=0,Rt=bt.length;Vt<Rt;Vt++)Oo(bt[Vt],k,q,W)}function Ul(A,k,q,W){let{opaque:j,transmissive:bt,transparent:Vt}=A;R.setupLightsView(q),yt===!0&&ct.setGlobalState(U.clippingPlanes,q),W&&Et.viewport(xt.copy(W)),j.length>0&&Zs(j,k,q),bt.length>0&&Zs(bt,k,q),Vt.length>0&&Zs(Vt,k,q),Et.buffers.depth.setTest(!0),Et.buffers.depth.setMask(!0),Et.buffers.color.setMask(!0),Et.setPolygonOffset(!1)}function Ol(A,k,q,W){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;if(R.state.transmissionRenderTarget[W.id]===void 0){let kt=pe.has("EXT_color_buffer_half_float")||pe.has("EXT_color_buffer_float");R.state.transmissionRenderTarget[W.id]=new Qe(1,1,{generateMipmaps:!0,type:kt?ai:Ui,minFilter:pr,samples:Math.max(4,De.samples),stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Me.workingColorSpace})}let bt=R.state.transmissionRenderTarget[W.id],Vt=W.viewport||xt;bt.setSize(Vt.z*U.transmissionResolutionScale,Vt.w*U.transmissionResolutionScale);let Rt=U.getRenderTarget(),ft=U.getActiveCubeFace(),Ot=U.getActiveMipmapLevel();U.setRenderTarget(bt),U.getClearColor(tt),wt=U.getClearAlpha(),wt<1&&U.setClearColor(16777215,.5),U.clear(),xe&&Zt.render(q);let te=U.toneMapping;U.toneMapping=Ln;let me=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),R.setupLightsView(W),yt===!0&&ct.setGlobalState(U.clippingPlanes,W),Zs(A,q,W),se.updateMultisampleRenderTarget(bt),se.updateRenderTargetMipmap(bt),pe.has("WEBGL_multisampled_render_to_texture")===!1){let kt=!1;for(let ge=0,Oe=k.length;ge<Oe;ge++){let Ce=k[ge],{object:le,geometry:He,material:Wt,group:Ke}=Ce;if(Wt.side===Zi&&le.layers.test(W.layers)){let Te=Wt.side;Wt.side=_i,Wt.needsUpdate=!0,Fl(le,q,W,He,Wt,Ke),Wt.side=Te,Wt.needsUpdate=!0,kt=!0}}kt===!0&&(se.updateMultisampleRenderTarget(bt),se.updateRenderTargetMipmap(bt))}U.setRenderTarget(Rt,ft,Ot),U.setClearColor(tt,wt),me!==void 0&&(W.viewport=me),U.toneMapping=te}function Zs(A,k,q){let W=k.isScene===!0?k.overrideMaterial:null;for(let j=0,bt=A.length;j<bt;j++){let Vt=A[j],{object:Rt,geometry:ft,group:Ot}=Vt,te=Vt.material;te.allowOverride===!0&&W!==null&&(te=W),Rt.layers.test(q.layers)&&Fl(Rt,k,q,ft,te,Ot)}}function Fl(A,k,q,W,j,bt){X!==null&&j.isNodeMaterial&&X.setObject(A,j),A.onBeforeRender(U,k,q,W,j,bt),A.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),j.onBeforeRender(U,k,q,W,A,bt),j.transparent===!0&&j.side===Zi&&j.forceSinglePass===!1?(j.side=_i,j.needsUpdate=!0,U.renderBufferDirect(q,k,W,j,A,bt),j.side=Is,j.needsUpdate=!0,U.renderBufferDirect(q,k,W,j,A,bt),j.side=Zi):U.renderBufferDirect(q,k,W,j,A,bt),A.onAfterRender(U,k,q,W,j,bt)}function qs(A){let k=0;for(let q of A)q.texture!==null&&k++;return k}function Ys(A,k,q){k.isScene!==!0&&(k=fe);let W=Kt.get(A),j=R.state.lights,bt=R.state.shadowsArray,Vt=j.state.version,Rt=ut.getParameters(A,j.state,bt,k,q,R.state.lightProbeGridArray),ft=ut.getProgramCacheKey(Rt),Ot=W.programs;W.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?k.environment:null,W.fog=k.fog;let te=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;W.envMap=D.get(A.envMap||W.environment,te),W.envMapRotation=W.environment!==null&&A.envMap===null?k.environmentRotation:A.envMapRotation,Ot===void 0&&(A.addEventListener("dispose",ue),Ot=new Map,W.programs=Ot,W.programVariants=new Map);let me=Ot.get(ft);if(me!==void 0){if(W.currentProgram===me&&W.lightsStateVersion===Vt)return zl(A,Rt),me}else Rt.uniforms=ut.getUniforms(A),X!==null&&A.isNodeMaterial&&X.build(A,q,Rt),A.onBeforeCompile(Rt,U),me=ut.acquireProgram(Rt,ft),Ot.set(ft,me),W.uniforms=Rt.uniforms;let kt=W.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(kt.clippingPlanes=ct.uniform),zl(A,Rt),W.needsLights=Js(A),W.lightsStateVersion=Vt,W.needsLights&&(kt.ambientLightColor.value=j.state.ambient,kt.sunLights.value=j.state.sun,kt.sunLightShadows.value=j.state.sunShadow,kt.directionalLights.value=j.state.directional,kt.directionalLightShadows.value=j.state.directionalShadow,kt.spotLights.value=j.state.spot,kt.spotLightShadows.value=j.state.spotShadow,kt.rectAreaLights.value=j.state.rectArea,kt.ltc_1.value=j.state.rectAreaLTC1,kt.ltc_2.value=j.state.rectAreaLTC2,kt.pointLights.value=j.state.point,kt.pointLightShadows.value=j.state.pointShadow,kt.hemisphereLights.value=j.state.hemi,kt.sunShadowMatrix.value=j.state.sunShadowMatrix,kt.sunShadowCascade.value=j.state.sunShadowCascade,kt.directionalShadowMatrix.value=j.state.directionalShadowMatrix,kt.spotLightMatrix.value=j.state.spotLightMatrix,kt.spotLightMap.value=j.state.spotLightMap,kt.pointShadowMatrix.value=j.state.pointShadowMatrix),W.numLightProbeGrids=qs(R.state.lightProbeGridArray),W.currentProgram=me,W.uniformsList=null,me}function Iu(A,k,q,W,j){let bt=Kt.get(A),Vt=bt.currentProgram.id+","+W+","+j,Rt=bt.programVariants.get(Vt);return Rt===void 0?(Rt=Ys(A,k,q),bt.programVariants.set(Vt,Rt)):(bt.currentProgram=Rt,bt.uniformsList=null,bt.outputColorSpace=W,bt.toneMapping=j),Rt}function Bl(A){if(A.uniformsList===null){let k=A.currentProgram.getUniforms();A.uniformsList=go.seqWithValue(k.seq,A.uniforms)}return A.uniformsList}function zl(A,k){let q=Kt.get(A);q.outputColorSpace=k.outputColorSpace,q.batching=k.batching,q.batchingColor=k.batchingColor,q.instancing=k.instancing,q.instancingColor=k.instancingColor,q.instancingMorph=k.instancingMorph,q.skinning=k.skinning,q.morphTargets=k.morphTargets,q.morphNormals=k.morphNormals,q.morphColors=k.morphColors,q.morphTargetsCount=k.morphTargetsCount,q.numClippingPlanes=k.numClippingPlanes,q.numIntersection=k.numClipIntersection,q.vertexAlphas=k.vertexAlphas,q.vertexTangents=k.vertexTangents,q.toneMapping=k.toneMapping}function Nu(A,k,q,W,j){k.isScene!==!0&&(k=fe),se.resetTextureUnits();let bt=k.fog,Vt=W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial?k.environment:null,Rt=J===null?U.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:Me.workingColorSpace,ft=W.isMeshStandardMaterial||W.isMeshLambertMaterial&&!W.envMap||W.isMeshPhongMaterial&&!W.envMap,Ot=D.get(W.envMap||Vt,ft),te=W.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,me=!!q.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),kt=!!q.morphAttributes.position,ge=!!q.morphAttributes.normal,Oe=!!q.morphAttributes.color,Ce=Ln;W.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(Ce=U.toneMapping);let le=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,He=le!==void 0?le.length:0,Wt=Kt.get(W),Ke=R.state.lights;if(yt===!0&&(Xt===!0||A!==ht)){let Ue=A===ht&&W.id===it;ct.setState(W,A,Ue)}let Te=!1,Fi=!1;W.version===Wt.__version?Wt.needsLights&&Wt.lightsStateVersion!==Ke.state.version||j.isBatchedMesh&&Wt.batching===!1||!j.isBatchedMesh&&Wt.batching===!0||j.isBatchedMesh&&Wt.batchingColor===!0&&j._colorsTexture===null||j.isBatchedMesh&&Wt.batchingColor===!1&&j._colorsTexture!==null||j.isInstancedMesh&&Wt.instancing===!1||!j.isInstancedMesh&&Wt.instancing===!0||j.isSkinnedMesh&&Wt.skinning===!1||!j.isSkinnedMesh&&Wt.skinning===!0||j.isInstancedMesh&&Wt.instancingColor===!0&&j.instanceColor===null||j.isInstancedMesh&&Wt.instancingColor===!1&&j.instanceColor!==null||j.isInstancedMesh&&Wt.instancingMorph===!0&&j.morphTexture===null||j.isInstancedMesh&&Wt.instancingMorph===!1&&j.morphTexture!==null||Wt.envMap!==Ot||W.fog===!0&&Wt.fog!==bt||Wt.numClippingPlanes!==void 0&&(Wt.numClippingPlanes!==ct.numPlanes||Wt.numIntersection!==ct.numIntersection)||Wt.vertexAlphas!==te||Wt.vertexTangents!==me||Wt.morphTargets!==kt||Wt.morphNormals!==ge||Wt.morphColors!==Oe||Wt.morphTargetsCount!==He||Wt.numLightProbeGrids!==qs(R.state.lightProbeGridArray)?Te=!0:(Wt.outputColorSpace!==Rt||Wt.toneMapping!==Ce)&&(Fi=!0):(Te=!0,Wt.__version=W.version);let ei=Wt.currentProgram;(Te===!0||Fi===!0)&&(ei=Fi===!0?Iu(W,k,j,Rt,Ce):Ys(W,k,j),X&&W.isNodeMaterial&&X.onUpdateProgram(W,ei,Wt));let vs=!1,Bi=!1,ln=!1,we=ei.getUniforms(),Ze=Wt.uniforms;if(Et.useProgram(ei.program)&&(vs=!0,Bi=!0,ln=!0),W.id!==it&&(it=W.id,Bi=!0),vs||ht!==A){Et.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),we.setValue(G,"projectionMatrix",A.projectionMatrix),we.setValue(G,"viewMatrix",A.matrixWorldInverse);let je=we.map.cameraPosition;je!==void 0&&je.setValue(G,ae.setFromMatrixPosition(A.matrixWorld)),De.logarithmicDepthBuffer&&we.setValue(G,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&we.setValue(G,"isOrthographic",A.isOrthographicCamera===!0),ht!==A&&(ht=A,Bi=!0,ln=!0)}if(Wt.needsLights&&(Ke.state.sunShadowMap.length>0&&we.setValue(G,"sunShadowMap",Ke.state.sunShadowMap,se),Ke.state.directionalShadowMap.length>0&&we.setValue(G,"directionalShadowMap",Ke.state.directionalShadowMap,se),Ke.state.spotShadowMap.length>0&&we.setValue(G,"spotShadowMap",Ke.state.spotShadowMap,se),Ke.state.pointShadowMap.length>0&&we.setValue(G,"pointShadowMap",Ke.state.pointShadowMap,se)),j.isSkinnedMesh){we.setOptional(G,j,"bindMatrix"),we.setOptional(G,j,"bindMatrixInverse");let Ue=j.skeleton;Ue&&(Ue.boneTexture===null&&Ue.computeBoneTexture(),we.setValue(G,"boneTexture",Ue.boneTexture,se))}j.isBatchedMesh&&(we.setOptional(G,j,"batchingTexture"),we.setValue(G,"batchingTexture",j._matricesTexture,se),we.setOptional(G,j,"batchingIdTexture"),we.setValue(G,"batchingIdTexture",j._indirectTexture,se),we.setOptional(G,j,"batchingColorTexture"),j._colorsTexture!==null&&we.setValue(G,"batchingColorTexture",j._colorsTexture,se));let Ni=q.morphAttributes;if((Ni.position!==void 0||Ni.normal!==void 0||Ni.color!==void 0)&&O.update(j,q,ei),(Bi||Wt.receiveShadow!==j.receiveShadow)&&(Wt.receiveShadow=j.receiveShadow,we.setValue(G,"receiveShadow",j.receiveShadow)),(W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial)&&W.envMap===null&&k.environment!==null&&(Ze.envMapIntensity.value=k.environmentIntensity),Ze.dfgLUT!==void 0&&(Ze.dfgLUT.value=ub()),Bi){if(we.setValue(G,"toneMappingExposure",U.toneMappingExposure),Wt.needsLights&&Fo(Ze,ln),bt&&W.fog===!0&&Ct.refreshFogUniforms(Ze,bt),Ct.refreshMaterialUniforms(Ze,W,Dt,Jt,R.state.transmissionRenderTarget[A.id]),Wt.needsLights&&Wt.numLightProbeGrids>0){let Ue=w,je=0;for(let jt of R.state.lightProbeGridArray)jt.texture!==null&&(Ue.textures[je]=jt.texture,Ue.min[je]=jt.boundingBox.min,Ue.max[je]=jt.boundingBox.max,Ue.resolution[je]=jt.resolution,Ue.intensity[je]=jt.intensity,je++);for(let jt in Ue)Ue[jt].length=je;Ze.probesSH.value=Ue.textures,Ze.probesMin.value=Ue.min,Ze.probesMax.value=Ue.max,Ze.probesResolution.value=Ue.resolution,Ze.probesIntensity.value=Ue.intensity}go.upload(G,Bl(Wt),Ze,se)}if(W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(go.upload(G,Bl(Wt),Ze,se),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&we.setValue(G,"center",j.center),we.setValue(G,"modelViewMatrix",j.modelViewMatrix),we.setValue(G,"normalMatrix",j.normalMatrix),we.setValue(G,"modelMatrix",j.matrixWorld),W.uniformsGroups!==void 0){let Ue=W.uniformsGroups;for(let je=0,jt=Ue.length;je<jt;je++){let zi=Ue[je];Ut.update(zi,ei),Ut.bind(zi,ei)}}return ei}function Fo(A,k){A.ambientLightColor.needsUpdate=k,A.sunLights.needsUpdate=k,A.sunLightShadows.needsUpdate=k,A.directionalLights.needsUpdate=k,A.directionalLightShadows.needsUpdate=k,A.pointLights.needsUpdate=k,A.pointLightShadows.needsUpdate=k,A.spotLights.needsUpdate=k,A.spotLightShadows.needsUpdate=k,A.rectAreaLights.needsUpdate=k,A.hemisphereLights.needsUpdate=k}function Js(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return Y},this.getActiveMipmapLevel=function(){return K},this.getRenderTarget=function(){return J},this.setRenderTargetTextures=function(A,k,q){let W=Kt.get(A);W.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),Kt.get(A.texture).__webglTexture=k,Kt.get(A.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:q,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,k){let q=Kt.get(A);q.__webglFramebuffer=k,q.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(A,k=0,q=0){J=A,Y=k,K=q;let W=null,j=!1,bt=!1;if(A){let Rt=Kt.get(A);if(Rt.__useDefaultFramebuffer!==void 0){Et.bindFramebuffer(G.FRAMEBUFFER,Rt.__webglFramebuffer),xt.copy(A.viewport),St.copy(A.scissor),Bt=A.scissorTest,Et.viewport(xt),Et.scissor(St),Et.setScissorTest(Bt),it=-1;return}else if(Rt.__webglFramebuffer===void 0)se.setupRenderTarget(A);else if(Rt.__hasExternalTextures)se.rebindTextures(A,Kt.get(A.texture).__webglTexture,Kt.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let te=A.depthTexture;if(Rt.__boundDepthTexture!==te){if(te!==null&&Kt.has(te)&&(A.width!==te.image.width||A.height!==te.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");se.setupDepthRenderbuffer(A)}}let ft=A.texture;(ft.isData3DTexture||ft.isDataArrayTexture||ft.isCompressedArrayTexture)&&(bt=!0);let Ot=Kt.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Ot[k])?W=Ot[k][q]:W=Ot[k],j=!0):A.samples>0&&se.useMultisampledRTT(A)===!1?W=Kt.get(A).__webglMultisampledFramebuffer:Array.isArray(Ot)?W=Ot[q]:W=Ot,xt.copy(A.viewport),St.copy(A.scissor),Bt=A.scissorTest}else xt.copy($t).multiplyScalar(Dt).round(),St.copy(de).multiplyScalar(Dt).round(),Bt=be;if(q!==0&&(W=V),Et.bindFramebuffer(G.FRAMEBUFFER,W)&&Et.drawBuffers(A,W),Et.viewport(xt),Et.scissor(St),Et.setScissorTest(Bt),j){let Rt=Kt.get(A.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_CUBE_MAP_POSITIVE_X+k,Rt.__webglTexture,q)}else if(bt){let Rt=k;for(let ft=0;ft<A.textures.length;ft++){let Ot=Kt.get(A.textures[ft]);G.framebufferTextureLayer(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0+ft,Ot.__webglTexture,q,Rt)}}else if(A!==null&&q!==0){let Rt=Kt.get(A.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,Rt.__webglTexture,q)}it=-1};function Bo(A){let k=Kt.get(A);return(k.__readFormat!==A.format||k.__readType!==A.type)&&(k.__readFormat=A.format,k.__readType=A.type,k.__formatReadable=De.textureFormatReadable(A.format),k.__typeReadable=De.textureTypeReadable(A.type)),k}this.readRenderTargetPixels=function(A,k,q,W,j,bt,Vt,Rt=0){if(!(A&&A.isWebGLRenderTarget)){ee("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ft=Kt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Vt!==void 0&&(ft=ft[Vt]),Array.isArray(ft)&&(ft=ft[0]),ft){let Ot=Et.getBoundFramebuffer(G.READ_FRAMEBUFFER);Et.bindFramebuffer(G.READ_FRAMEBUFFER,ft);try{let te=A.textures[Rt],me=te.format,kt=te.type;A.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+Rt);let ge=Bo(te);if(ge.__formatReadable===!1){ee("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ge.__typeReadable===!1){ee("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=A.width-W&&q>=0&&q<=A.height-j&&G.readPixels(k,q,W,j,Mt.convert(me),Mt.convert(kt),bt)}finally{Et.bindFramebuffer(G.READ_FRAMEBUFFER,Ot)}}},this.readRenderTargetPixelsAsync=async function(A,k,q,W,j,bt,Vt,Rt=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ft=Kt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Vt!==void 0&&(ft=ft[Vt]),Array.isArray(ft)&&(ft=ft[0]),ft)if(k>=0&&k<=A.width-W&&q>=0&&q<=A.height-j){let Ot=Et.getBoundFramebuffer(G.READ_FRAMEBUFFER);Et.bindFramebuffer(G.READ_FRAMEBUFFER,ft);let te=A.textures[Rt],me=te.format,kt=te.type;A.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+Rt);let ge=Bo(te);if(ge.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ge.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Oe=G.createBuffer();G.bindBuffer(G.PIXEL_PACK_BUFFER,Oe),G.bufferData(G.PIXEL_PACK_BUFFER,bt.byteLength,G.STREAM_READ),G.readPixels(k,q,W,j,Mt.convert(me),Mt.convert(kt),0),G.bindBuffer(G.PIXEL_PACK_BUFFER,null),Et.bindFramebuffer(G.READ_FRAMEBUFFER,Ot);let Ce=G.fenceSync(G.SYNC_GPU_COMMANDS_COMPLETE,0);return G.flush(),await eg(G,Ce,4),G.bindBuffer(G.PIXEL_PACK_BUFFER,Oe),G.getBufferSubData(G.PIXEL_PACK_BUFFER,0,bt),G.bindBuffer(G.PIXEL_PACK_BUFFER,null),G.deleteBuffer(Oe),G.deleteSync(Ce),bt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,k=null,q=0){let W=Math.pow(2,-q),j=Math.floor(A.image.width*W),bt=Math.floor(A.image.height*W),Vt=k!==null?k.x:0,Rt=k!==null?k.y:0;se.setTexture2D(A,0),Et.activeTexture(G.TEXTURE0),G.copyTexSubImage2D(G.TEXTURE_2D,q,0,0,Vt,Rt,j,bt),Et.unbindTexture()},this.copyTextureToTexture=function(A,k,q=null,W=null,j=0,bt=0){let Vt,Rt,ft,Ot,te,me,kt,ge,Oe,Ce=A.isCompressedTexture?A.mipmaps[bt]:A.image;if(q!==null)Vt=q.max.x-q.min.x,Rt=q.max.y-q.min.y,ft=q.isBox3?q.max.z-q.min.z:1,Ot=q.min.x,te=q.min.y,me=q.isBox3?q.min.z:0;else{let we=Math.pow(2,-j);Vt=Math.floor(A.width*we),Rt=Math.floor(A.height*we),A.isDataArrayTexture?ft=Ce.depth:A.isData3DTexture?ft=Math.floor(Ce.depth*we):ft=1,Ot=0,te=0,me=0}W!==null?(kt=W.x,ge=W.y,Oe=W.z):(kt=0,ge=0,Oe=0);let le=Mt.convert(k.format),He=Mt.convert(k.type),Wt;k.isData3DTexture?(se.setTexture3D(k,0),Wt=G.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(se.setTexture2DArray(k,0),Wt=G.TEXTURE_2D_ARRAY):(se.setTexture2D(k,0),Wt=G.TEXTURE_2D),Et.activeTexture(G.TEXTURE0),Et.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,k.flipY),Et.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),Et.pixelStorei(G.UNPACK_ALIGNMENT,k.unpackAlignment);let Ke=Et.getParameter(G.UNPACK_ROW_LENGTH),Te=Et.getParameter(G.UNPACK_IMAGE_HEIGHT),Fi=Et.getParameter(G.UNPACK_SKIP_PIXELS),ei=Et.getParameter(G.UNPACK_SKIP_ROWS),vs=Et.getParameter(G.UNPACK_SKIP_IMAGES);Et.pixelStorei(G.UNPACK_ROW_LENGTH,Ce.width),Et.pixelStorei(G.UNPACK_IMAGE_HEIGHT,Ce.height),Et.pixelStorei(G.UNPACK_SKIP_PIXELS,Ot),Et.pixelStorei(G.UNPACK_SKIP_ROWS,te),Et.pixelStorei(G.UNPACK_SKIP_IMAGES,me);let Bi=A.isDataArrayTexture||A.isData3DTexture,ln=k.isDataArrayTexture||k.isData3DTexture;if(A.isDepthTexture){let we=Kt.get(A),Ze=Kt.get(k),Ni=Kt.get(we.__renderTarget),Ue=Kt.get(Ze.__renderTarget);Et.bindFramebuffer(G.READ_FRAMEBUFFER,Ni.__webglFramebuffer),Et.bindFramebuffer(G.DRAW_FRAMEBUFFER,Ue.__webglFramebuffer);for(let je=0;je<ft;je++)Bi&&(G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Kt.get(A).__webglTexture,j,me+je),G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Kt.get(k).__webglTexture,bt,Oe+je)),G.blitFramebuffer(Ot,te,Ot+Vt,te+Rt,kt,ge,kt+Vt,ge+Rt,G.DEPTH_BUFFER_BIT,G.NEAREST);Et.bindFramebuffer(G.READ_FRAMEBUFFER,null),Et.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else if(j!==0||A.isRenderTargetTexture||Kt.has(A)){let we=Kt.get(A),Ze=Kt.get(k);Et.bindFramebuffer(G.READ_FRAMEBUFFER,Z),Et.bindFramebuffer(G.DRAW_FRAMEBUFFER,et);for(let Ni=0;Ni<ft;Ni++)Bi?G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,we.__webglTexture,j,me+Ni):G.framebufferTexture2D(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,we.__webglTexture,j),ln?G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Ze.__webglTexture,bt,Oe+Ni):G.framebufferTexture2D(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,Ze.__webglTexture,bt),j!==0?G.blitFramebuffer(Ot,te,Ot+Vt,te+Rt,kt,ge,kt+Vt,ge+Rt,G.COLOR_BUFFER_BIT,G.NEAREST):ln?G.copyTexSubImage3D(Wt,bt,kt,ge,Oe+Ni,Ot,te,Vt,Rt):G.copyTexSubImage2D(Wt,bt,kt,ge,Ot,te,Vt,Rt);Et.bindFramebuffer(G.READ_FRAMEBUFFER,null),Et.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else ln?A.isDataTexture||A.isData3DTexture?G.texSubImage3D(Wt,bt,kt,ge,Oe,Vt,Rt,ft,le,He,Ce.data):k.isCompressedArrayTexture?G.compressedTexSubImage3D(Wt,bt,kt,ge,Oe,Ce.width,Ce.height,ft,le,Ce.data):G.texSubImage3D(Wt,bt,kt,ge,Oe,Vt,Rt,ft,le,He,Ce):A.isDataTexture?G.texSubImage2D(G.TEXTURE_2D,bt,kt,ge,Vt,Rt,le,He,Ce.data):A.isCompressedTexture?G.compressedTexSubImage2D(G.TEXTURE_2D,bt,kt,ge,Ce.width,Ce.height,le,Ce.data):G.texSubImage2D(G.TEXTURE_2D,bt,kt,ge,Vt,Rt,le,He,Ce);Et.pixelStorei(G.UNPACK_ROW_LENGTH,Ke),Et.pixelStorei(G.UNPACK_IMAGE_HEIGHT,Te),Et.pixelStorei(G.UNPACK_SKIP_PIXELS,Fi),Et.pixelStorei(G.UNPACK_SKIP_ROWS,ei),Et.pixelStorei(G.UNPACK_SKIP_IMAGES,vs),bt===0&&k.generateMipmaps===!0&&k.mipmapsAutoUpdate===!0&&G.generateMipmap(Wt),Et.unbindTexture()},this.initRenderTarget=function(A){Kt.get(A).__webglFramebuffer===void 0&&se.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?se.setTextureCube(A,0):A.isData3DTexture?se.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?se.setTexture2DArray(A,0):se.setTexture2D(A,0),Et.unbindTexture()},this.resetState=function(){Y=0,K=0,J=null,Et.reset(),Nt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Qi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Me._getDrawingBufferColorSpace(t),e.unpackColorSpace=Me._getUnpackColorSpace()}};var xo={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var Yi=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},fb=new lr(-1,1,1,-1,0,1),yf=class extends ui{constructor(){super(),this.setAttribute("position",new Ee([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Ee([0,2,0,0,2,0],2))}},pb=new yf,Us=class{constructor(t){this._mesh=new Fe(pb,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,fb)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var ru=class extends Yi{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof $e?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=hs.clone(t.uniforms),this.material=new $e({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new Us(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var ol=class extends Yi{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){let r=t.getContext(),o=t.state;o.buffers.color.setMask(!1),o.buffers.depth.setMask(!1),o.buffers.color.setLocked(!0),o.buffers.depth.setLocked(!0);let l,h;this.inverse?(l=0,h=1):(l=1,h=0),o.buffers.stencil.setTest(!0),o.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),o.buffers.stencil.setFunc(r.ALWAYS,l,4294967295),o.buffers.stencil.setClear(h),o.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),o.buffers.color.setLocked(!1),o.buffers.depth.setLocked(!1),o.buffers.color.setMask(!0),o.buffers.depth.setMask(!0),o.buffers.stencil.setLocked(!1),o.buffers.stencil.setFunc(r.EQUAL,1,4294967295),o.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),o.buffers.stencil.setLocked(!0)}},ou=class extends Yi{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var au=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let n=t.getSize(new pt);this._width=n.width,this._height=n.height,e=new Qe(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:ai}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new ru(xo),this.copyPass.material.blending=os,this.timer=new cr}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){this.timer.update(),t===void 0&&(t=this.timer.getDelta());let e=this.renderer.getRenderTarget(),n=!1;for(let r=0,o=this.passes.length;r<o;r++){let l=this.passes[r];if(l.enabled!==!1){if(l.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(r),l.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),l.needsSwap){if(n){let h=this.renderer.getContext(),u=this.renderer.state.buffers.stencil;u.setFunc(h.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),u.setFunc(h.EQUAL,1,4294967295)}this.swapBuffers()}ol!==void 0&&(l instanceof ol?n=!0:l instanceof ou&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new pt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let n=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(n,r),this.renderTarget2.setSize(n,r);for(let o=0;o<this.passes.length;o++)this.passes[o].setSize(n,r)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var lu=class extends Yi{constructor(t,e,n=null,r=null,o=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=r,this.clearAlpha=o,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new ne}render(t,e,n){let r=t.autoClear;t.autoClear=!1;let o,l;this.overrideMaterial!==null&&(l=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(o=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(o),this.overrideMaterial!==null&&(this.scene.overrideMaterial=l),t.autoClear=r}};var Hg={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new ne(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var yo=class i extends Yi{constructor(t,e=1,n,r){super(),this.strength=e,this.radius=n,this.threshold=r,this.resolution=t!==void 0?new pt(t.x,t.y):new pt(256,256),this.clearColor=new ne(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let o=Math.round(this.resolution.x/2),l=Math.round(this.resolution.y/2);this.renderTargetBright=new Qe(o,l,{type:ai,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let p=0;p<this.nMips;p++){let m=new Qe(o,l,{type:ai,depthBuffer:!1});m.texture.name="UnrealBloomPass.h"+p,m.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(m);let g=new Qe(o,l,{type:ai,depthBuffer:!1});g.texture.name="UnrealBloomPass.v"+p,g.texture.generateMipmaps=!1,this.renderTargetsVertical.push(g),o=Math.round(o/2),l=Math.round(l/2)}let h=Hg;this.highPassUniforms=hs.clone(h.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new $e({uniforms:this.highPassUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader}),this.separableBlurMaterials=[];let u=[6,10,14,18,22];o=Math.round(this.resolution.x/2),l=Math.round(this.resolution.y/2);for(let p=0;p<this.nMips;p++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(u[p])),this.separableBlurMaterials[p].uniforms.invSize.value=new pt(1/o,1/l),o=Math.round(o/2),l=Math.round(l/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let d=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=d,this.bloomTintColors=[new z(1,1,1),new z(1,1,1),new z(1,1,1),new z(1,1,1),new z(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=hs.clone(xo.uniforms),this.blendMaterial=new $e({uniforms:this.copyUniforms,vertexShader:xo.vertexShader,fragmentShader:xo.fragmentShader,premultipliedAlpha:!0,blending:ur,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new ne,this._oldClearAlpha=1,this._basic=new Hi,this._fsQuad=new Us(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),r=Math.round(e/2);this.renderTargetBright.setSize(n,r);for(let o=0;o<this.nMips;o++)this.renderTargetsHorizontal[o].setSize(n,r),this.renderTargetsVertical[o].setSize(n,r),this.separableBlurMaterials[o].uniforms.invSize.value=new pt(1/n,1/r),n=Math.round(n/2),r=Math.round(r/2)}render(t,e,n,r,o){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let l=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),o&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let h=this.renderTargetBright;for(let u=0;u<this.nMips;u++)this._fsQuad.material=this.separableBlurMaterials[u],this.separableBlurMaterials[u].uniforms.colorTexture.value=h.texture,this.separableBlurMaterials[u].uniforms.direction.value=i.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[u]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[u].uniforms.colorTexture.value=this.renderTargetsHorizontal[u].texture,this.separableBlurMaterials[u].uniforms.direction.value=i.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[u]),t.clear(),this._fsQuad.render(t),h=this.renderTargetsVertical[u];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,o&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(n),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=l}_getSeparableBlurMaterial(t){let e=[],n=t/3;for(let l=0;l<t;l++)e.push(.39894*Math.exp(-.5*l*l/(n*n))/n);let r=[],o=[];for(let l=1;l<t;l+=2){let h=e[l],u=l+1<t?e[l+1]:0,d=h+u;r.push((l*h+(l+1)*u)/d),o.push(d)}return new $e({defines:{KERNEL_PAIRS:r.length},uniforms:{colorTexture:{value:null},invSize:{value:new pt(.5,.5)},direction:{value:new pt(.5,.5)},centerWeight:{value:e[0]},gaussianOffsets:{value:r},gaussianWeights:{value:o}},vertexShader:`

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

				}`})}_getCompositeMaterial(t){return new $e({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};yo.BlurDirectionX=new pt(1,0);yo.BlurDirectionY=new pt(0,1);var al={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var cu=class extends Yi{constructor(){super(),this.isOutputPass=!0,this.uniforms=hs.clone(al.uniforms),this.material=new lo({name:al.name,uniforms:this.uniforms,vertexShader:al.vertexShader,fragmentShader:al.fragmentShader}),this._fsQuad=new Us(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},Me.getTransfer(this._outputColorSpace)===Le&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Va?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Ha?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Wa?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===fr?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Za?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===qa?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Xa&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var ll=new z;function sn(i,t,e,n,r,o){let l=2*Math.PI*r/4,h=Math.max(o-2*r,0),u=Math.PI/4;ll.copy(t),ll[n]=0,ll.normalize();let d=.5*l/(l+h),p=1-ll.angleTo(i)/u;return Math.sign(ll[e])===1?p*d:h/(l+h)+d+d*(1-p)}var hu=class i extends Rn{constructor(t=1,e=1,n=1,r=2,o=.1){let l=r*2+1;if(o=Math.min(t/2,e/2,n/2,o),super(1,1,1,l,l,l),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:r,radius:o},l===1)return;let h=this.toNonIndexed();this.index=null,this.attributes.position=h.attributes.position,this.attributes.normal=h.attributes.normal,this.attributes.uv=h.attributes.uv;let u=new z,d=new z,p=new z(t,e,n).divideScalar(2).subScalar(o),m=this.attributes.position.array,g=this.attributes.normal.array,_=this.attributes.uv.array,S=m.length/6,b=new z,v=.5/l;for(let y=0,E=0;y<m.length;y+=3,E+=2)switch(u.fromArray(m,y),d.copy(u),d.x-=Math.sign(d.x)*v,d.y-=Math.sign(d.y)*v,d.z-=Math.sign(d.z)*v,d.normalize(),m[y+0]=p.x*Math.sign(u.x)+d.x*o,m[y+1]=p.y*Math.sign(u.y)+d.y*o,m[y+2]=p.z*Math.sign(u.z)+d.z*o,g[y+0]=d.x,g[y+1]=d.y,g[y+2]=d.z,Math.floor(y/S)){case 0:b.set(1,0,0),_[E+0]=sn(b,d,"z","y",o,n),_[E+1]=1-sn(b,d,"y","z",o,e);break;case 1:b.set(-1,0,0),_[E+0]=1-sn(b,d,"z","y",o,n),_[E+1]=1-sn(b,d,"y","z",o,e);break;case 2:b.set(0,1,0),_[E+0]=1-sn(b,d,"x","z",o,t),_[E+1]=sn(b,d,"z","x",o,n);break;case 3:b.set(0,-1,0),_[E+0]=1-sn(b,d,"x","z",o,t),_[E+1]=1-sn(b,d,"z","x",o,n);break;case 4:b.set(0,0,1),_[E+0]=1-sn(b,d,"x","y",o,t),_[E+1]=1-sn(b,d,"y","x",o,e);break;case 5:b.set(0,0,-1),_[E+0]=sn(b,d,"x","y",o,t),_[E+1]=1-sn(b,d,"y","x",o,e);break}}static fromJSON(t){return new i(t.width,t.height,t.depth,t.segments,t.radius)}};var us=matchMedia("(prefers-reduced-motion:reduce)").matches,Qg={NW:[-1,-1],N:[0,-1],NE:[1,-1],W:[-1,0],CENTRE:[0,0],E:[1,0],SW:[-1,1],S:[0,1],SE:[1,1]},pu={good:3130770,okay:16758062,bad:15878447,neutral:9416890},Eo=document.getElementById("gl"),Vs=new iu({canvas:Eo,antialias:!0,powerPreference:"high-performance"});Vs.toneMapping=fr;Vs.toneMappingExposure=1.05;Vs.shadowMap.enabled=!0;Vs.shadowMap.type=hr;var kn=new da,wo=new Mi(38,1,.1,600),bo={time:{value:0},dawn:{value:0},sun:{value:new z(1,0,0)}},t_=`uniform float time,dawn; uniform vec3 sun;
float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y);}
vec3 sky(vec3 d){float h=clamp(d.y,0.,1.),s=max(dot(d,sun),0.),side=.5+.5*dot(normalize(d.xz+1e-4),normalize(sun.xz));
 vec3 top=mix(vec3(.008,.03,.07),vec3(.05,.2,.36),dawn);
 vec3 hor=mix(mix(vec3(.03,.09,.15),vec3(.34,.17,.12),side*side),mix(vec3(.3,.36,.42),vec3(1.,.5,.2),side),dawn);
 vec3 c=mix(hor,top,pow(h,.42)); c+=vec3(1.,.42,.12)*pow(s,7.)*(.22+.4*dawn);
 float cl=noise(d.xz/(h+.12)*1.6+time*.012)*noise(d.xz/(h+.12)*4.+3.); c+=vec3(1.,.55,.38)*smoothstep(.25,.7,cl)*(.07+.3*dawn)*smoothstep(0.,.2,h);
 return c;}`,mb=new Fe(new nn(300,32,24),new $e({side:_i,depthWrite:!1,uniforms:bo,vertexShader:"varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:t_+`varying vec3 d;void main(){vec3 n=normalize(d);vec3 c=sky(n);
   vec2 g=vec2(atan(n.z,n.x)*70.,n.y*90.);float r=hash(floor(g));float st=step(.985,r)*smoothstep(.35,.0,length(fract(g)-.5));
   c+=st*(.5+.5*sin(time*2.+r*900.))*(1.-dawn)*smoothstep(.03,.3,n.y)*1.4;
   c+=vec3(3.,1.7,.7)*smoothstep(.9985,.9991,dot(n,sun))*smoothstep(-.01,.015,n.y);
   gl_FragColor=vec4(c,1.);}`}));kn.add(mb);var e_=new Fe(new As(290,64).rotateX(-Math.PI/2),new $e({uniforms:bo,vertexShader:"varying vec3 w;void main(){vec4 p=modelMatrix*vec4(position,1.);w=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}",fragmentShader:t_+`varying vec3 w;
  float wave(vec2 p){return noise(p*.55+time*.18)*.6+noise(p*1.7-time*.27)*.28+noise(p*4.2+time*.4)*.12;}
  void main(){vec3 v=normalize(w-cameraPosition);float dist=length(w-cameraPosition),e=.06,k=1.1/(1.+dist*.03);float a=wave(w.xz);
   vec3 n=normalize(vec3((a-wave(w.xz+vec2(e,0)))/e*.3*k,1.,(a-wave(w.xz+vec2(0,e)))/e*.3*k));
   vec3 r=reflect(v,n);r.y=abs(r.y);float f=.05+.95*pow(1.-max(dot(-v,n),0.),4.);
   vec3 deep=mix(vec3(.006,.035,.05),vec3(.015,.11,.13),dawn);vec3 c=mix(deep,sky(r),f);
   c+=vec3(1.,.55,.22)*pow(max(dot(r,sun),0.),220.)*(.4+2.2*dawn);
   float q=max(abs(w.x),abs(w.z));c+=vec3(1.,.5,.16)*exp(-max(q-4.3,0.)*1.1)*.16*(.6+a);
   gl_FragColor=vec4(c,1.);}`}));e_.position.y=-.62;kn.add(e_);var i_=new Fa(14865356,4860956,.7);kn.add(i_);var zn=new ho(16762250,1);zn.castShadow=!0;zn.shadow.mapSize.set(1024,1024);zn.shadow.bias=-6e-4;zn.shadow.normalBias=.03;Object.assign(zn.shadow.camera,{left:-7,right:7,top:7,bottom:-7,near:1,far:40});kn.add(zn);var n_=new ho(16767408,.9);n_.position.set(-8,9,8);kn.add(n_);var Lf=new ka(16753226,14,9,1.8);Lf.position.set(0,1.6,0);kn.add(Lf);var ke=(i,t={})=>new rs({color:i,roughness:.75,...t}),rt={glass:ke(6260630,{roughness:.15,metalness:.5}),stone:ke(12101779),stone2:ke(10246722),plaster:ke(15330792),siding:ke(9415078),trim:ke(16777215,{roughness:.5}),grass:ke(6262597,{roughness:1}),soil:ke(5980464),drive:ke(9212052,{roughness:.95}),walk:ke(13617080),car:ke(11875371,{roughness:.3,metalness:.3}),dark:ke(2107437,{roughness:.4}),maple:ke(14248235,{flatShading:!0}),tile:ke(4869975,{roughness:.9}),gold:ke(16760909,{metalness:.9,roughness:.28,emissive:5911040,emissiveIntensity:.6}),wood:ke(7158560),glow:ke(16760944,{emissive:16751157,emissiveIntensity:2.4}),white:ke(16315628,{roughness:.4}),teal:ke(1867654),red:ke(13582122),steel:ke(11451586,{metalness:.7,roughness:.3}),leaf:ke(3967566,{flatShading:!0}),water:ke(3910102,{roughness:.1,emissive:744838,emissiveIntensity:.6}),cloth:ke(15774012)},di=(i,t,e=0,n=0,r=0,o)=>{let l=new Fe(i,t);return l.position.set(e,n,r),l.castShadow=l.receiveShadow=!0,o?.add(l),l},At=(i,t,e,n,r,o,l,h)=>di(new hu(i,t,e,2,Math.min(i,t,e)*.12),n,r,o,l,h),si=(i,t,e,n,r,o,l,h,u=20)=>di(new ss(i,t,e,u),n,r,o,l,h),xr=(i,t,e,n,r=1)=>{let o=di(new nn(.09*r,10,10),rt.glow,i,t,e,n);return o.scale.y=1.8,o.castShadow=!1,o},Sr=new Se,Hs=new Se;kn.add(Sr);Sr.add(Hs);var vu=180,mu={N:0,NE:45,E:90,SE:135,S:180,SW:225,W:270,NW:315},s_=Object.keys(mu),xu=i=>mu[i]==null?i:s_[(Math.round((mu[i]-(vu-180))/45)%8+8)%8],gb=si(6,5.7,.34,rt.grass,0,-.33,0,Sr,72);si(5.7,5.2,.3,rt.soil,0,-.6,0,Sr,72);var _b=At(6.9,.3,6.9,rt.stone,0,-.08,0,Hs),on=new Se;Hs.add(on);var yu=(i,t,e,n)=>{let r=new Se;r.position.set(i,-.16,t),r.scale.setScalar(e),on.add(r),si(.07,.11,.9,rt.wood,0,.45,0,r,8),[[0,1.35,0,.55],[.32,1.05,.15,.38],[-.3,1.1,-.12,.4],[.05,1.05,-.35,.34]].forEach(([o,l,h,u])=>di(new ar(u,1),n,o,l,h,r))};yu(-3.9,-3.6,1.1,rt.maple);yu(4.1,-3.4,1.25,rt.leaf);yu(4.5,2.6,.8,rt.maple);yu(-.6,-5,.9,rt.leaf);{let i=document.createElement("canvas");i.width=i.height=2048;let t=i.getContext("2d");t.translate(1024,1024);let e=()=>{t.clearRect(-1024,-1024,2048,2048),t.strokeStyle="#0b1a26a6",t.lineWidth=212,t.beginPath(),t.arc(0,0,895,0,7),t.stroke(),t.strokeStyle=t.fillStyle="#ffd68a",[[1e3,5],[978,2],[790,3]].forEach(([r,o])=>{t.lineWidth=o,t.beginPath(),t.arc(0,0,r,0,7),t.stroke()});for(let r=0;r<360;r+=2.5){t.save(),t.rotate(r*Math.PI/180);let o=r%45===0?52:r%15===0?38:r%5===0?26:14;t.lineWidth=r%45===0?7:3,t.beginPath(),t.moveTo(0,-974),t.lineTo(0,-974+o),t.stroke(),t.restore()}t.textAlign="center",t.textBaseline="middle",["N","NE","E","SE","S","SW","W","NW"].forEach((r,o)=>{t.save(),t.rotate(o*Math.PI/4),t.font=`${r.length>1?70:96}px "Rozha One",serif`,t.fillStyle=r==="N"?"#ff8a66":"#ffe6b8",t.fillText(r,0,-884),t.font="600 34px Hind,sans-serif",t.fillStyle="#ffe6b8",t.fillText(o*45+"\xB0",5,-820),t.restore()});for(let r=15;r<360;r+=15)r%45&&(t.save(),t.rotate(r*Math.PI/180),t.font="600 42px Hind,sans-serif",t.fillStyle="#ffe6b8",t.fillText(r+"\xB0",5,-896),t.restore());cl.needsUpdate=!0};cl=new is(i),cl.colorSpace=oi,cl.anisotropy=8,e(),Promise.all([document.fonts.load('80px "Rozha One"'),document.fonts.load("600 42px Hind")]).then(e);let n=new Fe(new gn(17,17).rotateX(-Math.PI/2),new Hi({map:cl,transparent:!0,depthWrite:!1}));n.position.y=-.5,Sr.add(n),fu=n}var cl,fu,yl={},vb=(()=>{let i=document.createElement("canvas");i.width=i.height=256;let t=i.getContext("2d");t.fillStyle="#1d4a63",t.fillRect(0,0,256,256),t.strokeStyle="#5f93ab",t.lineWidth=1;for(let n=32;n<256;n+=32)t.beginPath(),t.moveTo(n,0),t.lineTo(n,256),t.moveTo(0,n),t.lineTo(256,n),t.stroke();t.strokeStyle="#d8eef5",t.lineWidth=5,t.setLineDash([18,12]),t.strokeRect(14,14,228,228);let e=new is(i);return e.colorSpace=oi,e})(),bf={kitchen:14278620,toilet:12572376,laundry:13226708,garage:10133411,basement:11051159,furnace:10133411,pooja:15784358,water:10470089,entrance:13808780,plant:9418099},xb=i=>new $e({transparent:!0,depthWrite:!1,side:Zi,blending:ur,uniforms:{c:{value:new ne(i)},a:{value:0}},vertexShader:"varying float h;void main(){h=uv.y;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"uniform vec3 c;uniform float a;varying float h;void main(){gl_FragColor=vec4(c,pow(max(1.-h,0.),2.2)*a);}"});for(let[i,[t,e]]of Object.entries(Qg)){let n=new Se;n.position.set(t*2.15,.1,e*2.15),Hs.add(n);let r=ke(i==="CENTRE"?15321487:14203020,{emissive:0}),o=At(2.02,.16,2.02,r,0,0,0,n),l=xb(16777215),h=new Fe(new ss(1,1,3.4,4,1,!0).rotateY(Math.PI/4),l);h.position.y=1.75,n.add(h);let u=new Fe(new gn(1.96,1.96).rotateX(-Math.PI/2),new rs({map:vb,transparent:!0,roughness:.9}));u.position.y=.085,u.receiveShadow=!0,n.add(u);let d=new Se;if(d.position.y=.08,d.visible=!1,n.add(d),t||e)for(let[p,m]of[["x",-1],["x",1],["z",-1],["z",1]]){let g=e?p==="z"&&m===-e:p==="x"&&m===-t;for(let[_,S]of g?[[.62,-.68],[.62,.68]]:[[1.98,0]]){let b=p==="z"?[_,.8,.08]:[.08,.8,_],v=p==="z"?[S,.4,m*.95]:[m*.95,.4,S];At(...b,rt.plaster,...v,d),At(b[0]+.03,.05,b[2]+.03,rt.trim,v[0],.81,v[2],d)}}yl[i]={g:n,slab:o,m:r,b:l,top:u,rw:d,build:0,items:[],glow:0,want:0,lift:0}}var Ml=new Se,Gn=new Se,yb=new Se;Hs.add(Ml,yb);Ml.add(Gn);var fi=new Se;fi.position.y=.07;Ml.add(fi);var vi=(i,t,e,n,r,o=0)=>{let l=new Se;return l.position.set(i,t,e),l.rotation.y=o,At(n+.16,r+.16,.08,rt.trim,0,0,0,l),At(n,r,.11,rt.glow,0,0,0,l),At(.05,r,.14,rt.trim,0,0,0,l),At(n,.05,.14,rt.trim,0,.06,0,l),l},If=(i,t,e,n,r,o,l)=>{At(i,t,e,rt.siding,n,r,o,l);for(let h=1;h<t/.2;h++)di(new Rn(i+.035,.022,e+.035),rt.plaster,n,r-t/2+h*.2,o,l)},Mu=(i,t,e,n,r,o,l,h,u=rt.siding)=>{let d=new Se;d.position.set(n,r,o),d.rotation.y=l,h.add(d);let p=.3,m=Math.atan2(e,i/2),g=Math.hypot(i/2,e)+p,_=new Cs([new pt(-i/2,0),new pt(i/2,0),new pt(0,e)]);di(new Ia(_,{depth:t,bevelEnabled:!1}),u,0,0,-t/2,d);for(let S of[-1,1]){let b=At(g,.1,t+.6,rt.tile,S*(i/4+p/2*Math.cos(m)),e/2-p/2*Math.sin(m)+.05,0,d);b.rotation.z=-S*m;for(let v of[-1,1]){let y=At(g,.16,.07,rt.trim,S*(i/4+p/2*Math.cos(m)),e/2-p/2*Math.sin(m)+.02,v*(t/2+.31),d);y.rotation.z=-S*m}}return d};If(3.9,1.75,5.4,-1.25,.88,-.2,fi);At(3.98,.42,5.48,rt.stone2,-1.25,.2,-.2,fi);If(2.5,1.5,4.2,1.95,.75,.2,fi);At(2.56,.42,4.26,rt.stone2,1.95,.2,.2,fi);{let i=new Se;i.position.set(1.95,0,2.32),fi.add(i),At(2,1.2,.08,rt.trim,0,.62,0,i);for(let t=0;t<4;t++)At(1.84,.25,.12,rt.plaster,0,.17+t*.28,0,i);for(let t=-1.5;t<2;t++)At(.36,.17,.15,rt.glow,t*.44,1.01,0,i)}fi.add(vi(-2.35,1.05,2.52,.85,.8),vi(-3.22,1.1,1.2,.7,.75,Math.PI/2),vi(-3.22,1.1,-1.4,.7,.75,Math.PI/2),vi(3.22,.95,.4,.8,.6,Math.PI/2),vi(-2.3,1.1,-2.92,.8,.75),vi(-.3,1.1,-2.92,.8,.75));var Su=new Se;on.add(Su);At(.95,1.4,.1,rt.trim,-.4,.72,2.52,fi);At(.72,1.24,.14,rt.car,-.4,.66,2.53,fi);di(new nn(.05,10,8),rt.gold,-.14,.62,2.63,fi);At(.4,.24,.16,rt.glow,-.4,1.05,2.54,fi);for(let i=-4;i<5;i++)di(new nn(.06,8,6),i%2?rt.cloth:rt.maple,-.4+i*.115,1.44-Math.cos(i*.39)*.09,2.64,fi),i%2===0&&(di(new rr(.04,.13,6),rt.leaf,-.4+i*.115,1.33-Math.cos(i*.39)*.09,2.64,fi).rotation.x=Math.PI);At(2.6,.14,.95,rt.walk,-1.2,.02,3,fi);for(let i of[-2.4,-1.15,0])At(.11,1.5,.11,rt.trim,i,.82,3.38,fi);At(2.8,.09,1.2,rt.tile,-1.2,1.64,3.02,fi).rotation.x=.16;At(1.9,.06,2.5,rt.drive,1.95,-.13,4,Su);At(.7,.05,1.7,rt.walk,-.4,-.13,4.2,on);[[.3,16738877],[.22,16765503],[.14,14696842],[.07,16777215]].forEach(([i,t],e)=>{let n=di(new ss(i,i,.02,e%2?8:16),ke(t),-.4,-.09+e*.012,3.85,on);n.castShadow=!1});for(let i of[-1,1])si(.07,.05,.05,rt.stone2,-.4+i*.42,-.08,3.85,on),xr(-.4+i*.42,0,3.85,on,.6);{let i=new Se;i.position.set(1.95,-.1,4.1),i.rotation.y=Math.PI/2,i.scale.setScalar(1.05),Su.add(i),r_=i}var r_;At(.05,.5,.05,rt.wood,-1.5,.08,5,on);At(.2,.17,.32,rt.dark,-1.5,.38,5,on);for(let i of[-3,-2.55,-2.1])di(new ar(.26,1),rt.leaf,i,.02,3.72,on);If(3.9,1.45,4.6,-1.25,2.62,-.45,Gn);At(4.06,.12,5.55,rt.trim,-1.25,1.86,-.2,Gn);Mu(4.6,3.9,1.5,-1.25,3.34,-.45,Math.PI/2,Gn);Mu(2,2,1,-2,3.34,1,0,Gn,rt.plaster);Mu(2.5,4.2,1,1.95,1.57,.2,0,Gn,rt.plaster);Gn.add(vi(-2,2.7,1.87,.8,.75),vi(-.35,2.7,1.87,.7,.75),vi(-3.22,2.7,.5,.7,.7,Math.PI/2),vi(-3.22,2.7,-1.5,.7,.7,Math.PI/2),vi(-2.2,2.7,-2.77,.7,.7),vi(-.4,2.7,-2.77,.7,.7),vi(.72,2.95,-1.2,.6,.55,Math.PI/2));At(.6,2.2,.6,rt.stone2,-.1,4.4,-1.5,Gn);At(.72,.12,.72,rt.stone,-.1,5.52,-1.5,Gn);var Sl={detached:{walls:fi,roof:Gn}},wf=Sl.detached,dl="detached";{let i=new Se,t=new Se;i.position.y=.07,Ml.add(i,t),Sl.town={walls:i,roof:t},[-1,0,1].forEach(e=>{let n=e*2.2,r=e===0?rt.siding:rt.stone2;At(2.16,1.75,5.4,r,n,.88,-.1,i),At(.62,1.2,.12,e===0?rt.car:rt.dark,n-.55,.62,2.62,i),At(.8,1.32,.08,rt.trim,n-.55,.66,2.61,i),i.add(vi(n+.42,.95,2.62,.72,.8)),At(1,.12,.7,rt.walk,n-.55,.04,3,i),At(1,.08,.75,rt.tile,n-.55,1.5,2.95,i),At(2.16,1.7,5.4,r,n,2.72,-.1,t),t.add(vi(n-.45,2.75,2.62,.62,.85),vi(n+.45,2.75,2.62,.62,.85),vi(n,2.75,-2.82,.9,.8)),Mu(2,5.2,1,n,3.55,-.1,0,t,r),At(.1,1.9,5.5,rt.trim,n+1.09,2.7,-.1,t)});for(let e=-4;e<5;e++)di(new nn(.055,8,6),e%2?rt.cloth:rt.maple,-.55+e*.09,1.38-Math.cos(e*.39)*.08,2.7,i)}{let i=new Se,t=new Se;i.position.y=.07,Ml.add(i,t),Sl.condo={walls:i,roof:t};for(let e=0;e<6;e++){let n=e?t:i,r=e?e*1.02+.6:.55,o=e===2;At(4.9,.92,4.9,o?rt.plaster:rt.dark,0,r,0,n),At(5.5,.1,5.5,rt.trim,0,r+.5,0,n);for(let l of[0,1,2,3]){let h=new Se;h.rotation.y=l*Math.PI/2,n.add(h);for(let u=-2;u<3;u++)(o||(u*7+e*5+l*3)%3)&&At(.76,.68,.08,o||(u+e+l)%4===0?rt.glow:rt.glass,u*.92,r,2.46,h);l%2===0&&At(5.4,.05,.05,rt.steel,0,r-.1,2.72,h)}}At(1.6,.7,1.6,rt.stone,0,7.1,0,t)}function bu(i=""){dl=/condo|apartment/i.test(i)?"condo":/town|semi/i.test(i)?"town":"detached",wf=Sl[dl],Su.visible=dl==="detached"}function bl(i){vu=i??180}var vl={garage:i=>{At(1.3,.34,.62,rt.car,0,.3,0,i),At(.72,.28,.54,rt.dark,-.05,.58,0,i),At(.6,.04,.5,rt.car,-.05,.74,0,i);for(let t of[-.4,.4])for(let e of[-.3,.3]){let n=si(.14,.14,.1,rt.dark,t,.15,e,i);n.rotation.x=Math.PI/2}for(let t of[-.2,.2])At(.04,.08,.12,rt.glow,.66,.34,t,i)},fireplace:i=>{At(1.1,1.1,.36,rt.stone2,0,.55,0,i),At(1.3,.1,.5,rt.trim,0,1.12,0,i),At(.6,.5,.4,rt.dark,0,.3,.02,i),xr(-.1,.24,.24,i,1.3),xr(.1,.2,.24,i),At(.5,1,.3,rt.stone2,0,1.6,-.03,i)},basement:i=>{for(let t=0;t<5;t++)At(.9,.1,.24,rt.wood,0,.52-t*.11,-.5+t*.24,i);for(let t of[-1,1])At(.06,.9,1.3,rt.trim,t*.5,.45,0,i)},laundry:i=>{for(let t of[-1,1]){At(.6,.8,.6,rt.white,t*.33,.4,0,i);let e=si(.2,.2,.05,rt.dark,t*.33,.4,.3,i);e.rotation.x=Math.PI/2}},furnace:i=>{At(.55,1.2,.55,rt.steel,-.32,.6,0,i),si(.25,.25,1,rt.white,.35,.5,0,i),xr(-.32,.3,.3,i)},entrance:i=>{for(let t of[-1,1])At(.18,1.3,.22,rt.wood,t*.5,.65,0,i);At(1.4,.2,.3,rt.wood,0,1.36,0,i),At(.78,1.18,.06,rt.glow,0,.6,0,i);for(let t=-3;t<4;t++)di(new nn(.075,10,8),rt.cloth,t*.17,1.2-Math.cos(t*.5)*.07,.17,i)},kitchen:i=>{At(.5,1.3,.5,rt.steel,-.95,.65,-.05,i),At(1.4,.6,.6,rt.white,0,.3,0,i),At(1.46,.07,.66,rt.dark,0,.63,0,i),si(.2,.17,.2,rt.steel,.35,.82,0,i),xr(-.35,.78,0,i),xr(-.24,.74,.06,i,.7),At(1.4,.1,.3,rt.wood,0,1.25,-.18,i)},bedroom:i=>{At(1.2,.24,1.5,rt.wood,0,.15,0,i),At(1.1,.2,1.4,rt.white,0,.34,0,i),At(1.14,.1,.85,rt.teal,0,.45,.26,i),At(1.26,.75,.1,rt.wood,0,.42,-.75,i);for(let t of[-1,1])At(.42,.13,.27,rt.cloth,t*.27,.49,-.5,i)},pooja:i=>{At(1,.2,.8,rt.stone2,0,.1,0,i);for(let t of[-.36,.36])for(let e of[-.26,.26])si(.05,.05,.7,rt.gold,t,.55,e,i);for(let t=0;t<4;t++)At(.98-t*.22,.15,.78-t*.17,rt.white,0,.97+t*.14,0,i);di(new rr(.06,.25,12),rt.gold,0,1.58,0,i),xr(0,.34,0,i,1.1)},toilet:i=>{si(.27,.18,.4,rt.white,0,.2,.12,i);let t=di(new Ua(.23,.06,10,24),rt.white,0,.43,.12,i);t.rotation.x=Math.PI/2,At(.62,.6,.22,rt.white,0,.6,-.26,i),At(1.1,1,.06,rt.teal,0,.5,-.45,i)},stairs:i=>{for(let t=0;t<6;t++)At(.8,.18*(t+1),.24,t%2?rt.stone:rt.stone2,0,.09*(t+1),.62-t*.24,i)},water:i=>{si(.5,.55,.62,rt.stone2,0,.31,0,i,28),si(.43,.43,.05,rt.water,0,.62,0,i,28);for(let e of[-1,1])si(.04,.04,.9,rt.wood,e*.48,.8,0,i);let t=si(.05,.05,1.1,rt.wood,0,1.22,0,i);t.rotation.z=Math.PI/2},living:i=>{At(1.4,.3,.6,rt.teal,0,.24,-.2,i),At(1.4,.6,.17,rt.teal,0,.5,-.5,i);for(let t of[-1,1])At(.17,.45,.62,rt.teal,t*.7,.35,-.2,i),At(.34,.32,.12,rt.cloth,t*.36,.52,-.36,i);si(.35,.35,.06,rt.wood,0,.28,.48,i),si(.05,.05,.26,rt.wood,0,.13,.48,i)},study:i=>{At(1.3,.08,.65,rt.wood,0,.65,0,i);for(let t of[-1,1])At(.08,.62,.58,rt.wood,t*.55,.31,0,i);[rt.red,rt.teal,rt.cloth].forEach((t,e)=>At(.36-e*.03,.08,.26,t,-.32,.74+e*.08,0,i)),si(.02,.02,.4,rt.gold,.38,.88,-.1,i),di(new rr(.15,.18,16),rt.glow,.38,1.1,-.1,i)},plant:i=>{si(.28,.2,.42,rt.red,0,.21,0,i),[[0,.8,0,.38],[.22,.62,.1,.25],[-.2,.66,-.08,.27]].forEach(([t,e,n,r])=>di(new ar(r,1),rt.leaf,t,e,n,i))},mirror:i=>{At(.9,1.35,.08,rt.gold,0,.75,0,i),At(.76,1.2,.1,rt.steel,0,.75,.01,i),At(.6,.1,.4,rt.wood,0,.05,0,i)},locker:i=>{At(.95,1,.75,rt.steel,0,.5,0,i);let t=si(.18,.18,.08,rt.gold,0,.55,.4,i);t.rotation.x=Math.PI/2},other:i=>{si(.3,.38,.3,rt.stone2,0,.15,0,i);let t=di(new Na(.34),rt.gold,0,.8,0,i);i.userData.spin=t}};vl.garage(r_);var Nf=46,Tf=new sr(new nn(.07,8,8),new Hi({color:new ne(1.9,.62,.1)}),Nf),Ef=new sr(new ss(.2,.1,.1,10),rt.stone2,Nf),Mb=Array.from({length:Nf},(i,t)=>{let e=t*2.4,n=9.5+t*37%100/100*26;return[Math.cos(e)*n,Math.sin(e)*n,t]});kn.add(Tf,Ef);var Df=us?0:90,gu=new sr(new As(.075,6).scale(1,.6,1),new rs({color:16751900,side:Zi,emissive:11749120,emissiveIntensity:.5}),Df||1);gu.visible=Df>0;kn.add(gu);var Sb=Array.from({length:Df},()=>[Math.random()*18-9,Math.random()*9,Math.random()*18-9,Math.random()*6]),wl=new Se,fs=new Se;Sr.add(wl);Hs.add(fs);var rn=null,ri=6.4,ti=6.4,Mo=0,To=new Hi({color:16777215,transparent:!0,opacity:0});To.onBeforeCompile=i=>{i.fragmentShader=i.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
 diffuseColor.rgb=pow(diffuseColor.rgb,vec3(.74))*.74;`)};var o_=new Fe(new As(6.75,96).rotateX(-Math.PI/2),To);o_.position.y=-.14;wl.add(o_);var a_=new Se;wl.add(a_);for(let i=0;i<8;i++){let t=new Se;t.rotation.y=-(i*45+22.5)*Math.PI/180;let e=new Fe(new gn(.035,5.3).rotateX(-Math.PI/2),new Hi({color:16768926,transparent:!0,opacity:.75,depthWrite:!1}));e.position.set(0,.03,-2.65),t.add(e),a_.add(t)}var fl=new Fe(new As(5.3,24,Math.PI/2-Math.PI/8,Math.PI/4).rotateX(-Math.PI/2),new Hi({color:16758062,transparent:!0,opacity:0,depthWrite:!1}));fl.position.y=-.1;wl.add(fl);var hl=null,_r=null,xn=null,xl=null;function l_(){[hl,_r].forEach(e=>e&&fs.remove(e));let i=rn.shape?.map(([e,n])=>[e*ri,n*ti]);if(hl=new Fe(i&&!xn?new Da(new Cs(i.map(([e,n])=>new pt(e,-n)))).rotateX(-Math.PI/2):new gn(ri,ti).rotateX(-Math.PI/2),new rs({map:xn,color:xn?16777215:16774106,transparent:!0,opacity:xn?.93:.16,roughness:1,depthWrite:!1})),hl.position.y=-.02,hl.receiveShadow=!0,fs.add(hl),_r=new Se,i)i.forEach(([e,n],r)=>{let[o,l]=i[(r+1)%i.length],h=Math.hypot(o-e,l-n);if(h<.05)return;let u=new Se;u.position.set((e+o)/2,0,(n+l)/2),u.rotation.y=-Math.atan2(l-n,o-e),At(h+.09,.42,.09,rt.plaster,0,.2,0,u),At(h+.12,.05,.13,rt.gold,0,.43,0,u),_r.add(u)});else for(let e of[-1,1])At(ri+.12,.09,.07,rt.gold,0,0,e*(ti/2+.03),_r),At(.07,.09,ti+.12,rt.gold,e*(ri/2+.03),0,0,_r);let t=Ff("Front");t.scale.multiplyScalar(1.05),t.position.set(0,.3,ti/2+.6),_r.add(t),fs.add(_r)}function Tl(i,t){if(rn=i||null,!rn)return;let e=Math.max(i.w,i.d)/6.4;if(ri=i.w/e,ti=i.d/e,l_(),t){let n=new is(t);n.colorSpace=oi,n.anisotropy=8,To.map?.dispose(),To.map=n,To.needsUpdate=!0}}var c_=i=>Math.max(i.w,i.d)/6.4*6.75;function El(i){xn?.dispose(),xn=i?new is(i):null,xn&&(xn.colorSpace=oi,xn.anisotropy=8),rn&&l_()}function wu(i,t){let e=i.x*ri,n=i.z*ti,r=((Math.atan2(e,-n)*180/Math.PI+vu-180)%360+360)%360;return{deg:Math.round(r)%360,zone:t!=="entrance"&&Math.abs(i.x)<1/6&&Math.abs(i.z)<1/6?"CENTRE":s_[Math.round(r/45)%8]}}var bb=["garage","water","plant","other"],wb=["entrance","mirror","plant","stairs","water","locker","fireplace","furnace"],Tb=(i,t,e)=>{let n=!1;for(let r=0,o=i.length-1;r<i.length;o=r++){let[l,h]=i[r],[u,d]=i[o];h>e!=d>e&&t<(u-l)*(e-h)/(d-h)+l&&(n=!n)}return n},Eb={kitchen:[4,3.6],bedroom:[4,3.8],pooja:[2,2],toilet:[2.6,2.2],living:[4.8,4.2],study:[3,3],garage:[5.6,5.8],laundry:[2.2,2.2],basement:[4,4],stairs:[1.5,3],other:[3.4,3.4]},Ab=(i,t)=>{let e={...t};if(e.w==null&&i!=="entrance"){let n=Eb[i]||[1.6,1.6];e.w=Math.min(.6,n[0]/rn.w),e.d=Math.min(.6,n[1]/rn.d)}return e};function Cb(i){let t=i.pos,e=bb.includes(i.icon)?.85:.5;if(i.icon==="entrance"&&rn.shape&&!xn){let n=1e9,r=rn.shape.map(([h,u])=>[h*ri,u*ti]),o=t.x*ri,l=t.z*ti;r.forEach(([h,u],d)=>{let[p,m]=r[(d+1)%r.length],g=p-h,_=m-u,S=Pi.clamp(((o-h)*g+(l-u)*_)/(g*g+_*_||1),0,1),b=h+S*g,v=u+S*_,y=Math.hypot(o-b,l-v);if(y<n){n=y;let E=Math.hypot(g,_)||1,I=_/E,w=-g/E;Tb(r,b+I*.05,v+w*.05)&&(I=-I,w=-w),i.ry=Math.atan2(I,w),t.x=b/ri,t.z=v/ti}})}else if(i.icon==="entrance"){i.ry=null;let n=(.5-Math.abs(t.x))*ri,r=(.5-Math.abs(t.z))*ti;t.x=Pi.clamp(t.x,-.5,.5),t.z=Pi.clamp(t.z,-.5,.5),n<r?t.x=Math.sign(t.x||1)*.5:t.z=Math.sign(t.z||1)*.5}else t.x=Pi.clamp(t.x,-e,e),t.z=Pi.clamp(t.z,-e,e)}function Uf(i){let t=i.g,e=i.pos;t.clear();let n=i.icon==="entrance",r=wb.includes(i.icon),o=Math.max(.7,(e.w||1.7/ri)*ri),l=Math.max(.7,(e.d||1.7/ti)*ti),h=new Se;if((vl[i.icon]||vl.other)(h),t.add(h),n?h.scale.setScalar(.8):(!r&&l<o*.75&&i.icon==="bedroom"&&(h.rotation.y=Math.PI/2),h.scale.setScalar(Math.min(1.15,(r?.62:.5)*Math.min(o,l)))),i.floor=null,n||(i.floor=new Fe(new gn(o-.04,l-.04).rotateX(-Math.PI/2),new rs({color:bf[i.icon]||14203020,transparent:!0,opacity:xn?.5:.94,roughness:.9})),i.floor.position.y=.01,i.floor.receiveShadow=!0,t.add(i.floor)),!r)for(let[u,d]of[["x",-1],["x",1],["z",-1],["z",1]]){let p=u==="z"?o:l,m=u==="z"&&d===(e.z>0?-1:1),g=m?[[p*.33,-p*.335],[p*.33,p*.335]]:[[p,0]];for(let[_,S]of g){let b=u==="z"?[_,.5,.06]:[.06,.5,_],v=u==="z"?[S,.25,d*l/2]:[d*o/2,.25,S];At(...b,rt.plaster,...v,t),At(b[0]+.02,.04,b[2]+.02,rt.trim,v[0],.51,v[2],t)}}i.lb=Ff(i.label||""),i.lb.scale.multiplyScalar(.98),i.lb.position.set(0,1.05,n?.5:0),t.add(i.lb),i.status&&h_(i)}var pl=i=>{Cb(i),i.g.position.set(i.pos.x*ri,0,i.pos.z*ti),i.icon==="entrance"&&(i.g.rotation.y=i.ry!=null?i.ry:Math.abs(i.pos.z)===.5?i.pos.z>0?0:Math.PI:i.pos.x>0?Math.PI/2:-Math.PI/2)},h_=i=>{i.floor&&pu[i.status]&&i.status!=="neutral"&&(i.floor.material.emissive.set(pu[i.status]),i.floor.material.emissiveIntensity=.42)},Mr=[];function _u(i,t,e,n){let r={real:!0,icon:i,status:t,label:e,pos:Ab(i,n),g:new Se,t:0};return Uf(r),pl(r),fs.add(r.g),Mr.push(r),r}var Tu=i=>{fs.remove(i.g);let t=Mr.indexOf(i);t>=0&&Mr.splice(t,1)},Gs=null,Wg=new Ga,uu=new z,Pb=new Vi(new z(0,1,0),0),u_=i=>(Wg.setFromCamera(new pt(i.clientX/zs*2-1,1-i.clientY/Bn*2),wo),Wg.ray.intersectPlane(Pb,uu)?(fs.worldToLocal(uu),{x:uu.x/ri,z:uu.z/ti}):null),Xg=(i,t)=>{i.pos.x=t.x,i.pos.z=t.z,pl(i)};function d_(i,t,e,n){let r={it:null,resize(h){let u=r.it;u&&(u.pos.w=Pi.clamp(u.pos.w*h,.1,1),u.pos.d=Pi.clamp(u.pos.d*h,.1,1),Uf(u))},end(h){return Gs===l&&(Gs=null),!h&&r.it&&Tu(r.it),r.it}},o=()=>{let h=wu(r.it.pos,i);xl=h.zone,n(h)},l={down(h){return r.it?Xg(r.it,h):r.it=_u(i,null,t,h),o(),!0},move(h){Xg(r.it,h),o()}};return Gs=l,e&&(r.it=_u(i,null,t,e),o()),r}var ps=new Se;fs.add(ps);for(let i=0;i<4;i++){let t=new Fe(new nn(.13,16,12),new Hi({color:16777215,depthTest:!1,transparent:!0}));t.renderOrder=8,ps.add(t)}ps.visible=!1;var Re=null,du=()=>{ps.visible=!!Re&&Re.icon!=="entrance",ps.visible&&ps.children.forEach((i,t)=>i.position.set((Re.pos.x+(t%2-.5)*Re.pos.w)*ri,.6,(Re.pos.z+((t>>1)-.5)*Re.pos.d)*ti))},Zg=i=>{let t=i.pos;for(let[e,n,r]of[["x","w",ri],["z","d",ti]]){let o=[-.5,.5];Mr.forEach(u=>{u!==i&&u.pos.w&&o.push(u.pos[e]-u.pos[n]/2,u.pos[e]+u.pos[n]/2)});let l=.14/r,h=0;for(let u of o)for(let d of[-1,1]){let p=u-(t[e]+d*t[n]/2);Math.abs(p)<l&&(l=Math.abs(p),h=p)}t[e]+=h}};function f_(i){let t=null,e=null,n=null,r=null,o=l=>{du();let h=wu(Re.pos,Re.icon);xl=h.zone,i(Re,h,l)};return Gs={down(l){t=null;let h=l.x*ri,u=l.z*ti;if(Re&&ps.visible&&!r){let m=ps.children.findIndex(g=>Math.hypot(g.position.x-h,g.position.z-u)<.38);if(m>=0)return t="size",n={x:Re.pos.x-(m%2-.5)*Re.pos.w,z:Re.pos.z-((m>>1)-.5)*Re.pos.d},!0}if(r)return Re=_u(r.icon,null,r.label,l),r=null,t="move",e={x:0,z:0},Re.pos.w&&Zg(Re),pl(Re),o(!0),!0;let d=1e9,p=null;for(let m of Mr){let g=Math.abs(h-m.pos.x*ri),_=Math.abs(u-m.pos.z*ti),S=m.icon==="entrance",b=g<Math.max(.45,(m.pos.w||0)*ri/2)&&_<Math.max(.45,(m.pos.d||0)*ti/2),v=S?-1:g+_;b&&v<d&&(d=v,p=m)}return Re=p,du(),p&&(t="move",e={x:p.pos.x-l.x,z:p.pos.z-l.z},o()),!0},move(l){if(Re){if(t==="move")Re.pos.x=l.x+e.x,Re.pos.z=l.z+e.z,Re.pos.w&&Zg(Re),pl(Re),o();else if(t==="size"){let h=Math.max(.08,Math.abs(l.x-n.x)),u=Math.max(.08,Math.abs(l.z-n.z));Object.assign(Re.pos,{w:h,d:u,x:n.x+Math.sign(l.x-n.x||1)*h/2,z:n.z+Math.sign(l.z-n.z||1)*u/2}),Uf(Re),pl(Re),o()}}}},{arm(l,h){r={icon:l,label:h},Re=null,du()},remove(){Re&&Tu(Re),Re=null,du(),xl=null}}}var p_=()=>{Gs=null,Re=null,ps.visible=!1,xl=null};var Ao=new au(Vs,new Qe(4,4,{type:ai,samples:4}));Ao.addPass(new lu(kn,wo));var m_=new yo(new pt(256,256),.42,.6,.95);Ao.addPass(m_);Ao.addPass(new cu);var zs=1,Bn=1,ml=Math.min(devicePixelRatio,innerWidth<860?1.75:2),Af={x:0,y:0},Os={x:0,y:0},Of=()=>{zs=innerWidth,Bn=innerHeight,wo.aspect=zs/Bn,Vs.setPixelRatio(ml),Ao.setPixelRatio(ml),Vs.setSize(zs,Bn,!1),Ao.setSize(zs,Bn)};addEventListener("resize",Of);Of();function g_(i,t){Af={x:i,y:t}}var Co=1,Li={az:-.62,pol:1.3,w:11,h:8.6,y:2.1,x:0,z:0},Cf={...Li},ds=0,On=0,bi="hero",Fn=null,Fs=0,vr=0,__=.12,Ri=0,Un=0,Pf=null,Bs=i=>(Co=1,Object.assign(Cf,{x:0,z:0,y:.4},i)),Je={hero(){bi="hero",Un=0,Bs({az:-.62,pol:1.3,w:11,h:8.6,y:2.1}),Fn=null},type(){bi="type",Un=0,ds=On=0,Fn=null,Bs({az:-.5,pol:1.2,w:11,h:dl==="condo"?9.6:8.4,y:dl==="condo"?2.9:2})},board(){bi="board",Un=1,ds=On=0,Fn=null,Bs({az:-.5,pol:.78,w:10.6,h:8.6,y:.1})},zone(i){bi="zone",Un=1,ds=On=0,Fn=null;let t=Qg[xu(i)];if(!t)return Je.board();let e=Rf(),n=[t[0]*Math.cos(e)+t[1]*Math.sin(e),-t[0]*Math.sin(e)+t[1]*Math.cos(e)];Bs({az:-.5+n[0]*.3,pol:.82,w:5.4,h:5,x:n[0]*1.9,z:n[1]*1.9,y:.6})},compass(){bi="compass",Un=1,ds=On=0,Bs({az:0,pol:.03,w:16.4,h:16.4,y:0})},place(i){bi=i?"board":"place",Un=1,ds=On=0,Fn=null,Bs(i?{az:-.5,pol:.82,w:9.6,h:7.6,y:.1}:{az:0,pol:.02,w:13.7,h:13.7,y:0})},focus(i){bi="zone",Un=1,ds=On=0,Fn=null;let t=Rf(),e=i.pos.x*ri*.8,n=i.pos.z*ti*.8;Bs({az:-.5,pol:.8,w:5.6,h:5.2,x:e*Math.cos(t)+n*Math.sin(t),z:-e*Math.sin(t)+n*Math.cos(t),y:.4})},report(){bi="report",Un=1,ds=On=0,Fn=null,Bs({az:-.75,pol:.9,w:11,h:8.8,y:.2})}},v_=i=>Fn=i,x_=i=>__=i,y_=null,ms=i=>{y_=i,Pf=i&&xu(i)},Rf=()=>(180-vu)*Math.PI/180,qg={bad:3,okay:2,good:1,neutral:0},Eu=i=>{let t=i.items.map(e=>e.status).filter(Boolean).sort((e,n)=>qg[n]-qg[e])[0];i.want=t?1:0,t&&(i.b.uniforms.c.value.set(pu[t]),i.m.userData.c=new ne(pu[t]))},Ff=i=>{let t=document.createElement("canvas"),e=t.getContext("2d"),n="600 44px Hind,sans-serif";e.font=n;let r=Math.ceil(e.measureText(i).width)+56;t.width=r,t.height=76,e.font=n,e.fillStyle="#fbf7ef",e.beginPath(),e.roundRect(2,2,r-4,72,36),e.fill(),e.fillStyle="#142630",e.textBaseline="middle",e.fillText(i,28,41);let o=new is(t);o.colorSpace=oi;let l=new ga(new ro({map:o,depthTest:!1,transparent:!0,color:14211288}));return l.renderOrder=9,l.scale.set(r/76*.42,.42,1),l};function Au(i,t,e,n,r){if(rn&&r)return _u(i,e,n,r);let o=yl[xu(t)];if(o&&bf[i]&&o.m.color.set(bf[i]),o&&n&&o.items.filter(d=>d.tag).length<3){var l=Ff(n);o.g.add(l),l.position.y=1.95+o.items.filter(d=>d.tag).length*.46}if(!o)return null;let h=new Se;(vl[i]||vl.other)(h),h.userData.t=0,h.scale.setScalar(.001),o.g.add(h);let u={g:h,status:e,z:o,tag:l};return o.items.push(u),o.items.forEach((d,p)=>{let m=o.items.length;d.s=m===1?1.05:m===2?.66:.52,d.px=m===1?0:p%2?.48:-.48,d.pz=m<3?0:p%4<2?-.48:.48}),Eu(o),u}var M_=(i,t)=>{i&&(i.status=t,i.real?h_(i):Eu(i.z))},Bf=(i,t)=>{let e=yl[xu(i)];e&&(e.items.push({status:t,z:e}),Eu(e))},S_=i=>{i?.real?Tu(i):i&&(i.z.items=i.z.items.filter(t=>t!==i),i.g&&i.z.g.remove(i.g),i.tag&&i.z.g.remove(i.tag),Eu(i.z))},Al=()=>([...Mr].forEach(Tu),Object.values(yl).forEach(i=>{i.items.forEach(t=>{t.g&&i.g.remove(t.g),t.tag&&i.g.remove(t.tag)}),i.items=[],i.want=0})),yr=null,ks=new Map,gl=!1,_l=0;Eo.addEventListener("pointerdown",i=>{if(ks.set(i.pointerId,i),Eo.setPointerCapture(i.pointerId),ks.size===2){let[e,n]=[...ks.values()];_l=Math.hypot(e.clientX-n.clientX,e.clientY-n.clientY),gl=!1,yr=null;return}let t=Gs&&u_(i);gl=!!(t&&bi==="place"&&Gs.down(t)),yr=gl?null:[i.clientX,i.clientY]});Eo.addEventListener("wheel",i=>{Co=Pi.clamp(Co*(1+i.deltaY*.001),.4,1.3)},{passive:!0});Eo.addEventListener("pointermove",i=>{if(ks.has(i.pointerId)&&ks.set(i.pointerId,i),ks.size===2){let[t,e]=[...ks.values()],n=Math.hypot(t.clientX-e.clientX,t.clientY-e.clientY);_l&&(Co=Pi.clamp(Co*_l/n,.4,1.3)),_l=n;return}if(gl){let t=u_(i);t&&Gs.move(t);return}!yr||bi==="compass"||bi==="place"||(ds-=(i.clientX-yr[0])*.007,On=Pi.clamp(On-(i.clientY-yr[1])*.004,-.6,.4),yr=[i.clientX,i.clientY])});for(let i of["pointerup","pointercancel"])Eo.addEventListener(i,t=>{ks.delete(t.pointerId),_l=0,gl=!1,yr=null});var Mf=new cr,So=new Ie,Yg=new en,Rb=new mn,Jg=new z,$g=new z(1,1,1),Lb=new ne(0),Sf=new ne,ul=0,Ib=0,Kg=!1,jg=i=>1+2.4*Math.pow(i-1,3)+1.4*Math.pow(i-1,2);Vs.setAnimationLoop(i=>{Mf.update(i);let t=Mf.getDelta(),e=Math.min(t,.05),n=Mf.getElapsed(),r=us?1:1-Math.exp(-e*3.2);bo.time.value=us?0:n,vr+=(__-vr)*r*.5,bo.dawn.value=vr;let o=-.03+vr*.42;bo.sun.value.set(.95,o,-.5).normalize(),zn.position.copy(bo.sun.value).multiplyScalar(16),zn.position.y=Math.max(zn.position.y,5)+3,zn.intensity=.7+vr*3,i_.intensity=.65+vr*.8,Lf.intensity=(Kg?.25:1)*(1-vr*.7)*14*(.94+.06*Math.sin(n*9)),Ri+=(Un-Ri)*r*.9;{let b=Rf()-Hs.rotation.y;b=Math.atan2(Math.sin(b),Math.cos(b)),Hs.rotation.y+=b*r}for(let[b,v]of Object.entries(Sl))v!==wf&&(v.walls.visible=v.roof.visible=!1);let{roof:l,walls:h}=wf;on.scale.y=1-Ri*.45,l.position.y=Ri*9,l.rotation.y=Ri*1.3,l.scale.setScalar(Math.max(.001,1-Ri*Ri)),l.visible=Ri<.9,h.scale.y=Math.max(.001,1-Ri),h.visible=Ri<.9,Mo+=((rn&&Un?1:0)-Mo)*r;let u=!!rn&&Mo>.35;wl.visible=fs.visible=u,To.opacity=Pi.clamp((Mo-.35)/.5,0,1),gb.visible=_b.visible=on.visible=!u,fu.scale.setScalar(1-.2*Mo),fu.position.y=-.5+.42*Mo,Kg=u;{let b=Pf&&rn?y_:xl,v=b&&b!=="CENTRE";fl.material.opacity+=((v?.34:0)-fl.material.opacity)*r*2,v&&(fl.rotation.y=-mu[b]*Math.PI/180)}for(let b of Mr)b.t=us?1:Math.min(1,b.t+e*1.5),b.g.scale.setScalar(Math.max(.001,jg(b.t))),b.g.position.y=(1-b.t)*(1-b.t)*4,b.lb.material.opacity=Ri;for(let[b,v]of Object.entries(yl)){v.g.visible=!u,v.glow+=(v.want-v.glow)*r;let y=v.items.some(I=>I.g);v.build+=((y?1:0)-v.build)*(us?1:Math.min(1,e*3)),v.rw.visible=v.build>.02,v.rw.scale.y=Math.max(.01,v.build),v.top.material.opacity=1-v.build,v.top.visible=v.build<.98;let E=Pf===b;v.lift+=((E?.28:0)-v.lift)*(us?1:Math.min(1,e*10)),v.g.position.y=.1+v.lift+Ri*.02,v.b.uniforms.a.value=(v.glow*(.26+.05*Math.sin(n*2+v.g.position.x))+(E?.25:0))*Ri,E&&!v.want&&v.b.uniforms.c.value.set(16762204),Sf.copy(v.m.userData.c||Lb).multiplyScalar(v.glow*.55),E&&Sf.addScalar(.12),v.m.emissive.copy(Sf);for(let I of v.items)if(I.g){let w=I.g.userData;w.t=us?1:Math.min(1,w.t+e*1.15),I.g.scale.setScalar(Math.max(.001,jg(w.t)*I.s)),I.g.position.set(I.px,.08+(1-w.t)*(1-w.t)*5,I.pz),I.g.rotation.y=(1-w.t)*3-.35,w.spin&&(w.spin.rotation.y=n),I.tag&&(I.tag.material.opacity=Ri*Pi.clamp(w.t*3-2,0,1))}}if(bi==="compass"&&Fn!=null){let b=(Fn*Math.PI/180-Fs)%(2*Math.PI);b>Math.PI&&(b-=2*Math.PI),b<-Math.PI&&(b+=2*Math.PI),Fs+=b*(us?1:Math.min(1,e*9))}else bi!=="compass"&&(Fs=Math.atan2(Math.sin(Fs),Math.cos(Fs)),Fs+=-Fs*r);Sr.rotation.y=Fs,fu.material.opacity=.45+.55*Ri;for(let b of["pol","w","h","x","y","z"])Li[b]+=(Cf[b]-Li[b])*r;{let b=Cf.az-Li.az;Li.az+=b*r}let d=us||bi==="compass"||bi==="place"?0:Math.sin(n*.16)*(bi==="hero"?.28:.12),p=Li.az+ds+d,m=Pi.clamp(Li.pol+On,.02,1.45);Os.x+=(Af.x-Os.x)*r,Os.y+=(Af.y-Os.y)*r;let g=zs-Os.x,_=Bn-Os.y,S=Co*Math.max(Li.w/(.689*g/Bn),Li.h/(.689*_/Bn));wo.position.set(Li.x+Math.sin(p)*Math.sin(m)*S,Li.y+Math.cos(m)*S,Li.z+Math.cos(p)*Math.sin(m)*S),wo.lookAt(Li.x,Li.y,Li.z),wo.setViewOffset(zs,Bn,Os.x/2,Os.y/2,zs,Bn),Mb.forEach(([b,v,y])=>{let E=-.52+Math.sin(n*1.1+y)*.03,I=Math.sin(n*.1+y)*.6;So.makeTranslation(b+I,E,v),Ef.setMatrixAt(y,So),So.compose(Jg.set(b+I,E+.13+0,v),Yg.identity(),$g),Tf.setMatrixAt(y,So)}),Tf.instanceMatrix.needsUpdate=Ef.instanceMatrix.needsUpdate=!0,Sb.forEach((b,v)=>{b[1]-=e*.35,b[1]<-.5&&(b[1]=8.5),So.compose(Jg.set(b[0]+Math.sin(n*.5+b[3])*.7,b[1],b[2]+Math.cos(n*.4+b[3])*.5),Yg.setFromEuler(Rb.set(n+b[3],n*.7+b[3],b[3])),$g),gu.setMatrixAt(v,So)}),gu.instanceMatrix.needsUpdate=!0,++Ib>60&&document.visibilityState==="visible"&&t<.5&&(ul+=t>.026?1:-1,ul=Math.max(ul,0),ul>50&&(ul=0,ml>1.1?(ml=Math.max(1,ml-.35),Of()):m_.enabled=!1)),Ao.render(e)});var Po=$0(w_(),1);async function T_(i,t){let e=await fetch("https://photon.komoot.io/api/?limit=6&lang=en&q="+encodeURIComponent(i),{signal:t});if(!e.ok)throw Error("search");let n=new Set;return(await e.json()).features.map(r=>{let o=r.properties,l=[o.housenumber,o.street].filter(Boolean).join(" ")||o.name||"",h=[o.city||o.town||o.village||o.county,o.state,o.postcode,o.country].filter(Boolean).join(", ");return{line:l,rest:h,lat:r.geometry.coordinates[1],lon:r.geometry.coordinates[0]}}).filter(r=>{let o=r.line+r.rest;return!r.line||n.has(o)?!1:(n.add(o),!0)})}function E_(i,t,e,n=19){let r=Po.default.map(i,{zoomControl:!1,attributionControl:!0,minZoom:14,maxZoom:21,zoomSnap:.25,scrollWheelZoom:"center",touchZoom:"center",doubleClickZoom:"center"}).setView([t,e],19.5);return r.attributionControl.setPrefix(!1),Po.default.control.zoom({position:"topright"}).addTo(r),Po.default.tileLayer("https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}?blankTile=false",{maxNativeZoom:n,maxZoom:21,attribution:"Imagery: Esri, Maxar, Earthstar Geographics"}).addTo(r),new ResizeObserver(()=>r.invalidateSize()).observe(i),r}var A_=(i,t,e)=>`https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/${i}/${e}/${t}?blankTile=false`,C_=(i,t,e)=>{let n=2**e,r=i*Math.PI/180;return[(t+180)/360*n,(1-Math.log(Math.tan(r)+1/Math.cos(r))/Math.PI)/2*n]},Pu=(i,t)=>156543.03392*Math.cos(i*Math.PI/180)/2**t;async function zf(i,t){for(let e of[21,20,19,18])try{let[n,r]=C_(i,t,e);if((await fetch(A_(e,Math.floor(n),Math.floor(r)))).ok)return e}catch{}return 17}async function P_(i,t,e){let r=document.createElement("canvas");r.width=r.height=1024;let o=r.getContext("2d");o.fillStyle="#39483a",o.fillRect(0,0,1024,1024),o.imageSmoothingQuality="high";let l=await zf(i,t),h=0;for(let u of[Math.min(l,18),l]){let[d,p]=C_(i,t,u),m=e/Pu(i,u)/256,g=1024/(2*m),_=[];for(let S=Math.floor(d-m);S<=Math.floor(d+m);S++)for(let b=Math.floor(p-m);b<=Math.floor(p+m);b++)_.push(fetch(A_(u,S,b)).then(async v=>{if(!v.ok)return;let y=await createImageBitmap(await v.blob());o.drawImage(y,(S-d+m)*g,(b-p+m)*g,g+1,g+1),h++}).catch(()=>{}));await Promise.all(_)}if(!h)throw Error("imagery");return r}var R_=(i,t)=>{let e=111320*Math.cos(i*Math.PI/180);return{to:(n,r)=>[(r-t)*e,(n-i)*110574],back:(n,r)=>[i+r/110574,t+n/e]}},Db=(i,t=0,e=0)=>{let n=!1;for(let r=0,o=i.length-1;r<i.length;o=r++){let[l,h]=i[r],[u,d]=i[o];h>e!=d>e&&t<(u-l)*(e-h)/(d-h)+l&&(n=!n)}return n},L_=([i,t],[e,n])=>{let r=e-i,o=n-t,l=Math.max(0,Math.min(1,-(i*r+t*o)/(r*r+o*o||1)));return[i+l*r,t+l*o]},Ub=i=>Db(i)?0:Math.min(...i.map((t,e)=>Math.hypot(...L_(t,i[(e+1)%i.length]))));async function I_(i,t,e=""){let n=R_(i,t),r=fetch("https://overpass-api.de/api/interpreter",{method:"POST",signal:AbortSignal.timeout(12e3),body:new URLSearchParams({data:`[out:json][timeout:10];(way(around:40,${i},${t})[building];way(around:90,${i},${t})[highway~"^(residential|tertiary|secondary|primary|unclassified|living_street|service)$"];);out tags geom;`})}).then(w=>w.json()).then(w=>w.elements).catch(()=>[]),o=fetch("https://services.arcgis.com/P3ePLMYs2RVChkJx/arcgis/rest/services/MSBFP2/FeatureServer/0/query?"+new URLSearchParams({geometry:`${t},${i}`,geometryType:"esriGeometryPoint",inSR:4326,outSR:4326,distance:40,units:"esriSRUnit_Meter",spatialRel:"esriSpatialRelIntersects",returnGeometry:!0,outFields:"",f:"geojson"}),{signal:AbortSignal.timeout(12e3)}).then(w=>w.json()).then(w=>w.features||[]).catch(()=>[]),[l,h]=await Promise.all([r,o]),d=[...l.filter(w=>w.tags?.building&&w.geometry).map(w=>w.geometry.map(N=>n.to(N.lat,N.lon))),...h.map(w=>(w.geometry.type==="MultiPolygon"?w.geometry.coordinates[0]:w.geometry.coordinates)[0].map(([N,R])=>n.to(R,N)))].map(w=>w.slice(0,-1)).filter(w=>w.length>2).map(w=>({P:w,d:Ub(w)})).filter(w=>w.d<30).sort((w,N)=>w.d-N.d)[0]?.P;if(!d)return null;let p=null;d.forEach((w,N)=>{let R=d[(N+1)%d.length],M=Math.atan2(R[1]-w[1],R[0]-w[0]),C=Math.cos(M),F=Math.sin(M),U=d.map(([K,J])=>K*C+J*F),H=d.map(([K,J])=>-K*F+J*C),X=Math.min(...U),V=Math.max(...U),Z=Math.min(...H),et=Math.max(...H),Y=(V-X)*(et-Z);if(!p||Y<p.A-1e-6){let K=(X+V)/2,J=(Z+et)/2;p={A:Y,t:M,w:V-X,h:et-Z,cx:K*C-J*F,cy:K*F+J*C}}});let m=l.filter(w=>w.tags?.highway&&w.geometry).map(w=>{let N=w.geometry.map(M=>{let[C,F]=n.to(M.lat,M.lon);return[C-p.cx,F-p.cy]}),R=N.slice(1).map((M,C)=>L_(N[C],M)).sort((M,C)=>Math.hypot(...M)-Math.hypot(...C))[0];return R&&{n:R,d:Math.hypot(...R)+(w.tags.highway==="service"?60:0)-(e&&w.tags.name&&e.toLowerCase().includes(w.tags.name.toLowerCase())?80:0)}}).filter(Boolean).sort((w,N)=>w.d-N.d),g=90-p.t*180/Math.PI,_=m[0]?Math.atan2(...m[0].n)*180/Math.PI:180,S=(w,N)=>Math.abs(((w-N)%360+540)%360-180),b=[0,1,2,3].sort((w,N)=>S(g+w*90,_)-S(g+N*90,_))[0],v=((g+b*90)%360+360)%360,y=b%2===0,[E,I]=n.back(p.cx,p.cy);return{lat:E,lon:I,front:v,road:!!m[0],w:y?p.h:p.w,d:y?p.w:p.h,poly:d.map(w=>n.back(...w))}}function N_(i,t){let e=R_(t.lat,t.lon),n=(t.front-180)*Math.PI/180;return i.map(([r,o])=>{let[l,h]=e.to(r,o),u=-h;return[+((l*Math.cos(n)+u*Math.sin(n))/t.w).toFixed(3),+((-l*Math.sin(n)+u*Math.cos(n))/t.d).toFixed(3)]})}var br={step:5,w:72,d:[128.4,122.2,116.2,110.6,105.2,100,95.1,90.3,85.7,81.2,76.9,72.7,68.5,64.5,60.5,56.5,52.6,48.7,44.9,41.1,37.3,33.5,29.7,26,22.3,18.5,14.8,11.1,7.3,3.6,-.2,-4.1,-7.9,-11.8,-15.8,-19.8,-23.9,-28.1,-32.3,-36.5,-40.9,-45.3,-49.7,-54.2,-58.8,-63.4,-68.1,-72.9,-77.7,-82.6,-87.6,-92.7,-97.9,-103.2,-108.6,-114.3,-120.1,-126.1,-132.3,-138.7,-145.4,-152.2,-159.4,-166.6,-174.1,178.4,170.8,163.3,155.9,148.6,141.6,134.8,109.6,103.6,98.2,93.2,88.6,84.3,80.2,76.4,72.7,69.2,65.8,62.4,59.1,55.8,52.5,49.2,45.8,42.5,39.2,35.8,32.5,29.1,25.8,22.5,19.1,15.8,12.6,9.3,6,2.7,-.6,-4,-7.4,-10.9,-14.5,-18.2,-22,-25.9,-29.9,-33.9,-38.1,-42.3,-46.6,-50.9,-55.3,-59.7,-64.1,-68.6,-73.1,-77.7,-82.3,-87,-91.9,-96.8,-102,-107.4,-113,-119,-125.5,-132.5,-140.1,-148.4,-157.4,-167.2,-177.5,171.8,161.1,150.7,140.9,131.9,123.7,116.3,85.9,81.6,77.9,74.5,71.3,68.5,65.8,63.2,60.7,58.3,55.9,53.5,51,48.5,45.9,43.2,40.4,37.5,34.5,31.5,28.4,25.3,22.1,19,16,13,10,7.1,4.2,1.3,-1.6,-4.5,-7.5,-10.7,-13.9,-17.3,-20.9,-24.6,-28.4,-32.4,-36.4,-40.6,-44.7,-48.9,-53.1,-57.2,-61.4,-65.5,-69.6,-73.7,-77.8,-81.9,-86,-90.2,-94.6,-99.2,-104,-109.3,-115.2,-122,-130.1,-140,-152.5,-168.1,173.5,154.3,137.1,123.1,112.1,103.5,96.5,90.8,64.2,62.2,60.2,58.4,56.7,55.1,53.5,52,50.6,49.1,47.6,46.1,44.4,42.6,40.6,38.5,36.1,33.6,30.9,28,25,21.9,18.9,15.8,12.8,9.9,7.1,4.4,1.8,-.7,-3.1,-5.6,-8.2,-11,-13.9,-17,-20.4,-23.9,-27.7,-31.6,-35.6,-39.6,-43.7,-47.8,-51.7,-55.6,-59.4,-63.1,-66.7,-70.1,-73.5,-76.7,-79.9,-82.9,-86,-89,-92.1,-95.2,-98.6,-102.4,-107,-113.7,-126.7,-172,112.6,91.6,83.3,78.2,74.5,71.5,68.8,66.4,48.9,48.2,47.4,46.5,45.6,44.8,43.9,43.1,42.4,41.6,40.8,39.9,39,37.8,36.4,34.7,32.7,30.5,28,25.2,22.2,19.1,15.8,12.6,9.5,6.5,3.8,1.2,-1.1,-3.3,-5.3,-7.4,-9.5,-11.8,-14.4,-17.2,-20.3,-23.7,-27.4,-31.3,-35.2,-39.2,-43.2,-47.1,-50.8,-54.4,-57.8,-61,-63.9,-66.6,-69,-71.1,-73,-74.6,-75.8,-76.6,-76.7,-76.1,-74.1,-69.8,-61.5,-45.2,-17.3,12.2,30.6,40.3,45.3,48,49.3,49.8,49.8,49.5,38.8,38.7,38.5,38.1,37.6,37.1,36.7,36.2,35.9,35.5,35.2,34.8,34.3,33.6,32.7,31.5,29.9,27.9,25.5,22.8,19.7,16.4,12.9,9.4,6.1,2.9,0,-2.5,-4.7,-6.6,-8.2,-9.8,-11.4,-13.2,-15.3,-17.7,-20.5,-23.8,-27.3,-31.1,-35,-39,-42.8,-46.5,-50,-53.2,-56,-58.6,-60.8,-62.6,-64,-64.9,-65.3,-65.2,-64.3,-62.5,-59.4,-54.8,-48.1,-38.9,-27.1,-13.8,-.6,10.6,19.4,25.8,30.4,33.7,35.9,37.3,38.2,38.7,31.9,32.1,32.1,31.9,31.7,31.4,31.1,30.8,30.6,30.4,30.3,30.2,30,29.7,29.2,28.4,27.1,25.4,23.2,20.4,17.3,13.7,9.9,6.1,2.4,-1.1,-4.1,-6.7,-8.8,-10.4,-11.7,-12.8,-13.9,-15.1,-16.6,-18.5,-20.9,-23.9,-27.2,-30.9,-34.7,-38.5,-42.2,-45.6,-48.7,-51.5,-53.8,-55.6,-57,-57.9,-58.1,-57.8,-56.8,-54.9,-52.1,-48.3,-43.2,-36.8,-29.4,-21.1,-12.7,-4.5,3,9.5,15,19.4,23,25.9,28,29.6,30.8,31.5,26.9,27.2,27.3,27.3,27.1,27,26.7,26.5,26.3,26.2,26.2,26.1,26.1,26,25.8,25.2,24.3,22.8,20.7,18,14.7,10.9,6.8,2.6,-1.5,-5.2,-8.4,-11,-13,-14.5,-15.5,-16.3,-16.9,-17.5,-18.3,-19.6,-21.4,-23.9,-26.9,-30.3,-33.9,-37.5,-40.9,-44,-46.7,-48.9,-50.6,-51.7,-52.3,-52.2,-51.4,-49.9,-47.6,-44.4,-40.4,-35.6,-30.1,-24,-17.8,-11.7,-6,-.7,4.1,8.4,12.3,15.6,18.5,20.9,22.8,24.4,25.5,26.3,23,23.3,23.5,23.5,23.5,23.4,23.2,23,22.8,22.7,22.6,22.6,22.6,22.5,22.4,22,21.3,20,18,15.3,12,8,3.6,-.9,-5.2,-9.2,-12.4,-15,-16.9,-18.3,-19.1,-19.6,-19.9,-20.1,-20.3,-20.8,-21.8,-23.5,-25.9,-28.9,-32.1,-35.4,-38.4,-41.1,-43.3,-45,-46.1,-46.5,-46.3,-45.3,-43.7,-41.3,-38.3,-34.5,-30.1,-25.3,-20.3,-15.4,-10.7,-6.4,-2.5,1.1,4.4,7.5,10.3,12.9,15.3,17.3,19.1,20.5,21.6,22.4,19.8,20.2,20.4,20.5,20.5,20.4,20.3,20.1,19.9,19.7,19.5,19.4,19.4,19.3,19.2,18.9,18.3,17.1,15.2,12.6,9.1,5,.4,-4.3,-8.7,-12.6,-15.8,-18.3,-20.1,-21.2,-22,-22.3,-22.4,-22.3,-22,-21.7,-21.7,-22.4,-23.9,-26,-28.7,-31.4,-34.1,-36.4,-38.2,-39.4,-40,-40,-39.2,-37.7,-35.6,-32.8,-29.5,-25.7,-21.6,-17.4,-13.3,-9.5,-6.1,-3.2,-.5,1.9,4.2,6.5,8.8,10.9,12.9,14.6,16.2,17.5,18.5,19.3,17.3,17.6,17.8,17.9,17.9,17.9,17.8,17.7,17.4,17.2,17,16.8,16.6,16.5,16.4,16.1,15.5,14.4,12.5,9.8,6.3,2.1,-2.6,-7.3,-11.7,-15.4,-18.4,-20.7,-22.2,-23.2,-23.8,-24,-23.9,-23.5,-22.6,-21.5,-20.5,-20,-20.3,-21.4,-23.2,-25.4,-27.6,-29.6,-31.2,-32.3,-32.7,-32.5,-31.5,-29.9,-27.7,-25.1,-22,-18.6,-15.1,-11.6,-8.3,-5.5,-3.1,-1.2,.6,2.2,3.9,5.7,7.5,9.3,11,12.6,14,15.2,16.1,16.8,15.2,15.5,15.6,15.7,15.7,15.7,15.7,15.6,15.4,15.1,14.8,14.6,14.3,14.1,14,13.7,13,11.9,10,7.3,3.7,-.6,-5.2,-9.7,-13.9,-17.5,-20.2,-22.2,-23.4,-24.1,-24.5,-24.4,-24,-23.1,-21.7,-19.9,-18,-16.4,-15.5,-15.5,-16.3,-17.9,-19.7,-21.6,-23.3,-24.5,-25,-24.9,-24.1,-22.7,-20.8,-18.6,-16,-13.2,-10.3,-7.4,-4.9,-2.8,-1.2,0,1.1,2.2,3.4,4.9,6.4,7.9,9.5,10.9,12.2,13.3,14.2,14.8,13.5,13.7,13.8,13.8,13.9,13.9,13.8,13.8,13.6,13.3,13,12.7,12.4,12.2,12,11.6,11,9.8,7.8,5,1.4,-2.8,-7.3,-11.6,-15.6,-18.8,-21.2,-22.8,-23.8,-24.1,-24,-23.5,-22.6,-21.2,-19.3,-17,-14.6,-12.3,-10.7,-9.8,-9.9,-10.7,-12.2,-13.9,-15.7,-17.1,-17.9,-18.1,-17.7,-16.7,-15.3,-13.5,-11.5,-9.2,-6.9,-4.6,-2.6,-1.1,0,.7,1.3,2,2.9,4.1,5.4,6.9,8.3,9.6,10.8,11.8,12.6,13.2,12.2,12.3,12.3,12.3,12.3,12.3,12.3,12.2,12.1,11.8,11.5,11.2,10.9,10.7,10.4,10,9.3,8,6,3.2,-.4,-4.5,-8.8,-12.9,-16.5,-19.4,-21.5,-22.8,-23.3,-23.2,-22.6,-21.6,-20.1,-18.2,-16,-13.6,-11,-8.7,-6.8,-5.5,-5,-5.3,-6.3,-7.8,-9.5,-11,-12.1,-12.6,-12.5,-12,-11,-9.8,-8.2,-6.5,-4.6,-2.7,-1.2,-.1,.6,.9,1.2,1.6,2.3,3.3,4.6,5.9,7.3,8.6,9.7,10.7,11.5,12,11.2,11.3,11.2,11.1,11,11,11,10.9,10.8,10.6,10.3,10,9.7,9.5,9.2,8.7,8,6.6,4.5,1.6,-1.9,-5.9,-9.9,-13.7,-17,-19.6,-21.3,-22.2,-22.3,-21.7,-20.6,-19,-17.1,-15,-12.7,-10.3,-8,-5.9,-4.1,-2.7,-1.8,-1.7,-2.3,-3.5,-5.1,-6.5,-7.7,-8.4,-8.6,-8.4,-7.8,-7,-5.9,-4.6,-3.1,-1.6,-.4,.4,.8,.9,.9,1.1,1.6,2.6,3.8,5.1,6.4,7.7,8.8,9.8,10.6,11,10.5,10.5,10.3,10.2,10.1,10,10,10,9.9,9.7,9.4,9.1,8.9,8.6,8.3,7.8,6.9,5.4,3.2,.3,-3.1,-6.9,-10.7,-14.2,-17.1,-19.3,-20.7,-21.2,-20.9,-19.8,-18.3,-16.3,-14.2,-11.9,-9.7,-7.6,-5.6,-3.8,-2.2,-.8,.1,.5,.2,-.7,-2,-3.4,-4.6,-5.4,-5.7,-5.8,-5.5,-5,-4.3,-3.3,-2.1,-1,0,.5,.7,.6,.4,.5,.9,1.8,3,4.3,5.6,6.9,8.1,9.1,9.9,10.3,10,9.9,9.7,9.5,9.4,9.3,9.3,9.3,9.2,9.1,8.9,8.6,8.3,8,7.6,7,6,4.4,2.2,-.7,-4.1,-7.7,-11.2,-14.3,-16.9,-18.8,-19.8,-19.9,-19.3,-17.9,-16.1,-13.9,-11.6,-9.4,-7.3,-5.4,-3.8,-2.3,-.9,.3,1.3,1.8,1.7,1,-.1,-1.3,-2.4,-3.2,-3.6,-3.8,-3.8,-3.5,-3.1,-2.4,-1.6,-.7,0,.4,.3,.1,-.2,-.3,.1,.9,2.1,3.4,4.8,6.1,7.3,8.4,9.3,9.8,9.6,9.6,9.4,9.2,9,8.9,9,9,9,8.9,8.7,8.4,8.1,7.7,7.2,6.5,5.3,3.6,1.2,-1.6,-4.9,-8.3,-11.5,-14.3,-16.6,-18.1,-18.8,-18.6,-17.6,-16.1,-14.1,-11.8,-9.6,-7.4,-5.4,-3.8,-2.4,-1.1,0,1.1,2,2.5,2.6,2.1,1.2,.2,-.8,-1.6,-2.1,-2.4,-2.5,-2.4,-2.2,-1.8,-1.2,-.6,-.2,0,-.2,-.6,-1,-1.1,-.8,0,1.1,2.4,3.8,5.2,6.5,7.7,8.7,9.3,9.2,9.2,9.1,9,8.9,8.8,8.9,9,9.1,9,8.8,8.5,8.1,7.7,7.1,6.1,4.8,2.9,.4,-2.5,-5.6,-8.8,-11.7,-14.3,-16.2,-17.3,-17.7,-17.2,-16.1,-14.4,-12.4,-10.2,-7.9,-5.9,-4,-2.5,-1.3,-.2,.7,1.7,2.5,3.1,3.2,2.8,2.1,1.2,.3,-.4,-.9,-1.2,-1.4,-1.5,-1.5,-1.3,-1,-.6,-.4,-.5,-.8,-1.3,-1.8,-2,-1.8,-1.1,-.1,1.3,2.7,4.1,5.6,6.9,8,8.7,8.6,8.9,9,8.9,8.9,9,9.2,9.3,9.5,9.4,9.3,8.9,8.5,7.9,7.1,6,4.4,2.3,-.3,-3.2,-6.3,-9.3,-12,-14.2,-15.7,-16.5,-16.6,-15.9,-14.6,-12.9,-11,-8.8,-6.7,-4.7,-3,-1.6,-.4,.5,1.3,2.2,2.9,3.4,3.6,3.4,2.8,2,1.2,.5,0,-.3,-.5,-.7,-.8,-.8,-.8,-.7,-.7,-1,-1.5,-2.1,-2.7,-3.1,-3,-2.4,-1.4,-.1,1.3,2.9,4.4,5.8,7.1,8,8,8.5,8.8,8.9,9.1,9.3,9.6,9.9,10.1,10.1,10,9.7,9.1,8.4,7.4,6,4.2,1.9,-.8,-3.8,-6.9,-9.7,-12.2,-14.1,-15.3,-15.8,-15.6,-14.7,-13.4,-11.7,-9.8,-7.8,-5.8,-3.9,-2.2,-.9,.2,1.1,1.9,2.6,3.3,3.8,4,3.8,3.3,2.6,1.9,1.4,.9,.6,.3,0,-.2,-.4,-.5,-.7,-1,-1.5,-2.2,-3,-3.8,-4.2,-4.2,-3.7,-2.8,-1.6,-.2,1.4,3,4.6,6,7.1,7.1,7.9,8.5,8.9,9.3,9.8,10.2,10.6,10.9,11,10.9,10.6,10,9.1,7.9,6.3,4.2,1.6,-1.3,-4.4,-7.4,-10.2,-12.5,-14.1,-15,-15.2,-14.8,-13.8,-12.5,-10.8,-9,-7.1,-5.1,-3.3,-1.7,-.3,.8,1.6,2.4,3,3.6,4.1,4.3,4.2,3.9,3.3,2.7,2.2,1.8,1.5,1.2,.8,.5,.1,-.2,-.7,-1.3,-2,-3,-4,-4.8,-5.4,-5.6,-5.2,-4.4,-3.3,-1.8,-.3,1.4,3.1,4.7,6,6.1,7.2,8.1,8.9,9.6,10.3,10.9,11.4,11.8,12,11.9,11.5,10.9,9.9,8.5,6.6,4.3,1.5,-1.7,-4.9,-8,-10.7,-12.8,-14.2,-14.9,-14.9,-14.3,-13.2,-11.8,-10.2,-8.5,-6.6,-4.7,-2.9,-1.3,.1,1.2,2.1,2.8,3.4,4,4.5,4.7,4.8,4.5,4.1,3.7,3.3,2.9,2.6,2.2,1.8,1.3,.8,.1,-.6,-1.5,-2.6,-3.8,-5,-6,-6.7,-7,-6.7,-6,-5,-3.6,-2,-.3,1.5,3.2,4.8,5,6.4,7.7,8.8,9.8,10.7,11.6,12.3,12.8,13,13,12.6,11.8,10.7,9.1,7,4.4,1.4,-2,-5.4,-8.5,-11.2,-13.2,-14.5,-15,-14.9,-14.2,-13,-11.6,-10,-8.2,-6.4,-4.6,-2.8,-1.1,.3,1.5,2.4,3.2,3.9,4.5,4.9,5.3,5.4,5.4,5.1,4.9,4.6,4.2,3.9,3.5,3,2.3,1.5,.6,-.5,-1.8,-3.1,-4.6,-6,-7.2,-8.1,-8.5,-8.3,-7.7,-6.6,-5.3,-3.7,-1.9,-.1,1.7,3.4,3.9,5.6,7.2,8.6,10,11.2,12.2,13.1,13.7,14,14,13.6,12.8,11.6,9.8,7.5,4.6,1.3,-2.3,-5.9,-9.2,-11.9,-13.9,-15.1,-15.5,-15.2,-14.5,-13.3,-11.8,-10.2,-8.4,-6.5,-4.7,-2.9,-1.2,.3,1.6,2.7,3.6,4.3,5,5.6,6,6.3,6.5,6.5,6.4,6.2,6,5.6,5.1,4.4,3.5,2.4,1.2,-.3,-2,-3.7,-5.5,-7.2,-8.5,-9.5,-9.9,-9.8,-9.3,-8.2,-6.9,-5.3,-3.5,-1.7,.2,2.1,2.9,4.8,6.7,8.4,10,11.5,12.8,13.8,14.6,15,15,14.7,13.8,12.5,10.5,8,4.8,1.2,-2.7,-6.5,-10,-12.8,-14.8,-16,-16.3,-16,-15.2,-14,-12.5,-10.8,-9,-7,-5.1,-3.2,-1.5,.2,1.6,2.8,3.9,4.8,5.6,6.3,7,7.5,7.9,8.2,8.3,8.3,8.1,7.8,7.1,6.3,5.1,3.6,1.9,-.1,-2.2,-4.4,-6.5,-8.4,-9.9,-10.9,-11.4,-11.3,-10.8,-9.7,-8.4,-6.8,-5,-3.1,-1.1,.9,2,4.1,6.2,8.2,10.1,11.8,13.3,14.5,15.4,16,16.1,15.8,14.9,13.4,11.3,8.4,4.9,.9,-3.4,-7.5,-11.2,-14.1,-16.1,-17.3,-17.7,-17.3,-16.5,-15.2,-13.6,-11.9,-10,-8,-5.9,-3.9,-2,-.2,1.4,2.8,4.1,5.3,6.4,7.4,8.3,9.1,9.8,10.4,10.8,10.9,10.8,10.4,9.7,8.5,7,5.1,2.9,.3,-2.3,-5,-7.5,-9.6,-11.3,-12.4,-12.9,-12.8,-12.2,-11.1,-9.7,-8.1,-6.2,-4.3,-2.2,-.1,1.3,3.5,5.8,7.9,10,11.9,13.6,15.1,16.2,16.9,17.1,16.9,16,14.4,12,8.8,4.9,.4,-4.4,-8.9,-12.9,-16,-18.1,-19.2,-19.6,-19.2,-18.3,-17,-15.3,-13.4,-11.4,-9.3,-7.1,-5,-2.9,-.9,1,2.8,4.4,6,7.4,8.8,10,11.2,12.3,13.1,13.8,14.1,14.1,13.7,12.9,11.5,9.6,7.1,4.2,1.1,-2.3,-5.5,-8.4,-10.9,-12.7,-13.8,-14.3,-14.2,-13.5,-12.4,-11,-9.3,-7.4,-5.4,-3.2,-1,.5,2.9,5.3,7.6,9.9,12,13.9,15.5,16.8,17.7,18.1,17.9,17,15.3,12.7,9,4.5,-.7,-6.1,-11.1,-15.4,-18.6,-20.8,-21.9,-22.2,-21.7,-20.7,-19.3,-17.5,-15.5,-13.3,-11,-8.6,-6.2,-3.9,-1.6,.6,2.8,4.8,6.8,8.7,10.5,12.2,13.8,15.2,16.4,17.3,17.9,18.1,17.8,16.9,15.3,13,10,6.4,2.4,-1.8,-5.8,-9.2,-12,-14.1,-15.3,-15.8,-15.6,-14.9,-13.7,-12.3,-10.5,-8.5,-6.4,-4.2,-1.8,-.3,2.2,4.7,7.2,9.5,11.8,13.8,15.6,17.1,18.2,18.8,18.7,17.8,15.9,12.9,8.6,3.3,-2.7,-8.9,-14.5,-19.1,-22.4,-24.5,-25.4,-25.5,-24.9,-23.7,-22,-20,-17.8,-15.4,-12.9,-10.3,-7.6,-5,-2.3,.3,2.9,5.4,7.8,10.2,12.5,14.7,16.7,18.6,20.2,21.5,22.5,23,22.8,22,20.4,17.8,14.3,9.9,4.8,-.4,-5.4,-9.7,-13,-15.4,-16.8,-17.3,-17.2,-16.4,-15.2,-13.7,-11.8,-9.8,-7.6,-5.2,-2.8,-1.5,1.1,3.7,6.2,8.7,11.1,13.3,15.2,16.8,18,18.6,18.4,17.4,15.1,11.6,6.5,.2,-6.9,-13.8,-19.8,-24.4,-27.4,-29.1,-29.7,-29.4,-28.4,-26.9,-25,-22.7,-20.2,-17.5,-14.7,-11.8,-8.8,-5.8,-2.7,.3,3.3,6.3,9.2,12,14.8,17.5,20,22.4,24.5,26.3,27.8,28.7,29.1,28.7,27.4,24.9,21.1,16,9.8,3,-3.5,-9.1,-13.5,-16.5,-18.3,-19,-19,-18.3,-17,-15.4,-13.5,-11.4,-9.1,-6.6,-4.1,-3.6,-.9,1.7,4.3,6.8,9.2,11.4,13.3,14.8,15.8,16.1,15.6,14,10.9,6.3,0,-7.4,-15.1,-22.1,-27.5,-31.3,-33.5,-34.4,-34.3,-33.4,-31.9,-29.9,-27.6,-24.9,-22.1,-19.1,-15.9,-12.7,-9.3,-6,-2.6,.8,4.2,7.6,11,14.3,17.6,20.7,23.8,26.6,29.3,31.8,33.9,35.6,36.8,37.4,37,35.4,32.2,27.3,20.3,11.7,2.6,-5.7,-12.2,-16.8,-19.5,-20.9,-21.2,-20.6,-19.5,-17.9,-16,-13.8,-11.4,-8.9,-6.3,-8.1,-5.5,-3,-.5,1.7,3.8,5.6,6.9,7.7,7.8,7,5,1.6,-3.3,-9.6,-16.7,-23.8,-29.9,-34.6,-37.7,-39.4,-39.9,-39.5,-38.3,-36.6,-34.4,-31.9,-29.1,-26.1,-22.8,-19.5,-16,-12.5,-8.8,-5.1,-1.4,2.3,6.1,9.8,13.6,17.3,21,24.6,28.2,31.7,35,38.3,41.3,44.1,46.5,48.6,50,50.7,50.3,48.2,43.8,36.1,24.6,10.7,-2.6,-12.6,-19,-22.5,-24.1,-24.3,-23.5,-22.2,-20.3,-18.2,-15.8,-13.3,-10.8]};var Rl=i=>document.querySelector(i),Ru=Rl("#panel"),nt=(i,t={},...e)=>{let n=document.createElement(i);for(let[r,o]of Object.entries(t))r.startsWith("on")?n.addEventListener(r.slice(2),o):r==="class"?n.className=o:o===!0?n.setAttribute(r,""):o!==!1&&o!=null&&n.setAttribute(r,o);return n.append(...e.flat().filter(r=>r!=null&&r!==!1&&r!=="")),n},D_=[["NW","North-West","Vayavya"],["N","North","Uttara"],["NE","North-East","Ishanya"],["W","West","Paschima"],["CENTRE","Centre","Brahmasthan"],["E","East","Purva"],["SW","South-West","Nairutya"],["S","South","Dakshina"],["SE","South-East","Agneya"]],gs=i=>D_.find(t=>t[0]===i)?.[1],U_=["N","NE","E","SE","S","SW","W","NW"],Fb=[["Back left",135],["Back",180],["Back right",-135],["Left side",90],["Centre",null],["Right side",-90],["Front left",45],["Front",0],["Front right",-45]],O_=i=>U_[(Math.round(i/45)%8+8)%8],F_=()=>/condo/i.test(Qt.home.type||""),B_=()=>F_()?"balcony or main window side":"street side",z_={good:"Good",okay:"Mixed",bad:"Needs attention",neutral:"Not judged"},Bb={free:"Free",small:"Small cost",renovation:"Only if renovating"},kf=new URLSearchParams(location.hash.slice(1)).get("k")||location.hash.match(/^#([a-z0-9]{6,20})$/)?.[1]||new URLSearchParams(location.search).get("k"),zb=kf||localStorage.vastuKey||"";kf&&(localStorage.vastuKey=kf);var Hf=["localhost","127.0.0.1"].includes(location.hostname),kb="anshulramba/v",Cl=Hf?"":null;async function Gb(){if(Hf)return Cl="";for(let[i,t]of[["https://api.github.com/repos/"+kb+"/contents/live.json",{headers:{accept:"application/vnd.github.raw+json"},cache:"no-store"}],["live.json?t="+Date.now(),{cache:"no-store"}]])try{let e=await fetch(i,t);if(e.ok){let n=(await e.json()).api;if(/^https:\/\/[a-z0-9.-]+$/.test(n))return Cl=n}}catch{}throw Error("Could not find the Claude helper. Check your internet connection and try again.")}async function Vb(i,t){for(let e=0;;e++)try{Cl==null&&await Gb();let n=await fetch(Cl+i,t);if(n.status>=502)throw 0;return n}catch(n){if(Cl=Hf?"":null,e)throw n instanceof Error&&n.message.startsWith("Could")?n:Error("The Claude helper is offline. The computer running it needs to be on.");await new Promise(r=>setTimeout(r,1200))}}var Qt={home:{},history:[]};try{let i=JSON.parse(localStorage.vastu);Array.isArray(i?.history)&&(Qt=i)}catch{}var _s=()=>localStorage.vastu=JSON.stringify(Qt),Ji=null,pi=0;async function Ll(i,t={}){let e=await Vb("/api/"+i,{method:"POST",headers:{"content-type":"application/json","x-key":zb},body:JSON.stringify({home:{type:Qt.home.type,tenure:Qt.home.tenure,concern:Qt.home.concern,front:Qt.home.geo?.front},history:Qt.history.map(({topic:r,question:o,answer:l,degrees:h,verdict:u})=>({topic:r,question:o,answer:l,degrees:h,status:u?.status,title:u?.title})),...t})}),n;try{n=await e.json()}catch{throw Error("The connection dropped. Try again.")}if(!e.ok)throw Error(n.error);return n}var an=()=>Qt.home.geo?.w?Qt.home.geo:null,Pl=(i,t)=>i==="CENTRE"?"Centre":`${gs(i)}, ${t}\xB0`,No=i=>{Ji=Ll("question",{focus:i}),Ji.catch(()=>{})};function mi(i,...t){document.body.dataset.view=i,jb(),p_(),ms(null),Rl("#readout").hidden=!0,t=t.flat().filter(Boolean),t.forEach((e,n)=>e.style.setProperty("--i",n)),Ru.replaceChildren(...t),Ru.scrollTop=0,Wb(),Wf()}function Wf(){let i=document.body.dataset.view==="hero",t=innerWidth>=860;g_(t?i?-innerWidth*.34:490:0,t?0:i?innerHeight*.34:Ru.offsetHeight-20)}new ResizeObserver(Wf).observe(Ru);addEventListener("resize",Wf);function Hb(){let i=Qt.history.map(e=>e.verdict).filter(e=>e&&e.status!=="neutral");if(!i.length)return null;let t=i.reduce((e,n)=>e+n.weight,0);return Math.round(i.reduce((e,n)=>e+n.points*n.weight,0)/t)}function Wb(){let i=Hb(),t=Rl("#score");t.hidden=i==null||document.body.dataset.view==="hero",i!=null&&t.replaceChildren(nt("b",{},String(i)),"out of 100"),x_(document.body.dataset.view==="hero"?.12:Math.min(1,.28+Qt.history.length*.09))}var Lo=i=>nt("div",{class:"wait",role:"status"},nt("div",{class:"dial"}),nt("p",{},i)),Il=(i,t)=>mi("ask",nt("h2",{},"That did not go through"),nt("p",{class:"sub"},i.message),nt("div",{class:"row"},nt("button",{class:"main",onclick:t},"Try again")));function k_(){Je.hero();let i=Qt.history.length>0;mi("hero",nt("h1",{},"Is your home good by Vastu?"),nt("p",{},"Answer simple questions about your rooms. See what already works, what to change, and what to leave alone."),nt("div",{},nt("button",{class:"main",onclick:()=>i?Xb():V_()},i?"Continue my check":"Check my home")),i&&nt("div",{},nt("button",{class:"link",style:"color:#d9e2e2",onclick:G_},"Start a new home")),nt("small",{},"Vastu is a tradition, not a science. Questions and advice are written by Claude, so check big decisions with an expert."))}function G_(){pi++,Qt={home:{},history:[]},Ji=null,Oi=null,Vn=[],delete localStorage.vastuPlan,El(null),Tl(null),bl(),_s(),Al(),V_()}function Xb(){Ji||No(),Qt.history.length>=3?Tr():Io()}function V_(){bu(Qt.home.type),Je.type();let i=[["type","What kind of home?",["Detached house","Townhouse or semi","Condo or apartment","Basement suite","Buying or building"]],["tenure","Do you own it?",["Own","Rent","Not bought yet"]],["concern","What matters most to you?",["General check","Peace at home","Better sleep","Money and work","Studies"]]],t=nt("button",{class:"main",disabled:!0,onclick:()=>{_s(),W_()}},"Next"),e=i.map(([n,r,o])=>nt("fieldset",{},nt("legend",{},r),nt("div",{class:"chips"},o.map(l=>nt("button",{class:"chip",type:"button","aria-pressed":String(Qt.home[n]===l),onclick:h=>{Qt.home[n]=l,n==="type"&&(bu(l),Je.type()),[...h.target.parentNode.children].forEach(u=>u.setAttribute("aria-pressed",String(u===h.target))),t.disabled=!i.every(u=>Qt.home[u[0]])}},l)))));mi("ask",nt("h2",{},"First, about your home"),...e,nt("div",{class:"row"},t))}function H_(){an()||Xf(),_s(),Ji=null,No(),Io()}function W_(){Je.type();let i,t,e=nt("div",{class:"opts",role:"listbox","aria-label":"Matching addresses"}),n=nt("p",{class:"sub",role:"status"},""),r=nt("input",{class:"field",type:"search",autocomplete:"off",enterkeyhint:"search",placeholder:"Start typing your address","aria-label":"Home address",oninput:()=>{clearTimeout(i),t?.abort();let o=r.value.trim();if(o.length<4){e.replaceChildren();return}i=setTimeout(async()=>{t=new AbortController;try{let l=await T_(o,t.signal);n.textContent=l.length?"":"No match. Try the street and city, then move the map to your house.",e.replaceChildren(...l.map(h=>nt("button",{class:"opt",role:"option",onclick:()=>Gf(h)},h.line,nt("small",{class:"under"},h.rest))))}catch(l){l.name!=="AbortError"&&(n.textContent="Address search is not answering. Use your location or skip this step.")}},350)}});mi("ask",nt("h2",{},"Where is the home?"),nt("p",{class:"sub"},"We use it to find your real house from above and work out true north."),r,n,e,nt("div",{class:"row"},nt("button",{class:"main dark",onclick:()=>{n.textContent="Finding you",navigator.geolocation?navigator.geolocation.getCurrentPosition(o=>Gf({line:"Current location",lat:o.coords.latitude,lon:o.coords.longitude}),()=>n.textContent="Location was not allowed. Type the address instead.",{enableHighAccuracy:!0,timeout:15e3}):n.textContent="This browser has no location."}},"I am at home now")),nt("div",{class:"foot"},nt("button",{class:"link",onclick:()=>{delete Qt.home.geo,H_()}},"Skip, I will use the compass")),nt("p",{class:"fine"},"Address search and house shapes come from OpenStreetMap and Microsoft, pictures from Esri, so they see the place you look up. It is not sent to Claude."))}function Gf(i){let t=i.front??180,e,n=i.w||12,r=i.d||10,o=84,l=70,h=null,u=null,d=0,p=nt("div",{class:"sat"}),m=document.createElementNS("http://www.w3.org/2000/svg","svg");m.setAttribute("viewBox","-160 -160 320 320"),m.setAttribute("class","aim"),m.innerHTML='<g><rect x="-36" y="-30" width="72" height="60" rx="3" fill="#ffb52e33" stroke="#0b1a26" stroke-width="6"/><rect x="-36" y="-30" width="72" height="60" rx="3" fill="none" stroke="#ffb52e" stroke-width="3"/><path d="M0-30V-66" stroke="#0b1a26" stroke-width="7"/><path d="M0-30V-66" stroke="#ffb52e" stroke-width="4"/><g class="grip"><circle cy="-76" r="24" fill="transparent"/><circle cy="-76" r="14" fill="#ffb52e" stroke="#0b1a26" stroke-width="2.5"/><path d="M-6-73L0-82L6-73" fill="none" stroke="#0b1a26" stroke-width="3"/></g></g>',m.innerHTML='<g><rect class="o" rx="3" fill="#ffb52e22" stroke="#0b1a26" stroke-width="6"/><rect class="o" rx="3" fill="none" stroke="#ffb52e" stroke-width="3"/><path class="st" stroke="#0b1a26" stroke-width="7"/><path class="st" stroke="#ffb52e" stroke-width="4"/><g class="grip"><circle r="24" fill="transparent"/><circle r="14" fill="#ffb52e" stroke="#0b1a26" stroke-width="2.5"/><path d="M-6 3L0-6L6 3" fill="none" stroke="#0b1a26" stroke-width="3"/></g><g class="hw size"><circle r="20" fill="transparent"/><circle r="9" fill="#fff" stroke="#0b1a26" stroke-width="2.5"/></g><g class="hd size"><circle r="20" fill="transparent"/><circle r="9" fill="#fff" stroke="#0b1a26" stroke-width="2.5"/></g></g>';let g=()=>{if(e){let R=Pu(e.getCenter().lat,e.getZoom());o=n/R,l=r/R}m.querySelectorAll(".o").forEach(R=>Object.entries({x:-o/2,y:-l/2,width:o,height:l}).forEach(([M,C])=>R.setAttribute(M,C))),m.querySelectorAll(".st").forEach(R=>R.setAttribute("d",`M0 ${-l/2}V${-l/2-26}`));let N=(R,M,C)=>m.querySelector(R).setAttribute("transform",`translate(${M} ${C})`);N(".grip",0,-l/2-38),N(".hw",o/2,0),N(".hd",0,l/2)};g();for(let[N,R]of[[".hw",0],[".hd",1]]){let M=m.querySelector(N);M.addEventListener("pointerdown",C=>{C.preventDefault(),C.stopPropagation(),M.setPointerCapture(C.pointerId)}),M.addEventListener("pointermove",C=>{if(!M.hasPointerCapture(C.pointerId))return;let F=m.getBoundingClientRect(),U=C.clientX-F.left-F.width/2,H=C.clientY-F.top-F.height/2,X=t*Math.PI/180,V=Math.max(24,Math.min(230,2*Math.abs(R?-U*Math.sin(X)+H*Math.cos(X):U*Math.cos(X)+H*Math.sin(X)))),Z=Pu(e.getCenter().lat,e.getZoom());R?r=V*Z:n=V*Z,g()})}let _=nt("p",{class:"sub",role:"status"}),S=nt("input",{type:"range",min:0,max:359,step:1,class:"turn","aria-label":"Direction the front faces, in degrees",oninput:()=>b(+S.value)}),b=N=>{t=(Math.round(N)+360)%360,m.firstChild.setAttribute("transform",`rotate(${t})`),S.value=t,_.replaceChildren("Front faces ",nt("b",{},gs(O_(t))),`, ${t}\xB0 from true north`),bl(t)},v=m.querySelector(".grip");v.addEventListener("pointerdown",N=>{N.preventDefault(),N.stopPropagation(),v.setPointerCapture(N.pointerId)}),v.addEventListener("pointermove",N=>{if(!v.hasPointerCapture(N.pointerId))return;let R=m.getBoundingClientRect();b(Math.atan2(N.clientX-R.left-R.width/2,-(N.clientY-R.top-R.height/2))*180/Math.PI)}),mi("map",nt("h2",{},"Line up your home"),nt("p",{class:"sub"},`Wrong house? Drag the map to yours. ${F_()?"Pull the white dots to fit just your unit, and":"Then"} turn the arrow to the ${B_()}.`),nt("div",{class:"satwrap"},p,m,nt("span",{class:"north"},"N \u2191")),S,_,nt("div",{class:"row"},nt("button",{class:"main",onclick:()=>{let N=e.getCenter(),R=h&&e.distance(N,[h.lat,h.lon])<4&&Math.abs(((t-h.front)%360+540)%360-180)%90<6;Qt.home.geo={label:i.line,lat:N.lat,lon:N.lng,front:t,w:+n.toFixed(1),d:+r.toFixed(1)},R&&(Qt.home.geo.shape=N_(h.poly,Qt.home.geo)),_s(),Xf(),Zf()}},"This is my home")),nt("div",{class:"foot"},nt("button",{class:"link",onclick:W_},"Search again")));let y=nt("p",{class:"sub",role:"status"},"Looking for the shape of your house");p.parentNode.after(y),e=E_(p,i.lat,i.lon),b(t),g(),e.on("zoom",g);let E=()=>Math.min(21,Math.max(17,Math.log2(156543.03*Math.cos(e.getCenter().lat*Math.PI/180)*150/Math.max(n,r)))),I=async(N,R)=>{let M=++d;y.textContent="Looking for the shape of your house";let C=await I_(N,R,i.line).catch(()=>null);if(!(M!==d||!p.isConnected)){if(u?.remove(),h=C,!C){y.textContent="No outline on record here. Pull the white dots to match your house.";return}n=C.w,r=C.d,u=Po.default.polygon(C.poly,{color:"#fff",weight:2.5,fillOpacity:.12,interactive:!1}).addTo(e),e.setView([C.lat,C.lon],E(),{animate:!1}),b(C.front),g(),y.textContent=C.road?"Found your house shape. Check that the arrow points to the street.":"Found your house shape. Turn the arrow to the front."}},w;e.on("dragend",()=>{clearTimeout(w),w=setTimeout(()=>{let N=e.getCenter();(!h||e.distance(N,[h.lat,h.lon])>Math.max(n,r)*.6)&&I(N.lat,N.lng)},500)}),i.front==null?I(i.lat,i.lon):(y.textContent="",e.setZoom(E(),{animate:!1}),g()),zf(i.lat,i.lon).then(N=>{e.eachLayer(R=>{R.options.maxNativeZoom&&(R.options.maxNativeZoom=N,R.redraw())})})}function Xf(){let i=an();if(bl(Qt.home.geo?.front),!i)return Tl(null);Yf(i.lat,i.lon),Tl(i),P_(i.lat,i.lon,c_(i)).then(t=>{an()===i&&Tl(i,t)},()=>{})}function Zf(){Je.place(!0);let i=nt("input",{type:"file",accept:"image/*",hidden:!0,onchange:()=>i.files[0]&&Zb(i.files[0])});mi("ask",nt("h2",{},"How do you want to add your rooms?"),nt("div",{class:"opts"},nt("button",{class:"opt",onclick:()=>{Oi=null,Lu("build")}},"Build it on my house",nt("small",{class:"under"},"Pick a room, tap where it is, and pull the corners to size it.")),nt("button",{class:"opt",onclick:()=>i.click()},"Upload my floor plan",nt("small",{class:"under"},"A photo or screenshot of one floor. Claude finds the rooms and you correct them.")),nt("button",{class:"opt",onclick:H_},"One question at a time",nt("small",{class:"under"},"Claude asks and you tap the spot on your house."))),i,nt("div",{class:"foot"},nt("button",{class:"link",onclick:()=>Gf({...Qt.home.geo,line:Qt.home.geo.label})},"Line up the house again")))}var Oi=null,X_=i=>new Promise((t,e)=>{let n=new Image;n.onload=()=>t(n),n.onerror=()=>e(Error("That file is not a picture we can open. Try a screenshot of the plan.")),n.src=i});async function Zb(i){let t=++pi;mi("ask",Lo("Reading your floor plan. This can take up to a minute"));try{let e=URL.createObjectURL(i),n=await X_(e),r=Math.min(1,1400/Math.max(n.width,n.height)),o=document.createElement("canvas");o.width=n.width*r,o.height=n.height*r;let l=o.getContext("2d");l.fillStyle="#fff",l.fillRect(0,0,o.width,o.height),l.drawImage(n,0,0,o.width,o.height),URL.revokeObjectURL(e);let h=await Ll("plan",{image:o.toDataURL("image/jpeg",.82).split(",")[1]});if(t!==pi)return;if(!h.isPlan||!h.rooms.length)throw Error("We could not find rooms in that picture. Try a clearer, straight picture of one floor.");let u=S=>Math.min(1,Math.max(0,S)),{x0:d,y0:p,x1:m,y1:g}=h.building;[d,p,m,g]=[d,p,m,g].map(u),(m-d<.2||g-p<.2)&&([d,p,m,g]=[0,0,1,1]);let _=document.createElement("canvas");_.width=(m-d)*o.width,_.height=(g-p)*o.height,_.getContext("2d").drawImage(o,-d*o.width,-p*o.height),Oi={canvas:_,flip:!1,turn:{bottom:0,right:1,top:2,left:3}[h.front]??0,rooms:h.rooms.slice(0,16).map(S=>({name:S.name,icon:S.icon,x:((S.x0+S.x1)/2-d)/(m-d),y:((S.y0+S.y1)/2-p)/(g-p),w:Math.abs(S.x1-S.x0)/(m-d),h:Math.abs(S.y1-S.y0)/(g-p)}))},Qt.history=Qt.history.filter(S=>!S.pos),q_(),Lu("new")}catch(e){t===pi&&Il(e,Zf)}}function Z_(){let{canvas:i,turn:t,flip:e}=Oi,n=t%2,r=document.createElement("canvas");r.width=n?i.height:i.width,r.height=n?i.width:i.height;let o=r.getContext("2d");return o.translate(r.width/2,r.height/2),o.rotate(t*Math.PI/2),e&&o.scale(-1,1),o.drawImage(i,-i.width/2,-i.height/2),r}function qb(i){let t=i.x-.5,e=i.y-.5,n=i.w,r=i.h;Oi.flip&&(t=-t);for(let o=0;o<Oi.turn;o++)[t,e]=[-e,t],[n,r]=[r,n];return{x:t,z:e,w:n,d:r}}function q_(){Al(),El(Z_()),Oi.placed=Oi.rooms.map(i=>Au(i.icon,null,null,i.name,qb(i)))}var Yb=[["entrance","Main door"],["kitchen","Kitchen"],["bedroom","Primary bedroom"],["bedroom","Bedroom"],["toilet","Bathroom"],["living","Living room"],["other","Dining"],["pooja","Prayer room"],["stairs","Stairs"],["garage","Garage"],["study","Office"],["laundry","Laundry"],["fireplace","Fireplace"],["furnace","Furnace"]];function Lu(i){let t=!1;Je.place();let e=i==="new"?Oi.placed:Vn,n=i==="new",r=nt("p",{class:"sub",role:"status"},n?"Does it match your real house? Turn or mirror the plan, and drag anything that is off.":i==="build"?"Pick a room below, then tap where it is on your house.":"Drag any room or door to where it really is."),o=nt("button",{class:"link",hidden:!0,onclick:()=>{e.splice(e.indexOf(l),1),h.remove(),l=null,o.hidden=!0,r.textContent="Removed.",d.disabled=!e.length}},"Remove"),l=null,h,u=nt("div",{class:"strip"},Yb.map(([_,S])=>nt("button",{class:"chip","aria-pressed":"false",onclick:b=>{t&&m(),u.querySelectorAll(".chip").forEach(v=>v.setAttribute("aria-pressed",String(v===b.currentTarget))),h.arm(_,S),r.textContent=_==="entrance"?"Tap the wall where the main door is.":`Tap where the ${S.toLowerCase()} is.`}},S))),d=nt("button",{class:"main",disabled:!e.length,onclick:()=>Y_(e)},"Check my home"),p=nt("button",{class:"link",onclick:()=>m()},"See in 3D"),m=()=>{t=!t,Je.place(t),p.textContent=t?"Back to top view":"See in 3D"},g=_=>{_(),q_(),Lu("new")};mi("place",nt("h2",{},n?"Check your plan":i==="build"?"Build your floor plan":"Move your rooms"),r,u,n&&nt("div",{class:"row"},nt("button",{class:"main dark",onclick:()=>g(()=>Oi.turn=(Oi.turn+1)%4)},"Turn"),nt("button",{class:"main dark",onclick:()=>g(()=>Oi.flip=!Oi.flip)},"Mirror")),nt("div",{class:"row"},d),nt("div",{class:"foot"},p,o,nt("button",{class:"link",onclick:()=>{i!=="edit"&&(Al(),Vn=[],El(null)),i==="edit"?(Nl(),Tr()):Zf()}},i==="edit"?"Cancel":"Back"))),h=f_((_,S,b)=>{l=_,b&&(e.push(_),u.querySelectorAll(".chip").forEach(v=>v.setAttribute("aria-pressed","false"))),o.hidden=!1,d.disabled=!1,r.replaceChildren(nt("b",{},_.label+": "),Pl(S.zone,S.deg))})}var Vn=[];async function Y_(i){let t=++pi,e=Qt.history;Je.report();let n=i.map(l=>{let h=wu(l.pos,l.icon),u=e.find(p=>p.pin===l.pin&&l.pin),d=u&&u.zone===h.zone&&u.degrees===h.deg;return{...u||{topic:l.label,question:`Where is the ${l.label}?`,icon:l.icon},zone:h.zone,degrees:h.deg,answer:Pl(h.zone,h.deg)+" from the centre of the home",pos:{...l.pos},pin:l.pin||(l.pin=crypto.randomUUID()),verdict:d?u.verdict:null}}),r=n.filter(l=>!l.verdict),o=e.filter(l=>!l.pos);mi("ask",Lo(`Checking ${r.length} rooms against Vastu`));try{let l=[];for(let u=0;u<r.length;u+=5)l.push(r.slice(u,u+5));let h=n.map(u=>`${u.topic}: ${u.answer}`);for(let u=0;u<l.length;u+=3)await Promise.all(l.slice(u,u+3).map(async d=>{let p=await Ll("review",{history:o.map(m=>({topic:m.topic,question:m.question,answer:m.answer})),layout:h,rooms:d.map((m,g)=>({id:g,name:m.topic,zone:m.zone,degrees:m.degrees}))});d.forEach((m,g)=>{m.verdict=p.rooms.find(_=>_.id===g)||null})}));if(t!==pi)return;if(r.some(u=>!u.verdict))throw Error("Some rooms were not checked. Try again.");if(Qt.history=[...n,...o],Qt.report=null,Ji=null,_s(),Oi)try{localStorage.vastuPlan=Z_().toDataURL("image/jpeg",.7)}catch{}Nl(),No(),Tr()}catch(l){t===pi&&Il(l,()=>Y_(i))}}function Jb(i){Je.place();let t=null,e=!1,n=i.topic,r=nt("p",{class:"sub",role:"status"},i.icon==="entrance"?"Tap the outside wall where the door is. Drag to adjust, pinch to zoom.":"Tap the spot on your house. Drag to adjust, pinch to zoom."),o=nt("button",{class:"main",disabled:!0,onclick:()=>{let d=u.end(!0);Ws(i,Pl(t.zone,t.deg)+" from the centre of the home",t.zone,t.deg,d)}},"Tap your house first"),l=nt("span",{hidden:!0},nt("button",{class:"link",onclick:()=>u.resize(.85)},"Smaller")," ",nt("button",{class:"link",onclick:()=>u.resize(1.18)},"Bigger")),h=d=>()=>{u.end(),d()};mi("place",nt("h2",{},i.question),r,nt("div",{class:"row"},o),nt("div",{class:"foot"},l,nt("button",{class:"link",onclick:d=>{e=!e,Je.place(e),d.target.textContent=e?"Back to top view":"See in 3D"}},"See in 3D"),nt("button",{class:"link",onclick:h(()=>Vf(i))},"Use the compass"),nt("button",{class:"link",onclick:h(()=>Ws(i,"Not sure, or my home does not have this"))},"Not sure / not there"),Qt.history.length>=3&&nt("button",{class:"link",onclick:h(()=>{Ji=Promise.resolve(i),Tr()})},"See my report")));let u=d_(i.icon,n,i.pos,d=>{t=d,r.replaceChildren(nt("b",{},Pl(d.zone,d.deg)),d.zone==="CENTRE"?"":" from true north"),o.disabled=!1,o.textContent="It is here",l.hidden=i.icon==="entrance"})}async function Io(){let i=++pi;an()?Je.place(!0):Je.board(),mi("ask",Lo(Qt.history.length?"Choosing your next question from what you have told us":"Preparing your first question")),Ji||No();let t;try{t=await Ji}catch(e){i===pi&&(Ji=null,Il(e,Io));return}i===pi&&qf(t)}function qf(i){if(i.kind==="location"&&an())return Jb(i);an()?Je.place(!0):Je.board();let t=i.kind!=="choice",e=nt("form",{class:"own",hidden:!0,onsubmit:h=>{h.preventDefault();let u=h.target.elements.a.value.trim();u&&Ws(i,u)}},nt("input",{name:"a",maxlength:200,"aria-label":"Your answer",placeholder:"Type your answer"}),nt("button",{},"Send")),n=Qt.home.geo?.front,r=i.kind==="location"&&n!=null,o=()=>[nt("div",{class:"rose"},Fb.map(([h,u])=>{let d=u==null?"CENTRE":O_(n+u);return nt("button",{onpointerenter:()=>ms(d),onpointerleave:()=>ms(null),onfocus:()=>ms(d),onclick:()=>Ws(i,`${gs(d)} (${h.toLowerCase()} of the home)`,d)},h,d!=="CENTRE"&&nt("span",{},gs(d)))})),nt("p",{class:"street"},`${B_()}, as you look at the home`)],l=()=>nt("div",{class:"rose"},D_.map(([h,u,d])=>h==="CENTRE"&&i.kind==="facing"?nt("div"):nt("button",{onpointerenter:()=>ms(h),onpointerleave:()=>ms(null),onfocus:()=>ms(h),onclick:()=>Ws(i,u,h)},u,nt("span",{},d))));mi("ask",nt("h2",{},i.question),nt("p",{class:"sub"},i.why),t&&!r&&nt("div",{class:"row"},nt("button",{class:"main dark",onclick:()=>Vf(i)},"Find it with the compass")),...r?o():[],r?null:t?l():nt("div",{class:"opts"},i.options.map(h=>nt("button",{class:"opt",onclick:()=>Ws(i,h)},h))),e,nt("div",{class:"foot"},r&&nt("button",{class:"link",onclick:()=>Vf(i)},"Use the compass"),nt("button",{class:"link",onclick:()=>{e.hidden=!1,e.elements.a.focus()}},"Type my own answer"),nt("button",{class:"link",onclick:()=>Ws(i,"Not sure, or my home does not have this")},"Not sure / not there"),Qt.history.length>=3&&nt("button",{class:"link",onclick:()=>{Ji=Promise.resolve(i),Tr()}},"See my report")))}async function Ws(i,t,e,n,r){let o=++pi;navigator.vibrate?.(15);let l={topic:i.topic,question:i.question,answer:t+(n!=null&&!r?` (compass reading, ${n} degrees from true north)`:""),degrees:n,icon:i.icon,zone:i.kind==="location"?e:null};if(Qt.history.push(l),Ji=null,!r&&l.zone&&an()&&n==null&&(n=null),l.zone&&an()&&!r){let p=(n-(an().front-180))*Math.PI/180,m=l.zone==="CENTRE"?0:.36;l.pos={x:Math.sin(p)*m,z:-Math.cos(p)*m}}r&&(l.pos={...r.pos},r.pin=l.pin=crypto.randomUUID(),Vn.push(r));let h=r||(l.zone?Au(i.icon,l.zone,null,i.topic,l.pos):null);h?.real&&!r&&(h.pin=l.pin=crypto.randomUUID(),Vn.push(h)),h?.real?Je.focus(h):l.zone?Je.zone(l.zone):an()?Je.place(!0):Je.board();let u=()=>{pi++,Qt.history=Qt.history.filter(p=>p!==l),_s(),S_(h),Vn=Vn.filter(p=>p!==h),l.tint&&Nl(),Ji=Promise.resolve(i),qf({...i,pos:h?.real?{...h.pos}:void 0})};mi("ask",Lo(e?`${gs(e)}. Checking this against the rest of your home`:"Checking this against the rest of your home")),No();let d=async()=>{try{let p=await Ll("verdict");if(o!==pi)return;l.verdict=p,_s(),h?M_(h,p.status):p.zone!=="NONE"&&(l.tint=p.zone,an()||(Bf(p.zone,p.status),Je.zone(p.zone))),_s(),$b(l,u)}catch(p){o===pi&&Il(p,()=>{mi("ask",Lo("Checking again")),d()})}};d()}function $b(i,t){let e=i.verdict,n=Qt.history.length;mi("ask",nt("div",{},nt("span",{class:"tag "+e.status},z_[e.status])),nt("h2",{},e.title),nt("p",{class:"body"},e.explanation),e.fixes.length>0&&nt("h3",{},"What you can change"),e.fixes.length>0&&nt("ul",{class:"list"},e.fixes.map(r=>nt("li",{},r.step," ",nt("small",{},Bb[r.cost])))),e.leave&&nt("h3",{},"What to leave as it is"),e.leave&&nt("p",{class:"body",style:"margin-top:4px"},e.leave),e.schools&&nt("h3",{},"Where traditions differ"),e.schools&&nt("p",{class:"body",style:"margin-top:4px"},e.schools),nt("div",{class:"row"},nt("button",{class:"main",onclick:Io},"Next question")),nt("div",{class:"foot"},nt("button",{class:"link",onclick:t},"Change my answer"),n>=3&&nt("button",{class:"link",onclick:Tr},"See my report")))}async function Tr(){let i=++pi;Je.report(),mi("ask",Lo(`Bringing your ${Qt.history.length} answers together`));let t,e=JSON.stringify(Qt.history.map(r=>[r.question,r.answer]));try{t=Qt.report?.key===e?Qt.report.r:await Ll("report")}catch(r){i===pi&&Il(r,Tr);return}if(i!==pi)return;Qt.report={key:e,r:t},_s();let n=(r,o)=>o.length?[nt("h3",{},r),nt("ul",{class:"list"},o.map(l=>typeof l=="string"?nt("li",{},l):nt("li",{},nt("b",{},l.what),nt("small",{},l.why))))]:[];mi("ask",nt("h2",{},t.headline),nt("p",{class:"body"},t.summary),...n("Change now",t.now),...n("Only if you renovate",t.later),...n("Leave as it is",t.leave),...n("Already good",t.good),nt("h3",{},"Room by room"),nt("ul",{class:"list"},Qt.history.filter(r=>r.verdict&&r.verdict.status!=="neutral").map(r=>nt("li",{},nt("details",{},nt("summary",{},nt("span",{class:"dot "+r.verdict.status}),nt("b",{},r.topic),nt("small",{},`${z_[r.verdict.status]}${r.zone?" \xB7 "+(r.degrees!=null?Pl(r.zone,r.degrees):gs(r.zone)):""}`)),nt("p",{},r.verdict.title+". "+r.verdict.explanation),...(r.verdict.fixes||[]).map(o=>nt("p",{},"To do: "+o.step)))))),Vn.length>0&&nt("button",{class:"main dark",onclick:()=>Lu("edit")},"Move a room"),nt("h3",{},"Go deeper"),nt("div",{class:"opts",style:"margin-top:8px"},t.deeper.map(r=>nt("button",{class:"opt",onclick:()=>{No(r.topic),Io()}},r.topic,nt("small",{style:"display:block;font-weight:400;color:var(--mute);font-size:15px"},r.reason)))),nt("div",{class:"row"},nt("button",{class:"main",onclick:Io},"Keep going")),nt("div",{class:"foot"},nt("button",{class:"link",onclick:G_},"Start a new home")))}var Ro=null;function Yf(i,t){let e=(Math.max(-80,Math.min(79.99,i))+80)/br.step,n=(t+180)/br.step,r=Math.floor(e),o=Math.floor(n)%br.w,l=e-r,h=n-Math.floor(n),u=(d,p)=>br.d[d*br.w+p%br.w];Ro=(u(r,o)*(1-h)+u(r,o+1)*h)*(1-l)+(u(r+1,o)*(1-h)+u(r+1,o+1)*h)*l}var Kb=()=>{Ro==null&&navigator.geolocation?.getCurrentPosition(i=>Yf(i.coords.latitude,i.coords.longitude),()=>{},{maximumAge:864e5,timeout:15e3})},wr=null,J_=0;function jb(){wr&&(removeEventListener("deviceorientation",wr),removeEventListener("deviceorientationabsolute",wr),wr=null),clearTimeout(J_)}async function Vf(i){let t=!0;try{typeof DeviceOrientationEvent<"u"&&DeviceOrientationEvent.requestPermission&&(t=await DeviceOrientationEvent.requestPermission(!0)==="granted")}catch{t=!1}Je.compass();let e=null,n=0,r=0,o=null,l=nt("button",{class:"main",disabled:!0,onclick:()=>Ws(i,gs(o),o,Math.round(e)%360)},"Waiting for the compass"),h=nt("p",{class:"sub",role:"status"},"");mi("ask",nt("h2",{},"Point your phone"),nt("p",{class:"sub"},i.measure||"Hold the phone flat and point its top edge at the place."),h,nt("div",{class:"row"},l),nt("div",{class:"foot"},nt("button",{class:"link",onclick:()=>qf(i)},"Pick by hand instead")));let u=()=>{e==null&&(l.textContent="No compass found",h.textContent=t?"This device is not sending a compass reading. Open this link on your phone, or pick the direction by hand.":"Compass access was not allowed. Reload the page to allow it, or pick the direction by hand.")};Kb(),wr=d=>{let p=d.webkitCompassHeading;if(p==null){if(d.alpha==null||!(d.absolute||d.type==="deviceorientationabsolute"))return;p=360-d.alpha}p+=(screen.orientation?.angle||0)+(Ro||0);let m=p*Math.PI/180,g=e==null?1:.18;n+=(Math.sin(m)-n)*g,r+=(Math.cos(m)-r)*g,e=(Math.atan2(n,r)*180/Math.PI+360)%360;let _=U_[Math.round(e/45)%8];v_(e),_!==o&&(o=_,ms(o),navigator.vibrate?.(8),l.disabled=!1,l.textContent=`Use ${gs(o)}`);let S=Ro==null?"Allow location to correct for true north. It stays on your phone. Until then this can be off by up to 20\xB0.":`Corrected to true north for your area (${Math.abs(Math.round(Ro))}\xB0 ${Ro<0?"west":"east"}).`,b=Math.abs(d.beta||0)>40||Math.abs(d.gamma||0)>40,v=d.webkitCompassAccuracy<0||d.webkitCompassAccuracy>25;h.textContent=b?"Hold the phone flatter for a true reading.":v?"Weak signal. Move the phone in a figure of eight, away from metal.":S;let y=Rl("#readout");y.hidden=!1,y.replaceChildren(nt("b",{},gs(o)),nt("span",{},Math.round(e)%360+"\xB0"))},addEventListener("deviceorientationabsolute",wr),addEventListener("deviceorientation",wr),J_=setTimeout(u,2500)}function Nl(){Al(),Vn=[],bu(Qt.home.type),bl(Qt.home.geo?.front),Qt.home.geo&&Yf(Qt.home.geo.lat,Qt.home.geo.lon);for(let i of Qt.history)if(i.zone){let t=Au(i.icon,i.zone,i.verdict?.status,i.topic,i.pos);t?.real&&(t.pin=i.pin,Vn.push(t))}else i.tint&&Bf(i.tint,i.verdict?.status)}Qt.history=Qt.history.filter(i=>i.verdict);an()&&Xf();localStorage.vastuPlan&&X_(localStorage.vastuPlan).then(i=>{let t=document.createElement("canvas");t.width=i.width,t.height=i.height,t.getContext("2d").drawImage(i,0,0),El(t),Nl()},()=>{});Nl();Rl("#brand").addEventListener("click",()=>{pi++,k_()});k_();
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
