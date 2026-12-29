var w_=Object.create;var Bf=Object.defineProperty;var T_=Object.getOwnPropertyDescriptor;var E_=Object.getOwnPropertyNames;var A_=Object.getPrototypeOf,C_=Object.prototype.hasOwnProperty;var P_=(s,t)=>()=>{try{return t||s((t={exports:{}}).exports,t),t.exports}catch(e){throw t=0,e}};var R_=(s,t,e,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let r of E_(t))!C_.call(s,r)&&r!==e&&Bf(s,r,{get:()=>t[r],enumerable:!(n=T_(t,r))||n.enumerable});return s};var L_=(s,t,e)=>(e=s!=null?w_(A_(s)):{},R_(t||!s||!s.__esModule?Bf(e,"default",{value:s,enumerable:!0}):e,s));var mg=P_((Oh,pg)=>{(function(s,t){typeof Oh=="object"&&typeof pg<"u"?t(Oh):typeof define=="function"&&define.amd?define(["exports"],t):(s=typeof globalThis<"u"?globalThis:s||self,t(s.leaflet={}))})(Oh,(function(s){"use strict";var t="1.9.4";function e(i){var o,c,f,v;for(c=1,f=arguments.length;c<f;c++){v=arguments[c];for(o in v)i[o]=v[o]}return i}var n=Object.create||(function(){function i(){}return function(o){return i.prototype=o,new i}})();function r(i,o){var c=Array.prototype.slice;if(i.bind)return i.bind.apply(i,c.call(arguments,1));var f=c.call(arguments,2);return function(){return i.apply(o,f.length?f.concat(c.call(arguments)):arguments)}}var a=0;function l(i){return"_leaflet_id"in i||(i._leaflet_id=++a),i._leaflet_id}function h(i,o,c){var f,v,E,F;return F=function(){f=!1,v&&(E.apply(c,v),v=!1)},E=function(){f?v=arguments:(i.apply(c,arguments),setTimeout(F,o),f=!0)},E}function u(i,o,c){var f=o[1],v=o[0],E=f-v;return i===f&&c?i:((i-v)%E+E)%E+v}function d(){return!1}function p(i,o){if(o===!1)return i;var c=Math.pow(10,o===void 0?6:o);return Math.round(i*c)/c}function g(i){return i.trim?i.trim():i.replace(/^\s+|\s+$/g,"")}function m(i){return g(i).split(/\s+/)}function _(i,o){Object.prototype.hasOwnProperty.call(i,"options")||(i.options=i.options?n(i.options):{});for(var c in o)i.options[c]=o[c];return i.options}function y(i,o,c){var f=[];for(var v in i)f.push(encodeURIComponent(c?v.toUpperCase():v)+"="+encodeURIComponent(i[v]));return(!o||o.indexOf("?")===-1?"?":"&")+f.join("&")}var b=/\{ *([\w_ -]+) *\}/g;function M(i,o){return i.replace(b,function(c,f){var v=o[f];if(v===void 0)throw new Error("No value provided for variable "+c);return typeof v=="function"&&(v=v(o)),v})}var x=Array.isArray||function(i){return Object.prototype.toString.call(i)==="[object Array]"};function A(i,o){for(var c=0;c<i.length;c++)if(i[c]===o)return c;return-1}var I="data:image/gif;base64,R0lGODlhAQABAAD/ACwAAAAAAQABAAACADs=";function P(i){return window["webkit"+i]||window["moz"+i]||window["ms"+i]}var O=0;function R(i){var o=+new Date,c=Math.max(0,16-(o-O));return O=o+c,window.setTimeout(i,c)}var S=window.requestAnimationFrame||P("RequestAnimationFrame")||R,C=window.cancelAnimationFrame||P("CancelAnimationFrame")||P("CancelRequestAnimationFrame")||function(i){window.clearTimeout(i)};function B(i,o,c){if(c&&S===R)i.call(o);else return S.call(window,r(i,o))}function D(i){i&&C.call(window,i)}var H={__proto__:null,extend:e,create:n,bind:r,get lastId(){return a},stamp:l,throttle:h,wrapNum:u,falseFn:d,formatNum:p,trim:g,splitWords:m,setOptions:_,getParamString:y,template:M,isArray:x,indexOf:A,emptyImageUrl:I,requestFn:S,cancelFn:C,requestAnimFrame:B,cancelAnimFrame:D};function Z(){}Z.extend=function(i){var o=function(){_(this),this.initialize&&this.initialize.apply(this,arguments),this.callInitHooks()},c=o.__super__=this.prototype,f=n(c);f.constructor=o,o.prototype=f;for(var v in this)Object.prototype.hasOwnProperty.call(this,v)&&v!=="prototype"&&v!=="__super__"&&(o[v]=this[v]);return i.statics&&e(o,i.statics),i.includes&&(V(i.includes),e.apply(null,[f].concat(i.includes))),e(f,i),delete f.statics,delete f.includes,f.options&&(f.options=c.options?n(c.options):{},e(f.options,i.options)),f._initHooks=[],f.callInitHooks=function(){if(!this._initHooksCalled){c.callInitHooks&&c.callInitHooks.call(this),this._initHooksCalled=!0;for(var E=0,F=f._initHooks.length;E<F;E++)f._initHooks[E].call(this)}},o},Z.include=function(i){var o=this.prototype.options;return e(this.prototype,i),i.options&&(this.prototype.options=o,this.mergeOptions(i.options)),this},Z.mergeOptions=function(i){return e(this.prototype.options,i),this},Z.addInitHook=function(i){var o=Array.prototype.slice.call(arguments,1),c=typeof i=="function"?i:function(){this[i].apply(this,o)};return this.prototype._initHooks=this.prototype._initHooks||[],this.prototype._initHooks.push(c),this};function V(i){if(!(typeof L>"u"||!L||!L.Mixin)){i=x(i)?i:[i];for(var o=0;o<i.length;o++)i[o]===L.Mixin.Events&&console.warn("Deprecated include of L.Mixin.Events: this property will be removed in future releases, please inherit from L.Evented instead.",new Error().stack)}}var q={on:function(i,o,c){if(typeof i=="object")for(var f in i)this._on(f,i[f],o);else{i=m(i);for(var v=0,E=i.length;v<E;v++)this._on(i[v],o,c)}return this},off:function(i,o,c){if(!arguments.length)delete this._events;else if(typeof i=="object")for(var f in i)this._off(f,i[f],o);else{i=m(i);for(var v=arguments.length===1,E=0,F=i.length;E<F;E++)v?this._off(i[E]):this._off(i[E],o,c)}return this},_on:function(i,o,c,f){if(typeof o!="function"){console.warn("wrong listener type: "+typeof o);return}if(this._listens(i,o,c)===!1){c===this&&(c=void 0);var v={fn:o,ctx:c};f&&(v.once=!0),this._events=this._events||{},this._events[i]=this._events[i]||[],this._events[i].push(v)}},_off:function(i,o,c){var f,v,E;if(this._events&&(f=this._events[i],!!f)){if(arguments.length===1){if(this._firingCount)for(v=0,E=f.length;v<E;v++)f[v].fn=d;delete this._events[i];return}if(typeof o!="function"){console.warn("wrong listener type: "+typeof o);return}var F=this._listens(i,o,c);if(F!==!1){var $=f[F];this._firingCount&&($.fn=d,this._events[i]=f=f.slice()),f.splice(F,1)}}},fire:function(i,o,c){if(!this.listens(i,c))return this;var f=e({},o,{type:i,target:this,sourceTarget:o&&o.sourceTarget||this});if(this._events){var v=this._events[i];if(v){this._firingCount=this._firingCount+1||1;for(var E=0,F=v.length;E<F;E++){var $=v[E],nt=$.fn;$.once&&this.off(i,nt,$.ctx),nt.call($.ctx||this,f)}this._firingCount--}}return c&&this._propagateEvent(f),this},listens:function(i,o,c,f){typeof i!="string"&&console.warn('"string" type argument expected');var v=o;typeof o!="function"&&(f=!!o,v=void 0,c=void 0);var E=this._events&&this._events[i];if(E&&E.length&&this._listens(i,v,c)!==!1)return!0;if(f){for(var F in this._eventParents)if(this._eventParents[F].listens(i,o,c,f))return!0}return!1},_listens:function(i,o,c){if(!this._events)return!1;var f=this._events[i]||[];if(!o)return!!f.length;c===this&&(c=void 0);for(var v=0,E=f.length;v<E;v++)if(f[v].fn===o&&f[v].ctx===c)return v;return!1},once:function(i,o,c){if(typeof i=="object")for(var f in i)this._on(f,i[f],o,!0);else{i=m(i);for(var v=0,E=i.length;v<E;v++)this._on(i[v],o,c,!0)}return this},addEventParent:function(i){return this._eventParents=this._eventParents||{},this._eventParents[l(i)]=i,this},removeEventParent:function(i){return this._eventParents&&delete this._eventParents[l(i)],this},_propagateEvent:function(i){for(var o in this._eventParents)this._eventParents[o].fire(i.type,e({layer:i.target,propagatedFrom:i.target},i),!0)}};q.addEventListener=q.on,q.removeEventListener=q.clearAllEventListeners=q.off,q.addOneTimeEventListener=q.once,q.fireEvent=q.fire,q.hasEventListeners=q.listens;var et=Z.extend(q);function Y(i,o,c){this.x=c?Math.round(i):i,this.y=c?Math.round(o):o}var it=Math.trunc||function(i){return i>0?Math.floor(i):Math.ceil(i)};Y.prototype={clone:function(){return new Y(this.x,this.y)},add:function(i){return this.clone()._add(tt(i))},_add:function(i){return this.x+=i.x,this.y+=i.y,this},subtract:function(i){return this.clone()._subtract(tt(i))},_subtract:function(i){return this.x-=i.x,this.y-=i.y,this},divideBy:function(i){return this.clone()._divideBy(i)},_divideBy:function(i){return this.x/=i,this.y/=i,this},multiplyBy:function(i){return this.clone()._multiplyBy(i)},_multiplyBy:function(i){return this.x*=i,this.y*=i,this},scaleBy:function(i){return new Y(this.x*i.x,this.y*i.y)},unscaleBy:function(i){return new Y(this.x/i.x,this.y/i.y)},round:function(){return this.clone()._round()},_round:function(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this},floor:function(){return this.clone()._floor()},_floor:function(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this},ceil:function(){return this.clone()._ceil()},_ceil:function(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this},trunc:function(){return this.clone()._trunc()},_trunc:function(){return this.x=it(this.x),this.y=it(this.y),this},distanceTo:function(i){i=tt(i);var o=i.x-this.x,c=i.y-this.y;return Math.sqrt(o*o+c*c)},equals:function(i){return i=tt(i),i.x===this.x&&i.y===this.y},contains:function(i){return i=tt(i),Math.abs(i.x)<=Math.abs(this.x)&&Math.abs(i.y)<=Math.abs(this.y)},toString:function(){return"Point("+p(this.x)+", "+p(this.y)+")"}};function tt(i,o,c){return i instanceof Y?i:x(i)?new Y(i[0],i[1]):i==null?i:typeof i=="object"&&"x"in i&&"y"in i?new Y(i.x,i.y):new Y(i,o,c)}function j(i,o){if(i)for(var c=o?[i,o]:i,f=0,v=c.length;f<v;f++)this.extend(c[f])}j.prototype={extend:function(i){var o,c;if(!i)return this;if(i instanceof Y||typeof i[0]=="number"||"x"in i)o=c=tt(i);else if(i=ct(i),o=i.min,c=i.max,!o||!c)return this;return!this.min&&!this.max?(this.min=o.clone(),this.max=c.clone()):(this.min.x=Math.min(o.x,this.min.x),this.max.x=Math.max(c.x,this.max.x),this.min.y=Math.min(o.y,this.min.y),this.max.y=Math.max(c.y,this.max.y)),this},getCenter:function(i){return tt((this.min.x+this.max.x)/2,(this.min.y+this.max.y)/2,i)},getBottomLeft:function(){return tt(this.min.x,this.max.y)},getTopRight:function(){return tt(this.max.x,this.min.y)},getTopLeft:function(){return this.min},getBottomRight:function(){return this.max},getSize:function(){return this.max.subtract(this.min)},contains:function(i){var o,c;return typeof i[0]=="number"||i instanceof Y?i=tt(i):i=ct(i),i instanceof j?(o=i.min,c=i.max):o=c=i,o.x>=this.min.x&&c.x<=this.max.x&&o.y>=this.min.y&&c.y<=this.max.y},intersects:function(i){i=ct(i);var o=this.min,c=this.max,f=i.min,v=i.max,E=v.x>=o.x&&f.x<=c.x,F=v.y>=o.y&&f.y<=c.y;return E&&F},overlaps:function(i){i=ct(i);var o=this.min,c=this.max,f=i.min,v=i.max,E=v.x>o.x&&f.x<c.x,F=v.y>o.y&&f.y<c.y;return E&&F},isValid:function(){return!!(this.min&&this.max)},pad:function(i){var o=this.min,c=this.max,f=Math.abs(o.x-c.x)*i,v=Math.abs(o.y-c.y)*i;return ct(tt(o.x-f,o.y-v),tt(c.x+f,c.y+v))},equals:function(i){return i?(i=ct(i),this.min.equals(i.getTopLeft())&&this.max.equals(i.getBottomRight())):!1}};function ct(i,o){return!i||i instanceof j?i:new j(i,o)}function xt(i,o){if(i)for(var c=o?[i,o]:i,f=0,v=c.length;f<v;f++)this.extend(c[f])}xt.prototype={extend:function(i){var o=this._southWest,c=this._northEast,f,v;if(i instanceof Bt)f=i,v=i;else if(i instanceof xt){if(f=i._southWest,v=i._northEast,!f||!v)return this}else return i?this.extend(Q(i)||St(i)):this;return!o&&!c?(this._southWest=new Bt(f.lat,f.lng),this._northEast=new Bt(v.lat,v.lng)):(o.lat=Math.min(f.lat,o.lat),o.lng=Math.min(f.lng,o.lng),c.lat=Math.max(v.lat,c.lat),c.lng=Math.max(v.lng,c.lng)),this},pad:function(i){var o=this._southWest,c=this._northEast,f=Math.abs(o.lat-c.lat)*i,v=Math.abs(o.lng-c.lng)*i;return new xt(new Bt(o.lat-f,o.lng-v),new Bt(c.lat+f,c.lng+v))},getCenter:function(){return new Bt((this._southWest.lat+this._northEast.lat)/2,(this._southWest.lng+this._northEast.lng)/2)},getSouthWest:function(){return this._southWest},getNorthEast:function(){return this._northEast},getNorthWest:function(){return new Bt(this.getNorth(),this.getWest())},getSouthEast:function(){return new Bt(this.getSouth(),this.getEast())},getWest:function(){return this._southWest.lng},getSouth:function(){return this._southWest.lat},getEast:function(){return this._northEast.lng},getNorth:function(){return this._northEast.lat},contains:function(i){typeof i[0]=="number"||i instanceof Bt||"lat"in i?i=Q(i):i=St(i);var o=this._southWest,c=this._northEast,f,v;return i instanceof xt?(f=i.getSouthWest(),v=i.getNorthEast()):f=v=i,f.lat>=o.lat&&v.lat<=c.lat&&f.lng>=o.lng&&v.lng<=c.lng},intersects:function(i){i=St(i);var o=this._southWest,c=this._northEast,f=i.getSouthWest(),v=i.getNorthEast(),E=v.lat>=o.lat&&f.lat<=c.lat,F=v.lng>=o.lng&&f.lng<=c.lng;return E&&F},overlaps:function(i){i=St(i);var o=this._southWest,c=this._northEast,f=i.getSouthWest(),v=i.getNorthEast(),E=v.lat>o.lat&&f.lat<c.lat,F=v.lng>o.lng&&f.lng<c.lng;return E&&F},toBBoxString:function(){return[this.getWest(),this.getSouth(),this.getEast(),this.getNorth()].join(",")},equals:function(i,o){return i?(i=St(i),this._southWest.equals(i.getSouthWest(),o)&&this._northEast.equals(i.getNorthEast(),o)):!1},isValid:function(){return!!(this._southWest&&this._northEast)}};function St(i,o){return i instanceof xt?i:new xt(i,o)}function Bt(i,o,c){if(isNaN(i)||isNaN(o))throw new Error("Invalid LatLng object: ("+i+", "+o+")");this.lat=+i,this.lng=+o,c!==void 0&&(this.alt=+c)}Bt.prototype={equals:function(i,o){if(!i)return!1;i=Q(i);var c=Math.max(Math.abs(this.lat-i.lat),Math.abs(this.lng-i.lng));return c<=(o===void 0?1e-9:o)},toString:function(i){return"LatLng("+p(this.lat,i)+", "+p(this.lng,i)+")"},distanceTo:function(i){return zt.distance(this,Q(i))},wrap:function(){return zt.wrapLatLng(this)},toBounds:function(i){var o=180*i/40075017,c=o/Math.cos(Math.PI/180*this.lat);return St([this.lat-o,this.lng-c],[this.lat+o,this.lng+c])},clone:function(){return new Bt(this.lat,this.lng,this.alt)}};function Q(i,o,c){return i instanceof Bt?i:x(i)&&typeof i[0]!="object"?i.length===3?new Bt(i[0],i[1],i[2]):i.length===2?new Bt(i[0],i[1]):null:i==null?i:typeof i=="object"&&"lat"in i?new Bt(i.lat,"lng"in i?i.lng:i.lon,i.alt):o===void 0?null:new Bt(i,o,c)}var wt={latLngToPoint:function(i,o){var c=this.projection.project(i),f=this.scale(o);return this.transformation._transform(c,f)},pointToLatLng:function(i,o){var c=this.scale(o),f=this.transformation.untransform(i,c);return this.projection.unproject(f)},project:function(i){return this.projection.project(i)},unproject:function(i){return this.projection.unproject(i)},scale:function(i){return 256*Math.pow(2,i)},zoom:function(i){return Math.log(i/256)/Math.LN2},getProjectedBounds:function(i){if(this.infinite)return null;var o=this.projection.bounds,c=this.scale(i),f=this.transformation.transform(o.min,c),v=this.transformation.transform(o.max,c);return new j(f,v)},infinite:!1,wrapLatLng:function(i){var o=this.wrapLng?u(i.lng,this.wrapLng,!0):i.lng,c=this.wrapLat?u(i.lat,this.wrapLat,!0):i.lat,f=i.alt;return new Bt(c,o,f)},wrapLatLngBounds:function(i){var o=i.getCenter(),c=this.wrapLatLng(o),f=o.lat-c.lat,v=o.lng-c.lng;if(f===0&&v===0)return i;var E=i.getSouthWest(),F=i.getNorthEast(),$=new Bt(E.lat-f,E.lng-v),nt=new Bt(F.lat-f,F.lng-v);return new xt($,nt)}},zt=e({},wt,{wrapLng:[-180,180],R:6371e3,distance:function(i,o){var c=Math.PI/180,f=i.lat*c,v=o.lat*c,E=Math.sin((o.lat-i.lat)*c/2),F=Math.sin((o.lng-i.lng)*c/2),$=E*E+Math.cos(f)*Math.cos(v)*F*F,nt=2*Math.atan2(Math.sqrt($),Math.sqrt(1-$));return this.R*nt}}),Jt=6378137,Nt={R:Jt,MAX_LATITUDE:85.0511287798,project:function(i){var o=Math.PI/180,c=this.MAX_LATITUDE,f=Math.max(Math.min(c,i.lat),-c),v=Math.sin(f*o);return new Y(this.R*i.lng*o,this.R*Math.log((1+v)/(1-v))/2)},unproject:function(i){var o=180/Math.PI;return new Bt((2*Math.atan(Math.exp(i.y/this.R))-Math.PI/2)*o,i.x*o/this.R)},bounds:(function(){var i=Jt*Math.PI;return new j([-i,-i],[i,i])})()};function Yt(i,o,c,f){if(x(i)){this._a=i[0],this._b=i[1],this._c=i[2],this._d=i[3];return}this._a=i,this._b=o,this._c=c,this._d=f}Yt.prototype={transform:function(i,o){return this._transform(i.clone(),o)},_transform:function(i,o){return o=o||1,i.x=o*(this._a*i.x+this._b),i.y=o*(this._c*i.y+this._d),i},untransform:function(i,o){return o=o||1,new Y((i.x/o-this._b)/this._a,(i.y/o-this._d)/this._c)}};function Re(i,o,c,f){return new Yt(i,o,c,f)}var Kt=e({},zt,{code:"EPSG:3857",projection:Nt,transformation:(function(){var i=.5/(Math.PI*Nt.R);return Re(i,.5,-i,.5)})()}),de=e({},Kt,{code:"EPSG:900913"});function Se(i){return document.createElementNS("http://www.w3.org/2000/svg",i)}function ut(i,o){var c="",f,v,E,F,$,nt;for(f=0,E=i.length;f<E;f++){for($=i[f],v=0,F=$.length;v<F;v++)nt=$[v],c+=(v?"L":"M")+nt.x+" "+nt.y;c+=o?rt.svg?"z":"x":""}return c||"M0 0"}var Tt=document.documentElement.style,yt="ActiveXObject"in window,Xt=yt&&!document.addEventListener,Lt="msLaunchUri"in navigator&&!("documentMode"in document),oe=Gt("webkit"),qt=Gt("android"),fe=Gt("android 2")||Gt("android 3"),xe=parseInt(/WebKit\/([0-9]+)|$/.exec(navigator.userAgent)[1],10),Te=qt&&Gt("Google")&&xe<537&&!("AudioNode"in window),G=!!window.opera,Ve=!Lt&&Gt("chrome"),pe=Gt("gecko")&&!oe&&!G&&!yt,Ie=!Ve&&Gt("safari"),Et=Gt("phantom"),ze="OTransition"in Tt,$t=navigator.platform.indexOf("Win")===0,ne=yt&&"transition"in Tt,N="WebKitCSSMatrix"in window&&"m11"in new window.WebKitCSSMatrix&&!fe,w="MozPerspective"in Tt,J=!window.L_DISABLE_3D&&(ne||N||w)&&!ze&&!Et,pt=typeof orientation<"u"||Gt("mobile"),ht=pt&&oe,At=pt&&N,Rt=!window.PointerEvent&&window.MSPointerEvent,ot=!!(window.PointerEvent||Rt),lt="ontouchstart"in window||!!window.TouchEvent,Ct=!window.L_NO_TOUCH&&(lt||ot),Zt=pt&&G,U=pt&&pe,st=(window.devicePixelRatio||window.screen.deviceXDPI/window.screen.logicalXDPI)>1,gt=(function(){var i=!1;try{var o=Object.defineProperty({},"passive",{get:function(){i=!0}});window.addEventListener("testPassiveEventSupport",d,o),window.removeEventListener("testPassiveEventSupport",d,o)}catch{}return i})(),Mt=(function(){return!!document.createElement("canvas").getContext})(),It=!!(document.createElementNS&&Se("svg").createSVGRect),Ot=!!It&&(function(){var i=document.createElement("div");return i.innerHTML="<svg/>",(i.firstChild&&i.firstChild.namespaceURI)==="http://www.w3.org/2000/svg"})(),te=!It&&(function(){try{var i=document.createElement("div");i.innerHTML='<v:shape adj="1"/>';var o=i.firstChild;return o.style.behavior="url(#default#VML)",o&&typeof o.adj=="object"}catch{return!1}})(),_t=navigator.platform.indexOf("Mac")===0,ce=navigator.platform.indexOf("Linux")===0;function Gt(i){return navigator.userAgent.toLowerCase().indexOf(i)>=0}var rt={ie:yt,ielt9:Xt,edge:Lt,webkit:oe,android:qt,android23:fe,androidStock:Te,opera:G,chrome:Ve,gecko:pe,safari:Ie,phantom:Et,opera12:ze,win:$t,ie3d:ne,webkit3d:N,gecko3d:w,any3d:J,mobile:pt,mobileWebkit:ht,mobileWebkit3d:At,msPointer:Rt,pointer:ot,touch:Ct,touchNative:lt,mobileOpera:Zt,mobileGecko:U,retina:st,passiveEvents:gt,canvas:Mt,svg:It,vml:te,inlineSvg:Ot,mac:_t,linux:ce},he=rt.msPointer?"MSPointerDown":"pointerdown",He=rt.msPointer?"MSPointerMove":"pointermove",bi=rt.msPointer?"MSPointerUp":"pointerup",lo=rt.msPointer?"MSPointerCancel":"pointercancel",xs={touchstart:he,touchmove:He,touchend:bi,touchcancel:lo},Ja={touchstart:Ss,touchmove:Ms,touchend:Ms,touchcancel:Ms},An={},co=!1;function Cn(i,o,c){return o==="touchstart"&&Qa(),Ja[o]?(c=Ja[o].bind(this,c),i.addEventListener(xs[o],c,!1),c):(console.warn("wrong event specified:",o),d)}function ho(i,o,c){if(!xs[o]){console.warn("wrong event specified:",o);return}i.removeEventListener(xs[o],c,!1)}function Ka(i){An[i.pointerId]=i}function $a(i){An[i.pointerId]&&(An[i.pointerId]=i)}function ys(i){delete An[i.pointerId]}function Qa(){co||(document.addEventListener(he,Ka,!0),document.addEventListener(He,$a,!0),document.addEventListener(bi,ys,!0),document.addEventListener(lo,ys,!0),co=!0)}function Ms(i,o){if(o.pointerType!==(o.MSPOINTER_TYPE_MOUSE||"mouse")){o.touches=[];for(var c in An)o.touches.push(An[c]);o.changedTouches=[o],i(o)}}function Ss(i,o){o.MSPOINTER_TYPE_TOUCH&&o.pointerType===o.MSPOINTER_TYPE_TOUCH&&li(o),Ms(i,o)}function kh(i){var o={},c,f;for(f in i)c=i[f],o[f]=c&&c.bind?c.bind(i):c;return i=o,o.type="dblclick",o.detail=2,o.isTrusted=!1,o._simulated=!0,o}var ja=200;function tl(i,o){i.addEventListener("dblclick",o);var c=0,f;function v(E){if(E.detail!==1){f=E.detail;return}if(!(E.pointerType==="mouse"||E.sourceCapabilities&&!E.sourceCapabilities.firesTouchEvents)){var F=jd(E);if(!(F.some(function(nt){return nt instanceof HTMLLabelElement&&nt.attributes.for})&&!F.some(function(nt){return nt instanceof HTMLInputElement||nt instanceof HTMLSelectElement}))){var $=Date.now();$-c<=ja?(f++,f===2&&o(kh(E))):f=1,c=$}}}return i.addEventListener("click",v),{dblclick:o,simDblclick:v}}function Gh(i,o){i.removeEventListener("dblclick",o.dblclick),i.removeEventListener("click",o.simDblclick)}var uo=Oe(["transform","webkitTransform","OTransform","MozTransform","msTransform"]),bs=Oe(["webkitTransition","transition","OTransition","MozTransition","msTransition"]),fo=bs==="webkitTransition"||bs==="OTransition"?bs+"End":"transitionend";function T(i){return typeof i=="string"?document.getElementById(i):i}function z(i,o){var c=i.style[o]||i.currentStyle&&i.currentStyle[o];if((!c||c==="auto")&&document.defaultView){var f=document.defaultView.getComputedStyle(i,null);c=f?f[o]:null}return c==="auto"?null:c}function X(i,o,c){var f=document.createElement(i);return f.className=o||"",c&&c.appendChild(f),f}function W(i){var o=i.parentNode;o&&o.removeChild(i)}function K(i){for(;i.firstChild;)i.removeChild(i.firstChild)}function bt(i){var o=i.parentNode;o&&o.lastChild!==i&&o.appendChild(i)}function Vt(i){var o=i.parentNode;o&&o.firstChild!==i&&o.insertBefore(i,o.firstChild)}function Pt(i,o){if(i.classList!==void 0)return i.classList.contains(o);var c=me(i);return c.length>0&&new RegExp("(^|\\s)"+o+"(\\s|$)").test(c)}function dt(i,o){if(i.classList!==void 0)for(var c=m(o),f=0,v=c.length;f<v;f++)i.classList.add(c[f]);else if(!Pt(i,o)){var E=me(i);jt(i,(E?E+" ":"")+o)}}function Ut(i,o){i.classList!==void 0?i.classList.remove(o):jt(i,g((" "+me(i)+" ").replace(" "+o+" "," ")))}function jt(i,o){i.className.baseVal===void 0?i.className=o:i.className.baseVal=o}function me(i){return i.correspondingElement&&(i=i.correspondingElement),i.className.baseVal===void 0?i.className:i.className.baseVal}function kt(i,o){"opacity"in i.style?i.style.opacity=o:"filter"in i.style&&ge(i,o)}function ge(i,o){var c=!1,f="DXImageTransform.Microsoft.Alpha";try{c=i.filters.item(f)}catch{if(o===1)return}o=Math.round(o*100),c?(c.Enabled=o!==100,c.Opacity=o):i.style.filter+=" progid:"+f+"(opacity="+o+")"}function Oe(i){for(var o=document.documentElement.style,c=0;c<i.length;c++)if(i[c]in o)return i[c];return!1}function Ee(i,o,c){var f=o||new Y(0,0);i.style[uo]=(rt.ie3d?"translate("+f.x+"px,"+f.y+"px)":"translate3d("+f.x+"px,"+f.y+"px,0)")+(c?" scale("+c+")":"")}function ae(i,o){i._leaflet_pos=o,rt.any3d?Ee(i,o):(i.style.left=o.x+"px",i.style.top=o.y+"px")}function Ge(i){return i._leaflet_pos||new Y(0,0)}var Wt,Ye,we;if("onselectstart"in document)Wt=function(){Qt(window,"selectstart",li)},Ye=function(){Ue(window,"selectstart",li)};else{var Ci=Oe(["userSelect","WebkitUserSelect","OUserSelect","MozUserSelect","msUserSelect"]);Wt=function(){if(Ci){var i=document.documentElement.style;we=i[Ci],i[Ci]="none"}},Ye=function(){Ci&&(document.documentElement.style[Ci]=we,we=void 0)}}function Qe(){Qt(window,"dragstart",li)}function Kn(){Ue(window,"dragstart",li)}var Pi,Yi;function be(i){for(;i.tabIndex===-1;)i=i.parentNode;i.style&&(We(),Pi=i,Yi=i.style.outlineStyle,i.style.outlineStyle="none",Qt(window,"keydown",We))}function We(){Pi&&(Pi.style.outlineStyle=Yi,Pi=void 0,Yi=void 0,Ue(window,"keydown",We))}function wi(i){do i=i.parentNode;while((!i.offsetWidth||!i.offsetHeight)&&i!==document.body);return i}function Ne(i){var o=i.getBoundingClientRect();return{x:o.width/i.offsetWidth||1,y:o.height/i.offsetHeight||1,boundingClientRect:o}}var Je={__proto__:null,TRANSFORM:uo,TRANSITION:bs,TRANSITION_END:fo,get:T,getStyle:z,create:X,remove:W,empty:K,toFront:bt,toBack:Vt,hasClass:Pt,addClass:dt,removeClass:Ut,setClass:jt,getClass:me,setOpacity:kt,testProp:Oe,setTransform:Ee,setPosition:ae,getPosition:Ge,get disableTextSelection(){return Wt},get enableTextSelection(){return Ye},disableImageDrag:Qe,enableImageDrag:Kn,preventOutline:be,restoreOutline:We,getSizedParentNode:wi,getScale:Ne};function Qt(i,o,c,f){if(o&&typeof o=="object")for(var v in o)Hh(i,v,o[v],c);else{o=m(o);for(var E=0,F=o.length;E<F;E++)Hh(i,o[E],c,f)}return this}var Ri="_leaflet_events";function Ue(i,o,c,f){if(arguments.length===1)Qd(i),delete i[Ri];else if(o&&typeof o=="object")for(var v in o)Wh(i,v,o[v],c);else if(o=m(o),arguments.length===2)Qd(i,function($){return A(o,$)!==-1});else for(var E=0,F=o.length;E<F;E++)Wh(i,o[E],c,f);return this}function Qd(i,o){for(var c in i[Ri]){var f=c.split(/\d/)[0];(!o||o(f))&&Wh(i,f,null,null,c)}}var Vh={mouseenter:"mouseover",mouseleave:"mouseout",wheel:!("onwheel"in window)&&"mousewheel"};function Hh(i,o,c,f){var v=o+l(c)+(f?"_"+l(f):"");if(i[Ri]&&i[Ri][v])return this;var E=function($){return c.call(f||i,$||window.event)},F=E;!rt.touchNative&&rt.pointer&&o.indexOf("touch")===0?E=Cn(i,o,E):rt.touch&&o==="dblclick"?E=tl(i,E):"addEventListener"in i?o==="touchstart"||o==="touchmove"||o==="wheel"||o==="mousewheel"?i.addEventListener(Vh[o]||o,E,rt.passiveEvents?{passive:!1}:!1):o==="mouseenter"||o==="mouseleave"?(E=function($){$=$||window.event,Zh(i,$)&&F($)},i.addEventListener(Vh[o],E,!1)):i.addEventListener(o,F,!1):i.attachEvent("on"+o,E),i[Ri]=i[Ri]||{},i[Ri][v]=E}function Wh(i,o,c,f,v){v=v||o+l(c)+(f?"_"+l(f):"");var E=i[Ri]&&i[Ri][v];if(!E)return this;!rt.touchNative&&rt.pointer&&o.indexOf("touch")===0?ho(i,o,E):rt.touch&&o==="dblclick"?Gh(i,E):"removeEventListener"in i?i.removeEventListener(Vh[o]||o,E,!1):i.detachEvent("on"+o,E),i[Ri][v]=null}function ws(i){return i.stopPropagation?i.stopPropagation():i.originalEvent?i.originalEvent._stopped=!0:i.cancelBubble=!0,this}function Xh(i){return Hh(i,"wheel",ws),this}function po(i){return Qt(i,"mousedown touchstart dblclick contextmenu",ws),i._leaflet_disable_click=!0,this}function li(i){return i.preventDefault?i.preventDefault():i.returnValue=!1,this}function Ts(i){return li(i),ws(i),this}function jd(i){if(i.composedPath)return i.composedPath();for(var o=[],c=i.target;c;)o.push(c),c=c.parentNode;return o}function tf(i,o){if(!o)return new Y(i.clientX,i.clientY);var c=Ne(o),f=c.boundingClientRect;return new Y((i.clientX-f.left)/c.x-o.clientLeft,(i.clientY-f.top)/c.y-o.clientTop)}var Lg=rt.linux&&rt.chrome?window.devicePixelRatio:rt.mac?window.devicePixelRatio*3:window.devicePixelRatio>0?2*window.devicePixelRatio:1;function ef(i){return rt.edge?i.wheelDeltaY/2:i.deltaY&&i.deltaMode===0?-i.deltaY/Lg:i.deltaY&&i.deltaMode===1?-i.deltaY*20:i.deltaY&&i.deltaMode===2?-i.deltaY*60:i.deltaX||i.deltaZ?0:i.wheelDelta?(i.wheelDeltaY||i.wheelDelta)/2:i.detail&&Math.abs(i.detail)<32765?-i.detail*20:i.detail?i.detail/-32765*60:0}function Zh(i,o){var c=o.relatedTarget;if(!c)return!0;try{for(;c&&c!==i;)c=c.parentNode}catch{return!1}return c!==i}var Ig={__proto__:null,on:Qt,off:Ue,stopPropagation:ws,disableScrollPropagation:Xh,disableClickPropagation:po,preventDefault:li,stop:Ts,getPropagationPath:jd,getMousePosition:tf,getWheelDelta:ef,isExternalTarget:Zh,addListener:Qt,removeListener:Ue},nf=et.extend({run:function(i,o,c,f){this.stop(),this._el=i,this._inProgress=!0,this._duration=c||.25,this._easeOutPower=1/Math.max(f||.5,.2),this._startPos=Ge(i),this._offset=o.subtract(this._startPos),this._startTime=+new Date,this.fire("start"),this._animate()},stop:function(){this._inProgress&&(this._step(!0),this._complete())},_animate:function(){this._animId=B(this._animate,this),this._step()},_step:function(i){var o=+new Date-this._startTime,c=this._duration*1e3;o<c?this._runFrame(this._easeOut(o/c),i):(this._runFrame(1),this._complete())},_runFrame:function(i,o){var c=this._startPos.add(this._offset.multiplyBy(i));o&&c._round(),ae(this._el,c),this.fire("step")},_complete:function(){D(this._animId),this._inProgress=!1,this.fire("end")},_easeOut:function(i){return 1-Math.pow(1-i,this._easeOutPower)}}),Ae=et.extend({options:{crs:Kt,center:void 0,zoom:void 0,minZoom:void 0,maxZoom:void 0,layers:[],maxBounds:void 0,renderer:void 0,zoomAnimation:!0,zoomAnimationThreshold:4,fadeAnimation:!0,markerZoomAnimation:!0,transform3DLimit:8388608,zoomSnap:1,zoomDelta:1,trackResize:!0},initialize:function(i,o){o=_(this,o),this._handlers=[],this._layers={},this._zoomBoundLayers={},this._sizeChanged=!0,this._initContainer(i),this._initLayout(),this._onResize=r(this._onResize,this),this._initEvents(),o.maxBounds&&this.setMaxBounds(o.maxBounds),o.zoom!==void 0&&(this._zoom=this._limitZoom(o.zoom)),o.center&&o.zoom!==void 0&&this.setView(Q(o.center),o.zoom,{reset:!0}),this.callInitHooks(),this._zoomAnimated=bs&&rt.any3d&&!rt.mobileOpera&&this.options.zoomAnimation,this._zoomAnimated&&(this._createAnimProxy(),Qt(this._proxy,fo,this._catchTransitionEnd,this)),this._addLayers(this.options.layers)},setView:function(i,o,c){if(o=o===void 0?this._zoom:this._limitZoom(o),i=this._limitCenter(Q(i),o,this.options.maxBounds),c=c||{},this._stop(),this._loaded&&!c.reset&&c!==!0){c.animate!==void 0&&(c.zoom=e({animate:c.animate},c.zoom),c.pan=e({animate:c.animate,duration:c.duration},c.pan));var f=this._zoom!==o?this._tryAnimatedZoom&&this._tryAnimatedZoom(i,o,c.zoom):this._tryAnimatedPan(i,c.pan);if(f)return clearTimeout(this._sizeTimer),this}return this._resetView(i,o,c.pan&&c.pan.noMoveStart),this},setZoom:function(i,o){return this._loaded?this.setView(this.getCenter(),i,{zoom:o}):(this._zoom=i,this)},zoomIn:function(i,o){return i=i||(rt.any3d?this.options.zoomDelta:1),this.setZoom(this._zoom+i,o)},zoomOut:function(i,o){return i=i||(rt.any3d?this.options.zoomDelta:1),this.setZoom(this._zoom-i,o)},setZoomAround:function(i,o,c){var f=this.getZoomScale(o),v=this.getSize().divideBy(2),E=i instanceof Y?i:this.latLngToContainerPoint(i),F=E.subtract(v).multiplyBy(1-1/f),$=this.containerPointToLatLng(v.add(F));return this.setView($,o,{zoom:c})},_getBoundsCenterZoom:function(i,o){o=o||{},i=i.getBounds?i.getBounds():St(i);var c=tt(o.paddingTopLeft||o.padding||[0,0]),f=tt(o.paddingBottomRight||o.padding||[0,0]),v=this.getBoundsZoom(i,!1,c.add(f));if(v=typeof o.maxZoom=="number"?Math.min(o.maxZoom,v):v,v===1/0)return{center:i.getCenter(),zoom:v};var E=f.subtract(c).divideBy(2),F=this.project(i.getSouthWest(),v),$=this.project(i.getNorthEast(),v),nt=this.unproject(F.add($).divideBy(2).add(E),v);return{center:nt,zoom:v}},fitBounds:function(i,o){if(i=St(i),!i.isValid())throw new Error("Bounds are not valid.");var c=this._getBoundsCenterZoom(i,o);return this.setView(c.center,c.zoom,o)},fitWorld:function(i){return this.fitBounds([[-90,-180],[90,180]],i)},panTo:function(i,o){return this.setView(i,this._zoom,{pan:o})},panBy:function(i,o){if(i=tt(i).round(),o=o||{},!i.x&&!i.y)return this.fire("moveend");if(o.animate!==!0&&!this.getSize().contains(i))return this._resetView(this.unproject(this.project(this.getCenter()).add(i)),this.getZoom()),this;if(this._panAnim||(this._panAnim=new nf,this._panAnim.on({step:this._onPanTransitionStep,end:this._onPanTransitionEnd},this)),o.noMoveStart||this.fire("movestart"),o.animate!==!1){dt(this._mapPane,"leaflet-pan-anim");var c=this._getMapPanePos().subtract(i).round();this._panAnim.run(this._mapPane,c,o.duration||.25,o.easeLinearity)}else this._rawPanBy(i),this.fire("move").fire("moveend");return this},flyTo:function(i,o,c){if(c=c||{},c.animate===!1||!rt.any3d)return this.setView(i,o,c);this._stop();var f=this.project(this.getCenter()),v=this.project(i),E=this.getSize(),F=this._zoom;i=Q(i),o=o===void 0?F:o;var $=Math.max(E.x,E.y),nt=$*this.getZoomScale(F,o),vt=v.distanceTo(f)||1,Ht=1.42,re=Ht*Ht;function ye(je){var dl=je?-1:1,y_=je?nt:$,M_=nt*nt-$*$+dl*re*re*vt*vt,S_=2*y_*re*vt,nu=M_/S_,Ff=Math.sqrt(nu*nu+1)-nu,b_=Ff<1e-9?-18:Math.log(Ff);return b_}function _i(je){return(Math.exp(je)-Math.exp(-je))/2}function ri(je){return(Math.exp(je)+Math.exp(-je))/2}function Gi(je){return _i(je)/ri(je)}var Ti=ye(0);function cr(je){return $*(ri(Ti)/ri(Ti+Ht*je))}function g_(je){return $*(ri(Ti)*Gi(Ti+Ht*je)-_i(Ti))/re}function __(je){return 1-Math.pow(1-je,1.5)}var v_=Date.now(),Of=(ye(1)-Ti)/Ht,x_=c.duration?1e3*c.duration:1e3*Of*.8;function Uf(){var je=(Date.now()-v_)/x_,dl=__(je)*Of;je<=1?(this._flyToFrame=B(Uf,this),this._move(this.unproject(f.add(v.subtract(f).multiplyBy(g_(dl)/vt)),F),this.getScaleZoom($/cr(dl),F),{flyTo:!0})):this._move(i,o)._moveEnd(!0)}return this._moveStart(!0,c.noMoveStart),Uf.call(this),this},flyToBounds:function(i,o){var c=this._getBoundsCenterZoom(i,o);return this.flyTo(c.center,c.zoom,o)},setMaxBounds:function(i){return i=St(i),this.listens("moveend",this._panInsideMaxBounds)&&this.off("moveend",this._panInsideMaxBounds),i.isValid()?(this.options.maxBounds=i,this._loaded&&this._panInsideMaxBounds(),this.on("moveend",this._panInsideMaxBounds)):(this.options.maxBounds=null,this)},setMinZoom:function(i){var o=this.options.minZoom;return this.options.minZoom=i,this._loaded&&o!==i&&(this.fire("zoomlevelschange"),this.getZoom()<this.options.minZoom)?this.setZoom(i):this},setMaxZoom:function(i){var o=this.options.maxZoom;return this.options.maxZoom=i,this._loaded&&o!==i&&(this.fire("zoomlevelschange"),this.getZoom()>this.options.maxZoom)?this.setZoom(i):this},panInsideBounds:function(i,o){this._enforcingBounds=!0;var c=this.getCenter(),f=this._limitCenter(c,this._zoom,St(i));return c.equals(f)||this.panTo(f,o),this._enforcingBounds=!1,this},panInside:function(i,o){o=o||{};var c=tt(o.paddingTopLeft||o.padding||[0,0]),f=tt(o.paddingBottomRight||o.padding||[0,0]),v=this.project(this.getCenter()),E=this.project(i),F=this.getPixelBounds(),$=ct([F.min.add(c),F.max.subtract(f)]),nt=$.getSize();if(!$.contains(E)){this._enforcingBounds=!0;var vt=E.subtract($.getCenter()),Ht=$.extend(E).getSize().subtract(nt);v.x+=vt.x<0?-Ht.x:Ht.x,v.y+=vt.y<0?-Ht.y:Ht.y,this.panTo(this.unproject(v),o),this._enforcingBounds=!1}return this},invalidateSize:function(i){if(!this._loaded)return this;i=e({animate:!1,pan:!0},i===!0?{animate:!0}:i);var o=this.getSize();this._sizeChanged=!0,this._lastCenter=null;var c=this.getSize(),f=o.divideBy(2).round(),v=c.divideBy(2).round(),E=f.subtract(v);return!E.x&&!E.y?this:(i.animate&&i.pan?this.panBy(E):(i.pan&&this._rawPanBy(E),this.fire("move"),i.debounceMoveend?(clearTimeout(this._sizeTimer),this._sizeTimer=setTimeout(r(this.fire,this,"moveend"),200)):this.fire("moveend")),this.fire("resize",{oldSize:o,newSize:c}))},stop:function(){return this.setZoom(this._limitZoom(this._zoom)),this.options.zoomSnap||this.fire("viewreset"),this._stop()},locate:function(i){if(i=this._locateOptions=e({timeout:1e4,watch:!1},i),!("geolocation"in navigator))return this._handleGeolocationError({code:0,message:"Geolocation not supported."}),this;var o=r(this._handleGeolocationResponse,this),c=r(this._handleGeolocationError,this);return i.watch?this._locationWatchId=navigator.geolocation.watchPosition(o,c,i):navigator.geolocation.getCurrentPosition(o,c,i),this},stopLocate:function(){return navigator.geolocation&&navigator.geolocation.clearWatch&&navigator.geolocation.clearWatch(this._locationWatchId),this._locateOptions&&(this._locateOptions.setView=!1),this},_handleGeolocationError:function(i){if(this._container._leaflet_id){var o=i.code,c=i.message||(o===1?"permission denied":o===2?"position unavailable":"timeout");this._locateOptions.setView&&!this._loaded&&this.fitWorld(),this.fire("locationerror",{code:o,message:"Geolocation error: "+c+"."})}},_handleGeolocationResponse:function(i){if(this._container._leaflet_id){var o=i.coords.latitude,c=i.coords.longitude,f=new Bt(o,c),v=f.toBounds(i.coords.accuracy*2),E=this._locateOptions;if(E.setView){var F=this.getBoundsZoom(v);this.setView(f,E.maxZoom?Math.min(F,E.maxZoom):F)}var $={latlng:f,bounds:v,timestamp:i.timestamp};for(var nt in i.coords)typeof i.coords[nt]=="number"&&($[nt]=i.coords[nt]);this.fire("locationfound",$)}},addHandler:function(i,o){if(!o)return this;var c=this[i]=new o(this);return this._handlers.push(c),this.options[i]&&c.enable(),this},remove:function(){if(this._initEvents(!0),this.options.maxBounds&&this.off("moveend",this._panInsideMaxBounds),this._containerId!==this._container._leaflet_id)throw new Error("Map container is being reused by another instance");try{delete this._container._leaflet_id,delete this._containerId}catch{this._container._leaflet_id=void 0,this._containerId=void 0}this._locationWatchId!==void 0&&this.stopLocate(),this._stop(),W(this._mapPane),this._clearControlPos&&this._clearControlPos(),this._resizeRequest&&(D(this._resizeRequest),this._resizeRequest=null),this._clearHandlers(),this._loaded&&this.fire("unload");var i;for(i in this._layers)this._layers[i].remove();for(i in this._panes)W(this._panes[i]);return this._layers=[],this._panes=[],delete this._mapPane,delete this._renderer,this},createPane:function(i,o){var c="leaflet-pane"+(i?" leaflet-"+i.replace("Pane","")+"-pane":""),f=X("div",c,o||this._mapPane);return i&&(this._panes[i]=f),f},getCenter:function(){return this._checkIfLoaded(),this._lastCenter&&!this._moved()?this._lastCenter.clone():this.layerPointToLatLng(this._getCenterLayerPoint())},getZoom:function(){return this._zoom},getBounds:function(){var i=this.getPixelBounds(),o=this.unproject(i.getBottomLeft()),c=this.unproject(i.getTopRight());return new xt(o,c)},getMinZoom:function(){return this.options.minZoom===void 0?this._layersMinZoom||0:this.options.minZoom},getMaxZoom:function(){return this.options.maxZoom===void 0?this._layersMaxZoom===void 0?1/0:this._layersMaxZoom:this.options.maxZoom},getBoundsZoom:function(i,o,c){i=St(i),c=tt(c||[0,0]);var f=this.getZoom()||0,v=this.getMinZoom(),E=this.getMaxZoom(),F=i.getNorthWest(),$=i.getSouthEast(),nt=this.getSize().subtract(c),vt=ct(this.project($,f),this.project(F,f)).getSize(),Ht=rt.any3d?this.options.zoomSnap:1,re=nt.x/vt.x,ye=nt.y/vt.y,_i=o?Math.max(re,ye):Math.min(re,ye);return f=this.getScaleZoom(_i,f),Ht&&(f=Math.round(f/(Ht/100))*(Ht/100),f=o?Math.ceil(f/Ht)*Ht:Math.floor(f/Ht)*Ht),Math.max(v,Math.min(E,f))},getSize:function(){return(!this._size||this._sizeChanged)&&(this._size=new Y(this._container.clientWidth||0,this._container.clientHeight||0),this._sizeChanged=!1),this._size.clone()},getPixelBounds:function(i,o){var c=this._getTopLeftPoint(i,o);return new j(c,c.add(this.getSize()))},getPixelOrigin:function(){return this._checkIfLoaded(),this._pixelOrigin},getPixelWorldBounds:function(i){return this.options.crs.getProjectedBounds(i===void 0?this.getZoom():i)},getPane:function(i){return typeof i=="string"?this._panes[i]:i},getPanes:function(){return this._panes},getContainer:function(){return this._container},getZoomScale:function(i,o){var c=this.options.crs;return o=o===void 0?this._zoom:o,c.scale(i)/c.scale(o)},getScaleZoom:function(i,o){var c=this.options.crs;o=o===void 0?this._zoom:o;var f=c.zoom(i*c.scale(o));return isNaN(f)?1/0:f},project:function(i,o){return o=o===void 0?this._zoom:o,this.options.crs.latLngToPoint(Q(i),o)},unproject:function(i,o){return o=o===void 0?this._zoom:o,this.options.crs.pointToLatLng(tt(i),o)},layerPointToLatLng:function(i){var o=tt(i).add(this.getPixelOrigin());return this.unproject(o)},latLngToLayerPoint:function(i){var o=this.project(Q(i))._round();return o._subtract(this.getPixelOrigin())},wrapLatLng:function(i){return this.options.crs.wrapLatLng(Q(i))},wrapLatLngBounds:function(i){return this.options.crs.wrapLatLngBounds(St(i))},distance:function(i,o){return this.options.crs.distance(Q(i),Q(o))},containerPointToLayerPoint:function(i){return tt(i).subtract(this._getMapPanePos())},layerPointToContainerPoint:function(i){return tt(i).add(this._getMapPanePos())},containerPointToLatLng:function(i){var o=this.containerPointToLayerPoint(tt(i));return this.layerPointToLatLng(o)},latLngToContainerPoint:function(i){return this.layerPointToContainerPoint(this.latLngToLayerPoint(Q(i)))},mouseEventToContainerPoint:function(i){return tf(i,this._container)},mouseEventToLayerPoint:function(i){return this.containerPointToLayerPoint(this.mouseEventToContainerPoint(i))},mouseEventToLatLng:function(i){return this.layerPointToLatLng(this.mouseEventToLayerPoint(i))},_initContainer:function(i){var o=this._container=T(i);if(o){if(o._leaflet_id)throw new Error("Map container is already initialized.")}else throw new Error("Map container not found.");Qt(o,"scroll",this._onScroll,this),this._containerId=l(o)},_initLayout:function(){var i=this._container;this._fadeAnimated=this.options.fadeAnimation&&rt.any3d,dt(i,"leaflet-container"+(rt.touch?" leaflet-touch":"")+(rt.retina?" leaflet-retina":"")+(rt.ielt9?" leaflet-oldie":"")+(rt.safari?" leaflet-safari":"")+(this._fadeAnimated?" leaflet-fade-anim":""));var o=z(i,"position");o!=="absolute"&&o!=="relative"&&o!=="fixed"&&o!=="sticky"&&(i.style.position="relative"),this._initPanes(),this._initControlPos&&this._initControlPos()},_initPanes:function(){var i=this._panes={};this._paneRenderers={},this._mapPane=this.createPane("mapPane",this._container),ae(this._mapPane,new Y(0,0)),this.createPane("tilePane"),this.createPane("overlayPane"),this.createPane("shadowPane"),this.createPane("markerPane"),this.createPane("tooltipPane"),this.createPane("popupPane"),this.options.markerZoomAnimation||(dt(i.markerPane,"leaflet-zoom-hide"),dt(i.shadowPane,"leaflet-zoom-hide"))},_resetView:function(i,o,c){ae(this._mapPane,new Y(0,0));var f=!this._loaded;this._loaded=!0,o=this._limitZoom(o),this.fire("viewprereset");var v=this._zoom!==o;this._moveStart(v,c)._move(i,o)._moveEnd(v),this.fire("viewreset"),f&&this.fire("load")},_moveStart:function(i,o){return i&&this.fire("zoomstart"),o||this.fire("movestart"),this},_move:function(i,o,c,f){o===void 0&&(o=this._zoom);var v=this._zoom!==o;return this._zoom=o,this._lastCenter=i,this._pixelOrigin=this._getNewPixelOrigin(i),f?c&&c.pinch&&this.fire("zoom",c):((v||c&&c.pinch)&&this.fire("zoom",c),this.fire("move",c)),this},_moveEnd:function(i){return i&&this.fire("zoomend"),this.fire("moveend")},_stop:function(){return D(this._flyToFrame),this._panAnim&&this._panAnim.stop(),this},_rawPanBy:function(i){ae(this._mapPane,this._getMapPanePos().subtract(i))},_getZoomSpan:function(){return this.getMaxZoom()-this.getMinZoom()},_panInsideMaxBounds:function(){this._enforcingBounds||this.panInsideBounds(this.options.maxBounds)},_checkIfLoaded:function(){if(!this._loaded)throw new Error("Set map center and zoom first.")},_initEvents:function(i){this._targets={},this._targets[l(this._container)]=this;var o=i?Ue:Qt;o(this._container,"click dblclick mousedown mouseup mouseover mouseout mousemove contextmenu keypress keydown keyup",this._handleDOMEvent,this),this.options.trackResize&&o(window,"resize",this._onResize,this),rt.any3d&&this.options.transform3DLimit&&(i?this.off:this.on).call(this,"moveend",this._onMoveEnd)},_onResize:function(){D(this._resizeRequest),this._resizeRequest=B(function(){this.invalidateSize({debounceMoveend:!0})},this)},_onScroll:function(){this._container.scrollTop=0,this._container.scrollLeft=0},_onMoveEnd:function(){var i=this._getMapPanePos();Math.max(Math.abs(i.x),Math.abs(i.y))>=this.options.transform3DLimit&&this._resetView(this.getCenter(),this.getZoom())},_findEventTargets:function(i,o){for(var c=[],f,v=o==="mouseout"||o==="mouseover",E=i.target||i.srcElement,F=!1;E;){if(f=this._targets[l(E)],f&&(o==="click"||o==="preclick")&&this._draggableMoved(f)){F=!0;break}if(f&&f.listens(o,!0)&&(v&&!Zh(E,i)||(c.push(f),v))||E===this._container)break;E=E.parentNode}return!c.length&&!F&&!v&&this.listens(o,!0)&&(c=[this]),c},_isClickDisabled:function(i){for(;i&&i!==this._container;){if(i._leaflet_disable_click)return!0;i=i.parentNode}},_handleDOMEvent:function(i){var o=i.target||i.srcElement;if(!(!this._loaded||o._leaflet_disable_events||i.type==="click"&&this._isClickDisabled(o))){var c=i.type;c==="mousedown"&&be(o),this._fireDOMEvent(i,c)}},_mouseEvents:["click","dblclick","mouseover","mouseout","contextmenu"],_fireDOMEvent:function(i,o,c){if(i.type==="click"){var f=e({},i);f.type="preclick",this._fireDOMEvent(f,f.type,c)}var v=this._findEventTargets(i,o);if(c){for(var E=[],F=0;F<c.length;F++)c[F].listens(o,!0)&&E.push(c[F]);v=E.concat(v)}if(v.length){o==="contextmenu"&&li(i);var $=v[0],nt={originalEvent:i};if(i.type!=="keypress"&&i.type!=="keydown"&&i.type!=="keyup"){var vt=$.getLatLng&&(!$._radius||$._radius<=10);nt.containerPoint=vt?this.latLngToContainerPoint($.getLatLng()):this.mouseEventToContainerPoint(i),nt.layerPoint=this.containerPointToLayerPoint(nt.containerPoint),nt.latlng=vt?$.getLatLng():this.layerPointToLatLng(nt.layerPoint)}for(F=0;F<v.length;F++)if(v[F].fire(o,nt,!0),nt.originalEvent._stopped||v[F].options.bubblingMouseEvents===!1&&A(this._mouseEvents,o)!==-1)return}},_draggableMoved:function(i){return i=i.dragging&&i.dragging.enabled()?i:this,i.dragging&&i.dragging.moved()||this.boxZoom&&this.boxZoom.moved()},_clearHandlers:function(){for(var i=0,o=this._handlers.length;i<o;i++)this._handlers[i].disable()},whenReady:function(i,o){return this._loaded?i.call(o||this,{target:this}):this.on("load",i,o),this},_getMapPanePos:function(){return Ge(this._mapPane)||new Y(0,0)},_moved:function(){var i=this._getMapPanePos();return i&&!i.equals([0,0])},_getTopLeftPoint:function(i,o){var c=i&&o!==void 0?this._getNewPixelOrigin(i,o):this.getPixelOrigin();return c.subtract(this._getMapPanePos())},_getNewPixelOrigin:function(i,o){var c=this.getSize()._divideBy(2);return this.project(i,o)._subtract(c)._add(this._getMapPanePos())._round()},_latLngToNewLayerPoint:function(i,o,c){var f=this._getNewPixelOrigin(c,o);return this.project(i,o)._subtract(f)},_latLngBoundsToNewLayerBounds:function(i,o,c){var f=this._getNewPixelOrigin(c,o);return ct([this.project(i.getSouthWest(),o)._subtract(f),this.project(i.getNorthWest(),o)._subtract(f),this.project(i.getSouthEast(),o)._subtract(f),this.project(i.getNorthEast(),o)._subtract(f)])},_getCenterLayerPoint:function(){return this.containerPointToLayerPoint(this.getSize()._divideBy(2))},_getCenterOffset:function(i){return this.latLngToLayerPoint(i).subtract(this._getCenterLayerPoint())},_limitCenter:function(i,o,c){if(!c)return i;var f=this.project(i,o),v=this.getSize().divideBy(2),E=new j(f.subtract(v),f.add(v)),F=this._getBoundsOffset(E,c,o);return Math.abs(F.x)<=1&&Math.abs(F.y)<=1?i:this.unproject(f.add(F),o)},_limitOffset:function(i,o){if(!o)return i;var c=this.getPixelBounds(),f=new j(c.min.add(i),c.max.add(i));return i.add(this._getBoundsOffset(f,o))},_getBoundsOffset:function(i,o,c){var f=ct(this.project(o.getNorthEast(),c),this.project(o.getSouthWest(),c)),v=f.min.subtract(i.min),E=f.max.subtract(i.max),F=this._rebound(v.x,-E.x),$=this._rebound(v.y,-E.y);return new Y(F,$)},_rebound:function(i,o){return i+o>0?Math.round(i-o)/2:Math.max(0,Math.ceil(i))-Math.max(0,Math.floor(o))},_limitZoom:function(i){var o=this.getMinZoom(),c=this.getMaxZoom(),f=rt.any3d?this.options.zoomSnap:1;return f&&(i=Math.round(i/f)*f),Math.max(o,Math.min(c,i))},_onPanTransitionStep:function(){this.fire("move")},_onPanTransitionEnd:function(){Ut(this._mapPane,"leaflet-pan-anim"),this.fire("moveend")},_tryAnimatedPan:function(i,o){var c=this._getCenterOffset(i)._trunc();return(o&&o.animate)!==!0&&!this.getSize().contains(c)?!1:(this.panBy(c,o),!0)},_createAnimProxy:function(){var i=this._proxy=X("div","leaflet-proxy leaflet-zoom-animated");this._panes.mapPane.appendChild(i),this.on("zoomanim",function(o){var c=uo,f=this._proxy.style[c];Ee(this._proxy,this.project(o.center,o.zoom),this.getZoomScale(o.zoom,1)),f===this._proxy.style[c]&&this._animatingZoom&&this._onZoomTransitionEnd()},this),this.on("load moveend",this._animMoveEnd,this),this._on("unload",this._destroyAnimProxy,this)},_destroyAnimProxy:function(){W(this._proxy),this.off("load moveend",this._animMoveEnd,this),delete this._proxy},_animMoveEnd:function(){var i=this.getCenter(),o=this.getZoom();Ee(this._proxy,this.project(i,o),this.getZoomScale(o,1))},_catchTransitionEnd:function(i){this._animatingZoom&&i.propertyName.indexOf("transform")>=0&&this._onZoomTransitionEnd()},_nothingToAnimate:function(){return!this._container.getElementsByClassName("leaflet-zoom-animated").length},_tryAnimatedZoom:function(i,o,c){if(this._animatingZoom)return!0;if(c=c||{},!this._zoomAnimated||c.animate===!1||this._nothingToAnimate()||Math.abs(o-this._zoom)>this.options.zoomAnimationThreshold)return!1;var f=this.getZoomScale(o),v=this._getCenterOffset(i)._divideBy(1-1/f);return c.animate!==!0&&!this.getSize().contains(v)?!1:(B(function(){this._moveStart(!0,c.noMoveStart||!1)._animateZoom(i,o,!0)},this),!0)},_animateZoom:function(i,o,c,f){this._mapPane&&(c&&(this._animatingZoom=!0,this._animateToCenter=i,this._animateToZoom=o,dt(this._mapPane,"leaflet-zoom-anim")),this.fire("zoomanim",{center:i,zoom:o,noUpdate:f}),this._tempFireZoomEvent||(this._tempFireZoomEvent=this._zoom!==this._animateToZoom),this._move(this._animateToCenter,this._animateToZoom,void 0,!0),setTimeout(r(this._onZoomTransitionEnd,this),250))},_onZoomTransitionEnd:function(){this._animatingZoom&&(this._mapPane&&Ut(this._mapPane,"leaflet-zoom-anim"),this._animatingZoom=!1,this._move(this._animateToCenter,this._animateToZoom,void 0,!0),this._tempFireZoomEvent&&this.fire("zoom"),delete this._tempFireZoomEvent,this.fire("move"),this._moveEnd(!0))}});function Ng(i,o){return new Ae(i,o)}var Ji=Z.extend({options:{position:"topright"},initialize:function(i){_(this,i)},getPosition:function(){return this.options.position},setPosition:function(i){var o=this._map;return o&&o.removeControl(this),this.options.position=i,o&&o.addControl(this),this},getContainer:function(){return this._container},addTo:function(i){this.remove(),this._map=i;var o=this._container=this.onAdd(i),c=this.getPosition(),f=i._controlCorners[c];return dt(o,"leaflet-control"),c.indexOf("bottom")!==-1?f.insertBefore(o,f.firstChild):f.appendChild(o),this._map.on("unload",this.remove,this),this},remove:function(){return this._map?(W(this._container),this.onRemove&&this.onRemove(this._map),this._map.off("unload",this.remove,this),this._map=null,this):this},_refocusOnMap:function(i){this._map&&i&&i.screenX>0&&i.screenY>0&&this._map.getContainer().focus()}}),mo=function(i){return new Ji(i)};Ae.include({addControl:function(i){return i.addTo(this),this},removeControl:function(i){return i.remove(),this},_initControlPos:function(){var i=this._controlCorners={},o="leaflet-",c=this._controlContainer=X("div",o+"control-container",this._container);function f(v,E){var F=o+v+" "+o+E;i[v+E]=X("div",F,c)}f("top","left"),f("top","right"),f("bottom","left"),f("bottom","right")},_clearControlPos:function(){for(var i in this._controlCorners)W(this._controlCorners[i]);W(this._controlContainer),delete this._controlCorners,delete this._controlContainer}});var sf=Ji.extend({options:{collapsed:!0,position:"topright",autoZIndex:!0,hideSingleBase:!1,sortLayers:!1,sortFunction:function(i,o,c,f){return c<f?-1:f<c?1:0}},initialize:function(i,o,c){_(this,c),this._layerControlInputs=[],this._layers=[],this._lastZIndex=0,this._handlingClick=!1,this._preventClick=!1;for(var f in i)this._addLayer(i[f],f);for(f in o)this._addLayer(o[f],f,!0)},onAdd:function(i){this._initLayout(),this._update(),this._map=i,i.on("zoomend",this._checkDisabledLayers,this);for(var o=0;o<this._layers.length;o++)this._layers[o].layer.on("add remove",this._onLayerChange,this);return this._container},addTo:function(i){return Ji.prototype.addTo.call(this,i),this._expandIfNotCollapsed()},onRemove:function(){this._map.off("zoomend",this._checkDisabledLayers,this);for(var i=0;i<this._layers.length;i++)this._layers[i].layer.off("add remove",this._onLayerChange,this)},addBaseLayer:function(i,o){return this._addLayer(i,o),this._map?this._update():this},addOverlay:function(i,o){return this._addLayer(i,o,!0),this._map?this._update():this},removeLayer:function(i){i.off("add remove",this._onLayerChange,this);var o=this._getLayer(l(i));return o&&this._layers.splice(this._layers.indexOf(o),1),this._map?this._update():this},expand:function(){dt(this._container,"leaflet-control-layers-expanded"),this._section.style.height=null;var i=this._map.getSize().y-(this._container.offsetTop+50);return i<this._section.clientHeight?(dt(this._section,"leaflet-control-layers-scrollbar"),this._section.style.height=i+"px"):Ut(this._section,"leaflet-control-layers-scrollbar"),this._checkDisabledLayers(),this},collapse:function(){return Ut(this._container,"leaflet-control-layers-expanded"),this},_initLayout:function(){var i="leaflet-control-layers",o=this._container=X("div",i),c=this.options.collapsed;o.setAttribute("aria-haspopup",!0),po(o),Xh(o);var f=this._section=X("section",i+"-list");c&&(this._map.on("click",this.collapse,this),Qt(o,{mouseenter:this._expandSafely,mouseleave:this.collapse},this));var v=this._layersLink=X("a",i+"-toggle",o);v.href="#",v.title="Layers",v.setAttribute("role","button"),Qt(v,{keydown:function(E){E.keyCode===13&&this._expandSafely()},click:function(E){li(E),this._expandSafely()}},this),c||this.expand(),this._baseLayersList=X("div",i+"-base",f),this._separator=X("div",i+"-separator",f),this._overlaysList=X("div",i+"-overlays",f),o.appendChild(f)},_getLayer:function(i){for(var o=0;o<this._layers.length;o++)if(this._layers[o]&&l(this._layers[o].layer)===i)return this._layers[o]},_addLayer:function(i,o,c){this._map&&i.on("add remove",this._onLayerChange,this),this._layers.push({layer:i,name:o,overlay:c}),this.options.sortLayers&&this._layers.sort(r(function(f,v){return this.options.sortFunction(f.layer,v.layer,f.name,v.name)},this)),this.options.autoZIndex&&i.setZIndex&&(this._lastZIndex++,i.setZIndex(this._lastZIndex)),this._expandIfNotCollapsed()},_update:function(){if(!this._container)return this;K(this._baseLayersList),K(this._overlaysList),this._layerControlInputs=[];var i,o,c,f,v=0;for(c=0;c<this._layers.length;c++)f=this._layers[c],this._addItem(f),o=o||f.overlay,i=i||!f.overlay,v+=f.overlay?0:1;return this.options.hideSingleBase&&(i=i&&v>1,this._baseLayersList.style.display=i?"":"none"),this._separator.style.display=o&&i?"":"none",this},_onLayerChange:function(i){this._handlingClick||this._update();var o=this._getLayer(l(i.target)),c=o.overlay?i.type==="add"?"overlayadd":"overlayremove":i.type==="add"?"baselayerchange":null;c&&this._map.fire(c,o)},_createRadioElement:function(i,o){var c='<input type="radio" class="leaflet-control-layers-selector" name="'+i+'"'+(o?' checked="checked"':"")+"/>",f=document.createElement("div");return f.innerHTML=c,f.firstChild},_addItem:function(i){var o=document.createElement("label"),c=this._map.hasLayer(i.layer),f;i.overlay?(f=document.createElement("input"),f.type="checkbox",f.className="leaflet-control-layers-selector",f.defaultChecked=c):f=this._createRadioElement("leaflet-base-layers_"+l(this),c),this._layerControlInputs.push(f),f.layerId=l(i.layer),Qt(f,"click",this._onInputClick,this);var v=document.createElement("span");v.innerHTML=" "+i.name;var E=document.createElement("span");o.appendChild(E),E.appendChild(f),E.appendChild(v);var F=i.overlay?this._overlaysList:this._baseLayersList;return F.appendChild(o),this._checkDisabledLayers(),o},_onInputClick:function(){if(!this._preventClick){var i=this._layerControlInputs,o,c,f=[],v=[];this._handlingClick=!0;for(var E=i.length-1;E>=0;E--)o=i[E],c=this._getLayer(o.layerId).layer,o.checked?f.push(c):o.checked||v.push(c);for(E=0;E<v.length;E++)this._map.hasLayer(v[E])&&this._map.removeLayer(v[E]);for(E=0;E<f.length;E++)this._map.hasLayer(f[E])||this._map.addLayer(f[E]);this._handlingClick=!1,this._refocusOnMap()}},_checkDisabledLayers:function(){for(var i=this._layerControlInputs,o,c,f=this._map.getZoom(),v=i.length-1;v>=0;v--)o=i[v],c=this._getLayer(o.layerId).layer,o.disabled=c.options.minZoom!==void 0&&f<c.options.minZoom||c.options.maxZoom!==void 0&&f>c.options.maxZoom},_expandIfNotCollapsed:function(){return this._map&&!this.options.collapsed&&this.expand(),this},_expandSafely:function(){var i=this._section;this._preventClick=!0,Qt(i,"click",li),this.expand();var o=this;setTimeout(function(){Ue(i,"click",li),o._preventClick=!1})}}),Dg=function(i,o,c){return new sf(i,o,c)},qh=Ji.extend({options:{position:"topleft",zoomInText:'<span aria-hidden="true">+</span>',zoomInTitle:"Zoom in",zoomOutText:'<span aria-hidden="true">&#x2212;</span>',zoomOutTitle:"Zoom out"},onAdd:function(i){var o="leaflet-control-zoom",c=X("div",o+" leaflet-bar"),f=this.options;return this._zoomInButton=this._createButton(f.zoomInText,f.zoomInTitle,o+"-in",c,this._zoomIn),this._zoomOutButton=this._createButton(f.zoomOutText,f.zoomOutTitle,o+"-out",c,this._zoomOut),this._updateDisabled(),i.on("zoomend zoomlevelschange",this._updateDisabled,this),c},onRemove:function(i){i.off("zoomend zoomlevelschange",this._updateDisabled,this)},disable:function(){return this._disabled=!0,this._updateDisabled(),this},enable:function(){return this._disabled=!1,this._updateDisabled(),this},_zoomIn:function(i){!this._disabled&&this._map._zoom<this._map.getMaxZoom()&&this._map.zoomIn(this._map.options.zoomDelta*(i.shiftKey?3:1))},_zoomOut:function(i){!this._disabled&&this._map._zoom>this._map.getMinZoom()&&this._map.zoomOut(this._map.options.zoomDelta*(i.shiftKey?3:1))},_createButton:function(i,o,c,f,v){var E=X("a",c,f);return E.innerHTML=i,E.href="#",E.title=o,E.setAttribute("role","button"),E.setAttribute("aria-label",o),po(E),Qt(E,"click",Ts),Qt(E,"click",v,this),Qt(E,"click",this._refocusOnMap,this),E},_updateDisabled:function(){var i=this._map,o="leaflet-disabled";Ut(this._zoomInButton,o),Ut(this._zoomOutButton,o),this._zoomInButton.setAttribute("aria-disabled","false"),this._zoomOutButton.setAttribute("aria-disabled","false"),(this._disabled||i._zoom===i.getMinZoom())&&(dt(this._zoomOutButton,o),this._zoomOutButton.setAttribute("aria-disabled","true")),(this._disabled||i._zoom===i.getMaxZoom())&&(dt(this._zoomInButton,o),this._zoomInButton.setAttribute("aria-disabled","true"))}});Ae.mergeOptions({zoomControl:!0}),Ae.addInitHook(function(){this.options.zoomControl&&(this.zoomControl=new qh,this.addControl(this.zoomControl))});var Og=function(i){return new qh(i)},rf=Ji.extend({options:{position:"bottomleft",maxWidth:100,metric:!0,imperial:!0},onAdd:function(i){var o="leaflet-control-scale",c=X("div",o),f=this.options;return this._addScales(f,o+"-line",c),i.on(f.updateWhenIdle?"moveend":"move",this._update,this),i.whenReady(this._update,this),c},onRemove:function(i){i.off(this.options.updateWhenIdle?"moveend":"move",this._update,this)},_addScales:function(i,o,c){i.metric&&(this._mScale=X("div",o,c)),i.imperial&&(this._iScale=X("div",o,c))},_update:function(){var i=this._map,o=i.getSize().y/2,c=i.distance(i.containerPointToLatLng([0,o]),i.containerPointToLatLng([this.options.maxWidth,o]));this._updateScales(c)},_updateScales:function(i){this.options.metric&&i&&this._updateMetric(i),this.options.imperial&&i&&this._updateImperial(i)},_updateMetric:function(i){var o=this._getRoundNum(i),c=o<1e3?o+" m":o/1e3+" km";this._updateScale(this._mScale,c,o/i)},_updateImperial:function(i){var o=i*3.2808399,c,f,v;o>5280?(c=o/5280,f=this._getRoundNum(c),this._updateScale(this._iScale,f+" mi",f/c)):(v=this._getRoundNum(o),this._updateScale(this._iScale,v+" ft",v/o))},_updateScale:function(i,o,c){i.style.width=Math.round(this.options.maxWidth*c)+"px",i.innerHTML=o},_getRoundNum:function(i){var o=Math.pow(10,(Math.floor(i)+"").length-1),c=i/o;return c=c>=10?10:c>=5?5:c>=3?3:c>=2?2:1,o*c}}),Ug=function(i){return new rf(i)},Fg='<svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="12" height="8" viewBox="0 0 12 8" class="leaflet-attribution-flag"><path fill="#4C7BE1" d="M0 0h12v4H0z"/><path fill="#FFD500" d="M0 4h12v3H0z"/><path fill="#E0BC00" d="M0 7h12v1H0z"/></svg>',Yh=Ji.extend({options:{position:"bottomright",prefix:'<a href="https://leafletjs.com" title="A JavaScript library for interactive maps">'+(rt.inlineSvg?Fg+" ":"")+"Leaflet</a>"},initialize:function(i){_(this,i),this._attributions={}},onAdd:function(i){i.attributionControl=this,this._container=X("div","leaflet-control-attribution"),po(this._container);for(var o in i._layers)i._layers[o].getAttribution&&this.addAttribution(i._layers[o].getAttribution());return this._update(),i.on("layeradd",this._addAttribution,this),this._container},onRemove:function(i){i.off("layeradd",this._addAttribution,this)},_addAttribution:function(i){i.layer.getAttribution&&(this.addAttribution(i.layer.getAttribution()),i.layer.once("remove",function(){this.removeAttribution(i.layer.getAttribution())},this))},setPrefix:function(i){return this.options.prefix=i,this._update(),this},addAttribution:function(i){return i?(this._attributions[i]||(this._attributions[i]=0),this._attributions[i]++,this._update(),this):this},removeAttribution:function(i){return i?(this._attributions[i]&&(this._attributions[i]--,this._update()),this):this},_update:function(){if(this._map){var i=[];for(var o in this._attributions)this._attributions[o]&&i.push(o);var c=[];this.options.prefix&&c.push(this.options.prefix),i.length&&c.push(i.join(", ")),this._container.innerHTML=c.join(' <span aria-hidden="true">|</span> ')}}});Ae.mergeOptions({attributionControl:!0}),Ae.addInitHook(function(){this.options.attributionControl&&new Yh().addTo(this)});var Bg=function(i){return new Yh(i)};Ji.Layers=sf,Ji.Zoom=qh,Ji.Scale=rf,Ji.Attribution=Yh,mo.layers=Dg,mo.zoom=Og,mo.scale=Ug,mo.attribution=Bg;var hn=Z.extend({initialize:function(i){this._map=i},enable:function(){return this._enabled?this:(this._enabled=!0,this.addHooks(),this)},disable:function(){return this._enabled?(this._enabled=!1,this.removeHooks(),this):this},enabled:function(){return!!this._enabled}});hn.addTo=function(i,o){return i.addHandler(o,this),this};var zg={Events:q},of=rt.touch?"touchstart mousedown":"mousedown",$n=et.extend({options:{clickTolerance:3},initialize:function(i,o,c,f){_(this,f),this._element=i,this._dragStartTarget=o||i,this._preventOutline=c},enable:function(){this._enabled||(Qt(this._dragStartTarget,of,this._onDown,this),this._enabled=!0)},disable:function(){this._enabled&&($n._dragging===this&&this.finishDrag(!0),Ue(this._dragStartTarget,of,this._onDown,this),this._enabled=!1,this._moved=!1)},_onDown:function(i){if(this._enabled&&(this._moved=!1,!Pt(this._element,"leaflet-zoom-anim"))){if(i.touches&&i.touches.length!==1){$n._dragging===this&&this.finishDrag();return}if(!($n._dragging||i.shiftKey||i.which!==1&&i.button!==1&&!i.touches)&&($n._dragging=this,this._preventOutline&&be(this._element),Qe(),Wt(),!this._moving)){this.fire("down");var o=i.touches?i.touches[0]:i,c=wi(this._element);this._startPoint=new Y(o.clientX,o.clientY),this._startPos=Ge(this._element),this._parentScale=Ne(c);var f=i.type==="mousedown";Qt(document,f?"mousemove":"touchmove",this._onMove,this),Qt(document,f?"mouseup":"touchend touchcancel",this._onUp,this)}}},_onMove:function(i){if(this._enabled){if(i.touches&&i.touches.length>1){this._moved=!0;return}var o=i.touches&&i.touches.length===1?i.touches[0]:i,c=new Y(o.clientX,o.clientY)._subtract(this._startPoint);!c.x&&!c.y||Math.abs(c.x)+Math.abs(c.y)<this.options.clickTolerance||(c.x/=this._parentScale.x,c.y/=this._parentScale.y,li(i),this._moved||(this.fire("dragstart"),this._moved=!0,dt(document.body,"leaflet-dragging"),this._lastTarget=i.target||i.srcElement,window.SVGElementInstance&&this._lastTarget instanceof window.SVGElementInstance&&(this._lastTarget=this._lastTarget.correspondingUseElement),dt(this._lastTarget,"leaflet-drag-target")),this._newPos=this._startPos.add(c),this._moving=!0,this._lastEvent=i,this._updatePosition())}},_updatePosition:function(){var i={originalEvent:this._lastEvent};this.fire("predrag",i),ae(this._element,this._newPos),this.fire("drag",i)},_onUp:function(){this._enabled&&this.finishDrag()},finishDrag:function(i){Ut(document.body,"leaflet-dragging"),this._lastTarget&&(Ut(this._lastTarget,"leaflet-drag-target"),this._lastTarget=null),Ue(document,"mousemove touchmove",this._onMove,this),Ue(document,"mouseup touchend touchcancel",this._onUp,this),Kn(),Ye();var o=this._moved&&this._moving;this._moving=!1,$n._dragging=!1,o&&this.fire("dragend",{noInertia:i,distance:this._newPos.distanceTo(this._startPos)})}});function af(i,o,c){var f,v=[1,4,2,8],E,F,$,nt,vt,Ht,re,ye;for(E=0,Ht=i.length;E<Ht;E++)i[E]._code=Es(i[E],o);for($=0;$<4;$++){for(re=v[$],f=[],E=0,Ht=i.length,F=Ht-1;E<Ht;F=E++)nt=i[E],vt=i[F],nt._code&re?vt._code&re||(ye=el(vt,nt,re,o,c),ye._code=Es(ye,o),f.push(ye)):(vt._code&re&&(ye=el(vt,nt,re,o,c),ye._code=Es(ye,o),f.push(ye)),f.push(nt));i=f}return i}function lf(i,o){var c,f,v,E,F,$,nt,vt,Ht;if(!i||i.length===0)throw new Error("latlngs not passed");ki(i)||(console.warn("latlngs are not flat! Only the first ring will be used"),i=i[0]);var re=Q([0,0]),ye=St(i),_i=ye.getNorthWest().distanceTo(ye.getSouthWest())*ye.getNorthEast().distanceTo(ye.getNorthWest());_i<1700&&(re=Jh(i));var ri=i.length,Gi=[];for(c=0;c<ri;c++){var Ti=Q(i[c]);Gi.push(o.project(Q([Ti.lat-re.lat,Ti.lng-re.lng])))}for($=nt=vt=0,c=0,f=ri-1;c<ri;f=c++)v=Gi[c],E=Gi[f],F=v.y*E.x-E.y*v.x,nt+=(v.x+E.x)*F,vt+=(v.y+E.y)*F,$+=F*3;$===0?Ht=Gi[0]:Ht=[nt/$,vt/$];var cr=o.unproject(tt(Ht));return Q([cr.lat+re.lat,cr.lng+re.lng])}function Jh(i){for(var o=0,c=0,f=0,v=0;v<i.length;v++){var E=Q(i[v]);o+=E.lat,c+=E.lng,f++}return Q([o/f,c/f])}var kg={__proto__:null,clipPolygon:af,polygonCenter:lf,centroid:Jh};function cf(i,o){if(!o||!i.length)return i.slice();var c=o*o;return i=Hg(i,c),i=Vg(i,c),i}function hf(i,o,c){return Math.sqrt(go(i,o,c,!0))}function Gg(i,o,c){return go(i,o,c)}function Vg(i,o){var c=i.length,f=typeof Uint8Array<"u"?Uint8Array:Array,v=new f(c);v[0]=v[c-1]=1,Kh(i,v,o,0,c-1);var E,F=[];for(E=0;E<c;E++)v[E]&&F.push(i[E]);return F}function Kh(i,o,c,f,v){var E=0,F,$,nt;for($=f+1;$<=v-1;$++)nt=go(i[$],i[f],i[v],!0),nt>E&&(F=$,E=nt);E>c&&(o[F]=1,Kh(i,o,c,f,F),Kh(i,o,c,F,v))}function Hg(i,o){for(var c=[i[0]],f=1,v=0,E=i.length;f<E;f++)Wg(i[f],i[v])>o&&(c.push(i[f]),v=f);return v<E-1&&c.push(i[E-1]),c}var uf;function df(i,o,c,f,v){var E=f?uf:Es(i,c),F=Es(o,c),$,nt,vt;for(uf=F;;){if(!(E|F))return[i,o];if(E&F)return!1;$=E||F,nt=el(i,o,$,c,v),vt=Es(nt,c),$===E?(i=nt,E=vt):(o=nt,F=vt)}}function el(i,o,c,f,v){var E=o.x-i.x,F=o.y-i.y,$=f.min,nt=f.max,vt,Ht;return c&8?(vt=i.x+E*(nt.y-i.y)/F,Ht=nt.y):c&4?(vt=i.x+E*($.y-i.y)/F,Ht=$.y):c&2?(vt=nt.x,Ht=i.y+F*(nt.x-i.x)/E):c&1&&(vt=$.x,Ht=i.y+F*($.x-i.x)/E),new Y(vt,Ht,v)}function Es(i,o){var c=0;return i.x<o.min.x?c|=1:i.x>o.max.x&&(c|=2),i.y<o.min.y?c|=4:i.y>o.max.y&&(c|=8),c}function Wg(i,o){var c=o.x-i.x,f=o.y-i.y;return c*c+f*f}function go(i,o,c,f){var v=o.x,E=o.y,F=c.x-v,$=c.y-E,nt=F*F+$*$,vt;return nt>0&&(vt=((i.x-v)*F+(i.y-E)*$)/nt,vt>1?(v=c.x,E=c.y):vt>0&&(v+=F*vt,E+=$*vt)),F=i.x-v,$=i.y-E,f?F*F+$*$:new Y(v,E)}function ki(i){return!x(i[0])||typeof i[0][0]!="object"&&typeof i[0][0]<"u"}function ff(i){return console.warn("Deprecated use of _flat, please use L.LineUtil.isFlat instead."),ki(i)}function pf(i,o){var c,f,v,E,F,$,nt,vt;if(!i||i.length===0)throw new Error("latlngs not passed");ki(i)||(console.warn("latlngs are not flat! Only the first ring will be used"),i=i[0]);var Ht=Q([0,0]),re=St(i),ye=re.getNorthWest().distanceTo(re.getSouthWest())*re.getNorthEast().distanceTo(re.getNorthWest());ye<1700&&(Ht=Jh(i));var _i=i.length,ri=[];for(c=0;c<_i;c++){var Gi=Q(i[c]);ri.push(o.project(Q([Gi.lat-Ht.lat,Gi.lng-Ht.lng])))}for(c=0,f=0;c<_i-1;c++)f+=ri[c].distanceTo(ri[c+1])/2;if(f===0)vt=ri[0];else for(c=0,E=0;c<_i-1;c++)if(F=ri[c],$=ri[c+1],v=F.distanceTo($),E+=v,E>f){nt=(E-f)/v,vt=[$.x-nt*($.x-F.x),$.y-nt*($.y-F.y)];break}var Ti=o.unproject(tt(vt));return Q([Ti.lat+Ht.lat,Ti.lng+Ht.lng])}var Xg={__proto__:null,simplify:cf,pointToSegmentDistance:hf,closestPointOnSegment:Gg,clipSegment:df,_getEdgeIntersection:el,_getBitCode:Es,_sqClosestPointOnSegment:go,isFlat:ki,_flat:ff,polylineCenter:pf},$h={project:function(i){return new Y(i.lng,i.lat)},unproject:function(i){return new Bt(i.y,i.x)},bounds:new j([-180,-90],[180,90])},Qh={R:6378137,R_MINOR:6356752314245179e-9,bounds:new j([-2003750834279e-5,-1549657073972e-5],[2003750834279e-5,1876465623138e-5]),project:function(i){var o=Math.PI/180,c=this.R,f=i.lat*o,v=this.R_MINOR/c,E=Math.sqrt(1-v*v),F=E*Math.sin(f),$=Math.tan(Math.PI/4-f/2)/Math.pow((1-F)/(1+F),E/2);return f=-c*Math.log(Math.max($,1e-10)),new Y(i.lng*o*c,f)},unproject:function(i){for(var o=180/Math.PI,c=this.R,f=this.R_MINOR/c,v=Math.sqrt(1-f*f),E=Math.exp(-i.y/c),F=Math.PI/2-2*Math.atan(E),$=0,nt=.1,vt;$<15&&Math.abs(nt)>1e-7;$++)vt=v*Math.sin(F),vt=Math.pow((1-vt)/(1+vt),v/2),nt=Math.PI/2-2*Math.atan(E*vt)-F,F+=nt;return new Bt(F*o,i.x*o/c)}},Zg={__proto__:null,LonLat:$h,Mercator:Qh,SphericalMercator:Nt},qg=e({},zt,{code:"EPSG:3395",projection:Qh,transformation:(function(){var i=.5/(Math.PI*Qh.R);return Re(i,.5,-i,.5)})()}),mf=e({},zt,{code:"EPSG:4326",projection:$h,transformation:Re(1/180,1,-1/180,.5)}),Yg=e({},wt,{projection:$h,transformation:Re(1,0,-1,0),scale:function(i){return Math.pow(2,i)},zoom:function(i){return Math.log(i)/Math.LN2},distance:function(i,o){var c=o.lng-i.lng,f=o.lat-i.lat;return Math.sqrt(c*c+f*f)},infinite:!0});wt.Earth=zt,wt.EPSG3395=qg,wt.EPSG3857=Kt,wt.EPSG900913=de,wt.EPSG4326=mf,wt.Simple=Yg;var Ki=et.extend({options:{pane:"overlayPane",attribution:null,bubblingMouseEvents:!0},addTo:function(i){return i.addLayer(this),this},remove:function(){return this.removeFrom(this._map||this._mapToAdd)},removeFrom:function(i){return i&&i.removeLayer(this),this},getPane:function(i){return this._map.getPane(i?this.options[i]||i:this.options.pane)},addInteractiveTarget:function(i){return this._map._targets[l(i)]=this,this},removeInteractiveTarget:function(i){return delete this._map._targets[l(i)],this},getAttribution:function(){return this.options.attribution},_layerAdd:function(i){var o=i.target;if(o.hasLayer(this)){if(this._map=o,this._zoomAnimated=o._zoomAnimated,this.getEvents){var c=this.getEvents();o.on(c,this),this.once("remove",function(){o.off(c,this)},this)}this.onAdd(o),this.fire("add"),o.fire("layeradd",{layer:this})}}});Ae.include({addLayer:function(i){if(!i._layerAdd)throw new Error("The provided object is not a Layer.");var o=l(i);return this._layers[o]?this:(this._layers[o]=i,i._mapToAdd=this,i.beforeAdd&&i.beforeAdd(this),this.whenReady(i._layerAdd,i),this)},removeLayer:function(i){var o=l(i);return this._layers[o]?(this._loaded&&i.onRemove(this),delete this._layers[o],this._loaded&&(this.fire("layerremove",{layer:i}),i.fire("remove")),i._map=i._mapToAdd=null,this):this},hasLayer:function(i){return l(i)in this._layers},eachLayer:function(i,o){for(var c in this._layers)i.call(o,this._layers[c]);return this},_addLayers:function(i){i=i?x(i)?i:[i]:[];for(var o=0,c=i.length;o<c;o++)this.addLayer(i[o])},_addZoomLimit:function(i){(!isNaN(i.options.maxZoom)||!isNaN(i.options.minZoom))&&(this._zoomBoundLayers[l(i)]=i,this._updateZoomLevels())},_removeZoomLimit:function(i){var o=l(i);this._zoomBoundLayers[o]&&(delete this._zoomBoundLayers[o],this._updateZoomLevels())},_updateZoomLevels:function(){var i=1/0,o=-1/0,c=this._getZoomSpan();for(var f in this._zoomBoundLayers){var v=this._zoomBoundLayers[f].options;i=v.minZoom===void 0?i:Math.min(i,v.minZoom),o=v.maxZoom===void 0?o:Math.max(o,v.maxZoom)}this._layersMaxZoom=o===-1/0?void 0:o,this._layersMinZoom=i===1/0?void 0:i,c!==this._getZoomSpan()&&this.fire("zoomlevelschange"),this.options.maxZoom===void 0&&this._layersMaxZoom&&this.getZoom()>this._layersMaxZoom&&this.setZoom(this._layersMaxZoom),this.options.minZoom===void 0&&this._layersMinZoom&&this.getZoom()<this._layersMinZoom&&this.setZoom(this._layersMinZoom)}});var sr=Ki.extend({initialize:function(i,o){_(this,o),this._layers={};var c,f;if(i)for(c=0,f=i.length;c<f;c++)this.addLayer(i[c])},addLayer:function(i){var o=this.getLayerId(i);return this._layers[o]=i,this._map&&this._map.addLayer(i),this},removeLayer:function(i){var o=i in this._layers?i:this.getLayerId(i);return this._map&&this._layers[o]&&this._map.removeLayer(this._layers[o]),delete this._layers[o],this},hasLayer:function(i){var o=typeof i=="number"?i:this.getLayerId(i);return o in this._layers},clearLayers:function(){return this.eachLayer(this.removeLayer,this)},invoke:function(i){var o=Array.prototype.slice.call(arguments,1),c,f;for(c in this._layers)f=this._layers[c],f[i]&&f[i].apply(f,o);return this},onAdd:function(i){this.eachLayer(i.addLayer,i)},onRemove:function(i){this.eachLayer(i.removeLayer,i)},eachLayer:function(i,o){for(var c in this._layers)i.call(o,this._layers[c]);return this},getLayer:function(i){return this._layers[i]},getLayers:function(){var i=[];return this.eachLayer(i.push,i),i},setZIndex:function(i){return this.invoke("setZIndex",i)},getLayerId:function(i){return l(i)}}),Jg=function(i,o){return new sr(i,o)},Pn=sr.extend({addLayer:function(i){return this.hasLayer(i)?this:(i.addEventParent(this),sr.prototype.addLayer.call(this,i),this.fire("layeradd",{layer:i}))},removeLayer:function(i){return this.hasLayer(i)?(i in this._layers&&(i=this._layers[i]),i.removeEventParent(this),sr.prototype.removeLayer.call(this,i),this.fire("layerremove",{layer:i})):this},setStyle:function(i){return this.invoke("setStyle",i)},bringToFront:function(){return this.invoke("bringToFront")},bringToBack:function(){return this.invoke("bringToBack")},getBounds:function(){var i=new xt;for(var o in this._layers){var c=this._layers[o];i.extend(c.getBounds?c.getBounds():c.getLatLng())}return i}}),Kg=function(i,o){return new Pn(i,o)},rr=Z.extend({options:{popupAnchor:[0,0],tooltipAnchor:[0,0],crossOrigin:!1},initialize:function(i){_(this,i)},createIcon:function(i){return this._createIcon("icon",i)},createShadow:function(i){return this._createIcon("shadow",i)},_createIcon:function(i,o){var c=this._getIconUrl(i);if(!c){if(i==="icon")throw new Error("iconUrl not set in Icon options (see the docs).");return null}var f=this._createImg(c,o&&o.tagName==="IMG"?o:null);return this._setIconStyles(f,i),(this.options.crossOrigin||this.options.crossOrigin==="")&&(f.crossOrigin=this.options.crossOrigin===!0?"":this.options.crossOrigin),f},_setIconStyles:function(i,o){var c=this.options,f=c[o+"Size"];typeof f=="number"&&(f=[f,f]);var v=tt(f),E=tt(o==="shadow"&&c.shadowAnchor||c.iconAnchor||v&&v.divideBy(2,!0));i.className="leaflet-marker-"+o+" "+(c.className||""),E&&(i.style.marginLeft=-E.x+"px",i.style.marginTop=-E.y+"px"),v&&(i.style.width=v.x+"px",i.style.height=v.y+"px")},_createImg:function(i,o){return o=o||document.createElement("img"),o.src=i,o},_getIconUrl:function(i){return rt.retina&&this.options[i+"RetinaUrl"]||this.options[i+"Url"]}});function $g(i){return new rr(i)}var _o=rr.extend({options:{iconUrl:"marker-icon.png",iconRetinaUrl:"marker-icon-2x.png",shadowUrl:"marker-shadow.png",iconSize:[25,41],iconAnchor:[12,41],popupAnchor:[1,-34],tooltipAnchor:[16,-28],shadowSize:[41,41]},_getIconUrl:function(i){return typeof _o.imagePath!="string"&&(_o.imagePath=this._detectIconPath()),(this.options.imagePath||_o.imagePath)+rr.prototype._getIconUrl.call(this,i)},_stripUrl:function(i){var o=function(c,f,v){var E=f.exec(c);return E&&E[v]};return i=o(i,/^url\((['"])?(.+)\1\)$/,2),i&&o(i,/^(.*)marker-icon\.png$/,1)},_detectIconPath:function(){var i=X("div","leaflet-default-icon-path",document.body),o=z(i,"background-image")||z(i,"backgroundImage");if(document.body.removeChild(i),o=this._stripUrl(o),o)return o;var c=document.querySelector('link[href$="leaflet.css"]');return c?c.href.substring(0,c.href.length-11-1):""}}),gf=hn.extend({initialize:function(i){this._marker=i},addHooks:function(){var i=this._marker._icon;this._draggable||(this._draggable=new $n(i,i,!0)),this._draggable.on({dragstart:this._onDragStart,predrag:this._onPreDrag,drag:this._onDrag,dragend:this._onDragEnd},this).enable(),dt(i,"leaflet-marker-draggable")},removeHooks:function(){this._draggable.off({dragstart:this._onDragStart,predrag:this._onPreDrag,drag:this._onDrag,dragend:this._onDragEnd},this).disable(),this._marker._icon&&Ut(this._marker._icon,"leaflet-marker-draggable")},moved:function(){return this._draggable&&this._draggable._moved},_adjustPan:function(i){var o=this._marker,c=o._map,f=this._marker.options.autoPanSpeed,v=this._marker.options.autoPanPadding,E=Ge(o._icon),F=c.getPixelBounds(),$=c.getPixelOrigin(),nt=ct(F.min._subtract($).add(v),F.max._subtract($).subtract(v));if(!nt.contains(E)){var vt=tt((Math.max(nt.max.x,E.x)-nt.max.x)/(F.max.x-nt.max.x)-(Math.min(nt.min.x,E.x)-nt.min.x)/(F.min.x-nt.min.x),(Math.max(nt.max.y,E.y)-nt.max.y)/(F.max.y-nt.max.y)-(Math.min(nt.min.y,E.y)-nt.min.y)/(F.min.y-nt.min.y)).multiplyBy(f);c.panBy(vt,{animate:!1}),this._draggable._newPos._add(vt),this._draggable._startPos._add(vt),ae(o._icon,this._draggable._newPos),this._onDrag(i),this._panRequest=B(this._adjustPan.bind(this,i))}},_onDragStart:function(){this._oldLatLng=this._marker.getLatLng(),this._marker.closePopup&&this._marker.closePopup(),this._marker.fire("movestart").fire("dragstart")},_onPreDrag:function(i){this._marker.options.autoPan&&(D(this._panRequest),this._panRequest=B(this._adjustPan.bind(this,i)))},_onDrag:function(i){var o=this._marker,c=o._shadow,f=Ge(o._icon),v=o._map.layerPointToLatLng(f);c&&ae(c,f),o._latlng=v,i.latlng=v,i.oldLatLng=this._oldLatLng,o.fire("move",i).fire("drag",i)},_onDragEnd:function(i){D(this._panRequest),delete this._oldLatLng,this._marker.fire("moveend").fire("dragend",i)}}),il=Ki.extend({options:{icon:new _o,interactive:!0,keyboard:!0,title:"",alt:"Marker",zIndexOffset:0,opacity:1,riseOnHover:!1,riseOffset:250,pane:"markerPane",shadowPane:"shadowPane",bubblingMouseEvents:!1,autoPanOnFocus:!0,draggable:!1,autoPan:!1,autoPanPadding:[50,50],autoPanSpeed:10},initialize:function(i,o){_(this,o),this._latlng=Q(i)},onAdd:function(i){this._zoomAnimated=this._zoomAnimated&&i.options.markerZoomAnimation,this._zoomAnimated&&i.on("zoomanim",this._animateZoom,this),this._initIcon(),this.update()},onRemove:function(i){this.dragging&&this.dragging.enabled()&&(this.options.draggable=!0,this.dragging.removeHooks()),delete this.dragging,this._zoomAnimated&&i.off("zoomanim",this._animateZoom,this),this._removeIcon(),this._removeShadow()},getEvents:function(){return{zoom:this.update,viewreset:this.update}},getLatLng:function(){return this._latlng},setLatLng:function(i){var o=this._latlng;return this._latlng=Q(i),this.update(),this.fire("move",{oldLatLng:o,latlng:this._latlng})},setZIndexOffset:function(i){return this.options.zIndexOffset=i,this.update()},getIcon:function(){return this.options.icon},setIcon:function(i){return this.options.icon=i,this._map&&(this._initIcon(),this.update()),this._popup&&this.bindPopup(this._popup,this._popup.options),this},getElement:function(){return this._icon},update:function(){if(this._icon&&this._map){var i=this._map.latLngToLayerPoint(this._latlng).round();this._setPos(i)}return this},_initIcon:function(){var i=this.options,o="leaflet-zoom-"+(this._zoomAnimated?"animated":"hide"),c=i.icon.createIcon(this._icon),f=!1;c!==this._icon&&(this._icon&&this._removeIcon(),f=!0,i.title&&(c.title=i.title),c.tagName==="IMG"&&(c.alt=i.alt||"")),dt(c,o),i.keyboard&&(c.tabIndex="0",c.setAttribute("role","button")),this._icon=c,i.riseOnHover&&this.on({mouseover:this._bringToFront,mouseout:this._resetZIndex}),this.options.autoPanOnFocus&&Qt(c,"focus",this._panOnFocus,this);var v=i.icon.createShadow(this._shadow),E=!1;v!==this._shadow&&(this._removeShadow(),E=!0),v&&(dt(v,o),v.alt=""),this._shadow=v,i.opacity<1&&this._updateOpacity(),f&&this.getPane().appendChild(this._icon),this._initInteraction(),v&&E&&this.getPane(i.shadowPane).appendChild(this._shadow)},_removeIcon:function(){this.options.riseOnHover&&this.off({mouseover:this._bringToFront,mouseout:this._resetZIndex}),this.options.autoPanOnFocus&&Ue(this._icon,"focus",this._panOnFocus,this),W(this._icon),this.removeInteractiveTarget(this._icon),this._icon=null},_removeShadow:function(){this._shadow&&W(this._shadow),this._shadow=null},_setPos:function(i){this._icon&&ae(this._icon,i),this._shadow&&ae(this._shadow,i),this._zIndex=i.y+this.options.zIndexOffset,this._resetZIndex()},_updateZIndex:function(i){this._icon&&(this._icon.style.zIndex=this._zIndex+i)},_animateZoom:function(i){var o=this._map._latLngToNewLayerPoint(this._latlng,i.zoom,i.center).round();this._setPos(o)},_initInteraction:function(){if(this.options.interactive&&(dt(this._icon,"leaflet-interactive"),this.addInteractiveTarget(this._icon),gf)){var i=this.options.draggable;this.dragging&&(i=this.dragging.enabled(),this.dragging.disable()),this.dragging=new gf(this),i&&this.dragging.enable()}},setOpacity:function(i){return this.options.opacity=i,this._map&&this._updateOpacity(),this},_updateOpacity:function(){var i=this.options.opacity;this._icon&&kt(this._icon,i),this._shadow&&kt(this._shadow,i)},_bringToFront:function(){this._updateZIndex(this.options.riseOffset)},_resetZIndex:function(){this._updateZIndex(0)},_panOnFocus:function(){var i=this._map;if(i){var o=this.options.icon.options,c=o.iconSize?tt(o.iconSize):tt(0,0),f=o.iconAnchor?tt(o.iconAnchor):tt(0,0);i.panInside(this._latlng,{paddingTopLeft:f,paddingBottomRight:c.subtract(f)})}},_getPopupAnchor:function(){return this.options.icon.options.popupAnchor},_getTooltipAnchor:function(){return this.options.icon.options.tooltipAnchor}});function Qg(i,o){return new il(i,o)}var Qn=Ki.extend({options:{stroke:!0,color:"#3388ff",weight:3,opacity:1,lineCap:"round",lineJoin:"round",dashArray:null,dashOffset:null,fill:!1,fillColor:null,fillOpacity:.2,fillRule:"evenodd",interactive:!0,bubblingMouseEvents:!0},beforeAdd:function(i){this._renderer=i.getRenderer(this)},onAdd:function(){this._renderer._initPath(this),this._reset(),this._renderer._addPath(this)},onRemove:function(){this._renderer._removePath(this)},redraw:function(){return this._map&&this._renderer._updatePath(this),this},setStyle:function(i){return _(this,i),this._renderer&&(this._renderer._updateStyle(this),this.options.stroke&&i&&Object.prototype.hasOwnProperty.call(i,"weight")&&this._updateBounds()),this},bringToFront:function(){return this._renderer&&this._renderer._bringToFront(this),this},bringToBack:function(){return this._renderer&&this._renderer._bringToBack(this),this},getElement:function(){return this._path},_reset:function(){this._project(),this._update()},_clickTolerance:function(){return(this.options.stroke?this.options.weight/2:0)+(this._renderer.options.tolerance||0)}}),nl=Qn.extend({options:{fill:!0,radius:10},initialize:function(i,o){_(this,o),this._latlng=Q(i),this._radius=this.options.radius},setLatLng:function(i){var o=this._latlng;return this._latlng=Q(i),this.redraw(),this.fire("move",{oldLatLng:o,latlng:this._latlng})},getLatLng:function(){return this._latlng},setRadius:function(i){return this.options.radius=this._radius=i,this.redraw()},getRadius:function(){return this._radius},setStyle:function(i){var o=i&&i.radius||this._radius;return Qn.prototype.setStyle.call(this,i),this.setRadius(o),this},_project:function(){this._point=this._map.latLngToLayerPoint(this._latlng),this._updateBounds()},_updateBounds:function(){var i=this._radius,o=this._radiusY||i,c=this._clickTolerance(),f=[i+c,o+c];this._pxBounds=new j(this._point.subtract(f),this._point.add(f))},_update:function(){this._map&&this._updatePath()},_updatePath:function(){this._renderer._updateCircle(this)},_empty:function(){return this._radius&&!this._renderer._bounds.intersects(this._pxBounds)},_containsPoint:function(i){return i.distanceTo(this._point)<=this._radius+this._clickTolerance()}});function jg(i,o){return new nl(i,o)}var jh=nl.extend({initialize:function(i,o,c){if(typeof o=="number"&&(o=e({},c,{radius:o})),_(this,o),this._latlng=Q(i),isNaN(this.options.radius))throw new Error("Circle radius cannot be NaN");this._mRadius=this.options.radius},setRadius:function(i){return this._mRadius=i,this.redraw()},getRadius:function(){return this._mRadius},getBounds:function(){var i=[this._radius,this._radiusY||this._radius];return new xt(this._map.layerPointToLatLng(this._point.subtract(i)),this._map.layerPointToLatLng(this._point.add(i)))},setStyle:Qn.prototype.setStyle,_project:function(){var i=this._latlng.lng,o=this._latlng.lat,c=this._map,f=c.options.crs;if(f.distance===zt.distance){var v=Math.PI/180,E=this._mRadius/zt.R/v,F=c.project([o+E,i]),$=c.project([o-E,i]),nt=F.add($).divideBy(2),vt=c.unproject(nt).lat,Ht=Math.acos((Math.cos(E*v)-Math.sin(o*v)*Math.sin(vt*v))/(Math.cos(o*v)*Math.cos(vt*v)))/v;(isNaN(Ht)||Ht===0)&&(Ht=E/Math.cos(Math.PI/180*o)),this._point=nt.subtract(c.getPixelOrigin()),this._radius=isNaN(Ht)?0:nt.x-c.project([vt,i-Ht]).x,this._radiusY=nt.y-F.y}else{var re=f.unproject(f.project(this._latlng).subtract([this._mRadius,0]));this._point=c.latLngToLayerPoint(this._latlng),this._radius=this._point.x-c.latLngToLayerPoint(re).x}this._updateBounds()}});function t_(i,o,c){return new jh(i,o,c)}var Rn=Qn.extend({options:{smoothFactor:1,noClip:!1},initialize:function(i,o){_(this,o),this._setLatLngs(i)},getLatLngs:function(){return this._latlngs},setLatLngs:function(i){return this._setLatLngs(i),this.redraw()},isEmpty:function(){return!this._latlngs.length},closestLayerPoint:function(i){for(var o=1/0,c=null,f=go,v,E,F=0,$=this._parts.length;F<$;F++)for(var nt=this._parts[F],vt=1,Ht=nt.length;vt<Ht;vt++){v=nt[vt-1],E=nt[vt];var re=f(i,v,E,!0);re<o&&(o=re,c=f(i,v,E))}return c&&(c.distance=Math.sqrt(o)),c},getCenter:function(){if(!this._map)throw new Error("Must add layer to map before using getCenter()");return pf(this._defaultShape(),this._map.options.crs)},getBounds:function(){return this._bounds},addLatLng:function(i,o){return o=o||this._defaultShape(),i=Q(i),o.push(i),this._bounds.extend(i),this.redraw()},_setLatLngs:function(i){this._bounds=new xt,this._latlngs=this._convertLatLngs(i)},_defaultShape:function(){return ki(this._latlngs)?this._latlngs:this._latlngs[0]},_convertLatLngs:function(i){for(var o=[],c=ki(i),f=0,v=i.length;f<v;f++)c?(o[f]=Q(i[f]),this._bounds.extend(o[f])):o[f]=this._convertLatLngs(i[f]);return o},_project:function(){var i=new j;this._rings=[],this._projectLatlngs(this._latlngs,this._rings,i),this._bounds.isValid()&&i.isValid()&&(this._rawPxBounds=i,this._updateBounds())},_updateBounds:function(){var i=this._clickTolerance(),o=new Y(i,i);this._rawPxBounds&&(this._pxBounds=new j([this._rawPxBounds.min.subtract(o),this._rawPxBounds.max.add(o)]))},_projectLatlngs:function(i,o,c){var f=i[0]instanceof Bt,v=i.length,E,F;if(f){for(F=[],E=0;E<v;E++)F[E]=this._map.latLngToLayerPoint(i[E]),c.extend(F[E]);o.push(F)}else for(E=0;E<v;E++)this._projectLatlngs(i[E],o,c)},_clipPoints:function(){var i=this._renderer._bounds;if(this._parts=[],!(!this._pxBounds||!this._pxBounds.intersects(i))){if(this.options.noClip){this._parts=this._rings;return}var o=this._parts,c,f,v,E,F,$,nt;for(c=0,v=0,E=this._rings.length;c<E;c++)for(nt=this._rings[c],f=0,F=nt.length;f<F-1;f++)$=df(nt[f],nt[f+1],i,f,!0),$&&(o[v]=o[v]||[],o[v].push($[0]),($[1]!==nt[f+1]||f===F-2)&&(o[v].push($[1]),v++))}},_simplifyPoints:function(){for(var i=this._parts,o=this.options.smoothFactor,c=0,f=i.length;c<f;c++)i[c]=cf(i[c],o)},_update:function(){this._map&&(this._clipPoints(),this._simplifyPoints(),this._updatePath())},_updatePath:function(){this._renderer._updatePoly(this)},_containsPoint:function(i,o){var c,f,v,E,F,$,nt=this._clickTolerance();if(!this._pxBounds||!this._pxBounds.contains(i))return!1;for(c=0,E=this._parts.length;c<E;c++)for($=this._parts[c],f=0,F=$.length,v=F-1;f<F;v=f++)if(!(!o&&f===0)&&hf(i,$[v],$[f])<=nt)return!0;return!1}});function e_(i,o){return new Rn(i,o)}Rn._flat=ff;var or=Rn.extend({options:{fill:!0},isEmpty:function(){return!this._latlngs.length||!this._latlngs[0].length},getCenter:function(){if(!this._map)throw new Error("Must add layer to map before using getCenter()");return lf(this._defaultShape(),this._map.options.crs)},_convertLatLngs:function(i){var o=Rn.prototype._convertLatLngs.call(this,i),c=o.length;return c>=2&&o[0]instanceof Bt&&o[0].equals(o[c-1])&&o.pop(),o},_setLatLngs:function(i){Rn.prototype._setLatLngs.call(this,i),ki(this._latlngs)&&(this._latlngs=[this._latlngs])},_defaultShape:function(){return ki(this._latlngs[0])?this._latlngs[0]:this._latlngs[0][0]},_clipPoints:function(){var i=this._renderer._bounds,o=this.options.weight,c=new Y(o,o);if(i=new j(i.min.subtract(c),i.max.add(c)),this._parts=[],!(!this._pxBounds||!this._pxBounds.intersects(i))){if(this.options.noClip){this._parts=this._rings;return}for(var f=0,v=this._rings.length,E;f<v;f++)E=af(this._rings[f],i,!0),E.length&&this._parts.push(E)}},_updatePath:function(){this._renderer._updatePoly(this,!0)},_containsPoint:function(i){var o=!1,c,f,v,E,F,$,nt,vt;if(!this._pxBounds||!this._pxBounds.contains(i))return!1;for(E=0,nt=this._parts.length;E<nt;E++)for(c=this._parts[E],F=0,vt=c.length,$=vt-1;F<vt;$=F++)f=c[F],v=c[$],f.y>i.y!=v.y>i.y&&i.x<(v.x-f.x)*(i.y-f.y)/(v.y-f.y)+f.x&&(o=!o);return o||Rn.prototype._containsPoint.call(this,i,!0)}});function i_(i,o){return new or(i,o)}var Ln=Pn.extend({initialize:function(i,o){_(this,o),this._layers={},i&&this.addData(i)},addData:function(i){var o=x(i)?i:i.features,c,f,v;if(o){for(c=0,f=o.length;c<f;c++)v=o[c],(v.geometries||v.geometry||v.features||v.coordinates)&&this.addData(v);return this}var E=this.options;if(E.filter&&!E.filter(i))return this;var F=sl(i,E);return F?(F.feature=al(i),F.defaultOptions=F.options,this.resetStyle(F),E.onEachFeature&&E.onEachFeature(i,F),this.addLayer(F)):this},resetStyle:function(i){return i===void 0?this.eachLayer(this.resetStyle,this):(i.options=e({},i.defaultOptions),this._setLayerStyle(i,this.options.style),this)},setStyle:function(i){return this.eachLayer(function(o){this._setLayerStyle(o,i)},this)},_setLayerStyle:function(i,o){i.setStyle&&(typeof o=="function"&&(o=o(i.feature)),i.setStyle(o))}});function sl(i,o){var c=i.type==="Feature"?i.geometry:i,f=c?c.coordinates:null,v=[],E=o&&o.pointToLayer,F=o&&o.coordsToLatLng||tu,$,nt,vt,Ht;if(!f&&!c)return null;switch(c.type){case"Point":return $=F(f),_f(E,i,$,o);case"MultiPoint":for(vt=0,Ht=f.length;vt<Ht;vt++)$=F(f[vt]),v.push(_f(E,i,$,o));return new Pn(v);case"LineString":case"MultiLineString":return nt=rl(f,c.type==="LineString"?0:1,F),new Rn(nt,o);case"Polygon":case"MultiPolygon":return nt=rl(f,c.type==="Polygon"?1:2,F),new or(nt,o);case"GeometryCollection":for(vt=0,Ht=c.geometries.length;vt<Ht;vt++){var re=sl({geometry:c.geometries[vt],type:"Feature",properties:i.properties},o);re&&v.push(re)}return new Pn(v);case"FeatureCollection":for(vt=0,Ht=c.features.length;vt<Ht;vt++){var ye=sl(c.features[vt],o);ye&&v.push(ye)}return new Pn(v);default:throw new Error("Invalid GeoJSON object.")}}function _f(i,o,c,f){return i?i(o,c):new il(c,f&&f.markersInheritOptions&&f)}function tu(i){return new Bt(i[1],i[0],i[2])}function rl(i,o,c){for(var f=[],v=0,E=i.length,F;v<E;v++)F=o?rl(i[v],o-1,c):(c||tu)(i[v]),f.push(F);return f}function eu(i,o){return i=Q(i),i.alt!==void 0?[p(i.lng,o),p(i.lat,o),p(i.alt,o)]:[p(i.lng,o),p(i.lat,o)]}function ol(i,o,c,f){for(var v=[],E=0,F=i.length;E<F;E++)v.push(o?ol(i[E],ki(i[E])?0:o-1,c,f):eu(i[E],f));return!o&&c&&v.length>0&&v.push(v[0].slice()),v}function ar(i,o){return i.feature?e({},i.feature,{geometry:o}):al(o)}function al(i){return i.type==="Feature"||i.type==="FeatureCollection"?i:{type:"Feature",properties:{},geometry:i}}var iu={toGeoJSON:function(i){return ar(this,{type:"Point",coordinates:eu(this.getLatLng(),i)})}};il.include(iu),jh.include(iu),nl.include(iu),Rn.include({toGeoJSON:function(i){var o=!ki(this._latlngs),c=ol(this._latlngs,o?1:0,!1,i);return ar(this,{type:(o?"Multi":"")+"LineString",coordinates:c})}}),or.include({toGeoJSON:function(i){var o=!ki(this._latlngs),c=o&&!ki(this._latlngs[0]),f=ol(this._latlngs,c?2:o?1:0,!0,i);return o||(f=[f]),ar(this,{type:(c?"Multi":"")+"Polygon",coordinates:f})}}),sr.include({toMultiPoint:function(i){var o=[];return this.eachLayer(function(c){o.push(c.toGeoJSON(i).geometry.coordinates)}),ar(this,{type:"MultiPoint",coordinates:o})},toGeoJSON:function(i){var o=this.feature&&this.feature.geometry&&this.feature.geometry.type;if(o==="MultiPoint")return this.toMultiPoint(i);var c=o==="GeometryCollection",f=[];return this.eachLayer(function(v){if(v.toGeoJSON){var E=v.toGeoJSON(i);if(c)f.push(E.geometry);else{var F=al(E);F.type==="FeatureCollection"?f.push.apply(f,F.features):f.push(F)}}}),c?ar(this,{geometries:f,type:"GeometryCollection"}):{type:"FeatureCollection",features:f}}});function vf(i,o){return new Ln(i,o)}var n_=vf,ll=Ki.extend({options:{opacity:1,alt:"",interactive:!1,crossOrigin:!1,errorOverlayUrl:"",zIndex:1,className:""},initialize:function(i,o,c){this._url=i,this._bounds=St(o),_(this,c)},onAdd:function(){this._image||(this._initImage(),this.options.opacity<1&&this._updateOpacity()),this.options.interactive&&(dt(this._image,"leaflet-interactive"),this.addInteractiveTarget(this._image)),this.getPane().appendChild(this._image),this._reset()},onRemove:function(){W(this._image),this.options.interactive&&this.removeInteractiveTarget(this._image)},setOpacity:function(i){return this.options.opacity=i,this._image&&this._updateOpacity(),this},setStyle:function(i){return i.opacity&&this.setOpacity(i.opacity),this},bringToFront:function(){return this._map&&bt(this._image),this},bringToBack:function(){return this._map&&Vt(this._image),this},setUrl:function(i){return this._url=i,this._image&&(this._image.src=i),this},setBounds:function(i){return this._bounds=St(i),this._map&&this._reset(),this},getEvents:function(){var i={zoom:this._reset,viewreset:this._reset};return this._zoomAnimated&&(i.zoomanim=this._animateZoom),i},setZIndex:function(i){return this.options.zIndex=i,this._updateZIndex(),this},getBounds:function(){return this._bounds},getElement:function(){return this._image},_initImage:function(){var i=this._url.tagName==="IMG",o=this._image=i?this._url:X("img");if(dt(o,"leaflet-image-layer"),this._zoomAnimated&&dt(o,"leaflet-zoom-animated"),this.options.className&&dt(o,this.options.className),o.onselectstart=d,o.onmousemove=d,o.onload=r(this.fire,this,"load"),o.onerror=r(this._overlayOnError,this,"error"),(this.options.crossOrigin||this.options.crossOrigin==="")&&(o.crossOrigin=this.options.crossOrigin===!0?"":this.options.crossOrigin),this.options.zIndex&&this._updateZIndex(),i){this._url=o.src;return}o.src=this._url,o.alt=this.options.alt},_animateZoom:function(i){var o=this._map.getZoomScale(i.zoom),c=this._map._latLngBoundsToNewLayerBounds(this._bounds,i.zoom,i.center).min;Ee(this._image,c,o)},_reset:function(){var i=this._image,o=new j(this._map.latLngToLayerPoint(this._bounds.getNorthWest()),this._map.latLngToLayerPoint(this._bounds.getSouthEast())),c=o.getSize();ae(i,o.min),i.style.width=c.x+"px",i.style.height=c.y+"px"},_updateOpacity:function(){kt(this._image,this.options.opacity)},_updateZIndex:function(){this._image&&this.options.zIndex!==void 0&&this.options.zIndex!==null&&(this._image.style.zIndex=this.options.zIndex)},_overlayOnError:function(){this.fire("error");var i=this.options.errorOverlayUrl;i&&this._url!==i&&(this._url=i,this._image.src=i)},getCenter:function(){return this._bounds.getCenter()}}),s_=function(i,o,c){return new ll(i,o,c)},xf=ll.extend({options:{autoplay:!0,loop:!0,keepAspectRatio:!0,muted:!1,playsInline:!0},_initImage:function(){var i=this._url.tagName==="VIDEO",o=this._image=i?this._url:X("video");if(dt(o,"leaflet-image-layer"),this._zoomAnimated&&dt(o,"leaflet-zoom-animated"),this.options.className&&dt(o,this.options.className),o.onselectstart=d,o.onmousemove=d,o.onloadeddata=r(this.fire,this,"load"),i){for(var c=o.getElementsByTagName("source"),f=[],v=0;v<c.length;v++)f.push(c[v].src);this._url=c.length>0?f:[o.src];return}x(this._url)||(this._url=[this._url]),!this.options.keepAspectRatio&&Object.prototype.hasOwnProperty.call(o.style,"objectFit")&&(o.style.objectFit="fill"),o.autoplay=!!this.options.autoplay,o.loop=!!this.options.loop,o.muted=!!this.options.muted,o.playsInline=!!this.options.playsInline;for(var E=0;E<this._url.length;E++){var F=X("source");F.src=this._url[E],o.appendChild(F)}}});function r_(i,o,c){return new xf(i,o,c)}var yf=ll.extend({_initImage:function(){var i=this._image=this._url;dt(i,"leaflet-image-layer"),this._zoomAnimated&&dt(i,"leaflet-zoom-animated"),this.options.className&&dt(i,this.options.className),i.onselectstart=d,i.onmousemove=d}});function o_(i,o,c){return new yf(i,o,c)}var un=Ki.extend({options:{interactive:!1,offset:[0,0],className:"",pane:void 0,content:""},initialize:function(i,o){i&&(i instanceof Bt||x(i))?(this._latlng=Q(i),_(this,o)):(_(this,i),this._source=o),this.options.content&&(this._content=this.options.content)},openOn:function(i){return i=arguments.length?i:this._source._map,i.hasLayer(this)||i.addLayer(this),this},close:function(){return this._map&&this._map.removeLayer(this),this},toggle:function(i){return this._map?this.close():(arguments.length?this._source=i:i=this._source,this._prepareOpen(),this.openOn(i._map)),this},onAdd:function(i){this._zoomAnimated=i._zoomAnimated,this._container||this._initLayout(),i._fadeAnimated&&kt(this._container,0),clearTimeout(this._removeTimeout),this.getPane().appendChild(this._container),this.update(),i._fadeAnimated&&kt(this._container,1),this.bringToFront(),this.options.interactive&&(dt(this._container,"leaflet-interactive"),this.addInteractiveTarget(this._container))},onRemove:function(i){i._fadeAnimated?(kt(this._container,0),this._removeTimeout=setTimeout(r(W,void 0,this._container),200)):W(this._container),this.options.interactive&&(Ut(this._container,"leaflet-interactive"),this.removeInteractiveTarget(this._container))},getLatLng:function(){return this._latlng},setLatLng:function(i){return this._latlng=Q(i),this._map&&(this._updatePosition(),this._adjustPan()),this},getContent:function(){return this._content},setContent:function(i){return this._content=i,this.update(),this},getElement:function(){return this._container},update:function(){this._map&&(this._container.style.visibility="hidden",this._updateContent(),this._updateLayout(),this._updatePosition(),this._container.style.visibility="",this._adjustPan())},getEvents:function(){var i={zoom:this._updatePosition,viewreset:this._updatePosition};return this._zoomAnimated&&(i.zoomanim=this._animateZoom),i},isOpen:function(){return!!this._map&&this._map.hasLayer(this)},bringToFront:function(){return this._map&&bt(this._container),this},bringToBack:function(){return this._map&&Vt(this._container),this},_prepareOpen:function(i){var o=this._source;if(!o._map)return!1;if(o instanceof Pn){o=null;var c=this._source._layers;for(var f in c)if(c[f]._map){o=c[f];break}if(!o)return!1;this._source=o}if(!i)if(o.getCenter)i=o.getCenter();else if(o.getLatLng)i=o.getLatLng();else if(o.getBounds)i=o.getBounds().getCenter();else throw new Error("Unable to get source layer LatLng.");return this.setLatLng(i),this._map&&this.update(),!0},_updateContent:function(){if(this._content){var i=this._contentNode,o=typeof this._content=="function"?this._content(this._source||this):this._content;if(typeof o=="string")i.innerHTML=o;else{for(;i.hasChildNodes();)i.removeChild(i.firstChild);i.appendChild(o)}this.fire("contentupdate")}},_updatePosition:function(){if(this._map){var i=this._map.latLngToLayerPoint(this._latlng),o=tt(this.options.offset),c=this._getAnchor();this._zoomAnimated?ae(this._container,i.add(c)):o=o.add(i).add(c);var f=this._containerBottom=-o.y,v=this._containerLeft=-Math.round(this._containerWidth/2)+o.x;this._container.style.bottom=f+"px",this._container.style.left=v+"px"}},_getAnchor:function(){return[0,0]}});Ae.include({_initOverlay:function(i,o,c,f){var v=o;return v instanceof i||(v=new i(f).setContent(o)),c&&v.setLatLng(c),v}}),Ki.include({_initOverlay:function(i,o,c,f){var v=c;return v instanceof i?(_(v,f),v._source=this):(v=o&&!f?o:new i(f,this),v.setContent(c)),v}});var cl=un.extend({options:{pane:"popupPane",offset:[0,7],maxWidth:300,minWidth:50,maxHeight:null,autoPan:!0,autoPanPaddingTopLeft:null,autoPanPaddingBottomRight:null,autoPanPadding:[5,5],keepInView:!1,closeButton:!0,autoClose:!0,closeOnEscapeKey:!0,className:""},openOn:function(i){return i=arguments.length?i:this._source._map,!i.hasLayer(this)&&i._popup&&i._popup.options.autoClose&&i.removeLayer(i._popup),i._popup=this,un.prototype.openOn.call(this,i)},onAdd:function(i){un.prototype.onAdd.call(this,i),i.fire("popupopen",{popup:this}),this._source&&(this._source.fire("popupopen",{popup:this},!0),this._source instanceof Qn||this._source.on("preclick",ws))},onRemove:function(i){un.prototype.onRemove.call(this,i),i.fire("popupclose",{popup:this}),this._source&&(this._source.fire("popupclose",{popup:this},!0),this._source instanceof Qn||this._source.off("preclick",ws))},getEvents:function(){var i=un.prototype.getEvents.call(this);return(this.options.closeOnClick!==void 0?this.options.closeOnClick:this._map.options.closePopupOnClick)&&(i.preclick=this.close),this.options.keepInView&&(i.moveend=this._adjustPan),i},_initLayout:function(){var i="leaflet-popup",o=this._container=X("div",i+" "+(this.options.className||"")+" leaflet-zoom-animated"),c=this._wrapper=X("div",i+"-content-wrapper",o);if(this._contentNode=X("div",i+"-content",c),po(o),Xh(this._contentNode),Qt(o,"contextmenu",ws),this._tipContainer=X("div",i+"-tip-container",o),this._tip=X("div",i+"-tip",this._tipContainer),this.options.closeButton){var f=this._closeButton=X("a",i+"-close-button",o);f.setAttribute("role","button"),f.setAttribute("aria-label","Close popup"),f.href="#close",f.innerHTML='<span aria-hidden="true">&#215;</span>',Qt(f,"click",function(v){li(v),this.close()},this)}},_updateLayout:function(){var i=this._contentNode,o=i.style;o.width="",o.whiteSpace="nowrap";var c=i.offsetWidth;c=Math.min(c,this.options.maxWidth),c=Math.max(c,this.options.minWidth),o.width=c+1+"px",o.whiteSpace="",o.height="";var f=i.offsetHeight,v=this.options.maxHeight,E="leaflet-popup-scrolled";v&&f>v?(o.height=v+"px",dt(i,E)):Ut(i,E),this._containerWidth=this._container.offsetWidth},_animateZoom:function(i){var o=this._map._latLngToNewLayerPoint(this._latlng,i.zoom,i.center),c=this._getAnchor();ae(this._container,o.add(c))},_adjustPan:function(){if(this.options.autoPan){if(this._map._panAnim&&this._map._panAnim.stop(),this._autopanning){this._autopanning=!1;return}var i=this._map,o=parseInt(z(this._container,"marginBottom"),10)||0,c=this._container.offsetHeight+o,f=this._containerWidth,v=new Y(this._containerLeft,-c-this._containerBottom);v._add(Ge(this._container));var E=i.layerPointToContainerPoint(v),F=tt(this.options.autoPanPadding),$=tt(this.options.autoPanPaddingTopLeft||F),nt=tt(this.options.autoPanPaddingBottomRight||F),vt=i.getSize(),Ht=0,re=0;E.x+f+nt.x>vt.x&&(Ht=E.x+f-vt.x+nt.x),E.x-Ht-$.x<0&&(Ht=E.x-$.x),E.y+c+nt.y>vt.y&&(re=E.y+c-vt.y+nt.y),E.y-re-$.y<0&&(re=E.y-$.y),(Ht||re)&&(this.options.keepInView&&(this._autopanning=!0),i.fire("autopanstart").panBy([Ht,re]))}},_getAnchor:function(){return tt(this._source&&this._source._getPopupAnchor?this._source._getPopupAnchor():[0,0])}}),a_=function(i,o){return new cl(i,o)};Ae.mergeOptions({closePopupOnClick:!0}),Ae.include({openPopup:function(i,o,c){return this._initOverlay(cl,i,o,c).openOn(this),this},closePopup:function(i){return i=arguments.length?i:this._popup,i&&i.close(),this}}),Ki.include({bindPopup:function(i,o){return this._popup=this._initOverlay(cl,this._popup,i,o),this._popupHandlersAdded||(this.on({click:this._openPopup,keypress:this._onKeyPress,remove:this.closePopup,move:this._movePopup}),this._popupHandlersAdded=!0),this},unbindPopup:function(){return this._popup&&(this.off({click:this._openPopup,keypress:this._onKeyPress,remove:this.closePopup,move:this._movePopup}),this._popupHandlersAdded=!1,this._popup=null),this},openPopup:function(i){return this._popup&&(this instanceof Pn||(this._popup._source=this),this._popup._prepareOpen(i||this._latlng)&&this._popup.openOn(this._map)),this},closePopup:function(){return this._popup&&this._popup.close(),this},togglePopup:function(){return this._popup&&this._popup.toggle(this),this},isPopupOpen:function(){return this._popup?this._popup.isOpen():!1},setPopupContent:function(i){return this._popup&&this._popup.setContent(i),this},getPopup:function(){return this._popup},_openPopup:function(i){if(!(!this._popup||!this._map)){Ts(i);var o=i.layer||i.target;if(this._popup._source===o&&!(o instanceof Qn)){this._map.hasLayer(this._popup)?this.closePopup():this.openPopup(i.latlng);return}this._popup._source=o,this.openPopup(i.latlng)}},_movePopup:function(i){this._popup.setLatLng(i.latlng)},_onKeyPress:function(i){i.originalEvent.keyCode===13&&this._openPopup(i)}});var hl=un.extend({options:{pane:"tooltipPane",offset:[0,0],direction:"auto",permanent:!1,sticky:!1,opacity:.9},onAdd:function(i){un.prototype.onAdd.call(this,i),this.setOpacity(this.options.opacity),i.fire("tooltipopen",{tooltip:this}),this._source&&(this.addEventParent(this._source),this._source.fire("tooltipopen",{tooltip:this},!0))},onRemove:function(i){un.prototype.onRemove.call(this,i),i.fire("tooltipclose",{tooltip:this}),this._source&&(this.removeEventParent(this._source),this._source.fire("tooltipclose",{tooltip:this},!0))},getEvents:function(){var i=un.prototype.getEvents.call(this);return this.options.permanent||(i.preclick=this.close),i},_initLayout:function(){var i="leaflet-tooltip",o=i+" "+(this.options.className||"")+" leaflet-zoom-"+(this._zoomAnimated?"animated":"hide");this._contentNode=this._container=X("div",o),this._container.setAttribute("role","tooltip"),this._container.setAttribute("id","leaflet-tooltip-"+l(this))},_updateLayout:function(){},_adjustPan:function(){},_setPosition:function(i){var o,c,f=this._map,v=this._container,E=f.latLngToContainerPoint(f.getCenter()),F=f.layerPointToContainerPoint(i),$=this.options.direction,nt=v.offsetWidth,vt=v.offsetHeight,Ht=tt(this.options.offset),re=this._getAnchor();$==="top"?(o=nt/2,c=vt):$==="bottom"?(o=nt/2,c=0):$==="center"?(o=nt/2,c=vt/2):$==="right"?(o=0,c=vt/2):$==="left"?(o=nt,c=vt/2):F.x<E.x?($="right",o=0,c=vt/2):($="left",o=nt+(Ht.x+re.x)*2,c=vt/2),i=i.subtract(tt(o,c,!0)).add(Ht).add(re),Ut(v,"leaflet-tooltip-right"),Ut(v,"leaflet-tooltip-left"),Ut(v,"leaflet-tooltip-top"),Ut(v,"leaflet-tooltip-bottom"),dt(v,"leaflet-tooltip-"+$),ae(v,i)},_updatePosition:function(){var i=this._map.latLngToLayerPoint(this._latlng);this._setPosition(i)},setOpacity:function(i){this.options.opacity=i,this._container&&kt(this._container,i)},_animateZoom:function(i){var o=this._map._latLngToNewLayerPoint(this._latlng,i.zoom,i.center);this._setPosition(o)},_getAnchor:function(){return tt(this._source&&this._source._getTooltipAnchor&&!this.options.sticky?this._source._getTooltipAnchor():[0,0])}}),l_=function(i,o){return new hl(i,o)};Ae.include({openTooltip:function(i,o,c){return this._initOverlay(hl,i,o,c).openOn(this),this},closeTooltip:function(i){return i.close(),this}}),Ki.include({bindTooltip:function(i,o){return this._tooltip&&this.isTooltipOpen()&&this.unbindTooltip(),this._tooltip=this._initOverlay(hl,this._tooltip,i,o),this._initTooltipInteractions(),this._tooltip.options.permanent&&this._map&&this._map.hasLayer(this)&&this.openTooltip(),this},unbindTooltip:function(){return this._tooltip&&(this._initTooltipInteractions(!0),this.closeTooltip(),this._tooltip=null),this},_initTooltipInteractions:function(i){if(!(!i&&this._tooltipHandlersAdded)){var o=i?"off":"on",c={remove:this.closeTooltip,move:this._moveTooltip};this._tooltip.options.permanent?c.add=this._openTooltip:(c.mouseover=this._openTooltip,c.mouseout=this.closeTooltip,c.click=this._openTooltip,this._map?this._addFocusListeners():c.add=this._addFocusListeners),this._tooltip.options.sticky&&(c.mousemove=this._moveTooltip),this[o](c),this._tooltipHandlersAdded=!i}},openTooltip:function(i){return this._tooltip&&(this instanceof Pn||(this._tooltip._source=this),this._tooltip._prepareOpen(i)&&(this._tooltip.openOn(this._map),this.getElement?this._setAriaDescribedByOnLayer(this):this.eachLayer&&this.eachLayer(this._setAriaDescribedByOnLayer,this))),this},closeTooltip:function(){if(this._tooltip)return this._tooltip.close()},toggleTooltip:function(){return this._tooltip&&this._tooltip.toggle(this),this},isTooltipOpen:function(){return this._tooltip.isOpen()},setTooltipContent:function(i){return this._tooltip&&this._tooltip.setContent(i),this},getTooltip:function(){return this._tooltip},_addFocusListeners:function(){this.getElement?this._addFocusListenersOnLayer(this):this.eachLayer&&this.eachLayer(this._addFocusListenersOnLayer,this)},_addFocusListenersOnLayer:function(i){var o=typeof i.getElement=="function"&&i.getElement();o&&(Qt(o,"focus",function(){this._tooltip._source=i,this.openTooltip()},this),Qt(o,"blur",this.closeTooltip,this))},_setAriaDescribedByOnLayer:function(i){var o=typeof i.getElement=="function"&&i.getElement();o&&o.setAttribute("aria-describedby",this._tooltip._container.id)},_openTooltip:function(i){if(!(!this._tooltip||!this._map)){if(this._map.dragging&&this._map.dragging.moving()&&!this._openOnceFlag){this._openOnceFlag=!0;var o=this;this._map.once("moveend",function(){o._openOnceFlag=!1,o._openTooltip(i)});return}this._tooltip._source=i.layer||i.target,this.openTooltip(this._tooltip.options.sticky?i.latlng:void 0)}},_moveTooltip:function(i){var o=i.latlng,c,f;this._tooltip.options.sticky&&i.originalEvent&&(c=this._map.mouseEventToContainerPoint(i.originalEvent),f=this._map.containerPointToLayerPoint(c),o=this._map.layerPointToLatLng(f)),this._tooltip.setLatLng(o)}});var Mf=rr.extend({options:{iconSize:[12,12],html:!1,bgPos:null,className:"leaflet-div-icon"},createIcon:function(i){var o=i&&i.tagName==="DIV"?i:document.createElement("div"),c=this.options;if(c.html instanceof Element?(K(o),o.appendChild(c.html)):o.innerHTML=c.html!==!1?c.html:"",c.bgPos){var f=tt(c.bgPos);o.style.backgroundPosition=-f.x+"px "+-f.y+"px"}return this._setIconStyles(o,"icon"),o},createShadow:function(){return null}});function c_(i){return new Mf(i)}rr.Default=_o;var vo=Ki.extend({options:{tileSize:256,opacity:1,updateWhenIdle:rt.mobile,updateWhenZooming:!0,updateInterval:200,zIndex:1,bounds:null,minZoom:0,maxZoom:void 0,maxNativeZoom:void 0,minNativeZoom:void 0,noWrap:!1,pane:"tilePane",className:"",keepBuffer:2},initialize:function(i){_(this,i)},onAdd:function(){this._initContainer(),this._levels={},this._tiles={},this._resetView()},beforeAdd:function(i){i._addZoomLimit(this)},onRemove:function(i){this._removeAllTiles(),W(this._container),i._removeZoomLimit(this),this._container=null,this._tileZoom=void 0},bringToFront:function(){return this._map&&(bt(this._container),this._setAutoZIndex(Math.max)),this},bringToBack:function(){return this._map&&(Vt(this._container),this._setAutoZIndex(Math.min)),this},getContainer:function(){return this._container},setOpacity:function(i){return this.options.opacity=i,this._updateOpacity(),this},setZIndex:function(i){return this.options.zIndex=i,this._updateZIndex(),this},isLoading:function(){return this._loading},redraw:function(){if(this._map){this._removeAllTiles();var i=this._clampZoom(this._map.getZoom());i!==this._tileZoom&&(this._tileZoom=i,this._updateLevels()),this._update()}return this},getEvents:function(){var i={viewprereset:this._invalidateAll,viewreset:this._resetView,zoom:this._resetView,moveend:this._onMoveEnd};return this.options.updateWhenIdle||(this._onMove||(this._onMove=h(this._onMoveEnd,this.options.updateInterval,this)),i.move=this._onMove),this._zoomAnimated&&(i.zoomanim=this._animateZoom),i},createTile:function(){return document.createElement("div")},getTileSize:function(){var i=this.options.tileSize;return i instanceof Y?i:new Y(i,i)},_updateZIndex:function(){this._container&&this.options.zIndex!==void 0&&this.options.zIndex!==null&&(this._container.style.zIndex=this.options.zIndex)},_setAutoZIndex:function(i){for(var o=this.getPane().children,c=-i(-1/0,1/0),f=0,v=o.length,E;f<v;f++)E=o[f].style.zIndex,o[f]!==this._container&&E&&(c=i(c,+E));isFinite(c)&&(this.options.zIndex=c+i(-1,1),this._updateZIndex())},_updateOpacity:function(){if(this._map&&!rt.ielt9){kt(this._container,this.options.opacity);var i=+new Date,o=!1,c=!1;for(var f in this._tiles){var v=this._tiles[f];if(!(!v.current||!v.loaded)){var E=Math.min(1,(i-v.loaded)/200);kt(v.el,E),E<1?o=!0:(v.active?c=!0:this._onOpaqueTile(v),v.active=!0)}}c&&!this._noPrune&&this._pruneTiles(),o&&(D(this._fadeFrame),this._fadeFrame=B(this._updateOpacity,this))}},_onOpaqueTile:d,_initContainer:function(){this._container||(this._container=X("div","leaflet-layer "+(this.options.className||"")),this._updateZIndex(),this.options.opacity<1&&this._updateOpacity(),this.getPane().appendChild(this._container))},_updateLevels:function(){var i=this._tileZoom,o=this.options.maxZoom;if(i!==void 0){for(var c in this._levels)c=Number(c),this._levels[c].el.children.length||c===i?(this._levels[c].el.style.zIndex=o-Math.abs(i-c),this._onUpdateLevel(c)):(W(this._levels[c].el),this._removeTilesAtZoom(c),this._onRemoveLevel(c),delete this._levels[c]);var f=this._levels[i],v=this._map;return f||(f=this._levels[i]={},f.el=X("div","leaflet-tile-container leaflet-zoom-animated",this._container),f.el.style.zIndex=o,f.origin=v.project(v.unproject(v.getPixelOrigin()),i).round(),f.zoom=i,this._setZoomTransform(f,v.getCenter(),v.getZoom()),d(f.el.offsetWidth),this._onCreateLevel(f)),this._level=f,f}},_onUpdateLevel:d,_onRemoveLevel:d,_onCreateLevel:d,_pruneTiles:function(){if(this._map){var i,o,c=this._map.getZoom();if(c>this.options.maxZoom||c<this.options.minZoom){this._removeAllTiles();return}for(i in this._tiles)o=this._tiles[i],o.retain=o.current;for(i in this._tiles)if(o=this._tiles[i],o.current&&!o.active){var f=o.coords;this._retainParent(f.x,f.y,f.z,f.z-5)||this._retainChildren(f.x,f.y,f.z,f.z+2)}for(i in this._tiles)this._tiles[i].retain||this._removeTile(i)}},_removeTilesAtZoom:function(i){for(var o in this._tiles)this._tiles[o].coords.z===i&&this._removeTile(o)},_removeAllTiles:function(){for(var i in this._tiles)this._removeTile(i)},_invalidateAll:function(){for(var i in this._levels)W(this._levels[i].el),this._onRemoveLevel(Number(i)),delete this._levels[i];this._removeAllTiles(),this._tileZoom=void 0},_retainParent:function(i,o,c,f){var v=Math.floor(i/2),E=Math.floor(o/2),F=c-1,$=new Y(+v,+E);$.z=+F;var nt=this._tileCoordsToKey($),vt=this._tiles[nt];return vt&&vt.active?(vt.retain=!0,!0):(vt&&vt.loaded&&(vt.retain=!0),F>f?this._retainParent(v,E,F,f):!1)},_retainChildren:function(i,o,c,f){for(var v=2*i;v<2*i+2;v++)for(var E=2*o;E<2*o+2;E++){var F=new Y(v,E);F.z=c+1;var $=this._tileCoordsToKey(F),nt=this._tiles[$];if(nt&&nt.active){nt.retain=!0;continue}else nt&&nt.loaded&&(nt.retain=!0);c+1<f&&this._retainChildren(v,E,c+1,f)}},_resetView:function(i){var o=i&&(i.pinch||i.flyTo);this._setView(this._map.getCenter(),this._map.getZoom(),o,o)},_animateZoom:function(i){this._setView(i.center,i.zoom,!0,i.noUpdate)},_clampZoom:function(i){var o=this.options;return o.minNativeZoom!==void 0&&i<o.minNativeZoom?o.minNativeZoom:o.maxNativeZoom!==void 0&&o.maxNativeZoom<i?o.maxNativeZoom:i},_setView:function(i,o,c,f){var v=Math.round(o);this.options.maxZoom!==void 0&&v>this.options.maxZoom||this.options.minZoom!==void 0&&v<this.options.minZoom?v=void 0:v=this._clampZoom(v);var E=this.options.updateWhenZooming&&v!==this._tileZoom;(!f||E)&&(this._tileZoom=v,this._abortLoading&&this._abortLoading(),this._updateLevels(),this._resetGrid(),v!==void 0&&this._update(i),c||this._pruneTiles(),this._noPrune=!!c),this._setZoomTransforms(i,o)},_setZoomTransforms:function(i,o){for(var c in this._levels)this._setZoomTransform(this._levels[c],i,o)},_setZoomTransform:function(i,o,c){var f=this._map.getZoomScale(c,i.zoom),v=i.origin.multiplyBy(f).subtract(this._map._getNewPixelOrigin(o,c)).round();rt.any3d?Ee(i.el,v,f):ae(i.el,v)},_resetGrid:function(){var i=this._map,o=i.options.crs,c=this._tileSize=this.getTileSize(),f=this._tileZoom,v=this._map.getPixelWorldBounds(this._tileZoom);v&&(this._globalTileRange=this._pxBoundsToTileRange(v)),this._wrapX=o.wrapLng&&!this.options.noWrap&&[Math.floor(i.project([0,o.wrapLng[0]],f).x/c.x),Math.ceil(i.project([0,o.wrapLng[1]],f).x/c.y)],this._wrapY=o.wrapLat&&!this.options.noWrap&&[Math.floor(i.project([o.wrapLat[0],0],f).y/c.x),Math.ceil(i.project([o.wrapLat[1],0],f).y/c.y)]},_onMoveEnd:function(){!this._map||this._map._animatingZoom||this._update()},_getTiledPixelBounds:function(i){var o=this._map,c=o._animatingZoom?Math.max(o._animateToZoom,o.getZoom()):o.getZoom(),f=o.getZoomScale(c,this._tileZoom),v=o.project(i,this._tileZoom).floor(),E=o.getSize().divideBy(f*2);return new j(v.subtract(E),v.add(E))},_update:function(i){var o=this._map;if(o){var c=this._clampZoom(o.getZoom());if(i===void 0&&(i=o.getCenter()),this._tileZoom!==void 0){var f=this._getTiledPixelBounds(i),v=this._pxBoundsToTileRange(f),E=v.getCenter(),F=[],$=this.options.keepBuffer,nt=new j(v.getBottomLeft().subtract([$,-$]),v.getTopRight().add([$,-$]));if(!(isFinite(v.min.x)&&isFinite(v.min.y)&&isFinite(v.max.x)&&isFinite(v.max.y)))throw new Error("Attempted to load an infinite number of tiles");for(var vt in this._tiles){var Ht=this._tiles[vt].coords;(Ht.z!==this._tileZoom||!nt.contains(new Y(Ht.x,Ht.y)))&&(this._tiles[vt].current=!1)}if(Math.abs(c-this._tileZoom)>1){this._setView(i,c);return}for(var re=v.min.y;re<=v.max.y;re++)for(var ye=v.min.x;ye<=v.max.x;ye++){var _i=new Y(ye,re);if(_i.z=this._tileZoom,!!this._isValidTile(_i)){var ri=this._tiles[this._tileCoordsToKey(_i)];ri?ri.current=!0:F.push(_i)}}if(F.sort(function(Ti,cr){return Ti.distanceTo(E)-cr.distanceTo(E)}),F.length!==0){this._loading||(this._loading=!0,this.fire("loading"));var Gi=document.createDocumentFragment();for(ye=0;ye<F.length;ye++)this._addTile(F[ye],Gi);this._level.el.appendChild(Gi)}}}},_isValidTile:function(i){var o=this._map.options.crs;if(!o.infinite){var c=this._globalTileRange;if(!o.wrapLng&&(i.x<c.min.x||i.x>c.max.x)||!o.wrapLat&&(i.y<c.min.y||i.y>c.max.y))return!1}if(!this.options.bounds)return!0;var f=this._tileCoordsToBounds(i);return St(this.options.bounds).overlaps(f)},_keyToBounds:function(i){return this._tileCoordsToBounds(this._keyToTileCoords(i))},_tileCoordsToNwSe:function(i){var o=this._map,c=this.getTileSize(),f=i.scaleBy(c),v=f.add(c),E=o.unproject(f,i.z),F=o.unproject(v,i.z);return[E,F]},_tileCoordsToBounds:function(i){var o=this._tileCoordsToNwSe(i),c=new xt(o[0],o[1]);return this.options.noWrap||(c=this._map.wrapLatLngBounds(c)),c},_tileCoordsToKey:function(i){return i.x+":"+i.y+":"+i.z},_keyToTileCoords:function(i){var o=i.split(":"),c=new Y(+o[0],+o[1]);return c.z=+o[2],c},_removeTile:function(i){var o=this._tiles[i];o&&(W(o.el),delete this._tiles[i],this.fire("tileunload",{tile:o.el,coords:this._keyToTileCoords(i)}))},_initTile:function(i){dt(i,"leaflet-tile");var o=this.getTileSize();i.style.width=o.x+"px",i.style.height=o.y+"px",i.onselectstart=d,i.onmousemove=d,rt.ielt9&&this.options.opacity<1&&kt(i,this.options.opacity)},_addTile:function(i,o){var c=this._getTilePos(i),f=this._tileCoordsToKey(i),v=this.createTile(this._wrapCoords(i),r(this._tileReady,this,i));this._initTile(v),this.createTile.length<2&&B(r(this._tileReady,this,i,null,v)),ae(v,c),this._tiles[f]={el:v,coords:i,current:!0},o.appendChild(v),this.fire("tileloadstart",{tile:v,coords:i})},_tileReady:function(i,o,c){o&&this.fire("tileerror",{error:o,tile:c,coords:i});var f=this._tileCoordsToKey(i);c=this._tiles[f],c&&(c.loaded=+new Date,this._map._fadeAnimated?(kt(c.el,0),D(this._fadeFrame),this._fadeFrame=B(this._updateOpacity,this)):(c.active=!0,this._pruneTiles()),o||(dt(c.el,"leaflet-tile-loaded"),this.fire("tileload",{tile:c.el,coords:i})),this._noTilesToLoad()&&(this._loading=!1,this.fire("load"),rt.ielt9||!this._map._fadeAnimated?B(this._pruneTiles,this):setTimeout(r(this._pruneTiles,this),250)))},_getTilePos:function(i){return i.scaleBy(this.getTileSize()).subtract(this._level.origin)},_wrapCoords:function(i){var o=new Y(this._wrapX?u(i.x,this._wrapX):i.x,this._wrapY?u(i.y,this._wrapY):i.y);return o.z=i.z,o},_pxBoundsToTileRange:function(i){var o=this.getTileSize();return new j(i.min.unscaleBy(o).floor(),i.max.unscaleBy(o).ceil().subtract([1,1]))},_noTilesToLoad:function(){for(var i in this._tiles)if(!this._tiles[i].loaded)return!1;return!0}});function h_(i){return new vo(i)}var lr=vo.extend({options:{minZoom:0,maxZoom:18,subdomains:"abc",errorTileUrl:"",zoomOffset:0,tms:!1,zoomReverse:!1,detectRetina:!1,crossOrigin:!1,referrerPolicy:!1},initialize:function(i,o){this._url=i,o=_(this,o),o.detectRetina&&rt.retina&&o.maxZoom>0?(o.tileSize=Math.floor(o.tileSize/2),o.zoomReverse?(o.zoomOffset--,o.minZoom=Math.min(o.maxZoom,o.minZoom+1)):(o.zoomOffset++,o.maxZoom=Math.max(o.minZoom,o.maxZoom-1)),o.minZoom=Math.max(0,o.minZoom)):o.zoomReverse?o.minZoom=Math.min(o.maxZoom,o.minZoom):o.maxZoom=Math.max(o.minZoom,o.maxZoom),typeof o.subdomains=="string"&&(o.subdomains=o.subdomains.split("")),this.on("tileunload",this._onTileRemove)},setUrl:function(i,o){return this._url===i&&o===void 0&&(o=!0),this._url=i,o||this.redraw(),this},createTile:function(i,o){var c=document.createElement("img");return Qt(c,"load",r(this._tileOnLoad,this,o,c)),Qt(c,"error",r(this._tileOnError,this,o,c)),(this.options.crossOrigin||this.options.crossOrigin==="")&&(c.crossOrigin=this.options.crossOrigin===!0?"":this.options.crossOrigin),typeof this.options.referrerPolicy=="string"&&(c.referrerPolicy=this.options.referrerPolicy),c.alt="",c.src=this.getTileUrl(i),c},getTileUrl:function(i){var o={r:rt.retina?"@2x":"",s:this._getSubdomain(i),x:i.x,y:i.y,z:this._getZoomForUrl()};if(this._map&&!this._map.options.crs.infinite){var c=this._globalTileRange.max.y-i.y;this.options.tms&&(o.y=c),o["-y"]=c}return M(this._url,e(o,this.options))},_tileOnLoad:function(i,o){rt.ielt9?setTimeout(r(i,this,null,o),0):i(null,o)},_tileOnError:function(i,o,c){var f=this.options.errorTileUrl;f&&o.getAttribute("src")!==f&&(o.src=f),i(c,o)},_onTileRemove:function(i){i.tile.onload=null},_getZoomForUrl:function(){var i=this._tileZoom,o=this.options.maxZoom,c=this.options.zoomReverse,f=this.options.zoomOffset;return c&&(i=o-i),i+f},_getSubdomain:function(i){var o=Math.abs(i.x+i.y)%this.options.subdomains.length;return this.options.subdomains[o]},_abortLoading:function(){var i,o;for(i in this._tiles)if(this._tiles[i].coords.z!==this._tileZoom&&(o=this._tiles[i].el,o.onload=d,o.onerror=d,!o.complete)){o.src=I;var c=this._tiles[i].coords;W(o),delete this._tiles[i],this.fire("tileabort",{tile:o,coords:c})}},_removeTile:function(i){var o=this._tiles[i];if(o)return o.el.setAttribute("src",I),vo.prototype._removeTile.call(this,i)},_tileReady:function(i,o,c){if(!(!this._map||c&&c.getAttribute("src")===I))return vo.prototype._tileReady.call(this,i,o,c)}});function Sf(i,o){return new lr(i,o)}var bf=lr.extend({defaultWmsParams:{service:"WMS",request:"GetMap",layers:"",styles:"",format:"image/jpeg",transparent:!1,version:"1.1.1"},options:{crs:null,uppercase:!1},initialize:function(i,o){this._url=i;var c=e({},this.defaultWmsParams);for(var f in o)f in this.options||(c[f]=o[f]);o=_(this,o);var v=o.detectRetina&&rt.retina?2:1,E=this.getTileSize();c.width=E.x*v,c.height=E.y*v,this.wmsParams=c},onAdd:function(i){this._crs=this.options.crs||i.options.crs,this._wmsVersion=parseFloat(this.wmsParams.version);var o=this._wmsVersion>=1.3?"crs":"srs";this.wmsParams[o]=this._crs.code,lr.prototype.onAdd.call(this,i)},getTileUrl:function(i){var o=this._tileCoordsToNwSe(i),c=this._crs,f=ct(c.project(o[0]),c.project(o[1])),v=f.min,E=f.max,F=(this._wmsVersion>=1.3&&this._crs===mf?[v.y,v.x,E.y,E.x]:[v.x,v.y,E.x,E.y]).join(","),$=lr.prototype.getTileUrl.call(this,i);return $+y(this.wmsParams,$,this.options.uppercase)+(this.options.uppercase?"&BBOX=":"&bbox=")+F},setParams:function(i,o){return e(this.wmsParams,i),o||this.redraw(),this}});function u_(i,o){return new bf(i,o)}lr.WMS=bf,Sf.wms=u_;var In=Ki.extend({options:{padding:.1},initialize:function(i){_(this,i),l(this),this._layers=this._layers||{}},onAdd:function(){this._container||(this._initContainer(),dt(this._container,"leaflet-zoom-animated")),this.getPane().appendChild(this._container),this._update(),this.on("update",this._updatePaths,this)},onRemove:function(){this.off("update",this._updatePaths,this),this._destroyContainer()},getEvents:function(){var i={viewreset:this._reset,zoom:this._onZoom,moveend:this._update,zoomend:this._onZoomEnd};return this._zoomAnimated&&(i.zoomanim=this._onAnimZoom),i},_onAnimZoom:function(i){this._updateTransform(i.center,i.zoom)},_onZoom:function(){this._updateTransform(this._map.getCenter(),this._map.getZoom())},_updateTransform:function(i,o){var c=this._map.getZoomScale(o,this._zoom),f=this._map.getSize().multiplyBy(.5+this.options.padding),v=this._map.project(this._center,o),E=f.multiplyBy(-c).add(v).subtract(this._map._getNewPixelOrigin(i,o));rt.any3d?Ee(this._container,E,c):ae(this._container,E)},_reset:function(){this._update(),this._updateTransform(this._center,this._zoom);for(var i in this._layers)this._layers[i]._reset()},_onZoomEnd:function(){for(var i in this._layers)this._layers[i]._project()},_updatePaths:function(){for(var i in this._layers)this._layers[i]._update()},_update:function(){var i=this.options.padding,o=this._map.getSize(),c=this._map.containerPointToLayerPoint(o.multiplyBy(-i)).round();this._bounds=new j(c,c.add(o.multiplyBy(1+i*2)).round()),this._center=this._map.getCenter(),this._zoom=this._map.getZoom()}}),wf=In.extend({options:{tolerance:0},getEvents:function(){var i=In.prototype.getEvents.call(this);return i.viewprereset=this._onViewPreReset,i},_onViewPreReset:function(){this._postponeUpdatePaths=!0},onAdd:function(){In.prototype.onAdd.call(this),this._draw()},_initContainer:function(){var i=this._container=document.createElement("canvas");Qt(i,"mousemove",this._onMouseMove,this),Qt(i,"click dblclick mousedown mouseup contextmenu",this._onClick,this),Qt(i,"mouseout",this._handleMouseOut,this),i._leaflet_disable_events=!0,this._ctx=i.getContext("2d")},_destroyContainer:function(){D(this._redrawRequest),delete this._ctx,W(this._container),Ue(this._container),delete this._container},_updatePaths:function(){if(!this._postponeUpdatePaths){var i;this._redrawBounds=null;for(var o in this._layers)i=this._layers[o],i._update();this._redraw()}},_update:function(){if(!(this._map._animatingZoom&&this._bounds)){In.prototype._update.call(this);var i=this._bounds,o=this._container,c=i.getSize(),f=rt.retina?2:1;ae(o,i.min),o.width=f*c.x,o.height=f*c.y,o.style.width=c.x+"px",o.style.height=c.y+"px",rt.retina&&this._ctx.scale(2,2),this._ctx.translate(-i.min.x,-i.min.y),this.fire("update")}},_reset:function(){In.prototype._reset.call(this),this._postponeUpdatePaths&&(this._postponeUpdatePaths=!1,this._updatePaths())},_initPath:function(i){this._updateDashArray(i),this._layers[l(i)]=i;var o=i._order={layer:i,prev:this._drawLast,next:null};this._drawLast&&(this._drawLast.next=o),this._drawLast=o,this._drawFirst=this._drawFirst||this._drawLast},_addPath:function(i){this._requestRedraw(i)},_removePath:function(i){var o=i._order,c=o.next,f=o.prev;c?c.prev=f:this._drawLast=f,f?f.next=c:this._drawFirst=c,delete i._order,delete this._layers[l(i)],this._requestRedraw(i)},_updatePath:function(i){this._extendRedrawBounds(i),i._project(),i._update(),this._requestRedraw(i)},_updateStyle:function(i){this._updateDashArray(i),this._requestRedraw(i)},_updateDashArray:function(i){if(typeof i.options.dashArray=="string"){var o=i.options.dashArray.split(/[, ]+/),c=[],f,v;for(v=0;v<o.length;v++){if(f=Number(o[v]),isNaN(f))return;c.push(f)}i.options._dashArray=c}else i.options._dashArray=i.options.dashArray},_requestRedraw:function(i){this._map&&(this._extendRedrawBounds(i),this._redrawRequest=this._redrawRequest||B(this._redraw,this))},_extendRedrawBounds:function(i){if(i._pxBounds){var o=(i.options.weight||0)+1;this._redrawBounds=this._redrawBounds||new j,this._redrawBounds.extend(i._pxBounds.min.subtract([o,o])),this._redrawBounds.extend(i._pxBounds.max.add([o,o]))}},_redraw:function(){this._redrawRequest=null,this._redrawBounds&&(this._redrawBounds.min._floor(),this._redrawBounds.max._ceil()),this._clear(),this._draw(),this._redrawBounds=null},_clear:function(){var i=this._redrawBounds;if(i){var o=i.getSize();this._ctx.clearRect(i.min.x,i.min.y,o.x,o.y)}else this._ctx.save(),this._ctx.setTransform(1,0,0,1,0,0),this._ctx.clearRect(0,0,this._container.width,this._container.height),this._ctx.restore()},_draw:function(){var i,o=this._redrawBounds;if(this._ctx.save(),o){var c=o.getSize();this._ctx.beginPath(),this._ctx.rect(o.min.x,o.min.y,c.x,c.y),this._ctx.clip()}this._drawing=!0;for(var f=this._drawFirst;f;f=f.next)i=f.layer,(!o||i._pxBounds&&i._pxBounds.intersects(o))&&i._updatePath();this._drawing=!1,this._ctx.restore()},_updatePoly:function(i,o){if(this._drawing){var c,f,v,E,F=i._parts,$=F.length,nt=this._ctx;if($){for(nt.beginPath(),c=0;c<$;c++){for(f=0,v=F[c].length;f<v;f++)E=F[c][f],nt[f?"lineTo":"moveTo"](E.x,E.y);o&&nt.closePath()}this._fillStroke(nt,i)}}},_updateCircle:function(i){if(!(!this._drawing||i._empty())){var o=i._point,c=this._ctx,f=Math.max(Math.round(i._radius),1),v=(Math.max(Math.round(i._radiusY),1)||f)/f;v!==1&&(c.save(),c.scale(1,v)),c.beginPath(),c.arc(o.x,o.y/v,f,0,Math.PI*2,!1),v!==1&&c.restore(),this._fillStroke(c,i)}},_fillStroke:function(i,o){var c=o.options;c.fill&&(i.globalAlpha=c.fillOpacity,i.fillStyle=c.fillColor||c.color,i.fill(c.fillRule||"evenodd")),c.stroke&&c.weight!==0&&(i.setLineDash&&i.setLineDash(o.options&&o.options._dashArray||[]),i.globalAlpha=c.opacity,i.lineWidth=c.weight,i.strokeStyle=c.color,i.lineCap=c.lineCap,i.lineJoin=c.lineJoin,i.stroke())},_onClick:function(i){for(var o=this._map.mouseEventToLayerPoint(i),c,f,v=this._drawFirst;v;v=v.next)c=v.layer,c.options.interactive&&c._containsPoint(o)&&(!(i.type==="click"||i.type==="preclick")||!this._map._draggableMoved(c))&&(f=c);this._fireEvent(f?[f]:!1,i)},_onMouseMove:function(i){if(!(!this._map||this._map.dragging.moving()||this._map._animatingZoom)){var o=this._map.mouseEventToLayerPoint(i);this._handleMouseHover(i,o)}},_handleMouseOut:function(i){var o=this._hoveredLayer;o&&(Ut(this._container,"leaflet-interactive"),this._fireEvent([o],i,"mouseout"),this._hoveredLayer=null,this._mouseHoverThrottled=!1)},_handleMouseHover:function(i,o){if(!this._mouseHoverThrottled){for(var c,f,v=this._drawFirst;v;v=v.next)c=v.layer,c.options.interactive&&c._containsPoint(o)&&(f=c);f!==this._hoveredLayer&&(this._handleMouseOut(i),f&&(dt(this._container,"leaflet-interactive"),this._fireEvent([f],i,"mouseover"),this._hoveredLayer=f)),this._fireEvent(this._hoveredLayer?[this._hoveredLayer]:!1,i),this._mouseHoverThrottled=!0,setTimeout(r(function(){this._mouseHoverThrottled=!1},this),32)}},_fireEvent:function(i,o,c){this._map._fireDOMEvent(o,c||o.type,i)},_bringToFront:function(i){var o=i._order;if(o){var c=o.next,f=o.prev;if(c)c.prev=f;else return;f?f.next=c:c&&(this._drawFirst=c),o.prev=this._drawLast,this._drawLast.next=o,o.next=null,this._drawLast=o,this._requestRedraw(i)}},_bringToBack:function(i){var o=i._order;if(o){var c=o.next,f=o.prev;if(f)f.next=c;else return;c?c.prev=f:f&&(this._drawLast=f),o.prev=null,o.next=this._drawFirst,this._drawFirst.prev=o,this._drawFirst=o,this._requestRedraw(i)}}});function Tf(i){return rt.canvas?new wf(i):null}var xo=(function(){try{return document.namespaces.add("lvml","urn:schemas-microsoft-com:vml"),function(i){return document.createElement("<lvml:"+i+' class="lvml">')}}catch{}return function(i){return document.createElement("<"+i+' xmlns="urn:schemas-microsoft.com:vml" class="lvml">')}})(),d_={_initContainer:function(){this._container=X("div","leaflet-vml-container")},_update:function(){this._map._animatingZoom||(In.prototype._update.call(this),this.fire("update"))},_initPath:function(i){var o=i._container=xo("shape");dt(o,"leaflet-vml-shape "+(this.options.className||"")),o.coordsize="1 1",i._path=xo("path"),o.appendChild(i._path),this._updateStyle(i),this._layers[l(i)]=i},_addPath:function(i){var o=i._container;this._container.appendChild(o),i.options.interactive&&i.addInteractiveTarget(o)},_removePath:function(i){var o=i._container;W(o),i.removeInteractiveTarget(o),delete this._layers[l(i)]},_updateStyle:function(i){var o=i._stroke,c=i._fill,f=i.options,v=i._container;v.stroked=!!f.stroke,v.filled=!!f.fill,f.stroke?(o||(o=i._stroke=xo("stroke")),v.appendChild(o),o.weight=f.weight+"px",o.color=f.color,o.opacity=f.opacity,f.dashArray?o.dashStyle=x(f.dashArray)?f.dashArray.join(" "):f.dashArray.replace(/( *, *)/g," "):o.dashStyle="",o.endcap=f.lineCap.replace("butt","flat"),o.joinstyle=f.lineJoin):o&&(v.removeChild(o),i._stroke=null),f.fill?(c||(c=i._fill=xo("fill")),v.appendChild(c),c.color=f.fillColor||f.color,c.opacity=f.fillOpacity):c&&(v.removeChild(c),i._fill=null)},_updateCircle:function(i){var o=i._point.round(),c=Math.round(i._radius),f=Math.round(i._radiusY||c);this._setPath(i,i._empty()?"M0 0":"AL "+o.x+","+o.y+" "+c+","+f+" 0,"+65535*360)},_setPath:function(i,o){i._path.v=o},_bringToFront:function(i){bt(i._container)},_bringToBack:function(i){Vt(i._container)}},ul=rt.vml?xo:Se,yo=In.extend({_initContainer:function(){this._container=ul("svg"),this._container.setAttribute("pointer-events","none"),this._rootGroup=ul("g"),this._container.appendChild(this._rootGroup)},_destroyContainer:function(){W(this._container),Ue(this._container),delete this._container,delete this._rootGroup,delete this._svgSize},_update:function(){if(!(this._map._animatingZoom&&this._bounds)){In.prototype._update.call(this);var i=this._bounds,o=i.getSize(),c=this._container;(!this._svgSize||!this._svgSize.equals(o))&&(this._svgSize=o,c.setAttribute("width",o.x),c.setAttribute("height",o.y)),ae(c,i.min),c.setAttribute("viewBox",[i.min.x,i.min.y,o.x,o.y].join(" ")),this.fire("update")}},_initPath:function(i){var o=i._path=ul("path");i.options.className&&dt(o,i.options.className),i.options.interactive&&dt(o,"leaflet-interactive"),this._updateStyle(i),this._layers[l(i)]=i},_addPath:function(i){this._rootGroup||this._initContainer(),this._rootGroup.appendChild(i._path),i.addInteractiveTarget(i._path)},_removePath:function(i){W(i._path),i.removeInteractiveTarget(i._path),delete this._layers[l(i)]},_updatePath:function(i){i._project(),i._update()},_updateStyle:function(i){var o=i._path,c=i.options;o&&(c.stroke?(o.setAttribute("stroke",c.color),o.setAttribute("stroke-opacity",c.opacity),o.setAttribute("stroke-width",c.weight),o.setAttribute("stroke-linecap",c.lineCap),o.setAttribute("stroke-linejoin",c.lineJoin),c.dashArray?o.setAttribute("stroke-dasharray",c.dashArray):o.removeAttribute("stroke-dasharray"),c.dashOffset?o.setAttribute("stroke-dashoffset",c.dashOffset):o.removeAttribute("stroke-dashoffset")):o.setAttribute("stroke","none"),c.fill?(o.setAttribute("fill",c.fillColor||c.color),o.setAttribute("fill-opacity",c.fillOpacity),o.setAttribute("fill-rule",c.fillRule||"evenodd")):o.setAttribute("fill","none"))},_updatePoly:function(i,o){this._setPath(i,ut(i._parts,o))},_updateCircle:function(i){var o=i._point,c=Math.max(Math.round(i._radius),1),f=Math.max(Math.round(i._radiusY),1)||c,v="a"+c+","+f+" 0 1,0 ",E=i._empty()?"M0 0":"M"+(o.x-c)+","+o.y+v+c*2+",0 "+v+-c*2+",0 ";this._setPath(i,E)},_setPath:function(i,o){i._path.setAttribute("d",o)},_bringToFront:function(i){bt(i._path)},_bringToBack:function(i){Vt(i._path)}});rt.vml&&yo.include(d_);function Ef(i){return rt.svg||rt.vml?new yo(i):null}Ae.include({getRenderer:function(i){var o=i.options.renderer||this._getPaneRenderer(i.options.pane)||this.options.renderer||this._renderer;return o||(o=this._renderer=this._createRenderer()),this.hasLayer(o)||this.addLayer(o),o},_getPaneRenderer:function(i){if(i==="overlayPane"||i===void 0)return!1;var o=this._paneRenderers[i];return o===void 0&&(o=this._createRenderer({pane:i}),this._paneRenderers[i]=o),o},_createRenderer:function(i){return this.options.preferCanvas&&Tf(i)||Ef(i)}});var Af=or.extend({initialize:function(i,o){or.prototype.initialize.call(this,this._boundsToLatLngs(i),o)},setBounds:function(i){return this.setLatLngs(this._boundsToLatLngs(i))},_boundsToLatLngs:function(i){return i=St(i),[i.getSouthWest(),i.getNorthWest(),i.getNorthEast(),i.getSouthEast()]}});function f_(i,o){return new Af(i,o)}yo.create=ul,yo.pointsToPath=ut,Ln.geometryToLayer=sl,Ln.coordsToLatLng=tu,Ln.coordsToLatLngs=rl,Ln.latLngToCoords=eu,Ln.latLngsToCoords=ol,Ln.getFeature=ar,Ln.asFeature=al,Ae.mergeOptions({boxZoom:!0});var Cf=hn.extend({initialize:function(i){this._map=i,this._container=i._container,this._pane=i._panes.overlayPane,this._resetStateTimeout=0,i.on("unload",this._destroy,this)},addHooks:function(){Qt(this._container,"mousedown",this._onMouseDown,this)},removeHooks:function(){Ue(this._container,"mousedown",this._onMouseDown,this)},moved:function(){return this._moved},_destroy:function(){W(this._pane),delete this._pane},_resetState:function(){this._resetStateTimeout=0,this._moved=!1},_clearDeferredResetState:function(){this._resetStateTimeout!==0&&(clearTimeout(this._resetStateTimeout),this._resetStateTimeout=0)},_onMouseDown:function(i){if(!i.shiftKey||i.which!==1&&i.button!==1)return!1;this._clearDeferredResetState(),this._resetState(),Wt(),Qe(),this._startPoint=this._map.mouseEventToContainerPoint(i),Qt(document,{contextmenu:Ts,mousemove:this._onMouseMove,mouseup:this._onMouseUp,keydown:this._onKeyDown},this)},_onMouseMove:function(i){this._moved||(this._moved=!0,this._box=X("div","leaflet-zoom-box",this._container),dt(this._container,"leaflet-crosshair"),this._map.fire("boxzoomstart")),this._point=this._map.mouseEventToContainerPoint(i);var o=new j(this._point,this._startPoint),c=o.getSize();ae(this._box,o.min),this._box.style.width=c.x+"px",this._box.style.height=c.y+"px"},_finish:function(){this._moved&&(W(this._box),Ut(this._container,"leaflet-crosshair")),Ye(),Kn(),Ue(document,{contextmenu:Ts,mousemove:this._onMouseMove,mouseup:this._onMouseUp,keydown:this._onKeyDown},this)},_onMouseUp:function(i){if(!(i.which!==1&&i.button!==1)&&(this._finish(),!!this._moved)){this._clearDeferredResetState(),this._resetStateTimeout=setTimeout(r(this._resetState,this),0);var o=new xt(this._map.containerPointToLatLng(this._startPoint),this._map.containerPointToLatLng(this._point));this._map.fitBounds(o).fire("boxzoomend",{boxZoomBounds:o})}},_onKeyDown:function(i){i.keyCode===27&&(this._finish(),this._clearDeferredResetState(),this._resetState())}});Ae.addInitHook("addHandler","boxZoom",Cf),Ae.mergeOptions({doubleClickZoom:!0});var Pf=hn.extend({addHooks:function(){this._map.on("dblclick",this._onDoubleClick,this)},removeHooks:function(){this._map.off("dblclick",this._onDoubleClick,this)},_onDoubleClick:function(i){var o=this._map,c=o.getZoom(),f=o.options.zoomDelta,v=i.originalEvent.shiftKey?c-f:c+f;o.options.doubleClickZoom==="center"?o.setZoom(v):o.setZoomAround(i.containerPoint,v)}});Ae.addInitHook("addHandler","doubleClickZoom",Pf),Ae.mergeOptions({dragging:!0,inertia:!0,inertiaDeceleration:3400,inertiaMaxSpeed:1/0,easeLinearity:.2,worldCopyJump:!1,maxBoundsViscosity:0});var Rf=hn.extend({addHooks:function(){if(!this._draggable){var i=this._map;this._draggable=new $n(i._mapPane,i._container),this._draggable.on({dragstart:this._onDragStart,drag:this._onDrag,dragend:this._onDragEnd},this),this._draggable.on("predrag",this._onPreDragLimit,this),i.options.worldCopyJump&&(this._draggable.on("predrag",this._onPreDragWrap,this),i.on("zoomend",this._onZoomEnd,this),i.whenReady(this._onZoomEnd,this))}dt(this._map._container,"leaflet-grab leaflet-touch-drag"),this._draggable.enable(),this._positions=[],this._times=[]},removeHooks:function(){Ut(this._map._container,"leaflet-grab"),Ut(this._map._container,"leaflet-touch-drag"),this._draggable.disable()},moved:function(){return this._draggable&&this._draggable._moved},moving:function(){return this._draggable&&this._draggable._moving},_onDragStart:function(){var i=this._map;if(i._stop(),this._map.options.maxBounds&&this._map.options.maxBoundsViscosity){var o=St(this._map.options.maxBounds);this._offsetLimit=ct(this._map.latLngToContainerPoint(o.getNorthWest()).multiplyBy(-1),this._map.latLngToContainerPoint(o.getSouthEast()).multiplyBy(-1).add(this._map.getSize())),this._viscosity=Math.min(1,Math.max(0,this._map.options.maxBoundsViscosity))}else this._offsetLimit=null;i.fire("movestart").fire("dragstart"),i.options.inertia&&(this._positions=[],this._times=[])},_onDrag:function(i){if(this._map.options.inertia){var o=this._lastTime=+new Date,c=this._lastPos=this._draggable._absPos||this._draggable._newPos;this._positions.push(c),this._times.push(o),this._prunePositions(o)}this._map.fire("move",i).fire("drag",i)},_prunePositions:function(i){for(;this._positions.length>1&&i-this._times[0]>50;)this._positions.shift(),this._times.shift()},_onZoomEnd:function(){var i=this._map.getSize().divideBy(2),o=this._map.latLngToLayerPoint([0,0]);this._initialWorldOffset=o.subtract(i).x,this._worldWidth=this._map.getPixelWorldBounds().getSize().x},_viscousLimit:function(i,o){return i-(i-o)*this._viscosity},_onPreDragLimit:function(){if(!(!this._viscosity||!this._offsetLimit)){var i=this._draggable._newPos.subtract(this._draggable._startPos),o=this._offsetLimit;i.x<o.min.x&&(i.x=this._viscousLimit(i.x,o.min.x)),i.y<o.min.y&&(i.y=this._viscousLimit(i.y,o.min.y)),i.x>o.max.x&&(i.x=this._viscousLimit(i.x,o.max.x)),i.y>o.max.y&&(i.y=this._viscousLimit(i.y,o.max.y)),this._draggable._newPos=this._draggable._startPos.add(i)}},_onPreDragWrap:function(){var i=this._worldWidth,o=Math.round(i/2),c=this._initialWorldOffset,f=this._draggable._newPos.x,v=(f-o+c)%i+o-c,E=(f+o+c)%i-o-c,F=Math.abs(v+c)<Math.abs(E+c)?v:E;this._draggable._absPos=this._draggable._newPos.clone(),this._draggable._newPos.x=F},_onDragEnd:function(i){var o=this._map,c=o.options,f=!c.inertia||i.noInertia||this._times.length<2;if(o.fire("dragend",i),f)o.fire("moveend");else{this._prunePositions(+new Date);var v=this._lastPos.subtract(this._positions[0]),E=(this._lastTime-this._times[0])/1e3,F=c.easeLinearity,$=v.multiplyBy(F/E),nt=$.distanceTo([0,0]),vt=Math.min(c.inertiaMaxSpeed,nt),Ht=$.multiplyBy(vt/nt),re=vt/(c.inertiaDeceleration*F),ye=Ht.multiplyBy(-re/2).round();!ye.x&&!ye.y?o.fire("moveend"):(ye=o._limitOffset(ye,o.options.maxBounds),B(function(){o.panBy(ye,{duration:re,easeLinearity:F,noMoveStart:!0,animate:!0})}))}}});Ae.addInitHook("addHandler","dragging",Rf),Ae.mergeOptions({keyboard:!0,keyboardPanDelta:80});var Lf=hn.extend({keyCodes:{left:[37],right:[39],down:[40],up:[38],zoomIn:[187,107,61,171],zoomOut:[189,109,54,173]},initialize:function(i){this._map=i,this._setPanDelta(i.options.keyboardPanDelta),this._setZoomDelta(i.options.zoomDelta)},addHooks:function(){var i=this._map._container;i.tabIndex<=0&&(i.tabIndex="0"),Qt(i,{focus:this._onFocus,blur:this._onBlur,mousedown:this._onMouseDown},this),this._map.on({focus:this._addHooks,blur:this._removeHooks},this)},removeHooks:function(){this._removeHooks(),Ue(this._map._container,{focus:this._onFocus,blur:this._onBlur,mousedown:this._onMouseDown},this),this._map.off({focus:this._addHooks,blur:this._removeHooks},this)},_onMouseDown:function(){if(!this._focused){var i=document.body,o=document.documentElement,c=i.scrollTop||o.scrollTop,f=i.scrollLeft||o.scrollLeft;this._map._container.focus(),window.scrollTo(f,c)}},_onFocus:function(){this._focused=!0,this._map.fire("focus")},_onBlur:function(){this._focused=!1,this._map.fire("blur")},_setPanDelta:function(i){var o=this._panKeys={},c=this.keyCodes,f,v;for(f=0,v=c.left.length;f<v;f++)o[c.left[f]]=[-1*i,0];for(f=0,v=c.right.length;f<v;f++)o[c.right[f]]=[i,0];for(f=0,v=c.down.length;f<v;f++)o[c.down[f]]=[0,i];for(f=0,v=c.up.length;f<v;f++)o[c.up[f]]=[0,-1*i]},_setZoomDelta:function(i){var o=this._zoomKeys={},c=this.keyCodes,f,v;for(f=0,v=c.zoomIn.length;f<v;f++)o[c.zoomIn[f]]=i;for(f=0,v=c.zoomOut.length;f<v;f++)o[c.zoomOut[f]]=-i},_addHooks:function(){Qt(document,"keydown",this._onKeyDown,this)},_removeHooks:function(){Ue(document,"keydown",this._onKeyDown,this)},_onKeyDown:function(i){if(!(i.altKey||i.ctrlKey||i.metaKey)){var o=i.keyCode,c=this._map,f;if(o in this._panKeys){if(!c._panAnim||!c._panAnim._inProgress)if(f=this._panKeys[o],i.shiftKey&&(f=tt(f).multiplyBy(3)),c.options.maxBounds&&(f=c._limitOffset(tt(f),c.options.maxBounds)),c.options.worldCopyJump){var v=c.wrapLatLng(c.unproject(c.project(c.getCenter()).add(f)));c.panTo(v)}else c.panBy(f)}else if(o in this._zoomKeys)c.setZoom(c.getZoom()+(i.shiftKey?3:1)*this._zoomKeys[o]);else if(o===27&&c._popup&&c._popup.options.closeOnEscapeKey)c.closePopup();else return;Ts(i)}}});Ae.addInitHook("addHandler","keyboard",Lf),Ae.mergeOptions({scrollWheelZoom:!0,wheelDebounceTime:40,wheelPxPerZoomLevel:60});var If=hn.extend({addHooks:function(){Qt(this._map._container,"wheel",this._onWheelScroll,this),this._delta=0},removeHooks:function(){Ue(this._map._container,"wheel",this._onWheelScroll,this)},_onWheelScroll:function(i){var o=ef(i),c=this._map.options.wheelDebounceTime;this._delta+=o,this._lastMousePos=this._map.mouseEventToContainerPoint(i),this._startTime||(this._startTime=+new Date);var f=Math.max(c-(+new Date-this._startTime),0);clearTimeout(this._timer),this._timer=setTimeout(r(this._performZoom,this),f),Ts(i)},_performZoom:function(){var i=this._map,o=i.getZoom(),c=this._map.options.zoomSnap||0;i._stop();var f=this._delta/(this._map.options.wheelPxPerZoomLevel*4),v=4*Math.log(2/(1+Math.exp(-Math.abs(f))))/Math.LN2,E=c?Math.ceil(v/c)*c:v,F=i._limitZoom(o+(this._delta>0?E:-E))-o;this._delta=0,this._startTime=null,F&&(i.options.scrollWheelZoom==="center"?i.setZoom(o+F):i.setZoomAround(this._lastMousePos,o+F))}});Ae.addInitHook("addHandler","scrollWheelZoom",If);var p_=600;Ae.mergeOptions({tapHold:rt.touchNative&&rt.safari&&rt.mobile,tapTolerance:15});var Nf=hn.extend({addHooks:function(){Qt(this._map._container,"touchstart",this._onDown,this)},removeHooks:function(){Ue(this._map._container,"touchstart",this._onDown,this)},_onDown:function(i){if(clearTimeout(this._holdTimeout),i.touches.length===1){var o=i.touches[0];this._startPos=this._newPos=new Y(o.clientX,o.clientY),this._holdTimeout=setTimeout(r(function(){this._cancel(),this._isTapValid()&&(Qt(document,"touchend",li),Qt(document,"touchend touchcancel",this._cancelClickPrevent),this._simulateEvent("contextmenu",o))},this),p_),Qt(document,"touchend touchcancel contextmenu",this._cancel,this),Qt(document,"touchmove",this._onMove,this)}},_cancelClickPrevent:function i(){Ue(document,"touchend",li),Ue(document,"touchend touchcancel",i)},_cancel:function(){clearTimeout(this._holdTimeout),Ue(document,"touchend touchcancel contextmenu",this._cancel,this),Ue(document,"touchmove",this._onMove,this)},_onMove:function(i){var o=i.touches[0];this._newPos=new Y(o.clientX,o.clientY)},_isTapValid:function(){return this._newPos.distanceTo(this._startPos)<=this._map.options.tapTolerance},_simulateEvent:function(i,o){var c=new MouseEvent(i,{bubbles:!0,cancelable:!0,view:window,screenX:o.screenX,screenY:o.screenY,clientX:o.clientX,clientY:o.clientY});c._simulated=!0,o.target.dispatchEvent(c)}});Ae.addInitHook("addHandler","tapHold",Nf),Ae.mergeOptions({touchZoom:rt.touch,bounceAtZoomLimits:!0});var Df=hn.extend({addHooks:function(){dt(this._map._container,"leaflet-touch-zoom"),Qt(this._map._container,"touchstart",this._onTouchStart,this)},removeHooks:function(){Ut(this._map._container,"leaflet-touch-zoom"),Ue(this._map._container,"touchstart",this._onTouchStart,this)},_onTouchStart:function(i){var o=this._map;if(!(!i.touches||i.touches.length!==2||o._animatingZoom||this._zooming)){var c=o.mouseEventToContainerPoint(i.touches[0]),f=o.mouseEventToContainerPoint(i.touches[1]);this._centerPoint=o.getSize()._divideBy(2),this._startLatLng=o.containerPointToLatLng(this._centerPoint),o.options.touchZoom!=="center"&&(this._pinchStartLatLng=o.containerPointToLatLng(c.add(f)._divideBy(2))),this._startDist=c.distanceTo(f),this._startZoom=o.getZoom(),this._moved=!1,this._zooming=!0,o._stop(),Qt(document,"touchmove",this._onTouchMove,this),Qt(document,"touchend touchcancel",this._onTouchEnd,this),li(i)}},_onTouchMove:function(i){if(!(!i.touches||i.touches.length!==2||!this._zooming)){var o=this._map,c=o.mouseEventToContainerPoint(i.touches[0]),f=o.mouseEventToContainerPoint(i.touches[1]),v=c.distanceTo(f)/this._startDist;if(this._zoom=o.getScaleZoom(v,this._startZoom),!o.options.bounceAtZoomLimits&&(this._zoom<o.getMinZoom()&&v<1||this._zoom>o.getMaxZoom()&&v>1)&&(this._zoom=o._limitZoom(this._zoom)),o.options.touchZoom==="center"){if(this._center=this._startLatLng,v===1)return}else{var E=c._add(f)._divideBy(2)._subtract(this._centerPoint);if(v===1&&E.x===0&&E.y===0)return;this._center=o.unproject(o.project(this._pinchStartLatLng,this._zoom).subtract(E),this._zoom)}this._moved||(o._moveStart(!0,!1),this._moved=!0),D(this._animRequest);var F=r(o._move,o,this._center,this._zoom,{pinch:!0,round:!1},void 0);this._animRequest=B(F,this,!0),li(i)}},_onTouchEnd:function(){if(!this._moved||!this._zooming){this._zooming=!1;return}this._zooming=!1,D(this._animRequest),Ue(document,"touchmove",this._onTouchMove,this),Ue(document,"touchend touchcancel",this._onTouchEnd,this),this._map.options.zoomAnimation?this._map._animateZoom(this._center,this._map._limitZoom(this._zoom),!0,this._map.options.zoomSnap):this._map._resetView(this._center,this._map._limitZoom(this._zoom))}});Ae.addInitHook("addHandler","touchZoom",Df),Ae.BoxZoom=Cf,Ae.DoubleClickZoom=Pf,Ae.Drag=Rf,Ae.Keyboard=Lf,Ae.ScrollWheelZoom=If,Ae.TapHold=Nf,Ae.TouchZoom=Df,s.Bounds=j,s.Browser=rt,s.CRS=wt,s.Canvas=wf,s.Circle=jh,s.CircleMarker=nl,s.Class=Z,s.Control=Ji,s.DivIcon=Mf,s.DivOverlay=un,s.DomEvent=Ig,s.DomUtil=Je,s.Draggable=$n,s.Evented=et,s.FeatureGroup=Pn,s.GeoJSON=Ln,s.GridLayer=vo,s.Handler=hn,s.Icon=rr,s.ImageOverlay=ll,s.LatLng=Bt,s.LatLngBounds=xt,s.Layer=Ki,s.LayerGroup=sr,s.LineUtil=Xg,s.Map=Ae,s.Marker=il,s.Mixin=zg,s.Path=Qn,s.Point=Y,s.PolyUtil=kg,s.Polygon=or,s.Polyline=Rn,s.Popup=cl,s.PosAnimation=nf,s.Projection=Zg,s.Rectangle=Af,s.Renderer=In,s.SVG=yo,s.SVGOverlay=yf,s.TileLayer=lr,s.Tooltip=hl,s.Transformation=Yt,s.Util=H,s.VideoOverlay=xf,s.bind=r,s.bounds=ct,s.canvas=Tf,s.circle=t_,s.circleMarker=jg,s.control=mo,s.divIcon=c_,s.extend=e,s.featureGroup=Kg,s.geoJSON=vf,s.geoJson=n_,s.gridLayer=h_,s.icon=$g,s.imageOverlay=s_,s.latLng=Q,s.latLngBounds=St,s.layerGroup=Jg,s.map=Ng,s.marker=Qg,s.point=tt,s.polygon=i_,s.polyline=e_,s.popup=a_,s.rectangle=f_,s.setOptions=_,s.stamp=l,s.svg=Ef,s.svgOverlay=o_,s.tileLayer=Sf,s.tooltip=l_,s.transformation=Re,s.version=t,s.videoOverlay=r_;var m_=window.L;s.noConflict=function(){return window.L=m_,this},window.L=s}))});var bp=0,Vu=1,wp=2;var Gs=1,Tp=2,Xr=3,cs=0,ui=1,Oi=2,Hn=0,Zr=1,Vs=2,Hu=3,Wu=4,Ep=5;var Hs=100,Ap=101,Cp=102,Pp=103,Rp=104,Lp=200,Ip=201,Np=202,Dp=203,Xu=204,Zu=205,Op=206,Up=207,Fp=208,Bp=209,zp=210,kp=211,Gp=212,Vp=213,Hp=214,Zl=0,ql=1,Yl=2,Pr=3,Jl=4,Kl=5,$l=6,Ql=7,qu=0,Wp=1,Xp=2,yn=0,ma=1,ga=2,_a=3,Ws=4,va=5,xa=6,ya=7;var Yu=300,Wn=301,hs=302,Ma=303,Sa=304,jl=1e3,pn=1001,tc=1002,Ze=1003,Ac=1004;var Ju=1005;var xi=1006,Zp=1007;var Xs=1008;var Ei=1009,Ku=1010,$u=1011,qr=1012,Cc=1013,rn=1014,Ui=1015,ii=1016,Pc=1017,Rc=1018,Zs=1020,Qu=35902,ju=35899,td=1021,ed=1022,on=1023,gn=1026,Mn=1027,Lc=1028,Ic=1029,us=1030,Nc=1031;var Dc=1033,ba=33776,wa=33777,Ta=33778,Ea=33779,Oc=35840,Uc=35841,Fc=35842,Bc=35843,zc=36196,kc=37492,Gc=37496,Vc=37488,Hc=37489,Aa=37490,Wc=37491,Xc=37808,Zc=37809,qc=37810,Yc=37811,Jc=37812,Kc=37813,$c=37814,Qc=37815,jc=37816,th=37817,eh=37818,ih=37819,nh=37820,sh=37821,rh=36492,oh=36494,ah=36495,lh=36283,ch=36284,Ca=36285,hh=36286;var Oo=2300,ec=2301,Wl=2302,Ru=2303,Lu=2400,Iu=2401,Nu=2402;var qp=3200;var uh=0,Yp=1,Xn="",ci="srgb",Uo="srgb-linear",Fo="linear",Ce="srgb";var Xl=7680;var Jp=519,Kp=512,$p=513,Qp=514,id=515,jp=516,tm=517,nd=518,sd=519,rd=35044;var od="300 es",Hi=2e3,Rr=2001;function I_(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}var N_={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(N_.Float16Array=Float16Array);function D_(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function Bo(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function em(){let s=Bo("canvas");return s.style.display="block",s}var zf={},Lr=null;function zo(...s){let t="THREE."+s.shift();Lr?Lr("log",t,...s):console.log(t,...s)}function im(s){let t=s[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=s[1];e&&e.isStackTrace?s[0]+=" "+e.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function se(...s){s=im(s);let t="THREE."+s.shift();if(Lr)Lr("warn",t,...s);else{let e=s[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...s)}}function ee(...s){s=im(s);let t="THREE."+s.shift();if(Lr)Lr("error",t,...s);else{let e=s[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...s)}}function mn(...s){let t=s.join(" ");t in zf||(zf[t]=!0,se(...s))}function nm(s,t,e){return new Promise(function(n,r){function a(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:r();break;case s.TIMEOUT_EXPIRED:setTimeout(a,e);break;default:n()}}setTimeout(a,e)})}var sm={[Zl]:Zl,[Yl]:$l,[Jl]:Jl,[Pr]:Kl,[ql]:ql,[$l]:Yl,[Ql]:Ql,[Kl]:Pr},_n=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let r=n[t];if(r!==void 0){let a=r.indexOf(e);a!==-1&&r.splice(a,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let r=n.slice(0);for(let a=0,l=r.length;a<l;a++)r[a].call(this,t);t.target=null}}},fi=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],kf=1234567,Lo=Math.PI/180,Ir=180/Math.PI;function Zn(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(fi[s&255]+fi[s>>8&255]+fi[s>>16&255]+fi[s>>24&255]+"-"+fi[t&255]+fi[t>>8&255]+"-"+fi[t>>16&15|64]+fi[t>>24&255]+"-"+fi[e&63|128]+fi[e>>8&255]+"-"+fi[e>>16&255]+fi[e>>24&255]+fi[n&255]+fi[n>>8&255]+fi[n>>16&255]+fi[n>>24&255]).toLowerCase()}function ve(s,t,e){return Math.max(t,Math.min(e,s))}function ad(s,t){return(s%t+t)%t}function O_(s,t,e,n,r){return n+(s-t)*(r-n)/(e-t)}function U_(s,t,e){return s!==t?(e-s)/(t-s):0}function Io(s,t,e){return(1-e)*s+e*t}function F_(s,t,e,n){return Io(s,t,1-Math.exp(-e*n))}function B_(s,t=1){return t-Math.abs(ad(s,t*2)-t)}function z_(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*(3-2*s))}function k_(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*s*(s*(s*6-15)+10))}function G_(s,t){return s+Math.floor(Math.random()*(t-s+1))}function V_(s,t){return s+Math.random()*(t-s)}function H_(s){return s*(.5-Math.random())}function W_(s){s!==void 0&&(kf=s);let t=kf+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function X_(s){return s*Lo}function Z_(s){return s*Ir}function q_(s){return s>0&&Number.isInteger(s)&&2**Math.round(Math.log2(s))===s}function Y_(s){return Math.pow(2,Math.ceil(Math.log2(s)))}function Pa(s){return Math.pow(2,Math.floor(Math.log2(s)))}function J_(s,t,e,n,r){let a=Math.cos,l=Math.sin,h=a(e/2),u=l(e/2),d=a((t+n)/2),p=l((t+n)/2),g=a((t-n)/2),m=l((t-n)/2),_=a((n-t)/2),y=l((n-t)/2);switch(r){case"XYX":s.set(h*p,u*g,u*m,h*d);break;case"YZY":s.set(u*m,h*p,u*g,h*d);break;case"ZXZ":s.set(u*g,u*m,h*p,h*d);break;case"XZX":s.set(h*p,u*y,u*_,h*d);break;case"YXY":s.set(u*_,h*p,u*y,h*d);break;case"ZYZ":s.set(u*y,u*_,h*p,h*d);break;default:se("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function dh(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function ld(s,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return s;let e=dh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/e,-1)}function cd(s,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return s;let e=dh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*e)}var Ra={DEG2RAD:Lo,RAD2DEG:Ir,generateUUID:Zn,clamp:ve,euclideanModulo:ad,mapLinear:O_,inverseLerp:U_,lerp:Io,damp:F_,pingpong:B_,smoothstep:z_,smootherstep:k_,randInt:G_,randFloat:V_,randFloatSpread:H_,seededRandom:W_,degToRad:X_,radToDeg:Z_,isPowerOfTwo:q_,ceilPowerOfTwo:Y_,floorPowerOfTwo:Pa,setQuaternionFromProperEuler:J_,normalize:cd,denormalize:ld},mt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6],this.y=r[1]*e+r[4]*n+r[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ve(this.x,t.x,e.x),this.y=ve(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ve(this.x,t,e),this.y=ve(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ve(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ve(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),r=Math.sin(e),a=this.x-t.x,l=this.y-t.y;return this.x=a*n-l*r+t.x,this.y=a*r+l*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Xi=class{constructor(t=0,e=0,n=0,r=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=r}static slerpFlat(t,e,n,r,a,l,h){let u=n[r+0],d=n[r+1],p=n[r+2],g=n[r+3],m=a[l+0],_=a[l+1],y=a[l+2],b=a[l+3];if(g!==b||u!==m||d!==_||p!==y){let M=u*m+d*_+p*y+g*b;M<0&&(m=-m,_=-_,y=-y,b=-b,M=-M);let x=1-h;if(M<.9995){let A=Math.acos(M),I=Math.sin(A);x=Math.sin(x*A)/I,h=Math.sin(h*A)/I,u=u*x+m*h,d=d*x+_*h,p=p*x+y*h,g=g*x+b*h}else{u=u*x+m*h,d=d*x+_*h,p=p*x+y*h,g=g*x+b*h;let A=1/Math.sqrt(u*u+d*d+p*p+g*g);u*=A,d*=A,p*=A,g*=A}}t[e]=u,t[e+1]=d,t[e+2]=p,t[e+3]=g}static multiplyQuaternionsFlat(t,e,n,r,a,l){let h=n[r],u=n[r+1],d=n[r+2],p=n[r+3],g=a[l],m=a[l+1],_=a[l+2],y=a[l+3];return t[e]=h*y+p*g+u*_-d*m,t[e+1]=u*y+p*m+d*g-h*_,t[e+2]=d*y+p*_+h*m-u*g,t[e+3]=p*y-h*g-u*m-d*_,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,r){return this._x=t,this._y=e,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,r=t._y,a=t._z,l=t._order,h=Math.cos,u=Math.sin,d=h(n/2),p=h(r/2),g=h(a/2),m=u(n/2),_=u(r/2),y=u(a/2);switch(l){case"XYZ":this._x=m*p*g+d*_*y,this._y=d*_*g-m*p*y,this._z=d*p*y+m*_*g,this._w=d*p*g-m*_*y;break;case"YXZ":this._x=m*p*g+d*_*y,this._y=d*_*g-m*p*y,this._z=d*p*y-m*_*g,this._w=d*p*g+m*_*y;break;case"ZXY":this._x=m*p*g-d*_*y,this._y=d*_*g+m*p*y,this._z=d*p*y+m*_*g,this._w=d*p*g-m*_*y;break;case"ZYX":this._x=m*p*g-d*_*y,this._y=d*_*g+m*p*y,this._z=d*p*y-m*_*g,this._w=d*p*g+m*_*y;break;case"YZX":this._x=m*p*g+d*_*y,this._y=d*_*g+m*p*y,this._z=d*p*y-m*_*g,this._w=d*p*g-m*_*y;break;case"XZY":this._x=m*p*g-d*_*y,this._y=d*_*g-m*p*y,this._z=d*p*y+m*_*g,this._w=d*p*g+m*_*y;break;default:se("Quaternion: .setFromEuler() encountered an unknown order: "+l)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,r=Math.sin(n);return this._x=t.x*r,this._y=t.y*r,this._z=t.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],r=e[4],a=e[8],l=e[1],h=e[5],u=e[9],d=e[2],p=e[6],g=e[10],m=n+h+g;if(m>0){let _=.5/Math.sqrt(m+1);this._w=.25/_,this._x=(p-u)*_,this._y=(a-d)*_,this._z=(l-r)*_}else if(n>h&&n>g){let _=2*Math.sqrt(1+n-h-g);this._w=(p-u)/_,this._x=.25*_,this._y=(r+l)/_,this._z=(a+d)/_}else if(h>g){let _=2*Math.sqrt(1+h-n-g);this._w=(a-d)/_,this._x=(r+l)/_,this._y=.25*_,this._z=(u+p)/_}else{let _=2*Math.sqrt(1+g-n-h);this._w=(l-r)/_,this._x=(a+d)/_,this._y=(u+p)/_,this._z=.25*_}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ve(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let r=Math.min(1,e/n);return this.slerp(t,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,r=t._y,a=t._z,l=t._w,h=e._x,u=e._y,d=e._z,p=e._w;return this._x=n*p+l*h+r*d-a*u,this._y=r*p+l*u+a*h-n*d,this._z=a*p+l*d+n*u-r*h,this._w=l*p-n*h-r*u-a*d,this._onChangeCallback(),this}slerp(t,e){let n=t._x,r=t._y,a=t._z,l=t._w,h=this.dot(t);h<0&&(n=-n,r=-r,a=-a,l=-l,h=-h);let u=1-e;if(h<.9995){let d=Math.acos(h),p=Math.sin(d);u=Math.sin(u*d)/p,e=Math.sin(e*d)/p,this._x=this._x*u+n*e,this._y=this._y*u+r*e,this._z=this._z*u+a*e,this._w=this._w*u+l*e,this._onChangeCallback()}else this._x=this._x*u+n*e,this._y=this._y*u+r*e,this._z=this._z*u+a*e,this._w=this._w*u+l*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),a=Math.sqrt(n);return this.set(r*Math.sin(t),r*Math.cos(t),a*Math.sin(e),a*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},k=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Gf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Gf.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,r=this.z,a=t.elements;return this.x=a[0]*e+a[3]*n+a[6]*r,this.y=a[1]*e+a[4]*n+a[7]*r,this.z=a[2]*e+a[5]*n+a[8]*r,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,r=this.z,a=t.elements,l=1/(a[3]*e+a[7]*n+a[11]*r+a[15]);return this.x=(a[0]*e+a[4]*n+a[8]*r+a[12])*l,this.y=(a[1]*e+a[5]*n+a[9]*r+a[13])*l,this.z=(a[2]*e+a[6]*n+a[10]*r+a[14])*l,this}applyQuaternion(t){let e=this.x,n=this.y,r=this.z,a=t.x,l=t.y,h=t.z,u=t.w,d=2*(l*r-h*n),p=2*(h*e-a*r),g=2*(a*n-l*e);return this.x=e+u*d+l*g-h*p,this.y=n+u*p+h*d-a*g,this.z=r+u*g+a*p-l*d,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,r=this.z,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*r,this.y=a[1]*e+a[5]*n+a[9]*r,this.z=a[2]*e+a[6]*n+a[10]*r,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ve(this.x,t.x,e.x),this.y=ve(this.y,t.y,e.y),this.z=ve(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ve(this.x,t,e),this.y=ve(this.y,t,e),this.z=ve(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ve(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,r=t.y,a=t.z,l=e.x,h=e.y,u=e.z;return this.x=r*u-a*h,this.y=a*l-n*u,this.z=n*h-r*l,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return su.copy(this).projectOnVector(t),this.sub(su)}reflect(t){return this.sub(su.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ve(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,r=this.z-t.z;return e*e+n*n+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let r=Math.sin(e)*t;return this.x=r*Math.sin(n),this.y=Math.cos(e)*t,this.z=r*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),r=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=r,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},su=new k,Gf=new Xi,le=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,r,a,l,h,u,d){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,r,a,l,h,u,d)}set(t,e,n,r,a,l,h,u,d){let p=this.elements;return p[0]=t,p[1]=r,p[2]=h,p[3]=e,p[4]=a,p[5]=u,p[6]=n,p[7]=l,p[8]=d,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,r=e.elements,a=this.elements,l=n[0],h=n[3],u=n[6],d=n[1],p=n[4],g=n[7],m=n[2],_=n[5],y=n[8],b=r[0],M=r[3],x=r[6],A=r[1],I=r[4],P=r[7],O=r[2],R=r[5],S=r[8];return a[0]=l*b+h*A+u*O,a[3]=l*M+h*I+u*R,a[6]=l*x+h*P+u*S,a[1]=d*b+p*A+g*O,a[4]=d*M+p*I+g*R,a[7]=d*x+p*P+g*S,a[2]=m*b+_*A+y*O,a[5]=m*M+_*I+y*R,a[8]=m*x+_*P+y*S,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],r=t[2],a=t[3],l=t[4],h=t[5],u=t[6],d=t[7],p=t[8];return e*l*p-e*h*d-n*a*p+n*h*u+r*a*d-r*l*u}invert(){let t=this.elements,e=t[0],n=t[1],r=t[2],a=t[3],l=t[4],h=t[5],u=t[6],d=t[7],p=t[8],g=p*l-h*d,m=h*u-p*a,_=d*a-l*u,y=e*g+n*m+r*_;if(y===0)return this.set(0,0,0,0,0,0,0,0,0);let b=1/y;return t[0]=g*b,t[1]=(r*d-p*n)*b,t[2]=(h*n-r*l)*b,t[3]=m*b,t[4]=(p*e-r*u)*b,t[5]=(r*a-h*e)*b,t[6]=_*b,t[7]=(n*u-d*e)*b,t[8]=(l*e-n*a)*b,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,r,a,l,h){let u=Math.cos(a),d=Math.sin(a);return this.set(n*u,n*d,-n*(u*l+d*h)+l+t,-r*d,r*u,-r*(-d*l+u*h)+h+e,0,0,1),this}scale(t,e){return mn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(ru.makeScale(t,e)),this}rotate(t){return mn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(ru.makeRotation(-t)),this}translate(t,e){return mn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(ru.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let r=0;r<9;r++)if(e[r]!==n[r])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},ru=new le,Vf=new le().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Hf=new le().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function K_(){let s={enabled:!0,workingColorSpace:Uo,spaces:{},convert:function(r,a,l){return this.enabled===!1||a===l||!a||!l||(this.spaces[a].transfer===Ce&&(r.r=Bn(r.r),r.g=Bn(r.g),r.b=Bn(r.b)),this.spaces[a].primaries!==this.spaces[l].primaries&&(r.applyMatrix3(this.spaces[a].toXYZ),r.applyMatrix3(this.spaces[l].fromXYZ)),this.spaces[l].transfer===Ce&&(r.r=Cr(r.r),r.g=Cr(r.g),r.b=Cr(r.b))),r},workingToColorSpace:function(r,a){return this.convert(r,this.workingColorSpace,a)},colorSpaceToWorking:function(r,a){return this.convert(r,a,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Xn?Fo:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,a=this.workingColorSpace){return r.fromArray(this.spaces[a].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,a,l){return r.copy(this.spaces[l].fromXYZ).multiply(this.spaces[a].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[Uo]:{primaries:t,whitePoint:n,transfer:Fo,toXYZ:Vf,fromXYZ:Hf,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:ci},outputColorSpaceConfig:{drawingBufferColorSpace:ci}},[ci]:{primaries:t,whitePoint:n,transfer:Ce,toXYZ:Vf,fromXYZ:Hf,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:ci}}}),s}var Me=K_();function Bn(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Cr(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var hr,ic=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{hr===void 0&&(hr=Bo("canvas")),hr.width=t.width,hr.height=t.height;let r=hr.getContext("2d");t instanceof ImageData?r.putImageData(t,0,0):r.drawImage(t,0,0,t.width,t.height),n=hr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Bo("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let r=n.getImageData(0,0,t.width,t.height),a=r.data;for(let l=0;l<a.length;l++)a[l]=Bn(a[l]/255)*255;return n.putImageData(r,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Bn(e[n]/255)*255):e[n]=Bn(e[n]);return{data:e,width:t.width,height:t.height}}else return se("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},$_=0,Nr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:$_++}),this.uuid=Zn(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let a;if(Array.isArray(r)){a=[];for(let l=0,h=r.length;l<h;l++)r[l].isDataTexture?a.push(ou(r[l].image)):a.push(ou(r[l]))}else a=ou(r);n.url=a}return e||(t.images[this.uuid]=n),n}};function ou(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?ic.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(se("Texture: Unable to serialize Texture."),{})}var Q_=0,au=new k,yi=class s extends _n{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,n=pn,r=pn,a=xi,l=Xs,h=on,u=Ei,d=s.DEFAULT_ANISOTROPY,p=Xn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Q_++}),this.uuid=Zn(),this.name="",this.source=new Nr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=a,this.minFilter=l,this.anisotropy=d,this.format=h,this.internalFormat=null,this.type=u,this.offset=new mt(0,0),this.repeat=new mt(1,1),this.center=new mt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new le,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=p,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(au).x}get height(){return this.source.getSize(au).y}get depth(){return this.source.getSize(au).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){se(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let r=this[e];if(r===void 0){se(`Texture.setValues(): property '${e}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Yu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case jl:t.x=t.x-Math.floor(t.x);break;case pn:t.x=t.x<0?0:1;break;case tc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case jl:t.y=t.y-Math.floor(t.y);break;case pn:t.y=t.y<0?0:1;break;case tc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};yi.DEFAULT_IMAGE=null;yi.DEFAULT_MAPPING=Yu;yi.DEFAULT_ANISOTROPY=1;var Fe=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,r=1){this.x=t,this.y=e,this.z=n,this.w=r}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,r){return this.x=t,this.y=e,this.z=n,this.w=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,r=this.z,a=this.w,l=t.elements;return this.x=l[0]*e+l[4]*n+l[8]*r+l[12]*a,this.y=l[1]*e+l[5]*n+l[9]*r+l[13]*a,this.z=l[2]*e+l[6]*n+l[10]*r+l[14]*a,this.w=l[3]*e+l[7]*n+l[11]*r+l[15]*a,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=ve(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,r,a,u=t.elements,d=u[0],p=u[4],g=u[8],m=u[1],_=u[5],y=u[9],b=u[2],M=u[6],x=u[10];if(Math.abs(p-m)<.01&&Math.abs(g-b)<.01&&Math.abs(y-M)<.01){if(Math.abs(p+m)<.1&&Math.abs(g+b)<.1&&Math.abs(y+M)<.1&&Math.abs(d+_+x-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let I=(d+1)/2,P=(_+1)/2,O=(x+1)/2,R=(p+m)/4,S=(g+b)/4,C=(y+M)/4;return I>P&&I>O?I<.01?(n=0,r=.707106781,a=.707106781):(n=Math.sqrt(I),r=R/n,a=S/n):P>O?P<.01?(n=.707106781,r=0,a=.707106781):(r=Math.sqrt(P),n=R/r,a=C/r):O<.01?(n=.707106781,r=.707106781,a=0):(a=Math.sqrt(O),n=S/a,r=C/a),this.set(n,r,a,e),this}let A=Math.sqrt((M-y)*(M-y)+(g-b)*(g-b)+(m-p)*(m-p));return Math.abs(A)<.001&&(A=1),this.x=(M-y)/A,this.y=(g-b)/A,this.z=(m-p)/A,this.w=Math.acos((d+_+x-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ve(this.x,t.x,e.x),this.y=ve(this.y,t.y,e.y),this.z=ve(this.z,t.z,e.z),this.w=ve(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ve(this.x,t,e),this.y=ve(this.y,t,e),this.z=ve(this.z,t,e),this.w=ve(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ve(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},nc=class extends _n{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:xi,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Fe(0,0,t,e),this.scissorTest=!1,this.viewport=new Fe(0,0,t,e),this.textures=[];let r=n.count;for(let a=0;a<r;a++)this.textures[a]=new yi({width:t,height:e,depth:n.depth}),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:xi,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let a=0,l=this.textures.length;a<l;a++){let h=this.textures[a],u=h.images?h.images[0]:h.image;u.width=t,u.height=e,u.depth=n,h.isData3DTexture!==!0&&(h.isArrayTexture=u.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=t,r.image.height=e,r.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let r=Object.assign({},t.textures[e].image);this.textures[e].source=new Nr(r)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ke=class extends nc{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},ko=class extends yi{constructor(t=null,e=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:r},this.magFilter=Ze,this.minFilter=Ze,this.wrapR=pn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var sc=class extends yi{constructor(t=null,e=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:r},this.magFilter=Ze,this.minFilter=Ze,this.wrapR=pn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Le=class s{static{this.prototype.isMatrix4=!0}constructor(t,e,n,r,a,l,h,u,d,p,g,m,_,y,b,M){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,r,a,l,h,u,d,p,g,m,_,y,b,M)}set(t,e,n,r,a,l,h,u,d,p,g,m,_,y,b,M){let x=this.elements;return x[0]=t,x[4]=e,x[8]=n,x[12]=r,x[1]=a,x[5]=l,x[9]=h,x[13]=u,x[2]=d,x[6]=p,x[10]=g,x[14]=m,x[3]=_,x[7]=y,x[11]=b,x[15]=M,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,r=1/ur.setFromMatrixColumn(t,0).length(),a=1/ur.setFromMatrixColumn(t,1).length(),l=1/ur.setFromMatrixColumn(t,2).length();return e[0]=n[0]*r,e[1]=n[1]*r,e[2]=n[2]*r,e[3]=0,e[4]=n[4]*a,e[5]=n[5]*a,e[6]=n[6]*a,e[7]=0,e[8]=n[8]*l,e[9]=n[9]*l,e[10]=n[10]*l,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,r=t.y,a=t.z,l=Math.cos(n),h=Math.sin(n),u=Math.cos(r),d=Math.sin(r),p=Math.cos(a),g=Math.sin(a);if(t.order==="XYZ"){let m=l*p,_=l*g,y=h*p,b=h*g;e[0]=u*p,e[4]=-u*g,e[8]=d,e[1]=_+y*d,e[5]=m-b*d,e[9]=-h*u,e[2]=b-m*d,e[6]=y+_*d,e[10]=l*u}else if(t.order==="YXZ"){let m=u*p,_=u*g,y=d*p,b=d*g;e[0]=m+b*h,e[4]=y*h-_,e[8]=l*d,e[1]=l*g,e[5]=l*p,e[9]=-h,e[2]=_*h-y,e[6]=b+m*h,e[10]=l*u}else if(t.order==="ZXY"){let m=u*p,_=u*g,y=d*p,b=d*g;e[0]=m-b*h,e[4]=-l*g,e[8]=y+_*h,e[1]=_+y*h,e[5]=l*p,e[9]=b-m*h,e[2]=-l*d,e[6]=h,e[10]=l*u}else if(t.order==="ZYX"){let m=l*p,_=l*g,y=h*p,b=h*g;e[0]=u*p,e[4]=y*d-_,e[8]=m*d+b,e[1]=u*g,e[5]=b*d+m,e[9]=_*d-y,e[2]=-d,e[6]=h*u,e[10]=l*u}else if(t.order==="YZX"){let m=l*u,_=l*d,y=h*u,b=h*d;e[0]=u*p,e[4]=b-m*g,e[8]=y*g+_,e[1]=g,e[5]=l*p,e[9]=-h*p,e[2]=-d*p,e[6]=_*g+y,e[10]=m-b*g}else if(t.order==="XZY"){let m=l*u,_=l*d,y=h*u,b=h*d;e[0]=u*p,e[4]=-g,e[8]=d*p,e[1]=m*g+b,e[5]=l*p,e[9]=_*g-y,e[2]=y*g-_,e[6]=h*p,e[10]=b*g+m}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(j_,t,t0)}lookAt(t,e,n){let r=this.elements;return Li.subVectors(t,e),Li.lengthSq()===0&&(Li.z=1),Li.normalize(),jn.crossVectors(n,Li),jn.lengthSq()===0&&(Math.abs(n.z)===1?Li.x+=1e-4:Li.z+=1e-4,Li.normalize(),jn.crossVectors(n,Li)),jn.normalize(),fl.crossVectors(Li,jn),r[0]=jn.x,r[4]=fl.x,r[8]=Li.x,r[1]=jn.y,r[5]=fl.y,r[9]=Li.y,r[2]=jn.z,r[6]=fl.z,r[10]=Li.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,r=e.elements,a=this.elements,l=n[0],h=n[4],u=n[8],d=n[12],p=n[1],g=n[5],m=n[9],_=n[13],y=n[2],b=n[6],M=n[10],x=n[14],A=n[3],I=n[7],P=n[11],O=n[15],R=r[0],S=r[4],C=r[8],B=r[12],D=r[1],H=r[5],Z=r[9],V=r[13],q=r[2],et=r[6],Y=r[10],it=r[14],tt=r[3],j=r[7],ct=r[11],xt=r[15];return a[0]=l*R+h*D+u*q+d*tt,a[4]=l*S+h*H+u*et+d*j,a[8]=l*C+h*Z+u*Y+d*ct,a[12]=l*B+h*V+u*it+d*xt,a[1]=p*R+g*D+m*q+_*tt,a[5]=p*S+g*H+m*et+_*j,a[9]=p*C+g*Z+m*Y+_*ct,a[13]=p*B+g*V+m*it+_*xt,a[2]=y*R+b*D+M*q+x*tt,a[6]=y*S+b*H+M*et+x*j,a[10]=y*C+b*Z+M*Y+x*ct,a[14]=y*B+b*V+M*it+x*xt,a[3]=A*R+I*D+P*q+O*tt,a[7]=A*S+I*H+P*et+O*j,a[11]=A*C+I*Z+P*Y+O*ct,a[15]=A*B+I*V+P*it+O*xt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],r=t[8],a=t[12],l=t[1],h=t[5],u=t[9],d=t[13],p=t[2],g=t[6],m=t[10],_=t[14],y=t[3],b=t[7],M=t[11],x=t[15],A=u*_-d*m,I=h*_-d*g,P=h*m-u*g,O=l*_-d*p,R=l*m-u*p,S=l*g-h*p;return e*(b*A-M*I+x*P)-n*(y*A-M*O+x*R)+r*(y*I-b*O+x*S)-a*(y*P-b*R+M*S)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],r=t[8],a=t[1],l=t[5],h=t[9],u=t[2],d=t[6],p=t[10];return e*(l*p-h*d)-n*(a*p-h*u)+r*(a*d-l*u)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let r=this.elements;return t.isVector3?(r[12]=t.x,r[13]=t.y,r[14]=t.z):(r[12]=t,r[13]=e,r[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],r=t[2],a=t[3],l=t[4],h=t[5],u=t[6],d=t[7],p=t[8],g=t[9],m=t[10],_=t[11],y=t[12],b=t[13],M=t[14],x=t[15],A=e*h-n*l,I=e*u-r*l,P=e*d-a*l,O=n*u-r*h,R=n*d-a*h,S=r*d-a*u,C=p*b-g*y,B=p*M-m*y,D=p*x-_*y,H=g*M-m*b,Z=g*x-_*b,V=m*x-_*M,q=A*V-I*Z+P*H+O*D-R*B+S*C;if(q===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let et=1/q;return t[0]=(h*V-u*Z+d*H)*et,t[1]=(r*Z-n*V-a*H)*et,t[2]=(b*S-M*R+x*O)*et,t[3]=(m*R-g*S-_*O)*et,t[4]=(u*D-l*V-d*B)*et,t[5]=(e*V-r*D+a*B)*et,t[6]=(M*P-y*S-x*I)*et,t[7]=(p*S-m*P+_*I)*et,t[8]=(l*Z-h*D+d*C)*et,t[9]=(n*D-e*Z-a*C)*et,t[10]=(y*R-b*P+x*A)*et,t[11]=(g*P-p*R-_*A)*et,t[12]=(h*B-l*H-u*C)*et,t[13]=(e*H-n*B+r*C)*et,t[14]=(b*I-y*O-M*A)*et,t[15]=(p*O-g*I+m*A)*et,this}scale(t){let e=this.elements,n=t.x,r=t.y,a=t.z;return e[0]*=n,e[4]*=r,e[8]*=a,e[1]*=n,e[5]*=r,e[9]*=a,e[2]*=n,e[6]*=r,e[10]*=a,e[3]*=n,e[7]*=r,e[11]*=a,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],r=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,r))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),r=Math.sin(e),a=1-n,l=t.x,h=t.y,u=t.z,d=a*l,p=a*h;return this.set(d*l+n,d*h-r*u,d*u+r*h,0,d*h+r*u,p*h+n,p*u-r*l,0,d*u-r*h,p*u+r*l,a*u*u+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,r,a,l){return this.set(1,n,a,0,t,1,l,0,e,r,1,0,0,0,0,1),this}compose(t,e,n){let r=this.elements,a=e._x,l=e._y,h=e._z,u=e._w,d=a+a,p=l+l,g=h+h,m=a*d,_=a*p,y=a*g,b=l*p,M=l*g,x=h*g,A=u*d,I=u*p,P=u*g,O=n.x,R=n.y,S=n.z;return r[0]=(1-(b+x))*O,r[1]=(_+P)*O,r[2]=(y-I)*O,r[3]=0,r[4]=(_-P)*R,r[5]=(1-(m+x))*R,r[6]=(M+A)*R,r[7]=0,r[8]=(y+I)*S,r[9]=(M-A)*S,r[10]=(1-(m+b))*S,r[11]=0,r[12]=t.x,r[13]=t.y,r[14]=t.z,r[15]=1,this}decompose(t,e,n){let r=this.elements;t.x=r[12],t.y=r[13],t.z=r[14];let a=this.determinantAffine();if(a===0)return n.set(1,1,1),e.identity(),this;let l=ur.set(r[0],r[1],r[2]).length(),h=ur.set(r[4],r[5],r[6]).length(),u=ur.set(r[8],r[9],r[10]).length();a<0&&(l=-l),$i.copy(this);let d=1/l,p=1/h,g=1/u;return $i.elements[0]*=d,$i.elements[1]*=d,$i.elements[2]*=d,$i.elements[4]*=p,$i.elements[5]*=p,$i.elements[6]*=p,$i.elements[8]*=g,$i.elements[9]*=g,$i.elements[10]*=g,e.setFromRotationMatrix($i),n.x=l,n.y=h,n.z=u,this}makePerspective(t,e,n,r,a,l,h=Hi,u=!1){let d=this.elements,p=2*a/(e-t),g=2*a/(n-r),m=(e+t)/(e-t),_=(n+r)/(n-r),y,b;if(u)y=a/(l-a),b=l*a/(l-a);else if(h===Hi)y=-(l+a)/(l-a),b=-2*l*a/(l-a);else if(h===Rr)y=-l/(l-a),b=-l*a/(l-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+h);return d[0]=p,d[4]=0,d[8]=m,d[12]=0,d[1]=0,d[5]=g,d[9]=_,d[13]=0,d[2]=0,d[6]=0,d[10]=y,d[14]=b,d[3]=0,d[7]=0,d[11]=-1,d[15]=0,this}makeOrthographic(t,e,n,r,a,l,h=Hi,u=!1){let d=this.elements,p=2/(e-t),g=2/(n-r),m=-(e+t)/(e-t),_=-(n+r)/(n-r),y,b;if(u)y=1/(l-a),b=l/(l-a);else if(h===Hi)y=-2/(l-a),b=-(l+a)/(l-a);else if(h===Rr)y=-1/(l-a),b=-a/(l-a);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+h);return d[0]=p,d[4]=0,d[8]=0,d[12]=m,d[1]=0,d[5]=g,d[9]=0,d[13]=_,d[2]=0,d[6]=0,d[10]=y,d[14]=b,d[3]=0,d[7]=0,d[11]=0,d[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let r=0;r<16;r++)if(e[r]!==n[r])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},ur=new k,$i=new Le,j_=new k(0,0,0),t0=new k(1,1,1),jn=new k,fl=new k,Li=new k,Wf=new Le,Xf=new Xi,nn=class s{constructor(t=0,e=0,n=0,r=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=r}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,r=this._order){return this._x=t,this._y=e,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let r=t.elements,a=r[0],l=r[4],h=r[8],u=r[1],d=r[5],p=r[9],g=r[2],m=r[6],_=r[10];switch(e){case"XYZ":this._y=Math.asin(ve(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-p,_),this._z=Math.atan2(-l,a)):(this._x=Math.atan2(m,d),this._z=0);break;case"YXZ":this._x=Math.asin(-ve(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(h,_),this._z=Math.atan2(u,d)):(this._y=Math.atan2(-g,a),this._z=0);break;case"ZXY":this._x=Math.asin(ve(m,-1,1)),Math.abs(m)<.9999999?(this._y=Math.atan2(-g,_),this._z=Math.atan2(-l,d)):(this._y=0,this._z=Math.atan2(u,a));break;case"ZYX":this._y=Math.asin(-ve(g,-1,1)),Math.abs(g)<.9999999?(this._x=Math.atan2(m,_),this._z=Math.atan2(u,a)):(this._x=0,this._z=Math.atan2(-l,d));break;case"YZX":this._z=Math.asin(ve(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(-p,d),this._y=Math.atan2(-g,a)):(this._x=0,this._y=Math.atan2(h,_));break;case"XZY":this._z=Math.asin(-ve(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(m,d),this._y=Math.atan2(h,a)):(this._x=Math.atan2(-p,_),this._y=0);break;default:se("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Wf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Wf,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Xf.setFromEuler(this),this.setFromQuaternion(Xf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};nn.DEFAULT_ORDER="XYZ";var Go=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},e0=0,Zf=new k,dr=new Xi,Nn=new Le,pl=new k,Mo=new k,i0=new k,n0=new Xi,qf=new k(1,0,0),Yf=new k(0,1,0),Jf=new k(0,0,1),Kf={type:"added"},s0={type:"removed"},fr={type:"childadded",child:null},lu={type:"childremoved",child:null},cu=!0,hu=!0,Mi=class s extends _n{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:e0++}),this.uuid=Zn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new k,e=new nn,n=new Xi,r=new k(1,1,1);function a(){n.setFromEuler(e,!1)}function l(){e.setFromQuaternion(n,void 0,!1)}e._onChange(a),n._onChange(l),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Le},normalMatrix:{value:new le}}),this.matrix=new Le,this.matrixWorld=new Le,this.matrixAutoUpdate=cu,this.matrixWorldAutoUpdate=hu,this.matrixWorldNeedsUpdate=!1,this.layers=new Go,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return dr.setFromAxisAngle(t,e),this.quaternion.multiply(dr),this}rotateOnWorldAxis(t,e){return dr.setFromAxisAngle(t,e),this.quaternion.premultiply(dr),this}rotateX(t){return this.rotateOnAxis(qf,t)}rotateY(t){return this.rotateOnAxis(Yf,t)}rotateZ(t){return this.rotateOnAxis(Jf,t)}translateOnAxis(t,e){return Zf.copy(t).applyQuaternion(this.quaternion),this.position.add(Zf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(qf,t)}translateY(t){return this.translateOnAxis(Yf,t)}translateZ(t){return this.translateOnAxis(Jf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Nn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?pl.copy(t):pl.set(t,e,n);let r=this.parent;this.updateWorldMatrix(!0,!1),Mo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Nn.lookAt(Mo,pl,this.up):Nn.lookAt(pl,Mo,this.up),this.quaternion.setFromRotationMatrix(Nn),r&&(Nn.extractRotation(r.matrixWorld),dr.setFromRotationMatrix(Nn),this.quaternion.premultiply(dr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(ee("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Kf),fr.child=t,this.dispatchEvent(fr),fr.child=null):ee("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(s0),lu.child=t,this.dispatchEvent(lu),lu.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Nn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Nn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Nn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Kf),fr.child=t,this.dispatchEvent(fr),fr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,r=this.children.length;n<r;n++){let l=this.children[n].getObjectByProperty(t,e);if(l!==void 0)return l}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let r=this.children;for(let a=0,l=r.length;a<l;a++)r[a].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Mo,t,i0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Mo,n0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,r=t.z,a=this.matrix.elements;a[12]+=e-a[0]*e-a[4]*n-a[8]*r,a[13]+=n-a[1]*e-a[5]*n-a[9]*r,a[14]+=r-a[2]*e-a[6]*n-a[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let r=this.parent;if(t===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let a=this.children;for(let l=0,h=a.length;l<h;l++)a[l].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type="InstancedMesh",r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(h=>({...h,boundingBox:h.boundingBox?h.boundingBox.toJSON():void 0,boundingSphere:h.boundingSphere?h.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(h=>({...h})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(t),r.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function a(h,u){return h[u.uuid]===void 0&&(h[u.uuid]=u.toJSON(t)),u.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=a(t.geometries,this.geometry);let h=this.geometry.parameters;if(h!==void 0&&h.shapes!==void 0){let u=h.shapes;if(Array.isArray(u))for(let d=0,p=u.length;d<p;d++){let g=u[d];a(t.shapes,g)}else a(t.shapes,u)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(t.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let h=[];for(let u=0,d=this.material.length;u<d;u++)h.push(a(t.materials,this.material[u]));r.material=h}else r.material=a(t.materials,this.material);if(this.children.length>0){r.children=[];for(let h=0;h<this.children.length;h++)r.children.push(this.children[h].toJSON(t).object)}if(this.animations.length>0){r.animations=[];for(let h=0;h<this.animations.length;h++){let u=this.animations[h];r.animations.push(a(t.animations,u))}}if(e){let h=l(t.geometries),u=l(t.materials),d=l(t.textures),p=l(t.images),g=l(t.shapes),m=l(t.skeletons),_=l(t.animations),y=l(t.nodes);h.length>0&&(n.geometries=h),u.length>0&&(n.materials=u),d.length>0&&(n.textures=d),p.length>0&&(n.images=p),g.length>0&&(n.shapes=g),m.length>0&&(n.skeletons=m),_.length>0&&(n.animations=_),y.length>0&&(n.nodes=y)}return n.object=r,n;function l(h){let u=[];for(let d in h){let p=h[d];delete p.metadata,u.push(p)}return u}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let r=t.children[n];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return mn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),cu}static set DEFAULT_MATRIX_AUTO_UPDATE(t){mn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),cu=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return mn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),hu}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){mn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),hu=t}};Mi.DEFAULT_UP=new k(0,1,0);var De=class extends Mi{constructor(){super(),this.isGroup=!0,this.type="Group"}},r0={type:"move"},Dr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new De,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new De,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new De,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let r=null,a=null,l=null,h=this._targetRay,u=this._grip,d=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(d&&t.hand){l=!0;for(let b of t.hand.values()){let M=e.getJointPose(b,n),x=this._getHandJoint(d,b);M!==null&&(x.matrix.fromArray(M.transform.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=M.radius),x.visible=M!==null}let p=d.joints["index-finger-tip"],g=d.joints["thumb-tip"],m=p.position.distanceTo(g.position),_=.02,y=.005;d.inputState.pinching&&m>_+y?(d.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!d.inputState.pinching&&m<=_-y&&(d.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else u!==null&&t.gripSpace&&(a=e.getPose(t.gripSpace,n),a!==null&&(u.matrix.fromArray(a.transform.matrix),u.matrix.decompose(u.position,u.quaternion,u.scale),u.matrixWorldNeedsUpdate=!0,a.linearVelocity?(u.hasLinearVelocity=!0,u.linearVelocity.copy(a.linearVelocity)):u.hasLinearVelocity=!1,a.angularVelocity?(u.hasAngularVelocity=!0,u.angularVelocity.copy(a.angularVelocity)):u.hasAngularVelocity=!1,u.eventsEnabled&&u.dispatchEvent({type:"gripUpdated",data:t,target:this})));h!==null&&(r=e.getPose(t.targetRaySpace,n),r===null&&a!==null&&(r=a),r!==null&&(h.matrix.fromArray(r.transform.matrix),h.matrix.decompose(h.position,h.quaternion,h.scale),h.matrixWorldNeedsUpdate=!0,r.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(r.linearVelocity)):h.hasLinearVelocity=!1,r.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(r.angularVelocity)):h.hasAngularVelocity=!1,this.dispatchEvent(r0)))}return h!==null&&(h.visible=r!==null),u!==null&&(u.visible=a!==null),d!==null&&(d.visible=l!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new De;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},rm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Qi={h:0,s:0,l:0},As={h:0,s:0,l:0};function uu(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var ie=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let r=t;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ci){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Me.colorSpaceToWorking(this,e),this}setRGB(t,e,n,r=Me.workingColorSpace){return this.r=t,this.g=e,this.b=n,Me.colorSpaceToWorking(this,r),this}setHSL(t,e,n,r=Me.workingColorSpace){if(t=ad(t,1),e=ve(e,0,1),n=ve(n,0,1),e===0)this.r=this.g=this.b=n;else{let a=n<=.5?n*(1+e):n+e-n*e,l=2*n-a;this.r=uu(l,a,t+1/3),this.g=uu(l,a,t),this.b=uu(l,a,t-1/3)}return Me.colorSpaceToWorking(this,r),this}setStyle(t,e=ci){function n(a){a!==void 0&&parseFloat(a)<1&&se("Color: Alpha component of "+t+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(t)){let a,l=r[1],h=r[2];switch(l){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(h))return n(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,e);if(a=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(h))return n(a[4]),this.setRGB(Math.min(100,parseFloat(a[1]))/100,Math.min(100,parseFloat(a[2]))/100,Math.min(100,parseFloat(a[3]))/100,e);break;case"hsl":case"hsla":if(a=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(h))return n(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,e);break;default:se("Color: Unknown color model "+t)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(t)){let a=r[1],l=a.length;if(l===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,e);if(l===6)return this.setHex(parseInt(a,16),e);se("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ci){let n=rm[t.toLowerCase()];return n!==void 0?this.setHex(n,e):se("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Bn(t.r),this.g=Bn(t.g),this.b=Bn(t.b),this}copyLinearToSRGB(t){return this.r=Cr(t.r),this.g=Cr(t.g),this.b=Cr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ci){return Me.workingToColorSpace(pi.copy(this),t),Math.round(ve(pi.r*255,0,255))*65536+Math.round(ve(pi.g*255,0,255))*256+Math.round(ve(pi.b*255,0,255))}getHexString(t=ci){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Me.workingColorSpace){Me.workingToColorSpace(pi.copy(this),e);let n=pi.r,r=pi.g,a=pi.b,l=Math.max(n,r,a),h=Math.min(n,r,a),u,d,p=(h+l)/2;if(h===l)u=0,d=0;else{let g=l-h;switch(d=p<=.5?g/(l+h):g/(2-l-h),l){case n:u=(r-a)/g+(r<a?6:0);break;case r:u=(a-n)/g+2;break;case a:u=(n-r)/g+4;break}u/=6}return t.h=u,t.s=d,t.l=p,t}getRGB(t,e=Me.workingColorSpace){return Me.workingToColorSpace(pi.copy(this),e),t.r=pi.r,t.g=pi.g,t.b=pi.b,t}getStyle(t=ci){Me.workingToColorSpace(pi.copy(this),t);let e=pi.r,n=pi.g,r=pi.b;return t!==ci?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(t,e,n){return this.getHSL(Qi),this.setHSL(Qi.h+t,Qi.s+e,Qi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Qi),t.getHSL(As),Qi.s===0&&(Qi.h=As.h),As.s===0&&(As.h=Qi.h);let n=Io(Qi.h,As.h,e),r=Io(Qi.s,As.s,e),a=Io(Qi.l,As.l,e);return this.setHSL(n,r,a),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,r=this.b,a=t.elements;return this.r=a[0]*e+a[3]*n+a[6]*r,this.g=a[1]*e+a[4]*n+a[7]*r,this.b=a[2]*e+a[5]*n+a[8]*r,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},pi=new ie;ie.NAMES=rm;var Vo=class extends Mi{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new nn,this.environmentIntensity=1,this.environmentRotation=new nn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},ji=new k,Dn=new k,du=new k,On=new k,pr=new k,mr=new k,$f=new k,fu=new k,pu=new k,mu=new k,gu=new Fe,_u=new Fe,vu=new Fe,Or=class s{constructor(t=new k,e=new k,n=new k){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,r){r.subVectors(n,e),ji.subVectors(t,e),r.cross(ji);let a=r.lengthSq();return a>0?r.multiplyScalar(1/Math.sqrt(a)):r.set(0,0,0)}static getBarycoord(t,e,n,r,a){ji.subVectors(r,e),Dn.subVectors(n,e),du.subVectors(t,e);let l=ji.dot(ji),h=ji.dot(Dn),u=ji.dot(du),d=Dn.dot(Dn),p=Dn.dot(du),g=l*d-h*h;if(g===0)return a.set(0,0,0),null;let m=1/g,_=(d*u-h*p)*m,y=(l*p-h*u)*m;return a.set(1-_-y,y,_)}static containsPoint(t,e,n,r){return this.getBarycoord(t,e,n,r,On)===null?!1:On.x>=0&&On.y>=0&&On.x+On.y<=1}static getInterpolation(t,e,n,r,a,l,h,u){return this.getBarycoord(t,e,n,r,On)===null?(u.x=0,u.y=0,"z"in u&&(u.z=0),"w"in u&&(u.w=0),null):(u.setScalar(0),u.addScaledVector(a,On.x),u.addScaledVector(l,On.y),u.addScaledVector(h,On.z),u)}static getInterpolatedAttribute(t,e,n,r,a,l){return gu.setScalar(0),_u.setScalar(0),vu.setScalar(0),gu.fromBufferAttribute(t,e),_u.fromBufferAttribute(t,n),vu.fromBufferAttribute(t,r),l.setScalar(0),l.addScaledVector(gu,a.x),l.addScaledVector(_u,a.y),l.addScaledVector(vu,a.z),l}static isFrontFacing(t,e,n,r){return ji.subVectors(n,e),Dn.subVectors(t,e),ji.cross(Dn).dot(r)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,r){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[r]),this}setFromAttributeAndIndices(t,e,n,r){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,r),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ji.subVectors(this.c,this.b),Dn.subVectors(this.a,this.b),ji.cross(Dn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,r,a){return s.getInterpolation(t,this.a,this.b,this.c,e,n,r,a)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,r=this.b,a=this.c,l,h;pr.subVectors(r,n),mr.subVectors(a,n),fu.subVectors(t,n);let u=pr.dot(fu),d=mr.dot(fu);if(u<=0&&d<=0)return e.copy(n);pu.subVectors(t,r);let p=pr.dot(pu),g=mr.dot(pu);if(p>=0&&g<=p)return e.copy(r);let m=u*g-p*d;if(m<=0&&u>=0&&p<=0&&u-p>0)return l=u/(u-p),e.copy(n).addScaledVector(pr,l);mu.subVectors(t,a);let _=pr.dot(mu),y=mr.dot(mu);if(y>=0&&_<=y)return e.copy(a);let b=_*d-u*y;if(b<=0&&d>=0&&y<=0)return h=d/(d-y),e.copy(n).addScaledVector(mr,h);let M=p*y-_*g;if(M<=0&&g-p>=0&&_-y>=0)return $f.subVectors(a,r),h=(g-p)/(g-p+(_-y)),e.copy(r).addScaledVector($f,h);let x=1/(M+b+m);return l=b*x,h=m*x,e.copy(n).addScaledVector(pr,l).addScaledVector(mr,h)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},vn=class{constructor(t=new k(1/0,1/0,1/0),e=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(tn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(tn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=tn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let a=n.getAttribute("position");if(e===!0&&a!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let l=0,h=a.count;l<h;l++)t.isMesh===!0?t.getVertexPosition(l,tn):tn.fromBufferAttribute(a,l),tn.applyMatrix4(t.matrixWorld),this.expandByPoint(tn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ml.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ml.copy(n.boundingBox)),ml.applyMatrix4(t.matrixWorld),this.union(ml)}let r=t.children;for(let a=0,l=r.length;a<l;a++)this.expandByObject(r[a],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,tn),tn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(So),gl.subVectors(this.max,So),gr.subVectors(t.a,So),_r.subVectors(t.b,So),vr.subVectors(t.c,So),!xu(o0,gr,_r,vr,gl)))return!1;ts.subVectors(_r,gr),es.subVectors(vr,_r),Cs.subVectors(gr,vr);let e=[0,-ts.z,ts.y,0,-es.z,es.y,0,-Cs.z,Cs.y,ts.z,0,-ts.x,es.z,0,-es.x,Cs.z,0,-Cs.x,-ts.y,ts.x,0,-es.y,es.x,0,-Cs.y,Cs.x,0];return xu(e,gr,_r,vr,gl)?(_l.crossVectors(ts,es),e=[_l.x,_l.y,_l.z],xu(e,gr,_r,vr,gl)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,tn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(tn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Un[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Un[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Un[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Un[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Un[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Un[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Un[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Un[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Un),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Un=[new k,new k,new k,new k,new k,new k,new k,new k],tn=new k,ml=new vn,gr=new k,_r=new k,vr=new k,ts=new k,es=new k,Cs=new k,So=new k,gl=new k,_l=new k,Ps=new k,o0=[1,0,0,0,1,0,0,0,1];function xu(s,t,e,n,r){for(let a=0,l=s.length-3;a<=l;a+=3){Ps.fromArray(s,a);let h=r.x*Math.abs(Ps.x)+r.y*Math.abs(Ps.y)+r.z*Math.abs(Ps.z),u=t.dot(Ps),d=e.dot(Ps),p=n.dot(Ps);if(Math.max(-Math.max(u,d,p),Math.min(u,d,p))>h)return!1}return!0}var ti=new k,vl=new mt,a0=0,Wi=class extends _n{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:a0++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=rd,this.updateRanges=[],this.gpuType=Ui,this.version=0,this._normalizationScale=t!==void 0?dh(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let r=0,a=this.itemSize;r<a;r++)this.array[t+r]=e.array[n+r];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)vl.fromBufferAttribute(this,e),vl.applyMatrix3(t),this.setXY(e,vl.x,vl.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)ti.fromBufferAttribute(this,e),ti.applyMatrix3(t),this.setXYZ(e,ti.x,ti.y,ti.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)ti.fromBufferAttribute(this,e),ti.applyMatrix4(t),this.setXYZ(e,ti.x,ti.y,ti.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ti.fromBufferAttribute(this,e),ti.applyNormalMatrix(t),this.setXYZ(e,ti.x,ti.y,ti.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ti.fromBufferAttribute(this,e),ti.transformDirection(t),this.setXYZ(e,ti.x,ti.y,ti.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=r,this}setXYZW(t,e,n,r,a){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),r=this._normalize(r),a=this._normalize(a)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=r,this.array[t+3]=a,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):ld(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):cd(t,this.array)}};var Ho=class extends Wi{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Wo=class extends Wi{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Pe=class extends Wi{constructor(t,e,n){super(new Float32Array(t),e,n)}},l0=new vn,bo=new k,yu=new k,ns=class{constructor(t=new k,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):l0.setFromPoints(t).getCenter(n);let r=0;for(let a=0,l=t.length;a<l;a++)r=Math.max(r,n.distanceToSquared(t[a]));return this.radius=Math.sqrt(r),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;bo.subVectors(t,this.center);let e=bo.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),r=(n-this.radius)*.5;this.center.addScaledVector(bo,r/n),this.radius+=r}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(yu.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(bo.copy(t.center).add(yu)),this.expandByPoint(bo.copy(t.center).sub(yu))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},c0=0,Vi=new Le,Mu=new Mi,xr=new k,Ii=new vn,wo=new vn,dn=new k,xl=new k,yl=new k,hi=class s extends _n{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:c0++}),this.uuid=Zn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(I_(t)?Wo:Ho)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let a=new le().getNormalMatrix(t);n.applyNormalMatrix(a),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(t),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Vi.makeRotationFromQuaternion(t),this.applyMatrix4(Vi),this}rotateX(t){return Vi.makeRotationX(t),this.applyMatrix4(Vi),this}rotateY(t){return Vi.makeRotationY(t),this.applyMatrix4(Vi),this}rotateZ(t){return Vi.makeRotationZ(t),this.applyMatrix4(Vi),this}translate(t,e,n){return Vi.makeTranslation(t,e,n),this.applyMatrix4(Vi),this}scale(t,e,n){return Vi.makeScale(t,e,n),this.applyMatrix4(Vi),this}lookAt(t){return Mu.lookAt(t),Mu.updateMatrix(),this.applyMatrix4(Mu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(xr).negate(),this.translate(xr.x,xr.y,xr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let r=0,a=t.length;r<a;r++){let l=t[r];n.push(l.x,l.y,l.z||0)}this.setAttribute("position",new Pe(n,3))}else{let n=Math.min(t.length,e.count);for(let r=0;r<n;r++){let a=t[r];e.setXYZ(r,a.x,a.y,a.z||0)}t.length>e.count&&se("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new vn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ee("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,r=e.length;n<r;n++){let a=e[n];Ii.setFromBufferAttribute(a),this.morphTargetsRelative?(xl.addVectors(this.boundingBox.min,Ii.min),yl.addVectors(this.boundingBox.max,Ii.max),this.boundingBox.expandByPoint(xl),this.boundingBox.expandByPoint(yl)):(this.boundingBox.expandByPoint(Ii.min),this.boundingBox.expandByPoint(Ii.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ee('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ns);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ee("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(t){let n=this.boundingSphere.center;if(Ii.setFromBufferAttribute(t),e)for(let a=0,l=e.length;a<l;a++){let h=e[a];wo.setFromBufferAttribute(h),this.morphTargetsRelative?(xl.addVectors(Ii.min,wo.min),yl.addVectors(Ii.max,wo.max),Ii.expandByPoint(xl),Ii.expandByPoint(yl)):(Ii.expandByPoint(wo.min),Ii.expandByPoint(wo.max))}Ii.getCenter(n);let r=0;for(let a=0,l=t.count;a<l;a++)dn.fromBufferAttribute(t,a),r=Math.max(r,n.distanceToSquared(dn));if(e)for(let a=0,l=e.length;a<l;a++){let h=e[a],u=this.morphTargetsRelative;for(let d=0,p=h.count;d<p;d++)dn.fromBufferAttribute(h,d),u&&(xr.fromBufferAttribute(t,d),dn.add(xr)),r=Math.max(r,n.distanceToSquared(dn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&ee('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){ee("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,r=e.normal,a=e.uv,l=this.getAttribute("tangent");(l===void 0||l.count!==n.count)&&(l=new Wi(new Float32Array(4*n.count),4),this.setAttribute("tangent",l));let h=[],u=[],d=new Uint8Array(n.count);for(let B=0;B<n.count;B++)h[B]=new k,u[B]=new k;let p=new k,g=new k,m=new k,_=new mt,y=new mt,b=new mt,M=new k,x=new k;function A(B,D,H){d[B]=d[D]=d[H]=1,p.fromBufferAttribute(n,B),g.fromBufferAttribute(n,D),m.fromBufferAttribute(n,H),_.fromBufferAttribute(a,B),y.fromBufferAttribute(a,D),b.fromBufferAttribute(a,H),g.sub(p),m.sub(p),y.sub(_),b.sub(_);let Z=1/(y.x*b.y-b.x*y.y);isFinite(Z)&&(M.copy(g).multiplyScalar(b.y).addScaledVector(m,-y.y).multiplyScalar(Z),x.copy(m).multiplyScalar(y.x).addScaledVector(g,-b.x).multiplyScalar(Z),h[B].add(M),h[D].add(M),h[H].add(M),u[B].add(x),u[D].add(x),u[H].add(x))}let I=this.groups;I.length===0&&(I=[{start:0,count:t.count}]);for(let B=0,D=I.length;B<D;++B){let H=I[B],Z=H.start,V=H.count;for(let q=Z,et=Math.min(t.count,Z+V);q<et;q+=3)A(t.getX(q+0),t.getX(q+1),t.getX(q+2))}let P=new k,O=new k,R=new k,S=new k;function C(B){R.fromBufferAttribute(r,B),S.copy(R);let D=h[B];P.copy(D),P.sub(R.multiplyScalar(R.dot(D))).normalize(),P.lengthSq()===0&&(Math.abs(S.x)<.9?P.set(1,0,0):P.set(0,1,0),P.crossVectors(S,P).normalize()),O.crossVectors(S,D);let Z=O.dot(u[B])<0?-1:1;l.setXYZW(B,P.x,P.y,P.z,Z)}for(let B=0,D=n.count;B<D;++B)d[B]&&C(B);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Wi(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let m=0,_=n.count;m<_;m++)n.setXYZ(m,0,0,0);let r=new k,a=new k,l=new k,h=new k,u=new k,d=new k,p=new k,g=new k;if(t)for(let m=0,_=t.count;m<_;m+=3){let y=t.getX(m+0),b=t.getX(m+1),M=t.getX(m+2);r.fromBufferAttribute(e,y),a.fromBufferAttribute(e,b),l.fromBufferAttribute(e,M),p.subVectors(l,a),g.subVectors(r,a),p.cross(g),h.fromBufferAttribute(n,y),u.fromBufferAttribute(n,b),d.fromBufferAttribute(n,M),h.add(p),u.add(p),d.add(p),n.setXYZ(y,h.x,h.y,h.z),n.setXYZ(b,u.x,u.y,u.z),n.setXYZ(M,d.x,d.y,d.z)}else for(let m=0,_=e.count;m<_;m+=3)r.fromBufferAttribute(e,m+0),a.fromBufferAttribute(e,m+1),l.fromBufferAttribute(e,m+2),p.subVectors(l,a),g.subVectors(r,a),p.cross(g),n.setXYZ(m+0,p.x,p.y,p.z),n.setXYZ(m+1,p.x,p.y,p.z),n.setXYZ(m+2,p.x,p.y,p.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)dn.fromBufferAttribute(t,e),dn.normalize(),t.setXYZ(e,dn.x,dn.y,dn.z)}toNonIndexed(){function t(h,u){let d=h.array,p=h.itemSize,g=h.normalized,m=new d.constructor(u.length*p),_=0,y=0;for(let b=0,M=u.length;b<M;b++){h.isInterleavedBufferAttribute?_=u[b]*h.data.stride+h.offset:_=u[b]*p;for(let x=0;x<p;x++)m[y++]=d[_++]}return new Wi(m,p,g)}if(this.index===null)return se("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,n=this.index.array,r=this.attributes;for(let h in r){let u=r[h],d=t(u,n);e.setAttribute(h,d)}let a=this.morphAttributes;for(let h in a){let u=[],d=a[h];for(let p=0,g=d.length;p<g;p++){let m=d[p],_=t(m,n);u.push(_)}e.morphAttributes[h]=u}e.morphTargetsRelative=this.morphTargetsRelative;let l=this.groups;for(let h=0,u=l.length;h<u;h++){let d=l[h];e.addGroup(d.start,d.count,d.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let u=this.parameters;for(let d in u)u[d]!==void 0&&(t[d]=u[d]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let u in n){let d=n[u];t.data.attributes[u]=d.toJSON(t.data)}let r={},a=!1;for(let u in this.morphAttributes){let d=this.morphAttributes[u],p=[];for(let g=0,m=d.length;g<m;g++){let _=d[g];p.push(_.toJSON(t.data))}p.length>0&&(r[u]=p,a=!0)}a&&(t.data.morphAttributes=r,t.data.morphTargetsRelative=this.morphTargetsRelative);let l=this.groups;l.length>0&&(t.data.groups=JSON.parse(JSON.stringify(l)));let h=this.boundingSphere;return h!==null&&(t.data.boundingSphere=h.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let r=t.attributes;for(let d in r){let p=r[d];this.setAttribute(d,p.clone(e))}let a=t.morphAttributes;for(let d in a){let p=[],g=a[d];for(let m=0,_=g.length;m<_;m++)p.push(g[m].clone(e));this.morphAttributes[d]=p}this.morphTargetsRelative=t.morphTargetsRelative;let l=t.groups;for(let d=0,p=l.length;d<p;d++){let g=l[d];this.addGroup(g.start,g.count,g.materialIndex)}let h=t.boundingBox;h!==null&&(this.boundingBox=h.clone());let u=t.boundingSphere;return u!==null&&(this.boundingSphere=u.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},rc=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=rd,this.updateRanges=[],this.version=0,this.uuid=Zn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let r=0,a=this.stride;r<a;r++)this.array[t+r]=e.array[n+r];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Qf(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Qf(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Qf(s){return s.buffer._uuid===void 0&&(s.buffer._uuid=Zn()),s.byteOffset===0&&s.byteLength===s.buffer.byteLength?s.buffer._uuid:s.buffer._uuid+":"+s.byteOffset+":"+s.byteLength}var vi=new k,Xo=class s{constructor(t,e,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=r,this._normalizationScale=t!==void 0?dh(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)vi.fromBufferAttribute(this,e),vi.applyMatrix4(t),this.setXYZ(e,vi.x,vi.y,vi.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)vi.fromBufferAttribute(this,e),vi.applyNormalMatrix(t),this.setXYZ(e,vi.x,vi.y,vi.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)vi.fromBufferAttribute(this,e),vi.transformDirection(t),this.setXYZ(e,vi.x,vi.y,vi.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=r,this}setXYZW(t,e,n,r,a){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),r=this._normalize(r),a=this._normalize(a)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=r,this.data.array[t+3]=a,this}clone(t){if(t===void 0){zo("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)e.push(this.data.array[r+a])}return new Wi(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new s(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){zo("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)e.push(this.data.array[r+a])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):ld(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):cd(t,this.data.array)}},Su=new k,h0=new k,u0=new le,en=class{constructor(t=new k(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,r){return this.normal.set(t,e,n),this.constant=r,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let r=Su.subVectors(n,e).cross(h0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(r,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let r=t.delta(Su),a=this.normal.dot(r);if(a===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let l=-(t.start.dot(this.normal)+this.constant)/a;return n===!0&&(l<0||l>1)?null:e.copy(t.start).addScaledVector(r,l)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||u0.getNormalMatrix(t),r=this.coplanarPoint(Su).applyMatrix4(t),a=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(a),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},d0=0,zn=class extends _n{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:d0++}),this.uuid=Zn(),this.name="",this.type="Material",this.blending=Zr,this.side=cs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Xu,this.blendDst=Zu,this.blendEquation=Hs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ie(0,0,0),this.blendAlpha=0,this.depthFunc=Pr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Jp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Xl,this.stencilZFail=Xl,this.stencilZPass=Xl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){se(`Material: parameter '${e}' has value of undefined.`);continue}let r=this[e];if(r===void 0){se(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(a=>a.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(a){let l=[];for(let h in a){let u=a[h];delete u.metadata,l.push(u)}return l}if(e){let a=r(t.textures),l=r(t.images);a.length>0&&(n.textures=a),l.length>0&&(n.images=l)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new ie().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new en().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new mt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new mt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let r=e.length;n=new Array(r);for(let a=0;a!==r;++a)n[a]=e[a].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Ur=class extends zn{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new ie(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},yr,To=new k,Mr=new k,Sr=new k,br=new mt,Eo=new mt,om=new Le,Ml=new k,Ao=new k,Sl=new k,jf=new mt,bu=new mt,tp=new mt,Zo=class extends Mi{constructor(t=new Ur){if(super(),this.isSprite=!0,this.type="Sprite",yr===void 0){yr=new hi;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new rc(e,5);yr.setIndex([0,1,2,0,2,3]),yr.setAttribute("position",new Xo(n,3,0,!1)),yr.setAttribute("uv",new Xo(n,2,3,!1))}this.geometry=yr,this.material=t,this.center=new mt(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&ee('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Mr.setFromMatrixScale(this.matrixWorld),om.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Sr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Mr.multiplyScalar(-Sr.z);let n=this.material.rotation,r,a;n!==0&&(a=Math.cos(n),r=Math.sin(n));let l=this.center;bl(Ml.set(-.5,-.5,0),Sr,l,Mr,r,a),bl(Ao.set(.5,-.5,0),Sr,l,Mr,r,a),bl(Sl.set(.5,.5,0),Sr,l,Mr,r,a),jf.set(0,0),bu.set(1,0),tp.set(1,1);let h=t.ray.intersectTriangle(Ml,Ao,Sl,!1,To);if(h===null&&(bl(Ao.set(-.5,.5,0),Sr,l,Mr,r,a),bu.set(0,1),h=t.ray.intersectTriangle(Ml,Sl,Ao,!1,To),h===null))return;let u=t.ray.origin.distanceTo(To);u<t.near||u>t.far||e.push({distance:u,point:To.clone(),uv:Or.getInterpolation(To,Ml,Ao,Sl,jf,bu,tp,new mt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this.count=t.count,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e.object.count=this.count,e}};function bl(s,t,e,n,r,a){br.subVectors(s,e).addScalar(.5).multiply(n),r!==void 0?(Eo.x=a*br.x-r*br.y,Eo.y=r*br.x+a*br.y):Eo.copy(br),s.copy(t),s.x+=Eo.x,s.y+=Eo.y,s.applyMatrix4(om)}var Fn=new k,wu=new k,wl=new k,Tl=new k,oc=class{constructor(t=new k,e=new k(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Fn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Fn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Fn.copy(this.origin).addScaledVector(this.direction,e),Fn.distanceToSquared(t))}distanceSqToSegment(t,e,n,r){wu.copy(t).add(e).multiplyScalar(.5),wl.copy(e).sub(t).normalize(),Tl.copy(this.origin).sub(wu);let a=t.distanceTo(e)*.5,l=-this.direction.dot(wl),h=Tl.dot(this.direction),u=-Tl.dot(wl),d=Tl.lengthSq(),p=Math.abs(1-l*l),g,m,_,y;if(p>0)if(g=l*u-h,m=l*h-u,y=a*p,g>=0)if(m>=-y)if(m<=y){let b=1/p;g*=b,m*=b,_=g*(g+l*m+2*h)+m*(l*g+m+2*u)+d}else m=a,g=Math.max(0,-(l*m+h)),_=-g*g+m*(m+2*u)+d;else m=-a,g=Math.max(0,-(l*m+h)),_=-g*g+m*(m+2*u)+d;else m<=-y?(g=Math.max(0,-(-l*a+h)),m=g>0?-a:Math.min(Math.max(-a,-u),a),_=-g*g+m*(m+2*u)+d):m<=y?(g=0,m=Math.min(Math.max(-a,-u),a),_=m*(m+2*u)+d):(g=Math.max(0,-(l*a+h)),m=g>0?a:Math.min(Math.max(-a,-u),a),_=-g*g+m*(m+2*u)+d);else m=l>0?-a:a,g=Math.max(0,-(l*m+h)),_=-g*g+m*(m+2*u)+d;return n&&n.copy(this.origin).addScaledVector(this.direction,g),r&&r.copy(wu).addScaledVector(wl,m),_}intersectSphere(t,e){if(t.radius<0)return null;Fn.subVectors(t.center,this.origin);let n=Fn.dot(this.direction),r=Fn.dot(Fn)-n*n,a=t.radius*t.radius;if(r>a)return null;let l=Math.sqrt(a-r),h=n-l,u=n+l;return u<0?null:h<0?this.at(u,e):this.at(h,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,r,a,l,h,u,d=1/this.direction.x,p=1/this.direction.y,g=1/this.direction.z,m=this.origin;return d>=0?(n=(t.min.x-m.x)*d,r=(t.max.x-m.x)*d):(n=(t.max.x-m.x)*d,r=(t.min.x-m.x)*d),p>=0?(a=(t.min.y-m.y)*p,l=(t.max.y-m.y)*p):(a=(t.max.y-m.y)*p,l=(t.min.y-m.y)*p),n>l||a>r||((a>n||isNaN(n))&&(n=a),(l<r||isNaN(r))&&(r=l),g>=0?(h=(t.min.z-m.z)*g,u=(t.max.z-m.z)*g):(h=(t.max.z-m.z)*g,u=(t.min.z-m.z)*g),n>u||h>r)||((h>n||n!==n)&&(n=h),(u<r||r!==r)&&(r=u),r<0)?null:this.at(n>=0?n:r,e)}intersectsBox(t){return this.intersectBox(t,Fn)!==null}intersectTriangle(t,e,n,r,a){let l=this.origin,h=this.direction,u=h.x,d=h.y,p=h.z,g=t.x-l.x,m=t.y-l.y,_=t.z-l.z,y=e.x-l.x,b=e.y-l.y,M=e.z-l.z,x=n.x-l.x,A=n.y-l.y,I=n.z-l.z,P=Math.abs(u),O=Math.abs(d),R=Math.abs(p),S,C,B,D,H,Z,V,q,et,Y,it,tt;if(P>=O&&P>=R?(B=u,Z=g,et=y,tt=x,u>=0?(S=d,C=p,D=m,H=_,V=b,q=M,Y=A,it=I):(S=p,C=d,D=_,H=m,V=M,q=b,Y=I,it=A)):O>=R?(B=d,Z=m,et=b,tt=A,d>=0?(S=p,C=u,D=_,H=g,V=M,q=y,Y=I,it=x):(S=u,C=p,D=g,H=_,V=y,q=M,Y=x,it=I)):(B=p,Z=_,et=M,tt=I,p>=0?(S=u,C=d,D=g,H=m,V=y,q=b,Y=x,it=A):(S=d,C=u,D=m,H=g,V=b,q=y,Y=A,it=x)),B===0)return null;let j=S/B,ct=C/B,xt=1/B,St=D-j*Z,Bt=H-ct*Z,Q=V-j*et,wt=q-ct*et,zt=Y-j*tt,Jt=it-ct*tt,Nt=zt*wt-Jt*Q,Yt=St*Jt-Bt*zt,Re=Q*Bt-wt*St;if(r){if(Nt<0||Yt<0||Re<0)return null}else if((Nt<0||Yt<0||Re<0)&&(Nt>0||Yt>0||Re>0))return null;let Kt=Nt+Yt+Re;if(Kt===0)return null;let de=xt*(Nt*Z+Yt*et+Re*tt);return(Kt>0?de<0:de>0)?null:this.at(de/Kt,a)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},kn=class extends zn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ie(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new nn,this.combine=qu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},ep=new Le,Rs=new oc,El=new ns,ip=new k,Al=new k,Cl=new k,Pl=new k,np=new k,sp=new k,rp=new k,Rl=new mt,Ll=new mt,Il=new mt,Tu=new Fe,Nl=new Fe,op=new k,Dl=new k,$e=class extends Mi{constructor(t=new hi,e=new kn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let r=e[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,l=r.length;a<l;a++){let h=r[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[h]=a}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let r=this.geometry,a=r.attributes[t],l=r.morphAttributes[t],h=r.morphTargetsRelative;n.fromBufferAttribute(a,e);let u=this.morphTargetInfluences;if(l&&u){Nl.setScalar(0);for(let d=0,p=l.length;d<p;d++){let g=u[d];g!==0&&(Tu.fromBufferAttribute(l[d],e),h?Nl.addScaledVector(Tu,g):Nl.addScaledVector(Tu.sub(n),g))}n.add(Nl)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,r=this.material,a=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),El.copy(n.boundingSphere),El.applyMatrix4(a),Rs.copy(t.ray).recast(t.near),!(El.containsPoint(Rs.origin)===!1&&(Rs.intersectSphere(El,ip)===null||Rs.origin.distanceToSquared(ip)>(t.far-t.near)**2))&&(ep.copy(a).invert(),Rs.copy(t.ray).applyMatrix4(ep),!(n.boundingBox!==null&&Rs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Rs)))}_computeIntersections(t,e,n){let r,a=this.geometry,l=this.material,h=a.index,u=a.attributes.position,d=a.attributes.uv,p=a.attributes.uv1,g=a.attributes.normal,m=a.groups,_=a.drawRange;if(h!==null)if(Array.isArray(l))for(let y=0,b=m.length;y<b;y++){let M=m[y],x=l[M.materialIndex],A=Math.max(M.start,_.start),I=Math.min(h.count,Math.min(M.start+M.count,_.start+_.count));for(let P=A,O=I;P<O;P+=3){let R=h.getX(P),S=h.getX(P+1),C=h.getX(P+2);r=Ol(this,x,t,n,d,p,g,R,S,C),r&&(r.faceIndex=Math.floor(P/3),r.face.materialIndex=M.materialIndex,e.push(r))}}else{let y=Math.max(0,_.start),b=Math.min(h.count,_.start+_.count);for(let M=y,x=b;M<x;M+=3){let A=h.getX(M),I=h.getX(M+1),P=h.getX(M+2);r=Ol(this,l,t,n,d,p,g,A,I,P),r&&(r.faceIndex=Math.floor(M/3),e.push(r))}}else if(u!==void 0)if(Array.isArray(l))for(let y=0,b=m.length;y<b;y++){let M=m[y],x=l[M.materialIndex],A=Math.max(M.start,_.start),I=Math.min(u.count,Math.min(M.start+M.count,_.start+_.count));for(let P=A,O=I;P<O;P+=3){let R=P,S=P+1,C=P+2;r=Ol(this,x,t,n,d,p,g,R,S,C),r&&(r.faceIndex=Math.floor(P/3),r.face.materialIndex=M.materialIndex,e.push(r))}}else{let y=Math.max(0,_.start),b=Math.min(u.count,_.start+_.count);for(let M=y,x=b;M<x;M+=3){let A=M,I=M+1,P=M+2;r=Ol(this,l,t,n,d,p,g,A,I,P),r&&(r.faceIndex=Math.floor(M/3),e.push(r))}}}};function f0(s,t,e,n,r,a,l,h){let u;if(t.side===ui?u=n.intersectTriangle(l,a,r,!0,h):u=n.intersectTriangle(r,a,l,t.side===cs,h),u===null)return null;Dl.copy(h),Dl.applyMatrix4(s.matrixWorld);let d=e.ray.origin.distanceTo(Dl);return d<e.near||d>e.far?null:{distance:d,point:Dl.clone(),object:s}}function Ol(s,t,e,n,r,a,l,h,u,d){s.getVertexAttribute("position",h,Al),s.getVertexAttribute("position",u,Cl),s.getVertexAttribute("position",d,Pl);let p=f0(s,t,e,n,Al,Cl,Pl,op);if(p){let g=new k;Or.getBarycoord(op,Al,Cl,Pl,g),r&&(s.getVertexAttribute("uv",h,Rl),s.getVertexAttribute("uv",u,Ll),s.getVertexAttribute("uv",d,Il),p.uv=new mt().addScaledVector(Rl,g.x).addScaledVector(Ll,g.y).addScaledVector(Il,g.z)),a&&(s.getVertexAttribute("uv1",h,Rl),s.getVertexAttribute("uv1",u,Ll),s.getVertexAttribute("uv1",d,Il),p.uv1=new mt().addScaledVector(Rl,g.x).addScaledVector(Ll,g.y).addScaledVector(Il,g.z)),l&&(s.getVertexAttribute("normal",h,np),s.getVertexAttribute("normal",u,sp),s.getVertexAttribute("normal",d,rp),p.normal=new k().addScaledVector(np,g.x).addScaledVector(sp,g.y).addScaledVector(rp,g.z),p.normal.dot(n.direction)>0&&p.normal.multiplyScalar(-1));let m={a:h,b:u,c:d,normal:new k,materialIndex:0};Or.getNormal(Al,Cl,Pl,m.normal),p.face=m,p.barycoord=g}return p}var qo=class extends yi{constructor(t=null,e=1,n=1,r,a,l,h,u,d=Ze,p=Ze,g,m){super(null,l,h,u,d,p,r,a,g,m),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Yo=class extends Wi{constructor(t,e,n,r=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},wr=new Le,ap=new Le,Ul=[],lp=new vn,p0=new Le,Co=new $e,Po=new ns,Ns=class extends $e{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Yo(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,p0)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new vn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,wr),lp.copy(t.boundingBox).applyMatrix4(wr),this.boundingBox.union(lp)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ns),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,wr),Po.copy(t.boundingSphere).applyMatrix4(wr),this.boundingSphere.union(Po)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,r=this.morphTexture.source.data.data,a=n.length+1,l=t*a+1;for(let h=0;h<n.length;h++)n[h]=r[l+h]}raycast(t,e){let n=this.matrixWorld,r=this.count;if(Co.geometry=this.geometry,Co.material=this.material,Co.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Po.copy(this.boundingSphere),Po.applyMatrix4(n),t.ray.intersectsSphere(Po)!==!1))for(let a=0;a<r;a++){this.getMatrixAt(a,wr),ap.multiplyMatrices(n,wr),Co.matrixWorld=ap,Co.raycast(t,Ul);for(let l=0,h=Ul.length;l<h;l++){let u=Ul[l];u.instanceId=a,u.object=this,e.push(u)}Ul.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Yo(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new qo(new Float32Array(r*this.count),r,this.count,Lc,Ui));let a=this.morphTexture.source.data.data,l=0;for(let d=0;d<n.length;d++)l+=n[d];let h=this.geometry.morphTargetsRelative?1:1-l,u=r*t;return a[u]=h,a.set(n,u+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Ls=new ns,m0=new mt(.5,.5),Fl=new k,ss=class{constructor(t=new en,e=new en,n=new en,r=new en,a=new en,l=new en){this.planes=[t,e,n,r,a,l]}set(t,e,n,r,a,l){let h=this.planes;return h[0].copy(t),h[1].copy(e),h[2].copy(n),h[3].copy(r),h[4].copy(a),h[5].copy(l),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Hi,n=!1){let r=this.planes,a=t.elements,l=a[0],h=a[1],u=a[2],d=a[3],p=a[4],g=a[5],m=a[6],_=a[7],y=a[8],b=a[9],M=a[10],x=a[11],A=a[12],I=a[13],P=a[14],O=a[15];if(r[0].setComponents(d-l,_-p,x-y,O-A).normalize(),r[1].setComponents(d+l,_+p,x+y,O+A).normalize(),r[2].setComponents(d+h,_+g,x+b,O+I).normalize(),r[3].setComponents(d-h,_-g,x-b,O-I).normalize(),n)r[4].setComponents(u,m,M,P).normalize(),r[5].setComponents(d-u,_-m,x-M,O-P).normalize();else if(r[4].setComponents(d-u,_-m,x-M,O-P).normalize(),e===Hi)r[5].setComponents(d+u,_+m,x+M,O+P).normalize();else if(e===Rr)r[5].setComponents(u,m,M,P).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ls.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ls.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ls)}intersectsSprite(t){Ls.center.set(0,0,0);let e=m0.distanceTo(t.center);return Ls.radius=.7071067811865476+e,Ls.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ls)}intersectsSphere(t){let e=this.planes,n=t.center,r=-t.radius;for(let a=0;a<6;a++)if(e[a].distanceToPoint(n)<r)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let r=e[n];if(Fl.x=r.normal.x>0?t.max.x:t.min.x,Fl.y=r.normal.y>0?t.max.y:t.min.y,Fl.z=r.normal.z>0?t.max.z:t.min.z,r.distanceToPoint(Fl)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},cp=new Le,ac=class s{constructor(){this.coordinateSystem=Hi,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let r=0;r<e.length;r++){let a=e[r];cp.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse),n[r]===void 0&&(n[r]=new ss),n[r].setFromProjectionMatrix(cp,a.coordinateSystem,a.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let r=0;r<t._count;r++)e[r]===void 0&&(e[r]=new ss),e[r].copy(n[r]);return this._count=t._count,this}clone(){return new s().copy(this)}};var Jo=class extends yi{constructor(t=[],e=Wn,n,r,a,l,h,u,d,p){super(t,e,n,r,a,l,h,u,d,p),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Ds=class extends yi{constructor(t,e,n,r,a,l,h,u,d){super(t,e,n,r,a,l,h,u,d),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Gn=class extends yi{constructor(t,e,n=rn,r,a,l,h=Ze,u=Ze,d,p=gn,g=1){if(p!==gn&&p!==Mn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let m={width:t,height:e,depth:g};super(m,r,a,l,h,u,p,n,d),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Nr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Ko=class extends Gn{constructor(t,e=rn,n=Wn,r,a,l=Ze,h=Ze,u,d=gn){let p={width:t,height:t,depth:1},g=[p,p,p,p,p,p];super(t,t,e,n,r,a,l,h,u,d),this.image=g,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},$o=class extends yi{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},xn=class s extends hi{constructor(t=1,e=1,n=1,r=1,a=1,l=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:r,heightSegments:a,depthSegments:l};let h=this;r=Math.floor(r),a=Math.floor(a),l=Math.floor(l);let u=[],d=[],p=[],g=[],m=0,_=0;y("z","y","x",-1,-1,n,e,t,l,a,0),y("z","y","x",1,-1,n,e,-t,l,a,1),y("x","z","y",1,1,t,n,e,r,l,2),y("x","z","y",1,-1,t,n,-e,r,l,3),y("x","y","z",1,-1,t,e,n,r,a,4),y("x","y","z",-1,-1,t,e,-n,r,a,5),this.setIndex(u),this.setAttribute("position",new Pe(d,3)),this.setAttribute("normal",new Pe(p,3)),this.setAttribute("uv",new Pe(g,2));function y(b,M,x,A,I,P,O,R,S,C,B){let D=P/S,H=O/C,Z=P/2,V=O/2,q=R/2,et=S+1,Y=C+1,it=0,tt=0,j=new k;for(let ct=0;ct<Y;ct++){let xt=ct*H-V;for(let St=0;St<et;St++){let Bt=St*D-Z;j[b]=Bt*A,j[M]=xt*I,j[x]=q,d.push(j.x,j.y,j.z),j[b]=0,j[M]=0,j[x]=R>0?1:-1,p.push(j.x,j.y,j.z),g.push(St/S),g.push(1-ct/C),it+=1}}for(let ct=0;ct<C;ct++)for(let xt=0;xt<S;xt++){let St=m+xt+et*ct,Bt=m+xt+et*(ct+1),Q=m+(xt+1)+et*(ct+1),wt=m+(xt+1)+et*ct;u.push(St,Bt,wt),u.push(Bt,Q,wt),tt+=6}h.addGroup(_,tt,B),_+=tt,m+=it}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Fr=class s extends hi{constructor(t=1,e=32,n=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:r},e=Math.max(3,e);let a=[],l=[],h=[],u=[],d=new k,p=new mt;l.push(0,0,0),h.push(0,0,1),u.push(.5,.5);for(let g=0,m=3;g<=e;g++,m+=3){let _=n+g/e*r;d.x=t*Math.cos(_),d.y=t*Math.sin(_),l.push(d.x,d.y,d.z),h.push(0,0,1),p.x=(l[m]/t+1)/2,p.y=(l[m+1]/t+1)/2,u.push(p.x,p.y)}for(let g=1;g<=e;g++)a.push(g,g+1,0);this.setIndex(a),this.setAttribute("position",new Pe(l,3)),this.setAttribute("normal",new Pe(h,3)),this.setAttribute("uv",new Pe(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Vn=class s extends hi{constructor(t=1,e=1,n=1,r=32,a=1,l=!1,h=0,u=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:r,heightSegments:a,openEnded:l,thetaStart:h,thetaLength:u};let d=this;r=Math.floor(r),a=Math.floor(a);let p=[],g=[],m=[],_=[],y=0,b=[],M=n/2,x=0;A(),l===!1&&(t>0&&I(!0),e>0&&I(!1)),this.setIndex(p),this.setAttribute("position",new Pe(g,3)),this.setAttribute("normal",new Pe(m,3)),this.setAttribute("uv",new Pe(_,2));function A(){let P=new k,O=new k,R=0,S=(e-t)/n;for(let C=0;C<=a;C++){let B=[],D=C/a,H=D*(e-t)+t;for(let Z=0;Z<=r;Z++){let V=Z/r,q=V*u+h,et=Math.sin(q),Y=Math.cos(q);O.x=H*et,O.y=-D*n+M,O.z=H*Y,g.push(O.x,O.y,O.z),P.set(et,S,Y).normalize(),m.push(P.x,P.y,P.z),_.push(V,1-D),B.push(y++)}b.push(B)}for(let C=0;C<r;C++)for(let B=0;B<a;B++){let D=b[B][C],H=b[B+1][C],Z=b[B+1][C+1],V=b[B][C+1];(t>0||B!==0)&&(p.push(D,H,V),R+=3),(e>0||B!==a-1)&&(p.push(H,Z,V),R+=3)}d.addGroup(x,R,0),x+=R}function I(P){let O=y,R=new mt,S=new k,C=0,B=P===!0?t:e,D=P===!0?1:-1;for(let Z=1;Z<=r;Z++)g.push(0,M*D,0),m.push(0,D,0),_.push(.5,.5),y++;let H=y;for(let Z=0;Z<=r;Z++){let q=Z/r*u+h,et=Math.cos(q),Y=Math.sin(q);S.x=B*Y,S.y=M*D,S.z=B*et,g.push(S.x,S.y,S.z),m.push(0,D,0),R.x=et*.5+.5,R.y=Y*.5*D+.5,_.push(R.x,R.y),y++}for(let Z=0;Z<r;Z++){let V=O+Z,q=H+Z;P===!0?p.push(q,q+1,V):p.push(q+1,q,V),C+=3}d.addGroup(x,C,P===!0?1:2),x+=C}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Os=class s extends Vn{constructor(t=1,e=1,n=32,r=1,a=!1,l=0,h=Math.PI*2){super(0,t,e,n,r,a,l,h),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:r,openEnded:a,thetaStart:l,thetaLength:h}}static fromJSON(t){return new s(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Qo=class s extends hi{constructor(t=[],e=[],n=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:r};let a=[],l=[];h(r),d(n),p(),this.setAttribute("position",new Pe(a,3)),this.setAttribute("normal",new Pe(a.slice(),3)),this.setAttribute("uv",new Pe(l,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function h(A){let I=new k,P=new k,O=new k;for(let R=0;R<e.length;R+=3)_(e[R+0],I),_(e[R+1],P),_(e[R+2],O),u(I,P,O,A)}function u(A,I,P,O){let R=O+1,S=[];for(let C=0;C<=R;C++){S[C]=[];let B=A.clone().lerp(P,C/R),D=I.clone().lerp(P,C/R),H=R-C;for(let Z=0;Z<=H;Z++)Z===0&&C===R?S[C][Z]=B:S[C][Z]=B.clone().lerp(D,Z/H)}for(let C=0;C<R;C++)for(let B=0;B<2*(R-C)-1;B++){let D=Math.floor(B/2);B%2===0?(m(S[C][D+1]),m(S[C+1][D]),m(S[C][D])):(m(S[C][D+1]),m(S[C+1][D+1]),m(S[C+1][D]))}}function d(A){let I=new k;for(let P=0;P<a.length;P+=3)I.x=a[P+0],I.y=a[P+1],I.z=a[P+2],I.normalize().multiplyScalar(A),a[P+0]=I.x,a[P+1]=I.y,a[P+2]=I.z}function p(){let A=new k;for(let I=0;I<a.length;I+=3){A.x=a[I+0],A.y=a[I+1],A.z=a[I+2];let P=M(A)/2/Math.PI+.5,O=x(A)/Math.PI+.5;l.push(P,1-O)}y(),g()}function g(){for(let A=0;A<l.length;A+=6){let I=l[A+0],P=l[A+2],O=l[A+4],R=Math.max(I,P,O),S=Math.min(I,P,O);R>.9&&S<.1&&(I<.2&&(l[A+0]+=1),P<.2&&(l[A+2]+=1),O<.2&&(l[A+4]+=1))}}function m(A){a.push(A.x,A.y,A.z)}function _(A,I){let P=A*3;I.x=t[P+0],I.y=t[P+1],I.z=t[P+2]}function y(){let A=new k,I=new k,P=new k,O=new k,R=new mt,S=new mt,C=new mt;for(let B=0,D=0;B<a.length;B+=9,D+=6){A.set(a[B+0],a[B+1],a[B+2]),I.set(a[B+3],a[B+4],a[B+5]),P.set(a[B+6],a[B+7],a[B+8]),R.set(l[D+0],l[D+1]),S.set(l[D+2],l[D+3]),C.set(l[D+4],l[D+5]),O.copy(A).add(I).add(P).divideScalar(3);let H=M(O);b(R,D+0,A,H),b(S,D+2,I,H),b(C,D+4,P,H)}}function b(A,I,P,O){O<0&&A.x===1&&(l[I]=A.x-1),P.x===0&&P.z===0&&(l[I]=O/2/Math.PI+.5)}function M(A){return Math.atan2(A.z,-A.x)}function x(A){return Math.atan2(-A.y,Math.sqrt(A.x*A.x+A.z*A.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.vertices,t.indices,t.radius,t.detail)}};var Ni=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){se("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,r=this.getPoint(0),a=0;e.push(0);for(let l=1;l<=t;l++)n=this.getPoint(l/t),a+=n.distanceTo(r),e.push(a),r=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),r=0,a=n.length,l;e?l=e:l=t*n[a-1];let h=0,u=a-1,d;for(;h<=u;)if(r=Math.floor(h+(u-h)/2),d=n[r]-l,d<0)h=r+1;else if(d>0)u=r-1;else{u=r;break}if(r=u,n[r]===l)return r/(a-1);let p=n[r],m=n[r+1]-p,_=(l-p)/m;return(r+_)/(a-1)}getTangent(t,e){let r=t-1e-4,a=t+1e-4;r<0&&(r=0),a>1&&(a=1);let l=this.getPoint(r),h=this.getPoint(a),u=e||(l.isVector2?new mt:new k);return u.copy(h).sub(l).normalize(),u}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new k,r=[],a=[],l=[],h=new k,u=new Le;for(let _=0;_<=t;_++){let y=_/t;r[_]=this.getTangentAt(y,new k)}a[0]=new k,l[0]=new k;let d=Number.MAX_VALUE,p=Math.abs(r[0].x),g=Math.abs(r[0].y),m=Math.abs(r[0].z);p<=d&&(d=p,n.set(1,0,0)),g<=d&&(d=g,n.set(0,1,0)),m<=d&&n.set(0,0,1),h.crossVectors(r[0],n).normalize(),a[0].crossVectors(r[0],h),l[0].crossVectors(r[0],a[0]);for(let _=1;_<=t;_++){if(a[_]=a[_-1].clone(),l[_]=l[_-1].clone(),h.crossVectors(r[_-1],r[_]),h.length()>Number.EPSILON){h.normalize();let y=Math.acos(ve(r[_-1].dot(r[_]),-1,1));a[_].applyMatrix4(u.makeRotationAxis(h,y))}l[_].crossVectors(r[_],a[_])}if(e===!0){let _=Math.acos(ve(a[0].dot(a[t]),-1,1));_/=t,r[0].dot(h.crossVectors(a[0],a[t]))>0&&(_=-_);for(let y=1;y<=t;y++)a[y].applyMatrix4(u.makeRotationAxis(r[y],_*y)),l[y].crossVectors(r[y],a[y])}return{tangents:r,normals:a,binormals:l}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Br=class extends Ni{constructor(t=0,e=0,n=1,r=1,a=0,l=Math.PI*2,h=!1,u=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=r,this.aStartAngle=a,this.aEndAngle=l,this.aClockwise=h,this.aRotation=u}getPoint(t,e=new mt){let n=e,r=Math.PI*2,a=this.aEndAngle-this.aStartAngle,l=Math.abs(a)<Number.EPSILON;for(;a<0;)a+=r;for(;a>r;)a-=r;a<Number.EPSILON&&(l?a=0:a=r),this.aClockwise===!0&&!l&&(a===r?a=-r:a=a-r);let h=this.aStartAngle+t*a,u=this.aX+this.xRadius*Math.cos(h),d=this.aY+this.yRadius*Math.sin(h);if(this.aRotation!==0){let p=Math.cos(this.aRotation),g=Math.sin(this.aRotation),m=u-this.aX,_=d-this.aY;u=m*p-_*g+this.aX,d=m*g+_*p+this.aY}return n.set(u,d)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},lc=class extends Br{constructor(t,e,n,r,a,l){super(t,e,n,n,r,a,l),this.isArcCurve=!0,this.type="ArcCurve"}};function hd(){let s=0,t=0,e=0,n=0;function r(a,l,h,u){s=a,t=h,e=-3*a+3*l-2*h-u,n=2*a-2*l+h+u}return{initCatmullRom:function(a,l,h,u,d){r(l,h,d*(h-a),d*(u-l))},initNonuniformCatmullRom:function(a,l,h,u,d,p,g){let m=(l-a)/d-(h-a)/(d+p)+(h-l)/p,_=(h-l)/p-(u-l)/(p+g)+(u-h)/g;m*=p,_*=p,r(l,h,m,_)},calc:function(a){let l=a*a,h=l*a;return s+t*a+e*l+n*h}}}var hp=new k,up=new k,Eu=new hd,Au=new hd,Cu=new hd,cc=class extends Ni{constructor(t=[],e=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=r}getPoint(t,e=new k){let n=e,r=this.points,a=r.length,l=(a-(this.closed?0:1))*t,h=Math.floor(l),u=l-h;this.closed?h+=h>0?0:(Math.floor(Math.abs(h)/a)+1)*a:u===0&&h===a-1&&(h=a-2,u=1);let d,p;this.closed||h>0?d=r[(h-1)%a]:(up.subVectors(r[0],r[1]).add(r[0]),d=up);let g=r[h%a],m=r[(h+1)%a];if(this.closed||h+2<a?p=r[(h+2)%a]:(hp.subVectors(r[a-1],r[a-2]).add(r[a-1]),p=hp),this.curveType==="centripetal"||this.curveType==="chordal"){let _=this.curveType==="chordal"?.5:.25,y=Math.pow(d.distanceToSquared(g),_),b=Math.pow(g.distanceToSquared(m),_),M=Math.pow(m.distanceToSquared(p),_);b<1e-4&&(b=1),y<1e-4&&(y=b),M<1e-4&&(M=b),Eu.initNonuniformCatmullRom(d.x,g.x,m.x,p.x,y,b,M),Au.initNonuniformCatmullRom(d.y,g.y,m.y,p.y,y,b,M),Cu.initNonuniformCatmullRom(d.z,g.z,m.z,p.z,y,b,M)}else this.curveType==="catmullrom"&&(Eu.initCatmullRom(d.x,g.x,m.x,p.x,this.tension),Au.initCatmullRom(d.y,g.y,m.y,p.y,this.tension),Cu.initCatmullRom(d.z,g.z,m.z,p.z,this.tension));return n.set(Eu.calc(u),Au.calc(u),Cu.calc(u)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let r=t.points[e];this.points.push(r.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let r=this.points[e];t.points.push(r.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let r=t.points[e];this.points.push(new k().fromArray(r))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function dp(s,t,e,n,r){let a=(n-t)*.5,l=(r-e)*.5,h=s*s,u=s*h;return(2*e-2*n+a+l)*u+(-3*e+3*n-2*a-l)*h+a*s+e}function g0(s,t){let e=1-s;return e*e*t}function _0(s,t){return 2*(1-s)*s*t}function v0(s,t){return s*s*t}function No(s,t,e,n){return g0(s,t)+_0(s,e)+v0(s,n)}function x0(s,t){let e=1-s;return e*e*e*t}function y0(s,t){let e=1-s;return 3*e*e*s*t}function M0(s,t){return 3*(1-s)*s*s*t}function S0(s,t){return s*s*s*t}function Do(s,t,e,n,r){return x0(s,t)+y0(s,e)+M0(s,n)+S0(s,r)}var jo=class extends Ni{constructor(t=new mt,e=new mt,n=new mt,r=new mt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=r}getPoint(t,e=new mt){let n=e,r=this.v0,a=this.v1,l=this.v2,h=this.v3;return n.set(Do(t,r.x,a.x,l.x,h.x),Do(t,r.y,a.y,l.y,h.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},hc=class extends Ni{constructor(t=new k,e=new k,n=new k,r=new k){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=r}getPoint(t,e=new k){let n=e,r=this.v0,a=this.v1,l=this.v2,h=this.v3;return n.set(Do(t,r.x,a.x,l.x,h.x),Do(t,r.y,a.y,l.y,h.y),Do(t,r.z,a.z,l.z,h.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ta=class extends Ni{constructor(t=new mt,e=new mt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new mt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new mt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},uc=class extends Ni{constructor(t=new k,e=new k){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new k){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new k){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ea=class extends Ni{constructor(t=new mt,e=new mt,n=new mt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new mt){let n=e,r=this.v0,a=this.v1,l=this.v2;return n.set(No(t,r.x,a.x,l.x),No(t,r.y,a.y,l.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},dc=class extends Ni{constructor(t=new k,e=new k,n=new k){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new k){let n=e,r=this.v0,a=this.v1,l=this.v2;return n.set(No(t,r.x,a.x,l.x),No(t,r.y,a.y,l.y),No(t,r.z,a.z,l.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ia=class extends Ni{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new mt){let n=e,r=this.points,a=(r.length-1)*t,l=Math.floor(a),h=a-l,u=r[l===0?l:l-1],d=r[l],p=r[l>r.length-2?r.length-1:l+1],g=r[l>r.length-3?r.length-1:l+2];return n.set(dp(h,u.x,d.x,p.x,g.x),dp(h,u.y,d.y,p.y,g.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let r=t.points[e];this.points.push(r.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let r=this.points[e];t.points.push(r.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let r=t.points[e];this.points.push(new mt().fromArray(r))}return this}},Du=Object.freeze({__proto__:null,ArcCurve:lc,CatmullRomCurve3:cc,CubicBezierCurve:jo,CubicBezierCurve3:hc,EllipseCurve:Br,LineCurve:ta,LineCurve3:uc,QuadraticBezierCurve:ea,QuadraticBezierCurve3:dc,SplineCurve:ia}),fc=class extends Ni{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Du[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),r=this.getCurveLengths(),a=0;for(;a<r.length;){if(r[a]>=n){let l=r[a]-n,h=this.curves[a],u=h.getLength(),d=u===0?0:1-l/u;return h.getPointAt(d,e)}a++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,r=this.curves.length;n<r;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let r=0,a=this.curves;r<a.length;r++){let l=a[r],h=l.isEllipseCurve?t*2:l.isLineCurve||l.isLineCurve3?1:l.isSplineCurve?t*l.points.length:t,u=l.getPoints(h);for(let d=0;d<u.length;d++){let p=u[d];n&&n.equals(p)||(e.push(p),n=p)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let r=t.curves[e];this.curves.push(r.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let r=this.curves[e];t.curves.push(r.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let r=t.curves[e];this.curves.push(new Du[r.type]().fromJSON(r))}return this.cacheLengths=null,this}},na=class extends fc{constructor(t){super(),this.type="Path",this.currentPoint=new mt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new ta(this.currentPoint.clone(),new mt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,r){let a=new ea(this.currentPoint.clone(),new mt(t,e),new mt(n,r));return this.curves.push(a),this.currentPoint.set(n,r),this}bezierCurveTo(t,e,n,r,a,l){let h=new jo(this.currentPoint.clone(),new mt(t,e),new mt(n,r),new mt(a,l));return this.curves.push(h),this.currentPoint.set(a,l),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new ia(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,r,a,l){let h=this.currentPoint.x,u=this.currentPoint.y;return this.absarc(t+h,e+u,n,r,a,l),this}absarc(t,e,n,r,a,l){return this.absellipse(t,e,n,n,r,a,l),this}ellipse(t,e,n,r,a,l,h,u){let d=this.currentPoint.x,p=this.currentPoint.y;return this.absellipse(t+d,e+p,n,r,a,l,h,u),this}absellipse(t,e,n,r,a,l,h,u){let d=new Br(t,e,n,r,a,l,h,u);if(this.curves.length>0){let g=d.getPoint(0);g.equals(this.currentPoint)||this.lineTo(g.x,g.y)}this.curves.push(d);let p=d.getPoint(1);return this.currentPoint.copy(p),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},zr=class extends na{constructor(t){super(t),this.uuid=Zn(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,r=this.holes.length;n<r;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let r=t.holes[e];this.holes.push(r.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let r=this.holes[e];t.holes.push(r.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let r=t.holes[e];this.holes.push(new na().fromJSON(r))}return this}};function b0(s,t,e=2){let n=t&&t.length,r=n?t[0]*e:s.length,a=am(s,0,r,e,!0),l=[];if(!a||a.next===a.prev)return l;let h,u,d;if(n&&(a=C0(s,t,a,e)),s.length>80*e){h=s[0],u=s[1];let p=h,g=u;for(let m=e;m<r;m+=e){let _=s[m],y=s[m+1];_<h&&(h=_),y<u&&(u=y),_>p&&(p=_),y>g&&(g=y)}d=Math.max(p-h,g-u),d=d!==0?32767/d:0}return sa(a,l,e,h,u,d,0),l}function am(s,t,e,n,r){let a;if(r===z0(s,t,e,n)>0)for(let l=t;l<e;l+=n)a=fp(l/n|0,s[l],s[l+1],a);else for(let l=e-n;l>=t;l-=n)a=fp(l/n|0,s[l],s[l+1],a);return a&&kr(a,a.next)&&(oa(a),a=a.next),a}function Us(s,t){if(!s)return s;t||(t=s);let e=s,n;do if(n=!1,!e.steiner&&(kr(e,e.next)||Xe(e.prev,e,e.next)===0)){if(oa(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function sa(s,t,e,n,r,a,l){if(!s)return;!l&&a&&N0(s,n,r,a);let h=s;for(;s.prev!==s.next;){let u=s.prev,d=s.next;if(a?T0(s,n,r,a):w0(s)){t.push(u.i,s.i,d.i),oa(s),s=d.next,h=d.next;continue}if(s=d,s===h){l?l===1?(s=E0(Us(s),t),sa(s,t,e,n,r,a,2)):l===2&&A0(s,t,e,n,r,a):sa(Us(s),t,e,n,r,a,1);break}}}function w0(s){let t=s.prev,e=s,n=s.next;if(Xe(t,e,n)>=0)return!1;let r=t.x,a=e.x,l=n.x,h=t.y,u=e.y,d=n.y,p=Math.min(r,a,l),g=Math.min(h,u,d),m=Math.max(r,a,l),_=Math.max(h,u,d),y=n.next;for(;y!==t;){if(y.x>=p&&y.x<=m&&y.y>=g&&y.y<=_&&Ro(r,h,a,u,l,d,y.x,y.y)&&Xe(y.prev,y,y.next)>=0)return!1;y=y.next}return!0}function T0(s,t,e,n){let r=s.prev,a=s,l=s.next;if(Xe(r,a,l)>=0)return!1;let h=r.x,u=a.x,d=l.x,p=r.y,g=a.y,m=l.y,_=Math.min(h,u,d),y=Math.min(p,g,m),b=Math.max(h,u,d),M=Math.max(p,g,m),x=Ou(_,y,t,e,n),A=Ou(b,M,t,e,n),I=s.prevZ,P=s.nextZ;for(;I&&I.z>=x&&P&&P.z<=A;){if(I.x>=_&&I.x<=b&&I.y>=y&&I.y<=M&&I!==r&&I!==l&&Ro(h,p,u,g,d,m,I.x,I.y)&&Xe(I.prev,I,I.next)>=0||(I=I.prevZ,P.x>=_&&P.x<=b&&P.y>=y&&P.y<=M&&P!==r&&P!==l&&Ro(h,p,u,g,d,m,P.x,P.y)&&Xe(P.prev,P,P.next)>=0))return!1;P=P.nextZ}for(;I&&I.z>=x;){if(I.x>=_&&I.x<=b&&I.y>=y&&I.y<=M&&I!==r&&I!==l&&Ro(h,p,u,g,d,m,I.x,I.y)&&Xe(I.prev,I,I.next)>=0)return!1;I=I.prevZ}for(;P&&P.z<=A;){if(P.x>=_&&P.x<=b&&P.y>=y&&P.y<=M&&P!==r&&P!==l&&Ro(h,p,u,g,d,m,P.x,P.y)&&Xe(P.prev,P,P.next)>=0)return!1;P=P.nextZ}return!0}function E0(s,t){let e=s;do{let n=e.prev,r=e.next.next;!kr(n,r)&&cm(n,e,e.next,r)&&ra(n,r)&&ra(r,n)&&(t.push(n.i,e.i,r.i),oa(e),oa(e.next),e=s=r),e=e.next}while(e!==s);return Us(e)}function A0(s,t,e,n,r,a){let l=s;do{let h=l.next.next;for(;h!==l.prev;){if(l.i!==h.i&&U0(l,h)){let u=hm(l,h);l=Us(l,l.next),u=Us(u,u.next),sa(l,t,e,n,r,a,0),sa(u,t,e,n,r,a,0);return}h=h.next}l=l.next}while(l!==s)}function C0(s,t,e,n){let r=[];for(let a=0,l=t.length;a<l;a++){let h=t[a]*n,u=a<l-1?t[a+1]*n:s.length,d=am(s,h,u,n,!1);d===d.next&&(d.steiner=!0),r.push(O0(d))}r.sort(P0);for(let a=0;a<r.length;a++)e=R0(r[a],e);return e}function P0(s,t){let e=s.x-t.x;if(e===0&&(e=s.y-t.y,e===0)){let n=(s.next.y-s.y)/(s.next.x-s.x),r=(t.next.y-t.y)/(t.next.x-t.x);e=n-r}return e}function R0(s,t){let e=L0(s,t);if(!e)return t;let n=hm(e,s);return Us(n,n.next),Us(e,e.next)}function L0(s,t){let e=t,n=s.x,r=s.y,a=-1/0,l;if(kr(s,e))return e;do{if(kr(s,e.next))return e.next;if(r<=e.y&&r>=e.next.y&&e.next.y!==e.y){let g=e.x+(r-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(g<=n&&g>a&&(a=g,l=e.x<e.next.x?e:e.next,g===n))return l}e=e.next}while(e!==t);if(!l)return null;let h=l,u=l.x,d=l.y,p=1/0;e=l;do{if(n>=e.x&&e.x>=u&&n!==e.x&&lm(r<d?n:a,r,u,d,r<d?a:n,r,e.x,e.y)){let g=Math.abs(r-e.y)/(n-e.x);ra(e,s)&&(g<p||g===p&&(e.x>l.x||e.x===l.x&&I0(l,e)))&&(l=e,p=g)}e=e.next}while(e!==h);return l}function I0(s,t){return Xe(s.prev,s,t.prev)<0&&Xe(t.next,s,s.next)<0}function N0(s,t,e,n){let r=s;do r.z===0&&(r.z=Ou(r.x,r.y,t,e,n)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==s);r.prevZ.nextZ=null,r.prevZ=null,D0(r)}function D0(s){let t,e=1;do{let n=s,r;s=null;let a=null;for(t=0;n;){t++;let l=n,h=0;for(let d=0;d<e&&(h++,l=l.nextZ,!!l);d++);let u=e;for(;h>0||u>0&&l;)h!==0&&(u===0||!l||n.z<=l.z)?(r=n,n=n.nextZ,h--):(r=l,l=l.nextZ,u--),a?a.nextZ=r:s=r,r.prevZ=a,a=r;n=l}a.nextZ=null,e*=2}while(t>1);return s}function Ou(s,t,e,n,r){return s=(s-e)*r|0,t=(t-n)*r|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function O0(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function lm(s,t,e,n,r,a,l,h){return(r-l)*(t-h)>=(s-l)*(a-h)&&(s-l)*(n-h)>=(e-l)*(t-h)&&(e-l)*(a-h)>=(r-l)*(n-h)}function Ro(s,t,e,n,r,a,l,h){return!(s===l&&t===h)&&lm(s,t,e,n,r,a,l,h)}function U0(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!F0(s,t)&&(ra(s,t)&&ra(t,s)&&B0(s,t)&&(Xe(s.prev,s,t.prev)||Xe(s,t.prev,t))||kr(s,t)&&Xe(s.prev,s,s.next)>0&&Xe(t.prev,t,t.next)>0)}function Xe(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function kr(s,t){return s.x===t.x&&s.y===t.y}function cm(s,t,e,n){let r=zl(Xe(s,t,e)),a=zl(Xe(s,t,n)),l=zl(Xe(e,n,s)),h=zl(Xe(e,n,t));return!!(r!==a&&l!==h||r===0&&Bl(s,e,t)||a===0&&Bl(s,n,t)||l===0&&Bl(e,s,n)||h===0&&Bl(e,t,n))}function Bl(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function zl(s){return s>0?1:s<0?-1:0}function F0(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&cm(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function ra(s,t){return Xe(s.prev,s,s.next)<0?Xe(s,t,s.next)>=0&&Xe(s,s.prev,t)>=0:Xe(s,t,s.prev)<0||Xe(s,s.next,t)<0}function B0(s,t){let e=s,n=!1,r=(s.x+t.x)/2,a=(s.y+t.y)/2;do e.y>a!=e.next.y>a&&e.next.y!==e.y&&r<(e.next.x-e.x)*(a-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==s);return n}function hm(s,t){let e=Uu(s.i,s.x,s.y),n=Uu(t.i,t.x,t.y),r=s.next,a=t.prev;return s.next=t,t.prev=s,e.next=r,r.prev=e,n.next=e,e.prev=n,a.next=n,n.prev=a,n}function fp(s,t,e,n){let r=Uu(s,t,e);return n?(r.next=n.next,r.prev=n,n.next.prev=r,n.next=r):(r.prev=r,r.next=r),r}function oa(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function Uu(s,t,e){return{i:s,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function z0(s,t,e,n){let r=0;for(let a=t,l=e-n;a<e;a+=n)r+=(s[l]-s[a])*(s[a+1]+s[l+1]),l=a;return r}var Fu=class{static triangulate(t,e,n=2){return b0(t,e,n)}},Is=class s{static area(t){let e=t.length,n=0;for(let r=e-1,a=0;a<e;r=a++)n+=t[r].x*t[a].y-t[a].x*t[r].y;return n*.5}static isClockWise(t){return s.area(t)<0}static triangulateShape(t,e){let n=[],r=[],a=[];pp(t),mp(n,t);let l=t.length;e.forEach(pp);for(let u=0;u<e.length;u++)r.push(l),l+=e[u].length,mp(n,e[u]);let h=Fu.triangulate(n,r);for(let u=0;u<h.length;u+=3)a.push(h.slice(u,u+3));return a}};function pp(s){let t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function mp(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}var aa=class s extends hi{constructor(t=new zr([new mt(.5,.5),new mt(-.5,.5),new mt(-.5,-.5),new mt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,r=[],a=[];for(let h=0,u=t.length;h<u;h++){let d=t[h];l(d)}this.setAttribute("position",new Pe(r,3)),this.setAttribute("uv",new Pe(a,2)),this.computeVertexNormals();function l(h){let u=[],d=e.curveSegments!==void 0?e.curveSegments:12,p=e.steps!==void 0?e.steps:1,g=e.depth!==void 0?e.depth:1,m=e.bevelEnabled!==void 0?e.bevelEnabled:!0,_=e.bevelThickness!==void 0?e.bevelThickness:.2,y=e.bevelSize!==void 0?e.bevelSize:_-.1,b=e.bevelOffset!==void 0?e.bevelOffset:0,M=e.bevelSegments!==void 0?e.bevelSegments:3,x=e.extrudePath,A=e.UVGenerator!==void 0?e.UVGenerator:k0,I,P=!1,O,R,S,C;if(x){I=x.getSpacedPoints(p),P=!0,m=!1;let ut=x.isCatmullRomCurve3?x.closed:!1;O=x.computeFrenetFrames(p,ut),R=new k,S=new k,C=new k}m||(M=0,_=0,y=0,b=0);let B=h.extractPoints(d),D=B.shape,H=B.holes;!Is.isClockWise(D)&&(D=D.reverse());for(let ut=0,Tt=H.length;ut<Tt;ut++){let yt=H[ut];Is.isClockWise(yt)&&(H[ut]=yt.reverse())}function V(ut){let yt=10000000000000001e-36,Xt=ut[0];for(let Lt=1;Lt<=ut.length;Lt++){let oe=Lt%ut.length,qt=ut[oe],fe=qt.x-Xt.x,xe=qt.y-Xt.y,Te=fe*fe+xe*xe,G=Math.max(Math.abs(qt.x),Math.abs(qt.y),Math.abs(Xt.x),Math.abs(Xt.y)),Ve=yt*G*G;if(Te<=Ve){ut.splice(oe,1),Lt--;continue}Xt=qt}}V(D),H.forEach(V);let q=H.length,et=D;for(let ut=0;ut<q;ut++){let Tt=H[ut];D=D.concat(Tt)}function Y(ut,Tt,yt){return Tt||ee("ExtrudeGeometry: vec does not exist"),ut.clone().addScaledVector(Tt,yt)}let it=D.length;function tt(ut,Tt,yt){let Xt,Lt,oe,qt=ut.x-Tt.x,fe=ut.y-Tt.y,xe=yt.x-ut.x,Te=yt.y-ut.y,G=qt*qt+fe*fe,Ve=qt*Te-fe*xe;if(Math.abs(Ve)>Number.EPSILON){let pe=Math.sqrt(G),Ie=Math.sqrt(xe*xe+Te*Te),Et=Tt.x-fe/pe,ze=Tt.y+qt/pe,$t=yt.x-Te/Ie,ne=yt.y+xe/Ie,N=(($t-Et)*Te-(ne-ze)*xe)/(qt*Te-fe*xe);Xt=Et+qt*N-ut.x,Lt=ze+fe*N-ut.y;let w=Xt*Xt+Lt*Lt;if(w<=2)return new mt(Xt,Lt);oe=Math.sqrt(w/2)}else{let pe=!1;qt>Number.EPSILON?xe>Number.EPSILON&&(pe=!0):qt<-Number.EPSILON?xe<-Number.EPSILON&&(pe=!0):Math.sign(fe)===Math.sign(Te)&&(pe=!0),pe?(Xt=-fe,Lt=qt,oe=Math.sqrt(G)):(Xt=qt,Lt=fe,oe=Math.sqrt(G/2))}return new mt(Xt/oe,Lt/oe)}let j=[];for(let ut=0,Tt=et.length,yt=Tt-1,Xt=ut+1;ut<Tt;ut++,yt++,Xt++)yt===Tt&&(yt=0),Xt===Tt&&(Xt=0),j[ut]=tt(et[ut],et[yt],et[Xt]);let ct=[],xt,St=j.concat();for(let ut=0,Tt=q;ut<Tt;ut++){let yt=H[ut];xt=[];for(let Xt=0,Lt=yt.length,oe=Lt-1,qt=Xt+1;Xt<Lt;Xt++,oe++,qt++)oe===Lt&&(oe=0),qt===Lt&&(qt=0),xt[Xt]=tt(yt[Xt],yt[oe],yt[qt]);ct.push(xt),St=St.concat(xt)}let Bt;if(M===0)Bt=Is.triangulateShape(et,H);else{let ut=[],Tt=[];for(let yt=0;yt<M;yt++){let Xt=yt/M,Lt=_*Math.cos(Xt*Math.PI/2),oe=y*Math.sin(Xt*Math.PI/2)+b;for(let qt=0,fe=et.length;qt<fe;qt++){let xe=Y(et[qt],j[qt],oe);Yt(xe.x,xe.y,-Lt),Xt===0&&ut.push(xe)}for(let qt=0,fe=q;qt<fe;qt++){let xe=H[qt];xt=ct[qt];let Te=[];for(let G=0,Ve=xe.length;G<Ve;G++){let pe=Y(xe[G],xt[G],oe);Yt(pe.x,pe.y,-Lt),Xt===0&&Te.push(pe)}Xt===0&&Tt.push(Te)}}Bt=Is.triangulateShape(ut,Tt)}let Q=Bt.length,wt=y+b;for(let ut=0;ut<it;ut++){let Tt=m?Y(D[ut],St[ut],wt):D[ut];P?(S.copy(O.normals[0]).multiplyScalar(Tt.x),R.copy(O.binormals[0]).multiplyScalar(Tt.y),C.copy(I[0]).add(S).add(R),Yt(C.x,C.y,C.z)):Yt(Tt.x,Tt.y,0)}for(let ut=1;ut<=p;ut++)for(let Tt=0;Tt<it;Tt++){let yt=m?Y(D[Tt],St[Tt],wt):D[Tt];P?(S.copy(O.normals[ut]).multiplyScalar(yt.x),R.copy(O.binormals[ut]).multiplyScalar(yt.y),C.copy(I[ut]).add(S).add(R),Yt(C.x,C.y,C.z)):Yt(yt.x,yt.y,g/p*ut)}for(let ut=M-1;ut>=0;ut--){let Tt=ut/M,yt=_*Math.cos(Tt*Math.PI/2),Xt=y*Math.sin(Tt*Math.PI/2)+b;for(let Lt=0,oe=et.length;Lt<oe;Lt++){let qt=Y(et[Lt],j[Lt],Xt);Yt(qt.x,qt.y,g+yt)}for(let Lt=0,oe=H.length;Lt<oe;Lt++){let qt=H[Lt];xt=ct[Lt];for(let fe=0,xe=qt.length;fe<xe;fe++){let Te=Y(qt[fe],xt[fe],Xt);P?Yt(Te.x,Te.y+I[p-1].y,I[p-1].x+yt):Yt(Te.x,Te.y,g+yt)}}}zt(),Jt();function zt(){let ut=r.length/3;if(m){let Tt=0,yt=it*Tt;for(let Xt=0;Xt<Q;Xt++){let Lt=Bt[Xt];Re(Lt[2]+yt,Lt[1]+yt,Lt[0]+yt)}Tt=p+M*2,yt=it*Tt;for(let Xt=0;Xt<Q;Xt++){let Lt=Bt[Xt];Re(Lt[0]+yt,Lt[1]+yt,Lt[2]+yt)}}else{for(let Tt=0;Tt<Q;Tt++){let yt=Bt[Tt];Re(yt[2],yt[1],yt[0])}for(let Tt=0;Tt<Q;Tt++){let yt=Bt[Tt];Re(yt[0]+it*p,yt[1]+it*p,yt[2]+it*p)}}n.addGroup(ut,r.length/3-ut,0)}function Jt(){let ut=r.length/3,Tt=0;Nt(et,Tt),Tt+=et.length;for(let yt=0,Xt=H.length;yt<Xt;yt++){let Lt=H[yt];Nt(Lt,Tt),Tt+=Lt.length}n.addGroup(ut,r.length/3-ut,1)}function Nt(ut,Tt){let yt=ut.length;for(;--yt>=0;){let Xt=yt,Lt=yt-1;Lt<0&&(Lt=ut.length-1);for(let oe=0,qt=p+M*2;oe<qt;oe++){let fe=it*oe,xe=it*(oe+1),Te=Tt+Xt+fe,G=Tt+Lt+fe,Ve=Tt+Lt+xe,pe=Tt+Xt+xe;Kt(Te,G,Ve,pe)}}}function Yt(ut,Tt,yt){u.push(ut),u.push(Tt),u.push(yt)}function Re(ut,Tt,yt){de(ut),de(Tt),de(yt);let Xt=r.length/3,Lt=A.generateTopUV(n,r,Xt-3,Xt-2,Xt-1);Se(Lt[0]),Se(Lt[1]),Se(Lt[2])}function Kt(ut,Tt,yt,Xt){de(ut),de(Tt),de(Xt),de(Tt),de(yt),de(Xt);let Lt=r.length/3,oe=A.generateSideWallUV(n,r,Lt-6,Lt-3,Lt-2,Lt-1);Se(oe[0]),Se(oe[1]),Se(oe[3]),Se(oe[1]),Se(oe[2]),Se(oe[3])}function de(ut){r.push(u[ut*3+0]),r.push(u[ut*3+1]),r.push(u[ut*3+2])}function Se(ut){a.push(ut.x),a.push(ut.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return G0(e,n,t)}static fromJSON(t,e){let n=[];for(let a=0,l=t.shapes.length;a<l;a++){let h=e[t.shapes[a]];n.push(h)}let r=t.options.extrudePath;return r!==void 0&&(t.options.extrudePath=new Du[r.type]().fromJSON(r)),new s(n,t.options)}},k0={generateTopUV:function(s,t,e,n,r){let a=t[e*3],l=t[e*3+1],h=t[n*3],u=t[n*3+1],d=t[r*3],p=t[r*3+1];return[new mt(a,l),new mt(h,u),new mt(d,p)]},generateSideWallUV:function(s,t,e,n,r,a){let l=t[e*3],h=t[e*3+1],u=t[e*3+2],d=t[n*3],p=t[n*3+1],g=t[n*3+2],m=t[r*3],_=t[r*3+1],y=t[r*3+2],b=t[a*3],M=t[a*3+1],x=t[a*3+2];return Math.abs(h-p)<Math.abs(l-d)?[new mt(l,1-u),new mt(d,1-g),new mt(m,1-y),new mt(b,1-x)]:[new mt(h,1-u),new mt(p,1-g),new mt(_,1-y),new mt(M,1-x)]}};function G0(s,t,e){if(e.shapes=[],Array.isArray(s))for(let n=0,r=s.length;n<r;n++){let a=s[n];e.shapes.push(a.uuid)}else e.shapes.push(s.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Fs=class s extends Qo{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],a=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,a,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}};var la=class s extends Qo{constructor(t=1,e=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],r=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,r,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}},rs=class s extends hi{constructor(t=1,e=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:r};let a=t/2,l=e/2,h=Math.floor(n),u=Math.floor(r),d=h+1,p=u+1,g=t/h,m=e/u,_=[],y=[],b=[],M=[];for(let x=0;x<p;x++){let A=x*m-l;for(let I=0;I<d;I++){let P=I*g-a;y.push(P,-A,0),b.push(0,0,1),M.push(I/h),M.push(1-x/u)}}for(let x=0;x<u;x++)for(let A=0;A<h;A++){let I=A+d*x,P=A+d*(x+1),O=A+1+d*(x+1),R=A+1+d*x;_.push(I,P,R),_.push(P,O,R)}this.setIndex(_),this.setAttribute("position",new Pe(y,3)),this.setAttribute("normal",new Pe(b,3)),this.setAttribute("uv",new Pe(M,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}};var sn=class s extends hi{constructor(t=1,e=32,n=16,r=0,a=Math.PI*2,l=0,h=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:r,phiLength:a,thetaStart:l,thetaLength:h},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let u=Math.min(l+h,Math.PI),d=0,p=[],g=new k,m=new k,_=[],y=[],b=[],M=[];for(let x=0;x<=n;x++){let A=[],I=x/n,P=l+I*h,O=t*Math.cos(P),R=Math.sqrt(t*t-O*O),S=0;x===0&&l===0?S=.5/e:x===n&&u===Math.PI&&(S=-.5/e);for(let C=0;C<=e;C++){let B=C/e,D=r+B*a;g.x=-R*Math.cos(D),g.y=O,g.z=R*Math.sin(D),y.push(g.x,g.y,g.z),m.copy(g).normalize(),b.push(m.x,m.y,m.z),M.push(B+S,1-I),A.push(d++)}p.push(A)}for(let x=0;x<n;x++)for(let A=0;A<e;A++){let I=p[x][A+1],P=p[x][A],O=p[x+1][A],R=p[x+1][A+1];(x!==0||l>0)&&_.push(I,P,R),(x!==n-1||u<Math.PI)&&_.push(P,O,R)}this.setIndex(_),this.setAttribute("position",new Pe(y,3)),this.setAttribute("normal",new Pe(b,3)),this.setAttribute("uv",new Pe(M,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var ca=class s extends hi{constructor(t=1,e=.4,n=12,r=48,a=Math.PI*2,l=0,h=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:r,arc:a,thetaStart:l,thetaLength:h},n=Math.floor(n),r=Math.floor(r);let u=[],d=[],p=[],g=[],m=new k,_=new k,y=new k;for(let b=0;b<=n;b++){let M=l+b/n*h;for(let x=0;x<=r;x++){let A=x/r*a;_.x=(t+e*Math.cos(M))*Math.cos(A),_.y=(t+e*Math.cos(M))*Math.sin(A),_.z=e*Math.sin(M),d.push(_.x,_.y,_.z),m.x=t*Math.cos(A),m.y=t*Math.sin(A),y.subVectors(_,m).normalize(),p.push(y.x,y.y,y.z),g.push(x/r),g.push(b/n)}}for(let b=1;b<=n;b++)for(let M=1;M<=r;M++){let x=(r+1)*b+M-1,A=(r+1)*(b-1)+M-1,I=(r+1)*(b-1)+M,P=(r+1)*b+M;u.push(x,A,P),u.push(A,I,P)}this.setIndex(u),this.setAttribute("position",new Pe(d,3)),this.setAttribute("normal",new Pe(p,3)),this.setAttribute("uv",new Pe(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function qs(s){let t={};for(let e in s){t[e]={};for(let n in s[e]){let r=s[e][n];if(gp(r))r.isRenderTargetTexture?(se("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=r.clone();else if(Array.isArray(r))if(gp(r[0])){let a=[];for(let l=0,h=r.length;l<h;l++)a[l]=r[l].clone();t[e][n]=a}else t[e][n]=r.slice();else t[e][n]=r}}return t}function gi(s){let t={};for(let e=0;e<s.length;e++){let n=qs(s[e]);for(let r in n)t[r]=n[r]}return t}function gp(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function V0(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function ud(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Me.workingColorSpace}var qn={clone:qs,merge:gi},H0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,W0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,qe=class extends zn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=H0,this.fragmentShader=W0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=qs(t.uniforms),this.uniformsGroups=V0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let r in this.uniforms){let l=this.uniforms[r].value;l&&l.isTexture?e.uniforms[r]={type:"t",value:l.toJSON(t).uuid}:l&&l.isColor?e.uniforms[r]={type:"c",value:l.getHex()}:l&&l.isVector2?e.uniforms[r]={type:"v2",value:l.toArray()}:l&&l.isVector3?e.uniforms[r]={type:"v3",value:l.toArray()}:l&&l.isVector4?e.uniforms[r]={type:"v4",value:l.toArray()}:l&&l.isMatrix3?e.uniforms[r]={type:"m3",value:l.toArray()}:l&&l.isMatrix4?e.uniforms[r]={type:"m4",value:l.toArray()}:e.uniforms[r]={value:l}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let r=t.uniforms[n];switch(this.uniforms[n]={},r.type){case"t":this.uniforms[n].value=e[r.value]||null;break;case"c":this.uniforms[n].value=new ie().setHex(r.value);break;case"v2":this.uniforms[n].value=new mt().fromArray(r.value);break;case"v3":this.uniforms[n].value=new k().fromArray(r.value);break;case"v4":this.uniforms[n].value=new Fe().fromArray(r.value);break;case"m3":this.uniforms[n].value=new le().fromArray(r.value);break;case"m4":this.uniforms[n].value=new Le().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Gr=class extends qe{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Bs=class extends zn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ie(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ie(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=uh,this.normalScale=new mt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new nn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var pc=class extends zn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=qp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},mc=class extends zn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Tr(s,t){return!s||s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function kl(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}var os=class{constructor(t,e,n,r){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,r=e[n],a=e[n-1];i:{t:{let l;e:{n:if(!(t<r)){for(let h=n+2;;){if(r===void 0){if(t<a)break n;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===h)break;if(a=r,r=e[++n],t<r)break t}l=e.length;break e}if(!(t>=a)){let h=e[1];t<h&&(n=2,a=h);for(let u=n-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===u)break;if(r=a,a=e[--n-1],t>=a)break t}l=n,n=0;break e}break i}for(;n<l;){let h=n+l>>>1;t<e[h]?l=h:n=h+1}if(r=e[n],a=e[n-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,a,r)}return this.interpolate_(n,a,t,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,r=this.valueSize,a=t*r;for(let l=0;l!==r;++l)e[l]=n[a+l];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},gc=class extends os{constructor(t,e,n,r){super(t,e,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Lu,endingEnd:Lu}}intervalChanged_(t,e,n){let r=this.parameterPositions,a=t-2,l=t+1,h=r[a],u=r[l];if(h===void 0)switch(this.getSettings_().endingStart){case Iu:a=t,h=2*e-n;break;case Nu:a=r.length-2,h=e+r[a]-r[a+1];break;default:a=t,h=n}if(u===void 0)switch(this.getSettings_().endingEnd){case Iu:l=t,u=2*n-e;break;case Nu:l=1,u=n+r[1]-r[0];break;default:l=t-1,u=e}let d=(n-e)*.5,p=this.valueSize;this._weightPrev=d/(e-h),this._weightNext=d/(u-n),this._offsetPrev=a*p,this._offsetNext=l*p}interpolate_(t,e,n,r){let a=this.resultBuffer,l=this.sampleValues,h=this.valueSize,u=t*h,d=u-h,p=this._offsetPrev,g=this._offsetNext,m=this._weightPrev,_=this._weightNext,y=(n-e)/(r-e),b=y*y,M=b*y,x=-m*M+2*m*b-m*y,A=(1+m)*M+(-1.5-2*m)*b+(-.5+m)*y+1,I=(-1-_)*M+(1.5+_)*b+.5*y,P=_*M-_*b;for(let O=0;O!==h;++O)a[O]=x*l[p+O]+A*l[d+O]+I*l[u+O]+P*l[g+O];return a}},_c=class extends os{constructor(t,e,n,r){super(t,e,n,r)}interpolate_(t,e,n,r){let a=this.resultBuffer,l=this.sampleValues,h=this.valueSize,u=t*h,d=u-h,p=(n-e)/(r-e),g=1-p;for(let m=0;m!==h;++m)a[m]=l[d+m]*g+l[u+m]*p;return a}},vc=class extends os{constructor(t,e,n,r){super(t,e,n,r)}interpolate_(t){return this.copySampleValue_(t-1)}},xc=class extends os{interpolate_(t,e,n,r){let a=this.resultBuffer,l=this.sampleValues,h=this.valueSize,u=t*h,d=u-h,p=this.inTangents,g=this.outTangents;if(!p||!g){let y=(n-e)/(r-e),b=1-y;for(let M=0;M!==h;++M)a[M]=l[d+M]*b+l[u+M]*y;return a}let m=h*2,_=t-1;for(let y=0;y!==h;++y){let b=l[d+y],M=l[u+y],x=_*m+y*2,A=g[x],I=g[x+1],P=t*m+y*2,O=p[P],R=p[P+1],S=Z0(n,e,A,O,r);a[y]=um(S,b,I,R,M)}return a}};function um(s,t,e,n,r){let a=1-s;return a*a*a*t+3*a*a*s*e+3*a*s*s*n+s*s*s*r}function X0(s,t,e,n,r){let a=1-s;return 3*a*a*(e-t)+6*a*s*(n-e)+3*s*s*(r-n)}function Z0(s,t,e,n,r){let a=(s-t)/(r-t);for(let l=0;l<8;l++){let h=um(a,t,e,n,r)-s;if(Math.abs(h)<1e-10)break;let u=X0(a,t,e,n,r);if(Math.abs(u)<1e-10)break;a=Math.max(0,Math.min(1,a-h/u))}return a}var Di=class{constructor(t,e,n,r){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Tr(e,this.TimeBufferType),this.values=Tr(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Tr(t.times,Array),values:Tr(t.values,Array)};let r=t.getInterpolation();r!==t.DefaultInterpolation&&(n.interpolation=r),kl(t.settings)&&(n.settings={inTangents:Tr(t.settings.inTangents,Array),outTangents:Tr(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new vc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new _c(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new gc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new xc(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Oo:e=this.InterpolantFactoryMethodDiscrete;break;case ec:e=this.InterpolantFactoryMethodLinear;break;case Wl:e=this.InterpolantFactoryMethodSmooth;break;case Ru:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return se("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Oo;case this.InterpolantFactoryMethodLinear:return ec;case this.InterpolantFactoryMethodSmooth:return Wl;case this.InterpolantFactoryMethodBezier:return Ru}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,r=e.length;n!==r;++n)e[n]+=t;kl(this.settings)&&(_p(this.settings.inTangents,t),_p(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,r=e.length;n!==r;++n)e[n]*=t;kl(this.settings)&&(vp(this.settings.inTangents,t),vp(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,r=n.length,a=0,l=r-1;for(;a!==r&&n[a]<t;)++a;for(;l!==-1&&n[l]>e;)--l;if(++l,a!==0||l!==r){a>=l&&(l=Math.max(l,1),a=l-1);let h=this.getValueSize();this.times=n.slice(a,l),this.values=this.values.slice(a*h,l*h)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(ee("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,r=this.values,a=n.length;a===0&&(ee("KeyframeTrack: Track is empty.",this),t=!1);let l=null;for(let h=0;h!==a;h++){let u=n[h];if(typeof u=="number"&&isNaN(u)){ee("KeyframeTrack: Time is not a valid number.",this,h,u),t=!1;break}if(l!==null&&l>u){ee("KeyframeTrack: Out of order keys.",this,h,u,l),t=!1;break}l=u}if(r!==void 0&&D_(r))for(let h=0,u=r.length;h!==u;++h){let d=r[h];if(isNaN(d)){ee("KeyframeTrack: Value is not a valid number.",this,h,d),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===Wl,a=t.length-1,l=1;for(let h=1;h<a;++h){let u=!1,d=t[h],p=t[h+1];if(d!==p&&(h!==1||d!==t[0]))if(r)u=!0;else{let g=h*n,m=g-n,_=g+n;for(let y=0;y!==n;++y){let b=e[g+y];if(b!==e[m+y]||b!==e[_+y]){u=!0;break}}}if(u){if(h!==l){t[l]=t[h];let g=h*n,m=l*n;for(let _=0;_!==n;++_)e[m+_]=e[g+_]}++l}}if(a>0){t[l]=t[a];for(let h=a*n,u=l*n,d=0;d!==n;++d)e[u+d]=e[h+d];++l}return l!==t.length?(this.times=t.slice(0,l),this.values=e.slice(0,l*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,r=new n(this.name,t,e);return r.createInterpolant=this.createInterpolant,kl(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};function _p(s,t){for(let e=0,n=s.length;e!==n;e+=2)s[e]+=t}function vp(s,t){for(let e=0,n=s.length;e!==n;e+=2)s[e]*=t}Di.prototype.ValueTypeName="";Di.prototype.TimeBufferType=Float32Array;Di.prototype.ValueBufferType=Float32Array;Di.prototype.DefaultInterpolation=ec;var as=class extends Di{constructor(t,e,n){super(t,e,n)}};as.prototype.ValueTypeName="bool";as.prototype.ValueBufferType=Array;as.prototype.DefaultInterpolation=Oo;as.prototype.InterpolantFactoryMethodLinear=void 0;as.prototype.InterpolantFactoryMethodSmooth=void 0;var yc=class extends Di{constructor(t,e,n,r){super(t,e,n,r)}};yc.prototype.ValueTypeName="color";var Mc=class extends Di{constructor(t,e,n,r){super(t,e,n,r)}};Mc.prototype.ValueTypeName="number";var Sc=class extends os{constructor(t,e,n,r){super(t,e,n,r)}interpolate_(t,e,n,r){let a=this.resultBuffer,l=this.sampleValues,h=this.valueSize,u=(n-e)/(r-e),d=t*h;for(let p=d+h;d!==p;d+=4)Xi.slerpFlat(a,0,l,d-h,l,d,u);return a}},ha=class extends Di{constructor(t,e,n,r){super(t,e,n,r)}InterpolantFactoryMethodLinear(t){return new Sc(this.times,this.values,this.getValueSize(),t)}};ha.prototype.ValueTypeName="quaternion";ha.prototype.InterpolantFactoryMethodSmooth=void 0;var ls=class extends Di{constructor(t,e,n){super(t,e,n)}};ls.prototype.ValueTypeName="string";ls.prototype.ValueBufferType=Array;ls.prototype.DefaultInterpolation=Oo;ls.prototype.InterpolantFactoryMethodLinear=void 0;ls.prototype.InterpolantFactoryMethodSmooth=void 0;var bc=class extends Di{constructor(t,e,n,r){super(t,e,n,r)}};bc.prototype.ValueTypeName="vector";var wc=class{constructor(t,e,n){let r=this,a=!1,l=0,h=0,u,d=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(p){h++,a===!1&&r.onStart!==void 0&&r.onStart(p,l,h),a=!0},this.itemEnd=function(p){l++,r.onProgress!==void 0&&r.onProgress(p,l,h),l===h&&(a=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(p){r.onError!==void 0&&r.onError(p)},this.resolveURL=function(p){return p=p.normalize("NFC"),u?u(p):p},this.setURLModifier=function(p){return u=p,this},this.addHandler=function(p,g){return d.push(p,g),this},this.removeHandler=function(p){let g=d.indexOf(p);return g!==-1&&d.splice(g,2),this},this.getHandler=function(p){for(let g=0,m=d.length;g<m;g+=2){let _=d[g],y=d[g+1];if(_.global&&(_.lastIndex=0),_.test(p))return y}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},dm=new wc,Tc=class{constructor(t){this.manager=t!==void 0?t:dm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(r,a){n.load(t,r,e,a)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Tc.DEFAULT_MATERIAL_NAME="__DEFAULT";var Vr=class extends Mi{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ie(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},ua=class extends Vr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Mi.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ie(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Pu=new Le,xp=new k,yp=new k,da=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new mt(512,512),this.mapType=Ei,this.map=null,this.mapPass=null,this.matrix=new Le,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ss,this._frameExtents=new mt(1,1),this._viewportCount=1,this._viewports=[new Fe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;xp.setFromMatrixPosition(t.matrixWorld),e.position.copy(xp),yp.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(yp),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,r){Pu.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Pu,t.coordinateSystem,t.reversedDepth);let a=this._frameExtents,l=r?r.z/a.x:1,h=r?r.w/a.y:1,u=r?r.x/a.x:0,d=r?r.y/a.y:0;t.coordinateSystem===Rr||t.reversedDepth?e.set(.5*l,0,0,.5*l+u,0,.5*h,0,.5*h+d,0,0,1,0,0,0,0,1):e.set(.5*l,0,0,.5*l+u,0,.5*h,0,.5*h+d,0,0,.5,.5,0,0,0,1),e.multiply(Pu)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Gl=new k,Vl=new Xi,fn=new k,fa=class extends Mi{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Le,this.projectionMatrix=new Le,this.projectionMatrixInverse=new Le,this.coordinateSystem=Hi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Gl,Vl,fn),fn.x===1&&fn.y===1&&fn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Gl,Vl,fn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let r=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Gl,Vl,fn),fn.x===1&&fn.y===1&&fn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Gl,Vl,fn.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},is=new k,Mp=new mt,Sp=new mt,mi=class extends fa{constructor(t=50,e=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ir*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Lo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ir*2*Math.atan(Math.tan(Lo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){is.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(is.x,is.y).multiplyScalar(-t/is.z),is.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(is.x,is.y).multiplyScalar(-t/is.z)}getViewSize(t,e){return this.getViewBounds(t,Mp,Sp),e.subVectors(Sp,Mp)}setViewOffset(t,e,n,r,a,l){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=r,this.view.width=a,this.view.height=l,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Lo*.5*this.fov)/this.zoom,n=2*e,r=this.aspect*n,a=-.5*r,l=this.view;if(this.view!==null&&this.view.enabled){let u=l.fullWidth,d=l.fullHeight;a+=l.offsetX*r/u,e-=l.offsetY*n/d,r*=l.width/u,n*=l.height/d}let h=this.filmOffset;h!==0&&(a+=t*h/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+r,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Bu=class extends da{constructor(){super(new mi(90,1,.5,500)),this.isPointLightShadow=!0}},pa=class extends Vr{constructor(t,e,n=0,r=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=r,this.shadow=new Bu}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},zs=class extends fa{constructor(t=-1,e=1,n=1,r=-1,a=.1,l=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=r,this.near=a,this.far=l,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,r,a,l){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=r,this.view.width=a,this.view.height=l,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,a=n-t,l=n+t,h=r+e,u=r-e;if(this.view!==null&&this.view.enabled){let d=(this.right-this.left)/this.view.fullWidth/this.zoom,p=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=d*this.view.offsetX,l=a+d*this.view.width,h-=p*this.view.offsetY,u=h-p*this.view.height}this.projectionMatrix.makeOrthographic(a,l,h,u,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},zu=class extends da{constructor(){super(new zs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Hr=class extends Vr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Mi.DEFAULT_UP),this.updateMatrix(),this.target=new Mi,this.shadow=new zu}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Er=-90,Ar=1,Wr=class extends Mi{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new mi(Er,Ar,t,e);r.layers=this.layers,this.add(r);let a=new mi(Er,Ar,t,e);a.layers=this.layers,this.add(a);let l=new mi(Er,Ar,t,e);l.layers=this.layers,this.add(l);let h=new mi(Er,Ar,t,e);h.layers=this.layers,this.add(h);let u=new mi(Er,Ar,t,e);u.layers=this.layers,this.add(u);let d=new mi(Er,Ar,t,e);d.layers=this.layers,this.add(d)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,r,a,l,h,u]=e;for(let d of e)this.remove(d);if(t===Hi)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),l.up.set(0,0,1),l.lookAt(0,-1,0),h.up.set(0,1,0),h.lookAt(0,0,1),u.up.set(0,1,0),u.lookAt(0,0,-1);else if(t===Rr)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),l.up.set(0,0,-1),l.lookAt(0,-1,0),h.up.set(0,-1,0),h.lookAt(0,0,1),u.up.set(0,-1,0),u.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let d of e)this.add(d),d.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[a,l,h,u,d,p]=this.children,g=t.getRenderTarget(),m=t.getActiveCubeFace(),_=t.getActiveMipmapLevel(),y=t.xr.enabled;t.xr.enabled=!1;let b=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let M=!1;t.isWebGLRenderer===!0?M=t.state.buffers.depth.getReversed():M=t.reversedDepthBuffer,t.setRenderTarget(n,0,r),M&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,1,r),M&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,2,r),M&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(n,3,r),M&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(n,4,r),M&&t.autoClear===!1&&t.clearDepth(),t.render(e,d),n.texture.mipmapsAutoUpdate=b,t.setRenderTarget(n,5,r),M&&t.autoClear===!1&&t.clearDepth(),t.render(e,p),t.setRenderTarget(g,m,_),t.xr.enabled=y,n.texture.needsPMREMUpdate=!0}},Ec=class extends mi{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},ks=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=q0.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function q0(){this._document.hidden===!1&&this.reset()}var dd="\\[\\]\\.:\\/",Y0=new RegExp("["+dd+"]","g"),fd="[^"+dd+"]",J0="[^"+dd.replace("\\.","")+"]",K0=/((?:WC+[\/:])*)/.source.replace("WC",fd),$0=/(WCOD+)?/.source.replace("WCOD",J0),Q0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",fd),j0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",fd),tv=new RegExp("^"+K0+$0+Q0+j0+"$"),ev=["material","materials","bones","map"],Hl=["__proto__","constructor","prototype"],ku=class{constructor(t,e,n){let r=n||ke.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,r)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,a=n.length;r!==a;++r)n[r].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ke=class s{constructor(t,e,n){this.path=e,this.parsedPath=n||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,n):new s(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Y0,"")}static parseTrackName(t){let e=tv.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let a=n.nodeName.substring(r+1);ev.indexOf(a)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=a)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(a){for(let l=0;l<a.length;l++){let h=a[l];if(h.name===e||h.uuid===e)return h;let u=n(h.children);if(u)return u}return null},r=n(t.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let r=0,a=n.length;r!==a;++r)t[e++]=n[r]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let r=0,a=n.length;r!==a;++r)n[r]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let r=0,a=n.length;r!==a;++r)n[r]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let r=0,a=n.length;r!==a;++r)n[r]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,r=e.propertyName,a=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){se("PropertyBinding: No target node found for track: "+this.path+".");return}if(Hl.includes(n)||Hl.includes(e.objectIndex)||Hl.includes(r)||Hl.includes(a)){ee("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let d=e.objectIndex;switch(n){case"materials":if(!t.material){ee("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){ee("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){ee("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let p=0;p<t.length;p++)if(t[p].name===d){d=p;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){ee("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){ee("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){ee("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(d!==void 0){if(t[d]===void 0){ee("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[d]}}let l=t[r];if(l===void 0){let d=e.nodeName;ee("PropertyBinding: Trying to update property for track: "+d+"."+r+" but it wasn't found.",t);return}let h=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?h=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(h=this.Versioning.MatrixWorldNeedsUpdate);let u=this.BindingType.Direct;if(a!==void 0){if(r==="morphTargetInfluences"){if(!t.geometry){ee("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){ee("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}if(l[a]===void 0){ee("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}u=this.BindingType.ArrayElement,this.resolvedProperty=l,this.propertyIndex=a}else l.fromArray!==void 0&&l.toArray!==void 0?(u=this.BindingType.HasFromToArray,this.resolvedProperty=l):Array.isArray(l)?(u=this.BindingType.EntireArray,this.resolvedProperty=l):this.propertyName=r;this.getValue=this.GetterByBindingType[u],this.setValue=this.SetterByBindingTypeAndVersioning[u][h]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ke.Composite=ku;ke.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ke.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ke.prototype.GetterByBindingType=[ke.prototype._getValue_direct,ke.prototype._getValue_array,ke.prototype._getValue_arrayElement,ke.prototype._getValue_toArray];ke.prototype.SetterByBindingTypeAndVersioning=[[ke.prototype._setValue_direct,ke.prototype._setValue_direct_setNeedsUpdate,ke.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ke.prototype._setValue_array,ke.prototype._setValue_array_setNeedsUpdate,ke.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ke.prototype._setValue_arrayElement,ke.prototype._setValue_arrayElement_setNeedsUpdate,ke.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ke.prototype._setValue_fromArray,ke.prototype._setValue_fromArray_setNeedsUpdate,ke.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var wS=new Float32Array(1);var Gu=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,r){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,r){let a=this.elements;return a[0]=t,a[2]=e,a[1]=n,a[3]=r,this}};function pd(s,t,e,n){let r=iv(n);switch(e){case td:return s*t;case Lc:return s*t/r.components*r.byteLength;case Ic:return s*t/r.components*r.byteLength;case us:return s*t*2/r.components*r.byteLength;case Nc:return s*t*2/r.components*r.byteLength;case ed:return s*t*3/r.components*r.byteLength;case on:return s*t*4/r.components*r.byteLength;case Dc:return s*t*4/r.components*r.byteLength;case ba:case wa:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Ta:case Ea:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Uc:case Bc:return Math.max(s,16)*Math.max(t,8)/4;case Oc:case Fc:return Math.max(s,8)*Math.max(t,8)/2;case zc:case kc:case Vc:case Hc:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Gc:case Aa:case Wc:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Xc:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Zc:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case qc:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case Yc:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case Jc:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case Kc:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case $c:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case Qc:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case jc:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case th:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case eh:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case ih:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case nh:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case sh:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case rh:case oh:case ah:return Math.ceil(s/4)*Math.ceil(t/4)*16;case lh:case ch:return Math.ceil(s/4)*Math.ceil(t/4)*8;case Ca:case hh:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function iv(s){switch(s){case Ei:case Ku:return{byteLength:1,components:1};case qr:case $u:case ii:return{byteLength:2,components:1};case Pc:case Rc:return{byteLength:2,components:4};case rn:case Cc:case Ui:return{byteLength:4,components:1};case Qu:case ju:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?se("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Dm(){let s=null,t=!1,e=null,n=null;function r(a,l){n=s.requestAnimationFrame(r),e(a,l)}return{start:function(){t!==!0&&e!==null&&s!==null&&(n=s.requestAnimationFrame(r),t=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(a){e=a},setContext:function(a){s=a}}}function sv(s){let t=new WeakMap;function e(u,d){let p=u.array,g=u.usage,m=p.byteLength,_=s.createBuffer();s.bindBuffer(d,_),s.bufferData(d,p,g),u.onUploadCallback();let y;if(p instanceof Float32Array)y=s.FLOAT;else if(typeof Float16Array<"u"&&p instanceof Float16Array)y=s.HALF_FLOAT;else if(p instanceof Uint16Array)y=s.UNSIGNED_SHORT;else if(p instanceof Int16Array)y=s.SHORT;else if(p instanceof Uint32Array)y=s.UNSIGNED_INT;else if(p instanceof Int32Array)y=s.INT;else if(p instanceof Int8Array)y=s.BYTE;else if(p instanceof Uint8Array)y=s.UNSIGNED_BYTE;else if(p instanceof Uint8ClampedArray)y=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+p);return{buffer:_,type:y,bytesPerElement:p.BYTES_PER_ELEMENT,version:u.version,size:m}}function n(u,d,p){let g=d.array,m=d.updateRanges;if(s.bindBuffer(p,u),m.length===0)s.bufferSubData(p,0,g);else{m.sort(r);let _=0;for(let y=1;y<m.length;y++){let b=m[_],M=m[y];M.start<=b.start+b.count+1?b.count=Math.max(b.count,M.start+M.count-b.start):(++_,m[_]=M)}m.length=_+1;for(let y=0,b=m.length;y<b;y++){let M=m[y];s.bufferSubData(p,M.start*g.BYTES_PER_ELEMENT,g,M.start,M.count)}d.clearUpdateRanges()}d.onUploadCallback()}function r(u,d){return u.start-d.start}function a(u){return u.isInterleavedBufferAttribute&&(u=u.data),t.get(u)}function l(u){u.isInterleavedBufferAttribute&&(u=u.data);let d=t.get(u);d&&(s.deleteBuffer(d.buffer),t.delete(u))}function h(u,d){if(u.isInterleavedBufferAttribute&&(u=u.data),u.isGLBufferAttribute){let g=t.get(u);(!g||g.version<u.version)&&t.set(u,{buffer:u.buffer,type:u.type,bytesPerElement:u.elementSize,version:u.version});return}let p=t.get(u);if(p===void 0)t.set(u,e(u,d));else if(p.version<u.version){if(p.size!==u.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(p.buffer,u,d),p.version=u.version}}return{get:a,remove:l,update:h}}var rv=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ov=`#ifdef USE_ALPHAHASH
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
#endif`,av=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,lv=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,cv=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,hv=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,uv=`#ifdef USE_AOMAP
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
#endif`,dv=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,fv=`#ifdef USE_BATCHING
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
#endif`,pv=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,mv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,gv=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,_v=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,vv=`#ifdef USE_IRIDESCENCE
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
#endif`,xv=`#ifdef USE_BUMPMAP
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
#endif`,yv=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Mv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Sv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,bv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,wv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Tv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Ev=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Av=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Cv=`#define PI 3.141592653589793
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
} // validated`,Pv=`vec3 transformedNormal = objectNormal;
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
#endif`,Rv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Lv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Iv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Nv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Dv="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ov=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Uv=`#ifdef USE_ENVMAP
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
#endif`,Fv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Bv=`#ifdef USE_ENVMAP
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
#endif`,zv=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,kv=`#ifdef USE_ENVMAP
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
#endif`,Gv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Vv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Hv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Wv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Xv=`#ifdef USE_GRADIENTMAP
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
}`,Zv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,qv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Yv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Jv=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Kv=`#ifdef USE_ANISOTROPY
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
#endif`,$v=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Qv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,jv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,tx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ex=`PhysicalMaterial material;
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
#endif`,ix=`uniform sampler2D dfgLUT;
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
}`,nx=`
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
#endif`,sx=`#if defined( RE_IndirectDiffuse )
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
#endif`,rx=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ox=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,ax=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,lx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,cx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,hx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ux=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,dx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,fx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,px=`#if defined( USE_POINTS_UV )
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
#endif`,mx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,gx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,_x=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,vx=`#if defined( USE_MORPHCOLORS )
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
#endif`,xx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,yx=`#ifdef USE_MORPHTARGETS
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
#endif`,Mx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Sx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,bx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,wx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Tx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ex=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Ax=`#ifdef USE_NORMALMAP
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
#endif`,Cx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Px=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Rx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Lx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ix=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Nx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Dx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ox=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ux=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Fx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Bx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,zx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,kx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Gx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Vx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Hx=`float getShadowMask() {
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
}`,Wx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Xx=`#ifdef USE_SKINNING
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
#endif`,Zx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,qx=`#ifdef USE_SKINNING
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
#endif`,Yx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Jx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Kx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,$x=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Qx=`#ifdef USE_TRANSMISSION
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
#endif`,jx=`#ifdef USE_TRANSMISSION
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
#endif`,ty=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ey=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,iy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ny=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,sy=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ry=`uniform sampler2D t2D;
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
}`,oy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ay=`uniform float backgroundBlurriness;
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
}`,ly=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cy=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,hy=`#include <common>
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
}`,uy=`#if DEPTH_PACKING == 3200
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
}`,dy=`#define DISTANCE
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
}`,fy=`#define DISTANCE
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
}`,py=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,my=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,gy=`uniform float scale;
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
}`,_y=`uniform vec3 diffuse;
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
}`,vy=`#include <common>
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
}`,xy=`uniform vec3 diffuse;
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
}`,yy=`#define LAMBERT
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
}`,My=`#define LAMBERT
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
}`,Sy=`#define MATCAP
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
}`,by=`#define MATCAP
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
}`,wy=`#define NORMAL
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
}`,Ty=`#define NORMAL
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
}`,Ey=`#define PHONG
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
}`,Ay=`#define PHONG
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
}`,Cy=`#define STANDARD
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
}`,Py=`#define STANDARD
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
}`,Ry=`#define TOON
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
}`,Ly=`#define TOON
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
}`,Iy=`uniform float size;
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
}`,Ny=`uniform vec3 diffuse;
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
}`,Dy=`#include <common>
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
}`,Oy=`uniform vec3 color;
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
}`,Uy=`uniform float rotation;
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
}`,Fy=`uniform vec3 diffuse;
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
}`,_e={alphahash_fragment:rv,alphahash_pars_fragment:ov,alphamap_fragment:av,alphamap_pars_fragment:lv,alphatest_fragment:cv,alphatest_pars_fragment:hv,aomap_fragment:uv,aomap_pars_fragment:dv,batching_pars_vertex:fv,batching_vertex:pv,begin_vertex:mv,beginnormal_vertex:gv,bsdfs:_v,iridescence_fragment:vv,bumpmap_pars_fragment:xv,clipping_planes_fragment:yv,clipping_planes_pars_fragment:Mv,clipping_planes_pars_vertex:Sv,clipping_planes_vertex:bv,color_fragment:wv,color_pars_fragment:Tv,color_pars_vertex:Ev,color_vertex:Av,common:Cv,defaultnormal_vertex:Pv,displacementmap_pars_vertex:Rv,displacementmap_vertex:Lv,emissivemap_fragment:Iv,emissivemap_pars_fragment:Nv,colorspace_fragment:Dv,colorspace_pars_fragment:Ov,envmap_fragment:Uv,envmap_common_pars_fragment:Fv,envmap_pars_fragment:Bv,envmap_pars_vertex:zv,envmap_physical_pars_fragment:Kv,envmap_vertex:kv,fog_vertex:Gv,fog_pars_vertex:Vv,fog_fragment:Hv,fog_pars_fragment:Wv,gradientmap_pars_fragment:Xv,lightmap_pars_fragment:Zv,lights_lambert_fragment:qv,lights_lambert_pars_fragment:Yv,lights_pars_begin:Jv,lights_toon_fragment:$v,lights_toon_pars_fragment:Qv,lights_phong_fragment:jv,lights_phong_pars_fragment:tx,lights_physical_fragment:ex,lights_physical_pars_fragment:ix,lights_fragment_begin:nx,lights_fragment_maps:sx,lights_fragment_end:rx,lightprobes_pars_fragment:ox,logdepthbuf_fragment:ax,logdepthbuf_pars_fragment:lx,logdepthbuf_pars_vertex:cx,logdepthbuf_vertex:hx,map_fragment:ux,map_pars_fragment:dx,map_particle_fragment:fx,map_particle_pars_fragment:px,metalnessmap_fragment:mx,metalnessmap_pars_fragment:gx,morphinstance_vertex:_x,morphcolor_vertex:vx,morphnormal_vertex:xx,morphtarget_pars_vertex:yx,morphtarget_vertex:Mx,normal_fragment_begin:Sx,normal_fragment_maps:bx,normal_pars_fragment:wx,normal_pars_vertex:Tx,normal_vertex:Ex,normalmap_pars_fragment:Ax,clearcoat_normal_fragment_begin:Cx,clearcoat_normal_fragment_maps:Px,clearcoat_pars_fragment:Rx,iridescence_pars_fragment:Lx,opaque_fragment:Ix,packing:Nx,premultiplied_alpha_fragment:Dx,project_vertex:Ox,dithering_fragment:Ux,dithering_pars_fragment:Fx,roughnessmap_fragment:Bx,roughnessmap_pars_fragment:zx,shadowmap_pars_fragment:kx,shadowmap_pars_vertex:Gx,shadowmap_vertex:Vx,shadowmask_pars_fragment:Hx,skinbase_vertex:Wx,skinning_pars_vertex:Xx,skinning_vertex:Zx,skinnormal_vertex:qx,specularmap_fragment:Yx,specularmap_pars_fragment:Jx,tonemapping_fragment:Kx,tonemapping_pars_fragment:$x,transmission_fragment:Qx,transmission_pars_fragment:jx,uv_pars_fragment:ty,uv_pars_vertex:ey,uv_vertex:iy,worldpos_vertex:ny,background_vert:sy,background_frag:ry,backgroundCube_vert:oy,backgroundCube_frag:ay,cube_vert:ly,cube_frag:cy,depth_vert:hy,depth_frag:uy,distance_vert:dy,distance_frag:fy,equirect_vert:py,equirect_frag:my,linedashed_vert:gy,linedashed_frag:_y,meshbasic_vert:vy,meshbasic_frag:xy,meshlambert_vert:yy,meshlambert_frag:My,meshmatcap_vert:Sy,meshmatcap_frag:by,meshnormal_vert:wy,meshnormal_frag:Ty,meshphong_vert:Ey,meshphong_frag:Ay,meshphysical_vert:Cy,meshphysical_frag:Py,meshtoon_vert:Ry,meshtoon_frag:Ly,points_vert:Iy,points_frag:Ny,shadow_vert:Dy,shadow_frag:Oy,sprite_vert:Uy,sprite_frag:Fy},Na=class extends Ke{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},r=[n,n,n,n,n,n];this.texture=new Jo(r),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new xn(5,5,5),a=new qe({name:"CubemapFromEquirect",uniforms:qs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:ui,blending:Hn});a.uniforms.tEquirect.value=e;let l=new $e(r,a),h=e.minFilter;return e.minFilter===Xs&&(e.minFilter=xi),new Wr(1,10,this).update(t,l),e.minFilter=h,l.geometry.dispose(),l.material.dispose(),this}clear(t,e=!0,n=!0,r=!0){let a=t.getRenderTarget();for(let l=0;l<6;l++)t.setRenderTarget(this,l),t.clear(e,n,r);t.setRenderTarget(a)}},mh=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Wr(1,10,null),this._boxMesh=new $e(new xn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Wn||t.mapping===hs?(this._cubemapMaterial===null&&(this._cubemapMaterial=pm(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=fm(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let r=this._boxMesh,a=this._cubeCamera;r.material=n,a.renderTarget=t,a.activeMipmapLevel=e;let l=t.width>>e;t.viewport.set(0,0,l,l),a.update(this._renderer,r),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=pm(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=fm(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function gh(s,t,e){return new Na(s,{minFilter:Xs,generateMipmaps:t,type:ii,colorSpace:Uo,depthBuffer:e})}function Jr(s,t,e){return new qe({name:s,uniforms:t,vertexShader:_e.cube_vert,fragmentShader:e,side:ui,blending:Hn,depthTest:!1,depthWrite:!1})}function fm(s){return Jr(s+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function pm(s){return Jr(s+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var By=256,mm=256,zy=512,_d=class{constructor(t){this._cubeMapGenerator=new mh(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let r=e*9-1,a=(r<0?Math.max(r+1,0):Math.pow(2,r))/64,l=Math.min(Math.max(Pa(6/a),16),By),h=Math.min(2*l,mm),u=2/h,d=2/l,p=Math.max(Math.sqrt(Math.max(a*a-d*d/3-u*u/6,0)),.25*d);n!==null&&n.width!==l&&(n.dispose(),n=null),n===null&&(n=gh(l,!1,!1),n.texture.minFilter=xi);let g=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=ky());let m=this._blurMaterial.uniforms;return m.envMap.value=g.texture,m.falloff.value=-.5/(p*p),m.level.value=Math.log2(g.width/h),m.sourceSize.value=h,m.radius.value=l>16?Math.ceil(4*p/u):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,r=t.mapping===Wn||t.mapping===hs?e[0].width||e[0].image.width:e.width/8,a=Math.min(Math.max(Pa(r),mm),zy);return this._sourceTarget!==null&&this._sourceTarget.width!==a&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=gh(a,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function ky(){return Jr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Ft={common:{diffuse:{value:new ie(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new le},alphaMap:{value:null},alphaMapTransform:{value:new le},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new le}},envmap:{envMap:{value:null},envMapRotation:{value:new le},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new le}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new le}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new le},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new le},normalScale:{value:new mt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new le},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new le}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new le}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new le}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ie(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new ie(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new le},alphaTest:{value:0},uvTransform:{value:new le}},sprite:{diffuse:{value:new ie(16777215)},opacity:{value:1},center:{value:new mt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new le},alphaMap:{value:null},alphaMapTransform:{value:new le},alphaTest:{value:0}}},bn={basic:{uniforms:gi([Ft.common,Ft.specularmap,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.fog]),vertexShader:_e.meshbasic_vert,fragmentShader:_e.meshbasic_frag},lambert:{uniforms:gi([Ft.common,Ft.specularmap,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.fog,Ft.lights,{emissive:{value:new ie(0)},envMapIntensity:{value:1}}]),vertexShader:_e.meshlambert_vert,fragmentShader:_e.meshlambert_frag},phong:{uniforms:gi([Ft.common,Ft.specularmap,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.fog,Ft.lights,{emissive:{value:new ie(0)},specular:{value:new ie(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:_e.meshphong_vert,fragmentShader:_e.meshphong_frag},standard:{uniforms:gi([Ft.common,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.roughnessmap,Ft.metalnessmap,Ft.fog,Ft.lights,{emissive:{value:new ie(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:_e.meshphysical_vert,fragmentShader:_e.meshphysical_frag},toon:{uniforms:gi([Ft.common,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.gradientmap,Ft.fog,Ft.lights,{emissive:{value:new ie(0)}}]),vertexShader:_e.meshtoon_vert,fragmentShader:_e.meshtoon_frag},matcap:{uniforms:gi([Ft.common,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.fog,{matcap:{value:null}}]),vertexShader:_e.meshmatcap_vert,fragmentShader:_e.meshmatcap_frag},points:{uniforms:gi([Ft.points,Ft.fog]),vertexShader:_e.points_vert,fragmentShader:_e.points_frag},dashed:{uniforms:gi([Ft.common,Ft.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:_e.linedashed_vert,fragmentShader:_e.linedashed_frag},depth:{uniforms:gi([Ft.common,Ft.displacementmap]),vertexShader:_e.depth_vert,fragmentShader:_e.depth_frag},normal:{uniforms:gi([Ft.common,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,{opacity:{value:1}}]),vertexShader:_e.meshnormal_vert,fragmentShader:_e.meshnormal_frag},sprite:{uniforms:gi([Ft.sprite,Ft.fog]),vertexShader:_e.sprite_vert,fragmentShader:_e.sprite_frag},background:{uniforms:{uvTransform:{value:new le},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:_e.background_vert,fragmentShader:_e.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new le}},vertexShader:_e.backgroundCube_vert,fragmentShader:_e.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:_e.cube_vert,fragmentShader:_e.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:_e.equirect_vert,fragmentShader:_e.equirect_frag},distance:{uniforms:gi([Ft.common,Ft.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:_e.distance_vert,fragmentShader:_e.distance_frag},shadow:{uniforms:gi([Ft.lights,Ft.fog,{color:{value:new ie(0)},opacity:{value:1}}]),vertexShader:_e.shadow_vert,fragmentShader:_e.shadow_frag}};bn.physical={uniforms:gi([bn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new le},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new le},clearcoatNormalScale:{value:new mt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new le},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new le},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new le},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new le},sheen:{value:0},sheenColor:{value:new ie(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new le},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new le},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new le},transmissionSamplerSize:{value:new mt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new le},attenuationDistance:{value:0},attenuationColor:{value:new ie(0)},specularColor:{value:new ie(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new le},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new le},anisotropyVector:{value:new mt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new le}}]),vertexShader:_e.meshphysical_vert,fragmentShader:_e.meshphysical_frag};var fh={r:0,b:0,g:0},Gy=new Le,Om=new le;Om.set(-1,0,0,0,1,0,0,0,1);function Vy(s,t,e,n,r,a){let l=new ie(0),h=r===!0?0:1,u,d,p=null,g=0,m=null,_=new WeakMap,y=null;function b(O){let R=O.isScene===!0?O.background:null;if(R&&R.isTexture){let S=R.mapping;(S===Wn||S===hs||S===Ma||S===Sa)&&O.backgroundBlurriness>0&&R.isPMREMTexture===!1?R=M(O):R=t.get(R)}return R}function M(O){let R=O.background,S=_.get(O);S===void 0&&(S={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){S.texture.removeEventListener("dispose",S.onTextureDispose),S.texture=null,S.renderTarget.dispose(),S.renderTarget=null}},_.set(O,S));let C=O.backgroundBlurriness;if(S.texture!==R||S.version!==R.pmremVersion||S.blurriness!==C){let B=R.image;if(!(B&&(R.isCubeTexture===!0?B.length===6&&B.includes(void 0)===!1:B.height>0)))return null;y===null&&(y=new _d(s)),S.renderTarget=y.fromTexture(R,C,S.renderTarget),S.texture!==R&&(S.texture!==null&&S.texture.removeEventListener("dispose",S.onTextureDispose),R.addEventListener("dispose",S.onTextureDispose),S.texture=R),S.version=R.pmremVersion,S.blurriness=C}return S.renderTarget.texture}function x(O){let R=!1,S=b(O);S===null?I(l,h):S&&S.isColor&&(I(S,1),R=!0);let C=s.xr.getEnvironmentBlendMode();C==="additive"?e.buffers.color.setClear(0,0,0,1,a):C==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,a),(s.autoClear||R)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function A(O,R){let S=b(R);S&&S.isCubeTexture?(d===void 0&&(d=new $e(new xn(1,1,1),new qe({name:"BackgroundCubeMaterial",uniforms:qs(bn.backgroundCube.uniforms),vertexShader:bn.backgroundCube.vertexShader,fragmentShader:bn.backgroundCube.fragmentShader,side:ui,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),d.geometry.deleteAttribute("normal"),d.geometry.deleteAttribute("uv"),d.onBeforeRender=function(C,B,D){this.matrixWorld.copyPosition(D.matrixWorld)},Object.defineProperty(d.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(d)),d.material.uniforms.envMap.value=S,d.material.uniforms.backgroundBlurriness.value=R.backgroundBlurriness,d.material.uniforms.backgroundIntensity.value=R.backgroundIntensity,d.material.uniforms.backgroundRotation.value.setFromMatrix4(Gy.makeRotationFromEuler(R.backgroundRotation)).transpose(),S.isRenderTargetTexture===!1&&d.material.uniforms.backgroundRotation.value.premultiply(Om),d.material.toneMapped=Me.getTransfer(S.colorSpace)!==Ce,(p!==S||g!==S.version||m!==s.toneMapping)&&(d.material.needsUpdate=!0,p=S,g=S.version,m=s.toneMapping),d.layers.enableAll(),O.unshift(d,d.geometry,d.material,0,0,null)):S&&S.isTexture&&(u===void 0&&(u=new $e(new rs(2,2),new qe({name:"BackgroundMaterial",uniforms:qs(bn.background.uniforms),vertexShader:bn.background.vertexShader,fragmentShader:bn.background.fragmentShader,side:cs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),Object.defineProperty(u.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(u)),u.material.uniforms.t2D.value=S,u.material.uniforms.backgroundIntensity.value=R.backgroundIntensity,u.material.toneMapped=Me.getTransfer(S.colorSpace)!==Ce,S.matrixAutoUpdate===!0&&S.updateMatrix(),u.material.uniforms.uvTransform.value.copy(S.matrix),(p!==S||g!==S.version||m!==s.toneMapping)&&(u.material.needsUpdate=!0,p=S,g=S.version,m=s.toneMapping),u.layers.enableAll(),O.unshift(u,u.geometry,u.material,0,0,null))}function I(O,R){O.getRGB(fh,ud(s)),e.buffers.color.setClear(fh.r,fh.g,fh.b,R,a)}function P(){d!==void 0&&(d.geometry.dispose(),d.material.dispose(),d=void 0),u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),_=new WeakMap,y!==null&&(y.dispose(),y=null)}return{getClearColor:function(){return l},setClearColor:function(O,R=1){l.set(O),h=R,I(l,h)},getClearAlpha:function(){return h},setClearAlpha:function(O){h=O,I(l,h)},render:x,addToRenderList:A,dispose:P}}function Hy(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},r=m(null),a=r,l=!1;function h(H,Z,V,q,et){let Y=!1,it=g(H,q,V,Z);a!==it&&(a=it,d(a.object)),Y=_(H,q,V,et),Y&&y(H,q,V,et),et!==null&&t.update(et,s.ELEMENT_ARRAY_BUFFER),(Y||l)&&(l=!1,P(H,Z,V,q),et!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(et).buffer))}function u(){return s.createVertexArray()}function d(H){return s.bindVertexArray(H)}function p(H){return s.deleteVertexArray(H)}function g(H,Z,V,q){let et=q.wireframe===!0,Y=n[Z.id];Y===void 0&&(Y={},n[Z.id]=Y);let it=H.isInstancedMesh===!0?H.id:0,tt=Y[it];tt===void 0&&(tt={},Y[it]=tt);let j=tt[V.id];j===void 0&&(j={},tt[V.id]=j);let ct=j[et];return ct===void 0&&(ct=m(u()),j[et]=ct),ct}function m(H){let Z=[],V=[],q=[];for(let et=0;et<e;et++)Z[et]=0,V[et]=0,q[et]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:Z,enabledAttributes:V,attributeDivisors:q,object:H,attributes:{},index:null}}function _(H,Z,V,q){let et=a.attributes,Y=Z.attributes,it=0,tt=V.getAttributes();for(let j in tt)if(tt[j].location>=0){let xt=et[j],St=Y[j];if(St===void 0&&(j==="instanceMatrix"&&H.instanceMatrix&&(St=H.instanceMatrix),j==="instanceColor"&&H.instanceColor&&(St=H.instanceColor)),xt===void 0||xt.attribute!==St||St&&xt.data!==St.data)return!0;it++}return a.attributesNum!==it||a.index!==q}function y(H,Z,V,q){let et={},Y=Z.attributes,it=0,tt=V.getAttributes();for(let j in tt)if(tt[j].location>=0){let xt=Y[j];xt===void 0&&(j==="instanceMatrix"&&H.instanceMatrix&&(xt=H.instanceMatrix),j==="instanceColor"&&H.instanceColor&&(xt=H.instanceColor));let St={};St.attribute=xt,xt&&xt.data&&(St.data=xt.data),et[j]=St,it++}a.attributes=et,a.attributesNum=it,a.index=q}function b(){let H=a.newAttributes;for(let Z=0,V=H.length;Z<V;Z++)H[Z]=0}function M(H){x(H,0)}function x(H,Z){let V=a.newAttributes,q=a.enabledAttributes,et=a.attributeDivisors;V[H]=1,q[H]===0&&(s.enableVertexAttribArray(H),q[H]=1),et[H]!==Z&&(s.vertexAttribDivisor(H,Z),et[H]=Z)}function A(){let H=a.newAttributes,Z=a.enabledAttributes;for(let V=0,q=Z.length;V<q;V++)Z[V]!==H[V]&&(s.disableVertexAttribArray(V),Z[V]=0)}function I(H,Z,V,q,et,Y,it){it===!0?s.vertexAttribIPointer(H,Z,V,et,Y):s.vertexAttribPointer(H,Z,V,q,et,Y)}function P(H,Z,V,q){b();let et=q.attributes,Y=V.getAttributes(),it=Z.defaultAttributeValues;for(let tt in Y){let j=Y[tt];if(j.location>=0){let ct=et[tt];if(ct===void 0&&(tt==="instanceMatrix"&&H.instanceMatrix&&(ct=H.instanceMatrix),tt==="instanceColor"&&H.instanceColor&&(ct=H.instanceColor)),ct!==void 0){let xt=ct.normalized,St=ct.itemSize,Bt=t.get(ct);if(Bt===void 0)continue;let Q=Bt.buffer,wt=Bt.type,zt=Bt.bytesPerElement,Jt=wt===s.INT||wt===s.UNSIGNED_INT||ct.gpuType===Cc;if(ct.isInterleavedBufferAttribute){let Nt=ct.data,Yt=Nt.isInterleavedBuffer===!0?Nt.stride:Nt.itemSize,Re=ct.offset;if(Nt.isInstancedInterleavedBuffer||Nt.isInstancedBufferAttribute){for(let Kt=0;Kt<j.locationSize;Kt++)x(j.location+Kt,Nt.meshPerAttribute);H.isInstancedMesh!==!0&&q._maxInstanceCount===void 0&&(q._maxInstanceCount=Nt.meshPerAttribute*Nt.count)}else for(let Kt=0;Kt<j.locationSize;Kt++)M(j.location+Kt);s.bindBuffer(s.ARRAY_BUFFER,Q);for(let Kt=0;Kt<j.locationSize;Kt++)I(j.location+Kt,St/j.locationSize,wt,xt,Yt*zt,(Re+St/j.locationSize*Kt)*zt,Jt)}else{if(ct.isInstancedBufferAttribute){for(let Nt=0;Nt<j.locationSize;Nt++)x(j.location+Nt,ct.meshPerAttribute);H.isInstancedMesh!==!0&&q._maxInstanceCount===void 0&&(q._maxInstanceCount=ct.meshPerAttribute*ct.count)}else for(let Nt=0;Nt<j.locationSize;Nt++)M(j.location+Nt);s.bindBuffer(s.ARRAY_BUFFER,Q);for(let Nt=0;Nt<j.locationSize;Nt++)I(j.location+Nt,St/j.locationSize,wt,xt,St*zt,St/j.locationSize*Nt*zt,Jt)}}else if(it!==void 0){let xt=it[tt];if(xt!==void 0)switch(xt.length){case 2:s.vertexAttrib2fv(j.location,xt);break;case 3:s.vertexAttrib3fv(j.location,xt);break;case 4:s.vertexAttrib4fv(j.location,xt);break;default:s.vertexAttrib1fv(j.location,xt)}}}}A()}function O(){B();for(let H in n){let Z=n[H];for(let V in Z){let q=Z[V];for(let et in q){let Y=q[et];for(let it in Y)p(Y[it].object),delete Y[it];delete q[et]}}delete n[H]}}function R(H){if(n[H.id]===void 0)return;let Z=n[H.id];for(let V in Z){let q=Z[V];for(let et in q){let Y=q[et];for(let it in Y)p(Y[it].object),delete Y[it];delete q[et]}}delete n[H.id]}function S(H){for(let Z in n){let V=n[Z];for(let q in V){let et=V[q];if(et[H.id]===void 0)continue;let Y=et[H.id];for(let it in Y)p(Y[it].object),delete Y[it];delete et[H.id]}}}function C(H){for(let Z in n){let V=n[Z],q=H.isInstancedMesh===!0?H.id:0,et=V[q];if(et!==void 0){for(let Y in et){let it=et[Y];for(let tt in it)p(it[tt].object),delete it[tt];delete et[Y]}delete V[q],Object.keys(V).length===0&&delete n[Z]}}}function B(){D(),l=!0,a!==r&&(a=r,d(a.object))}function D(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:h,reset:B,resetDefaultState:D,dispose:O,releaseStatesOfGeometry:R,releaseStatesOfObject:C,releaseStatesOfProgram:S,initAttributes:b,enableAttribute:M,disableUnusedAttributes:A}}function Wy(s,t,e){let n;function r(u){n=u}function a(u,d){s.drawArrays(n,u,d),e.update(d,n,1)}function l(u,d,p){p!==0&&(s.drawArraysInstanced(n,u,d,p),e.update(d,n,p))}function h(u,d,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,u,0,d,0,p);let m=0;for(let _=0;_<p;_++)m+=d[_];e.update(m,n,1)}this.setMode=r,this.render=a,this.renderInstances=l,this.renderMultiDraw=h}function Xy(s,t,e,n){let r;function a(){if(r!==void 0)return r;if(t.has("EXT_texture_filter_anisotropic")===!0){let S=t.get("EXT_texture_filter_anisotropic");r=s.getParameter(S.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function l(S){return!(S!==on&&n.convert(S)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function h(S){let C=S===ii&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(S!==Ei&&S!==Ui&&!C&&n.convert(S)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function u(S){if(S==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";S="mediump"}return S==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let d=e.precision!==void 0?e.precision:"highp",p=u(d);p!==d&&(se("WebGLRenderer:",d,"not supported, using",p,"instead."),d=p);let g=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),m=e.logarithmicDepthBuffer===!0&&g===!1;e.reversedDepthBuffer===!0&&g===!1&&se("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&g===!0&&se("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let _=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),y=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=s.getParameter(s.MAX_TEXTURE_SIZE),M=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),x=s.getParameter(s.MAX_VERTEX_ATTRIBS),A=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),I=s.getParameter(s.MAX_VARYING_VECTORS),P=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),O=s.getParameter(s.MAX_SAMPLES),R=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:u,textureFormatReadable:l,textureTypeReadable:h,precision:d,logarithmicDepthBuffer:m,reversedDepthBuffer:g,maxTextures:_,maxVertexTextures:y,maxTextureSize:b,maxCubemapSize:M,maxAttributes:x,maxVertexUniforms:A,maxVaryings:I,maxFragmentUniforms:P,maxSamples:O,samples:R}}function Zy(s){let t=this,e=null,n=0,r=!1,a=!1,l=new en,h=new le,u={value:null,needsUpdate:!1};this.uniform=u,this.numPlanes=0,this.numIntersection=0,this.init=function(g,m){let _=g.length!==0||m||n!==0||r;return r=m,n=g.length,_},this.beginShadows=function(){a=!0,p(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(g,m){e=p(g,m,0)},this.setState=function(g,m,_){let y=g.clippingPlanes,b=g.clipIntersection,M=g.clipShadows,x=s.get(g);if(!r||y===null||y.length===0||a&&!M)a?p(null):d();else{let A=a?0:n,I=A*4,P=x.clippingState||null;u.value=P,P=p(y,m,I,_);for(let O=0;O!==I;++O)P[O]=e[O];x.clippingState=P,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=A}};function d(){u.value!==e&&(u.value=e,u.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function p(g,m,_,y){let b=g!==null?g.length:0,M=null;if(b!==0){if(M=u.value,y!==!0||M===null){let x=_+b*4,A=m.matrixWorldInverse;h.getNormalMatrix(A),(M===null||M.length<x)&&(M=new Float32Array(x));for(let I=0,P=_;I!==b;++I,P+=4)l.copy(g[I]).applyMatrix4(A,h),l.normal.toArray(M,P),M[P+3]=l.constant}u.value=M,u.needsUpdate=!0}return t.numPlanes=b,t.numIntersection=0,M}}var gm=256,qy=3,Yy=20,Um=256,Fm=16,Jy=3,Ky=new k,$y=new ie,_h=class s{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new mh(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,r=100,a={}){let{size:l=256,position:h=Ky}=a,u=this._renderer;this._setSize(l);let d=this._allocateTarget(),p=this._getSourceTarget(!0);e>0&&(p.texture.mipmapsAutoUpdate=!1);let g=u.autoClear,m=u.autoClearColor,_=u.autoClearDepth,y=u.autoClearStencil,b=t.background;u.autoClear=!0,u.autoClearColor=!0,u.autoClearDepth=!0,u.autoClearStencil=!0,b===null&&(t.background=u.getClearColor($y));let M=new Wr(n,r,p);return M.position.copy(h),M.update(u,t),u.autoClear=g,u.autoClearColor=m,u.autoClearDepth=_,u.autoClearStencil=y,t.background=b,e>0&&(p.texture.mipmapsAutoUpdate=!0,this._blur(d,e)),this._applyPMREM(d),d}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(gm,Pa(t))}_fromTexture(t,e){t.mapping===Wn||t.mapping===hs?this._setSize(t.image.length===0?gm:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=gh(t,!1,!1),n=Math.log2(t)-qy;for(let r=0;r<=n;r++)e.texture.mipmaps.push({width:t>>r,height:t>>r});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=gh(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Qy(),this._integrationMaterial=jy());let e=this._cubeSize,n=t.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(e/Fm);for(let l=0;l<=n;l++){let h=s.lodToRoughness(l,n);if(l>n-Jy)a.roughness.value=h,this._cubeMapGenerator.render(t,l,this._integrationMaterial);else{let u=h>0?Math.log2(e)+.5*Math.log2(6/(Um*Math.pow(h,4)))+.5:0;r.roughness.value=h,r.lodBias.value=u,this._cubeMapGenerator.render(t,l,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=tM());let n=this._blurMaterial,r=n.uniforms,a=this._sourceTarget;r.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,r.envMap.value=a.texture,this._cubeMapGenerator.render(t,0,n),r.envMap.value=t.texture,this._cubeMapGenerator.render(a,0,n)}};function Qy(){return Jr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Um}u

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
	`)}function jy(){return Jr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Fm}},`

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
	`)}function tM(){return Jr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Yy}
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
	`)}function eM(s){let t=new WeakMap,e=new WeakMap,n=null;function r(m,_=!1){return m==null?null:_?l(m):a(m)}function a(m){if(m&&m.isTexture){let _=m.mapping;if(_===Ma||_===Sa)if(t.has(m)){let y=t.get(m).texture;return h(y,m.mapping)}else{let y=m.image;if(y&&y.height>0){let b=new Na(y.height);return b.fromEquirectangularTexture(s,m),t.set(m,b),m.addEventListener("dispose",d),h(b.texture,m.mapping)}else return null}}return m}function l(m){if(m&&m.isTexture&&m.isPMREMTexture!==!0){let _=m.mapping,y=_===Ma||_===Sa,b=_===Wn||_===hs;if(y||b){let M=e.get(m),x=M!==void 0?M.texture.pmremVersion:0;if(m.isRenderTargetTexture&&m.pmremVersion!==x)return n===null&&(n=new _h(s)),M=y?n.fromEquirectangular(m,M):n.fromCubemap(m,M),M.texture.pmremVersion=m.pmremVersion,e.set(m,M),M.texture;if(M!==void 0)return M.texture;{let A=m.image;return y&&A&&A.height>0||b&&A&&u(A)?(n===null&&(n=new _h(s)),M=y?n.fromEquirectangular(m):n.fromCubemap(m),M.texture.pmremVersion=m.pmremVersion,e.set(m,M),m.addEventListener("dispose",p),M.texture):null}}}return m}function h(m,_){return _===Ma?m.mapping=Wn:_===Sa&&(m.mapping=hs),m}function u(m){let _=0,y=6;for(let b=0;b<y;b++)m[b]!==void 0&&_++;return _===y}function d(m){let _=m.target;_.removeEventListener("dispose",d);let y=t.get(_);y!==void 0&&(t.delete(_),y.dispose())}function p(m){let _=m.target;_.removeEventListener("dispose",p);let y=e.get(_);y!==void 0&&(e.delete(_),y.dispose())}function g(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:r,dispose:g}}function iM(s){let t={};function e(n){if(t[n]!==void 0)return t[n];let r=s.getExtension(n);return t[n]=r,r}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let r=e(n);return r===null&&mn("WebGLRenderer: "+n+" extension not supported."),r}}}function nM(s,t,e,n){let r={},a=new WeakMap,l=new FinalizationRegistry(y=>delete r[y]);function h(y){u(y.target)}function u(y){y.index!==null&&t.remove(y.index);for(let M in y.attributes)t.remove(y.attributes[M]);y.removeEventListener("dispose",h),delete r[y.id],l.unregister(y);let b=a.get(y);b&&(t.remove(b),a.delete(y)),n.releaseStatesOfGeometry(y),y.isInstancedBufferGeometry===!0&&delete y._maxInstanceCount,e.memory.geometries--}function d(y,b){return r[b.id]!==void 0||(b.addEventListener("dispose",h),r[b.id]=new WeakRef(b),l.register(b,b.id,b),e.memory.geometries++),b}function p(y){let b=y.attributes;for(let M in b)t.update(b[M],s.ARRAY_BUFFER)}function g(y){let b=y.index,M=y.attributes.position,x=0;if(M===void 0)return;let A=b!==null?b.count:M.count-1,I=M.count>=65535?Wo:Ho,P=new I(Math.ceil(A/3)*6,1),O=P.array;if(b!==null){let S=b.array;x=b.version;for(let C=0,B=0;C<A;C+=3){let D=S[C+0],H=S[C+1],Z=S[C+2];O[B++]=D,O[B++]=H,O[B++]=H,O[B++]=Z,O[B++]=Z,O[B++]=D}}else{x=M.version;for(let S=0,C=0;S<A;S+=3){let B=S+0,D=S+1,H=S+2;O[C++]=B,O[C++]=D,O[C++]=D,O[C++]=H,O[C++]=H,O[C++]=B}}P.version=x;let R=a.get(y);R&&t.remove(R),a.set(y,P)}function m(y){let b=a.get(y);if(b){let M=y.index;M!==null&&b.version<M.version&&g(y)}else g(y);return a.get(y)}function _(){for(let y in r){let b=r[y].deref();b!==void 0&&u(b)}}return{get:d,update:p,getWireframeAttribute:m,dispose:_}}function sM(s,t,e){let n;function r(g){n=g}let a,l;function h(g){a=g.type,l=g.bytesPerElement}function u(g,m){s.drawElements(n,m,a,g*l),e.update(m,n,1)}function d(g,m,_){_!==0&&(s.drawElementsInstanced(n,m,a,g*l,_),e.update(m,n,_))}function p(g,m,_){if(_===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,m,0,a,g,0,_);let b=0;for(let M=0;M<_;M++)b+=m[M];e.update(b,n,1)}this.setMode=r,this.setIndex=h,this.render=u,this.renderInstances=d,this.renderMultiDraw=p}function rM(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(a,l,h){switch(e.calls++,l){case s.TRIANGLES:e.triangles+=h*(a/3);break;case s.LINES:e.lines+=h*(a/2);break;case s.LINE_STRIP:e.lines+=h*(a-1);break;case s.LINE_LOOP:e.lines+=h*a;break;case s.POINTS:e.points+=h*a;break;default:ee("WebGLInfo: Unknown draw mode:",l);break}}function r(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:r,update:n}}function oM(s,t,e){let n=new WeakMap,r=new Fe;function a(l,h,u){let d=l.morphTargetInfluences,p=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,g=p!==void 0?p.length:0,m=n.get(h);if(m===void 0||m.count!==g){let B=function(){S.dispose(),n.delete(h),h.removeEventListener("dispose",B)};m!==void 0&&m.texture.dispose();let _=h.morphAttributes.position!==void 0,y=h.morphAttributes.normal!==void 0,b=h.morphAttributes.color!==void 0,M=h.morphAttributes.position||[],x=h.morphAttributes.normal||[],A=h.morphAttributes.color||[],I=0;_===!0&&(I=1),y===!0&&(I=2),b===!0&&(I=3);let P=h.attributes.position.count*I,O=1;P>t.maxTextureSize&&(O=Math.ceil(P/t.maxTextureSize),P=t.maxTextureSize);let R=new Float32Array(P*O*4*g),S=new ko(R,P,O,g);S.type=Ui,S.needsUpdate=!0;let C=I*4;for(let D=0;D<g;D++){let H=M[D],Z=x[D],V=A[D],q=P*O*4*D;for(let et=0;et<H.count;et++){let Y=et*C;_===!0&&(r.fromBufferAttribute(H,et),R[q+Y+0]=r.x,R[q+Y+1]=r.y,R[q+Y+2]=r.z,R[q+Y+3]=0),y===!0&&(r.fromBufferAttribute(Z,et),R[q+Y+4]=r.x,R[q+Y+5]=r.y,R[q+Y+6]=r.z,R[q+Y+7]=0),b===!0&&(r.fromBufferAttribute(V,et),R[q+Y+8]=r.x,R[q+Y+9]=r.y,R[q+Y+10]=r.z,R[q+Y+11]=V.itemSize===4?r.w:1)}}m={count:g,texture:S,size:new mt(P,O)},n.set(h,m),h.addEventListener("dispose",B)}if(l.isInstancedMesh===!0&&l.morphTexture!==null)u.getUniforms().setValue(s,"morphTexture",l.morphTexture,e);else{let _=0;for(let b=0;b<d.length;b++)_+=d[b];let y=h.morphTargetsRelative?1:1-_;u.getUniforms().setValue(s,"morphTargetBaseInfluence",y),u.getUniforms().setValue(s,"morphTargetInfluences",d)}u.getUniforms().setValue(s,"morphTargetsTexture",m.texture,e),u.getUniforms().setValue(s,"morphTargetsTextureSize",m.size)}return{update:a}}function aM(s,t,e,n,r){let a=new WeakMap;function l(d){let p=r.render.frame,g=d.geometry,m=t.get(d,g);if(a.get(m)!==p&&(t.update(m),a.set(m,p)),d.isInstancedMesh&&(d.hasEventListener("dispose",u)===!1&&d.addEventListener("dispose",u),a.get(d)!==p&&(e.update(d.instanceMatrix,s.ARRAY_BUFFER),d.instanceColor!==null&&e.update(d.instanceColor,s.ARRAY_BUFFER),a.set(d,p))),d.isSkinnedMesh){let _=d.skeleton;a.get(_)!==p&&(_.update(),a.set(_,p))}return m}function h(){a=new WeakMap}function u(d){let p=d.target;p.removeEventListener("dispose",u),n.releaseStatesOfObject(p),e.remove(p.instanceMatrix),p.instanceColor!==null&&e.remove(p.instanceColor)}return{update:l,dispose:h}}var lM={[ma]:"LINEAR_TONE_MAPPING",[ga]:"REINHARD_TONE_MAPPING",[_a]:"CINEON_TONE_MAPPING",[Ws]:"ACES_FILMIC_TONE_MAPPING",[xa]:"AGX_TONE_MAPPING",[ya]:"NEUTRAL_TONE_MAPPING",[va]:"CUSTOM_TONE_MAPPING"};function cM(s,t,e,n,r,a){let l=new Ke(t,e,{type:s,depthBuffer:r,stencilBuffer:a,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),h=null,u=null,d=null,p=new hi;p.setAttribute("position",new Pe([-1,3,0,-1,-1,0,3,-1,0],3)),p.setAttribute("uv",new Pe([0,2,0,0,2,0],2));let g=new Gr({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),m=new $e(p,g),_=new zs(-1,1,1,-1,0,1),y=null,b=null,M=!1,x,A=null,I=[],P=!1,O=performance.now();this.setSize=function(R,S){l.setSize(R,S),h!==null&&h.setSize(R,S),u!==null&&u.setSize(R,S);for(let C=0;C<I.length;C++){let B=I[C];B.setSize&&B.setSize(R,S)}},this.setEffects=function(R){I=R,P=I.length>0&&I[0].isRenderPass===!0;let S=l.width,C=l.height;I.length>0&&h===null&&(h=new Ke(S,C,{type:ii,depthBuffer:!1,stencilBuffer:!1}),u=new Ke(S,C,{type:ii,depthBuffer:!1,stencilBuffer:!1}));let B=r===!0&&I.some(D=>D.needsDepthTexture===!0);B!==(l.depthTexture!==null)&&(B===!0&&d===null&&(d=new Gn(S,C),a===!0&&(d.format=Mn,d.type=Zs)),l.dispose(),l.depthTexture=B?d:null,l.resolveDepthBuffer=B,l.storeMultisampledDepthBuffer=B);for(let D=0;D<I.length;D++){let H=I[D];H.setSize&&H.setSize(S,C),B&&H.needsDepthTexture===!0&&H.setDepthTexture&&H.setDepthTexture(d)}},this.begin=function(R,S){if(M||R.toneMapping===yn&&I.length===0)return!1;if(A=S,S!==null){let C=S.width,B=S.height;(l.width!==C||l.height!==B)&&this.setSize(C,B)}return P===!1&&R.setRenderTarget(l),x=R.toneMapping,R.toneMapping=yn,!0},this.hasRenderPass=function(){return P},this.end=function(R){R.toneMapping=x,M=!0;let S=performance.now(),C=(S-O)/1e3;O=S;let B=l,D=h;for(let H=0;H<I.length;H++){let Z=I[H];Z.enabled!==!1&&(Z.render(R,D,B,C),Z.needsSwap!==!1&&(B=D,D=D===h?u:h))}if(y!==R.outputColorSpace||b!==R.toneMapping){y=R.outputColorSpace,b=R.toneMapping,g.defines={},Me.getTransfer(y)===Ce&&(g.defines.SRGB_TRANSFER="");let H=lM[b];H&&(g.defines[H]=""),g.needsUpdate=!0}g.uniforms.tDiffuse.value=B.texture,R.setRenderTarget(A),R.render(m,_),A=null,M=!1},this.isCompositing=function(){return M},this.dispose=function(){l.dispose(),h!==null&&h.dispose(),u!==null&&u.dispose(),d!==null&&d.dispose(),p.dispose(),g.dispose()}}var Bm=new yi,zm=new Gn(1,1),km=new Ko(1),Gm=new ko,Vm=new sc,Hm=new Jo,_m=[],vm=[],xm=new Float32Array(16),ym=new Float32Array(9),Mm=new Float32Array(4);function Kr(s,t,e){let n=s[0];if(n<=0||n>0)return s;let r=t*e,a=_m[r];if(a===void 0&&(a=new Float32Array(r),_m[r]=a),t!==0){n.toArray(a,0);for(let l=1,h=0;l!==t;++l)h+=e,s[l].toArray(a,h)}return a}function ni(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function si(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function xh(s,t){let e=vm[t];e===void 0&&(e=new Int32Array(t),vm[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function hM(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function uM(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ni(e,t))return;s.uniform2fv(this.addr,t),si(e,t)}}function dM(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ni(e,t))return;s.uniform3fv(this.addr,t),si(e,t)}}function fM(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ni(e,t))return;s.uniform4fv(this.addr,t),si(e,t)}}function pM(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(ni(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),si(e,t)}else{if(ni(e,n))return;Mm.set(n),s.uniformMatrix2fv(this.addr,!1,Mm),si(e,n)}}function mM(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(ni(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),si(e,t)}else{if(ni(e,n))return;ym.set(n),s.uniformMatrix3fv(this.addr,!1,ym),si(e,n)}}function gM(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(ni(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),si(e,t)}else{if(ni(e,n))return;xm.set(n),s.uniformMatrix4fv(this.addr,!1,xm),si(e,n)}}function _M(s,t){let e=this.cache;t=Number(t),e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function vM(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ni(e,t))return;s.uniform2iv(this.addr,t),si(e,t)}}function xM(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ni(e,t))return;s.uniform3iv(this.addr,t),si(e,t)}}function yM(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ni(e,t))return;s.uniform4iv(this.addr,t),si(e,t)}}function MM(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function SM(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ni(e,t))return;s.uniform2uiv(this.addr,t),si(e,t)}}function bM(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ni(e,t))return;s.uniform3uiv(this.addr,t),si(e,t)}}function wM(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ni(e,t))return;s.uniform4uiv(this.addr,t),si(e,t)}}function yh(s){return s.version===0&&(s.compareFunction=sd,s.needsUpdate=!0),s}function TM(s,t,e){let n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(s.uniform1i(this.addr,r),n[0]=r);let a;this.type===s.SAMPLER_2D_SHADOW?a=yh(zm):a=Bm,e.setTexture2D(t||a,r)}function EM(s,t,e){let n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(s.uniform1i(this.addr,r),n[0]=r),e.setTexture3D(t||Vm,r)}function AM(s,t,e){let n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(s.uniform1i(this.addr,r),n[0]=r);let a;this.type===s.SAMPLER_CUBE_SHADOW?a=yh(km):a=Hm,e.setTextureCube(t||a,r)}function CM(s,t,e){let n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(s.uniform1i(this.addr,r),n[0]=r),e.setTexture2DArray(t||Gm,r)}function PM(s){switch(s){case 5126:return hM;case 35664:return uM;case 35665:return dM;case 35666:return fM;case 35674:return pM;case 35675:return mM;case 35676:return gM;case 5124:case 35670:return _M;case 35667:case 35671:return vM;case 35668:case 35672:return xM;case 35669:case 35673:return yM;case 5125:return MM;case 36294:return SM;case 36295:return bM;case 36296:return wM;case 35678:case 36198:case 36298:case 36306:case 35682:return TM;case 35679:case 36299:case 36307:return EM;case 35680:case 36300:case 36308:case 36293:return AM;case 36289:case 36303:case 36311:case 36292:return CM}}function RM(s,t){s.uniform1fv(this.addr,t)}function LM(s,t){let e=Kr(t,this.size,2);s.uniform2fv(this.addr,e)}function IM(s,t){let e=Kr(t,this.size,3);s.uniform3fv(this.addr,e)}function NM(s,t){let e=Kr(t,this.size,4);s.uniform4fv(this.addr,e)}function DM(s,t){let e=Kr(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function OM(s,t){let e=Kr(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function UM(s,t){let e=Kr(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function FM(s,t){s.uniform1iv(this.addr,t)}function BM(s,t){s.uniform2iv(this.addr,t)}function zM(s,t){s.uniform3iv(this.addr,t)}function kM(s,t){s.uniform4iv(this.addr,t)}function GM(s,t){s.uniform1uiv(this.addr,t)}function VM(s,t){s.uniform2uiv(this.addr,t)}function HM(s,t){s.uniform3uiv(this.addr,t)}function WM(s,t){s.uniform4uiv(this.addr,t)}function XM(s,t,e){let n=this.cache,r=t.length,a=xh(e,r);ni(n,a)||(s.uniform1iv(this.addr,a),si(n,a));let l;this.type===s.SAMPLER_2D_SHADOW?l=yh(zm):l=Bm;for(let h=0;h!==r;++h)e.setTexture2D(t[h]||l,a[h])}function ZM(s,t,e){let n=this.cache,r=t.length,a=xh(e,r);ni(n,a)||(s.uniform1iv(this.addr,a),si(n,a));for(let l=0;l!==r;++l)e.setTexture3D(t[l]||Vm,a[l])}function qM(s,t,e){let n=this.cache,r=t.length,a=xh(e,r);ni(n,a)||(s.uniform1iv(this.addr,a),si(n,a));let l;this.type===s.SAMPLER_CUBE_SHADOW?l=yh(km):l=Hm;for(let h=0;h!==r;++h)e.setTextureCube(t[h]||l,a[h])}function YM(s,t,e){let n=this.cache,r=t.length,a=xh(e,r);ni(n,a)||(s.uniform1iv(this.addr,a),si(n,a));for(let l=0;l!==r;++l)e.setTexture2DArray(t[l]||Gm,a[l])}function JM(s){switch(s){case 5126:return RM;case 35664:return LM;case 35665:return IM;case 35666:return NM;case 35674:return DM;case 35675:return OM;case 35676:return UM;case 5124:case 35670:return FM;case 35667:case 35671:return BM;case 35668:case 35672:return zM;case 35669:case 35673:return kM;case 5125:return GM;case 36294:return VM;case 36295:return HM;case 36296:return WM;case 35678:case 36198:case 36298:case 36306:case 35682:return XM;case 35679:case 36299:case 36307:return ZM;case 35680:case 36300:case 36308:case 36293:return qM;case 36289:case 36303:case 36311:case 36292:return YM}}var vd=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=PM(e.type)}},xd=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=JM(e.type)}},yd=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let r=this.seq;for(let a=0,l=r.length;a!==l;++a){let h=r[a];h.setValue(t,e[h.id],n)}}},md=/(\w+)(\])?(\[|\.)?/g;function Sm(s,t){s.seq.push(t),s.map[t.id]=t}function KM(s,t,e){let n=s.name,r=n.length;for(md.lastIndex=0;;){let a=md.exec(n),l=md.lastIndex,h=a[1],u=a[2]==="]",d=a[3];if(u&&(h=h|0),d===void 0||d==="["&&l+2===r){Sm(e,d===void 0?new vd(h,s,t):new xd(h,s,t));break}else{let g=e.map[h];g===void 0&&(g=new yd(h),Sm(e,g)),e=g}}}var Yr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let l=0;l<n;++l){let h=t.getActiveUniform(e,l),u=t.getUniformLocation(e,h.name);KM(h,u,this)}let r=[],a=[];for(let l of this.seq)l.type===t.SAMPLER_2D_SHADOW||l.type===t.SAMPLER_CUBE_SHADOW||l.type===t.SAMPLER_2D_ARRAY_SHADOW?r.push(l):a.push(l);r.length>0&&(this.seq=r.concat(a))}setValue(t,e,n,r){let a=this.map[e];a!==void 0&&a.setValue(t,n,r)}setOptional(t,e,n){let r=e[n];r!==void 0&&this.setValue(t,n,r)}static upload(t,e,n,r){for(let a=0,l=e.length;a!==l;++a){let h=e[a],u=n[h.id];u.needsUpdate!==!1&&h.setValue(t,u.value,r)}}static seqWithValue(t,e){let n=[];for(let r=0,a=t.length;r!==a;++r){let l=t[r];l.id in e&&n.push(l)}return n}};function bm(s,t,e){let n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}var $M=37297,QM=0;function jM(s,t){let e=s.split(`
`),n=[],r=Math.max(t-6,0),a=Math.min(t+6,e.length);for(let l=r;l<a;l++){let h=l+1;n.push(`${h===t?">":" "} ${h}: ${e[l]}`)}return n.join(`
`)}var wm=new le;function t1(s){Me._getMatrix(wm,Me.workingColorSpace,s);let t=`mat3( ${wm.elements.map(e=>e.toFixed(4))} )`;switch(Me.getTransfer(s)){case Fo:return[t,"LinearTransferOETF"];case Ce:return[t,"sRGBTransferOETF"];default:return se("WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function Tm(s,t,e){let n=s.getShaderParameter(t,s.COMPILE_STATUS),a=(s.getShaderInfoLog(t)||"").trim();if(n&&a==="")return"";let l=/ERROR: 0:(\d+)/.exec(a);if(l){let h=parseInt(l[1]);return e.toUpperCase()+`

`+a+`

`+jM(s.getShaderSource(t),h)}else return a}function e1(s,t){let e=t1(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var i1={[ma]:"Linear",[ga]:"Reinhard",[_a]:"Cineon",[Ws]:"ACESFilmic",[xa]:"AgX",[ya]:"Neutral",[va]:"Custom"};function n1(s,t){let e=i1[t];return e===void 0?(se("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var ph=new k;function s1(){Me.getLuminanceCoefficients(ph);let s=ph.x.toFixed(4),t=ph.y.toFixed(4),e=ph.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function r1(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ia).join(`
`)}function o1(s){let t=[];for(let e in s){let n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function a1(s,t){let e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let a=s.getActiveAttrib(t,r),l=a.name,h=1;a.type===s.FLOAT_MAT2&&(h=2),a.type===s.FLOAT_MAT3&&(h=3),a.type===s.FLOAT_MAT4&&(h=4),e[l]={type:a.type,location:s.getAttribLocation(t,l),locationSize:h}}return e}function Ia(s){return s!==""}function Em(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Am(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var l1=/^[ \t]*#include +<([\w\d./]+)>/gm;function Md(s){return s.replace(l1,c1)}function c1(s,t){let e=_e[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Md(e)}var h1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Cm(s){return s.replace(h1,u1)}function u1(s,t,e,n){let r="";for(let a=parseInt(t);a<parseInt(e);a++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return r}function Pm(s){let t=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?t+=`
#define HIGH_PRECISION`:s.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var d1={[Gs]:"SHADOWMAP_TYPE_PCF",[Xr]:"SHADOWMAP_TYPE_VSM"};function f1(s){return d1[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var p1={[hs]:"ENVMAP_MODE_REFRACTION"};function m1(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":p1[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var g1={[qu]:"ENVMAP_BLENDING_MULTIPLY",[Wp]:"ENVMAP_BLENDING_MIX",[Xp]:"ENVMAP_BLENDING_ADD"};function _1(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":g1[s.combine]||"ENVMAP_BLENDING_NONE"}function v1(s,t,e,n){let r=s.getContext(),a=e.defines,l=e.vertexShader,h=e.fragmentShader,u=f1(e),d=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",p=m1(e),g=_1(e),m=r1(e),_=o1(a),y=r.createProgram(),b,M,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(b=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(Ia).join(`
`),b.length>0&&(b+=`
`),M=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(Ia).join(`
`),M.length>0&&(M+=`
`)):(b=[Pm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+p:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+u:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ia).join(`
`),M=[Pm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+d:"",e.envMap?"#define "+p:"",e.envMap?"#define "+g:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+u:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==yn?"#define TONE_MAPPING":"",e.toneMapping!==yn?_e.tonemapping_pars_fragment:"",e.toneMapping!==yn?n1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",_e.colorspace_pars_fragment,e1("linearToOutputTexel",e.outputColorSpace),s1(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ia).join(`
`)),l=Md(l),l=Em(l,e),l=Am(l,e),h=Md(h),h=Em(h,e),h=Am(h,e),l=Cm(l),h=Cm(h),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,b=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+b,M=["#define varying in",e.glslVersion===od?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===od?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+M);let A=x+b+l,I=x+M+h,P=bm(r,r.VERTEX_SHADER,A),O=bm(r,r.FRAGMENT_SHADER,I);r.attachShader(y,P),r.attachShader(y,O),e.index0AttributeName!==void 0?r.bindAttribLocation(y,0,e.index0AttributeName):e.hasPositionAttribute===!0&&r.bindAttribLocation(y,0,"position"),r.linkProgram(y);function R(D){if(s.debug.checkShaderErrors){let H=r.getProgramInfoLog(y)||"",Z=r.getShaderInfoLog(P)||"",V=r.getShaderInfoLog(O)||"",q=H.trim(),et=Z.trim(),Y=V.trim(),it=!0,tt=!0;if(r.getProgramParameter(y,r.LINK_STATUS)===!1)if(it=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(r,y,P,O);else{let j=Tm(r,P,"vertex"),ct=Tm(r,O,"fragment");ee("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(y,r.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+q+`
`+j+`
`+ct)}else q!==""?se("WebGLProgram: Program Info Log:",q):(et===""||Y==="")&&(tt=!1);tt&&(D.diagnostics={runnable:it,programLog:q,vertexShader:{log:et,prefix:b},fragmentShader:{log:Y,prefix:M}})}r.deleteShader(P),r.deleteShader(O),S=new Yr(r,y),C=a1(r,y)}let S;this.getUniforms=function(){return S===void 0&&R(this),S};let C;this.getAttributes=function(){return C===void 0&&R(this),C};let B=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return B===!1&&(B=r.getProgramParameter(y,$M)),B},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(y),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=QM++,this.cacheKey=t,this.usedTimes=1,this.program=y,this.vertexShader=P,this.fragmentShader=O,this}var x1=0,Sd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let r=this._getShaderCacheForMaterial(t);return r.has(e)===!1&&(r.add(e),e.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new bd(t),e.set(t,n)),n}},bd=class{constructor(t){this.id=x1++,this.code=t,this.usedTimes=0}};function y1(s){return s===us||s===Aa||s===Ca}function M1(s,t,e,n,r,a){let l=new Go,h=new Sd,u=new Set,d=[],p=new Map,g=n.logarithmicDepthBuffer,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(S){return u.add(S),S===0?"uv":`uv${S}`}function y(S,C,B,D,H,Z){let V=D.fog,q=H.geometry,et=S.isMeshStandardMaterial||S.isMeshLambertMaterial||S.isMeshPhongMaterial?D.environment:null,Y=S.isMeshStandardMaterial||S.isMeshLambertMaterial&&!S.envMap||S.isMeshPhongMaterial&&!S.envMap,it=t.get(S.envMap||et,Y),tt=m[S.type],j=n.precision;S.precision!==null&&(j=n.getMaxPrecision(S.precision),j!==S.precision&&se("WebGLProgram.getParameters:",S.precision,"not supported, using",j,"instead."));let ct=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,xt=ct!==void 0?ct.length:0,St=0;q.morphAttributes.position!==void 0&&(St=1),q.morphAttributes.normal!==void 0&&(St=2),q.morphAttributes.color!==void 0&&(St=3);let Bt,Q,wt,zt;if(tt){let rt=bn[tt];Bt=rt.vertexShader,Q=rt.fragmentShader}else{Bt=S.vertexShader,Q=S.fragmentShader;let rt=h.getVertexShaderStage(S),he=h.getFragmentShaderStage(S);h.update(S,rt,he),wt=rt.id,zt=he.id}let Jt=s.getRenderTarget(),Nt=s.state.buffers.depth.getReversed(),Yt=H.isInstancedMesh===!0,Re=H.isBatchedMesh===!0,Kt=!!S.map,de=!!S.matcap,Se=!!it,ut=Se&&it.isPMREMTexture===!0,Tt=!!S.aoMap,yt=!!S.lightMap,Xt=!!S.bumpMap&&S.wireframe===!1,Lt=!!S.normalMap,oe=!!S.displacementMap,qt=!!S.emissiveMap,fe=!!S.metalnessMap,xe=!!S.roughnessMap,Te=S.anisotropy>0,G=S.clearcoat>0,Ve=S.diffuseRoughness>0,pe=S.dispersion>0,Ie=S.retroreflectivity>0,Et=S.iridescence>0,ze=S.sheen>0,$t=S.transmission>0,ne=Te&&!!S.anisotropyMap,N=G&&!!S.clearcoatMap,w=G&&!!S.clearcoatNormalMap,J=G&&!!S.clearcoatRoughnessMap,pt=Ve&&!!S.diffuseRoughnessMap,ht=Et&&!!S.iridescenceMap,At=Et&&!!S.iridescenceThicknessMap,Rt=ze&&!!S.sheenColorMap,ot=ze&&!!S.sheenRoughnessMap,lt=!!S.specularMap,Ct=!!S.specularColorMap,Zt=!!S.specularIntensityMap,U=$t&&!!S.transmissionMap,st=$t&&!!S.thicknessMap,gt=!!S.gradientMap,Mt=!!S.alphaMap,It=S.alphaTest>0,Ot=!!S.alphaHash,te=!!S.extensions,_t=yn;S.toneMapped&&(Jt===null||Jt.isXRRenderTarget===!0)&&(_t=s.toneMapping);let ce=ut?it.isCompressedCubeTexture?it.image[0].mipmaps:it.mipmaps:null,Gt={shaderID:tt,shaderType:S.type,shaderName:S.name,vertexShader:Bt,fragmentShader:Q,defines:S.defines,customVertexShaderID:wt,customFragmentShaderID:zt,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:j,batching:Re,batchingColor:Re&&H._colorsTexture!==null,instancing:Yt,instancingColor:Yt&&H.instanceColor!==null,instancingMorph:Yt&&H.morphTexture!==null,outputColorSpace:Jt===null?s.outputColorSpace:Jt.isXRRenderTarget===!0?Jt.texture.colorSpace:Me.workingColorSpace,alphaToCoverage:!!S.alphaToCoverage,map:Kt,matcap:de,envMap:Se,envMapMode:Se&&it.mapping,envMapPMREM:ut,envMapMaxLod:ut?ce.length-1:null,envMapSize:ut?ce[0].width:null,aoMap:Tt,lightMap:yt,bumpMap:Xt,normalMap:Lt,displacementMap:oe,emissiveMap:qt,normalMapObjectSpace:Lt&&S.normalMapType===Yp,normalMapTangentSpace:Lt&&S.normalMapType===uh,packedNormalMap:Lt&&S.normalMapType===uh&&y1(S.normalMap.format),metalnessMap:fe,roughnessMap:xe,anisotropy:Te,anisotropyMap:ne,clearcoat:G,clearcoatMap:N,clearcoatNormalMap:w,clearcoatRoughnessMap:J,diffuseRoughness:Ve,diffuseRoughnessMap:pt,dispersion:pe,retroreflection:Ie,iridescence:Et,iridescenceMap:ht,iridescenceThicknessMap:At,sheen:ze,sheenColorMap:Rt,sheenRoughnessMap:ot,specularMap:lt,specularColorMap:Ct,specularIntensityMap:Zt,transmission:$t,transmissionMap:U,thicknessMap:st,gradientMap:gt,opaque:S.transparent===!1&&S.blending===Zr&&S.alphaToCoverage===!1,alphaMap:Mt,alphaTest:It,alphaHash:Ot,combine:S.combine,mapUv:Kt&&_(S.map.channel),aoMapUv:Tt&&_(S.aoMap.channel),lightMapUv:yt&&_(S.lightMap.channel),bumpMapUv:Xt&&_(S.bumpMap.channel),normalMapUv:Lt&&_(S.normalMap.channel),displacementMapUv:oe&&_(S.displacementMap.channel),emissiveMapUv:qt&&_(S.emissiveMap.channel),metalnessMapUv:fe&&_(S.metalnessMap.channel),roughnessMapUv:xe&&_(S.roughnessMap.channel),anisotropyMapUv:ne&&_(S.anisotropyMap.channel),clearcoatMapUv:N&&_(S.clearcoatMap.channel),clearcoatNormalMapUv:w&&_(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:J&&_(S.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:pt&&_(S.diffuseRoughnessMap.channel),iridescenceMapUv:ht&&_(S.iridescenceMap.channel),iridescenceThicknessMapUv:At&&_(S.iridescenceThicknessMap.channel),sheenColorMapUv:Rt&&_(S.sheenColorMap.channel),sheenRoughnessMapUv:ot&&_(S.sheenRoughnessMap.channel),specularMapUv:lt&&_(S.specularMap.channel),specularColorMapUv:Ct&&_(S.specularColorMap.channel),specularIntensityMapUv:Zt&&_(S.specularIntensityMap.channel),transmissionMapUv:U&&_(S.transmissionMap.channel),thicknessMapUv:st&&_(S.thicknessMap.channel),alphaMapUv:Mt&&_(S.alphaMap.channel),vertexTangents:!!q.attributes.tangent&&(Lt||Te),vertexNormals:!!q.attributes.normal,vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,pointsUvs:H.isPoints===!0&&!!q.attributes.uv&&(Kt||Mt),fog:!!V,useFog:S.fog===!0,fogExp2:!!V&&V.isFogExp2,flatShading:S.wireframe===!1&&(S.flatShading===!0||q.attributes.normal===void 0&&Lt===!1&&(S.isMeshLambertMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isMeshPhysicalMaterial)),sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:g,reversedDepthBuffer:Nt,skinning:H.isSkinnedMesh===!0,hasPositionAttribute:q.attributes.position!==void 0,morphTargets:q.morphAttributes.position!==void 0,morphNormals:q.morphAttributes.normal!==void 0,morphColors:q.morphAttributes.color!==void 0,morphTargetsCount:xt,morphTextureStride:St,numSunLights:C.sun.length,numDirLights:C.directional.length,numPointLights:C.point.length,numSpotLights:C.spot.length,numSpotLightMaps:C.spotLightMap.length,numRectAreaLights:C.rectArea.length,numHemiLights:C.hemi.length,numSunLightShadows:C.sunShadowMap.length,numDirLightShadows:C.directionalShadowMap.length,numPointLightShadows:C.pointShadowMap.length,numSpotLightShadows:C.spotShadowMap.length,numSpotLightShadowsWithMaps:C.numSpotLightShadowsWithMaps,numLightProbeGrids:Z.filter(rt=>rt.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:S.dithering,shadowMapEnabled:s.shadowMap.enabled&&B.length>0,shadowMapType:s.shadowMap.type,toneMapping:_t,decodeVideoTexture:Kt&&S.map.isVideoTexture===!0&&Me.getTransfer(S.map.colorSpace)===Ce,decodeVideoTextureEmissive:qt&&S.emissiveMap.isVideoTexture===!0&&Me.getTransfer(S.emissiveMap.colorSpace)===Ce,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Oi,flipSided:S.side===ui,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:te&&S.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(te&&S.extensions.multiDraw===!0||Re)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return Gt.vertexUv1s=u.has(1),Gt.vertexUv2s=u.has(2),Gt.vertexUv3s=u.has(3),u.clear(),Gt}function b(S){let C=[];if(S.shaderID?C.push(S.shaderID):(C.push(S.customVertexShaderID),C.push(S.customFragmentShaderID)),S.defines!==void 0)for(let B in S.defines)C.push(B),C.push(S.defines[B]);return S.isRawShaderMaterial===!1&&(M(C,S),x(C,S)),C.push(S.customProgramCacheKey),C.join()}function M(S,C){S.push(C.precision),S.push(C.outputColorSpace),S.push(C.envMapMode),S.push(C.envMapPMREM),S.push(C.envMapMaxLod),S.push(C.envMapSize),S.push(C.mapUv),S.push(C.alphaMapUv),S.push(C.lightMapUv),S.push(C.aoMapUv),S.push(C.bumpMapUv),S.push(C.normalMapUv),S.push(C.displacementMapUv),S.push(C.emissiveMapUv),S.push(C.metalnessMapUv),S.push(C.roughnessMapUv),S.push(C.anisotropyMapUv),S.push(C.clearcoatMapUv),S.push(C.clearcoatNormalMapUv),S.push(C.clearcoatRoughnessMapUv),S.push(C.diffuseRoughnessMapUv),S.push(C.iridescenceMapUv),S.push(C.iridescenceThicknessMapUv),S.push(C.sheenColorMapUv),S.push(C.sheenRoughnessMapUv),S.push(C.specularMapUv),S.push(C.specularColorMapUv),S.push(C.specularIntensityMapUv),S.push(C.transmissionMapUv),S.push(C.thicknessMapUv),S.push(C.combine),S.push(C.fogExp2),S.push(C.sizeAttenuation),S.push(C.morphTargetsCount),S.push(C.numSunLights),S.push(C.numDirLights),S.push(C.numPointLights),S.push(C.numSpotLights),S.push(C.numSpotLightMaps),S.push(C.numHemiLights),S.push(C.numRectAreaLights),S.push(C.numSunLightShadows),S.push(C.numDirLightShadows),S.push(C.numPointLightShadows),S.push(C.numSpotLightShadows),S.push(C.numSpotLightShadowsWithMaps),S.push(C.numLightProbeGrids),S.push(C.shadowMapType),S.push(C.toneMapping),S.push(C.numClippingPlanes),S.push(C.numClipIntersection),S.push(C.depthPacking)}function x(S,C){l.disableAll(),C.instancing&&l.enable(0),C.instancingColor&&l.enable(1),C.instancingMorph&&l.enable(2),C.matcap&&l.enable(3),C.envMap&&l.enable(4),C.normalMapObjectSpace&&l.enable(5),C.normalMapTangentSpace&&l.enable(6),C.clearcoat&&l.enable(7),C.iridescence&&l.enable(8),C.alphaTest&&l.enable(9),C.vertexColors&&l.enable(10),C.vertexAlphas&&l.enable(11),C.vertexUv1s&&l.enable(12),C.vertexUv2s&&l.enable(13),C.vertexUv3s&&l.enable(14),C.vertexTangents&&l.enable(15),C.anisotropy&&l.enable(16),C.alphaHash&&l.enable(17),C.batching&&l.enable(18),C.dispersion&&l.enable(19),C.retroreflection&&l.enable(24),C.diffuseRoughness&&l.enable(25),C.batchingColor&&l.enable(20),C.gradientMap&&l.enable(21),C.packedNormalMap&&l.enable(22),C.vertexNormals&&l.enable(23),S.push(l.mask),l.disableAll(),C.fog&&l.enable(0),C.useFog&&l.enable(1),C.flatShading&&l.enable(2),C.logarithmicDepthBuffer&&l.enable(3),C.reversedDepthBuffer&&l.enable(4),C.skinning&&l.enable(5),C.morphTargets&&l.enable(6),C.morphNormals&&l.enable(7),C.morphColors&&l.enable(8),C.premultipliedAlpha&&l.enable(9),C.shadowMapEnabled&&l.enable(10),C.doubleSided&&l.enable(11),C.flipSided&&l.enable(12),C.useDepthPacking&&l.enable(13),C.dithering&&l.enable(14),C.transmission&&l.enable(15),C.sheen&&l.enable(16),C.opaque&&l.enable(17),C.pointsUvs&&l.enable(18),C.decodeVideoTexture&&l.enable(19),C.decodeVideoTextureEmissive&&l.enable(20),C.alphaToCoverage&&l.enable(21),C.numLightProbeGrids>0&&l.enable(22),C.hasPositionAttribute&&l.enable(23),S.push(l.mask)}function A(S){let C=m[S.type],B;if(C){let D=bn[C];B=qn.clone(D.uniforms)}else B=S.uniforms;return B}function I(S,C){let B=p.get(C);return B!==void 0?++B.usedTimes:(B=new v1(s,C,S,r),d.push(B),p.set(C,B)),B}function P(S){if(--S.usedTimes===0){let C=d.indexOf(S);d[C]=d[d.length-1],d.pop(),p.delete(S.cacheKey),S.destroy()}}function O(S){h.remove(S)}function R(){h.dispose()}return{getParameters:y,getProgramCacheKey:b,getUniforms:A,acquireProgram:I,releaseProgram:P,releaseShaderCache:O,programs:d,dispose:R}}function S1(){let s=new WeakMap;function t(l){return s.has(l)}function e(l){let h=s.get(l);return h===void 0&&(h={},s.set(l,h)),h}function n(l){s.delete(l)}function r(l,h,u){s.get(l)[h]=u}function a(){s=new WeakMap}return{has:t,get:e,remove:n,update:r,dispose:a}}function b1(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.materialVariant!==t.materialVariant?s.materialVariant-t.materialVariant:s.z!==t.z?s.z-t.z:s.id-t.id}function Rm(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function Lm(){let s=[],t=0,e=[],n=[],r=[];function a(){t=0,e.length=0,n.length=0,r.length=0}function l(m){let _=0;return m.isInstancedMesh&&(_+=2),m.isSkinnedMesh&&(_+=1),_}function h(m,_,y,b,M,x){let A=s[t];return A===void 0?(A={id:m.id,object:m,geometry:_,material:y,materialVariant:l(m),groupOrder:b,renderOrder:m.renderOrder,z:M,group:x},s[t]=A):(A.id=m.id,A.object=m,A.geometry=_,A.material=y,A.materialVariant=l(m),A.groupOrder=b,A.renderOrder=m.renderOrder,A.z=M,A.group=x),t++,A}function u(m,_,y,b,M,x,A){A.reversedDepth===!0&&(M=-M);let I=h(m,_,y,b,M,x);y.transmission>0?n.push(I):y.transparent===!0?r.push(I):e.push(I)}function d(m,_,y,b,M,x){let A=h(m,_,y,b,M,x);y.transmission>0?n.unshift(A):y.transparent===!0?r.unshift(A):e.unshift(A)}function p(m,_){e.length>1&&e.sort(m||b1),n.length>1&&n.sort(_||Rm),r.length>1&&r.sort(_||Rm)}function g(){for(let m=t,_=s.length;m<_;m++){let y=s[m];if(y.id===null)break;y.id=null,y.object=null,y.geometry=null,y.material=null,y.group=null}}return{opaque:e,transmissive:n,transparent:r,init:a,push:u,unshift:d,finish:g,sort:p}}function w1(){let s=new WeakMap;function t(n,r){let a=s.get(n),l;return a===void 0?(l=new Lm,s.set(n,[l])):r>=a.length?(l=new Lm,a.push(l)):l=a[r],l}function e(){s=new WeakMap}return{get:t,dispose:e}}function T1(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new k,color:new ie};break;case"SpotLight":e={position:new k,direction:new k,color:new ie,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new k,color:new ie,distance:0,decay:0};break;case"HemisphereLight":e={direction:new k,skyColor:new ie,groundColor:new ie};break;case"RectAreaLight":e={color:new ie,position:new k,halfWidth:new k,halfHeight:new k};break}return s[t.id]=e,e}}}function E1(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new mt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new mt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new mt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var A1=0;function C1(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function P1(s){let t=new T1,e=E1(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},r=new k,a=new Le,l=new Le;function h(d){let p=0,g=0,m=0,_=0,y=0,b=0,M=0,x=0,A=0,I=0,P=0,O=0,R=0,S=0,C=0,B=0;d.sort(C1);for(let H=0,Z=d.length;H<Z;H++){let V=d[H],q=V.color,et=V.intensity,Y=V.distance,it=null;if(V.shadow&&V.shadow.map&&(V.shadow.map.texture.format===us?it=V.shadow.map.texture:it=V.shadow.map.depthTexture||V.shadow.map.texture),V.isAmbientLight)p+=q.r*et,g+=q.g*et,m+=q.b*et;else if(V.isSunLight){let tt=t.get(V);if(tt.color.copy(V.color).multiplyScalar(V.intensity),V.castShadow){let j=V.shadow,ct=e.get(V);ct.shadowIntensity=j.intensity,ct.shadowBias=j.bias,ct.shadowNormalBias=j.normalBias,ct.shadowRadius=j.radius,ct.shadowMapSize.copy(j.mapSize).multiply(j.getFrameExtents()),n.sunShadow[y]=ct,n.sunShadowMap[y]=it;let xt=j.getViewportCount();for(let St=0;St<xt;St++)n.sunShadowMatrix[b+St]=j.getMatrix(St),n.sunShadowCascade[b+St]=j._cascadeData[St];b+=xt,y++}n.sun[_]=tt,_++}else if(V.isDirectionalLight){let tt=t.get(V);if(tt.color.copy(V.color).multiplyScalar(V.intensity),V.castShadow){let j=V.shadow,ct=e.get(V);ct.shadowIntensity=j.intensity,ct.shadowBias=j.bias,ct.shadowNormalBias=j.normalBias,ct.shadowRadius=j.radius,ct.shadowMapSize=j.mapSize,n.directionalShadow[M]=ct,n.directionalShadowMap[M]=it,n.directionalShadowMatrix[M]=V.shadow.matrix,O++}n.directional[M]=tt,M++}else if(V.isSpotLight){let tt=t.get(V);tt.position.setFromMatrixPosition(V.matrixWorld),tt.color.copy(q).multiplyScalar(et),tt.distance=Y,tt.coneCos=Math.cos(V.angle),tt.penumbraCos=Math.cos(V.angle*(1-V.penumbra)),tt.decay=V.decay,n.spot[A]=tt;let j=V.shadow;if(V.map&&(n.spotLightMap[C]=V.map,C++,j.updateMatrices(V),V.castShadow&&B++),n.spotLightMatrix[A]=j.matrix,V.castShadow){let ct=e.get(V);ct.shadowIntensity=j.intensity,ct.shadowBias=j.bias,ct.shadowNormalBias=j.normalBias,ct.shadowRadius=j.radius,ct.shadowMapSize=j.mapSize,n.spotShadow[A]=ct,n.spotShadowMap[A]=it,S++}A++}else if(V.isRectAreaLight){let tt=t.get(V);tt.color.copy(q).multiplyScalar(et),tt.halfWidth.set(V.width*.5,0,0),tt.halfHeight.set(0,V.height*.5,0),n.rectArea[I]=tt,I++}else if(V.isPointLight){let tt=t.get(V);if(tt.color.copy(V.color).multiplyScalar(V.intensity),tt.distance=V.distance,tt.decay=V.decay,V.castShadow){let j=V.shadow,ct=e.get(V);ct.shadowIntensity=j.intensity,ct.shadowBias=j.bias,ct.shadowNormalBias=j.normalBias,ct.shadowRadius=j.radius,ct.shadowMapSize=j.mapSize,ct.shadowCameraNear=j.camera.near,ct.shadowCameraFar=j.camera.far,n.pointShadow[x]=ct,n.pointShadowMap[x]=it,n.pointShadowMatrix[x]=V.shadow.matrix,R++}n.point[x]=tt,x++}else if(V.isHemisphereLight){let tt=t.get(V);tt.skyColor.copy(V.color).multiplyScalar(et),tt.groundColor.copy(V.groundColor).multiplyScalar(et),n.hemi[P]=tt,P++}}I>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ft.LTC_FLOAT_1,n.rectAreaLTC2=Ft.LTC_FLOAT_2):(n.rectAreaLTC1=Ft.LTC_HALF_1,n.rectAreaLTC2=Ft.LTC_HALF_2)),n.ambient[0]=p,n.ambient[1]=g,n.ambient[2]=m;let D=n.hash;(D.sunLength!==_||D.directionalLength!==M||D.pointLength!==x||D.spotLength!==A||D.rectAreaLength!==I||D.hemiLength!==P||D.numSunShadows!==y||D.numDirectionalShadows!==O||D.numPointShadows!==R||D.numSpotShadows!==S||D.numSpotMaps!==C)&&(n.sun.length=_,n.directional.length=M,n.spot.length=A,n.rectArea.length=I,n.point.length=x,n.hemi.length=P,n.sunShadow.length=y,n.sunShadowMap.length=y,n.sunShadowMatrix.length=b,n.sunShadowCascade.length=b,n.directionalShadow.length=O,n.directionalShadowMap.length=O,n.directionalShadowMatrix.length=O,n.pointShadow.length=R,n.pointShadowMap.length=R,n.pointShadowMatrix.length=R,n.spotShadow.length=S,n.spotShadowMap.length=S,n.spotLightMatrix.length=S+C-B,n.spotLightMap.length=C,n.numSpotLightShadowsWithMaps=B,D.sunLength=_,D.directionalLength=M,D.pointLength=x,D.spotLength=A,D.rectAreaLength=I,D.hemiLength=P,D.numSunShadows=y,D.numDirectionalShadows=O,D.numPointShadows=R,D.numSpotShadows=S,D.numSpotMaps=C,n.version=A1++)}function u(d,p){let g=0,m=0,_=0,y=0,b=0,M=0,x=p.matrixWorldInverse;for(let A=0,I=d.length;A<I;A++){let P=d[A];if(P.isSunLight){let O=n.sun[g];O.direction.setFromMatrixPosition(P.matrixWorld),O.direction.transformDirection(x),g++}else if(P.isDirectionalLight){let O=n.directional[m];O.direction.setFromMatrixPosition(P.matrixWorld),r.setFromMatrixPosition(P.target.matrixWorld),O.direction.sub(r),O.direction.transformDirection(x),m++}else if(P.isSpotLight){let O=n.spot[y];O.position.setFromMatrixPosition(P.matrixWorld),O.position.applyMatrix4(x),O.direction.setFromMatrixPosition(P.matrixWorld),r.setFromMatrixPosition(P.target.matrixWorld),O.direction.sub(r),O.direction.transformDirection(x),y++}else if(P.isRectAreaLight){let O=n.rectArea[b];O.position.setFromMatrixPosition(P.matrixWorld),O.position.applyMatrix4(x),l.identity(),a.copy(P.matrixWorld),a.premultiply(x),l.extractRotation(a),O.halfWidth.set(P.width*.5,0,0),O.halfHeight.set(0,P.height*.5,0),O.halfWidth.applyMatrix4(l),O.halfHeight.applyMatrix4(l),b++}else if(P.isPointLight){let O=n.point[_];O.position.setFromMatrixPosition(P.matrixWorld),O.position.applyMatrix4(x),_++}else if(P.isHemisphereLight){let O=n.hemi[M];O.direction.setFromMatrixPosition(P.matrixWorld),O.direction.transformDirection(x),M++}}}return{setup:h,setupView:u,state:n}}function Im(s){let t=new P1(s),e=[],n=[],r=[];function a(g){p.camera=g,e.length=0,n.length=0,r.length=0}function l(g){g.isLightProbeGrid?r.push(g):e.push(g)}function h(g){n.push(g)}function u(){t.setup(e),r.sort((g,m)=>g.priority-m.priority||g.id-m.id)}function d(g){t.setupView(e,g)}let p={lightsArray:e,shadowsArray:n,lightProbeGridArray:r,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:p,setupLights:u,setupLightsView:d,pushLight:l,pushShadow:h}}function R1(s){let t=new WeakMap;function e(r,a=0){let l=t.get(r),h;return l===void 0?(h=new Im(s),t.set(r,[h])):a>=l.length?(h=new Im(s),l.push(h)):h=l[a],h}function n(){t=new WeakMap}return{get:e,dispose:n}}var L1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,I1=`uniform sampler2D shadow_pass;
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
}`,N1=[new k(1,0,0),new k(-1,0,0),new k(0,1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1)],D1=[new k(0,-1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1),new k(0,-1,0),new k(0,-1,0)],Nm=new Le,La=new k,gd=new k;function O1(s,t,e){let n=new ss,r=new mt,a=new mt,l=new Fe,h=new pc,u=new mc,d={},p=e.maxTextureSize,g={[cs]:ui,[ui]:cs,[Oi]:Oi},m=new qe({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new mt},radius:{value:4}},vertexShader:L1,fragmentShader:I1}),_=m.clone();_.defines.HORIZONTAL_PASS=1;let y=new hi;y.setAttribute("position",new Wi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new $e(y,m),M=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Gs;let x=this.type;this.render=function(R,S,C){if(M.enabled===!1||M.autoUpdate===!1&&M.needsUpdate===!1||R.length===0)return;this.type===Tp&&(se("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Gs);let B=s.getRenderTarget(),D=s.getActiveCubeFace(),H=s.getActiveMipmapLevel(),Z=s.state;Z.setBlending(Hn),Z.buffers.depth.getReversed()===!0?Z.buffers.color.setClear(0,0,0,0):Z.buffers.color.setClear(1,1,1,1),Z.buffers.depth.setTest(!0),Z.setScissorTest(!1);let V=x!==this.type;V&&S.traverse(function(q){q.material&&(Array.isArray(q.material)?q.material.forEach(et=>et.needsUpdate=!0):q.material.needsUpdate=!0)});for(let q=0,et=R.length;q<et;q++){let Y=R[q],it=Y.shadow;if(it===void 0){se("WebGLShadowMap:",Y,"has no shadow.");continue}if(it.autoUpdate===!1&&it.needsUpdate===!1)continue;r.copy(it.mapSize);let tt=it.getFrameExtents();r.multiply(tt),a.copy(it.mapSize),(r.x>p||r.y>p)&&(r.x>p&&(a.x=Math.floor(p/tt.x),r.x=a.x*tt.x,it.mapSize.x=a.x),r.y>p&&(a.y=Math.floor(p/tt.y),r.y=a.y*tt.y,it.mapSize.y=a.y));let j=s.state.buffers.depth.getReversed();if(it.camera._reversedDepth=j,it.map===null||V===!0){if(it.map!==null&&(it.map.depthTexture!==null&&(it.map.depthTexture.dispose(),it.map.depthTexture=null),it.map.dispose()),this.type===Xr){if(Y.isPointLight){se("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}it.map=new Ke(r.x,r.y,{format:us,type:ii,minFilter:xi,magFilter:xi,generateMipmaps:!1}),it.map.texture.name=Y.name+".shadowMap",it.map.depthTexture=new Gn(r.x,r.y,Ui),it.map.depthTexture.name=Y.name+".shadowMapDepth",it.map.depthTexture.format=gn,it.map.depthTexture.compareFunction=null,it.map.depthTexture.minFilter=Ze,it.map.depthTexture.magFilter=Ze}else Y.isPointLight?(it.map=new Na(r.x),it.map.depthTexture=new Ko(r.x,rn)):(it.map=new Ke(r.x,r.y),it.map.depthTexture=new Gn(r.x,r.y,rn)),it.map.depthTexture.name=Y.name+".shadowMap",it.map.depthTexture.format=gn,this.type===Gs?(it.map.depthTexture.compareFunction=j?nd:id,it.map.depthTexture.minFilter=xi,it.map.depthTexture.magFilter=xi):(it.map.depthTexture.compareFunction=null,it.map.depthTexture.minFilter=Ze,it.map.depthTexture.magFilter=Ze);it.camera.updateProjectionMatrix()}it.map.isWebGLCubeRenderTarget!==!0&&(it.map.width!==r.x||it.map.height!==r.y)&&it.map.setSize(r.x,r.y);let ct=it.map.isWebGLCubeRenderTarget?6:it.getViewportCount();Y.isPointLight!==!0&&it.updateMatrices(Y,C);let xt=(it.camera.layers.mask&4294967294)!==0?it.camera.layers:C.layers;for(let St=0;St<ct;St++){let Bt=it.getCamera(St);if(Y.isPointLight){let Q=it.camera,wt=it.matrix,zt=Y.distance||Q.far;zt!==Q.far&&(Q.far=zt,Q.updateProjectionMatrix()),La.setFromMatrixPosition(Y.matrixWorld),Q.position.copy(La),gd.copy(Q.position),gd.add(N1[St]),Q.up.copy(D1[St]),Q.lookAt(gd),Q.updateMatrixWorld(),wt.makeTranslation(-La.x,-La.y,-La.z),Nm.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),it._frustum.setFromProjectionMatrix(Nm,Q.coordinateSystem,Q.reversedDepth)}if(it.map.isWebGLCubeRenderTarget)s.setRenderTarget(it.map,St),s.clear();else{St===0&&(s.setRenderTarget(it.map),s.clear());let Q=it.getViewport(St);l.set(a.x*Q.x,a.y*Q.y,a.x*Q.z,a.y*Q.w),Z.viewport(l)}n=it.getFrustum(St),P(S,C,Bt,Y,xt,this.type)}it.isPointLightShadow!==!0&&this.type===Xr&&A(it,C),it.needsUpdate=!1}x=this.type,M.needsUpdate=!1,s.setRenderTarget(B,D,H)};function A(R,S){let C=t.update(b);m.defines.VSM_SAMPLES!==R.blurSamples&&(m.defines.VSM_SAMPLES=R.blurSamples,_.defines.VSM_SAMPLES=R.blurSamples,m.needsUpdate=!0,_.needsUpdate=!0),R.mapPass===null?R.mapPass=new Ke(r.x,r.y,{format:us,type:ii}):(R.mapPass.width!==R.map.width||R.mapPass.height!==R.map.height)&&R.mapPass.setSize(R.map.width,R.map.height),m.uniforms.shadow_pass.value=R.map.depthTexture,m.uniforms.resolution.value.set(R.map.width,R.map.height),m.uniforms.radius.value=R.radius,s.setRenderTarget(R.mapPass),s.clear(),s.renderBufferDirect(S,null,C,m,b,null),_.uniforms.shadow_pass.value=R.mapPass.texture,_.uniforms.resolution.value.set(R.map.width,R.map.height),_.uniforms.radius.value=R.radius,s.setRenderTarget(R.map),s.clear(),s.renderBufferDirect(S,null,C,_,b,null)}function I(R,S,C,B){let D=null,H=C.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(H!==void 0)D=H;else if(D=C.isPointLight===!0?u:h,s.localClippingEnabled&&S.clipShadows===!0&&Array.isArray(S.clippingPlanes)&&S.clippingPlanes.length!==0||S.displacementMap&&S.displacementScale!==0||S.alphaMap&&S.alphaTest>0||S.map&&S.alphaTest>0||S.alphaToCoverage===!0){let Z=D.uuid,V=S.uuid,q=d[Z];q===void 0&&(q={},d[Z]=q);let et=q[V];et===void 0&&(et=D.clone(),q[V]=et,S.addEventListener("dispose",O)),D=et}if(D.visible=S.visible,D.wireframe=S.wireframe,B===Xr?D.side=S.shadowSide!==null?S.shadowSide:S.side:D.side=S.shadowSide!==null?S.shadowSide:g[S.side],D.alphaMap=S.alphaMap,D.alphaTest=S.alphaToCoverage===!0?.5:S.alphaTest,D.map=S.map,D.clipShadows=S.clipShadows,D.clippingPlanes=S.clippingPlanes,D.clipIntersection=S.clipIntersection,D.displacementMap=S.displacementMap,D.displacementScale=S.displacementScale,D.displacementBias=S.displacementBias,D.wireframeLinewidth=S.wireframeLinewidth,D.linewidth=S.linewidth,C.isPointLight===!0&&D.isMeshDistanceMaterial===!0){let Z=s.properties.get(D);Z.light=C}return D}function P(R,S,C,B,D,H){if(R.visible===!1)return;if(R.layers.test(D)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&H===Xr)&&(!R.frustumCulled||R.intersectsFrustum(n))){R.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,R.matrixWorld);let q=t.update(R),et=R.material;if(Array.isArray(et)){let Y=q.groups;for(let it=0,tt=Y.length;it<tt;it++){let j=Y[it],ct=et[j.materialIndex];if(ct&&ct.visible){let xt=I(R,ct,B,H);R.onBeforeShadow(s,R,S,C,q,xt,j),s.renderBufferDirect(C,null,q,xt,R,j),R.onAfterShadow(s,R,S,C,q,xt,j)}}}else if(et.visible){let Y=I(R,et,B,H);R.onBeforeShadow(s,R,S,C,q,Y,null),s.renderBufferDirect(C,null,q,Y,R,null),R.onAfterShadow(s,R,S,C,q,Y,null)}}let V=R.children;for(let q=0,et=V.length;q<et;q++)P(V[q],S,C,B,D,H)}function O(R){R.target.removeEventListener("dispose",O);for(let C in d){let B=d[C],D=R.target.uuid;D in B&&(B[D].dispose(),delete B[D])}}}function U1(s,t){function e(){let U=!1,st=new Fe,gt=null,Mt=new Fe(0,0,0,0);return{setMask:function(It){gt!==It&&!U&&(s.colorMask(It,It,It,It),gt=It)},setLocked:function(It){U=It},setClear:function(It,Ot,te,_t,ce){ce===!0&&(It*=_t,Ot*=_t,te*=_t),st.set(It,Ot,te,_t),Mt.equals(st)===!1&&(s.clearColor(It,Ot,te,_t),Mt.copy(st))},reset:function(){U=!1,gt=null,Mt.set(-1,0,0,0)}}}function n(){let U=!1,st=!1,gt=null,Mt=null,It=null;return{setReversed:function(Ot){if(st!==Ot){let te=t.get("EXT_clip_control");Ot?te.clipControlEXT(te.LOWER_LEFT_EXT,te.ZERO_TO_ONE_EXT):te.clipControlEXT(te.LOWER_LEFT_EXT,te.NEGATIVE_ONE_TO_ONE_EXT),st=Ot;let _t=It;It=null,this.setClear(_t)}},getReversed:function(){return st},setTest:function(Ot){Ot?Nt(s.DEPTH_TEST):Yt(s.DEPTH_TEST)},setMask:function(Ot){gt!==Ot&&!U&&(s.depthMask(Ot),gt=Ot)},setFunc:function(Ot){if(st&&(Ot=sm[Ot]),Mt!==Ot){switch(Ot){case Zl:s.depthFunc(s.NEVER);break;case ql:s.depthFunc(s.ALWAYS);break;case Yl:s.depthFunc(s.LESS);break;case Pr:s.depthFunc(s.LEQUAL);break;case Jl:s.depthFunc(s.EQUAL);break;case Kl:s.depthFunc(s.GEQUAL);break;case $l:s.depthFunc(s.GREATER);break;case Ql:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Mt=Ot}},setLocked:function(Ot){U=Ot},setClear:function(Ot){It!==Ot&&(It=Ot,st&&(Ot=1-Ot),s.clearDepth(Ot))},reset:function(){U=!1,gt=null,Mt=null,It=null,st=!1}}}function r(){let U=!1,st=null,gt=null,Mt=null,It=null,Ot=null,te=null,_t=null,ce=null;return{setTest:function(Gt){U||(Gt?Nt(s.STENCIL_TEST):Yt(s.STENCIL_TEST))},setMask:function(Gt){st!==Gt&&!U&&(s.stencilMask(Gt),st=Gt)},setFunc:function(Gt,rt,he){(gt!==Gt||Mt!==rt||It!==he)&&(s.stencilFunc(Gt,rt,he),gt=Gt,Mt=rt,It=he)},setOp:function(Gt,rt,he){(Ot!==Gt||te!==rt||_t!==he)&&(s.stencilOp(Gt,rt,he),Ot=Gt,te=rt,_t=he)},setLocked:function(Gt){U=Gt},setClear:function(Gt){ce!==Gt&&(s.clearStencil(Gt),ce=Gt)},reset:function(){U=!1,st=null,gt=null,Mt=null,It=null,Ot=null,te=null,_t=null,ce=null}}}let a=new e,l=new n,h=new r,u={},d=new WeakMap,p={},g={},m={},_=new WeakMap,y=[],b=null,M=!1,x=null,A=null,I=null,P=null,O=null,R=null,S=null,C=new ie(0,0,0),B=0,D=!1,H=null,Z=null,V=null,q=null,et=null,Y=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),it=!1,tt=0,j=s.getParameter(s.VERSION);j.indexOf("WebGL")!==-1?(tt=parseFloat(/^WebGL (\d)/.exec(j)[1]),it=tt>=1):j.indexOf("OpenGL ES")!==-1&&(tt=parseFloat(/^OpenGL ES (\d)/.exec(j)[1]),it=tt>=2);let ct=null,xt={},St=s.getParameter(s.SCISSOR_BOX),Bt=s.getParameter(s.VIEWPORT),Q=new Fe().fromArray(St),wt=new Fe().fromArray(Bt);function zt(U,st,gt,Mt){let It=new Uint8Array(4),Ot=s.createTexture();s.bindTexture(U,Ot),s.texParameteri(U,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(U,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let te=0;te<gt;te++)U===s.TEXTURE_3D||U===s.TEXTURE_2D_ARRAY?s.texImage3D(st,0,s.RGBA,1,1,Mt,0,s.RGBA,s.UNSIGNED_BYTE,It):s.texImage2D(st+te,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,It);return Ot}let Jt={};Jt[s.TEXTURE_2D]=zt(s.TEXTURE_2D,s.TEXTURE_2D,1),Jt[s.TEXTURE_CUBE_MAP]=zt(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Jt[s.TEXTURE_2D_ARRAY]=zt(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Jt[s.TEXTURE_3D]=zt(s.TEXTURE_3D,s.TEXTURE_3D,1,1),a.setClear(0,0,0,1),l.setClear(1),h.setClear(0),Nt(s.DEPTH_TEST),l.setFunc(Pr),Lt(!1),oe(Vu),Nt(s.CULL_FACE),yt(Hn);function Nt(U){p[U]!==!0&&(s.enable(U),p[U]=!0)}function Yt(U){p[U]!==!1&&(s.disable(U),p[U]=!1)}function Re(U,st){return U===s.FRAMEBUFFER?m[s.DRAW_FRAMEBUFFER]===st&&m[s.READ_FRAMEBUFFER]===st?!1:(s.bindFramebuffer(s.FRAMEBUFFER,st),m[s.DRAW_FRAMEBUFFER]=st,m[s.READ_FRAMEBUFFER]=st,!0):m[U]===st?!1:(s.bindFramebuffer(U,st),m[U]=st,!0)}function Kt(U){return U===s.FRAMEBUFFER&&(U=s.DRAW_FRAMEBUFFER),m[U]||null}function de(U,st){let gt=y,Mt=!1;if(U){gt=_.get(st),gt===void 0&&(gt=[],_.set(st,gt));let It=U.textures;if(gt.length!==It.length||gt[0]!==s.COLOR_ATTACHMENT0){for(let Ot=0,te=It.length;Ot<te;Ot++)gt[Ot]=s.COLOR_ATTACHMENT0+Ot;gt.length=It.length,Mt=!0}}else gt[0]!==s.BACK&&(gt[0]=s.BACK,Mt=!0);Mt&&s.drawBuffers(gt)}function Se(U){return b!==U?(s.useProgram(U),b=U,!0):!1}let ut={[Hs]:s.FUNC_ADD,[Ap]:s.FUNC_SUBTRACT,[Cp]:s.FUNC_REVERSE_SUBTRACT};ut[Pp]=s.MIN,ut[Rp]=s.MAX;let Tt={[Lp]:s.ZERO,[Ip]:s.ONE,[Np]:s.SRC_COLOR,[Xu]:s.SRC_ALPHA,[zp]:s.SRC_ALPHA_SATURATE,[Fp]:s.DST_COLOR,[Op]:s.DST_ALPHA,[Dp]:s.ONE_MINUS_SRC_COLOR,[Zu]:s.ONE_MINUS_SRC_ALPHA,[Bp]:s.ONE_MINUS_DST_COLOR,[Up]:s.ONE_MINUS_DST_ALPHA,[kp]:s.CONSTANT_COLOR,[Gp]:s.ONE_MINUS_CONSTANT_COLOR,[Vp]:s.CONSTANT_ALPHA,[Hp]:s.ONE_MINUS_CONSTANT_ALPHA};function yt(U,st,gt,Mt,It,Ot,te,_t,ce,Gt){if(U===Hn){M===!0&&(Yt(s.BLEND),M=!1);return}if(M===!1&&(Nt(s.BLEND),M=!0),U!==Ep){if(U!==x||Gt!==D){if((A!==Hs||O!==Hs)&&(s.blendEquation(s.FUNC_ADD),A=Hs,O=Hs),Gt)switch(U){case Zr:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Vs:s.blendFunc(s.ONE,s.ONE);break;case Hu:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Wu:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:ee("WebGLState: Invalid blending: ",U);break}else switch(U){case Zr:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Vs:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case Hu:ee("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Wu:ee("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ee("WebGLState: Invalid blending: ",U);break}I=null,P=null,R=null,S=null,C.set(0,0,0),B=0,x=U,D=Gt}return}It=It||st,Ot=Ot||gt,te=te||Mt,(st!==A||It!==O)&&(s.blendEquationSeparate(ut[st],ut[It]),A=st,O=It),(gt!==I||Mt!==P||Ot!==R||te!==S)&&(s.blendFuncSeparate(Tt[gt],Tt[Mt],Tt[Ot],Tt[te]),I=gt,P=Mt,R=Ot,S=te),(_t.equals(C)===!1||ce!==B)&&(s.blendColor(_t.r,_t.g,_t.b,ce),C.copy(_t),B=ce),x=U,D=!1}function Xt(U,st){U.side===Oi?Yt(s.CULL_FACE):Nt(s.CULL_FACE);let gt=U.side===ui;st&&(gt=!gt),Lt(gt),U.blending===Zr&&U.transparent===!1?yt(Hn):yt(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),l.setFunc(U.depthFunc),l.setTest(U.depthTest),l.setMask(U.depthWrite),a.setMask(U.colorWrite);let Mt=U.stencilWrite;h.setTest(Mt),Mt&&(h.setMask(U.stencilWriteMask),h.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),h.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),fe(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?Nt(s.SAMPLE_ALPHA_TO_COVERAGE):Yt(s.SAMPLE_ALPHA_TO_COVERAGE)}function Lt(U){H!==U&&(U?s.frontFace(s.CW):s.frontFace(s.CCW),H=U)}function oe(U){U!==bp?(Nt(s.CULL_FACE),U!==Z&&(U===Vu?s.cullFace(s.BACK):U===wp?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Yt(s.CULL_FACE),Z=U}function qt(U){U!==V&&(it&&s.lineWidth(U),V=U)}function fe(U,st,gt){U?(Nt(s.POLYGON_OFFSET_FILL),(q!==st||et!==gt)&&(q=st,et=gt,l.getReversed()&&(st=-st,gt=-gt),s.polygonOffset(st,gt))):Yt(s.POLYGON_OFFSET_FILL)}function xe(U){U?Nt(s.SCISSOR_TEST):Yt(s.SCISSOR_TEST)}function Te(U){U===void 0&&(U=s.TEXTURE0+Y-1),ct!==U&&(s.activeTexture(U),ct=U)}function G(U,st,gt){gt===void 0&&(ct===null?gt=s.TEXTURE0+Y-1:gt=ct);let Mt=xt[gt];Mt===void 0&&(Mt={type:void 0,texture:void 0},xt[gt]=Mt),(Mt.type!==U||Mt.texture!==st)&&(ct!==gt&&(s.activeTexture(gt),ct=gt),s.bindTexture(U,st||Jt[U]),Mt.type=U,Mt.texture=st)}function Ve(){let U=xt[ct];U!==void 0&&U.type!==void 0&&(s.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function pe(){try{s.compressedTexImage2D(...arguments)}catch(U){ee("WebGLState:",U)}}function Ie(){try{s.compressedTexImage3D(...arguments)}catch(U){ee("WebGLState:",U)}}function Et(){try{s.texSubImage2D(...arguments)}catch(U){ee("WebGLState:",U)}}function ze(){try{s.texSubImage3D(...arguments)}catch(U){ee("WebGLState:",U)}}function $t(){try{s.compressedTexSubImage2D(...arguments)}catch(U){ee("WebGLState:",U)}}function ne(){try{s.compressedTexSubImage3D(...arguments)}catch(U){ee("WebGLState:",U)}}function N(){try{s.texStorage2D(...arguments)}catch(U){ee("WebGLState:",U)}}function w(){try{s.texStorage3D(...arguments)}catch(U){ee("WebGLState:",U)}}function J(){try{s.texImage2D(...arguments)}catch(U){ee("WebGLState:",U)}}function pt(){try{s.texImage3D(...arguments)}catch(U){ee("WebGLState:",U)}}function ht(U){return g[U]!==void 0?g[U]:s.getParameter(U)}function At(U,st){g[U]!==st&&(s.pixelStorei(U,st),g[U]=st)}function Rt(U){Q.equals(U)===!1&&(s.scissor(U.x,U.y,U.z,U.w),Q.copy(U))}function ot(U){wt.equals(U)===!1&&(s.viewport(U.x,U.y,U.z,U.w),wt.copy(U))}function lt(U,st){let gt=d.get(st);gt===void 0&&(gt=new WeakMap,d.set(st,gt));let Mt=gt.get(U);Mt===void 0&&(Mt=s.getUniformBlockIndex(st,U.name),s.uniformBlockBinding(st,Mt,Mt),gt.set(U,Mt))}function Ct(U,st,gt){let It=d.get(st).get(U);u[It]!==gt&&(s.bindBufferBase(s.UNIFORM_BUFFER,It,gt),u[It]=gt)}function Zt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),l.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),p={},g={},ct=null,xt={},m={},u={},_=new WeakMap,y=[],b=null,M=!1,x=null,A=null,I=null,P=null,O=null,R=null,S=null,C=new ie(0,0,0),B=0,D=!1,H=null,Z=null,V=null,q=null,et=null,Q.set(0,0,s.canvas.width,s.canvas.height),wt.set(0,0,s.canvas.width,s.canvas.height),a.reset(),l.reset(),h.reset()}return{buffers:{color:a,depth:l,stencil:h},enable:Nt,disable:Yt,bindFramebuffer:Re,getBoundFramebuffer:Kt,drawBuffers:de,useProgram:Se,setBlending:yt,setMaterial:Xt,setFlipSided:Lt,setCullFace:oe,setLineWidth:qt,setPolygonOffset:fe,setScissorTest:xe,activeTexture:Te,bindTexture:G,unbindTexture:Ve,compressedTexImage2D:pe,compressedTexImage3D:Ie,texImage2D:J,texImage3D:pt,pixelStorei:At,getParameter:ht,updateUBOMapping:lt,uniformBlockBinding:Ct,texStorage2D:N,texStorage3D:w,texSubImage2D:Et,texSubImage3D:ze,compressedTexSubImage2D:$t,compressedTexSubImage3D:ne,scissor:Rt,viewport:ot,reset:Zt}}function F1(s,t,e,n,r,a,l){let h=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,u=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),d=new mt,p=new WeakMap,g=new Set,m,_=new WeakMap,y=new Set,b=new FinalizationRegistry(N=>y.delete(N)),M=!1;try{M=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(N,w){return M?new OffscreenCanvas(N,w):Bo("canvas")}function A(N,w,J){let pt=1,ht=ne(N);if((ht.width>J||ht.height>J)&&(pt=J/Math.max(ht.width,ht.height)),pt<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){let At=Math.floor(pt*ht.width),Rt=Math.floor(pt*ht.height);m===void 0&&(m=x(At,Rt));let ot=w?x(At,Rt):m;return ot.width=At,ot.height=Rt,ot.getContext("2d").drawImage(N,0,0,At,Rt),se("WebGLRenderer: Texture has been resized from ("+ht.width+"x"+ht.height+") to ("+At+"x"+Rt+")."),ot}else return"data"in N&&se("WebGLRenderer: Image in DataTexture is too big ("+ht.width+"x"+ht.height+")."),N;return N}function I(N){return N.type===Ui&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:N.generateMipmaps}function P(N){s.generateMipmap(N)}function O(N){return N.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?s.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function R(N,w,J,pt,ht,At=!1){if(N!==null){if(s[N]!==void 0)return s[N];se("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let Rt;pt&&(Rt=t.get("EXT_texture_norm16"),Rt||se("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ot=w;if(w===s.RED&&(J===s.FLOAT&&(ot=s.R32F),J===s.HALF_FLOAT&&(ot=s.R16F),J===s.UNSIGNED_BYTE&&(ot=s.R8),J===s.UNSIGNED_SHORT&&Rt&&(ot=Rt.R16_EXT),J===s.SHORT&&Rt&&(ot=Rt.R16_SNORM_EXT)),w===s.RED_INTEGER&&(J===s.UNSIGNED_BYTE&&(ot=s.R8UI),J===s.UNSIGNED_SHORT&&(ot=s.R16UI),J===s.UNSIGNED_INT&&(ot=s.R32UI),J===s.BYTE&&(ot=s.R8I),J===s.SHORT&&(ot=s.R16I),J===s.INT&&(ot=s.R32I)),w===s.RG&&(J===s.FLOAT&&(ot=s.RG32F),J===s.HALF_FLOAT&&(ot=s.RG16F),J===s.UNSIGNED_BYTE&&(ot=s.RG8),J===s.UNSIGNED_SHORT&&Rt&&(ot=Rt.RG16_EXT),J===s.SHORT&&Rt&&(ot=Rt.RG16_SNORM_EXT)),w===s.RG_INTEGER&&(J===s.UNSIGNED_BYTE&&(ot=s.RG8UI),J===s.UNSIGNED_SHORT&&(ot=s.RG16UI),J===s.UNSIGNED_INT&&(ot=s.RG32UI),J===s.BYTE&&(ot=s.RG8I),J===s.SHORT&&(ot=s.RG16I),J===s.INT&&(ot=s.RG32I)),w===s.RGB_INTEGER&&(J===s.UNSIGNED_BYTE&&(ot=s.RGB8UI),J===s.UNSIGNED_SHORT&&(ot=s.RGB16UI),J===s.UNSIGNED_INT&&(ot=s.RGB32UI),J===s.BYTE&&(ot=s.RGB8I),J===s.SHORT&&(ot=s.RGB16I),J===s.INT&&(ot=s.RGB32I)),w===s.RGBA_INTEGER&&(J===s.UNSIGNED_BYTE&&(ot=s.RGBA8UI),J===s.UNSIGNED_SHORT&&(ot=s.RGBA16UI),J===s.UNSIGNED_INT&&(ot=s.RGBA32UI),J===s.BYTE&&(ot=s.RGBA8I),J===s.SHORT&&(ot=s.RGBA16I),J===s.INT&&(ot=s.RGBA32I)),w===s.RGB&&(J===s.UNSIGNED_SHORT&&Rt&&(ot=Rt.RGB16_EXT),J===s.SHORT&&Rt&&(ot=Rt.RGB16_SNORM_EXT),J===s.UNSIGNED_INT_5_9_9_9_REV&&(ot=s.RGB9_E5),J===s.UNSIGNED_INT_10F_11F_11F_REV&&(ot=s.R11F_G11F_B10F)),w===s.RGBA){let lt=At?Fo:Me.getTransfer(ht);J===s.FLOAT&&(ot=s.RGBA32F),J===s.HALF_FLOAT&&(ot=s.RGBA16F),J===s.UNSIGNED_BYTE&&(ot=lt===Ce?s.SRGB8_ALPHA8:s.RGBA8),J===s.UNSIGNED_SHORT&&Rt&&(ot=Rt.RGBA16_EXT),J===s.SHORT&&Rt&&(ot=Rt.RGBA16_SNORM_EXT),J===s.UNSIGNED_SHORT_4_4_4_4&&(ot=s.RGBA4),J===s.UNSIGNED_SHORT_5_5_5_1&&(ot=s.RGB5_A1)}return(ot===s.R16F||ot===s.R32F||ot===s.RG16F||ot===s.RG32F||ot===s.RGBA16F||ot===s.RGBA32F)&&t.get("EXT_color_buffer_float"),ot}function S(N,w){let J;return N?w===null||w===rn||w===Zs?J=s.DEPTH24_STENCIL8:w===Ui?J=s.DEPTH32F_STENCIL8:w===qr&&(J=s.DEPTH24_STENCIL8,se("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===rn||w===Zs?J=s.DEPTH_COMPONENT24:w===Ui?J=s.DEPTH_COMPONENT32F:w===qr&&(J=s.DEPTH_COMPONENT16),J}function C(N,w){return I(N)===!0||N.isFramebufferTexture&&N.minFilter!==Ze&&N.minFilter!==xi?Math.log2(Math.max(w.width,w.height))+1:N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?w.mipmaps.length:1}function B(N){let w=new WeakRef(N);n.get(N).__ref=w,y.add(w),b.register(N,w,w)}function D(N){let w=n.get(N).__ref;w!==void 0&&(y.delete(w),b.unregister(w))}function H(N){V(N.target)}function Z(N){q(N.target)}function V(N){N.removeEventListener("dispose",H),D(N),Y(N),N.isVideoTexture&&p.delete(N),N.isHTMLTexture&&g.delete(N)}function q(N){N.removeEventListener("dispose",Z),D(N),tt(N)}function et(){for(let N of y){let w=N.deref();w!==void 0&&(w.isRenderTarget===!0?q(w):V(w))}y.clear(),g.clear()}function Y(N){let w=n.get(N);if(w.__webglInit===void 0)return;let J=N.source,pt=_.get(J);if(pt){let ht=pt[w.__cacheKey];ht.usedTimes--,ht.usedTimes===0&&it(N),Object.keys(pt).length===0&&_.delete(J)}n.remove(N)}function it(N){let w=n.get(N);s.deleteTexture(w.__webglTexture);let J=N.source,pt=_.get(J);delete pt[w.__cacheKey],l.memory.textures--}function tt(N){let w=n.get(N);w.__depthDisposeCallback&&w.__depthDisposeCallback();let J=N.depthTexture;if(J&&J.renderTarget===N&&V(J),N.isWebGLCubeRenderTarget)for(let ht=0;ht<6;ht++){if(Array.isArray(w.__webglFramebuffer[ht]))for(let At=0;At<w.__webglFramebuffer[ht].length;At++)s.deleteFramebuffer(w.__webglFramebuffer[ht][At]);else s.deleteFramebuffer(w.__webglFramebuffer[ht]);w.__webglDepthbuffer&&s.deleteRenderbuffer(w.__webglDepthbuffer[ht])}else{if(Array.isArray(w.__webglFramebuffer))for(let ht=0;ht<w.__webglFramebuffer.length;ht++)s.deleteFramebuffer(w.__webglFramebuffer[ht]);else s.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&s.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&s.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let ht=0;ht<w.__webglColorRenderbuffer.length;ht++)w.__webglColorRenderbuffer[ht]&&s.deleteRenderbuffer(w.__webglColorRenderbuffer[ht]);w.__webglDepthRenderbuffer&&s.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let pt=N.textures;for(let ht=0,At=pt.length;ht<At;ht++){let Rt=n.get(pt[ht]);Rt.__webglTexture&&(s.deleteTexture(Rt.__webglTexture),l.memory.textures--),n.remove(pt[ht])}n.remove(N)}let j=0;function ct(){j=0}function xt(){return j}function St(N){j=N}function Bt(){let N=j;return N>=r.maxTextures&&se("WebGLTextures: Trying to use "+(N+1)+" texture units while this GPU supports only "+r.maxTextures),j+=1,N}function Q(N){let w=[];return w.push(N.wrapS),w.push(N.wrapT),w.push(N.wrapR||0),w.push(N.magFilter),w.push(N.minFilter),w.push(N.anisotropy),w.push(N.internalFormat),w.push(N.format),w.push(N.type),w.push(N.generateMipmaps),w.push(N.mipmapsAutoUpdate),w.push(N.premultiplyAlpha),w.push(N.flipY),w.push(N.unpackAlignment),w.push(N.colorSpace),w.join()}function wt(N,w){let J=n.get(N);if(N.isVideoTexture&&ze(N),N.isRenderTargetTexture===!1&&N.isExternalTexture!==!0&&N.version>0&&J.__version!==N.version){let pt=N.image;if(pt===null)se("WebGLRenderer: Texture marked for update but no image data found.");else if(pt.complete===!1)se("WebGLRenderer: Texture marked for update but image is incomplete");else{yt(J,N,w);return}}else N.isExternalTexture&&(J.__webglTexture=N.sourceTexture?N.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,J.__webglTexture,s.TEXTURE0+w)}function zt(N,w){let J=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&J.__version!==N.version){yt(J,N,w);return}else N.isExternalTexture&&(J.__webglTexture=N.sourceTexture?N.sourceTexture:null);e.bindTexture(s.TEXTURE_2D_ARRAY,J.__webglTexture,s.TEXTURE0+w)}function Jt(N,w){let J=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&J.__version!==N.version){yt(J,N,w);return}e.bindTexture(s.TEXTURE_3D,J.__webglTexture,s.TEXTURE0+w)}function Nt(N,w){let J=n.get(N);if(N.version>0&&J.__version!==N.version){Xt(J,N,w);return}e.bindTexture(s.TEXTURE_CUBE_MAP,J.__webglTexture,s.TEXTURE0+w)}let Yt={[jl]:s.REPEAT,[pn]:s.CLAMP_TO_EDGE,[tc]:s.MIRRORED_REPEAT},Re={[Ze]:s.NEAREST,[Ac]:s.NEAREST_MIPMAP_NEAREST,[Ju]:s.NEAREST_MIPMAP_LINEAR,[xi]:s.LINEAR,[Zp]:s.LINEAR_MIPMAP_NEAREST,[Xs]:s.LINEAR_MIPMAP_LINEAR},Kt={[Kp]:s.NEVER,[sd]:s.ALWAYS,[$p]:s.LESS,[id]:s.LEQUAL,[Qp]:s.EQUAL,[nd]:s.GEQUAL,[jp]:s.GREATER,[tm]:s.NOTEQUAL};function de(N,w){let J=w.magFilter,pt=w.minFilter;if(w.type===Ui&&w.format!==gn&&w.format!==Mn&&t.has("OES_texture_float_linear")===!1&&((J!==Ze||pt!==Ze&&pt!==Ac)&&mn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),J=Ze,pt=pt!==Ze&&pt!==xi&&w.mipmaps.length>0?Ac:Ze),s.texParameteri(N,s.TEXTURE_WRAP_S,Yt[w.wrapS]),s.texParameteri(N,s.TEXTURE_WRAP_T,Yt[w.wrapT]),(N===s.TEXTURE_3D||N===s.TEXTURE_2D_ARRAY)&&s.texParameteri(N,s.TEXTURE_WRAP_R,Yt[w.wrapR]),s.texParameteri(N,s.TEXTURE_MAG_FILTER,Re[J]),s.texParameteri(N,s.TEXTURE_MIN_FILTER,Re[pt]),w.compareFunction&&(s.texParameteri(N,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(N,s.TEXTURE_COMPARE_FUNC,Kt[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Ze||w.minFilter!==Ju&&w.minFilter!==Xs||w.type===Ui&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let ht=t.get("EXT_texture_filter_anisotropic");s.texParameterf(N,ht.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,r.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function Se(N,w){let J=!1;N.__webglInit===void 0&&(N.__webglInit=!0,w.addEventListener("dispose",H),B(w));let pt=w.source,ht=_.get(pt);ht===void 0&&(ht={},_.set(pt,ht));let At=Q(w);if(At!==N.__cacheKey){ht[At]===void 0&&(ht[At]={texture:s.createTexture(),usedTimes:0},l.memory.textures++,J=!0),ht[At].usedTimes++;let Rt=ht[N.__cacheKey];Rt!==void 0&&(ht[N.__cacheKey].usedTimes--,Rt.usedTimes===0&&it(w)),N.__cacheKey=At,N.__webglTexture=ht[At].texture}return J}function ut(N,w,J){return Math.floor(Math.floor(N/J)/w)}function Tt(N,w,J,pt){let At=N.updateRanges;if(At.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,w.width,w.height,J,pt,w.data);else{At.sort((Zt,U)=>Zt.start-U.start);let Rt=0;for(let Zt=1;Zt<At.length;Zt++){let U=At[Rt],st=At[Zt],gt=U.start+U.count,Mt=ut(st.start,w.width,4),It=ut(U.start,w.width,4);st.start<=gt+1&&Mt===It&&ut(st.start+st.count-1,w.width,4)===Mt?U.count=Math.max(U.count,st.start+st.count-U.start):(++Rt,At[Rt]=st)}At.length=Rt+1;let ot=e.getParameter(s.UNPACK_ROW_LENGTH),lt=e.getParameter(s.UNPACK_SKIP_PIXELS),Ct=e.getParameter(s.UNPACK_SKIP_ROWS);e.pixelStorei(s.UNPACK_ROW_LENGTH,w.width);for(let Zt=0,U=At.length;Zt<U;Zt++){let st=At[Zt],gt=Math.floor(st.start/4),Mt=Math.ceil(st.count/4),It=gt%w.width,Ot=Math.floor(gt/w.width),te=Mt,_t=1;e.pixelStorei(s.UNPACK_SKIP_PIXELS,It),e.pixelStorei(s.UNPACK_SKIP_ROWS,Ot),e.texSubImage2D(s.TEXTURE_2D,0,It,Ot,te,_t,J,pt,w.data)}N.clearUpdateRanges(),e.pixelStorei(s.UNPACK_ROW_LENGTH,ot),e.pixelStorei(s.UNPACK_SKIP_PIXELS,lt),e.pixelStorei(s.UNPACK_SKIP_ROWS,Ct)}}function yt(N,w,J){let pt=s.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(pt=s.TEXTURE_2D_ARRAY),w.isData3DTexture&&(pt=s.TEXTURE_3D);let ht=Se(N,w),At=w.source;e.bindTexture(pt,N.__webglTexture,s.TEXTURE0+J);let Rt=n.get(At);if(At.version!==Rt.__version||ht===!0){if(e.activeTexture(s.TEXTURE0+J),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){let _t=Me.getPrimaries(Me.workingColorSpace),ce=w.colorSpace===Xn?null:Me.getPrimaries(w.colorSpace),Gt=w.colorSpace===Xn||_t===ce?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Gt)}e.pixelStorei(s.UNPACK_ALIGNMENT,w.unpackAlignment);let lt=A(w.image,!1,r.maxTextureSize);lt=$t(w,lt);let Ct=a.convert(w.format,w.colorSpace),Zt=a.convert(w.type),U=R(w.internalFormat,Ct,Zt,w.normalized,w.colorSpace,w.isVideoTexture);de(pt,w);let st,gt=w.mipmaps,Mt=w.isVideoTexture!==!0,It=Rt.__version===void 0||ht===!0,Ot=At.dataReady,te=C(w,lt);if(w.isDepthTexture)U=S(w.format===Mn,w.type),It&&(Mt?e.texStorage2D(s.TEXTURE_2D,1,U,lt.width,lt.height):e.texImage2D(s.TEXTURE_2D,0,U,lt.width,lt.height,0,Ct,Zt,null));else if(w.isDataTexture)if(gt.length>0){Mt&&It&&e.texStorage2D(s.TEXTURE_2D,te,U,gt[0].width,gt[0].height);for(let _t=0,ce=gt.length;_t<ce;_t++)st=gt[_t],Mt?Ot&&e.texSubImage2D(s.TEXTURE_2D,_t,0,0,st.width,st.height,Ct,Zt,st.data):e.texImage2D(s.TEXTURE_2D,_t,U,st.width,st.height,0,Ct,Zt,st.data);w.generateMipmaps=!1}else Mt?(It&&e.texStorage2D(s.TEXTURE_2D,te,U,lt.width,lt.height),Ot&&Tt(w,lt,Ct,Zt)):e.texImage2D(s.TEXTURE_2D,0,U,lt.width,lt.height,0,Ct,Zt,lt.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){Mt&&It&&e.texStorage3D(s.TEXTURE_2D_ARRAY,te,U,gt[0].width,gt[0].height,lt.depth);for(let _t=0,ce=gt.length;_t<ce;_t++)if(st=gt[_t],w.format!==on)if(Ct!==null)if(Mt){if(Ot)if(w.layerUpdates.size>0){let Gt=pd(st.width,st.height,w.format,w.type);for(let rt of w.layerUpdates){let he=st.data.subarray(rt*Gt/st.data.BYTES_PER_ELEMENT,(rt+1)*Gt/st.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,_t,0,0,rt,st.width,st.height,1,Ct,he)}}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,_t,0,0,0,st.width,st.height,lt.depth,Ct,st.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,_t,U,st.width,st.height,lt.depth,0,st.data,0,0);else se("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Mt?Ot&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,_t,0,0,0,st.width,st.height,lt.depth,Ct,Zt,st.data):e.texImage3D(s.TEXTURE_2D_ARRAY,_t,U,st.width,st.height,lt.depth,0,Ct,Zt,st.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{Mt&&It&&e.texStorage2D(s.TEXTURE_2D,te,U,gt[0].width,gt[0].height);for(let _t=0,ce=gt.length;_t<ce;_t++)st=gt[_t],w.format!==on?Ct!==null?Mt?Ot&&e.compressedTexSubImage2D(s.TEXTURE_2D,_t,0,0,st.width,st.height,Ct,st.data):e.compressedTexImage2D(s.TEXTURE_2D,_t,U,st.width,st.height,0,st.data):se("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Mt?Ot&&e.texSubImage2D(s.TEXTURE_2D,_t,0,0,st.width,st.height,Ct,Zt,st.data):e.texImage2D(s.TEXTURE_2D,_t,U,st.width,st.height,0,Ct,Zt,st.data)}else if(w.isDataArrayTexture)if(Mt){if(It&&e.texStorage3D(s.TEXTURE_2D_ARRAY,te,U,lt.width,lt.height,lt.depth),Ot)if(w.layerUpdates.size>0){let _t=pd(lt.width,lt.height,w.format,w.type);for(let ce of w.layerUpdates){let Gt=lt.data.subarray(ce*_t/lt.data.BYTES_PER_ELEMENT,(ce+1)*_t/lt.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,ce,lt.width,lt.height,1,Ct,Zt,Gt)}w.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,lt.width,lt.height,lt.depth,Ct,Zt,lt.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,U,lt.width,lt.height,lt.depth,0,Ct,Zt,lt.data);else if(w.isData3DTexture)Mt?(It&&e.texStorage3D(s.TEXTURE_3D,te,U,lt.width,lt.height,lt.depth),Ot&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,lt.width,lt.height,lt.depth,Ct,Zt,lt.data)):e.texImage3D(s.TEXTURE_3D,0,U,lt.width,lt.height,lt.depth,0,Ct,Zt,lt.data);else if(w.isFramebufferTexture){if(It)if(Mt)e.texStorage2D(s.TEXTURE_2D,te,U,lt.width,lt.height);else{let _t=lt.width,ce=lt.height;for(let Gt=0;Gt<te;Gt++)e.texImage2D(s.TEXTURE_2D,Gt,U,_t,ce,0,Ct,Zt,null),_t>>=1,ce>>=1}}else if(w.isHTMLTexture){if(typeof s.texElementSubImage2D=="function"){let _t=s.canvas;if(_t.getAttribute("content")!=="drawable"&&_t.setAttribute("content","drawable"),lt.hasAttribute("drawable")||lt.setAttribute("drawable",""),lt.parentNode!==_t){_t.appendChild(lt),g.add(w),_t.onpaint=he=>{let He=he.changedElements;for(let bi of g)He.includes(bi.image)&&(bi.needsUpdate=!0)},_t.requestPaint();return}let ce;try{ce=_t.getElementImageDefaultSize(lt)}catch(he){if(he.name!=="InvalidStateError")throw he;_t.requestPaint();return}let Gt=Math.ceil(ce.width),rt=Math.ceil(ce.height);if(Gt===0||rt===0)return;(It||N.__width!==Gt||N.__height!==rt)&&(e.texImage2D(s.TEXTURE_2D,0,s.RGBA8,Gt,rt,0,s.RGBA,s.UNSIGNED_BYTE,null),N.__width=Gt,N.__height=rt),s.texElementSubImage2D(s.TEXTURE_2D,0,0,0,lt,{width:Gt,height:rt}),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(gt.length>0){if(Mt&&It){let _t=ne(gt[0]);e.texStorage2D(s.TEXTURE_2D,te,U,_t.width,_t.height)}for(let _t=0,ce=gt.length;_t<ce;_t++)st=gt[_t],Mt?Ot&&e.texSubImage2D(s.TEXTURE_2D,_t,0,0,Ct,Zt,st):e.texImage2D(s.TEXTURE_2D,_t,U,Ct,Zt,st);w.generateMipmaps=!1}else if(Mt){if(It){let _t=ne(lt);e.texStorage2D(s.TEXTURE_2D,te,U,_t.width,_t.height)}Ot&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,Ct,Zt,lt)}else e.texImage2D(s.TEXTURE_2D,0,U,Ct,Zt,lt);I(w)&&w.mipmapsAutoUpdate===!0&&P(pt),Rt.__version=At.version,w.onUpdate&&w.onUpdate(w)}N.__version=w.version}function Xt(N,w,J){if(w.image.length!==6)return;let pt=Se(N,w),ht=w.source;e.bindTexture(s.TEXTURE_CUBE_MAP,N.__webglTexture,s.TEXTURE0+J);let At=n.get(ht);if(ht.version!==At.__version||pt===!0){e.activeTexture(s.TEXTURE0+J);let Rt=Me.getPrimaries(Me.workingColorSpace),ot=w.colorSpace===Xn?null:Me.getPrimaries(w.colorSpace),lt=w.colorSpace===Xn||Rt===ot?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(s.UNPACK_ALIGNMENT,w.unpackAlignment),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,lt);let Ct=w.isCompressedTexture||w.image[0].isCompressedTexture,Zt=w.image[0]&&w.image[0].isDataTexture,U=[];for(let rt=0;rt<6;rt++)!Ct&&!Zt?U[rt]=A(w.image[rt],!0,r.maxCubemapSize):U[rt]=Zt?w.image[rt].image:w.image[rt],U[rt]=$t(w,U[rt]);let st=U[0],gt=a.convert(w.format,w.colorSpace),Mt=a.convert(w.type),It=R(w.internalFormat,gt,Mt,w.normalized,w.colorSpace),Ot=w.isVideoTexture!==!0,te=At.__version===void 0||pt===!0,_t=ht.dataReady,ce=C(w,st);de(s.TEXTURE_CUBE_MAP,w);let Gt;if(w.isDepthTexture){if(It=S(w.format===Mn,w.type),te)if(Ot)e.texStorage2D(s.TEXTURE_CUBE_MAP,1,It,st.width,st.height);else for(let rt=0;rt<6;rt++)e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,It,st.width,st.height,0,gt,Mt,null)}else if(Ct){Ot&&te&&e.texStorage2D(s.TEXTURE_CUBE_MAP,ce,It,st.width,st.height);for(let rt=0;rt<6;rt++){Gt=U[rt].mipmaps;for(let he=0;he<Gt.length;he++){let He=Gt[he];w.format!==on?gt!==null?Ot?_t&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+rt,he,0,0,He.width,He.height,gt,He.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+rt,he,It,He.width,He.height,0,He.data):se("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ot?_t&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+rt,he,0,0,He.width,He.height,gt,Mt,He.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+rt,he,It,He.width,He.height,0,gt,Mt,He.data)}}}else{if(Gt=w.mipmaps,Ot&&te){Gt.length>0&&ce++;let rt=ne(U[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,ce,It,rt.width,rt.height)}for(let rt=0;rt<6;rt++)if(Zt){Ot?_t&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,0,0,U[rt].width,U[rt].height,gt,Mt,U[rt].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,It,U[rt].width,U[rt].height,0,gt,Mt,U[rt].data);for(let he=0;he<Gt.length;he++){let bi=Gt[he].image[rt].image;Ot?_t&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+rt,he+1,0,0,bi.width,bi.height,gt,Mt,bi.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+rt,he+1,It,bi.width,bi.height,0,gt,Mt,bi.data)}}else{Ot?_t&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,0,0,gt,Mt,U[rt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,It,gt,Mt,U[rt]);for(let he=0;he<Gt.length;he++){let He=Gt[he];Ot?_t&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+rt,he+1,0,0,gt,Mt,He.image[rt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+rt,he+1,It,gt,Mt,He.image[rt])}}}I(w)&&w.mipmapsAutoUpdate===!0&&P(s.TEXTURE_CUBE_MAP),At.__version=ht.version,w.onUpdate&&w.onUpdate(w)}N.__version=w.version}function Lt(N,w,J,pt,ht,At){let Rt=a.convert(J.format,J.colorSpace),ot=a.convert(J.type),lt=R(J.internalFormat,Rt,ot,J.normalized,J.colorSpace),Ct=n.get(w),Zt=n.get(J);if(Zt.__renderTarget=w,!Ct.__hasExternalTextures){let U=Math.max(1,w.width>>At),st=Math.max(1,w.height>>At);ht===s.TEXTURE_3D||ht===s.TEXTURE_2D_ARRAY?e.texImage3D(ht,At,lt,U,st,w.depth,0,Rt,ot,null):e.texImage2D(ht,At,lt,U,st,0,Rt,ot,null)}e.bindFramebuffer(s.FRAMEBUFFER,N),Et(w)?h.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,pt,ht,Zt.__webglTexture,0,Ie(w)):(ht===s.TEXTURE_2D||ht>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&ht<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,pt,ht,Zt.__webglTexture,At),e.bindFramebuffer(s.FRAMEBUFFER,null)}function oe(N,w,J){if(s.bindRenderbuffer(s.RENDERBUFFER,N),w.depthBuffer){let pt=w.depthTexture,ht=pt&&pt.isDepthTexture?pt.type:null,At=S(w.stencilBuffer,ht),Rt=w.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;Et(w)?h.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Ie(w),At,w.width,w.height):J?s.renderbufferStorageMultisample(s.RENDERBUFFER,Ie(w),At,w.width,w.height):s.renderbufferStorage(s.RENDERBUFFER,At,w.width,w.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Rt,s.RENDERBUFFER,N)}else{let pt=w.textures;for(let ht=0;ht<pt.length;ht++){let At=pt[ht],Rt=a.convert(At.format,At.colorSpace),ot=a.convert(At.type),lt=R(At.internalFormat,Rt,ot,At.normalized,At.colorSpace);Et(w)?h.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Ie(w),lt,w.width,w.height):J?s.renderbufferStorageMultisample(s.RENDERBUFFER,Ie(w),lt,w.width,w.height):s.renderbufferStorage(s.RENDERBUFFER,lt,w.width,w.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function qt(N,w,J){let pt=w.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(s.FRAMEBUFFER,N),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ht=n.get(w.depthTexture);ht.__renderTarget=w;let At=pt?w.depthTexture.image[0]:w.depthTexture.image;(!ht.__webglTexture||At.width!==w.width||At.height!==w.height)&&(At.width=w.width,At.height=w.height,w.depthTexture.needsUpdate=!0),pt?Nt(w.depthTexture,0):wt(w.depthTexture,0);let Rt=ht.__webglTexture,ot=Ie(w),lt=pt?s.TEXTURE_CUBE_MAP_POSITIVE_X+J:s.TEXTURE_2D,Ct=w.depthTexture.format===Mn?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(w.depthTexture.format===gn)Et(w)?h.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Ct,lt,Rt,0,ot):s.framebufferTexture2D(s.FRAMEBUFFER,Ct,lt,Rt,0);else if(w.depthTexture.format===Mn)Et(w)?h.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Ct,lt,Rt,0,ot):s.framebufferTexture2D(s.FRAMEBUFFER,Ct,lt,Rt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function fe(N){let w=n.get(N),J=N.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==N.depthTexture){let pt=N.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),pt){let ht=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,pt.removeEventListener("dispose",ht)};pt.addEventListener("dispose",ht),w.__depthDisposeCallback=ht}w.__boundDepthTexture=pt}if(N.depthTexture&&!w.__autoAllocateDepthBuffer)if(J)for(let pt=0;pt<6;pt++)qt(w.__webglFramebuffer[pt],N,pt);else N.texture.mipmaps.length>0?qt(w.__webglFramebuffer[0],N,0):qt(w.__webglFramebuffer,N,0);else if(J){w.__webglDepthbuffer=[];for(let pt=0;pt<6;pt++)if(e.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer[pt]),w.__webglDepthbuffer[pt]===void 0)w.__webglDepthbuffer[pt]=s.createRenderbuffer(),oe(w.__webglDepthbuffer[pt],N,!1);else{let ht=N.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,At=w.__webglDepthbuffer[pt];s.bindRenderbuffer(s.RENDERBUFFER,At),s.framebufferRenderbuffer(s.FRAMEBUFFER,ht,s.RENDERBUFFER,At)}}else if(N.texture.mipmaps.length>0?e.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=s.createRenderbuffer(),oe(w.__webglDepthbuffer,N,!1);else{let ht=N.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,At=w.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,At),s.framebufferRenderbuffer(s.FRAMEBUFFER,ht,s.RENDERBUFFER,At)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function xe(N,w,J){let pt=n.get(N);w!==void 0&&Lt(pt.__webglFramebuffer,N,N.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),J!==void 0&&fe(N)}function Te(N){let w=N.texture,J=n.get(N),pt=n.get(w);N.addEventListener("dispose",Z),B(N);let ht=N.textures,At=N.isWebGLCubeRenderTarget===!0,Rt=ht.length>1;if(Rt||(pt.__webglTexture===void 0&&(pt.__webglTexture=s.createTexture()),pt.__version=w.version,l.memory.textures++),At){J.__webglFramebuffer=[];for(let ot=0;ot<6;ot++)if(w.mipmaps.length>0){J.__webglFramebuffer[ot]=[];for(let lt=0;lt<w.mipmaps.length;lt++)J.__webglFramebuffer[ot][lt]=s.createFramebuffer()}else J.__webglFramebuffer[ot]=s.createFramebuffer()}else{if(w.mipmaps.length>0){J.__webglFramebuffer=[];for(let ot=0;ot<w.mipmaps.length;ot++)J.__webglFramebuffer[ot]=s.createFramebuffer()}else J.__webglFramebuffer=s.createFramebuffer();if(Rt)for(let ot=0,lt=ht.length;ot<lt;ot++){let Ct=n.get(ht[ot]);Ct.__webglTexture===void 0&&(Ct.__webglTexture=s.createTexture(),l.memory.textures++)}if(N.samples>0&&Et(N)===!1){J.__webglMultisampledFramebuffer=s.createFramebuffer(),J.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,J.__webglMultisampledFramebuffer);for(let ot=0;ot<ht.length;ot++){let lt=ht[ot];J.__webglColorRenderbuffer[ot]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,J.__webglColorRenderbuffer[ot]);let Ct=a.convert(lt.format,lt.colorSpace),Zt=a.convert(lt.type),U=R(lt.internalFormat,Ct,Zt,lt.normalized,lt.colorSpace,N.isXRRenderTarget===!0),st=Ie(N);s.renderbufferStorageMultisample(s.RENDERBUFFER,st,U,N.width,N.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ot,s.RENDERBUFFER,J.__webglColorRenderbuffer[ot])}s.bindRenderbuffer(s.RENDERBUFFER,null),N.depthBuffer&&(J.__webglDepthRenderbuffer=s.createRenderbuffer(),oe(J.__webglDepthRenderbuffer,N,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(At){e.bindTexture(s.TEXTURE_CUBE_MAP,pt.__webglTexture),de(s.TEXTURE_CUBE_MAP,w);for(let ot=0;ot<6;ot++)if(w.mipmaps.length>0)for(let lt=0;lt<w.mipmaps.length;lt++)Lt(J.__webglFramebuffer[ot][lt],N,w,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ot,lt);else Lt(J.__webglFramebuffer[ot],N,w,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0);I(w)?P(s.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),e.unbindTexture()}else if(Rt){for(let ot=0,lt=ht.length;ot<lt;ot++){let Ct=ht[ot],Zt=n.get(Ct),U=s.TEXTURE_2D;(N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(U=N.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(U,Zt.__webglTexture),de(U,Ct),Lt(J.__webglFramebuffer,N,Ct,s.COLOR_ATTACHMENT0+ot,U,0),I(Ct)&&P(U)}e.unbindTexture()}else{let ot=s.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(ot=N.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(ot,pt.__webglTexture),de(ot,w),w.mipmaps.length>0)for(let lt=0;lt<w.mipmaps.length;lt++)Lt(J.__webglFramebuffer[lt],N,w,s.COLOR_ATTACHMENT0,ot,lt);else Lt(J.__webglFramebuffer,N,w,s.COLOR_ATTACHMENT0,ot,0);I(w)?P(ot):w.mipmaps.length>0&&s.texParameteri(ot,s.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),e.unbindTexture()}N.depthBuffer&&fe(N)}function G(N){let w=N.textures;for(let J=0,pt=w.length;J<pt;J++){let ht=w[J];if(I(ht)&&ht.mipmapsAutoUpdate===!0){let At=O(N),Rt=n.get(ht).__webglTexture;e.bindTexture(At,Rt),P(At),e.unbindTexture()}}}let Ve=[];function pe(N){if(N.samples>0){if(Et(N)===!1){let w=N.textures,J=N.width,pt=N.height,ht=s.COLOR_BUFFER_BIT,At=N.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Rt=n.get(N),ot=w.length>1;if(ot)for(let Ct=0;Ct<w.length;Ct++)e.bindFramebuffer(s.FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ct,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,Rt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ct,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),N.texture.mipmaps.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Rt.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Rt.__webglFramebuffer);for(let Ct=0;Ct<w.length;Ct++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(ht|=s.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(ht|=s.STENCIL_BUFFER_BIT)),ot){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Rt.__webglColorRenderbuffer[Ct]);let Zt=n.get(w[Ct]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Zt,0)}s.blitFramebuffer(0,0,J,pt,0,0,J,pt,ht,s.NEAREST),u===!0&&(Ve.length=0,Ve.push(s.COLOR_ATTACHMENT0+Ct),N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&Ve.push(At),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Ve))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),ot)for(let Ct=0;Ct<w.length;Ct++){e.bindFramebuffer(s.FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ct,s.RENDERBUFFER,Rt.__webglColorRenderbuffer[Ct]);let Zt=n.get(w[Ct]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,Rt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ct,s.TEXTURE_2D,Zt,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Rt.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&u){let w=N.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[w])}}}function Ie(N){return Math.min(r.maxSamples,N.samples)}function Et(N){let w=n.get(N);return N.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function ze(N){let w=l.render.frame;p.get(N)!==w&&(p.set(N,w),N.update())}function $t(N,w){let J=N.colorSpace,pt=N.format,ht=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||J!==Uo&&J!==Xn&&(Me.getTransfer(J)===Ce?(pt!==on||ht!==Ei)&&se("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ee("WebGLTextures: Unsupported texture color space:",J)),w}function ne(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(d.width=N.naturalWidth||N.width,d.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(d.width=N.displayWidth,d.height=N.displayHeight):(d.width=N.width,d.height=N.height),d}this.allocateTextureUnit=Bt,this.resetTextureUnits=ct,this.getTextureUnits=xt,this.setTextureUnits=St,this.setTexture2D=wt,this.setTexture2DArray=zt,this.setTexture3D=Jt,this.setTextureCube=Nt,this.rebindTextures=xe,this.setupRenderTarget=Te,this.updateRenderTargetMipmap=G,this.updateMultisampleRenderTarget=pe,this.setupDepthRenderbuffer=fe,this.setupFrameBufferTexture=Lt,this.useMultisampledRTT=Et,this.dispose=et}function B1(s,t){function e(n,r=Xn){let a,l=Me.getTransfer(r);if(n===Ei)return s.UNSIGNED_BYTE;if(n===Pc)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Rc)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Qu)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===ju)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===Ku)return s.BYTE;if(n===$u)return s.SHORT;if(n===qr)return s.UNSIGNED_SHORT;if(n===Cc)return s.INT;if(n===rn)return s.UNSIGNED_INT;if(n===Ui)return s.FLOAT;if(n===ii)return s.HALF_FLOAT;if(n===td)return s.ALPHA;if(n===ed)return s.RGB;if(n===on)return s.RGBA;if(n===gn)return s.DEPTH_COMPONENT;if(n===Mn)return s.DEPTH_STENCIL;if(n===Lc)return s.RED;if(n===Ic)return s.RED_INTEGER;if(n===us)return s.RG;if(n===Nc)return s.RG_INTEGER;if(n===Dc)return s.RGBA_INTEGER;if(n===ba||n===wa||n===Ta||n===Ea)if(l===Ce)if(a=t.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(n===ba)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===wa)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ta)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ea)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=t.get("WEBGL_compressed_texture_s3tc"),a!==null){if(n===ba)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===wa)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ta)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ea)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Oc||n===Uc||n===Fc||n===Bc)if(a=t.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(n===Oc)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Uc)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Fc)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Bc)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===zc||n===kc||n===Gc||n===Vc||n===Hc||n===Aa||n===Wc)if(a=t.get("WEBGL_compressed_texture_etc"),a!==null){if(n===zc||n===kc)return l===Ce?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(n===Gc)return l===Ce?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC;if(n===Vc)return a.COMPRESSED_R11_EAC;if(n===Hc)return a.COMPRESSED_SIGNED_R11_EAC;if(n===Aa)return a.COMPRESSED_RG11_EAC;if(n===Wc)return a.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Xc||n===Zc||n===qc||n===Yc||n===Jc||n===Kc||n===$c||n===Qc||n===jc||n===th||n===eh||n===ih||n===nh||n===sh)if(a=t.get("WEBGL_compressed_texture_astc"),a!==null){if(n===Xc)return l===Ce?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Zc)return l===Ce?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===qc)return l===Ce?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Yc)return l===Ce?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Jc)return l===Ce?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Kc)return l===Ce?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===$c)return l===Ce?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Qc)return l===Ce?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===jc)return l===Ce?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===th)return l===Ce?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===eh)return l===Ce?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ih)return l===Ce?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===nh)return l===Ce?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===sh)return l===Ce?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===rh||n===oh||n===ah)if(a=t.get("EXT_texture_compression_bptc"),a!==null){if(n===rh)return l===Ce?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===oh)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ah)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===lh||n===ch||n===Ca||n===hh)if(a=t.get("EXT_texture_compression_rgtc"),a!==null){if(n===lh)return a.COMPRESSED_RED_RGTC1_EXT;if(n===ch)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ca)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===hh)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Zs?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}var z1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,k1=`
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

}`,wd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new $o(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new qe({vertexShader:z1,fragmentShader:k1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new $e(new rs(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Td=class extends _n{constructor(t,e){super();let n=this,r=null,a=1,l=null,h="local-floor",u=1,d=null,p=null,g=null,m=null,_=null,y=null,b=typeof XRWebGLBinding<"u",M=new wd,x={},A=e.getContextAttributes(),I=null,P=null,O=[],R=[],S=new mt,C=null,B=null,D=new mi;D.viewport=new Fe;let H=new mi;H.viewport=new Fe;let Z=[D,H],V=new Ec,q=null,et=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let wt=O[Q];return wt===void 0&&(wt=new Dr,O[Q]=wt),wt.getTargetRaySpace()},this.getControllerGrip=function(Q){let wt=O[Q];return wt===void 0&&(wt=new Dr,O[Q]=wt),wt.getGripSpace()},this.getHand=function(Q){let wt=O[Q];return wt===void 0&&(wt=new Dr,O[Q]=wt),wt.getHandSpace()};function Y(Q){let wt=R.indexOf(Q.inputSource);if(wt===-1)return;let zt=O[wt];zt!==void 0&&(zt.update(Q.inputSource,Q.frame,d||l),zt.dispatchEvent({type:Q.type,data:Q.inputSource}))}function it(){r.removeEventListener("select",Y),r.removeEventListener("selectstart",Y),r.removeEventListener("selectend",Y),r.removeEventListener("squeeze",Y),r.removeEventListener("squeezestart",Y),r.removeEventListener("squeezeend",Y),r.removeEventListener("end",it),r.removeEventListener("inputsourceschange",tt);for(let Q=0;Q<O.length;Q++){let wt=R[Q];wt!==null&&(R[Q]=null,O[Q].disconnect(wt))}q=null,et=null,M.reset();for(let Q in x)delete x[Q];if(t.setRenderTarget(I),_=null,m=null,g=null,r=null,P=null,Bt.stop(),n.isPresenting=!1,t.setPixelRatio(C),t.setSize(S.width,S.height,!1),B!==null){let Q=B.camera;Q.fov=B.fov,Q.zoom=B.zoom,Q.updateProjectionMatrix(),B=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q){a=Q,n.isPresenting===!0&&se("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){h=Q,n.isPresenting===!0&&se("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return d||l},this.setReferenceSpace=function(Q){d=Q},this.getBaseLayer=function(){return m!==null?m:_},this.getBinding=function(){return g===null&&b&&(g=new XRWebGLBinding(r,e)),g},this.getFrame=function(){return y},this.getSession=function(){return r},this.setSession=async function(Q){if(r=Q,r!==null){if(I=t.getRenderTarget(),r.addEventListener("select",Y),r.addEventListener("selectstart",Y),r.addEventListener("selectend",Y),r.addEventListener("squeeze",Y),r.addEventListener("squeezestart",Y),r.addEventListener("squeezeend",Y),r.addEventListener("end",it),r.addEventListener("inputsourceschange",tt),A.xrCompatible!==!0&&await e.makeXRCompatible(),C=t.getPixelRatio(),t.getSize(S),b&&"createProjectionLayer"in XRWebGLBinding.prototype){let zt=null,Jt=null,Nt=null;A.depth&&(Nt=A.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,zt=A.stencil?Mn:gn,Jt=A.stencil?Zs:rn);let Yt={colorFormat:e.RGBA8,depthFormat:Nt,scaleFactor:a};g=this.getBinding(),m=g.createProjectionLayer(Yt),r.updateRenderState({layers:[m]}),t.setPixelRatio(1),t.setSize(m.textureWidth,m.textureHeight,!1),P=new Ke(m.textureWidth,m.textureHeight,{format:on,type:Ei,depthTexture:new Gn(m.textureWidth,m.textureHeight,Jt,void 0,void 0,void 0,void 0,void 0,void 0,zt),stencilBuffer:A.stencil,colorSpace:t.outputColorSpace,samples:A.antialias?4:0,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}else{let zt={antialias:A.antialias,alpha:!0,depth:A.depth,stencil:A.stencil,framebufferScaleFactor:a};_=new XRWebGLLayer(r,e,zt),r.updateRenderState({baseLayer:_}),t.setPixelRatio(1),t.setSize(_.framebufferWidth,_.framebufferHeight,!1),P=new Ke(_.framebufferWidth,_.framebufferHeight,{format:on,type:Ei,colorSpace:t.outputColorSpace,stencilBuffer:A.stencil,resolveDepthBuffer:_.ignoreDepthValues===!1,resolveStencilBuffer:_.ignoreDepthValues===!1,storeMultisampledDepthBuffer:_.ignoreDepthValues===!1,storeMultisampledStencilBuffer:_.ignoreDepthValues===!1})}P.isXRRenderTarget=!0,this.setFoveation(u),d=null,l=await r.requestReferenceSpace(h),Bt.setContext(r),Bt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return M.getDepthTexture()};function tt(Q){for(let wt=0;wt<Q.removed.length;wt++){let zt=Q.removed[wt],Jt=R.indexOf(zt);Jt>=0&&(R[Jt]=null,O[Jt].disconnect(zt))}for(let wt=0;wt<Q.added.length;wt++){let zt=Q.added[wt],Jt=R.indexOf(zt);if(Jt===-1){for(let Yt=0;Yt<O.length;Yt++)if(Yt>=R.length){R.push(zt),Jt=Yt;break}else if(R[Yt]===null){R[Yt]=zt,Jt=Yt;break}if(Jt===-1)break}let Nt=O[Jt];Nt&&Nt.connect(zt)}}function j(Q,wt){wt===null?Q.matrixWorld.copy(Q.matrix):Q.matrixWorld.multiplyMatrices(wt.matrixWorld,Q.matrix),Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(r===null)return;let wt=Q.near,zt=Q.far;M.texture!==null&&(M.depthNear>0&&(wt=M.depthNear),M.depthFar>0&&(zt=M.depthFar)),V.near=H.near=D.near=wt,V.far=H.far=D.far=zt,(q!==V.near||et!==V.far)&&(r.updateRenderState({depthNear:V.near,depthFar:V.far}),q=V.near,et=V.far),V.layers.mask=Q.layers.mask|6,D.layers.mask=V.layers.mask&-5,H.layers.mask=V.layers.mask&-3;let Jt=Q.parent,Nt=V.cameras;j(V,Jt);for(let Yt=0;Yt<Nt.length;Yt++)j(Nt[Yt],Jt);V.projectionMatrix.copy(D.projectionMatrix),V.projectionMatrixInverse.copy(D.projectionMatrixInverse),B===null&&Q.isPerspectiveCamera&&(B={camera:Q,fov:Q.fov,zoom:Q.zoom}),ct(Q,V,Jt)};function ct(Q,wt,zt){zt===null?Q.matrix.copy(wt.matrixWorld):(Q.matrix.copy(zt.matrixWorld),Q.matrix.invert(),Q.matrix.multiply(wt.matrixWorld)),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy(wt.projectionMatrix),Q.projectionMatrixInverse.copy(wt.projectionMatrixInverse),Q.isPerspectiveCamera&&(Q.fov=Ir*2*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1)}this.getCamera=function(){return V},this.getFoveation=function(){if(!(m===null&&_===null))return u},this.setFoveation=function(Q){u=Q,m!==null&&(m.fixedFoveation=Q),_!==null&&_.fixedFoveation!==void 0&&(_.fixedFoveation=Q)},this.hasDepthSensing=function(){return M.texture!==null},this.getDepthSensingMesh=function(){return M.getMesh(V)},this.getCameraTexture=function(Q){return x[Q]};let xt=null;function St(Q,wt){if(p=wt.getViewerPose(d||l),y=wt,p!==null){let zt=p.views;_!==null&&(t.setRenderTargetFramebuffer(P,_.framebuffer),t.setRenderTarget(P));let Jt=!1;zt.length!==V.cameras.length&&(V.cameras.length=0,Jt=!0);for(let Kt=0;Kt<zt.length;Kt++){let de=zt[Kt],Se=null;if(_!==null)Se=_.getViewport(de);else{let Tt=g.getViewSubImage(m,de);Se=Tt.viewport,Kt===0&&(t.setRenderTargetTextures(P,Tt.colorTexture,Tt.depthStencilTexture),t.setRenderTarget(P))}let ut=Z[Kt];ut===void 0&&(ut=new mi,ut.layers.enable(Kt),ut.viewport=new Fe,Z[Kt]=ut),ut.matrix.fromArray(de.transform.matrix),ut.matrix.decompose(ut.position,ut.quaternion,ut.scale),ut.projectionMatrix.fromArray(de.projectionMatrix),ut.projectionMatrixInverse.copy(ut.projectionMatrix).invert(),ut.viewport.set(Se.x,Se.y,Se.width,Se.height),Kt===0&&(V.matrix.copy(ut.matrix),V.matrix.decompose(V.position,V.quaternion,V.scale)),Jt===!0&&V.cameras.push(ut)}let Nt=r.enabledFeatures;if(Nt&&Nt.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&b){g=n.getBinding();let Kt=g.getDepthInformation(zt[0]);Kt&&Kt.isValid&&Kt.texture&&M.init(Kt,r.renderState)}if(Nt&&Nt.includes("camera-access")&&b){t.state.unbindTexture(),g=n.getBinding();for(let Kt=0;Kt<zt.length;Kt++){let de=zt[Kt].camera;if(de){let Se=x[de];Se||(Se=new $o,x[de]=Se);let ut=g.getCameraImage(de);Se.sourceTexture=ut}}}}for(let zt=0;zt<O.length;zt++){let Jt=R[zt],Nt=O[zt];Jt!==null&&Nt!==void 0&&Nt.update(Jt,wt,d||l)}xt&&xt(Q,wt),wt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:wt}),y=null}let Bt=new Dm;Bt.setAnimationLoop(St),this.setAnimationLoop=function(Q){xt=Q},this.dispose=function(){}}},G1=new Le,Wm=new le;Wm.set(-1,0,0,0,1,0,0,0,1);function V1(s,t){function e(M,x){M.matrixAutoUpdate===!0&&M.updateMatrix(),x.value.copy(M.matrix)}function n(M,x){x.color.getRGB(M.fogColor.value,ud(s)),x.isFog?(M.fogNear.value=x.near,M.fogFar.value=x.far):x.isFogExp2&&(M.fogDensity.value=x.density)}function r(M,x,A,I,P){x.isNodeMaterial?x.uniformsNeedUpdate=!1:x.isMeshBasicMaterial?a(M,x):x.isMeshLambertMaterial?(a(M,x),x.envMap&&(M.envMapIntensity.value=x.envMapIntensity)):x.isMeshToonMaterial?(a(M,x),g(M,x)):x.isMeshPhongMaterial?(a(M,x),p(M,x),x.envMap&&(M.envMapIntensity.value=x.envMapIntensity)):x.isMeshStandardMaterial?(a(M,x),m(M,x),x.isMeshPhysicalMaterial&&_(M,x,P)):x.isMeshMatcapMaterial?(a(M,x),y(M,x)):x.isMeshDepthMaterial?a(M,x):x.isMeshDistanceMaterial?(a(M,x),b(M,x)):x.isMeshNormalMaterial?a(M,x):x.isLineBasicMaterial?(l(M,x),x.isLineDashedMaterial&&h(M,x)):x.isPointsMaterial?u(M,x,A,I):x.isSpriteMaterial?d(M,x):x.isShadowMaterial?(M.color.value.copy(x.color),M.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function a(M,x){M.opacity.value=x.opacity,x.color&&M.diffuse.value.copy(x.color),x.emissive&&M.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(M.map.value=x.map,e(x.map,M.mapTransform)),x.alphaMap&&(M.alphaMap.value=x.alphaMap,e(x.alphaMap,M.alphaMapTransform)),x.bumpMap&&(M.bumpMap.value=x.bumpMap,e(x.bumpMap,M.bumpMapTransform),M.bumpScale.value=x.bumpScale,x.side===ui&&(M.bumpScale.value*=-1)),x.normalMap&&(M.normalMap.value=x.normalMap,e(x.normalMap,M.normalMapTransform),M.normalScale.value.copy(x.normalScale),x.side===ui&&M.normalScale.value.negate()),x.displacementMap&&(M.displacementMap.value=x.displacementMap,e(x.displacementMap,M.displacementMapTransform),M.displacementScale.value=x.displacementScale,M.displacementBias.value=x.displacementBias),x.emissiveMap&&(M.emissiveMap.value=x.emissiveMap,e(x.emissiveMap,M.emissiveMapTransform)),x.specularMap&&(M.specularMap.value=x.specularMap,e(x.specularMap,M.specularMapTransform)),x.alphaTest>0&&(M.alphaTest.value=x.alphaTest);let A=t.get(x),I=A.envMap,P=A.envMapRotation;I&&(M.envMap.value=I,M.envMapRotation.value.setFromMatrix4(G1.makeRotationFromEuler(P)).transpose(),I.isCubeTexture&&I.isRenderTargetTexture===!1&&M.envMapRotation.value.premultiply(Wm),M.reflectivity.value=x.reflectivity,M.ior.value=x.ior,M.refractionRatio.value=x.refractionRatio),x.lightMap&&(M.lightMap.value=x.lightMap,M.lightMapIntensity.value=x.lightMapIntensity,e(x.lightMap,M.lightMapTransform)),x.aoMap&&(M.aoMap.value=x.aoMap,M.aoMapIntensity.value=x.aoMapIntensity,e(x.aoMap,M.aoMapTransform))}function l(M,x){M.diffuse.value.copy(x.color),M.opacity.value=x.opacity,x.map&&(M.map.value=x.map,e(x.map,M.mapTransform))}function h(M,x){M.dashSize.value=x.dashSize,M.totalSize.value=x.dashSize+x.gapSize,M.scale.value=x.scale}function u(M,x,A,I){M.diffuse.value.copy(x.color),M.opacity.value=x.opacity,M.size.value=x.size*A,M.scale.value=I*.5,x.map&&(M.map.value=x.map,e(x.map,M.uvTransform)),x.alphaMap&&(M.alphaMap.value=x.alphaMap,e(x.alphaMap,M.alphaMapTransform)),x.alphaTest>0&&(M.alphaTest.value=x.alphaTest)}function d(M,x){M.diffuse.value.copy(x.color),M.opacity.value=x.opacity,M.rotation.value=x.rotation,x.map&&(M.map.value=x.map,e(x.map,M.mapTransform)),x.alphaMap&&(M.alphaMap.value=x.alphaMap,e(x.alphaMap,M.alphaMapTransform)),x.alphaTest>0&&(M.alphaTest.value=x.alphaTest)}function p(M,x){M.specular.value.copy(x.specular),M.shininess.value=Math.max(x.shininess,1e-4)}function g(M,x){x.gradientMap&&(M.gradientMap.value=x.gradientMap)}function m(M,x){M.metalness.value=x.metalness,x.metalnessMap&&(M.metalnessMap.value=x.metalnessMap,e(x.metalnessMap,M.metalnessMapTransform)),M.roughness.value=x.roughness,x.roughnessMap&&(M.roughnessMap.value=x.roughnessMap,e(x.roughnessMap,M.roughnessMapTransform)),x.envMap&&(M.envMapIntensity.value=x.envMapIntensity)}function _(M,x,A){M.ior.value=x.ior,x.diffuseRoughness>0&&(M.diffuseRoughness.value=x.diffuseRoughness,x.diffuseRoughnessMap&&(M.diffuseRoughnessMap.value=x.diffuseRoughnessMap,e(x.diffuseRoughnessMap,M.diffuseRoughnessMapTransform))),x.sheen>0&&(M.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),M.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(M.sheenColorMap.value=x.sheenColorMap,e(x.sheenColorMap,M.sheenColorMapTransform)),x.sheenRoughnessMap&&(M.sheenRoughnessMap.value=x.sheenRoughnessMap,e(x.sheenRoughnessMap,M.sheenRoughnessMapTransform))),x.clearcoat>0&&(M.clearcoat.value=x.clearcoat,M.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(M.clearcoatMap.value=x.clearcoatMap,e(x.clearcoatMap,M.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(M.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,e(x.clearcoatRoughnessMap,M.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(M.clearcoatNormalMap.value=x.clearcoatNormalMap,e(x.clearcoatNormalMap,M.clearcoatNormalMapTransform),M.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===ui&&M.clearcoatNormalScale.value.negate())),x.dispersion>0&&(M.dispersion.value=x.dispersion),x.retroreflectivity>0&&(M.retroreflectivity.value=x.retroreflectivity),x.iridescence>0&&(M.iridescence.value=x.iridescence,M.iridescenceIOR.value=x.iridescenceIOR,M.iridescenceThicknessMinimum.value=x.iridescenceThicknessMinimum,M.iridescenceThicknessMaximum.value=x.iridescenceThicknessMaximum,x.iridescenceMap&&(M.iridescenceMap.value=x.iridescenceMap,e(x.iridescenceMap,M.iridescenceMapTransform)),x.iridescenceThicknessMap&&(M.iridescenceThicknessMap.value=x.iridescenceThicknessMap,e(x.iridescenceThicknessMap,M.iridescenceThicknessMapTransform))),x.transmission>0&&(M.transmission.value=x.transmission,M.transmissionSamplerMap.value=A.texture,M.transmissionSamplerSize.value.set(A.width,A.height),x.transmissionMap&&(M.transmissionMap.value=x.transmissionMap,e(x.transmissionMap,M.transmissionMapTransform)),M.thickness.value=x.thickness,x.thicknessMap&&(M.thicknessMap.value=x.thicknessMap,e(x.thicknessMap,M.thicknessMapTransform)),M.attenuationDistance.value=x.attenuationDistance,M.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(M.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(M.anisotropyMap.value=x.anisotropyMap,e(x.anisotropyMap,M.anisotropyMapTransform))),M.specularIntensity.value=x.specularIntensity,M.specularColor.value.copy(x.specularColor),x.specularColorMap&&(M.specularColorMap.value=x.specularColorMap,e(x.specularColorMap,M.specularColorMapTransform)),x.specularIntensityMap&&(M.specularIntensityMap.value=x.specularIntensityMap,e(x.specularIntensityMap,M.specularIntensityMapTransform))}function y(M,x){x.matcap&&(M.matcap.value=x.matcap)}function b(M,x){let A=t.get(x).light;M.referencePosition.value.setFromMatrixPosition(A.matrixWorld),M.nearDistance.value=A.shadow.camera.near,M.farDistance.value=A.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function H1(s,t,e,n){let r={},a={};function l(A,I){let P=I.program;n.uniformBlockBinding(A,P,r[A.id])}function h(A,I){let P=r[A.id];P===void 0&&(y(A),P=u(A),r[A.id]=P,A.addEventListener("dispose",M));let O=I.program;n.updateUBOMapping(A,O);let R=t.render.frame;a[A.id]!==R&&(d(A),a[A.id]=R)}function u(A){let I=s.createBuffer(),P=A.__size,O=A.usage;return s.bindBuffer(s.UNIFORM_BUFFER,I),s.bufferData(s.UNIFORM_BUFFER,P,O),s.bindBuffer(s.UNIFORM_BUFFER,null),I}function d(A){let I=r[A.id],P=A.uniforms,O=A.__cache;s.bindBuffer(s.UNIFORM_BUFFER,I);for(let R=0,S=P.length;R<S;R++){let C=P[R];if(Array.isArray(C))for(let B=0,D=C.length;B<D;B++)p(C[B],R,B,O);else p(C,R,0,O)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function p(A,I,P,O){if(m(A,I,P,O)===!0){let R=A.__offset,S=A.value;if(Array.isArray(S)){let C=0;for(let B=0;B<S.length;B++){let D=S[B],H=b(D,!0);g(D,A.__data,C),C+=H.storage/Float32Array.BYTES_PER_ELEMENT}}else g(S,A.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,R,A.__data)}}function g(A,I,P){typeof A=="number"||typeof A=="boolean"?I[P]=A:A.isMatrix3?(I[P]=A.elements[0],I[P+1]=A.elements[1],I[P+2]=A.elements[2],I[P+3]=0,I[P+4]=A.elements[3],I[P+5]=A.elements[4],I[P+6]=A.elements[5],I[P+7]=0,I[P+8]=A.elements[6],I[P+9]=A.elements[7],I[P+10]=A.elements[8],I[P+11]=0):ArrayBuffer.isView(A)?I.set(A.subarray(0,I.length-P),P):A.toArray(I,P)}function m(A,I,P,O){let R=A.value,S=I+"_"+P;if(Array.isArray(R)){O[S]===void 0&&(O[S]=[]);let C=O[S],B=!1;for(let D=0;D<R.length;D++)_(R[D],C,D)===!0&&(B=!0);return B}return _(R,O,S)}function _(A,I,P){if(I[P]===void 0)return typeof A=="number"||typeof A=="boolean"?I[P]=A:ArrayBuffer.isView(A)?I[P]=A.slice():I[P]=A.clone(),!0;{let O=I[P];if(typeof A=="number"||typeof A=="boolean"){if(O!==A)return I[P]=A,!0}else{if(ArrayBuffer.isView(A))return!0;if(O.equals(A)===!1)return O.copy(A),!0}}return!1}function y(A){let I=A.uniforms,P=0,O=16;for(let S=0,C=I.length;S<C;S++){let B=Array.isArray(I[S])?I[S]:[I[S]];for(let D=0,H=B.length;D<H;D++){let Z=B[D],V=Array.isArray(Z.value)?Z.value:[Z.value],q=Array.isArray(I[S])||Array.isArray(Z.value),et=P;for(let it=0,tt=V.length;it<tt;it++){let j=V[it],ct=b(j,q),xt=P%O,St=xt%ct.boundary,Bt=xt+St;P+=St,Bt!==0&&O-Bt<ct.storage&&(P+=O-Bt),it===0&&(et=P),P+=ct.storage}let Y=Z.type==="int"?Int32Array:Z.type==="uint"?Uint32Array:Float32Array;Z.__data=new Y((P-et)/Float32Array.BYTES_PER_ELEMENT),Z.__offset=et}}let R=P%O;return R>0&&(P+=O-R),A.__size=P,A.__cache={},this}function b(A,I){let P={boundary:0,storage:0};return typeof A=="number"||typeof A=="boolean"?(P.boundary=4,P.storage=4):A.isVector2?(P.boundary=8,P.storage=8):A.isVector3||A.isColor?(P.boundary=16,P.storage=12):A.isVector4?(P.boundary=16,P.storage=16):A.isMatrix3?(P.boundary=16,P.storage=48):A.isMatrix4?(P.boundary=16,P.storage=64):A.isTexture?se("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(A)?(P.boundary=16,P.storage=A.byteLength):se("WebGLRenderer: Unsupported uniform value type.",A),I===!0&&(P.boundary=16,P.storage=Math.ceil(P.storage/16)*16),P}function M(A){let I=A.target;I.removeEventListener("dispose",M),s.deleteBuffer(r[I.id]),delete r[I.id],delete a[I.id]}function x(){for(let A in r)s.deleteBuffer(r[A]);r={},a={}}return{bind:l,update:h,dispose:x}}var W1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Sn=null;function X1(){return Sn===null&&(Sn=new qo(W1,16,16,us,ii),Sn.name="DFG_LUT",Sn.minFilter=xi,Sn.magFilter=xi,Sn.wrapS=pn,Sn.wrapT=pn,Sn.generateMipmaps=!1,Sn.needsUpdate=!0),Sn}var vh=class{constructor(t={}){let{canvas:e=em(),context:n=null,depth:r=!0,stencil:a=!1,alpha:l=!1,antialias:h=!1,premultipliedAlpha:u=!0,preserveDrawingBuffer:d=!1,powerPreference:p="default",failIfMajorPerformanceCaveat:g=!1,reversedDepthBuffer:m=!1,outputBufferType:_=Ei}=t;this.isWebGLRenderer=!0;let y;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");y=n.getContextAttributes().alpha}else y=l;let b=_,M=new Set([Dc,Nc,Ic]),x=new Set([Ei,rn,qr,Zs,Pc,Rc]),A=new Uint32Array(4),I=new Int32Array(4),P={textures:[],min:[],max:[],resolution:[],intensity:[]},O=null,R=null,S=[],C=[],B=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=yn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let D=this,H=!1,Z=null,V=null,q=null,et=null;this._outputColorSpace=ci;let Y=0,it=0,tt=null,j=-1,ct=null,xt=new Fe,St=new Fe,Bt=null,Q=new ie(0),wt=0,zt=e.width,Jt=e.height,Nt=1,Yt=null,Re=null,Kt=new Fe(0,0,zt,Jt),de=new Fe(0,0,zt,Jt),Se=!1,ut=new ss,Tt=new ac,yt=!1,Xt=!1,Lt=new Le,oe=new k,qt=new Fe,fe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},xe=!1;function Te(){return tt===null?Nt:1}let G=n;function Ve(T,z){return e.getContext(T,z)}let pe,Ie,Et,ze,$t,ne,N,w,J,pt,ht,At,Rt,ot,lt,Ct,Zt,U,st,gt,Mt,It,Ot;try{let T={alpha:!0,depth:r,stencil:a,antialias:h,premultipliedAlpha:u,preserveDrawingBuffer:d,powerPreference:p,failIfMajorPerformanceCaveat:g};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",ce,!1),e.addEventListener("webglcontextrestored",Gt,!1),e.addEventListener("webglcontextcreationerror",rt,!1),G===null){let z="webgl2";if(G=Ve(z,T),G===null)throw Ve(z)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}te()}catch(T){throw e.removeEventListener("webglcontextlost",ce,!1),e.removeEventListener("webglcontextrestored",Gt,!1),e.removeEventListener("webglcontextcreationerror",rt,!1),ee("WebGLRenderer: "+T.message),T}function te(){pe=new iM(G),pe.init(),Mt=new B1(G,pe),Ie=new Xy(G,pe,t,Mt),Et=new U1(G,pe),Ie.reversedDepthBuffer&&m&&Et.buffers.depth.setReversed(!0),V=G.createFramebuffer(),q=G.createFramebuffer(),et=G.createFramebuffer(),ze=new rM(G),$t=new S1,ne=new F1(G,pe,Et,$t,Ie,Mt,ze),N=new eM(D),w=new sv(G),It=new Hy(G,w),J=new nM(G,w,ze,It),pt=new aM(G,J,w,It,ze),U=new oM(G,Ie,ne),lt=new Zy($t),ht=new M1(D,N,pe,Ie,It,lt),At=new V1(D,$t),Rt=new w1,ot=new R1(pe),Zt=new Vy(D,N,Et,pt,y,u),Ct=new O1(D,pt,Ie),Ot=new H1(G,ze,Ie,Et),st=new Wy(G,pe,ze),gt=new sM(G,pe,ze),ze.programs=ht.programs,D.capabilities=Ie,D.extensions=pe,D.properties=$t,D.renderLists=Rt,D.shadowMap=Ct,D.state=Et,D.info=ze}b!==Ei&&(B=new cM(b,e.width,e.height,h,r,a));let _t=new Td(D,G);this.xr=_t,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){let T=pe.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=pe.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return Nt},this.setPixelRatio=function(T){T===void 0||T===Nt||(Nt=T,this.setSize(zt,Jt,!1))},this.getSize=function(T){return T.set(zt,Jt)},this.setSize=function(T,z,X=!0){if(_t.isPresenting){se("WebGLRenderer: Can't change size while VR device is presenting.");return}zt=T,Jt=z,e.width=Math.floor(T*Nt),e.height=Math.floor(z*Nt),X===!0&&(e.style.width=T+"px",e.style.height=z+"px"),B!==null&&B.setSize(e.width,e.height),this.setViewport(0,0,T,z)},this.getDrawingBufferSize=function(T){return T.set(zt*Nt,Jt*Nt).floor()},this.setDrawingBufferSize=function(T,z,X){zt=T,Jt=z,Nt=X,e.width=Math.floor(T*X),e.height=Math.floor(z*X),B!==null&&B.setSize(e.width,e.height),this.setViewport(0,0,T,z)},this.setEffects=function(T){if(b===Ei){ee("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let z=0;z<T.length;z++)if(T[z].isOutputPass===!0){se("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}B.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(xt)},this.getViewport=function(T){return T.copy(Kt)},this.setViewport=function(T,z,X,W){T.isVector4?Kt.set(T.x,T.y,T.z,T.w):Kt.set(T,z,X,W),Et.viewport(xt.copy(Kt).multiplyScalar(Te()).round())},this.getScissor=function(T){return T.copy(de)},this.setScissor=function(T,z,X,W){T.isVector4?de.set(T.x,T.y,T.z,T.w):de.set(T,z,X,W),Et.scissor(St.copy(de).multiplyScalar(Te()).round())},this.getScissorTest=function(){return Se},this.setScissorTest=function(T){Et.setScissorTest(Se=T)},this.setOpaqueSort=function(T){Yt=T},this.setTransparentSort=function(T){Re=T},this.getClearColor=function(T){return T.copy(Zt.getClearColor())},this.setClearColor=function(){Zt.setClearColor(...arguments)},this.getClearAlpha=function(){return Zt.getClearAlpha()},this.setClearAlpha=function(){Zt.setClearAlpha(...arguments)},this.clear=function(T=!0,z=!0,X=!0){let W=0;if(T){let K=!1;if(tt!==null){let bt=tt.texture.format;K=M.has(bt)}if(K){let bt=tt.texture.type,Vt=x.has(bt),Pt=Zt.getClearColor(),dt=Zt.getClearAlpha(),Ut=Pt.r,jt=Pt.g,me=Pt.b;Vt?(A[0]=Ut,A[1]=jt,A[2]=me,A[3]=dt,G.clearBufferuiv(G.COLOR,0,A)):(I[0]=Ut,I[1]=jt,I[2]=me,I[3]=dt,G.clearBufferiv(G.COLOR,0,I))}else W|=G.COLOR_BUFFER_BIT}z&&(W|=G.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),X&&(W|=G.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W!==0&&G.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),Z=T},this.dispose=function(){e.removeEventListener("webglcontextlost",ce,!1),e.removeEventListener("webglcontextrestored",Gt,!1),e.removeEventListener("webglcontextcreationerror",rt,!1),B!==null&&B.dispose(),Zt.dispose(),Rt.dispose(),ot.dispose(),ne.dispose(),$t.dispose(),N.dispose(),pt.dispose(),J.dispose(),It.dispose(),Ot.dispose(),ht.dispose(),_t.dispose(),_t.removeEventListener("sessionstart",An),_t.removeEventListener("sessionend",co),Cn.stop()};function ce(T){T.preventDefault(),zo("WebGLRenderer: Context Lost."),H=!0}function Gt(){zo("WebGLRenderer: Context Restored."),H=!1;let T=ze.autoReset,z=Ct.enabled,X=Ct.autoUpdate,W=Ct.needsUpdate,K=Ct.type;te(),ze.autoReset=T,Ct.enabled=z,Ct.autoUpdate=X,Ct.needsUpdate=W,Ct.type=K}function rt(T){ee("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function he(T){let z=T.target;z.removeEventListener("dispose",he),He(z)}function He(T){bi(T),$t.remove(T)}function bi(T){let z=$t.get(T).programs;z!==void 0&&(z.forEach(function(X){ht.releaseProgram(X)}),(T.isShaderMaterial||T.isNodeMaterial)&&ht.releaseShaderCache(T))}this.renderBufferDirect=function(T,z,X,W,K,bt){z===null&&(z=fe);let Vt=K.isMesh&&K.matrixWorld.determinantAffine()<0,Pt=Gh(T,z,X,W,K);Et.setMaterial(W,Vt);let dt=X.index,Ut=1;if(W.wireframe===!0){if(dt=J.getWireframeAttribute(X),dt===void 0)return;Ut=2}let jt=X.drawRange,me=X.attributes.position,kt=jt.start*Ut,ge=(jt.start+jt.count)*Ut;bt!==null&&(kt=Math.max(kt,bt.start*Ut),ge=Math.min(ge,(bt.start+bt.count)*Ut)),dt!==null?(kt=Math.max(kt,0),ge=Math.min(ge,dt.count)):me!=null&&(kt=Math.max(kt,0),ge=Math.min(ge,me.count));let Oe=ge-kt;if(Oe<0||Oe===1/0)return;It.setup(K,W,Pt,X,dt);let Ee,ae=st;if(dt!==null&&(Ee=w.get(dt),ae=gt,ae.setIndex(Ee)),K.isMesh)W.wireframe===!0?(Et.setLineWidth(W.wireframeLinewidth*Te()),ae.setMode(G.LINES)):ae.setMode(G.TRIANGLES);else if(K.isLine){let Ge=W.linewidth;Ge===void 0&&(Ge=1),Et.setLineWidth(Ge*Te()),K.isLineSegments?ae.setMode(G.LINES):K.isLineLoop?ae.setMode(G.LINE_LOOP):ae.setMode(G.LINE_STRIP)}else K.isPoints?ae.setMode(G.POINTS):K.isSprite&&ae.setMode(G.TRIANGLES);if(K.isBatchedMesh)if(pe.get("WEBGL_multi_draw"))ae.renderMultiDraw(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount);else{let Ge=K._multiDrawStarts,Wt=K._multiDrawCounts,Ye=K._multiDrawCount,we=dt?w.get(dt).bytesPerElement:1,Ci=$t.get(W).currentProgram.getUniforms();for(let Qe=0;Qe<Ye;Qe++)Ci.setValue(G,"_gl_DrawID",Qe),ae.render(Ge[Qe]/we,Wt[Qe])}else if(K.isInstancedMesh)ae.renderInstances(kt,Oe,K.count);else if(X.isInstancedBufferGeometry){let Ge=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,Wt=Math.min(X.instanceCount,Ge);ae.renderInstances(kt,Oe,Wt)}else ae.render(kt,Oe)};function lo(T,z,X,W){Z!==null&&T.isNodeMaterial&&Z.setObject(W,T),yt===!0&&lt.setState(T,X,!1),T.transparent===!0&&T.side===Oi&&T.forceSinglePass===!1?(T.side=ui,T.needsUpdate=!0,Ss(T,z,W),T.side=cs,T.needsUpdate=!0,Ss(T,z,W),T.side=Oi):Ss(T,z,W)}this.compile=function(T,z,X=null){X===null&&(X=T),Z!==null&&Z.renderStart(T,z,X),R=ot.get(X),R.init(z),C.push(R),X.traverseVisible(function(K){K.isLight&&K.layers.test(z.layers)&&(R.pushLight(K),K.castShadow&&R.pushShadow(K))}),T!==X&&T.traverseVisible(function(K){K.isLight&&K.layers.test(z.layers)&&(R.pushLight(K),K.castShadow&&R.pushShadow(K))}),R.setupLights(),Z!==null&&Z.updateLights(R.state.lightsArray),Xt=this.localClippingEnabled,yt=lt.init(this.clippingPlanes,Xt),yt===!0&&lt.setGlobalState(this.clippingPlanes,z),Z!==null&&Ct.render(R.state.shadowsArray,X,z);let W=new Set;return T.traverse(function(K){if(!(K.isMesh||K.isPoints||K.isLine||K.isSprite))return;let bt=K.material;if(bt)if(Array.isArray(bt))for(let Vt=0;Vt<bt.length;Vt++){let Pt=bt[Vt];lo(Pt,X,z,K),W.add(Pt)}else lo(bt,X,z,K),W.add(bt)}),R=C.pop(),Z!==null&&Z.renderEnd(),W},this.compileAsync=function(T,z,X=null){let W=this.compile(T,z,X);return new Promise(K=>{function bt(){if(W.forEach(function(Vt){let dt=$t.get(Vt).currentProgram;(dt===void 0||dt.isReady())&&W.delete(Vt)}),W.size===0){K(T);return}setTimeout(bt,10)}pe.get("KHR_parallel_shader_compile")!==null?bt():setTimeout(bt,10)})};let xs=null;function Ja(T){xs&&xs(T)}function An(){Cn.stop()}function co(){Cn.start()}let Cn=new Dm;Cn.setAnimationLoop(Ja),typeof self<"u"&&Cn.setContext(self),this.setAnimationLoop=function(T){xs=T,_t.setAnimationLoop(T),T===null?Cn.stop():Cn.start()},_t.addEventListener("sessionstart",An),_t.addEventListener("sessionend",co),this.render=function(T,z){if(z!==void 0&&z.isCamera!==!0){ee("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(H===!0)return;Z!==null&&Z.renderStart(T,z);let X=_t.enabled===!0&&_t.isPresenting===!0,W=B!==null&&(tt===null||X)&&B.begin(D,tt);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),_t.enabled===!0&&_t.isPresenting===!0&&(B===null||B.isCompositing()===!1)&&(_t.cameraAutoUpdate===!0&&_t.updateCamera(z),z=_t.getCamera()),T.isScene===!0&&T.onBeforeRender(D,T,z,tt),R=ot.get(T,C.length),R.init(z),R.state.textureUnits=ne.getTextureUnits(),C.push(R),Lt.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),z.isArrayCamera?Tt.setFromArrayCamera(z):ut.setFromProjectionMatrix(Lt,Hi,z.reversedDepth),Xt=this.localClippingEnabled,yt=lt.init(this.clippingPlanes,Xt),O=Rt.get(T,S.length),O.init(),S.push(O),this.info.render.frame++,_t.enabled===!0&&_t.isPresenting===!0){let Vt=D.xr.getDepthSensingMesh();Vt!==null&&ho(Vt,z,-1/0,D.sortObjects)}ho(T,z,0,D.sortObjects),O.finish(),Z!==null&&Z.updateLights(R.state.lightsArray),D.sortObjects===!0&&O.sort(Yt,Re),xe=_t.enabled===!1||_t.isPresenting===!1||_t.hasDepthSensing()===!1,xe&&Zt.addToRenderList(O,T),this.info.autoReset===!0&&this.info.reset(),yt===!0&&lt.beginShadows();let K=R.state.shadowsArray;if(Ct.render(K,T,z),yt===!0&&lt.endShadows(),(W&&B.hasRenderPass())===!1){let Vt=O.opaque,Pt=O.transmissive;if(R.setupLights(),z.isArrayCamera){let dt=z.cameras;if(Pt.length>0)for(let Ut=0,jt=dt.length;Ut<jt;Ut++){let me=dt[Ut];$a(Vt,Pt,T,me)}xe&&Zt.render(T);for(let Ut=0,jt=dt.length;Ut<jt;Ut++){let me=dt[Ut];Ka(O,T,me,me.viewport)}}else Pt.length>0&&$a(Vt,Pt,T,z),xe&&Zt.render(T),Ka(O,T,z)}tt!==null&&it===0&&(ne.updateMultisampleRenderTarget(tt),ne.updateRenderTargetMipmap(tt)),W&&B.end(D),T.isScene===!0&&T.onAfterRender(D,T,z),It.resetDefaultState(),j=-1,ct=null,C.pop(),C.length>0?(R=C[C.length-1],ne.setTextureUnits(R.state.textureUnits),yt===!0&&lt.setGlobalState(D.clippingPlanes,R.state.camera)):R=null,S.pop(),S.length>0?O=S[S.length-1]:O=null,Z!==null&&Z.renderEnd()};function ho(T,z,X,W){if(T.visible===!1)return;if(T.layers.test(z.layers)){if(T.isGroup)X=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(z);else if(T.isLight)R.pushLight(T),T.castShadow&&R.pushShadow(T);else if(T.isSprite){let Vt=z.isArrayCamera?Tt:ut;if(!T.frustumCulled||T.intersectsFrustum(Vt)){W&&qt.setFromMatrixPosition(T.matrixWorld).applyMatrix4(Lt);let Pt=pt.update(T),dt=T.material;dt.visible&&O.push(T,Pt,dt,X,qt.z,null,z)}}else if(T.isMesh||T.isLine||T.isPoints){let Vt=z.isArrayCamera?Tt:ut;if(!T.frustumCulled||T.intersectsFrustum(Vt)){let Pt=pt.update(T),dt=T.material;if(W&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),qt.copy(T.boundingSphere.center)):(Pt.boundingSphere===null&&Pt.computeBoundingSphere(),qt.copy(Pt.boundingSphere.center)),qt.applyMatrix4(T.matrixWorld).applyMatrix4(Lt)),Array.isArray(dt)){let Ut=Pt.groups;for(let jt=0,me=Ut.length;jt<me;jt++){let kt=Ut[jt],ge=dt[kt.materialIndex];ge&&ge.visible&&O.push(T,Pt,ge,X,qt.z,kt,z)}}else dt.visible&&O.push(T,Pt,dt,X,qt.z,null,z)}}}let bt=T.children;for(let Vt=0,Pt=bt.length;Vt<Pt;Vt++)ho(bt[Vt],z,X,W)}function Ka(T,z,X,W){let{opaque:K,transmissive:bt,transparent:Vt}=T;R.setupLightsView(X),yt===!0&&lt.setGlobalState(D.clippingPlanes,X),W&&Et.viewport(xt.copy(W)),K.length>0&&ys(K,z,X),bt.length>0&&ys(bt,z,X),Vt.length>0&&ys(Vt,z,X),Et.buffers.depth.setTest(!0),Et.buffers.depth.setMask(!0),Et.buffers.color.setMask(!0),Et.setPolygonOffset(!1)}function $a(T,z,X,W){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;if(R.state.transmissionRenderTarget[W.id]===void 0){let kt=pe.has("EXT_color_buffer_half_float")||pe.has("EXT_color_buffer_float");R.state.transmissionRenderTarget[W.id]=new Ke(1,1,{generateMipmaps:!0,type:kt?ii:Ei,minFilter:Xs,samples:Math.max(4,Ie.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Me.workingColorSpace})}let bt=R.state.transmissionRenderTarget[W.id],Vt=W.viewport||xt;bt.setSize(Vt.z*D.transmissionResolutionScale,Vt.w*D.transmissionResolutionScale);let Pt=D.getRenderTarget(),dt=D.getActiveCubeFace(),Ut=D.getActiveMipmapLevel();D.setRenderTarget(bt),D.getClearColor(Q),wt=D.getClearAlpha(),wt<1&&D.setClearColor(16777215,.5),D.clear(),xe&&Zt.render(X);let jt=D.toneMapping;D.toneMapping=yn;let me=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),R.setupLightsView(W),yt===!0&&lt.setGlobalState(D.clippingPlanes,W),ys(T,X,W),ne.updateMultisampleRenderTarget(bt),ne.updateRenderTargetMipmap(bt),pe.has("WEBGL_multisampled_render_to_texture")===!1){let kt=!1;for(let ge=0,Oe=z.length;ge<Oe;ge++){let Ee=z[ge],{object:ae,geometry:Ge,material:Wt,group:Ye}=Ee;if(Wt.side===Oi&&ae.layers.test(W.layers)){let we=Wt.side;Wt.side=ui,Wt.needsUpdate=!0,Qa(ae,X,W,Ge,Wt,Ye),Wt.side=we,Wt.needsUpdate=!0,kt=!0}}kt===!0&&(ne.updateMultisampleRenderTarget(bt),ne.updateRenderTargetMipmap(bt))}D.setRenderTarget(Pt,dt,Ut),D.setClearColor(Q,wt),me!==void 0&&(W.viewport=me),D.toneMapping=jt}function ys(T,z,X){let W=z.isScene===!0?z.overrideMaterial:null;for(let K=0,bt=T.length;K<bt;K++){let Vt=T[K],{object:Pt,geometry:dt,group:Ut}=Vt,jt=Vt.material;jt.allowOverride===!0&&W!==null&&(jt=W),Pt.layers.test(X.layers)&&Qa(Pt,z,X,dt,jt,Ut)}}function Qa(T,z,X,W,K,bt){Z!==null&&K.isNodeMaterial&&Z.setObject(T,K),T.onBeforeRender(D,z,X,W,K,bt),T.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),K.onBeforeRender(D,z,X,W,T,bt),K.transparent===!0&&K.side===Oi&&K.forceSinglePass===!1?(K.side=ui,K.needsUpdate=!0,D.renderBufferDirect(X,z,W,K,T,bt),K.side=cs,K.needsUpdate=!0,D.renderBufferDirect(X,z,W,K,T,bt),K.side=Oi):D.renderBufferDirect(X,z,W,K,T,bt),T.onAfterRender(D,z,X,W,K,bt)}function Ms(T){let z=0;for(let X of T)X.texture!==null&&z++;return z}function Ss(T,z,X){z.isScene!==!0&&(z=fe);let W=$t.get(T),K=R.state.lights,bt=R.state.shadowsArray,Vt=K.state.version,Pt=ht.getParameters(T,K.state,bt,z,X,R.state.lightProbeGridArray),dt=ht.getProgramCacheKey(Pt),Ut=W.programs;W.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?z.environment:null,W.fog=z.fog;let jt=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;W.envMap=N.get(T.envMap||W.environment,jt),W.envMapRotation=W.environment!==null&&T.envMap===null?z.environmentRotation:T.envMapRotation,Ut===void 0&&(T.addEventListener("dispose",he),Ut=new Map,W.programs=Ut,W.programVariants=new Map);let me=Ut.get(dt);if(me!==void 0){if(W.currentProgram===me&&W.lightsStateVersion===Vt)return tl(T,Pt),me}else Pt.uniforms=ht.getUniforms(T),Z!==null&&T.isNodeMaterial&&Z.build(T,X,Pt),T.onBeforeCompile(Pt,D),me=ht.acquireProgram(Pt,dt),Ut.set(dt,me),W.uniforms=Pt.uniforms;let kt=W.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(kt.clippingPlanes=lt.uniform),tl(T,Pt),W.needsLights=bs(T),W.lightsStateVersion=Vt,W.needsLights&&(kt.ambientLightColor.value=K.state.ambient,kt.sunLights.value=K.state.sun,kt.sunLightShadows.value=K.state.sunShadow,kt.directionalLights.value=K.state.directional,kt.directionalLightShadows.value=K.state.directionalShadow,kt.spotLights.value=K.state.spot,kt.spotLightShadows.value=K.state.spotShadow,kt.rectAreaLights.value=K.state.rectArea,kt.ltc_1.value=K.state.rectAreaLTC1,kt.ltc_2.value=K.state.rectAreaLTC2,kt.pointLights.value=K.state.point,kt.pointLightShadows.value=K.state.pointShadow,kt.hemisphereLights.value=K.state.hemi,kt.sunShadowMatrix.value=K.state.sunShadowMatrix,kt.sunShadowCascade.value=K.state.sunShadowCascade,kt.directionalShadowMatrix.value=K.state.directionalShadowMatrix,kt.spotLightMatrix.value=K.state.spotLightMatrix,kt.spotLightMap.value=K.state.spotLightMap,kt.pointShadowMatrix.value=K.state.pointShadowMatrix),W.numLightProbeGrids=Ms(R.state.lightProbeGridArray),W.currentProgram=me,W.uniformsList=null,me}function kh(T,z,X,W,K){let bt=$t.get(T),Vt=bt.currentProgram.id+","+W+","+K,Pt=bt.programVariants.get(Vt);return Pt===void 0?(Pt=Ss(T,z,X),bt.programVariants.set(Vt,Pt)):(bt.currentProgram=Pt,bt.uniformsList=null,bt.outputColorSpace=W,bt.toneMapping=K),Pt}function ja(T){if(T.uniformsList===null){let z=T.currentProgram.getUniforms();T.uniformsList=Yr.seqWithValue(z.seq,T.uniforms)}return T.uniformsList}function tl(T,z){let X=$t.get(T);X.outputColorSpace=z.outputColorSpace,X.batching=z.batching,X.batchingColor=z.batchingColor,X.instancing=z.instancing,X.instancingColor=z.instancingColor,X.instancingMorph=z.instancingMorph,X.skinning=z.skinning,X.morphTargets=z.morphTargets,X.morphNormals=z.morphNormals,X.morphColors=z.morphColors,X.morphTargetsCount=z.morphTargetsCount,X.numClippingPlanes=z.numClippingPlanes,X.numIntersection=z.numClipIntersection,X.vertexAlphas=z.vertexAlphas,X.vertexTangents=z.vertexTangents,X.toneMapping=z.toneMapping}function Gh(T,z,X,W,K){z.isScene!==!0&&(z=fe),ne.resetTextureUnits();let bt=z.fog,Vt=W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial?z.environment:null,Pt=tt===null?D.outputColorSpace:tt.isXRRenderTarget===!0?tt.texture.colorSpace:Me.workingColorSpace,dt=W.isMeshStandardMaterial||W.isMeshLambertMaterial&&!W.envMap||W.isMeshPhongMaterial&&!W.envMap,Ut=N.get(W.envMap||Vt,dt),jt=W.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,me=!!X.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),kt=!!X.morphAttributes.position,ge=!!X.morphAttributes.normal,Oe=!!X.morphAttributes.color,Ee=yn;W.toneMapped&&(tt===null||tt.isXRRenderTarget===!0)&&(Ee=D.toneMapping);let ae=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,Ge=ae!==void 0?ae.length:0,Wt=$t.get(W),Ye=R.state.lights;if(yt===!0&&(Xt===!0||T!==ct)){let Ne=T===ct&&W.id===j;lt.setState(W,T,Ne)}let we=!1,Ci=!1;W.version===Wt.__version?Wt.needsLights&&Wt.lightsStateVersion!==Ye.state.version||K.isBatchedMesh&&Wt.batching===!1||!K.isBatchedMesh&&Wt.batching===!0||K.isBatchedMesh&&Wt.batchingColor===!0&&K._colorsTexture===null||K.isBatchedMesh&&Wt.batchingColor===!1&&K._colorsTexture!==null||K.isInstancedMesh&&Wt.instancing===!1||!K.isInstancedMesh&&Wt.instancing===!0||K.isSkinnedMesh&&Wt.skinning===!1||!K.isSkinnedMesh&&Wt.skinning===!0||K.isInstancedMesh&&Wt.instancingColor===!0&&K.instanceColor===null||K.isInstancedMesh&&Wt.instancingColor===!1&&K.instanceColor!==null||K.isInstancedMesh&&Wt.instancingMorph===!0&&K.morphTexture===null||K.isInstancedMesh&&Wt.instancingMorph===!1&&K.morphTexture!==null||Wt.envMap!==Ut||W.fog===!0&&Wt.fog!==bt||Wt.numClippingPlanes!==void 0&&(Wt.numClippingPlanes!==lt.numPlanes||Wt.numIntersection!==lt.numIntersection)||Wt.vertexAlphas!==jt||Wt.vertexTangents!==me||Wt.morphTargets!==kt||Wt.morphNormals!==ge||Wt.morphColors!==Oe||Wt.morphTargetsCount!==Ge||Wt.numLightProbeGrids!==Ms(R.state.lightProbeGridArray)?we=!0:(Wt.outputColorSpace!==Pt||Wt.toneMapping!==Ee)&&(Ci=!0):(we=!0,Wt.__version=W.version);let Qe=Wt.currentProgram;(we===!0||Ci===!0)&&(Qe=Ci===!0?kh(W,z,K,Pt,Ee):Ss(W,z,K),Z&&W.isNodeMaterial&&Z.onUpdateProgram(W,Qe,Wt));let Kn=!1,Pi=!1,Yi=!1,be=Qe.getUniforms(),We=Wt.uniforms;if(Et.useProgram(Qe.program)&&(Kn=!0,Pi=!0,Yi=!0),W.id!==j&&(j=W.id,Pi=!0),Kn||ct!==T){Et.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),be.setValue(G,"projectionMatrix",T.projectionMatrix),be.setValue(G,"viewMatrix",T.matrixWorldInverse);let Je=be.map.cameraPosition;Je!==void 0&&Je.setValue(G,oe.setFromMatrixPosition(T.matrixWorld)),Ie.logarithmicDepthBuffer&&be.setValue(G,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&be.setValue(G,"isOrthographic",T.isOrthographicCamera===!0),ct!==T&&(ct=T,Pi=!0,Yi=!0)}if(Wt.needsLights&&(Ye.state.sunShadowMap.length>0&&be.setValue(G,"sunShadowMap",Ye.state.sunShadowMap,ne),Ye.state.directionalShadowMap.length>0&&be.setValue(G,"directionalShadowMap",Ye.state.directionalShadowMap,ne),Ye.state.spotShadowMap.length>0&&be.setValue(G,"spotShadowMap",Ye.state.spotShadowMap,ne),Ye.state.pointShadowMap.length>0&&be.setValue(G,"pointShadowMap",Ye.state.pointShadowMap,ne)),K.isSkinnedMesh){be.setOptional(G,K,"bindMatrix"),be.setOptional(G,K,"bindMatrixInverse");let Ne=K.skeleton;Ne&&(Ne.boneTexture===null&&Ne.computeBoneTexture(),be.setValue(G,"boneTexture",Ne.boneTexture,ne))}K.isBatchedMesh&&(be.setOptional(G,K,"batchingTexture"),be.setValue(G,"batchingTexture",K._matricesTexture,ne),be.setOptional(G,K,"batchingIdTexture"),be.setValue(G,"batchingIdTexture",K._indirectTexture,ne),be.setOptional(G,K,"batchingColorTexture"),K._colorsTexture!==null&&be.setValue(G,"batchingColorTexture",K._colorsTexture,ne));let wi=X.morphAttributes;if((wi.position!==void 0||wi.normal!==void 0||wi.color!==void 0)&&U.update(K,X,Qe),(Pi||Wt.receiveShadow!==K.receiveShadow)&&(Wt.receiveShadow=K.receiveShadow,be.setValue(G,"receiveShadow",K.receiveShadow)),(W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial)&&W.envMap===null&&z.environment!==null&&(We.envMapIntensity.value=z.environmentIntensity),We.dfgLUT!==void 0&&(We.dfgLUT.value=X1()),Pi){if(be.setValue(G,"toneMappingExposure",D.toneMappingExposure),Wt.needsLights&&uo(We,Yi),bt&&W.fog===!0&&At.refreshFogUniforms(We,bt),At.refreshMaterialUniforms(We,W,Nt,Jt,R.state.transmissionRenderTarget[T.id]),Wt.needsLights&&Wt.numLightProbeGrids>0){let Ne=P,Je=0;for(let Qt of R.state.lightProbeGridArray)Qt.texture!==null&&(Ne.textures[Je]=Qt.texture,Ne.min[Je]=Qt.boundingBox.min,Ne.max[Je]=Qt.boundingBox.max,Ne.resolution[Je]=Qt.resolution,Ne.intensity[Je]=Qt.intensity,Je++);for(let Qt in Ne)Ne[Qt].length=Je;We.probesSH.value=Ne.textures,We.probesMin.value=Ne.min,We.probesMax.value=Ne.max,We.probesResolution.value=Ne.resolution,We.probesIntensity.value=Ne.intensity}Yr.upload(G,ja(Wt),We,ne)}if(W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(Yr.upload(G,ja(Wt),We,ne),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&be.setValue(G,"center",K.center),be.setValue(G,"modelViewMatrix",K.modelViewMatrix),be.setValue(G,"normalMatrix",K.normalMatrix),be.setValue(G,"modelMatrix",K.matrixWorld),W.uniformsGroups!==void 0){let Ne=W.uniformsGroups;for(let Je=0,Qt=Ne.length;Je<Qt;Je++){let Ri=Ne[Je];Ot.update(Ri,Qe),Ot.bind(Ri,Qe)}}return Qe}function uo(T,z){T.ambientLightColor.needsUpdate=z,T.sunLights.needsUpdate=z,T.sunLightShadows.needsUpdate=z,T.directionalLights.needsUpdate=z,T.directionalLightShadows.needsUpdate=z,T.pointLights.needsUpdate=z,T.pointLightShadows.needsUpdate=z,T.spotLights.needsUpdate=z,T.spotLightShadows.needsUpdate=z,T.rectAreaLights.needsUpdate=z,T.hemisphereLights.needsUpdate=z}function bs(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return Y},this.getActiveMipmapLevel=function(){return it},this.getRenderTarget=function(){return tt},this.setRenderTargetTextures=function(T,z,X){let W=$t.get(T);W.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),$t.get(T.texture).__webglTexture=z,$t.get(T.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:X,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,z){let X=$t.get(T);X.__webglFramebuffer=z,X.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(T,z=0,X=0){tt=T,Y=z,it=X;let W=null,K=!1,bt=!1;if(T){let Pt=$t.get(T);if(Pt.__useDefaultFramebuffer!==void 0){Et.bindFramebuffer(G.FRAMEBUFFER,Pt.__webglFramebuffer),xt.copy(T.viewport),St.copy(T.scissor),Bt=T.scissorTest,Et.viewport(xt),Et.scissor(St),Et.setScissorTest(Bt),j=-1;return}else if(Pt.__webglFramebuffer===void 0)ne.setupRenderTarget(T);else if(Pt.__hasExternalTextures)ne.rebindTextures(T,$t.get(T.texture).__webglTexture,$t.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let jt=T.depthTexture;if(Pt.__boundDepthTexture!==jt){if(jt!==null&&$t.has(jt)&&(T.width!==jt.image.width||T.height!==jt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ne.setupDepthRenderbuffer(T)}}let dt=T.texture;(dt.isData3DTexture||dt.isDataArrayTexture||dt.isCompressedArrayTexture)&&(bt=!0);let Ut=$t.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Ut[z])?W=Ut[z][X]:W=Ut[z],K=!0):T.samples>0&&ne.useMultisampledRTT(T)===!1?W=$t.get(T).__webglMultisampledFramebuffer:Array.isArray(Ut)?W=Ut[X]:W=Ut,xt.copy(T.viewport),St.copy(T.scissor),Bt=T.scissorTest}else xt.copy(Kt).multiplyScalar(Nt).round(),St.copy(de).multiplyScalar(Nt).round(),Bt=Se;if(X!==0&&(W=V),Et.bindFramebuffer(G.FRAMEBUFFER,W)&&Et.drawBuffers(T,W),Et.viewport(xt),Et.scissor(St),Et.setScissorTest(Bt),K){let Pt=$t.get(T.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_CUBE_MAP_POSITIVE_X+z,Pt.__webglTexture,X)}else if(bt){let Pt=z;for(let dt=0;dt<T.textures.length;dt++){let Ut=$t.get(T.textures[dt]);G.framebufferTextureLayer(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0+dt,Ut.__webglTexture,X,Pt)}}else if(T!==null&&X!==0){let Pt=$t.get(T.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,Pt.__webglTexture,X)}j=-1};function fo(T){let z=$t.get(T);return(z.__readFormat!==T.format||z.__readType!==T.type)&&(z.__readFormat=T.format,z.__readType=T.type,z.__formatReadable=Ie.textureFormatReadable(T.format),z.__typeReadable=Ie.textureTypeReadable(T.type)),z}this.readRenderTargetPixels=function(T,z,X,W,K,bt,Vt,Pt=0){if(!(T&&T.isWebGLRenderTarget)){ee("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let dt=$t.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Vt!==void 0&&(dt=dt[Vt]),Array.isArray(dt)&&(dt=dt[0]),dt){let Ut=Et.getBoundFramebuffer(G.READ_FRAMEBUFFER);Et.bindFramebuffer(G.READ_FRAMEBUFFER,dt);try{let jt=T.textures[Pt],me=jt.format,kt=jt.type;T.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+Pt);let ge=fo(jt);if(ge.__formatReadable===!1){ee("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ge.__typeReadable===!1){ee("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=T.width-W&&X>=0&&X<=T.height-K&&G.readPixels(z,X,W,K,Mt.convert(me),Mt.convert(kt),bt)}finally{Et.bindFramebuffer(G.READ_FRAMEBUFFER,Ut)}}},this.readRenderTargetPixelsAsync=async function(T,z,X,W,K,bt,Vt,Pt=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let dt=$t.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Vt!==void 0&&(dt=dt[Vt]),Array.isArray(dt)&&(dt=dt[0]),dt)if(z>=0&&z<=T.width-W&&X>=0&&X<=T.height-K){let Ut=Et.getBoundFramebuffer(G.READ_FRAMEBUFFER);Et.bindFramebuffer(G.READ_FRAMEBUFFER,dt);let jt=T.textures[Pt],me=jt.format,kt=jt.type;T.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+Pt);let ge=fo(jt);if(ge.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ge.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Oe=G.createBuffer();G.bindBuffer(G.PIXEL_PACK_BUFFER,Oe),G.bufferData(G.PIXEL_PACK_BUFFER,bt.byteLength,G.STREAM_READ),G.readPixels(z,X,W,K,Mt.convert(me),Mt.convert(kt),0),G.bindBuffer(G.PIXEL_PACK_BUFFER,null),Et.bindFramebuffer(G.READ_FRAMEBUFFER,Ut);let Ee=G.fenceSync(G.SYNC_GPU_COMMANDS_COMPLETE,0);return G.flush(),await nm(G,Ee,4),G.bindBuffer(G.PIXEL_PACK_BUFFER,Oe),G.getBufferSubData(G.PIXEL_PACK_BUFFER,0,bt),G.bindBuffer(G.PIXEL_PACK_BUFFER,null),G.deleteBuffer(Oe),G.deleteSync(Ee),bt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,z=null,X=0){let W=Math.pow(2,-X),K=Math.floor(T.image.width*W),bt=Math.floor(T.image.height*W),Vt=z!==null?z.x:0,Pt=z!==null?z.y:0;ne.setTexture2D(T,0),Et.activeTexture(G.TEXTURE0),G.copyTexSubImage2D(G.TEXTURE_2D,X,0,0,Vt,Pt,K,bt),Et.unbindTexture()},this.copyTextureToTexture=function(T,z,X=null,W=null,K=0,bt=0){let Vt,Pt,dt,Ut,jt,me,kt,ge,Oe,Ee=T.isCompressedTexture?T.mipmaps[bt]:T.image;if(X!==null)Vt=X.max.x-X.min.x,Pt=X.max.y-X.min.y,dt=X.isBox3?X.max.z-X.min.z:1,Ut=X.min.x,jt=X.min.y,me=X.isBox3?X.min.z:0;else{let be=Math.pow(2,-K);Vt=Math.floor(T.width*be),Pt=Math.floor(T.height*be),T.isDataArrayTexture?dt=Ee.depth:T.isData3DTexture?dt=Math.floor(Ee.depth*be):dt=1,Ut=0,jt=0,me=0}W!==null?(kt=W.x,ge=W.y,Oe=W.z):(kt=0,ge=0,Oe=0);let ae=Mt.convert(z.format),Ge=Mt.convert(z.type),Wt;z.isData3DTexture?(ne.setTexture3D(z,0),Wt=G.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(ne.setTexture2DArray(z,0),Wt=G.TEXTURE_2D_ARRAY):(ne.setTexture2D(z,0),Wt=G.TEXTURE_2D),Et.activeTexture(G.TEXTURE0),Et.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,z.flipY),Et.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),Et.pixelStorei(G.UNPACK_ALIGNMENT,z.unpackAlignment);let Ye=Et.getParameter(G.UNPACK_ROW_LENGTH),we=Et.getParameter(G.UNPACK_IMAGE_HEIGHT),Ci=Et.getParameter(G.UNPACK_SKIP_PIXELS),Qe=Et.getParameter(G.UNPACK_SKIP_ROWS),Kn=Et.getParameter(G.UNPACK_SKIP_IMAGES);Et.pixelStorei(G.UNPACK_ROW_LENGTH,Ee.width),Et.pixelStorei(G.UNPACK_IMAGE_HEIGHT,Ee.height),Et.pixelStorei(G.UNPACK_SKIP_PIXELS,Ut),Et.pixelStorei(G.UNPACK_SKIP_ROWS,jt),Et.pixelStorei(G.UNPACK_SKIP_IMAGES,me);let Pi=T.isDataArrayTexture||T.isData3DTexture,Yi=z.isDataArrayTexture||z.isData3DTexture;if(T.isDepthTexture){let be=$t.get(T),We=$t.get(z),wi=$t.get(be.__renderTarget),Ne=$t.get(We.__renderTarget);Et.bindFramebuffer(G.READ_FRAMEBUFFER,wi.__webglFramebuffer),Et.bindFramebuffer(G.DRAW_FRAMEBUFFER,Ne.__webglFramebuffer);for(let Je=0;Je<dt;Je++)Pi&&(G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,$t.get(T).__webglTexture,K,me+Je),G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,$t.get(z).__webglTexture,bt,Oe+Je)),G.blitFramebuffer(Ut,jt,Ut+Vt,jt+Pt,kt,ge,kt+Vt,ge+Pt,G.DEPTH_BUFFER_BIT,G.NEAREST);Et.bindFramebuffer(G.READ_FRAMEBUFFER,null),Et.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else if(K!==0||T.isRenderTargetTexture||$t.has(T)){let be=$t.get(T),We=$t.get(z);Et.bindFramebuffer(G.READ_FRAMEBUFFER,q),Et.bindFramebuffer(G.DRAW_FRAMEBUFFER,et);for(let wi=0;wi<dt;wi++)Pi?G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,be.__webglTexture,K,me+wi):G.framebufferTexture2D(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,be.__webglTexture,K),Yi?G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,We.__webglTexture,bt,Oe+wi):G.framebufferTexture2D(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,We.__webglTexture,bt),K!==0?G.blitFramebuffer(Ut,jt,Ut+Vt,jt+Pt,kt,ge,kt+Vt,ge+Pt,G.COLOR_BUFFER_BIT,G.NEAREST):Yi?G.copyTexSubImage3D(Wt,bt,kt,ge,Oe+wi,Ut,jt,Vt,Pt):G.copyTexSubImage2D(Wt,bt,kt,ge,Ut,jt,Vt,Pt);Et.bindFramebuffer(G.READ_FRAMEBUFFER,null),Et.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else Yi?T.isDataTexture||T.isData3DTexture?G.texSubImage3D(Wt,bt,kt,ge,Oe,Vt,Pt,dt,ae,Ge,Ee.data):z.isCompressedArrayTexture?G.compressedTexSubImage3D(Wt,bt,kt,ge,Oe,Ee.width,Ee.height,dt,ae,Ee.data):G.texSubImage3D(Wt,bt,kt,ge,Oe,Vt,Pt,dt,ae,Ge,Ee):T.isDataTexture?G.texSubImage2D(G.TEXTURE_2D,bt,kt,ge,Vt,Pt,ae,Ge,Ee.data):T.isCompressedTexture?G.compressedTexSubImage2D(G.TEXTURE_2D,bt,kt,ge,Ee.width,Ee.height,ae,Ee.data):G.texSubImage2D(G.TEXTURE_2D,bt,kt,ge,Vt,Pt,ae,Ge,Ee);Et.pixelStorei(G.UNPACK_ROW_LENGTH,Ye),Et.pixelStorei(G.UNPACK_IMAGE_HEIGHT,we),Et.pixelStorei(G.UNPACK_SKIP_PIXELS,Ci),Et.pixelStorei(G.UNPACK_SKIP_ROWS,Qe),Et.pixelStorei(G.UNPACK_SKIP_IMAGES,Kn),bt===0&&z.generateMipmaps===!0&&z.mipmapsAutoUpdate===!0&&G.generateMipmap(Wt),Et.unbindTexture()},this.initRenderTarget=function(T){$t.get(T).__webglFramebuffer===void 0&&ne.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?ne.setTextureCube(T,0):T.isData3DTexture?ne.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?ne.setTexture2DArray(T,0):ne.setTexture2D(T,0),Et.unbindTexture()},this.resetState=function(){Y=0,it=0,tt=null,Et.reset(),It.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Hi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Me._getDrawingBufferColorSpace(t),e.unpackColorSpace=Me._getUnpackColorSpace()}};var $r={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var Fi=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},q1=new zs(-1,1,1,-1,0,1),Ed=class extends hi{constructor(){super(),this.setAttribute("position",new Pe([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Pe([0,2,0,0,2,0],2))}},Y1=new Ed,ds=class{constructor(t){this._mesh=new $e(Y1,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,q1)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var Mh=class extends Fi{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof qe?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=qn.clone(t.uniforms),this.material=new qe({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new ds(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Da=class extends Fi{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){let r=t.getContext(),a=t.state;a.buffers.color.setMask(!1),a.buffers.depth.setMask(!1),a.buffers.color.setLocked(!0),a.buffers.depth.setLocked(!0);let l,h;this.inverse?(l=0,h=1):(l=1,h=0),a.buffers.stencil.setTest(!0),a.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),a.buffers.stencil.setFunc(r.ALWAYS,l,4294967295),a.buffers.stencil.setClear(h),a.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),a.buffers.color.setLocked(!1),a.buffers.depth.setLocked(!1),a.buffers.color.setMask(!0),a.buffers.depth.setMask(!0),a.buffers.stencil.setLocked(!1),a.buffers.stencil.setFunc(r.EQUAL,1,4294967295),a.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),a.buffers.stencil.setLocked(!0)}},Sh=class extends Fi{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var bh=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let n=t.getSize(new mt);this._width=n.width,this._height=n.height,e=new Ke(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:ii}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Mh($r),this.copyPass.material.blending=Hn,this.timer=new ks}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){this.timer.update(),t===void 0&&(t=this.timer.getDelta());let e=this.renderer.getRenderTarget(),n=!1;for(let r=0,a=this.passes.length;r<a;r++){let l=this.passes[r];if(l.enabled!==!1){if(l.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(r),l.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),l.needsSwap){if(n){let h=this.renderer.getContext(),u=this.renderer.state.buffers.stencil;u.setFunc(h.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),u.setFunc(h.EQUAL,1,4294967295)}this.swapBuffers()}Da!==void 0&&(l instanceof Da?n=!0:l instanceof Sh&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new mt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let n=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(n,r),this.renderTarget2.setSize(n,r);for(let a=0;a<this.passes.length;a++)this.passes[a].setSize(n,r)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var wh=class extends Fi{constructor(t,e,n=null,r=null,a=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=r,this.clearAlpha=a,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new ie}render(t,e,n){let r=t.autoClear;t.autoClear=!1;let a,l;this.overrideMaterial!==null&&(l=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(a=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(a),this.overrideMaterial!==null&&(this.scene.overrideMaterial=l),t.autoClear=r}};var Xm={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new ie(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var Qr=class s extends Fi{constructor(t,e=1,n,r){super(),this.strength=e,this.radius=n,this.threshold=r,this.resolution=t!==void 0?new mt(t.x,t.y):new mt(256,256),this.clearColor=new ie(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let a=Math.round(this.resolution.x/2),l=Math.round(this.resolution.y/2);this.renderTargetBright=new Ke(a,l,{type:ii,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let p=0;p<this.nMips;p++){let g=new Ke(a,l,{type:ii,depthBuffer:!1});g.texture.name="UnrealBloomPass.h"+p,g.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(g);let m=new Ke(a,l,{type:ii,depthBuffer:!1});m.texture.name="UnrealBloomPass.v"+p,m.texture.generateMipmaps=!1,this.renderTargetsVertical.push(m),a=Math.round(a/2),l=Math.round(l/2)}let h=Xm;this.highPassUniforms=qn.clone(h.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new qe({uniforms:this.highPassUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader}),this.separableBlurMaterials=[];let u=[6,10,14,18,22];a=Math.round(this.resolution.x/2),l=Math.round(this.resolution.y/2);for(let p=0;p<this.nMips;p++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(u[p])),this.separableBlurMaterials[p].uniforms.invSize.value=new mt(1/a,1/l),a=Math.round(a/2),l=Math.round(l/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let d=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=d,this.bloomTintColors=[new k(1,1,1),new k(1,1,1),new k(1,1,1),new k(1,1,1),new k(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=qn.clone($r.uniforms),this.blendMaterial=new qe({uniforms:this.copyUniforms,vertexShader:$r.vertexShader,fragmentShader:$r.fragmentShader,premultipliedAlpha:!0,blending:Vs,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new ie,this._oldClearAlpha=1,this._basic=new kn,this._fsQuad=new ds(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),r=Math.round(e/2);this.renderTargetBright.setSize(n,r);for(let a=0;a<this.nMips;a++)this.renderTargetsHorizontal[a].setSize(n,r),this.renderTargetsVertical[a].setSize(n,r),this.separableBlurMaterials[a].uniforms.invSize.value=new mt(1/n,1/r),n=Math.round(n/2),r=Math.round(r/2)}render(t,e,n,r,a){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let l=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),a&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let h=this.renderTargetBright;for(let u=0;u<this.nMips;u++)this._fsQuad.material=this.separableBlurMaterials[u],this.separableBlurMaterials[u].uniforms.colorTexture.value=h.texture,this.separableBlurMaterials[u].uniforms.direction.value=s.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[u]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[u].uniforms.colorTexture.value=this.renderTargetsHorizontal[u].texture,this.separableBlurMaterials[u].uniforms.direction.value=s.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[u]),t.clear(),this._fsQuad.render(t),h=this.renderTargetsVertical[u];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,a&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(n),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=l}_getSeparableBlurMaterial(t){let e=[],n=t/3;for(let l=0;l<t;l++)e.push(.39894*Math.exp(-.5*l*l/(n*n))/n);let r=[],a=[];for(let l=1;l<t;l+=2){let h=e[l],u=l+1<t?e[l+1]:0,d=h+u;r.push((l*h+(l+1)*u)/d),a.push(d)}return new qe({defines:{KERNEL_PAIRS:r.length},uniforms:{colorTexture:{value:null},invSize:{value:new mt(.5,.5)},direction:{value:new mt(.5,.5)},centerWeight:{value:e[0]},gaussianOffsets:{value:r},gaussianWeights:{value:a}},vertexShader:`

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

				}`})}_getCompositeMaterial(t){return new qe({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};Qr.BlurDirectionX=new mt(1,0);Qr.BlurDirectionY=new mt(0,1);var Oa={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var Th=class extends Fi{constructor(){super(),this.isOutputPass=!0,this.uniforms=qn.clone(Oa.uniforms),this.material=new Gr({name:Oa.name,uniforms:this.uniforms,vertexShader:Oa.vertexShader,fragmentShader:Oa.fragmentShader}),this._fsQuad=new ds(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},Me.getTransfer(this._outputColorSpace)===Ce&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===ma?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===ga?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===_a?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Ws?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===xa?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===ya?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===va&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Ua=new k;function Zi(s,t,e,n,r,a){let l=2*Math.PI*r/4,h=Math.max(a-2*r,0),u=Math.PI/4;Ua.copy(t),Ua[n]=0,Ua.normalize();let d=.5*l/(l+h),p=1-Ua.angleTo(s)/u;return Math.sign(Ua[e])===1?p*d:h/(l+h)+d+d*(1-p)}var Eh=class s extends xn{constructor(t=1,e=1,n=1,r=2,a=.1){let l=r*2+1;if(a=Math.min(t/2,e/2,n/2,a),super(1,1,1,l,l,l),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:r,radius:a},l===1)return;let h=this.toNonIndexed();this.index=null,this.attributes.position=h.attributes.position,this.attributes.normal=h.attributes.normal,this.attributes.uv=h.attributes.uv;let u=new k,d=new k,p=new k(t,e,n).divideScalar(2).subScalar(a),g=this.attributes.position.array,m=this.attributes.normal.array,_=this.attributes.uv.array,y=g.length/6,b=new k,M=.5/l;for(let x=0,A=0;x<g.length;x+=3,A+=2)switch(u.fromArray(g,x),d.copy(u),d.x-=Math.sign(d.x)*M,d.y-=Math.sign(d.y)*M,d.z-=Math.sign(d.z)*M,d.normalize(),g[x+0]=p.x*Math.sign(u.x)+d.x*a,g[x+1]=p.y*Math.sign(u.y)+d.y*a,g[x+2]=p.z*Math.sign(u.z)+d.z*a,m[x+0]=d.x,m[x+1]=d.y,m[x+2]=d.z,Math.floor(x/y)){case 0:b.set(1,0,0),_[A+0]=Zi(b,d,"z","y",a,n),_[A+1]=1-Zi(b,d,"y","z",a,e);break;case 1:b.set(-1,0,0),_[A+0]=1-Zi(b,d,"z","y",a,n),_[A+1]=1-Zi(b,d,"y","z",a,e);break;case 2:b.set(0,1,0),_[A+0]=1-Zi(b,d,"x","z",a,t),_[A+1]=Zi(b,d,"z","x",a,n);break;case 3:b.set(0,-1,0),_[A+0]=1-Zi(b,d,"x","z",a,t),_[A+1]=1-Zi(b,d,"z","x",a,n);break;case 4:b.set(0,0,1),_[A+0]=1-Zi(b,d,"x","y",a,t),_[A+1]=1-Zi(b,d,"y","x",a,e);break;case 5:b.set(0,0,-1),_[A+0]=Zi(b,d,"x","y",a,t),_[A+1]=1-Zi(b,d,"y","x",a,e);break}}static fromJSON(t){return new s(t.width,t.height,t.depth,t.segments,t.radius)}};var ms=matchMedia("(prefers-reduced-motion:reduce)").matches,Qm={NW:[-1,-1],N:[0,-1],NE:[1,-1],W:[-1,0],CENTRE:[0,0],E:[1,0],SW:[-1,1],S:[0,1],SE:[1,1]},Zm={good:3130770,okay:16758062,bad:15878447,neutral:9416890},Va=document.getElementById("gl"),vs=new vh({canvas:Va,antialias:!0,powerPreference:"high-performance"});vs.toneMapping=Ws;vs.toneMappingExposure=1.05;vs.shadowMap.enabled=!0;vs.shadowMap.type=Gs;var Tn=new Vo,za=new mi(38,1,.1,600),eo={time:{value:0},dawn:{value:0},sun:{value:new k(1,0,0)}},jm=`uniform float time,dawn; uniform vec3 sun;
float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y);}
vec3 sky(vec3 d){float h=clamp(d.y,0.,1.),s=max(dot(d,sun),0.),side=.5+.5*dot(normalize(d.xz+1e-4),normalize(sun.xz));
 vec3 top=mix(vec3(.008,.03,.07),vec3(.05,.2,.36),dawn);
 vec3 hor=mix(mix(vec3(.03,.09,.15),vec3(.34,.17,.12),side*side),mix(vec3(.3,.36,.42),vec3(1.,.5,.2),side),dawn);
 vec3 c=mix(hor,top,pow(h,.42)); c+=vec3(1.,.42,.12)*pow(s,7.)*(.22+.4*dawn);
 float cl=noise(d.xz/(h+.12)*1.6+time*.012)*noise(d.xz/(h+.12)*4.+3.); c+=vec3(1.,.55,.38)*smoothstep(.25,.7,cl)*(.07+.3*dawn)*smoothstep(0.,.2,h);
 return c;}`,J1=new $e(new sn(300,32,24),new qe({side:ui,depthWrite:!1,uniforms:eo,vertexShader:"varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:jm+`varying vec3 d;void main(){vec3 n=normalize(d);vec3 c=sky(n);
   vec2 g=vec2(atan(n.z,n.x)*70.,n.y*90.);float r=hash(floor(g));float st=step(.985,r)*smoothstep(.35,.0,length(fract(g)-.5));
   c+=st*(.5+.5*sin(time*2.+r*900.))*(1.-dawn)*smoothstep(.03,.3,n.y)*1.4;
   c+=vec3(3.,1.7,.7)*smoothstep(.9985,.9991,dot(n,sun))*smoothstep(-.01,.015,n.y);
   gl_FragColor=vec4(c,1.);}`}));Tn.add(J1);var tg=new $e(new Fr(290,64).rotateX(-Math.PI/2),new qe({uniforms:eo,vertexShader:"varying vec3 w;void main(){vec4 p=modelMatrix*vec4(position,1.);w=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}",fragmentShader:jm+`varying vec3 w;
  float wave(vec2 p){return noise(p*.55+time*.18)*.6+noise(p*1.7-time*.27)*.28+noise(p*4.2+time*.4)*.12;}
  void main(){vec3 v=normalize(w-cameraPosition);float dist=length(w-cameraPosition),e=.06,k=1.1/(1.+dist*.03);float a=wave(w.xz);
   vec3 n=normalize(vec3((a-wave(w.xz+vec2(e,0)))/e*.3*k,1.,(a-wave(w.xz+vec2(0,e)))/e*.3*k));
   vec3 r=reflect(v,n);r.y=abs(r.y);float f=.05+.95*pow(1.-max(dot(-v,n),0.),4.);
   vec3 deep=mix(vec3(.006,.035,.05),vec3(.015,.11,.13),dawn);vec3 c=mix(deep,sky(r),f);
   c+=vec3(1.,.55,.22)*pow(max(dot(r,sun),0.),220.)*(.4+2.2*dawn);
   float q=max(abs(w.x),abs(w.z));c+=vec3(1.,.5,.16)*exp(-max(q-4.3,0.)*1.1)*.16*(.6+a);
   gl_FragColor=vec4(c,1.);}`}));tg.position.y=-.62;Tn.add(tg);var eg=new ua(14865356,4860956,.7);Tn.add(eg);var wn=new Hr(16762250,1);wn.castShadow=!0;wn.shadow.mapSize.set(1024,1024);wn.shadow.bias=-6e-4;wn.shadow.normalBias=.03;Object.assign(wn.shadow.camera,{left:-7,right:7,top:7,bottom:-7,near:1,far:40});Tn.add(wn);var ig=new Hr(16767408,.9);ig.position.set(-8,9,8);Tn.add(ig);var Ud=new pa(16753226,14,9,1.8);Ud.position.set(0,1.6,0);Tn.add(Ud);var Be=(s,t={})=>new Bs({color:s,roughness:.75,...t}),at={glass:Be(6260630,{roughness:.15,metalness:.5}),stone:Be(12101779),stone2:Be(10246722),plaster:Be(15330792),siding:Be(9415078),trim:Be(16777215,{roughness:.5}),grass:Be(6262597,{roughness:1}),soil:Be(5980464),drive:Be(9212052,{roughness:.95}),walk:Be(13617080),car:Be(11875371,{roughness:.3,metalness:.3}),dark:Be(2107437,{roughness:.4}),maple:Be(14248235,{flatShading:!0}),tile:Be(4869975,{roughness:.9}),gold:Be(16760909,{metalness:.9,roughness:.28,emissive:5911040,emissiveIntensity:.6}),wood:Be(7158560),glow:Be(16760944,{emissive:16751157,emissiveIntensity:2.4}),white:Be(16315628,{roughness:.4}),teal:Be(1867654),red:Be(13582122),steel:Be(11451586,{metalness:.7,roughness:.3}),leaf:Be(3967566,{flatShading:!0}),water:Be(3910102,{roughness:.1,emissive:744838,emissiveIntensity:.6}),cloth:Be(15774012)},oi=(s,t,e=0,n=0,r=0,a)=>{let l=new $e(s,t);return l.position.set(e,n,r),l.castShadow=l.receiveShadow=!0,a?.add(l),l},Dt=(s,t,e,n,r,a,l,h)=>oi(new Eh(s,t,e,2,Math.min(s,t,e)*.12),n,r,a,l,h),ei=(s,t,e,n,r,a,l,h,u=20)=>oi(new Vn(s,t,e,u),n,r,a,l,h),Js=(s,t,e,n,r=1)=>{let a=oi(new sn(.09*r,10,10),at.glow,s,t,e,n);return a.scale.y=1.8,a.castShadow=!1,a},so=new De,js=new De;Tn.add(so);so.add(js);var Fd=180,Pd={N:0,NE:45,E:90,SE:135,S:180,SW:225,W:270,NW:315},K1=Object.keys(Pd),Ch=s=>Pd[s]==null?s:K1[(Math.round((Pd[s]-(Fd-180))/45)%8+8)%8];ei(6,5.7,.34,at.grass,0,-.33,0,so,72);ei(5.7,5.2,.3,at.soil,0,-.6,0,so,72);Dt(6.9,.3,6.9,at.stone,0,-.08,0,js);var ln=new De;js.add(ln);var Ph=(s,t,e,n)=>{let r=new De;r.position.set(s,-.16,t),r.scale.setScalar(e),ln.add(r),ei(.07,.11,.9,at.wood,0,.45,0,r,8),[[0,1.35,0,.55],[.32,1.05,.15,.38],[-.3,1.1,-.12,.4],[.05,1.05,-.35,.34]].forEach(([a,l,h,u])=>oi(new Fs(u,1),n,a,l,h,r))};Ph(-3.9,-3.6,1.1,at.maple);Ph(4.1,-3.4,1.25,at.leaf);Ph(4.5,2.6,.8,at.maple);Ph(-.6,-5,.9,at.leaf);{let s=document.createElement("canvas");s.width=s.height=2048;let t=s.getContext("2d");t.translate(1024,1024);let e=()=>{t.clearRect(-1024,-1024,2048,2048),t.strokeStyle=t.fillStyle="#ffd68a",[[1e3,5],[978,2],[790,3]].forEach(([r,a])=>{t.lineWidth=a,t.beginPath(),t.arc(0,0,r,0,7),t.stroke()});for(let r=0;r<360;r+=2.5){t.save(),t.rotate(r*Math.PI/180);let a=r%45===0?60:r%11.25===0?40:18;t.lineWidth=r%45===0?7:3,t.beginPath(),t.moveTo(0,-974),t.lineTo(0,-974+a),t.stroke(),t.restore()}t.textAlign="center",t.textBaseline="middle",["N","NE","E","SE","S","SW","W","NW"].forEach((r,a)=>{t.save(),t.rotate(a*Math.PI/4),t.font=`${r.length>1?72:118}px "Rozha One",serif`,t.fillStyle=r==="N"?"#ff7a55":"#ffe6b8",t.fillText(r,0,-856),t.restore()}),Fa.needsUpdate=!0};Fa=new Ds(s),Fa.colorSpace=ci,Fa.anisotropy=8,e(),document.fonts.load('80px "Rozha One"').then(e);let n=new $e(new rs(17,17).rotateX(-Math.PI/2),new kn({map:Fa,transparent:!0,depthWrite:!1}));n.position.y=-.5,so.add(n),ng=n}var Fa,ng,Ha={},$1=(()=>{let s=document.createElement("canvas");s.width=s.height=256;let t=s.getContext("2d");t.fillStyle="#1d4a63",t.fillRect(0,0,256,256),t.strokeStyle="#5f93ab",t.lineWidth=1;for(let n=32;n<256;n+=32)t.beginPath(),t.moveTo(n,0),t.lineTo(n,256),t.moveTo(0,n),t.lineTo(256,n),t.stroke();t.strokeStyle="#d8eef5",t.lineWidth=5,t.setLineDash([18,12]),t.strokeRect(14,14,228,228);let e=new Ds(s);return e.colorSpace=ci,e})(),qm={kitchen:14278620,toilet:12572376,laundry:13226708,garage:10133411,basement:11051159,furnace:10133411,pooja:15784358,water:10470089,entrance:13808780,plant:9418099},Q1=s=>new qe({transparent:!0,depthWrite:!1,side:Oi,blending:Vs,uniforms:{c:{value:new ie(s)},a:{value:0}},vertexShader:"varying float h;void main(){h=uv.y;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"uniform vec3 c;uniform float a;varying float h;void main(){gl_FragColor=vec4(c,pow(max(1.-h,0.),2.2)*a);}"});for(let[s,[t,e]]of Object.entries(Qm)){let n=new De;n.position.set(t*2.15,.1,e*2.15),js.add(n);let r=Be(s==="CENTRE"?15321487:14203020,{emissive:0}),a=Dt(2.02,.16,2.02,r,0,0,0,n),l=Q1(16777215),h=new $e(new Vn(1,1,3.4,4,1,!0).rotateY(Math.PI/4),l);h.position.y=1.75,n.add(h);let u=new $e(new rs(1.96,1.96).rotateX(-Math.PI/2),new Bs({map:$1,transparent:!0,roughness:.9}));u.position.y=.085,u.receiveShadow=!0,n.add(u);let d=new De;if(d.position.y=.08,d.visible=!1,n.add(d),t||e)for(let[p,g]of[["x",-1],["x",1],["z",-1],["z",1]]){let m=e?p==="z"&&g===-e:p==="x"&&g===-t;for(let[_,y]of m?[[.62,-.68],[.62,.68]]:[[1.98,0]]){let b=p==="z"?[_,.8,.08]:[.08,.8,_],M=p==="z"?[y,.4,g*.95]:[g*.95,.4,y];Dt(...b,at.plaster,...M,d),Dt(b[0]+.03,.05,b[2]+.03,at.trim,M[0],.81,M[2],d)}}Ha[s]={g:n,slab:a,m:r,b:l,top:u,rw:d,build:0,items:[],glow:0,want:0,lift:0}}var Wa=new De,En=new De,j1=new De;js.add(Wa,j1);Wa.add(En);var ai=new De;ai.position.y=.07;Wa.add(ai);var di=(s,t,e,n,r,a=0)=>{let l=new De;return l.position.set(s,t,e),l.rotation.y=a,Dt(n+.16,r+.16,.08,at.trim,0,0,0,l),Dt(n,r,.11,at.glow,0,0,0,l),Dt(.05,r,.14,at.trim,0,0,0,l),Dt(n,.05,.14,at.trim,0,.06,0,l),l},Bd=(s,t,e,n,r,a,l)=>{Dt(s,t,e,at.siding,n,r,a,l);for(let h=1;h<t/.2;h++)oi(new xn(s+.035,.022,e+.035),at.plaster,n,r-t/2+h*.2,a,l)},Rh=(s,t,e,n,r,a,l,h,u=at.siding)=>{let d=new De;d.position.set(n,r,a),d.rotation.y=l,h.add(d);let p=.3,g=Math.atan2(e,s/2),m=Math.hypot(s/2,e)+p,_=new zr([new mt(-s/2,0),new mt(s/2,0),new mt(0,e)]);oi(new aa(_,{depth:t,bevelEnabled:!1}),u,0,0,-t/2,d);for(let y of[-1,1]){let b=Dt(m,.1,t+.6,at.tile,y*(s/4+p/2*Math.cos(g)),e/2-p/2*Math.sin(g)+.05,0,d);b.rotation.z=-y*g;for(let M of[-1,1]){let x=Dt(m,.16,.07,at.trim,y*(s/4+p/2*Math.cos(g)),e/2-p/2*Math.sin(g)+.02,M*(t/2+.31),d);x.rotation.z=-y*g}}return d};Bd(3.9,1.75,5.4,-1.25,.88,-.2,ai);Dt(3.98,.42,5.48,at.stone2,-1.25,.2,-.2,ai);Bd(2.5,1.5,4.2,1.95,.75,.2,ai);Dt(2.56,.42,4.26,at.stone2,1.95,.2,.2,ai);{let s=new De;s.position.set(1.95,0,2.32),ai.add(s),Dt(2,1.2,.08,at.trim,0,.62,0,s);for(let t=0;t<4;t++)Dt(1.84,.25,.12,at.plaster,0,.17+t*.28,0,s);for(let t=-1.5;t<2;t++)Dt(.36,.17,.15,at.glow,t*.44,1.01,0,s)}ai.add(di(-2.35,1.05,2.52,.85,.8),di(-3.22,1.1,1.2,.7,.75,Math.PI/2),di(-3.22,1.1,-1.4,.7,.75,Math.PI/2),di(3.22,.95,.4,.8,.6,Math.PI/2),di(-2.3,1.1,-2.92,.8,.75),di(-.3,1.1,-2.92,.8,.75));var Lh=new De;ln.add(Lh);Dt(.95,1.4,.1,at.trim,-.4,.72,2.52,ai);Dt(.72,1.24,.14,at.car,-.4,.66,2.53,ai);oi(new sn(.05,10,8),at.gold,-.14,.62,2.63,ai);Dt(.4,.24,.16,at.glow,-.4,1.05,2.54,ai);for(let s=-4;s<5;s++)oi(new sn(.06,8,6),s%2?at.cloth:at.maple,-.4+s*.115,1.44-Math.cos(s*.39)*.09,2.64,ai),s%2===0&&(oi(new Os(.04,.13,6),at.leaf,-.4+s*.115,1.33-Math.cos(s*.39)*.09,2.64,ai).rotation.x=Math.PI);Dt(2.6,.14,.95,at.walk,-1.2,.02,3,ai);for(let s of[-2.4,-1.15,0])Dt(.11,1.5,.11,at.trim,s,.82,3.38,ai);Dt(2.8,.09,1.2,at.tile,-1.2,1.64,3.02,ai).rotation.x=.16;Dt(1.9,.06,2.5,at.drive,1.95,-.13,4,Lh);Dt(.7,.05,1.7,at.walk,-.4,-.13,4.2,ln);[[.3,16738877],[.22,16765503],[.14,14696842],[.07,16777215]].forEach(([s,t],e)=>{let n=oi(new Vn(s,s,.02,e%2?8:16),Be(t),-.4,-.09+e*.012,3.85,ln);n.castShadow=!1});for(let s of[-1,1])ei(.07,.05,.05,at.stone2,-.4+s*.42,-.08,3.85,ln),Js(-.4+s*.42,0,3.85,ln,.6);{let s=new De;s.position.set(1.95,-.1,4.1),s.rotation.y=Math.PI/2,s.scale.setScalar(1.05),Lh.add(s),sg=s}var sg;Dt(.05,.5,.05,at.wood,-1.5,.08,5,ln);Dt(.2,.17,.32,at.dark,-1.5,.38,5,ln);for(let s of[-3,-2.55,-2.1])oi(new Fs(.26,1),at.leaf,s,.02,3.72,ln);Bd(3.9,1.45,4.6,-1.25,2.62,-.45,En);Dt(4.06,.12,5.55,at.trim,-1.25,1.86,-.2,En);Rh(4.6,3.9,1.5,-1.25,3.34,-.45,Math.PI/2,En);Rh(2,2,1,-2,3.34,1,0,En,at.plaster);Rh(2.5,4.2,1,1.95,1.57,.2,0,En,at.plaster);En.add(di(-2,2.7,1.87,.8,.75),di(-.35,2.7,1.87,.7,.75),di(-3.22,2.7,.5,.7,.7,Math.PI/2),di(-3.22,2.7,-1.5,.7,.7,Math.PI/2),di(-2.2,2.7,-2.77,.7,.7),di(-.4,2.7,-2.77,.7,.7),di(.72,2.95,-1.2,.6,.55,Math.PI/2));Dt(.6,2.2,.6,at.stone2,-.1,4.4,-1.5,En);Dt(.72,.12,.72,at.stone,-.1,5.52,-1.5,En);var Xa={detached:{walls:ai,roof:En}},Rd=Xa.detached,ka="detached";{let s=new De,t=new De;s.position.y=.07,Wa.add(s,t),Xa.town={walls:s,roof:t},[-1,0,1].forEach(e=>{let n=e*2.2,r=e===0?at.siding:at.stone2;Dt(2.16,1.75,5.4,r,n,.88,-.1,s),Dt(.62,1.2,.12,e===0?at.car:at.dark,n-.55,.62,2.62,s),Dt(.8,1.32,.08,at.trim,n-.55,.66,2.61,s),s.add(di(n+.42,.95,2.62,.72,.8)),Dt(1,.12,.7,at.walk,n-.55,.04,3,s),Dt(1,.08,.75,at.tile,n-.55,1.5,2.95,s),Dt(2.16,1.7,5.4,r,n,2.72,-.1,t),t.add(di(n-.45,2.75,2.62,.62,.85),di(n+.45,2.75,2.62,.62,.85),di(n,2.75,-2.82,.9,.8)),Rh(2,5.2,1,n,3.55,-.1,0,t,r),Dt(.1,1.9,5.5,at.trim,n+1.09,2.7,-.1,t)});for(let e=-4;e<5;e++)oi(new sn(.055,8,6),e%2?at.cloth:at.maple,-.55+e*.09,1.38-Math.cos(e*.39)*.08,2.7,s)}{let s=new De,t=new De;s.position.y=.07,Wa.add(s,t),Xa.condo={walls:s,roof:t};for(let e=0;e<6;e++){let n=e?t:s,r=e?e*1.02+.6:.55,a=e===2;Dt(4.9,.92,4.9,a?at.plaster:at.dark,0,r,0,n),Dt(5.5,.1,5.5,at.trim,0,r+.5,0,n);for(let l of[0,1,2,3]){let h=new De;h.rotation.y=l*Math.PI/2,n.add(h);for(let u=-2;u<3;u++)(a||(u*7+e*5+l*3)%3)&&Dt(.76,.68,.08,a||(u+e+l)%4===0?at.glow:at.glass,u*.92,r,2.46,h);l%2===0&&Dt(5.4,.05,.05,at.steel,0,r-.1,2.72,h)}}Dt(1.6,.7,1.6,at.stone,0,7.1,0,t)}function Ih(s=""){ka=/condo|apartment/i.test(s)?"condo":/town|semi/i.test(s)?"town":"detached",Rd=Xa[ka],Lh.visible=ka==="detached"}function Nh(s){Fd=s??180}var Ld={garage:s=>{Dt(1.3,.34,.62,at.car,0,.3,0,s),Dt(.72,.28,.54,at.dark,-.05,.58,0,s),Dt(.6,.04,.5,at.car,-.05,.74,0,s);for(let t of[-.4,.4])for(let e of[-.3,.3]){let n=ei(.14,.14,.1,at.dark,t,.15,e,s);n.rotation.x=Math.PI/2}for(let t of[-.2,.2])Dt(.04,.08,.12,at.glow,.66,.34,t,s)},fireplace:s=>{Dt(1.1,1.1,.36,at.stone2,0,.55,0,s),Dt(1.3,.1,.5,at.trim,0,1.12,0,s),Dt(.6,.5,.4,at.dark,0,.3,.02,s),Js(-.1,.24,.24,s,1.3),Js(.1,.2,.24,s),Dt(.5,1,.3,at.stone2,0,1.6,-.03,s)},basement:s=>{for(let t=0;t<5;t++)Dt(.9,.1,.24,at.wood,0,.52-t*.11,-.5+t*.24,s);for(let t of[-1,1])Dt(.06,.9,1.3,at.trim,t*.5,.45,0,s)},laundry:s=>{for(let t of[-1,1]){Dt(.6,.8,.6,at.white,t*.33,.4,0,s);let e=ei(.2,.2,.05,at.dark,t*.33,.4,.3,s);e.rotation.x=Math.PI/2}},furnace:s=>{Dt(.55,1.2,.55,at.steel,-.32,.6,0,s),ei(.25,.25,1,at.white,.35,.5,0,s),Js(-.32,.3,.3,s)},entrance:s=>{for(let t of[-1,1])Dt(.18,1.3,.22,at.wood,t*.5,.65,0,s);Dt(1.4,.2,.3,at.wood,0,1.36,0,s),Dt(.78,1.18,.06,at.glow,0,.6,0,s);for(let t=-3;t<4;t++)oi(new sn(.075,10,8),at.cloth,t*.17,1.2-Math.cos(t*.5)*.07,.17,s)},kitchen:s=>{Dt(.5,1.3,.5,at.steel,-.95,.65,-.05,s),Dt(1.4,.6,.6,at.white,0,.3,0,s),Dt(1.46,.07,.66,at.dark,0,.63,0,s),ei(.2,.17,.2,at.steel,.35,.82,0,s),Js(-.35,.78,0,s),Js(-.24,.74,.06,s,.7),Dt(1.4,.1,.3,at.wood,0,1.25,-.18,s)},bedroom:s=>{Dt(1.2,.24,1.5,at.wood,0,.15,0,s),Dt(1.1,.2,1.4,at.white,0,.34,0,s),Dt(1.14,.1,.85,at.teal,0,.45,.26,s),Dt(1.26,.75,.1,at.wood,0,.42,-.75,s);for(let t of[-1,1])Dt(.42,.13,.27,at.cloth,t*.27,.49,-.5,s)},pooja:s=>{Dt(1,.2,.8,at.stone2,0,.1,0,s);for(let t of[-.36,.36])for(let e of[-.26,.26])ei(.05,.05,.7,at.gold,t,.55,e,s);for(let t=0;t<4;t++)Dt(.98-t*.22,.15,.78-t*.17,at.white,0,.97+t*.14,0,s);oi(new Os(.06,.25,12),at.gold,0,1.58,0,s),Js(0,.34,0,s,1.1)},toilet:s=>{ei(.27,.18,.4,at.white,0,.2,.12,s);let t=oi(new ca(.23,.06,10,24),at.white,0,.43,.12,s);t.rotation.x=Math.PI/2,Dt(.62,.6,.22,at.white,0,.6,-.26,s),Dt(1.1,1,.06,at.teal,0,.5,-.45,s)},stairs:s=>{for(let t=0;t<6;t++)Dt(.8,.18*(t+1),.24,t%2?at.stone:at.stone2,0,.09*(t+1),.62-t*.24,s)},water:s=>{ei(.5,.55,.62,at.stone2,0,.31,0,s,28),ei(.43,.43,.05,at.water,0,.62,0,s,28);for(let e of[-1,1])ei(.04,.04,.9,at.wood,e*.48,.8,0,s);let t=ei(.05,.05,1.1,at.wood,0,1.22,0,s);t.rotation.z=Math.PI/2},living:s=>{Dt(1.4,.3,.6,at.teal,0,.24,-.2,s),Dt(1.4,.6,.17,at.teal,0,.5,-.5,s);for(let t of[-1,1])Dt(.17,.45,.62,at.teal,t*.7,.35,-.2,s),Dt(.34,.32,.12,at.cloth,t*.36,.52,-.36,s);ei(.35,.35,.06,at.wood,0,.28,.48,s),ei(.05,.05,.26,at.wood,0,.13,.48,s)},study:s=>{Dt(1.3,.08,.65,at.wood,0,.65,0,s);for(let t of[-1,1])Dt(.08,.62,.58,at.wood,t*.55,.31,0,s);[at.red,at.teal,at.cloth].forEach((t,e)=>Dt(.36-e*.03,.08,.26,t,-.32,.74+e*.08,0,s)),ei(.02,.02,.4,at.gold,.38,.88,-.1,s),oi(new Os(.15,.18,16),at.glow,.38,1.1,-.1,s)},plant:s=>{ei(.28,.2,.42,at.red,0,.21,0,s),[[0,.8,0,.38],[.22,.62,.1,.25],[-.2,.66,-.08,.27]].forEach(([t,e,n,r])=>oi(new Fs(r,1),at.leaf,t,e,n,s))},mirror:s=>{Dt(.9,1.35,.08,at.gold,0,.75,0,s),Dt(.76,1.2,.1,at.steel,0,.75,.01,s),Dt(.6,.1,.4,at.wood,0,.05,0,s)},locker:s=>{Dt(.95,1,.75,at.steel,0,.5,0,s);let t=ei(.18,.18,.08,at.gold,0,.55,.4,s);t.rotation.x=Math.PI/2},other:s=>{ei(.3,.38,.3,at.stone2,0,.15,0,s);let t=oi(new la(.34),at.gold,0,.8,0,s);s.userData.spin=t}};Ld.garage(sg);var zd=46,Id=new Ns(new sn(.07,8,8),new kn({color:new ie(1.9,.62,.1)}),zd),Nd=new Ns(new Vn(.2,.1,.1,10),at.stone2,zd),tS=Array.from({length:zd},(s,t)=>{let e=t*2.4,n=9.5+t*37%100/100*26;return[Math.cos(e)*n,Math.sin(e)*n,t]});Tn.add(Id,Nd);var kd=ms?0:90,Ah=new Ns(new Fr(.075,6).scale(1,.6,1),new Bs({color:16751900,side:Oi,emissive:11749120,emissiveIntensity:.5}),kd||1);Ah.visible=kd>0;Tn.add(Ah);var eS=Array.from({length:kd},()=>[Math.random()*18-9,Math.random()*9,Math.random()*18-9,Math.random()*6]),no=new bh(vs,new Ke(4,4,{type:ii,samples:4}));no.addPass(new wh(Tn,za));var rg=new Qr(new mt(256,256),.42,.6,.95);no.addPass(rg);no.addPass(new Th);var Qs=1,Yn=1,Ga=Math.min(devicePixelRatio,innerWidth<860?1.75:2),Dd={x:0,y:0},fs={x:0,y:0},Gd=()=>{Qs=innerWidth,Yn=innerHeight,za.aspect=Qs/Yn,vs.setPixelRatio(Ga),no.setPixelRatio(Ga),vs.setSize(Qs,Yn,!1),no.setSize(Qs,Yn)};addEventListener("resize",Gd);Gd();function og(s,t){Dd={x:s,y:t}}var Si={az:-.62,pol:1.3,w:11,h:8.6,y:2.1,x:0,z:0},Od={...Si},$s=0,gs=0,an="hero",_s=null,ps=0,Ys=0,ag=.12,Ai=0,Ks=0,lg=null,jr=s=>Object.assign(Od,{x:0,z:0,y:.4},s),Bi={hero(){an="hero",Ks=0,jr({az:-.62,pol:1.3,w:11,h:8.6,y:2.1}),_s=null},type(){an="type",Ks=0,$s=gs=0,_s=null,jr({az:-.5,pol:1.2,w:11,h:ka==="condo"?9.6:8.4,y:ka==="condo"?2.9:2})},board(){an="board",Ks=1,$s=gs=0,_s=null,jr({az:-.5,pol:.78,w:10.6,h:8.6,y:.1})},zone(s){an="zone",Ks=1,$s=gs=0,_s=null;let t=Qm[Ch(s)];if(!t)return Bi.board();let e=ug(),n=[t[0]*Math.cos(e)+t[1]*Math.sin(e),-t[0]*Math.sin(e)+t[1]*Math.cos(e)];jr({az:-.5+n[0]*.3,pol:.82,w:5.4,h:5,x:n[0]*1.9,z:n[1]*1.9,y:.6})},compass(){an="compass",Ks=1,$s=gs=0,jr({az:0,pol:.03,w:16.4,h:16.4,y:0})},report(){an="report",Ks=1,$s=gs=0,_s=null,jr({az:-.75,pol:.9,w:11,h:8.8,y:.2})}},cg=s=>_s=s,hg=s=>ag=s,Jn=s=>lg=s&&Ch(s),ug=()=>(180-Fd)*Math.PI/180,Ym={bad:3,okay:2,good:1,neutral:0},Dh=s=>{let t=s.items.map(e=>e.status).filter(Boolean).sort((e,n)=>Ym[n]-Ym[e])[0];s.want=t?1:0,t&&(s.b.uniforms.c.value.set(Zm[t]),s.m.userData.c=new ie(Zm[t]))},iS=s=>{let t=document.createElement("canvas"),e=t.getContext("2d"),n="600 44px Hind,sans-serif";e.font=n;let r=Math.ceil(e.measureText(s).width)+56;t.width=r,t.height=76,e.font=n,e.fillStyle="#fbf7ef",e.beginPath(),e.roundRect(2,2,r-4,72,36),e.fill(),e.fillStyle="#142630",e.textBaseline="middle",e.fillText(s,28,41);let a=new Ds(t);a.colorSpace=ci;let l=new Zo(new Ur({map:a,depthTest:!1,transparent:!0,color:14211288}));return l.renderOrder=9,l.scale.set(r/76*.42,.42,1),l};function Vd(s,t,e,n){let r=Ha[Ch(t)];if(r&&qm[s]&&r.m.color.set(qm[s]),r&&n&&r.items.filter(u=>u.tag).length<3){var a=iS(n);r.g.add(a),a.position.y=1.95+r.items.filter(u=>u.tag).length*.46}if(!r)return null;let l=new De;(Ld[s]||Ld.other)(l),l.userData.t=0,l.scale.setScalar(.001),r.g.add(l);let h={g:l,status:e,z:r,tag:a};return r.items.push(h),r.items.forEach((u,d)=>{let p=r.items.length;u.s=p===1?1.05:p===2?.66:.52,u.px=p===1?0:d%2?.48:-.48,u.pz=p<3?0:d%4<2?-.48:.48}),Dh(r),h}var dg=(s,t)=>{s&&(s.status=t,Dh(s.z))},Hd=(s,t)=>{let e=Ha[Ch(s)];e&&(e.items.push({status:t,z:e}),Dh(e))},fg=s=>{s&&(s.z.items=s.z.items.filter(t=>t!==s),s.g&&s.z.g.remove(s.g),s.tag&&s.z.g.remove(s.tag),Dh(s.z))},Wd=()=>Object.values(Ha).forEach(s=>{s.items.forEach(t=>{t.g&&s.g.remove(t.g),t.tag&&s.g.remove(t.tag)}),s.items=[],s.want=0}),io=null;Va.addEventListener("pointerdown",s=>{io=[s.clientX,s.clientY],Va.setPointerCapture(s.pointerId)});Va.addEventListener("pointermove",s=>{!io||an==="compass"||($s-=(s.clientX-io[0])*.007,gs=Ra.clamp(gs-(s.clientY-io[1])*.004,-.6,.4),io=[s.clientX,s.clientY])});for(let s of["pointerup","pointercancel"])Va.addEventListener(s,()=>io=null);var Ad=new ks,to=new Le,Jm=new Xi,nS=new nn,Km=new k,$m=new k(1,1,1),sS=new ie(0),Cd=new ie,Ba=0,rS=0,oS=s=>1+2.4*Math.pow(s-1,3)+1.4*Math.pow(s-1,2);vs.setAnimationLoop(s=>{Ad.update(s);let t=Ad.getDelta(),e=Math.min(t,.05),n=Ad.getElapsed(),r=ms?1:1-Math.exp(-e*3.2);eo.time.value=ms?0:n,Ys+=(ag-Ys)*r*.5,eo.dawn.value=Ys;let a=-.03+Ys*.42;eo.sun.value.set(.95,a,-.5).normalize(),wn.position.copy(eo.sun.value).multiplyScalar(16),wn.position.y=Math.max(wn.position.y,5)+3,wn.intensity=.7+Ys*3,eg.intensity=.65+Ys*.8,Ud.intensity=(1-Ys*.7)*14*(.94+.06*Math.sin(n*9)),Ai+=(Ks-Ai)*r*.9;{let y=ug()-js.rotation.y;y=Math.atan2(Math.sin(y),Math.cos(y)),js.rotation.y+=y*r}for(let[y,b]of Object.entries(Xa))b!==Rd&&(b.walls.visible=b.roof.visible=!1);let{roof:l,walls:h}=Rd;ln.scale.y=1-Ai*.45,l.position.y=Ai*9,l.rotation.y=Ai*1.3,l.scale.setScalar(Math.max(.001,1-Ai*Ai)),l.visible=Ai<.9,h.scale.y=Math.max(.001,1-Ai),h.visible=Ai<.9;for(let[y,b]of Object.entries(Ha)){b.glow+=(b.want-b.glow)*r;let M=b.items.some(A=>A.g);b.build+=((M?1:0)-b.build)*(ms?1:Math.min(1,e*3)),b.rw.visible=b.build>.02,b.rw.scale.y=Math.max(.01,b.build),b.top.material.opacity=1-b.build,b.top.visible=b.build<.98;let x=lg===y;b.lift+=((x?.28:0)-b.lift)*(ms?1:Math.min(1,e*10)),b.g.position.y=.1+b.lift+Ai*.02,b.b.uniforms.a.value=(b.glow*(.26+.05*Math.sin(n*2+b.g.position.x))+(x?.25:0))*Ai,x&&!b.want&&b.b.uniforms.c.value.set(16762204),Cd.copy(b.m.userData.c||sS).multiplyScalar(b.glow*.55),x&&Cd.addScalar(.12),b.m.emissive.copy(Cd);for(let A of b.items)if(A.g){let I=A.g.userData;I.t=ms?1:Math.min(1,I.t+e*1.15),A.g.scale.setScalar(Math.max(.001,oS(I.t)*A.s)),A.g.position.set(A.px,.08+(1-I.t)*(1-I.t)*5,A.pz),A.g.rotation.y=(1-I.t)*3-.35,I.spin&&(I.spin.rotation.y=n),A.tag&&(A.tag.material.opacity=Ai*Ra.clamp(I.t*3-2,0,1))}}if(an==="compass"&&_s!=null){let y=(_s*Math.PI/180-ps)%(2*Math.PI);y>Math.PI&&(y-=2*Math.PI),y<-Math.PI&&(y+=2*Math.PI),ps+=y*(ms?1:Math.min(1,e*9))}else an!=="compass"&&(ps=Math.atan2(Math.sin(ps),Math.cos(ps)),ps+=-ps*r);so.rotation.y=ps,ng.material.opacity=.45+.55*Ai;for(let y of["pol","w","h","x","y","z"])Si[y]+=(Od[y]-Si[y])*r;{let y=Od.az-Si.az;Si.az+=y*r}let u=ms||an==="compass"?0:Math.sin(n*.16)*(an==="hero"?.28:.12),d=Si.az+$s+u,p=Ra.clamp(Si.pol+gs,.02,1.45);fs.x+=(Dd.x-fs.x)*r,fs.y+=(Dd.y-fs.y)*r;let g=Qs-fs.x,m=Yn-fs.y,_=Math.max(Si.w/(.689*g/Yn),Si.h/(.689*m/Yn));za.position.set(Si.x+Math.sin(d)*Math.sin(p)*_,Si.y+Math.cos(p)*_,Si.z+Math.cos(d)*Math.sin(p)*_),za.lookAt(Si.x,Si.y,Si.z),za.setViewOffset(Qs,Yn,fs.x/2,fs.y/2,Qs,Yn),tS.forEach(([y,b,M])=>{let x=-.52+Math.sin(n*1.1+M)*.03,A=Math.sin(n*.1+M)*.6;to.makeTranslation(y+A,x,b),Nd.setMatrixAt(M,to),to.compose(Km.set(y+A,x+.13+0,b),Jm.identity(),$m),Id.setMatrixAt(M,to)}),Id.instanceMatrix.needsUpdate=Nd.instanceMatrix.needsUpdate=!0,eS.forEach((y,b)=>{y[1]-=e*.35,y[1]<-.5&&(y[1]=8.5),to.compose(Km.set(y[0]+Math.sin(n*.5+y[3])*.7,y[1],y[2]+Math.cos(n*.4+y[3])*.5),Jm.setFromEuler(nS.set(n+y[3],n*.7+y[3],y[3])),$m),Ah.setMatrixAt(b,to)}),Ah.instanceMatrix.needsUpdate=!0,++rS>60&&document.visibilityState==="visible"&&t<.5&&(Ba+=t>.026?1:-1,Ba=Math.max(Ba,0),Ba>50&&(Ba=0,Ga>1.1?(Ga=Math.max(1,Ga-.35),Gd()):rg.enabled=!1)),no.render(e)});var Uh=L_(mg(),1);async function gg(s,t){let e=await fetch("https://photon.komoot.io/api/?limit=6&lang=en&q="+encodeURIComponent(s),{signal:t});if(!e.ok)throw Error("search");let n=new Set;return(await e.json()).features.map(r=>{let a=r.properties,l=[a.housenumber,a.street].filter(Boolean).join(" ")||a.name||"",h=[a.city||a.town||a.village||a.county,a.state,a.postcode,a.country].filter(Boolean).join(", ");return{line:l,rest:h,lat:r.geometry.coordinates[1],lon:r.geometry.coordinates[0]}}).filter(r=>{let a=r.line+r.rest;return!r.line||n.has(a)?!1:(n.add(a),!0)})}function _g(s,t,e){let n=Uh.default.map(s,{zoomControl:!1,attributionControl:!0,minZoom:14,maxZoom:21,zoomSnap:.25,scrollWheelZoom:"center",touchZoom:"center",doubleClickZoom:"center"}).setView([t,e],19.5);return n.attributionControl.setPrefix(!1),Uh.default.control.zoom({position:"topright"}).addTo(n),Uh.default.tileLayer("https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}",{maxNativeZoom:19,maxZoom:21,attribution:"Imagery: Esri, Maxar, Earthstar Geographics"}).addTo(n),new ResizeObserver(()=>n.invalidateSize()).observe(s),n}var tr={step:5,w:72,d:[128.4,122.2,116.2,110.6,105.2,100,95.1,90.3,85.7,81.2,76.9,72.7,68.5,64.5,60.5,56.5,52.6,48.7,44.9,41.1,37.3,33.5,29.7,26,22.3,18.5,14.8,11.1,7.3,3.6,-.2,-4.1,-7.9,-11.8,-15.8,-19.8,-23.9,-28.1,-32.3,-36.5,-40.9,-45.3,-49.7,-54.2,-58.8,-63.4,-68.1,-72.9,-77.7,-82.6,-87.6,-92.7,-97.9,-103.2,-108.6,-114.3,-120.1,-126.1,-132.3,-138.7,-145.4,-152.2,-159.4,-166.6,-174.1,178.4,170.8,163.3,155.9,148.6,141.6,134.8,109.6,103.6,98.2,93.2,88.6,84.3,80.2,76.4,72.7,69.2,65.8,62.4,59.1,55.8,52.5,49.2,45.8,42.5,39.2,35.8,32.5,29.1,25.8,22.5,19.1,15.8,12.6,9.3,6,2.7,-.6,-4,-7.4,-10.9,-14.5,-18.2,-22,-25.9,-29.9,-33.9,-38.1,-42.3,-46.6,-50.9,-55.3,-59.7,-64.1,-68.6,-73.1,-77.7,-82.3,-87,-91.9,-96.8,-102,-107.4,-113,-119,-125.5,-132.5,-140.1,-148.4,-157.4,-167.2,-177.5,171.8,161.1,150.7,140.9,131.9,123.7,116.3,85.9,81.6,77.9,74.5,71.3,68.5,65.8,63.2,60.7,58.3,55.9,53.5,51,48.5,45.9,43.2,40.4,37.5,34.5,31.5,28.4,25.3,22.1,19,16,13,10,7.1,4.2,1.3,-1.6,-4.5,-7.5,-10.7,-13.9,-17.3,-20.9,-24.6,-28.4,-32.4,-36.4,-40.6,-44.7,-48.9,-53.1,-57.2,-61.4,-65.5,-69.6,-73.7,-77.8,-81.9,-86,-90.2,-94.6,-99.2,-104,-109.3,-115.2,-122,-130.1,-140,-152.5,-168.1,173.5,154.3,137.1,123.1,112.1,103.5,96.5,90.8,64.2,62.2,60.2,58.4,56.7,55.1,53.5,52,50.6,49.1,47.6,46.1,44.4,42.6,40.6,38.5,36.1,33.6,30.9,28,25,21.9,18.9,15.8,12.8,9.9,7.1,4.4,1.8,-.7,-3.1,-5.6,-8.2,-11,-13.9,-17,-20.4,-23.9,-27.7,-31.6,-35.6,-39.6,-43.7,-47.8,-51.7,-55.6,-59.4,-63.1,-66.7,-70.1,-73.5,-76.7,-79.9,-82.9,-86,-89,-92.1,-95.2,-98.6,-102.4,-107,-113.7,-126.7,-172,112.6,91.6,83.3,78.2,74.5,71.5,68.8,66.4,48.9,48.2,47.4,46.5,45.6,44.8,43.9,43.1,42.4,41.6,40.8,39.9,39,37.8,36.4,34.7,32.7,30.5,28,25.2,22.2,19.1,15.8,12.6,9.5,6.5,3.8,1.2,-1.1,-3.3,-5.3,-7.4,-9.5,-11.8,-14.4,-17.2,-20.3,-23.7,-27.4,-31.3,-35.2,-39.2,-43.2,-47.1,-50.8,-54.4,-57.8,-61,-63.9,-66.6,-69,-71.1,-73,-74.6,-75.8,-76.6,-76.7,-76.1,-74.1,-69.8,-61.5,-45.2,-17.3,12.2,30.6,40.3,45.3,48,49.3,49.8,49.8,49.5,38.8,38.7,38.5,38.1,37.6,37.1,36.7,36.2,35.9,35.5,35.2,34.8,34.3,33.6,32.7,31.5,29.9,27.9,25.5,22.8,19.7,16.4,12.9,9.4,6.1,2.9,0,-2.5,-4.7,-6.6,-8.2,-9.8,-11.4,-13.2,-15.3,-17.7,-20.5,-23.8,-27.3,-31.1,-35,-39,-42.8,-46.5,-50,-53.2,-56,-58.6,-60.8,-62.6,-64,-64.9,-65.3,-65.2,-64.3,-62.5,-59.4,-54.8,-48.1,-38.9,-27.1,-13.8,-.6,10.6,19.4,25.8,30.4,33.7,35.9,37.3,38.2,38.7,31.9,32.1,32.1,31.9,31.7,31.4,31.1,30.8,30.6,30.4,30.3,30.2,30,29.7,29.2,28.4,27.1,25.4,23.2,20.4,17.3,13.7,9.9,6.1,2.4,-1.1,-4.1,-6.7,-8.8,-10.4,-11.7,-12.8,-13.9,-15.1,-16.6,-18.5,-20.9,-23.9,-27.2,-30.9,-34.7,-38.5,-42.2,-45.6,-48.7,-51.5,-53.8,-55.6,-57,-57.9,-58.1,-57.8,-56.8,-54.9,-52.1,-48.3,-43.2,-36.8,-29.4,-21.1,-12.7,-4.5,3,9.5,15,19.4,23,25.9,28,29.6,30.8,31.5,26.9,27.2,27.3,27.3,27.1,27,26.7,26.5,26.3,26.2,26.2,26.1,26.1,26,25.8,25.2,24.3,22.8,20.7,18,14.7,10.9,6.8,2.6,-1.5,-5.2,-8.4,-11,-13,-14.5,-15.5,-16.3,-16.9,-17.5,-18.3,-19.6,-21.4,-23.9,-26.9,-30.3,-33.9,-37.5,-40.9,-44,-46.7,-48.9,-50.6,-51.7,-52.3,-52.2,-51.4,-49.9,-47.6,-44.4,-40.4,-35.6,-30.1,-24,-17.8,-11.7,-6,-.7,4.1,8.4,12.3,15.6,18.5,20.9,22.8,24.4,25.5,26.3,23,23.3,23.5,23.5,23.5,23.4,23.2,23,22.8,22.7,22.6,22.6,22.6,22.5,22.4,22,21.3,20,18,15.3,12,8,3.6,-.9,-5.2,-9.2,-12.4,-15,-16.9,-18.3,-19.1,-19.6,-19.9,-20.1,-20.3,-20.8,-21.8,-23.5,-25.9,-28.9,-32.1,-35.4,-38.4,-41.1,-43.3,-45,-46.1,-46.5,-46.3,-45.3,-43.7,-41.3,-38.3,-34.5,-30.1,-25.3,-20.3,-15.4,-10.7,-6.4,-2.5,1.1,4.4,7.5,10.3,12.9,15.3,17.3,19.1,20.5,21.6,22.4,19.8,20.2,20.4,20.5,20.5,20.4,20.3,20.1,19.9,19.7,19.5,19.4,19.4,19.3,19.2,18.9,18.3,17.1,15.2,12.6,9.1,5,.4,-4.3,-8.7,-12.6,-15.8,-18.3,-20.1,-21.2,-22,-22.3,-22.4,-22.3,-22,-21.7,-21.7,-22.4,-23.9,-26,-28.7,-31.4,-34.1,-36.4,-38.2,-39.4,-40,-40,-39.2,-37.7,-35.6,-32.8,-29.5,-25.7,-21.6,-17.4,-13.3,-9.5,-6.1,-3.2,-.5,1.9,4.2,6.5,8.8,10.9,12.9,14.6,16.2,17.5,18.5,19.3,17.3,17.6,17.8,17.9,17.9,17.9,17.8,17.7,17.4,17.2,17,16.8,16.6,16.5,16.4,16.1,15.5,14.4,12.5,9.8,6.3,2.1,-2.6,-7.3,-11.7,-15.4,-18.4,-20.7,-22.2,-23.2,-23.8,-24,-23.9,-23.5,-22.6,-21.5,-20.5,-20,-20.3,-21.4,-23.2,-25.4,-27.6,-29.6,-31.2,-32.3,-32.7,-32.5,-31.5,-29.9,-27.7,-25.1,-22,-18.6,-15.1,-11.6,-8.3,-5.5,-3.1,-1.2,.6,2.2,3.9,5.7,7.5,9.3,11,12.6,14,15.2,16.1,16.8,15.2,15.5,15.6,15.7,15.7,15.7,15.7,15.6,15.4,15.1,14.8,14.6,14.3,14.1,14,13.7,13,11.9,10,7.3,3.7,-.6,-5.2,-9.7,-13.9,-17.5,-20.2,-22.2,-23.4,-24.1,-24.5,-24.4,-24,-23.1,-21.7,-19.9,-18,-16.4,-15.5,-15.5,-16.3,-17.9,-19.7,-21.6,-23.3,-24.5,-25,-24.9,-24.1,-22.7,-20.8,-18.6,-16,-13.2,-10.3,-7.4,-4.9,-2.8,-1.2,0,1.1,2.2,3.4,4.9,6.4,7.9,9.5,10.9,12.2,13.3,14.2,14.8,13.5,13.7,13.8,13.8,13.9,13.9,13.8,13.8,13.6,13.3,13,12.7,12.4,12.2,12,11.6,11,9.8,7.8,5,1.4,-2.8,-7.3,-11.6,-15.6,-18.8,-21.2,-22.8,-23.8,-24.1,-24,-23.5,-22.6,-21.2,-19.3,-17,-14.6,-12.3,-10.7,-9.8,-9.9,-10.7,-12.2,-13.9,-15.7,-17.1,-17.9,-18.1,-17.7,-16.7,-15.3,-13.5,-11.5,-9.2,-6.9,-4.6,-2.6,-1.1,0,.7,1.3,2,2.9,4.1,5.4,6.9,8.3,9.6,10.8,11.8,12.6,13.2,12.2,12.3,12.3,12.3,12.3,12.3,12.3,12.2,12.1,11.8,11.5,11.2,10.9,10.7,10.4,10,9.3,8,6,3.2,-.4,-4.5,-8.8,-12.9,-16.5,-19.4,-21.5,-22.8,-23.3,-23.2,-22.6,-21.6,-20.1,-18.2,-16,-13.6,-11,-8.7,-6.8,-5.5,-5,-5.3,-6.3,-7.8,-9.5,-11,-12.1,-12.6,-12.5,-12,-11,-9.8,-8.2,-6.5,-4.6,-2.7,-1.2,-.1,.6,.9,1.2,1.6,2.3,3.3,4.6,5.9,7.3,8.6,9.7,10.7,11.5,12,11.2,11.3,11.2,11.1,11,11,11,10.9,10.8,10.6,10.3,10,9.7,9.5,9.2,8.7,8,6.6,4.5,1.6,-1.9,-5.9,-9.9,-13.7,-17,-19.6,-21.3,-22.2,-22.3,-21.7,-20.6,-19,-17.1,-15,-12.7,-10.3,-8,-5.9,-4.1,-2.7,-1.8,-1.7,-2.3,-3.5,-5.1,-6.5,-7.7,-8.4,-8.6,-8.4,-7.8,-7,-5.9,-4.6,-3.1,-1.6,-.4,.4,.8,.9,.9,1.1,1.6,2.6,3.8,5.1,6.4,7.7,8.8,9.8,10.6,11,10.5,10.5,10.3,10.2,10.1,10,10,10,9.9,9.7,9.4,9.1,8.9,8.6,8.3,7.8,6.9,5.4,3.2,.3,-3.1,-6.9,-10.7,-14.2,-17.1,-19.3,-20.7,-21.2,-20.9,-19.8,-18.3,-16.3,-14.2,-11.9,-9.7,-7.6,-5.6,-3.8,-2.2,-.8,.1,.5,.2,-.7,-2,-3.4,-4.6,-5.4,-5.7,-5.8,-5.5,-5,-4.3,-3.3,-2.1,-1,0,.5,.7,.6,.4,.5,.9,1.8,3,4.3,5.6,6.9,8.1,9.1,9.9,10.3,10,9.9,9.7,9.5,9.4,9.3,9.3,9.3,9.2,9.1,8.9,8.6,8.3,8,7.6,7,6,4.4,2.2,-.7,-4.1,-7.7,-11.2,-14.3,-16.9,-18.8,-19.8,-19.9,-19.3,-17.9,-16.1,-13.9,-11.6,-9.4,-7.3,-5.4,-3.8,-2.3,-.9,.3,1.3,1.8,1.7,1,-.1,-1.3,-2.4,-3.2,-3.6,-3.8,-3.8,-3.5,-3.1,-2.4,-1.6,-.7,0,.4,.3,.1,-.2,-.3,.1,.9,2.1,3.4,4.8,6.1,7.3,8.4,9.3,9.8,9.6,9.6,9.4,9.2,9,8.9,9,9,9,8.9,8.7,8.4,8.1,7.7,7.2,6.5,5.3,3.6,1.2,-1.6,-4.9,-8.3,-11.5,-14.3,-16.6,-18.1,-18.8,-18.6,-17.6,-16.1,-14.1,-11.8,-9.6,-7.4,-5.4,-3.8,-2.4,-1.1,0,1.1,2,2.5,2.6,2.1,1.2,.2,-.8,-1.6,-2.1,-2.4,-2.5,-2.4,-2.2,-1.8,-1.2,-.6,-.2,0,-.2,-.6,-1,-1.1,-.8,0,1.1,2.4,3.8,5.2,6.5,7.7,8.7,9.3,9.2,9.2,9.1,9,8.9,8.8,8.9,9,9.1,9,8.8,8.5,8.1,7.7,7.1,6.1,4.8,2.9,.4,-2.5,-5.6,-8.8,-11.7,-14.3,-16.2,-17.3,-17.7,-17.2,-16.1,-14.4,-12.4,-10.2,-7.9,-5.9,-4,-2.5,-1.3,-.2,.7,1.7,2.5,3.1,3.2,2.8,2.1,1.2,.3,-.4,-.9,-1.2,-1.4,-1.5,-1.5,-1.3,-1,-.6,-.4,-.5,-.8,-1.3,-1.8,-2,-1.8,-1.1,-.1,1.3,2.7,4.1,5.6,6.9,8,8.7,8.6,8.9,9,8.9,8.9,9,9.2,9.3,9.5,9.4,9.3,8.9,8.5,7.9,7.1,6,4.4,2.3,-.3,-3.2,-6.3,-9.3,-12,-14.2,-15.7,-16.5,-16.6,-15.9,-14.6,-12.9,-11,-8.8,-6.7,-4.7,-3,-1.6,-.4,.5,1.3,2.2,2.9,3.4,3.6,3.4,2.8,2,1.2,.5,0,-.3,-.5,-.7,-.8,-.8,-.8,-.7,-.7,-1,-1.5,-2.1,-2.7,-3.1,-3,-2.4,-1.4,-.1,1.3,2.9,4.4,5.8,7.1,8,8,8.5,8.8,8.9,9.1,9.3,9.6,9.9,10.1,10.1,10,9.7,9.1,8.4,7.4,6,4.2,1.9,-.8,-3.8,-6.9,-9.7,-12.2,-14.1,-15.3,-15.8,-15.6,-14.7,-13.4,-11.7,-9.8,-7.8,-5.8,-3.9,-2.2,-.9,.2,1.1,1.9,2.6,3.3,3.8,4,3.8,3.3,2.6,1.9,1.4,.9,.6,.3,0,-.2,-.4,-.5,-.7,-1,-1.5,-2.2,-3,-3.8,-4.2,-4.2,-3.7,-2.8,-1.6,-.2,1.4,3,4.6,6,7.1,7.1,7.9,8.5,8.9,9.3,9.8,10.2,10.6,10.9,11,10.9,10.6,10,9.1,7.9,6.3,4.2,1.6,-1.3,-4.4,-7.4,-10.2,-12.5,-14.1,-15,-15.2,-14.8,-13.8,-12.5,-10.8,-9,-7.1,-5.1,-3.3,-1.7,-.3,.8,1.6,2.4,3,3.6,4.1,4.3,4.2,3.9,3.3,2.7,2.2,1.8,1.5,1.2,.8,.5,.1,-.2,-.7,-1.3,-2,-3,-4,-4.8,-5.4,-5.6,-5.2,-4.4,-3.3,-1.8,-.3,1.4,3.1,4.7,6,6.1,7.2,8.1,8.9,9.6,10.3,10.9,11.4,11.8,12,11.9,11.5,10.9,9.9,8.5,6.6,4.3,1.5,-1.7,-4.9,-8,-10.7,-12.8,-14.2,-14.9,-14.9,-14.3,-13.2,-11.8,-10.2,-8.5,-6.6,-4.7,-2.9,-1.3,.1,1.2,2.1,2.8,3.4,4,4.5,4.7,4.8,4.5,4.1,3.7,3.3,2.9,2.6,2.2,1.8,1.3,.8,.1,-.6,-1.5,-2.6,-3.8,-5,-6,-6.7,-7,-6.7,-6,-5,-3.6,-2,-.3,1.5,3.2,4.8,5,6.4,7.7,8.8,9.8,10.7,11.6,12.3,12.8,13,13,12.6,11.8,10.7,9.1,7,4.4,1.4,-2,-5.4,-8.5,-11.2,-13.2,-14.5,-15,-14.9,-14.2,-13,-11.6,-10,-8.2,-6.4,-4.6,-2.8,-1.1,.3,1.5,2.4,3.2,3.9,4.5,4.9,5.3,5.4,5.4,5.1,4.9,4.6,4.2,3.9,3.5,3,2.3,1.5,.6,-.5,-1.8,-3.1,-4.6,-6,-7.2,-8.1,-8.5,-8.3,-7.7,-6.6,-5.3,-3.7,-1.9,-.1,1.7,3.4,3.9,5.6,7.2,8.6,10,11.2,12.2,13.1,13.7,14,14,13.6,12.8,11.6,9.8,7.5,4.6,1.3,-2.3,-5.9,-9.2,-11.9,-13.9,-15.1,-15.5,-15.2,-14.5,-13.3,-11.8,-10.2,-8.4,-6.5,-4.7,-2.9,-1.2,.3,1.6,2.7,3.6,4.3,5,5.6,6,6.3,6.5,6.5,6.4,6.2,6,5.6,5.1,4.4,3.5,2.4,1.2,-.3,-2,-3.7,-5.5,-7.2,-8.5,-9.5,-9.9,-9.8,-9.3,-8.2,-6.9,-5.3,-3.5,-1.7,.2,2.1,2.9,4.8,6.7,8.4,10,11.5,12.8,13.8,14.6,15,15,14.7,13.8,12.5,10.5,8,4.8,1.2,-2.7,-6.5,-10,-12.8,-14.8,-16,-16.3,-16,-15.2,-14,-12.5,-10.8,-9,-7,-5.1,-3.2,-1.5,.2,1.6,2.8,3.9,4.8,5.6,6.3,7,7.5,7.9,8.2,8.3,8.3,8.1,7.8,7.1,6.3,5.1,3.6,1.9,-.1,-2.2,-4.4,-6.5,-8.4,-9.9,-10.9,-11.4,-11.3,-10.8,-9.7,-8.4,-6.8,-5,-3.1,-1.1,.9,2,4.1,6.2,8.2,10.1,11.8,13.3,14.5,15.4,16,16.1,15.8,14.9,13.4,11.3,8.4,4.9,.9,-3.4,-7.5,-11.2,-14.1,-16.1,-17.3,-17.7,-17.3,-16.5,-15.2,-13.6,-11.9,-10,-8,-5.9,-3.9,-2,-.2,1.4,2.8,4.1,5.3,6.4,7.4,8.3,9.1,9.8,10.4,10.8,10.9,10.8,10.4,9.7,8.5,7,5.1,2.9,.3,-2.3,-5,-7.5,-9.6,-11.3,-12.4,-12.9,-12.8,-12.2,-11.1,-9.7,-8.1,-6.2,-4.3,-2.2,-.1,1.3,3.5,5.8,7.9,10,11.9,13.6,15.1,16.2,16.9,17.1,16.9,16,14.4,12,8.8,4.9,.4,-4.4,-8.9,-12.9,-16,-18.1,-19.2,-19.6,-19.2,-18.3,-17,-15.3,-13.4,-11.4,-9.3,-7.1,-5,-2.9,-.9,1,2.8,4.4,6,7.4,8.8,10,11.2,12.3,13.1,13.8,14.1,14.1,13.7,12.9,11.5,9.6,7.1,4.2,1.1,-2.3,-5.5,-8.4,-10.9,-12.7,-13.8,-14.3,-14.2,-13.5,-12.4,-11,-9.3,-7.4,-5.4,-3.2,-1,.5,2.9,5.3,7.6,9.9,12,13.9,15.5,16.8,17.7,18.1,17.9,17,15.3,12.7,9,4.5,-.7,-6.1,-11.1,-15.4,-18.6,-20.8,-21.9,-22.2,-21.7,-20.7,-19.3,-17.5,-15.5,-13.3,-11,-8.6,-6.2,-3.9,-1.6,.6,2.8,4.8,6.8,8.7,10.5,12.2,13.8,15.2,16.4,17.3,17.9,18.1,17.8,16.9,15.3,13,10,6.4,2.4,-1.8,-5.8,-9.2,-12,-14.1,-15.3,-15.8,-15.6,-14.9,-13.7,-12.3,-10.5,-8.5,-6.4,-4.2,-1.8,-.3,2.2,4.7,7.2,9.5,11.8,13.8,15.6,17.1,18.2,18.8,18.7,17.8,15.9,12.9,8.6,3.3,-2.7,-8.9,-14.5,-19.1,-22.4,-24.5,-25.4,-25.5,-24.9,-23.7,-22,-20,-17.8,-15.4,-12.9,-10.3,-7.6,-5,-2.3,.3,2.9,5.4,7.8,10.2,12.5,14.7,16.7,18.6,20.2,21.5,22.5,23,22.8,22,20.4,17.8,14.3,9.9,4.8,-.4,-5.4,-9.7,-13,-15.4,-16.8,-17.3,-17.2,-16.4,-15.2,-13.7,-11.8,-9.8,-7.6,-5.2,-2.8,-1.5,1.1,3.7,6.2,8.7,11.1,13.3,15.2,16.8,18,18.6,18.4,17.4,15.1,11.6,6.5,.2,-6.9,-13.8,-19.8,-24.4,-27.4,-29.1,-29.7,-29.4,-28.4,-26.9,-25,-22.7,-20.2,-17.5,-14.7,-11.8,-8.8,-5.8,-2.7,.3,3.3,6.3,9.2,12,14.8,17.5,20,22.4,24.5,26.3,27.8,28.7,29.1,28.7,27.4,24.9,21.1,16,9.8,3,-3.5,-9.1,-13.5,-16.5,-18.3,-19,-19,-18.3,-17,-15.4,-13.5,-11.4,-9.1,-6.6,-4.1,-3.6,-.9,1.7,4.3,6.8,9.2,11.4,13.3,14.8,15.8,16.1,15.6,14,10.9,6.3,0,-7.4,-15.1,-22.1,-27.5,-31.3,-33.5,-34.4,-34.3,-33.4,-31.9,-29.9,-27.6,-24.9,-22.1,-19.1,-15.9,-12.7,-9.3,-6,-2.6,.8,4.2,7.6,11,14.3,17.6,20.7,23.8,26.6,29.3,31.8,33.9,35.6,36.8,37.4,37,35.4,32.2,27.3,20.3,11.7,2.6,-5.7,-12.2,-16.8,-19.5,-20.9,-21.2,-20.6,-19.5,-17.9,-16,-13.8,-11.4,-8.9,-6.3,-8.1,-5.5,-3,-.5,1.7,3.8,5.6,6.9,7.7,7.8,7,5,1.6,-3.3,-9.6,-16.7,-23.8,-29.9,-34.6,-37.7,-39.4,-39.9,-39.5,-38.3,-36.6,-34.4,-31.9,-29.1,-26.1,-22.8,-19.5,-16,-12.5,-8.8,-5.1,-1.4,2.3,6.1,9.8,13.6,17.3,21,24.6,28.2,31.7,35,38.3,41.3,44.1,46.5,48.6,50,50.7,50.3,48.2,43.8,36.1,24.6,10.7,-2.6,-12.6,-19,-22.5,-24.1,-24.3,-23.5,-22.2,-20.3,-18.2,-15.8,-13.3,-10.8]};var qa=s=>document.querySelector(s),Fh=qa("#panel"),ft=(s,t={},...e)=>{let n=document.createElement(s);for(let[r,a]of Object.entries(t))r.startsWith("on")?n.addEventListener(r.slice(2),a):r==="class"?n.className=a:a===!0?n.setAttribute(r,""):a!==!1&&a!=null&&n.setAttribute(r,a);return n.append(...e.flat().filter(r=>r!=null&&r!==!1&&r!=="")),n},yg=[["NW","North-West","Vayavya"],["N","North","Uttara"],["NE","North-East","Ishanya"],["W","West","Paschima"],["CENTRE","Centre","Brahmasthan"],["E","East","Purva"],["SW","South-West","Nairutya"],["S","South","Dakshina"],["SE","South-East","Agneya"]],ir=s=>yg.find(t=>t[0]===s)?.[1],Mg=["N","NE","E","SE","S","SW","W","NW"],cS=[["Back left",135],["Back",180],["Back right",-135],["Left side",90],["Centre",null],["Right side",-90],["Front left",45],["Front",0],["Front right",-45]],Sg=s=>Mg[(Math.round(s/45)%8+8)%8],hS=()=>/condo/i.test(ue.home.type||""),bg=()=>hS()?"balcony or main window side":"street side",uS={good:"Good",okay:"Mixed",bad:"Needs attention",neutral:"Not judged"},dS={free:"Free",small:"Small cost",renovation:"Only if renovating"},Xd=new URLSearchParams(location.hash.slice(1)).get("k")||new URLSearchParams(location.search).get("k"),fS=Xd||localStorage.vastuKey||"";Xd&&(localStorage.vastuKey=Xd);var Zd=["localhost","127.0.0.1"].includes(location.hostname),pS="anshulramba/disha-vastu",Za=Zd?"":null;async function mS(){if(Zd)return Za="";for(let[s,t]of[["https://api.github.com/repos/"+pS+"/contents/live.json",{headers:{accept:"application/vnd.github.raw+json"},cache:"no-store"}],["live.json?t="+Date.now(),{cache:"no-store"}]])try{let e=await fetch(s,t);if(e.ok){let n=(await e.json()).api;if(/^https:\/\/[a-z0-9.-]+$/.test(n))return Za=n}}catch{}throw Error("Could not find the Claude helper. Check your internet connection and try again.")}async function gS(s,t){for(let e=0;;e++)try{Za==null&&await mS();let n=await fetch(Za+s,t);if(n.status>=502)throw 0;return n}catch(n){if(Za=Zd?"":null,e)throw n instanceof Error&&n.message.startsWith("Could")?n:Error("The Claude helper is offline. The computer running it needs to be on.");await new Promise(r=>setTimeout(r,1200))}}var ue={home:{},history:[]};try{let s=JSON.parse(localStorage.vastu);Array.isArray(s?.history)&&(ue=s)}catch{}var nr=()=>localStorage.vastu=JSON.stringify(ue),cn=null,qi=0;async function qd(s,t={}){let e=await gS("/api/"+s,{method:"POST",headers:{"content-type":"application/json","x-key":fS},body:JSON.stringify({home:{type:ue.home.type,tenure:ue.home.tenure,concern:ue.home.concern,front:ue.home.geo?.front},history:ue.history.map(({topic:r,question:a,answer:l,degrees:h,verdict:u})=>({topic:r,question:a,answer:l,degrees:h,status:u?.status,title:u?.title})),...t})}),n;try{n=await e.json()}catch{throw Error("The connection dropped. Try again.")}if(!e.ok)throw Error(n.error);return n}var Ya=s=>{cn=qd("question",{focus:s}),cn.catch(()=>{})};function zi(s,...t){document.body.dataset.view=s,SS(),Jn(null),qa("#readout").hidden=!0,t=t.flat().filter(Boolean),t.forEach((e,n)=>e.style.setProperty("--i",n)),Fh.replaceChildren(...t),Fh.scrollTop=0,vS(),Yd()}function Yd(){let s=document.body.dataset.view==="hero",t=innerWidth>=860;og(t?s?-innerWidth*.34:490:0,t?0:s?innerHeight*.34:Fh.offsetHeight-20)}new ResizeObserver(Yd).observe(Fh);addEventListener("resize",Yd);function _S(){let s=ue.history.map(e=>e.verdict).filter(e=>e&&e.status!=="neutral");if(!s.length)return null;let t=s.reduce((e,n)=>e+n.weight,0);return Math.round(s.reduce((e,n)=>e+n.points*n.weight,0)/t)}function vS(){let s=_S(),t=qa("#score");t.hidden=s==null||document.body.dataset.view==="hero",s!=null&&t.replaceChildren(ft("b",{},String(s)),"out of 100"),hg(document.body.dataset.view==="hero"?.12:Math.min(1,.28+ue.history.length*.09))}var Bh=s=>ft("div",{class:"wait",role:"status"},ft("div",{class:"dial"}),ft("p",{},s)),Jd=(s,t)=>zi("ask",ft("h2",{},"That did not go through"),ft("p",{class:"sub"},s.message),ft("div",{class:"row"},ft("button",{class:"main",onclick:t},"Try again")));function wg(){Bi.hero();let s=ue.history.length>0;zi("hero",ft("h1",{},"Is your home good by Vastu?"),ft("p",{},"Answer simple questions about your rooms. See what already works, what to change, and what to leave alone."),ft("div",{},ft("button",{class:"main",onclick:()=>s?xS():Eg()},s?"Continue my check":"Check my home")),s&&ft("div",{},ft("button",{class:"link",style:"color:#d9e2e2",onclick:Tg},"Start a new home")),ft("small",{},"Vastu is a tradition, not a science. Questions and advice are written by Claude, so check big decisions with an expert."))}function Tg(){qi++,ue={home:{},history:[]},cn=null,nr(),Wd(),Eg()}function xS(){cn||Ya(),ue.history.length>=3?zh():ao()}function Eg(){Ih(ue.home.type),Bi.type();let s=[["type","What kind of home?",["Detached house","Townhouse or semi","Condo or apartment","Basement suite","Buying or building"]],["tenure","Do you own it?",["Own","Rent","Not bought yet"]],["concern","What matters most to you?",["General check","Peace at home","Better sleep","Money and work","Studies"]]],t=ft("button",{class:"main",disabled:!0,onclick:()=>{nr(),Cg()}},"Next"),e=s.map(([n,r,a])=>ft("fieldset",{},ft("legend",{},r),ft("div",{class:"chips"},a.map(l=>ft("button",{class:"chip",type:"button","aria-pressed":String(ue.home[n]===l),onclick:h=>{ue.home[n]=l,n==="type"&&(Ih(l),Bi.type()),[...h.target.parentNode.children].forEach(u=>u.setAttribute("aria-pressed",String(u===h.target))),t.disabled=!s.every(u=>ue.home[u[0]])}},l)))));zi("ask",ft("h2",{},"First, about your home"),...e,ft("div",{class:"row"},t))}function Ag(){Nh(ue.home.geo?.front),ue.home.geo&&$d(ue.home.geo.lat,ue.home.geo.lon),nr(),cn=null,Ya(),ao()}function Cg(){Bi.type();let s,t,e=ft("div",{class:"opts",role:"listbox","aria-label":"Matching addresses"}),n=ft("p",{class:"sub",role:"status"},""),r=ft("input",{class:"field",type:"search",autocomplete:"off",enterkeyhint:"search",placeholder:"Start typing your address","aria-label":"Home address",oninput:()=>{clearTimeout(s),t?.abort();let a=r.value.trim();if(a.length<4){e.replaceChildren();return}s=setTimeout(async()=>{t=new AbortController;try{let l=await gg(a,t.signal);n.textContent=l.length?"":"No match. Try the street and city, then move the map to your house.",e.replaceChildren(...l.map(h=>ft("button",{class:"opt",role:"option",onclick:()=>vg(h)},h.line,ft("small",{class:"under"},h.rest))))}catch(l){l.name!=="AbortError"&&(n.textContent="Address search is not answering. Use your location or skip this step.")}},350)}});zi("ask",ft("h2",{},"Where is the home?"),ft("p",{class:"sub"},"We use it to find your real house from above and work out true north."),r,n,e,ft("div",{class:"row"},ft("button",{class:"main dark",onclick:()=>{n.textContent="Finding you",navigator.geolocation?navigator.geolocation.getCurrentPosition(a=>vg({line:"Current location",lat:a.coords.latitude,lon:a.coords.longitude}),()=>n.textContent="Location was not allowed. Type the address instead.",{enableHighAccuracy:!0,timeout:15e3}):n.textContent="This browser has no location."}},"I am at home now")),ft("div",{class:"foot"},ft("button",{class:"link",onclick:()=>{delete ue.home.geo,Ag()}},"Skip, I will use the compass")),ft("p",{class:"fine"},"Address search is by OpenStreetMap (Photon) and pictures by Esri, so they see the place you look up. It is not sent to Claude."))}function vg(s){let t=s.front??180,e,n=ft("div",{class:"sat"}),r=document.createElementNS("http://www.w3.org/2000/svg","svg");r.setAttribute("viewBox","-100 -100 200 200"),r.setAttribute("class","aim"),r.innerHTML='<g><rect x="-36" y="-30" width="72" height="60" rx="3" fill="#ffb52e33" stroke="#0b1a26" stroke-width="6"/><rect x="-36" y="-30" width="72" height="60" rx="3" fill="none" stroke="#ffb52e" stroke-width="3"/><path d="M0-30V-66" stroke="#0b1a26" stroke-width="7"/><path d="M0-30V-66" stroke="#ffb52e" stroke-width="4"/><g class="grip"><circle cy="-76" r="24" fill="transparent"/><circle cy="-76" r="14" fill="#ffb52e" stroke="#0b1a26" stroke-width="2.5"/><path d="M-6-73L0-82L6-73" fill="none" stroke="#0b1a26" stroke-width="3"/></g></g>';let a=ft("p",{class:"sub",role:"status"}),l=ft("input",{type:"range",min:0,max:359,step:1,class:"turn","aria-label":"Direction the front faces, in degrees",oninput:()=>h(+l.value)}),h=d=>{t=(Math.round(d)+360)%360,r.firstChild.setAttribute("transform",`rotate(${t})`),l.value=t,a.replaceChildren("Front faces ",ft("b",{},ir(Sg(t))),`, ${t}\xB0 from true north`),Nh(t)},u=r.querySelector(".grip");u.addEventListener("pointerdown",d=>{d.preventDefault(),d.stopPropagation(),u.setPointerCapture(d.pointerId)}),u.addEventListener("pointermove",d=>{if(!u.hasPointerCapture(d.pointerId))return;let p=r.getBoundingClientRect();h(Math.atan2(d.clientX-p.left-p.width/2,-(d.clientY-p.top-p.height/2))*180/Math.PI)}),zi("map",ft("h2",{},"Line up your home"),ft("p",{class:"sub"},`Drag the map until your home is under the outline. Then turn the arrow to the ${bg()}.`),ft("div",{class:"satwrap"},n,r,ft("span",{class:"north"},"N \u2191")),l,a,ft("div",{class:"row"},ft("button",{class:"main",onclick:()=>{let d=e.getCenter();ue.home.geo={label:s.line,lat:d.lat,lon:d.lng,front:t},Ag()}},"This is my home")),ft("div",{class:"foot"},ft("button",{class:"link",onclick:Cg},"Search again"))),e=_g(n,s.lat,s.lon),h(t)}async function ao(){let s=++qi;Bi.board(),zi("ask",Bh(ue.history.length?"Choosing your next question from what you have told us":"Preparing your first question")),cn||Ya();let t;try{t=await cn}catch(e){s===qi&&(cn=null,Jd(e,ao));return}s===qi&&Kd(t)}function Kd(s){Bi.board();let t=s.kind!=="choice",e=ft("form",{class:"own",hidden:!0,onsubmit:h=>{h.preventDefault();let u=h.target.elements.a.value.trim();u&&ro(s,u)}},ft("input",{name:"a",maxlength:200,"aria-label":"Your answer",placeholder:"Type your answer"}),ft("button",{},"Send")),n=ue.home.geo?.front,r=s.kind==="location"&&n!=null,a=()=>[ft("div",{class:"rose"},cS.map(([h,u])=>{let d=u==null?"CENTRE":Sg(n+u);return ft("button",{onpointerenter:()=>Jn(d),onpointerleave:()=>Jn(null),onfocus:()=>Jn(d),onclick:()=>ro(s,`${ir(d)} (${h.toLowerCase()} of the home)`,d)},h,d!=="CENTRE"&&ft("span",{},ir(d)))})),ft("p",{class:"street"},`${bg()}, as you look at the home`)],l=()=>ft("div",{class:"rose"},yg.map(([h,u,d])=>h==="CENTRE"&&s.kind==="facing"?ft("div"):ft("button",{onpointerenter:()=>Jn(h),onpointerleave:()=>Jn(null),onfocus:()=>Jn(h),onclick:()=>ro(s,u,h)},u,ft("span",{},d))));zi("ask",ft("h2",{},s.question),ft("p",{class:"sub"},s.why),t&&!r&&ft("div",{class:"row"},ft("button",{class:"main dark",onclick:()=>xg(s)},"Find it with the compass")),...r?a():[],r?null:t?l():ft("div",{class:"opts"},s.options.map(h=>ft("button",{class:"opt",onclick:()=>ro(s,h)},h))),e,ft("div",{class:"foot"},r&&ft("button",{class:"link",onclick:()=>xg(s)},"Use the compass"),ft("button",{class:"link",onclick:()=>{e.hidden=!1,e.elements.a.focus()}},"Type my own answer"),ft("button",{class:"link",onclick:()=>ro(s,"Not sure, or my home does not have this")},"Not sure / not there"),ue.history.length>=3&&ft("button",{class:"link",onclick:()=>{cn=Promise.resolve(s),zh()}},"See my report")))}async function ro(s,t,e,n){let r=++qi;navigator.vibrate?.(15);let a={topic:s.topic,question:s.question,answer:t+(n!=null?" (compass reading)":""),degrees:n,icon:s.icon,zone:s.kind==="location"?e:null};ue.history.push(a),cn=null;let l=a.zone?Vd(s.icon,a.zone,null,s.topic):null;a.zone?Bi.zone(a.zone):Bi.board();let h=()=>{qi++,ue.history=ue.history.filter(d=>d!==a),nr(),fg(l),a.tint&&Rg(),cn=Promise.resolve(s),Kd(s)};zi("ask",Bh(e?`${ir(e)}. Checking this against the rest of your home`:"Checking this against the rest of your home")),Ya();let u=async()=>{try{let d=await qd("verdict");if(r!==qi)return;a.verdict=d,nr(),l?dg(l,d.status):d.zone!=="NONE"&&(a.tint=d.zone,Hd(d.zone,d.status),Bi.zone(d.zone)),nr(),yS(a,h)}catch(d){r===qi&&Jd(d,()=>{zi("ask",Bh("Checking again")),u()})}};u()}function yS(s,t){let e=s.verdict,n=ue.history.length;zi("ask",ft("div",{},ft("span",{class:"tag "+e.status},uS[e.status])),ft("h2",{},e.title),ft("p",{class:"body"},e.explanation),e.fixes.length>0&&ft("h3",{},"What you can change"),e.fixes.length>0&&ft("ul",{class:"list"},e.fixes.map(r=>ft("li",{},r.step," ",ft("small",{},dS[r.cost])))),e.leave&&ft("h3",{},"What to leave as it is"),e.leave&&ft("p",{class:"body",style:"margin-top:4px"},e.leave),e.schools&&ft("h3",{},"Where traditions differ"),e.schools&&ft("p",{class:"body",style:"margin-top:4px"},e.schools),ft("div",{class:"row"},ft("button",{class:"main",onclick:ao},"Next question")),ft("div",{class:"foot"},ft("button",{class:"link",onclick:t},"Change my answer"),n>=3&&ft("button",{class:"link",onclick:zh},"See my report")))}async function zh(){let s=++qi;Bi.report(),zi("ask",Bh(`Bringing your ${ue.history.length} answers together`));let t,e=JSON.stringify(ue.history.map(r=>[r.question,r.answer]));try{t=ue.report?.key===e?ue.report.r:await qd("report")}catch(r){s===qi&&Jd(r,zh);return}if(s!==qi)return;ue.report={key:e,r:t},nr();let n=(r,a)=>a.length?[ft("h3",{},r),ft("ul",{class:"list"},a.map(l=>typeof l=="string"?ft("li",{},l):ft("li",{},ft("b",{},l.what),ft("small",{},l.why))))]:[];zi("ask",ft("h2",{},t.headline),ft("p",{class:"body"},t.summary),...n("Change now",t.now),...n("Only if you renovate",t.later),...n("Leave as it is",t.leave),...n("Already good",t.good),ft("h3",{},"Go deeper"),ft("div",{class:"opts",style:"margin-top:8px"},t.deeper.map(r=>ft("button",{class:"opt",onclick:()=>{Ya(r.topic),ao()}},r.topic,ft("small",{style:"display:block;font-weight:400;color:var(--mute);font-size:15px"},r.reason)))),ft("div",{class:"row"},ft("button",{class:"main",onclick:ao},"Keep going")),ft("div",{class:"foot"},ft("button",{class:"link",onclick:Tg},"Start a new home")))}var oo=null;function $d(s,t){let e=(Math.max(-80,Math.min(79.99,s))+80)/tr.step,n=(t+180)/tr.step,r=Math.floor(e),a=Math.floor(n)%tr.w,l=e-r,h=n-Math.floor(n),u=(d,p)=>tr.d[d*tr.w+p%tr.w];oo=(u(r,a)*(1-h)+u(r,a+1)*h)*(1-l)+(u(r+1,a)*(1-h)+u(r+1,a+1)*h)*l}var MS=()=>{oo==null&&navigator.geolocation?.getCurrentPosition(s=>$d(s.coords.latitude,s.coords.longitude),()=>{},{maximumAge:864e5,timeout:15e3})},er=null,Pg=0;function SS(){er&&(removeEventListener("deviceorientation",er),removeEventListener("deviceorientationabsolute",er),er=null),clearTimeout(Pg)}async function xg(s){let t=!0;try{typeof DeviceOrientationEvent<"u"&&DeviceOrientationEvent.requestPermission&&(t=await DeviceOrientationEvent.requestPermission()==="granted")}catch{t=!1}Bi.compass();let e=null,n=0,r=0,a=null,l=ft("button",{class:"main",disabled:!0,onclick:()=>ro(s,ir(a),a,Math.round(e)%360)},"Waiting for the compass"),h=ft("p",{class:"sub",role:"status"},"");zi("ask",ft("h2",{},"Point your phone"),ft("p",{class:"sub"},s.measure||"Hold the phone flat and point its top edge at the place."),h,ft("div",{class:"row"},l),ft("div",{class:"foot"},ft("button",{class:"link",onclick:()=>Kd(s)},"Pick by hand instead")));let u=()=>{e==null&&(l.textContent="No compass found",h.textContent=t?"This device is not sending a compass reading. Open this link on your phone, or pick the direction by hand.":"Compass access was not allowed. Reload the page to allow it, or pick the direction by hand.")};if(!t)return u();MS(),er=d=>{let p=d.webkitCompassHeading;if(p==null){if(d.alpha==null||!(d.absolute||d.type==="deviceorientationabsolute"))return;p=360-d.alpha}p+=(screen.orientation?.angle||0)+(oo||0);let g=p*Math.PI/180,m=e==null?1:.18;n+=(Math.sin(g)-n)*m,r+=(Math.cos(g)-r)*m,e=(Math.atan2(n,r)*180/Math.PI+360)%360;let _=Mg[Math.round(e/45)%8];cg(e),_!==a&&(a=_,Jn(a),navigator.vibrate?.(8),l.disabled=!1,l.textContent=`Use ${ir(a)}`);let y=oo==null?"Allow location to correct for true north. It stays on your phone. Until then this can be off by up to 20\xB0.":`Corrected to true north for your area (${Math.abs(Math.round(oo))}\xB0 ${oo<0?"west":"east"}).`,b=Math.abs(d.beta||0)>40||Math.abs(d.gamma||0)>40,M=d.webkitCompassAccuracy<0||d.webkitCompassAccuracy>25;h.textContent=b?"Hold the phone flatter for a true reading.":M?"Weak signal. Move the phone in a figure of eight, away from metal.":y;let x=qa("#readout");x.hidden=!1,x.replaceChildren(ft("b",{},ir(a)),ft("span",{},Math.round(e)%360+"\xB0"))},addEventListener("deviceorientationabsolute",er),addEventListener("deviceorientation",er),Pg=setTimeout(u,2500)}function Rg(){Wd(),Ih(ue.home.type),Nh(ue.home.geo?.front),ue.home.geo&&$d(ue.home.geo.lat,ue.home.geo.lon);for(let s of ue.history)s.zone?Vd(s.icon,s.zone,s.verdict?.status,s.topic):s.tint&&Hd(s.tint,s.verdict?.status)}ue.history=ue.history.filter(s=>s.verdict);Rg();qa("#brand").addEventListener("click",()=>{qi++,wg()});wg();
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
